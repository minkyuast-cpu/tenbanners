// 명품 필살기 (ag): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   열 명은 얼굴과 몸을 크게 그대로 그리지 않고 물건 · 그림자 · 동작으로 알아보게 한다 (원작 그림을 옮기지 않는다):
//   로켓 신발과 쌍권총과 테이프(스타로드) · 손수 만든 폭탄과 줄무늬 꼬리(로켓) · 털 난 두 팔과 울음(츄바카) · 작은 손과 떠다니는 요람(그로구) · 꼼수 화살(그린 애로우)
//   · 늘어나는 긴 봉과 망토 자락(로빈) · 손목의 전기 침(블랙 위도우) · 쇠갈고리와 화약 연기(후크 선장) · 기름 등잔과 푸른 연기(지니) · 나뭇가지 팔과 작은 눈구름(올라프).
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
function bolt1(g, x0, y0, x1, y1, n, amp, sd, w) { var dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / L, ny = dx / L, px = x0, py = y0, i; for (i = 1; i <= n; i++) { var q = i / n, o = i < n ? (hs(i, sd) - 0.5) * 2 * amp : 0, qx = x0 + dx * q + nx * o, qy = y0 + dy * q + ny * o; seg(g, px, py, qx, qy, w, 1); px = qx; py = qy; } }      // 들쭉날쭉한 번개 줄 (지금 path 에 보탠다)
function upx(w) { return [w.x * 16 + 8, w.y * 16 + 2]; }      // 맞은 이의 발밑 (그림 좌표)


// ───────── 스타로드 · 쌍권총 난사 / 어썸 믹스: 로켓 신발 · 쌍권총 · 테이프 ─────────
var QL = { gun: '#3a3a44', gdk: '#16161c', glow: '#ff9a3a', hot: '#fff0b0', boot: '#5a3a24', jet: '#7ad8ff', tape: '#2a2a30', reel: '#e8e4dc', ribbon: '#6a4a2a', note: '#ffd23a' };
// 공중에 뜬 쓴 이: 발밑의 로켓 불꽃 둘과 양손에 든 큼직한 권총 둘 (얼굴과 몸은 그리지 않는다)
X.kind('quill_lift', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.2)), a = fade(f, 0.8), fl = V.calmN ? 1 : 0.8 + 0.4 * hs(Math.floor(time * 30), 3), s, S = p.sz;
  g.globalAlpha = a * 0.3; ball(g, '#000', x, y + 6, 14, 4);
  g.globalAlpha = a; g.fillStyle = QL.jet; g.beginPath(); for (s = -1; s <= 1; s += 2) pk(g, [x + s * 5 - 3, y - 6, x + s * 5 + 3, y - 6, x + s * 5, y + 14 * fl * e]); g.fill(); g.fillStyle = W; g.beginPath(); for (s = -1; s <= 1; s += 2) pk(g, [x + s * 5 - 1.4, y - 6, x + s * 5 + 1.4, y - 6, x + s * 5, y + 6 * fl * e]); g.fill();      // 로켓 신발의 푸른 불
  for (s = -1; s <= 1; s += 2) at(g, x + s * 14 * e, y - 8, s < 0 ? PI : 0, [S, S], function () { col(g, QL.gdk, [-4, -4.6, 16, -4.6, 18, -2, 18, 2.6, 6, 2.6, 4, 10, -2, 10, -2, 2.6, -4, 2.6]); col(g, QL.gun, [-3, -3.6, 15, -3.6, 17, -1.6, 17, 1.6, 5, 1.6, 3.4, 9, -1, 9, -1, 1.6, -3, 1.6]); col(g, QL.glow, [8, -2.6, 14, -2.6, 14, -1, 8, -1]); });      // 쌍권총
  g.globalAlpha = 1;
} });
// 두 총구에서 번갈아 주황 빛탄이 적마다 날아간다
X.kind('quill_shots', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var i, j, B = [];
  for (i = 0; i < p.to.length; i++) { var w = V.vu && V.vu[p.to[i]]; if (!w) continue; for (j = 0; j < 3; j++) { var q = u01((f - j * 0.12 - i * 0.03) / 0.14), s = (i + j) % 2 ? 1 : -1, sx = x + s * 14 * p.sz + s * 16, sy = y - 8, tx = w.x * 16 + 8, ty = w.y * 16 - 6; if (q > 0 && q < 1) B.push([sx + (tx - sx) * q, sy + (ty - sy) * q, Math.atan2(ty - sy, tx - sx)]); } }
  [[QL.glow, 9, 3.4], [QL.hot, 6, 1.6]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); B.forEach(function (b) { var c = cos(b[2]), sn = sin(b[2]); g.moveTo(b[0] + c * C[1], b[1] + sn * C[1]); g.quadraticCurveTo(b[0] - sn * C[2], b[1] + c * C[2], b[0] - c * C[1] * 1.6, b[1] - sn * C[1] * 1.6); g.quadraticCurveTo(b[0] + sn * C[2], b[1] - c * C[2], b[0] + c * C[1], b[1] + sn * C[1]); g.closePath(); }); g.fill(); });      // 빛탄
} });
// 어썸 믹스 (각성): 하늘에 뜬 큰 테이프의 두 바퀴가 돌고, 풀려 나온 테이프 띠가 적들을 감으며 음표가 날린다 (글자 없음)
X.kind('quill_tape', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.2)), a = fade(f, 0.7), rot = V.calmN ? 0 : time * 8, cy = y + 4, i, P = [], cx = x - p.s * 40;
  at(g, cx, cy, -0.12 * p.s, [e * 1.4, e * 1.4], function () {
    col(g, QL.gdk, [-22, -13, 22, -13, 22, 13, 16, 13, 13, 8, -13, 8, -16, 13, -22, 13]); col(g, QL.tape, [-20.6, -11.6, 20.6, -11.6, 20.6, 11.6, 16.6, 11.6, 13.6, 6.6, -13.6, 6.6, -16.6, 11.6, -20.6, 11.6]);      // 테이프 몸
    col(g, QL.glow, [-17, -9, 17, -9, 17, -6, -17, -6]); col(g, QL.ribbon, [-10, -4, 10, -4, 10, 4, -10, 4]);      // 띠와 창
    [-7, 7].forEach(function (rx) { ball(g, QL.reel, rx, 0, 4.4); g.fillStyle = QL.gdk; g.beginPath(); for (var j = 0; j < 6; j++) { var an = rot + j * PI / 3; seg(g, rx, 0, rx + cos(an) * 3.4, sin(an) * 3.4, 1, 1); } g.fill(); });      // 도는 두 바퀴
  });
  for (i = 0; i < p.to.length; i++) { var w = V.vu && V.vu[p.to[i]]; if (w) P.push([w.x * 16 + 8, w.y * 16 - 8]); }
  var q = out(u01((f - 0.15) / 0.4)); if (P.length && q > 0) { g.globalAlpha = a; g.strokeStyle = QL.ribbon; g.lineWidth = 2.4; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx, cy + 10); P.forEach(function (pt, j) { var z = min(1, q * P.length - j); if (z <= 0) return; g.quadraticCurveTo(pt[0] + 18, pt[1] - 26, pt[0] + (cos(j * 2) * 10) * z, pt[1] + 6 * z); }); g.stroke(); g.lineCap = 'butt'; }      // 풀려 나와 적들을 감는 띠
  g.globalAlpha = a; g.fillStyle = QL.note; g.beginPath(); for (i = 0; i < 6; i++) { var z = u01((f - i * 0.08) / 0.5), nx = cx + (hs(i, 2) - 0.5) * 90 + sin(z * 6 + i) * 6, ny = cy + 10 - z * 30 + hs(i, 4) * 20; if (z <= 0 || z >= 1) continue; disc(g, nx, ny, 3, 2.2, 1); pk(g, [nx + 2.2, ny, nx + 3.4, ny, nx + 3.4, ny - 10, nx + 7, ny - 7, nx + 7, ny - 5, nx + 2.2, ny - 8]); } g.fill();      // 음표
  g.globalAlpha = 1;
} });
function quill(sid, big) {
  if (!DS.SKILLS[sid]) return;      // 여럿을 치는 기술이라 엔진 박자 그대로
  reg(sid, big, 'quill', function (c) {
    var s = c.dx < -0.01 ? -1 : 1; c.dim(big ? 1.9 : 1.5).castPose(QL.glow).pose('rise', 0.2, 4).sfx('hf_fire');
    c.fx('quill_lift', { x: c.ux, y: c.uy, sz: big ? 1.6 : 1.4, dur: big ? 1.5 : 1.2 });
  }, function (c) {
    var to = []; c.hits(function (x, y, k, u) { if (u) to.push(u.id); }, 6);
    c.fx('quill_shots', { x: c.ux, y: c.uy, to: to, sz: big ? 1.6 : 1.4, dur: 0.6 });
    [0, 0.12, 0.24].forEach(function (z) { c.at(z, function () { c.sfx('hf_laser').shake(0.14); }); });
    c.hits(function (x, y, k) { c.at(0.1 + k * 0.03, function () { c.burst(x, y - 0.4, [QL.glow, QL.hot, QL.gdk], 4, { spd: 60, up: 30, life: 0.4, size: 2 }); }); }, 6);
    if (big) { c.fx('quill_tape', { x: c.ux, y: c.uy, s: c.dx < -0.01 ? -1 : 1, to: to, dur: 1.4 }); c.sfx('chant'); }
    c.at(0.4, function () { c.boom('boom').shake(big ? 0.4 : 0.3).stop(0.06); c.hits(function (x, y) { c.fx('shock', { x: x, y: y, r0: 2, r: 18, w: 2, c: QL.glow, dust: QL.gdk, dur: 0.35 }); }, 6); });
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

// ───────── 그로구 · 작은 손의 힘 / 깊은 잠: 작은 손과 떠다니는 요람 ─────────
var GR = { skin: '#8ac86a', sdk: '#4a7a3a', glow: '#c8ffb0', pram: '#e8e4dc', pdk: '#8a8478', light: '#7ad8ff' };
// 높이 든 작은 손 (손가락 셋)과 그 둘레의 부드러운 물결
X.kind('grogu_hand', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.25)), a = fade(f, 0.75), i, hx = x + p.s * 24, hy = y - 14;
  for (i = 0; i < 3; i++) { var q = u01((f - 0.15 - i * 0.15) / 0.6); if (q <= 0 || q >= 1) continue; g.globalAlpha = a * (1 - q) * 0.7; g.strokeStyle = GR.glow; g.lineWidth = 3; g.beginPath(); g.ellipse(hx, hy, 10 + q * 80, 6 + q * 48, 0, 0, PI * 2); g.stroke(); }      // 힘의 물결
  g.globalAlpha = a * 0.35; ball(g, GR.glow, hx, hy, 22 * e, 22 * e);
  g.globalAlpha = a; at(g, hx, hy, p.s * -0.15, [p.s * 1.7 * e, 1.7 * e], function () {
    col(g, GR.sdk, [-6, 14, -7, 2, -9, -6, -8, -12, -5, -12, -4, -6, -3, -14, 0, -15, 1, -7, 3, -13, 6, -12, 4, -4, 7, -6, 9, -4, 5, 4, 5, 14]); col(g, GR.skin, [-5, 14, -6, 2, -8, -6, -7, -11, -5.4, -11, -3.6, -5, -2.4, -13, -0.6, -13.6, 0.4, -6, 3, -12, 5, -11, 3, -3, 6.6, -5, 8, -3.6, 4, 4, 4, 14]);      // 손가락 셋과 엄지
    col(g, GR.pdk, [-7, 10, 6, 10, 7, 18, -8, 18]);      // 소매
  });
  g.globalAlpha = 1;
} });
// 깊은 잠 (각성): 둥근 요람이 쓴 이 위에 떠서 천천히 흔들리고, 아래로 빛이 비친다
X.kind('grogu_pram', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.3)), a = fade(f, 0.8), bob = V.calmN ? 0 : sin(time * 3) * 3, cx = x - p.s * 26, cy = y - 16 + bob;
  g.globalAlpha = a * 0.25; col(g, GR.light, [cx - 14, cy + 8, cx + 14, cy + 8, cx + 30, y + 6, cx - 30, y + 6]);      // 아래로 비치는 빛
  g.globalAlpha = a; at(g, cx, cy, V.calmN ? 0 : sin(time * 2) * 0.06, [1.5 * e, 1.5 * e], function () {
    g.fillStyle = GR.pdk; g.beginPath(); g.moveTo(-16, -2); g.quadraticCurveTo(-16, 12, 0, 13); g.quadraticCurveTo(16, 12, 16, -2); g.closePath(); g.fill(); g.fillStyle = GR.pram; g.beginPath(); g.moveTo(-15, -2); g.quadraticCurveTo(-15, 10.6, 0, 11.6); g.quadraticCurveTo(15, 10.6, 15, -2); g.closePath(); g.fill();      // 둥근 그릇
    g.fillStyle = GR.pram; g.beginPath(); g.moveTo(-14, -3); g.quadraticCurveTo(-8, -12, 4, -10); g.lineTo(2, -4); g.closePath(); g.fill(); col(g, GR.pdk, [-17, -3.4, 17, -3.4, 17, -1, -17, -1]); ball(g, GR.light, 10, 4, 1.6); ball(g, GR.light, 6, 6, 1.2);      // 반쯤 열린 덮개, 테, 불빛
  });
  g.globalAlpha = 1;
} });
function grogu(sid, big) {
  if (!DS.SKILLS[sid]) return;      // 피해가 없는 기술이라 엔진 박자 그대로
  reg(sid, big, 'grogu', function (c) {
    var s = c.dx < -0.01 ? -1 : 1; c.dim(1.5).castPose(GR.glow).sfx('holy');
    c.fx('grogu_hand', { x: c.ux, y: c.uy, s: s, dur: 1.3 });
    if (big) c.fx('grogu_pram', { x: c.ux, y: c.uy, s: s, dur: 1.5 });
  }, function (c) {
    c.at(0.25, function () { c.sfx('shield'); c.hits(function (x, y) { c.fx('shock', { x: x, y: y, r0: 2, r: 16, w: 2, c: GR.glow, dust: GR.skin, dur: 0.5 }); c.burst(x, y - 0.6, [GR.glow, GR.skin, W], 4, { spd: 20, up: 50, grav: -20, life: 0.8, size: 2 }); }, 10); });
    c.light(c.ux, c.uy - 1, 50, GR.glow, 0.5, 0.8);
  });
}
grogu('w_grogu', false); grogu('w_grogu_x', true);

// ───────── 그린 애로우 · 꼼수 화살 / 화살통을 다 비운다: 활과 갈라지는 화살 ─────────
var GA = { bow: '#1e3a1e', bow2: '#4a7a3a', str: '#e8e4dc', arrow: '#3aa84a', adk: '#145a1e', feather: '#e8e4dc', tip: '#c8ccd4', glow: '#8aff8a' };
// 크게 당긴 활: 휜 활대와 시위, 걸친 화살
X.kind('arrow_bow', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.2)), dr = out(u01(f / p.tq)) * (f > p.tq ? 0 : 1), a = fade(f, 0.75), S = 1.8 * e;
  g.globalAlpha = a; at(g, x + cos(p.a) * 8, y - 14 + sin(p.a) * 8, p.a, [S, S], function () {
    g.fillStyle = GA.bow; band(g, curve([0, -22, 10, -14, 10, 14, 0, 22], 10), function (q) { return 1.6 + 1.4 * sin(q * PI); }); g.fillStyle = GA.bow2; band(g, curve([0.6, -21, 9, -13, 9, 13, 0.6, 21], 10), function (q) { return 0.8 + 0.6 * sin(q * PI); });      // 휜 활대
    g.strokeStyle = GA.str; g.lineWidth = 0.6; g.beginPath(); g.moveTo(0, -22); g.lineTo(-8 * dr, 0); g.lineTo(0, 22); g.stroke();      // 시위
    if (f < p.tq) { col(g, GA.adk, [-8 * dr, -0.8, 18, -0.8, 18, 0.8, -8 * dr, 0.8]); col(g, GA.tip, [18, -2, 23, 0, 18, 2]); col(g, GA.feather, [-8 * dr, 0, -12 * dr - 2, -3, -6 * dr - 1, 0, -12 * dr - 2, 3]); }      // 걸친 화살
  });
  g.globalAlpha = 1;
} });
// 날아가는 초록 화살들 (깃과 촉). 각성은 하늘로 쏘아 올린 화살비가 적들 위로 쏟아진다
X.kind('arrow_fly', { L: 1, draw: function (g, p, f, time, V) {
  var i, A = [];
  for (i = 0; i < p.to.length; i++) { var w = V.vu && V.vu[p.to[i]]; if (!w) continue; var tx = w.x * 16 + 8, ty = w.y * 16 - 8, sx = i ? p.mx : p.sx * 16 + 8, sy = i ? p.my : p.sy * 16 - 14, q = u01((f - (i ? 0.18 : 0)) / 0.18); if (q > 0 && q < 1) A.push([sx + (tx - sx) * q, sy + (ty - sy) * q, Math.atan2(ty - sy, tx - sx), i ? 0.8 : 1.3]); }
  if (p.rain) for (i = 0; i < 14; i++) { var z = u01((f - 0.2 - hs(i, 3) * 0.25) / 0.2), rx = p.rx + (hs(i, 5) - 0.5) * 70, ry = p.ry + (hs(i, 7) - 0.5) * 30; if (z > 0 && z < 1) A.push([rx - 20 * (1 - z), ry - 90 * (1 - z), Math.atan2(90, 20), 1.5]); }
  [[GA.adk, 0], [GA.feather, 1], [GA.tip, 2]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); A.forEach(function (b) { var c = cos(b[2]), sn = sin(b[2]), m = b[3]; function P(lx, ly) { return [b[0] + (lx * c - ly * sn) * m, b[1] + (lx * sn + ly * c) * m]; } var Q = C[1] === 0 ? [[-16, -0.9], [10, -0.9], [10, 0.9], [-16, 0.9]] : C[1] === 1 ? [[-16, 0], [-22, -4], [-13, 0], [-22, 4]] : [[10, -2.4], [16, 0], [10, 2.4]]; Q.forEach(function (v, j) { var pt = P(v[0], v[1]); g[j ? 'lineTo' : 'moveTo'](pt[0], pt[1]); }); g.closePath(); }); g.fill(); });      // 화살대 · 깃 · 촉
} });
function arrow(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.32; wait(sid, T);
  reg(sid, big, 'greenarrow', function (c) {
    var t = tgt(c); c.o = [c.ux, c.uy]; c.dim(T + 1.2).castPose(GA.arrow).pose('back', T, 2).sfx('arc_twang');
    c.fx('arrow_bow', { x: c.ux, y: c.uy, a: Math.atan2(t.y - c.uy, t.x - c.ux), tq: T / (T + 0.5), dur: T + 0.5 });
  }, function (c) {
    var t = tgt(c), to = []; c.hits(function (x, y, k, u) { if (u) to.push(u.id); }, 4);
    c.fx('arrow_fly', { sx: c.o[0], sy: c.o[1], mx: t.x * 16 + 8, my: t.y * 16 - 8, to: to, rain: big, rx: t.x * 16 + 8, ry: t.y * 16, dur: big ? 0.8 : 0.5 });
    c.at(0.16, function () { c.boom('arc_thock').shake(big ? 0.34 : 0.26).stop(0.05).light(t.x, t.y, 36, GA.glow, 0.6, 0.3); c.burst(t.x, t.y - 0.4, [GA.arrow, GA.glow, GA.feather], 8, { spd: 70, up: 30, life: 0.4, size: 2 }); c.sfx('arrow'); });
    c.hits(function (x, y, k) { if (k) c.at(0.34, function () { c.burst(x, y - 0.4, [GA.arrow, GA.glow], 5, { spd: 60, up: 30, life: 0.4, size: 2 }); c.sfx('arc_thock'); }); }, 4);
    if (big) c.at(0.5, function () { c.boom('arc_volley').shake(0.4); c.fx('crack', { x: t.x, y: t.y + 0.2, r: 30, n: 9, c: GA.adk, dur: 2 }); c.fx('shock', { x: t.x, y: t.y, r0: 6, r: 50, w: 4, c: GA.glow, dust: GA.adk, dur: 0.45 }); });
  });
}
arrow('w_greenarrow', false); arrow('w_greenarrow_x', true);

// ───────── 로빈 · 긴 봉 찌르기 / 이럴 수가: 늘어나는 긴 봉과 망토 자락 ─────────
var RB = { staff: '#3a3a40', sdk: '#141418', shine: '#c8ccd4', cape: '#1a1a1a', lining: '#ffd23a', red: '#d8282a', green: '#2a8a3a' };
// 망토 자락: 쓴 이 뒤에서 노란 안감을 보이며 크게 휘날린다
X.kind('robin_cape', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.25)), a = fade(f, 0.7), k = V.calmN ? 0 : sin(time * 10) * 3;
  g.globalAlpha = a; at(g, x - p.s * 4, y - 22, 0, [p.s * p.sz * e, p.sz * e], function () {
    g.fillStyle = RB.cape; g.beginPath(); g.moveTo(-4, 0); g.quadraticCurveTo(-30, 4 + k, -40, 30); g.lineTo(-30, 26); g.lineTo(-24, 36); g.lineTo(-14, 28); g.lineTo(-6, 34); g.quadraticCurveTo(0, 16, 4, 2); g.closePath(); g.fill();      // 겉
    g.fillStyle = RB.lining; g.beginPath(); g.moveTo(-3, 2); g.quadraticCurveTo(-24, 8 + k, -32, 27); g.lineTo(-24, 24); g.lineTo(-19, 31); g.lineTo(-12, 25); g.quadraticCurveTo(-4, 14, 2, 3); g.closePath(); g.fill();      // 노란 안감
  });
  g.globalAlpha = 1;
} });
// 긴 봉: 마디마다 늘어나며 줄을 따라 곧게 찌르고, 각성은 먼저 바람개비처럼 돈다
X.kind('robin_staff', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var sp = p.big ? u01(f / 0.3) : 1, th = out(u01((f - (p.big ? 0.3 : 0)) / 0.15)), a = fade(f, 0.7), Lf = 14 + (p.len - 14) * th, an = p.a + (p.big && sp < 1 ? sp * PI * 4 : 0), i;
  g.globalAlpha = a;
  if (p.big && sp < 1) { g.globalAlpha = a * 0.35; ball(g, RB.shine, x, y - 12, 30, 18); g.globalAlpha = a; }      // 도는 봉의 흐림
  at(g, x, y - 12, an, 1, function () { var b0 = p.big && sp < 1 ? -30 : -10, e0 = p.big && sp < 1 ? 30 : Lf; col(g, RB.sdk, [b0, -2.6, e0, -2.6, e0 + 3, 0, e0, 2.6, b0, 2.6]); col(g, RB.staff, [b0, -1.6, e0, -1.6, e0 + 2, 0, e0, 1.6, b0, 1.6]);
    g.fillStyle = RB.shine; g.beginPath(); for (i = 1; i < 6; i++) { var mx = b0 + (e0 - b0) * i / 6; g.rect(mx - 0.8, -2.8, 1.6, 5.6); } g.fill(); });      // 봉과 마디
  g.globalAlpha = 1;
} });
// 공중제비의 자취: 쓴 이 위로 둥글게 넘는 빛줄기
X.kind('robin_flip', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = out(u01(f / 0.4)), a = fade(f, 0.5);
  g.globalAlpha = a; g.lineCap = 'round'; [[RB.red, 6], [RB.lining, 2.4]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); g.ellipse(x, y - 22, 16, 22, 0, -PI / 2 - q * PI * 1.6, -PI / 2, true); g.stroke(); }); g.lineCap = 'butt';
  g.globalAlpha = 1;
} });
function robin(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.3; wait(sid, T);
  reg(sid, big, 'robin', function (c) {
    var s = c.dx < -0.01 ? -1 : 1; c.dim(T + 1.1).castPose(RB.lining).pose('rise', T, 3).sfx('leap');
    c.fx('robin_cape', { x: c.ux, y: c.uy, s: s, sz: big ? 1.6 : 1.4, dur: T + 0.9 }); c.fx('robin_flip', { x: c.ux, y: c.uy, dur: T + 0.3 });
  }, function (c) {
    var L = c.tiles.length * 16;
    c.fx('robin_staff', { x: c.ux, y: c.uy, a: c.ang, len: L, big: big, dur: big ? 1.0 : 0.7 });
    c.at(big ? 0.32 : 0.04, function () { c.boom('pike_thrust').shake(big ? 0.38 : 0.28).stop(big ? 0.07 : 0.05); c.hits(function (x, y, k) { c.at(k * 0.03, function () { c.burst(x, y - 0.5, [RB.lining, RB.red, RB.shine], 5, { spd: 70, up: 30, life: 0.4, size: 2 }); c.fx('shock', { x: x, y: y, r0: 2, r: 18, w: 2, c: RB.lining, dust: RB.sdk, dur: 0.3 }); }); }, 6); c.fx('uf_scar', { x: c.ux + cos(c.ang) * 0.6, y: c.uy + 0.3 + sin(c.ang) * 0.6, a: c.ang, len: L, w: 2, c: RB.lining, c2: W, grow: 0.12, dur: 1.2 }); });
  });
}
robin('w_robin', false); robin('w_robin_x', true);

// ───────── 블랙 위도우 · 위도우 바이트 / 붉은 방의 그림자: 손목의 전기 침 ─────────
var WD = { band: '#1a1a20', glow: '#5ad8ff', core: '#e8fbff', arm: '#2a2a32', red: '#c81e2a', rdk: '#4a0a10' };
// 엇갈려 든 두 팔뚝과 손목의 빛나는 띠 (얼굴과 몸은 그리지 않는다)
X.kind('widow_arms', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.2)), a = fade(f, 0.7), op = out(u01((f - p.tq) / 0.12)), s, S = 1.6 * e, fl = V.calmN ? 1 : 0.7 + 0.3 * hs(Math.floor(time * 20), 2);
  g.globalAlpha = a; at(g, x, y - 18, 0, [S, S], function () {
    for (s = -1; s <= 1; s += 2) { var an = s * (0.7 + op * 0.9); at(g, 0, 6, an - PI / 2, 1, function () { col(g, WD.arm, [0, -3.4, 22, -2.8, 22, 2.8, 0, 3.4]); col(g, WD.band, [12, -3.8, 19, -3.6, 19, 3.6, 12, 3.8]); g.globalAlpha = a * fl; col(g, WD.glow, [13, -1.2, 18, -1.2, 18, 1.2, 13, 1.2]); g.globalAlpha = a; ball(g, WD.arm, 23, 0, 3, 3.2); }); }      // 팔뚝 둘과 손목 띠
  });
  g.globalAlpha = 1;
} });
// 전기 침: 둘레의 적마다 푸른 침이 꺾인 전기 줄을 끌고 날아가 박히고, 맞은 이 둘레에 전기가 튄다
X.kind('widow_sting', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var i, j, sd = V.calmN ? 3 : Math.floor(time * 24), Z = [], H = [];
  for (i = 0; i < p.to.length; i++) { var w = V.vu && V.vu[p.to[i]]; if (!w) continue; var tx = w.x * 16 + 8, ty = w.y * 16 - 8, q = u01((f - i * 0.025) / 0.15); if (q <= 0) continue; Z.push([x, y - 20, x + (tx - x) * min(1, q), y - 20 + (ty - y + 20) * min(1, q), q]); if (q >= 1) H.push([tx, ty, u01((f - i * 0.025 - 0.15) / 0.5)]); }
  g.globalAlpha = fade(f, 0.6); g.fillStyle = WD.glow; g.beginPath(); Z.forEach(function (z, k) { if (z[4] < 1.6) bolt1(g, z[0], z[1], z[2], z[3], 5, 4, sd + k * 3, 1.2); }); g.fill();      // 꺾인 전기 줄
  g.fillStyle = WD.core; g.beginPath(); Z.forEach(function (z) { disc(g, z[2], z[3], 2.4, 2.4, 1); }); g.fill();
  g.fillStyle = WD.glow; g.beginPath(); H.forEach(function (h, k) { if (h[2] >= 1) return; for (j = 0; j < 4; j++) { var an = j * PI / 2 + hs(k, sd) * 2, r0 = 6, r1 = 14 + hs(j, sd + k) * 6; bolt1(g, h[0] + cos(an) * r0, h[1] + sin(an) * r0, h[0] + cos(an) * r1, h[1] + sin(an) * r1, 2, 3, sd + j + k, 1); } }); g.fill();      // 맞은 이 둘레에 튀는 전기
  g.globalAlpha = 1;
} });
// 붉은 방의 그림자 (각성): 붉은 빛 아래 쓴 이 둘레를 낮게 도는 발차기의 검붉은 자취
X.kind('widow_sweep', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = out(u01(f / 0.4)), a = fade(f, 0.5);
  g.globalAlpha = a * 0.25; ball(g, WD.red, x, y, 64, 34);
  g.globalAlpha = a; g.lineCap = 'round'; [[WD.rdk, 12], [WD.red, 6]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); g.ellipse(x, y + 2, 40, 20, 0, q * PI * 2 - 2.6, q * PI * 2); g.stroke(); }); g.lineCap = 'butt';
  g.globalAlpha = 1;
} });
function widow(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.3; wait(sid, T);
  reg(sid, big, 'widow', function (c) {
    c.dim(T + 1.1).castPose(WD.glow).pose('sink', T, 2).sfx('zap');
    c.fx('widow_arms', { x: c.ux, y: c.uy, tq: T / (T + 0.7), dur: T + 0.7 });
  }, function (c) {
    var to = []; c.hits(function (x, y, k, u) { if (u) to.push(u.id); }, 10);
    c.boom('zap').shake(big ? 0.36 : 0.26).stop(big ? 0.07 : 0.05).light(c.ux, c.uy, 46, WD.glow, 0.6, 0.4);
    c.fx('widow_sting', { x: c.ux, y: c.uy, to: to, dur: 0.9 });
    c.at(0.16, function () { c.sfx('thunder'); c.hits(function (x, y) { c.burst(x, y - 0.5, [WD.glow, WD.core], 4, { spd: 50, up: 30, life: 0.4, size: 2 }); }, 10); });
    if (big) { c.fx('widow_sweep', { x: c.ux, y: c.uy, dur: 0.9 }); c.wash(WD.rdk, 0.1, 0.7); c.sfx('whirl'); }
  });
}
widow('w_widow', false); widow('w_widow_x', true);

// ───────── 후크 선장 · 갈고리의 위협 / 졸리 로저의 대포: 쇠갈고리와 화약 연기 ─────────
var HK = { steel: '#d8dce4', sdk: '#5a5e68', cuff: '#8a1a2a', gold: '#e8c04a', wood: '#6a4424', wdk: '#3a2414', smoke: '#d8d4cc', smk: '#8a867e', fear: '#a86ad8', fire: '#ff9a3a', hot: '#fff0b0', iron: '#2a2a30' };
// 번뜩이는 큰 쇠갈고리: 붉은 소맷부리에서 휜 갈고리가 크게 한 바퀴 휘둘러진다
X.kind('hook_hook', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = out(u01(f / 0.35)), a = fade(f, 0.7), an = -1.2 + q * 1.8;
  g.globalAlpha = a; at(g, x + p.s * 10, y - 26, an * p.s, [p.s * 2, 2], function () {
    col(g, HK.cuff, [-10, -6, -2, -6, 0, 6, -10, 6]); col(g, HK.gold, [-2, -6, 1, -6, 2, 6, 0, 6]);      // 소맷부리
    g.fillStyle = HK.sdk; band(g, curve([1, 0, 14, 0, 20, -14, 10, -18], 12), function (q2) { return 2.4 * (1 - q2) + 0.4; }); g.fillStyle = HK.steel; band(g, curve([1, -0.4, 13, -0.4, 19, -13.4, 10, -17.4], 12), function (q2) { return 1.3 * (1 - q2) + 0.2; });      // 휜 갈고리
  });
  if (q > 0.6) { g.fillStyle = W; g.beginPath(); star(g, x + p.s * 34, y - 54, 8 * (1 - u01((f - 0.3) / 0.3)), 4); g.fill(); }      // 번뜩
  g.globalAlpha = 1;
} });
// 겁먹은 적: 머리 위에 보라 떨림 줄
X.kind('hook_fear', { L: 1, draw: function (g, p, f, time, V) {
  var a = fade(f, 0.6), i, j, sd = V.calmN ? 0 : Math.floor(time * 12);
  g.globalAlpha = a; g.fillStyle = HK.fear; g.beginPath();
  for (i = 0; i < p.to.length; i++) { var w = V.vu && V.vu[p.to[i]]; if (!w) continue; var hx = w.x * 16 + 8, hy = w.y * 16 - 24; for (j = -1; j <= 1; j++) { var ox = hx + j * 5 + (hs(i + j, sd) - 0.5) * 2; seg(g, ox, hy, ox + 2, hy - 4, 1.4, 1); seg(g, ox + 2, hy - 4, ox, hy - 8, 1.4, 1); } }
  g.fill(); g.globalAlpha = 1;
} });
// 긴 부싯돌 권총 (또는 각성의 바퀴 달린 대포)이 불을 뿜고 큰 화약 연기가 퍼진다
X.kind('hook_gun', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.12)), fl = u01(f / 0.1) * (1 - u01((f - 0.1) / 0.15)), sm = u01((f - 0.05) / 0.8), a = fade(f, 0.75), i, mx = x + p.s * (p.big ? 40 : 30), my = y - (p.big ? 12 : 20);
  g.globalAlpha = a; at(g, x + p.s * 8, y - (p.big ? 8 : 20), 0, [p.s * e * (p.big ? 1.4 : 1.6), e * (p.big ? 1.4 : 1.6)], function () {
    if (p.big) { col(g, HK.wdk, [-10, 0, 16, -2, 16, 6, -10, 8]); g.fillStyle = HK.iron; band(g, [[-6, -4], [8, -5], [24, -6]], function (q2) { return 5 - q2 * 1.4; }); ball(g, HK.wdk, -4, 8, 6); ball(g, HK.wood, -4, 8, 4.4); ball(g, HK.wdk, 10, 8, 6); ball(g, HK.wood, 10, 8, 4.4); }      // 바퀴 달린 대포
    else { col(g, HK.wdk, [-8, 2, -2, -1, 0, 3, -5, 10, -9, 9]); col(g, HK.wood, [-7, 2, -2, 0, -1, 3, -5, 8, -8, 8]); col(g, HK.iron, [-2, -2.4, 18, -2.4, 18, 1, -2, 1]); col(g, HK.gold, [-3, -3, 0, -3, 0, 2, -3, 2]); }      // 휜 손잡이와 긴 총신
  });
  if (fl > 0) { g.globalAlpha = a * fl; g.fillStyle = HK.fire; g.beginPath(); star(g, mx, my, 14, 7); g.fill(); ball(g, HK.hot, mx, my, 5, 5); }
  [[HK.smk, 1.15, 0.55], [HK.smoke, 1, 0.75]].forEach(function (C) { g.globalAlpha = a * C[2] * (1 - sm * 0.7); g.fillStyle = C[0]; g.beginPath(); for (i = 0; i < 8; i++) { var z = i / 8, cx = mx + p.s * (10 + z * 60 * (0.4 + sm)), cy = my - 4 - sm * 20 * z + sin(i * 1.7) * 8, r = (6 + i * 1.6) * (0.6 + sm * 0.8) * C[1]; disc(g, cx, cy, r, r * 0.8, 1); } g.fill(); });      // 화약 연기
  g.globalAlpha = 1;
} });
function hook(sid, big) {
  if (!DS.SKILLS[sid]) return; var B = DS.SKILLS[sid].beats;
  reg(sid, big, 'captainhook', function (c) { c.o = [c.ux, c.uy, c.dx < -0.01 ? -1 : 1]; c.dim(B[1] + 1.0).castPose(HK.gold).sfx('sword'); }, function (c, i) {
    var to = []; c.hits(function (x, y, k, u) { if (u) to.push(u.id); }, 8);
    if (i === 0) { c.fx('hook_hook', { x: c.ux, y: c.uy, s: c.o[2], dur: 0.8 }); c.fx('hook_fear', { to: to, dur: 1.2 }); c.sfx('yoruCut').shake(0.2); return; }
    c.fx('hook_gun', { x: c.ux, y: c.uy, s: c.o[2], big: big, dur: 1.1 }); c.boom(big ? 'boom' : 'hf_gun').shake(big ? 0.44 : 0.3).stop(big ? 0.08 : 0.05);
    c.hits(function (x, y, k) { c.at(0.05 + k * 0.03, function () { c.burst(x, y - 0.4, [HK.fire, HK.smoke, HK.iron], 5, { spd: 70, up: 40, life: 0.5, size: 2 }); }); }, 8);
    if (big) c.at(0.1, function () { c.fx('shock', { x: c.cx, y: c.cy, r0: 6, r: 50, w: 4, c: HK.fire, dust: HK.smk, dur: 0.5 }); c.fx('crack', { x: c.cx, y: c.cy + 0.2, r: 30, n: 8, c: HK.wdk, dur: 2 }); });
  });
}
hook('w_captainhook', false); hook('w_captainhook_x', true);

// ───────── 지니 · 소원 셋 / 나 같은 친구: 기름 등잔과 푸른 연기 ─────────
var GN = { gold: '#f0c84a', gdk: '#8a6418', smoke: '#5ab8ff', sdk: '#2a6ad8', star: '#fff6c8', pink: '#ff8ad8' };
// 금빛 등잔에서 푸른 연기가 소용돌이치며 크게 솟고, 손가락을 튕기는 별이 번쩍인다 (사람 모습은 그리지 않는다)
X.kind('genie_lamp', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.2)), a = fade(f, 0.8), sm = out(u01((f - 0.1) / 0.45)), k = V.calmN ? 0 : time * 3, i, lx = x + p.s * 16, ly = y - 4;
  for (i = 0; i < 10; i++) { var z = i / 10, h = z * 56 * sm * p.sz, r = (4 + z * 12) * p.sz, cx = lx + p.s * 10 + sin(z * 7 + k) * 12 * z, cy = ly - 10 - h; if (h <= 0) continue; g.globalAlpha = a * (0.85 - z * 0.4); ball(g, i % 2 ? GN.sdk : GN.smoke, cx, cy, r, r * 0.8); }      // 솟는 푸른 연기
  g.globalAlpha = a; at(g, lx, ly, 0, [p.s * 1.8 * e, 1.8 * e], function () {
    col(g, GN.gdk, [-12, 0, -9, -6, 2, -8, 9, -6, 18, -12, 20, -11, 12, -2, 8, 2, -8, 2]); col(g, GN.gold, [-11, -0.6, -8.4, -5.4, 2, -7.2, 8.4, -5.4, 17.6, -11, 18.6, -10.4, 11.4, -2.4, 7.6, 1, -7.6, 1]);      // 몸과 길게 뻗은 주둥이
    col(g, GN.gdk, [-3, -8, 3, -8, 2, -11, -2, -11]); ball(g, GN.gold, 0, -12, 1.8); g.strokeStyle = GN.gdk; g.lineWidth = 1.6; g.beginPath(); g.ellipse(-12, -3, 4, 3.4, 0, PI * 0.5, PI * 1.6); g.stroke(); col(g, GN.gdk, [-6, 2, 6, 2, 4, 5, -4, 5]);      // 뚜껑 · 손잡이 · 받침
  });
  var sn = u01((f - p.tq) / 0.2); if (sn > 0 && sn < 1) { g.globalAlpha = 1 - sn; g.fillStyle = GN.star; g.beginPath(); star(g, lx + p.s * 10, ly - 56 * p.sz, 6 + 16 * sn, 4); g.fill(); }      // 딱! 손가락 튕기는 별
  g.globalAlpha = 1;
} });
// 소원: 연기 위에서 금빛 반짝임이 아군마다 날아가 둘레를 감싼다
X.kind('genie_wish', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var i, j, a = fade(f, 0.7);
  g.fillStyle = GN.star; g.beginPath();
  for (i = 0; i < p.to.length; i++) { var w = V.vu && V.vu[p.to[i]]; if (!w) continue; var tx = w.x * 16 + 8, ty = w.y * 16 - 8, q = out(u01((f - i * 0.05) / 0.3)); for (j = 0; j < 3; j++) { var an = j * PI * 2 / 3 + f * 8, r = q >= 1 ? 10 : 2, px = x + (tx - x) * q + cos(an) * r, py = y - 60 + (ty - y + 60) * q + sin(an) * r * 0.6; star(g, px, py, 4, 4); } }
  g.globalAlpha = a; g.fill(); g.globalAlpha = 1;
} });
function genie(sid, big) {
  if (!DS.SKILLS[sid]) return;      // 피해가 없는 기술이라 엔진 박자 그대로
  reg(sid, big, 'genie', function (c) {
    var s = c.dx < -0.01 ? -1 : 1; c.dim(1.6).castPose(GN.smoke).sfx('magic');
    c.fx('genie_lamp', { x: c.ux, y: c.uy, s: s, sz: big ? 1.3 : 1.1, tq: 0.4, dur: 1.4 });
  }, function (c) {
    var to = []; c.hits(function (x, y, k, u) { if (u) to.push(u.id); }, 10);
    c.at(0.5, function () { c.sfx('star'); c.fx('genie_wish', { x: c.ux + (c.dx < -0.01 ? -1 : 1) * 1.6, y: c.uy, to: to, dur: 0.9 }); });
    c.at(0.8, function () { c.sfx('heal'); c.hits(function (x, y) { c.fx('shock', { x: x, y: y, r0: 2, r: 16, w: 2, c: GN.gold, dust: GN.smoke, dur: 0.5 }); }, 10); if (big) c.wash(GN.sdk, 0.06, 0.5); });
  });
}
genie('w_genie', false); genie('w_genie_x', true);

// ───────── 올라프 · 따뜻한 포옹 / 내 작은 눈구름: 나뭇가지 팔과 작은 눈구름 ─────────
var OL = { twig: '#6a4424', tdk: '#3a2414', snow: '#ffffff', ice: '#bfe4ff', cloud: '#e8eef4', cdk: '#a8b4c4', warm: '#ffc8a0' };
// 양쪽에서 벌렸다가 안으로 모으는 두 나뭇가지 팔 (몸과 얼굴은 그리지 않는다)
X.kind('olaf_arms', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var op = out(u01(f / 0.3)), hg = out(u01((f - 0.35) / 0.2)), a = fade(f, 0.75), s, S = 1.7;
  g.globalAlpha = a * 0.3 * hg; ball(g, OL.warm, x, y - 20, 34, 26);      // 따뜻한 빛
  g.globalAlpha = a;
  for (s = -1; s <= 1; s += 2) { var an = s * (0.4 + 0.9 * op - 1.3 * hg); at(g, x + s * 10, y - 22, (s < 0 ? PI : 0) - an * s, [S, S], function () {
    g.fillStyle = OL.tdk; g.beginPath(); seg(g, 0, 0, 22, -2, 2.6, 1); seg(g, 12, -1, 18, -8, 1.8, 1); seg(g, 20, -2, 27, -6, 1.6, 1); seg(g, 20, -2, 26, 3, 1.6, 1); g.fill();
    g.fillStyle = OL.twig; g.beginPath(); seg(g, 0, 0, 22, -2, 1.4, 1); seg(g, 12, -1, 18, -8, 0.9, 1); g.fill(); }); }      // 갈라진 잔가지 손
  g.globalAlpha = 1;
} });
// 눈송이 (가지 여섯)가 아군들 위로 내린다. 각성은 아군마다 작은 눈구름이 떠서 눈을 뿌린다
X.kind('olaf_snow', { L: 1, draw: function (g, p, f, time, V) {
  var i, j, a = fade(f, 0.7), P = [];
  for (i = 0; i < p.to.length; i++) { var w = V.vu && V.vu[p.to[i]]; if (w) P.push([w.x * 16 + 8, w.y * 16 - 8]); }
  if (p.big) { [[OL.cdk, 1.12], [OL.cloud, 1]].forEach(function (C) { g.globalAlpha = a * 0.9; g.fillStyle = C[0]; g.beginPath(); P.forEach(function (q) { var cx = q[0], cy = q[1] - 30 + (V.calmN ? 0 : sin(time * 3 + q[0]) * 2); disc(g, cx - 7, cy, 7 * C[1], 5.4 * C[1], 1); disc(g, cx + 3, cy - 3, 8 * C[1], 6.4 * C[1], 1); disc(g, cx + 9, cy + 1, 5.4 * C[1], 4.4 * C[1], 1); }); g.fill(); }); }      // 작은 눈구름
  g.globalAlpha = a; g.strokeStyle = OL.snow; g.lineWidth = 1.2; g.lineCap = 'round'; g.beginPath();
  P.forEach(function (q, k) { for (j = 0; j < (p.lean ? 2 : 4); j++) { var z = (f * 1.6 + hs(j, k)) % 1, fx = q[0] + (hs(j + 3, k) - 0.5) * 30 + sin(z * 6 + j) * 3, fy = q[1] - (p.big ? 24 : 34) + z * 34, r = 2.6; for (var m = 0; m < 3; m++) { var an = m * PI / 3 + z * 2; g.moveTo(fx - cos(an) * r, fy - sin(an) * r); g.lineTo(fx + cos(an) * r, fy + sin(an) * r); } } });
  g.stroke(); g.lineCap = 'butt'; g.globalAlpha = 1;
} });
function olaf(sid, big) {
  if (!DS.SKILLS[sid]) return;      // 피해가 없는 기술이라 엔진 박자 그대로
  reg(sid, big, 'olaf', function (c) {
    c.dim(1.5).castPose(OL.ice).pose('hop', 0.3, 3).sfx('frost');
    c.fx('olaf_arms', { x: c.ux, y: c.uy, dur: 1.2 });
  }, function (c) {
    var to = []; c.hits(function (x, y, k, u) { if (u) to.push(u.id); }, 10);
    c.fx('olaf_snow', { to: to, big: big, lean: c.lite, dur: big ? 1.6 : 1.3 });
    c.at(0.45, function () { c.sfx('heal'); c.hits(function (x, y) { c.burst(x, y - 0.6, [OL.snow, OL.ice, OL.warm], 4, { spd: 20, up: 40, grav: -10, life: 0.8, size: 2 }); }, 10); });
  });
}
olaf('w_olaf', false); olaf('w_olaf_x', true);
})();
