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
function seg(g, x0, y0, x1, y1, w) { var dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / L * w / 2, ny = dx / L * w / 2; g.beginPath(); g.moveTo(x0 + nx, y0 + ny); g.lineTo(x1 + nx, y1 + ny); g.lineTo(x1 - nx, y1 - ny); g.lineTo(x0 - nx, y0 - ny); g.fill(); }      // 굵은 곧은 줄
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
  frame(g, px, py, (V.calmN ? 0.3 : time * 20) * (1 - q * 0.8), function () { g.globalAlpha = a; g.fillStyle = HI.ink; g.fillRect(-4.6, -6.4, 9.2, 12.8); g.fillStyle = HI.card; g.fillRect(-4, -5.8, 8, 11.6); g.fillStyle = p.i % 2 ? HI.red : HI.ink; g.beginPath(); g.moveTo(0, -2.6); g.lineTo(2, 0); g.lineTo(0, 2.6); g.lineTo(-2, 0); g.fill(); });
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
    for (i = 0; i < 5; i++) { var an = -0.9 + i * 0.45, ln = (p.big ? 20 : 15) * (0.7 + 0.4 * sin(k + i * 1.3)), bx = hx + cos(an) * 8, by = sin(an) * 8, mx = bx + cos(an + 0.5 * sin(k + i)) * ln * 0.5, my = by + sin(an + 0.5 * sin(k + i)) * ln * 0.5;
      g.fillStyle = MH.seam; seg(g, bx, by, mx, my, 4.2); seg(g, mx, my, mx + cos(an - 0.4) * ln * 0.5, my + sin(an - 0.4) * ln * 0.5, 3.4); g.fillStyle = MH.skin; seg(g, bx, by, mx, my, 2.8); seg(g, mx, my, mx + cos(an - 0.4) * ln * 0.5, my + sin(an - 0.4) * ln * 0.5, 2); }
    g.fillStyle = MH.seam; for (i = -2; i <= 2; i++) g.fillRect(hx - 6 + i * 2.4, -0.6 + (i % 2), 1, 2.4);      // 꿰맨 자국
  });
  g.globalAlpha = 1;
} });
// 땅에서 솟는 손들 (각성): 줄을 따라 손이 줄지어 솟아 움켜쥔다
X.kind('mahito_grasp', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var n = p.lean ? 3 : 6, i;
  for (i = 0; i < n; i++) { var q = u01((f - i * 0.06) / 0.4), px = x + cos(p.a) * (16 + i * p.len / n), py = y + 4 + sin(p.a) * (16 + i * p.len / n), h = 16 * out(q) * (q > 0.8 ? (1 - q) * 5 : 1); if (q <= 0) continue;
    g.globalAlpha = 1; g.fillStyle = MH.seam; seg(g, px, py, px + (i % 2 ? 2 : -2), py - h, 4); g.fillStyle = MH.skin; seg(g, px, py, px + (i % 2 ? 2 : -2), py - h, 2.6);
    [-1, 0, 1].forEach(function (s) { g.fillStyle = MH.skin; seg(g, px + (i % 2 ? 2 : -2), py - h, px + (i % 2 ? 2 : -2) + s * 3, py - h - 4, 1.6); }); }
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
})();
