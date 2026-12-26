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
function poly(g, P) { g.beginPath(); g.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) g.lineTo(P[i], P[i + 1]); g.closePath(); g.fill(); }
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
var MK = { red: '#e8243a', dark: '#2a0a10', skin: '#f2d6b0', shade: '#c89a7a', suit: '#1a1a24', cuff: '#f4f0e8', gold: '#f2c84a', dirt: '#5a4632' };
// 둥근 끝의 굵은 줄들: 밑칠(굵게, 어둡게) 뒤에 살빛을 얹는다. 빛깔마다 path 하나
function limb(g, P, w, c0, c1) { g.lineCap = 'round'; g.lineJoin = 'round'; [[c0, w + 2.6], [c1, w]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); P.forEach(function (q) { g.moveTo(q[0], q[1]); for (var i = 2; i < q.length; i += 2) g.lineTo(q[i], q[i + 1]); }); g.stroke(); }); g.lineCap = 'butt'; g.lineJoin = 'miter'; }
// 손가락 총의 옆모습: 소매, 주먹, 접힌 세 손가락, 세운 엄지, 앞으로 뻗은 집게손가락. 쏘면 손이 튀어 오른다
X.kind('makima_hand', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.08, 0.22), e = out(f * 4), kick = f > p.tq ? out((f - p.tq) / 0.08) * (1 - u01((f - p.tq - 0.1) / 0.35)) : 0, S = (p.big ? 1.9 : 1.6) * e;
  frame(g, x + cos(p.a) * 26 * S, y - 12 + sin(p.a) * 26 * S, p.a - kick * 0.35 * p.s, function () {
    g.scale(S, S * p.s); g.globalAlpha = a;
    g.fillStyle = MK.dark; poly(g, [-44, -8, -15, -9, -15, 9, -44, 8]); g.fillStyle = MK.suit; poly(g, [-43, -6.6, -16, -7.6, -16, 7.6, -43, 6.6]); g.fillStyle = MK.cuff; poly(g, [-19, -8, -14, -8.4, -14, 8.4, -19, 8]);      // 소매와 흰 소맷부리
    limb(g, [[-6, 0, 2, 0], [2, -6, 30, -5], [-4, -6, -1, -12, 3, -15], [4, -1.5, 6, 1], [4, 3.5, 6, 6], [3, 8, 4.5, 10]], 5.4, MK.dark, MK.skin);      // 주먹 · 집게 · 엄지 · 접힌 세 손가락
    g.fillStyle = MK.skin; disc(g, -4, 1, 9, 9); g.fill(); g.fillStyle = MK.shade; disc(g, -3, 5, 6, 3); g.fill();
    if (kick > 0) { g.globalAlpha = a * (1 - kick * 0.5); g.fillStyle = MK.red; disc(g, 34, -5, 7 * kick, 7 * kick); g.fill(); g.fillStyle = W; disc(g, 34, -5, 3 * kick, 3 * kick); g.fill(); }
  });
  g.globalAlpha = 1;
} });
// 보이지 않는 발: 희미한 발바닥 그림자가 내려와 밟으면 땅이 사발처럼 꺼진다
X.kind('makima_press', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), x = t[0], y = t[1] + 4, R = p.big ? 46 : 38, d = out(u01(f / 0.16)), e = out(u01((f - 0.12) / 0.2)), a = f > 0.65 ? (1 - f) / 0.35 : 1, i;
  if (f < 0.3) { g.globalAlpha = (1 - f / 0.3) * 0.35; g.fillStyle = MK.cuff; var fy = y - 70 * (1 - d) - 10; disc(g, x - 4, fy, R * 0.55, R * 0.24); g.fill(); disc(g, x + R * 0.5, fy - 2, R * 0.38, R * 0.2); g.fill(); }      // 발바닥 (뒤꿈치와 앞발)
  g.globalAlpha = a * 0.55; g.fillStyle = MK.dirt; disc(g, x, y, R * e * 1.15, R * e * 0.46); g.fill();      // 밀려난 흙 둔덕
  g.globalAlpha = a * 0.9; g.fillStyle = MK.dark; disc(g, x, y + 1, R * e, R * e * 0.38); g.fill();      // 사발
  g.globalAlpha = a; g.fillStyle = '#000000'; disc(g, x, y + 3, R * e * 0.62, R * e * 0.22); g.fill();
  g.fillStyle = MK.red; g.beginPath(); for (i = 0; i < 8; i++) { var an = i / 8 * PI * 2 + 0.3; seg(g, x + cos(an) * R * e * 0.9, y + 1 + sin(an) * R * e * 0.34, x + cos(an) * R * e * 1.35, y + 1 + sin(an) * R * e * 0.52, 1.6, 1); } g.fill();      // 사발 둘레의 금
  g.globalAlpha = 1;
} });
function makima(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.3; wait(sid, T);
  reg(sid, big, 'makima', function (c) {
    c.dim(T + 1.1).castPose(MK.red).sfx('dark');
    c.fx('makima_hand', { x: c.ux, y: c.uy, s: c.dx < -0.01 ? -1 : 1, a: c.dx < -0.01 ? c.ang + PI : c.ang, big: big, tq: T / (T + 0.7), dur: T + 0.7 });
  }, function (c) {
    var t = tgt(c);
    c.boom('gun').shake(big ? 0.44 : 0.32).stop(big ? 0.09 : 0.06).light(t.x, t.y, 44, MK.red, 0.7, 0.35);
    c.fx('beam', { x0: c.ux, y0: c.uy - 0.8, x1: t.x, y1: t.y - 0.4, w: 2.2, c: MK.red, c2: W, dur: 0.16 });
    c.at(0.06, function () { c.fx('makima_press', { x: t.x, y: t.y, tid: t.id, lx: t.x, ly: t.y, big: big, dur: big ? 1.1 : 0.95 }); });
    c.at(0.12, function () { c.sfx('quakeHit').shake(big ? 0.4 : 0.3); c.burst(t.x, t.y + 0.2, [MK.dirt, MK.dark, MK.red], big ? 16 : 10, { spd: 70, up: 60, grav: 160, life: 0.6, size: 3 }); });
    if (big) { c.fx('beam', { x0: c.ux, y0: c.uy - 0.3, x1: t.x, y1: t.y - 0.2, w: 2.6, c: MK.dark, c2: MK.gold, dur: 0.8 }); c.wash(MK.dark, 0.1, 0.7); }      // 목줄 같은 사슬 빛
  });
}
makima('w_makima', false); makima('w_makima_x', true);

// ───────── 히소카 · 번지 껌 / 속임수 천: 카드와 껌 ─────────
var HI = { pink: '#ff7ac8', deep: '#8a2a6a', card: '#f8f4ec', ink: '#2a2030', red: '#d8342c', hot: '#ffd0ec' };
// 날아가는 카드 (글자 없이 붉은 무늬 하나). 라이토의 빈 쪽도 이 틀을 빌린다 (blank)
X.kind('hisoka_card', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var tx = p.x1 * 16 + 8, ty = p.y1 * 16 - 2, q = out(f / 0.5), px = x + (tx - x) * q, py = y - 8 + (ty - y + 8) * q - sin(PI * q) * 8, a = f > 0.8 ? (1 - f) / 0.2 : 1;
  frame(g, px, py, (V.calmN ? 0.3 : time * 20) * (1 - q * 0.8), function () { g.globalAlpha = a; g.fillStyle = HI.ink; g.fillRect(-4.6, -6.4, 9.2, 12.8); g.fillStyle = HI.card; g.fillRect(-4, -5.8, 8, 11.6); if (p.blank) return; g.fillStyle = p.i % 2 ? HI.red : HI.ink; g.beginPath(); g.moveTo(0, -2.6); g.lineTo(2, 0); g.lineTo(0, 2.6); g.lineTo(-2, 0); g.fill(); });
  g.globalAlpha = 1;
} });
// 큰 카드 다섯 장: 손 위에서 부채로 펼쳐졌다가 한 장씩 적에게 날아간다
X.kind('hisoka_fan', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, sp = out(u01(el / 0.18)), a = f > 0.85 ? (1 - f) / 0.15 : 1, i, n = p.to.length;
  for (i = 0; i < 5; i++) {
    var an = (i - 2) * 0.34 * sp, w = p.to[i % max(1, n)], fx = x + sin(an) * 18, fy = y - 22 - cos(an) * 18, q = out(u01((el - p.tq + 0.12 - i * 0.03) / 0.16)), tx = w ? w[0] * 16 + 8 : fx, ty = w ? w[1] * 16 - 6 : fy, px = fx + (tx - fx) * q, py = fy + (ty - fy) * q - sin(PI * q) * 14;
    frame(g, px, py, an + q * (V.calmN ? 0 : 6), function () { g.globalAlpha = a * (q >= 1 ? 1 - u01((el - p.tq - 0.2) / 0.2) : 1); g.fillStyle = HI.ink; g.fillRect(-8.6, -12.6, 17.2, 25.2); g.fillStyle = HI.card; g.fillRect(-7.6, -11.6, 15.2, 23.2); g.fillStyle = i % 2 ? HI.ink : HI.red; g.beginPath(); g.moveTo(0, -6); g.lineTo(4.4, 0); g.lineTo(0, 6); g.lineTo(-4.4, 0); g.fill(); g.fillStyle = HI.pink; g.fillRect(-7.6, -11.6, 15.2, 1.6); g.fillRect(-7.6, 10, 15.2, 1.6); });
  }
  g.globalAlpha = 1;
} });
// 껌: 맞은 이들에게 붙은 굵은 분홍 띠가 가운데로 한꺼번에 오므라들어 한 덩어리로 부딪친다
X.kind('hisoka_gum', { L: 1, draw: function (g, p, f, time, V) {
  var a = f > 0.6 ? max(0, 1 - (f - 0.6) / 0.15) : 1, pull = out(u01((f - 0.3) / 0.2)), cx = p.cx * 16 + 8, cy = p.cy * 16 - 2, P = [], i;
  for (i = 0; i < p.to.length; i++) { var w = V.vu && V.vu[p.to[i]]; if (w) P.push([w.x * 16 + 8, w.y * 16 - 4]); }
  g.globalAlpha = a; g.lineCap = 'round';
  [[HI.deep, 9], [HI.pink, 6], [HI.hot, 2]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1] * (1 - pull * 0.4); g.beginPath(); P.forEach(function (q) { var mx = q[0] + (cx - q[0]) * pull * 0.75, my = q[1] + (cy - q[1]) * pull * 0.75; g.moveTo(mx, my); g.quadraticCurveTo((mx + cx) / 2, (my + cy) / 2 + 10 * (1 - pull), cx, cy); }); g.stroke(); });
  g.lineCap = 'butt';
  var b = (p.big ? 15 : 12) * (0.4 + pull * 0.6) * (f > 0.5 ? 1.4 - 1.4 * out(u01((f - 0.5) / 0.22)) : 1); if (b < 0.5) { g.globalAlpha = 1; return; }      // 부딪치면 터지듯 줄어든다
  g.fillStyle = HI.deep; disc(g, cx, cy, b + 2, (b + 2) * 0.8); g.fill(); g.fillStyle = HI.pink; disc(g, cx, cy, b, b * 0.8); g.fill(); g.fillStyle = HI.hot; disc(g, cx - b * 0.3, cy - b * 0.3, b * 0.3, b * 0.2); g.fill();      // 한 덩어리
  g.globalAlpha = 1;
} });
function hisoka(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.34; wait(sid, T);
  reg(sid, big, 'hisoka', function (c) {
    var to = []; c.each(function (x, y) { to.push([x, y]); }, 8);      // 맞을 칸 (건 순간에는 맞을 이를 아직 모른다)
    c.dim(T + 1.2).castPose(HI.pink).pose('back', 0.15, 3).sfx('swoosh');
    c.fx('hisoka_fan', { x: c.ux, y: c.uy, to: to, tq: T, dur: T + 0.45 });
  }, function (c) {
    var to = [], sx = 0, sy = 0; c.hits(function (x, y, k, u) { if (u) { to.push(u.id); sx += x; sy += y; } }, 8); var n = max(1, to.length);
    c.fx('hisoka_gum', { to: to, cx: sx / n, cy: sy / n, big: big, dur: big ? 1.1 : 0.95 });
    c.at(0.45, function () { c.boom('whirl').shake(big ? 0.42 : 0.3).stop(0.06).light(sx / n, sy / n, 44, HI.pink, 0.7, 0.4); c.fx('shock', { x: sx / n, y: sy / n, r0: 6, r: big ? 48 : 38, w: 4, c: HI.pink, dust: HI.deep, dur: 0.45 }); c.burst(sx / n, sy / n - 0.4, [HI.pink, HI.deep, HI.card], big ? 16 : 10, { spd: 80, up: 50, life: 0.5, size: 3 }); });      // 한데 모여 부딪친다
    if (big) c.at(0.2, function () { c.fx('shock', { x: sx / n, y: sy / n, r0: 60, r: 10, w: 4, c: HI.pink, dur: 0.3 }); });
  });
}
hisoka('w_hisoka', false); hisoka('w_hisoka_x', true);

// ───────── 마히토 · 무위전변 / 자폐원돈과: 꿰맨 큰 손 ─────────
var MH = { skin: '#b8c8d8', seam: '#2a3646', blue: '#6ad8ff', dark: '#1a1e2a', soul: '#a8f0ff', shade: '#8a9cb0' };
// 꿰맨 자국이 있는 큰 손 하나: 위에서 내려와 펼친 손가락으로 적을 덮어 쥐고, 비틀면 꼴이 일그러진다
X.kind('mahito_grip', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), dn = out(u01(f / p.tf)), cl = out(u01((f - p.tf) / 0.12)), tw = u01((f - p.tf - 0.1) / 0.4), a = f > 0.8 ? (1 - f) / 0.2 : 1, S = p.big ? 1.3 : 1.05, wob = V.calmN ? 0 : sin(tw * PI * 3) * 0.25 * (1 - tw * 0.5);
  g.save(); g.translate(t[0], t[1] - 30 - 50 * (1 - dn)); g.rotate(tw * 0.9 * (V.calmN ? 0.4 : 1)); g.scale(S * (1 + wob), S * (1 - wob)); g.globalAlpha = a;
  var F = [], i; for (i = 0; i < 5; i++) { var sd = i - 2, an = PI / 2 + sd * (0.42 - cl * 0.16) + (i === 0 ? -0.55 : 0), L = (i === 0 ? 22 : 30 - Math.abs(sd) * 3) * (1 - cl * 0.25), bx = cos(an) * 13, by = sin(an) * 10 + 4, kx = bx + cos(an) * L * 0.55, ky = by + sin(an) * L * 0.55, ib = -sd * cl * 0.9; F.push([bx, by, kx, ky, kx + cos(an + ib) * L * 0.5, ky + sin(an + ib) * L * 0.5]); }      // 손가락은 아래로 뻗고, 쥐면 끝이 안으로 굽는다
  g.globalAlpha = a * 0.35; g.fillStyle = MH.dark; disc(g, 0, 44, 30, 9); g.fill(); g.globalAlpha = a;
  limb(g, F.map(function (q) { return [q[0], q[1], q[2], q[3], q[4], q[5]]; }), 8, MH.seam, MH.skin);      // 다섯 손가락
  g.fillStyle = MH.seam; disc(g, 0, 4, 18, 15); g.fill(); g.fillStyle = MH.skin; disc(g, 0, 4, 16, 13); g.fill(); g.fillStyle = MH.shade; disc(g, 2, 9, 11, 6); g.fill();      // 손등
  g.fillStyle = MH.seam; g.beginPath(); seg(g, -12, -2, 12, 10, 1.4, 1); for (i = -2; i <= 2; i++) seg(g, i * 4.8 - 2.4 * 0.5 - 1.5, i * 2.4 + 0.5, i * 4.8 + 1.5, i * 2.4 + 5.5, 1.2, 1); F.forEach(function (q) { var mx = (q[2] + q[4]) / 2, my = (q[3] + q[5]) / 2; seg(g, mx - 3, my - 1, mx + 3, my + 1, 1.2, 1); }); g.fill();      // 꿰맨 자국
  g.restore(); g.globalAlpha = 1;
} });
function mahito(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.3; wait(sid, T);
  reg(sid, big, 'mahito', function (c) {
    var t = tgt(c); c.dim(T + 1.1).castPose(MH.blue).pose('sink', T, 3).sfx('curse');
    c.fx('mahito_grip', { tid: t.id, lx: t.x, ly: t.y, tf: T / (T + 0.85), big: big, dur: T + 0.85 });
    c.light(t.x, t.y - 1, 30, MH.blue, 0.45, T);
  }, function (c) {
    var t = tgt(c);
    c.boom('curse').shake(big ? 0.4 : 0.28).stop(big ? 0.08 : 0.06);
    c.hits(function (x, y, k, u) { c.fx('uf_slit', { x: x, y: y, tid: u && u.id, lx: x, ly: y, jx: 0, jy: -4, a: c.ang + 1.2, len: 30, w: 2.4, core: MH.dark, c: MH.blue, dur: 0.3 }); c.burst(x, y - 0.4, [MH.soul, MH.blue, MH.skin], 4, { spd: 40, up: 50, life: 0.6, size: 2 }); }, 6);
    c.at(0.14, function () { c.sfx('quakeHit').shake(big ? 0.34 : 0.24); c.fx('shock', { x: t.x, y: t.y, r0: 6, r: big ? 44 : 34, w: 3, c: MH.soul, dust: MH.seam, dur: 0.4 }); });      // 비트는 순간
    if (big) c.wash(MH.dark, 0.1, 0.7);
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
var BE = { g: '#3aff6a', core: '#f0fff0', dark: '#06140a', mid: '#1ab84a', robe: '#0c120e', eye: '#ff2a2a', mist: '#5aff8a' };
// 적까지 꺾여 내닫는 굵은 초록 번개
X.kind('beida_bolt', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), a = f > 0.5 ? (1 - f) / 0.5 : 1, sd = V.calmN ? 3 : Math.floor(time * 24), x0 = p.sx * 16 + 8, y0 = p.sy * 16 - 10;
  g.globalAlpha = a * 0.35; g.fillStyle = BE.g; bolt(g, x0, y0, t[0], t[1] - 6, 6, 10, sd, p.w * 2.6);
  g.globalAlpha = a; g.fillStyle = BE.mid; bolt(g, x0, y0, t[0], t[1] - 6, 6, 10, sd, p.w * 1.3); g.fillStyle = BE.g; bolt(g, x0, y0, t[0], t[1] - 6, 6, 10, sd, p.w); g.fillStyle = BE.core; bolt(g, x0, y0, t[0], t[1] - 6, 6, 10, sd, p.w * 0.4);
  g.globalAlpha = 1;
} });
// 뒤에 서는 망토와 두건, 얼굴은 붉은 눈 둘
X.kind('beida_cloak', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(f / 0.25), a = f > 0.75 ? (1 - f) / 0.25 : 1, k = V.calmN ? 0 : sin(time * 4) * 3, S = p.big ? 0.95 : 0.85;
  frame(g, x - p.s * 4, y + 14, 0, function () {
    g.scale(S, S * e); g.globalAlpha = a * 0.92;
    g.fillStyle = BE.mid; poly(g, [0, -92, 15, -84, 21, -62, 34 + k, -24, 44 + k, 2, -44 - k, 2, -34 - k, -24, -21, -62, -15, -84]);
    g.fillStyle = BE.robe; poly(g, [0, -89, 13, -82, 19, -61, 32 + k, -24, 41 + k, 0, 24, -4, 12, 0, 0, -6, -12, 0, -24, -4, -41 - k, 0, -32 - k, -24, -19, -61, -13, -82]);
    g.fillStyle = '#000000'; disc(g, 0, -68, 9, 11); g.fill();
    g.fillStyle = BE.eye; disc(g, -4, -70, 2.2, 1.3); g.fill(); disc(g, 4, -70, 2.2, 1.3); g.fill();
  });
  g.globalAlpha = 1;
} });
// 하늘에 뜨는 초록 해골 안개
X.kind('beida_skull', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), e = out(f / 0.3), a = f > 0.6 ? (1 - f) / 0.4 : min(1, f * 5), R = (p.big ? 30 : 24) * (0.6 + 0.4 * e), x = t[0], y = t[1] - 30 - 12 * e, k = V.calmN ? 0 : time * 3, i;
  g.globalAlpha = a * 0.3; g.fillStyle = BE.g; g.beginPath(); for (i = 0; i < 7; i++) { var an = i / 7 * PI * 2 + k * 0.2; disc(g, x + cos(an) * R * 0.75, y + sin(an) * R * 0.5, R * 0.55, R * 0.5, 1); } g.fill();
  g.globalAlpha = a * 0.85; g.fillStyle = BE.mist; disc(g, x, y - R * 0.1, R, R * 0.82); g.fill(); g.fillStyle = BE.mid; disc(g, x, y + R * 0.6, R * 0.55, R * 0.32); g.fill();
  g.fillStyle = BE.dark; g.beginPath(); disc(g, x - R * 0.38, y - R * 0.1, R * 0.24, R * 0.28, 1); disc(g, x + R * 0.38, y - R * 0.1, R * 0.24, R * 0.28, 1); g.moveTo(x, y + R * 0.12); g.lineTo(x + R * 0.12, y + R * 0.34); g.lineTo(x - R * 0.12, y + R * 0.34); g.closePath(); g.fill();
  for (i = -2; i <= 2; i++) g.fillRect(x + i * R * 0.17 - R * 0.05, y + R * 0.5, R * 0.1, R * 0.2);
  g.globalAlpha = 1;
} });
// 일곱 조각 (각성): 둘레를 돌다 하나씩 꽂힌다
X.kind('beida_shards', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = U.follow(V, p), i, k = V.calmN ? 0 : time * 4;
  for (i = 0; i < 7; i++) { var an = i / 7 * PI * 2 + k, q = u01((f - 0.3 - i * 0.05) / 0.2), ox = x + cos(an) * 24, oy = y - 16 + sin(an) * 9, px = ox + (t[0] - ox) * q, py = oy + (t[1] - 6 - oy) * q, a = q >= 1 ? max(0, 1 - (f - 0.65 - i * 0.05) * 6) : 1; if (a <= 0) continue;
    frame(g, px, py, an + q * 2, function () { g.globalAlpha = a; g.fillStyle = BE.dark; g.beginPath(); g.moveTo(0, -8); g.lineTo(4.4, 0); g.lineTo(0, 8); g.lineTo(-4.4, 0); g.fill(); g.fillStyle = BE.g; g.beginPath(); g.moveTo(0, -6); g.lineTo(2.8, 0); g.lineTo(0, 6); g.lineTo(-2.8, 0); g.fill(); }); }
  g.globalAlpha = 1;
} });
function beida(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.3; wait(sid, T);
  reg(sid, big, 'beida', function (c) {
    var t = tgt(c); c.dim(T + (big ? 1.5 : 1.3)).castPose(BE.g).pose('rise', T, 2).sfx('dark');
    c.fx('beida_cloak', { x: c.ux, y: c.uy, s: c.dx < -0.01 ? -1 : 1, big: big, dur: T + 0.9 });
    c.light(c.ux, c.uy - 0.6, 26, BE.g, 0.5, T);
    if (big) c.fx('beida_shards', { x: c.ux, y: c.uy, tid: t.id, lx: t.x, ly: t.y, dur: T + 1.1 });
  }, function (c) {
    var t = tgt(c);
    c.boom('zap').shake(big ? 0.46 : 0.34).stop(big ? 0.09 : 0.07).flash(BE.g, big ? 0.08 : 0.06).light(t.x, t.y, 48, BE.g, 0.85, 0.45);
    c.fx('beida_bolt', { sx: c.ux, sy: c.uy, tid: t.id, lx: t.x, ly: t.y, w: big ? 10 : 8, dur: 0.42 });
    c.fx('shock', { x: t.x, y: t.y, r0: 4, r: big ? 40 : 30, w: 4, c: BE.g, dust: BE.dark, dur: 0.45 });
    c.burst(t.x, t.y - 0.3, [BE.g, BE.core, BE.mid], big ? 14 : 10, { spd: 80, up: 40, life: 0.5, size: 3 });
    c.at(0.15, function () { c.fx('beida_skull', { tid: t.id, lx: t.x, ly: t.y, big: big, dur: 1.3 }); c.sfx('curse'); });
  });
}
beida('w_beida', false); beida('w_beida_x', true);

// ───────── 야가미 라이토 · 데스노트 / 계획대로: 공책 ─────────
var LI = { ink: '#14141c', page: '#f4f0e6', line: '#8a8478', red: '#d8342c', pen: '#c8c0b0' };
// 펼친 검은 공책: 줄 그은 쪽에 알아볼 수 없는 물결 줄이 차오른다 (글자는 그리지 않는다)
X.kind('light_note', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.12, 0.2), e = out(f / 0.15), w = u01(f / p.tq), i;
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
    c.fx('light_note', { x: c.ux, y: c.uy, s: c.dx < -0.01 ? -1 : 1, tq: T / (T + 0.9), dur: T + 0.9 });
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
var PA = { b: '#8ac8ff', core: '#ffffff', deep: '#1a2a6a', bone: '#e8f4ff', glow: '#4a8aff' };
// 두 손끝에서 굵은 심지의 푸른 번개가 끊이지 않고, 심지에서 가는 가지가 갈라진다
X.kind('palp_storm', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = U.follow(V, p), a = f > 0.88 ? (1 - f) / 0.12 : min(1, f * 8), sd = V.calmN ? 5 : Math.floor(time * 20), h, j, tx = t[0], ty = t[1] - 8;
  for (h = -1; h <= 1; h += 2) { var hx = x + h * 7, hy = y - 12;
    g.globalAlpha = a * 0.3; g.fillStyle = PA.glow; bolt(g, hx, hy, tx, ty, 7, 9, sd + h * 7, 9);
    g.globalAlpha = a; g.fillStyle = PA.b; bolt(g, hx, hy, tx, ty, 7, 9, sd + h * 7, 4.2); g.fillStyle = PA.core; bolt(g, hx, hy, tx, ty, 7, 9, sd + h * 7, 1.8);      // 굵은 심지
    g.fillStyle = PA.b; g.beginPath(); for (j = 0; j < (p.big ? 5 : 4); j++) { var q = 0.2 + j * 0.15, bx = hx + (tx - hx) * q, by = hy + (ty - hy) * q; bolt1(g, bx, by, bx + (hs(j, sd + h) - 0.5) * 40, by + (hs(j + 3, sd) - 0.3) * 34, 4, 4, sd + j, 0.7); } g.fill(); }      // 가는 가지
  g.fillStyle = PA.b; g.globalAlpha = a * 0.8; g.beginPath(); if (p.to) for (j = 0; j < p.to.length; j++) { var w = V.vu && V.vu[p.to[j]]; if (w) bolt1(g, tx, ty, w.x * 16 + 8, w.y * 16 - 4, 4, 5, sd + j * 3, 1.4); } g.fill();      // 각성: 둘레로 번진다
  g.globalAlpha = 1;
} });
// 뼈대가 비친다: 맞는 순간 적의 몸이 검푸르게 꺼지고 흰 뼈가 번쩍 (한 싸움에 두 번까지)
X.kind('palp_bone', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), x = t[0], y = t[1] - 22, a = f < 0.5 ? 1 : (1 - f) * 2, S = p.big ? 1.3 : 1.15, sd = V.calmN ? 3 : Math.floor(time * 24), i, s;
  frame(g, x, y, 0, function () {
    g.scale(S, S); g.globalAlpha = a * 0.8; g.fillStyle = PA.deep; disc(g, 0, -12, 10, 11); g.fill(); poly(g, [-12, -2, 12, -2, 10, 18, 0, 22, -10, 18]);      // 머리와 몸통의 검푸른 그림자 (허리 아래는 없다)
    g.globalAlpha = a; g.fillStyle = PA.bone; g.beginPath(); disc(g, 0, -14, 7.4, 7, 1); poly(g, [-5.6, -11, 5.6, -11, 4.2, -4, -4.2, -4], 1); g.fill();      // 머리뼈와 턱
    g.fillStyle = PA.deep; g.beginPath(); disc(g, -2.9, -13.5, 2.2, 2.5, 1); disc(g, 2.9, -13.5, 2.2, 2.5, 1); poly(g, [0, -11.4, 1, -9.4, -1, -9.4], 1); for (i = -2; i <= 2; i++) g.rect(i * 1.6 - 0.4, -7, 0.8, 2.4); g.fill();      // 눈구멍 · 코 · 이 사이
    g.lineCap = 'round'; g.strokeStyle = PA.bone;
    g.lineWidth = 2; g.beginPath(); g.moveTo(0, -3); g.lineTo(0, 16); for (s = -1; s <= 1; s += 2) { g.moveTo(0, -1.5); g.lineTo(s * 7, -2); g.lineTo(s * 13, -10); g.lineTo(s * 17, -20); } g.stroke();      // 등뼈 · 빗장뼈 · 벌린 두 팔
    g.lineWidth = 1.5; g.beginPath(); for (i = 0; i < 4; i++) for (s = -1; s <= 1; s += 2) { var ry = 1.5 + i * 3.3; g.moveTo(0, ry); g.quadraticCurveTo(s * (10 - i), ry - 1, s * (8 - i * 0.8), ry + 3); } g.stroke();      // 굽은 갈비뼈 네 쌍
    g.lineWidth = 1; g.beginPath(); for (s = -1; s <= 1; s += 2) for (i = 0; i < 4; i++) { var an = -PI / 2 + s * (0.1 + i * 0.32); g.moveTo(s * 17, -20); g.lineTo(s * 17 + cos(an) * 6 * s * s, -20 + sin(an) * 6); } g.stroke();      // 손가락뼈
    g.globalAlpha = a * 0.85; g.fillStyle = PA.b; g.beginPath(); for (i = 0; i < 3; i++) bolt1(g, (i - 1) * 6, 16, (i - 1) * 9 + (hs(i, sd) - 0.5) * 8, 32, 3, 3, sd + i * 5, 1.2); g.fill();      // 허리 아래는 번개에 흐려진다
    g.lineCap = 'butt';
  });
  g.globalAlpha = 1;
} });
function palp(sid, big) {
  if (!DS.SKILLS[sid]) return; var B = DS.SKILLS[sid].beats;
  reg(sid, big, 'palpatine', function (c) { c.dim(B[2] + 0.7).castPose(PA.b).pose('rise', B[0], 2).sfx('zap'); }, function (c, i) {
    var t = tgt(c), last = i === B.length - 1;
    if (i === 0) { var to = []; if (big) c.near(t.x, t.y, 2, function (x, y, k, u) { if (u && u.id !== t.id) to.push(u.id); }, 4); c.fx('palp_storm', { x: c.ux, y: c.uy, tid: t.id, lx: t.x, ly: t.y, big: big, to: to, dur: B[2] - B[0] + 0.3 }); c.light(c.ux, c.uy - 0.6, 30, PA.b, 0.5, B[2] - B[0] + 0.3); }
    if (i === 0 || last) c.fx('palp_bone', { tid: t.id, lx: t.x, ly: t.y, big: big, dur: last ? 0.3 : 0.2 });      // 번쩍임은 처음과 끝, 두 번만
    c.boom('zap').shake(last ? (big ? 0.42 : 0.32) : 0.16).stop(last ? 0.08 : 0.03).light(t.x, t.y, last ? 48 : 30, PA.b, last ? 0.85 : 0.5, 0.25);
    c.burst(t.x, t.y - 0.4, [PA.b, PA.core, PA.deep], last ? 12 : 6, { spd: 80, up: 30, life: 0.4, size: 2 });
    if (last) { c.fx('shock', { x: t.x, y: t.y, r0: 4, r: big ? 40 : 30, w: 3, c: PA.b, dust: PA.deep, dur: 0.4 }); c.fx('crack', { x: t.x, y: t.y + 0.2, r: big ? 26 : 20, n: 7, c: PA.b, dur: 2 }); }
  });
}
palp('w_palpatine', false); palp('w_palpatine_x', true);

// ───────── 헬라 · 검은 칼 비 / 맏딸의 귀환: 검은 창 ─────────
var HE = { blk: '#060608', edge: '#7ad8a8', dark: '#1e2a24', glow: '#3a8a64' };
// 줄을 따라 땅에서 산처럼 솟는 검은 창 무더기: 가운데가 가장 높고 둘레가 낮다
X.kind('hela_spikes', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var n = p.lean ? 3 : p.n, a = f > 0.75 ? (1 - f) / 0.25 : 1, i, j, S = [];
  for (i = 0; i < n; i++) { var d = (i + 0.6) / n * p.len, q = out(u01((f - i * 0.02) / 0.1)), cx = x + cos(p.a) * d, cy = y + 6 + sin(p.a) * d, H = (p.big ? 58 : 46) * (0.75 + 0.35 * hs(i, 5)) * q;
    for (j = -2; j <= 2; j++) S.push([cx + j * 6 + (hs(i, j + 9) - 0.5) * 3, cy + Math.abs(j) * 1.5, H * (1 - Math.abs(j) * 0.28), 3.6 - Math.abs(j) * 0.4, j * 0.12]); }
  S.sort(function (A, B) { return A[1] - B[1]; });
  g.globalAlpha = a * 0.45; g.fillStyle = HE.blk; g.beginPath(); S.forEach(function (s) { disc(g, s[0], s[1], s[3] * 2.4, s[3] * 0.8, 1); }); g.fill();      // 솟은 자리의 그늘
  g.globalAlpha = a; g.fillStyle = HE.edge; g.beginPath(); S.forEach(function (s) { var tx = s[0] + s[4] * s[2]; g.moveTo(s[0] - s[3] - 0.8, s[1]); g.lineTo(tx, s[1] - s[2] - 2); g.lineTo(s[0] + s[3] + 0.8, s[1]); g.closePath(); }); g.fill();      // 날의 빛
  g.fillStyle = HE.blk; g.beginPath(); S.forEach(function (s) { var tx = s[0] + s[4] * s[2]; g.moveTo(s[0] - s[3], s[1]); g.lineTo(tx, s[1] - s[2]); g.lineTo(s[0] + s[3], s[1]); g.closePath(); }); g.fill();
  g.globalAlpha = 1;
} });
// 뿔 투구 (각성): 쓴 이 뒤로 짙고 큰 가지 뿔이 솟았다가 사라진다 (쏜 뒤 서 있는 1.5초)
X.kind('hela_crown', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(f / 0.22), a = f > 0.8 ? (1 - f) / 0.2 : 1, s, cy = y - 14, K = 1.35 * e;
  g.globalAlpha = a;
  [[HE.edge, 1.07], [HE.blk, 1]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); for (s = -1; s <= 1; s += 2) { var k = K * C[1]; g.moveTo(x + s * 5, cy + 4); g.quadraticCurveTo(x + s * 14 * k, cy - 8 * k, x + s * 9 * k, cy - 34 * k); g.lineTo(x + s * 15 * k, cy - 19 * k); g.lineTo(x + s * 23 * k, cy - 40 * k); g.lineTo(x + s * 20 * k, cy - 14 * k); g.lineTo(x + s * 30 * k, cy - 26 * k); g.lineTo(x + s * 26 * k, cy - 6 * k); g.lineTo(x + s * 34 * k, cy - 12 * k); g.quadraticCurveTo(x + s * 22 * k, cy + 4, x + s * 6, cy + 9); g.closePath(); } g.fill(); });      // 초록 테 위에 검은 뿔
  g.fillStyle = HE.blk; disc(g, x, cy + 4, 9, 6); g.fill();
  g.globalAlpha = 1;
} });
function hela(sid, big) {
  if (!DS.SKILLS[sid]) return;
  reg(sid, big, 'hela', function (c) { c.dim(1.7).castPose(HE.edge).pose('rise', 0.15, 2).sfx('swoosh'); }, function (c) {
    var L = c.tiles.length;
    c.boom('quakeHit').shake(big ? 0.44 : 0.32).stop(big ? 0.08 : 0.06).light(c.ux + cos(c.ang) * L / 2, c.uy + sin(c.ang) * L / 2, 50, HE.glow, 0.5, 0.4);
    c.fx('hela_spikes', { x: c.ux, y: c.uy, a: c.ang, len: L * 16, n: L, big: big, lean: c.lite, dur: 1.0 });
    c.hits(function (x, y) { c.burst(x, y + 0.2, [HE.blk, HE.dark, HE.edge], 5, { spd: 50, up: 70, grav: 160, life: 0.5, size: 2 }); }, 7);
    c.fx('crack', { x: c.ux + cos(c.ang) * L * 0.5, y: c.uy + sin(c.ang) * L * 0.5 + 0.2, r: 30, n: 7, c: HE.dark, dur: 1.6 });
    if (big) { c.fx('hela_crown', { x: c.ux, y: c.uy, dur: 1.6 }); c.wash(HE.blk, 0.1, 0.7); }
  });
}
hela('w_hela', false); hela('w_hela_x', true);
})();
