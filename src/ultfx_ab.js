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

// ───────── 성돌 · 닫히는 돌문과 사람의 성 ─────────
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
both(function (big) {
  reg('narae', big, {
    cast: function (c) { open(c); DS.wingletter.start(c, big); },
    pulse: function (c) { DS.wingletter.step(c, false); },
    beat: function (c, i, last) { DS.wingletter.step(c, last); },
    cancel: function (c) { DS.wingletter.cancel(c); }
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
both(function (big) {
  reg('nol', big, {
    cast: function (c) { DS.sunsetbow.start(open(c), big); },
    pulse: function (c) { DS.sunsetbow.land(c, false); },
    beat: function (c, i, last) { DS.sunsetbow.land(c, last); },
    cancel: function (c) { DS.sunsetbow.cancel(c); }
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
both(function (big) {
  reg('onyu', big, {
    cast: function (c) { open(c); DS.nightbloom.start(c, big); },
    pulse: function (c) { DS.nightbloom.tap(c, false); },
    beat: function (c, i, last) { DS.nightbloom.tap(c, last); },
    cancel: function (c) { DS.nightbloom.cancel(c); }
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
