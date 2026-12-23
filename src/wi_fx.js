// 전민 2.17.0 「위인」 필살기 연출 (DS.skfx). 기본은 T4, 각성(_x)은 T5 (F.tier). 그림 조각은 fillRect 픽셀로만.
//   쓰는 순간 약점 · 기세 한 줄을 띄운다 (wi.js 의 u._wiK · u._wiT).
//   새 위인: 표의 sk.vfx 에 아래 V 의 열쇠를 적는다 (없으면 겨눔 꼴에 맞는 기본 연출 · line · area · self · all · one · multi).
//   첫 서른 명(wi_data.js)은 파일 뒤쪽의 HV 표(위인 id)가 먼저다: 사람마다 제 그림 조각 하나(wi_h_<id>)로 쌓기 · 맞음 · 남는 빛을 그린다. V 표는 그대로 남아 뒤 묶음과 기본 연출이 쓴다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx; if (!X || !X.reg || !DS.WI_LIST) return;
var GOLD = '#ffd870', WHITE = '#ffffff';
function rect(g, x, y, w, h, c) { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); }
// ── 그림 조각 ──
X.kind('wi_ship', { L: 1, draw: function (g, p, f, time, V, cx, cy) {      // 돛배 (x → x1 로 미끄러진다)
  var q = X.ease(Math.min(1, f / 0.7)), x = cx + ((p.x1 == null ? p.x : p.x1) - p.x) * 16 * q, y = cy - 4 + Math.sin(time * 6 + (p.sd || 0)) * 0.8, s = p.s || 1, d = p.flip ? -1 : 1;
  g.globalAlpha = X.env(f, 0.1, 0.25);
  rect(g, x - 6 * s, y + 2, 12 * s, 2, p.c2 || '#6a4a2a'); rect(g, x - 5 * s, y + 4, 10 * s, 1, '#3a2a1a');
  rect(g, x - 0.5, y - 7 * s, 1, 9 * s, '#3a2a1a');
  rect(g, x + d * 1, y - 6 * s, d * 4 * s, 5 * s, p.c || '#f0ece4'); rect(g, x - d * 4 * s, y - 5 * s, d * 3 * s, 4 * s, p.c || '#f0ece4');
  if (p.flag) rect(g, x, y - 8 * s, d * 3, 1.5, p.flag);
  g.globalAlpha = 1;
} });
X.kind('wi_bat', { L: 1, draw: function (g, p, f, time, V, cx, cy) {      // 박쥐 떼
  var n = p.n || 6, i, a, r;
  g.globalAlpha = X.env(f, 0.1, 0.3);
  for (i = 0; i < n; i++) { a = X.hs(i, p.sd || 1) * 6.28 + f * 5 * (i % 2 ? 1 : -1); r = 4 + (p.r || 20) * f * (0.5 + X.hs(i + 7, p.sd || 1) * 0.5);
    var x = cx + Math.cos(a) * r, y = cy - 6 + Math.sin(a) * r * 0.6, w = Math.sin(time * 30 + i) > 0 ? 2 : 1;
    rect(g, x - 1, y, 2, 1, p.c || '#1a1620'); rect(g, x - 1 - w, y - (w > 1 ? 1 : 0), w, 1, p.c || '#1a1620'); rect(g, x + 1, y - (w > 1 ? 1 : 0), w, 1, p.c || '#1a1620'); rect(g, x, y, 1, 1, p.c2 || '#c8303a'); }
  g.globalAlpha = 1;
} });
var GLYPH = [[0x1f, 0x01, 0x01, 0x01, 0x01], [0x10, 0x10, 0x10, 0x10, 0x1f], [0x0e, 0x11, 0x11, 0x11, 0x0e], [0x1f, 0x10, 0x1f, 0x10, 0x1f], [0x04, 0x04, 0x0a, 0x11, 0x11], [0x1f, 0x11, 0x11, 0x11, 0x1f], [0x04, 0x1f, 0x00, 0x0e, 0x11], [0x1f, 0x04, 0x04, 0x04, 0x04]];      // ㄱ ㄴ ㅇ ㄹ(닮은 꼴) ㅅ ㅁ ㅎ ㅜ(닮은 꼴)
X.kind('wi_glyph', { L: 1, draw: function (g, p, f, time, V, cx, cy) {      // 글자가 떨어진다
  var G = GLYPH[(p.gi || 0) % GLYPH.length], h = (p.h || 40) * (1 - X.ease(Math.min(1, f / 0.6))), x0 = cx - 5, y0 = cy - 10 - h, r, c;
  g.globalAlpha = f > 0.8 ? (1 - f) / 0.2 : 1;
  for (r = 0; r < 5; r++) for (c = 0; c < 5; c++) if (G[r] & (16 >> c)) { rect(g, x0 + c * 2, y0 + r * 2, 2, 2, p.c || GOLD); }
  g.globalAlpha = 1;
} });
X.kind('wi_feather', { L: 1, draw: function (g, p, f, time, V, cx, cy) {      // 깃털이 흩날린다
  var n = p.n || 5, i;
  g.globalAlpha = X.env(f, 0.05, 0.4);
  for (i = 0; i < n; i++) { var x = cx + (X.hs(i, p.sd || 3) - 0.5) * 30 + Math.sin(time * 3 + i) * 3, y = cy - 30 + f * 34 + X.hs(i + 3, p.sd || 3) * 8; rect(g, x, y, 1, 4, p.c || WHITE); rect(g, x - 1, y + 1, 1, 2, p.c2 || '#e8d8b0'); rect(g, x + 1, y + 1, 1, 2, p.c2 || '#e8d8b0'); }
  g.globalAlpha = 1;
} });
X.kind('wi_sword', { L: 1, draw: function (g, p, f, time, V, cx, cy) {      // 하늘에서 내리꽂히는 큰 칼
  var q = X.ease(Math.min(1, f / (p.at || 0.5))), y = cy - 6 - (p.h || 60) * (1 - q), s = p.s || 1;
  g.globalAlpha = f > 0.85 ? (1 - f) / 0.15 : 1;
  rect(g, cx - 1 * s, y - 22 * s, 3 * s, 20 * s, p.c || '#e8eef8'); rect(g, cx, y - 22 * s, 1 * s, 20 * s, WHITE);
  rect(g, cx - 4 * s, y - 2 * s, 9 * s, 2 * s, p.c2 || GOLD); rect(g, cx - 0.5 * s, y, 2 * s, 5 * s, '#5a3a2a'); rect(g, cx - 1 * s, y + 5 * s, 3 * s, 2 * s, p.c2 || GOLD);
  g.globalAlpha = 1;
} });
X.kind('wi_glider', { L: 1, draw: function (g, p, f, time, V, cx, cy) {      // 날틀이 지나간다
  var x = cx + ((p.x1 - p.x) * 16) * f, y = cy - 26 + ((p.y1 - p.y) * 16) * f;
  g.globalAlpha = X.env(f, 0.1, 0.2);
  rect(g, x - 9, y, 18, 1, '#6a4a2a'); rect(g, x - 8, y + 1, 7, 2, p.c || '#c8a070'); rect(g, x + 1, y + 1, 7, 2, p.c || '#c8a070'); rect(g, x - 1, y - 1, 2, 4, '#3a2a1a');
  g.globalAlpha = 1;
} });
X.kind('wi_flag', { L: 1, draw: function (g, p, f, time, V, cx, cy) {      // 높이 든 깃발
  var up = X.ease(Math.min(1, f / 0.3)), y = cy - 8 - 18 * up, w = Math.sin(time * 8) * 1.5;
  g.globalAlpha = X.env(f, 0.05, 0.25);
  rect(g, cx, y, 1, 22, '#7a5434'); rect(g, cx - 10, y + 1, 10, 7 + w, p.c || '#f2eee4'); rect(g, cx - 6, y + 3, 2, 3, p.c2 || GOLD); rect(g, cx - 10, y + 1, 10, 1, p.c2 || GOLD);
  g.globalAlpha = 1;
} });
// ── 공통 ──
function con(c) {
  var u = c.u; if (!u || !u._wiT || u._wiS !== c.id) return;
  var k = u._wiK || 1, t = (k >= 1.05 ? '▲ ' : k <= 0.95 ? '▼ ' : '') + u._wiT;
  c.float(c.ux, c.uy - 0.6, t, k >= 1.05 ? GOLD : k <= 0.95 ? '#9ab4d8' : '#e8e2d0', { life: 1.1 });
}
function rise(c, col, grand) { c.dim(grand ? 1.4 : 1.0).castPose(col).light(c.ux, c.uy, 30, col, 0.6, 0.5); if (grand) c.ghost(0, 0, GOLD, 0.4, 0.4); }
function impact(c, x, y, A, B, r, snd, grand) {
  c.fx('shock', { x: x, y: y, r: r || 30, c: A, c2: B, w: 2, dur: 0.45 });
  if (grand) c.fx('shock', { x: x, y: y, r: (r || 30) * 1.5, c: GOLD, w: 1, dur: 0.6, d: 0.08, thin: 1 });
  c.burst(x, y - 0.2, [A, B, WHITE], grand ? 16 : 12, { spd: 50, life: 0.4 });
  c.light(x, y, 34, A, 0.7, 0.35).shake(grand ? 0.34 : 0.26).flash(A, grand ? 0.09 : 0.07).boom(snd || 'boom');
}
function lineHit(c, A, B, snd, grand, piece) {
  var n = 0; c.each(function (x, y, i, d) { c.at(Math.min(0.4, d * 0.05), function () { c.burst(x, y - 0.2, [A, B, WHITE], 3, { spd: 30, life: 0.3 }); c.ring(x, y, 8, A, { w: 2, dur: 0.3 }); if (piece) piece(x, y, i); }); n++; }, 10);
  c.fx('beam', { x0: c.ux, y0: c.uy, x1: c.cx + c.dx * 1.5, y1: c.cy + c.dy * 1.5, w: grand ? 6 : 4, c: A, c2: WHITE, dur: 0.4 });
  c.streak(grand ? 8 : 6, c.ang, B, 0.5, 0.25);
  c.light(c.cx, c.cy, 34, A, 0.7, 0.35).shake(grand ? 0.32 : 0.24).flash(A, 0.07).boom(snd || 'charge');
}
function allyGlow(c, A, B, snd, grand) {
  c.hits(function (x, y, i) { c.at(i * 0.04, function () { c.fx('column', { x: x, y: y, w: 6, h: 40, c: A, a: 0.5, dur: 0.6 }); c.burst(x, y - 0.4, [A, B, WHITE], 3, { up: 30, grav: -10, spd: 8, life: 0.6 }); }); }, 10);
  c.fx('shock', { x: c.ux, y: c.uy, r: grand ? 60 : 46, c: A, c2: B, w: 2, dur: 0.6 });
  c.light(c.ux, c.uy, 36, A, 0.7, 0.5).flash(A, 0.06).wash(A, grand ? 0.08 : 0.06, 0.7).boom(snd || 'holy');
}
// 쓰는 이 → 대상 한 칼
function oneHit(c, A, B, snd, grand) { c.lunge(c.dx, c.dy); c.fx('arc', { x: c.cx, y: c.cy, r: 12, a0: c.ang - 1.2, sw: 2.4, w: 3, c: A, c2: WHITE, dur: 0.3 }); impact(c, c.cx, c.cy, A, B, 26, snd || 'slash', grand); }
// ── 위인마다 ──
var V = {
  kim: { cast: function (c, gr) { rise(c, '#e8c060', gr); c.pose('back', 0.3, 3); }, beat: function (c, i, l, gr) { lineHit(c, '#e8c060', '#a8303a', 'charge', gr); } },
  jeanne: { cast: function (c, gr) { rise(c, '#f6e6a0', gr); c.fx('wi_flag', { x: c.ux, y: c.uy, c: '#f2eee4', c2: GOLD, dur: 1.4 }); }, beat: function (c, i, l, gr) { allyGlow(c, '#f6e6a0', '#5a8ad0', 'shout', gr); } },
  musashi: { cast: function (c, gr) { rise(c, '#e8eef8', gr); c.pose('back', 0.16, 3); }, beat: function (c, i, l, gr) { c.lunge(c.dx, c.dy); c.fx('arc', { x: c.cx, y: c.cy, r: 13, a0: i ? 0.4 : -2.6, sw: 2.6, w: 3, c: '#e8eef8', c2: WHITE, dur: 0.24 }); c.shape({ k: 'slash', x: c.cx, y: c.cy, dur: 0.2, c: WHITE }); c.light(c.cx, c.cy, 26, '#e8eef8', 0.6, 0.2).shake(0.2).boom('slash'); if (l) { c.fx('crack', { x: c.cx, y: c.cy, r: 12, n: 4, c: '#e8eef8', dur: 1.2 }); if (gr) c.ghost(-c.dx * 0.6, -c.dy * 0.6, '#e8eef8', 0.3, 0.4); } } },
  gwang: { cast: function (c, gr) { rise(c, '#e2b848', gr); c.pose('hop', 0.3, 5); }, beat: function (c, i, l, gr) { c.fx('crack', { x: c.ux, y: c.uy, r: 24, n: 7, c: '#e2b848', dur: 1.4 }); impact(c, c.ux, c.uy, '#e2b848', '#8a2e2e', 44, 'quakeHit', gr); c.streak(6, -1.57, GOLD, 0.5, 0.25); } },
  napoleon: { cast: function (c, gr) { rise(c, '#5a7ad0', gr); }, mark: function (c, e) { c.fx('sigil', { x: c.cx, y: c.cy, r: 26, sides: 0, c: '#5a7ad0', dur: e.dur + 0.2 }); for (var k = 0; k < 3; k++) c.fx('drop', { x: c.cx + (k - 1) * 1.2, y: c.cy + (k % 2 ? 0.6 : -0.4), h: 70, sx: -30, head: 'rock', s: 1, c: '#3a3a44', dur: e.dur, d: 0 }); }, beat: function (c, i, l, gr) { c.fx('crack', { x: c.cx, y: c.cy, r: 22, n: 6, c: '#ffb060', dur: 1.4 }); c.fx('stain', { x: c.cx, y: c.cy, r: 22, c: '#3a2a2a', dur: 1.8 }); impact(c, c.cx, c.cy, '#ffb060', '#5a7ad0', 40, 'meteorHit', gr); } },
  alex: { cast: function (c, gr) { rise(c, '#e8c050', gr); }, beat: function (c, i, l, gr) { c.fx('arc', { x: c.cx, y: c.cy, r: 16, a0: -2.2, sw: 2.8, w: 4, c: '#e8c050', c2: WHITE, dur: 0.3 }); c.fx('crack', { x: c.cx, y: c.cy, r: 14, n: 5, c: '#e8c050', dur: 1.2 }); impact(c, c.cx, c.cy, '#e8c050', '#7a2a5a', 30, 'slash', gr); } },
  davinci: { cast: function (c, gr) { rise(c, '#c8a070', gr); c.fx('wi_glider', { x: c.ux, y: c.uy, x1: c.cx, y1: c.cy, c: '#c8a070', dur: 0.8 }); }, beat: function (c, i, l, gr) { c.fx('drop', { x: c.cx, y: c.cy, h: 40, head: 'meteor', s: 1, c: '#ff8a3a', dur: 0.2 }); c.fx('stain', { x: c.cx, y: c.cy, r: 22, c: '#4a2a1a', dur: 1.6 }); impact(c, c.cx, c.cy, '#ff8a3a', '#c8a070', 36, 'fireRoar', gr); } },
  icarus: { cast: function (c, gr) { rise(c, '#ffd060', gr); c.pose('rise', 0.4, 6); c.burst(c.ux, c.uy - 0.2, ['#ff8a3a', '#ffd060', WHITE], 10, { spd: 50, life: 0.4 }); }, beat: function (c, i, l, gr) { c.fx('column', { x: c.cx, y: c.cy, w: 10, h: 60, c: '#ffd060', a: 0.7, dur: 0.5 }); c.burst(c.cx, c.cy - 0.2, ['#ff8a3a', '#ffd060', WHITE], 12, { spd: 60, life: 0.45 }); impact(c, c.cx, c.cy, '#ffd060', '#ff8a3a', 32, 'starFall', gr); } },
  hong: { cast: function (c, gr) { rise(c, '#aab2c2', gr); }, beat: function (c, i, l, gr) { c.hits(function (x, y, k) { c.at(k * 0.07, function () { c.ghost(x - c.ux, y - c.uy, '#aab2c2', 0.25, 0.5); c.shape({ k: 'slash', x: x, y: y, dur: 0.18, c: WHITE }); c.burst(x, y - 0.2, ['#aab2c2', WHITE], 3, { spd: 30, life: 0.3 }); }); }, 8); c.streak(6, 0, '#aab2c2', 0.4, 0.25); c.light(c.ux, c.uy, 26, '#aab2c2', 0.5, 0.3).shake(0.2).boom('swoosh'); } },
  yi: { cast: function (c, gr) { rise(c, '#4aa8d8', gr); for (var k = -1; k <= 1; k++) c.fx('wi_ship', { x: c.ux - c.dx * 1 + c.dy * k * 1.2, y: c.uy - c.dy + c.dx * k * 1.2, x1: c.ux + c.dx * 2 + c.dy * k * 1.6, flip: c.dx < 0, c: '#f0ece4', flag: '#c8302e', s: 1, dur: 1.6, sd: k }); }, beat: function (c, i, l, gr) { lineHit(c, '#4aa8d8', '#c8302e', i ? 'boom' : 'water', gr, function (x, y) { c.spray(x, y, ['#bfe8ff', WHITE], 2, -1.57, 0.6, { spd: 30, grav: 60, life: 0.4 }); }); } },
  nelson: { cast: function (c, gr) { rise(c, '#8a6ac0', gr); c.fx('sigil', { x: c.cx, y: c.cy, r: 28, sides: 0, c: '#8a6ac0', dur: 1.2 }); }, beat: function (c, i, l, gr) { c.fx('drop', { x: c.cx + (i - 1) * 0.8, y: c.cy, h: 70, sx: -24, head: 'rock', s: 1.4, c: '#5a4a44', dur: 0.15 }); impact(c, c.cx + (i - 1) * 0.8, c.cy, '#ffb060', '#8a6ac0', 28, 'boom', gr && l); } },
  jang: { cast: function (c, gr) { rise(c, '#4ac0c8', gr); c.fx('wi_ship', { x: c.ux - 1, y: c.uy, x1: c.ux + 1, c: '#f0e0b0', flag: '#3a6aa8', s: 1.2, dur: 1.6 }); }, beat: function (c, i, l, gr) { allyGlow(c, '#4ac0c8', '#f0e0b0', 'water', gr); } },
  guan: { cast: function (c, gr) { rise(c, '#4ac06a', gr); c.pose('back', 0.32, 3); }, beat: function (c, i, l, gr) { c.fx('arc', { x: c.ux + c.dx * 2, y: c.uy + c.dy * 2, r: 30, a0: c.ang - 1.4, sw: 2.8, w: 5, c: '#4ac06a', c2: WHITE, dur: 0.35 }); lineHit(c, '#4ac06a', '#e8eef8', 'slash', gr); } },
  zhao: { cast: function (c, gr) { rise(c, '#e8eef8', gr); c.pose('back', 0.28, 3); }, beat: function (c, i, l, gr) { c.ghost(-c.dx, -c.dy, '#e8eef8', 0.3, 0.5); lineHit(c, '#e8eef8', '#5a8ad0', 'charge', gr); } },
  leo: { cast: function (c, gr) { rise(c, '#c8903a', gr); c.pose('sink', 0.3, 3); }, beat: function (c, i, l, gr) { c.fx('dome', { x: c.ux, y: c.uy, r: gr ? 40 : 32, c: '#c8903a', a: 0.5, dur: 1.4 }); c.fx('shield', { x: c.ux, y: c.uy - 0.2, s: 1.2, tower: 1, rise: 1, c: '#b8282e', c2: '#e8c050', dur: 1.0 }); allyGlow(c, '#c8903a', '#b8282e', 'shieldUp', gr); } },
  genghis: { cast: function (c, gr) { rise(c, '#8ab0d8', gr); }, beat: function (c, i, l, gr) { c.hits(function (x, y, k) { c.at(k * 0.06, function () { c.fx('orb', { x: c.ux, y: c.uy, x1: x, y1: y, h: 18, s: 1, c: '#e8e2d0', dur: 0.2 }); c.at(0.2, function () { c.burst(x, y - 0.2, ['#8ab0d8', WHITE], 3, { spd: 30, life: 0.3 }); }); }); }, 8); c.streak(6, c.ang, '#8ab0d8', 0.5, 0.25); c.light(c.ux, c.uy, 26, '#8ab0d8', 0.5, 0.3).boom('arrow'); } },
  robin: { cast: function (c, gr) { rise(c, '#6ab05a', gr); c.pose('back', 0.2, 2); }, beat: function (c, i, l, gr) { c.fx('orb', { x: c.ux, y: c.uy, x1: c.cx, y1: c.cy, h: 10, s: 1, c: '#c8302e', dur: 0.18 }); c.at(0.18, function () { impact(c, c.cx, c.cy, '#6ab05a', '#c8302e', 22, 'arrow', gr); c.fx('wi_feather', { x: c.cx, y: c.cy, n: 3, c: '#c8302e', c2: '#e8a0a0', dur: 0.8 }); }); }, chain: function (c, a, b) { c.line(a[0], a[1], b[0], b[1], '#6ab05a', { dur: 0.2, w: 1 }); } },
  jangy: { cast: function (c, gr) { rise(c, '#ff8a3a', gr); }, mark: function (c, e) { c.fx('sigil', { x: c.cx, y: c.cy, r: 24, sides: 0, c: '#ff8a3a', dur: e.dur + 0.6 }); for (var k = 0; k < 5; k++) c.fx('orb', { x: c.ux, y: c.uy, x1: c.cx + c.rnd(1.4), y1: c.cy + c.rnd(1.4), h: 40, head: 'ember', s: 1, c: '#ff8a3a', dur: e.dur, d: k * 0.05 }); }, beat: function (c, i, l, gr) { c.burst(c.cx + c.rnd(1), c.cy + c.rnd(1), ['#ff8a3a', '#ffd060', WHITE], 6, { spd: 40, life: 0.3 }); c.light(c.cx, c.cy, 30, '#ff8a3a', 0.6, 0.25).boom('emberPop'); if (l) impact(c, c.cx, c.cy, '#ff8a3a', '#ffd060', 36, 'fireRoar', gr); } },
  wukong: { cast: function (c, gr) { rise(c, '#e2b848', gr); c.fx('cloud', { x: c.ux, y: c.uy, hgt: 4, w: 20, c: '#f4efe2', dur: 1.2 }); }, beat: function (c, i, l, gr) { c.fx('arc', { x: c.ux, y: c.uy, r: 20, a0: 0, sw: 6.28, w: 4, c: '#c0302a', c2: '#e2b848', dur: 0.4 }); impact(c, c.ux, c.uy, '#e2b848', '#c0302a', 36, 'whirl', gr); c.burst(c.ux, c.uy - 0.4, ['#c8903a', '#e2b848'], 8, { spd: 40, life: 0.5 }); } },
  seosan: { cast: function (c, gr) { rise(c, '#e8d8a0', gr); c.pose('sink', 0.3, 2); }, beat: function (c, i, l, gr) { c.fx('sigil', { x: c.ux, y: c.uy, r: 32, sides: 8, c: '#a8302a', dur: 1.2 }); allyGlow(c, '#e8d8a0', '#a8302a', 'chant', gr); } },
  wusong: { cast: function (c, gr) { rise(c, '#e8a040', gr); }, beat: function (c, i, l, gr) { c.lunge(c.dx, c.dy); c.shape({ k: 'impact', x: c.cx, y: c.cy, dur: 0.2, c: WHITE, r: 8 }); c.burst(c.cx, c.cy - 0.2, ['#e8a040', WHITE], 5, { spd: 40, life: 0.25 }); c.shake(0.18).boom('punch'); if (l) impact(c, c.cx, c.cy, '#e8a040', '#c8402a', 30, 'quakeHit', gr); } },
  heojun: { cast: function (c, gr) { rise(c, '#7ad0a0', gr); c.fx('book', { x: c.ux, y: c.uy, hgt: 18, c: '#7ad0a0', dur: 1.2 }); }, beat: function (c, i, l, gr) { allyGlow(c, '#7ad0a0', '#e8e0d0', 'heal', gr); } },
  night: { cast: function (c, gr) { rise(c, '#ffd880', gr); c.fx('star', { x: c.ux, y: c.uy - 0.6, s: 2, c: '#ffd880', dur: 1.2 }); }, beat: function (c, i, l, gr) { allyGlow(c, '#ffd880', '#f0f0f4', 'heal', gr); } },
  huatuo: { cast: function (c, gr) { rise(c, '#b8d070', gr); }, beat: function (c, i, l, gr) { c.fx('cloud', { x: c.ux, y: c.uy, hgt: 0, w: 36, c: '#d0e0a0', dur: 1.4 }); c.fx('stain', { x: c.ux, y: c.uy, r: 32, c: '#8aa060', dur: 1.6 }); impact(c, c.ux, c.uy, '#b8d070', '#6a5a3a', 40, 'holy', gr); } },
  sejong: { cast: function (c, gr) { rise(c, GOLD, gr); c.fx('book', { x: c.ux, y: c.uy, hgt: 18, c: '#c0303a', dur: 1.0 }); for (var k = 0; k < (gr ? 7 : 5); k++) c.fx('wi_glyph', { x: c.cx + c.rnd(1.6), y: c.cy + c.rnd(1.4), gi: k, h: 50, c: k % 2 ? GOLD : WHITE, dur: 0.9, d: k * 0.04 }); }, beat: function (c, i, l, gr) { impact(c, c.cx, c.cy, GOLD, '#c0303a', 36, 'runeTick', gr); c.fx('sigil', { x: c.cx, y: c.cy, r: 26, sides: 4, c: GOLD, dur: 1.0 }); } },
  zhuge: { cast: function (c, gr) { rise(c, '#ff8a3a', gr); c.pose('back', 0.24, 2); }, beat: function (c, i, l, gr) { c.fx('cone', { x: c.ux, y: c.uy, a: c.ang, spread: 0.5, len: 70, c: '#9fd8e0', c2: WHITE, dur: 0.5 }); lineHit(c, '#ff8a3a', '#ffd060', 'fireRoar', gr, function (x, y) { c.shape({ k: 'flame', x: x, y: y, dur: 0.4, c: '#ff8a3a' }); }); } },
  merlin: { cast: function (c, gr) { rise(c, '#c8e8ff', gr); }, mark: function (c, e, gr) { c.fx('sigil', { x: c.cx, y: c.cy, r: 18, sides: 0, c: '#b080ff', dur: e.dur + 0.2 }); c.fx('orb', { x: c.ux, y: c.uy, x1: c.cx, y1: c.cy, h: 10, s: gr ? 2.6 : 2, c: '#a060f0', dur: e.dur }); }, beat: function (c, i, l, gr) { c.fx('crack', { x: c.cx, y: c.cy, r: 16, n: 6, c: '#b080ff', dur: 1.4 }); impact(c, c.cx, c.cy, '#b080ff', '#5a3a8a', 32, 'thunderBig', gr); } },
  dracula: { cast: function (c, gr) { rise(c, '#a8202a', gr); }, beat: function (c, i, l, gr) { c.fx('wi_bat', { x: c.ux, y: c.uy, n: gr ? 10 : 7, r: 30, dur: 1.0 }); c.fx('stain', { x: c.ux, y: c.uy, r: 30, c: '#4a0a14', dur: 1.6 }); impact(c, c.ux, c.uy, '#a8202a', '#1a1620', 40, 'dark', gr); } },
  faust: { cast: function (c, gr) { rise(c, '#c8303a', gr); }, beat: function (c, i, l, gr) { c.fx('sigil', { x: c.cx, y: c.cy, r: 28, sides: 5, skip: 2, c: '#c8303a', dur: 1.2 }); c.fx('stain', { x: c.cx, y: c.cy, r: 26, c: '#5a1a2a', dur: 1.6 }); impact(c, c.cx, c.cy, '#c8303a', '#7a4ac0', 36, 'curse', gr); } },
  nostra: { cast: function (c, gr) { rise(c, '#c8b8ff', gr); }, mark: function (c, e) { c.fx('sigil', { x: c.cx, y: c.cy, r: 26, sides: 6, skip: 2, c: '#c8b8ff', dur: e.dur + 0.2 }); for (var k = 0; k < 3; k++) c.fx('column', { x: c.cx + (k - 1) * 0.9, y: c.cy + (k % 2 ? 0.5 : -0.4), w: 12, h: 70, c: '#1a1424', a: 0.75, dur: e.dur + 0.3 }); }, beat: function (c, i, l, gr) { c.fx('stain', { x: c.cx, y: c.cy, r: 30, c: '#1a1424', dur: 1.4 }); impact(c, c.cx, c.cy, '#6a4a9a', '#1a1424', 40, 'curse', gr); } }
};
DS.WI_VFX = V;
DS.WI_FXH = { con: con, rise: rise, impact: impact, lineHit: lineHit, allyGlow: allyGlow, oneHit: oneHit, rect: rect, fallback: fallback };      // 2.18: wi_fx2.js 가 같은 도구로 연출을 더한다
function fallback(S) { return S.tg === 'dir' ? 'kim' : S.tg === 'tile' ? 'napoleon' : S.tg === 'multi' ? 'genghis' : S.tg === 'enemy' ? 'alex' : S.area === 'all' ? 'jeanne' : 'gwang'; }
// ───────── 첫 서른 명의 제 그림 ─────────
//   위의 V 표와 그림 조각은 그대로 둔다: wi_fx2 · wi_fx3 가 빌려 쓰고, 열쇠가 없는 위인의 기본 연출이기도 하다.
//   첫 서른 명만 아래 HV 표(위인 id)로 간다. 그림 조각은 위인마다 하나(X.kind 'wi_h_<id>')이고 p.m 으로 장면(쌓기 · 맞음 · 남는 빛)을 고른다.
//   조각은 제 시계(f)만 읽는다: 멈춤과 배속을 따른다. 움직임 줄이기(p.still)는 한 장면(p.sf)으로 멈추고, 가볍게(p.lean)는 낱개를 줄인다.
//   각성(p.up)은 크기(s)와 빛깔(c[1])만 바뀐다. 조각 수는 그대로다. 피해 · 거리 · 소리 · 글은 건드리지 않는다.
var K = '#1b1626', PI = Math.PI, T2 = PI * 2, sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, rnd = Math.round, hs = X.hs, ease = X.ease;
function u01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
function sg(f, a, b) { return u01((f - a) / (b - a)); }      // f 가 a 에서 b 로 가는 동안 0 → 1
function Bx(g, x, y, w, h, col) { rect(g, x - 1, y - 1, w + 2, h + 2, K); rect(g, x, y, w, h, col); }      // 테를 두른 네모 (밝은 땅에서도 읽힌다)
function fr(g, x, d, o, y, w, h, col, ol) { var l = d > 0 ? x + o : x - o - w; if (ol) rect(g, l - 1, y - 1, w + 2, h + 2, K); rect(g, l, y, w, h, col); }      // 보는 쪽(d)에 맞춰 뒤집는 네모
function spark(g, x, y, r, col) { rect(g, x - r, y, r * 2 + 1, 1, col); rect(g, x, y - r, 1, r * 2 + 1, col); rect(g, x - 1, y - 1, 3, 3, WHITE); }
function ringD(g, x, y, rx, ry, n, w, col, ph) { for (var i = 0; i < n; i++) { var a = i * T2 / n + (ph || 0); rect(g, x + cos(a) * rx - w / 2, y + sin(a) * ry - w / 2, w, w, col); } }
function dots(g, x0, y0, x1, y1, n, w, col) { for (var i = 0; i < n; i++) { var t = n > 1 ? i / (n - 1) : 0; rect(g, x0 + (x1 - x0) * t - w / 2, y0 + (y1 - y0) * t - w / 2, w, w, col); } }
function odots(g, x0, y0, x1, y1, n, w, col) { dots(g, x0, y0, x1, y1, n, w + 2, K); dots(g, x0, y0, x1, y1, n, w, col); }
// 둥근 덩이. 줄 수는 크기와 상관없이 일곱까지다 (각성해 커져도 그리는 수가 같다).
function disc(g, x, y, r, col) {
  r = max(1, r); var n = r < 3.5 ? rnd(r) * 2 + 1 : 7, h = (r * 2 + 1) / n, i, m, w; x = rnd(x); y = rnd(y);
  for (i = 0; i < n; i++) { m = -r - .5 + (i + .5) * h; w = rnd(Math.sqrt(max(0, r * r - m * m) + r * .6)); var t0 = rnd(-r - .5 + i * h), t1 = rnd(-r - .5 + (i + 1) * h); rect(g, x - w, y + t0, w * 2 + 1, max(1, t1 - t0), col); }      // 줄이 겹치지 않게 (비치는 빛깔에 줄무늬가 생기지 않는다)
}
function odisc(g, x, y, r, col) { disc(g, x, y, r + 1, K); disc(g, x, y, r, col); }
// (x, y) 에서 (ux, uy) 쪽으로 뻗는 곧은 막대 (가로나 세로 · 직선 기술용)
function bar(g, x, y, ux, uy, len, th, col, ol) {
  var hz = abs(ux) >= abs(uy), d = hz ? (ux < 0 ? -1 : 1) : (uy < 0 ? -1 : 1), w = hz ? len : th, h = hz ? th : len, l = hz ? (d > 0 ? x : x - len) : x - th / 2, t = hz ? y - th / 2 : (d > 0 ? y : y - len);
  if (ol) rect(g, l - 1, t - 1, w + 2, h + 2, K);
  rect(g, l, t, w, h, col);
}
// 글자 그림. 숫자는 빛깔 차례. 같은 빛깔이 이어진 가로줄은 한 번에 그린다.
function stamp(g, rows, c, x, y, z, flip) {
  var dx = flip ? -z : z, left = x - rows[0].length * dx / 2, top = y - rows.length * z / 2, i, j, k, row;
  for (i = 0; i < rows.length; i++) { row = rows[i];
    for (j = 0; j < row.length; j = k) { for (k = j + 1; k < row.length && row[k] === row[j]; k++) {} if (row[j] !== '.') rect(g, flip ? left + k * dx : left + j * dx, top + i * z, (k - j) * z, z, c[row.charCodeAt(j) - 48]); } }
}
// 화살: (x, y) 가 촉, (ux, uy) 가 나는 쪽
function arrow(g, x, y, ux, uy, len, shaft, head, fletch) {
  var i, k, n = max(3, rnd(len / 2)), px = -uy * 2, py = ux * 2;
  for (k = -1; k <= 1; k += 2) rect(g, x - ux * len + px * k - 2, y - uy * len + py * k - 2, 4, 4, K);
  rect(g, x - 2, y - 2, 5, 5, K); rect(g, x + ux * 3 - 2, y + uy * 3 - 2, 4, 4, K);
  for (i = 1; i <= n; i++) rect(g, x - ux * i * 2 - 1, y - uy * i * 2 - 1, 2, 2, shaft);
  for (k = -1; k <= 1; k += 2) rect(g, x - ux * len + px * k - 1, y - uy * len + py * k - 1, 2, 2, fletch);
  rect(g, x - 1, y - 1, 3, 3, head); rect(g, x + ux * 3 - 1, y + uy * 3 - 1, 2, 2, head);
}
var HV = {};
// id, [으뜸, 어두운, 곁, 각성한 으뜸, 그 사람만의 빛깔 …], 그리기(g, p, f, x, y, s, c, A)  c = [테, 으뜸, 어두운, 곁, 흰, 그 사람만의 빛깔 …] · A = 지금의 세기
function piece(id, cols, draw) {
  var ink = [K, cols[0], cols[1], cols[2], WHITE].concat(cols.slice(4)), hot = ink.slice();
  hot[1] = cols[3];
  X.kind('wi_h_' + id, { L: 1, draw: function (g, p, f, time, view, x, y) {
    var a = X.env(f, p.ein || .06, p.eout || .22);
    g.globalAlpha = a;
    draw(g, p, p.still ? (p.sf || .5) : f, x, y, p.up ? 1.25 : 1, p.up ? hot : ink, a);
    g.globalAlpha = 1;
  } });
}
// 조각 하나를 낸다: m 장면 · (x, y) 칸 · o 는 dur · d · sf(멈춘 장면) · L(겹) 같은 것. bx · by = 쓰는 이까지, tx · ty = 겨눈 곳까지 (픽셀)
function put(c, id, m, x, y, gr, o) {
  o = o || {}; o.x = x; o.y = y; o.m = m; o.up = gr; o.still = c.calm; o.lean = c.lite; o.dx = c.dx; o.dy = c.dy;
  o.bx = (c.ux - x) * 16; o.by = (c.uy - y) * 16; o.tx = (c.cx - x) * 16; o.ty = (c.cy - y) * 16; o.reach = max(1, c.tiles.length) * 16 - 2;
  return c.fx('wi_h_' + id, o);
}

// ── 보병 ──
// 김유신. 고리 자루 큰 칼이 길을 가르고, 갈린 자리에 세 나라의 깃발이 섰다가 한 빛이 된다.
piece('kimyusin', ['#e8c060', '#a8303a', '#fff0b0', '#ffe9a0', '#b8c0d0', '#3a6fc8', '#6a4a2a'], function (g, p, f, x, y, s, c) {
  var L = min(92, p.reach), ux = p.dx, uy = p.dy, hz = abs(ux) >= abs(uy), i, q, l;
  if (p.m) {
    q = ease(sg(f, 0, .22)); l = L * q;
    if (l > 2) { bar(g, x, y + 6, ux, uy, l, 4, c[1]); bar(g, x, y + 6, ux, uy, l, 2, K); if (f < .5) bar(g, x + ux * max(0, l - 10), y + 6, ux, uy, min(l, 10), 2, WHITE); }
    for (i = 0; i < 3; i++) {
      var r = ease(sg(f, .08 + i * .07, .3 + i * .07)), a = L * (i + 1) / 3.6, w = i % 2 ? 9 : -9, px = x + ux * a - uy * w, py = y + 5 + uy * a + ux * w, h = rnd(13 * r * s);
      if (h < 2) continue;
      Bx(g, px, py - h, 1, h, c[7]);
      Bx(g, px + 1, py - h, 6, 4, f > .6 ? c[1] : i === 0 ? c[2] : i === 1 ? c[6] : c[3]);
      rect(g, px + 1, py - h, 6, 1, f > .6 ? WHITE : c[3]);
    }
    return;
  }
  q = ease(sg(f, 0, .5)); l = L * q + 6;
  var len = rnd(28 * s), bx = x + ux * l, by = y - 5 + uy * l, tx = bx - ux * len, ty = by - uy * len;
  for (i = 1; i <= 3; i++) bar(g, tx - ux * (12 + i * 11) - uy * (i % 2 ? 5 : -5), ty - uy * (12 + i * 11) + ux * (i % 2 ? 5 : -5), ux, uy, 9, 1, i % 2 ? c[1] : c[3]);
  bar(g, tx, ty, ux, uy, len, 4, c[5], 1); bar(g, tx - (hz ? 0 : 1), ty - (hz ? 1 : 0), ux, uy, len, 1, WHITE);
  bar(g, bx, by, ux, uy, 3, 2, c[5], 1);
  Bx(g, tx - (hz ? 1 : 5), ty - (hz ? 5 : 1), hz ? 2 : 10, hz ? 10 : 2, c[1]);
  bar(g, tx - ux * 7, ty - uy * 7, ux, uy, 6, 2, c[7], 1);
  Bx(g, tx - ux * 11 - 3, ty - uy * 11 - 3, 6, 6, c[1]); rect(g, tx - ux * 11 - 1, ty - uy * 11 - 1, 2, 2, K);
  if (q >= 1) spark(g, bx + ux * 3, by + uy * 3, rnd(5 * s), c[3]);
});
HV.kimyusin = { cast: function (c, gr) { rise(c, '#e8c060', gr); c.pose('back', 0.3, 3); },
  beat: function (c, i, l, gr) { put(c, 'kimyusin', 1, c.ux, c.uy, gr, { dur: 1.5, sf: .7 }); put(c, 'kimyusin', 0, c.ux, c.uy, gr, { dur: .55, sf: .6 }); lineHit(c, '#e8c060', '#a8303a', 'charge', gr); } };
// 잔 다르크. 제비꼬리 흰 깃발이 높이 서서 나부끼고 빛살이 내린다. 아군 머리 위에도 작은 깃발이 선다.
piece('jeanne', ['#f6e6a0', '#5a8ad0', '#ffd870', '#ffffff', '#f2eee4', '#7a5434', '#c8ccd8'], function (g, p, f, x, y, s, c, A) {
  var i, t = f * p.dur;
  if (p.m) {
    var r = ease(sg(f, 0, .25)), py = y - 12 - 5 * r;
    ringD(g, x, y + 5, 8 * r, 4 * r, 8, 2, c[3], t * 2);
    Bx(g, x - 3, py - 7, 1, 8, c[6]); Bx(g, x - 2, py - 7, 6, 4, c[5]); rect(g, x - 2, py - 6, 6, 1, c[2]); rect(g, x - 3, py - 9, 1, 1, c[3]);
    return;
  }
  var d = p.dx < 0 ? -1 : 1, H = rnd(36 * s * ease(sg(f, 0, .18))), px = x + d * 6, top = y + 4 - H, ch = rnd(12 * s), n = 10, j;
  if (H < 6) return;
  if (f > .15) {      // 빛살
    g.globalAlpha = A * .5;
    var Lr = 44 * s * sg(f, .15, .4);
    for (j = 0; j < 5; j++) { var a = PI / 2 + (j - 2) * .42 + sin(t * 2) * .05; dots(g, px + cos(a) * 8, top + sin(a) * 8, px + cos(a) * Lr, top + sin(a) * Lr, 5, 2, j % 2 ? c[1] : c[3]); }
    g.globalAlpha = A;
  }
  Bx(g, px, top, 1, H, c[6]);
  for (i = 0; i < n; i++) {      // 천: 두 칸 너비의 세로줄이 물결친다. 끝 세 줄은 제비꼬리
    var wy = rnd(sin(t * 9 - i * .8) * (i / 9) * 2.5), tail = max(0, i - 6);
    fr(g, px, -d, i * 2, top + wy - 1, 2, ch + 2, K);
    fr(g, px, -d, i * 2, top + wy, 2, ch, i % 3 === 2 ? c[7] : c[5]);
    fr(g, px, -d, i * 2, top + wy, 2, 1, c[3]);
    fr(g, px, -d, i * 2, top + wy + rnd(ch * .55), 2, 1, c[2]);
    if (tail) fr(g, px, -d, i * 2, top + wy + rnd(ch / 2) - tail, 2, tail * 2, K);
  }
  fr(g, px, -d, n * 2, top + rnd(sin(t * 9 - 7.2) * 2.5), 1, ch, K);
  spark(g, px, top - 2, 3, c[3]);
});
HV.jeanne = { cast: function (c, gr) { rise(c, '#f6e6a0', gr); put(c, 'jeanne', 0, c.ux, c.uy, gr, { dur: 1.7, sf: .45 }); },
  beat: function (c, i, l, gr) { allyGlow(c, '#f6e6a0', '#5a8ad0', 'shout', gr); c.hits(function (x, y, k) { if (abs(x - c.ux) + abs(y - c.uy) > .5) put(c, 'jeanne', 1, x, y, gr, { dur: 1.3, d: .1 + k * .05 }); }, c.lite ? 3 : 6); } };
var FIVE = ['#c8a070', '#5a9ae0', '#ff8a3a', '#7ad0a0', '#b080ff'];
// 무사시. 긴 칼과 짧은 칼이 엇갈려 베고, 벤 자리에 다섯 고리(땅 · 물 · 불 · 바람 · 하늘)가 퍼진다.
piece('musashi', ['#e8eef8', '#8a6a4a', '#e8c050', '#fff6c0', '#c8a070', '#5a9ae0', '#ff8a3a', '#7ad0a0', '#b080ff'], function (g, p, f, x, y, s, c, A) {
  var i, j;
  if (p.m === 2) {
    for (i = 0; i < 5; i++) { var u = ease(sg(f, i * .08, i * .08 + .2)), a5 = -PI / 2 + i * T2 / 5, r5 = (8 + 9 * u) * s; if (u > 0) Bx(g, x + cos(a5) * r5 - 1, y - 4 + sin(a5) * r5 * .8 - 1, 3, 3, c[5 + i]); }
    if (f < .45) { g.globalAlpha = A * (1 - f / .45); for (j = -1; j <= 1; j += 2) odots(g, x - 11 * s, y - 4 - j * 9 * s, x + 11 * s, y - 4 + j * 9 * s, 8, 2, WHITE); g.globalAlpha = A; }
    return;
  }
  var long = !p.m, L = rnd((long ? 25 : 17) * s), sd = (p.dx < 0 ? -1 : 1) * (long ? 1 : -1), q = ease(sg(f, 0, .6)), a = -PI / 2 + sd * (-1.0 + 3.0 * q), px = x - sd * 9, py = y - 7;
  for (i = 9; i >= 1; i--) { var ak = -PI / 2 + sd * (-1.0 + 3.0 * max(0, q - i * .045)), w = max(2, 6 - (i >> 1)); rect(g, px + cos(ak) * (L - 2) - w / 2, py + sin(ak) * (L - 2) - w / 2, w, w, i > 5 ? c[1] : WHITE); }
  odots(g, px + cos(a) * 4, py + sin(a) * 4, px + cos(a) * L, py + sin(a) * L, max(6, rnd(L / 2.5)), 3, c[1]);
  Bx(g, px + cos(a) * 3 - 1, py + sin(a) * 3 - 1, 3, 3, c[3]); rect(g, px - 1, py - 1, 2, 2, c[2]);
  rect(g, px + cos(a) * L - 1, py + sin(a) * L - 1, 2, 2, WHITE);
});
HV.musashi = { cast: function (c, gr) { rise(c, '#e8eef8', gr); c.pose('back', 0.16, 3); },
  beat: function (c, i, l, gr) {
    c.lunge(c.dx, c.dy); put(c, 'musashi', i ? 1 : 0, c.cx, c.cy, gr, { dur: .32, sf: .7, eout: .3 });
    c.shape({ k: 'slash', x: c.cx, y: c.cy, dur: 0.2, c: WHITE }); c.light(c.cx, c.cy, 26, '#e8eef8', 0.6, 0.2).shake(0.2).boom('slash');
    if (l) { put(c, 'musashi', 2, c.cx, c.cy, gr, { dur: 1.1, sf: .4 }); for (var k = 0; k < (c.lite ? 3 : 5); k++) c.ring(c.cx, c.cy, 9 + k * 5, FIVE[k], { w: 2, dur: 0.5, d: k * 0.1 }); c.fx('crack', { x: c.cx, y: c.cy, r: 12, n: 4, c: '#e8eef8', dur: 1.2 }); if (gr) c.ghost(-c.dx * 0.6, -c.dy * 0.6, '#e8eef8', 0.3, 0.4); }
  } };
// ── 기병 ──
// 광개토대왕. 뒤에서 큰 비석이 솟아 글자가 금빛으로 새겨지고, 네 모서리의 깃발이 밖으로 밀려나며 땅이 넓어진다.
piece('gwanggaeto', ['#e2b848', '#8a2e2e', '#ffe9a0', '#fff0b0', '#8a8478', '#5a554c', '#b8b2a4', '#7a5434'], function (g, p, f, x, y, s, c) {
  var i, j;
  if (p.m) {
    var q = ease(sg(f, 0, .45)), r = rnd((12 + 30 * q) * s), ry = rnd(r * .5), cy = y + 5;
    rect(g, x - r - 1, cy - ry - 1, r * 2 + 2, 4, K); rect(g, x - r - 1, cy + ry - 1, r * 2 + 2, 4, K); rect(g, x - r - 1, cy - ry, 4, ry * 2, K); rect(g, x + r - 2, cy - ry, 4, ry * 2, K);
    rect(g, x - r, cy - ry, r * 2, 2, c[1]); rect(g, x - r, cy + ry, r * 2, 2, c[1]); rect(g, x - r, cy - ry, 2, ry * 2, c[1]); rect(g, x + r - 1, cy - ry, 2, ry * 2 + 2, c[1]);
    for (i = 0; i < 4; i++) { var ax = i % 2 ? 1 : -1, ay = i < 2 ? -1 : 1, px = x + ax * r, py = cy + ay * ry; Bx(g, px, py - 9, 1, 10, c[7]); Bx(g, px + (ax > 0 ? 1 : -5), py - 9, 5, 3, c[2]); rect(g, px + (ax > 0 ? 1 : -5), py - 9, 5, 1, c[3]); }
    for (i = 0; i < 3; i++) { var w = 5 - i * 2; rect(g, x - r - 4 - i * 2, cy - w / 2, 2, w, c[3]); rect(g, x + r + 4 + i * 2, cy - w / 2, 2, w, c[3]); rect(g, x - w / 2, cy - ry - 4 - i * 2, w, 2, c[3]); rect(g, x - w / 2, cy + ry + 5 + i * 2, w, 2, c[3]); }
    return;
  }
  var W2 = rnd(13 * s), H2 = rnd(34 * s * ease(sg(f, 0, .22))), sx = x - (p.dx < 0 ? -1 : 1) * 13, l = rnd(sx - W2 / 2), by = y + 6, lit = sg(f, .22, .7);
  if (H2 < 3) return;
  rect(g, l - 1, by - H2 - 1, W2 + 2, H2 + 2, K); rect(g, l + 1, by - H2 - 3, W2 - 3, 3, K);
  rect(g, l, by - H2, W2, H2, c[5]); rect(g, l + 2, by - H2 - 2, W2 - 5, 2, c[5]);
  rect(g, l, by - H2, 2, H2, c[7]); rect(g, l + W2 - 2, by - H2, 2, H2, c[6]);
  for (i = 0; i < 4; i++) for (j = 0; j < 7; j++) { var gy = by - H2 + 3 + j * 4; if (gy > by - 5) break; rect(g, l + 3 + i * 2 + (i > 1 ? 1 : 0), gy, 1, hs(i, j) > .4 ? 3 : 2, j / 7 < lit ? c[3] : c[6]); }
  Bx(g, l - 2, by - 2, W2 + 4, 3, c[6]);
  if (lit > 0 && lit < 1) spark(g, sx, by - H2 + 3 + lit * (H2 - 8), 3, c[3]);
});
HV.gwanggaeto = { cast: function (c, gr) { rise(c, '#e2b848', gr); c.pose('hop', 0.3, 5); },
  beat: function (c, i, l, gr) { put(c, 'gwanggaeto', 1, c.ux, c.uy, gr, { dur: 1.0, sf: .6 }); put(c, 'gwanggaeto', 0, c.ux, c.uy, gr, { dur: 1.6, sf: .6 }); c.fx('crack', { x: c.ux, y: c.uy, r: 24, n: 7, c: '#e2b848', dur: 1.4 }); impact(c, c.ux, c.uy, '#e2b848', '#8a2e2e', 44, 'quakeHit', gr); c.streak(6, -1.57, GOLD, 0.5, 0.25); } };
// 나폴레옹. 곁에서 대포가 불을 뿜으며 물러나고, 포탄이 떨어진 자리에 아침 해가 솟는다.
function half(g, x, y, r, col) { for (var i = 0; i <= r; i += 2) { var w = rnd(Math.sqrt(max(0, r * r - i * i))); rect(g, x - w, y - i - 2, w * 2, 2, col); } }
piece('napoleon', ['#ffb060', '#5a7ad0', '#ffe45c', '#ffd070', '#3a3a44', '#7a5434', '#d8d0c0', '#ff7a2a', '#6a6a78'], function (g, p, f, x, y, s, c, A) {
  var i, t = f * p.dur;
  if (p.m) {
    var R = rnd(14 * s * ease(sg(f, 0, .22))), cy = y + 5, n = p.lean ? 5 : 9;
    if (R < 3) return;
    for (i = 0; i < n; i++) { var a = PI + (i + .5) * PI / n, len = (i % 2 ? 8 : 14) * s * (1 + .15 * sin(t * 24 + i)), r0 = R + 3; dots(g, x + cos(a) * r0, cy + sin(a) * r0, x + cos(a) * (r0 + len), cy + sin(a) * (r0 + len), i % 2 ? 3 : 4, 2, i % 2 ? c[3] : c[1]); }
    half(g, x, cy, R + 1, K); half(g, x, cy, R, c[3]); half(g, x, cy, R - 4, '#fff6d0');
    rect(g, x - R - 7, cy - 1, R * 2 + 14, 3, K); rect(g, x - R - 6, cy, R * 2 + 12, 1, c[1]);
    g.globalAlpha = A * .8 * (1 - sg(f, .4, 1));
    for (i = 0; i < 3; i++) disc(g, x + (i - 1) * 10, cy - 3 - 16 * sg(f, .12, 1) - i * 3, 3 + (i % 2), c[7]);
    g.globalAlpha = A;
    return;
  }
  var d = p.dx < 0 ? -1 : 1, k = sg(t, .04, .3), bx = x + d * 9 - d * rnd(3 * sin(PI * k)), by = y + 2;
  dots(g, bx - d * 3, by - 1, bx - d * 10, by + 4, 4, 2, c[6]);
  fr(g, bx, d, -4, by - 5, 9, 4, c[5], 1); fr(g, bx, d, 5, by - 6, 7, 3, c[5], 1); fr(g, bx, d, 11, by - 7, 2, 5, c[9], 1); fr(g, bx, d, -3, by - 5, 12, 1, c[9]);
  odisc(g, bx, by + 1, 3, c[6]); rect(g, bx - 1, by, 2, 2, c[3]);
  if (t < .26) { spark(g, bx + d * 16, by - 5, 5, c[3]); fr(g, bx, d, 13, by - 6, 5, 3, c[8]); }
  for (i = 0; i < 4; i++) { var age = t - .05 - i * .07; if (age > 0 && age < 1) { g.globalAlpha = A * (1 - age); disc(g, bx + d * (15 + age * 14 + i * 2), by - 6 - age * 12 - i * 2, 2 + min(3, age * 5), c[7]); } }
  g.globalAlpha = A;
});
HV.napoleon = { cast: function (c, gr) { rise(c, '#5a7ad0', gr); },
  mark: function (c, e, gr) { put(c, 'napoleon', 0, c.ux, c.uy, gr, { dur: e.dur + 0.5, sf: .15 }); c.fx('sigil', { x: c.cx, y: c.cy, r: 26, sides: 0, c: '#5a7ad0', dur: e.dur + 0.2 }); for (var k = 0; k < 3; k++) c.fx('drop', { x: c.cx + (k - 1) * 1.2, y: c.cy + (k % 2 ? 0.6 : -0.4), h: 70, sx: -30, head: 'rock', s: 1, c: '#3a3a44', dur: e.dur, d: 0 }); },
  beat: function (c, i, l, gr) { c.fx('crack', { x: c.cx, y: c.cy, r: 22, n: 6, c: '#ffb060', dur: 1.4 }); c.fx('stain', { x: c.cx, y: c.cy, r: 22, c: '#3a2a2a', dur: 1.8 }); put(c, 'napoleon', 1, c.cx, c.cy, gr, { dur: 1.3, sf: .4 }); impact(c, c.cx, c.cy, '#ffb060', '#5a7ad0', 40, 'meteorHit', gr); } };
// 알렉산드로스. 엉킨 매듭이 한 칼에 둘로 갈라져 떨어진다.
piece('alexander', ['#e8c050', '#7a2a5a', '#fff0b0', '#ffe9a0', '#c8a070', '#8a6a44', '#ecdcb4'], function (g, p, f, x, y, s, c, A) {
  var R = rnd(5 * s), cy = y - 9, o = sg(f, .3, 1), sd;
  for (sd = -1; sd <= 1; sd += 2) {
    var ox = sd * rnd(12 * o), oy = rnd(24 * o * o - 6 * o), lx = x + sd * (R + 2) + ox, ly = cy + oy;
    odots(g, x + sd * 2 + ox, cy + 3 + oy, x + sd * (R + 1) + ox, cy + R + 9 + oy, 4, 2, c[5]);
    odisc(g, lx, ly, R, c[5]); disc(g, lx, ly, max(1, R - 3), K); rect(g, lx - R + 1, ly - R + 1, R, 1, c[7]); rect(g, lx - R, ly + R - 2, R * 2, 1, c[6]);
    Bx(g, x + (sd < 0 ? -3 : 1) + ox, cy - 3 + oy, 3, 7, c[6]); rect(g, x + (sd < 0 ? -3 : 1) + ox, cy - 3 + oy, 3, 1, c[7]);
  }
  if (f > .1 && f < .5) {      // 흰 칼금
    g.globalAlpha = A * (1 - sg(f, .3, .5));
    var e = sg(f, .1, .22), n = max(2, rnd(9 * e));
    odots(g, x + 7 * s, cy - 17 * s, x + 7 * s - 14 * s * e, cy - 17 * s + 34 * s * e, n, 2, WHITE);
    if (e >= 1) spark(g, x, cy, rnd(6 * s), c[1]);
    g.globalAlpha = A;
  }
});
HV.alexander = { cast: function (c, gr) { rise(c, '#e8c050', gr); },
  beat: function (c, i, l, gr) { put(c, 'alexander', 0, c.cx, c.cy, gr, { dur: 1.0, sf: .42 }); c.fx('arc', { x: c.cx, y: c.cy, r: 16, a0: -2.2, sw: 2.8, w: 4, c: '#e8c050', c2: WHITE, dur: 0.3 }); c.fx('crack', { x: c.cx, y: c.cy, r: 14, n: 5, c: '#e8c050', dur: 1.2 }); impact(c, c.cx, c.cy, '#e8c050', '#7a2a5a', 30, 'slash', gr); } };
// ── 비병 ──
// 다 빈치. 박쥐 날개 날틀이 머리 위를 지나며 폭탄을 떨구고, 땅에는 밑그림(동그라미 안의 네모)이 남는다.
piece('davinci', ['#c8a070', '#6a4a2a', '#ff8a3a', '#e8c890', '#f0e0c0', '#3a2a1a', '#ffd060'], function (g, p, f, x, y, s, c, A) {
  var i, t = f * p.dur;
  if (p.m) {
    var r = 23 * s, n = p.lean ? 14 : 24, k = min(n, Math.ceil(n * sg(f, 0, .3))), cy = y + 5, h = rnd(r * .68), hy = rnd(h * .5);
    for (i = 0; i < k; i++) { var a = i * T2 / n - PI / 2; rect(g, x + cos(a) * r - 1, cy + sin(a) * r * .5 - 1, 2, 2, i % 2 ? c[1] : c[2]); }
    if (f > .15) { rect(g, x - h, cy - hy, h * 2, 1, c[2]); rect(g, x - h, cy + hy, h * 2, 1, c[2]); rect(g, x - h, cy - hy, 1, hy * 2, c[2]); rect(g, x + h, cy - hy, 1, hy * 2 + 1, c[2]); }
    if (f > .25) { dots(g, x - h, cy - hy, x + h, cy + hy, 7, 1, c[1]); dots(g, x - h, cy + hy, x + h, cy - hy, 7, 1, c[1]); rect(g, x - 1, cy - 1, 3, 3, c[3]); }
    return;
  }
  var bl = Math.sqrt(p.bx * p.bx + p.by * p.by) || 1, u1 = min(1, t / .16), gx = x + p.bx * (1 - u1) - p.bx / bl * 44 * sg(t, .16, 1), gy = y + p.by * (1 - u1) - p.by / bl * 24 * sg(t, .16, 1) - 26 - 8 * sg(t, .3, 1), d = p.bx > 0 ? -1 : 1, flap = sin(t * 22) * 2.5;
  if (t < .5) { g.globalAlpha = A * .25; rect(g, gx - 7, y + p.by * (1 - u1) + 6, 14, 2, K); g.globalAlpha = A; }
  for (i = -7; i <= 7; i++) {      // 박쥐 날개: 살이 있는 세로줄
    var top = gy - rnd((8 - abs(i)) * .6 + flap * abs(i) / 7), hh = 3 + (abs(i) % 2) + (abs(i) < 3 ? 1 : 0);
    rect(g, gx + i * 2 - 1, top - 1, 2, hh + 2, K); rect(g, gx + i * 2 - 1, top, 2, hh, i % 2 ? c[5] : c[4]);
  }
  rect(g, gx - 15, gy - 1 - rnd(flap), 30, 1, c[2]);
  dots(g, gx - 5, gy + 1, gx, gy + 6, 3, 1, c[6]); dots(g, gx + 5, gy + 1, gx, gy + 6, 3, 1, c[6]);
  Bx(g, gx - 1, gy + 5, 3, 3, c[6]); fr(g, gx, -d, 1, gy + 3, 7, 1, c[2], 1); fr(g, gx, -d, 7, gy + 1, 2, 4, c[5], 1);
  for (i = 0; i < 3; i++) { var bt = sg(t, .06 + i * .04, .22 + i * .04); if (bt > 0 && bt < 1) { var by = y - 22 + 26 * bt * bt; Bx(g, x + (i - 1) * 10 - 1, by, 3, 4, c[6]); rect(g, x + (i - 1) * 10, by - 2, 1, 1, c[7]); } }
});
HV.davinci = { cast: function (c, gr) { rise(c, '#c8a070', gr); put(c, 'davinci', 0, c.cx, c.cy, gr, { dur: 1.0, sf: .16 }); },
  beat: function (c, i, l, gr) { put(c, 'davinci', 1, c.cx, c.cy, gr, { dur: 1.6, sf: .5, L: 0 }); var x = c.cx, y = c.cy; c.at(c.calm ? 0 : 0.22, function () { c.fx('stain', { x: x, y: y, r: 22, c: '#4a2a1a', dur: 1.6 }); impact(c, x, y, '#ff8a3a', '#c8a070', 36, 'fireRoar', gr); }); } };
// 바쿠고. 폭발로 돌며 내리꽂히고, 뾰족뾰족한 큰 폭발이 터진 뒤 연기가 남는다.
piece('icarus', ['#ff8a3a', '#c8322c', '#ffe45c', '#ffb03a', '#9a9aa8', '#5a5a68'], function (g, p, f, x, y, s, c, A) {
  var i, n, cy = y - 3;
  if (p.m) {
    var r = 24 * s * ease(sg(f, 0, .22)), fade = sg(f, .3, .6), pass; n = p.lean ? 6 : 10;
    if (fade < 1 && r > 3) {
      g.globalAlpha = A * (1 - fade);
      for (pass = 0; pass < 2; pass++) for (i = 0; i < n; i++) {
        var a = i * T2 / n + .3, len = (i % 2 ? .7 : 1) * r, j;
        for (j = 0; j < 3; j++) { var w = rnd((8 - j * 2) * s), rr = len * (.45 + j * .28), px = x + cos(a) * rr, py = cy + sin(a) * rr * .8; if (pass) rect(g, px - w / 2, py - w / 2, w, w, j ? c[3] : c[1]); else if (j) rect(g, px - w / 2 - 1, py - w / 2 - 1, w + 2, w + 2, c[2]); }
      }
      disc(g, x, cy, r * .42, c[3]); disc(g, x, cy, r * .24, WHITE);
    }
    if (f > .25) {
      g.globalAlpha = A * .8 * (1 - sg(f, .5, 1));
      for (i = 0; i < (p.lean ? 3 : 5); i++) { var a2 = i * T2 / 5 + 1, dd = (8 + 15 * sg(f, .25, 1)) * s; disc(g, x + cos(a2) * dd, cy + sin(a2) * dd * .5 - 10 * sg(f, .3, 1), 3 + rnd(hs(i, 3) * 2), i % 2 ? c[5] : c[6]); }
    }
    g.globalAlpha = A;
    return;
  }
  var q = ease(sg(f, 0, .8)), d = p.dx < 0 ? -1 : 1, x0 = x - d * 24, y0 = y - 48; n = p.lean ? 6 : 10;
  for (i = 0; i < n; i++) {      // 돌며 내려오는 폭발 줄기
    var u = q * i / (n - 1), off = sin(u * 13 + f * 18) * 7 * s * (1 - u * .4), bx = x0 + (x - x0) * u + off, by = y0 + (cy - y0) * u + cos(u * 13 + f * 18) * 3, w2 = 4 + (i % 2) * 2;
    rect(g, bx - w2 / 2 - 1, by - w2 / 2 - 1, w2 + 2, w2 + 2, c[2]); rect(g, bx - w2 / 2, by - w2 / 2, w2, w2, c[1]); rect(g, bx - 1, by - 1, 2, 2, c[3]);
  }
  spark(g, x0 + (x - x0) * q, y0 + (cy - y0) * q, rnd(5 * s), c[3]);
});
HV.icarus = { cast: function (c, gr) { rise(c, '#ffd060', gr); c.pose('rise', 0.4, 6); c.burst(c.ux, c.uy - 0.2, ['#ff8a3a', '#ffd060', WHITE], 10, { spd: 50, life: 0.4 }); },
  beat: function (c, i, l, gr) { put(c, 'icarus', 0, c.cx, c.cy, gr, { dur: .3, sf: .7 }); put(c, 'icarus', 1, c.cx, c.cy, gr, { dur: .95, sf: .2, d: .06 }); c.burst(c.cx, c.cy - 0.2, ['#ff8a3a', '#ffd060', WHITE], 12, { spd: 60, life: 0.45 }); impact(c, c.cx, c.cy, '#ffd060', '#ff8a3a', 32, 'starFall', gr); } };
// 홍길동. 갓 쓴 그림자가 구름을 타고 번쩍 나타나 베고 사라진다. 떠난 자리에는 갓 하나가 떠오른다.
piece('honggildong', ['#aab2c2', '#3a4a8a', '#fff6c0', '#d8e4ff', '#1e1a22', '#e8eef8', '#c8d0e0', '#f0c8a0'], function (g, p, f, x, y, s, c, A) {
  var i;
  if (p.m) {
    var r = (4 + 12 * ease(f)) * s, up = 14 * ease(sg(f, 0, .7));
    for (i = 0; i < (p.lean ? 4 : 6); i++) { var a = i * T2 / 6 + .4; odisc(g, x + cos(a) * r, y + 2 + sin(a) * r * .5, max(1, 3 - f * 2.5), i % 2 ? c[6] : c[7]); }
    Bx(g, x - 6, y - 12 - up, 13, 1, c[5]); Bx(g, x - 2, y - 16 - up, 5, 4, c[5]);
    return;
  }
  var sd = p.b % 2 ? -1 : 1, hx = x + sd * 10, hy = y - 10;
  for (i = 0; i < 3; i++) odisc(g, hx + (i - 1) * 5, hy + 13 + (i % 2 ? 0 : 1), 2, i === 1 ? c[6] : c[7]);
  if (f < .65) {
    Bx(g, hx - 3, hy + 1, 7, 8, c[2]); Bx(g, hx - 1, hy - 3, 4, 4, c[8]);
    Bx(g, hx - 6, hy - 5, 13, 1, c[5]); Bx(g, hx - 2, hy - 9, 5, 4, c[5]);
    odots(g, hx - sd * 3, hy + 2, x - sd * 9, y + 3, 6, 2, WHITE);
    spark(g, x, y - 4, rnd((f < .25 ? 8 : 5) * s), c[3]);
  }
});
HV.honggildong = { cast: function (c, gr) { rise(c, '#aab2c2', gr); put(c, 'honggildong', 1, c.ux, c.uy, gr, { dur: .7, sf: .4 }); },
  beat: function (c, i, l, gr) {
    var px = c.ux, py = c.uy;
    c.hits(function (x, y, k) { var x0 = px, y0 = py; px = x; py = y; c.at(k * 0.07, function () { c.ghost(x - c.ux, y - c.uy, '#aab2c2', 0.25, 0.5); if (!c.lite) c.line(x0, y0, x, y, '#e8eef8', { dur: 0.18, w: 1, zig: true }); put(c, 'honggildong', 0, x, y, gr, { dur: .45, b: k, sf: .3 }); c.burst(x, y - 0.2, ['#aab2c2', WHITE], 3, { spd: 30, life: 0.3 }); }); }, 8);
    c.streak(6, 0, '#aab2c2', 0.4, 0.25); c.light(c.ux, c.uy, 26, '#aab2c2', 0.5, 0.3).shake(0.2).boom('swoosh');
  } };
// ── 해병 ──
// 이순신. 거북선을 가운데 두고 판옥선이 학의 날개처럼 벌려 서서 두 번 쏜다. 맞은 자리에 물기둥이 솟는다.
var WING = [[18, -21, 0], [6, -12, 0], [-15, 0, 1], [6, 12, 0], [18, 21, 0]];      // 앞으로 · 옆으로 · 거북선인가
function turtle(g, x, y, d, c, fire, row) {      // 거북선: 가시 돋친 등, 용머리, 노
  var i;
  Bx(g, x - 9, y, 18, 4, c[5]); rect(g, x - 9, y + 3, 18, 1, c[6]);
  rect(g, x - 8, y - 3, 16, 3, K); rect(g, x - 6, y - 5, 12, 2, K);
  rect(g, x - 7, y - 2, 14, 2, c[8]); rect(g, x - 5, y - 4, 10, 2, c[8]); rect(g, x - 5, y - 4, 10, 1, c[10]);
  for (i = 0; i < 4; i++) rect(g, x - 5 + i * 3, y - 6 - (i % 2), 1, 2, WHITE);
  fr(g, x, d, 9, y - 3, 2, 4, c[5], 1); fr(g, x, d, 9, y - 7, 4, 3, c[9], 1); fr(g, x, d, 12, y - 6, 1, 1, c[2]);
  for (i = 0; i < 4; i++) rect(g, x - 6 + i * 4 + (row ? 1 : 0), y + 4, 1, 2, c[6]);
  fr(g, x, -d, 8, y - 9, 1, 7, c[6]); fr(g, x, -d, 9, y - 9, 3, 2, c[2]);
  if (fire) { spark(g, x + d * 16, y - 6, 3, c[9]); fr(g, x, d, 13, y - 7, 3, 2, c[3]); }
}
function panok(g, x, y, d, c, fire) {      // 판옥선: 네모난 다락과 돛 하나
  Bx(g, x - 6, y, 12, 3, c[5]); Bx(g, x - 4, y - 3, 8, 2, c[6]);
  rect(g, x, y - 12, 1, 9, c[6]); fr(g, x, -d, 0, y - 11, 5, 6, c[7], 1); fr(g, x, -d, 0, y - 8, 5, 1, c[5]); fr(g, x, d, 1, y - 13, 3, 2, c[2]);
  if (fire) { spark(g, x + d * 9, y - 1, 2, c[9]); fr(g, x, d, 7, y - 2, 2, 2, c[3]); }
}
piece('yisunsin', ['#4aa8d8', '#c8302e', '#bfe8ff', '#7ad0ff', '#6a4a2a', '#3a2a1a', '#e8dcc0', '#4a7a4a', '#e8c050', '#7ab07a'], function (g, p, f, x, y, s, c, A) {
  var ux = p.dx, uy = p.dy, d = ux < 0 ? -1 : 1, t = f * p.dur, i, n = p.lean ? 3 : 5, L = min(94, p.reach), F, k0 = p.lean ? 1 : 0;
  if (p.m === 2) {      // 물기둥
    var h = rnd(15 * s * sin(PI * sg(f, 0, .9)));
    if (h > 3) { for (i = 0; i < 4; i++) { var ww = 1 + i * 2, hh = Math.ceil(h / 4); rect(g, x - ww / 2 - 1, y + 5 - h + i * hh - 1, ww + 2, hh + 1, K); } for (i = 0; i < 4; i++) { ww = 1 + i * 2; hh = Math.ceil(h / 4); rect(g, x - ww / 2, y + 5 - h + i * hh, ww, hh, i ? c[3] : WHITE); if (i > 1) rect(g, x - ww / 2, y + 5 - h + i * hh, 2, hh, c[1]); } }
    for (i = 0; i < 4; i++) rect(g, x + (i < 2 ? -1 : 1) * (3 + 9 * f) * (i % 2 ? 1 : .6), y + 2 - h + 18 * f * f - (i % 2) * 3, 2, 2, i % 2 ? WHITE : c[3]);
    return;
  }
  var adv = 12 * ease(sg(t, 0, .7));
  if (p.m === 1) {      // 포탄
    var q = sg(f, 0, .85);
    for (i = k0; i < k0 + n; i++) { F = WING[i]; var a0 = F[0] + (F[2] ? 0 : adv) + 8, a = a0 + (L - a0) * q, w = F[1] * (1 - q), bx = x + ux * a - uy * w, by = y - 3 + uy * a + ux * w;
      rect(g, bx - ux * 8 - 1, by - uy * 8, 2, 1, WHITE); rect(g, bx - ux * 4 - 1, by - uy * 4 - 1, 2, 2, c[3]); Bx(g, bx - 1, by - 1, 3, 3, c[6]); }
    return;
  }
  var fire = (t > .13 && t < .28) || (t > .58 && t < .73);
  for (i = k0; i < k0 + n; i++) {
    F = WING[i]; var fa = F[0] + (F[2] ? 0 : adv), sx = x + ux * fa - uy * F[1], sy = y + 1 + uy * fa + ux * F[1] + rnd(sin(t * 7 + i));
    rect(g, sx - 9, sy + 5, 18, 1, c[3]); rect(g, sx - 12 + ((t * 20 + i * 5) % 8), sy + 6, 5, 1, WHITE);
    if (F[2]) turtle(g, sx, sy, d, c, fire, (t * 6 | 0) % 2); else panok(g, sx, sy, d, c, fire);
    if (fire) { g.globalAlpha = A * .7; disc(g, sx + d * (F[2] ? 19 : 12), sy - (F[2] ? 8 : 4), 2, c[7]); g.globalAlpha = A; }
  }
});
HV.yisunsin = { cast: function (c, gr) { rise(c, '#4aa8d8', gr); put(c, 'yisunsin', 0, c.ux, c.uy, gr, { dur: 1.7, sf: .12 }); },
  beat: function (c, i, l, gr) {
    put(c, 'yisunsin', 1, c.ux, c.uy, gr, { dur: .3, sf: .5 });
    lineHit(c, '#4aa8d8', '#c8302e', i ? 'boom' : 'water', gr, function (x, y, k) { c.spray(x, y, ['#bfe8ff', WHITE], 2, -1.57, 0.6, { spd: 30, grav: 60, life: 0.4 }); if (!c.lite && (k + i) % 2 === 0) put(c, 'yisunsin', 2, x, y, gr, { dur: .55, sf: .5 }); });
  } };
// 후지토라. 보랏빛 힘이 땅을 누르고, 불붙은 운석이 비껴 떨어져 구덩이를 남긴다. 조약돌이 거꾸로 떠오른다.
piece('nelson', ['#8a6ac0', '#3a2a5a', '#ffb060', '#b08af0', '#6a5a50', '#9a8a7a', '#ff7a2a', '#ffe45c', '#3a302a'], function (g, p, f, x, y, s, c, A) {
  var i, cy = y + 5;
  if (p.m === 1) {      // 운석
    var q = f * f, mx = x + 30 * (1 - q), my = cy - 5 - 66 * (1 - q), R = rnd(5 * s);
    for (i = 6; i >= 1; i--) { var w = max(2, R * 2 - 2 - i); rect(g, mx + i * 4 - w / 2, my - i * 9 - w / 2, w, w, i > 3 ? c[7] : c[8]); }
    odisc(g, mx, my, R, c[5]); rect(g, mx - R + 1, my - R + 1, R, 2, c[6]); rect(g, mx, my + 1, 2, 2, c[9]);
    rect(g, mx - R - 1, my + R - 2, R, 2, c[8]); rect(g, mx - R + 1, my + R, R, 1, c[8]);
    return;
  }
  if (p.m === 2) {      // 구덩이와 떠오르는 조약돌
    var r = rnd(11 * s);
    ringD(g, x, cy, r, r * .5, 12, 3, c[9], 0); ringD(g, x, cy - 1, r - 1, r * .5 - 1, 12, 2, f < .35 ? c[7] : c[5], .26);
    if (f < .4) rect(g, x - r / 2, cy - 1, r, 2, c[8]);
    for (i = 0; i < (p.lean ? 2 : 4); i++) Bx(g, x + (hs(i, 7) - .5) * r * 2.2, cy - 2 - 16 * sg(f, .1 + i * .08, 1), 2, 2, i % 2 ? c[6] : c[5]);
    return;
  }
  var r0 = 30 * s, n = p.lean ? 12 : 18, t = f * p.dur;      // 누르는 힘: 안으로 조이는 고리와 내리누르는 화살표
  ringD(g, x, cy, r0, r0 * .5, n, 2, c[1], t * 2);
  for (i = 0; i < 2; i++) { var k = 1 - ((t * 1.8 + i * .5) % 1); ringD(g, x, cy, r0 * k, r0 * .5 * k, 10, 2, i ? c[3] : c[1], i); }
  for (i = 0; i < (p.lean ? 3 : 6); i++) {
    var ph = (t * 1.6 + hs(i, 2)) % 1, ax = x + (hs(i, 5) - .5) * r0 * 1.6, ay = y - 42 + ph * 34;
    g.globalAlpha = A * (1 - ph * .8); rect(g, ax, ay, 1, 7, c[1]); rect(g, ax - 2, ay + 4, 5, 1, c[1]); rect(g, ax - 1, ay + 5, 3, 1, WHITE);
  }
  g.globalAlpha = A;
});
HV.nelson = { cast: function (c, gr) { rise(c, '#8a6ac0', gr); put(c, 'nelson', 0, c.cx, c.cy, gr, { dur: 1.3, sf: .4 }); },
  beat: function (c, i, l, gr) {
    var x = c.cx + (i - 1) * 0.8, y = c.cy;
    put(c, 'nelson', 1, x, y, gr, { dur: .2, sf: .8, ein: .01, eout: .01 });
    c.at(c.calm ? 0 : 0.18, function () { put(c, 'nelson', 2, x, y, gr, { dur: 1.4, sf: .3, L: 0 }); impact(c, x, y, '#ffb060', '#8a6ac0', 28, 'boom', gr && l); });
  } };
// 장보고. 발밑으로 물결이 길을 내고, 그 바닷길을 돛 두 개의 장삿배가 지나간다.
piece('jangbogo', ['#4ac0c8', '#3a6aa8', '#f0e0b0', '#7ae0e8', '#7a5434', '#4a3420', '#e8d8b0', '#c8302e', '#e8c050'], function (g, p, f, x, y, s, c) {
  var i, j, t = f * p.dur;
  if (p.m) {      // 아군 발밑의 물마루
    var r = ease(sg(f, 0, .3));
    rect(g, x - 7, y + 6, 14, 1, c[2]);
    for (i = 0; i < 3; i++) { var wx = x - 6 + i * 5 + rnd(sin(t * 8 + i) * 1.5), up = i === 1 ? rnd(2 * r) : 0; Bx(g, wx, y + 4 - up, 4, 2, c[1]); rect(g, wx + 1, y + 3 - up, 2, 1, WHITE); }
    return;
  }
  var Wd = 58 * s * ease(sg(f, 0, .25)), rows = p.lean ? 2 : 3, per = p.lean ? 5 : 8, d = p.dx < 0 ? -1 : 1;
  for (j = 0; j < rows; j++) for (i = 0; i < per; i++) {
    var u = ((i / per + t * .3 * (j % 2 ? 1 : -1) + j * .13) % 1 + 1) % 1, edge = min(u, 1 - u) * 5;
    if (edge < .4) continue;
    rect(g, x - Wd + u * 2 * Wd, y + 3 + j * 4, edge > 1 ? 7 : 4, 2, j % 2 ? c[2] : c[1]); rect(g, x - Wd + u * 2 * Wd + 1, y + 2 + j * 4, edge > 1 ? 4 : 2, 1, edge > 1 ? WHITE : c[3]);
  }
  var sx = x - d * 56 * s + d * 34 * s * ease(sg(f, .02, .5)), sy = y - 1 + rnd(sin(t * 6));
  fr(g, sx, -d, 9, sy + 4, 7, 1, WHITE); fr(g, sx, -d, 15, sy + 5, 5, 1, c[3]);
  Bx(g, sx - 9, sy, 18, 4, c[5]); rect(g, sx - 9, sy + 3, 18, 1, c[6]); fr(g, sx, d, 8, sy - 2, 3, 3, c[5], 1); fr(g, sx, -d, 8, sy - 3, 3, 4, c[5], 1);
  rect(g, sx - 4, sy - 14, 1, 14, c[6]); rect(g, sx + 4, sy - 11, 1, 11, c[6]);
  Bx(g, sx - 8, sy - 13, 7, 9, c[7]); for (i = 0; i < 3; i++) rect(g, sx - 8, sy - 11 + i * 3, 7, 1, c[5]);
  Bx(g, sx + 1, sy - 10, 6, 7, c[7]); for (i = 0; i < 2; i++) rect(g, sx + 1, sy - 8 + i * 3, 6, 1, c[5]);
  fr(g, sx - 4, -d, 0, sy - 17, 4, 2, c[8]); rect(g, sx - 1, sy - 2, 2, 2, c[9]); rect(g, sx + 2, sy - 2, 2, 2, c[3]);
});
HV.jangbogo = { cast: function (c, gr) { rise(c, '#4ac0c8', gr); },
  beat: function (c, i, l, gr) { put(c, 'jangbogo', 0, c.ux, c.uy, gr, { dur: 1.8, sf: .5 }); allyGlow(c, '#4ac0c8', '#f0e0b0', 'water', gr); if (!c.lite) c.hits(function (x, y, k) { put(c, 'jangbogo', 1, x, y, gr, { dur: 1.2, d: .15 + k * .05 }); }, 5); } };
// ── 창병 ──
// 관우. 붉은 술의 언월도가 크게 돌고, 푸른 용이 길을 따라 달려 나간다.
var DRAGON = ['..77......', '.0000000..', '011111110.', '0111141110', '0211111130', '0221113330', '.00000000.'];
piece('guanyu', ['#4ac06a', '#1e6a3a', '#e8eef8', '#7ae08a', '#7a5434', '#c8302e', '#e8c050', '#b8f0c8'], function (g, p, f, x, y, s, c) {
  var ux = p.dx, uy = p.dy, i, L = min(64, p.reach);
  if (p.m) {      // 푸른 용
    var l = L * ease(sg(f, 0, .6)) + 6, n = p.lean ? 7 : 12, pass;
    for (pass = 0; pass < 2; pass++) for (i = n; i >= 1; i--) {
      var w = sin(i * .7 - f * 16) * 4 * min(1, i / 2), bx = x + ux * (l - 4 - i * 4) - uy * w, by = y - 6 + uy * (l - 4 - i * 4) + ux * w, z = max(2, rnd((6 - i * .3) * s));
      if (ux * (bx - x) + uy * (by - y + 6) < -2) continue;
      if (pass) { rect(g, bx - z / 2, by - z / 2, z, z, i % 3 ? c[1] : c[2]); rect(g, bx - z / 2, by + z / 2 - 1, z, 1, c[8]); } else rect(g, bx - z / 2 - 1, by - z / 2 - 1, z + 2, z + 2, K);
    }
    stamp(g, DRAGON, c, x + ux * l, y - 7 + uy * l, 2, ux < 0);
    return;
  }
  var Lg = 30 * s, a = Math.atan2(uy, ux) - 1.5 + 3.0 * ease(sg(f, 0, .6)), ca = cos(a), sa = sin(a) * .75, px = x, py = y - 5, B = [0, 2, 4, 4, 2], Z = [5, 7, 7, 6, 4];
  for (i = 7; i >= 1; i--) { var ak = max(Math.atan2(uy, ux) - 1.5, a - i * .16), z2 = max(2, 6 - (i >> 1)); rect(g, px + cos(ak) * Lg - z2 / 2, py + sin(ak) * .75 * Lg - z2 / 2, z2, z2, i > 3 ? c[1] : c[8]); }
  odots(g, px - ca * 6, py - sa * 6, px + ca * (Lg - 9), py + sa * (Lg - 9), 7, 2, c[5]);
  for (i = 0; i < 5; i++) { var r = Lg - 8 + i * 3, bx2 = px + ca * r - sa * B[i], by2 = py + sa * r + ca * B[i]; rect(g, bx2 - Z[i] / 2 - 1, by2 - Z[i] / 2 - 1, Z[i] + 2, Z[i] + 2, K); }
  for (i = 0; i < 5; i++) { r = Lg - 8 + i * 3; bx2 = px + ca * r - sa * B[i]; by2 = py + sa * r + ca * B[i]; rect(g, bx2 - Z[i] / 2, by2 - Z[i] / 2, Z[i], Z[i], c[3]); rect(g, bx2 - sa * 2 - 1, by2 + ca * 2 - 1, 2, 2, WHITE); }
  Bx(g, px + ca * (Lg - 11) - 1, py + sa * (Lg - 11) - 1, 3, 3, c[7]); rect(g, px + ca * (Lg - 11) - 1, py + sa * (Lg - 11) + 3, 2, 4, c[6]);
});
HV.guanyu = { cast: function (c, gr) { rise(c, '#4ac06a', gr); c.pose('back', 0.32, 3); },
  beat: function (c, i, l, gr) { put(c, 'guanyu', 1, c.ux, c.uy, gr, { dur: .8, sf: .5 }); put(c, 'guanyu', 0, c.ux, c.uy, gr, { dur: .45, sf: .5 }); lineHit(c, '#4ac06a', '#e8eef8', 'slash', gr); } };
// 조자룡. 붉은 술을 단 은빛 창 하나가 홀로 길을 뚫고, 지나간 자리에 말굽 자국과 먼지가 남는다.
piece('zhaoyun', ['#e8eef8', '#5a8ad0', '#ffffff', '#cfe3ff', '#aab4c8', '#c8302e', '#7a5434', '#d8c8a0'], function (g, p, f, x, y, s, c, A) {
  var ux = p.dx, uy = p.dy, hz = abs(ux) >= abs(uy), L = min(94, p.reach), i, l = L * ease(sg(f, 0, p.m ? .3 : .5));
  if (p.m) {      // 말굽 자국과 먼지
    var st = p.lean ? 22 : 12;
    for (i = 8; i < l; i += st) {
      var w = (i / st | 0) % 2 ? 3 : -3, hx = x + ux * i - uy * w, hy = y + 6 + uy * i + ux * w, age = sg(f, .3 * i / L, .3 * i / L + .35);
      g.globalAlpha = A * .8; rect(g, hx - 2, hy - 1, 1, 3, K); rect(g, hx + 2, hy - 1, 1, 3, K); rect(g, hx - 1, hy - 2, 3, 1, K);
      if (age < 1) { g.globalAlpha = A * (1 - age); disc(g, hx - ux * 3, hy - 3 - 8 * age, 3 + age * 2, c[8]); }
    }
    g.globalAlpha = A;
    return;
  }
  var len = rnd(30 * s), tx = x + ux * (l + 8), ty = y - 6 + uy * (l + 8);
  for (i = -1; i <= 1; i += 2) { g.globalAlpha = A * .55; bar(g, tx - ux * (len + 10) - uy * i * 7, ty - uy * (len + 10) + ux * i * 7, ux, uy, len, 1, c[5]); bar(g, tx - ux * 12 - uy * i * 7, ty - uy * 12 + ux * i * 7, ux, uy, 5, 3, WHITE); }
  g.globalAlpha = A;
  for (i = 0; i < 4; i++) bar(g, tx - ux * (len + 8 + i * 9) - uy * ((i % 2) * 6 - 3), ty - uy * (len + 8 + i * 9) + ux * ((i % 2) * 6 - 3), ux, uy, 8, 1, WHITE);
  bar(g, tx - ux * len, ty - uy * len, ux, uy, len - 8, 2, c[7], 1);
  bar(g, tx - ux * 9, ty - uy * 9, ux, uy, 7, 4, c[5], 1); bar(g, tx - ux * 3, ty - uy * 3, ux, uy, 3, 2, c[5], 1); bar(g, tx - ux * 9 - (hz ? 0 : 1), ty - uy * 9 - (hz ? 1 : 0), ux, uy, 9, 1, WHITE);
  Bx(g, tx - ux * 11 - 2, ty - uy * 11 - 2, 4, 4, c[6]); rect(g, tx - ux * 12 - 1, ty - uy * 12 + 3, 2, 3, c[6]);
  if (f > .5) spark(g, tx, ty, rnd(5 * s), c[4]);
});
HV.zhaoyun = { cast: function (c, gr) { rise(c, '#e8eef8', gr); c.pose('back', 0.28, 3); },
  beat: function (c, i, l, gr) { c.ghost(-c.dx, -c.dy, '#e8eef8', 0.3, 0.5); put(c, 'zhaoyun', 1, c.ux, c.uy, gr, { dur: 1.3, sf: .5, L: 0 }); put(c, 'zhaoyun', 0, c.ux, c.uy, gr, { dur: .6, sf: .6 }); lineHit(c, '#e8eef8', '#5a8ad0', 'charge', gr); } };
// 레오니다스. 둥근 청동 방패가 줄지어 솟아 좁은 길을 막고, 그 사이로 창이 번갈아 내지른다.
piece('leonidas', ['#c8903a', '#b8282e', '#e8c050', '#e8b050', '#8a5a20', '#f0d890', '#7a5434', '#d8dce8'], function (g, p, f, x, y, s, c) {
  var d = p.dx < 0 ? -1 : 1, n = p.lean ? 1 : 2, i, R = rnd(5 * s), t = f * p.dur;
  for (i = -n; i <= n; i++) {
    var q = ease(sg(f, .03 * abs(i), .2 + .03 * abs(i))), sx = x + d * (14 - abs(i) * 3), sy = y - 2 + i * 8 + rnd((1 - q) * 9), th = t > .35 && t < 1.3 ? rnd(4 * max(0, sin(t * 16 - i * 1.3))) : 0;
    if (q < .1) continue;
    fr(g, sx, d, 3 + th, sy - 5, 14, 1, c[7], 1); fr(g, sx, d, 17 + th, sy - 6, 4, 3, c[8], 1);
    odisc(g, sx, sy, R, c[1]); rect(g, sx - R + 2, sy - R + 2, R * 2 - 3, R * 2 - 3, c[2]); rect(g, sx - 1, sy - 1, 3, 3, c[3]); rect(g, sx - R + 1, sy - R + 1, R, 1, c[6]); rect(g, sx - R, sy - R + 2, 1, R - 1, c[6]);
  }
});
HV.leonidas = { cast: function (c, gr) { rise(c, '#c8903a', gr); c.pose('sink', 0.3, 3); },
  beat: function (c, i, l, gr) { c.fx('dome', { x: c.ux, y: c.uy, r: gr ? 40 : 32, c: '#c8903a', a: 0.5, dur: 1.4 }); put(c, 'leonidas', 0, c.ux, c.uy, gr, { dur: 1.6, sf: .5 }); allyGlow(c, '#c8903a', '#b8282e', 'shieldUp', gr); } };
// ── 궁병 ──
// 칭기즈 칸. 말총 깃대가 서고 초원의 바람이 눕는다. 화살이 포물선으로 날아가 땅에 꽂혀 떤다.
piece('genghis', ['#8ab0d8', '#3a5a8a', '#e8e2d0', '#b8d8ff', '#8a6238', '#d8e8c0', '#2a2228', '#e8c050', '#c8ccd8'], function (g, p, f, x, y, s, c, A) {
  var i, t = f * p.dur;
  if (p.m) {      // 화살: 날아와(처음 0.22초) 꽂혀 떤다
    var fl = .22 / p.dur, u = sg(f, 0, fl);
    if (u < 1) {
      var ax = x + p.bx * (1 - u), ay = y - 4 + p.by * (1 - u) - 44 * u * (1 - u), vx = -p.bx, vy = -p.by - 44 * (1 - 2 * u), vl = Math.sqrt(vx * vx + vy * vy) || 1;
      arrow(g, ax, ay, vx / vl, vy / vl, rnd(11 * s), c[5], c[9], WHITE);
    } else {
      var k = sg(f, fl, 1), wob = k < .4 ? rnd(sin(k * 60) * 1.5 * (1 - k / .4)) : 0;
      var ah = rnd(11 * s); odots(g, x + 1, y + 4, x + 4 + wob, y + 4 - ah, 5, 1, c[5]); Bx(g, x + 2 + wob, y + 2 - ah, 2, 3, WHITE); Bx(g, x + 6 + wob, y + 3 - ah, 2, 3, c[1]);
      if (k < .25) ringD(g, x, y + 5, 3 + 20 * k, 2 + 10 * k, 8, 2, c[6], 0);
    }
    return;
  }
  var d = p.dx < 0 ? -1 : 1, px = x - d * 10, H = rnd(30 * s * ease(sg(f, 0, .2))), top = y + 5 - H;      // 말총 깃대와 눕는 바람
  for (i = 0; i < (p.lean ? 3 : 6); i++) {
    var ph = (t * 1.3 + hs(i, 4)) % 1, wy = y - 14 + hs(i, 9) * 26, wx = x - d * 40 + d * ph * 86;
    g.globalAlpha = A * sin(PI * ph) * .8; fr(g, wx, d, 0, wy, 12, 1, c[6]); fr(g, wx, d, 12, wy - 1, 3, 1, c[6]); fr(g, wx, d, 4, wy + 2, 6, 1, WHITE);
  }
  g.globalAlpha = A;
  if (H < 5) return;
  Bx(g, px, top, 1, H, c[5]);
  for (i = -3; i <= 3; i++) { var sw = rnd((sin(t * 7 + i) * 1.2 - d * 1.5) * abs(i) / 3); rect(g, px + i * 2, top + 3, 1, 5, c[7]); rect(g, px + i * 2 + sw, top + 8, 1, 5 - abs(i), i % 2 ? c[7] : c[1]); }
  Bx(g, px - 3, top + 1, 7, 2, c[8]); Bx(g, px - 1, top - 4, 3, 4, c[8]); rect(g, px, top - 7, 1, 3, c[8]);
});
HV.genghis = { cast: function (c, gr) { rise(c, '#8ab0d8', gr); put(c, 'genghis', 0, c.ux, c.uy, gr, { dur: 1.3, sf: .5 }); },
  beat: function (c, i, l, gr) {
    c.hits(function (x, y, k) { put(c, 'genghis', 1, x, y, gr, { dur: .9, d: k * 0.06, sf: .5, ein: .01 }); c.at(k * 0.06 + 0.2, function () { c.burst(x, y - 0.2, ['#8ab0d8', WHITE], 3, { spd: 30, life: 0.3 }); }); }, 8);
    c.streak(6, c.ang, '#8ab0d8', 0.5, 0.25); c.light(c.ux, c.uy, 26, '#8ab0d8', 0.5, 0.3).boom('arrow');
  } };
// 로빈 후드. 긴 활이 휘었다 풀리고, 초록 깃 화살이 곧게 날아 과녁 한가운데에 꽂힌다. 숲의 잎이 진다.
piece('robinhood', ['#6ab05a', '#3a6a34', '#c8302e', '#9ae07a', '#7a5434', '#f0ece4', '#c8ccd8', '#e8c050'], function (g, p, f, x, y, s, c, A) {
  var ux = p.dx, uy = p.dy, i;
  if (p.m === 1) {      // 날아가는 화살 (쓰는 이 → 과녁)
    var u = ease(f), ax = x + p.bx * (1 - u), ay = y - 5 + p.by * (1 - u), bl = Math.sqrt(p.bx * p.bx + p.by * p.by) || 1, vx = -p.bx / bl, vy = -p.by / bl;
    for (i = 1; i <= 4; i++) rect(g, ax - vx * (12 + i * 7) - 1, ay - vy * (12 + i * 7), 3, 1, i % 2 ? WHITE : c[3]);
    arrow(g, ax, ay, vx, vy, rnd(13 * s), c[5], c[7], c[1]);
    return;
  }
  if (p.m === 2) {      // 과녁과 지는 잎
    var R = rnd(7 * s * ease(sg(f, 0, .14))), ty = y - 18, k = sg(f, .1, .5);
    if (R > 2) { odisc(g, x, ty, R, c[6]); disc(g, x, ty, R - 2, c[2]); disc(g, x, ty, max(1, R - 4), c[6]); rect(g, x - 1, ty - 1, 2, 2, c[2]);
      var wob = k < 1 ? rnd(sin(k * 40) * 1.5 * (1 - k)) : 0, bl2 = Math.sqrt(p.bx * p.bx + p.by * p.by) || 1;
      odots(g, x, ty, x + p.bx / bl2 * 9, ty + p.by / bl2 * 9 + wob, 4, 1, c[5]); rect(g, x + p.bx / bl2 * 10 - 1, ty + p.by / bl2 * 10 + wob - 2, 2, 4, c[1]); }
    for (i = 0; i < (p.lean ? 2 : 4); i++) { var lx = x + (hs(i, 3) - .5) * 30 + sin(f * 9 + i) * 3, ly = y - 30 + f * 34 + hs(i, 8) * 8; rect(g, lx, ly, 3, 2, i % 2 ? c[1] : c[2]); rect(g, lx + 1, ly - 1, 1, 1, c[3]); }
    return;
  }
  var pull = f < .4 ? 5 * ease(sg(f, 0, .3)) : rnd(sin(f * 60) * 1.5 * (1 - f)), bx = x + ux * 8, by = y - 5 + uy * 8, w = rnd(11 * s);      // 긴 활
  for (i = -3; i <= 3; i++) { var bend = (3 - i * i * .33) * (f < .4 ? 1.25 : 1), qx = bx + ux * bend - uy * i * w / 3, qy = by + uy * bend + ux * i * w / 3; rect(g, qx - 2, qy - 2, 4, 4, K); }
  for (i = -3; i <= 3; i++) { bend = (3 - i * i * .33) * (f < .4 ? 1.25 : 1); rect(g, bx + ux * bend - uy * i * w / 3 - 1, by + uy * bend + ux * i * w / 3 - 1, 2, 2, c[5]); }
  dots(g, bx + uy * w, by - ux * w, bx - ux * pull, by - uy * pull, 5, 1, c[6]); dots(g, bx - uy * w, by + ux * w, bx - ux * pull, by - uy * pull, 5, 1, c[6]);
  if (f < .4) arrow(g, bx + ux * (9 - pull), by + uy * (9 - pull), ux, uy, 12, c[5], c[7], c[1]);
});
HV.robinhood = { cast: function (c, gr) { rise(c, '#6ab05a', gr); c.pose('back', 0.2, 2); put(c, 'robinhood', 0, c.ux, c.uy, gr, { dur: .55, sf: .25 }); },
  beat: function (c, i, l, gr) {
    put(c, 'robinhood', 1, c.cx, c.cy, gr, { dur: .18, sf: .6, ein: .01, eout: .01 });
    c.at(c.calm ? 0 : 0.18, function () { impact(c, c.cx, c.cy, '#6ab05a', '#c8302e', 22, 'arrow', gr); put(c, 'robinhood', 2, c.cx, c.cy, gr, { dur: 1.0, sf: .4 }); });
  },
  chain: function (c, a, b) { c.line(a[0], a[1], b[0], b[1], '#6ab05a', { dur: 0.2, w: 1 }); } };
// 장영실. 화차가 나무 틀에서 불화살을 차례로 쏘아 올리고, 떨어지는 자리마다 불꽃이 핀다.
piece('jangyeongsil', ['#ff8a3a', '#8a5a34', '#ffd060', '#ffb03a', '#5a3a20', '#d8d0c0', '#3a3a44', '#e8e2d0', '#c8302e'], function (g, p, f, x, y, s, c, A) {
  var i, t = f * p.dur, d = p.dx < 0 ? -1 : 1;
  if (p.m === 2) {      // 불꽃 한 송이
    var r = (4 + 12 * ease(f)) * s;
    for (i = 0; i < 8; i++) { var a = i * T2 / 8 + .4; rect(g, x + cos(a) * r - 1, y - 4 + sin(a) * r * .8 - 1, 3, 3, i % 2 ? c[1] : c[3]); if (f < .6) rect(g, x + cos(a) * r * .55 - 1, y - 4 + sin(a) * r * .44 - 1, 2, 2, WHITE); }
    return;
  }
  if (p.m === 1) {      // 날아가는 불화살들 (화차 → 떨어질 자리)
    var n = p.lean ? 3 : 6;
    for (i = 0; i < n; i++) {
      var u = sg(f, i * .09, .5 + i * .09); if (u <= 0 || u >= 1) continue;
      var ox = (hs(i, 3) - .5) * 30, oy = (hs(i, 6) - .5) * 18, sx = p.bx + d * 12, sy = p.by - 8, H = 70 + hs(i, 2) * 14;
      var ax = x + sx + (ox - sx) * u, ay = y + sy + (oy - sy) * u - H * 4 * u * (1 - u) * .5, vx = ox - sx, vy = oy - sy - H * 2 * (1 - 2 * u), vl = Math.sqrt(vx * vx + vy * vy) || 1;
      arrow(g, ax, ay, vx / vl, vy / vl, 9, c[2], c[7], c[9]);
      rect(g, ax - vx / vl * 12 - 1, ay - vy / vl * 12 - 1, 3, 3, c[1]); rect(g, ax - vx / vl * 15 - 1, ay - vy / vl * 15 - 1, 2, 2, c[3]); rect(g, ax - vx / vl * 19, ay - vy / vl * 19, 2, 2, c[6]);
    }
    return;
  }
  var bx = x + d * 10, by = y + 2, lit = min(12, rnd(t / .07));      // 화차: 바퀴, 채, 불화살 틀
  dots(g, bx - d * 4, by - 2, bx - d * 12, by + 3, 5, 2, c[2]);
  fr(g, bx, d, -5, by - 10, 6, 8, c[2], 1); fr(g, bx, d, 1, by - 12, 6, 8, c[2], 1); fr(g, bx, d, -5, by - 10, 12, 1, c[5]);
  for (i = 0; i < 12; i++) { var cxn = (i % 4) * 3 - 4, cyn = (i / 4 | 0) * 2 + (i % 4 > 1 ? -2 : 0); fr(g, bx, d, cxn, by - 8 + cyn, 1, 1, i < lit && i >= lit - 4 ? c[3] : i < lit ? c[7] : c[8]); }
  odisc(g, bx, by + 1, 4, c[5]); disc(g, bx, by + 1, 2, c[2]); rect(g, bx, by + 1, 1, 1, c[3]);
  if (lit < 12) { spark(g, bx + d * 9, by - 13, 3, c[3]); fr(g, bx, d, 7, by - 14, 3, 2, c[1]); }
  for (i = 0; i < 4; i++) { var age = t - i * .12; if (age > 0 && age < .9) { g.globalAlpha = A * (1 - age / .9); disc(g, bx - d * (8 + age * 12) + i, by - 6 - age * 8 - i * 2, 2 + min(3, age * 5), c[6]); } }
  g.globalAlpha = A;
});
HV.jangyeongsil = { cast: function (c, gr) { rise(c, '#ff8a3a', gr); },
  mark: function (c, e, gr) { put(c, 'jangyeongsil', 0, c.ux, c.uy, gr, { dur: e.dur + 0.6, sf: .3 }); put(c, 'jangyeongsil', 1, c.cx, c.cy, gr, { dur: e.dur + 0.1, sf: .45, ein: .01, eout: .01 }); c.fx('sigil', { x: c.cx, y: c.cy, r: 24, sides: 0, c: '#ff8a3a', dur: e.dur + 0.6 }); },
  beat: function (c, i, l, gr) {
    var x = c.cx + c.rnd(1), y = c.cy + c.rnd(1);
    put(c, 'jangyeongsil', 2, x, y, gr, { dur: .4, sf: .5 }); c.burst(x, y, ['#ff8a3a', '#ffd060', WHITE], 6, { spd: 40, life: 0.3 }); c.light(c.cx, c.cy, 30, '#ff8a3a', 0.6, 0.25).boom('emberPop');
    if (l) impact(c, c.cx, c.cy, '#ff8a3a', '#ffd060', 36, 'fireRoar', gr);
  } };
// ── 승려 ──
// 손오공. 근두운이 발밑에 깔리고, 금테 두른 붉은 여의봉이 돌면서 쭉쭉 늘어났다 줄어든다. 불어 낸 털 두 올이 펑 하고 구름이 된다.
piece('sunwukong', ['#e2b848', '#c0302a', '#fff0b0', '#ffd060', '#f4efe2', '#c8c0d0', '#8a5a20'], function (g, p, f, x, y, s, c, A) {
  var i, t = f * p.dur;
  if (p.m === 1) {      // 근두운
    var d = p.dx < 0 ? -1 : 1, bob = rnd(sin(t * 6));
    fr(g, x, -d, 9, y + 5 + bob, 5, 2, c[5], 1); fr(g, x, -d, 14, y + 4 + bob, 3, 1, c[5], 1);
    for (i = -1; i <= 1; i++) odisc(g, x + i * 6, y + 6 + bob + (i ? 1 : 0), i ? 3 : 4, c[5]);
    rect(g, x - 8, y + 8 + bob, 17, 2, c[6]);
    rect(g, x - 5, y + 5 + bob, 2, 1, c[1]); rect(g, x - 4, y + 6 + bob, 1, 1, c[1]); rect(g, x + 4, y + 5 + bob, 2, 1, c[1]); rect(g, x + 5, y + 6 + bob, 1, 1, c[1]);
    return;
  }
  if (p.m === 2) {      // 털 두 올이 구름으로
    for (var sd = -1; sd <= 1; sd += 2) {
      var u = sg(f, 0, .4), hx = x + sd * 22 * s * u, hy = y - 8 - 14 * sin(PI * u);
      if (u < 1) { rect(g, hx, hy, 1, 3, c[7]); rect(g, hx + 1, hy + 1, 1, 1, c[7]); continue; }
      var k = sg(f, .4, 1), r = rnd((3 + 3 * ease(sg(k, 0, .3))) * s);
      g.globalAlpha = A * (1 - k * k);
      for (i = -1; i <= 1; i++) odisc(g, hx + i * r, y - 6 + (i ? 1 : -1) - 4 * k, r - (i ? 1 : 0), c[5]);
      if (k < .4) spark(g, hx, y - 7, r + 3, c[3]);
    }
    g.globalAlpha = A;
    return;
  }
  var spin = f < .6, a = Math.atan2(p.dy, p.dx) + ease(sg(f, 0, .6)) * T2 * 1.25, grow = spin ? ease(sg(f, 0, .45)) : 1 - .65 * sg(f, .72, 1), R = (10 + 24 * grow) * s, ca = cos(a), sa = sin(a) * .62, py = y - 4;
  if (spin) for (i = 8; i >= 1; i--) { var ak = a - i * .2, z = max(2, 5 - (i >> 1)); rect(g, x + cos(ak) * R - z / 2, py + sin(ak) * .62 * R - z / 2, z, z, i % 2 ? c[1] : c[2]); }
  odots(g, x + ca * 3, py + sa * 3, x + ca * R, py + sa * R, max(4, rnd(R / 3.2)), 3, c[2]);
  Bx(g, x + ca * R - 2, py + sa * R - 2, 4, 4, c[1]); Bx(g, x + ca * 3 - 2, py + sa * 3 - 2, 4, 4, c[1]); rect(g, x + ca * R * .5 - 1, py + sa * R * .5 - 1, 3, 3, c[1]);
  if (f > .58 && f < .76) spark(g, x + ca * R, py + sa * R, rnd(6 * s), c[3]);
});
HV.sunwukong = { cast: function (c, gr) { rise(c, '#e2b848', gr); put(c, 'sunwukong', 1, c.ux, c.uy, gr, { dur: 1.3, sf: .4 }); },
  beat: function (c, i, l, gr) { put(c, 'sunwukong', 0, c.ux, c.uy, gr, { dur: .75, sf: .35 }); put(c, 'sunwukong', 2, c.ux, c.uy, gr, { dur: .9, d: .2, sf: .6 }); impact(c, c.ux, c.uy, '#e2b848', '#c0302a', 36, 'whirl', gr); c.burst(c.ux, c.uy - 0.4, ['#c8903a', '#e2b848'], 8, { spd: 40, life: 0.5 }); } };
// 서산대사. 고리 달린 지팡이를 짚자 고리가 울리고, 염주 한 줄이 둘레를 돈다. 아군 발밑에 연꽃이 핀다.
piece('seosan', ['#e8d8a0', '#a8302a', '#fff6d8', '#fff0b0', '#7a5434', '#d8a840', '#5a3a20', '#f0a0b8', '#7ad0a0', '#f8d0dc'], function (g, p, f, x, y, s, c, A) {
  var i, t = f * p.dur;
  if (p.m) {      // 연꽃
    var q = ease(sg(f, 0, .3)), by = y + 9, o = rnd(5 * q);
    Bx(g, x - 8, by, 17, 1, c[9]);
    Bx(g, x - 3 - o, by - 4, 3, 4, c[8]); Bx(g, x + 1 + o, by - 4, 3, 4, c[8]); Bx(g, x - 1, by - 6, 3, 6, c[10]); rect(g, x, by - 4, 1, 3, c[8]);
    if (o > 2) { Bx(g, x - 6 - o, by - 2, 2, 2, c[10]); Bx(g, x + 5 + o, by - 2, 2, 2, c[10]); }
    if (q >= 1) { var u = sg(f, .3, 1); rect(g, x - 4, y - 12 - rnd(8 * u), 1, 2, c[3]); rect(g, x + 4, y - 9 - rnd(10 * u), 1, 2, c[8]); }
    return;
  }
  var d = p.dx < 0 ? -1 : 1, sx = x + d * 9, top = y - rnd(25 * s), jig = t < .9 ? rnd(sin(t * 40) * 1.3) : 0, r = (8 + 16 * ease(sg(f, 0, .2))) * s, n = p.lean ? 8 : 14;
  for (i = 0; i < n; i++) { var a = i * T2 / n + t * 1.2, big = i % 7 === 0 ? 1 : 0, bx = x + cos(a) * r, by2 = y + 5 + sin(a) * r * .5; rect(g, bx - 2, by2 - 2, 4 + big, 4 + big, K); rect(g, bx - 1, by2 - 1, 2 + big, 2 + big, big ? c[2] : c[7]); }
  Bx(g, sx, top + 6, 1, y + 6 - top - 6, c[5]);
  rect(g, sx - 3, top - 1, 7, 7, K); rect(g, sx - 2, top, 5, 5, c[6]); rect(g, sx - 1, top + 1, 3, 3, K);
  Bx(g, sx - 5 + jig, top + 5, 2, 2, c[6]); Bx(g, sx + 4 - jig, top + 5, 2, 2, c[6]);
  for (i = 0; i < 2; i++) { var u = (t * 1.6 + i * .5) % 1; if (t < 1.1) { g.globalAlpha = A * (1 - u); rect(g, sx - 7 - 8 * u, top + 1, 1, 4, c[3]); rect(g, sx + 7 + 8 * u, top + 1, 1, 4, c[3]); } }
  g.globalAlpha = A;
});
HV.seosan = { cast: function (c, gr) { rise(c, '#e8d8a0', gr); c.pose('sink', 0.3, 2); },
  beat: function (c, i, l, gr) { c.fx('sigil', { x: c.ux, y: c.uy, r: 32, sides: 8, c: '#a8302a', dur: 1.2 }); put(c, 'seosan', 0, c.ux, c.uy, gr, { dur: 1.6, sf: .4 }); allyGlow(c, '#e8d8a0', '#a8302a', 'chant', gr); c.hits(function (x, y, k) { put(c, 'seosan', 1, x, y, gr, { dur: 1.3, d: .1 + k * .06, sf: .6 }); }, c.lite ? 2 : 5); } };
// 곤. 가위, 보, 바위. 손 모양이 차례로 나오고, 마지막 주먹에 기운이 타오른다.
var G_ROCK = ['.0000000.', '056565650', '056565650', '055555550', '066666550', '055555650', '055555650', '.0555550.', '..00000..'];
var G_PAPER = ['.0.0.0.0.', '050505050', '050505050', '050505050', '055555550', '055555550', '.0555550.', '..05550..', '...000...'];
var G_SCIS = ['00.....00', '050...050', '050...050', '.050.050.', '.050.050.', '..05550..', '.0555550.', '.0555550.', '..00000..'];
piece('wusong', ['#e8a040', '#c8402a', '#ffe45c', '#ffc040', '#f0c8a0', '#c89070', '#7ae0a0'], function (g, p, f, x, y, s, c, A) {
  var d = p.dx < 0 ? -1 : 1, i, last = p.m === 2, q = ease(sg(f, 0, last ? .22 : .4)), hx = x - d * rnd(16 * (1 - q)) - d * 3, hy = y - 16 - (last ? rnd(8 * (1 - q)) : 0), n = p.lean ? 4 : 7, k = sg(f, last ? .22 : .4, 1);
  for (i = 0; i < n; i++) { var a = i * T2 / n + f * 9, r = (last ? 15 + 2 * sin(f * 40 + i) : 16 * (1 - q) + 7) * s; rect(g, hx + cos(a) * r - 1, hy + sin(a) * r * .8 - (last ? 3 : 1), 2, last ? 6 : 2, i % 2 ? c[1] : c[3]); }
  stamp(g, last ? G_ROCK : p.m ? G_PAPER : G_SCIS, c, hx, hy, 2, d < 0);
  if (q < 1) return;
  g.globalAlpha = A * (1 - k);
  if (!p.m) odots(g, x - d * 10, y + 3, x + d * 10, y - 13, 7, 2, WHITE);
  else if (!last) { odisc(g, x + d * 4, y - 5, rnd(4 * s), c[7]); ringD(g, x + d * 4, y - 5, 7 + 9 * k, 7 + 9 * k, 8, 2, c[7], 0); }
  else for (i = 0; i < (p.lean ? 5 : 8); i++) { var a2 = i * T2 / 8 + .2, r0 = 9 + 14 * ease(k); dots(g, x + cos(a2) * r0, y - 5 + sin(a2) * r0 * .8, x + cos(a2) * (r0 + 7), y - 5 + sin(a2) * (r0 + 7) * .8, 3, 3 - (i % 2), i % 2 ? c[3] : c[1]); }
  g.globalAlpha = A;
});
HV.wusong = { cast: function (c, gr) { rise(c, '#e8a040', gr); },
  beat: function (c, i, l, gr) { c.lunge(c.dx, c.dy); put(c, 'wusong', min(2, i), c.cx, c.cy, gr, { dur: l ? .75 : .32, sf: .6, ein: .02 }); c.shape({ k: 'impact', x: c.cx, y: c.cy, dur: 0.2, c: WHITE, r: 8 }); c.burst(c.cx, c.cy - 0.2, ['#e8a040', WHITE], 5, { spd: 40, life: 0.25 }); c.shake(0.18).boom('punch'); if (l) impact(c, c.cx, c.cy, '#e8a040', '#c8402a', 30, 'quakeHit', gr); } };
// ── 신관 ──
// 허준. 큰 책이 펼쳐져 책장이 넘어가고 약초와 인삼이 떠오른다. 곁의 약탕기에서 김이 오르고, 아군에게 약초 잎이 내린다.
piece('heojun', ['#7ad0a0', '#3a8a64', '#e8e0d0', '#a0f0c0', '#a8302a', '#7a5434', '#f4ead8', '#d8b078', '#5a554c', '#c8c0b0'], function (g, p, f, x, y, s, c, A) {
  var i, t = f * p.dur;
  if (p.m) {      // 내리는 약초 잎
    for (i = 0; i < 3; i++) { var u = sg(f, i * .1, .6 + i * .1), lx = x + sin(u * 7 + i * 2) * 7 * (1 - u), ly = y - 26 + 24 * u; if (u > 0 && u < 1) { Bx(g, lx - 1, ly, 3, 2, i % 2 ? c[1] : c[2]); rect(g, lx, ly - 1, 1, 1, c[3]); } }
    if (f > .5) { g.globalAlpha = A * (1 - sg(f, .5, 1)); ringD(g, x, y + 5, 7, 3.5, 8, 2, c[1], t * 2); spark(g, x, y - 13, 3, c[1]); g.globalAlpha = A; }
    return;
  }
  var w = rnd(11 * s * ease(sg(f, 0, .15))), by = y - 27 + rnd(sin(t * 4)), d = p.dx < 0 ? -1 : 1, px = x + d * 14, py = y + 1;
  Bx(g, px - 3, py, 7, 5, c[9]); Bx(g, px - 2, py - 2, 5, 1, c[10]); fr(g, px, d, 4, py + 1, 3, 1, c[9], 1); rect(g, px - 3, py + 1, 7, 1, c[10]);      // 약탕기
  for (i = 0; i < 3; i++) { var u3 = (t * 1.1 + i * .33) % 1; g.globalAlpha = A * (1 - u3) * .8; rect(g, px - 1 + rnd(sin(u3 * 6 + i) * 2), py - 5 - 10 * u3, 2, 2, c[3]); }
  g.globalAlpha = A;
  if (w < 4) return;
  rect(g, x - w - 2, by - 6, w * 2 + 5, 13, K); rect(g, x - w - 1, by - 4, w * 2 + 3, 10, c[5]);
  rect(g, x - w, by - 5, w, 10, c[7]); rect(g, x + 1, by - 5, w, 10, c[7]); rect(g, x, by - 5, 1, 11, K);
  for (i = 0; i < 4; i++) { rect(g, x - w + 1, by - 3 + i * 2, w - 2, 1, i % 2 ? c[2] : c[10]); rect(g, x + 2, by - 3 + i * 2, w - 3, 1, i % 2 ? c[10] : c[2]); }
  rect(g, x + w - 3, by + 2, 2, 2, c[5]);
  var fl = (t * 2.2) % 1; Bx(g, x + rnd((w - 1) * (1 - 2 * fl)), by - 6 - rnd(2 * sin(PI * fl)), 1, 10, c[3]);
  for (i = 0; i < (p.lean ? 2 : 4); i++) {      // 책에서 오르는 약초와 인삼
    var u2 = (t * .9 + i * .25) % 1, hx = x + (i - 1.5) * 6 + rnd(sin(t * 5 + i) * 2), hy = by - 10 - 14 * u2;
    g.globalAlpha = A * (1 - u2 * u2);
    if (i === 1) { Bx(g, hx, hy, 2, 4, c[8]); rect(g, hx - 1, hy + 4, 1, 2, c[8]); rect(g, hx + 2, hy + 4, 1, 2, c[8]); rect(g, hx, hy - 2, 2, 2, c[1]); }
    else { Bx(g, hx, hy, 3, 2, c[1]); rect(g, hx + 1, hy - 1, 1, 1, c[3]); }
  }
  g.globalAlpha = A;
});
HV.heojun = { cast: function (c, gr) { rise(c, '#7ad0a0', gr); put(c, 'heojun', 0, c.ux, c.uy, gr, { dur: 1.6, sf: .5 }); },
  beat: function (c, i, l, gr) { allyGlow(c, '#7ad0a0', '#e8e0d0', 'heal', gr); c.hits(function (x, y, k) { put(c, 'heojun', 1, x, y, gr, { dur: 1.1, d: .15 + k * .06, sf: .6 }); }, c.lite ? 2 : 5); } };
// 나이팅게일. 높이 든 등불이 따뜻한 빛을 둥글게 퍼뜨리고, 작은 불빛이 아군마다 날아가 머리 위에 앉는다.
piece('nightingale', ['#ffd880', '#c8903a', '#fff6d8', '#ffe8a0', '#5a554c', '#ff9a3c', '#8a8478'], function (g, p, f, x, y, s, c, A) {
  var t = f * p.dur, d = p.dx < 0 ? -1 : 1;
  if (p.m) {      // 날아와 앉는 불빛
    var u = ease(sg(f, 0, .32)), fx = x + (p.bx + d * 7) * (1 - u), fy = y - 15 + (p.by - 9) * (1 - u) - 10 * sin(PI * u), fl = sin(t * 30) > 0 ? 1 : 0;
    if (u >= 1) { g.globalAlpha = A * .7; ringD(g, x, y - 15, 5, 5, 8, 1, c[1], t * 3); g.globalAlpha = A; }
    Bx(g, fx - 1, fy - 2, 3, 4, c[6]); rect(g, fx, fy - 3 - fl, 1, 2, c[6]); rect(g, fx, fy - 1, 1, 2, c[3]);
    return;
  }
  var up = ease(sg(f, 0, .2)), lx = x + d * 7, ly = y - 10 - 14 * up, fl2 = sin(t * 26) > 0 ? 1 : 0, r = (10 + 26 * ease(sg(f, .1, .5))) * s, n = p.lean ? 12 : 22;
  g.globalAlpha = A * .75; ringD(g, x, y + 5, r, r * .5, n, 2, c[1], t * .6); ringD(g, x, y + 5, r * .6, r * .3, n >> 1, 1, c[3], -t * .8);
  g.globalAlpha = A * .5; ringD(g, lx, ly, 9 + fl2, 9 + fl2, 10, 2, c[1], t); ringD(g, lx, ly, 14, 14, 8, 1, c[3], -t);
  g.globalAlpha = A;
  rect(g, lx - 2, ly - 9, 5, 1, c[5]); rect(g, lx - 2, ly - 9, 1, 3, c[5]); rect(g, lx + 2, ly - 9, 1, 3, c[5]);
  Bx(g, lx - 2, ly - 4, 5, 7, c[1]); Bx(g, lx - 2, ly - 6, 5, 2, c[5]); Bx(g, lx - 3, ly + 3, 7, 2, c[5]);
  rect(g, lx - 2, ly - 4, 1, 7, c[3]); rect(g, lx, ly - 2 - fl2, 1, 4 + fl2, c[6]); rect(g, lx, ly, 1, 2, WHITE);
});
HV.nightingale = { cast: function (c, gr) { rise(c, '#ffd880', gr); put(c, 'nightingale', 0, c.ux, c.uy, gr, { dur: 1.7, sf: .5 }); },
  beat: function (c, i, l, gr) { allyGlow(c, '#ffd880', '#f0f0f4', 'heal', gr); c.hits(function (x, y, k) { if (abs(x - c.ux) + abs(y - c.uy) > .5) put(c, 'nightingale', 1, x, y, gr, { dur: 1.2, d: .2 + k * .07, sf: .6 }); }, c.lite ? 2 : 5); } };
// 시노부. 보랏빛 나비 떼가 돌며 퍼지고 등꽃 송이가 늘어진다. 맞은 적 머리 위에 나비가 한 마리씩 앉는다.
function fly(g, x, y, open, c) {
  if (open) { Bx(g, x - 4, y - 3, 3, 3, c[1]); Bx(g, x + 2, y - 3, 3, 3, c[1]); Bx(g, x - 3, y + 1, 2, 2, c[3]); Bx(g, x + 2, y + 1, 2, 2, c[3]); rect(g, x - 3, y - 2, 1, 1, c[5]); rect(g, x + 3, y - 2, 1, 1, c[5]); }
  else { Bx(g, x - 1, y - 4, 2, 6, c[1]); rect(g, x, y - 3, 1, 2, c[5]); }
  rect(g, x, y - 3, 1, 6, K);
}
piece('huatuo', ['#b890e8', '#5a3a8a', '#9fe8d8', '#d8b0ff', '#f0c8f0', '#e8f8f0'], function (g, p, f, x, y, s, c, A) {
  var i, j, t = f * p.dur;
  if (p.m) {
    var u = ease(sg(f, 0, .3)); fly(g, x + rnd(8 * (1 - u)), y - 15 - rnd(10 * (1 - u)), (t * 5 | 0) % 2, c);
    if (u >= 1) for (i = 0; i < 2; i++) { var k = (t * 1.2 + i * .5) % 1; g.globalAlpha = A * (1 - k); rect(g, x - 3 + i * 6, y - 9 + 10 * k, 1, 2, c[1]); }
    g.globalAlpha = A;
    return;
  }
  for (i = 0; i < (p.lean ? 2 : 4); i++) {      // 늘어진 등꽃 송이
    var wx = rnd(x + (i - 1.5) * 15), wy = y - 46 + rnd(12 * ease(sg(f, i * .05, .4 + i * .05)));
    rect(g, wx, wy - 4, 1, 4, c[2]);
    for (j = 0; j < 5; j++) { var w = j < 2 ? 4 : 5 - j, o2 = (j % 2) - (w >> 1); rect(g, wx + o2 - 1, wy + j * 3 - 1, w + 2, 4, K); rect(g, wx + o2, wy + j * 3, w, 2, j % 2 ? c[5] : c[1]); rect(g, wx + o2, wy + j * 3, 1, 1, c[6]); }
  }
  if (f < .18) odots(g, x - 12, y + 2, x - 12 + 26 * sg(f, 0, .1), y + 2 - 16 * sg(f, 0, .1), 7, 1, c[6]);
  var n = p.lean ? 4 : 7, r0 = ease(sg(f, 0, .6));
  for (i = 0; i < n; i++) { var a = i * T2 / n + t * 2.2, r = (6 + 30 * r0) * s * (.6 + .4 * hs(i, 3)); fly(g, x + cos(a) * r, y - 8 + sin(a) * r * .55 - 4 * sin(t * 5 + i), ((t * 10 | 0) + i) % 2, c); }
});
HV.huatuo = { cast: function (c, gr) { rise(c, '#b8d070', gr); },
  beat: function (c, i, l, gr) { put(c, 'huatuo', 0, c.ux, c.uy, gr, { dur: 1.5, sf: .5 }); c.fx('stain', { x: c.ux, y: c.uy, r: 32, c: '#6a5a8a', dur: 1.6 }); impact(c, c.ux, c.uy, '#b890e8', '#5a3a8a', 40, 'holy', gr); c.hits(function (x, y, k) { put(c, 'huatuo', 1, x, y, gr, { dur: 1.2, d: .2 + k * .06, sf: .6 }); }, c.lite ? 2 : 5); } };
// ── 법사 ──
// 세종대왕. 두루마리가 펼쳐지고, 글자를 새긴 네모 활자가 하나씩 떨어져 땅에 글자를 찍는다.
function glyphRuns(g, G, x, y, zx, zy, col) {      // 5×5 글자: 이어진 가로줄은 한 번에
  for (var r = 0; r < 5; r++) for (var q = 0, k; q < 5; q = k + 1) { k = q; if (!(G[r] & (16 >> q))) continue; while (k < 4 && (G[r] & (16 >> (k + 1)))) k++; rect(g, x + q * zx, y + r * zy, (k - q + 1) * zx, zy, col); }
}
piece('sejong', ['#ffd870', '#c0303a', '#fff6d8', '#fff0b0', '#f4ead8', '#2a2228', '#7a5434', '#e8d8b0'], function (g, p, f, x, y, s, c, A) {
  var i, j, t = f * p.dur;
  if (p.m) {      // 활자 비
    var n = p.lean ? 4 : 7;
    for (i = 0; i < n; i++) {
      var a = i * T2 / n + .5, rr = i ? 21 * s * (.65 + .35 * hs(i, 4)) : 0, gx = rnd(x + cos(a) * rr), gy = rnd(y + 4 + sin(a) * rr * .55), land = .12 + i * .06, u = sg(f, land - .12, land), G = GLYPH[i % GLYPH.length], k = sg(f, land, land + .3);
      if (u <= 0) continue;
      if (u >= 1) { g.globalAlpha = A * (1 - sg(f, land + .35, 1) * .7); glyphRuns(g, G, gx - 5, gy - 2, 2, 1, f < land + .12 ? c[1] : c[6]); }
      if (k >= 1) continue;
      var by = gy - 12 - 46 * (1 - u) * (1 - u) - (u >= 1 ? 10 * sin(PI * k) : 0);
      g.globalAlpha = A * (1 - k);
      Bx(g, gx - 6, by, 12, 12, i % 2 ? c[1] : c[8]); rect(g, gx - 6, by + 10, 12, 2, c[7]); glyphRuns(g, G, gx - 5, by + 1, 2, 2, c[6]);
    }
    g.globalAlpha = A;
    return;
  }
  var w = rnd(14 * s * ease(sg(f, 0, .2))), by2 = y - 31;
  if (w < 3) return;
  Bx(g, x - w, by2, w * 2, 11, c[5]); rect(g, x - w, by2, w * 2, 1, c[2]); rect(g, x - w, by2 + 10, w * 2, 1, c[2]);
  for (i = 0; i < 6; i++) { var cx2 = x - 13 + i * 5; if (abs(cx2 + 1 - x) > w - 3) continue; for (j = 0; j < 3; j++) rect(g, cx2 - (j % 2), by2 + 2 + j * 3, 2 + ((i + j) % 2), 1 + (j % 2), c[6]); }
  Bx(g, x - w - 2, by2 - 2, 2, 15, c[7]); Bx(g, x + w, by2 - 2, 2, 15, c[7]);
  spark(g, x, by2 - 6 - rnd(3 * sin(t * 6)), 2, c[1]);
});
HV.sejong = { cast: function (c, gr) { rise(c, GOLD, gr); put(c, 'sejong', 0, c.ux, c.uy, gr, { dur: 1.2, sf: .5 }); put(c, 'sejong', 1, c.cx, c.cy, gr, { dur: 1.5, sf: .62 }); },
  beat: function (c, i, l, gr) { impact(c, c.cx, c.cy, GOLD, '#c0303a', 36, 'runeTick', gr); c.fx('sigil', { x: c.cx, y: c.cy, r: 26, sides: 4, c: GOLD, dur: 1.0 }); } };
// 제갈량. 흰 깃털 부채를 한 번 젓자, 바람 줄기를 탄 불길이 길을 따라 번져 가고 불티가 남는다.
piece('zhugeliang', ['#ff8a3a', '#c8322c', '#ffd060', '#ffb03a', '#f4f0e8', '#c8c0b0', '#3a2a22', '#9fd8e0'], function (g, p, f, x, y, s, c, A) {
  var ux = p.dx, uy = p.dy, i, j, t = f * p.dur, L = min(94, p.reach);
  if (p.m) {      // 불바람
    var l = L * ease(sg(f, 0, .5)), st = p.lean ? 12 : 7, die = sg(f, .55, 1);
    for (i = 0; i < 2; i++) for (j = 4; j < l; j += 5) { var w = (i ? 9 : -9) + sin(j * .11 - t * 14 + i * 2) * 3; rect(g, x + ux * j - uy * w, y - 4 + uy * j + ux * w, 3, 1, j % 10 ? c[8] : WHITE); }
    for (i = 8; i < l; i += st) {
      var w2 = sin(i * .14 - t * 16) * 5, h = rnd((5 + 4 * sin(t * 30 + i) + (l - i < 12 ? 5 : 0)) * s * (1 - die)), fx2 = x + ux * i - uy * w2, fy2 = y + 5 + uy * i + ux * w2;
      if (h > 3) { var h1 = rnd(h * .45), h2 = rnd(h * .8); rect(g, fx2 - 4, fy2 - h1 - 1, 8, h1 + 1, c[2]); rect(g, fx2 - 3, fy2 - h2 - 1, 6, h2 - h1 + 1, c[2]); rect(g, fx2 - 2 + (i % 2), fy2 - h - 1, 3, h - h2 + 1, c[2]);
        rect(g, fx2 - 3, fy2 - h1, 6, h1, c[1]); rect(g, fx2 - 2, fy2 - h2, 4, h2 - h1, c[1]); rect(g, fx2 - 1 + (i % 2), fy2 - h, 1, h - h2, c[3]); rect(g, fx2 - 1, fy2 - h1, 2, h1, c[3]); }
      else rect(g, fx2 + sin(i) * 3, fy2 - 3 - 12 * die * hs(i, 2), 1, 1, i % 2 ? c[3] : c[1]);
    }
    if (f < .5) spark(g, x + ux * l, y - 3 + uy * l, rnd(5 * s), c[3]);
    return;
  }
  var d = ux < 0 ? -1 : 1, th = -1.0 + 1.7 * ease(sg(f, .08, .4)), hx = x + d * 8, hy = y - 6;      // 깃털 부채
  var a, R9 = 10 * s;
  for (i = -3; i <= 3; i++) { a = -PI / 2 + d * (th + i * .24); rect(g, hx + cos(a) * R9 - 2, hy + sin(a) * R9 - 2, 5, 5, K); rect(g, hx + cos(a) * R9 * .6 - 2, hy + sin(a) * R9 * .6 - 2, 4, 4, K); }
  for (i = -3; i <= 3; i++) { a = -PI / 2 + d * (th + i * .24); dots(g, hx + cos(a) * 3, hy + sin(a) * 3, hx + cos(a) * R9, hy + sin(a) * R9, 4, 3, i % 2 ? c[6] : c[5]); rect(g, hx + cos(a) * R9 - 1, hy + sin(a) * R9 - 1, 2, 2, c[2]); }
  Bx(g, hx - 1, hy + 1, 2, 5, c[7]);
  for (i = 0; i < 3; i++) { var u = sg(f, .2 + i * .08, .7 + i * .08); if (u > 0 && u < 1) { g.globalAlpha = A * (1 - u); var gx = hx + ux * (8 + 30 * u) - uy * (i - 1) * 6, gy = hy - 4 + uy * (8 + 30 * u) + ux * (i - 1) * 6; bar(g, gx, gy, ux, uy, 8, 1, c[8]); bar(g, gx + ux * 8, gy - 1, ux, uy, 3, 1, WHITE); } }
  g.globalAlpha = A;
});
HV.zhugeliang = { cast: function (c, gr) { rise(c, '#ff8a3a', gr); c.pose('back', 0.24, 2); put(c, 'zhugeliang', 0, c.ux, c.uy, gr, { dur: .9, sf: .45 }); },
  beat: function (c, i, l, gr) { c.fx('cone', { x: c.ux, y: c.uy, a: c.ang, spread: 0.5, len: 70, c: '#9fd8e0', c2: WHITE, dur: 0.5 }); put(c, 'zhugeliang', 1, c.ux, c.uy, gr, { dur: 1.0, sf: .45 }); lineHit(c, '#ff8a3a', '#ffd060', 'fireRoar', gr, function (x, y) { c.shape({ k: 'flame', x: x, y: y, dur: 0.4, c: '#ff8a3a' }); }); } };
// 고죠. 푸른 구슬과 붉은 구슬이 맞붙어 보랏빛 구슬이 되고, 땅을 파며 날아가 닿은 자리를 삼킨다.
piece('merlin', ['#b080ff', '#5a3a8a', '#f0e0ff', '#d0a0ff', '#4a9aff', '#ff4a4a', '#2a1a3a'], function (g, p, f, x, y, s, c, A) {
  var i, tl = Math.sqrt(p.tx * p.tx + p.ty * p.ty) || 1, vx = p.tx / tl, vy = p.ty / tl, t = f * p.dur;
  if (p.m === 1) {      // 삼켜지는 자리
    var R = rnd(15 * s * (1 - ease(sg(f, 0, .3)))), k = sg(f, .3, 1), cy = y - 3;
    if (R > 1) { odisc(g, x, cy, R, c[1]); disc(g, x, cy, R * .62, c[7]); disc(g, x, cy, R * .25, WHITE); }
    for (i = 0; i < (p.lean ? 5 : 8); i++) { var a = i * T2 / 8 + .2, rr = f < .3 ? 26 * (1 - sg(f, 0, .3)) + 6 : 6 + 28 * ease(k); g.globalAlpha = A * (f < .3 ? 1 : 1 - k); Bx(g, x + cos(a) * rr - 1, cy + sin(a) * rr * .7 - 1, 3, 3, i % 2 ? c[1] : c[2]); }
    if (k > 0) { g.globalAlpha = A * (1 - k); ringD(g, x, y + 5, 8 + 24 * ease(k), 4 + 12 * ease(k), 14, 2, c[3], 0); }
    g.globalAlpha = A;
    return;
  }
  if (p.m === 2) {      // 파인 길
    var n = max(4, rnd(tl / 5)), m = n * sg(f, 0, .12), px, py;
    for (i = 1; i <= m; i++) { px = x + p.tx * i / n; py = y + 5 + p.ty * i / n; rect(g, px - 3, py - 2, 6, 4, c[2]); }
    for (i = 1; i <= m; i++) { px = x + p.tx * i / n; py = y + 5 + p.ty * i / n; rect(g, px - 2, py - 1, 4, 2, K); if (f < .4 && i % 2) rect(g, px - 1, py - 1, 2, 1, c[1]); }
    return;
  }
  var a1 = ease(sg(f, 0, .42)), gro = sg(f, .42, .6), go = sg(f, .6, 1), ox = x + vx * 9, oy = y - 6 + vy * 9, sx = ox + (p.tx - vx * 9) * go * go, sy = oy + (p.ty - vy * 9 + 3) * go * go;
  if (a1 < 1) {
    for (i = -1; i <= 1; i += 2) { var bx = ox - vy * i * 11 * (1 - a1), by = oy + vx * i * 11 * (1 - a1) - 2; ringD(g, bx, by, 6, 6, 4, 1, i < 0 ? c[5] : c[6], t * 8 * i); odisc(g, bx, by, 3, i < 0 ? c[5] : c[6]); rect(g, bx - 1, by - 1, 2, 2, WHITE); }
    return;
  }
  var R2 = rnd((3 + 4 * gro) * s);
  for (i = 1; i <= 3; i++) if (go > i * .1) { g.globalAlpha = A * (.5 - i * .12); disc(g, sx - vx * i * 9 * go, sy - vy * i * 9 * go, max(1, R2 - i), c[1]); }
  g.globalAlpha = A;
  odisc(g, sx, sy, R2, c[1]); disc(g, sx - 1, sy - 1, max(1, R2 - 3), c[3]);
  for (i = 0; i < 4; i++) { var a2 = t * 20 + i * PI / 2; rect(g, sx + cos(a2) * (R2 + 3) - 1, sy + sin(a2) * (R2 + 3) - 1, 2, 2, i % 2 ? c[5] : c[6]); }
});
HV.merlin = { cast: function (c, gr) { rise(c, '#c8e8ff', gr); },
  mark: function (c, e, gr) { c.fx('sigil', { x: c.cx, y: c.cy, r: 18, sides: 0, c: '#b080ff', dur: e.dur + 0.2 }); put(c, 'merlin', 2, c.ux, c.uy, gr, { dur: 1.6, d: c.calm ? 0 : e.dur * 0.6, sf: .3, L: 0 }); put(c, 'merlin', 0, c.ux, c.uy, gr, { dur: e.dur, sf: .55, ein: .03, eout: .02 }); },
  beat: function (c, i, l, gr) { c.fx('crack', { x: c.cx, y: c.cy, r: 16, n: 6, c: '#b080ff', dur: 1.4 }); put(c, 'merlin', 1, c.cx, c.cy, gr, { dur: 1.0, sf: .12, ein: .02 }); impact(c, c.cx, c.cy, '#b080ff', '#5a3a8a', 32, 'thunderBig', gr); } };
// ── 사교 ──
// 드라큘라. 붉은 달이 떠오르고 박쥐 날개 같은 망토가 펼쳐진다. 물린 적에게서 핏방울이 주인에게 돌아온다.
piece('dracula', ['#a8202a', '#4a0a14', '#ff6a6a', '#d83040', '#1a1620', '#e05060', '#7a1420'], function (g, p, f, x, y, s, c, A) {
  var i, t = f * p.dur;
  if (p.m) {      // 돌아오는 핏방울
    for (i = 0; i < (p.lean ? 2 : 4); i++) { var u = sg(f, i * .12, .55 + i * .12); if (u <= 0 || u >= 1) continue; var e = u * u, dx2 = x + p.bx * e + sin(u * PI) * (i % 2 ? 5 : -5), dy2 = y - 5 + p.by * e - 8 * sin(u * PI); Bx(g, dx2 - 1, dy2 - 1, 2, 3, c[1]); rect(g, dx2 - 1, dy2 - 1, 1, 1, c[3]); }
    if (f > .6) { g.globalAlpha = A * (1 - sg(f, .6, 1)); ringD(g, x + p.bx, y + p.by - 4, 6, 6, 6, 2, c[3], t * 4); g.globalAlpha = A; }
    return;
  }
  var R = rnd(11 * s), my = y - 22 - 14 * ease(sg(f, 0, .25)), sp = ease(sg(f, .05, .3)) * (1 - sg(f, .75, 1)), sd;
  g.globalAlpha = A * .5; ringD(g, x, my, R + 4, R + 4, 12, 2, c[1], t * .5); g.globalAlpha = A;
  odisc(g, x, my, R, c[1]); disc(g, x - 2, my - 2, R - 3, c[6]); rect(g, x + 2, my + 3, 3, 2, c[7]); rect(g, x - 5, my + 1, 2, 2, c[7]); rect(g, x + 4, my - 4, 2, 2, c[7]);
  if (sp > .05) for (sd = -1; sd <= 1; sd += 2) for (i = 0; i < 7; i++) {      // 망토 날개
    var wx = rnd(x + sd * (5 + i * 2.6 * sp)) - (sd < 0 ? 2 : 0), top = y - 10 - rnd(sin(i / 6 * PI) * 7 * sp) + (i > 4 ? (i - 4) * 2 : 0), h = 9 - (i % 3 === 2 ? 3 : 0) - (i > 4 ? i - 4 : 0);
    rect(g, wx - 1, top - 1, 4, h + 2, K); rect(g, wx, top, 2, h, i % 3 === 0 ? c[7] : c[5]); rect(g, wx, top, 2, 1, c[1]);
  }
});
HV.dracula = { cast: function (c, gr) { rise(c, '#a8202a', gr); put(c, 'dracula', 0, c.ux, c.uy, gr, { dur: 1.8, sf: .4 }); },
  beat: function (c, i, l, gr) { c.fx('wi_bat', { x: c.ux, y: c.uy, n: gr ? 10 : 7, r: 30, dur: 1.0 }); c.fx('stain', { x: c.ux, y: c.uy, r: 30, c: '#4a0a14', dur: 1.6 }); impact(c, c.ux, c.uy, '#a8202a', '#1a1620', 40, 'dark', gr); c.hits(function (x, y, k) { put(c, 'dracula', 1, x, y, gr, { dur: .8, d: .1 + k * .05, sf: .5 }); }, c.lite ? 2 : 5); } };
// 쿠라피카. 붉은 두 눈이 뜨이고, 쇠사슬 다섯 줄이 겨눈 자리로 뻗어 나가 둥글게 조인다.
piece('faust', ['#c8303a', '#5a1a2a', '#ff8a8a', '#ff4a5a', '#d0d4e0', '#7a8090', '#e8c050'], function (g, p, f, x, y, s, c, A) {
  var i, j, t = f * p.dur;
  if (p.m) {      // 사슬
    var n = p.lean ? 3 : 5, hy = y - 5, R = 20 * s * (1 - .25 * sg(f, .4, .7)), sag = 1 - sg(f, .3, .5);
    for (i = 0; i < n; i++) {
      var a = i * T2 / n + .3, q = ease(sg(f, i * .03, .25 + i * .03)), ddx = (p.tx + cos(a) * R) * q, ddy = (p.ty + 2 + sin(a) * R * .55) * q, m = min(16, Math.sqrt(ddx * ddx + ddy * ddy) / 4 | 0);
      for (j = 1; j <= m; j++) { var lx = x + ddx * j / m, ly = hy + ddy * j / m - sin(j / m * PI) * 5 * sag; if (j % 2) rect(g, lx - 2, ly - 1, 4, 2, c[5]); else rect(g, lx - 1, ly - 2, 2, 4, c[6]); }
      Bx(g, x + ddx - 2, hy + ddy - 2, 4, 4, c[7]); rect(g, x + ddx - 1, hy + ddy - 1, 2, 2, c[1]);
    }
    if (f > .35) { ringD(g, x + p.tx, y + p.ty + 5, R, R * .5, p.lean ? 10 : 16, 3, c[6], t); ringD(g, x + p.tx, y + p.ty + 4, R, R * .5, p.lean ? 10 : 16, 2, c[5], t); }
    return;
  }
  var open = sg(f, .05, .2), ey = y - 22, k, fl = f > .2 && sin(t * 22) > .5 ? 1 : 0;
  for (k = -1; k <= 1; k += 2) {      // 두 눈: 바깥쪽이 치켜 올라간 붉은 빛
    var ex = x + k * 5;
    g.globalAlpha = A * .55 * open; rect(g, ex - 7, ey, 14, 1, c[1]); g.globalAlpha = A;
    if (open < .5) { rect(g, ex - 3, ey, 6, 1, K); continue; }
    rect(g, ex - 4, ey - 1, 8, 4, K); rect(g, ex + (k > 0 ? 1 : -5), ey - 2, 4, 3, K);
    rect(g, ex - 3, ey, 6, 2, c[1]); rect(g, ex + (k > 0 ? 1 : -4), ey - 1, 3, 1, c[1]);
    rect(g, ex - 1, ey, 2, 2, fl ? WHITE : c[3]);
    g.globalAlpha = A * .6; rect(g, ex + k, ey + 3, 1, rnd(6 * sg(f, .3, .8)), c[1]); g.globalAlpha = A;
  }
});
HV.faust = { cast: function (c, gr) { rise(c, '#c8303a', gr); put(c, 'faust', 0, c.ux, c.uy, gr, { dur: 1.1, sf: .5 }); },
  beat: function (c, i, l, gr) { c.fx('sigil', { x: c.cx, y: c.cy, r: 28, sides: 5, skip: 2, c: '#c8303a', dur: 1.2 }); c.fx('stain', { x: c.cx, y: c.cy, r: 26, c: '#5a1a2a', dur: 1.6 }); put(c, 'faust', 1, c.ux, c.uy, gr, { dur: 1.2, sf: .55 }); impact(c, c.cx, c.cy, '#c8303a', '#7a4ac0', 36, 'curse', gr); } };
// 아이젠. 검은 널이 하나씩 솟아 네모난 관이 닫히고, 빛 창이 꿰뚫은 뒤 산산이 부서진다.
piece('nostradamus', ['#6a4a9a', '#1a1424', '#c8b8ff', '#8a5ad0', '#0c0a14', '#3a2a5a', '#e8e0ff'], function (g, p, f, x, y, s, c, A) {
  var i, W2 = rnd(46 * s), H = rnd(48 * s), l = rnd(x - W2 / 2), by = y + 10;
  if (p.m) {      // 닫힌 관 → 꿰뚫림 → 부서짐
    var br = sg(f, .3, 1);
    if (f < .3) {
      rect(g, l - 1, by - H - 1, W2 + 2, H + 2, c[1]); rect(g, l, by - H, W2, H, c[5]); rect(g, l + 2, by - H + 2, W2 - 4, 1, c[6]); rect(g, l + 2, by - H + 2, 1, H - 4, c[6]);
      for (i = 0; i < (p.lean ? 3 : 5); i++) if (f > i * .045) { var cx2 = rnd(l + 6 + i * (W2 - 12) / 4), cy2 = by - H + 10 + ((i * 7) % 5) * 6; rect(g, cx2, cy2 - 7, 1, 20, c[3]); rect(g, cx2 - 3, cy2, 7, 1, c[3]); rect(g, cx2, cy2, 1, 1, WHITE); }
      return;
    }
    for (i = 0; i < (p.lean ? 6 : 10); i++) {
      var a = i * T2 / 10 + .3, d2 = (6 + 30 * ease(br)) * (.6 + .4 * hs(i, 5)), sx = x + cos(a) * d2, sy = by - H / 2 + sin(a) * d2 * .8 + 26 * br * br, z = 3 + (i % 3) * 2;
      g.globalAlpha = A * (1 - br * br); rect(g, sx - z / 2 - 1, sy - z / 2 - 1, z + 2, z + 2, c[1]); rect(g, sx - z / 2, sy - z / 2, z, z, c[5]);
    }
    if (br < .3) { g.globalAlpha = A * (1 - br / .3); rect(g, l, by - H / 2 - 1, W2, 2, WHITE); rect(g, x - 1, by - H, 2, H, WHITE); }
    g.globalAlpha = A;
    return;
  }
  var qa = ease(sg(f, 0, .45)), qb = ease(sg(f, .15, .6)), qc = ease(sg(f, .3, .75)), qd = ease(sg(f, .72, .98)), hw = rnd(W2 * .22), h;      // 솟는 널: 왼쪽, 오른쪽, 뒤, 뚜껑
  if (qc > 0) { g.globalAlpha = A * .55; h = rnd(H * qc); rect(g, l + hw, by - 4 - h, W2 - hw * 2, h, c[5]); rect(g, l + hw, by - 4 - h, W2 - hw * 2, 1, c[1]); g.globalAlpha = A; }
  if (qa > 0) { h = rnd(H * qa); rect(g, l - 1, by - h - 1, hw + 2, h + 2, c[1]); rect(g, l, by - h, hw, h, c[5]); rect(g, l + 2, by - h + 2, 1, max(0, h - 4), c[6]); }
  if (qb > 0) { h = rnd(H * qb); rect(g, l + W2 - hw - 1, by - h - 1, hw + 2, h + 2, c[1]); rect(g, l + W2 - hw, by - h, hw, h, c[5]); rect(g, l + W2 - 3, by - h + 2, 1, max(0, h - 4), c[6]); }
  if (qd > 0) { h = rnd(W2 * qd); rect(g, l - 1, by - H - 4, h + 2, 5, c[1]); rect(g, l, by - H - 3, h, 3, c[5]); }
});
HV.nostradamus = { cast: function (c, gr) { rise(c, '#c8b8ff', gr); },
  mark: function (c, e, gr) { c.fx('sigil', { x: c.cx, y: c.cy, r: 26, sides: 6, skip: 2, c: '#c8b8ff', dur: e.dur + 0.2 }); put(c, 'nostradamus', 0, c.cx, c.cy, gr, { dur: e.dur + 0.1, sf: .8, eout: .04 }); },
  beat: function (c, i, l, gr) { c.fx('stain', { x: c.cx, y: c.cy, r: 30, c: '#1a1424', dur: 1.4 }); put(c, 'nostradamus', 1, c.cx, c.cy, gr, { dur: .9, sf: .45, ein: .01 }); impact(c, c.cx, c.cy, '#6a4a9a', '#1a1424', 40, 'curse', gr); } };
DS.WI_HFX = HV;      // 시험이 읽는다 (첫 서른 명의 표)
DS.WI_LIST.forEach(function (w) {
  ['', '_x'].forEach(function (sfx) {
    var id = 'w_' + w.id + sfx, S = DS.SKILLS[id]; if (!S) return;
    var H = HV[w.id] || V[S.vfx] || V[fallback(S)], gr = !!sfx;      // 첫 서른 명은 제 그림(HV), 나머지는 옛 표
    var F = { cast: function (c) { con(c); H.cast(c, gr); }, beat: function (c, i, l) { H.beat(c, i, l, gr); } };
    if (H.mark) F.mark = function (c, e) { H.mark(c, e, gr); };
    if (H.chain) F.chain = function (c, a, b, n) { H.chain(c, a, b, n); };
    if (gr) F.tier = 5;
    X.reg(id, F);
  });
});
})();
