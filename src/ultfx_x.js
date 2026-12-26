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

// ───────── 로키 · 가짜가 둘 / 이번에도 살아 있다: 뿔 투구와 환영 ─────────
var RO = { gold: '#e8c04a', dark: '#2a2208', green: '#3ac86a', deep: '#0e3a22', pale: '#c8ffd8' };
// 길게 휜 두 뿔의 금빛 투구가 쓴 이 위에 서고, 쏘는 순간 조각나 흩어진다
X.kind('rokki_helm', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.25)), br = u01((f - p.tb) / 0.3), a = br > 0 ? 1 - br : 1, S = p.sz * e, s, i;
  if (br <= 0) frame(g, x, y - 6, 0, function () {
    g.scale(S, S); g.globalAlpha = 0.25; g.fillStyle = RO.green; disc(g, 0, -8, 34, 30); g.fill(); g.globalAlpha = 1;
    [[RO.dark, 1.1], [RO.gold, 1]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); for (s = -1; s <= 1; s += 2) { var k = C[1]; g.moveTo(s * 8, -4); g.quadraticCurveTo(s * 30 * k, -4 * k, s * 36 * k, -22 * k); g.quadraticCurveTo(s * 38 * k, -36 * k, s * 30 * k, -44 * k); g.quadraticCurveTo(s * 30 * k, -30 * k, s * 24 * k, -20 * k); g.quadraticCurveTo(s * 16, -12, s * 6, -11); g.closePath(); } g.fill(); });      // 두 뿔
    g.fillStyle = RO.dark; poly(g, [-13, -12, 13, -12, 15, 10, 8, 16, -8, 16, -15, 10]); g.fillStyle = RO.gold; poly(g, [-11, -10, 11, -10, 13, 9, 7, 14, -7, 14, -13, 9]);      // 투구
    g.fillStyle = RO.deep; poly(g, [-8, -2, 8, -2, 6, 12, -6, 12]);      // 얼굴 트임
  });
  else { g.globalAlpha = a; g.fillStyle = RO.gold; g.beginPath(); for (i = 0; i < 14; i++) { var an = i / 14 * PI * 2 + hs(i, 3), r = 10 + out(br) * (40 + hs(i, 5) * 30) * p.sz, px = x + cos(an) * r, py = y - 26 + sin(an) * r * 0.7, z = 5 * p.sz; poly(g, [px, py - z, px + z * 0.7, py + z * 0.5, px - z * 0.6, py + z * 0.4], 1); } g.fill(); }      // 조각난 투구
  g.globalAlpha = 1;
} });
// 환영: 초록으로 비치는 뿔 달린 그림자들이 양옆으로 미끄러져 나간다 (가짜가 선다)
X.kind('rokki_twin', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.4)), a = fade(f, 0.6) * 0.75, i, n = p.n;
  for (i = 0; i < n; i++) { var s = i % 2 ? 1 : -1, dx = s * (22 + (i >> 1) * 16) * e, px = x + dx, py = y + (i >> 1) * 6;
    g.globalAlpha = a; g.fillStyle = RO.green; poly(g, [px - 9, py + 4, px - 7, py - 16, px - 4, py - 22, px - 8, py - 34, px - 2, py - 26, px + 2, py - 26, px + 8, py - 34, px + 4, py - 22, px + 7, py - 16, px + 9, py + 4]);
    g.globalAlpha = a * 0.7; g.fillStyle = RO.pale; disc(g, px - 2.4, py - 19, 1.2, 0.8); g.fill(); disc(g, px + 2.4, py - 19, 1.2, 0.8); g.fill(); }
  g.globalAlpha = 1;
} });
function rokki(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.34; wait(sid, T);
  reg(sid, big, 'rokki', function (c) {
    c.o = [c.ux, c.uy]; c.dim(T + 1.2).castPose(RO.green).pose('rise', T, 3).sfx('magic');
    c.fx('rokki_helm', { x: c.ux, y: c.uy, sz: big ? 1.35 : 1.15, tb: T / (T + 0.7), dur: T + 0.7 });
  }, function (c) {
    var x = c.o[0], y = c.o[1];
    c.boom('dark').shake(big ? 0.36 : 0.26).stop(big ? 0.07 : 0.05).light(x, y, 40, RO.green, 0.6, 0.4);
    c.fx('uf_slit', { x: x, y: y - 0.3, lx: x, ly: y, jx: 0, jy: 0, a: 0.4, len: 60, w: 3, core: RO.dark, c: RO.gold, dur: 0.3 });      // 창을 한 번 크게 휘두른다
    c.fx('rokki_twin', { x: x, y: y, n: big ? 3 : 2, dur: 1.0 });
    c.fx('shock', { x: x, y: y, r0: 4, r: big ? 40 : 32, w: 3, c: RO.green, dust: RO.deep, dur: 0.45 });
    c.burst(x, y - 0.6, [RO.green, RO.gold, RO.pale], big ? 16 : 10, { spd: 70, up: 50, life: 0.6, size: 2 });
  });
}
rokki('w_rokki', false); rokki('w_rokki_x', true);

// ───────── 데드풀 · 최대한 노력 / 속편을 위하여: 엇갈린 두 칼 ─────────
var DP = { red: '#d8202a', dark: '#2a0608', blade: '#e8eef4', edge: '#7a8494', hilt: '#1a1a1a' };
// 큰 칼 두 자루가 적들 위에서 X 로 엇갈려 내려 벤다. 각성은 칼이 한 바퀴 돈 뒤에 엇갈린다
X.kind('dpool_x', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = out(u01((f - 0.05) / 0.2)), a = fade(f, 0.6), Lb = p.sz, s, sp = p.spin ? (1 - q) * PI * 2 : 0;
  g.globalAlpha = a;
  for (s = -1; s <= 1; s += 2) { var an = -PI / 2 + s * (1.4 - q * 0.62) + sp;
    frame(g, x + s * 6 * (1 - q), y - 10, an, function () {
      g.fillStyle = DP.edge; poly(g, [0, -3.6, Lb, -1.6, Lb + 7, 0, Lb, 1.6, 0, 3.6]); g.fillStyle = DP.blade; poly(g, [0, -2.4, Lb, -0.6, Lb + 5, 0, Lb, 0.4, 0, 1.2]);      // 칼날
      g.fillStyle = DP.hilt; g.fillRect(-18, -2.6, 18, 5.2); g.fillStyle = DP.red; g.fillRect(-16, -2, 3, 4); g.fillRect(-9, -2, 3, 4); g.fillStyle = DP.hilt; g.fillRect(-2, -6, 3, 12);      // 손잡이와 코등이
    }); }
  if (q >= 1) { var z = u01((f - 0.25) / 0.2); g.globalAlpha = a * (1 - z); g.fillStyle = DP.red; g.beginPath(); seg(g, x - Lb * 0.7, y - 10 - Lb * 0.5, x + Lb * 0.7, y - 10 + Lb * 0.5, 5 * (1 - z), 1); seg(g, x + Lb * 0.7, y - 10 - Lb * 0.5, x - Lb * 0.7, y - 10 + Lb * 0.5, 5 * (1 - z), 1); g.fill(); }      // 벤 자국
  g.globalAlpha = 1;
} });
// 화면 쪽을 한 번 본다: 쓴 이 머리 위의 말풍선 (점 셋, 글자 없이)
X.kind('dpool_bub', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.15)), a = fade(f, 0.7), bx = x + 16, by = y - 44;
  g.globalAlpha = a; g.fillStyle = DP.dark; disc(g, bx, by, 15 * e, 10 * e); g.fill(); poly(g, [bx - 8, by + 6, bx - 14, by + 16, bx - 2, by + 8]);
  g.fillStyle = W; disc(g, bx, by, 13.4 * e, 8.6 * e); g.fill(); poly(g, [bx - 7, by + 6, bx - 12, by + 13, bx - 3, by + 7]);
  g.fillStyle = DP.dark; for (var i = -1; i <= 1; i++) { disc(g, bx + i * 5 * e, by, 1.6 * e, 1.6 * e); g.fill(); }
  g.globalAlpha = 1;
} });
function dpool(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.3;      // 여럿을 치는 기술이라 틈을 두면 live 가 0.95 로 떨어진다: 엔진 박자 그대로
  reg(sid, big, 'dpool', function (c) {
    c.dim(T + 1.1).castPose(DP.red).pose('back', T, 3).sfx('sword');
    c.fx('dpool_bub', { x: c.ux, y: c.uy, dur: T + 0.9 });
  }, function (c) {
    var sx = 0, sy = 0, n = 0;
    c.hits(function (x, y, k, u) { sx += x; sy += y; n++; c.at(k * 0.05, function () { c.fx('uf_slit', { x: x, y: y, tid: u && u.id, lx: x, ly: y, jx: 0, jy: -4, a: 0.8, len: 34, w: 2.6, core: DP.dark, c: DP.red, dur: 0.3 }); c.fx('uf_slit', { x: x, y: y, tid: u && u.id, lx: x, ly: y, jx: 0, jy: -4, a: -0.8, len: 34, w: 2.6, core: DP.dark, c: DP.blade, dur: 0.3 }); c.sfx('slash'); }); }, 6);
    n = max(1, n); var mx = sx / n, my = sy / n;
    c.boom('sword').shake(big ? 0.4 : 0.3).stop(big ? 0.08 : 0.06);
    c.fx('dpool_x', { x: mx, y: my, sz: big ? 82 : 70, spin: big, dur: big ? 1.0 : 0.85 });
    c.at(0.2, function () { c.fx('crack', { x: mx, y: my + 0.2, r: big ? 32 : 26, n: 8, c: DP.red, dur: 2 }); c.burst(mx, my - 0.4, [DP.red, DP.dark, DP.blade], big ? 16 : 10, { spd: 80, up: 50, life: 0.5, size: 3 }); c.sfx('slam'); });
  });
}
dpool('w_dpool', false); dpool('w_dpool_x', true);

// ───────── 조커 · 웃음 꽃 / 마지막 농담: 꽃의 가스와 상자 주먹 ─────────
var JK = { pur: '#7a2ab8', dpur: '#2a0a3a', gas: '#b8ff3a', gdk: '#4a8a1a', red: '#e8303a', box: '#9a4ad8' };
// 옷깃의 큰 보라 꽃: 꽃잎 여덟, 가운데에서 가스를 뿜는다
X.kind('joker_flower', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.2)), a = fade(f, 0.75), R = 12 * e * p.sz, cx = x + p.s * 8, cy = y - 18, k = V.calmN ? 0 : time * 2, i;
  g.globalAlpha = a; g.fillStyle = JK.dpur; g.beginPath(); for (i = 0; i < 8; i++) { var an = i / 8 * PI * 2 + k; disc(g, cx + cos(an) * R, cy + sin(an) * R, R * 0.62, R * 0.62, 1); } g.fill();
  g.fillStyle = JK.pur; g.beginPath(); for (i = 0; i < 8; i++) { var an2 = i / 8 * PI * 2 + k; disc(g, cx + cos(an2) * R, cy + sin(an2) * R, R * 0.5, R * 0.5, 1); } g.fill();
  g.fillStyle = JK.gas; disc(g, cx, cy, R * 0.5, R * 0.5); g.fill();
  g.globalAlpha = 1;
} });
// 웃음 가스: 꽃에서 적까지 뻗는 연둣빛 줄기, 적 위에서 부풀어 오르는 구름
X.kind('joker_gas', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), x0 = p.sx * 16 + 8 + p.s * 8, y0 = p.sy * 16 - 16, q = out(u01(f / 0.18)), e = out(u01((f - 0.12) / 0.3)), a = fade(f, 0.4), R = p.sz * e, k = V.calmN ? 0 : time * 1.5, i;
  g.globalAlpha = a * 0.8; g.strokeStyle = JK.gas; g.lineCap = 'round'; g.lineWidth = 7 * (1 - e * 0.6); g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + t[0]) / 2, min(y0, t[1]) - 20, x0 + (t[0] - x0) * q, y0 + (t[1] - 10 - y0) * q); g.stroke(); g.lineCap = 'butt';
  if (e > 0) { g.globalAlpha = a * 0.4; g.fillStyle = JK.gdk; g.beginPath(); for (i = 0; i < 9; i++) { var an = i / 9 * PI * 2 + k * 0.3; disc(g, t[0] + cos(an) * R * 0.8, t[1] - 12 + sin(an) * R * 0.5, R * 0.5, R * 0.42, 1); } g.fill();
    g.globalAlpha = a * 0.6; g.fillStyle = JK.gas; g.beginPath(); for (i = 0; i < 7; i++) { var an2 = i / 7 * PI * 2 + 0.4 - k * 0.2; disc(g, t[0] + cos(an2) * R * 0.55, t[1] - 14 + sin(an2) * R * 0.36, R * 0.42, R * 0.36, 1); } g.fill();
    g.fillStyle = JK.pur; g.beginPath(); for (i = 0; i < 10; i++) { var cx = t[0] + (hs(i, 2) - 0.5) * R * 2.2, cy = t[1] - 14 - e * 24 * hs(i, 4) + (hs(i, 6) - 0.5) * R; poly(g, [cx, cy - 2.4, cx + 2, cy, cx, cy + 2.4, cx - 2, cy], 1); } g.fill(); }      // 보라 종이 조각
  g.globalAlpha = 1;
} });
// 마지막 농담 (각성): 보라 상자에서 용수철 주먹이 튀어나와 적을 친다
X.kind('joker_box', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), bx = t[0] - p.s * 34, by = t[1], sp = out(u01((f - 0.15) / 0.12)), a = fade(f, 0.7), e = out(u01(f / 0.15)), i, hx = bx + p.s * 30 * sp, hy = by - 18 - 6 * sp;
  g.globalAlpha = a;
  g.fillStyle = JK.dpur; poly(g, [bx - 13 * e, by, bx + 13 * e, by, bx + 13 * e, by - 24 * e, bx - 13 * e, by - 24 * e]); g.fillStyle = JK.box; poly(g, [bx - 11 * e, by - 2, bx + 11 * e, by - 2, bx + 11 * e, by - 22 * e, bx - 11 * e, by - 22 * e]);
  g.fillStyle = JK.gas; poly(g, [bx - 11 * e, by - 12 * e, bx, by - 22 * e, bx + 11 * e, by - 12 * e, bx, by - 2]);      // 상자의 무늬 (마름모)
  if (sp > 0) { g.strokeStyle = '#c8c8d0'; g.lineWidth = 1.6; g.beginPath(); for (i = 0; i <= 8; i++) { var q = i / 8, px = bx + (hx - bx) * q, py = by - 22 + (hy - by + 22) * q + (i % 2 ? -4 : 4); g[i ? 'lineTo' : 'moveTo'](px, py); } g.stroke();      // 용수철
    g.fillStyle = JK.dpur; disc(g, hx, hy, 11, 10); g.fill(); g.fillStyle = JK.red; disc(g, hx, hy, 9.4, 8.6); g.fill(); g.fillStyle = W; disc(g, hx - p.s * 3, hy - 3, 2.6, 1.8); g.fill(); }      // 빨간 권투 장갑
  g.globalAlpha = 1;
} });
function joker(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.34; wait(sid, T);
  reg(sid, big, 'joker', function (c) {
    var t = tgt(c), s = c.dx < -0.01 ? -1 : 1; c.o = [c.ux, c.uy, s];
    c.dim(T + 1.2).castPose(JK.pur).pose('back', 0.15, 2).sfx('magic');
    c.fx('joker_flower', { x: c.ux, y: c.uy, s: s, sz: big ? 1.1 : 0.95, dur: T + 0.6 });
    if (big) c.fx('joker_box', { tid: t.id, lx: t.x, ly: t.y, s: s, dur: T + 0.7 });
  }, function (c) {
    var t = tgt(c);
    c.boom('poison').shake(big ? 0.36 : 0.26).stop(big ? 0.07 : 0.05).light(t.x, t.y, 40, JK.gas, 0.6, 0.5);
    c.fx('joker_gas', { sx: c.o[0], sy: c.o[1], s: c.o[2], tid: t.id, lx: t.x, ly: t.y, sz: big ? 42 : 34, dur: 1.0 });
    c.burst(t.x, t.y - 0.6, [JK.gas, JK.pur, JK.red], big ? 14 : 10, { spd: 60, up: 60, life: 0.7, size: 3 });
    if (big) c.sfx('punch').shake(0.3);
  });
}
joker('w_joker', false); joker('w_joker_x', true);

// ───────── 플래시 · 번개 달리기 / 시간보다 빠르게: 번개 고리 ─────────
var FL = { red: '#e8202a', gold: '#ffd23a', core: '#fff8d8', dark: '#5a0a0a' };
// 쓴 이에서 적들 사이를 지나 돌아오는 번개 끈: 머리가 빠르게 달리고 뒤로 붉은 자취가 남는다
X.kind('flash_trail', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var P = [[x, y - 8]], i, j, sd = V.calmN ? 2 : Math.floor(time * 30);
  for (i = 0; i < p.to.length; i++) { var w = V.vu && V.vu[p.to[i]]; if (w) P.push([w.x * 16 + 8, w.y * 16 - 6]); }
  var cx = 0, cy = 0; P.forEach(function (q) { cx += q[0]; cy += q[1]; }); cx /= P.length; cy /= P.length;
  var R = p.sz; for (j = 0; j <= 24; j++) { var an = j / 24 * PI * 2 * (p.big ? 2 : 1); P.push([cx + cos(an) * R * (1 - j / 60), cy + sin(an) * R * 0.55 * (1 - j / 60)]); }      // 마지막은 적들을 감는 고리
  var hd = out(u01(f / 0.5)) * (P.length - 1), tl = max(0, hd - (P.length - 1) * 0.55), a = fade(f, 0.7), Q = [];
  for (i = Math.floor(tl); i <= Math.ceil(hd) && i < P.length; i++) { var q0 = P[i], m = min(1, max(0, hd - i)); if (i === Math.ceil(hd) && i > 0) { var pv = P[i - 1]; q0 = [pv[0] + (P[i][0] - pv[0]) * (1 - (Math.ceil(hd) - hd)), pv[1] + (P[i][1] - pv[1]) * (1 - (Math.ceil(hd) - hd))]; } Q.push([q0[0] + (hs(i, sd) - 0.5) * 5 * m, q0[1] + (hs(i + 7, sd) - 0.5) * 5 * m]); }
  if (Q.length < 2) return;
  g.globalAlpha = a; g.lineCap = 'round'; g.lineJoin = 'round';
  [[FL.dark, 10], [FL.red, 7], [FL.gold, 3.6], [FL.core, 1.4]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); Q.forEach(function (q, k) { g[k ? 'lineTo' : 'moveTo'](q[0], q[1]); }); g.stroke(); });
  var h = Q[Q.length - 1]; g.fillStyle = FL.core; disc(g, h[0], h[1], 6, 6); g.fill();
  g.lineCap = 'butt'; g.lineJoin = 'miter'; g.globalAlpha = 1;
} });
// 달리는 이의 붉은 잔상: 몸을 숙인 실루엣이 맞은 자리마다 남았다 흐려진다
X.kind('flash_ghost', { L: 1, draw: function (g, p, f, time, V) {
  var a = fade(f, 0.3) * 0.7, i;
  g.globalAlpha = a; g.fillStyle = FL.red; g.beginPath();
  for (i = 0; i < p.to.length; i++) { var w = V.vu && V.vu[p.to[i]]; if (!w) continue; var px = w.x * 16 + 8 - 12, py = w.y * 16 + 2; poly(g, [px - 6, py, px - 2, py - 10, px - 8, py - 16, px - 2, py - 22, px + 4, py - 20, px + 2, py - 12, px + 8, py - 6, px + 4, py], 1); disc(g, px + 2, py - 26, 4, 4, 1); }
  g.fill(); g.globalAlpha = 1;
} });
function flash(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.3;      // 여럿을 치는 기술이라 틈을 두면 live 가 0.95 로 떨어진다: 엔진 박자 그대로
  reg(sid, big, 'flash', function (c) {
    c.o = [c.ux, c.uy]; c.dim(T + 1.1).castPose(FL.gold).pose('sink', T, 3).sfx('zap');
    c.light(c.ux, c.uy - 0.6, 26, FL.gold, 0.5, T);
  }, function (c) {
    var to = []; c.hits(function (x, y, k, u) { if (u) to.push(u.id); }, 6);
    c.boom('thunder').shake(big ? 0.38 : 0.28).stop(big ? 0.06 : 0.04);
    c.fx('flash_trail', { x: c.o[0], y: c.o[1], to: to, sz: big ? 46 : 38, big: big, dur: big ? 1.1 : 0.9 });
    c.fx('flash_ghost', { to: to, dur: 0.8 });
    c.hits(function (x, y, k, u) { c.at(k * 0.06, function () { c.fx('uf_slit', { x: x, y: y, tid: u && u.id, lx: x, ly: y, jx: 0, jy: -4, a: -0.3, len: 32, w: 2.4, core: FL.dark, c: FL.gold, dur: 0.25 }); c.sfx('hit'); }); }, 6);
    if (big) c.at(0.4, function () { c.wash(FL.gold, 0.06, 0.3); c.sfx('thunderBig'); });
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

// ───────── 만달로리안 · 쇠 창 휘두르기 / 이것이 길이다: 쇠 창 한 바퀴 ─────────
var MD = { steel: '#d8dce4', dark: '#3a3e48', shine: '#ffffff', visor: '#0a0a10', sand: '#a88a5a' };
// 단단한 쇠 창이 쓴 이를 가운데로 한 바퀴 (각성은 두 바퀴) 돌며 은빛 자취를 남긴다
X.kind('mando_spin', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = out(u01(f / 0.45)), turns = p.big ? 2 : 1, an = -PI / 2 + q * PI * 2 * turns, a = fade(f, 0.65), R = p.sz, i;
  g.globalAlpha = a * 0.45; g.fillStyle = MD.steel; g.beginPath(); var a0 = an - min(q * PI * 2 * turns, PI * 1.3); g.moveTo(x + cos(a0) * R * 0.3, y + sin(a0) * R * 0.3 * 0.6); for (i = 0; i <= 12; i++) { var b = a0 + (an - a0) * i / 12; g.lineTo(x + cos(b) * R, y - 8 + sin(b) * R * 0.6); } for (i = 12; i >= 0; i--) { var b2 = a0 + (an - a0) * i / 12; g.lineTo(x + cos(b2) * R * 0.3, y - 8 + sin(b2) * R * 0.3 * 0.6); } g.fill();      // 자취
  g.globalAlpha = a; var ex = x + cos(an) * R, ey = y - 8 + sin(an) * R * 0.6, bx = x - cos(an) * R * 0.5, by = y - 8 - sin(an) * R * 0.3;
  g.fillStyle = MD.dark; seg(g, bx, by, ex, ey, 6); g.fillStyle = MD.steel; seg(g, bx, by, ex, ey, 3.6);      // 자루
  frame(g, ex, ey, Math.atan2(ey - by, ex - bx), function () { g.fillStyle = MD.dark; poly(g, [-3, -6, 16, 0, -3, 6]); g.fillStyle = MD.shine; poly(g, [-1.6, -4, 13, 0, -1.6, 4]); });      // 날
  g.globalAlpha = 1;
} });
// 투구 그림자: 둥근 쇠 투구와 T 자 눈가리개가 쓴 이 뒤에 크게 선다
X.kind('mando_helm', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.25)), a = fade(f, 0.7) * 0.92, S = p.sz * e;
  frame(g, x, y - 36, 0, function () { g.scale(S, S); g.globalAlpha = a;
    g.fillStyle = MD.dark; poly(g, [-17, 14, -18, -6, -12, -18, 0, -22, 12, -18, 18, -6, 17, 14, 8, 18, -8, 18]); g.fillStyle = MD.steel; poly(g, [-15, 12, -16, -6, -11, -16, 0, -20, 11, -16, 16, -6, 15, 12, 7, 16, -7, 16]);
    g.fillStyle = MD.visor; poly(g, [-12, -8, 12, -8, 12, -3, 3, -3, 3, 12, -3, 12, -3, -3, -12, -3]);      // T 자 눈가리개
    g.fillStyle = MD.shine; poly(g, [-11, -15, -4, -18, -6, -14]); });
  g.globalAlpha = 1;
} });
function mando(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.3; wait(sid, T);
  reg(sid, big, 'mando', function (c) {
    c.dim(T + 1.1).castPose(MD.steel).pose('rise', T, 2).sfx('stibuClang');
    c.fx('mando_helm', { x: c.ux, y: c.uy, sz: big ? 1.7 : 1.4, dur: T + 0.7 });
  }, function (c) {
    c.boom('whirl').shake(big ? 0.4 : 0.3).stop(big ? 0.08 : 0.06);
    c.fx('mando_spin', { x: c.ux, y: c.uy, sz: big ? 46 : 40, big: big, dur: big ? 0.95 : 0.8 });
    c.at(big ? 0.4 : 0.3, function () { c.sfx('quakeHit').shake(0.3); c.fx('shock', { x: c.ux, y: c.uy, r0: 10, r: big ? 52 : 44, w: 4, c: MD.steel, dust: MD.sand, dur: 0.5 }); c.fx('crack', { x: c.ux, y: c.uy + 0.2, r: big ? 34 : 28, n: 9, c: MD.dark, dur: 2 }); });
    c.hits(function (x, y) { c.burst(x, y, [MD.sand, MD.steel, MD.dark], 4, { spd: 60, up: 40, grav: 160, life: 0.5, size: 2 }); }, 8);
  });
}
mando('w_mando', false); mando('w_mando_x', true);

// ───────── 보바 펫 · 제트팩 사냥 / 손목 로켓: 제트팩 비행 ─────────
var BB = { armor: '#5a6a48', dark: '#1e2418', visor: '#0a0a10', red: '#a8301e', flame: '#ffb03a', hot: '#fff0b0', shot: '#ff6a2a' };
// 제트팩을 메고 줄을 따라 낮게 나는 사냥꾼: T 자 눈가리개의 투구, 등의 통 둘, 뒤로 뿜는 불
X.kind('boba_fly', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = X.ease ? X.ease(u01(f / 0.85)) : u01(f / 0.85), px = x + cos(p.a) * p.len * q, py = y - 6 - sin(q * PI) * 8 + sin(p.a) * p.len * q, a = min(1, f * 8) * fade(f, 0.88), S = p.sz, fl = V.calmN ? 1 : 0.8 + 0.4 * hs(Math.floor(time * 30), 3);
  g.globalAlpha = a * 0.3; g.fillStyle = '#000'; disc(g, px, y + 4 + sin(p.a) * p.len * q, 12 * S, 3.6 * S); g.fill();
  frame(g, px, py, 0, function () { g.scale(S * p.s, S); g.globalAlpha = a;
    g.fillStyle = BB.flame; poly(g, [-12, 6, -16, 6, -14 - 3, 6 + 18 * fl, -14 + 3, 6 + 18 * fl]); g.fillStyle = BB.hot; poly(g, [-13, 6, -15, 6, -14, 6 + 11 * fl]);      // 불
    g.fillStyle = BB.dark; poly(g, [-17, -10, -13.5, -16, -10, -10, -10, 7, -17, 7]); g.fillStyle = BB.armor; poly(g, [-16, -9, -13.5, -14, -11, -9, -11, 6, -16, 6]);      // 제트팩과 위의 로켓 머리
    g.fillStyle = BB.dark; poly(g, [-10, -8, 6, -8, 8, 6, 4, 18, -6, 18, -10, 6]); g.fillStyle = BB.armor; poly(g, [-9, -7, 5, -7, 7, 5, 3, 16, -5, 16, -9, 5]);      // 몸
    g.fillStyle = BB.dark; poly(g, [-7, -9, -8, -18, -3, -23, 5, -22, 8, -16, 7, -9]); g.fillStyle = BB.armor; poly(g, [-6, -10, -7, -17, -3, -21, 4, -20, 7, -15, 6, -10]);      // 투구
    g.fillStyle = BB.visor; poly(g, [-2, -17, 7, -17, 7, -15, 3, -15, 3, -10, 1, -10, 1, -15, -2, -15]); g.fillStyle = BB.red; g.fillRect(-5, -19, 6, 1.6); g.fillStyle = BB.dark; g.fillRect(-5, -30, 1.4, 9);      // T 자 눈가리개와 투구 옆의 거리재개
    g.fillStyle = BB.dark; poly(g, [5, -2, 16, 0, 16, 3, 5, 2]);      // 블래스터
  });
  g.globalAlpha = 1;
} });
// 손목 로켓 (각성의 마지막): 연기 줄을 끌고 줄 끝까지 날아가 터진다
X.kind('boba_rocket', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = out(u01(f / 0.4)), ex = x + cos(p.a) * p.len * q, ey = y - 10 + sin(p.a) * p.len * q, a = fade(f, 0.6), i;
  g.globalAlpha = a * 0.6; g.fillStyle = '#c8c4bc'; g.beginPath(); for (i = 0; i < 8; i++) { var z = i / 8 * q, sx = x + cos(p.a) * p.len * z, sy = y - 10 + sin(p.a) * p.len * z - i; disc(g, sx, sy, 3 + i * 0.6, 3 + i * 0.6, 1); } g.fill();
  if (q < 1) { g.globalAlpha = a; frame(g, ex, ey, p.a, function () { g.fillStyle = BB.red; poly(g, [-6, -2, 4, -2, 7, 0, 4, 2, -6, 2]); g.fillStyle = BB.flame; poly(g, [-6, -1.6, -11, 0, -6, 1.6]); }); }
  g.globalAlpha = 1;
} });
function boba(sid, big) {
  if (!DS.SKILLS[sid]) return; var B = DS.SKILLS[sid].beats;
  reg(sid, big, 'boba', function (c) {
    c.o = [c.ux, c.uy]; c.dim(B[2] + 0.9).castPose(BB.flame).pose('rise', B[0], 3).sfx('hf_fire');
    c.fx('boba_fly', { x: c.ux, y: c.uy, a: c.ang, s: c.dx < -0.01 ? -1 : 1, len: c.tiles.length * 16, sz: big ? 1.35 : 1.2, dur: B[2] + 0.5 });
  }, function (c, i) {
    var last = i === B.length - 1, L = c.tiles.length, fx0 = c.o[0] + cos(c.ang) * L * (B[i] + 0.1) / (B[2] + 0.5) / 0.85, fy0 = c.o[1] - 1.4 + sin(c.ang) * L * (B[i] + 0.1) / (B[2] + 0.5) / 0.85;
    c.hits(function (x, y, k, u) { if (k < 4) c.fx('beam', { x0: fx0, y0: fy0, x1: x, y1: y - 0.3, w: last ? 2.4 : 1.8, c: BB.shot, c2: BB.hot, dur: 0.14 }); c.burst(x, y - 0.3, [BB.shot, BB.hot, BB.dark], 3, { spd: 50, up: 30, life: 0.35, size: 2 }); }, 6);
    c.sfx('hf_laser').shake(last ? 0.3 : 0.16).stop(last ? 0.05 : 0.02);
    if (last && big) { c.fx('boba_rocket', { x: fx0, y: fy0 + 0.6, a: c.ang, len: max(2, L - (fx0 - c.o[0]) / (cos(c.ang) || 1)) * 16 * 0.5, dur: 0.8 }); c.at(0.32, function () { var ex = c.o[0] + cos(c.ang) * L * 0.85, ey = c.o[1] + sin(c.ang) * L * 0.85; c.boom('boom').shake(0.42).stop(0.08).light(ex, ey, 50, BB.flame, 0.8, 0.4); c.fx('shock', { x: ex, y: ey, r0: 6, r: 50, w: 5, c: BB.flame, dust: BB.dark, dur: 0.5 }); c.burst(ex, ey - 0.5, [BB.flame, BB.hot, BB.red, BB.dark], 18, { spd: 90, up: 70, grav: 140, life: 0.7, size: 3 }); c.fx('crack', { x: ex, y: ey + 0.2, r: 30, n: 8, c: BB.red, dur: 2 }); }); }
    else if (last) c.fx('crack', { x: c.o[0] + cos(c.ang) * L * 0.6, y: c.o[1] + sin(c.ang) * L * 0.6 + 0.2, r: 26, n: 7, c: BB.shot, dur: 1.6 });
  });
}
boba('w_boba', false); boba('w_boba_x', true);

// ───────── 장화 신은 고양이 · 번개 찌르기 / 아홉 번째 목숨: 깃털 모자와 큰 눈 ─────────
var PU = { fur: '#e8962a', dark: '#5a2e0a', hat: '#3a2414', plume: '#f4f0e0', blade: '#e8eef4', eye: '#1a1208', shine: '#ffffff' };
// 깃털 꽂힌 큰 모자: 쓴 이 위에서 한 번 휘두르듯 벗었다 쓴다
X.kind('puss_hat', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.2)), a = fade(f, 0.7), sw = sin(u01(f / 0.6) * PI) * 0.7, S = p.sz * e;
  frame(g, x + p.s * 6, y - 22, -sw * p.s, function () { g.scale(S * p.s, S);
    g.globalAlpha = a; g.fillStyle = PU.hat; disc(g, 0, 4, 22, 6); g.fill(); poly(g, [-11, 4, -9, -10, 0, -14, 9, -10, 11, 4]);      // 챙과 꼭대기
    g.fillStyle = PU.dark; g.fillRect(-11, 0, 22, 3);
    g.fillStyle = PU.plume; g.beginPath(); g.moveTo(4, -8); g.quadraticCurveTo(26, -30, 38, -12); g.quadraticCurveTo(26, -20, 6, -4); g.closePath(); g.fill();      // 깃털
  });
  g.globalAlpha = 1;
} });
// 가는 칼의 찌르기 여럿이 달린 줄을 따라 번쩍인다
X.kind('puss_thrust', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var n = p.lean ? 5 : 9, i, a = fade(f, 0.5);
  g.fillStyle = PU.blade;
  for (i = 0; i < n; i++) { var z = u01((f - i * 0.03) / 0.12) * (1 - u01((f - i * 0.03 - 0.14) / 0.12)), dd = (i + 1) / (n + 1) * p.len, cx = x + cos(p.a) * dd, cy = y - 8 + sin(p.a) * dd + (hs(i, 3) - 0.5) * 14; if (z <= 0) continue;
    g.globalAlpha = a * z; frame(g, cx, cy, p.a + (hs(i, 5) - 0.5) * 0.5, function () { U.lens(g, -16 * z, 16, 1.8); g.fill(); }); }
  g.globalAlpha = 1;
} });
// 아홉 번째 목숨 (각성): 반짝이는 큰 두 눈이 먼저 뜬다
X.kind('puss_eyes', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(u01(f / 0.25)), a = fade(f, 0.55), s; x += p.s * 18; y += 14;
  g.globalAlpha = a * 0.85; g.fillStyle = PU.fur; disc(g, x, y - 44, 40 * e, 24 * e); g.fill();
  g.globalAlpha = a;
  for (s = -1; s <= 1; s += 2) { var ex = x + s * 17 * e, ey = y - 44; g.fillStyle = PU.dark; disc(g, ex, ey, 13 * e, 14 * e); g.fill(); g.fillStyle = PU.eye; disc(g, ex, ey + 1, 11.4 * e, 12.4 * e); g.fill(); g.fillStyle = PU.shine; disc(g, ex - 4 * e, ey - 4 * e, 4.4 * e, 4.4 * e); g.fill(); disc(g, ex + 4 * e, ey + 5 * e, 2 * e, 2 * e); g.fill(); }      // 눈동자 가득한 두 눈과 빛
  g.globalAlpha = 1;
} });
function puss(sid, big) {
  if (!DS.SKILLS[sid]) return;
  reg(sid, big, 'puss', function (c) {
    c.o = [c.ux, c.uy]; c.dim(1.4).castPose(PU.fur).sfx('swoosh');
    c.fx('puss_hat', { x: c.ux, y: c.uy, s: c.dx < -0.01 ? -1 : 1, sz: big ? 1.7 : 1.5, dur: 0.9 });
    if (big) c.fx('puss_eyes', { x: c.ux, y: c.uy, s: c.dx < -0.01 ? -1 : 1, dur: 0.8 });
  }, function (c) {
    var L = c.tiles.length * 16, x = c.o[0], y = c.o[1];
    c.boom('sword').shake(big ? 0.36 : 0.26).stop(big ? 0.07 : 0.05);
    c.fx('puss_thrust', { x: x, y: y, a: c.ang, len: L, lean: c.lite, dur: 0.6 });
    c.fx('uf_scar', { x: x + cos(c.ang) * 0.6, y: y + 0.3 + sin(c.ang) * 0.6, a: c.ang, len: L, w: 2, c: PU.fur, c2: PU.blade, grow: 0.15, dur: 1.4 });
    c.hits(function (hx, hy, k, u) { c.at(0.05 + k * 0.04, function () { c.fx('uf_slit', { x: hx, y: hy, tid: u && u.id, lx: hx, ly: hy, jx: 0, jy: -4, a: c.ang + 0.3, len: 26, w: 2, core: PU.dark, c: PU.blade, dur: 0.25 }); c.sfx('pike_thrust'); }); }, 6);
  });
}
puss('w_puss', false); puss('w_puss_x', true);
})();
