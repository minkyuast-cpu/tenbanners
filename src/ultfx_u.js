// 명품 필살기 (u): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   맡은 열 명: 벤 그림 · 타노스 · 그루트 · 닥터 둠 · 사이클롭스 · 갬빗 · 센트리 · 캡틴 마블 · 비스트 · 콜로서스. 가슴 문양 · 로고 · 글자는 그리지 않는다.
//   저마다의 실루엣: 바위 주먹, 보석 박힌 금빛 장갑, 가지와 나무, 쇠 가면, 붉은 눈빛, 빛나는 카드, 태양, 쌍둥이 빛줄기, 털 많은 곡예사, 강철 팔.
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
// 세 겹 (옅은 번짐 → 밝은 테 → 심지): path(m) 은 m 배 크기의 길을 만든다
function three(g, a, core, rim, path) { al(g, a * 0.26); g.fillStyle = rim; path(1.18); g.fill(); al(g, a); path(1); g.fill(); g.fillStyle = core; path(0.84); g.fill(); }
function pl(g, P, m, ox, oy) { m = m || 1; ox = ox || 0; oy = oy || 0; g.beginPath(); for (var i = 0; i < P.length; i++) g[i ? 'lineTo' : 'moveTo'](ox + (P[i][0] - ox) * m, oy + (P[i][1] - oy) * m); g.closePath(); }
function band(g, P, w) { var n = P.length - 1, L = [], R = [], i, a, b, d, q; for (i = 0; i <= n; i++) { a = P[max(0, i - 1)]; b = P[min(n, i + 1)]; d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; q = w(i / n); L.push([P[i][0] - (b[1] - a[1]) / d * q, P[i][1] + (b[0] - a[0]) / d * q]); R.unshift([P[i][0] + (b[1] - a[1]) / d * q, P[i][1] - (b[0] - a[0]) / d * q]); } pl(g, L.concat(R)); }
function blob(g, r, sd, k) { var i, n = 9, an, rr; g.beginPath(); for (i = 0; i <= n; i++) { an = i / n * PI * 2; rr = r * (0.8 + 0.32 * hs(i % n + k, sd)); g[i ? 'lineTo' : 'moveTo'](cos(an) * rr, sin(an) * rr); } g.closePath(); }
function dirOf(c) { return c.dx < -0.01 ? -1 : 1; }
// 맞은 적들의 가운데 (없으면 기술의 가운데)
function mid(c) { var q = [0, 0, 0]; c.hits(function (x, y) { q[0] += x; q[1] += y; q[2]++; }, 8); return q[2] ? [q[0] / q[2], q[1] / q[2]] : [c.cx, c.cy]; }
// 별 모양의 터짐 (세모 n 개)
function burstT(x, y, n, r0, r1, sq, ph) { var T = [], i, an; for (i = 0; i < n; i++) { an = i / n * PI * 2 + (ph || 0); var r = r1 * (i % 2 ? 0.7 : 1); T.push(x + cos(an - 0.14) * r0, y + sin(an - 0.14) * r0 * sq, x + cos(an) * r, y + sin(an) * r * sq, x + cos(an + 0.14) * r0, y + sin(an + 0.14) * r0 * sq); } return T; }

// ───────── 벤 그림 · 두들겨 팰 시간 / 돌은 안 부서진다 ─────────
//   주황 바위판이 맞물린 커다란 주먹이 밑에서 올려 치고, 마지막엔 두 주먹으로 땅을 내려찍어 바위판이 일어선다. 바위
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

// ───────── 타노스 · 핑거 스냅 / 완벽한 균형 ─────────
//   손등이 이쪽을 향한 금빛 장갑: 주먹을 쥐었다가 활짝 펴며 손가락 끝마다 빛이 튄다. 소리가 멎고 색이 빠진 뒤, 적의 가장자리부터 재가 바람에 날린다. 장갑
var TN = { g: '#e8b83a', d: '#5a3a0a', l: '#fff0a8', m: '#b8862a', p: '#6a3a9a', v: '#b88aff', a: '#6a625a', A: '#9a8a78' }, GEM = ['#ff3a3a', '#ff9a2a', '#ffe03a', '#3aff7a', '#3a8aff', '#c83aff'];
// 둥근 끝의 굵은 줄: 짙은 밑칠 위에 금빛을 얹는다 (빛깔마다 path 하나)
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

// ───────── 그루트 · 나는 그루트다 / 우리는 그루트다 ─────────
//   쓴 이에게서 가지가 뻗어 아군마다 닿고 잎이 돋는다. 각성은 뒤로 큰 나무가 서고 빛나는 홀씨가 내린다. 나무 (피해가 없는 기술이라 그 순간에 맞춘다)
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

// ───────── 닥터 둠 · 둠의 선고 / 둠이 곧 세계다 ─────────
//   과녁 위에 커다란 쇠 가면이 떠오르고, 초록 진이 돌다가 엔진이 떨어뜨리는 순간 가면의 눈에서 초록 번개가 내리꽂힌다. 쇠 가면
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

// ───────── 사이클롭스 · 안경 올리기 / 맨눈 ─────────
//   눈가의 붉은 띠가 빛나고, 굵은 붉은 눈빛이 줄을 밀어낸다. 빛 둘레로 붉은 고리가 겹겹이 밀려 나간다. 각성은 더 굵고 마지막에 땅을 긁는다. 눈빛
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

// ───────── 갬빗 · 터지는 카드 / 판을 뒤집는 한 장 ─────────
//   카드 수십 장이 쓴 이를 감고 회오리로 돌다가 부채로 한 번에 쏟아진다. 마지막 한 장이 천천히 돌며 떨어져 크게 터진다. 카드
var GB = { k: '#3a0a2a', m: '#ff3aa8', p: '#ffd0f0', w: '#fff8fc', y: '#ffe08a' };
function card(g, a, s, w) {      // 카드 한 장 (가운데가 원점): 흰 판 · 분홍 테 · 가운데 마름모. 글자는 없다
  g.save(); g.scale(w, 1);
  three(g, a, GB.w, GB.m, function (m) { pl(g, [[-6 * s, -9 * s], [6 * s, -9 * s], [6 * s, 9 * s], [-6 * s, 9 * s]], m); });
  fp(g, [0, -4 * s, 3 * s, 0, 0, 4 * s, -3 * s, 0], GB.m); g.restore();
}
X.kind('gambit_swirl', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 쓴 이를 감고 오르내리는 카드 회오리 (가벼운 카드: 흰 판과 분홍 테만)
  var n = p.lean ? 12 : 28, a = f < 0.85 ? min(1, f / 0.15) : (1 - f) / 0.15, k = out(u01(f / 0.4)), i;
  for (i = 0; i < n; i++) { var an = i * 0.9 + time * 9, h = (i / n), r = (10 + 20 * h) * k, cx = x + cos(an) * r, cy = y + 2 - h * 46 * k + sin(an) * r * 0.35, fr = sin(an) < 0;
    frame(g, cx, cy, an * 0.5, function () { g.scale(cos(an * 2) * 0.9 + 0.1, 1); al(g, a * (fr ? 0.55 : 1)); g.fillStyle = GB.m; g.fillRect(-4.6, -6.6, 9.2, 13.2); g.fillStyle = fr ? GB.p : GB.w; g.fillRect(-3.4, -5.4, 6.8, 10.8); }); }
  al(g, a * 0.35 * k); g.strokeStyle = GB.m; g.lineWidth = 2; g.beginPath(); g.ellipse(x, y + 2, 30 * k, 10 * k, 0, 0, PI * 2); g.stroke(); al(g, 1);
} });
X.kind('gambit_pour', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 부채로 쏟아지는 카드 줄기 (맞은 이마다 여러 장)
  var t = U.follow(V, p), n = 6, i;
  for (i = 0; i < n; i++) { var s = out(u01((f - i * 0.06) / 0.4)); if (s <= 0 || s >= 1) continue; var sp = (i - (n - 1) / 2) * 0.12, dx = t[0] - x, dy = t[1] - 8 - (y - 22), cx = x + dx * s - dy * sp * (1 - s), cy = y - 22 + dy * s + dx * sp * (1 - s);
    frame(g, cx, cy, time * 16 + i, function () { card(g, 1 - s * 0.3, 0.9, cos(time * 30 + i)); }); }
  var b = u01((f - 0.4) / 0.6); if (b > 0) { al(g, 1 - b); tri(g, burstT(t[0], t[1] - 8, 10, 3, 18 * out(b * 2), 1, 0.2), GB.p); g.strokeStyle = GB.m; g.lineWidth = 2; g.beginPath(); g.arc(t[0], t[1] - 8, 16 * out(b * 2), 0, PI * 2); g.stroke(); }
  al(g, 1);
} });
X.kind('gambit_last', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 마지막 한 장: 천천히 돌며 떨어져 (p.hit 에) 크게 터진다
  var h = p.hit, k = u01(f / h), b = u01((f - h) / (1 - h)), i, T = [];
  if (k < 1) { var gl = 0.5 + 0.5 * sin(time * 24 * (0.4 + k)); frame(g, x + sin(k * 5) * 8, y - 90 + 82 * k * k, sin(k * 4) * 0.5, function () { al(g, 0.3 + 0.4 * gl * k); g.fillStyle = GB.m; g.fillRect(-16, -22, 32, 44); card(g, 1, 2.1, cos(k * PI * 3)); }); }
  if (b > 0) { var q = out(b / 0.35), a = b < 0.4 ? 1 : (1 - b) / 0.6;
    al(g, a * 0.3); g.fillStyle = GB.m; g.beginPath(); g.arc(x, y - 8, 30 * q, 0, PI * 2); g.fill();
    al(g, a); tri(g, burstT(x, y - 8, 16, 6, 48 * q, 0.8, 0.1), GB.p); tri(g, burstT(x, y - 8, 8, 3, 26 * q, 0.8, 0.4), GB.w);
    g.strokeStyle = GB.m; g.lineWidth = 3; g.beginPath(); g.ellipse(x, y - 4, 56 * q, 24 * q, 0, 0, PI * 2); g.stroke();
    for (i = 0; i < 10; i++) { var an = i / 10 * PI * 2 + 0.3, r = 54 * q; frame(g, x + cos(an) * r, y - 8 + sin(an) * r * 0.6, an + b * 6, function () { card(g, a, 0.6, 1); }); } }
  al(g, 1);
} });
function gambit(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.14, 0.3, 0.52], w: [0.25, 0.25, 0.5], k: U.km.gambitx, desc: '카드 회오리를 부채로 쏟아붓고 마지막 한 장을 떨어뜨려 터뜨려 적 셋에게 모두 260%와 화상 8초. 표식으로 10초 동안 피해를 25% 더 받게 하고 한 칸 밀어낸다. 약점: 세 번에 한 번은 절반만 나가고, 나머지는 조금 더 세다.' }
    : { beats: [0.14, 0.34], w: [0.45, 0.55], k: U.km.gambit, desc: '카드 회오리를 부채로 쏟아붓고 터뜨려 적 셋에게 모두 200%와 화상 6초. 표식으로 8초 동안 피해를 20% 더 받게 한다. 약점: 세 번에 한 번은 절반만 나가고, 나머지는 조금 더 세다.' });
  var B = S.beats || [0.3];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'gambit', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy]; c.dim(last(B) + 0.8).castPose(GB.m).sfx('whirl').light(c.ux, c.uy, 26, GB.m, 0.5, B[0]); c.fx('gambit_swirl', { x: c.ux, y: c.uy, lean: c.lite, dur: B[0] + 0.3 }); },
    beat: function (c, i, L) {
      var o = c.o, fin = big && L;
      if (!i) { c.hits(function (tx, ty, n, w) { c.fx('gambit_pour', { x: o[0], y: o[1], tid: w && w.id, lx: tx, ly: ty, dur: 0.55 }); }, 3); c.sfx('swoosh').shake(0.12); }
      else if (fin) { c.boom('boom').shake(0.45).stop(0.07).light(c.cx, c.cy, 50, GB.m, 0.8, 0.3).wash(GB.k, 0.1, 0.5); c.fx('crack', { x: c.cx, y: c.cy + 0.3, r: 26, n: 7, c: GB.m, dur: 1.4 }); }
      else c.boom('emberPop').shake(0.22).light(c.cx, c.cy, 40, GB.m, 0.6, 0.25);
      if (big && i === B.length - 2) { var gap = B[i + 1] - B[i]; c.fx('gambit_last', { x: c.cx, y: c.cy, hit: gap / (gap + 0.8), dur: gap + 0.8 }); }
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.4, [GB.m, GB.p, GB.y], c.lite ? 2 : 4, { spd: 70, up: 30, life: 0.4 }); }, 3);
    } });
}
U.km.gambit = 1.1; U.km.gambitx = 1.14;
gambit('w_gambit', false); gambit('w_gambit_x', true);

// ───────── 센트리 · 금빛 주먹 / 태양 백만 개 ─────────
//   등 뒤로 햇살 테를 두른 해가 떠오르고, 금빛 주먹이 빛줄기를 끌며 날아가 과녁에서 해처럼 터진다. 각성의 마지막은 작은 해 여럿이 한 점으로 모여 터진다. 해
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

// ───────── 캡틴 마블 · 포톤 블라스트 / 바이너리 ─────────
//   빛에 감싸인 사람이 위로 솟았다가 혜성처럼 내리꽂혀 화면을 가로지르고, 지나간 자리에 빛의 갈기가 길게 남는다. 엔진이 떨어뜨리는 순간(0.4초)에 땅에 닿는다. 혜성
var CM = { g: '#ffd24a', r: '#ff4a2a', b: '#3a6aff', w: '#fff6e0', p: '#ffb0a0', k: '#7a2a10' };
// 날아가는 사람의 옆모습 (앞이 +x): 내민 주먹 · 몸 · 뒤로 뻗은 다리 · 흩날리는 머리칼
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

// ───────── 비스트 · 재주넘기 강의 / 오, 별과 화환이여 ─────────
//   털 많은 푸른 짐승의 앞모습이 크게 뛰어올라 덮친다: 쳐든 큰 앞발, 송곳니, 노란 눈, 뻗친 갈기. 닿은 뒤에 세 줄 발톱 자국. 각성은 별 화환이 돈다. 짐승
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

// ───────── 콜로서스 · 패스트볼 스페셜 / 강철의 동무들 ─────────
//   강철빛으로 물든 큰 주먹 하나가 과녁의 땅을 내리찍어 쇳빛 물결이 번지고, 이어 동무들이 혜성처럼 떨어진다. 동무가 혜성처럼 떨어지면 강철빛이 땅에 번진다. 엔진이 한순간에 거는 기술이라 그 순간에 맞춘다. 강철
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
