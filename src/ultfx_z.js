// 명품 필살기 (z): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   웬즈데이 · 타마요 · 하이터 · 리커버리 걸 · 이에이리 쇼코 · 맨티스 · 덴데 · 이설화 · 민병구 · 팅커벨. 회복은 사람마다 다른 장면으로, 아군과 회복 숫자를 덮지 않게 옅게 · 0.8초 안에 비킨다
//   예고 낙하(fall) · 특별 효과(wx) · 회복만 하는 기술은 엔진 값을 그대로 두고 그림만, 한 방짜리는 U.combo 로 박자를 나눈다 (skdmg 로 전과 같게 잰다).
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, TAU = PI * 2, max = Math.max, hs = X.hs, W = '#ffffff', u01 = U.u01, out = U.out, frame = U.frame, follow = U.follow, env = X.env;
function pg(g, P) { g.beginPath(); for (var i = 0; i < P.length; i++) g.lineTo(P[i][0], P[i][1]); g.closePath(); }
function petal(g, L, w) { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(w, -L * 0.5, 0, -L); g.quadraticCurveTo(-w, -L * 0.5, 0, 0); }
// 매끈한 닫힌 곡선: 점들 사이를 굽은 선으로 잇는다 (네모난 꺾임을 피한다)
function cv(g, P) { var n = P.length, i, a, b; g.beginPath(); a = P[n - 1]; b = P[0]; g.moveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); for (i = 0; i < n; i++) { a = P[i]; b = P[(i + 1) % n]; g.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } g.closePath(); }
// 세 단계 명암: 어두운 바탕 · 가운데 · 밝은 속을 크기를 줄여 겹친다
function tone3(g, a, C, fn) { g.globalAlpha = a; g.fillStyle = C[0]; fn(1.12); g.fill(); g.fillStyle = C[1]; fn(1); g.fill(); g.fillStyle = C[2]; fn(0.6); g.fill(); }
// 앞쪽(적 쪽) 방향: 제 둘레 기술은 c.dx 가 얼굴 방향일 뿐이라, 아군이 모인 쪽을 뒤로 본다
function fw(c) { var n = 0, sx = 0, me = c.u && c.u.side; (c.ids || []).forEach(function (id) { var q = c.pos(id), u = c.V && c.V.sim && c.V.sim.byId ? c.V.sim.byId[id] : null; if (q && (!u || u.side === me) && id !== (c.u && c.u.id)) { sx += q[0] - c.ux; n++; } }); return n && abs(sx) > 0.2 ? (sx < 0 ? 1 : -1) : (c.dx < -0.01 ? -1 : 1); }
function abs(v) { return v < 0 ? -v : v; }
function dot(g, x, y, r, c, a) { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
function oval(g, x, y, rx, ry, c, a) { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.fill(); }
function dist(ax, ay, bx, by) { return Math.sqrt((bx - ax) * (bx - ax) + (by - ay) * (by - ay)); }
// 곧은 빛줄기: 옅은 번짐 · 밝은 테 · 흰 심지의 세 겹 (앞이 +x)
function beam(g, x0, L, w, rim, glow, a) {
  g.globalAlpha = a * 0.32; g.fillStyle = glow; g.beginPath(); g.moveTo(x0, -w * 1.9); g.lineTo(x0 + L, -w * 2.4); g.lineTo(x0 + L, w * 2.4); g.lineTo(x0, w * 1.9); g.fill();
  g.globalAlpha = a; g.fillStyle = rim; g.beginPath(); g.moveTo(x0, -w); g.lineTo(x0 + L, -w * 1.2); g.quadraticCurveTo(x0 + L + w * 1.6, 0, x0 + L, w * 1.2); g.lineTo(x0, w); g.fill();
  g.fillStyle = W; g.fillRect(x0, -w * 0.38, L, w * 0.76);
}
// 마법진: 두 겹 고리와 돌아가는 눈금 (sq 는 납작한 정도)
function ring(g, r, col, a, rot, n, sq) {
  g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = 1.4; g.beginPath(); g.ellipse(0, 0, r, r * sq, 0, 0, TAU); g.stroke();
  g.lineWidth = 0.8; g.beginPath(); g.ellipse(0, 0, r * 0.72, r * 0.72 * sq, 0, 0, TAU); g.stroke();
  g.fillStyle = col; for (var i = 0; i < n; i++) { var t = rot + i * TAU / n; g.fillRect(cos(t) * r * 0.86 - 1, sin(t) * r * 0.86 * sq - 1, 2, 2); }
}
// 불꽃 한 혀 (아래가 뿌리) · 둘레에 납작한 고리로 늘어놓기
function tongue(g, h, w, col, a, sw) { g.globalAlpha = a; g.fillStyle = col; g.beginPath(); g.moveTo(-w, 0); g.quadraticCurveTo(-w * 0.9, -h * 0.55, sw, -h); g.quadraticCurveTo(w * 0.9, -h * 0.55, w, 0); g.closePath(); g.fill(); }
function ringOf(x, y, r, n, fn) { for (var i = 0; i < n; i++) { var t = i * TAU / n; fn(x + cos(t) * r, y + sin(t) * r * 0.45, i); } }
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }
function sp(c, x, y, cols, n, s) { c.spray(x, y - 0.3, cols, n, c.a0, 0.6, { spd: s || 90, up: 12, life: 0.32, size: 2 }); }
// 한 필살기를 단다: o = { col, pose, snd, combo, cast(c, B, L), mark, chain, beat(c, i, last, T, B, L) }. 준비 · 어둠 · 빛은 여기서 같이
function ult(sid, big, who, o) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (o.combo) U.combo(sid, o.combo);
  var B = S.beats || [S.fall ? S.fall.delay : 0.45], L = B.length - 1;
  X.reg(sid, { tier: big ? 5 : 4, guest: who, own: 1, mark: o.mark, chain: o.chain,
    cast: function (c) {
      if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c);
      c.s = c.dx < -0.01 ? -1 : 1; c.a0 = c.ang;
      c.dim(B[L] + 0.7).castPose(o.col).pose(o.pose || 'back', B[0], big ? 5 : 3).sfx(o.snd || 'chant').light(c.ux, c.uy - 1, big ? 38 : 28, o.col, 0.55, B[0]);
      if (o.cast) o.cast(c, B, L);
    },
    beat: function (c, i, last) { o.beat(c, i, last, tgt(c), B, L); } });
}

// ───────── 웬즈데이 아담스 · 손의 장난 / 네버모어 ─────────
//   보통: 손목에서 잘린 커다란 하얀 손 하나가 옆모습으로 손가락을 다리 삼아 적들 앞을 달려 지나가며 하나씩 잡아채고, 둘째 박자에 초록 독 방울이 흩뿌려진다. 각성: 옆으로 나는 큰 까마귀 하나가 날개를 두 번 치며 적들 위로 화면을 가로지른다
var WD = { hand: ['#8a8478', '#e8e2d6', '#fffaf0'], cut: '#7a1a2a', poison: '#6ad84a', poisonD: '#1a4a1a', crow: ['#06050a', '#1c1824', '#4a4058'], eye: '#c8a8ff' };
function hand(g, run, a) {      // 옆모습의 잘린 손: 손등 · 손가락 넷의 다리 · 엄지 · 손목의 잘린 면 (앞이 +x)
  g.globalAlpha = a; g.lineCap = 'round';
  for (var i = 0; i < 4; i++) { var bx = 4 + i * 4, ph = run + i * 1.6, kx = bx + 6 + sin(ph) * 4, ky = 12 - abs(cos(ph)) * 4; g.strokeStyle = WD.hand[0]; g.lineWidth = 4.6; g.beginPath(); g.moveTo(bx, 0); g.quadraticCurveTo(bx + 4, 6 - abs(sin(ph)) * 4, kx, ky); g.stroke(); g.strokeStyle = WD.hand[1]; g.lineWidth = 3; g.stroke(); }
  g.lineCap = 'butt'; tone3(g, a, WD.hand, function (k) { cv(g, [[-14, -2], [-10, -10 * k], [6, -12 * k], [20, -8 * k], [24, -1], [18, 3], [-12, 3]]); });
  g.fillStyle = WD.hand[1]; cv(g, [[-4, -6], [2, -12], [6, -10], [2, -4]]); g.fill(); g.fillStyle = WD.cut; cv(g, [[-16, -8], [-13, -10], [-12, 3], [-15, 2]]); g.fill();
  g.strokeStyle = WD.hand[0]; g.lineWidth = 0.8; g.beginPath(); for (i = 0; i < 3; i++) { g.moveTo(6 + i * 4, -9); g.lineTo(8 + i * 4, -4); } g.stroke();
}
X.kind('wd_hand', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 쓰는 이에게서 적들 앞을 가로질러 달리는 손 하나
  var q = u01(f / 0.85), a = f < 0.85 ? 1 : (1 - f) / 0.15, bx = x + p.s * (-10 + q * p.len), by = y + 6 - abs(sin(q * PI * 5)) * 4, run = V.calmN ? 0 : f * 50;
  frame(g, bx, by, 0, function () { g.scale(p.s * 1.7, 1.7); hand(g, run, a); }); g.globalAlpha = 1;
} });
function crow(g, fl, a) {      // 옆으로 나는 까마귀 (앞이 +x): 둥근 머리 · 굵은 부리 · 몸 · 부채꼴 꼬리 · 깃 다섯의 펼친 날개 (fl: 1 위 · -1 아래)
  g.globalAlpha = a; g.fillStyle = WD.crow[0]; pg(g, [[-14, 0], [-26, -5], [-28, 0], [-26, 5]]); g.fill();
  for (var i = 0; i < 5; i++) { var t = -0.35 + i * 0.17; g.beginPath(); g.moveTo(-13, 0); g.lineTo(-13 - cos(t) * 15, sin(t) * 15); g.lineTo(-13 - cos(t + 0.15) * 15, sin(t + 0.15) * 15); g.fill(); }
  tone3(g, a, WD.crow, function (k) { cv(g, [[14, -3], [8, -6 * k], [-4, -5 * k], [-15, -1], [-4, 4 * k], [8, 3 * k]]); }); g.globalAlpha = a; g.fillStyle = WD.crow[0]; g.beginPath(); g.arc(13, -4, 5, 0, TAU); g.fill();
  pg(g, [[17, -6], [27, -3], [17, -1.4]]); g.fill(); dot(g, 14.6, -5, 1.1, WD.eye, a);
  g.fillStyle = WD.crow[1]; g.strokeStyle = WD.crow[2]; g.lineWidth = 0.8;
  for (i = 0; i < 5; i++) { var wx = 6 - i * 5, wy = -30 * fl - abs(fl) * (2 - abs(i - 1)) * 1.5 + i * 2 * fl; pg(g, [[8 - i * 3, -2], [wx + 3, wy], [wx - 3, wy + fl * 3], [3 - i * 3, -1]]); g.fill(); g.stroke(); }
  g.fillStyle = WD.crow[1]; cv(g, [[10, -3], [6, -10 * fl - 3], [-8, -12 * fl - 3], [-6, -2]]); g.fill();
}
X.kind('wd_raven', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 날개를 두 번 치며 화면을 가로지르는 까마귀 하나
  var q = u01(f / 0.92), a = f < 0.9 ? 1 : (1 - f) / 0.1, fl = V.calmN ? 0.7 : cos(q * 4 * PI), bx = x - p.s * 80 + p.s * 190 * q, by = y - 4 - sin(q * PI) * 8 + fl * 3;
  frame(g, bx, by, -p.s * 0.08 * fl, function () { g.scale(p.s * 1.5, 1.5); crow(g, fl, a); }); g.globalAlpha = 1;
} });
function wednesday(sid, big) {
  ult(sid, big, 'wednesday', { col: WD.poison, pose: 'back', snd: 'dark',
    beat: function (c, i, last) {
      var s = c.dx < -0.01 ? -1 : 1;
      if (!last) { c.fx('wd_hand', { x: c.ux, y: c.uy, s: s, len: (abs(c.cx - c.ux) + 3) * 16, dur: 0.75 }); c.sfx('step'); if (big) { c.at(0.75, function () { c.fx('wd_raven', { x: c.cx, y: c.cy, s: s, dur: 1.3 }); c.sfx('wind'); }); c.wash(WD.crow[1], 0.08, 1.4); } return; }
      c.hits(function (x, y) { c.burst(x, y - 0.6, [WD.poison, WD.poisonD, '#d8ffc8'], 7, { spd: 34, up: 34, grav: 120, life: 0.7, size: 2.4 }); }, 8); c.sfx(big ? 'curse' : 'poison').shake(0.18).light(c.cx, c.cy, 56, WD.poison, 0.55, 0.5);
    } });
}
wednesday('w_wednesday', false); wednesday('w_wednesday_x', true);

// ───────── 타마요 · 꽃향기 처방 / 오래 지은 약 ─────────
//   보통: 아군 뒤쪽 위로 화면을 채우는 큰 붉은 동백이 천천히 피어 돌고, 그 둘레로 분홍 향 연기가 굽이쳐 아군 사이를 휘감는다. 끝에 꽃잎 몇 장이 아군 위로 흩날린다. 각성: 동백이 두 송이가 되고 연기가 더 짙다
var TM = { cam: ['#5a0a18', '#c81a3a', '#ff8aa8'], core: ['#c88a1a', '#ffd84a', '#fff6c0'], smoke: ['#f4a8c8', '#ffd8e8'] };
function camellia(g, R, a, rot) {      // 다섯 잎 두 겹의 큰 동백과 노란 꽃술
  for (var j = 0; j < 2; j++) for (var i = 0; i < 5; i++) frame(g, 0, 0, rot + (i + j * 0.5) * TAU / 5, function () { tone3(g, a, TM.cam, function (k) { g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(R * 0.55 * k, -R * 0.2, R * 0.5 * k, -R * (j ? 0.72 : 1) * k, 0, -R * (j ? 0.75 : 1.02) * k); g.bezierCurveTo(-R * 0.5 * k, -R * (j ? 0.72 : 1) * k, -R * 0.55 * k, -R * 0.2, 0, 0); }); });
  tone3(g, a, TM.core, function (k) { g.beginPath(); g.arc(0, 0, R * 0.2 * k, 0, TAU); }); g.globalAlpha = a; g.fillStyle = TM.core[2]; for (var n = 0; n < 8; n++) { var t = n * TAU / 8; g.fillRect(cos(t) * R * 0.15 - 1, sin(t) * R * 0.15 - 1, 2, 2); }
}
X.kind('tm_bloom', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 아군 뒤쪽 위로 피어 천천히 도는 큰 동백 (옅게)
  var op = out(u01(f / 0.25)), a = (f < 0.8 ? 1 : (1 - f) / 0.2) * 0.5, rot = V.calmN ? 0 : f * 0.8;
  frame(g, x - p.s * 2, y - 28, 0, function () { g.scale(op, op); camellia(g, 34, a, rot); if (p.m) { g.translate(p.s * 46, 18); camellia(g, 20, a * 0.9, -rot); } }); g.globalAlpha = 1;
} });
X.kind('tm_smoke', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 쓰는 이에게서 아군 사이를 휘감아 도는 향 연기 (옅게)
  var q = out(u01(f / 0.5)), a = (f < 0.7 ? 1 : (1 - f) / 0.3) * 0.5, k = V.calmN ? 0 : f * 6, i, j; g.lineCap = 'round';
  for (i = 0; i < (p.m ? 4 : 3); i++) { g.globalAlpha = a; g.strokeStyle = TM.smoke[i % 2]; g.lineWidth = 6 - i; g.beginPath();
    for (j = 0; j <= 24 * q; j++) { var u = j / 24, th = u * 4.4 + i * 2.1 + k, r = 10 + u * 46; g.lineTo(x - p.s * 8 + cos(th) * r, y - 8 - u * 26 + sin(th) * r * 0.36); } g.stroke(); }
  g.lineCap = 'butt'; g.globalAlpha = 1;
} });
X.kind('tm_petal', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 아군 위로 흩날려 내려앉는 꽃잎 (작고 옅게)
  var t = follow(V, p), q = out(f), a = (f < 0.7 ? 1 : (1 - f) / 0.3) * 0.75, sw = V.calmN ? 0 : sin(f * 9 + p.c4) * 6;
  frame(g, t[0] + sw, t[1] - 40 + q * 22, f * 4 + p.c4, function () { g.globalAlpha = a; g.fillStyle = TM.cam[2]; petal(g, 8, 3.4); g.fill(); }); g.globalAlpha = 1;
} });
function tamayo(sid, big) {
  ult(sid, big, 'tamayo', { col: TM.cam[2], pose: 'rise', snd: 'heal',
    cast: function (c) { c.dim(1.8); },
    beat: function (c) {
      var s = fw(c); c.fx('tm_bloom', { x: c.ux, y: c.uy, s: s, m: big ? 1 : 0, dur: 1.9 }); c.fx('tm_smoke', { x: c.ux, y: c.uy, s: s, m: big ? 1 : 0, dur: 1.7 }); c.sfx('heal').light(c.ux, c.uy - 2, 60, TM.cam[2], 0.45, 1.4);
      c.at(0.9, function () { (c.ids || []).slice(0, c.lite ? 4 : 8).forEach(function (id, j) { var q = c.pos(id); if (q) c.fx('tm_petal', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], c4: j, dur: 0.9 }); }); });
    } });
}
tamayo('w_tamayo', false); tamayo('w_tamayo_x', true);

// ───────── 하이터 · 여신의 축복 / 착한 척의 끝 ─────────
//   보통: 술잔을 내려놓고 손을 모으면, 아군 뒤쪽 위로 두 팔을 활짝 벌린 여신의 큰 빛 실루엣이 서서 햇살을 뿌리고, 금빛 깃털이 아군 위로 몇 장 내려앉는다. 각성: 여신의 등 뒤로 날개가 펼쳐지고 빛이 더 밝다
var HT = { cup: ['#5a3a1a', '#c89a4a', '#ffe8a0'], wine: '#8a1a3a', god: ['#e8c060', '#fff0b8', '#ffffff'], feather: ['#c8a040', '#ffe8a0', '#ffffff'] };
X.kind('ht_cup', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 내려놓은 술잔
  var a = f < 0.85 ? 1 : (1 - f) / 0.15, bx = x + p.s * 10;
  tone3(g, a, HT.cup, function (s) { g.beginPath(); g.moveTo(bx - 4 * s, y - 10); g.quadraticCurveTo(bx, y - 2 - 2 * s, bx + 4 * s, y - 10); g.closePath(); }); g.fillStyle = HT.cup[1]; g.fillRect(bx - 0.6, y - 5, 1.2, 4); g.fillRect(bx - 3, y - 1, 6, 1.4);
  g.fillStyle = HT.wine; g.beginPath(); g.ellipse(bx, y - 9.6, 3.4, 0.9, 0, 0, TAU); g.fill(); g.globalAlpha = 1;
} });
X.kind('ht_goddess', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 두 팔을 벌린 여신의 큰 빛 실루엣과 뒤로 퍼지는 햇살 (각성은 날개)
  var up = out(u01(f / 0.3)), a = (f < 0.75 ? 1 : (1 - f) / 0.25) * 0.7, rot = V.calmN ? 0 : f * 0.4, i;
  frame(g, x + p.s * 4, y + 32, 0, function () { g.scale(up * 1.1, up * 1.05);
    g.globalAlpha = a * 0.35; g.fillStyle = HT.god[1]; g.beginPath(); for (i = 0; i < 12; i++) { var t = rot + i * TAU / 12; g.moveTo(0, -46); g.lineTo(cos(t - 0.08) * 70, -46 + sin(t - 0.08) * 70); g.lineTo(cos(t + 0.08) * 70, -46 + sin(t + 0.08) * 70); } g.fill();
    if (p.m) for (var s = -1; s <= 1; s += 2) tone3(g, a * 0.8, HT.god, function (k) { cv(g, [[s * 4, -40], [s * 22 * k, -62 * k], [s * 46 * k, -66 * k], [s * 42 * k, -50], [s * 30 * k, -42], [s * 12, -36]]); });
    tone3(g, a, HT.god, function (k) { cv(g, [[0, -58 * k], [5 * k, -54 * k], [4 * k, -46 * k], [18 * k, -44], [34 * k, -54 * k], [36 * k, -50 * k], [20 * k, -38], [8 * k, -36], [12 * k, 0], [-12 * k, 0], [-8 * k, -36], [-20 * k, -38], [-36 * k, -50 * k], [-34 * k, -54 * k], [-18 * k, -44], [-4 * k, -46 * k], [-5 * k, -54 * k]]); });
    g.globalAlpha = a; g.strokeStyle = HT.god[2]; g.lineWidth = 1.4; g.beginPath(); g.ellipse(0, -62, 8, 2.4, 0, 0, TAU); g.stroke(); });
  g.globalAlpha = 1;
} });
X.kind('ht_feather', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 아군 위로 흔들리며 내려앉는 깃털 (작고 옅게)
  var t = follow(V, p), q = out(f), a = (f < 0.7 ? 1 : (1 - f) / 0.3) * 0.8, sw = V.calmN ? 0 : sin(f * 10 + p.c4) * 6;
  frame(g, t[0] + sw, t[1] - 44 + q * 20, sw * 0.08 - 0.5, function () { tone3(g, a, HT.feather, function (s) { petal(g, 12 * s, 3 * s); }); }); g.globalAlpha = 1;
} });
function heiter(sid, big) {
  ult(sid, big, 'heiter', { col: HT.god[1], pose: 'sink', snd: 'holy',
    cast: function (c) { c.dim(1.9); },
    beat: function (c) {
      var s = fw(c); c.fx('ht_cup', { x: c.ux, y: c.uy, s: s, dur: 1.9 }); c.fx('ht_goddess', { x: c.ux, y: c.uy, s: s, m: big ? 1 : 0, dur: 1.9 }); c.sfx('holy').light(c.ux, c.uy - 2, 70, HT.god[1], 0.6, 1.5); if (big) c.flash(HT.god[2], 0.06);
      c.at(0.6, function () { c.sfx('heal'); (c.ids || []).slice(0, c.lite ? 4 : 8).forEach(function (id, j) { var q = c.pos(id); if (q) c.fx('ht_feather', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], c4: j, dur: 1 }); }); });
    } });
}
heiter('w_heiter', false); heiter('w_heiter_x', true);

// ───────── 리커버리 걸 · 할머니 뽀뽀 / 보건실은 열려 있다 ─────────
//   보통: 주사기 모양의 커다란 지팡이를 아군 뒤쪽 위로 높이 들어 꾹 누르면, 하늘에서 알록달록한 사탕이 아군 위로 쏟아진다. 가장 다친 아군에게는 분홍 하트가 하나 크게 뜬다. 각성: 사탕이 더 많이, 두 번 쏟아진다
var RG = { tube: ['#8aa8c8', '#e0f0ff', '#ffffff'], liq: '#ff6aa8', cap: '#c8c8d8', heart: ['#a8144a', '#ff4a8a', '#ffb8d4'], candy: ['#ff8ac8', '#7ad8ff', '#ffd06a', '#9aff9a', '#c8a8ff'] };
X.kind('rg_syringe', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 높이 든 주사기 지팡이: 통 · 눈금 · 분홍 약 · 누르는 손잡이 · 바늘
  var up = out(u01(f / 0.25)), push = out(u01((f - 0.2) / 0.2)), a = f < 0.82 ? 1 : (1 - f) / 0.18;
  frame(g, x - p.s * 2, y - 20 - up * 16, p.s * -0.5, function () { g.scale(1.3, 1.3);
    g.globalAlpha = a; g.fillStyle = RG.cap; g.fillRect(-1, 18, 2, 14); g.strokeStyle = RG.cap; g.lineWidth = 1.2; g.beginPath(); g.moveTo(0, 32); g.lineTo(0, 40); g.stroke();
    tone3(g, a, RG.tube, function (k) { cv(g, [[-7 * k, -20], [7 * k, -20], [7 * k, 18], [-7 * k, 18]]); }); g.globalAlpha = a; g.fillStyle = RG.liq; g.fillRect(-5, -10 + push * 12, 10, 26 - push * 12);
    g.strokeStyle = '#5a6a8a'; g.lineWidth = 0.8; g.beginPath(); for (var i = 0; i < 5; i++) { g.moveTo(-7, -14 + i * 7); g.lineTo(-3, -14 + i * 7); } g.stroke();
    g.fillStyle = RG.cap; g.fillRect(-1.6, -32 + push * 12, 3.2, 22); g.fillRect(-9, -34 + push * 12, 18, 3.4); g.fillRect(-11, -22, 22, 3); });
  g.globalAlpha = 1;
} });
function candy(g, c, a) { g.globalAlpha = a; g.fillStyle = c; cv(g, [[-10, -3.4], [-5, 0], [-10, 3.4]]); g.fill(); cv(g, [[10, -3.4], [5, 0], [10, 3.4]]); g.fill(); g.beginPath(); g.arc(0, 0, 4.6, 0, TAU); g.fill(); dot(g, -1.5, -1.5, 1.4, '#ffffff', a); }
X.kind('rg_rain', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 아군 위로 쏟아지는 사탕 비
  var n = p.lean ? 10 : (p.m ? 22 : 16), i, el = f * p.dur;
  for (i = 0; i < n; i++) { var t0 = hs(i, 3) * 0.6 + (p.m && i % 2 ? 0.5 : 0), q = u01((el - t0) / 0.6); if (q <= 0 || q >= 1) continue;
    var bx = x + p.s * 14 + (hs(i, 5) - 0.5) * 100, by = y - 80 + q * 82 + (q > 0.85 ? -sin((q - 0.85) / 0.15 * PI) * 6 : 0);
    frame(g, bx, by, q * 8 + i, function () { candy(g, RG.candy[i % 5], q < 0.85 ? 0.9 : (1 - q) / 0.15 * 0.9); }); }
  g.globalAlpha = 1;
} });
X.kind('rg_heart', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 가장 다친 아군 위에 크게 뜨는 하트
  var t = follow(V, p), pop = f < 0.15 ? out(f / 0.15) * 1.25 : 1.25 - u01((f - 0.15) / 0.15) * 0.25, a = (f < 0.7 ? 1 : (1 - f) / 0.3) * 0.85;
  frame(g, t[0], t[1] - 34 - f * 8, 0, function () { g.scale(pop * 2, pop * 2); tone3(g, a, RG.heart, function (k) { g.beginPath(); g.moveTo(0, 4 * k); g.bezierCurveTo(-7 * k, -1 * k, -5 * k, -8 * k, 0, -4 * k); g.bezierCurveTo(5 * k, -8 * k, 7 * k, -1 * k, 0, 4 * k); }); }); g.globalAlpha = 1;
} });
function recoverygirl(sid, big) {
  ult(sid, big, 'recoverygirl', { col: RG.liq, pose: 'hop', snd: 'heal',
    cast: function (c) { c.dim(1.8); },
    beat: function (c) {
      var s = fw(c), ids = (c.ids || []).slice(0, 8), lo = null, lv = 2; c.fx('rg_syringe', { x: c.ux, y: c.uy, s: s, dur: 1.8 }); c.sfx('heal');
      c.at(0.35, function () { c.fx('rg_rain', { x: c.ux, y: c.uy, s: s, m: big ? 1 : 0, lean: c.lite, dur: 1.45 }); c.sfx('coin'); });
      ids.forEach(function (id) { var u = c.V && c.V.sim && c.V.sim.byId ? c.V.sim.byId[id] : null, r = u ? u.hp / u.mhp : 1; if (lo == null || r < lv) { lo = id; lv = r; } });
      if (lo != null) { var q = c.pos(lo); if (q) c.at(0.4, function () { c.fx('rg_heart', { x: q[0], y: q[1], tid: lo, lx: q[0], ly: q[1], dur: 1.2 }); }); }
    } });
}
recoverygirl('w_recoverygirl', false); recoverygirl('w_recoverygirl_x', true);

// ───────── 이에이리 쇼코 · 반전술식 / 밤샘 진료 ─────────
//   보통: 아군 뒤쪽 위에 커다란 검붉은 상처 자국 하나가 벌어져 떠오르고, 바늘이 실을 끌며 한 땀씩 꿰매 닫은 뒤 푸른 빛으로 바래 사라진다. 아군에게는 옅은 푸른 빛만 스친다. 각성: 머리 위에 초승달이 뜨고 땀이 더 촘촘하다
var SK2 = { wound: ['#2a0a14', '#7a1a2a', '#c84a5a'], thread: '#ffffff', needle: '#d8e0ea', glow: '#8ad8ff', moon: ['#8a8a6a', '#e8e4b8', '#fffbe0'] };
X.kind('sk_wound', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 크게 벌어진 상처 → 바늘과 실이 한 땀씩 꿰맨다 → 빛으로 바랜다
  var el = f * p.dur, op = out(u01(el / 0.25)), sew = u01((el - 0.35) / 0.9), fade = u01((el - 1.35) / 0.5), n = p.m ? 9 : 6, L = 34, gap = 13 * op * (1 - sew * 0.85), i;
  frame(g, x + p.s * 8, y - 22, -0.3, function () { g.scale(1.3, 1.3);
    if (p.m) frame(g, 0, -34, 0.35, function () { tone3(g, (1 - fade) * 0.9, SK2.moon, function (k) { g.beginPath(); g.arc(0, 0, 9 * k, -1.2, 1.9); g.arc(3 * k, -1 * k, 8 * k, 1.7, -1.0, true); g.closePath(); }); });
    tone3(g, (1 - fade) * 0.95, SK2.wound, function (k) { g.beginPath(); g.moveTo(-L * op, 0); g.quadraticCurveTo(0, -gap * 1.4 * k, L * op, 0); g.quadraticCurveTo(0, gap * 1.4 * k, -L * op, 0); });
    var m = Math.floor(sew * n + 0.001); g.globalAlpha = 1 - fade; g.strokeStyle = SK2.thread; g.lineWidth = 2.2; g.beginPath();
    for (i = 0; i < m; i++) { var sx = -L * 0.8 + i * L * 1.6 / (n - 1); g.moveTo(sx - 3, -6); g.lineTo(sx + 3, 6); } g.stroke();
    if (sew > 0 && sew < 1) { var nx = -L * 0.8 + sew * L * 1.6, ny = sin(sew * n * PI) * 6; g.strokeStyle = SK2.thread; g.lineWidth = 0.8; g.beginPath(); g.moveTo(nx, ny); g.quadraticCurveTo(nx + 10, ny - 16, nx + 20, ny - 8); g.stroke();
      frame(g, nx, ny, -0.8, function () { g.fillStyle = SK2.needle; pg(g, [[0, -1.4], [16, 0], [0, 1.4]]); g.fill(); }); }
    if (fade) { g.globalAlpha = (1 - fade) * 0.6 + 0.2 * (1 - fade); g.fillStyle = SK2.glow; cv(g, [[-L, 0], [0, -6], [L, 0], [0, 6]]); g.fill(); } });
  g.globalAlpha = 1;
} });
X.kind('sk_touch', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 아군에게 스치는 옅은 푸른 빛
  var t = follow(V, p), a = sin(u01(f) * PI) * 0.45; g.globalAlpha = a; g.strokeStyle = SK2.glow; g.lineWidth = 1.6; g.beginPath(); g.ellipse(t[0], t[1] - 8, 10, 14, 0, 0, TAU); g.stroke(); g.globalAlpha = 1;
} });
function shoko(sid, big) {
  ult(sid, big, 'shoko', { col: SK2.glow, pose: 'sink', snd: 'heal',
    cast: function (c) { c.dim(2); },
    beat: function (c) {
      var s = fw(c); c.fx('sk_wound', { x: c.ux, y: c.uy, s: s, m: big ? 1 : 0, dur: 1.9 }); c.sfx('heal');
      for (var i = 0; i < 4; i++) c.at(0.4 + i * 0.22, function () { c.sfx('tap'); });
      c.at(1.3, function () { c.sfx('heal').light(c.ux, c.uy - 2, 60, SK2.glow, 0.5, 0.6); (c.ids || []).slice(0, c.lite ? 4 : 8).forEach(function (id) { var q = c.pos(id); if (q) c.fx('sk_touch', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], dur: 0.6 }); }); });
    } });
}
shoko('w_shoko', false); shoko('w_shoko_x', true);

// ───────── 맨티스 · 잠들어 / 다 같이 꾹 ─────────
//   보통: 쓰는 이의 머리 위로 커다란 두 더듬이가 솟아 끝이 빛나고, 연둣빛 물결이 화면 전체로 번져 나간다. 적 위에는 큰 잠의 나선이 돌고, 아군 위에는 잎이 살며시 내려앉는다. 각성: 물결이 두 번, 나선이 더 크다
var MT = { ant: ['#1a2a1a', '#3a5a3a', '#6a8a6a'], tip: ['#5aa84a', '#b8ff8a', '#f4ffe0'], wave: '#c8ff9a', sleep: ['#6a5ab0', '#b8a8ff', '#f0ecff'], leaf: ['#3a8a3a', '#8ad86a', '#e0ffc8'] };
X.kind('mt_ant', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 머리 위로 솟은 커다란 두 더듬이와 빛나는 끝
  var up = out(u01(f / 0.3)), a = f < 0.82 ? 1 : (1 - f) / 0.18, sw = V.calmN ? 0 : sin(f * 10) * 3, s;
  for (s = -1; s <= 1; s += 2) { var ex = x + s * (18 + sw) * up, ey = y - 16 - 30 * up; g.lineCap = 'round';
    for (var w = 0; w < 2; w++) { g.globalAlpha = a; g.strokeStyle = w ? MT.ant[2] : MT.ant[0]; g.lineWidth = w ? 1.4 : 3.6; g.beginPath(); g.moveTo(x + s * 2, y - 20); g.bezierCurveTo(x + s * 2, y - 34 * up, x + s * 14 * up, y - 40 * up, ex, ey); g.stroke(); }
    dot(g, ex, ey, 14, MT.tip[1], a * 0.25); tone3(g, a, MT.tip, function (k) { g.beginPath(); g.arc(ex, ey, 5 * k, 0, TAU); }); }
  g.lineCap = 'butt'; g.globalAlpha = 1;
} });
X.kind('mt_wave', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 화면 전체로 번져 나가는 연둣빛 물결
  var i; g.strokeStyle = MT.wave;
  for (i = 0; i < 4; i++) { var q = u01(f * 1.3 - i * 0.12), r = 220 * out(q); if (q <= 0 || q >= 1) continue; g.globalAlpha = (1 - q) * 0.55; g.lineWidth = 3 - i * 0.5; g.beginPath(); g.ellipse(x, y, r, r * 0.42, 0, 0, TAU); g.stroke(); }
  g.globalAlpha = 1;
} });
X.kind('mt_zz', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 맞은 적 위에 크게 도는 잠의 나선
  var t = follow(V, p), up = out(u01(f / 0.25)), a = f < 0.75 ? 1 : (1 - f) / 0.25, k = V.calmN ? 0 : f * 5, j, w;
  for (w = 0; w < 3; w++) { g.globalAlpha = a * [0.35, 1, 1][w]; g.strokeStyle = MT.sleep[w]; g.lineWidth = [5, 2.6, 1][w]; g.beginPath();
    for (j = 0; j <= 28; j++) { var u = j / 28, th = u * 4 * PI + k, r = (1 + u * 12) * p.sz * up; g.lineTo(t[0] + cos(th) * r, t[1] - 30 - u * 6 + sin(th) * r * 0.55); } g.stroke(); }
  g.globalAlpha = 1;
} });
X.kind('mt_leaf', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 아군에게 살며시 내려앉는 잎 (옅게)
  var t = follow(V, p), q = out(f), a = (f < 0.7 ? 1 : (1 - f) / 0.3) * 0.8, sw = V.calmN ? 0 : sin(f * 9 + p.c4) * 6;
  frame(g, t[0] + sw, t[1] - 40 + q * 22, sw * 0.1 + 0.6, function () { g.scale(1.3, 1.3); tone3(g, a, MT.leaf, function (k) { petal(g, 10 * k, 4 * k); }); }); g.globalAlpha = 1;
} });
function mantis(sid, big) {
  ult(sid, big, 'mantis', { col: MT.wave, pose: 'rise', snd: 'holy',
    cast: function (c) { c.dim(1.9); },
    beat: function (c) {
      var me = c.u && c.u.side; c.fx('mt_ant', { x: c.ux, y: c.uy, dur: 1.9 }); c.fx('mt_wave', { x: c.ux, y: c.uy + 0.2, dur: 1.6 }); if (big) c.at(0.45, function () { c.fx('mt_wave', { x: c.ux, y: c.uy + 0.2, dur: 1.4 }); }); c.sfx('heal').wash(MT.wave, 0.06, 1.4);
      (c.ids || []).slice(0, 10).forEach(function (id, j) { var q = c.pos(id), u = c.V && c.V.sim && c.V.sim.byId ? c.V.sim.byId[id] : null; if (!q) return;
        if (u && u.side !== me) c.at(0.2, function () { c.fx('mt_zz', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], sz: big ? 1.6 : 1.25, dur: 1.6 }); }); else c.at(0.5, function () { c.fx('mt_leaf', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], c4: j, dur: 1 }); }); });
    } });
}
mantis('w_mantis', false); mantis('w_mantis_x', true);

// ───────── 덴데 · 두 손의 빛 / 신전의 빛 ─────────
//   보통: 아군 뒤쪽 위로 하얀 신전의 기둥 넷과 세모 지붕이 솟고, 기둥 사이로 따뜻한 빛줄기가 비스듬히 쏟아져 아군 위로 옅게 내린다. 덴데의 두 손 사이에도 빛 덩이가 핀다. 각성: 기둥이 여섯, 빛이 더 밝다
var DE = { hand: ['#2a6a2a', '#5ab84a', '#a8f08a'], warm: ['#e89a2a', '#ffd06a', '#fff6d0'], stone: ['#9a9488', '#dcd6c8', '#fbf8ee'] };
X.kind('de_temple', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 기둥 넷(여섯)과 세모 지붕, 그 사이로 비스듬히 쏟아지는 빛
  var up = out(u01(f / 0.35)), a = (f < 0.78 ? 1 : (1 - f) / 0.22) * 0.78, n = p.m ? 6 : 4, W = p.m ? 92 : 72, H = 48 * up, bx = x + p.s * 10, by = y - 6, i;
  g.globalAlpha = a * 0.3 * up; g.fillStyle = DE.warm[2]; g.beginPath(); for (i = 0; i < n - 1; i++) { var c0 = bx - W / 2 + (i + 0.5) * W / n + W / n * 0.25, c1 = c0 + W / n * 0.5; g.moveTo(c0, by - H); g.lineTo(c1, by - H); g.lineTo(c1 + 14, by + 12); g.lineTo(c0 + 14, by + 12); } g.fill();
  for (i = 0; i < n; i++) { var cx = bx - W / 2 + (i + 0.5) * W / n; tone3(g, a, DE.stone, function (k) { g.beginPath(); g.rect(cx - 4.5 * k, by - H, 9 * k, H); }); g.globalAlpha = a; g.fillStyle = DE.stone[1]; g.fillRect(cx - 6, by - H - 3, 12, 3); g.fillRect(cx - 6, by - 2, 12, 3); }
  tone3(g, a, DE.stone, function (k) { g.beginPath(); g.moveTo(bx - W / 2 - 6, by - H - 3); g.lineTo(bx, by - H - 3 - 18 * k * up); g.lineTo(bx + W / 2 + 6, by - H - 3); g.closePath(); });
  g.globalAlpha = 1;
} });
X.kind('de_hands', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 내민 두 손바닥과 그 사이의 빛 덩이
  var up = out(f * 4), a = f < 0.75 ? 1 : (1 - f) / 0.25, cx = x + p.s * 12, cy = y - 12, R = 6 * up * p.sz;
  for (var s = -1; s <= 1; s += 2) frame(g, cx, cy + s * 6, 0, function () { g.scale(p.s, s); tone3(g, a, DE.hand, function (k) { cv(g, [[-6 * k, 0], [-2 * k, -4 * k], [5 * k, -5 * k], [7 * k, -2 * k], [3 * k, 1 * k]]); }); });
  dot(g, cx + p.s * 4, cy, R * 2, DE.warm[1], a * 0.3); tone3(g, a, DE.warm, function (k) { g.beginPath(); g.arc(cx + p.s * 4, cy, R * k, 0, TAU); }); g.globalAlpha = 1;
} });
X.kind('de_glow', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 아군 위로 옅게 내려앉는 빛
  var t = follow(V, p), a = sin(u01(f) * PI) * 0.5; g.globalAlpha = a; g.fillStyle = DE.warm[2]; g.beginPath(); g.moveTo(t[0] - 4, t[1] - 40); g.lineTo(t[0] + 4, t[1] - 40); g.lineTo(t[0] + 11, t[1] + 4); g.lineTo(t[0] - 7, t[1] + 4); g.fill(); g.globalAlpha = 1;
} });
function dende(sid, big) {
  ult(sid, big, 'dende', { col: DE.warm[1], pose: 'sink', snd: 'heal',
    cast: function (c) { c.dim(1.9); },
    beat: function (c) {
      var s = fw(c); c.fx('de_temple', { x: c.ux, y: c.uy, s: s, m: big ? 1 : 0, dur: 1.9 }); c.fx('de_hands', { x: c.ux, y: c.uy, s: s, sz: big ? 1.5 : 1.1, dur: 1.4 }); c.sfx('holy').light(c.ux, c.uy - 2, 70, DE.warm[1], 0.55, 1.5);
      c.at(0.45, function () { c.sfx('heal'); (c.ids || []).slice(0, c.lite ? 4 : 8).forEach(function (id) { var q = c.pos(id); if (q) c.fx('de_glow', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], dur: 1 }); }); });
    } });
}
dende('w_dende', false); dende('w_dende_x', true);

// ───────── 이설화 · 해독제 한 병 / 독을 아는 의사 ─────────
//   보통: 아군 뒤쪽 위로 커다란 약병이 떠올라 마개가 퐁 빠지고, 아군 몸에서 보랏빛 독 나비들이 날아올라 약병의 초록 김 속으로 들어가 사라진다. 초록 방울 몇이 아군 위로 떨어진다. 각성: 나비가 더 많고 약병이 더 크다
var SH2 = { glass: ['#5a7a8a', '#c8e8f0', '#ffffff'], cork: '#a87a4a', med: ['#1a8a4a', '#5ae88a', '#d8ffe0'], fly: ['#4a1a6a', '#a85ae8', '#e8c8ff'] };
X.kind('sh_bottle', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 떠오른 큰 약병 · 퐁 빠지는 마개 · 병 입의 초록 김
  var up = out(u01(f / 0.3)), pop = u01((f - 0.2) / 0.15), a = f < 0.82 ? 1 : (1 - f) / 0.18, k = V.calmN ? 0 : f * 6;
  frame(g, x + p.s * 4, y - 30 - up * 6, p.s * 0.15, function () { g.scale(up * p.sz, up * p.sz);
    tone3(g, a, SH2.glass, function (s) { cv(g, [[-12 * s, 14], [12 * s, 14], [14 * s, 2], [6 * s, -6], [5 * s, -16], [-5 * s, -16], [-6 * s, -6], [-14 * s, 2]]); });
    g.globalAlpha = a; g.fillStyle = SH2.med[1]; cv(g, [[-11, 12], [11, 12], [13, 4], [-13, 4]]); g.fill(); g.fillStyle = SH2.med[2]; g.fillRect(-8, 5, 4, 5);
    frame(g, 0, -18 - pop * 24, pop * 6, function () { g.fillStyle = SH2.cork; cv(g, [[-4, -4], [4, -4], [3.4, 4], [-3.4, 4]]); g.fill(); });
    if (pop) for (var i = 0; i < 3; i++) { g.globalAlpha = a * 0.5; g.fillStyle = SH2.med[1]; g.beginPath(); g.arc(sin(k + i * 2) * 5, -20 - i * 8 - pop * 4, 5 + i * 2, 0, TAU); g.fill(); } });
  g.globalAlpha = 1;
} });
function fly(g, fl, a) { for (var s = -1; s <= 1; s += 2) { tone3(g, a, SH2.fly, function (k) { cv(g, [[0, -1], [s * 9 * k * fl, -9 * k], [s * 12 * k * fl, -2], [s * 7 * k * fl, 2], [s * 9 * k * fl, 8 * k], [0, 2]]); }); } g.globalAlpha = a; g.fillStyle = SH2.fly[0]; g.fillRect(-0.8, -4, 1.6, 8); }
X.kind('sh_fly', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 아군 몸에서 날아올라 약병의 김 속으로 들어가는 독 나비
  var t = follow(V, p), q = out(u01(f / 0.8)), a = f < 0.75 ? 1 : (1 - f) / 0.25, ex = p.ox, ey = p.oy, mx = (t[0] + ex) / 2 + 20, my = Math.min(t[1], ey) - 30, bx = (1 - q) * (1 - q) * t[0] + 2 * q * (1 - q) * mx + q * q * ex, by = (1 - q) * (1 - q) * (t[1] - 10) + 2 * q * (1 - q) * my + q * q * ey, fl = V.calmN ? 0.7 : 0.4 + abs(sin(f * 30 + p.c4)) * 0.6;
  frame(g, bx, by, 0, function () { g.scale(1.3 * (1 - q * 0.6), 1.3 * (1 - q * 0.6)); fly(g, fl, a * (1 - q * 0.5)); }); g.globalAlpha = 1;
} });
function seolhwa(sid, big) {
  ult(sid, big, 'seolhwa', { col: SH2.med[1], pose: 'rise', snd: 'heal',
    cast: function (c) { c.dim(1.9); },
    beat: function (c) {
      var s = fw(c), ox = c.ux * 16 + 8 + s * 4, oy = c.uy * 16 + 4 - 60; c.fx('sh_bottle', { x: c.ux, y: c.uy, s: s, sz: big ? 1.6 : 1.3, dur: 1.9 }); c.sfx('flip');
      c.at(0.35, function () { c.sfx('heal'); (c.ids || []).slice(0, c.lite ? 4 : 8).forEach(function (id, j) { var q = c.pos(id); if (!q) return; for (var m = 0; m < (big ? 2 : 1); m++) (function (m) { c.at(m * 0.25 + j * 0.05, function () { c.fx('sh_fly', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], ox: ox, oy: oy, c4: j + m * 3, dur: 1.2 }); }); })(m); }); });
    } });
}
seolhwa('w_seolhwa', false); seolhwa('w_seolhwa_x', true);

// ───────── 민병구 · 치유의 빛 / 공격대는 내가 지킨다 ─────────
//   보통: 아군 앞, 적 쪽에 커다란 십자 모양의 초록 빛 방벽이 땅에서 솟아 서고, 그 안에서 빛이 물결치며 아군 쪽으로 옅게 번진다. 각성: 방벽 안에 육각 무늬가 떠오르고 더 크다
var BG = { wall: ['#1a8a3a', '#5ae87a', '#e8ffe8'], hex: '#c8ffd8' };
X.kind('bg_wall', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 땅에서 솟아 서는 큰 십자 빛 방벽 (안이 비친다)
  var up = out(u01(f / 0.3)), a = (f < 0.8 ? 1 : (1 - f) / 0.2) * 0.75, S = p.sz, k = V.calmN ? 0 : f * 4, i;
  frame(g, x + p.s * 22, y - 2, 0, function () { g.scale(S, S * up);
    var P = [[-6, 0], [6, 0], [6, -24], [20, -24], [20, -36], [6, -36], [6, -52], [-6, -52], [-6, -36], [-20, -36], [-20, -24], [-6, -24]];
    g.globalAlpha = a * 0.35; g.fillStyle = BG.wall[1]; pg(g, P); g.fill(); g.globalAlpha = a; g.strokeStyle = BG.wall[0]; g.lineWidth = 4; pg(g, P); g.stroke(); g.strokeStyle = BG.wall[2]; g.lineWidth = 1.6; g.stroke();
    g.globalAlpha = a * 0.6; g.strokeStyle = BG.wall[2]; g.lineWidth = 1; g.beginPath(); for (i = 0; i < 3; i++) { var yy = -6 - ((k * 20 + i * 16) % 46); g.moveTo(-5, yy); g.lineTo(5, yy); } g.stroke();
    if (p.m) { g.globalAlpha = a * 0.5; g.strokeStyle = BG.hex; g.lineWidth = 0.8; g.beginPath(); for (i = 0; i < 4; i++) { var hx = [0, -13, 13, 0][i], hy = [-30, -30, -30, -10][i]; for (var j = 0; j <= 6; j++) g.lineTo(hx + cos(j * PI / 3) * 4.5, hy + sin(j * PI / 3) * 4.5); g.moveTo(hx + 10, hy); } g.stroke(); } });
  g.globalAlpha = 1;
} });
X.kind('bg_touch', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 아군에게 번지는 옅은 초록 빛
  var t = follow(V, p), a = sin(u01(f) * PI) * 0.45; g.globalAlpha = a; g.strokeStyle = BG.wall[1]; g.lineWidth = 2; g.beginPath(); g.ellipse(t[0], t[1] + 2, 11, 4, 0, 0, TAU); g.stroke(); g.globalAlpha = 1;
} });
function byunggu(sid, big) {
  ult(sid, big, 'byunggu', { col: BG.wall[1], pose: 'rise', snd: 'heal',
    cast: function (c) { c.dim(1.9); },
    beat: function (c) {
      var s = fw(c); c.fx('bg_wall', { x: c.ux, y: c.uy, s: s, sz: big ? 1.45 : 1.2, m: big ? 1 : 0, dur: 1.9 }); c.sfx('shieldUp').light(c.ux + s * 1.4, c.uy - 2, 70, BG.wall[1], 0.6, 1.4);
      c.at(0.4, function () { c.sfx('heal'); (c.ids || []).slice(0, c.lite ? 4 : 9).forEach(function (id) { var q = c.pos(id); if (q) c.fx('bg_touch', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], dur: 0.9 }); }); });
    } });
}
byunggu('w_byunggu', false); byunggu('w_byunggu_x', true);

// ───────── 팅커벨 · 요정 가루 / 믿으면 난다 ─────────
//   보통: 빛나는 요정이 화면을 크게 가로지르며 별 모양의 금빛 길을 남기고, 그 길 아래의 적들이 반짝이며 맞는다. 마지막에 그 너머로 큰 시계탑의 그림자가 떠오른다. 각성: 별 길이 두 줄이고 시계탑의 문자판이 빛난다
var TK = { glow: '#fff0a0', star: ['#c8901a', '#ffd04a', '#fff6c0'], wing: '#c8f0ff', body: '#7ad86a', tower: '#141a2a', face: '#ffe8a0' };
function star(g, r) { g.beginPath(); for (var i = 0; i < 10; i++) { var t = -PI / 2 + i * PI / 5, rr = i % 2 ? r * 0.45 : r; g.lineTo(cos(t) * rr, sin(t) * rr); } g.closePath(); }
X.kind('tk_fly', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 화면을 가로지르는 요정과 뒤에 남는 별 모양 길
  var q = u01(f / 0.6), a = f < 0.85 ? 1 : (1 - f) / 0.15, W = 190, fl = V.calmN ? 0.6 : sin(f * 90), i, L;
  function at(u, o) { return [x - p.s * 40 + p.s * W * u, y - 14 - sin(u * PI) * 20 + o * 12]; }
  for (L = 0; L < (p.m ? 2 : 1); L++) for (i = 0; i < 14; i++) { var u = i / 13; if (u > q) break; var b = at(u, L), ag = u01((q - u) * 4); frame(g, b[0], b[1], i + f * 2, function () { tone3(g, a * (1 - ag * 0.4), TK.star, function (k) { star(g, (4 + (i % 3)) * k); }); }); }
  if (q < 1) { var h = at(q, 0); dot(g, h[0], h[1], 16, TK.glow, a * 0.35); frame(g, h[0], h[1], 0, function () { g.scale(p.s * 2, 2); g.globalAlpha = a; g.fillStyle = TK.wing; cv(g, [[0, -1], [-5, -8 - fl * 2], [-9, -3], [-1, 1]]); g.fill(); cv(g, [[0, -1], [5, -8 - fl * 2], [9, -3], [1, 1]]); g.fill();
    g.fillStyle = TK.body; cv(g, [[-1.5, -2], [1.5, -2], [1.2, 4.5], [-1.2, 4.5]]); g.fill(); dot(g, 0, -3.6, 1.7, '#ffe0c0', a); dot(g, 0, -4.8, 1.4, TK.glow, a); }); }
  g.globalAlpha = 1;
} });
X.kind('tk_tower', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 그 너머로 떠오르는 큰 시계탑의 그림자
  var up = out(u01(f / 0.4)), a = (f < 0.75 ? 1 : (1 - f) / 0.25) * 0.6, bx = x + p.s * 44, by = y + 6, H = 66 * up;
  g.globalAlpha = a; g.fillStyle = TK.tower; pg(g, [[bx - 10, by], [bx - 10, by - H * 0.7], [bx - 12, by - H * 0.72], [bx - 12, by - H * 0.84], [bx - 6, by - H * 0.9], [bx, by - H], [bx + 6, by - H * 0.9], [bx + 12, by - H * 0.84], [bx + 12, by - H * 0.72], [bx + 10, by - H * 0.7], [bx + 10, by]]); g.fill();
  var cy = by - H * 0.78; dot(g, bx, cy, 7 * up, p.m ? TK.face : '#3a4260', a * (p.m ? 1.4 : 1)); g.strokeStyle = TK.tower; g.lineWidth = 1.2; g.beginPath(); g.moveTo(bx, cy); g.lineTo(bx, cy - 5 * up); g.moveTo(bx, cy); g.lineTo(bx + 3.6 * up, cy + 1.6); g.stroke(); g.globalAlpha = 1;
} });
function tinker(sid, big) {
  ult(sid, big, 'tinker', { col: TK.glow, pose: 'rise', snd: 'star',
    combo: { beats: [0.35, 0.6, 0.85], w: [1, 1, 1.3], k: big ? 1.22 : 1.26 },
    cast: function (c, B, L) { var s = c.dx < -0.01 ? -1 : 1; c.fx('tk_fly', { x: c.ux, y: c.uy, s: s, m: big ? 1 : 0, dur: 1.4 }); c.at(0.7, function () { c.fx('tk_tower', { x: c.ux, y: c.uy, s: s, m: big ? 1 : 0, dur: 1.2 }); }); c.dim(1.9); },
    beat: function (c, i, last) {
      c.hits(function (x, y) { c.burst(x, y - 0.4, TK.star, last ? 7 : 4, { spd: 40, up: 30, grav: 40, life: 0.6, size: 1.8 }); }, 8); c.sfx(last ? 'starFall' : 'star').shake(last ? 0.2 : 0.08);
    } });
}
tinker('w_tinker', false); tinker('w_tinker_x', true);
})();
