// 명품 필살기 (al): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   얼굴 · 몸 · 손은 그리지 않고 물건과 장면 하나로 그 사람이 되게 한다:
//   말풍선과 발굽 자국(동키) · 펼친 날개(버즈) · 들어 올려 내리찍는 자동차(인크레더블) · 당근 펜과 소리 물결(주디) · 발바닥 얼음과자(닉)
//   · 쭉 늘어나는 고무 띠(엘라스티걸) · 멈춘 물방울(퀵실버) · 물 위의 물살(대시) · 올가미 밧줄(제시) · 복숭아 꽃잎과 지팡이(시푸).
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
// 둥근 끝의 굵은 줄: 어두운 테 위에 밝은 몸 (빛깔마다 path 하나)
function line2(g, P, w, c0, c1) { g.lineCap = 'round'; g.lineJoin = 'round'; [[c0, w + 2.6], [c1, w]].forEach(function (C) { if (!C[0]) return; g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); P.forEach(function (q) { g.moveTo(q[0], q[1]); for (var i = 2; i < q.length; i += 2) g.lineTo(q[i], q[i + 1]); }); g.stroke(); }); g.lineCap = 'butt'; g.lineJoin = 'miter'; }
function wait(sid, T) { X.def(sid, { beats: [T] }); }      // 한 방 그대로, 준비 동작의 틈만 둔다 (skdmg live 로 잰다)
function fade(f, a) { return f > a ? max(0, (1 - f) / (1 - a)) : 1; }
// 실루엣 붓: 점을 이어 칠한다 (keep 이면 지금 path 에 보태기만). 같은 빛깔은 path 하나로
function pk(g, a) { g.moveTo(a[0], a[1]); for (var i = 2; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.closePath(); }
function col(g, c, a) { g.fillStyle = c; poly(g, a); }
function ball(g, c, x, y, r, r2) { g.fillStyle = c; disc(g, x, y, r, r2 || r); g.fill(); }
function at(g, x, y, r, s, fn) { g.save(); g.translate(x, y); g.rotate(r); if (s.length) g.scale(s[0], s[1]); else g.scale(s, s); fn(); g.restore(); }
function band(g, P, w) { var n = P.length - 1, i, A, B, d, q, L = []; if (n < 1) return; g.beginPath(); for (i = 0; i <= n; i++) { A = P[max(0, i - 1)]; B = P[min(n, i + 1)]; d = Math.sqrt((B[0] - A[0]) * (B[0] - A[0]) + (B[1] - A[1]) * (B[1] - A[1])) || 1; q = w(i / n); L.push([(B[1] - A[1]) / d * q, -(B[0] - A[0]) / d * q]); g.lineTo(P[i][0] + L[i][0], P[i][1] + L[i][1]); } for (i = n; i >= 0; i--) g.lineTo(P[i][0] - L[i][0], P[i][1] - L[i][1]); g.closePath(); g.fill(); }      // 점을 잇는 띠, w = 그 자리의 반 굵기
function curve(a, n) { var P = [], i; for (i = 0; i <= n; i++) { var q = i / n, u = 1 - q; P.push([u * u * u * a[0] + 3 * u * u * q * a[2] + 3 * u * q * q * a[4] + q * q * q * a[6], u * u * u * a[1] + 3 * u * u * q * a[3] + 3 * u * q * q * a[5] + q * q * q * a[7]]); } return P; }      // 세 번 굽은 곡선의 점들
function star(g, x, y, r, n) { g.moveTo(x + r, y); for (var i = 1; i < n * 2; i++) { var an = i * PI / n, rr = i % 2 ? r * 0.28 : r; g.lineTo(x + cos(an) * rr, y + sin(an) * rr); } g.closePath(); }
function bolt1(g, x0, y0, x1, y1, n, amp, sd, w) { var dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / L, ny = dx / L, px = x0, py = y0, i; for (i = 1; i <= n; i++) { var q = i / n, o = i < n ? (hs(i, sd) - 0.5) * 2 * amp : 0, qx = x0 + dx * q + nx * o, qy = y0 + dy * q + ny * o; seg(g, px, py, qx, qy, w, 1); px = qx; py = qy; } }      // 들쭉날쭉한 번개 줄 (지금 path 에 더한다)
function upx(w) { return [w.x * 16 + 8, w.y * 16 + 2]; }      // 맞은 이의 발밑 (그림 좌표)
// 달린 길: 쓴 이 칸에서 c.tiles 를 잇는 꺾인 길 (그림 좌표). along 은 길의 비율 q 자리와 그때의 방향
function route(c) { var P = [[c.o[0] * 16 + 8, c.o[1] * 16 + 4]], T = c.tiles || [], i; for (i = 0; i < T.length; i++) P.push([T[i][0] * 16 + 8, T[i][1] * 16 + 4]); if (P.length < 2) P.push([P[0][0] + cos(c.ang) * 48, P[0][1] + sin(c.ang) * 48]); return P; }
function along(P, q) { var d = max(0, min(1, q)) * (P.length - 1), i = min(P.length - 2, Math.floor(d)), u = d - i, A = P[i], B = P[i + 1]; return [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u, Math.atan2(B[1] - A[1], B[0] - A[0])]; }
// 맞은 이들의 그림 좌표를 모은다
function pts(V, to, dy) { var P = [], i; for (i = 0; i < to.length; i++) { var w = V.vu && V.vu[to[i]]; if (w) P.push([w.x * 16 + 8, w.y * 16 + (dy || 0)]); } return P; }

// ───────── 동키 · 끝없는 수다 / 아직 멀었어?: 줄줄이 터지는 말풍선과 발굽 자국 ─────────
var DK = { bub: '#ffffff', bdk: '#3a3a44', dot: '#5a5a66', hoof: '#6a5a4a', dust: '#c8b898', pop: '#ffd23a' };
// 달린 길을 따라 큰 말풍선이 하나씩 부풀며 튀어 오르고(점 셋, 글자 없음), 발굽 자국이 찍힌다. 마지막 말풍선이 가장 크고 펑 터진다
X.kind('donkey_talk', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var n = p.lean ? 3 : 5, i, a = fade(f, 0.8), B = [];
  for (i = 0; i < n; i++) { var z = out(u01((f - i * 0.08) / 0.15)), last = i === n - 1, Pq = along(p.P, (i + 1) / n), bx = Pq[0], by = Pq[1] - 38 - (i % 2 ? 10 : 0), r = (last ? 17 : 8 + i * 1.4) * z * p.sz, pop = last ? u01((f - 0.62) / 0.15) : 0; if (z > 0 && pop < 1) B.push([bx, by, r * (1 + pop * 0.4), last, pop]); }
  g.globalAlpha = a; g.fillStyle = DK.hoof; g.beginPath(); for (i = 0; i < 8; i++) { var z2 = u01((f - i * 0.04) / 0.1), H = along(p.P, (i + 0.5) / 8), s = i % 2 ? 4 : -4, hx = H[0] - sin(H[2]) * s, hy = H[1] + 2 + cos(H[2]) * s; if (z2 > 0) { disc(g, hx, hy, 3.4, 2.4, 1); } } g.fill();      // 발굽 자국
  [[DK.bdk, 1.12, 1], [DK.bub, 1, 0]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); B.forEach(function (b) { var r = b[2] * C[1]; disc(g, b[0], b[1], r * 1.3, r, 1); pk(g, [b[0] - r * 0.5, b[1] + r * 0.6, b[0] - r * 0.9, b[1] + r * 1.4 + C[2] * 2, b[0] - r * 0.1, b[1] + r * 0.8]); }); g.fill(); });      // 말풍선
  g.fillStyle = DK.dot; g.beginPath(); B.forEach(function (b) { for (var k = -1; k <= 1; k++) disc(g, b[0] + k * b[2] * 0.42, b[1], b[2] * 0.13, b[2] * 0.13, 1); }); g.fill();      // 점 셋
  var lb = B.length && B[B.length - 1]; if (lb && lb[3] && lb[4] > 0) { g.globalAlpha = 1 - lb[4]; g.fillStyle = DK.pop; g.beginPath(); star(g, lb[0], lb[1], lb[2] * 1.6, 10); g.fill(); }
  g.globalAlpha = 1;
} });
function donkey(sid, big) {
  if (!DS.SKILLS[sid]) return;      // 달려 지나가는 기술이라 엔진 박자 그대로
  reg(sid, big, 'donkey', function (c) { c.o = [c.ux, c.uy]; c.dim(1.6).castPose(DK.pop).sfx('taunt'); }, function (c) {
    var L = c.tiles.length * 16;
    c.fx('donkey_talk', { x: c.o[0], y: c.o[1], P: route(c), len: L, sz: big ? 1.3 : 1.1, lean: c.lite, dur: 1.2 });
    c.boom('cav_gallop').shake(big ? 0.34 : 0.24).stop(0.05);
    c.hits(function (x, y, k) { c.at(k * 0.05, function () { c.burst(x, y, [DK.dust, DK.hoof], 4, { spd: 50, up: 40, life: 0.4, size: 2 }); c.sfx('step'); }); }, 6);
    c.at(0.78, function () { c.sfx('shout').shake(big ? 0.34 : 0.24); });
  });
}
donkey('w_donkey', false); donkey('w_donkey_x', true);

// ───────── 버즈 · 멋지게 떨어지기 / 무한한 공간 저 너머로: 펼친 날개 ─────────
var BZ = { wing: '#f4f4f8', wdk: '#8a8aa8', stripe: '#7a3ab8', green: '#5ad84a', red: '#e8303a', star: '#fff6c8', trail: '#c8b8ff' };
// 흰 날개 한 쌍(보라 줄과 초록 끝)이 펼쳐져 별 자취를 끌며 떨어질 자리로 내리꽂힌다 (몸은 그리지 않는다)
X.kind('buzz_wings', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = u01(f / 0.7), op = out(u01(f / 0.15)), tx = p.tx * 16 + 8, ty = p.ty * 16, px = x + (tx - x) * q, py = y - 50 + (ty - y + 40) * q * q - sin(q * PI) * 30, an = Math.atan2(ty - py, tx - px), a = fade(f, 0.72), i, S = p.sz * op;
  if (q > 0.05) { g.globalAlpha = a * 0.6; g.fillStyle = BZ.trail; g.beginPath(); for (i = 0; i < 8; i++) { var z = max(0, q - i * 0.05), sx = x + (tx - x) * z, sy = y - 50 + (ty - y + 40) * z * z - sin(z * PI) * 30; star(g, sx, sy, 6 - i * 0.5, 4); } g.fill(); }      // 별 자취
  if (q >= 1) { g.globalAlpha = 1; return; }
  g.globalAlpha = a; at(g, px, py, an - PI / 2, [S, S], function () {
    for (var s = -1; s <= 1; s += 2) { col(g, BZ.wdk, [0, -6, s * 46, -18, s * 50, -12, s * 44, -4, 0, 4]); col(g, BZ.wing, [0, -5, s * 44, -16, s * 47, -12, s * 42, -6, 0, 2]); col(g, BZ.stripe, [s * 8, -7, s * 34, -14, s * 34, -11, s * 8, -4]); col(g, BZ.green, [s * 42, -16, s * 48, -13, s * 44, -6, s * 40, -9]); col(g, BZ.red, [s * 46, -14, s * 49, -12, s * 47, -10, s * 45, -11]); }      // 날개 · 줄 · 초록 끝 · 빨간 불
    col(g, BZ.wdk, [-6, -8, 6, -8, 5, 8, -5, 8]); col(g, BZ.wing, [-5, -7, 5, -7, 4, 7, -4, 7]); col(g, BZ.green, [-3, -4, 3, -4, 3, -1, -3, -1]);      // 날개 뿌리의 등판
  });
  g.globalAlpha = 1;
} });
function buzz(sid, big) {
  if (!DS.SKILLS[sid]) return;
  reg(sid, big, 'buzz', function (c) { c.dim(1.6).castPose(BZ.stripe).pose('rise', 0.2, 4).sfx('fly_swoop'); c.fx('buzz_wings', { x: c.ux, y: c.uy, tx: c.cx, ty: c.cy, sz: big ? 1.4 : 1.2, dur: 0.58 }); }, function (c) {
    var x = c.cx, y = c.cy;
    c.boom('meteorHit').shake(big ? 0.46 : 0.34).stop(big ? 0.08 : 0.06).light(x, y, 50, BZ.green, 0.7, 0.4);
    c.fx('shock', { x: x, y: y, r0: 6, r: big ? 56 : 46, w: 5, c: BZ.wing, dust: BZ.stripe, dur: 0.5 }); c.fx('crack', { x: x, y: y + 0.2, r: big ? 34 : 28, n: 9, c: BZ.stripe, dur: 2 });
    c.burst(x, y - 0.4, [BZ.star, BZ.green, BZ.stripe, BZ.wing], big ? 18 : 12, { spd: 90, up: 60, life: 0.6, size: 3 });
    c.at(0.2, function () { c.sfx('shield'); });
  });
}
buzz('w_buzz', false); buzz('w_buzz_x', true);

// ───────── 인크레더블 · 아빠의 한 방 / 가족이 먼저다: 들어 올려 내리찍는 자동차 ─────────
var IN = { car: '#3a6ac8', cdk: '#1a2a5a', glass: '#bfe0ff', tire: '#1a1a1e', hub: '#c8ccd4', red: '#e8402a', dust: '#c8b898', road: '#5a5650' };
// 둥근 자동차 한 대가 뒤집힌 채 높이 들렸다가 쓴 이 둘레에 쾅 내리찍히고, 땅이 갈라진다 (사람은 그리지 않는다)
X.kind('incred_car', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var up = out(u01(f / p.tq)), dn = Math.pow(u01((f - p.tq) / 0.1), 2), a = fade(f, 0.8), h = up * 50 * (1 - dn), S = p.sz, sq = dn >= 1 ? 1 - 0.25 * (1 - u01((f - p.tq - 0.1) / 0.15)) : 1, rot = PI * (0.5 + 0.5 * up) * (1 - dn) + PI * dn;
  g.globalAlpha = a * 0.3; ball(g, '#000', x, y + 6, 40 * S * (0.6 + 0.4 * dn), 9 * S);
  g.globalAlpha = a; at(g, x, y - 12 - h, rot, [S, S * sq], function () {
    col(g, IN.cdk, [-38, 6, -36, -6, -24, -10, -14, -24, 14, -24, 24, -10, 38, -6, 40, 6]); col(g, IN.car, [-36, 4, -34, -5, -22, -8, -13, -21, 13, -21, 22, -8, 36, -5, 38, 4]);      // 둥근 차체
    col(g, IN.glass, [-11, -19, -1, -19, -1, -9, -19, -9]); col(g, IN.glass, [2, -19, 11, -19, 18, -9, 2, -9]);      // 창
    col(g, IN.red, [33, -4, 38, -4, 38, 0, 33, 0]); [-22, 22].forEach(function (wx) { ball(g, IN.tire, wx, 6, 8); ball(g, IN.hub, wx, 6, 3.6); });      // 등과 바퀴
  });
  g.globalAlpha = 1;
} });
function incred(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.32; wait(sid, T);
  reg(sid, big, 'incredible', function (c) { c.dim(T + 1.2).castPose(IN.red).pose('rise', T, 3).sfx('quakeHit'); c.fx('incred_car', { x: c.ux, y: c.uy, sz: big ? 1.15 : 0.95, tq: T / (T + 0.8), dur: T + 0.8 }); }, function (c) {
    c.boom('meteorHit').shake(big ? 0.5 : 0.4).stop(big ? 0.1 : 0.08).light(c.ux, c.uy, 56, IN.red, 0.7, 0.4);
    c.fx('shock', { x: c.ux, y: c.uy, r0: 10, r: big ? 60 : 50, w: 6, c: IN.dust, dust: IN.road, dur: 0.55 }); c.fx('crack', { x: c.ux, y: c.uy + 0.2, r: big ? 40 : 32, n: 10, c: IN.road, dur: 2.4 });
    c.burst(c.ux, c.uy, [IN.dust, IN.road, IN.glass, IN.car], big ? 20 : 14, { spd: 100, up: 80, grav: 160, life: 0.7, size: 3 });
    c.hits(function (x, y) { c.burst(x, y, [IN.dust, IN.road], 4, { spd: 60, up: 50, grav: 150, life: 0.5, size: 2 }); }, 8);
  });
}
incred('w_incredible', false); incred('w_incredible_x', true);

// ───────── 주디 · 당근 펜 / 누구나 뭐든 될 수 있어: 당근 펜과 소리 물결 ─────────
var JD = { car: '#ff8a2a', cdk: '#a84a0a', leaf: '#5ac83a', ldk: '#2a7a1a', rec: '#e8243a', wave: '#ffd27a', wdk: '#c88a2a' };
// 큰 당근 모양 펜이 서서 빨간 불을 깜빡이고, 적에게로 굵은 소리 물결이 겹겹이 퍼져 나간다
X.kind('judy_pen', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = U.follow(V, p), e = out(u01(f / 0.2)), a = fade(f, 0.82), bl = Math.floor(time * 6) % 2, px = x + p.s * 14, py = y - 4, an = Math.atan2(t[1] - 8 - (py - 20), t[0] - px), i;
  for (i = 0; i < 4; i++) { var q = u01((f - 0.2 - i * 0.1) / 0.35); if (q <= 0 || q >= 1) continue; var d = 20 + q * (Math.sqrt((t[0] - px) * (t[0] - px) + (t[1] - py) * (t[1] - py)) - 10), r = 10 + q * 14; g.globalAlpha = a * (1 - q * 0.6); g.lineCap = 'round'; [[JD.wdk, 7], [JD.wave, 4]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); g.arc(px + cos(an) * d * 0.2, py - 20 + sin(an) * d * 0.2, d * 0.85, an - r / d * 2.2, an + r / d * 2.2); g.stroke(); }); g.lineCap = 'butt'; }      // 소리 물결
  g.globalAlpha = a; at(g, px, py, 0.25 * p.s, [p.sz * e, p.sz * e], function () {
    col(g, JD.cdk, [-9, -34, 9, -34, 4, 4, 0, 10, -4, 4]); col(g, JD.car, [-7.6, -33, 7.6, -33, 3, 3, 0, 8, -3, 3]); g.fillStyle = JD.cdk; g.beginPath(); for (var j = 0; j < 4; j++) pk(g, [-6 + j * 0.8, -24 + j * 7, 2 - j * 0.5, -25 + j * 7, 1 - j * 0.5, -23.6 + j * 7, -6 + j * 0.8, -22.6 + j * 7]); g.fill();      // 당근 몸과 주름
    col(g, JD.ldk, [-2, -34, -10, -50, -4, -48, 0, -40, 4, -50, 10, -46, 2, -34]); col(g, JD.leaf, [-1, -35, -8, -48, -3, -46, 0, -39, 4, -48, 8, -45, 1, -35]);      // 잎
    ball(g, bl ? JD.rec : JD.cdk, 0, -26, 3.4); ball(g, '#fff', -1, -27, 1);      // 녹음 불
  });
  g.globalAlpha = 1;
} });
function judy(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.34; wait(sid, T);
  reg(sid, big, 'judy', function (c) { var t = tgt(c), s = t.x < c.ux ? -1 : 1; c.dim(T + 1.2).castPose(JD.car).sfx('tap'); c.fx('judy_pen', { x: c.ux, y: c.uy, s: s, tid: t.id, lx: t.x, ly: t.y, sz: big ? 1.6 : 1.4, dur: T + 1.0 }); c.at(0.2, function () { c.sfx('airTap'); }); }, function (c) {
    var t = tgt(c);
    c.boom('airReply').shake(big ? 0.4 : 0.3).stop(big ? 0.07 : 0.05).light(t.x, t.y, 40, JD.wave, 0.7, 0.35);
    c.fx('shock', { x: t.x, y: t.y, r0: 4, r: big ? 44 : 34, w: 4, c: JD.wave, dust: JD.cdk, dur: 0.45 });
    c.burst(t.x, t.y - 0.4, [JD.wave, JD.car, JD.leaf], big ? 14 : 10, { spd: 80, up: 40, life: 0.5, size: 2 });
  });
}
judy('w_judy', false); judy('w_judy_x', true);

// ───────── 닉 · 발바닥 얼음과자 / 그걸 사기라고 해: 발바닥 얼음과자 ─────────
var NK = { pop: '#e8304a', pdk: '#7a0a1a', plt: '#ff8aa0', stick: '#e8c88a', sdk: '#a8884a', ice: '#bfe8ff', idk: '#5aa8d8' };
// 발바닥 모양의 큰 빨간 얼음과자가 빙글빙글 날아가 적에게 부딪혀 얼음 조각으로 부서진다
X.kind('nick_pop', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), q = u01(f / 0.5), sx = p.sx * 16 + 8, sy = p.sy * 16 - 10, px = sx + (t[0] - sx) * q, py = sy + (t[1] - 10 - sy) * q - sin(q * PI) * 36, br = u01((f - 0.5) / 0.35), a = fade(f, 0.82), i;
  if (q < 1) { g.globalAlpha = a; at(g, px, py, V.calmN ? 0.4 : q * 10, [p.sz, p.sz], function () {
    col(g, NK.sdk, [-2, 10, 2, 10, 2, 26, -2, 26]); col(g, NK.stick, [-1.2, 10, 1.2, 10, 1.2, 25, -1.2, 25]);      // 막대
    ball(g, NK.pdk, 0, 0, 13, 12); ball(g, NK.pop, 0, -0.6, 11.6, 10.6); ball(g, NK.plt, -4, -4, 3, 2.4);      // 발바닥
    g.fillStyle = NK.pdk; g.beginPath(); [[-10, -14], [-3.4, -18], [3.4, -18], [10, -14]].forEach(function (v) { disc(g, v[0], v[1], 5, 5.4, 1); }); g.fill(); g.fillStyle = NK.pop; g.beginPath(); [[-10, -14], [-3.4, -18], [3.4, -18], [10, -14]].forEach(function (v) { disc(g, v[0], v[1], 4, 4.4, 1); }); g.fill();      // 발가락 넷
  }); }
  if (br > 0 && br < 1) { g.globalAlpha = 1 - br; [[NK.idk, 1.25], [NK.ice, 1]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); for (i = 0; i < 12; i++) { var an = i / 12 * PI * 2 + hs(i, 2), r = 6 + out(br) * (30 + hs(i, 4) * 20), cx = t[0] + cos(an) * r, cy = t[1] - 10 + sin(an) * r * 0.7 + br * br * 20, z = (4 + hs(i, 6) * 4) * C[1]; pk(g, [cx, cy - z, cx + z * 0.7, cy, cx, cy + z * 0.8, cx - z * 0.6, cy]); } g.fill(); }); g.fillStyle = NK.pop; g.beginPath(); for (i = 0; i < 6; i++) { var an2 = i * 1.05 + 0.4, r2 = 8 + out(br) * 26; disc(g, t[0] + cos(an2) * r2, t[1] - 10 + sin(an2) * r2 * 0.7, 3.4, 3, 1); } g.fill(); }      // 얼음 조각과 빨간 조각
  g.globalAlpha = 1;
} });
function nick(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.3; wait(sid, T);
  reg(sid, big, 'nick', function (c) { c.dim(T + 1.0).castPose(NK.pop).pose('back', T, 2).sfx('swoosh'); }, function (c) {
    var t = tgt(c);
    c.fx('nick_pop', { sx: c.ux, sy: c.uy, tid: t.id, lx: t.x, ly: t.y, sz: big ? 1.7 : 1.4, dur: 1.0 });
    c.at(0.48, function () { c.boom('iceBreak').shake(big ? 0.42 : 0.32).stop(0.06).light(t.x, t.y, 44, NK.ice, 0.7, 0.35); c.fx('shock', { x: t.x, y: t.y, r0: 4, r: big ? 42 : 34, w: 4, c: NK.ice, dust: NK.idk, dur: 0.45 }); });
  });
}
nick('w_nick', false); nick('w_nick_x', true);

// ───────── 엘라스티걸 · 쭉 뻗는 주먹 / 엄마는 다 본다: 쭉 늘어나는 고무 띠 ─────────
var EL = { band: '#e8302a', bdk: '#7a0a10', blt: '#ff8a6a', snap: '#ffd23a' };
// 가는 빨간 고무 띠가 쓴 이와 적 다섯을 별 모양으로 한 번에 잇고, 팽팽해졌다가 끝에 한꺼번에 튕겨 돌아온다 (가장자리에 밝은 빛줄)
X.kind('elasti_band', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var P = pts(V, p.to, -8), i, a = fade(f, 0.85), sy = y - 12, q = out(u01(f / 0.3)), tn = out(u01((f - 0.3) / 0.15)), sn = u01((f - 0.62) / 0.14), z = sn > 0 ? 1 - out(sn) : q, sag = 18 * (1 - tn);
  P.sort(function (A, B) { return Math.atan2(A[1] - sy, A[0] - x) - Math.atan2(B[1] - sy, B[0] - x); });
  var E = P.map(function (pt) { return [x + (pt[0] - x) * z, sy + (pt[1] - sy) * z]; }); if (!E.length) return;
  g.globalAlpha = a; g.lineCap = 'round'; g.lineJoin = 'round';
  [[EL.bdk, 5], [EL.band, 3.4], [EL.blt, 1]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath();
    E.forEach(function (e) { g.moveTo(x, sy); g.quadraticCurveTo((x + e[0]) / 2, (sy + e[1]) / 2 + sag, e[0], e[1]); });      // 쓴 이에게서 적마다 (별의 살)
    for (var k = 0; k < E.length; k++) { var A = E[k], B = E[(k + 2) % E.length]; if (E.length < 3) break; g.moveTo(A[0], A[1]); g.quadraticCurveTo((A[0] + B[0]) / 2, (A[1] + B[1]) / 2 + sag * 0.6, B[0], B[1]); }      // 적끼리 하나 건너 이어 별 모양
    g.stroke(); });
  g.lineCap = 'butt'; g.lineJoin = 'miter';
  g.fillStyle = EL.band; g.beginPath(); E.forEach(function (e) { disc(g, e[0], e[1], 4, 3.4, 1); }); g.fill();
  if (sn > 0 && sn < 1) { g.globalAlpha = 1 - sn; g.fillStyle = EL.snap; g.beginPath(); P.forEach(function (pt) { star(g, pt[0], pt[1], 6 + 12 * sn, 6); }); star(g, x, sy, 8 + 14 * sn, 6); g.fill(); }      // 한꺼번에 튕겨 돌아온다
  g.globalAlpha = 1;
} });
function elasti(sid, big) {
  if (!DS.SKILLS[sid]) return;      // 여럿을 치는 기술이라 엔진 박자 그대로
  reg(sid, big, 'elasti', function (c) { c.dim(1.8).castPose(EL.band).sfx('hf_rubber'); }, function (c) {
    var to = []; c.hits(function (x, y, k, u) { if (u) to.push(u.id); }, 5);
    c.fx('elasti_band', { x: c.ux, y: c.uy, to: to, dur: 1.2 });
    c.at(0.4, function () { c.sfx('hf_rubber').shake(0.14); });
    c.at(0.75, function () { c.boom(big ? 'slam' : 'punch').shake(big ? 0.38 : 0.28).stop(0.06); c.hits(function (x, y) { c.burst(x, y - 0.4, [EL.band, EL.snap], 4, { spd: 60, up: 30, life: 0.4, size: 2 }); }, 5); });
  });
}
elasti('w_elasti', false); elasti('w_elasti_x', true);

// ───────── 퀵실버 · 멈춘 부엌 / 노래 한 곡 안에: 공중에 멈춘 물방울 ─────────
var QS = { drop: '#bfe8ff', ddk: '#4a8ad8', dlt: '#ffffff', silver: '#e8ecf4', sdk: '#8a94a8', blue: '#6ab8ff' };
// 둘레에 큰 물방울들이 공중에 멈춰 떠 있고, 은빛 줄 하나가 적들 사이를 지그재그로 꿰뚫는다. 끝에 물방울이 한꺼번에 떨어지며 튄다
X.kind('qs_drops', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var P = pts(V, p.to, -10), cx = 0, cy = 0, i, a = fade(f, 0.85), fall = u01((f - 0.7) / 0.2), D = [];
  P.forEach(function (q) { cx += q[0]; cy += q[1]; }); var n = max(1, P.length); cx /= n; cy /= n;
  for (i = 0; i < (p.lean ? 8 : 14); i++) { var dx = cx + (hs(i, 2) - 0.5) * 140, dy = cy - 10 + (hs(i, 4) - 0.5) * 70 + fall * fall * 40, r = (2.4 + hs(i, 6) * 2.8) * p.sz; D.push([dx, dy, r]); }
  if (fall < 1) { g.globalAlpha = a * (1 - fall) * 0.9; [[QS.ddk, 1.25], [QS.drop, 1]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); D.forEach(function (d) { var r = d[2] * C[1]; g.moveTo(d[0], d[1] - r * 1.6); g.quadraticCurveTo(d[0] + r, d[1] - r * 0.2, d[0] + r, d[1] + r * 0.2); g.arc(d[0], d[1] + r * 0.2, r, 0, PI); g.quadraticCurveTo(d[0] - r, d[1] - r * 0.2, d[0], d[1] - r * 1.6); g.closePath(); }); g.fill(); }); g.fillStyle = QS.dlt; g.beginPath(); D.forEach(function (d) { disc(g, d[0] - d[2] * 0.35, d[1], d[2] * 0.25, d[2] * 0.35, 1); }); g.fill(); }      // 멈춘 물방울 (빛 한 점)
  else { g.globalAlpha = a; g.fillStyle = QS.drop; g.beginPath(); D.forEach(function (d) { disc(g, d[0], d[1] + 6, d[2] * 1.4, d[2] * 0.4, 1); }); g.fill(); }      // 떨어져 튄 자국
  var Q = [[x, y - 10]].concat(P), q = out(u01((f - 0.1) / 0.45)) * (Q.length - 1), tr = u01((f - 0.55) / 0.3);
  if (Q.length > 1 && tr < 1) { g.globalAlpha = a * (1 - tr); g.lineCap = 'round'; g.lineJoin = 'round'; [[QS.sdk, 8], [QS.silver, 4.6], [QS.dlt, 1.4]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); g.moveTo(Q[0][0], Q[0][1]); for (var j = 1; j < Q.length; j++) { var z = min(1, q - j + 1); if (z <= 0) break; g.lineTo(Q[j - 1][0] + (Q[j][0] - Q[j - 1][0]) * z, Q[j - 1][1] + (Q[j][1] - Q[j - 1][1]) * z); } g.stroke(); }); g.lineCap = 'butt'; g.lineJoin = 'miter'; }      // 은빛 지그재그 줄
  g.globalAlpha = 1;
} });
function qsilver(sid, big) {
  if (!DS.SKILLS[sid]) return;      // 여럿을 치는 기술이라 엔진 박자 그대로
  reg(sid, big, 'quicksilver', function (c) { c.dim(1.9).castPose(QS.silver).sfx('blink'); if (big) c.wash(QS.ddk, 0.06, 0.7); }, function (c) {
    var to = []; c.hits(function (x, y, k, u) { if (u) to.push(u.id); }, 4);
    c.fx('qs_drops', { x: c.ux, y: c.uy, to: to, sz: big ? 1.4 : 1.15, lean: c.lite, dur: 1.4 });
    c.hits(function (x, y, k) { c.at(0.1 + k * 0.1, function () { c.sfx('swoosh'); c.burst(x, y - 0.4, [QS.silver, QS.blue], 4, { spd: 60, up: 20, life: 0.3, size: 2 }); }); }, 4);
    c.at(1.0, function () { c.boom('water').shake(big ? 0.34 : 0.24).stop(0.05); });
  });
}
qsilver('w_quicksilver', false); qsilver('w_quicksilver_x', true);

// ───────── 대시 · 물 위 달리기 / 엄마 몰래 전력 질주: 물 위로 갈라지는 물살 ─────────
var DH = { water: '#3a9ad8', wdk: '#1a5a9a', foam: '#e8f6ff', red: '#e8302a' };
// 달린 길 양옆으로 흰 물보라 두 줄이 갈라져 솟고, 길 위에 붉은 잔상 줄 셋, 끝에서 미끄러지며 멈추는 큰 물보라
X.kind('dash_wake', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = out(u01(f / 0.45)), a = fade(f, 0.75), P = p.P, H = along(P, q), i, n = 8, stop = u01((f - 0.42) / 0.45);
  g.globalAlpha = a; [[DH.water, 1.25], [DH.foam, 1]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); for (i = 0; i < n; i++) { var z = (i + 0.5) / n; if (z > q) break; var F = along(P, z), age = u01((f - z * 0.45) / 0.45), h = (8 + hs(i, 3) * 5) * (1 - age) * p.sz * C[1], nx = -sin(F[2]), ny = cos(F[2]); if (h < 1) continue; for (var s = -1; s <= 1; s += 2) { var bx = F[0] + nx * s * (10 + age * 6), by = F[1] + ny * s * (5 + age * 3); pk(g, [bx - 5 * C[1], by, bx - 3 + nx * s * 4, by - h, bx + nx * s * 2, by - h * 0.55, bx + 3 + nx * s * 5, by - h * 0.9, bx + 5 * C[1], by]); } } g.fill(); });      // 길 양옆으로 갈라져 솟는 흰 물보라 두 줄
  g.globalAlpha = a * (1 - stop * 0.6); g.lineCap = 'round'; g.strokeStyle = DH.red; for (var k = -1; k <= 1; k++) { g.lineWidth = 2.4 - abs(k) * 0.6; g.beginPath(); for (i = 0; i <= 20; i++) { var z2 = i / 20 * q, R = along(P, z2), off = k * 5; g[i ? 'lineTo' : 'moveTo'](R[0] - sin(R[2]) * off, R[1] - 8 + cos(R[2]) * off * 0.6); } g.stroke(); } g.lineCap = 'butt';      // 길 위에 남는 붉은 잔상 줄 셋
  if (stop > 0 && stop < 1) { var E = along(P, 1), R2 = (16 + 40 * out(stop)) * p.sz; g.globalAlpha = a * (1 - stop); [[DH.water, 1.15], [DH.foam, 1]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); for (i = 0; i < 9; i++) { var an = PI + E[2] + (i - 4) * 0.28, r = R2 * C[1] * (0.7 + 0.3 * hs(i, 7)), ex = E[0] + cos(an) * r * 0.5, ey = E[1] - 6 + sin(an) * r * 0.3 - r * 0.5 * (1 - abs(i - 4) / 5); pk(g, [E[0] - 4, E[1], ex, ey, E[0] + 4, E[1]]); } g.fill(); }); }      // 끝에서 미끄러지며 멈추는 큰 물보라
  g.globalAlpha = 1;
} });
function dash(sid, big) {
  if (!DS.SKILLS[sid]) return;      // 달려 지나가는 기술이라 엔진 박자 그대로
  reg(sid, big, 'dash', function (c) { c.o = [c.ux, c.uy]; c.dim(1.5).castPose(DH.water).sfx('zap'); }, function (c) {
    c.fx('dash_wake', { x: c.o[0], y: c.o[1], P: route(c), sz: big ? 1.3 : 1.1, dur: 1.1 });
    c.boom('water').shake(big ? 0.36 : 0.26).stop(0.05);
    c.hits(function (x, y, k) { c.at(k * 0.05, function () { c.burst(x, y, [DH.foam, DH.water], 6, { spd: 60, up: 70, grav: 160, life: 0.5, size: 2 }); c.sfx('mar_splash'); }); }, 6);
  });
}
dash('w_dash', false); dash('w_dash_x', true);

// ───────── 제시 · 요들 돌진 / 요들 대합창: 올가미 밧줄 ─────────
var JS = { rope: '#c89a5a', rdk: '#6a4a24', hat: '#d8302a', hdk: '#7a0a10', note: '#ffd23a', dust: '#c8b898' };
// 머리 위에서 크게 돌던 올가미가 달린 길 끝으로 날아가 맞은 이들을 한꺼번에 감아 조인다. 빨간 모자가 높이 튀어 오른다
X.kind('jessie_lasso', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var sp = u01(f / 0.35), th = out(u01((f - 0.35) / 0.2)), ti = out(u01((f - 0.6) / 0.12)), a = fade(f, 0.82), P = pts(V, p.to, -6), cx = 0, cy = 0, i, rot = V.calmN ? 0 : f * 30;
  P.forEach(function (q) { cx += q[0]; cy += q[1]; }); var n = max(1, P.length); cx = P.length ? cx / n : x + cos(p.a) * p.len; cy = P.length ? cy / n : y + sin(p.a) * p.len;
  var R = (th < 1 ? 26 : 26 + 30 * (P.length > 1 ? 1 : 0.4)) * p.sz * (1 - ti * 0.45), lx = x + (cx - x) * th, ly = y - 30 + (cy - y + 30) * th, ry = th < 1 ? R * 0.35 : R * 0.45;
  g.globalAlpha = a; g.lineCap = 'round'; [[JS.rdk, 5], [JS.rope, 3]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); g.moveTo(x, y - 12); g.quadraticCurveTo((x + lx) / 2, min(y, ly) - 30, lx - R, ly); g.moveTo(lx + R, ly); g.ellipse(lx, ly, R, ry, 0, 0, PI * 2); g.stroke(); }); g.lineCap = 'butt';      // 밧줄과 올가미
  g.strokeStyle = JS.rdk; g.lineWidth = 1; g.beginPath(); for (i = 0; i < 10; i++) { var an = i / 10 * PI * 2 + rot * 0.1; g.moveTo(lx + cos(an) * R - 1.4, ly + sin(an) * ry); g.lineTo(lx + cos(an) * R + 1.4, ly + sin(an) * ry - 1.4); } g.stroke();      // 새끼줄 무늬
  var hq = u01((f - 0.08) / 0.7); if (hq < 1) { var hx = x - 10 + hq * 20, hy = y - 30 - sin(hq * PI) * 50; at(g, hx, hy, V.calmN ? 0 : hq * 8, [1.6, 1.6], function () { col(g, JS.hdk, [-12, 2, 12, 2, 10, 4.6, -10, 4.6]); col(g, JS.hat, [-11, 1, 11, 1, 9, 3.6, -9, 3.6]); col(g, JS.hat, [-6, 1, -5, -7, 0, -9, 5, -7, 6, 1]); col(g, JS.hdk, [-6, -1.6, 6, -1.6, 6, 0.4, -6, 0.4]); }); }      // 튀어 오르는 빨간 모자
  g.globalAlpha = 1;
} });
function jessie(sid, big) {
  if (!DS.SKILLS[sid]) return;      // 달려 지나가는 기술이라 엔진 박자 그대로
  reg(sid, big, 'jessie', function (c) { c.o = [c.ux, c.uy]; c.dim(1.6).castPose(JS.hat).sfx('chant'); }, function (c) {
    var to = []; c.hits(function (x, y, k, u) { if (u) to.push(u.id); }, 6);
    c.fx('jessie_lasso', { x: c.o[0], y: c.o[1], a: c.ang, len: c.tiles.length * 16, to: to, sz: big ? 1.3 : 1.1, dur: 1.2 });
    c.boom('cav_gallop').shake(big ? 0.34 : 0.24).stop(0.05);
    c.at(0.72, function () { c.sfx('hf_whip').shake(big ? 0.36 : 0.26); c.hits(function (x, y) { c.burst(x, y - 0.4, [JS.rope, JS.note, JS.dust], 5, { spd: 50, up: 40, life: 0.5, size: 2 }); }, 6); });
  });
}
jessie('w_jessie', false); jessie('w_jessie_x', true);

// ───────── 시푸 사부 · 작은 몸의 가르침 / 내면의 기: 복숭아 꽃잎과 지팡이 ─────────
var SF = { petal: '#ffb8c8', pdk: '#e86a8a', staff: '#a8784a', sdk: '#5a3a1a', jade: '#5ad8a0', jdk: '#1a8a5a', ink: '#2a1a14' };
// 네 번의 발차기마다 적 둘레에 분홍 꽃잎이 소용돌이로 흩날리고, 마지막에 긴 나무 지팡이 끝이 내리찍혀 옥빛 고리가 퍼진다
X.kind('shifu_petals', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), a = fade(f, 0.7), i, n = p.lean ? 8 : 14;
  [[SF.pdk, 1.3], [SF.petal, 1]].forEach(function (C) { g.globalAlpha = a; g.fillStyle = C[0]; g.beginPath(); for (i = 0; i < n; i++) { var an = i / n * PI * 2 + f * 9 * (i % 2 ? 1 : -1), r = 10 + f * 40 + hs(i, 3) * 10, px = t[0] + cos(an) * r, py = t[1] - 10 + sin(an) * r * 0.55, z = 4 * C[1], b = an + PI / 2; g.moveTo(px - cos(b) * z, py - sin(b) * z); g.quadraticCurveTo(px - sin(b) * z * 0.7, py + cos(b) * z * 0.7, px + cos(b) * z, py + sin(b) * z); g.quadraticCurveTo(px + sin(b) * z * 0.7, py - cos(b) * z * 0.7, px - cos(b) * z, py - sin(b) * z); g.closePath(); } g.fill(); });      // 꽃잎
  g.globalAlpha = 1;
} });
X.kind('shifu_staff', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), q = out(u01(f / 0.15)), a = fade(f, 0.6), rg = u01((f - 0.15) / 0.5), an = -PI / 2 - p.s * (1 - q) * 1.2, ex = t[0], ey = t[1] - 4, L = 70 * p.sz;
  g.globalAlpha = a; at(g, ex, ey, an + PI, 1, function () { col(g, SF.sdk, [-L, -3.6, 0, -2.6, 0, 2.6, -L, 3.6]); col(g, SF.staff, [-L, -2.4, 0, -1.6, 0, 1.6, -L, 2.4]); col(g, SF.sdk, [-L - 6, -5, -L + 4, -5, -L + 4, 5, -L - 6, 5]); g.fillStyle = SF.ink; g.fillRect(-L * 0.4, -3, 2, 6); g.fillRect(-L * 0.6, -3, 2, 6); });      // 긴 나무 지팡이 (끝이 아래로)
  if (rg > 0 && rg < 1) { g.globalAlpha = 1 - rg; g.strokeStyle = SF.jade; g.lineWidth = 6 * (1 - rg) + 1; g.beginPath(); g.ellipse(ex, ey + 4, 10 + rg * 60 * p.sz, (10 + rg * 60 * p.sz) * 0.4, 0, 0, PI * 2); g.stroke(); g.strokeStyle = SF.jdk; g.lineWidth = 2; g.beginPath(); g.ellipse(ex, ey + 4, 6 + rg * 40 * p.sz, (6 + rg * 40 * p.sz) * 0.4, 0, 0, PI * 2); g.stroke(); }      // 옥빛 고리
  g.globalAlpha = 1;
} });
function shifu(sid, big) {
  if (!DS.SKILLS[sid]) return; var B = DS.SKILLS[sid].beats;
  reg(sid, big, 'shifu', function (c) { c.dim(B[4] + 0.9).castPose(SF.jade).pose('hop', 0.1, 4).sfx('leap'); var t = tgt(c); c.fx('shifu_petals', { tid: t.id, lx: t.x, ly: t.y, lean: c.lite, dur: B[4] + 0.6 }); }, function (c, i) {
    var t = tgt(c), last = i === B.length - 1;
    if (!last) { c.sfx('kick').shake(0.16).stop(0.02); c.burst(t.x, t.y - 0.6, [SF.petal, SF.pdk], 4, { spd: 70, up: 30, life: 0.35, size: 2 }); c.fx('shock', { x: t.x, y: t.y, r0: 2, r: 14 + i * 4, w: 2, c: SF.petal, dust: SF.pdk, dur: 0.25 }); return; }
    c.fx('shifu_staff', { tid: t.id, lx: t.x, ly: t.y, s: t.x >= c.ux ? 1 : -1, sz: big ? 1.3 : 1.1, dur: 0.9 });
    c.at(0.12, function () { c.boom('mon_judge').shake(big ? 0.44 : 0.34).stop(big ? 0.09 : 0.07).light(t.x, t.y, 50, SF.jade, 0.7, 0.4); c.burst(t.x, t.y - 0.4, [SF.jade, SF.petal, SF.staff], big ? 16 : 10, { spd: 90, up: 50, life: 0.5, size: 3 }); c.fx('crack', { x: t.x, y: t.y + 0.2, r: big ? 30 : 24, n: 8, c: SF.jdk, dur: 2 }); });
  });
}
shifu('w_shifu', false); shifu('w_shifu_x', true);
})();
