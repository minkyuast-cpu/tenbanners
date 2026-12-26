// 명품 필살기 (ag): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   열 명은 얼굴과 몸을 크게 그대로 그리지 않고 물건 · 그림자 · 동작으로 알아보게 한다 (원작 그림을 옮기지 않는다):
//   큰 카세트와 테이프(스타로드) · 손수 만든 폭탄과 줄무늬 꼬리(로켓) · 털 난 두 팔과 울음(츄바카) · 떠오르는 큰 바위와 은빛 구슬(그로구) · 쏟아지는 화살 서른(그린 애로우)
//   · 도는 봉과 노란 깃털(로빈) · 옅은 붉은 창문과 거미줄 같은 전기(블랙 위도우) · 하늘을 긁는 갈고리와 악어 이빨(후크 선장) · 세 번 감기는 연기와 별 구름(지니) · 해 아래 큰 눈송이(올라프).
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


// ───────── 스타로드 · 쌍권총 난사 / 어썸 믹스: 뒤쪽 위의 카세트와 적들을 감는 테이프 리본 ─────────
var QL = { body: '#2a2a32', bdk: '#121216', label: '#ff9a3a', lab2: '#ffd23a', reel: '#f4f0e8', rdk: '#8a8478', win: '#5a4a3a', ribbon: '#5a2e12', rib2: '#b8783a', rib3: '#e8b070', note: '#ffd23a', ndk: '#8a5a0a' };
function cassette(g, rot) {
  col(g, QL.bdk, [-62, -38, 62, -38, 62, 38, 46, 38, 38, 24, -38, 24, -46, 38, -62, 38]); col(g, QL.body, [-58, -34, 58, -34, 58, 34, 44, 34, 36, 20, -36, 20, -44, 34, -58, 34]);
  col(g, QL.label, [-52, -28, 52, -28, 52, -2, -52, -2]); col(g, QL.lab2, [-52, -22, 52, -22, 52, -16, -52, -16]); col(g, QL.win, [-26, -12, 26, -12, 26, 10, -26, 10]);
  [-22, 22].forEach(function (rx) { ball(g, QL.rdk, rx, -1, 15); ball(g, QL.reel, rx, -1, 13); ball(g, QL.bdk, rx, -1, 5); g.fillStyle = QL.reel; g.beginPath(); for (var j = 0; j < 6; j++) { var an = rot + j * PI / 3; pk(g, [rx + cos(an) * 3, -1 + sin(an) * 3, rx + cos(an + 0.3) * 6, -1 + sin(an + 0.3) * 6, rx + cos(an - 0.3) * 6, -1 + sin(an - 0.3) * 6]); } g.fill(); });      // 몸 · 띠 · 창 · 도는 두 바퀴 (글자 없음)
}
X.kind('quill_tape', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.2)), a = fade(f, 0.82), rot = V.calmN ? 0 : time * (8 + f * 12), S = 0.6 * p.sz * e, cx = x - p.s * 26, cy = y - 46, i, P = [], pull = out(u01((f - 0.55) / 0.12)), q = out(u01((f - 0.12) / 0.4));
  g.globalAlpha = a; at(g, cx, cy, V.calmN ? 0 : sin(time * 2) * 0.04, [S, S], function () { cassette(g, rot); });      // 뒤쪽 위에 선 카세트 (60%)
  for (i = 0; i < p.to.length; i++) { var w = V.vu && V.vu[p.to[i]]; if (w) P.push([w.x * 16 + 8, w.y * 16 - 8]); }
  P.sort(function (A, B) { return A[0] - B[0]; });
  if (P.length && q > 0) { var sx = cx + 20 * S * (p.s < 0 ? 1 : -1), sy = cy + 14 * S, Q = [[sx, sy]].concat(P), m = q * (Q.length - 1), lp = 11 * (1 - pull * 0.45);
    g.lineCap = 'round'; g.lineJoin = 'round'; [[QL.ribbon, 9], [QL.rib2, 5.4], [QL.rib3, 1.6]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); g.moveTo(sx, sy); for (var j = 1; j < Q.length; j++) { var z = min(1, m - j + 1); if (z <= 0) break; var A = Q[j - 1], B = Q[j], mx = (A[0] + B[0]) / 2, my = min(A[1], B[1]) - 26, ex = A[0] + (B[0] - A[0]) * z, ey = A[1] + (B[1] - A[1]) * z; g.quadraticCurveTo(A[0] + (mx - A[0]) * z, A[1] + (my - A[1]) * z, ex, ey); } g.stroke();
      g.beginPath(); for (j = 1; j < Q.length; j++) { var z2 = min(1, m - j + 1); if (z2 < 1) break; g.moveTo(Q[j][0] + lp, Q[j][1]); g.ellipse(Q[j][0], Q[j][1], lp, lp * 0.5, 0, 0, PI * 2); } g.stroke(); }); g.lineCap = 'butt'; g.lineJoin = 'miter'; }      // 풀려 나와 적마다 한 바퀴씩 감는 테이프 리본, 끝에 당겨 조인다
  var nb = u01((f - 0.66) / 0.3); if (nb > 0 && nb < 1) { g.globalAlpha = 1 - nb; [[QL.ndk, 1.15], [QL.note, 1]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); P.forEach(function (pt, j) { for (var k = 0; k < 2; k++) { var an = j * 1.7 + k * 2.4, r = 6 + out(nb) * 26, nx = pt[0] + cos(an) * r, ny = pt[1] - 6 + sin(an) * r * 0.6 - nb * 12, m = 1.3 * C[1]; disc(g, nx, ny, 3.4 * m, 2.6 * m, 1); pk(g, [nx + 2.6 * m, ny, nx + 3.8 * m, ny, nx + 3.8 * m, ny - 11 * m, nx + 8 * m, ny - 8 * m, nx + 8 * m, ny - 6 * m, nx + 2.6 * m, ny - 9 * m]); } }); g.fill(); }); }      // 감긴 자리마다 터지는 음표
  g.globalAlpha = 1;
} });
function quill(sid, big) {
  if (!DS.SKILLS[sid]) return;      // 여럿을 치는 기술이라 엔진 박자 그대로
  reg(sid, big, 'quill', function (c) { c.dim(1.8).castPose(QL.label).pose('rise', 0.2, 3).sfx('chant'); }, function (c) {
    var to = []; c.hits(function (x, y, k, u) { if (u) to.push(u.id); }, 6);
    c.fx('quill_tape', { x: c.ux, y: c.uy, s: c.dx < -0.01 ? -1 : 1, to: to, sz: big ? 1.2 : 1, dur: 1.5 });
    c.at(0.8, function () { c.boom('hf_note').shake(big ? 0.4 : 0.3).stop(0.06); c.hits(function (x, y) { c.burst(x, y - 0.4, [QL.note, QL.label, QL.rib2], 6, { spd: 70, up: 50, life: 0.5, size: 3 }); }, 6); });
    [0.15, 0.3, 0.45].forEach(function (z) { c.at(z, function () { c.sfx('tap'); }); });
  });
}
quill('w_quill', false); quill('w_quill_x', true);

// ───────── 로켓 · 쾅 장치 / 은하 최고 폭탄: 손수 만든 폭탄과 줄무늬 꼬리 ─────────
var RK = { metal: '#6a6e78', mdk: '#2a2c32', bolt: '#c8ccd4', red: '#ff3a2a', fur: '#8a6a4a', fdk: '#3a2a1c', fire: '#ff8a2a', hot: '#fff0b0', smoke: '#c8c4bc', sdk: '#5a5650' };
// 쓴 이 뒤에서 휘두르는 줄무늬 꼬리 (그림자처럼)
X.kind('rocket_tail', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var sw = sin(u01(f / 0.6) * PI) * 1.2, a = fade(f, 0.6), P = curve([0, 0, -18, -10 - sw * 10, -34, -30 + sw * 20, -30 + sw * 14, -52], 14), i;
  g.globalAlpha = a; at(g, x - p.s * 4, y - 4, 0, [p.s * 1.4, 1.4], function () { g.fillStyle = RK.fdk; band(g, P, function (q) { return 3 + 6 * sin(q * PI) + q * 2; }); g.fillStyle = RK.fur; band(g, P, function (q) { return 2 + 5 * sin(q * PI) + q * 1.4; });
    g.fillStyle = RK.fdk; g.beginPath(); for (i = 3; i < 14; i += 3) { var A = P[i]; disc(g, A[0], A[1], 4.6, 3, 1); } g.fill(); });      // 고리 무늬
  g.globalAlpha = 1;
} });
// 던진 폭탄: 볼트 박은 둥근 쇠통, 깜빡이는 빨간 불, 타들어 가는 심지. 높이 떠서 떨어질 자리로
X.kind('rocket_bomb', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = u01(f / 0.95), tx = p.tx * 16 + 8, ty = p.ty * 16, px = x + (tx - x) * q, py = y - 14 + (ty - y + 14) * q - sin(q * PI) * 70, S = p.sz, bl = Math.floor(time * 8) % 2;
  if (q >= 1) return;
  g.globalAlpha = 0.3; ball(g, '#000', tx, ty + 4, 10 * q, 3 * q); g.globalAlpha = 1;
  at(g, px, py, V.calmN ? 0 : q * 9, [S, S], function () { ball(g, RK.mdk, 0, 0, 10); ball(g, RK.metal, -1, -1, 8.6); col(g, RK.mdk, [-10, -2, 10, -2, 10, 2, -10, 2]); g.fillStyle = RK.bolt; g.beginPath(); for (var i = 0; i < 6; i++) { var an = i * PI / 3; disc(g, cos(an) * 6.4, sin(an) * 6.4, 1.1, 1.1, 1); } g.fill(); ball(g, bl ? RK.red : RK.mdk, 0, -6, 2.2); if (p.big) { g.fillStyle = RK.mdk; g.fillRect(4, -16, 1.2, 9); ball(g, bl ? RK.red : RK.hot, 4.6, -16, 1.6); }
    g.strokeStyle = RK.fdk; g.lineWidth = 1.2; g.beginPath(); g.moveTo(-3, -9); g.quadraticCurveTo(-6, -14, -2, -16); g.stroke(); ball(g, RK.hot, -2, -16, 1.6 + bl); });      // 심지의 불꽃
} });
// 터짐 하나: 별처럼 갈라진 불꽃, 노란 심지, 말려 오르는 연기
X.kind('rocket_blast', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.25)), a = fade(f, 0.35), R = p.sz * e, i;
  g.globalAlpha = a * 0.7; g.fillStyle = RK.sdk; g.beginPath(); for (i = 0; i < 7; i++) { var an = i / 7 * PI * 2; disc(g, x + cos(an) * R * 0.8, y - 10 - f * 18 + sin(an) * R * 0.4, R * 0.42, R * 0.36, 1); } g.fill();
  g.globalAlpha = a; g.fillStyle = RK.fire; g.beginPath(); star(g, x, y - 8, R * 1.1, 8); g.fill(); g.fillStyle = RK.hot; g.beginPath(); star(g, x, y - 8, R * 0.6, 8); g.fill();
  g.globalAlpha = 1;
} });
function rocket(sid, big) {
  if (!DS.SKILLS[sid]) return; var B = DS.SKILLS[sid].beats;
  reg(sid, big, 'rocket', function (c) {
    var s = c.dx < -0.01 ? -1 : 1; c.dim(1.9).castPose(RK.fire).pose('back', 0.2, 3).sfx('swoosh');
    c.fx('rocket_tail', { x: c.ux, y: c.uy, s: s, dur: 0.9 });
    c.fx('rocket_bomb', { x: c.ux, y: c.uy, tx: c.cx, ty: c.cy, sz: big ? 1.6 : 1.3, big: big, dur: 1.0 });
    c.at(0.6, function () { c.sfx('fallWhistle'); });
  }, function (c, i) {
    var last = i === B.length - 1, an = i * 2.1 + 0.5, r = i ? 1.2 : 0, x = c.cx + cos(an) * r, y = c.cy + sin(an) * r * 0.7;
    c.fx('rocket_blast', { x: x, y: y, sz: (big ? 26 : 20) * (last ? 1.6 : 1), dur: last ? 0.8 : 0.55 });
    c.boom(last ? 'meteorHit' : 'boom').shake(last ? (big ? 0.5 : 0.4) : 0.22).stop(last ? 0.08 : 0.03).light(x, y, last ? 60 : 36, RK.fire, 0.8, 0.3);
    c.burst(x, y - 0.4, [RK.fire, RK.hot, RK.sdk, RK.bolt], last ? 16 : 6, { spd: 90, up: 60, grav: 140, life: 0.6, size: 3 });
    if (last) { c.fx('shock', { x: c.cx, y: c.cy, r0: 8, r: big ? 64 : 54, w: 5, c: RK.fire, dust: RK.sdk, dur: 0.55 }); c.fx('crack', { x: c.cx, y: c.cy + 0.2, r: big ? 36 : 30, n: 9, c: RK.fdk, dur: 2.2 }); }
  });
}
rocket('w_rocket', false); rocket('w_rocket_x', true);

// ───────── 츄바카 · 우렁찬 울음 / 팔을 뽑는 버릇: 털 난 두 팔과 울음 ─────────
var CH = { fur: '#8a5a32', fdk: '#3e2614', light: '#c8925a', roar: '#f4e8d8', steel: '#c8ccd4', sdk: '#5a5e68', wire: '#e8a83a' };
// 울음: 쓴 이에게서 굵은 반달 물결이 퍼진다
X.kind('chewie_roar', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var i, a = fade(f, 0.5);
  g.lineCap = 'round';
  for (i = 0; i < 4; i++) { var q = u01((f - i * 0.12) / 0.5); if (q <= 0 || q >= 1) continue; g.globalAlpha = a * (1 - q); g.strokeStyle = i % 2 ? CH.light : CH.roar; g.lineWidth = 5 * (1 - q) + 1; g.beginPath(); g.ellipse(x + p.s * 6, y - 18, 10 + q * 60, 6 + q * 36, 0, p.s > 0 ? -1.1 : PI - 1.1, p.s > 0 ? 1.1 : PI + 1.1); g.stroke(); }
  g.lineCap = 'butt'; g.globalAlpha = 1;
} });
// 털 난 큰 두 팔의 그림자가 양쪽에서 크게 휘둘러진다 (몸은 그리지 않는다)
function furArm(g, L) { var P = [], i, n = 10; for (i = 0; i <= n; i++) { var q = i / n, w = 9 - q * 3; P.push([q * L, -w - (i % 2 ? 3 : 0)]); } for (i = n; i >= 0; i--) { var q2 = i / n, w2 = 9 - q2 * 3; P.push([q2 * L, w2 + (i % 2 ? 3 : 0)]); } return P; }      // 털이 삐죽한 팔의 윤곽
X.kind('chewie_arms', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = out(u01(f / 0.35)), a = fade(f, 0.6), s, L = p.sz;
  for (s = -1; s <= 1; s += 2) { var an = (s < 0 ? PI : 0) + s * (-1.6 + q * 2.4); at(g, x, y - 14, an, 1, function () {
    var A = furArm(g, L); g.globalAlpha = a; g.fillStyle = CH.fdk; g.beginPath(); pk(g, [].concat.apply([], A.map(function (v) { return [v[0], v[1] * 1.15]; }))); g.fill(); g.fillStyle = CH.fur; g.beginPath(); pk(g, [].concat.apply([], A)); g.fill();
    g.fillStyle = CH.light; g.beginPath(); for (var i = 2; i < 9; i += 2) pk(g, [i * L / 10, -2, i * L / 10 + 6, -5, i * L / 10 + 3, 0]); g.fill();      // 털결
    ball(g, CH.fdk, L + 4, 0, 9, 8); g.fillStyle = CH.roar; g.beginPath(); for (i = -1; i <= 1; i++) pk(g, [L + 10, i * 4 - 1, L + 16, i * 5, L + 10, i * 4 + 1]); g.fill(); });      // 주먹과 발톱
    if (q > 0.3 && q < 1) { g.globalAlpha = a * 0.4; g.strokeStyle = CH.light; g.lineWidth = 6; g.beginPath(); g.ellipse(x, y - 14, L + 8, (L + 8) * 0.6, 0, an - s * 1.2, an, s < 0); g.stroke(); } }      // 휘두른 자취
  g.globalAlpha = 1;
} });
// 팔을 뽑는 버릇 (각성): 뽑힌 쇠 팔 하나가 빙글빙글 날아간다
X.kind('chewie_bolt', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = u01(f / 0.8), px = x + p.s * 70 * q, py = y - 30 - sin(q * PI) * 46, a = fade(f, 0.8);
  g.globalAlpha = a; at(g, px, py, V.calmN ? 0.6 : q * 14, [1.5, 1.5], function () { col(g, CH.sdk, [-14, -3.4, 0, -3.4, 2, -1, 2, 1, 0, 3.4, -14, 3.4]); col(g, CH.steel, [-13, -2.4, -1, -2.4, -1, 2.4, -13, 2.4]); ball(g, CH.sdk, 2, 0, 3.4); col(g, CH.sdk, [3, -2, 14, -3, 15, 3, 3, 2]); col(g, CH.steel, [14, -4, 19, -6, 18, -2, 20, 1, 18, 3, 14, 3]);
    g.strokeStyle = CH.wire; g.lineWidth = 1; g.beginPath(); g.moveTo(-14, -1); g.quadraticCurveTo(-19, -5, -21, 0); g.moveTo(-14, 1); g.quadraticCurveTo(-18, 6, -22, 3); g.stroke(); });      // 위팔 · 팔꿈치 · 아래팔 · 손, 끊어진 전선
  g.globalAlpha = 1;
} });
function chewie(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.3; wait(sid, T);
  reg(sid, big, 'chewie', function (c) {
    var s = c.dx < -0.01 ? -1 : 1; c.dim(T + 1.2).castPose(CH.light).pose('rise', T, 3).sfx('wolfHowl');
    c.fx('chewie_roar', { x: c.ux, y: c.uy, s: s, dur: T + 0.6 });
  }, function (c) {
    var s = c.dx < -0.01 ? -1 : 1;
    c.boom('shout').shake(big ? 0.44 : 0.34).stop(big ? 0.08 : 0.06);
    c.fx('chewie_arms', { x: c.ux, y: c.uy, sz: big ? 46 : 40, dur: 0.9 });
    c.at(0.2, function () { c.sfx('punch').shake(0.3); c.fx('shock', { x: c.ux, y: c.uy, r0: 10, r: big ? 52 : 44, w: 4, c: CH.light, dust: CH.fdk, dur: 0.5 }); c.hits(function (x, y) { c.burst(x, y - 0.4, [CH.fur, CH.light, CH.fdk], 4, { spd: 70, up: 40, life: 0.5, size: 2 }); }, 8); });
    if (big) c.at(0.3, function () { c.fx('chewie_bolt', { x: c.ux, y: c.uy, s: s, dur: 1.0 }); c.sfx('stibuClang'); });
  });
}
chewie('w_chewie', false); chewie('w_chewie_x', true);

// ───────── 그로구 · 작은 손의 힘 / 깊은 잠: 고요히 떠오르는 큰 바위 ─────────
var GR = { glow: '#a8f088', gdk: '#4a9a3a', rock: '#9a948a', rdk: '#5a554e', rlt: '#c8c2b6', orb: '#e8eef4', odk: '#8a94a4', dust: '#c8b8a0' };
// 큰 바위와 둘레의 작은 돌들이 고요히 떠오르고, 아래로 초록 숨결이 번진다. 곁에 작은 은빛 구슬 하나. 끝에 살며시 내려앉으며 먼지 고리
X.kind('grogu_rock', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.2)), up = X.ease ? X.ease(u01(f / 0.35)) * (1 - X.ease(u01((f - 0.7) / 0.18))) : 1, a = fade(f, 0.88), bx = x + p.s * 34, by = y + 18, lift = up * 30 * p.sz, wob = V.calmN ? 0 : sin(time * 3) * 2 * up, i, land = u01((f - 0.86) / 0.14);
  g.globalAlpha = a * 0.35 * up; [[GR.gdk, 1], [GR.glow, 0.6]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); for (i = 0; i < 3; i++) { var r = (24 + i * 14 + (V.calmN ? 0 : sin(time * 4 + i) * 3)) * p.sz * C[1]; disc(g, bx, by, r, r * 0.34, 1); } g.fill(); });      // 바위 아래로 번지는 초록 숨결
  g.globalAlpha = a * (0.3 - 0.15 * up); ball(g, '#000', bx, by + 2, 34 * p.sz, 8 * p.sz);
  g.globalAlpha = a; g.fillStyle = GR.rdk; g.beginPath(); for (i = 0; i < 6; i++) { var an = i / 6 * PI * 2 + (V.calmN ? 0 : time * 0.8), rx = bx + cos(an) * 44 * p.sz, ry = by - lift * (0.6 + 0.4 * hs(i, 3)) - 14 + sin(an) * 12 + wob, z = (3 + hs(i, 5) * 3) * p.sz; pk(g, [rx - z, ry, rx - z * 0.4, ry - z, rx + z, ry - z * 0.6, rx + z * 0.7, ry + z * 0.6]); } g.fill();      // 둘레의 작은 돌들
  at(g, bx, by - lift + wob, 0, [p.sz * e, p.sz * e], function () {
    col(g, GR.rdk, [-34, 0, -30, -18, -16, -32, 6, -35, 24, -27, 34, -11, 32, 3, 15, 8, -15, 8]); col(g, GR.rock, [-31, -1, -27, -17, -15, -29, 6, -32, 22, -25, 31, -11, 29, 2, 14, 6, -14, 6]);
    col(g, GR.rdk, [-29, -3, -14, 2, 14, 2, 28, -2, 26, 4, 12, 7, -12, 7, -27, 3]); col(g, GR.rlt, [-23, -18, -12, -27, 2, -29, -4, -23, -16, -15]);      // 아래쪽 그늘과 빛 받은 윗면
    g.strokeStyle = GR.rdk; g.lineWidth = 1.4; g.lineCap = 'round'; g.beginPath(); g.moveTo(-6, -30); g.lineTo(-2, -22); g.lineTo(-8, -14); g.lineTo(-4, -6); g.moveTo(16, -24); g.lineTo(12, -16); g.lineTo(18, -9); g.stroke(); g.lineCap = 'butt';      // 금 두 줄
    g.fillStyle = GR.gdk; g.beginPath(); g.moveTo(-14, -30); g.quadraticCurveTo(4, -38, 20, -27); g.quadraticCurveTo(4, -33, -14, -27); g.closePath(); g.fill();      // 이끼 한 줄
  });
  var ox = x - p.s * 10, oy = y - 30 + (V.calmN ? 0 : sin(time * 2.4) * 3); ball(g, GR.odk, ox, oy, 5.4); ball(g, GR.orb, ox - 0.8, oy - 0.8, 4.4); ball(g, W, ox - 2, oy - 2, 1.4);      // 곁에 떠 있는 작은 은빛 구슬
  if (land > 0 && land < 1) { g.globalAlpha = 1 - land; g.strokeStyle = GR.dust; g.lineWidth = 5 * (1 - land) + 1; g.beginPath(); g.ellipse(bx, by + 4, (30 + land * 40) * p.sz, (8 + land * 12) * p.sz, 0, 0, PI * 2); g.stroke(); }      // 먼지 고리
  g.globalAlpha = 1;
} });
function grogu(sid, big) {
  if (!DS.SKILLS[sid]) return;      // 피해가 없는 기술이라 엔진 박자 그대로
  reg(sid, big, 'grogu', function (c) { c.dim(1.8).castPose(GR.glow).sfx('holy'); c.fx('grogu_rock', { x: c.ux, y: c.uy, s: c.dx < -0.01 ? -1 : 1, sz: big ? 1.35 : 1.15, dur: 1.8 }); }, function (c) {
    c.at(1.55, function () { c.sfx('quakeHit').shake(big ? 0.24 : 0.16); });      // 살며시 내려앉는다
    c.at(0.4, function () { c.sfx('shield'); c.hits(function (x, y) { c.fx('shock', { x: x, y: y, r0: 2, r: 16, w: 2, c: GR.glow, dust: GR.gdk, dur: 0.5 }); c.burst(x, y - 0.6, [GR.glow, GR.gdk, W], 4, { spd: 20, up: 50, grav: -20, life: 0.8, size: 2 }); }, 10); });
  });
}
grogu('w_grogu', false); grogu('w_grogu_x', true);

// ───────── 그린 애로우 · 꼼수 화살 / 화살통을 다 비운다: 비스듬히 쏟아지는 화살 서른 ─────────
var GA = { shaft: '#2a5a24', fl: '#3ac84a', fdk: '#1a7a2a', tip: '#d8dce4', flash: '#eaffea', glow: '#8aff8a' };
// 하늘에서 초록 깃 화살들이 비스듬히 쏟아져 맞은 곳 둘레 땅에 촘촘히 꽂히고, 끝에 촉들이 한꺼번에 번쩍인다
X.kind('arrow_rain', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var n = p.lean ? 14 : p.n, i, A = [], fl = u01((f - 0.62) / 0.2), a = fade(f, 0.85), dx = -34, dy = -90, an = Math.atan2(-dy, -dx);
  for (i = 0; i < n; i++) { var z = out(u01((f - hs(i, 3) * 0.4) / 0.16)), gx = x + (hs(i, 5) - 0.5) * 2 * p.r, gy = y + (hs(i, 7) - 0.5) * p.r * 0.8; if (z > 0) A.push([gx + dx * (1 - z), gy + dy * (1 - z), z]); }
  function P(b, lx, ly) { var c = cos(an), sn = sin(an); return [b[0] + lx * c - ly * sn, b[1] + lx * sn + ly * c]; }
  function shape(b, Q) { Q.forEach(function (v, j) { var pt = P(b, v[0], v[1]); g[j ? 'lineTo' : 'moveTo'](pt[0], pt[1]); }); g.closePath(); }
  g.globalAlpha = a; [[GA.shaft, [[-30, -1.3], [0, -1.3], [0, 1.3], [-30, 1.3]]], [GA.fdk, [[-30, 0], [-38, -6], [-24, 0], [-38, 6]]], [GA.fl, [[-29, 0], [-36, -4.4], [-25, 0], [-36, 4.4]]]].forEach(function (L) { g.fillStyle = L[0]; g.beginPath(); A.forEach(function (b) { shape(b, L[1]); }); g.fill(); });      // 화살대와 초록 깃
  g.fillStyle = GA.tip; g.beginPath(); A.forEach(function (b) { if (b[2] < 1) shape(b, [[0, -3], [7, 0], [0, 3]]); }); g.fill();      // 날아오는 촉 (꽂히면 땅에 묻힌다)
  if (fl > 0 && fl < 1) { g.globalAlpha = 1 - fl; g.fillStyle = GA.flash; g.beginPath(); A.forEach(function (b) { star(g, b[0], b[1], 5 + 6 * fl, 4); }); g.fill(); }      // 한꺼번에 번쩍
  g.globalAlpha = a * 0.3; g.fillStyle = GA.fdk; g.beginPath(); A.forEach(function (b) { if (b[2] >= 1) disc(g, b[0], b[1] + 1, 4, 1.6, 1); }); g.fill();
  g.globalAlpha = 1;
} });
function arrow(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.32; wait(sid, T);
  reg(sid, big, 'greenarrow', function (c) {
    var t = tgt(c); c.dim(T + 1.5).castPose(GA.fl).pose('back', T, 2).sfx('arc_twang');
    c.fx('arrow_rain', { x: t.x, y: t.y, r: big ? 46 : 38, n: big ? 36 : 30, dur: T + 1.2 });
    c.at(0.1, function () { c.sfx('arc_volley'); });
  }, function (c) {
    var t = tgt(c);
    c.boom('arc_thock').shake(big ? 0.36 : 0.26).stop(0.05).light(t.x, t.y, 40, GA.glow, 0.6, 0.3); c.burst(t.x, t.y - 0.4, [GA.fl, GA.glow, GA.tip], 8, { spd: 70, up: 30, life: 0.4, size: 2 });
    c.hits(function (x, y, k) { if (k) c.at(0.2, function () { c.burst(x, y - 0.4, [GA.fl, GA.glow], 5, { spd: 60, up: 30, life: 0.4, size: 2 }); c.sfx('arc_thock'); }); }, 4);
    c.at(0.5, function () { c.sfx('star').shake(big ? 0.3 : 0.2); if (big) c.fx('crack', { x: t.x, y: t.y + 0.2, r: 32, n: 9, c: GA.fdk, dur: 2 }); });
  });
}
arrow('w_greenarrow', false); arrow('w_greenarrow_x', true);

// ───────── 로빈 · 긴 봉 찌르기 / 이럴 수가: 도는 봉, 꿰뚫는 찌르기, 노란 깃털 ─────────
var RB = { staff: '#3a3a40', sdk: '#141418', shine: '#d8dce4', cape: '#18181c', lining: '#ffd23a', ldk: '#d8a81a', red: '#d8282a' };
// 봉: 도는 동안에는 잔상 원 → 줄 전체를 꿰뚫는 굵은 찌르기 → 끝에 노란 깃털이 흩날린다
X.kind('robin_staff', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var sp = u01(f / 0.5), th = out(u01((f - 0.5) / 0.08)), a = fade(f, 0.82), R = 44 * p.sz, an = V.calmN ? 0.4 : sp * PI * 6, i, fe = u01((f - 0.58) / 0.42);
  if (sp < 1) { g.globalAlpha = a * 0.6; g.lineCap = 'round'; [[RB.shine, 9], [RB.lining, 3]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); g.ellipse(x, y - 14, R, R * 0.85, 0, an - 2.4, an); g.stroke(); g.beginPath(); g.ellipse(x, y - 14, R, R * 0.85, 0, an + PI - 2.4, an + PI); g.stroke(); }); g.lineCap = 'butt'; }      // 도는 봉의 잔상 원
  else { var e0 = 16 + (p.len + 12 - 16) * th, wv = 1 + 0.6 * (1 - u01((f - 0.58) / 0.2)); g.globalAlpha = a; at(g, x, y - 14, p.a, 1, function () {
    g.globalAlpha = a * 0.35; col(g, RB.lining, [0, -10 * wv, e0, -3, e0 + 10, 0, e0, 3, 0, 10 * wv]); g.globalAlpha = a;      // 찌르기의 빛줄기
    col(g, RB.sdk, [-18, -5.4, e0, -5.4, e0 + 6, 0, e0, 5.4, -18, 5.4]); col(g, RB.staff, [-18, -3.8, e0, -3.8, e0 + 4.4, 0, e0, 3.8, -18, 3.8]); g.fillStyle = RB.shine; g.beginPath(); for (i = 1; i < 6; i++) g.rect(-18 + (e0 + 18) * i / 6 - 1.2, -5.6, 2.4, 11.2); g.fill(); col(g, RB.red, [-4, -6, 4, -6, 4, 6, -4, 6]); }); }      // 줄 전체를 꿰뚫는 굵은 봉
  if (fe > 0 && fe < 1) { var ex = x + cos(p.a) * p.len, ey = y - 14 + sin(p.a) * p.len; g.globalAlpha = 1 - fe; [[RB.ldk, 1.2], [RB.lining, 1]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); for (i = 0; i < 12; i++) { var b2 = i / 12 * PI * 2 + hs(i, 3), r = 8 + out(fe) * (30 + hs(i, 5) * 24), fx = ex - cos(p.a) * hs(i, 7) * p.len * 0.6 + cos(b2) * r, fy = ey - sin(p.a) * hs(i, 7) * p.len * 0.6 + sin(b2) * r * 0.6 + fe * fe * 20, rot = b2 + fe * 4 * (i % 2 ? 1 : -1), L = 7 * C[1], w = 2.4 * C[1]; g.moveTo(fx - cos(rot) * L, fy - sin(rot) * L); g.quadraticCurveTo(fx - sin(rot) * w, fy + cos(rot) * w, fx + cos(rot) * L, fy + sin(rot) * L); g.quadraticCurveTo(fx + sin(rot) * w, fy - cos(rot) * w, fx - cos(rot) * L, fy - sin(rot) * L); g.closePath(); } g.fill(); }); }      // 흩날리는 노란 깃털 열둘
  g.globalAlpha = 1;
} });
function robin(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.3; wait(sid, T);
  reg(sid, big, 'robin', function (c) {
    c.dim(T + 1.3).castPose(RB.lining).pose('rise', T, 3).sfx('leap');
    c.fx('robin_staff', { x: c.ux, y: c.uy, a: c.ang, len: c.tiles.length * 16, sz: big ? 1.2 : 1, dur: T + 1.0 });
    c.at(0.1, function () { c.sfx('whirl'); });
  }, function (c) {
    var L = c.tiles.length * 16;
    c.at(0.36, function () { c.boom('pike_thrust').shake(big ? 0.4 : 0.3).stop(big ? 0.07 : 0.05); c.hits(function (x, y, k) { c.at(k * 0.03, function () { c.burst(x, y - 0.5, [RB.lining, RB.red, RB.shine], 6, { spd: 70, up: 30, life: 0.4, size: 2 }); c.fx('shock', { x: x, y: y, r0: 2, r: 20, w: 3, c: RB.lining, dust: RB.sdk, dur: 0.3 }); }); }, 6); c.fx('uf_scar', { x: c.ux + cos(c.ang) * 0.6, y: c.uy + 0.3 + sin(c.ang) * 0.6, a: c.ang, len: L, w: 3, c: RB.lining, c2: W, grow: 0.1, dur: 1.2 }); });
  });
}
robin('w_robin', false); robin('w_robin_x', true);

// ───────── 블랙 위도우 · 위도우 바이트 / 붉은 방의 그림자: 옅은 붉은 창문과 굵은 거미줄 전기 ─────────
var WD = { red: '#c81e2a', rdk: '#3a060c', glow: '#5ad8ff', gdk: '#1a6aa8', core: '#f0fcff' };
X.kind('widow_window', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.25)), a = fade(f, 0.75) * 0.25, Wd = 33 * p.sz * e, H = 17 * p.sz * e, sk = 9 * p.sz, i, j;
  function Q(u, v) { return [x - Wd + u * 2 * Wd + v * sk, y - H + v * 2 * H]; }
  g.globalAlpha = a; g.fillStyle = WD.red; g.beginPath(); for (i = 0; i < 3; i++) for (j = 0; j < 2; j++) { var a1 = Q(i / 3 + 0.03, j / 2 + 0.05), b1 = Q((i + 1) / 3 - 0.03, j / 2 + 0.05), c1 = Q((i + 1) / 3 - 0.03, (j + 1) / 2 - 0.05), d1 = Q(i / 3 + 0.03, (j + 1) / 2 - 0.05); pk(g, [a1[0], a1[1], b1[0], b1[1], c1[0], c1[1], d1[0], d1[1]]); } g.fill();      // 옅은 붉은 창 칸 여섯 (반 크기)
  g.globalAlpha = 1;
} });
// 쓴 이에게서 적마다 뻗은 굵은 전기 줄이 둘레끼리 이어지고, 끝에 한꺼번에 당겨지며 번쩍인다
X.kind('widow_web', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var i, j, sd = V.calmN ? 3 : Math.floor(time * 24), P = [], q = out(u01(f / 0.28)), a = fade(f, 0.75), tg = out(u01((f - 0.62) / 0.08)), fl = tg > 0 ? 1 - u01((f - 0.7) / 0.2) : 0, amp = 7 * (1 - tg) + 1, cy = y - 16, L = [];
  for (i = 0; i < p.to.length; i++) { var w = V.vu && V.vu[p.to[i]]; if (w) P.push([w.x * 16 + 8, w.y * 16 - 8]); }
  P.sort(function (A, B) { return Math.atan2(A[1] - cy, A[0] - x) - Math.atan2(B[1] - cy, B[0] - x); });
  P.forEach(function (pt) { L.push([x, cy, x + (pt[0] - x) * q, cy + (pt[1] - cy) * q, 6]); });      // 바큇살
  if (q >= 1 && P.length > 1) for (i = 0; i < P.length; i++) { var A = P[i], B = P[(i + 1) % P.length], z = out(u01((f - 0.28 - i * 0.03) / 0.16)); if (z <= 0) continue; for (j = 1; j <= 2; j++) { var m = j / 2.6, ax = x + (A[0] - x) * m, ay = cy + (A[1] - cy) * m, bx = x + (B[0] - x) * m, by = cy + (B[1] - cy) * m; L.push([ax, ay, ax + (bx - ax) * z, ay + (by - ay) * z, 3]); } L.push([A[0], A[1], A[0] + (B[0] - A[0]) * z, A[1] + (B[1] - A[1]) * z, 4]); }      // 둘레를 잇는 실
  [[WD.gdk, 4.6, 1], [WD.glow, 2.6, 1], [WD.core, 1, 0.5 + fl * 0.5]].forEach(function (C, k) { g.globalAlpha = a * C[2]; g.fillStyle = C[0]; g.beginPath(); L.forEach(function (l, n) { bolt1(g, l[0], l[1], l[2], l[3], l[4], amp, sd + n * 3, C[1] + (k === 2 ? fl * 0.8 : 0)); }); g.fill(); });      // 굵은 세 겹 (당겨지면 곧게 펴지며 흰빛)
  g.globalAlpha = a; g.fillStyle = WD.core; g.beginPath(); P.forEach(function (pt) { disc(g, pt[0], pt[1], 3.4 * q + fl * 1.6, 3.4 * q + fl * 1.6, 1); }); disc(g, x, cy, 4, 4, 1); g.fill();
  g.globalAlpha = 1;
} });
function widow(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.3; wait(sid, T);
  reg(sid, big, 'widow', function (c) {
    c.dim(T + 1.3).castPose(WD.red).pose('sink', T, 2).sfx('zap');
    c.fx('widow_window', { x: c.ux, y: c.uy, sz: big ? 1.3 : 1.1, dur: T + 1.3 }); if (big) c.wash(WD.rdk, 0.06, 0.8);
  }, function (c) {
    var to = []; c.hits(function (x, y, k, u) { if (u) to.push(u.id); }, 10);
    c.boom('zap').shake(big ? 0.36 : 0.26).stop(big ? 0.07 : 0.05).light(c.ux, c.uy, 46, WD.glow, 0.6, 0.4);
    c.fx('widow_web', { x: c.ux, y: c.uy, to: to, dur: 1.1 });
    c.at(0.7, function () { c.boom('thunderBig').shake(big ? 0.4 : 0.3).stop(0.06); c.hits(function (x, y) { c.burst(x, y - 0.5, [WD.glow, WD.core], 6, { spd: 60, up: 30, life: 0.4, size: 2 }); }, 10); });      // 한꺼번에 당긴다
  });
}
widow('w_widow', false); widow('w_widow_x', true);

// ───────── 후크 선장 · 갈고리의 위협 / 졸리 로저의 대포: 하늘을 긁는 큰 갈고리와 땅에서 닫히는 악어 이빨 ─────────
var HK = { steel: '#e8ecf2', sdk: '#5a5e68', cuff: '#8a1a2a', gold: '#e8c04a', cloth: '#f4ecd8', cdk: '#a89a7a', jaw: '#3a6a2a', jdk: '#1a3a14', tooth: '#fffbe8', gum: '#c83a4a' };
// 큰 쇠갈고리 하나가 하늘에서 내려와 돛천을 찢듯 긁는다: 지나간 자리에 찢어진 천 조각이 벌어진다
X.kind('hook_claw', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = out(u01(f / 0.45)), a = fade(f, 0.8), cx = x + p.s * (-40 + 90 * q), cy = y - 70 + 40 * sin(q * PI), S = p.sz, i;
  g.globalAlpha = a; g.fillStyle = HK.cdk; g.beginPath(); for (i = 0; i < 3; i++) { var sx0 = x - p.s * 40 + i * 4, sx1 = cx, oy = -70 + i * 9; g.moveTo(sx0, y + oy); for (var j = 1; j <= 6; j++) { var z = j / 6, xx = sx0 + (sx1 - sx0) * z, yy = y + oy + 40 * sin(z * q * PI) + (j % 2 ? -3 : 3); g.lineTo(xx, yy - 2); } for (j = 6; j >= 0; j--) { var z2 = j / 6, xx2 = sx0 + (sx1 - sx0) * z2, yy2 = y + oy + 40 * sin(z2 * q * PI) + (j % 2 ? -3 : 3); g.lineTo(xx2, yy2 + 2 + 4 * q); } g.closePath(); } g.fill();      // 찢어진 자국
  at(g, cx, cy, p.s * (0.4 - q * 0.6), [p.s * S, S], function () {
    col(g, HK.cuff, [-34, -10, -12, -12, -10, 12, -34, 10]); col(g, HK.gold, [-14, -12, -9, -12, -7, 12, -12, 12]);      // 붉은 소맷부리
    g.fillStyle = HK.sdk; band(g, curve([-8, 0, 26, 0, 40, -30, 14, -40], 16), function (z) { return 6 * (1 - z) + 1; }); g.fillStyle = HK.steel; band(g, curve([-8, -1, 25, -1, 38, -29, 14, -39], 16), function (z) { return 3.4 * (1 - z) + 0.4; });      // 휜 쇠갈고리
  });
  g.globalAlpha = 1;
} });
// 째깍째깍 뒤에, 맞은 이들 발밑 땅에서 악어의 큰 두 턱이 솟아 이빨을 맞물린다
X.kind('hook_croc', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var up = out(u01(f / 0.2)), sh = out(u01((f - 0.25) / 0.1)), a = fade(f, 0.7), Wd = p.sz, H = 40 * up, gap = 30 * (1 - sh) + 2, i;
  g.globalAlpha = a; at(g, x, y + 6, 0, [1, 1], function () {
    var lo = -6, hi = -H * 1.2 + gap * 0.6;      // 아래턱은 땅에, 위턱은 위에서 내려온다
    col(g, HK.jdk, [-Wd, 0, -Wd * 0.96, lo - 10, Wd * 0.96, lo - 10, Wd, 0]); col(g, HK.jaw, [-Wd * 0.94, -2, -Wd * 0.9, lo - 8, Wd * 0.9, lo - 8, Wd * 0.94, -2]);      // 아래턱
    col(g, HK.jdk, [-Wd, hi - 20, Wd, hi - 20, Wd * 0.96, hi, -Wd * 0.96, hi]); col(g, HK.jaw, [-Wd * 0.94, hi - 18, Wd * 0.94, hi - 18, Wd * 0.9, hi - 2, -Wd * 0.9, hi - 2]); ball(g, HK.gold, -Wd * 0.6, hi - 14, 3, 2.2); ball(g, HK.gold, Wd * 0.6, hi - 14, 3, 2.2);      // 위턱과 노란 눈
    g.fillStyle = HK.tooth; g.beginPath(); for (i = 0; i < 9; i++) { var tx = -Wd * 0.8 + i * Wd * 0.2; pk(g, [tx - 4, lo - 8, tx + 4, lo - 8, tx, lo - 20]); pk(g, [tx - 4 + Wd * 0.1, hi - 2, tx + 4 + Wd * 0.1, hi - 2, tx + Wd * 0.1, hi + 10]); } g.fill();      // 맞물리는 이빨
  });
  g.globalAlpha = 1;
} });
function hook(sid, big) {
  if (!DS.SKILLS[sid]) return; var B = DS.SKILLS[sid].beats;
  reg(sid, big, 'captainhook', function (c) { c.o = [c.ux, c.uy, c.dx < -0.01 ? -1 : 1]; c.dim(B[1] + 1.0).castPose(HK.gold).sfx('sword'); }, function (c, i) {
    if (i === 0) { c.fx('hook_claw', { x: c.ux, y: c.uy, s: c.o[2], sz: big ? 2.1 : 1.8, dur: 0.9 }); c.sfx('yoruCut').shake(0.24); c.at(0.15, function () { c.sfx('tellTick'); }); c.at(0.3, function () { c.sfx('tellTick'); }); return; }
    var sx = 0, sy = 0, n = 0; c.hits(function (x, y) { sx += x; sy += y; n++; }, 8); n = max(1, n);
    c.fx('hook_croc', { x: sx / n, y: sy / n, sz: big ? 60 : 50, dur: 0.9 });
    c.at(0.25, function () { c.boom('slam').shake(big ? 0.46 : 0.34).stop(big ? 0.09 : 0.06); c.hits(function (x, y) { c.burst(x, y - 0.4, [HK.tooth, HK.jaw, HK.gum], 5, { spd: 70, up: 40, life: 0.5, size: 2 }); }, 8); if (big) c.fx('crack', { x: sx / n, y: sy / n + 0.3, r: 34, n: 9, c: HK.jdk, dur: 2 }); });
  });
}
hook('w_captainhook', false); hook('w_captainhook_x', true);

// ───────── 지니 · 소원 셋 / 나 같은 친구: 등잔에서 세 번 감기며 솟는 연기와 별 구름 ─────────
var GN = { gold: '#f0c84a', gdk: '#8a6418', smoke: '#5ab8ff', sdk: '#2a6ad8', slt: '#bfe6ff', star: '#fff6c8' };
// 등잔 주둥이에서 나온 푸른 연기가 세 번 감기며 솟아 큰 별 모양 구름이 되고, 그 구름이 금빛 비로 쏟아진다
X.kind('genie_smoke', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.15)), rise = out(u01((f - 0.08) / 0.4)), cl = out(u01((f - 0.4) / 0.18)), rain = u01((f - 0.6) / 0.38), a = fade(f, 0.85), sx = x + 18, sy = y - 8, top = y - 40 * p.sz, i, k = V.calmN ? 0 : time * 2, P = [], n = 36;
  for (i = 0; i <= n; i++) { var z = i / n; if (z > rise) break; var r = 6 + z * 18 * p.sz; P.push([sx + sin(z * PI * 6 + k) * r - z * 18, sy + (top - sy) * z]); }      // 세 번 감기는 길
  if (P.length > 1 && cl < 1) { g.globalAlpha = a * (1 - cl * 0.8); g.lineCap = 'round'; [[GN.sdk, 9], [GN.smoke, 5.4], [GN.slt, 1.6]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); P.forEach(function (v, j) { g[j ? 'lineTo' : 'moveTo'](v[0], v[1]); }); g.stroke(); }); g.lineCap = 'butt'; }      // 감기는 연기
  if (cl > 0 && rain < 1) { var R = 34 * p.sz * cl, cx = x, cyy = top + 4; g.globalAlpha = a * (1 - rain * 0.9); [[GN.sdk, 1.12], [GN.smoke, 1], [GN.slt, 0.55]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); for (var j = 0; j < 5; j++) { var an = -PI / 2 + j * PI * 2 / 5 + (V.calmN ? 0 : f * 0.6); disc(g, cx + cos(an) * R * 0.78 * C[1], cyy + sin(an) * R * 0.62 * C[1], R * 0.4 * C[1], R * 0.34 * C[1], 1); } disc(g, cx, cyy, R * 0.6 * C[1], R * 0.5 * C[1], 1); g.fill(); }); }      // 별 모양 구름 (뾰족한 다섯 덩이)
  if (rain > 0) { g.globalAlpha = a; g.fillStyle = GN.gold; g.beginPath(); for (i = 0; i < 22; i++) { var z2 = u01(rain * 1.4 - hs(i, 4) * 0.4), gx = x + (hs(i, 2) - 0.5) * 120 * p.sz, gy = top + 10 + out(z2) * (90 + 30 * hs(i, 6)); if (z2 <= 0 || z2 >= 1) continue; star(g, gx, gy, 2.4 + hs(i, 8) * 2.4, 4); } g.fill(); }      // 금빛 비
  g.globalAlpha = a; at(g, x, y, 0, [1.1 * e, 1.1 * e], function () { col(g, GN.gdk, [-12, 0, -9, -6, 2, -8, 9, -6, 18, -12, 20, -11, 12, -2, 8, 2, -8, 2]); col(g, GN.gold, [-11, -0.6, -8.4, -5.4, 2, -7.2, 8.4, -5.4, 17.6, -11, 18.6, -10.4, 11.4, -2.4, 7.6, 1, -7.6, 1]); col(g, GN.gdk, [-3, -8, 3, -8, 2, -11, -2, -11]); });      // 땅의 작은 등잔
  g.globalAlpha = 1;
} });
function genie(sid, big) {
  if (!DS.SKILLS[sid]) return;      // 피해가 없는 기술이라 엔진 박자 그대로
  reg(sid, big, 'genie', function (c) { c.dim(1.9).castPose(GN.smoke).sfx('magic'); c.fx('genie_smoke', { x: c.ux + (c.dx < -0.01 ? -1 : 1) * 1.2, y: c.uy, sz: big ? 1.3 : 1.1, dur: 1.8 }); }, function (c) {
    c.at(0.75, function () { c.sfx('star').shake(0.16); });
    c.at(1.15, function () { c.sfx('heal'); c.hits(function (x, y) { c.fx('shock', { x: x, y: y, r0: 2, r: 16, w: 2, c: GN.gold, dust: GN.smoke, dur: 0.5 }); c.burst(x, y - 0.6, [GN.gold, GN.star], 4, { spd: 20, up: 30, life: 0.7, size: 2 }); }, 10); if (big) c.wash(GN.sdk, 0.06, 0.5); });
  });
}
genie('w_genie', false); genie('w_genie_x', true);

// ───────── 올라프 · 따뜻한 포옹 / 내 작은 눈구름: 따뜻한 해 아래 내려오는 큰 눈송이 ─────────
var OL = { sun: '#ffd27a', sdk: '#ff9a4a', flake: '#ffffff', ice: '#9ad4ff', idk: '#4a8ad8', warm: '#ffe8c8' };
function flakeArms(g, x, y, R, an, w) { for (var m = 0; m < 6; m++) { var b = an + m * PI / 3, ex = x + cos(b) * R, ey = y + sin(b) * R; seg(g, x, y, ex, ey, w, 1); var bx = x + cos(b) * R * 0.55, by = y + sin(b) * R * 0.55; seg(g, bx, by, bx + cos(b + 0.7) * R * 0.32, by + sin(b + 0.7) * R * 0.32, w * 0.8, 1); seg(g, bx, by, bx + cos(b - 0.7) * R * 0.32, by + sin(b - 0.7) * R * 0.32, w * 0.8, 1); } }      // 가지 여섯과 곁가지
X.kind('olaf_flake', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.2)), dn = out(u01(f / 0.6)), br = u01((f - 0.6) / 0.3), a = fade(f, 0.85), R = 44 * p.sz, fx = x, fy = y - 70 + 50 * dn, an = V.calmN ? 0 : f * 3, i, P = [];
  g.globalAlpha = a * 0.5; ball(g, OL.warm, x, y - 80, 50 * e, 30 * e); g.globalAlpha = a; ball(g, OL.sdk, x, y - 86, 20 * e, 20 * e); ball(g, OL.sun, x, y - 86, 17 * e, 17 * e);      // 따뜻한 해
  if (br < 1) { g.globalAlpha = a * (1 - br); [[OL.idk, 6], [OL.ice, 4], [OL.flake, 2]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); flakeArms(g, fx, fy, R * (1 + br * 0.3), an, C[1]); g.fill(); }); ball(g, OL.flake, fx, fy, 5, 5); }      // 큰 눈송이 하나
  for (i = 0; i < p.to.length; i++) { var w = V.vu && V.vu[p.to[i]]; if (w) P.push([w.x * 16 + 8, w.y * 16 - 8]); }
  if (br > 0) { g.globalAlpha = a; g.fillStyle = OL.flake; g.beginPath(); P.forEach(function (q, k) { for (var j = 0; j < 3; j++) { var z = u01(br * 1.4 - j * 0.15), sx = fx + (q[0] - fx) * z + (j - 1) * 8, sy = fy + (q[1] - 14 - fy) * z + sin(z * 5 + j) * 4; flakeArms(g, sx, sy, 5, an + j, 1.2); } }); g.fill(); }      // 흩어져 아군 위로 내리는 작은 눈송이
  g.globalAlpha = 1;
} });
function olaf(sid, big) {
  if (!DS.SKILLS[sid]) return;      // 피해가 없는 기술이라 엔진 박자 그대로
  reg(sid, big, 'olaf', function (c) { c.dim(1.8).castPose(OL.ice).pose('hop', 0.3, 3).sfx('frost'); }, function (c) {
    var to = []; c.hits(function (x, y, k, u) { if (u) to.push(u.id); }, 10);
    c.fx('olaf_flake', { x: c.ux, y: c.uy, to: to, sz: big ? 1.35 : 1.15, dur: big ? 1.8 : 1.6 });
    c.at(1.0, function () { c.sfx('heal'); c.hits(function (x, y) { c.burst(x, y - 0.6, [OL.flake, OL.ice, OL.warm], 4, { spd: 20, up: 40, grav: -10, life: 0.8, size: 2 }); }, 10); });
  });
}
olaf('w_olaf', false); olaf('w_olaf_x', true);
})();
