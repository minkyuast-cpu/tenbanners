// 명품 필살기 (al): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   얼굴 · 몸 · 손은 그리지 않고 물건과 장면 하나로 그 사람이 되게 한다:
//   말풍선과 발굽 자국(echobrass.js) · 닻과 쇠사슬(keelguard.js) · 당근 펜과 소리 물결(voicecoil.js) · 발바닥 얼음과자(닉)
//   · 쭉 늘어나는 고무 띠(엘라스티걸) · 물 위의 물살(wakewheel.js).
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, W = '#ffffff', u01 = U.u01, out = U.out, frame = U.frame;
function reg(sid, big, guest, cast, beat) { if (DS.SKILLS[sid]) X.reg(sid, { tier: big ? 5 : 4, guest: guest, own: 1, cast: function (c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); cast(c); }, beat: beat }); }
function disc(g, x, y, rx, ry, keep) { if (!keep) g.beginPath(); g.moveTo(x + rx, y); g.ellipse(x, y, max(0.1, rx), max(0.1, ry), 0, 0, PI * 2); }
function seg(g, x0, y0, x1, y1, w, keep) { var dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / L * w / 2, ny = dx / L * w / 2; if (!keep) g.beginPath(); g.moveTo(x0 + nx, y0 + ny); g.lineTo(x1 + nx, y1 + ny); g.lineTo(x1 - nx, y1 - ny); g.lineTo(x0 - nx, y0 - ny); g.closePath(); if (!keep) g.fill(); }
// 둥근 끝의 굵은 줄: 어두운 테 위에 밝은 몸 (빛깔마다 path 하나)
function line2(g, P, w, c0, c1) { g.lineCap = 'round'; g.lineJoin = 'round'; [[c0, w + 2.6], [c1, w]].forEach(function (C) { if (!C[0]) return; g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); P.forEach(function (q) { g.moveTo(q[0], q[1]); for (var i = 2; i < q.length; i += 2) g.lineTo(q[i], q[i + 1]); }); g.stroke(); }); g.lineCap = 'butt'; g.lineJoin = 'miter'; }
function wait(sid, T) { X.def(sid, { beats: [T] }); }      // 한 방 그대로, 준비 동작의 틈만 둔다 (skdmg live 로 잰다)
function fade(f, a) { return f > a ? max(0, (1 - f) / (1 - a)) : 1; }
function band(g, P, w) { var n = P.length - 1, i, A, B, d, q, L = []; if (n < 1) return; g.beginPath(); for (i = 0; i <= n; i++) { A = P[max(0, i - 1)]; B = P[min(n, i + 1)]; d = Math.sqrt((B[0] - A[0]) * (B[0] - A[0]) + (B[1] - A[1]) * (B[1] - A[1])) || 1; q = w(i / n); L.push([(B[1] - A[1]) / d * q, -(B[0] - A[0]) / d * q]); g.lineTo(P[i][0] + L[i][0], P[i][1] + L[i][1]); } for (i = n; i >= 0; i--) g.lineTo(P[i][0] - L[i][0], P[i][1] - L[i][1]); g.closePath(); g.fill(); }      // 점을 잇는 띠, w = 그 자리의 반 굵기
function curve(a, n) { var P = [], i; for (i = 0; i <= n; i++) { var q = i / n, u = 1 - q; P.push([u * u * u * a[0] + 3 * u * u * q * a[2] + 3 * u * q * q * a[4] + q * q * q * a[6], u * u * u * a[1] + 3 * u * u * q * a[3] + 3 * u * q * q * a[5] + q * q * q * a[7]]); } return P; }      // 세 번 굽은 곡선의 점들
function star(g, x, y, r, n) { g.moveTo(x + r, y); for (var i = 1; i < n * 2; i++) { var an = i * PI / n, rr = i % 2 ? r * 0.28 : r; g.lineTo(x + cos(an) * rr, y + sin(an) * rr); } g.closePath(); }
function bolt1(g, x0, y0, x1, y1, n, amp, sd, w) { var dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / L, ny = dx / L, px = x0, py = y0, i; for (i = 1; i <= n; i++) { var q = i / n, o = i < n ? (hs(i, sd) - 0.5) * 2 * amp : 0, qx = x0 + dx * q + nx * o, qy = y0 + dy * q + ny * o; seg(g, px, py, qx, qy, w, 1); px = qx; py = qy; } }      // 들쭉날쭉한 번개 줄 (지금 path 에 더한다)
function upx(w) { return [w.x * 16 + 8, w.y * 16 + 2]; }      // 맞은 이의 발밑 (그림 좌표)
// 맞은 이들의 그림 좌표를 모은다
function pts(V, to, dy) { var P = [], i; for (i = 0; i < to.length; i++) { var w = V.vu && V.vu[to[i]]; if (w) P.push([w.x * 16 + 8, w.y * 16 + (dy || 0)]); } return P; }

// 닻을 들어 올리는 시간은 그대로 두고 쇠사슬은 keelguard에서 당긴다.
wait('w_incredible', 0.32); wait('w_incredible_x', 0.32);

// 당근 펜은 voicecoil에서 스피커를 편다. 원래 한 방의 시간표는 그대로 둔다.
wait('w_judy', 0.34); wait('w_judy_x', 0.34);

// 얼음과자와 동전은 sherbet.js에서 그린다. 연타를 나누기 전의 시각은 그대로 둔다.
wait('w_nick', 0.3); wait('w_nick_x', 0.3);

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

})();
