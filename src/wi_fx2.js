// 전민 2.18 「위인」 둘째 묶음의 필살기 연출 (wi_fx.js 의 도구 · 기본 T4, 각성 T5). 그림 조각은 fillRect 픽셀로만.
//   새 효과의 사건(wiHold · wiMark · wiWall · wiRaise · wiPop · wiCover · wiDeflect · wiSt · wiStEnd · wiGold · wiPull · wiStab)은
//   화면의 frame 앞에서 한 번 훑어 그 사람이 방금 쓴 기술의 연출(예산 그대로)에 얹는다. 오래 남는 그림도 6초를 넘지 않는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, H = DS.WI_FXH, V0 = DS.WI_VFX; if (!X || !X.reg || !H || !V0 || !DS.WI2_IDS) return;
var GOLD = '#ffd870', WHITE = '#ffffff', rect = H.rect, con = H.con, rise = H.rise, impact = H.impact, lineHit = H.lineHit, allyGlow = H.allyGlow, oneHit = H.oneHit;
// ── 그림 조각 ──
X.kind('wi_boulder', { L: 1, draw: function (g, p, f, time, V, cx, cy) {      // 떨어져 벽이 된 바위
  var q = X.ease(Math.min(1, f * p.dur / 0.35)), y = cy - 4 - (1 - q) * 50, a = f > 0.92 ? (1 - f) / 0.08 : 1;
  g.globalAlpha = a;
  rect(g, cx - 7, y - 6, 14, 10, '#7a7468'); rect(g, cx - 6, y - 8, 11, 3, '#8a8478'); rect(g, cx - 5, y - 6, 4, 3, '#a8a294'); rect(g, cx + 2, y - 1, 4, 3, '#5a554c'); rect(g, cx - 7, y + 3, 14, 1, '#3a3630');
  if (p.rope && q < 1) rect(g, cx, y - 30, 1, 22, '#c8b890');
  g.globalAlpha = 1;
} });
X.kind('wi_dragon', { L: 2, draw: function (g, p, f, time, V, cx, cy) {      // 줄을 따라 날아가는 검은 용
  var x = cx + (p.x1 - p.x) * 16 * f, y = cy - 30 + (p.y1 - p.y) * 16 * f + Math.sin(time * 9) * 1.5, d = p.x1 >= p.x ? 1 : -1, w = Math.sin(time * 14) > 0 ? 6 : 3;
  g.globalAlpha = X.env(f, 0.1, 0.2);
  rect(g, x - 6 * d, y, 12 * d, 3, '#2a1e2a'); rect(g, x + 5 * d, y - 2, 4 * d, 3, '#2a1e2a'); rect(g, x + 8 * d, y - 1, 1 * d, 1, '#ffb040');
  rect(g, x - 2 * d, y - w, 3 * d, w, '#3a2a3a'); rect(g, x + 1 * d, y - w + 1, 3 * d, w - 1, '#3a2a3a'); rect(g, x - 10 * d, y + 1, 5 * d, 1, '#2a1e2a');
  g.globalAlpha = 1;
} });
X.kind('wi_coin', { L: 2, draw: function (g, p, f, time, V, cx, cy) {      // 떨어지는 금화
  var n = p.n || 5, i; g.globalAlpha = X.env(f, 0.05, 0.3);
  for (i = 0; i < n; i++) { var x = cx + (X.hs(i, p.sd || 5) - 0.5) * 18, y = cy - 26 + Math.min(1, f * 1.6) * 22 + X.hs(i + 4, p.sd || 5) * 4, w = Math.abs(Math.sin(time * 8 + i)) > 0.5 ? 3 : 1; rect(g, x, y, w, 3, GOLD); rect(g, x, y, 1, 1, WHITE); }
  g.globalAlpha = 1;
} });
X.kind('wi_apple', { L: 2, draw: function (g, p, f, time, V, cx, cy) {      // 하늘에서 떨어지는 큰 사과
  var q = X.ease(Math.min(1, f / (p.at || 0.5))), y = cy - 6 - (p.h || 70) * (1 - q), s = p.s || 1;
  g.globalAlpha = f > 0.85 ? (1 - f) / 0.15 : 1;
  rect(g, cx - 5 * s, y - 9 * s, 10 * s, 9 * s, '#c8302e'); rect(g, cx - 4 * s, y - 10 * s, 3 * s, 2 * s, '#e85a4a'); rect(g, cx - 3 * s, y - 8 * s, 2 * s, 2 * s, '#ffb0a0');
  rect(g, cx, y - 13 * s, 1 * s, 3 * s, '#5a3a2a'); rect(g, cx + 1 * s, y - 13 * s, 3 * s, 2 * s, '#5a9a4a');
  g.globalAlpha = 1;
} });
X.kind('wi_hammer', { L: 2, draw: function (g, p, f, time, V, cx, cy) {      // 돌며 날아가는 망치
  var x = cx + (p.x1 - p.x) * 16 * f, y = cy - 8 + (p.y1 - p.y) * 16 * f, a = time * 20, dx = Math.round(Math.cos(a) * 3), dy = Math.round(Math.sin(a) * 3);
  g.globalAlpha = X.env(f, 0.05, 0.15);
  rect(g, x - 1, y - 1, 2, 2, '#6a4a2a'); rect(g, x + dx - 3, y + dy - 2, 6, 4, '#9aa2b0'); rect(g, x + dx - 2, y + dy - 2, 2, 1, WHITE);
  g.globalAlpha = 1;
} });
X.kind('wi_hand', { L: 1, draw: function (g, p, f, time, V, cx, cy) {      // 기어다니는 손
  var x = cx + (p.x1 - p.x) * 16 * f, y = cy + 2 + (p.y1 - p.y) * 16 * f, k = Math.sin(time * 24) > 0 ? 1 : 0;
  g.globalAlpha = X.env(f, 0.05, 0.2);
  rect(g, x - 3, y - 3, 6, 3, '#ece0d8'); rect(g, x - 3 + k, y, 1, 2, '#c8bcb4'); rect(g, x - 1 - k, y, 1, 2, '#c8bcb4'); rect(g, x + 1 + k, y, 1, 2, '#c8bcb4'); rect(g, x + 3, y - 2, 1, 2, '#c8bcb4');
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
// ── 위인마다 ──
var V = {
  gyebaek: { cast: function (c, gr) { rise(c, '#c8503a', gr); c.pose('sink', 0.3, 3); }, beat: function (c, i, l, gr) { c.fx('arc', { x: c.ux, y: c.uy, r: 18, a0: 0, sw: 6.28, w: 4, c: '#c8503a', c2: WHITE, dur: 0.4 }); impact(c, c.ux, c.uy, '#c8503a', '#c8a050', 34, 'whirl', gr); } },
  liubei: { cast: function (c, gr) { rise(c, '#7ad08a', gr); c.fx('wi_flag', { x: c.ux, y: c.uy, c: '#3a7a4a', c2: GOLD, dur: 1.4 }); }, beat: function (c, i, l, gr) { allyGlow(c, '#7ad08a', '#f0d070', 'heal', gr); } },
  caesar: { cast: function (c, gr) { rise(c, '#c8202a', gr); c.pose('back', 0.3, 3); }, beat: function (c, i, l, gr) { c.ghost(-c.dx, -c.dy, '#c8202a', 0.3, 0.5); lineHit(c, '#e8c060', '#c8202a', 'charge', gr); } },
  tanjiro: { cast: function (c, gr) { rise(c, gr ? '#ff8a3a' : '#4aa8e8', gr); c.pose('back', 0.16, 3); }, beat: function (c, i, l, gr) { var A = gr ? '#ff8a3a' : '#4aa8e8'; c.lunge(c.dx, c.dy); c.fx('arc', { x: c.cx, y: c.cy, r: 14, a0: i * 2.1, sw: 3, w: 3, c: A, c2: WHITE, dur: 0.3 }); c.spray(c.cx, c.cy, [A, WHITE], 4, c.ang, 0.8, { spd: 40, life: 0.3 }); c.light(c.cx, c.cy, 26, A, 0.6, 0.2).shake(0.18).boom(i ? 'slash' : 'water'); if (l) impact(c, c.cx, c.cy, A, WHITE, 26, 'slash', gr); } },
  jonsnow: { cast: function (c, gr) { rise(c, '#c8e8ff', gr); }, beat: function (c, i, l, gr) { c.fx('cloud', { x: c.ux, y: c.uy, hgt: 2, w: 40, c: '#e8f4ff', dur: 1.2 }); c.burst(c.ux, c.uy - 0.4, ['#e8f4ff', WHITE, '#9ac8e8'], 10, { spd: 50, life: 0.6 }); if (l) { c.fx('stain', { x: c.ux, y: c.uy, r: 30, c: '#c8e0f0', dur: 1.6 }); impact(c, c.ux, c.uy, '#c8e8ff', '#5a7aa8', 40, 'frost', gr); } else c.light(c.ux, c.uy, 30, '#c8e8ff', 0.6, 0.3).boom('frost'); } },
  gwakjaeu: { cast: function (c, gr) { rise(c, '#e8303a', gr); }, beat: function (c, i, l, gr) { for (var k = 0; k < (gr ? 4 : 3); k++) c.ghost((k - 1) * 0.7, (k % 2) * 0.3, '#e8303a', 0.5, 0.4); impact(c, c.ux, c.uy, '#e8303a', '#f0e0a0', 28, 'slash', gr); } },
  lubu: { cast: function (c, gr) { rise(c, '#e85a2a', gr); c.pose('back', 0.3, 3); }, beat: function (c, i, l, gr) { c.ghost(-c.dx, -c.dy, '#e85a2a', 0.3, 0.5); c.fx('arc', { x: c.ux + c.dx * 3, y: c.uy + c.dy * 3, r: 34, a0: c.ang - 1.4, sw: 2.8, w: 5, c: '#e85a2a', c2: GOLD, dur: 0.35 }); lineHit(c, '#e85a2a', GOLD, 'charge', gr); } },
  hannibal: { cast: function (c, gr) { rise(c, '#8fd0ff', gr); c.pose('hop', 0.3, 6); }, beat: function (c, i, l, gr) { c.fx('zap', { x0: c.ux, y0: c.uy, x1: c.cx, y1: c.cy, c: '#d8f0ff', w: 2, dur: 0.3, fork: 1 }); c.fx('crack', { x: c.cx, y: c.cy, r: 16, n: 6, c: '#8fd0ff', dur: 1.2 }); impact(c, c.cx, c.cy, '#8fd0ff', '#3a6ad0', 30, 'quakeHit', gr); } },
  gangkamchan: { cast: function (c, gr) { rise(c, '#4aa8d8', gr); c.fx('star', { x: c.ux, y: c.uy - 0.8, s: 1.5, c: GOLD, dur: 1.0 }); }, beat: function (c, i, l, gr) { lineHit(c, '#4aa8d8', GOLD, i ? 'boom' : 'water', gr, function (x, y) { c.spray(x, y, ['#bfe8ff', WHITE], 3, -1.57, 0.6, { spd: 34, grav: 60, life: 0.45 }); }); } },
  daenerys: { cast: function (c, gr) { rise(c, '#ff6a2a', gr); c.fx('wi_dragon', { x: c.ux, y: c.uy, x1: c.ux + c.dx * 5, y1: c.uy + c.dy * 5, dur: 1.0 }); }, beat: function (c, i, l, gr) { c.fx('cone', { x: c.ux, y: c.uy, a: c.ang, spread: 0.35, len: 76, c: '#ff8a3a', c2: '#ffe0a0', dur: 0.5 }); lineHit(c, '#ff6a2a', '#ffd060', 'fireRoar', gr, function (x, y) { c.shape({ k: 'flame', x: x, y: y, dur: 0.5, c: '#ff8a3a' }); }); } },
  peterpan: { cast: function (c, gr) { rise(c, '#fff6c0', gr); c.fx('star', { x: c.ux, y: c.uy - 0.8, s: 1.6, c: '#fff6c0', dur: 1.1 }); }, beat: function (c, i, l, gr) { allyGlow(c, '#fff6c0', '#7ad08a', 'holy', gr); } },
  thor: { cast: function (c, gr) { rise(c, '#a8d8ff', gr); c.fx('wi_hammer', { x: c.ux, y: c.uy, x1: c.cx, y1: c.cy, dur: 0.3 }); }, beat: function (c, i, l, gr) { c.fx('zap', { x0: c.cx, y0: c.cy - 3, x1: c.cx, y1: c.cy, c: '#c8e8ff', w: 2, dur: 0.3, fork: 1 }); impact(c, c.cx, c.cy, '#a8d8ff', '#e2c058', 30, 'thunderBig', gr); }, chain: function (c, a, b) { c.fx('zap', { x0: a[0], y0: a[1], x1: b[0], y1: b[1], c: '#c8e8ff', w: 1, dur: 0.25 }); c.fx('wi_hammer', { x: a[0], y: a[1], x1: b[0], y1: b[1], dur: 0.2 }); } },
  wanggeon: { cast: function (c, gr) { rise(c, '#4a8ac8', gr); c.fx('wi_ship', { x: c.ux - c.dx, y: c.uy, x1: c.ux + c.dx, flip: c.dx < 0, c: '#f0e0b0', flag: '#e2b848', s: 1.2, dur: 1.4 }); }, beat: function (c, i, l, gr) { c.fx('shock', { x: c.cx, y: c.cy, r: 34, c: '#4a8ac8', c2: WHITE, w: 2, dur: 0.5 }); c.spray(c.cx, c.cy, ['#bfe8ff', WHITE], 8, -1.57, 1.2, { spd: 40, grav: 60, life: 0.5 }); impact(c, c.cx, c.cy, '#4a8ac8', '#e2b848', 30, 'water', gr); } },
  blackbeard: { cast: function (c, gr) { rise(c, '#8a8478', gr); }, beat: function (c, i, l, gr) { if (!i) { c.fx('cloud', { x: c.ux, y: c.uy, hgt: 2, w: 40, c: '#8a8478', dur: 1.4 }); c.light(c.ux, c.uy, 24, '#ffb040', 0.4, 0.3).boom('dark'); } else { c.hits(function (x, y, k) { c.at(k * 0.05, function () { c.line(c.ux, c.uy, x, y, '#ffd080', { dur: 0.12, w: 1 }); c.burst(x, y - 0.2, ['#ffb040', WHITE], 3, { spd: 30, life: 0.25 }); }); }, 8); impact(c, c.ux, c.uy, '#ffb040', '#5a1e1e', 26, 'boom', gr); } } },
  zhenghe: { cast: function (c, gr) { rise(c, '#e2b848', gr); c.fx('wi_ship', { x: c.ux - c.dx, y: c.uy - c.dy, x1: c.ux + c.dx * 5, flip: c.dx < 0, c: '#f0e0b0', c2: '#8a2a2a', flag: '#c8302e', s: 1.6, dur: 1.6 }); }, beat: function (c, i, l, gr) { lineHit(c, '#4aa8d8', '#e2b848', 'water', gr); c.fx('wi_coin', { x: c.cx, y: c.cy, n: gr ? 8 : 5, dur: 1.0 }); } },
  zhangfei: { cast: function (c, gr) { rise(c, '#e8e2d0', gr); c.pose('sink', 0.25, 3); }, beat: function (c, i, l, gr) { for (var k = 0; k < 3; k++) c.fx('shock', { x: c.ux, y: c.uy, r: 22 + k * 12, c: '#e8e2d0', c2: '#5a5a66', w: 2, dur: 0.5, d: k * 0.1 }); c.shake(0.3).flash('#ffffff', 0.06).boom('shout'); c.light(c.ux, c.uy, 32, '#e8e2d0', 0.6, 0.4); } },
  xiangyu: { cast: function (c, gr) { rise(c, '#a8302a', gr); c.pose('hop', 0.35, 6); }, beat: function (c, i, l, gr) { c.fx('crack', { x: c.ux, y: c.uy, r: 26, n: 8, c: '#c8502a', dur: 1.4 }); c.fx('stain', { x: c.ux, y: c.uy, r: 26, c: '#3a2a2a', dur: 1.6 }); impact(c, c.ux, c.uy, '#c8502a', '#26242c', 44, 'quakeHit', gr); } },
  achilles: { cast: function (c, gr) { rise(c, '#e2c058', gr); c.pose('back', 0.2, 3); }, beat: function (c, i, l, gr) { for (var k = 0; k < (gr ? 6 : 5); k++) c.at(k * 0.08, function () { c.lunge(c.dx, c.dy); c.shape({ k: 'thrust', x: c.cx, y: c.cy, dur: 0.12, c: WHITE }); c.burst(c.cx, c.cy - 0.2, ['#e2c058', WHITE], 2, { spd: 30, life: 0.2 }); }); impact(c, c.cx, c.cy, '#e2c058', '#b8282e', 26, 'slash', gr); } },
  jumong: { cast: function (c, gr) { rise(c, '#f0d070', gr); c.pose('back', 0.24, 2); }, beat: function (c, i, l, gr) { c.fx('beam', { x0: c.ux, y0: c.uy, x1: c.ux + c.dx * 10, y1: c.uy + c.dy * 10, w: gr ? 4 : 3, c: '#f0d070', c2: WHITE, dur: 0.35 }); lineHit(c, '#f0d070', '#a8302a', 'arrow', gr); } },
  williamtell: { cast: function (c, gr) { rise(c, '#8ac8ff', gr); c.pose('back', 0.24, 2); c.fx('sigil', { x: c.cx, y: c.cy, r: 10, sides: 4, c: '#8ac8ff', dur: 0.6 }); }, beat: function (c, i, l, gr) { c.fx('orb', { x: c.ux, y: c.uy, x1: c.cx, y1: c.cy, h: 8, s: 1, c: '#8ac8ff', dur: 0.15 }); c.at(0.15, function () { impact(c, c.cx, c.cy, '#8ac8ff', '#3a6ad0', 24, 'arrow', gr); c.burst(c.cx, c.cy - 0.6, ['#8ac8ff', WHITE], 6, { spd: 40, life: 0.4 }); }); } },
  choemuseon: { cast: function (c, gr) { rise(c, '#ff8a3a', gr); }, mark: function (c, e) { c.fx('sigil', { x: c.cx, y: c.cy, r: 24, sides: 0, c: '#ff8a3a', dur: e.dur + 0.6 }); for (var k = 0; k < 6; k++) c.fx('orb', { x: c.ux, y: c.uy, x1: c.cx + c.rnd(1.6), y1: c.cy + c.rnd(1.6), h: 36, head: 'ember', s: 1, c: '#ff8a3a', dur: e.dur, d: k * 0.04 }); }, beat: function (c, i, l, gr) { c.burst(c.cx + c.rnd(1.2), c.cy + c.rnd(1.2), ['#ff8a3a', '#ffd060', WHITE], 8, { spd: 44, life: 0.35 }); c.light(c.cx, c.cy, 30, '#ff8a3a', 0.6, 0.25).boom('emberPop'); if (l) impact(c, c.cx, c.cy, '#ff8a3a', '#ffd060', 38, 'fireRoar', gr); } },
  link: { cast: function (c, gr) { rise(c, '#7ad0ff', gr); c.pose('back', 0.2, 2); }, beat: function (c, i, l, gr) { c.fx('orb', { x: c.ux, y: c.uy, x1: c.cx, y1: c.cy, h: 8, s: 1, c: '#7ad0ff', dur: 0.15 }); c.at(0.15, function () { impact(c, c.cx, c.cy, '#7ad0ff', '#e2c058', 24, 'runeTick', gr); c.fx('sigil', { x: c.cx, y: c.cy, r: 14, sides: 6, c: '#7ad0ff', dur: 1.0 }); }); } },
  samyeong: { cast: function (c, gr) { rise(c, '#e8d8a0', gr); }, beat: function (c, i, l, gr) { c.lunge(c.dx, c.dy); c.shape({ k: 'impact', x: c.cx, y: c.cy, dur: 0.2, c: WHITE, r: 8 }); c.burst(c.ux, c.uy - 0.2, ['#e8d8a0', WHITE], 5, { spd: 40, life: 0.25 }); c.shake(0.16).boom('punch'); if (l) { c.fx('sigil', { x: c.ux, y: c.uy, r: 26, sides: 8, c: '#a8302a', dur: 1.0 }); impact(c, c.ux, c.uy, '#e8d8a0', '#a8302a', 30, 'chant', gr); } } },
  luffy: { cast: function (c, gr) { rise(c, '#e8b888', gr); }, beat: function (c, i, l, gr) { c.lunge(c.dx, c.dy); for (var k = 0; k < 3; k++) c.line(c.ux, c.uy, c.cx + c.rnd(0.4), c.cy + c.rnd(0.4), '#e8b888', { dur: 0.1, w: 2 }); c.shape({ k: 'impact', x: c.cx, y: c.cy, dur: 0.15, c: WHITE, r: 7 }); c.burst(c.cx, c.cy - 0.2, [gr ? '#ff8a3a' : '#e8b888', WHITE], 3, { spd: 40, life: 0.2 }); c.shake(0.14).boom('punch'); if (l) impact(c, c.cx, c.cy, gr ? '#ff8a3a' : '#c8282e', '#e8c050', 28, 'quakeHit', gr); } },
  naruto: { cast: function (c, gr) { rise(c, '#ffa040', gr); c.fx('cloud', { x: c.ux, y: c.uy, hgt: 0, w: 30, c: '#f0f0f4', dur: 0.8 }); }, beat: function (c, i, l, gr) { if (!i) { c.burst(c.ux, c.uy - 0.3, ['#ffa040', WHITE], 10, { spd: 50, life: 0.4 }); c.boom('swoosh'); } else { c.fx('orb', { x: c.ux, y: c.uy, x1: c.ux, y1: c.uy, h: 4, s: 2, c: '#7ac8ff', dur: 0.4 }); c.fx('arc', { x: c.ux, y: c.uy, r: 22, a0: 0, sw: 6.28, w: 4, c: '#7ac8ff', c2: WHITE, dur: 0.45 }); impact(c, c.ux, c.uy, '#7ac8ff', '#ffa040', 38, 'whirl', gr); } } },
  janggeum: { cast: function (c, gr) { rise(c, '#f0c890', gr); c.fx('book', { x: c.ux, y: c.uy, hgt: 14, c: '#3a6a8a', dur: 1.0 }); }, beat: function (c, i, l, gr) { allyGlow(c, '#f0c890', '#e8dcc8', 'heal', gr); } },
  hippocrates: { cast: function (c, gr) { rise(c, '#e8f4e0', gr); }, beat: function (c, i, l, gr) { c.fx('sigil', { x: c.ux, y: c.uy, r: 28, sides: 6, c: '#7ad08a', dur: 1.0 }); allyGlow(c, '#e8f4e0', '#7ad08a', 'heal', gr); } },
  seondeok: { cast: function (c, gr) { rise(c, '#c8b8ff', gr); for (var k = 0; k < 3; k++) c.fx('star', { x: c.ux + (k - 1) * 0.8, y: c.uy - 1 - (k % 2) * 0.4, s: 1, c: '#f0e8ff', dur: 1.0, d: k * 0.1 }); }, beat: function (c, i, l, gr) { allyGlow(c, '#c8b8ff', '#e2b848', 'holy', gr); } },
  euljimundeok: { cast: function (c, gr) { rise(c, '#4a8ad8', gr); c.fx('book', { x: c.ux, y: c.uy, hgt: 16, c: '#3a5a9a', dur: 0.9 }); }, beat: function (c, i, l, gr) { if (!i) { c.fx('sigil', { x: c.cx, y: c.cy, r: 30, sides: 0, c: '#4a8ad8', dur: 1.2 }); c.boom('water'); } else { c.fx('shock', { x: c.cx, y: c.cy, r: 40, c: '#4aa8e8', c2: WHITE, w: 3, dur: 0.6 }); c.spray(c.cx, c.cy, ['#bfe8ff', WHITE, '#4aa8e8'], 14, -1.57, 1.4, { spd: 50, grav: 70, life: 0.6 }); impact(c, c.cx, c.cy, '#4aa8e8', '#e2c058', 40, 'boom', gr); } } },
  jeongyakyong: { cast: function (c, gr) { rise(c, '#c8b890', gr); }, mark: function (c, e) { c.fx('sigil', { x: c.cx, y: c.cy, r: 16, sides: 4, c: '#c8b890', dur: e.dur + 0.2 }); }, beat: function (c, i, l, gr) { c.fx('crack', { x: c.cx, y: c.cy, r: 16, n: 6, c: '#c8b890', dur: 1.2 }); impact(c, c.cx, c.cy, '#c8b890', '#7a7468', 32, 'quakeHit', gr); } },
  newton: { cast: function (c, gr) { rise(c, '#a8c8ff', gr); }, beat: function (c, i, l, gr) { if (!i) { c.fx('shock', { x: c.cx, y: c.cy, r: 40, c: '#a8c8ff', c2: WHITE, w: 2, dur: 0.6, inward: 1 }); c.light(c.cx, c.cy, 30, '#a8c8ff', 0.5, 0.4).boom('runeTick'); c.fx('wi_apple', { x: c.cx, y: c.cy, h: 90, at: 0.95, s: gr ? 1.6 : 1.3, dur: 1.0 }); } else impact(c, c.cx, c.cy, '#c8302e', '#a8c8ff', 40, 'quakeHit', gr); } },
  yoda: { cast: function (c, gr) { rise(c, '#7aff7a', gr); }, beat: function (c, i, l, gr) { c.fx('dome', { x: c.ux, y: c.uy, r: gr ? 36 : 30, c: '#7aff7a', a: 0.35, dur: 1.0 }); c.hits(function (x, y, k) { c.ghost(x - c.ux, y - c.uy - 0.5, '#7aff7a', 0.3, 0.4); }, 6); impact(c, c.ux, c.uy, '#7aff7a', '#c8e8ff', 36, 'whirl', gr); } },
  darthvader: { cast: function (c, gr) { rise(c, '#ff4a4a', gr); }, beat: function (c, i, l, gr) { c.fx('column', { x: c.cx, y: c.cy, w: 8, h: 30, c: '#ff4a4a', a: 0.4, dur: 0.5 }); c.burst(c.cx, c.cy - 0.6, ['#ff4a4a', '#1a1820'], 4, { spd: 24, life: 0.3 }); c.light(c.cx, c.cy, 24, '#ff4a4a', 0.5, 0.3).boom('dark'); if (l) impact(c, c.cx, c.cy, '#ff4a4a', '#1a1820', 30, 'curse', gr); } },
  frankenstein: { cast: function (c, gr) { rise(c, '#a070d0', gr); }, beat: function (c, i, l, gr) { c.fx('zap', { x0: c.cx, y0: c.cy - 4, x1: c.cx, y1: c.cy, c: '#c8a8f0', w: 2, dur: 0.35, fork: 1 }); c.fx('stain', { x: c.cx, y: c.cy, r: 14, c: '#3a2a4a', dur: 1.4 }); impact(c, c.cx, c.cy, '#a070d0', '#3a2a4a', 30, 'thunderBig', gr); } },
  wednesday: { cast: function (c, gr) { rise(c, '#9a7ac8', gr); }, beat: function (c, i, l, gr) { if (!i) c.hits(function (x, y, k) { c.fx('wi_hand', { x: c.ux, y: c.uy, x1: x, y1: y, dur: 0.4, d: k * 0.1 }); }, 4); else { c.hits(function (x, y) { c.fx('cloud', { x: x, y: y, hgt: 0, w: 14, c: '#9ac870', dur: 0.8 }); }, 4); impact(c, c.cx, c.cy, '#9a7ac8', '#9ac870', 26, 'curse', gr); } } }
};
for (var k in V) V0[k] = V[k];
DS.WI2_IDS.forEach(function (id) {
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
// ── 새 효과의 사건 → 연출 (그 사람이 방금 쓴 기술의 예산으로) ──
var VP = DS.View && DS.View.prototype; if (!VP || !VP.frame) return;
function ctxOf(V, id) { var c = V.skLast && id ? V.skLast[id] : null; return c && (V.gclk || 0) - c.t0 < 8 ? c : null; }
function pos(V, id) { var w = V.vu && V.vu[id]; return w ? [w.x, w.y] : null; }
function wiEv(V, e) {
  var c, p;
  switch (e.t) {
    case 'wiHold': c = ctxOf(V, e.by); p = pos(V, e.id); if (c && p) c.fx('wi_bind', { x: p[0], y: p[1], dur: Math.min(5, e.dur || 1.5), c: '#d8e8ff' }); break;
    case 'wiSt': break;
    case 'wiStEnd': c = ctxOf(V, e.by); p = pos(V, e.id); if (c && p) { c.fx('shock', { x: p[0], y: p[1], r: 20, c: '#7ad0ff', c2: WHITE, w: 2, dur: 0.4 }); c.burst(p[0], p[1] - 0.3, ['#7ad0ff', WHITE], 8, { spd: 40, life: 0.35 }); } break;
    case 'wiMark':
      c = ctxOf(V, e.id); if (!c) break;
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
    case 'wiWall': c = ctxOf(V, e.id); if (c) c.fx('wi_boulder', { x: e.x, y: e.y, dur: Math.min(5.5, e.dur || 4), rope: 1 }); break;
    case 'wiRaise': c = ctxOf(V, e.id); if (c) { c.fx('zap', { x0: e.x, y0: e.y - 4, x1: e.x, y1: e.y, c: '#e8ffd0', w: 2, dur: 0.3 }); c.fx('column', { x: e.x, y: e.y, w: 8, h: 34, c: '#c8ff9a', a: 0.5, dur: 0.6 }); c.float(e.x, e.y - 0.9, '살아 있다!', '#c8ff9a', { life: 1.0 }); } break;
    case 'wiPop': c = ctxOf(V, e.by); if (c) c.burst(e.x, e.y - 0.2, ['#9ac870', '#5a8a4a'], 6, { spd: 30, life: 0.4 }); break;
    case 'wiCover': c = ctxOf(V, e.id); p = pos(V, e.tid); if (c && p) c.line(c.ux, c.uy, p[0], p[1], '#e8d8a0', { dur: 0.2, w: 1 }); break;
    case 'wiDeflect': c = ctxOf(V, e.id); p = pos(V, e.tid); if (c && p) c.line(c.ux, c.uy, p[0], p[1], '#7aff7a', { dur: 0.2, w: 1 }); break;
    case 'wiGold': c = ctxOf(V, e.id); if (c) c.float(c.ux, c.uy - 1, '+' + e.v + ' 골드', GOLD, { life: 1.2 }); break;
    case 'wiStab': break;
  }
}
var fr0 = VP.frame;
VP.frame = function (dt, evs) {
  if (evs && evs.length && this.skLast) {
    for (var i = 0; i < evs.length; i++) { var e = evs[i], t = e && e.t; if (t && t.charCodeAt(0) === 119 && t.charCodeAt(1) === 105 && t.length > 2) { try { wiEv(this, e); } catch (x) { if (DS.DEBUG) throw x; } } }
  }
  return fr0.apply(this, arguments);
};
})();
