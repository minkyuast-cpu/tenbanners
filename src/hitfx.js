// 평타(기본 공격)의 모습. 도구(K) · 작은 그림(G) · 맞는 자리(M) · 사람마다의 표(T). 쓰는 법: docs/hero100/HITFX.md
//   DS.HITFX.set('musashi', { c: ['#빛', '#그늘', '#심'], hits: [1타, 2타, 막타], hit: '맞는 자리', body: '몸짓', snd: '소리', aw: {각성}, crit: [덤] })
// 그림만 바꾼다. 싸움의 셈 · 엔진의 난수 · 저장은 읽기만 한다. 흔들리는 자리는 차례(sd)로 정해 난수를 쓰지 않는다.
// 표가 없는 사람은 병과 × 무기 계열, 용병은 종류, 몬스터와 보스는 무리(그늘 · 별 · 끊긴 · 기계 · 반죽 · 기사 · 돌)의 기본 모양.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var K = {}, G = {}, M = {}, T = {}, ALIAS = {}, errs = [];
var LIM = { dur: 0.35, d: 0.16, s: 1.5, n: 8, all: 90, busy: 45, few: 10 };      // 조각 하나의 길이 · 늦게 시작 · 크기 · 낱개 수 · 화면의 조각 수 · 이보다 많으면 덧조각을 뺀다 · 이보다 많으면 튀는 것의 수를 줄인다
var HF = DS.HITFX = { K: K, G: G, M: M, T: T, ALIAS: ALIAS, LIM: LIM, errs: errs, off: false, stat: { peak: 0, ms: 0, n: 0 } };
var PI = Math.PI, TAU = PI * 2, RAD = PI / 180, INK = '#1b1626', P2 = typeof Path2D !== 'undefined' ? Path2D : null;
function hs(i, s) { var x = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453; return x - Math.floor(x); }
function cl(v, a, b) { return v < a ? a : v > b ? b : v; }
function eo(f) { f = 1 - f; return 1 - f * f; }      // 빠르게 가다 멎는다
function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function bad(who, why) { if (errs.length < 60) errs.push((who || '?') + ': ' + why); }
function shade(c, k) { var m = /^#([0-9a-f]{6})$/i.exec(c), n, f; if (!m) return c; n = parseInt(m[1], 16); f = function (v) { return Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k); }; return '#' + ((1 << 24) + (f(n >> 16 & 255) << 16) + (f(n >> 8 & 255) << 8) + f(n & 255)).toString(16).slice(1); }
function pal(c) { if (!c) return null; if (typeof c === 'string') return [c, shade(c, -0.4), '#ffffff']; return [c[0], c[1] || shade(c[0], -0.4), c[2] || '#ffffff']; }

// ───────── 붓 ─────────
// 초승달: 꼬리 t 에서 머리 h 까지(라디안), 바깥 반지름 r · 두께 w. 어두운 테 · 그늘 · 몸빛 · 심
var N = 10, CO = new Float64Array(N + 1), SI = new Float64Array(N + 1), TH = new Float64Array(N + 1), INKA = 0.5;
(function () { for (var j = 0; j <= N; j++) TH[j] = Math.pow(Math.sin(PI * Math.pow(j / N, 1.5)), 0.75) || 0; })();
function band(g, r, w, k0, k1, e, col) {
  var j, q; g.beginPath(); q = r - TH[0] * w * k0 + e; g.moveTo(CO[0] * q, SI[0] * q);
  for (j = 1; j <= N; j++) { q = r - TH[j] * w * k0 + e * (j === N ? 0.5 : 1); g.lineTo(CO[j] * q, SI[j] * q); }
  for (j = N; j >= 0; j--) { q = r - TH[j] * w * k1 - e; g.lineTo(CO[j] * q, SI[j] * q); }
  g.closePath(); g.fillStyle = col; g.fill();
}
function cres(g, r, w, t, h, p, al) {
  if (Math.abs(h - t) < 0.06) return; var j, a;
  for (j = 0; j <= N; j++) { a = t + (h - t) * j / N; CO[j] = Math.cos(a); SI[j] = Math.sin(a); }
  al = al == null ? 1 : al;
  g.globalAlpha = al * INKA; band(g, r, w, 0, 1, 0.6, INK);
  g.globalAlpha = al; band(g, r, w, 0, 1, 0, p.c1); band(g, r, w, 0, 0.66, 0, p.c0); band(g, r, w, 0.04, 0.3, 0, p.c2);
  if (p.e) band(g, r + 0.9, w * 0.3, 0, 1, 0, p.e);
}
// 곧은 날: x0(꼬리)에서 x1(끝)까지 가늘어지는 줄기
function blade(g, x0, x1, w, p, al) {
  var L = x1 - x0, m; if (Math.abs(L) < 0.8) return; m = x0 + L * 0.68; al = al == null ? 1 : al;
  function d(a, b, h, c) { g.beginPath(); g.moveTo(a, 0); g.lineTo(m, -h); g.lineTo(b, 0); g.lineTo(m, h); g.closePath(); g.fillStyle = c; g.fill(); }
  if (!p.few) { g.globalAlpha = al * INKA; d(x0 - 1, x1 + 1, w * 0.5 + 0.75, INK); }
  g.globalAlpha = al; if (p.e) d(x0, x1 + 0.6, w * 0.5 + 0.45, p.e); d(x0, x1, w * 0.5, p.c0); d(x0 + L * 0.3, x1, w * 0.2, p.c2);
}
function dot(g, x, y, r, c) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = c; g.fill(); }
function ell(g, x, y, rx, ry, lw, c) { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.lineWidth = lw; g.strokeStyle = c; g.stroke(); }
// 지금 길을 두 번 긋는다: 어두운 테 · 빛깔
function ink2(g, lw, c, al) { g.lineCap = g.lineJoin = 'round'; g.globalAlpha = al * INKA; g.lineWidth = lw + 1.3; g.strokeStyle = INK; g.stroke(); g.globalAlpha = al; g.lineWidth = lw; g.strokeStyle = c; g.stroke(); }
// 튀는 별 (맞는 순간)
function pop(g, x, y, r, c, c2, n, rot) {
  n = n || 4; var i, a, q; g.beginPath();
  for (i = 0; i < n * 2; i++) { a = i * PI / n + (rot || 0); q = i % 2 ? r * 0.3 : r * (i % 4 ? 0.72 : 1); if (i) g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); else g.moveTo(x + Math.cos(a) * q, y + Math.sin(a) * q); }
  g.closePath(); g.fillStyle = c; g.fill(); if (r > 2) dot(g, x, y, r * 0.27, c2);
}
// 뒤로 흘러가는 꼬리: x 에서 끝나고 뒤로 L 만큼
function trail(g, x, L, w, c, al) { if (L < 1) return; g.globalAlpha = al; g.beginPath(); g.moveTo(x - L, 0); g.lineTo(x, -w * 0.5); g.lineTo(x, w * 0.5); g.closePath(); g.fillStyle = c; g.fill(); }
// 옅은 빛 (빛깔마다 한 장만 굽는다)
var GL = {}, gln = 0;
function glow(g, x, y, r, c, al) {
  var cv = GL[c], q, m; if (!cv) { if (gln > 60) { GL = {}; gln = 0; } gln++; cv = GL[c] = document.createElement('canvas'); cv.width = cv.height = 96; q = cv.getContext('2d'); m = q.createRadialGradient(48, 48, 2, 48, 48, 47); m.addColorStop(0, c); m.addColorStop(0.35, c + '88'); m.addColorStop(1, c + '00'); q.fillStyle = m; q.fillRect(0, 0, 96, 96); }
  g.globalAlpha = al; g.drawImage(cv, x - r, y - r, r * 2, r * 2);
}

// ───────── 작은 그림 (G): 앞이 +x, 위가 -y, 크기는 ±6 안팎 ─────────
// ['a', '길', 'b:0.8', '길', …]: a 몸빛 · b 그늘 · c 심 · #빛깔. 「:굵기」가 붙으면 채우지 않고 긋는다. 어두운 테는 저절로 두른다
HF.glyph = function (name, L) {
  var out = { f: [], ink: null, src: L }, i, r; G[name] = out; if (!P2) return HF;
  out.ink = new P2();
  for (i = 0; i + 1 < L.length; i += 2) { r = String(L[i]).split(':'); var q = new P2(L[i + 1]); out.f.push([r[0], q, +r[1] || 0]); out.ink.addPath(q); }
  return HF;
};
function roleC(p, r) { return r === 'a' ? p.c0 : r === 'b' ? p.c1 : r === 'c' ? p.c2 : r === 'k' ? INK : r; }
// 작은 그림은 빛깔과 크기마다 한 장 구워 두고 돌려 찍는다 (길을 그때그때 채우는 값의 셋에 하나)
var BK = {}, bkA = 0, FS = 5, SZ = [0.35, 0.5, 0.7, 1, 1.4];
function boxOf(q, p) {      // 그림이 실제로 차지하는 자리 (한 번만 잰다)
  var c = document.createElement('canvas'), g, d, x, y, a = 32, b = 32, m = 32, n = 32; c.width = c.height = 64; g = c.getContext('2d', { willReadFrequently: true }); g.translate(32, 32); g.scale(1.6, 1.6); vec(g, q, p); d = g.getImageData(0, 0, 64, 64).data;
  for (y = 0; y < 64; y++) for (x = 0; x < 64; x++) if (d[(y * 64 + x) * 4 + 3] > 8) { if (x < a) a = x; if (x > m) m = x; if (y < b) b = y; if (y > n) n = y; }
  return [(a - 33) / 1.6, (b - 33) / 1.6, (m - a + 3) / 1.6, (n - b + 3) / 1.6];
}
function vec(g, q, p) {
  var i, L; g.lineJoin = g.lineCap = 'round'; g.globalAlpha = 0.62; g.lineWidth = 1.5; g.strokeStyle = INK; g.stroke(q.ink); g.globalAlpha = 1; if (p.e) { g.lineWidth = 0.9; g.strokeStyle = p.e; g.stroke(q.ink); }
  for (i = 0; i < q.f.length; i++) { L = q.f[i]; if (L[2]) { g.lineWidth = L[2]; g.strokeStyle = roleC(p, L[0]); g.stroke(L[1]); } else { g.fillStyle = roleC(p, L[0]); g.fill(L[1]); } }
}
function gly(g, name, x, y, rot, s, p, al) {
  var q = G[name], i = 0, k, c, h, b, z; if (!q || !q.ink || s <= 0.05) return; b = q.box || (q.box = boxOf(q, p)); while (i < 4 && SZ[i] < s * 0.9) i++;
  k = name + i + p.c0 + p.c1 + p.c2 + (p.e || '') + FS; c = BK[k];
  if (!c) { z = SZ[i] * FS; if (bkA > 3e6) { BK = {}; bkA = 0; } c = BK[k] = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(b[2] * z)); c.height = Math.max(1, Math.ceil(b[3] * z)); bkA += c.width * c.height; h = c.getContext('2d'); h.scale(z, z); h.translate(-b[0], -b[1]); vec(h, q, p); HF.stat.bake = (HF.stat.bake || 0) + 1; }
  g.save(); g.translate(x, y); if (rot) g.rotate(rot); g.scale(s, s); g.globalAlpha = al == null ? 1 : al; g.imageSmoothingEnabled = s > 0.6; g.drawImage(c, b[0], b[1], b[2], b[3]); g.restore();
}
function circ(x, y, r) { return 'M' + (x - r) + ' ' + y + 'a' + r + ' ' + r + ' 0 1 0 ' + r * 2 + ' 0a' + r + ' ' + r + ' 0 1 0 ' + -r * 2 + ' 0Z'; }
function starP(n, R, r, rot) { var s = '', i, a, q; for (i = 0; i < n * 2; i++) { a = i * PI / n - PI / 2 + (rot || 0); q = i % 2 ? r : R; s += (i ? 'L' : 'M') + (Math.cos(a) * q).toFixed(2) + ' ' + (Math.sin(a) * q).toFixed(2); } return s + 'Z'; }
var GL0 = {
  // 몸
  fist: ['b', 'M-7.4-1.8L-3.6-2.4L-3.6 2.4L-7.4 1.9Z', 'a', 'M-4-1.6Q-3.8-3.6-1.4-3.7L1.6-3.9Q3.2-4 3.4-2.8Q4.8-2.5 4.6-1.2Q5.5-.4 4.7 .6Q5.1 1.9 3.9 2.4Q3.7 3.6 2 3.5L-2 3.3Q-4 3-4 1.4Z', 'b:0.6', 'M3.4-2.7L1-2.4M4.6-1L1.2-.8M4.6 .8L1.2 .8M-2.8-.6Q-.6-1.8 .6 .2Q.4 2-1.6 1.6'],
  foot: ['a', 'M-7-2.4L-1.6-3.2L-.6-.4L4-.6Q5.8 0 5.6 2.4L-2.6 2.6Q-4.4 1.6-7 1.4Z', 'b', 'M-2.8 2.2L5.6 2L5.4 3.6L-2.6 3.7Z'],
  palm: ['a', 'M-2.6 4.6L-3.2-.6L-3.6-3.4Q-2.6-4.6-1.8-3.2L-1.5-1.6L-1.5-5.4Q-.5-6.5.3-5.4L.4-1.8L1-5Q2.1-5.8 2.5-4.6L2-1.2L3.2-3Q4.3-3.3 4.3-2L2.9 1.6L1.9 4.6Z', 'b:0.6', 'M-1.6 1.2Q.4 2.4 2 .8'],
  paw: ['a', 'M-3.4 1.4Q-3-2 0-2Q3-2 3.4 1.4Q3 4 0 3.6Q-3 4-3.4 1.4Z' + circ(-3.4, -2.8, 1.3) + circ(-1.1, -4.4, 1.3) + circ(1.5, -4.3, 1.3) + circ(3.7, -2.6, 1.3), 'c', circ(0, 1.2, 1.6)],
  hand: ['a', 'M-7-1.6Q-3-2.4-1-1.8L2.8-4.6Q4.4-5 4-3.6L1.8-1.4L5.8-2.2Q7.2-1.8 6-.8L2.4 .1L6 1.2Q6.8 2.2 5.2 2.2L1.8 1.6L3.4 3.8Q3.2 5 2 4.2L-1 2.2Q-4 2.6-7 1.6Z'],
  eye: ['c', 'M-5.6 0Q0-5 5.6 0Q0 5-5.6 0Z', 'a', circ(0, 0, 2.3), 'b', circ(0, 0, 1)],
  fang: ['a', 'M-1.6-3.6L1.6-3.6Q1.4 1 0 4.4Q-1.4 1-1.6-3.6Z'],
  // 날 · 자루 (자루가 -x, 머리가 +x)
  sword: ['b', 'M-9-.9L-4-.9L-4 .9L-9 .9Z', 'b', 'M-4.6-2.6L-3.2-2.6L-3.2 2.6L-4.6 2.6Z', 'a', 'M-3.4-1.4L5.4-1.2L8 0L5.4 1.2L-3.4 1.4Z', 'c:0.6', 'M-3 0L6 0'],
  katana: ['b', 'M-9.4-.7L-4-.8L-4 .8L-9.4 .9Z', 'a', 'M-4-1Q2-1.7 8-3.4Q6.4-.2-4 .9Z', 'c:0.5', 'M-3.4 .1Q3-.4 7-2.6'],
  bigsword: ['b', 'M-10-.9L-5-.9L-5 .9L-10 .9Z', 'a', 'M-5-3L6-3L9 .6L6.4 3L-5 3Z', 'c:0.7', 'M-4 2.1L6 2.1'],
  knife: ['b', 'M-5.4-1L-1-1L-1 1L-5.4 1Z', 'a', 'M-1-1.4L3.6-1.2Q5.8-.6 6.8 .9L-1 1.2Z', 'c:0.5', 'M-.4 .5L5 .4'],
  kunai: ['b:1', circ(-5.4, 0, 1.2), 'b', 'M-4.2-.6L-.8-.6L-.8 .6L-4.2 .6Z', 'a', 'M-.8 0L1.2-2L6.6 0L1.2 2Z', 'c:0.5', 'M.4 0L5.4 0'],
  spear: ['b', 'M-13-.7L2-.7L2 .7L-13 .7Z', 'a', 'M1.6-2.1L8 0L1.6 2.1L2.8 0Z'],
  halberd: ['b', 'M-12-.7L3-.7L3 .7L-12 .7Z', 'a', 'M2-1L8 0L2 1ZM-2.4 .6L2 .6Q3.4 3 2.4 6Q-2 6-3.6 3.4Z', 'c:0.6', 'M2 5.4Q-1.6 5.2-3 3.4'],
  trident: ['b', 'M-13-.6L1-.6L1 .6L-13 .6Z', 'a:1.2', 'M1 0L8 0M6-3.6Q0-3.4 .6 0Q0 3.4 6 3.6'],
  axe: ['b', 'M-11-.8L3-.8L3 .8L-11 .8Z', 'a', 'M-2.4 .4L2.6 .4Q5.4 3.6 4.6 6.6Q0 8-3.8 5.6Q-1.8 3-2.4 .4Z', 'c:0.7', 'M4.2 6Q0 7.2-3 5.2'],
  hammer: ['b', 'M-11-.8L0-.8L0 .8L-11 .8Z', 'a', 'M-1.6-4.6L4.4-4.6L4.4 4.6L-1.6 4.6Z', 'c', 'M-1.6-4.6L4.4-4.6L4.4-3.2L-1.6-3.2Z', 'b:0.7', 'M-1.6-2.6L4.4-2.6M-1.6 2.8L4.4 2.8'],
  club: ['a', 'M-10-.7Q-4-1 2-2.8Q7-3.4 7 0Q7 3.4 2 2.8Q-4 1-10 .7Z', 'b', circ(3, -1.1, 0.7) + circ(5, 0.7, 0.7) + circ(1.6, 1, 0.7)],
  mace: ['b', 'M-10-.7L0-.7L0 .7L-10 .7Z', 'a', circ(2.4, 0, 3) + 'M2.4-5L3.4-2.6L1.4-2.6ZM2.4 5L3.4 2.6L1.4 2.6ZM7.4 0L5 1L5-1Z', 'c', circ(1.6, -1, 0.9)],
  staff: ['a', 'M-13-.8L9-.8L9 .8L-13 .8Z', 'b', 'M6-1.2L9.4-1.2L9.4 1.2L6 1.2ZM-13-1.2L-10-1.2L-10 1.2L-13 1.2Z'],
  scythe: ['b', 'M-12-.6L3-.6L3 .6L-12 .6Z', 'a', 'M2-1Q6 1 5.4 8Q3.6 3.4-1 1.4Z', 'c:0.5', 'M4.8 6.6Q4.6 2.6 2-.2'],
  hook: ['a:1.4', 'M-5 0L-.4 0Q4.4 0 4.4-2.8Q4-5.4 1.4-4.6', 'c', 'M.2-5.2L2.8-5.6L2-3.4Z'],
  ball: ['a', circ(0, 0, 3.4) + starP(8, 5.6, 3), 'c', circ(-1, -1.2, 1)],
  wrench: ['a', 'M-9-1L2-1Q3-3.6 6-3.2L4.2-.9L4.2 .9L6 3.2Q3 3.6 2 1L-9 1Z'],
  broom: ['b', 'M-13-.6L-1-.6L-1 .6L-13 .6Z', 'a', 'M-1-1.4L6-3.8L6.6 3.8L-1 1.4Z', 'b:0.5', 'M1-1L6-2M1 0L6.4 0M1 1L6.4 2'],
  pan: ['b', 'M-9-.7L-2-.7L-2 .7L-9 .7Z', 'a', circ(2, 0, 4), 'b:0.7', circ(2, 0, 2.8)],
  umbrella: ['b:0.9', 'M-11 0L7 0', 'a', 'M7 0Q1-6-3-5.4Q-1.6-2.8-3 0Q-1.6 2.8-3 5.4Q1 6 7 0Z', 'c:0.5', 'M7 0L-3 0M6-.6Q1-3-2.4-3'],
  shield: ['a', 'M0-6.6A3.4 6.6 0 1 1-.01-6.6Z', 'b:0.9', 'M0-4.6A2.2 4.6 0 1 1-.01-4.6Z', 'c', 'M.4-1.7A1 1.7 0 1 1 .39-1.7Z'],
  saw: ['a', starP(12, 5.8, 4.4), 'b', circ(0, 0, 2.2), 'c', circ(0, 0, 0.9)],
  gear: ['a', starP(8, 5, 3.7, 0.2), 'b', circ(0, 0, 1.6)],
  // 던지는 것
  shuri: ['a', starP(4, 5.8, 1.8), 'b', circ(0, 0, 1)],
  star: ['a', starP(5, 5.2, 2.2), 'c:0.5', 'M-1.6-.8L0-3.6L1.4-1'],
  disc: ['a', circ(0, 0, 5), 'b:1.2', circ(0, 0, 3.2), 'c', circ(0, 0, 1.3)],
  hoop: ['a:1.8', circ(0, 0, 4.4), 'c:0.6', circ(0, 0, 4.4)],
  card: ['a', 'M-2.6-3.8L2.6-3.8L2.6 3.8L-2.6 3.8Z', 'b', 'M0-2L1.5 0L0 2L-1.5 0Z'],
  page: ['a', 'M-3.4-4.2L3-4.5L3.5 4L-3 4.4Z', 'b:0.5', 'M-2-2.4L2-2.6M-1.9-.6L2.1-.8M-1.8 1.2L1.2 1'],
  charm: ['a', 'M-1.9-5L1.9-5L1.9 5L-1.9 5Z', 'b:0.7', 'M0-3.8L0-2.4M-1-1.8L1-1.2L-1 0L1 1L0 3.4'],
  book: ['b', 'M-5-3.6L5-3.6L5 4L-5 4Z', 'a', 'M-4.4-4L0-3L0 3.2L-4.4 2.6ZM4.4-4L0-3L0 3.2L4.4 2.6Z', 'b:0.4', 'M-3.4-2L-1-1.6M-3.4-.4L-1 0M3.4-2L1-1.6M3.4-.4L1 0'],
  coin: ['a', circ(0, 0, 3.6), 'b:0.7', circ(0, 0, 2.3), 'c:0.6', 'M-2.4-1.6Q-1.6-2.8-.4-3'],
  rock: ['a', 'M-4.4-1L-2-4.2L2.4-3.8L4.8-.4L3 3.6L-1.6 4.2L-4.6 2Z', 'b', 'M-4.6 2L-1 1L3 3.6L-1.6 4.2Z', 'c:0.6', 'M-3.4-1.2L-1.6-3.2L1-3'],
  bomb: ['a', circ(-0.4, 0.6, 4), 'b:0.8', 'M1.8-2.8Q3.4-5 5-4', 'c', starP(4, 1.8, 0.6).replace(/^M/, 'M') , 'c', circ(-2, -1, 0.9)],
  potion: ['a', 'M-1.2-1.6L1.2-1.6L3.4 2.4Q3 4.4 0 4.4Q-3 4.4-3.4 2.4Z', 'c', 'M-1.2-4L1.2-4L1.2-1.4L-1.2-1.4Z', 'b', 'M-1.6-4.8L1.6-4.8L1.6-3.8L-1.6-3.8Z'],
  bone: ['a', 'M-3.6-1Q-4.4-2.8-5.6-1.8Q-6.4-.8-5.2 0Q-6.4 .8-5.6 1.8Q-4.4 2.8-3.6 1L3.6 1Q4.4 2.8 5.6 1.8Q6.4 .8 5.2 0Q6.4-.8 5.6-1.8Q4.4-2.8 3.6-1Z'],
  skull: ['a', 'M-4-1Q-4-5 0-5Q4-5 4-1Q4 1.4 2.4 2L2.4 4.4L-2.4 4.4L-2.4 2Q-4 1.4-4-1Z', 'k', circ(-1.6, -0.8, 1.1) + circ(1.6, -0.8, 1.1)],
  tile: ['a', 'M-3-2.2L3-2.2L3 2.2L-3 2.2Z', 'b', 'M-3 2.2L3 2.2L3 3.4L-3 3.4Z'],
  cube: ['a', 'M0-4.4L4-2.2L0 0L-4-2.2Z', 'b', 'M-4-2.2L0 0L0 4.6L-4 2.4Z', 'c', 'M4-2.2L0 0L0 4.6L4 2.4Z'],
  carrot: ['a', 'M-3-1.8Q2-2 6.4 0Q2 2-3 1.8Z', '#6ab04a:0.9', 'M-3 0L-6-2M-3 0L-6.4 0M-3 0L-6 2'],
  candy: ['a', circ(0, 0, 2.8), 'b', 'M-2.6 0L-5.4-2.2L-5.4 2.2ZM2.6 0L5.4-2.2L5.4 2.2Z', 'c:0.7', 'M-1.6-1.4Q0-.2 1.4 1.6'],
  rocket: ['a', 'M-3.6-1.7L3-1.7L6 0L3 1.7L-3.6 1.7Z', 'b', 'M-3.6-1.7L-5.6-3.2L-2-1.7ZM-3.6 1.7L-5.6 3.2L-2 1.7Z', 'c', circ(1.6, 0, 0.8)],
  // 자연과 짐승
  flame: ['a', 'M0 5Q-4.6 4-3.8 0Q-3.4-1.6-1.6-2.6Q-1.6-5 .6-7Q.6-4.4 2.4-2.6Q4.8 0 3.8 2.6Q3 5 0 5Z', 'c', 'M0 4Q-2 3.4-1.7 1.2Q-1-.2 .2-1.8Q1.8 .6 1.8 2Q1.6 3.8 0 4Z'],
  shard: ['a', 'M-4.6 0L-1.4-1.9L6-.2L-1.2 1.9Z', 'c', 'M-3 0L-1-1L4.6-.2Z'],
  snow: ['c:0.9', 'M0-4.6L0 4.6M-4-2.3L4 2.3M-4 2.3L4-2.3', 'a:0.7', 'M-1.4-4L0-2.6L1.4-4M-1.4 4L0 2.6L1.4 4M-4-.4L-2.4-1.4M4 .4L2.4 1.4'],
  drop: ['a', 'M0-4.6Q3.4 0 3 1.6Q2.4 4 0 4Q-2.4 4-3 1.6Q-3.4 0 0-4.6Z', 'c', circ(-1, 1.2, 0.8)],
  petal: ['a', 'M-3.6 0Q-1-3.2 3-2.2L2.4-.2L3.6 1.2Q0 3.2-3.6 0Z', 'b:0.4', 'M-2.6 0L1.4-.4'],
  leaf: ['a', 'M-4.6 0Q-1-3.6 4.6 0Q-1 3.6-4.6 0Z', 'b:0.6', 'M-5.6 0L3 0'],
  feather: ['a', 'M-5 .6Q-2-3 5.4-1.6Q3 2.4-3 1.8Z', 'b:0.6', 'M-6.4 1.4L4.4-1.2', 'c:0.5', 'M-2-.8L0-1.8'],
  bat: ['a', 'M0 1.6Q-1.4-.6-2.8 .8Q-4-.8-6.6 .2Q-4.8-3.4-1.4-1.6L-1-3L0-2L1-3L1.4-1.6Q4.8-3.4 6.6 .2Q4-.8 2.8 .8Q1.4-.6 0 1.6Z', 'c', circ(-0.6, -1.1, 0.35) + circ(0.6, -1.1, 0.35)],
  bird: ['a', 'M-5.4-3Q-1.6-2.6 0 0Q1.6-2.6 5.4-3Q3 1.2 .6 2L0 3.4L-.6 2Q-3 1.2-5.4-3Z'],
  bug: ['a', 'M-2.6 0Q-2-2 .6-1.8Q3.2-1.4 3.2 0Q3.2 1.4 .6 1.8Q-2 2-2.6 0Z', 'c', 'M-.4-1.4Q-4-5-4.6-2.4Q-3.6-.8-.4-1.4ZM1-1.4Q2-5.4 3.8-4Q4-2 1-1.4Z'],
  butterfly: ['a', 'M0-.6Q-3.6-5.4-5.4-3Q-5.6 0-1 .6Q-4 1.4-3 3.6Q-1 4.4 0 1.4Q1 4.4 3 3.6Q4 1.4 1 .6Q5.6 0 5.4-3Q3.6-5.4 0-.6Z', 'k:0.8', 'M0-1.6L0 2.4', 'c', circ(-3.2, -2.2, 0.8) + circ(3.2, -2.2, 0.8)],
  fish: ['a', 'M-2.4 0Q1-3.6 5.4 0Q1 3.6-2.4 0L-5.6-2.4L-5.6 2.4Z', 'k', circ(3.2, -0.5, 0.5), 'c:0.5', 'M-.6 1.2Q1.4 2 3 1'],
  heart: ['a', 'M0 4.4Q-5.6 .6-4.4-2.6Q-2.4-5 0-2Q2.4-5 4.4-2.6Q5.6 .6 0 4.4Z', 'c', circ(-2.2, -1.8, 0.8)],
  moon: ['a', 'M1.6-5.4A5.4 5.4 0 1 0 1.6 5.4A4.4 4.4 0 0 1 1.6-5.4Z'],
  note: ['a', circ(-1.6, 3, 1.9) + 'M-.6 3L-.6-5L3.6-3.4L3.6-.8L.7-2L.7 3Z'],
  bubble: ['c:0.8', circ(0, 0, 3.2), 'a:0.8', 'M-1.8-1Q-1.2-2.2 0-2.2'],
  cloud: ['a', 'M-5 2.4Q-6.4-.4-3.6-1Q-3-4 .2-3.2Q3-4.4 4 -1.2Q6.6-.6 5.2 2.4Z'],
  thorn: ['a', 'M-2.4 3.4Q-1-.6 .4-7Q1.6-.6 2.6 3.4Z', 'c', 'M.4-5.4Q.2-.6 0 3.2L-1.4 3.2Q-.4-.6 .4-5.4Z'],
  flash: ['a', 'M1.6-6.4L-3 .8L-.4 .8L-1.8 6.4L3.2-1.2L.6-1.2Z'],
  bell: ['a', 'M-4 2.6Q-2.6 1-2.6-1.4Q-2.4-4.6 0-4.6Q2.4-4.6 2.6-1.4Q2.6 1 4 2.6Z', 'b', circ(0, 3.6, 1.1), 'c:0.6', 'M-1.4-1Q-1.3-3 0-3.4'],
  web: ['a:0.6', 'M-7 0L7 0M-3.6-6L3.6 6M-3.6 6L3.6-6M-4.6 0L-2.4-4L2.4-4L4.6 0L2.4 4L-2.4 4ZM-2.3 0L-1.2-2L1.2-2L2.3 0L1.2 2L-1.2 2Z']
};
Object.keys(GL0).forEach(function (k) { HF.glyph(k, GL0[k]); });

// ───────── 도구 (K) ─────────
// { fr: 'dir' 치는 쪽으로 눕힌 자리 | 'up' 선 자리(왼쪽을 치면 뒤집는다), at: 't' 맞는 이 | 'u' 치는 이, dur, hit: 닿는 때(몫), fly: 날아가는 것, L: 0 이면 발밑, o: 기본 값, draw(g, p, f, o) }
// 도구 안의 자리: 가까운 것은 맞는 이가 (0,0) 이고 치는 이가 (-p.L, 0). 날아가는 것은 치는 이가 (0,0) 이고 맞는 이가 (p.L, 0)
HF.kind = function (name, d) { d.o = d.o || {}; d.fr = d.fr || 'dir'; d.at = d.fly ? 'u' : d.at || 't'; d.dur = d.dur || 0.2; d.hit = d.hit == null ? (d.fly ? 0.95 : 0.3) : d.hit; d.L = d.L == null ? 1 : d.L; K[name] = d; return HF; };
HF.alias = function (name, of, o, why) { ALIAS[name] = [of, o || {}, why || '']; return HF; };
var kd = HF.kind, al = HF.alias;
function sweep(f) { var h = eo(Math.min(1, f * 2.3)), t = f > 0.34 ? (f - 0.34) / 0.66 : 0; return [t * t * (3 - 2 * t), h]; }
kd('slash', { dur: 0.19, o: { r: 10, w: 3.6, arc: 150, a: 0 }, why: '초승달 베기', draw: function (g, p, f, o) {
  var q = sweep(f), A = o.arc * RAD, h; g.translate(-o.r * 0.55, 0); g.rotate(o.a * RAD);
  if (o.glow) glow(g, o.r * 0.7, 0, o.r, p.c0, 0.4 * (1 - f)); cres(g, o.r, o.w * (1 - q[0] * 0.35), -A / 2 + A * q[0], h = -A / 2 + A * q[1], p);
  if (o.g && f < 0.6) gly(g, o.g, Math.cos(h) * (o.r - 3), Math.sin(h) * (o.r - 3), h, 0.75 * o.gs || 0.75, p, 1); } });
kd('cut', { dur: 0.17, hit: 0.25, o: { len: 26, w: 2.6, a: -38 }, why: '곧게 한 줄 긋기', draw: function (g, p, f, o) {
  var q = sweep(f); g.rotate(o.a * RAD); if (o.glow) glow(g, 0, 0, o.len * 0.42, p.c0, 0.42 * (1 - f)); blade(g, -o.len / 2 + o.len * q[0], -o.len / 2 + o.len * q[1], o.w, p); } });
kd('cross', { dur: 0.24, hit: 0.25, o: { len: 24, w: 2.4, a: 40 }, why: '엇갈려 두 번 긋기', draw: function (g, p, f, o) {
  for (var i = 0; i < 2; i++) { var q = f * 1.5 - i * 0.42; if (q <= 0 || q >= 1) continue; q = sweep(q); g.save(); g.rotate((i ? -o.a : o.a) * RAD); blade(g, -o.len / 2 + o.len * q[0], -o.len / 2 + o.len * q[1], o.w, p); g.restore(); } } });
kd('stab', { dur: 0.17, hit: 0.3, o: { len: 20, w: 3, a: 0 }, why: '곧은 찌르기 (먼 칸도 닿는다)', draw: function (g, p, f, o) {
  var L = Math.max(o.len, p.L + 1), h = eo(Math.min(1, f * 3)), t = f > 0.35 ? (f - 0.35) / 0.65 : 0; g.rotate(o.a * RAD);
  blade(g, -L + 5 + L * t * 0.95, -L + 5 + L * h, o.w * (1 - t * 0.5), p); if (o.g && f < 0.55) gly(g, o.g, -4 + 5 * h, 0, 0, o.gs || 0.8, p, 1);
  if (f > 0.22) { var q = (f - 0.22) / 0.78; g.globalAlpha = 1 - q; g.beginPath(); g.moveTo(1 - q * 2, -2 - q * 5); g.lineTo(5 + q * 2, 0); g.lineTo(1 - q * 2, 2 + q * 5); g.lineWidth = 1; g.strokeStyle = p.c2; g.stroke(); } } });
kd('flurry', { dur: 0.3, hit: 0.18, o: { n: 4, len: 17, w: 2.2, gap: 3.4 }, why: '잇달아 찌르기', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = f * (1 + (o.n - 1) * 0.42) - i * 0.42, y = (i % 2 ? 1 : -1) * (Math.floor((i + 1) / 2)) * o.gap, L; if (q <= 0 || q >= 1) continue; L = Math.max(o.len, p.L); g.save(); g.translate(0, y); g.rotate(-y * 0.03); blade(g, -L + 5 + L * (q > 0.4 ? (q - 0.4) / 0.6 : 0), -L + 6 + L * eo(Math.min(1, q * 2.6)), o.w, p); g.restore(); } } });
kd('fist', { dur: 0.18, hit: 0.35, o: { g: 'fist', gs: 0.85, rch: 11 }, why: '주먹 하나 (g 로 다른 것도)', draw: function (g, p, f, o) {
  var q = eo(Math.min(1, f / 0.42)), b = f > 0.5 ? (f - 0.5) / 0.5 : 0, x = -o.rch * (1 - q) - b * 4, i;
  for (i = -1; i < 2; i++) { g.save(); g.translate(0, i * 2.8); trail(g, x - 4, (9 - Math.abs(i) * 3) * (1 - b), 1.7, i ? p.c1 : p.c0, 0.8 * (1 - b)); g.restore(); }
  if (f > 0.3 && f < 0.85) { g.globalAlpha = 1; pop(g, x + 5, 0, 3 + (f - 0.3) * 13, p.c2, p.c0, 4, 0.4); } gly(g, o.g, x, 0, 0, o.gs * (0.85 + 0.25 * q), p, 1 - b * b); } });
kd('rush', { dur: 0.32, hit: 0.15, o: { n: 5, g: 'fist', gs: 0.62, sp: 6 }, why: '연타 (주먹 · 발 · 무엇이든)', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = f * (1 + (o.n - 1) * 0.3) - i * 0.3, y, x; if (q <= 0 || q >= 1) continue; y = (hs(i, p.sd) - 0.5) * 2 * o.sp; if (i % 2 === (y > 0 ? 1 : 0)) y = -y; x = -11 + 12 * eo(Math.min(1, q * 2)); g.save(); g.translate(0, y); trail(g, x - 3, 8 * (1 - q), 2.4, p.c1, 0.75); if (q > 0.4) { g.globalAlpha = 1; pop(g, x + 4, 0, 2 + q * 3, p.c2, p.c0, 4, i); } gly(g, o.g, x, 0, y * -0.04, o.gs, p, q > 0.6 ? (1 - q) / 0.4 : 1); g.restore(); } } });
kd('palm', { dur: 0.22, hit: 0.35, o: { g: 'palm', gs: 1, n: 3, r: 9 }, why: '손바닥과 밀려가는 기운', draw: function (g, p, f, o) {
  var q = eo(Math.min(1, f / 0.4)), i, u, r; for (i = 0; i < o.n; i++) { u = (f - 0.2 - i * 0.13) / 0.55; if (u <= 0 || u >= 1) continue; r = 3 + o.r * u; g.beginPath(); g.ellipse(-2 + u * 7, 0, r * 0.42, r, 0, -PI * 0.42, PI * 0.42); ink2(g, 1.8 * (1 - u) + 0.4, i % 2 ? p.c2 : p.c0, 1 - u * 0.6); }
  gly(g, o.g, -9 + 8 * q, 0, 0, o.gs * (0.7 + 0.3 * q), p, f > 0.55 ? (1 - f) / 0.45 : 1); } });
kd('claw', { dur: 0.2, hit: 0.25, o: { n: 3, r: 15, w: 2.4, gap: 4, a: -20 }, why: '할퀴기 (줄 셋)', draw: function (g, p, f, o) {
  var i, q; g.rotate(o.a * RAD); for (i = 0; i < o.n; i++) { q = cl(f * 1.25 - i * 0.07, 0, 1); if (q <= 0 || q >= 1) continue; q = sweep(q); g.save(); g.translate(-o.r + 1 + (i - (o.n - 1) / 2) * o.gap, (i - (o.n - 1) / 2) * 1.2); cres(g, o.r, o.w, -0.62 + 1.24 * q[0], -0.62 + 1.24 * q[1], p); g.restore(); } } });
kd('swing', { dur: 0.22, hit: 0.32, o: { g: 'club', gs: 1, r: 11, w: 4, arc: 165, a: 0 }, why: '무엇이든 크게 휘두르기 (g)', draw: function (g, p, f, o) {
  var q = sweep(f), A = o.arc * RAD, h = -A / 2 + A * q[1]; g.translate(-o.r * 0.7, 0); g.rotate(o.a * RAD);
  cres(g, o.r + 2, o.w * (1 - q[0] * 0.4), -A / 2 + A * q[0], h - 0.1, p, 0.85); gly(g, o.g, Math.cos(h) * (o.r - 2), Math.sin(h) * (o.r - 2), h, o.gs, p, f > 0.45 ? cl((0.78 - f) / 0.33, 0, 1) : 1); } });
kd('smash', { fr: 'up', dur: 0.25, hit: 0.36, o: { g: 'hammer', gs: 1, h: 13 }, why: '위에서 내려찍기 (g)', draw: function (g, p, f, o) {
  var q = Math.min(1, f / 0.38), e = q * q, x = -9 + 8 * e, y = -o.h + (o.h + 1) * e, r = -1.9 + 2.3 * e, u;
  if (q > 0.25 && f < 0.7) { g.save(); g.translate(-9, 2); cres(g, o.h + 1, 4 * (1 - f), -1.7 + (f > 0.4 ? (f - 0.4) * 3 : 0), -1.75 + 1.7 * e, p, 0.8); g.restore(); }
  if (f > 0.36) { u = (f - 0.36) / 0.64; g.beginPath(); g.ellipse(1, 7, 3 + 9 * eo(u), 1.2 + 3 * eo(u), 0, 0, TAU); ink2(g, 1.6 * (1 - u) + 0.3, p.c0, 1 - u); }
  gly(g, o.g, x, y, r, o.gs, p, f > 0.7 ? (1 - f) / 0.3 : 1); } });
kd('rise', { fr: 'up', dur: 0.2, hit: 0.35, o: { r: 11, w: 4 }, why: '아래에서 올려베기', draw: function (g, p, f, o) {
  var q = sweep(f), h = 1.5 - 2.7 * q[1]; g.translate(-o.r * 0.5, 0); if (o.glow) glow(g, o.r * 0.6, 0, o.r, p.c0, 0.4 * (1 - f)); g.scale(1, -1); cres(g, o.r, o.w * (1 - q[0] * 0.4), -1.5 + 2.7 * q[0], -h, p); if (o.g && f < 0.65) gly(g, o.g, Math.cos(-h) * o.r, Math.sin(-h) * o.r, -h + 1.2, o.gs || 0.9, p, 1); } });
kd('whip', { dur: 0.25, hit: 0.42, o: { amp: 8, w: 1.7, g: '' }, why: '채찍 (g: 끝에 다는 것)', draw: function (g, p, f, o) {
  var q = f < 0.42 ? eo(f / 0.42) : 1 - Math.pow((f - 0.42) / 0.58, 1.6), L = (p.L + 1) * q, A = o.amp * (f < 0.42 ? 1 - f / 0.42 : (f - 0.42) * 1.2), x0 = -p.L + 3; if (L < 3) return;
  g.beginPath(); g.moveTo(x0, 1); g.bezierCurveTo(x0 + L * 0.35, -A * 1.6, x0 + L * 0.65, A * 1.7, x0 + L - 3, 0); ink2(g, o.w, p.c0, 1); g.lineWidth = o.w * 0.35; g.strokeStyle = p.c2; g.stroke();
  if (o.g) gly(g, o.g, x0 + L - 1, 0, 0, o.gs || 0.8, p, 1); if (f > 0.34 && f < 0.72) { g.globalAlpha = 1; pop(g, 1, 0, 2.5 + (f - 0.34) * 14, p.c2, p.c0, 4, 0.5); } } });
kd('chain', { dur: 0.28, hit: 0.4, o: { g: 'ball', gs: 0.9, w: 1.5 }, why: '사슬 끝에 단 것 (g)', draw: function (g, p, f, o) {
  var q = f < 0.4 ? eo(f / 0.4) : 1 - Math.pow((f - 0.4) / 0.6, 1.5), L = (p.L - 3) * q, x0 = -p.L + 3, y = Math.sin(f * 14) * (1 - q) * 6;
  g.beginPath(); g.moveTo(x0, 0); g.quadraticCurveTo(x0 + L / 2, y, x0 + L, 0); g.globalAlpha = 1; g.lineCap = 'butt'; g.lineWidth = o.w + 1.6; g.strokeStyle = INK; g.stroke(); g.lineWidth = o.w + 0.5; g.strokeStyle = p.c1; g.stroke(); g.setLineDash([2.2, 1.5]); g.strokeStyle = p.c0; g.stroke(); g.setLineDash([]);
  gly(g, o.g, x0 + L, 0, f * (o.spin || 0), o.gs, p, 1); if (f > 0.34 && f < 0.7) { g.globalAlpha = 1; pop(g, x0 + L + 4, 0, 2 + (f - 0.34) * 14, p.c2, p.c0, 4, 0.5); } } });
kd('saw', { dur: 0.28, hit: 0.15, o: { g: 'saw', gs: 1.1, n: 6, spin: 30 }, why: '도는 톱과 튀는 불똥', draw: function (g, p, f, o) {
  var x = -6 + 6 * eo(Math.min(1, f * 2)), i, u, a; for (i = 0; i < o.n; i++) { u = (f * 2.2 + i / o.n) % 1; a = 2.2 + hs(i, p.sd) * 1.1; g.save(); g.translate(x + 2, 2); g.rotate(a); blade(g, 3 + u * 11, 6 + u * 13, 1.2 * (1 - u), p, 1 - u * 0.5); g.restore(); }
  gly(g, o.g, x, 0, p.t * o.spin, o.gs, p, f > 0.75 ? (1 - f) / 0.25 : 1); } });
kd('bash', { dur: 0.2, hit: 0.35, o: { g: 'shield', gs: 1.05, rch: 9 }, why: '방패 밀치기', draw: function (g, p, f, o) {
  var q = eo(Math.min(1, f / 0.4)), x = -o.rch * (1 - q) - 2, u = (f - 0.3) / 0.7; if (u > 0) { g.beginPath(); g.ellipse(x + 2 + u * 7, 0, 3 + u * 3, 6 + u * 7, 0, -1.2, 1.2); ink2(g, 2.4 * (1 - u) + 0.3, p.c2, 1 - u); }
  gly(g, o.g, x, 0, 0, o.gs, p, f > 0.65 ? (1 - f) / 0.35 : 1); } });
kd('bite', { fr: 'up', dur: 0.22, hit: 0.42, o: { r: 9, n: 4 }, why: '위아래 이빨로 물기', draw: function (g, p, f, o) {
  var q = f < 0.42 ? f / 0.42 : 1, op = (1 - q * q) * 9 + (f > 0.6 ? (f - 0.6) * 8 : 0), i, k, x, w = o.r * 2 / o.n, a = f > 0.7 ? (1 - f) / 0.3 : 1;
  for (k = -1; k < 2; k += 2) { g.beginPath(); g.moveTo(-o.r, k * (op + 3)); g.quadraticCurveTo(0, k * (op + 6.5), o.r, k * (op + 3)); for (i = o.n; i > 0; i--) { x = -o.r + i * w; g.lineTo(x, k * (op + 2.4 + (1 - Math.pow(x / o.r, 2)))); g.lineTo(x - w / 2, k * (op - 1.8)); } g.lineTo(-o.r, k * (op + 2.4)); g.closePath(); g.lineJoin = 'miter'; g.globalAlpha = a; g.lineWidth = 1.7; g.strokeStyle = p.c1; g.stroke(); g.fillStyle = p.c2; g.fill(); g.beginPath(); g.moveTo(-o.r, k * (op + 3)); g.quadraticCurveTo(0, k * (op + 6.5), o.r, k * (op + 3)); g.lineWidth = 1.7; g.strokeStyle = p.c0; g.stroke(); } } });
kd('spin', { fr: 'up', at: 'u', dur: 0.26, hit: 0.3, o: { r: 15, w: 4, n: 2 }, why: '제자리에서 한 바퀴 돌며 베기', draw: function (g, p, f, o) {
  var i, h = f * 7.4, L = 2.1 * Math.sin(Math.min(1, f * 1.15) * PI); g.translate(0, 3); g.scale(1, 0.62); for (i = 0; i < o.n; i++) cres(g, o.r, o.w, h + i * TAU / o.n - L, h + i * TAU / o.n, p, f > 0.75 ? (1 - f) / 0.25 : 1); } });
kd('dash', { dur: 0.2, hit: 0.25, o: { n: 3, gap: 4, over: 12, w: 2.4 }, why: '꿰뚫고 지나가는 줄기 (빠른 이)', draw: function (g, p, f, o) {
  var i, y, L = p.L + o.over, q; for (i = 0; i < o.n; i++) { q = cl(f * 1.2 - (i ? 0.1 : 0), 0, 1); if (q <= 0 || q >= 1) continue; y = i ? (i % 2 ? 1 : -1) * Math.ceil(i / 2) * o.gap : 0; g.save(); g.translate(-p.L + 4, y); blade(g, L * (q > 0.3 ? (q - 0.3) / 0.7 : 0), L * eo(Math.min(1, q * 2.4)) - (i ? 5 : 0), i ? o.w * 0.5 : o.w, p); g.restore(); } } });
kd('grip', { fr: 'up', dur: 0.28, hit: 0.5, o: { r: 9, n: 3 }, why: '보이지 않는 힘으로 조이기', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = cl(f * 1.5 - i * 0.18, 0, 1), r; if (q <= 0 || q >= 1) continue; r = 2.5 + o.r * (1 - q * q); g.beginPath(); g.ellipse(0, 1, r, r * 0.72, i * 0.5 - 0.4, q * 2 + i * 2.1, q * 2 + i * 2.1 + 3.4); g.lineCap = 'round'; g.globalAlpha = 0.45 + q * 0.55; g.lineWidth = 1.7; g.strokeStyle = i % 2 ? p.c2 : i ? p.c1 : p.c0; g.stroke(); } glow(g, 0, 0, 9, p.c0, 0.5 * Math.sin(f * PI)); } });
kd('blast', { fr: 'up', dur: 0.26, hit: 0.1, o: { r: 11, n: 7 }, why: '그 자리에서 터지기', draw: function (g, p, f, o) {
  var r = o.r * eo(Math.min(1, f * 1.3)), i, a, q = 1 - f * f; g.globalAlpha = 0.8 * q; g.beginPath(); for (i = 0; i < o.n; i++) { a = i / o.n * TAU + p.sd; g.moveTo(Math.cos(a) * r * 0.75 + 4.6 * (1 - f * 0.7), Math.sin(a) * r * 0.62); g.arc(Math.cos(a) * r * 0.75, Math.sin(a) * r * 0.62, 4.6 * (1 - f * 0.7), 0, TAU); } g.fillStyle = p.c1; g.fill(); g.globalAlpha = q * INKA; pop(g, 0, 0, r + 1.6, INK, INK, 6, p.sd); g.globalAlpha = q; pop(g, 0, 0, r, p.c0, p.c2, 6, p.sd); if (f < 0.45) pop(g, 0, 0, r * 0.62, p.c2, p.c2, 5, p.sd + 1); } });
kd('pillar', { fr: 'up', dur: 0.26, hit: 0.25, o: { h: 26, w: 7 }, why: '빛 · 물 · 불 기둥', draw: function (g, p, f, o) {
  var h = o.h * eo(Math.min(1, f * 2.6)), w = o.w * (1 - f * f) * 0.5, b = 8, i, k; for (i = 0; i < 3; i++) { k = [1, 0.66, 0.3][i]; g.globalAlpha = [0.55, 0.85, 1][i] * (1 - f * 0.5); g.beginPath(); g.moveTo(-w * k, b); g.quadraticCurveTo(-w * k * 1.2, b - h * 0.6, 0, b - h * (i ? 0.95 : 1)); g.quadraticCurveTo(w * k * 1.2, b - h * 0.6, w * k, b); g.closePath(); g.fillStyle = [p.c1, p.c0, p.c2][i]; g.fill(); }
  g.globalAlpha = 1 - f; ell(g, 0, b, 3 + o.w * f, 1.2 + 2.4 * f, 1.2, p.c0); } });
kd('spike', { fr: 'up', dur: 0.28, hit: 0.3, o: { n: 3, g: 'thorn', gs: 1.05, gap: 5 }, why: '땅에서 솟는 가시 (g)', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = cl(f * 1.25 - i * 0.09, 0, 1), k = q < 0.35 ? eo(q / 0.35) : 1, a = q > 0.7 ? (1 - q) / 0.3 : 1, x = (i ? (i % 2 ? 1 : -1) * Math.ceil(i / 2) : 0) * o.gap; if (q <= 0) continue; g.save(); g.translate(x, 8); g.rotate(x * 0.045); g.scale(1, k); gly(g, o.g, 0, -3.4, 0, o.gs * (i ? 0.8 : 1), p, a); g.restore(); } } });
kd('bind', { fr: 'up', dur: 0.3, hit: 0.35, o: { n: 3, r: 7.5, w: 1.2 }, why: '줄이 몸을 감아 조이기', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = cl(f * 1.4 - i * 0.12, 0, 1), r; if (q <= 0 || q >= 1) continue; r = o.r * (1.6 - 0.7 * eo(Math.min(1, q * 1.8))); g.beginPath(); g.ellipse(0, -3 + i * 4, r, r * 0.34, (i - 1) * 0.16, -1 + q * 3, -1 + q * 3 + 5); ink2(g, o.w, i % 2 ? p.c2 : p.c0, q > 0.7 ? (1 - q) / 0.3 : 1); } } });
kd('glitch', { dur: 0.2, hit: 0.25, o: { n: 5, len: 22, a: -30 }, why: '끊긴 듯 어긋난 조각 베기', draw: function (g, p, f, o) {
  var i, st = Math.floor(f * 5), h; g.rotate(o.a * RAD); for (i = 0; i < o.n; i++) { h = hs(i, p.sd + st); if (h < f * 0.55) continue; g.globalAlpha = INKA; g.fillStyle = INK; var x = -o.len / 2 + o.len * i / o.n, y = (hs(i + 9, p.sd + st) - 0.5) * 6, w = o.len / o.n + 1; g.fillRect(x - 0.5, y - 1.7, w + 1, 3.4); g.globalAlpha = 1; g.fillStyle = i % 3 ? p.c0 : p.c2; g.fillRect(x, y - 1.1, w, 2.2); g.fillStyle = p.c1; g.fillRect(x + 1.2, y + 1.6, w * 0.6, 0.8); } } });
// 날아가는 것
kd('arrow', { fly: 1, dur: 0.11, o: { len: 10, n: 1, gap: 4, w: 2.4, g: '', wood: '#a8754a' }, why: '화살', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = cl(f * (1 + (o.n - 1) * 0.16) - i * 0.16, 0, 1), x = 5 + (p.L - 5) * q, y = (i ? (i % 2 ? 1 : -1) * Math.ceil(i / 2) : 0) * o.gap * (1 - q * 0.6), L = o.len; if (q <= 0 || (q >= 1 && o.n > 1)) continue; g.save(); g.translate(0, y);
    trail(g, x - 2, Math.min(x - 4, 17), o.w, p.c0, 0.6); g.globalAlpha = 1; g.beginPath(); g.moveTo(x - L, 0); g.lineTo(x, 0); ink2(g, 0.9, o.wood, 1); if (o.g) gly(g, o.g, x, 0, 0, o.gs || 0.8, p, 1); else { g.beginPath(); g.moveTo(x + 3, 0); g.lineTo(x - 1.6, -1.8); g.lineTo(x - 0.4, 0); g.lineTo(x - 1.6, 1.8); g.closePath(); ink2(g, 0.4, p.c1, 1); g.fillStyle = p.c2; g.fill(); }
    if (p.e) dot(g, x, 0, 1.6, p.e); g.beginPath(); g.moveTo(x - L, 0); g.lineTo(x - L - 2.4, -1.9); g.lineTo(x - L + 1.6, -1.1); g.lineTo(x - L + 2.4, 0); g.lineTo(x - L + 1.6, 1.1); g.lineTo(x - L - 2.4, 1.9); g.closePath(); g.fillStyle = p.c0; g.fill(); g.restore(); } } });
kd('bullet', { fly: 1, dur: 0.13, hit: 0.5, o: { n: 1, w: 1.5, len: 13, gap: 1.6, muz: 5.5 }, why: '총알과 총구의 불', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = f * (1 + (o.n - 1) * 0.5) - i * 0.5, x, y; if (q <= 0 || q >= 1) continue; y = (i ? (i % 2 ? 1 : -1) : 0) * o.gap; g.save(); g.translate(0, y); if (q < 0.55) { g.globalAlpha = 1; g.save(); g.translate(8, 0); g.scale(1.3, 0.8); pop(g, 1, 0, o.muz * (1 - q), p.c0, p.c2, 5, i); g.restore(); } x = 9 + (p.L - 7) * Math.min(1, q * 2); if (q < 0.6) blade(g, Math.max(8, x - o.len), x, o.w, p); g.restore(); } } });
kd('throw', { fly: 1, dur: 0.12, o: { g: 'rock', gs: 0.9, h: 0, spin: 0, tr: 12, w: 3, n: 1, gap: 4 }, why: '무엇이든 던지기 (g · h 포물선 · spin 돌기)', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = cl(f * (1 + (o.n - 1) * 0.18) - i * 0.18, 0, 1), x = 5 + (p.L - 5) * q, y = (i ? (i % 2 ? 1 : -1) * Math.ceil(i / 2) : 0) * o.gap * (1 - q * 0.5) - Math.sin(q * PI) * o.h * p.uy; if (q <= 0 || (q >= 1 && o.n > 1)) continue; g.save(); g.translate(0, y); if (o.h) g.rotate(-Math.cos(q * PI) * o.h * 0.03 * p.uy); trail(g, x, Math.min(x - 4, o.tr), o.w, p.c0, 0.5); g.restore(); gly(g, o.g, x, y, o.spin * f + (o.rot || 0) * RAD, o.gs, p, 1); } } });
kd('disc', { fly: 1, dur: 0.3, hit: 0.42, o: { g: 'disc', gs: 0.9, h: 6, spin: 22 }, why: '갔다가 돌아오는 원반 (g)', draw: function (g, p, f, o) {
  var q = f < 0.42 ? f / 0.42 : 1 - (f - 0.42) / 0.58, b = f < 0.42 ? -1 : 1, i, L = Math.max(p.L, 24); for (i = 2; i >= 0; i--) { var u = cl(f - i * 0.05, 0, 1), v = u < 0.42 ? u / 0.42 : 1 - (u - 0.42) / 0.58, x = 5 + (L - 5) * v, y = b * Math.sin(v * PI) * o.h; if (i) { g.globalAlpha = 0.4 / i; dot(g, x, y, 3 * o.gs, p.c0); } else gly(g, o.g, x, y, f * o.spin, o.gs, p, 1); } } });
kd('beam', { fly: 1, dur: 0.2, hit: 0.3, o: { w: 4, n: 1, gap: 2.6, y: 0 }, why: '곧은 빛줄기 (n:2 면 두 눈에서)', draw: function (g, p, f, o) {
  var x1 = 6 + (p.L - 5) * eo(Math.min(1, f * 3.4)), w = o.w * (f < 0.3 ? 1 : 1 - (f - 0.3) / 0.7), i, k, y; if (w <= 0.1) return; for (k = 0; k < o.n; k++) { y = o.n > 1 ? (k - (o.n - 1) / 2) * o.gap : 0; for (i = 0; i < 3; i++) { g.globalAlpha = [0.5, 0.95, 1][i]; g.beginPath(); g.moveTo(6, y * 0.6); g.lineTo(x1, y); g.lineCap = 'round'; g.lineWidth = w * [1.5, 1, 0.42][i]; g.strokeStyle = [p.c1, p.c0, p.c2][i]; g.stroke(); } } glow(g, 6, 0, o.w * 1.5, p.c0, 0.6 * (1 - f)); if (x1 > p.L - 2) { g.globalAlpha = 1; pop(g, p.L, 0, 3 + w * 1.3, p.c2, p.c0, 5, f * 4); } } });
kd('orb', { fly: 1, dur: 0.14, o: { r: 3.2, h: 0, n: 1, gap: 5, tr: 15 }, why: '마법알 (빛 꼬리)', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = cl(f * (1 + (o.n - 1) * 0.2) - i * 0.2, 0, 1), x = 5 + (p.L - 5) * q, y = (i ? (i % 2 ? 1 : -1) * Math.ceil(i / 2) : 0) * Math.sin(q * PI) * o.gap - Math.sin(q * PI) * o.h * p.uy; if (q <= 0 || (q >= 1 && o.n > 1)) continue; g.save(); g.translate(0, y); trail(g, x, Math.min(x - 3, o.tr), o.r * 1.9, p.c1, 0.55); trail(g, x, Math.min(x - 3, o.tr * 0.6), o.r * 1.1, p.c0, 0.8); glow(g, x, 0, o.r * 2.3, p.c0, 0.55); g.globalAlpha = 1; dot(g, x, 0, o.r, p.c1); dot(g, x, 0, o.r * 0.8, p.c0); dot(g, x + o.r * 0.15, -o.r * 0.15, o.r * 0.42, p.c2); if (p.e) ell(g, x, 0, o.r, o.r, 0.7, p.e); g.restore(); } } });
kd('fire', { fly: 1, dur: 0.14, o: { gs: 0.85, tr: 14 }, why: '불덩이', draw: function (g, p, f, o) {
  var x = 5 + (p.L - 5) * f, i; glow(g, x, 0, 9 * o.gs, p.c0, 0.6); for (i = 3; i > 0; i--) { g.globalAlpha = 0.75 - i * 0.18; dot(g, x - i * 3.4, Math.sin(p.t * 50 + i * 2) * 1.5, (3.6 - i * 0.7) * o.gs, i > 1 ? p.c1 : p.c0); } gly(g, 'flame', x, 0, PI / 2 + Math.sin(p.t * 60) * 0.12, o.gs, p, 1); } });
kd('zap', { fly: 1, dur: 0.18, hit: 0.2, o: { w: 2.2, jit: 4.5, n: 1 }, why: '번개 줄기', draw: function (g, p, f, o) {
  var k, i, m = Math.max(4, Math.round(p.L / 7)), jt = o.jit * Math.min(1, p.L / 28), st = p.calm ? 0 : Math.floor(f * 3), y; for (k = 0; k < o.n; k++) { g.beginPath(); g.moveTo(5, 0); for (i = 1; i < m; i++) { y = (i % 2 ? 1 : -1) * jt * (0.35 + hs(i + k * 7, p.sd + st) * 0.8); g.lineTo(5 + (p.L - 5) * i / m, y + (k ? (k % 2 ? 3 : -3) : 0)); } g.lineTo(p.L, 0); g.lineJoin = 'miter'; g.globalAlpha = (1 - f * f) * 0.9; g.lineWidth = o.w * (k ? 0.6 : 1) + 1; g.strokeStyle = p.c1; g.stroke(); g.lineWidth = o.w * (k ? 0.6 : 1); g.strokeStyle = p.c0; g.stroke(); g.lineWidth = o.w * 0.36; g.strokeStyle = p.c2; g.stroke(); } g.globalAlpha = 1 - f; pop(g, p.L, 0, 5, p.c2, p.c0, 5, p.sd + st); } });
kd('water', { fly: 1, dur: 0.22, hit: 0.4, o: { w: 4.6, amp: 2.4 }, why: '물줄기', draw: function (g, p, f, o) {
  var h = eo(Math.min(1, f * 2.4)), t = f > 0.42 ? (f - 0.42) / 0.58 : 0, i, k, x, y, n = 9, a = 5 + (p.L - 5) * t, b = 5 + (p.L - 4) * h, w; if (b - a < 1) return;
  for (k = 0; k < 3; k++) { g.beginPath(); for (i = 0; i <= n; i++) { x = a + (b - a) * i / n; w = o.w * 0.5 * [1.25, 0.9, 0.3][k] * Math.sin(PI * (0.12 + 0.8 * i / n)); y = Math.sin(x * 0.42 - p.t * 40) * o.amp * (1 - t); if (i) g.lineTo(x, y - w); else g.moveTo(x, y - w); } for (i = n; i >= 0; i--) { x = a + (b - a) * i / n; w = o.w * 0.5 * [1.25, 0.9, 0.3][k] * Math.sin(PI * (0.12 + 0.8 * i / n)); g.lineTo(x, Math.sin(x * 0.42 - p.t * 40) * o.amp * (1 - t) + w); } g.closePath(); g.globalAlpha = k ? 1 : 0.85; g.fillStyle = [p.c1, p.c0, p.c2][k]; g.fill(); } } });
kd('gust', { fly: 1, dur: 0.15, o: { r: 8, w: 3.2, n: 1 }, why: '날아가는 바람 칼날', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = cl(f * (1 + (o.n - 1) * 0.25) - i * 0.25, 0, 1); if (q <= 0 || (q >= 1 && o.n > 1)) continue; g.save(); g.translate(5 + (p.L - 5) * q - o.r * 0.8, 0); cres(g, o.r * (0.6 + 0.4 * q), o.w, -1.1, 1.1, p, 0.95); g.restore(); } } });
kd('pulse', { fly: 1, dur: 0.24, hit: 0.5, o: { n: 3, r: 7, w: 1.6 }, why: '퍼져 가는 소리 · 기운의 고리', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = f * 1.5 - i * 0.2, r; if (q <= 0 || q >= 1) continue; r = 2 + o.r * q; g.beginPath(); g.ellipse(5 + (p.L - 4) * eo(q), 0, r * 0.5, r, 0, -1.25, 1.25); ink2(g, o.w * (1.2 - q), i % 2 ? p.c2 : p.c0, 1 - q * q); } } });
kd('thread', { fly: 1, dur: 0.24, hit: 0.3, o: { n: 5, fan: 13, w: 0.7 }, why: '여러 가닥의 실', draw: function (g, p, f, o) {
  var h = eo(Math.min(1, f * 3)), i, y, a = f > 0.55 ? (1 - f) / 0.45 : 1; for (i = 0; i < o.n; i++) { y = (o.n > 1 ? i / (o.n - 1) - 0.5 : 0) * o.fan; g.beginPath(); g.moveTo(5, 0); g.quadraticCurveTo(5 + p.L * 0.5 * h, y * 1.3 * (1 - f), 5 + p.L * h, y * h); ink2(g, o.w, i % 2 ? p.c2 : p.c0, a); if (f > 0.25 && f < 0.75) { var u = cl((f - 0.25) * 2.2 - i * 0.07, 0, 1); dot(g, 5 + p.L * h * u, y * u, 0.9, p.c2); } } } });
kd('web', { fly: 1, dur: 0.26, hit: 0.34, o: { gs: 1, w: 1 }, why: '거미줄 (날아가 펼쳐진다)', draw: function (g, p, f, o) {
  var h = Math.min(1, f / 0.34), x = 6 + (p.L - 6) * h, a = f > 0.6 ? (1 - f) / 0.4 : 1; g.beginPath(); g.moveTo(5, 0); g.quadraticCurveTo(5 + (x - 5) * 0.5, 2.6 * Math.sin(f * 20), x, 0); ink2(g, o.w, p.c0, a * (f > 0.5 ? 0.6 : 1)); gly(g, 'web', x, 0, 0.3, o.gs * (0.3 + 0.75 * eo(cl((f - 0.24) / 0.3, 0, 1))), p, a); } });
kd('swarm', { fly: 1, dur: 0.24, hit: 0.62, o: { g: 'bat', n: 5, gs: 0.5, amp: 6 }, why: '작은 것들의 떼 (g)', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = cl(f * 1.5 - i * 0.5 / o.n, 0, 1), x, y; if (q <= 0 || q >= 1) continue; x = 4 + (p.L - 2) * q; y = Math.sin(q * 5 + i * 2.4) * o.amp * Math.sin(q * PI) + (hs(i, p.sd) - 0.5) * 5; gly(g, o.g, x, y, Math.sin(p.t * 40 + i) * 0.25, o.gs * (0.8 + 0.4 * hs(i + 4, p.sd)), p, q > 0.85 ? (1 - q) / 0.15 : 1); } } });
kd('drop', { fr: 'up', dur: 0.22, hit: 0.5, o: { g: 'rock', gs: 1.1, h: 30, n: 1, gap: 7, lean: 6, spin: 0, rot: 90, tr: 1 }, why: '하늘에서 떨어지기 (g)', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = cl(f * (1 + (o.n - 1) * 0.16) - i * 0.16, 0, 1), e = Math.min(1, q / 0.5), x = (i ? (i % 2 ? 1 : -1) * Math.ceil(i / 2) : 0) * o.gap, u; e = e * e; if (q <= 0 || q >= 1) continue; u = q > 0.5 ? (q - 0.5) / 0.5 : 0; g.save(); g.translate(x - o.lean * (1 - e), 3 - o.h * (1 - e)); if (!u && o.tr) { g.save(); g.rotate(Math.atan2(o.h, o.lean)); trail(g, 0, 12, 4 * o.gs, p.c0, 0.55); g.restore(); } gly(g, o.g, 0, 0, o.rot * RAD + o.spin * f, o.gs, p, 1 - u); g.restore(); } } });
kd('wave', { fly: 1, dur: 0.26, hit: 0.6, o: { g: 'thorn', gs: 0.85, n: 5 }, why: '땅을 타고 솟아 가는 줄 (g)', draw: function (g, p, f, o) {
  for (var i = 0; i < o.n; i++) { var q = f * 1.7 - i * 0.7 / o.n, k, x = 7 + (p.L - 7) * (i + 1) / o.n; if (q <= 0 || q >= 1) continue; k = q < 0.3 ? eo(q / 0.3) : 1; g.save(); g.translate(x, 0); g.scale(1, p.up * p.flip); g.rotate(-p.a); g.translate(0, 6); g.scale(1, k); gly(g, o.g, 0, -3, (hs(i, p.sd) - 0.5) * 0.5, o.gs * (0.6 + 0.45 * (i + 1) / o.n), p, q > 0.6 ? (1 - q) / 0.4 : 1); g.restore(); } } });
// 이름만 다른 것 (값을 미리 넣어 둔 도구)
al('wide', 'slash', { r: 13, w: 4.8, arc: 190, dur: 0.22 }, '넓은 베기'); al('nick', 'slash', { r: 7.5, w: 2.4, arc: 120, dur: 0.15 }, '좁고 빠른 베기'); al('axe', 'swing', { g: 'axe' }, '도끼'); al('scythe', 'swing', { g: 'scythe', arc: 190 }, '낫');
al('kick', 'swing', { g: 'foot', gs: 0.8, r: 9, w: 3.4, arc: 140, dur: 0.19 }, '돌려차기'); al('stomp', 'smash', { g: 'foot', h: 15 }, '밟기'); al('jab', 'fist', { gs: 0.8, dur: 0.14 }, '짧은 주먹'); al('front', 'fist', { g: 'foot' }, '앞차기');
al('shuriken', 'throw', { g: 'shuri', spin: 16, gs: 0.8 }, '수리검'); al('knife', 'throw', { g: 'knife', gs: 0.95 }, '던진 칼'); al('card', 'throw', { g: 'card', spin: 9, w: 2 }, '카드'); al('note', 'throw', { g: 'note', h: 5, tr: 0, dur: 0.16 }, '음표'); al('page', 'throw', { g: 'page', spin: 5, h: 3, tr: 8 }, '책장'); al('charm', 'throw', { g: 'charm', rot: 90, w: 2.6 }, '부적');
al('ice', 'throw', { g: 'shard', gs: 0.95, w: 2.6 }, '얼음 조각'); al('hand', 'throw', { g: 'hand', gs: 1, w: 7, tr: 24, dur: 0.16 }, '그림자 손'); al('bomb', 'throw', { g: 'bomb', h: 9, spin: 5, dur: 0.16, tr: 0 }, '폭탄 던지기'); al('spear', 'throw', { g: 'spear', gs: 0.8, tr: 18 }, '던진 창'); al('coin', 'throw', { g: 'coin', gs: 0.7, spin: 20 }, '동전'); al('eyebeam', 'beam', { n: 2, w: 1.8, gap: 3 }, '두 눈의 빛');

// ───────── 맞는 자리 (M) ─────────
// m: burst 앞으로 튄다 · fall 나풀나풀 진다 · rise 떠오른다 · ring 둘러 퍼진다 · stay 그 자리에 핀다 · fn 제 그림
HF.mark = function (name, d) { d.dur = d.dur || 0.3; d.n = d.n || 5; d.s = d.s || 0.5; M[name] = d; return HF; };
var mk = HF.mark;
mk('spark', { n: 5, dur: 0.2, why: '불똥', fn: function (g, p, f, o) { var i, a, u; for (i = 0; i < o.n; i++) { a = p.la + (i / (o.n - 1 || 1) - 0.5) * 2.7 + (hs(i, p.sd) - 0.5) * 0.4; u = 4 + eo(f) * (6 + hs(i + 3, p.sd) * 9) * o.sp; g.save(); g.rotate(a); blade(g, u, u + (3 + hs(i + 6, p.sd) * 6) * (1 - f * 0.8), 1.35 * (1 - f * 0.5), p); g.restore(); } } });
mk('pow', { n: 5, dur: 0.18, why: '크게 튀는 별', fn: function (g, p, f, o) { g.globalAlpha = INKA * (1 - f); pop(g, 0, 0, (5 + 7 * eo(f)) * o.sp + 1.4, INK, INK, o.n, p.sd); g.globalAlpha = 1 - f * f; pop(g, 0, 0, (5 + 7 * eo(f)) * o.sp, p.c0, p.c2, o.n, p.sd); } });
mk('ring', { n: 1, dur: 0.22, why: '퍼지는 고리', fn: function (g, p, f, o) { for (var i = 0; i < o.n; i++) { var u = cl(f * (1 + i * 0.3) - i * 0.25, 0, 1); if (u <= 0 || u >= 1) continue; g.beginPath(); g.arc(0, 0, (3 + 9 * eo(u)) * o.sp, 0, TAU); ink2(g, 1.8 * (1 - u) + 0.3, i % 2 ? p.c2 : p.c0, 1 - u); } } });
mk('slit', { n: 1, dur: 0.24, why: '베인 자리의 가는 빛', fn: function (g, p, f, o) { g.rotate(p.la - 0.7); blade(g, -9 * o.sp * (1 - f * 0.3), 9 * o.sp * (1 - f * 0.3), 1.8 * (1 - f), p); } });
mk('smoke', { n: 5, dur: 0.33, why: '연기', fn: function (g, p, f, o) { var i, a; g.globalAlpha = 0.62 * (1 - f); g.beginPath(); for (i = 0; i < o.n; i++) { a = hs(i, p.sd) * TAU; var r = (2 + 3 * eo(f)) * (0.7 + hs(i + 5, p.sd) * 0.6) * o.sp, x = Math.cos(a) * 7 * eo(f) * o.sp, y = Math.sin(a) * 4 * eo(f) - f * 5; g.moveTo(x + r, y); g.arc(x, y, r, 0, TAU); } g.fillStyle = p.c0; g.fill(); } });
mk('ink', { n: 6, dur: 0.32, why: '먹물 자국', fn: function (g, p, f, o) { var i, a, u; g.globalAlpha = f > 0.6 ? (1 - f) / 0.4 : 0.95; g.beginPath(); for (i = 0; i < o.n; i++) { a = p.la + (hs(i, p.sd) - 0.5) * 3.4; u = (i ? 3 + hs(i + 2, p.sd) * 9 : 0) * eo(Math.min(1, f * 2.2)) * o.sp; var r = (i ? 0.9 + hs(i + 7, p.sd) * 1.3 : 2.8 * eo(Math.min(1, f * 3))) * (1 - f * 0.55) * o.sp; g.moveTo(Math.cos(a) * u + r, Math.sin(a) * u); g.arc(Math.cos(a) * u, Math.sin(a) * u + f * 2, r, 0, TAU); } g.fillStyle = p.c1; g.fill(); } });
mk('crack', { n: 5, dur: 0.35, L: 0, why: '금 가는 땅', fn: function (g, p, f, o) { var i, k, a, r, h = eo(Math.min(1, f * 3)); g.translate(0, 8); g.scale(1, 0.55); g.beginPath(); for (i = 0; i < o.n; i++) { a = (i + hs(i, p.sd) * 0.6) / o.n * TAU; g.moveTo(Math.cos(a) * 2, Math.sin(a) * 2); for (k = 1; k < 4; k++) { r = k * (3 + hs(i + k, p.sd) * 1.8) * h * o.sp; g.lineTo(Math.cos(a + (k % 2 ? 0.28 : -0.22)) * r, Math.sin(a + (k % 2 ? 0.28 : -0.22)) * r); } } g.lineCap = g.lineJoin = 'round'; g.globalAlpha = f > 0.6 ? (1 - f) / 0.4 : 1; g.lineWidth = 2; g.strokeStyle = INK; g.stroke(); g.lineWidth = 0.8; g.strokeStyle = p.c0; g.stroke(); } });
[['drop', 'drop', 'burst', 6, 0.42, 26, '물방울', ['#6fb8ff', '#2a6ac0', '#eafaff']], ['frost', 'shard', 'burst', 5, 0.55, 4, '얼음 조각', ['#a8e4ff', '#4a98d8', '#ffffff']], ['snow', 'snow', 'fall', 4, 0.5, 0, '눈송이', ['#d8f4ff', '#8ac8f0', '#ffffff']],
  ['petal', 'petal', 'fall', 5, 0.62, 0, '꽃잎', ['#ffb3cf', '#d8628f', '#fff0f6']], ['leaf', 'leaf', 'fall', 5, 0.55, 0, '나뭇잎', ['#8ccf5a', '#3f7a34', '#e8ffc0']], ['feather', 'feather', 'fall', 4, 0.62, 0, '깃털'], ['star', 'star', 'ring', 5, 0.4, 0, '별'], ['shard', 'shard', 'burst', 6, 0.5, 12, '빛 조각'],
  ['chip', 'rock', 'burst', 5, 0.3, 34, '돌 부스러기', ['#b8a68c', '#6a5a4a', '#e8dcc4']], ['flame', 'flame', 'rise', 4, 0.5, 0, '불꽃', ['#ff8a2a', '#c8321e', '#ffe27a']], ['ember', 'drop', 'rise', 5, 0.26, 0, '불티', ['#ffb03a', '#d8481e', '#fff0a0']], ['bubble', 'bubble', 'rise', 5, 0.5, 0, '거품', ['#9fdcff', '#4a9ad0', '#ffffff']],
  ['note', 'note', 'rise', 3, 0.55, 0, '음표'], ['heart', 'heart', 'rise', 3, 0.5, 0, '하트', ['#ff7aa0', '#c8325a', '#ffe0ea']], ['coin', 'coin', 'burst', 5, 0.42, 40, '동전', ['#ffd24a', '#b8801e', '#fff6c0']], ['page', 'page', 'fall', 4, 0.45, 0, '흩어지는 책장'], ['card', 'card', 'burst', 4, 0.5, 14, '흩어지는 카드'],
  ['bat', 'bat', 'rise', 4, 0.5, 0, '박쥐'], ['butterfly', 'butterfly', 'rise', 3, 0.5, 0, '나비'], ['flash', 'flash', 'ring', 4, 0.42, 0, '작은 번개', ['#ffe76a', '#e09a1e', '#ffffff']], ['gear', 'gear', 'burst', 4, 0.42, 34, '톱니', ['#d8a45a', '#7a5030', '#fff0c8']], ['skull', 'skull', 'rise', 2, 0.5, 0, '해골'], ['cube', 'cube', 'burst', 5, 0.42, 24, '네모 조각'], ['bone', 'bone', 'burst', 4, 0.42, 30, '뼈 조각', ['#f0e8d4', '#a89a80', '#ffffff']]
].forEach(function (q) { mk(q[0], { g: q[1], m: q[2], n: q[3], s: q[4], gr: q[5], why: q[6], c: q[7] || null, dur: q[2] === 'burst' || q[2] === 'ring' ? 0.27 : 0.34 }); });
function markDraw(g, p, f, o) {
  var d = p.K, i, a, u, x, y, r, k = f < 0.18 ? f / 0.18 : f > 0.6 ? (1 - f) / 0.4 : 1, s, h;
  if (d.fn) { d.fn(g, p, f, o); return; }
  for (i = 0; i < o.n; i++) { h = hs(i, p.sd); r = 0; s = o.gs * (0.75 + hs(i + 11, p.sd) * 0.5);
    if (d.m === 'burst') { a = p.la + (i / (o.n - 1 || 1) - 0.5) * 2.8 + (h - 0.5) * 0.5; u = (2 + eo(Math.min(1, f * 1.25)) * (7 + hs(i + 3, p.sd) * 7)) * o.sp; x = Math.cos(a) * u; y = Math.sin(a) * u + (d.gr || 0) * f * f * 0.5 - (d.gr ? 5 * f : 0); r = d.gr > 20 ? h * 6 + f * 7 : a; if (d.g === 'drop') r = a + PI / 2 + f; }
    else if (d.m === 'fall') { x = (h - 0.5) * 20 * o.sp + Math.sin(f * 5 + i * 2) * 2.4; y = -9 + hs(i + 3, p.sd) * 7 + f * 13; r = Math.sin(f * 6 + i) * 1.1 + i; }
    else if (d.m === 'rise') { x = (i / (o.n - 1 || 1) - 0.5) * 15 * o.sp + Math.sin(f * 6 + i * 2.1) * 1.8; y = 5 - (h * 4) - eo(f) * (9 + hs(i + 3, p.sd) * 5); r = Math.sin(f * 5 + i) * 0.3; }
    else if (d.m === 'ring') { a = i / o.n * TAU + p.sd; u = (3 + 9 * eo(f)) * o.sp; x = Math.cos(a) * u; y = Math.sin(a) * u * 0.8; r = f * 3 + i; }
    else { x = 0; y = 0; r = o.rot || 0; s *= 0.6 + 0.5 * eo(f); }
    gly(g, o.g || d.g, x, y, r, s * k, p, 1);
  }
}

// ───────── 표 ─────────
// 조각 하나: 'slash' | ['slash', { … }]. 한 동작: 조각 하나 | [조각, 조각] | { fx: 조각들, hit: 맞는 자리, body, snd, strike, c }
function isP(x) { return typeof x === 'string' || (Array.isArray(x) && typeof x[0] === 'string' && (x.length === 1 || (x.length === 2 && x[1] && typeof x[1] === 'object' && !Array.isArray(x[1])))); }
function listP(x) { return x == null || x === '' ? [] : isP(x) ? [x] : Array.isArray(x) ? x : []; }
function piece(x, who, P0, S0, mark) {
  var n = typeof x === 'string' ? x : x[0], o = (typeof x === 'string' ? null : x[1]) || {}, q = {}, k, b, d, few = null, al0 = !mark && own(ALIAS, n) ? ALIAS[n] : null, src = mark ? M : K;
  if (al0) { for (k in al0[1]) q[k] = al0[1][k]; n = al0[0]; }
  if (!own(src, n)) { if (!mark && own(M, n)) return piece(x, who, P0, S0, true); bad(who, '모르는 ' + (mark ? '맞는 자리' : '도구') + ' ' + n); return null; }
  d = src[n]; for (k in o) q[k] = o[k]; b = {}; for (k in d.o) b[k] = d.o[k]; for (k in q) b[k] = q[k];
  if (mark) { b.n = b.n == null ? d.n : b.n; b.sp = b.sp == null ? 1 : b.sp; b.gs = b.gs == null ? d.s : b.gs; }
  if (b.g && !own(G, b.g)) { bad(who, '모르는 그림 ' + b.g); b.g = ''; }
  if (b.n > LIM.n) { bad(who, n + ' n ' + b.n + ' > ' + LIM.n); b.n = LIM.n; }
  var dur = +b.dur || d.dur, dl = +b.d || 0, s = (+b.s || 1) * S0;
  if (dur > LIM.dur + 1e-6 || dl > LIM.d + 1e-6 || s > LIM.s + 1e-6) bad(who, n + ' 너무 길거나 크다 (dur ' + dur + ' d ' + dl + ' s ' + s.toFixed(2) + ')');
  if (mark && b.n > 3) { few = {}; for (k in b) few[k] = b[k]; few.n = Math.ceil(b.n * 0.45); }      // 붐빌 때의 수
  return { K: d, k: n, o: b, few: few, mark: !!mark, dur: cl(dur, 0.06, LIM.dur), d: cl(dl, 0, LIM.d), s: cl(s, 0.4, LIM.s), c: pal(o.c || q.c) || (mark && d.c) || P0, x: +b.x || 0, y: +b.y || 0, flip: b.flip ? -1 : 1 };
}
function build(D, aw, who) {
  var A = aw && D.aw ? D.aw : {}, P0 = pal(A.c || D.c) || ['#fff0a0', '#d89a3a', '#ffffff'], S0 = +(A.s || D.s) || 1, H = A.hits || D.hits, out = { steps: [], crit: null }, i;
  function steps(st) {
    var o = st && !Array.isArray(st) && typeof st === 'object' ? st : { fx: st }, P = pal(o.c) || P0, S = { p: [], body: o.body || A.body || D.body || '', snd: o.snd || A.snd || D.snd || '', strike: o.strike || A.strike || D.strike || '', at: 0.05, fly: false }, L = listP(o.fx).concat(listP(A.add)), m = o.hit != null ? o.hit : A.hit != null ? A.hit : D.hit != null ? D.hit : 'spark', r, j;
    for (j = 0; j < L.length; j++) { r = piece(L[j], who, P, S0); if (r) S.p.push(r); }
    if (S.p.length) { r = S.p[0]; S.at = r.d + (r.mark ? 0.02 : r.dur * r.K.hit); S.fly = !!r.K.fly; S.body = S.body || (S.fly ? 'back' : 'lean'); }
    S.body = S.body || 'lean'; L = listP(m); for (j = 0; j < L.length; j++) { r = piece(L[j], who, P, S0, true); if (r) S.p.push(r); }
    if (BODY.indexOf(S.body) < 0) { bad(who, '모르는 몸짓 ' + S.body); S.body = 'lean'; }
    return S;
  }
  if (!Array.isArray(H) || !H.length) { bad(who, 'hits 가 없다'); H = ['slash']; }
  for (i = 0; i < H.length && i < 5; i++) out.steps.push(steps(H[i]));
  out.crit = listP(A.crit || D.crit || [['ring', { sp: 1.2 }], ['spark', { n: 7, sp: 1.3 }]]).map(function (x) { return piece(x, who, P0, S0, own(M, typeof x === 'string' ? x : x[0])); }).filter(Boolean);
  return out;
}
var BODY = ['lean', 'dash', 'hop', 'back', 'still', 'float', 'spin', 'low', 'pull', 'rapid'], built = {}, basics = {};
HF.BODY = BODY;
HF.set = function (id, d) { if (own(T, id)) bad(id, '표가 두 번 있다'); T[id] = d; delete built[id]; delete built[id + '!']; return HF; };
function table(id, aw) { var k = id + (aw ? '!' : ''); return built[k] || (built[k] = build(T[id], aw, id)); }
HF.check = function () { errs.length = 0; Object.keys(T).forEach(function (id) { if (DS.WI && !own(DS.WI, id)) bad(id, '위인 표에 없는 id'); build(T[id], false, id); if (T[id].aw) build(T[id], true, id + ' 각성'); }); Object.keys(BAS).forEach(function (k) { build(BAS[k], false, k); }); return errs.slice(); };
// 세 동작의 도구와 그림이 모두 같은 사람들 (빛깔만 다른 쌍둥이를 찾는다)
HF.twins = function (cls) { var q = {}; (DS.WI_LIST || []).forEach(function (w) { if ((cls && w.cls !== cls) || !own(T, w.id)) return; var k = table(w.id, false).steps.map(function (s) { return s.p[0] ? s.p[0].k + (s.p[0].o.g || '') : ''; }).join(' '); (q[k] || (q[k] = [])).push(w.id); }); return Object.keys(q).filter(function (k) { return q[k].length > 1; }).map(function (k) { return q[k].join(' = ') + ' (' + k + ')'; }); };
HF.missing = function (cls) { return (DS.WI_LIST || []).filter(function (w) { return (!cls || w.cls === cls) && !own(T, w.id); }).map(function (w) { return w.id; }); };

// ── 표가 없는 사람: 병과의 빛과 막타 × 무기 계열의 동작 ──
var CLS = {
  inf: { c: ['#dce8ff', '#5b8fd6', '#ffffff'], hit: 'spark', end: [['bash', { c: ['#7ba6e6', '#33538f', '#ffffff'] }], ['nick', { a: -20 }]] },
  cav: { c: ['#ffd76a', '#b8742a', '#fffbe0'], hit: ['spark', ['smoke', { c: '#cbb58c', n: 4 }]], end: [['dash', { over: 14 }]], body: 'dash' },
  fly: { c: ['#bff0ff', '#4a94d0', '#ffffff'], hit: [['feather', { c: ['#ffffff', '#9fc8e8', '#ffffff'] }]], end: [['rise', { r: 13 }]], body: 'hop' },
  mar: { c: ['#7fd4ff', '#2468b0', '#f2fdff'], hit: 'drop', end: [['wide', {}], ['water', { w: 3 }]] },
  pike: { c: ['#d8f0c8', '#4f8a5a', '#ffffff'], hit: 'spark', end: [['flurry', { n: 3 }]] },
  arc: { c: ['#ffe08a', '#a8742a', '#ffffff'], hit: [['spark', { n: 4 }]], end: [['arrow', { n: 3 }]] },
  cle: { c: ['#ffb45a', '#c4541e', '#fff6d0'], hit: 'pow', end: [['kick', {}]] },
  mon: { c: ['#fff0a8', '#d8a03a', '#ffffff'], hit: [['star', { n: 4 }]], end: [['pillar', { h: 22 }]] },
  mag: { c: ['#b894ff', '#5a3ab8', '#ffffff'], hit: 'shard', end: [['zap', { c: ['#ffe76a', '#c88a1e', '#ffffff'] }]] },
  sha: { c: ['#a86ae0', '#3a1f5c', '#f0dcff'], hit: 'ink', end: [['hand', {}]] }
};
var NEAR = {
  'sword.A': [['slash', { a: -14 }], ['slash', { flip: 1, a: -14 }]], 'sword.B': [['stab', { w: 2.2 }], ['cut', { a: -52 }]], 'lance.A': [['stab', {}], ['slash', { r: 12, w: 2.8, arc: 120 }]], 'lance.B': [['swing', { g: 'halberd', gs: 0.85 }], ['stab', { g: 'halberd', gs: 0.7 }]],
  'bow.A': [['arrow', {}], ['arrow', {}]], 'bow.B': [['arrow', { len: 6, w: 1.6 }], ['arrow', { len: 6, w: 1.6 }]], 'wand.A': [['swing', { g: 'mace', gs: 0.85 }], ['smash', { g: 'mace', gs: 0.9 }]], 'wand.B': [['swing', { g: 'mace', gs: 0.7, r: 9 }], ['orb', { r: 2.6 }]],
  'staff.A': [['swing', { g: 'staff', gs: 0.75 }], ['smash', { g: 'staff', gs: 0.75 }]], 'staff.B': [['swing', { g: 'staff', gs: 0.75 }], ['palm', { n: 2 }]], 'fist.A': [['fist', {}], ['fist', { flip: 1, y: -3 }]], 'fist.B': [['palm', {}], ['nick', { flip: 1 }]]
};
var FAR = { 'sword.A': [['knife', {}], ['gust', {}]], 'sword.B': [['knife', { n: 2 }], ['knife', {}]], 'lance.A': [['spear', {}], ['spear', {}]], 'lance.B': [['spear', {}], ['axe', {}]], 'bow.A': [['arrow', {}], ['arrow', {}]], 'bow.B': [['arrow', { len: 6, w: 1.6 }], ['arrow', { len: 6, w: 1.6, n: 2 }]],
  'wand.A': [['orb', { r: 2.8 }], ['orb', { r: 2.8 }]], 'wand.B': [['orb', { r: 2.6, h: 4 }], ['orb', { r: 2.6, h: -4 }]], 'staff.A': [['orb', {}], ['fire', { c: ['#ff9a3c', '#c8321e', '#fff0a0'] }]], 'staff.B': [['orb', { h: 5 }], ['ice', { c: ['#a8e4ff', '#4a98d8', '#ffffff'], n: 2 }]], 'fist.A': [['pulse', {}], ['orb', {}]], 'fist.B': [['pulse', {}], ['gust', {}]] };
var DEFW = { inf: 'sword.A', cav: 'lance.A', fly: 'lance.A', mar: 'lance.A', pike: 'lance.A', arc: 'bow.A', cle: 'fist.A', mon: 'wand.A', mag: 'staff.A', sha: 'staff.A' };
function clsOf(c) { var C = DS.CLASSES && DS.CLASSES[c]; if (CLS[c]) return c; c = C && (C.rise || C.up || C.base) || ({ bm: 'cav', tm: 'arc', mm: 'mag' })[c] || (C && C.kind === 'mage' ? 'mag' : C && C.kind === 'arc' ? 'arc' : 'inf'); return CLS[c] ? c : 'inf'; }
function basicCls(cls, w, kind) {
  cls = clsOf(cls); w = NEAR[w] ? w : DEFW[cls]; var key = 'c:' + cls + ':' + w + ':' + kind, C = CLS[cls], far = kind === 'arrow' || kind === 'bolt', b, end;
  if (basics[key]) return basics[key]; b = (far ? FAR : NEAR)[w];
  if (cls === 'sha' && w.slice(0, 5) === 'staff') b = [['orb', { r: 2.8 }], ['swarm', { g: 'bat', n: 4 }]];
  end = far && !/^(arc|mag|sha)$/.test(cls) ? [b[0], ['orb', { r: 2.4 }]] : cls === 'arc' && w.slice(0, 3) !== 'bow' ? [[b[0][0], { n: 3 }]] : cls === 'fly' && w.slice(0, 3) === 'bow' ? [['arrow', { n: 2 }]] : C.end;
  return (basics[key] = build({ c: C.c, hit: C.hit, body: far ? '' : C.body, hits: [b[0], b[1], { fx: end, hit: C.hit }] }, false, key));
}
// 용병 · 몬스터 · 보스
var BAS = {
  m_griffin: { c: ['#ffe9b0', '#a8743a', '#ffffff'], hits: ['claw', ['claw', { flip: 1 }], ['bite', { r: 6, n: 2 }]], hit: [['feather', { c: ['#f4e4c0', '#a87a44', '#fff'] }]], body: 'hop' }, m_merman: { c: CLS.mar.c, hits: [['stab', { g: 'trident', gs: 0.7 }], ['swing', { g: 'trident', gs: 0.75 }]], hit: 'drop' },
  m_sister: { c: CLS.mon.c, hits: [['swing', { g: 'mace', gs: 0.7 }], ['orb', { r: 2.4 }]], hit: [['star', { n: 4 }]] }, m_templar: { c: ['#f6f2dc', '#c8963a', '#ffffff'], hits: [['slash', { glow: 1 }], ['bash', {}], ['smash', { g: 'mace' }]], hit: 'spark' },
  m_spirit: { c: ['#b8b0a0', '#5e564c', '#f0ead8'], hits: [['fist', { gs: 1.2 }], ['smash', { g: 'rock', gs: 1.2 }]], hit: ['chip', 'crack'] }, m_skeleton: { c: ['#f0e8d4', '#8a7e68', '#ffffff'], hits: [['swing', { g: 'bone', gs: 0.9 }], ['nick', { flip: 1 }]], hit: [['bone', { n: 3 }]] },
  m2_ogre: { c: ['#c8925a', '#6a4228', '#ffe6b0'], s: 1.2, hits: [['swing', { g: 'club' }], ['smash', { g: 'club' }]], hit: ['pow', 'crack'] }, m2_wyvern: { c: ['#9ad87a', '#3a7a4a', '#f4ffd0'], s: 1.2, hits: ['claw', 'bite', ['fire', { c: ['#ff9a3c', '#c8321e', '#fff0a0'] }]], hit: 'shard' },
  m2_ballista: { c: ['#ffdc8a', '#8a5a2a', '#ffffff'], hits: [['arrow', { len: 15, w: 4, s: 1.2 }]], hit: ['pow', 'chip'] }, m2_abbess: { c: CLS.mon.c, s: 1.1, hits: [['orb', { h: 6 }], ['pillar', {}]], hit: 'star' },
  // 그늘
  'dusk:melee': { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: ['nick', ['nick', { flip: 1 }], ['slash', { a: -30 }]], hit: 'ink' }, 'dusk:thrust': { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: ['stab', ['stab', { a: 8 }], ['slash', { r: 11 }]], hit: 'ink' }, 'dusk:arrow': { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: [['arrow', { wood: '#3a2f58' }]], hit: [['ink', { n: 4 }]] }, 'dusk:bolt': { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: ['orb', ['hand', { gs: 0.8 }]], hit: 'ink' },
  // 별
  'star:melee': { c: ['#ffe48a', '#6a5ad0', '#ffffff'], hits: [['nick', {}], ['cut', { a: 40 }], ['swing', { g: 'star', gs: 0.9 }]], hit: 'star' }, 'star:thrust': { c: ['#ffe48a', '#6a5ad0', '#ffffff'], hits: ['stab', ['stab', { g: 'star', gs: 0.7 }]], hit: 'star' }, 'star:arrow': { c: ['#ffe48a', '#6a5ad0', '#ffffff'], hits: [['throw', { g: 'star', spin: 9, gs: 0.8 }]], hit: 'star' }, 'star:bolt': { c: ['#ffe48a', '#6a5ad0', '#ffffff'], hits: [['throw', { g: 'star', spin: 9, gs: 0.8, h: 5 }], ['drop', { g: 'star', gs: 0.9 }]], hit: 'star' },
  // 끊긴
  'echo:melee': { c: ['#9ff0ee', '#3a6a8a', '#ffffff'], hits: ['glitch', ['glitch', { a: 34 }]], hit: [['cube', { n: 4, gs: 0.3 }]] }, 'echo:thrust': { c: ['#9ff0ee', '#3a6a8a', '#ffffff'], hits: [['glitch', { a: 0, len: 26, n: 6 }]], hit: [['cube', { n: 4, gs: 0.3 }]] }, 'echo:arrow': { c: ['#9ff0ee', '#3a6a8a', '#ffffff'], hits: [['arrow', { wood: '#7ab8c0' }]], hit: [['cube', { n: 4, gs: 0.3 }]] }, 'echo:bolt': { c: ['#9ff0ee', '#3a6a8a', '#ffffff'], hits: ['pulse', ['throw', { g: 'cube', gs: 0.7, spin: 4 }]], hit: [['cube', { n: 4, gs: 0.3 }]] },
  // 기계
  'gear:melee': { c: ['#e0a860', '#6e4a30', '#fff0c8'], hits: [['swing', { g: 'wrench', gs: 0.9 }], ['fist', { g: 'gear', gs: 1 }], ['saw', { n: 5 }]], hit: [['spark', { n: 5 }], ['smoke', { c: '#d8d8dc', n: 4 }]] }, 'gear:thrust': { c: ['#e0a860', '#6e4a30', '#fff0c8'], hits: ['stab', 'saw'], hit: ['spark', 'gear'] }, 'gear:arrow': { c: ['#e0a860', '#6e4a30', '#fff0c8'], hits: ['bullet'], hit: 'gear' }, 'gear:bolt': { c: ['#e0a860', '#6e4a30', '#fff0c8'], hits: [['throw', { g: 'gear', spin: 14 }]], hit: 'spark' },
  // 반죽 · 화덕
  'dough:melee': { c: ['#fbe6bc', '#c08a4a', '#ffffff'], hits: [['fist', { g: 'cloud', gs: 0.9 }], ['smash', { g: 'club', gs: 0.95 }]], hit: [['smoke', { c: '#fff4dc', n: 6 }]] }, 'dough:thrust': { c: ['#fbe6bc', '#c08a4a', '#ffffff'], hits: [['stab', { w: 4 }]], hit: [['smoke', { c: '#fff4dc', n: 6 }]] }, 'dough:arrow': { c: ['#d8b078', '#7a5230', '#fff0d0'], hits: [['throw', { g: 'rock', h: 9, spin: 7, dur: 0.15 }]], hit: [['smoke', { c: '#fff4dc', n: 5 }], 'chip'] }, 'dough:bolt': { c: ['#ffb84a', '#b85a1e', '#fff6c0'], hits: [['orb', { h: 6 }], 'fire'], hit: 'ember' },
  // 하얀 기사
  'knight:melee': { c: ['#eef4ff', '#8096c0', '#ffffff'], hits: ['slash', ['slash', { flip: 1 }], ['smash', { g: 'sword' }]], hit: 'spark' }, 'knight:thrust': { c: ['#eef4ff', '#8096c0', '#ffffff'], hits: ['stab', ['dash', { n: 1 }]], hit: 'spark' }, 'knight:arrow': { c: ['#eef4ff', '#8096c0', '#ffffff'], hits: [['arrow', { len: 7 }]], hit: [['spark', { n: 4 }]] }, 'knight:bolt': { c: ['#eef4ff', '#8096c0', '#ffffff'], hits: ['orb'], hit: 'shard' },
  // 돌 · 흙
  'stone:melee': { c: ['#c4b298', '#6a5a48', '#f4e8d0'], hits: [['fist', { gs: 0.95 }], ['smash', { g: 'rock', gs: 1.05 }]], hit: ['chip', 'crack'] }, 'stone:thrust': { c: ['#d09a6a', '#7a4a30', '#ffe6c8'], hits: ['stab', ['swing', { g: 'spear', gs: 0.8 }]], hit: 'chip' }, 'stone:arrow': { c: ['#c4b298', '#6a5a48', '#f4e8d0'], hits: [['throw', { g: 'rock', h: 8, spin: 8 }]], hit: 'chip' }, 'stone:bolt': { c: ['#c4b298', '#6a5a48', '#f4e8d0'], hits: [['wave', {}]], hit: 'chip' },
  // 물 · 얼음 · 불의 보스
  'wet:melee': { c: ['#7ad0e8', '#1f6a90', '#eafcff'], hits: ['wide', ['whip', { w: 3, amp: 10 }]], hit: 'drop' }, 'wet:bolt': { c: ['#7ad0e8', '#1f6a90', '#eafcff'], hits: ['water', 'orb'], hit: 'drop' },
  'ice:melee': { c: ['#b8ecff', '#4a90c8', '#ffffff'], hits: ['claw', ['spike', { g: 'thorn' }]], hit: 'frost' }, 'ice:bolt': { c: ['#b8ecff', '#4a90c8', '#ffffff'], hits: ['ice'], hit: 'frost' }, 'fire:melee': { c: ['#ff9a3c', '#b8281e', '#fff0a0'], hits: ['claw', ['wide', { glow: 1 }]], hit: 'flame' }, 'fire:bolt': { c: ['#ff9a3c', '#b8281e', '#fff0a0'], hits: ['fire'], hit: 'flame' },
  // 제 몸짓이 따로 있는 것
  wolf: { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: ['bite', 'claw'], hit: 'ink', body: 'hop' }, hellhound: { c: ['#c86aa0', '#3a1c38', '#ffd08a'], hits: ['bite', 'claw'], hit: ['ink', 'ember'], body: 'hop' }, imp: { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: [['swarm', { g: 'bat', n: 4 }]], hit: 'ink' }, leech: { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: [['bite', { r: 6, n: 3 }]], hit: 'ink' },
  slime: { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: [['fist', { g: 'drop', gs: 0.9 }]], hit: 'ink', body: 'hop' }, bigSlime: { c: ['#8f7ae0', '#2c2348', '#ffe08a'], s: 1.2, hits: [['smash', { g: 'drop', gs: 1.2 }]], hit: 'ink', body: 'hop' }, shade: { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: [['dash', { n: 1 }], 'cross'], hit: 'ink', body: 'dash' }, spireEye: { c: ['#a892ff', '#2c2348', '#ffe08a'], hits: [['beam', { w: 2.4 }]], hit: 'ink' }, gobShaman: { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: ['pulse'], hit: 'ink' },
  orc: { c: ['#f0d890', '#8a6a34', '#fffbe0'], hits: [['swing', { g: 'club' }], ['smash', { g: 'club' }]], hit: ['spark', ['leaf', { n: 3, c: ['#e8cc70', '#a0803a', '#fff'] }]] }, scorpion: { c: ['#e0a860', '#6e4a30', '#fff0c8'], hits: ['claw', ['whip', { g: 'thorn', gs: 0.7 }]], hit: 'gear' }, iceGolem: { c: ['#dff4ff', '#5a8ab0', '#ffffff'], hits: [['swing', { g: 'pan', gs: 1.05 }]], hit: 'snow' }, iceThorn: { c: ['#b8ecff', '#4a90c8', '#ffffff'], hits: ['spike'], hit: 'frost' }, toad: { c: ['#e89a7a', '#8a3a3a', '#ffe0c8'], hits: [['whip', { w: 2.8, amp: 4 }]], hit: 'gear' }, crab: { c: ['#e0a860', '#6e4a30', '#fff0c8'], hits: [['bite', { r: 7, n: 2 }]], hit: 'gear' }, salamander: { c: ['#ff9a3c', '#4a3a3a', '#fff0a0'], hits: ['claw', 'fire'], hit: 'ember' }, magma: { c: ['#ff9a3c', '#b8281e', '#fff0a0'], hits: ['fist', ['smash', { g: 'rock' }]], hit: 'ember' }, boar: { c: ['#d8d8dc', '#6e5a50', '#ffffff'], hits: ['dash'], hit: [['smoke', { n: 6 }]], body: 'dash' }, stormcaller: { c: ['#ffe48a', '#6a5ad0', '#ffffff'], hits: ['zap'], hit: 'flash' }, gust: { c: ['#dff6ee', '#7ab0b8', '#ffffff'], hits: ['gust'], hit: 'star' }, spring: { c: ['#8fe0ff', '#4a6ad0', '#ffffff'], hits: ['water'], hit: ['drop', 'star'] }, harpy: { c: ['#ffe48a', '#6a5ad0', '#ffffff'], hits: ['claw', ['cut', { a: 35 }]], hit: 'star', body: 'hop' }, banshee: { c: ['#9ff0ee', '#3a6a8a', '#ffffff'], hits: ['pulse', ['note', { h: 4 }]], hit: [['cube', { n: 4, gs: 0.3 }]] }, mimic: { c: ['#f0c888', '#8a5228', '#ffffff'], hits: ['bite'], hit: [['smoke', { c: '#fff4dc', n: 6 }]] }, goldSlime: { c: ['#ffe48a', '#c08a2a', '#ffffff'], hits: [['fist', { g: 'star' }]], hit: 'coin', body: 'hop' }, darkPriest: { c: ['#ffc83a', '#a8641a', '#fff6c0'], hits: [['throw', { g: 'drop', rot: 90, h: 6 }]], hit: ['ember', ['ink', { c: ['#ffc83a', '#c8821e', '#fff'], n: 4 }]] },
  duskking: { c: ['#6a5890', '#120c20', '#e8dcff'], s: 1.1, hits: [['wide', {}], ['wide', { flip: 1 }], ['smash', { g: 'bigsword', gs: 1.1 }]], hit: [['ink', { n: 8, sp: 1.3 }], 'crack'] }, herald: { c: ['#a08ad8', '#2a1c46', '#ffffff'], s: 1.05, hits: ['slash', ['slash', { flip: 1 }], 'cross'], hit: ['ink', 'spark'] },
  shewolf: { c: ['#6f8fe0', '#1c2448', '#f0f4ff'], hits: ['bite', 'claw'], hit: 'ink', body: 'hop' }, fb_dawn: { c: ['#8f6ad0', '#2a1838', '#fff0d0'], hits: ['bite', 'claw'], hit: 'ink', body: 'hop' }, heron: { c: ['#ffffff', '#8ab0c8', '#ffffff'], hits: [['gust', {}], 'wide'], hit: 'feather' }, tormak: { c: ['#f0dcb0', '#9a5a2a', '#ffffff'], hits: [['dash', { n: 2 }], ['rise', { r: 13 }]], hit: ['pow', ['smoke', { c: '#d8a870' }]], body: 'dash' }, pippin: { c: ['#ffe08a', '#4a5a8a', '#ffffff'], hits: [['throw', { g: 'feather', gs: 0.9 }], ['swarm', { g: 'bird', n: 4 }]], hit: 'coin' },
  twinsnake: { c: ['#7ad0e8', '#7a4a30', '#ffffff'], hits: ['bite', ['bite', { x: 2, y: -3 }], 'water'], hit: 'drop' }, volko: { c: ['#d8a45a', '#2f4a78', '#fff0c8'], hits: [['chain', { g: 'hook' }], ['swing', { g: 'wrench' }]], hit: ['drop', 'spark'] }, basil: { c: ['#e8b45a', '#2f6a4a', '#fff4d0'], hits: ['bite', 'dash'], hit: [['smoke', { n: 5, c: '#d8d8dc' }], 'gear'] }, shara: { c: ['#ff8a5a', '#8a1f28', '#ffe08a'], hits: ['claw', ['whip', { g: 'thorn', w: 2.6 }]], hit: 'gear' }, belmar: { c: ['#9ff0ee', '#3a5a6a', '#ffffff'], hits: ['pulse', ['throw', { g: 'gear', spin: 12 }]], hit: [['cube', { n: 4, gs: 0.3 }]] },
  gatekeeper: { c: ['#7ac8e8', '#b84a28', '#ffffff'], hits: [['swing', { g: 'club' }], ['smash', { g: 'club' }]], hit: ['pow', ['cube', { n: 4, gs: 0.3 }]] }, ilva: { c: ['#ffffff', '#8aa0d8', '#ffe48a'], hits: [['throw', { g: 'feather', n: 3 }], ['gust', { n: 2 }]], hit: ['feather', ['star', { n: 3 }]] }, kardan: { c: ['#ff9a3c', '#5a3a30', '#fff0a0'], hits: [['swing', { g: 'hammer' }], ['smash', { g: 'hammer' }]], hit: ['ember', 'spark'] }, swarm: { c: ['#d8485a', '#2a2430', '#dff4ff'], hits: [['swarm', { g: 'bug', n: 6 }], 'bite'], hit: [['ink', { n: 4 }]] }, roen: { c: ['#ffd84a', '#b8801e', '#ffffff'], hits: [['swing', { g: 'leaf', gs: 1.4 }], ['gust', {}]], hit: [['leaf', { c: ['#ffd84a', '#b8801e', '#fff6c0'] }]] },
  morga: { c: ['#9ad86a', '#6a4a2a', '#f4ffd0'], hits: [['swing', { g: 'staff', gs: 0.8 }], ['spike', { n: 3 }]], hit: 'leaf' }, bonewyrm: { c: ['#f0e8d4', '#7a8a90', '#ffffff'], hits: ['bite', ['throw', { g: 'bone', spin: 14 }]], hit: 'bone' }, apostle: { c: ['#ffb84a', '#b85a1e', '#fff6c0'], hits: ['fire', ['smash', { g: 'club', gs: 0.95 }]], hit: 'ember' }, glacia: { c: ['#b8ecff', '#2f6ab8', '#ffffff'], hits: ['claw', 'bite', ['ice', { n: 3 }]], hit: 'frost' }, ignar: { c: ['#ff9a3c', '#b8281e', '#fff0a0'], hits: ['claw', 'bite', 'fire'], hit: 'flame' }, chime: { c: ['#d8c8a0', '#4a6a80', '#ffffff'], hits: ['pulse', ['pulse', { n: 4, r: 9 }]], hit: 'ring' }, sluice: { c: ['#7ab8e8', '#2f4a88', '#ffffff'], hits: [['swing', { g: 'wrench' }], 'water'], hit: 'drop' },
  fb_windy: { c: ['#e0a860', '#8a3a28', '#fff0c8'], hits: [['dash', { n: 3 }], ['rise', { r: 13 }]], hit: [['smoke', { n: 6, c: '#e8e8ec' }]], body: 'dash' }, fb_coast: { c: ['#7ad0c8', '#1f5a58', '#eafcff'], hits: ['dash', 'water'], hit: ['drop', 'gear'] }, fb_isle: { c: ['#ffe08a', '#4a7a4a', '#ffffff'], hits: [['beam', { w: 3.4 }], ['smash', { g: 'rock' }]], hit: 'chip' }, fb_desert: { c: ['#d8d8dc', '#8a2f28', '#ffffff'], hits: ['saw', ['stab', { w: 5 }]], hit: ['spark', 'chip'] }, fb_spire: { c: ['#8f7ae0', '#2c2348', '#ffe08a'], hits: ['bite', 'dash'], hit: 'ink' }, fb_ash: { c: ['#e88a3a', '#2a262c', '#ffe0a0'], hits: ['fist', ['smash', { g: 'rock' }]], hit: ['ember', 'chip'] }, fb_mire: { c: ['#5a6ad0', '#1c1838', '#ffffff'], hits: ['bite', 'wide'], hit: 'ink' }, fb_end: { c: ['#e87a3a', '#3a3438', '#ffe08a'], hits: ['claw', 'fire'], hit: [['feather', { c: ['#5a5458', '#2a2428', '#ffb060'] }], 'ember'] }, fb_beyond: { c: ['#ffffff', '#4a9ab8', '#ffffff'], hits: ['claw', ['fist', { g: 'cloud', gs: 1.1 }]], hit: 'snow' }, fb_starfall: { c: ['#ffe48a', '#4a3a98', '#ffffff'], hits: ['bite', ['drop', { g: 'star' }]], hit: 'star' },
  pitWorm: { c: ['#e0a090', '#7a4a40', '#ffffff'], hits: ['bite', ['whip', { w: 4, amp: 5 }]], hit: 'chip' }, warden: { c: ['#c4b298', '#5a6a48', '#f4e8d0'], hits: [['bite', { r: 8 }], ['smash', { g: 'rock' }]], hit: ['chip', 'crack'] }, sandworm: { c: ['#d8a45a', '#5a4a40', '#fff0c8'], hits: ['bite', 'dash'], hit: [['smoke', { n: 5, c: '#d8d8dc' }]] },
  dawn: { c: ['#ffe9a8', '#e8a83a', '#ffffff'], hits: [['orb', {}], ['orb', { h: 5 }], ['beam', {}]], hit: ['star'] }, kim: { c: ['#ffe48a', '#b8742a', '#ffffff'], hits: [['slash', { glow: 1 }], ['slash', { flip: 1 }], ['wide', { glow: 1 }]], hit: 'spark' }
};
HF.BAS = BAS;
var MERC = { m_sword: 'inf', m_lancer: 'cav', m_pike: 'pike', m_archer: 'arc' }, GRP = {};
(function () {
  var q = { dusk: 'slime goblin gobArcher wolf darkMage imp demon gargoyle bigSlime gobShaman shade hellhound gobRider leech spireEye nameless fb_dawn shewolf fb_spire pc_gobK pc_gobL pc_duskK pc_duskL pc_bloodK pc_bloodL fb_end fb_beyond', star: 'harpy stormcaller frostWisp gust spring goldSlime orbel nuri fb_starfall pc_gemK pc_gemL king ilva', echo: 'skeleton skelArcher ghost mummy skelGuard banshee boneCaller sandMage mistFake pc_tombK pc_tombL belmar gatekeeper bonewyrm',
    gear: 'scorpion iceGolem sandworm toad boar crab iceThorn ashGiant salamander basil sluice fb_windy fb_coast fb_desert fb_ash volko chime shara kardan', dough: 'darkPriest boomer cultist rockOrc magma emberSeer mimic grok apostle', knight: 'darkKnight soldier archer pirate orc hagen tormak roen', stone: 'golem lizard warden tombbeast bargan keeper pitGolem pitWorm pitTitan fb_stone fb_isle pc_sandK pippin', wet: 'mire fb_mire pc_wetK pc_wetL twinsnake pc_rotK swarm pc_rotL morga heron', ice: 'glacia pc_iceK pc_iceL', fire: 'ignar pc_lavaK pc_lavaL' };
  Object.keys(q).forEach(function (g) { q[g].split(' ').forEach(function (t) { GRP[t] = g; }); });
})();
function bas(k) { return own(BAS, k) ? basics[k] || (basics[k] = build(BAS[k], false, k)) : null; }
// 이 유닛의 평타 표 (그림의 겉 유닛 v 에 1초 담아 둔다). 위인을 알아보는 차례: 보이는 모습(wiShow) → 저장의 그 사람(unitDress) → 필살기(w_id · w_id_x)
HF.who = function (u) {
  var o, S; if (!u) return null; if (u.wiShow && DS.WI && own(DS.WI, u.wiShow)) return [u.wiShow, !!u.wiShowA];
  if ((u.side === 'ally' || u.arSide) && (u.ch != null || u.mid != null || u.bear) && DS.unitDress) { try { o = DS.unitDress(u); } catch (x) { o = null; } if (o && o.wi) return [o.wi, !!o.wa]; }
  S = u.ult && DS.SKILLS && DS.SKILLS[u.ult]; return S && S.wi && DS.WI && own(DS.WI, S.wi) ? [S.wi, !!S.wa] : null;
};
function gearOf(u) { var id = u.gearW, S = DS.G && DS.G.save, c, g; if (id === undefined && u.ch != null && S && S.chars && (c = S.chars[u.ch])) id = c.w; try { g = id && DS.gear ? DS.gear(id) : null; } catch (x) { g = null; } return g ? g.cat + '.' + g.line : ''; }
HF.of = function (u) {
  var w = HF.who(u), t = u.type, k = u.atkKind || 'melee', g, r; if (k === 'slash') k = 'melee';
  if (w && own(T, w[0])) return table(w[0], w[1]);
  if (u.pro === 'kim' || t === 'king0') return bas('kim'); if (u.fin === 'dawn') return bas('dawn');
  if (w) return basicCls(DS.WI[w[0]].cls, gearOf(u), k);
  if (MERC[t] && !u.cls) return basicCls(MERC[t], '', k); if ((r = bas(t))) return r;
  if (u.cls) return basicCls(u.cls, gearOf(u), k);
  g = GRP[t] || (DS.BOSSES && DS.BOSSES[t] && GRP[DS.BOSSES[t].like]) || (/undead/.test((u.tags || []).join()) ? 'echo' : 'dusk'); if (u.dtype === 'magic' && k === 'melee' && bas(g + ':bolt') && u.rng && u.rng[1] > 1) k = 'bolt';
  return bas(g + ':' + k) || bas(g + ':melee') || bas('dusk:melee');
};

// ───────── 본보기 열둘 (작가들은 이 열둘을 빼고 제 병과를 쓴다: src/hitfx_<병과>.js) ─────────
var S = HF.set;
S('musashi', { c: ['#e6edff', '#4f64a8', '#ffffff'], snd: 'blade', hit: 'slit', hits: [['slash', { a: -22, w: 3 }], ['slash', { a: -22, w: 3, flip: 1 }], [['cross', { len: 28 }], ['ring', { d: 0.06 }]]], body: 'low',
  aw: { c: ['#fff4cc', '#b8862e', '#ffffff'], add: [['cut', { a: 0, len: 32, w: 1.6, d: 0.06 }]] }, crit: [['cross', { a: 65, len: 30 }], 'spark'] });      // 두 칼을 번갈아, 막타는 두 칼을 엇갈려. 각성: 가로로 한 줄이 더 남는다
S('stibu', { c: ['#e05a5a', '#2f5fb8', '#ffffff'], hit: 'spark', hits: [['bash', { g: 'disc', gs: 1 }], ['fist', { c: ['#c8402f', '#6e2a24', '#fff'] }], ['disc', { gs: 1 }]], snd: 'coin', crit: [['ring', { n: 2, sp: 1.3 }], 'pow'], aw: { s: 1.15 } });      // 둥근 방패로 밀고, 막타는 던졌다가 되받는다
S('zenitsu', { c: ['#ffe14a', '#e0861e', '#ffffff'], snd: 'zap', body: 'dash', hit: [['flash', { n: 3 }]], hits: [['dash', { n: 1 }], ['cut', { a: -10, len: 32 }], [['dash', { n: 3 }], ['zap', { d: 0.04, jit: 6 }]]], aw: { c: ['#ffe98a', '#d8481e', '#ffffff'], add: [['zap', { n: 2, d: 0.03 }]] }, crit: ['ring', ['flash', { n: 6 }]] });      // 눈 깜짝할 사이에 지나간 줄 하나
S('toni', { c: ['#a8ecff', '#2f86d8', '#ffffff'], snd: 'laser', body: 'float', hit: 'spark', hits: [['beam', { w: 3 }], ['fist', { c: ['#d8402f', '#c8962e', '#fff'] }], [['beam', { w: 5.5 }], ['ring', { d: 0.07 }]]], aw: { c: ['#fff0b0', '#e08a2e', '#ffffff'], add: [['bullet', { n: 2, d: 0.05, gap: 5 }]] }, crit: [['blast', { r: 9 }]] });      // 손바닥의 빛, 쇠주먹, 센 빛
S('jinbe', { c: ['#7fc4ff', '#1f5aa8', '#f0fbff'], snd: 'water', hit: 'drop', hits: [['fist', { c: ['#6f9fe0', '#2f3f78', '#fff'] }], ['palm', { c: ['#6f9fe0', '#cfeaff', '#fff'] }], [['fist', { c: ['#6f9fe0', '#2f3f78', '#fff'] }], ['water', { w: 5, d: 0.07 }]]], strike: 'Fist', aw: { add: [['ring', { n: 2, c: ['#bfe8ff', '#1f5aa8', '#fff'] }]] }, crit: [['pillar', { h: 24, w: 9 }], ['drop', { n: 8, sp: 1.3 }]] });      // 물을 때리는 주먹: 주먹이 멎은 뒤에 물이 간다
S('guanyu', { c: ['#a4f0b4', '#1f7f56', '#f6ffe8'], snd: 'heavy', body: 'pull', hit: [['leaf', { n: 3, c: ['#a4f0b4', '#1f7f56', '#fff'] }], 'spark'], hits: [['swing', { g: 'halberd', c: ['#cfe8dc', '#2f7f5a', '#fff'] }], ['rise', { r: 13, w: 4.6 }], [['wide', { r: 14 }], ['crack', {}]]], aw: { c: ['#c8ffb0', '#0f8f5e', '#ffffff'], s: 1.12 }, crit: [['smash', { g: 'halberd', gs: 1.1 }]] });      // 무거운 언월도: 크게 돌리고, 올려 치고, 넓게 벤다
S('riza', { c: ['#ffe8a0', '#e08a3a', '#ffffff'], snd: 'gun', body: 'back', hit: [['spark', { n: 4 }]], hits: ['bullet', 'bullet', ['bullet', { n: 2, dur: 0.18 }]], aw: { add: [['ring', { n: 2, sp: 0.8, c: ['#8ab0f0', '#2f4a86', '#fff'] }]] }, crit: [['ring', { sp: 0.9, n: 2 }], ['pow', { sp: 0.8 }]] });      // 소총: 짧은 불꽃과 곧은 줄
S('luffy', { c: ['#f6bd92', '#c8402f', '#ffffff'], snd: 'rubber', strike: 'Fist', body: 'rapid', hit: 'pow', hits: [['whip', { g: 'fist', gs: 0.85, w: 3, amp: 3 }], ['whip', { g: 'fist', gs: 0.85, w: 3, amp: -4, y: -2 }], ['rush', { n: 6 }]], aw: { c: ['#ffffff', '#c87ad8', '#fff0b0'], s: 1.12, add: [['smoke', { c: '#ffffff', n: 5 }]] }, crit: [['fist', { gs: 1.4 }], 'ring'] });      // 늘어나는 팔 끝의 주먹
S('pito', { c: ['#f4f8ff', '#8fa4d0', '#ffffff'], snd: 'whip', strike: 'Fist', body: 'hop', hit: [['spark', { n: 4 }]], hits: ['web', ['kick', { c: ['#d8302f', '#2f4aa0', '#fff'] }], [['thread', { n: 3, fan: 9 }], ['fist', { c: ['#d8302f', '#2f4aa0', '#fff'], d: 0.05 }]]], aw: { add: [['web', { gs: 1.25, d: 0.04 }]] }, crit: [['bind', { w: 0.8 }], 'pow'] });      // 거미줄을 쏘고, 매달려 차고, 당겨서 친다
S('dokja', { c: ['#fbf3dc', '#54548a', '#ffffff'], snd: 'paper', body: 'lean', hit: [['page', { n: 3 }]], hits: [['swing', { g: 'book', gs: 0.8, r: 9 }], ['page', { n: 3 }], [['cut', { a: -30, len: 28, c: ['#dfe6ff', '#54548a', '#fff'] }], ['page', { d: 0.04, n: 2 }]]], aw: { c: ['#fff0b8', '#7a5ad8', '#ffffff'], add: [['star', { n: 4 }]] }, crit: [['cross', { len: 28, c: ['#dfe6ff', '#54548a', '#fff'] }], ['page', { n: 6 }]] });      // 읽던 책과 날리는 책장
S('elssa', { c: ['#bdeeff', '#4a94dc', '#ffffff'], snd: 'ice', body: 'float', hit: [['frost', { n: 4 }], ['snow', { n: 3 }]], hits: [['ice', {}], ['ice', { n: 3 }], [['wave', { g: 'thorn', n: 5 }], ['snow', { n: 5, d: 0.1 }]]], aw: { c: ['#e4faff', '#7a8cf0', '#ffffff'], add: [['spike', { n: 3, d: 0.08 }]] }, crit: [['spike', { n: 5, gs: 1.1 }], ['frost', { n: 7, sp: 1.3 }]] });      // 얼음 조각, 막타는 땅에서 얼음이 솟아 간다
S('doflamingo', { c: ['#ffd6e8', '#d0468c', '#ffffff'], snd: 'whip', body: 'still', hit: ['slit', ['feather', { n: 2, c: ['#ff9ac8', '#c83a80', '#fff'] }]], hits: [['thread', { n: 5 }], ['cut', { a: 55, len: 28, w: 1.4 }], [['bind', { n: 4, w: 0.9 }], ['thread', { n: 3, fan: 16 }]]], aw: { c: ['#ffffff', '#ff5aa0', '#ffe0ee'], add: [['cut', { a: -50, len: 30, w: 1.2, d: 0.06 }]] }, crit: [['cross', { w: 1.5, len: 30 }], 'ring'] });      // 손끝의 실: 당기고, 베고, 묶는다

// ───────── 몸짓: impact.js 가 부른다 (넉넉한 기기의 새 그림에서만). l = 겉 유닛의 lunge, 돌려주는 것은 l.grip 에 ─────────
HF.pose = function (l, out) {
  var t = l.t, b = l.body, q, x = 0, y = 0, pk = 0.32;
  function hump(p) { var k = t < p ? t / p : (1 - t) / (1 - p); return k * k * (3 - 2 * k); }
  switch (b) {
    case 'dash': x = 9 * hump(0.26); break; case 'hop': x = 5 * hump(0.45); y = -20 * t * (1 - t) * (t < 0.5 ? 1.15 : 0.7); break; case 'back': x = -2 * hump(0.2); break;
    case 'still': break; case 'float': x = 0.8 * hump(0.4); y = -3 * hump(0.4); break; case 'spin': x = 3 * hump(0.4) + Math.cos(t * TAU) * 1.4 - 1.4 * (1 - t); y = Math.sin(t * TAU) * 1.6; break;
    case 'low': x = 6 * hump(0.3); y = 1.4 * hump(0.3); break; case 'pull': x = t < 0.22 ? -2.4 * Math.sin(t / 0.22 * PI * 0.5) : -2.4 + 8.4 * hump(0.45); if (t > 0.6) x *= (1 - t) / 0.4; break;
    case 'rapid': q = Math.sin(t * PI); x = 3.5 * q + Math.sin(t * 25) * 1.3 * q; break; default: x = 4 * hump(pk);
  }
  if (l.heavy) x *= 1.18; x -= 4 * Math.sin(t * PI); out.ox = x * l.dx; out.oy = x * l.dy + y; return out;
};

// ───────── 소리 (hf_이름): 싸움에서는 battleaudio.js 가 고른 한 타격에만 얹는다 ─────────
HF.SND = {};
if (DS.Audio && DS.Audio.def) (function () {
  // 크기는 tools/sklvl.js 로 재어 -31 에 맞췄다 (타격 소리 위의 얇은 한 겹)
  function d(n, lv, why, fn) { HF.SND[n] = why; DS.Audio.def('hf_' + n, function (tone, noise, a, now) {
    if (!a || !a.live || !DS.battleVoice) return fn(tone, noise);
    // 싸움 가운데서 나는 소리는 battleaudio.js 가 붙들고 있다가 멈춤 · 가림 · 장면 바뀜 때 끊는다
    fn(function (f0, f1, dur, type, vol, when) { DS.battleVoice(tone(f0, f1, dur, type, vol, when), now + (when || 0) + dur + 0.03); },
      function (dur, vol, freq, q, when, type) { DS.battleVoice(noise(dur, vol, freq, q, when, type), now + (when || 0) + dur + 0.03); });
  }, lv); }
  d('gun', 1.43, '총', function (t, n) { n(0.05, 0.24, 1700, 0.5); n(0.12, 0.12, 420, 0.6, 0.01, 'lowpass'); t(210, 60, 0.07, 'square', 0.06); });
  d('laser', 1.73, '광선총 · 빛줄기', function (t) { t(1700, 420, 0.13, 'sawtooth', 0.04); t(880, 260, 0.13, 'sine', 0.05); });
  d('blade', 3.2, '맑은 칼', function (t, n) { n(0.07, 0.12, 4600, 1.6); t(2100, 1700, 0.13, 'triangle', 0.028, 0.02); });
  d('heavy', 1.18, '무거운 날 · 망치', function (t, n) { n(0.14, 0.2, 300, 0.7, 0.02, 'lowpass'); t(130, 52, 0.17, 'triangle', 0.1, 0.02); });
  d('rubber', 1.97, '고무 · 튕김', function (t) { t(160, 520, 0.08, 'triangle', 0.07); t(520, 190, 0.09, 'sine', 0.06, 0.08); });
  d('whip', 2.88, '채찍', function (t, n) { n(0.08, 0.06, 2400, 0.8); n(0.03, 0.24, 5200, 0.7, 0.08); });
  d('chain', 4.94, '사슬', function (t, n) { [0, 0.035, 0.07].forEach(function (x, i) { n(0.025, 0.12, 3800 + i * 500, 2, x); t(1500 - i * 160, 1400 - i * 160, 0.04, 'square', 0.014, x); }); });
  d('saw', 2.14, '톱', function (t, n) { t(150, 230, 0.2, 'sawtooth', 0.045); n(0.18, 0.08, 3200, 1.2); });
  d('fire', 3.21, '불', function (t, n) { n(0.2, 0.14, 700, 0.5, 0, 'lowpass'); n(0.08, 0.07, 2200, 0.8); });
  d('ice', 3.32, '얼음', function (t, n) { n(0.05, 0.1, 5600, 2); t(1980, 1480, 0.09, 'triangle', 0.035); t(2640, 2200, 0.07, 'sine', 0.02, 0.04); });
  d('zap', 2.33, '번개', function (t, n) { n(0.06, 0.18, 3000, 0.6); t(1500, 260, 0.08, 'sawtooth', 0.04); });
  d('water', 2.23, '물', function (t, n) { n(0.16, 0.12, 1300, 1.1); t(360, 720, 0.09, 'sine', 0.045, 0.03); });
  d('wind', 3.32, '바람', function (t, n) { n(0.16, 0.12, 1900, 1.2); n(0.1, 0.05, 3600, 1.4, 0.05); });
  d('dark', 2.46, '어둠', function (t, n) { t(190, 95, 0.2, 'sawtooth', 0.045); n(0.16, 0.06, 500, 0.6, 0, 'lowpass'); });
  d('holy', 1.65, '맑은 종 · 빛', function (t) { t(1046, 1046, 0.18, 'sine', 0.045); t(1568, 1568, 0.16, 'sine', 0.03, 0.03); });
  d('note', 2.11, '악기', function (t) { t(659, 659, 0.14, 'triangle', 0.055); t(988, 988, 0.12, 'triangle', 0.04, 0.05); });
  d('paper', 4.47, '종이 · 카드', function (t, n) { n(0.05, 0.13, 3600, 1.4); n(0.04, 0.08, 5200, 1.2, 0.04); });
  d('coin', 3.99, '동전 · 작은 쇠', function (t) { t(1976, 1976, 0.05, 'square', 0.025); t(2637, 2637, 0.1, 'triangle', 0.035, 0.04); });
  d('mind', 0.85, '보이지 않는 힘', function (t) { t(300, 620, 0.18, 'sine', 0.06); t(306, 636, 0.18, 'sine', 0.05); });
  d('boom', 1.09, '작은 폭발', function (t, n) { n(0.18, 0.22, 380, 0.5, 0.04, 'lowpass'); t(150, 48, 0.15, 'square', 0.06, 0.04); });
  d('roar', 2.02, '짐승', function (t, n) { t(150, 92, 0.16, 'sawtooth', 0.06); n(0.12, 0.08, 620, 0.7); });
  d('wood', 2, '나무 · 봉', function (t, n) { t(420, 250, 0.06, 'triangle', 0.09); n(0.04, 0.1, 1100, 1.2); });
  d('pop', 2.1, '통 · 가벼운 것', function (t) { t(480, 980, 0.06, 'sine', 0.07); });
})();

// ───────── 화면 ─────────
if (typeof document === 'undefined' || !DS.View) return;
var V = DS.View.prototype, seed = 0;
function pace(v) { return 1 + ((v.spdV || 1) - 1) * 0.35; }      // 배속에서는 조금만 빨라진다 (두 배로 줄이면 눈에 남지 않는다)
function on() { return !HF.off && DS.ART === 'new' && !!P2; }      // 옛 픽셀 그림 설정은 예전 평타 그대로
function push(view, r, A, d0, few) {
  var L = view.hfx, p = view.hfFree.pop() || {}, a = A.a, o = few && r.few || r.o, k = r.K, dir = !r.mark && k.fr === 'dir';
  p.K = k; p.k = r.k; p.o = o; p.mark = r.mark; p.few = !!few; p.t = -(r.d + d0); p.dur = r.dur; p.s = Math.min(LIM.s, r.s * A.big); p.c0 = r.c[0]; p.c1 = r.c[1]; p.c2 = r.c[2]; p.e = A.e; p.a = a; p.L = A.L; p.la = A.la; p.calm = view.calmN;
  p.fly = !!k.fly; p.dir = dir; p.up = A.sx < 0 ? -1 : 1; p.flip = r.flip; p.uy = 1; p.x = p.fly || k.at === 'u' ? A.x0 : A.x1; p.y = p.fly || k.at === 'u' ? A.y0 : A.y1; p.dx = r.x; p.dy = r.y; p.A = A; p.v = p.fly ? 0.94 : 1; p.sd = (seed = (seed + 1) % 97) + 0.5; p.lay = r.mark ? (k.L == null ? 1 : k.L) : k.L;
  L.push(p); if (L.length > HF.stat.peak) HF.stat.peak = L.length;
}
// 평타 한 번 (view.js case 'atk'). ec = 강화 빛. true 를 돌려주면 옛 화살 · 빛알 · 베기를 그리지 않는다
V.hfAtk = function (e, v, u, ec, ux, uy) {
  if (!on()) return false; if (!this.hfx) { this.hfx = []; this.hfFree = []; }
  var t = this.time, D, S, A, i, r, n = 0, L = this.hfx, m = this.strikeMix, me = e.id === this.sel, lite = this.lite, busy = L.length > LIM.busy && !me, crowd = L.length > LIM.few && !me, nm = 0, x0, y0, x1, y1, dx, dy;
  if (!v.hfD || t - v.hfT > 1) { v.hfD = HF.of(u); v.hfT = t; } D = v.hfD; if (!D) return false;
  v.hfN = v.hfL && t - v.hfL < 3 ? (v.hfN + 1) % D.steps.length : 0; v.hfL = t; S = D.steps[v.hfN];
  x0 = ux * 16 + 8; y0 = uy * 16 + 6; x1 = e.tx * 16 + 8; y1 = e.ty * 16 + 6; dx = x1 - x0; dy = y1 - y0; if (!dx && !dy) dx = u.face < 0 ? -16 : 16;
  A = { x0: x0, y0: y0, x1: x1, y1: y1, a: Math.atan2(dy, dx), L: Math.max(8, Math.sqrt(dx * dx + dy * dy)), sx: dx || (u.face < 0 ? -1 : 1), la: Math.atan2(dy, Math.abs(dx)), e: u.enh > 0 && ec !== '#ffffff' ? ec : null, big: u.big ? 1.2 : 1, id: e.id, tid: e.tid, t: t, at: S.at, D: D };
  if (L.length < LIM.all) for (i = 0; i < S.p.length; i++) { r = S.p[i];
    if (n && (busy || (lite && (r.mark ? r.k === 'crack' : n > 1)) || (crowd && r.mark && nm))) continue;
    push(this, r, A, r.mark ? S.at : 0, r.mark && crowd); n++; if (r.mark) nm++; }
  this.hfA = A; v.lunge.body = S.body;
  if (S.fly) this.projs.push({ x0: x0, y0: y0, x1: x1, y1: y1, t: 0, dur: Math.max(0.05, S.at) * (this.spdV || 1) / pace(this), hf: 1 });      // 보이지 않는 짐: impact.js 의 방패가 닿는 때를 읽는다
  if (m) { m.hf = S.snd ? 'hf_' + S.snd : null; if (S.strike) m.kind = S.strike; } else this.sfx(S.snd && HF.SND[S.snd] ? 'hf_' + S.snd : e.kind === 'arrow' ? 'arrow' : e.kind === 'bolt' ? 'magic' : e.kind === 'thrust' ? 'slash' : 'punch');
  return true;
};
// 맞았다: 치명타면 크게 하고 덤을 얹는다. 방향 불꽃(polishbattle.js)은 제 맞는 자리가 대신한다
V.hfHit = function (e, v) {
  var A = this.hfA, L = this.hfx, i, C; if (!A || A.tid !== e.id || (e.by && A.id !== e.by) || A.t !== this.time) return;
  v.cutAt = this.time; if (!e.crit || A.crit) return; A.crit = true;
  for (i = 0; i < L.length; i++) if (L[i].A === A) L[i].s *= 1.2;
  if (this.lite || (L.length > LIM.busy / 2 && e.by !== this.sel)) return; C = A.D.crit; for (i = 0; i < C.length; i++) push(this, C[i], A, A.at);
};
V.hfMiss = function (e) { var A = this.hfA, L = this.hfx, i; if (!A || A.tid !== e.id || A.t !== this.time) return; for (i = L.length - 1; i >= 0; i--) if (L[i].A === A && L[i].mark) { this.hfFree.push(L[i]); L.splice(i, 1); } };
V.hfDraw = function (g, dt, lay) {
  var L = this.hfx, i, n = 0, p, f, s, L0; if (!L || !L.length) return; dt *= pace(this); if (lay) FS = cl(Math.round(g.getTransform().a), 2, 10);
  g.save();
  for (i = 0; i < L.length; i++) { p = L[i];
    if (dt) { p.t += dt; if (p.t >= p.dur) { p.A = null; if (this.hfFree.length < 90) this.hfFree.push(p); continue; } L[n++] = p; }
    if (p.t < 0 || p.lay !== lay) continue; f = p.t / p.dur; s = p.s; g.save(); g.translate(p.x, p.y);
    if (p.dir) { g.rotate(p.a); g.scale(s, s * p.up * p.flip); p.uy = Math.abs(Math.cos(p.a)) * p.flip; } else g.scale(p.up * s, s);
    g.translate(p.dx, p.dy); L0 = p.L; p.L = L0 / s;      // 크기를 바꿔도 거리는 그대로
    try { if (p.mark) markDraw(g, p, f, p.o); else p.K.draw(g, p, f, p.o); } catch (x) { HF.lastErr = p.k + ': ' + x; HF.nerr = (HF.nerr || 0) + 1; if (DS.loopErr) DS.loopErr(x, 'hitfx:' + p.k); p.t = p.dur; }
    p.L = L0; g.restore();
  }
  if (dt) L.length = n; g.restore(); g.globalAlpha = 1;
};
})();
