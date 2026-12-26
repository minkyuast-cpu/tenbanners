// 명품 필살기 (x): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   열 명의 한 장면: 큰 거미줄(피토) · 뿔 투구와 환영(로키) · 엇갈린 두 칼(데드풀) · 꽃의 가스와 상자 주먹(조커) · 번개 고리(플래시)
//   · 채찍과 발톱(캣우먼) · 광선총과 둥근 배(한 솔로) · 쇠 창 한 바퀴(만달로리안) · 제트팩 비행(보바 펫) · 깃털 모자와 큰 눈(장화 신은 고양이).
//   가슴 문양, 로고, 글자는 그리지 않는다.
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
function upx(w) { return [w.x * 16 + 8, w.y * 16 + 2]; }      // 맞은 이의 발밑 (그림 좌표)

// ───────── 피토 · 거미줄 범벅 / 찌릿한 예감: 큰 거미줄 ─────────
var PI_ = { web: '#f4f6ff', dim: '#8a93b8', red: '#e8303a', blue: '#2a54c8', zap: '#fff27a' };
// 쓴 이를 가운데로 둘레 3칸을 덮는 큰 거미줄: 바큇살과 처진 고리
X.kind('pito_web', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.22)), a = fade(f, 0.62), R = p.sz * e, n = 12, i, j;
  g.globalAlpha = a; g.lineCap = 'round';
  [[PI_.dim, 2.6], [PI_.web, 1.3]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath();
    for (i = 0; i < n; i++) { var an = i / n * PI * 2 + 0.13; g.moveTo(x, y); g.lineTo(x + cos(an) * R, y + sin(an) * R * 0.62); }
    for (j = 1; j <= 4; j++) { var r = R * j / 4.3; for (i = 0; i <= n; i++) { var a0 = i / n * PI * 2 + 0.13, a1 = (i + 1) / n * PI * 2 + 0.13, am = (a0 + a1) / 2; if (!i) g.moveTo(x + cos(a0) * r, y + sin(a0) * r * 0.62); if (i < n) g.quadraticCurveTo(x + cos(am) * r * 0.86, y + sin(am) * r * 0.86 * 0.62, x + cos(a1) * r, y + sin(a1) * r * 0.62); } }
    g.stroke(); });
  g.lineCap = 'butt'; g.fillStyle = PI_.web; disc(g, x, y, 5 * e, 3.4 * e); g.fill();
  g.globalAlpha = 1;
} });
// 맞은 이를 감싼 거미줄 뭉치와 쓴 이에게서 뻗은 줄
X.kind('pito_net', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = fade(f, 0.6), i, P = [];
  for (i = 0; i < p.to.length; i++) { var w = V.vu && V.vu[p.to[i]]; if (w) P.push(upx(w)); }
  g.globalAlpha = a * 0.8; g.strokeStyle = PI_.web; g.lineWidth = 1; g.beginPath(); P.forEach(function (q) { g.moveTo(x, y - 8); g.lineTo(q[0], q[1] - 8); }); g.stroke();
  g.globalAlpha = a * 0.35; g.fillStyle = PI_.web; g.beginPath(); P.forEach(function (q) { disc(g, q[0], q[1] - 6, 9, 9, 1); }); g.fill(); g.globalAlpha = a;      // 옅은 뭉치 (맞은 이가 비쳐 보이게)
  g.strokeStyle = PI_.web; g.lineWidth = 1; g.beginPath(); P.forEach(function (q) { for (var j = 0; j < 4; j++) { var an = j * PI / 4; g.moveTo(q[0] - cos(an) * 7, q[1] - 6 - sin(an) * 7); g.lineTo(q[0] + cos(an) * 7, q[1] - 6 + sin(an) * 7); } }); g.stroke();
  g.globalAlpha = 1;
} });
// 찌릿한 예감 (각성): 머리 둘레에 꺾인 떨림 줄
X.kind('pito_sense', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = fade(f, 0.5) * min(1, f * 6), i, q = V.calmN ? 0 : Math.floor(time * 18);
  g.globalAlpha = a; g.fillStyle = PI_.zap; g.beginPath();
  for (i = 0; i < 6; i++) { var an = -PI / 2 + (i - 2.5) * 0.42, r0 = 12 + hs(i, q) * 3, r1 = 26 + hs(i + 9, q) * 6, mx = (r0 + r1) / 2; seg(g, x + cos(an) * r0, y - 14 + sin(an) * r0, x + cos(an + 0.16) * mx, y - 14 + sin(an + 0.16) * mx, 2.4, 1); seg(g, x + cos(an + 0.16) * mx, y - 14 + sin(an + 0.16) * mx, x + cos(an) * r1, y - 14 + sin(an) * r1, 2.4, 1); }
  g.fill(); g.globalAlpha = 1;
} });
function pito(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.32; wait(sid, T);
  reg(sid, big, 'pito', function (c) {
    c.dim(T + 1.1).castPose(PI_.red).pose('sink', T, 3).sfx('swoosh');
    if (big) { c.fx('pito_sense', { x: c.ux, y: c.uy, dur: T + 0.3 }); c.sfx('zap'); }
  }, function (c) {
    var to = []; c.hits(function (x, y, k, u) { if (u) to.push(u.id); }, 10);
    c.pose('rise', 0.2, 4).boom('whirl').shake(big ? 0.38 : 0.28).stop(big ? 0.07 : 0.05);
    c.fx('pito_web', { x: c.ux, y: c.uy, sz: big ? 70 : 60, dur: big ? 1.3 : 1.1 });
    c.fx('pito_net', { x: c.ux, y: c.uy, to: to, dur: big ? 1.2 : 1.0 });
    c.fx('shock', { x: c.ux, y: c.uy, r0: 6, r: big ? 56 : 48, w: 3, c: PI_.web, dust: PI_.dim, dur: 0.45 });
    c.hits(function (x, y) { c.burst(x, y - 0.4, [PI_.web, PI_.dim, PI_.red], 4, { spd: 40, up: 30, life: 0.5, size: 2 }); }, 8);
  });
}
pito('w_pito', false); pito('w_pito_x', true);

// ───────── 로키 · 가짜가 둘 / 이번에도 살아 있다: 뿔 투구와 단검 든 환영들 ─────────
var RO = { gold: '#f0c84a', gdk: '#8a6418', gmid: '#c89a2a', skin: '#2a4a36', hair: '#14121a', cape: '#1f7a44', capedk: '#0c3a20', body: '#1a2a20', spark: '#8aff9a', steel: '#e8f0f4', ghost: '#2aa85e' };
// 옆얼굴 (+x 를 본다, 원점 = 목): 길게 굽어 뒤로 휘는 두 뿔, 이마의 뾰족한 테, 그늘진 얼굴에 웃는 입만
function lokiHead(g, k) {
  g.fillStyle = RO.gdk; band(g, curve([-2, -31, -16, -46, -10, -70, 4, -84], 12), function (q) { return 4 * (1 - q) + 0.6; });      // 뒤 뿔
  g.fillStyle = RO.hair; poly(g, [-2, -8, -14, -6, -26, 6 + k, -20, -4, -30, 0 + k, -20, -16, -8, -24, 4, -27, 6, -12]);      // 뒤로 날리는 머리칼
  col(g, RO.skin, [0, -26, 9, -26, 13, -20, 15, -16, 12.6, -14, 13.6, -11, 11.6, -8.4, 12.4, -5, 9, -1, 2, 0, -3, -8]);      // 그늘진 옆얼굴 (코와 턱)
  col(g, W, [4.6, -7.6, 12.6, -9.4, 10.6, -5.4, 6, -5]); col(g, RO.hair, [4, -8, 13, -10, 12.4, -9, 4.8, -7.2]);      // 웃는 입과 이
  col(g, RO.gdk, [-11, -21, -7, -33, 4, -37, 13, -33, 16, -24, 12, -18, 10.4, -12, 8.4, -19, 2, -21, -4, -17, -10, -13]); col(g, RO.gold, [-9, -22, -5, -31, 4, -35, 11.6, -31.4, 14, -24.6, 10.6, -19.6, 9.2, -15, 7.6, -20.4, 1.4, -22.6, -4, -19, -8.6, -15]);      // 투구와 코까지 내려오는 뾰족한 테
  ball(g, RO.spark, 7.6, -17, 1.5, 1.1);
  g.fillStyle = RO.gmid; band(g, curve([3, -33, -14, -44, -26, -66, -14, -90], 14), function (q) { return 4.6 * (1 - q) + 0.7; }); g.fillStyle = RO.gold; band(g, curve([3.6, -34, -12, -45, -23, -66, -13, -88], 14), function (q) { return 2.6 * (1 - q) + 0.3; });      // 앞 뿔
}
// 서 있는 로키 (+x, 원점 = 발): 망토, 몸, 작은 뿔 투구, 앞으로 든 단검. 같은 빛깔은 여러 명을 path 하나로 칠한다 (o = [x, y, 방향, 펄럭임, 크기])
function lk(g, o, a) { var x = o[0], y = o[1], s = o[2] * o[4], z = o[4], i; g.moveTo(x + a[0] * s, y + a[1] * z); for (i = 2; i < a.length; i += 2) g.lineTo(x + a[i] * s, y + a[i + 1] * z); g.closePath(); }
function lokiFig(g, L, C) {
  g.fillStyle = C[0]; g.beginPath(); L.forEach(function (o) { lk(g, o, [-3, -27, 4, -27, 5, -4, -1, 0, -11 - o[3], 2, -8, -12]); }); g.fill();      // 망토
  g.fillStyle = C[1]; g.beginPath(); L.forEach(function (o) { lk(g, o, [-3, -28, 4, -28, 5, -16, 4, -8, 5, 0, 2, 0, 0.5, -8, -1, 0, -4, 0, -3, -8, -4, -16]); lk(g, o, [3, -26, 10, -30, 12, -28, 4, -22]); lk(g, o, [-3, -31, -1, -36, 3, -36, 5, -31, 3, -28, -2, -28]); }); g.fill();      // 몸 · 든 팔 · 얼굴
  g.fillStyle = C[2]; g.beginPath(); L.forEach(function (o) { lk(g, o, [-4, -34, -1, -38, 4, -38, 6, -34, 5, -31.4, 3.6, -34, -2, -34, -3, -31]); lk(g, o, [-2, -37, -9, -44, -13, -54, -9, -53, -2, -41]); lk(g, o, [3, -37, 3, -46, 0, -57, 5, -53, 6, -41]); lk(g, o, [11, -30, 22, -35, 12, -27]); }); g.fill();      // 투구 · 뒤로 휜 두 뿔 · 단검
}
X.kind('rokki_face', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.2)), br = u01((f - p.hf) / 0.25), a = (1 - br) * min(1, f * 6), k = V.calmN ? 0 : sin(time * 5) * 2;
  if (a > 0) { g.globalAlpha = a * 0.3; ball(g, RO.ghost, x + p.s * 34, y - 10, 34 * e, 28 * e); g.globalAlpha = a; at(g, x + p.s * 34, y + 34, 0, [p.s * p.sz * e, p.sz * e], function () { lokiHead(g, k); }); }      // 쓴 이 뒤쪽 옆에 크게
  if (br > 0) { g.globalAlpha = 1 - br; g.fillStyle = RO.spark; g.beginPath(); for (var i = 0; i < 16; i++) { var an = i / 16 * PI * 2 + hs(i, 2), r = 12 + out(br) * 50 * hs(i, 4), px = x + cos(an) * r, py = y - 10 + sin(an) * r * 0.8; pk(g, [px, py - 3.4, px + 2, py, px, py + 3.4, px - 2, py]); } g.fill(); }      // 초록 불티로 흩어진다
  g.globalAlpha = 1;
} });
// 같은 로키 여럿이 둘레에 한꺼번에 서서 단검을 든다. 쏘는 순간 가짜들은 초록 불티로 흩어진다
X.kind('rokki_many', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.18)), br = u01((f - p.hf) / 0.3), n = p.n, L = [], S = [], i, m = V.calmN ? 0 : sin(time * 6) * 2;
  for (i = 0; i < n; i++) { var an = -0.35 + i / (n - 1) * (PI + 0.7), px = x + cos(an) * p.r * e, py = y + 10 + sin(an) * p.r * 0.55 * e; (sin(an) < 0 ? S : L).push([px, py, cos(an) > 0 ? -1 : 1, m, 1.35]); }      // 앞쪽 반원에 늘어선다
  var all = S.concat(L); if (br < 1) { g.globalAlpha = (1 - br) * 0.7; lokiFig(g, all, [RO.capedk, RO.ghost, RO.gold]); }
  if (br > 0) { g.globalAlpha = 1 - br; g.fillStyle = RO.spark; g.beginPath(); all.forEach(function (o, j) { for (var k = 0; k < 5; k++) { var an = k / 5 * PI * 2 + j, r = 4 + out(br) * 26, qx = o[0] + cos(an) * r, qy = o[1] - 18 + sin(an) * r - br * 14; pk(g, [qx, qy - 2.6, qx + 1.6, qy, qx, qy + 2.6, qx - 1.6, qy]); } }); g.fill(); }
  g.globalAlpha = 1;
} });
// 진짜는 하나: 맞은 이의 등 뒤에 나타나 단검으로 찌른다
X.kind('rokki_stab', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), q = out(u01(f / 0.15)), a = fade(f, 0.6), s = p.s, x = t[0] + s * (14 - 6 * q), y = t[1];
  g.globalAlpha = a; at(g, x, y, 0, [-s * 1.3, 1.3], function () { lokiFig(g, [[0, 0, 1, 0, 1]], [RO.cape, RO.body, RO.gold]); });
  if (q > 0.8) { g.fillStyle = RO.spark; g.beginPath(); star(g, t[0], t[1] - 18, 9 * (1 - u01((f - 0.15) / 0.3)), 4); g.fill(); }
  g.globalAlpha = 1;
} });
function rokki(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.34; wait(sid, T);
  reg(sid, big, 'rokki', function (c) {
    var s = c.dx < -0.01 ? -1 : 1; c.o = [c.ux, c.uy, s]; c.dim(T + 1.2).castPose(RO.ghost).pose('rise', T, 3).sfx('magic');
    c.fx('rokki_face', { x: c.ux, y: c.uy, s: s, sz: big ? 0.95 : 0.8, hf: T / (T + 0.8), dur: T + 0.8 });
    c.fx('rokki_many', { x: c.ux, y: c.uy, n: big ? 6 : 4, r: big ? 42 : 36, hf: T / (T + 0.9), dur: T + 0.9 });
  }, function (c) {
    var t = tgt(c), x = c.o[0], y = c.o[1];
    c.boom('dark').shake(big ? 0.38 : 0.28).stop(big ? 0.08 : 0.06).light(t.x, t.y, 40, RO.ghost, 0.6, 0.4);
    c.fx('rokki_stab', { tid: t.id, lx: t.x, ly: t.y, s: t.x >= x ? 1 : -1, dur: 0.7 });
    c.at(0.12, function () { c.sfx('wolvieSnikt'); c.fx('uf_slit', { x: t.x, y: t.y, tid: t.id, lx: t.x, ly: t.y, jx: 0, jy: -4, a: -0.4, len: 40, w: 3, core: RO.capedk, c: RO.spark, dur: 0.3 }); });
    c.fx('shock', { x: x, y: y, r0: 4, r: big ? 42 : 34, w: 3, c: RO.ghost, dust: RO.capedk, dur: 0.45 });
    c.burst(x, y - 0.6, [RO.spark, RO.gold, RO.ghost], big ? 16 : 10, { spd: 70, up: 50, life: 0.6, size: 2 });
  });
}
rokki('w_rokki', false); rokki('w_rokki_x', true);

// ───────── 데드풀 · 최대한 노력 / 속편을 위하여: 쌍칼의 원과 등 돌린 그림자 ─────────
var DP = { red: '#d8202a', rdk: '#7a0a10', blk: '#1a1214', blade: '#eef2f6', edge: '#8a94a4', eye: '#ffffff' };
function blade(g, x, y, an, L) { at(g, x, y, an, 1, function () { g.fillStyle = DP.edge; poly(g, [4, -2.8, L, -1.2, L + 6, 0, L, 1.2, 4, 2.8]); g.fillStyle = DP.blade; poly(g, [5, -1.6, L, -0.4, L + 4, 0, L, 0.4, 5, 0.8]); g.fillStyle = DP.blk; g.fillRect(-8, -2, 12, 4); g.fillRect(3, -4.6, 2, 9.2); }); }
// 몸을 말아 돌며 뛰어든다: 쌍칼이 둥글게 돌며 지나간 자리에 칼의 원이 남는다
X.kind('dpool_whirl', { L: 1, draw: function (g, p, f, time, V) {
  var q = out(u01(f / 0.55)), sx = p.sx * 16 + 8, sy = p.sy * 16 - 10, ex = p.ex * 16 + 8, ey = p.ey * 16 - 14, px = sx + (ex - sx) * q, py = sy + (ey - sy) * q - sin(q * PI) * 30, rot = (V.calmN ? 1 : f * 16) * p.dir, a = fade(f, 0.7), i;
  g.lineCap = 'round';
  for (i = 0; i < 4; i++) { var z = max(0, q - i * 0.12), cx = sx + (ex - sx) * z, cy = sy + (ey - sy) * z - sin(z * PI) * 30; g.globalAlpha = a * (0.7 - i * 0.15); g.strokeStyle = i % 2 ? DP.red : DP.blade; g.lineWidth = 3.4 - i * 0.6; g.beginPath(); g.ellipse(cx, cy, 24, 24, 0, rot - i - 2.4, rot - i); g.stroke(); }      // 칼의 원
  g.lineCap = 'butt'; g.globalAlpha = a * (1 - u01((f - 0.55) / 0.1));
  blade(g, px, py, rot, 22); blade(g, px, py, rot + PI, 22);
  ball(g, DP.blk, px, py, 9.4, 9.4); ball(g, DP.red, px, py, 8, 8); ball(g, DP.blk, px + 2, py - 3, 3.6, 3); ball(g, DP.eye, px + 3, py - 3.4, 1.4, 0.9);      // 말아 쥔 몸과 눈 하나
  g.globalAlpha = 1;
} });
// 마지막: 붉은 X 자 베인 자국들이 차례로 벌어지고, 두 칼을 등 뒤에서 엇갈려 메는 뒷모습의 어깨 위쪽이 크게 선다
X.kind('dpool_sit', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = fade(f, 0.72), i, T = [];
  for (i = 0; i < p.to.length; i++) { var w = V.vu && V.vu[p.to[i]]; if (w) T.push([w.x * 16 + 8, w.y * 16 - 8, i]); }
  function lz(x0, y0, an, L, wd) { var c = cos(an), sn = sin(an); g.moveTo(x0 - c * L, y0 - sn * L); g.quadraticCurveTo(x0 - sn * wd, y0 + c * wd, x0 + c * L, y0 + sn * L); g.quadraticCurveTo(x0 + sn * wd, y0 - c * wd, x0 - c * L, y0 - sn * L); g.closePath(); }      // 양끝이 뾰족한 칼자국 하나
  function op(q) { return out(u01((f - q[2] * 0.08) / 0.12)); }      // 하나씩 차례로 벌어진다
  g.globalAlpha = a; [[DP.rdk, -0.7, 28, 1.4], [DP.red, -0.7, 26, 0], [DP.rdk, 0.75, 28, 1.4], [DP.red, 0.75, 26, 0]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); T.forEach(function (q) { var o = op(q); if (o > 0) lz(q[0], q[1], C[1], C[2] * min(1, o * 1.5), 1.5 + o * 6 + C[3]); }); g.fill(); });      // 붉은 X
  g.fillStyle = W; g.beginPath(); T.forEach(function (q) { var o = op(q); if (o > 0 && o < 1) { lz(q[0], q[1], -0.7, 20 * o, 1 + o * 2); lz(q[0], q[1], 0.75, 20 * o, 1 + o * 2); } }); g.fill();      // 벌어지는 순간의 흰 심지
  var e = out(u01((f - p.tb) / 0.15)), S = p.sz * e; if (e <= 0) { g.globalAlpha = 1; return; }
  g.globalAlpha = a; at(g, x, y, 0, [S, S], function () {
    col(g, DP.blk, [-34, 14, -30, -2, -20, -10, -8, -13, -8, -18, 8, -18, 8, -13, 20, -10, 30, -2, 34, 14]); col(g, DP.red, [-31, 14, -27.6, -0.6, -18.6, -8, -6.6, -11, -6.6, -16, 6.6, -16, 6.6, -11, 18.6, -8, 27.6, -0.6, 31, 14]);      // 넓은 두 어깨 (가슴 위쪽만, 아래는 잘린다)
    col(g, DP.rdk, [-1.4, -12, 1.4, -12, 1.4, 14, -1.4, 14]); col(g, DP.rdk, [-22, -4, -12, -8, -14, 14, -24, 14]); col(g, DP.rdk, [22, -4, 12, -8, 14, 14, 24, 14]);      // 등줄기와 어깨뼈의 그늘
    ball(g, DP.blk, 0, -28, 12, 13); ball(g, DP.red, 0, -28.6, 10.6, 11.6); col(g, DP.blk, [-11, -30, 11, -30, 10.6, -26, -10.6, -26]);      // 뒤통수와 두건의 띠
    g.fillStyle = DP.blk; g.beginPath(); seg(g, -20, 12, 24, -46, 4.4, 1); seg(g, 20, 12, -24, -46, 4.4, 1); g.fill();      // 등 뒤에서 엇갈린 두 칼집
    g.fillStyle = DP.edge; g.beginPath(); pk(g, [20, -40, 30, -48, 32, -45, 22, -37]); pk(g, [-20, -40, -30, -48, -32, -45, -22, -37]); g.fill(); g.fillStyle = DP.blk; g.beginPath(); pk(g, [27, -50, 36, -60, 39, -57, 30, -47]); pk(g, [-27, -50, -36, -60, -39, -57, -30, -47]); g.fill(); g.fillStyle = DP.red; g.fillRect(31, -56, 3, 3); g.fillRect(-34, -56, 3, 3);      // 어깨 위로 솟은 코등이와 손잡이
  });
  g.globalAlpha = 1;
} });
// 화면 쪽을 한 번 본다: 작은 말풍선 (점 셋)
X.kind('dpool_bub', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.15)) * 0.62, a = fade(f, 0.7), bx = x + 12, by = y - 34, i;
  g.globalAlpha = a; ball(g, DP.blk, bx, by, 15 * e, 10 * e); ball(g, W, bx, by, 13.4 * e, 8.6 * e);
  g.fillStyle = DP.blk; g.beginPath(); for (i = -1; i <= 1; i++) disc(g, bx + i * 5 * e, by, 1.6 * e, 1.6 * e, 1); g.fill();
  g.globalAlpha = 1;
} });
function dpool(sid, big) {
  if (!DS.SKILLS[sid]) return;      // 여럿을 치는 기술이라 틈을 두면 live 가 0.95 로 떨어진다: 엔진 박자 그대로
  reg(sid, big, 'dpool', function (c) {
    c.o = [c.ux, c.uy]; c.dim(1.6).castPose(DP.red).pose('back', 0.1, 3).sfx('sword');
    c.fx('dpool_bub', { x: c.ux, y: c.uy, dur: 1.0 });
  }, function (c) {
    var to = [], sx = 0, sy = 0; c.hits(function (x, y, k, u) { if (u) { to.push(u.id); sx += x; sy += y; } }, 6); var n = max(1, to.length), mx = sx / n, my = sy / n;
    c.fx('dpool_whirl', { sx: c.o[0], sy: c.o[1], ex: mx, ey: my, dir: mx >= c.o[0] ? 1 : -1, dur: 0.75 });
    c.hits(function (x, y, k, u) { c.at(0.06 + k * 0.07, function () { c.sfx('slash'); c.burst(x, y - 0.4, [DP.red, DP.blade], 3, { spd: 60, up: 20, life: 0.3, size: 2 }); }); }, 6);
    c.at(0.4, function () { c.fx('dpool_sit', { x: mx, y: my + 0.4, to: to, sz: big ? 1.35 : 1.15, tb: 0.3, dur: big ? 1.1 : 1.0 }); });
    c.at(0.74, function () { c.boom('slam').shake(big ? 0.46 : 0.34).stop(big ? 0.09 : 0.07).light(mx, my, 50, DP.red, 0.7, 0.4); c.burst(mx, my - 0.4, [DP.red, DP.rdk, DP.blade], big ? 18 : 12, { spd: 90, up: 50, life: 0.5, size: 3 }); if (big) c.wash(DP.rdk, 0.08, 0.5); });
  });
}
dpool('w_dpool', false); dpool('w_dpool_x', true);

// ───────── 조커 · 웃음 꽃 / 마지막 농담: 꽃의 가스, 떠오르는 웃는 입, 카드 비 ─────────
var JK = { pur: '#7a2ab8', dpur: '#2a0a3a', gas: '#b8ff3a', gdk: '#4a8a1a', red: '#e8243a', rdk: '#7a0a1a', box: '#9a4ad8', card: '#f8f4ec', ink: '#1a1418', tooth: '#fff8e8', mouth: '#1a0a12' };
// 옷깃의 보라 꽃: 꽃잎 여덟, 가운데에서 가스를 뿜는다
X.kind('joker_flower', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.2)), a = fade(f, 0.75), R = 10 * e, cx = x + p.s * 8, cy = y - 16, k = V.calmN ? 0 : time * 2, i;
  g.globalAlpha = a; [[JK.dpur, 0.62], [JK.pur, 0.5]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); for (i = 0; i < 8; i++) { var an = i / 8 * PI * 2 + k; disc(g, cx + cos(an) * R, cy + sin(an) * R, R * C[1], R * C[1], 1); } g.fill(); });
  ball(g, JK.gas, cx, cy, R * 0.5);
  g.globalAlpha = 1;
} });
// 웃음 가스: 꽃에서 적까지 뻗는 줄기, 적 위에서 부풀었다가 흩어진다
X.kind('joker_gas', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), x0 = p.sx * 16 + 8 + p.s * 8, y0 = p.sy * 16 - 14, q = out(u01(f / 0.16)), e = out(u01((f - 0.1) / 0.25)), sp = u01((f - 0.35) / 0.5), a = fade(f, 0.45), R = p.sz * e * (1 + sp * 0.6), k = V.calmN ? 0 : time * 1.5, i;
  g.globalAlpha = a * 0.8; g.strokeStyle = JK.gas; g.lineCap = 'round'; g.lineWidth = 7 * (1 - e * 0.6); g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + t[0]) / 2, min(y0, t[1]) - 20, x0 + (t[0] - x0) * q, y0 + (t[1] - 10 - y0) * q); g.stroke(); g.lineCap = 'butt';
  if (e > 0) [[JK.gdk, 0.4, 9, 0.8], [JK.gas, 0.6, 7, 0.55]].forEach(function (C, j) { g.globalAlpha = a * C[1] * (1 - sp * 0.5); g.fillStyle = C[0]; g.beginPath(); for (i = 0; i < C[2]; i++) { var an = i / C[2] * PI * 2 + (j ? -k : k) * 0.3; disc(g, t[0] + cos(an) * R * C[3] * (1 + sp), t[1] - 14 + sin(an) * R * C[3] * 0.6 * (1 + sp), R * 0.45, R * 0.38, 1); } g.fill(); });      // 부풀었다 흩어지는 구름
  g.globalAlpha = 1;
} });
// 흩어지는 가스에서 큰 웃는 입이 떠오른다: 붉은 입술, 위아래 이, 말려 올라간 입꼬리
X.kind('joker_grin', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), e = out(u01(f / 0.25)), a = min(1, f * 5) * fade(f, 0.6), x = t[0], y = t[1] - 26 - 18 * e, Wd = p.sz * (0.6 + 0.4 * e), H = Wd * 0.42, i;
  g.globalAlpha = a; at(g, x, y, 0, 1, function () {
    col(g, JK.rdk, [-Wd * 1.1, -H * 0.5, -Wd * 0.7, -H * 0.1, 0, H * 0.05, Wd * 0.7, -H * 0.1, Wd * 1.1, -H * 0.5, Wd * 0.95, H * 0.2, Wd * 0.5, H * 0.9, 0, H * 1.1, -Wd * 0.5, H * 0.9, -Wd * 0.95, H * 0.2]);      // 입술의 그늘
    col(g, JK.red, [-Wd * 1.04, -H * 0.42, -Wd * 0.68, -H * 0.02, 0, H * 0.12, Wd * 0.68, -H * 0.02, Wd * 1.04, -H * 0.42, Wd * 0.88, H * 0.18, Wd * 0.46, H * 0.82, 0, H, -Wd * 0.46, H * 0.82, -Wd * 0.88, H * 0.18]);
    col(g, JK.mouth, [-Wd * 0.78, H * 0.08, 0, H * 0.22, Wd * 0.78, H * 0.08, Wd * 0.42, H * 0.66, 0, H * 0.8, -Wd * 0.42, H * 0.66]);      // 입 안
    g.fillStyle = JK.tooth; g.beginPath(); for (i = -3; i <= 3; i++) { var tx = i * Wd * 0.2, ty = H * 0.2 - abs(i) * H * 0.02; g.rect(tx - Wd * 0.085, ty, Wd * 0.17, H * 0.22); g.rect(tx - Wd * 0.07, H * 0.6 - abs(i) * H * 0.05 - H * 0.16, Wd * 0.14, H * 0.16); } g.fill();      // 위아래 이
  });
  g.globalAlpha = 1;
} });
// 카드 비: 글자 없이 붉은 마름모와 검은 무늬만 있는 카드가 돌며 흩날린다
X.kind('joker_cards', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), n = p.lean ? 6 : 12, i, C = [];
  for (i = 0; i < n; i++) { var q = u01((f - hs(i, 2) * 0.3) / 0.7); if (q <= 0 || q >= 1) continue; C.push([t[0] + (hs(i, 4) - 0.5) * 120 + sin(q * 6 + i) * 8, t[1] - 80 + q * 90, V.calmN ? 0.3 : q * 8 + i, cos(q * 9 + i), i]); }
  function card(c, a, m) { var co = cos(c[2]), si = sin(c[2]), j; for (j = 0; j < a.length; j += 2) { var lx = a[j] * c[3] * m, ly = a[j + 1] * m; g[j ? 'lineTo' : 'moveTo'](c[0] + lx * co - ly * si, c[1] + lx * si + ly * co); } g.closePath(); }      // 돌고 뒤집히는 카드의 네 귀
  g.globalAlpha = 0.9; [[JK.ink, [-5, -7, 5, -7, 5, 7, -5, 7], -1], [JK.card, [-4.2, -6.2, 4.2, -6.2, 4.2, 6.2, -4.2, 6.2], -1], [JK.red, [0, -3, 2.2, 0, 0, 3, -2.2, 0], 1], [JK.ink, [0, -3, 2.2, 0, 0, 3, -2.2, 0], 0]].forEach(function (L) { g.fillStyle = L[0]; g.beginPath(); C.forEach(function (c) { if (L[2] < 0 || c[4] % 2 === L[2]) card(c, L[1], 1); }); g.fill(); });      // 글자 없이 붉은 마름모나 검은 마름모 하나
  g.globalAlpha = 1;
} });
// 마지막 농담 (각성): 보라 상자에서 용수철 주먹이 튀어나와 적을 친다
X.kind('joker_box', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), bx = t[0] - p.s * 34, by = t[1], sp = out(u01((f - 0.15) / 0.12)), a = fade(f, 0.7), e = out(u01(f / 0.15)), i, hx = bx + p.s * 30 * sp, hy = by - 18 - 6 * sp;
  g.globalAlpha = a;
  col(g, JK.dpur, [bx - 13 * e, by, bx + 13 * e, by, bx + 13 * e, by - 24 * e, bx - 13 * e, by - 24 * e]); col(g, JK.box, [bx - 11 * e, by - 2, bx + 11 * e, by - 2, bx + 11 * e, by - 22 * e, bx - 11 * e, by - 22 * e]);
  col(g, JK.gas, [bx - 11 * e, by - 12 * e, bx, by - 22 * e, bx + 11 * e, by - 12 * e, bx, by - 2]);
  if (sp > 0) { g.strokeStyle = '#c8c8d0'; g.lineWidth = 1.6; g.beginPath(); for (i = 0; i <= 8; i++) { var q = i / 8, px = bx + (hx - bx) * q, py = by - 22 + (hy - by + 22) * q + (i % 2 ? -4 : 4); g[i ? 'lineTo' : 'moveTo'](px, py); } g.stroke();
    ball(g, JK.dpur, hx, hy, 11, 10); ball(g, JK.red, hx, hy, 9.4, 8.6); ball(g, W, hx - p.s * 3, hy - 3, 2.6, 1.8); }
  g.globalAlpha = 1;
} });
function joker(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.34; wait(sid, T);
  reg(sid, big, 'joker', function (c) {
    var t = tgt(c), s = c.dx < -0.01 ? -1 : 1; c.o = [c.ux, c.uy, s];
    c.dim(T + 1.4).castPose(JK.pur).pose('back', 0.15, 2).sfx('magic');
    c.fx('joker_flower', { x: c.ux, y: c.uy, s: s, dur: T + 0.6 });
    if (big) c.fx('joker_box', { tid: t.id, lx: t.x, ly: t.y, s: s, dur: T + 0.7 });
  }, function (c) {
    var t = tgt(c);
    c.boom('poison').shake(big ? 0.36 : 0.26).stop(big ? 0.07 : 0.05).light(t.x, t.y, 40, JK.gas, 0.6, 0.5);
    c.fx('joker_gas', { sx: c.o[0], sy: c.o[1], s: c.o[2], tid: t.id, lx: t.x, ly: t.y, sz: big ? 38 : 32, dur: 1.0 });
    c.at(0.3, function () { c.fx('joker_grin', { tid: t.id, lx: t.x, ly: t.y, sz: big ? 34 : 28, dur: 1.0 }); c.sfx('taunt'); });
    c.at(0.2, function () { c.fx('joker_cards', { tid: t.id, lx: t.x, ly: t.y, lean: c.lite, dur: 1.2 }); });
    c.burst(t.x, t.y - 0.6, [JK.gas, JK.pur, JK.red], big ? 14 : 10, { spd: 60, up: 60, life: 0.7, size: 3 });
    if (big) c.sfx('punch').shake(0.3);
  });
}
joker('w_joker', false); joker('w_joker_x', true);

// ───────── 플래시 · 번개 달리기 / 시간보다 빠르게: 매끈한 번개 고리와 회오리 ─────────
var FL = { red: '#e8202a', rdk: '#7a0a10', gold: '#ffd23a', core: '#fff8d8', dark: '#5a0a0a', wind: '#fff0b0' };
// 달리는 옆모습 (+x, 원점 = 발, 몸을 숙였다): 여럿을 path 하나로
function runner(g, x, y, s, k) { pk(g, [x - s * 2, y - 18, x + s * 4, y - 19, x + s * 2, y - 9, x - s * 3, y - 9]); pk(g, [x - s, y - 9, x + s * (6 + k), y - 4, x + s * (9 + k), y, x + s * (7 + k), y + 1, x + s * 3, y - 3, x - s * 3, y - 7]); pk(g, [x - s * 3, y - 9, x - s * (8 + k), y - 4, x - s * (12 + k), y - 5, x - s * (12 + k), y - 3, x - s * 7, y - 2, x - s, y - 7]); pk(g, [x + s, y - 17, x + s * 9, y - 13, x + s * 8, y - 12, x, y - 15]); pk(g, [x, y - 17, x - s * 7, y - 13, x - s * 8, y - 14, x - s, y - 18]); g.moveTo(x + s * 4 + 3.4, y - 22); g.ellipse(x + s * 4, y - 22, 3.4, 3.4, 0, 0, PI * 2); }
X.kind('flash_ring', { L: 1, draw: function (g, p, f, time, V) {
  var P = [], i, j, sd = V.calmN ? 2 : Math.floor(time * 24);
  for (i = 0; i < p.to.length; i++) { var w = V.vu && V.vu[p.to[i]]; if (w) P.push([w.x * 16 + 8, w.y * 16]); }
  if (!P.length) return; var cx = 0, cy = 0; P.forEach(function (q) { cx += q[0]; cy += q[1]; }); cx /= P.length; cy /= P.length; cy -= 6;
  var rx = p.sz, ry = p.sz * 0.5, e = out(u01(f / 0.12)), hd = (V.calmN ? 0.6 : f * (p.big ? 3.2 : 2.4)) * PI * 2, span = min(hd, PI * 1.6) * e, a = fade(f, 0.72);
  g.globalAlpha = a; g.lineCap = 'round';
  [[FL.dark, 10], [FL.red, 7], [FL.gold, 3.4], [FL.core, 1.4]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, hd - span, hd); g.stroke(); });      // 매끈한 타원의 끈
  g.fillStyle = FL.gold; g.beginPath(); for (j = 0; j < 5; j++) { var an = hd - span * hs(j, sd), bx = cx + cos(an) * rx, by = cy + sin(an) * ry, ox = cos(an) * (10 + 10 * hs(j + 3, sd)), oy = sin(an) * (6 + 6 * hs(j + 5, sd)) - 4; seg(g, bx, by, bx + ox * 0.5 + (hs(j, sd + 1) - 0.5) * 8, by + oy * 0.5, 1.6, 1); seg(g, bx + ox * 0.5 + (hs(j, sd + 1) - 0.5) * 8, by + oy * 0.5, bx + ox, by + oy, 1.4, 1); } g.fill();      // 튀는 노란 번개 가지
  g.fillStyle = FL.red; g.beginPath(); for (j = 0; j < 6; j++) { var b = hd - j * span / 6, rxp = cx + cos(b) * rx, ryp = cy + sin(b) * ry + 8; if (j * span / 6 > span) break; g.globalAlpha = a; runner(g, rxp, ryp, -sin(b) >= 0 ? 1 : -1, V.calmN ? 0 : sin(time * 30 + j * 2) * 3); } g.fill();      // 붉은 잔상 여섯
  var tw = u01((f - 0.4) / 0.3); if (tw > 0) { var ta = a * (1 - u01((f - 0.75) / 0.2)); for (j = 0; j < 5; j++) { var lv = j / 4, r = rx * (0.25 + lv * 0.5) * tw, yy = cy + 4 - lv * 60 * tw, tk = (V.calmN ? 0 : time * 9) + j; g.globalAlpha = ta * (0.9 - lv * 0.3); g.strokeStyle = j % 2 ? FL.wind : FL.gold; g.lineWidth = 5 - lv * 2; g.beginPath(); g.ellipse(cx, yy, r, r * 0.3, 0, tk, tk + PI * 1.4); g.stroke(); } }      // 안쪽에서 솟구치는 회오리
  g.lineCap = 'butt'; g.globalAlpha = 1;
} });
function flash(sid, big) {
  if (!DS.SKILLS[sid]) return;      // 여럿을 치는 기술이라 틈을 두면 live 가 0.96 으로 떨어진다: 엔진 박자 그대로
  reg(sid, big, 'flash', function (c) {
    c.dim(1.6).castPose(FL.gold).pose('sink', 0.1, 3).sfx('zap'); c.light(c.ux, c.uy - 0.6, 26, FL.gold, 0.5, 0.3);
  }, function (c) {
    var to = []; c.hits(function (x, y, k, u) { if (u) to.push(u.id); }, 6);
    c.boom('thunder').shake(big ? 0.38 : 0.28).stop(big ? 0.06 : 0.04);
    c.fx('flash_ring', { to: to, sz: big ? 50 : 42, big: big, dur: big ? 1.3 : 1.1 });
    c.hits(function (x, y, k, u) { c.at(k * 0.06, function () { c.fx('uf_slit', { x: x, y: y, tid: u && u.id, lx: x, ly: y, jx: 0, jy: -4, a: -0.3, len: 32, w: 2.4, core: FL.dark, c: FL.gold, dur: 0.25 }); c.sfx('hit'); }); }, 6);
    c.at(0.5, function () { c.sfx('whirl').shake(0.24); if (big) { c.wash(FL.gold, 0.06, 0.3); c.sfx('thunderBig'); } });
  });
}
flash('w_flash', false); flash('w_flash_x', true);

// ───────── 캣우먼 · 채찍 네 번 / 아홉 목숨: 채찍과 발톱 ─────────
var CW = { blk: '#14101c', sheen: '#8a6ab8', crack: '#fff0a8', claw: '#e8d8ff', pur: '#5a3a8a' };
// 긴 채찍이 쓴 이에서 적에게로 휘감겨 뻗고, 끝에서 딱 소리와 함께 튄다
X.kind('cat_whip', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var i, a = fade(f, 0.7);
  g.lineCap = 'round';
  for (i = 0; i < p.to.length; i++) { var w = V.vu && V.vu[p.to[i]]; if (!w) continue; var q = out(u01((f - i * 0.12) / 0.16)), tx = w.x * 16 + 8, ty = w.y * 16 - 8, sx = x + 4, sy = y - 14, s = i % 2 ? 1 : -1, mx = (sx + tx) / 2 + s * 40, my = min(sy, ty) - 40, ex = sx + (tx - sx) * q, ey = sy + (ty - sy) * q; if (q <= 0) continue;
    g.globalAlpha = a; [[CW.blk, 5], [CW.sheen, 2]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(sx + (mx - sx) * q, sy + (my - sy) * q, ex, ey); g.stroke(); });
    if (q >= 1) { var z = u01((f - i * 0.12 - 0.16) / 0.15); if (z < 1) { g.globalAlpha = a * (1 - z); g.fillStyle = CW.crack; g.beginPath(); for (var j = 0; j < 6; j++) { var an = j / 6 * PI * 2; seg(g, tx, ty, tx + cos(an) * (6 + 12 * z), ty + sin(an) * (6 + 12 * z), 2, 1); } g.fill(); } } }      // 딱
  g.lineCap = 'butt'; g.globalAlpha = 1;
} });
// 발톱 자국 셋 (마지막): 적들 위로 크게 그어진다. 각성은 고양이 귀 그림자가 함께 선다
X.kind('cat_claw', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = out(u01(f / 0.16)), a = fade(f, 0.5), Lc = p.sz, i;
  g.globalAlpha = a;
  for (i = -1; i <= 1; i++) { var ox = x + i * 12, x0 = ox - Lc * 0.45, y0 = y - 10 - Lc * 0.5, x1 = x0 + (Lc * 0.9) * q, y1 = y0 + Lc * q;
    g.fillStyle = CW.pur; frame(g, (x0 + x1) / 2, (y0 + y1) / 2, Math.atan2(y1 - y0, x1 - x0), function () { var l = Math.sqrt((x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0)) / 2; U.lens(g, -l, l, 7); g.fill(); g.fillStyle = CW.claw; U.lens(g, -l, l, 3.4); g.fill(); }); }
  if (p.ears) { var e = out(u01(f / 0.2)); g.globalAlpha = a * 0.9; g.fillStyle = CW.blk; poly(g, [p.ux - 26 * e, p.uy - 20, p.ux - 18 * e, p.uy - 56 * e, p.ux - 4 * e, p.uy - 30 * e, p.ux + 4 * e, p.uy - 30 * e, p.ux + 18 * e, p.uy - 56 * e, p.ux + 26 * e, p.uy - 20]); g.fillStyle = CW.crack; disc(g, p.ux - 8 * e, p.uy - 24, 3, 1.6); g.fill(); disc(g, p.ux + 8 * e, p.uy - 24, 3, 1.6); g.fill(); }      // 귀와 두 눈
  g.globalAlpha = 1;
} });
function catwoman(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.3;      // 여럿을 치는 기술이라 틈을 두면 live 가 0.95 로 떨어진다: 엔진 박자 그대로
  reg(sid, big, 'catwoman', function (c) { c.dim(T + 1.2).castPose(CW.sheen).pose('back', T, 3).sfx('swoosh'); }, function (c) {
    var to = [], sx = 0, sy = 0; c.hits(function (x, y, k, u) { if (u) { to.push(u.id); sx += x; sy += y; } }, 6); var n = max(1, to.length);
    c.fx('cat_whip', { x: c.ux, y: c.uy, to: to, dur: 1.0 });
    to.forEach(function (id, i) { c.at(i * 0.12 + 0.14, function () { c.sfx('hf_whip').shake(0.14); }); });
    c.at(0.62, function () { c.boom('slash').shake(big ? 0.38 : 0.28).stop(0.06); c.fx('cat_claw', { x: sx / n, y: sy / n, ux: c.ux * 16 + 8, uy: c.uy * 16 + 4, sz: big ? 80 : 66, ears: big, dur: 0.7 }); });
  });
}
catwoman('w_catwoman', false); catwoman('w_catwoman_x', true);

// ───────── 한 솔로 · 먼저 쏜다 / 밀레니엄 팔콘: 광선총과 둥근 배 ─────────
var HS = { red: '#ff3a2a', core: '#fff0e8', gun: '#2a2a30', hull: '#c8c4bc', shade: '#7a766e', glow: '#8ac8ff' };
// 허리에서 뽑아 겨누는 큰 광선총 (옆모습)
X.kind('han_gun', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.15)), a = fade(f, 0.8), kick = u01((f - p.tf) / 0.06) * (1 - u01((f - p.tf - 0.08) / 0.2)), S = 1.5 * e;
  frame(g, x + cos(p.a) * 14, y - 12 + sin(p.a) * 14, p.a - kick * 0.4 * p.s, function () {
    g.scale(S, S * p.s); g.globalAlpha = a;
    g.fillStyle = HS.gun; poly(g, [-6, -4, 18, -4, 22, -2, 22, 2, 6, 2, 3, 12, -3, 12, -2, 2, -6, 2]); g.fillStyle = HS.shade; g.fillRect(0, -6, 12, 2); g.fillRect(14, -1, 8, 1);      // 몸체 · 손잡이 · 조준경
    if (kick > 0) { g.fillStyle = HS.red; disc(g, 26, 0, 6 * kick, 4 * kick); g.fill(); g.fillStyle = HS.core; disc(g, 26, 0, 2.6 * kick, 1.8 * kick); g.fill(); }
  });
  g.globalAlpha = 1;
} });
// 붉은 광선 토막: 쓴 이에서 적에게로 날아간다
X.kind('han_bolt', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), x0 = p.sx * 16 + 8, y0 = p.sy * 16 - 10, q = u01(f / 0.6), px = x0 + (t[0] - x0) * q, py = y0 + (t[1] - 8 - y0) * q, an = Math.atan2(t[1] - 8 - y0, t[0] - x0);
  if (q >= 1) return;
  frame(g, px, py, an, function () { g.fillStyle = HS.red; U.lens(g, -16, 6, 5); g.fill(); g.fillStyle = HS.core; U.lens(g, -12, 4, 2); g.fill(); });
} });
// 밀레니엄 팔콘 (각성): 둥근 배가 적 위를 가로지르며 두 줄기를 쏜다. 앞의 두 갈래와 옆으로 붙은 조종석
X.kind('han_ship', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), q = u01(f / 0.9), R = p.sz, cx = t[0] - p.s * (110 - 220 * q), cy = t[1] - 30 - 8 * sin(q * PI), a = min(1, f * 6) * fade(f, 0.85);
  frame(g, cx, cy, p.s < 0 ? PI : 0, function () {
    g.globalAlpha = a * 0.35; g.fillStyle = '#000'; disc(g, 0, 40, R * 0.9, R * 0.22); g.fill(); g.globalAlpha = a;
    g.fillStyle = HS.shade; disc(g, 0, 0, R, R * 0.42); g.fill(); g.fillStyle = HS.hull; disc(g, 0, -1, R * 0.92, R * 0.36); g.fill();
    g.fillStyle = HS.shade; poly(g, [R * 0.6, -R * 0.2, R * 1.45, -R * 0.15, R * 1.45, -R * 0.03, R * 0.7, -R * 0.02]); poly(g, [R * 0.6, R * 0.2, R * 1.45, R * 0.15, R * 1.45, R * 0.03, R * 0.7, R * 0.02]);      // 앞의 두 갈래
    g.fillStyle = HS.hull; disc(g, R * 0.35, R * 0.4, R * 0.18, R * 0.1); g.fill(); g.fillStyle = HS.gun; disc(g, R * 0.45, R * 0.4, R * 0.07, R * 0.05); g.fill();      // 조종석
    g.fillStyle = HS.shade; disc(g, 0, -2, R * 0.22, R * 0.09); g.fill(); g.fillStyle = HS.glow; g.fillRect(-R * 1.0, -R * 0.12, 3, R * 0.24);      // 가운데 접시와 뒤의 푸른 불
  });
  g.globalAlpha = 1;
} });
function han(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.3; wait(sid, T);
  reg(sid, big, 'hansolo', function (c) {
    var t = tgt(c), s = c.dx < -0.01 ? -1 : 1; c.o = [c.ux, c.uy];
    c.dim(T + (big ? 1.3 : 0.9)).castPose(HS.red).sfx('hf_gun');
    c.fx('han_gun', { x: c.ux, y: c.uy, s: s, a: s < 0 ? c.ang + PI : c.ang, tf: T / (T + 0.6), dur: T + 0.6 });
    if (big) c.fx('han_ship', { tid: t.id, lx: t.x, ly: t.y, s: s, sz: 40, dur: T + 1.2 });
  }, function (c) {
    var t = tgt(c);
    [0, 0.07, 0.14].forEach(function (z, i) { c.at(z, function () { c.fx('han_bolt', { sx: c.o[0], sy: c.o[1], tid: t.id, lx: t.x, ly: t.y, dur: 0.16 }); c.sfx('hf_laser'); }); });
    c.at(0.12, function () { c.boom('hit').shake(big ? 0.4 : 0.3).stop(0.06).light(t.x, t.y, 40, HS.red, 0.7, 0.3); c.fx('shock', { x: t.x, y: t.y, r0: 4, r: big ? 38 : 30, w: 3, c: HS.red, dust: HS.gun, dur: 0.4 }); c.burst(t.x, t.y - 0.5, [HS.red, HS.core, HS.gun], 10, { spd: 80, up: 40, life: 0.5, size: 2 }); });
    if (big) c.at(0.4, function () { c.fx('beam', { x0: t.x - 1, y0: t.y - 3, x1: t.x, y1: t.y - 0.3, w: 2.4, c: HS.red, c2: HS.core, dur: 0.2 }); c.fx('beam', { x0: t.x + 1, y0: t.y - 3, x1: t.x + 0.3, y1: t.y - 0.3, w: 2.4, c: HS.red, c2: HS.core, dur: 0.2 }); c.boom('boom').shake(0.36); c.fx('crack', { x: t.x, y: t.y + 0.2, r: 28, n: 8, c: HS.red, dur: 2 }); });
  });
}
han('w_hansolo', false); han('w_hansolo_x', true);

// ───────── 만달로리안 · 쇠 창 휘두르기 / 이것이 길이다: 손목의 불길과 휘파람 새 ─────────
var MD = { steel: '#d8dce4', mid: '#9aa0ac', dark: '#3a3e48', ink: '#0a0a10', shine: '#ffffff', cape: '#6a4a2a', capedk: '#3a2816', flame: '#ff8a2a', hot: '#ffe08a', smoke: '#d8d4cc' };
// 옆으로 살짝 돌린 투구와 망토를 두른 윗몸 (+x 를 본다, 원점 = 허리). 투구 위로 빛이 흐른다
function mandoBust(g, lt, arm) {
  col(g, MD.capedk, [-8, -40, -20, -30, -30, 4, -12, 0, -4, -8]); col(g, MD.cape, [-8, -40, -18, -30, -26, 2, -12, -2, -5, -10]);      // 뒤로 드리운 망토
  col(g, MD.dark, [-10, -38, 10, -38, 12, -20, 9, 0, -9, 0, -11, -20]); col(g, MD.mid, [-6, -36, 8, -36, 9, -22, 5, -14, -5, -14, -7, -24]);      // 가슴과 갑옷
  col(g, MD.steel, [-12, -40, -2, -44, 6, -40, 4, -32, -10, -32]); col(g, MD.steel, [6, -40, 14, -38, 16, -30, 9, -30]);      // 어깨 판
  g.fillStyle = MD.dark; g.beginPath(); seg(g, 9, -34, 18 + arm * 2, -26 - arm * 2, 6, 1); seg(g, 18 + arm * 2, -26 - arm * 2, 27 + arm * 4, -30 - arm * 4, 5, 1); g.fill(); col(g, MD.steel, [24 + arm * 4, -34 - arm * 4, 31 + arm * 4, -32 - arm * 4, 30 + arm * 4, -27 - arm * 4, 23 + arm * 4, -28 - arm * 4]);      // 앞으로 든 팔과 손목 덮개
  g.save(); g.beginPath(); g.moveTo(-11, -44); g.quadraticCurveTo(-12, -66, 2, -68); g.quadraticCurveTo(16, -67, 15, -50); g.lineTo(14, -42); g.lineTo(4, -40); g.lineTo(-10, -42); g.closePath(); g.fillStyle = MD.mid; g.fill(); g.clip();
  g.fillStyle = MD.steel; g.beginPath(); g.moveTo(-4, -70); g.quadraticCurveTo(14, -68, 14, -50); g.lineTo(14, -40); g.lineTo(-2, -40); g.closePath(); g.fill();      // 빛을 받은 쪽
  g.fillStyle = MD.ink; g.beginPath(); g.moveTo(-4, -56); g.quadraticCurveTo(6, -58, 16, -56); g.lineTo(16, -52); g.quadraticCurveTo(10, -53, 9, -52); g.lineTo(8.6, -42); g.lineTo(6, -42); g.lineTo(5.4, -52); g.quadraticCurveTo(0, -52, -4, -52); g.closePath(); g.fill();      // 휜 눈가리개 (옆으로 돌아 한쪽으로 치우친다)
  g.globalAlpha *= 0.7; g.fillStyle = MD.shine; g.beginPath(); seg(g, -16 + lt * 36, -72, -26 + lt * 36, -38, 3, 1); g.fill(); g.restore();      // 흐르는 빛
}
X.kind('mando_bust', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.22)), a = fade(f, 0.75), lt = V.calmN ? 0.5 : (f * 2.2) % 1.4, arm = out(u01((f - 0.15) / 0.2));
  g.globalAlpha = a; at(g, x - p.s * 12, y + 30, 0, [p.s * p.sz * e, p.sz * e], function () { mandoBust(g, lt, arm); });      // 쓴 이 뒤쪽에 허리부터
  g.globalAlpha = 1;
} });
// 손목에서 앞으로 뿜는 불길
X.kind('mando_flame', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = out(u01(f / 0.15)), a = fade(f, 0.5), fl = V.calmN ? 1 : 0.85 + 0.3 * hs(Math.floor(time * 30), 7), i;
  at(g, x, y, p.a, 1, function () { [[MD.flame, 1, 9], [MD.hot, 0.7, 5], [W, 0.4, 2.4]].forEach(function (C) { g.globalAlpha = a; g.fillStyle = C[0]; U.lens(g, 0, p.len * q * C[1] * fl, C[2] * fl); g.fill(); });
    g.globalAlpha = a * 0.6; g.fillStyle = MD.flame; g.beginPath(); for (i = 0; i < 5; i++) { var d = p.len * q * (0.3 + i * 0.15), o = (hs(i, Math.floor(time * 20)) - 0.5) * 14; disc(g, d, o, 3 + i, 3 + i, 1); } g.fill(); });
  g.globalAlpha = 1;
} });
// 휘파람 새: 손목에서 작은 유도탄 여럿이 위로 솟았다가 꼬리를 그리며 적마다 꽂힌다
X.kind('mando_birds', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var i, j;
  for (i = 0; i < p.to.length; i++) { var w = V.vu && V.vu[p.to[i]]; if (!w) continue; var tx = w.x * 16 + 8, ty = w.y * 16 - 6, cxp = x + (hs(i, 3) - 0.5) * 80, cyp = y - 34 - hs(i, 5) * 20, q = u01((f - i * 0.04) / 0.45), P = function (z) { var u = 1 - z; return [u * u * x + 2 * u * z * cxp + z * z * tx, u * u * y + 2 * u * z * cyp + z * z * ty]; };
    if (q <= 0) continue;
    if (q < 1) { g.fillStyle = MD.smoke; g.globalAlpha = 0.55; g.beginPath(); for (j = 1; j <= 7; j++) { var z = max(0, q - j * 0.04), pt = P(z); disc(g, pt[0], pt[1], 2 + j * 0.8, 2 + j * 0.8, 1); } g.fill();      // 꼬리
      var h = P(q), h2 = P(min(1, q + 0.02)); g.globalAlpha = 1; at(g, h[0], h[1], Math.atan2(h2[1] - h[1], h2[0] - h[0]), 1.7, function () { col(g, MD.dark, [-5, -1.6, 3, -1.6, 6, 0, 3, 1.6, -5, 1.6]); col(g, MD.hot, [-5, -1, -8, 0, -5, 1]); }); }
    else { var z2 = u01((f - i * 0.04 - 0.45) / 0.2); if (z2 < 1) { g.globalAlpha = 1 - z2; g.fillStyle = MD.flame; g.beginPath(); star(g, tx, ty, 6 + 10 * z2, 6); g.fill(); ball(g, MD.hot, tx, ty, 3 + 4 * z2); } } }      // 꽂혀 터진다
  g.globalAlpha = 1;
} });
function mando(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.3; wait(sid, T);
  reg(sid, big, 'mando', function (c) {
    var s = c.dx < -0.01 ? -1 : 1; c.o = [c.ux, c.uy, s]; c.dim(T + 1.3).castPose(MD.steel).pose('rise', T, 2).sfx('stibuClang');
    c.fx('mando_bust', { x: c.ux, y: c.uy, s: s, sz: big ? 1.2 : 1.05, dur: T + 1.1 });
  }, function (c) {
    var to = [], s = c.o[2], z = big ? 1.2 : 1.05, wx = c.ux + s * (-12 + 31 * z) / 16, wy = c.uy + (30 - 35 * z) / 16, tx = 0, ty = 0; c.hits(function (x, y, k, u) { if (u) { to.push(u.id); tx += x; ty += y; } }, 8); var n = max(1, to.length), fa = to.length ? Math.atan2(ty / n - wy, tx / n - wx) : (s > 0 ? 0 : PI);      // 손목 자리 (그림과 같은 셈)
    c.fx('mando_flame', { x: wx, y: wy, a: fa, len: big ? 70 : 56, dur: 0.55 }); c.sfx('fireRoar');
    c.boom('whirl').shake(big ? 0.36 : 0.26).stop(big ? 0.06 : 0.04);
    c.at(0.15, function () { c.fx('mando_birds', { x: wx, y: wy, to: to, dur: big ? 1.0 : 0.9 }); c.sfx('fallWhistle'); });
    c.at(0.6, function () { c.sfx('boom').shake(big ? 0.4 : 0.3); c.fx('shock', { x: c.ux, y: c.uy, r0: 10, r: big ? 52 : 44, w: 4, c: MD.flame, dust: MD.smoke, dur: 0.5 }); });
    c.hits(function (x, y, k) { c.at(0.62 + k * 0.03, function () { c.burst(x, y - 0.3, [MD.flame, MD.hot, MD.smoke], 4, { spd: 60, up: 50, grav: 120, life: 0.5, size: 2 }); }); }, 8);
  });
}
mando('w_mando', false); mando('w_mando_x', true);

// ───────── 보바 펫 · 제트팩 사냥 / 손목 로켓: 비스듬히 나는 사냥꾼 ─────────
var BB = { armor: '#5a6a48', adk: '#2a3220', light: '#8a9a6a', visor: '#0a0a10', red: '#a8301e', cape: '#5a3a24', flame: '#ffb03a', hot: '#fff0b0', shot: '#ff6a2a', smoke: '#c8c4bc', sdk: '#6a665e' };
// 옆모습 (+x 를 본다, 원점 = 허리): 뒤로 뻗은 두 다리, 등의 제트팩과 위의 로켓 머리, 펄럭이는 짧은 망토, 앞으로 뻗어 쏘는 팔, 옆에서 본 투구
function bobaFig(g, k, fl) {
  col(g, BB.flame, [-12, 2, -18, 2, -16 - 4, 4 + 22 * fl, -16 + 4, 4 + 22 * fl]); col(g, BB.hot, [-13.6, 2, -16.4, 2, -15, 2 + 13 * fl]);      // 불
  col(g, BB.cape, [-6, -18, -14, -14, -26, -4 + k, -20, 0 + k, -10, -6]);      // 망토
  col(g, BB.adk, [-4, 0, -10, 8, -22, 14, -26, 12, -24, 9, -14, 4, -8, -2]); col(g, BB.armor, [2, 0, -2, 8, -12, 16, -18, 17, -16, 13, -8, 6, -4, -2]);      // 두 다리
  col(g, BB.adk, [-19, -20, -16, -26, -13, -20, -11, 2, -19, 2]); col(g, BB.light, [-18, -19, -16, -24, -14, -19, -13, 0, -18, 0]);      // 제트팩과 로켓 머리
  col(g, BB.adk, [-8, -20, 6, -20, 8, -8, 4, 2, -8, 2, -10, -8]); col(g, BB.armor, [-6, -18, 5, -18, 6, -9, 3, 0, -6, 0, -8, -9]); col(g, BB.red, [-4, -14, 3, -14, 3, -11, -4, -11]);      // 몸
  g.fillStyle = BB.adk; g.beginPath(); seg(g, 3, -16, 13, -12, 4.4, 1); seg(g, 13, -12, 22, -14, 3.8, 1); g.fill(); col(g, BB.visor, [20, -17, 32, -16, 32, -13, 24, -12, 20, -11]);      // 앞으로 뻗은 팔과 블래스터
  col(g, BB.adk, [-4, -20, -6, -30, -1, -36, 7, -35, 10, -28, 9, -20]); col(g, BB.armor, [-3, -21, -5, -29, -1, -34, 6, -33, 9, -27, 8, -21]);      // 투구
  col(g, BB.visor, [2, -29, 10, -29, 10, -26, 7, -26, 7, -21, 5, -21, 5, -26, 2, -26]); g.fillStyle = BB.adk; g.fillRect(-4, -44, 1.4, 12);      // 눈가리개와 거리재개
}
X.kind('boba_fly', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = X.ease(u01(f / 0.85)), px = x + cos(p.a) * p.len * q, py = y + 6 - sin(q * PI) * 10 + sin(p.a) * p.len * q, a = min(1, f * 8) * fade(f, 0.88), S = p.sz, fl = V.calmN ? 1 : 0.8 + 0.4 * hs(Math.floor(time * 30), 3), k = V.calmN ? 0 : sin(time * 18) * 3;
  g.globalAlpha = a * 0.3; ball(g, '#000', px, y + 6 + sin(p.a) * p.len * q, 14 * S, 4 * S);
  g.globalAlpha = a; at(g, px, py, -0.3 * p.s, [S * p.s, S], function () { bobaFig(g, k, fl); });
  g.globalAlpha = 1;
} });
// 손목 로켓 (각성의 마지막): 굵은 연기 꼬리를 끌고 날아가 크게 터진다
X.kind('boba_rocket', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = out(u01(f / 0.35)), ex = x + cos(p.a) * p.len * q, ey = y + sin(p.a) * p.len * q, a = fade(f, 0.55), i, b = u01((f - 0.35) / 0.5);
  [[BB.sdk, 1.25, 0.5], [BB.smoke, 1, 0.75]].forEach(function (C) { g.globalAlpha = a * C[2]; g.fillStyle = C[0]; g.beginPath(); for (i = 0; i < 10; i++) { var z = i / 10 * q, sx = x + cos(p.a) * p.len * z, sy = y + sin(p.a) * p.len * z - i * 1.4 - b * 10; disc(g, sx, sy, (3 + i * 0.9 + b * 4) * C[1], (3 + i * 0.9 + b * 4) * C[1], 1); } g.fill(); });      // 연기 꼬리
  if (q < 1) { g.globalAlpha = 1; at(g, ex, ey, p.a, 1, function () { col(g, BB.red, [-7, -2.4, 5, -2.4, 9, 0, 5, 2.4, -7, 2.4]); col(g, BB.flame, [-7, -2, -14, 0, -7, 2]); }); }
  if (b > 0) { var R = p.sz * out(b), ba = 1 - u01((b - 0.4) / 0.6); g.globalAlpha = ba * 0.7; g.fillStyle = BB.sdk; g.beginPath(); for (i = 0; i < 8; i++) { var an = i / 8 * PI * 2; disc(g, ex + cos(an) * R * 0.7, ey - 10 + sin(an) * R * 0.45 - b * 14, R * 0.4, R * 0.36, 1); } g.fill();      // 연기
    g.globalAlpha = ba; g.fillStyle = BB.flame; g.beginPath(); star(g, ex, ey - 8, R * 0.9, 9); g.fill(); ball(g, BB.hot, ex, ey - 8, R * 0.45, R * 0.4); }      // 불꽃
  g.globalAlpha = 1;
} });
function boba(sid, big) {
  if (!DS.SKILLS[sid]) return; var B = DS.SKILLS[sid].beats;
  reg(sid, big, 'boba', function (c) {
    c.o = [c.ux, c.uy]; c.dim(B[2] + 1.0).castPose(BB.flame).pose('rise', B[0], 3).sfx('hf_fire');
    c.fx('boba_fly', { x: c.ux, y: c.uy, a: c.ang, s: c.dx < -0.01 ? -1 : 1, len: c.tiles.length * 16, sz: big ? 1.4 : 1.25, dur: B[2] + 0.5 });
  }, function (c, i) {
    var last = i === B.length - 1, L = c.tiles.length, z = (B[i] + 0.1) / (B[2] + 0.5) / 0.85, fx0 = c.o[0] + cos(c.ang) * L * z, fy0 = c.o[1] - 0.9 + sin(c.ang) * L * z;
    c.hits(function (x, y, k) { if (k < 4) c.fx('beam', { x0: fx0, y0: fy0, x1: x, y1: y - 0.3, w: last ? 2.4 : 1.8, c: BB.shot, c2: BB.hot, dur: 0.14 }); c.burst(x, y - 0.3, [BB.shot, BB.hot, BB.adk], 3, { spd: 50, up: 30, life: 0.35, size: 2 }); }, 6);
    c.sfx('hf_laser').shake(last ? 0.3 : 0.16).stop(last ? 0.05 : 0.02);
    if (last && big) { var ex = c.o[0] + cos(c.ang) * L * 0.9, ey = c.o[1] + sin(c.ang) * L * 0.9; c.fx('boba_rocket', { x: fx0, y: fy0, a: Math.atan2(ey - fy0, ex - fx0), len: Math.sqrt((ex - fx0) * (ex - fx0) + (ey - fy0) * (ey - fy0)) * 16, sz: 58, dur: 1.1 }); c.at(0.38, function () { c.boom('boom').shake(0.46).stop(0.09).light(ex, ey, 56, BB.flame, 0.85, 0.45); c.fx('shock', { x: ex, y: ey, r0: 6, r: 58, w: 5, c: BB.flame, dust: BB.sdk, dur: 0.5 }); c.burst(ex, ey - 0.5, [BB.flame, BB.hot, BB.red, BB.sdk], 18, { spd: 90, up: 70, grav: 140, life: 0.7, size: 3 }); c.fx('crack', { x: ex, y: ey + 0.2, r: 32, n: 8, c: BB.red, dur: 2 }); }); }
    else if (last) c.fx('crack', { x: c.o[0] + cos(c.ang) * L * 0.6, y: c.o[1] + sin(c.ang) * L * 0.6 + 0.2, r: 26, n: 7, c: BB.shot, dur: 1.6 });
  });
}
boba('w_boba', false); boba('w_boba_x', true);

// ───────── 장화 신은 고양이 · 번개 찌르기 / 아홉 번째 목숨: 올려다보는 얼굴과 별빛 칼끝 ─────────
var PU = { fur: '#e8962a', fdk: '#a85a14', cream: '#fbe6c0', pink: '#f0909a', hat: '#3a2414', hdk: '#1e120a', plume: '#f4f0e0', blade: '#e8eef4', eye: '#1a1208', iris: '#9ad84a', shine: '#ffffff', star: '#fff6c8' };
// 깃털 모자를 두 앞발로 쥐고 올려다보는 고양이 얼굴. 눈동자가 세로 실눈에서 동그랗게 커지고, sw 가 되면 홱 가늘어진다
function pussFace(g, big, sw, k) {
  var s, i, E = [-11, 11], ry = 9.6 * (1 - sw * 0.62), pw = sw > 0 ? 1.6 : 1.6 + big * 4.6;
  g.fillStyle = PU.fdk; g.beginPath(); pk(g, [-26, -38, -22, -62, -8, -48]); pk(g, [26, -38, 22, -62, 8, -48]); disc(g, 0, -30, 30, 24, 1); g.fill();      // 귀와 머리의 그늘
  g.fillStyle = PU.fur; g.beginPath(); disc(g, 0, -31, 28, 22.4, 1); g.fill();
  g.fillStyle = PU.pink; g.beginPath(); pk(g, [-22, -42, -20, -56, -12, -47]); pk(g, [22, -42, 20, -56, 12, -47]); pk(g, [-3, -25, 3, -25, 0, -21.6]); g.fill();      // 귀 안과 코
  g.fillStyle = PU.fdk; g.beginPath(); pk(g, [-6, -52, 0, -44, 6, -52, 3, -53, 0, -48, -3, -53]); E.forEach(function (ex) { disc(g, ex, -34, 9.4, ry + 1, 1); }); g.fill();      // 이마 무늬와 눈테
  g.fillStyle = PU.cream; g.beginPath(); disc(g, -7, -20, 10, 7.4, 1); disc(g, 7, -20, 10, 7.4, 1); g.fill();      // 주둥이
  g.strokeStyle = PU.hdk; g.lineWidth = 1; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, -21.6); g.lineTo(0, -19); g.moveTo(-4, -17.4); g.quadraticCurveTo(-2, -16, 0, -19); g.quadraticCurveTo(2, -16, 4, -17.4);
  for (s = -1; s <= 1; s += 2) for (i = 0; i < 3; i++) { g.moveTo(s * 12, -21 + i * 2.4); g.lineTo(s * (34 + k), -24 + i * 4.6); } g.stroke(); g.lineCap = 'butt';      // 입과 수염
  g.fillStyle = PU.iris; g.beginPath(); E.forEach(function (ex) { disc(g, ex, -34, 8.4, ry, 1); }); g.fill();
  g.fillStyle = PU.eye; g.beginPath(); E.forEach(function (ex) { disc(g, ex, -34, min(7.9, pw), max(0.6, ry - 0.6), 1); }); g.fill();      // 세로 눈동자가 커진다 (sw 면 다시 실눈)
  if (big > 0.4 && !sw) { g.fillStyle = PU.shine; g.beginPath(); E.forEach(function (ex) { disc(g, ex - 2.6, -37.6, 2.6 * big, 2.6 * big, 1); disc(g, ex + 2.4, -31, 1.2 * big, 1.2 * big, 1); }); g.fill(); }
  col(g, PU.hdk, [-30, -4, 30, -4, 26, 4, -26, 4]); g.fillStyle = PU.hat; g.beginPath(); pk(g, [-28, -3, 28, -3, 24, 2.4, -24, 2.4]); pk(g, [-14, -3, -12, -14, 0, -17, 12, -14, 14, -3]); g.fill();      // 앞에 쥔 모자
  g.fillStyle = PU.plume; g.beginPath(); g.moveTo(8, -12); g.quadraticCurveTo(30, -30, 42, -10); g.quadraticCurveTo(28, -20, 10, -7); g.closePath(); g.fill();      // 깃털
  g.fillStyle = PU.fdk; g.beginPath(); disc(g, -13, -2, 7, 6, 1); disc(g, 13, -2, 7, 6, 1); g.fill(); g.fillStyle = PU.fur; g.beginPath(); disc(g, -13, -2.6, 6, 5, 1); disc(g, 13, -2.6, 6, 5, 1); g.fill();
  g.fillStyle = PU.cream; g.beginPath(); for (i = -1; i <= 1; i++) { disc(g, -13 + i * 3, 1.4, 1.4, 1.2, 1); disc(g, 13 + i * 3, 1.4, 1.4, 1.2, 1); } g.fill();      // 모자 챙을 쥔 두 앞발
}
X.kind('puss_face', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.18)), big = out(u01((f - 0.12) / 0.3)), sw = f > p.sf ? 1 : 0, a = fade(f, 0.82), k = V.calmN ? 0 : sin(time * 6) * 1.5;
  g.globalAlpha = a; at(g, x + p.s * 18, y + 6, (V.calmN ? 0 : sin(time * 3) * 0.04) - sw * 0.1 * p.s, [p.sz * e, p.sz * e], function () { pussFace(g, big, sw, k); });
  g.globalAlpha = 1;
} });
// 가는 칼의 찌르기가 줄을 따라 번쩍이고, 칼끝마다 별 모양 빛이 튄다 (마지막 별이 가장 크다)
X.kind('puss_star', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var n = p.lean ? 4 : 7, i, a = fade(f, 0.55);
  for (i = 0; i < n; i++) { var z = u01((f - i * 0.04) / 0.12) * (1 - u01((f - i * 0.04 - 0.16) / 0.14)), last = i === n - 1, dd = (i + 1) / n * p.len, cx = x + cos(p.a) * dd, cy = y - 10 + sin(p.a) * dd + (last ? 0 : (hs(i, 3) - 0.5) * 16), an = p.a + (hs(i, 5) - 0.5) * 0.4; if (z <= 0) continue;
    g.globalAlpha = a * z; g.fillStyle = PU.blade; at(g, cx - cos(an) * 10, cy - sin(an) * 10, an, 1, function () { U.lens(g, -18, 10, 1.8); g.fill(); });
    var R = (last ? 20 : 9) * z; g.fillStyle = PU.fur; g.beginPath(); star(g, cx, cy, R * 1.2, last ? 5 : 4); g.fill(); g.fillStyle = PU.star; g.beginPath(); star(g, cx, cy, R, last ? 5 : 4); g.fill(); }
  g.globalAlpha = 1;
} });
function puss(sid, big) {
  if (!DS.SKILLS[sid]) return;
  reg(sid, big, 'puss', function (c) {
    var s = c.dx < -0.01 ? -1 : 1; c.o = [c.ux, c.uy]; c.dim(1.4).castPose(PU.fur).sfx('swoosh');
    c.fx('puss_face', { x: c.ux, y: c.uy, s: s, sz: big ? 1.2 : 1.0, sf: 0.55, dur: 0.85 });
  }, function (c) {
    var L = c.tiles.length * 16, x = c.o[0], y = c.o[1];
    c.at(0.42, function () { c.boom('sword').shake(big ? 0.38 : 0.28).stop(big ? 0.07 : 0.05); c.fx('puss_star', { x: x, y: y, a: c.ang, len: L, lean: c.lite, dur: 0.8 }); });      // 홱 바뀌어 찌른다 (피해는 엔진대로 먼저 들어가 있다)
    c.fx('uf_scar', { x: x + cos(c.ang) * 0.6, y: y + 0.3 + sin(c.ang) * 0.6, a: c.ang, len: L, w: 2, c: PU.fur, c2: PU.blade, grow: 0.15, dur: 1.4 });
    c.hits(function (hx, hy, k, u) { c.at(0.45 + k * 0.04, function () { c.fx('uf_slit', { x: hx, y: hy, tid: u && u.id, lx: hx, ly: hy, jx: 0, jy: -4, a: c.ang + 0.3, len: 26, w: 2, core: PU.fdk, c: PU.blade, dur: 0.25 }); c.sfx('pike_thrust'); }); }, 6);
  });
}
puss('w_puss', false); puss('w_puss_x', true);
})();
