// 명품 필살기 (ak): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   이름난 이들의 얼굴과 몸은 그리지 않는다. 물건과 그림자와 장면으로: 훈이 = 쇠 발과 날아가는 두 주먹, 도우너 = 나는 바이올린과 시간 굴, 크롱 = 꼬리와 발자국, 희동이 = 젖병과 공갈 젖꼭지, 또치 = 긴 다리와 서커스 천막,
//   차현수 = 날 선 날개 하나, 박형석 = 거울과 두 그림자, 한수영 = 펜과 검은 불꽃(quill.js), 한대위 = 물을 뿜는 해태 석상, 영희 = 무궁화와 달고나
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, u01 = U.u01, out = U.out, frame = U.frame, lens = U.lens, W = '#ffffff';
// ── 함께 쓰는 붓 ──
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
function bang(c, big, snd, x, y, cl, cols, an, sp) { c.boom(snd).shake(big ? 0.45 : 0.28).stop(big ? 0.09 : 0.06).light(x, y, 44, cl, 0.75, 0.3).spray(x, y - 0.2, cols, big ? 18 : 12, an, sp, { spd: 125, up: 44, life: 0.55, size: 2 }); if (big) c.flash(cl, 0.09); }
function chips(c, cols, n) { c.hits(function (x, y) { c.burst(x, y - 0.2, cols, n || 4, { spd: 50, up: 38, life: 0.45, size: 2 }); }, 4); }
function reg(id, big, o) { o.tier = big ? 5 : 4; o.guest = id; o.own = 1; X.reg('w_' + id + (big ? '_x' : ''), o); }
function both(fn) { fn(false); fn(true); }

// 여럿을 치는 기술: 맞을 이마다 차례로. fn(자리, 차례, 유닛 번호)
function many(c, t0, gap, fn) { var ids = c.ids || []; c.hits(function (x, y, i) { c.at(t0 + i * gap, function () { var q = c.pos(ids[i]) || [x, y]; fn(q, i, ids[i]); }); }, 5); }

// ───────── 훈이 · 쇠 발과 날아가는 두 주먹 ─────────
both(function (big) {
  var B = big ? [0.42, 0.6, 0.78, 1.42] : [0.4, 0.66, 1.12];
  if (!U.combo('w_hooni' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3.6], k: 1.17, desc: '로켓 주먹 둘이 둘레를 돌며 2칸 적을 세 번 치고, 한가운데에서 맞부딪쳐 터진다. 모두 더해 260%, 두 칸 밀어낸다. 7초 동안 나를 노리게 하고 공격의 140%만큼 보호막. 둘레 3칸 아군은 게이지 +25.' } : { beats: B, w: [1, 1, 1.8], k: 1.14, desc: '쇠 장화로 두 번 구르고 크게 돌려 찬다. 둘레 2칸 적에게 모두 더해 200%, 두 칸 밀어낸다. 6초 동안 나를 노리게 하고 공격의 100%만큼 보호막을 두른다.' })) return;
});

// ───────── 도우너 · 나는 바이올린과 시간 굴 ─────────
var DN = { wood: '#c8692c', dark: '#5e2a14', light: '#f0a050', gold: '#ffd850', pale: '#fff8d8', violet: '#8c5cf0', blue: '#4fb0ff', pink: '#ff86c0', night: '#231a4a' };
function violin(g) { [[DN.dark, 1.5], [DN.wood, 0]].forEach(function (C) { var o = C[1]; g.fillStyle = C[0]; g.beginPath(); g.moveTo(-26 - o, 0); g.bezierCurveTo(-26 - o, -15 - o, -9, -14 - o, -6, -7 - o); g.quadraticCurveTo(0, -5 - o, 4, -7 - o); g.bezierCurveTo(9, -12 - o, 21 + o, -9 - o, 21 + o, 0); g.bezierCurveTo(21 + o, 9 + o, 9, 12 + o, 4, 7 + o); g.quadraticCurveTo(0, 5 + o, -6, 7 + o); g.bezierCurveTo(-9, 14 + o, -26 - o, 15 + o, -26 - o, 0); g.fill(); }); g.fillStyle = DN.light; g.beginPath(); g.ellipse(-15, -5, 7, 3, -0.2, 0, 7); g.fill(); box(g, DN.dark, 8, -2.4, 34, 4.8); ball(g, DN.dark, 44, 0, 4.4); [32, 38].forEach(function (d) { box(g, DN.gold, d, -6, 2, 12); }); box(g, DN.dark, -9, -5.6, 2, 11.2); [-1.5, 0, 1.5].forEach(function (d) { box(g, DN.pale, -20, d - 0.3, 56, 0.6); }); [-1, 1].forEach(function (s) { box(g, DN.dark, -6, s * 4.6 - 0.6, 6, 1.2); }); }
// 바이올린이 별 꼬리를 끌고 적에게서 적으로 갈지자로 난다 (p.pts = 들를 곳, 하나에 p.gap 초). 각성은 뒤에서 시간 굴이 돈다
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

// ───────── 크롱 · 꼬리와 발자국 ─────────
both(function (big) {
  var B = big ? [0.36, 0.56, 0.76, 1.34] : [0.36, 0.82];
  if (!U.combo('w_crong' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3.2], k: 1.18, desc: '쿵, 쿵, 쿵 발을 구르고 꼬리를 한 바퀴 크게 휘두른다. 둘레 2칸 적에게 모두 더해 290%, 두 칸 밀어낸다. 내 공격이 12초 동안 35% 오른다.' } : { beats: B, w: [1, 1.5], k: 1.08, desc: '꼬리를 두 번 휘둘러 둘레 2칸 적에게 모두 더해 220%, 한 칸 밀어낸다. 신이 나서 내 공격이 10초 동안 25% 오른다.' })) return;
});

// ───────── 희동이 · 젖병과 공갈 젖꼭지 ─────────
var HD = { milk: '#fffaf0', glass: '#dff2ff', blue: '#5cb0ff', deep: '#2a4f8c', skin: '#ffc48c', pink: '#ff86a8', red: '#ff4a4a', yellow: '#ffd640', orange: '#ff9a34', green: '#5ccf80', ink: '#2c2a40', pale: '#fff4c8' };
function toy(g, k) {      // 0 젖병 1 오리 2 딸랑이 3 블록 4 줄무늬 공
  if (!k) { [[HD.ink, 1.4], [HD.glass, 0]].forEach(function (C) { var o = C[1]; box(g, C[0], -7.4 - o, -8 - o, 14.8 + o * 2, 25 + o * 2); }); box(g, HD.milk, -6.4, -1, 12.8, 17); for (var i = 0; i < 3; i++) box(g, HD.blue, 1, 1 + i * 5, 5, 1.2); box(g, HD.ink, -9, -13, 18, 6.4); box(g, HD.blue, -8, -12, 16, 4.4); g.fillStyle = HD.ink; g.beginPath(); g.moveTo(-6, -12); g.quadraticCurveTo(-5, -18, -3.4, -19); g.quadraticCurveTo(-3.6, -26, 0, -26); g.quadraticCurveTo(3.6, -26, 3.4, -19); g.quadraticCurveTo(5, -18, 6, -12); g.fill(); g.fillStyle = HD.skin; g.beginPath(); g.moveTo(-4.8, -12.6); g.quadraticCurveTo(-4, -17, -2.2, -18.4); g.quadraticCurveTo(-2.6, -24.8, 0, -24.8); g.quadraticCurveTo(2.6, -24.8, 2.2, -18.4); g.quadraticCurveTo(4, -17, 4.8, -12.6); g.fill(); return; }
  if (k === 1) { ball(g, HD.ink, 0, 4, 14.4, 10.4); ball(g, HD.ink, 7, -7, 8.8); ball(g, HD.yellow, 0, 4, 13, 9); ball(g, HD.yellow, 7, -7, 7.4); col(g, HD.orange, [13, -9, 21, -6, 13, -3]); ball(g, HD.ink, 9, -9, 1.3); ball(g, HD.orange, -3, 3, 6, 3.6); return; }
  if (k === 2) { box(g, HD.ink, -2.4, 0, 4.8, 20); box(g, HD.pink, -1.4, 0, 2.8, 19); ball(g, HD.ink, 0, -6, 11.4); ball(g, HD.pink, 0, -6, 10); box(g, W, -10, -8, 20, 3.6); ball(g, HD.ink, 0, 21, 4); ball(g, HD.yellow, 0, 21, 2.8); return; }
  if (k === 3) { box(g, HD.ink, -11, -11, 22, 22); box(g, HD.green, -9.6, -9.6, 19.2, 19.2); box(g, HD.pale, -6.4, -6.4, 12.8, 12.8); g.fillStyle = HD.red; star(g, 0, 0, 8); return; }
  ball(g, HD.ink, 0, 0, 12.4); ball(g, W, 0, 0, 11); g.fillStyle = HD.red; for (i = 0; i < 3; i++) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 11, i * PI * 2 / 3, i * PI * 2 / 3 + PI / 3); g.fill(); } ball(g, HD.blue, 0, 0, 3);
}
X.kind('hui_toss', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, q = u01(el / p.go), F = U.follow(V, p), b = max(0, el - p.go), a = 1 - u01((el - p.dur + 0.18) * 5.5), X1, Y1, i; if (q < 1) { X1 = x + (F[0] - x) * q; Y1 = y - 8 + (F[1] - 8 - y + 8) * q - 58 * sin(PI * q); } else { X1 = F[0] + p.bn * 30 * b; Y1 = F[1] - 8 - 62 * b + 190 * b * b; } for (i = 1; i < 4 && q < 1; i++) { var v = max(0, q - i * 0.07); g.globalAlpha = 0.5 - i * 0.12; ball(g, HD.milk, x + (F[0] - x) * v, y - 8 + (F[1] - y) * v - 58 * sin(PI * v), 6 - i); } at(g, X1, Y1, V.calmN ? 0.4 : p.bn * el * 13, p.sz, function () { g.globalAlpha = a; toy(g, p.toy); }); if (b > 0 && b < 0.5) { at(g, F[0], F[1] - 4, 0, 0.7 + 0.3 * out(b * 6), function () { g.globalAlpha = 1 - b * 2; [-1, 1].forEach(function (s) { for (i = 0; i < 6; i++) { var z = s * PI / 2 + (i - 2.5) * 0.36; at(g, cos(z) * 13, sin(z) * 11, z, 1, function () { box(g, HD.red, -3, -2.6, 6, 5.2); box(g, W, -2, -1.7, 4, 3.4); }); } }); }); } g.globalAlpha = 1; } });
// 으앙: 커다란 공갈 젖꼭지가 퐁 빠져 날아가고, 눈물 두 줄기가 분수처럼 솟으며 뜨거운 울음이 겹겹이 번진다
X.kind('hui_cry', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = min(1, el * 9) * (1 - u01((el - p.dur + 0.3) * 3.6)), i, j, b = el - 0.3, tm = V.calmN ? 0.3 : el, q = u01(b / 0.5); if (b > 0) { for (i = 0; i < 5; i++) { var u = (b * 1.5 - i * 0.2); if (u <= 0 || u >= 1) continue; var R = 14 + 80 * u; g.globalAlpha = a * (1 - u) * 0.9; g.fillStyle = [HD.red, HD.orange, HD.yellow][i % 3]; g.beginPath(); for (j = 0; j <= 48; j++) { var z = j / 48 * PI * 2, r = R + (j % 2 ? 3 : -2) * (1 + u); g.lineTo(x + cos(z) * r, y - 6 + sin(z) * r * 0.66); } for (j = 48; j >= 0; j--) { z = j / 48 * PI * 2; r = R - 7 * (1 - u * 0.5) + (j % 2 ? 3 : -2) * (1 + u); g.lineTo(x + cos(z) * r, y - 6 + sin(z) * r * 0.66); } g.fill(); } [-1, 1].forEach(function (s) { var P = [], m = out(b * 3); for (i = 0; i <= 14; i++) { var t = i / 14 * m; P.push([x + s * (6 + 52 * t), y - 14 - 62 * sin(PI * t * 0.92) + 10 * t]); } [[HD.deep, 7.4], [HD.blue, 5.8], [HD.glass, 2.2]].forEach(function (C) { g.globalAlpha = a * 0.92; g.fillStyle = C[0]; band(g, P, function (v) { return C[1] * (0.35 + 0.65 * v) * (0.86 + 0.14 * sin(v * 20 - tm * 26)); }); }); }); } var o = b < 0 ? 1 + 0.14 * sin(el * 40) : 1; at(g, x + p.s * 50 * q, y - 14 - (b > 0 ? 96 * sin(PI * 0.62 * q) : 0), V.calmN ? 0 : p.s * 7 * q, 1.35 * o, function () { g.globalAlpha = a * (1 - u01((b - 0.5) * 3)); g.fillStyle = HD.ink; ring(g, 0, -14, 9.6, 9.6, 5); g.fillStyle = HD.yellow; ring(g, 0, -14, 8.6, 8.6, 3); ball(g, HD.ink, 0, 0, 17.4, 9.4); ball(g, HD.blue, 0, 0, 16, 8); ball(g, HD.glass, -5, -2.6, 6, 2.2); ball(g, HD.ink, 0, 11, 7, 8.4); ball(g, HD.skin, 0, 11, 5.8, 7.2); }); g.globalAlpha = 1; } });
both(function (big) {
  reg('huidong', big, {
    cast: function (c) { open(c).dim(big ? 1.7 : 1.2).castPose(HD.pink).sfx('ready').light(c.ux, c.uy, 34, HD.pale, 0.45, 0.4); },
    beat: function (c) { var ids = c.ids || [], cols = big ? [HD.orange, HD.yellow, HD.blue] : [HD.milk, HD.pink, HD.yellow], t0 = big ? 0.42 : 0.04; chips(c, cols, 3); c.sfx('swoosh').shake(0.12); c.pose('shake', big ? 0.9 : 0.2, 2); if (big) { c.fx('hui_cry', { x: c.o[0], y: c.o[1], s: c.s, dur: 1.55 }); c.at(0.3, function () { c.boom('shout').shake(0.42).stop(0.07).flash(HD.pale, 0.08).light(c.o[0], c.o[1], 44, HD.orange, 0.7, 0.6); c.wash(HD.red, 0.08, 0.9); }); [0.55, 0.8, 1.05].forEach(function (t) { c.at(t, function () { c.boom('shout').shake(0.2); }); }); } c.hits(function (x, y, i) { c.at(t0 + i * 0.1, function () { c.sfx('swoosh'); var q = c.pos(ids[i]) || [x, y]; c.fx('hui_toss', { x: c.o[0], y: c.o[1], tid: ids[i], lx: q[0], ly: q[1], toy: i % 5, bn: i % 2 ? 1 : -1, sz: big ? 1 : 1.05, go: 0.3, dur: 0.85 }); }); }, 5); many(c, t0 + 0.3, 0.1, function (q, i) { c.boom(i % 2 ? 'hit' : 'punch').shake(0.16).burst(q[0], q[1] - 0.3, cols, 6, { spd: 60, up: 40, life: 0.5, grav: 90, size: 2 }); if (!i && !big) c.stop(0.05); }); }
  });
});

// ───────── 또치 · 긴 다리와 서커스 천막 ─────────
var TT = { skin: '#f0a878', dark: '#6a2c22', feather: '#f4f0f8', shade: '#b9a8d0', plum: '#4a3266', red: '#e2343e', white: '#fff8ea', gold: '#ffcf3c', gold2: '#c8841c', blue: '#4a8cf0', pale: '#fff6d0', pink: '#ff9ab8' };
function leg(g, L, bend) {      // 타조 다리: 허벅지 깃, 긴 정강이, 두 발가락 (뿌리가 원점, 발이 +x)
  var kx = L * 0.46, ky = -bend * 16; g.lineCap = 'round'; g.lineJoin = 'round'; [[TT.dark, 8.6], [TT.skin, 5.4]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); g.moveTo(0, 0); g.lineTo(kx, ky); g.lineTo(L, 0); g.stroke(); g.lineWidth = C[1] * 0.9; g.beginPath(); g.moveTo(L, 0); g.lineTo(L + 13, -7); g.moveTo(L, 0); g.lineTo(L + 14, 5); g.stroke(); }); g.lineCap = 'butt'; g.lineJoin = 'miter'; ball(g, TT.dark, kx, ky, 6); ball(g, TT.skin, kx, ky, 4.4); for (var i = 0; i < 5; i++) at(g, 4 + i * 3, ky * (i / 14), -0.9 + i * 0.4, 1, function () { ball(g, TT.plum, 4, 0, 13, 6.4); ball(g, i % 2 ? TT.shade : TT.feather, 4, -0.6, 11.6, 5); });
}
// 긴 다리 하나가 박자마다 다른 쪽으로 쭉 뻗어 걷어찬다. 깃털이 풀풀 날린다. 각성은 뒤에 줄무늬 천막이 서고 조명이 돈다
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

// 차현수가 팔을 펴고 고치를 깨는 동작은 quillarm.js에서 실제 타격 순서로 그린다.
both(function (big) {
  var B = big ? [0.44, 0.64, 0.84, 1.44] : [0.42, 0.62, 1.04];
  U.combo('w_hyunsu' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3.4], k: 1.21, desc: '날개로 몸을 감싸 버틴다. 안의 빛이 세 번 뛰며 둘레 2칸 적을 베고, 날개를 활짝 열어 한 번 더 찌른다. 모두 더해 290%. 두 칸 밀어내고 게이지를 45 깎는다. 둘레 3칸 아군은 게이지 +25.' } : { beats: B, w: [1, 1, 1.9], k: 1.18, desc: '한쪽 팔이 날 선 날개로 바뀌어 둘레 2칸 적을 세 번 휩쓴다. 모두 더해 220%. 두 칸 밀어내고 게이지를 30 깎는다.' });
});

// ───────── 박형석 · 거울과 두 그림자 ─────────
var HK = { ink: '#14161f', a: '#3c62b8', b: '#e0913a', glass: '#cfe6f8', glass2: '#8fb4d6', frame: '#4a3a30', gold: '#d9ae62', pale: '#f8fcff', wrap: '#f4efe4' };
function shade(g, slim, k) {      // 얼굴 없는 그림자. slim 1 = 길고 곧은 몸, 0 = 둥글고 작은 몸. k = 주먹을 내민 만큼
  var h = slim ? 44 : 31, w = slim ? 9 : 14; ball(g, g.fillStyle, 0, -h - 6, slim ? 6 : 7.4, slim ? 7 : 7.4); g.beginPath(); g.moveTo(-w * 0.8, -h); g.quadraticCurveTo(0, -h - 5, w * 0.8, -h); g.quadraticCurveTo(w * (slim ? 1 : 1.35), -h * 0.6, w * (slim ? 0.7 : 1.15), -h * 0.36); g.lineTo(w * 1.15 + 5 * k, 4); g.lineTo(w * 0.35 + 5 * k, 4); g.lineTo(0, -h * 0.22); g.lineTo(-w * 0.6 - 6 * k, 4); g.lineTo(-w * 1.35 - 6 * k, 4); g.lineTo(-w * (slim ? 0.7 : 1.15), -h * 0.36); g.quadraticCurveTo(-w * (slim ? 1 : 1.35), -h * 0.6, -w * 0.8, -h); g.fill(); g.strokeStyle = g.fillStyle; g.lineCap = 'round'; g.lineWidth = slim ? 5 : 6.6; g.beginPath(); g.moveTo(w * 0.6, -h + 4); g.lineTo(w + 6 + 6 * k, -h + 9 - 4 * k); g.lineTo(w + 5 + 22 * k, -h - 2 + 6 * k); g.moveTo(-w * 0.6, -h + 4); g.lineTo(-w - 5, -h + 13); g.lineTo(-w + 3, -h + 7); g.stroke(); g.lineCap = 'butt'; ball(g, g.fillStyle, w + 7 + 23 * k, -h - 2 + 6 * k, slim ? 4.4 : 5.4);
}
// 전신 거울: 앞에는 둥근 그림자, 거울 속에는 긴 그림자. 같은 자세를 따라 하다가 거울이 깨지며 둘이 하나로 겹친다
X.kind('hyeong_mirror', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = min(1, el * 9) * (1 - u01((el - p.dur + 0.24) * 4.2)), up = out(el * 6), i, Y = y - 14, b = p.big ? el - p.brk : -1, k = V.calmN ? 0.5 : 0.5 + 0.5 * sin(el * 15); if (b < 0) at(g, x, Y, 0, [1, up], function () { g.globalAlpha = a; box(g, HK.ink, -25, -74, 50, 78); box(g, HK.frame, -23.6, -72.6, 47.2, 75.2); box(g, HK.gold, -20.6, -69.6, 41.2, 69.2); box(g, HK.glass2, -18.6, -67.6, 37.2, 65.2); g.globalAlpha = a * 0.55; col(g, HK.glass, [-18, -67, 2, -67, -18, -30]); col(g, HK.glass, [18, -44, 18, -20, 2, -3, -8, -3]); g.globalAlpha = a * 0.92; g.save(); g.beginPath(); g.rect(-18.6, -67.6, 37.2, 65.2); g.clip(); g.translate(-4, -6); g.fillStyle = HK.a; shade(g, 1, k); g.restore(); }); else for (i = 0; i < 14; i++) { var z = i * 2.4, v = 34 + 70 * hs(i, 3); at(g, x + (hs(i, 5) - 0.5) * 34 + cos(z) * v * b * 1.4, Y - 66 * hs(i, 7) + sin(z) * v * b * 0.6 - 30 * b + 170 * b * b, b * 9 * (hs(i, 9) - 0.5), 1, function () { g.globalAlpha = a * (1 - u01((b - 0.4) * 3)); col(g, i % 3 ? HK.glass : HK.glass2, [-7, 3, 1, -9, 7, 1, -1, 7]); g.globalAlpha *= 0.8; col(g, W, [-4, 2, 1, -6, 2, 0]); }); } g.globalAlpha = 1; } });
// 적마다 그림자가 나타나 한 가지씩 다른 자세로 친다: 짝수는 둥근 이, 홀수는 긴 이. 각성은 둘이 양쪽에서 한꺼번에
X.kind('hyeong_hit', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, F = U.follow(V, p), q = out(el * 9), a = 1 - u01((el - 0.2) * 5), i; (p.two ? [0, 1] : [p.n % 2]).forEach(function (m) { var s = (p.two ? (m ? 1 : -1) : p.sd), r = [0, -0.35, 0.3, -0.15, 0.5][p.n % 5]; at(g, F[0] - s * (33 - 11 * q), F[1] + 8, s * r * 0.5, [s * 0.68, 0.68], function () { for (i = 2; i >= 0; i--) { g.globalAlpha = a * (i ? 0.16 : 0.9); g.fillStyle = m ? HK.a : HK.b; g.save(); g.translate(-i * 10 * (1 - q * 0.5), 0); shade(g, m, q); g.restore(); if (!i) { g.globalAlpha = a; g.fillStyle = HK.wrap; ball(g, HK.wrap, (m ? 9 : 14) + 7 + 23 * q, (m ? -44 : -31) + 4, 4.4); } } }); }); if (el > 0.07) { g.globalAlpha = a; g.fillStyle = HK.pale; for (i = 0; i < 8; i++) at(g, F[0], F[1] - 16, i * PI / 4 + p.n, 1, function () { lens(g, 5, 11 + 60 * (el - 0.07), 2.2); g.fill(); }); } g.globalAlpha = 1; } });
both(function (big) {
  reg('hyungseok', big, {
    cast: function (c) { open(c).dim(big ? 1.6 : 1.2).castPose(HK.gold).sfx('ready').light(c.ux, c.uy, 34, HK.glass, 0.45, 0.4); },
    beat: function (c) { var ids = c.ids || [], cols = [HK.b, HK.a, HK.pale], t0 = big ? 0.56 : 0.16, gap = big ? 0.13 : 0.12; chips(c, cols, 3); c.sfx('blink').shake(0.1); c.fx('hyeong_mirror', { x: c.o[0], y: c.o[1], big: big, brk: 0.46, dur: big ? 1.3 : 0.95 }); if (big) c.at(0.46, function () { c.boom('iceBreak').shake(0.3).flash(HK.pale, 0.08).light(c.o[0], c.o[1] - 2, 40, HK.glass, 0.6, 0.3); }); many(c, t0, gap, function (q, i, id) { c.fx('hyeong_hit', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], n: i, sd: i % 2 ? -1 : 1, two: big, dur: 0.42 }); c.at(0.07, function () { c.boom(i % 2 ? 'kick' : 'punch').shake(big ? 0.24 : 0.18).light(q[0], q[1], 28, HK.pale, 0.5, 0.18).burst(q[0], q[1] - 0.6, cols, 6, { spd: 72, up: 34, life: 0.45, size: 2 }); if (!i) c.stop(0.05); }); }); }
  });
});

// ───────── 한수영 · 펜과 검은 불꽃 ─────────
both(function (big) {
  var B = big ? [0.44, 0.62, 0.8, 1.36] : [0.46, 0.62, 0.78, 1.16];
  U.combo('w_sooyoung' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 4], k: 1.07, desc: '3칸 안의 적 하나를 원고지로 에워싸 세 번 태우고, 큰 펜을 꽂아 검은 불기둥을 올린다. 모두 더해 마법 400%. 공격을 12초 동안 35% 낮추고 게이지를 40 깎는다. 다 쓰면 자리를 옮긴다.' } : { beats: B, w: [1, 1, 1, 2], k: 1.1, desc: '펜이 둘로 나뉘어 3칸 안의 적 하나를 양쪽에서 번갈아 세 번 긋고, 함께 엇갈려 긋는다. 모두 더해 마법 320%. 공격을 10초 동안 30% 낮추고 나는 자리를 옮긴다.' });
});

// ───────── 한대위 · 물을 뿜는 해태 석상 ─────────
// 세 번 솟는 샘과 아홉 번 부서지는 파도는 tidegate.js에서 타격을 따라간다.
both(function (big) {
  var B = big ? [0.46, 0.66, 0.86, 1.46] : [0.46, 0.68, 1.02];
  U.combo('w_daewi' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3], k: 1.15, desc: '큰 해태가 물을 세 번 뿜고, 하늘로 솟은 물기둥이 큰 물결로 무너진다. 둘레 3칸 적에게 모두 더해 230%, 게이지를 45 깎는다. 같은 범위 아군의 상태 이상을 씻고 게이지 +25.' } : { beats: B, w: [1, 1, 1.5], k: 1.13, desc: '해태를 불러 둘레 3칸에 물을 세 번 쏟는다. 적에게 모두 더해 180%, 게이지를 35 깎는다. 같은 범위 아군의 상태 이상을 물로 씻어 푼다.' });
});

// ───────── 영희 · 무궁화와 달고나 ─────────
// 꽃가지와 설탕 조각은 sugarcut.js에서 실제 여섯 발과 아홉 타에 맞춘다.
both(function (big) {
  var B = big ? [0.42, 0.62, 0.82, 1.42] : [0.42, 0.76, 1.16];
  U.combo('w_youngi' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3.4], k: 1.31, desc: '큰 달고나를 바늘로 세 번 찌르고, 쩍 갈라 조각을 튀긴다. 둘레 3칸 적에게 모두 더해 220%, 게이지를 60 깎고 9초 동안 느리게 한다. 표식으로 8초 동안 피해를 20% 더 받게 한다. 하필 우산이다.' } : { beats: B, w: [1, 1, 1.8], k: 1.27, desc: '꽃이 필 때마다 붉은 빛이 둘레 3칸 적을 겨눈다. 세 번에 모두 더해 170%, 게이지를 45 깎고 7초 동안 느리게 한다. 움직인 사람은 탈락.' });
});
})();
