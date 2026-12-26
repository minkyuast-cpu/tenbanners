// 명품 필살기 (a): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   칼잡이 열 명. 저마다 실루엣이 하나씩: 조로 = 세 칼 풍차, 샹크스 = 붉은 날개, 이치고 = 우뚝 선 송곳니, 사스케 = 번개, 탄지로 = 물띠와 불띠,
//   요리이치 = 해, 렌고쿠 = 불의 왕관과 호랑이, 힘멜 = 꽃밭과 빛의 검, 무사시 = 먹, 김유신 = 갈라지는 산
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, u01 = U.u01, out = U.out, frame = U.frame, lens = U.lens, W = '#ffffff';
// ── 함께 쓰는 붓 ──
function poly(g, a) { g.beginPath(); g.moveTo(a[0], a[1]); for (var i = 2; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.closePath(); g.fill(); }
function lay(g, a, glow, rim, core, fn) { g.globalAlpha = a * 0.28; g.fillStyle = glow; fn(1.35); g.globalAlpha = a; g.fillStyle = rim; fn(1); g.fillStyle = core; fn(0.62); }      // 번짐 · 테 · 심지 세 겹. fn(굵기)
function open(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); c.a0 = c.ang; c.o = [c.ux, c.uy]; c.s = c.dx < -0.01 ? -1 : 1; c.t = null; return c; }
function on(c, d, s) { return [c.o[0] + cos(c.a0) * d - sin(c.a0) * (s || 0), c.o[1] + sin(c.a0) * d + cos(c.a0) * (s || 0)]; }      // 앞으로 d칸, 옆으로 s칸
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }

// ───────── 조로 · 세 칼 ─────────
var SO = ['#eef4ff', '#ff5a62', '#8f7bff'], SK = '#14121c';
function fang(g, r, w) { g.beginPath(); g.moveTo(3, -w * 0.4); g.quadraticCurveTo(r * 0.55, -w * 2.1, r, r * 0.2); g.quadraticCurveTo(r * 0.5, w * 0.5, 3, w); g.closePath(); g.fill(); }
// 자세: 두 손과 입, 칼 세 자루가 하나씩 뽑혀 부챗살로 선다
X.kind('soro_draw', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var i, q, a = X.env(f, 0.05, 0.12), L = p.big ? 40 : 30;
  for (i = 0; i < 3; i++) { q = out((f - i * 0.18) * 4); if (q <= 0) continue; frame(g, x + p.s * 2, y - 6 + i * 2, p.s > 0 ? [-0.95, -0.12, 0.7][i] : PI + [0.95, 0.12, -0.7][i], function () { lay(g, a, SO[i], SO[i], SK, function (m) { lens(g, 2, 2 + L * q, 2.6 * m, -3); g.fill(); }); g.globalAlpha = a * (1 - u01((f - i * 0.18 - 0.2) * 5)); g.fillStyle = W; g.fillRect(L * q - 4, -3, 7, 1.4); }); }
  g.globalAlpha = 1;
} });
// 풍차: 세 칼날이 돌며 앞으로 굴러간다
X.kind('soro_mill', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = X.env(f, 0.06, 0.16), d = p.len * X.ease(u01(f * 1.12)), rot = V.calmN ? f * 3 : el * 17, r = p.r * (0.7 + 0.3 * out(f * 4)), i, k;
  frame(g, x + cos(p.a) * d, y - 3 + sin(p.a) * d, 0, function () {
    g.globalAlpha = a * 0.22; g.fillStyle = SK; g.beginPath(); g.ellipse(0, 0, r * 1.02, r * 1.02, 0, 0, 7); g.fill();
    for (i = 0; i < 3; i++) for (k = p.lean ? 0 : 2; k >= 0; k--) { g.save(); g.rotate(rot + i * PI * 2 / 3 - k * 0.3); if (k) { g.globalAlpha = a * (0.34 - k * 0.1); g.fillStyle = SO[i]; fang(g, r * (1 - k * 0.05), r * 0.17); } else lay(g, a, SO[i], SO[i], SK, function (m) { fang(g, r * (0.86 + 0.14 * m), r * 0.17 * m); }); g.restore(); }
    g.globalAlpha = a; g.fillStyle = W; g.fillRect(-2, -2, 4, 4);
  }); g.globalAlpha = 1;
} });
// 세모 베기: 세 칼자국이 귀퉁이에서 엇갈려 세모를 남기고, 바깥으로 갈라진다
X.kind('soro_tri', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var i, q, w, r = p.r;
  for (i = 0; i < 3; i++) { q = out((f - i * 0.07) * 7); if (q <= 0) continue; w = p.w * (f < 0.45 ? 1 : 1 - (f - 0.45) / 0.55); frame(g, x, y - 4, i * PI * 2 / 3 + PI, function () { g.translate(0, r * 0.52 + (f > 0.4 ? (f - 0.4) * 16 : 0)); lay(g, 1, SO[i], f < 0.14 ? W : SO[i], SK, function (m) { lens(g, -r * 1.45, r * (-1.45 + 2.9 * q), w * m); g.fill(); }); }); }
  if (f < 0.4) { g.globalAlpha = 0.5 * (1 - f / 0.4); g.fillStyle = W; poly(g, [x, y - 4 - r, x + r * 0.87, y - 4 + r * 0.5, x - r * 0.87, y - 4 + r * 0.5]); }
  g.globalAlpha = 1;
} });
// 삼천세계: 길 전체에 나란한 세 줄. 위, 가운데, 아래가 한 박자씩
X.kind('soro_three', { L: 1, draw: function (g, p, f, time, V, x, y) {
  frame(g, x, y - 2, p.a, function () { for (var i = 0; i < 3; i++) { var q = (f - i * 0.07) / 0.1, w = p.w * (f < 0.42 ? 1 : 1 - (f - 0.42) / 0.58), j = [-1, 0, 1][i]; if (q <= 0) continue; g.save(); g.translate(0, j * 17); g.rotate(j * 0.09); lay(g, 1, SO[i], q < 1.6 ? W : SO[i], SK, function (m) { lens(g, -34, -34 + (p.len + 60) * out(q), w * m, j * 7); g.fill(); }); g.restore(); } });
  g.globalAlpha = 1;
} });
X.sound && X.sound('soroCut', function (tone, noise) { [0, 0.06, 0.12].forEach(function (d, i) { noise(0.06, 0.2, 4200 + i * 900, 0.9, d, 'highpass'); tone(700 - i * 120, 220, 0.1, 'triangle', 0.07, d); }); noise(0.3, 0.2, 500, 0.7, 0.14, 'lowpass'); }, 1.5);
function soro(sid, big) {
  var B = big ? [0.55, 0.69, 0.83, 0.97, 1.11, 1.62] : [0.4, 0.54, 0.68, 1.02], last0 = B.length - 1;
  if (!U.combo(sid, big ? { beats: B, w: [1, 1, 1, 1, 1, 4.2], k: 1.265, push: [5], desc: '세 칼을 풍차처럼 돌리며 직선 4칸을 다섯 번 베고, 나란한 세 칼로 가르며 달린다. 모두 더해 340%. 방어를 10초 동안 25% 낮추고 한 칸 밀어낸다. 이번에는 길을 맞게 들었다. 약점: 싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다.' }
    : { beats: B, w: [1, 1, 1, 3], k: 1.195, desc: '칼 세 자루로 직선 4칸을 세 번 베고, 세모로 엇갈려 가르며 달린다. 모두 더해 270%. 방어를 8초 동안 20% 낮춘다. 입에 문 칼이 제일 아프다. 약점: 싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다.' })) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'soro', own: 1,
    cast: function (c) {
      open(c).dim(B[last0] + 0.45).castPose(SO[1]).pose('sink', B[0], big ? 4 : 3).sfx('swoosh');
      c.fx('soro_draw', { x: c.ux, y: c.uy, s: c.s, big: big, dur: B[0] + 0.05 });
      [0.06, 0.16, 0.26].forEach(function (t, i) { c.at(t, function () { c.sfx('guard').light(c.ux, c.uy - 0.4, 18, SO[i], 0.5, 0.15); }); });
      if (big) c.at(B[4] + 0.14, function () { c.pose('back', 0.32, 7).sfx('swoosh').fx('soro_draw', { x: c.o[0], y: c.o[1], s: c.s, big: 1, dur: 0.36 }); });
    },
    beat: function (c, i, last) {
      var a = c.a0, m = on(c, 2.5), e = on(c, 4.4);
      if (!i) {
        c.sfx('whirl').shake(0.12).fx('soro_mill', { x: c.o[0], y: c.o[1], a: a, len: (big ? 4.4 : 3.6) * 16, r: big ? 36 : 25, lean: c.lite, dur: B[last0 - 1] - B[0] + 0.3 });
        if (!c.calm) c.lunge(cos(a), sin(a)).ghost(cos(a) * 0.5, sin(a) * 0.5, SO[2], 0.35, 0.4);
      }
      if (!last) {
        var q = on(c, 1 + i * (big ? 0.8 : 1.1)); c.sfx('slash').light(q[0], q[1], 26, SO[i % 3], 0.45, 0.12); if (big) c.shake(0.14);
        c.hits(function (x, y, k) { c.fx('uf_slit', { x: x, y: y, tid: c.ids[k], lx: x, ly: y, jx: 0, jy: -2, a: a + 0.6 + i * PI / 3, len: 24, w: 1.8, core: SK, c: SO[i % 3], dur: 0.18 }); }, big ? 2 : 3);
        c.spray(q[0], q[1], [W, SO[i % 3], '#8a7a58'], big ? 7 : 5, a + PI, 1.4, { spd: 70, up: 30, life: 0.35, size: 2 });
        return;
      }
      if (!c.calm) c.pose('back', 0.2, 6).lunge(cos(a), sin(a));
      if (big) c.fx('soro_three', { x: c.o[0], y: c.o[1], a: a, len: 100, w: 8, dur: 0.8 }), c.flash(W, 0.08).wash('#3a1830', 0.1, 0.9);
      else c.fx('soro_tri', { x: m[0], y: m[1], r: 24, w: 4.4, dur: 0.62 });
      c.boom('soroCut').shake(big ? 0.45 : 0.26).stop(big ? 0.09 : 0.06).light(m[0], m[1], 44, W, 0.7, 0.3);
      (big ? [-1, 0, 1] : [0]).forEach(function (j, k) { var s = on(c, 0.8, j * 0.95); c.fx('uf_scar', { x: s[0], y: s[1] + 0.3, a: a + j * 0.09, len: (big ? 6 : 4) * 16, w: big ? 2 : 1.7, c: SO[k], c2: W, grow: 0.2, dur: big ? 2.8 : 2 }); });
      c.spray(e[0], e[1], SO.concat(SK), big ? 18 : 10, a, 0.7, { spd: 140, up: 30, life: 0.5, size: 2 });
    } });
}
soro('w_soro', false); soro('w_soro_x', true);

// ───────── 샹크스 · 붉은 날개와 기세 ─────────
var SH = { red: '#e8283c', deep: '#5c0a18', gold: '#ffc85a', core: '#1a060c', pale: '#ffd9d2' };
function wing(g, a, span, k) {      // 깃 여섯 장의 날개 한 짝 (위로 펼친다). k = 펼친 만큼
  for (var i = 0; i < 6; i++) { var L = span * (1 - i * 0.12), an = -1.15 + i * 0.3 * k; g.save(); g.rotate(an); lay(g, a * (1 - i * 0.05), SH.red, i % 2 ? SH.red : SH.gold, SH.deep, function (m) { g.beginPath(); g.moveTo(0, -1.5 * m); g.quadraticCurveTo(L * 0.7, -5.5 * m, L * (0.9 + 0.1 * m), 1.5); g.quadraticCurveTo(L * 0.5, 4.5 * m, 0, 2 * m); g.closePath(); g.fill(); }); g.restore(); }
}
// 등 뒤로 날개가 펼쳐진다
X.kind('shanks_wings', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.1, 0.18), k = out(f * 2.6), b = V.calmN ? 0 : sin(f * 9) * 0.05;
  [1, -1].forEach(function (s) { g.save(); g.translate(x + s * 3, y - 5); g.scale(s, 1); g.rotate(b - 0.5 * (1 - k)); wing(g, a, p.r * (0.5 + 0.5 * k), k); g.restore(); }); g.globalAlpha = 1;
} });
// 내리꽂는 그리폰: 부리와 젖힌 두 날개
X.kind('shanks_dive', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.05, 0.25), d = p.len * X.ease(u01(f * 1.25)), h = 34 * (1 - u01(f * 2.2));
  frame(g, x + cos(p.a) * d, y - 5 - h + sin(p.a) * d, p.a, function () {
    U.sweep(g, -min(d, 54), -4, 1, 8, SH.deep, SH.red, a * 0.8, V.calmN ? 0 : Math.floor(f * 12), p.sd);
    [1, -1].forEach(function (s) { g.save(); g.scale(1, s); g.rotate(-1.75 + 0.2 * sin(f * 8)); wing(g, a, p.r, 0.7); g.restore(); });
    lay(g, a, SH.red, SH.red, SH.core, function (m) { poly(g, [22 * m + 4, 1, 6, -7 * m, -14, -3 * m, -14, 3 * m, 6, 7 * m]); });
    g.fillStyle = SH.gold; poly(g, [29, 2, 15, -4, 17, 4]); g.fillStyle = W; g.fillRect(9, -4, 3, 1.6);
  }); g.globalAlpha = 1;
} });
// 패왕의 기세: 소리 없이 번지는 물결과, 사방으로 갈라지는 검붉은 번개의 관
X.kind('shanks_haki', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.04, 0.3), el = f * p.dur, k = V.calmN ? 0 : Math.floor(el * 11), n = p.lean ? 6 : 10, i, j, q, r, an, L, P, pass;
  for (i = 0; i < 3; i++) { q = (el * 1.25 + i / 3) % 1; r = p.r * (0.2 + q * 1.05); g.globalAlpha = a * (1 - q) * 0.6; g.fillStyle = i % 2 ? SH.deep : SH.core; g.beginPath(); g.ellipse(x, y + 2, r, r * 0.62, 0, 0, 7); g.ellipse(x, y + 2, r * 0.78, r * 0.48, 0, 0, 7, true); g.fill(); }
  g.lineJoin = 'miter';
  for (pass = 0; pass < 2; pass++) { g.beginPath();
    for (i = 0; i < n; i++) { an = i / n * PI * 2 + hs(i, p.sd) * 0.4; L = p.r * out(f * 5) * (0.72 + hs(i + k * 13, p.sd) * 0.4); P = 0;
      g.moveTo(x + cos(an) * 9, y - 3 + sin(an) * 7);
      for (j = 1; j < 9; j++) { P = (hs(i * 9 + j + k * 31, p.sd) - 0.5) * 0.62 * (1.2 - j / 9); q = L * (j - (j % 3 === 2 ? 0.7 : 0)) / 8; g.lineTo(x + cos(an + P) * q, y - 3 + sin(an + P) * q * 0.72); }
    }
    g.globalAlpha = a; g.strokeStyle = pass ? SH.core : SH.red; g.lineWidth = pass ? 1.3 : 3.2; g.stroke(); }
  g.globalAlpha = 1;
} });
// 위에서 떨어지는 한 칼: 하늘에서 땅까지 세로로 선 초승달
X.kind('shanks_fall', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = out(f * 4.5), h = p.r, a = f < 0.5 ? 1 : (1 - f) / 0.5, t0 = -PI * 0.7, sw = 0.12 + PI * 1.02 * q, j;
  g.save(); g.translate(x - p.s * h * 0.55, y); g.scale(p.s, 1);
  lay(g, a, SH.red, f < 0.15 ? W : SH.red, SH.core, function (m) { g.beginPath(); for (j = 0; j <= 14; j++) g.lineTo(cos(t0 + sw * j / 14) * h, -4 + sin(t0 + sw * j / 14) * h); for (j = 14; j >= 0; j--) { var R = h * (1 - 0.34 * m * sin(PI * Math.pow(j / 14, 1.5))); g.lineTo(cos(t0 + sw * j / 14) * R, -4 + sin(t0 + sw * j / 14) * R); } g.closePath(); g.fill(); });
  g.restore(); g.globalAlpha = 1;
} });
X.kind('shanks_line', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 번쩍, 그리고 한참 뒤에야 벌어지는 붉은 한 줄
  frame(g, x, y - 3, p.a, function () { var L = p.len, w = f < 0.22 ? 1.1 : p.w * out((f - 0.22) * 6) * (f < 0.5 ? 1 : 1 - (f - 0.5) * 2); lay(g, 1, SH.red, f < 0.26 ? W : SH.red, f < 0.26 ? W : SH.core, function (m) { lens(g, -L * 0.5, -L * 0.5 + L * out(f * 9), w * m); g.fill(); }); });
  g.globalAlpha = 1;
} });
// 한 칼로 모인다: 사방으로 벌어진 다섯 궤적이 접히며, 머리 위로 치켜든 칼 한 줄이 된다
X.kind('shanks_gather', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = X.ease(u01(f * 1.6 - 0.15)), a = X.env(f, 0.08, 0.06), i, L = p.r * (0.75 + 0.25 * q);
  for (i = 0; i < 5; i++) { var o = (i - 2) * (1 - q), w = 7 - 3 * q; if (q >= 1 && i !== 2) continue; g.save(); g.translate(x, y - 4); g.rotate(p.a + o * 0.66); lay(g, a * (i === 2 ? 1 : 0.9 - 0.4 * q), SH.red, q >= 1 ? SH.pale : SH.red, SH.core, function (m) { var b = o * 13; g.beginPath(); g.moveTo(-8 * q, 0); g.quadraticCurveTo(L * 0.6, b - w * m, L, b * 0.4); g.quadraticCurveTo(L * 0.6, b + w * m * 0.7, -8 * q, 0); g.closePath(); g.fill(); }); g.restore(); }
  g.globalAlpha = 1;
} });
X.sound && X.sound('shanksHaki', function (tone, noise) { tone(58, 34, 0.5, 'sine', 0.24); noise(0.35, 0.16, 160, 0.8, 0, 'lowpass'); tone(1400, 300, 0.05, 'sawtooth', 0.03, 0.04); }, 1.5);
function shanks(sid, big) {
  var B = big ? [0.62, 0.78, 0.94, 1.1, 1.72] : [0.5, 0.68, 1.06], last0 = B.length - 1;
  if (!U.combo(sid, big ? { beats: B, w: [1, 1, 1, 1, 4.6], k: 1.23, desc: '눈빛만으로 바다가 조용해진다. 직선 5칸을 기세로 네 번 짓누르고, 달려들어 한 칼로 벤다. 모두 더해 310%, 게이지를 50 깎는다. 둘레 3칸 아군의 공격 +30% (14초). 약점: 보스나 강한 적 앞에서 세고, 시시한 상대에게는 약하다.' }
    : { beats: B, w: [1, 1, 2.6], k: 1.14, desc: '한 팔로 칼을 들고 그리폰처럼 직선 4칸을 두 번 덮친 뒤 내려친다. 모두 더해 250%, 게이지를 40 깎는다. 다 달린 뒤 둘레 2칸 아군의 공격 +20% (12초). 약점: 보스나 강한 적 앞에서 세고, 시시한 상대에게는 약하다.' })) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'shanks', own: 1,
    cast: function (c) {
      open(c).dim(B[last0] + 0.45).castPose(SH.red).pose('rise', B[0], big ? 5 : 4).sfx(big ? 'dark' : 'leap');
      if (!big) c.fx('shanks_wings', { x: c.ux, y: c.uy, r: 38, dur: B[0] + 0.12 });
      else { c.light(c.ux, c.uy - 0.5, 40, SH.red, 0.5, B[0]).ring(c.ux, c.uy, 40, SH.red, { inv: 1, dur: B[0] }); c.at(0.38, function () { c.fx('star', { x: c.ux + c.s * 0.2, y: c.uy - 0.55, s: 9, c: SH.pale, dur: 0.24 }); c.sfx('guard'); }); c.at(1.24, function () { c.fx('shanks_gather', { x: c.o[0], y: c.o[1], a: -PI / 2 - c.s * 0.3, r: 66, dur: 0.52 }); c.pose('back', 0.44, 8).sfx('swoosh'); }); }
    },
    beat: function (c, i, last) {
      var a = c.a0, m = on(c, big ? 2.6 : 2.2), e = on(c, big ? 4.6 : 3.6);
      if (!i) {
        if (big) { c.fx('shanks_haki', { x: c.o[0], y: c.o[1], r: 92, lean: c.lite, dur: 0.86 }); c.wash(SH.deep, 0.1, 0.9); }
        else { c.fx('shanks_dive', { x: c.o[0], y: c.o[1], a: a, len: 62, r: 34, dur: 0.44 }); c.sfx('swoosh'); if (!c.calm) c.lunge(cos(a), sin(a)); }
      }
      if (!last) {
        if (big) c.sfx('shanksHaki').shake(0.24); else c.sfx('slash').shake(0.14);
        c.hits(function (x, y) { c.burst(x, y - 0.2, [SH.red, SH.core, SH.gold], big ? 3 : 4, { spd: 55, up: 34, life: 0.4, size: 2 }); if (big) c.fx('stain', { x: x, y: y + 0.3, r: 9, c: SH.deep, c2: SH.red, dur: 0.5 }); }, big && i ? 1 : 3);
        return;
      }
      if (!c.calm) c.pose('back', 0.2, 7).lunge(cos(a), sin(a)).ghost(cos(a), sin(a), SH.red, 0.4, 0.5);
      if (big) { c.fx('shanks_line', { x: m[0], y: m[1], a: a - c.s * 0.16, len: 190, w: 9, dur: 0.95 }); c.flash(SH.pale, 0.1).streak(8, a, SH.red, 0.4, 0.25); }
      else c.fx('shanks_fall', { x: e[0], y: e[1], s: c.s, r: 44, dur: 0.5 });
      c.boom(big ? 'yoruCut' : 'quakeHit').shake(big ? 0.45 : 0.3).stop(big ? 0.09 : 0.06).light(big ? m[0] : e[0], big ? m[1] : e[1], 44, SH.gold, 0.7, 0.3);
      c.fx('crack', { x: e[0], y: e[1] + 0.3, r: big ? 26 : 22, n: 7, c: SH.red, dur: 2 });
      c.fx('uf_scar', { x: c.o[0] + cos(a) * 0.6, y: c.o[1] + 0.35 + sin(a) * 0.6, a: a - (big ? c.s * 0.16 : 0), len: (big ? 7 : 4) * 16, w: 2.2, c: SH.red, c2: SH.gold, grow: 0.15, dur: 2.4 });
      c.spray(e[0], e[1], [SH.red, SH.gold, SH.core], big ? 16 : 12, a, 0.9, { spd: 130, up: 46, life: 0.55, size: 2 });
      c.at(0.3, function () { c.ring(c.v ? c.v.x : c.ux, c.v ? c.v.y : c.uy, big ? 52 : 36, SH.gold, { dur: 0.5, rise: 6 }).sfx('buff'); });
    } });
}
shanks('w_shanks', false); shanks('w_shanks_x', true);

// ───────── 이치고 · 우뚝 선 송곳니 ─────────
var IC = [{ core: '#f4fbff', rim: '#4aa8ff', glow: '#1c5cc8', pale: '#cfeaff' }, { core: '#0c070d', rim: '#ff2f44', glow: '#7a0818', pale: '#ffc2c8' }];
function flameBack(g, r, w, k, sd) {      // 앞은 매끈한 초승달, 뒤는 타오르는 혀
  var i, n = 6, y, b, z; g.beginPath(); g.moveTo(-w * 0.9, -r); g.quadraticCurveTo(w * 1.9, 0, -w * 0.9, r);
  for (i = n; i > 0; i--) { y = -r + 2 * r * (i - 0.5) / n; b = 1 - Math.pow(y / r, 2); z = -w * (0.7 + b * (0.5 + 2.6 * hs(i + k * 17, sd))); g.quadraticCurveTo(z * 0.35, y + r / n * 0.4, z, y * 0.72); g.quadraticCurveTo(z * 0.3, y * 0.9, i > 1 ? -w * (0.55 - b * 0.55) : -w * 0.9, y - r / n); }
  g.closePath(); g.fill();
}
// 칼과 몸을 감고 솟는 기운
X.kind('ichigo_aura', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var C = IC[p.b], a = X.env(f, 0.12, 0.15), k = V.calmN ? 0 : Math.floor(f * p.dur * 18), up = out(f * 2), H = p.h * up;
  function tongue(m) { g.beginPath(); g.moveTo(-8 * m, 3); for (var i = 0; i < 9; i++) { var e = sin(PI * (0.1 + i * 0.1)), z = (-15 + i * 3.75) * m; g.quadraticCurveTo(z - 1, -H * e * 0.2, z * (i % 2 ? 1 : 0.8), -H * e * (i % 2 ? 0.75 + 0.35 * hs(i + k * 9, p.sd) : 0.42) * m); } g.quadraticCurveTo(15 * m, -4, 8 * m, 3); g.quadraticCurveTo(0, 9 * m, -8 * m, 3); g.closePath(); g.fill(); }
  g.save(); g.translate(x, y); g.globalAlpha = a * 0.3; g.fillStyle = C.glow; tongue(1.35); g.globalAlpha = a * 0.62; g.fillStyle = C.rim; tongue(1); g.globalAlpha = a * 0.42; g.fillStyle = C.core; tongue(0.55);
  if (!p.no) { g.rotate(p.s * (0.15 + (f > 0.88 ? (f - 0.88) * 13 : 0))); g.globalAlpha = a; g.fillStyle = C.rim; g.fillRect(-3, -14 - 30 * up, 6, 30 * up); g.fillStyle = p.b ? '#15101a' : '#dfe8f2'; poly(g, [-2.2, -14, -2.2, -14 - 28 * up, 2.4, -18 - 32 * up, 2.4, -14]); }
  g.restore(); g.globalAlpha = 1;
} });
// 땅을 가르며 나아가는, 사람 키 두 배의 송곳니
X.kind('ichigo_fang', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var C = IC[p.b], el = f * p.dur, a = X.env(f, 0.05, 0.16), d = 8 + p.len * u01(f * 1.1), k = V.calmN ? 0 : Math.floor(el * 20), r = p.r * (0.55 + 0.45 * out(f * 5)), i;
  frame(g, x + cos(p.a) * d, y - 6 + sin(p.a) * d, p.a, function () {
    for (i = p.lean ? 0 : 2; i > 0; i--) { g.save(); g.translate(-i * 15, 0); g.globalAlpha = a * (0.4 - i * 0.12); g.fillStyle = C.glow; flameBack(g, r * (1 - i * 0.12), p.w, k + i, p.sd); g.restore(); }
    g.globalAlpha = a * 0.28; g.fillStyle = C.rim; flameBack(g, r * 1.14, p.w * 1.35, k, p.sd); g.globalAlpha = a; g.fillStyle = C.rim; flameBack(g, r, p.w, k, p.sd); g.save(); g.translate(-1.5, 0); g.fillStyle = C.core; flameBack(g, r * 0.88, p.w * 0.68, k, p.sd); g.restore();
  }); g.globalAlpha = 1;
} });
// 검은 턱: 위아래에서 송곳니가 맞물린다
X.kind('ichigo_jaw', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var C = IC[1], q = f < 0.2 ? f / 0.2 : 1, gap = 46 * (1 - q * q) - 3, a = f < 0.5 ? X.env(f, 0.06, 0.01) : (1 - f) * 2, L = p.len, n = 5, i;
  frame(g, x, y - 4, p.a, function () {
    [-1, 1].forEach(function (s) { g.save(); g.scale(1, s); g.translate(s > 0 ? L / n / 2 : 0, gap + (f > 0.5 ? (f - 0.5) * 20 : 0));
      lay(g, a, C.glow, f > 0.18 && f < 0.27 ? W : C.rim, C.core, function (m) { g.beginPath(); g.moveTo(-L / 2, 24); for (i = 0; i < n; i++) { var X0 = -L / 2 + L * i / n, w = L / n, h = (i % 2 ? 6 : -8) + (1 - m) * 16; g.lineTo(X0 + w * 0.1, 20 + (1 - m) * 6); g.quadraticCurveTo(X0 + w * 0.32, 8, X0 + w * 0.62, h - 6); g.quadraticCurveTo(X0 + w * 0.72, 10, X0 + w * 0.9, 20 + (1 - m) * 6); } g.lineTo(L / 2, 24); g.quadraticCurveTo(0, 38 - (1 - m) * 20, -L / 2, 24); g.closePath(); g.fill(); });
      g.restore(); });
  }); g.globalAlpha = 1;
} });
X.sound && X.sound('ichigoRoar', function (tone, noise) { noise(0.4, 0.26, 700, 0.6, 0, 'lowpass'); tone(210, 60, 0.4, 'sawtooth', 0.1); noise(0.12, 0.16, 3600, 0.8, 0, 'highpass'); }, 1.5);
function ichigo(sid, big) {
  var B = big ? [0.6, 0.76, 0.92, 1.08, 1.66] : [0.5, 0.66, 0.82, 1.0], last0 = B.length - 1, C = IC[big ? 1 : 0];
  if (!U.combo(sid, big ? { beats: B, w: [1, 1, 1, 1, 4], k: 1.25, desc: '검은 초승달이 직선 5칸을 네 번 긁고 지나간 뒤, 송곳니처럼 맞물린다. 모두 더해 280%. 6초 동안 나를 노리게 하고 둘레 3칸 아군에게 공격의 120%만큼 보호막. 약점: 체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다.' }
    : { beats: B, w: [1, 1, 1, 2.2], k: 1.24, desc: '칼끝에서 초승달 꼴 칼바람을 날려 직선 5칸을 네 번 벤다. 모두 더해 220%. 5초 동안 나를 노리게 하고, 둘레 2칸 아군에게 공격의 80%만큼 보호막. 약점: 체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다.' })) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'ichigo', own: 1,
    cast: function (c) {
      open(c).dim(B[last0] + 0.45).castPose(C.rim).pose('back', B[0], big ? 6 : 5).sfx('charge');
      c.fx('ichigo_aura', { x: c.ux, y: c.uy, s: c.s, b: big ? 1 : 0, h: big ? 62 : 44, dur: B[0] + 0.05 });
      c.light(c.ux, c.uy - 0.6, 38, C.rim, 0.5, B[0]);
      if (big) c.at(1.24, function () { c.pose('hop', 0.42, 8).sfx('swoosh').fx('ichigo_aura', { x: c.o[0], y: c.o[1], s: c.s, b: 1, h: 46, dur: 0.42 }); });
    },
    beat: function (c, i, last) {
      var a = c.a0, m = on(c, 3), e = on(c, 5), q = on(c, 1 + i * 1.25);
      if (!i) {
        c.fx('ichigo_fang', { x: c.o[0], y: c.o[1], a: a, b: big ? 1 : 0, len: 86, r: big ? 48 : 36, w: big ? 17 : 13, lean: c.lite, dur: (big ? B[3] : B[3]) - B[0] + 0.16 });
        c.fx('uf_scar', { x: c.o[0] + cos(a) * 0.6, y: c.o[1] + 0.35 + sin(a) * 0.6, a: a, len: 84, w: big ? 2.8 : 2, c: C.rim, c2: C.pale, grow: B[3] - B[0], dur: 2.6 });
        c.sfx('ichigoRoar'); if (!c.calm) c.lunge(cos(a), sin(a));
      }
      if (!last) { c.sfx('slash').shake(big ? 0.18 : 0.12).light(q[0], q[1], 32, C.rim, 0.5, 0.14).burst(q[0], q[1] + 0.2, ['#5a4a3a', C.rim, C.pale], big ? 8 : 6, { spd: 46, up: 70, life: 0.5, grav: 150, size: 2 }); return; }
      if (big) { c.fx('ichigo_jaw', { x: m[0], y: m[1], a: a, len: 96, dur: 0.72 }); c.at(0.17, function () { c.boom('ichigoRoar').flash(C.pale, 0.1).shake(0.45).wash(C.glow, 0.1, 0.8).light(m[0], m[1], 44, C.rim, 0.8, 0.35).fx('crack', { x: m[0], y: m[1] + 0.3, r: 30, n: 8, c: C.rim, dur: 2 }); c.spray(m[0], m[1], [C.core, C.rim, C.pale], 18, -PI / 2, 2.6, { spd: 130, up: 40, life: 0.55, size: 2 }); }); c.stop(0.09); }
      else { c.boom('ichigoRoar').shake(0.3).stop(0.06).light(e[0], e[1], 36, C.pale, 0.7, 0.3).fx('ichigo_aura', { x: e[0], y: e[1], s: c.s, b: 0, no: 1, h: 72, dur: 0.5 }); c.spray(e[0], e[1], [W, C.rim, C.pale], 12, a, 1, { spd: 120, up: 46, life: 0.5, size: 2 }); }
      c.at(0.26, function () { c.ring(c.o[0], c.o[1], big ? 54 : 38, C.pale, { dur: 0.5, rise: 5 }).sfx('shield'); });
    } });
}
ichigo('w_ichigo', false); ichigo('w_ichigo_x', true);

// ───────── 사스케 · 손에 쥔 번개, 하늘의 짐승 ─────────
var SA = { rim: '#58b8ff', pale: '#e9f8ff', core: '#ffffff', deep: '#1b2c74', night: '#1a1c34', red: '#ff3a48' };
function jag(g, x0, y0, x1, y1, w0, w1, n, amp, k, sd) {      // 굵기가 있는 번개 한 줄기
  var i, q, j, nx = y0 - y1, ny = x1 - x0, l = Math.sqrt(nx * nx + ny * ny) || 1, P = []; nx /= l; ny /= l;
  for (i = 0; i <= n; i++) { q = i / n; j = i && i < n ? (hs(i + k * 19, sd) - 0.5) * 2 * amp : 0; P.push([x0 + (x1 - x0) * q + nx * j, y0 + (y1 - y0) * q + ny * j, w0 + (w1 - w0) * q]); }
  g.beginPath(); for (i = 0; i <= n; i++) g.lineTo(P[i][0] + nx * P[i][2], P[i][1] + ny * P[i][2]); for (i = n; i >= 0; i--) g.lineTo(P[i][0] - nx * P[i][2], P[i][1] - ny * P[i][2]); g.closePath(); g.fill();
}
function volt(g, a, x0, y0, x1, y1, w0, w1, n, amp, k, sd) { lay(g, a, SA.rim, SA.rim, SA.core, function (m) { jag(g, x0, y0, x1, y1, w0 * m, w1 * m, n, amp, k, sd); }); }
// 치도리: 손끝에서 적의 등 뒤까지 꿰뚫는 번개 창, 둘레로 새처럼 튀는 가지
X.kind('sasuke_spear', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = U.follow(V, p), el = f * p.dur, k = V.calmN ? 0 : Math.floor(el * 22), a = X.env(f, 0.02, 0.4), dx = t[0] - x, dy = t[1] - y + 3, D = Math.sqrt(dx * dx + dy * dy), an = Math.atan2(dy, dx), go = out((el - p.w) * 9), i, q, r;
  frame(g, x, y - 3, an, function () {
    if (go <= 0) go = 0;
    var L = 9 + (D + 26) * go;
    if (go) { g.globalAlpha = a * 0.3; g.fillStyle = SA.deep; lens(g, 0, L + 10, 15); g.fill(); volt(g, a, 6, 0, L, 0, 3, go < 1 ? 8 : 1, 8, 5, k, p.sd); volt(g, a * 0.8, 6, 0, L * 0.92, 0, 1.4, 0.4, 9, 11, k + 5, p.sd); }
    q = go ? D + 2 : 9; r = go ? 17 : 13 * out(el * 9);
    for (i = 0; i < (p.lean ? 4 : 8); i++) { var b = i * PI / 4 + hs(i + k * 7, p.sd) * 0.7, l = r * (0.7 + hs(i + k * 3, p.sd + 4) * 0.9); volt(g, a, q + cos(b) * 3, sin(b) * 3, q + cos(b) * l, sin(b) * l, 1.5, 0.3, 4, 3, k + i, p.sd + i); }
    g.globalAlpha = a; g.fillStyle = SA.rim; g.beginPath(); g.arc(q, 0, 6.5, 0, 7); g.fill(); g.fillStyle = W; g.beginPath(); g.arc(q, 0, 4, 0, 7); g.fill();
  }); g.globalAlpha = 1;
} });
// 칼을 타고 흐르는 번개
X.kind('sasuke_cut', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), k = V.calmN ? 0 : Math.floor(f * p.dur * 20), L = p.len, w = f < 0.35 ? 1 : 1 - (f - 0.35) / 0.65;
  frame(g, t[0], t[1] - 2, p.a, function () { lay(g, 1, SA.rim, f < 0.12 ? W : SA.pale, SA.deep, function (m) { lens(g, -L / 2, -L / 2 + L * out(f * 8), p.w * w * m, -4); g.fill(); }); if (f > 0.08) volt(g, w, -L * 0.5, -3, L * 0.5, -3, 1.2, 1.2, 11, 6, k, p.sd); });
  g.globalAlpha = 1;
} });
// 먹구름: 맞는 이의 머리 위로 몰려든다
X.kind('sasuke_sky', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.12, 0.3), i, q, k = V.calmN ? 0 : Math.floor(f * p.dur * 9);
  [[SA.night, 1.18, 0.85], [k % 3 === 1 ? '#4c5a9c' : '#343a62', 1, 0.95], ['#23264a', 0.7, 1]].forEach(function (L, z) { g.globalAlpha = a * L[2]; g.fillStyle = L[0]; g.beginPath(); for (i = 0; i < 9; i++) { q = (i - 4) * 14; var d = (1 - out(f * 5)) * (i - 4) * 16; g.moveTo(x + q + d + 20, y - 46); g.ellipse(x + q + d + sin(f * 3 + i) * 2, y - 46 - (4 - Math.abs(i - 4)) * 2.4 + z * 2, 17 * L[1] * (0.8 + hs(i, 3) * 0.5), 9 * L[1], 0, 0, 7); } g.fill(); });
  g.globalAlpha = 1;
} });
var BEAST = [[-12, -13, 4, -17, 15, -14, 33, -7, 34, -3, 27, -4, 25, 4, 21, -3, 15, -2, 12, 3, 9, -1, -4, 0], [-6, 1, 8, 5, 11, 1, 15, 6, 21, 7, 23, 2, 26, 8, 30, 9, 27, 14, 10, 16, -12, 12], [-8, -14, -40, -30, -18, -13, -46, -12, -20, -3, -44, 6, -18, 6, -34, 20, -8, 13]];
// 기린: 구름에서 떨어지는 번개의 짐승. 땅을 물고 터진다
X.kind('sasuke_beast', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), el = f * p.dur, q = u01(el / 0.13), hy = -66 + 58 * q * q, a = f < 0.55 ? 1 : (1 - f) / 0.45, k = V.calmN ? 0 : Math.floor(el * 20), i, S = p.s * (1 + (f > 0.55 ? (f - 0.55) * 0.8 : 0));
  g.save(); g.translate(t[0], t[1] + 4);
  var hx = p.dx * -hy / 60; volt(g, a, p.dx * 2.6, -84, hx + p.dx, hy - 26, 2.4, 5.5, 6, 11, k, p.sd); volt(g, a * 0.7, p.dx * 1.3, -80, hx, hy - 6, 1.6, 0.8, 7, 13, k + 3, p.sd);
  g.save(); g.translate(hx + p.dx * 0.5, hy - 15 * S); g.rotate(PI / 2 + p.tilt); g.scale(S, S * p.flip);
  function jaw(fn) { g.save(); g.translate(-6, 6); g.rotate(q < 1 ? 0.5 : 0.24); fn(); g.restore(); }
  g.globalAlpha = a; g.fillStyle = SA.deep; g.save(); g.scale(1.1, 1.14); poly(g, BEAST[2]); poly(g, BEAST[0]); jaw(function () { poly(g, BEAST[1]); }); g.restore(); poly(g, [-8, -4, 26, -4, 22, 14, -8, 14]);
  g.fillStyle = SA.rim; poly(g, BEAST[2]); poly(g, BEAST[0]); jaw(function () { poly(g, BEAST[1]); });
  g.fillStyle = SA.pale; g.save(); g.translate(3, -1); g.scale(0.8, 0.7); poly(g, BEAST[0]); g.restore(); jaw(function () { g.save(); g.translate(2, 4); g.scale(0.82, 0.56); poly(g, BEAST[1]); g.restore(); }); g.fillStyle = W; poly(g, [-10, -10, -33, -23, -16, -9]); poly(g, [-10, -5, -38, -10, -16, -1]); poly(g, [-10, 7, -29, 15, -9, 11]);
  g.fillStyle = SA.night; poly(g, [3, -13, 17, -9, 7, -6]); g.fillStyle = SA.red; g.fillRect(7, -10.6, 4, 2.4); g.fillStyle = SA.deep; g.fillRect(28, -6.4, 2.4, 1.4); g.restore();
  if (q >= 1) for (i = 0; i < (p.lean ? 4 : 7); i++) { var b = i * PI * 2 / 7 + 0.3, l = 52 * out((el - 0.13) * 6); volt(g, a, cos(b) * 6, sin(b) * 3, cos(b) * l, sin(b) * l * 0.55, 2.6, 0.4, 6, 6, k + i, p.sd + i); }
  g.restore(); g.globalAlpha = 1;
} });
X.sound && X.sound('sasukeBirds', function (tone, noise) { for (var i = 0; i < 6; i++) { tone(1500 + (i % 3) * 260, 1900 - (i % 2) * 500, 0.03, 'square', 0.03, i * 0.035); noise(0.03, 0.12, 4200, 1.2, i * 0.035, 'bandpass'); } }, 1.4);
function sasuke(sid, big) {
  X.reg(sid, { tier: big ? 5 : 4, guest: 'sasuke', own: 1,
    cast: function (c) {
      var t = tgt(open(c)), id = c.S.tg === 'enemy' && c.tid != null ? c.tid : null; c.dim(big ? 1.4 : 1.1).castPose(SA.rim).sfx('sasukeBirds').light(c.ux, c.uy - 0.2, 36, SA.rim, 0.7, 0.4);
      if (big) { c.wash(SA.deep, 0.1, 1.2); c.fx('sasuke_sky', { x: t.x, y: t.y, dur: 1.35 }); c.pose('rise', 0.4, 4); c.fx('star', { x: c.ux + c.s * 0.15, y: c.uy - 0.5, s: 7, c: SA.red, dur: 0.3 }); }
      else { c.pose('back', 0.17, 6); c.fx('sasuke_spear', { x: c.ux, y: c.uy, tid: id, lx: t.x, ly: t.y, w: 0.15, lean: c.lite, dur: 0.62 }); }
    },
    beat: function (c, i, last) {
      var t = tgt(c), a = c.a0;
      if (!last) {
        if (big) { c.fx('zap', { x0: t.x + 0.3, y0: t.y, x1: t.x, y1: t.y, h0: 64, h1: 0, w: 3, jit: 7, fork: 2, c: SA.rim, dur: 0.2, x: t.x, y: t.y }); c.sfx('zap').shake(0.2).light(t.x, t.y, 40, SA.pale, 0.7, 0.2); c.at(0.11, function () { var p = c.pos(t.id) || [t.x, t.y]; c.fx('sasuke_beast', { x: p[0], y: p[1], tid: t.id, lx: p[0], ly: p[1], s: 1.2, dx: c.s * -24, tilt: c.s * -0.85, flip: c.s, lean: c.lite, dur: 0.76 }); }); }
        else { if (!c.calm) c.lunge(cos(a), sin(a)).ghost(-cos(a) * 0.4, -sin(a) * 0.4, SA.rim, 0.35, 0.5); c.sfx('zap').shake(0.16).stop(0.04).light(t.x, t.y, 36, SA.pale, 0.7, 0.2); c.spray(t.x, t.y - 0.2, [SA.rim, SA.pale, W], 12, a, 0.8, { spd: 130, up: 20, life: 0.35, size: 2 }); }
        return;
      }
      c.boom(big ? 'thunderBig' : 'yoruCut').shake(big ? 0.45 : 0.28).stop(big ? 0.09 : 0.06).light(t.x, t.y, 44, SA.pale, 0.85, 0.35);
      c.fx('crack', { x: t.x, y: t.y + 0.3, r: big ? 34 : 18, n: big ? 9 : 6, c: SA.rim, dur: 2.2 });
      if (big) { c.flash(SA.pale, 0.1).ring(t.x, t.y + 0.2, 58, SA.rim, { dur: 0.45, w: 3 }); c.fx('stain', { x: t.x, y: t.y + 0.3, r: 26, c: '#15162a', c2: SA.rim, dur: 2.6 }); c.spray(t.x, t.y, [SA.rim, SA.pale, W, SA.night], 22, -PI / 2, 2.8, { spd: 130, up: 50, life: 0.55, size: 2 }); }
      else { if (!c.calm) c.lunge(cos(a), sin(a)); c.fx('sasuke_cut', { x: t.x, y: t.y, tid: t.id, lx: t.x, ly: t.y, a: a - c.s * 0.85, len: 78, w: 4.6, dur: 0.6 }); c.spray(t.x, t.y - 0.2, [SA.rim, SA.pale, SA.deep], 12, a - c.s * 0.85, 0.5, { spd: 130, up: 16, life: 0.45, size: 2 }); }
    } });
}
sasuke('w_sasuke', false); sasuke('w_sasuke_x', true);

// ───────── 탄지로 · 흐르는 띠 ─────────
var TA = [{ deep: '#123a78', rim: '#2f86e0', mid: '#8fd4ff', pale: '#f4fcff' }, { deep: '#7a1408', rim: '#ff5a1e', mid: '#ffb63c', pale: '#fff3c4' }];
// 쓴 이의 칼끝에서 나와 맞은 이를 휘감는 띠. 물이면 앞머리에 물마루, 불이면 용머리
X.kind('tanjiro_band', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = U.follow(V, p), el = f * p.dur, C = TA[p.b], N = p.lean ? 20 : 34, cx = x - t[0], cy = y - t[1], ai = Math.atan2(cy / 0.6, cx), R = p.r, i, q, pts = [], a = f < 0.82 ? 1 : (1 - f) / 0.18;
  var s1 = el < 0.15 ? el * 2 : min(1, 0.3 + (el - 0.15) / 0.4 * 0.7), s0 = u01((el - (p.b ? 0.5 : 0.42)) / (p.b ? 0.75 : 0.55)), fl = V.calmN ? 0 : el * 14;
  function at(v) { var u, r, an; if (v < 0.3) { u = v / 0.3; return [cx + (cos(ai) * R - cx) * u, cy + (sin(ai) * R * 0.6 - cy) * u - sin(u * PI) * 13]; } u = (v - 0.3) / 0.7; an = ai + p.sp * u * PI * 2 * p.turn; r = R * (1 - 0.18 * u); if (p.b) return [sin(an - ai + 0.0001) * r * 1.25 * p.sp + cos(ai) * R * (1 - u01(u * 6)), sin((an - ai) * 2) * r * 0.5 + sin(ai) * R * 0.6 * (1 - u01(u * 6)) - u * 8]; return [cos(an) * r, sin(an) * r * 0.6 - u * 10]; }
  if (s1 - s0 < 0.02) return;
  for (i = 0; i <= N; i++) { q = s0 + (s1 - s0) * i / N; var A = at(q), B = at(q + 0.01), nx = A[1] - B[1], ny = B[0] - A[0], l = Math.sqrt(nx * nx + ny * ny) || 1, w = p.w * Math.pow(sin(PI * (0.04 + 0.8 * i / N)), 0.7) * (1 + 0.12 * sin(i * 0.9 - fl)); pts.push([A[0], A[1], nx / l * w, ny / l * w]); }
  function band(u, v, z) { g.beginPath(); for (i = 0; i <= N; i++) g.lineTo(pts[i][0] + pts[i][2] * u * (z && i % 2 ? 1.15 + 0.65 * hs(i + Math.floor(fl), p.sd) : 1), pts[i][1] + pts[i][3] * u * (z && i % 2 ? 1.15 + 0.65 * hs(i + Math.floor(fl), p.sd) : 1)); for (i = N; i >= 0; i--) g.lineTo(pts[i][0] + pts[i][2] * v, pts[i][1] + pts[i][3] * v); g.closePath(); g.fill(); }
  g.save(); g.translate(t[0], t[1] - 2);
  g.globalAlpha = a * 0.3; g.fillStyle = C.rim; band(1.5, -1.5); g.globalAlpha = a; g.fillStyle = p.b ? C.mid : C.pale; band(1.12, -1.1, p.b); g.fillStyle = C.deep; band(0.92, -0.95); g.fillStyle = C.rim; band(0.78, -0.55); g.fillStyle = C.mid; band(0.5, 0.18); band(-0.1, -0.3); g.fillStyle = C.pale; band(0.8, 0.66);
  var h = pts[N], hb = pts[N - 2], an = Math.atan2(h[1] - hb[1], h[0] - hb[0]);
  g.save(); g.translate(h[0], h[1]); g.rotate(an);
  if (p.b) { g.scale(0.62, 0.62 * (cos(an) < 0 ? -1 : 1)); g.fillStyle = C.deep; g.save(); g.scale(1.14, 1.2); BEAST.forEach(function (b) { poly(g, b); }); g.restore(); g.fillStyle = C.rim; BEAST.forEach(function (b) { poly(g, b); }); g.fillStyle = C.mid; g.save(); g.scale(0.7, 0.62); BEAST.forEach(function (b) { poly(g, b); }); g.restore(); g.fillStyle = W; g.fillRect(7, -10, 5, 3); }
  else for (i = 0; i < 5; i++) { q = -1.2 + i * 0.6; g.fillStyle = i % 2 ? C.mid : C.pale; g.beginPath(); g.arc(cos(q) * 5, sin(q) * p.w * 1.1, 4.6 - Math.abs(i - 2) * 0.7, 0, 7); g.fill(); }
  g.restore(); g.restore(); g.globalAlpha = 1;
} });
// 마무리: 물은 솟구치는 물마루, 불은 내리꽂는 해의 칼
X.kind('tanjiro_crest', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), C = TA[p.b], a = f < 0.5 ? 1 : (1 - f) * 2, q = out(f * 4), H = p.h * q, i;
  g.save(); g.translate(t[0], t[1] + 6);
  if (p.b) { g.rotate(p.s * 0.5); lay(g, a, C.rim, f < 0.12 ? W : C.mid, C.rim, function (m) { g.beginPath(); g.moveTo(0, 6); g.quadraticCurveTo(-13 * m, -H * 0.4, -3, -H); g.quadraticCurveTo(16 * m, -H * 0.55, 0, 6); g.closePath(); g.fill(); }); g.fillStyle = W; g.globalAlpha = a * (1 - f); poly(g, [0, 2, -1.6, -H * 0.5, 0, -H * 0.9, 2, -H * 0.5]); }
  else for (i = 0; i < 5; i++) { var z = (i - 2) * 12, h = H * (1 - Math.abs(i - 2) * 0.24), d = z < 0 ? -1 : 1; lay(g, a, C.rim, C.pale, i % 2 ? C.mid : C.rim, function (m) { g.beginPath(); g.moveTo(z * 0.5 - 6 * m, 2); g.quadraticCurveTo(z - 7 * m, -h * 0.75, z + d * (8 + 8 * m), -h * (0.72 + 0.28 * m)); g.quadraticCurveTo(z + d * 3 + 5 * m, -h * 0.62, z * 0.5 + 7 * m, 2); g.closePath(); g.fill(); }); }
  g.restore(); g.globalAlpha = 1;
} });
function tanjiro(sid, big) {
  var C = TA[big ? 1 : 0], cols = [C.rim, C.mid, C.pale];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'tanjiro', own: 1,
    cast: function (c) {
      var t = tgt(open(c)); c.dim(big ? 1.6 : 1.3).castPose(C.rim).pose('back', 0.14, 5).sfx(big ? 'fireRoar' : 'water');
      c.fx('tanjiro_band', { x: c.ux, y: c.uy, tid: c.tid, lx: t.x, ly: t.y, b: big ? 1 : 0, r: big ? 36 : 27, w: big ? 9 : 7.5, turn: big ? 1 : 1.35, sp: c.s, lean: c.lite, dur: big ? 1.35 : 1.0 });
      c.light(c.ux, c.uy, 34, C.rim, 0.5, 0.3); if (big) c.fx('sigil', { x: t.x, y: t.y + 0.3, r: 30, sides: 0, c: C.rim, c2: C.mid, dur: 1.2 });
    },
    beat: function (c, i, last) {
      var t = tgt(c), a = c.a0 + (i % 2 ? 2 : -0.7);
      if (!i && !c.calm) c.lunge(cos(c.a0), sin(c.a0)).ghost(-cos(c.a0) * 0.3, -sin(c.a0) * 0.3, C.rim, 0.3, 0.4);
      c.sfx('slash').light(t.x, t.y, 34, C.mid, 0.6, 0.2).shake(big ? 0.2 : 0.14); c.spray(t.x, t.y - 0.2, cols, big ? 12 : 9, a, 1.2, { spd: 90, up: 40, life: 0.5, grav: big ? 0 : 160, size: 2 });
      c.fx('uf_slit', { x: t.x, y: t.y, tid: t.id, lx: t.x, ly: t.y, jx: 0, jy: -2, a: a, len: 36, w: 2.2, core: C.deep, c: C.pale, dur: 0.22 });
      if (!last) return;
      c.fx('tanjiro_crest', { x: t.x, y: t.y, tid: t.id, lx: t.x, ly: t.y, b: big ? 1 : 0, s: c.s, h: big ? 74 : 46, dur: big ? 0.8 : 0.65 });
      c.boom(big ? 'boom' : 'water').shake(big ? 0.42 : 0.26).stop(big ? 0.08 : 0.05).ring(t.x, t.y + 0.2, big ? 50 : 36, C.mid, { dur: 0.45, w: 3 });
      c.fx('stain', { x: t.x, y: t.y + 0.3, r: big ? 28 : 22, c: big ? '#2a0c06' : '#17508c', c2: C.mid, dur: 2.4 });
      if (big) { c.flash(C.pale, 0.09).wash(C.deep, 0.1, 0.8); c.fx('crack', { x: t.x, y: t.y + 0.3, r: 28, n: 7, c: C.rim, dur: 2.4 }); c.fx('emit', { x: t.x, y: t.y, rate: 10, n: 2, dur: 0.8, cols: cols, o: { spd: 24, up: 60, life: 0.7, size: 2 }, sp: 1.4 }); }
    } });
}
tanjiro('w_tanjiro', false); tanjiro('w_tanjiro_x', true);

// 마지막 한 방의 소리 · 흔들림 · 빛 · 파편
function bang(c, big, snd, x, y, col, cols, an, sp) { c.boom(snd).shake(big ? 0.45 : 0.28).stop(big ? 0.09 : 0.06).light(x, y, 44, col, 0.75, 0.3).spray(x, y - 0.2, cols, big ? 20 : 12, an, sp, { spd: 125, up: 44, life: 0.55, size: 2 }); if (big) c.flash(col, 0.09); }
function fire(g, z, y, w, h, k, sd) {      // 불꽃 한 송이: 큰 혀 하나에 작은 혀 둘
  var j = (hs(k, sd) - 0.5) * w * 0.5; g.beginPath(); g.moveTo(z - w * 0.7, y); g.quadraticCurveTo(z - w * 1.25, y - h * 0.4, z - w * 0.75 + j, y - h * 0.66); g.quadraticCurveTo(z - w * 0.55, y - h * 0.45, z - w * 0.3, y - h * 0.5); g.quadraticCurveTo(z - w * 0.35, y - h * 0.8, z + j, y - h); g.quadraticCurveTo(z + w * 0.2, y - h * 0.7, z + w * 0.45, y - h * 0.48); g.quadraticCurveTo(z + w * 0.6, y - h * 0.6, z + w * 0.7 - j, y - h * 0.76); g.quadraticCurveTo(z + w * 1.2, y - h * 0.3, z + w * 0.7, y); g.quadraticCurveTo(z, y + w * 0.4, z - w * 0.7, y); g.closePath(); g.fill();
}

// ───────── 요리이치 · 해 ─────────
var YR = { deep: '#3a0710', red: '#d61f26', fire: '#ff7a1e', gold: '#ffd35a', pale: '#fff6da' };
// 검붉은 칼이 한 바퀴를 돌며 불꽃 잎을 하나씩 남긴다. 잎이 다 차면 해가 된다
X.kind('yoriichi_wheel', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), el = f * p.dur, n = p.n, q = min(1, el / p.full), i, a = f < 0.78 ? 1 : (1 - f) / 0.22, R = p.r * (1 + max(0, f - 0.78) * 0.8), kk = V.calmN ? 0 : sin(el * 9) * 0.04;
  g.save(); g.translate(t[0], t[1] - 2); g.scale(1, p.sq);
  for (i = 0; i < n; i++) { var b = u01(q * n - i), an = -PI / 2 + p.s * i / n * PI * 2; if (b <= 0) continue; g.save(); g.rotate(an); g.scale(1, p.s);
    lay(g, a, YR.red, b < 1 ? YR.pale : YR.fire, b < 1 ? YR.gold : YR.red, function (m) { var L = R * (1.35 + kk * (i % 2 ? 1 : -1)) * (0.8 + 0.2 * m), w = R * PI / n * 1.15 * m; g.beginPath(); g.moveTo(R * 0.62, -w); g.quadraticCurveTo(R, -w * 0.9, L, w * 1.1); g.quadraticCurveTo(R * 0.95, w * 0.75, R * 0.6, w); g.closePath(); g.fill(); }); g.restore(); }
  if (q < 1) { g.rotate(-PI / 2 + p.s * q * PI * 2); g.globalAlpha = 1; g.fillStyle = YR.pale; lens(g, 4, R * 1.5, 3); g.fill(); g.fillStyle = YR.deep; lens(g, 6, R * 1.42, 1.7); g.fill(); }
  g.restore(); g.globalAlpha = 1;
} });
// 떠오른 해가 한 칼에 둘로 갈린다
X.kind('yoriichi_sun', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), el = f * p.dur, up = out(el * 3.2), cut = u01((el - p.cut) * 9), sl = max(0, el - p.cut - 0.1) * 40, a = f < 0.72 ? 1 : (1 - f) / 0.28, R = p.r * (0.5 + 0.5 * up), k = V.calmN ? 0 : Math.floor(el * 10), i;
  g.save(); g.translate(t[0], t[1] - 6 - 18 * up);
  g.rotate(0.35 * p.s);
  [-1, 1].forEach(function (h) { g.save(); g.beginPath(); g.rect(h < 0 ? -140 : 0, -140, 140, 280); g.clip(); g.translate(h * sl * 0.5, h * sl);
    g.globalAlpha = a * 0.9; g.fillStyle = YR.red; g.beginPath(); for (i = 0; i <= 40; i++) { var z = i * PI / 20, r = R * (i % 2 ? 1.36 + 0.16 * hs(i % 40 + k, p.sd) : 1.05); g.lineTo(cos(z) * r, sin(z) * r); } g.fill();
    [[YR.fire, 1.06], [YR.gold, 0.84], [YR.pale, 0.5]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); g.arc(0, 0, R * C[1], 0, 7); g.fill(); }); g.restore(); });
  if (cut > 0) { g.rotate(PI / 2); g.globalAlpha = a; g.fillStyle = W; lens(g, -R * 2.1, -R * 2.1 + R * 4.2 * cut, 4.5); g.fill(); g.fillStyle = YR.deep; lens(g, -R * 2, -R * 2 + R * 4 * cut, 2.6); g.fill(); }
  g.restore(); g.globalAlpha = 1;
} });
function yoriichi(sid, big) {
  var full = big ? 0.72 : 0.5;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'yoriichi', own: 1,
    cast: function (c) { open(c).dim(big ? 2 : 1.5).castPose(YR.red).sfx('leap'); if (!c.calm) c.ghost(-cos(c.a0) * 0.8, -sin(c.a0) * 0.8, YR.red, 0.4, 0.5); },
    beat: function (c) {
      var t = tgt(c), cols = [YR.red, YR.fire, YR.gold, YR.pale], i;
      c.sfx('slash').shake(0.16).stop(0.04); c.fx('uf_slit', { x: t.x, y: t.y, tid: t.id, lx: t.x, ly: t.y, jx: 0, jy: -2, a: c.a0, len: 60, w: 2.6, core: YR.deep, c: YR.fire, dur: 0.3 });
      c.fx('yoriichi_wheel', { x: t.x, y: t.y, tid: t.id, lx: t.x, ly: t.y, n: big ? 12 : 8, r: big ? 36 : 27, sq: 0.72, s: c.s, full: full, dur: big ? 1.2 : 1.05 });
      for (i = 0; i < 4; i++) (function (i) { c.at(0.08 + i * full / 4, function () { var b = -PI / 2 + c.s * i * PI / 2; c.sfx(i % 2 ? 'fire' : 'slash').burst(t.x + cos(b) * 1.8, t.y + sin(b) * 1.2, cols, 5, { spd: 34, up: 40, life: 0.5, size: 2 }); }); })(i);
      c.at(full, function () { bang(c, false, 'fireRoar', t.x, t.y, YR.gold, cols, -PI / 2, 3); c.ring(t.x, t.y + 0.2, big ? 50 : 40, YR.gold, { dur: 0.5, w: 3 }); c.fx('stain', { x: t.x, y: t.y + 0.3, r: big ? 30 : 22, c: '#2a0a08', c2: YR.fire, dur: 2.2 }); if (big) { c.wash(YR.deep, 0.1, 1); c.fx('yoriichi_sun', { x: t.x, y: t.y, tid: t.id, lx: t.x, ly: t.y, r: 25, s: c.s, cut: 0.42, dur: 1.15 }); } });
      if (big) c.at(full + 0.45, function () { c.boom('yoruCut').shake(0.45).stop(0.09).flash(YR.pale, 0.1).spray(t.x, t.y - 1, cols, 16, -PI / 2, 2.4, { spd: 110, up: 20, life: 0.7, size: 2 }); if (!c.calm) c.pose('back', 0.2, 5); c.fx('crack', { x: t.x, y: t.y + 0.3, r: 30, n: 8, c: YR.fire, dur: 2 }); });
    } });
}
yoriichi('w_yoriichi', false); yoriichi('w_yoriichi_x', true);

// ───────── 렌고쿠 · 불의 왕관과 호랑이 ─────────
var RE = { deep: '#8a1208', rim: '#ff4a14', mid: '#ffae26', pale: '#fff2b0' };
function blaze(g, a, z, y, w, h, k, sd) { g.globalAlpha = a * 0.3; g.fillStyle = RE.rim; fire(g, z, y, w * 1.35, h * 1.1, k, sd); g.globalAlpha = a; g.fillStyle = RE.rim; fire(g, z, y, w, h, k, sd); g.fillStyle = RE.mid; fire(g, z, y, w * 0.7, h * 0.72, k, sd + 1); g.fillStyle = RE.pale; fire(g, z, y, w * 0.36, h * 0.42, k, sd + 2); }
// 크게 휘두른 불의 칼길: 몸을 한 바퀴 반 감는다
X.kind('rengoku_swing', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = out(f * 1.5), a = f < 0.7 ? 1 : (1 - f) / 0.3, n = 22, i, k = V.calmN ? 0 : Math.floor(f * p.dur * 14), hd = p.s * (-0.6 + q * PI * 3), sw = p.s * PI * 1.45 * min(1, f * 5);
  g.save(); g.translate(x, y - 2); g.scale(1, 0.62);
  lay(g, a, RE.rim, RE.rim, RE.mid, function (m) { g.beginPath(); for (i = 0; i <= n; i++) { var z = hd - sw * i / n, r = p.r * (1 + (i % 2 ? 0.3 * m * hs(i + k * 5, p.sd) + 0.06 : 0) * (1 - i / n * 0.4)); g.lineTo(cos(z) * r, sin(z) * r); } for (i = n; i >= 0; i--) { z = hd - sw * i / n; r = p.r * (1 - 0.44 * m * sin(PI * Math.pow(1 - i / n, 0.6))); g.lineTo(cos(z) * r, sin(z) * r); } g.closePath(); g.fill(); });
  g.restore(); g.globalAlpha = 1;
} });
// 둘레에서 솟는 불기둥의 관.
X.kind('rengoku_crown', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, k = V.calmN ? 0 : Math.floor(el * 12), a = f < 0.62 ? 1 : (1 - f) / 0.38, n = p.lean ? 7 : 11, i, o = [];
  for (i = 0; i < n; i++) { var z = i / n * PI * 2 + 0.2; o.push([cos(z), sin(z), i]); } o.sort(function (A, B) { return A[1] - B[1]; });
  o.forEach(function (P) { var u = out((el - hs(P[2], 5) * 0.1) * 5), R = p.r * (0.75 + 0.25 * u); if (u > 0) blaze(g, a, x + P[0] * R, y + 5 + P[1] * R * 0.6, 7.5, p.h * u * (0.75 + 0.4 * hs(P[2] + k, p.sd)), k + P[2], p.sd + P[2]); });
  g.globalAlpha = 1;
} });
// 달려드는 불의 호랑이: 뒤에서 뛰어올라 앞발로 내리찍고 불길로 흩어진다. 오른쪽을 보고 그린다
var TG = { back: [[-36, -10, -48, -14, -57, -28, -52, -44, -63, -36, -69, -24, -60, -8, -44, -1], [-36, -8, -20, -2, -30, 10, -46, 14, -60, 22, -65, 16, -50, 6, -40, 2], [14, -14, 28, -16, 42, -8, 60, -8, 68, -4, 62, 2, 44, 2, 24, 0]],
  body: [[-36, 0, -39, -12, -31, -20, -36, -29, -21, -23, -22, -33, -9, -24, -8, -35, 4, -25, 8, -34, 18, -24, 26, -6, 14, 4, 0, 0, -14, 1, -26, 6], [6, -8, 22, -10, 34, 1, 50, 6, 58, 4, 61, 10, 54, 16, 40, 14, 24, 8, 10, 4]],
  head: [[16, -8, 8, -20, 14, -26, 8, -36, 18, -35, 21, -46, 30, -38, 41, -37, 54, -30, 58, -24, 54, -19, 51, -11, 47, -19, 39, -18, 33, -10], [22, -12, 34, -9, 44, -5, 48, -12, 51, -3, 44, 3, 30, 1, 18, -4]],
  mark: [[-30, -18, -22, -21, -25, -7], [-17, -21, -10, -23, -14, -5], [-4, -23, 3, -24, -1, -5], [9, -16, 14, -17, 13, -2], [28, -37, 32, -37, 29, -30], [20, -32, 25, -33, 23, -24], [19, -20, 30, -18, 20, -15], [30, 0, 34, 2, 28, 7], [40, 4, 44, 5, 38, 12], [-40, 2, -34, 0, -38, 11]] };
X.kind('rengoku_tiger', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = u01(el / p.hit), e = q * q * (3 - 2 * q), a = min(1, q * 5) * (1 - u01((el - p.hit - 0.2) * 3.6)), k = V.calmN ? 0 : Math.floor(el * 12), i, z = 0.55 + 0.35 * e;
  g.save(); g.translate(x + p.s * (-46 + 58 * e), y - 6 - sin(PI * Math.pow(e, 0.8)) * 30); g.scale(p.s * z, z); g.rotate(-0.42 + 0.62 * e);
  function all(L, dy) { L.forEach(function (b) { poly(g, b); }); }
  g.globalAlpha = a; for (i = 0; i < 4; i++) { g.save(); g.translate(-30 + i * 15, -12); g.rotate(-1.15); g.fillStyle = i % 2 ? RE.mid : RE.rim; fire(g, 0, 0, 6, 26 + 12 * hs(i + k, p.sd), k + i, 3); g.restore(); }
  g.globalAlpha = a * 0.3; g.fillStyle = RE.rim; g.save(); g.scale(1.12, 1.14); all(TG.back); all(TG.body); all(TG.head); g.restore();
  g.globalAlpha = a; g.fillStyle = RE.deep; all(TG.back); g.save(); g.translate(1.5, -2); g.fillStyle = RE.rim; g.scale(0.94, 0.94); all(TG.back); g.restore();
  g.fillStyle = RE.rim; all(TG.body); g.fillStyle = RE.mid; g.save(); g.translate(1, -2); g.scale(0.93, 0.86); all(TG.body); g.restore();
  g.fillStyle = RE.deep; poly(g, [32, -20, 52, -20, 47, -4, 28, -4]); g.fillStyle = RE.rim; all(TG.head); g.fillStyle = RE.mid; g.save(); g.translate(2, -2.5); g.scale(0.93, 0.88); all(TG.head); g.restore();
  g.fillStyle = RE.deep; all(TG.mark); g.fillStyle = RE.pale; poly(g, [38, -25, 53, -27, 52, -21, 42, -21]); poly(g, [48, -20, 53, -20, 51, -10]); poly(g, [40, -19, 44, -19, 42, -13]); poly(g, [44, -4, 48, -4, 47.5, -12]); poly(g, [52, 14, 60, 12, 63, 18, 57, 15, 55, 19]);
  g.fillStyle = RE.deep; poly(g, [32, -32, 42, -29, 40, -25, 34, -27]); g.fillStyle = W; poly(g, [34, -30, 41, -28, 37, -26.5]); poly(g, [55, -27, 58, -24, 54, -23]);
  g.restore(); g.globalAlpha = 1;
} });
function rengoku(sid, big) {
  var B = big ? [0.6, 0.78, 0.96, 1.5] : [0.45, 0.63, 1.0], last0 = B.length - 1;
  if (!U.combo(sid, big ? { beats: B, w: [1, 1, 1, 3.4], k: 1.2, desc: '불길로 둘레 2칸 적을 세 번 휘감은 뒤, 불의 호랑이가 달려들어 덮친다. 모두 더해 260%, 두 칸 밀어낸다. 7초 동안 나를 노리게 하고 공격의 140%만큼 보호막. 둘레 3칸 아군은 게이지 +25. 약점: 체력이 절반 아래면 세고 90% 이상이면 약하다.' }
    : { beats: B, w: [1, 1, 2.4], k: 1.18, desc: '불길을 두르고 둘레 2칸 적을 두 번 휘감아 벤 뒤 불기둥을 세운다. 모두 더해 200%, 두 칸 밀어낸다. 6초 동안 나를 노리게 하고 공격의 100%만큼 보호막을 두른다. 약점: 체력이 절반 아래면 세고 90% 이상이면 약하다.' })) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'rengoku', own: 1,
    cast: function (c) {
      open(c).dim(B[last0] + 0.5).castPose(RE.rim).pose('sink', B[0], big ? 5 : 4).sfx('charge').ring(c.ux, c.uy, big ? 46 : 34, RE.rim, { inv: 1, dur: B[0] }).light(c.ux, c.uy, 40, RE.rim, 0.6, B[0]);
      c.fx('ichigo_aura', { x: c.ux, y: c.uy, s: c.s, b: 2, no: 1, h: big ? 60 : 44, dur: B[0] + 0.08 });
      if (big) c.at(1.06, function () { c.pose('sink', 0.42, 6).sfx('charge').ring(c.o[0], c.o[1], 56, RE.mid, { inv: 1, dur: 0.4 }); });
      if (big) c.at(1.14, function () { c.fx('rengoku_tiger', { x: c.o[0], y: c.o[1], s: c.s, hit: 0.38, dur: 1.05 }); c.sfx('ichigoRoar'); });
    },
    beat: function (c, i, last) {
      var x = c.ux, y = c.uy, cols = [RE.rim, RE.mid, RE.pale, RE.deep];
      if (!i) { c.fx('rengoku_swing', { x: x, y: y, r: big ? 42 : 36, s: c.s, dur: B[last0 - 1] - B[0] + 0.4 }); if (!c.calm) c.pose('spin', 0.3, 4); }
      if (!last) { c.sfx('fireRoar').shake(big ? 0.2 : 0.14); c.hits(function (hx, hy) { c.burst(hx, hy, cols, 4, { spd: 40, up: 60, life: 0.5, size: 2 }); }, 4); return; }
      c.fx('rengoku_crown', { x: x, y: y, r: big ? 40 : 34, h: big ? 30 : 38, lean: c.lite, dur: big ? 1 : 0.85 });
      bang(c, big, 'fireRoar', x, y, RE.pale, cols, -PI / 2, 3); if (big) c.wash(RE.deep, 0.1, 1);
      c.fx('shock', { x: x, y: y + 0.2, r0: 8, r: big ? 58 : 44, w: 5, c: RE.mid, dust: RE.rim, dur: 0.5 }); c.fx('stain', { x: x, y: y + 0.3, r: big ? 40 : 32, c: '#2a0c06', c2: RE.rim, dur: 2.4 });
      c.at(0.3, function () { c.ring(x, y, 24, RE.pale, { dur: 0.5, rise: 8 }).sfx('shield'); });
    } });
}
IC.push({ core: RE.pale, rim: RE.rim, glow: RE.deep, pale: RE.mid });
rengoku('w_rengoku', false); rengoku('w_rengoku_x', true);

// ───────── 힘멜 · 푸른 꽃밭과 빛의 검 ─────────
var HI = { deep: '#24508e', blue: '#6fb6ff', pale: '#eaf6ff', gold: '#ffe08a', leaf: '#4f9a6a' };
// 발밑에서 번져 가는 꽃밭
X.kind('himmel_field', { L: 0, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.02, 0.25), n = p.lean ? 22 : 40, el = f * p.dur, i, j;
  for (i = 0; i < n; i++) { var r = Math.sqrt((i + 0.5) / n) * p.r, z = i * 2.4, u = out((el - r / p.r * p.grow) * 5); if (u <= 0) continue; var X0 = x + cos(z) * r, Y0 = y + 5 + sin(z) * r * 0.66, s = (2 + hs(i, p.sd) * 1.5) * u;
    g.globalAlpha = a; g.fillStyle = HI.leaf; g.fillRect(X0 - 0.5, Y0, 1, 4); g.fillStyle = i % 4 ? HI.blue : HI.pale; for (j = 0; j < 4; j++) g.fillRect(X0 + [-s, 0, -s * 0.5, -s * 0.5][j], Y0 + [-s * 0.5, -s * 0.5, -s, 0][j] - 1, s, s); g.fillStyle = HI.gold; g.fillRect(X0 - 0.7, Y0 - 1.7, 1.4, 1.4); }
  g.globalAlpha = 1;
} });
function sword(g, a, h, w) {      // 끝이 아래로 선 빛의 검 (끝이 원점)
  lay(g, a, HI.blue, HI.blue, HI.pale, function (m) { poly(g, [0, 4, -w * m, -7, -w * 0.8 * m, -h * 0.74, w * 0.8 * m, -h * 0.74, w * m, -7]); });
  g.fillStyle = HI.deep; g.fillRect(-0.7, -h * 0.72, 1.4, h * 0.62); g.fillStyle = HI.gold; poly(g, [-w * 3, -h * 0.79, 0, -h * 0.73, w * 3, -h * 0.79, w * 2.4, -h * 0.72, 0, -h * 0.68, -w * 2.4, -h * 0.72]); g.fillStyle = HI.deep; g.fillRect(-w * 0.36, -h * 0.95, w * 0.72, h * 0.2); g.fillStyle = HI.gold; g.fillRect(-w * 0.6, -h, w * 1.2, h * 0.055);
}
// 하늘에서 내려와 꽂히는 검, 뒤로 펼쳐지는 빛살
X.kind('himmel_sword', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = u01(el / p.fall), a = f < 0.7 ? 1 : (1 - f) / 0.3, i, u = out((el - p.fall) * 4);
  g.save(); g.translate(x, y + 5);
  if (u > 0) for (i = 0; i < 9; i++) { var z = -PI / 2 + (i - 4) * 0.33, L = p.h * (i % 2 ? 0.95 : 1.3) * u; g.globalAlpha = a * (i % 2 ? 0.3 : 0.42); g.fillStyle = i % 2 ? HI.gold : HI.pale; poly(g, [0, 0, cos(z - 0.075) * L, sin(z - 0.075) * L, cos(z + 0.075) * L, sin(z + 0.075) * L]); }
  g.translate(0, -(1 - q * q) * 110); sword(g, a * min(1, q * 3), p.h, p.h * 0.085); g.restore(); g.globalAlpha = 1;
} });
// 꽃잎처럼 휜 초승달 칼빛
X.kind('himmel_arc', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = f < 0.5 ? 1 : (1 - f) * 2, q = out(f * 2.2), n = 14, i, z, sw = p.sw * (0.3 + 0.7 * q);
  g.save(); g.translate(x, y - 3); g.scale(1, 0.7); g.rotate(p.a0 + p.sw * 0.4 * q);
  lay(g, a, p.c, p.c, HI.pale, function (m) { g.beginPath(); for (i = 0; i <= n; i++) { z = sw * i / n; g.lineTo(cos(z) * (p.r + 3 * m), sin(z) * (p.r + 3 * m)); } for (i = n; i >= 0; i--) { z = sw * i / n; var k = p.r + 3 * m - 14 * m * sin(PI * Math.pow(i / n, 1.7)); g.lineTo(cos(z) * k, sin(z) * k); } g.closePath(); g.fill(); });
  g.restore(); g.globalAlpha = 1;
} });
function himmel(sid, big) {
  var B = big ? [0.5, 0.68, 0.86, 1.04, 1.66] : [0.45, 0.63, 1.0], last0 = B.length - 1, L4 = ['#9fe8c0', '#ffd98a', '#ff9fb4', '#a8d4ff'];
  if (!U.combo(sid, big ? { beats: B, w: [1, 1, 1, 1, 4], k: 1.31, desc: '네 사람의 빛이 둘레 2칸 적을 네 번 치고, 하늘에서 큰 검이 내려와 꽂힌다. 모두 더해 260%, 두 칸 밀어낸다. 7초 동안 나를 노리게 하고 공격의 140%만큼 보호막. 둘레 3칸 아군은 게이지 +25. 약점: 체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다.' }
    : { beats: B, w: [1, 1, 2.4], k: 1.18, desc: '꽃밭을 펼치며 둘레 2칸 적을 두 번 베고, 칼을 땅에 꽂는다. 모두 더해 200%, 두 칸 밀어낸다. 6초 동안 나를 노리게 하고 공격의 100%만큼 보호막을 두른다. 진짜 용사의 검은 못 뽑았다. 약점: 체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다.' })) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'himmel', own: 1,
    cast: function (c) {
      open(c).dim(B[last0] + 0.5).castPose(HI.blue).pose('rise', B[0], big ? 5 : 3).sfx('chant');
      c.fx('himmel_field', { x: c.ux, y: c.uy, r: big ? 56 : 42, grow: B[last0] - 0.2, lean: c.lite, dur: B[last0] + 1.5 }); c.light(c.ux, c.uy, 40, HI.blue, 0.5, B[0]);
      if (big) { L4.forEach(function (col, i) { c.at(0.08 + i * 0.07, function () { var z = PI / 4 + i * PI / 2; c.fx('orb', { x: c.o[0] + cos(z) * 3.4, y: c.o[1] + sin(z) * 2.4, x1: c.o[0] + cos(z) * 1.1, y1: c.o[1] + sin(z) * 0.8, h: 26, head: 'star', s: 7, c: col, tr: 1, dur: B[i] - 0.08 - i * 0.07 }); }); }); c.at(1.42, function () { c.fx('himmel_sword', { x: c.o[0], y: c.o[1], h: 82, fall: 0.24, dur: 1.35 }); c.sfx('fallWhistle'); }); }
    },
    beat: function (c, i, last) {
      var x = c.ux, y = c.uy, cols = [HI.blue, HI.pale, HI.gold];
      if (!last) {
        if (big) { var z = PI / 4 + i * PI / 2; c.sfx('starFall').shake(0.14).ring(x, y + 0.1, 40, L4[i], { dur: 0.4, w: 3 }).light(x + cos(z), y + sin(z) * 0.7, 32, L4[i], 0.6, 0.2); c.fx('himmel_arc', { x: x, y: y, r: 38, a0: z - 1.5, sw: 2.2, c: L4[i], dur: 0.36 }); }
        else { c.sfx('slash').shake(0.12); c.fx('himmel_arc', { x: x, y: y, r: 35, a0: i ? 0 : PI, sw: c.s * 3.2, c: HI.blue, dur: 0.4 }); }
        c.hits(function (hx, hy) { c.burst(hx, hy - 0.2, cols, 4, { spd: 40, up: 36, grav: 30, life: 0.7, size: 2, flat: 1 }); }, 4); return;
      }
      if (!big) c.fx('himmel_sword', { x: x, y: y, h: 58, fall: 0.05, dur: 0.95 });
      bang(c, big, 'starFall', x, y, HI.pale, cols, -PI / 2, 3); if (big) c.wash(HI.deep, 0.09, 0.9).sfx('quakeHit');
      c.fx('shock', { x: x, y: y + 0.2, r0: 6, r: big ? 60 : 44, w: 4, c: HI.pale, dust: HI.blue, dur: 0.55 }); c.fx('emit', { x: x, y: y, rate: 9, n: 2, dur: big ? 0.9 : 0.5, cols: cols, o: { spd: 40, up: 46, life: 0.9, grav: 26, size: 2 }, sp: 2 });
      c.at(0.3, function () { c.ring(x, y, big ? 50 : 26, HI.gold, { dur: 0.6, rise: 8 }).sfx('shield'); });
    } });
}
himmel('w_himmel', false); himmel('w_himmel_x', true);

// ───────── 무사시 · 먹 ─────────
var MU = { ink: '#0b0a0e', wash: '#4a4652', paper: '#f3ead6', red: '#c8322c' };
// 붓 한 획: 눌러 시작해 마르며 갈라진다. 종이빛 번짐 위에 먹
X.kind('musashi_stroke', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), q = out(f * p.dur / 0.13), a = f < 0.6 ? 1 : (1 - f) / 0.4, L = p.len, w = p.w, n = 16, i, z;
  frame(g, t[0], t[1] - 3, p.a, function () { g.beginPath(); g.rect(-L / 2 - 12, -40, (L + 24) * q, 80); g.clip();
    function hw(z) { return w * Math.sqrt(min(1, z * 7 + 0.04)) * (1.12 - 0.62 * z); }
    function body(m, sd) { g.beginPath(); for (i = 0; i <= n; i++) { z = i / n; g.lineTo(-L / 2 + L * 0.82 * z, -hw(z) * m + (hs(i, sd) - 0.5) * 1.3 + p.bd * sin(PI * z)); } for (i = n; i >= 0; i--) { z = i / n; g.lineTo(-L / 2 + 3 + L * 0.8 * z, hw(z) * m * 0.85 + (hs(i + 20, sd) - 0.5) * 1.3 + p.bd * sin(PI * z)); } g.closePath(); g.fill(); }
    g.globalAlpha = a * 0.62; g.fillStyle = MU.paper; body(1.4, 3); g.globalAlpha = a; g.fillStyle = MU.ink; body(1, 5);
    for (i = 0; i < 6; i++) { z = (i - 2.5) / 2.5; g.fillStyle = i % 2 ? MU.wash : MU.ink; g.fillRect(L * 0.2, z * w * 0.6 - 0.8, L * (0.17 + 0.16 * hs(i, p.sd)), 1.5); g.globalAlpha = a * 0.8; g.fillStyle = MU.paper; g.fillRect(-L * 0.14 + i * 6, z * w * 0.55, L * 0.32, 0.6); g.globalAlpha = a; }
  }); g.globalAlpha = 1;
} });
// 한 붓에 그린 동그라미. 다 그리고 나면 가운데가 하얗게 비고, 둘로 갈린다
X.kind('musashi_ring', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), el = f * p.dur, q = X.ease(u01(el / 0.36)), a = f < 0.75 ? 1 : (1 - f) / 0.25, n = 60, i, z, r, sl = max(0, el - 0.62) * 34, e = u01((el - 0.34) * 6), cut = u01((el - 0.58) * 12);
  g.save(); g.translate(t[0], t[1] - 4); g.rotate(p.s * -0.32);
  [-1, 1].forEach(function (h) { g.save(); g.beginPath(); g.rect(-120, h < 0 ? -120 : 0, 240, 120); g.clip(); g.translate(h * sl, h * sl * 0.35);
    g.globalAlpha = a * (0.3 + 0.4 * e) * (1 - 0.5 * u01(sl / 8)); g.fillStyle = MU.paper; g.beginPath(); g.arc(0, 0, p.r * (q < 1 ? 0.92 * q : 0.95), 0, 7); g.fill();
    // 붓을 댄 곳이 두껍고, 돌수록 얇아져 뾰족하게 떨어진다. o 는 마른 붓이 남긴 틈
    function ring(m, col, o, i0) { g.fillStyle = col; g.beginPath(); var R0 = p.r * (1.1 - o), e2 = Math.floor(n * q); function wd(i) { return p.r * m * 0.38 * Math.sqrt(min(1, i / 5 + 0.03)) * Math.pow(1 - i / n, 0.6); } if (i0 >= e2) return; for (i = i0; i <= e2; i++) { z = 2.1 + i / n * 6.0; r = R0 + wd(i) * 0.4 + hs(i, 4) * 0.7; g.lineTo(cos(z) * r, sin(z) * r); } for (i = e2; i >= i0; i--) { z = 2.1 + i / n * 6.0; r = R0 - wd(i) * 0.6 - hs(i, 7) * 0.7; g.lineTo(cos(z) * r, sin(z) * r); } g.closePath(); g.fill(); }
    g.globalAlpha = a; ring(1, MU.ink, 0, 0); ring(0.12, MU.paper, 0.04, 26); ring(0.09, MU.wash, -0.03, 14); ring(0.08, MU.paper, 0.1, 38); g.restore(); });
  if (cut > 0) { g.globalAlpha = a; g.fillStyle = MU.ink; lens(g, -p.r * 1.8, -p.r * 1.8 + p.r * 3.6 * cut, 3.4); g.fill(); g.fillStyle = W; lens(g, -p.r * 1.7, -p.r * 1.7 + p.r * 3.4 * cut, 1.9); g.fill(); }
  g.restore(); g.globalAlpha = 1;
} });
X.sound && X.sound('musashiInk', function (tone, noise) { noise(0.16, 0.24, 900, 0.7, 0, 'bandpass'); noise(0.1, 0.14, 2600, 0.8, 0.04, 'highpass'); tone(190, 90, 0.14, 'triangle', 0.1); }, 1.5);
function musashi(sid, big) {
  var cols = [MU.ink, MU.wash, MU.paper];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'musashi', own: 1,
    cast: function (c) { open(c).dim(big ? 1.6 : 1.2).castPose(MU.paper).pose('back', 0.17, big ? 7 : 5).sfx('swoosh'); [-1, 1].forEach(function (s) { c.fx('uf_slit', { x: c.ux, y: c.uy, lx: c.ux, ly: c.uy, jx: s * 7, jy: -5, a: PI / 2 + s * 0.5, len: s > 0 ? 34 : 24, w: 1.8, core: MU.paper, c: MU.ink, dur: 0.24 }); }); },
    beat: function (c, i, last) {
      var t = tgt(c), a = c.a0, o = { x: t.x, y: t.y, tid: t.id, lx: t.x, ly: t.y };
      function put(k, q) { for (var z in q) o[z] = q[z]; c.fx(k, o); o = { x: t.x, y: t.y, tid: t.id, lx: t.x, ly: t.y }; }
      if (!c.calm) c.lunge(cos(a), sin(a));
      if (!last) { put('musashi_stroke', { a: a + c.s * 0.62, len: big ? 118 : 96, w: big ? 8.5 : 7, bd: -5, dur: big ? 0.6 : 0.8 }); c.sfx('musashiInk').shake(0.16).stop(0.04).spray(t.x, t.y - 0.2, cols, 10, a + c.s * 0.62, 0.8, { spd: 110, up: 26, life: 0.5, grav: 160, size: 2 }); return; }
      if (!big) { put('musashi_stroke', { a: a - c.s * 0.78, len: 72, w: 9, bd: 4, dur: 0.75 }); bang(c, false, 'musashiInk', t.x, t.y, MU.paper, cols, a - c.s * 0.78, 1); }
      else { put('musashi_ring', { r: 34, s: c.s, dur: 1.35 }); c.sfx('musashiInk').shake(0.2).light(t.x, t.y, 40, MU.paper, 0.6, 0.4); c.at(0.6, function () { bang(c, true, 'yoruCut', t.x, t.y, MU.paper, cols, a, 2.6); c.fx('uf_scar', { x: t.x - cos(a) * 3, y: t.y + 0.3 - sin(a) * 3, a: a, len: 96, w: 2.2, c: MU.wash, c2: MU.paper, grow: 0.12, dur: 1.9 }); if (!c.calm) c.lunge(cos(a), sin(a)); }); }
      c.fx('stain', { x: t.x, y: t.y + 0.3, r: big ? 28 : 20, c: MU.ink, c2: MU.wash, dur: 2.2 });
    } });
}
musashi('w_musashi', false); musashi('w_musashi_x', true);

// ───────── 김유신 · 갈라지는 산 ─────────
var KM = [['#59627a', '#8792ad', '#3a4157'], ['#4d7a68', '#7fb39a', '#31523f'], ['#9a7440', '#d8ac62', '#65491f']], KG = { gold: '#ffdc6a', pale: '#fff8dc' };
// 적의 등 뒤에서 솟는 봉우리 (한 칸 뒤에 세워 적을 가리지 않는다). 칼이 지나가면 윗동이 빗금을 따라 미끄러진다
X.kind('kim_peak', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, u = out(el * 6), C = KM[p.pk], a = 0.9 * u01((p.dur - el) * 4), w = p.w, h = p.h * u, sl = max(0, el - p.cut) * 30, m = h * 0.5;
  function rock() { g.fillStyle = C[2]; poly(g, [-w, 2, -w * 0.7, -h * 0.42, -w * 0.42, -h * 0.55, -w * 0.1, -h, w * 0.14, -h * 0.9, w * 0.4, -h * 0.5, w * 0.76, -h * 0.34, w, 2]); g.fillStyle = C[0]; poly(g, [-w * 0.86, 0, -w * 0.62, -h * 0.4, -w * 0.36, -h * 0.5, -w * 0.08, -h * 0.94, w * 0.06, -h * 0.5, -w * 0.05, 0]); g.fillStyle = C[1]; poly(g, [-w * 0.36, -h * 0.5, -w * 0.08, -h * 0.95, w * 0.02, -h * 0.62, -w * 0.18, -h * 0.4]); poly(g, [w * 0.3, -h * 0.4, w * 0.44, -h * 0.46, w * 0.6, -h * 0.16, w * 0.38, -h * 0.12]); }
  g.save(); g.translate(x, y - 13); g.globalAlpha = a;
  [0, 1].forEach(function (top) { g.save(); g.beginPath(); if (top) { g.moveTo(-90, -m + 90 * p.sl); g.lineTo(90, -m - 90 * p.sl); g.lineTo(90, -200); g.lineTo(-90, -200); } else { g.moveTo(-90, -m + 90 * p.sl); g.lineTo(90, -m - 90 * p.sl); g.lineTo(90, 30); g.lineTo(-90, 30); } g.closePath(); g.clip(); if (top) g.translate(-sl * p.s, sl * p.s * p.sl); rock(); g.restore(); });
  if (el > p.cut) { g.translate(0, -m); g.rotate(-Math.atan(p.sl)); g.globalAlpha = a * (1 - u01((el - p.cut) * 2.5)); g.fillStyle = KG.pale; lens(g, -w * 1.2, w * 1.2, 2); g.fill(); }
  g.restore(); g.globalAlpha = 1;
} });
// 산을 가르는 금빛 한 줄. 뒤로 긴 꼬리가 남아 길이 된다
X.kind('kim_road', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = out(f * 7), a = f < 0.45 ? 1 : (1 - f) / 0.55, L = p.len;
  frame(g, x, y - p.up, p.a, function () { lay(g, a, KG.gold, f < 0.12 ? W : KG.gold, KG.pale, function (m) { g.beginPath(); g.moveTo(-26, 3); g.quadraticCurveTo(L * q * 0.75, -p.w * 2.6 * m, L * q + 16, -5); g.quadraticCurveTo(L * q * 0.8, p.w * 0.9 * m, -26, 3); g.closePath(); g.fill(); }); });
  g.globalAlpha = 1;
} });
function kim(sid, big) {
  var B = big ? [0.45, 0.65, 0.85, 1.5] : [0.4, 0.58, 1.0], last0 = B.length - 1;
  if (!U.combo(sid, big ? { beats: B, w: [1, 1, 1, 4], k: 1.11, desc: '직선 5칸에 세 봉우리가 차례로 솟아 치고, 한 칼로 모두 가르며 달린다. 모두 더해 310%, 게이지를 크게 깎는다. 둘레 3칸 아군의 공격 +30% (14초). 약점: 다치지 않았을 때 세고, 체력이 절반 아래면 약하다.' }
    : { beats: B, w: [1, 1, 2.8], k: 1.1, desc: '직선 4칸에 바위가 솟아 두 번 치고, 그 바위를 가르며 달려 벤다. 모두 더해 250%, 게이지를 깎는다. 다 달린 뒤 둘레 2칸 아군의 공격 +20% (12초). 약점: 다치지 않았을 때 세고, 체력이 절반 아래면 약하다.' })) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'kimyusin', own: 1,
    cast: function (c) {
      open(c).dim(B[last0] + 0.5).castPose(KG.gold).pose('sink', B[0], 4).sfx('quakeHit').light(c.ux, c.uy, 34, KG.gold, 0.5, B[0]);
      c.at(B[last0] - 0.4, function () { c.pose('back', 0.38, 8).sfx('charge').light(c.o[0], c.o[1] - 1, 40, KG.gold, 0.7, 0.4).ring(c.o[0], c.o[1], 34, KG.gold, { inv: 1, dur: 0.36 }); c.fx('star', { x: c.o[0] + c.s * 0.2, y: c.o[1] - 1.1, s: 12, c: KG.gold, dur: 0.38 }); });
    },
    beat: function (c, i, last) {
      var a = c.a0, e = on(c, big ? 5 : 4), m = on(c, big ? 3 : 2.4);
      if (!last) {
        var k = big ? i : i ? 0 : 2, p = on(c, big ? 1.4 + i * 1.6 : 1.7 + i * 1.7);
        c.fx('kim_peak', { x: p[0], y: p[1], pk: k, w: big ? 21 + i * 2 : 22, h: big ? 36 + i * 7 : 32 + i * 5, s: c.s, sl: 0.3 * c.s, cut: B[last0] - B[i] + 0.06, dur: B[last0] - B[i] + 0.5 });
        c.sfx('quakeHit').shake(big ? 0.26 : 0.2).burst(p[0], p[1] + 0.3, ['#6b5a42', KM[k][1], KM[k][0]], big ? 9 : 8, { spd: 60, up: 76, life: 0.6, grav: 170, size: 3 }); return;
      }
      if (!c.calm) c.lunge(cos(a), sin(a)).ghost(cos(a), sin(a), KG.gold, 0.4, 0.5);
      c.fx('kim_road', { x: c.o[0], y: c.o[1], a: a, up: 26, len: big ? 110 : 82, w: big ? 7 : 5, dur: big ? 0.9 : 0.65 });
      bang(c, big, big ? 'yoruCut' : 'quakeHit', m[0], m[1], KG.pale, [KG.gold, KG.pale, KM[2][1], KM[0][1]], a, 1.2);
      c.fx('uf_scar', { x: c.o[0] + cos(a) * 0.6, y: c.o[1] + 0.35 + sin(a) * 0.6, a: a, len: big ? 92 : 70, w: 2.2, c: KG.gold, c2: KG.pale, grow: 0.15, dur: 2.4 }); if (big) c.streak(8, a, KG.gold, 0.4, 0.25);
      c.at(0.32, function () { c.ring(e[0], e[1], big ? 52 : 36, KG.gold, { dur: 0.55, rise: 6 }).sfx('buff').shake(0.14); });
    } });
}
kim('w_kimyusin', false); kim('w_kimyusin_x', true);
})();
