// 명품 필살기 (w): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   나이트 킹 · 다스 몰 · 세일러 새턴 · 자타나 · 스네이프 · 맥고나걸 · 벨라트릭스 · 레이븐 · 갈라드리엘 · 드라큘라. 사람마다 한 장면을 따로 그린다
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

// ───────── 나이트 킹 · 일어나는 망자 / 긴 밤 ─────────
//   보통: 얼음 창을 한 바퀴 휘둘러 벤 뒤, 화면을 덮는 눈보라 벽이 밀려오고 그 안에 푸른 눈빛 수십 쌍이 켜진다. 앞줄 셋만 뼈와 해진 옷의 망자로 일어난다. 각성: 끝에 얼음 왕관을 쓴 큰 얼굴 그림자가 눈보라 위로 떠오른다
var NK = { ice: '#bfe8ff', pale: '#f0fbff', shaft: '#3a4a5a', bone: '#c8ccd4', boneD: '#6a707a', rag: '#2a3038', ragL: '#4a5260', eye: '#7ae4ff', snow: ['#1a2438', '#4a5a78', '#b8c8e0'], night: '#0a1428' };
X.kind('nk_spear', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 둘레를 한 바퀴 휘두르는 얼음 창과 그 자국
  var q = out(u01(f * 1.6)), a0 = p.a0 - PI * 0.6, an = a0 + q * TAU, a = f < 0.7 ? 1 : (1 - f) / 0.3, R = p.r;
  g.globalAlpha = a * 0.55; g.strokeStyle = NK.ice; g.lineWidth = 5; g.beginPath(); g.ellipse(x, y - 6, R, R * 0.45, 0, max(a0, an - 2.4), an); g.stroke();
  g.globalAlpha = a * 0.9; g.strokeStyle = NK.pale; g.lineWidth = 1.5; g.stroke();
  frame(g, x, y - 8, 0, function () { var ex = cos(an) * R, ey = sin(an) * R * 0.45; g.globalAlpha = a; g.strokeStyle = NK.shaft; g.lineWidth = 2.2; g.beginPath(); g.moveTo(-ex * 0.3, -ey * 0.3); g.lineTo(ex, ey); g.stroke();
    frame(g, ex, ey, Math.atan2(ey, ex) + PI / 2, function () { g.fillStyle = NK.ice; cv(g, [[0, -10], [3, -2], [0, 3], [-3, -2]]); g.fill(); }); });
  g.globalAlpha = 1;
} });
X.kind('nk_storm', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 화면을 덮으며 밀려오는 눈보라 벽 · 그 안에 켜지는 푸른 눈빛
  var el = f * p.dur, q = out(u01(el / 0.5)), a = (1 - u01((el - p.dur + 0.4) / 0.4)) * 0.8, k = V.calmN ? 0 : el * 30, ox = x + p.s * (120 - q * 120), n = p.lean ? 14 : 26, i, j;
  for (j = 0; j < 3; j++) { g.globalAlpha = a * [0.42, 0.32, 0.22][j]; g.fillStyle = NK.snow[j]; g.beginPath();
    for (i = 0; i < n; i++) { var bx = ox + (hs(i, 2) - 0.5) * 230 - p.s * ((k + i * 13) % 50), by = y - 26 + (hs(i, 4) - 0.5) * 86, rx = (34 + hs(i, 6) * 30) * (1 - j * 0.25), ry = rx * 0.22; g.moveTo(bx + rx, by - j * 2); g.ellipse(bx, by - j * 2, rx, ry, 0, 0, TAU); } g.fill(); }
  g.globalAlpha = a * 0.7; g.strokeStyle = NK.pale; g.lineWidth = 1; g.beginPath();
  for (i = 0; i < n; i++) { var sx = ox + (hs(i, 15) - 0.5) * 230 - p.s * ((k * 3 + i * 17) % 80), sy = y - 60 + hs(i, 17) * 90; g.moveTo(sx, sy); g.lineTo(sx + p.s * 14, sy + 2); } g.stroke();
  var ea = u01((el - 0.4) / 0.4) * a / 0.8, m = p.lean ? 12 : 28; if (ea > 0) { g.globalAlpha = ea * 0.16; g.fillStyle = NK.eye; g.beginPath();
    for (i = 0; i < m; i++) { var exx = x + (hs(i, 9) - 0.5) * 170, eyy = y - 10 - hs(i, 11) * 56; g.moveTo(exx + 5, eyy); g.arc(exx, eyy, 5, 0, TAU); } g.fill(); g.globalAlpha = ea; g.beginPath();
    for (i = 0; i < m; i++) { exx = x + (hs(i, 9) - 0.5) * 170; eyy = y - 10 - hs(i, 11) * 56; var on = (V.calmN ? 1 : (sin(el * 3 + i) > -0.85 ? 1 : 0)); if (!on || hs(i, 13) * 0.4 > u01((el - 0.4) / 0.4)) continue; g.moveTo(exx - 0.8, eyy); g.arc(exx - 2.4, eyy, 1.6, 0, TAU); g.moveTo(exx + 4, eyy); g.arc(exx + 2.4, eyy, 1.6, 0, TAU); } g.fill(); }
  g.globalAlpha = 1;
} });
function wight(g, a, sw) {      // 앞줄의 망자: 해진 옷자락 · 해골 · 갈비 · 앙상한 두 팔 · 푸른 눈
  g.globalAlpha = a; g.fillStyle = NK.rag; cv(g, [[-7, -22], [7, -22], [10, -8], [11, 2], [6, -2], [3, 3], [-1, -1], [-5, 3], [-9, -1], [-10, -8]]); g.fill();
  g.fillStyle = NK.ragL; cv(g, [[-5, -21], [3, -21], [5, -8], [1, -4], [-4, -6]]); g.fill();
  g.strokeStyle = NK.boneD; g.lineWidth = 2.4; g.lineCap = 'round'; g.beginPath(); g.moveTo(-6, -20); g.quadraticCurveTo(-13, -26 - sw * 3, -12, -34 - sw * 2); g.moveTo(6, -20); g.quadraticCurveTo(13, -27 + sw * 3, 11, -35 + sw * 2); g.stroke();
  g.strokeStyle = NK.bone; g.lineWidth = 1.2; g.stroke(); g.beginPath(); for (var i = 0; i < 3; i++) { g.moveTo(-3.5, -18 + i * 2.6); g.quadraticCurveTo(0, -16.5 + i * 2.6, 3.5, -18 + i * 2.6); } g.stroke(); g.lineCap = 'butt';
  g.fillStyle = NK.boneD; cv(g, [[-5, -30], [5, -30], [5, -24], [2, -21], [-2, -21], [-5, -24]]); g.fill(); g.fillStyle = NK.bone; cv(g, [[-4, -30], [4, -30], [4, -25], [1.5, -22], [-1.5, -22], [-4, -25]]); g.fill();
  dot(g, -1.8, -26.5, 1.4, NK.eye, a); dot(g, 1.8, -26.5, 1.4, NK.eye, a);
}
X.kind('nk_dead', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 앞줄 셋이 땅에서 일어난다 (땅 밑은 가린다)
  var el = f * p.dur, a = 1 - u01((el - p.dur + 0.35) / 0.35), i;
  for (i = 0; i < 3; i++) { var up = out(u01((el - 0.08 * i) / 0.4)), wx = x + p.s * (22 - (i - 1) * 6), wy = y + (i - 1) * 12, sw = V.calmN ? 0 : sin(el * 7 + i);
    if (up <= 0) continue; oval(g, wx, wy + 1, 10, 3.5, NK.night, 0.5 * a);
    g.save(); g.beginPath(); g.rect(wx - 22, wy - 56, 44, 56); g.clip(); frame(g, wx, wy + (1 - up) * 44, 0, function () { g.scale(p.s * 1.35, 1.35); wight(g, a, sw); }); g.restore(); }
  g.globalAlpha = 1;
} });
X.kind('nk_face', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 얼음 왕관을 쓴 큰 얼굴 그림자
  var up = out(f * 2.5), a = (f < 0.6 ? 1 : (1 - f) / 0.4) * 0.8;
  frame(g, x, y - 8 - up * 12, 0, function () { g.scale(up * 1.4, up * 1.4); g.globalAlpha = a; g.fillStyle = NK.night; cv(g, [[-14, -20], [14, -20], [16, -4], [11, 12], [4, 18], [-4, 18], [-11, 12], [-16, -4]]); g.fill(); g.strokeStyle = NK.ice; g.lineWidth = 1; g.stroke();
    g.fillStyle = NK.ice; g.globalAlpha = a * 0.9; cv(g, [[-15, -18], [-12, -34], [-8, -22], [-4, -38], [0, -24], [4, -38], [8, -22], [12, -34], [15, -18], [0, -15]]); g.fill();
    g.globalAlpha = a; g.fillStyle = NK.eye; cv(g, [[-9, -4], [-3, -6], [-3, -2], [-8, -1]]); g.fill(); cv(g, [[9, -4], [3, -6], [3, -2], [8, -1]]); g.fill(); dot(g, 0, -4, 16, NK.eye, a * 0.12); });
  g.globalAlpha = 1;
} });
function nightking(sid, big) {
  ult(sid, big, 'nightking', { col: NK.ice, pose: 'rise', snd: 'freeze',
    combo: { beats: big ? [0.3, 0.9] : [0.3, 0.8], w: big ? [1, 1.4] : [1, 1.2], k: big ? 1.05 : 1.07 },
    cast: function (c, B, L) {
      var s = c.dx < -0.01 ? -1 : 1; c.fx('nk_spear', { x: c.ux, y: c.uy, r: 24, a0: c.ang, dur: 0.5 }); c.sfx('swoosh');
      c.at(0.15, function () { c.sfx('wind'); c.fx('nk_storm', { x: c.ux + s * 2, y: c.uy, s: s, lean: c.lite, dur: B[L] + (big ? 1.1 : 0.8) }); }); c.wash(NK.night, 0.1, B[L] + 1);
    },
    beat: function (c, i, last) {
      c.hits(function (x, y) { c.burst(x, y - 0.3, [NK.pale, NK.ice, NK.bone], last ? 5 : 3, { spd: 50, up: 26, life: 0.45 }); }, 8);
      if (!last) { c.sfx('iceBreak').shake(0.16); return; }
      var s = c.dx < -0.01 ? -1 : 1; c.fx('nk_dead', { x: c.ux, y: c.uy + 0.2, s: s, dur: 1.2 }); c.sfx('curse').shake(big ? 0.34 : 0.24).light(c.ux, c.uy, 60, NK.eye, 0.6, 0.6);
      if (big) c.at(0.25, function () { c.fx('nk_face', { x: c.ux + s * 3, y: c.uy, dur: 1 }); });
    } });
}
nightking('w_nightking', false); nightking('w_nightking_x', true);

// ───────── 다스 몰 · 양날 광선검 / 꺼지지 않는 분노 ─────────
//   보통: 붉은 칼날이 양끝에 달린 광선검을 바람개비처럼 돌리며 줄을 따라 달려 나가고, 지나간 자리에 붉은 원 자국이 남는다. 각성: 더 크고 빠르게 돌며 줄 위에 붉은 회오리가 여럿 선다
var ML = { red: '#ff2a2a', core: '#fff0f0', hilt: '#1a1a1e', glow: '#ff6a5a' };
function saber(g, s) { g.fillStyle = ML.hilt; g.fillRect(-6 * s, -1.4 * s, 12 * s, 2.8 * s); for (var d = -1; d <= 1; d += 2) { g.globalAlpha = 0.45; g.fillStyle = ML.red; g.fillRect(d > 0 ? 6 * s : -24 * s, -2.6 * s, 18 * s, 5.2 * s); g.globalAlpha = 1; g.fillStyle = ML.core; g.fillRect(d > 0 ? 6 * s : -23 * s, -0.8 * s, 17 * s, 1.6 * s); } }
X.kind('ml_spin', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 돌며 달려 나가는 양날 광선검과 지나간 붉은 원
  var q = out(u01(f * 1.8)), d = q * p.len, a = f < 0.8 ? 1 : (1 - f) / 0.2, rot = f * p.dur * (V.calmN ? 6 : 24), i;
  frame(g, x, y - 8, p.a, function () { g.strokeStyle = ML.red; g.lineWidth = 2;
    for (i = 0; i < 5; i++) { var t = i / 4 * q; g.globalAlpha = a * 0.5 * (1 - (q - t)); g.beginPath(); g.ellipse(t * p.len, 0, 16 * p.sz, 7 * p.sz, 0, 0, TAU); g.stroke(); }
    frame(g, d, 0, 0, function () { g.scale(1, 0.55); g.rotate(rot); g.globalAlpha = a; saber(g, p.sz); }); });
  g.globalAlpha = 1;
} });
X.kind('ml_twist', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 줄 위에 서는 붉은 회오리
  var h = sin(u01(f * 1.2) * PI) * 34, k = V.calmN ? 0 : time * 14, i;
  g.strokeStyle = ML.red; g.lineWidth = 1.8;
  for (i = 0; i < 5; i++) { var r = 6 + i * 3, yy = y - 4 - i * h / 5; g.globalAlpha = 0.85 * (1 - i * 0.12); g.beginPath(); g.ellipse(x, yy, r, r * 0.35, 0, k + i, k + i + 4.4); g.stroke(); }
  g.globalAlpha = 1;
} });
function maul(sid, big) {
  ult(sid, big, 'maul', { col: ML.red, pose: 'back', snd: 'swoosh',
    beat: function (c) {
      var len = c.tiles.length * 16; c.fx('ml_spin', { x: c.ux, y: c.uy, a: c.ang, len: len, sz: big ? 1.9 : 1.5, dur: 0.75 }); c.sfx('slash').lunge().streak(5, c.ang, ML.red, 0.4, 0.3);
      c.hits(function (x, y) { c.burst(x, y - 0.3, [ML.core, ML.red, ML.glow], 4, { spd: 60, up: 20, life: 0.35 }); }, 8);
      if (big) c.tiles.forEach(function (t, j) { if (j % 2) c.at(0.1 + j * 0.05, function () { c.fx('ml_twist', { x: t[0], y: t[1], dur: 0.7 }); }); });
      c.shake(big ? 0.34 : 0.24).stop(0.05).light(c.cx, c.cy, 60, ML.red, 0.7, 0.4);
    } });
}
maul('w_maul', false); maul('w_maul_x', true);

// ───────── 세일러 새턴 · 사일런스 월 / 침묵의 글레이브 ─────────
//   보통: 초승달 날의 낫창을 높이 들었다 땅에 꽂으면, 소리와 색이 사라진 듯 한순간 온 화면이 어두워지고, 땅에서 보랏빛 빛의 돔이 둥글게 부풀었다가 터진다. 각성: 머리 위에 고리 두른 별이 떴다가, 돔이 터질 때 그 고리가 땅으로 퍼진다
var ST = { vio: '#a86ae8', pale: '#f0e4ff', deep: '#3a1a5a', shaft: '#6a5a8a', blade: '#e8ecf6', planet: '#c8a8f0', dome: ['#5a2a9a', '#9a6ae0', '#e8d8ff'] };
X.kind('st_glaive', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 높이 든 낫창 → 앞으로 내리꽂는다
  var el = f * p.dur, dn = out(u01((el - p.tb + 0.12) / 0.12)), a = 1 - u01((el - p.tb - 0.7) / 0.3), an = -PI / 2 + p.s * dn * 2.1;
  frame(g, x + p.s * 4, y - 10, an + PI / 2, function () { g.globalAlpha = a; g.strokeStyle = ST.shaft; g.lineWidth = 2.6; g.beginPath(); g.moveTo(0, 10); g.lineTo(0, -40); g.stroke();
    g.fillStyle = ST.vio; g.beginPath(); g.moveTo(0, -38); g.quadraticCurveTo(17 * p.s, -52, 19 * p.s, -32); g.quadraticCurveTo(11 * p.s, -42, 0, -34); g.fill();
    g.fillStyle = ST.blade; g.beginPath(); g.moveTo(0, -39); g.quadraticCurveTo(15 * p.s, -50, 17 * p.s, -33); g.quadraticCurveTo(10 * p.s, -43, 0, -36); g.fill(); g.fillStyle = ST.vio; cv(g, [[0, -42], [-2.4, -50], [0, -54], [2.4, -50]]); g.fill(); });
  g.globalAlpha = 1;
} });
X.kind('st_hush', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 소리와 색이 빠진 한순간: 온 화면이 어둡다
  g.globalAlpha = (f < 0.2 ? f / 0.2 : f > 0.7 ? (1 - f) / 0.3 : 1) * 0.62; g.fillStyle = '#05030a'; g.fillRect(x - 320, y - 240, 640, 480); g.globalAlpha = 1;
} });
X.kind('st_dome', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 땅에서 둥글게 부풀어 오르는 보랏빛 빛의 돔 → 터진다
  var sw = out(u01(f / 0.45)), br = u01((f - 0.45) / 0.55), R = p.r * sw * (1 + br * 0.5), a = (1 - br) * 0.45, i;
  if (!br || br < 1) { tone3(g, a, ST.dome, function (k) { g.beginPath(); g.ellipse(x, y, R * k, R * 0.85 * k, 0, PI, 0); g.ellipse(x, y, R * k, R * 0.4 * k, 0, 0, PI); });
    g.globalAlpha = a * 1.4; g.strokeStyle = ST.pale; g.lineWidth = 1.6; g.beginPath(); g.ellipse(x, y, R, R * 0.85, 0, PI, 0); g.stroke(); }
  if (br) for (i = 0; i < (p.lean ? 8 : 14); i++) { var t = PI + i * PI / 13, d = R * (1 + br * 0.4); frame(g, x + cos(t) * d, y + sin(t) * d * 0.85 + br * br * 16, t + br * 3, function () { g.globalAlpha = 1 - br; g.fillStyle = i % 2 ? ST.pale : ST.vio; cv(g, [[-4, 0], [0, -3], [5, 0], [0, 2]]); g.fill(); }); }
  g.globalAlpha = 1;
} });
X.kind('st_planet', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 고리 두른 별: 머리 위에 떴다가 → 고리가 땅으로 퍼진다
  var el = f * p.dur, up = out(u01(el / 0.3)), go = u01((el - p.tb) / 0.5), a = 1 - go, cy = y - 32 * up + go * 22;
  if (go < 1) { dot(g, x, cy, 8 * up * (1 - go), ST.planet, a); dot(g, x - 2, cy - 2, 3 * up * (1 - go), ST.pale, a); }
  g.globalAlpha = a; g.strokeStyle = ST.pale; g.lineWidth = 2; g.beginPath(); g.ellipse(x, cy + go * 10, (15 + go * 60) * up, (5 + go * 20) * up, go ? 0 : -0.3, 0, TAU); g.stroke(); g.globalAlpha = 1;
} });
function saturn(sid, big) {
  var P = 0.4;      // 꽂는 때. 그 뒤 0.3초는 어둡고 조용하다
  ult(sid, big, 'saturn', { col: ST.vio, pose: 'rise', snd: 'dark',
    combo: { beats: [0.92], w: [1], k: 1 },
    cast: function (c, B) {
      c.fx('st_glaive', { x: c.ux, y: c.uy, s: c.s, tb: P, dur: B[0] + 0.5 }); if (big) c.fx('st_planet', { x: c.ux, y: c.uy, tb: B[0], dur: B[0] + 0.5 });
      c.at(P, function () { c.fx('st_hush', { x: c.ux, y: c.uy, dur: 0.34 }); c.fx('crack', { x: c.ux, y: c.uy + 0.3, r: 30, c: ST.deep, dur: 1.4 }); c.shake(0.12); });
      c.at(P + 0.3, function () { c.fx('st_dome', { x: c.ux, y: c.uy + 0.2, r: big ? 52 : 42, lean: c.lite, dur: 0.6 }); c.sfx('magic'); });
    },
    beat: function (c) {
      var x = c.ux, y = c.uy; c.boom('quakeHit').shake(big ? 0.4 : 0.3).stop(0.06).flash(ST.pale, 0.07).light(x, y, 70, ST.vio, 0.8, 0.5);
      c.hits(function (hx, hy) { c.burst(hx, hy - 0.3, [ST.pale, ST.vio], 4, { spd: 60, up: 24, life: 0.4 }); }, 8);
    } });
}
saturn('w_saturn', false); saturn('w_saturn_x', true);

// ───────── 자타나 · 라어묶 두모 / 라져라사 두모 ─────────
//   보통: 겨눈 자리 위에 화면의 삼분의 일만 한 실크해트가 거꾸로 떠서 휙 뒤집히고, 그 안에서 카드와 리본이 소용돌이로 쏟아져 적을 휩쓴다. 각성: 소용돌이에 흰 비둘기 떼가 섞여 날아오른다
var ZT = { hat: ['#0a0a10', '#22222c', '#4a4a5a'], band: '#c81c2a', bandL: '#ff5a5a', card: '#fbf8f0', cardE: '#b8b0a0', pip: '#d81c2a', rib: ['#3a6ae8', '#e83a8a', '#f4c83a'], dove: ['#9aa0b4', '#dfe3ee', '#ffffff'] };
X.kind('zt_hat', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 크게 떠서 뒤집히는 실크해트
  var el = f * p.dur, up = out(u01(el / 0.2)), fl = out(u01((el - 0.15) / 0.25)), a = 1 - u01((el - p.dur + 0.3) / 0.3), cy = y - 40 + (V.calmN ? 0 : sin(el * 4) * 2);
  frame(g, x, cy, (1 - fl) * PI, function () { g.scale(1.6 * up, 1.6 * up);
    tone3(g, a, ZT.hat, function (k) { g.beginPath(); g.ellipse(0, 0, 18 * k, 5 * k, 0, 0, TAU); g.moveTo(-10 * k, 0); g.quadraticCurveTo(-11 * k, -12 * k, -10 * k, -22 * k); g.quadraticCurveTo(0, -25 * k, 10 * k, -22 * k); g.quadraticCurveTo(11 * k, -12 * k, 10 * k, 0); });
    g.fillStyle = ZT.band; g.beginPath(); g.moveTo(-10.4, -3); g.quadraticCurveTo(0, -1, 10.4, -3); g.lineTo(10.6, -8); g.quadraticCurveTo(0, -6, -10.6, -8); g.fill(); g.fillStyle = ZT.bandL; g.fillRect(-8, -7, 5, 1.2); });
  g.globalAlpha = 1;
} });
function card(g, a) { g.globalAlpha = a; g.fillStyle = ZT.cardE; cv(g, [[-4.4, -6.4], [4.4, -6.4], [4.4, 6.4], [-4.4, 6.4]]); g.fill(); g.fillStyle = ZT.card; cv(g, [[-3.8, -5.8], [3.8, -5.8], [3.8, 5.8], [-3.8, 5.8]]); g.fill(); g.fillStyle = ZT.pip; cv(g, [[0, -2.6], [2, 0], [0, 2.6], [-2, 0]]); g.fill(); }
function dove(g, fl, a) { g.globalAlpha = a; g.fillStyle = ZT.dove[0]; cv(g, [[1, -1], [-4, -12 * fl], [-13, -11 * fl], [-6, -2]]); g.fill(); g.fillStyle = ZT.dove[2]; cv(g, [[7, -3], [3, -5], [-6, -2], [-12, 1], [-6, 3], [4, 2]]); g.fill(); dot(g, 6, -3.4, 0.9, '#20202a', a); g.fillStyle = ZT.dove[1]; cv(g, [[2, -1], [-2, -13 * fl], [-10, -12 * fl], [-4, 0]]); g.fill(); }
X.kind('zt_swirl', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 뒤집힌 모자에서 쏟아지는 소용돌이: 카드 · 리본 · (각성) 비둘기
  var el = f * p.dur, n = p.lean ? 10 : 18, i;
  for (i = 0; i < n; i++) { var q = u01((el - hs(i, 2) * 0.35) / 0.7); if (q <= 0 || q >= 1) continue;
    var th = q * 7 + i * 2.4, r = 6 + q * (34 + hs(i, 4) * 14), bx = x + cos(th) * r, by = y - 38 + q * 42 + sin(th) * r * 0.4, a = q < 0.85 ? 1 : (1 - q) / 0.15, kind = i % 3, fl = V.calmN ? 0.6 : sin(el * 30 + i);
    if (kind === 0 && p.m) frame(g, bx, by - q * 30, 0, function () { g.scale(cos(th) < 0 ? -1.4 : 1.4, 1.4); dove(g, fl, a); });
    else if (kind === 1) frame(g, bx, by, th * 1.3, function () { g.scale(1.3, 1.3 * abs(cos(th * 2))); card(g, a); });
    else { g.globalAlpha = a; g.strokeStyle = ZT.rib[i % 3]; g.lineWidth = 2.6; g.beginPath(); g.moveTo(bx, by); g.quadraticCurveTo(bx - cos(th) * 10, by - 8, bx - cos(th - 0.6) * 16, by - sin(th) * 6 + 4); g.stroke(); } }
  g.globalAlpha = 1;
} });
function zatanna(sid, big) {
  ult(sid, big, 'zatanna', { col: ZT.bandL, pose: 'shake', snd: 'magic',
    mark: function (c, e) { c.fx('zt_hat', { x: c.cx, y: c.cy, dur: e.dur + 1.1 }); c.fx('emit', { x: c.cx, y: c.cy - 2.5, rate: 18, n: 1, dur: e.dur, cols: ['#fff0a0', '#ffffff'], o: { spd: 24, up: 10, life: 0.5, size: 1.4 } }); },
    beat: function (c) {
      var x = c.cx, y = c.cy; c.sfx('whirl').shake(big ? 0.3 : 0.2).light(x, y, 60, '#fff0c0', 0.6, 0.6); if (big) c.flash('#ffffff', 0.06);
      c.fx('zt_swirl', { x: x, y: y, m: big ? 1 : 0, lean: c.lite, dur: 1.1 });
      c.hits(function (hx, hy) { c.burst(hx, hy - 0.4, [ZT.card, ZT.rib[0], ZT.rib[1]], 5, { spd: 50, up: 30, life: 0.5 }); }, 8);
    } });
}
zatanna('w_zatanna', false); zatanna('w_zatanna_x', true);

// ───────── 스네이프 · 섹튬셈프라 / 언제까지나 ─────────
//   보통: 지팡이를 그으면 보이지 않는 칼날이 적을 세 번 엇갈려 긋고, 검은 자국이 남는다. 각성: 은빛 암사슴이 먼저 뛰어 적에게 닿고, 이어 세 번 긋는다
var SN = { ink: '#14141c', edge: '#6a8a7a', silver: '#e0ecff', glow: '#a8c8ff' };
X.kind('sn_slash', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 엇갈려 긋는 검은 칼자국
  var t = follow(V, p), q = out(f * 8), a = f < 0.5 ? 1 : (1 - f) / 0.5, L = 30 * p.sz;
  frame(g, t[0], t[1] - 8, p.an, function () { g.globalAlpha = a; g.fillStyle = SN.edge; pg(g, [[-L * q, 0], [0, -4], [L * q, 0], [0, 4]]); g.fill(); g.fillStyle = SN.ink; pg(g, [[-L * q, 0], [0, -2.2], [L * q, 0], [0, 2.2]]); g.fill(); });
  g.globalAlpha = 1;
} });
function doe(g, a, run) {      // 은빛 암사슴 옆모습 (앞이 +x)
  g.globalAlpha = a; g.fillStyle = SN.silver; pg(g, [[-12, -12], [8, -14], [12, -18], [14, -26], [18, -27], [22, -24], [17, -20], [14, -12], [12, -8], [-10, -7], [-14, -10]]); g.fill();
  pg(g, [[14, -26], [13, -32], [16, -27]]); g.fill(); g.strokeStyle = SN.silver; g.lineWidth = 2;
  g.beginPath(); g.moveTo(8, -9); g.lineTo(10 + run * 4, 0); g.moveTo(5, -9); g.lineTo(3 - run * 3, 0); g.moveTo(-8, -9); g.lineTo(-6 + run * 3, 0); g.moveTo(-11, -9); g.lineTo(-14 - run * 4, 0); g.stroke();
}
X.kind('sn_doe', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 쓰는 이에게서 적에게 뛰어가는 은빛 암사슴
  var q = u01(f / 0.75), a = f < 0.75 ? 0.9 : (1 - f) / 0.25 * 0.9, dx = p.ex - x, dy = p.ey - y, bx = x + dx * q, by = y + dy * q - sin(q * PI) * 14, run = V.calmN ? 0 : sin(f * 40);
  dot(g, bx, by - 14, 16, SN.glow, a * 0.25); frame(g, bx, by + 2, 0, function () { if (dx < 0) g.scale(-1, 1); g.scale(1.3, 1.3); doe(g, a, run); });
  g.globalAlpha = 1;
} });
function snape(sid, big) {
  ult(sid, big, 'snape', { col: big ? SN.silver : SN.edge, pose: 'lunge', snd: big ? 'holy' : 'dark',
    combo: { beats: big ? [0.55, 0.68, 0.85] : [0.32, 0.44, 0.6], w: [1, 1, 1.4], k: big ? 1.15 : 1.2 },
    cast: function (c, B) {
      var T = tgt(c); if (big) c.fx('sn_doe', { x: c.ux, y: c.uy, ex: T.x * 16 + 8, ey: T.y * 16 + 4, dur: B[0] + 0.15 });
      else c.fx('beam', { x0: c.ux, y0: c.uy, x1: T.x, y1: T.y, w: 1.5, c: SN.edge, c2: SN.ink, dur: 0.25 });
    },
    beat: function (c, i, last, T) {
      if (T.id != null) c.fx('sn_slash', { x: T.x, y: T.y, tid: T.id, lx: T.x, ly: T.y, an: [-0.6, 0.6, 0][i % 3], sz: last ? 1.4 : 1, dur: 0.6 });
      c.sfx(last ? 'slash' : 'swoosh').shake(last ? 0.26 : 0.1); c.burst(T.x, T.y - 0.4, [SN.ink, SN.edge, big ? SN.silver : SN.edge], last ? 8 : 4, { spd: 50, up: 20, life: 0.4 });
      if (last) c.stop(0.05).light(T.x, T.y, 44, big ? SN.glow : SN.edge, 0.6, 0.4);
    } });
}
snape('w_snape', false); snape('w_snape_x', true);
// ───────── 맥고나걸 · 피에르토툼 로코모토르 / 이 성은 우리가 지킨다 ─────────
//   보통: 지팡이를 들자 돌 기사 셋이 방패를 앞세우고 겨눈 자리로 걸어 들어가, 박자에 칼을 내리친다. 각성: 기사 다섯이 줄을 맞춰 걸어 들어온다
var MG = { st: '#6a6c74', stL: '#9a9ca6', stD: '#33353c', slit: '#1a1a20', glow: '#ffe8a0' };
function knight(g, sw, a) {      // 돌 기사: 투구 · 몸 · 연 모양 방패 · 든 칼 (앞이 +x)
  g.globalAlpha = a; g.fillStyle = MG.stD; g.fillRect(-4, -4, 3, 4); g.fillRect(1, -4, 3, 4); g.fillStyle = MG.st; pg(g, [[-6, -18], [6, -18], [5, -4], [-5, -4]]); g.fill();
  g.fillStyle = MG.stL; g.beginPath(); g.arc(0, -22, 5, PI, 0); g.lineTo(5, -18); g.lineTo(-5, -18); g.fill(); g.fillStyle = MG.slit; g.fillRect(-1, -22, 5, 1.4);
  frame(g, -3, -16, -1.2 + sw * 2.4, function () { g.fillStyle = MG.stD; g.fillRect(-1, -2, 2, 4); g.fillStyle = MG.stL; pg(g, [[-1, -2], [-1, -18], [0, -20], [1, -18], [1, -2]]); g.fill(); g.fillStyle = MG.stD; g.fillRect(-3, -3, 6, 1.4); });
  g.fillStyle = MG.stD; pg(g, [[4, -16], [10, -16], [10, -9], [7, -3], [4, -9]]); g.fill(); g.fillStyle = MG.st; pg(g, [[5, -15], [9, -15], [9, -9], [7, -5], [5, -9]]); g.fill();
}
X.kind('mg_march', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 줄지어 걸어 들어와 → 칼을 내리친다
  var el = f * p.dur, n = p.lean ? Math.min(3, p.n) : p.n, q = u01(el / p.tb), sw = out(u01((el - p.tb) / 0.12)), a = 1 - u01((el - p.tb - 0.45) / 0.3), i;
  for (i = 0; i < n; i++) { var off = (i - (n - 1) / 2), back = (1 - q) * 46 + (i % 2) * 12 - 4, bx = x - p.dx * back - p.dy * off * 16, by = y - p.dy * back * 0.5 + p.dx * off * 9, bob = V.calmN ? 0 : abs(sin(el * 14 + i)) * 2 * (q < 1 ? 1 : 0);
    oval(g, bx, by + 1, 8, 2.6, '#000000', 0.25 * a); frame(g, bx, by - bob, 0, function () { g.scale(p.s * 1.2, 1.2); knight(g, sw, a); }); }
  g.globalAlpha = 1;
} });
function mcgonagall(sid, big) {
  ult(sid, big, 'mcgonagall', { col: MG.glow, pose: 'rise', snd: 'step',
    mark: function (c, e) { c.fx('mg_march', { x: c.cx, y: c.cy + 0.2, dx: c.dx, dy: c.dy, s: c.dx < -0.01 ? -1 : 1, n: big ? 5 : 3, tb: e.dur, dur: e.dur + 0.8 }); },
    beat: function (c) {
      var x = c.cx, y = c.cy; c.boom('slam').shake(big ? 0.36 : 0.26).stop(0.06).light(x, y, 54, MG.glow, 0.6, 0.4);
      c.fx('crack', { x: x, y: y + 0.3, r: 30, c: MG.stD, dur: 1.2 }); c.burst(x, y - 0.2, [MG.stL, MG.st, MG.glow], big ? 16 : 10, { spd: 60, up: 40, grav: 140, life: 0.5 });
    } });
}
mcgonagall('w_mcgonagall', false); mcgonagall('w_mcgonagall_x', true);

// ───────── 벨라트릭스 레스트레인지 · 크루시오 / 미친 웃음 ─────────
//   보통: 굵은 검보랏빛 번개가 가시덤불처럼 갈라져 적마다 뻗어 휘감고, 둘째 박자에 한 번 더. 그 뒤로 풀어헤친 머리의 그림자가 고개를 젖히고 웃는다. 각성: 번개가 더 굵고 가지가 많고, 웃음의 그림자가 더 크다
var BL = { core: '#f0c8ff', mid: '#9a3ad8', deep: '#2a0838', glow: '#c86aff', hair: '#120814', hairL: '#3a1a44' };
X.kind('bl_bolt', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 가시덤불처럼 갈라지며 맞은 이에게 뻗어 휘감는 번개
  var t = follow(V, p), x0 = x + p.s * 6, y0 = y - 14, dx = t[0] - x0, dy = t[1] - 10 - y0, D = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / D, ny = dx / D, go = out(f * 5), a = f < 0.55 ? 1 : (1 - f) / 0.45, k = V.calmN ? 0 : Math.floor(f * 14), P = [[x0, y0]], j, w, b;
  for (j = 1; j <= 9; j++) { var q = j / 9 * go, o = j < 9 ? (hs(j + k * 7, p.sd) - 0.5) * 18 : 0; P.push([x0 + dx * q + nx * o, y0 + dy * q + ny * o]); }
  for (w = 0; w < 3; w++) { g.globalAlpha = a * [0.35, 1, 1][w]; g.strokeStyle = [BL.glow, BL.deep, BL.core][w]; g.lineWidth = [9, 5, 1.6][w] * p.sz; g.lineJoin = 'round'; g.beginPath(); g.moveTo(P[0][0], P[0][1]); for (j = 1; j < P.length; j++) g.lineTo(P[j][0], P[j][1]);
    if (w) for (j = 2; j < P.length - 1; j += 2) { b = (hs(j, p.sd + 3) - 0.5) * 2; g.moveTo(P[j][0], P[j][1]); g.lineTo(P[j][0] + nx * 12 * b + dx / D * 6, P[j][1] + ny * 12 * b + dy / D * 6); g.lineTo(P[j][0] + nx * 16 * b + dx / D * 3, P[j][1] + ny * 16 * b + dy / D * 3 - 3); } g.stroke(); }
  if (go >= 1) for (w = 0; w < 2; w++) { g.globalAlpha = a; g.strokeStyle = w ? BL.core : BL.deep; g.lineWidth = w ? 1.4 : 4; g.beginPath(); for (j = 0; j <= 24; j++) { var th = j / 24 * TAU * 2 + f * 9, r = 9 - j * 0.15; g.lineTo(t[0] + cos(th) * r, t[1] - 4 - j * 0.9 + sin(th) * r * 0.35); } g.stroke(); }
  g.lineJoin = 'miter'; g.globalAlpha = 1;
} });
X.kind('bl_laugh', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 뒤에서 고개를 젖히고 웃는 옆얼굴의 그림자: 벌린 입 · 풀어헤친 머리
  var up = out(f * 3), a = (f < 0.6 ? 1 : (1 - f) / 0.4) * 0.85, sh = V.calmN ? 0 : sin(f * 50) * 1.2, i;
  frame(g, x + p.s * 2, y - 40 + sh, 0, function () { g.scale(p.s * p.sz * up, p.sz * up); g.globalAlpha = a;
    g.strokeStyle = BL.hair; g.lineCap = 'round';
    for (i = 0; i < 8; i++) { g.lineWidth = 4 - i * 0.3; g.beginPath(); var hx = -2 - i * 1.5, hy = -24 + i * 4; g.moveTo(hx, hy); g.bezierCurveTo(hx - 12, hy - 4 + sin(f * 10 + i) * 4, hx - 18, hy + 12, hx - 26 - i * 2, hy + 22 + (i % 3) * 4); g.stroke(); }
    g.lineCap = 'butt'; var F = [[-4, 26], [6, 26], [7, 8], [14, 1], [16, -3], [9, -6], [17, -9], [19, -15], [16, -19], [11, -25], [0, -27], [-9, -19], [-7, 6]];
    g.fillStyle = BL.hair; pg(g, F); g.fill(); g.strokeStyle = BL.glow; g.lineWidth = 1.2; g.stroke();
    g.fillStyle = BL.hairL; cv(g, [[2, -24], [10, -22], [14, -17], [8, -14], [2, -16]]); g.fill(); g.fillStyle = BL.core; g.globalAlpha = a * 0.9; cv(g, [[10, -15], [14, -17], [13, -13]]); g.fill(); });
  g.globalAlpha = 1;
} });
function bellatrix(sid, big) {
  ult(sid, big, 'bellatrix', { col: BL.mid, pose: 'shake', snd: 'curse',
    beat: function (c, i, last) {
      var s = c.dx < -0.01 ? -1 : 1; c.wash(BL.deep, 0.08, 0.6);
      (c.ids || []).forEach(function (id, j) { var q = c.pos(id); if (q) c.fx('bl_bolt', { x: c.ux, y: c.uy, s: s, tid: id, lx: q[0], ly: q[1], sz: big ? 1.3 : 1.05, sd: 3 + j + i * 5, dur: 0.5 }); });
      c.hits(function (x, y) { c.burst(x, y - 0.4, [BL.core, BL.mid, BL.deep], 5, { spd: 50, up: 20, life: 0.4 }); }, 6);
      if (!last) { c.sfx('thunder').shake(0.18).flash(BL.glow, 0.05); return; }
      c.fx('bl_laugh', { x: c.ux, y: c.uy, s: s, sz: big ? 1.5 : 1.2, dur: 0.9 }); c.sfx('curse').shake(big ? 0.34 : 0.24).light(c.ux, c.uy, 60, BL.glow, 0.6, 0.5);
    } });
}
bellatrix('w_bellatrix', false); bellatrix('w_bellatrix_x', true);

// ───────── 레이븐 · 감춰 둔 마음 / 네 개의 붉은 눈 ─────────
//   보통: 등 뒤로 검은 망토 같은 큰 까마귀가 날개를 펴며 피어나고, 박자에 둘레를 발톱처럼 할퀸다. 각성: 까마귀 머리에 붉은 눈 넷이 켜지고 그림자가 더 크다
var RV = { ink: '#120a1e', vio: '#5a2a8a', rim: '#a86ae8', red: '#ff2a2a', claw: '#d8c8ff' };
X.kind('rv_bird', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 날개를 편 검은 까마귀 (앞모습) → 할퀸 뒤 흩어진다
  var el = f * p.dur, up = out(u01(el / 0.3)), go = u01((el - p.tb) / 0.4), a = (1 - go) * 0.92, fl = V.calmN ? 0 : sin(el * 7) * 0.1, k = p.sz * up * (1 + go * 0.4);
  frame(g, x, y - 20, 0, function () { g.scale(k, k); g.globalAlpha = a;
    for (var s = -1; s <= 1; s += 2) { g.save(); g.scale(s, 1); g.rotate(fl); g.fillStyle = RV.ink; pg(g, [[3, -6], [16, -18], [34, -22], [44, -14], [36, -12], [42, -4], [32, -4], [36, 4], [24, 2], [8, 8]]); g.fill(); g.strokeStyle = RV.rim; g.lineWidth = 1; g.stroke(); g.restore(); }
    g.fillStyle = RV.ink; pg(g, [[0, -16], [7, -8], [5, 14], [-5, 14], [-7, -8]]); g.fill(); g.beginPath(); g.arc(0, -15, 6, 0, TAU); g.fill(); pg(g, [[-2, -13], [0, -6], [2, -13]]); g.fill();
    if (p.m) { dot(g, -3, -17, 1.3, RV.red, a); dot(g, 3, -17, 1.3, RV.red, a); dot(g, -2.2, -13.5, 1.1, RV.red, a); dot(g, 2.2, -13.5, 1.1, RV.red, a); dot(g, 0, -15, 9, RV.red, a * 0.2); }
    else { dot(g, -2.5, -16, 1.2, W, a); dot(g, 2.5, -16, 1.2, W, a); } });
  g.globalAlpha = 1;
} });
X.kind('rv_claw', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 둘레를 할퀴는 세 줄 발톱 자국
  var q = out(f * 6), a = f < 0.4 ? 1 : (1 - f) / 0.6, n = p.lean ? 3 : 5, i, j;
  for (i = 0; i < n; i++) { var t = i * TAU / n + 0.3; frame(g, x + cos(t) * 18, y - 6 + sin(t) * 8, t + PI / 2, function () { g.globalAlpha = a; g.strokeStyle = RV.claw; g.lineWidth = 1.8;
    g.beginPath(); for (j = -1; j <= 1; j++) { g.moveTo(j * 4 - 8 * q, -6 * q); g.quadraticCurveTo(j * 4, 0, j * 4 + 8 * q, 6 * q); } g.stroke(); }); }
  g.globalAlpha = 1;
} });
function raven(sid, big) {
  ult(sid, big, 'raven', { col: RV.vio, pose: 'rise', snd: 'dark',
    beat: function (c, i, last, T, B, L) {
      if (!last) { c.fx('rv_bird', { x: c.ux, y: c.uy, sz: big ? 1.3 : 1, m: big ? 1 : 0, tb: B[L] - B[0], dur: B[L] + 0.4 }); c.sfx('dark'); if (big) c.wash(RV.ink, 0.08, 1); return; }
      c.fx('rv_claw', { x: c.ux, y: c.uy, lean: c.lite, dur: 0.6 }); c.sfx('slash').shake(big ? 0.36 : 0.26).stop(0.06).light(c.ux, c.uy, 56, RV.rim, 0.6, 0.4);
      c.hits(function (x, y) { c.burst(x, y - 0.4, [RV.claw, RV.vio, RV.ink], 5, { spd: 60, up: 20, life: 0.4 }); }, 8);
    } });
}
raven('w_raven', false); raven('w_raven_x', true);

// ───────── 갈라드리엘 · 별빛 병 / 거울 속의 내일 ─────────
//   보통: 작은 유리병을 높이 들면 그 안의 별이 하얗게 피어 여덟 갈래로 반짝이고, 별빛 조각이 아군마다 내려앉는다. 각성: 발밑에 은빛 물동이 거울이 둥글게 비치고, 물결 위로 별빛이 흔들린다
var GL = { w: '#ffffff', star: '#eaf4ff', blue: '#a8d0ff', silver: '#c8d0e0', water: '#6a8ac8' };
X.kind('gl_phial', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 높이 든 유리병과 피어나는 여덟 갈래 별
  var up = out(f * 4), a = f < 0.65 ? 1 : (1 - f) / 0.35, R = 26 * up * p.sz, rot = V.calmN ? 0 : f * 1.2, cy = y - 30, i;
  g.globalAlpha = a * 0.8; g.fillStyle = GL.star; g.beginPath(); for (i = 0; i < 16; i++) { var t = rot + i * PI / 8, r = i % 2 ? R * 0.12 : R * (i % 4 ? 0.55 : 1); g.lineTo(x + cos(t) * r, cy + sin(t) * r); } g.fill();
  dot(g, x, cy, R * 0.35, GL.blue, a * 0.4); oval(g, x, cy + 3, 3.2, 4.2, GL.silver, a); g.fillStyle = GL.silver; g.fillRect(x - 1.2, cy - 4, 2.4, 4); dot(g, x, cy + 3, 2.4, GL.w, a);
  g.globalAlpha = 1;
} });
X.kind('gl_mirror', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 발밑의 은빛 물동이 거울과 흔들리는 별빛
  var q = out(f * 3), a = f < 0.6 ? 1 : (1 - f) / 0.4, k = V.calmN ? 0 : time * 3, i;
  oval(g, x, y, 36 * q, 14 * q, GL.water, a * 0.55); g.globalAlpha = a; g.strokeStyle = GL.silver; g.lineWidth = 2.6; g.beginPath(); g.ellipse(x, y, 36 * q, 14 * q, 0, 0, TAU); g.stroke();
  g.strokeStyle = GL.star; g.lineWidth = 0.8; for (i = 0; i < 3; i++) { var r = ((k * 0.2 + i / 3) % 1) * 30 * q; g.globalAlpha = a * (1 - r / 30); g.beginPath(); g.ellipse(x, y, r, r * 0.4, 0, 0, TAU); g.stroke(); }
  for (i = 0; i < 5; i++) dot(g, x + cos(i * 1.3 + k) * 22 * q, y + sin(i * 1.3 + k) * 8 * q, 1.6, GL.w, a);
  g.globalAlpha = 1;
} });
function galadriel(sid, big) {
  ult(sid, big, 'galadriel', { col: GL.star, pose: 'rise', snd: 'holy',
    beat: function (c) {
      var x = c.ux, y = c.uy; c.fx('gl_phial', { x: x, y: y, sz: big ? 1.3 : 1, dur: 1.3 }); c.sfx('heal').light(x, y - 2, big ? 80 : 64, GL.star, 0.8, 1);
      if (big) { c.fx('gl_mirror', { x: x, y: y + 0.2, dur: 1.4 }); c.flash(GL.w, 0.06); }
      c.hits(function (hx, hy) { c.burst(hx, hy - 1, [GL.w, GL.star, GL.blue], 5, { spd: 16, up: -20, grav: 30, life: 0.8, size: 1.6 }); }, 10);
    } });
}
galadriel('w_galadriel', false); galadriel('w_galadriel_x', true);

// ───────── 드라큘라 · 피의 밤 / 영원한 밤 ─────────
//   보통: 먼저 큰 붉은 달이 뜨고, 그 앞을 박쥐 떼가 또렷한 검은 그림자로 줄지어 지나 적에게 모인다. 끝에는 핏빛 실 여러 가닥이 잔으로 모이듯 드라큘라의 머리 위 한 점으로 모였다가 그에게 흘러든다. 각성: 더 큰 달과 더 많은 박쥐, 등 뒤의 망토가 날개처럼 펼쳐진다
var DR = { moon: ['#6a0a14', '#b81a28', '#ff6a5a'], bat: '#0a0608', batL: '#3a2a32', red: '#e01a2a', redL: '#ff7a7a', cape: '#1a0610', capeIn: '#7a0a1a' };
X.kind('dr_moon', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 쓰는 이 뒤로 떠오르는 큰 붉은 달 (얼룩 진 세 단계 빛깔)
  var up = out(f * 3), a = (f < 0.75 ? 1 : (1 - f) / 0.25) * 0.85, R = p.r * up, cx = x + p.s * 26, cy = y - 26;
  tone3(g, a, DR.moon, function (k) { g.beginPath(); g.arc(cx - (1 - k) * R * 0.5, cy - (1 - k) * R * 0.5, R * k, 0, TAU); });
  g.globalAlpha = a * 0.5; g.fillStyle = DR.moon[0]; cv(g, [[cx + R * 0.1, cy - R * 0.4], [cx + R * 0.5, cy - R * 0.2], [cx + R * 0.35, cy + R * 0.15], [cx, cy]]); g.fill(); cv(g, [[cx - R * 0.5, cy + R * 0.3], [cx - R * 0.1, cy + R * 0.35], [cx - R * 0.25, cy + R * 0.6]]); g.fill();
  g.globalAlpha = 1;
} });
function bat(g, fl, a) { g.globalAlpha = a; g.fillStyle = DR.bat; g.beginPath(); g.moveTo(0, -1); g.quadraticCurveTo(-4, -4 - fl * 5, -10, -3 - fl * 6); g.quadraticCurveTo(-8, -1, -11, 1); g.quadraticCurveTo(-7, 0, -6, 3); g.quadraticCurveTo(-3, 1, 0, 3);
  g.quadraticCurveTo(3, 1, 6, 3); g.quadraticCurveTo(7, 0, 11, 1); g.quadraticCurveTo(8, -1, 10, -3 - fl * 6); g.quadraticCurveTo(4, -4 - fl * 5, 0, -1); g.fill(); g.beginPath(); g.arc(0, 0, 2, 0, TAU); g.moveTo(-1.6, -1.4); g.lineTo(-1, -3.6); g.lineTo(-0.2, -1.6); g.moveTo(1.6, -1.4); g.lineTo(1, -3.6); g.lineTo(0.2, -1.6); g.fill(); dot(g, -0.8, -0.4, 0.5, DR.redL, a); dot(g, 0.8, -0.4, 0.5, DR.redL, a); }
X.kind('dr_bats', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 달 앞을 줄지어 지나 둘레의 적 쪽으로 모이는 박쥐 떼
  var el = f * p.dur, n = p.lean ? 7 : (p.m ? 14 : 11), mx = x + p.s * 26, my = y - 26, i;
  for (i = 0; i < n; i++) { var q = u01((el - i * 0.03) / 0.6); if (q <= 0) continue; var t = hs(i, 3) * TAU, tx = x + cos(t) * p.r * (0.5 + hs(i, 5) * 0.5), ty = y - 8 + sin(t) * p.r * 0.4, sx = mx - p.s * 50, sy = my - 24 + hs(i, 7) * 36;
    var u = q < 0.5 ? q * 2 : 1, bx = (1 - u) * (1 - u) * sx + 2 * u * (1 - u) * mx + u * u * tx, by = (1 - u) * (1 - u) * sy + 2 * u * (1 - u) * (my - 10) + u * u * ty, a = q < 0.5 ? 1 : 1 - (q - 0.5) * 2, fl = V.calmN ? 0.5 : sin(el * 28 + i * 1.7);
    frame(g, bx + (q > 0.5 ? sin(el * 12 + i) * 4 : 0), by, 0, function () { g.scale(1.9 * (bx < tx ? 1 : -1), 1.9); bat(g, fl, a); }); }
  g.globalAlpha = 1;
} });
X.kind('dr_blood', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 핏빛 실 여러 가닥이 머리 위 한 점으로 모였다가 그에게 흘러든다
  var q = out(u01(f / 0.55)), dn = u01((f - 0.5) / 0.4), a = f < 0.85 ? 1 : (1 - f) / 0.15, cx = x, cy = y - 30, T = p.T, i, j;
  g.lineCap = 'round';
  for (i = 0; i < T.length; i++) { var t = T[i], w = V.vu && V.vu[t[2]], tx = w ? w.x * 16 + 8 : t[0] * 16 + 8, ty = (w ? w.y * 16 + 4 : t[1] * 16 + 4) - 8;
    g.globalAlpha = a * (1 - dn * 0.7); g.strokeStyle = i % 2 ? DR.red : DR.redL; g.lineWidth = 1.6; g.beginPath(); g.moveTo(tx, ty);
    for (j = 1; j <= 10; j++) { var u = j / 10 * q; g.lineTo(tx + (cx - tx) * u + sin(u * 7 + i + f * 8) * 5 * (1 - u), ty + (cy - ty) * u - sin(u * PI) * 16); } g.stroke(); }
  dot(g, cx, cy, 5 * q * (1 - dn * 0.6), DR.red, a); dot(g, cx, cy, 2.4 * q, DR.redL, a);
  if (dn) { g.globalAlpha = a; g.strokeStyle = DR.red; g.lineWidth = 3; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx, cy + 18 * dn); g.stroke(); }
  g.lineCap = 'butt'; g.globalAlpha = 1;
} });
X.kind('dr_cape', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 등 뒤로 날개처럼 펼쳐지는 망토 (굽은 테 · 붉은 안감)
  var up = out(f * 3) * 1.4, a = f < 0.7 ? 0.9 : (1 - f) / 0.3 * 0.9;
  for (var s = -1; s <= 1; s += 2) { g.globalAlpha = a; g.fillStyle = DR.cape; cv(g, [[x, y - 18], [x + s * 16 * up, y - 34 * up], [x + s * 38 * up, y - 30 * up], [x + s * 32 * up, y - 16], [x + s * 40 * up, y - 6], [x + s * 24 * up, y - 4], [x + s * 20 * up, y + 4], [x, y - 2]]); g.fill();
    g.fillStyle = DR.capeIn; cv(g, [[x, y - 15], [x + s * 15 * up, y - 27 * up], [x + s * 28 * up, y - 23 * up], [x + s * 18 * up, y - 6], [x, y - 4]]); g.fill(); }
  g.globalAlpha = 1;
} });
function dracula(sid, big) {
  ult(sid, big, 'dracula', { col: DR.red, pose: 'rise', snd: 'dark',
    combo: { beats: [0.5, 0.7, 0.9], w: [1, 1, 1.3], k: big ? 1.29 : 1.38 },
    cast: function (c, B, L) {
      var s = c.dx < -0.01 ? -1 : 1; c.fx('dr_moon', { x: c.ux, y: c.uy, s: s, r: big ? 30 : 24, dur: B[L] + 0.9 }); c.wash(DR.cape, 0.08, B[L] + 0.8); if (big) c.fx('dr_cape', { x: c.ux, y: c.uy, dur: B[L] + 0.8 });
      c.at(0.15, function () { c.sfx('wind'); c.fx('dr_bats', { x: c.ux, y: c.uy, s: s, r: 40, m: big ? 1 : 0, lean: c.lite, dur: B[L] + 0.2 }); });
    },
    beat: function (c, i, last) {
      c.hits(function (x, y) { c.burst(x, y - 0.4, [DR.redL, DR.red, DR.bat], last ? 5 : 3, { spd: 40, up: 20, life: 0.4 }); }, 8);
      if (!last) { c.sfx('hit').shake(0.1); return; }
      var T = []; (c.ids || []).slice(0, c.lite ? 4 : 7).forEach(function (id) { var q = c.pos(id); if (q) T.push([q[0], q[1], id]); });
      if (T.length) c.fx('dr_blood', { x: c.ux, y: c.uy, T: T, dur: 0.9 }); c.sfx('curse').shake(big ? 0.32 : 0.22).light(c.ux, c.uy, 54, DR.red, 0.7, 0.5);
    } });
}
dracula('w_dracula', false); dracula('w_dracula_x', true);
})();
