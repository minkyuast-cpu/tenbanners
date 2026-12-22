// 전민 2.17.0 「위인」 필살기 연출 (DS.skfx). 기본은 T4, 각성(_x)은 T5 (F.tier). 그림 조각은 fillRect 픽셀로만.
//   쓰는 순간 약점 · 기세 한 줄을 띄운다 (wi.js 의 u._wiK · u._wiT).
//   새 위인: 표의 sk.vfx 에 아래 V 의 열쇠를 적는다 (없으면 겨눔 꼴에 맞는 기본 연출 · line · area · self · all · one · multi).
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
DS.WI_LIST.forEach(function (w) {
  ['', '_x'].forEach(function (sfx) {
    var id = 'w_' + w.id + sfx, S = DS.SKILLS[id]; if (!S) return;
    var H = V[S.vfx] || V[fallback(S)], gr = !!sfx;
    var F = { cast: function (c) { con(c); H.cast(c, gr); }, beat: function (c, i, l) { H.beat(c, i, l, gr); } };
    if (H.mark) F.mark = function (c, e) { H.mark(c, e, gr); };
    if (H.chain) F.chain = function (c, a, b, n) { H.chain(c, a, b, n); };
    if (gr) F.tier = 5;
    X.reg(id, F);
  });
});
})();
