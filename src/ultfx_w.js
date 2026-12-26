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
//   보통: 얼음 창을 한 바퀴 휘둘러 둘레를 베고, 두 팔을 들자 둘레 땅에서 푸른 눈의 망자들이 기어 올라온다. 눈보라 속에 그는 사라진다. 각성: 화면이 깊은 밤빛으로 가라앉고 망자가 더 많이, 둥글게 일어난다
var NK = { ice: '#bfe8ff', pale: '#f0fbff', shaft: '#3a4a5a', bone: '#a8b0bc', boneD: '#2a3240', eye: '#6ad8ff', night: '#0a1a3a' };
X.kind('nk_spear', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 둘레를 한 바퀴 휘두르는 얼음 창과 그 자국
  var q = out(u01(f * 1.6)), a0 = p.a0 - PI * 0.6, an = a0 + q * TAU, a = f < 0.7 ? 1 : (1 - f) / 0.3, R = p.r;
  g.globalAlpha = a * 0.55; g.strokeStyle = NK.ice; g.lineWidth = 5; g.beginPath(); g.ellipse(x, y - 6, R, R * 0.45, 0, max(a0, an - 2.4), an); g.stroke();
  g.globalAlpha = a * 0.9; g.strokeStyle = NK.pale; g.lineWidth = 1.5; g.stroke();
  frame(g, x, y - 8, 0, function () { var ex = cos(an) * R, ey = sin(an) * R * 0.45; g.globalAlpha = a; g.strokeStyle = NK.shaft; g.lineWidth = 2.2; g.beginPath(); g.moveTo(-ex * 0.3, -ey * 0.3); g.lineTo(ex, ey); g.stroke();
    frame(g, ex, ey, Math.atan2(ey, ex) + PI / 2, function () { g.fillStyle = NK.ice; pg(g, [[0, -9], [3, 0], [0, 3], [-3, 0]]); g.fill(); }); });
  g.globalAlpha = 1;
} });
function wight(g, a) {      // 망자: 해골 머리 · 갈비 · 든 두 팔 · 푸른 눈
  g.globalAlpha = a; g.fillStyle = NK.boneD; pg(g, [[-6, 0], [-5, -14], [-12, -24], [-11, -29], [-8, -28], [-3, -18], [3, -18], [8, -28], [11, -29], [12, -24], [5, -14], [6, 0]]); g.fill();
  g.fillStyle = NK.bone; g.beginPath(); g.arc(0, -21, 4.2, 0, TAU); g.fill(); g.fillRect(-3, -16, 6, 9);
  g.strokeStyle = NK.boneD; g.lineWidth = 0.8; g.beginPath(); for (var i = 0; i < 3; i++) { g.moveTo(-3, -14 + i * 2.6); g.lineTo(3, -14 + i * 2.6); } g.stroke();
  dot(g, -1.6, -21.5, 1.5, NK.eye, a); dot(g, 1.6, -21.5, 1.5, NK.eye, a); dot(g, 0, -21.5, 6, NK.eye, a * 0.25);
}
X.kind('nk_dead', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 땅에서 기어 오르는 망자들 (땅 밑은 가린다)
  var el = f * p.dur, n = p.lean ? Math.min(4, p.n) : p.n, a = 1 - u01((el - p.dur + 0.35) / 0.35), i;
  for (i = 0; i < n; i++) { var t = i * TAU / n + 0.4, up = out(u01((el - 0.08 * i) / 0.45)), wx = x + cos(t) * p.r, wy = y + sin(t) * p.r * 0.45, sw = V.calmN ? 0 : sin(el * 8 + i) * 0.08;
    if (up <= 0) continue; oval(g, wx, wy, 9, 3.5, NK.night, 0.5 * a);
    g.save(); g.beginPath(); g.rect(wx - 20, wy - 50, 40, 50); g.clip(); frame(g, wx, wy + (1 - up) * 40, sw, function () { g.scale(1.4, 1.4); wight(g, a); }); g.restore(); }
  g.globalAlpha = 1;
} });
function nightking(sid, big) {
  ult(sid, big, 'nightking', { col: NK.ice, pose: 'rise', snd: 'freeze',
    combo: { beats: big ? [0.3, 0.9] : [0.3, 0.8], w: big ? [1, 1.4] : [1, 1.2], k: big ? 1.05 : 1.07 },
    cast: function (c, B, L) {
      c.fx('nk_spear', { x: c.ux, y: c.uy, r: 24, a0: c.ang, dur: 0.5 }); c.sfx('swoosh');
      c.fx('emit', { x: c.ux, y: c.uy, rate: 22, n: 2, dur: B[L] + 0.6, cols: [NK.pale, NK.ice], o: { spd: 40, up: 10, grav: 6, life: 0.9, size: 1.5 } });
      if (big) c.wash(NK.night, 0.1, B[L] + 1);
    },
    beat: function (c, i, last) {
      c.hits(function (x, y) { c.burst(x, y - 0.3, [NK.pale, NK.ice, NK.bone], last ? 5 : 3, { spd: 50, up: 26, life: 0.45 }); }, 8);
      if (!last) { c.sfx('iceBreak').shake(0.16); return; }
      c.fx('nk_dead', { x: c.ux, y: c.uy + 0.2, r: big ? 34 : 28, n: big ? 6 : 4, dur: 1.3 }); c.sfx('curse').shake(big ? 0.34 : 0.24).light(c.ux, c.uy, 60, NK.eye, 0.6, 0.6);
      c.fx('crack', { x: c.ux, y: c.uy + 0.3, r: 36, c: NK.night, dur: 1.4 });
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
//   보통: 초승달 날이 달린 긴 낫창을 높이 들었다가 땅에 꽂으면, 둘레로 금이 가고 보랏빛 리본 벽이 둥글게 솟아 일렁인다. 각성: 머리 위로 고리 두른 별이 떠올랐다가, 꽂는 순간 고리가 땅으로 퍼져 나간다
var ST = { vio: '#a86ae8', pale: '#e8d8ff', deep: '#3a1a5a', shaft: '#6a5a8a', blade: '#e0e4f0', planet: '#c8a8f0' };
X.kind('st_glaive', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 높이 든 낫창 → 앞으로 내리꽂는다
  var el = f * p.dur, dn = out(u01((el - p.tb + 0.12) / 0.12)), a = 1 - u01((el - p.tb - 0.5) / 0.3), an = -PI / 2 + p.s * dn * 2.1;
  frame(g, x + p.s * 4, y - 10, an + PI / 2, function () { g.globalAlpha = a; g.strokeStyle = ST.shaft; g.lineWidth = 2.4; g.beginPath(); g.moveTo(0, 10); g.lineTo(0, -40); g.stroke();
    g.fillStyle = ST.blade; g.beginPath(); g.moveTo(0, -40); g.quadraticCurveTo(14 * p.s, -50, 16 * p.s, -34); g.quadraticCurveTo(10 * p.s, -42, 0, -36); g.fill(); g.fillStyle = ST.vio; pg(g, [[0, -40], [-2, -48], [2, -48]]); g.fill(); });
  g.globalAlpha = 1;
} });
X.kind('st_wall', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 둥글게 솟아 일렁이는 보랏빛 리본
  var up = out(f * 4), a = f < 0.5 ? 1 : 1 - (f - 0.5) / 0.5, n = p.lean ? 8 : 14, k = V.calmN ? 0 : time * 6, i;
  for (i = 0; i < n; i++) { var t = i * TAU / n, bx = x + cos(t) * p.r, by = y + sin(t) * p.r * 0.45, h = p.h * up, b = sin(t) > 0 ? 1 : 0.5;
    g.globalAlpha = a * 0.7 * b; g.strokeStyle = i % 2 ? ST.vio : ST.pale; g.lineWidth = 3; g.beginPath(); g.moveTo(bx, by); g.quadraticCurveTo(bx + sin(k + i) * 5, by - h * 0.5, bx + sin(k + i + 1) * 3, by - h); g.stroke(); }
  g.globalAlpha = 1;
} });
X.kind('st_planet', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 고리 두른 별: 머리 위에 떴다가 → 고리가 땅으로 퍼진다
  var el = f * p.dur, up = out(u01(el / 0.3)), go = u01((el - p.tb) / 0.5), a = 1 - go, cy = y - 32 * up + go * 22;
  if (!go || go < 1) { dot(g, x, cy, 8 * up * (1 - go), ST.planet, a); dot(g, x - 2, cy - 2, 3 * up * (1 - go), ST.pale, a); }
  g.globalAlpha = a; g.strokeStyle = ST.pale; g.lineWidth = 2; g.beginPath(); g.ellipse(x, cy + go * 10, (15 + go * 50) * up, (5 + go * 16) * up, go ? 0 : -0.3, 0, TAU); g.stroke(); g.globalAlpha = 1;
} });
function saturn(sid, big) {
  ult(sid, big, 'saturn', { col: ST.vio, pose: 'rise', snd: 'dark',
    combo: { beats: [0.42], w: [1], k: 1 },
    cast: function (c, B) { c.fx('st_glaive', { x: c.ux, y: c.uy, s: c.s, tb: B[0], dur: B[0] + 0.8 }); if (big) c.fx('st_planet', { x: c.ux, y: c.uy, tb: B[0], dur: B[0] + 0.5 }); },
    beat: function (c) {
      var x = c.ux, y = c.uy; c.boom('quakeHit').shake(big ? 0.4 : 0.3).stop(0.06).light(x, y, 60, ST.vio, 0.7, 0.6);
      c.fx('crack', { x: x, y: y + 0.3, r: 34, c: ST.deep, dur: 1.4 }); c.fx('st_wall', { x: x, y: y + 0.2, r: 32, h: big ? 30 : 22, lean: c.lite, dur: 1 });
      c.hits(function (hx, hy) { c.burst(hx, hy - 0.3, [ST.pale, ST.vio], 4, { spd: 50, up: 24, life: 0.4 }); }, 8);
    } });
}
saturn('w_saturn', false); saturn('w_saturn_x', true);

// ───────── 자타나 · 라어묶 두모 / 라져라사 두모 ─────────
//   보통: 겨눈 자리 위에 붉은 띠의 검은 모자가 뜨고, 박자에 땅에서 밧줄이 튀어나와 맞은 적을 칭칭 감는다. 각성: 모자가 기울며 흰 비둘기들이 날개를 치며 날아오른다
var ZT = { hat: '#16161c', band: '#c81c2a', rope: '#b88a4a', ropeD: '#6a4a22', dove: '#ffffff', doveD: '#c8ccd8', spark: '#fff0a0' };
X.kind('zt_hat', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 떠 있는 실크해트 (각성은 기울며 비둘기를 낸다)
  var el = f * p.dur, up = out(u01(el / 0.25)), tilt = p.m ? out(u01((el - p.tb) / 0.2)) * 0.6 : 0, a = 1 - u01((el - p.dur + 0.3) / 0.3), cy = y - 44 + (V.calmN ? 0 : sin(el * 4) * 2);
  frame(g, x, cy, tilt, function () { g.scale(up, up); g.globalAlpha = a; g.fillStyle = ZT.hat; g.beginPath(); g.ellipse(0, 0, 16, 4.5, 0, 0, TAU); g.fill(); g.fillRect(-9, -20, 18, 20); g.beginPath(); g.ellipse(0, -20, 9, 2.6, 0, 0, TAU); g.fill();
    g.fillStyle = ZT.band; g.fillRect(-9, -6, 18, 4); g.strokeStyle = '#4a4a58'; g.lineWidth = 0.8; g.strokeRect(-9, -20, 18, 20); });
  g.globalAlpha = 1;
} });
X.kind('zt_rope', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 땅에서 튀어 올라 감기는 밧줄 (맞은 이를 따라간다)
  var t = follow(V, p), up = out(f * 5), a = f < 0.75 ? 1 : (1 - f) / 0.25, i, w;
  for (w = 0; w < 2; w++) { g.globalAlpha = a; g.strokeStyle = w ? ZT.rope : ZT.ropeD; g.lineWidth = w ? 1.6 : 3; g.beginPath();
    for (i = 0; i <= 3 * up; i += 0.1) { var yy = t[1] + 4 - i * 6, th = i * TAU; g.lineTo(t[0] + cos(th) * 8, yy + sin(th) * 3); } g.stroke(); }
  g.globalAlpha = 1;
} });
function dove(g, fl, a) { g.globalAlpha = a; g.fillStyle = ZT.doveD; pg(g, [[0, 0], [-6, -10 * fl], [-12, -8 * fl], [-4, 1]]); g.fill(); g.fillStyle = ZT.dove; g.beginPath(); g.ellipse(0, 0, 6, 3, 0, 0, TAU); g.fill(); g.beginPath(); g.arc(5, -2, 2.4, 0, TAU); g.fill(); pg(g, [[-5, 0], [-10, -2], [-10, 3]]); g.fill(); pg(g, [[1, 0], [-3, -11 * fl], [-9, -9 * fl], [-2, 1]]); g.fill(); }
X.kind('zt_doves', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 모자에서 날아오르는 비둘기들
  var n = p.lean ? 4 : 7, i;
  for (i = 0; i < n; i++) { var q = out(f * 1.2), t = -PI / 2 + (i - (n - 1) / 2) * 0.45, d = 8 + q * (40 + hs(i, 3) * 16), fl = V.calmN ? 0.6 : sin(f * 40 + i * 2);
    frame(g, x + cos(t) * d * 1.3, y - 40 + sin(t) * d * 0.4, 0, function () { g.scale(cos(t) < 0 ? -1.5 : 1.5, 1.5); dove(g, fl, 1 - u01((f - 0.7) / 0.3)); }); }
  g.globalAlpha = 1;
} });
function zatanna(sid, big) {
  ult(sid, big, 'zatanna', { col: ZT.spark, pose: 'shake', snd: 'magic',
    mark: function (c, e) { c.fx('zt_hat', { x: c.cx, y: c.cy, m: big ? 1 : 0, tb: e.dur, dur: e.dur + 0.9 }); c.fx('emit', { x: c.cx, y: c.cy - 2.6, rate: 16, n: 1, dur: e.dur, cols: [ZT.spark, '#ffffff'], o: { spd: 20, up: 10, life: 0.5, size: 1.4 } }); },
    beat: function (c) {
      var x = c.cx, y = c.cy; c.sfx('whirl').shake(big ? 0.3 : 0.2).light(x, y, 54, ZT.spark, 0.6, 0.45);
      (c.ids || []).slice(0, c.lite ? 3 : 6).forEach(function (id) { var q = c.pos(id); if (q) c.fx('zt_rope', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], dur: 1 }); });
      c.burst(x, y - 0.2, [ZT.rope, ZT.spark], 10, { spd: 50, up: 40, grav: 120, life: 0.5 }); if (big) { c.fx('zt_doves', { x: x, y: y, lean: c.lite, dur: 1.2 }); c.flash(ZT.spark, 0.07); }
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
//   보통: 지팡이를 마구 휘둘러 구불구불 꺾이는 보랏빛 저주를 적마다 꽂고, 이어 깔깔 웃으며 한 번 더. 웃음이 몸 둘레에 뒤틀린 고리로 번진다. 각성: 저주가 더 굵고 검은 연기가 피어오른다
var BL = { vio: '#c84aff', pink: '#ff8ae8', dark: '#2a0a3a', smoke: '#1a1020' };
X.kind('bl_bolt', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 쓰는 이에게서 맞은 이까지 꺾이며 닿는 저주
  var t = follow(V, p), dx = t[0] - x, dy = t[1] - 8 - (y - 10), D = Math.sqrt(dx * dx + dy * dy) || 1, go = out(f * 6), a = f < 0.5 ? 1 : (1 - f) / 0.5, k = V.calmN ? 0 : Math.floor(f * 20), w, j;
  for (w = 0; w < 2; w++) { g.globalAlpha = a; g.strokeStyle = w ? BL.pink : BL.vio; g.lineWidth = (w ? 1.2 : 3.2) * p.sz; g.beginPath(); g.moveTo(x, y - 10);
    for (j = 1; j <= 8; j++) { var q = j / 8 * go, o = j < 8 ? (hs(j + k * 7, p.sd) - 0.5) * 12 : 0; g.lineTo(x + dx * q - dy / D * o, y - 10 + dy * q + dx / D * o); } g.stroke(); }
  if (go >= 1) dot(g, t[0], t[1] - 8, 5 * (1 - f) + 2, BL.pink, a); g.globalAlpha = 1;
} });
X.kind('bl_laugh', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 웃음: 몸 둘레로 번지는 뒤틀린 고리 · (각성) 검은 연기
  var a = 1 - f, i;
  for (i = 0; i < 3; i++) { var q = u01(f * 1.6 - i * 0.2), r = 8 + q * 30; if (q <= 0 || q >= 1) continue; g.globalAlpha = a * (1 - q); g.strokeStyle = i % 2 ? BL.pink : BL.vio; g.lineWidth = 2; g.beginPath();
    for (var j = 0; j <= 16; j++) { var t = j / 16 * TAU, rr = r * (1 + sin(t * 5 + f * 20) * 0.12); g.lineTo(x + cos(t) * rr, y - 8 + sin(t) * rr * 0.5); } g.stroke(); }
  if (p.m) for (i = 0; i < 6; i++) { var t2 = i * TAU / 6, d = 8 + f * 26; oval(g, x + cos(t2) * d, y - 6 - f * 16 + sin(t2) * d * 0.4, 6 + f * 6, 4 + f * 4, BL.smoke, a * 0.5); }
  g.globalAlpha = 1;
} });
function bellatrix(sid, big) {
  ult(sid, big, 'bellatrix', { col: BL.vio, pose: 'shake', snd: 'curse',
    beat: function (c, i, last) {
      (c.ids || []).forEach(function (id, j) { var q = c.pos(id); if (q) c.fx('bl_bolt', { x: c.ux, y: c.uy, tid: id, lx: q[0], ly: q[1], sz: big ? 1.3 : 1, sd: 3 + j + i * 5, dur: 0.4 }); });
      c.hits(function (x, y) { c.burst(x, y - 0.4, [BL.pink, BL.vio, BL.dark], 4, { spd: 40, up: 20, life: 0.4 }); }, 6);
      if (!last) { c.sfx('zap').shake(0.14); return; }
      c.fx('bl_laugh', { x: c.ux, y: c.uy, m: big ? 1 : 0, dur: 0.9 }); c.sfx('curse').shake(big ? 0.3 : 0.2).light(c.ux, c.uy, 50, BL.vio, 0.6, 0.5);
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
//   보통: 망토 자락에서 박쥐 떼가 소용돌이치며 둘레 적에게 날아가 물고, 박자마다 붉은 기운이 드라큘라에게 빨려 돌아온다. 각성: 등 뒤로 박쥐 날개 같은 망토가 크게 펼쳐지고 붉은 달이 뜬다
var DR = { bat: '#1a1018', batL: '#4a2a3a', red: '#d81a2a', redL: '#ff6a6a', moon: '#c81a2a', cape: '#2a0a14', capeIn: '#8a0a1a' };
function bat(g, fl) { g.fillStyle = DR.bat; pg(g, [[0, -1], [-4, -3 - fl * 4], [-9, -2 - fl * 5], [-7, 0], [-9, 2], [-4, 1], [0, 2], [4, 1], [9, 2], [7, 0], [9, -2 - fl * 5], [4, -3 - fl * 4]]); g.fill(); g.beginPath(); g.arc(0, 0, 1.8, 0, TAU); g.fill(); }
X.kind('dr_bats', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 소용돌이치며 둘레로 퍼졌다 돌아오는 박쥐 떼
  var el = f * p.dur, n = p.lean ? 6 : 10, a = f < 0.85 ? 1 : (1 - f) / 0.15, i;
  for (i = 0; i < n; i++) { var t = i * TAU / n + el * (2 + hs(i, 3)), r = p.r * sin(u01(el / p.dur) * PI) * (0.6 + hs(i, 5) * 0.5) + 6, bx = x + cos(t) * r, by = y - 10 + sin(t) * r * 0.45 - hs(i, 7) * 10, fl = V.calmN ? 0.5 : sin(el * 30 + i * 2);
    frame(g, bx, by, 0, function () { g.globalAlpha = a; g.scale(1.7, 1.7); bat(g, fl); }); }
  g.globalAlpha = 1;
} });
X.kind('dr_drain', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 맞은 이에게서 드라큘라에게 빨려 오는 붉은 기운
  var t = follow(V, p), q = out(f * 1.4), a = f < 0.7 ? 1 : (1 - f) / 0.3, j;
  g.globalAlpha = a * 0.8; g.strokeStyle = DR.red; g.lineWidth = 2; g.beginPath();
  for (j = 0; j <= 10; j++) { var u = j / 10 * q, w = sin(u * 8 + f * 10) * 4 * (1 - u); g.lineTo(t[0] + (x - t[0]) * u + w, t[1] - 8 + (y - 10 - t[1] + 8) * u); } g.stroke();
  dot(g, t[0] + (x - t[0]) * q, t[1] - 8 + (y - 10 - t[1] + 8) * q, 2.4, DR.redL, a); g.globalAlpha = 1;
} });
X.kind('dr_cape', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 등 뒤로 펼쳐지는 박쥐 날개 망토와 붉은 달
  var up = out(f * 3) * 1.5, a = f < 0.7 ? 0.9 : (1 - f) / 0.3 * 0.9, i;
  dot(g, x + 30, y - 40 * up, 9 * up, DR.moon, a * 0.85); dot(g, x + 27, y - 41 * up, 6 * up, DR.redL, a * 0.3);
  for (var s = -1; s <= 1; s += 2) { g.globalAlpha = a; g.fillStyle = DR.cape; pg(g, [[x, y - 18], [x + s * 18 * up, y - 34 * up], [x + s * 40 * up, y - 30 * up], [x + s * 34 * up, y - 18], [x + s * 40 * up, y - 8], [x + s * 26 * up, y - 6], [x + s * 22 * up, y + 2], [x, y - 2]]); g.fill();
    g.fillStyle = DR.capeIn; pg(g, [[x, y - 16], [x + s * 16 * up, y - 28 * up], [x + s * 30 * up, y - 24 * up], [x + s * 20 * up, y - 6], [x, y - 4]]); g.fill(); }
  g.globalAlpha = 1;
} });
function dracula(sid, big) {
  ult(sid, big, 'dracula', { col: DR.red, pose: 'rise', snd: 'dark',
    combo: { beats: [0.3, 0.55, 0.8], w: [1, 1, 1.3], k: big ? 1.29 : 1.38 },
    cast: function (c, B, L) { c.fx('dr_bats', { x: c.ux, y: c.uy, r: 46, lean: c.lite, dur: B[L] + 0.4 }); c.sfx('wind'); if (big) { c.fx('dr_cape', { x: c.ux, y: c.uy, dur: B[L] + 0.6 }); c.wash(DR.cape, 0.08, B[L] + 0.6); } },
    beat: function (c, i, last) {
      (c.ids || []).slice(0, c.lite ? 3 : 5).forEach(function (id) { var q = c.pos(id); if (q) c.fx('dr_drain', { x: c.ux, y: c.uy, tid: id, lx: q[0], ly: q[1], dur: 0.5 }); });
      c.hits(function (x, y) { c.burst(x, y - 0.4, [DR.redL, DR.red, DR.bat], last ? 5 : 3, { spd: 40, up: 20, life: 0.4 }); }, 8);
      c.sfx(last ? 'curse' : 'hit').shake(last ? (big ? 0.32 : 0.22) : 0.1); if (last) c.light(c.ux, c.uy, 50, DR.red, 0.7, 0.4);
    } });
}
dracula('w_dracula', false); dracula('w_dracula_x', true);
})();
