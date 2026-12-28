



var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx; if (!X || !X.reg || !DS.WI_LIST) return;
var GOLD = '#ffd870', WHITE = '#ffffff';
function rect(g, x, y, w, h, c) { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); }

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

function oneHit(c, A, B, snd, grand) { c.lunge(c.dx, c.dy); c.fx('arc', { x: c.cx, y: c.cy, r: 12, a0: c.ang - 1.2, sw: 2.4, w: 3, c: A, c2: WHITE, dur: 0.3 }); impact(c, c.cx, c.cy, A, B, 26, snd || 'slash', grand); }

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





var K = '#1b1626', PI = Math.PI, T2 = PI * 2, sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, rnd = Math.round, hs = X.hs, ease = X.ease;
function u01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
function sg(f, a, b) { return u01((f - a) / (b - a)); }      // f 가 a 에서 b 로 가는 동안 0 → 1
function Bx(g, x, y, w, h, col) { rect(g, x - 1, y - 1, w + 2, h + 2, K); rect(g, x, y, w, h, col); }      // 테를 두른 네모 (밝은 땅에서도 읽힌다)
function fr(g, x, d, o, y, w, h, col, ol) { var l = d > 0 ? x + o : x - o - w; if (ol) rect(g, l - 1, y - 1, w + 2, h + 2, K); rect(g, l, y, w, h, col); }      // 보는 쪽(d)에 맞춰 뒤집는 네모
function spark(g, x, y, r, col) { rect(g, x - r, y, r * 2 + 1, 1, col); rect(g, x, y - r, 1, r * 2 + 1, col); rect(g, x - 1, y - 1, 3, 3, WHITE); }
function ringD(g, x, y, rx, ry, n, w, col, ph) { for (var i = 0; i < n; i++) { var a = i * T2 / n + (ph || 0); rect(g, x + cos(a) * rx - w / 2, y + sin(a) * ry - w / 2, w, w, col); } }
function dots(g, x0, y0, x1, y1, n, w, col) { for (var i = 0; i < n; i++) { var t = n > 1 ? i / (n - 1) : 0; rect(g, x0 + (x1 - x0) * t - w / 2, y0 + (y1 - y0) * t - w / 2, w, w, col); } }
function odots(g, x0, y0, x1, y1, n, w, col) { dots(g, x0, y0, x1, y1, n, w + 2, K); dots(g, x0, y0, x1, y1, n, w, col); }

function disc(g, x, y, r, col) {
  r = max(1, r); var n = r < 3.5 ? rnd(r) * 2 + 1 : 7, h = (r * 2 + 1) / n, i, m, w; x = rnd(x); y = rnd(y);
  for (i = 0; i < n; i++) { m = -r - .5 + (i + .5) * h; w = rnd(Math.sqrt(max(0, r * r - m * m) + r * .6)); var t0 = rnd(-r - .5 + i * h), t1 = rnd(-r - .5 + (i + 1) * h); rect(g, x - w, y + t0, w * 2 + 1, max(1, t1 - t0), col); }      // 줄이 겹치지 않게 (비치는 빛깔에 줄무늬가 생기지 않는다)
}
function odisc(g, x, y, r, col) { disc(g, x, y, r + 1, K); disc(g, x, y, r, col); }

function bar(g, x, y, ux, uy, len, th, col, ol) {
  var hz = abs(ux) >= abs(uy), d = hz ? (ux < 0 ? -1 : 1) : (uy < 0 ? -1 : 1), w = hz ? len : th, h = hz ? th : len, l = hz ? (d > 0 ? x : x - len) : x - th / 2, t = hz ? y - th / 2 : (d > 0 ? y : y - len);
  if (ol) rect(g, l - 1, t - 1, w + 2, h + 2, K);
  rect(g, l, t, w, h, col);
}

function stamp(g, rows, c, x, y, z, flip) {
  var dx = flip ? -z : z, left = x - rows[0].length * dx / 2, top = y - rows.length * z / 2, i, j, k, row;
  for (i = 0; i < rows.length; i++) { row = rows[i];
    for (j = 0; j < row.length; j = k) { for (k = j + 1; k < row.length && row[k] === row[j]; k++) {} if (row[j] !== '.') rect(g, flip ? left + k * dx : left + j * dx, top + i * z, (k - j) * z, z, c[row.charCodeAt(j) - 48]); } }
}

function arrow(g, x, y, ux, uy, len, shaft, head, fletch) {
  var i, k, n = max(3, rnd(len / 2)), px = -uy * 2, py = ux * 2;
  for (k = -1; k <= 1; k += 2) rect(g, x - ux * len + px * k - 2, y - uy * len + py * k - 2, 4, 4, K);
  rect(g, x - 2, y - 2, 5, 5, K); rect(g, x + ux * 3 - 2, y + uy * 3 - 2, 4, 4, K);
  for (i = 1; i <= n; i++) rect(g, x - ux * i * 2 - 1, y - uy * i * 2 - 1, 2, 2, shaft);
  for (k = -1; k <= 1; k += 2) rect(g, x - ux * len + px * k - 1, y - uy * len + py * k - 1, 2, 2, fletch);
  rect(g, x - 1, y - 1, 3, 3, head); rect(g, x + ux * 3 - 1, y + uy * 3 - 1, 2, 2, head);
}
var HV = {};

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

function put(c, id, m, x, y, gr, o) {
  o = o || {}; o.x = x; o.y = y; o.m = m; o.up = gr; o.still = c.calm; o.lean = c.lite; o.dx = c.dx; o.dy = c.dy;
  o.bx = (c.ux - x) * 16; o.by = (c.uy - y) * 16; o.tx = (c.cx - x) * 16; o.ty = (c.cy - y) * 16; o.reach = max(1, c.tiles.length) * 16 - 2;
  return c.fx('wi_h_' + id, o);
}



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







var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, H = DS.WI_FXH, V0 = DS.WI_VFX; if (!X || !X.reg || !H || !V0 || !DS.WI2_IDS) return;
var GOLD = '#ffd870', WHITE = '#ffffff', rect = H.rect, con = H.con, rise = H.rise, impact = H.impact, lineHit = H.lineHit, allyGlow = H.allyGlow, oneHit = H.oneHit;

function boulder(g, x, y) {      // 테를 두른 바위
  rect(g, x - 8, y - 7, 16, 12, K); rect(g, x - 7, y - 9, 13, 4, K);
  rect(g, x - 7, y - 6, 14, 10, '#7a7468'); rect(g, x - 6, y - 8, 11, 3, '#8a8478'); rect(g, x - 5, y - 6, 4, 3, '#a8a294'); rect(g, x + 2, y - 1, 4, 3, '#5a554c'); rect(g, x - 7, y + 3, 14, 1, '#3a3630');
}
X.kind('wi_boulder', { L: 1, draw: function (g, p, f, time, V, cx, cy) {      // 벽이 된 바위 (거중기가 겨눈 칸에 내려놓은 바위가 벽이 될 칸으로 굴러 와 앉는다)
  var q = X.ease(Math.min(1, f * p.dur / 0.22)), a = f > 0.92 ? (1 - f) / 0.08 : 1, ox = (p.fx || 0) * (1 - q), oy = (p.fy || 0) * (1 - q) - Math.sin(q * 3.1416) * 5;
  g.globalAlpha = a; boulder(g, cx + ox, cy - 4 + oy);
  if (p.rope) { rect(g, cx + ox - 4, cy - 14 + oy, 9, 1, '#c8b890'); rect(g, cx + ox, cy - 16 + oy, 1, 3, '#c8b890'); }
  g.globalAlpha = 1;
} });
X.kind('wi_bind', { L: 1, draw: function (g, p, f, time, V, cx, cy) {      // 묶음 (멈춘 적의 고리)
  var r = 7, n = 10, i; g.globalAlpha = X.env(f, 0.08, 0.15) * 0.9;
  for (i = 0; i < n; i++) { var a = i / n * 6.283 + time * (p.spin || 1.5); rect(g, cx + Math.cos(a) * r, cy - 6 + Math.sin(a) * r * 0.45, 2, 1, p.c || '#d8e8ff'); }
  g.globalAlpha = 1;
} });
X.kind('wi_wing', { L: 1, draw: function (g, p, f, time, V, cx, cy) {      // 하늘을 나는 이의 반짝이 (발밑 그림자와 가루)
  var a = X.env(f, 0.08, 0.15);
  g.globalAlpha = a * 0.35; rect(g, cx - 4, cy + 4, 8, 2, '#1a1620');
  g.globalAlpha = a; for (var i = 0; i < 3; i++) { var t = (time * 1.4 + i / 3) % 1; rect(g, cx - 5 + i * 5, cy - 2 - t * 12, 1, 1, p.c || '#fff6c0'); }
  g.globalAlpha = 1;
} });




var K = '#1b1626', W = '#fffff1', PI = Math.PI, T2 = PI * 2, sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, rnd = Math.round, hs = X.hs, ease = X.ease, R = rect, GA = 1;
var KK = [K, K, K, K, K, K, K, K, K, K];
function u01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
function seg(t, a, b) { return u01((t - a) / (b - a)); }      // a 초에서 b 초 사이를 0 → 1 로
function al(g, k) { g.globalAlpha = GA * u01(k); }      // 조각 안에서 세기를 바꿀 때 (들고 나는 세기 GA 를 지킨다)
function B(g, x, y, w, h, col) { R(g, x - 1, y - 1, w + 2, h + 2, K); R(g, x, y, w, h, col); }      // 테를 두른 네모. 밝은 땅에서도 읽힌다
function spark(g, x, y, r, col) { R(g, x - r, y, r * 2 + 1, 1, col); R(g, x, y - r, 1, r * 2 + 1, col); R(g, x - 1, y - 1, 3, 3, W); }
function ringD(g, x, y, rx, ry, n, w, col, ph) { for (var i = 0; i < n; i++) { var a = i * T2 / n + (ph || 0); R(g, x + cos(a) * rx - w / 2, y + sin(a) * ry - w / 2, w, w, col); } }
function ln(g, x0, y0, x1, y1, w, col) { var n = max(1, Math.ceil(max(abs(x1 - x0), abs(y1 - y0)) / w)), i; for (i = 0; i <= n; i++) R(g, x0 + (x1 - x0) * i / n - w / 2, y0 + (y1 - y0) * i / n - w / 2, w, w, col); }
function lnO(g, x0, y0, x1, y1, w, col) { ln(g, x0, y0, x1, y1, w + 2, K); ln(g, x0, y0, x1, y1, w, col); }

function stamp(g, rows, c, x, y, z, flip) {
  var dx = flip ? -z : z, left = x - rows[0].length * dx / 2, top = y - rows.length * z / 2, i, j, k, row;
  for (i = 0; i < rows.length; i++) { row = rows[i]; for (j = 0; j < row.length; j = k) { for (k = j + 1; k < row.length && row[k] === row[j]; k++) {} if (row[j] !== '.') R(g, flip ? left + k * dx : left + j * dx, top + i * z, Math.ceil((k - j) * z), Math.ceil(z), c[row.charCodeAt(j) - 48]); } }
}
function stampO(g, rows, c, x, y, z, flip) { stamp(g, rows, KK, x - 1, y, z, flip); stamp(g, rows, KK, x + 1, y, z, flip); stamp(g, rows, KK, x, y - 1, z, flip); stamp(g, rows, KK, x, y + 1, z, flip); stamp(g, rows, c, x, y, z, flip); }
function disc(g, x, y, r, col) { for (var i = -3; i < 3; i++) { var h = r / 3, m = (i + .5) * h, w = rnd(Math.sqrt(max(0, r * r - m * m))); if (w > 0) R(g, x - w, y + rnd(i * h), w * 2, Math.ceil(h), col); } }
function discO(g, x, y, r, col) { disc(g, x, y, r + 1, K); disc(g, x, y, r, col); }

function cres(g, x, y, ox, oy, d, w, bend, z, col, col2) {
  var n = max(4, Math.ceil(w / z)), j, e, k, xx, yy;
  for (j = -n; j <= n; j++) { e = j / n; k = d - e * e * bend; xx = x + ox * k - oy * e * w; yy = y + oy * k + ox * e * w; if (col2) R(g, xx - ox * z - z / 2, yy - oy * z - z / 2, z, z, col2); R(g, xx - z / 2, yy - z / 2, z, z, col); }
}

function bolt(g, x0, y0, x1, y1, n, amp, w, col, sd, upto) {
  var dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1, px = x0, py = y0, i, k, j, nx, ny, m = Math.ceil((upto == null ? 1 : upto) * n);
  for (i = 1; i <= n && i <= m; i++) { k = i / n; j = i < n ? (i % 2 ? 1 : -1) * amp * (.5 + hs(i, sd)) : 0; nx = x0 + dx * k - dy / L * j; ny = y0 + dy * k + dx / L * j; ln(g, px, py, nx, ny, w, col); if (w > 1) ln(g, px, py, nx, ny, 1, W); px = nx; py = ny; }
}

function bow(g, x, y, dx, dy, s, pull, col, col2) {
  var j, e, xx, yy, pass;
  for (pass = 0; pass < 2; pass++) for (j = -5; j <= 5; j++) { e = j / 5; xx = x + dx * (6 - e * e * 7) * s - dy * e * 11 * s; yy = y + dy * (6 - e * e * 7) * s + dx * e * 11 * s; if (pass) R(g, xx - 1, yy - 1, 2, 2, col); else R(g, xx - 2, yy - 2, 4, 4, K); }
  var mx = x - dx * (1 + pull) * s, my = y - dy * (1 + pull) * s;
  ln(g, x - dx * s + dy * 11 * s, y - dy * s - dx * 11 * s, mx, my, 1, col2); ln(g, x - dx * s - dy * 11 * s, y - dy * s + dx * 11 * s, mx, my, 1, col2);
}

function arrow(g, x, y, dx, dy, len, col, col2) {
  ln(g, x - dx * len, y - dy * len, x, y, 3, K); ln(g, x - dx * len, y - dy * len, x, y, 1, col2);
  R(g, x - 2, y - 2, 4, 4, K); R(g, x - 1, y - 1, 3, 3, col); R(g, x + dx * 2 - 1, y + dy * 2 - 1, 2, 2, W);
  R(g, x - dx * len - dy * 2 - 1, y - dy * len + dx * 2 - 1, 2, 2, W); R(g, x - dx * len + dy * 2 - 1, y - dy * len - dx * 2 - 1, 2, 2, W);
}
function piece(name, draw, sf, L) {      // sf = 움직임 줄이기에서 멈춰 설 때 (0~1)
  X.kind('wi2_' + name, { L: L == null ? 1 : L, draw: function (g, p, f, time, V, cx, cy) {
    var ff = p.still ? (sf || .5) : f;
    GA = X.env(f, .06, .2); g.globalAlpha = GA;
    draw(g, p, ff, cx, cy, p.up ? 1.3 : 1, ff * p.dur);
    g.globalAlpha = 1;
  } });
}
function put(c, name, x, y, gr, dur, o) {
  o = o || {}; o.x = x; o.y = y; o.up = gr ? 1 : 0; o.still = c.calm; o.lean = c.lite; o.dur = dur;
  if (o.dx == null) { o.dx = c.dx; o.dy = c.dy; }
  return c.fx('wi2_' + name, o);
}
function LEN(c) { return max(1, c.tiles.length) * 16; }      // 줄 기술이 닿는 길이 (픽셀)
function toward(c, o) { o = o || {}; o.tx = (c.cx - c.ux) * 16; o.ty = (c.cy - c.uy) * 16; o.x1 = c.cx; o.y1 = c.cy; return o; }      // 쓰는 이의 자리에 놓고 대상까지 그리는 조각


var SOLD = ['..222..', '.22222.', '..444..', '.11111.', '3111113', '.11111.', '.11.11.', '.22.22.'];
piece('gyebaek', function (g, p, f, x, y, s, t) {
  var n = p.lean ? 3 : 5, q = ease(seg(t, 0, .16)), cut = seg(t, .14, .42), out = seg(t, .6, p.dur), c = [K, p.c, '#8a8478', '#d8b860', '#f0d0b0'], i;
  al(g, (1 - out) * .8); ringD(g, x, y + 5, 30 * s * q, 15 * s * q, p.lean ? 10 : 18, 2, p.c, t * 2);
  for (i = 0; i < n; i++) {
    var a = i * T2 / n - 1.2, r = (10 + 9 * q) * s, ox = cos(a), oy = sin(a) * .6, sx = x + ox * r, sy = y - 4 + oy * r;
    al(g, .95 * (1 - out)); stampO(g, SOLD, c, sx, sy + (1 - q) * 5, 1.5 * s, ox < 0);
    if (cut <= 0) lnO(g, sx + ox * 4, sy - 2 + (1 - q) * 5, sx + ox * 8, sy - 11 + (1 - q) * 5, 1, W);
    if (cut > 0 && cut < 1) { al(g, 1 - cut * cut); cres(g, sx, sy, ox, oy, 7 + cut * 13 * s, 8 * s, 4, 2, W, p.c); }
  }
}, .3);

piece('liubei', function (g, p, f, x, y, s, t) {
  var up = ease(seg(t, 0, .25)), h = 30 * s * up, py = y + 4 - h, n = p.lean ? 6 : 13, fx = x - 8, cw = Math.ceil(2 * s), i, pass;
  B(g, fx - 1, py, 2, h, '#7a5434'); B(g, fx - 2, py - 2, 4, 2, GOLD);
  if (up > .5) for (pass = 0; pass < 2; pass++) for (i = 0; i < 8; i++) {
    var hh = (11 - (i > 5 ? (i - 5) * 3 : 0)) * s, yy = py + 2 + sin(t * 9 - i * .8) * 1.3, xx = fx + 1 + i * cw;
    if (!pass) R(g, xx - 1, yy - 1, cw + 2, hh + 2, K);
    else { R(g, xx, yy, cw, hh, i % 4 === 3 ? '#2e6a3e' : p.c); R(g, xx, yy, cw, 1, GOLD); R(g, xx, yy + hh - 1, cw, 1, GOLD); if (i === 2 || i === 3) R(g, xx, yy + hh / 2 - 1, cw, 2, GOLD); }
  }
  for (i = 0; i < n; i++) {
    var ph = (t * .55 + hs(i, 3)) % 1, px = x + (hs(i + 5, 3) - .5) * 84 * s + sin(t * 3 + i) * 4, pyy = y - 34 + ph * 40;
    al(g, 1 - ph * ph); R(g, px, pyy, 2, 2, '#ffb8c8'); R(g, px + 1, pyy + 1, 1, 1, '#ff7a9a');
  }
}, .5);

piece('caesar', function (g, p, f, x, y, s, t) {
  var q = ease(seg(t, .03, .4)), L = p.len, l = L * q, hz = abs(p.dx) >= abs(p.dy), out = seg(t, .52, .8), fx = x + p.dx * l, fy = y - 4 + p.dy * l, i;
  al(g, .55 * (1 - out)); for (i = 0; i < 8; i++) { var k = i / 8; R(g, x + p.dx * l * k - (hz ? 0 : 5), y + 2 + p.dy * l * k - (hz ? 0 : 0), hz ? l / 8 + 1 : 10, hz ? 5 : l / 8 + 1, i % 2 ? p.c : '#8a1a22'); }
  if (out < 1) for (i = -1; i <= 1; i++) {
    var bx = fx - p.dy * i * 9 * s - p.dx * abs(i) * 4, by = fy + p.dx * i * 7 * s - p.dy * abs(i) * 4;
    al(g, 1 - out); ln(g, bx + p.dx * 3, by - 3 + p.dy * 3, bx + p.dx * 13 * s, by - 3 + p.dy * 13 * s, 1, '#f4f0e0');
    B(g, bx - 3 * s, by - 5 * s, 6 * s, 10 * s, p.c); R(g, bx - 3 * s, by - 5 * s, 6 * s, 1, GOLD); R(g, bx - 3 * s, by + 5 * s - 1, 6 * s, 1, GOLD); R(g, bx - 1, by - 1, 2, 2, GOLD);
  }
  var e = seg(t, .36, .56); if (e > 0) {
    var wx = x + p.dx * L, wy = y + p.dy * L - 20 - 5 * ease(e); al(g, 1 - seg(t, .85, p.dur));
    for (i = 0; i <= 10; i++) { var a = PI / 2 + (i - 5) / 5 * 2.55; B(g, wx + cos(a) * 7 * s - 1, wy + sin(a) * 6 * s - 1, 3, 2, i % 2 ? GOLD : '#c89a2a'); }
    if (e < 1) spark(g, wx, wy, rnd(6 * (1 - e)), W);
  }
}, .45);

piece('tanjiro', function (g, p, f, x, y, s, t) {
  var q = ease(seg(t, 0, .18)), sw = p.last ? T2 : 3.3, r = (p.last ? 15 : 12) * s, n = p.lean ? 12 : 22, out = seg(t, .26, p.dur), m = Math.floor(n * q), i, pass;
  for (pass = 0; pass < 3; pass++) for (i = 0; i <= m; i++) {
    var k = i / n, a = p.a + sw * k, w = 2 + 3 * sin(k * PI), xx = x + cos(a) * r, yy = y - 4 + sin(a) * r * .62;
    al(g, 1 - out);
    if (pass === 0) R(g, xx - w / 2 - 1, yy - w / 2 - 1, w + 2, w + 2, K);
    else if (pass === 1) R(g, xx - w / 2, yy - w / 2, w, w, p.c);
    else { R(g, xx - cos(a) * 2 - 1, yy - sin(a) * 1.2 - 1, 2, 2, p.c2); if (i % 3 === 1) { var o = 3 + 2 * sin(t * 20 + i); R(g, xx + cos(a) * o - 1, yy + sin(a) * o * .62 - (p.hot ? 3 : 1), 2, p.hot ? 4 : 2, W); } }
  }
  if (q >= 1 && t < .3) { var ae = p.a + sw; al(g, 1 - seg(t, .18, .3)); spark(g, x + cos(ae) * r, y - 4 + sin(ae) * r * .62, rnd(5 * s), W); }
}, .4);

var WOLF = ['1.....1', '11...11', '1111111', '1111111', '1311131', '.11111.', '..121..', '...1...'];
piece('jonsnow', function (g, p, f, x, y, s, t) {
  var n = p.lean ? 10 : 22, R0 = 40 * s, i;
  for (i = 0; i < (p.lean ? 3 : 6); i++) { var o = ((t * 110 + i * 37) % (R0 * 2)) - R0; al(g, .55); R(g, x + o, y - 24 + i * 7, 11, 1, '#e8f4ff'); }
  for (i = 0; i < n; i++) {
    var a = hs(i, 7) * T2 + t * (2.5 + hs(i + 2, 7) * 2), r = R0 * (.25 + .75 * ((hs(i + 4, 7) + t * .5) % 1)), xx = x + cos(a) * r, yy = y - 4 + sin(a) * r * .55 - hs(i + 9, 7) * 10;
    al(g, .95); if (i % 3 === 0) { R(g, xx - 2, yy, 5, 1, W); R(g, xx, yy - 2, 1, 5, W); R(g, xx - 1, yy - 1, 3, 3, '#bfe4ff'); } else R(g, xx, yy, 2, 2, i % 2 ? W : '#bfe4ff');
  }
  var w = seg(t, .06, .26) * (1 - seg(t, .62, .95)); if (w > 0) { al(g, w * .95); stampO(g, WOLF, [K, '#f4f8ff', '#5a6a8a', '#c8302e', W], x, y - 27 * s, 2 * s); }
}, .4);


var COAT = ['..000..', '..000..', '0000000', '..444..', '.11111.', '1122211', '.11111.', '1111111', '11.1.11'];
piece('gwakjaeu', function (g, p, f, x, y, s, t) {
  var n = p.lean ? 2 : 4, c = [K, p.c, '#f0e0a0', '#7e1a1e', '#f0d0b0'], out = seg(t, .5, p.dur), cq = seg(t, .1, .36), i, j;
  for (i = 0; i < n; i++) {
    var a = i * T2 / n + .8, q = ease(seg(t, i * .04, .18 + i * .04)), r = 18 * s * q, xx = x + cos(a) * r, yy = y - 3 + sin(a) * r * .6;
    if (q <= 0) continue;
    if (out < 1) { al(g, .35 * (1 - out)); R(g, x + cos(a) * r * .5 - 3, yy - 5, 6, 9, p.c); al(g, ((rnd(t * 24) + i) % 3 ? .9 : .5) * (1 - out)); stampO(g, COAT, c, xx, yy, 1.5 * s, cos(a) < 0); }
    if (out > 0) { al(g, 1 - out); for (j = 0; j < 4; j++) R(g, xx + (hs(i * 4 + j, 2) - .5) * 26 * out, yy - 7 + j * 4 - out * 8 * hs(j, 5), 4, 2, j % 2 ? p.c : '#7e1a1e'); }
  }
  if (cq > 0 && cq < 1) { al(g, 1 - cq); for (i = 0; i < 16; i++) { var a2 = -2.2 + cq * 2.4 + i * .3; R(g, x + cos(a2) * 21 * s - 1, y - 2 + sin(a2) * 12.5 * s - 1, 3, 3, i > 12 ? W : p.c); } }
}, .32);

var HORSE = ['.........11.', '........2111', '.......22111', '.1111111211.', '11111111111.', '1.111111111.', '..11....11..', '..1......1..'];
var HORSE2 = ['.........11.', '........2111', '.......22111', '.1111111211.', '11111111111.', '1.111111111.', '.11......11.', '1..........1'];
piece('lubu', function (g, p, f, x, y, s, t) {
  var q = ease(seg(t, .03, .4)), l = p.len * q, hx = x + p.dx * l, hy = y - 5 + p.dy * l, out = seg(t, .46, .7), c = [K, p.c, '#2a1414', GOLD, W], n = p.lean ? 5 : 10, e = seg(t, .36, .66), i;
  for (i = 0; i < n; i++) {
    var k = i / n, fx = x + p.dx * l * k, fy = y + 3 + p.dy * l * k, h = (4 + 6 * hs(i, rnd(t * 14))) * (1 - seg(t, .5, p.dur));
    al(g, .85); R(g, fx - 2, fy - h, 4, h, i % 2 ? '#ff8a3a' : p.c); R(g, fx - 1, fy - h + 2, 2, max(0, h - 3), '#ffd060');
  }
  if (out < 1) {
    al(g, 1 - out); stampO(g, rnd(t * 18) % 2 ? HORSE : HORSE2, c, hx, hy, 2 * s, p.dx < 0);
    var bx = hx + (p.dx || .6) * 15 * s, by = hy - 9 * s + p.dy * 12 * s;
    lnO(g, hx, hy - 5 * s, bx, by, 1, '#d8d0c0'); cres(g, bx, by, p.dx, p.dy || -.4, 2, 5 * s, 3, 2, W, GOLD);
  }
  if (e > 0 && e < 1) { al(g, 1 - e * e); cres(g, x + p.dx * p.len, y - 4 + p.dy * p.len, p.dx, p.dy, e * 14, 17 * s, 8, 3, W, p.c); }
}, .4);

piece('hannibal', function (g, p, f, x, y, s, t) {
  var q = seg(t, 0, .1), tx = x + p.tx, ty = y + p.ty, ex = tx + p.dx * 13, ey = ty + p.dy * 13, fl = rnd(t * 30), e = seg(t, .1, p.dur), i;
  if (t < .36) { al(g, 1 - seg(t, .14, .36)); bolt(g, x, y - 6, ex, ey - 6, p.lean ? 5 : 8, 7 * s, 4, p.c, 3, q); }
  if (t > .08 && t < .3) { al(g, 1 - seg(t, .08, .3)); spark(g, tx, ty - 6, rnd(9 * s), W); }
  if (e > 0) {
    al(g, 1 - e * e); ringD(g, tx, ty + 5, 12 * s, 6 * s, p.lean ? 6 : 10, 2, fl % 2 ? W : p.c, t * 6);
    for (i = 0; i < (p.lean ? 3 : 5); i++) { var a = hs(i, fl) * T2, r = 9 * s; if ((fl + i) % 2) bolt(g, tx + cos(a) * r, ty - 5 + sin(a) * r * .7, tx + cos(a + .9) * (r + 5), ty - 5 + sin(a + .9) * (r + 5) * .7, 3, 2.5, 2, p.c, fl + i, 1); }
  }
}, .22);

piece('gkdam', function (g, p, f, x, y, s, t) {
  var grow = ease(seg(t, 0, p.dur - .2)), brk = seg(t, p.dur - .14, p.dur), dxp = x + p.dx * 15, dyp = y + p.dy * 15, wx = x + p.dx * 9, wy = y + p.dy * 9, h = (5 + 12 * grow) * s, i;
  al(g, .9 * (1 - brk)); B(g, wx - 5, wy + 5 - h, 10, h, '#3a88c8'); R(g, wx - 5, wy + 5 - h, 10, 2, W); R(g, wx - 4 + sin(t * 9) * 1.5, wy + 9 - h, 4, 1, '#8ad0f0'); R(g, wx - sin(t * 7) * 1.5, wy + 12 - h, 4, 1, '#8ad0f0');
  for (i = -1; i <= 1; i++) { var lx = dxp - p.dy * i * 6 + p.dx * brk * 14 * (1 + abs(i)), ly = dyp + p.dx * i * 5 + p.dy * brk * 14 - brk * 10 * (2 - abs(i)); al(g, 1 - brk * .7); B(g, lx - 1.5, ly - 11 * s, 3, 15 * s, '#7a5434'); R(g, lx - 1.5, ly - 11 * s, 1, 15 * s, '#a87a4a'); }
  al(g, 1 - brk); R(g, dxp - 8, dyp - 4, 16, 1, '#e8d8b0');
}, .6);
piece('gkflood', function (g, p, f, x, y, s, t) {
  var q = ease(seg(t, 0, p.big ? .4 : .28)), l = 10 + (p.len - 4) * q, hz = abs(p.dx) >= abs(p.dy), H = (p.big ? 14 : 7) * s, out = seg(t, p.big ? .46 : .3, p.dur), n = p.lean ? 6 : 12, fx = x + p.dx * l, fy = y + p.dy * l, i;
  for (i = 0; i < n; i++) {
    var k = i / n, bx = x + p.dx * (10 + (l - 10) * k), by = y + p.dy * (10 + (l - 10) * k), w = sin(t * 10 + i) * 1.5, st = (l - 10) / n + 1;
    al(g, .6 * (1 - out)); R(g, bx - (hz ? 0 : 6), by + (hz ? 1 + w : 0), hz ? st : 12, hz ? (p.big ? 6 : 4) : st, i % 2 ? '#4aa8d8' : '#6ac0e8');
    if (i % 3 === 0) R(g, bx + (hz ? 0 : -3 + w), by + (hz ? 2 : 0), hz ? 5 : 2, hz ? 1 : 5, W);
  }
  if (out < 1) {
    for (i = -2; i <= 2; i++) { var cxp = fx - p.dy * i * 4 - p.dx * abs(i) * 3, cyp = fy + p.dx * i * 3.4 - p.dy * abs(i) * 3, hh = H * (1 - abs(i) * .18) * (.85 + .15 * sin(t * 18 + i)); al(g, 1 - out); B(g, cxp - 3, cyp + 5 - hh, 6, hh, '#3a88c8'); R(g, cxp - 3, cyp + 5 - hh, 6, 3, W); R(g, cxp - 2, cyp + 8 - hh, 2, max(0, hh - 6), '#8ad0f0'); }
    if (p.big) for (i = 0; i < 3; i++) { var lg = l - 8 - i * 9; if (lg > 6) B(g, x + p.dx * lg - 3, y + p.dy * lg - 3 - 6 * abs(sin(t * 9 + i * 2)), hz ? 7 : 3, hz ? 3 : 7, '#7a5434'); }
  }
}, .38);


var DRAG = ['.....22......', '....2222.....', '...222222.11.', '1..2222221311', '.11111111111.', '..11111111...', '...1...1.....'];
var DRAG2 = ['.............', '..........11.', '1........1311', '.11111111111.', '..22222222...', '...222222....', '....2222.....'];
piece('dany', function (g, p, f, x, y, s, t) {
  var q = seg(t, 0, p.dur * .8), d = p.dx < 0 ? -1 : 1, l = -14 + (p.len * .75 + 14) * (q * .6 + ease(q) * .4), dx0 = x + p.dx * l, dy0 = y + p.dy * l - 32 * s + sin(t * 7) * 2, c = [K, '#3a2834', p.c2, '#ffb040', W], br = seg(t, .1, .22) * (1 - seg(t, p.dur * .68, p.dur * .8)), i;
  al(g, .25); R(g, dx0 - 9, y + p.dy * l + 5, 18, 3, K);      // 땅의 그림자
  al(g, 1); stampO(g, rnd(t * 9) % 2 ? DRAG : DRAG2, c, dx0, dy0, 2 * s, d < 0);
  if (br > 0) {
    var mx = dx0 + d * 13 * s, my = dy0 + 1, gx = dx0 + (p.dx || d * .5) * 26 * s + d * 4, gy = y + p.dy * (l + 26) + 2, n = p.lean ? 5 : 9;
    for (i = 0; i < n; i++) { var k = (i + ((t * 9) % 1)) / n, z = (2 + 5 * k) * s, xx = mx + (gx - mx) * k, yy = my + (gy - my) * k * k; al(g, br * (1 - k * .4)); R(g, xx - z / 2, yy - z / 2, z, z, i % 2 ? '#ff8a3a' : '#ff5a2a'); R(g, xx - z / 4, yy - z / 4, z / 2, z / 2, k < .5 ? W : '#ffe45c'); }
  }
}, .45);
piece('danyfire', function (g, p, f, x, y, s, t) {
  var q = seg(t, 0, p.big ? .12 : .3), n = max(3, rnd(p.len / (p.lean ? 14 : 7))), hz = abs(p.dx) >= abs(p.dy), out = seg(t, p.big ? .4 : .34, p.dur), i;
  for (i = 0; i < n; i++) {
    var k = (i + .5) / n; if (k > q) break;
    var fx = x + p.dx * (9 + (p.len - 4) * k) + (hz ? 0 : (hs(i, 3) - .5) * 10), fy = y + 5 + p.dy * (9 + (p.len - 4) * k) + (hz ? (hs(i, 3) - .5) * 6 : 0), h = (p.big ? 12 : 7) * s * (.6 + .8 * hs(i, rnd(t * 12) + 5)) * (1 - out);
    if (h < 1) continue;
    al(g, 1); R(g, fx - 3, fy - h, 6, h, '#c8322c'); R(g, fx - 2, fy - h * .8, 4, h * .8, '#ff8a3a'); R(g, fx - 1, fy - h * .5, 2, h * .5, '#ffe45c');
    if (i % 3 === 0) R(g, fx + (hs(i, 9) - .5) * 6, fy - h - 3 - ((t * 30 + i * 5) % 8), 1, 2, '#ffd060');
  }
}, .35);

piece('fairy', function (g, p, f, x, y, s, t) {
  var n = p.lean ? 8 : 18, k = t * 4.4, R0 = 30 * s, i, u, hx, hy, wf = rnd(t * 20) % 2;
  for (i = n; i >= 1; i--) { u = k - i * .15; if (u < 0) continue; al(g, 1 - i / (n + 1)); R(g, x + sin(u) * R0 + (hs(i, 4) - .5) * 4, y - 16 + sin(u * 2) * 9 * s + i * 1.3, i % 3 ? 1 : 2, i % 3 ? 1 : 2, i % 2 ? p.c : W); }
  hx = x + sin(k) * R0; hy = y - 16 + sin(k * 2) * 9 * s;
  al(g, .45); disc(g, hx, hy, 7, '#fff6a0'); al(g, 1); B(g, hx - 6, hy - 3 - wf * 2, 4, 4, '#c8f0ff'); B(g, hx + 2, hy - 3 - wf * 2, 4, 4, '#c8f0ff'); B(g, hx - 1, hy - 1, 2, 5, '#9ad86a'); B(g, hx - 1, hy - 4, 2, 2, '#ffd870');
}, .5);
piece('dust', function (g, p, f, x, y, s, t) {
  var n = p.lean ? 4 : 9, i;
  for (i = 0; i < n; i++) { var ph = (t * .9 + hs(i, p.sd)) % 1, xx = x + (hs(i + 3, p.sd) - .5) * 15, yy = y - 26 + ph * 28; al(g, 1 - ph); if (i % 4 === 0) spark(g, xx, yy, 2, p.c); else R(g, xx, yy, i % 3 ? 1 : 2, 2, i % 2 ? p.c : W); }
}, .5);

function hammer(g, x, y, o, s) {
  var hx = [0, -1, 0, 1][o & 3], hy = [1, 0, -1, 0][o & 3], w = (hx ? 6 : 10) * s, h = (hx ? 10 : 6) * s;
  B(g, x + (hx ? (hx > 0 ? 2 : -9 * s) : -1), y + (hy ? (hy > 0 ? 2 : -9 * s) : -1), hx ? 8 * s : 2, hy ? 8 * s : 2, '#7a5434');
  B(g, x - hx * 2 - w / 2, y - hy * 2 - h / 2, w, h, '#aab2c2'); R(g, x - hx * 2 - w / 2, y - hy * 2 - h / 2, w, 1, W); R(g, x - hx * 2 - w / 2, y - hy * 2 + h / 2 - 2, w, 2, '#6a7284');
}
piece('mjolnir', function (g, p, f, x, y, s, t) {
  var tx = x + p.tx, ty = y + p.ty - 6, go = seg(t, 0, .13), hit = seg(t, .12, .6), back = seg(t, .62, .88), spin = p.still ? 0 : rnd(t * 26), i;
  if (hit > 0 && hit < 1) {      // 하늘에서 내리는 벼락
    al(g, (1 - hit) * (rnd(t * 30) % 3 ? 1 : .6)); R(g, tx - 5 * s, ty - 78, 10 * s, 84, p.c); al(g, 1 - hit * hit);
    bolt(g, tx - 6, ty - 80, tx, ty + 6, p.lean ? 5 : 8, 6 * s, 5, '#c8e8ff', 2 + rnd(t * 16), 1);
    if (!p.lean) bolt(g, tx + 3, ty - 44, tx + 16 * s, ty - 14, 3, 3, 2, '#c8e8ff', 5, 1);
    ringD(g, tx, ty + 11, (6 + 20 * hit) * s, (3 + 10 * hit) * s, 12, 2, W, hit * 3);
  }
  al(g, 1);
  if (go < 1) { for (i = 1; i < 4; i++) { al(g, .5 - i * .12); R(g, x + (tx - x) * max(0, go - i * .08) - 2, y - 6 + (ty - y + 6) * max(0, go - i * .08) - 2, 5, 5, p.c); } al(g, 1); hammer(g, x + (tx - x) * go, y - 6 + (ty - y + 6) * go, spin, s); }
  else if (back <= 0) hammer(g, tx, ty + 2, 0, s);
  else if (back < 1) { var bx = tx + (x - tx) * back, by = ty + (y - 6 - ty) * back - 18 * sin(back * PI); hammer(g, bx, by, spin, s); }
  else { al(g, 1 - seg(t, .88, p.dur)); spark(g, x, y - 8, rnd(6 * s), '#c8e8ff'); }
}, .3);
piece('mjhop', function (g, p, f, x, y, s, t) {
  var q = seg(t, 0, p.dur * .7), tx = x + p.tx, ty = y + p.ty, hx = x + (tx - x) * q, hy = y - 6 + (ty - y) * q - 10 * sin(q * PI);
  al(g, 1 - seg(t, p.dur * .5, p.dur)); bolt(g, x, y - 6, tx, ty - 6, 4, 4, 3, p.c, 4 + rnd(t * 20), 1);
  al(g, 1); if (q < 1) hammer(g, hx, hy, p.still ? 0 : rnd(t * 26), s * .8); else spark(g, tx, ty - 6, rnd(5 * s), W);
}, .5);


piece('wanggeon', function (g, p, f, x, y, s, t) {
  var q = ease(seg(t, 0, .28)), sx = x - p.dx * 28 * (1 - q), sy = y - p.dy * 28 * (1 - q) - 4 + sin(t * 8), d = p.dx < 0 ? -1 : 1, out = seg(t, .55, .95), sp = seg(t, .2, .72), fl = ease(seg(t, .28, .46)), i;
  al(g, .85 * (1 - seg(t, .5, 1.05))); ringD(g, x, y + 5, (8 + 24 * sp) * s, (4 + 12 * sp) * s, p.lean ? 10 : 20, 3, '#4a8ac8', t); ringD(g, x, y + 5, (4 + 19 * sp) * s, (2 + 9.5 * sp) * s, p.lean ? 6 : 12, 2, W, -t * 2);
  if (sp > 0 && sp < 1) for (i = -2; i <= 2; i++) { var h = (17 - abs(i) * 4) * s * sin(sp * PI); al(g, 1 - sp); R(g, x + i * 6 - 2, y + 5 - h, 4, h, i % 2 ? '#bfe8ff' : '#6ab0e6'); R(g, x + i * 6 - 1, y + 5 - h, 2, 2, W); }
  if (fl > 0) for (i = 0; i < 3; i++) { var a = i * T2 / 3 + .5, px = x + cos(a) * 16 * s, py = y + 4 + sin(a) * 8 * s; al(g, 1 - out); B(g, px, py - 13 * fl, 1, 13 * fl, '#3a2a1a'); B(g, px + 2, py - 13 * fl, 5, 3, p.c); }
  al(g, 1 - out);
  B(g, sx - 9 * s, sy + 1, 18 * s, 4 * s, '#7a5434'); R(g, sx - 9 * s, sy + 1, 18 * s, 1, '#a87a4a'); B(g, sx + d * 9 * s - (d < 0 ? 3 * s : 0), sy - 2, 3 * s, 4, '#7a5434');
  R(g, sx - 1, sy - 14 * s, 2, 15 * s, '#3a2a1a'); B(g, sx - 6 * s, sy - 13 * s, 12 * s, 8 * s, '#f0e0b0'); R(g, sx - 6 * s, sy - 10 * s, 12 * s, 1, '#c8b890'); R(g, sx - 6 * s, sy - 7 * s, 12 * s, 1, '#c8b890'); B(g, sx + (d < 0 ? -5 : 1), sy - 17 * s, 5, 2, p.c);
  R(g, sx + d * 10 * s - 2, sy + 4 * s, 5, 2, W); R(g, sx - d * 10 * s - 2, sy + 4 * s, 4, 2, W);
}, .42);

piece('bbsmoke', function (g, p, f, x, y, s, t) {
  var n = p.lean ? 6 : 11, q = ease(seg(t, 0, .5)), out = seg(t, .75, p.dur), i;
  for (i = 0; i < n; i++) {
    var a = i * T2 / n + hs(i, 3) + t * .6, r = (6 + 31 * q * (.5 + .5 * hs(i + 2, 3))) * s, xx = x + cos(a) * r, yy = y - 6 + sin(a) * r * .55 - t * 5 * hs(i + 4, 3), z = (2.5 + 3.2 * q * (.6 + hs(i + 6, 3))) * s;
    al(g, .68 * (1 - out)); disc(g, xx, yy, z + 1, '#3a3640'); disc(g, xx - 1, yy - 1, z, i % 2 ? '#8a8478' : '#6a6660');
    if (i % 3 === 0 && (rnd(t * 14) + i) % 2) { al(g, 1 - out); R(g, xx, yy, 2, 2, '#ffb040'); R(g, xx, yy, 1, 1, W); }
  }
  for (i = -1; i <= 1; i += 2) if ((rnd(t * 16) + i) % 3) { al(g, 1 - out); spark(g, x + i * 4, y - 9 - ((t * 20) % 3), 1, '#ffb040'); }      // 수염에 꽂은 불심지
}, .45);
piece('bbguns', function (g, p, f, x, y, s, t) {
  for (var i = 0; i < 2; i++) {
    var d = i ? -1 : 1, on = seg(t, i * .1, i * .1 + .2), k = on > 0 && on < 1 ? 1 - on : 0, gx = x + d * (8 - 2 * k) * s, gy = y - 5 - 2 * k, mx = gx + d * 7 * s;
    al(g, 1 - seg(t, p.dur - .2, p.dur)); B(g, d < 0 ? gx - 7 * s : gx, gy - 1, 7 * s, 2 * s, '#4a4048'); B(g, gx - 1, gy + 1, 2, 3 * s, '#7a5434');
    if (k > 0) { al(g, k); R(g, d < 0 ? mx - 7 : mx, gy - 2, 7, 4, '#ffb040'); spark(g, mx + d * 4, gy, rnd(7 * s * (.5 + k * .5)), '#ffd080'); al(g, .7 * k); disc(g, mx + d * (7 + on * 9), gy - on * 7, 3 + on * 3, '#8a8478'); }
  }
}, .3);

function ship(g, x, y, s, d, c) {
  R(g, x - 1, y - 17 * s, 2, 17 * s, '#5a3a1a'); B(g, x - 7 * s, y - 16 * s, 14 * s, 10 * s, '#f4f0e8'); R(g, x - 7 * s, y - 12 * s, 14 * s, 1, '#c8c4b8'); R(g, x - 7 * s, y - 9 * s, 14 * s, 1, '#c8c4b8'); B(g, x + (d < 0 ? 1 : -5), y - 20 * s, 5, 2, c);
  B(g, x - 10 * s, y, 20 * s, 5 * s, '#a8703a'); R(g, x - 10 * s, y, 20 * s, 1, '#e0a860'); R(g, x - 8 * s, y + 5 * s, 16 * s, 1, '#5a3a1a');
  var hx = x + d * 11 * s, hy = y;
  ringD(g, hx, hy, 5 * s, 5 * s, 8, 4, K, .4); ringD(g, hx, hy, 5 * s, 5 * s, 8, 2, '#f08a2a', .4); disc(g, hx, hy, 4 * s, K); disc(g, hx, hy, 3.2 * s, '#ffd84a'); R(g, hx - 2, hy - 1, 1, 1, K); R(g, hx + 1, hy - 1, 1, 1, K); R(g, hx - 1, hy + 1, 2, 1, '#c8502a');
}
piece('sunny', function (g, p, f, x, y, s, t) {
  var q = seg(t, .02, .6), l = -10 + (p.len + 14) * (q * q * .4 + q * .6), lw = max(0, l), sx = x + p.dx * l, sy = y - 6 + p.dy * l + sin(t * 14) * 1.2, d = p.dx < 0 ? -1 : 1, out = seg(t, .6, .78), hz = abs(p.dx) >= abs(p.dy), n = p.lean ? 5 : 9, i;
  for (i = 0; i < n; i++) { var k = i / n; al(g, .6 * (1 - seg(t, .6, p.dur))); R(g, x + p.dx * lw * k - (hz ? 0 : 5), y + 3 + p.dy * lw * k, hz ? lw / n + 1 : 10, hz ? 4 : lw / n + 1, i % 2 ? '#4aa8d8' : '#8ad0f0'); if (i % 2) R(g, x + p.dx * lw * k + (hz ? 0 : 5 * sin(t * 9 + i)), y + 2 + p.dy * lw * k + (hz ? 5 * sin(t * 9 + i) : 0), 3, 1, W); }
  if (out < 1) { al(g, 1 - out); ship(g, sx, sy, s, d, p.c); R(g, sx + d * 13 * s - 2, sy + 5 * s, 6, 2, W); R(g, sx + d * 15 * s, sy + 3 * s, 2, 3, W); R(g, sx - d * 11 * s - 2, sy + 5 * s, 4, 2, W); }
  for (i = 0; i < (p.lean ? 3 : 6); i++) {
    var k0 = (i + 1) / 7, tk = t - (.02 + .58 * k0) - .05; if (tk <= 0) continue;
    var cx0 = x + p.dx * p.len * k0 - p.dy * (i % 2 ? 6 : -6), cy0 = y + 2 + p.dy * p.len * k0 + p.dx * (i % 2 ? 5 : -5), up = 15 * sin(seg(tk, 0, .3) * PI) + 4 * sin(seg(tk, .3, .45) * PI);
    al(g, 1 - seg(tk, .5, .75)); B(g, cx0 - 1, cy0 - up - 2, 3, 3, GOLD); R(g, cx0 - 1, cy0 - up - 2, 1, 1, W);
  }
}, .4);


piece('bridge', function (g, p, f, x, y, s, t) {
  var i; al(g, .9); R(g, x - 15, y + 1, 30, 9, K); for (i = 0; i < 6; i++) R(g, x - 14 + i * 4.8, y + 2, 4, 7, i % 2 ? '#8a6a3a' : '#a07a44'); R(g, x - 15, y + 1, 30, 1, '#c8a060');
  B(g, x - 16, y - 3, 2, 6, '#6a4a2a'); B(g, x + 14, y - 3, 2, 6, '#6a4a2a');
}, .5, 0);
piece('zhangfei', function (g, p, f, x, y, s, t) {
  var n = p.lean ? 10 : 16, i, k;
  for (k = 0; k < 3; k++) {
    var q = seg(t, k * .09, k * .09 + .46); if (q <= 0 || q >= 1) continue;
    var r = (8 + 36 * ease(q)) * s; al(g, 1 - q * q);
    for (i = 0; i <= n; i++) { var a = i * T2 / n + k * .3, rr = r * (i % 2 ? 1 : .78), xx = x + cos(a) * rr, yy = y - 4 + sin(a) * rr * .58; if (i) ln(g, px, py, xx, yy, 2, k === 1 ? p.c : W); var px = xx, py = yy; }
  }
  var e = seg(t, 0, .3); if (e < 1) { al(g, 1 - e); for (i = 0; i < 8; i++) { var a2 = i * T2 / 8 + .2, r1 = 9 + e * 16; ln(g, x + cos(a2) * r1, y - 8 + sin(a2) * r1 * .6, x + cos(a2) * (r1 + 7), y - 8 + sin(a2) * (r1 + 7) * .6, 2, W); } }
}, .3);

piece('xiangyu', function (g, p, f, x, y, s, t) {
  var up = ease(seg(t, 0, .22)), dn = seg(t, .24, .33), h = 24 * s * up * (1 - dn * dn), my = y - 12 - h, out = seg(t, .33, .46), e = seg(t, .33, .75), i, pass;
  if (out < 1) {
    al(g, 1 - out);
    for (i = 0; i < 4; i++) R(g, x - 11 * s + i * 7 * s, my, 3, 3 + hs(i, 4) * 5, '#5a3a22');
    for (pass = 0; pass < 2; pass++) for (i = 0; i < 7; i++) {
      var w = (4 + i * 4.6) * s, yy = my - (7 - i) * 3 * s;
      if (!pass) R(g, x - w / 2 - 1, yy - 1, w + 2, 3 * s + 2, K);
      else { R(g, x - w / 2, yy, w, Math.ceil(3 * s), i < 2 ? '#f4f4f8' : '#8a8478'); if (i >= 2) { R(g, x + w / 6, yy, w / 3, Math.ceil(3 * s), '#5a554c'); R(g, x - w / 2, yy, w / 5, Math.ceil(3 * s), '#a8a294'); } }
    }
  }
  if (e > 0) {
    var n = p.lean ? 5 : 9;
    for (i = 0; i < n; i++) { var a = i * T2 / n + .3, d = (8 + 28 * ease(e) * (.6 + .4 * hs(i, 6))) * s, hgt = (10 + 10 * hs(i + 2, 6)) * sin(e * PI), z = 3 + (i % 3); al(g, 1 - seg(t, .8, p.dur)); B(g, x + cos(a) * d - z / 2, y + 4 + sin(a) * d * .55 - hgt - z / 2, z, z, i % 2 ? '#8a8478' : '#a8a294'); }
    al(g, (1 - e) * .8); ringD(g, x, y + 5, (10 + 30 * e) * s, (5 + 15 * e) * s, p.lean ? 10 : 18, 3, '#c8b89a', 0);
  }
}, .26);

piece('achilles', function (g, p, f, x, y, s, t) {
  var bx = x + p.bx, by = y + p.by - 5, L = Math.sqrt(p.bx * p.bx + p.by * p.by) || 1, ux = -p.bx / L, uy = -p.by / L, base = Math.atan2(uy, ux), k;
  for (k = 0; k < 5; k++) {
    var tk = t - k * .07; if (tk <= 0 || tk > .24) continue;
    var a = base + (k - 2) * .3 * (k % 2 ? 1 : -1), e = ease(seg(tk, 0, .06)), cx0 = cos(a), cy0 = sin(a), tipx = x - cx0 * 4 * (1 - e), tipy = y - 5 - cy0 * 4 * (1 - e), len = (k === 4 ? 30 : 24) * s;
    al(g, 1 - seg(tk, .12, .24)); lnO(g, tipx - cx0 * len, tipy - cy0 * len, tipx - cx0 * 5, tipy - cy0 * 5, 1, '#c8a070'); ln(g, tipx - cx0 * 6, tipy - cy0 * 6, tipx, tipy, 3, '#e2c058'); R(g, tipx - 1, tipy - 1, 2, 2, W);
    if (e >= 1) spark(g, tipx + cx0 * 2, tipy + cy0 * 2, rnd((k === 4 ? 8 : 4) * s * (1 - seg(tk, .06, .24))), k === 4 ? GOLD : W);
  }
  al(g, 1 - seg(t, .5, .8)); var sx = bx + uy * 7 + ux * 5, sy = by + 1 - ux * 4 + uy * 5; discO(g, sx, sy, 5 * s, '#a86a2a'); disc(g, sx, sy, 3.6 * s, '#e2c058'); disc(g, sx, sy, 2.2 * s, '#a86a2a'); R(g, sx - 1, sy - 1, 2, 2, W);
}, .3);


piece('jumong', function (g, p, f, x, y, s, t) {
  var pull = t < .1 ? 7 * ease(seg(t, 0, .1)) : sin(t * 60) * 1.5 * (1 - seg(t, .1, .3)), q = seg(t, .1, .34), l = 8 + (p.len + 6) * q, ax = x + p.dx * l, ay = y - 6 + p.dy * l, out = seg(t, .34, p.dur), i;
  al(g, .4 * (1 - seg(t, .2, .5))); disc(g, x - p.dx * 3, y - 7, 10 * s, GOLD); al(g, .7 * (1 - seg(t, .2, .5))); ringD(g, x - p.dx * 3, y - 7, 12 * s, 12 * s, 12, 2, '#fff0a0', t * 2);
  al(g, 1 - seg(t, .5, .8)); bow(g, x + p.dx * 5, y - 6 + p.dy * 5, p.dx, p.dy, s, pull, '#c8903a', W);
  if (t < .1) { al(g, 1); arrow(g, x + p.dx * (12 - pull), y - 6 + p.dy * (12 - pull), p.dx, p.dy, 14, GOLD, '#f0e0b0'); }
  else {
    al(g, (1 - out) * .9); ln(g, x + p.dx * 10, y - 6 + p.dy * 10, ax, ay, 3, p.c); ln(g, x + p.dx * 10, y - 6 + p.dy * 10, ax, ay, 1, W);
    if (q < 1) { al(g, 1); arrow(g, ax, ay, p.dx, p.dy, 16 * s, GOLD, '#f0e0b0'); spark(g, ax + p.dx * 3, ay + p.dy * 3, rnd(4 * s), W); }
    else { al(g, 1 - out); spark(g, ax, ay, rnd(8 * s * (1 - out)), GOLD); }
    for (i = 1; i <= 4; i++) { var k = i / 5; if (k < q) { var e = seg(t, .1 + .24 * k, .1 + .24 * k + .3); al(g, 1 - e); ringD(g, x + p.dx * (8 + (p.len + 6) * k), y - 6 + p.dy * (8 + (p.len + 6) * k), 2 + 5 * e, (3 + 8 * e) * s, 8, 2, i % 2 ? GOLD : W, 0); } }
  }
}, .36);

piece('uryu', function (g, p, f, x, y, s, t) {
  var tx = x + p.tx, ty = y + p.ty - 5, lock = ease(seg(t, 0, .13)), sh = seg(t, .12, .2), out = seg(t, .2, .5), fl = rnd(t * 30) % 2, i;
  al(g, 1 - seg(t, .45, .8)); bow(g, x + p.dx * 5, y - 6 + p.dy * 5, p.dx, p.dy, s * 1.15, t < .12 ? 6 * lock : 0, fl ? p.c : '#d8f0ff', W);
  if (t < .34) for (i = 0; i < 4; i++) { var sx = i % 2 ? 1 : -1, sy = i < 2 ? 1 : -1, d = (16 - 9 * lock) * s; al(g, 1 - seg(t, .2, .34)); B(g, tx + sx * d - (sx > 0 ? 4 : 0), ty + sy * d * .8, 4, 1, p.c); B(g, tx + sx * d - (sx > 0 ? 1 : 0), ty + sy * d * .8 - (sy > 0 ? 3 : 0), 1, 4, p.c); }
  if (sh > 0 && out < 1) {
    var ex = x + p.dx * 12 + (tx - x - p.dx * 12) * sh, ey = y - 6 + p.dy * 12 + (ty - y + 6 - p.dy * 12) * sh, w = max(1, rnd(5 * s * (1 - out)));
    al(g, 1 - out); ln(g, x + p.dx * 12, y - 6 + p.dy * 12, ex, ey, w + 2, p.c); ln(g, x + p.dx * 12, y - 6 + p.dy * 12, ex, ey, w, W);
    if (sh >= 1) { spark(g, tx, ty, rnd(11 * s * (1 - out * .6)), p.c); for (i = 0; i < (p.lean ? 3 : 6); i++) { var a = i * T2 / 6 + .5, r = 5 + 16 * out; R(g, tx + cos(a) * r - 1, ty + sin(a) * r * .7 - 1, 3, 2, i % 2 ? W : p.c); } }
  }
}, .28);

piece('cannon', function (g, p, f, x, y, s, t) {
  var d = p.dx < 0 ? -1 : 1, i, k = 0, sh = -1;
  for (i = 0; i < 3; i++) { var e = seg(t, .04 + i * .16, .04 + i * .16 + .14); if (e > 0 && e < 1) { k = 1 - e; sh = i; } }
  var cx0 = x - d * 2 * k, cy0 = y + 2;
  al(g, 1 - seg(t, p.dur - .3, p.dur));
  for (i = 0; i < 5; i++) R(g, cx0 + d * (i * 3 - 3) - 3, cy0 - 3 - i * 2.4 - 3, 6, 6, K);
  for (i = 0; i < 5; i++) R(g, cx0 + d * (i * 3 - 3) - 2, cy0 - 3 - i * 2.4 - 2, 4, 4, i === 4 || i === 1 ? '#e2c058' : '#b8904a');
  B(g, cx0 - 7, cy0 + 1, 14, 3, '#6a4a2a'); discO(g, cx0 - 4, cy0 + 5, 2.6, '#8a6a3a'); discO(g, cx0 + 4, cy0 + 5, 2.6, '#8a6a3a');
  if (k > 0) { var mx = cx0 + d * 12, my = cy0 - 15; al(g, k); disc(g, mx + d * 2, my - 1, 5 * s, '#ff8a3a'); spark(g, mx + d * 3, my - 2, rnd(8 * s * k), '#ffe45c'); al(g, .7 * k); disc(g, mx + d * (6 + (1 - k) * 8), my - 4 - (1 - k) * 8, 3 + (1 - k) * 4, '#8a8478'); }
}, .1);
piece('blast', function (g, p, f, x, y, s, t) {
  var q = ease(seg(t, 0, .14)), r = (5 + 11 * q) * s * (p.big ? 1.35 : 1), out = seg(t, .14, p.dur), n = p.lean ? 5 : 9, i;
  if (out < .6) { al(g, 1 - out / .6); disc(g, x, y - 4, r + 2, '#c8322c'); disc(g, x, y - 4, r, '#ff8a3a'); disc(g, x, y - 5, r * .62, '#ffd75e'); if (t < .1) disc(g, x, y - 5, r * .4, W); }
  for (i = 0; i < n; i++) {
    var a = i * T2 / n + p.sd, d = r * (.7 + out * 1.1), xx = x + cos(a) * d, yy = y - 4 + sin(a) * d * .7 - out * 8;
    al(g, .8 * (1 - out)); disc(g, xx, yy, (2 + 2.5 * out) * s, i % 2 ? '#4a4048' : '#6a6660');
    if (i % 3 === 0 && out < .5) { al(g, 1 - out * 2); ln(g, x + cos(a) * r, y - 4 + sin(a) * r * .7, x + cos(a) * (r + 8 + out * 16), y - 4 + sin(a) * (r + 8 + out * 16) * .7, 1, '#ffe45c'); }
  }
}, .3);

piece('link', function (g, p, f, x, y, s, t) {
  var tx = x + p.tx, ty = y + p.ty - 5, pull = t < .08 ? 6 * ease(seg(t, 0, .08)) : 0, q = seg(t, .08, .18), ax = x + p.dx * 10 + (tx - x - p.dx * 10) * q, ay = y - 6 + p.dy * 10 + (ty - y + 6 - p.dy * 10) * q, out = seg(t, .18, .45);
  al(g, 1 - seg(t, .4, p.dur)); bow(g, x + p.dx * 5, y - 6 + p.dy * 5, p.dx, p.dy, s, pull, '#8a6a3a', '#bfe8ff');
  if (t < .08) { al(g, 1); arrow(g, x + p.dx * (12 - pull), y - 6 + p.dy * (12 - pull), p.dx, p.dy, 13, p.c, '#f0e0b0'); }
  else if (out < 1) {
    al(g, (1 - out) * .9); ln(g, x + p.dx * 10, y - 6 + p.dy * 10, ax, ay, 2, p.c);
    if (q < 1) { al(g, 1); arrow(g, ax, ay, p.dx, p.dy, 13, p.c, '#f0e0b0'); } else { al(g, 1 - out); spark(g, tx, ty, rnd(9 * s * (1 - out * .5)), p.c); ringD(g, tx, ty, 4 + 12 * out, 4 + 12 * out, 12, 2, W, 0); }
  }
}, .32);
piece('lock', function (g, p, f, x, y, s, t) {
  var q = ease(seg(t, 0, .18)), r = 10, tick = min(t, .32) * 20, i, cy0 = y - 5;
  al(g, .9); ringD(g, x, cy0, r + 1, r + 1, 12, 4, K, 0);
  for (i = 0; i < 12 && i <= q * 12; i++) { var a = i * T2 / 12 - PI / 2; R(g, x + cos(a) * r - 1, cy0 + sin(a) * r - 1, i % 3 ? 2 : 3, i % 3 ? 2 : 3, i % 3 ? p.c : W); }
  ln(g, x, cy0, x + cos(tick - 1.57) * 7, cy0 + sin(tick - 1.57) * 7, 1, W); ln(g, x, cy0, x + cos(.6) * 4, cy0 + sin(.6) * 4, 2, p.c); R(g, x - 1, cy0 - 1, 2, 2, W);
  al(g, .85 * q); for (i = -4; i <= 4; i++) { if (!i) continue; R(g, x + i * 3 - 2, cy0 + i * 2.2 - 1, 3, 2, K); R(g, x - i * 3 - 2, cy0 + i * 2.2 - 1, 3, 2, K); R(g, x + i * 3 - 1, cy0 + i * 2.2 - 1, 2, 1, i % 2 ? p.c : '#b88a1a'); R(g, x - i * 3 - 1, cy0 + i * 2.2 - 1, 2, 1, i % 2 ? '#b88a1a' : p.c); }
}, .5);


var FIST = ['.0000000.', '050505050', '055555550', '055555550', '000000550', '055550550', '.0222220.', '.0000000.'];
piece('fist', function (g, p, f, x, y, s, t) {
  var q = ease(seg(t, 0, .08)), back = seg(t, .2, p.dur), l = p.R * q * (1 - back * .6), fx = x + p.dx * l, fy = y - 5 + p.dy * l, z = (p.big ? 2.3 : 1.6) * s, c = [K, 0, p.c2, 0, W, p.c];
  al(g, 1 - back);
  if (p.arm) { lnO(g, x + p.dx * 5, y - 5 + p.dy * 5, fx - p.dx * 5, fy - p.dy * 5, 3, p.c); if (p.hot) for (var i = 0; i < 3; i++) R(g, x + p.dx * l * (i + 1) / 4, y - 9 + p.dy * l * (i + 1) / 4 - ((t * 30 + i * 3) % 6), 2, 2, W); }
  stamp(g, FIST, c, fx, fy, z, p.dx < 0);
  if (q >= 1 && t < .3) { al(g, 1 - seg(t, .08, .3)); spark(g, fx + p.dx * 8 * s, fy + p.dy * 8 * s, rnd((p.big ? 10 : 6) * s), W); if (p.big) ringD(g, fx + p.dx * 8 * s, fy + p.dy * 8 * s, 6 + 14 * seg(t, .08, .3), 6 + 14 * seg(t, .08, .3), 10, 2, p.c, 0); }
}, .22);

piece('beads', function (g, p, f, x, y, s, t) {
  var q = ease(seg(t, 0, .3)), r = (6 + 20 * q) * s, n = p.lean ? 9 : 16, i;
  for (i = 0; i < n; i++) { var a = i * T2 / n + t * 2.4, xx = x + cos(a) * r, yy = y + 2 + sin(a) * r * .55, big = i === 0; R(g, xx - (big ? 4 : 3), yy - (big ? 3 : 2), big ? 7 : 5, big ? 6 : 4, K); R(g, xx - (big ? 3 : 2), yy - (big ? 4 : 3), big ? 5 : 3, big ? 8 : 6, K); R(g, xx - (big ? 3 : 2), yy - (big ? 3 : 2), big ? 5 : 3, big ? 6 : 4, big ? GOLD : p.c); R(g, xx - (big ? 2 : 1), yy - (big ? 2 : 2), 1, 1, W); }
}, .5);

piece('poof', function (g, p, f, x, y, s, t) {
  var q = ease(seg(t, 0, .25)), out = seg(t, .25, p.dur), n = p.lean ? 2 : 4, i, j;
  for (i = 0; i < n; i++) {
    var a = i * T2 / n + .8, xx = x + cos(a) * 21 * s, yy = y - 4 + sin(a) * 12 * s;
    for (j = 0; j < 5; j++) { var b = j * T2 / 5 + i, d = (2 + 4 * q) * s, z = (2 + 2 * q) * s * (1 - out * .5); al(g, .9 * (1 - out)); disc(g, xx + cos(b) * d, yy + sin(b) * d * .7 - out * 6, z + 1, '#8a8a98'); disc(g, xx + cos(b) * d - 1, yy + sin(b) * d * .7 - out * 6 - 1, z, j % 2 ? W : '#e8e8f0'); }
    al(g, 1 - out); R(g, xx + sin(t * 8 + i) * 7, yy - 12 + out * 16, 3, 2, '#5aa84a'); R(g, xx + sin(t * 8 + i) * 7 + 1, yy - 13 + out * 16, 2, 1, '#8ad06a');
  }
}, .35);
piece('rasen', function (g, p, f, x, y, s, t) {
  var T0 = p.T, grow = ease(seg(t, 0, T0)), ex = ease(seg(t, T0, T0 + .45)), r0 = (2 + 8 * grow) * s, cy0 = y - 8, n = p.lean ? 8 : 14, i, j;
  if (ex > 0 && ex < 1) for (j = 0; j < 3; j++) for (i = 0; i < n; i++) { var k = i / n, a = j * T2 / 3 + k * 3 + t * 16, r = (6 + 38 * ex * k) * s; al(g, (1 - ex * ex) * (.5 + .5 * k)); R(g, x + cos(a) * r - 2, y + 2 + sin(a) * r * .55 - 2, 4, 4, '#2a6ab0'); R(g, x + cos(a) * r - 1, y + 2 + sin(a) * r * .55 - 1, 3, 3, i % 3 ? p.c : W); }
  if (t < T0 + .2) {
    al(g, 1 - seg(t, T0, T0 + .2)); disc(g, x, cy0, r0 + 2, '#2a6ab0'); disc(g, x, cy0, r0, p.c); disc(g, x, cy0, r0 * .5, W);
    for (i = 0; i < 6; i++) { var a2 = i * T2 / 6 + t * 30; R(g, x + cos(a2) * r0 * .8 - 1, cy0 + sin(a2) * r0 * .8 - 1, 2, 2, W); }
    for (i = 0; i < 4; i++) { var a3 = i * T2 / 4 - t * 9, r3 = r0 + 3 + 8 * (1 - grow); R(g, x + cos(a3) * r3, cy0 + sin(a3) * r3, 3, 1, '#c8e8ff'); }
  }
}, .6);


piece('soban', function (g, p, f, x, y, s, t) {
  var q = ease(seg(t, 0, .2)), ty = y - 21 * s - 3 * q, i;
  B(g, x - 10 * s, ty + 3, 2, 5 * s, '#6a3a1e'); B(g, x + 10 * s - 2, ty + 3, 2, 5 * s, '#6a3a1e'); B(g, x - 12 * s, ty, 24 * s, 3, '#8a4a2a'); R(g, x - 12 * s, ty, 24 * s, 1, '#c87a4a');
  B(g, x - 10 * s, ty - 5, 6, 5, '#f4f0e8'); R(g, x - 10 * s + 1, ty - 7, 4, 2, W); R(g, x - 10 * s, ty - 8, 6, 1, K); R(g, x - 10 * s + 1, ty - 8, 4, 1, W);
  B(g, x - 2 * s, ty - 4, 6, 4, '#c8a050'); R(g, x - 2 * s + 1, ty - 4, 4, 1, '#a8502a');
  B(g, x + 6 * s, ty - 3, 4, 3, '#7ab85a'); B(g, x + 6 * s - 4, ty - 2, 3, 2, '#c8402a');
  for (i = 0; i < (p.lean ? 2 : 4); i++) { var ph = (t * 1.2 + i * .25) % 1; al(g, .9 * (1 - ph)); R(g, x - 8 * s + i * 5 * s + sin(t * 6 + i) * 1.5, ty - 10 - ph * 10, 1, 3, W); }
}, .5);
piece('bowl', function (g, p, f, x, y, s, t) {
  var q = ease(seg(t, 0, .2)), by = y - 22 - 2 * q, i;
  B(g, x - 4, by, 8, 4, '#f4f0e8'); B(g, x - 2, by + 4, 4, 1, '#c8c0b0'); R(g, x - 3, by - 2, 6, 2, W); R(g, x - 4, by - 3, 8, 1, K); R(g, x - 3, by - 3, 6, 1, W);
  for (i = 0; i < 2; i++) { var ph = (t * 1.4 + i * .5) % 1; al(g, .9 * (1 - ph)); R(g, x - 2 + i * 3 + sin(t * 7 + i) * 1.2, by - 6 - ph * 8, 1, 3, W); }
}, .5);

piece('petal6', function (g, p, f, x, y, s, t) {
  var q = ease(seg(t, 0, .3)), r = (3 + 18 * q) * s, i;
  for (i = 0; i < 6; i++) { var a = i * T2 / 6 + t * 2.2, xx = x + cos(a) * r, yy = y - 8 + sin(a) * r * .7; R(g, xx - 2, yy - 3, 5, 7, K); R(g, xx - 3, yy - 2, 7, 5, K); R(g, xx - 1, yy - 2, 3, 5, p.c); R(g, xx - 2, yy - 1, 5, 3, p.c); R(g, xx, yy, 1, 1, W); }
}, .45);
piece('oval', function (g, p, f, x, y, s, t) {
  var q = ease(seg(t, 0, .2)), n = p.lean ? 8 : 16, h = 25 * s * q, w = 9 * s, i;
  al(g, .2); for (i = -3; i <= 3; i++) { var hh = h * Math.sqrt(1 - i * i / 12.5); R(g, x + i * w / 3.5 - 1.5, y + 5 - hh, 3, hh, p.c); }
  for (i = 0; i <= n; i++) { var a = PI + i * PI / n; al(g, (i + rnd(t * 12)) % 4 ? .95 : .5); R(g, x + cos(a) * w - 1, y + 5 + sin(a) * h - 1, 2, 2, i % 2 ? p.c : W); }
  for (i = 0; i < (p.lean ? 2 : 4); i++) { var ph = (t * 1.1 + i * .25) % 1; al(g, 1 - ph); R(g, x - 6 + i * 4, y - 17 * s + ph * 18 * s, 1, 3, W); }
  al(g, 1); B(g, x - w - 1, y + 3, 3, 3, '#ffb040'); B(g, x + w - 2, y + 3, 3, 3, '#ffb040');
}, .5);

var DIPPER = [[-24, -3], [-17, -6], [-10, -4], [-4, 0], [-2, 7], [7, 8], [9, 1]];
piece('tower', function (g, p, f, x, y, s, t) {
  var q = ease(seg(t, 0, .3)), WD = [8, 8, 9, 10, 11, 12, 13, 14, 14], bx = x - 15 * s, top = y + 6 - 27 * s * q, i;
  for (i = 0; i < 9; i++) { var w = WD[i] * s, yy = top + (i + 1) * 3 * s * q; R(g, bx - w / 2 - 1, yy - 1, w + 2, 3 * s * q + 2, K); }
  for (i = 0; i < 9; i++) { var w2 = WD[i] * s, yy2 = top + (i + 1) * 3 * s * q; R(g, bx - w2 / 2, yy2, w2, Math.ceil(3 * s * q), i % 2 ? '#d8d0b8' : '#c8c0a4'); R(g, bx - w2 / 2, yy2, 2, Math.ceil(3 * s * q), '#f0ead8'); }
  B(g, bx - 5 * s, top, 10 * s, 2, '#b8b098'); B(g, bx - 4 * s, top - 2 * s, 8 * s, 2, '#d8d0b8'); R(g, bx - 1.5 * s, top + 11 * s * q, 3 * s, 3 * s * q, K);
  for (i = 0; i < 7; i++) {
    var on = seg(t, .16 + i * .05, .24 + i * .05); if (on <= 0) continue;
    var sx = x + DIPPER[i][0] * s + 6, sy = y - 36 * s + DIPPER[i][1] * s, tw = (rnd(t * 10) + i) % 4 === 0;
    if (i && !p.lean) { al(g, .55 * on); var px = x + DIPPER[i - 1][0] * s + 6, py = y - 36 * s + DIPPER[i - 1][1] * s, j; for (j = 1; j < 4; j++) R(g, px + (sx - px) * j / 4, py + (sy - py) * j / 4, 1, 1, p.c); }
    al(g, on); R(g, sx - 2, sy - 2, 5, 5, K); spark(g, sx, sy, tw ? 3 : 2, p.c);
  }
}, .55);


piece('ssdam', function (g, p, f, x, y, s, t) {
  var grow = ease(seg(t, 0, p.dur - .2)), brk = seg(t, p.dur - .1, p.dur), dy0 = y - 36, h = (4 + 9 * grow) * s, i;
  al(g, .9 * (1 - brk)); B(g, x - 22, dy0 - 4 - h, 44, h, '#3a88c8'); R(g, x - 22, dy0 - 4 - h, 44, 2, W); for (i = 0; i < 4; i++) R(g, x - 18 + i * 10 + sin(t * 8 + i) * 2, dy0 - h, 5, 1, '#8ad0f0');
  for (i = -3; i <= 3; i++) { al(g, 1 - brk); B(g, x + i * 7 - 2 + i * brk * 5, dy0 - 9 * s + brk * 8 * abs(i % 2), 4, 12 * s, i % 2 ? '#7a5434' : '#8a6444'); }
  al(g, 1 - brk); R(g, x - 24, dy0 - 3, 48, 1, '#e8d8b0');
  al(g, .5 * (1 - brk)); for (i = 0; i < 3; i++) R(g, x - 12 + i * 12, dy0 + 6 + ((t * 30 + i * 9) % 14), 2, 3, '#8ad0f0');      // 새는 물방울
}, .6);
piece('ssflood', function (g, p, f, x, y, s, t) {
  var q = ease(seg(t, 0, .5)), R0 = 42 * s, fy = y - 36 + (R0 + 38) * q, out = seg(t, .5, p.dur), n = p.lean ? 6 : 11, i, j;
  for (j = 0; j < (p.lean ? 3 : 5); j++) {      // 쓸고 간 자리의 물 (잔물결 줄)
    var by = fy - 9 - j * 11; if (by < y - 40 || by > y + R0 * .6) continue;
    var hw = R0 * Math.sqrt(max(0, 1 - Math.pow((by - y - 2) / (R0 * .62), 2))), m = Math.floor(hw / 5); if (m < 1) continue;
    for (i = -m; i < m; i++) { al(g, .55 * (1 - seg(t, .45, .95))); R(g, x + i * 5, by + ((i + j + rnd(t * 8)) % 2 ? 0 : 2), 5, 3, (i + j) % 2 ? '#4aa8d8' : '#6ac0e8'); if ((i + j * 3) % 5 === 0) R(g, x + i * 5, by + 1, 3, 1, W); }
  }
  if (out < 1) for (i = 0; i < n; i++) {      // 물마루
    var k = (i + .5) / n - .5, cx0 = x + k * R0 * 2, cy0 = fy - abs(k) * 14, hh = (13 - abs(k) * 8) * s * (.85 + .15 * sin(t * 18 + i));
    if (abs(cy0 - y - 2) > R0 * .62 + 6) continue;
    al(g, 1 - out); B(g, cx0 - 3, cy0 + 4 - hh, 7, hh, '#3a88c8'); R(g, cx0 - 3, cy0 + 4 - hh, 7, 3, W); R(g, cx0 - 2, cy0 + 7 - hh, 2, max(0, hh - 6), '#8ad0f0');
  }
  for (i = 0; i < 4; i++) { var ly = fy - 6 - i * 9; if (out < 1 && ly > y - 38) { al(g, 1 - out); B(g, x - 24 + i * 15 + sin(t * 7 + i) * 4, ly - 5 * abs(sin(t * 9 + i * 2)), 7, 3, '#7a5434'); } }
}, .4);

piece('crane', function (g, p, f, x, y, s, t) {
  var q = ease(seg(t, 0, .25)), T0 = p.T, drop = seg(t, T0 - .12, T0), gone = seg(t, T0 + .05, p.dur), top = y - 46 * s, hang = top + 16 - 5 * seg(t, .25, T0 - .12), by = hang + (y - 4 - hang) * drop * drop, sw = sin(t * 5) * 1.4 * (1 - drop), i;
  al(g, q * (1 - gone));
  lnO(g, x - 14 * s, y + 5, x - 5 * s, top, 2, '#8a6a3a'); lnO(g, x + 14 * s, y + 5, x + 5 * s, top, 2, '#8a6a3a'); B(g, x - 8 * s, top - 2, 16 * s, 3, '#6a4a2a'); B(g, x - 11 * s, y - 14 * s, 22 * s, 2, '#7a5a30');
  discO(g, x - 3 * s, top + 5, 2.6, '#d8c8a0'); discO(g, x + 3 * s, top + 5, 2.6, '#d8c8a0'); R(g, x - 3 * s, top + 4, 1, 1, K); R(g, x + 3 * s, top + 4, 1, 1, K);
  if (drop <= 0) for (i = 0; i < 7; i++) R(g, x + sw * i / 7, top + 7 + (hang - 9 - top - 7) * i / 7, 1, 2, i % 2 ? '#e8d8b0' : '#a89868');
  else if (drop < 1) for (i = 0; i < 4; i++) R(g, x + (i % 2 ? 2 : -2), top + 8 + i * 5 + drop * 10, 1, 3, '#e8d8b0');
  if (drop < 1) { al(g, q); boulder(g, x + sw, by); R(g, x + sw - 4, by - 10, 9, 1, '#c8b890'); }
}, .7);

piece('gravity', function (g, p, f, x, y, s, t) {
  var n = p.lean ? 8 : 15, i, k;
  for (k = 0; k < 3; k++) { var ph = 1 - ((t * 1.3 + k / 3) % 1), r = (5 + 37 * ph) * s; al(g, (1 - ph) * .9 + .1); ringD(g, x, y + 5, r, r * .5, p.lean ? 10 : 20, 2, k % 2 ? W : p.c, k); }
  for (i = 0; i < n; i++) { var ph2 = 1 - ((t * 1.1 + hs(i, 5)) % 1), a = hs(i + 3, 5) * T2 + (1 - ph2) * 2.5, r2 = 40 * s * ph2, xx = x + cos(a) * r2, yy = y + 2 + sin(a) * r2 * .5 - (1 - ph2) * 5; al(g, 1 - ph2 * .6); R(g, xx - 1, yy - 1, 3, 3, K); R(g, xx, yy, 2, 2, i % 2 ? p.c : W); R(g, x + cos(a - .16) * (r2 + 4), y + 2 + sin(a - .16) * (r2 + 4) * .5, 1, 1, p.c); }
}, .5);
function apple(g, x, y, z) {
  R(g, x - 5 * z - 1, y - 8 * z - 1, 10 * z + 2, 7 * z + 2, K); R(g, x - 4 * z - 1, y - 9 * z - 1, 8 * z + 2, 9 * z + 2, K);
  R(g, x - 5 * z, y - 8 * z, 10 * z, 7 * z, '#c8302e'); R(g, x - 4 * z, y - 9 * z, 8 * z, 9 * z, '#c8302e'); R(g, x + 2 * z, y - 7 * z, 3 * z, 6 * z, '#9a1e22'); R(g, x - 4 * z, y - 8 * z, 2 * z, 3 * z, '#ff9a8a'); R(g, x - 3 * z, y - 7 * z, 1 * z, 1 * z, W);
  B(g, x - .5 * z, y - 12 * z, 1.5 * z, 3 * z, '#5a3a2a'); B(g, x + 1 * z, y - 12 * z, 3 * z, 2 * z, '#5a9a4a');
}
piece('apple', function (g, p, f, x, y, s, t) {
  var T0 = p.T, q = seg(t, .12, T0), fall = q * q, z = s * 1.25, ay = y + 4 - 78 * (1 - fall), hit = seg(t, T0, T0 + .4), i;
  if (t < T0 * .75) { al(g, 1 - seg(t, T0 * .45, T0 * .75)); B(g, x - 16, y - 88, 30, 2, '#6a4a2a'); for (i = 0; i < 5; i++) B(g, x - 16 + i * 6, y - 93 + (i % 2) * 7, 6, 3, i % 2 ? '#5a9a4a' : '#7ab85a'); }
  if (hit <= 0) { for (i = 1; i < 4; i++) { al(g, (.5 - i * .12) * q); R(g, x - 4 + i * 2, ay - 13 * z - i * 8 * fall, 1, 6, W); } al(g, 1); apple(g, x, ay + (q <= 0 ? sin(t * 30) * .6 : 0), z); }
  else {
    for (i = -1; i <= 1; i += 2) { var hx = x + i * (2 + 13 * ease(hit)) * z, hy = y + 2 - 12 * sin(hit * PI) * z; al(g, 1 - hit * hit); B(g, hx - 3 * z, hy - 8 * z, 5 * z, 8 * z, '#c8302e'); R(g, i < 0 ? hx : hx - 3 * z, hy - 7 * z, 2 * z, 6 * z, '#fff0c0'); R(g, i < 0 ? hx : hx - 2 * z, hy - 4 * z, 1, 2, '#5a3a2a'); }
    for (i = 0; i < (p.lean ? 4 : 8); i++) { var a = i * T2 / 8 + .3, d = (6 + 22 * hit) * s; al(g, 1 - hit); R(g, x + cos(a) * d, y + 2 + sin(a) * d * .5 - 8 * sin(hit * PI), 2, 2, i % 2 ? '#ff9a8a' : '#fff0c0'); }
  }
}, .55);

piece('force', function (g, p, f, x, y, s, t) {
  var lift = ease(seg(t, 0, .26)), fly = ease(seg(t, .28, .62)), out = seg(t, .6, p.dur), n = p.lean ? 4 : 8, i, k;
  for (k = 0; k < 2; k++) { var q = seg(t, .26 + k * .1, .7 + k * .1); if (q > 0 && q < 1) { al(g, (1 - q) * .9); ringD(g, x, y + 4, (8 + 34 * q) * s, (4 + 17 * q) * s, p.lean ? 12 : 22, 2, k ? W : p.c, k); } }
  for (i = 0; i < n; i++) {
    var a = i * T2 / n + .4, r = (15 + 4 * hs(i, 8) + 26 * fly) * s, hgt = (9 + 7 * hs(i + 3, 8)) * lift * (1 - fly * .7) + (fly > 0 ? 0 : sin(t * 22 + i) * .8), xx = x + cos(a) * r, yy = y + 4 + sin(a) * r * .55, z = 3 + (i % 3);
    al(g, .3 * (1 - out)); R(g, xx - z / 2, yy, z, 2, K);
    al(g, 1 - out); B(g, xx - z / 2, yy - hgt - z, z, z, i % 2 ? '#8a8478' : '#a8a294'); R(g, xx - z / 2, yy - hgt - z, 1, 1, W);
    if (lift < 1) R(g, xx, yy - hgt + 1, 1, 2, p.c);
  }
  al(g, (1 - seg(t, .1, .45))); for (i = 0; i < 5; i++) R(g, x - 8 + i * 4, y - 20 - 3 * sin(t * 12 + i), 2, 1, p.c);
}, .4);


var CLAW = ['.0.0.0.0.', '050505050', '050505050', '055555550', '055555550', '.0555550.', '..05550..', '...000...'];
piece('choke', function (g, p, f, x, y, s, t) {
  var q = ease(seg(t, 0, .2)), sq = 0, i, b = p.bt || [];
  for (i = 0; i < b.length; i++) if (t >= b[i]) sq = max(sq, 1 - seg(t, b[i], b[i] + .3));
  var hy = y - 25 * s + 4 * sq - 3 * q, c = [K, 0, 0, 0, W, '#4a4458'], L = Math.sqrt(p.bx * p.bx + p.by * p.by) || 1, n = p.lean ? 5 : 9;
  for (i = 0; i < n; i++) { var k = ((t * 1.6 + i / n) % 1); al(g, .8 * q * (1 - abs(k - .5) * 1.6)); R(g, x + p.bx * (1 - k) - 1, y - 8 + p.by * (1 - k) + sin(k * 9 + t * 6) * 2 - 1, 3, 3, i % 2 ? p.c : '#2a2630'); }
  al(g, q); ringD(g, x, y - 9, (9 - 3 * sq) * s, (4 - 1.2 * sq) * s, p.lean ? 8 : 12, 3, K, t * 3); ringD(g, x, y - 9, (9 - 3 * sq) * s, (4 - 1.2 * sq) * s, p.lean ? 8 : 12, 2, sq > .5 ? W : p.c, t * 3);
  stampO(g, CLAW, c, x, hy, (1.6 + .2 * sq) * s); R(g, x - 5 * s, hy + 1, 10 * s, 1, p.c);
  if (sq > .6) { al(g, (sq - .6) / .4); spark(g, x - 9 * s, y - 12, 3, p.c); spark(g, x + 9 * s, y - 12, 3, p.c); }
}, .45);

piece('curse', function (g, p, f, x, y, s, t) {
  var dive = seg(t, 0, .15), d2 = dive * dive, hx = x - 34 * (1 - d2), hy = y - 6 - 64 * (1 - d2), sp = seg(t, .15, .55), orb = seg(t, .5, p.dur), r = 9 * s, i;
  if (sp < 1) {
    for (i = 4; i >= 1; i--) { var k = max(0, dive - i * .12), kx = x - 34 * (1 - k * k), ky = y - 6 - 64 * (1 - k * k); al(g, (1 - sp) * (1 - i * .15)); discO(g, kx, ky - sp * 4, r * (1 - i * .15), i % 2 ? '#3a2458' : '#4a2e6a'); }
    al(g, 1 - sp); discO(g, hx, hy, r + sp * 4, '#4a2e6a'); disc(g, hx - 1, hy - 1, r * .7, '#5a3a8a');
    B(g, hx - 6 * s, hy - 4 * s, 3, 3, W); R(g, hx - 6 * s + 1, hy - 4 * s + 1, 1, 1, '#c8303a'); B(g, hx + 3 * s, hy - 5 * s, 3, 3, W); R(g, hx + 3 * s + 1, hy - 5 * s + 1, 1, 1, '#c8303a'); B(g, hx - 1, hy - 7 * s, 2, 2, W);
    R(g, hx - 6 * s, hy + 2 * s, 12 * s, 3, K); for (i = 0; i < 5; i++) R(g, hx - 5 * s + i * 2.4 * s, hy + 2 * s + (i % 2), 1.5 * s, 2, W);
  }
  if (sp > 0 && orb < 1) { var n = p.lean ? 5 : 9; for (i = 0; i < n; i++) { var a = i * T2 / n + t * 3, d = (6 + 24 * sin(min(1, sp * 1.2) * PI * .5)) * s * (1 - seg(t, .5, .8)); al(g, .9); R(g, x + cos(a) * d - 2, y + 2 + sin(a) * d * .55 - 2 - orb * 14, 4, 4, i % 2 ? '#3a2458' : p.c); } }
  if (orb > 0) { al(g, 1 - seg(t, p.dur - .2, p.dur)); var oy = y - 8 - 16 * ease(orb); discO(g, x, oy, 4 * s, '#16101e'); R(g, x - 2, oy - 2, 2, 2, p.c); ringD(g, x, oy, 7 * s, 7 * s, 6, 1, p.c, -t * 5); }
}, .14);

var THING = ['.0.0.0..', '05050500', '05050550', '05555550', '05555550', '.055550.', '.022220.', '..0000..'];
var THING2 = ['0.0.0...', '05050500', '.5050550', '05555550', '05555550', '.055550.', '.022220.', '..0000..'];
piece('thing', function (g, p, f, x, y, s, t) {
  var q = seg(t, 0, p.dur * .62), tx = x + p.tx, ty = y + p.ty, hx = x + (tx - x) * q, hy = y + 3 + (ty - y) * q - (q < 1 ? abs(sin(t * 26)) * 2 : 5 * seg(t, p.dur * .62, p.dur * .8)), c = [K, 0, '#3a3440', 0, W, '#ece0d8'], i;
  for (i = 1; i < 4; i++) { var k = max(0, q - i * .1); al(g, .4 - i * .1); R(g, x + (tx - x) * k - 1, y + 6 + (ty - y) * k, 2, 1, K); }
  al(g, 1); stampO(g, !p.still && q < 1 && rnd(t * 22) % 2 ? THING2 : THING, c, hx, hy, 1.5 * s, tx < x);
}, .5);
piece('grip', function (g, p, f, x, y, s, t) {
  var c = [K, 0, '#3a3440', 0, W, '#ece0d8'], sq = p.still ? 0 : sin(t * 9) * .6, i;
  al(g, .9); for (i = 0; i < 8; i++) { var a = i * T2 / 8; R(g, x + cos(a) * 8 - 1, y - 3 + sin(a) * 3.5 - 1, 3, 2, K); R(g, x + cos(a) * 8, y - 3 + sin(a) * 3.5, 1, 1, '#ece0d8'); }
  stampO(g, THING, c, x, y - 9 + sq, 1.5 * s);
}, .5);
piece('vial', function (g, p, f, x, y, s, t) {
  var fall = seg(t, 0, .16), vy = y + 2 - 40 * (1 - fall * fall), br = seg(t, .16, p.dur), n = p.lean ? 4 : 8, i;
  if (fall < 1) { al(g, 1); B(g, x - 2, vy - 7, 5, 7, p.c); R(g, x - 2, vy - 7, 5, 2, '#d8f0c0'); B(g, x - 1, vy - 10, 3, 2, '#6a4a2a'); R(g, x - 1, vy - 4, 1, 2, W); }
  else for (i = 0; i < n; i++) { var ph = (br * 1.6 + hs(i, p.sd)) % 1, xx = x + (hs(i + 2, p.sd) - .5) * 20 * s, yy = y + 3 - ph * 16, z = 2 + (i % 3); al(g, (1 - br) * (1 - ph * .5)); R(g, xx - z / 2 - 1, yy - z / 2 - 1, z + 2, z + 2, '#3a5a2a'); R(g, xx - z / 2, yy - z / 2, z, z, i % 2 ? p.c : '#c8f08a'); R(g, xx - z / 2, yy - z / 2, 1, 1, W); }
}, .3);


piece('zaphold', function (g, p, f, x, y, s, t) {
  var fl = rnd(t * 14), i;
  for (i = 0; i < (p.lean ? 2 : 3); i++) { var a = hs(i, fl) * T2, r = 8; bolt(g, x + cos(a) * r, y - 5 + sin(a) * r * .7, x + cos(a + 1) * (r + 4), y - 5 + sin(a + 1) * (r + 4) * .7, 3, 2.5, 2, p.c, fl + i, 1); }
  al(g, .7); ringD(g, x, y + 5, 10, 5, 8, 2, fl % 2 ? W : p.c, t * 4);
}, .5);

piece('awe', function (g, p, f, x, y, s, t) {
  var sh = p.still ? 0 : sin(t * 40) * 1.2, by = y - 24;
  B(g, x - 1 + sh, by, 3, 6, W); B(g, x - 1 + sh, by + 8, 3, 2, W); R(g, x - 1 + sh, by, 3, 6, p.c); R(g, x - 1 + sh, by + 8, 3, 2, p.c);
  al(g, .8); R(g, x - 9 - sh, y - 10, 3, 1, W); R(g, x - 10 - sh, y - 6, 3, 1, W); R(g, x + 7 + sh, y - 10, 3, 1, W); R(g, x + 8 + sh, y - 6, 3, 1, W);
}, .5);

var V = {
  gyebaek: { cast: function (c, gr) { rise(c, '#c8503a', gr); c.pose('sink', 0.3, 3); }, beat: function (c, i, l, gr) { put(c, 'gyebaek', c.ux, c.uy, gr, 1.0, { c: gr ? '#e8603a' : '#c8503a' }); c.at(0.14, function () { c.fx('arc', { x: c.ux, y: c.uy, r: 18, a0: 0, sw: 6.28, w: 4, c: '#c8503a', c2: WHITE, dur: 0.4 }); impact(c, c.ux, c.uy, '#c8503a', '#c8a050', 34, 'whirl', gr); }); } },
  liubei: { cast: function (c, gr) { rise(c, '#7ad08a', gr); put(c, 'liubei', c.ux, c.uy, gr, 1.8, { c: gr ? '#4ab06a' : '#3a8a4a' }); }, beat: function (c, i, l, gr) { allyGlow(c, '#7ad08a', '#f0d070', 'heal', gr); } },
  caesar: { cast: function (c, gr) { rise(c, '#c8202a', gr); c.pose('back', 0.3, 3); }, beat: function (c, i, l, gr) { put(c, 'caesar', c.ux, c.uy, gr, 1.1, { len: LEN(c), c: gr ? '#e0342c' : '#c8202a' }); c.ghost(-c.dx, -c.dy, '#c8202a', 0.3, 0.5); lineHit(c, '#e8c060', '#c8202a', 'charge', gr); } },
  tanjiro: { cast: function (c, gr) { rise(c, gr ? '#ff8a3a' : '#4aa8e8', gr); c.pose('back', 0.16, 3); }, beat: function (c, i, l, gr) { var A = gr ? '#ff8a3a' : '#4aa8e8'; c.lunge(c.dx, c.dy); put(c, 'tanjiro', c.cx, c.cy, gr, l ? 0.7 : 0.5, { a: c.ang - 1.7 + i * 2.1, last: l, hot: gr, c: A, c2: gr ? '#ffe45c' : '#bfe8ff' }); c.spray(c.cx, c.cy, [A, WHITE], 4, c.ang, 0.8, { spd: 40, life: 0.3 }); c.light(c.cx, c.cy, 26, A, 0.6, 0.2).shake(0.18).boom(i ? 'slash' : 'water'); if (l) impact(c, c.cx, c.cy, A, WHITE, 26, 'slash', gr); } },
  jonsnow: { cast: function (c, gr) { rise(c, '#c8e8ff', gr); }, beat: function (c, i, l, gr) { if (!l) { put(c, 'jonsnow', c.ux, c.uy, gr, 1.1); c.burst(c.ux, c.uy - 0.4, ['#e8f4ff', WHITE, '#9ac8e8'], 10, { spd: 50, life: 0.6 }); c.light(c.ux, c.uy, 30, '#c8e8ff', 0.6, 0.3).boom('frost'); } else { c.hits(function (x, y, k) { c.fx('spike', { x: x, y: y, h: gr ? 19 : 15, w: 6, lean: k % 2 ? 2 : -2, c: [WHITE, '#bfe8ff', '#5a8ab8'], dur: 1.0, d: k * 0.03 }); }, 6); c.fx('stain', { x: c.ux, y: c.uy, r: 30, c: '#c8e0f0', dur: 1.6 }); impact(c, c.ux, c.uy, '#c8e8ff', '#5a7aa8', 40, 'frost', gr); } } },
  gwakjaeu: { cast: function (c, gr) { rise(c, '#e8303a', gr); }, beat: function (c, i, l, gr) { put(c, 'gwakjaeu', c.ux, c.uy, gr, 0.95, { c: gr ? '#ff4a3a' : '#e0303a' }); for (var k = 0; k < 3; k++) c.ghost((k - 1) * 0.7, (k % 2) * 0.3, '#e8303a', 0.5, 0.4); c.at(0.12, function () { impact(c, c.ux, c.uy, '#e8303a', '#f0e0a0', 28, 'slash', gr); }); } },
  lubu: { cast: function (c, gr) { rise(c, '#e85a2a', gr); c.pose('back', 0.3, 3); }, beat: function (c, i, l, gr) { put(c, 'lubu', c.ux, c.uy, gr, 1.0, { len: LEN(c), c: gr ? '#ff5a2a' : '#c8402a' }); c.ghost(-c.dx, -c.dy, '#e85a2a', 0.3, 0.5); lineHit(c, '#e85a2a', GOLD, 'charge', gr); } },
  hannibal: { cast: function (c, gr) { rise(c, '#8fd0ff', gr); c.pose('hop', 0.3, 6); }, beat: function (c, i, l, gr) { put(c, 'hannibal', c.ux, c.uy, gr, 1.0, toward(c, { c: gr ? '#fff6a0' : '#8fd0ff' })); c.fx('crack', { x: c.cx, y: c.cy, r: 16, n: 6, c: '#8fd0ff', dur: 1.2 }); impact(c, c.cx, c.cy, '#8fd0ff', '#3a6ad0', 30, 'quakeHit', gr); } },
  gangkamchan: { cast: function (c, gr) { rise(c, '#4aa8d8', gr); c.fx('star', { x: c.ux, y: c.uy - 1.6, s: gr ? 3 : 2, c: GOLD, dur: 1.0 }); put(c, 'gkdam', c.ux, c.uy, gr, 0.8); },
    beat: function (c, i, l, gr) { put(c, 'gkflood', c.ux, c.uy, gr, l ? 1.1 : 0.55, { len: LEN(c), big: l ? 1 : 0 }); if (!l) { c.each(function (x, y) { c.spray(x, y, ['#bfe8ff', WHITE], 2, -1.57, 0.6, { spd: 30, grav: 60, life: 0.4 }); }, 8); c.light(c.cx, c.cy, 30, '#4aa8d8', 0.6, 0.3).shake(0.16).boom('water'); } else lineHit(c, '#4aa8d8', GOLD, 'boom', gr, function (x, y) { c.spray(x, y, ['#bfe8ff', WHITE], 3, -1.57, 0.6, { spd: 34, grav: 60, life: 0.45 }); }); } },
  daenerys: { cast: function (c, gr) { rise(c, '#ff6a2a', gr); put(c, 'dany', c.ux, c.uy, gr, 1.3, { len: LEN(c), c2: gr ? '#c8402a' : '#8a3040', x1: c.cx, y1: c.cy }); },
    beat: function (c, i, l, gr) { put(c, 'danyfire', c.ux, c.uy, gr, l ? 1.1 : 0.6, { len: LEN(c), big: l ? 1 : 0, x1: c.cx, y1: c.cy }); if (!l) { c.each(function (x, y) { c.burst(x, y - 0.2, ['#ff8a3a', '#ffd060'], 2, { spd: 24, up: 20, life: 0.35 }); }, 8); c.light(c.cx, c.cy, 30, '#ff6a2a', 0.6, 0.3).shake(0.16).boom('fireRoar'); } else lineHit(c, '#ff6a2a', '#ffd060', 'fireRoar', gr); } },
  peterpan: { cast: function (c, gr) { rise(c, '#fff6c0', gr); put(c, 'fairy', c.ux, c.uy, gr, 1.7, { c: gr ? '#ffe45c' : '#fff6a0' }); },
    beat: function (c, i, l, gr) { c.hits(function (x, y, k) { put(c, 'dust', x, y, gr, 1.3, { c: gr ? '#ffe45c' : '#fff6a0', d: k * 0.05 }); c.burst(x, y - 0.4, ['#fff6c0', '#7ad08a', WHITE], 2, { up: 30, grav: -10, spd: 8, life: 0.6 }); }, c.lite ? 5 : 10); c.fx('shock', { x: c.ux, y: c.uy, r: gr ? 60 : 46, c: '#fff6c0', c2: '#7ad08a', w: 2, dur: 0.6 }); c.light(c.ux, c.uy, 36, '#fff6c0', 0.7, 0.5).flash('#fff6c0', 0.06).wash('#fff6c0', gr ? 0.08 : 0.06, 0.7).boom('holy'); } },
  thor: { cast: function (c, gr) { rise(c, '#a8d8ff', gr); }, beat: function (c, i, l, gr) { put(c, 'mjolnir', c.ux, c.uy, gr, 1.05, toward(c, { c: gr ? '#ffe45c' : '#a8d8ff' })); c.at(0.13, function () { c.fx('crack', { x: c.cx, y: c.cy, r: 14, n: 5, c: '#a8d8ff', dur: 1.2 }); impact(c, c.cx, c.cy, '#a8d8ff', '#e2c058', 30, 'thunderBig', gr); }); },
    chain: function (c, a, b, n, gr) { put(c, 'mjhop', a[0], a[1], gr, 0.24, { tx: (b[0] - a[0]) * 16, ty: (b[1] - a[1]) * 16, x1: b[0], y1: b[1], c: '#c8e8ff', d: 0.16 + (n || 0) * 0.08 }); } },
  wanggeon: { cast: function (c, gr) { rise(c, '#4a8ac8', gr); }, beat: function (c, i, l, gr) { put(c, 'wanggeon', c.cx, c.cy, gr, 1.4, { c: gr ? '#ffd84a' : '#e2b848' }); c.at(0.22, function () { c.spray(c.cx, c.cy, ['#bfe8ff', WHITE], 8, -1.57, 1.2, { spd: 40, grav: 60, life: 0.5 }); impact(c, c.cx, c.cy, '#4a8ac8', '#e2b848', 30, 'water', gr); }); } },
  blackbeard: { cast: function (c, gr) { rise(c, '#8a8478', gr); }, beat: function (c, i, l, gr) { if (!i) { put(c, 'bbsmoke', c.ux, c.uy, gr, 1.4); c.light(c.ux, c.uy, 24, '#ffb040', 0.4, 0.3).boom('dark'); } else { put(c, 'bbguns', c.ux, c.uy, gr, 0.6); c.hits(function (x, y, k) { c.at(k * 0.05, function () { c.line(c.ux, c.uy, x, y, '#ffd080', { dur: 0.12, w: 1 }); c.burst(x, y - 0.2, ['#ffb040', WHITE], 3, { spd: 30, life: 0.25 }); }); }, 8); impact(c, c.ux, c.uy, '#ffb040', '#5a1e1e', 26, 'boom', gr); } } },
  zhenghe: { cast: function (c, gr) { rise(c, '#e2b848', gr); }, beat: function (c, i, l, gr) { put(c, 'sunny', c.ux, c.uy, gr, 1.35, { len: LEN(c), c: '#c8302e', x1: c.cx, y1: c.cy }); lineHit(c, '#4aa8d8', '#e2b848', 'water', gr); } },
  zhangfei: { cast: function (c, gr) { rise(c, '#e8e2d0', gr); c.pose('sink', 0.25, 3); put(c, 'bridge', c.ux, c.uy, gr, 1.4); }, beat: function (c, i, l, gr) { put(c, 'zhangfei', c.ux, c.uy, gr, 0.95, { c: gr ? '#ffd870' : '#e8e2d0' }); c.fx('shock', { x: c.ux, y: c.uy, r: 46, c: '#e8e2d0', c2: '#5a5a66', w: 2, dur: 0.5 }); c.shake(0.3).flash('#ffffff', 0.06).boom('shout'); c.light(c.ux, c.uy, 32, '#e8e2d0', 0.6, 0.4); } },
  xiangyu: { cast: function (c, gr) { rise(c, '#a8302a', gr); c.pose('hop', 0.35, 6); }, beat: function (c, i, l, gr) { put(c, 'xiangyu', c.ux, c.uy, gr, 1.2); c.at(0.32, function () { c.fx('crack', { x: c.ux, y: c.uy, r: 26, n: 8, c: '#c8502a', dur: 1.4 }); c.fx('stain', { x: c.ux, y: c.uy, r: 26, c: '#3a2a2a', dur: 1.6 }); impact(c, c.ux, c.uy, '#c8502a', '#26242c', 44, 'quakeHit', gr); }); } },
  achilles: { cast: function (c, gr) { rise(c, '#e2c058', gr); c.pose('back', 0.2, 3); }, beat: function (c, i, l, gr) { put(c, 'achilles', c.cx, c.cy, gr, 0.9, { bx: (c.ux - c.cx) * 16, by: (c.uy - c.cy) * 16, x1: c.ux, y1: c.uy }); for (var k = 0; k < 5; k++) c.at(k * 0.07, function () { c.lunge(c.dx, c.dy); c.burst(c.cx, c.cy - 0.2, ['#e2c058', WHITE], 2, { spd: 30, life: 0.2 }); }); c.at(0.3, function () { impact(c, c.cx, c.cy, '#e2c058', '#b8282e', 26, 'slash', gr); }); } },
  jumong: { cast: function (c, gr) { rise(c, '#f0d070', gr); c.pose('back', 0.24, 2); }, beat: function (c, i, l, gr) { put(c, 'jumong', c.ux, c.uy, gr, 0.95, { len: LEN(c), c: gr ? '#ffb03a' : '#f0d070', x1: c.cx, y1: c.cy }); lineHit(c, '#f0d070', '#a8302a', 'arrow', gr); } },
  williamtell: { cast: function (c, gr) { rise(c, '#8ac8ff', gr); c.pose('back', 0.24, 2); }, beat: function (c, i, l, gr) { put(c, 'uryu', c.ux, c.uy, gr, 0.9, toward(c, { c: gr ? '#c8b8ff' : '#8ac8ff' })); c.at(0.16, function () { impact(c, c.cx, c.cy, '#8ac8ff', '#3a6ad0', 24, 'arrow', gr); c.burst(c.cx, c.cy - 0.6, ['#8ac8ff', WHITE], 6, { spd: 40, life: 0.4 }); }); } },
  choemuseon: { cast: function (c, gr) { rise(c, '#ff8a3a', gr); }, mark: function (c, e, gr) { c.fx('sigil', { x: c.cx, y: c.cy, r: 24, sides: 0, c: '#ff8a3a', dur: e.dur + 0.6 }); put(c, 'cannon', c.ux + c.dx * 0.9, c.uy + c.dy * 0.9, gr, e.dur + 0.5); for (var k = 0; k < 6; k++) c.fx('orb', { x: c.ux + c.dx * 1.4, y: c.uy + c.dy * 1.4 - 0.6, x1: c.cx + c.rnd(1.6), y1: c.cy + c.rnd(1.6), h: 34, head: 'ember', s: 1, c: '#ff8a3a', dur: e.dur - 0.1 - (k % 3) * 0.16, d: 0.1 + (k % 3) * 0.16 }); },
    beat: function (c, i, l, gr) { var bx = c.cx + c.rnd(1.2), by = c.cy + c.rnd(1.2); put(c, 'blast', l ? c.cx : bx, l ? c.cy : by, gr, 0.75, { big: l ? 1 : 0 }); c.burst(bx, by, ['#ff8a3a', '#ffd060', WHITE], 8, { spd: 44, life: 0.35 }); c.light(c.cx, c.cy, 30, '#ff8a3a', 0.6, 0.25).boom('emberPop'); if (l) impact(c, c.cx, c.cy, '#ff8a3a', '#ffd060', 38, 'fireRoar', gr); } },
  link: { cast: function (c, gr) { rise(c, '#7ad0ff', gr); c.pose('back', 0.2, 2); }, beat: function (c, i, l, gr) { put(c, 'link', c.ux, c.uy, gr, 0.75, toward(c, { c: gr ? '#ffe45c' : '#f0c84a' })); c.at(0.18, function () { impact(c, c.cx, c.cy, '#f0c84a', '#7ad0ff', 24, 'runeTick', gr); }); } },
  samyeong: { cast: function (c, gr) { rise(c, '#e8d8a0', gr); }, beat: function (c, i, l, gr) { var a = c.ang + i * 2.1 + 0.4; c.lunge(Math.cos(a), Math.sin(a)); put(c, 'fist', c.ux, c.uy, gr, 0.5, { dx: Math.cos(a), dy: Math.sin(a) * 0.7, R: 15, big: l ? 1 : 0, c: gr ? '#ffd870' : '#e8b888', c2: '#8a5a3a' }); c.burst(c.ux + Math.cos(a), c.uy + Math.sin(a) * 0.7 - 0.2, ['#e8d8a0', WHITE], 5, { spd: 40, life: 0.25 }); c.shake(0.16).boom('punch'); if (l) { put(c, 'beads', c.ux, c.uy, gr, 1.3, { c: gr ? '#e08a3a' : '#b87a3a' }); impact(c, c.ux, c.uy, '#e8d8a0', '#a8302a', 30, 'chant', gr); } } },
  luffy: { cast: function (c, gr) { rise(c, '#e8b888', gr); }, beat: function (c, i, l, gr) { var j = l ? 0 : (i % 2 ? 0.3 : -0.3), tx = (c.cx - c.ux) - c.dy * j, ty = (c.cy - c.uy) + c.dx * j, d = Math.sqrt(tx * tx + ty * ty) || 1; c.lunge(c.dx, c.dy); put(c, 'fist', c.ux, c.uy, gr, l ? 0.6 : 0.36, { dx: tx / d, dy: ty / d, R: Math.max(8, d * 16 - 8), arm: 1, big: l ? 1 : 0, hot: gr ? 1 : 0, c: gr ? '#ff8a6a' : '#e8b888', c2: gr ? '#c8402a' : '#a8703a', x1: c.cx, y1: c.cy }); c.burst(c.cx, c.cy - 0.2, [gr ? '#ff8a3a' : '#e8b888', WHITE], 3, { spd: 40, life: 0.2 }); c.shake(0.14).boom('punch'); if (l) impact(c, c.cx, c.cy, gr ? '#ff8a3a' : '#c8282e', '#e8c050', 28, 'quakeHit', gr); } },
  naruto: { cast: function (c, gr) { rise(c, '#ffa040', gr); }, beat: function (c, i, l, gr) { if (!i) { put(c, 'poof', c.ux, c.uy, gr, 0.8); put(c, 'rasen', c.ux, c.uy, gr, 0.85, { T: 0.3, d: 0.6, c: gr ? '#ffb03a' : '#7ac8ff' }); c.burst(c.ux, c.uy - 0.3, ['#ffa040', WHITE], 10, { spd: 50, life: 0.4 }); c.boom('swoosh'); } else impact(c, c.ux, c.uy, '#7ac8ff', '#ffa040', 38, 'whirl', gr); } },
  janggeum: { cast: function (c, gr) { rise(c, '#f0c890', gr); put(c, 'soban', c.ux, c.uy, gr, 1.7); },
    beat: function (c, i, l, gr) { c.hits(function (x, y, k) { if (Math.abs(x - c.ux) + Math.abs(y - c.uy) > 0.3) put(c, 'bowl', x, y, gr, 1.4, { d: 0.1 + k * 0.05 }); c.burst(x, y - 0.4, ['#f0c890', '#e8dcc8', WHITE], 3, { up: 30, grav: -10, spd: 8, life: 0.6 }); }, c.lite ? 5 : 10); c.fx('shock', { x: c.ux, y: c.uy, r: gr ? 60 : 46, c: '#f0c890', c2: '#e8dcc8', w: 2, dur: 0.6 }); c.light(c.ux, c.uy, 36, '#f0c890', 0.7, 0.5).flash('#f0c890', 0.06).wash('#f0c890', gr ? 0.08 : 0.06, 0.7).boom('heal'); } },
  hippocrates: { cast: function (c, gr) { rise(c, '#ffc060', gr); put(c, 'petal6', c.ux, c.uy, gr, 1.4, { c: gr ? '#ffe45c' : '#ffb040' }); },
    beat: function (c, i, l, gr) { c.hits(function (x, y, k) { put(c, 'oval', x, y, gr, 1.4, { c: gr ? '#ffe45c' : '#ffc060', d: 0.08 + k * 0.05 }); }, c.lite ? 5 : 10); c.fx('shock', { x: c.ux, y: c.uy, r: gr ? 60 : 46, c: '#ffc060', c2: '#7ad08a', w: 2, dur: 0.6 }); c.light(c.ux, c.uy, 36, '#ffc060', 0.7, 0.5).flash('#ffc060', 0.06).wash('#ffc060', gr ? 0.08 : 0.06, 0.7).boom('heal'); } },
  seondeok: { cast: function (c, gr) { rise(c, '#c8b8ff', gr); put(c, 'tower', c.ux, c.uy, gr, 1.9, { c: gr ? '#ffe45c' : '#f0e8ff' }); }, beat: function (c, i, l, gr) { allyGlow(c, '#c8b8ff', '#e2b848', 'holy', gr); } },
  euljimundeok: { cast: function (c, gr) { rise(c, '#4a8ad8', gr); c.fx('book', { x: c.ux, y: c.uy, hgt: 16, c: '#3a5a9a', dur: 0.9 }); }, beat: function (c, i, l, gr) { if (!i) { c.fx('sigil', { x: c.cx, y: c.cy, r: 30, sides: 0, c: '#4a8ad8', dur: 1.2 }); put(c, 'ssdam', c.cx, c.cy, gr, 1.05); c.boom('water'); } else { put(c, 'ssflood', c.cx, c.cy, gr, 1.2); c.spray(c.cx, c.cy, ['#bfe8ff', WHITE, '#4aa8e8'], 14, -1.57, 1.4, { spd: 50, grav: 70, life: 0.6 }); impact(c, c.cx, c.cy, '#4aa8e8', '#e2c058', 40, 'boom', gr); } } },
  jeongyakyong: { cast: function (c, gr) { rise(c, '#c8b890', gr); }, mark: function (c, e, gr) { c.fx('sigil', { x: c.cx, y: c.cy, r: 16, sides: 4, c: '#c8b890', dur: e.dur + 0.2 }); put(c, 'crane', c.cx, c.cy, gr, e.dur + 0.4, { T: e.dur }); }, beat: function (c, i, l, gr) { c.fx('crack', { x: c.cx, y: c.cy, r: 16, n: 6, c: '#c8b890', dur: 1.2 }); impact(c, c.cx, c.cy, '#c8b890', '#7a7468', 32, 'quakeHit', gr); } },
  newton: { cast: function (c, gr) { rise(c, '#a8c8ff', gr); }, beat: function (c, i, l, gr) { if (!i) { put(c, 'gravity', c.cx, c.cy, gr, 0.9, { c: gr ? '#c8b8ff' : '#a8c8ff' }); put(c, 'apple', c.cx, c.cy, gr, 1.25, { T: 0.8 }); c.light(c.cx, c.cy, 30, '#a8c8ff', 0.5, 0.4).boom('runeTick'); } else impact(c, c.cx, c.cy, '#c8302e', '#a8c8ff', 40, 'quakeHit', gr); } },
  yoda: { cast: function (c, gr) { rise(c, '#7aff7a', gr); }, beat: function (c, i, l, gr) { put(c, 'force', c.ux, c.uy, gr, 1.1, { c: gr ? '#c8ffa0' : '#7aff7a' }); c.fx('dome', { x: c.ux, y: c.uy, r: gr ? 36 : 30, c: '#7aff7a', a: 0.35, dur: 1.0 }); c.at(0.28, function () { impact(c, c.ux, c.uy, '#7aff7a', '#c8e8ff', 36, 'whirl', gr); }); } },
  darthvader: { cast: function (c, gr) { rise(c, '#ff4a4a', gr); var b = c.S.beats || [0.2]; put(c, 'choke', c.cx, c.cy, gr, b[b.length - 1] + 0.6, { bx: (c.ux - c.cx) * 16, by: (c.uy - c.cy) * 16, bt: b, x1: c.ux, y1: c.uy, c: gr ? '#ff7a3a' : '#ff4a4a' }); }, beat: function (c, i, l, gr) { c.burst(c.cx, c.cy - 0.6, ['#ff4a4a', '#1a1820'], 4, { spd: 24, life: 0.3 }); c.ring(c.cx, c.cy - 0.5, 9, '#ff4a4a', { w: 1, dur: 0.3, inv: true }); c.light(c.cx, c.cy, 24, '#ff4a4a', 0.5, 0.3).boom('dark'); if (l) impact(c, c.cx, c.cy, '#ff4a4a', '#1a1820', 30, 'curse', gr); } },
  frankenstein: { cast: function (c, gr) { rise(c, '#a070d0', gr); }, beat: function (c, i, l, gr) { put(c, 'curse', c.cx, c.cy, gr, 1.3, { c: gr ? '#d050c0' : '#a070d0' }); c.at(0.15, function () { c.fx('stain', { x: c.cx, y: c.cy, r: 16, c: '#3a2a4a', dur: 1.4 }); impact(c, c.cx, c.cy, '#a070d0', '#3a2a4a', 30, 'curse', gr); }); } },
  wednesday: { cast: function (c, gr) { rise(c, '#9a7ac8', gr); }, beat: function (c, i, l, gr) { if (!i) c.hits(function (x, y, k) { put(c, 'thing', c.ux, c.uy, gr, 0.55, { tx: (x - c.ux) * 16, ty: (y - c.uy) * 16, x1: x, y1: y, d: k * 0.1 }); }, 4); else { c.hits(function (x, y, k) { put(c, 'vial', x, y, gr, 1.0, { c: gr ? '#c8f04a' : '#9ac870', d: k * 0.06 }); }, 4); impact(c, c.cx, c.cy, '#9a7ac8', '#9ac870', 26, 'curse', gr); } } }
};
for (var k in V) V0[k] = V[k];
DS.WI2_IDS.forEach(function (id) {
  var w = DS.WI[id]; if (!w) return;
  ['', '_x'].forEach(function (sfx) {
    var sid = 'w_' + id + sfx, S = DS.SKILLS[sid]; if (!S) return;
    var Hh = V0[S.vfx] || V0[H.fallback(S)], gr = !!sfx;
    var F = { cast: function (c) { con(c); Hh.cast(c, gr); }, beat: function (c, i, l) { Hh.beat(c, i, l, gr); } };
    if (Hh.mark) F.mark = function (c, e) { Hh.mark(c, e, gr); };
    if (Hh.chain) F.chain = function (c, a, b, n) { Hh.chain(c, a, b, n, gr); };
    if (gr) F.tier = 5;
    X.reg(sid, F);
  });
});

var VP = DS.View && DS.View.prototype; if (!VP || !VP.frame) return;
function ctxOf(V, id) { var c = V.skLast && id ? V.skLast[id] : null; return c && (V.gclk || 0) - c.t0 < 8 ? c : null; }
function pos(V, id) { var w = V.vu && V.vu[id]; return w ? [w.x, w.y] : null; }
var HOLD = { link: ['lock', '#f0c84a', 0.18], hannibal: ['zaphold', '#8fd0ff', 0.3], zhangfei: ['awe', '#ffd870', 0.1], wednesday: ['grip', '#ece0d8', 0.4], yoda: [null, '#a8ffa8'] };      // 조각 · 빛깔 · 늦게 시작(초)
function wiEv(V, e) {
  var c, p;
  switch (e.t) {
    case 'wiHold':      // 묶인 적 위의 표시는 묶은 사람에 따라 다르다 (시계와 사슬 · 찌릿한 번개 · 느낌표 · 붙잡은 손)
      c = ctxOf(V, e.by); p = pos(V, e.id); if (!c || !p) break;

      if (c.rootArt && c.staff && V.vu[e.id] && c.staff.knots.some(function (k) {
        return k.id === e.id && k.until === V.vu[e.id].u._wHoldT;
      })) break;
      var hk = HOLD[c.id.replace(/^w_|_x$/g, '')], hd = Math.min(5, e.dur || 1.5);
      if (hk && hk[0]) put(c, hk[0], p[0], p[1], /_x$/.test(c.id), hd, { c: hk[1], d: hk[2] || 0 }); else c.fx('wi_bind', { x: p[0], y: p[1], dur: hd, c: hk ? hk[1] : '#d8e8ff' });
      break;
    case 'wiSt': break;
    case 'wiStEnd': c = ctxOf(V, e.by); p = pos(V, e.id); if (c && p) { c.fx('shock', { x: p[0], y: p[1], r: 20, c: '#7ad0ff', c2: WHITE, w: 2, dur: 0.4 }); c.burst(p[0], p[1] - 0.3, ['#7ad0ff', WHITE], 8, { spd: 40, life: 0.35 }); } break;
    case 'wiMark':
      c = ctxOf(V, e.id); if (!c) break;

      if (e.k === 'aloft' && c.flight && c.flight.aloft === e.ids) break;
      (e.ids || []).slice(0, 6).forEach(function (id) {
        var q = pos(V, id); if (!q) return;
        if (e.k === 'aloft') c.fx('wi_wing', { x: q[0], y: q[1], dur: Math.min(5, e.dur || 4), c: '#fff6c0' });
        else if (e.k === 'endure' || e.k === 'endured') c.ring(q[0], q[1], 10, GOLD, { w: 1, dur: 0.5 });
        else if (e.k === 'dodge') c.ghost(q[0] - c.ux + 0.4, q[1] - c.uy, '#e8303a', 0.3, 0.4);
        else if (e.k === 'deflect') c.fx('dome', { x: q[0], y: q[1], r: 18, c: '#7aff7a', a: 0.3, dur: Math.min(5, e.dur || 4) });
        else if (e.k === 'cover') c.line(c.ux, c.uy, q[0], q[1], '#e8d8a0', { dur: 0.5, w: 1 });
        else if (e.k === 'hoarse' || e.k === 'healcut' || e.k === 'busy' || e.k === 'sour') c.float(q[0], q[1] - 0.8, e.k === 'busy' ? '…' : '▼', '#9ab4d8', { life: 0.8 });
        else c.ring(q[0], q[1], 9, '#e8e2d0', { w: 1, dur: 0.4 });
      });
      break;
    case 'wiWall': c = ctxOf(V, e.id); if (c) c.fx('wi_boulder', { x: e.x, y: e.y, dur: Math.min(5.5, e.dur || 4), rope: 1, fx: (c.cx - e.x) * 16, fy: (c.cy - e.y) * 16 }); break;
    case 'wiRaise': c = ctxOf(V, e.id); if (c) { c.fx('zap', { x0: e.x, y0: e.y - 4, x1: e.x, y1: e.y, c: '#e8ffd0', w: 2, dur: 0.3 }); c.fx('column', { x: e.x, y: e.y, w: 8, h: 34, c: '#c8ff9a', a: 0.5, dur: 0.6 }); c.float(e.x, e.y - 0.9, '살아 있다!', '#c8ff9a', { life: 1.0 }); } break;
    case 'wiPop': c = ctxOf(V, e.by); if (c) c.burst(e.x, e.y - 0.2, ['#9ac870', '#5a8a4a'], 6, { spd: 30, life: 0.4 }); break;
    case 'wiCover': c = ctxOf(V, e.id); p = pos(V, e.tid); if (c && p) c.line(c.ux, c.uy, p[0], p[1], '#e8d8a0', { dur: 0.2, w: 1 }); break;
    case 'wiDeflect': c = ctxOf(V, e.id); p = pos(V, e.tid); if (c && p) c.line(c.ux, c.uy, p[0], p[1], '#7aff7a', { dur: 0.2, w: 1 }); break;
    case 'wiGold': c = ctxOf(V, e.id); if (c) c.float(c.ux, c.uy - 1, '+' + e.v + ' 골드', GOLD, { life: 1.2 }); break;
    case 'wiStab': break;
  }
}
var fr0 = VP.frame, EARLY = { wiRaise: 1, wiGold: 1 };


VP.frame = function (dt, evs) {
  var late = null, i, e, t, r;
  if (evs && evs.length) {
    for (i = 0; i < evs.length; i++) { e = evs[i]; t = e && e.t; if (!t || t.charCodeAt(0) !== 119 || t.charCodeAt(1) !== 105 || t.length < 3) continue; if (!EARLY[t]) (late || (late = [])).push(e); else if (this.skLast) { try { wiEv(this, e); } catch (x) { if (DS.DEBUG) throw x; } } }
  }
  r = fr0.apply(this, arguments);
  if (late && this.skLast) for (i = 0; i < late.length; i++) { try { wiEv(this, late[i]); } catch (x2) { if (DS.DEBUG) throw x2; } }
  return r;
};
})();







var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, H = DS.WI_FXH, V0 = DS.WI_VFX; if (!X || !X.reg || !H || !V0 || !DS.WI3_IDS) return;
var GOLD = '#ffd870', WHITE = '#ffffff', rect = H.rect, con = H.con, rise = H.rise, impact = H.impact, allyGlow = H.allyGlow, oneHit = H.oneHit;


var K = '#1b1626', W = '#fffff1', PI = Math.PI, T2 = PI * 2, sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, rnd = Math.round, hs = X.hs, ease = X.ease;
function u01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
function B(g, x, y, w, h, col) { rect(g, x - 1, y - 1, w + 2, h + 2, K); rect(g, x, y, w, h, col); }      // 테를 두른 네모 (밝은 땅에서도 읽힌다)
function spark(g, x, y, r, col) { rect(g, x - r, y, r * 2 + 1, 1, col); rect(g, x, y - r, 1, r * 2 + 1, col); rect(g, x - 1, y - 1, 3, 3, W); }
function ring(g, x, y, rx, ry, n, w, col, ph) { for (var i = 0; i < n; i++) { var a = i * T2 / n + (ph || 0); rect(g, x + cos(a) * rx - w / 2, y + sin(a) * ry - w / 2, w, w, col); } }
function dots(g, x0, y0, x1, y1, n, w, col) { for (var i = 0; i < n; i++) { var t = n > 1 ? i / (n - 1) : 0; rect(g, x0 + (x1 - x0) * t - w / 2, y0 + (y1 - y0) * t - w / 2, w, w, col); } }

function stamp(g, rows, c, x, y, z, flip) {
  var dx = flip ? -z : z, left = x - rows[0].length * dx / 2, top = y - rows.length * z / 2;
  for (var i = 0; i < rows.length; i++) { var row = rows[i]; for (var j = 0, k; j < row.length; j = k) { for (k = j + 1; k < row.length && row[k] === row[j]; k++) {} if (row[j] !== '.') rect(g, flip ? left + k * dx : left + j * dx, top + i * z, (k - j) * z, z, c[row.charCodeAt(j) - 48]); } }
}
function disc(g, x, y, r, col) { for (var i = -3; i < 3; i++) { var h = r / 3, m = (i + 0.5) * h, w = rnd(Math.sqrt(max(0, r * r - m * m))); if (w > 0) rect(g, x - w, y + rnd(i * h), w * 2, Math.ceil(h), col); } }

function bar(g, x, y, dx, dy, l, w, col) {
  l = rnd(l); if (l < 1) return;
  if (!dy) rect(g, dx < 0 ? x - l : x, y - w / 2, l, w, col); else if (!dx) rect(g, x - w / 2, dy < 0 ? y - l : y, w, l, col);
  else for (var i = 0, n = Math.ceil(l / 3); i <= n; i++) rect(g, x + dx * l * i / n - w / 2, y + dy * l * i / n - w / 2, w, w, col);
}

function piece(name, L, draw, o) {
  o = o || [0.08, 0.22, 0.5];
  X.kind('wi3_' + name, { L: L, draw: function (g, p, f, time, V, cx, cy) { g.globalAlpha = X.env(f, o[0], o[1]); draw(g, p, p.still ? o[2] : f, cx, cy, p.up ? 1.3 : 1); g.globalAlpha = 1; } });
}
function put(c, name, x, y, gr, dur, o) {
  o = o || {}; o.x = x; o.y = y; o.up = gr; o.still = c.calm; o.lean = c.lite; if (o.dx == null) { o.dx = c.dx; o.dy = c.dy; } o.bx = (c.ux - x) * 16; o.by = (c.uy - y) * 16; o.dur = dur || 0.9;
  return c.fx('wi3_' + name, o);
}
function lineLen(c) { return max(1, c.tiles.length) * 16; }
function to(c, o) { o = o || {}; o.tx = (c.cx - c.ux) * 16; o.ty = (c.cy - c.uy) * 16; o.x1 = c.cx; o.y1 = c.cy; return o; }      // 쓰는 이에서 겨눈 자리로 가는 조각
function far(c, o) { o = o || {}; o.len = lineLen(c); o.x1 = c.ux + c.dx * o.len / 16; o.y1 = c.uy + c.dy * o.len / 16; return o; }      // 줄을 따라가는 조각 (끝 칸이 화면에 있어도 그린다)

function sweep(c, A, B2, snd, gr, fn) {
  c.each(function (x, y, i) { var d = abs(x - c.ux) + abs(y - c.uy); c.at(min(0.4, d * 0.04), function () { c.burst(x, y - 0.2, [A, B2, WHITE], 3, { spd: 30, life: 0.3 }); if (fn) fn(x, y, i); }); }, 10);
  c.hits(function (x, y) { c.ring(x, y, 8, A, { w: 2, dur: 0.3 }); }, c.lite ? 2 : 4);
  c.light(c.cx, c.cy, 34, A, 0.7, 0.35).shake(gr ? 0.32 : 0.24).flash(A, 0.07).boom(snd || 'charge');
}

var FIST = ['.0000000.', '050505050', '055555550', '055555550', '000000550', '055550550', '.0222220.', '.0000000.'];
var HAND = ['.0.0.0.', '0505050', '0505050', '0555550', '0555550', '.05550.', '..000..'], SKIN = [K, K, '#b88860', K, W, '#f0c8a0'];

function allies(c, r, fn, mx) {
  var V = c.V, u = c.u, id, w, n = 0; if (!u) return;
  for (id in V.vu) { w = V.vu[id]; if (n >= (mx || 6)) break; if (w.dying >= 0 || !w.u || w.u.dead || w.u.side !== u.side) continue; if (abs(w.u.x - u.x) + abs(w.u.y - u.y) > r || !V.onScreen(w.x, w.y)) continue; fn(w.x, w.y, n++); }
}

function bless(c, r, A, B2, snd, gr) {
  allies(c, r, function (x, y, i) { c.at(i * 0.04, function () { c.fx('column', { x: x, y: y, w: 5, h: 34, c: A, a: 0.45, dur: 0.6 }); c.burst(x, y - 0.4, [A, B2, WHITE], 3, { up: 30, grav: -10, spd: 8, life: 0.6 }); }); }, c.lite ? 3 : 6);
  c.fx('shock', { x: c.ux, y: c.uy, r: (r * 16 + 14) * (gr ? 1.2 : 1), c: A, c2: B2, w: 2, dur: 0.6 });
  c.light(c.ux, c.uy, 36, A, 0.7, 0.5).wash(A, gr ? 0.08 : 0.06, 0.7).boom(snd || 'holy');
}


function blade(g, x, y, L, up, gd) {
  L = rnd(L); if (L > 0) { rect(g, x - 2, up ? y - L - 2 : y, 5, L + 2, K); rect(g, x - 1, up ? y - L : y, 3, L, '#dfe6f4'); rect(g, x, up ? y - L - 1 : y, 1, L + 1, W); }
  B(g, x - 4, y - 1, 9, 2, gd); B(g, x - 1, up ? y + 2 : y - 5, 2, 4, '#5a3a2a'); rect(g, x - 1, up ? y + 6 : y - 7, 3, 2, gd);
}

piece('excal', 1, function (g, p, f, x, y, s) {
  var sx = x + p.dx * 11, sy = y + 3 + p.dy * 9, q = ease(u01(f / 0.2)), held = f > 0.22, gold = p.up ? '#fff0a8' : '#e2c058', i;
  if (held) {
    var hy = y - 20 - 6 * s, n = p.lean ? 4 : 8, r = (11 + 4 * sin(f * 10)) * s;
    for (i = 0; i < n; i++) { var a = i * T2 / n + f * 2.4; rect(g, x + cos(a) * r - 1, hy - 9 * s + sin(a) * r * 0.8 - 1, 2, 2, i % 2 ? gold : W); rect(g, x + cos(a) * r * 1.6, hy - 9 * s + sin(a) * r * 1.3, 1, 1, gold); }
    blade(g, x, hy, 17 * s, true, gold);
  } else blade(g, sx, sy - 5 - q * 13, min(17 * s, 2 + q * 13), false, gold);
  B(g, sx - 7, sy, 14, 5, '#8a8478'); rect(g, sx - 6, sy - 4, 12, 1, K); rect(g, sx - 6, sy - 3, 1, 3, K); rect(g, sx + 5, sy - 3, 1, 3, K); rect(g, sx - 5, sy - 3, 10, 4, '#8a8478');
  rect(g, sx - 4, sy - 3, 5, 1, '#b8b2a4'); rect(g, sx + 2, sy + 2, 4, 2, '#5a554c'); rect(g, sx - 6, sy + 3, 3, 1, '#5a554c');
  if (held) rect(g, sx - 1, sy - 3, 2, 2, K); else rect(g, sx - 3, sy - 4, 1, 1, W);
}, [0.04, 0.25, 0.5]);

piece('lightcut', 1, function (g, p, f, x, y, s) {
  var q = ease(u01(f * 2.4)), l = p.len * q, w = max(1, rnd((f < 0.45 ? 6 : 6 * (1 - (f - 0.45) * 1.7)) * s)), gold = p.up ? '#fff0a8' : '#f6e6a0', tx = x + p.dx * l, ty = y - 5 + p.dy * l, i, z;
  bar(g, x, y - 5, p.dx, p.dy, l, w + 4, '#b8902c'); bar(g, x, y - 5, p.dx, p.dy, l, w + 2, gold); bar(g, x, y - 5, p.dx, p.dy, l, max(1, w - 2), W);
  for (i = 1; i <= 3; i++) { z = max(1, w + 3 - i * 3); rect(g, tx + p.dx * i * 3 - z / 2, ty + p.dy * i * 3 - z / 2, z, z, i > 2 ? W : gold); }
  for (i = 0; i < (p.lean ? 2 : 5); i++) { var u = hs(i, 4) * q, o = (i % 2 ? 1 : -1) * (6 + hs(i, 9) * 5) * s; if ((rnd(f * 14) + i) % 3) spark(g, x + p.dx * p.len * u - p.dy * o, y - 5 + p.dy * p.len * u + p.dx * o, 2, gold); }
  if (q >= 1 && f < 0.7) spark(g, tx + p.dx * 8, ty + p.dy * 8, rnd(5 * s), W);
}, [0.03, 0.3, 0.3]);

piece('gate', 1, function (g, p, f, x, y, s) {
  var gy = y - 28 - 6 * s, open = ease(u01((f - 0.12) / 0.3)), w = rnd(9 * s), h = rnd(15 * s), lw = max(2, rnd(w * (1 - open * 0.72))), red = p.up ? '#ff5a4a' : '#b8282e', i, t;
  if (f < 0.45) for (i = 0; i < 7; i++) { t = i / 6; if (t > u01(f * 5)) break; rect(g, x + p.bx * (1 - t) - 1, y - 6 + p.by * (1 - t) - sin(t * PI) * 22 - 1, 3, 3, i % 2 ? red : '#c8ccd6'); }
  B(g, x - w - 3, gy - 4, w * 2 + 6, 4, '#8a8478'); for (i = -1; i <= 1; i++) B(g, x + i * (w - 1) - 2, gy - 7, 4, 3, '#8a8478');
  B(g, x - w - 3, gy, 3, h, '#8a8478'); B(g, x + w, gy, 3, h, '#8a8478'); rect(g, x - w - 2, gy - 4, w * 2 + 4, 1, '#b8b2a4');
  rect(g, x - w, gy, w * 2, h, '#141018');
  B(g, x - w, gy, lw, h, f < 0.12 ? W : '#7a4a2c'); B(g, x + w - lw, gy, lw, h, f < 0.12 ? W : '#7a4a2c');
  if (lw > 4) for (i = 0; i < 3; i++) { rect(g, x - w + 1, gy + 2 + i * 5 * s, 2, 1, GOLD); rect(g, x + w - 3, gy + 2 + i * 5 * s, 2, 1, GOLD); }
  if (f > 0.06 && f < 0.5) for (i = -4; i <= 4; i++) rect(g, x + i * 3 * s - 1, gy + h / 2 - i * 2 * s - 1, 3, 3, abs(i) > 3 ? red : W);
  if (open >= 1 && f < 0.75) { spark(g, x, gy + h / 2, rnd(4 * s), W); rect(g, x - 2, gy + h - 3, 4, 3, red); }
}, [0.04, 0.25, 0.4]);

var HORSE = ['.........00..', '........0110.', '0......021110', '20000002110..', '.2111331110..', '.0111111110..', '..00....00...'];
piece('gallop', 1, function (g, p, f, x, y, s) {
  var q = u01(f / 0.62), l = p.len * q, z = s > 1 ? 3 : 2, fl = p.dx < 0, d = fl ? -1 : 1, hx = x + p.dx * l, hy = y - 9 + p.dy * l, fr = q < 1 ? rnd(f * 18) % 2 : 0, c = [K, p.up ? '#f4ecd8' : '#b07a3c', '#4a2a14', '#b8282e', W], i, ly = hy + 3.5 * z, ha = hx - d * 4 * z, fa = hx + d * 2 * z;
  for (i = 0; i < (p.lean ? 4 : 9); i++) { var t = i / 9; if (t > q) break; rect(g, x + p.dx * p.len * t - 1, y + 5 + p.dy * p.len * t + (i % 2) * 2, 2, 1, '#4a3a2a'); rect(g, x + p.dx * p.len * t + 2, y + 6 + p.dy * p.len * t - (i % 2) * 2, 2, 1, '#4a3a2a'); }
  if (q < 1) for (i = 1; i <= (p.lean ? 2 : 4); i++) { var b = 6 + i * 6 + (rnd(f * 20) + i) % 3; rect(g, hx - p.dx * b - 2, y + 3 - i * 2 + p.dy * (l - b), 5 - i, 4 - (i >> 1), i % 2 ? '#d8c8a0' : '#b8a884'); }
  if (fr) { B(g, ha - d * 4 - 1, ly, 2, z * 1.5, c[1]); B(g, ha - d * 1, ly, 2, z, c[1]); B(g, fa + d * 3, ly, 2, z * 1.5, c[1]); B(g, fa + d * 6, ly - 1, 2, z, c[1]); }
  else { B(g, ha + d * 1, ly, 2, z * 2.5, c[1]); B(g, ha + d * 4, ly, 2, z * 2, c[1]); B(g, fa - d * 2, ly, 2, z * 2.5, c[1]); B(g, fa + d * 1, ly, 2, z * 2, c[1]); }
  stamp(g, HORSE, c, hx, hy, z, fl);
  var ry = hy - 0.5 * z - 5; B(g, hx - d * z - 2, ry, 4, 5, '#3a5a8a'); B(g, hx - d * z - 2, ry - 4, 4, 3, '#e8c090'); rect(g, hx - d * z - 2, ry - 5, 4, 2, '#3a3a44'); rect(g, hx - d * z + d * 3, ry + 1, 2, 1, '#e8c090');
}, [0.04, 0.2, 0.4]);

piece('spikeaura', 1, function (g, p, f, x, y, s) {
  var n = p.lean ? 5 : 9, col = p.up ? '#fff6a0' : '#ffe45c', k = sin(u01(f * 1.3) * PI), i;
  for (i = 0; i < n; i++) { var a = i * T2 / n + 0.3, h = max(2, rnd((12 + 12 * hs(i, rnd(f * 12))) * s * k)), xx = x + cos(a) * 11 * s, yy = y + 5 + sin(a) * 5 * s; rect(g, xx - 2, yy - h, 4, h, '#a8780c'); rect(g, xx - 1, yy - h - 2, 2, h, col); rect(g, xx, yy - h - 4, 1, 3, W); }
}, [0.05, 0.3, 0.45]);

piece('chip', 1, function (g, p, f, x, y, s) {
  var q = u01(f * 1.45), l = p.len * q, gr = (0.8 + q * 0.6) * s, col = p.up ? '#fff6a0' : '#ffe45c', i, t;
  for (i = 0; i < (p.lean ? 6 : 12); i++) { t = i / 12; if (t > q) break; rect(g, x + p.dx * p.len * t - 1 + (i % 2) * p.dy * 2, y + 5 + p.dy * p.len * t + (i % 2) * p.dx, 3, 2, i % 3 ? K : '#a8780c'); }
  if (f < 0.75) for (i = -6; i <= 6; i++) {
    if (i === -3 || i === 2 || i === 5) continue;
    var e = i / 6, d = l - e * e * 12 * gr, w = e * 17 * gr, xx = x + p.dx * d - p.dy * w, yy = y - 6 + p.dy * d + p.dx * w, z = abs(i) > 4 ? 3 : 5;
    rect(g, xx - z / 2 - 1, yy - z / 2 - 1, z + 2, z + 2, K); rect(g, xx - z / 2, yy - z / 2, z, z, col); rect(g, xx - p.dx * 2 - 1, yy - p.dy * 2 - 1, 2, 2, W);
  }
  if (q >= 1 && f < 0.8) spark(g, x + p.dx * l, y - 6 + p.dy * l, rnd(6 * s), W);
}, [0.04, 0.3, 0.4]);

piece('peak', 1, function (g, p, f, x, y, s) {
  var py = y - 36 - 14 * s, k = u01((f - 0.16) / 0.6), i, w, yy, z = rnd(4 * s), t;
  for (i = 0; i < 6; i++) { w = rnd((4 + i * 5) * s); rect(g, x - w / 2 - 1, py + i * z - 1, w + 2, z + 2, K); }
  for (i = 0; i < 6; i++) { w = rnd((4 + i * 5) * s); yy = py + i * z; rect(g, x - w / 2, yy, w, z, i < 2 ? W : i < 4 ? '#8a96b0' : '#6a748c'); if (i >= 2) { rect(g, x - w / 2, yy, max(2, rnd(w * 0.25)), z, '#aab4c8'); if (k < 0.4) rect(g, x - 4 + (i % 2) * 5, yy, 4, z - 1, W); } }
  if (f < 0.16) { t = f / 0.16; dots(g, x + p.bx, y + p.by - 10, x + p.bx * (1 - t), y - 10 + p.by * (1 - t) + (py - y + 10) * t, 6, 2, '#ff8a3a'); rect(g, x + p.bx * (1 - t) - 1, y - 10 + p.by * (1 - t) + (py - y + 10) * t - 1, 3, 3, '#ffe45c'); }
  else if (f < 0.4) spark(g, x, py, rnd(6 * s), '#ff8a3a');
  if (k > 0 && k < 1) for (i = 0; i < (p.lean ? 4 : 8); i++) { var u = u01(k * 1.3 - (i >> 1) * 0.08), d = i % 2 ? 1 : -1; B(g, x + d * (2 + (i >> 1) * 2 + u * (7 + i)) * s - 2, py + 3 + (i >> 1) * 2 + u * 26 * s, 4, 3, i % 3 ? W : '#e0ecff'); }
}, [0.05, 0.25, 0.3]);

piece('avalanche', 1, function (g, p, f, x, y, s) {
  var n = p.lean ? 8 : 14, roll = 12 * ease(u01((f - 0.18) / 0.4)), set = u01((f - 0.55) / 0.45), i;
  for (i = 0; i < n; i++) {
    var u = (i + 0.5) / n, fall = 1 - ease(u01(f / 0.2 - hs(i, 7) * 0.35)), o = (hs(i, 5) - 0.5) * 8, l = p.len * u + roll, bx = x + p.dx * l - p.dy * o, by = y + 5 + p.dy * l + p.dx * o * 0.4 - fall * 36;
    var h = max(2, rnd((fall > 0.05 ? 6 + 5 * hs(i, 3) : 4 + 4 * hs(i, 3)) * s * (1 - set * 0.4) + (f < 0.55 ? 1.5 * sin(f * 30 + i) : 0))), w = rnd(10 + 4 * hs(i, 8));
    rect(g, bx - w / 2 - 1, by - h - 1, w + 2, h + 2, '#5a7aa8'); rect(g, bx - w / 2, by - h, w, h, i % 3 ? W : '#e0ecff'); rect(g, bx - w / 2 + 1, by - 2, w - 2, 2, '#c0d4f0');
  }
  if (f < 0.6) for (i = 0; i < (p.lean ? 3 : 7); i++) { var a = hs(i, rnd(f * 10)), b = hs(i, 2); rect(g, x + p.dx * p.len * b - p.dy * (a - 0.5) * 16, y - 4 - a * 22 + p.dy * p.len * b, 2, 2, W); }
}, [0.03, 0.4, 0.6]);

piece('bigeo', 1, function (g, p, f, x, y, s) {
  var L = p.len + 14, q = u01(f / 0.8), l = L * q - 8, fl = p.dx < 0 ? -1 : 1, hgt = 21 + 4 * s, gx = x + p.dx * l, gy = y - hgt + p.dy * l - sin(q * PI) * 4, wf = [0, 3, 5, 3][rnd(f * 18) % 4], n = min(7, rnd(p.len / 16)), i, A = g.globalAlpha;
  g.globalAlpha = A * 0.3; rect(g, gx - 8, y + 6 + p.dy * l, 16, 2, K); g.globalAlpha = A;
  for (i = 1; i <= n; i++) {
    if (p.lean && i % 2) continue;
    var sl = i * 16, f0 = 0.8 * (sl + 8) / L - 0.04, k = (f - f0) / 0.14; if (k < 0 || k > 1.8) continue;
    var sx = x + p.dx * sl, top = y - hgt + 4 + p.dy * sl, bot = y + 4 + p.dy * sl;
    if (k < 1) B(g, sx - 1, top + (bot - top) * k * k - 1, 3, 3, '#8a8478'); else { rect(g, sx - 4 - (k - 1) * 7, bot, 2, 2, '#c8b890'); rect(g, sx + 3 + (k - 1) * 7, bot, 2, 2, '#c8b890'); rect(g, sx - 1, bot - 2 - (k - 1) * 6, 2, 2, W); }
  }
  B(g, gx - 6, gy - 5 - wf, 14, 3 + (wf >> 1), '#c8bc98');      // 저쪽 날개
  B(g, gx - fl * 13 - 2, gy, 5, 2, '#e8dcc0'); B(g, gx - fl * 16 - 1, gy - 2, 2, 6, '#e8dcc0');      // 꼬리
  B(g, gx - 9, gy, 18, 5, '#a8784a'); rect(g, gx - 9, gy, 18, 1, '#c8986a'); rect(g, gx - 7, gy + 4, 14, 1, '#7a5434');
  B(g, gx + fl * 10 - 2, gy - 4, 4, 5, '#a8784a'); rect(g, gx + fl * 13 - (fl < 0 ? 2 : 0), gy - 2, 3, 2, K); rect(g, gx + fl * 13 - (fl < 0 ? 1 : 0), gy - 2, 2, 1, '#e2c058'); rect(g, gx + fl * 10, gy - 3, 1, 1, K);      // 새 머리와 부리
  B(g, gx - 2, gy - 5, 4, 5, '#3a5a7a'); B(g, gx - 2, gy - 8, 4, 3, '#e8c090');      // 탄 사람
  B(g, gx - 8, gy - 2 + wf, 16, 3 + (wf >> 1), p.up ? '#fff4d8' : '#e8dcc0'); rect(g, gx - 8, gy - 2 + wf, 16, 1, W); rect(g, gx - 3, gy - 1 + wf, 1, 2 + (wf >> 1), '#a89a78'); rect(g, gx + 3, gy - 1 + wf, 1, 2 + (wf >> 1), '#a89a78');      // 이쪽 날개와 살
  B(g, gx - 5, gy + 6, 3, 3, '#5a3a20'); B(g, gx + 3, gy + 6, 3, 3, '#5a3a20');
}, [0.05, 0.15, 0.45]);

piece('robe', 1, function (g, p, f, x, y, s) {
  var q = ease(u01(f * 2)), n = p.lean ? 8 : 16, i, j, pink = p.up ? '#ffd0e0' : '#f0b8c8';
  for (j = 0; j < 2; j++) for (i = 0; i < n; i++) {
    var t = i / n, a = f * 7 + j * PI + t * 5, r = (7 + t * 15) * s * q, xx = x + cos(a) * r, yy = y + 4 - t * 40 * s * q + sin(a) * r * 0.3, back = sin(a) < 0;
    rect(g, xx - 2, yy - 1, 4, 3, back ? (j ? '#7aa8c8' : '#c88a9a') : K); if (!back) rect(g, xx - 1, yy, 3, 2, j ? '#cfe8f4' : pink); if (!back && i % 4 === 0) rect(g, xx, yy, 1, 1, W);
  }
  ring(g, x, y - 34 * s, (4 + 9 * q) * s, (2 + 3 * q) * s, p.lean ? 6 : 10, 2, GOLD, f * 3); if (f > 0.3 && f < 0.8) spark(g, x, y - 34 * s, 3, W);
}, [0.08, 0.3, 0.5]);

piece('carpet', 1, function (g, p, f, x, y, s) {
  var q = u01(f / 0.85), l = p.len * q, cx = x + p.dx * l, cy = y - 16 - 3 * s + p.dy * l + sin(f * 20) * 1.5, w = rnd(f * 24) % 2, hw = rnd(10 * s), i, A = g.globalAlpha;
  g.globalAlpha = A * 0.3; rect(g, cx - hw + 2, y + 6 + p.dy * l, hw * 2 - 4, 2, K); g.globalAlpha = A;
  for (i = 1; i <= (p.lean ? 2 : 5); i++) { var b = i * 7; if (b > l + 4) break; if ((rnd(f * 16) + i) % 2) spark(g, cx - p.dx * b - p.dy * ((i % 2) * 6 - 3), cy + 2 - p.dy * b + i, 1, GOLD); else rect(g, cx - p.dx * b, cy + 3 - p.dy * b + i, 2, 2, '#8ab8f0'); }
  B(g, cx - hw, cy + w, hw * 2, 4, p.up ? '#8a3a9a' : '#6a2a6a'); rect(g, cx - hw, cy + w, hw * 2, 1, '#e2c058'); rect(g, cx - hw, cy + w + 3, hw * 2, 1, '#e2c058');
  for (i = -1; i <= 1; i++) { rect(g, cx + i * (hw - 4) - 1, cy + w + 1, 3, 2, '#c8302e'); rect(g, cx + i * (hw - 4), cy + w + 1, 1, 1, '#e2c058'); }
  rect(g, cx - hw - 2, cy + 1 - w, 2, 3, '#e2c058'); rect(g, cx + hw, cy + 1 - w, 2, 3, '#e2c058'); rect(g, cx - hw - 3, cy + 3 - w, 1, 2, K); rect(g, cx + hw + 2, cy + 3 - w, 1, 2, K);
}, [0.06, 0.18, 0.45]);

piece('lamp', 1, function (g, p, f, x, y, s) {
  var d = p.dx < 0 ? 1 : -1, lx = x + d * 12, ly = y + 2, q = ease(u01((f - 0.08) / 0.3)), gx = lx - d * 2, gy = ly - 12 - 16 * s * q - sin(f * 9) * 1.5, blue = p.up ? '#7ab0ff' : '#5a8ae0', i, A = g.globalAlpha;
  for (i = 0; i < (p.lean ? 3 : 6); i++) { var t = i / 6, w = rnd(2 + t * 5 * q); if (ly - 4 - t * 12 * q < gy + 6) break; rect(g, lx - d * 6 + sin(t * 5 + f * 8) * 2 - w / 2 + d * t * 4, ly - 4 - t * (10 + 14 * s) * q, w, 3, i % 2 ? '#8ab8f0' : '#cfe0ff'); }
  B(g, lx - 5, ly, 10, 4, '#e2c058'); rect(g, lx - 5, ly, 10, 1, '#fff0a8'); B(g, lx - 2, ly - 3, 4, 2, '#e2c058'); rect(g, lx - 1, ly - 5, 2, 2, K); rect(g, lx - 1, ly - 5, 1, 1, '#e2c058');
  B(g, lx - d * 8 - 1, ly - 1, 3, 2, '#e2c058'); B(g, lx - d * 10 - 1, ly - 3, 2, 2, '#e2c058'); B(g, lx + d * 7 - 1, ly - 1, 2, 4, '#c8a040'); B(g, lx - 3, ly + 5, 6, 1, '#c8a040');
  if (q > 0.15) {
    var z = q * s, bw = rnd(11 * z), bh = rnd(8 * z), hw = rnd(8 * z), hh = rnd(7 * z);
    g.globalAlpha = A * 0.7; rect(g, gx - rnd(3 * z), gy + bh / 2, rnd(6 * z), rnd(5 * z), blue); rect(g, gx - rnd(2 * z) - d, gy + bh / 2 + rnd(5 * z), rnd(3 * z), rnd(4 * z), '#8ab8f0'); g.globalAlpha = A;
    B(g, gx - bw / 2, gy - bh / 2, bw, bh, blue); rect(g, gx - bw / 2, gy - bh / 2, bw, 1, '#9ac0ff');
    B(g, gx - bw / 2 - 2, gy - 1, bw + 4, rnd(3 * z), '#3a6ac0'); rect(g, gx - bw / 2 - 2, gy - 1, 2, rnd(3 * z), '#e2c058'); rect(g, gx + bw / 2, gy - 1, 2, rnd(3 * z), '#e2c058');      // 팔짱과 금팔찌
    B(g, gx - hw / 2, gy - bh / 2 - hh, hw, hh, blue); rect(g, gx - hw / 2 + 1, gy - bh / 2 - hh + rnd(3 * z), 2, 2, W); rect(g, gx + hw / 2 - 3, gy - bh / 2 - hh + rnd(3 * z), 2, 2, W); rect(g, gx - 1, gy - bh / 2 - 2, 3, 1, K);
    B(g, gx - 1, gy - bh / 2 - hh - 4, 2, 4, '#1a1420'); rect(g, gx - 2, gy - bh / 2 - hh - 1, 4, 1, '#e2c058');
  }
}, [0.06, 0.2, 0.55]);

piece('wings', 1, function (g, p, f, x, y, s) {
  var fl = [0, 2, 4, 2][rnd(f * 14) % 4], red = p.up ? '#ff5a4a' : '#c8302e', q = ease(u01(f * 4)), i, j, k, o;
  for (o = 0; o < 2; o++) for (j = -1; j <= 1; j += 2) for (i = 0; i < 7; i++) {
    var t = i / 6, wx = x + j * (4 + i * 3.6 * q) * s, top = y - 8 - (sin(t * 1.9) * (7 + fl * 1.6) + t * 2) * s * q, h = max(2, rnd((4 + sin((t * 0.8 + 0.2) * PI) * 9) * s * q));
    for (k = 0; k < 3; k++) { var xx = wx + j * k * 1.5 - 2, yy = top + k * h / 3, hh = Math.ceil(h / 3); if (!o) rect(g, xx - 1, yy - 1, 6, hh + 2, K); else rect(g, xx, yy, 4, hh, k === 2 ? '#8a1a1a' : i % 2 ? red : '#e8504a'); }
    if (o) rect(g, wx - 2, top, 4, 2, '#ff9a8a');
  }
}, [0.05, 0.3, 0.4]);

piece('volley', 1, function (g, p, f, x, y, s) {
  var n = p.lean ? 3 : 6, red = p.up ? '#ff5a4a' : '#c8302e', hz = abs(p.dx) >= abs(p.dy), i;
  for (i = 0; i < n; i++) {
    var q = u01(f * 2 - i * 0.07), o = ((i % 3) - 1) * 5 * s + (p.beat % 2 ? 2 : -2), l, fx, fy;
    if (q <= 0) continue; l = p.len * (0.35 + 0.65 * ((i * 3 + p.beat * 2) % n + 1) / n) * ease(q); fx = x + p.dx * l - p.dy * o; fy = y - 7 + p.dy * l + p.dx * o;
    if (q < 1) { bar(g, fx - p.dx * 12, fy - p.dy * 12, p.dx, p.dy, 8, 1, '#e8a0a0'); }
    rect(g, fx - (hz ? 4 : 2), fy - (hz ? 2 : 4), hz ? 8 : 4, hz ? 4 : 8, K); rect(g, fx - (hz ? 3 : 1), fy - (hz ? 1 : 3), hz ? 6 : 2, hz ? 2 : 6, red); rect(g, fx + p.dx * 3 - 1, fy + p.dy * 3 - 1, 2, 2, W);
    if (q >= 1 && f < 0.85) rect(g, fx - p.dx * 4 - 1, fy - p.dy * 4 + 3, 3, 1, '#7a1a1a');
  }
}, [0.03, 0.3, 0.5]);


piece('smokesnake', 1, function (g, p, f, x, y, s) {
  var D = Math.sqrt(p.tx * p.tx + p.ty * p.ty) || 1, ux = p.tx / D, uy = p.ty / D, ext = ease(u01(f / 0.3)) * (1 - 0.7 * ease(u01((f - 0.55) / 0.4))), n = p.lean ? 6 : 11, i, z, hx, hy;
  for (i = 0; i < n; i++) {
    var t = (i + 1) / n * ext, w = sin(t * 9 - f * 16) * 4 * s * (1 - t * 0.5), px = x + p.tx * t - uy * w, py = y - 7 + p.ty * t + ux * w; z = rnd((7 - t * 3) * s);
    rect(g, px - z / 2 - 1, py - z / 2 - 1, z + 2, z + 2, '#6a6a78'); rect(g, px - z / 2, py - z / 2, z, z, i % 2 ? '#f4f4f0' : '#d0d4dc');
  }
  hx = x + p.tx * ext; hy = y - 7 + p.ty * ext; z = rnd(4 * s);
  B(g, hx - z, hy - z, z * 2, z * 2 - 1, p.up ? '#ffffff' : '#f4f4f0'); rect(g, hx + ux * 2 - 2 - uy * 2, hy + uy * 2 - 2 + ux * 2, 2, 2, K); rect(g, hx + ux * 2 - 2 + uy * 2, hy + uy * 2 - 2 - ux * 2, 2, 2, K);
  if (rnd(f * 14) % 2) rect(g, hx + ux * (z + 2) - 1, hy + uy * (z + 2), 3, 1, '#c8302e');
}, [0.04, 0.2, 0.3]);

piece('jitte', 1, function (g, p, f, x, y, s) {
  var q = ease(u01(f / 0.16)), ty = y - 12 - (1 - q) * 34, L = rnd(22 * s), k = u01((f - 0.16) / 0.45), i;
  B(g, x - 1, ty - L, 2, L, '#9aa4b8'); rect(g, x - 1, ty - L, 1, L, '#dfe6f4'); B(g, x - 2, ty - 4, 4, 4, '#4a5468');
  B(g, x + 3, ty - L + 2, 2, 7, '#9aa4b8'); B(g, x + 1, ty - L + 7, 3, 2, '#9aa4b8');      // 곁가지
  B(g, x - 1, ty - L - 7, 2, 7, '#3a2a2a'); rect(g, x - 1, ty - L - 5, 2, 1, '#e8e2d6'); rect(g, x - 1, ty - L - 2, 2, 1, '#e8e2d6');
  if (k > 0 && k < 1) { for (i = 0; i < (p.lean ? 5 : 8); i++) { var a = i * T2 / 8, r = (5 + 16 * k) * s, z = rnd(5 - k * 3); rect(g, x + cos(a) * r - z / 2, y + 3 + sin(a) * r * 0.5 - z / 2 - k * 4, z, z, i % 2 ? '#f4f4f0' : '#c8ccd6'); } if (k < 0.5) spark(g, x, y - 10, rnd(5 * s), W); }
}, [0.03, 0.3, 0.3]);

var ICEW = [8, 14, 20, 22, 22, 20, 16, 10];
piece('iceblock', 1, function (g, p, f, x, y, s) {
  var q = f * f, top = y + 6 - 26 * s - (1 - q) * 96, z = rnd(3.2 * s), i, w, A = g.globalAlpha;
  g.globalAlpha = A * (0.12 + 0.3 * f); disc(g, x, y + 5, (8 + 12 * f) * s, K); g.globalAlpha = A;
  for (i = 0; i < 8; i++) { w = rnd(ICEW[i] * s); rect(g, x - w / 2 - 1, top + i * z - 1, w + 2, z + 2, '#1b3a5e'); }
  for (i = 0; i < 8; i++) { w = rnd(ICEW[i] * s); rect(g, x - w / 2, top + i * z, w, z, i < 2 ? '#d6f4ff' : p.up ? '#b8e8ff' : '#8fd0ff'); rect(g, x - w / 2, top + i * z, max(2, rnd(w * 0.22)), z, W); rect(g, x + w / 2 - max(2, rnd(w * 0.28)), top + i * z, max(2, rnd(w * 0.28)), z, '#4a8ac8'); }
  rect(g, x - 2, top + z * 2, 1, z * 3, W); rect(g, x + 3, top + z * 3, 1, z * 3, '#d6f4ff');
  for (i = 0; i < (p.lean ? 2 : 5); i++) rect(g, x + (hs(i, 3) - 0.5) * 20 * s, top - 6 - hs(i, rnd(f * 12)) * 22, 2, 3, W);
}, [0.08, 0.02, 0.6]);

piece('icefield', 1, function (g, p, f, x, y, s) {
  var q = ease(u01(f / 0.08)), n = p.lean ? 6 : 11, i, k;
  ring(g, x, y + 5, 36 * s * q, 18 * s * q, p.lean ? 10 : 18, 2, W, 0.2);
  for (i = 0; i < n; i++) {
    var a = i * T2 / n + 0.4, r = (i % 2 ? 26 : 13) * s, bx = x + cos(a) * r, by = y + 6 + sin(a) * r * 0.5, h = rnd((9 + 9 * hs(i, 5)) * s * q), lean = cos(a) * h * 0.3;
    if (h < 3) continue;
    rect(g, bx - 4, by - rnd(h * 0.45) - 1, 8, rnd(h * 0.45) + 2, '#1b3a5e'); rect(g, bx - 3 + lean * 0.5, by - rnd(h * 0.8) - 1, 6, rnd(h * 0.4) + 1, '#1b3a5e'); rect(g, bx - 2 + lean, by - h - 1, 4, rnd(h * 0.3) + 1, '#1b3a5e');
    rect(g, bx - 3, by - rnd(h * 0.45), 6, rnd(h * 0.45), p.up ? '#b8e8ff' : '#8fd0ff'); rect(g, bx - 2 + lean * 0.5, by - rnd(h * 0.8), 4, rnd(h * 0.4), '#bfe8ff'); rect(g, bx - 1 + lean, by - h, 2, rnd(h * 0.3), W); rect(g, bx - 3, by - rnd(h * 0.45), 2, rnd(h * 0.45), W);
  }
  for (i = 0; i < 4; i++) { k = (rnd(f * 10) + i) % 4; if (k < 2) spark(g, x + (hs(i, 8) - 0.5) * 56 * s, y - 2 - hs(i, 2) * 18, 2, W); }
  if (f < 0.25) for (i = 0; i < (p.lean ? 3 : 6); i++) { var b = i * T2 / 6 + 1, d = (10 + f * 110) * s; B(g, x + cos(b) * d - 1, y - 6 + sin(b) * d * 0.5 - sin(f * 4 * PI) * 10, 3, 3, '#d6f4ff'); }
}, [0.02, 0.3, 0.3]);

piece('cola', 1, function (g, p, f, x, y, s) {
  var d = p.dx < 0 ? 1 : -1, bx = x - d * 4, by = y - 22 - 4 * s, n = p.lean ? 4 : 9, i, tilt = u01(f / 0.15);
  B(g, bx - d * 3 - 3, by - 13, 7, 12, '#6a3018'); rect(g, bx - d * 3 - 3, by - 9, 7, 4, '#c8302e'); rect(g, bx - d * 3 - 3, by - 8, 7, 1, W); rect(g, bx - d * 3 - 3, by - 13, 2, 12, '#a85a30');
  B(g, bx - 2 + d * rnd(tilt), by - 1, 4, 4, '#6a3018'); B(g, bx - 2 + d * rnd(tilt * 2), by + 3, 4, 2, '#c8ccd6');
  if (f > 0.12 && f < 0.7) { rect(g, bx + d * 3, by + 6 + (rnd(f * 20) % 3), 2, 3, '#7a4a2c'); rect(g, bx + d * 3, by + 11, 2, 1, '#7a4a2c'); }
  for (i = 0; i < n; i++) { var u = (f * 1.4 + hs(i, 4)) % 1, px = x + (hs(i, 7) - 0.5) * 26 * s + sin(u * 9 + i) * 2, py = y + 4 - u * 32 * s, z = hs(i, 2) > 0.5 ? 3 : 2; rect(g, px - 1, py - 1, z + 2, z + 2, '#2f6fa8'); rect(g, px, py, z, z, p.up ? '#d6fbff' : '#8fd8ff'); rect(g, px, py, 1, 1, W); }
  if (f > 0.5) for (i = 0; i < 3; i++) spark(g, x + (i - 1) * 10 * s, y - 14 - (i % 2) * 8 - (f - 0.5) * 16, 2, '#5ac8f0');
}, [0.05, 0.25, 0.4]);

piece('chainfist', 1, function (g, p, f, x, y, s) {
  var d = ease(u01(f / 0.14)) * (1 - u01((f - 0.55) / 0.4)), fx = x + p.tx * d, fy = y - 6 + p.ty * d, D = Math.sqrt(p.tx * p.tx + p.ty * p.ty) * d, n = max(1, rnd(D / 4)), z = s > 1 ? 3 : 2, c = [K, K, '#5a6478', K, W, p.up ? '#d6e4ff' : '#aab4c8'], i;
  for (i = 0; i < n; i++) { var t = i / n, px = x + (fx - x) * t, py = y - 6 + (fy - y + 6) * t; if (i % 2) B(g, px - 2, py - 1, 4, 2, '#7a8498'); else B(g, px - 1, py - 2, 2, 4, '#9aa4b8'); }
  stamp(g, FIST, c, fx, fy, z, p.tx < 0);
  if (f > 0.12 && f < 0.5) { for (i = 0; i < 8; i++) { var a = i * T2 / 8 + 0.3, r = (8 + (f - 0.12) * 50) * s; rect(g, x + p.tx + cos(a) * r - 1, y - 6 + p.ty + sin(a) * r * 0.8 - 1, 3, 3, i % 2 ? '#ffe45c' : W); } spark(g, x + p.tx, y - 6 + p.ty, rnd(6 * s), W); }
}, [0.03, 0.2, 0.3]);

piece('wave', 1, function (g, p, f, x, y, s) {
  var q = u01(f / 0.7), l = p.len * q, k = sin(u01(f / 0.85) * PI), fl = p.dx < 0 ? -1 : 1, i, j, m = p.lean ? 2 : 3;
  for (i = 0; i < (p.lean ? 5 : 10); i++) { var t = i / 10; if (t > q) break; var o = ((i * 7) % 5 - 2) * 4; rect(g, x + p.dx * p.len * t - p.dy * o - 3, y + 5 + p.dy * p.len * t + p.dx * o * 0.5, 6, 1, i % 2 ? '#bfe8ff' : '#4aa8d8'); if (i % 3 === 0) rect(g, x + p.dx * p.len * t - p.dy * o, y + 3 + p.dy * p.len * t + p.dx * o * 0.5, 2, 1, W); }
  var hz = abs(p.dx) >= abs(p.dy), HH = [13, 15, 12, 9, 6, 3], nj = hz ? 5 : 2; if (hz) m = 0;
  for (j = nj; j >= 0; j--) for (i = -m; i <= m; i++) {
    var b = l - j * (hz ? 5 : 6), h = max(2, rnd(((hz ? HH[j] : 15 - j * 4 - abs(i) * 2) + 2 * sin(f * 22 + i + j)) * s * k)), px = x + p.dx * b - p.dy * i * 6, py = y + 6 + p.dy * b;
    if (b < 0) continue;
    rect(g, px - 4, py - h - 1, 8, h + 1, '#1e4a7a'); rect(g, px - 3, py - h, 6, h, j > (hz ? 2 : 0) ? '#2f7ab8' : p.up ? '#6ac8f0' : '#4aa8d8'); if (j < (hz ? 3 : 1)) rect(g, px - 3, py - h - 2, 6, 3, W); if (!j) { rect(g, px + p.dx * 4 - 2, py - h + 1 - (hz ? 0 : 2), 4, 3, W); rect(g, px + p.dx * 6 - 1, py - h + 4, 2, 2, '#d6fbff'); }
  }
  var bx = x + p.dx * (l - (hz ? 5 : 0)), by = y + 5 + p.dy * l - rnd(16 * s * k) - 2 + rnd(sin(f * 16) * 1.5);      // 물마루 위의 고깃배
  B(g, bx - 6, by - 3, 12, 3, '#7a5434'); rect(g, bx - 5, by, 10, 1, K); B(g, bx, by - 11, 1, 8, '#3a2a1a'); B(g, bx + fl, by - 10, fl > 0 ? 5 : -5, 6, '#f0e0b0'); if (fl < 0) B(g, bx - 5, by - 10, 5, 6, '#f0e0b0');
}, [0.04, 0.2, 0.45]);

piece('apron', 1, function (g, p, f, x, y, s) {
  var t = f * p.dur, t0 = p.t0, tip = u01((t - t0 + 0.14) / 0.12), ay = y - 36 - 8 * s, ax = x + sin(f * 16) * 2 * (1 - tip), w = rnd(13 * s), i, j;
  dots(g, ax - w + 1, ay - 12, ax - w + 1, ay, 4, 1, '#e8e2d0'); dots(g, ax + w - 1, ay - 12, ax + w - 1, ay + tip * 5, 4, 1, '#e8e2d0');
  B(g, ax - w, ay, w * 2, 3, W); B(g, ax - w + 2, ay + 3, w * 2 - 4, 3, '#f2eee4'); B(g, ax - w + 5 + rnd(tip * 4), ay + 6, w * 2 - 10, 2 + rnd(tip * 3), '#e0d8c8'); rect(g, ax - w, ay, w * 2, 1, '#2f4f8a');
  if (t < t0 + 0.5) for (i = 0; i < 5; i++) B(g, ax - w + 3 + i * (w * 2 - 9) / 4, ay - 3 - (i % 2), 4, 3, i % 2 ? '#8a8478' : '#a8a294');
  for (j = 0; j < 3; j++) {
    var k = (t - (t0 - 0.15 + j * 0.25)) / 0.16; if (k <= 0 || k > 1.6) continue;
    for (i = 0; i < (p.lean ? 3 : 6); i++) {
      var tx = x + (hs(i, j + 1) - 0.5) * 54 * s, ty = y + 4 + (hs(i, j + 5) - 0.5) * 24 * s;
      if (k < 1) B(g, ax + (tx - ax) * k - 1, ay + 7 + (ty - ay - 7) * k * k - 1, 3, 3, i % 2 ? '#8a8478' : '#a8a294');
      else { rect(g, tx - 2, ty - 2, 4, 3, K); rect(g, tx - 1, ty - 1, 2, 1, '#a8a294'); rect(g, tx - 3 - (k - 1) * 7, ty - (k - 1) * 5, 2, 2, '#c8b890'); rect(g, tx + 2 + (k - 1) * 7, ty - (k - 1) * 5, 2, 2, '#c8b890'); }
    }
  }
}, [0.06, 0.15, 0.6]);

piece('aircrack', 1, function (g, p, f, x, y, s) {
  var cx = x + p.dx * 12, cy = y - 9 + p.dy * 8, q = u01(f / 0.16), fall = u01((f - 0.6) / 0.4), n = p.lean ? 5 : 8, i, j, o, m = p.lean ? 6 : 10;
  for (i = 0; i < m; i++) { var b = i * T2 / m + 0.2, hh = max(0, rnd((9 + 5 * hs(i, 6)) * s * sin(u01((f - 0.12) / 0.6) * PI))), wx = x + cos(b) * 31 * s, wy = y + 6 + sin(b) * 15 * s; if (hh > 1) { rect(g, wx - 3, wy - hh - 1, 6, hh + 1, '#1e4a7a'); rect(g, wx - 2, wy - hh, 4, hh, i % 2 ? '#4aa8d8' : '#2f7ab8'); rect(g, wx - 2, wy - hh - 2, 4, 2, W); } }
  for (o = 0; o < 2; o++) for (i = 0; i < n; i++) {
    var a = i * T2 / n + hs(i, 3) * 0.5, px = cx, py = cy + fall * 6 * hs(i, 4), L = (14 + hs(i, 7) * 12) * s / 3;
    for (j = 0; j < 3; j++) { if (j / 3 >= q) break; a += (hs(i * 5 + j, 2) - 0.5) * 1.3; var nx = px + cos(a) * L, ny = py + sin(a) * L * 0.9 + fall * 3 * j; dots(g, px, py, nx, ny, 4, o ? (j > 1 ? 1 : 2) : (j > 1 ? 3 : 4), o ? (p.up && j < 1 ? '#fff6a0' : W) : K); px = nx; py = ny; }
  }
  if (f < 0.3) spark(g, cx, cy, rnd(7 * s), W); else if (f < 0.6) rect(g, cx - 1, cy - 1, 3, 3, W);
}, [0.02, 0.3, 0.35]);

piece('spear', 1, function (g, p, f, x, y, s) {
  var q = ease(u01(f * 2.6)), l = p.len * q + 6, tail = max(-10, l - 56 * s), tx = x + p.dx * l, ty = y - 6 + p.dy * l, pur = p.up ? '#c89aff' : '#8a5ad8', Z = [5, 5, 3, 1], i, z;
  if (f < 0.5) for (i = -1; i <= 1; i += 2) bar(g, x - p.dy * i * 6, y - 6 + p.dx * i * 5, p.dx, p.dy, l * 0.8, 1, pur);
  bar(g, x + p.dx * tail, y - 6 + p.dy * tail, p.dx, p.dy, l - tail, 4, K); bar(g, x + p.dx * tail, y - 6 + p.dy * tail, p.dx, p.dy, l - tail, 2, '#6a5448');
  for (i = 0; i < (p.lean ? 4 : 9); i++) { var u = hs(i, 6), h = rnd((4 + 6 * hs(i, rnd(f * 14))) * s), ps = tail + (l - tail) * u; rect(g, x + p.dx * ps - 2, y - 8 + p.dy * ps - h, 4, h, '#2a1a3a'); rect(g, x + p.dx * ps - 1, y - 8 + p.dy * ps - h + 1, 2, max(1, h - 2), pur); }
  for (i = 0; i < 4; i++) { z = Z[i]; rect(g, tx + p.dx * i * 3 - z / 2 - 1, ty + p.dy * i * 3 - z / 2 - 1, z + 2, z + 2, K); }
  for (i = 0; i < 4; i++) { z = Z[i]; rect(g, tx + p.dx * i * 3 - z / 2, ty + p.dy * i * 3 - z / 2, z, z, i > 1 ? W : '#dfe6f4'); }
  B(g, tx - p.dx * 5 - 1, ty - p.dy * 5 + 2, 2, 4, '#c8302e');
  if (q >= 1 && f < 0.6) spark(g, tx + p.dx * 10, ty + p.dy * 10, rnd(5 * s), pur);
}, [0.03, 0.3, 0.4]);

piece('pin', 1, function (g, p, f, x, y, s) {
  var q = ease(u01(f / 0.06)), pur = p.up ? '#c89aff' : '#8a5ad8', i, j;
  ring(g, x, y + 5, 9 * s, 4.5 * s, p.lean ? 6 : 10, 2, rnd(f * 9) % 2 ? pur : '#3a2a5a', f * 5);
  for (i = -1; i <= 1; i += 2) { for (j = 0; j < 5; j++) rect(g, x + i * (2 + j * 2) - 1, y + 5 - j * 3 * q - 2, 3, 3, K); for (j = 0; j < 5; j++) rect(g, x + i * (2 + j * 2), y + 5 - j * 3 * q - 1, 1, 2, j > 3 ? W : pur); }
}, [0.02, 0.2, 0.5]);

piece('titanbolt', 1, function (g, p, f, x, y, s) {
  var n = 7, col = p.up ? '#fff6a0' : '#ffe45c', sd = 4 + rnd(f * 9) % 2, i, o, px, py, nx, ny, big = f < 0.22;
  if (f < 0.55) for (o = 0; o < 2; o++) { px = x + 8; py = y - 100; for (i = 1; i <= n; i++) { nx = x + (i === n ? 0 : (i % 2 ? -8 : 8) * s * (0.4 + hs(i, sd))); ny = y - 100 + 96 * i / n; dots(g, px, py, nx, ny, 5, o ? (big ? 3 : 2) : (big ? 7 : 5), o ? (i % 3 ? col : W) : (f < 0.1 ? W : '#a8780c')); px = nx; py = ny; } }
  for (i = 0; i < (p.lean ? 4 : 8); i++) { var u = (f * 1.3 + hs(i, 9)) % 1, a = i * T2 / 8, z = max(1, rnd(5 - u * 3)); rect(g, x + cos(a) * (7 + u * 12) * s - z / 2, y + 3 - u * 28 * s + sin(a) * 3, z, z, i % 2 ? W : '#e8e2d6'); }
  if (f < 0.3) ring(g, x, y + 5, 18 * s * f / 0.3, 9 * s * f / 0.3, 10, 2, col, 0);
}, [0.02, 0.35, 0.18]);

piece('twinblade', 1, function (g, p, f, x, y, s) {
  var dir = p.dx < 0 ? -1 : 1, a0 = (-0.6 + ease(u01(f / 0.7)) * T2 * 1.25) * dir, R = 30 * s, i, j, k;
  for (k = 0; k < 2; k++) {
    var a = a0 + k * PI, ca = cos(a), sa = sin(a) * 0.6;
    if (f < 0.75) for (j = 1; j <= (p.lean ? 4 : 9); j++) { var b = a - j * 0.17 * dir; rect(g, x + cos(b) * R - 1, y - 4 + sin(b) * R * 0.6 - 1, j < 4 ? 3 : 2, j < 4 ? 3 : 2, j < 4 ? W : '#c8ccd6'); }
    for (i = 2; i <= 9; i++) rect(g, x + ca * R * i / 9 - 2, y - 4 + sa * R * i / 9 - 2, 5, 5, K);
    for (i = 2; i <= 9; i++) rect(g, x + ca * R * i / 9 - 1, y - 4 + sa * R * i / 9 - 1, 3, 3, i > 7 ? W : p.up ? '#f4f8ff' : '#c8ccd6');
    B(g, x + ca * R * 0.14 - 2, y - 4 + sa * R * 0.14 - 2, 4, 4, '#5a5a68');
  }
  for (i = 0; i < (p.lean ? 3 : 6); i++) { var u = (f * 1.2 + hs(i, 5)) % 1, z = max(1, rnd(5 - u * 3)); rect(g, x + (hs(i, 8) - 0.5) * 36 * s - z / 2, y + 2 - u * 26 * s, z, z, i % 2 ? W : '#e8e2d6'); }
}, [0.03, 0.25, 0.35]);

piece('rampart', 1, function (g, p, f, x, y, s) {
  var q = ease(u01(f / 0.16)), w = rnd(34 * s), h = rnd(11 * s * q), by = y + 10, wx = x + p.dx * 3, i, j;
  if (h < 3) return;
  B(g, wx - w / 2, by - h, w, h, '#8a8478'); for (i = 0; i < 4; i++) B(g, wx - w / 2 + rnd(i * (w - 6) / 3), by - h - 4, 6, 4, '#8a8478');
  rect(g, wx - w / 2, by - h, w, 1, '#b8b2a4'); for (j = 1; j * 4 < h; j++) { rect(g, wx - w / 2, by - h + j * 4, w, 1, '#5a554c'); for (i = 0; i < 4; i++) rect(g, wx - w / 2 + 4 + i * 9 + (j % 2) * 4, by - h + j * 4 - 3, 1, 3, '#5a554c'); }
  B(g, wx - w / 2 - 2, by - h - 14, 1, 14, '#5a3a20'); B(g, wx - w / 2 - 1, by - h - 14, 6, 4, p.up ? '#ff5a4a' : '#c8302e');
}, [0.04, 0.25, 0.5]);

piece('longarrow', 1, function (g, p, f, x, y, s) {
  var D = Math.sqrt(p.tx * p.tx + p.ty * p.ty) || 1, ux = p.tx / D, uy = p.ty / D, q = u01(f / 0.25), l = D * q, hx = x + ux * l, hy = y - 8 + uy * l + (q >= 1 ? rnd(sin(f * 60) * (1 - f)) : 0), len = 15 * s, i, k;
  if (q < 1) { dots(g, x + ux * l * 0.3, y - 8 + uy * l * 0.3, hx - ux * len, hy - uy * len, 6, 1, W); }
  dots(g, hx - ux * len, hy - uy * len, hx, hy, 7, 4, K); dots(g, hx - ux * len, hy - uy * len, hx, hy, 7, 2, '#e8dcc0');
  for (i = 0; i < 2; i++) { rect(g, hx - ux * (len - i * 3) - uy * 3 - 1, hy - uy * (len - i * 3) + ux * 3 - 1, 3, 3, K); rect(g, hx - ux * (len - i * 3) + uy * 3 - 1, hy - uy * (len - i * 3) - ux * 3 - 1, 3, 3, K); rect(g, hx - ux * (len - i * 3) - uy * 3, hy - uy * (len - i * 3) + ux * 3, 1, 1, W); rect(g, hx - ux * (len - i * 3) + uy * 3, hy - uy * (len - i * 3) - ux * 3, 1, 1, W); }
  B(g, hx + ux * 2 - 1, hy + uy * 2 - 1, 3, 3, '#c8ccd6');
  if (q >= 1) { k = u01((f - 0.25) / 0.35); ring(g, x + p.tx, y - 8 + p.ty, (14 - 9 * k) * s, (14 - 9 * k) * s, p.lean ? 6 : 10, 2, p.up ? '#ff5a4a' : '#c8302e', f * 7); if (f < 0.55) spark(g, x + p.tx, y - 8 + p.ty, rnd(5 * s), W); }
}, [0.02, 0.3, 0.6]);


piece('elfbow', 1, function (g, p, f, x, y, s) {
  var d = p.dx < 0 ? -1 : 1, bx = x + d * 9, by = y - 8, pull = f < 0.12 ? f / 0.12 : max(0, 1 - (f - 0.12) / 0.04), R = 13 * s, grn = p.up ? '#b8f08a' : '#8ad07a', i, o;
  for (o = 0; o < 2; o++) for (i = -6; i <= 6; i++) { var e = i / 6, ax = bx + d * (1 - e * e) * 6 * s, ay = by + e * R; if (!o) rect(g, ax - 2, ay - 2, 4, 4, K); else rect(g, ax - 1, ay - 1, 2, 2, abs(i) > 4 ? '#e2c058' : abs(i) < 2 ? '#e8dcc0' : '#7a5434'); }
  dots(g, bx, by - R, bx - d * pull * 8, by, 6, 1, W); dots(g, bx - d * pull * 8, by, bx, by + R, 6, 1, W);
  if (f < 0.13) { bar(g, bx - d * pull * 8, by, d, 0, 17, 3, K); bar(g, bx - d * pull * 8, by, d, 0, 17, 1, '#e8dcc0'); }
  for (i = 0; i < (p.lean ? 3 : 7); i++) { var a = i * T2 / 7 + f * 6, r = (10 + 9 * f) * s; rect(g, x + cos(a) * r - 2, y - 8 + sin(a) * r * 0.6 - 1, 4, 3, '#2a5a2a'); rect(g, x + cos(a) * r - 1, y - 8 + sin(a) * r * 0.6, 2, 1, i % 2 ? grn : '#d6f4a0'); }
}, [0.04, 0.3, 0.1]);

piece('arrows', 1, function (g, p, f, x, y, s) {
  var P = p.pts || [], grn = p.up ? '#b8f08a' : '#8ad07a', i, j;
  for (i = 0; i < P.length; i++) {
    var q = u01((f - i * 0.05) / 0.4); if (q <= 0) continue;
    var tx = P[i][0], ty = P[i][1], D = Math.sqrt(tx * tx + ty * ty) || 1, ux = tx / D, uy = ty / D, arc = sin(q * PI) * (p.beat % 2 ? 8 : -8), hx = x + tx * q - uy * arc, hy = y - 8 + ty * q + ux * arc, len = 10 * s;
    if (q < 1) for (j = 1; j <= 3; j++) rect(g, hx - ux * (len + j * 5), hy - uy * (len + j * 5) + (j % 2), 2, 2, j % 2 ? grn : W);
    dots(g, hx - ux * len, hy - uy * len, hx, hy, 5, 3, K); dots(g, hx - ux * len, hy - uy * len, hx, hy, 5, 1, '#e8dcc0');
    B(g, hx - ux * len - 1, hy - uy * len - 1, 3, 3, grn); B(g, hx - 1, hy - 1, 2, 2, W);
    if (q >= 1 && f < 0.85) spark(g, x + tx, y - 8 + ty, 3, grn);
  }
}, [0.02, 0.25, 0.3]);

piece('flare', 1, function (g, p, f, x, y, s) {
  var t = f * p.dur, up = u01(t / 0.2), top = -46 * s, fx = x + p.tx * up, fy = y - 8 + p.ty * up + top * sin(up * PI / 2) + u01((t - 0.2) / 1.1) * 10, grn = p.up ? '#b8ff9a' : '#5ad06a', n = p.lean ? 6 : 12, i;
  for (i = 0; i < n; i++) {
    var u = (i + 1) / n; if (u > up) break;
    var age = t - u * 0.2, z = rnd(3 + min(4, age * 5)), px = x + p.tx * u + age * 5 + sin(u * 12 + age * 3) * 2, py = y - 8 + p.ty * u + top * sin(u * PI / 2) - age * 3;
    rect(g, px - z / 2 - 1, py - z / 2 - 1, z + 2, z + 2, '#2a5a3a'); rect(g, px - z / 2, py - z / 2, z, z, i % 2 ? grn : '#a8f0b0');
  }
  if (up >= 1) { spark(g, fx, fy, rnd((6 + 2 * sin(t * 20)) * s), grn); B(g, fx - 2, fy - 2, 4, 4, W); for (i = 0; i < 4; i++) rect(g, fx + (hs(i, rnd(t * 8)) - 0.5) * 14, fy + 4 + hs(i, 3) * 10, 1, 2, grn); }
  else B(g, fx - 1, fy - 1, 3, 3, '#ffe45c');
}, [0.02, 0.25, 0.4]);

piece('ambush', 1, function (g, p, f, x, y, s) {
  var q = u01(f / 0.5), R = 30 * s, i;
  for (i = 0; i < 3; i++) {
    var a = -PI / 2 + i * T2 / 3 + 0.5, ca = cos(a), sa = sin(a) * 0.7, k = u01(q * 1.3 - i * 0.12), px = x + ca * R * (1 - 2 * k), py = y - 6 + sa * R * (1 - 2 * k);
    if (k <= 0) continue;
    dots(g, x + ca * R, y - 6 + sa * R, px, py, rnd(k * 10) + 2, 4, K); dots(g, x + ca * R, y - 6 + sa * R, px, py, rnd(k * 10) + 2, 2, W);
    if (k < 1) { dots(g, px - sa * 8, py + ca * 6, px + sa * 8, py - ca * 6, 5, 1, '#dfe6f4'); B(g, px - 3, py - 5, 6, 8, p.up ? '#6a9a72' : '#4a6b52'); B(g, px - 2, py - 7, 4, 2, p.up ? '#6a9a72' : '#4a6b52'); rect(g, px - 1, py - 4, 2, 2, '#e8c090'); }
  }
  if (q > 0.45 && f < 0.75) spark(g, x, y - 6, rnd(6 * s), W);
}, [0.02, 0.3, 0.3]);

piece('ripple', 0, function (g, p, f, x, y, s) {
  var n = p.lean ? 8 : 14, blue = p.up ? '#bfe8ff' : '#6ab8e8', i;
  for (i = 0; i < 3; i++) { var k = (f * 1.6 + i / 3) % 1, r = (6 + 26 * k) * s; ring(g, x, y + 5, r, r * 0.5, n, 2, k > 0.7 ? '#2f6fa8' : blue, i); }
  for (i = 0; i < (p.lean ? 3 : 6); i++) { var u = (f * 1.3 + hs(i, 4)) % 1, a = i * T2 / 6; rect(g, x + cos(a) * 13 * s - 1, y + 3 + sin(a) * 6 * s - sin(u * PI) * 12 * s, 2, 3, W); }
}, [0.1, 0.3, 0.5]);

piece('kick', 1, function (g, p, f, x, y, s) {
  var b = p.beat % 4, a0 = [-2.5, -0.6, 2.6, 0.5][b], sw = (b % 2 ? 1 : -1) * 2.4, q = ease(u01(f / 0.4)), R = 13 * s, n = p.lean ? 5 : 9, i, o, a, hx, hy;
  for (o = 0; o < 2; o++) for (i = 0; i <= n; i++) { var t = i / n * q, z = i > n - 3 ? 4 : 2; a = a0 + sw * t; if (!o) rect(g, x + cos(a) * R - z / 2 - 1, y - 7 + sin(a) * R * 0.8 - z / 2 - 1, z + 2, z + 2, K); else rect(g, x + cos(a) * R - z / 2, y - 7 + sin(a) * R * 0.8 - z / 2, z, z, i === n ? W : p.up ? '#fff0a0' : '#f0c830'); }
  a = a0 + sw * q; hx = x + cos(a) * R * 0.8; hy = y - 7 + sin(a) * R * 0.64;
  B(g, hx - 3, hy - 2, 6, 4, '#1a1a22'); rect(g, hx - 3, hy + 1, 6, 1, W);
  if (q >= 1 && f < 0.75) spark(g, x, y - 7, 4, W);
}, [0.02, 0.3, 0.4]);

piece('inch', 1, function (g, p, f, x, y, s) {
  var z = s > 1 ? 3 : 2, k = u01(f / 0.07), fx = x - p.dx * (13 - 5 * k), fy = y - 7 - p.dy * (13 - 5 * k), a0 = Math.atan2(p.dy, p.dx), i, j;
  for (j = 0; j < 3; j++) { var u = u01((f - 0.07 - j * 0.1) / 0.5); if (u <= 0 || u >= 1) continue; var r = (6 + 32 * u) * s; for (i = -4; i <= 4; i++) { var a = a0 + i * 0.2; rect(g, x + cos(a) * r - 2, y - 7 + sin(a) * r * 0.8 - 2, 4, 4, '#2f6fa8'); rect(g, x + cos(a) * r - 1, y - 7 + sin(a) * r * 0.8 - 1, 2, 2, j % 2 ? '#bfe8ff' : W); } }
  stamp(g, FIST, SKIN, fx, fy, z, p.dx < 0);
  if (f > 0.05 && f < 0.3) spark(g, x - p.dx * 3, y - 7 - p.dy * 3, rnd(6 * s), '#f0c830');
}, [0.02, 0.3, 0.3]);

piece('cowl', 1, function (g, p, f, x, y, s) {
  var sd = rnd(f * 14), n = p.lean ? 3 : 6, grn = p.up ? '#c8ffe0' : '#5aff9a', i, j, o;
  for (o = 0; o < 2; o++) for (i = 0; i < n; i++) {
    var a = hs(i, sd) * T2, px = x + cos(a) * 9 * s, py = y - 5 + sin(a) * 11 * s;
    for (j = 0; j < 3; j++) { var nx = px + (hs(i * 3 + j, sd + 1) - 0.5) * 12 * s, ny = py + (hs(i * 3 + j, sd + 2) - 0.5) * 10 * s; dots(g, px, py, nx, ny, 3, o ? 1 : 3, o ? (j ? grn : W) : '#0a4a2a'); px = nx; py = ny; }
  }
  ring(g, x, y + 5, 12 * s, 6 * s, p.lean ? 6 : 10, 2, grn, f * 8);
}, [0.05, 0.3, 0.3]);

piece('smash', 1, function (g, p, f, x, y, s) {
  var z = s > 1 ? 3 : 2, k = ease(u01(f / 0.1)), fx = x + p.tx * (0.3 + 0.6 * k), fy = y - 9 + p.ty * (0.3 + 0.6 * k), a0 = Math.atan2(p.dy, p.dx), grn = p.up ? '#c8ffe0' : '#5aff9a', i, j;
  for (j = 0; j < 3; j++) { var u = u01((f - 0.06 - j * 0.08) / 0.55); if (u <= 0 || u >= 1) continue; var r = (14 + 70 * u) * s, w = 0.32 + u * 0.25; for (i = -5; i <= 5; i++) { var a = a0 + i * w / 5, zz = abs(i) > 3 ? 2 : 3; rect(g, x + p.tx + cos(a) * r - 2, y - 7 + p.ty + sin(a) * r * 0.8 - 2, zz + 2, zz + 2, '#2a5a4a'); rect(g, x + p.tx + cos(a) * r - 1, y - 7 + p.ty + sin(a) * r * 0.8 - 1, zz, zz, j === 1 ? grn : W); } }
  for (i = 0; i < (p.lean ? 3 : 6); i++) { var v = u01((f - 0.08) / 0.6), b = a0 + (hs(i, 3) - 0.5) * 0.9, d = (10 + 60 * v * (0.5 + hs(i, 5))) * s; if (v > 0 && v < 1) B(g, x + p.tx + cos(b) * d - 1, y - 4 + p.ty + sin(b) * d * 0.8 - sin(v * PI) * 10 - 1, 3, 3, '#8a7a5a'); }
  if (f < 0.45) stamp(g, FIST, SKIN, fx, fy, z, p.dx < 0);
  if (f > 0.08 && f < 0.35) spark(g, x + p.tx, y - 7 + p.ty, rnd(8 * s), W);
}, [0.02, 0.25, 0.25]);

piece('pray', 1, function (g, p, f, x, y, s) {
  var k = ease(u01(f / 0.16)), gap = rnd(10 * (1 - k)), py = y - 24 - 4 * s, gold = p.up ? '#fff0a8' : '#f0d070', c = [K, K, K, K, W, gold], i;
  if (k >= 1) for (i = 0; i < (p.lean ? 6 : 12); i++) { var a = i * T2 / 12, r = (11 + 9 * u01((f - 0.16) / 0.5)) * s; rect(g, x + cos(a) * r - 2, py + sin(a) * r - 2, 4, 4, '#a87a10'); rect(g, x + cos(a) * r - 1, py + sin(a) * r - 1, 2, 2, i % 2 ? gold : W); }
  stamp(g, HAND, c, x - 7 - gap, py, 2); stamp(g, HAND, c, x + 7 + gap, py, 2, true);
  if (k >= 1 && f < 0.5) spark(g, x, py - 2, rnd(6 * s), W);
}, [0.04, 0.3, 0.4]);

piece('palm', 1, function (g, p, f, x, y, s) {
  var z = s > 1 ? 4 : 3, k = u01(f / 0.2), py = y - 12 - (1 - k * k) * 40, gold = p.up ? '#fff0a8' : '#f0d070', u = u01((f - 0.2) / 0.5), i, A = g.globalAlpha;
  g.globalAlpha = A * (0.15 + 0.25 * k); disc(g, x, y + 5, (6 + 8 * k) * s, K); g.globalAlpha = A;
  if (u > 0 && u < 1) { ring(g, x, y + 5, (8 + 22 * u) * s, (4 + 11 * u) * s, p.lean ? 8 : 14, 2, gold, 0); for (i = 0; i < 4; i++) rect(g, x + (i - 1.5) * 9 * s, y + 2 - u * 10, 2, 3, '#e8dcc0'); }
  stamp(g, HAND, [K, K, K, K, W, gold], x, py, z, p.beat % 2 > 0);
  if (f > 0.18 && f < 0.4) { rect(g, x - 15 * s, y - 6, 5, 2, W); rect(g, x + 10 * s, y - 6, 5, 2, W); }
}, [0.02, 0.3, 0.3]);

piece('bigfist', 1, function (g, p, f, x, y, s) {
  var z = s > 1 ? 4 : 3, k = ease(u01(f / 0.16)), d = 34 * (1 - k) + 4, fx = x - p.dx * d, fy = y - 17 - p.dy * d - (1 - k) * 8, gold = p.up ? '#fff0a8' : '#f0d070', i;
  if (f < 0.45) for (i = 0; i < 4; i++) bar(g, fx - p.dx * (16 + i * 3) - p.dy * (i - 1.5) * 7, fy - p.dy * (16 + i * 3) + p.dx * (i - 1.5) * 6, -p.dx, -p.dy, 14 + i * 4, 2, i % 2 ? gold : W);
  stamp(g, FIST, [K, K, '#b89030', K, W, gold], fx, fy, z, p.dx < 0);
  if (k >= 1 && f < 0.5) { for (i = 0; i < 8; i++) { var a = i * T2 / 8 + 0.3, r = (12 + (f - 0.16) * 60) * s; rect(g, x + p.dx * 4 + cos(a) * r - 1, y - 8 + p.dy * 4 + sin(a) * r * 0.8 - 1, 3, 3, i % 2 ? gold : W); } spark(g, x + p.dx * 4, y - 8 + p.dy * 4, rnd(8 * s), W); }
}, [0.02, 0.25, 0.3]);

piece('flurry', 1, function (g, p, f, x, y, s) {
  var z = p.fin ? 3 : 2, hot = p.up ? '#e0342c' : '#4aa8ff', dark = p.up ? '#1a1420' : '#1e3a8a', n = p.fin ? 1 : 2, i, j;
  for (j = 0; j < n; j++) {
    var k = ease(u01((f - j * 0.25) / 0.3)); if (k <= 0) continue;
    var o = p.fin ? 0 : ((p.beat + j) % 2 ? 5 : -5) * s, back = 14 * (1 - k) + 5, fx = x - p.dx * back - p.dy * o, fy = y - 7 - p.dy * back + p.dx * o;
    for (i = 0; i < (p.lean ? 3 : 6); i++) { var h = rnd((4 + 5 * hs(i, rnd(f * 14) + j)) * s * (p.fin ? 1.5 : 1)); rect(g, fx - p.dx * (3 + i * 3) - 2, fy - p.dy * (3 + i * 3) + 2 - h, 4, h + 1, dark); rect(g, fx - p.dx * (3 + i * 3) - 1, fy - p.dy * (3 + i * 3) + 2 - h, 2, max(1, h - 1), hot); }
    stamp(g, FIST, SKIN, fx, fy, z, p.dx < 0);
    if (k >= 1 && f < 0.75) spark(g, x - p.dx * 2 - p.dy * o, y - 7 - p.dy * 2 + p.dx * o, rnd((p.fin ? 7 : 4) * s), p.fin ? hot : W);
  }
  if (p.fin && f > 0.2 && f < 0.65) for (i = 0; i < 6; i++) { var a = i * T2 / 6 + 0.4, r = (8 + (f - 0.2) * 40) * s; dots(g, x + cos(a) * r * 0.5, y - 7 + sin(a) * r * 0.4, x + cos(a) * r, y - 7 + sin(a) * r * 0.8, 3, 4, dark); dots(g, x + cos(a) * r * 0.5, y - 7 + sin(a) * r * 0.4, x + cos(a) * r, y - 7 + sin(a) * r * 0.8, 3, 2, hot); }
}, [0.02, 0.3, 0.45]);

piece('latecore', 1, function (g, p, f, x, y, s) {
  var pulse = rnd(f * p.dur * 5) % 2, hot = p.up ? '#e0342c' : '#4aa8ff', dark = p.up ? '#1a1420' : '#1e3a8a', r = (5 + 12 * (1 - f)) * s, i;
  ring(g, x, y - 6, r, r, p.lean ? 6 : 10, 2, pulse ? hot : dark, f * 6);
  B(g, x - 2, y - 8, 4, 4, pulse ? W : hot);
  for (i = 0; i < 3; i++) { var h = rnd(3 + 3 * hs(i, rnd(f * p.dur * 8))); rect(g, x - 3 + i * 3, y - 9 - h, 2, h, i % 2 ? hot : '#bfe8ff'); }
}, [0.03, 0.05, 0.5]);

piece('lateburst', 1, function (g, p, f, x, y, s) {
  var q = ease(f), n = p.lean ? 5 : 8, hot = p.up ? '#e0342c' : '#4aa8ff', dark = p.up ? '#1a1420' : '#1e3a8a', i;
  for (i = 0; i < n; i++) { var a = i * T2 / n + 0.2, r0 = 4 + 10 * q, r1 = (8 + 22 * q) * s; dots(g, x + cos(a) * r0, y - 6 + sin(a) * r0 * 0.8, x + cos(a) * r1, y - 6 + sin(a) * r1 * 0.8, 3, i % 2 ? 4 : 3, dark); dots(g, x + cos(a) * r0, y - 6 + sin(a) * r0 * 0.8, x + cos(a) * r1, y - 6 + sin(a) * r1 * 0.8, 3, 2, i % 2 ? hot : W); }
  if (f < 0.5) { disc(g, x, y - 6, (5 + 6 * q) * s, dark); disc(g, x, y - 6, (3 + 5 * q) * s, W); }
}, [0.02, 0.4, 0.3]);

var C4 = ['#e8504a', '#5a8ae0', '#f0d070', '#7ad08a'];
piece('yaktang', 1, function (g, p, f, x, y, s) {
  var d = p.dx < 0 ? 1 : -1, px = x + d * 13, py = y + 1, n = p.lean ? 5 : 9, q = u01(f / 0.6), i, j;
  for (j = 0; j < 4; j++) for (i = 1; i < n; i++) { var t = i / n; if (t > q) break; var wx = px - d * 3 + (j - 1.5) * 10 * s * t * t + sin(t * 8 + f * 10 + j) * 2 - d * t * 10, wy = py - 8 - t * 34 * s; rect(g, wx - 1, wy - 1, 4, 4, '#2a2228'); rect(g, wx, wy, 2, 2, t > q - 0.15 ? W : C4[j]); }
  for (i = -1; i <= 1; i++) { var h = 2 + rnd(3 * hs(i + 2, rnd(f * 16))); rect(g, px + i * 3 - 1, py + 7 - h, 2, h, i ? '#ff8a3a' : '#ffe45c'); }
  B(g, px - 5, py - 4, 10, 8, '#5a3a2a'); rect(g, px - 5, py - 4, 10, 2, '#8a5a3a'); B(g, px - 3, py - 7, 6, 2, '#5a3a2a'); rect(g, px - 1, py - 9, 2, 2, K);
  B(g, px - d * 7 - 1, py - 3, 3, 2, '#5a3a2a'); B(g, px + d * 6 - 1, py - 2, 5, 2, '#7a5434');
}, [0.06, 0.25, 0.6]);

var PETW = [6, 7, 5, 3];
piece('lotus', 1, function (g, p, f, x, y, s) {
  var open = ease(u01((f - 0.08) / 0.3)), by = y + 7, pink = p.up ? '#ffc8dc' : '#f8a8c0', i, j, o, pass;
  for (i = 0; i < 2; i++) { var k = (f * 1.5 + i * 0.5) % 1; ring(g, x, y + 6, (10 + 24 * k) * s, (5 + 12 * k) * s, p.lean ? 8 : 14, 2, k > 0.6 ? '#2f6fa8' : '#6ab8e8', i); }
  for (o = 0; o < 2; o++) for (i = 0; i < 8; i++) {
    var a = i * T2 / 8 + T2 / 16; if ((sin(a) < 0) !== !o) continue;
    var r = (3 + 14 * open) * s, lift = (12 - 6 * open) * s, bx = x + cos(a) * r * 0.4, b2 = by + sin(a) * r * 0.2, tx = x + cos(a) * r, ty = by + sin(a) * r * 0.45 - lift;
    for (pass = 0; pass < 2; pass++) for (j = 0; j < 4; j++) { var t = j / 3, w = PETW[j], qx = bx + (tx - bx) * t, qy = b2 + (ty - b2) * t; if (!pass) rect(g, qx - w / 2 - 1, qy - 3, w + 2, 5, '#8a3a5a'); else rect(g, qx - w / 2, qy - 2, w, 3, j > 2 ? W : j > 1 ? '#ffd8e4' : pink); }
  }
  B(g, x - 3, by - 6, 6, 4, '#f0d070'); rect(g, x - 2, by - 6, 1, 1, '#a87a10'); rect(g, x + 1, by - 5, 1, 1, '#a87a10');
  for (i = 0; i < (p.lean ? 3 : 6); i++) { var u = (f + hs(i, 5)) % 1; rect(g, x + (hs(i, 9) - 0.5) * 30 * s, y - u * 34 * s, 2, 2, i % 2 ? W : '#ffd8e4'); }
}, [0.06, 0.3, 0.6]);

piece('wrench', 1, function (g, p, f, x, y, s) {
  var st = rnd(f * 9) % 4, a = -PI / 2 + [-0.8, -0.2, 0.5, -0.2][st], ca = cos(a), sa = sin(a), px = x - 5 * s, py = y - 20 - 2 * s, L = 19 * s, gx = x + 13 * s, gy = y - 22, i, o, steel = p.up ? '#f4f8ff' : '#c8ccd6';
  for (o = 0; o < 2; o++) {
    for (i = 2; i <= 8; i++) rect(g, px + ca * L * i / 8 - (o ? 1 : 2), py + sa * L * i / 8 - (o ? 1 : 2), o ? 3 : 5, o ? 3 : 5, o ? (i > 6 ? W : steel) : K);
    for (i = -1; i <= 1; i += 2) rect(g, px + ca * 3 - sa * i * 4 - (o ? 1 : 2), py + sa * 3 + ca * i * 4 - (o ? 1 : 2), o ? 3 : 5, o ? 3 : 5, o ? steel : K);
    rect(g, px + ca * L - (o ? 2 : 3), py + sa * L - (o ? 2 : 3), o ? 5 : 7, o ? 5 : 7, o ? steel : K);
  }
  rect(g, px + ca * L - 1, py + sa * L - 1, 2, 2, K);
  B(g, px - 2, py - 2, 4, 4, '#8a96b0'); rect(g, px - 1, py - 1, 1, 1, W);      // 볼트
  for (i = 0; i < 8; i++) { var b = i * T2 / 8 + st * 0.26; rect(g, gx + cos(b) * 7 * s - 2, gy + sin(b) * 7 * s - 2, 4, 4, K); }
  disc(g, gx, gy, 6 * s, K); for (i = 0; i < 8; i++) { b = i * T2 / 8 + st * 0.26; rect(g, gx + cos(b) * 7 * s - 1, gy + sin(b) * 7 * s - 1, 2, 2, '#e2c058'); } disc(g, gx, gy, 5 * s, '#e2c058'); rect(g, gx - 1, gy - 1, 3, 3, K);
  if ((f * 9) % 1 < 0.35) spark(g, px + 2, py - 2, 3, '#ffe45c');
  for (i = 0; i < (p.lean ? 2 : 4); i++) { var u = (f * 1.2 + hs(i, 6)) % 1; B(g, x + (hs(i, 3) - 0.5) * 34 * s - 1, y - 6 - u * 24 * s, 3, 3, i % 2 ? steel : '#8a96b0'); }
}, [0.06, 0.25, 0.5]);


piece('rumble', 1, function (g, p, f, x, y, s) {
  var toss = u01(f / 0.18), by = y - 14 - sin(toss * PI) * 14, grow = ease(u01((f - 0.2) / 0.25)), pink = p.up ? '#ffc8dc' : '#f8a8c0', i, j;
  if (grow > 0) for (j = -1; j <= 1; j += 2) {      // 뿔: 줄기 하나에 가지 셋
    var hx = x + j * 5, hy = y - 13, L = rnd(15 * s * grow);
    for (i = 0; i <= L; i += 2) rect(g, hx + j * i * 0.5 - 2, hy - i - 2, 4, 4, K);
    for (i = 0; i < 3; i++) { var t = (i + 1) / 3.4, bx = hx + j * L * t * 0.5, b2 = hy - L * t; if (L * t > 3) { rect(g, bx + j * 2 - 2, b2 - 4, 4, 4, K); rect(g, bx + j * 5 - 2, b2 - 7, 4, 4, K); rect(g, bx + j * 2 - 1, b2 - 3, 2, 2, '#c8986a'); rect(g, bx + j * 5 - 1, b2 - 6, 2, 2, '#e8d0a8'); } }
    for (i = 0; i <= L; i += 2) rect(g, hx + j * i * 0.5 - 1, hy - i - 1, 2, 2, i > L - 3 ? '#e8d0a8' : '#a8784a');
  }
  if (f < 0.2) { B(g, x - 2, by - 2, 5, 5, '#ffe45c'); rect(g, x - 1, by - 1, 2, 2, W); }
  else if (f < 0.4) { B(g, x - 5, by - 2, 3, 4, '#ffe45c'); B(g, x + 3, by - 1, 3, 4, '#ffe45c'); spark(g, x, by, rnd(5 * s), '#ffe45c'); }
  for (i = 0; i < (p.lean ? 4 : 9); i++) { var u = (f * 0.9 + hs(i, 3)) % 1, px = x + (hs(i, 7) - 0.5) * 56 * s + sin(u * 7 + i) * 4, py = y - 34 * s + u * 42 * s; rect(g, px - 1, py - 1, 4, 4, '#a84a6a'); rect(g, px, py, 2, 2, i % 3 ? pink : W); }
}, [0.05, 0.3, 0.5]);

function bujeokAt(i, s) { return [(hs(i, 11) - 0.5) * 60 * s, (hs(i, 23) - 0.5) * 30 * s]; }
piece('bujeok', 1, function (g, p, f, x, y, s) {
  var n = p.lean ? 4 : 8, hot = f > 0.72 && rnd(f * 40) % 2, i;
  for (i = 0; i < n; i++) {
    var q = u01((f - i * 0.035) / 0.2), o = bujeokAt(i, s), px = x + o[0] + (1 - q) * (i % 2 ? 6 : -6), py = y + 2 + o[1] - (1 - q * q) * 60, w = q < 1 && rnd(f * 30 + i) % 2 ? 2 : 4;
    if (q <= 0) continue;
    B(g, px - w / 2, py - 9, w, 9, hot ? '#fff0a8' : p.up ? '#fff0a8' : '#f0d070'); rect(g, px - w / 2 + (w > 2 ? 1 : 0), py - 8, w > 2 ? 2 : 1, 1, '#c8302e'); rect(g, px - w / 2, py - 6, w, 1, '#c8302e'); rect(g, px - w / 2 + (w > 2 ? 1 : 0), py - 4, w > 2 ? 2 : 1, 2, hot ? '#ff5a4a' : '#c8302e');
    if (q >= 1 && f < i * 0.035 + 0.3) rect(g, px - 4, py, 8, 1, W);
  }
}, [0.02, 0.06, 0.5]);

piece('bujeokpop', 1, function (g, p, f, x, y, s) {
  var n = p.lean ? 4 : 8, q = ease(f), i, j;
  for (i = 0; i < n; i++) {
    var o = bujeokAt(i, s), px = x + o[0], py = y - 3 + o[1];
    if (f < 0.25) { B(g, px - 3, py - 6, 6, 9, W); spark(g, px, py - 2, rnd(5 * s), '#ffe45c'); }
    else for (j = 0; j < 4; j++) { var a = j * T2 / 4 + i, r = 4 + 16 * q; rect(g, px + cos(a) * r - 1, py + sin(a) * r * 0.7 - 6 * sin(q * PI) - 1, 3, 3, K); rect(g, px + cos(a) * r, py + sin(a) * r * 0.7 - 6 * sin(q * PI), 2, 2, j % 2 ? '#f0d070' : '#c8302e'); }
    if (f < 0.6 && i % 2 === 0) { var zx = px, zy = py - 4; for (j = 0; j < 4; j++) { var nx = px + ((j + rnd(f * 12)) % 2 ? 4 : -4), ny = py - 4 - (j + 1) * 9 * s; dots(g, zx, zy, nx, ny, 3, 3, '#a8780c'); dots(g, zx, zy, nx, ny, 3, 1, j % 2 ? '#fff6a0' : W); zx = nx; zy = ny; } }
  }
}, [0.01, 0.35, 0.2]);

piece('radium', 1, function (g, p, f, x, y, s) {
  var q = ease(u01(f / 0.15)), R = 24 * s * q, grn = p.up ? '#d6ffe0' : '#8affaa', n = p.lean ? 8 : 14, cy = y - 6, i, j;
  for (i = 0; i < (p.lean ? 4 : 8); i++) { var a = i * T2 / 8 + 0.2, k = (f * 2.2 + i * 0.13) % 1, r0 = (8 + 26 * k) * s; rect(g, x + cos(a) * r0 - 1, cy + sin(a) * r0 * 0.8 - 1, 3, 3, k > 0.6 ? '#2a5a3a' : grn); }
  for (j = 0; j < 3; j++) {
    var th = j * PI / 3, ct = cos(th), st = sin(th), e = f * 9 + j * 2.1;
    for (i = 0; i < n; i++) { var t = i * T2 / n, ex = cos(t) * R, ey = sin(t) * R * 0.38; rect(g, x + ex * ct - ey * st - 2, cy + ex * st + ey * ct - 2, 4, 4, '#1b3a2a'); rect(g, x + ex * ct - ey * st - 1, cy + ex * st + ey * ct - 1, 2, 2, grn); }
    var px = cos(e) * R, py = sin(e) * R * 0.38; B(g, x + px * ct - py * st - 1, cy + px * st + py * ct - 1, 3, 3, W);
  }
  disc(g, x, cy, 6 * s, '#1b3a2a'); disc(g, x, cy, 5 * s, rnd(f * 12) % 2 ? grn : '#5ad07a'); rect(g, x - 2, cy - 2, 3, 3, W);
}, [0.03, 0.35, 0.4]);

piece('staff', 1, function (g, p, f, x, y, s) {
  var up = f < 0.05, k = u01((f - 0.05) / 0.05), d = p.dx < 0 ? -1 : 1, sx = x + d * 9, base = y + 7 - (up ? 12 : 12 * (1 - k)), L = rnd(30 * s), wall = ease(u01((f - 0.1) / 0.2)), fade = 1 - u01((f - 0.7) / 0.3), i, A = g.globalAlpha;
  if (wall > 0) for (i = -3; i <= 3; i++) {      // 빛의 벽: 앞쪽 반원에 선 기둥 일곱
    var a = Math.atan2(p.dy, p.dx) + i * 0.42, wx = x + cos(a) * 23 * s, wy = y + 6 + sin(a) * 12 * s, h = rnd((26 - abs(i) * 3) * s * wall);
    g.globalAlpha = A * 0.75 * fade; rect(g, wx - 3, wy - h, 7, h, p.up ? '#fff6c0' : '#e8f4ff'); g.globalAlpha = A * fade; rect(g, wx - 1, wy - h - 2, 3, h + 2, W); rect(g, wx - 4, wy - 1, 9, 2, '#8a8a92');
  }
  g.globalAlpha = A;
  B(g, sx - 1, base - L, 2, L, '#7a5434'); rect(g, sx - 1, base - L, 1, L, '#a8784a');
  B(g, sx - 3, base - L - 3, 2, 4, '#7a5434'); B(g, sx + 2, base - L - 3, 2, 4, '#7a5434'); B(g, sx - 1, base - L - 5, 3, 4, W);      // 머리의 흰 돌
  if (!up && f < 0.6) { spark(g, sx, base - L - 3, rnd((4 + 5 * (1 - f)) * s), W); if (f < 0.3) { rect(g, sx - 8, base, 5, 2, W); rect(g, sx + 4, base, 5, 2, W); rect(g, sx - 1, base - 4, 3, 3, W); } }
  else if (up) spark(g, sx, base - L - 3, 3, W);
}, [0.03, 0.3, 0.35]);

piece('ninetails', 1, function (g, p, f, x, y, s) {
  var grow = ease(u01(f / 0.25)), n = p.lean ? 6 : 9, k, i, o;
  for (o = 0; o < 2; o++) for (k = 0; k < 9; k++) {
    var th = -PI / 2 + (k - 4) * 0.36 + sin(f * 9 + k * 1.3) * 0.07, L = (33 + (k % 2) * 6 - abs(k - 4) * 1.2) * s * grow, curl = (k - 4) * 0.02 + sin(f * 7 + k) * 0.03, px = x, py = y - 2;
    for (i = 1; i <= n; i++) {
      var t = i / n, a = th + curl * i, z = rnd(1 + sin(Math.pow(t, 1.5) * PI * 0.85) * 4);
      px += cos(a) * L / n; py += sin(a) * L / n * 0.85;
      if (i < 4) continue;
      if (!o) rect(g, px - z / 2 - 1, py - z / 2 - 1, z + 2, z + 2, '#6a3a4a'); else rect(g, px - z / 2, py - z / 2, z, z, t > 0.8 ? W : t > 0.55 ? (p.up ? '#ffe9a0' : '#ffc0d0') : '#f4e8d8');
    }
  }
}, [0.06, 0.3, 0.5]);

piece('bead', 1, function (g, p, f, x, y, s) {
  var by = y - 26 - 3 * s + sin(f * 10) * 1.5, pink = p.up ? '#ffe9a0' : '#f0a0b8', n = p.lean ? 4 : 8, i;
  for (i = 0; i < n; i++) { var u = 1 - ((f * 1.8 + hs(i, 5)) % 1), a = i * T2 / n + u * 2.5, r = (6 + 34 * u) * s; rect(g, x + cos(a) * r - 1, by + 10 * u + sin(a) * r * 0.6 - 1, 3, 3, '#7a2a4a'); rect(g, x + cos(a) * r, by + 10 * u + sin(a) * r * 0.6, 1, 1, u < 0.3 ? W : pink); }
  ring(g, x, by, 8 * s, 8 * s, p.lean ? 6 : 10, 2, pink, -f * 6);
  disc(g, x, by, 6 * s, '#2a3a7a'); disc(g, x, by, 5 * s, '#8ab8ff'); rect(g, x - 2, by - 3, 3, 3, W);
}, [0.08, 0.3, 0.5]);

var HEART = ['.00.00.', '0330330', '0333330', '.03330.', '..030..', '...0...'];
piece('heartbeam', 1, function (g, p, f, x, y, s) {
  var q = ease(u01(f * 1.8)), l = p.len * q, pink = p.up ? '#ffc8dc' : '#ff9db8', c = [K, K, K, pink], n = p.lean ? 3 : 6, i, A = g.globalAlpha, w = rnd((f < 0.5 ? 8 : 8 * (1 - (f - 0.5) * 1.6)) * s);
  if (w > 0) { g.globalAlpha = A * 0.55; bar(g, x + p.dx * 8, y - 6 + p.dy * 8, p.dx, p.dy, l, w + 2, '#c85a8a'); g.globalAlpha = A * 0.8; bar(g, x + p.dx * 8, y - 6 + p.dy * 8, p.dx, p.dy, l, w, pink); bar(g, x + p.dx * 8, y - 6 + p.dy * 8, p.dx, p.dy, l, max(1, w - 4), W); g.globalAlpha = A; }
  for (i = 0; i < n; i++) { var u = (f * 1.5 + i / n) % 1, d = p.len * u; if (d > l) continue; var o = sin(u * 14 + i) * 4; stamp(g, HEART, [K, K, K, i % 2 ? W : pink], x + p.dx * d - p.dy * o, y - 7 + p.dy * d + p.dx * o, 2); }
  if (f < 0.6) stamp(g, HEART, c, x + p.dx * 9, y - 8 + p.dy * 9, s > 1 ? 4 : 3);
}, [0.03, 0.3, 0.35]);

piece('stone', 1, function (g, p, f, x, y, s) {
  var q = ease(u01(f / 0.06)), end = u01((f - 0.85) / 0.15), A = g.globalAlpha, i;
  g.globalAlpha = A * 0.6 * q * (1 - end);
  rect(g, x - 6, y - 12, 12, 18, '#6a665c'); rect(g, x - 5, y - 13, 10, 1, '#6a665c'); rect(g, x - 5, y - 11, 10, 16, '#a8a294'); rect(g, x - 5, y - 11, 3, 16, '#c8c2b4'); rect(g, x + 2, y - 2, 3, 7, '#8a8478');
  g.globalAlpha = A * q;
  rect(g, x - 1, y - 9, 1, 5, K); rect(g, x, y - 5, 1, 4, K); rect(g, x + 1, y - 2, 2, 1, K); rect(g, x - 3, y + 1, 2, 1, K);
  rect(g, x - 8, y + 5, 16, 2, '#6a665c'); rect(g, x - 7, y + 4, 4, 1, '#a8a294'); rect(g, x + 3, y + 4, 4, 1, '#a8a294');
  if (end > 0) for (i = 0; i < (p.lean ? 3 : 6); i++) { var a = i * T2 / 6 + 0.5; B(g, x + cos(a) * (4 + 10 * end) - 1, y - 4 + sin(a) * (4 + 8 * end) + end * 6 - 1, 3, 3, '#a8a294'); }
  else if (f < 0.12) spark(g, x, y - 6, 4, W);
}, [0.01, 0.02, 0.4]);

piece('finger', 1, function (g, p, f, x, y, s) {
  var k = u01(f / 0.25), fy = y - 16 - (1 - k * k) * 30, aura = sin(u01((f - 0.2) / 0.8) * PI), n = p.lean ? 5 : 9, red = p.up ? '#ff5a4a' : '#c8303a', i;
  if (aura > 0) for (i = 0; i < n; i++) { var a = i * T2 / n + 0.3, h = max(2, rnd((10 + 12 * hs(i, rnd(f * 12))) * s * aura)), xx = x + cos(a) * 11 * s, yy = y + 5 + sin(a) * 5 * s; rect(g, xx - 2, yy - h, 4, h, '#1a1420'); rect(g, xx - 1, yy - h - 2, 2, h, red); rect(g, xx, yy - h - 3, 1, 2, '#ff9a8a'); }
  if (f < 0.3) { B(g, x - 3, fy - 14, 6, 14, '#8a3030'); rect(g, x - 3, fy - 14, 2, 14, '#b85a48'); rect(g, x - 3, fy - 10, 6, 1, '#3a1418'); rect(g, x - 3, fy - 6, 6, 1, '#3a1418'); B(g, x - 3, fy - 18, 6, 4, '#1a1420'); rect(g, x - 2, fy - 18, 2, 1, '#5a4a5a'); }
  else if (f < 0.5) spark(g, x, y - 12, rnd(6 * s), red);
}, [0.03, 0.3, 0.55]);

piece('cuts', 1, function (g, p, f, x, y, s) {
  var R = 27 * s, red = p.up ? '#ff5a4a' : '#c8303a', n = p.lean ? 4 : 6, i, m = 9;
  for (i = 0; i < n; i++) {
    var k = u01((f - i * 0.055) / 0.1); if (k <= 0) continue;
    var dg = i % 2 ? 1 : -1, off = ((i >> 1) - (n / 2 - 1) / 2) * 13 * s, x0 = x - R + off * 0.8, y0 = y - 6 + dg * R * 0.6, x1 = x0 + 2 * R * k, y1 = y0 - dg * 2 * R * 0.6 * k, late = f > 0.55 ? (f - 0.55) * 14 * (i % 2 ? 1 : -1) : 0;
    dots(g, x0, y0 + late, x1, y1 + late, rnd(m * 2 * k) + 2, 4, K); dots(g, x0, y0 + late, x1, y1 + late, rnd(m * 2 * k) + 2, 2, f < i * 0.055 + 0.2 ? W : red);
    if (k < 1) spark(g, x1, y1, 3, W);
  }
}, [0.01, 0.3, 0.4]);

piece('whips', 1, function (g, p, f, x, y, s) {
  var ext = ease(u01(f / 0.18)) * (1 - 0.8 * u01((f - 0.7) / 0.3)), nw = p.lean ? 5 : 8, n = p.lean ? 7 : 11, k, i, o;
  for (o = 0; o < 2; o++) for (k = 0; k < nw; k++) {
    var a = k * T2 / nw + 0.3, bend = sin(f * 11 + k * 2) * 0.5, R = (44 + (k % 2) * 6) * s * ext, px = x, py = y - 6;
    for (i = 1; i <= n; i++) {
      var t = i / n, aa = a + bend * t * (k % 2 ? 1 : -1), z = t > 0.8 ? 2 : 3;
      px = x + cos(aa) * R * t; py = y - 6 + sin(aa) * R * t * 0.6;
      if (!o) { rect(g, px - z / 2 - 1, py - z / 2 - 1, z + 2, z + 2, '#0e0a14'); if (i % 3 === 0) { rect(g, px - sin(aa) * 4 - 1, py + cos(aa) * 3 - 1, 2, 2, '#0e0a14'); rect(g, px + sin(aa) * 4 - 1, py - cos(aa) * 3 - 1, 2, 2, '#0e0a14'); } }
      else rect(g, px - z / 2, py - z / 2, z, z, i === n ? W : i % 2 ? (p.up ? '#ff5a4a' : '#a8202a') : '#3a1420');
    }
  }
}, [0.02, 0.2, 0.4]);

piece('ceiling', 1, function (g, p, f, x, y, s) {
  var F = 0.37 / p.dur, k = u01(f / F), q = k * k, top = y - 8 - (1 - q) * 96, hw = rnd(34 * s), hh = rnd(9 * s), br = u01((f - F) / (1 - F)), i, j, A = g.globalAlpha;      // 0.37초에 떨어진다 (둘째 박자에 맞춘다)
  g.globalAlpha = A * (0.12 + 0.3 * k); disc(g, x, y + 5, (14 + 20 * k) * s, K); g.globalAlpha = A;
  for (j = -1; j <= 1; j++) {      // 세 쪽으로 갈라진다
    var ox = j * (hw * 2 / 3) + j * br * 8, oy = br * br * (10 + abs(j) * 4), w = rnd(hw * 2 / 3) - 1, lx = x + ox - w / 2, ty = top + oy;
    B(g, lx, ty, w, hh * 2, '#7a5434'); rect(g, lx + 1, ty + 1, w - 2, hh * 2 - 2, p.up ? '#fff4d8' : '#e8dcc0');
    for (i = 1; i < 3; i++) rect(g, lx + rnd(w * i / 3), ty, 1, hh * 2, '#7a5434'); rect(g, lx, ty + hh, w, 1, '#7a5434'); rect(g, lx, ty + hh * 2, w, 2, '#3a2a1a');
  }
  if (br > 0 && br < 0.8) for (i = 0; i < (p.lean ? 4 : 8); i++) { var a = i * T2 / 8, r = (16 + 30 * br) * s, z = rnd(6 - br * 4); rect(g, x + cos(a) * r - z / 2, y + 3 + sin(a) * r * 0.45 - br * 6 - z / 2, z, z, i % 2 ? '#d8c8a0' : '#b8a884'); }
  if (br > 0 && br < 0.25) { rect(g, x - hw - 6, y - 4, 6, 2, W); rect(g, x + hw, y - 4, 6, 2, W); }
}, [0.04, 0.3, 0.5]);

var V = {
  arthur: { cast: function (c, gr) { rise(c, '#f6e6a0', gr); put(c, 'excal', c.ux, c.uy, gr, 1.1); }, beat: function (c, i, l, gr) { put(c, 'lightcut', c.ux, c.uy, gr, 0.5, far(c)); sweep(c, '#f6e6a0', '#3a5aa8', i ? 'holy' : 'slash', gr); if (l) bless(c, gr ? 3 : 2, '#f6e6a0', '#3a5aa8', 'shieldUp', gr); } },
  cheok: { cast: function (c, gr) { rise(c, '#c8ccd6', gr); c.pose('hop', 0.3, 6); }, beat: function (c, i, l, gr) { put(c, 'gate', c.cx, c.cy, gr, 1.0); c.fx('arc', { x: c.cx, y: c.cy, r: 20, a0: 0, sw: 6.28, w: 4, c: '#c8ccd6', c2: '#b8282e', dur: 0.4 }); for (var k = 0; k < (c.lite ? 2 : 4); k++) c.at(k * 0.06, function () { c.shape({ k: 'slash', x: c.cx + c.rnd(1), y: c.cy + c.rnd(1), dur: 0.16, c: WHITE }); }); impact(c, c.cx, c.cy, '#c8ccd6', '#b8282e', 32, 'whirl', gr); c.fx('crack', { x: c.cx, y: c.cy, r: 16, n: 6, c: '#c8ccd6', dur: 1.3 }); } },
  ondal: { cast: function (c, gr) { rise(c, '#c8a050', gr); c.pose('back', 0.3, 3); }, beat: function (c, i, l, gr) { put(c, 'gallop', c.ux, c.uy, gr, 0.95, far(c)); c.ghost(-c.dx, -c.dy, '#c8a050', 0.3, 0.5); sweep(c, '#c8a050', '#5a3a20', 'charge', gr, function (x, y) { c.shape({ k: 'impact', x: x, y: y, dur: 0.14, c: WHITE, r: 5 }); }); c.streak(gr ? 8 : 6, c.ang, '#5a3a20', 0.5, 0.25); } },
  donquixote: { cast: function (c, gr) { rise(c, '#e2c058', gr); put(c, 'spikeaura', c.ux, c.uy, gr, 0.7); c.pose('back', 0.32, 3); }, beat: function (c, i, l, gr) { put(c, 'chip', c.ux, c.uy, gr, 0.8, far(c)); c.ghost(-c.dx, -c.dy, '#e2c058', 0.3, 0.5); sweep(c, '#ffe45c', '#8a7a6a', 'slash', gr, function (x, y) { c.shape({ k: 'slash', x: x, y: y, dur: 0.15, c: WHITE }); }); c.streak(gr ? 8 : 6, c.ang, '#8a7a6a', 0.5, 0.25); c.float(c.ux, c.uy - 1, '재밌군!', GOLD, { life: 0.9 }); } },
  mulan: { cast: function (c, gr) { rise(c, '#ff8a3a', gr); c.pose('back', 0.24, 2); put(c, 'peak', c.cx, c.cy, gr, 1.0); }, beat: function (c, i, l, gr) { if (!i) { c.line(c.ux, c.uy, c.cx, c.cy - 2, '#ff8a3a', { dur: 0.12, w: 1 }); c.hits(function (x, y) { c.burst(x, y - 0.3, ['#ff8a3a', '#ffd060', WHITE], 3, { spd: 30, life: 0.3 }); }, 6); c.light(c.cx, c.cy - 2, 26, '#ff8a3a', 0.6, 0.3).boom('arrow'); } else { put(c, 'avalanche', c.ux, c.uy, gr, 1.3, far(c)); sweep(c, '#e8f4ff', '#a8c8f0', 'frost', gr); c.streak(gr ? 8 : 6, 1.57, '#e8f4ff', 0.5, 0.2); } } },
  jeongpyeonggu: { cast: function (c, gr) { rise(c, '#e8dcc0', gr); }, beat: function (c, i, l, gr) { var L = lineLen(c) + 14; put(c, 'bigeo', c.ux, c.uy, gr, 0.9, far(c)); c.each(function (x, y) { var d = abs(x - c.ux) + abs(y - c.uy); c.at(min(0.7, (0.8 * (d * 16 + 8) / L + 0.1) * 0.9), function () { c.burst(x, y - 0.2, ['#c8b890', '#8a8478', WHITE], 3, { spd: 30, life: 0.3 }); }); }, 8); c.light(c.cx, c.cy, 30, '#e8dcc0', 0.6, 0.3).shake(0.2).boom('quakeHit'); bless(c, 2, '#e8dcc0', '#8ab8e8', 'shieldUp', gr); } },
  seonnyeo: { cast: function (c, gr) { rise(c, '#f0b8c8', gr); c.pose('rise', 0.4, 5); put(c, 'robe', c.ux, c.uy, gr, 1.3); if (!c.lite) c.fx('wi_feather', { x: c.ux, y: c.uy, n: 8, c: '#f8e0e8', c2: '#cfe8f4', dur: 1.4 }); }, beat: function (c, i, l, gr) { c.fx('arc', { x: c.ux, y: c.uy, r: 26, a0: 0, sw: 6.28, w: 3, c: '#f0b8c8', c2: '#cfe8f4', dur: 0.6 }); impact(c, c.ux, c.uy, '#f0b8c8', '#cfe8f4', 40, 'holy', gr); bless(c, 2, '#cfe8f4', '#f0b8c8', 'heal', gr); } },
  aladdin: { cast: function (c, gr) { rise(c, '#8ab8f0', gr); put(c, 'carpet', c.ux, c.uy, gr, 0.8, far(c)); }, beat: function (c, i, l, gr) { put(c, 'lamp', c.ux, c.uy, gr, 1.6); sweep(c, '#8ab8f0', '#e2c058', 'swoosh', gr); c.streak(gr ? 8 : 6, c.ang, '#e2c058', 0.5, 0.25); } },
  earhart: { cast: function (c, gr) { rise(c, '#e8504a', gr); c.ghost(-c.dx, -c.dy, '#c8302e', 0.4, 0.6); put(c, 'wings', c.ux, c.uy, gr, 0.9); }, beat: function (c, i, l, gr) { put(c, 'volley', c.ux, c.uy, gr, 0.45, far(c, { beat: i })); c.each(function (x, y) { var d = abs(x - c.ux) + abs(y - c.uy); c.at(min(0.3, d * 0.03), function () { c.burst(x, y - 0.2, ['#c8302e', WHITE], 2, { spd: 30, life: 0.25 }); }); }, 9); c.hits(function (x, y) { c.shape({ k: 'slash', x: x, y: y, dur: 0.14, c: WHITE }); }, 3); c.light(c.cx, c.cy, 24, '#e8504a', 0.5, 0.2).shake(0.14).boom('arrow'); if (l && !c.lite) c.fx('wi_feather', { x: c.cx, y: c.cy, n: 8, c: '#c8302e', c2: '#e8504a', dur: 1.2 }); } },
  hook: { cast: function (c, gr) { rise(c, '#e8e8e8', gr); }, beat: function (c, i, l, gr) { if (!i) { put(c, 'smokesnake', c.ux, c.uy, gr, 0.6, to(c)); c.fx('cloud', { x: c.cx, y: c.cy, hgt: 0, w: 16, c: '#e8e8e8', dur: 0.8 }); c.burst(c.cx, c.cy - 0.3, ['#f0f0f0', '#c8ccd6'], 6, { spd: 24, life: 0.4 }); c.shake(0.14).boom('slash'); } else { put(c, 'jitte', c.cx, c.cy, gr, 0.7); oneHit(c, '#c8ccd6', '#a8202a', 'slash', gr); } } },
  sindbad: { cast: function (c, gr) { rise(c, '#8fd0ff', gr); }, mark: function (c, e, gr) { c.fx('sigil', { x: c.cx, y: c.cy, r: 28, sides: 6, c: '#bfe8ff', dur: e.dur + 0.2 }); put(c, 'iceblock', c.cx, c.cy, gr, e.dur); }, beat: function (c, i, l, gr) { put(c, 'icefield', c.cx, c.cy, gr, 2.0); c.fx('crack', { x: c.cx, y: c.cy, r: 26, n: 8, c: '#bfe8ff', dur: 1.4 }); impact(c, c.cx, c.cy, '#bfe8ff', '#4aa8d8', 44, 'quakeHit', gr); } },
  popeye: { cast: function (c, gr) { rise(c, '#5ac8f0', gr); }, beat: function (c, i, l, gr) { if (!i) { put(c, 'cola', c.ux, c.uy, gr, 0.6); c.burst(c.ux, c.uy - 0.6, ['#7a4a2c', '#5ac8f0', WHITE], 8, { up: 40, spd: 20, life: 0.5 }); c.float(c.ux, c.uy - 1, '콜라!', '#5ac8f0', { life: 0.9 }); c.boom('heal'); } else { put(c, 'chainfist', c.ux, c.uy, gr, 0.6, to(c)); c.lunge(c.dx, c.dy); c.shape({ k: 'impact', x: c.cx, y: c.cy, dur: 0.25, c: WHITE, r: 11 }); impact(c, c.cx, c.cy, '#e8c090', '#2a3a6a', 34, 'punch', gr); c.streak(gr ? 8 : 6, c.ang, '#aab4c8', 0.4, 0.25); } } },
  anyongbok: { cast: function (c, gr) { rise(c, '#4aa8d8', gr); }, beat: function (c, i, l, gr) { put(c, 'wave', c.ux, c.uy, gr, 0.9, far(c)); sweep(c, '#4aa8d8', '#e8f4ff', 'water', gr, function (x, y) { c.spray(x, y, ['#bfe8ff', WHITE], 3, -1.57, 0.6, { spd: 34, grav: 60, life: 0.45 }); }); c.streak(gr ? 8 : 6, c.ang, '#bfe8ff', 0.5, 0.25); } },
  gwonyul: { cast: function (c, gr) { rise(c, '#c8b890', gr); c.fx('wi_flag', { x: c.ux, y: c.uy, c: '#f2eee4', c2: '#2f4f8a', dur: 1.4 }); }, mark: function (c, e, gr) { c.fx('sigil', { x: c.cx, y: c.cy, r: 28, sides: 0, c: '#c8b890', dur: e.dur + 0.2 }); put(c, 'apron', c.cx, c.cy, gr, e.dur + 1.0, { t0: e.dur }); }, beat: function (c, i, l, gr) { for (var k = 0; k < 3; k++) c.burst(c.cx + c.rnd(1.6), c.cy + c.rnd(1.2), ['#8a8478', '#c8b890', WHITE], 4, { spd: 30, life: 0.3 }); c.light(c.cx, c.cy, 30, '#c8b890', 0.6, 0.25).shake(0.16).boom('quakeHit'); if (l) { c.at(0.1, function () { impact(c, c.cx, c.cy, '#c8b890', '#2f4f8a', 34, 'quakeHit', gr); }); bless(c, 2, '#c8b890', '#2f4f8a', 'shieldUp', gr); } } },
  hector: { cast: function (c, gr) { rise(c, '#b8864a', gr); c.pose('sink', 0.3, 3); }, beat: function (c, i, l, gr) { put(c, 'aircrack', c.ux, c.uy, gr, 1.1); c.fx('crack', { x: c.ux, y: c.uy, r: 26, n: 8, c: '#bfe8ff', dur: 1.4 }); impact(c, c.ux, c.uy, '#e8f4ff', '#2f7ab8', 38, 'quakeHit', gr); bless(c, 2, '#b8864a', '#e2c058', 'shieldUp', gr); } },
  lancelot: { cast: function (c, gr) { rise(c, '#c8ccd6', gr); c.pose('back', 0.3, 3); }, beat: function (c, i, l, gr) { put(c, 'spear', c.ux, c.uy, gr, 0.7, far(c)); c.ghost(-c.dx, -c.dy, '#3a2a5a', 0.3, 0.5); sweep(c, '#e2e8f0', '#8a5ad8', 'charge', gr); c.hits(function (x, y) { put(c, 'pin', x, y, gr, 1.5); }, c.lite ? 2 : 4); c.streak(gr ? 8 : 6, c.ang, '#8a5ad8', 0.5, 0.25); } },
  spartacus: { cast: function (c, gr) { rise(c, '#ffe45c', gr); c.pose('sink', 0.25, 3); put(c, 'titanbolt', c.ux, c.uy, gr, 0.6); }, beat: function (c, i, l, gr) { put(c, 'twinblade', c.ux, c.uy, gr, 0.7); impact(c, c.ux, c.uy, '#c8ccd6', '#8a5a3a', 38, 'whirl', gr); bless(c, 3, '#f0d070', '#c8a050', 'shout', gr); } },
  yangmanchun: { cast: function (c, gr) { rise(c, '#e2c058', gr); c.pose('back', 0.24, 2); put(c, 'rampart', c.ux, c.uy, gr, 1.1); }, beat: function (c, i, l, gr) { put(c, 'longarrow', c.ux, c.uy, gr, 0.9, to(c)); c.at(0.2, function () { impact(c, c.cx, c.cy, '#e2c058', '#9a2a2a', 26, 'arrow', gr); c.fx('sigil', { x: c.cx, y: c.cy, r: 12, sides: 0, c: '#c8302e', dur: 1.0 }); }); } },
  legolas: { cast: function (c, gr) { rise(c, '#8ad07a', gr); c.pose('back', 0.2, 2); put(c, 'elfbow', c.ux, c.uy, gr, 0.8); }, beat: function (c, i, l, gr) { var P = []; c.hits(function (x, y) { P.push([(x - c.ux) * 16, (y - c.uy) * 16]); }, 5); if (P.length) put(c, 'arrows', c.ux, c.uy, gr, 0.45, { pts: P, beat: i, x1: c.cx, y1: c.cy }); c.hits(function (x, y, k) { c.at(0.16 + k * 0.02, function () { c.burst(x, y - 0.2, ['#8ad07a', WHITE], 3, { spd: 30, life: 0.3 }); c.ring(x, y, 7, '#8ad07a', { w: 1, dur: 0.25 }); }); }, 5); c.light(c.ux, c.uy, 22, '#8ad07a', 0.5, 0.2).boom('arrow'); } },
  odysseus: { cast: function (c, gr) { rise(c, '#5ad06a', gr); }, beat: function (c, i, l, gr) { if (!i) { put(c, 'flare', c.ux, c.uy, gr, 1.5, to(c)); c.fx('cloud', { x: c.cx, y: c.cy, hgt: 0, w: 22, c: '#8ae09a', dur: 1.6 }); c.burst(c.cx, c.cy - 0.2, ['#5ad06a', '#8ae09a', WHITE], 8, { spd: 36, life: 0.4 }); c.light(c.cx, c.cy - 2, 30, '#5ad06a', 0.6, 0.8).shake(0.2).boom('quakeHit'); } else { put(c, 'ambush', c.cx, c.cy, gr, 0.6); c.hits(function (x, y, k) { c.at(k * 0.05, function () { c.shape({ k: 'slash', x: x, y: y, dur: 0.18, c: WHITE }); }); }, 6); impact(c, c.cx, c.cy, '#c8a050', '#2f4f8a', 30, 'slash', gr); } } },
  brucelee: { cast: function (c, gr) { rise(c, '#f0c830', gr); put(c, 'ripple', c.ux, c.uy, gr, 1.2); c.float(c.ux, c.uy - 1, '아뵤!', '#f0c830', { life: 0.8 }); }, beat: function (c, i, l, gr) { c.lunge(c.dx, c.dy); if (!l) { put(c, 'kick', c.cx, c.cy, gr, 0.3, { beat: i }); c.burst(c.cx, c.cy - 0.2, ['#f0c830', WHITE], 3, { spd: 40, life: 0.2 }); c.shake(0.1).boom('punch'); } else { put(c, 'inch', c.cx, c.cy, gr, 0.7); c.fx('shock', { x: c.cx, y: c.cy, r: 18, c: '#f0c830', c2: WHITE, w: 2, dur: 0.3, inward: 1 }); impact(c, c.cx, c.cy, '#f0c830', '#141216', 32, 'punch', gr); } } },
  choibaedal: { cast: function (c, gr) { rise(c, '#5aff9a', gr); c.pose('sink', 0.4, 3); put(c, 'cowl', c.ux, c.uy, gr, 0.9); }, beat: function (c, i, l, gr) { put(c, 'smash', c.ux, c.uy, gr, 0.8, to(c)); c.lunge(c.dx, c.dy); c.fx('crack', { x: c.cx, y: c.cy, r: 18, n: 7, c: '#f0ece2', dur: 1.4 }); impact(c, c.cx, c.cy, '#f0ece2', '#5aff9a', 38, 'quakeHit', gr); c.streak(gr ? 8 : 6, c.ang, '#e8fff0', 0.5, 0.3); } },
  ali: { cast: function (c, gr) { rise(c, '#f0d070', gr); }, beat: function (c, i, l, gr) { if (!i) { put(c, 'pray', c.ux, c.uy, gr, 0.7); c.fx('dome', { x: c.ux, y: c.uy, r: 16, c: '#f0ece2', a: 0.35, dur: 1.0 }); c.boom('shieldUp'); return; } c.lunge(c.dx, c.dy); if (!l) { put(c, 'palm', c.cx, c.cy, gr, 0.5, { beat: i }); c.burst(c.cx, c.cy - 0.2, ['#f0d070', WHITE], 4, { spd: 40, life: 0.25 }); c.shake(0.14).boom('punch'); } else { put(c, 'bigfist', c.cx, c.cy, gr, 0.6); impact(c, c.cx, c.cy, '#f0d070', '#c8302e', 30, 'punch', gr); } } },
  kenshiro: { cast: function (c, gr) { rise(c, gr ? '#e8504a' : '#4aa8ff', gr); }, beat: function (c, i, l, gr) { c.lunge(c.dx, c.dy); put(c, 'flurry', c.cx, c.cy, gr, l ? 0.6 : 0.3, { beat: i, fin: l }); c.burst(c.cx, c.cy - 0.2, gr ? ['#1a1420', '#e8504a', WHITE] : ['#1e3a8a', '#4aa8ff', WHITE], 4, { spd: 40, life: 0.2 }); c.shake(0.12).boom('punch'); if (l) { c.fx('shock', { x: c.cx, y: c.cy, r: 20, c: gr ? '#e0342c' : '#4aa8ff', c2: WHITE, w: 2, dur: 0.4 }); c.float(c.cx, c.cy - 1, '늦게 터진다', '#e8504a', { life: 1.0 }); } } },
  leejema: { cast: function (c, gr) { rise(c, '#e8dcc8', gr); c.fx('book', { x: c.ux, y: c.uy, hgt: 16, c: '#2a3a6a', dur: 1.0 }); put(c, 'yaktang', c.ux, c.uy, gr, 1.4); }, beat: function (c, i, l, gr) { c.fx('sigil', { x: c.ux, y: c.uy, r: 28, sides: 4, c: '#7ad08a', dur: 1.0 }); allyGlow(c, '#e8dcc8', '#7ad08a', 'heal', gr); c.hits(function (x, y, k) { c.burst(x, y - 0.5, [C4[k % 4], WHITE], 2, { up: 24, grav: -8, spd: 8, life: 0.7 }); }, 8); } },
  simcheong: { cast: function (c, gr) { rise(c, '#f8c8d4', gr); c.fx('stain', { x: c.ux, y: c.uy, r: 18, c: '#4a8ac8', dur: 1.2 }); put(c, 'lotus', c.ux, c.uy, gr, 1.6); }, beat: function (c, i, l, gr) { c.fx('column', { x: c.ux, y: c.uy, w: 10, h: 50, c: '#f8c8d4', a: 0.6, dur: 0.8 }); allyGlow(c, '#f8c8d4', '#5a9a4a', 'heal', gr); c.hits(function (x, y) { c.burst(x, y - 0.5, ['#f8a8c0', '#ffd8e4'], 2, { up: 20, grav: -6, spd: 10, life: 0.7 }); }, 8); } },
  schweitzer: { cast: function (c, gr) { rise(c, '#f0ece2', gr); put(c, 'wrench', c.ux, c.uy, gr, 1.2); }, beat: function (c, i, l, gr) { c.fx('sigil', { x: c.ux, y: c.uy, r: 30, sides: 0, c: '#7ad08a', dur: 1.0 }); allyGlow(c, '#f0ece2', '#7ad08a', 'heal', gr); c.hits(function (x, y) { c.burst(x, y - 0.5, ['#c8ccd6', '#ffe45c'], 2, { up: 20, spd: 14, life: 0.5 }); }, 8); } },
  chopper: { cast: function (c, gr) { rise(c, '#e888a8', gr); c.pose('hop', 0.3, 5); put(c, 'rumble', c.ux, c.uy, gr, 1.3); c.float(c.ux, c.uy - 1, '럼블!', '#e888a8', { life: 0.8 }); }, beat: function (c, i, l, gr) { allyGlow(c, '#e888a8', '#3a6ac8', 'heal', gr); c.fx('dome', { x: c.ux, y: c.uy, r: 16, c: '#e888a8', a: 0.3, dur: 1.0 }); c.hits(function (x, y) { c.burst(x, y - 0.5, ['#f8a8c0', WHITE], 2, { up: 20, grav: -6, spd: 10, life: 0.7 }); }, 8); } },
  jeonwoochi: { cast: function (c, gr) { rise(c, '#f0d070', gr); c.fx('cloud', { x: c.ux, y: c.uy, hgt: 3, w: 22, c: '#f4efe2', dur: 1.2 }); }, beat: function (c, i, l, gr) { if (!i) { put(c, 'bujeok', c.cx, c.cy, gr, 0.85); c.at(0.18, function () { c.burst(c.cx, c.cy - 0.2, ['#f0d070', '#c8302e', WHITE], 8, { spd: 30, life: 0.3 }); }); c.light(c.cx, c.cy, 30, '#f0d070', 0.6, 0.4).boom('runeTick'); } else { put(c, 'bujeokpop', c.cx, c.cy, gr, 0.6); impact(c, c.cx, c.cy, '#f0d070', '#c8302e', 36, 'thunderBig', gr); c.fx('stain', { x: c.cx, y: c.cy, r: 26, c: '#3a2a1a', dur: 1.4 }); } } },
  curie: { cast: function (c, gr) { rise(c, '#8affaa', gr); }, beat: function (c, i, l, gr) { put(c, 'radium', c.cx, c.cy, gr, 1.4); c.fx('stain', { x: c.cx, y: c.cy, r: 30, c: '#3a8a5a', dur: 1.8 }); impact(c, c.cx, c.cy, '#8affaa', '#2a5a3a', 38, 'curse', gr); } },
  gandalf: { cast: function (c, gr) { rise(c, '#fffff0', gr); c.pose('sink', 0.3, 3); }, beat: function (c, i, l, gr) { put(c, 'staff', c.ux, c.uy, gr, 1.3); c.fx('crack', { x: c.ux, y: c.uy, r: 26, n: 8, c: '#fffff0', dur: 1.4 }); impact(c, c.ux, c.uy, '#fffff0', '#8a8a92', 42, 'holy', gr); bless(c, 2, '#fffff0', '#8a8a92', 'shieldUp', gr); c.float(c.ux, c.uy - 1.2, '지나갈 수 없다!', WHITE, { life: 1.0 }); } },
  gumiho: { cast: function (c, gr) { rise(c, '#f0a0b8', gr); put(c, 'ninetails', c.ux, c.uy, gr, 1.2); }, beat: function (c, i, l, gr) { put(c, 'bead', c.ux, c.uy, gr, 1.1); c.hits(function (x, y, k) { c.at(k * 0.05, function () { c.line(x, y, c.ux, c.uy - 1.4, '#f0a0b8', { dur: 0.3, w: 1 }); }); }, c.lite ? 3 : 6); impact(c, c.ux, c.uy, '#f0a0b8', '#c8302e', 38, 'dark', gr); } },
  medusa: { cast: function (c, gr) { rise(c, '#ff9db8', gr); c.pose('back', 0.2, 2); }, beat: function (c, i, l, gr) { put(c, 'heartbeam', c.ux, c.uy, gr, 0.8, far(c)); sweep(c, '#ff9db8', '#a8a294', 'curse', gr); c.hits(function (x, y) { put(c, 'stone', x, y, gr, 3.0); }, c.lite ? 3 : 5); } },
  jekyll: { cast: function (c, gr) { rise(c, '#c8303a', gr); c.pose('sink', 0.3, 3); }, beat: function (c, i, l, gr) { if (!i) { put(c, 'finger', c.ux, c.uy, gr, 0.7); c.burst(c.ux, c.uy - 0.5, ['#c8303a', '#1a1420'], 10, { up: 30, spd: 20, life: 0.5 }); c.ghost(0, 0, '#1a1420', 0.4, 0.5); c.boom('dark'); } else { put(c, 'cuts', c.ux, c.uy, gr, 0.6); c.fx('arc', { x: c.ux, y: c.uy, r: 16, a0: 0, sw: 6.28, w: 4, c: '#1a1420', c2: '#c8303a', dur: 0.35 }); impact(c, c.ux, c.uy, '#c8303a', '#1a1420', 30, 'slash', gr); } } },
  phantom: { cast: function (c, gr) { rise(c, '#f4f0ea', gr); }, beat: function (c, i, l, gr) { if (!i) { put(c, 'whips', c.ux, c.uy, gr, 0.9); c.hits(function (x, y) { c.line(c.ux, c.uy, x, y, '#1a1420', { dur: 0.3, w: 1 }); }, 4); c.fx('shock', { x: c.ux, y: c.uy, r: 50, c: '#a8202a', c2: '#1a1420', w: 2, dur: 0.5 }); c.light(c.ux, c.uy, 30, '#a8202a', 0.5, 0.4).boom('dark'); c.at(0.53, function () { put(c, 'ceiling', c.ux, c.uy, gr, 0.8); }); } else { impact(c, c.ux, c.uy, '#8a7a6a', '#a8202a', 42, 'quakeHit', gr); c.fx('crack', { x: c.ux, y: c.uy, r: 28, n: 8, c: '#e8dcc0', dur: 1.4 }); } } }
};
for (var k in V) V0[k] = V[k];
DS.WI3_IDS.forEach(function (id) {
  var w = DS.WI[id]; if (!w) return;
  ['', '_x'].forEach(function (sfx) {
    var sid = 'w_' + id + sfx, S = DS.SKILLS[sid]; if (!S) return;
    var Hh = V0[S.vfx] || V0[H.fallback(S)], gr = !!sfx;
    var F = { cast: function (c) { con(c); Hh.cast(c, gr); }, beat: function (c, i, l) { Hh.beat(c, i, l, gr); } };
    if (Hh.mark) F.mark = function (c, e) { Hh.mark(c, e, gr); };
    if (Hh.chain) F.chain = function (c, a, b, n) { Hh.chain(c, a, b, n); };
    if (gr) F.tier = 5;
    X.reg(sid, F);
  });
});

var VP = DS.View && DS.View.prototype; if (!VP || !VP.frame) return;
function ctxOf(V, id) { var c = V.skLast && id ? V.skLast[id] : null; return c && (V.gclk || 0) - c.t0 < 8 ? c : null; }
function pos(V, id) { var w = V.vu && V.vu[id]; return w ? [w.x, w.y] : null; }
var WISHT = { hp: '모두 낫는다', atk: '힘이 솟는다', hit: '한 번 더' };
function ev3(V, e) {
  var c, p;
  switch (e.t) {
    case 'wiWish': c = ctxOf(V, e.id); if (c) (e.ks || []).forEach(function (k, i) { c.at(i * 0.3, function () { c.float(c.ux, c.uy - 1.4 - i * 0.4, WISHT[k] || '', '#8ab8f0', { life: 1.0 }); }); }); break;
    case 'wiDoom': c = ctxOf(V, e.by); p = pos(V, e.id); if (c && p) put(c, 'latecore', p[0], p[1], /_x$/.test(c.id), Math.min(5, e.dur || 3)); break;
    case 'wiDoomEnd': c = ctxOf(V, e.by); p = pos(V, e.id); if (c && p) { var hot = /_x$/.test(c.id) ? '#e0342c' : '#7ab0ff'; put(c, 'lateburst', p[0], p[1], /_x$/.test(c.id), 0.5); c.fx('shock', { x: p[0], y: p[1], r: 22, c: hot, c2: WHITE, w: 2, dur: 0.4 }); c.burst(p[0], p[1] - 0.3, [hot, WHITE], 10, { spd: 44, life: 0.35 }); } break;
    case 'wiSummonAt': c = ctxOf(V, e.id); if (c) c.burst(e.x, e.y - 0.3, ['#c8a050', WHITE], 8, { spd: 36, life: 0.4 }); break;
  }
}
var fr0 = VP.frame;


VP.frame = function (dt, evs) {
  var late = null, i, e, t, r;
  if (evs && evs.length) {
    for (i = 0; i < evs.length; i++) { e = evs[i]; t = e && e.t; if (t === 'wiWish' || t === 'wiDoom' || t === 'wiDoomEnd' || t === 'wiSummonAt') (late || (late = [])).push(e); }
  }
  r = fr0.apply(this, arguments);
  if (late && this.skLast) for (i = 0; i < late.length; i++) { try { ev3(this, late[i]); } catch (x) { if (DS.DEBUG) throw x; } }
  return r;
};
})();





var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, H = DS.WI_FXH, V = DS.WI_VFX;
if (!X || !H || !V || !DS.WI_DAWN_IDS) return;
var R = H.rect, W = '#fffff1', T = Math.PI * 2, sin = Math.sin, cos = Math.cos;
function spark(g, x, y, r, col) {
  R(g, x-r, y, r*2+1, 1, col); R(g, x, y-r, 1, r*2+1, col); R(g, x-1, y-1, 3, 3, W);
}


function stamp(g, p, x, y, s, flip, sy, one, ol) {
  var rows = (s > 1 || ol) && !one ? p.orow : p.rows, dx = flip ? -s : s, zy = sy || s, left = x - rows[0].length*dx/2, top = y - rows.length*zy/2;
  for (var i = 0; i < rows.length; i++) {
    var row = rows[i];
    for (var j = 0, k; j < row.length; j = k) {
      if (one) { for (k = j+1; k < row.length && (row[k] === '.') === (row[j] === '.'); k++) {} }
      else for (k = j+1; k < row.length && row[k] === row[j]; k++) {}
      if (row[j] !== '.') R(g, left + j*dx, top + i*zy, (k-j)*dx, zy, one || p.ink[row[j]]);
    }
  }
}

function outlined(rows) {
  var h = rows.length, w = 0, out = [], i, j, r;
  function at(y, x) { return y >= 0 && y < h && x >= 0 && x < rows[y].length && rows[y].charAt(x) !== '.'; }
  for (i = 0; i < h; i++) w = Math.max(w, rows[i].length);
  for (i = -1; i <= h; i++) {
    for (r = '', j = -1; j <= w; j++) r += at(i, j) ? rows[i].charAt(j) : (at(i-1, j) || at(i+1, j) || at(i, j-1) || at(i, j+1)) ? '0' : '.';
    out.push(r);
  }
  return out;
}
function motif(id, palette, rows, sound, pose, target, draw) {
  var ink = ['#201531', palette[0], palette[1], palette[2], W], name = 'wi_dawn_' + id, orow = outlined(rows);
  X.kind(name, { L: 1, rows: rows, orow: orow, ink: ink, draw: function (g, p, f, time, view, x, y) {
    var a = X.env(f, .08, .23), q, n, k, u, i;
    g.globalAlpha = a;
    if (p.sign) {      // 쌓기: 빛이 감겨 들고, 표식이 크게 찍혔다가 제 크기로 떠오른다
      q = p.still ? .5 : f; n = p.lean ? 3 : 6;
      if (q < .6 && !p.still) for (i = 0; i < n; i++) { k = i*T/n + q*6; u = 22*(1 - q/.6); R(g, x+cos(k)*u-1, y-20+sin(k)*u*.6-1, 2, 2, i%2 ? ink[1] : ink[3]); }
      stamp(g, p, x, y-20-6*q, q < .14 ? 2 : 1, false, 0, null, true);
      if (p.up) { spark(g, x-12, y-20-6*q, 3, ink[1]); spark(g, x+12, y-20-6*q, 3, ink[1]); }
    } else if (p.hit) {      // 맞음: 맞은 이 머리 위에 작은 표식이 튀고 빛이 여섯 갈래로 퍼진다
      q = X.ease(Math.min(1, (p.still ? .4 : f)*4)); u = y-19-5*q;
      for (i = 0; i < 6; i++) { k = i*T/6 + .5; R(g, x+cos(k)*(5+9*q)-1, u+sin(k)*(5+9*q)-1, 2, 2, i%2 ? ink[1] : W); }
      stamp(g, p, x, u, 1, false, 0, null, true);
    } else if (p.glow) {      // 남는 빛: 땅에 납작하게 찍힌 표식이 식어 가고 알갱이가 오른다
      q = p.still ? .3 : f; n = p.lean ? 3 : 5;
      g.globalAlpha = a * .4; stamp(g, p, x+1, y+7, 3, false, 1, ink[0]);
      g.globalAlpha = a * (1 - q*.7); stamp(g, p, x, y+6, 3, false, 1, q < .3 ? ink[1] : ink[2]);
      for (i = 0; i < n; i++) { u = (q*1.5 + i*.21) % 1; g.globalAlpha = a * (1-u); k = x+(i-(n-1)/2)*8+sin(u*6+i)*2; R(g, k-1, y+2-20*u, 3, 1, ink[1]); R(g, k, y+1-20*u, 1, 3, i%2 ? W : ink[3]); }
    } else draw(g, p, p.still ? .48 : f, x, y, p.up, ink);
    g.globalAlpha = 1;
  } });

  function emit(c, x, y, up, k, i, d) {
    c.fx(name, { x:x, y:y, rows:rows, orow:orow, ink:ink, up:up, sign:k === 1, hit:k === 2, glow:k === 3, still:c.calm, lean:c.lite,
      dx:c.dx, dy:c.dy, reach:Math.max(1, c.tiles.length)*16-2, beat:i, d:d || 0, L:k === 3 ? 0 : 1,
      dur:k === 1 ? .5 : k === 2 ? .5 : k === 3 ? 1.5 : up ? 1.07 : .87 });
  }
  var art = V[id] = {
    cast: function (c, up) {
      c.dim(up ? 1.3 : .92).castPose(ink[1]).light(c.ux, c.uy, 29, ink[1], .55, .46);
      if (!c.calm) c.pose(pose, .36, up ? 5 : 3);
      emit(c, c.ux, c.uy, up, 1, 0);
    },
    beat: function (c, i, last, up) {
      var own = target === 'self' || target === 'line', x = own ? c.ux : c.cx, y = own ? c.uy : c.cy, n = 0;
      if (target === 'multi' && c.tiles.length) {
        c.each(function (tx, ty, j) { emit(c, tx, ty, up, 0, i+j); if (last && j < (c.lite ? 1 : 2)) emit(c, tx, ty, up, 3, j, .3); }, 4);
      } else {
        emit(c, x, y, up, 0, i);
        c.hits(function (tx, ty, j) { if (Math.abs(tx-c.ux)+Math.abs(ty-c.uy) > .5) emit(c, tx, ty, up, 2, j, .04*j); }, c.lite ? 2 : 4);
        if (last) { n = target === 'line' ? c.tiles.length/2 : 0; emit(c, x+c.dx*n, y+c.dy*n, up, 3, 0, .3); }
      }
      c.light(x, y, up ? 43 : 32, ink[1], .7, .55).boom(sound);
      if (last && id !== 'onyu') c.shake(up ? .26 : .15).stop(up ? .05 : .025);
      if (up && last) c.wash(ink[1], .07, .5);
      c.hits(function (tx, ty) {
        c.burst(tx, ty-.3, [ink[1], ink[3], W], up ? 7 : 4, { spd:36, up:20, life:.42 });
      }, c.lite ? 4 : 8);
    }
  };
  ['', '_x'].forEach(function (suffix) {
    var sid = 'w_' + id + suffix, up = !!suffix;
    if (!DS.SKILLS[sid]) return;
    X.reg(sid, { tier:up ? 5 : 4,
      cast:function (c) { H.con(c); art.cast(c, up); },
      beat:function (c, i, last) { art.beat(c, i, last, up); }
    });
  });
}

motif('seongdol', ['#ffcf53','#aa5727','#52efed'], [
  '....0....','..00400..','041141110','012141210','012333210','012343210','012232210','.0121210.','..01110..','...010...','....0....'
], 'shieldUp', 'sink', 'self', function (g,p,f,x,y,u,c) {
  var q = X.ease(Math.min(1, f*2.5)), n = u ? 3 : 2;
  for (var i = -n; i <= n; i++) {
    var a = Math.abs(i), xx = x + i*(11+6*(1-q)), yy = y - q*(9+a*2) + (1-q)*11;
    if (u) {
      R(g, xx-5, yy-9, 10, 13, c[2]); R(g, xx-5, yy-11, 3, 5, c[1]); R(g, xx+2, yy-11, 3, 5, c[1]);
    }
    if (i) stamp(g,p,xx,yy,1);
  }
  stamp(g,p,x,y-8*q,2); spark(g,x,y-20*q,3,c[1]);
});

motif('dalma', ['#76dfff','#3067c9','#b5baff'], [
  '....1111.','..144....','.144.....','1442.....','1442.....','14432....','.1443211.','..1144441','....111..'
], 'charge', 'back', 'line', function (g,p,f,x,y,u,c) {
  var q = X.ease(Math.min(1, f*1.35)), reach = Math.min(94, p.reach);
  for (var k = u ? -1 : 0; k <= (u ? 1 : 0); k++) {
    for (var i = -14; i <= 14; i++) {
      var t = i/14, l = reach*q - t*t*15 - Math.abs(k)*11, w = i + k*16*q;
      var xx = x+p.dx*l-p.dy*w, yy = y-5+p.dy*l+p.dx*w;
      R(g,xx-p.dx*4,yy-p.dy*4,4,4,c[2]); R(g,xx-p.dx*2,yy-p.dy*2,3,3,c[1]); R(g,xx,yy,2,2,W);
    }
    spark(g,x+p.dx*reach*q-p.dy*k*16*q,y-5+p.dy*reach*q+p.dx*k*16*q,4,c[1]);
  }
  for (var j = 1; j < 5; j++) stamp(g,p,x+p.dx*q*j*reach/5,y-5+p.dy*q*j*reach/5,1,p.dx>0);
});

motif('narae', ['#ff9ee6','#b44699','#ffe0f5'], [
  '.....111','...11341','..113441','.113411.','..34111.','.3411...','241.....','4.......'
], 'whirl', 'rise', 'multi', function (g,p,f,x,y,u,c) {
  var n = p.lean ? 3 : 5, r = (u ? 8 : 6)+25*Math.abs(1-2*f);
  for (var i=0;i<n;i++) {
    var a = T*(i/n + (p.beat%2 ? -f : f)), b = i%2 ? 1 : -1;
    var xx = x+cos(a)*r, yy = y-8+sin(a)*r*.62+b*(u ? 10 : 5);
    stamp(g,p,xx,yy,1,b>0);
    R(g,xx+sin(a)*6,yy-cos(a)*4,2,1,c[1]);
  }
  if (u) { stamp(g,p,x-6,y-5,2,true); stamp(g,p,x+6,y-5,2); }
});

motif('haesol', ['#46f3e5','#1664bf','#8cf9ff'], [
  '....44444..','...4311344.','..431222.44','.43122...41','.41122....3','4311222....','3111122....','111311222..','22344111344','22222311112'
], 'swoosh', 'hop', 'self', function (g,p,f,x,y,u,c) {
  for (var d=-1;d<=1;d+=2) {
    var q = X.ease(f), xx=x+d*q*43;
    for (var j=0;j<q*43;j+=2) {
      var h=3+Math.round(2*sin(j*.26-f*12));
      R(g,x+d*j,y-h,2,h+2,c[2]); R(g,x+d*j,y-h,2,2,c[1]);
    }
    stamp(g,p,xx,y-7-5*sin(f*3),2,d<0);
    if (u) stamp(g,p,x+d*22*q,y-4,2,d<0);
    for (j=0;j<8;j++) R(g,xx+d*(j-2)*2,y-7-(19+j%4*4)*sin(f*3.1+j*.07),2,2,j%2 ? W : c[1]);
  }
});

motif('baram', ['#b8ff71','#239970','#ecff9e'], [
  '....4....','...141...','..13411..','.1334121.','133341221','..13412..','...141...','...242...'
], 'slash', 'back', 'line', function (g,p,f,x,y,u,c) {
  var q=X.ease(Math.min(1,f*2)), n=u ? 2 : 1, reach=Math.min(78,p.reach);
  for (var j=0;j<n;j++) for(var i=0;i<reach*q;i+=2) {
    var a=i*.19 - f*12 + j*Math.PI, w=sin(a)*8;
    if (!j) R(g,x+p.dx*i,y-5+p.dy*i,2,2,W);
    R(g,x+p.dx*i-p.dy*w,y-5+p.dy*i+p.dx*w,3,3,cos(a)>0 ? c[1] : c[2]);
  }
  for (var k=u ? -1 : 0;k<=(u ? 1 : 0);k++) {
    var l=reach*q-Math.abs(k)*12;
    for (i=0;i<11;i++) for (j=-i/2;j<=i/2;j++) {
      var b=k*12+j;
      R(g,x+p.dx*(l-i)-p.dy*b,y-5+p.dy*(l-i)+p.dx*b,2,2,Math.abs(j)<1 ? W : j>0 ? c[1] : c[2]);
    }
  }
});

motif('nol', ['#ff9937','#cd382a','#ffed61'], [
  '1..4..1','21.4.12','.21312.','...4...','...4...','...4...','..131..','.13431.','1334331','..141..','...1...'
], 'fireRoar', 'back', 'tile', function (g,p,f,x,y,u,c) {

  if (u) {
    for(var j=0;j<7;j++){
      var a=(j-3)*.32, r=26*Math.min(1,f*2);
      spark(g,x+sin(a)*r,y-cos(a)*r+f*f*40,2,j%2?c[1]:c[3]);
    }
    return;
  }
  var n=2;
  for (var i=-n;i<=n;i++) {
    var q=Math.min(1, f*2.2-Math.abs(i)*.11), xx=x+i*(4+6*q), yy=y-5-58*(1-q)+Math.abs(i)*2;
    for (var j=-3;j<=3;j++) {
      var h=Math.round((1+.24*sin(f*26+j+i))*(5-Math.abs(j))*(q<1 ? 5 : 3));
      R(g,xx+j,yy-h,1,h,Math.abs(j)>1 ? c[2] : c[1]);
    }
    if (q<1) stamp(g,p,xx,yy,1);
    else { spark(g,xx,yy,4,c[3]); R(g,xx+i,yy-18-5*sin(i+f*12),2,3,c[3]); }
  }
});

motif('bitna', ['#ffdd72','#bd7327','#5bffdc'], [
  '....000....','....131....','...04410...','..0411110..','.041111120.','.041222120.','.041131120.','.041222120.','01411111120','04444441110','00000300000','....333....','.....3.....'
], 'holy', 'rise', 'self', function (g,p,f,x,y,u,c) {
  var d=sin(f*T*2)*4;
  for(var j=0;j<(u ? 3 : 2);j++) {
    var r=48*((f+j*.33)%1);
    for(var i=0;i<64;i++) R(g,x+r*cos(i*T/64),y+r*.42*sin(i*T/64),2,1,j ? c[1] : W);
  }
  stamp(g,p,x+d,y-23,2);
  if (u) { stamp(g,p,x-21-d,y-14,1); stamp(g,p,x+21-d,y-14,1); }
});

motif('onyu', ['#78fc99','#17997b','#ffadd5'], [
  '...131...','..13431..','11.343.11','121131121','123343321','.1233321.','..12121..','....2....'
], 'heal', 'rise', 'self', function (g,p,f,x,y,u,c) {
  var n=p.lean ? 5 : u ? 13 : 9;
  for (var i=0;i<n;i++) {
    var a=(f+i*.317)%1, xx=x+sin(f*6+i)*6+(i-(n-1)/2)*7, yy=y-56+a*60;
    if (i%3) { R(g,xx,yy,4,2,c[3]); R(g,xx+1,yy-1,2,2,W); }
    else stamp(g,p,xx,yy,1);
  }
  for(i=-2;i<=2;i++) {
    var h = X.ease(Math.min(1,f*2))*13;
    R(g,x+i*14,y-h,1,h,c[1]); stamp(g,p,x+i*14,y-h+sin(i+f*5)*3,i ? 1 : 2);
    if(u) spark(g,x+i*14,y-h-10,3,c[1]);
  }
});

motif('byeol', ['#70caff','#464de1','#feeb98'], [
  '....1....','...131...','...141...','.1144411.','134444431','.1144411.','...141...','...131...','....1....'
], 'frost', 'rise', 'tile', function (g,p,f,x,y,u,c) {
  var n=p.lean ? 4 : u ? 10 : 6;
  for(var i=0;i<n;i++) {
    var a=i*T/n, q=Math.min(1,f*1.8-i%3*.12), xx=x+cos(a)*27+25*(1-q), yy=y+sin(a)*15-60*(1-q);
    for(var j=0;j<9;j++) R(g,xx+j,yy-j*2,2,2,j<4 ? c[1] : c[2]);
    stamp(g,p,xx,yy,1);
  }
  if(f>.25) stamp(g,p,x,y-8-18*Math.max(0,1-f*2),u ? 3 : 2);
});

motif('muyeong', ['#c580ff','#43216d','#ff4097'], [
  '0.........0','10..000..01','12002220021','01222222210','02332223320','02243234220','.022222220.','..0122210..','...02220...','....010....'
], 'curse', 'sink', 'tile', function (g,p,f,x,y,u,c) {
  var q=1-X.ease(Math.min(1,f*1.9));
  for (var d=-1;d<=1;d+=2) {
    for(var i=0;i<20;i++) {
      var xx=x+d*(i+30*q), yy=y-5+sin(i*.22+f*7)*5;
      R(g,xx,yy-8,2,14,c[2]); R(g,xx,yy-9,2,2,c[1]);
    }
    stamp(g,p,x+d*30*q,y-8,2);
    if(u) stamp(g,p,x+d*(17+q*8),y+4-q*23,1);
  }
  if(f>.52) spark(g,x,y-4,6,c[3]);
});
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, H = DS.WI_FXH, V = DS.WI_VFX, VX = DS.VX || {};
if (!X || !H || !V || !DS.WI_DOOM_IDS) return;
var R = H.rect, W = '#fffff1', D = '#201531', GOLD = '#f2c84a', STEEL = '#68738e', T = Math.PI * 2, sin = Math.sin, cos = Math.cos, E = X.ease, hs = X.hs;
var seen = {};      // 시험이 읽는다: 그 사람의 그림이 실제로 그려진 횟수
DS.WI_DOOM_FX = { seen: seen, kinds: {} };

function SM() { return !!(VX.sm && VX.sm()); }      // 새 그림 모드에서는 고리와 선을 한 획으로 긋는다 (skfx.js 와 같은 결)
function O(g, x, y, w, h, col, edge) { R(g, x - 1, y - 1, w + 2, h + 2, edge); R(g, x, y, w, h, col); }      // 테가 있는 네모
function spark(g, x, y, r, col) { R(g, x - r, y, r * 2 + 1, 1, col); R(g, x, y - r, 1, r * 2 + 1, col); R(g, x - 1, y - 1, 3, 3, W); }

function stamp(g, rows, ink, x, y, s, flip) {
  var dx = flip ? -s : s, left = x - rows[0].length * dx / 2, top = y - rows.length * s / 2, i, j, k, row;
  for (i = 0; i < rows.length; i++) {
    row = rows[i];
    for (j = 0; j < row.length; j = k) {
      for (k = j + 1; k < row.length && row[k] === row[j]; k++) {}
      if (row[j] !== '.') R(g, left + j * dx, top + i * s, (k - j) * dx, s, ink[row[j]]);
    }
  }
}
function dots(g, x, y, rx, ry, n, s, ca, cb, ph, span) {      // 타원 위의 점 (두 빛깔을 번갈아)
  var sp = span || T, i, a;
  for (i = 0; i < n; i++) { a = (ph || 0) + sp * i / n; R(g, x + cos(a) * rx - s / 2, y + sin(a) * ry - s / 2, s, s, i % 2 ? cb : ca); }
}

function ring(g, x, y, rx, ry, w, col, edge, a0, a1) {
  if (rx < 0.5 || ry < 0.3) return;
  if (a0 == null) { a0 = 0; a1 = T; }
  if (!SM()) { dots(g, x, y, rx, ry, Math.max(4, Math.round((rx + ry) * (a1 - a0) / T * 0.9)), Math.max(1, Math.round(w)), col, col, a0, a1 - a0); return; }
  g.beginPath(); g.ellipse(x, y, rx, ry, 0, a0, a1); g.lineCap = 'round';
  if (edge) { g.lineWidth = w + 1.6; g.strokeStyle = edge; g.stroke(); }
  g.lineWidth = w; g.strokeStyle = col; g.stroke();
}
function blob(g, x, y, rx, ry, col) {      // 속을 채운 둥근 덩이
  if (rx < 0.5 || ry < 0.5) return;
  if (!SM()) { R(g, x - rx * 0.5, y - ry * 0.87, rx, ry * 1.74, col); R(g, x - rx * 0.87, y - ry * 0.5, rx * 1.74, ry, col); return; }
  g.fillStyle = col; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, T); g.fill();
}
function line(g, x0, y0, x1, y1, w, col, edge) {      // 곧은 선 하나 (view.js 의 pxLine: 새 그림에서는 한 획, 픽셀 그림에서는 점줄)
  if (!VX.pxLine) return;
  if (edge) { g.fillStyle = edge; VX.pxLine(g, x0 - 1, y0 - 1, x1 - 1, y1 - 1, w + 2); }
  g.fillStyle = col; VX.pxLine(g, x0, y0, x1, y1, w);
}
function path(g, x0, y0, x1, y1, n, s, col) {      // 두 점 사이의 점줄
  for (var i = 0; i < n; i++) { var t = n > 1 ? i / (n - 1) : 0; R(g, x0 + (x1 - x0) * t - s / 2, y0 + (y1 - y0) * t - s / 2, s, s, col); }
}
function bolt(g, x0, y0, x1, y1, n, amp, sd, edge, col, w) {      // 꺾이는 번개나 금. 씨앗이 같으면 같은 꼴이다
  var dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1, px = -dy / L, py = dx / L, ax = x0, ay = y0, i, t, j, bx, by;
  for (i = 1; i <= n; i++) {
    t = i / n; j = i < n ? (hs(i, sd) - 0.5) * 2 * amp : 0; bx = x0 + dx * t + px * j; by = y0 + dy * t + py * j;
    line(g, ax, ay, bx, by, w || 1, col, edge); ax = bx; ay = by;
  }
}
function beam(g, x, y, dx, dy, l0, l1, w, col) {      // 굵은 빛줄기. 가로세로로 곧으면 네모 하나로 끝낸다
  if (l1 <= l0 || w < 0.5) return;      // 사라지는 빛줄기의 굵기가 0 에 가까워도 비스듬한 줄의 걸음 수가 늘지 않게 한다
  if (Math.abs(dy) < 0.02) R(g, x + Math.min(dx * l0, dx * l1), y - w / 2, l1 - l0, w, col);
  else if (Math.abs(dx) < 0.02) R(g, x - w / 2, y + Math.min(dy * l0, dy * l1), w, l1 - l0, col);
  else for (var l = l0, st = Math.max(2, w); l < l1; l += st) R(g, x + dx * l - w / 2, y + dy * l - w / 2, st, st, col);
}
function hollow(g, x, y, w, h, col) { R(g, x, y, w, 2, col); R(g, x, y + h - 2, w, 2, col); R(g, x, y, 2, h, col); R(g, x + w - 2, y, 2, h, col); }
function unit(p) { var L = Math.sqrt(p.fx0 * p.fx0 + p.fy0 * p.fy0) || 1; p.ux = p.fx0 / L; p.uy = p.fy0 / L; }      // 쓰는 이 쪽의 방향 (조각을 만들 때 한 번만 셈한다)



function fxdef(id, pal, hot, sound, pose, target, opt, draw) {
  var ink = [[D, pal[0], pal[1], pal[2], W], [D, hot[0], hot[1], hot[2], W]], name = 'wi_doom_' + id;
  DS.WI_DOOM_FX.kinds[id] = name;
  X.kind(name, { L: 1, draw: function (g, p, f, time, view, x, y) {
    var a = g.globalAlpha = X.env(f, 0.08, 0.22);
    seen[id] = (seen[id] || 0) + 1;
    draw(g, p, p.still ? 0.48 : f, x, y, p.ink, a);
    g.globalAlpha = 1;
  } });

  function emit(c, x, y, up, sign, n, dur, d) {
    var p = c.fx(name, { x: x, y: y, up: up, sign: sign, still: c.calm, lean: c.lite, z: up ? 1.25 : 1, ink: ink[up ? 1 : 0],
      dx: c.dx, dy: c.dy, reach: Math.max(1, c.tiles.length) * 16 - 2, n: n, fx0: (c.ux - x) * 16, fy0: (c.uy - y) * 16, dur: dur, d: d || 0 });
    if (p) unit(p);
  }
  var art = V['doom_' + id] = {
    cast: function (c, up) {
      var col = ink[up ? 1 : 0][1];
      c.dim(up ? 1.3 : 0.92).castPose(col).light(c.ux, c.uy, 29, col, 0.55, 0.46);
      if (!c.calm) c.pose(pose, 0.36, up ? 5 : 3);
      if (opt.cast) emit(c, c.ux, c.uy, up, 1, 0, 0.6);
    },
    mark: opt.mark ? function (c, e, up) { emit(c, c.cx, c.cy, up, 1, 0, (e.dur || 0.4) + 0.08); } : null,
    beat: function (c, i, last, up) {
      var col = ink[up ? 1 : 0], own = target === 'self' || target === 'line', x = own ? c.ux : c.cx, y = own ? c.uy : c.cy, k;
      if (target === 'multi' && c.tiles.length) c.each(function (tx, ty, j) { emit(c, tx, ty, up, 0, i + j, 0.85, j * 0.07); }, 4);
      else emit(c, x, y, up, 0, i, 0.9);
      if (opt.hits) c.hits(function (tx, ty, j) { if (Math.abs(tx - c.ux) + Math.abs(ty - c.uy) > 0.5) emit(c, tx, ty, up, 3, j, 0.9, 0.1 + j * 0.05); }, 4);
      if (opt.end && c.u && last) emit(c, c.u.x, c.u.y, up, 2, i, 0.6, 0.3);
      if (opt.ghost && last && !c.calm) for (k = 1; k <= 2; k++) c.ghost(opt.ghost === 'at' ? (c.cx - c.ux) * k / 2 : c.dx * k * 1.6, opt.ghost === 'at' ? (c.cy - c.uy) * k / 2 : c.dy * k * 1.6, col[1], 0.5, 0.4);
      c.light(x, y, up ? 43 : 32, col[1], 0.7, 0.55).boom(sound);
      if (last && !opt.soft) c.shake(up ? 0.26 : 0.15).stop(up ? 0.05 : 0.025);
      if (up && last) c.wash(col[1], 0.07, 0.5);
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, [col[1], col[3], W], 5, { spd: 36, up: 20, life: 0.42 }); }, c.lite ? 4 : 6);
    }
  };
  ['', '_x'].forEach(function (suffix) {
    var sid = 'w_' + id + suffix, up = !!suffix, F;
    if (!DS.SKILLS[sid]) return;
    F = { tier: up ? 5 : 4, doom: id,
      cast: function (c) { H.con(c); art.cast(c, up); },
      beat: function (c, i, last) { art.beat(c, i, last, up); } };
    if (art.mark) F.mark = function (c, e) { art.mark(c, e, up); };
    X.reg(sid, F);
  });
}


fxdef('bucky', ['#c9d2e4', '#7f8aa6', '#e0413a'], ['#f2f6ff', '#9fb0d8', '#ff5a3a'], 'punch', 'back', 'one', {}, function (g, p, f, x, y, c) {
  var K = p.z, q = E(Math.min(1, f * 2.6)), sx = x + p.fx0 * 0.85, sy = y - 6 + p.fy0 * 0.85, hx = sx + (x - sx) * q, hy = sy + (y - 6 - sy) * q, i, r, a;
  line(g, sx, sy, hx, hy, 3 * K, c[2], c[0]);
  for (i = 4; i >= 1; i--) O(g, hx + (sx - hx) * i / 5 - 2 * K, hy + (sy - hy) * i / 5 - 2 * K, 4 * K, 4 * K, i % 2 ? c[2] : c[1], c[0]);
  O(g, hx + (sx - hx) * 0.8 - 1, hy + (sy - hy) * 0.8 - 1, 3, 3, c[3], c[0]);      // 어깨의 붉은 점
  O(g, hx - 4 * K, hy - 4 * K, 8 * K, 8 * K, c[1], c[0]); R(g, hx - 4 * K, hy - 4 * K, 8 * K, 2, c[4]); R(g, hx - 4 * K, hy + K, 8 * K, 1, c[2]); R(g, hx - 4 * K, hy + 3 * K - 1, 8 * K, 1, c[2]);
  if (q >= 0.99) { r = (f - 0.38) * 36 * K + 6; ring(g, x, y - 6, r, r * 0.7, 1.5, c[4], c[0]); for (i = 0; i < 6; i++) { a = i * T / 6; O(g, x + cos(a) * (r + 4) - 1, y - 6 + sin(a) * (r + 4) * 0.7 - 1, 2, 2, i % 2 ? c[4] : c[3], c[0]); } }
});

fxdef('redg', ['#d8322c', '#7a1c20', '#e9d9b8'], ['#ff4a3a', '#a01c2a', '#ffd98a'], 'charge', 'back', 'line', {}, function (g, p, f, x, y, c) {
  var K = p.z, q = E(Math.min(1, f * 1.5)), l = p.reach * q, sx = x + p.dx * l, sy = y - 5 + p.dy * l, i, s;
  for (i = 1; i <= 3; i++) { s = (i - 2) * 6; line(g, sx - p.dx * (11 + i * 2) - p.dy * s, sy - p.dy * (11 + i * 2) + p.dx * s, sx - p.dx * (22 + i * 4) - p.dy * s, sy - p.dy * (22 + i * 4) + p.dx * s, 1.5, i % 2 ? c[4] : c[3], c[2]); }
  blob(g, sx, sy, 9 * K, 9 * K, c[0]); blob(g, sx, sy, 8 * K, 8 * K, c[1]); blob(g, sx, sy, 5.5 * K, 5.5 * K, c[4]); blob(g, sx, sy, 3.5 * K, 3.5 * K, c[1]);
  R(g, sx - 2, sy - 1, 5, 2, c[4]); R(g, sx - 1, sy - 3, 2, 5, c[4]);
  for (i = 0; i < 3; i++) R(g, sx - p.dx * 12 + (i - 1) * 4, sy + 9 - f * 5 * (i + 1), 2, 2, c[3]);
});

fxdef('wolvie', ['#eef2fa', '#8f9ab8', '#ffd23f'], ['#fff0c0', '#ff7a2a', '#ff3b2a'], 'slash', 'back', 'self', {}, function (g, p, f, x, y, c, a0) {
  var K = p.z, set, q, d, j, x0, y0;
  for (set = 0; set < 2; set++) {
    q = Math.min(1, (f - set * 0.42) * 4); if (q <= 0) continue;
    d = set ? -1 : 1; g.globalAlpha = a0 * (set || f < 0.5 ? 1 : Math.max(0.25, 1 - (f - 0.5) * 3));
    for (j = -1; j <= 1; j++) {
      x0 = x - d * 16 * K + j * 8 * K; y0 = y - 6 - 15 * K - j * d * 3;
      line(g, x0, y0, x0 + d * 32 * K * q, y0 + 30 * K * q, 2.4, c[2], c[0]); line(g, x0 + d * 32 * K * q * 0.35, y0 + 30 * K * q * 0.35, x0 + d * 32 * K * q, y0 + 30 * K * q, 1.2, c[1]);
      if (q < 1) spark(g, x0 + d * 32 * K * q, y0 + 30 * K * q, 2, c[3]);
    }
  }
  g.globalAlpha = a0;
});


fxdef('cassie', ['#9a5fd8', '#5a3a9a', '#e8dcff'], ['#c07bff', '#7a3fd0', '#fff0ff'], 'quakeHit', 'hop', 'line', {}, function (g, p, f, x, y, c) {
  var K = p.z, s = Math.min(2, Math.floor(f * 3)), ff = f * 3 - s, q = Math.min(1, ff * 2.2), l = p.reach * (s + 1) / 3, bx = x + p.dx * l, by = y + 5 + p.dy * l - (1 - q * q) * 36, i, a, r, toe = p.dx < 0 ? -9 : -5;
  for (i = 0; i < 6; i++) { a = (i / 6 + f * 0.6) % 1; O(g, x + p.dx * p.reach * a + p.dy * sin(i * 2) * 3, y + 7 + p.dy * p.reach * a + p.dx * sin(i * 2) * 3, 2, 1, c[0], c[3]); }
  if (q >= 1) { r = (ff - 0.45) * 34 * K + 6; ring(g, bx, by + 1, r, r * 0.4, 2, c[3], c[0]); }
  O(g, bx - 5 * K, by - 20 * K, 9 * K, 16 * K, c[1], c[0]); O(g, bx + toe * K, by - 6 * K, 14 * K, 5 * K, c[2], c[0]);
  R(g, bx + toe * K, by - 1, 14 * K, 1, c[0]); R(g, bx - 4 * K, by - 19 * K, 2, 11 * K, c[3]); R(g, bx - 5 * K, by - 10 * K, 9 * K, 2, c[3]); R(g, bx - 5 * K, by - 20 * K, 9 * K, 2, c[3]);
});

fxdef('dpool', ['#d8322c', '#22222c', '#ff8fc0'], ['#ff4a4a', '#22222c', '#ffd23f'], 'slash', 'back', 'multi', {}, function (g, p, f, x, y, c) {
  var K = p.z, q = Math.min(1, f * 3.6), b, hx, hy, my;
  if (f < 0.45) { line(g, x - 11 * K, y - 6 - 10 * K, x - 11 * K + 22 * K * q, y - 6 - 10 * K + 20 * K * q, 1.6, c[4], c[0]); line(g, x + 11 * K, y - 6 - 10 * K, x + 11 * K - 22 * K * q, y - 6 - 10 * K + 20 * K * q, 1.6, c[4], c[1]); }
  if (f > 0.3) {
    b = Math.abs(sin((f - 0.3) * 10)) * 9 * (1 - f); my = Math.round(y - 21 * K - b);
    R(g, x - 5, my - 7, 10, 14, c[0]); R(g, x - 7, my - 5, 14, 10, c[0]); R(g, x - 4, my - 6, 8, 12, c[1]); R(g, x - 6, my - 4, 12, 8, c[1]);
    R(g, x - 5, my - 3, 4, 6, c[2]); R(g, x + 1, my - 3, 4, 6, c[2]); R(g, x - 4, my - 1, 2, 2, c[4]);
    if (f > 0.62) R(g, x + 2, my, 2, 1, c[4]); else R(g, x + 2, my - 1, 2, 2, c[4]);      // 한쪽 눈을 찡긋
    hx = x + 9 * K + sin(f * 9) * 2; hy = y - 24 * K - (f - 0.3) * 22;
    R(g, hx - 1, hy - 1, 7, 5, c[0]); R(g, hx, hy, 2, 2, c[3]); R(g, hx + 3, hy, 2, 2, c[3]); R(g, hx, hy + 2, 5, 1, c[3]); R(g, hx + 1, hy + 3, 3, 1, c[3]);
  }
});

function heater(g, x, y, s, c) {
  var i;
  R(g, x - 5 * s, y - 5 * s, 10 * s, 7 * s, c[0]); for (i = 0; i < 4; i++) R(g, x - (4 - i) * s, y + (2 + i) * s, (8 - i * 2) * s, s, c[0]);
  R(g, x - 4 * s, y - 4 * s, 8 * s, 6 * s, c[1]); for (i = 0; i < 3; i++) R(g, x - (3 - i) * s, y + (2 + i) * s, (6 - i * 2) * s, s, c[1]);
  R(g, x - 3 * s, y - 4 * s, s, 7 * s, c[2]); R(g, x + 2 * s, y - 4 * s, s, 7 * s, c[2]); R(g, x - s, y - 2 * s, 2 * s, 2 * s, c[3]);
}
fxdef('walker', ['#2a2a34', '#d8322c', '#c9d2e4'], ['#3a3a58', '#ff4a3a', '#ffffff'], 'shieldUp', 'back', 'line', {}, function (g, p, f, x, y, c, a0) {
  var q = E(Math.min(1, f * 1.6)), i, l, r;
  for (i = 2; i >= 0; i--) {
    l = Math.max(0, p.reach * q - i * 13); g.globalAlpha = a0 * (i ? 0.2 + 0.15 * (2 - i) : 1);
    if (!i) R(g, x + p.dx * l - 11, y - 6 + p.dy * l - 11, 22, 16, c[3]);      // 어두운 방패가 어두운 바닥에 묻히지 않게 밝은 테
    heater(g, x + p.dx * l, y - 6 + p.dy * l, i ? 1 : 2, c);
  }
  if (q >= 0.99) { r = (f - 0.5) * 30 * p.z + 4; dots(g, x + p.dx * (p.reach + 6), y - 6 + p.dy * (p.reach + 6), r, r * 0.75, 6, 2, c[4], c[2], f * 3); }
});


function wings(g, x, y, span, fold, c) {
  var w = span / 5 + 1, d, i, xx;
  for (d = -1; d <= 1; d += 2) for (i = 0; i < 5; i++) {
    xx = x + d * (3 + i * span / 5) - (d < 0 ? w : 0);
    R(g, xx - 1, y - i * fold - 1, w + 2, 5, c[0]); R(g, xx, y - i * fold, w, 3, i < 2 ? c[4] : i < 4 ? c[1] : c[2]);
  }
}
fxdef('sam', ['#d8322c', '#2f5fb8', '#c9d2e4'], ['#ff4a3a', '#3f8aff', '#ffffff'], 'swoosh', 'hop', 'tile', { mark: 1 }, function (g, p, f, x, y, c) {
  var K = p.z, q, r;
  if (p.sign) { q = f * f; wings(g, x - 30 * (1 - q), y - 10 - 64 * (1 - q), 14 * K, 4, c); O(g, x - 30 * (1 - q) - 2, y - 9 - 64 * (1 - q), 4, 6, c[2], c[0]); return; }
  q = E(Math.min(1, f * 3)); r = (6 + f * 30) * K;
  ring(g, x, y + 4, r, r * 0.42, 2, c[4], c[2]);
  wings(g, x, y - 9, (12 + 20 * q) * K, 2 - q, c);
  blob(g, x, y - 7, 6.5 * K, 6.5 * K, c[0]); blob(g, x, y - 7, 5.5 * K, 5.5 * K, c[2]); blob(g, x, y - 7, 3.5 * K, 3.5 * K, c[4]); R(g, x - 1, y - 8, 3, 3, c[1]);
});

var DRONE = ['11...11', '0122210', '.01310.', '..000..'];
fxdef('joaquin', ['#aab4c8', '#d8322c', '#7dffb0'], ['#e8eef8', '#ff5a3a', '#fff36a'], 'arrow', 'rise', 'multi', {}, function (g, p, f, x, y, c) {
  var K = p.z, q = E(Math.min(1, f * 2.2)), ax = x + p.fx0 * (1 - q) * 0.8, ay = y - 22 * K + p.fy0 * (1 - q) * 0.8 - sin(q * 3.14) * 6, r = 9 * K + (1 - q) * 9, i, sx, sy;
  for (i = 0; i < 4; i++) {
    sx = i % 2 ? 1 : -1; sy = i < 2 ? -1 : 1;
    R(g, x + sx * r - (sx > 0 ? 4 : 0), y - 5 + sy * r * 0.8 - (sy > 0 ? 1 : 0), 6, 2, c[2]); R(g, x + sx * r - (sx > 0 ? 0 : 0), y - 5 + sy * r * 0.8 - (sy > 0 ? 4 : 0), 2, 6, c[2]);
  }
  if (q >= 0.99 && Math.floor(f * 18) % 2) line(g, ax, ay + 3, x, y - 5, 1.2, c[3], c[0]);
  O(g, x - 1, y - 6, 2, 2, q >= 0.99 ? c[3] : c[2], c[0]);
  stamp(g, DRONE, c, ax, ay, 2);
});

fxdef('johnny', ['#ff8a2a', '#c8281c', '#ffe45a'], ['#ffb02a', '#e8281c', '#fff8c0'], 'fireRoar', 'rise', 'self', {}, function (g, p, f, x, y, c) {
  var K = p.z, n = p.lean ? 9 : 15, r0 = (5 + 27 * E(Math.min(1, f * 1.5))) * K, i, j, t, a, r, s, xx, yy, h;
  for (j = 0; j < 2; j++) for (i = 0; i < n; i++) {
    t = (i + 1) / n; a = t * 4.4 + j * Math.PI + f * 9; r = r0 * t + 3; xx = x + cos(a) * r; yy = y - 3 + sin(a) * r * 0.6 - t * 5; s = (t < 0.4 ? 5 : t < 0.75 ? 4 : 3) * K; h = s + 2 + sin(f * 30 + i) * 1.5;
    R(g, xx - s / 2 - 1, yy - h + 1, s + 2, h + 2, c[2]); R(g, xx - s / 2, yy - h + 3, s, h - 1, t < 0.4 ? c[3] : c[1]);
  }
  for (i = -1; i <= 1; i++) { h = (18 - Math.abs(i) * 6 + 3 * sin(f * 30 + i)) * K; R(g, x + i * 4 - 3, y + 4 - h - 1, 6, h + 1, c[2]); R(g, x + i * 4 - 2, y + 4 - h, 4, h, i ? c[1] : c[3]); }
  R(g, x - 1, y - 6 * K, 2, 6 * K, c[4]);
});


var TRIDENT = ['10.1.01', '10.1.01', '1011101', '1111111', '0011100', '..010..', '..010..', '..010..', '..010..', '..010..'];
fxdef('namor', ['#f2cf4a', '#1f9a8a', '#8cf0e0'], ['#fff08a', '#2a6fd8', '#c8f6ff'], 'water', 'rise', 'self', {}, function (g, p, f, x, y, c) {
  var K = p.z, n = p.lean ? 9 : 15, r = (8 + 40 * E(f)) * K, i, a, h, xx, yy;
  ring(g, x, y + 4, r, r * 0.45, 2.5, c[2], c[0]);
  for (i = 0; i < n; i++) {
    a = i * T / n; h = 6 + 3 * sin(i * 1.7 + f * 14); xx = x + cos(a) * r; yy = y + 3 + sin(a) * r * 0.45;
    R(g, xx - 2, yy - h, 5, h + 2, c[2]); R(g, xx - 2, yy - h - 1, 5, 2, i % 2 ? c[4] : c[3]);
  }
  stamp(g, TRIDENT, c, x, y - 12 - 12 * E(Math.min(1, f * 2.4)), 2);
});

fxdef('namora', ['#4fd0c8', '#17667a', '#f2cf4a'], ['#7de8ff', '#2440a0', '#fff08a'], 'water', 'back', 'tile', { mark: 1 }, function (g, p, f, x, y, c) {
  var K = p.z, i, t, h, w, yy, q, r;
  if (p.sign) {
    for (i = 4; i >= 0; i--) { t = Math.max(0, f - i * 0.06); w = i ? 4 - i * 0.5 : 5; yy = y - 6 + p.fy0 * (1 - t) - sin(t * 3.14) * 28; blob(g, x + p.fx0 * (1 - t), yy, w + 1, w + 1, c[2]); blob(g, x + p.fx0 * (1 - t), yy, w, w, i ? c[1] : c[4]); }
    return;
  }
  q = E(Math.min(1, f * 2.6)); h = 48 * K * q * (f > 0.7 ? (1 - f) / 0.3 : 1) / 8; r = (6 + f * 24) * K;
  ring(g, x, y + 5, r, r * 0.4, 2, c[4], c[2]);
  for (i = 0; i < 8; i++) {
    w = (12 - i * 0.7) * K + 2 * sin(i * 1.3 + f * 16); yy = y + 5 - h * (i + 1);
    R(g, x - w / 2 - 1, yy, w + 2, h + 1, c[2]); R(g, x - w / 2 + 1, yy, w - 2, h + 1, c[1]);
    if (i % 2) R(g, x - 1 + sin(i + f * 12) * 2, yy, 2, h, c[4]);
  }
  for (i = -2; i <= 2; i++) O(g, x + i * (3 + f * 9), y + 5 - h * 8 - 4 + i * i * (1 + f * 3), 2, 2, i % 2 ? c[3] : c[4], c[2]);
});

fxdef('thing', ['#d8813f', '#8a4a24', '#f2b070'], ['#ff9a4a', '#a8421a', '#ffe0a0'], 'quakeHit', 'hop', 'self', {}, function (g, p, f, x, y, c) {
  var K = p.z, n = p.lean ? 3 : 5, q = E(Math.min(1, f * 2.4)), i, a, r, t, xx, yy, L = (12 + 24 * q) * K;
  for (i = 0; i < n; i++) { a = i * T / n + 0.5; bolt(g, x, y + 5, x + cos(a) * L, y + 5 + sin(a) * L * 0.5, 3, 3, i + 2, c[3], c[0], 1.6); }
  for (i = 0; i < n; i++) {
    a = i * T / n + 1.1; t = Math.min(1, f * 1.3); r = (6 + 24 * t) * K; xx = x + cos(a) * r; yy = y + 3 + sin(a) * r * 0.4 - sin(t * 3.14) * (20 + i % 2 * 9) * K;
    O(g, xx - 3 * K, yy - 2 * K, 6 * K, 5 * K, c[1], c[0]); R(g, xx - 3 * K, yy - 2 * K, 4 * K, 2, c[3]); R(g, xx, yy + K, 3 * K, 2, c[2]); R(g, xx + 3 * K - 2, yy - 2 * K, 2, 2, c[0]); R(g, xx - 3 * K, yy + 3 * K - 2, 2, 2, c[0]);
  }
  if (f < 0.45) {      // 돌주먹: 손가락 마디 네 개
    yy = y - 3 - 18 * (1 - q); O(g, x - 6 * K, yy - 5 * K, 12 * K, 10 * K, c[1], c[0]); R(g, x - 6 * K, yy - 5 * K, 12 * K, 2, c[3]);
    for (i = -1; i <= 1; i++) R(g, x + i * 3 * K - 0.5, yy - 3 * K, 1, 5 * K, c[2]);
    R(g, x - 6 * K, yy + 2 * K, 12 * K, 1, c[2]);
  }
});


var APE = ['..00000..', '.0333330.', '033111330', '031010130', '031111130', '031222130', '.0122210.', '..00000..'];
fxdef('mbaku', ['#8a6a3c', '#5a1c1c', '#f4f0e8'], ['#b0803c', '#a01c1c', '#ffe9a0'], 'shout', 'sink', 'self', {}, function (g, p, f, x, y, c) {
  var K = p.z, j, r, sh = sin(f * 40) * (f < 0.6 ? 1.5 : 0);
  for (j = 0; j < 3; j++) {
    r = (12 + ((f * 1.6 + j / 3) % 1) * 32) * K;
    ring(g, x, y - 9, r, r * 0.8, 2, j % 2 ? c[1] : c[3], c[0], -0.7, 0.7); ring(g, x, y - 9, r, r * 0.8, 2, j % 2 ? c[1] : c[3], c[0], Math.PI - 0.7, Math.PI + 0.7);
  }
  stamp(g, APE, c, x + sh, y - 27 * K, 2);
});

var CAT = ['11.....11', '101...101', '100111001', '100000001', '104000401', '.1000001.', '..10001..', '...111...'];
fxdef('shuri', ['#b06aff', '#5a2aa8', '#7de8ff'], ['#e08aff', '#7a2ad8', '#ffffff'], 'thunder', 'back', 'line', {}, function (g, p, f, x, y, c) {
  var K = p.z, q = E(Math.min(1, f * 2.2)), l = p.reach * q, fl = f > 0.75 ? (1 - f) / 0.25 : 1, w = 5 * K * fl, i, t, xx, yy, s = 6 * K;
  beam(g, x, y - 6, p.dx, p.dy, 6, l, w + 2, c[2]); beam(g, x, y - 6, p.dx, p.dy, 6, l, w, c[1]); beam(g, x, y - 6, p.dx, p.dy, 6, l, Math.max(1, w - 3), c[4]);
  for (i = 0; i < 4; i++) {
    t = ((f * 2.4 + i / 4) % 1) * l; xx = x + p.dx * t; yy = y - 6 + p.dy * t;
    line(g, xx, yy, xx - p.dx * s - p.dy * s, yy - p.dy * s + p.dx * s, 1.4, c[3], c[2]); line(g, xx, yy, xx - p.dx * s + p.dy * s, yy - p.dy * s - p.dx * s, 1.4, c[3], c[2]);
  }
  stamp(g, CAT, c, x + p.dx * (l + 4), y - 6 + p.dy * (l + 4), 2);
});

fxdef('gambit', ['#ff3fb0', '#c8102e', '#ff9fe0'], ['#ff5ad8', '#c8102e', '#fff0a0'], 'emberPop', 'back', 'multi', {}, function (g, p, f, x, y, c) {
  var K = p.z, q = Math.min(1, f * 2.1), i, w, h = 8 * K, xx, yy, t, r, a;
  if (q < 1) {
    for (i = -1; i <= 1; i++) {
      xx = x + p.fx0 * (1 - q) * 0.85 - p.uy * i * 8 * q; yy = y - 6 + p.fy0 * (1 - q) * 0.85 + p.ux * i * 8 * q - sin(q * 3.14) * 5; w = (2 + 4 * Math.abs(cos(f * 22 + i * 2))) * K;
      R(g, xx + p.ux * 6 - 1, yy + p.uy * 6 - 1, 2, 2, c[3]); R(g, xx + p.ux * 10 - 1, yy + p.uy * 10 - 1, 2, 2, c[1]);
      R(g, xx - w / 2 - 2, yy - h / 2 - 2, w + 4, h + 4, c[1]); R(g, xx - w / 2, yy - h / 2, w, h, c[4]); R(g, xx - 1, yy - 1, 2, 3, c[2]);
    }
    return;
  }
  t = (f - 0.476) / 0.524; r = (4 + t * 18) * K;
  blob(g, x, y - 6, 7 * K * (1 - t) + 1, 7 * K * (1 - t) + 1, c[1]); blob(g, x, y - 6, 4.5 * K * (1 - t), 4.5 * K * (1 - t), c[4]);
  ring(g, x, y - 6, r, r * 0.75, 2, c[3], c[1]);
  for (i = 0; i < 6; i++) { a = i * T / 6 + 0.4; O(g, x + cos(a) * (r + 3) - 1, y - 6 + sin(a) * (r + 3) * 0.75 - 1, 2, 2, c[4], c[1]); }
  for (i = -1; i <= 1; i++) O(g, x + i * (5 + t * 9), y - 12 - sin(t * 3.14) * 10 + t * 12, 2, 3, c[4], c[1]);
});


fxdef('kate', ['#a86aff', '#e8423a', '#ffd23f'], ['#d08aff', '#ff5a4a', '#fff36a'], 'arrow', 'back', 'multi', {}, function (g, p, f, x, y, c) {
  var K = p.z, q = Math.min(1, f * 2.4), k = p.n % 4, t = f > 0.42 ? (f - 0.42) / 0.58 : 0, wob = t ? sin(t * 18) * (1 - t) * 3 : 0;
  var hx = x + p.fx0 * (1 - q) * 0.85 + wob * p.ux, hy = y - 6 + p.fy0 * (1 - q) * 0.85 - sin(q * 3.14) * 8 + wob * p.uy, hc = k === 0 ? c[2] : k === 1 ? c[3] : k === 2 ? c[1] : c[4], s = (k === 0 ? 8 : 6) * K, i, a, r;
  line(g, hx + p.ux * 3, hy + p.uy * 3, hx + p.ux * 17, hy + p.uy * 17, 1.4, c[4], c[0]);
  R(g, hx + p.ux * 16 - p.uy * 2 - 1, hy + p.uy * 16 + p.ux * 2 - 1, 2, 2, c[1]); R(g, hx + p.ux * 16 + p.uy * 2 - 1, hy + p.uy * 16 - p.ux * 2 - 1, 2, 2, c[1]);
  if (k === 1) { O(g, hx - 2, hy - s / 2 - 1, 4, s + 2, hc, c[0]); R(g, hx - 2, hy - s / 2 - 1, 4, 2, c[4]); }      // 뚫어뻥은 납작하다
  else { blob(g, hx, hy, s / 2 + 1, s / 2 + 1, c[0]); blob(g, hx, hy, s / 2, s / 2, hc); R(g, hx - s / 4, hy - s / 3, s / 3, 2, c[4]); }
  if (t) for (i = 0; i < 6; i++) {
    a = i * T / 6 + k; r = (4 + t * 15) * K;
    O(g, x + cos(a) * r - 1, y - 6 + sin(a) * r * 0.6 + (k === 2 ? t * t * 14 : -sin(t * 3.14) * 4) - 1, 2, 2, k === 3 ? c[1 + i % 3] : i % 2 ? hc : c[4], c[0]);
  }
});

fxdef('cyclops', ['#ff2a2a', '#8a0f1c', '#ffc0b0'], ['#ff4a3a', '#b0101c', '#fff0e0'], 'fireRoar', 'back', 'line', {}, function (g, p, f, x, y, c) {
  var K = p.up ? 1.6 : 1, q = E(Math.min(1, f * 3)), l = p.reach * q + 6, fl = f > 0.7 ? (1 - f) / 0.3 : 1, w = Math.max(1, (7 + sin(f * 40)) * K * fl), hy = y - 11, i, t, a, r = 5 + 3 * K;
  beam(g, x, hy, p.dx, p.dy, 5, l, w + 4, c[2]); beam(g, x, hy, p.dx, p.dy, 5, l, w, c[1]); beam(g, x, hy, p.dx, p.dy, 5, l, Math.max(1, w - 4), c[3]);
  for (i = 0; i < 4; i++) {
    t = 5 + ((f * 3 + i / 4) % 1) * (l - 5);
    R(g, x + p.dx * t - p.dy * (w / 2 + 3) - 1, hy + p.dy * t + p.dx * (w / 2 + 3) - 1, 3, 2, c[3]); R(g, x + p.dx * t + p.dy * (w / 2 + 3) - 1, hy + p.dy * t - p.dx * (w / 2 + 3) - 1, 3, 2, c[3]);
  }
  for (i = 0; i < 6; i++) { a = i * T / 6 + f * 8; O(g, x + p.dx * l + cos(a) * r - 1, hy + p.dy * l + sin(a) * r - 1, 2, 2, i % 2 ? c[4] : c[1], c[2]); }
  if (!p.up) { O(g, x - 5, hy - 1, 10, 3, GOLD, c[0]); R(g, x - 3, hy, 6, 1, c[1]); }
  else spark(g, x, hy, 4, c[1]);
});

fxdef('yelena', ['#59d8ff', '#1c4a9a', '#d8ff5a'], ['#a0f0ff', '#3a2ad0', '#ffffff'], 'thunder', 'back', 'one', {}, function (g, p, f, x, y, c) {
  var K = p.z, q = Math.min(1, f * 3.2), sd = p.still ? 3 : Math.floor(f * 14), ex = x + p.fx0, ey = y - 7 + p.fy0, hx = ex + (x - ex) * q, hy = ey + (y - 7 - ey) * q, i, a;
  if (f < 0.55) { bolt(g, ex - p.uy * 2, ey + p.ux * 2, hx - p.uy * 2, hy + p.ux * 2, 5, 4 * K, sd, c[2], c[1], 1.4); bolt(g, ex + p.uy * 2, ey - p.ux * 2, hx + p.uy * 2, hy - p.ux * 2, 5, 4 * K, sd + 9, c[2], c[4], 1.4); }
  if (q >= 1) {
    ring(g, x, y - 7, 11 * K, 9 * K, 1.2, c[1], c[2]);
    for (i = 0; i < 4; i++) { a = i * T / 4 + sd; bolt(g, x + cos(a) * 3, y - 7 + sin(a) * 3, x + cos(a + 0.6) * 15 * K, y - 7 + sin(a + 0.6) * 12 * K, 3, 3, sd + i, c[2], i % 2 ? c[4] : c[1], 1.2); }
    O(g, x - 3, y - 9, 2, 4, c[3], c[0]); O(g, x + 1, y - 9, 2, 4, c[3], c[0]);
  }
});


fxdef('shangchi', ['#ffd23f', '#3fa8ff', '#a8741c'], ['#fff08a', '#7de8ff', '#d89a2a'], 'whirl', 'spin', 'self', {}, function (g, p, f, x, y, c) {
  var K = p.z, n = p.lean ? 6 : 10, s = 3.6 * K, i, a, r, xx, yy, out = f > 0.55 ? (f - 0.55) / 0.45 : 0;
  r = (13 + 9 * E(Math.min(1, f * 1.4)) + out * 34) * K;
  for (i = 0; i < n; i++) {
    a = i * T / n + f * (7 - out * 4); xx = x + cos(a) * r; yy = y - 6 + sin(a) * r * 0.5 - (1 - out) * sin(f * 10 + i) * 2;
    R(g, x + cos(a - 0.2) * r - 1, y - 6 + sin(a - 0.2) * r * 0.5 - 1, 3, 3, c[2]);
    ring(g, xx, yy, s, s * 0.85, 1.7, c[1], c[0]);
    R(g, xx - s * 0.7, yy - s * 0.7, 2, 1, c[4]);
  }
});

fxdef('beast', ['#3f7fe0', '#2a4a9a', '#8fc0ff'], ['#5a9aff', '#2a3ad0', '#fff0a0'], 'punch', 'hop', 'multi', {}, function (g, p, f, x, y, c) {
  var K = p.z, q = Math.min(1, f * 2), bx = x + p.fx0 * (1 - q), by = y - 6 + p.fy0 * (1 - q) - sin(q * 3.14) * 22 * K - (q >= 1 ? Math.abs(sin((f - 0.5) * 12)) * 7 * (1 - f) : 0), i, t, a = f * 26, gy;
  for (i = 1; i <= 5; i++) { t = Math.max(0, q - i * 0.07); R(g, x + p.fx0 * (1 - t) - 1, y - 6 + p.fy0 * (1 - t) - sin(t * 3.14) * 22 * K - 1, 3, 3, i % 2 ? c[1] : c[3]); }
  blob(g, bx, by, 6 * K, 6 * K, c[0]); blob(g, bx, by, 5 * K, 5 * K, c[1]);
  O(g, bx + cos(a) * 5 * K - 1, by + sin(a) * 5 * K - 1, 3, 3, c[3], c[2]); O(g, bx - cos(a) * 5 * K - 1, by - sin(a) * 5 * K - 1, 3, 3, c[1], c[2]); R(g, bx + cos(a + 1.6) * 3 * K - 1, by + sin(a + 1.6) * 3 * K - 1, 2, 2, c[3]);
  if (q >= 1) {
    gy = y - 23 * K - sin((f - 0.5) * 6.28) * 2;
    ring(g, x - 4, gy + 2, 3, 3, 1.3, c[4], c[0]); ring(g, x + 4, gy + 2, 3, 3, 1.3, c[4], c[0]); R(g, x - 1, gy + 1, 2, 1, c[4]);
    spark(g, x - 13 * K, y - 12 - f * 8, 2, c[3]); spark(g, x + 13 * K, y - 8 - f * 10, 2, c[3]);
  }
});

fxdef('kurt', ['#3a2f8a', '#1c1848', '#8a7aff'], ['#5a2fb0', '#2a1458', '#d08aff'], 'dark', 'sink', 'multi', { cast: 1, end: 1 }, function (g, p, f, x, y, c) {
  var K = p.z, n = p.lean ? 3 : 5, r = (3 + f * 12) * K, s = Math.max(2, (6 - f * 3) * K), i, a, xx, yy;
  if (!p.sign && f < 0.45) line(g, x - 10 * K, y - 6 + 9 * K, x - 10 * K + 20 * K * Math.min(1, f * 4), y - 6 + 9 * K - 18 * K * Math.min(1, f * 4), 1.6, c[4], c[3]);
  blob(g, x, y - 6 - f * 6, s + 2, s + 2, c[3]); blob(g, x, y - 6 - f * 6, s + 1, s + 1, c[2]);
  for (i = 0; i < n; i++) { a = i * T / n + 1 + p.n; xx = x + cos(a) * r; yy = y - 6 + sin(a) * r * 0.6 - f * 9; blob(g, xx, yy, s, s, i % 2 ? c[1] : c[2]); if (i < 2) R(g, xx - s * 0.5, yy - s * 0.7, s * 0.8, 1.5, c[3]); }
  O(g, x - r - 2, y - 14 - f * 8, 2, 2, GOLD, c[2]); O(g, x + r, y - 2 - f * 12, 2, 2, GOLD, c[2]);
});


fxdef('sue', ['#9fdcff', '#3f8fe0', '#ffffff'], ['#c8f0ff', '#5a7aff', '#fff0a0'], 'shieldUp', 'rise', 'self', { hits: 1, soft: 1 }, function (g, p, f, x, y, c, a0) {
  var K = p.z, small = p.sign === 3, q = E(Math.min(1, f * 2.2)), rx = (small ? 11 : 27) * K * q + 2, ry = rx * 0.88, cy = y - 6;
  g.globalAlpha = a0 * 0.2; blob(g, x, cy, rx, ry, c[1]);
  g.globalAlpha = a0; ring(g, x, cy, rx, ry, small ? 1.3 : 1.8, c[4], c[2]);
  ring(g, x, cy, rx * 0.74, ry * 0.74, small ? 1 : 1.6, c[4], null, 3.5, 4.5);      // 왼쪽 위의 윤
  ring(g, x, cy, rx * 0.8, ry * 0.8, 1, c[1], null, 0.4, 1.1);
  if (!small) { spark(g, x + rx * 0.55, cy - ry * 0.55, 2, c[3]); R(g, x - rx * 0.45, cy - ry * 0.5, 2, 2, c[4]); }
});

fxdef('profx', ['#ff8fe0', '#8a5aff', '#ffe9a0'], ['#ffc0f0', '#5ad8ff', '#ffffff'], 'holy', 'rise', 'self', { hits: 1, soft: 1 }, function (g, p, f, x, y, c, a0) {
  var K = p.z, j, r, t, hy = y - 15;
  if (p.sign === 3) {
    path(g, x + p.ux * 5, hy + p.uy * 5, x + p.ux * 17, hy + p.uy * 17, 4, 2, f * 8 % 2 < 1 ? c[2] : c[1]);
    ring(g, x, hy - 3, 6 * K, 2.5 * K, 1.4, c[1], c[2]); R(g, x - 1, hy - 4, 2, 2, c[4]);
    return;
  }
  for (j = 0; j < 3; j++) { t = (f * 1.5 + j / 3) % 1; r = t * 38 * K + 3; g.globalAlpha = a0 * (1 - t * 0.7); ring(g, x, hy, r, r * 0.62, 1.8, j % 2 ? c[2] : c[1], c[0]); }
  g.globalAlpha = a0; O(g, x - 2, hy - 2, 4, 4, c[4], c[2]); spark(g, x, hy, 4 + Math.round(sin(f * 20)), c[3]);
});

var HAT = ['...00000...', '..0111110..', '..0111110..', '..0222220..', '01111111110', '.000000000.'], NOTE = ['..0000', '..0330', '..0300', '..030.', '00030.', '03330.', '0000..'];
fxdef('peggy', ['#d8322c', '#2a3a6a', '#ffd23f'], ['#ff4a5a', '#3a2a6a', '#ffb0d0'], 'shout', 'rise', 'self', { hits: 1, soft: 1 }, function (g, p, f, x, y, c) {
  var K = p.z, i, a, r, q;
  if (p.sign === 3) {
    stamp(g, NOTE, c, x + sin(f * 7 + p.n) * 3, y - 22 - f * 12, 2);
    return;
  }
  q = E(Math.min(1, f * 3)); r = (10 + f * 26) * K;
  for (i = 0; i < 8; i++) { a = i * T / 8 + 0.39; line(g, x + cos(a) * (r - 6), y - 6 + sin(a) * (r - 6) * 0.6, x + cos(a) * r, y - 6 + sin(a) * r * 0.6, 1.5, c[3], c[0]); }
  stamp(g, HAT, c, x, y - 24 - 14 * (1 - q) - Math.abs(sin(f * 9)) * 3 * (1 - f), 2);
});


fxdef('reed', ['#4f8fe8', '#1f3f8a', '#f2c8a0'], ['#6ab8ff', '#2a2ad0', '#fff0d0'], 'swoosh', 'back', 'tile', { mark: 1 }, function (g, p, f, x, y, c) {
  var K = p.z, i, t, q, rx, xx, yy, ax, ay, j;
  if (p.sign) {
    q = E(f); ax = x + p.fx0; ay = y - 7 + p.fy0;
    for (i = 1; i <= 7; i++) { t = i / 7 * q; xx = x + p.fx0 * (1 - t); yy = y - 7 + p.fy0 * (1 - t) + sin(t * 9 + f * 10) * 3 * (1 - t); line(g, ax, ay, xx, yy, 3, c[1], c[2]); ax = xx; ay = yy; }
    O(g, xx - 3, yy - 3, 6, 6, c[3], c[0]); R(g, xx - p.ux * 5 - 1, yy - p.uy * 5 - 3, 2, 2, c[3]); R(g, xx - p.ux * 5 - 1, yy - p.uy * 5 + 1, 2, 2, c[3]);
    return;
  }
  line(g, x + p.fx0 * 0.8, y - 7 + p.fy0 * 0.8, x + p.ux * 14, y - 7 + p.uy * 14, 3, c[1], c[2]);
  rx = (24 - 13 * E(Math.min(1, f * 2.2))) * K;
  for (j = 0; j < 3; j++) { ring(g, x, y + 3 - j * 7, rx, rx * 0.4, 3, c[1], c[2]); ring(g, x, y + 2 - j * 7, rx, rx * 0.4, 1, c[4], null, f * 5 + j, f * 5 + j + 1.2); }
  O(g, x - 3, y - 21, 6, 6, c[3], c[0]); R(g, x - 3, y - 21, 6, 2, c[4]);
});

fxdef('magneto', ['#d85ad8', '#7a2ab0', '#b8c2d4'], ['#ff6ab0', '#c82a5a', '#d8e0f0'], 'thunder', 'rise', 'self', {}, function (g, p, f, x, y, c, a0) {
  var K = p.z, n = p.lean ? 6 : 10, lift = E(Math.min(1, f * 2)), out = f > 0.6 ? (f - 0.6) / 0.4 : 0, i, a, r, xx, yy, v, w, h;
  g.globalAlpha = a0 * 0.8;
  for (i = 0; i < 2; i++) { r = (10 + i * 8 + sin(f * 12) * 1.5) * K; ring(g, x - r, y - 8, r, r * 1.35, 1.5, i ? c[2] : c[1], c[0]); ring(g, x + r, y - 8, r, r * 1.35, 1.5, i ? c[2] : c[1], c[0]); }
  g.globalAlpha = a0;
  for (i = 0; i < n; i++) {
    a = i * T / n + f * 1.5 * (i % 2 ? 1 : -1); r = (14 + hs(i, 7) * 14 + out * out * 46) * K; v = i % 3;
    xx = x + cos(a) * r; yy = y + 2 - lift * (10 + hs(i, 3) * 18) + sin(a) * r * 0.35 + sin(f * 9 + i) * 1.5;
    w = v === 0 ? 2 : v === 1 ? 6 : 4; h = v === 0 ? 7 : v === 1 ? 2 : 4;
    R(g, xx - 1, yy - 1, w + 2, h + 2, c[0]); R(g, xx, yy, w, h, c[3]); R(g, xx + (v === 0 ? 1 : 0), yy + (v === 0 ? 0 : h / 2), v === 0 ? 1 : w, v === 0 ? h : h / 2, STEEL); R(g, xx, yy, 1, 1, c[4]);
  }
});

fxdef('sentry', ['#ffd23f', '#e8862a', '#fff3b0'], ['#fff08a', '#ffb02a', '#ffffff'], 'holy', 'back', 'one', {}, function (g, p, f, x, y, c) {
  var K = p.z, q = Math.min(1, f * 2.8), t = f > 0.36 ? (f - 0.36) / 0.64 : 0, r = (5 + t * 6) * K, i, a, rr, sx, sy;
  if (!t) {
    sx = x + p.fx0 * (1 - q); sy = y - 7 + p.fy0 * (1 - q);
    for (i = 1; i <= 5; i++) R(g, sx + p.ux * i * 5 - 1, sy + p.uy * i * 5 - 1, 3, 3, i % 2 ? c[1] : c[2]);
    O(g, sx - 4 * K, sy - 4 * K, 8 * K, 8 * K, c[1], c[2]); R(g, sx - 4 * K, sy - 4 * K, 8 * K, 2, c[4]);
    return;
  }
  blob(g, x + 6 + t * 4, y - 3, r + 4 + sin(f * 30), r + 5 + sin(f * 30), c[0]);      // 그늘
  R(g, x + 5 + t * 4, y - 6, 2, 1, c[1]); R(g, x + 9 + t * 4, y - 6, 2, 1, c[1]);      // 그늘의 두 눈
  rr = r + 4 + t * 9;
  for (i = 0; i < 8; i++) { a = i * T / 8 + f * 2; line(g, x + cos(a) * (r + 2), y - 7 + sin(a) * (r + 2), x + cos(a) * rr, y - 7 + sin(a) * rr, i % 2 ? 1.2 : 2, i % 2 ? c[4] : c[1], c[2]); }
  blob(g, x, y - 7, r + 1.5, r + 1.5, c[2]); blob(g, x, y - 7, r, r, c[1]); blob(g, x, y - 7, r * 0.5, r * 0.5, c[4]);
});


var IRON = ['.0000000.', '033333330', '033333330', '031131130', '033333330', '033030330', '030303030', '.0333330.', '..00000..'];
fxdef('doom', ['#4dff6a', '#0f6a2a', '#aab4c4'], ['#a8ff5a', '#1a8a1a', '#e8eef8'], 'thunderBig', 'rise', 'tile', { mark: 1 }, function (g, p, f, x, y, c) {
  var K = p.z, sd = p.still ? 2 : Math.floor(f * 12), j, r;
  if (p.sign) {
    ring(g, x, y + 4, 22 * K, 9 * K, 1.6, c[1], c[2]);
    stamp(g, IRON, c, x, y - 34 * K + 4 * sin(f * 3.14), 2);
    return;
  }
  r = (8 + f * 24) * K; ring(g, x, y + 4, r, r * 0.42, 2.2, c[1], c[2]);
  for (j = -1; j <= 1; j++) if ((sd + j + 3) % 3) bolt(g, x + j * 15 * K + (hs(j, sd) - 0.5) * 10, y - 80, x + j * 11 * K, y + 3, 6, 6, sd * 3 + j, c[2], j ? c[1] : c[4], j ? 1.6 : 2.2);
  for (j = -1; j <= 1; j++) spark(g, x + j * 11 * K, y + 2, 3, c[1]);
});

fxdef('mystique', ['#3f7fe8', '#1c3566', '#ffd23f'], ['#5aa8ff', '#c8322c', '#fff36a'], 'dark', 'back', 'one', { ghost: 'at' }, function (g, p, f, x, y, c) {
  var K = p.z, s = 3 * K, i, j, ph, w, q;
  if (f < 0.82) for (j = 0; j < 6; j++) for (i = 0; i < 5; i++) {      // 뒤집힌 비늘은 그대로 남아 몸을 덮는다
    ph = f * 3 - (i + j) * 0.09; if (ph <= 0) continue;
    w = ph >= 1 ? s : Math.abs(cos(ph * 3.14)) * s; if (w < 0.6) continue;
    R(g, x + (i - 2.5) * s + (s - w) / 2, y - 7 - 3 * s + j * s, w, s - 0.5, ph < 0.5 ? c[4] : (i + j) % 4 === 3 ? c[2] : c[1]);
  }
  if (f > 0.25 && f < 0.82) { O(g, x - 5, y - 7 - 2 * s, 4, 2, c[3], c[0]); O(g, x + 2, y - 7 - 2 * s, 4, 2, c[3], c[0]); }
  if (f > 0.62) { q = Math.min(1, (f - 0.62) * 5); line(g, x - 11 * K, y - 6 - 9 * K, x - 11 * K + 22 * K * q, y - 6 - 9 * K + 18 * K * q, 1.8, c[4], c[1]); }
});

fxdef('ghost', ['#bfefff', '#6a6a8a', '#ffffff'], ['#ffffff', '#8a7aff', '#d8c8ff'], 'dark', 'back', 'line', { ghost: 'line' }, function (g, p, f, x, y, c) {
  var K = p.z, n = p.lean ? 2 : 3, sd = p.still ? 1 : Math.floor(f * 16), i, t, ph, jx, l, xx, yy, col;
  for (i = 0; i < 6; i++) O(g, x + p.dx * p.reach * i / 6, y - 6 + p.dy * p.reach * i / 6, 3, 1, c[1], c[2]);
  for (i = 0; i < n; i++) {
    t = (i + 1) / n; ph = f * 1.8 - t * 0.7; if (ph <= 0 || ph >= 1) continue;
    jx = Math.round((hs(i, sd) - 0.5) * 5); l = p.reach * t; xx = Math.round(x + p.dx * l) + jx; yy = Math.round(y - 6 + p.dy * l); col = (i + sd) % 2 ? c[1] : c[3];
    hollow(g, xx - 4 * K + 1, yy - 13 * K + 1, 8 * K, 8 * K, c[0]); hollow(g, xx - 5 * K + 1, yy - 5 * K + 1, 10 * K, 12 * K, c[0]);
    hollow(g, xx - 4 * K, yy - 13 * K, 8 * K, 8 * K, col); hollow(g, xx - 5 * K, yy - 5 * K, 10 * K, 12 * K, col);
    R(g, xx - 8 * K - jx * 2, yy - 9 + (sd + i) % 5 * 3, 16 * K, 1, c[4]);
  }
});
})();






var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, H = DS.WI_FXH;
if (!X || !X.reg || !H || !DS.WI_PARODY_IDS) return;
var R = H.rect, W = '#fffff1', K = '#1b1626', PI = Math.PI, T = PI * 2;
var sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, rnd = Math.round, hs = X.hs, ease = X.ease;
function u01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }

function B(g, x, y, w, h, col) { R(g, x-1, y-1, w+2, h+2, K); R(g, x, y, w, h, col); }
function spark(g, x, y, r, col) { R(g, x-r, y, r*2+1, 1, col); R(g, x, y-r, 1, r*2+1, col); R(g, x-1, y-1, 3, 3, W); }
function ring(g, x, y, rx, ry, n, w, col, ph) {
  for (var i = 0; i < n; i++) { var a = i*T/n + (ph || 0); R(g, x+cos(a)*rx-w/2, y+sin(a)*ry-w/2, w, w, col); }
}
function dots(g, x0, y0, x1, y1, n, w, col) {
  for (var i = 0; i < n; i++) { var t = n > 1 ? i/(n-1) : 0; R(g, x0+(x1-x0)*t-w/2, y0+(y1-y0)*t-w/2, w, w, col); }
}

function stamp(g, rows, c, x, y, z, flip) {
  var dx = flip ? -z : z, left = x - rows[0].length*dx/2, top = y - rows.length*z/2;
  for (var i = 0; i < rows.length; i++) {
    var row = rows[i];
    for (var j = 0, k; j < row.length; j = k) {
      for (k = j+1; k < row.length && row[k] === row[j]; k++) {}
      if (row[j] !== '.') R(g, flip ? left+k*dx : left+j*dx, top+i*z, (k-j)*z, z, c[row.charCodeAt(j)-48]);
    }
  }
}
var FIST = ['.0000000.','050505050','055555550','055555550','000000550','055550550','.0222220.','.0000000.'];
var HEART = ['.00.00.','0330330','0333330','.03330.','..030..','...0...'];
var EYE = ['..0000000..','.443303344.','44333333344','43333033334','44303330344','.443333344.','..0000000..'];
var BOAR = ['00.....00','050000050','055555550','053555350','055555550','405666504','405060504','.0066600.'];
var DOLL = ['..00000..','.0000000.','005555500','0.50505.0','0.55555.0','..55355..','...111...','..31113..'];
var WHALE = ['00....00000..','010.001111100','0110111111010','.011111111110','..0144444410.','...00444400..','.....0000....'];
var HORNS = ['3.....3','33...33','.30003.','.01110.','.05550.','0011100','0111110','0111110','.01110.','.01.10.'];
var GLOVE = ['.0.0.0.','0303030','0303030','0333330','0353630','0337330','0333330','.03330.','.00000.'];
var FLAG = ['000000000','024242420','022242220','024444420','022444220','022242220','022242220','024444420','022222220','00.000.00'];
var BUTT = ['.0333330.','005555500','055505550','055505550','055505550','.0550550.','..00.00..'];
var MOON = ['..0000.','.01100.','0110...','0110...','0110...','.01100.','..0000.'];
var POCKET = ['000000000','044444440','044444440','.0444440.','..00000..'];
var SKULL = ['.00000.','0111110','0101010','0111110','.01010.','.00000.'];


function guest(id, cols, sound, pose, target, draw, soft) {
  var ink = [K, cols[0], cols[1], cols[2], W].concat(cols.slice(4)), hot = ink.slice(), name = 'wi_guest_' + id;
  hot[1] = cols[3];
  X.kind(name, { L: 1, draw: function (g, p, f, time, view, x, y) {
    g.globalAlpha = X.env(f, .08, .23);
    draw(g, p, p.still ? .48 : f, x, y, p.up ? 1.3 : 1, p.up ? hot : ink);
    g.globalAlpha = 1;
  } });
  function emit(c, x, y, up, i) {
    c.fx(name, { x: x, y: y, up: up, still: c.calm, lean: c.lite, dx: c.dx, dy: c.dy, bx: (c.ux-x)*16, by: (c.uy-y)*16,
      reach: max(1, c.tiles.length)*16-2, beat: i, dur: up ? 1.07 : .87 });
  }
  function cast(c, up) {
    c.dim(up ? 1.3 : .92).castPose(ink[1]).light(c.ux, c.uy, 29, ink[1], .55, .46);
    if (!c.calm) c.pose(pose, .36, up ? 5 : 3);
  }
  function beat(c, i, last, up) {
    var own = target === 'self' || target === 'line', x = own ? c.ux : c.cx, y = own ? c.uy : c.cy, col = up ? hot[1] : ink[1];
    if (target === 'multi' && c.tiles.length) c.each(function (tx, ty, j) { emit(c, tx, ty, up, i+j); }, 5);
    else emit(c, x, y, up, i);
    c.light(x, y, up ? 43 : 32, col, .7, .55).boom(sound);
    if (last && !soft) c.shake(up ? .26 : .15).stop(up ? .05 : .025);
    if (up && last) c.wash(col, .07, .5);
    c.hits(function (tx, ty) { c.burst(tx, ty-.3, [col, ink[3], W], up ? 7 : 4, { spd: 36, up: 20, life: .42 }); }, c.lite ? 4 : 8);
  }
  ['', '_x'].forEach(function (suffix) {
    var sid = 'w_' + id + suffix, up = !!suffix;
    if (!DS.SKILLS[sid]) return;
    X.reg(sid, { tier: up ? 5 : 4, guest: id,
      cast: function (c) { H.con(c); cast(c, up); },
      beat: function (c, i, last) { beat(c, i, last, up); } });
  });
}



guest('nupi', ['#ffd24a','#2f4fa8','#e8443c','#fff09a','#f2c79a'], 'quakeHit', 'hop', 'self', function (g,p,f,x,y,s,c) {
  var q = u01(f*3.4), e = ease(u01((f-.28)/.72)), r = 34*s*e;
  if (f > .28) { ring(g,x,y+4,r,r*.45,16,2,c[1],0); ring(g,x,y+4,r*.6,r*.27,8,2,W,.4); }
  stamp(g,FIST,c,x+p.dx*9,y-7-56*(1-q)*(1-q),s > 1 ? 3 : 2);
  if (f > .32) stamp(g,HEART,c,x+p.dx*9+14*s,y-27-10*e,1);
});

guest('soro', ['#58d67c','#1f6a3e','#e8e0c8','#b6ff9a'], 'slash', 'back', 'line', function (g,p,f,x,y,s,c) {
  var L = min(78,p.reach)+6, n = p.lean ? 7 : 10, hz = abs(p.dx) >= abs(p.dy), seg = Math.ceil(L/(n-1))+1;
  for (var k = 0; k < 3; k++) {
    var q = u01((f-k*.13)*4.5), w0 = k === 2 ? 0 : (k ? 17 : -17)*s;
    for (var i = 0; i < n && i <= q*(n-1); i++) {
      var u = i/(n-1), l = u*L, w = w0*(1-2*u), th = 1+rnd(sin(u*PI)*(s > 1 ? 3 : 2));      // 가운데가 두꺼운 칼자국
      var xx = x+p.dx*l-p.dy*w, yy = y-5+p.dy*l+p.dx*w;
      if (hz) { R(g,xx-seg/2,yy-th/2-1,seg,th+2,k === 2 ? c[2] : c[1]); R(g,xx-seg/2,yy-th/2,seg,th,W); }
      else { R(g,xx-th/2-1,yy-seg/2,th+2,seg,k === 2 ? c[2] : c[1]); R(g,xx-th/2,yy-seg/2,th,seg,W); }
    }
    if (q >= 1) spark(g,x+p.dx*L+p.dy*w0,y-5+p.dy*L-p.dx*w0,3,W);
  }
});

guest('sanji', ['#ff7a2a','#b8281c','#ffe45c','#6ad8ff','#3a3a5a'], 'fireRoar', 'spin', 'self', function (g,p,f,x,y,s,c) {
  var d = p.dx < 0 ? -1 : 1, a = -1.2+d*T*1.2*ease(f), r = 21*s, n = p.lean ? 8 : 13, j;
  for (j = n; j >= 1; j--) {
    var b = a-d*j*.24, h = max(2,rnd((n+2-j)*(1+.3*sin(f*30+j))*s*.8)), xx = x+cos(b)*r, yy = y+2+sin(b)*r*.55;
    R(g,xx-2,yy-h,4,h,c[1]); R(g,xx-1,yy-h+2,2,max(1,h-3),c[3]);
  }
  for (j = 1; j <= 5; j++) R(g,x+cos(a)*r*j/5-1,y-3+sin(a)*r*.55*j/5-1,3,3,c[5]);
  B(g,x+cos(a)*r-2,y-3+sin(a)*r*.55-2,4,3,c[3]);
});

guest('narutto', ['#e0342c','#4a1a4a','#e0342c','#ff5a8a'], 'dark', 'sink', 'tile', function (g,p,f,x,y,s,c) {
  var grow = u01(f*3), n = p.lean ? 3 : 5, j;
  for (j = -3; j <= 3; j++) {
    var h = max(2,rnd((7-abs(j)*1.6)*3*s*grow*(1+.25*sin(f*26+j*2))));
    R(g,x+j*4-2,y+5-h-2,4,3,c[1]); R(g,x+j*4-2,y+5-h,4,h,c[2]);
  }
  for (j = 0; j < n; j++) {
    var a = j*T/n+.5, r = 8+36*f*s, xx = x+cos(a)*r, yy = y-12+sin(a)*r*.6-f*10, w = sin(f*40+j*2) > 0 ? -2 : 1;
    R(g,xx-4,yy+w,3,2,c[2]); R(g,xx+2,yy+w,3,2,c[2]); R(g,xx-1,yy,3,3,c[2]); R(g,xx,yy+1,1,1,c[1]);
  }
  if (f > .08) stamp(g,EYE,c,x,y-31*s,2);
  else R(g,x-10,y-31*s,20,2,c[1]);
});

guest('ribawi', ['#cfe8dc','#2a5f3f','#f4f1e6','#9affc0','#4a8b5c'], 'whirl', 'spin', 'multi', function (g,p,f,x,y,s,c) {
  var a = f*T*2.6+p.beat, r = 15*s, j;
  if (f < .5) dots(g,x+p.bx*.85,y+p.by*.85-8,x,y-6,4,1,c[3]);
  for (var k = 0; k < 2; k++) {
    var b = a+k*PI;
    if (!p.lean) for (j = 1; j <= 4; j++) R(g,x+cos(b-j*.3)*r-1,y-6+sin(b-j*.3)*r*.6-1,3,3,c[5]);
    for (j = 1; j <= 5; j++) R(g,x+cos(b)*r*j/5-1,y-6+sin(b)*r*.6*j/5-1,3,3,j > 3 ? W : c[1]);
  }
});

guest('taku', ['#f7d250','#4a4a58','#f4f4ee','#fff6b0'], 'swoosh', 'back', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.5)), L = min(94,p.reach), i, fx = x+p.dx*L*q, fy = y-3+p.dy*L*q;
  for (i = 0; i < 10; i++) {
    var l = L*q*i/9, w = sin(i/9*PI)*9*s, xx = x+p.dx*l-p.dy*w, yy = y+3+p.dy*l+p.dx*w;
    R(g,xx-p.dy*3,yy-p.dx*3,2,2,c[2]); R(g,xx+p.dy*3,yy+p.dx*3,2,2,c[2]);
  }
  for (i = 0; i < 6; i++) {
    var t = (i+1)/7, m = rnd(3+f*4*s);
    R(g,x+p.dx*L*q*t-p.dy*sin(t*PI)*9*s-m/2,y-2+p.dy*L*q*t-f*10*t-m/2,m,m,i%2 ? c[3] : '#c8ccd8');
  }
  R(g,fx+p.dx*9-p.dy*3-1,fy+p.dy*9-p.dx*3-1,3,3,c[1]); R(g,fx+p.dx*9+p.dy*3-1,fy+p.dy*9+p.dx*3-1,3,3,c[1]);
  B(g,fx-5,fy-4,10,6,W); R(g,fx-5,fy-1,10,2,K);
  B(g,fx-2,fy-10,5,4,c[3]);
});

guest('tanjiru', ['#8fb0e8','#3a4a6a','#6ad0ff','#c8e0ff','#8a94b0','#e0a090'], 'charge', 'back', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.4)), L = min(84,p.reach), l = L*q, j, k;
  for (j = 0; j < 3; j++) {
    var b = l-12-j*10; if (b < 0) continue;
    for (k = 0; k < 3; k++) {
      var w = (k+1)*3*s, bx = x+p.dx*(b-k*3), by = y-5+p.dy*(b-k*3);
      R(g,bx-p.dy*w-1,by+p.dx*w-1,3,3,k ? c[1] : W); R(g,bx+p.dy*w-1,by-p.dx*w-1,3,3,k ? c[1] : W);
    }
  }
  for (j = 0; j < 5; j++) R(g,x+p.dx*l*j/5+sin(j*3)*3,y+4+p.dy*l*j/5-f*6,3,2,'#c8b090');
  stamp(g,BOAR,c,x+p.dx*l,y-7+p.dy*l+sin(f*30)*1.5,s > 1 ? 3 : 2);
});

guest('youngi', ['#f39a2e','#a8322c','#e8342c','#ffb84a','#f6d8b8','#58d67c'], 'shout', 'sink', 'self', function (g,p,f,x,y,s,c) {
  var red = f > .34, r = 46*s, hx = x, hy = y-38*s, q = u01((f-.34)/.5);
  ring(g,x,y+4,r,r*.5,p.lean ? 12 : 20,2,red ? c[3] : c[6],f*.6);
  stamp(g,DOLL,c,hx,hy,2,!red);
  if (red) {
    R(g,hx-3,hy-2,2,2,c[3]); R(g,hx+1,hy-2,2,2,c[3]);
    dots(g,hx,hy+2,x+(q*2-1)*r,y+4,8,2,c[3]);
  }
});

guest('dokkaebi', ['#8ad4ff','#3c5a9a','#e8d9a0','#d8f4ff'], 'heal', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var up = 8*ease(u01(f*2)), top = y-36*s-up, n = p.lean ? 7 : 14, i;
  for (i = 0; i < n; i++) {
    var xx = x+(hs(i,3)-.5)*124*s, yy = y-54+((f*.8+hs(i+9,3))%1)*62;
    R(g,xx-1,yy-1,3,3,c[1]); R(g,xx,yy,1,1,W);
  }
  for (i = 0; i < 6; i++) { var h = rnd(3+2*sin(f*24+i*1.7)); R(g,x+(i%2 ? 2 : -4),top+3+i*4-h,2,h,c[1]); }
  B(g,x-1,top,3,26,'#dfe6f4'); B(g,x-4,top+26,9,2,c[3]); R(g,x-1,top+28,3,5,c[2]);
}, true);

guest('youngu', ['#4f9be8','#27447a','#a8e4ff','#7ad0ff'], 'water', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  var d = p.dx < 0 ? -1 : 1, wx = x+d*(f-.5)*38*s, wy = y-8-sin(f*PI)*30*s, i;
  for (i = 0; i < 12; i++) R(g,x-28*s+i*4.8*s,y+5+rnd(sin(i*.9+f*12)*2),3,2,i%2 ? c[3] : c[1]);
  for (i = -2; i <= 2; i++) {
    var e = f < .5 ? -1 : 1, h = rnd((6-abs(i)*2)*3*s*sin(u01(f < .5 ? f*2.6 : (f-.5)*2.6)*PI));
    if (h > 0) { R(g,x+d*e*19*s+i*3-1,y+5-h,3,h,c[3]); R(g,x+d*e*19*s+i*3-1,y+5-h,3,2,W); }
  }
  stamp(g,WHALE,c,wx,wy,s > 1 ? 3 : 2,d < 0);
  if (f > .3 && f < .7) for (i = 0; i < 3; i++) R(g,wx+d*8+(i-1)*3,wy-12*s-i%2*3-f*6,2,2,W);
});



guest('stibu', ['#e0443c','#1c3566','#3f7fe0','#ff6a5a'], 'shieldSlam', 'back', 'line', function (g,p,f,x,y,s,c) {
  var q = sin(u01(f*1.15)*PI), L = min(80,p.reach), sx = x+p.dx*L*q, sy = y-6+p.dy*L*q, i, yy, w;
  for (i = 1; i <= 8; i++) R(g,sx-p.dx*i*5*(f < .5 ? 1 : -1)-1,sy-p.dy*i*5*(f < .5 ? 1 : -1)-1,2,2,i%2 ? c[3] : W);
  var rr = [rnd(7*s),rnd(6*s),rnd(4*s),rnd(2*s)], cc = [K,c[1],W,c[3]];
  for (i = 0; i < 4; i++) for (yy = -3; yy < 3; yy++) {
    var h = rr[i]/3, m = (yy+.5)*h;
    w = rnd(Math.sqrt(max(0,rr[i]*rr[i]-m*m)));
    if (w > 0) R(g,sx-w,sy+rnd(yy*h),w*2,Math.ceil(h),cc[i]);
  }
  R(g,sx-1,sy-1,2,2,W);
  if (q > .93) spark(g,sx+p.dx*8,sy+p.dy*8,4,W);
});

guest('toni', ['#8fe8ff','#a8322c','#f2c84a','#ffe98a'], 'zap', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var q = u01(f*5), sx = x+p.bx, sy = y+p.by-7, w = rnd((f < .6 ? 5 : 3)*s), n = p.lean ? 8 : 12, i, r = 22*s*ease(f);
  ring(g,x,y+3,r,r*.5,12,2,c[1],f);
  for (i = 0; i < n; i++) {
    var t = i/(n-1)*q, xx = sx+(x-sx)*t, yy = sy+(y-5-sy)*t;
    R(g,xx-w/2,yy-w/2,w,w,c[1]); R(g,xx-1,yy-1,w > 3 ? 3 : 2,w > 3 ? 3 : 2,W);
  }
  ring(g,sx,sy,5,5,8,2,c[3],-f*8);
  if (q >= 1) spark(g,x,y-5,rnd(6*s),W);
});

guest('hunk', ['#7ad84a','#7a4fa8','#c8a070','#b8ff6a','#6cc24a'], 'quakeHit', 'hop', 'self', function (g,p,f,x,y,s,c) {
  var q = u01(f*4), e = ease(u01((f-.22)/.5)), i, j;
  if (f > .22) for (i = 0; i < 6; i++) {
    var a = i*T/6+.4;
    for (j = 1; j <= 4; j++) {
      var r = (5+j*7.5*s)*e, k = (hs(i*7+j,5)-.5)*.5;
      R(g,x+cos(a+k)*r-1,y+5+sin(a+k)*r*.5-1,j < 3 ? 3 : 2,2,j === 1 ? W : c[1]);
    }
    if (!p.lean && i%2) { var t = u01((f-.22)/.6); B(g,x+cos(a+.5)*(10+24*t)*s-1,y+2+sin(a+.5)*8-sin(t*PI)*22*s,3,3,c[3]); }
  }
  if (f < .6) { stamp(g,FIST,c,x-12*s,y-6-40*(1-q)*(1-q),2); stamp(g,FIST,c,x+12*s,y-6-40*(1-q)*(1-q),2); }
});

guest('rokki', ['#4fc46a','#1f4a2a','#e8c64a','#8affa8','#e8d0b0'], 'dark', 'back', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2.2)), a0 = g.globalAlpha, i;
  for (var d = -1; d <= 1; d += 2) {
    var xx = x+d*(6+13*q)*s, yy = y-8;
    if (f < .62) {
      g.globalAlpha = a0*(.62+.38*sin(f*34+d));
      stamp(g,HORNS,c,xx,yy,s > 1 ? 3 : 2,d < 0);
      g.globalAlpha = a0;
    } else for (i = 0; i < 9; i++) {
      var t = (f-.62)/.38;
      R(g,xx+(hs(i,d+3)-.5)*14+d*t*10,yy-9+i*2-t*16*hs(i+4,2),3,2,i%3 ? c[1] : c[3]);
    }
    spark(g,xx-d*9,yy+2,2,c[3]);
  }
});

guest('klintu', ['#b07ae8','#2c2238','#e8d2a0','#ff7ab0'], 'arrow', 'back', 'multi', function (g,p,f,x,y,s,c) {
  var m = Math.sqrt(p.bx*p.bx+p.by*p.by) || 1, ax = p.bx/m, ay = p.by/m-.9, q = u01((f-(p.beat%5)*.05)*5), r = rnd((13-7*q)*s), i;
  var hx = x+ax*30*(1-q), hy = y-3+ay*30*(1-q);
  R(g,x-r-3,y+2,4,1,c[1]); R(g,x+r,y+2,4,1,c[1]); R(g,x,y+2-r*.5-2,1,3,c[1]); R(g,x,y+2+r*.5,1,3,c[1]);
  if (!p.lean) ring(g,x,y+2,r,r*.5,6,1,c[1],f*3);
  if (q > 0) {
    for (i = 1; i <= 6; i++) R(g,hx+ax*i*2+(q >= 1 ? sin(f*40)*i*.2 : 0),hy+ay*i*2,2,2,i > 4 ? c[1] : c[3]);
    B(g,hx-1,hy-1,2,2,W);
    if (q >= 1 && f < .7) spark(g,x,y-3,3,c[1]);
  }
});

guest('pito', ['#f4f4f0','#2f4fa8','#e0342c','#fff4b0'], 'hook', 'hop', 'self', function (g,p,f,x,y,s,c) {
  var r = 46*s*ease(u01(f*2.2)), ry = r*.55, i, j, k, a, a2, cy = y+4, n = p.lean ? 2 : 3;
  R(g,x-r,cy,rnd(r*2),1,c[1]); R(g,x,cy-ry,1,rnd(ry*2),c[1]);      // 곧은 살은 한 번에
  for (i = 0; i < 4; i++) {      // 비낀 살은 짧은 가로줄 넷으로 계단처럼
    a = i*T/4+T/8;
    for (j = 0; j < 4; j++) R(g,x+cos(a)*r*(j+.5)/4-r/9,cy+sin(a)*ry*(j+.5)/4,rnd(r/4.5)+1,1,c[1]);
  }
  for (k = 1; k <= 2; k++) for (i = 0; i < 8; i++) {      // 살 사이를 잇는 줄. 안으로 조금 처진다
    a = i*T/8; a2 = a+T/8;
    for (j = 0; j < n; j++) {
      var t = (j+.5)/n, m = r*k/2*(1-.12*sin(t*PI));
      R(g,x+(cos(a)*(1-t)+cos(a2)*t)*m-1,cy+(sin(a)*(1-t)+sin(a2)*t)*m*.55-1,2,2,k > 1 ? W : c[1]);
    }
  }
  B(g,x-2,cy-2,4,4,c[3]); R(g,x-1,cy-1,2,2,c[2]);
});

guest('grut', ['#8ad85a','#6a4a2c','#ffe98a','#c8ff7a'], 'heal', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2)), i, j;
  for (i = -2; i <= 2; i++) {
    var h = (22+(2-abs(i))*8)*s*q, xx = x+i*14*s, m = max(1,rnd(h/5));
    for (j = 0; j < 5; j++) R(g,xx+rnd(sin(j*.9+i+f*3)*2)-1,y+6-(j+1)*m,3,m,c[2]);
    if (q > .5) { B(g,xx-5,y+6-m*3,4,3,c[1]); B(g,xx+3,y+6-m*4.5,4,3,c[1]); }
  }
  if (q > .4) { R(g,x-2,y+6-rnd(38*s*q)+4,1,2,K); R(g,x+2,y+6-rnd(38*s*q)+4,1,2,K); }
  for (i = 0; i < (p.lean ? 4 : 8); i++) {
    var t = (f+hs(i,7))%1;
    R(g,x+(hs(i+2,7)-.5)*70*s+sin(f*6+i)*3,y-t*44*s,2,2,i%2 ? c[3] : W);
  }
}, true);

guest('toru', ['#ff9a2a','#a8481c','#ffe07a','#ffd24a'], 'runeTick', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  var r = 18*s*ease(u01(f*2.5)), cy = y-12, i, j, a;
  ring(g,x,cy,r+2,r+2,16,2,c[2],f*6+.2);      // 어두운 테. 밝은 바닥에서도 고리가 읽힌다
  ring(g,x,cy,r,r,16,3,c[1],f*6);
  ring(g,x,cy,r*.62,r*.62,10,2,c[3],-f*8);
  if (!p.lean) for (i = 0; i < 4; i++) {
    a = i*T/4+f*2;
    dots(g,x+cos(a)*r,cy+sin(a)*r,x+cos(a+T/4)*r,cy+sin(a+T/4)*r,4,2,c[1]);
  }
  for (i = 0; i < 6; i++) {
    a = i*T/6+f*6;
    for (j = 1; j <= 2; j++) R(g,x+cos(a)*r-sin(a)*j*3*s,cy+sin(a)*r+cos(a)*j*3*s,2,2,j > 1 ? W : c[3]);
  }
});

guest('tanosu', ['#b07ae8','#5a3a7a','#f2c84a','#ff9ad8','#e0443c','#4f9be8','#58d67c','#c8a888'], 'thunderBig', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var t = u01((f-.3)/.7), n = p.lean ? 12 : 22, i, gy = y-36*s;
  if (f > .3) for (i = 0; i < n; i++) {
    var k = .5+hs(i+2,9), m = t*k < .45 ? 3 : t*k < .8 ? 2 : 1;
    R(g,x+(hs(i,9)-.5)*92*s+t*38*k,y+(hs(i+5,9)-.5)*50*s-t*20*k,m,m,i%2 ? c[8] : c[2]);
  }
  stamp(g,GLOVE,c,x,gy,s > 1 ? 3 : 2);
  if (f > .22 && f < .5) { spark(g,x+7,gy-10,rnd(6*s),W); ring(g,x+7,gy-10,(f-.22)*60,(f-.22)*60,8,1,c[3],0); }
});

guest('skat', ['#e0443c','#7a2a22','#d8d2c4','#ff8a5a'], 'charge', 'back', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.5)), L = min(94,p.reach), n = p.lean ? 7 : 12, i;
  for (i = 0; i < n; i++) {
    var l = L*q*(i+.5)/n, w = sin(i*2.1+f*20)*4*s, xx = x+p.dx*l-p.dy*w, yy = y+2+p.dy*l+p.dx*w;
    R(g,xx-2,yy+1,5,1,K); R(g,xx-1-p.dx*2,yy-1-p.dy*2,3,3,c[2]); R(g,xx+p.dx*2-1,yy+p.dy*2-1,2,2,c[1]);
  }
  var z = rnd((1+(rnd(f*5)%2))*s), fx = x+p.dx*L*q, fy = y-2+p.dy*L*q;
  for (i = -1; i <= 1; i++) R(g,fx+p.dx*i*z*2-p.dy*z*2-(abs(p.dx) > .5 ? 0 : z*2),fy+p.dy*i*z*2+(abs(p.dx) > .5 ? 0 : -z*.5),abs(p.dx) > .5 ? 1 : z*4,abs(p.dx) > .5 ? z*3 : 1,K);
  B(g,fx-p.dx*z*3-z*1.5,fy-p.dy*z*3-z*1.5,z*3,z*3,c[2]);
  B(g,fx-z,fy-z,z*2,z*2,c[1]);
  B(g,fx+p.dx*z*2.5-z,fy+p.dy*z*2.5-z,z*2,z*2,c[2]);
  R(g,fx+p.dx*z*4-p.dy*z,fy+p.dy*z*4-p.dx*z-z,1,z,c[3]); R(g,fx+p.dx*z*4+p.dy*z,fy+p.dy*z*4+p.dx*z-z,1,z,c[3]);
});

guest('gandal', ['#c9d2e4','#2a3a34','#e8c64a','#ffffff'], 'slash', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var d = p.dx < 0 ? -1 : 1, a = -1.6+d*T*1.15*ease(f), r = 30*s, i, n = p.lean ? 9 : 14;
  ring(g,x,y+4,r,r*.5,8,1,c[3],0);
  for (i = n; i >= 0; i--) {
    var b = a-d*i*.16, m = i < 3 ? 3 : 2;
    R(g,x+cos(b)*r-m/2,y+3+sin(b)*r*.5-m/2,m,m,i < 3 ? W : c[1]);
  }
  R(g,x-1,y-52+rnd(8*(1-ease(u01(f*3)))),1,40,c[3]);
  stamp(g,FLAG,c,x+9,y-40+rnd(8*(1-ease(u01(f*3)))),2);
});

guest('jjangi', ['#f2d24a','#a86a3c','#e0443c','#ffe98a','#f6cfa8'], 'kick', 'hop', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.4)), L = min(94,p.reach), wg = sin(f*38)*3, bx = x+p.dx*L*q+wg, by = y-6+p.dy*L*q, z = s > 1 ? 3 : 2, i;
  for (i = 1; i <= 6; i++) { var t = i/7; R(g,x+p.dx*L*q*t-2,y+3+p.dy*L*q*t-f*5,4,3,'#e8dcc8'); }
  stamp(g,BUTT,c,bx,by,z);
  for (var d = -1; d <= 1; d += 2) for (i = 0; i < 2; i++) {
    if ((sin(f*38) > 0) !== (d > 0)) continue;
    var ex = bx+d*(z*5+3+i*4);
    R(g,ex,by-4,1,2,c[1]); R(g,ex+d,by-2,1,4,c[1]); R(g,ex,by+2,1,2,c[1]);
  }
});

guest('sera', ['#ffd84a','#3f6fd0','#ff7ab8','#fff2a0'], 'holy', 'rise', 'multi', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2.4)), my = y-40+22*q, z = 2;      // 여러 칸에 겹쳐 뜨므로 각성해도 달은 키우지 않는다
  if (f < .58) {
    R(g,x-1,my+6,2,max(1,rnd(y-6-my)),c[3]);
    stamp(g,MOON,c,x,my,z,rnd(f*9+p.beat)%2 > 0);
  }
  else {
    stamp(g,HEART,c,x,y-9-8*f,s > 1 ? 2 : 1);
    if (!p.lean) { var a = f*5+p.beat; spark(g,x+cos(a)*14*s,y-9+sin(a)*9*s,2,c[1]); spark(g,x-cos(a)*14*s,y-9-sin(a)*9*s,2,c[1]); }
  }
});

guest('ppopa', ['#f5cf3f','#8a5a2c','#8fe8ff','#fff07a','#e0a050','#58d67c'], 'punch', 'hop', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.6)), i;
  for (i = 0; i < 4; i++) {
    var a = i*T/4+.6, bx = x+cos(a)*24*s*q-4, by = y+sin(a)*10*s*q-sin(f*PI)*26*s, o = rnd(f*6+i)%2;
    R(g,bx-1,by-1,10,9,K); R(g,bx,by,8,2,c[5]); R(g,bx,by+(o ? 4 : 2),8,1,c[6]); R(g,bx,by+(o ? 2 : 3),8,2,c[2]); R(g,bx,by+5,8,2,c[5]);
  }
  var sx = x+sin(f*18)*12, sy = y-22;
  B(g,sx-3,sy-6,7,6,'#dfe6f4'); R(g,sx-1,sy-5,1,4,K); R(g,sx+1,sy-5,1,4,K); B(g,sx-1,sy,2,8,c[2]);
  for (i = 0; i < (p.lean ? 3 : 6); i++) {
    var t = (f+hs(i,4))%1, ux = x+(hs(i+3,4)-.5)*64*s+sin(f*7+i)*2, uy = y+4-t*46;
    R(g,ux-1,uy-1,3,3,c[3]); R(g,ux,uy,1,1,W);
  }
});

guest('akua', ['#f0a02a','#2f7a5a','#7ad8ff','#ffd24a','#f2c84a'], 'water', 'back', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.5)), L = min(80,p.reach), n = p.lean ? 5 : 8, i, l, w, xx, yy;
  for (i = 0; i < 10; i++) { l = L*q*i/9; R(g,x+p.dx*l-1,y+4+p.dy*l+rnd(sin(i*1.1+f*14)*2),3,2,i%2 ? c[3] : W); }
  for (i = 0; i < n; i++) {
    l = L*q-8-i*8; if (l < 0) continue;
    w = sin(i*1.3+f*14)*6*s; xx = x+p.dx*l-p.dy*w; yy = y-6+p.dy*l+p.dx*w;
    R(g,xx-p.dx*4-1,yy-p.dy*4-2,2,4,c[1]); B(g,xx-2,yy-1,4,3,i%2 ? c[3] : c[1]); R(g,xx+p.dx,yy-1,1,1,K);
  }
  xx = x+p.dx*L*q; yy = y-6+p.dy*L*q;
  for (i = 1; i <= 5; i++) R(g,xx-p.dx*i*3-1,yy-p.dy*i*3-1,2,2,c[5]);
  for (i = -1; i <= 1; i++) { R(g,xx-p.dy*i*4-1,yy+p.dx*i*4-1,2,2,c[5]); B(g,xx+p.dx*4-p.dy*i*4-1,yy+p.dy*4+p.dx*i*4-1,2,2,i ? c[5] : W); }
});

guest('gonan', ['#e0443c','#2f4fa8','#f4f0e8','#ff8a5a'], 'arrow', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var q = u01(f*3.4), r = rnd((17-10*q)*s), cy = y-6, i;
  ring(g,x,cy,r,r,12,2,c[1],f*2);
  R(g,x-r-4,cy,5,1,c[1]); R(g,x+r,cy,5,1,c[1]); R(g,x,cy-r-4,1,5,c[1]); R(g,x,cy+r,1,5,c[1]);
  if (f < .32) for (i = 0; i < 4; i++) { var t = u01(q-i*.06); R(g,x+p.bx*(1-t),cy+(p.by-2)*(1-t),2,1,i ? c[3] : W); }
  else for (i = 0; i < 3; i++) {
    var k = 3+i, zx = x+7+i*7, zy = y-18-i*8-f*8;
    if (f < .36+i*.1) continue;
    R(g,zx-1,zy-1,k+2,k+2,K); R(g,zx,zy,k,1,c[3]); R(g,zx,zy+k-1,k,1,c[3]);
    for (var j = 1; j < k-1; j++) R(g,zx+k-1-j,zy+j,1,1,c[3]);
  }
});

guest('saita', ['#f2d24a','#b88a1c','#ffe98a','#ffffff','#e0443c'], 'punch', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var m = Math.sqrt(p.bx*p.bx+p.by*p.by), ax = m ? -p.bx/m : p.dx, ay = m ? -p.by/m : p.dy, t = u01(f*6), k, j;
  for (k = 0; k < 3; k++) {
    var l = (f-.14-k*.1)*112*s; if (l <= 0) continue;
    var hw = 9+l*.42, sz = k ? 2 : 3;
    for (j = -5; j <= 5; j++) {
      var e = j/5, d = l*(1-e*e*.25);
      R(g,x+ax*d-ay*e*hw-1,y-6+ay*d+ax*e*hw-1,sz,sz,k === 1 ? c[3] : W);
    }
  }
  for (j = 0; j < 3; j++) for (k = -1; k <= 1; k += 2) {      // 저 뒤의 구름이 둘로 갈라진다
    var cx = x+ax*26+k*(7+u01(f*1.6)*20*s+j*9), cy = y-36-(j%2)*3;
    R(g,cx-4,cy,9,4,W); R(g,cx-2,cy-2,5,2,W);
  }
  if (f < .58) stamp(g,FIST,c,x+p.bx*(1-t)-ax*5,y-6+p.by*(1-t)-ay*5,2);
});

guest('doraeng', ['#4fa8f0','#2a5fa8','#f2d24a','#8ad4ff','#ff8ab8','#b87a3c'], 'heal', 'hop', 'self', function (g,p,f,x,y,s,c) {
  stamp(g,POCKET,c,x,y+1,2);
  for (var i = 0; i < 4; i++) {
    var q = ease(u01((f-i*.09)*2.3)); if (q <= 0) continue;
    var a = (-1.05+i*.7), gx = x+sin(a)*32*s*q, gy = y-2-cos(a)*18*s*q-sin(q*PI)*14, z = s > 1 ? 2 : 1;
    if (i === 0) { B(g,gx-3*z,gy-5*z,6*z,10*z,c[5]); R(g,gx+z,gy,z,z,c[3]); }
    else if (i === 1) { var w = rnd(f*14)%2 ? 9*z : 3*z; B(g,gx,gy-2*z,z,5*z,c[3]); B(g,gx-rnd(w/2),gy-3*z,w,z,c[3]); }
    else if (i === 2) { B(g,gx-4*z,gy-2*z,8*z,4*z,c[6]); R(g,gx-4*z,gy-z,8*z,z,'#5a3018'); }
    else { B(g,gx-2*z,gy-2*z,4*z,4*z,c[3]); R(g,gx-2*z,gy-z,4*z,1,K); R(g,gx,gy+z,1,z,K); }
    if (!p.lean) spark(g,gx+6*z,gy-6*z,1,c[1]);
  }
}, true);

guest('elssa', ['#8fdcff','#2f6fa8','#f4f8ff','#d8f6ff'], 'iceBreak', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  for (var i = -3; i <= 3; i++) {
    var a = abs(i), h = (32-a*7)*s*ease(u01((f-a*.04)*4)), bx = x+i*7*s, by = y+5+(a%2)*3;
    if (h < 2) continue;
    var h1 = rnd(h*.45), h2 = rnd(h*.35), h3 = max(1,rnd(h*.2));
    R(g,bx-3,by-h1,6,h1,c[2]); R(g,bx-3,by-h1,5,h1,c[1]);
    R(g,bx-2,by-h1-h2,4,h2,c[2]); R(g,bx-2,by-h1-h2,3,h2,c[1]);
    R(g,bx-1,by-h1-h2-h3,2,h3,c[1]); R(g,bx-2,by-h1-h2+1,1,rnd(h*.6),W);
  }
  if (f > .25 && !p.lean) for (i = -1; i <= 1; i++) spark(g,x+i*19*s,y-24*s+abs(i)*12-sin(f*6+i)*3,2,c[3]);
});

guest('beida', ['#5ae06a','#1f6a3a','#c8ffd0','#a8ff5a'], 'dark', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var sx = x+p.bx, sy = y+p.by-8, m = Math.sqrt(p.bx*p.bx+p.by*p.by) || 1, nx = -p.by/m, ny = p.bx/m, q = u01(f*5), i, n = p.lean ? 7 : 10, w = f < .35 ? 3 : 2;
  if (f < .62) for (i = 0; i <= n; i++) {
    var t = i/n*q, k = i && i < n ? (hs(i,rnd(f*8)+p.beat)-.5)*9 : 0, xx = sx+(x-sx)*t+nx*k, yy = sy+(y-6-sy)*t+ny*k;
    R(g,xx-1,yy-1,w,w,c[1]); R(g,xx,yy,1,1,W);
  }
  if (q >= 1) spark(g,x,y-6,rnd(6*s),c[1]);
  if (f > .2) {
    var ky = y-30*s-4*f;
    for (i = 0; i < 9; i++) R(g,x+rnd(sin(i*.9+f*8)*(1+i*.4)),ky+5+i*2,2,2,i === 8 ? W : i%2 ? c[2] : c[1]);
    stamp(g,SKULL,c,x,ky,s > 1 ? 3 : 2);
  }
});
})();





var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, H = DS.WI_FXH;
if (!X || !X.reg || !H || !DS.WI_OPN_IDS) return;
var R = H.rect, W = '#fffff1', K = '#1b1626', PI = Math.PI, T = PI * 2;
var sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, rnd = Math.round, hs = X.hs, ease = X.ease;
function u01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }

function B(g, x, y, w, h, col) { R(g, x-1, y-1, w+2, h+2, K); R(g, x, y, w, h, col); }
function spark(g, x, y, r, col) { R(g, x-r, y, r*2+1, 1, col); R(g, x, y-r, 1, r*2+1, col); R(g, x-1, y-1, 3, 3, W); }
function ring(g, x, y, rx, ry, n, w, col, ph) {
  for (var i = 0; i < n; i++) { var a = i*T/n + (ph || 0); R(g, x+cos(a)*rx-w/2, y+sin(a)*ry-w/2, w, w, col); }
}
function dots(g, x0, y0, x1, y1, n, w, col) {
  for (var i = 0; i < n; i++) { var t = n > 1 ? i/(n-1) : 0; R(g, x0+(x1-x0)*t-w/2, y0+(y1-y0)*t-w/2, w, w, col); }
}

function stamp(g, rows, c, x, y, z, flip) {
  var dx = flip ? -z : z, left = x - rows[0].length*dx/2, top = y - rows.length*z/2;
  for (var i = 0; i < rows.length; i++) {
    var row = rows[i];
    for (var j = 0, k; j < row.length; j = k) {
      for (k = j+1; k < row.length && row[k] === row[j]; k++) {}
      if (row[j] !== '.') R(g, flip ? left+k*dx : left+j*dx, top+i*z, (k-j)*z, z, c[row.charCodeAt(j)-48]);
    }
  }
}

function disc(g, x, y, r, col) {
  for (var i = -3; i < 3; i++) { var h = r/3, m = (i+.5)*h, w = rnd(Math.sqrt(max(0, r*r-m*m))); if (w > 0) R(g, x-w, y+rnd(i*h), w*2, Math.ceil(h), col); }
}
var FIST = ['.0000000.','050505050','055555550','055555550','000000550','055550550','.0222220.','.0000000.'];
var HEART = ['.00.00.','0330330','0333330','.03330.','..030..','...0...'];
var SWORD = ['..0..','.040.','.040.','.040.','.040.','.040.','00400','03330','.050.','.050.','..0..'];
var MAGMA = ['..00000..','.0222220.','021212120','022222220','021322120','022212220','.0222220.','..02220..','..02120..'];
var AXE = ['..0000...','.044440..','04444400.','044440550','04444055.','.04440.5.','..000..5.','.......5.','.......5.'];
var SLUG = ['.4...4...','.0...0...','.4...4...','.444440..','4414144..','44444444.','.4141444.','..444444.'];
var BOOK = ['000000000','022222220','024444420','022222220','024442220','022222220','024444420','022222220','000000000'];
var SKULLCAP = ['..555..','.55555.','5553555','.4.4.4.'];


function guest(id, cols, sound, pose, target, draw, soft) {
  var ink = [K, cols[0], cols[1], cols[2], W].concat(cols.slice(4)), hot = ink.slice(), name = 'wi_opn_' + id;
  hot[1] = cols[3];
  X.kind(name, { L: 1, draw: function (g, p, f, time, view, x, y) {
    g.globalAlpha = X.env(f, .08, .23);
    draw(g, p, p.still ? .48 : f, x, y, p.up ? 1.3 : 1, p.up ? hot : ink);
    g.globalAlpha = 1;
  } });
  function emit(c, x, y, up, i) {
    c.fx(name, { x: x, y: y, up: up, still: c.calm, lean: c.lite, dx: c.dx, dy: c.dy, bx: (c.ux-x)*16, by: (c.uy-y)*16,
      reach: max(1, c.tiles.length)*16-2, beat: i, dur: up ? 1.07 : .87 });
  }
  function cast(c, up) {
    c.dim(up ? 1.3 : .92).castPose(ink[1]).light(c.ux, c.uy, 29, ink[1], .55, .46);
    if (!c.calm) c.pose(pose, .36, up ? 5 : 3);
  }
  function beat(c, i, last, up) {
    var own = target === 'self' || target === 'line', x = own ? c.ux : c.cx, y = own ? c.uy : c.cy, col = up ? hot[1] : ink[1];
    if (target === 'multi' && c.tiles.length) c.each(function (tx, ty, j) { emit(c, tx, ty, up, i+j); }, 5);
    else emit(c, x, y, up, i);
    c.light(x, y, up ? 43 : 32, col, .7, .55).boom(sound);
    if (last && !soft) c.shake(up ? .26 : .15).stop(up ? .05 : .025);
    if (up && last) c.wash(col, .07, .5);
    c.hits(function (tx, ty) { c.burst(tx, ty-.3, [col, ink[3], W], up ? 7 : 4, { spd: 36, up: 20, life: .42 }); }, c.lite ? 4 : 8);
  }
  ['', '_x'].forEach(function (suffix) {
    var sid = 'w_' + id + suffix, up = !!suffix;
    if (!DS.SKILLS[sid]) return;
    X.reg(sid, { tier: up ? 5 : 4, guest: id,
      cast: function (c) { H.con(c); cast(c, up); },
      beat: function (c, i, last) { beat(c, i, last, up); } });
  });
}



guest('mihawk', ['#58d67c','#16161e','#c9d2e4','#b6ff9a'], 'slash', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var m = Math.sqrt(p.bx*p.bx+p.by*p.by), ax = m ? -p.bx/m : p.dx, ay = m ? -p.by/m : p.dy, q = ease(u01(f*1.7)), l = -m+(m+44*s)*q, i;
  for (i = 0; i < 8; i++) { var t = i/7*q; R(g,x+ax*(-m+(m+44*s)*t)-1,y+4+ay*(-m+(m+44*s)*t),3,1,c[2]); }
  for (i = -5; i <= 5; i++) {
    var e = i/5, d = l-e*e*9*s, w = e*15*s, xx = x+ax*d-ay*w, yy = y-6+ay*d+ax*w;
    R(g,xx-2,yy-2,5,5,c[1]); R(g,xx-ax*2-1,yy-ay*2-1,3,3,c[2]);
  }
  if (q >= 1) spark(g,x+ax*l,y-6+ay*l,4,W);
});

guest('trunks', ['#ffe45c','#3f4fa8','#c9d2e4','#fff6a0'], 'slash', 'back', 'line', function (g,p,f,x,y,s,c) {
  var L = min(64,p.reach), n = 5, i, j, hz = abs(p.dx) >= abs(p.dy);
  for (i = 0; i < n; i++) {
    if (f < i*.09) continue;
    var l = L*(i+.5)/n, cx = x+p.dx*l, cy = y-6+p.dy*l, d = i%2 ? 1 : -1;
    for (j = -2; j <= 2; j++) { R(g,cx+(hz ? j*2*d : j*3)-1,cy+(hz ? j*3 : j*2*d)-1,3,3,j ? c[3] : W); }
  }
  var t = u01((f-.5)/.5), ex = x+p.dx*(L+4), ey = y-6+p.dy*(L+4);
  if (f > .5) { ring(g,ex,ey,14*s*t,14*s*t,10,2,c[1],0); disc(g,ex,ey,rnd(6*s*(1-t*.6)),c[1]); spark(g,ex,ey,rnd(5*s),W); }
});

guest('himmel', ['#7ad0ff','#3f6fd0','#ffe98a','#c8f0ff','#7a4a2c'], 'holy', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2)), r = 30*s*q, n = p.lean ? 6 : 10, i;
  R(g,x-3,y-60,6,rnd(46*q),c[1]); R(g,x-1,y-60,2,rnd(46*q),W);
  for (i = 0; i < n; i++) {
    var a = i*T/n+.3, fx = x+cos(a)*r, fy = y+4+sin(a)*r*.5, o = sin(f*8+i) > 0 ? 1 : 0;
    R(g,fx-2,fy-1+o,5,1,c[1]); R(g,fx,fy-3+o,1,5,c[1]); R(g,fx,fy-1+o,1,1,c[3]);
  }
  stamp(g,SWORD,c,x,y-30-8*q,s > 1 ? 3 : 2);
});


guest('minato', ['#ffe45c','#3f6fd0','#f4f0e8','#fff6c0'], 'zap', 'back', 'multi', function (g,p,f,x,y,s,c) {
  var m = Math.sqrt(p.bx*p.bx+p.by*p.by) || 1, ax = p.bx/m, ay = p.by/m, d = (p.beat%4)*.07, q = u01((f-d)*6), i;
  R(g,x-1,y-12,2,10,c[3]); R(g,x-4,y-9,2,5,c[3]); R(g,x+2,y-9,2,5,c[3]); R(g,x-4,y-5,8,2,K); R(g,x-1,y-2,2,5,c[2]);
  if (!p.lean) ring(g,x,y+4,9*s,4.5*s,6,1,c[1],f*4);
  if (q > 0 && f < d+.5) for (i = 0; i < 6; i++) {
    var t = i/5, k = (i%2 ? 4 : -4)*s;
    R(g,x+ax*30*s*(1-t)*(1-q*.4)-ay*k-1,y-6+ay*30*s*(1-t)*(1-q*.4)+ax*k-1,3,3,i === 5 ? W : c[1]);
  }
  if (q >= 1 && f < d+.6) spark(g,x,y-7,rnd(5*s),W);
});

guest('maitogai', ['#58d67c','#1f4a2a','#ffe98a','#ff4a3a'], 'kick', 'hop', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.5)), L = min(94,p.reach), l = L*q, n = p.lean ? 6 : 10, i;
  for (i = 0; i < n; i++) {
    var t = i/n, w = max(1,rnd((2+t*5)*s)), xx = x+p.dx*l*t, yy = y-6+p.dy*l*t+rnd(sin(t*9+f*20)*1.5);
    R(g,xx-w,yy-w,w*2,w*2,c[1]); if (i%2) R(g,xx-1,yy-1,2,2,c[3]);
  }
  var fx = x+p.dx*l, fy = y-6+p.dy*l;
  B(g,fx-3,fy-3,7,5,'#e8862a'); R(g,fx+p.dx*4-2,fy+p.dy*4-2,4,4,K);
  for (i = 1; i <= 3; i++) { R(g,fx+p.dx*(6+i*4)-p.dy*i*3,fy+p.dy*(6+i*4)+p.dx*i*3,2,2,W); R(g,fx+p.dx*(6+i*4)+p.dy*i*3,fy+p.dy*(6+i*4)-p.dx*i*3,2,2,W); }
});

guest('buggy', ['#e0443c','#3f8fd8','#f4f0e8','#ff8a5a','#e8862a'], 'swoosh', 'spin', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.4)), L = min(94,p.reach), i;
  for (i = 0; i < 5; i++) {
    var l = L*q*(1-i*.16), w = sin(f*16+i*1.7)*(4+i)*s, bx = x+p.dx*l-p.dy*w, by = y-8+p.dy*l+p.dx*w-(i%2)*4;
    if (i === 0) { B(g,bx-4,by-4,8,7,c[5]); R(g,bx-4,by,8,3,'#f2d6b0'); R(g,bx-5,by-1,2,4,c[2]); R(g,bx+3,by-1,2,4,c[2]); B(g,bx-1+p.dx*3,by,3,3,c[1]); }
    else if (i < 3) { B(g,bx-2,by-2,5,4,c[3]); R(g,bx-2,by+2,5,1,c[1]); }
    else { B(g,bx-3,by-1,6,3,'#7a4a2c'); R(g,bx-3,by-3,3,2,c[3]); }
    if (!p.lean) { R(g,bx-p.dx*7,by-p.dy*7,2,1,W); R(g,bx-p.dx*11,by-p.dy*11,1,1,W); }
  }
});


guest('vegeta', ['#8fd0ff','#2f4fa8','#ffffff','#ffe45c'], 'meteorHit', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var q = u01(f*3.4), sx = x+p.bx*.7, sy = y+p.by*.7-34, bx = sx+(x-sx)*q, by = sy+(y-6-sy)*q, t = ease(u01((f-.3)/.7)), i;
  if (q < 1) {
    for (i = 1; i <= 5; i++) R(g,bx+(sx-x)*i*.05-1,by+(sy-y+6)*i*.05-1,3,3,i%2 ? c[1] : W);
    disc(g,bx,by,rnd(8*s),c[1]); disc(g,bx,by,rnd(5*s),W);
  } else {
    var r = 30*s*t; ring(g,x,y+3,r,r*.5,14,2,c[1],0); ring(g,x,y+3,r*.6,r*.3,8,2,W,.3);
    disc(g,x,y-6,rnd(11*s*(1-t*.5)),c[1]); disc(g,x,y-6,rnd(7*s*(1-t)),W);
    R(g,x-1,y-6-rnd(30*s*(1-t)),2,rnd(60*s*(1-t))+1,W); R(g,x-rnd(26*s*(1-t)),y-7,rnd(52*s*(1-t))+1,2,W);
  }
});

guest('frieza', ['#ff7ab8','#7a4fa8','#ffd0e8','#ffd24a'], 'zap', 'back', 'multi', function (g,p,f,x,y,s,c) {
  var d = (p.beat%4)*.08, q = u01((f-d)*7), sx = x+p.bx, sy = y+p.by-10, n = p.lean ? 5 : 8, i;
  if (q <= 0) return;
  if (f < d+.45) for (i = 0; i <= n; i++) { var t = i/n*q; R(g,sx+(x-sx)*t-1,sy+(y-7-sy)*t-1,s > 1 ? 3 : 2,s > 1 ? 3 : 2,i%3 ? c[1] : W); }
  ring(g,sx,sy,3,3,4,2,c[3],f*9);
  if (q >= 1) { var e = u01((f-d-.14)*2.4); ring(g,x,y-7,10*s*e,10*s*e,8,2,c[1],0); spark(g,x,y-7,3,W); R(g,x-1,y-8,3,3,c[2]); }
});

guest('ochako', ['#ff9db8','#6a6a74','#c8ccd8','#ffc8dc'], 'quakeHit', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  var n = p.lean ? 4 : 6, i;
  for (i = 0; i < n; i++) {
    var q = u01((f-i*.05)*3.2), ox = (hs(i,5)-.5)*52*s, oy = (hs(i+3,5)-.5)*18*s, h = 58*(1-q*q), m = 4+rnd(hs(i+7,5)*4*s), rx = x+ox, ry = y+2+oy-h;
    R(g,x+ox-m/2,y+5+oy,m,2,'#1b162688');
    B(g,rx-m/2,ry-m/2,m,m,c[3]); R(g,rx-m/2,ry+m/2-2,m,2,c[2]); R(g,rx-m/2+1,ry-m/2+1,2,1,W);
    if (q >= 1 && f < .75) { R(g,rx-m,ry+m/2,2,2,W); R(g,rx+m-1,ry+m/2-1,2,2,W); }
  }
  if (f < .5) for (i = 0; i < 5; i++) B(g,x+(i-2)*5*s-1,y-52-abs(i-2)*-2,3,3,c[1]);
});


guest('jinbe', ['#6ac4ff','#2f6fa8','#d6fbff','#a8e4ff','#5a9ad8'], 'water', 'back', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.6)), r = 46*s*q, n = p.lean ? 7 : 12, i;
  ring(g,x,y+4,r*.55,r*.3,10,2,c[3],f*2);
  for (i = 0; i < n; i++) {
    var a = i*T/n+.2, cx = cos(a), sy = sin(a)*.55;
    R(g,x+cx*r*.7-1,y-4+sy*r*.7,2,2,c[2]); R(g,x+cx*r*.85-1,y-4+sy*r*.85,2,2,c[1]); B(g,x+cx*r-1,y-5+sy*r,3,3,c[3]);
  }
  var k = u01(f*5), fx = x+p.dx*(4+8*k), fy = y-8;
  B(g,fx-4,fy-4,8,8,c[5]); R(g,fx-4,fy-1,8,1,K); R(g,fx+p.dx*4-1,fy-3,2,6,c[3]);
});

guest('akainu', ['#ff7a2a','#3a1a14','#ffe45c','#ffb03a'], 'fireRoar', 'sink', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2.6)), r = 30*s*ease(f), n = p.lean ? 5 : 8, i;
  ring(g,x,y+5,r,r*.5,10,3,c[1],0); ring(g,x,y+5,r*.6,r*.3,6,2,c[3],.4);
  for (i = 0; i < n; i++) {
    var a = i*T/n+.5, t = u01((f-.15)*1.4), lx = x+cos(a)*(8+26*t)*s, ly = y+2+sin(a)*10*s-sin(t*PI)*24*s;
    B(g,lx-2,ly-2,4,4,c[1]); R(g,lx-1,ly-1,2,2,c[3]);
  }
  stamp(g,MAGMA,c,x+p.dx*8,y+12-26*q*s,s > 1 ? 3 : 2);
});

guest('koby', ['#8fd0ff','#2f4fa8','#ffffff','#c8f0ff','#f2d6b0'], 'punch', 'back', 'self', function (g,p,f,x,y,s,c) {
  var k = u01(f*5), e = ease(u01((f-.15)/.85)), fx = x+p.dx*(6+10*k), fy = y-7, i, j;
  for (j = 0; j < 2; j++) {
    var l = (14+26*e-j*10)*s, hw = (8+14*e)*s;
    for (i = -4; i <= 4; i++) { var t = i/4; R(g,x+p.dx*(l*(1-t*t*.3))-p.dy*t*hw-1,y-7+p.dy*(l*(1-t*t*.3))+p.dx*t*hw-1,3,3,j ? c[1] : W); }
  }
  ring(g,x,y+4,26*s*e,13*s*e,10,2,c[1],0);
  if (!p.lean) for (i = -1; i <= 1; i++) R(g,fx-p.dx*(10+abs(i)*3)-(p.dx ? 5 : 0),fy+i*4-(p.dx ? 0 : 5),p.dx ? 7 : 1,p.dx ? 1 : 7,W);
  stamp(g,FIST,c,fx,fy,s > 1 ? 3 : 2);
});


guest('kaido', ['#b08ae8','#3a2a5a','#ffe45c','#ff7a5a'], 'thunderBig', 'back', 'self', function (g,p,f,x,y,s,c) {
  var d = p.dx < 0 ? -1 : 1, a = -2.2+d*T*1.05*ease(f), r = 26*s, n = p.lean ? 6 : 10, i, j;
  for (i = n; i >= 1; i--) { var b = a-d*i*.2; R(g,x+cos(b)*r-1,y-4+sin(b)*r*.55-1,3,3,i < 3 ? W : c[1]); }
  for (j = 2; j <= 6; j++) { var xx = x+cos(a)*r*j/6, yy = y-6+sin(a)*r*.55*j/6; R(g,xx-3,yy-3,6,6,K); R(g,xx-2,yy-2,4,4,'#5a5468'); if (j%2) R(g,xx-1,yy-4,2,2,c[4]); }
  for (i = 0; i < 3; i++) {
    var za = a+(i-1)*.7, zx = x+cos(za)*r, zy = y-6+sin(za)*r*.55;
    for (j = 0; j < 4; j++) R(g,zx+cos(za)*j*5*s+((j+rnd(f*10))%2 ? 2 : -2),zy+sin(za)*j*3*s-j*2,2,3,j%2 ? c[3] : W);
  }
});

guest('sabo', ['#ff7a2a','#b8281c','#ffe45c','#ffb03a'], 'fireRoar', 'back', 'multi', function (g,p,f,x,y,s,c) {
  var m = Math.sqrt(p.bx*p.bx+p.by*p.by) || 1, ax = p.bx/m, ay = p.by/m, d = (p.beat%3)*.08, q = u01((f-d)*5), fx = x+ax*26*(1-q), fy = y-7+ay*26*(1-q), i;
  if (q <= 0) return;
  for (i = 1; i <= 4; i++) { var h = rnd((6-i)*s+2*sin(f*30+i)); R(g,fx+ax*i*5-2,fy+ay*i*5-h/2,4,max(1,h),i%2 ? c[1] : c[2]); }
  for (i = -2; i <= 2; i++) { var hh = rnd((7-abs(i)*2)*s*(1+.25*sin(f*28+i))); R(g,fx+i*2-1,fy-hh,3,hh+3,c[1]); R(g,fx+i*2,fy-hh+2,1,max(1,hh-2),c[3]); }
  if (q >= 1) for (i = -1; i <= 1; i++) { R(g,x+i*5-3,y-13,2,5,c[3]); R(g,x+i*5-2,y-8,2,5,c[1]); R(g,x+i*5-1,y-3,2,4,c[2]); }
});

guest('stark', ['#ffb03a','#7a3a2a','#ffe98a','#ffe45c','#7a4a2c'], 'quakeHit', 'hop', 'line', function (g,p,f,x,y,s,c) {
  var k = u01(f*4), q = ease(u01((f-.2)/.5)), L = min(80,p.reach), n = p.lean ? 8 : 12, i;
  for (i = 0; i < n && i <= q*n; i++) {
    var l = 8+(L-8)*i/(n-1), w = (i%2 ? 3 : -3)+rnd((hs(i,3)-.5)*3), xx = x+p.dx*l-p.dy*w, yy = y+4+p.dy*l+p.dx*w;
    R(g,xx-2,yy-1,5,3,K); R(g,xx-1,yy,3,1,c[1]);
    if (i%3 === 1 && !p.lean) { var t = u01(q*n-i)*.9; B(g,xx-1,yy-3-rnd(sin(t*PI)*16*s),3,3,c[2]); }
  }
  stamp(g,AXE,c,x+p.dx*8,y-12-30*(1-k)*(1-k),s > 1 ? 3 : 2,p.dx < 0);
  if (k >= 1 && f < .5) spark(g,x+p.dx*10,y+2,rnd(6*s),W);
});


guest('usopp', ['#7ad84a','#2f6a2c','#ffe98a','#ff8a3a'], 'arrow', 'back', 'multi', function (g,p,f,x,y,s,c) {
  var m = Math.sqrt(p.bx*p.bx+p.by*p.by) || 1, ax = p.bx/m, ay = p.by/m-.6, d = (p.beat%5)*.05, q = u01((f-d)*5), e = ease(u01((f-d-.2)*2.2)), i;
  if (q <= 0) return;
  if (q < 1) { B(g,x+ax*28*(1-q)-1,y-6+ay*28*(1-q)-1,3,3,c[1]); R(g,x+ax*34*(1-q),y-6+ay*34*(1-q),2,2,c[3]); return; }
  var h = rnd(16*s*e);
  for (i = 0; i < 4; i++) R(g,x+rnd(sin(i*1.4+f*4)*2)-1,y+5-(i+1)*h/4,2,max(1,rnd(h/4)),c[2]);
  B(g,x-5,y+5-h*.5,4,2,c[1]); B(g,x+2,y+5-h*.75,4,2,c[1]);
  spark(g,x,y+3-h,rnd(3*s),c[1]); R(g,x-1,y+2-h,3,3,c[3]);
});

guest('krillin', ['#ffe45c','#e8862a','#fff6c0','#ffffff'], 'whirl', 'back', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.4)), L = min(94,p.reach), l = L*q, dx = x+p.dx*l, dy = y-7+p.dy*l, r = rnd(9*s), i;
  for (i = 0; i < 10; i++) { var t = i/10; R(g,x+p.dx*l*t-1,y-7+p.dy*l*t,3,1,i%2 ? c[1] : W); }
  for (i = 0; i < 8; i++) { var a = i*T/8+f*26; B(g,dx+cos(a)*(r+2)-1,dy+sin(a)*(r+2)*.45-1,2,2,c[1]); }
  for (i = -2; i <= 2; i++) { var w = rnd(r*Math.sqrt(1-i*i/6.5)); R(g,dx-w,dy+i*2-1,w*2,2,abs(i) > 1 ? c[1] : c[3]); }
  R(g,dx-2,dy-1,4,2,W);
  if (!p.lean) for (i = 0; i < 3; i++) R(g,dx-p.dx*(r+4+i*4)+p.dy*(i-1)*3,dy-p.dy*(r+4+i*4)-2-i*2,2,2,W);
});

guest('fern', ['#d8b8ff','#7a4fa8','#ffffff','#ff9ad8'], 'runeTick', 'back', 'multi', function (g,p,f,x,y,s,c) {
  var m = Math.sqrt(p.bx*p.bx+p.by*p.by) || 1, ax = p.bx/m, ay = p.by/m, d = (p.beat%4)*.04, n = p.lean ? 2 : 4, i;
  ring(g,x,y-7,8*s,8*s,6,2,c[1],f*5);
  for (i = 0; i < n; i++) {
    var q = u01((f-d-i*.13)*4.5); if (q <= 0 || q >= 1) continue;
    var k = (i%2 ? 5 : -5)*s, bx = x+ax*34*(1-q)-ay*k*(1-q), by = y-7+ay*34*(1-q)+ax*k*(1-q);
    R(g,bx+ax*6-1,by+ay*6-1,2,2,c[2]); R(g,bx+ax*3-1,by+ay*3-1,3,3,c[1]); B(g,bx-2,by-2,4,4,W);
  }
  if (f > d+.2) spark(g,x+rnd(sin(f*30)*3),y-7+rnd(cos(f*23)*3),rnd(3*s),W);
});


guest('allmight', ['#ffe45c','#2f4fa8','#e0443c','#ffffff','#f2d6b0'], 'punch', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var m = Math.sqrt(p.bx*p.bx+p.by*p.by), ax = m ? -p.bx/m : p.dx, ay = m ? -p.by/m : p.dy, k = u01(f*6), e = ease(u01((f-.14)/.86)), n = p.lean ? 8 : 14, i;
  for (i = 0; i < n; i++) {
    var t = i/n, a = t*T*2.2+f*14, h = t*64*s*e, w = (5+t*17)*s*e;
    R(g,x+cos(a)*w-1,y-4-h+sin(a)*w*.3-1,sin(a) > 0 ? 3 : 2,sin(a) > 0 ? 3 : 2,i%4 === 0 ? c[3] : sin(a) > 0 ? W : c[1]);
  }
  for (i = 0; i < 8; i++) { var b = i*T/8, r = (8+16*e)*s; R(g,x+cos(b)*r-1,y+3+sin(b)*r*.5-1,3,2,c[1]); R(g,x+cos(b)*r*1.4-1,y+3+sin(b)*r*.7-1,2,2,W); }
  if (f < .58) stamp(g,FIST,c,x+p.bx*(1-k)-ax*5,y-6+p.by*(1-k)-ay*5,s > 1 ? 3 : 2);
});

guest('jotaro', ['#8a7aff','#3a2a8a','#ffe45c','#c8b8ff'], 'punch', 'back', 'multi', function (g,p,f,x,y,s,c) {
  var n = p.lean ? 3 : 6, i;
  for (i = 0; i < n; i++) {
    var ph = (f*5+i/n+p.beat*.13)%1, a = hs(i+rnd(f*5-.5+i/n)*3,p.beat+2)*T, r = (11-ph*8)*s, fx = x+cos(a)*r, fy = y-7+sin(a)*r*.7;
    if (ph < .7) { B(g,fx-2,fy-2,5,4,c[1]); R(g,fx-2,fy-2,5,1,c[3]); }
    else { R(g,fx-3,fy,7,1,W); R(g,fx,fy-3,1,7,W); }
  }
  if (!p.lean) { R(g,x-9*s,y-18*s,2,2,c[3]); R(g,x+8*s,y-15*s,2,2,c[3]); }
});

guest('rocklee', ['#58d67c','#1f4a2a','#f4f0e8','#b6ff9a'], 'kick', 'spin', 'multi', function (g,p,f,x,y,s,c) {
  var d = (p.beat%3)*.07, q = ease(u01((f-d)*2.2)), n = p.lean ? 6 : 10, i, top = y-8-26*s*q;
  for (i = 0; i < n; i++) {
    var t = i/(n-1), a = t*T*1.6+f*10, yy = y+3-t*(30*s*q+6);
    R(g,x+cos(a)*7*s-2,yy,4,2,sin(a) > 0 ? c[3] : '#b8b4a8');
  }
  if (!p.lean) for (i = 0; i < 4; i++) { var b = i*T/4+f*7; B(g,x+cos(b)*13*s-1,y-10+sin(b)*6*s-1,3,2,c[1]); }
  if (f > d+.45) { spark(g,x,top,rnd(5*s),W); R(g,x-1,top,2,rnd((y-top)*u01((f-d-.45)*5)),c[1]); }
});


guest('tsunade', ['#b08ae8','#5a3a8a','#8aff9a','#e0c8ff'], 'heal', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.8)), r = 34*s*q, n = p.lean ? 8 : 16, i;
  for (i = 0; i < n; i++) {
    var t = i/n*4, k = t%1, e = rnd(t-k), px = e === 0 ? k : e === 1 ? 1-k : e === 2 ? -k : k-1, py = e === 0 ? k-1 : e === 1 ? k : e === 2 ? 1-k : -k;
    R(g,x+px*r-1,y+4+py*r*.5-1,3,2,i%2 ? c[1] : W);
  }
  for (i = 0; i < (p.lean ? 3 : 6); i++) { var u = (f+hs(i,6))%1; R(g,x+(hs(i+2,6)-.5)*60*s,y-u*40,2,2,c[3]); R(g,x+(hs(i+2,6)-.5)*60*s-1,y-u*40+1,4,1,c[3]); }
  stamp(g,SLUG,[K,c[1],c[2],c[3],W],x-14*s,y-22-rnd(sin(f*6)*2),s > 1 ? 3 : 2);
  R(g,x-14*s-2,y-22+2,10,2,'#5a8ad8');
}, true);

guest('brook', ['#ffe45c','#3a3a48','#8affc8','#fff6c0'], 'chant', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.5)), n = p.lean ? 7 : 12, i, j;
  for (j = 0; j < 2; j++) for (i = 0; i < n; i++) {
    var t = (i-(n-1)/2)/((n-1)/2), xx = x+t*52*s*q;
    R(g,xx-1,y-16-j*5+rnd(sin(t*5+f*9+j)*3),3,1,j ? c[1] : W);
  }
  for (i = 0; i < (p.lean ? 3 : 6); i++) {
    var u = (f*.9+hs(i,8))%1, nx = x+(hs(i+4,8)-.5)*84*s, ny = y-10-u*36;
    B(g,nx-2,ny,4,3,i%2 ? c[1] : c[3]); R(g,nx+1,ny-7,1,7,K); R(g,nx+1,ny-7,4,2,K);
  }
  stamp(g,SKULLCAP,[K,c[1],c[2],c[1],W,c[2]],x,y-34-rnd(sin(f*7)*2),2);
}, true);

guest('king', ['#ffb03a','#3a3a48','#e0443c','#ffe45c'], 'shout', 'sink', 'self', function (g,p,f,x,y,s,c) {
  var n = p.lean ? 8 : 12, i, j;
  for (j = 0; j < 3; j++) { var k = (f*1.6+j/3)%1, r = (8+44*k)*s; if (k < .85) ring(g,x,y-2,r,r*.5,n,k < .4 ? 3 : 2,j === 1 ? W : c[1],j); }
  var pts = [0,0,0,-7,9,-3,0,0,0], w = 5*s;
  for (i = 0, j = 0; i < 9; i++) {      // 맥박 줄: 가로 토막과 그 사이를 잇는 세로 토막
    var b = rnd((sin(f*T*3) > 0 ? 1.4 : 1)*pts[i]*s);
    R(g,x-22*s+i*w,y-30+min(b,j),2,abs(b-j)+2,c[3]); R(g,x-22*s+i*w,y-30+b,rnd(w)+1,2,c[3]); j = b;
  }
}, true);


guest('frieren', ['#f4f8ff','#22222c','#8fd0ff','#bfe0ff'], 'thunderBig', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var m = Math.sqrt(p.bx*p.bx+p.by*p.by) || 1, ax = -p.bx/m, ay = -p.by/m, sx = x+p.bx+ax*8, sy = y+p.by-8+ay*8, q = u01(f*5), L = (m+26*s)*q, n = p.lean ? 8 : 13, w = rnd((f < .55 ? 6 : 3)*s), i;
  for (i = 0; i < n; i++) { var t = i/(n-1), xx = sx+ax*L*t, yy = sy+ay*L*t; R(g,xx-w/2-1,yy-w/2-1,w+2,w+2,c[1]); R(g,xx-w/2+1,yy-w/2+1,max(1,w-2),max(1,w-2),c[2]); }
  for (i = 0; i < 10; i++) { var a = i*T/10+f*5; R(g,sx-ay*cos(a)*11*s+ax*0-1,sy+ax*cos(a)*11*s*.8+sin(a)*11*s*(abs(ax) > .5 ? 1 : .3)-1,2,2,i%2 ? c[3] : W); }
  if (q >= 1) spark(g,x,y-7,rnd(6*s),c[3]);
});

guest('law', ['#6ac4ff','#22222c','#f2d24a','#a8e4ff'], 'ward', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2.6)), r = 34*s*q, n = p.lean ? 10 : 16, i;
  ring(g,x,y+4,r,r*.5,n,2,c[1],f);
  for (i = 0; i <= n; i++) { var a = PI+i*PI/n; R(g,x+cos(a)*r-1,y+4+sin(a)*r*.95-1,2,2,i%2 ? c[1] : W); }
  if (q >= 1) for (i = 0; i < 4; i++) {
    var b = i*PI/2+rnd(f*6)*PI/2, k = r*.5, hx = x+cos(b)*k, hy = y-8+sin(b)*k*.5;
    B(g,hx-3,hy-3,6,6,i%2 ? c[3] : c[2]); R(g,hx-3,hy-(i%2 ? 1 : 3),6,1,W);
  }
  if (f > .4 && f < .8) { var t = (f-.4)/.4; R(g,x-r*.8,y-8+rnd((t-.5)*10),rnd(r*1.6*t)+1,1,W); }
});

guest('shoto', ['#8fdcff','#2f6fa8','#f4f8ff','#ff7a2a','#8fdcff'], 'iceBreak', 'sink', 'tile', function (g,p,f,x,y,s,c) {
  var d = p.dx < 0 ? -1 : 1;
  for (var i = -3; i <= 3; i++) {
    var a = abs(i), h = (38-a*8)*s*ease(u01((f-(i+3)*.035)*3.6)), bx = x+i*7*s, by = y+5+(a%2)*3, col = i > 0 ? c[1] : c[5];
    if (h < 2) continue;
    var h1 = rnd(h*.45), h2 = rnd(h*.35), h3 = max(1,rnd(h*.2)), lean = d*h*.18;
    R(g,bx-3,by-h1,6,h1,c[2]); R(g,bx-3,by-h1,5,h1,col);
    R(g,bx-2+lean*.5,by-h1-h2,4,h2,c[2]); R(g,bx-2+lean*.5,by-h1-h2,3,h2,col);
    R(g,bx-1+lean,by-h1-h2-h3,2,h3,col); R(g,bx-2,by-h1+1,1,max(1,h1-2),W);
  }
  if (f > .3 && !p.lean) { spark(g,x-18*s,y-22*s,2,c[3]); spark(g,x+18*s,y-20*s-rnd(sin(f*9)*3),2,s > 1 ? '#ffe45c' : c[3]); }
});


guest('light', ['#e0443c','#16161e','#f4f0e8','#ff7a5a'], 'curse', 'sink', 'tile', function (g,p,f,x,y,s,c) {
  var n = 12, i, r = 15*s, k = u01(f*1.5), z = s > 1 ? 3 : 2, by = y-34*s;
  for (i = 0; i < n; i++) { var a = -PI/2+i*T/n, on = i/n <= k; R(g,x+cos(a)*r-1,y-6+sin(a)*r-1,on ? 3 : 2,on ? 3 : 2,on ? c[1] : c[3]); }
  var ha = -PI/2+k*T; dots(g,x,y-6,x+cos(ha)*(r-4),y-6+sin(ha)*(r-4),4,2,W);
  stamp(g,BOOK,c,x,by,z);
  for (i = 0; i < 3; i++) { var w = rnd(u01(f*3-i*.5)*5*z); if (w > 0) R(g,x-2.5*z,by-2.5*z+i*2*z,w,z,c[1]); }
  if (k >= 1) { spark(g,x,y-6,rnd(6*s),c[1]); R(g,x-1,y-9,3,6,W); }
});

guest('dio', ['#ffe45c','#3a3a48','#c9d2e4','#fff6a0'], 'ward', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*3)), r = 44*s*q, n = p.lean ? 6 : 10, i, stop = f < .62, t = u01((f-.62)/.25);
  ring(g,x,y+4,r,r*.5,12,stop ? 3 : 2,stop ? c[1] : c[3],0);
  ring(g,x,y+4,r*.9,r*.45,4,4,W,0);
  R(g,x-1,y+4-rnd(r*.3),2,rnd(r*.3)+1,c[1]); R(g,x,y+3,rnd(r*.4)+1,2,c[1]);
  for (i = 0; i < n; i++) {
    var a = i*T/n+.3, d = (30-22*t)*s, kx = x+cos(a)*d, ky = y-8+sin(a)*d*.6, cx = -cos(a), cy = -sin(a)*.6;
    R(g,kx-cx*5-1,ky-cy*5-1,3,3,'#7a4a2c'); R(g,kx-1,ky-1,3,3,c[3]); B(g,kx+cx*4-1,ky+cy*4-1,2,2,W);
  }
});

guest('madara', ['#c8a070','#4a3a30','#ff7a2a','#e8c8a0'], 'meteorHit', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  var q = u01(f*2.6), r = rnd(15*s), my = y-8-70*(1-q*q), t = u01((f-.4)/.6), i;
  R(g,x-rnd(r*(.4+.6*q)),y+4,rnd(r*(.4+.6*q))*2,3,'#1b162699');
  if (q < 1 || f < .55) {
    disc(g,x,my,r+1,K); disc(g,x,my,r,c[1]);
    R(g,x-rnd(r*.5),my-rnd(r*.4),rnd(r*.4),rnd(r*.3),c[2]); R(g,x+rnd(r*.1),my+rnd(r*.2),rnd(r*.5),rnd(r*.25),c[2]); R(g,x+rnd(r*.3),my-rnd(r*.6),rnd(r*.25),2,c[2]);
    if (q < 1) for (i = 0; i < 4; i++) R(g,x+(i-1.5)*r*.5-1,my-r-4-i%2*5-rnd(hs(i,rnd(f*12))*6),3,5,i%2 ? c[3] : '#ffe45c');
  }
  if (q >= 1) {
    ring(g,x,y+4,34*s*t,17*s*t,12,3,c[3],0);
    if (!p.lean) for (i = 0; i < 6; i++) { var a = i*T/6+.4; B(g,x+cos(a)*(10+22*t)*s-2,y+sin(a)*8*s-rnd(sin(t*PI)*20*s),4,4,c[1]); }
  }
});
})();





var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, H = DS.WI_FXH;
if (!X || !X.reg || !H || !DS.WI_JJK_IDS) return;
var R = H.rect, W = '#fffff1', K = '#1b1626', PI = Math.PI, T = PI * 2;
var sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, rnd = Math.round, hs = X.hs, ease = X.ease;
function u01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }

function B(g, x, y, w, h, col) { R(g, x-1, y-1, w+2, h+2, K); R(g, x, y, w, h, col); }
function spark(g, x, y, r, col) { R(g, x-r, y, r*2+1, 1, col); R(g, x, y-r, 1, r*2+1, col); R(g, x-1, y-1, 3, 3, W); }
function ring(g, x, y, rx, ry, n, w, col, ph) {
  for (var i = 0; i < n; i++) { var a = i*T/n + (ph || 0); R(g, x+cos(a)*rx-w/2, y+sin(a)*ry-w/2, w, w, col); }
}
function dots(g, x0, y0, x1, y1, n, w, col) {
  for (var i = 0; i < n; i++) { var t = n > 1 ? i/(n-1) : 0; R(g, x0+(x1-x0)*t-w/2, y0+(y1-y0)*t-w/2, w, w, col); }
}

function stamp(g, rows, c, x, y, z, flip) {
  var dx = flip ? -z : z, left = x - rows[0].length*dx/2, top = y - rows.length*z/2;
  for (var i = 0; i < rows.length; i++) {
    var row = rows[i];
    for (var j = 0, k; j < row.length; j = k) {
      for (k = j+1; k < row.length && row[k] === row[j]; k++) {}
      if (row[j] !== '.') R(g, flip ? left+k*dx : left+j*dx, top+i*z, (k-j)*z, z, c[row.charCodeAt(j)-48]);
    }
  }
}

function disc(g, x, y, r, col) {
  for (var i = -3; i < 3; i++) { var h = r/3, m = (i+.5)*h, w = rnd(Math.sqrt(max(0, r*r-m*m))); if (w > 0) R(g, x-w, y+rnd(i*h), w*2, Math.ceil(h), col); }
}
var FIST = ['.0000000.','050505050','055555550','055555550','000000550','055550550','.0222220.','.0000000.'];
var PAW = ['.0.0.0.','0503050','.0.0.0.','.00000.','0555550','0553550','.00000.'];
var DOLL = ['..000..','.05550.','..050..','0555550','..050..','.05050.','.0...0.'];
var FOX = ['00.....00','010...010','011000110','011111110','013111310','.0144410.','..04440..','...000...'];
var RAY = ['....0....','...010...','..01110..','.0114110.','011111110','.0011100.','...010...','...010...','....0....'];
var DOG = ['00...00.','040.040.','04404440','04444340','04444440','.0444400','..0000..'];
var CASE = ['...000...','..0...0..','000000000','055545550','055444550','055545550','000000000'];
var HAND = ['.0.0.0.','0505050','0505050','0555550','0555550','.05550.','..000..'];


function guest(id, cols, sound, pose, target, draw, soft) {
  var ink = [K, cols[0], cols[1], cols[2], W].concat(cols.slice(4)), hot = ink.slice(), name = 'wi_jjk_' + id;
  hot[1] = cols[3];
  X.kind(name, { L: 1, draw: function (g, p, f, time, view, x, y) {
    g.globalAlpha = X.env(f, .08, .23);
    draw(g, p, p.still ? .48 : f, x, y, p.up ? 1.3 : 1, p.up ? hot : ink);
    g.globalAlpha = 1;
  } });
  function emit(c, x, y, up, i) {
    c.fx(name, { x: x, y: y, up: up, still: c.calm, lean: c.lite, dx: c.dx, dy: c.dy, bx: (c.ux-x)*16, by: (c.uy-y)*16,
      reach: max(1, c.tiles.length)*16-2, beat: i, dur: up ? 1.07 : .87 });
  }
  function cast(c, up) {
    c.dim(up ? 1.3 : .92).castPose(ink[1]).light(c.ux, c.uy, 29, ink[1], .55, .46);
    if (!c.calm) c.pose(pose, .36, up ? 5 : 3);
  }
  function beat(c, i, last, up) {
    var own = target === 'self' || target === 'line', x = own ? c.ux : c.cx, y = own ? c.uy : c.cy, col = up ? hot[1] : ink[1];
    if (target === 'multi' && c.tiles.length) c.each(function (tx, ty, j) { emit(c, tx, ty, up, i+j); }, 5);
    else emit(c, x, y, up, i);
    c.light(x, y, up ? 43 : 32, col, .7, .55).boom(sound);
    if (last && !soft) c.shake(up ? .26 : .15).stop(up ? .05 : .025);
    if (up && last) c.wash(col, .07, .5);
    c.hits(function (tx, ty) { c.burst(tx, ty-.3, [col, ink[3], W], up ? 7 : 4, { spd: 36, up: 20, life: .42 }); }, c.lite ? 4 : 8);
  }
  ['', '_x'].forEach(function (suffix) {
    var sid = 'w_' + id + suffix, up = !!suffix;
    if (!DS.SKILLS[sid]) return;
    X.reg(sid, { tier: up ? 5 : 4, guest: id,
      cast: function (c) { H.con(c); cast(c, up); },
      beat: function (c, i, last) { beat(c, i, last, up); } });
  });
}



guest('ichigo', ['#8fd0ff','#16161e','#ffffff','#e0342c'], 'slash', 'back', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.6)), L = min(84,p.reach), l = L*q, i;
  for (i = 0; i < 8; i++) { var t = i/8; R(g,x+p.dx*l*t-1,y+4+p.dy*l*t,3,1,c[1]); }
  for (i = -5; i <= 5; i++) {
    var e = i/5, d = l-e*e*10*s, w = e*16*s, xx = x+p.dx*d-p.dy*w, yy = y-6+p.dy*d+p.dx*w;
    R(g,xx-3,yy-3,6,6,c[1]); R(g,xx-p.dx*2-2,yy-p.dy*2-2,4,4,c[2]);
  }
  if (q >= 1) spark(g,x+p.dx*l,y-6+p.dy*l,rnd(5*s),W);
});

guest('giyu', ['#6ac4ff','#2f6fa8','#d6fbff','#a8e4ff'], 'water', 'sink', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2.4)), r = 22*s*q, n = p.lean ? 8 : 14, i;
  ring(g,x,y+4,r,r*.5,n,2,c[1],0); ring(g,x,y+4,r*.62,r*.31,p.lean ? 6 : 10,2,c[3],.3);
  for (i = 0; i < 6; i++) R(g,x-r*.8+i*r*.3,y+2+(i%2)*4,rnd(r*.22)+1,1,W);
  for (i = 0; i < 4; i++) {
    var a = i*T/4+rnd(f*8)*.9, k = r*.9;
    if ((rnd(f*16)+i)%2) { R(g,x+cos(a)*k-4,y-6+sin(a)*k*.5,9,1,W); R(g,x+cos(a)*k,y-10+sin(a)*k*.5,1,9,W); }
  }
});

guest('rengoku', ['#ff7a2a','#c8322c','#ffe45c','#ffb03a'], 'fireRoar', 'back', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2)), r = 30*s*q, n = p.lean ? 6 : 10, i;
  for (i = 0; i < n; i++) {
    var a = i*T/n+f*5, h = max(3,rnd((9+4*sin(f*26+i))*s)), xx = x+cos(a)*r, yy = y+4+sin(a)*r*.5;
    R(g,xx-2,yy-h,5,h,i%2 ? c[1] : c[2]); R(g,xx-1,yy-h+2,2,max(1,h-4),c[3]);
  }
  for (i = -2; i <= 2; i++) { var hh = max(2,rnd((30-abs(i)*8)*s*sin(u01(f*1.4)*PI)*(1+.2*sin(f*30+i)))); R(g,x+i*4-2,y+2-hh,4,hh,abs(i) > 1 ? c[2] : c[1]); R(g,x+i*4-1,y+4-hh,2,max(1,hh-5),c[3]); }
});


guest('zenitsu', ['#ffe45c','#e8862a','#ffffff','#fff6a0'], 'thunderBig', 'back', 'line', function (g,p,f,x,y,s,c) {
  var q = u01(f*4), L = min(84,p.reach), n = p.lean ? 7 : 11, w = f < .5 ? 5 : 3, i;
  for (i = 0; i <= n && i <= q*n; i++) {
    var l = L*i/n, k = (i%2 ? 5 : -5)*s*(i && i < n ? 1 : 0), xx = x+p.dx*l-p.dy*k, yy = y-6+p.dy*l+p.dx*k;
    R(g,xx-w/2-1,yy-w/2-1,w+2,w+2,c[1]); R(g,xx-1,yy-1,w > 3 ? 3 : 2,w > 3 ? 3 : 2,W);
    if (i%3 === 1 && !p.lean) R(g,xx-p.dy*9*(i%2 ? 1 : -1),yy-8+p.dx*9*(i%2 ? 1 : -1),2,4,c[1]);
  }
  if (q >= 1) spark(g,x+p.dx*L,y-6+p.dy*L,rnd(6*s),W);
});

guest('yoruichi', ['#fff6c0','#5a3a8a','#ffffff','#ffe45c','#4a3a5a'], 'zap', 'spin', 'multi', function (g,p,f,x,y,s,c) {
  var d = (p.beat%4)*.07, q = u01((f-d)*6), i;
  if (q <= 0) return;
  if (f < d+.4) for (i = 0; i < 5; i++) { var k = (i%2 ? 3 : -3); R(g,x+k-1,y-34+i*7,3,7,i%2 ? c[1] : W); }
  if (!p.lean) ring(g,x,y+3,(6+10*q)*s,(3+5*q)*s,8,2,c[1],f*3);
  var z = s > 1 ? 2 : 1.5;      // 발자국: 큰 바닥 하나와 발가락 셋 (맞은 이를 가리지 않게 머리 위에 작게)
  y -= 14; B(g,x-2*z,y-9,4*z,3*z,c[5]); R(g,x-3*z,y-9-2*z,2*z,2*z,c[5]); R(g,x-z,y-9-3*z,2*z,2*z,c[5]); R(g,x+z,y-9-2*z,2*z,2*z,c[5]);
});

guest('denji', ['#ff8a3a','#5a5a68','#ffe45c','#e0342c'], 'whirl', 'back', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.5)), L = min(80,p.reach), l = L*q, hz = abs(p.dx) >= abs(p.dy), n = p.lean ? 5 : 8, i, bx = x+p.dx*l, by = y-7+p.dy*l;
  for (i = 0; i < 7; i++) { var t = i/7; R(g,x+p.dx*l*t-1,y+3+p.dy*l*t,2,2,'#7a2a22'); }
  B(g,bx-(hz ? 11 : 3),by-(hz ? 3 : 11),hz ? 22 : 6,hz ? 6 : 22,'#9a9aa4');
  for (i = 0; i < 6; i++) { var o = ((i*4+rnd(f*40))%22)-11; R(g,bx+(hz ? o : -5),by+(hz ? -5 : o),2,2,W); R(g,bx+(hz ? -o : 3),by+(hz ? 3 : -o),2,2,W); }
  B(g,bx-p.dx*14-3,by-p.dy*14-3,6,6,c[1]);
  for (i = 0; i < n; i++) { var a = hs(i,rnd(f*9))*T, r = (6+hs(i+3,rnd(f*9))*12)*s; R(g,bx+cos(a)*r,by+sin(a)*r*.7,2,2,i%3 ? c[3] : c[4]); }
});


guest('mikasa', ['#e8eef8','#4a6b52','#e0443c','#ffffff'], 'slash', 'spin', 'multi', function (g,p,f,x,y,s,c) {
  var d = (p.beat%4)*.07, q = u01((f-d)*5), i;
  if (f < d+.35) dots(g,x+p.bx*.8,y+p.by*.8-10,x,y-8,5,1,c[1]);
  if (q <= 0) return;
  for (i = -3; i <= 3; i++) {
    if (abs(i) > q*3.5) continue;
    var w = abs(i) < 2 ? 3 : 2;
    R(g,x+i*4*s-1,y-7+i*4*s-1,w,w,i ? c[1] : W); R(g,x+i*4*s-1,y-7-i*4*s-1,w,w,i ? c[1] : W);
  }
  R(g,x-8*s,y-18*s,4,2,c[3]); R(g,x-10*s,y-16*s,3,2,c[3]);
  if (q >= 1 && f < d+.6) spark(g,x,y-7,rnd(4*s),W);
});

guest('hitsugaya', ['#8fdcff','#2f6fa8','#f4f8ff','#d8f6ff'], 'iceBreak', 'rise', 'multi', function (g,p,f,x,y,s,c) {
  var d = (p.beat%4)*.06, q = ease(u01((f-d)*3)), r = 13*s*q, i, j;
  if (q <= 0) return;
  for (i = 0; i < 6; i++) {
    var a = i*T/6+.5;
    for (j = 1; j <= 3; j++) R(g,x+cos(a)*r*j/3-1,y-7+sin(a)*r*j/3-1,j === 3 ? 3 : 2,j === 3 ? 3 : 2,j === 3 ? W : c[1]);
  }
  B(g,x-1,y-8,3,3,W); if (!p.lean) ring(g,x,y+4,r*.9,r*.45,4,2,c[3],0);
});

guest('mustang', ['#ff7a2a','#c8322c','#ffe45c','#ffb03a'], 'emberPop', 'back', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01((f-.12)*1.7)), r = 46*s*q, n = p.lean ? 8 : 12, i;
  if (f < .2) { spark(g,x+p.dx*7,y-14,3,c[3]); return; }
  ring(g,x,y+4,r*.5,r*.25,8,2,c[3],f*4);
  for (i = 0; i < n; i++) {
    var a = i*T/n+.2, h = max(3,rnd((10+5*sin(f*24+i*2))*s*(1-q*.4))), xx = x+cos(a)*r, yy = y+4+sin(a)*r*.5;
    R(g,xx-2,yy-h,5,h,i%2 ? c[1] : c[2]); R(g,xx-1,yy-h+2,2,max(1,h-4),c[3]); R(g,xx,yy-h-3,2,2,'#5a5a68');
  }
});


guest('alphonse', ['#8fd0ff','#5a6478','#c9d2e4','#c8f0ff','#9aa4b8'], 'shieldSlam', 'back', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2.2)), r = 30*s*q, k = u01((f-.15)*5), i;
  ring(g,x,y+4,r,r*.5,p.lean ? 10 : 16,2,c[1],0);
  for (i = 0; i < 3; i++) { var a = i*T/3-PI/2, b = a+T/3; dots(g,x+cos(a)*r,y+4+sin(a)*r*.5,x+cos(b)*r,y+4+sin(b)*r*.5,p.lean ? 3 : 5,2,c[1]); }
  for (i = 0; i < 4; i++) { var z = i*T/4+rnd(f*9); R(g,x+cos(z)*r*.8,y-2+sin(z)*r*.4-(i%2)*5,2,4,W); }
  stamp(g,FIST,c,x+p.dx*(4+12*k),y-8,s > 1 ? 3 : 2);
});

guest('todo', ['#b08ae8','#3a2a5a','#ffe45c','#e0342c','#e8b890'], 'punch', 'hop', 'self', function (g,p,f,x,y,s,c) {
  var k = u01(f*6), gap = rnd(9*(1-k)), e = ease(u01((f-.16)/.84)), r = 30*s, n = p.lean ? 4 : 7, i;
  for (i = 0; i < n; i++) {
    var a = -2.6+i*.32+e*3.2;
    R(g,x+cos(a)*r-1,y+3+sin(a)*r*.5-1,3,3,i === n-1 ? W : c[1]); R(g,x-cos(a)*r-1,y+3-sin(a)*r*.5-1,3,3,i === n-1 ? W : c[3]);
  }
  stamp(g,HAND,c,x-5-gap,y-24,2); stamp(g,HAND,c,x+5+gap,y-24,2,true);
  if (k >= 1 && f < .5) { spark(g,x,y-24,rnd(6*s),W); R(g,x-1,y-36,2,5,W); R(g,x-9,y-33,2,2,W); R(g,x+8,y-33,2,2,W); }
});

guest('panda', ['#f4f0e8','#22222c','#ff9db8','#c8c8d0','#22222c'], 'quakeHit', 'hop', 'self', function (g,p,f,x,y,s,c) {
  var i, n = p.lean ? 8 : 12;
  for (i = 0; i < 2; i++) {
    var ph = (f*3+i*.5)%1, up = sin(ph*PI)*18*s, px = x+(i ? 13 : -13)*s, hit = ph < .18 || ph > .9;
    stamp(g,PAW,c,px,y-10-up,s > 1 ? 3 : 2);
    if (hit) { ring(g,px,y+4,12*s,6*s,6,2,W,0); R(g,px-8*s,y-2,2,2,c[1]); R(g,px+7*s,y-3,2,2,c[1]); }
  }
  ring(g,x,y+4,34*s*ease(f),17*s*ease(f),n,2,c[1],0);
});


guest('byakuya', ['#ff9db8','#c85a8a','#ffd0e0','#ffb8d0'], 'whirl', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var n = p.lean ? 12 : 24, q = ease(u01(f*1.8)), i;
  for (i = 0; i < n; i++) {
    var t = i/n, a = t*T*3+f*9, r = (6+t*20)*s*q, yy = y+2-t*30*s*q+sin(a)*r*.35;
    R(g,x+cos(a)*r-1,yy-1,3,2,i%3 ? c[1] : c[3]); if (i%4 === 0) R(g,x+cos(a)*r,yy-2,1,1,W);
  }
  if (f > .35) for (i = -1; i <= 1; i += 2) { B(g,x+i*15*s-1,y-18,2,16,'#dfe6f4'); R(g,x+i*15*s-3,y-3,6,2,'#f7c75b'); }
});

guest('edward', ['#8fd0ff','#6a5a4a','#c8b090','#c8f0ff'], 'quakeHit', 'sink', 'self', function (g,p,f,x,y,s,c) {
  var n = p.lean ? 6 : 8, i;
  ring(g,x,y+4,12*s,6*s,8,2,c[1],f*5);
  for (i = 0; i < n; i++) {
    var a = i*T/n+.3, q = ease(u01((f-i*.02)*3.4)), r = 24*s, h = (16+(i%2)*7)*s*q, bx = x+cos(a)*r, by = y+5+sin(a)*r*.5, lean = cos(a)*h*.35;
    if (h < 2) continue;
    R(g,bx-3,by-h*.4,7,rnd(h*.4)+1,c[2]); R(g,bx-2+lean*.5,by-h*.75,5,rnd(h*.36)+1,c[3]); R(g,bx-1+lean,by-h,3,rnd(h*.27)+1,c[3]); R(g,bx-3,by-h*.4,2,rnd(h*.4),c[3]);
  }
  for (i = 0; i < 4; i++) { var z = i*T/4+rnd(f*10); R(g,x+cos(z)*16*s,y-4+sin(z)*8*s,2,4,W); }
});

guest('erwin', ['#7ad84a','#4a6b52','#ffffff','#b8ff6a'], 'shout', 'back', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.4)), L = min(84,p.reach), n = p.lean ? 3 : 5, i, j;
  for (i = 0; i < n; i++) {
    var l = L*q*(1-i*.18); if (l < 2) continue;
    for (j = -2; j <= 2; j++) { var a = abs(j); R(g,x+p.dx*(l-a*4)-p.dy*j*5*s-1,y-6+p.dy*(l-a*4)+p.dx*j*5*s-1,3,3,i ? c[1] : W); }
  }
  for (i = 0; i < 5; i++) R(g,x+p.dx*L*q*i/5+sin(i*3)*3,y+4+p.dy*L*q*i/5-f*5,3,2,'#c8b090');
  var h = rnd(40*s*u01(f*3)); R(g,x-1,y-10-h,2,h,c[1]); R(g,x-3,y-12-h,6,4,c[1]); R(g,x+3,y-14-h,4,3,'#c8d8c0');
});


guest('nobara', ['#e0443c','#22222c','#d8c08a','#ff8a5a','#d8c08a'], 'curse', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var k = u01(f*5), e = ease(u01((f-.25)/.5)), dy = y-34*s, i, j;
  stamp(g,DOLL,c,x,dy,s > 1 ? 3 : 2);
  B(g,x-1,dy-8*(1-k)-6,2,8,'#c9d2e4'); R(g,x-2,dy-8*(1-k)-7,4,2,'#c9d2e4');
  if (k < 1) { B(g,x+4,dy-16+rnd(k*6),8,5,'#5a5a68'); R(g,x+7,dy-11+rnd(k*6),2,9,'#7a4a2c'); }
  if (f > .25) for (i = 0; i < 6; i++) {
    var a = i*T/6+.4, r = 15*s*e;
    for (j = 1; j <= 3; j++) R(g,x+cos(a)*r*j/3-1,y-7+sin(a)*r*.8*j/3-1,j === 3 ? 2 : 3,j === 3 ? 2 : 3,j === 3 ? c[1] : c[2]);
  }
  if (f > .25 && f < .6) spark(g,x,y-7,rnd(5*s),c[1]);
});

guest('aki', ['#f08a2a','#a8501c','#ffe45c','#ffb03a'], 'hook', 'sink', 'tile', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*3)), z = s > 1 ? 4 : 3, bite = f > .4 && f < .56 ? 3 : 0, hy = y+8-22*q*s+bite, i;
  R(g,x-14*s,y+5,rnd(28*s),3,'#1b162688');
  stamp(g,FOX,c,x,hy,z);
  for (i = -2; i <= 2; i++) R(g,x+i*z*1.6-1,hy+z*3.6+(bite ? 0 : 2),2,3,W);
  if (bite) { R(g,x-16*s,y-8,5,2,W); R(g,x+12*s,y-8,5,2,W); R(g,x-1,y-26*s,2,5,W); }
});

guest('inumaki', ['#b08ae8','#5a3a8a','#f4f0e8','#ff9ad8'], 'shout', 'back', 'multi', function (g,p,f,x,y,s,c) {
  var d = (p.beat%4)*.05, i;
  var k = ((f-d)*2)%1, z = s > 1 ? 2 : 1.5, sy = y-24*s;
  if (f > d && k < .9) ring(g,x,y-7,(16-13*k)*s,(16-13*k)*s,p.lean ? 5 : 8,2,c[1],0);
  if (f > d+.2) { B(g,x-3*z,sy-3*z,6*z,6*z,c[1]); R(g,x-2*z,sy-2*z,4*z,4*z,c[3]); R(g,x-z,sy-z,2*z,2*z,c[2]); R(g,x-2*z,sy+3*z,z,2*z,W); R(g,x+z,sy+3*z,z,2*z,W); }      // 입가의 무늬: 눈 하나와 송곳니 둘
});


guest('akaza', ['#8fd0ff','#2f4fa8','#ff9db8','#c8f0ff'], 'frost', 'sink', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2.2)), r = 44*s*q, i, j, m = p.lean ? 3 : 5;
  for (i = 0; i < 6; i++) {
    var a = i*T/6+f*.6, cx = cos(a), sy = sin(a)*.5;
    for (j = 1; j <= m; j++) R(g,x+cx*r*j/m-1,y+4+sy*r*j/m-1,j === m ? 3 : 2,j === m ? 3 : 2,j === m ? W : c[1]);
    R(g,x+cx*r*.6+cos(a+1)*r*.2-1,y+4+sy*r*.6+sin(a+1)*r*.1-1,2,2,c[1]); R(g,x+cx*r*.6+cos(a-1)*r*.2-1,y+4+sy*r*.6+sin(a-1)*r*.1-1,2,2,c[1]);
  }
  ring(g,x,y+4,r*.3,r*.15,6,2,c[3],-f*3);
  if (f > .3 && f < .7) spark(g,x,y-6,rnd(5*s),W);
});

guest('nezuko', ['#ff7ab8','#c83a7a','#ffd0e8','#ff5a8a'], 'kick', 'hop', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2)), r = 28*s*q, n = p.lean ? 6 : 10, i, d = p.dx < 0 ? -1 : 1;
  for (i = 0; i < n; i++) {
    var a = i*T/n+.3, h = max(3,rnd((8+4*sin(f*28+i*2))*s)), xx = x+cos(a)*r, yy = y+4+sin(a)*r*.5;
    R(g,xx-2,yy-h,4,h,c[1]); R(g,xx-1,yy-h+2,2,max(1,h-3),c[3]); R(g,xx-2,yy-2,4,2,c[2]);
  }
  for (i = 0; i < 7; i++) { var b = -2.4+i*.5+f*4; R(g,x+d*cos(b)*14*s-1,y-8+sin(b)*10*s-1,3,3,i > 4 ? W : c[1]); }
});

guest('yor', ['#f2c84a','#22222c','#e0342c','#ffe98a'], 'slash', 'spin', 'multi', function (g,p,f,x,y,s,c) {
  var d = (p.beat%3)*.08, q = u01((f-d)*5), i, j;
  if (q <= 0) return;
  for (i = 0; i < 3; i++) {
    var a = -PI/2+(i-1)*1.1, ax = cos(a), ay = sin(a), o = 22*s*(1-q)+3;
    for (j = 0; j < 5; j++) R(g,x+ax*(o+j*4)-1,y-7+ay*(o+j*4)-1,2,2,j ? c[1] : W);
    R(g,x+ax*(o+21)-2,y-7+ay*(o+21)-2,4,4,K);
  }
  if (q >= 1) for (i = 0; i < 3; i++) { var t = u01((f-d-.2)*1.6); R(g,x+(i-1)*7*s+sin(f*8+i)*3,y-12+t*16,3,2,c[3]); }
});


guest('unohana', ['#5ab8a8','#2a6a5a','#8aff9a','#8ae0d0'], 'heal', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var a = f*T*.8-1, n = p.lean ? 4 : 8, i;
  ring(g,x,y+4,34*s*ease(f),17*s*ease(f),p.lean ? 8 : 12,2,c[1],0);
  for (i = 0; i < n; i++) { var u = (f+hs(i,6))%1; R(g,x+(hs(i+2,6)-.5)*70*s,y-u*40,2,2,c[3]); R(g,x+(hs(i+2,6)-.5)*70*s-1,y-u*40+1,4,1,c[3]); }
  for (i = 1; i <= 4; i++) R(g,x+cos(a-i*.16)*24*s-1,y-30+sin(a-i*.16)*8*s,2,2,c[2]);
  stamp(g,RAY,c,x+cos(a)*24*s,y-30+sin(a)*8*s,s > 1 ? 3 : 2);
}, true);

guest('anya', ['#ff9db8','#c85a8a','#ffe45c','#ffc8dc','#d8b070'], 'holy', 'hop', 'self', function (g,p,f,x,y,s,c) {
  var n = p.lean ? 3 : 6, i;
  for (i = 0; i < 2; i++) { var k = (f*1.5+i*.5)%1; ring(g,x,y-20,(6+20*k)*s,(4+12*k)*s,8,2,i ? c[3] : c[1],0); }
  for (i = 0; i < n; i++) {
    var u = (f*.9+hs(i,4))%1, px = x+(hs(i+3,4)-.5)*76*s, py = y-44+u*46;
    B(g,px-2,py-2,4,4,c[5]); B(g,px-1,py+2,4,4,c[5]);
  }
  for (i = 0; i < (p.lean ? 2 : 4); i++) { var a = i*T/4+f*3; spark(g,x+cos(a)*26*s,y-18+sin(a)*12*s,rnd(3*s),c[3]); }
}, true);

guest('leorio', ['#8aff9a','#2f4fa8','#ffffff','#c8ffd0','#7a4a2c'], 'heal', 'hop', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2)), n = p.lean ? 7 : 12, i;
  for (i = 0; i < n; i++) { var t = i/n, a = t*T*1.5+f*6; R(g,x+cos(a)*(8+t*26)*s*q-1,y-8-t*26*q+sin(a)*5,3,2,i%2 ? W : '#e8e0d0'); }
  for (i = 0; i < (p.lean ? 2 : 4); i++) {
    var u = (f+hs(i,9))%1, gx = x+(hs(i+2,9)-.5)*64*s, gy = y-8-u*36;
    R(g,gx-1,gy-3,3,7,c[1]); R(g,gx-3,gy-1,7,3,c[1]);
  }
  stamp(g,CASE,c,x,y-6-4*q,s > 1 ? 3 : 2);
}, true);


guest('megumi', ['#7a8ad8','#16161e','#f4f0e8','#a8b8ff','#e0342c'], 'dark', 'sink', 'tile', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2.6)), r = 30*s*q, i, up = ease(u01((f-.2)*2.4));
  for (i = -2; i <= 2; i++) { var w = rnd(r*Math.sqrt(1-i*i/6.5)); R(g,x-w,y+3+i*3,w*2,3,c[2]); }
  ring(g,x,y+4,r,r*.5,p.lean ? 8 : 12,2,c[1],f*2);
  for (i = 0; i < (p.lean ? 3 : 6); i++) { var a = i*T/6+.4, h = rnd((8+6*sin(f*14+i))*s*q); R(g,x+cos(a)*r*.8-1,y+3+sin(a)*r*.4-h,2,h,c[2]); }
  stamp(g,DOG,[K,c[1],c[2],c[5],W],x-9*s,y+8-20*up,s > 1 ? 3 : 2); stamp(g,DOG,[K,c[1],c[2],c[5],c[2]],x+9*s,y+10-18*up,s > 1 ? 3 : 2,true);
});

guest('jogo', ['#ff7a2a','#3a2a2a','#ffe45c','#ffb03a'], 'meteorHit', 'sink', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(f), r = 44*s*q, n = p.lean ? 6 : 10, i;
  ring(g,x,y+4,r,r*.5,12,3,c[1],0);
  for (i = 0; i < n; i++) {
    var a = i*T/n+.5, t = u01((f-.1-(i%3)*.05)*1.5), lx = x+cos(a)*(8+34*t)*s, ly = y+2+sin(a)*14*s*t-sin(t*PI)*30*s;
    B(g,lx-2,ly-2,5,5,c[1]); R(g,lx-1,ly-1,3,3,c[3]); R(g,lx-cos(a)*4,ly+3,2,2,c[2]);
  }
  R(g,x-10,y-2,20,6,c[2]); R(g,x-7,y-7,14,5,c[2]); R(g,x-5,y-8,10,2,c[1]);
  for (i = -1; i <= 1; i++) { var h = max(2,rnd((16-abs(i)*5)*s*(1+.3*sin(f*30+i)))); R(g,x+i*4-1,y-8-h,3,h,i ? c[1] : c[3]); }
});

guest('rukia', ['#d8f6ff','#6ab0e8','#ffffff','#ffffff'], 'iceBreak', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*3)), r = 22*s*q, h = rnd(70*s*ease(u01((f-.2)*2.6))), i;
  ring(g,x,y+4,r,r*.5,p.lean ? 10 : 16,2,W,f); ring(g,x,y+4,r*.7,r*.35,8,2,c[2],-f);
  if (h > 2) {
    var w = rnd(r*.7);
    R(g,x-w-1,y+4-h,w*2+2,h,c[2]); R(g,x-w+1,y+4-h,w*2-2,h,c[1]); R(g,x-w+2,y+4-h,2,h,W); R(g,x+w-4,y+6-h,2,max(1,h-4),c[2]);
    for (i = 0; i < 4; i++) R(g,x-w+3+i*(w*2-6)/3,y+4-h+((i*7+3)%max(4,h-2)),3,1,W);
  }
  if (f > .5 && !p.lean) for (i = 0; i < 4; i++) spark(g,x+(i-1.5)*13*s,y-20-i%2*14-rnd((f-.5)*20),2,W);
});


guest('makima', ['#e0443c','#3a3a48','#ffe45c','#ff8a5a'], 'ward', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var m = Math.sqrt(p.bx*p.bx+p.by*p.by) || 1, k = u01(f*8), i, j;
  if (f < .2) dots(g,x+p.bx*(1-k),y+p.by*(1-k)-8,x+p.bx*(1-k)*.7,y+p.by*(1-k)*.7-8,3,2,W);
  for (i = 0; i < 3; i++) { var t = ((f-.1)*1.6+i/3)%1, r = (26-22*t)*s; if (f > .1) ring(g,x,y-7,r,r*.8,p.lean ? 6 : 10,t > .7 ? 3 : 2,i === 1 ? c[3] : c[1],i+f*2); }
  if (f > .1) for (j = 0; j < 6; j++) { var a = j*T/6+f*2; R(g,x+cos(a)*30*s-2,y-7+sin(a)*20*s-1,4,3,c[2]); R(g,x+cos(a)*30*s-1,y-7+sin(a)*20*s,2,1,'#9a9aa4'); }
  if (f > .45 && f < .7) spark(g,x,y-7,rnd(6*s),W);
});

guest('mahito', ['#8a9ab8','#3a3a58','#c8e8ff','#b8a8e8','#f2d6b0'], 'curse', 'back', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.5)), L = min(84,p.reach), l = L*q, n = p.lean ? 5 : 9, i, hx = x+p.dx*l, hy = y-7+p.dy*l;
  for (i = 0; i < n; i++) { var t = i/n, w = sin(t*7+f*12)*4*s; R(g,x+p.dx*l*t-p.dy*w-2,y-7+p.dy*l*t+p.dx*w-2,4,4,c[5]); }
  B(g,hx-4,hy-4,8,8,c[5]);
  for (i = -1; i <= 1; i++) { var e = rnd((5+2*sin(f*20+i))*s); B(g,hx+p.dx*(4+e/2)-p.dy*i*4-1-(p.dx ? e/2 : 0),hy+p.dy*(4+e/2)+p.dx*i*4-1-(p.dy ? e/2 : 0),p.dx ? e : 2,p.dx ? 2 : e,c[5]); }
  for (i = 0; i < (p.lean ? 2 : 5); i++) { var u = (f+hs(i,5))%1; R(g,x+p.dx*l*hs(i+2,5)-1,y-10+p.dy*l*hs(i+2,5)-u*18,2,3,c[3]); R(g,x+p.dx*l*hs(i+2,5),y-12+p.dy*l*hs(i+2,5)-u*18,1,2,c[1]); }
});

guest('hisoka', ['#ff7ab8','#c85a9a','#ffe45c','#ff5a8a'], 'hook', 'back', 'self', function (g,p,f,x,y,s,c) {
  var out = ease(u01(f*3)), back = ease(u01((f-.5)*2.4)), r = 44*s*out*(1-back*.75), n = p.lean ? 5 : 8, m = p.lean ? 3 : 5, i, j;
  for (i = 0; i < n; i++) {
    var a = i*T/n+.25, ex = x+cos(a)*r, ey = y-6+sin(a)*r*.55;
    for (j = 1; j < m; j++) { var t = j/m, sag = sin(t*PI)*(back > 0 ? 0 : 4); R(g,x+(ex-x)*t-1,y-6+(ey-y+6)*t+sag-1,2,2,j%2 ? c[1] : c[3]); }
    B(g,ex-2,ey-3,4,6,W); R(g,ex-1,ey-1,2,2,i%2 ? '#e0342c' : K);
  }
  if (back > 0 && f < .8) spark(g,x,y-6,rnd(5*s),c[1]);
});
})();





var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, H = DS.WI_FXH;
if (!X || !X.reg || !H || !DS.WI_KR_IDS) return;
var R = H.rect, W = '#fffff1', K = '#1b1626', PI = Math.PI, T = PI * 2;
var sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, rnd = Math.round, hs = X.hs, ease = X.ease;
function u01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }

function B(g, x, y, w, h, col) { R(g, x-1, y-1, w+2, h+2, K); R(g, x, y, w, h, col); }
function spark(g, x, y, r, col) { R(g, x-r, y, r*2+1, 1, col); R(g, x, y-r, 1, r*2+1, col); R(g, x-1, y-1, 3, 3, W); }
function ring(g, x, y, rx, ry, n, w, col, ph) {
  for (var i = 0; i < n; i++) { var a = i*T/n + (ph || 0); R(g, x+cos(a)*rx-w/2, y+sin(a)*ry-w/2, w, w, col); }
}
function dots(g, x0, y0, x1, y1, n, w, col) {
  for (var i = 0; i < n; i++) { var t = n > 1 ? i/(n-1) : 0; R(g, x0+(x1-x0)*t-w/2, y0+(y1-y0)*t-w/2, w, w, col); }
}

function stamp(g, rows, c, x, y, z, flip) {
  var dx = flip ? -z : z, left = x - rows[0].length*dx/2, top = y - rows.length*z/2;
  for (var i = 0; i < rows.length; i++) {
    var row = rows[i];
    for (var j = 0, k; j < row.length; j = k) {
      for (k = j+1; k < row.length && row[k] === row[j]; k++) {}
      if (row[j] !== '.') R(g, flip ? left+k*dx : left+j*dx, top+i*z, (k-j)*z, z, c[row.charCodeAt(j)-48]);
    }
  }
}

function disc(g, x, y, r, col) {
  for (var i = -3; i < 3; i++) { var h = r/3, m = (i+.5)*h, w = rnd(Math.sqrt(max(0, r*r-m*m))); if (w > 0) R(g, x-w, y+rnd(i*h), w*2, Math.ceil(h), col); }
}

function disc(g, x, y, r, col) {
  for (var i = -3; i < 3; i++) { var h = r/3, m = (i+.5)*h, w = rnd(Math.sqrt(max(0, r*r-m*m))); if (w > 0) R(g, x-w, y+rnd(i*h), w*2, Math.ceil(h), col); }
}
var FIST = ['.0000000.','050505050','055555550','055555550','000000550','055550550','.0222220.','.0000000.'];
var ROBOT = ['...030...','..01110..','.0111110.','.0144410.','.0141410.','.0111110.','003333300','013111310','011131110','.0110110.'];
var SHOE = ['..0000...','.022220..','0222222000','0222222220','.000000000'].map(function (r) { return (r + '..........').slice(0, 10); });
var BOOK = ['000000000','044404440','041404140','044404440','041404140','044404440','000000000'];
var BOWL = ['.3.3.3...','..3.3.3..','000000000','044444440','.0444440.','..00000..'];
var CARD = ['00000','01110','01310','01110','00000'];
var CROWN = ['3...3...3','33.333.33','333333333','.3333333.'];


function guest(id, cols, sound, pose, target, draw, soft) {
  var ink = [K, cols[0], cols[1], cols[2], W].concat(cols.slice(4)), hot = ink.slice(), name = 'wi_kr_' + id;
  hot[1] = cols[3];
  X.kind(name, { L: 1, draw: function (g, p, f, time, view, x, y) {
    g.globalAlpha = X.env(f, .08, .23);
    draw(g, p, p.still ? .48 : f, x, y, p.up ? 1.3 : 1, p.up ? hot : ink);
    g.globalAlpha = 1;
  } });
  function emit(c, x, y, up, i) {
    c.fx(name, { x: x, y: y, up: up, still: c.calm, lean: c.lite, dx: c.dx, dy: c.dy, bx: (c.ux-x)*16, by: (c.uy-y)*16,
      reach: max(1, c.tiles.length)*16-2, beat: i, dur: up ? 1.07 : .87 });
  }
  function cast(c, up) {
    c.dim(up ? 1.3 : .92).castPose(ink[1]).light(c.ux, c.uy, 29, ink[1], .55, .46);
    if (!c.calm) c.pose(pose, .36, up ? 5 : 3);
  }
  function beat(c, i, last, up) {
    var own = target === 'self' || target === 'line', x = own ? c.ux : c.cx, y = own ? c.uy : c.cy, col = up ? hot[1] : ink[1];
    if (target === 'multi' && c.tiles.length) c.each(function (tx, ty, j) { emit(c, tx, ty, up, i+j); }, 5);
    else emit(c, x, y, up, i);
    c.light(x, y, up ? 43 : 32, col, .7, .55).boom(sound);
    if (last && !soft) c.shake(up ? .26 : .15).stop(up ? .05 : .025);
    if (up && last) c.wash(col, .07, .5);
    c.hits(function (tx, ty) { c.burst(tx, ty-.3, [col, ink[3], W], up ? 7 : 4, { spd: 36, up: 20, life: .42 }); }, c.lite ? 4 : 8);
  }
  ['', '_x'].forEach(function (suffix) {
    var sid = 'w_' + id + suffix, up = !!suffix;
    if (!DS.SKILLS[sid]) return;
    X.reg(sid, { tier: up ? 5 : 4, guest: id,
      cast: function (c) { H.con(c); cast(c, up); },
      beat: function (c, i, last) { beat(c, i, last, up); } });
  });
}



guest('junghyuk', ['#f7c75b','#16161e','#c9d2e4','#fff1b6'], 'slash', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var m = Math.sqrt(p.bx*p.bx+p.by*p.by), ax = m ? -p.bx/m : p.dx, ay = m ? -p.by/m : p.dy, q = u01(f*5), n = p.lean ? 7 : 11, i;
  for (i = 0; i < n && i <= q*(n-1); i++) {
    var t = i/(n-1)-.5, w = rnd((1-abs(t)*2)*4*s)+1, xx = x+(ax*.4-ay)*t*40*s, yy = y-7+(ay*.4+ax)*t*40*s;
    R(g,xx-w-1,yy-w-1,w*2+2,w*2+2,c[1]); R(g,xx-w,yy-w,w*2,w*2,c[2]);
  }
  if (q >= 1 && f < .6) { spark(g,x,y-7,rnd(6*s),W); R(g,x-20*s,y-7,rnd(40*s),1,W); }
});

guest('igris', ['#e0443c','#5a1c1c','#c9d2e4','#b08aff'], 'slash', 'back', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.8)), L = min(84,p.reach), n = p.lean ? 8 : 12, hz = abs(p.dx) >= abs(p.dy), i;
  for (i = 0; i < n && i <= q*n; i++) {
    var l = L*i/n, h = rnd((10-abs(i-n/2)*.9)*s)+2, xx = x+p.dx*l, yy = y-4+p.dy*l;
    R(g,xx-(hz ? 2 : h/2),yy-(hz ? h/2 : 2),hz ? 5 : h,hz ? h : 5,i%2 ? c[1] : c[2]); R(g,xx-1,yy-1,2,2,W);
  }
  B(g,x+p.dx*4-1,y-30+rnd(22*q),3,18,c[3]); R(g,x+p.dx*4-4,y-13+rnd(22*q),9,2,'#f7c75b');
});

guest('hooni', ['#6a9aff','#27447a','#e0443c','#a8c8ff'], 'shieldSlam', 'hop', 'self', function (g,p,f,x,y,s,c) {
  var q = u01(f*3.4), e = ease(u01((f-.28)/.72)), r = 32*s*e, z = s > 1 ? 4 : 3;
  if (f > .28) { ring(g,x,y+4,r,r*.5,p.lean ? 10 : 16,2,c[1],0); ring(g,x,y+4,r*.6,r*.3,8,2,W,.4); }
  R(g,x-10*s,y+5,rnd(20*s),3,'#1b162688');
  stamp(g,ROBOT,c,x,y-8-z*3-50*(1-q)*(1-q),z);
});


guest('hani', ['#e0443c','#7a1c20','#ffffff','#ff8a5a'], 'kick', 'back', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.5)), L = min(80,p.reach), l = L*q, n = p.lean ? 4 : 7, i, fx = x+p.dx*l, fy = y+p.dy*l;
  for (i = 0; i < n; i++) { var t = i/n, m = rnd(3+t*3); R(g,x+p.dx*l*t-m/2,y+4+p.dy*l*t-f*6*(1-t)-m/2,m,m,'#e8dcc8'); }
  for (i = 0; i < 3; i++) R(g,fx-p.dx*(8+i*5)-(p.dx ? 3 : 0),fy-10+i*5,p.dx ? 7 : 1,p.dx ? 1 : 7,W);
  stamp(g,SHOE,[K,c[1],W],fx,fy+2-abs(sin(f*26))*5,2,p.dx < 0);
  var gx = x+p.dx*(L+6), gy = y-7+p.dy*(L+6), cut = q > .92 ? rnd(8*s) : 0;
  R(g,gx-(p.dx ? 1 : 12)-(p.dx ? 0 : cut),gy-(p.dx ? 12 : 1)-(p.dx ? cut : 0),p.dx ? 2 : 10,p.dx ? 10 : 2,c[3]); R(g,gx-(p.dx ? 1 : -2)+(p.dx ? 0 : cut),gy+(p.dx ? 2 : -1)+(p.dx ? cut : 0),p.dx ? 2 : 10,p.dx ? 10 : 2,c[3]);
});

guest('rak', ['#e0443c','#3f8a4a','#ffb03a','#ff8a5a'], 'charge', 'back', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.6)), L = min(94,p.reach), l = L*q, n = p.lean ? 6 : 10, i;
  for (i = 0; i < n; i++) { var t = i/n; R(g,x+p.dx*l*t-1,y-7+p.dy*l*t-1,3,3,i%2 ? c[1] : c[3]); }
  for (i = 0; i < 5; i++) { var w = (4-i)*1.4*s; R(g,x+p.dx*(l+i*3)-p.dy*w-1,y-7+p.dy*(l+i*3)+p.dx*w-1,3,3,W); R(g,x+p.dx*(l+i*3)+p.dy*w-1,y-7+p.dy*(l+i*3)-p.dx*w-1,3,3,W); }
  if (!p.lean) for (i = 0; i < 5; i++) { var u = u01(q*1.3-i*.12); B(g,x+p.dx*l*(i+1)/6-1,y+2+p.dy*l*(i+1)/6-rnd(sin(u*PI)*14*s),3,3,'#9a8a7a'); }
});

guest('kiyoung', ['#f5cf3f','#22222c','#ffffff','#fff07a'], 'swoosh', 'hop', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.4)), L = min(94,p.reach), l = L*q, i;
  for (i = 1; i <= 5; i++) R(g,x+p.dx*l*i/6-2,y+3+p.dy*l*i/6-f*5,4,3,'#e8dcc8');
  stamp(g,SHOE,[K,c[2],c[2]],x+p.dx*l,y-10+p.dy*l-sin(f*PI)*14*s,s > 1 ? 3 : 2,(rnd(f*10)%2 > 0) !== (p.dx < 0));
  var bx = x+p.dx*l*.45, by = y+3+p.dy*l*.45;
  R(g,bx-4,by-1,9,3,K); R(g,bx-3,by,7,1,c[1]); R(g,bx-5,by-3,3,3,c[1]); R(g,bx+3,by-3,3,3,c[1]); R(g,bx-1,by-4,2,3,'#7a4a2c');
});


guest('pororo', ['#6a9aff','#27447a','#f2a03a','#a8c8ff'], 'quakeHit', 'hop', 'tile', function (g,p,f,x,y,s,c) {
  var q = u01(f*3), e = ease(u01((f-.33)/.67)), by = y-8-64*(1-q*q), n = p.lean ? 5 : 8, i, r = rnd(7*s);
  R(g,x-r,y+5,r*2,3,'#1b162688');
  if (q < 1 || f < .5) { disc(g,x,by,r+1,K); disc(g,x,by,r,c[1]); R(g,x-rnd(r*.5),by,r,rnd(r*.6),W); R(g,x-1,by+1,3,2,c[3]); R(g,x-r,by-r+1,r*2,2,'#d8a04a'); }
  if (f > .33) { ring(g,x,y+4,30*s*e,15*s*e,12,2,W,0); for (i = 0; i < n; i++) { var a = i*T/n+.3; B(g,x+cos(a)*(8+22*e)*s-2,y+sin(a)*8*s-rnd(sin(e*PI)*18*s)-2,4,4,W); } }
});

guest('douner', ['#ffe45c','#a85a2c','#8fd0ff','#fff6a0'], 'chant', 'spin', 'multi', function (g,p,f,x,y,s,c) {
  var d = (p.beat%4)*.07, q = u01((f-d)*4), ny = y-40+30*q, i;
  if (q <= 0) return;
  if (q < 1) { B(g,x-2,ny,4,3,c[1]); R(g,x+1,ny-7,1,7,K); R(g,x+1,ny-7,4,2,K); R(g,x-1,ny-10,1,3,c[3]); }
  else { spark(g,x,y-8,rnd(5*s),c[1]); if (!p.lean) for (i = 0; i < 4; i++) { var a = i*T/4+f*6; R(g,x+cos(a)*11*s-1,y-8+sin(a)*8*s-1,2,2,i%2 ? c[3] : W); } ring(g,x,y+4,9*s,4.5*s,6,1,c[3],f*3); }
});

guest('beru', ['#6ac4ff','#2a2a40','#b8ff9a','#8aff9a'], 'shout', 'back', 'multi', function (g,p,f,x,y,s,c) {
  var d = (p.beat%4)*.06, k = ((f-d)*2.2)%1, i;
  if (f <= d) return;
  ring(g,x,y-7,(15-11*k)*s,(15-11*k)*s,p.lean ? 6 : 9,2,c[1],k*2);
  for (i = -1; i <= 1; i += 2) { R(g,x+i*6*s-1,y-22*s,2,7,c[2]); R(g,x+i*9*s-1,y-25*s,2,5,c[2]); R(g,x+i*4*s-1,y-16*s,2,3,W); }
  if (f > d+.3) R(g,x-1,y-9,3,3,W);
});


guest('gildong', ['#d8b070','#7a4a2c','#ffffff','#ffe08a'], 'whirl', 'spin', 'self', function (g,p,f,x,y,s,c) {
  var d = p.dx < 0 ? -1 : 1, a = -1.4+d*T*1.3*ease(f), r = 26*s, n = p.lean ? 6 : 10, i;
  for (i = n; i >= 1; i--) { var b = a-d*i*.2, m = rnd(3+i*.3); R(g,x+cos(b)*r-m/2,y+2+sin(b)*r*.55-m/2,m,m,'#e8dcc8'); }
  for (i = 1; i <= 5; i++) R(g,x+cos(a)*r*i/6-1,y-4+sin(a)*r*.55*i/6-1,3,3,c[2]);
  var hx = x+cos(a)*r, hy = y-4+sin(a)*r*.55;
  B(g,hx-4,hy-4,8,8,c[1]); R(g,hx-4,hy-4,8,2,'#e0443c'); R(g,hx-2,hy-1,1,5,c[2]); R(g,hx+1,hy-1,1,5,c[2]);
  if (!p.lean) { R(g,x-3,y-30,2,6,c[3]); R(g,x+3,y-32,2,7,c[3]); R(g,x-8,y-27,2,4,c[3]); }
});

guest('crong', ['#7ac45a','#3f8a4a','#f2e08a','#b8ff6a'], 'quakeHit', 'hop', 'self', function (g,p,f,x,y,s,c) {
  var d = p.dx < 0 ? -1 : 1, a = 1+d*T*1.1*ease(f), r = 24*s, n = p.lean ? 6 : 10, i;
  for (i = 0; i < n; i++) { var b = a-d*i*.22, w = max(2,rnd((7-i*.5)*s)); B(g,x+cos(b)*r*(1-i*.03)-w/2,y+1+sin(b)*r*.5-w/2,w,w,i ? c[1] : c[3]); }
  ring(g,x,y+4,34*s*ease(f),17*s*ease(f),p.lean ? 8 : 12,2,c[3],0);
  if (f < .4) { B(g,x-9,y-22,5,5,c[1]); B(g,x+5,y-25,5,5,c[1]); R(g,x-8,y-21,2,2,W); R(g,x+6,y-24,2,2,W); }
});

guest('dooly', ['#8fdcff','#2f6fa8','#ffe45c','#d8f6ff'], 'water', 'hop', 'tile', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2.4)), r = 30*s*q, n = p.lean ? 5 : 9, i;
  ring(g,x,y+4,r,r*.5,12,2,c[1],0);
  for (i = 0; i < n; i++) {
    var u = (f*1.3+hs(i,7))%1, xx = x+(hs(i+3,7)-.5)*50*s, yy = y-46+u*50;
    if (i%3) { R(g,xx-1,yy-3,2,6,c[1]); R(g,xx-1,yy+2,2,2,W); } else { B(g,xx-3,yy-3,6,6,c[4]); R(g,xx-2,yy-2,2,2,c[1]); }
  }
  for (i = 0; i < 6; i++) R(g,x-r*.8+i*r*.32,y+3+(i%2)*3,rnd(r*.2)+1,1,W);
  if (f < .35) spark(g,x+p.bx*(1-u01(f*4)),y+p.by*(1-u01(f*4))-12,4,c[3]);
});


guest('jinwoo', ['#8a7aff','#16161e','#c8b8ff','#b08aff'], 'dark', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2.2)), r = 26*s*q, i, n = p.lean ? 3 : 5;
  for (i = -2; i <= 2; i++) { var w = rnd(r*Math.sqrt(1-i*i/6.5)); R(g,x-w,y+3+i*3,w*2,3,c[2]); }
  ring(g,x,y+4,r,r*.5,p.lean ? 8 : 12,2,c[1],f*2);
  for (i = 0; i < n; i++) {
    var a = i*T/n+.6, up = ease(u01((f-.15-i*.05)*2.6)), sx = x+cos(a)*r*.8, sy = y+6+sin(a)*r*.4-16*s*up;
    if (up <= 0) continue;
    R(g,sx-3,sy,6,rnd(12*s*up)+2,c[2]); R(g,sx-2,sy-4,4,4,c[2]); R(g,sx-1,sy-3,1,1,c[1]); R(g,sx+1,sy-3,1,1,c[1]); R(g,sx+3,sy-8,1,rnd(10*s*up),c[3]);
  }
});

guest('bam', ['#6ac4ff','#22222c','#f7c75b','#ff7a7a'], 'thunderBig', 'back', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.8)), L = min(84,p.reach), l = L*q, n = p.lean ? 8 : 14, i;
  for (i = 0; i < n; i++) { var t = i/n, a = t*9-f*14, w = sin(a)*6*s; R(g,x+p.dx*l*t-p.dy*w-1,y-7+p.dy*l*t+p.dx*w-1,cos(a) > 0 ? 3 : 2,cos(a) > 0 ? 3 : 2,cos(a) > 0 ? c[1] : W); }
  for (i = 0; i < 8; i++) R(g,x+p.dx*(l-i*4)-1,y-7+p.dy*(l-i*4)-1,i ? 2 : 3,i ? 2 : 3,i === 3 ? c[3] : i ? c[2] : W);
  if (q >= 1) spark(g,x+p.dx*l,y-7+p.dy*l,rnd(5*s),c[1]);
});

guest('hyunsu', ['#b08ae8','#2a2040','#e0c8ff','#ff7ab8'], 'slash', 'spin', 'self', function (g,p,f,x,y,s,c) {
  var d = p.dx < 0 ? -1 : 1, a = -2+d*T*1.1*ease(f), n = p.lean ? 4 : 6, i, j;
  for (i = 0; i < n; i++) {
    var b = a-d*i*.34, len = (30-i*3)*s;
    for (j = 1; j <= 4; j++) { var w = 5-j; R(g,x+cos(b)*len*j/4-w/2,y-5+sin(b)*len*.55*j/4-w/2,w+1,w+1,j === 4 ? W : i%2 ? c[1] : c[2]); }
  }
  ring(g,x,y+4,30*s*ease(f),15*s*ease(f),p.lean ? 6 : 10,2,c[1],0);
});


guest('khun', ['#8fe8ff','#3f6fd0','#ffffff','#c8f6ff'], 'runeTick', 'back', 'multi', function (g,p,f,x,y,s,c) {
  var d = (p.beat%4)*.07, q = ease(u01((f-d)*3)), z = rnd(4*s), ly = y-34*s, i;
  if (q <= 0) return;
  B(g,x-z,ly-z,z*2,z*2,c[1]); R(g,x-z+1,ly-z+1,z,2,W); R(g,x-1,ly-1,2,2,c[2]);
  if (f > d+.25) { for (i = 0; i < 5; i++) R(g,x-1,ly+z+2+i*(y-8-ly-z)/5,i%2 ? 3 : 2,3,i%2 ? W : c[1]); ring(g,x,y+4,8*s,4*s,6,2,c[1],f*4); }
  if (!p.lean) { R(g,x-z-3,ly,2,1,W); R(g,x+z+1,ly,2,1,W); }
});

guest('huidong', ['#ffe45c','#e8862a','#8fd0ff','#ff9db8'], 'punch', 'hop', 'multi', function (g,p,f,x,y,s,c) {
  var m = Math.sqrt(p.bx*p.bx+p.by*p.by) || 1, ax = p.bx/m, ay = p.by/m-.8, d = (p.beat%5)*.05, q = u01((f-d)*4.5), i;
  if (q <= 0) return;
  if (q < 1) { var bx = x+ax*30*(1-q), by = y-8+ay*30*(1-q); if (p.beat%2) { B(g,bx-2,by-4,4,7,W); R(g,bx-1,by-6,2,2,c[1]); R(g,bx-2,by-1,4,1,c[3]); } else { B(g,bx-3,by-3,6,6,c[1]); R(g,bx-1,by+3,2,4,c[2]); } return; }
  for (i = 0; i < 6; i++) { var a = i*T/6+.5; R(g,x+cos(a)*6*s-1,y-8+sin(a)*5*s-1,2,2,W); }
  if (f < d+.6) spark(g,x,y-8,rnd(4*s),c[1]);
});

guest('goni', ['#e0443c','#22222c','#ffe45c','#ff8a5a'], 'swoosh', 'back', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.5)), L = min(94,p.reach), l = L*q, cx = x+p.dx*l, cy = y-7+p.dy*l, z = s > 1 ? 3 : 2, flip = rnd(f*18)%2, i;
  for (i = 1; i <= 8; i++) R(g,cx-p.dx*i*5-1,cy-p.dy*i*5-1+(i%2 ? 2 : -2),2,2,i%2 ? c[1] : W);
  if (flip) stamp(g,CARD,c,cx,cy,z); else { B(g,cx-z,cy-z*2.5,z*2,z*5,c[1]); R(g,cx-z+1,cy-1,z*2-2,2,c[3]); }
  if (!p.lean) for (i = 0; i < 3; i++) { var u = (f*2+i/3)%1; R(g,x+p.dx*l*(.2+i*.25)-2,y-4+p.dy*l*(.2+i*.25)+u*10,4,3,i%2 ? c[1] : W); }
});


guest('mori', ['#6ac4ff','#27447a','#ffffff','#ffe45c'], 'kick', 'spin', 'tile', function (g,p,f,x,y,s,c) {
  var m = Math.sqrt(p.bx*p.bx+p.by*p.by), ax = m ? -p.bx/m : p.dx, a0 = Math.atan2(m ? -p.by : p.dy, m ? -p.bx : p.dx), sw = ease(u01(f*3))*4.4, n = p.lean ? 8 : 13, i;
  for (i = 0; i < n; i++) { var t = i/(n-1), a = a0+2.2-sw*t, r = (14+6*sin(t*PI))*s, w = rnd(sin(t*PI)*3)+2; R(g,x+cos(a)*r-w/2,y-7+sin(a)*r*.8-w/2,w,w,t > .7 ? W : c[1]); }
  var e = ease(u01((f-.25)/.75)); ring(g,x,y+4,26*s*e,13*s*e,10,2,c[1],0);
  for (i = 0; i < 3; i++) R(g,x+ax*(14+i*9)*s*e-1,y-7-i*3,3,2,W);
});

guest('hyungseok', ['#c9d2e4','#3a3a48','#ffffff','#fff1b6','#f2d6b0'], 'punch', 'back', 'multi', function (g,p,f,x,y,s,c) {
  var d = (p.beat%5)*.05, q = u01((f-d)*5), m = Math.sqrt(p.bx*p.bx+p.by*p.by) || 1, ax = p.bx/m, ay = p.by/m, i;
  if (q <= 0) return;
  for (i = 2; i >= 0; i--) { var o = (1-q)*20+i*5; if (i && q >= 1) continue; R(g,x+ax*o-3,y-8+ay*o-3,7,6,i ? c[1] : K); if (!i) { R(g,x+ax*o-2,y-8+ay*o-2,5,4,c[5]); R(g,x+ax*o-2,y-7+ay*o,5,1,K); } }
  if (q >= 1 && f < d+.6) { spark(g,x-ax*3,y-8-ay*3,rnd(5*s),W); R(g,x-ax*9-1,y-8-ay*9-1,2,2,c[1]); }
});

guest('ttochi', ['#f2a03a','#8a5a3c','#ffffff','#ffc86a'], 'kick', 'hop', 'self', function (g,p,f,x,y,s,c) {
  var d = p.dx < 0 ? -1 : 1, a = -2.2+d*T*.9*ease(u01(f*1.6)), r = 26*s, n = p.lean ? 5 : 9, i;
  for (i = 1; i <= 6; i++) R(g,x+cos(a)*r*i/6-1,y-6+sin(a)*r*.55*i/6-1,3,3,c[1]);
  B(g,x+cos(a)*r-3,y-6+sin(a)*r*.55-2,7,4,'#f5cf3f');
  for (i = 0; i < n; i++) { var u = (f+hs(i,5))%1, fx = x+(hs(i+2,5)-.5)*60*s+sin(f*6+i)*3, fy = y-34+u*38; R(g,fx,fy,1,5,i%2 ? c[3] : c[2]); R(g,fx-1,fy+1,3,2,i%2 ? c[3] : c[2]); }
  ring(g,x,y+4,28*s*ease(f),14*s*ease(f),p.lean ? 6 : 10,2,c[1],0);
});


guest('dukchun', ['#ffd0a0','#c8322c','#8fd0ff','#fff1b6'], 'heal', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var up = ease(u01(f*2)), ly = y-22-14*up, n = p.lean ? 3 : 6, i;
  ring(g,x,y+4,34*s*ease(f),17*s*ease(f),p.lean ? 8 : 12,2,c[1],0);
  B(g,x-4,ly-6,8,11,c[2]); R(g,x-3,ly-4,6,7,c[4]); R(g,x-1,ly-2,2,3,'#ffe45c'); R(g,x,ly-10,1,4,K);
  for (i = 0; i < n; i++) { var a = i*T/n+f*4, bx = x+cos(a)*24*s, by = y-16+sin(a)*10*s, w = sin(f*30+i) > 0 ? 2 : 1; R(g,bx-w-1,by-1,w,3,i%2 ? c[3] : '#ff9db8'); R(g,bx+1,by-1,w,3,i%2 ? c[3] : '#ff9db8'); R(g,bx,by,1,2,K); }
}, true);

guest('sinbi', ['#ffe45c','#8a5a2c','#7ac45a','#fff6a0'], 'holy', 'hop', 'self', function (g,p,f,x,y,s,c) {
  var hit = sin(f*T*3), n = p.lean ? 5 : 10, i, cy = y-26-(hit > 0 ? 0 : 5);
  B(g,x-3,cy-8,7,12,c[2]); R(g,x-1,cy+4,3,7,'#5a3a1c'); R(g,x-5,cy-5,2,2,'#d8b070'); R(g,x+4,cy-2,2,2,'#d8b070'); R(g,x-1,cy-10,2,2,'#d8b070');
  if (hit > .6) { spark(g,x,cy+12,rnd(5*s),c[1]); }
  for (i = 0; i < n; i++) { var u = (f*1.2+hs(i,3))%1, a = hs(i+4,3)*T, r = (6+u*34)*s; B(g,x+cos(a)*r-1,y-10+sin(a)*r*.5-sin(u*PI)*16-1,3,3,i%3 ? c[1] : W); }
}, true);

guest('dokja', ['#8fd0ff','#3a3a58','#ffffff','#c8f0ff'], 'runeTick', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2)), n = p.lean ? 5 : 10, i, by = y-26-6*q;
  stamp(g,BOOK,[K,c[1],c[2],c[3],'#fff1b6'],x,by,s > 1 ? 3 : 2);
  for (i = 0; i < n; i++) { var t = u01(f*1.6-i*.06), a = i*T/n-1.2, r = (10+34*t)*s; if (t > 0) { R(g,x+cos(a)*r-1,by+sin(a)*r*.6-1,i%3 ? 2 : 3,i%3 ? 2 : 3,i%2 ? c[1] : W); if (i%3 === 0) R(g,x+cos(a)*r*.7,by+sin(a)*r*.42,1,1,c[1]); } }
  ring(g,x,y+4,30*s*q,15*s*q,p.lean ? 8 : 12,2,c[1],0);
}, true);


guest('jongin', ['#ff7a2a','#c8322c','#ffe45c','#ffb03a'], 'fireRoar', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var m = Math.sqrt(p.bx*p.bx+p.by*p.by) || 1, ax = -p.bx/m, ay = -p.by/m, q = u01(f*4.5), sx = x+p.bx*(1-q), sy = y+p.by*(1-q)-8, i;
  if (q < 1) { for (i = 0; i < 7; i++) { var w = i < 2 ? 2 : i < 5 ? 4 : 3; R(g,sx-ax*i*4-w/2,sy-ay*i*4-w/2,w,w,i < 2 ? W : i%2 ? c[1] : c[3]); } return; }
  for (i = -2; i <= 2; i++) { var h = max(2,rnd((34-abs(i)*9)*s*sin(u01((f-.22)*1.5)*PI)*(1+.2*sin(f*30+i)))); R(g,x+i*4-2,y+4-h,4,h,abs(i) > 1 ? c[2] : c[1]); R(g,x+i*4-1,y+6-h,2,max(1,h-5),c[3]); }
  ring(g,x,y+4,18*s*ease(f),9*s*ease(f),8,2,c[1],0);
});

guest('rai', ['#e0342c','#5a1018','#ff9a8a','#ff5a6a'], 'dark', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2)), r = 44*s*q, n = p.lean ? 6 : 10, i;
  ring(g,x,y+4,r,r*.5,p.lean ? 10 : 16,2,c[1],0); ring(g,x,y+4,r*.66,r*.33,10,2,c[2],.3);
  for (i = 0; i < n; i++) { var a = i*T/n+.3, k = r*(.35+.6*hs(i,4)), h = rnd((10+8*hs(i+2,4))*s*q*(1-.3*sin(f*12+i))); R(g,x+cos(a)*k-1,y+4+sin(a)*k*.5-h,2,h,c[1]); R(g,x+cos(a)*k-1,y+4+sin(a)*k*.5-h,2,2,c[3]); }
  for (i = -1; i <= 1; i += 2) { R(g,x+i*10,y-40+rnd(12*q),2,12,c[1]); R(g,x+i*10-2,y-34+rnd(12*q),6,2,c[1]); }
});

guest('gangrim', ['#e0443c','#5a1c1c','#ffe45c','#6ac4ff'], 'hook', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var q = u01(f*4), e = ease(u01((f-.2)*2.4)), r = 28*s*(1-.45*e), n = p.lean ? 10 : 16, i;
  if (f < .35) dots(g,x+p.bx,y+p.by-8,x+p.bx*(1-q),y+p.by*(1-q)-8,6,2,c[1]);
  if (q >= 1) for (i = 0; i < n; i++) { var a = i*T/n+f*5; B(g,x+cos(a)*r-1,y-6+sin(a)*r*.5+rnd(sin(a*3)*2)-1,3,2,i%2 ? c[1] : c[2]); }
  if (e >= 1 && f < .8) { spark(g,x,y-8,rnd(4*s),c[3]); R(g,x-1,y-22,2,6,c[3]); }
});


guest('sooyoung', ['#7a5ad8','#1a1428','#c8b8ff','#b08aff'], 'curse', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*3.4)), sx = x+p.bx*(1-q), sy = y+p.by*(1-q), i;
  for (i = 1; i <= 3; i++) { var o = (1-q)*i*.12; if (q < 1) R(g,x+p.bx*(1-q+o)-3,y+p.by*(1-q+o)-14,6,12,c[2]); }
  R(g,sx-4,sy-15,8,13,K); R(g,sx-3,sy-14,6,11,c[2]); R(g,sx-3,sy-19,6,5,K); R(g,sx-2,sy-18,1,1,c[1]); R(g,sx+1,sy-18,1,1,c[1]);
  if (q >= 1) for (i = -2; i <= 2; i++) { var h = max(2,rnd((18-abs(i)*5)*s*(1+.25*sin(f*28+i)))); R(g,x+i*4-2,y+3-h,4,h,c[2]); R(g,x+i*4-2,y+3-h,4,2,c[1]); }
});

guest('frank', ['#b08ae8','#3a2060','#e0c8ff','#ff7ab8'], 'meteorHit', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  var q = u01(f*3), e = ease(u01((f-.33)/.67)), ty = y-6-70*(1-q*q), L = rnd(34*s), n = p.lean ? 5 : 8, i;
  R(g,x-2,ty-L,5,L,K); R(g,x-1,ty-L+1,3,L-2,c[2]); R(g,x,ty-L+2,1,L-6,c[1]);
  R(g,x-4,ty-8,9,4,c[2]); R(g,x-2,ty-4,5,4,c[1]); R(g,x-1,ty,3,3,W);
  if (f > .33) { ring(g,x,y+4,30*s*e,15*s*e,12,2,c[1],0); for (i = 0; i < n; i++) { var a = i*T/n+.2; R(g,x+cos(a)*(6+20*e)*s-1,y+2+sin(a)*10*s*e-rnd(sin(e*PI)*14*s),2,4,i%2 ? c[1] : c[3]); } }
});

guest('agwi', ['#c8a04a','#22222c','#e0443c','#ffe98a'], 'curse', 'sink', 'tile', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*3)), ey = y-32*s, w = rnd(11*s), h = max(1,rnd(6*s*q)), i, flip = f > .45;
  R(g,x-w-1,ey-h-1,w*2+2,h*2+2,K); R(g,x-w,ey-h,w*2,h*2,c[1]); R(g,x-rnd(w*.4),ey-h,rnd(w*.8),h*2,K); R(g,x-1,ey-1,2,2,W);
  for (i = 0; i < 2; i++) { var k = ((f*2)+i*.5)%1; ring(g,x,y-7,(18-14*k)*s,(18-14*k)*s*.8,p.lean ? 6 : 8,2,i ? c[3] : c[1],k); }
  B(g,x-3,y-12,6,9,flip ? W : c[3]); if (flip) R(g,x-1,y-9,2,3,c[3]);
  if (f > .45 && f < .7) spark(g,x,y-8,rnd(5*s),W);
});
})();





var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, H = DS.WI_FXH;
if (!X || !X.reg || !H || !DS.WI_SCR_IDS) return;
var R = H.rect, W = '#fffff1', K = '#1b1626', PI = Math.PI, T = PI * 2;
var sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, rnd = Math.round, hs = X.hs, ease = X.ease;
function u01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }

function B(g, x, y, w, h, col) { R(g, x-1, y-1, w+2, h+2, K); R(g, x, y, w, h, col); }
function spark(g, x, y, r, col) { R(g, x-r, y, r*2+1, 1, col); R(g, x, y-r, 1, r*2+1, col); R(g, x-1, y-1, 3, 3, W); }
function ring(g, x, y, rx, ry, n, w, col, ph) {
  for (var i = 0; i < n; i++) { var a = i*T/n + (ph || 0); R(g, x+cos(a)*rx-w/2, y+sin(a)*ry-w/2, w, w, col); }
}
function dots(g, x0, y0, x1, y1, n, w, col) {
  for (var i = 0; i < n; i++) { var t = n > 1 ? i/(n-1) : 0; R(g, x0+(x1-x0)*t-w/2, y0+(y1-y0)*t-w/2, w, w, col); }
}

function stamp(g, rows, c, x, y, z, flip) {
  var dx = flip ? -z : z, left = x - rows[0].length*dx/2, top = y - rows.length*z/2;
  for (var i = 0; i < rows.length; i++) {
    var row = rows[i];
    for (var j = 0, k; j < row.length; j = k) {
      for (k = j+1; k < row.length && row[k] === row[j]; k++) {}
      if (row[j] !== '.') R(g, flip ? left+k*dx : left+j*dx, top+i*z, (k-j)*z, z, c[row.charCodeAt(j)-48]);
    }
  }
}

function disc(g, x, y, r, col) {
  for (var i = -3; i < 3; i++) { var h = r/3, m = (i+.5)*h, w = rnd(Math.sqrt(max(0, r*r-m*m))); if (w > 0) R(g, x-w, y+rnd(i*h), w*2, Math.ceil(h), col); }
}

function disc(g, x, y, r, col) {
  for (var i = -3; i < 3; i++) { var h = r/3, m = (i+.5)*h, w = rnd(Math.sqrt(max(0, r*r-m*m))); if (w > 0) R(g, x-w, y+rnd(i*h), w*2, Math.ceil(h), col); }
}
var FIST = ['.0000000.','050505050','055555550','055555550','000000550','055550550','.0222220.','.0000000.'];
var BAT = ['0.......0','00.0.0.00','000000000','.0000000.','..00.00..'];
var EYE = ['..00000..','.0111110.','011303110','.0111110.','..00000..'];
var STAG = ['4.4.4.4','.44.44.','..444..','..444..','.44444.','.4.4.4.'];
var BIRD = ['3.......3','13.....31','.113.311.','..11311..','...131...','...1.1...'];
var HEART = ['.00.00.','0330330','0333330','.03330.','..030..','...0...'];


function guest(id, cols, sound, pose, target, draw, soft) {
  var ink = [K, cols[0], cols[1], cols[2], W].concat(cols.slice(4)), hot = ink.slice(), name = 'wi_scr_' + id;
  hot[1] = cols[3];
  X.kind(name, { L: 1, draw: function (g, p, f, time, view, x, y) {
    g.globalAlpha = X.env(f, .08, .23);
    draw(g, p, p.still ? .48 : f, x, y, p.up ? 1.3 : 1, p.up ? hot : ink);
    g.globalAlpha = 1;
  } });
  function emit(c, x, y, up, i) {
    c.fx(name, { x: x, y: y, up: up, still: c.calm, lean: c.lite, dx: c.dx, dy: c.dy, bx: (c.ux-x)*16, by: (c.uy-y)*16,
      reach: max(1, c.tiles.length)*16-2, beat: i, dur: up ? 1.07 : .87 });
  }
  function cast(c, up) {
    c.dim(up ? 1.3 : .92).castPose(ink[1]).light(c.ux, c.uy, 29, ink[1], .55, .46);
    if (!c.calm) c.pose(pose, .36, up ? 5 : 3);
  }
  function beat(c, i, last, up) {
    var own = target === 'self' || target === 'line', x = own ? c.ux : c.cx, y = own ? c.uy : c.cy, col = up ? hot[1] : ink[1];
    if (target === 'multi' && c.tiles.length) c.each(function (tx, ty, j) { emit(c, tx, ty, up, i+j); }, 5);
    else emit(c, x, y, up, i);
    c.light(x, y, up ? 43 : 32, col, .7, .55).boom(sound);
    if (last && !soft) c.shake(up ? .26 : .15).stop(up ? .05 : .025);
    if (up && last) c.wash(col, .07, .5);
    c.hits(function (tx, ty) { c.burst(tx, ty-.3, [col, ink[3], W], up ? 7 : 4, { spd: 36, up: 20, life: .42 }); }, c.lite ? 4 : 8);
  }
  ['', '_x'].forEach(function (suffix) {
    var sid = 'w_' + id + suffix, up = !!suffix;
    if (!DS.SKILLS[sid]) return;
    X.reg(sid, { tier: up ? 5 : 4, guest: id,
      cast: function (c) { H.con(c); cast(c, up); },
      beat: function (c, i, last) { beat(c, i, last, up); } });
  });
}



guest('batman', ['#f2c84a','#16161e','#4a4a58','#fff1b6'], 'dark', 'sink', 'self', function (g,p,f,x,y,s,c) {
  var n = p.lean ? 4 : 7, i, r = 22*s*ease(u01(f*2.4));
  for (i = 0; i < n; i++) { var a = i*T/n+f*7, bx = x+cos(a)*r, by = y-8+sin(a)*r*.55, w = sin(f*36+i) > 0 ? 3 : 2; R(g,bx-1,by,3,2,c[2]); R(g,bx-1-w,by-(w > 2 ? 1 : 0),w,2,c[2]); R(g,bx+2,by-(w > 2 ? 1 : 0),w,2,c[2]); }
  ring(g,x,y+4,r,r*.5,p.lean ? 6 : 10,2,c[3],f*2);
  if ((rnd(f*14)%3) === 0) spark(g,x+cos(f*20)*10*s,y-8+sin(f*17)*6*s,rnd(4*s),c[1]);
  if (f < .5) stamp(g,BAT,[c[2]],x,y-30,s > 1 ? 3 : 2);
});

guest('wonder', ['#ffe45c','#a8803c','#ffffff','#fff6a0'], 'hook', 'back', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.7)), L = min(80,p.reach), l = L*q, n = p.lean ? 8 : 12, i, r = (10-4*u01((f-.5)*3))*s;
  for (i = 0; i < 8; i++) { var t = i/8; R(g,x+p.dx*l*t-1,y-7+p.dy*l*t+rnd(sin(t*8+f*12)*2)-1,2,2,i%2 ? c[1] : c[3]); }
  for (i = 0; i < n; i++) { var a = i*T/n+f*5; B(g,x+p.dx*l+cos(a)*r-1,y-7+p.dy*l+sin(a)*r*.7-1,2,2,i%3 ? c[1] : W); }
  if (f > .5) spark(g,x+p.dx*l,y-7+p.dy*l,rnd(4*s),W);
});

guest('gimli', ['#c9d2e4','#7a4a2c','#ffffff','#fff1b6'], 'charge', 'back', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.5)), L = min(64,p.reach), l = L*q, ax = x+p.dx*l, ay = y-8+p.dy*l, a = f*18, i, r = 9*s;
  for (i = 1; i <= 5; i++) R(g,x+p.dx*l*i/6-2,y+3+p.dy*l*i/6-f*4,4,3,'#c8b090');
  for (i = -1; i <= 1; i += 2) { var bx = ax+cos(a)*r*i, by = ay+sin(a)*r*i*.8; B(g,bx-3,by-3,6,6,c[1]); R(g,bx-2+cos(a)*2*i,by-2+sin(a)*2*i,3,3,W); }
  for (i = -2; i <= 2; i++) R(g,ax+cos(a)*r*i*.4-1,ay+sin(a)*r*i*.32-1,2,2,c[2]);
  if (!p.lean) for (i = 0; i < 6; i++) { var b = a-i*.5; R(g,ax+cos(b)*(r+3)-1,ay+sin(b)*(r+3)*.8-1,2,2,i < 2 ? W : c[1]); }
});


guest('flash', ['#ffe45c','#c8322c','#ffffff','#fff6a0'], 'zap', 'spin', 'multi', function (g,p,f,x,y,s,c) {
  var d = (p.beat%4)*.07, q = u01((f-d)*6), m = Math.sqrt(p.bx*p.bx+p.by*p.by) || 1, ax = p.bx/m, ay = p.by/m, i;
  if (q <= 0) return;
  for (i = 0; i < 6; i++) { var t = (i-2.5)/2.5, k = (i%2 ? 3 : -3)*s; if (abs(t) > q*1.2) continue; R(g,x+ax*t*16*s-ay*k-2,y-7+ay*t*16*s+ax*k-1,5,3,i%2 ? c[1] : c[2]); }
  for (i = 0; i < 3; i++) R(g,x-ax*(8+i*5)*s*q-3,y-12+i*4,7,1,c[2]);
  if (f < d+.55) spark(g,x,y-7,rnd(4*s),W);
});

guest('woody', ['#f2c84a','#7a4a2c','#c8322c','#fff1b6'], 'charge', 'hop', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.5)), L = min(94,p.reach), l = L*q, i, n = p.lean ? 4 : 7;
  for (i = 0; i < n; i++) { var t = (i+.5)/n, hx = x+p.dx*l*t+(i%2 ? 3 : -3)*abs(p.dy), hy = y+4+p.dy*l*t+(i%2 ? 2 : -2)*abs(p.dx); R(g,hx-2,hy-1,4,1,c[2]); R(g,hx-2,hy,1,2,c[2]); R(g,hx+1,hy,1,2,c[2]); }
  var lx = x+p.dx*(l+10), ly = y-12+p.dy*(l+10); ring(g,lx,ly,7*s,4*s,8,2,c[1],f*10); dots(g,x+p.dx*l,y-8+p.dy*l,lx,ly,4,1,c[1]);
  B(g,x+p.dx*l-4,y-10+p.dy*l-abs(sin(f*24))*3,8,4,c[2]); R(g,x+p.dx*(l+4)-2,y-13+p.dy*l-abs(sin(f*24))*3,4,4,c[2]); R(g,x+p.dx*l-1,y-13+p.dy*l-abs(sin(f*24))*3,3,3,c[3]);
});

guest('donkey', ['#ffffff','#8a8a94','#22222c','#fff6c0'], 'shout', 'hop', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.4)), L = min(94,p.reach), l = L*q, n = p.lean ? 3 : 5, i;
  for (i = 0; i < n; i++) {
    var t = (i+1)/(n+1), bx = x+p.dx*l*t, by = y-20-(i%2)*7-sin(f*8+i)*2, w = rnd((9+(i%3)*3)*s);
    if (f < t*.5) continue;
    B(g,bx-w/2,by-4,w,7,c[1]); R(g,bx-1,by+3,3,3,c[1]); R(g,bx-w/2+2,by-1,2,2,c[3]); R(g,bx-1,by-1,2,2,c[3]); R(g,bx+w/2-4,by-1,2,2,c[3]);
  }
  for (i = 1; i <= 5; i++) R(g,x+p.dx*l*i/6-2,y+3+p.dy*l*i/6-f*4,4,3,'#c8b090');
  B(g,x+p.dx*l-3,y-10+p.dy*l,7,5,c[2]); R(g,x+p.dx*l-3,y-14+p.dy*l,2,4,c[2]); R(g,x+p.dx*l+2,y-14+p.dy*l,2,4,c[2]);
});


guest('superman', ['#ff5a4a','#7a1c20','#ffe45c','#ffb03a'], 'fireRoar', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  var sx = x+p.bx, sy = y+p.by-22, q = u01(f*5), sw = (f-.3)*24*s, n = p.lean ? 6 : 10, i, k;
  for (k = -1; k <= 1; k += 2) for (i = 0; i <= n; i++) { var t = i/n*q, tx = x+(q >= 1 ? sw : 0)+k*2, xx = sx+k*2+(tx-sx-k*2)*t, yy = sy+(y+3-sy)*t; R(g,xx-1,yy-1,3,3,i%4 === 3 ? c[3] : c[1]); }
  if (q >= 1) { for (i = 0; i < 6; i++) { var h = rnd((5+3*sin(f*30+i))*s); R(g,x-7*s+i*((sw+7*s)/5)-1,y+4-h,3,h,i%2 ? c[1] : c[3]); } spark(g,x+sw,y+3,rnd(4*s),W); }
});

guest('buzz', ['#8aff9a','#7a4fa8','#ffffff','#c8ffd0'], 'quakeHit', 'hop', 'tile', function (g,p,f,x,y,s,c) {
  var q = u01(f*3), e = ease(u01((f-.33)/.67)), by = y-8-62*(1-q*q), i, z = s > 1 ? 3 : 2;
  R(g,x-1,y+3,3,3,'#e0342c'); R(g,x-8*s,y+5,rnd(16*s),2,'#1b162688');
  if (q < 1 || f < .5) { B(g,x-3*z,by-2*z,6*z,4*z,c[3]); R(g,x-7*z,by-z,4*z,z,c[3]); R(g,x+3*z,by-z,4*z,z,c[3]); R(g,x-7*z,by-z,z,z,'#e0342c'); R(g,x+6*z,by-z,z,z,c[1]); R(g,x-2*z,by-3*z,4*z,z,c[2]); R(g,x-2*z,by-z,4*z,z,c[1]); if (q < 1) { R(g,x-1,by-4*z-6,2,6,'#ffe45c'); R(g,x-2,by-4*z-2,4,2,'#ff8a3a'); } }
  if (f > .33) { ring(g,x,y+4,30*s*e,15*s*e,12,2,c[1],0); for (i = 0; i < (p.lean ? 3 : 6); i++) { var a = i*T/6+.4; B(g,x+cos(a)*(8+20*e)*s-1,y+sin(a)*7*s-rnd(sin(e*PI)*14*s)-1,3,3,'#c8ccd8'); } }
});

guest('tinker', ['#ffe45c','#7ac45a','#ffffff','#fff6a0'], 'holy', 'rise', 'multi', function (g,p,f,x,y,s,c) {
  var d = (p.beat%4)*.05, n = p.lean ? 4 : 8, i;
  if (f <= d) return;
  for (i = 0; i < n; i++) { var u = ((f-d)*1.6+hs(i,p.beat+2))%1, xx = x+(hs(i+3,p.beat+2)-.5)*18*s+sin(f*8+i)*2, yy = y-34*s+u*30*s; R(g,xx,yy,2,2,i%3 ? c[1] : W); if (i%4 === 0) { R(g,xx-2,yy,6,1,c[1]); R(g,xx,yy-2,1,6,c[1]); } }
  spark(g,x+rnd(sin(f*14+p.beat)*8*s),y-36*s,2,W); ring(g,x,y+4,8*s,4*s,6,1,c[1],f*3);
});


guest('shrek', ['#9ad85a','#5a7a3c','#7a5a3c','#c8ff7a'], 'shout', 'sink', 'self', function (g,p,f,x,y,s,c) {
  var n = p.lean ? 8 : 12, i, j;
  for (j = 0; j < 3; j++) { var k = (f*1.5+j/3)%1, r = (8+34*k)*s; if (k < .9) ring(g,x,y-4,r,r*.55,n,k < .4 ? 3 : 2,j === 1 ? W : c[1],j); }
  for (i = 0; i < (p.lean ? 4 : 8); i++) { var a = i*T/8+.3, t = u01(f*1.4-i*.03), lx = x+cos(a)*(6+26*t)*s, ly = y+2+sin(a)*10*s*t-sin(t*PI)*16*s; B(g,lx-2,ly-2,4,4,c[3]); R(g,lx-1,ly-1,2,1,'#a88a5a'); }
});

guest('incredible', ['#ff6a4a','#22222c','#f2a03a','#ffb03a','#e0443c'], 'quakeHit', 'hop', 'self', function (g,p,f,x,y,s,c) {
  var q = u01(f*4), e = ease(u01((f-.22)/.6)), r = 32*s*e, i;
  if (f > .22) { ring(g,x,y+4,r,r*.5,p.lean ? 10 : 16,3,c[1],0); ring(g,x,y+4,r*.6,r*.3,8,2,c[3],.3); for (i = 0; i < (p.lean ? 3 : 6); i++) { var a = i*T/6+.5, t = u01((f-.22)/.6); B(g,x+cos(a)*(10+20*t)*s-1,y+2+sin(a)*8-rnd(sin(t*PI)*18*s),3,3,'#9a8a7a'); } }
  if (f < .6) { stamp(g,FIST,c,x-11*s,y-6-40*(1-q)*(1-q),2); stamp(g,FIST,c,x+11*s,y-6-40*(1-q)*(1-q),2); }
});

guest('chewie', ['#c89060','#5a3a26','#ffffff','#e8b080'], 'shout', 'spin', 'self', function (g,p,f,x,y,s,c) {
  var a = f*T*2.2, r = 24*s, n = p.lean ? 4 : 6, i, k;
  for (k = 0; k < 2; k++) { var b = a+k*PI; for (i = 1; i <= n; i++) { var w = 5-i*.4; B(g,x+cos(b)*r*i/n-w/2,y-6+sin(b)*r*.55*i/n-w/2,rnd(w),rnd(w),i === n ? c[4] : c[1]); } for (i = 1; i <= 3; i++) R(g,x+cos(b-i*.3)*r-1,y-6+sin(b-i*.3)*r*.55-1,2,2,W); }
  for (i = 0; i < 3; i++) R(g,x-8+i*8,y-30-(i%2)*4-rnd(sin(f*20+i)*2),2,6,W);
  ring(g,x,y+4,30*s*ease(f),15*s*ease(f),p.lean ? 6 : 10,2,c[1],0);
});


guest('robin', ['#ffe45c','#3f8a4a','#e0443c','#fff6a0'], 'slash', 'back', 'line', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2)), L = min(84,p.reach), l = L*q, n = p.lean ? 8 : 12, i;
  for (i = 0; i < n; i++) { var t = i/n; R(g,x+p.dx*l*t-1,y-7+p.dy*l*t-1,3,3,'#c9d2e4'); }
  for (i = 0; i < 6; i++) { var w = (i%2 ? 5 : -5)*s, t2 = (i+.5)/6; R(g,x+p.dx*l*t2-p.dy*w-1,y-7+p.dy*l*t2+p.dx*w-1,3,2,[c[3],c[1],c[2]][i%3]); }
  B(g,x+p.dx*l-2,y-9+p.dy*l,4,4,W); if (q >= 1 && f < .7) spark(g,x+p.dx*(l+4),y-7+p.dy*(l+4),rnd(5*s),c[1]);
});

guest('mando', ['#c9d2e4','#5a6478','#ffb03a','#ffffff'], 'whirl', 'spin', 'self', function (g,p,f,x,y,s,c) {
  var d = p.dx < 0 ? -1 : 1, a = -1.6+d*T*1.2*ease(f), r = 28*s, n = p.lean ? 8 : 13, i;
  for (i = n; i >= 0; i--) { var b = a-d*i*.17, m = i < 3 ? 3 : 2; R(g,x+cos(b)*r-m/2,y-2+sin(b)*r*.5-m/2,m,m,i < 3 ? W : c[1]); }
  for (i = 1; i <= 6; i++) R(g,x+cos(a)*r*i/6-1,y-6+sin(a)*r*.5*i/6-1,2,2,c[2]);
  B(g,x+cos(a)*r-2,y-6+sin(a)*r*.5-2,4,4,W);
  if (f < .5) { R(g,x-d*5-1,y-2,3,rnd(8*s*(1-f*2))+1,c[3]); R(g,x-d*5,y-2,1,rnd(5*s*(1-f*2))+1,'#ffe45c'); }
});

guest('frodo', ['#8fd0ff','#3f6a3a','#f7c75b','#c8f0ff','#7a5a3c'], 'holy', 'back', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2.2)), r = 20*s*q, i;
  ring(g,x,y+4,r,r*.5,p.lean ? 8 : 12,2,c[1],f*2);
  for (i = -1; i <= 1; i += 2) { var up = ease(u01((f-.15)*2.4)), hx = x+i*17*s, hy = y+8-14*up; if (up > 0) { B(g,hx-3,hy-2,6,8,c[2]); B(g,hx-2,hy-7,5,5,c[5]); R(g,hx-1,hy-5,1,1,K); R(g,hx+1,hy-5,1,1,K); R(g,hx+3,hy-1,1,7,'#c9d2e4'); } }
  var a = f*T*1.5; ring(g,x+cos(a)*3,y-30,4*s,2.4*s,8,2,c[3],a);
  for (i = 0; i < 4; i++) R(g,x-1,y-22+i*4,2,3,i%2 ? c[1] : W);
});


guest('judy', ['#ff8a3a','#2f4fa8','#7ac45a','#ffb03a'], 'runeTick', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var py = y-32*s-rnd(sin(f*8)*2), z = s > 1 ? 3 : 2, i, j;
  B(g,x-z,py-4*z,2*z,6*z,c[1]); R(g,x-z,py-5*z,2*z,z,c[3]); R(g,x-z,py-z,2*z,z,'#a85a1c'); R(g,x,py+2*z,1,z,c[1]); R(g,x-1,py-2*z,2,2,(rnd(f*10)%2) ? '#e0342c' : '#7a1c20');
  for (j = 0; j < 3; j++) { var k = (f*1.8+j/3)%1, r = (5+16*k)*s; if (k < .85) for (i = -3; i <= 3; i++) R(g,x+i*r*.3-1,py+8+r*.7-abs(i)*r*.07,2,2,j%2 ? W : c[1]); }
  ring(g,x,y+4,10*s,5*s,6,2,c[2],f*3); if (f > .3 && f < .6) spark(g,x,y-7,rnd(4*s),W);
});

guest('catwoman', ['#c9d2e4','#22222c','#8fd0ff','#ffffff'], 'hook', 'back', 'multi', function (g,p,f,x,y,s,c) {
  var d = (p.beat%4)*.07, q = u01((f-d)*4), m = Math.sqrt(p.bx*p.bx+p.by*p.by) || 1, ax = p.bx/m, ay = p.by/m, n = p.lean ? 6 : 9, i;
  if (q <= 0) return;
  for (i = 0; i < n && i <= q*n; i++) { var t = 1-i/n, w = sin(t*7+f*10)*5*s*t; B(g,x+ax*t*28*s-ay*w-1,y-7+ay*t*28*s+ax*w-1,2,2,'#4a3a2a'); }
  if (q >= 1 && f < d+.6) { spark(g,x,y-7,rnd(5*s),W); R(g,x-7*s,y-13*s,2,2,c[3]); R(g,x+6*s,y-11*s,2,2,c[3]); }
  if (q >= 1 && !p.lean) { B(g,x-2,y-22*s,4,4,c[3]); R(g,x-1,y-22*s,2,1,W); }
});

guest('nick', ['#e0443c','#3f8a4a','#ffffff','#ff8a5a','#d8b070'], 'punch', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var q = u01(f*3.4), px = x+p.bx*(1-q), py = y+p.by*(1-q)-8-sin(q*PI)*12, z = s > 1 ? 3 : 2, fl = rnd(f*16)%2, i;
  if (q < 1) { B(g,px-2*z,py-2*z,4*z,3*z,c[1]); R(g,px-2*z,py-3*z,z,z,c[1]); R(g,px,py-3*z-1,z,z,c[1]); R(g,px+z,py-3*z,z,z,c[1]); R(g,px-(fl ? 1 : 0),py+z,fl ? 2 : 1,3*z,c[5]); return; }
  var e = ease(u01((f-.3)/.7)); ring(g,x,y-7,14*s*e,12*s*e,10,2,c[1],0);
  for (i = 0; i < (p.lean ? 4 : 7); i++) { var a = i*T/7+.4; R(g,x+cos(a)*(4+14*e)*s-1,y-7+sin(a)*(4+12*e)*s+e*e*8-1,3,3,i%2 ? c[1] : c[3]); }
  R(g,x-1,y-2,2,7,c[5]);
});


guest('po', ['#ffe45c','#c8a04a','#ffffff','#fff6a0','#f4f0e8'], 'quakeHit', 'sink', 'tile', function (g,p,f,x,y,s,c) {
  var e = ease(u01((f-.2)/.8)), n = p.lean ? 10 : 16, i, j;
  if (f < .3) { B(g,x-4,y-12,8,7,c[5]); R(g,x-4,y-12,8,2,K); B(g,x+3,y-18,2,6,c[5]); spark(g,x+4,y-20,2,c[1]); }
  for (j = 0; j < 3; j++) { var k = u01(e*1.3-j*.15), r = 60*s*k; if (k > 0 && k < 1) ring(g,x,y+2,r,r*.5,n,j ? 2 : 3,j === 1 ? W : c[1],j); }
  if (f > .2 && f < .55) { R(g,x-1,y-40,2,40,W); R(g,x-22*s,y-6,rnd(44*s),2,W); }
});

guest('tailung', ['#8fd0ff','#7a4fa8','#ffffff','#c8f0ff'], 'punch', 'spin', 'self', function (g,p,f,x,y,s,c) {
  var n = p.lean ? 5 : 9, i, st = rnd(f*12);
  for (i = 0; i < n; i++) {
    var a = hs(i,st+3)*T, r = (12+hs(i+5,st+3)*30)*s, tx = x+cos(a)*r, ty = y-6+sin(a)*r*.55;
    R(g,tx-1,ty-1,3,3,W); R(g,tx-3,ty,7,1,c[1]); R(g,tx,ty-3,1,7,c[1]);
    if (i%3 === 0) { R(g,tx-cos(a)*6-1,ty-sin(a)*4-1,2,2,c[2]); R(g,tx-cos(a)*10-1,ty-sin(a)*7-1,2,2,c[2]); }
  }
  ring(g,x,y+4,44*s*ease(f),22*s*ease(f),p.lean ? 8 : 12,2,c[1],0);
});

guest('elasti', ['#e0443c','#22222c','#f2a03a','#ff8a5a'], 'punch', 'back', 'multi', function (g,p,f,x,y,s,c) {
  var d = (p.beat%5)*.05, q = ease(u01((f-d)*4)), n = p.lean ? 6 : 10, i;
  if (q <= 0) return;
  for (i = 0; i <= n && i <= q*n; i++) { var t = i/n, bend = sin(t*PI)*(p.beat%2 ? 10 : -10)*s; R(g,x+p.bx*(1-t)-1+(p.by ? bend : 0),y+p.by*(1-t)-8+(p.by ? 0 : bend)-1,3,3,c[1]); }
  if (q >= 1) { B(g,x-3,y-11,7,6,c[2]); R(g,x-3,y-9,7,1,'#4a4a58'); if (f < d+.6) spark(g,x,y-8,rnd(4*s),W); }
});


guest('genie', ['#6ac4ff','#2f6fa8','#ffe45c','#a8e4ff','#f7c75b'], 'holy', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*1.8)), n = p.lean ? 7 : 12, i;
  B(g,x-6,y-8,10,4,c[5]); R(g,x+4,y-10,4,2,c[5]); R(g,x-8,y-9,2,3,c[5]); R(g,x-2,y-10,3,2,c[5]);
  for (i = 0; i < n; i++) { var t = i/n*q, w = rnd((2+t*7)*s); R(g,x+6+sin(t*7+f*8)*(4+t*8)*s-w/2,y-10-t*34*s-w/2,w,w,i%3 ? c[1] : c[4]); }
  for (i = 0; i < 3; i++) { var u = u01((f-.25-i*.14)*4); if (u > 0 && u < 1) spark(g,x+(i-1)*20*s,y-34*s-(i%2)*8,rnd(2+5*sin(u*PI)*s),c[3]); }
  ring(g,x,y+4,30*s*q,15*s*q,p.lean ? 8 : 12,2,c[1],0);
}, true);

guest('olaf', ['#d8f6ff','#8fb8d8','#ff7ab8','#ffffff'], 'heal', 'hop', 'self', function (g,p,f,x,y,s,c) {
  var n = p.lean ? 5 : 9, i;
  for (i = 0; i < n; i++) { var u = (f*.8+hs(i,3))%1, xx = x+(hs(i+9,3)-.5)*110*s, yy = y-50+u*58; R(g,xx-1,yy-1,3,3,c[2]); R(g,xx,yy,1,1,W); if (i%4 === 0) { R(g,xx-3,yy,7,1,c[1]); R(g,xx,yy-3,1,7,c[1]); } }
  for (i = 0; i < (p.lean ? 1 : 2); i++) { var t = (f+i/2)%1; stamp(g,HEART,c,x+(i*2-1)*12*s,y-14-t*26,1); }
  ring(g,x,y+4,30*s*ease(f),15*s*ease(f),p.lean ? 8 : 12,2,c[1],0);
}, true);

guest('grogu', ['#8aff9a','#3f8a4a','#c9d2e4','#c8ffd0'], 'ward', 'rise', 'self', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2)), r = 34*s*q, n = p.lean ? 10 : 16, i;
  ring(g,x,y+4,r,r*.5,n,2,c[1],f);
  for (i = 0; i <= n; i++) { var a = PI+i*PI/n; R(g,x+cos(a)*r-1,y+4+sin(a)*r*.9-1,2,2,i%2 ? c[1] : W); }
  var by = y-18-20*q-sin(f*8)*2; B(g,x-3,by-3,6,6,c[3]); R(g,x-2,by-2,2,2,W);
  for (i = 0; i < 3; i++) R(g,x-1,by+5+i*4,2,2,i%2 ? W : c[1]);
}, true);


guest('harry', ['#ff5a4a','#7a1c20','#ffe45c','#d8f6ff'], 'zap', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var q = u01(f*4.5), sx = x+p.bx, sy = y+p.by-10, n = p.lean ? 7 : 11, w = f < .5 ? 4 : 2, i;
  if (f < .7) for (i = 0; i <= n; i++) { var t = i/n*q, k = i && i < n ? (hs(i,rnd(f*8))-.5)*4 : 0; R(g,sx+(x-sx)*t-w/2,sy+(y-7-sy)*t+k-w/2,w,w,i%3 ? c[1] : W); }
  if (q >= 1) { ring(g,x,y-7,(6+10*u01((f-.22)*2))*s,(6+10*u01((f-.22)*2))*s,8,2,c[1],0); spark(g,x,y-7,rnd(5*s),W); }
  stamp(g,STAG,[K,c[1],c[2],c[3],s > 1 ? '#d8f6ff' : c[1]],sx+(x-sx)*u01(f*1.4),sy-14,s > 1 ? 2 : 1);
});

guest('hermione', ['#b08ae8','#7a4a2c','#ffffff','#e0c8ff'], 'runeTick', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  var n = p.lean ? 4 : 7, i, up = f < .55 ? ease(u01(f*2.2)) : 1-ease(u01((f-.55)*4));
  ring(g,x,y+4,26*s,13*s,p.lean ? 8 : 12,2,c[1],f*3);
  for (i = 0; i < n; i++) {
    var ox = (hs(i,6)-.5)*44*s, h = (12+hs(i+2,6)*22)*s*up, m = 3+rnd(hs(i+4,6)*3);
    if (i%3 === 0) { R(g,x+ox+rnd(sin(f*10+i)*2),y-6-h-5,1,7,W); R(g,x+ox-1+rnd(sin(f*10+i)*2),y-6-h-3,3,3,W); }
    else { B(g,x+ox-m/2,y+2-h-m,m,m,'#9a8a7a'); R(g,x+ox-m/2,y+2-h-m,2,1,W); }
    R(g,x+ox-m/2,y+5,m,1,'#1b162688');
  }
  if (f > .78) spark(g,x,y+2,rnd(5*s),W);
});

guest('dumbledore', ['#ff7a2a','#c8322c','#ffe45c','#ffb03a'], 'fireRoar', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*2.2)), r = 28*s*q, n = p.lean ? 6 : 10, i, a0 = f*7;
  for (i = 0; i < n; i++) { var a = i*T/n+a0, h = max(3,rnd((9+4*sin(f*26+i))*s)), xx = x+cos(a)*r, yy = y+4+sin(a)*r*.5; R(g,xx-2,yy-h,5,h,i%2 ? c[1] : c[2]); R(g,xx-1,yy-h+2,2,max(1,h-4),c[3]); }
  var by = y-44+26*u01(f*2.4)-rnd(sin(f*20)*2); stamp(g,BIRD,c,x,by,s > 1 ? 3 : 2);
  for (i = 1; i <= 3; i++) R(g,x-1,by+6+i*4,2,3,i%2 ? c[3] : c[1]);
});


guest('joker', ['#9ad85a','#7a4fa8','#e0342c','#c8ff7a'], 'curse', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var n = p.lean ? 5 : 9, i, q = ease(u01(f*2));
  for (i = 0; i < n; i++) { var a = i*T/n+f*2, r = (6+12*q)*s, m = rnd((5+3*sin(f*9+i))*s); R(g,x+cos(a)*r-m/2,y-6+sin(a)*r*.6-f*8-m/2,m,m,i%3 ? c[1] : c[4]); }
  var gy = y-30*s; for (i = -4; i <= 4; i++) { var d = rnd(i*i*.35*s); R(g,x+i*3*s-1,gy-d,3,3,c[3]); if (abs(i) < 4) R(g,x+i*3*s-1,gy-d-2,3,2,W); }
  R(g,x-7*s,gy-10*s,3,3,W); R(g,x+5*s,gy-10*s,3,3,W);
});

guest('snape', ['#d8f6ff','#16161e','#7ac45a','#ffffff'], 'slash', 'back', 'tile', function (g,p,f,x,y,s,c) {
  var i, j, n = p.lean ? 5 : 7;
  for (j = 0; j < 3; j++) {
    var q = u01((f-j*.14)*5); if (q <= 0) continue;
    var a = [-.7,.6,-.1][j], cx = cos(a), sy = sin(a);
    for (i = 0; i < n && i <= q*(n-1); i++) { var t = (i/(n-1)-.5)*26*s, w = 1+rnd(sin(i/(n-1)*PI)*2); R(g,x+cx*t-w-1,y-8+sy*t-w/2-1,w*2+2,w+2,c[2]); R(g,x+cx*t-w,y-8+sy*t-w/2,w*2,w,c[1]); }
  }
  R(g,x+p.bx*.85-1,y+p.by*.85-14,2,8,c[2]); R(g,x+p.bx*.85-1,y+p.by*.85-16,2,2,c[1]);
  if (f > .5 && f < .75) spark(g,x,y-8,rnd(5*s),W);
});

guest('sauron', ['#ff8a2a','#3a1a14','#ffe45c','#ffb03a'], 'meteorHit', 'rise', 'tile', function (g,p,f,x,y,s,c) {
  var q = ease(u01(f*3)), ey = y-40*s, e = ease(u01((f-.3)/.7)), i, z = s > 1 ? 4 : 3;
  for (i = -2; i <= 2; i++) { var h = rnd((6-abs(i)*1.6)*z*q*(1+.15*sin(f*26+i))); R(g,x+i*z*2-z,ey-h,z*2,h*2,abs(i) > 1 ? c[2] : c[1]); }
  R(g,x-z*3,ey-1,z*6,2,c[3]); R(g,x-1,ey-rnd(5*z*q*.7),2,rnd(10*z*q*.7)+1,K);
  if (f > .3) { for (i = 0; i < 6; i++) R(g,x-1-(i%2),ey+6+i*(y-2-ey)/6,2+i%2,rnd((y-2-ey)/6)+1,i%2 ? c[1] : c[3]); ring(g,x,y+4,28*s*e,14*s*e,12,2,c[1],0); R(g,x-4,y+1,8,5,K); R(g,x-3,y+2,6,3,c[1]); }
});
})();

;document.getElementById('firstLight').parts++;
