// 전민 2.19 「위인」 셋째 묶음의 필살기 연출 (wi_fx.js 의 도구 · 기본 T4, 각성 T5). 그림 조각은 fillRect 픽셀로만.
//   새 효과의 사건(wiWish · wiDoom · wiDoomEnd · wiSummonAt)은 wi_fx2.js 처럼 화면의 frame 앞에서 한 번 훑어
//   그 사람이 방금 쓴 기술의 연출(예산 그대로)에 얹는다. 오래 남는 그림도 6초를 넘지 않는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, H = DS.WI_FXH, V0 = DS.WI_VFX; if (!X || !X.reg || !H || !V0 || !DS.WI3_IDS) return;
var GOLD = '#ffd870', WHITE = '#ffffff', rect = H.rect, con = H.con, rise = H.rise, impact = H.impact, lineHit = H.lineHit, allyGlow = H.allyGlow, oneHit = H.oneHit;
// ── 그림 조각 ──
X.kind('wi_horse', { L: 1, draw: function (g, p, f, time, V, cx, cy) {      // 바퀴 달린 나무 말
  var q = X.ease(Math.min(1, f / 0.4)), y = cy - 4 - (1 - q) * 30, a = f > 0.9 ? (1 - f) / 0.1 : 1, s = p.s || 1;
  g.globalAlpha = a;
  rect(g, cx - 8 * s, y - 6 * s, 14 * s, 6 * s, '#a8784a'); rect(g, cx - 8 * s, y - 6 * s, 14 * s, 1, '#c8986a');
  rect(g, cx + 4 * s, y - 14 * s, 4 * s, 9 * s, '#a8784a'); rect(g, cx + 6 * s, y - 16 * s, 5 * s, 4 * s, '#a8784a'); rect(g, cx + 9 * s, y - 15 * s, 1, 1, '#2a1a10');
  rect(g, cx + 3 * s, y - 15 * s, 2 * s, 6 * s, '#5a3a20');
  [-6, -1, 4].forEach(function (x) { rect(g, cx + x * s, y, 2 * s, 3 * s, '#5a3a20'); rect(g, cx + x * s - 1, y + 3 * s, 4, 2, '#3a2a1a'); });
  if (p.open && f > 0.45) rect(g, cx - 4 * s, y - 4 * s, 5 * s, 3 * s, '#1a1208');
  g.globalAlpha = 1;
} });
X.kind('wi_carpet', { L: 1, draw: function (g, p, f, time, V, cx, cy) {      // 날아가는 양탄자
  var x = cx + (p.x1 - p.x) * 16 * f, y = cy - 18 + (p.y1 - p.y) * 16 * f + Math.sin(time * 10) * 1.2, w = Math.sin(time * 14) > 0 ? 1 : 0;
  g.globalAlpha = X.env(f, 0.08, 0.2);
  rect(g, x - 9, y + w, 18, 3, '#6a2a6a'); rect(g, x - 9, y + w + 1, 18, 1, '#e2c058'); rect(g, x - 10, y + 1 - w, 1, 2, '#e2c058'); rect(g, x + 9, y + 1 - w, 1, 2, '#e2c058');
  g.globalAlpha = 1;
} });
X.kind('wi_plane', { L: 1, draw: function (g, p, f, time, V, cx, cy) {      // 작은 프로펠러 비행기
  var x = cx + (p.x1 - p.x) * 16 * f, y = cy - 22 + (p.y1 - p.y) * 16 * f, d = p.x1 >= p.x ? 1 : -1, pr = Math.sin(time * 40) > 0 ? 3 : 1;
  g.globalAlpha = X.env(f, 0.06, 0.15);
  rect(g, x - 7 * d, y, 14 * d, 3, '#c8302e'); rect(g, x - 2 * d, y - 3, 4 * d, 9, '#e8e2d6'); rect(g, x - 8 * d, y - 2, 2 * d, 3, '#c8302e'); rect(g, x + 7 * d, y + 1 - pr / 2, 1, pr, '#2a2228');
  g.globalAlpha = 1;
} });
X.kind('wi_chand', { L: 1, draw: function (g, p, f, time, V, cx, cy) {      // 떨어지는 샹들리에
  var q = X.ease(Math.min(1, f / (p.at || 0.5))), y = cy - 6 - (p.h || 70) * (1 - q), a = f > 0.85 ? (1 - f) / 0.15 : 1;
  g.globalAlpha = a;
  if (q < 1) rect(g, cx, y - 40, 1, 30, '#5a5058');
  rect(g, cx - 9, y - 4, 19, 2, '#e2c058'); rect(g, cx - 6, y - 8, 13, 2, '#e2c058'); rect(g, cx, y - 11, 1, 9, '#c8a040');
  for (var i = -4; i <= 4; i += 2) { rect(g, cx + i * 2, y - 6, 1, 2, '#f4f0ea'); rect(g, cx + i * 2, y - 8, 1, 1, '#ffd870'); }
  g.globalAlpha = 1;
} });
X.kind('wi_genie', { L: 1, draw: function (g, p, f, time, V, cx, cy) {      // 연기에서 나온 푸른 지니
  var a = X.env(f, 0.12, 0.25), y = cy - 14 - f * 6;
  g.globalAlpha = a * 0.5; rect(g, cx - 2, y + 6, 4, 8, '#8ab8f0'); rect(g, cx - 1, y + 14, 3, 3, '#8ab8f0');
  g.globalAlpha = a; rect(g, cx - 4, y - 2, 8, 8, '#5a8ae0'); rect(g, cx - 3, y - 8, 6, 6, '#5a8ae0'); rect(g, cx - 2, y - 6, 1, 1, WHITE); rect(g, cx + 1, y - 6, 1, 1, WHITE); rect(g, cx - 1, y - 10, 2, 2, '#c8302e');
  rect(g, cx - 7, y, 3, 2, '#5a8ae0'); rect(g, cx + 4, y, 3, 2, '#5a8ae0');
  g.globalAlpha = 1;
} });
X.kind('wi_roc', { L: 2, draw: function (g, p, f, time, V, cx, cy) {      // 바위를 쥔 큰 새 로크
  var x = cx - 40 + f * 80, y = cy - 52, w = Math.sin(time * 10) > 0 ? 8 : 3;
  g.globalAlpha = X.env(f, 0.08, 0.2);
  rect(g, x - 6, y, 12, 4, '#6a4a2a'); rect(g, x + 6, y - 2, 4, 3, '#6a4a2a'); rect(g, x + 10, y - 1, 2, 1, '#e2c058');
  rect(g, x - 14, y - w, 10, w, '#5a3a20'); rect(g, x + 2, y - w, 10, w, '#5a3a20');
  if (f < 0.5) rect(g, x - 3, y + 4, 6, 5, '#7a7468');
  g.globalAlpha = 1;
} });
X.kind('wi_seven', { L: 1, draw: function (g, p, f, time, V, cx, cy) {      // 일곱 별 (북두칠성)
  var P = [[-9, -4], [-6, -6], [-3, -5], [0, -7], [3, -4], [7, -3], [8, -7]], a = X.env(f, 0.1, 0.2), n = Math.ceil(Math.min(1, f / 0.5) * 7);
  g.globalAlpha = a; for (var i = 0; i < n; i++) { rect(g, cx + P[i][0], cy - 14 + P[i][1], 2, 2, p.c || '#c8e8ff'); rect(g, cx + P[i][0], cy - 14 + P[i][1], 1, 1, WHITE); }
  g.globalAlpha = 1;
} });
// ── 위인마다 ──
var V = {
  arthur: { cast: function (c, gr) { rise(c, '#f6e6a0', gr); c.fx('wi_sword', { x: c.ux, y: c.uy, h: 30, at: 0.4, s: 1, dur: 0.8 }); }, beat: function (c, i, l, gr) { c.fx('beam', { x0: c.ux, y0: c.uy, x1: c.ux + c.dx * 6, y1: c.uy + c.dy * 6, w: gr ? 6 : 4, c: '#f6e6a0', c2: WHITE, dur: 0.4 }); lineHit(c, '#f6e6a0', '#3a5aa8', 'holy', gr); if (l) allyGlow(c, '#f6e6a0', '#3a5aa8', 'shieldUp', gr); } },
  cheok: { cast: function (c, gr) { rise(c, '#c8ccd6', gr); c.pose('hop', 0.3, 6); }, beat: function (c, i, l, gr) { c.fx('arc', { x: c.cx, y: c.cy, r: 20, a0: 0, sw: 6.28, w: 4, c: '#c8ccd6', c2: '#b8282e', dur: 0.4 }); for (var k = 0; k < 4; k++) c.at(k * 0.06, function () { c.shape({ k: 'slash', x: c.cx + c.rnd(1), y: c.cy + c.rnd(1), dur: 0.16, c: WHITE }); }); impact(c, c.cx, c.cy, '#c8ccd6', '#b8282e', 32, 'whirl', gr); } },
  ondal: { cast: function (c, gr) { rise(c, '#c8a050', gr); c.pose('back', 0.3, 3); }, beat: function (c, i, l, gr) { c.ghost(-c.dx, -c.dy, '#c8a050', 0.3, 0.5); lineHit(c, '#c8a050', '#5a3a20', 'charge', gr); } },
  donquixote: { cast: function (c, gr) { rise(c, '#e2c058', gr); c.pose('back', 0.32, 3); }, beat: function (c, i, l, gr) { c.ghost(-c.dx, -c.dy, '#e2c058', 0.3, 0.5); lineHit(c, '#e2c058', '#8a7a6a', 'charge', gr, function (x, y) { c.shape({ k: 'thrust', x: x, y: y, dur: 0.15, c: WHITE }); }); c.float(c.ux, c.uy - 1, '재밌군!', GOLD, { life: 0.9 }); } },
  mulan: { cast: function (c, gr) { rise(c, '#ff8a3a', gr); c.pose('back', 0.24, 2); }, beat: function (c, i, l, gr) { if (!i) { c.fx('orb', { x: c.ux, y: c.uy, x1: c.cx, y1: c.cy, h: 24, head: 'ember', s: 1, c: '#ff8a3a', dur: 0.3 }); c.boom('arrow'); } else { c.fx('cloud', { x: c.cx, y: c.cy, hgt: 2, w: 50, c: '#f4f8ff', dur: 1.2 }); lineHit(c, '#e8f4ff', '#a8282e', 'frost', gr); } } },
  jeongpyeonggu: { cast: function (c, gr) { rise(c, '#e8dcc0', gr); c.fx('wi_glider', { x: c.ux, y: c.uy, x1: c.ux + c.dx * 6, y1: c.uy + c.dy * 6, c: '#e8dcc0', dur: 1.0 }); }, beat: function (c, i, l, gr) { c.each(function (x, y, k, d) { c.at(Math.min(0.5, d * 0.06), function () { c.fx('drop', { x: x, y: y, h: 30, head: 'rock', s: 1, c: '#7a7468', dur: 0.15 }); c.burst(x, y - 0.2, ['#c8b890', WHITE], 3, { spd: 30, life: 0.3 }); }); }, 8); c.light(c.cx, c.cy, 30, '#e8dcc0', 0.6, 0.3).shake(0.2).boom('quakeHit'); allyGlow(c, '#e8dcc0', '#8ab8e8', 'shieldUp', gr); } },
  seonnyeo: { cast: function (c, gr) { rise(c, '#f0b8c8', gr); c.pose('rise', 0.4, 5); c.fx('wi_feather', { x: c.ux, y: c.uy, n: 8, c: '#f8e0e8', c2: '#cfe8f4', dur: 1.4 }); }, beat: function (c, i, l, gr) { c.fx('arc', { x: c.ux, y: c.uy, r: 26, a0: 0, sw: 6.28, w: 3, c: '#f0b8c8', c2: '#cfe8f4', dur: 0.6 }); impact(c, c.ux, c.uy, '#f0b8c8', '#cfe8f4', 40, 'holy', gr); allyGlow(c, '#cfe8f4', '#f0b8c8', 'heal', gr); } },
  aladdin: { cast: function (c, gr) { rise(c, '#8ab8f0', gr); c.fx('wi_carpet', { x: c.ux, y: c.uy, x1: c.ux + c.dx * 6, y1: c.uy + c.dy * 6, dur: 0.9 }); }, beat: function (c, i, l, gr) { lineHit(c, '#8ab8f0', '#e2c058', 'swoosh', gr); c.fx('wi_genie', { x: c.ux, y: c.uy, dur: 1.4 }); } },
  earhart: { cast: function (c, gr) { rise(c, '#e8504a', gr); c.ghost(-c.dx, -c.dy, '#c8302e', 0.4, 0.6); c.fx('wi_feather', { x: c.ux, y: c.uy, n: 8, c: '#c8302e', dur: 1.2 }); }, beat: function (c, i, l, gr) { c.each(function (x, y, k, d) { c.at(Math.min(0.3, d * 0.03), function () { c.line(x, y - 1.2, x, y, '#e8504a', { dur: 0.1, w: 1 }); c.burst(x, y - 0.2, ['#c8302e', WHITE], 2, { spd: 30, life: 0.25 }); }); }, 9); c.light(c.cx, c.cy, 24, '#e8504a', 0.5, 0.2).shake(0.14).boom('arrow'); } },
  hook: { cast: function (c, gr) { rise(c, '#e8e8e8', gr); }, beat: function (c, i, l, gr) { if (!i) { c.line(c.ux, c.uy, c.cx, c.cy, '#f0f0f0', { dur: 0.3, w: 3 }); c.fx('cloud', { x: c.cx, y: c.cy, hgt: 0, w: 16, c: '#e8e8e8', dur: 0.8 }); c.fx('arc', { x: c.cx, y: c.cy, r: 8, a0: c.ang + 1.6, sw: 2.6, w: 2, c: '#c8ccd6', c2: WHITE, dur: 0.25 }); c.shake(0.14).boom('slash'); } else oneHit(c, '#c8ccd6', '#a8202a', 'slash', gr); } },
  sindbad: { cast: function (c, gr) { rise(c, '#8fd0ff', gr); }, mark: function (c, e) { c.fx('sigil', { x: c.cx, y: c.cy, r: 28, sides: 6, c: '#bfe8ff', dur: e.dur + 0.2 }); c.fx('drop', { x: c.cx, y: c.cy, h: 80, head: 'rock', s: 2, c: '#bfe8ff', dur: e.dur, d: 0 }); }, beat: function (c, i, l, gr) { c.fx('crack', { x: c.cx, y: c.cy, r: 26, n: 8, c: '#bfe8ff', dur: 1.4 }); impact(c, c.cx, c.cy, '#bfe8ff', '#4aa8d8', 44, 'quakeHit', gr); } },
  popeye: { cast: function (c, gr) { rise(c, '#5ac8f0', gr); }, beat: function (c, i, l, gr) { if (!i) { c.burst(c.ux, c.uy - 0.6, ['#7a4a2c', '#5ac8f0', WHITE], 10, { up: 40, spd: 20, life: 0.5 }); c.float(c.ux, c.uy - 1, '콜라!', '#5ac8f0', { life: 0.9 }); c.boom('heal'); } else { c.lunge(c.dx, c.dy); c.shape({ k: 'impact', x: c.cx, y: c.cy, dur: 0.25, c: WHITE, r: 11 }); impact(c, c.cx, c.cy, '#e8c090', '#2a3a6a', 34, 'punch', gr); } } },
  anyongbok: { cast: function (c, gr) { rise(c, '#4aa8d8', gr); c.fx('wi_ship', { x: c.ux - c.dx, y: c.uy, x1: c.ux + c.dx, flip: c.dx < 0, c: '#f0e0b0', flag: '#3a5a7a', s: 1, dur: 1.4 }); }, beat: function (c, i, l, gr) { lineHit(c, '#4aa8d8', '#e8f4ff', 'water', gr, function (x, y) { c.spray(x, y, ['#bfe8ff', WHITE], 3, -1.57, 0.6, { spd: 34, grav: 60, life: 0.45 }); }); } },
  gwonyul: { cast: function (c, gr) { rise(c, '#c8b890', gr); c.fx('wi_flag', { x: c.ux, y: c.uy, c: '#f2eee4', c2: '#2f4f8a', dur: 1.4 }); }, mark: function (c, e) { c.fx('sigil', { x: c.cx, y: c.cy, r: 28, sides: 0, c: '#c8b890', dur: e.dur + 0.2 }); }, beat: function (c, i, l, gr) { for (var k = 0; k < 4; k++) c.fx('drop', { x: c.cx + c.rnd(1.4), y: c.cy + c.rnd(1.4), h: 50, head: 'rock', s: 1, c: '#8a8478', dur: 0.2, d: k * 0.04 }); c.at(0.2, function () { impact(c, c.cx, c.cy, '#c8b890', '#2f4f8a', 34, 'quakeHit', gr && l); }); } },
  hector: { cast: function (c, gr) { rise(c, '#b8864a', gr); c.pose('sink', 0.3, 3); }, beat: function (c, i, l, gr) { c.fx('shield', { x: c.ux, y: c.uy - 0.2, s: 1.3, tower: 1, rise: 1, c: '#b8864a', c2: '#e2c058', dur: 1.0 }); c.fx('dome', { x: c.ux, y: c.uy, r: gr ? 40 : 32, c: '#b8864a', a: 0.4, dur: 1.2 }); impact(c, c.ux, c.uy, '#b8864a', '#7a2a2a', 36, 'shieldUp', gr); } },
  lancelot: { cast: function (c, gr) { rise(c, '#c8ccd6', gr); c.pose('back', 0.3, 3); }, beat: function (c, i, l, gr) { c.ghost(-c.dx, -c.dy, '#3a5aa8', 0.3, 0.5); lineHit(c, '#e2e8f0', '#3a5aa8', 'charge', gr, function (x, y) { c.shape({ k: 'thrust', x: x, y: y, dur: 0.14, c: WHITE }); }); } },
  spartacus: { cast: function (c, gr) { rise(c, '#c8a050', gr); c.pose('sink', 0.25, 3); }, beat: function (c, i, l, gr) { c.fx('arc', { x: c.ux, y: c.uy, r: 22, a0: 0, sw: 6.28, w: 3, c: '#8a8a96', c2: '#c8a050', dur: 0.4 }); impact(c, c.ux, c.uy, '#c8a050', '#8a5a3a', 38, 'whirl', gr); allyGlow(c, '#f0d070', '#c8a050', 'shout', gr); } },
  yangmanchun: { cast: function (c, gr) { rise(c, '#e2c058', gr); c.pose('back', 0.24, 2); }, beat: function (c, i, l, gr) { c.fx('orb', { x: c.ux, y: c.uy, x1: c.cx, y1: c.cy, h: 14, s: 1, c: '#e8e2d0', dur: 0.2 }); c.at(0.2, function () { impact(c, c.cx, c.cy, '#e2c058', '#9a2a2a', 26, 'arrow', gr); c.fx('sigil', { x: c.cx, y: c.cy, r: 12, sides: 0, c: '#c8302e', dur: 1.0 }); }); } },
  legolas: { cast: function (c, gr) { rise(c, '#8ad07a', gr); c.pose('back', 0.2, 2); }, beat: function (c, i, l, gr) { c.hits(function (x, y, k) { c.at(k * 0.05, function () { c.fx('orb', { x: c.ux, y: c.uy, x1: x, y1: y, h: 10, s: 1, c: '#e8e2d0', dur: 0.16 }); c.at(0.16, function () { c.burst(x, y - 0.2, ['#8ad07a', WHITE], 3, { spd: 30, life: 0.3 }); }); }); }, 8); c.light(c.ux, c.uy, 22, '#8ad07a', 0.5, 0.2).boom('arrow'); } },
  odysseus: { cast: function (c, gr) { rise(c, '#a8784a', gr); }, beat: function (c, i, l, gr) { if (!i) { c.fx('orb', { x: c.ux, y: c.uy, x1: c.cx, y1: c.cy, h: 16, s: 1.2, c: '#5ad06a', dur: 0.3 }); c.fx('column', { x: c.cx, y: c.cy, w: 8, h: 70, c: '#5ad06a', a: 0.6, dur: 1.6 }); c.fx('cloud', { x: c.cx, y: c.cy, hgt: 0, w: 22, c: '#8ae09a', dur: 1.6 }); c.shake(0.2).boom('quakeHit'); } else { c.hits(function (x, y, k) { c.at(k * 0.05, function () { c.shape({ k: 'slash', x: x, y: y, dur: 0.18, c: WHITE }); }); }, 6); impact(c, c.cx, c.cy, '#c8a050', '#2f4f8a', 30, 'slash', gr); } } },
  brucelee: { cast: function (c, gr) { rise(c, '#f0c830', gr); c.float(c.ux, c.uy - 1, '아뵤!', '#f0c830', { life: 0.8 }); }, beat: function (c, i, l, gr) { c.lunge(c.dx, c.dy); if (!l) { c.shape({ k: 'impact', x: c.cx, y: c.cy, dur: 0.12, c: WHITE, r: 6 }); c.burst(c.cx, c.cy - 0.2, ['#f0c830', WHITE], 3, { spd: 40, life: 0.2 }); c.shake(0.1).boom('punch'); } else { c.fx('shock', { x: c.cx, y: c.cy, r: 18, c: '#f0c830', c2: WHITE, w: 2, dur: 0.3, inward: 1 }); impact(c, c.cx, c.cy, '#f0c830', '#141216', 32, 'punch', gr); } } },
  choibaedal: { cast: function (c, gr) { rise(c, '#f0ece2', gr); c.pose('sink', 0.4, 3); }, beat: function (c, i, l, gr) { c.lunge(c.dx, c.dy); c.shape({ k: 'impact', x: c.cx, y: c.cy, dur: 0.3, c: WHITE, r: 13 }); c.fx('crack', { x: c.cx, y: c.cy, r: 18, n: 7, c: '#f0ece2', dur: 1.4 }); impact(c, c.cx, c.cy, '#f0ece2', '#c8302e', 38, 'quakeHit', gr); } },
  ali: { cast: function (c, gr) { rise(c, '#c8302e', gr); }, beat: function (c, i, l, gr) { if (!i) { c.fx('dome', { x: c.ux, y: c.uy, r: 16, c: '#f0ece2', a: 0.35, dur: 1.0 }); c.boom('shieldUp'); return; } c.lunge(c.dx, c.dy); if (!l) { c.shape({ k: 'impact', x: c.cx, y: c.cy, dur: 0.12, c: WHITE, r: 6 }); c.shake(0.1).boom('punch'); } else impact(c, c.cx, c.cy, '#c8302e', '#f0ece2', 30, 'punch', gr); } },
  kenshiro: { cast: function (c, gr) { rise(c, '#e8504a', gr); }, beat: function (c, i, l, gr) { c.lunge(c.dx, c.dy); for (var k = 0; k < 4; k++) c.at(k * 0.03, function () { c.shape({ k: 'impact', x: c.cx + c.rnd(0.4), y: c.cy + c.rnd(0.4), dur: 0.1, c: WHITE, r: 5 }); }); c.burst(c.cx, c.cy - 0.2, ['#1a1420', '#e8504a', WHITE], 4, { spd: 40, life: 0.2 }); c.shake(0.12).boom('punch'); if (l) c.float(c.cx, c.cy - 1, '늦게 터진다', '#e8504a', { life: 1.0 }); } },
  leejema: { cast: function (c, gr) { rise(c, '#e8dcc8', gr); c.fx('book', { x: c.ux, y: c.uy, hgt: 16, c: '#2a3a6a', dur: 1.0 }); }, beat: function (c, i, l, gr) { c.fx('sigil', { x: c.ux, y: c.uy, r: 28, sides: 4, c: '#7ad08a', dur: 1.0 }); allyGlow(c, '#e8dcc8', '#7ad08a', 'heal', gr); } },
  simcheong: { cast: function (c, gr) { rise(c, '#f8c8d4', gr); c.fx('stain', { x: c.ux, y: c.uy, r: 18, c: '#4a8ac8', dur: 1.2 }); }, beat: function (c, i, l, gr) { c.fx('column', { x: c.ux, y: c.uy, w: 10, h: 50, c: '#f8c8d4', a: 0.6, dur: 0.8 }); allyGlow(c, '#f8c8d4', '#5a9a4a', 'heal', gr); } },
  schweitzer: { cast: function (c, gr) { rise(c, '#f0ece2', gr); }, beat: function (c, i, l, gr) { c.fx('sigil', { x: c.ux, y: c.uy, r: 30, sides: 0, c: '#7ad08a', dur: 1.0 }); allyGlow(c, '#f0ece2', '#7ad08a', 'heal', gr); } },
  chopper: { cast: function (c, gr) { rise(c, '#e888a8', gr); c.pose('hop', 0.3, 5); c.float(c.ux, c.uy - 1, '럼블!', '#e888a8', { life: 0.8 }); }, beat: function (c, i, l, gr) { allyGlow(c, '#e888a8', '#3a6ac8', 'heal', gr); c.fx('dome', { x: c.ux, y: c.uy, r: 16, c: '#e888a8', a: 0.3, dur: 1.0 }); } },
  jeonwoochi: { cast: function (c, gr) { rise(c, '#f0d070', gr); c.fx('cloud', { x: c.ux, y: c.uy, hgt: 3, w: 22, c: '#f4efe2', dur: 1.2 }); }, beat: function (c, i, l, gr) { if (!i) { for (var k = 0; k < 6; k++) c.fx('drop', { x: c.cx + c.rnd(1.6), y: c.cy + c.rnd(1.6), h: 50, head: 'star', s: 1, c: '#f0d070', dur: 0.3, d: k * 0.05 }); c.boom('runeTick'); } else impact(c, c.cx, c.cy, '#f0d070', '#c8302e', 36, 'thunderBig', gr); } },
  curie: { cast: function (c, gr) { rise(c, '#8affaa', gr); }, beat: function (c, i, l, gr) { c.fx('stain', { x: c.cx, y: c.cy, r: 30, c: '#3a8a5a', dur: 1.8 }); c.fx('column', { x: c.cx, y: c.cy, w: 12, h: 40, c: '#8affaa', a: 0.5, dur: 0.6 }); impact(c, c.cx, c.cy, '#8affaa', '#2a5a3a', 38, 'curse', gr); } },
  gandalf: { cast: function (c, gr) { rise(c, '#fffff0', gr); c.pose('sink', 0.3, 3); }, beat: function (c, i, l, gr) { c.fx('crack', { x: c.ux, y: c.uy, r: 26, n: 8, c: '#fffff0', dur: 1.4 }); c.fx('dome', { x: c.ux, y: c.uy, r: gr ? 40 : 32, c: '#fffff0', a: 0.4, dur: 1.0 }); impact(c, c.ux, c.uy, '#fffff0', '#8a8a92', 42, 'holy', gr); c.float(c.ux, c.uy - 1.2, '지나갈 수 없다!', WHITE, { life: 1.0 }); } },
  gumiho: { cast: function (c, gr) { rise(c, '#f0a0b8', gr); }, beat: function (c, i, l, gr) { c.fx('orb', { x: c.ux, y: c.uy, x1: c.ux, y1: c.uy, h: 6, s: 2, c: '#f0a0b8', dur: 0.6 }); c.hits(function (x, y, k) { c.at(k * 0.05, function () { c.line(x, y, c.ux, c.uy, '#f0a0b8', { dur: 0.3, w: 1 }); }); }, 6); impact(c, c.ux, c.uy, '#f0a0b8', '#c8302e', 38, 'dark', gr); } },
  medusa: { cast: function (c, gr) { rise(c, '#ff9db8', gr); c.pose('back', 0.2, 2); }, beat: function (c, i, l, gr) { c.fx('beam', { x0: c.ux, y0: c.uy, x1: c.ux + c.dx * 7, y1: c.uy + c.dy * 7, w: gr ? 5 : 3, c: '#ff9db8', c2: WHITE, dur: 0.5 }); lineHit(c, '#a8a294', '#ff9db8', 'curse', gr, function (x, y) { c.fx('stain', { x: x, y: y, r: 8, c: '#8a8478', dur: 1.6 }); }); } },
  jekyll: { cast: function (c, gr) { rise(c, '#c8303a', gr); c.pose('sink', 0.3, 3); }, beat: function (c, i, l, gr) { if (!i) { c.burst(c.ux, c.uy - 0.5, ['#c8303a', '#1a1420'], 10, { up: 30, spd: 20, life: 0.5 }); c.ghost(0, 0, '#1a1420', 0.4, 0.5); c.boom('dark'); } else { c.fx('arc', { x: c.ux, y: c.uy, r: 16, a0: 0, sw: 6.28, w: 4, c: '#1a1420', c2: '#c8303a', dur: 0.35 }); impact(c, c.ux, c.uy, '#c8303a', '#1a1420', 30, 'slash', gr); } } },
  phantom: { cast: function (c, gr) { rise(c, '#f4f0ea', gr); }, beat: function (c, i, l, gr) { if (!i) { c.fx('sigil', { x: c.ux, y: c.uy, r: 40, sides: 0, c: '#a8202a', dur: 1.2 }); c.fx('arc', { x: c.ux, y: c.uy, r: 30, a0: 0, sw: 6.28, w: 2, c: '#1a1420', c2: '#a8202a', dur: 0.5 }); c.hits(function (x, y, k) { c.line(c.ux, c.uy, x, y, '#1a1420', { dur: 0.3, w: 1 }); }, 4); c.boom('dark'); } else { c.fx('drop', { x: c.ux, y: c.uy, h: 70, head: 'rock', s: 2.4, c: '#5a4a44', dur: 0.4, d: 0 }); c.at(0.4, function () { impact(c, c.ux, c.uy, '#8a7a6a', '#a8202a', 42, 'quakeHit', gr); }); } } }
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
// ── 새 효과의 사건 → 연출 ──
var VP = DS.View && DS.View.prototype; if (!VP || !VP.frame) return;
function ctxOf(V, id) { var c = V.skLast && id ? V.skLast[id] : null; return c && (V.gclk || 0) - c.t0 < 8 ? c : null; }
function pos(V, id) { var w = V.vu && V.vu[id]; return w ? [w.x, w.y] : null; }
var WISHT = { hp: '모두 낫는다', atk: '힘이 솟는다', hit: '한 번 더' };
function ev3(V, e) {
  var c, p;
  switch (e.t) {
    case 'wiWish': c = ctxOf(V, e.id); if (c) (e.ks || []).forEach(function (k, i) { c.at(i * 0.3, function () { c.float(c.ux, c.uy - 1.4 - i * 0.4, WISHT[k] || '', '#8ab8f0', { life: 1.0 }); }); }); break;
    case 'wiDoom': c = ctxOf(V, e.by); p = pos(V, e.id); if (c && p) c.fx('wi_seven', { x: p[0], y: p[1], dur: Math.min(5, e.dur || 3) }); break;
    case 'wiDoomEnd': c = ctxOf(V, e.by); p = pos(V, e.id); if (c && p) { c.fx('shock', { x: p[0], y: p[1], r: 22, c: '#7ab0ff', c2: WHITE, w: 2, dur: 0.4 }); c.burst(p[0], p[1] - 0.3, ['#7ab0ff', WHITE], 10, { spd: 44, life: 0.35 }); } break;
    case 'wiSummonAt': c = ctxOf(V, e.id); if (c) c.burst(e.x, e.y - 0.3, ['#c8a050', WHITE], 8, { spd: 36, life: 0.4 }); break;
  }
}
var fr0 = VP.frame;
VP.frame = function (dt, evs) {
  if (evs && evs.length && this.skLast) {
    for (var i = 0; i < evs.length; i++) { var e = evs[i], t = e && e.t; if (t === 'wiWish' || t === 'wiDoom' || t === 'wiDoomEnd' || t === 'wiSummonAt') { try { ev3(this, e); } catch (x) { if (DS.DEBUG) throw x; } } }
  }
  return fr0.apply(this, arguments);
};
})();
