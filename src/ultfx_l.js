// 명품 필살기 (l): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   맡은 열 명: 아오키지 · 가프 · 후지토라 · 검은 수염 · 토도 · 알폰스 · 조자룡 · 장비 · 슈타르크 · 렌지. 저마다 다른 실루엣(얼음덩이, 주먹, 운석, 유령선, 손뼉, 돌손, 창끝, 호령하는 얼굴, 도끼, 뼈 뱀)이 산다.
//   엔진의 세기는 그대로 두고, 이미 박자가 있으면 그 박자에 그림을 맞춘다. 한 방을 나눌 때만 U.combo 로 박자를 만든다 (tools/skdmg.js 로 0.97~1.05배).
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, W = '#ffffff', u01 = U.u01, out = U.out, frame = U.frame;
function con(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); }
function last(B) { return B && B.length ? B[B.length - 1] : 0.3; }
function al(g, v) { g.globalAlpha = v; }
function fp(g, a, c) { g.fillStyle = c; g.beginPath(); g.moveTo(a[0], a[1]); for (var i = 2; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.fill(); }
// 세모 여럿을 길 하나로 (T = [x0,y0,x1,y1,x2,y2, …])
function tri(g, T, c) { g.fillStyle = c; g.beginPath(); for (var i = 0; i < T.length; i += 6) { g.moveTo(T[i], T[i + 1]); g.lineTo(T[i + 2], T[i + 3]); g.lineTo(T[i + 4], T[i + 5]); } g.fill(); }
// 세 겹 (옅은 번짐 → 밝은 테 → 어두운 심지): path(m) 은 m 배 크기의 길을 만든다
function three(g, a, core, rim, path) { al(g, a * 0.26); g.fillStyle = rim; path(1.18); g.fill(); al(g, a); path(1); g.fill(); g.fillStyle = core; path(0.84); g.fill(); }
// 점 목록 P 를 (ox, oy) 를 가운데로 m 배 해서 길로
function pl(g, P, m, ox, oy) { m = m || 1; ox = ox || 0; oy = oy || 0; g.beginPath(); for (var i = 0; i < P.length; i++) g[i ? 'lineTo' : 'moveTo'](ox + (P[i][0] - ox) * m, oy + (P[i][1] - oy) * m); g.closePath(); }
// 굵기가 변하는 띠
function band(g, P, w) { var n = P.length - 1, L = [], R = [], i, a, b, d, q; for (i = 0; i <= n; i++) { a = P[max(0, i - 1)]; b = P[min(n, i + 1)]; d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; q = w(i / n); L.push([P[i][0] - (b[1] - a[1]) / d * q, P[i][1] + (b[0] - a[0]) / d * q]); R.unshift([P[i][0] + (b[1] - a[1]) / d * q, P[i][1] - (b[0] - a[0]) / d * q]); } pl(g, L.concat(R)); }
function blob(g, r, sd, k) { var i, n = 9, an, rr; g.beginPath(); for (i = 0; i <= n; i++) { an = i / n * PI * 2; rr = r * (0.8 + 0.32 * hs(i % n + k, sd)); g[i ? 'lineTo' : 'moveTo'](cos(an) * rr, sin(an) * rr); } g.closePath(); }
function dirOf(c) { return c.dx < -0.01 ? -1 : 1; }

// ───────── 아오키지 · 아이스 블록 / 아이스 에이지 ─────────
//   하늘에서 떨어지는 모난 얼음덩이와 깨져 흩어지는 얼음 조각. 각성은 먼저 땅이 얼어 가시가 솟는다. 얼음
var AO = { k: '#1a4a7a', m: '#4a9ad8', i: '#9ad8ff', p: '#eefaff' };
var ICE = [[-30, -18], [-8, -34], [26, -28], [34, -4], [24, 22], [-14, 28], [-34, 8]];
X.kind('sindbad_block', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var h = p.hit, S = p.big ? 1.35 : 1, k = u01(f / h), fy = -170 * (1 - k * k), b = u01((f - h) / (1 - h)), a = f < h ? min(1, f / 0.08) : 1 - b, i, q, T = [];
  al(g, min(1, k * 1.4) * 0.35 * (1 - b)); g.fillStyle = AO.k; g.beginPath(); g.ellipse(x, y + 4, 34 * S * (0.4 + 0.6 * k), 12 * S * (0.4 + 0.6 * k), 0, 0, PI * 2); g.fill();
  if (b > 0) {      // 얼어붙은 바닥과 둘레의 얼음 가시
    al(g, 0.5 * (1 - b)); g.fillStyle = AO.p; g.beginPath(); g.ellipse(x, y + 4, 44 * S * out(b * 4), 17 * S * out(b * 4), 0, 0, PI * 2); g.fill();
    for (i = 0; i < 10; i++) { q = i / 10 * PI * 2; var r = 36 * S, hh = 18 * S * sin(PI * u01(b * 2.4 - i * 0.03)), cx = x + cos(q) * r, cy = y + 4 + sin(q) * r * 0.4; T.push(cx - 4, cy, cx + (cos(q) * 3), cy - hh, cx + 4, cy); }
    al(g, 1 - b); tri(g, T, AO.i);
  }
  g.save(); g.translate(x, y - 10 + fy); g.scale(S, S * (f < h ? 1 + (1 - k) * 0.12 : 1 - 0.1 * sin(PI * min(1, b * 5))));
  if (f < h) { al(g, a * 0.5); g.strokeStyle = AO.p; g.lineWidth = 2; g.beginPath(); for (i = 0; i < 5; i++) { g.moveTo(-24 + i * 12, -30); g.lineTo(-24 + i * 12, -30 - 50 * (1 - k) - 10); } g.stroke(); }
  if (b < 0.35) {
    q = b / 0.35; al(g, a);
    three(g, a * (1 - q), AO.m, AO.i, function (m) { pl(g, ICE, m); });
    al(g, a * (1 - q) * 0.8); fp(g, [-30, -18, -8, -34, 26, -28, 4, -12], AO.p); fp(g, [4, -12, 26, -28, 34, -4, 24, 22], AO.k);
    al(g, a * (1 - q)); g.strokeStyle = AO.p; g.lineWidth = 1.4; g.beginPath(); g.moveTo(4, -12); g.lineTo(-14, 28); g.moveTo(-6, 0); g.lineTo(-30, 2); if (b > 0) { g.moveTo(4, -12); g.lineTo(-20, -10); g.moveTo(8, 4); g.lineTo(22, 16); } g.stroke();
  }
  g.restore();
  if (b > 0 && b < 0.7) {      // 깨져 흩어지는 얼음 조각
    T = []; q = out(b / 0.7);
    for (i = 0; i < (p.lean ? 6 : 12); i++) { var an = -PI * (0.1 + 0.8 * hs(i, p.sd)), sp = (30 + 40 * hs(i + 5, p.sd)) * S, sx = x + cos(an) * sp * q * (i % 2 ? 1.4 : -1.4), sy = y - 14 + sin(an) * sp * q + 60 * q * q, z = (5 + 5 * hs(i + 9, p.sd)) * S; T.push(sx, sy - z, sx + z * 0.7, sy + z * 0.3, sx - z * 0.6, sy + z * 0.5); }
    al(g, 1 - b / 0.7); tri(g, T, AO.i);
  }
  al(g, 1);
} });
X.kind('sindbad_frost', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 쓴 이에서 과녁까지 땅이 얼고 얼음 가시가 차례로 솟는다
  var dx = p.tx - x, dy = p.ty - y, a = f < 0.7 ? 1 : (1 - f) / 0.3, n = p.lean ? 6 : 11, i, t, h, T = [], Q = [], go = out(f / 0.35);
  al(g, a * 0.45); g.strokeStyle = AO.p; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y + 4); g.lineTo(x + dx * go, y + 4 + dy * go); g.stroke(); g.lineCap = 'butt';
  for (i = 0; i < n; i++) { t = (i + 1) / n; if (t > go) break; h = (14 + 10 * hs(i, p.sd)) * sin(PI * u01((f - t * 0.35) / 0.6)); if (h <= 0) continue; var cx = x + dx * t + (hs(i + 3, p.sd) - 0.5) * 12, cy = y + 4 + dy * t; T.push(cx - 5, cy, cx + (hs(i, 7) - 0.5) * 6, cy - h, cx + 5, cy); Q.push(cx - 2, cy, cx + (hs(i, 7) - 0.5) * 6, cy - h, cx + 1, cy); }
  al(g, a); tri(g, T, AO.m); tri(g, Q, AO.p);
  al(g, 1);
} });
function sindbad(sid, big) {      // 엔진이 0.9초 뒤에 떨어뜨린다 (fall): 그 순간에 얼음덩이가 닿게 그린다
  var S = DS.SKILLS[sid]; if (!S) return;
  var T0 = S.fall ? S.fall.delay : 0.3;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'sindbad', own: 1,
    cast: function (c) {
      var D = T0 + 0.75; con(c); c.dim(D).castPose(AO.i).sfx('freeze').light(c.ux, c.uy, 26, AO.i, 0.5, 0.5); if (!c.calm) c.pose('rise', 0.4, 3);
      c.fx('sindbad_block', { x: c.cx, y: c.cy, big: big, lean: c.lite, hit: T0 / D, dur: D });
      if (big) c.fx('sindbad_frost', { x: c.ux, y: c.uy, tx: c.cx, ty: c.cy, lean: c.lite, dur: T0 + 0.4 });
    },
    beat: function (c) {
      c.boom('iceBreak').shake(big ? 0.45 : 0.3).stop(big ? 0.06 : 0.04).light(c.cx, c.cy, 48, AO.p, 0.8, 0.35); c.fx('crack', { x: c.cx, y: c.cy + 0.3, r: big ? 32 : 24, n: 7, c: AO.i, dur: 1.6 }); if (big) c.wash(AO.k, 0.08, 0.7);
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, [AO.i, AO.p, AO.m], c.lite ? 3 : 7, { spd: 60, up: 40, life: 0.5, grav: 120 }); }, 8);
    } });
}
sindbad('w_sindbad', false); sindbad('w_sindbad_x', true);

// ───────── 가프 · 사랑의 주먹 / 은하 충격 ─────────
//   위에서 내리꽂히는 커다란 주먹(소매와 손가락 마디). 각성은 두 번째 주먹에 땅이 한 번 접혔다 펴지고 별이 돈다. 주먹
var GP = { s: '#f0c090', d: '#7a4a2a', l: '#fff0d8', c: '#f4f4ee', b: '#2f4fa8', y: '#ffd84a', n: '#141a3a' };
function gfist(g, a) {      // 옆에서 본 주먹: 손목이 원점, 앞(+x)이 손가락 마디
  three(g, a, '#c8b8a0', GP.c, function (m) { pl(g, [[-46, -12], [-4, -14], [-4, 14], [-46, 12]], m, -25, 0); });
  al(g, a); g.fillStyle = GP.b; g.fillRect(-12, -15, 7, 30);
  three(g, a, GP.s, GP.d, function (m) { g.beginPath(); g.moveTo(-4, -13 * m); g.quadraticCurveTo(14 * m, -19 * m, 24 * m, -12 * m); g.quadraticCurveTo(30 * m, 0, 24 * m, 13 * m); g.quadraticCurveTo(10 * m, 17 * m, -4, 12 * m); g.closePath(); });
  al(g, a); g.strokeStyle = GP.d; g.lineWidth = 1.6; g.beginPath(); for (var i = 0; i < 3; i++) { g.moveTo(15, -9 + i * 7); g.lineTo(26, -8 + i * 7.5); } g.moveTo(2, 8); g.quadraticCurveTo(12, 4, 20, 9); g.stroke();
  g.fillStyle = GP.l; g.fillRect(18, -12, 5, 2); g.fillRect(22, -5, 4, 2);
}
X.kind('nupi_fist', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var h = p.hit, k = u01(f / h), e = k * k, b = u01((f - h) / (1 - h)), a = b < 0.5 ? min(1, f / 0.08) : (1 - b) * 2, d = p.dr, S = p.big ? 1.35 : 1.15, i;
  var fx = x + d * (-40 + 40 * e), fy = y - 10 - 52 * (1 - e) + 5 * sin(PI * min(1, b * 6)), an = Math.atan2(52, d * 40);
  g.save(); g.translate(fx, fy); g.rotate(an); g.scale(S, S * d);
  if (k < 1) { al(g, 0.5); g.strokeStyle = GP.c; g.lineWidth = 2; g.beginPath(); for (i = 0; i < 4; i++) { g.moveTo(-50 - i * 3, -10 + i * 7); g.lineTo(-50 - 40 * (1 - k) - 20, -10 + i * 7); } g.stroke(); }
  gfist(g, a); g.restore(); al(g, 1);
} });
X.kind('nupi_shock', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 맞은 자리: 짓눌리는 땅과 튀는 흙, 은하면 접혔다 펴지는 땅과 도는 별
  var R = p.r, q = out(f / 0.5), a = f < 0.5 ? 1 : (1 - f) * 2, i, an, T = [];
  if (p.big) {
    var fold = sin(PI * u01(f / 0.7)) * 18;
    al(g, a * 0.55); g.fillStyle = GP.n; g.beginPath(); g.ellipse(x, y + 4 - fold * 0.4, R * q, R * 0.42 * q, 0, 0, PI * 2); g.fill();
    al(g, a); g.strokeStyle = '#8a6a4a'; g.lineWidth = 6; g.beginPath(); g.ellipse(x, y + 4 - fold, R * q * 0.8, R * 0.34 * q, 0, PI, PI * 2); g.stroke();
    for (i = 0; i < (p.lean ? 14 : 28); i++) { an = i * 2.4 + f * 5; var r = R * q * (0.2 + 0.8 * (i / 28)); al(g, a * (i % 3 ? 0.7 : 1)); g.fillStyle = i % 4 ? GP.y : W; g.fillRect(x + cos(an) * r, y + 4 - fold * 0.4 + sin(an) * r * 0.42, i % 5 ? 2 : 3, i % 5 ? 2 : 3); }
  }
  for (i = 0; i < 12; i++) { an = i / 12 * PI * 2; var r0 = R * 0.3 * q, r1 = R * (0.6 + 0.4 * hs(i, p.sd)) * q; T.push(x + cos(an - 0.12) * r0, y + 2 + sin(an - 0.12) * r0 * 0.45, x + cos(an) * r1, y + 2 + sin(an) * r1 * 0.45, x + cos(an + 0.12) * r0, y + 2 + sin(an + 0.12) * r0 * 0.45); }
  al(g, a * 0.9); tri(g, T, GP.l);
  al(g, a * 0.6); g.fillStyle = '#6a4a2a'; g.beginPath(); g.ellipse(x, y + 4, R * 0.36 * q, R * 0.15 * q, 0, 0, PI * 2); g.fill();
  al(g, 1);
} });
function nupi(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.36, 0.9], w: [0.4, 0.6], k: U.km.nupix, desc: '주먹을 두 번 내리꽂아 둘레 2칸 적에게 모두 270%. 두 칸 밀어내고 6초 동안 느리게 한다. 땅이 한 번 접혔다 펴진다. 약점: 쉰 살부터 세고 서른 살 아래면 약하다.' }
    : { beats: [0.4], w: [1], k: 1 });
  var B = S.beats || [0.3];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'nupi', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy, dirOf(c)]; c.dim(last(B) + 0.6).castPose(GP.y).sfx('swell').light(c.ux, c.uy, 26, GP.y, 0.5, B[0]); if (!c.calm) c.pose('back', B[0] - 0.04, 5); c.fx('nupi_fist', { x: c.ux, y: c.uy, dr: c.o[2], big: big, hit: B[0] / (B[0] + 0.3), dur: B[0] + 0.3 }); },
    beat: function (c, i, L) {
      var o = c.o, gal = big && L;
      if (!L) c.at(0.05, function () { var gap = B[i + 1] - B[i] - 0.05; c.fx('nupi_fist', { x: o[0], y: o[1], dr: -o[2], big: big, hit: gap / (gap + 0.3), dur: gap + 0.3 }); });
      c.fx('nupi_shock', { x: o[0], y: o[1], r: gal ? 60 : 42, big: gal, lean: c.lite, dur: gal ? 1.1 : 0.7 });
      c.boom(gal ? 'thunderBig' : 'slam').shake(L ? (big ? 0.5 : 0.34) : 0.2).stop(L ? 0.06 : 0.03).light(o[0], o[1], 44, GP.l, 0.7, 0.3); if (!c.calm) c.lunge(c.dx, c.dy);
      if (L) c.fx('crack', { x: o[0], y: o[1] + 0.3, r: big ? 36 : 26, n: 8, c: GP.d, dur: 1.8 }); if (gal) c.wash(GP.n, 0.1, 0.8);
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.2, [GP.l, GP.y, '#8a6a4a'], c.lite ? 3 : 6, { spd: 60, up: 50, life: 0.5, grav: 150 }); }, 8);
    } });
}
U.km.nupix = 1.06;
nupi('w_nupi', false); nupi('w_nupi_x', true);

// ───────── 후지토라 · 운석 떨구기 / 중력의 칼 ─────────
//   엔진의 세 박자에 운석 셋이 비스듬히 떨어지고, 땅이 보랏빛 중력에 짓눌린다. 각성은 마지막에 지팡이 칼이 그 땅을 가른다. 중력
var FJ = { k: '#2a1a10', r: '#ff7a2a', y: '#ffd88a', v: '#6a3ab8', p: '#c8a8ff', n: '#140a24' };
X.kind('nelson_meteor', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var tf = 0.2 / p.dur, k = u01(f / tf), b = u01((f - tf) / (1 - tf)), S = p.big ? 2.2 : 1.4, d = p.dr, i, P = [];
  if (k < 1) {
    var mx = x - d * 60 * (1 - k), my = y - 8 - 80 * (1 - k);
    for (i = 0; i <= 6; i++) P.push([mx - d * 9 * i * S * 1.3, my - 15 * i * S * 1.3]);
    three(g, 0.9, FJ.y, FJ.r, function (m) { band(g, P, function (t) { return (13 - 11 * t) * S * m; }); });
    g.save(); g.translate(mx, my); g.scale(S, S); three(g, 1, FJ.k, FJ.r, function (m) { blob(g, 14 * m, p.sd, 0); }); al(g, 1); g.fillStyle = '#5a3a24'; g.fillRect(-6, -4, 5, 4); g.fillRect(3, 3, 4, 3); g.restore();
  } else {
    var q = out(b * 2.2), a = 1 - b;
    al(g, a * 0.5); g.fillStyle = FJ.n; g.beginPath(); g.ellipse(x, y + 4, 20 * S, 8 * S, 0, 0, PI * 2); g.fill();
    al(g, a * (1 - q)); g.fillStyle = FJ.y; g.beginPath(); g.ellipse(x, y, 30 * S * q, 20 * S * q, 0, 0, PI * 2); g.fill();
    g.save(); g.translate(x, y + 2); g.scale(S * (1 + b * 0.2) * 0.8, S * 0.4); al(g, a * 0.8); g.fillStyle = FJ.k; blob(g, 12, p.sd, 3); g.fill(); g.strokeStyle = FJ.r; g.lineWidth = 2; g.stroke(); g.restore();
  }
  al(g, 1);
} });
X.kind('nelson_press', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 옅은 보랏빛 중력: 테가 가운데로 빨려 들고 땅이 눌린다 (1초 안에 걷는다)
  var R = p.r, a = X.env(f, 0.08, 0.3) * 0.55, i, k;
  al(g, a * 0.5); g.fillStyle = FJ.v; g.beginPath(); g.ellipse(x, y + 4, R, R * 0.42, 0, 0, PI * 2); g.fill();
  g.strokeStyle = FJ.p; g.lineWidth = 2;
  for (i = 0; i < 3; i++) { k = 1 - ((f * 2.4 + i / 3) % 1); al(g, a * (1 - k * 0.6)); g.beginPath(); g.ellipse(x, y + 4, R * k, R * 0.42 * k, 0, 0, PI * 2); g.stroke(); }
  al(g, a); g.beginPath(); for (i = 0; i < 8; i++) { var an = i / 8 * PI * 2, r = R * (1 - ((f * 2 + i * 0.13) % 1) * 0.7); g.moveTo(x + cos(an) * r, y + 4 + sin(an) * r * 0.42); g.lineTo(x + cos(an) * (r - 10), y + 4 + sin(an) * (r - 10) * 0.42); } g.stroke();
  al(g, 1);
} });
X.kind('nelson_cut', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 지팡이 칼의 한 줄: 가늘고 길게, 보랏빛 테
  var k = out(f / 0.2), a = f < 0.35 ? 1 : (1 - f) / 0.65;
  frame(g, x, y - 10, p.a, function () { three(g, a, W, FJ.v, function (m) { U.lens(g, -110 * k, 110 * k, 5 * m); }); al(g, a * 0.6); g.fillStyle = FJ.n; g.beginPath(); g.ellipse(0, 0, 100 * k, 1.4, 0, 0, PI * 2); g.fill(); });
  al(g, 1);
} });
function nelson(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  var B = S.beats || [0, 0.25, 0.5];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'nelson', own: 1,
    cast: function (c) { con(c); c.d = dirOf(c); c.dim(last(B) + 0.9).castPose(FJ.p).sfx('fallWhistle').light(c.cx, c.cy, 40, FJ.v, 0.5, last(B) + 0.3); c.fx('nelson_press', { x: c.cx, y: c.cy, r: big ? 46 : 38, dur: last(B) + 0.45 }); },
    beat: function (c, i, L) {
      var ox = (i - 1) * 14, oy = i % 2 ? -5 : 4;
      c.fx('nelson_meteor', { x: c.cx + ox / 16, y: c.cy + oy / 16, dr: i % 2 ? -c.d : c.d, big: big && L, lean: c.lite, dur: 0.75 });
      c.at(0.19, function () { c.boom('meteorHit').shake(L ? (big ? 0.42 : 0.3) : 0.18).light(c.cx, c.cy, 40, FJ.r, 0.6, 0.25); c.hits(function (tx, ty) { c.burst(tx, ty - 0.2, [FJ.r, FJ.y, FJ.k], c.lite ? 3 : 5, { spd: 60, up: 50, life: 0.5, grav: 160 }); }, 8); });
      if (L) { c.fx('crack', { x: c.cx, y: c.cy + 0.3, r: big ? 34 : 26, n: 8, c: FJ.v, dur: 1.8 }); if (big) c.at(0.3, function () { c.fx('nelson_cut', { x: c.cx, y: c.cy, a: -0.3 * c.d, dur: 0.6 }); c.sfx('slash').stop(0.05).wash(FJ.n, 0.1, 0.6); }); }
    } });
}
nelson('w_nelson', false); nelson('w_nelson_x', true);

// ───────── 검은 수염 · 연기 나는 수염 / 앤 여왕의 복수 ─────────
//   수염의 불씨에서 검은 연기가 번지고 그 속에서 붉은 눈이 뜬다. 이어 권총이 불을 뿜는다. 각성은 연기 속에서 유령선이 옆구리로 포를 쏜다. 연기
var BB = { k: '#16161c', g: '#4a4a56', l: '#9a9aa8', e: '#ff3a2a', f: '#ffb03a', y: '#fff0b0' };
var SHIP = [[-66, -26], [-52, -26], [-50, -14], [40, -14], [60, -18], [86, -24], [62, -12], [50, 8], [-56, 8], [-64, -6]];
X.kind('blackbeard_smoke', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var R = p.r, q = out(f / 0.35), a = f < 0.55 ? 1 : (1 - f) / 0.45, i, an, r, n = p.lean ? 6 : 10, dr = V.calmN ? 0 : time * 0.6;
  for (i = 0; i < n; i++) { an = i / n * PI * 2 + dr; r = R * q * (0.55 + 0.3 * hs(i, p.sd)); g.save(); g.translate(x + cos(an) * r, y - 6 + sin(an) * r * 0.45 - 6 * q); g.scale(1, 0.75); three(g, a * (p.soft ? 0.3 : 0.5), BB.k, BB.g, function (m) { blob(g, (12 + 8 * hs(i + 3, p.sd)) * q * m, p.sd + i, i); }); g.restore(); }
  if (f > 0.15 && f < 0.8) { al(g, a * u01((f - 0.15) / 0.1)); g.fillStyle = BB.e; for (i = 0; i < 4; i++) { an = i / 4 * PI * 2 + 0.4 + dr; r = R * 0.65 * q; var ex = x + cos(an) * r, ey = y - 12 + sin(an) * r * 0.45; g.fillRect(ex - 4, ey, 3, 1.6); g.fillRect(ex + 1, ey, 3, 1.6); } }
  al(g, a); g.fillStyle = BB.f; for (i = 0; i < 6; i++) g.fillRect(x - 6 + hs(i, 3) * 12, y - 20 + hs(i + 4, 3) * 8 - ((f * 3 + i / 6) % 1) * 14, 2, 2);
  al(g, 1);
} });
X.kind('blackbeard_ship', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 유령선: 높은 고물 · 뱃머리의 긴 활대 · 찢긴 돛 셋 (밝은 테) · 포문 여섯이 차례로 번쩍인다 (p.fire 부터)
  var up = out(f / 0.3), a = (f < 0.75 ? 1 : (1 - f) / 0.25) * up, d = p.dr, i, j, rk = V.calmN ? 0 : sin(time * 3) * 0.03, M = [[-30, 70], [4, 86], [34, 66]];
  g.save(); g.translate(x - d * 18, y + 4 + (1 - up) * 16); g.scale(d * 0.66, 0.66); g.rotate(rk);
  g.strokeStyle = BB.k; g.lineWidth = 3; g.beginPath(); M.forEach(function (m) { g.moveTo(m[0], -14); g.lineTo(m[0], -14 - m[1]); }); g.moveTo(86, -24); g.lineTo(4, -14 - 86); al(g, a); g.stroke();
  M.forEach(function (m, n) { var t0 = -14 - m[1] * 0.92, b0 = -14 - m[1] * 0.3, w = 17, P = [[m[0] - w, t0], [m[0] + w, t0], [m[0] + w + 2, b0]]; for (j = 0; j < 4; j++) P.push([m[0] + w - (j + 0.5) * w / 2, b0 - (j % 2 ? 9 + 5 * hs(j + n, 3) : 0)]); P.push([m[0] - w - 2, b0]);
    pl(g, P); al(g, a * 0.9); g.fillStyle = '#2a2a34'; g.fill(); al(g, a); g.strokeStyle = BB.y; g.lineWidth = 1.8; g.stroke(); });
  pl(g, [[80, -22], [10, -92], [10, -24]]); al(g, a * 0.9); g.fillStyle = '#2a2a34'; g.fill(); al(g, a); g.stroke();
  three(g, a, BB.k, '#e8dcc0', function (m) { pl(g, SHIP, m, 0, -8); });
  al(g, a); g.strokeStyle = '#e8dcc0'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(-54, -2); g.lineTo(50, -2); g.stroke();
  for (i = 0; i < 6; i++) { var px = -40 + i * 16, q = p.fire != null ? u01((f - p.fire - i * 0.045) / 0.12) : 0; g.fillStyle = q > 0 && q < 1 ? BB.y : BB.f; g.fillRect(px - 2.5, -9, 5, 4);
    if (q > 0 && q < 1) { al(g, a * (1 - q)); tri(g, [px - 4, -7, px, -7 + 26 * out(q), px + 4, -7, px - 7, -5, px + 7, -5, px, 14 * out(q)], BB.f); al(g, a * (1 - q) * 0.6); g.fillStyle = BB.l; g.beginPath(); g.arc(px, 4 + 14 * q, 5 + 8 * q, 0, PI * 2); g.fill(); al(g, a); } }
  g.restore(); al(g, 1);
} });
X.kind('blackbeard_shot', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 총구의 불꽃과 날아가는 탄
  var t = U.follow(V, p), a = 1 - f, k = out(f / 0.25), dx = t[0] - x, dy = t[1] - 4 - (y - 10);
  al(g, a); g.strokeStyle = BB.y; g.lineWidth = 2; g.beginPath(); g.moveTo(x + dx * k * 0.6, y - 10 + dy * k * 0.6); g.lineTo(x + dx * k, y - 10 + dy * k); g.stroke();
  frame(g, x, y - 10, Math.atan2(dy, dx), function () { var s = 1 - f; fp(g, [0, -5 * s, 18 * s, 0, 0, 5 * s, 6 * s, 0], BB.f); fp(g, [0, -2 * s, 10 * s, 0, 0, 2 * s], BB.y); al(g, a); g.fillStyle = BB.k; g.fillRect(-14, -2, 14, 4); g.fillRect(-16, -1, 5, 8); });
  al(g, 1);
} });
function blackbeard(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  var B = S.beats || [0.1, 0.55];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'blackbeard', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy, dirOf(c)]; c.dim(last(B) + 0.6).castPose(BB.f).sfx('fire').light(c.ux, c.uy, 24, BB.f, 0.5, B[0]); },
    beat: function (c, i, L) {
      var o = c.o, k = 0;
      if (!L) { c.fx('blackbeard_smoke', { x: o[0], y: o[1], r: big ? 44 : 38, lean: c.lite, soft: big, dur: 1.1 }); if (big) c.fx('blackbeard_ship', { x: o[0], y: o[1], dr: o[2], fire: (B[1] - B[0]) / 1.4, dur: 1.4 }); c.sfx('dark').shake(0.1); c.hits(function (tx, ty) { c.burst(tx, ty - 0.4, [BB.g, BB.k, BB.e], c.lite ? 2 : 4, { spd: 30, up: 20, life: 0.5 }); }, 8); return; }
      c.boom(big ? 'boom' : 'arrow').shake(big ? 0.34 : 0.2).stop(0.03);
      c.hits(function (tx, ty, n, w) { if (k++ < (c.lite ? 3 : 6)) c.fx('blackbeard_shot', { x: big ? o[0] + ((n % 6) * 16 - 40) * 0.66 / 16 * o[2] - o[2] * 18 / 16 : o[0], y: big ? o[1] - 0.05 : o[1], tid: w && w.id, lx: tx, ly: ty, dur: 0.35, d: (n % 6) * 0.045 }); c.burst(tx, ty - 0.3, [BB.f, BB.y, BB.k], c.lite ? 3 : 5, { spd: 70, up: 20, life: 0.35 }); }, 8);
    } });
}
blackbeard('w_blackbeard', false); blackbeard('w_blackbeard_x', true);

// ───────── 토도 아오이 · 부기우기 / 흑섬 ─────────
//   크게 마주치는 두 손바닥, 자리를 바꾸는 두 줄기, 그리고 주먹. 각성의 마지막은 검은 불꽃이 붉은 테를 두르고 튄다. 손뼉
var TD = { s: '#e8b890', d: '#5a3a24', v: '#9a6aff', p: '#f0e8ff', k: '#08080c', r: '#ff2a3a' };
var HAND = [[-10, 6], [-11, -14], [-11, -27], [-8.6, -29], [-6.4, -27], [-6.2, -31], [-3.8, -33], [-1.4, -31], [-1, -32], [1.4, -34], [3.8, -32], [4, -29], [6.4, -30], [8.6, -28], [9, -14], [15, -21], [18, -19], [11, -2], [10, 6]];
X.kind('todo_clap', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var h = p.hit, k = u01(f / h), e = k * k * k, b = u01((f - h) / (1 - h)), a = b < 0.4 ? 1 : (1 - b) / 0.6, S = p.big ? 1.15 : 1, i, T = [];
  for (i = -1; i < 2; i += 2) { g.save(); g.translate(x + i * (8 + 40 * (1 - e)) * S, y - 18); g.scale(-i * S, S); g.rotate(-0.25 * (1 - e)); three(g, a, TD.s, TD.d, function (m) { pl(g, HAND, m, 0, -14); }); al(g, a); g.strokeStyle = TD.d; g.lineWidth = 1.2; g.beginPath(); for (var j = 0; j < 3; j++) { g.moveTo(-6.3 + j * 4.9, -26); g.lineTo(-6.3 + j * 4.9, -14); } g.stroke(); g.restore(); }
  if (b > 0 && b < 0.6) { var q = out(b / 0.6); for (i = 0; i < 12; i++) { var an = i / 12 * PI * 2, r0 = 10 * q, r1 = (34 + 16 * (i % 2)) * q * S * 0.7; T.push(x + cos(an - 0.13) * r0, y - 34 + sin(an - 0.13) * r0, x + cos(an) * r1, y - 34 + sin(an) * r1, x + cos(an + 0.13) * r0, y - 34 + sin(an + 0.13) * r0); } al(g, 1 - b / 0.6); tri(g, T, TD.p); g.strokeStyle = TD.v; g.lineWidth = 3; g.beginPath(); g.ellipse(x, y - 34, 52 * q, 30 * q, 0, 0, PI * 2); g.stroke(); }
  al(g, 1);
} });
X.kind('todo_swap', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 자리를 맞바꾸는 두 줄기 (쓴 이 ↔ 과녁)
  var t = U.follow(V, p), a = 1 - f, k = out(f / 0.4), i, j, P;
  for (i = 0; i < 2; i++) { P = []; for (j = 0; j <= 10; j++) { var q = j / 10 * k, s = i ? 1 - q : q; P.push([x + (t[0] - x) * s, y - 10 + (t[1] - y) * s - sin(PI * s) * (i ? -18 : 28)]); } three(g, a, TD.p, TD.v, function (m) { band(g, P, function (u) { return (1 + 4 * u) * m; }); }); }
  al(g, 1);
} });
X.kind('todo_flash', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 흑섬: 검은 번개 조각이 붉은 테를 두르고 사방으로 튄다 · 보통은 주먹 자국의 흰 별
  var t = U.follow(V, p), q = out(f / 0.3), a = f < 0.4 ? 1 : (1 - f) / 0.6, n = p.lean ? 6 : 10, i, j, T = [], R = p.big ? 64 : 36, fl = V.calmN ? 0 : Math.floor(time * 18);
  g.save(); g.translate(t[0], t[1] - 8);
  for (i = 0; i < n; i++) { var an = i / n * PI * 2 + hs(i, p.sd), r = R * q * (0.6 + 0.5 * hs(i + fl, p.sd)); T.push(cos(an - 0.16) * 8, sin(an - 0.16) * 8, cos(an) * r, sin(an) * r * 0.8, cos(an + 0.16) * 8, sin(an + 0.16) * 8); }
  if (p.big) {
    al(g, a * 0.22); g.fillStyle = TD.r; g.beginPath(); g.arc(0, 0, R * 0.45 * q, 0, PI * 2); g.fill();
    g.save(); g.scale(1.25, 1.25); al(g, a); tri(g, T, TD.r); g.restore(); tri(g, T, TD.k);
    g.strokeStyle = TD.k; g.lineWidth = 3; g.beginPath(); for (i = 0; i < 4; i++) { var b0 = i * 1.6 + fl; g.moveTo(0, 0); for (j = 1; j < 5; j++) g.lineTo(cos(b0 + (hs(j + i * 4, fl) - 0.5) * 0.5) * j * R * 0.28 * q, sin(b0 + (hs(j, i + fl) - 0.5) * 0.5) * j * R * 0.22 * q); } g.stroke();
    al(g, a * 0.9); g.strokeStyle = TD.r; g.lineWidth = 1.2; g.stroke();
  } else { al(g, a); tri(g, T, TD.p); g.strokeStyle = TD.v; g.lineWidth = 2.5; g.beginPath(); g.arc(0, 0, R * 0.6 * q, 0, PI * 2); g.stroke(); }
  g.restore(); al(g, 1);
} });
function todo(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.3, 0.58, 0.95], w: [0.25, 0.25, 0.5], k: U.km.todox, desc: '손뼉을 두 번 쳐 자리를 바꾸고 검은 불꽃의 주먹을 꽂아 둘레 2칸 적에게 모두 300%. 두 칸 밀어내고 6초 동안 느리게 한다. 약점: 둘레 3칸에 아군이 셋 이상이면 세고 아무도 없으면 약하다.' }
    : { beats: [0.34, 0.66], w: [0.45, 0.55], k: U.km.todo, desc: '손뼉을 쳐 자리를 바꾸고 주먹을 꽂아 어리둥절한 둘레 2칸 적에게 모두 230%. 한 칸 밀어낸다. 약점: 둘레 3칸에 아군이 셋 이상이면 세고 아무도 없으면 약하다.' });
  var B = S.beats || [0.3];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'todo', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy]; c.dim(last(B) + 0.6).castPose(TD.v).sfx('swell').light(c.ux, c.uy, 26, TD.v, 0.5, B[0]); c.fx('todo_clap', { x: c.ux, y: c.uy, big: big, hit: B[0] / (B[0] + 0.4), dur: B[0] + 0.4 }); },
    beat: function (c, i, L) {
      var o = c.o, id = c.ids && c.ids[i % (c.ids.length || 1)], p = id != null ? c.pos(id) : null, tx = p ? p[0] : c.cx, ty = p ? p[1] : c.cy;
      if (!L) {
        c.boom('slam').shake(0.16).light(o[0], o[1] - 2, 30, TD.p, 0.6, 0.2);
        c.fx('todo_swap', { x: o[0], y: o[1], tid: id, lx: tx, ly: ty, dur: 0.45 });
        if (B[i + 1] - B[i] > 0.3) c.at(0.04, function () { var gap = B[i + 1] - B[i] - 0.04; c.fx('todo_clap', { x: c.ux, y: c.uy, big: big, hit: gap / (gap + 0.4), dur: gap + 0.4 }); });
      } else { c.fx('todo_flash', { x: o[0], y: o[1], tid: id, lx: tx, ly: ty, big: big, lean: c.lite, dur: big ? 0.8 : 0.55 }); c.boom(big ? 'thunderBig' : 'punch').shake(big ? 0.45 : 0.3).stop(big ? 0.08 : 0.04).light(tx, ty, 44, big ? TD.r : TD.p, 0.8, 0.3); if (!c.calm) c.lunge(c.dx, c.dy); if (big) c.wash(TD.k, 0.12, 0.5); }
      c.hits(function (tx2, ty2) { c.burst(tx2, ty2 - 0.3, big && L ? [TD.k, TD.r, TD.p] : [TD.v, TD.p, TD.s], c.lite ? 3 : 5, { spd: 70, up: 30, life: 0.4 }); }, 8);
    } });
}
U.km.todo = 1.06; U.km.todox = 1.1;
todo('w_todo', false); todo('w_todo_x', true);

// ───────── 알폰스 엘릭 · 갑옷 주먹 / 피로 쓴 연성진 ─────────
//   땅에 그려지는 연성진과 푸른 연성 번개, 그리고 땅에서 솟구치는 돌주먹 기둥. 각성은 붉은 진과 더 큰 돌주먹. 연성
var AL = { s: '#9aa4b8', k: '#3a3a44', r: '#8a7a64', R: '#4a3a2c', u: '#d8c8a8', b: '#7ad8ff', p: '#eaf8ff', e: '#ff3a3a' };
var SFIST = [[-11, 0], [-11, -30], [-18, -36], [-19, -50], [-17, -55], [-13, -54], [-10, -58], [-5, -57], [-2, -60], [3, -59], [6, -61], [11, -59], [14, -56], [18, -55], [19, -50], [18, -36], [11, -30], [11, 0]];
X.kind('alphonse_circle', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 연성진: 두 겹 원 · 두 세모 · 작은 원 넷 (그려지며 나타난다)
  var R = p.r, k = out(f / 0.25), a = X.env(f, 0.02, 0.3), c1 = p.red ? AL.e : AL.b, i, an, fl = V.calmN ? 0 : Math.floor(time * 16);
  g.save(); g.translate(x, y + 4); g.scale(1, 0.42);
  al(g, a * 0.25); g.fillStyle = c1; g.beginPath(); g.arc(0, 0, R, 0, PI * 2); g.fill();
  al(g, a); g.strokeStyle = c1; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, R, -PI / 2, -PI / 2 + PI * 2 * k); g.moveTo(R * 0.82, 0); g.arc(0, 0, R * 0.82, 0, PI * 2 * k);
  for (i = 0; i < 6; i++) { an = -PI / 2 + i * PI / 3; var n2 = an + PI * 2 / 3; if (i / 6 < k) { g.moveTo(cos(an) * R * 0.82, sin(an) * R * 0.82); g.lineTo(cos(n2) * R * 0.82, sin(n2) * R * 0.82); } }
  for (i = 0; i < 4; i++) { an = i * PI / 2 + PI / 4; g.moveTo(cos(an) * R * 0.91 + 6, sin(an) * R * 0.91); g.arc(cos(an) * R * 0.91, sin(an) * R * 0.91, 6 * k, 0, PI * 2); }
  g.stroke(); g.restore();
  if (!V.calmN && f < 0.8) { g.strokeStyle = p.red ? AL.e : AL.p; g.lineWidth = 1.6; al(g, a); g.beginPath(); for (i = 0; i < 4; i++) { an = hs(i + fl, p.sd) * PI * 2; var r = R * (0.3 + 0.6 * hs(i * 3 + fl, p.sd)); g.moveTo(x + cos(an) * r, y + 4 + sin(an) * r * 0.42); for (var j = 1; j < 4; j++) g.lineTo(x + cos(an) * r + (hs(j + i + fl, 5) - 0.5) * 14, y + 4 + sin(an) * r * 0.42 - j * 7); } g.stroke(); }
  al(g, 1);
} });
X.kind('alphonse_fist', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 땅에서 솟는 돌주먹 기둥: 아래팔 기둥 위에 손가락 마디가 위로 선 주먹
  var S = p.s, up = out(f / 0.16), a = f < 0.6 ? 1 : (1 - f) / 0.4, i, T = [];
  g.save(); g.beginPath(); g.rect(x - 40 * S, y + 4 - 140 * S, 80 * S, 140 * S); g.clip(); g.translate(x, y + 4 + (1 - up) * 62 * S); g.scale(S, S);
  three(g, a, AL.r, AL.R, function (m) { pl(g, SFIST, m, 0, -30); });
  al(g, a); g.strokeStyle = AL.R; g.lineWidth = 1.8; g.beginPath(); for (i = 0; i < 3; i++) { g.moveTo(-9.5 + i * 8, -57); g.lineTo(-9.5 + i * 8, -47); } g.moveTo(-6, -20); g.lineTo(2, -12); g.lineTo(-2, -4); g.stroke();
  three(g, a, AL.r, AL.R, function (m) { g.beginPath(); g.ellipse(-2, -42, 13 * m, 4.5 * m, -0.1, 0, PI * 2); });
  al(g, a); g.fillStyle = AL.u; g.fillRect(-15, -53, 6, 2); g.fillRect(-1, -58, 7, 2); g.fillRect(-10, -44, 12, 1.6);
  g.restore();
  for (i = 0; i < 8; i++) { var an = i / 8 * PI * 2, r = (14 + 22 * out(f / 0.4)) * S; T.push(x + cos(an) * r - 4, y + 6 + sin(an) * r * 0.4, x + cos(an) * r, y + 6 + sin(an) * r * 0.4 - 10 * S * (1 - f), x + cos(an) * r + 4, y + 6 + sin(an) * r * 0.4); }
  al(g, a); tri(g, T, AL.r); al(g, 1);
} });
function alphonse(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.38, 0.62, 1.0], w: [0.26, 0.26, 0.48], k: U.km.alphonsex, desc: '피로 쓴 진에서 돌주먹을 세 번 솟구쳐 둘레 2칸 적에게 모두 310%, 두 칸 밀어낸다. 6초 동안 나를 노리게 하고 내 방어가 10초 동안 30% 오른다. 약점: 체력이 90% 이상이면 세고 절반 아래면 약하다.' }
    : { beats: [0.4, 0.75], w: [0.45, 0.55], k: U.km.alphonse, desc: '연성진을 그리고 들이받은 뒤 땅에서 돌주먹을 솟구쳐 둘레 2칸 적에게 모두 240%, 한 칸 밀어낸다. 5초 동안 나를 노리게 한다. 약점: 체력이 90% 이상이면 세고 절반 아래면 약하다.' });
  var B = S.beats || [0.3];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'alphonse', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy]; c.dim(last(B) + 0.6).castPose(big ? AL.e : AL.b).sfx('chant').light(c.ux, c.uy, 30, big ? AL.e : AL.b, 0.5, B[0]); c.fx('alphonse_circle', { x: c.ux, y: c.uy, r: big ? 46 : 40, red: big, dur: last(B) + 0.5 }); },
    beat: function (c, i, L) {
      var o = c.o, q = [0, 0, 0], k = 0;
      c.hits(function (tx, ty) { q[0] += tx; q[1] += ty; q[2]++; c.burst(tx, ty - 0.2, [AL.r, AL.u, big ? AL.e : AL.b], c.lite ? 3 : 5, { spd: 50, up: 60, life: 0.5, grav: 160 }); }, 8);
      q = q[2] ? [q[0] / q[2], q[1] / q[2]] : [c.cx, c.cy];
      if (!L) { if (!c.calm) c.lunge(c.dx, c.dy); c.hits(function (tx, ty) { if (k++ < (c.lite ? 1 : 2)) c.fx('alphonse_fist', { x: tx, y: ty, s: 0.55, dur: 0.6 }); }, 8); c.boom('slam').shake(0.18); }
      else { c.fx('alphonse_fist', { x: q[0], y: q[1], s: big ? 1.3 : 1, dur: big ? 1 : 0.85 }); c.boom('quakeHit').shake(big ? 0.45 : 0.3).stop(big ? 0.06 : 0.04).light(q[0], q[1], 46, big ? AL.e : AL.p, 0.7, 0.3); c.fx('crack', { x: q[0], y: q[1] + 0.3, r: big ? 32 : 24, n: 7, c: AL.R, dur: 1.8 }); }
    } });
}
U.km.alphonse = 1.06; U.km.alphonsex = 1.08;
alphonse('w_alphonse', false); alphonse('w_alphonse_x', true);

// ───────── 조자룡 · 장판파 단기 / 일신시담 ─────────
//   은빛 창끝이 맨 앞에서 붉은 술을 날리며 줄을 뚫고, 뒤로 물결이 두 줄로 갈라진다. 각성은 아기를 품은 사람이 흰 말을 타고 적진을 꿰뚫고 지나간다. 창
var ZY = { k: '#3a4a5a', s: '#d8e0ea', p: '#ffffff', b: '#7ab8ff', r: '#d8323a', g: '#ffd24a' };
var SPEAR = [[0, -3], [10, -9], [34, -7], [52, 0], [34, 7], [10, 9], [0, 3]];
function spearhead(g, a, s) {      // 앞이 +x · 원점은 창날 뿌리
  al(g, a); g.fillStyle = '#6a4a2a'; g.fillRect(-60, -2, 60, 4); g.fillStyle = ZY.g; g.fillRect(-6, -4, 5, 8);
  tri(g, [-4, 0, -22, -10 - s, -16, 0, -4, 0, -24, 9 + s, -16, 0, -6, 0, -28, 2 - s, -18, 0], ZY.r);
  three(g, a, ZY.k, ZY.s, function (m) { pl(g, SPEAR, m, 26, 0); });
  al(g, a); g.fillStyle = ZY.p; g.fillRect(12, -1, 36, 1.6);
}
X.kind('zhaoyun_charge', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 창끝이 맨 앞, 그 뒤로 갈라져 흐르는 두 줄 물결
  var L = p.len, k = out(u01(f / p.t1)), hx = -10 + L * 0.75 * k, a = f < 0.75 ? 1 : (1 - f) / 0.25, S = 0.95, sw = V.calmN ? 0 : sin(time * 30) * 3, i, s;
  frame(g, x, y - 8, p.a, function () {
    for (s = -1; s < 2; s += 2) { var P = []; for (i = 0; i <= 8; i++) { var q = i / 8, bx = hx + 40 * S - q * min(hx + 30, 120); P.push([bx, s * (3 + q * 26 * S) + sin(q * 8 - time * 18) * 2 * q]); } three(g, a * 0.8, ZY.p, ZY.b, function (m) { band(g, P, function (u) { return (3.2 - 2.6 * u) * m; }); }); }
    al(g, a * 0.7); g.strokeStyle = ZY.p; g.lineWidth = 1.4; g.beginPath(); for (i = 0; i < 4; i++) { var yy = (i - 1.5) * 4; g.moveTo(hx - 64 - i * 6, yy); g.lineTo(hx - 110 - i * 6, yy); } g.stroke();
    g.translate(hx, 0); g.scale(S, S); spearhead(g, a, sw);
  });
  al(g, 1);
} });
// 흰 말을 탄 사람이 품에 아기를 안고 적진을 꿰뚫고 지나간다 (옆모습 · 앞이 +x)
var HORSE = [[-24, -22], [-10, -26], [10, -26], [20, -25], [26, -31], [31, -41], [37, -45], [43, -43], [45, -38], [39, -35], [33, -27], [29, -18], [18, -14], [-14, -14], [-24, -16], [-28, -20]];
X.kind('zhaoyun_rider', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var k = f, d = p.dr, px = x + (p.tx - x) * k, py = y + (p.ty - y) * k, a = f < 0.85 ? min(1, f / 0.08) : (1 - f) / 0.15, gp = V.calmN ? 0 : time * 22, i, S = 1.15;
  g.save(); g.translate(px, py + 6); g.scale(d * S, S);
  al(g, a * 0.35); g.fillStyle = ZY.p; g.fillRect(-70, -30, 40, 2); g.fillRect(-80, -20, 46, 2); g.fillRect(-64, -40, 30, 2);
  g.strokeStyle = '#8a94a8'; g.lineCap = 'round';
  [[-18, -16, 0], [-12, -16, 1.6], [14, -16, 3.1], [20, -16, 4.7]].forEach(function (L2) { var sw = sin(gp + L2[2]) * 0.7, kx = L2[0] + sin(sw) * 8, ky = L2[1] + 8, fx2 = kx + sin(sw + 0.6) * 8, fy2 = ky + 8; al(g, a); g.lineWidth = 5.5; g.beginPath(); g.moveTo(L2[0], L2[1]); g.lineTo(kx, ky); g.lineTo(fx2, fy2); g.stroke(); g.lineWidth = 3.4; g.strokeStyle = '#f4f4f0'; g.stroke(); g.strokeStyle = '#8a94a8'; });
  g.lineCap = 'butt';
  var T = []; for (i = 0; i < 5; i++) T.push(-26, -20, -40 - i * 2, -14 + i * 4 + sin(gp + i) * 2, -28, -16 + i * 0.5); al(g, a); tri(g, T, '#e8e8e4');
  three(g, a, '#f8f8f4', '#8a94a8', function (m) { pl(g, HORSE, m, 8, -24); });
  al(g, a); tri(g, [22, -27, 28, -38, 30, -30, 26, -33, 32, -43, 34, -35], '#c8ccd8'); g.fillStyle = ZY.k; g.fillRect(38, -42, 2.4, 2.4);
  var cp = []; for (i = 0; i <= 6; i++) cp.push([-2 - i * 7, -44 + i * 2.6 + sin(gp * 0.6 + i) * 2]); three(g, a, ZY.r, '#7a1418', function (m) { band(g, cp, function (u) { return (3 + 3 * u) * m; }); });
  three(g, a, ZY.s, ZY.k, function (m) { pl(g, [[-6, -26], [-6, -44], [-2, -48], [8, -48], [10, -42], [8, -26]], m, 2, -36); });
  al(g, a); g.fillStyle = ZY.s; g.beginPath(); g.arc(3, -53, 5, 0, PI * 2); g.fill(); g.strokeStyle = ZY.k; g.lineWidth = 1.2; g.stroke(); tri(g, [1, -57, -8, -64, 3, -59], ZY.r);
  g.fillStyle = '#f0e0c8'; g.beginPath(); g.ellipse(9, -38, 5, 4, 0.3, 0, PI * 2); g.fill(); g.strokeStyle = '#a89878'; g.stroke(); g.fillStyle = '#e8b890'; g.beginPath(); g.arc(11, -40, 2, 0, PI * 2); g.fill();
  g.fillStyle = '#6a4a2a'; g.fillRect(4, -36, 48, 2.4); tri(g, [52, -38, 64, -34.8, 52, -31.6], ZY.s);
  g.restore(); al(g, 1);
} });
function zhaoyun(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.28, 0.48, 0.85], w: [0.25, 0.25, 0.5], k: U.km.zhaoyunx, desc: '창끝으로 뚫고, 아기를 품에 안은 채 흰 말로 직선 8칸을 꿰뚫고 지나가 모두 280%, 내 방어 +60% (12초). 둘레 3칸 적은 나를 노린다. 약점: 적에게 둘러싸이면 세고, 아군이 넉넉하면 약하다.' }
    : { beats: [0.3, 0.55], w: [0.45, 0.55], k: U.km.zhaoyun, desc: '직선 6칸을 홀로 두 번 뚫고 달려 길 위의 적에게 모두 220%, 내 방어 +40% (10초). 둘레 2칸 적은 나를 노린다. 약점: 적에게 둘러싸이면 세고, 아군이 넉넉하면 약하다.' });
  var B = S.beats || [0.3], len = (S.len || 6) * 16;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'zhaoyun', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy, c.ang]; c.dim(last(B) + 0.6).castPose(ZY.s).sfx('charge').light(c.ux, c.uy, 26, ZY.p, 0.5, B[0]); if (!c.calm) c.pose('back', B[0] - 0.04, 5); },
    beat: function (c, i, L) {
      var o = c.o;
      var ride = big && i === 1, ex = o[0] + Math.cos(o[2]) * (len / 16 + 2), ey = o[1] + Math.sin(o[2]) * (len / 16 + 2);
      if (ride) { c.fx('zhaoyun_rider', { x: o[0] - Math.cos(o[2]) * 1.5, y: o[1] - Math.sin(o[2]) * 1.5, tx: ex * 16 + 8, ty: ey * 16 + 4, dr: Math.cos(o[2]) < 0 ? -1 : 1, dur: 0.75 }); c.sfx('charge'); }
      else if (!(big && L)) c.fx('zhaoyun_charge', { x: o[0], y: o[1], a: o[2] + (i % 2 ? 0.06 : -0.06), len: len, big: false, t1: 0.5, dur: 0.5 });
      if (!c.calm) c.lunge(c.dx, c.dy).ghost(-c.dx * 0.4, -c.dy * 0.4, ZY.s, 0.3, 0.4);
      c.sfx(L ? 'sword' : 'swoosh').shake(L ? (big ? 0.36 : 0.24) : 0.12).light(c.cx, c.cy, 40, ZY.p, 0.6, 0.2);
      if (L && big) { c.boom('slash').stop(0.05).wash('#2a3a5a', 0.08, 0.5); }
      c.hits(function (tx, ty) { c.spray(tx, ty - 0.3, [ZY.p, ZY.s, ZY.r], c.lite ? 3 : 6, o[2], 0.6, { spd: 110, up: 15, life: 0.4, size: 2 }); }, 8);
    } });
}
U.km.zhaoyun = 1.06; U.km.zhaoyunx = 1.06;
zhaoyun('w_zhaoyun', false); zhaoyun('w_zhaoyun_x', true);

// ───────── 장비 · 장판교의 호령 / 만인을 막는 호령 ─────────
//   노을을 등지고 다리 위에 말을 세운 사람이 장팔사모를 뻗은 채 고개를 젖혀 고함친다. 물결이 앞으로 부채꼴로 밀려가 다리의 앞쪽이 끊어져 무너지고 땅이 갈라지며 적이 굳는다. 엔진이 한순간에 거는 기술이라 그 순간에 맞춘다. 소리
var ZF = { k: '#1a1210', r: '#ffcf6a', m: '#6a3a1a', w: '#fff4d8', e: '#a81a1a', s: '#d89a68', b: '#8a5a2a', B: '#4a2e14' };
// 다리 위에 말을 세우고 장팔사모를 앞으로 뻗은 채 고개를 젖혀 고함치는 옆모습 (앞이 +x · 말발굽이 원점). 뒤로 노을, 붉은 눈빛 하나
X.kind('zhangfei_rider', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = f < 0.75 ? min(1, f / 0.1) : (1 - f) / 0.25, d = p.dr, S = p.big ? 0.82 : 0.72, sh = V.calmN ? 0 : sin(time * 50) * 0.8 * (1 - f), lean = out(u01(f / 0.2)) * 0.25, i;
  al(g, a * 0.55); g.fillStyle = '#ff8a3a'; g.beginPath(); g.arc(x - d * 8, y - 14, 46 * S, PI, PI * 2); g.fill(); al(g, a * 0.4); g.fillStyle = '#ffd06a'; g.beginPath(); g.arc(x - d * 8, y - 14, 30 * S, PI, PI * 2); g.fill();
  g.save(); g.translate(x + sh, y + 8); g.scale(d * S, S); g.lineCap = 'round'; g.lineJoin = 'round';
  [[-18, -16, 0.3], [-12, -16, -0.2], [14, -16, 0.35], [20, -16, -0.15]].forEach(function (L2) { al(g, a); g.strokeStyle = ZF.k; g.lineWidth = 5.5; g.beginPath(); g.moveTo(L2[0], L2[1]); g.lineTo(L2[0] + L2[2] * 8, L2[1] + 8); g.lineTo(L2[0] + L2[2] * 6, L2[1] + 16); g.stroke(); });
  var T = []; for (i = 0; i < 5; i++) T.push(-26, -20, -38 - i * 2, -12 + i * 4, -28, -16 + i * 0.5); tri(g, T, ZF.k);
  pl(g, HORSE, 1); al(g, a); g.fillStyle = ZF.k; g.fill(); g.strokeStyle = '#ff9a4a'; g.lineWidth = 1.6; g.stroke();
  tri(g, [22, -27, 28, -38, 30, -30, 26, -33, 32, -43, 34, -35], ZF.k);
  g.save(); g.translate(2, -28); g.rotate(-lean);
  pl(g, [[-7, 2], [-8, -16], [-4, -22], [6, -22], [9, -14], [7, 2]]); g.fillStyle = ZF.k; g.fill(); g.stroke();
  g.save(); g.translate(2, -26); g.rotate(-lean * 1.6);
  g.fillStyle = ZF.k; g.beginPath(); g.arc(0, 0, 5.4, 0, PI * 2); g.fill(); g.stroke(); tri(g, [-4, -4, -7, -10, -1, -5, 0, -5, 0, -12, 3, -5], ZF.k);
  tri(g, [2, 2, 9, 1 + 4 * lean, 3, 7, -2, 3, 4, 12, 0, 6, -4, 3, -4, 11, -6, 4], ZF.k); fp(g, [4, -0.5, 9, -2 - 6 * lean, 9, 1], ZF.e);
  g.fillStyle = '#ff2a2a'; g.beginPath(); g.arc(2.6, -1.6, 1.4, 0, PI * 2); g.fill(); al(g, a * 0.5); g.beginPath(); g.arc(2.6, -1.6, 3.4, 0, PI * 2); g.fill(); al(g, a);
  g.restore();
  g.strokeStyle = ZF.k; g.lineWidth = 3.6; g.beginPath(); g.moveTo(4, -12); g.lineTo(14, -10); g.stroke();
  g.restore();
  g.lineWidth = 2.4; g.strokeStyle = ZF.k; g.beginPath(); g.moveTo(-26, -34); g.lineTo(56, -42); g.stroke(); g.strokeStyle = '#ff9a4a'; g.lineWidth = 0.8; g.stroke();
  g.fillStyle = ZF.k; g.beginPath(); g.moveTo(54, -44); for (i = 0; i <= 6; i++) g.lineTo(56 + i * 3.4, -42.6 - i * 0.6 + (i % 2 ? 2.4 : -2.4)); g.lineTo(78, -45.6); g.lineTo(56, -40); g.closePath(); g.fill(); g.strokeStyle = '#ff9a4a'; g.lineWidth = 1; g.stroke();
  tri(g, [50, -43, 46, -36, 52, -40], ZF.e);
  g.lineCap = 'butt'; g.lineJoin = 'miter'; g.restore(); al(g, 1);
} });
X.kind('zhangfei_bridge', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 쓴 이 앞의 나무다리 (장판교): 호령에 가운데가 끊어져 두 쪽이 아래로 무너진다
  var d = p.dr, Lb = 34, cut = u01((f - 0.22) / 0.55), fall = cut * cut, a = f < 0.8 ? 1 : (1 - f) / 0.2, cx = x + d * 26, s;
  al(g, a * 0.5 * (1 - cut * 0.5)); g.fillStyle = '#2a4a6a'; g.beginPath(); g.ellipse(cx, y + 14, Lb * 1.3, 8, 0, 0, PI * 2); g.fill();
  for (s = -1; s < 2; s += 2) {
    var fs = s === d ? fall : 0; g.save(); g.translate(cx + s * Lb, y + 6); g.rotate(-s * fs * 1.1); g.translate(0, fs * 18);
    al(g, a * (1 - fs * 0.4)); var P = [[0, 0], [-s * Lb * 0.98, -6], [-s * Lb * 0.98, 0], [0, 5]]; pl(g, P); g.fillStyle = ZF.b; g.fill(); g.strokeStyle = ZF.B; g.lineWidth = 1.4; g.stroke();
    g.beginPath(); for (var i = 1; i < 5; i++) { var bx = -s * Lb * i / 5; g.moveTo(bx, -1 - i * 1.2); g.lineTo(bx, 4 - i * 0.6); } g.moveTo(0, -8); g.lineTo(-s * Lb * 0.98, -14); for (i = 0; i < 4; i++) { var rx = -s * Lb * i / 4; g.moveTo(rx, -1 - i * 1.4); g.lineTo(rx, -8 - i * 1.5); } g.stroke();
    g.restore();
  }
  if (cut > 0 && cut < 0.6) { al(g, (0.6 - cut) * 1.6); tri(g, [cx - 3, y, cx, y - 16 * cut - 4, cx + 3, y, cx - 8, y + 2, cx - 14, y - 10 * cut, cx - 4, y + 2, cx + 4, y + 2, cx + 14, y - 12 * cut, cx + 8, y + 2], ZF.w); }
  al(g, 1);
} });
X.kind('zhangfei_roar', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 입에서 앞으로 부채꼴로 밀려가는 고함의 물결 셋 (톱니 테)
  var R = p.r, d = p.dr, ox = x + d * 6, oy = y - 30, a0 = d > 0 ? 0.25 : PI - 0.25, i, j, k, a;
  for (i = 0; i < 3; i++) { k = u01((f - i * 0.12) / 0.6); if (k <= 0 || k >= 1) continue; a = 1 - k; var r = 10 + R * out(k);
    g.beginPath(); for (j = 0; j <= 16; j++) { var an = a0 - 0.7 + 1.4 * j / 16, rr = r * (1 + (j % 2 ? 0.07 : -0.04)); g[j ? 'lineTo' : 'moveTo'](ox + cos(an) * rr, oy + sin(an) * rr * 0.75); }
    al(g, a * 0.85); g.strokeStyle = i ? ZF.r : ZF.w; g.lineWidth = 7 - i * 2; g.stroke(); }
  al(g, 1);
} });
function zhangfei(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'zhangfei', own: 1,
    cast: function (c) { con(c); c.dim(big ? 1.4 : 1.2).castPose(ZF.r).sfx('shout'); c.fx('zhangfei_bridge', { x: c.ux, y: c.uy, dr: dirOf(c), dur: 1.2 }); c.fx('zhangfei_rider', { x: c.ux, y: c.uy, dr: dirOf(c), big: big, dur: big ? 1.3 : 1.1 }); c.at(0.28, function () { c.sfx('iceBreak'); }); },
    beat: function (c) {
      c.fx('zhangfei_roar', { x: c.ux, y: c.uy, dr: dirOf(c), r: big ? 80 : 66, dur: big ? 1 : 0.85 }); c.boom('shout').shake(big ? 0.4 : 0.28).stop(0.05).light(c.ux, c.uy, 46, ZF.r, 0.6, 0.4); if (big) c.wash(ZF.m, 0.08, 0.6);
      c.hits(function (tx, ty) { c.fx('crack', { x: tx, y: ty + 0.2, r: 8, n: 4, c: ZF.w, dur: big ? 2.5 : 2 }); c.burst(tx, ty - 0.4, [ZF.w, ZF.r], c.lite ? 2 : 4, { spd: 40, up: 30, life: 0.5 }); }, 8);
    } });
}
zhangfei('w_zhangfei', false); zhangfei('w_zhangfei_x', true);

// ───────── 슈타르크 · 섬천격 / 스승의 한 방 ─────────
//   큰 도끼가 하늘에서 내려와 땅을 찍고, 붉은 기운이 줄을 따라 땅을 가르며 바위를 튀긴다. 각성은 반대쪽에서 스승의 도끼 그림자가 함께 찍는다. 도끼
var SK = { k: '#2a2a30', s: '#b8bcc8', p: '#f0f2f8', r: '#ff3a2a', o: '#ff9a4a', w: '#6a4a2a', R: '#4a3a2c' };
var AXE = [[-12, 0], [0, -5], [8, -7], [15, -20], [24, -27], [29, -13], [28, 0], [29, 13], [24, 27], [15, 20], [8, 7], [0, 5]];
function axe(g, a, ghost) {      // 자루 끝(원점)에서 +x 로 자루, 끝에 반달 도끼날
  al(g, a); g.fillStyle = ghost ? SK.o : SK.w; g.fillRect(0, -2.4, 70, 4.8); fp(g, [70, -4, 64, -14, 62, -4], SK.s);
  g.save(); g.translate(62, 0); g.rotate(PI / 2);
  three(g, a, ghost ? '#a8402a' : '#7a808c', ghost ? SK.o : SK.k, function (m) { pl(g, AXE, m, 12, 0); });
  al(g, a); g.strokeStyle = ghost ? SK.p : SK.p; g.lineWidth = 1.6; g.beginPath(); g.moveTo(25, -22); g.quadraticCurveTo(30, 0, 25, 22); g.stroke(); g.restore();
}
X.kind('stark_axe', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var h = p.hit, k = u01(f / h), e = k * k, b = u01((f - h) / (1 - h)), a = b < 0.5 ? min(1, f / 0.06) : (1 - b) * 2, S = p.s, d = p.dr;
  g.save(); g.translate(x - d * 30 * S, y - 40 * S); g.scale(d * S, S); g.rotate(-2.4 + 2.95 * e);
  if (k < 1 && k > 0.4) { al(g, a * 0.4); g.fillStyle = p.ghost ? SK.o : SK.r; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 96, -0.5, -0.5 - 1.2 * (k - 0.4), true); g.closePath(); g.fill(); }
  axe(g, a * (p.ghost ? 0.6 : 1), p.ghost); g.restore(); al(g, 1);
} });
X.kind('stark_rift', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 줄을 따라 붉게 갈라지는 땅과 차례로 튀는 바위
  var L = p.len, go = out(u01(f / 0.3)), a = f < 0.6 ? 1 : (1 - f) / 0.4, n = 12, i, P = [], T = [];
  for (i = 0; i <= n; i++) P.push([L * go * i / n, (hs(i, p.sd) - 0.5) * 8 * (i ? 1 : 0)]);
  frame(g, x, y + 4, p.a, function () {
    three(g, a, SK.r, SK.o, function (m) { band(g, P, function (t) { return (p.big ? 6 : 4.5) * m * (1 - t * 0.6); }); });
    for (i = 1; i < n; i++) { var q = u01((f - i / n * 0.3) / 0.35), hh = (8 + 8 * hs(i + 5, p.sd)) * sin(PI * q) * (p.big ? 1.4 : 1); if (hh <= 0.5 || i / n > go) continue; var c = P[i], s2 = i % 2 ? -1 : 1; T.push(c[0] - 5, c[1] + s2 * 5, c[0] + 2, c[1] + s2 * 6 - hh, c[0] + 6, c[1] + s2 * 4); }
    al(g, a); tri(g, T, SK.R);
  });
  al(g, 1);
} });
function stark(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.34, 0.56, 0.92], w: [0.26, 0.26, 0.48], k: U.km.starkx, desc: '도끼로 세 번 내리찍어 (마지막은 스승의 도끼와 함께) 직선 5칸에 모두 320%. 방어를 10초 동안 25% 낮춘다. 둘레 3칸 아군은 게이지 +30. 약점: 길이 좁으면 세고 사방이 트이면 약하다.' }
    : { beats: [0.36, 0.64], w: [0.45, 0.55], k: U.km.stark, desc: '도끼를 내리찍고 땅을 갈라 직선 5칸에 모두 250%. 방어를 8초 동안 20% 낮춘다. 해냈다는 얼굴에 둘레 2칸 아군은 게이지 +20. 약점: 길이 좁으면 세고 사방이 트이면 약하다.' });
  var B = S.beats || [0.3], len = (S.len || 5) * 16;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'stark', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy, c.ang, dirOf(c)]; c.dim(last(B) + 0.6).castPose(SK.r).sfx('swell').light(c.ux, c.uy, 26, SK.r, 0.5, B[0]); if (!c.calm) c.pose('hop', B[0] - 0.04, 7); c.fx('stark_axe', { x: c.ux, y: c.uy, dr: c.o[3], s: big ? 1 : 0.85, hit: B[0] / (B[0] + 0.3), dur: B[0] + 0.3 }); },
    beat: function (c, i, L) {
      var o = c.o, nx = B[i + 1];
      if (nx != null) c.at(0.04, function () { var gap = nx - B[i] - 0.04; c.fx('stark_axe', { x: o[0], y: o[1], dr: big && i + 2 === B.length ? -o[3] : o[3], ghost: big && i + 2 === B.length, s: big ? 1 : 0.85, hit: gap / (gap + 0.3), dur: gap + 0.3 }); });
      c.fx('stark_rift', { x: o[0], y: o[1], a: o[2], len: len, big: L, dur: L ? 1.1 : 0.7 });
      c.boom(L ? 'quakeHit' : 'slam').shake(L ? (big ? 0.48 : 0.32) : 0.2).stop(L ? 0.06 : 0.03).light(o[0], o[1], 40, SK.o, 0.6, 0.25);
      if (L) { c.fx('crack', { x: o[0], y: o[1] + 0.3, r: big ? 30 : 22, n: 7, c: SK.R, dur: 1.8 }); if (big) c.wash('#3a0a08', 0.08, 0.6); }
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.2, [SK.r, SK.o, SK.R], c.lite ? 3 : 5, { spd: 50, up: 60, life: 0.5, grav: 160 }); }, 8);
    } });
}
U.km.stark = 1.06; U.km.starkx = 1.1;
stark('w_stark', false); stark('w_stark_x', true);

// ───────── 아바라이 렌지 · 짖어라, 자비마루 / 비골대포 ─────────
//   마디로 나뉜 칼날이 뱀처럼 굽이치며 늘어나 줄을 문다. 각성은 뼈로 된 큰 뱀의 머리가 입을 벌려 붉은 빛을 쏜다. 마디 칼
var RJ = { k: '#3a3a44', s: '#d0d6de', r: '#c8322c', b: '#e8e0c8', d: '#5a4a3a', e: '#ff3a2a', y: '#ffd0a0' };
var SKULL = [[0, -10], [14, -14], [30, -12], [46, -6], [50, -1], [30, 0], [12, 2], [12, 4], [30, 10], [44, 14], [26, 16], [6, 12], [0, 10]];
X.kind('renji_whip', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var L = p.len + 10, ex = f < 0.4 ? out(f / 0.32) : 1 - 0.75 * u01((f - 0.55) / 0.4), a = f < 0.8 ? 1 : (1 - f) / 0.2, n = p.big ? 11 : 9, ph = V.calmN ? 0 : time * 10, i, P = [], A = p.big ? 14 : 11;
  for (i = 0; i <= n; i++) { var t = i / n; P.push([L * ex * t, sin(t * 7 - ph + p.s) * A * sin(PI * t) * ex]); }
  frame(g, x, y - 10, p.a, function () {
    if (p.big) {      // 뼈 뱀: 척추 마디와 머리 (갈비뼈 가시)
      for (i = 1; i < n; i++) { var c = P[i], d0 = P[i - 1], an = Math.atan2(c[1] - d0[1], c[0] - d0[0]); g.save(); g.translate(c[0], c[1]); g.rotate(an); three(g, a, RJ.d, RJ.b, function (m) { g.beginPath(); g.ellipse(0, 0, 7 * m, 6 * m, 0, 0, PI * 2); }); tri(g, [-2, -5, 2, -16, 4, -5, -2, 5, 2, 16, 4, 5], RJ.b); g.restore(); }
      var e = P[n], q = P[n - 1]; g.save(); g.translate(e[0], e[1]); g.rotate(Math.atan2(e[1] - q[1], e[0] - q[0])); g.scale(1.3, 1.3);
      three(g, a, RJ.d, RJ.b, function (m) { pl(g, SKULL, m, 24, 0); }); al(g, a); g.fillStyle = RJ.e; g.fillRect(16, -8, 6, 3); tri(g, [30, 0, 32, 5, 34, 0, 38, 0, 40, 4, 42, 0, 30, 10, 32, 6, 34, 11], RJ.b); g.restore();
    } else for (i = 1; i <= n; i++) {      // 칼 마디: 바깥 쪽에 이빨이 선 사다리꼴 날, 사이는 붉은 끈
      var c2 = P[i], d1 = P[i - 1], an2 = Math.atan2(c2[1] - d1[1], c2[0] - d1[0]), l = Math.hypot(c2[0] - d1[0], c2[1] - d1[1]);
      g.save(); g.translate(d1[0], d1[1]); g.rotate(an2); al(g, a); g.fillStyle = RJ.r; g.fillRect(0, -1, l, 2);
      three(g, a, RJ.k, RJ.s, function (m) { pl(g, [[2, -4], [l - 3, -5], [l - 1, -11], [l - 0.5, 4], [2, 4]], m, l / 2, 0); }); g.restore();
    }
  });
  al(g, 1);
} });
X.kind('renji_blast', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 뼈 뱀의 입에서 쏘는 붉은 빛
  var L = p.len + 20, k = out(f / 0.15), a = f < 0.4 ? 1 : (1 - f) / 0.6, w = 12 * (1 - f * 0.6);
  frame(g, x, y - 10, p.a, function () { three(g, a, RJ.y, RJ.e, function (m) { g.beginPath(); g.moveTo(0, -w * 0.4 * m); g.lineTo(L * k, -w * m); g.arc(L * k, 0, w * m, -PI / 2, PI / 2); g.lineTo(0, w * 0.4 * m); g.closePath(); }); al(g, a); g.fillStyle = W; g.fillRect(0, -1.5, L * k, 3); });
  al(g, 1);
} });
function renji(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.32, 0.58, 0.95], w: [0.25, 0.25, 0.5], k: U.km.renjix, desc: '뼈로 된 큰 뱀이 두 번 물고 입을 벌려 붉은 빛을 쏘아 직선 5칸에 모두 350% (둔화된 적에게 1.3배). 밀어내고 게이지를 50 깎고 10초 동안 표식(+25%). 약점: 보스나 강적 앞에서 세고, 시시한 적에게는 약하다.' }
    : { beats: [0.3, 0.62], w: [0.45, 0.55], k: U.km.renji, desc: '마디로 나뉜 칼이 뱀처럼 두 번 늘어나 직선 4칸에 모두 270% (둔화된 적에게 1.3배). 한 칸 밀어내고 게이지를 40 깎는다. 약점: 보스나 강적 앞에서 세고, 시시한 적에게는 약하다.' });
  var B = S.beats || [0.3], len = (S.len || 4) * 16;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'renji', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy, c.ang]; c.dim(last(B) + 0.6).castPose(RJ.r).sfx('swoosh').light(c.ux, c.uy, 26, RJ.r, 0.5, B[0]); if (!c.calm) c.pose('back', B[0] - 0.04, 4); },
    beat: function (c, i, L) {
      var o = c.o;
      if (!L || !big) { c.fx('renji_whip', { x: o[0], y: o[1], a: o[2], len: len, big: big, s: i * 2.2, dur: 0.55 }); c.sfx('slash').shake(L ? 0.3 : 0.14); if (!c.calm) c.lunge(c.dx, c.dy); }
      else { c.fx('renji_whip', { x: o[0], y: o[1], a: o[2], len: len * 0.55, big: true, s: 1, dur: 0.9 }); c.at(0.08, function () { c.fx('renji_blast', { x: o[0] + Math.cos(o[2]) * len * 0.035, y: o[1] + Math.sin(o[2]) * len * 0.035, a: o[2], len: len * 0.55, dur: 0.6 }); }); c.boom('fireRoar').shake(0.45).stop(0.07).light(c.cx, c.cy, 48, RJ.e, 0.8, 0.35).wash('#3a0a08', 0.1, 0.6); }
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, [RJ.s, RJ.r, RJ.b], c.lite ? 3 : 5, { spd: 70, up: 20, life: 0.4 }); }, 8);
    } });
}
U.km.renji = 1.06; U.km.renjix = 1.1;
renji('w_renji', false); renji('w_renji_x', true);

})();
