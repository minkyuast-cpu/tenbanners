// 명품 필살기 (k): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   쇼토 · 엔데버 · 루키아 · 엘사 · 간달프 · 매그니토 · 완다 · 닥터 스트레인지 · 덤블도어 · 강림. 사람마다 한 장면을 따로 그린다 (붓은 (e) 와 같은 것을 이 파일에도 둔다).
//   예고 낙하(fall) · 특별 효과(wx) · 회복만 하는 기술은 엔진 값을 그대로 두고 그림만, 한 방짜리는 U.combo 로 박자를 나눈다 (skdmg 로 전과 같게 잰다).
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, TAU = PI * 2, max = Math.max, hs = X.hs, W = '#ffffff', u01 = U.u01, out = U.out, frame = U.frame, follow = U.follow, env = X.env;
function abs(v) { return v < 0 ? -v : v; }
function dot(g, x, y, r, c, a) { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
function oval(g, x, y, rx, ry, c, a) { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.fill(); }
function dist(ax, ay, bx, by) { return Math.sqrt((bx - ax) * (bx - ax) + (by - ay) * (by - ay)); }
// 곧은 빛줄기: 옅은 번짐 · 밝은 테 · 흰 심지의 세 겹 (앞이 +x)
function beam(g, x0, L, w, rim, glow, a) {
  g.globalAlpha = a * 0.32; g.fillStyle = glow; g.beginPath(); g.moveTo(x0, -w * 1.9); g.lineTo(x0 + L, -w * 2.4); g.lineTo(x0 + L, w * 2.4); g.lineTo(x0, w * 1.9); g.fill();
  g.globalAlpha = a; g.fillStyle = rim; g.beginPath(); g.moveTo(x0, -w); g.lineTo(x0 + L, -w * 1.2); g.quadraticCurveTo(x0 + L + w * 1.6, 0, x0 + L, w * 1.2); g.lineTo(x0, w); g.fill();
  g.fillStyle = W; g.fillRect(x0, -w * 0.38, L, w * 0.76);
}
// 마법진: 두 겹 고리와 돌아가는 눈금 (sq 는 납작한 정도)
function ring(g, r, col, a, rot, n, sq) {
  g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = 1.4; g.beginPath(); g.ellipse(0, 0, r, r * sq, 0, 0, TAU); g.stroke();
  g.lineWidth = 0.8; g.beginPath(); g.ellipse(0, 0, r * 0.72, r * 0.72 * sq, 0, 0, TAU); g.stroke();
  g.fillStyle = col; for (var i = 0; i < n; i++) { var t = rot + i * TAU / n; g.fillRect(cos(t) * r * 0.86 - 1, sin(t) * r * 0.86 * sq - 1, 2, 2); }
}
// 불꽃 한 혀 (아래가 뿌리) · 둘레에 납작한 고리로 늘어놓기
function tongue(g, h, w, col, a, sw) { g.globalAlpha = a; g.fillStyle = col; g.beginPath(); g.moveTo(-w, 0); g.quadraticCurveTo(-w * 0.9, -h * 0.55, sw, -h); g.quadraticCurveTo(w * 0.9, -h * 0.55, w, 0); g.closePath(); g.fill(); }
function ringOf(x, y, r, n, fn) { for (var i = 0; i < n; i++) { var t = i * TAU / n; fn(x + cos(t) * r, y + sin(t) * r * 0.45, i); } }
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }
function sp(c, x, y, cols, n, s) { c.spray(x, y - 0.3, cols, n, c.a0, 0.6, { spd: s || 90, up: 12, life: 0.32, size: 2 }); }
// 한 필살기를 단다: o = { col, pose, snd, combo, cast(c, B, L), mark, chain, beat(c, i, last, T, B, L) }. 준비 · 어둠 · 빛은 여기서 같이
function ult(sid, big, who, o) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (o.combo) U.combo(sid, o.combo);
  var B = S.beats || [S.fall ? S.fall.delay : 0.45], L = B.length - 1;
  X.reg(sid, { tier: big ? 5 : 4, guest: who, own: 1, mark: o.mark, chain: o.chain,
    cast: function (c) {
      if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c);
      c.s = c.dx < -0.01 ? -1 : 1; c.a0 = c.ang;
      c.dim(B[L] + 0.7).castPose(o.col).pose(o.pose || 'back', B[0], big ? 5 : 3).sfx(o.snd || 'chant').light(c.ux, c.uy - 1, big ? 38 : 28, o.col, 0.55, B[0]);
      if (o.cast) o.cast(c, B, L);
    },
    beat: function (c, i, last) { o.beat(c, i, last, tgt(c), B, L); } });
}

// ───────── 토도로키 쇼토 · 천공 빙벽 / 팽랭열파 ─────────
//   보통: 오른발로 밟자 얼음 금이 땅을 달리고, 맞은 자리에 반은 얼음 가시 반은 불길인 벽이 솟는다. 각성: 얼린 공기가 둥근 얼음 지붕이 되었다가 불로 터진다
var SH = { ice: '#a8e4ff', pale: '#effbff', deep: '#3a7ac8', red: '#e8401c', org: '#ff9a2a', yel: '#ffe27a', core: '#7a1608' };
function spike(g, h, w, a) { g.globalAlpha = a; g.fillStyle = SH.deep; g.beginPath(); g.moveTo(-w, 0); g.lineTo(-w * 0.2, -h); g.lineTo(w * 0.5, -h * 0.55); g.lineTo(w, 0); g.fill(); g.fillStyle = SH.ice; g.beginPath(); g.moveTo(-w * 0.6, 0); g.lineTo(-w * 0.2, -h * 0.95); g.lineTo(w * 0.3, -h * 0.5); g.lineTo(w * 0.5, 0); g.fill(); g.fillStyle = SH.pale; g.beginPath(); g.moveTo(-w * 0.3, -h * 0.2); g.lineTo(-w * 0.2, -h * 0.9); g.lineTo(0, -h * 0.3); g.fill(); }
X.kind('shoto_wall', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 맞은 자리를 가로지르는 벽: 한쪽은 얼음 가시, 한쪽은 불길
  var up = out(f * 5), dn = f < 0.65 ? 1 : 1 - (f - 0.65) / 0.35, k = V.calmN ? 0 : time * 16, i, n = p.lean ? 6 : 10;
  for (i = n - 1; i >= 0; i--) { var t = (i / (n - 1) - 0.5) * 2, h = (p.h - abs(t) * 14) * up * (0.8 + hs(i, 3) * 0.4) * dn, X0 = x + t * p.w, Y0 = y + 4 + (i % 2) * 3;
    frame(g, X0, Y0, 0, function () { if (t * p.s < 0) spike(g, h, 6, 1); else { tongue(g, h * 1.1, 8, SH.core, 0.6, sin(k + i) * 3); tongue(g, h, 6, SH.red, 1, sin(k + i) * 3); tongue(g, h * 0.6, 3.5, SH.yel, 1, 0); } }); }
  g.globalAlpha = 1;
} });
X.kind('shoto_dome', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 얼린 공기의 둥근 지붕 → 불이 안에서 터져 조각이 흩어진다
  var el = f * p.dur, R = p.r * out(el / 0.4), br = u01((el - p.tb) / 0.4), i;
  if (br <= 0) { g.globalAlpha = 0.35; g.fillStyle = SH.ice; g.beginPath(); g.ellipse(x, y + 2, R, R * 0.8, 0, PI, 0); g.fill(); g.globalAlpha = 0.9; g.strokeStyle = SH.pale; g.lineWidth = 1.5; g.stroke();
    for (i = 0; i < 6; i++) { var t = PI + PI * (i + 0.5) / 6; g.beginPath(); g.moveTo(x, y + 2 - R * 0.8); g.lineTo(x + cos(t) * R, y + 2 + sin(t) * R * 0.8); g.stroke(); } }
  else for (i = 0; i < (p.lean ? 8 : 14); i++) { var t = PI + PI * hs(i, 4), d = R * (0.7 + br * 1.4 * (0.6 + hs(i, 7))); frame(g, x + cos(t) * d, y + 2 + sin(t) * d * 0.8 + br * br * 20, br * 6 + i, function () { spike(g, 9, 3, 1 - br); }); }
  g.globalAlpha = 1;
} });
function shoto(sid, big) {
  ult(sid, big, 'shoto', { col: big ? SH.org : SH.ice, pose: 'hop', snd: 'freeze',
    mark: function (c, e) {
      var a = Math.atan2(c.cy - c.uy, c.cx - c.ux);
      c.fx('uf_scar', { x: c.ux, y: c.uy + 0.3, a: a, len: dist(c.ux, c.uy, c.cx, c.cy) * 16, w: 2, c: SH.ice, c2: SH.pale, grow: e.dur, dur: 2 });
      if (big) c.fx('shoto_dome', { x: c.cx, y: c.cy, r: 34, tb: e.dur, lean: c.lite, dur: e.dur + 0.5 });
      else c.fx('stain', { x: c.cx, y: c.cy + 0.3, r: 30, c: SH.deep, dur: e.dur + 1.2 });
    },
    beat: function (c) {
      var x = c.cx, y = c.cy, a = Math.atan2(y - c.uy, x - c.ux);
      if (big) { c.boom('boom').shake(0.45).stop(0.08).flash(SH.yel, 0.08).fx('shock', { x: x, y: y, r: 60, c: SH.org, c2: SH.ice, w: 3, dur: 0.6 }); c.fx('shoto_wall', { x: x, y: y, a: a, s: c.s, w: 40, h: 34, lean: c.lite, dur: 0.9 }); c.burst(x, y - 0.4, [SH.org, SH.yel, SH.pale, SH.ice], 22, { spd: 70, up: 40, life: 0.7 }); c.fx('stain', { x: x, y: y + 0.3, r: 40, c: '#8a8a92', dur: 1.2 }); }
      else { c.boom('iceBreak').shake(0.28).stop(0.05); c.fx('shoto_wall', { x: x, y: y, a: a, s: c.s, w: 34, h: 30, lean: c.lite, dur: 1.0 }); c.burst(x, y - 0.3, [SH.ice, SH.pale, SH.org], 12, { spd: 50, up: 30, life: 0.5 }); }
      c.light(x, y, 50, big ? SH.org : SH.ice, 0.8, 0.45);
    } });
}
shoto('w_shoto', false); shoto('w_shoto_x', true);
// ───────── 엔데버 · 제트 번 / 프로미넌스 번 ─────────
//   보통: 등 뒤로 불을 뿜는 불덩이가 길을 따라 곧게 날아가며 몇 번이고 들이받고, 끝에서 터진다. 각성: 온몸의 불이 타오르다 한 줄로 모여 하얗게 뜨거운 불줄기가 길을 쓸고 간다 (땅에 번지는 불과 달리 한 줄기)
var EN = { core: '#8a1a08', red: '#ff4a1a', org: '#ffa02a', yel: '#ffe680', blue: '#9ad8ff', white: '#ffffff' };
X.kind('endeavor_comet', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 불을 뿜으며 날아가는 불덩이
  var d = p.len * Math.min(1, f * 1.2), a = f < 0.85 ? 1 : (1 - f) / 0.15, k = V.calmN ? 0 : time * 30, i;
  frame(g, x, y - 8, p.a, function () {
    for (i = 0; i < 3; i++) { var L = [40, 30, 18][i], w = [9, 7, 4][i]; g.globalAlpha = a * [0.5, 0.9, 1][i]; g.fillStyle = [EN.core, EN.red, EN.yel][i]; g.beginPath(); g.moveTo(d + w, 0); g.quadraticCurveTo(d, -w * 1.4, d - L, sin(k + i) * 3); g.quadraticCurveTo(d, w * 1.4, d + w, 0); g.fill(); }
    dot(g, d + 2, 0, 5, EN.white, a); dot(g, d + 2, 0, 8, EN.org, a * 0.35);
  });
  g.globalAlpha = 1;
} });
X.kind('endeavor_beam', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 한 줄로 모인 불: 바깥은 붉고 심지는 희고 푸르다
  var L = p.len * out(f * 6), w = p.w * (f < 0.7 ? 1 : 1 - (f - 0.7) / 0.3) * (V.calmN ? 1 : 1 + sin(time * 40) * 0.06), a = f < 0.8 ? 1 : (1 - f) / 0.2, i;
  frame(g, x, y - 7, p.a, function () {
    beam(g, 4, L, w, EN.org, EN.red, a); g.globalAlpha = a * 0.9; g.fillStyle = EN.blue; g.fillRect(4, -w * 0.3, L, w * 0.6); g.fillStyle = W; g.fillRect(4, -w * 0.12, L, w * 0.24);
    for (i = 0; i < 8; i++) { var q = (f * 3 + i / 8) % 1; frame(g, 6 + L * q, (hs(i, 3) - 0.5) * w * 2.4, 0, function () { tongue(g, w * 1.2, w * 0.5, EN.red, a * (1 - q), 0); }); }
  });
  g.globalAlpha = 1;
} });
function endeavor(sid, big) {
  ult(sid, big, 'endeavor', { col: EN.org, pose: big ? 'shake' : 'back', snd: 'fireRoar',
    combo: { beats: big ? [0.62, 0.72, 0.82, 0.92, 1.25] : [0.28, 0.4, 0.52, 0.8], w: big ? [1, 1, 1, 1, 2.2] : [1, 1, 1, 1.8], k: 1.52, push: big ? [4] : [3], desc: (DS.SKILLS[sid] || { desc: '' }).desc.replace(/(직선 \d칸)에/, big ? '$1을 다섯 번 쓸어 모두 더해' : '$1을 네 번 들이받아 모두 더해') },
    cast: function (c, B, L) {
      var len = (c.tiles.length + 0.5) * 16;
      if (big) { c.fx('stain', { x: c.ux, y: c.uy + 0.3, r: 30, c: '#3a1408', dur: 2 }); c.ring(c.ux, c.uy, 34, EN.org, { inv: 1, dur: B[0] }); c.at(0.05, function () { c.fx('emit', { x: c.ux, y: c.uy, rate: 14, n: 2, dur: B[0], cols: [EN.yel, EN.org, EN.red], o: { spd: 14, up: 50, grav: -20, life: 0.6, size: 2 } }); }); c.at(B[0] - 0.05, function () { c.fx('endeavor_beam', { x: c.ux, y: c.uy, a: c.ang, len: len, w: 6, dur: B[L] - B[0] + 0.5 }); }); }
      else c.at(B[0] - 0.12, function () { c.fx('endeavor_comet', { x: c.ux, y: c.uy, a: c.ang, len: len, dur: B[L] - B[0] + 0.25 }); c.fx('uf_scar', { x: c.ux, y: c.uy + 0.3, a: c.ang, len: len, w: 2, c: EN.org, c2: EN.yel, grow: B[L] - B[0], dur: 2 }); });
    },
    beat: function (c, i, last) {
      c.hits(function (x, y) { c.burst(x, y - 0.3, [EN.yel, EN.org, EN.red], last ? 6 : 3, { spd: last ? 60 : 40, up: 30, life: 0.45 }); }, 8);
      c.sfx(last ? 'fireRoar' : 'emberPop').shake(last ? (big ? 0.42 : 0.28) : 0.1);
      if (!last) return;
      var e = [c.ux + c.dx * c.tiles.length, c.uy + c.dy * c.tiles.length];
      c.boom('boom').stop(big ? 0.08 : 0.05).light(e[0], e[1], 56, big ? EN.white : EN.org, 0.85, 0.45).fx('shock', { x: e[0], y: e[1], r: big ? 50 : 36, c: EN.org, c2: EN.red, w: 3, dur: 0.6 });
      c.fx('stain', { x: e[0], y: e[1] + 0.3, r: big ? 34 : 24, c: '#3a1408', dur: 2 }); if (big) c.flash(EN.yel, 0.08);
    } });
}
endeavor('w_endeavor', false); endeavor('w_endeavor_x', true);
// ───────── 쿠치키 루키아 · 첫 번째 춤 월백 / 백하벌 ─────────
//   보통: 칼끝이 땅에 흰 원을 한 바퀴 그리고, 원 안이 소리 없이 하얗게 얼어 서리 깃이 번진 뒤 작은 얼음꽃이 돋았다 부서진다. 각성: 원이 세 겹으로 차례로 번지며 넓게 얼고, 얼음꽃이 둘레에 피었다 흩어진다
var RU = { w: '#ffffff', pale: '#e6f0ff', lav: '#c4c8ff', dim: '#7a88c0' };
X.kind('rukia_moon', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 땅의 흰 원: 그려지고 → 안이 얼어 번지고 → 옅어진다
  var el = f * p.dur, q = u01(el / p.tb), fz = u01((el - p.tb) / 0.4), fa = f < 0.7 ? 1 : (1 - f) / 0.3, R = p.r, i, j;
  g.lineWidth = 2.2; g.strokeStyle = RU.w; g.globalAlpha = fa; g.beginPath(); g.ellipse(x, y, R, R * 0.45, 0, -PI / 2, -PI / 2 + TAU * q); g.stroke();
  if (q < 1) { dot(g, x + cos(-PI / 2 + TAU * q) * R, y + sin(-PI / 2 + TAU * q) * R * 0.45, 3, RU.w, 1); g.globalAlpha = 1; return; }
  g.lineWidth = 1.4;
  for (j = 0; j < (p.m ? 3 : 1); j++) { var z = u01(fz * 1.6 - j * 0.35), rr = R * (1 + j * 0.45) * out(z); if (z <= 0) continue;
    oval(g, x, y, rr, rr * 0.45, RU.pale, fa * 0.3 * (1 - j * 0.25)); g.globalAlpha = fa * 0.9; g.strokeStyle = j ? RU.lav : RU.w; g.beginPath(); g.ellipse(x, y, rr, rr * 0.45, 0, 0, TAU); g.stroke(); }
  g.strokeStyle = RU.w; g.lineWidth = 0.9; g.globalAlpha = fa * 0.8;
  for (i = 0; i < 8; i++) { var t = i * TAU / 8 + 0.2, L = R * (p.m ? 1.3 : 0.95) * out(fz); g.beginPath(); g.moveTo(x, y); g.lineTo(x + cos(t) * L, y + sin(t) * L * 0.45);
    for (j = 1; j < 3; j++) { var bx = x + cos(t) * L * j / 3, by = y + sin(t) * L * 0.45 * j / 3; g.moveTo(bx, by); g.lineTo(bx + cos(t + 0.7) * 4, by + sin(t + 0.7) * 2); g.moveTo(bx, by); g.lineTo(bx + cos(t - 0.7) * 4, by + sin(t - 0.7) * 2); } g.stroke(); }
  g.globalAlpha = 1;
} });
function bloom(g, h, a, one) { g.globalAlpha = a; g.fillStyle = RU.lav; g.beginPath(); g.moveTo(0, 0); g.lineTo(-2.5, -h * 0.5); g.lineTo(0, -h); g.lineTo(2.5, -h * 0.5); g.fill(); if (one) return; g.fillStyle = RU.w; g.beginPath(); g.moveTo(0, 0); g.lineTo(-1, -h * 0.5); g.lineTo(0, -h); g.fill(); }
X.kind('rukia_bloom', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 얼음꽃: 돋았다가 금 가서 조각으로 흩어진다
  var up = out(f * 5), br = u01((f - 0.55) / 0.45), n = p.lean ? 6 : 10, i;
  for (i = 0; i < n; i++) { var t = hs(i, 2) * TAU, d = p.r * Math.sqrt(hs(i, 5)), bx = x + cos(t) * d, by = y + sin(t) * d * 0.45, h = (6 + hs(i, 9) * 8) * (p.m ? 1.4 : 1);
    if (!br) frame(g, bx, by, (hs(i, 3) - 0.5) * 0.5, function () { bloom(g, h * up, 1); });
    else for (var j = 0; j < 2; j++) frame(g, bx + (j ? 1 : -1) * br * 8, by - h * 0.5 - br * 6 + br * br * 14, br * 5 * (j ? 1 : -1), function () { bloom(g, h * 0.45, 1 - br, 1); }); }
  g.globalAlpha = 1;
} });
function rukia(sid, big) {
  ult(sid, big, 'rukia', { col: RU.w, pose: 'lunge', snd: 'freeze',
    mark: function (c, e) { c.fx('rukia_moon', { x: c.cx, y: c.cy + 0.2, r: 30, m: big ? 1 : 0, tb: e.dur, dur: e.dur + (big ? 1.5 : 1.2) }); },
    beat: function (c) {
      var x = c.cx, y = c.cy; c.sfx('iceBreak').shake(big ? 0.22 : 0.12).stop(big ? 0.06 : 0.03).light(x, y, 54, RU.pale, 0.7, 0.6);
      c.fx('rukia_bloom', { x: x, y: y + 0.2, r: big ? 36 : 26, m: big ? 1 : 0, lean: c.lite, dur: big ? 1.3 : 1 });
      c.hits(function (hx, hy) { c.burst(hx, hy - 0.3, [RU.w, RU.pale, RU.lav], 4, { spd: 26, up: 22, life: 0.6, grav: 20 }); }, 6);
      if (big) { c.flash(RU.w, 0.06); c.fx('emit', { x: x, y: y, rate: 20, n: 1, dur: 1, cols: [RU.w, RU.pale], o: { spd: 10, up: 16, grav: 8, life: 1, size: 1.5 } }); }
    } });
}
rukia('w_rukia', false); rukia('w_rukia_x', true);

// ───────── 엘사 · 렛 잇 고 / 얼음 궁전 ─────────
//   보통: 땅에 눈꽃이 피고 눈보라가 돌다가, 그 자리에서 끝이 뾰족한 얼음 탑 다섯이 성처럼 솟는다. 각성: 벽과 일곱 탑, 가운데 높은 첨탑 끝의 눈꽃까지 갖춘 궁전이 솟았다가 무너진다
var EL = { face: '#bff4ff', side: '#6ccce8', edge: '#ffffff', deep: '#2a7aa8', snow: '#f4fdff' };
function tower(g, w, h, a) {      // 좁은 탑 몸 + 뾰족한 지붕. 왼쪽은 밝고 오른쪽은 그늘
  g.globalAlpha = a; g.fillStyle = EL.side; g.fillRect(-w, -h, w * 2, h); g.fillStyle = EL.face; g.fillRect(-w, -h, w, h);
  g.beginPath(); g.moveTo(-w - 1.5, -h); g.lineTo(0, -h - w * 3.2); g.lineTo(w + 1.5, -h); g.fillStyle = EL.side; g.fill(); g.beginPath(); g.moveTo(-w - 1.5, -h); g.lineTo(0, -h - w * 3.2); g.lineTo(0, -h); g.fillStyle = EL.face; g.fill();
  g.strokeStyle = EL.edge; g.lineWidth = 0.8; g.beginPath(); g.moveTo(-w, 0); g.lineTo(-w, -h); g.lineTo(0, -h - w * 3.2); g.lineTo(w, -h); g.lineTo(w, 0); g.stroke();
  g.fillStyle = EL.deep; g.fillRect(-0.8, -h * 0.7, 1.6, 3);
}
X.kind('elsa_flake', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 땅에 피는 눈꽃 무늬
  var q = out(f * 3), a = f < 0.7 ? 0.9 : (1 - f) / 0.3 * 0.9, R = p.r * q, i;
  g.globalAlpha = a; g.strokeStyle = EL.face; g.lineWidth = 1.3; g.beginPath();
  for (i = 0; i < 6; i++) { var t = i * TAU / 6 + (V.calmN ? 0 : time * 0.6), cx = cos(t), sy = sin(t) * 0.45; g.moveTo(x, y); g.lineTo(x + cx * R, y + sy * R); g.moveTo(x + cx * R * 0.55, y + sy * R * 0.55); g.lineTo(x + cos(t + 0.45) * R * 0.8, y + sin(t + 0.45) * R * 0.36); g.moveTo(x + cx * R * 0.55, y + sy * R * 0.55); g.lineTo(x + cos(t - 0.45) * R * 0.8, y + sin(t - 0.45) * R * 0.36); }
  g.stroke(); g.globalAlpha = 1;
} });
X.kind('elsa_castle', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 얼음 성: 가운데가 높고 둘레로 낮아지는 탑들, 각성은 벽과 첨탑 눈꽃
  var up = out(f * 4.5), dn = u01((f - 0.55) / 0.45), T = p.m ? [[-30, 18, 3.5], [30, 18, 3.5], [-20, 26, 4], [20, 26, 4], [-10, 36, 4.5], [10, 36, 4.5], [0, 50, 5.5]] : [[-22, 16, 3.5], [22, 16, 3.5], [-11, 24, 4], [11, 24, 4], [0, 34, 5]], i;
  if (p.m) { g.globalAlpha = 0.6 * (1 - dn); g.fillStyle = EL.side; g.fillRect(x - 34, y - 12 * up, 68, 12 * up); g.fillStyle = EL.face; g.fillRect(x - 34, y - 12 * up, 68, 3); }
  for (i = 0; i < T.length; i++) { var t = T[i], h = t[1] * up * (1 - dn * 0.6); frame(g, x + t[0] + dn * t[0] * 0.3, y + 2 + dn * dn * 10, dn * (t[0] / 30), function () { tower(g, t[2], h, 0.72 * (1 - dn)); }); }
  if (p.m && !dn) frame(g, x, y - 50 * up - 22, time, function () { g.globalAlpha = up; g.strokeStyle = EL.edge; g.lineWidth = 1.4; g.beginPath(); for (i = 0; i < 6; i++) { var t = i * TAU / 6; g.moveTo(0, 0); g.lineTo(cos(t) * 7, sin(t) * 7); } g.stroke(); });
  g.globalAlpha = 1;
} });
function elssa(sid, big) {
  ult(sid, big, 'elssa', { col: EL.face, pose: 'shake', snd: 'freeze',
    mark: function (c, e) {
      c.fx('elsa_flake', { x: c.cx, y: c.cy + 0.2, r: big ? 34 : 26, dur: e.dur + 0.9 });
      c.fx('emit', { x: c.cx, y: c.cy, rate: 18, n: 1, dur: e.dur, cols: [EL.snow, EL.face], o: { spd: 30, up: 30, grav: -4, life: 0.6, size: 1.6 } });
    },
    beat: function (c) {
      var x = c.cx, y = c.cy; c.boom('iceBreak').shake(big ? 0.4 : 0.25).stop(big ? 0.07 : 0.04).light(x, y - 1, 60, EL.face, 0.8, 0.6);
      c.fx('elsa_castle', { x: x, y: y + 0.3, m: big ? 1 : 0, dur: big ? 1.3 : 1.05 });
      c.burst(x, y - 0.3, [EL.snow, EL.face, EL.side], big ? 20 : 12, { spd: 60, up: 26, life: 0.6 });
      if (big) c.flash(EL.face, 0.08).fx('shock', { x: x, y: y, r: 54, c: EL.face, c2: EL.edge, w: 2, dur: 0.5 });
    } });
}
elssa('w_elssa', false); elssa('w_elssa_x', true);
// ───────── 간달프 · 너는 지나갈 수 없다 / 백색의 마법사 ─────────
//   보통: 빛나는 지팡이를 땅에 내리꽂자 금이 둘레로 달리고, 선 빛의 판들이 둥글게 일어나 적을 밀어내고 사라진다. 각성: 몸이 하얗게 빛나고 땅 위로 흰 햇살이 납작하게 퍼져 나간다 (위로 솟는 기둥은 없다)
var GA = { w: '#ffffff', gold: '#ffe9a8', pale: '#f6f2e0', wood: '#8a6a44', grey: '#b8b8c0' };
X.kind('gandalf_staff', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 지팡이: 위에서 내리꽂히고 끝의 빛이 번진다
  var d = out(f * 7), a = f < 0.7 ? 1 : (1 - f) / 0.3, sx = x + p.s * 7, top = y - 30 + (1 - d) * -10;
  g.globalAlpha = a; g.strokeStyle = GA.wood; g.lineWidth = 2.2; g.beginPath(); g.moveTo(sx, top); g.lineTo(sx + p.s * 1.5, top + 30); g.stroke();
  dot(g, sx, top - 1, 7 + d * 5, p.m ? GA.w : GA.gold, a * 0.35); dot(g, sx, top - 1, 3.5, GA.w, a); g.globalAlpha = 1;
} });
X.kind('gandalf_ward', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 둥글게 선 빛의 판: 뒤쪽은 옅고 앞쪽은 밝다
  var up = out(f * 4), a = f < 0.45 ? 1 : 1 - (f - 0.45) / 0.55, n = p.lean ? 8 : 14, R = p.r * (0.6 + up * 0.4), i;
  for (i = 0; i < n; i++) { var t = i * TAU / n + 0.1, px = x + cos(t) * R, py = y + sin(t) * R * 0.45, h = p.h * up * (0.8 + hs(i, 3) * 0.3), b = sin(t) > 0 ? 1 : 0.5;
    g.globalAlpha = a * 0.45 * b; g.fillStyle = GA.gold; g.fillRect(px - 2.5, py - h, 5, h); g.globalAlpha = a * 0.9 * b; g.fillStyle = GA.w; g.fillRect(px - 0.7, py - h, 1.4, h); }
  g.globalAlpha = a * 0.8; g.strokeStyle = GA.gold; g.lineWidth = 1.2; g.beginPath(); g.ellipse(x, y, R, R * 0.45, 0, 0, TAU); g.stroke(); g.globalAlpha = 1;
} });
X.kind('gandalf_sun', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 땅 위로 납작하게 퍼지는 흰 햇살
  var R = p.r * out(f * 2.5), a = (f < 0.4 ? 1 : 1 - (f - 0.4) / 0.6) * 0.8, n = p.lean ? 10 : 18, i;
  g.globalAlpha = a; g.fillStyle = GA.w;
  for (i = 0; i < n; i++) { var t = i * TAU / n + 0.05, L = R * (i % 2 ? 0.7 : 1), w = 0.12; g.beginPath(); g.moveTo(x, y); g.lineTo(x + cos(t - w) * L, y + sin(t - w) * L * 0.45); g.lineTo(x + cos(t + w) * L, y + sin(t + w) * L * 0.45); g.fill(); }
  oval(g, x, y, 12, 6, GA.gold, a); g.globalAlpha = 1;
} });
function gandalf(sid, big) {
  ult(sid, big, 'gandalf', { col: big ? GA.w : GA.gold, pose: 'hop', snd: 'holy',
    cast: function (c) { c.fx('gandalf_staff', { x: c.ux, y: c.uy, s: c.s, m: big ? 1 : 0, dur: 1 }); },
    beat: function (c) {
      var x = c.ux, y = c.uy; c.boom('boom').shake(big ? 0.4 : 0.3).stop(big ? 0.08 : 0.05).light(x, y - 1, big ? 70 : 54, GA.w, 0.85, 0.6);
      c.fx('crack', { x: x, y: y + 0.3, r: 34, c: GA.grey, dur: 1.4 });
      c.fx('gandalf_ward', { x: x, y: y + 0.2, r: 34, h: big ? 22 : 16, lean: c.lite, dur: big ? 1.1 : 0.9 });
      c.hits(function (hx, hy) { c.burst(hx, hy - 0.3, [GA.w, GA.gold], 4, { spd: 40, up: 18, life: 0.4 }); }, 8);
      if (big) { c.fx('gandalf_sun', { x: x, y: y + 0.2, r: 80, lean: c.lite, dur: 1 }); c.flash(GA.w, 0.1); c.at(0.25, function () { c.fx('emit', { x: x, y: y, rate: 16, n: 1, dur: 0.8, cols: [GA.w, GA.gold], o: { spd: 26, up: 24, grav: -10, life: 0.7, size: 1.6 } }); }); }
      else c.fx('shock', { x: x, y: y, r: 40, c: GA.gold, c2: GA.w, w: 2, dur: 0.45 });
    } });
}
gandalf('w_gandalf', false); gandalf('w_gandalf_x', true);
})();
