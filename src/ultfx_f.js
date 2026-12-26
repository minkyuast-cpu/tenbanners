// 명품 필살기 (f): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   사교 여섯은 어둠의 결이 서로 다르다: 검은 불(이타치) · 운석(마다라) · 베는 선(스쿠나) · 멈춘 시간(디오) · 붉은 칼(베이더) · 깨지는 허상(아이젠).
//   궁병 넷은 화살의 수와 길이 다르다: 우솝은 높이 던지는 씨앗 다섯, 레골라스는 낮고 곧은 화살 두 벌, 우류는 빛 화살 비, 주몽은 열 칸을 꿰는 한 대.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, W = '#ffffff', u01 = U.u01, out = U.out, frame = U.frame;
// 공용: 등록 · 맞은 이의 자리 · 둥근 판(점을 이어 만든 다각형) · 새
function reg(sid, big, guest, cast, beat, mark) { if (DS.SKILLS[sid]) X.reg(sid, { tier: big ? 5 : 4, guest: guest, own: 1, cast: function (c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); cast(c); }, beat: beat, mark: mark }); }
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }
function disc(g, x, y, rx, ry, keep) { if (!keep) g.beginPath(); for (var i = 0; i < 20; i++) { var a = i / 20 * PI * 2; g[i ? 'lineTo' : 'moveTo'](x + cos(a) * rx, y + sin(a) * ry); } g.closePath(); }
function hoop(g, x, y, rx, ry, t) { disc(g, x, y, rx, ry); disc(g, x, y, max(0.1, rx - t), max(0.1, ry - t * ry / rx), 1); g.fill('evenodd'); }      // 둥근 테
function bird(g, x, y, s, k) {      // 날개를 퍼덕이는 새 한 마리 (k: 날갯짓 0~1)
  var w = s * (0.3 + 0.7 * k); g.beginPath(); g.moveTo(x - s, y - w); g.quadraticCurveTo(x - s * 0.3, y - w * 0.2, x, y + s * 0.2); g.quadraticCurveTo(x + s * 0.3, y - w * 0.2, x + s, y - w); g.quadraticCurveTo(x + s * 0.2, y + s * 0.3, x, y + s * 0.6); g.quadraticCurveTo(x - s * 0.2, y + s * 0.3, x - s, y - w); g.fill();
}

// ───────── 우치하 이타치 · 아마테라스 / 츠쿠요미: 검은 불 ─────────
var IT = { core: '#07050a', rim: '#9a2a54', hot: '#ff4a5a', glow: '#3a0f2a', moon: '#c8202c' };
// 까마귀가 흩어지고 붉은 눈이 한 번 빛난다
X.kind('narutto_crow', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.05, 0.25), i, q, an, r, n = p.lean ? 5 : 9;
  for (i = 0; i < n; i++) { q = u01(f * 1.6 - i * 0.04); an = hs(i, p.sd) * PI * 2 + q * (p.big ? 3 : 2); r = 6 + q * (p.big ? 46 : 34); var bx = x + cos(an) * r, by = y - 12 + sin(an) * r * 0.55 - q * 10, bs = 5 + hs(i + 9, p.sd) * 2.4, fk = V.calmN ? 0.6 : (sin(time * 22 + i) + 1) / 2; g.globalAlpha = a * (1 - q * 0.6); g.fillStyle = IT.rim; bird(g, bx, by - 0.8, bs + 0.9, fk); g.fillStyle = IT.core; bird(g, bx, by, bs, fk); }
  q = u01((f - 0.35) / 0.4); if (p.eye && q > 0 && q < 1) { g.globalAlpha = sin(PI * q); g.fillStyle = IT.hot; disc(g, x + p.s * 2, y - 10, 2.2, 1.2); g.fill(); g.fillStyle = IT.core; g.fillRect(x + p.s * 2 - 0.5, y - 10.6, 1, 1.2); g.globalAlpha *= 0.4; g.fillStyle = IT.hot; g.fillRect(x + p.s * 2 - 9 * q, y - 10.2, 18 * q, 0.6); }
  g.globalAlpha = 1;
} });
// 검은 불: 맞은 이를 따라가며 타오르는 큰 불꽃. 어두운 심지, 붉은 테, 옅은 번짐
X.kind('narutto_fire', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), up = out(f * 7), a = f > 0.75 ? (1 - f) / 0.25 : 1, H = p.h * up, w = p.w, k = V.calmN ? 0 : time * 9, i, n = 12, P = [];
  for (i = 0; i <= n; i++) { var s = i / n, pk = i % 2 ? 0.42 : 1, hh = H * pk * (0.35 + 0.65 * sin(PI * s)) * (0.8 + 0.3 * sin(k + i * 1.7 + hs(i, p.sd) * 6)); P.push([(s - 0.5) * w * 2 + sin(k * 0.8 + i) * 1.2 * pk, -hh]); }
  function fl(m, dy) { g.beginPath(); g.moveTo(-w * m, dy); for (i = 0; i <= n; i++) g.lineTo(P[i][0] * m, P[i][1] * m + dy); g.lineTo(w * m, dy); g.quadraticCurveTo(0, dy + 4 * m, -w * m, dy); g.closePath(); g.fill(); }
  frame(g, t[0], t[1] + 5, 0, function () {
    g.globalAlpha = a * 0.3; g.fillStyle = IT.glow; fl(1.3, 1); g.globalAlpha = a * 0.95; g.fillStyle = IT.rim; fl(1, 0);
    g.globalAlpha = a * (f < 0.3 ? 0.95 : 0.95 - (f - 0.3) * 0.7); g.fillStyle = IT.core; fl(0.8, 0.4);      // 심지가 점점 옅어져 맞은 이가 비친다
    for (i = 0; i < 6; i++) { var q = (f * 3 + hs(i, p.sd)) % 1; g.globalAlpha = a * (1 - q); g.fillStyle = i % 2 ? IT.hot : IT.core; g.fillRect((hs(i + 3, p.sd) - 0.5) * w * 1.6, -H * (0.6 + q * 0.7), 1.6, 2.4); }
  });
  g.globalAlpha = 1;
} });
// 붉은 달 (츠쿠요미): 하늘이 어두워지고 붉은 달이 떠오른다
X.kind('narutto_moon', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.15, 0.25), r = p.r * out(f * 3);
  g.globalAlpha = a * 0.25; g.fillStyle = IT.glow; disc(g, x, y, r * 1.5, r * 1.5); g.fill();
  g.globalAlpha = a; g.fillStyle = IT.moon; disc(g, x, y, r, r); g.fill(); g.fillStyle = IT.core; g.globalAlpha = a * 0.35; disc(g, x + r * 0.3, y - r * 0.2, r * 0.75, r * 0.7); g.fill(); g.globalAlpha = 1;
} });
X.sound && X.sound('nar_fire', function (tone, noise) { noise(0.38, 0.22, 380, 0.6, 0, 'lowpass'); tone(110, 55, 0.36, 'sawtooth', 0.08); }, 1.5);
function itachi(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = big ? 0.62 : 0.46;
  X.def(sid, { beats: [T] });      // 한 방 그대로, 눈이 빛날 틈만 둔다
  reg(sid, big, 'narutto', function (c) {
    var s = c.dx < -0.01 ? -1 : 1;
    c.dim(T + 1.2).castPose(IT.rim).pose('sink', T, big ? 5 : 3).sfx('dark');
    c.fx('narutto_crow', { x: c.ux, y: c.uy, s: s, big: big, eye: 1, lean: c.lite, dur: T + 0.5 });
    if (big) { c.fx('narutto_moon', { x: (c.ux + c.cx) / 2, y: min(c.uy, c.cy) - 2.2, r: 20, dur: T + 1.7 }); c.wash(IT.glow, 0.08, T + 1.4); }
    c.light(c.ux, c.uy - 0.6, 24, IT.hot, 0.45, T);
  }, function (c) {
    var t = tgt(c);
    c.fx('narutto_fire', { x: t.x, y: t.y, tid: t.id, lx: t.x, ly: t.y, h: big ? 40 : 30, w: big ? 11 : 9, dur: big ? 1.5 : 1.3 });
    c.boom('nar_fire').shake(big ? 0.3 : 0.18).light(t.x, t.y - 0.5, 36, IT.hot, 0.6, 0.6);
    c.fx('stain', { x: t.x, y: t.y + 0.3, r: big ? 20 : 14, a: 0.6, c: IT.core, c2: IT.rim, dur: 2.6 });
    c.spray(t.x, t.y - 0.4, [IT.core, IT.rim, IT.hot], big ? 14 : 9, -PI / 2, 1.2, { spd: 60, up: 30, life: 0.7, size: 2 });
    if (big) { c.ring(t.x, t.y, 26, IT.moon, { inv: 1, dur: 0.5 }); c.fx('narutto_crow', { x: t.x, y: t.y, s: 1, big: 1, lean: c.lite, dur: 1.1 }); c.flash(IT.moon, 0.08); }
  });
}
itachi('w_narutto', false); itachi('w_narutto_x', true);

// ───────── 우치하 마다라 · 천애진성 / 두 번째 별: 운석 ─────────
var MA = { rock: '#3a3346', dark: '#1a1522', rim: '#ff9a3a', hot: '#ffe0a0', smoke: '#5a5266' };
// 하늘에서 비스듬히 떨어지는 바위. 뒤로 검은 연기 꼬리, 앞에 달군 테
X.kind('madara_rock', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = f * (0.55 + 0.45 * f), h = p.h * (1 - q), sx = p.sx * (1 - q), r = p.r * (0.55 + 0.45 * q), i, P = [], k = V.calmN ? 0 : time * 3;
  for (i = 0; i < 10; i++) { var an = i / 10 * PI * 2 + k * 0.3, rr = r * (0.78 + hs(i, p.sd) * 0.4); P.push([cos(an) * rr, sin(an) * rr]); }
  frame(g, x + sx, y - h, 0, function () {
    var ang = Math.atan2(-p.h, p.sx), L = r * 4.6, fl = V.calmN ? 0 : sin(time * 40) * 0.12;
    frame(g, 0, 0, ang, function () {      // 꼬리: 바깥은 검은 연기, 안은 달군 불
      g.globalAlpha = 0.5; g.fillStyle = MA.dark; g.beginPath(); g.moveTo(0, -r * 1.05); g.quadraticCurveTo(L * 0.6, -r * (0.7 + fl), L * 1.1, 0); g.quadraticCurveTo(L * 0.6, r * (0.7 - fl), 0, r * 1.05); g.fill();
      g.globalAlpha = 0.85; g.fillStyle = MA.rim; g.beginPath(); g.moveTo(0, -r * 0.8); g.quadraticCurveTo(L * 0.4, -r * 0.35, L * 0.7, 0); g.quadraticCurveTo(L * 0.4, r * 0.35, 0, r * 0.8); g.fill();
      g.fillStyle = MA.hot; g.beginPath(); g.moveTo(0, -r * 0.45); g.quadraticCurveTo(L * 0.2, 0, 0, r * 0.45); g.fill();
    });
    function rock(m, dx, dy) { g.beginPath(); for (i = 0; i < 10; i++) g[i ? 'lineTo' : 'moveTo'](P[i][0] * m + dx, P[i][1] * m + dy); g.closePath(); g.fill(); }
    g.globalAlpha = 1; g.fillStyle = MA.hot; rock(1.1, 0, 0); g.fillStyle = MA.rock; rock(1, 0, 0);
    g.fillStyle = MA.smoke; rock(0.55, -r * 0.25, -r * 0.25); g.fillStyle = MA.dark; rock(0.35, r * 0.3, r * 0.25); rock(0.2, -r * 0.35, r * 0.35);
  });
  g.globalAlpha = 1;
} });
// 떨어진 자리에서 솟는 폭발: 달군 속, 검은 겉, 위로 말려 오르는 연기
X.kind('madara_boom', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = out(f * 2.2), a = f > 0.5 ? (1 - f) / 0.5 : 1, R = p.r * e, i, P = [];
  for (i = 0; i < 14; i++) { var an = i / 14 * PI * 2, rr = R * (0.75 + hs(i, p.sd) * 0.5); P.push([cos(an) * rr, sin(an) * rr * 0.62 - R * 0.35 * (1 - sin(an))]); }
  function blob(m, dy, col, al) { g.globalAlpha = a * al; g.fillStyle = col; g.beginPath(); for (i = 0; i < 14; i++) g[i ? 'lineTo' : 'moveTo'](x + P[i][0] * m, y + P[i][1] * m + dy - f * 10 * m); g.closePath(); g.fill(); }
  blob(1, 0, MA.dark, 0.75); blob(0.72, 2, MA.rim, 0.9 * (1 - f)); blob(0.4, 3, MA.hot, 1 - f * 1.5 > 0 ? 1 - f * 1.5 : 0); g.globalAlpha = 1;
} });
X.sound && X.sound('mad_hit', function (tone, noise) { noise(0.5, 0.3, 260, 0.6, 0, 'lowpass'); tone(80, 32, 0.5, 'sawtooth', 0.12); }, 1.6);
function madara(sid, big) {
  if (!DS.SKILLS[sid]) return;
  reg(sid, big, 'madara', function (c) { c.dim(1.6).castPose(MA.rim).pose('rise', 0.5, big ? 5 : 3).sfx('dark'); c.light(c.ux, c.uy - 1, 22, MA.rim, 0.4, 0.5); },
  function (c) {
    var x = c.cx, y = c.cy;
    c.boom('mad_hit').shake(big ? 0.45 : 0.3).stop(big ? 0.09 : 0.06).light(x, y, 44, MA.hot, 0.8, 0.5).flash(MA.hot, big ? 0.1 : 0.06);
    c.fx('madara_boom', { x: x, y: y, r: big ? 38 : 30, dur: big ? 1.1 : 0.9 }); c.fx('shock', { x: x, y: y, r0: 4, r: big ? 46 : 36, w: 4, dust: MA.smoke, c: MA.rim, dur: 0.7 });
    c.fx('crack', { x: x, y: y + 0.2, r: big ? 34 : 26, n: 8, c: MA.rim, dur: 2.6 });
    c.fx('stain', { x: x, y: y + 0.3, r: big ? 30 : 22, a: 0.7, c: MA.dark, c2: MA.rim, dur: 3 });
    c.burst(x, y, [MA.rock, MA.dark, MA.rim, MA.hot], big ? 26 : 16, { spd: 70, up: 80, grav: 160, life: 0.9, size: 3 });
    if (big) c.wash(MA.rim, 0.08, 0.6);
  }, function (c, e) {
    var d = e.dur, x = c.cx, y = c.cy;
    c.fx('shadow', { x: x, y: y, r: big ? 30 : 24, dur: d });
    if (big) { c.fx('madara_rock', { x: x - 0.8, y: y - 0.4, h: 110, sx: 80, r: 28, dur: d + 0.32 }); c.at(d + 0.32, function () { c.fx('shock', { x: x - 0.8, y: y - 0.4, r0: 6, r: 40, w: 4, dust: MA.smoke, c: MA.rim, dur: 0.6 }); c.burst(x - 0.8, y - 0.4, [MA.rock, MA.dark, MA.rim], 14, { spd: 60, up: 70, grav: 160, life: 0.8, size: 3 }).sfx('quakeHit').shake(0.35); }); }      // 두 번째 별: 더 큰 바위가 한 박자 늦게 떨어진다
    c.fx('madara_rock', { x: x, y: y, h: 64, sx: 46, r: big ? 20 : 16, dur: d });
    c.sfx('fallWhistle').streak(8, PI * 0.62, MA.rim, d, 0.2);
  });
}
madara('w_madara', false); madara('w_madara_x', true);

// ───────── 료멘스쿠나 · 손가락을 삼킨다 / 복마어주자: 베는 선 ─────────
var SU = { core: '#16060a', red: '#e8243a', pale: '#fff0f0', glow: '#5a0a18' };
// 사당: 쓴 이의 뒤로 휜 처마 두 겹, 기둥, 이빨 같은 문이 땅에서 솟는다 (땅 층이라 사람들 뒤에 선다)
X.kind('jekyll_shrine', { L: 0, draw: function (g, p, f, time, V, x, y) {
  var up = out(f / 0.35), a = f > 0.85 ? (1 - f) / 0.15 : 1, k = p.sz, i;
  frame(g, x - 6 * k, y + 6, 0, function () {
    g.scale(k, k * up); g.translate(0, 0);
    function body(m, col, al) {
      g.globalAlpha = a * al; g.fillStyle = col; g.beginPath();
      g.moveTo(-34 - m, 0); g.lineTo(-34 - m, -40); g.lineTo(-46 - m, -42); g.quadraticCurveTo(-30, -50 - m, -20, -54 - m); g.lineTo(-24, -60 - m); g.quadraticCurveTo(0, -78 - m, 24, -60 - m); g.lineTo(20, -54 - m); g.quadraticCurveTo(30, -50 - m, 46 + m, -42); g.lineTo(34 + m, -40); g.lineTo(34 + m, 0);
      for (i = 6; i >= 0; i--) { g.lineTo(-18 + i * 6 + 3, i % 2 ? -14 : -4); }      // 아래로 드러난 이빨 문
      g.closePath(); g.fill();
    }
    body(3, SU.glow, 0.45); body(1.2, SU.red, 0.95); body(0, SU.core, 1);
    g.globalAlpha = a; g.fillStyle = SU.red; for (i = -1; i <= 1; i += 2) { g.fillRect(i * 26 - 1.5, -38, 3, 38); } g.fillRect(-40, -43, 80, 1.6); g.fillRect(-22, -57, 44, 1.4);
    g.fillStyle = SU.pale; for (i = 0; i < 7; i++) g.fillRect(-18 + i * 6 + 2, i % 2 ? -22 : -30, 1.6, i % 2 ? 6 : 8);      // 위 이빨
  });
  g.globalAlpha = 1;
} });
// 비처럼 쏟아지는 베는 줄: 위에서 비스듬히 내리꽂혀 땅에 닿으면 붉게 식는다
X.kind('jekyll_rain', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var n = p.lean ? (p.n >> 1) : p.n, i;
  for (i = 0; i < n; i++) {
    var t0 = hs(i, p.sd) * 0.7, q = (f - t0) / 0.3; if (q <= 0 || q >= 1) continue;
    var cx = x + (hs(i + 20, p.sd) - 0.5) * p.R * 2.2, cy = y - 4 + (hs(i + 30, p.sd) - 0.5) * p.R, fall = (1 - out(q * 2.2)) * 50, L = 22 + hs(i + 9, p.sd) * 16;
    frame(g, cx + fall * 0.45, cy - fall, -1.1 + (hs(i + 50, p.sd) - 0.5) * 0.5, function () { U.slit(g, L, max(0.5, 2.4 * (1 - q)), SU.core, q < 0.35 ? W : SU.red, SU.glow, 1 - q * q); });
  }
  g.globalAlpha = 1;
} });
X.sound && X.sound('suk_cut', function (tone, noise) { noise(0.06, 0.24, 6200, 0.9, 0, 'highpass'); noise(0.06, 0.2, 4200, 0.9, 0.05, 'highpass'); noise(0.06, 0.2, 5200, 0.9, 0.1, 'highpass'); }, 1.4);
function sukuna(sid, big) {
  if (!DS.SKILLS[sid]) return; var B = DS.SKILLS[sid].beats, gap = B[1] - B[0];
  reg(sid, big, 'jekyll', function (c) { c.dim(B[1] + 0.9).castPose(SU.red).sfx('dark'); }, function (c, i) {
    if (i === 0) {      // 손가락을 삼키자 뒤로 사당이 솟고, 그 앞에 베는 줄이 비처럼 쏟아진다
      c.fx('jekyll_shrine', { x: c.ux, y: c.uy, sz: big ? 1.1 : 0.85, dur: gap + 1.3 }); c.pose('sink', gap - 0.05, big ? 4 : 3).light(c.ux, c.uy - 1, 30, SU.red, 0.55, gap).sfx('wallUp');
      c.at(gap * 0.4, function () { c.fx('jekyll_rain', { x: c.ux + c.dx * 1.2, y: c.uy + c.dy * 1.2, n: big ? 26 : 16, R: big ? 34 : 24, lean: c.lite, dur: gap * 0.6 + 0.5 }); c.sfx('suk_cut'); });
      return;
    }
    var L = big ? 96 : 70, w = big ? 4.4 : 3.2;      // 마지막 X: 맞는 박자에 크게 엇갈린 두 줄
    c.hits(function (x, y, k, u) { if (k > 1) return; [PI / 4, -PI / 4].forEach(function (a) { c.fx('uf_slit', { x: x, y: y, tid: u && u.id, lx: x, ly: y, jx: 0, jy: -4, a: a, len: L * (k ? 0.6 : 1), w: w, core: SU.core, c: SU.red, dur: 0.45 }); }); }, 2);
    c.boom('yoruCut').shake(big ? 0.42 : 0.28).stop(big ? 0.08 : 0.05).light(c.ux, c.uy, 40, SU.red, 0.7, 0.4);
    c.fx('crack', { x: c.ux + c.dx, y: c.uy + c.dy + 0.2, r: big ? 32 : 22, n: 8, c: SU.red, dur: 2.4 });
    c.hits(function (x, y) { c.spray(x, y - 0.3, [SU.core, SU.red, SU.pale], big ? 6 : 4, hs(x * 7 + y, 3) * PI * 2, 1.4, { spd: 90, up: 12, life: 0.4, size: 2 }); }, 6);
    if (big) c.flash(SU.pale, 0.08).wash(SU.glow, 0.08, 0.6);
  });
}
sukuna('w_jekyll', false); sukuna('w_jekyll_x', true);

// ───────── 디오 · 더 월드 / 로드 롤러다: 멈춘 시간 ─────────
var DI = { gold: '#ffd84a', deep: '#7a5a10', grey: '#b8b4c8', ink: '#141018', steel: '#e8ecf4' };
X.kind('dio_sphere', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var sh = f > 0.75 ? (f - 0.75) / 0.25 : 0, r = p.r * out(f / 0.3) * (1 - sh); if (r < 1) return;
  g.globalAlpha = 0.32 * (1 - sh); g.fillStyle = '#3a3448'; disc(g, x, y - 6, r, r * 0.8); g.fill();
  g.globalAlpha = 0.85 * (1 - sh); g.fillStyle = DI.gold; hoop(g, x, y - 6, r, r * 0.8, 2.6); g.globalAlpha = 1;
} });
X.kind('dio_knives', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), go = u01((f - p.go) / (1 - p.go)), r = 22 * (1 - out(go * 1.6)) + 3, i, an;
  if (go > 0.95) return;
  for (i = 0; i < p.n; i++) { an = i / p.n * PI * 2 + hs(i, p.sd) * 0.4; frame(g, t[0] + cos(an) * r, t[1] - 6 + sin(an) * r * 0.6, an + PI, function () {
    g.scale(1.3, 1.3); g.fillStyle = DI.ink; g.beginPath(); g.moveTo(-7, -2); g.lineTo(7.5, 0); g.lineTo(-7, 2); g.fill(); g.fillStyle = DI.steel; g.beginPath(); g.moveTo(-1, -1.2); g.lineTo(6.4, 0); g.lineTo(-1, 1.2); g.fill(); }); }
} });
// 로드 롤러 (글자 없이)
var RL = [[DI.ink, -36, -26, 44, 18], [DI.gold, -35, -25, 42, 16], [DI.deep, -35, -13, 42, 4], [DI.ink, -33, -54, 24, 29], [DI.gold, -31, -51, 20, 25], ['#8fd0ff', -28, -48, 14, 10], [DI.ink, -6, -48, 5, 22], ['#5a5866', -5, -47, 3, 20]], RD = [[DI.ink, -26, -10, 10], ['#4a4856', -26, -10, 8.4], [DI.ink, 20, -18, 19], ['#6a6878', 20, -18, 17], ['#9a98a8', 17, -21, 9]];
X.kind('dio_roller', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = u01(f / p.land), sq = q < 1 ? 1 : f < p.land + 0.05 ? 0.82 : 1 - 0.22 * u01((f - p.push) / 0.08), k = V.calmN ? 0 : time * 5, i;
  if (q < 1) { g.globalAlpha = 0.35 * q; g.fillStyle = '#000'; disc(g, x, y + 6, 17 + 17 * q, 4.5 + 4.5 * q); g.fill(); }
  frame(g, x, y + 6 - 130 * (1 - q * q), 0, function () {
    g.globalAlpha = f > p.push + 0.12 ? max(0, 1 - (f - p.push - 0.12) / 0.15) : 1; g.scale(p.sd2, sq);
    RL.forEach(function (r) { g.fillStyle = r[0]; g.fillRect(r[1], r[2], r[3], r[4]); }); RD.forEach(function (r) { g.fillStyle = r[0]; disc(g, r[1], r[2], r[3], r[3]); g.fill(); });
    g.fillStyle = DI.ink; for (i = 0; i < 6; i++) g.fillRect(19 + cos(i + k) * 12, -19 + sin(i + k) * 12, 2, 2);
  });
  g.globalAlpha = 1;
} });
function dio(sid, big) {
  if (!DS.SKILLS[sid]) return;
  var B = big ? [0.6, 0.7, 0.8, 0.9, 1.0, 1.55] : [0.55, 0.67, 0.79, 0.91, 1.25], last = B.length - 1, R;
  U.combo(sid, { beats: B, w: big ? [1, 1, 1, 1, 1, 3.4] : [1, 1, 1, 1, 2], k: big ? 1.9 : 1.98,
    desc: big ? '시간을 멈추고 둘레 3칸 적을 다섯 번 친 뒤 쇠 굴대로 한 번 더. 모두 마법 260%. 끝에 게이지를 55 깎고 8초 동안 표식(피해 20% 더). 약점: 둘레 2칸에 아군이 없으면 세고 둘 이상이면 약하다.'
      : '시간을 멈추고 둘레 3칸 적을 칼로 네 번, 시간이 다시 흐를 때 한 번 더. 모두 마법 200%. 끝에 게이지를 40 깎는다. 약점: 둘레 2칸에 아군이 없으면 세고 둘 이상이면 약하다.' });
  reg(sid, big, 'dio', function (c) {
    c.dim(B[last] + 0.5).castPose(DI.gold).pose('rise', B[0], big ? 6 : 4).sfx('freeze').wash('#6a6478', 0.1, B[last] - 0.1);
    c.fx('dio_sphere', { x: c.ux, y: c.uy, r: big ? 88 : 72, dur: B[last] + 0.1 });
    c.near(c.ux, c.uy, 3, function (x, y, i, u) { c.fx('dio_knives', { x: x, y: y, tid: u && u.id, lx: x, ly: y, n: 5, go: 0.42, dur: B[0] + 0.25, d: 0.12 }); }, 4);
  }, function (c, i, lastB) {
    if (!lastB) {
      c.hits(function (x, y, k, u) { c.fx('uf_slit', { x: x, y: y, tid: u && u.id, lx: x, ly: y, jx: c.rnd(4), jy: c.rnd(4) - 3, a: (i % 2 ? 0.7 : -0.7), len: 20, w: 1.8, core: DI.ink, c: big ? DI.gold : DI.steel, dur: 0.16 }); }, 4);
      c.sfx(big ? 'punch' : 'slash');
      if (!big) return;
      if (i === 0) { var D = B[last] - B[0] + 0.35; R = [c.ux + c.dx * 1.6, c.uy + c.dy * 1.6]; c.fx('dio_roller', { x: R[0], y: R[1], sd2: c.dx < -0.01 ? -1 : 1, land: (B[2] - B[0]) / D, push: (B[last] - B[0]) / D, dur: D }); }
      if (i === 2) { c.boom('meteorHit').shake(0.4).stop(0.06); c.fx('crack', { x: R[0], y: R[1] + 0.3, r: 30, n: 8, c: DI.gold, dur: 2.4 }); }      // 쾅
      if (i > 2) c.shake(0.2).fx('uf_slit', { x: R[0], y: R[1] - 1.6, lx: R[0], ly: R[1] - 1.6, jx: c.rnd(10), jy: c.rnd(6), a: c.rnd(1.2), len: 34, w: 3.6, core: DI.ink, c: DI.gold, dur: 0.2 });      // 굴대 위에서 주먹
      return;
    }
    c.boom(big ? 'meteorHit' : 'thunderBig').shake(big ? 0.45 : 0.3).stop(big ? 0.09 : 0.06).flash(DI.gold, big ? 0.1 : 0.07).light(c.ux, c.uy, 44, DI.gold, 0.8, 0.4);
    c.fx('shock', { x: big ? R[0] : c.ux, y: big ? R[1] : c.uy, r0: 6, r: big ? 52 : 44, w: 4, c: DI.gold, dust: DI.grey, dur: 0.6 });
    if (big) c.burst(R[0], R[1], [DI.gold, DI.ink, DI.grey], 20, { spd: 80, up: 70, grav: 160, life: 0.8, size: 3 });
  });
}
dio('w_dio', false); dio('w_dio_x', true);

// ───────── 다스 베이더 · 어둠의 손 / 제국의 손: 붉은 칼 ─────────
var VA = { red: '#ff2a3a', core: '#fff0f0', glow: '#7a0a14', ink: '#0a0810', grip: '#3a2a4a' };
// 보이지 않는 손: 맞은 이의 목 둘레를 검은 기운이 죄어 든다
X.kind('vader_grip', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), a = X.env(f, 0.1, 0.2), e = out(f * 1.6), i, j, k = V.calmN ? 0 : time, cx = t[0], cy = t[1] - 9 - 4 * e;
  g.globalAlpha = a * 0.35 * e; g.fillStyle = VA.ink; disc(g, cx, cy, 30, 20); g.fill();      // 짓누르는 어둠
  for (j = 0; j < 3; j++) {      // 공기가 우그러지며 좁혀 드는 고리 셋
    var q = (f * 1.8 + j / 3) % 1, R = 34 * (1 - q) + 4; g.globalAlpha = a * (0.4 + q * 0.6); g.fillStyle = j % 2 ? '#c84a8a' : '#8a3a9a';
    g.beginPath(); for (i = 0; i <= 16; i++) { var an = i / 16 * PI * 2, w = 1 + 0.16 * sin(an * 5 + k * 9 + j); g[i ? 'lineTo' : 'moveTo'](cx + cos(an) * R * w, cy + sin(an) * R * 0.55 * w); }
    for (i = 16; i >= 0; i--) { var an2 = i / 16 * PI * 2, w2 = 1 + 0.16 * sin(an2 * 5 + k * 9 + j); g.lineTo(cx + cos(an2) * (R * w2 - 3.4), cy + sin(an2) * (R * 0.55 * w2 - 2.2)); } g.fill();
  }
  g.globalAlpha = a; g.fillStyle = VA.red; hoop(g, cx, cy, 6, 2.6, 1.2); g.globalAlpha = 1;
} });
// 어둠 속에서 붉은 칼이 크게 원을 그린다: 두꺼운 초승달 띠가 돌아간다
X.kind('vader_arc', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), sw = out(f / 0.5) * p.sw, a = f > 0.6 ? (1 - f) / 0.4 : 1, i, n = 18, R = p.r, cx = t[0], cy = t[1] - 8;
  function band(r0, r1, col, al) { g.globalAlpha = a * al; g.fillStyle = col; g.beginPath(); for (i = 0; i <= n; i++) { var an = p.a0 + sw * i / n, th = sin(PI * i / n); g[i ? 'lineTo' : 'moveTo'](cx + cos(an) * (r1 + th * 2), cy + sin(an) * (r1 + th * 2) * 0.6); } for (i = n; i >= 0; i--) { var an2 = p.a0 + sw * i / n, th2 = sin(PI * i / n); g.lineTo(cx + cos(an2) * (r0 - th2 * p.w), cy + sin(an2) * (r0 - th2 * p.w) * 0.6); } g.closePath(); g.fill(); }
  band(R - 2, R + 4, VA.glow, 0.5); band(R - 1, R + 1.6, VA.red, 1); band(R - 0.2, R + 0.6, VA.core, 1);
  g.globalAlpha = 1;
} });
// 붉은 광선검: 돌며 날아가 맞은 이를 지나 돌아온다
X.kind('vader_saber', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = U.follow(V, p), q = f < 0.5 ? out(f * 2) : out((1 - f) * 2), px = x + (t[0] - x) * q, py = y - 8 + (t[1] - 8 - (y - 8)) * q - sin(PI * f) * 10, rot = V.calmN ? 0.6 : f * (p.big ? 30 : 22);
  frame(g, px, py, rot, function () { var L = p.big ? 22 : 18; g.globalAlpha = 0.35; g.fillStyle = VA.red; U.lens(g, -L - 4, L + 4, 5.5); g.fill(); g.globalAlpha = 1; g.fillStyle = VA.red; U.lens(g, -L, L, 2.6); g.fill(); g.fillStyle = VA.core; U.lens(g, -L + 2, L - 2, 1.1); g.fill(); g.fillStyle = '#c8ccd8'; g.fillRect(-2.5, -1.2, 5, 2.4); });
  g.globalAlpha = 1;
} });
X.sound && X.sound('vad_hum', function (tone, noise) { tone(92, 88, 0.4, 'sawtooth', 0.07); tone(184, 176, 0.4, 'square', 0.025); }, 1.4);
function vader(sid, big) {
  if (!DS.SKILLS[sid]) return; var B = DS.SKILLS[sid].beats;
  reg(sid, big, 'darthvader', function (c) { c.dim(B[2] + 0.6).castPose(VA.red).sfx('dark'); }, function (c, i, lastB) {
    var t = tgt(c), a = c.ang;
    if (i === 0) { c.fx('vader_grip', { x: t.x, y: t.y, tid: t.id, lx: t.x, ly: t.y, dur: B[1] - B[0] + 0.25 }); c.pose('rise', 0.5, 3).sfx('curse').light(t.x, t.y - 0.6, 24, VA.grip, 0.5, 0.6); return; }
    if (i === 1) {      // 들어 올린 채로 붉은 칼이 크게 한 바퀴
      if (!c.calm) c.lunge(c.dx, c.dy); c.sfx('vad_hum').shake(0.2).stop(0.04).wash('#120810', 0.08, 0.6);
      c.fx('vader_arc', { x: t.x, y: t.y, tid: t.id, lx: t.x, ly: t.y, r: big ? 26 : 21, w: big ? 7 : 5.5, a0: a + PI * 0.9, sw: PI * 1.6, dur: 0.55 });
      c.spray(t.x, t.y - 0.4, [VA.red, VA.core, VA.glow], 7, a, 0.8, { spd: 90, up: 14, life: 0.35, size: 2 });
      return;
    }
    c.fx('vader_saber', { x: c.ux, y: c.uy, tid: t.id, lx: t.x, ly: t.y, big: big, dur: 0.7 });
    c.at(0.33, function () {
      c.boom('yoruCut').shake(big ? 0.4 : 0.26).stop(big ? 0.08 : 0.05).light(t.x, t.y, 40, VA.red, 0.7, 0.4);
      c.fx('vader_arc', { x: t.x, y: t.y, tid: t.id, lx: t.x, ly: t.y, r: big ? 30 : 24, w: big ? 8 : 6, a0: a - PI * 0.4, sw: PI * 1.9, dur: 0.5 });
      [a + 0.8, a - 0.8].forEach(function (b) { c.fx('uf_slit', { x: t.x, y: t.y, tid: t.id, lx: t.x, ly: t.y, jx: 0, jy: -5, a: b, len: big ? 64 : 48, w: big ? 3.8 : 3, core: VA.core, c: VA.red, dur: 0.42 }); });
      c.fx('crack', { x: t.x, y: t.y + 0.2, r: big ? 26 : 18, n: 6, c: VA.red, dur: 2 });
      if (big) { c.fx('shock', { x: t.x, y: t.y, r0: 4, r: 40, w: 4, c: VA.red, dur: 0.5 }); c.flash(VA.red, 0.07); }
    });
  });
}
vader('w_darthvader', false); vader('w_darthvader_x', true);

// ───────── 아이젠 소스케 · 흑관 / 경화수월: 깨지는 허상 ─────────
var AI = { slab: '#14101e', rim: '#8a6ad8', pale: '#e8e0ff', glass: '#bfe0ff', deep: '#3a2a6a' };
// 검은 관: 네 판이 땅에서 솟아 맞은 자리를 가둔다. 닫힐수록 틈이 좁아진다
X.kind('aizen_box', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var up = out(f / 0.7), sh = f > 0.88 ? (f - 0.88) / 0.12 : 0, w = p.w * (1 - 0.35 * up), h = p.h * up, a = 1 - sh, i;
  g.globalAlpha = a * 0.3; g.fillStyle = AI.deep; disc(g, x, y + 2, w + 8, (w + 8) * 0.4); g.fill();
  [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(function (d, k) {
    var bx = x + d[0] * w * 0.9, by = y + d[1] * w * 0.35, ww = d[0] ? 5 : w * 1.4, lean = d[0] * 3 * up;
    g.globalAlpha = a * (d[1] < 0 ? 0.7 : 0.95); g.fillStyle = AI.rim; g.beginPath(); g.moveTo(bx - ww / 2 - 1, by + 1); g.lineTo(bx - ww / 2 - lean - 1, by - h - 1); g.lineTo(bx + ww / 2 - lean + 1, by - h - 1); g.lineTo(bx + ww / 2 + 1, by + 1); g.fill();
    g.fillStyle = AI.slab; g.beginPath(); g.moveTo(bx - ww / 2, by); g.lineTo(bx - ww / 2 - lean, by - h); g.lineTo(bx + ww / 2 - lean, by - h); g.lineTo(bx + ww / 2, by); g.fill();
  });
  if (f > 0.7) for (i = 0; i < (p.lean ? 4 : 8); i++) { var q = u01((f - 0.7 - i * 0.012) / 0.12); if (q <= 0) continue; var an = hs(i, p.sd) * PI * 2; g.globalAlpha = a * (1 - q * 0.5); g.fillStyle = i % 2 ? AI.pale : AI.rim; frame(g, x + cos(an) * w * 1.3 * (1 - q), y - h * 0.5 + sin(an) * h * 0.5 * (1 - q), an, function () { g.fillRect(-9, -0.7, 18, 1.4); }); }      // 사방에서 꽂히는 창
  g.globalAlpha = 1;
} });
// 거울 같은 허상: 맑은 판에 금이 가고 조각나 흩어진다
X.kind('aizen_mirror', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var br = u01((f - 0.45) / 0.55), a = X.env(f, 0.1, 0.05), R = p.r, i, n = p.lean ? 7 : 12;
  for (i = 0; i < n; i++) {
    var a0 = i / n * PI * 2, a1 = (i + 1) / n * PI * 2, am = (a0 + a1) / 2, d = br * (20 + hs(i, p.sd) * 26), dy = br * br * 30;
    frame(g, x + cos(am) * d, y - 14 + sin(am) * d * 0.7 + dy, am + br * (hs(i + 5, p.sd) - 0.5) * 3, function () {
      g.globalAlpha = a * (0.55 + 0.3 * (i % 2)) * (1 - br * 0.6); g.fillStyle = i % 3 ? AI.glass : AI.pale; g.beginPath(); g.moveTo(0, 0); g.lineTo(cos(a0 - am) * R, sin(a0 - am) * R * 1.2); g.lineTo(cos(a1 - am) * R, sin(a1 - am) * R * 1.2); g.closePath(); g.fill();
      if (br === 0 && f > 0.25) { g.globalAlpha = a; g.fillStyle = W; g.fillRect(0, -0.4, R * 0.9, 0.8); }
    });
  }
  g.globalAlpha = 1;
} });
X.sound && X.sound('aiz_glass', function (tone, noise) { noise(0.22, 0.2, 6800, 0.7, 0, 'highpass'); tone(1480, 1200, 0.18, 'triangle', 0.03); }, 1.3);
function aizen(sid, big) {
  if (!DS.SKILLS[sid]) return;
  reg(sid, big, 'nostradamus', function (c) { c.dim(1.6).castPose(AI.rim).pose('rise', 0.4, 2).sfx('dark'); },
  function (c) {
    var x = c.cx, y = c.cy;
    c.boom('yoruCut').shake(big ? 0.4 : 0.28).stop(big ? 0.08 : 0.05).light(x, y, 40, AI.rim, 0.7, 0.4);
    c.fx('shock', { x: x, y: y, r0: 4, r: big ? 44 : 34, w: 4, c: AI.rim, dust: AI.deep, dur: 0.6 });
    c.burst(x, y - 0.6, [AI.slab, AI.rim, AI.pale], big ? 22 : 14, { spd: 80, up: 40, grav: 120, life: 0.7, size: 3 });
    c.fx('crack', { x: x, y: y + 0.2, r: big ? 30 : 22, n: 8, c: AI.rim, dur: 2.4 });
    if (big) c.flash(AI.pale, 0.08).wash(AI.deep, 0.08, 0.6);
  }, function (c, e) {
    var d = e.dur, x = c.cx, y = c.cy;
    if (big) { c.fx('aizen_mirror', { x: x, y: y, r: 26, lean: c.lite, dur: 0.6 }); c.at(0.32, function () { c.sfx('aiz_glass').light(x, y - 1, 30, AI.glass, 0.6, 0.3); }); }
    c.at(big ? 0.35 : 0, function () { c.fx('aizen_box', { x: x, y: y, w: big ? 26 : 22, h: big ? 40 : 32, lean: c.lite, dur: d - (big ? 0.35 : 0) + 0.12 }); c.sfx('wallUp'); });
  });
}
aizen('w_nostradamus', false); aizen('w_nostradamus_x', true);

// ───────── 우솝 · 필살 초록별 / 불새 별: 높이 던지는 씨앗 다섯 ─────────
var UO = { leaf: '#5ad85a', deep: '#1f6a2a', bud: '#ff6a8a', wood: '#a8743a', fire: '#ff8a2a', hot: '#ffe070' };
// 새총의 씨앗: 높게 휘어 날아간다 (각성은 불새)
X.kind('usopp_seed', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var tx = p.x1 * 16 + 8, ty = p.y1 * 16 + 4, px = x + (tx - x) * f, py = y - 6 + (ty - y + 6) * f - sin(PI * f) * p.h, i;
  if (p.bird) { frame(g, px, py, Math.atan2(ty - y, tx - x) * 0.5, function () { g.fillStyle = UO.fire; bird(g, 0, 0, 7, V.calmN ? 0.5 : (sin(time * 30) + 1) / 2); g.fillStyle = UO.hot; bird(g, 0, 0.6, 4, 0.4); }); for (i = 1; i < 5; i++) { var q = max(0, f - i * 0.05); g.globalAlpha = 0.7 - i * 0.15; g.fillStyle = i % 2 ? UO.fire : UO.hot; g.fillRect(x + (tx - x) * q - 1, y - 6 + (ty - y + 6) * q - sin(PI * q) * p.h - 1, 2.4, 2.4); } }
  else { g.fillStyle = UO.deep; disc(g, px, py, 3.4, 3.4); g.fill(); g.fillStyle = UO.leaf; disc(g, px - 0.6, py - 0.6, 2.3, 2.3); g.fill(); for (i = 1; i < 4; i++) { var q2 = max(0, f - i * 0.04); g.globalAlpha = 0.5 - i * 0.12; g.fillRect(x + (tx - x) * q2 - 0.6, y - 6 + (ty - y + 6) * q2 - sin(PI * q2) * p.h - 0.6, 1.4, 1.4); } }
  g.globalAlpha = 1;
} });
// 맞은 자리에서 솟는 덩굴: 큰 잎 두 장이 입처럼 다문다
X.kind('usopp_vine', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), x = t[0], y = t[1] + 5, up = out(f * 4), a = f > 0.75 ? (1 - f) / 0.25 : 1, H = 24 * up, sn = f < 0.35 ? 0.6 : 0.6 - min(0.6, (f - 0.35) * 5);
  g.globalAlpha = a; g.fillStyle = UO.deep; g.beginPath(); g.moveTo(x - 2.4, y); g.quadraticCurveTo(x - 6, y - H * 0.5, x - 1, y - H); g.lineTo(x + 1, y - H); g.quadraticCurveTo(x - 3, y - H * 0.5, x + 2.4, y); g.fill();
  [-1, 1].forEach(function (s) { frame(g, x, y - H, s * (0.4 + sn), function () { g.fillStyle = UO.deep; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(s * 2, -12, s * 13, -10); g.quadraticCurveTo(s * 7, -2, 0, 0); g.fill(); g.fillStyle = UO.leaf; g.beginPath(); g.moveTo(0, -0.6); g.quadraticCurveTo(s * 2.4, -10.4, s * 11, -9); g.quadraticCurveTo(s * 6, -2.6, 0, -0.6); g.fill(); g.fillStyle = W; for (var k = 0; k < 3; k++) g.fillRect(s * (4 + k * 2.6) - 0.5, -6 - k * 0.8, 1, 1.6); }); });
  g.globalAlpha = 1;
} });
function usopp(sid, big) {
  if (!DS.SKILLS[sid]) return; var T = 0.2;      // 엔진은 그대로(한순간에 맞는다): 박자를 두면 그 틈에 적이 비켜 실전에서 덜 맞았다 (live 0.94)
  reg(sid, big, 'usopp', function (c) {
    c.dim(T + 0.9).castPose(UO.leaf).pose('back', 0.24, 4).sfx('arrow');
    c.each(function (x, y, i) { c.fx('usopp_seed', { x: c.ux, y: c.uy, x1: x, y1: y, h: 16 + i * 4, bird: big, dur: T + i * 0.02 }); }, 5);
  }, function (c) {
    c.boom(big ? 'fireRoar' : 'emberPop').shake(big ? 0.24 : 0.14).light(c.cx, c.cy, 30, big ? UO.fire : UO.leaf, 0.5, 0.4);
    c.hits(function (x, y, i, u) {
      if (big) { c.fx('stain', { x: x, y: y + 0.3, r: 12, a: 0.6, c: '#3a1a10', c2: UO.fire, dur: 1.6 }); c.burst(x, y - 0.3, [UO.fire, UO.hot, '#c8322c'], 6, { spd: 60, up: 40, life: 0.6, size: 2 }); }
      c.fx('usopp_vine', { x: x, y: y, tid: u && u.id, lx: x, ly: y, d: T + i * 0.03, dur: 1.1 });
      c.burst(x, y, [UO.leaf, UO.deep, UO.bud], 4, { spd: 40, up: 30, life: 0.5, size: 2 });
    }, 5);
  });
}
usopp('w_usopp', false); usopp('w_usopp_x', true);

// ───────── 레골라스 · 쉬지 않는 화살 / 방패를 타고: 잔상마다 곧은 화살 ─────────
var LE = { head: '#e8f0f8', fl: '#6ad890', glow: '#c8ffd8', wood: '#8a6a3a', shield: '#a87a3c', silver: '#e8f0ff' };
// 굵고 긴 화살: 쏜 자리(잔상 자리)에서 맞은 이까지 날아가 꽂혀 잠깐 남는다. 꼬리에 은빛 결
X.kind('legolas_arrow', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = U.follow(V, p), x0 = x + p.ox, y0 = y - 6 + p.oy, dx = t[0] - x0, dy = t[1] - 4 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1, go = out(f / 0.18), a = f > 0.7 ? (1 - f) / 0.3 : 1;
  frame(g, x0, y0, Math.atan2(dy, dx), function () {
    var hx = L * go; g.globalAlpha = a * 0.7 * (1 - go * 0.5); g.fillStyle = LE.silver; U.lens(g, max(0, hx - 70), hx, 2.2); g.fill(); g.fillStyle = LE.fl; U.lens(g, max(0, hx - 40), hx, 1); g.fill();
    g.globalAlpha = a; g.fillStyle = '#2a1e12'; g.fillRect(hx - 34, -1.8, 34, 3.6); g.fillStyle = LE.wood; g.fillRect(hx - 33, -1.1, 32, 2.2);
    g.fillStyle = '#2a1e12'; g.beginPath(); g.moveTo(hx - 2, -4); g.lineTo(hx + 7, 0); g.lineTo(hx - 2, 4); g.fill(); g.fillStyle = LE.head; g.beginPath(); g.moveTo(hx - 1, -2.8); g.lineTo(hx + 5.4, 0); g.lineTo(hx - 1, 2.8); g.fill();
    g.fillStyle = LE.fl; g.fillRect(hx - 35, -3.6, 7, 2.2); g.fillRect(hx - 35, 1.4, 7, 2.2);
  });
  g.globalAlpha = 1;
} });
// 방패 미끄럼: 발밑에서 방패가 긁고 지나간 자국
X.kind('legolas_skid', { L: 0, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.05, 0.4), L = 56 * out(f * 3);
  frame(g, x, y + 5, p.a, function () { g.globalAlpha = a * 0.6; g.fillStyle = '#5a4a34'; g.fillRect(-L, -1.6, L, 3.2); g.globalAlpha = a; g.fillStyle = LE.shield; g.beginPath(); g.moveTo(-7, -3.4); g.quadraticCurveTo(5, -4.6, 8, 0); g.quadraticCurveTo(5, 4.6, -7, 3.4); g.fill(); g.fillStyle = '#e0c070'; g.fillRect(-5, -0.7, 10, 1.4); });
  g.globalAlpha = 1;
} });
function legolas(sid, big) {
  if (!DS.SKILLS[sid]) return; var B = DS.SKILLS[sid].beats;
  reg(sid, big, 'legolas', function (c) {
    var n = big ? 4 : 2, i, bx = -c.dx, by = -c.dy; c.gp = [];
    c.dim(B[1] + 0.8).castPose(LE.fl).pose('back', 0.08, 3).sfx('arrow');
    c.fx('legolas_skid', { x: c.ux, y: c.uy, a: c.ang + PI, dur: B[1] + 0.7 }); c.streak(big ? 8 : 5, c.ang, LE.glow, B[1] + 0.2, 0.18);
    for (i = 0; i < n; i++) { var k = (i + 1) * 0.55, s2 = (i % 2 ? 1 : -1) * (0.5 + i * 0.25); c.gp.push([(bx * k - by * s2) * 16, (by * k + bx * s2) * 16]); c.ghost(bx * k - by * s2, by * k + bx * s2, LE.fl, B[1] + 0.4, 0.55 - i * 0.08); }      // 미끄러지며 지난 자리마다 잔상
  }, function (c, i) {
    var gp = c.gp || [];
    c.hits(function (x, y, k, u) {
      c.fx('legolas_arrow', { x: c.ux, y: c.uy, ox: 0, oy: i ? 3 : -3, tid: u && u.id, lx: x, ly: y, d: k * 0.015, dur: 0.6 });
      if (gp[k]) c.fx('legolas_arrow', { x: c.ux, y: c.uy, ox: gp[k][0], oy: gp[k][1], tid: u && u.id, lx: x, ly: y, d: 0.03 + k * 0.02, dur: 0.6 });      // 잔상마다 한 대씩, 부채처럼 펼쳐진다
      c.spray(x, y - 0.3, [LE.glow, LE.fl, LE.silver], 3, c.ang, 0.6, { spd: 70, up: 10, life: 0.3, size: 2 });
    }, 5);
    c.sfx('arrow').light(c.ux, c.uy, 22, LE.glow, 0.45, 0.15); if (!c.calm) c.pose('back', 0.1, 3);
    if (i) { c.boom('slash').shake(big ? 0.22 : 0.14); c.hits(function (x, y) { c.ring(x, y, big ? 14 : 10, LE.silver, { dur: 0.35 }); }, 5); }
  });
}
legolas('w_legolas', false); legolas('w_legolas_x', true);

// ───────── 이시다 우류 · 빛의 화살 / 은령호작: 한 대가 갈라져 소나기로 ─────────
var UR = { blue: '#8fd8ff', deep: '#2a6ad8', pale: '#f0faff', silver: '#e0e8f4' };
// 빛으로 엮은 활: 둘레의 빛 알갱이가 모여 큰 활이 되고 시위가 당겨진다
X.kind('uryu_bow', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.06, 0.3), e = out(f * 3), R = (p.big ? 24 : 19) * e, i, c = p.big ? UR.silver : UR.blue;
  for (i = 0; i < (p.lean ? 6 : 12); i++) { var q = u01(f * 2.4 - hs(i, p.sd) * 0.6), an = hs(i + 4, p.sd) * PI * 2, r = (1 - q) * 30; g.globalAlpha = a * q; g.fillStyle = i % 2 ? c : UR.pale; g.fillRect(x + cos(an) * r - 0.6, y - 8 + sin(an) * r * 0.7 - 0.6, 1.4, 1.4); }
  frame(g, x + p.s * 5, y - 8, p.a, function () {
    g.globalAlpha = a * 0.35; g.fillStyle = UR.deep; g.beginPath(); g.moveTo(-3, -R - 4); g.quadraticCurveTo(R * 1.2, 0, -3, R + 4); g.quadraticCurveTo(R * 0.5, 0, -3, -R - 4); g.fill();
    g.globalAlpha = a; g.fillStyle = UR.deep; g.beginPath(); g.moveTo(0, -R); g.quadraticCurveTo(R, 0, 0, R); g.quadraticCurveTo(R * 0.6, 0, 0, -R); g.fill(); g.fillStyle = c; g.beginPath(); g.moveTo(0.6, -R + 1); g.quadraticCurveTo(R * 0.92, 0, 0.6, R - 1); g.quadraticCurveTo(R * 0.68, 0, 0.6, -R + 1); g.fill();
    g.fillStyle = UR.pale; g.fillRect((f < 0.3 ? -6 * e : 0) - 0.3, -R, 0.6, R * 2);
  });
  g.globalAlpha = 1;
} });
// 빛의 소나기: 맞은 이 위에서 한 대가 수십 갈래로 갈라져 둘레에 비스듬히 꽂힌다
X.kind('uryu_rain', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var n = p.lean ? (p.n >> 1) : p.n, i, sx = x - 8, sy = y - 40, c = p.c;
  if (f < 0.3) { g.globalAlpha = 1 - f / 0.3; g.fillStyle = c; hoop(g, sx, sy, 6 + f * 60, 4 + f * 36, 2); g.fillStyle = UR.pale; disc(g, sx, sy, 5 - f * 12, 5 - f * 12); g.fill(); }      // 갈라지는 자리
  for (i = 0; i < n; i++) {
    var t0 = 0.04 + hs(i, p.sd) * 0.5, q = (f - t0) / 0.14, gx = x + (hs(i + 7, p.sd) - 0.5) * p.R * 2, gy = y + 4 + (hs(i + 13, p.sd) - 0.5) * p.R * 0.8;
    if (q <= 0) continue;
    if (q < 1) { var px = sx + (gx - sx) * q, py = sy + (gy - sy) * q; frame(g, px, py, Math.atan2(gy - sy, gx - sx), function () { g.globalAlpha = 0.7; g.fillStyle = c; U.lens(g, -26, 5, 2.4); g.fill(); g.globalAlpha = 1; g.fillStyle = UR.pale; U.lens(g, -12, 6, 1.1); g.fill(); }); }
    else if (q < 4) { g.globalAlpha = 1 - (q - 1) / 3; g.fillStyle = c; g.fillRect(gx - 1, gy - 11, 2, 11); g.fillStyle = UR.pale; g.fillRect(gx - 0.5, gy - 11, 1, 4); g.fillRect(gx - 3, gy - 0.6, 6, 1.2); }      // 꽂혀 잠깐 선 빛살
  }
  g.globalAlpha = 1;
} });
function uryu(sid, big) {
  if (!DS.SKILLS[sid]) return; var col = big ? UR.silver : UR.blue;
  reg(sid, big, 'williamtell', function (c) {
    c.dim(1.4).castPose(col).sfx('runeTick');
    c.fx('uryu_bow', { x: c.ux, y: c.uy, s: c.dx < -0.01 ? -1 : 1, a: c.ang, big: big, lean: c.lite, dur: 1.1 });
  }, function (c) {
    var t = tgt(c);
    c.fx('beam', { x0: c.ux, y0: c.uy - 0.4, x1: t.x - 0.5, y1: t.y - 2.5, w: big ? 3.4 : 2.6, c: col, c2: UR.pale, dur: 0.25 });
    c.fx('uryu_rain', { x: t.x, y: t.y, n: big ? 34 : 24, R: big ? 34 : 26, c: col, lean: c.lite, dur: 1.1 });
    c.boom('iceShot').shake(big ? 0.26 : 0.16).stop(big ? 0.07 : 0.04).light(t.x, t.y, 36, col, 0.7, 0.6);
    c.fx('uf_slit', { x: t.x, y: t.y, tid: t.id, lx: t.x, ly: t.y, jx: 0, jy: -4, a: c.ang, len: big ? 46 : 34, w: 2.4, core: UR.deep, c: col, dur: 0.3 });
    c.at(0.35, function () { c.sfx('iceBreak').shake(big ? 0.2 : 0.12); c.ring(t.x, t.y, big ? 30 : 24, col, { dur: 0.5 }); });
    if (big) c.flash(UR.pale, 0.06);
  });
}
uryu('w_williamtell', false); uryu('w_williamtell_x', true);

// ───────── 주몽 · 신궁 / 하늘의 활: 해를 건 활, 열 칸을 꿰는 한 대 ─────────
var JU = { gold: '#ffd24a', hot: '#fff4c0', deep: '#a8601a', wood: '#7a4a22', sun: '#ff9a2a' };
// 끝까지 당긴 큰 활: 휜 활대 가운데 해가 걸린다. 놓으면 시위가 튕겨 돌아온다
X.kind('jumong_bow', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = 1 - u01((f - 0.36) / 0.53), R = p.big ? 26 : 20, pull = -12 * (1 - out(f * 9)), sr = (p.big ? 11 : 8) * (0.58 + 0.42 * out(f * 7)), i, k = V.calmN ? 0 : time;
  frame(g, x, y - 8, p.a, function () {
    for (i = 0; i < 8; i++) frame(g, 5, 0, k + i * PI / 4, function () { g.globalAlpha = a * 0.5; g.fillStyle = JU.gold; U.lens(g, sr + 2, sr + 10, 1.4); g.fill(); });
    g.globalAlpha = a * 0.35; g.fillStyle = JU.sun; disc(g, 5, 0, sr * 1.4, sr * 1.4); g.fill(); g.globalAlpha = a; g.fillStyle = JU.gold; disc(g, 5, 0, sr, sr); g.fill(); g.fillStyle = JU.hot; disc(g, 3.5, -1.5, sr * 0.5, sr * 0.5); g.fill();      // 활에 걸린 해
    g.fillStyle = JU.deep; g.beginPath(); g.moveTo(0, -R - 1); g.quadraticCurveTo(R * 1.1, 0, 0, R + 1); g.quadraticCurveTo(R * 0.8, 0, 0, -R - 1); g.fill(); g.fillStyle = JU.gold; g.beginPath(); g.moveTo(0.5, -R); g.quadraticCurveTo(R * 1.0, 0, 0.5, R); g.quadraticCurveTo(R * 0.86, 0, 0.5, -R); g.fill();
    g.fillStyle = JU.hot; g.beginPath(); g.moveTo(0, -R); g.lineTo(pull, 0); g.lineTo(0, R); g.lineTo(pull + 0.8, 0); g.closePath(); g.fill();
  });
  g.globalAlpha = 1;
} });
// 쏘는 순간에는 금빛 실 한 줄이 먼저 전장을 가른다. 화살촉 뒤로 맞힌 자리마다 깃이 펼쳐진다.
var quill = ['#ba4f17', '#ef8b19', '#ffdb4e', '#fff8c4'];
X.kind('jumong_arrow', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = f * p.dur, fly = u01(t / 0.16), L = 15 + (p.len - 15) * fly;
  var a = 1 - u01((f - 0.27) / 0.44), w = p.big ? 4.5 : 3, lean = p.lean || V.lite || V.calmN;
  frame(g, x, y - 5, p.a, function () {
    if (fly < 1) { g.globalAlpha = 1 - fly; g.fillStyle = JU.hot; U.lens(g, 4, p.len, 1.9); g.fill(); }
    if (a > 0) {
      g.globalAlpha = a * 0.32; g.fillStyle = JU.sun; U.lens(g, 0, L + 7, w * 2.4); g.fill();
      g.globalAlpha = a; g.fillStyle = JU.gold; U.lens(g, 0, L, w); g.fill(); g.fillStyle = JU.hot; U.lens(g, 5, L, w * 0.48); g.fill();
      g.fillStyle = JU.wood; g.fillRect(L - 21, -1, 16, 2);
      U.facet(g, 3, quill, L, 0, 10, 0, V.calmN ? 0 : fly, a);
    }
    for (var i = 0; i < p.marks.length; i++) {
      var px = p.marks[i], u = u01((t - 0.16 * (px - 15) / (p.len - 15)) / (p.big ? 0.78 : 0.54));
      if (u <= 0 || u >= 1) continue;
      var op = 1 - u * u, fan = out(u * 2.6), h = fan * (p.big ? 16 : 9);
      for (var s = -1; s <= 1; s += 2) {
        var angle = s * (0.18 + fan * 0.82), dx = px + 8 * u;
        g.save(); g.translate(dx, 0); g.rotate(angle);
        g.globalAlpha = op * 0.66; g.fillStyle = JU.hot; U.lens(g, 0, h * 1.46, 1.55, -s * 2); g.fill();
        U.facet(g, 0, quill, h * 0.96, 0, h * 0.7, -s * 0.14, lean ? 0 : s * u * 0.66, op);
        if (p.big && !lean) {
          // 표식에 남은 빛이 마지막에 바깥 깃으로 풀어진다.
          var b = out((u - 0.23) / 0.58);
          U.facet(g, 0, quill, h * (0.72 + b), -s * h * 0.46 * b, 7 * b, -s * b, u - 0.24, op);
        }
        g.restore();
      }
    }
  });
  g.globalAlpha = 1;
} });
function jumong(sid, big) {
  if (!DS.SKILLS[sid]) return;
  reg(sid, big, 'jumong', function (c) {
    c.dim(1.3).castPose(JU.gold).pose('back', 0.12, big ? 5 : 3).sfx('arrow');
    c.fx('jumong_bow', { x: c.ux + c.dx * 0.5, y: c.uy + c.dy * 0.5, a: c.ang, big: big, dur: 1.0 });
  }, function (c) {
    var a = c.ang, len = (c.S.len || 10) * 16, marks = [];
    c.hits(function (x, y) {
      var d = ((x - c.ux) * cos(a) + (y - c.uy) * sin(a)) * 16;
      if (d > 0 && d <= len + 1) marks.push(d);
    }, c.lite ? 4 : 8);
    c.fx('jumong_arrow', { x: c.ux, y: c.uy, a: a, len: len, marks: marks, big: big, lean: c.lite, dur: big ? 1.0 : 0.85 });
    c.boom('thunderBig').shake(big ? 0.3 : 0.2).stop(big ? 0.06 : 0.04).streak(big ? 10 : 6, a, JU.gold, 0.4, 0.22);
    c.hits(function (x, y) { c.spray(x, y - 0.3, [JU.gold, JU.hot, JU.deep], 4, a, 0.5, { spd: 120, up: 10, life: 0.35, size: 2 }); }, 6);
    c.fx('uf_scar', { x: c.ux + cos(a) * 0.6, y: c.uy + 0.3 + sin(a) * 0.6, a: a, len: len - 10, w: big ? 2.2 : 1.6, c: JU.gold, c2: JU.hot, grow: 0.25, dur: 1.8 });
    if (big) c.flash(JU.hot, 0.07).light(c.ux + cos(a) * 5, c.uy + sin(a) * 5, 44, JU.gold, 0.7, 0.4);
  });
  DS.SKFX[sid].numberDelay = function (v, from) {
    return 0.04 + 0.012 * min(10, Math.hypot(v.x - from[0], v.y - from[1]));
  };
}
jumong('w_jumong', false); jumong('w_jumong_x', true);
})();
