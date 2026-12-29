// 명품 필살기 (n): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   옛이야기와 역사 인물은 그 사람의 장면으로: 나는 기계, 여덟 분신, 날개옷. 조각에 k 라는 칸을 주지 않는다 (fx 가 덮어쓴다)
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
function reg(sid, id, big, o) { o.tier = big ? 5 : 4; o.guest = id; o.own = 1; X.reg(sid, o); }

// ───────── 다 빈치 · 종이에 그린 나는 기계가 정말로 난다 ─────────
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

// ───────── 홍길동 · 동에 번쩍 서에 번쩍 / 분신 여덟이 번갈아 베기 ─────────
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

// 피터 팬의 별자리와 가루는 skycourse.js에서 그린다.

// 선녀의 하늘 춤과 날개옷은 silkdance.js에서 그린다.

// 알라딘의 양탄자와 소원은 lamplight.js에서 그린다.

// ───────── 세일러 문 · 빛의 머리띠가 돌며 난다 / 보름달 앞의 그림자, 분홍 하트와 초승달 ─────────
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

// ───────── 조니 스톰 · 온몸에 불을 붙이고 둘레를 돈다 / 빛이 한 점으로 줄었다가 초신성 ─────────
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

// ───────── 에오메르 · 뿔피리 소리에 기병들이 스쳐 지나간다 / 동트는 빛을 지고 모두 함께 ─────────
function eom(sid, big) {
  var B = big ? [0.38,0.54,0.7,1.36] : [0.38,0.6,1.12];
  U.combo(sid, { beats: B, w: big ? [1,1,1,2.6] : [1,1,1.9], k: big ? 1.225 : 1.205, desc: big ? '뿔피리를 불면 기병들이 세 번 스쳐 가고, 동트는 빛을 지고 모두 함께 내달린다. 둘레 2칸 적에게 모두 더해 270%, 마지막에 2칸 밀어낸다. 둘레 4칸 아군의 게이지 +45. 약점: 곁에 기병, 비병이 둘 이상이면 세고, 하나도 없으면 약하다.' : '뿔피리를 불면 기병이 두 번 스쳐 가고, 셋이 나란히 내달린다. 둘레 2칸 적에게 모두 더해 210%, 마지막에 1칸 밀어낸다. 둘레 3칸 아군의 게이지 +30. 약점: 곁에 기병, 비병이 둘 이상이면 세고, 하나도 없으면 약하다.' });
}

davi('w_davinci', false); davi('w_davinci_x', true); hong8('w_honggildong', false); hong8('w_honggildong_x', true);
sera('w_sera', false); sera('w_sera_x', true); john('w_johnny', false); john('w_johnny_x', true); eom('w_eomer', false); eom('w_eomer_x', true);
})();
