// 명품 필살기 (g): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   저마다 실루엣이 하나씩: 기유 = 멎는 물결과 물의 용, 유타 = 등 뒤의 리카, 차해인 = 고리 짓는 칼춤과 백합, 트랭크스 = 지그재그 칼과 불덩이, 울버린 = 세 줄 발톱,
//   루크 = 빛의 부채, 스티브 = 튕기는 방패, 아라고른 = 깃발과 죽은 자들, 배트맨 = 망토와 박쥐 떼, 유중혁 = 깨지는 하늘
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, u01 = U.u01, out = U.out, frame = U.frame, lens = U.lens, W = '#ffffff';
// ── 함께 쓰는 붓 ──
function poly(g, a) { g.beginPath(); g.moveTo(a[0], a[1]); for (var i = 2; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.closePath(); g.fill(); }
function lay(g, a, glow, rim, core, fn) { g.globalAlpha = a * 0.28; g.fillStyle = glow; fn(1.35); g.globalAlpha = a; g.fillStyle = rim; fn(1); g.fillStyle = core; fn(0.62); }      // 번짐 · 테 · 심지. fn(굵기)
function band(g, P, w) {      // 점을 잇는 띠. w(0~1) = 그 자리의 반 굵기
  var n = P.length - 1, i, A, B, d, q, L = []; if (n < 1) return; g.beginPath();
  for (i = 0; i <= n; i++) { A = P[max(0, i - 1)]; B = P[min(n, i + 1)]; d = Math.sqrt((B[0] - A[0]) * (B[0] - A[0]) + (B[1] - A[1]) * (B[1] - A[1])) || 1; q = w(i / n); L.push([(B[1] - A[1]) / d * q, -(B[0] - A[0]) / d * q]); g.lineTo(P[i][0] + L[i][0], P[i][1] + L[i][1]); }
  for (i = n; i >= 0; i--) g.lineTo(P[i][0] - L[i][0], P[i][1] - L[i][1]); g.closePath(); g.fill();
}
function open(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); c.a0 = c.ang; c.o = [c.ux, c.uy]; c.s = c.dx < -0.01 ? -1 : 1; return c; }
function on(c, d, s) { return [c.o[0] + cos(c.a0) * d - sin(c.a0) * (s || 0), c.o[1] + sin(c.a0) * d + cos(c.a0) * (s || 0)]; }      // 앞으로 d칸, 옆으로 s칸
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }
function bang(c, big, snd, x, y, col, cols, an, sp) { c.boom(snd).shake(big ? 0.45 : 0.28).stop(big ? 0.09 : 0.06).light(x, y, 44, col, 0.75, 0.3).spray(x, y - 0.2, cols, big ? 18 : 12, an, sp, { spd: 125, up: 44, life: 0.55, size: 2 }); if (big) c.flash(col, 0.09); }
function chips(c, cols, n) { c.hits(function (x, y) { c.burst(x, y - 0.2, cols, n || 4, { spd: 50, up: 38, life: 0.45, size: 2 }); }, 4); }

// ───────── 기유 · 멎는 물결 ─────────
var GI = { deep: '#123a6b', blue: '#3f8fe0', sky: '#a5dcff', pale: '#f0fbff' };
function crest(g, w, h) { g.beginPath(); g.moveTo(-w * 1.5, 2); g.quadraticCurveTo(-w * 0.3, -h * 0.25, -w * 0.1, -h * 0.8); g.quadraticCurveTo(w * 0.5, -h * 1.25, w * 1.05, -h * 0.5); g.quadraticCurveTo(w * 0.5, -h * 0.8, w * 0.42, -h * 0.34); g.quadraticCurveTo(w * 0.6, 0, w * 1.2, 2); g.closePath(); g.fill(); }
// 사방에서 밀려온 파도가 칼 앞에서 거울처럼 가라앉는다. 튀던 물방울도 그 자리에 멈춘다
X.kind('giyu_still', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = u01(el / p.hit), h = 27 * sin(PI * min(1, q * 0.62 + 0.08)) * (1 - Math.pow(q, 5)), R = p.r * (1.5 - 0.62 * X.ease(q)), a = min(1, q * 4), i, z, o = [], fd = 1 - u01((el - p.hit - 0.42) * 2.6), e = out((el - p.hit) * 3);
  if (q < 1) { for (i = 0; i < 12; i++) o.push(i / 12 * PI * 2 + 0.26); o.sort(function (A, B) { return sin(A) - sin(B); });
    o.forEach(function (z) { var s = cos(z) < 0 ? 1 : -1; g.save(); g.translate(x + cos(z) * R, y + 4 + sin(z) * R * 0.62); g.scale(s, 1); lay(g, a * 0.95, GI.blue, GI.pale, GI.blue, function (m) { crest(g, 12 * (0.7 + 0.3 * m), h * (0.78 + 0.22 * m)); }); g.fillStyle = GI.deep; crest(g, 8, h * 0.45); g.restore(); }); }
  else { g.globalAlpha = fd * 0.4; g.fillStyle = GI.deep; g.beginPath(); g.ellipse(x, y + 4, p.r * 1.15, p.r * 0.74, 0, 0, 7); g.fill(); g.globalAlpha = fd * 0.85; g.fillStyle = GI.sky; for (i = 0; i < 5; i++) { g.save(); g.translate(x + (hs(i, 3) - 0.5) * p.r, y + 4 + (i - 2) * p.r * 0.24); lens(g, -p.r * 0.45 * e, p.r * 0.45 * e, 1); g.fill(); g.restore(); }
    g.beginPath(); g.ellipse(x, y + 4, p.r * 1.15, p.r * 0.74, 0, 0, 6.2832); g.moveTo(x + p.r * 1.12, y + 4); g.ellipse(x, y + 4, p.r * 1.12, p.r * 0.71, 0, 0, -6.2832, true); g.fill(); g.fillStyle = W; g.globalAlpha = fd; g.save(); g.translate(x, y - 4); lens(g, -p.r * 1.5 * e, p.r * 1.5 * e, 2.6 * (1 - u01((el - p.hit) * 2)) + 0.5); g.fill(); g.restore(); }
  for (i = 0; i < (p.lean ? 8 : 14); i++) { z = i * 2.4; var r = p.r * (0.35 + 0.8 * hs(i, 7)), up = (10 + 26 * hs(i, 9)) * out(q * 1.4) - 60 * Math.pow(u01((el - p.hit - 0.5) * 2.4), 2) * 0.6; g.globalAlpha = a * fd; g.fillStyle = i % 3 ? GI.sky : W; poly(g, [x + cos(z) * r, y - up - 3.4, x + cos(z) * r + 1.7, y - up, x + cos(z) * r, y - up + 2, x + cos(z) * r - 1.7, y - up]); }
  g.globalAlpha = 1;
} });
// 돌수록 자라는 물의 용: 몸을 감고 올라가, 마지막에 풀려나며 쓸어 낸다
X.kind('giyu_dragon', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = u01(el / p.hit), b = out((el - p.hit) * 2.6), n = 44, m = Math.floor(n * (0.25 + 0.75 * q)), rot = p.s * (V.calmN ? q * 3 : el * 7.5), a = min(1, q * 6) * (1 - u01((el - p.hit - 0.25) * 2.8)), gr = 0.62 + 0.38 * q, i, z, P = [], S = [], cur, w = function (v) { return (1.5 + 9 * Math.pow(v, 0.8)) * gr; };
  for (i = 0; i <= m; i++) { z = rot + p.s * i * 0.29; var v = i / n, R = (44 - 22 * v) * gr * (1 + 1.1 * b); P.push([x + cos(z) * R, y + 6 + sin(z) * R * 0.46 - 58 * v * gr * (1 - 0.75 * b), sin(z)]); }
  for (i = 0; i <= m; i++) { if (!cur || (cur.f !== (P[i][2] > 0) && cur.p.length > 2)) { if (cur) cur.p.push(P[i]); cur = { f: P[i][2] > 0, p: [], i0: i }; S.push(cur); } cur.p.push(P[i]); }
  S.sort(function (A, B) { return (A.f ? 1 : 0) - (B.f ? 1 : 0); });
  S.forEach(function (s) { var k = s.p.length - 1, wd = function (mm, o) { return function (t) { return w((s.i0 + t * k) / n) * mm + (o || 0); }; }; if (k < 1) return; g.globalAlpha = a * (s.f ? 1 : 0.8); g.fillStyle = GI.pale; band(g, s.p, wd(1, 1.3)); g.fillStyle = GI.blue; band(g, s.p, wd(0.92)); g.fillStyle = GI.deep; band(g, s.p, wd(0.5)); g.fillStyle = GI.sky; band(g, s.p, wd(0.16)); });
  var H = P[m], T = P[m - 1]; g.save(); g.translate(H[0], H[1]); z = Math.atan2(H[1] - T[1], H[0] - T[0]); g.rotate(z); g.scale(gr * 1.1, gr * 1.1 * (cos(z) < 0 ? -1 : 1)); g.globalAlpha = a;
  function skull(o) { g.beginPath(); g.moveTo(-14, 8 + o); g.quadraticCurveTo(-16 - o, -9 - o, -2, -10 - o); g.quadraticCurveTo(6, -11 - o, 12, -6 - o); g.quadraticCurveTo(20, -8 - o, 27 + o, -4 - o); g.quadraticCurveTo(31 + o, 0, 26 + o, 3 + o * 0.5); g.lineTo(9, 2.5 + o * 0.5); g.lineTo(6, 5); g.lineTo(21 + o, 9 - o * 0.4); g.quadraticCurveTo(16, 14 + o, 4, 12 + o); g.quadraticCurveTo(-6, 13 + o, -14, 8 + o); g.fill(); }
  g.fillStyle = GI.pale; skull(1.8); [[-5, -8, -30, -22, -11, -4], [0, -9, -16, -28, 5, -9], [-8, 9, -26, 19, -2, 11]].forEach(function (h) { poly(g, h); }); g.fillStyle = GI.blue; skull(0); poly(g, [-6, -7, -24, -18, -10, -4]);
  g.fillStyle = GI.deep; poly(g, [8, 3, 25, 3.4, 20, 8.4, 5, 5]); g.fillStyle = GI.sky; g.beginPath(); g.moveTo(-10, 2); g.quadraticCurveTo(6, -5, 25, -2); g.quadraticCurveTo(8, 1, -10, 6); g.fill(); g.fillStyle = W; poly(g, [22, 3, 25, 3, 23.5, 7]); poly(g, [15, 3, 17.5, 3, 16, 6.4]); poly(g, [3, -7.5, 12, -4.6, 5, -3.2]); g.fillStyle = GI.deep; g.fillRect(6.5, -6, 2, 2);
  g.strokeStyle = GI.pale; g.lineWidth = 1.2; g.beginPath(); g.moveTo(24, 0); g.quadraticCurveTo(34, -10, 20, -18); g.stroke();
  g.restore(); g.globalAlpha = 1;
} });
function giyu(sid, big) {
  var B = big ? [0.4, 0.6, 0.8, 1.0, 1.5] : [0.62], last0 = B.length - 1;
  if (!U.combo(sid, big ? { beats: B, w: [1, 1, 1, 1, 3.4], k: 1.24, desc: '돌수록 커지는 물의 용을 두르고 둘레 적을 네 번 벤 뒤 한꺼번에 쓸어 낸다. 모두 더해 330%. 준 피해의 40%를 회복하고 표식을 건다. 내 공격이 10초 동안 20% 오른다. 약점: 둘레 2칸에 아군이 없으면 세고 둘 이상이면 약하다.' } : { beats: B, w: [1], k: 1 })) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'giyu', own: 1,
    cast: function (c) {
      open(c).dim(B[last0] + 0.5).castPose(GI.blue).sfx(big ? 'swoosh' : 'chant').light(c.ux, c.uy, 40, GI.blue, 0.5, B[0]);
      if (big) { c.pose('sink', 0.36, 4); c.fx('giyu_dragon', { x: c.ux, y: c.uy, s: c.s, hit: B[4], dur: B[4] + 0.6 }); }
      else c.fx('giyu_still', { x: c.ux, y: c.uy, r: 42, hit: B[0], lean: c.lite, dur: B[0] + 0.95 });
    },
    beat: function (c, i, last) {
      var x = c.ux, y = c.uy, cols = [GI.blue, GI.sky, W];
      if (!last) { c.sfx('soroCut').shake(0.12 + i * 0.03); if (!c.calm) c.pose('spin', 0.18, 3); c.fx('uf_scar', { x: x + cos(i * 2.2) * 0.8, y: y + 0.4 + sin(i * 2.2) * 0.6, a: i * 2.2, len: 26, w: 1.4, c: GI.blue, c2: GI.sky, grow: 0.08, dur: 0.9 }); chips(c, cols); return; }
      if (big) { bang(c, true, 'quakeHit', x, y, GI.sky, cols, -PI / 2, 3); c.wash(GI.deep, 0.1, 0.9); c.fx('shock', { x: x, y: y + 0.2, r0: 14, r: 62, w: 6, c: GI.sky, dust: GI.blue, dur: 0.55 }); c.fx('stain', { x: x, y: y + 0.3, r: 34, c: GI.deep, c2: GI.blue, dur: 1.6 }); }
      else { c.boom('yoruTick').stop(0.07).light(x, y, 44, GI.pale, 0.6, 0.35); c.ring(x, y + 0.2, 46, GI.sky, { d: 0.12, dur: 0.8 }).ring(x, y + 0.2, 30, GI.pale, { d: 0.3, dur: 0.8 }); c.hits(function (hx, hy) { c.fx('uf_slit', { x: hx, y: hy, lx: hx, ly: hy, jx: 0, jy: -2, a: 0, len: 30, w: 1.7, core: W, c: GI.sky, dur: 0.6 }); }, 6); }
    } });
}
giyu('w_giyu', false); giyu('w_giyu_x', true);

// ───────── 유타 · 등 뒤의 리카 ─────────
var YU = { dark: '#1d1430', body: '#e9e2f2', shade: '#a596bd', rim: '#c65cff', hot: '#ff9be8', red: '#8c1d4a' };
function hand(g, x, y, r, s, flip) {      // 손톱 긴 손. 손가락이 +x 로 뻗는다
  g.save(); g.translate(x, y); g.rotate(r); g.scale(s, s * (flip ? -1 : 1));
  [[YU.dark, 1.5], [YU.body, 0]].forEach(function (C) { var o = C[1], i; g.fillStyle = C[0]; g.beginPath(); g.ellipse(2, 0, 9 + o, 8 + o, 0, 0, 7); g.fill(); for (i = 0; i < 4; i++) { var y0 = -6 + i * 4.2, L = 24 - Math.abs(i - 1.4) * 4; poly(g, [6, y0 - 2 - o, 16, y0 * 1.35 - 2.6 - o, L + 4 + o * 2, y0 * 1.25 + 5, 14, y0 * 1.35 + 1.8 + o, 6, y0 + 2 + o]); } poly(g, [-2, 6, 4, 14 + o, 14 + o * 2, 18, 8, 9, 4, 5]); });
  g.fillStyle = YU.shade; poly(g, [-4, 3, 6, 5, 4, 8, -3, 7]); g.restore();
}
// 리카: 긴 머리, 눈 없는 얼굴에 웃는 이. 두 손의 자리는 때에 따라 (p.mode)
X.kind('yuta_rika', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, up = out(el * 3), a = min(1, el * 6) * (1 - u01((el - p.fin) * 3.4)), k = V.calmN ? 0 : sin(el * 5) * 1.5, z = p.big ? 0.94 : 0.84, i, H = [[-34, -44, -2.2], [34, -44, -0.95]], s;
  function mv(h, A, q) { q = X.ease(u01(q)); H[h] = [H[h][0] + (A[0] - H[h][0]) * q, H[h][1] + (A[1] - H[h][1]) * q, H[h][2] + (A[2] - H[h][2]) * q]; }
  if (p.big) { mv(0, [-17, -80, -0.5], el * 4); mv(1, [17, -80, -2.65], el * 4); mv(0, [-52, 6, 2.6], (el - p.hit + 0.12) * 8); mv(1, [52, 6, 0.5], (el - p.hit + 0.12) * 8); }
  else { mv(0, [-46, 12, 0.9], (el - p.b[0] + 0.12) * 8); mv(1, [46, 12, 2.2], (el - p.b[1] + 0.12) * 8); mv(0, [-26, -62, -2], (el - p.b[0] - 0.12) * 6); mv(1, [26, -62, -1.1], (el - p.b[1] - 0.08) * 6); mv(0, [-30, 24, 1.8], (el - p.hit + 0.1) * 10); mv(1, [30, 24, 1.3], (el - p.hit + 0.1) * 10); }
  g.save(); g.translate(x, y - 14 + 14 * (1 - up)); g.scale(z, z * up);
  g.globalAlpha = a * 0.25; g.fillStyle = YU.rim; g.beginPath(); g.ellipse(0, -38, 36, 40, 0, 0, 7); g.fill(); g.globalAlpha = a * 0.94;
  g.fillStyle = YU.dark; poly(g, [-15, -66, -25, -44, -34 + k, -14, -22, -22, -20 - k, -2, -8, -14, 0, 4, 8, -14, 20 - k, -2, 22, -22, 34 + k, -14, 25, -44, 15, -66, 0, -76]);
  g.fillStyle = YU.shade; poly(g, [-22, -40, -8, -46, 8, -46, 22, -40, 13, -18, 4, -6, 0, 2, -4, -6, -13, -18]); g.fillStyle = YU.body; poly(g, [-19, -40, -6, -44, 6, -44, 19, -40, 9, -22, 0, -8, -9, -22]); g.fillStyle = YU.shade; for (i = 0; i < 3; i++) { poly(g, [-9 + i * 1.6, -34 + i * 5, 0, -32 + i * 5, 9 - i * 1.6, -34 + i * 5, 0, -30.5 + i * 5]); }
  g.fillStyle = YU.body; g.beginPath(); g.ellipse(0, -58 + k * 0.3, 12, 14, 0, 0, 7); g.fill(); g.fillStyle = YU.dark; poly(g, [-13, -58, -12, -74, 0, -76, 12, -74, 13, -58, 7, -64, 3, -59, -2, -64, -7, -59]);
  g.fillStyle = YU.red; g.beginPath(); g.moveTo(-9, -55); g.quadraticCurveTo(0, -49, 9, -55); g.quadraticCurveTo(0, -40, -9, -55); g.fill(); g.fillStyle = W; for (i = 0; i < 5; i++) poly(g, [-7.4 + i * 3, -53.6 + (2 - Math.abs(i - 2)) * 0.9, -4.8 + i * 3, -53.6 + (2 - Math.abs(i - 2)) * 0.9, -6.1 + i * 3, -49.6 + (2 - Math.abs(i - 2)) * 1.2]);
  for (i = 0; i < 2; i++) { s = i ? 1 : -1; var h = H[i], ex = s * (Math.abs(h[0]) * 0.55 + 22), ey = (h[1] - 38) * 0.5 - 6; g.lineCap = 'round'; [[YU.dark, 11], [YU.body, 8]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); g.moveTo(s * 17, -38); g.quadraticCurveTo(ex, ey, h[0], h[1]); g.stroke(); }); hand(g, h[0], h[1], h[2], 1.05, i ? 1 : 0); }
  g.restore(); g.lineCap = 'butt'; g.globalAlpha = 1;
} });
// 순애: 두 손 사이에 모이는 힘. 터질 때는 검은 가시 테를 두른 분홍 꽃처럼 벌어진다
X.kind('yuta_love', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = u01(el / p.hit), b = el - p.hit, i, z, k = V.calmN ? 0 : el * 3, r, n = 18;
  if (b < 0) { r = 4 + 15 * q; var cy = y - 92 + 84 * Math.pow(u01((el - p.hit + 0.14) / 0.14), 2);
    for (i = 0; i < 8; i++) { z = (el * 1.6 + i / 8) % 1; var an = i * 0.8 + el * 2, d = (1 - z) * 48; g.globalAlpha = z * 0.8; g.fillStyle = i % 2 ? YU.hot : YU.rim; frame(g, x + cos(an) * d, cy + sin(an) * d, an, function () { lens(g, -2, 12 * (1 - z) + 3, 1.6); g.fill(); }); }
    [[YU.rim, 1.5, 0.35], [YU.dark, 1.14, 1], [YU.hot, 0.95, 1], [W, 0.55, 1]].forEach(function (C) { g.globalAlpha = C[2]; g.fillStyle = C[0]; g.beginPath(); for (i = 0; i < n * 2; i++) { z = i / n * PI + k; var R = r * C[1] * (C[0] === YU.dark && i % 2 ? 1.35 : 1); g.lineTo(x + cos(z) * R, cy + sin(z) * R); } g.closePath(); g.fill(); }); }
  else { var e = out(b * 2.8), a = 1 - u01((b - 0.22) * 2.8); r = 16 + 44 * e; g.save(); g.translate(x, y + 2); g.scale(1, 0.72);
    [[YU.dark, 1.14, 0], [YU.rim, 1, 0.1], [YU.hot, 0.8, 0.2], [W, 0.45 * (1 - e * 0.6), 0]].forEach(function (C, j) { g.globalAlpha = a * (j ? 0.62 : 0.9); g.fillStyle = C[0]; g.beginPath(); for (i = 0; i <= 80; i++) { z = i / 80 * PI * 2; var R = r * C[1] * (0.8 + 0.28 * Math.abs(cos(z * 4 + C[2]))); g.lineTo(cos(z) * R, sin(z) * R); } if (j < 3) for (i = 80; i >= 0; i--) { z = i / 80 * PI * 2; R = r * C[1] * (0.8 + 0.28 * Math.abs(cos(z * 4 + C[2]))) * (0.86 * e); g.lineTo(cos(z) * R, sin(z) * R); } g.fill(); }); g.restore(); }
  g.globalAlpha = 1;
} });
function yuta(sid, big) {
  var B = big ? [0.5, 0.7, 0.9, 1.55] : [0.5, 0.72, 1.12], last0 = B.length - 1;
  if (!U.combo(sid, big ? { beats: B, w: [1, 1, 1, 4], k: 1.24, desc: '리카와 힘을 다 모은다. 모이는 힘이 둘레 2칸 적을 세 번 할퀴고, 한꺼번에 터진다. 모두 더해 260%, 두 칸 밀어낸다. 7초 동안 나를 노리게 하고 공격의 140%만큼 보호막 (12초). 둘레 3칸 아군은 게이지 +25. 약점: 체력이 60%보다 낮은 아군이 셋 이상이면 세고, 아무도 다치지 않았으면 약하다.' }
    : { beats: B, w: [1, 1, 2.2], k: 1.18, desc: '등 뒤에서 커다란 리카가 한 손씩 후려치고 두 손으로 내려찍는다. 둘레 2칸 적에게 모두 더해 200%, 두 칸 밀어낸다. 6초 동안 나를 노리게 하고 공격의 100%만큼 보호막을 두른다 (10초). 약점: 체력이 60%보다 낮은 아군이 셋 이상이면 세고, 아무도 다치지 않았으면 약하다.' })) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'yuta', own: 1,
    cast: function (c) {
      open(c).dim(B[last0] + 0.5).castPose(YU.rim).pose('rise', B[0], 3).sfx('dark').light(c.ux, c.uy - 2, 44, YU.rim, 0.5, B[0]); c.ring(c.ux, c.uy, 40, YU.rim, { inv: 1, dur: B[0] });
      c.fx('yuta_rika', { x: c.ux, y: c.uy, big: big, b: B, hit: B[last0], fin: B[last0] + 0.25, dur: B[last0] + 0.6 });
      if (big) c.fx('yuta_love', { x: c.ux, y: c.uy, hit: B[last0], dur: B[last0] + 0.65 });
    },
    beat: function (c, i, last) {
      var x = c.ux, y = c.uy, cols = [YU.rim, YU.hot, YU.dark, W];
      if (!last) { c.sfx(big ? 'dark' : 'quakeHit').shake(0.2); if (!big) { var s = i ? 1 : -1; c.fx('crack', { x: x + s * 2.4, y: y + 0.3, r: 16, n: 6, c: YU.rim, dur: 1.4 }); c.ring(x + s * 2.4, y + 0.2, 22, YU.hot, { dur: 0.35 }); } else c.ring(x, y, 44, i % 2 ? YU.hot : YU.rim, { inv: 1, dur: 0.3, w: 2 }); chips(c, cols, 3); return; }
      bang(c, big, big ? 'shanksHaki' : 'quakeHit', x, y, YU.hot, cols, -PI / 2, 3); if (big) c.wash(YU.dark, 0.1, 1).sfx('yoruCut');
      c.fx('shock', { x: x, y: y + 0.2, r0: 8, r: big ? 60 : 46, w: 5, c: YU.hot, dust: YU.rim, dur: 0.5 }); c.fx('crack', { x: x, y: y + 0.3, r: big ? 34 : 28, n: 9, c: YU.rim, dur: 2.2 });
      c.at(0.3, function () { c.ring(x, y, 24, YU.hot, { dur: 0.5, rise: 8 }).sfx('shield'); });
    } });
}
yuta('w_yuta', false); yuta('w_yuta_x', true);

// ───────── 차해인 · 칼춤 ─────────
var CH = { gold: '#ffd873', pale: '#fffbe8', blue: '#9fc4ff', deep: '#4a5fb8', red: '#e2405a' };
// 칼끝이 그리는 고리: 앞으로 나아가며 동그라미를 잇는다
X.kind('chahaein_loop', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = X.ease(u01(el / p.go)), a = f < 0.75 ? 1 : (1 - f) * 4, i, P = [], n = 70, t, z, m = Math.floor(n * q);
  frame(g, x, y - 5, p.a, function () { for (i = max(0, m - 52); i <= m; i++) { t = i / n; z = t * PI * 2 * p.n + PI; P.push([10 + p.len * t + sin(z) * p.r, p.s * cos(z) * p.r * (0.85 + 0.25 * t)]); }
    lay(g, a, CH.blue, CH.deep, CH.gold, function (w) { band(g, P, function (v) { return (0.6 + 4.4 * Math.pow(v, 1.3)) * w * (v > 0.96 ? (1 - v) * 25 : 1); }); }); g.fillStyle = CH.pale; band(g, P, function (v) { return 1.1 * v * (1 - v) * 3; });
    if (q < 1 && P.length) { z = P[P.length - 1]; g.save(); g.translate(z[0], z[1]); g.fillStyle = W; lens(g, -7, 7, 1.6); g.fill(); g.rotate(PI / 2); lens(g, -7, 7, 1.6); g.fill(); g.restore(); } }); g.globalAlpha = 1;
} });
// 칼자국 여섯 장이 백합으로 피었다가, 꿰뚫리면 꽃잎째 흩어진다
X.kind('chahaein_lily', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, b = u01((el - p.hit) * 1.9), i, a = 1 - b * b;
  for (i = 0; i < 6; i++) { var u = out((el - p.ts[i]) * 7), z = -PI / 2 + p.s * (i * 2 % 6 + (i > 2 ? 1 : 0)) * PI / 3; if (u <= 0) continue; g.save(); g.translate(x, y - 4); g.scale(1, 0.8); g.rotate(z + p.s * b * 0.9); g.translate(b * 36, 0);
    lay(g, a * 0.9, CH.blue, i % 2 ? CH.blue : CH.gold, CH.pale, function (m) { var L = p.r * u, w = 13 * u * m; g.beginPath(); g.moveTo(3, 0); g.quadraticCurveTo(L * 0.35, -w * 1.5, L * (0.95 + 0.05 * m), -w * 0.25); g.quadraticCurveTo(L * 0.5, w * 1.25, 3, 0); g.closePath(); g.fill(); }); g.fillStyle = CH.deep; g.translate(0, -1); lens(g, 6, p.r * 0.72 * u, 0.9, -2); g.fill(); g.restore(); }
  g.globalAlpha = 1;
} });
// 길게 내리꽂는 칼: 뒤쪽 위에서 앞쪽 땅으로
X.kind('chahaein_pierce', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = out(f * 6), a = f < 0.45 ? 1 : (1 - f) / 0.55; frame(g, x, y, p.a, function () { var L = p.len; g.translate(-L * (1 - q) * 0.8, 0); lay(g, a, CH.gold, f < 0.12 ? W : CH.gold, CH.pale, function (m) { poly(g, [0, 0, -14, -5 * m, -L * 0.62, -2 * m, -L, 0, -L * 0.62, 2 * m, -14, 5 * m]); }); g.fillStyle = CH.deep; g.fillRect(-L * 0.6, -0.5, L * 0.52, 1); g.fillStyle = CH.red; poly(g, [-L * 0.66, -7, -L * 0.62, 0, -L * 0.66, 7, -L * 0.7, 0]); }); g.globalAlpha = 1;
} });
function chahaein(sid, big) {
  var B = big ? [0.4, 0.52, 0.64, 0.76, 0.88, 1.42] : [0.36, 0.52, 0.68, 1.06], last0 = B.length - 1;
  if (!U.combo(sid, big ? { beats: B, w: [1, 1, 1, 1, 1, 4.6], k: 1.28, desc: '칼춤으로 직선 4칸을 다섯 번 베어 꽃을 피우고, 마지막 박자에 달려들어 칼을 내리꽂는다. 모두 더해 340%. 방어를 10초 동안 25% 낮추고 한 칸 밀어낸다. 약점: 세 칸 안의 적이 하나면 세고, 셋 이상 몰려 있으면 약하다.' }
    : { beats: B, w: [1, 1, 1, 2.4], k: 1.18, desc: '칼끝으로 원을 그리며 직선 4칸을 세 번 베고, 달려 나가며 한 번 더 벤다. 모두 더해 270%. 맞은 적의 방어를 8초 동안 20% 낮춘다. 약점: 세 칸 안의 적이 하나면 세고, 셋 이상 몰려 있으면 약하다.' })) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'chahaein', own: 1,
    cast: function (c) {
      open(c).dim(B[last0] + 0.45).castPose(CH.gold).sfx('swoosh').light(c.ux, c.uy, 34, CH.gold, 0.5, B[0]); if (!c.calm) c.pose('spin', B[0], 3); var m = on(c, 2.5);
      if (big) { c.fx('chahaein_lily', { x: m[0], y: m[1], s: c.s, r: 46, ts: [0.32, 0.4, 0.52, 0.64, 0.76, 0.88], hit: B[last0], dur: B[last0] + 0.6 }); c.at(1.02, function () { c.pose('hop', 0.42, 12).sfx('leap'); }); }
      else { c.fx('chahaein_loop', { x: c.ux, y: c.uy, a: c.a0, s: c.s, len: 58, r: 19, n: 3, d: 0.18, go: 0.62, dur: 0.95 }); c.at(0.78, function () { c.pose('back', 0.26, 7); }); }
    },
    beat: function (c, i, last) {
      var a = c.a0, m = on(c, 2.5), e = on(c, 4), cols = [CH.gold, CH.pale, CH.blue];
      if (!last) { c.sfx(i % 2 ? 'soroCut' : 'slash').shake(0.1); chips(c, cols, 3); return; }
      if (!c.calm) c.lunge(cos(a), sin(a)).ghost(cos(a), sin(a), CH.gold, 0.4, 0.5);
      if (big) { var v = a + c.s * 0.42; c.fx('chahaein_pierce', { x: e[0], y: e[1] + 0.2, a: v, len: 112, dur: 0.75 }); c.wash(CH.deep, 0.08, 0.8); c.fx('crack', { x: e[0], y: e[1] + 0.3, r: 28, n: 8, c: CH.gold, dur: 2 }); c.fx('shock', { x: e[0], y: e[1] + 0.2, r0: 5, r: 40, w: 4, c: CH.gold, dust: CH.blue, dur: 0.45 }); }
      else { c.fx('uf_slit', { x: m[0], y: m[1], lx: m[0], ly: m[1], jx: 0, jy: -4, a: a, len: 108, w: 4.4, core: CH.pale, c: CH.gold, dur: 0.5 }); c.fx('uf_scar', { x: c.o[0] + cos(a) * 0.6, y: c.o[1] + 0.35 + sin(a) * 0.6, a: a, len: 62, w: 1.8, c: CH.gold, c2: CH.pale, grow: 0.12, dur: 2 }); }
      bang(c, big, big ? 'yoruCut' : 'soroCut', big ? e[0] : m[0], big ? e[1] : m[1], CH.pale, cols, big ? -PI / 2 : a, big ? 2 : 0.8);
    } });
}
chahaein('w_chahaein', false); chahaein('w_chahaein_x', true);

// ───────── 트랭크스 · 지그재그 칼과 불덩이 ─────────
var TR = { ink: '#17223f', steel: '#dfeaff', blue: '#6f9bff', fire: '#ff9a2e', gold: '#ffe27a', pale: '#fffbe0', red: '#e2481c' };
// 한 획으로 꺾이며 나아가는 넓은 칼빛
X.kind('trunks_zig', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = f < 0.68 ? 1 : (1 - f) / 0.32, i, n = p.n, q = u01(el / p.go) * n;
  frame(g, x, y - 5, p.a, function () { for (i = 0; i < n; i++) { var k = u01(q - i), s = (i % 2 ? 1 : -1) * p.s, x0 = 8 + p.len * i / n, x1 = 8 + p.len * (i + 1.15) / n, y0 = s * 21, y1 = -s * 21, xx, yy; if (k <= 0) break; xx = x0 + (x1 - x0) * k; yy = y0 + (y1 - y0) * k; var d = Math.atan2(y1 - y0, x1 - x0), nx = -sin(d), ny = cos(d);
      lay(g, a * (0.55 + 0.45 * u01(1 - (el - i * p.go / n) * 1.6)), TR.blue, TR.blue, TR.steel, function (m) { var w = 7.5 * m; poly(g, [x0, y0, x0 + (xx - x0) * 0.3 + nx * w * s, y0 + (yy - y0) * 0.3 + ny * w * s, xx, yy, x0 + (xx - x0) * 0.6 - nx * w * 0.35 * s, y0 + (yy - y0) * 0.6 - ny * w * 0.35 * s]); }); g.fillStyle = TR.ink; poly(g, [x0, y0, xx, yy, x0 + (xx - x0) * 0.4 + nx * 2.4 * s, y0 + (yy - y0) * 0.4 + ny * 2.4 * s]); } }); g.globalAlpha = 1;
} });
// 손이 빠르게 그리는 모양: 두 팔이 지나간 빛의 선이 한 획씩 남아 별 모양 틀이 된다
X.kind('trunks_hands', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var n = 7, i, a = X.env(f, 0.05, 0.15), q = u01(f * 1.25) * n, z0, z1, k; for (i = 0; i < n; i++) { k = u01(q - i); if (k <= 0) break; z0 = -PI / 2 + i * 3 / n * PI * 2; z1 = z0 + 3 / n * PI * 2; var ax = x + cos(z0) * p.r, ay = y - 6 + sin(z0) * p.r, bx = x + cos(z1) * p.r, by = y - 6 + sin(z1) * p.r, L = Math.sqrt((bx - ax) * (bx - ax) + (by - ay) * (by - ay)); frame(g, ax, ay, Math.atan2(by - ay, bx - ax), function () { g.globalAlpha = a * 0.35; g.fillStyle = TR.fire; lens(g, 0, L * k, 4.5); g.fill(); g.globalAlpha = a; g.fillStyle = i === n - 1 || q - i < 1.6 ? W : TR.gold; lens(g, 0, L * k, 1.8); g.fill(); }); } g.globalAlpha = 1;
} });
// 구르는 불덩이: 소용돌이치는 결, 뒤로 젖혀지는 불꼬리
X.kind('trunks_orb', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var d = p.len * (p.in ? X.ease(f) : f), r = p.r * (p.hold ? 1 : 0.55 + 0.45 * out(f * 4)), k = V.calmN ? 0 : Math.floor(f * p.dur * 14), i, z, rot = V.calmN ? 0 : f * p.dur * 9;
  frame(g, x, y - 5, p.a, function () { g.translate(8 + d, 0);
    lay(g, 1, TR.red, TR.red, TR.fire, function (m) { g.beginPath(); g.moveTo(r * 0.5, -r * 1.08 * m); for (i = 0; i < 5; i++) { var yy = -r * m * (1.05 - i * 0.525); g.lineTo(-r * (1.5 + 1.1 * hs(i + k, p.sd)) * (i % 2 ? 0.8 : 1.1), yy * 0.8); g.lineTo(-r * 0.55, yy * 0.75 - r * 0.22 * m * (i < 4 ? -1 : 0)); } g.lineTo(r * 0.5, r * 1.08 * m); g.closePath(); g.fill(); });
    [[TR.red, 1.12], [TR.fire, 1], [TR.gold, 0.8]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); g.arc(0, 0, r * C[1], 0, 7); g.fill(); }); g.rotate(rot); g.fillStyle = TR.pale; for (i = 0; i < 3; i++) { g.rotate(PI * 2 / 3); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(r * 0.55, -r * 0.55, r * 0.85, r * 0.1); g.quadraticCurveTo(r * 0.4, -r * 0.1, 0, 0); g.fill(); } g.beginPath(); g.arc(0, 0, r * 0.3, 0, 7); g.fill(); }); g.globalAlpha = 1;
} });
// 터짐: 길고 짧은 빛의 가시
X.kind('trunks_burst', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(f * 3), a = 1 - u01((f - 0.35) / 0.65), n = 13, i; g.save(); g.translate(x, y - 3); g.scale(1, 0.86);
  [[TR.red, 1.12], [TR.fire, 0.95], [TR.gold, 0.72], [TR.pale, 0.44]].forEach(function (C, j) { g.globalAlpha = a * (j ? 1 : 0.6); g.fillStyle = C[0]; g.beginPath(); for (i = 0; i < n * 2; i++) { var z = i / n * PI + 0.2, R = p.r * C[1] * e * (i % 2 ? 0.52 : 0.8 + 0.4 * hs(i, p.sd)); g.lineTo(cos(z) * R, sin(z) * R); } if (f > 0.3) { var h = p.r * u01((f - 0.3) * 1.8) * 0.75; g.closePath(); g.arc(0, 0, h, 0, 7, true); } g.fill(); });
  g.restore(); g.globalAlpha = 1;
} });
function trunks(sid, big) {
  var B = big ? [0.7, 0.86, 1.02, 1.6] : [0.34, 0.46, 0.58, 1.02], last0 = B.length - 1;
  if (!U.combo(sid, big ? { beats: B, w: [1, 1, 1, 3.6], k: 1.09, desc: '두 손을 빠르게 휘저어 불덩이를 만들고 직선 4칸에 굴려 세 번 태운 뒤, 터지는 불 속을 달려 벤다. 모두 더해 320%. 7초 동안 나를 노리게 하고 두 칸 밀어낸다. 내 방어가 10초 동안 30% 오른다. 약점: 서른 살 아래면 세고 쉰 살부터는 약하다.' }
    : { beats: B, w: [1, 1, 1, 1.8], k: 1.13, desc: '직선 4칸을 칼로 세 번 꺾어 베며 달린다. 썰고 나서 꼭 한 방 더 쏜다. 모두 더해 250%. 6초 동안 나를 노리게 하고 한 칸 밀어낸다. 약점: 서른 살 아래면 세고 쉰 살부터는 약하다.' })) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'trunks', own: 1,
    cast: function (c) {
      open(c).dim(B[last0] + 0.45).castPose(big ? TR.fire : TR.blue).light(c.ux, c.uy, 36, big ? TR.fire : TR.blue, 0.5, B[0]);
      if (big) { c.sfx('swoosh'); c.fx('trunks_hands', { x: c.ux + c.dx * 0.4, y: c.uy, r: 27, dur: 0.66 }); [0.12, 0.24, 0.36, 0.48].forEach(function (t) { c.at(t, function () { c.sfx('yoruTick'); }); }); c.at(1.16, function () { c.pose('back', 0.42, 8).sfx('charge'); var h = on(c, 3.2); c.fx('trunks_orb', { x: h[0], y: h[1], a: c.a0, len: 2, r: 21, hold: 1, dur: 0.44 }); }); }
      else { c.pose('back', 0.3, 6).sfx('leap'); c.at(0.7, function () { c.pose('back', 0.24, 4).sfx('charge').light(c.o[0], c.o[1], 30, TR.gold, 0.6, 0.2); }); c.at(0.8, function () { c.fx('trunks_orb', { x: c.o[0], y: c.o[1], a: c.a0, len: 46, r: 9, dur: 0.22 }); }); }
    },
    beat: function (c, i, last) {
      var a = c.a0, e = on(c, 3.4), cols = big ? [TR.fire, TR.gold, TR.pale] : [TR.steel, TR.blue, W];
      if (!i) { if (!c.calm) c.lunge(cos(a), sin(a)); if (big) { c.fx('trunks_orb', { x: c.o[0], y: c.o[1], a: a, len: 52, r: 21, in: 1, dur: 0.48 }); c.sfx('fireRoar'); } else c.fx('trunks_zig', { x: c.o[0], y: c.o[1], a: a, s: c.s, n: 4, len: 62, go: 0.32, dur: 0.72 }); }
      if (!last) { c.sfx(big ? 'fire' : 'slash').shake(big ? 0.2 : 0.12); chips(c, cols, 3); return; }
      if (!c.calm) c.ghost(cos(a), sin(a), TR.blue, 0.4, 0.5).lunge(cos(a), sin(a));
      c.fx('trunks_burst', { x: e[0], y: e[1], r: big ? 60 : 36, dur: big ? 0.8 : 0.55 }); bang(c, big, big ? 'fireRoar' : 'quakeHit', e[0], e[1], TR.gold, [TR.fire, TR.gold, TR.pale, TR.red], -PI / 2, 3);
      c.fx('stain', { x: e[0], y: e[1] + 0.3, r: big ? 32 : 20, c: '#241008', c2: TR.fire, dur: 2.2 });
      if (big) c.at(0.14, function () { var m = on(c, 2.4); c.sfx('soroCut'); c.fx('uf_slit', { x: m[0], y: m[1], lx: m[0], ly: m[1], jx: 0, jy: -4, a: a, len: 128, w: 5.4, core: TR.ink, c: TR.steel, dur: 0.55 }); });
    } });
}
trunks('w_trunks', false); trunks('w_trunks_x', true);

// ───────── 울버린 · 세 줄 발톱 ─────────
var WO = { ink: '#12090c', steel: '#e9f0fa', red: '#d8182c', dark: '#5a0713', gold: '#ffcf3a' };
// 할퀸 자국: 나란히 휜 세 줄이 한쪽 끝에서 다른 끝까지 그어진다
X.kind('wolvie_claw', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = out(f * 3.4), a = f < 0.45 ? 1 : (1 - f) / 0.55, i, L = p.len; g.save(); g.translate(x, y - 3); g.rotate(p.a); g.scale(1, p.s);
  for (i = -1; i <= 1; i++) { g.save(); g.translate(-L / 2 + Math.abs(i) * 5, i * p.gap); lay(g, a, WO.red, WO.red, f < 0.3 ? W : WO.steel, function (m) { var l = L * q * (1 - Math.abs(i) * 0.1), w = p.w * m; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(l * 0.55, -p.gap * 1.5 - w * 1.6, l, 0); g.quadraticCurveTo(l * 0.5, -p.gap * 1.5 + w * 1.6, 0, 0); g.closePath(); g.fill(); }); g.restore(); }
  g.restore(); g.globalAlpha = 1;
} });
// 화면을 찢는 세 갈래: 톱니처럼 뜯긴 가장자리, 속은 붉고 그 안은 검다
X.kind('wolvie_tear', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, o = out((el - 0.06) * 7) * (f < 0.6 ? 1 : 1 - (f - 0.6) / 0.4), q = out(el * 9), i, j, n = 14, L = p.len; g.save(); g.translate(x, y - 4); g.rotate(p.a);
  for (i = -1; i <= 1; i++) { g.save(); g.translate(i * 9 * p.s, i * p.gap); var l = L * (1 - Math.abs(i) * 0.14); [[WO.red, 1.7, 0.3], [WO.steel, 1.25, 1], [WO.red, 1, 1], [WO.ink, 0.6, 1]].forEach(function (C) { g.globalAlpha = C[2] * min(1, (1 - f) * 4); g.fillStyle = C[0]; g.beginPath(); for (j = 0; j <= n; j++) { var t = j / n; g.lineTo(-l / 2 + l * t * q, -(p.w * o + 0.8) * C[1] * sin(PI * t) * (j % 2 ? 1.25 : 0.75) - 7 * sin(PI * t)); } for (j = n; j >= 0; j--) { t = j / n; g.lineTo(-l / 2 + l * t * q, (p.w * o + 0.8) * C[1] * sin(PI * t) * (j % 2 ? 0.7 : 1.15) - 7 * sin(PI * t)); } g.closePath(); g.fill(); }); g.restore(); }
  g.restore(); g.globalAlpha = 1;
} });
X.sound && X.sound('wolvieSnikt', function (tone, noise) { noise(0.05, 0.2, 5200, 0.9, 0, 'highpass'); tone(2100, 3400, 0.12, 'triangle', 0.06, 0.02); noise(0.12, 0.12, 3300, 0.8, 0.05, 'bandpass'); }, 1.4);
function wolvie(sid, big) {
  var B = big ? [0.42, 0.52, 0.62, 0.72, 0.82, 0.92, 1.42] : [0.36, 0.52, 0.68, 1.04], last0 = B.length - 1, AN = [0.5, 2.5, -0.35, 1.7, 3.5, 0.95];
  if (!U.combo(sid, big ? { beats: B, w: [1, 1, 1, 1, 1, 1, 5], k: 1.32, desc: '이성을 놓고 둘레 적을 여섯 번 할퀸 뒤 크게 찢는다. 모두 더해 330%. 준 피해의 40%를 회복하고 표식을 건다. 내 공격이 10초 동안 20% 오른다. 약점: 체력이 절반 아래면 세고 90% 이상이면 약하다.' }
    : { beats: B, w: [1, 1, 1, 2], k: 1.2, desc: '발톱을 세워 둘레 적을 세 번 할퀴고 두 손으로 엇갈려 찢는다. 모두 더해 260%. 준 피해의 30%를 회복하고, 표식으로 8초 동안 피해를 20% 더 받게 한다. 약점: 체력이 절반 아래면 세고 90% 이상이면 약하다.' })) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'wolvie', own: 1,
    cast: function (c) {
      open(c).dim(B[last0] + 0.45).castPose(WO.red).pose('sink', B[0], big ? 5 : 4).sfx('wolvieSnikt').light(c.ux, c.uy, 34, WO.red, 0.5, B[0]);
      [-1, 1].forEach(function (s) { c.fx('wolvie_claw', { x: c.ux + s * 0.75, y: c.uy - 0.5, a: -PI / 2 + s * 0.35, s: s, len: big ? 32 : 26, gap: 3.6, w: 1.1, dur: B[0] + 0.05 }); });
      if (big) { c.ring(c.ux, c.uy, 48, WO.red, { dur: 0.35, w: 2 }).sfx('ichigoRoar'); c.at(1.06, function () { c.pose('sink', 0.36, 7).sfx('charge').ring(c.ux, c.uy, 44, WO.red, { inv: 1, dur: 0.32 }); }); }
    },
    beat: function (c, i, last) {
      var x = c.ux, y = c.uy, cols = [WO.red, WO.dark, WO.steel], z;
      if (!last) { z = AN[i % 6]; c.fx('wolvie_claw', { x: x + cos(z * 2.1 + i) * 0.7, y: y + sin(z * 2.1 + i) * 0.5, a: z, s: i % 2 ? 1 : -1, len: big ? 70 : 62, gap: big ? 8.5 : 8, w: big ? 2.7 : 2.4, dur: big ? 0.26 : 0.34 }); c.sfx(i % 2 ? 'slash' : 'wolvieSnikt').shake(big ? 0.18 : 0.14); if (!c.calm) c.lunge(cos(z), sin(z)); chips(c, cols, big ? 2 : 4); return; }
      if (big) { c.fx('wolvie_tear', { x: x, y: y, a: -0.5 * c.s, s: c.s, len: 158, gap: 21, w: 7, dur: 0.95 }); c.wash(WO.dark, 0.1, 1); [-1, 0, 1].forEach(function (k) { c.fx('uf_scar', { x: x - 2.6, y: y + 0.4 + c.s * 1.2 + k * 0.9, a: -0.4 * c.s, len: 84, w: 2, c: WO.red, c2: WO.steel, grow: 0.1, dur: 2 }); }); }
      else [-1, 1].forEach(function (s) { c.fx('wolvie_claw', { x: x, y: y, a: s > 0 ? 0.62 : PI - 0.62, s: s, len: 92, gap: 10, w: 3.6, dur: 0.6 }); });
      bang(c, big, big ? 'yoruCut' : 'wolvieSnikt', x, y, WO.steel, cols, -PI / 2, 3);
      c.at(0.25, function () { c.ring(c.ux, c.uy, 22, WO.gold, { dur: 0.5, rise: 6 }); });
    } });
}
wolvie('w_wolvie', false); wolvie('w_wolvie_x', true);

// ───────── 루크 · 빛의 부채 ─────────
var LU = { green: '#3dff6e', pale: '#eaffea', deep: '#0c5a2a', sky: '#bfe4ff', rock: '#929cb4', dark: '#3f4456' };
// 곧은 빛의 칼이 돌며 지나간 자리에 부채가 남는다. t0 뒤에 휘두른다
X.kind('luke_saber', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = X.ease(u01(el / p.go)), a = el < p.go ? 1 : 1 - u01((el - p.go - 0.08) / (p.dur - p.go - 0.08)), L = p.len * out(el * 12), A = p.a0 + (p.a1 - p.a0) * q, B = p.a0 + (p.a1 - p.a0) * max(0, q - 0.62 * (1 - u01((el - p.go) * 2) * 0.3)), i, s = p.a1 > p.a0;
  g.save(); g.translate(x, y - 5);
  for (i = 0; i < 3; i++) { var b = B + (A - B) * i / 3.4; g.globalAlpha = a * [0.16, 0.24, 0.4][i]; g.fillStyle = i === 2 ? LU.pale : LU.green; g.beginPath(); g.arc(0, 0, L * (1 - i * 0.03), b, A, !s); g.arc(0, 0, L * 0.14, A, b, s); g.closePath(); g.fill(); }
  g.rotate(A); [[LU.green, 6.5, 0.3], [LU.green, 3.6, 0.95], [W, 1.7, 1]].forEach(function (C) { g.globalAlpha = a * C[2]; g.fillStyle = C[0]; g.beginPath(); g.moveTo(7, -C[1]); g.lineTo(L - 3, -C[1]); g.quadraticCurveTo(L + C[1], 0, L - 3, C[1]); g.lineTo(7, C[1]); g.closePath(); g.fill(); }); g.globalAlpha = a; g.fillStyle = LU.dark; g.fillRect(-2, -1.8, 9, 3.6); g.restore(); g.globalAlpha = 1;
} });
// 떠오르는 바위들: 숨을 멈춘 듯 떠 있다가 한꺼번에 떨어진다
X.kind('luke_rocks', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, up = out(el * 2), dn = u01((el - p.hit) * 4), i, a = 1 - u01((el - p.hit - 0.25) * 4); frame(g, x, y, p.a, function () { for (i = 0; i < 9; i++) { var d = (0.16 + (i + hs(i, 3)) / 10) * p.len, sd = (i % 2 ? 1 : -1) * (13 + 15 * hs(i, 5)), r = 5 + 5 * hs(i, 8), h = (18 + 24 * hs(i, 11)) * up * (1 - dn * dn) + (V.calmN ? 0 : sin(el * 5 + i) * 1.2); g.save(); g.translate(d, sd); g.rotate(-p.a); g.globalAlpha = a * 0.3; g.fillStyle = '#0a0c14'; g.beginPath(); g.ellipse(0, 6, r * 0.9, r * 0.35, 0, 0, 7); g.fill(); g.translate(0, -h); g.rotate((hs(i, 2) - 0.5) * 1.4 * up); g.globalAlpha = a; g.fillStyle = LU.dark; poly(g, [-r, r * 0.3, -r * 0.7, -r * 0.7, r * 0.2, -r, r, -r * 0.3, r * 0.8, r * 0.7, -r * 0.3, r]); g.fillStyle = LU.rock; poly(g, [-r * 0.8, r * 0.1, -r * 0.6, -r * 0.6, r * 0.2, -r * 0.85, r * 0.7, -r * 0.3, 0, r * 0.1]); g.restore(); } }); g.globalAlpha = 1;
} });
// 밀어내는 힘: 앞으로 볼록한 투명한 물결 셋
X.kind('luke_push', { L: 1, draw: function (g, p, f, time, V, x, y) { frame(g, x, y - 4, p.a, function () { for (var i = 0; i < 4; i++) { var q = u01(f * 1.5 - i * 0.14), d = p.len * X.ease(q), r = 15 + 20 * q; if (q <= 0 || q >= 1) continue; g.globalAlpha = (1 - q) * (i ? 0.45 : 0.85); g.fillStyle = i % 2 ? LU.sky : W; g.beginPath(); g.moveTo(d - 8, -r); g.quadraticCurveTo(d + r * 0.75, 0, d - 8, r); g.quadraticCurveTo(d + r * 0.75 - 9, 0, d - 8, -r); g.fill(); } }); g.globalAlpha = 1; } });
X.sound && X.sound('lukeHum', function (tone, noise) { tone(92, 128, 0.2, 'sawtooth', 0.12); tone(128, 84, 0.24, 'sawtooth', 0.12, 0.14); noise(0.2, 0.08, 700, 0.8, 0.05, 'bandpass'); }, 1.5);
function luke(sid, big) {
  X.reg(sid, { tier: big ? 5 : 4, guest: 'luke', own: 1,
    cast: function (c) {
      open(c).dim(big ? 1.5 : 1.2).castPose(LU.green).sfx('lukeHum').light(c.ux, c.uy, 40, LU.green, 0.6, 0.5); var a = c.a0;
      if (big) { c.pose('rise', 0.5, 5); c.fx('luke_rocks', { x: c.ux, y: c.uy, a: a, len: 88, hit: 0.6, dur: 1.15 }); c.at(0.34, function () { c.sfx('lukeHum'); c.fx('luke_saber', { x: c.o[0], y: c.o[1], a0: a - c.s * 2.3, a1: a + c.s * 0.1, len: 112, go: 0.27, dur: 0.95 }); }); }
      else { c.fx('luke_saber', { x: c.ux, y: c.uy, a0: a - c.s * 0.95, a1: a + c.s * 0.75, len: 90, go: 0.26, dur: 0.44 }); c.at(0.44, function () { c.sfx('lukeHum'); c.fx('luke_saber', { x: c.o[0], y: c.o[1], a0: a + c.s * 0.8, a1: a - c.s * 0.7, len: 96, go: 0.24, dur: 0.75 }); }); }
    },
    beat: function (c, i, last) {
      var a = c.a0, m = on(c, big ? 3 : 2.6), cols = [LU.green, LU.pale, W];
      if (!last) { if (big) { c.fx('luke_push', { x: c.o[0], y: c.o[1], a: a, len: 96, dur: 0.6 }); c.sfx('quakeHit').shake(0.2); } else c.sfx('soroCut').shake(0.14); if (!c.calm) c.lunge(cos(a), sin(a)); chips(c, big ? [LU.sky, W] : cols); return; }
      if (!c.calm) c.lunge(cos(a), sin(a)); bang(c, big, big ? 'yoruCut' : 'soroCut', m[0], m[1], LU.green, cols, a, 1.2);
      c.fx('uf_scar', { x: c.o[0] + cos(a) * 0.6, y: c.o[1] + 0.35 + sin(a) * 0.6, a: a, len: big ? 98 : 78, w: big ? 2.4 : 1.7, c: LU.green, c2: LU.pale, grow: 0.12, dur: 2.2 }); if (big) { c.wash(LU.deep, 0.08, 0.8); c.fx('shock', { x: m[0], y: m[1] + 0.2, r0: 6, r: 50, w: 4, c: LU.green, dust: LU.rock, dur: 0.5 }); }
      c.at(0.26, function () { c.ring(c.o[0], c.o[1], big ? 50 : 34, LU.green, { dur: 0.5, rise: 6 }).sfx('shield'); });
    } });
}
luke('w_luke', false); luke('w_luke_x', true);

// ───────── 스티브 로저스 · 튕기는 방패 ─────────
var ST = { navy: '#1c2f66', blue: '#3f72d8', steel: '#e6edf8', gray: '#9aa8c2', pale: '#cfe2ff', gold: '#ffe08a' };
function disc(g, r, sq, rot) {      // 둥근 방패: 테 · 고리 · 가운데 배꼽. 글자와 문양은 없다
  g.save(); g.rotate(rot); g.scale(1, sq); [[ST.navy, 1.1], [ST.steel, 1], [ST.blue, 0.8], [ST.steel, 0.58], [ST.navy, 0.38], [ST.gray, 0.2]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); g.arc(0, 0, r * C[1], 0, 7); g.fill(); }); g.globalAlpha *= 0.55; g.fillStyle = W; g.beginPath(); g.arc(0, 0, r * 0.94, -2.7, -1.7); g.arc(0, 0, r * 0.3, -1.7, -2.7, true); g.fill(); g.restore();
}
// 던진 방패: 꺾이는 점(p.pts = [때, x, y])을 이어 날고, 지나온 길에 푸른 띠가 남는다
X.kind('stibu_throw', { L: 1, draw: function (g, p, f, time, V) {
  var el = f * p.dur, Q = p.pts, n = Q.length, T = [], i, k;
  function at(t) { t = max(Q[0][0], min(Q[n - 1][0], t)); for (var j = 1; j < n - 1 && t > Q[j][0]; j++); var A = Q[j - 1], B = Q[j], u = (t - A[0]) / (B[0] - A[0]); return [(A[1] + (B[1] - A[1]) * u) * 16 + 8, (A[2] + (B[2] - A[2]) * u) * 16 + 3]; }
  for (i = 1; i < n; i++) { k = Q[i][0]; if (el <= Q[i - 1][0]) break; var A = at(max(Q[i - 1][0], el - 0.3)), B = at(min(k, el)); if (el - 0.3 > k) continue; T.push([A, B, i]); }
  T.forEach(function (t) { var dx = t[1][0] - t[0][0], dy = t[1][1] - t[0][1], L = Math.sqrt(dx * dx + dy * dy); if (L < 1) return; frame(g, t[0][0], t[0][1], Math.atan2(dy, dx), function () { lay(g, 0.85, ST.blue, ST.blue, ST.pale, function (m) { poly(g, [0, -1.2 * m, L, -p.r * 0.72 * m, L, p.r * 0.72 * m, 0, 1.2 * m]); }); }); });
  if (el < Q[n - 1][0] + 0.06) { k = at(el); g.save(); g.translate(k[0], k[1]); g.globalAlpha = 1; disc(g, p.r, 0.72, V.calmN ? 0 : sin(el * 26) * 0.5); g.restore(); } g.globalAlpha = 1;
} });
// 커다란 방패가 벽이 되어 길을 밀고 나간다
X.kind('stibu_wall', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = X.ease(u01(el / p.go)), a = min(1, el * 9) * (1 - u01((el - p.go - 0.12) * 4)), d = 8 + p.len * q, r = p.r * (0.7 + 0.3 * out(el * 6)), i;
  frame(g, x, y - 6, p.a, function () { for (i = 0; i < 7; i++) { var yy = (i - 3) / 3.4 * r; g.globalAlpha = a * (i % 2 ? 0.75 : 0.45); g.fillStyle = i % 2 ? ST.pale : ST.blue; poly(g, [d - 4, yy - 2.6, d - 4, yy + 2.6, max(0, d - 34 - 30 * hs(i, p.sd)), yy]); }
    g.globalAlpha = a; g.translate(d, 0); g.scale(0.42, 1); disc(g, r, 1, 0); g.scale(1 / 0.42, 1); g.globalAlpha = a * 0.9; g.fillStyle = W; g.beginPath(); g.moveTo(r * 0.2, -r * 1.08); g.quadraticCurveTo(r * 0.92, 0, r * 0.2, r * 1.08); g.quadraticCurveTo(r * 0.74, 0, r * 0.2, -r * 1.08); g.fill(); }); g.globalAlpha = 1;
} });
X.sound && X.sound('stibuClang', function (tone, noise) { tone(1320, 1250, 0.28, 'triangle', 0.12); tone(1990, 1900, 0.18, 'sine', 0.07); noise(0.04, 0.2, 3800, 0.8, 0, 'highpass'); }, 1.4);
function stibu(sid, big) {
  var B = big ? [0.36, 0.5, 0.64, 0.8, 1.5] : [0.36, 0.52, 0.86], last0 = B.length - 1;
  if (!U.combo(sid, big ? { beats: B, w: [1, 1, 1, 1, 3.8], k: 1.22, desc: '방패가 직선 5칸을 튕겨 다니며 네 번 때리고, 받아 든 방패로 밀고 나가 한 번 더 친다. 모두 더해 280%. 6초 동안 나를 노리게 하고 둘레 3칸 아군에게 공격의 120%만큼 보호막. 약점: 체력이 절반 아래면 세고 90% 이상이면 약하다.' }
    : { beats: B, w: [1, 1, 1.3], k: 1.18, desc: '방패를 던져 직선 5칸을 가는 길에 두 번, 돌아오는 길에 한 번 때린다. 모두 더해 220%. 5초 동안 나를 노리게 하고, 돌아온 방패로 둘레 2칸 아군에게 공격의 80%만큼 보호막. 약점: 체력이 절반 아래면 세고 90% 이상이면 약하다.' })) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'stibu', own: 1,
    cast: function (c) {
      open(c).dim(B[last0] + 0.45).castPose(ST.blue).pose('back', 0.28, 7).sfx('swoosh'); var o = c.o, s = c.s;
      function P(t, d, w) { var q = on(c, d, w * s); return [t, q[0], q[1]]; }
      c.at(0.2, function () { c.sfx('swoosh').fx('stibu_throw', { x: o[0], y: o[1], r: big ? 12 : 11, pts: big ? [P(0, 0, 0), P(0.16, 1.8, -1.1), P(0.3, 2.9, 1.1), P(0.44, 4, -1.1), P(0.6, 5.2, 0.4), P(0.86, 0, 0)] : [P(0, 0, 0), P(0.16, 2, -0.9), P(0.32, 5.1, 0.7), P(0.7, 0, 0)], dur: big ? 1.1 : 0.95 }); });
      if (big) c.at(1.06, function () { c.pose('sink', 0.4, 5).sfx('stibuClang').light(o[0], o[1], 36, ST.pale, 0.6, 0.3); c.fx('stibu_wall', { x: o[0], y: o[1], a: c.a0, r: 24, len: 5, go: 0.34, dur: 0.38 }); });
    },
    beat: function (c, i, last) {
      var a = c.a0, m = on(c, 3), cols = [ST.pale, ST.steel, ST.blue], d = big ? [1.8, 2.9, 4, 5.2][i] : [2, 5.1][i];
      if (!last) { var q = on(c, d, big ? [-1.1, 1.1, -1.1, 0.4][i] * c.s : [-0.9, 0.7][i] * c.s); c.sfx('stibuClang').shake(0.16).stop(0.03); c.fx('star', { x: q[0], y: q[1], s: 11, c: ST.pale, dur: 0.22 }); chips(c, cols, 3); return; }
      if (big) { c.fx('stibu_wall', { x: c.o[0], y: c.o[1], a: a, r: 42, len: 78, go: 0.3, dur: 0.72 }); if (!c.calm) c.lunge(cos(a), sin(a)).ghost(cos(a) * 0.8, sin(a) * 0.8, ST.blue, 0.4, 0.5); c.streak(8, a, ST.pale, 0.4, 0.25); }
      bang(c, big, big ? 'quakeHit' : 'stibuClang', m[0], m[1], ST.pale, cols, a, big ? 1.2 : 2); if (big) c.sfx('stibuClang');
      c.at(big ? 0.3 : 0.06, function () { c.ring(c.o[0], c.o[1], big ? 52 : 36, ST.pale, { dur: 0.55, rise: 6, w: 2 }).sfx('shield'); if (!big) c.light(c.o[0], c.o[1], 36, ST.pale, 0.6, 0.3); });
    } });
}
stibu('w_stibu', false); stibu('w_stibu_x', true);

// ───────── 아라고른 · 깃발과 죽은 자들 ─────────
var GA = { navy: '#1b2740', blue: '#31507f', steel: '#e8eef8', gray: '#8e9bb5', gold: '#ffd87a', dead: '#7dffc0', mist: '#d9ffee', deep: '#0b3b33' };
// 등 뒤에 줄지어 솟는 깃발
X.kind('gandal_flags', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = f < 0.8 ? 1 : (1 - f) / 0.2, i, j, n = 5; for (i = 0; i < n; i++) { var u = out((el - Math.abs(i - 2) * 0.07) * 4), X0 = x + (i - 2) * 22, H = (62 - Math.abs(i - 2) * 9) * u, Y0 = y - 12 + Math.abs(i - 2) * 5; if (u <= 0) continue; g.globalAlpha = a; g.fillStyle = GA.gray; g.fillRect(X0 - 0.9, Y0 - H, 1.8, H); g.fillStyle = GA.steel; poly(g, [X0 - 2.4, Y0 - H, X0, Y0 - H - 8, X0 + 2.4, Y0 - H]);
    [[GA.steel, 0], [i % 2 ? GA.blue : GA.navy, 1.4]].forEach(function (C) { var o = C[1], w = 19 * u, h = 26; function wv(t) { return V.calmN ? sin(t * 5 + i) * 1.5 : sin(t * 5 - el * 9 + i) * 2.4 * t; } g.fillStyle = C[0]; g.beginPath(); for (j = 0; j <= 5; j++) g.lineTo(X0 + p.s * (1 + (w - o) * j / 5), Y0 - H + 2 + o + wv(j / 5)); g.lineTo(X0 + p.s * (w * 0.68), Y0 - H + 2 + h * 0.5 + wv(0.7)); for (j = 5; j >= 0; j--) g.lineTo(X0 + p.s * (1 + (w - o) * j / 5), Y0 - H + h - o + wv(j / 5)); g.closePath(); g.fill(); }); }
  g.globalAlpha = 1;
} });
// 사방으로 내지르는 창의 울타리
X.kind('gandal_spears', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var n = 14, i, q = f < 0.35 ? out(f / 0.35 * 1.2) : 1 - (f - 0.35) / 0.65 * 0.35, a = f < 0.55 ? 1 : (1 - f) / 0.45; g.save(); g.translate(x, y + 1); for (i = 0; i < n; i++) { var z = i / n * PI * 2 + p.o, L = p.r * q; g.save(); g.scale(1, 0.72); g.rotate(z); g.globalAlpha = a; g.fillStyle = GA.gray; g.fillRect(12, -1, max(0, L - 20), 2); g.fillStyle = GA.gold; g.fillRect(L - 10, -2.4, 2, 4.8); g.fillStyle = GA.steel; poly(g, [L - 8, -3.6, L + 7, 0, L - 8, 3.6]); g.restore(); } g.restore(); g.globalAlpha = 1;
} });
function ghost(g, s, sp) {      // 투구 쓴 망령 하나 (+x 를 본다). 아랫도리는 안개로 흐려진다
  g.fillStyle = GA.dead; g.fillRect(-4, -11, sp, 1.4); poly(g, [sp - 5, -13.4, sp + 5, -10.4, sp - 5, -7.4]);
  poly(g, [-7, -20, 2, -26, 8, -20, 8, -14, 11, -8, 6, -2, -4, 6, -26, 9, -13, 2, -30, -2, -12, -6]); g.fillStyle = GA.mist; poly(g, [-5, -20, 2, -25, 7, -20, 7, -13, 1, -11, -4, -14]); g.fillStyle = GA.deep; poly(g, [0, -19, 7, -19, 7, -16.5, 2, -16.5]); g.fillRect(4, -16, 1.6, 4);
}
// 죽은 자들의 물결: 몸 안에서 사방으로 달려 나간다
X.kind('gandal_dead', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var i, n = p.lean ? 5 : 6, o = []; for (i = 0; i < n; i++) o.push(i / n * PI * 2 + p.o); o.sort(function (A, B) { return sin(A) - sin(B); });
  o.forEach(function (z, j) { var q = X.ease(f), d = 10 + p.r * q, s = cos(z) < 0 ? -1 : 1; g.save(); g.translate(x + cos(z) * d, y + 6 + sin(z) * d * 0.66 + (V.calmN ? 0 : sin(f * 14 + j) * 1.5)); g.scale(s * 0.95, 0.95); g.rotate(sin(z) * 0.25); g.globalAlpha = 0.8 * min(1, f * 6) * (1 - u01((f - 0.6) / 0.4)); ghost(g, 1, 24); g.restore(); }); g.globalAlpha = 1;
} });
// 죽은 자들의 왕: 등 뒤에 솟아 큰 칼로 둘레를 쓴다
X.kind('gandal_king', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, up = out(el * 3), q = X.ease(u01((el - p.hit + 0.12) / 0.26)), a = min(1, el * 5) * (1 - u01((el - p.hit - 0.3) * 3)), k = V.calmN ? 0 : sin(el * 4) * 1.5, i, A = -PI / 2 - 0.5 * p.s + p.s * q * 3.5;
  g.save(); g.translate(x, y - 10 + 16 * (1 - up)); g.scale(p.s * 0.95, 0.95 * up);
  [[GA.dead, 1.07, 0.35], [GA.deep, 1, 0.75], [GA.dead, 0.9, 0.55]].forEach(function (C) { g.save(); g.translate(0, -36); g.scale(C[1], C[1]); g.translate(0, 36); g.globalAlpha = a * C[2]; g.fillStyle = C[0]; poly(g, [-12, -66, -13, -52, -26, -46, -32, -28, -40 + k, -4, -28, -12, -24 - k, 8, -14, -6, -6, 12 + k, 2, -4, 12, 10 - k, 17, -8, 30, 4, 28, -18, 34 + k, -30, 26, -46, 13, -52, 12, -66]); g.restore(); });
  g.globalAlpha = a; g.fillStyle = GA.mist; g.beginPath(); g.ellipse(0, -60, 10, 12, 0, 0, 7); g.fill(); g.fillStyle = GA.gold; poly(g, [-11, -66, -14, -80, -7, -73, -4, -84, 0, -74, 4, -84, 7, -73, 14, -80, 11, -66]); g.fillStyle = GA.deep; g.beginPath(); g.ellipse(-4, -59, 2.8, 3.6, 0.2, 0, 7); g.ellipse(4, -59, 2.8, 3.6, -0.2, 0, 7); g.fill(); poly(g, [0, -56, -1.6, -52, 1.6, -52]); for (i = 0; i < 4; i++) g.fillRect(-4.6 + i * 2.6, -50, 1.4, 3); g.restore();
  g.save(); g.translate(x, y - 14); g.scale(1, 0.62); var L = 66;
  if (q > 0) { var S = -PI / 2 - 0.5 * p.s, B0 = S + (A - S) * max(0, q * 1.3 - 0.75); for (i = 0; i < 2; i++) { g.globalAlpha = a * (i ? 0.75 : 0.35); g.fillStyle = i ? GA.mist : GA.dead; g.beginPath(); g.arc(0, 0, L + 4, B0, A, p.s < 0); g.arc(p.s * 3, 4, L - (i ? 9 : 24), A, B0, p.s > 0); g.closePath(); g.fill(); } }
  g.rotate(A); lay(g, a, GA.dead, GA.dead, GA.mist, function (m) { poly(g, [16, -3.4 * m, L, -2.6 * m, L + 9, 0, L, 2.6 * m, 16, 3.4 * m]); }); g.globalAlpha = a; g.fillStyle = GA.gold; g.fillRect(13, -8, 3, 16); g.restore(); g.globalAlpha = 1;
} });
X.sound && X.sound('gandalHorn', function (tone) { tone(174, 176, 0.3, 'sawtooth', 0.1); tone(261, 262, 0.5, 'sawtooth', 0.11, 0.2); tone(130, 131, 0.6, 'triangle', 0.12, 0.1); }, 1.4);
function gandal(sid, big) {
  var B = big ? [0.5, 0.68, 0.86, 1.5] : [0.52, 0.72, 1.12], last0 = B.length - 1;
  if (!U.combo(sid, big ? { beats: B, w: [1, 1, 1, 3.8], k: 1.12, desc: '맹세를 지키러 온 망령들이 둘레 2칸 적을 세 번 덮치고, 그 왕이 큰 칼로 쓸어 낸다. 모두 더해 260%, 두 칸 밀어낸다. 7초 동안 나를 노리게 하고 공격의 140%만큼 보호막. 둘레 3칸 아군은 게이지 +25. 약점: 둘레 3칸에 적이 아군보다 둘 이상 많으면 세고 아군이 더 많으면 약하다.' }
    : { beats: B, w: [1, 1, 2.2], k: 1.09, desc: '깃발을 세우고 둘레 2칸 적을 창으로 두 번 찌른 뒤 칼로 크게 벤다. 모두 더해 200%, 두 칸 밀어낸다. 6초 동안 나를 노리게 하고 공격의 100%만큼 보호막을 두른다. 약점: 둘레 3칸에 적이 아군보다 둘 이상 많으면 세고 아군이 더 많으면 약하다.' })) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'gandal', own: 1,
    cast: function (c) {
      open(c).dim(B[last0] + 0.5).castPose(big ? GA.dead : GA.gold).pose('rise', B[0], 4).sfx(big ? 'dark' : 'gandalHorn').light(c.ux, c.uy - 1, 40, big ? GA.dead : GA.gold, 0.55, B[0]);
      if (big) { c.ring(c.ux, c.uy, 46, GA.dead, { inv: 1, dur: B[0] }); c.at(1.0, function () { c.sfx('gandalHorn'); c.fx('gandal_king', { x: c.o[0], y: c.o[1], s: c.s, hit: 0.5, dur: 1.15 }); }); }
      else { c.fx('gandal_flags', { x: c.ux, y: c.uy, s: c.s, dur: B[last0] + 0.55 }); c.at(0.86, function () { c.pose('back', 0.24, 6); }); }
    },
    beat: function (c, i, last) {
      var x = c.ux, y = c.uy, cols = big ? [GA.dead, GA.mist, GA.deep] : [GA.steel, GA.gold, GA.blue];
      if (!last) { if (big) { c.fx('gandal_dead', { x: x, y: y, r: 52, o: i * 0.4 + 0.2, lean: c.lite, dur: 0.5 }); c.sfx('dark'); } else { c.fx('gandal_spears', { x: x, y: y, r: 46, o: i * 0.22, dur: 0.36 }); c.sfx('slash'); } c.shake(0.18); chips(c, cols, 3); return; }
      if (!big) { c.fx('gandal_spears', { x: x, y: y, r: 54, o: 0.1, dur: 0.6 }); c.fx('uf_slit', { x: x, y: y, lx: x, ly: y, jx: 0, jy: -6, a: -0.12 * c.s, len: 122, w: 5, core: GA.steel, c: GA.gold, dur: 0.5 }); }
      bang(c, big, big ? 'yoruCut' : 'quakeHit', x, y, big ? GA.mist : GA.gold, cols, -PI / 2, 3); if (big) c.wash(GA.deep, 0.1, 1);
      c.fx('shock', { x: x, y: y + 0.2, r0: 8, r: big ? 60 : 46, w: 5, c: big ? GA.dead : GA.steel, dust: big ? GA.deep : GA.gray, dur: 0.5 }); c.fx('crack', { x: x, y: y + 0.3, r: big ? 32 : 26, n: 8, c: big ? GA.dead : GA.gold, dur: 2 });
      c.at(0.3, function () { c.ring(x, y, 24, big ? GA.dead : GA.gold, { dur: 0.5, rise: 8 }).sfx('shield'); });
    } });
}
gandal('w_gandal', false); gandal('w_gandal_x', true);

// ───────── 배트맨 · 망토와 박쥐 떼 ─────────
var BA = { ink: '#0b0d16', navy: '#1d2440', edge: '#6d7fb8', smoke: '#4a5068', mist: '#8089a5', eye: '#f4f8ff', gold: '#ffe28a' };
var CAPE = [0, -39, 3, -40, 5.5, -51, 8.5, -38, 8, -28, 13, -23, 32, -30, 54, -46, 74, -36, 66, -10, 60, 5, 50, -5, 42, 11, 31, 0, 21, 17, 11, 6, 0, 20];
function cape(g, m) { g.beginPath(); var i; for (i = 0; i < CAPE.length; i += 2) g.lineTo(CAPE[i] * m + (CAPE[i] ? (m - 1) * 0 : 0), CAPE[i + 1]); for (i = CAPE.length - 2; i >= 0; i -= 2) g.lineTo(-CAPE[i] * m, CAPE[i + 1]); g.closePath(); g.fill(); }
// 펼친 망토의 그림자: 뾰족한 두 귀, 하얀 두 눈
X.kind('batman_cape', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, u = out(el / p.go), a = min(1, el * 10) * (1 - u01((el - p.hold) * 4)), z = p.r / 74, w = 0.25 + 0.75 * u, fl = V.calmN ? 0 : sin(el * 12) * 0.03;
  g.save(); g.translate(x, y - 4 - p.h * (1 - u * u)); g.scale(z, z * (1 + fl)); g.globalAlpha = a * 0.3; g.fillStyle = BA.edge; g.save(); g.scale(1.07, 1.1); cape(g, w); g.restore(); g.globalAlpha = a * 0.95; g.fillStyle = BA.edge; g.save(); g.translate(0, -1.6); g.scale(1.02, 1.02); cape(g, w); g.restore(); g.fillStyle = BA.ink; cape(g, w);
  g.fillStyle = BA.navy; [1, -1].forEach(function (s) { poly(g, [s * 12 * w, -20, s * 52 * w, -40, s * 42 * w, 6]); poly(g, [s * 10 * w, -16, s * 34 * w, -6, s * 21 * w, 13]); });
  g.fillStyle = BA.eye; poly(g, [1.4, -33, 6.4, -35.6, 5.6, -32]); poly(g, [-1.4, -33, -6.4, -35.6, -5.6, -32]); g.restore(); g.globalAlpha = 1;
} });
// 박쥐 떼: 돌며 조이고(-), 마지막에는 사방으로 흩어진다(+)
X.kind('batman_bats', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, n = p.lean ? 9 : 15, a = X.env(f, 0.1, 0.25), i, pass; for (pass = 0; pass < 2; pass++) { g.beginPath(); for (i = 0; i < n; i++) { var z = i * 2.4 + (V.calmN ? 0 : el * (p.out ? 1.5 : 5.5) * p.s), r = p.out ? 12 + p.r * X.ease(f) * (0.7 + 0.5 * hs(i, 3)) : p.r * (0.72 + 0.38 * hs(i, 3)) * (1.3 - 0.45 * f), X0 = x + cos(z) * r, Y0 = y - 8 + sin(z) * r * 0.66 - (p.out ? 34 * f : 8 * hs(i, 8)), s = (0.55 + 0.5 * hs(i, 6)) * (pass ? 1 : 1.22), w = V.calmN ? 0.7 : 0.15 + 0.85 * Math.abs(sin(el * 9 + i * 1.7)), k;
      var Q = [0, 6, 2.6, 2, 5.4, 5 - 4 * w, 7.4, 1.5 - 4 * w, 10.6, 4 - 7 * w, 15, 1 - 11 * w, 8, -1 - 9 * w, 3, -1, 2.4, -6, 0, -3.4]; g.moveTo(X0, Y0 + 6 * s); for (k = 2; k < 20; k += 2) g.lineTo(X0 + Q[k] * s, Y0 + Q[k + 1] * s); for (k = 16; k >= 2; k -= 2) g.lineTo(X0 - Q[k] * s, Y0 + Q[k + 1] * s); g.closePath(); } g.globalAlpha = a * (pass ? 1 : 0.55); g.fillStyle = pass ? BA.ink : BA.edge; g.fill(); } g.globalAlpha = 1;
} });
// 연막: 낮게 깔려 둘레로 퍼진다 (옅게)
X.kind('batman_smoke', { L: 0, draw: function (g, p, f, time, V, x, y) { for (var i = 0; i < 14; i++) { var z = i * 2.4, u = out(f * 3), r = p.r * Math.sqrt((i + 1) / 14) * u, a = X.env(f, 0.08, 0.35); g.globalAlpha = a * 0.5; g.fillStyle = i % 3 ? BA.smoke : BA.mist; g.beginPath(); g.ellipse(x + cos(z) * r, y + 4 + sin(z) * r * 0.62 - 6 * f, 9 + 7 * hs(i, p.sd), 7 + 4 * hs(i, 4), 0, 0, 7); g.fill(); } g.globalAlpha = 1; } });
// 어둠에서 튀어나오는 주먹: 짧고 굵은 쐐기
X.kind('batman_fist', { L: 1, draw: function (g, p, f, time, V, x, y) { var q = out(f * 3.5), a = f < 0.5 ? 1 : (1 - f) * 2; frame(g, x, y - 4, p.a, function () { g.translate(p.r * (q - 1) * 0.8, 0); [[BA.edge, 1.6], [BA.ink, 0]].forEach(function (C) { var o = C[1]; g.globalAlpha = a; g.fillStyle = C[0]; poly(g, [-44 * q, 0, -26, -5 - o, -23, -13 - o, -19, -6 - o, -16, -13 - o, -12, -6 - o, -6, -7 - o, -6, 7 + o, -26, 5 + o]); g.beginPath(); g.moveTo(-6, -8 - o); g.lineTo(5, -9 - o); g.quadraticCurveTo(11 + o, -9 - o, 11 + o, -4); g.lineTo(11 + o, 5); g.quadraticCurveTo(10 + o, 9 + o, 4, 9 + o); g.lineTo(-6, 8 + o); g.closePath(); g.fill(); });
  g.fillStyle = BA.navy; g.fillRect(-8, -7, 3, 14); g.fillStyle = BA.mist; for (var k = 0; k < 4; k++) g.fillRect(6, -7.4 + k * 3.9, 4, 2.8); g.fillStyle = BA.edge; poly(g, [-3, 1, 5, 2, 5, 5, -3, 5]); g.translate(12, 0); g.fillStyle = W; for (var i = -2; i <= 2; i++) { g.save(); g.rotate(i * 0.55); g.globalAlpha = a * (1 - f); poly(g, [4 + 8 * q, -1.2, 10 + 16 * q, 0, 4 + 8 * q, 1.2]); g.restore(); } }); g.globalAlpha = 1; } });
function batman(sid, big) {
  var B = big ? [0.55, 0.7, 0.85, 1.0, 1.6] : [0.5, 0.64, 0.78, 1.18], last0 = B.length - 1;
  if (!U.combo(sid, big ? { beats: B, w: [1, 1, 1, 1, 4], k: 1.24, desc: '박쥐 떼가 둘레 적을 네 번 휩쓸고, 그 어둠이 망토가 되어 덮친다. 모두 더해 330%. 준 피해의 40%를 회복하고 표식을 건다. 내 공격이 10초 동안 20% 오른다. 약점: 둘레 2칸에 아군이 없으면 세고 둘 이상이면 약하다.' }
    : { beats: B, w: [1, 1, 1, 2.2], k: 1.2, desc: '연막 속에서 둘레 적을 세 번 치고, 망토를 펼치며 한 번 더 친다. 모두 더해 260%. 준 피해의 30%를 회복하고, 표식으로 8초 동안 피해를 20% 더 받게 한다. 준비는 어제 끝냈다. 약점: 둘레 2칸에 아군이 없으면 세고 둘 이상이면 약하다.' })) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'batman', own: 1,
    cast: function (c) {
      open(c).dim(B[last0] + 0.5).castPose(BA.navy).pose('sink', B[0], 5).sfx(big ? 'dark' : 'swoosh');
      if (big) { c.wash(BA.ink, 0.1, 1.4); c.fx('batman_bats', { x: c.ux, y: c.uy, r: 50, s: c.s, lean: c.lite, dur: 1.5 }); c.at(1.2, function () { c.pose('hop', 0.42, 16).sfx('leap'); }); c.at(1.36, function () { c.fx('batman_cape', { x: c.o[0], y: c.o[1], r: 76, h: 54, go: 0.26, hold: 0.55, dur: 0.82 }); c.sfx('swoosh'); }); }
      else { c.at(0.14, function () { c.fx('batman_smoke', { x: c.o[0], y: c.o[1], r: 40, dur: 1.5 }); c.sfx('quakeHit').ring(c.o[0], c.o[1], 40, BA.mist, { dur: 0.35 }); }); c.at(0.36, function () { c.fx('star', { x: c.o[0], y: c.o[1] - 0.45, s: 8, c: BA.eye, dur: 0.18 }); }); }
    },
    beat: function (c, i, last) {
      var x = c.ux, y = c.uy, cols = [BA.edge, BA.eye, BA.navy], z;
      if (!last) { if (big) { c.sfx('slash').shake(0.15); c.hits(function (hx, hy, k) { c.fx('uf_slit', { x: hx, y: hy, lx: hx, ly: hy, jx: 0, jy: -2, a: i * 1.1 + k, len: 30, w: 2, core: BA.ink, c: BA.edge, dur: 0.22 }); }, 3); } else { var h = []; c.hits(function (hx, hy) { h.push([hx, hy]); }, 6); z = h.length ? h[i % h.length] : [x + (i - 1), y]; c.fx('batman_fist', { x: z[0], y: z[1], a: Math.atan2(z[1] - y, z[0] - x || 0.01), r: 20, dur: 0.32 }); c.sfx('quakeHit').shake(0.2).stop(0.03); if (!c.calm) c.lunge(z[0] - x, z[1] - y); } chips(c, cols, 3); return; }
      if (!big) c.fx('batman_cape', { x: x, y: y, r: 56, h: 0, go: 0.16, hold: 0.42, dur: 0.68 }); else c.at(0.3, function () { c.fx('batman_bats', { x: x, y: y, r: 66, s: c.s, out: 1, lean: c.lite, dur: 0.8 }); });
      bang(c, big, 'quakeHit', x, y, BA.eye, cols, -PI / 2, 3); c.fx('shock', { x: x, y: y + 0.2, r0: 8, r: big ? 58 : 42, w: 5, c: BA.edge, dust: BA.smoke, dur: 0.5 }); c.fx('crack', { x: x, y: y + 0.3, r: big ? 32 : 24, n: 8, c: BA.edge, dur: 2 });
    } });
}
batman('w_batman', false); batman('w_batman_x', true);

// ───────── 유중혁 · 깨지는 하늘 ─────────
var JU = { ink: '#0a0612', violet: '#7a4dff', deep: '#2c1a5c', glass: '#c9b8ff', gold: '#ffcf5a', pale: '#fff4d6' };
// 하늘 한 장: 벨 때마다 금이 번지고(p.cr = [때, 번진 만큼]), 끝내 조각나 쏟아진다. 뚫린 자리에 별이 보인다
X.kind('junghyuk_sky', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, n = 10, R = p.r, i, A = [], b = el - p.hit, r = 0, e; p.cr.forEach(function (C, j) { var a = j ? p.cr[j - 1][1] : 0; if (el >= C[0]) r = a + (C[1] - a) * out((el - C[0]) * 9); });
  for (i = 0; i <= n; i++) { var z = (i % n + 0.6 * hs(i % n, p.sd)) / n * PI * 2, q = R * (0.3 + 0.22 * hs(i % n, 4)), w = R * (0.85 + 0.3 * hs(i % n, 9)); A.push([cos(z) * q, sin(z) * q * 0.82, cos(z) * w, sin(z) * w * 0.82]); }
  g.save(); g.translate(x, y - 8);
  if (b < 0) { if (r > 0) { g.globalAlpha = 0.16 * r; g.fillStyle = JU.glass; g.beginPath(); for (i = 0; i < n; i++) g.lineTo(A[i][2] * r, A[i][3] * r); g.closePath(); g.fill(); g.globalAlpha = 1; for (i = 0; i < n; i += 2) { var P0 = A[i], P1 = A[i + 1]; g.globalAlpha = 0.24 * r; g.fillStyle = i % 4 ? JU.violet : W; poly(g, [0, 0, P0[2] * r, P0[3] * r, P1[2] * r * 0.9, P1[3] * r * 0.9]); }
      g.globalAlpha = 1; [[JU.ink, 1.5], [W, 0.6]].forEach(function (C) { g.fillStyle = C[0]; for (i = 0; i < n; i++) { var L = Math.sqrt(A[i][2] * A[i][2] + A[i][3] * A[i][3]) * r * (i % 3 ? 1 : 1.25), T = [], j; for (j = 0; j <= 4; j++) T.push([L * j / 4, j && j < 4 ? (hs(i * 5 + j, p.sd) - 0.5) * 11 * r : 0]); frame(g, 0, 0, Math.atan2(A[i][3], A[i][2]), function () { band(g, T, function (v) { return 2.1 * C[1] * (1 - v) + (C[0] === W ? 0.2 : 0.7); }); if (i % 2 && r > 0.3) { g.save(); g.translate(T[2][0], T[2][1]); g.rotate(i % 4 === 1 ? 0.8 : -0.8); lens(g, 0, L * 0.42, 1.5 * C[1]); g.fill(); g.restore(); } }); } }); } }
  else { e = out(b * 5); var cl = u01((b - 0.28) * 3); g.globalAlpha = 1 - cl; [[JU.gold, 1.07], [JU.ink, 1]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); for (i = 0; i < n; i++) g.lineTo(A[i][2] * C[1] * e * (1 - cl * 0.5), A[i][3] * C[1] * e * (1 - cl * 0.5)); g.closePath(); g.fill(); }); g.fillStyle = JU.pale; for (i = 0; i < 12; i++) { var s = 1 + hs(i, 2) * 1.4; z = i * 2.4; g.fillRect(cos(z) * R * 0.72 * hs(i, 7) * e, sin(z) * R * 0.55 * hs(i, 7) * e, s, s); }
    for (i = 0; i < n * 2; i++) { var j = i >> 1, I = i % 2, P = A[j], Q = A[j + 1], cx = I ? (P[2] + Q[0]) / 2 : (P[0] + Q[0]) / 3, cy = I ? (P[3] + Q[1]) / 2 : (P[1] + Q[1]) / 3, m = 1 - u01(b * 0.9); g.save(); g.translate(cx * (1 + b * 2.2 * (0.6 + hs(i, 5))), cy * (1 + b * 1.2) + 150 * b * b * (0.5 + hs(i, 6)) - 26 * b); g.rotate((hs(i, 8) - 0.5) * b * 9); g.scale(m, m); g.globalAlpha = u01(1.9 - b * 2.6); g.fillStyle = [JU.glass, JU.violet, JU.deep][i % 3]; if (I) poly(g, [P[0] - cx, P[1] - cy, P[2] - cx, P[3] - cy, Q[2] - cx, Q[3] - cy, Q[0] - cx, Q[1] - cy]); else poly(g, [-cx, -cy, P[0] - cx, P[1] - cy, Q[0] - cx, Q[1] - cy]); g.restore(); } }
  g.restore(); g.globalAlpha = 1;
} });
// 기운으로 길어진 검은 칼: 치켜들었다가(p.up) 내리긋는다
X.kind('junghyuk_blade', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, h = out(el * 5), q = X.ease(u01((el - p.up) / 0.12)), a = min(1, el * 8) * (1 - u01((el - p.up - 0.16) * 5)), S = p.a - p.s * 2.05, A = S + p.s * q * 2.25, L = p.len * h, k = V.calmN ? 0 : Math.floor(el * 16), i;
  g.save(); g.translate(x, y - 6); if (q > 0) { g.globalAlpha = a * 0.5; g.fillStyle = JU.violet; g.beginPath(); g.arc(0, 0, L, S, A, p.s < 0); g.arc(0, 0, L * 0.55, A, S, p.s > 0); g.closePath(); g.fill(); g.globalAlpha = a; g.fillStyle = JU.gold; g.beginPath(); g.arc(0, 0, L, S, A, p.s < 0); g.arc(0, 0, L * 0.93, A, S, p.s > 0); g.closePath(); g.fill(); }
  g.rotate(A); g.scale(1, p.s); lay(g, a, JU.violet, JU.gold, JU.ink, function (m) { var w = p.w * m; g.beginPath(); g.moveTo(6, -w * 0.7); for (i = 1; i < 7; i++) g.lineTo(6 + (L - 14) * i / 7, -w * (m > 1 && i % 2 ? 1.5 + 0.9 * hs(i + k, p.sd) : 1.1 - i * 0.03)); g.lineTo(L + 4, -w * 0.2); g.quadraticCurveTo(L * 0.9, w * 0.9, L * 0.7, w); g.lineTo(6, w * 0.8); g.closePath(); g.fill(); }); g.restore(); g.globalAlpha = 1;
} });
X.sound && X.sound('junghyukGlass', function (tone, noise) { noise(0.3, 0.22, 4600, 0.8, 0, 'highpass'); tone(2600, 1200, 0.16, 'triangle', 0.08, 0.02); tone(3300, 1500, 0.2, 'triangle', 0.06, 0.08); tone(70, 34, 0.5, 'sine', 0.24); }, 1.5);
function junghyuk(sid, big) {
  var B = big ? [0.56, 0.84, 1.12, 1.72] : [0.42, 0.98], last0 = B.length - 1;
  if (!U.combo(sid, big ? { beats: B, w: [1, 1, 1, 3.6], k: 1.12, desc: '2칸 안의 적 하나를 길어진 칼로 세 번 내리긋고, 금이 간 하늘째 깨뜨린다. 모두 더해 430%. 두 칸 밀어내고 방어를 10초 동안 30% 낮추며 게이지를 30 깎는다. 이번 삶에는 아끼지 않는다. 약점: 싸움에서 처음 쓸 때 세고 그다음부터는 약하다.' }
    : { beats: B, w: [1, 2.2], k: 1.02, desc: '2칸 안의 적 하나를 한 칼에 베면, 한 박자 뒤에 그 자리의 하늘이 깨진다. 모두 더해 340%. 두 칸 밀어내고 방어를 8초 동안 25% 낮춘다. 약점: 싸움에서 처음 쓸 때 세고 그다음부터는 약하다.' })) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'junghyuk', own: 1,
    cast: function (c) {
      open(c).dim(B[last0] + 0.5).castPose(JU.violet).pose('back', B[0] - 0.06, 6).sfx('charge').light(c.ux, c.uy, 38, JU.violet, 0.55, B[0]);
      var o = c.o, a = c.a0, i; function blade(t0, hit, s, L) { c.at(t0, function () { c.fx('junghyuk_blade', { x: o[0], y: o[1], a: a, s: s, up: hit - t0 - 0.08, len: L, w: big ? 6 : 4.6, dur: hit - t0 + 0.32 }); }); }
      c.fx('junghyuk_sky', { x: c.cx, y: c.cy, r: big ? 50 : 34, hit: B[last0], cr: big ? [[B[0], 0.4], [B[1], 0.7], [B[2], 1]] : [[B[0], 0.8], [0.7, 1]], dur: B[last0] + 0.72 });
      blade(0.02, B[0], c.s, big ? 70 : 58); if (big) { blade(0.6, B[1], -c.s, 74); blade(0.88, B[2], c.s, 78); blade(1.2, B[3], c.s, 98); c.at(1.24, function () { c.pose('sink', 0.4, 6).sfx('charge').ring(o[0], o[1], 40, JU.gold, { inv: 1, dur: 0.4 }); }); }
    },
    beat: function (c, i, last) {
      var t = tgt(c), a = c.a0, cols = [JU.gold, JU.violet, JU.glass];
      if (!c.calm && (big || !last)) c.lunge(cos(a), sin(a));
      if (!last) { c.sfx('yoruTick').sfx('slash').shake(big ? 0.24 : 0.22).stop(0.05).light(t.x, t.y, 34, JU.gold, 0.6, 0.2); chips(c, cols, 6); return; }
      bang(c, big, 'junghyukGlass', t.x, t.y, JU.pale, cols, a, 1.4); c.sfx('quakeHit'); if (big) c.wash(JU.deep, 0.1, 1).streak(8, a, JU.gold, 0.4, 0.25);
      c.fx('uf_scar', { x: c.o[0] + cos(a) * 0.7, y: c.o[1] + 0.35 + sin(a) * 0.7, a: a, len: big ? 76 : 50, w: 2.4, c: JU.violet, c2: JU.gold, grow: 0.12, dur: 2.2 }); c.fx('crack', { x: t.x, y: t.y + 0.3, r: big ? 28 : 20, n: 8, c: JU.gold, dur: 2 });
    } });
}
junghyuk('w_junghyuk', false); junghyuk('w_junghyuk_x', true);
})();
