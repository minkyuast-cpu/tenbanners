// 열 개의 깃발 — sk2 의 붓 (8.10.0). 필살기 그림을 한 단계 올리는 공용 붓이다: 빛(더하는 겹), 번짐, 칼자국, 줄기, 번개, 불티, 먼지, 파편.
//   쓰는 곳은 kind 의 draw 안이다 (g 는 그 draw 가 받은 붓). 모두 제 안에서 save · restore 하므로 바깥의 알파와 겹 방식을 건드리지 않는다.
//   바깥에서 정한 g.globalAlpha 는 곱해진다 (조각이 사라질 때 함께 옅어진다). 무작위는 쓰지 않는다: 씨앗(seed)으로 늘 같은 모양이 나온다.
//   가벼운 화면에서는 알갱이 수를 G.n(V, n) 으로 줄여 넘긴다. 쓰는 법과 본보기는 docs/sk2/GFX.md.
(function () {
'use strict';
var DS = globalThis.DS, K = DS.sk2; if (!K) return;
var G = K.G = {}, PI = Math.PI, TAU = PI * 2, sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, sqrt = Math.sqrt;
function hs(i, s) { var v = sin(i * 127.1 + (s || 0) * 311.7) * 43758.5453; return v - Math.floor(v); }
function u01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
function out(f) { f = 1 - u01(f); return 1 - f * f * f; }
G.hs = hs; G.u01 = u01; G.out = out;
G.io = function (f) { f = u01(f); return f * f * (3 - 2 * f); };
G.back = function (f) { f = u01(f) - 1; return 1 + 2.4 * f * f * f + 1.4 * f * f; };      // 살짝 넘쳤다 돌아온다 (튀어나오는 것)
G.env = function (f, i, o) { return f < i ? f / i : f > 1 - o ? max(0, (1 - f) / o) : 1; };      // 들어오고 머물고 나간다
// 폰의 진동 (c = 안무의 Ctx, ms = 밀리초나 [울림, 쉼, 울림 …]). 내 맹주가 쓸 때만, 화면 안일 때만, 설정에서 끄지 않았을 때만.
//   아이폰의 브라우저는 진동을 주지 않는다. 베는 박자마다 20~30, 큰 한 방에 [80,40,150] 쯤
G.buzz = function (c, ms) {
  if (!c || !c.mine || !c.on || c.calm) return;
  var s = DS.G && DS.G.save; if (s && s.opt && s.opt.hap === false) return;
  try { if (typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate(ms); } catch (x) {}
};
G.n = function (V, n) { return V && V.lite ? Math.ceil(n / 2) : n; };
G.t = function (V, time) { return V && V.calmN ? 0 : time; };      // 조용한 화면은 흔들리지 않는다

// ── 빛: 둥근 번짐을 한 번 그려 두고 늘여 쓴다 ─────────────────────────────────
var SPR = {};
function spr(col) {
  var c = SPR[col]; if (c !== undefined) return c;
  if (typeof document === 'undefined') return (SPR[col] = null);
  c = document.createElement('canvas'); c.width = c.height = 64;
  var q = c.getContext('2d'), gr = q.createRadialGradient(32, 32, 0, 32, 32, 32);
  q.fillStyle = col; q.fillRect(0, 0, 64, 64); q.globalCompositeOperation = 'destination-in';
  gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(0.25, 'rgba(0,0,0,0.62)'); gr.addColorStop(0.55, 'rgba(0,0,0,0.2)'); gr.addColorStop(0.8, 'rgba(0,0,0,0.05)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  q.fillStyle = gr; q.fillRect(0, 0, 64, 64);
  return (SPR[col] = c);
}
function blob(g, x, y, r, col, a, sy, add) {
  if (!(a > 0) || !(r > 0)) return; var s = spr(col); if (!s) return;
  g.save(); if (add) g.globalCompositeOperation = 'lighter'; g.globalAlpha *= min(1, a); g.imageSmoothingEnabled = true;
  // 바깥 끝은 거의 비어 있다: 눈에 안 띄는 데까지만 그려 넓이를 줄인다 (남는 진하기가 255 가운데 3 아래인 자리부터 버린다. spr 의 진하기: 0.55 에서 0.2 · 0.8 에서 0.05 · 끝에서 0)
  var A = g.globalAlpha, v, k, c; if (A < 0.012) { g.restore(); return; }
  if (r > 12) { v = 0.012 / A; k = v < 0.05 ? 1 - v * 4 : v < 0.2 ? 0.8 - (v - 0.05) / 0.6 : 0.55; c = 32 * (1 - k); g.drawImage(s, c, c, 64 - 2 * c, 64 - 2 * c, x - r * k, y - r * k * (sy || 1), r * 2 * k, r * 2 * k * (sy || 1)); } else g.drawImage(s, x - r, y - r * (sy || 1), r * 2, r * 2 * (sy || 1));
  g.restore();
}
// 빛나는 번짐 (더하는 겹). sy 는 세로 납작함 (바닥의 빛은 0.4 쯤)
G.glow = function (g, x, y, r, col, a, sy) { blob(g, x, y, r, col, a == null ? 1 : a, sy, true); };
// 덮는 번짐 (연기, 그림자, 먼지처럼 빛나지 않는 것)
G.soft = function (g, x, y, r, col, a, sy) { blob(g, x, y, r, col, a == null ? 1 : a, sy, false); };
// 빛 덩이: 바깥 번짐 + 속 빛 + 흰 심
G.orb = function (g, x, y, r, col, a) { a = a == null ? 1 : a; G.glow(g, x, y, r * 2.4, col, a * 0.55); G.glow(g, x, y, r * 1.25, col, a); G.glow(g, x, y, r * 0.6, '#ffffff', a); };
// 바닥에 깔리는 빛 (물체 발밑, 폭발 자리)
G.pool = function (g, x, y, r, col, a) { G.glow(g, x, y + 4, r, col, a == null ? 0.6 : a, 0.42); };
// 바닥 그림자 (떠 있는 물체 아래)
G.shadow = function (g, x, y, r, a) { G.soft(g, x, y + 5, r, '#000000', a == null ? 0.35 : a, 0.34); };
// 빛 기둥: 아래에서 위로 선 빛 (x, y 는 발밑)
G.pillar = function (g, x, y, w, h, col, a) {
  a = a == null ? 1 : a; var s = spr(col), s2 = spr('#ffffff'); if (!s || !(a > 0)) return;
  g.save(); g.globalCompositeOperation = 'lighter'; g.imageSmoothingEnabled = true;
  var A = g.globalAlpha; g.globalAlpha = A * min(1, a * 0.7); g.drawImage(s, x - w, y - h, w * 2, h * 1.12);
  g.globalAlpha = A * min(1, a); g.drawImage(s, x - w * 0.5, y - h, w, h * 1.08); g.drawImage(s2, x - w * 0.2, y - h * 0.96, w * 0.4, h);
  g.restore(); G.pool(g, x, y, w * 1.5, col, a * 0.7);
};

// ── 고리와 섬광 ─────────────────────────────────────────────────────────
// 퍼지는 고리. o: { w 굵기 3 · sq 납작함 0.46 (0 이면 둥근 고리) · core 흰 심 (기본 켬) }
G.ring = function (g, x, y, r, col, a, o) {
  if (!(a > 0) || !(r > 0)) return; o = o || {}; var w = o.w || 3, sq = o.sq == null ? 0.46 : o.sq || 1;
  g.save(); g.globalCompositeOperation = 'lighter'; var A = g.globalAlpha; g.translate(x, y); g.scale(1, sq);
  if (A * a < 0.014) { g.restore(); return; }
  g.strokeStyle = col; if (A * a * 0.28 > 0.012) { g.globalAlpha = A * a * 0.28; g.lineWidth = w * 2.6; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke(); }
  g.globalAlpha = A * a * 0.85; g.lineWidth = w; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke();
  if (o.core !== false) { g.strokeStyle = '#ffffff'; g.globalAlpha = A * a * 0.9; g.lineWidth = max(0.6, w * 0.34); g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke(); }
  g.restore();
};
// 네 갈래 빛 (맞는 순간의 반짝임, 칼끝의 빛)
G.flare = function (g, x, y, r, col, a, rot) {
  if (!(a > 0) || !(r > 0)) return; var i, k;
  G.glow(g, x, y, r * 0.9, col, a);
  g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= min(1, a); g.translate(x, y); g.rotate(rot || 0); g.fillStyle = '#ffffff';
  for (i = 0; i < 2; i++) { k = i ? 0.62 : 1; g.beginPath(); g.moveTo(-r * k, 0); g.lineTo(0, -r * 0.09); g.lineTo(r * k, 0); g.lineTo(0, r * 0.09); g.fill(); g.rotate(PI / 2); }
  g.restore();
};
// 사방으로 뻗는 빠른 줄 (맞는 순간, 돌진의 시작). r0 에서 r1 까지
G.lines = function (g, x, y, r0, r1, n, seed, col, a, sq) {
  if (!(a > 0)) return; var i, an, q, w, c, s, k0, k1;
  g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= min(1, a); g.fillStyle = col; sq = sq || 1;
  for (i = 0; i < n; i++) {
    an = (i + hs(i, seed) * 0.8) / n * TAU; q = 0.55 + 0.45 * hs(i, seed + 3); w = 0.035 + 0.03 * hs(i, seed + 5); c = cos(an); s = sin(an) * sq; k0 = r0 + (r1 - r0) * (1 - q) * 0.5; k1 = r0 + (r1 - r0) * q;
    g.beginPath(); g.moveTo(x + c * k0, y + s * k0); g.lineTo(x + cos(an + w) * k1, y + sin(an + w) * sq * k1); g.lineTo(x + cos(an - w) * k1, y + sin(an - w) * sq * k1); g.fill();
  }
  g.restore();
};
// 맞는 순간 한 묶음: 섬광 + 고리 + 빠른 줄 + 네 갈래 빛. f 는 0~1 (조각의 나이)
G.hit = function (g, x, y, r, f, col, seed) {
  var k = out(f), a = 1 - u01(f);
  if (f < 0.3) G.glow(g, x, y, r * (0.9 + f * 2), '#ffffff', (0.3 - f) / 0.3 * 0.9);
  G.glow(g, x, y, r * (0.7 + k * 0.6), col, a * 0.8);
  G.ring(g, x, y + 3, r * (0.25 + k * 0.95), col, a * a, { w: 2.4 * (1 - f) + 0.6 });
  G.lines(g, x, y, r * (0.3 + k * 0.5), r * (0.7 + k * 0.9), 9, seed || 1, '#ffffff', a * (f < 0.5 ? 1 : 2 - f * 2) * 0.8, 0.8);
  if (f < 0.45) G.flare(g, x, y, r * (0.7 + f), col, 1 - f / 0.45, 0.4);
};

// ── 칼자국 · 줄기 · 번개 ────────────────────────────────────────────────
// 초승달 칼자국. ang 는 벤 쪽의 한가운데 방향, R 은 반지름, f 는 0~1.
//   o: { arc 벌어진 각 2.2 · w 굵기 0.3 (R 의 몫) · dir 도는 쪽 1/-1 · sq 납작함 1 · stay 다 그린 뒤 남는 시간의 몫 0.45
//        lag 꼬리가 늦게 떠나는 시간 0.12 · tail 꼬리가 따라오는 몫 0.9 (작을수록 초승달이 길게 남는다) }
G.slash = function (g, x, y, ang, R, f, col, o) {
  o = o || {}; var arc = o.arc || 2.2, w = (o.w || 0.3) * R, dir = o.dir || 1, sq = o.sq || 1, stay = o.stay == null ? 0.45 : o.stay;
  var grow = out(f / (1 - stay)), a = f < 1 - stay ? 1 : max(0, (1 - f) / stay), h = ang + dir * arc * (grow - 0.5), t = ang + dir * arc * (out(max(0, f - (o.lag == null ? 0.12 : o.lag)) / (1 - stay)) * (o.tail == null ? 0.9 : o.tail) - 0.5) - dir * 0.02;
  if (!(a > 0)) return; var n = 14, i, q, an, th, pass, k, A;
  g.save(); g.globalCompositeOperation = 'lighter'; A = g.globalAlpha; g.translate(x, y); g.scale(1, sq);
  for (pass = 0; pass < 3; pass++) {
    k = pass === 0 ? 1.5 : pass === 1 ? 1 : 0.42; g.fillStyle = pass === 2 ? '#ffffff' : col; g.globalAlpha = A * a * (pass === 0 ? 0.22 : pass === 1 ? 0.9 : 1);
    g.beginPath();
    for (i = 0; i <= n; i++) { q = i / n; an = t + (h - t) * q; g[i ? 'lineTo' : 'moveTo'](cos(an) * (R + (pass === 0 ? w * 0.25 : 0)), sin(an) * (R + (pass === 0 ? w * 0.25 : 0))); }
    for (i = n; i >= 0; i--) { q = i / n; an = t + (h - t) * q; th = w * k * Math.pow(sin(PI * Math.pow(q, 1.6)), 0.8); g.lineTo(cos(an) * (R - th), sin(an) * (R - th)); }
    g.fill();
  }
  g.restore();
  if (f < 1 - stay) G.flare(g, x + cos(h) * R, y + sin(h) * R * sq, w * 0.9, col, 0.9, h);
};
// 뾰족한 줄기 (찌르기, 날아가는 탄, 화살의 자취). 굵은 쪽이 (x1, y1)
G.streak = function (g, x0, y0, x1, y1, w, col, a) {
  if (!(a > 0)) return; var dx = x1 - x0, dy = y1 - y0, L = sqrt(dx * dx + dy * dy) || 1, nx = -dy / L, ny = dx / L, pass, k, A;
  g.save(); g.globalCompositeOperation = 'lighter'; A = g.globalAlpha;
  for (pass = 0; pass < 3; pass++) {
    k = pass === 0 ? 2.4 : pass === 1 ? 1 : 0.4; g.fillStyle = pass === 2 ? '#ffffff' : col; g.globalAlpha = A * min(1, a) * (pass === 0 ? 0.22 : pass === 1 ? 0.85 : 1);
    g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1 - dx * 0.16 + nx * w * k, y1 - dy * 0.16 + ny * w * k); g.lineTo(x1, y1); g.lineTo(x1 - dx * 0.16 - nx * w * k, y1 - dy * 0.16 - ny * w * k); g.fill();
  }
  g.restore(); G.glow(g, x1, y1, w * 3.2, col, a * 0.9);
};
// 빛줄기 (레이저, 기공포). w 는 속 줄기의 굵기, flick 는 떨림 (time 을 넘기면 살아 있다)
G.beam = function (g, x0, y0, x1, y1, w, col, a, flick) {
  if (!(a > 0)) return; var k = 1 + 0.12 * sin((flick || 0) * 43), A, i, ws = [w * 3.4 * k, w * 1.7 * k, w * 0.7], as = [0.2, 0.75, 1];
  g.save(); g.globalCompositeOperation = 'lighter'; A = g.globalAlpha; g.lineCap = 'round';
  for (i = 0; i < 3; i++) { g.strokeStyle = i === 2 ? '#ffffff' : col; g.globalAlpha = A * min(1, a) * as[i]; g.lineWidth = ws[i]; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); }
  g.restore(); G.orb(g, x0, y0, w * 1.6, col, a * 0.9); G.orb(g, x1, y1, w * 2.1 * k, col, a);
};
// 번개. o: { jit 흔들림 7 · segs 마디 7 · w 굵기 1.6 · fork 곁가지 수 2 }
G.bolt = function (g, x0, y0, x1, y1, col, a, seed, o) {
  if (!(a > 0)) return; o = o || {}; var jit = o.jit == null ? 7 : o.jit, n = o.segs || 7, w = o.w || 1.6, fork = o.fork == null ? 2 : o.fork;
  var dx = x1 - x0, dy = y1 - y0, L = sqrt(dx * dx + dy * dy) || 1, nx = -dy / L, ny = dx / L, pts = [], i, q, j, A, pass, b, bx, by, ba, bl;
  for (i = 0; i <= n; i++) { q = i / n; j = i && i < n ? (hs(i, seed) - 0.5) * 2 * jit : 0; pts.push([x0 + dx * q + nx * j, y0 + dy * q + ny * j]); }
  g.save(); g.globalCompositeOperation = 'lighter'; A = g.globalAlpha; g.lineJoin = 'round'; g.lineCap = 'round';
  for (pass = 0; pass < 3; pass++) {
    g.strokeStyle = pass === 2 ? '#ffffff' : col; g.globalAlpha = A * min(1, a) * (pass === 0 ? 0.22 : pass === 1 ? 0.8 : 1); g.lineWidth = pass === 0 ? w * 4.2 : pass === 1 ? w * 1.8 : w * 0.7;
    g.beginPath(); for (i = 0; i <= n; i++) g[i ? 'lineTo' : 'moveTo'](pts[i][0], pts[i][1]); g.stroke();
    if (pass) for (b = 0; b < fork; b++) {
      i = 1 + Math.floor(hs(b, seed + 7) * (n - 2)); bx = pts[i][0]; by = pts[i][1]; ba = Math.atan2(dy, dx) + (hs(b, seed + 9) - 0.5) * 1.8; bl = L * (0.12 + 0.14 * hs(b, seed + 11));
      g.lineWidth *= 0.6; g.beginPath(); g.moveTo(bx, by); g.lineTo(bx + cos(ba) * bl * 0.5 + nx * 3, by + sin(ba) * bl * 0.5 + ny * 3); g.lineTo(bx + cos(ba) * bl, by + sin(ba) * bl); g.stroke();
    }
  }
  g.restore(); G.glow(g, x1, y1, w * 6, col, a * 0.8);
};

// ── 알갱이 (씨앗으로 정해진 길을 따른다) ─────────────────────────────────────
// 튀는 불티. o: { n 10 · r 퍼지는 거리 26 · grav 떨어짐 16 · len 꼬리 6 · up 위로 쏠림 0.35 · w 굵기 1.3 }
G.sparks = function (g, x, y, f, seed, col, o) {
  o = o || {}; var n = o.n || 10, r = o.r || 26, gr = o.grav == null ? 16 : o.grav, len = o.len || 6, up = o.up == null ? 0.35 : o.up, i, an, sp, k, px, py, vx, vy, m, A, a = 1 - u01(f);
  if (!(a > 0)) return; k = out(f);
  g.save(); g.globalCompositeOperation = 'lighter'; A = g.globalAlpha; g.lineCap = 'round'; g.lineWidth = o.w || 1.3;
  for (i = 0; i < n; i++) {
    an = hs(i, seed) * TAU; sp = r * (0.35 + 0.65 * hs(i, seed + 2)); vx = cos(an) * sp; vy = sin(an) * sp * 0.7 - sp * up;
    px = x + vx * k; py = y + vy * k + gr * f * f; m = sqrt(vx * vx + vy * vy) || 1;
    g.strokeStyle = hs(i, seed + 4) < 0.4 ? '#ffffff' : col; g.globalAlpha = A * a * (0.6 + 0.4 * hs(i, seed + 6));
    g.beginPath(); g.moveTo(px, py); g.lineTo(px - vx / m * len * a, py - (vy / m - gr * f * 0.08) * len * a); g.stroke();
  }
  g.restore();
};
// 떠오르는 불티 · 빛가루 (머무는 것 위에). w × h 넓이에서 위로 흐른다
G.embers = function (g, x, y, w, h, time, seed, col, n, a) {
  var i, q, px, py; a = a == null ? 1 : a;
  for (i = 0; i < n; i++) { q = (time * (0.35 + 0.4 * hs(i, seed)) + hs(i, seed + 1)) % 1; px = x + (hs(i, seed + 2) - 0.5) * w + sin(time * 2.2 + i) * 2.5; py = y - q * h; G.glow(g, px, py, 1.8 + 1.6 * hs(i, seed + 3), i % 3 ? col : '#ffffff', a * sin(PI * q)); }
};
// 먼지 · 연기 뭉치 (덮는 번짐). o: { n 6 · r 퍼지는 거리 18 · s 뭉치 크기 9 · rise 떠오름 6 · flat 납작하게 깔림 }
G.puff = function (g, x, y, f, seed, col, a, o) {
  o = o || {}; var n = o.n || 6, r = o.r || 18, s = o.s || 9, rise = o.rise == null ? 6 : o.rise, i, an, k = out(f), al = (a == null ? 0.5 : a) * (1 - u01(f));
  if (!(al > 0)) return;
  for (i = 0; i < n; i++) { an = hs(i, seed) * TAU; G.soft(g, x + cos(an) * r * k * (0.5 + 0.5 * hs(i, seed + 1)), y + sin(an) * r * k * (o.flat ? 0.3 : 0.55) - rise * f * (0.4 + hs(i, seed + 2)), s * (0.7 + 0.6 * hs(i, seed + 3)) * (0.6 + 0.6 * k), col, al, o.flat ? 0.6 : 1); }
};
// 튀는 파편 (돌, 얼음, 나무). 포물선으로 날아 돌며 떨어진다. o: { n 7 · r 24 · h 솟는 높이 20 · s 크기 3 · dark 어두운 면 }
G.debris = function (g, x, y, f, seed, col, o) {
  o = o || {}; var n = o.n || 7, r = o.r || 24, h = o.h || 20, s = o.s || 3, i, an, d, px, py, sz, a = f > 0.8 ? (1 - f) / 0.2 : 1;
  if (!(a > 0)) return;
  g.save(); g.globalAlpha *= a;
  for (i = 0; i < n; i++) {
    an = hs(i, seed) * TAU; d = r * (0.4 + 0.6 * hs(i, seed + 1)); px = x + cos(an) * d * f; py = y + sin(an) * d * f * 0.5 - h * (0.5 + 0.5 * hs(i, seed + 2)) * 4 * f * (1 - f); sz = s * (0.6 + 0.8 * hs(i, seed + 3));
    g.save(); g.translate(px, py); g.rotate(f * (4 + 6 * hs(i, seed + 4)) * (i % 2 ? 1 : -1));
    g.fillStyle = o.dark || '#00000055'; g.beginPath(); g.moveTo(-sz, sz * 0.7); g.lineTo(sz * 0.2, -sz); g.lineTo(sz, sz * 0.6); g.fill();
    g.fillStyle = col; g.beginPath(); g.moveTo(-sz, sz * 0.5); g.lineTo(sz * 0.1, -sz); g.lineTo(sz * 0.55, sz * 0.3); g.fill(); g.restore();
  }
  g.restore();
};
// 바닥의 금. col 을 주면 틈에서 빛이 샌다 (용암, 번개, 저주). a 는 진하기
G.crack = function (g, x, y, r, seed, a, col) {
  if (!(a > 0)) return; var n = 6, i, j, an, px, py, d, pass, A;
  g.save(); A = g.globalAlpha; g.lineCap = 'round'; g.lineJoin = 'round';
  for (pass = col ? 0 : 1; pass < 2; pass++) {
    if (pass === 0) { g.globalCompositeOperation = 'lighter'; g.strokeStyle = col; g.globalAlpha = A * a * 0.7; g.lineWidth = 3.2; } else { g.globalCompositeOperation = 'source-over'; g.strokeStyle = '#1a1418'; g.globalAlpha = A * a * 0.8; g.lineWidth = 1.2; }
    for (i = 0; i < n; i++) {
      an = (i + hs(i, seed) * 0.7) / n * TAU; px = x; py = y + 4; g.beginPath(); g.moveTo(px, py);
      for (j = 1; j <= 3; j++) { d = r * j / 3 * (0.6 + 0.4 * hs(i * 7 + j, seed + 1)); an += (hs(i * 5 + j, seed + 2) - 0.5) * 0.7; px = x + cos(an) * d; py = y + 4 + sin(an) * d * 0.46; g.lineTo(px, py); }
      g.stroke();
    }
  }
  g.restore(); if (col) G.pool(g, x, y, r * 0.8, col, a * 0.45);
};
// 불꽃: 흔들리는 혀 여럿 (x, y 는 밑동). cols 는 바깥에서 속으로 [붉은, 주황, 노랑]
G.fire = function (g, x, y, w, h, time, seed, a, cols) {
  if (!(a > 0)) return; cols = cols || ['#ff4a1c', '#ff9a2a', '#ffe27a']; var n = 5, i, L, k, bx, hh, ww, sw, A;
  g.save(); g.globalCompositeOperation = 'lighter'; A = g.globalAlpha;
  for (L = 0; L < 3; L++) {
    k = 1 - L * 0.26; g.fillStyle = cols[L]; g.globalAlpha = A * min(1, a) * (L === 0 ? 0.55 : 0.8);
    for (i = 0; i < n; i++) {
      bx = x + (i / (n - 1) - 0.5) * w * 0.8 * k; hh = h * k * (0.55 + 0.45 * abs(sin(time * (3 + hs(i, seed) * 3) + i * 1.9))) * (1 - abs(i / (n - 1) - 0.5) * 0.9); ww = w / n * 1.25 * k; sw = sin(time * 5 + i * 2.3) * ww * 0.5;
      g.beginPath(); g.moveTo(bx - ww, y); g.quadraticCurveTo(bx - ww * 0.9 + sw * 0.4, y - hh * 0.55, bx + sw, y - hh); g.quadraticCurveTo(bx + ww * 0.9 + sw * 0.4, y - hh * 0.55, bx + ww, y); g.fill();
    }
  }
  g.restore(); G.pool(g, x, y - 2, w * 0.9, cols[1], a * 0.6);
};
// 흩날리는 것 (꽃잎, 눈, 깃털, 나뭇잎, 종이). 넓이 w × h 를 위에서 아래로 흐른다. o: { s 크기 2.4 · fall 빠르기 0.3 · sway 흔들림 6 · round 둥글게(눈) }
G.drift = function (g, x, y, w, h, time, seed, cols, n, a, o) {
  if (!(a > 0)) return; o = o || {}; var s = o.s || 2.4, fall = o.fall || 0.3, sway = o.sway == null ? 6 : o.sway, i, q, px, py, fl;
  g.save(); g.globalAlpha *= min(1, a);
  for (i = 0; i < n; i++) {
    q = (time * fall * (0.6 + 0.8 * hs(i, seed)) + hs(i, seed + 1)) % 1; px = x + (hs(i, seed + 2) - 0.5) * w + sin(time * 1.6 + i * 1.3) * sway; py = y - h + q * h; fl = o.round ? 1 : cos(time * 3.1 + i * 2.1);
    g.save(); g.globalAlpha *= sin(PI * q); g.translate(px, py); if (!o.round) g.rotate(time * 1.4 + i); g.fillStyle = cols[i % cols.length];
    g.beginPath(); g.ellipse(0, 0, s * (0.7 + 0.6 * hs(i, seed + 3)), max(0.4, s * 0.55 * abs(fl)), 0, 0, TAU); g.fill(); g.restore();
  }
  g.restore();
};
// 물보라 (왕관 꼴로 솟았다 떨어진다)
G.splash = function (g, x, y, r, f, seed, col, a) {
  a = (a == null ? 1 : a) * (1 - u01(f)); if (!(a > 0)) return; var n = 9, i, an, d, px, py, k = out(f);
  G.ring(g, x, y + 3, r * (0.3 + k * 0.8), col, a * 0.8, { w: 2 });
  g.save(); g.globalAlpha *= a;
  for (i = 0; i < n; i++) {
    an = (i + hs(i, seed) * 0.5) / n * TAU; d = r * (0.5 + 0.4 * hs(i, seed + 1)); px = x + cos(an) * d * k; py = y + sin(an) * d * k * 0.4 - r * 0.9 * (0.6 + 0.4 * hs(i, seed + 2)) * 4 * f * (1 - f);
    g.fillStyle = col; g.beginPath(); g.ellipse(px, py, 1.6, 2.6, 0, 0, TAU); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(px - 0.4, py - 0.8, 0.8, 0, TAU); g.fill();
  }
  g.restore(); G.soft(g, x, y + 3, r * (0.5 + k * 0.5), '#ffffff', a * 0.35, 0.4);
};

// ── 물체를 그릴 때 ─────────────────────────────────────────────────────
// 빛깔을 밝히거나 어둡게 (k 는 -1~1). 물체는 어두운 면 · 제 빛깔 · 밝은 면 셋으로 칠한다
// 먼지 덩이 한 무더기: 뭉게뭉게 부풀어 오르며 천천히 떠올랐다가 옅어진다. 뿌연 번짐이 아니라 또렷한 세 겹 덩이다 (진심 펀치의 흙먼지).
//   q 0~1 = 나이, a = 진하기 (부르는 쪽에서 1 - q^2 쯤으로 줄인다), big = 큰 무더기, cols = [그늘, 몸, 밝은 곳] (없으면 흙빛)
G.dust = function (g, x, y, q, seed, a, big, cols) {
  if (!(a > 0.01)) return; var n = big ? 8 : 5, k = 1 - Math.pow(1 - u01(q), 3), C = cols || ['#a8946e', '#d2c09a', '#efe4c6'], i;
  function ball(col, cx, cy, rx, ry) { g.fillStyle = col; g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, TAU); g.fill(); }
  g.save(); g.globalAlpha *= a;
  for (i = 0; i < n; i++) { var an = hs(i, seed) * TAU, d = (big ? 30 : 15) * k * (0.45 + 0.55 * hs(i, seed + 1)), r = (big ? 11 : 7) * (0.55 + 0.75 * k) * (0.7 + 0.6 * hs(i, seed + 2)), cx = x + cos(an) * d, cy = y + sin(an) * d * 0.42 - (6 + 14 * hs(i, seed + 3)) * q - r * 0.3;
    ball(C[0], cx, cy + r * 0.22, r * 1.06, r * 0.9); ball(C[1], cx, cy, r, r * 0.84); ball(C[2], cx - r * 0.22, cy - r * 0.26, r * 0.62, r * 0.48); }
  g.restore();
};
// 말풍선 한마디 (kind 'sk2_say'). 쓰는 이의 등 쪽 옆, 머리 높이에 뜬다 (머리 위는 기술 이름표와 한 줄 대사의 자리라 가린다).
//   등 쪽에 화면이 모자라면 발밑으로 내려간다. 화면 밖으로 나가지 않는다.
//   c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: '간다!', dur: 0.9, s: 1 | -1 (쓰는 이가 보는 쪽. 풍선은 그 반대쪽에 뜬다), c: [테, 종이, 글자] (없으면 검정 · 흰 · 검정), big: 1 (큰 글씨) })
//   글자는 붓 덧칠을 거치지 않은 화면에만 쓸 수 있어 이름이 sk2_ 로 시작한다. 한마디는 여덟 자 안쪽으로 짧게
G.say = function (g, V, x, y, T, f, dur, o) {
  o = o || {}; var el = f * dur, a = G.env(f, 0.07 / dur, 0.25 / dur), k = V.calmN ? 1 : G.back(u01(el / 0.18)), C = o.c || ['#141414', '#ffffff', '#141414'], fs = o.big ? 10.5 : 8.5, s = o.s < 0 ? -1 : 1;
  if (!(a > 0) || !T) return;
  g.save(); g.font = '700 ' + fs + 'px "TB Body B", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  var w = g.measureText(T).width + 11, h = fs + 6.5, vk = V.k || 2, x0 = V.cam ? V.cam.x + 3 : x - 999, x1 = V.cam ? V.cam.x + V.W / vk - 3 : x + 999;
  var bx = x - s * (w / 2 + 13), by = y - 10, side = bx - w / 2 >= x0 && bx + w / 2 <= x1, P;
  if (!side) { bx = max(x0 + w / 2, min(x1 - w / 2, x)); by = y + 20; }
  g.globalAlpha *= a; g.translate(bx, by); g.scale(k, k);
  function shape(m) {
    g.beginPath(); g.moveTo(-w / 2 - m, -h / 2 - m); g.lineTo(w / 2 + m, -h / 2 - m); g.lineTo(w / 2 + m, h / 2 + m); g.lineTo(-w / 2 - m, h / 2 + m); g.closePath(); g.fill();
    g.beginPath();
    if (side) { g.moveTo(s * (w / 2 - 1), -3.4 - m); g.lineTo(s * (w / 2 + 6.5 + m * 1.6), 1.5); g.lineTo(s * (w / 2 - 1), 3.4 + m); }      // 꼬리: 쓰는 이 쪽으로
    else { var tx = max(-w / 2 + 5, min(w / 2 - 5, x - bx)); g.moveTo(tx - 3.6 - m, -h / 2 + 1); g.lineTo(tx, -h / 2 - 5.5 - m * 1.6); g.lineTo(tx + 3.6 + m, -h / 2 + 1); }
    g.closePath(); g.fill();
  }
  g.fillStyle = C[0]; shape(1.2); g.fillStyle = C[1]; shape(0); g.fillStyle = C[2] || C[0]; g.fillText(T, 0, 0.3);
  g.restore();
};
if (DS.skfx && DS.skfx.kind) DS.skfx.kind('sk2_say', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var w = p.tid != null && V.vu ? V.vu[p.tid] : null; if (w) { p.lx = w.x; p.ly = w.y; }
  var ux = p.lx != null ? p.lx : p.x, uy = p.ly != null ? p.ly : p.y;
  G.say(g, V, ux * 16 + 8, uy * 16 + 4, p.T, f, p.dur, p);
} });
G.tone = function (col, k) {
  var m = /^#?([0-9a-f]{6})/i.exec(col); if (!m) return col; var v = parseInt(m[1], 16), r = v >> 16, gg = v >> 8 & 255, b = v & 255, t = k < 0 ? 0 : 255, q = abs(k);
  r = Math.round(r + (t - r) * q); gg = Math.round(gg + (t - gg) * q); b = Math.round(b + (t - b) * q);
  return '#' + (1 << 24 | r << 16 | gg << 8 | b).toString(16).slice(1);
};
// 칼날 한 자루: 등 · 날 · 빛나는 날끝 · 코등이 · 손잡이. (x, y) 는 손잡이 끝, ang 은 날이 향하는 쪽, len 은 날 길이
G.blade = function (g, x, y, ang, len, w, col, o) {
  o = o || {}; var hilt = o.hilt || '#5a4634', gd = o.guard || '#d8b450', hl = len * 0.2;
  g.save(); g.translate(x, y); g.rotate(ang);
  g.fillStyle = '#14101a'; g.beginPath(); g.moveTo(hl - 1, -w - 1); g.lineTo(hl + len * 0.86, -w - 1); g.lineTo(hl + len + 2, 0); g.lineTo(hl + len * 0.86, w + 1); g.lineTo(hl - 1, w + 1); g.fill();
  g.fillStyle = G.tone(col, -0.35); g.beginPath(); g.moveTo(hl, -w); g.lineTo(hl + len * 0.86, -w); g.lineTo(hl + len, 0); g.lineTo(hl, 0); g.fill();
  g.fillStyle = col; g.beginPath(); g.moveTo(hl, 0); g.lineTo(hl + len, 0); g.lineTo(hl + len * 0.86, w); g.lineTo(hl, w); g.fill();
  g.fillStyle = G.tone(col, 0.7); g.fillRect(hl + len * 0.06, w * 0.35, len * 0.74, max(0.6, w * 0.28));
  g.fillStyle = '#14101a'; g.fillRect(hl - 3, -w * 2.2 - 1, 4, w * 4.4 + 2); g.fillStyle = gd; g.fillRect(hl - 2, -w * 2.2, 2, w * 4.4);
  g.fillStyle = '#14101a'; g.fillRect(-1, -w * 0.8 - 1, hl - 1, w * 1.6 + 2); g.fillStyle = hilt; g.fillRect(0, -w * 0.8, hl - 2, w * 1.6);
  g.restore(); if (o.glint) G.flare(g, x + cos(ang) * (hl + len * 0.8), y + sin(ang) * (hl + len * 0.8), w * 3, '#ffffff', o.glint, 0.5);
};
// 미리 구운 그림(캔버스)의 공용 창고. 빈 객체처럼 쓴다: var S = G.store(); S[key] = canvas; S[key]
//   모든 창고가 한도(기본 64MB)를 함께 쓰고, 넘으면 15초 넘게 안 꺼낸 것부터 버린다 (버려진 것은 다음에 다시 굽는다). 오래 하거나 도감을 훑어도 휴대폰의 그림 기억이 차지 않는다.
//   그러니 구운 그림은 그릴 때마다 창고에서 꺼낸다 (조각의 칸에 오래 쥐고 있으면 버려지지 않는다).
var ST = G.storeStat = { max: 64 * 1048576, keep: 15000, bytes: 0, n: 0, drop: 0 }, ALL = new Map(), SN = 0;
function now() { return typeof performance !== 'undefined' ? performance.now() : Date.now(); }
function size(v) { var b = 0, i; if (!v || typeof v !== 'object') return 0; if (v.width > 0 && v.height > 0 && v.getContext) return v.width * v.height * 4; if (Array.isArray(v)) for (i = 0; i < v.length; i++) b += size(v[i]); return b; }
G.store = function () {
  var id = ++SN;
  return new Proxy({}, {
    get: function (o, k) { var v = o[k], e; if (v && typeof k === 'string') { e = ALL.get(id + ' ' + k); if (e) e.t = now(); } return v; },
    set: function (o, k, v) { var q = id + ' ' + String(k), old = ALL.get(q), t = now(), b = size(v), L; if (old) { ST.bytes -= old.b; ALL.delete(q); } o[k] = v; if (b) { ALL.set(q, { o: o, k: k, b: b, t: t }); ST.bytes += b; }
      if (ST.bytes > ST.max) { L = []; ALL.forEach(function (e, q2) { if (q2 !== q && t - e.t > ST.keep) L.push([e.t, q2, e]); }); L.sort(function (x, y) { return x[0] - y[0]; }); for (var i = 0; i < L.length && ST.bytes > ST.max * 0.75; i++) { delete L[i][2].o[L[i][2].k]; ALL.delete(L[i][1]); ST.bytes -= L[i][2].b; ST.drop++; } }
      ST.n = ALL.size; return true; }
  });
};
// 배경이나 큰 물건을 따로 그린 캔버스의 아랫단과 양옆을 옅게 지운다 (잔디로 녹는다. 자로 자른 듯한 끝이 남지 않는다).
//   G.fade(캔버스, 아래 24, 옆 40, 배율 1): 길이는 게임의 픽셀, 배율은 그 캔버스를 몇 배로 그렸는가. 밑변은 캔버스의 맨 아래다
G.fade = function (cv, b, s, k) {
  var q = cv && cv.getContext && cv.getContext('2d'), w, h, g, i; if (!q) return cv; k = k || 1; b = (b == null ? 24 : b) * k; s = (s == null ? 40 : s) * k; w = cv.width; h = cv.height; q.save(); q.setTransform(1, 0, 0, 1, 0, 0); q.globalAlpha = 1; q.globalCompositeOperation = 'destination-out';
  if (b > 0) { g = q.createLinearGradient(0, h - b, 0, h); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.55, 'rgba(0,0,0,0.45)'); g.addColorStop(1, 'rgba(0,0,0,1)'); q.fillStyle = g; q.fillRect(0, h - b, w, b); }
  if (s > 0) for (i = 0; i < 2; i++) { g = q.createLinearGradient(i ? w : 0, 0, i ? w - s : s, 0); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.35, 'rgba(0,0,0,0.85)'); g.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = g; q.fillRect(i ? w - s : 0, 0, s, h); }
  q.restore(); return cv;
};
// 마지막 타에 세울 큰 그림을 시전하는 동안 하나씩 미리 굽는다 (한꺼번에 구우면 그 한 장이 멈칫한다).
//   G.warm(c, [function () { 굽는함수(); }, …]): cast 의 맨 앞에서 부른다. 0.05초에 하나씩이고, 이미 구운 것은 그냥 지나간다
G.warm = function (c, L) {
  var n = 0; if (!c || !c.at || !L || !L.length) return c;
  (function go() { if (n < L.length) c.at(0.05, function () { try { L[n++](); } finally { go(); } }); })(); return c;
};
})();
