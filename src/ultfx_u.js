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
//   여섯 빛깔 보석이 박힌 금빛 장갑이 손가락을 모아 튕긴다. 퍼지는 물결에 적이 재처럼 흩날린다. 장갑
var TN = { g: '#e8b83a', d: '#7a5418', l: '#fff0a8', p: '#6a3a9a', v: '#b88aff', a: '#8a7a6a' }, GEM = ['#ff3a3a', '#ff9a2a', '#ffe03a', '#3aff7a', '#3a8aff', '#c83aff'];
var GLOVE = [[-12, 16], [-13, -2], [-10, -8], [-9, -22], [-5, -24], [-4, -12], [-2, -26], [2, -27], [3, -12], [5, -24], [9, -23], [9, -10], [13, -6], [16, -14], [19, -12], [14, 4], [12, 16]];
X.kind('tanosu_hand', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 장갑: 손을 들고 → 튕기는 순간 (p.hit) 엄지와 가운뎃손가락이 맞부딪친다
  var h = p.hit, k = u01(f / h), b = u01((f - h) / (1 - h)), a = b < 0.5 ? min(1, f / 0.1) : (1 - b) * 2, S = (p.big ? 1.2 : 1) * (0.85 + 0.15 * out(k)), i, sn = k > 0.85;
  g.save(); g.translate(x + 8, y - 18 - 8 * out(k)); g.scale(S, S);
  three(g, a, TN.g, TN.d, function (m) { pl(g, GLOVE, m, 0, -4); });
  al(g, a); g.strokeStyle = TN.d; g.lineWidth = 1.2; g.beginPath(); g.moveTo(-11, 2); g.lineTo(11, 2); g.moveTo(-7, -8); g.lineTo(-7, -20); g.moveTo(0, -8); g.lineTo(0, -24); g.moveTo(7, -8); g.lineTo(7, -20); g.stroke();
  for (i = 0; i < 6; i++) { var gx = i < 5 ? -7 + i * 3.6 : 0, gy = i < 5 ? -6 - (i % 2) * 1.5 : 7; g.fillStyle = GEM[i]; g.fillRect(gx - 1.6, gy - 1.6, i === 5 ? 4.5 : 3.2, i === 5 ? 4.5 : 3.2); }
  if (sn && b < 0.4) { al(g, 1 - b / 0.4); tri(g, burstT(8, -22, 10, 2, 14 * (0.5 + b * 2), 1, 0.3), TN.l); }
  g.restore(); al(g, 1);
} });
X.kind('tanosu_wave', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 퍼지는 물결 · 적이 재로 흩날린다 (점은 오른쪽 위로 날린다)
  var R = p.r, q = out(f / 0.5), a = f < 0.5 ? 1 : (1 - f) * 2, i, j;
  al(g, a * 0.35); g.fillStyle = p.big ? TN.p : TN.g; g.beginPath(); g.ellipse(x, y + 2, R * q, R * 0.45 * q, 0, 0, PI * 2); g.fill();
  al(g, a); g.strokeStyle = p.big ? TN.v : TN.l; g.lineWidth = 3; g.beginPath(); g.ellipse(x, y + 2, R * q, R * 0.45 * q, 0, 0, PI * 2); g.stroke();
  if (p.big) { g.lineWidth = 1.5; g.beginPath(); for (i = 0; i < 6; i++) { var an = i / 6 * PI * 2 + f * 2; g.moveTo(x, y + 2); g.lineTo(x + cos(an) * R * q, y + 2 + sin(an) * R * 0.45 * q); } g.stroke(); }
  (p.pts || []).forEach(function (o, n) { for (j = 0; j < (p.lean ? 5 : 10); j++) { var s = u01((f - 0.15 - j * 0.02) / 0.6); if (s <= 0 || s >= 1) continue; al(g, (1 - s) * 0.9); g.fillStyle = j % 3 ? TN.a : (p.big ? TN.v : TN.l); g.fillRect(o[0] + (hs(j + n * 7, 3) - 0.3) * 10 + s * (14 + 20 * hs(j, n)), o[1] - 10 + (hs(j + 2, n) - 0.5) * 14 - s * (10 + 16 * hs(j + 5, n)), 2.2, 2.2); } });
  al(g, 1);
} });
function tanosu(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.4, 0.86], w: [0.4, 0.6], k: U.km.tanosux, desc: '보석 장갑으로 손가락을 두 번 튕겨 둘레 3칸 적에게 마법 모두 260%, 게이지를 55 깎는다. 표식으로 8초 동안 피해를 20% 더 받게 한다. 약점: 둘레 3칸에 적이 넷 이상이면 세고 하나뿐이면 약하다.' }
    : { beats: [0.42], w: [1], k: 1 });
  var B = S.beats || [0.3];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'tanosu', own: 1,
    cast: function (c) { con(c); c.dim(last(B) + 0.8).castPose(TN.g).sfx('charge').light(c.ux, c.uy - 1.5, 30, TN.g, 0.6, B[0]); if (!c.calm) c.pose('rise', B[0], 3); c.fx('tanosu_hand', { x: c.ux, y: c.uy, big: big, hit: B[0] / (B[0] + 0.4), dur: B[0] + 0.4 }); },
    beat: function (c, i, L) {
      var P = [], fin = big && L;
      c.hits(function (tx, ty) { P.push([tx * 16 + 8, ty * 16 + 4]); c.burst(tx, ty - 0.3, fin ? [TN.v, TN.a, TN.p] : [TN.l, TN.g, TN.a], c.lite ? 2 : 4, { spd: 40, up: 30, life: 0.6 }); }, 8);
      if (!L) c.at(0.04, function () { var gap = B[i + 1] - B[i] - 0.04; c.fx('tanosu_hand', { x: c.ux, y: c.uy, big: big, hit: gap / (gap + 0.4), dur: gap + 0.4 }); });
      c.fx('tanosu_wave', { x: c.ux, y: c.uy, r: big ? 62 : 54, big: fin, pts: P, lean: c.lite, dur: fin ? 1.2 : 0.9 });
      c.boom(fin ? 'thunderBig' : 'magic').shake(fin ? 0.4 : 0.2).stop(fin ? 0.08 : 0.03).light(c.ux, c.uy, 50, fin ? TN.v : TN.l, 0.7, 0.3); if (fin) c.wash(TN.p, 0.1, 0.8);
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
//   분홍빛으로 달아오른 카드 석 장이 손끝에 부채처럼 펴졌다가 돌며 날아가 터진다. 각성의 마지막은 커다란 카드 한 장이 뒤집히며 터진다. 카드
var GB = { k: '#3a0a2a', m: '#ff3aa8', p: '#ffd0f0', w: '#fff8fc', y: '#ffe08a' };
function card(g, a, s, w) {      // 카드 한 장 (가운데가 원점): 흰 판 · 분홍 테 · 가운데 마름모. 글자는 없다
  g.save(); g.scale(w, 1);
  three(g, a, GB.w, GB.m, function (m) { pl(g, [[-6 * s, -9 * s], [6 * s, -9 * s], [6 * s, 9 * s], [-6 * s, 9 * s]], m); });
  fp(g, [0, -4 * s, 3 * s, 0, 0, 4 * s, -3 * s, 0], GB.m); g.restore();
}
X.kind('gambit_fan', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 손끝의 카드 부채 (달아오른다)
  var k = out(u01(f / 0.3)), a = f < 0.8 ? 1 : (1 - f) / 0.2, n = p.n, i, gl = 0.5 + 0.5 * sin(time * 20);
  for (i = 0; i < n; i++) frame(g, x + p.dr * 6, y - 18, (i - (n - 1) / 2) * 0.35 * k - PI / 2 + p.dr * 0.3, function () { g.translate(0, -12 * k); card(g, a, 1.1, 1); al(g, a * 0.4 * gl); g.fillStyle = GB.m; g.fillRect(-9, -13, 18, 26); });
  al(g, 1);
} });
X.kind('gambit_card', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 돌며 날아가는 카드 (맞은 이를 따라간다)
  var t = U.follow(V, p), k = out(u01(f / 0.6)), cx = x + (t[0] - x) * k, cy = y - 18 + (t[1] - 8 - y + 18) * k - sin(PI * k) * (14 + p.ph * 6), i;
  al(g, 0.5); g.strokeStyle = GB.m; g.lineWidth = 2; g.beginPath(); for (i = 0; i <= 6; i++) { var q = k * i / 6; g[i ? 'lineTo' : 'moveTo'](x + (t[0] - x) * q, y - 18 + (t[1] - 8 - y + 18) * q - sin(PI * q) * (14 + p.ph * 6)); } g.stroke();
  frame(g, cx, cy, time * 14, function () { card(g, 1, 1.2, cos(time * 30)); });
  al(g, 1);
} });
X.kind('gambit_pop', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 카드가 터진다: 분홍 별과 흩어지는 카드 조각 · 큰 한 장이면 뒤집히는 커다란 카드
  var t = U.follow(V, p), q = out(f / 0.3), a = f < 0.4 ? 1 : (1 - f) / 0.6, S = p.sz, i, T = [];
  if (S > 1 && f < 0.35) frame(g, t[0], t[1] - 30 * (1 - f / 0.35), 0, function () { card(g, 1, S, cos(f / 0.35 * PI)); });
  var b = S > 1 ? u01((f - 0.3) / 0.7) : f; if (b <= 0) return; q = out(b / 0.3); a = b < 0.4 ? 1 : (1 - b) / 0.6;
  al(g, a * 0.28); g.fillStyle = GB.m; g.beginPath(); g.arc(t[0], t[1] - 8, 12 * S * q, 0, PI * 2); g.fill();
  al(g, a); tri(g, burstT(t[0], t[1] - 8, 12, 4, 20 * S * q, 1, 0.2), GB.p);
  for (i = 0; i < 6; i++) { var an = i / 6 * PI * 2 + 0.5, r = 30 * S * q; T.push(t[0] + cos(an) * r - 2, t[1] - 8 + sin(an) * r - 3, t[0] + cos(an) * r + 2, t[1] - 8 + sin(an) * r - 3, t[0] + cos(an) * r, t[1] - 8 + sin(an) * r + 4); }
  tri(g, T, GB.w); al(g, 1);
} });
function gambit(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.14, 0.3, 0.52], w: [0.25, 0.25, 0.5], k: U.km.gambitx, desc: '달아오른 카드를 날려 터뜨리고 마지막에 큰 한 장을 뒤집어 적 셋에게 모두 260%와 화상 8초. 표식으로 10초 동안 피해를 25% 더 받게 하고 한 칸 밀어낸다. 약점: 세 번에 한 번은 절반만 나가고, 나머지는 조금 더 세다.' }
    : { beats: [0.14, 0.34], w: [0.45, 0.55], k: U.km.gambit, desc: '달아오른 카드 석 장을 날려 꽂고 터뜨려 적 셋에게 모두 200%와 화상 6초. 표식으로 8초 동안 피해를 20% 더 받게 한다. 약점: 세 번에 한 번은 절반만 나가고, 나머지는 조금 더 세다.' });
  var B = S.beats || [0.3];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'gambit', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy, dirOf(c)]; c.dim(last(B) + 0.6).castPose(GB.m).sfx('swell').light(c.ux, c.uy, 24, GB.m, 0.5, B[0]); c.fx('gambit_fan', { x: c.ux, y: c.uy, dr: c.o[2], n: big ? 5 : 3, dur: B[0] + 0.05 }); },
    beat: function (c, i, L) {
      var o = c.o, fin = big && L;
      c.hits(function (tx, ty, n, w) {
        if (!i) c.fx('gambit_card', { x: o[0], y: o[1], tid: w && w.id, lx: tx, ly: ty, ph: n, dur: 0.22 });
        else c.fx('gambit_pop', { x: tx, y: ty, tid: w && w.id, lx: tx, ly: ty, sz: fin ? 1.7 : 1, dur: fin ? 0.9 : 0.5 });
        c.burst(tx, ty - 0.4, [GB.m, GB.p, GB.y], c.lite ? 2 : 4, { spd: 70, up: 30, life: 0.4 });
      }, 3);
      if (i) c.boom(fin ? 'boom' : 'emberPop').shake(fin ? 0.4 : 0.22).stop(fin ? 0.06 : 0.02).light(c.cx, c.cy, 40, GB.m, 0.6, 0.25); else c.sfx('swoosh');
      if (fin) c.wash(GB.k, 0.08, 0.5);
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
//   두 주먹에 별빛을 모아 쌍둥이 빛줄기를 꼬아 쏜다. 엔진이 떨어뜨리는 순간 과녁에서 육각 빛 조각이 터진다. 각성은 온몸이 불꽃 테에 싸인다. 쌍둥이 빛
var CM = { g: '#ffd24a', r: '#ff4a2a', b: '#3a6aff', w: '#fff6e0', p: '#ffb0a0' };
X.kind('carol_aura', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 온몸을 싸는 불꽃 테 (각성) · 두 주먹의 빛
  var a = f < 0.8 ? min(1, f / 0.15) : (1 - f) / 0.2, i, T = [], fl = V.calmN ? 0 : Math.floor(time * 14);
  if (p.big) { for (i = 0; i < 12; i++) { var an = i / 12 * PI * 2, r0 = 11, r1 = 18 + 10 * hs(i + fl, 4) + (sin(an) < 0 ? 8 : 0); T.push(x + cos(an - 0.25) * r0, y - 12 + sin(an - 0.25) * r0 * 1.5, x + cos(an) * r1, y - 12 + sin(an) * r1 * 1.5, x + cos(an + 0.25) * r0, y - 12 + sin(an + 0.25) * r0 * 1.5); } al(g, a * 0.8); tri(g, T, CM.g); al(g, a * 0.35); g.fillStyle = CM.r; g.beginPath(); g.ellipse(x, y - 12, 16, 24, 0, 0, PI * 2); g.fill(); }
  for (i = -1; i < 2; i += 2) { al(g, a); tri(g, burstT(x + i * 8, y - 10, 8, 2, 7 + 2 * sin(time * 20 + i), 1, time * 3), CM.g); g.fillStyle = CM.w; g.fillRect(x + i * 8 - 1.5, y - 11.5, 3, 3); }
  al(g, 1);
} });
X.kind('carol_beam', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 서로 꼬이는 두 빛줄기 (쓴 이 → 과녁)
  var h = p.hit, k = out(u01(f / h)), b = u01((f - h) / (1 - h)), a = b < 0.3 ? 1 : (1 - b) / 0.7, dx = p.tx - x, dy = p.ty - 8 - (y - 10), D = Math.hypot(dx, dy), n = 14, s, i, P, w = p.big ? 4.5 : 3.2;
  frame(g, x, y - 10, Math.atan2(dy, dx), function () {
    for (s = -1; s < 2; s += 2) { P = []; for (i = 0; i <= n; i++) { var q = i / n * k; P.push([D * q, s * sin(q * 12 - time * 20) * 6 * (1 - q * 0.6)]); } three(g, a, CM.w, s < 0 ? CM.r : CM.b, function (m) { band(g, P, function (u) { return w * m * (0.6 + 0.4 * u); }); }); }
  });
  if (b > 0) { var q = out(b / 0.35), T = [], j; al(g, a * 0.28); g.fillStyle = CM.r; g.beginPath(); g.ellipse(p.tx, p.ty, 40 * q, 18 * q, 0, 0, PI * 2); g.fill();
    for (j = 0; j < 8; j++) { var an = j / 8 * PI * 2 + 0.2, r = 38 * q * (p.big ? 1.3 : 1), cx = p.tx + cos(an) * r, cy = p.ty - 6 + sin(an) * r * 0.5, z = 6; T.push(cx, cy - z, cx + z * 0.87, cy + z * 0.5, cx - z * 0.87, cy + z * 0.5); }
    al(g, a); tri(g, T, CM.g); tri(g, burstT(p.tx, p.ty - 6, 12, 5, 34 * q, 0.7, 0), CM.w); }
  al(g, 1);
} });
function carol(sid, big) {      // 엔진이 0.4초 뒤에 떨어뜨린다 (fall): 그 순간에 빛줄기가 닿는다
  var S = DS.SKILLS[sid]; if (!S) return;
  var T0 = S.fall ? S.fall.delay : 0.3;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'carol', own: 1,
    cast: function (c) {
      var D = T0 + 0.6; con(c); c.dim(D).castPose(CM.g).sfx('charge').light(c.ux, c.uy, 30, CM.g, 0.6, T0); if (!c.calm) c.pose('back', 0.2, 3);
      c.fx('carol_aura', { x: c.ux, y: c.uy, big: big, dur: D });
      c.at(0.12, function () { c.fx('carol_beam', { x: c.ux, y: c.uy, tx: c.cx * 16 + 8, ty: c.cy * 16 + 4, big: big, hit: (T0 - 0.12) / (D - 0.12), dur: D - 0.12 }); c.sfx('thunder'); });
    },
    beat: function (c) {
      c.boom(big ? 'thunderBig' : 'boom').shake(big ? 0.42 : 0.28).stop(big ? 0.06 : 0.04).light(c.cx, c.cy, 46, CM.w, 0.8, 0.3); if (big) c.wash('#5a1a0a', 0.08, 0.5);
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, [CM.g, CM.r, CM.w], c.lite ? 3 : 6, { spd: 70, up: 40, life: 0.45 }); }, 8);
    } });
}
carol('w_carol', false); carol('w_carol_x', true);

// ───────── 비스트 · 재주넘기 강의 / 오, 별과 화환이여 ─────────
//   털 많은 푸른 곡예사가 공중제비를 돌며 적마다 뛰어들어 세 줄 발톱 자국을 남긴다. 각성의 마지막은 별 부스러기가 화환처럼 돈다. 곡예사
var BS = { b: '#3a5ac8', d: '#141a4a', l: '#9ab8ff', w: '#f0f4ff', y: '#ffe08a' };
var BEAST = [[-10, 0], [-14, -10], [-18, -6], [-20, -14], [-14, -22], [-8, -30], [-6, -38], [-2, -42], [0, -38], [6, -40], [8, -34], [10, -28], [18, -20], [22, -12], [18, -10], [12, -18], [10, -8], [12, 0], [4, -2], [0, -8], [-4, -2]];
X.kind('beast_flip', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 쓴 이 → 과녁으로 공중제비 (몸이 한 바퀴 돈다) · 닿으면 세 줄 발톱
  var t = U.follow(V, p), k = out(u01(f / 0.3)), b = u01((f - 0.3) / 0.7), a = b < 0.5 ? 1 : (1 - b) * 2, S = p.sz, bx = p.ox + (t[0] - p.ox) * k, by = p.oy + (t[1] - p.oy) * k - sin(PI * k) * 40, i;
  if (b < 0.3) { g.save(); g.translate(bx, by); g.rotate(-k * PI * 2 * p.dr); g.scale(S * p.dr, S); g.translate(0, 18); three(g, a, BS.b, BS.d, function (m) { pl(g, BEAST, m, 0, -18); }); al(g, a); g.fillStyle = BS.y; g.fillRect(2, -36, 3, 2); g.fillStyle = BS.l; g.fillRect(-8, -26, 10, 2); g.restore(); }
  if (b > 0) frame(g, t[0], t[1] - 10, -0.9 * p.dr, function () { for (i = -1; i < 2; i++) three(g, a, W, p.big ? BS.y : BS.l, function (m) { U.lens(g, -18 * out(b * 3), 18 * out(b * 3), 2.4 * m); g.translate(0, 0); }); });
  if (b > 0) { al(g, a); g.strokeStyle = p.big ? BS.y : BS.l; g.lineWidth = 2.6; g.beginPath(); for (i = -1; i < 2; i++) { var ox = t[0] + i * 6, q = out(b * 3); g.moveTo(ox - 10 * q, t[1] - 22 + i * 2); g.quadraticCurveTo(ox, t[1] - 10, ox + 10 * q, t[1] + 2 - i * 2); } g.stroke(); }
  al(g, 1);
} });
X.kind('beast_garland', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 별 부스러기가 화환처럼 돈다
  var a = f < 0.6 ? 1 : (1 - f) / 0.4, R = p.r * out(f / 0.4), i, n = p.lean ? 8 : 16;
  for (i = 0; i < n; i++) { var an = i / n * PI * 2 + f * 3, sx = x + cos(an) * R, sy = y - 6 + sin(an) * R * 0.45; al(g, a); tri(g, burstT(sx, sy, 8, 1.4, i % 2 ? 6 : 4, 1, time * 2 + i), i % 3 ? BS.y : BS.w); }
  al(g, a * 0.6); g.strokeStyle = BS.l; g.lineWidth = 2; g.beginPath(); g.ellipse(x, y - 6, R, R * 0.45, 0, 0, PI * 2); g.stroke(); al(g, 1);
} });
function beast(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.14, 0.3, 0.52], w: [0.25, 0.25, 0.5], k: U.km.beastx, desc: '공중제비를 세 번 돌며 적 셋에게 뛰어들어 기공 모두 260%. 방어를 10초 동안 25% 낮춘다. 둘레 3칸 아군은 게이지 +20. 약점: 둘레 3칸에 아군이 셋 이상이면 세고 아무도 없으면 약하다.' }
    : { beats: [0.14, 0.34], w: [0.45, 0.55], k: U.km.beast, desc: '재주를 두 번 넘으며 적 셋에게 기공 모두 200%. 방어를 8초 동안 20% 낮춘다. 그 사이에 책 한 줄을 읊는다. 약점: 둘레 3칸에 아군이 셋 이상이면 세고 아무도 없으면 약하다.' });
  var B = S.beats || [0.3];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'beast', own: 1,
    cast: function (c) { con(c); c.o = [c.ux * 16 + 8, c.uy * 16 + 4, dirOf(c)]; c.dim(last(B) + 0.6).castPose(BS.l).sfx('leap').light(c.ux, c.uy, 24, BS.l, 0.5, B[0]); if (!c.calm) c.pose('hop', B[0] - 0.04, 8); },
    beat: function (c, i, L) {
      var o = c.o, fin = big && L, k = 0;
      c.hits(function (tx, ty, n, w) { if (k++ === i % 3 || L) { c.fx('beast_flip', { x: tx, y: ty, tid: w && w.id, lx: tx, ly: ty, ox: o[0], oy: o[1], dr: o[2], sz: fin ? 1.2 : 0.95, big: fin, dur: 0.5 }); } c.burst(tx, ty - 0.4, [BS.l, BS.w, BS.b], c.lite ? 2 : 4, { spd: 60, up: 30, life: 0.4 }); }, 3);
      c.sfx(L ? 'slash' : 'whirl').shake(L ? 0.28 : 0.14).light(c.cx, c.cy, 36, BS.l, 0.5, 0.2);
      if (fin) { c.fx('beast_garland', { x: c.cx, y: c.cy, r: 46, lean: c.lite, dur: 1 }); c.sfx('star'); }
    } });
}
U.km.beast = 1.09; U.km.beastx = 1.14;
beast('w_beast', false); beast('w_beast_x', true);

// ───────── 콜로서스 · 패스트볼 스페셜 / 강철의 동무들 ─────────
//   마디가 진 강철 팔이 위에서 크게 휘둘러 던지고, 동무들이 혜성처럼 포물선을 그려 과녁에 떨어진다. 강철이 땅을 찍는다. 엔진이 한순간에 거는 기술이라 그 순간에 맞춘다. 강철
var CO = { s: '#a8b0bc', d: '#3a404a', l: '#eef2f8', b: '#5ab0ff', r: '#c8322c' };
X.kind('colossus_arm', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 위에서 앞으로 휘두르는 강철 팔 (어깨가 원점): 아래팔 · 마디 판 · 쥔 주먹
  var k = out(u01(f / 0.3)), a = f < 0.5 ? 1 : (1 - f) * 2, d = p.dr, S = p.sz, i;
  g.save(); g.translate(x - d * 6, y - 26); g.scale(d * S, S); g.rotate(-2.2 + 2.6 * k);
  three(g, a, CO.s, CO.d, function (m) { pl(g, [[0, -7], [24, -8], [44, -6], [44, 6], [24, 8], [0, 7]], m, 22, 0); });
  three(g, a, CO.s, CO.d, function (m) { g.beginPath(); g.ellipse(52, 0, 11 * m, 10 * m, 0, 0, PI * 2); });
  al(g, a); g.strokeStyle = CO.d; g.lineWidth = 1.4; g.beginPath(); for (i = 1; i < 5; i++) { g.moveTo(i * 9, -7.5); g.lineTo(i * 9, 7.5); } g.moveTo(56, -7); g.lineTo(56, 7); g.moveTo(52, -9); g.lineTo(60, -4); g.stroke();
  g.fillStyle = CO.l; g.fillRect(4, -6, 36, 2); g.fillRect(46, -8, 8, 2);
  g.restore(); al(g, 1);
} });
X.kind('colossus_throw', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 동무들이 혜성처럼 날아가 떨어지고 강철이 땅을 찍는다
  var k = u01(f / 0.4), b = u01((f - 0.4) / 0.6), n = p.n, i, j, P;
  for (i = 0; i < n; i++) { var s = u01(k * 1.15 - i * 0.05), hgt = 50 + i * 10, ox = (i - (n - 1) / 2) * 10; if (s <= 0 || b > 0.3) continue; P = []; for (j = 0; j <= 8; j++) { var q = s * j / 8; P.push([x + (p.tx + ox - x) * q, y - 20 + (p.ty - y + 20) * q - sin(PI * q) * hgt]); }
    three(g, 1 - b * 3, CO.l, CO.b, function (m) { band(g, P, function (u) { return (0.5 + 4.5 * u) * m; }); }); var e = P[8]; al(g, 1 - b * 3); g.fillStyle = CO.l; g.beginPath(); g.arc(e[0], e[1], 5, 0, PI * 2); g.fill(); }
  if (b > 0) { var q = out(b / 0.35), a = 1 - b, T = []; al(g, a * 0.5); g.fillStyle = CO.d; g.beginPath(); g.ellipse(p.tx, p.ty + 4, 30 * q, 12 * q, 0, 0, PI * 2); g.fill();
    for (i = 0; i < 10; i++) { var an = -PI * (0.1 + 0.8 * hs(i, p.sd)), r = 34 * q; T.push(p.tx + cos(an) * r * (i % 2 ? 1 : -1) - 3, p.ty + sin(an) * r * 0.7, p.tx + cos(an) * r * (i % 2 ? 1 : -1) + 3, p.ty + sin(an) * r * 0.7 - 2, p.tx + cos(an) * r * (i % 2 ? 1 : -1), p.ty + sin(an) * r * 0.7 + 5); }
    al(g, a); tri(g, T, CO.s); tri(g, burstT(p.tx, p.ty, 12, 6, 32 * q, 0.5, 0), CO.l); }
  al(g, 1);
} });
function colossus(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'colossus', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy, dirOf(c)]; c.dim(1.2).castPose(CO.l).sfx('swell'); c.fx('colossus_arm', { x: c.ux, y: c.uy, dr: c.o[2], sz: big ? 1.3 : 1.1, dur: 0.6 }); },
    beat: function (c) {
      var o = c.o; c.fx('colossus_throw', { x: o[0], y: o[1], tx: c.cx * 16 + 8, ty: c.cy * 16 + 4, n: big ? 4 : 3, dur: 1 });
      c.sfx('swoosh'); c.at(0.4, function () { c.boom('slam').shake(big ? 0.42 : 0.3).stop(0.05).light(c.cx, c.cy, 44, CO.l, 0.7, 0.3); c.fx('crack', { x: c.cx, y: c.cy + 0.3, r: big ? 26 : 20, n: 7, c: CO.d, dur: 1.6 }); if (big) c.wash(CO.d, 0.08, 0.5); });
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, [CO.s, CO.l, CO.b], c.lite ? 3 : 5, { spd: 60, up: 40, life: 0.45 }); }, 8);
    } });
}
colossus('w_colossus', false); colossus('w_colossus_x', true);

})();
