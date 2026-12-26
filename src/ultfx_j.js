// 명품 필살기 (j): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   열 명의 물질이 서로 멀다: 실(도플라밍고) · 눈(사우론) · 손가락 총(마키마) · 카드와 껌(히소카) · 뒤틀리는 손(마히토)
//   · 뱀(오로치마루) · 초록 번개(볼드모트) · 공책(라이토, 읽을 글자 없음) · 푸른 번개(팰퍼틴) · 검은 칼(헬라).
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, W = '#ffffff', u01 = U.u01, out = U.out, frame = U.frame;
function reg(sid, big, guest, cast, beat, mark) { if (DS.SKILLS[sid]) X.reg(sid, { tier: big ? 5 : 4, guest: guest, own: 1, cast: function (c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); cast(c); }, beat: beat, mark: mark }); }
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }
function disc(g, x, y, rx, ry, keep) { if (!keep) g.beginPath(); for (var i = 0; i < 20; i++) { var a = i / 20 * PI * 2; g[i ? 'lineTo' : 'moveTo'](x + cos(a) * rx, y + sin(a) * ry); } g.closePath(); }
function hoop(g, x, y, rx, ry, t) { disc(g, x, y, rx, ry); disc(g, x, y, max(0.1, rx - t), max(0.1, ry - t * ry / rx), 1); g.fill('evenodd'); }
function seg(g, x0, y0, x1, y1, w, keep) { var dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / L * w / 2, ny = dx / L * w / 2; if (!keep) g.beginPath(); g.moveTo(x0 + nx, y0 + ny); g.lineTo(x1 + nx, y1 + ny); g.lineTo(x1 - nx, y1 - ny); g.lineTo(x0 - nx, y0 - ny); g.closePath(); if (!keep) g.fill(); }      // 굵은 곧은 줄 (keep: 지금 path 에 보태기만 한다. 같은 빛깔은 path 하나로 칠해 한 프레임 40개를 넘지 않게)
function wait(sid, T) { X.def(sid, { beats: [T] }); }      // 한 방 그대로, 준비 동작의 틈만 둔다 (skdmg live 로 잰다)

// ───────── 돈키호테 도플라밍고 · 새장 / 오색실: 실 ─────────
var DO = { pink: '#ff6ab0', pale: '#ffe0f0', deep: '#7a1a4a', gold: '#ffd24a' };
// 손끝에서 둘레의 적들에게 뻗는 실
X.kind('dofla_threads', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = f > 0.7 ? (1 - f) / 0.3 : 1, go = out(f * 4), i;
  for (i = 0; i < p.to.length; i++) { var w = V.vu && V.vu[p.to[i]]; if (!w) continue; var tx = w.x * 16 + 8, ty = w.y * 16 - 2, sx = x + 4, sy = y - 10; g.globalAlpha = a; g.fillStyle = DO.pink; seg(g, sx, sy, sx + (tx - sx) * go, sy + (ty - sy) * go, 1.4); g.fillStyle = DO.pale; seg(g, sx, sy, sx + (tx - sx) * go, sy + (ty - sy) * go, 0.5); }
  g.globalAlpha = 1;
} });
// 실로 짠 새장: 둘레를 덮은 휜 실 기둥들이 오므라든다. 마지막에 조여 끊긴다
X.kind('dofla_cage', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(f / 0.3), sq = f > p.t1 ? out((f - p.t1) / 0.12) : 0, a = f > p.t1 + 0.15 ? max(0, 1 - (f - p.t1 - 0.15) / 0.2) : 1, R = p.r * (1 - sq * 0.55), H = p.h * e, i, n = p.lean ? 8 : 14;
  g.globalAlpha = a * 0.15; g.fillStyle = DO.pink; disc(g, x, y - H * 0.4, R, H * 0.5); g.fill();
  for (i = 0; i < n; i++) {
    var an = i / n * PI * 2, cx = x + cos(an) * R, back = sin(an) < 0; g.globalAlpha = a * (back ? 0.45 : 1); g.fillStyle = back ? DO.deep : DO.pink;
    g.beginPath(); g.moveTo(cx - 0.7, y + sin(an) * R * 0.35); g.quadraticCurveTo(x + cos(an) * R * 1.15, y - H * 0.5, x - 0.7, y - H); g.lineTo(x + 0.7, y - H); g.quadraticCurveTo(x + cos(an) * R * 1.15 + 1.4, y - H * 0.5, cx + 0.7, y + sin(an) * R * 0.35); g.fill();
  }
  g.globalAlpha = a; g.fillStyle = DO.pink; hoop(g, x, y - H * 0.55, R * 0.95, R * 0.3, 1.2); hoop(g, x, y, R, R * 0.35, 1.4);
  g.globalAlpha = 1;
} });
X.sound && X.sound('dof_str', function (tone, noise) { tone(1320, 660, 0.12, 'triangle', 0.04); noise(0.1, 0.12, 5200, 0.8, 0, 'highpass'); }, 1.3);
function dofla(sid, big) {
  if (!DS.SKILLS[sid]) return; var B = DS.SKILLS[sid].beats, gap = B[1] - B[0];
  reg(sid, big, 'doflamingo', function (c) { c.dim(B[1] + 0.8).castPose(DO.pink).pose('rise', 0.2, 3).sfx('dof_str'); }, function (c, i) {
    if (i === 0) {
      var to = []; c.hits(function (x, y, k, u) { if (u) to.push(u.id); }, 8);
      c.fx('dofla_threads', { x: c.ux, y: c.uy, to: to, dur: gap + 0.2 });
      c.fx('dofla_cage', { x: c.ux, y: c.uy, r: big ? 56 : 48, h: big ? 78 : 66, t1: gap / (gap + 0.6), lean: c.lite, dur: gap + 0.6 });
      c.light(c.ux, c.uy - 1, 26, DO.pink, 0.45, gap);
      return;
    }
    c.boom('yoruCut').shake(big ? 0.38 : 0.26).stop(big ? 0.07 : 0.05).light(c.ux, c.uy, 40, DO.pink, 0.7, 0.4);
    if (big) [DO.pink, '#ffd24a', '#6ad8ff', '#8aff8a', '#c88aff'].forEach(function (col, k) { c.at(k * 0.04, function () { c.fx('uf_slit', { x: c.ux + (k - 2) * 1.1, y: c.uy - 0.5, lx: c.ux + (k - 2) * 1.1, ly: c.uy - 0.5, jx: 0, jy: -14, a: PI / 2 + (k - 2) * 0.08, len: 100, w: 3, core: DO.deep, c: col, dur: 0.4 }); }); });      // 다섯 가닥 실이 내리친다
    c.hits(function (x, y, k, u) { c.fx('uf_slit', { x: x, y: y, tid: u && u.id, lx: x, ly: y, jx: 0, jy: -4, a: hs(k, 5) * PI, len: 30, w: 2, core: DO.deep, c: DO.pink, dur: 0.3 }); }, 6);
    c.fx('crack', { x: c.ux, y: c.uy + 0.2, r: big ? 34 : 26, n: 8, c: DO.pink, dur: 2.2 });
  });
}
dofla('w_doflamingo', false); dofla('w_doflamingo_x', true);

// ───────── 사우론 · 불타는 눈 / 반지 하나: 눈 ─────────
var SA = { fire: '#ff6a1a', hot: '#ffd070', dark: '#1a0a08', ember: '#c8321a', gold: '#ffd24a' };
// 하늘에 뜬 불의 눈: 불꽃 테두리의 아몬드 꼴, 세로로 갈라진 검은 눈동자. 맞을 자리를 내려다본다
X.kind('sauron_eye', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(f / 0.35), a = f > 0.85 ? (1 - f) / 0.15 : 1, Wd = p.w * e, H = p.w * 0.42 * e, k = V.calmN ? 0 : time * 10, i, cy = y - p.h;
  g.globalAlpha = a * 0.25; g.fillStyle = SA.fire; disc(g, x, cy, Wd * 1.3, H * 1.8); g.fill();
  g.globalAlpha = a; g.fillStyle = SA.fire; g.beginPath(); for (i = 0; i <= 16; i++) { var s = i / 16, xx = -Wd + s * 2 * Wd, j = 1 + 0.25 * sin(k + i * 2.1); g[i ? 'lineTo' : 'moveTo'](x + xx, cy - H * sin(PI * s) * j - 2); } for (i = 16; i >= 0; i--) { var s2 = i / 16; g.lineTo(x - Wd + s2 * 2 * Wd, cy + H * sin(PI * s2) + 2); } g.fill();
  g.fillStyle = SA.hot; g.beginPath(); g.moveTo(x - Wd * 0.8, cy); g.quadraticCurveTo(x, cy - H * 1.1, x + Wd * 0.8, cy); g.quadraticCurveTo(x, cy + H * 1.1, x - Wd * 0.8, cy); g.fill();
  g.fillStyle = SA.dark; g.beginPath(); g.moveTo(x, cy - H * 0.95); g.quadraticCurveTo(x + 3, cy, x, cy + H * 0.95); g.quadraticCurveTo(x - 3, cy, x, cy - H * 0.95); g.fill();
  if (f > 0.4) { g.globalAlpha = a * 0.3 * min(1, (f - 0.4) * 4); g.fillStyle = SA.fire; g.beginPath(); g.moveTo(x - 3, cy + H); g.lineTo(x - p.r, y + 4); g.lineTo(x + p.r, y + 4); g.lineTo(x + 3, cy + H); g.fill(); }      // 내려다보는 눈빛
  g.globalAlpha = 1;
} });
// 하나의 반지 (각성): 글자 없는 금빛 고리가 돌며 맞을 자리 위로 내려앉는다
X.kind('sauron_ring', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = out(f / 0.8), a = f > 0.85 ? (1 - f) / 0.15 : 1, r = 26 - 10 * q, h = 40 * (1 - q), sp = V.calmN ? 0.3 : sin(time * 7) * 0.9;
  g.globalAlpha = a * 0.3; g.fillStyle = SA.fire; hoop(g, x, y - 6 - h, r + 3, (r + 3) * (0.3 + 0.25 * sp), 4);
  g.globalAlpha = a; g.fillStyle = SA.gold; hoop(g, x, y - 6 - h, r, r * (0.3 + 0.25 * sp), 3.4); g.fillStyle = SA.hot; hoop(g, x, y - 7 - h, r - 0.6, (r - 0.6) * (0.3 + 0.25 * sp), 0.8);
  g.globalAlpha = 1;
} });
X.sound && X.sound('sau_roar', function (tone, noise) { noise(0.45, 0.26, 300, 0.6, 0, 'lowpass'); tone(70, 40, 0.45, 'sawtooth', 0.1); }, 1.6);
function sauron(sid, big) {
  if (!DS.SKILLS[sid]) return;
  reg(sid, big, 'sauron', function (c) { c.dim(1.5).castPose(SA.fire).pose('rise', 0.4, 3).sfx('dark'); },
  function (c) {
    var x = c.cx, y = c.cy;
    c.boom('sau_roar').shake(big ? 0.42 : 0.3).stop(big ? 0.08 : 0.06).light(x, y, 44, SA.hot, 0.8, 0.5).flash(SA.hot, big ? 0.09 : 0.06);
    c.fx('shock', { x: x, y: y, r0: 4, r: big ? 46 : 36, w: 4, c: SA.fire, dust: SA.ember, dur: 0.6 });
    c.fx('stain', { x: x, y: y + 0.3, r: big ? 28 : 22, a: 0.6, c: SA.dark, c2: SA.fire, dur: 2.6 });
    c.burst(x, y, [SA.fire, SA.hot, SA.ember, SA.dark], big ? 22 : 14, { spd: 70, up: 70, grav: 120, life: 0.8, size: 3 });
    c.fx('crack', { x: x, y: y + 0.2, r: big ? 32 : 24, n: 8, c: SA.fire, dur: 2.4 });
  }, function (c, e) {
    var d = e.dur, x = c.cx, y = c.cy;
    c.fx('sauron_eye', { x: x, y: y, w: big ? 34 : 28, h: big ? 40 : 34, r: big ? 34 : 28, dur: d + 0.55 });
    if (big) c.fx('sauron_ring', { x: x, y: y, dur: d + 0.1 });
    c.sfx('fireRoar').light(x, y - 2.5, 30, SA.fire, 0.5, d);
  });
}
sauron('w_sauron', false); sauron('w_sauron_x', true);

// ───────── 마키마 · 빵 / 이건 명령이야: 손가락 총 ─────────
var MK = { red: '#e8243a', dark: '#2a0a10', skin: '#f2d6b0', pale: '#ffe8e8', gold: '#f2c84a' };
// 손가락 총: 검지를 겨눈 큰 손. 쏘면 손끝이 튄다
X.kind('makima_hand', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.08, 0.25), e = out(f * 4), kick = f > p.t ? out((f - p.t) / 0.1) * (1 - u01((f - p.t - 0.1) / 0.3)) : 0;
  frame(g, x + p.s * 6, y - 10, p.a - kick * 0.5 * p.s, function () {
    g.scale(e * 1.4, e * 1.4); g.globalAlpha = a * 0.3; g.fillStyle = MK.red; disc(g, 2, 0, 16, 10); g.fill(); g.globalAlpha = a;
    g.fillStyle = MK.dark; g.beginPath(); g.moveTo(-9, -5); g.lineTo(2, -5); g.lineTo(2, -3); g.lineTo(17, -3); g.lineTo(17, 1); g.lineTo(3, 1); g.lineTo(3, 6); g.lineTo(-9, 7); g.closePath(); g.fill();      // 주먹과 뻗은 검지
    g.fillStyle = MK.skin; g.beginPath(); g.moveTo(-8, -4); g.lineTo(2, -4); g.lineTo(2, -2.2); g.lineTo(16, -2.2); g.lineTo(16, 0.2); g.lineTo(2, 0.2); g.lineTo(2, 5); g.lineTo(-8, 6); g.closePath(); g.fill();
    g.fillStyle = MK.dark; g.fillRect(-2, -6.5, 2, 4); g.fillRect(-7, 1.5, 9, 0.8); g.fillRect(-7, 3.4, 9, 0.8);      // 세운 엄지, 접은 손가락
    if (kick > 0) { g.fillStyle = MK.red; disc(g, 19, -1, 4 * kick, 4 * kick); g.fill(); }
  });
  g.globalAlpha = 1;
} });
// 보이지 않는 압력: 맞은 이를 위에서 짓눌러 땅이 꺼진다
X.kind('makima_press', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), x = t[0], y = t[1] + 4, e = out(f * 3), a = f > 0.6 ? (1 - f) / 0.4 : 1, i;
  g.globalAlpha = a * 0.6; g.fillStyle = MK.dark; disc(g, x, y, 18 + 14 * e, 6 + 4 * e); g.fill();
  for (i = 0; i < 4; i++) { var q = (f * 2.5 + i / 4) % 1; g.globalAlpha = a * (1 - q) * 0.9; g.fillStyle = i % 2 ? MK.red : MK.dark; hoop(g, x, y - 44 * (1 - q), 24 - q * 8, 6 - q * 2, 2.4); }
  g.globalAlpha = a; g.fillStyle = MK.red; for (i = -2; i <= 2; i++) seg(g, x + i * 6, y - 40 * (1 - e) - 30, x + i * 5, y - 6, i % 2 ? 1 : 1.8);      // 위에서 내리꽂히는 압력의 줄      // 위에서 내리누르는 고리
  g.globalAlpha = 1;
} });
function makima(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.3; wait(sid, T);
  reg(sid, big, 'makima', function (c) {
    c.dim(T + 0.9).castPose(MK.red).sfx('dark');
    c.fx('makima_hand', { x: c.ux, y: c.uy, s: c.dx < -0.01 ? -1 : 1, a: c.ang, t: T / (T + 0.6), dur: T + 0.6 });
  }, function (c) {
    var t = tgt(c);
    c.boom('gun').shake(big ? 0.36 : 0.24).stop(big ? 0.08 : 0.05).light(t.x, t.y, 36, MK.red, 0.7, 0.35);
    c.fx('beam', { x0: c.ux, y0: c.uy - 0.6, x1: t.x, y1: t.y - 0.4, w: 1.6, c: MK.red, c2: MK.pale, dur: 0.18 });
    c.fx('makima_press', { x: t.x, y: t.y, tid: t.id, lx: t.x, ly: t.y, dur: big ? 1.0 : 0.8 });
    c.fx('crack', { x: t.x, y: t.y + 0.2, r: big ? 24 : 18, n: 7, c: MK.red, dur: 2 });
    c.spray(t.x, t.y - 0.4, [MK.red, MK.dark, MK.pale], 8, c.ang, 0.7, { spd: 100, up: 14, life: 0.4, size: 2 });
    if (big) { c.fx('beam', { x0: c.ux, y0: c.uy - 0.3, x1: t.x, y1: t.y - 0.2, w: 2.4, c: MK.dark, c2: MK.gold, dur: 0.8 }); c.wash(MK.dark, 0.08, 0.6); }      // 목줄 같은 사슬 빛
  });
}
makima('w_makima', false); makima('w_makima_x', true);

// ───────── 히소카 · 번지 껌 / 속임수 천: 카드와 껌 ─────────
var HI = { pink: '#ff7ac8', deep: '#8a2a6a', card: '#f8f4ec', ink: '#2a2030', red: '#d8342c' };
// 날아가는 카드 (글자 없이 붉은 무늬 하나)
X.kind('hisoka_card', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var tx = p.x1 * 16 + 8, ty = p.y1 * 16 - 2, q = out(f / 0.5), px = x + (tx - x) * q, py = y - 8 + (ty - y + 8) * q - sin(PI * q) * 8, a = f > 0.8 ? (1 - f) / 0.2 : 1;
  frame(g, px, py, (V.calmN ? 0.3 : time * 20) * (1 - q * 0.8), function () { g.globalAlpha = a; g.fillStyle = HI.ink; g.fillRect(-4.6, -6.4, 9.2, 12.8); g.fillStyle = HI.card; g.fillRect(-4, -5.8, 8, 11.6); if (p.blank) return; g.fillStyle = p.i % 2 ? HI.red : HI.ink; g.beginPath(); g.moveTo(0, -2.6); g.lineTo(2, 0); g.lineTo(0, 2.6); g.lineTo(-2, 0); g.fill(); });
  g.globalAlpha = 1;
} });
// 껌: 맞은 이들에게 붙은 분홍 띠가 쓴 이 쪽으로 늘어났다가 한꺼번에 줄어든다
X.kind('hisoka_gum', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = f > 0.8 ? (1 - f) / 0.2 : 1, str = f < 0.45 ? out(f / 0.45) : 1 - out((f - 0.45) / 0.2) * 0.75, i;
  for (i = 0; i < p.to.length; i++) {
    var w = V.vu && V.vu[p.to[i]]; if (!w) continue; var tx = w.x * 16 + 8, ty = w.y * 16 - 2, mx = (x + tx) / 2, my = (y - 8 + ty) / 2 + 8 * (1 - str), sx = x + (tx - x) * (1 - str), sy = y - 8 + (ty - y + 8) * (1 - str);
    g.globalAlpha = a; g.fillStyle = HI.pink; g.beginPath(); g.moveTo(tx, ty - 2.4); g.quadraticCurveTo(mx, my - 1.4, sx, sy - 1); g.lineTo(sx, sy + 1); g.quadraticCurveTo(mx, my + 1.4, tx, ty + 2.4); g.fill();
    g.fillStyle = HI.deep; disc(g, tx, ty, 4, 3); g.fill(); g.fillStyle = HI.pink; disc(g, tx - 0.6, ty - 0.6, 2.6, 1.8); g.fill();
  }
  g.globalAlpha = 1;
} });
function hisoka(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.34; wait(sid, T);
  reg(sid, big, 'hisoka', function (c) {
    c.dim(T + 1.0).castPose(HI.pink).pose('back', 0.15, 3).sfx('swoosh');
    c.each(function (x, y, i) { if (i < (big ? 8 : 5)) c.fx('hisoka_card', { x: c.ux, y: c.uy, x1: x, y1: y, i: i, d: i * 0.025, dur: T + 0.5 }); }, 8);
  }, function (c) {
    var to = []; c.hits(function (x, y, k, u) { if (u) to.push(u.id); }, 8);
    c.fx('hisoka_gum', { x: c.ux, y: c.uy, to: to, dur: big ? 1.0 : 0.85 });
    c.at(0.4, function () { c.boom('whirl').shake(big ? 0.36 : 0.24).stop(0.05).light(c.ux, c.uy, 36, HI.pink, 0.6, 0.35); c.hits(function (x, y) { c.spray(x, y - 0.3, [HI.pink, HI.deep, HI.card], 5, c.ang + PI, 0.8, { spd: 80, up: 20, life: 0.4, size: 2 }); }, 6); });      // 줄어드는 순간 한꺼번에 당긴다
    if (big) c.at(0.4, function () { c.fx('shock', { x: c.ux, y: c.uy, r0: 50, r: 8, w: 4, c: HI.pink, dur: 0.4 }); });
  });
}
hisoka('w_hisoka', false); hisoka('w_hisoka_x', true);

// ───────── 마히토 · 무위전변 / 자폐원돈과: 뒤틀리는 손 ─────────
var MH = { skin: '#b8c8d8', seam: '#3a4a5a', blue: '#6ad8ff', dark: '#1a1e2a', soul: '#a8f0ff' };
// 꼴이 바뀌는 큰 손: 손가락이 늘어나고 꺾이며 줄을 따라 훑고 지나간다. 꿰맨 자국
X.kind('mahito_hand', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var L = p.len * out(u01((f - p.t) / 0.35)), a = f > 0.8 ? (1 - f) / 0.2 : 1, k = V.calmN ? 0 : time * 8, i;
  frame(g, x, y - 8, p.a, function () {
    var hx = max(6, L);
    g.globalAlpha = a * 0.3; g.fillStyle = MH.blue; U.lens(g, 0, hx + 10, 8); g.fill();
    g.globalAlpha = a; g.fillStyle = MH.seam; disc(g, hx, 0, 11, 9); g.fill(); g.fillStyle = MH.skin; disc(g, hx, 0, 9.6, 7.6); g.fill();      // 손바닥
    var F = []; for (i = 0; i < 5; i++) { var an = -0.9 + i * 0.45, ln = (p.big ? 20 : 15) * (0.7 + 0.4 * sin(k + i * 1.3)), bx = hx + cos(an) * 8, by = sin(an) * 8, mx = bx + cos(an + 0.5 * sin(k + i)) * ln * 0.5, my = by + sin(an + 0.5 * sin(k + i)) * ln * 0.5; F.push([bx, by, mx, my, mx + cos(an - 0.4) * ln * 0.5, my + sin(an - 0.4) * ln * 0.5]); }
    [[MH.seam, 1.4], [MH.skin, 0]].forEach(function (Ly) { g.fillStyle = Ly[0]; g.beginPath(); F.forEach(function (q) { seg(g, q[0], q[1], q[2], q[3], 2.8 + Ly[1], 1); seg(g, q[2], q[3], q[4], q[5], 2 + Ly[1], 1); }); g.fill(); });      // 꺾인 손가락 (빛깔마다 path 하나)
    g.fillStyle = MH.seam; for (i = -2; i <= 2; i++) g.fillRect(hx - 6 + i * 2.4, -0.6 + (i % 2), 1, 2.4);      // 꿰맨 자국
  });
  g.globalAlpha = 1;
} });
// 땅에서 솟는 손들 (각성): 줄을 따라 손이 줄지어 솟아 움켜쥔다
X.kind('mahito_grasp', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var n = p.lean ? 3 : 6, i;
  var A = []; for (i = 0; i < n; i++) { var q = u01((f - i * 0.06) / 0.4), px = x + cos(p.a) * (16 + i * p.len / n), py = y + 4 + sin(p.a) * (16 + i * p.len / n), h = 16 * out(q) * (q > 0.8 ? (1 - q) * 5 : 1); if (q > 0) A.push([px, py, px + (i % 2 ? 2 : -2), py - h]); }
  g.fillStyle = MH.seam; g.beginPath(); A.forEach(function (q) { seg(g, q[0], q[1], q[2], q[3], 4, 1); }); g.fill();
  g.fillStyle = MH.skin; g.beginPath(); A.forEach(function (q) { seg(g, q[0], q[1], q[2], q[3], 2.6, 1); [-1, 0, 1].forEach(function (s) { seg(g, q[2], q[3], q[2] + s * 3, q[3] - 4, 1.6, 1); }); }); g.fill();      // 솟는 팔과 벌린 손가락
  g.globalAlpha = 1;
} });
function mahito(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.3; wait(sid, T);
  reg(sid, big, 'mahito', function (c) {
    c.o = [c.ux, c.uy]; c.dim(T + 1.0).castPose(MH.blue).pose('sink', T, 3).sfx('curse');
    c.fx('mahito_hand', { x: c.ux, y: c.uy, a: c.ang, len: c.tiles.length * 16, t: T / (T + 0.8), big: big, dur: T + 0.8 });
    c.light(c.ux, c.uy - 0.6, 24, MH.blue, 0.45, T);
  }, function (c) {
    c.boom('curse').shake(big ? 0.34 : 0.22).stop(big ? 0.07 : 0.05).streak(big ? 8 : 5, c.ang, MH.soul, 0.4, 0.2);
    c.hits(function (x, y, k, u) { c.fx('uf_slit', { x: x, y: y, tid: u && u.id, lx: x, ly: y, jx: 0, jy: -4, a: c.ang + 1.2, len: 30, w: 2.4, core: MH.dark, c: MH.blue, dur: 0.3 }); c.burst(x, y - 0.4, [MH.soul, MH.blue, MH.skin], 4, { spd: 40, up: 50, life: 0.6, size: 2 }); }, 6);
    if (big) { c.fx('mahito_grasp', { x: c.o[0], y: c.o[1], a: c.ang, len: c.tiles.length * 16, dur: 1.0 }); c.wash(MH.dark, 0.08, 0.6); }
  });
}
mahito('w_mahito', false); mahito('w_mahito_x', true);

// 들쭉날쭉한 번개 줄 하나: 씨앗이 같으면 같은 꼴 (Math.random 없이)
function bolt(g, x0, y0, x1, y1, n, amp, sd, w) { g.beginPath(); bolt1(g, x0, y0, x1, y1, n, amp, sd, w); g.fill(); }
function bolt1(g, x0, y0, x1, y1, n, amp, sd, w) { var dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / L, ny = dx / L, px = x0, py = y0, i; for (i = 1; i <= n; i++) { var q = i / n, o = i < n ? (hs(i, sd) - 0.5) * 2 * amp : 0, qx = x0 + dx * q + nx * o, qy = y0 + dy * q + ny * o; seg(g, px, py, qx, qy, w, 1); px = qx; py = qy; } }

// ───────── 오로치마루 · 잠영사수 / 여덟 머리 큰 뱀: 뱀 ─────────
var OR = { skin: '#b8a8d8', dark: '#2a1438', belly: '#e8dcb0', eye: '#ffd23a', tongue: '#e8243a' };
// 소매에서 쏟아져 줄을 따라 기어 나가는 뱀 떼: 몸이 물결치고 머리가 앞선다
X.kind('oro_snakes', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var n = p.lean ? 3 : 5, a = f > 0.75 ? (1 - f) / 0.25 : 1, k = V.calmN ? 0 : time * 14, i, j;
  frame(g, x, y - 4, p.a, function () {
    var S = [];
    for (i = 0; i < n; i++) { var hd = p.len * out(u01((f - i * 0.04) / 0.5)), lane = (i - (n - 1) / 2) * 4.5, tl = max(0, hd - 34), P = []; if (hd < 2) continue; for (j = 0; j <= 6; j++) { var qx = tl + (hd - tl) * j / 6; P.push([qx, lane + sin(k + qx * 0.2 + i) * 3]); } S.push(P); }
    g.globalAlpha = a;
    [[OR.dark, 1.2], [OR.skin, 0]].forEach(function (Ly) { g.fillStyle = Ly[0]; g.beginPath(); S.forEach(function (P) { for (var j = 1; j < 7; j++) seg(g, P[j - 1][0], P[j - 1][1], P[j][0], P[j][1], 1.85 + j * 0.45 + Ly[1], 1); }); g.fill(); });      // 몸 (빛깔마다 path 하나)
    g.fillStyle = OR.dark; g.beginPath(); S.forEach(function (P) { var h = P[6]; g.moveTo(h[0] + 6, h[1]); g.lineTo(h[0], h[1] - 3.6); g.lineTo(h[0] - 2, h[1]); g.lineTo(h[0], h[1] + 3.6); g.closePath(); }); g.fill();      // 세모난 머리
    g.fillStyle = OR.tongue; g.beginPath(); S.forEach(function (P, i) { var h = P[6]; seg(g, h[0] + 6, h[1], h[0] + 9, h[1] + sin(k * 2 + i) * 1.2, 0.8, 1); }); g.fill();
    g.fillStyle = OR.eye; S.forEach(function (P) { g.fillRect(P[6][0] + 1, P[6][1] - 2, 1.4, 1.2); });
  });
  g.globalAlpha = 1;
} });
// 여덟 머리 큰 뱀 (각성): 줄 끝에서 한 몸에 여덟 목이 부채꼴로 솟는다
X.kind('oro_hydra', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(f / 0.35), a = f > 0.7 ? (1 - f) / 0.3 : 1, k = V.calmN ? 0 : time * 5, n = p.lean ? 5 : 8, i;
  g.globalAlpha = a * 0.5; g.fillStyle = OR.dark; disc(g, x, y + 4, 20 * e, 6 * e); g.fill();
  g.globalAlpha = a;
  var N = [];
  for (i = 0; i < n; i++) { var an = -PI / 2 + (i - (n - 1) / 2) * 0.3, L = (28 + (i % 2) * 6) * e; N.push([x + cos(an) * L * 0.5 + sin(k + i) * 3, y - 2 + sin(an) * L * 0.5, x + cos(an) * L, y - 2 + sin(an) * L]); }
  [[OR.dark, 2.1], [OR.skin, 0]].forEach(function (Ly) { g.fillStyle = Ly[0]; g.beginPath(); N.forEach(function (q) { seg(g, x, y, q[0], q[1], 4.4 + Ly[1], 1); seg(g, q[0], q[1], q[2], q[3], 3.6 + Ly[1] - 0.2, 1); }); g.fill(); });      // 여덟 목 (빛깔마다 path 하나)
  g.fillStyle = OR.dark; g.beginPath(); N.forEach(function (q) { disc(g, q[2], q[3] - 1, 4.4, 3.2, 1); }); g.fill();
  g.fillStyle = OR.eye; N.forEach(function (q) { g.fillRect(q[2] - 2, q[3] - 2.4, 1.4, 1.2); g.fillRect(q[2] + 0.8, q[3] - 2.4, 1.4, 1.2); });
  g.fillStyle = OR.dark; disc(g, x, y, 12 * e, 7 * e); g.fill(); g.fillStyle = OR.belly; disc(g, x, y + 1, 8 * e, 4 * e); g.fill();
  g.globalAlpha = 1;
} });
function oro(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.3; wait(sid, T);
  reg(sid, big, 'orochimaru', function (c) {
    c.o = [c.ux, c.uy]; c.dim(T + 1.0).castPose(OR.skin).pose('back', T, 3).sfx('curse');
    c.fx('oro_snakes', { x: c.ux, y: c.uy, a: c.ang, len: c.tiles.length * 16 + 8, lean: c.lite, dur: T + 0.7 });
  }, function (c) {
    c.boom('swoosh').shake(big ? 0.34 : 0.24).stop(big ? 0.07 : 0.05);
    c.hits(function (x, y, k, u) { [-1, 1].forEach(function (s) { c.fx('uf_slit', { x: x + s * 0.12, y: y, tid: u && u.id, lx: x, ly: y, jx: 0, jy: -4, a: PI / 2 + s * 0.35, len: 16, w: 2.2, core: OR.dark, c: OR.belly, dur: 0.28 }); }); c.burst(x, y - 0.3, [OR.skin, OR.dark, OR.tongue], 4, { spd: 40, up: 40, life: 0.5, size: 2 }); }, 6);      // 두 송곳니 자국
    if (big) { var L = c.tiles.length; c.fx('oro_hydra', { x: c.o[0] + cos(c.ang) * L, y: c.o[1] + sin(c.ang) * L, lean: c.lite, dur: 0.8 }); c.boom('sau_roar'); }
  });
}
oro('w_orochimaru', false); oro('w_orochimaru_x', true);

// ───────── 볼드모트 · 초록 섬광 / 일곱 조각: 초록 번개 ─────────
var BE = { g: '#3aff6a', core: '#e8ffe8', dark: '#0a2a12', mid: '#1ab84a' };
// 지팡이 끝에서 적까지 꺾여 내닫는 굵은 초록 번개 한 줄
X.kind('beida_bolt', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), a = f > 0.5 ? (1 - f) / 0.5 : 1, sd = V.calmN ? 3 : Math.floor(time * 24), x0 = p.sx * 16 + 8, y0 = p.sy * 16 - 8;
  g.globalAlpha = a * 0.35; g.fillStyle = BE.g; bolt(g, x0, y0, t[0], t[1] - 6, 6, 9, sd, p.w * 3);
  g.globalAlpha = a; g.fillStyle = BE.g; bolt(g, x0, y0, t[0], t[1] - 6, 6, 9, sd, p.w); g.fillStyle = BE.core; bolt(g, x0, y0, t[0], t[1] - 6, 6, 9, sd, p.w * 0.4);
  g.globalAlpha = 1;
} });
// 일곱 조각 (각성): 쓴 이 둘레를 돌던 초록 조각 일곱이 하나씩 적에게 꽂힌다
X.kind('beida_shards', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = U.follow(V, p), i, k = V.calmN ? 0 : time * 4;
  for (i = 0; i < 7; i++) { var an = i / 7 * PI * 2 + k, q = u01((f - 0.3 - i * 0.05) / 0.2), ox = x + cos(an) * 18, oy = y - 12 + sin(an) * 7, px = ox + (t[0] - ox) * q, py = oy + (t[1] - 6 - oy) * q, a = q >= 1 ? max(0, 1 - (f - 0.65 - i * 0.05) * 6) : 1; if (a <= 0) continue;
    frame(g, px, py, an + q * 2, function () { g.globalAlpha = a; g.fillStyle = BE.dark; g.beginPath(); g.moveTo(0, -5); g.lineTo(3, 0); g.lineTo(0, 5); g.lineTo(-3, 0); g.fill(); g.fillStyle = BE.g; g.beginPath(); g.moveTo(0, -3.6); g.lineTo(1.8, 0); g.lineTo(0, 3.6); g.lineTo(-1.8, 0); g.fill(); }); }
  g.globalAlpha = 1;
} });
function beida(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.3; wait(sid, T);
  reg(sid, big, 'beida', function (c) {
    var t = tgt(c); c.dim(T + (big ? 1.3 : 0.9)).castPose(BE.g).pose('rise', T, 2).sfx('dark');
    c.light(c.ux, c.uy - 0.6, 22, BE.g, 0.5, T);
    if (big) c.fx('beida_shards', { x: c.ux, y: c.uy, tid: t.id, lx: t.x, ly: t.y, dur: T + 1.1 });
  }, function (c) {
    var t = tgt(c);
    c.boom('zap').shake(big ? 0.4 : 0.28).stop(big ? 0.08 : 0.06).flash(BE.g, big ? 0.08 : 0.06).light(t.x, t.y, 40, BE.g, 0.8, 0.4);
    c.fx('beida_bolt', { sx: c.ux, sy: c.uy, tid: t.id, lx: t.x, ly: t.y, w: big ? 4 : 3, dur: 0.4 });
    c.fx('shock', { x: t.x, y: t.y, r0: 4, r: big ? 30 : 22, w: 3, c: BE.g, dust: BE.dark, dur: 0.45 });
    c.burst(t.x, t.y - 0.3, [BE.g, BE.core, BE.mid], big ? 12 : 8, { spd: 80, up: 40, life: 0.5, size: 2 });
    c.fx('crack', { x: t.x, y: t.y + 0.2, r: 20, n: 6, c: BE.mid, dur: 2 });
  });
}
beida('w_beida', false); beida('w_beida_x', true);

// ───────── 야가미 라이토 · 데스노트 / 계획대로: 공책 ─────────
var LI = { ink: '#14141c', page: '#f4f0e6', line: '#8a8478', red: '#d8342c', pen: '#c8c0b0' };
// 펼친 검은 공책: 줄 그은 쪽에 알아볼 수 없는 물결 줄이 차오른다 (글자는 그리지 않는다)
X.kind('light_note', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.12, 0.2), e = out(f / 0.15), w = u01(f / p.t), i;
  frame(g, x + p.s * 14, y - 22, -0.12 * p.s, function () {
    g.scale(e, e); g.globalAlpha = a;
    g.fillStyle = LI.ink; g.fillRect(-15, -10, 30, 20);
    g.fillStyle = LI.page; g.fillRect(-13.5, -8.5, 12.6, 17); g.fillRect(0.9, -8.5, 12.6, 17);
    g.fillStyle = LI.line; for (i = 0; i < 5; i++) { g.fillRect(-12.5, -6 + i * 3.2, 10.6, 0.4); }
    g.fillStyle = LI.ink; for (i = 0; i < 5; i++) { var q = u01(w * 5 - i); if (q <= 0) break; g.beginPath(); for (var j = 0; j <= 8; j++) { var xx = 2 + j * 1.3 * q; g[j ? 'lineTo' : 'moveTo'](xx, -6.6 + i * 3.2 + sin(j * 2.3 + i) * 0.7); } for (j = 8; j >= 0; j--) g.lineTo(2 + j * 1.3 * q, -6 + i * 3.2 + sin(j * 2.3 + i) * 0.7); g.fill(); }      // 낙서 같은 물결 줄 (읽히지 않는다)
    var px = 2 + 10.4 * u01(w * 5 - min(4, Math.floor(w * 5))), py = -7 + min(4, Math.floor(w * 5)) * 3.2; g.fillStyle = LI.pen; seg(g, px, py, px + 6, py - 9, 1.4); g.fillStyle = LI.ink; seg(g, px, py, px + 1.5, py - 2.2, 1.4);      // 펜
  });
  g.globalAlpha = 1;
} });
// 심장 박동 줄: 적 머리 위에서 두 번 뛰다가 곧게 눕는다
X.kind('light_ecg', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), x = t[0] - 18, y = t[1] - 30, a = f > 0.75 ? (1 - f) / 0.25 : 1, sh = u01(f / 0.6) * 36, flat = f > 0.45, i, px = x, py = y;
  g.globalAlpha = a * 0.55; g.fillStyle = LI.ink; g.fillRect(x - 2, y - 9, 40, 16);
  g.globalAlpha = a; g.fillStyle = flat ? LI.page : LI.red;
  for (i = 1; i <= 18; i++) { var xx = i * 2; if (xx > sh) break; var k = i % 9, yy = flat && i > 9 ? 0 : (k === 4 ? -7 : k === 5 ? 5 : k === 3 ? -2 : 0); seg(g, px, py, x + xx, y + yy, 1.2); px = x + xx; py = y + yy; }
  g.globalAlpha = 1;
} });
function light(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.36; wait(sid, T);
  reg(sid, big, 'light', function (c) {
    var t = tgt(c); c.dim(T + 1.2).castPose(LI.red).pose('sink', 0.2, 2).sfx('curse');
    c.fx('light_note', { x: c.ux, y: c.uy, s: c.dx < -0.01 ? -1 : 1, t: T / (T + 0.9), dur: T + 0.9 });
    c.fx('light_ecg', { tid: t.id, lx: t.x, ly: t.y, dur: T + 1.2 });
  }, function (c) {
    var t = tgt(c);
    c.boom('curse').shake(big ? 0.32 : 0.22).stop(big ? 0.1 : 0.07).light(t.x, t.y, 30, LI.red, 0.6, 0.4).flash(LI.ink, 0.06);
    c.fx('stain', { x: t.x, y: t.y + 0.3, r: big ? 20 : 15, a: 0.55, c: LI.ink, c2: LI.red, dur: 1.6 });
    c.burst(t.x, t.y - 0.5, [LI.ink, LI.red, LI.page], 8, { spd: 30, up: 30, life: 0.6, size: 2 });
    if (big) for (var i = 0; i < (c.lite ? 3 : 6); i++) c.fx('hisoka_card', { x: c.ux, y: c.uy, x1: c.ux + (i - 2.5) * 0.9, y1: c.uy - 1 - hs(i, 3) * 0.6, blank: 1, dur: 0.6 });      // 찢긴 빈 쪽들이 쓴 이 위로 흩날린다 (카드 틀을 무늬 없이 빌린다)
  });
}
light('w_light', false); light('w_light_x', true);

// ───────── 팰퍼틴 · 포스 번개 / 끝없는 번개: 푸른 번개 ─────────
var PA = { b: '#8ac8ff', core: '#f0f8ff', deep: '#1a2a6a', robe: '#14141f' };
// 두 손끝에서 갈래 친 가는 푸른 번개가 끊이지 않고 적을 지진다
X.kind('palp_storm', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = U.follow(V, p), a = f > 0.88 ? (1 - f) / 0.12 : min(1, f * 8), sd = V.calmN ? 5 : Math.floor(time * 20), h, j, tx = t[0], ty = t[1] - 6;
  for (h = -1; h <= 1; h += 2) { var hx = x + h * 6, hy = y - 10;
    g.globalAlpha = a * 0.3; g.fillStyle = PA.b; bolt(g, hx, hy, tx, ty, 7, 8, sd + h * 7, 3.2);
    g.globalAlpha = a; g.fillStyle = PA.b; bolt(g, hx, hy, tx, ty, 7, 8, sd + h * 7, 1.3); g.fillStyle = PA.core; bolt(g, hx, hy, tx, ty, 7, 8, sd + h * 7, 0.5);
    g.fillStyle = PA.b; g.beginPath(); for (j = 0; j < (p.big ? 3 : 2); j++) { var q = 0.35 + j * 0.2, bx = hx + (tx - hx) * q, by = hy + (ty - hy) * q; bolt1(g, bx, by, bx + (hs(j, sd + h) - 0.5) * 30, by + 10 + hs(j + 3, sd) * 10, 3, 3, sd + j, 0.8); } g.fill(); }      // 곁가지
  g.fillStyle = PA.b; g.globalAlpha = a * 0.8; g.beginPath(); if (p.to) for (j = 0; j < p.to.length; j++) { var w = V.vu && V.vu[p.to[j]]; if (w) bolt1(g, tx, ty, w.x * 16 + 8, w.y * 16 - 2, 4, 5, sd + j * 3, 0.9); } g.fill();      // 각성: 둘레로 번진다
  g.globalAlpha = a; g.fillStyle = PA.core; g.beginPath(); for (j = 0; j < 3; j++) bolt1(g, tx - 6, ty - 4 + j * 4, tx + 6, ty - 2 + j * 4, 3, 3, sd + j * 11, 0.7); g.fill();      // 몸을 기는 번개
  g.globalAlpha = 1;
} });
function palp(sid, big) {
  if (!DS.SKILLS[sid]) return; var B = DS.SKILLS[sid].beats;
  reg(sid, big, 'palpatine', function (c) { c.dim(B[2] + 0.7).castPose(PA.b).pose('rise', B[0], 2).sfx('zap'); }, function (c, i) {
    var t = tgt(c);
    if (i === 0) { var to = []; if (big) c.near(t.x, t.y, 2, function (x, y, k, u) { if (u && u.id !== t.id) to.push(u.id); }, 4); c.fx('palp_storm', { x: c.ux, y: c.uy, tid: t.id, lx: t.x, ly: t.y, big: big, to: to, dur: B[2] - B[0] + 0.3 }); c.light(c.ux, c.uy - 0.6, 26, PA.b, 0.5, B[2] - B[0] + 0.3); }
    var last = i === B.length - 1;
    c.boom('zap').shake(last ? (big ? 0.36 : 0.26) : 0.14).stop(last ? 0.06 : 0.02).light(t.x, t.y, last ? 40 : 26, PA.b, last ? 0.8 : 0.5, 0.25);
    c.burst(t.x, t.y - 0.4, [PA.b, PA.core, PA.deep], last ? 10 : 5, { spd: 70, up: 30, life: 0.4, size: 2 });
    if (last) { c.flash(PA.b, 0.06); c.fx('crack', { x: t.x, y: t.y + 0.2, r: big ? 24 : 18, n: 7, c: PA.b, dur: 2 }); }
  });
}
palp('w_palpatine', false); palp('w_palpatine_x', true);

// ───────── 헬라 · 검은 칼 비 / 맏딸의 귀환: 검은 칼 ─────────
var HE = { blk: '#0e0e14', edge: '#7ac8a0', dark: '#2a3a34', glow: '#3a8a64' };
// 줄 위로 비처럼 쏟아져 땅에 비스듬히 박히는 검은 칼들
X.kind('hela_blades', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var n = p.lean ? 4 : p.n, i;
  for (i = 0; i < n; i++) {
    var d = (i + 1) / n * p.len, q = u01((f - i * 0.012) / 0.08), tx = x + cos(p.a) * d + (hs(i, 2) - 0.5) * 8, ty = y + 2 + sin(p.a) * d + (hs(i, 4) - 0.5) * 6, tl = (hs(i, 7) - 0.5) * 0.7, px = tx - cos(-PI / 2 + tl) * 40 * (1 - q), py = ty - 40 * (1 - q), a = f > 0.8 ? (1 - f) / 0.2 : 1, an = -PI / 2 + tl;      // 하늘에서 곧장 꽂힌다 (피해와 같은 때) if (q <= 0) continue;
    frame(g, px, py, an, function () { g.globalAlpha = a; g.fillStyle = HE.edge; g.beginPath(); g.moveTo(1, -2.4); g.lineTo(1, 2.4); g.lineTo(-14, 0); g.fill(); g.fillStyle = HE.blk; g.beginPath(); g.moveTo(0.4, -1.8); g.lineTo(0.4, 1.8); g.lineTo(-12.6, 0); g.fill(); g.fillRect(0.4, -3.4, 1.8, 6.8); g.fillRect(2.2, -0.9, 5, 1.8); });      // 날 · 코등이 · 손잡이
  }
  g.globalAlpha = 1;
} });
// 뿔 투구 (각성): 쓴 이 뒤로 가지 친 큰 뿔이 솟았다가 사라진다 (쏜 뒤 서 있는 1.5초)
X.kind('hela_crown', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(f / 0.25), a = f > 0.75 ? (1 - f) / 0.25 : 1, s, cy = y - 22;
  g.globalAlpha = a * 0.8; g.fillStyle = HE.blk;
  for (s = -1; s <= 1; s += 2) { g.beginPath(); g.moveTo(x + s * 4, cy + 4); g.quadraticCurveTo(x + s * 12 * e, cy - 6 * e, x + s * 8 * e, cy - 30 * e); g.lineTo(x + s * 13 * e, cy - 16 * e); g.lineTo(x + s * 20 * e, cy - 34 * e); g.lineTo(x + s * 18 * e, cy - 12 * e); g.lineTo(x + s * 26 * e, cy - 22 * e); g.quadraticCurveTo(x + s * 18 * e, cy + 2, x + s * 6, cy + 8); g.fill(); }
  g.globalAlpha = a * 0.9; g.fillStyle = HE.edge; for (s = -1; s <= 1; s += 2) seg(g, x + s * 5, cy + 4, x + s * 8 * e, cy - 28 * e, 0.8);
  g.globalAlpha = 1;
} });
function hela(sid, big) {
  if (!DS.SKILLS[sid]) return;
  reg(sid, big, 'hela', function (c) { c.dim(1.6).castPose(HE.edge).pose('rise', 0.15, 2).sfx('swoosh'); }, function (c) {
    var L = c.tiles.length;
    c.boom('yoruCut').shake(big ? 0.36 : 0.26).stop(big ? 0.07 : 0.05).light(c.ux, c.uy, 30, HE.glow, 0.5, 0.4);
    c.fx('hela_blades', { x: c.ux, y: c.uy, a: c.ang, len: L * 16, n: big ? 10 : 7, lean: c.lite, dur: 1.0 });
    c.at(0.08, function () { c.hits(function (x, y, k, u) { c.burst(x, y + 0.2, [HE.blk, HE.dark, HE.edge], 4, { spd: 40, up: 30, life: 0.4, size: 2 }); }, 7); c.shake(0.16); });
    c.fx('crack', { x: c.ux + cos(c.ang) * L * 0.5, y: c.uy + sin(c.ang) * L * 0.5 + 0.2, r: 24, n: 6, c: HE.dark, dur: 1.6 });
    if (big) { c.fx('hela_crown', { x: c.ux, y: c.uy, dur: 1.6 }); c.wash(HE.blk, 0.08, 0.6); }
  });
}
hela('w_hela', false); hela('w_hela_x', true);
})();
