// 명품 필살기 (ab): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   새벽 영웅 열 명. 우리가 지은 사람들이라, 저마다의 말과 곁이야기(wi_dawn.js)에서 한 장면씩: 성돌 = 닫히는 돌문과 사람의 성, 달마루 = 달빛 말, 나래 = 깃털과 날개 달린 편지, 해솔 = 등대와 키,
//   바람결 = 풀밭과 갈라지는 돛, 노을 = 봉화와 수평선, 빛나 = 새벽 종과 깨는 마을, 온유 = 은방울꽃과 그림자 꽃밭, 별하 = 쌍둥이 별과 별고래, 무영 = 그림자 바늘과 해를 가린 손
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

// ───────── 성돌 · 닫히는 돌문과 사람의 성 ─────────
var SE = { stone: '#b3a58f', dark: '#5b4c40', light: '#ded2ba', iron: '#46506a', brass: '#e2a63e', gold: '#ffd877', ink: '#2d2430', blue: '#5470a6', warm: '#ffe9b0' };
function leaf(g, s, door) {      // 문짝 하나 (안쪽 모서리가 x=0, 바깥이 s 쪽). door = 고양이 문
  var i, j; box(g, SE.ink, s > 0 ? 0 : -35, -62, 35, 66); for (j = 0; j < 5; j++) for (i = 0; i < 2; i++) { var X0 = (s > 0 ? 1.4 : -33.6) + i * 16.4; box(g, SE.stone, X0, -60.6 + j * 12.8, 15.4, 11.6); box(g, SE.light, X0, -60.6 + j * 12.8, 15.4, 2); } box(g, SE.iron, s > 0 ? 0 : -35, -50, 35, 4.6); box(g, SE.iron, s > 0 ? 0 : -35, -18, 35, 4.6); for (i = 0; i < 4; i++) { ball(g, SE.brass, s * (5 + i * 8.4), -47.7, 1.7); ball(g, SE.brass, s * (5 + i * 8.4), -15.7, 1.7); } ball(g, SE.ink, s * 7, -32, 5); g.fillStyle = SE.brass; ring(g, s * 7, -32, 4.4, 4.4, 1.8);
  if (door) { g.fillStyle = SE.ink; g.beginPath(); g.moveTo(s * 14, 4); g.lineTo(s * 14, -5); g.arc(s * 20, -5, 6, s > 0 ? PI : 0, s > 0 ? 0 : PI, s < 0); g.lineTo(s * 26, 4); g.fill(); ball(g, SE.gold, s * 18, -4, 1.1); ball(g, SE.gold, s * 22, -4, 1.1); }
}
// 양쪽에서 돌문이 미끄러져 와 쿵 닫힌다. 작은 문 안에는 고양이 눈
X.kind('seongd_gate', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = min(1, el * 9) * (1 - u01((el - p.dur + 0.3) * 3.4)), i, Y = y - 15; g.globalAlpha = a; [-1, 1].forEach(function (s, i) { var q = u01((el - p.at[i] + 0.2) / 0.2), h = 1 - q * q, sh = V.calmN || q < 1 ? 0 : sin((el - p.at[i]) * 60) * 1.6 * (1 - u01((el - p.at[i]) * 6)); at(g, x + s * (74 * h + 0.6) + sh, Y, 0, [1.3, 1.06], function () { g.globalAlpha = a * u01(q * 4); leaf(g, s, s > 0); }); }); g.globalAlpha = a * u01((el - p.at[1]) * 6); box(g, SE.dark, x - 51, Y - 74, 102, 9); for (i = 0; i < 7; i++) { box(g, SE.dark, x - 51 + i * 15.3, Y - 82, 10, 9); box(g, SE.light, x - 50 + i * 15.3, Y - 81, 8, 2); } g.globalAlpha = 1;
} });
function guard(g, i) {      // 팔을 건 마을 사람 하나: 머리는 저마다, 몸은 돌이 된다
  col(g, SE.ink, [-9.4, -26, 9.4, -26, 11, 9, -11, 9]); col(g, i % 2 ? SE.stone : SE.light, [-8, -24.6, 8, -24.6, 9.4, 7.6, -9.4, 7.6]); box(g, SE.dark, -9, -14, 18, 1.2); box(g, SE.dark, -9.6, -3, 19.2, 1.2); box(g, SE.dark, -1, -24, 1.2, 10); box(g, SE.dark, 3, -13, 1.2, 10); box(g, SE.ink, -14, -22, 28, 6.4); box(g, SE.stone, -14, -21, 28, 4.4); ball(g, SE.ink, 0, -32, 6.6); ball(g, '#e8b88c', 0, -31.6, 5.4); g.fillStyle = ['#553323', '#d8d2c6', '#2c2433', '#8a5a34'][i % 4]; g.beginPath(); g.arc(0, -32.6, 5.8, PI, 6.3); g.fill(); if (i % 3 === 0) ball(g, g.fillStyle, 0, -39, 2.6); ball(g, SE.ink, -2, -31, 0.9); ball(g, SE.ink, 2, -31, 0.9);
}
// 사람이 성이다: 마을 사람들이 둘레에서 솟아 팔을 걸고, 그 줄이 돌벽이 된다. 마지막에 다 함께 발을 구른다
X.kind('seongd_wall', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = 1 - u01((el - p.dur + 0.3) * 3.4), n = p.lean ? 10 : 14, i, o = []; for (i = 0; i < n; i++) o.push(i); o.sort(function (A, B) { return sin(A / n * PI * 2 + 0.2) - sin(B / n * PI * 2 + 0.2); }); var b = el - p.hit, st = V.calmN ? 0 : b < -0.24 ? 0 : b < 0 ? 9 * sin(PI * u01((b + 0.24) / 0.24)) : 0; o.forEach(function (i) { var z = i / n * PI * 2 + 0.2, u = out((el - 0.1 - Math.abs(i - n / 2) * 0.045) * 6); if (u <= 0) return; at(g, x + cos(z) * 58, y + 3 + sin(z) * 43 - st, 0, [0.88, 0.88 * u], function () { g.globalAlpha = a * (sin(z) > 0.5 ? 0.8 : 1); guard(g, i); }); }); g.globalAlpha = 1;
} });
both(function (big) {
  var B = big ? [0.42, 0.62, 0.82, 1.4] : [0.4, 0.8], l0 = B.length - 1;
  if (!U.combo('w_seongdol' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3], k: 1.25, desc: '마을 사람들이 팔을 걸고 성이 된다. 둘레 2칸 적을 세 번 밀치고, 다 함께 발을 굴러 한 번 더 친다. 모두 더해 230%. 6초 동안 나를 노리게 하고 둘레 3칸 아군에게 공격의 140%만큼 보호막을 준다.' } : { beats: B, w: [1, 1.6], k: 1.1, desc: '돌문 두 짝을 쿵, 쿵 닫아 둘레 2칸 적을 두 번 친다. 모두 더해 180%. 5초 동안 나를 노리게 하고 둘레 2칸 아군에게 공격의 100%만큼 보호막을 준다.' })) return;
  reg('seongdol', big, {
    cast: function (c) { open(c).dim(B[l0] + 0.5).castPose(SE.gold).pose('sink', B[0], 4).sfx('ready').light(c.ux, c.uy, 38, SE.gold, 0.4, 0.5); if (big) c.fx('seongd_wall', { x: c.ux, y: c.uy, lean: c.lite, hit: B[3], dur: B[3] + 0.6 }); else c.fx('seongd_gate', { x: c.ux, y: c.uy, at: B, dur: B[1] + 0.65 }); },
    beat: function (c, i, last) { var x = c.ux, y = c.uy, cols = [SE.stone, SE.dark, SE.gold]; chips(c, cols, 4); if (!last) { c.boom('slam').shake(0.22).stop(0.04); c.ring(x, y + 0.2, 40, SE.light, { dur: 0.35, w: 2 }); return; } bang(c, big, 'slam', x, y, SE.warm, cols, -PI / 2, 3); c.fx('shock', { x: x, y: y + 0.2, r0: 10, r: big ? 64 : 48, w: 5, c: SE.light, dust: SE.stone, dur: 0.5 }); c.fx('crack', { x: x, y: y + 0.4, r: big ? 34 : 28, n: 9, c: SE.gold, dur: 2 }); c.at(0.25, function () { c.ring(x, y, big ? 52 : 36, SE.gold, { dur: 0.55, rise: 6 }).sfx('shield'); }); }
  });
});

// ───────── 달마루 · 달빛 말 ─────────
both(function (big) {
  reg('dalma', big, {
    cast: function (c) { DS.WI_FXH.con(c); DS.moonride.start(c, big); },
    pulse: function (c) { DS.moonride.step(c, false); },
    beat: function (c, i, last) { DS.moonride.step(c, last); },
    cancel: function (c) { DS.moonride.cancel(c); }
  });
});

// ───────── 나래 · 깃털과 날개 달린 편지 ─────────
var NR = { ink: '#2a1838', plum: '#5e2a58', rose: '#e8608c', pink: '#ffb0cc', paper: '#fff6e0', shade: '#d8c4a8', red: '#d83a54', moon: '#ffeeb8' };
function plume(g, L, c1, c2) { g.fillStyle = c1; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-L * 0.4, -L * 0.24, -L, -L * 0.05); g.lineTo(-L * 0.78, L * 0.02); g.lineTo(-L * 0.86, L * 0.09); g.quadraticCurveTo(-L * 0.4, L * 0.2, 0, 0); g.fill(); g.fillStyle = c2; lens(g, -L * 0.92, -1, 0.9); g.fill(); }
// 그림자 날개 한 쌍이 활짝 열린다 (깃 하나하나가 보인다). 각성은 둥근 달 앞에서
X.kind('narae_wings', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = min(1, el * 10) * (1 - u01((el - p.dur + 0.28) * 3.6)), u = out(el * 4.5), fl = V.calmN ? 0 : sin(el * 7) * 0.09, i; if (p.big) { g.globalAlpha = a * 0.25; ball(g, NR.moon, x, y - 38, 49 * u); g.globalAlpha = a * 0.95; ball(g, NR.moon, x, y - 38, 39 * u); } [-1, 1].forEach(function (s) { at(g, x + s * 3, y - 14, 0, [s, 1], function () { for (i = 0; i < 8; i++) { var r = PI + (-0.9 + i * 0.26) * u + 0.5 * (1 - u) + fl * (8 - i) / 4 + PI; at(g, 3 + i * 0.5, i * 0.8, r, -1, function () { g.globalAlpha = a; plume(g, (62 - i * 5.4) * (0.4 + 0.6 * u), i % 2 ? NR.ink : NR.plum, NR.rose); }); } }); }); g.globalAlpha = 1; } });
// 맞을 이마다 하나씩 날아간다. 기본은 깃털이 박히고, 각성은 편지가 열리며 그림자 새가 튀어나온다
X.kind('narae_send', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = X.ease(u01(el / p.go)), U1 = U.follow(V, p), b = max(0, el - p.go), a = 1 - u01((el - p.dur + 0.25) * 4), hx = p.hx * 16 + 8, hy = p.hy * 16 - 8, dx = U1[0] - hx, dy = U1[1] - 6 - hy, L = Math.sqrt(dx * dx + dy * dy) || 1, bend = p.bd * sin(PI * q), X0 = hx + dx * q - dy / L * bend, Y0 = hy + dy * q + dx / L * bend, A = Math.atan2(dy, dx) + p.bd * 0.03 * cos(PI * q); if (!p.mail) { at(g, X0, Y0, A, 1, function () { g.globalAlpha = a * 0.35 * (1 - u01(b * 5)); g.fillStyle = NR.rose; lens(g, -62 * q, 0, 4); g.fill(); g.globalAlpha = a; g.translate(3, 0); at(g, 0, -0.8, 0, 1.12, function () { plume(g, 36, NR.pink, NR.pink); }); plume(g, 36, NR.plum, NR.paper); }); g.globalAlpha = 1; return; }
  var o = out(b * 4), w = V.calmN ? 0.6 : Math.abs(sin(el * 19)); at(g, X0, Y0 - 12 * o, q < 1 ? 0.18 * sin(el * 13) : 0, 1, function () { g.globalAlpha = a; [-1, 1].forEach(function (s) { at(g, s * 9, -3, s * (-0.5 + 0.9 * w) * (1 - o * 0.5), [s, 1], function () { for (var i = 0; i < 3; i++) at(g, 0, i * 2, PI - 0.35 + i * 0.35, 1, function () { plume(g, 17 - i * 3, NR.pink, NR.rose); }); }); }); box(g, NR.ink, -11, -8, 22, 16); box(g, NR.paper, -9.8, -6.8, 19.6, 13.6); col(g, NR.shade, [-9.8, 6.8, 0, -1, 9.8, 6.8]); at(g, 0, -6.8, 0, [1, 1 - 2 * o], function () { col(g, NR.ink, [-11, 0, 0, 11, 11, 0]); col(g, NR.paper, [-9, 0.6, 0, 9.4, 9, 0.6]); }); if (o < 0.3) ball(g, NR.red, 0, 2, 2.6); }); if (b > 0) { var r = out(b * 2.6); at(g, X0, Y0 - 18 - 30 * r, 0, 0.6 + 0.7 * r, function () { g.globalAlpha = a * (1 - u01((b - 0.35) * 3)); g.fillStyle = NR.ink; g.beginPath(); g.moveTo(0, 10); g.quadraticCurveTo(-4, 3, -4, -2); g.quadraticCurveTo(-13, -12 + 14 * w, -25, -6 + 13 * w); g.quadraticCurveTo(-15, -3 + 5 * w, -5, 5); g.lineTo(-3, 13); g.lineTo(3, 13); g.lineTo(5, 5); g.quadraticCurveTo(15, -3 + 5 * w, 25, -6 + 13 * w); g.quadraticCurveTo(13, -12 + 14 * w, 4, -2); g.quadraticCurveTo(4, -9, 0, -9); g.quadraticCurveTo(-4, -8, -4, -2); g.fill(); ball(g, NR.pink, 1.4, -5, 1.1); }); } g.globalAlpha = 1;
} });
both(function (big) {
  reg('narae', big, {
    cast: function (c) { open(c).dim(big ? 1.5 : 1.1).castPose(NR.rose).sfx('swoosh').light(c.ux, c.uy, 38, NR.rose, 0.45, 0.4); },
    beat: function (c) { var ids = c.ids || [], go = big ? 0.42 : 0.24, cols = [NR.rose, NR.plum, NR.paper], n = 0; c.fx('narae_wings', { x: c.o[0], y: c.o[1], big: big, dur: big ? 1.15 : 0.72 }); c.sfx('leap').shake(0.12); if (big) c.wash(NR.ink, 0.1, 1); c.hits(function (x, y, i) { c.burst(x, y - 0.2, cols, 3, { spd: 45, up: 34, life: 0.4, size: 2 }); c.at(0.1 + i * 0.09, function () { c.sfx(big ? 'flip' : 'arrow'); c.fx('narae_send', { x: x, y: y, tid: ids[i], lx: x, ly: y, hx: c.o[0], hy: c.o[1], mail: big, bd: (i % 2 ? 1 : -1) * (big ? 26 : 14), go: go, dur: go + (big ? 0.75 : 0.5) }); }); c.at(0.1 + i * 0.09 + go, function () { var q = c.pos(ids[i]) || [x, y]; c.boom('slash').shake(big ? 0.26 : 0.18).light(q[0], q[1], 30, NR.pink, 0.55, 0.2).spray(q[0], q[1] - 0.3, cols, big ? 7 : 6, -PI / 2, 2.4, { spd: 80, up: 30, life: 0.6, grav: 60, size: 2 }); if (++n === 1) c.stop(0.05); }); }, 4); }
  });
});

// ───────── 해솔 · 등대와 키 ─────────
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

// ───────── 바람결 · 풀밭과 갈라지는 돛 ─────────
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

// ───────── 노을 · 봉화와 수평선 ─────────
var NO = { fire: '#ff6a26', hot: '#ffc640', pale: '#fff4c6', red: '#c62a26', dark: '#3a1826', stone: '#8a7a70', wood: '#6a4028', dusk: '#ff9a5a', rose: '#e8587a', sea: '#28406e', sail: '#d8403a' };
function blaze(g, x, y, h, w, el, sd) { [[NO.red, 1.12], [NO.fire, 0.94], [NO.hot, 0.66], [NO.pale, 0.34]].forEach(function (C, j) { var m = C[1], s = sin(el * 9 + sd + j) * w * 0.22; g.fillStyle = C[0]; g.beginPath(); g.moveTo(x - w * m * 0.8, y); g.bezierCurveTo(x - w * 1.5 * m, y - h * 0.42 * m, x - w * 0.3 * m + s, y - h * 0.5 * m, x + s * 1.4, y - h * m); g.bezierCurveTo(x + w * 0.35 * m + s, y - h * 0.62 * m, x + w * 1.4 * m, y - h * 0.46 * m, x + w * m * 0.8, y); g.quadraticCurveTo(x, y + w * 0.36 * m, x - w * m * 0.8, y); g.fill(); }); }
// 불화살: 높이 떠서 p.go 에 떨어진다. 불꼬리가 길게 남는다
X.kind('nol_arrow', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, u = u01(el / p.go), P = [], i, x1 = p.x1 * 16 + 8, y1 = p.y1 * 16 + 6, a = 1 - u01((el - p.go) * 6); function pt(v) { return [x + (x1 - x) * v, y - 8 + (y1 - y + 8) * v - sin(PI * v) * p.h]; } for (i = 0; i <= 14; i++) P.push(pt(max(0, u - 0.42 + 0.42 * i / 14))); [[NO.fire, 1, 0.45], [NO.hot, 0.55, 0.9], [NO.pale, 0.22, 1]].forEach(function (C) { g.globalAlpha = a * C[2]; g.fillStyle = C[0]; band(g, P, function (v) { return p.w * C[1] * v; }); }); if (u < 1) { var A = pt(u), B = pt(max(0, u - 0.03)); at(g, A[0], A[1], Math.atan2(A[1] - B[1], A[0] - B[0]), p.w / 7, function () { g.globalAlpha = 1; box(g, NO.dark, -30, -1.2, 30, 2.4); col(g, NO.red, [-34, -4, -24, -3, -20, 0, -24, 3, -34, 4, -30, 0]); at(g, -2, 0, PI / 2, 0.8, function () { blaze(g, 0, 4, 20, 6, el, 1); }); col(g, NO.pale, [-2, -3, 7, 0, -2, 3]); }); } g.globalAlpha = 1; } });
// 봉화: 돌로 쌓은 단 위로 불이 치솟고, 연기가 세 덩이로 끊겨 오른다 (신호)
X.kind('nol_beacon', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = 1 - u01((el - p.dur + 0.3) * 3.4), u = out(el * 6), i, tm = V.calmN ? 0 : el; for (i = 0; i < 3; i++) { var b = u01((el - 0.12 - i * 0.16) * 1.5); if (!b) continue; g.globalAlpha = a * 0.6 * (1 - b * 0.55); [[NO.dark, 1.1], [NO.rose, 1]].forEach(function (C) { var r = (8 + 9 * b) * C[1], Y1 = y - 44 - 56 * b, X1 = x + 5 * sin(i * 2 + b * 4); g.fillStyle = C[0]; g.beginPath(); [[-0.8, 0.1, 0.7], [0.8, 0.1, 0.7], [0, -0.35, 0.95], [0, 0.35, 0.8]].forEach(function (Q) { g.moveTo(X1, Y1); g.arc(X1 + Q[0] * r, Y1 + Q[1] * r, Q[2] * r, 0, 7); }); g.fill(); }); } g.globalAlpha = a; col(g, NO.dark, [x - 19, y + 10, x - 13, y - 12, x + 13, y - 12, x + 19, y + 10]); for (i = 0; i < 9; i++) box(g, NO.stone, x - 14 + (i % 3) * 10 - (i > 5 ? 2 : 0), y - 10 + ((i / 3) | 0) * 6.6, 8.6, 5.4); col(g, NO.wood, [x - 17, y - 11, x + 17, y - 14, x + 17, y - 17, x - 17, y - 14]); col(g, NO.wood, [x + 17, y - 11, x - 17, y - 14, x - 17, y - 17, x + 17, y - 14]); blaze(g, x, y - 13, 56 * u, 14 * u, tm, p.sd); g.globalAlpha = 1; } });
// 수평선에 불을: 옆으로 길게 불이 이어지고, 그 너머 노을빛 하늘에 붉은 돛배의 그림자가 선다
X.kind('nol_horizon', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = min(1, el * 8) * (1 - u01((el - p.dur + 0.3) * 3.4)), u = out(el * 2.8), i, tm = V.calmN ? 0 : el, Y = y - 6, RX = 88 * u; g.save(); g.beginPath(); g.rect(x - 110, Y - 90, 220, 90); g.clip(); [[NO.rose, 1, 0.34], [NO.dusk, 0.8, 0.45], [NO.hot, 0.55, 0.5]].forEach(function (C) { g.globalAlpha = a * C[2]; ball(g, C[0], x, Y, RX * C[1], 60 * u * C[1]); }); at(g, x + 14 - 30 * u, Y + 14 * (1 - u) + 1.4 * sin(tm * 4), 0.03 * sin(tm * 3), 0.92, function () { g.globalAlpha = a * 0.95; col(g, NO.dark, [-34, -12, 24, -11, 38, -19, 28, 6, -26, 6]); box(g, NO.dark, -11, -62, 2.6, 52); box(g, NO.dark, 12, -52, 2.4, 42); [[-9, 58, 27], [14, 48, 20]].forEach(function (M) { g.fillStyle = NO.sail; g.beginPath(); g.moveTo(M[0], -M[1]); g.quadraticCurveTo(M[0] + M[2] * 1.2, -M[1] * 0.66, M[0] + M[2] * 0.55, -16); g.lineTo(M[0], -16); g.fill(); g.fillStyle = NO.dark; g.globalAlpha = a * 0.35; g.fillRect(M[0], -M[1] * 0.55, M[2] * 0.75, 1.6); g.globalAlpha = a * 0.95; }); }); g.restore(); g.globalAlpha = a * 0.8; g.fillStyle = NO.sea; g.save(); g.translate(x, Y + 1); lens(g, -RX * 1.12, RX * 1.12, 6); g.fill(); g.restore(); g.globalAlpha = a; for (i = -5; i <= 5; i++) { var b = out((el - Math.abs(i) * 0.045) * 6); if (b > 0) blaze(g, x + i * 16.4, Y + 5 + (i % 2 ? 3 : 0), (25 + 13 * hs(i + 9, 3)) * b * (1 - 0.45 * u01((el - 0.5) * 1.6)), 8.4 * b, tm, i); } g.globalAlpha = 1; } });
both(function (big) {
  reg('nol', big, {
    cast: function (c) { open(c).dim(1.3).castPose(NO.fire).pose('back', 0.16, 6).sfx('arrow').light(c.ux, c.uy, 36, NO.fire, 0.55, 0.3); var n = big ? 7 : 1, i; for (i = 0; i < n; i++) c.fx('nol_arrow', { x: c.ux, y: c.uy, x1: c.cx + (big ? (i - 3) * 1.55 : 0), y1: c.cy - (big ? 0.3 : 0), h: 66 + (i % 2) * 9, w: big ? 5.4 : 8, go: 0.5, dur: 0.66 }); c.at(0.26, function () { c.sfx('fallWhistle'); }); },
    beat: function (c) { var x = c.cx, y = c.cy, cols = [NO.fire, NO.hot, NO.pale]; chips(c, cols); bang(c, big, 'boom', x, y, NO.hot, cols, -PI / 2, 2.6); c.sfx('fire'); c.fx(big ? 'nol_horizon' : 'nol_beacon', { x: x, y: y - (big ? 0 : 0.3), dur: big ? 1.35 : 1.15 }); c.fx('stain', { x: x, y: y + 0.4, r: big ? 38 : 30, c: '#241008', c2: NO.fire, dur: 2.2 }); if (big) c.wash(NO.red, 0.09, 0.9); c.fx('emit', { x: x, y: y, rate: 14, n: 2, dur: 0.6, cols: cols, o: { spd: 30, up: 60, life: 0.8, grav: -20, size: 2 }, sp: big ? 70 : 34 }); }
  });
});

// ───────── 빛나 · 새벽 종과 깨는 마을 ─────────
var BN = { bronze: '#c98f3a', dark: '#5e3a1a', light: '#ffd98a', pale: '#fff7da', ink: '#241a2c', skin: '#f0c094', wrap: '#f6f0e4', red: '#d8443c', dawn: '#ffb48a', night: '#2a3158', win: '#ffd45e' };
function bell(g, z) { g.save(); g.scale(z, z); [[BN.dark, 1.05], [BN.bronze, 1]].forEach(function (C) { var m = C[1]; g.fillStyle = C[0]; g.beginPath(); g.moveTo(-9 * m, -48 * m); g.quadraticCurveTo(-21 * m, -46 * m, -21 * m, -27); g.quadraticCurveTo(-22 * m, -10, -28 * m, 4 * m); g.lineTo(28 * m, 4 * m); g.quadraticCurveTo(22 * m, -10, 21 * m, -27); g.quadraticCurveTo(21 * m, -46 * m, 9 * m, -48 * m); g.closePath(); g.fill(); }); g.fillStyle = BN.light; g.beginPath(); g.moveTo(-13, -43); g.quadraticCurveTo(-17, -26, -20, -3); g.lineTo(-14, -3); g.quadraticCurveTo(-12, -26, -8, -44); g.fill(); box(g, BN.dark, -21, -38, 42, 1.6); box(g, BN.dark, -24.6, -6, 49.2, 1.8); for (var i = 0; i < 6; i++) ball(g, BN.dark, -11 + (i % 3) * 11, -31 + ((i / 3) | 0) * 7, 1.8); ball(g, BN.dark, 0, -15, 6.6); ball(g, BN.light, 0, -15, 4.8); g.fillStyle = BN.dark; g.beginPath(); g.ellipse(0, -52, 8, 6, 0, 0, 6.2832); g.moveTo(4.4, -52); g.ellipse(0, -52, 4.4, 2.8, 0, 0, -6.2832, true); g.fill(); g.restore(); }
function fist(g) { [[BN.ink, 1.5], [BN.skin, 0]].forEach(function (C) { var o = C[1]; g.fillStyle = C[0]; g.beginPath(); g.moveTo(-40 - o, -8 - o); g.lineTo(-10, -9 - o); g.quadraticCurveTo(-8, -14 - o, 2, -14 - o); g.lineTo(11, -13 - o); g.quadraticCurveTo(17 + o, -12, 16 + o, 0); g.quadraticCurveTo(17 + o, 12, 10, 13 + o); g.lineTo(-4, 13 + o); g.lineTo(-10, 9 + o); g.lineTo(-40 - o, 8 + o); g.closePath(); g.fill(); }); for (var i = 0; i < 4; i++) { box(g, BN.wrap, -38 + i * 7.6, -8.4, 5.4, 16.8); box(g, BN.ink, 8, -7 + i * 6 - 0.6, 8, 1.2); } box(g, BN.red, -9, -10, 4, 20); at(g, -1, 6, -0.3, 1, function () { box(g, BN.ink, -4, -3.4, 13, 7); box(g, BN.skin, -3, -2.4, 11, 5); }); }
// 종이 매달려 있고 주먹이 친다. 칠 때마다 종이 흔들리고, 종 모양의 소리가 겹겹이 번진다. 각성은 뒤에서 마을의 창이 하나씩 켜진다
X.kind('bitna_bell', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = min(1, el * 9) * (1 - u01((el - p.dur + 0.3) * 3.4)), i, sw = 0, up = out(el * 5), z = p.big ? 1.3 : 1.05, Y = y - 17, s = p.s; p.at.forEach(function (T, j) { var b = el - T; if (b > 0) sw = s * (j === p.at.length - 1 ? 0.42 : 0.24) * sin(b * 11) * Math.exp(-b * 2.6); }); if (V.calmN) sw = 0; if (p.big) { g.globalAlpha = a * 0.5 * u01(el * 2); ball(g, BN.dawn, x, Y - 14, 92, 34); for (i = 0; i < 7; i++) { var X0 = x + (i - 3) * 27, h = 17 + 8 * hs(i, 3), on1 = el > p.at[min(p.at.length - 1, Math.abs(i - 3))] + 0.05, Y0 = Y - 10 - (3 - Math.abs(i - 3)) * 2; g.globalAlpha = a; box(g, BN.night, X0 - 11, Y0 - h, 22, h + 8); col(g, BN.ink, [X0 - 16, Y0 - h + 2, X0 - 7, Y0 - h - 11, X0 + 7, Y0 - h - 11, X0 + 16, Y0 - h + 2]); box(g, on1 ? BN.win : BN.ink, X0 - 6, Y0 - h + 6, 5, 7); box(g, on1 ? BN.win : BN.ink, X0 + 2, Y0 - h + 6, 5, 7); if (on1) { g.globalAlpha = a * 0.25; ball(g, BN.win, X0, Y0 - h + 9, 15); } } }
  p.at.forEach(function (T, j) { for (i = 0; i < 2; i++) { var b = (el - T - i * 0.09) * 1.7; if (b <= 0 || b >= 1) continue; var R = (22 + (j === p.at.length - 1 ? 76 : 56) * X.ease(b)); g.globalAlpha = a * (1 - b) * 0.85; g.fillStyle = i ? BN.light : BN.pale; ring(g, x, y + 2, R, R * 0.64, 5 * (1 - b) + 1); } }); g.globalAlpha = a; box(g, BN.dark, x - 1.5, Y - 100, 3, 100 - 62 * z + 8); at(g, x, Y - 64 * z + 10 * z - 40 * (1 - up), sw, 1, function () { g.translate(0, 54 * z); g.globalAlpha = a; ball(g, BN.dark, -sw * 34, 5 * z, 5 * z); bell(g, z); });
  p.at.forEach(function (T, j) { var L = j === p.at.length - 1, b = (el - T + 0.13) / 0.13, d = b < 1 ? 1 - b * b : 0.35 * out((el - T) * 4), side = L ? -s : (j % 2 ? s : -s); if (b <= 0 || el - T > (L ? 0.4 : 0.15)) return; at(g, x + side * (24 * z + 14 + 52 * d), Y - 20 * z, 0, [-side * (L ? 1.35 : 0.95), L ? 1.35 : 0.95], function () { g.globalAlpha = a * u01(b * 3) * (1 - u01((el - T - (L ? 0.24 : 0.05)) * 8)); fist(g); }); if (b >= 1 && el - T < 0.16) { g.globalAlpha = a * (1 - (el - T) * 6); g.fillStyle = BN.pale; star(g, x + side * 24 * z, Y - 20 * z, L ? 34 : 20); } }); g.globalAlpha = 1;
} });
X.sound && X.sound('bitnaBell', function (tone) { [[262, 0.12, 1.1], [524, 0.08, 0.9], [629, 0.05, 0.7], [786, 0.04, 0.5], [1310, 0.02, 0.3]].forEach(function (n) { tone(n[0], n[0] * 0.995, n[2], 'sine', n[1]); }); }, 1.5);
both(function (big) {
  var B = big ? [0.42, 0.64, 0.86, 1.5] : [0.42, 0.68, 1.08], l0 = B.length - 1;
  if (!U.combo('w_bitna' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3], k: 1.1, desc: '온 마을이 깨도록 주먹으로 큰 종을 네 번 친다. 둘레 3칸 적에게 모두 더해 기공 230%, 게이지를 45 깎는다. 같은 범위 아군의 상태 이상을 풀고 게이지 +25.' } : { beats: B, w: [1, 1, 1.8], k: 1.08, desc: '새벽 종을 주먹으로 세 번 친다. 둘레 3칸 적에게 모두 더해 기공 180%, 게이지를 35 깎는다. 같은 범위 아군의 상태 이상을 푼다.' })) return;
  reg('bitna', big, {
    cast: function (c) { open(c).dim(B[l0] + 0.5).castPose(BN.light).pose('sink', B[0], 4).sfx('ready').light(c.ux, c.uy - 1, 42, BN.light, 0.45, 0.6); c.fx('bitna_bell', { x: c.ux, y: c.uy, s: c.s, big: big, at: B, dur: B[l0] + 0.65 }); },
    beat: function (c, i, last) { var x = c.ux, y = c.uy, cols = [BN.light, BN.pale, BN.bronze]; chips(c, cols, 3); c.sfx('bitnaBell'); if (!last) { c.boom('punch').shake(0.17); return; } bang(c, big, 'punch', x, y, BN.pale, cols, -PI / 2, 3); c.sfx('quakeHit'); if (big) c.wash(BN.dawn, 0.09, 0.8); c.at(0.25, function () { c.ring(x, y, big ? 54 : 44, BN.win, { dur: 0.55, rise: 6 }).sfx('buff'); }); }
  });
});

// ───────── 온유 · 은방울꽃과 그림자 꽃밭 ─────────
var ON2 = { white: '#fbfaf2', shade: '#cfcfe6', leaf: '#3f8a5c', leaf2: '#1f4a3c', lamp: '#ffeaa0', pink: '#ffb8d4', rose: '#e06a9c', shadow: '#2c2148', violet: '#8c6bd0', mint: '#a8f0c8' };
function lily(g, r, lit) { g.fillStyle = ON2.shade; g.beginPath(); g.moveTo(0, -r); g.bezierCurveTo(-r * 1.3, -r * 0.9, -r, r * 0.4, -r * 1.05, r * 0.9); g.quadraticCurveTo(-r * 0.7, r * 0.55, -r * 0.4, r); g.quadraticCurveTo(0, r * 0.6, r * 0.4, r); g.quadraticCurveTo(r * 0.7, r * 0.55, r * 1.05, r * 0.9); g.bezierCurveTo(r, r * 0.4, r * 1.3, -r * 0.9, 0, -r); g.fill(); g.fillStyle = ON2.white; g.beginPath(); g.moveTo(-r * 0.1, -r * 0.9); g.bezierCurveTo(-r * 1.1, -r * 0.7, -r * 0.8, r * 0.3, -r * 0.8, r * 0.62); g.quadraticCurveTo(-r * 0.2, r * 0.4, r * 0.1, r * 0.66); g.bezierCurveTo(r * 0.3, 0, r * 0.4, -r * 0.7, -r * 0.1, -r * 0.9); g.fill(); if (lit) ball(g, ON2.lamp, 0, r * 0.95, r * 0.26); }
// 은방울꽃 가지가 위로 휘어 뻗고, 방울마다 불이 켜지며 꽃잎이 흩날린다. 각성은 그늘에서 두 가지가 마주 휘어 문을 이룬다
X.kind('onyu_lily', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = veil(el, p.dur), a2 = min(1, el * 6) * (1 - u01((el - p.dur + 0.3) * 3.4)), i, tm = V.calmN ? 0.4 : el; (p.big ? [-1, 1] : [p.s]).forEach(function (s) { var q = out(el * 3), P = [], n = 24, m = Math.floor(n * q); function pt(t) { return [x - s * (p.big ? 82 : 62) + s * (p.big ? 74 : 104) * sin(t * PI * 0.52), y + 2 - 86 * sin(t * PI * 0.62) + 2 * sin(tm * 2 + t * 3)]; } for (i = 0; i <= m; i++) P.push(pt(i / n)); g.globalAlpha = a; [[-0.9, 58], [-0.35, 66]].forEach(function (L, j) { at(g, x - s * (p.big ? 82 : 62), y + 6, -PI / 2 + s * (L[0] + 0.1), [q, q * s], function () { g.fillStyle = ON2.leaf2; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(L[1] * 0.4, -15, L[1], -2); g.quadraticCurveTo(L[1] * 0.5, 13, 0, 0); g.fill(); g.fillStyle = ON2.leaf; g.beginPath(); g.moveTo(2, -1); g.quadraticCurveTo(L[1] * 0.4, -12, L[1] * 0.92, -2); g.quadraticCurveTo(L[1] * 0.5, 3, 2, -1); g.fill(); }); }); g.fillStyle = ON2.leaf2; band(g, P, function (v) { return 3 - 1.6 * v; }); g.fillStyle = ON2.leaf; band(g, P, function (v) { return 1.8 - 1.1 * v; }); for (i = 0; i < 6; i++) { var t = 0.34 + i * 0.125, b = out((el - 0.18 - i * 0.07) * 6); if (b <= 0 || t > q) continue; var A = pt(t); at(g, A[0], A[1], 0.16 * sin(tm * 3.4 + i), b, function () { g.globalAlpha = a; g.fillStyle = ON2.leaf; g.fillRect(-0.7, 0, 1.4, 6); g.translate(0, 6 + 10 - i * 0.7); if (el > 0.35 + i * 0.07) { g.globalAlpha = a * 0.28; ball(g, ON2.lamp, 0, 4, 17); g.globalAlpha = a; } lily(g, 10.4 - i * 0.8, el > 0.35 + i * 0.07); }); } });
  for (i = 0; i < (p.lean ? 9 : 18); i++) { var v = (tm * 0.6 + hs(i, 3)) % 1; g.globalAlpha = a2 * sin(PI * v) * 0.95; at(g, x + (hs(i, 5) - 0.5) * 150 + 9 * sin(v * 7 + i), y - 66 + 92 * v, v * 6 + i, 1, function () { g.fillStyle = i % 3 ? ON2.pink : ON2.white; g.beginPath(); g.moveTo(0, -4.4); g.quadraticCurveTo(5, -2, 0, 4.4); g.quadraticCurveTo(-5, -2, 0, -4.4); g.fill(); }); } g.globalAlpha = 1;
} });
// 아군의 그림자에서 꽃이 핀다: 발밑의 그늘이 퍼지고 가는 줄기 끝에 흰 꽃
X.kind('onyu_shade', { L: 0, draw: function (g, p, f, time, V, x, y) { var u = out(f * 4), a = X.env(f, 0.1, 0.35), i, n = p.big ? 7 : 4; g.globalAlpha = a * 0.5; ball(g, ON2.shadow, x, y + 7, 21 * u, 9 * u); g.globalAlpha = a; for (i = 0; i < n; i++) { var z = i / n * PI * 2 + 0.4, b = out(f * 5 - 0.4 - i * 0.2), X0 = x + cos(z) * 17, Y0 = y + 8 + sin(z) * 7; if (b <= 0) continue; box(g, ON2.leaf2, X0 - 0.7, Y0 - 10 * b, 1.4, 10 * b); at(g, X0, Y0 - 10 * b, f * 1.2, 0.9 * b, function () { for (var j = 0; j < 5; j++) at(g, 0, 0, j * PI * 0.4, 1, function () { ball(g, i % 2 ? ON2.violet : ON2.shade, 0, -4, 3, 3.8); ball(g, ON2.white, 0, -4, 2, 2.8); }); ball(g, ON2.lamp, 0, 0, 1.9); }); } g.globalAlpha = 1; } });
both(function (big) {
  reg('onyu', big, {
    cast: function (c) { open(c).dim(big ? 1.8 : 1.6).castPose(ON2.mint).sfx('chant').light(c.ux, c.uy - 1, 42, ON2.lamp, 0.45, 0.6); },
    beat: function (c) { var x = c.ux, y = c.uy; c.fx('onyu_lily', { x: x, y: y, s: c.s, big: big, lean: c.lite, dur: big ? 1.85 : 1.6 }); [0.35, 0.49, 0.63].forEach(function (t) { c.at(t, function () { c.sfx('runeTick'); }); }); if (big) c.wash(ON2.shadow, 0.09, 1.1); c.at(0.66, function () { c.boom('heal'); if (big) c.sfx('shield'); }); gift(c, 0.55, [ON2.pink, ON2.white, ON2.mint], function (ax, ay) { c.fx('onyu_shade', { x: ax, y: ay, big: big, dur: 1.1 }); }); }
  });
});

// ───────── 별하 · 쌍둥이 별과 별고래 ─────────
both(function (big) {
  reg('byeol', big, {
    cast: function (c) { open(c); DS.seaStars.start(c, big, false); },
    pulse: function (c) { DS.seaStars.tap(c, false); },
    beat: function (c, i, last) { DS.seaStars.tap(c, last); },
    cancel: function (c) { DS.seaStars.cancel(c); }
  });
});

// ───────── 무영 · 그림자 바늘과 해를 가린 손 ─────────
var MY = { ink: '#120a20', plum: '#33205a', violet: '#8a4fd8', pink: '#ff7ab8', pale: '#f6e6ff', sun: '#ffb03a', corona: '#fff0c0', steel: '#d8cdee' };
// 적의 그림자가 길게 눕고, 커다란 바늘이 하나씩 내리꽂혀 그림자를 땅에 꿰맨다. 실이 무영에게로 당겨진다
X.kind('muyeong_pins', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, F = U.follow(V, p), a = min(1, el * 8) * (1 - u01((el - p.dur + 0.28) * 3.8)), hx = p.hx * 16 + 8, hy = p.hy * 16 + 2, i, u = out(el * 4), pl = u01((el - p.at[p.at.length - 1]) * 5), N = [[-19, 9, -0.34], [18, 13, 0.36], [2, 17, 0.04], [0, 4, 0]], P = []; g.globalAlpha = a * 0.62; g.fillStyle = MY.ink; at(g, F[0], F[1] + 8, 0, [u, u], function () { g.beginPath(); g.moveTo(-9, 0); g.quadraticCurveTo(-30, 2, -27, 11); g.quadraticCurveTo(-19, 9, -13, 12); g.quadraticCurveTo(-9, 24, 0, 24); g.quadraticCurveTo(10, 24, 13, 13); g.quadraticCurveTo(20, 10, 27, 13); g.quadraticCurveTo(29, 3, 9, 0); g.closePath(); g.fill(); }); p.at.forEach(function (T, i) { var L = i === p.at.length - 1, q = u01((el - T + 0.14) / 0.14), Q = N[L ? 3 : i % 3], h = (L ? 88 : 50), sz = L ? 1.7 : 1; if (q <= 0) return; var X0 = F[0] + Q[0], Y0 = F[1] + Q[1] - 88 * (1 - q * q); at(g, X0, Y0, Q[2], 1, function () { g.globalAlpha = a * (L && pl ? 1 : 0.96); [[MY.violet, 3.3], [MY.ink, 2.3], [MY.steel, 0.8]].forEach(function (C) { g.fillStyle = C[0]; var w = C[1] * sz; g.beginPath(); g.moveTo(0, 3); g.lineTo(-w, -h * 0.36); g.lineTo(-w * 0.9, -h); g.quadraticCurveTo(0, -h - 5 * sz, w * 0.9, -h); g.lineTo(w, -h * 0.36); g.closePath(); g.fill(); }); g.fillStyle = MY.pink; g.beginPath(); g.ellipse(0, -h + 3 * sz, 1.1 * sz, 4 * sz, 0, 0, 7); g.fill(); }); if (q >= 1) P.push([X0 + sin(Q[2]) * h, Y0 - cos(Q[2]) * (h - 3)]); }); P.forEach(function (E, i) { var Z = [], j; for (j = 0; j <= 16; j++) { var t = j / 16; Z.push([E[0] + (hx - E[0]) * t, E[1] + (hy - E[1]) * t + (26 - 22 * pl) * sin(PI * t) + 1.5 * sin(t * 12 - (V.calmN ? 0 : el * 16) + i)]); } g.globalAlpha = a * 0.35; g.fillStyle = MY.violet; band(g, Z, function () { return 2.4; }); g.globalAlpha = a; g.fillStyle = MY.pink; band(g, Z, function () { return 0.8; }); g.fillStyle = MY.pale; var v = V.calmN ? 0.5 : (el * 2.2 + i * 0.3) % 1, K = Z[Math.floor(v * 16)]; star(g, K[0], K[1], 6); }); g.globalAlpha = 1;
} });
function palm(g, c, o, cl) {      // 아래로 드리운 큰 손: 손목이 위, 마디 있는 손가락이 아래. cl = 움켜쥔 만큼
  var i; g.fillStyle = c; g.strokeStyle = c; g.beginPath(); g.moveTo(-11 - o, -60); g.quadraticCurveTo(-12 - o, -34, -19 - o, -20); g.quadraticCurveTo(-23 - o, -6, -18 - o, 6 + o); g.lineTo(18 + o, 6 + o); g.quadraticCurveTo(23 + o, -6, 19 + o, -20); g.quadraticCurveTo(12 + o, -34, 11 + o, -60); g.closePath(); g.fill(); g.lineCap = 'round'; g.lineJoin = 'round';
  for (i = 0; i < 4; i++) { var n = i - 1.5, X0 = n * 11, L = [27, 34, 33, 25][i], x1 = X0 + n * (6 - 1 * cl), x2 = X0 + n * (10 - 15 * cl); g.lineWidth = 9.4 + o * 2; g.beginPath(); g.moveTo(X0, 0); g.lineTo(x1, L * 0.55); g.lineTo(x2, L * (1 - 0.1 * cl)); g.stroke(); g.beginPath(); g.moveTo(x2 - 4 - o, L * (1 - 0.1 * cl)); g.lineTo(x2 - n * cl * 1.5, L * (1 - 0.1 * cl) + 13 + o * 1.8); g.lineTo(x2 + 4 + o, L * (1 - 0.1 * cl)); g.fill(); }
  g.lineWidth = 10.5 + o * 2; g.beginPath(); g.moveTo(-14, -16); g.lineTo(-31 + 6 * cl, -5); g.lineTo(-33 + 20 * cl, 11 + 6 * cl); g.stroke(); g.beginPath(); g.moveTo(-37.5 - o + 20 * cl, 11 + 6 * cl); g.lineTo(-31 + 23 * cl, 25 + 6 * cl + o); g.lineTo(-28.5 + o + 20 * cl, 11 + 6 * cl); g.fill(); g.lineCap = 'butt'; g.lineJoin = 'miter';
}
// 해를 가린 손: 뜨던 해를 큰 그림자 손이 덮고, 테만 남은 빛 아래에서 적을 움켜쥔다
X.kind('muyeong_hand', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, F = U.follow(V, p), a = min(1, el * 6) * (1 - u01((el - p.dur + 0.28) * 3.8)), X0 = F[0], SY = F[1] - 58, up = out(el * 3), cv = X.ease(u01((el - 0.22) / 0.34)), gr = Math.pow(u01((el - p.hit + 0.15) / 0.15), 1.6), i, tm = V.calmN ? 0.3 : el; g.globalAlpha = a * (0.55 - 0.2 * cv); ball(g, MY.sun, X0, SY, 47 * up); g.globalAlpha = a; ball(g, MY.sun, X0, SY, 33 * up); ball(g, MY.corona, X0, SY, 28 * up); if (cv > 0) { ball(g, MY.ink, X0 + 34 * (1 - cv), SY - 22 * (1 - cv), 30 * cv + 2); g.fillStyle = MY.corona; for (i = 0; i < 12; i++) at(g, X0, SY, i * PI / 6 + tm * 0.3, 1, function () { g.globalAlpha = a * 0.75 * cv; lens(g, 31, 41 + 9 * hs(i, 3), 1.6); g.fill(); }); } var hyy = SY - 46 + 34 * cv + 36 * gr; g.save(); at(g, X0, hyy, V.calmN ? 0 : 0.04 * sin(tm * 3), 1.12, function () { g.globalAlpha = a * u01((el - 0.12) * 6); palm(g, MY.violet, 1.8, gr); palm(g, MY.ink, 0, gr); g.fillStyle = MY.plum; for (i = 0; i < 4; i++) { ball(g, MY.plum, (i - 1.5) * 11, 4, 3.4, 2.2); } }); g.restore(); if (gr >= 1) { var b = el - p.hit; g.globalAlpha = a * (1 - u01(b * 2.4)); g.fillStyle = MY.pink; for (i = 0; i < 9; i++) at(g, X0, F[1] - 2, i * PI * 2 / 9 + 0.3, 1, function () { lens(g, 16, 28 + 30 * out(b * 4), 2.8); g.fill(); }); } g.globalAlpha = 1; } });
both(function (big) {
  var B = big ? [0.6, 0.78, 0.96, 1.5] : [0.42, 0.6, 0.78, 1.2], l0 = B.length - 1;
  if (!U.combo('w_muyeong' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 4], k: 1.06, desc: '떠오른 해를 큰 그림자 손으로 가린다. 5칸 안의 적 하나를 세 번 할퀴고 움켜쥔다. 모두 더해 마법 440%. 준 피해의 절반을 회복한다. 적 게이지를 70 깎고 공격을 10초 동안 30% 낮춘다.' } : { beats: B, w: [1, 1, 1, 2.4], k: 1.06, desc: '5칸 안의 적 하나의 그림자를 바늘 세 개로 땅에 꿰매고, 큰 바늘을 한 번 더 꽂는다. 모두 더해 마법 360%. 준 피해의 40%를 회복한다. 적 게이지를 50 깎고 공격을 8초 동안 20% 낮춘다.' })) return;
  reg('muyeong', big, {
    cast: function (c) { open(c).dim(B[l0] + 0.5).castPose(MY.violet).pose('sink', B[0], 4).sfx('dark').light(c.ux, c.uy, 36, MY.violet, 0.5, 0.5); var q = tgt(c), o = { x: c.cx, y: c.cy, tid: q.id, lx: c.cx, ly: c.cy, hx: c.ux, hy: c.uy, at: B, hit: B[l0], dur: B[l0] + 0.6 }; c.fx(big ? 'muyeong_hand' : 'muyeong_pins', o); if (big) c.wash(MY.ink, 0.1, 1.6); },
    beat: function (c, i, last) { var q = tgt(c), cols = [MY.violet, MY.pink, MY.pale]; chips(c, cols, 5); if (!last) { c.boom(big ? 'dark' : 'arrow').shake(0.15); if (big) c.fx('uf_slit', { x: q.x, y: q.y, tid: q.id, lx: q.x, ly: q.y, jx: (i - 1) * 6, jy: -4, a: PI / 2 + (i - 1) * 0.25, len: 46, w: 2.6, core: MY.ink, c: MY.violet, dur: 0.26 }); return; } bang(c, big, big ? 'slam' : 'dark', q.x, q.y, MY.pink, cols, -PI / 2, 3); c.fx('crack', { x: q.x, y: q.y + 0.3, r: big ? 30 : 20, n: 8, c: MY.violet, dur: 1.8 }); c.at(0.2, function () { c.ring(c.ux, c.uy, 24, MY.pink, { dur: 0.5, rise: 8 }).sfx('heal'); }); }
  });
});
})();
