// 6.0 이야기의 큰 그림 열일곱 장. 줄에 pic:'열쇠' · layer:{층…} 을 달면 이야기 창 뒤에 깔린다 (층 이름은 작가실 PICS.md).
//   DS.SCENE6[열쇠] = function (p, 층) : p 는 아래 손들을 가진 화폭. 화면 크기를 받아 그 자리에서 그리므로 어느 화면에서도 또렷하다.
//   DS.scenePic(열쇠, 층, { w, h, still }) → 붙이면 되는 요소 (같은 그림은 간직해 둔 것을 돌려준다)
//   좌표: 가로 가운데가 0, 꼭 보여야 하는 것은 가로 -360~360 · 세로 0~860 안에. 화면이 길거나 넓으면 p.x0~x1, p.y0~y1 까지 바탕이 이어진다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (typeof document === 'undefined') return;
var S6 = DS.SCENE6 = DS.SCENE6 || {}, PI = Math.PI, PI2 = PI * 2;
var RING = ['#ffd257', '#ff9a5a', '#ff6b7a', '#ff86c8', '#c79bff', '#8fa8ff', '#6fd0ff', '#62e6c8', '#9be37a', '#f4f0e0'];      // 열 고리의 빛깔 (mon6.js RING_C 와 같다)

// ───────── 셈 ─────────
function rnd(n) { var s = (n * 7919 + 13) >>> 0; return function () { s = (s + 0x6D2B79F5) >>> 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
var hexC = {};
function rgb(h) { if (h.length === 4) h = '#' + h[1] + h[1] + h[2] + h[2] + h[3] + h[3]; return hexC[h] || (hexC[h] = [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]); }
function A(h, a) { var c = rgb(h); return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + (a < 0 ? 0 : a > 1 ? 1 : +a.toFixed(3)) + ')'; }
function mix(a, b, t) { a = rgb(a); b = rgb(b); return '#' + [0, 1, 2].map(function (i) { return ('0' + Math.round(a[i] + (b[i] - a[i]) * t).toString(16)).slice(-2); }).join(''); }
function lerp(a, b, t) { return a + (b - a) * t; }
function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
function sm(a, b, v) { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); }
function h1(n) { n = Math.sin(n * 127.1) * 43758.5453; return n - Math.floor(n); }
function n1(x) { var i = Math.floor(x), f = x - i; f = f * f * (3 - 2 * f); return lerp(h1(i), h1(i + 1), f); }
function f1(x, o) { var v = 0, a = 0.5, s = 0; for (var i = 0; i < (o || 4); i++) { v += n1(x + i * 17.3) * a; s += a; x *= 2.07; a *= 0.5; } return v / s; }
function cv(w, h) { var c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; }

// ───────── 붓 (한 번 만들어 두고 늘려 쓴다) ─────────
var TX = {};
function lattice(n, seed) { var r = rnd(seed), a = new Float32Array(n * n); for (var i = 0; i < a.length; i++) a[i] = r(); return a; }
function fbm2(N, base, oct, seed) {      // 이어 붙일 수 있는 얼룩
  var out = new Float32Array(N * N), amp = 0.5, sum = 0;
  for (var o = 0, n = base; o < oct; o++, n *= 2) {
    var L = lattice(n, seed + o), q = n / N;
    for (var y = 0; y < N; y++) { var fy = y * q, iy = fy | 0, ty = fy - iy, y0 = iy % n * n, y1 = (iy + 1) % n * n; ty = ty * ty * (3 - 2 * ty);
      for (var x = 0; x < N; x++) { var fx = x * q, ix = fx | 0, tx = fx - ix, x0 = ix % n, x1 = (ix + 1) % n; tx = tx * tx * (3 - 2 * tx);
        var a = L[y0 + x0], b = L[y0 + x1], c = L[y1 + x0], d = L[y1 + x1]; a += (b - a) * tx; c += (d - c) * tx; out[y * N + x] += (a + (c - a) * ty) * amp; } }
    sum += amp; amp *= 0.5;
  }
  for (var i = 0; i < out.length; i++) out[i] /= sum;
  return out;
}
function alphaTex(N, fn) { var c = cv(N, N), g = c.getContext('2d'), d = g.createImageData(N, N), p = d.data; for (var i = 0, y = 0; y < N; y++) for (var x = 0; x < N; x++, i += 4) { p[i] = p[i + 1] = p[i + 2] = 255; p[i + 3] = clamp(fn(x, y), 0, 1) * 255; } g.putImageData(d, 0, 0); return c; }
function base() {
  if (TX.ok) return; TX.ok = 1;
  var N = 192, F = fbm2(N, 4, 5, 5);
  TX.cloud = alphaTex(N, function (x, y) { return sm(0.42, 0.78, F[y * N + x]); });
  TX.wisp = alphaTex(N, function (x, y) { var a = F[y * N + x], b = F[(y * 3 % N) * N + (x >> 1)]; return sm(0.4, 0.75, a * 0.5 + b * 0.5); });
  function ball(k, a, b, amp) { return alphaTex(96, function (x, y) { var u = (x - 47.5) / 47.5, v = (y - 47.5) / 47.5, r = Math.sqrt(u * u + v * v), n = F[((y * 2 + k * 53) % N) * N + (x * 2 + k * 37) % N]; return sm(a, b, r + (n - 0.5) * amp) * sm(1, 0.7, r); }); }
  TX.puff = [0, 1, 2].map(function (k) { return ball(k, 1.02, 0.36, 1.5); }); TX.haze = [0, 1, 2].map(function (k) { return ball(k, 1, 0, 1.3); });
  var r = rnd(3); TX.grain = (function () { var c = cv(128, 128), g = c.getContext('2d'), d = g.createImageData(128, 128), p = d.data; for (var i = 0; i < p.length; i += 4) { var v = r() < 0.5 ? 0 : 255; p[i] = p[i + 1] = p[i + 2] = v; p[i + 3] = r() * 9; } g.putImageData(d, 0, 0); return c; })();
}
var tintC = {};
function tint(name, k, col) {      // 붓에 빛깔을 먹인다
  var key = name + (k || 0) + col; if (tintC[key]) return tintC[key];
  var src = TX[name] instanceof Array ? TX[name][k || 0] : TX[name], c = cv(src.width, src.height), g = c.getContext('2d');
  g.drawImage(src, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, c.width, c.height); return tintC[key] = c;
}
var glowC = {};
function glowTex(col) { if (glowC[col]) return glowC[col]; var c = cv(128, 128), g = c.getContext('2d'), q = g.createRadialGradient(64, 64, 0, 64, 64, 64); [[0, 1], [0.12, 0.72], [0.28, 0.4], [0.5, 0.15], [0.75, 0.035], [1, 0]].forEach(function (s) { q.addColorStop(s[0], A(col, s[1])); }); g.fillStyle = q; g.fillRect(0, 0, 128, 128); return glowC[col] = c; }

// ───────── 화폭 ─────────
function Paper(w, h, dpr, land) {
  base(); this.ref = land ? [-73, 1081] : [-175, 1383];      // 하늘빛의 층은 화면 크기와 상관없이 지평선에 맞는다
  this.cw = w; this.ch = h; this.k = Math.min(w / 720, h / 860); this.s = this.k * dpr;
  this.W = w / this.k; this.H = h / this.k; this.x0 = -this.W / 2; this.x1 = this.W / 2; var ex = this.H - 860; this.y0 = -ex * 0.25; this.y1 = 860 + ex * 0.75;
  this.el = document.createElement('div'); this.el.className = 's6'; this.next();
}
var P = Paper.prototype;
P.next = function () { var c = cv(this.W * this.s, this.H * this.s), g = c.getContext('2d'); c.className = 's6-c'; this.el.appendChild(c); g.setTransform(this.s, 0, 0, this.s, -this.x0 * this.s, -this.y0 * this.s); this.g = g; return g; };
P.fill = function (st, y0, y1) { var g = this.g, a = y0 == null ? this.y0 : y0, b = y1 == null ? this.y1 : y1; if (st instanceof Array) { var R = this.ref, q = y0 == null ? g.createLinearGradient(0, R[0], 0, R[1]) : g.createLinearGradient(0, a, 0, b); st.forEach(function (s, i) { if (s instanceof Array) q.addColorStop(s[0], s[1]); else q.addColorStop(i / (st.length - 1), s); }); st = q; } g.fillStyle = st; g.fillRect(this.x0 - 2, a, this.W + 4, b - a + 1); };
P.glow = function (x, y, r, col, a, ry) { glow(this.g, x, y, r, col, a, ry); };
function glow(g, x, y, r, col, a, ry, op) { var o = g.globalCompositeOperation, al = g.globalAlpha; g.globalCompositeOperation = op || 'lighter'; g.globalAlpha = al * (a == null ? 1 : a); g.drawImage(glowTex(col), x - r, y - (ry || r), r * 2, (ry || r) * 2); g.globalAlpha = al; g.globalCompositeOperation = o; }
// 흐린 층: 낮은 해상도에서 그려 늘린다 (구름 · 안개 · 번지는 빛은 여기서)
P.soft = function (fn, q, op, a) { var c = cv(this.W * this.s * (q || 0.4), this.H * this.s * (q || 0.4)), s = this.s * (q || 0.4), g = c.getContext('2d'); g.setTransform(s, 0, 0, s, -this.x0 * s, -this.y0 * s); fn(g); var t = this.g; t.save(); t.globalCompositeOperation = op || 'source-over'; if (a != null) t.globalAlpha = a; t.imageSmoothingQuality = 'high'; t.drawImage(c, this.x0, this.y0, this.W, this.H); t.restore(); };
// 따로 그려 빛을 입힌 뒤 얹는다. o.rim: [dx, dy, 빛깔, 세기] 여럿 · o.lit(g): 그린 자리 안에만 얹는 빛 · o.box [x, y, w, h]
P.cut = function (fn, o) {
  o = o || {}; var b = o.box || [this.x0, this.y0, this.W, this.H], s = this.s * (o.q || (o.box ? 1 : 0.62)), c = cv(b[2] * s, b[3] * s), g = c.getContext('2d'); g.setTransform(s, 0, 0, s, -b[0] * s, -b[1] * s); fn(g);
  if (o.lit) { g.globalCompositeOperation = 'source-atop'; o.lit(g); }
  (o.rim || []).forEach(function (r) { var d = cv(c.width, c.height), e = d.getContext('2d'); e.drawImage(c, 0, 0); e.globalCompositeOperation = 'destination-out'; e.drawImage(c, r[0] * s, r[1] * s); e.globalCompositeOperation = 'source-in'; e.fillStyle = r[2]; e.fillRect(0, 0, d.width, d.height); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-atop'; g.globalAlpha = r[3] == null ? 1 : r[3]; g.drawImage(d, 0, 0); g.restore(); });
  var t = this.g; t.save(); if (o.a != null) t.globalAlpha = o.a; if (o.op) t.globalCompositeOperation = o.op; t.drawImage(c, b[0], b[1], b[2], b[3]); t.restore(); return c;
};
// 살아 움직이는 조각: 제 canvas 를 따로 얹는다. cls 는 style.css 의 s6-… (움직임 줄이기에서는 멈춘 그림이 된다)
P.live = function (cls, x, y, w, h, fn, css, q) {
  var s = this.s * (q || 1), c = cv(w * s, h * s), g = c.getContext('2d'); c.className = 's6-l ' + cls;
  c.style.cssText = 'left:' + ((x - this.x0) / this.W * 100) + '%;top:' + ((y - this.y0) / this.H * 100) + '%;width:' + (w / this.W * 100) + '%;height:' + (h / this.H * 100) + '%;' + (css || '');
  g.setTransform(s, 0, 0, s, -x * s, -y * s); fn(g); this.el.appendChild(c); return c;
};
P.stars = function (n, seed, y1, big, cols) {
  var g = this.g, r = rnd(seed); cols = cols || ['#ffffff', '#cfe0ff', '#ffe9c4'];
  for (var i = 0; i < n; i++) { var x = lerp(this.x0, this.x1, r()), y = lerp(this.y0, y1, Math.pow(r(), 1.15)), q = Math.pow(r(), 5); g.globalAlpha = 0.25 + r() * 0.65; g.fillStyle = cols[i % cols.length]; g.beginPath(); g.arc(x, y, 0.55 + q * (big || 2.2), 0, PI2); g.fill(); }
  g.globalAlpha = 1;
};
P.twinkle = function (n, seed, y1, col) { var me = this; [0, 1].forEach(function (k) { me.live('s6-tw' + k, me.x0, me.y0, me.W, y1 - me.y0, function (g) { var r = rnd(seed + k); for (var i = 0; i < n; i++) spark(g, lerp(me.x0, me.x1, r()), lerp(me.y0, y1, Math.pow(r(), 1.3)), 3 + r() * 8, col || '#ffffff', 0.9); }, '', 0.7); }); };
P.mist = function (y, h, col, a, sec, back) { this.live('s6-mist' + (back ? ' s6-back' : ''), this.x0 - 160, y, this.W + 320, h, function (g) { var t = tint('cloud', 0, col); g.globalAlpha = a; for (var i = -2; i < 4; i++) g.drawImage(t, i * 420, y - h * 0.1, 424, h * 1.2); g.globalAlpha = 1; g.globalCompositeOperation = 'destination-in'; var q = g.createLinearGradient(0, y, 0, y + h); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(0.5, '#000'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(-2000, y, 4000, h); }, 'animation-duration:' + (sec || 40) + 's', 0.3); };
// 마무리: 네 귀를 누르고 고운 알갱이를 뿌린다 (띠가 지지 않게)
P.end = function (v, col) {
  var g = this.g, q = g.createRadialGradient(0, 400, 250, 0, 400, 860); q.addColorStop(0, A(col || '#05040f', 0)); q.addColorStop(1, A(col || '#05040f', v == null ? 0.6 : v)); g.fillStyle = q; g.fillRect(this.x0, this.y0, this.W, this.H);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = g.createPattern(TX.grain, 'repeat'); g.fillRect(0, 0, g.canvas.width, g.canvas.height); g.restore();
};

// ───────── 함께 쓰는 손 ─────────
function poly(g, a) { g.beginPath(); g.moveTo(a[0], a[1]); for (var i = 2; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.closePath(); }
function pfill(g, a, c) { poly(g, a); g.fillStyle = c; g.fill(); }
function line(g, a, c, w) { g.beginPath(); g.moveTo(a[0], a[1]); for (var i = 2; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.stroke(); }
function el(g, x, y, rx, ry, c, rot) { g.beginPath(); g.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot || 0, 0, PI2); if (c) { g.fillStyle = c; g.fill(); } }
function rr(g, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
function sm_(g, a, open) {      // 점들을 지나는 부드러운 선
  var n = a.length / 2, X = function (i) { return a[((i % n + n) % n) * 2]; }, Y = function (i) { return a[((i % n + n) % n) * 2 + 1]; };
  if (open) { X = function (i) { return a[clamp(i, 0, n - 1) * 2]; }; Y = function (i) { return a[clamp(i, 0, n - 1) * 2 + 1]; }; }
  g.beginPath(); g.moveTo(X(0), Y(0));
  for (var i = 0; i < (open ? n - 1 : n); i++) g.bezierCurveTo(X(i) + (X(i + 1) - X(i - 1)) / 6, Y(i) + (Y(i + 1) - Y(i - 1)) / 6, X(i + 1) - (X(i + 2) - X(i)) / 6, Y(i + 1) - (Y(i + 2) - Y(i)) / 6, X(i + 1), Y(i + 1));
  if (!open) g.closePath();
}
function blob(g, a, c) { sm_(g, a); if (c) { g.fillStyle = c; g.fill(); } }
function curve(g, a, c, w) { sm_(g, a, 1); g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.stroke(); }
function lin(g, x0, y0, x1, y1, st) { var q = g.createLinearGradient(x0, y0, x1, y1); st.forEach(function (s, i) { if (s instanceof Array) q.addColorStop(s[0], s[1]); else q.addColorStop(i / (st.length - 1), s); }); return q; }
function rad(g, x, y, r, st) { var q = g.createRadialGradient(x, y, 0, x, y, r); st.forEach(function (s, i) { if (s instanceof Array) q.addColorStop(s[0], s[1]); else q.addColorStop(i / (st.length - 1), s); }); return q; }
// 덩어리 하나: 바탕 · 아래쪽 그늘 · 위쪽 빛 · 먹선 (게임 속 사람 그림과 같은 결)
function part(g, fn, col, o) {
  o = o || {}; var sd = o.sd == null ? 4 : o.sd, hl = o.hl == null ? 1.6 : o.hl, lx = o.lx == null ? -0.7 : o.lx, ly = o.ly == null ? -0.8 : o.ly, dark = o.dark || (typeof col === 'string' ? mix(col, '#140d28', 0.42) : A('#140d28', 0.4)), light = o.light || (typeof col === 'string' ? mix(col, '#fff6e0', 0.45) : A('#ffffff', 0.4));
  function outside(dx, dy, c) { g.save(); fn(g); g.clip(); g.beginPath(); g.rect(-3000, -3000, 6000, 6000); g.translate(dx, dy); var b = g.beginPath; g.beginPath = function () {}; fn(g); g.beginPath = b; g.fillStyle = c; g.fill('evenodd'); g.restore(); }
  fn(g); g.fillStyle = col; g.fill();
  if (sd) outside(lx * sd, ly * sd, dark); if (hl) outside(-lx * hl, -ly * hl, light);
  if (o.ln !== 0) { fn(g); g.strokeStyle = o.ink || '#120c1c'; g.lineWidth = o.ln || 2; g.lineJoin = 'round'; g.stroke(); }
}
function spark(g, x, y, r, col, a) {      // 네 갈래 별빛
  glow(g, x, y, r * 1.3, col, a * 0.7); g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= a; g.translate(x, y); g.fillStyle = col;
  [[r, r * 0.055], [r * 0.055, r]].forEach(function (q) { g.beginPath(); g.moveTo(-q[0], 0); g.quadraticCurveTo(0, 0, 0, -q[1]); g.quadraticCurveTo(0, 0, q[0], 0); g.quadraticCurveTo(0, 0, 0, q[1]); g.quadraticCurveTo(0, 0, -q[0], 0); g.fill(); });
  [[1, 0.1], [0.1, 1]].forEach(function (q) { g.beginPath(); g.ellipse(0, 0, r * q[0] * 0.9, r * q[1] * 0.35, 0, 0, PI2); g.globalAlpha = a * 0.5; g.fill(); }); g.restore();
}
// 뭉게구름: 그늘 → 가운데 → 빛 받은 머리. c [그늘, 가운데, 빛] · L 빛이 오는 쪽
function bank(g, seed, x0, x1, y, size, n, c, L, flat) {
  var r = rnd(seed), a = [], i; L = L || [0, -1];
  for (i = 0; i < n; i++) { var u = r(), q = Math.pow(r(), 0.8), s = size * (0.45 + r() * 0.75) * (1.15 - q * 0.45); a.push([lerp(x0, x1, u), y - q * size * (flat || 1.1) * (0.4 + 0.9 * f1(u * 5 + seed, 3)), s, i % 3, r() * PI2]); }
  a.sort(function (p, q) { return p[1] - q[1]; });
  [[0, 1, 0, 0.92], [1, 0.8, 0.2, 0.8], [2, 0.52, 0.42, 0.75]].forEach(function (k) { if (!c[k[0]]) return; g.globalAlpha = k[3]; a.forEach(function (p) { var s = p[2] * k[1]; g.save(); g.translate(p[0] + L[0] * p[2] * k[2], p[1] + L[1] * p[2] * k[2]); g.rotate(p[4]); g.drawImage(tint('puff', p[3], c[k[0]]), -s, -s, s * 2, s * 2); g.restore(); }); });
  g.globalAlpha = 1;
}
// 능선. o.tree 나무 끝 · o.rim 빛 받은 선
function ridgeAt(seed, y, amp, rough, x) { return y - amp * (f1(x * rough + seed * 9.7, 5) - 0.35) * 1.5; }
function ridge(g, p, seed, y, amp, rough, c0, c1, o) {
  o = o || {}; var a = [], x, st = o.tree ? 3.4 : 9, x0 = o.x0 == null ? p.x0 - 10 : o.x0, x1 = o.x1 == null ? p.x1 + 10 : o.x1, bot = o.bot || p.y1;
  for (x = x0; x <= x1 + st; x += st) a.push(x, ridgeAt(seed, y, amp, rough, x) - (o.tree ? h1(x * 3.3 + seed) * o.tree : 0));
  g.beginPath(); g.moveTo(x0, bot); for (x = 0; x < a.length; x += 2) g.lineTo(a[x], a[x + 1]); g.lineTo(x1, bot); g.closePath();
  g.fillStyle = lin(g, 0, y - amp * 0.7, 0, o.fog || y + amp * 0.9, [c0, c1]); g.fill();
  if (o.rim) { g.beginPath(); for (x = 0; x < a.length; x += 2) g.lineTo(a[x], a[x + 1] + 0.6); g.strokeStyle = o.rim; g.lineWidth = o.rw || 1.4; g.stroke(); }
}
// 도시. win 창 불빛 (없으면 꺼진 도시)
function city(g, seed, x0, x1, y, h0, h1_, col, win, o) {
  o = o || {}; var r = rnd(seed), x = x0, lit = [], w; g.fillStyle = col; g.beginPath();
  while (x < x1) { w = lerp(o.w0 || 13, o.w1 || 34, r()); var h = lerp(h0, h1_, Math.pow(r(), 1.7)) * (o.env ? o.env((x - x0) / (x1 - x0)) : 1), t = r();
    g.rect(x, y - h, w, h + (o.deep || 60)); if (t < 0.25) g.rect(x + w * 0.2, y - h - 5, w * 0.35, 6); else if (t < 0.36) g.rect(x + w * 0.5, y - h - 16, 1.3, 17); else if (t < 0.5) { g.moveTo(x, y - h); g.lineTo(x + w / 2, y - h - 8); g.lineTo(x + w, y - h); }
    if (win) for (var yy = y - h + 5; yy < y - 2; yy += o.wy || 5.4) for (var xx = x + 2.6; xx < x + w - 3; xx += o.wx || 4.4) if (r() < (o.den || 0.34)) lit.push(xx, yy);
    x += w + (r() < 0.2 ? r() * 14 : -0.4); }
  g.fill();
  if (win) [0, 1].forEach(function (k) { g.fillStyle = k ? o.win2 || win : win; g.globalAlpha = k ? 0.95 : 0.6; g.beginPath(); for (var i = 0; i < lit.length; i += 2) if ((i / 2 * 7 % 5 < 2) === !!k) g.rect(lit[i], lit[i + 1], 2, 2.6); g.fill(); }); g.globalAlpha = 1;
}
// 한빛탑. (x, y) 는 발밑, h 는 키. o: c [어둠, 몸, 빛] · win 창 불 · flip 거꾸로 · side 빛이 오는 쪽(1 오른쪽)
function hanbit(g, x, y, h, o) {
  o = o || {}; var c = o.c || ['#1d1a3a', '#6d6a94', '#fff0d0'], k = h / 1000, sd = o.side || 1; g.save(); g.translate(x, y); g.scale(k * sd, (o.flip ? -k : k));
  function metal(w, a) { return lin(g, -w, 0, w, 0, [[0, c[0]], [0.42, mix(c[0], c[1], 0.75)], [0.72, c[1]], [0.86, c[2]], [1, c[1]]]); }
  // 뒷다리와 가운데 승강로
  pfill(g, [-22, 0, -18, -470, 18, -470, 22, 0], mix(c[0], c[1], 0.35));
  if (o.win) { g.fillStyle = A(o.win, 0.75); for (var i = 0; i < 15; i++) g.fillRect(-5, -40 - i * 28, 10, 13); }
  // 앞다리 셋: 위에서 모여 아래로 벌어지는 휜 다리
  [[-1, 0.55], [1, 1]].forEach(function (q) { var s = q[0]; g.beginPath(); g.moveTo(s * 44, -470); g.bezierCurveTo(s * 56, -300, s * 92, -130, s * 178, 0); g.lineTo(s * 128, 0); g.bezierCurveTo(s * 72, -130, s * 34, -260, s * 14, -470); g.closePath(); g.fillStyle = lin(g, s * 20, 0, s * 170, 0, q[0] > 0 ? [c[1], c[2], mix(c[1], c[2], 0.3)] : [mix(c[0], c[1], 0.7), c[0], mix(c[0], c[1], 0.4)]); g.fill(); });
  g.beginPath(); g.moveTo(-30, -470); g.bezierCurveTo(-26, -260, -40, -110, -62, 0); g.lineTo(-22, 0); g.bezierCurveTo(-8, -120, 4, -260, 14, -470); g.closePath(); g.fillStyle = lin(g, -60, 0, 14, 0, [c[0], mix(c[0], c[1], 0.9), c[1]]); g.fill();
  // 전망대: 두 겹 접시 (o.nodish: 서막에서 아직 고리가 맺히기 전의 탑)
  if (!o.nodish) {
  g.beginPath(); g.moveTo(-46, -452); g.lineTo(-104, -492); g.lineTo(104, -492); g.lineTo(46, -452); g.closePath(); g.fillStyle = metal(104); g.fill();
  g.fillStyle = o.win ? mix(c[0], '#000000', 0.3) : c[0]; g.fillRect(-118, -520, 236, 30);
  if (o.win) { g.fillStyle = o.win; for (i = 0; i < 19; i++) if (h1(i + 4) > 0.12) g.fillRect(-113 + i * 12, -515, 8.4, 19); }
  g.beginPath(); g.moveTo(-132, -520); g.quadraticCurveTo(-138, -536, -118, -541); g.lineTo(-58, -568); g.lineTo(58, -568); g.lineTo(118, -541); g.quadraticCurveTo(138, -536, 132, -520); g.closePath(); g.fillStyle = metal(132); g.fill();
  }
  if (o.nodish) { g.beginPath(); g.moveTo(-45, -464); g.quadraticCurveTo(-40, -515, -50, -572); g.lineTo(50, -572); g.quadraticCurveTo(40, -515, 45, -464); g.closePath(); g.fillStyle = metal(47); g.fill(); }      // 접시가 없어도 몸은 이어져 있다
  // 원뿔 몸 · 마디 · 바늘
  g.beginPath(); g.moveTo(-50, -566); g.lineTo(-17, -846); g.lineTo(17, -846); g.lineTo(50, -566); g.closePath(); g.fillStyle = metal(48); g.fill();
  if (!o.plain) for (i = 0; i < 11; i++) { var yy = -592 - i * 23, w = lerp(47, 20, i / 10.6); g.fillStyle = A(c[0], 0.75); g.fillRect(-w, yy, w * 2, 7); if (o.win) { g.fillStyle = A(o.win, 0.85); g.fillRect(-w * 0.1, yy + 1.4, w * 0.95, 4); } }
  pfill(g, [-20, -842, -8, -868, 8, -868, 20, -842], c[1]); pfill(g, [-6, -866, -1.6, -1000, 1.6, -1000, 6, -866], c[2]);
  if (o.beacon) { el(g, 0, -1000, 9, 9, o.beacon); }
  g.restore();
}
// 엑스포다리: 빨강과 파랑 두 활이 서로 넘는다. (x, y) 다리 한가운데의 바닥, w 길이
function expo(g, x, y, w, o) {
  o = o || {}; var R = o.red || '#d8465a', B = o.blue || '#3f74d8', dk = o.dark || '#141230', k = w / 600, lit = o.lit || '#ffd9a0'; g.save(); g.translate(x, y); g.scale(k, k);
  function arch(x0, x1, h, c, lw) { function at(t) { return [lerp(x0, x1, t), -4 * h * t * (1 - t)]; } var i, q; g.strokeStyle = A(mix(c, '#ffffff', 0.4), 0.55); g.lineWidth = 1.2; g.beginPath(); for (i = 1; i < 22; i++) { q = at(i / 22); g.moveTo(q[0], q[1]); g.lineTo(q[0], 0); } g.stroke();
    [[c, lw], [mix(c, '#ffffff', 0.45), lw * 0.3]].forEach(function (z, n) { g.beginPath(); for (i = 0; i <= 30; i++) { q = at(i / 30); g.lineTo(q[0], q[1] - (n ? lw * 0.25 : 0)); } g.strokeStyle = z[0]; g.lineWidth = z[1]; g.lineCap = 'round'; g.stroke(); }); }
  arch(-250, 90, 118, B, 9); arch(-90, 250, 118, R, 9);
  g.fillStyle = dk; g.fillRect(-300, -3, 600, 11); [-250, -90, 90, 250].forEach(function (q) { g.fillRect(q - 8, 4, 16, o.leg || 46); g.fillRect(q - 15, 4, 30, 8); });
  g.fillStyle = lit; for (var i = 0; i < 40; i++) g.fillRect(-296 + i * 15, -6, 3, 3); g.restore();
}
// 작은 사람 (멀리 선 이들). (x, y) 발밑 · h 키 · o: c 옷 · hair · cape · flag 빛깔 · arms 팔 벌린 각(0 내림 ~ 1 벌림 ~ 2 만세) · gear 든 것 · hat · dir
function folk(g, x, y, h, o) {
  o = o || {}; var k = h / 100, c = o.c || '#1a1730', d = o.dir || 1, ar = o.arms || 0, st = o.step || 0; g.save(); g.translate(x, y); g.scale(k * d, k); g.lineCap = g.lineJoin = 'round';
  if (o.flag) { line(g, [22, 4, 26, -150], o.pole || c, 3.4); g.beginPath(); g.moveTo(26, -148); g.bezierCurveTo(46, -160, 60, -134, 88, -146); g.bezierCurveTo(82, -128, 84, -116, 88, -100); g.bezierCurveTo(62, -92, 48, -116, 25, -102); g.closePath(); g.fillStyle = o.flag; g.fill(); }
  if (o.cape) { g.beginPath(); g.moveTo(-13, -62); g.bezierCurveTo(-24, -40, -30 - (o.wind || 0) * 14, -18, -26 - (o.wind || 0) * 26, -3); g.lineTo(-12, -8); g.lineTo(0, -2); g.lineTo(12, -8); g.lineTo(22, -3); g.bezierCurveTo(22, -24, 18, -44, 13, -62); g.closePath(); g.fillStyle = o.cape; g.fill(); }
  line(g, [-6, -34, -8 - st * 9, -3], c, 9); line(g, [6, -34, 8 + st * 9, -3], c, 9);      // 다리
  g.beginPath(); g.moveTo(-14, -62); g.quadraticCurveTo(0, -70, 14, -62); g.lineTo(15, -28); g.quadraticCurveTo(0, -22, -15, -28); g.closePath(); g.fillStyle = o.coat || c; g.fill();
  [-1, 1].forEach(function (s) { var a = ar * PI / 2, ex = s * (13 + Math.sin(a) * 26), ey = -58 + Math.cos(a) * 26; if (o.one && s < 0) { ex = s * 16; ey = -34; } line(g, [s * 12, -58, ex, ey], o.coat || c, 7.5); });
  el(g, 0, -80, 16, 17, o.hair || c);      // 머리
  if (o.hat === 'gat') { el(g, 0, -90, 27, 6, c); g.fillRect(-9, -106, 18, 16); } else if (o.hat === 'sat') pfill(g, [-28, -84, 0, -108, 28, -84], o.hatc || c); else if (o.hat === 'crown') pfill(g, [-13, -92, -15, -107, -6, -99, 0, -110, 6, -99, 15, -107, 13, -92], o.hatc || '#f0c860'); else if (o.hat === 'helm') { el(g, 0, -84, 18, 15, o.hatc || c); line(g, [0, -98, 0, -108], o.hatc || c, 4); } else if (o.hat === 'horn') { pfill(g, [-12, -92, -24, -112, -4, -96], o.hatc || c); pfill(g, [12, -92, 24, -112, 4, -96], o.hatc || c); }
  if (o.gear === 'spear') { line(g, [-20, 2, -20, -122], o.pole || c, 3); pfill(g, [-25, -120, -20, -140, -15, -120], o.pole || c); } else if (o.gear === 'bow') { g.beginPath(); g.arc(-10, -50, 34, PI * 0.62, PI * 1.38); g.strokeStyle = o.pole || c; g.lineWidth = 3; g.stroke(); } else if (o.gear === 'staff') { line(g, [-22, 2, -22, -104], o.pole || c, 3.4); el(g, -22, -110, 7, 7, o.gem || '#fff2c0'); } else if (o.gear === 'sword') { line(g, [-20, -36, -32, 2], o.pole || c, 4.4); }
  g.restore();
}
DS.scene6kit = { RING: RING, rnd: rnd, A: A, mix: mix, glow: glow, tint: tint, bank: bank, ridge: ridge, city: city, hanbit: hanbit, hoop: hoop, expo: expo, folk: folk, part: part, spark: spark, Paper: Paper };

// ═════════ 1. starsTwenty — 위의 열, 아래의 열. 가운데 한 점에서 서로 이어진 모래시계 ═════════
//   층: up 켜진 위쪽 별(수 또는 [번호…], 0) · down 켜진 아래쪽 별(10) · off 방금 꺼진 아래쪽 별(수 또는 번호들)
function starAt(row, i) { var x = (i - 4.5) * 67, q = x / 300, z = (i % 2 ? 1 : -1) * 13; return row ? [x, 452 + 150 * q * q + z] : [x, 262 - 150 * q * q + z]; }
var starC = {};
function starPic(col, lit, s) {      // 별 하나: 빛나는 세계와 그것을 두른 고리
  var key = col + lit + s.toFixed(2); if (starC[key]) return starC[key];
  var c = cv(150 * s, 150 * s), g = c.getContext('2d'); g.setTransform(s, 0, 0, s, 75 * s, 75 * s);
  if (lit) {
    glow(g, 0, 0, 74, col, 0.55); glow(g, 0, 0, 36, col, 0.9); spark(g, 0, 0, 62, mix(col, '#ffffff', 0.45), 0.95); g.save(); g.rotate(PI / 4); spark(g, 0, 0, 27, col, 0.7); g.restore();
    el(g, 0, 0, 9.5, 9.5, mix(col, '#ffffff', 0.35)); g.fillStyle = rad(g, -3, -3, 13, [[0, '#ffffff'], [0.45, mix(col, '#ffffff', 0.7)], [1, col]]); el(g, 0, 0, 9); g.fill();
    g.save(); g.rotate(-0.42); g.globalCompositeOperation = 'lighter'; el(g, 0, 0, 21, 7.4); g.strokeStyle = A(mix(col, '#ffffff', 0.5), 0.95); g.lineWidth = 1.7; g.stroke(); el(g, 0, 0, 24.5, 8.8); g.strokeStyle = A(col, 0.5); g.lineWidth = 1; g.stroke(); g.restore();
  } else {
    var q = rad(g, 0, 0, 30, [[0, 'rgba(3,3,10,1)'], [0.42, 'rgba(3,3,10,.95)'], [1, 'rgba(3,3,10,0)']]); g.fillStyle = q; el(g, 0, 0, 30); g.fill();      // 꺼진 별: 은하를 가리는 까만 자리
    el(g, 0, 0, 9, 9, '#090914'); el(g, 0, 0, 9, 9); g.strokeStyle = 'rgba(150,146,190,.6)'; g.lineWidth = 1; g.stroke(); g.beginPath(); g.arc(0, 0, 9, 3.4, 5); g.strokeStyle = 'rgba(214,208,240,.85)'; g.lineWidth = 1.4; g.stroke();
    g.save(); g.rotate(-0.42); [[0.35, 2.6], [3.1, 5.6]].forEach(function (a) { g.beginPath(); g.ellipse(0, 0, 21, 7.4, 0, a[0], a[1]); g.strokeStyle = 'rgba(134,130,168,.55)'; g.lineWidth = 1.2; g.stroke(); }); g.restore();
  }
  return starC[key] = c;
}
function list10(v, d) { if (v == null || v === true) v = v === true ? 10 : d; if (v instanceof Array) return v.map(function (i) { return +i; }); var a = []; for (var i = 0; i < v; i++) a.push(i); return a; }
var OFFQ = [8, 1, 5, 3, 6, 0, 9, 2, 7, 4], UPQ = [4, 5, 3, 6, 2, 7, 1, 8, 0, 9];      // 꺼지는 차례(아홉째 모래 대전이 먼저) · 켜지는 차례
function starSets(L) {      // 층 → [켜진 위, 켜진 아래, 방금 꺼진 아래]
  var up = L.up instanceof Array ? list10(L.up, 0) : UPQ.slice(0, list10(L.up, 0).length), off = L.off == null ? [] : L.off instanceof Array ? L.off : OFFQ.slice(0, L.off === true ? 1 : +L.off);
  return [up, list10(L.down, 10).filter(function (i) { return off.indexOf(i) < 0; }), off];
}
S6.starsTwenty = function (p, L) {
  var g = p.g, me = p;
  p.fill([[0, '#04051a'], [0.3, '#0b1038'], [0.5, '#1b1d56'], [0.62, '#3a2f6e'], [0.72, '#7a4a78'], [1, '#0a0a1e']]);
  p.soft(function (g) {      // 비스듬히 흐르는 은하
    g.save(); g.translate(0, 356); g.rotate(-0.5); 
    var r = rnd(77), i, q;
    for (i = 0; i < 210; i++) { var u = r() * 2 - 1, v = (r() + r() + r()) / 1.5 - 1, w = Math.abs(v), s = lerp(190, 60, r()) * (1 - w * 0.35); g.save(); g.translate(u * 760, v * (110 + 40 * Math.abs(u))); g.rotate(r() * 6); g.globalAlpha = (0.12 + 0.2 * r()) * (1 - w * 0.5); g.drawImage(tint('haze', i % 3, w < 0.18 ? ['#ffc7b0', '#ff8ec4', '#ffe0c0'][i % 3] : w < 0.5 ? ['#a05ae0', '#6a50e8', '#d066b8'][i % 3] : ['#2a40b8', '#2f6ad8', '#5038c0'][i % 3]), -s, -s * 0.7, s * 2, s * 1.4); g.restore(); }
    for (i = 0; i < 900; i++) { u = r() * 2 - 1; v = (r() + r() + r() + r()) / 2 - 1; g.globalAlpha = 0.25 + r() * 0.6; g.fillStyle = i % 4 ? '#ffffff' : '#ffd8f0'; q = 0.7 + r() * 1.3; g.fillRect(u * 760, v * 120, q, q); }
    g.globalCompositeOperation = 'destination-out'; for (i = 0; i < 60; i++) { u = r() * 2 - 1; s = 26 + r() * 60; g.save(); g.translate(u * 700, 16 + (r() - 0.5) * 34 + Math.sin(u * 7) * 16); g.rotate(r() - 0.5); g.globalAlpha = 0.3; g.drawImage(tint('haze', i % 3, '#000000'), -s, -s * 0.36, s * 2, s * 0.72); g.restore(); }
    g.restore(); g.globalAlpha = 1; glow(g, 0, 356, 330, '#8f7dff', 0.42); glow(g, 0, 356, 130, '#ffd9f2', 0.5);
  }, 0.5, 'screen');
  p.stars(420, 7, 640, 2.4);
  // 땅: 계족산 능선 아래의 대전. 아주 작은 두 사람이 올려다본다
  p.glow(0, 722, 460, '#ff9a6a', 0.62, 120);
  ridge(g, p, 3, 694, 58, 0.006, '#3b2c62', '#8a5578', { rim: A('#ffc8a0', 0.35), fog: 740 });
  p.glow(-150, 742, 300, '#ffb070', 0.5, 50);
  if (!L.old) city(g, 12, p.x0, p.x1, 742, 8, 40, '#1c1840', '#ffd890', { den: 0.42, w0: 9, w1: 20, env: function (u) { return 0.6 + 0.8 * f1(u * 9, 2); } });
  if (!L.old) { hanbit(g, -196, 748, 128, { c: ['#14122e', '#57507c', '#ffd2a8'], win: '#ffe6a8', beacon: '#ff6a5a' }); p.glow(-196, 678, 40, '#ffcf90', 0.7); }
  water(p, 750, ['#8a5a86', '#3a2f70', '#141440', '#060716'], ['#ffd8b0', '#c89aff', '#1a1848', '#8fa8ff'], 27, 0.5); for (var i = 0; !L.old && i < 26; i++) { g.globalAlpha = 0.5 * (1 - i / 27); el(g, -196 + (h1(i) - 0.5) * 12, 756 + i * 5, 5 + h1(i + 9) * 12, 1.2, '#ffd89a'); el(g, (h1(i + 3) - 0.5) * 30, 756 + i * 9, 10 + h1(i + 5) * 30, 1.5, '#e8d0ff'); } g.globalAlpha = 1;
  hill(p, 872, ['#0d0c26', '#070714'], 21, 40); if (!L.old) p.cut(function (g) { [[96, 60, 0], [136, 42, 1]].forEach(function (q) { folk(g, q[0], ridgeAt(21, 872, 40, 0.004, q[0]) + 4, q[1], { c: '#0a0918', flag: q[2] ? 0 : '#d8d4ea', wind: 1, cape: q[2] ? 0 : '#14122e', arms: q[2] ? 1.5 : 0.1, dir: q[2] ? -1 : 1 }); }); }, { rim: [[0, 2, '#e8c8ff', 0.9]], box: [40, 740, 180, 140] });
  // 스무 별을 잇는 가는 빛: 위의 하나와 아래의 하나가 가운데에서 만난다
  p.end(0.5); p.twinkle(16, 40, 600);
  var Q = starSets(L), up = Q[0], dn = Q[1], off = Q[2];
  var wrap = document.createElement('div'); wrap.className = 's6-stars'; p.el.appendChild(wrap);
  function place(e, x, y, w, h) { e.style.left = (x - me.x0) / me.W * 100 + '%'; e.style.top = (y - me.y0) / me.H * 100 + '%'; e.style.width = w / me.W * 100 + '%'; e.style.height = h / me.H * 100 + '%'; }
  [0, 1].forEach(function (row) { for (var i = 0; i < 10; i++) (function (i) {
    var q = starAt(row, i), big = 1 + 0.3 * h1(i * 3 + row * 11), col = RING[row ? i : 9 - i], sz = 150 * big, s = me.s, e = document.createElement('i'), th = cv(1, 1), dx = -q[0], dy = 357 - q[1], len = Math.hypot(dx, dy), t;
    t = document.createElement('i'); t.className = 's6-thread'; place(t, q[0], q[1] - 1, len, 2); t.style.transform = 'rotate(' + Math.atan2(dy, dx) + 'rad)'; t.style.background = 'linear-gradient(90deg,' + A(col, 0) + ' 9%,' + A(col, 0.55) + ' 40%,' + A('#ffffff', 0.75) + ')';
    e.className = 's6-star' + ((row ? dn : up).indexOf(i) >= 0 ? ' on' : '') + (row && off.indexOf(i) >= 0 ? ' gone' : ''); e.dataset.row = row; e.dataset.i = i; place(e, q[0] - sz / 2, q[1] - sz / 2, sz, sz); e.style.setProperty('--d', (i * 0.37 + row * 0.6) % 3 + 's'); e.style.setProperty('--c', col);
    [[0, 'x'], [1, 'o']].forEach(function (k) { var c0 = starPic(k[0] ? col : '#000000', k[0], s * big), c = cv(c0.width, c0.height); c.getContext('2d').drawImage(c0, 0, 0); c.className = 's6-' + k[1]; e.appendChild(c); });
    e._t = t; t.classList.toggle('on', e.classList.contains('on')); wrap.appendChild(t); wrap.appendChild(e);
  })(i); });
  var core = p.live('s6-breath', -120, 237, 240, 240, function (g) { glow(g, 0, 357, 116, '#e9dcff', 0.7); spark(g, 0, 357, 64, '#ffffff', 0.9); }); wrap.appendChild(core); wrap.classList.toggle('dead', !up.length && !dn.length);
};
// 서막과 다른 창에서도 별을 하나씩 켜고 끈다: DS.starsTwenty(그림).set([위에 켤 번호…], [아래에 켤 번호…]) · .off(row, i) · .on(row, i) · .state()
//   row 0 위 · 1 아래, i 0~9 (왼쪽부터). 꺼지는 별은 한 번 번쩍이고 까만 자리로 남는다. set(null, …) 이면 그 줄은 그대로 둔다
DS.starsTwenty = function (el) {
  var w = el && (el.classList && el.classList.contains('s6-stars') ? el : el.querySelector('.s6-stars')); if (!w) return null;
  function one(row, i) { return w.querySelector('.s6-star[data-row="' + row + '"][data-i="' + i + '"]'); }
  function put(row, i, on) { var e = one(row, i); if (!e) return; var was = e.classList.contains('on'); e.classList.remove('gone', 'born'); if (was !== !!on) { void e.offsetWidth; e.classList.add(on ? 'born' : 'gone'); } e.classList.toggle('on', !!on); e._t.classList.toggle('on', !!on); w.classList.toggle('dead', !w.querySelector('.s6-star.on')); }
  var api = { set: function (up, down) { [up, down].forEach(function (a, row) { if (a == null) return; a = list10(a, 0); for (var i = 0; i < 10; i++) put(row, i, a.indexOf(i) >= 0); }); return api; }, on: function (r, i) { put(r, i, true); return api; }, off: function (r, i) { put(r, i, false); return api; },
    at: function (r, i) { return one(r, i); }, state: function () { return [0, 1].map(function (r) { var a = []; for (var i = 0; i < 10; i++) if (one(r, i).classList.contains('on')) a.push(i); return a; }); } };
  return api;
};

// ═════════ 3. riverUp — 갑천이 하늘로 선다 ═════════
//   층: king 큰 강 · 물기둥 한가운데의 한 사람 · 하늘에 거꾸로 붙은 마을 (30화). 없으면 방앗간과 소 (여는 장면, 1화)
function spine(a, t) { var n = a.length - 1, i = Math.min(n - 1, Math.floor(t * n)), u = t * n - i, p0 = a[Math.max(0, i - 1)], p1 = a[i], p2 = a[i + 1], p3 = a[Math.min(n, i + 2)]; return [0, 1, 2].map(function (k) { return 0.5 * (2 * p1[k] + (p2[k] - p0[k]) * u + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * u * u + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * u * u * u); }); }
function onSpine(a, t, u) { var p = spine(a, t), q = spine(a, Math.min(1, t + 0.01)), r = spine(a, Math.max(0, t - 0.01)), dx = q[0] - r[0], dy = q[1] - r[1], l = Math.hypot(dx, dy) || 1; return [p[0] - dy / l * p[2] * u, p[1] + dx / l * p[2] * u, Math.atan2(dy, dx)]; }
function waterBody(g, a, st) { var i, q; g.beginPath(); for (i = 0; i <= 50; i++) { q = onSpine(a, i / 50, 1 + 0.05 * Math.sin(i * 0.62) + 0.02 * Math.sin(i * 2.1)); g.lineTo(q[0], q[1]); } for (i = 50; i >= 0; i--) { q = onSpine(a, i / 50, -1 - 0.05 * Math.sin(i * 0.55) - 0.02 * Math.sin(i * 2.3)); g.lineTo(q[0], q[1]); } g.closePath(); if (st) { g.fillStyle = st; g.fill(); } }
function flow(g, a, seed, n, cols, w, al, len) { var r = rnd(seed), i, j, q; g.lineCap = 'round'; for (i = 0; i < n; i++) { var u = (r() * 2 - 1) * 0.97, t0 = r() * 1.1 - 0.1, l = (len || 0.22) * (0.4 + r()), k = r() * 6, c = cols[(r() * cols.length) | 0]; g.beginPath(); for (j = 0; j <= 9; j++) { var t = clamp(t0 + l * j / 9, 0, 1); q = onSpine(a, t, clamp(u + 0.05 * Math.sin(k + j * 0.42) / (0.7 + t), -1, 1)); g.lineTo(q[0], q[1]); } g.strokeStyle = c; g.globalAlpha = al * (0.4 + r() * 0.6); g.lineWidth = w * (0.4 + r() * 1.2) * (1 - Math.abs(u) * 0.4); g.stroke(); } g.globalAlpha = 1; }
function fish(g, x, y, s, rot, c) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.beginPath(); g.moveTo(-10, 0); g.quadraticCurveTo(-2, -6, 8, 0); g.quadraticCurveTo(-2, 6, -10, 0); g.moveTo(-8, 0); g.lineTo(-15, -5); g.lineTo(-13, 0); g.lineTo(-15, 5); g.closePath(); g.fillStyle = c; g.fill(); g.restore(); }
function boat(g, x, y, s, rot, c) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); part(g, function (g) { g.beginPath(); g.moveTo(-42, -8); g.quadraticCurveTo(0, 4, 46, -14); g.quadraticCurveTo(38, 14, 18, 16); g.lineTo(-24, 16); g.quadraticCurveTo(-38, 10, -42, -8); g.closePath(); }, c || '#7a4a34', { sd: 4, ln: 1.8 }); line(g, [-14, -4, 26, -40], '#2a1a22', 2.6); g.restore(); }
function cow(g, x, y, s, rot) {      // 거꾸로 떠서 풀을 씹는 누렁소
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); var C = '#d98a3e', D = '#a95f28', o = { sd: 5, hl: 2, ln: 2.4 };
  curve(g, [-50, -18, -66, -8, -62, 14], '#120c1c', 6); curve(g, [-50, -18, -66, -8, -62, 14], D, 3); el(g, -62, 17, 5, 8, '#4a2a18');
  [[-34, 0], [22, 0]].forEach(function (q) { part(g, function (g) { rr(g, q[0] - 6, 6, 13, 40, 5); }, D, { sd: 3, hl: 0, ln: 2.2 }); });
  part(g, function (g) { blob(g, [-52, -14, -36, -32, 0, -34, 30, -32, 44, -14, 40, 12, 18, 24, -20, 24, -46, 16]); }, C, o);
  [[-22, 4], [34, -2]].forEach(function (q) { part(g, function (g) { rr(g, q[0] - 7, 10, 14, 40, 5); }, C, { sd: 3, hl: 1, ln: 2.2 }); part(g, function (g) { rr(g, q[0] - 7.5, 44, 15, 8, 3); }, '#4a3026', { sd: 2, hl: 0, ln: 2 }); });
  part(g, function (g) { blob(g, [28, -42, 44, -54, 66, -48, 76, -26, 70, -8, 50, -6, 32, -20]); }, C, o);
  part(g, function (g) { g.beginPath(); g.moveTo(46, -52); g.quadraticCurveTo(38, -72, 50, -78); g.quadraticCurveTo(48, -66, 57, -53); g.closePath(); }, '#f0e2c4', { sd: 2, ln: 2 }); part(g, function (g) { g.beginPath(); g.ellipse(34, -47, 11, 5.5, 0.5, 0, PI2); }, D, { sd: 2, hl: 0, ln: 2 });
  part(g, function (g) { g.beginPath(); g.ellipse(69, -16, 14, 11, 0.2, 0, PI2); }, '#f3d3a8', { sd: 3, ln: 2 }); el(g, 74, -19, 1.8, 2.4, '#3a2020'); el(g, 65, -21, 1.8, 2.4, '#3a2020');
  g.beginPath(); g.arc(56, -34, 5, PI * 1.05, PI * 1.95, true); g.strokeStyle = '#1a1018'; g.lineWidth = 2.6; g.stroke();      // 태연히 감은 눈
  curve(g, [76, -10, 88, -14, 96, -6], '#6fae4a', 3); curve(g, [76, -9, 88, -6, 92, 4], '#8cc85a', 2.6); g.restore();
}
function mill(g, x, y, s, rot) {      // 초가 물레방앗간
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  part(g, function (g) { rr(g, -62, -46, 112, 58, 4); }, '#cda070', { sd: 9, hl: 3, ln: 2.6 }); [-40, -4, 30].forEach(function (q) { line(g, [q, -44, q, 10], '#6a3f2a', 5); }); line(g, [-60, -14, 48, -14], '#6a3f2a', 4);
  part(g, function (g) { rr(g, -30, -36, 24, 46, 2); }, '#3a2230', { sd: 0, hl: 0, ln: 2 }); g.fillStyle = '#ffcf70'; g.fillRect(6, -36, 18, 15); line(g, [15, -36, 15, -21], '#6a3f2a', 2); glow(g, 15, -28, 34, '#ffb050', 0.7);
  part(g, function (g) { g.beginPath(); g.moveTo(-88, -38); g.quadraticCurveTo(-70, -92, -30, -100); g.lineTo(24, -100); g.quadraticCurveTo(62, -92, 78, -38); g.quadraticCurveTo(40, -48, 0, -44); g.quadraticCurveTo(-50, -48, -88, -38); g.closePath(); }, '#d8b468', { sd: 12, hl: 4, ln: 2.8 });
  for (var i = 0; i < 9; i++) curve(g, [-26 + i * 6, -98, -50 + i * 13, -72, -76 + i * 18, -44], A('#7a5428', 0.6), 1.8);
  rr(g, -36, -106, 66, 10, 5); g.fillStyle = '#a87c3c'; g.fill(); g.strokeStyle = '#1a1018'; g.lineWidth = 2; g.stroke();
  g.save(); g.translate(76, -14); for (i = 0; i < 8; i++) { g.save(); g.rotate(i * PI / 4 + 0.2); line(g, [0, 0, 0, -46], '#5a3424', 4.6); part(g, function (g) { rr(g, -9, -56, 18, 12, 2); }, '#8a5836', { sd: 2, hl: 1, ln: 1.8 }); g.restore(); } el(g, 0, 0, 47, 47); g.strokeStyle = '#1a1018'; g.lineWidth = 9; g.stroke(); g.strokeStyle = '#94603a'; g.lineWidth = 5; g.stroke(); el(g, 0, 0, 7, 7, '#d0a060'); g.restore(); g.restore();
}
S6.riverUp = function (p, L) {
  var g = p.g, K = L.king, r = rnd(5), i;
  p.fill(K ? [[0, '#1a1150'], [0.26, '#3a2f8c'], [0.46, '#8a5fb8'], [0.62, '#ff9f8c'], [0.7, '#ffd9a0'], [0.74, '#5a4a80'], [1, '#0a0f24']] : [[0, '#144a94'], [0.22, '#2f7cc4'], [0.42, '#78b4de'], [0.58, '#cfe6e4'], [0.68, '#f4ecd0'], [0.72, '#6a9cb0'], [1, '#0a2636']]);
  var top = Math.min(p.y0 - 40, -215), a = K ? [[0, 760, 250], [6, 660, 196], [-4, 540, 150], [10, 400, 158], [0, 250, 210], [0, 90, 330], [0, top, 560]] : [[-18, 752, 150], [-16, 700, 92], [44, 590, 62], [30, 470, 66], [-46, 340, 92], [-26, 190, 150], [10, 60, 260], [0, top, 420]];
  // 하늘 구멍과 소용돌이 구름
  p.soft(function (g) {
    glow(g, 0, 690, 520, K ? '#ffd08a' : '#fff6d8', 0.75, 200); glow(g, 0, 40, 420, '#9fe9ff', 0.6, 220);
    for (var k = 0; k < 5; k++) { var ry = 46 + k * 30, rx = 230 + k * 120, n = 22 + k * 5, cc = [mix(K ? '#4a3a94' : '#35589c', '#0a1038', k * 0.14), mix(K ? '#a884d8' : '#86a8e0', '#1a2050', k * 0.15), k < 3 ? '#ffe9d2' : '#c8d8ff']; for (var j = 0; j < 3; j++) { g.globalAlpha = [0.9, 0.75, 0.6][j]; for (i = 0; i < n; i++) { var an = i / n * PI2 + k * 0.7, s = (54 + k * 17) * (0.7 + h1(i + k * 31) * 0.7) * [1, 0.76, 0.44][j]; if (Math.sin(an) < -0.2 && k < 2 && j === 2) continue; g.drawImage(tint('puff', i % 3, cc[j]), Math.cos(an) * rx - s, 30 - k * 12 + Math.sin(an) * ry - s * 0.7 + (j ? s * 0.35 * j : 0), s * 2, s * 1.4); } } }
    g.globalAlpha = 1; var q = rad(g, 0, 30, 220, ['rgba(255,255,255,.95)', 'rgba(170,240,255,.7)', 'rgba(120,200,255,0)']); g.save(); g.translate(0, 18); g.scale(1, 0.26); g.fillStyle = q; el(g, 0, 0, 260, 220); g.fill(); g.restore();
    bank(g, 8, p.x0, -210, 520, 90, 22, K ? ['#6a4fa0', '#c07fb0', '#ffd9b8'] : ['#8fb8d8', '#e4f0f8', '#ffffff'], [0.3, 0.6]); bank(g, 9, 220, p.x1, 480, 100, 22, K ? ['#6a4fa0', '#c07fb0', '#ffd9b8'] : ['#8fb8d8', '#e4f0f8', '#ffffff'], [-0.3, 0.6]);
  }, 0.4);
  if (K) { g.save(); g.translate(0, 34); g.scale(1, -1); [[-330, 0.9], [330, 1.05]].forEach(function (q, n) { ridge(g, p, 4 + n, 0, 60, 0.008, '#2a2358', '#4a3a80', { x0: q[0] < 0 ? p.x0 : 120, x1: q[0] < 0 ? -120 : p.x1, bot: 120, fog: 60, rim: A('#ffd0c0', 0.5) }); }); g.restore();      // 하늘에 거꾸로 붙은 마을
    [[-300, 52, 0.5, 0.1], [-215, 74, 0.42, -0.1], [-330, 104, 0.36, 0], [226, 70, 0.48, 0.08], [312, 54, 0.52, -0.1], [330, 112, 0.36, 0.05]].forEach(function (q) { mill(g, q[0], q[1], q[2], PI + q[3]); }); g.save(); g.translate(0, 150); hanbit(g, 150, -66, 150, { c: ['#231a4e', '#8a78b4', '#ffe0c0'], win: '#ffe6a8', flip: 1 }); g.restore(); }
  // 땅: 식장산 능선 · 도시 · 한빛탑 · 엑스포다리
  ridge(g, p, 6, 668, 60, 0.0055, K ? '#6a4f94' : '#6fa49c', K ? '#ffcfa0' : '#dcead0', { fog: 720, rim: A('#fff0d0', 0.5) }); ridge(g, p, 14, 694, 40, 0.009, K ? '#4a3a78' : '#4c866c', K ? '#c08a90' : '#a4c890', { fog: 742 });
  city(g, 31, p.x0, p.x1, 716, 12, 58, K ? '#3a2f64' : '#6c8ca4', K ? '#ffe2a0' : '#eaf8ff', { den: 0.25, env: function (u) { return Math.abs(u - 0.5) < 0.13 ? 0.25 : 1; } });
  hanbit(g, -232, 722, 218, { c: ['#26305c', '#8f9cc4', '#fff3d8'], win: '#ffe6a8', beacon: '#ff6a5a' }); expo(g, 214, 716, 300, { dark: '#232a52', leg: 24 });
  // 갑천: 둔치 사이로 모여들다가 일어선다
  g.fillStyle = lin(g, 0, 726, 0, p.y1, ['#bfe6ec', '#4fa8c4', '#17547c', '#0a2444']); g.fillRect(p.x0, 726, p.W, p.y1 - 726); p.glow(-20, 746, 330, '#ffe0a0', 0.55, 40);
  for (i = 0; i < 260; i++) { var y = 730 + Math.pow(r(), 1.9) * (p.y1 - 730), dd = (y - 726) / 200, x = lerp(p.x0, p.x1, r()), x2 = x + (-30 - x) * 0.12; g.globalAlpha = 0.25 + r() * 0.45; line(g, [x, y, x + (10 + dd * 40) * (0.4 + r()), y - (0.5 - r()) * 2], ['#eafcff', '#7fd4e4', '#123c66', '#ffe2b0'][i % 4], 1 + dd * 2.2); } g.globalAlpha = 1;
  // 물기둥
  p.cut(function (g) {
    waterBody(g, a, lin(g, 0, 780, 0, top, [[0, '#2f8fb4'], [0.25, '#1c7ba8'], [0.6, '#2a9cc8'], [0.85, '#8fe4f6'], [1, '#e8ffff']])); waterBody(g, a); g.clip();
    for (i = 0; i <= 44; i++) { var q = onSpine(a, i / 44, 0.62), w = spine(a, i / 44)[2]; g.globalAlpha = 0.34; g.drawImage(tint('puff', 0, '#0b3f74'), q[0] - w * 0.62, q[1] - w * 0.62, w * 1.24, w * 1.24); q = onSpine(a, i / 44, -0.6); g.globalAlpha = 0.3; g.drawImage(tint('puff', 1, '#d8fbff'), q[0] - w * 0.5, q[1] - w * 0.5, w, w); } g.globalAlpha = 1;
    flow(g, a, 3, K ? 80 : 70, ['#0c4a80', '#0f5c92', '#1f86b4'], K ? 9 : 6.5, 0.5, 0.3); flow(g, a, 4, K ? 150 : 140, ['#8fe8f8', '#d8ffff', '#5fcbe4', '#ffffff'], K ? 3.4 : 2.4, 0.75, 0.24); flow(g, a, 9, 26, ['#ffe6b8', '#ffd0a0'], 3.4, 0.75, 0.16);
    if (K) { g.globalAlpha = 1; g.fillStyle = lin(g, 0, 210, 0, 474, ['rgba(255,214,170,0)', '#ffe2b8', '#fff6dc']); g.beginPath(); g.moveTo(0, 478); g.quadraticCurveTo(-20, 452, -26, 408); g.quadraticCurveTo(-50, 300, -10, 180); g.quadraticCurveTo(50, 300, 26, 408); g.quadraticCurveTo(20, 452, 0, 478); g.fill(); }
  }, { box: [Math.max(p.x0, -580), p.y0, Math.min(p.W, 1160), 800 - p.y0], q: 0.85, rim: [[3, 0, '#e8ffff', 0.9], [-3, 0, '#ffe2b8', 0.75]] });
  p.soft(function (g) {      // 물기둥이 두른 물안개와 발밑의 물보라
    for (i = 0; i < 46; i++) { var t = r(), sd = i % 2 ? 1 : -1, q = onSpine(a, t, sd * (1 + r() * 0.12)), s = spine(a, t)[2] * (0.12 + r() * 0.2); g.globalAlpha = 0.5; g.drawImage(tint('puff', i % 3, '#eaffff'), q[0] - s, q[1] - s, s * 2, s * 2); }
    for (i = 0; i < 60; i++) { var x = -30 + (r() - 0.5) * (K ? 600 : 430), s2 = 34 + r() * 54; g.globalAlpha = 0.62; g.drawImage(tint('puff', i % 3, i % 3 ? '#e6fbff' : '#ffe4c4'), x - s2, 756 - s2 * 0.55 - r() * 26, s2 * 2, s2 * 1.2); } g.globalAlpha = 1; glow(g, 0, 60, 300, '#c8f6ff', 0.5, 120);
  }, 0.5);
  for (i = 0; i < 120; i++) { var tt = r(), sd2 = r() < 0.5 ? 1 : -1, q2 = onSpine(a, tt, sd2 * (1.05 + Math.pow(r(), 2) * 0.9)); g.globalAlpha = 0.5 + r() * 0.5; el(g, q2[0], q2[1], 1 + r() * 3, 1.4 + r() * 4, i % 5 ? '#dffbff' : '#ffe6c0'); } g.globalAlpha = 1;
  for (i = 0; i < 13; i++) { var q3 = onSpine(a, 0.2 + i * 0.05 + r() * 0.02, (r() - 0.5) * 1.5); fish(g, q3[0], q3[1], 0.8 + r() * 0.9, q3[2] + (r() - 0.5) * 0.6, i % 3 ? '#f4fbff' : '#ff9a70'); }
  if (K) {      // 한가운데의 점 하나: 두 팔을 벌리고 강을 가른다
    p.glow(0, 424, 120, '#fff0c0', 0.9); folk(g, 0, 470, 62, { c: '#1a1440', arms: 1, hat: 'crown', cape: '#2a1c58' }); line(g, [-30, 474, 30, 474], '#fff6dc', 2);
    p.live('s6-breath', -110, 314, 220, 220, function (g) { glow(g, 0, 424, 104, '#ffe6a0', 0.6); });
    [[-150, 250, 0.7, 0.5], [170, 330, 0.55, -0.6]].forEach(function (q) { boat(g, q[0], q[1], q[2], PI / 2 + q[3]); });
  } else {
    boat(g, 38, 520, 0.86, -1.15, '#8a5236'); boat(g, -86, 250, 0.7, 2.4, '#6a4a5a');
    // 팽팽한 밧줄 끝에 거꾸로 매달린 방앗간
    curve(g, [262, 752, 236, 620, 226, 470], '#2a1a22', 5); curve(g, [262, 752, 236, 620, 226, 470], '#c89a5c', 2.6);
  }
  // 둔치와 올려다보는 사람들
  g.fillStyle = lin(g, 0, 770, 0, 900, ['#1c2a44', '#0a1022']); g.beginPath(); g.moveTo(p.x0, 742); g.quadraticCurveTo(-300, 756, -196, 800); g.quadraticCurveTo(-120, 830, -90, p.y1); g.lineTo(p.x0, p.y1); g.closePath(); g.fill(); g.beginPath(); g.moveTo(p.x1, 736); g.quadraticCurveTo(290, 744, 206, 792); g.quadraticCurveTo(140, 824, 120, p.y1); g.lineTo(p.x1, p.y1); g.closePath(); g.fill();
  for (i = 0; i < 70; i++) { var gx = i % 2 ? lerp(210, p.x1, r()) : lerp(p.x0, -200, r()), gy = (i % 2 ? 792 : 800) - Math.min(48, Math.abs(Math.abs(gx) - 205) * 0.45); line(g, [gx, gy + 8, gx + (r() - 0.7) * 16, gy - 10 - r() * 24], i % 5 ? '#16233c' : '#c89a78', 1.6); }
  [[-268, 778, 66, 0], [-226, 794, 58, 1], [-312, 766, 52, 2], [266, 764, 62, 3]].forEach(function (q) { folk(g, q[0], q[1], q[2], { c: '#101a30', arms: q[3] === 1 ? 1.7 : q[3] === 3 ? 0 : 0.1, flag: q[3] === 0 ? '#e8ecf6' : 0, cape: q[3] === 0 ? '#1a2646' : 0, wind: 1 }); });
  p.end(0.42);
  p.live('s6-flow', -400, p.y0, 800, 780 - p.y0, function (g) { waterBody(g, a); g.save(); g.clip(); g.globalCompositeOperation = 'lighter'; flow(g, a, 21, 70, ['#ffffff', '#bff6ff'], K ? 5 : 3.4, 0.75, 0.13); g.restore(); }, '', 0.7);
  if (!K) { p.live('s6-bob', 120, 330, 230, 190, function (g) { mill(g, 226, 408, 0.86, PI + 0.1); }); p.live('s6-bob s6-back', -330, 380, 210, 170, function (g) { cow(g, -222, 466, 0.98, PI - 0.16); }); }
};

// ═════════ 11. twoTowers — 꼭대기를 맞댄 두 탑. 열 고리가 모래시계를 그린다 ═════════
//   층: city 불 꺼진 도시가 줄지어 걸어온다 (14 · 17화). 위의 탑은 우리 대전(불이 켜졌다), 아래의 탑은 저쪽(모두 꺼졌다)
function hoop(g, x, y, rx, ry, col, w, lit, front) {      // 탑을 두른 고리 (앞 반쪽, 뒤 반쪽을 따로)
  var a0 = front ? 0.04 : PI + 0.04, a1 = front ? PI - 0.04 : PI2 - 0.04; g.save(); g.lineCap = 'butt';
  if (lit) { g.globalCompositeOperation = 'lighter'; [[w * 5, 0.13], [w * 2.6, 0.22]].forEach(function (q) { g.beginPath(); g.ellipse(x, y, rx, ry, 0, a0, a1); g.strokeStyle = A(col, q[1]); g.lineWidth = q[0]; g.stroke(); }); g.globalCompositeOperation = 'source-over'; }
  g.beginPath(); g.ellipse(x, y, rx, ry, 0, a0, a1); g.strokeStyle = lit ? col : mix(col, '#2c2a44', 0.8); g.globalAlpha = front ? 1 : 0.7; g.lineWidth = w; g.stroke();
  g.beginPath(); g.ellipse(x, y - w * 0.22, rx, ry, 0, a0, a1); g.strokeStyle = lit ? mix(col, '#ffffff', 0.75) : '#8d88b0'; g.lineWidth = w * 0.26; g.stroke(); g.restore();
}
S6.twoTowers = function (p, L) {
  var g = p.g, r = rnd(8), i, C = 392, H = 372;
  p.fill([[0, '#2a1a4c'], [0.14, '#6b3a72'], [0.27, '#d8705e'], [0.37, '#ffc27a'], [0.425, '#fff2c8'], [0.47, '#7ec0c4'], [0.56, '#2a5a78'], [0.68, '#14284a'], [1, '#070a18']]);
  p.soft(function (g) {
    glow(g, 0, C, 560, '#ffd890', 0.7, 150);
    // 위는 노을 구름, 아래는 식은 구름. 가운데로 갈수록 오므라든다
    [[-1, 0], [1, 0], [-1, 1], [1, 1]].forEach(function (q, n) { for (var j = 0; j < 4; j++) { var y = q[1] ? 470 + j * 62 : 306 - j * 66, x = q[0] * (150 + j * 34), c = q[1] ? ['#0e2442', '#20506e', j < 2 ? '#a8dcd8' : '#3f7c92'] : ['#5a2a5c', '#c25a62', j < 2 ? '#ffe2a0' : '#f09a70']; bank(g, n * 9 + j + 2, q[0] < 0 ? p.x0 - 60 : x, q[0] < 0 ? x : p.x1 + 60, y + 24, 56 + j * 12, 13 + j * 2, c, [-q[0] * 0.5, q[1] ? -0.6 : 0.6], 0.6); } });
    glow(g, 0, C, 300, '#fff4d0', 0.75, 70);
  }, 0.4);
  // 빛살
  g.save(); g.translate(0, C); g.globalCompositeOperation = 'lighter'; for (i = 0; i < 26; i++) { var an = i / 26 * PI2 + 0.1, l = 260 + r() * 340, w = 0.012 + r() * 0.03; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(an - w) * l, Math.sin(an - w) * l); g.lineTo(Math.cos(an + w) * l, Math.sin(an + w) * l); g.closePath(); g.fillStyle = rad(g, 0, 0, l, ['rgba(255,240,200,.34)', 'rgba(255,220,170,.1)', 'rgba(255,220,170,0)']); g.fill(); } g.restore();
  // 위: 거꾸로 매달린 우리 대전
  g.save(); g.translate(0, 24); g.scale(1, -1);
  ridge(g, p, 5, 26, 62, 0.007, '#8a4468', '#4a2450', { bot: 500, fog: 70, rim: A('#ffdca0', 0.7) }); ridge(g, p, 15, 6, 40, 0.012, '#4f2856', '#2c1840', { bot: 500, fog: 70 }); g.restore();
  g.save(); g.scale(1, -1); city(g, 44, p.x0, p.x1, -8, 14, 74, '#2a163c', '#ffdf92', { den: 0.5, deep: 200, env: function (u) { return Math.abs(u - 0.5) < 0.09 ? 0.3 : 0.55 + 0.7 * f1(u * 8, 2); } }); expo(g, 226, -12, 250, { dark: '#1e1030', leg: 20 }); g.restore(); p.glow(0, 0, 420, '#ffb060', 0.35, 90);
  // 아래: 불 꺼진 저쪽
  ridge(g, p, 9, 742, 66, 0.0065, '#1f4460', '#0f2440', { fog: 780, rim: A('#8fd8d8', 0.4) }); city(g, 51, p.x0, p.x1, 768, 16, 84, '#0c1c34', null, { env: function (u) { return Math.abs(u - 0.5) < 0.09 ? 0.3 : 0.6 + 0.7 * f1(u * 7 + 3, 2); } });
  // 두 탑과 열 고리씩: 멀어질수록 커져 모래시계가 된다
  function hoops(front) { for (var i = 0; i < 10; i++) { var d = 40 + i * 31, w = 26 + Math.pow(i / 9, 1.35) * 232, y = d + 6; hoop(g, 0, C - y, w, w * 0.15 + 2, RING[i], 3.4 + i * 0.5, true, front); hoop(g, 0, C + y, w, w * 0.15 + 2, RING[i], 3.4 + i * 0.5, false, front); } }
  hoops(false);
  p.glow(0, 120, 200, '#ffd08a', 0.5);
  p.cut(function (g) { hanbit(g, 0, C - H - 6, H + 4, { flip: 1, c: ['#4a2350', '#c98a80', '#fff3cc'], win: '#fff0b0' }); }, { box: [-90, p.y0, 180, C - p.y0 + 2], lit: function (g) { g.fillStyle = lin(g, 0, C - 170, 0, C, ['rgba(255,240,190,0)', 'rgba(255,246,214,.95)']); g.fillRect(-90, C - 170, 180, 172); } });
  p.cut(function (g) { hanbit(g, 0, C + H + 6, H + 4, { c: ['#0a1830', '#32566e', '#b8ece4'] }); g.strokeStyle = '#061024'; g.lineWidth = 2.4; [[12, 560, 2, 590, 14, 612, 4, 650], [-30, 590, -10, 602, -16, 622], [50, 662, 40, 690, 58, 720]].forEach(function (q) { line(g, q, '#050d1e', 2.6); }); }, { box: [-90, C - 2, 180, 420], lit: function (g) { g.fillStyle = lin(g, 0, C, 0, C + 170, ['rgba(236,255,240,.95)', 'rgba(160,230,220,0)']); g.fillRect(-90, C, 180, 170); } });
  hoops(true);
  // 위에서 아래로 떨어지는 빛 모래
  for (i = 0; i < 120; i++) { var t = r(), y2 = C + 10 + t * 330, sp = 3 + t * 40; g.globalAlpha = (1 - t) * 0.95; el(g, (r() - 0.5) * sp, y2, 0.8 + r() * 1.6, 1.4 + r() * 3, i % 3 ? '#ffe6a4' : '#ffffff'); } g.globalAlpha = 1;
  if (L.city) {      // 줄 선 도시: 거대한 건물들이 어깨를 맞대고 걸어온다. 발밑에 먼지, 창 안에 흰 눈
    p.soft(function (g) { glow(g, 0, 660, 460, '#3a3a7c', 0.6, 90); for (i = 0; i < 26; i++) { var s = 40 + r() * 60; g.globalAlpha = 0.5; g.drawImage(tint('puff', i % 3, '#2c3a68'), lerp(p.x0, p.x1, r()) - s, 700 - s * 0.6, s * 2, s * 1.2); } }, 0.4);
    [[0, 640, 0.72, '#1a2850', '#3f5a88'], [1, 720, 1, '#0c1430', '#5a6ea8']].forEach(function (q) { var x = p.x0 - 20, n = 0; while (x < p.x1) { var w = lerp(46, 88, r()) * q[2], h = lerp(110, 210, r()) * q[2] * (Math.abs(x + w / 2) < 90 ? 0.52 : 1), tl = (r() - 0.5) * 0.12; g.save(); g.translate(x + w / 2, q[1]); g.rotate(tl); (function (w, h) {
      [-1, 1].forEach(function (s) { var st = ((n + (s > 0 ? 1 : 0)) % 2 ? 1 : -0.4) * 12; pfill(g, [s * w * 0.36, -34, s * w * 0.12, -34, s * w * 0.14 + st, 22, s * w * 0.4 + st, 22], mix(q[3], '#000000', 0.35)); });      // 걷는 다리
      part(g, function (g) { rr(g, -w / 2, -h - 20, w, h, 3); }, q[3], { sd: w * 0.2, hl: 1.6, ln: 0, lx: 0.9, ly: -0.2, light: q[4], dark: mix(q[3], '#000010', 0.5) }); g.fillStyle = mix(q[3], '#000008', 0.55); for (var yy = -h - 10; yy < -40; yy += 13 * q[2]) for (var xx = -w / 2 + 6; xx < w / 2 - 8; xx += 12 * q[2]) g.fillRect(xx, yy, 6 * q[2], 7 * q[2]);
      if (n % 2 === 0) { g.fillStyle = '#e9e2ff'; [-0.17, 0.17].forEach(function (s) { pfill(g, [s * w - 6, -h * 0.72 - 2, s * w + 6, -h * 0.72 + s * 14, s * w + 5, -h * 0.72 + 5, s * w - 5, -h * 0.72 + 5], '#efe9ff'); }); glow(g, 0, -h * 0.72, w * 0.5, '#8f7dff', 0.6); }
    })(w, h); g.restore(); x += w * 0.98; n++; } });
    p.soft(function (g) { for (i = 0; i < 40; i++) { var s = 34 + r() * 60; g.globalAlpha = 0.6; g.drawImage(tint('puff', i % 3, i % 2 ? '#3a4878' : '#1a2448'), lerp(p.x0, p.x1, r()) - s, 736 - s * 0.6 + r() * 30, s * 2, s * 1.2); } }, 0.4);
  }
  g.fillStyle = lin(g, 0, 750, 0, 850, ['rgba(6,10,24,0)', 'rgba(6,10,24,.9)']); g.fillRect(p.x0, 750, p.W, p.y1 - 750);
  p.glow(0, C, 150, '#ffffff', 0.9); p.glow(0, C, 420, '#fff2c8', 0.7, 16); spark(g, 0, C, 120, '#ffffff', 1);
  p.end(0.45);
  p.live('s6-breath', -170, C - 170, 340, 340, function (g) { glow(g, 0, C, 168, '#fff2c8', 0.55); spark(g, 0, C, 150, '#fff8e0', 0.8); });
  p.live('s6-fall', -50, C, 100, 330, function (g) { for (var i = 0; i < 50; i++) { var t = r(); el(g, (r() - 0.5) * (4 + t * 40), C + 8 + t * 300, 1 + r(), 2 + r() * 4, i % 2 ? '#fff0b8' : '#ffffff'); } });
};

// ═════════ 15. oneLine — 끝이 안 보이는 한 줄. 열 개의 문에서 걸어 나온 사람들 ═════════
//   층: alone 문이 모두 닫혔고 맹주 혼자 열 세계를 쥐고 있다 (31화) · groups 켜진 문의 수 0~10 (32화에서 무리마다 하나씩, 없으면 열 모두)
var DOORX = [-318, -248, -180, -114, -50, 50, 114, 180, 248, 318];
function gateLight(g, i, lit, base) {      // 하늘까지 선 빛의 문
  var far = 1 - Math.abs(DOORX[i]) / 420, x = DOORX[i], h = 250 + far * 200, w = 42 + far * 8, y = base, c = RING[i];
  if (!lit) { g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x - w / 2, y - h + w / 2); g.arc(x, y - h + w / 2, w / 2, PI, 0); g.lineTo(x + w / 2, y); g.closePath(); g.fillStyle = 'rgba(10,12,34,.7)'; g.fill(); g.strokeStyle = 'rgba(126,136,190,.4)'; g.lineWidth = 1.6; g.stroke(); return; }
  glow(g, x, y - h * 0.45, h * 0.5, c, 0.34, h * 0.75); g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x - w / 2, y - h + w / 2); g.arc(x, y - h + w / 2, w / 2, PI, 0); g.lineTo(x + w / 2, y); g.closePath(); g.fillStyle = lin(g, 0, y - h, 0, y, [mix(c, '#241450', 0.6), mix(c, '#3a1c5c', 0.2), mix(c, '#ffffff', 0.35), '#fff8e6']); g.fill();
  g.save(); g.clip(); worldIn(g, i, x, y, w, h); g.restore(); g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x - w / 2, y - h + w / 2); g.arc(x, y - h + w / 2, w / 2, PI, 0); g.lineTo(x + w / 2, y); g.save(); g.globalCompositeOperation = 'lighter'; [[9, 0.22], [2.6, 1]].forEach(function (q) { g.strokeStyle = A(mix(c, '#ffffff', q[1] === 1 ? 0.6 : 0), q[1]); g.lineWidth = q[0]; g.stroke(); }); g.restore();
}
function worldIn(g, i, x, y, w, h) {      // 문마다 비치는 제 세계 한 자락
  var c = RING[i], d = mix(c, '#1c1040', 0.78), t = y - h; g.globalAlpha = 0.75;
  if (i === 0) hanbit(g, x, t + 4, 150, { flip: 1, c: [d, mix(c, '#ffffff', 0.2), '#ffffff'] }); else if (i === 1) { el(g, x + 4, t + 60, 13, 13, '#fffbe8'); g.fillStyle = d; for (var k = 0; k < 4; k++) pfill(g, [x - 24 + k * 13, y - 90, x - 16 + k * 13, y - 150 - k % 2 * 24, x - 8 + k * 13, y - 90], d); }
  else if (i === 2) pfill(g, [x - 24, y - 70, x - 10, y - 220, x + 8, y - 250, x + 24, y - 90], d); else if (i === 3) [0, 1, 2, 3].forEach(function (k) { line(g, [x - 24, t + 70 + k * 46, x + 24, t + 52 + k * 46], d, 5); }); else if (i === 4) pfill(g, [x - 26, y - 80, x - 10, y - 200, x + 4, y - 150, x + 14, y - 230, x + 26, y - 80], d);
  else if (i === 5) for (k = 0; k < 9; k++) { g.strokeStyle = d; g.lineWidth = 2; g.strokeRect(x - 19 + (k % 3) * 14, t + 60 + (k / 3 | 0) * 44, 9, 24); } else if (i === 6) { g.fillStyle = d; g.fillRect(x - 22, y - 150, 44, 40); el(g, x + 8, y - 180, 14, 14, '#ffffff'); el(g, x - 2, y - 206, 18, 14, '#ffffff'); } else if (i === 7) { blob(g, [x - 24, y - 120, x, y - 150, x + 24, y - 120, x + 24, y - 60, x - 24, y - 60], d); pfill(g, [x - 8, y - 160, x + 2, y - 210, x + 12, y - 160], '#ffffff'); } else if (i === 8) { blob(g, [x - 30, y - 90, x - 6, y - 150, x + 30, y - 110, x + 30, y - 50, x - 30, y - 50], d); } else el(g, x, t + 80, 17, 17, '#ffffff');
  g.globalAlpha = 1;
}
S6.oneLine = function (p, L) {
  var g = p.g, r = rnd(17), i, alone = !!L.alone, n = L.groups == null ? (alone ? 0 : 10) : +L.groups, order = [4, 5, 3, 6, 2, 7, 1, 8, 0, 9], lit = {}, G0 = 640; order.slice(0, n).forEach(function (k) { lit[k] = 1; });
  p.fill(alone ? [[0, '#050616'], [0.35, '#0c1236'], [0.58, '#22306a'], [0.66, '#4a5c94'], [0.68, '#141a3c'], [1, '#05060f']] : [[0, '#0a0828'], [0.22, '#241a5c'], [0.42, '#7a3f86'], [0.56, '#f08a6c'], [0.645, '#ffe6ac'], [0.665, '#5a3a5c'], [1, '#0b0716']]);
  p.soft(function (g) {
    if (!alone) { glow(g, 0, G0, 560, '#ffb87a', 0.5, 170); [[-1, 5], [1, 6]].forEach(function (q) { bank(g, q[1], q[0] < 0 ? p.x0 - 40 : 90, q[0] < 0 ? -90 : p.x1 + 40, 210, 120, 26, ['#2f1f5e', '#8c4a86', '#ffc890'], [-q[0] * 0.2, 0.65], 0.9); bank(g, q[1] + 4, q[0] < 0 ? p.x0 - 40 : 150, q[0] < 0 ? -150 : p.x1 + 40, 380, 80, 18, ['#6a3a74', '#d87a78', '#fff0c4'], [-q[0] * 0.3, 0.6], 0.7); }); }
    else { bank(g, 5, p.x0 - 40, p.x1 + 40, 180, 130, 40, ['#070a20', '#121a44', '#33467e'], [0, 0.6], 0.9); glow(g, 0, 610, 420, '#6f8fe0', 0.45, 130); }
  }, 0.36);
  if (alone) p.stars(120, 5, 500, 1.6);
  // 뒤에 선 두 탑의 그림자와 날아온 것들
  for (i = 0; i < 10; i++) gateLight(g, order[9 - i], lit[order[9 - i]], G0 - 2);
  // 땅: 멀리까지 빛을 되비치는 돌바닥
  g.fillStyle = alone ? lin(g, 0, G0 - 8, 0, p.y1, ['#5468a4', '#1c2650', '#0a0e24', '#05060f']) : lin(g, 0, G0 - 8, 0, p.y1, ['#ffe2b0', '#a85a68', '#33204a', '#0b0716']); g.fillRect(p.x0, G0 - 6, p.W, p.y1 - G0 + 8);
  g.save(); g.globalCompositeOperation = 'lighter'; for (i = 0; i < 10; i++) if (lit[i]) { var x = DOORX[i], q = lin(g, 0, G0, 0, G0 + 210, [A(RING[i], 0.75), A(RING[i], 0)]); g.beginPath(); g.moveTo(x - 20, G0 - 4); g.lineTo(x + 20, G0 - 4); g.lineTo(x * 1.75 + 58, G0 + 210); g.lineTo(x * 1.75 - 58, G0 + 210); g.closePath(); g.fillStyle = q; g.fill(); } g.restore();
  for (i = -14; i <= 14; i++) line(g, [i * 34, G0 - 4, i * 116, p.y1], alone ? 'rgba(120,150,220,.12)' : 'rgba(60,20,50,.22)', 1.6); [8, 24, 50, 92, 156, 250].forEach(function (d) { line(g, [p.x0, G0 + d, p.x1, G0 + d], alone ? 'rgba(120,150,220,.12)' : 'rgba(60,20,50,.2)', 1 + d / 80); });
  var K = alone ? '#0b1128' : '#1a0f2c';
  if (!alone && n > 0) {
    // 하늘: 배와 새와 용
    if (lit[7]) boatSky(g, 196, 236, 0.95, K); if (lit[3]) for (i = 0; i < 9; i++) bird(g, -80 + i * 27 + r() * 14, 120 + Math.abs(i - 4) * 13 + r() * 9, 8 + r() * 5, K); if (lit[8]) wyrm(g, -118, 214, 0.74, K); if (lit[6]) train(g, 226, 392, 0.62, K);
    if (lit[2]) p.cut(function (g) { jige(g, -256, G0 + 12, 0.6, { load: mountainLoad, step: 1 }); }, { box: [-430, 150, 350, 500], rim: [[0, 3, '#ffe2b0', 0.9]], lit: function (g) { g.fillStyle = 'rgba(30,14,48,.74)'; g.fillRect(-430, 150, 350, 510); } }); if (lit[4]) p.cut(function (g) { runner(g, 262, G0 + 8, 1.02, { c: '#4a8a60', n: 3, dir: -1, run: 0, trees: 90 }); }, { box: [90, 330, 350, 330], rim: [[0, 3, '#ffe2b0', 0.9]], lit: function (g) { g.fillStyle = 'rgba(30,14,48,.7)'; g.fillRect(90, 330, 350, 340); } });
    p.cut(function (g) {
            // 끝이 안 보이는 줄: 멀수록 작게, 가운데로 올수록 크게
      for (var pass = 0; pass < 3; pass++) for (i = 0; i < 74; i++) { var sd = i % 2 ? 1 : -1, u = Math.pow((i >> 1) / 37, 0.8), x = sd * lerp(p.x1 + 30, 46, u) + (r() - 0.5) * 8, near = 1 - Math.min(1, Math.abs(x) / (p.x1 + 20)), h = lerp(28, 74, near * near) * [0.82, 0.92, 1.04][pass] * (0.88 + r() * 0.24), y = G0 + lerp(2, 30, near * near) + pass * lerp(2, 8, near), di = order.reduce(function (b, k) { return lit[k] && Math.abs(DOORX[k] - x) < Math.abs(DOORX[b] - x) ? k : b; }, order[0]); if (Math.abs(DOORX[di] - x) > 74 && n < 10) continue; var z = r();
        folk(g, x, y, h, { c: K, coat: mix(K, RING[di], 0.12), gear: ['spear', 'sword', '', 'bow', 'staff', '', 'spear'][i % 7], hat: ['', 'sat', 'helm', '', 'horn', 'gat'][(i * 5 + pass) % 6], cape: z < 0.3 ? K : 0, flag: pass === 0 && i % 9 < 2 ? mix(RING[di], '#1a0f2c', 0.12) : 0, arms: z > 0.93 ? 1.8 : 0.1, dir: sd, step: z, gem: RING[di] }); }
    }, { rim: [[0, 2.2, '#fff0c4', 0.95]], box: [p.x0, 300, p.W, 420] });
    p.soft(function (g) { glow(g, 0, G0 + 4, 460, '#ffe2a8', 0.5, 34); }, 0.3, 'lighter');
  }
  // 앞줄: 열 시조가 맹주의 양옆에 선다
  if (!alone && n >= 10) p.cut(function (g) { [['', 'sword'], ['helm', 'spear'], ['', 'spear'], ['horn', 'spear'], ['', 'bow'], ['crown', 'sword'], ['', ''], ['', 'staff'], ['gat', 'staff'], ['sat', 'sword']].forEach(function (q, k) { var sd = k < 5 ? -1 : 1, m = k < 5 ? 5 - k : k - 4, x = sd * (36 + m * 54), h = 134 - m * 9; folk(g, x, G0 + 104 - m * 8, h, { c: '#160c26', coat: mix('#160c26', RING[k], 0.24), hat: k === 0 || k === 5 ? 'crown' : q[0], hatc: k === 0 || k === 5 ? '#c89a40' : 0, gear: q[1], cape: mix('#160c26', RING[k], 0.36), dir: sd, wind: 0.6, gem: RING[k], pole: '#2a1c38' }); }); }, { rim: [[0, 3, '#ffe9b4', 1], [2.2, 1, '#ffb27a', 0.6]], box: [-330, 480, 660, 280] });
  // 맹주: 무늬 없는 깃발
  if (alone) {
    p.glow(0, 560, 330, '#7fa0ff', 0.42);
    var hand = [[-52, 566], [52, 566]]; for (i = 0; i < 10; i++) { var s = i < 5 ? 0 : 1, an = (i < 5 ? 196 + i * 17 : 276 + (i - 5) * 17) / 180 * PI, wx = Math.cos(an) * 296, wy = 470 + Math.sin(an) * 296, c = RING[i], h0 = hand[s];
      g.save(); g.globalCompositeOperation = 'lighter'; [[7, 0.12], [2.2, 0.75]].forEach(function (q) { g.beginPath(); g.moveTo(h0[0], h0[1]); g.quadraticCurveTo(lerp(h0[0], wx, 0.35) + (s ? 26 : -26), lerp(h0[1], wy, 0.25), wx, wy + 26); g.strokeStyle = A(c, q[1]); g.lineWidth = q[0]; g.stroke(); }); g.restore();
      p.glow(wx, wy, 78, c, 0.55); g.fillStyle = rad(g, wx - 7, wy - 8, 34, [mix(c, '#ffffff', 0.7), mix(c, '#1a2050', 0.25), mix(c, '#0a0e28', 0.72)]); el(g, wx, wy, 23, 23); g.fill(); g.save(); g.beginPath(); g.arc(wx, wy, 23, 0, PI2); g.clip(); g.globalAlpha = 0.6; ridge(g, p, i + 2, wy + 9, 12, 0.06, mix(c, '#0a0e28', 0.6), '#0a0e28', { x0: wx - 24, x1: wx + 24, bot: wy + 26 }); g.restore(); el(g, wx, wy, 27, 27); g.strokeStyle = mix(c, '#ffffff', 0.35); g.lineWidth = 3; g.stroke(); }
    p.cut(function (g) { hero(g, 0, G0 + 116, 1.52, 1); }, { rim: [[0, 3, '#cfe0ff', 1], [3, 1, '#9fb8ff', 0.7], [-3, 1, '#ffe2b0', 0.55]], box: [-170, 440, 340, 340] });
    hand.forEach(function (h) { p.glow(h[0], h[1], 52, '#ffffff', 0.85); });
    g.save(); g.globalAlpha = 0.6; g.drawImage(tint('puff', 0, '#04050e'), -130, G0 + 96, 260, 40); g.restore();
  } else {
    p.glow(0, 560, 200, '#fff4cc', n ? 0.75 : 0.3);
    p.cut(function (g) { hero(g, 0, G0 + 116, 1.36, 0); }, { rim: [[0, 3.4, '#fff6d4', 1], [2.6, 1, '#ffc890', 0.7], [-2.6, 1, '#ffc890', 0.5]], box: [-170, 400, 340, 380] });
  }
  // 발밑의 긴 그림자와 안개
  g.fillStyle = lin(g, 0, 770, 0, 900, ['rgba(8,5,18,0)', 'rgba(8,5,18,.85)']); g.fillRect(p.x0, 770, p.W, p.y1 - 770);
  p.end(alone ? 0.7 : 0.45);
  if (!alone) p.live('s6-breath', p.x0, 200, p.W, 470, function (g) { for (var i = 0; i < 10; i++) if (lit[i]) glow(g, DOORX[i], 470, 90, RING[i], 0.5, 200); }, '', 0.25); else p.twinkle(10, 3, 420, '#bcd0ff');
  p.mist(alone ? 600 : 560, alone ? 120 : 90, alone ? '#5a74b8' : '#ffd9b0', alone ? 0.3 : 0.18, 46);
};
// 맹주의 앞모습 그림자: 투구 없이, 짧은 망토, 무늬 없는 흰 깃발. two: 두 손을 벌려 빛줄을 쥔다
function hero(g, x, y, k, two) {
  g.save(); g.translate(x, y); g.scale(k, k); var D = '#170f28', M = '#2c2140', F = '#ece7f2';
  if (!two) { line(g, [35, 4, 41, -196], '#3c2c3c', 4.4); el(g, 41, -200, 4.4, 6, '#d8b450'); g.beginPath(); g.moveTo(42, -192); g.bezierCurveTo(70, -210, 92, -176, 132, -194); g.bezierCurveTo(126, -170, 128, -150, 134, -132); g.bezierCurveTo(98, -116, 76, -148, 41, -128); g.closePath(); g.fillStyle = lin(g, 40, 0, 134, 0, ['#cfc6dc', F, '#bdb2d0', '#f6f2fa']); g.fill(); }
  g.beginPath(); g.moveTo(-18, -80); g.bezierCurveTo(-34, -56, -46, -28, -50, 0); g.lineTo(-36, -7); g.lineTo(-24, 3); g.lineTo(-8, -7); g.lineTo(8, 2); g.lineTo(24, -7); g.lineTo(42, 1); g.bezierCurveTo(38, -30, 30, -58, 18, -80); g.closePath(); g.fillStyle = '#241a3c'; g.fill();
  [[-9, -13], [9, 13]].forEach(function (q) { line(g, [q[0], -40, q[1], -6], D, 13); el(g, q[1] + (q[1] > 0 ? 3 : -3), -3, 10, 5.4, D); });
  g.beginPath(); g.moveTo(-20, -80); g.quadraticCurveTo(0, -90, 20, -80); g.lineTo(18, -44); g.lineTo(23, -28); g.lineTo(0, -34); g.lineTo(-23, -28); g.lineTo(-18, -44); g.closePath(); g.fillStyle = M; g.fill(); g.fillStyle = '#3c2e3c'; g.fillRect(-19, -50, 38, 6);
  if (two) [-1, 1].forEach(function (s) { line(g, [s * 18, -74, s * 27, -92, s * 34, -124], M, 11); el(g, s * 34.5, -126, 6.6, 6.6, '#e8d8c8'); }); else { line(g, [18, -74, 30, -62, 37, -72], M, 11); el(g, 38, -74, 6, 6, '#2c2140'); line(g, [-18, -74, -26, -54, -22, -38], M, 11); }
  el(g, -20, -76, 9, 7.4, '#3c2e58'); el(g, 20, -76, 9, 7.4, '#3c2e58'); el(g, 0, -109, 25, 25, '#1c1220'); g.beginPath(); g.moveTo(-23, -98); g.quadraticCurveTo(-28, -130, 0, -132); g.quadraticCurveTo(28, -130, 23, -98); g.lineTo(18, -108); g.lineTo(11, -115); g.lineTo(5, -108); g.lineTo(-3, -116); g.lineTo(-10, -108); g.lineTo(-18, -112); g.closePath(); g.fillStyle = '#1c1220'; g.fill();
  g.restore();
}
function bird(g, x, y, s, c) { g.beginPath(); g.moveTo(x - s, y - s * 0.3); g.quadraticCurveTo(x - s * 0.4, y - s * 0.7, x, y); g.quadraticCurveTo(x + s * 0.4, y - s * 0.7, x + s, y - s * 0.3); g.strokeStyle = c; g.lineWidth = s * 0.2; g.lineCap = 'round'; g.stroke(); }
function boatSky(g, x, y, k, c) { g.save(); g.translate(x, y); g.scale(k, k); pfill(g, [-62, 0, 62, -6, 46, 26, -44, 26], c); g.fillRect(-30, -20, 34, 22); g.fillRect(-20, -42, 9, 24); g.fillStyle = '#ffe2a0'; g.fillRect(-24, -14, 7, 7); g.fillRect(-11, -14, 7, 7); line(g, [34, -4, 34, -60], c, 3); pfill(g, [36, -58, 62, -26, 36, -18], c); [[-16, -56, 8], [-6, -70, 11], [10, -84, 14]].forEach(function (q) { el(g, q[0], q[1], q[2], q[2] * 0.8, A('#fff0d8', 0.5)); }); g.restore(); }
function wyrm(g, x, y, k, c) { g.save(); g.translate(x, y); g.scale(k, k); g.lineCap = 'round'; curve(g, [-96, 26, -58, 8, -20, 20, 20, 0, 52, -16], c, 11); g.fillStyle = c; g.beginPath(); g.moveTo(48, -26); g.lineTo(88, -22); g.lineTo(66, -10); g.lineTo(84, -6); g.lineTo(52, -4); g.closePath(); g.fill(); line(g, [54, -24, 40, -40], c, 4); [-1, 1].forEach(function (s) { g.beginPath(); g.moveTo(-6, 10); g.quadraticCurveTo(-14, -50, -56 + s * 22, -72); g.quadraticCurveTo(-48 + s * 14, -46, -54 + s * 12, -30); g.quadraticCurveTo(-34, -30, -34, -8); g.closePath(); g.fillStyle = c; g.fill(); }); g.restore(); }
function train(g, x, y, k, c) { g.save(); g.translate(x, y); g.rotate(-0.1); g.scale(k, k); g.fillStyle = c; rr(g, -40, -22, 66, 26, 8); g.fill(); g.fillRect(8, -40, 26, 44); g.fillRect(-30, -40, 9, 20); for (var i = 0; i < 4; i++) { rr(g, 42 + i * 62, -28, 56, 32, 4); g.fillStyle = c; g.fill(); g.fillStyle = '#ffe2a0'; for (var j = 0; j < 4; j++) g.fillRect(48 + i * 62 + j * 12, -20, 7, 9); } g.fillStyle = c; for (i = 0; i < 12; i++) el(g, -30 + i * 26, 6, 7, 7, c); el(g, -42, -10, 5, 5, '#fff6c8'); [[-22, -56, 12], [0, -72, 17], [34, -86, 22], [78, -94, 26]].forEach(function (q) { el(g, q[0], q[1], q[2], q[2] * 0.7, A('#fff0d8', 0.45)); }); g.restore(); }

// ═════════ 2. redEyes — 하늘을 채운 빨간 눈 한 쌍 (꿈돌이의 알약꼴 눈) ═════════
//   층: closed 감은 눈 · clear 맑은 눈과 물 한 방울 (30화) · star 눈에 별똥별이 가득 비친다 (26화) · far 멀어서 점 두 개 (4화 끝)
S6.redEyes = function (p, L) {
  var g = p.g, r = rnd(12), i, clear = !!L.clear, shut = !!L.closed, far = !!L.far, red = !clear && !shut, E = [[-128, 330, 0.07], [128, 330, 0.07]], ew = 66, eh = 148;
  if (far) { E = [[-44, 300, 0.07], [44, 300, 0.07]]; ew = 14; eh = 31; }
  p.fill(clear ? [[0, '#17306e'], [0.25, '#3f74c0'], [0.42, '#9fcbe8'], [0.52, '#ffe9c0'], [0.6, '#8fb0c8'], [1, '#0a1830']] : shut ? [[0, '#060a20'], [0.3, '#15265c'], [0.48, '#4a5c9c'], [0.56, '#8c86b0'], [0.62, '#1c2650'], [1, '#060814']] : [[0, '#0a0310'], [0.22, '#2c0620'], [0.4, '#6e1028'], [0.52, '#c83a30'], [0.57, '#ff9a5a'], [0.61, '#4a0e26'], [1, '#080410']]);
  if (!clear) p.stars(200, 6, 560, 2, red ? ['#ffd8d0', '#ff9a8a', '#ffffff'] : 0);
  // 눈 둘레로 말려 들어가는 구름
  var cc = clear ? ['#6f98c8', '#cfe4f2', '#ffffff'] : shut ? ['#0f1a44', '#33488c', '#7c90c8'] : ['#1c0418', '#5c0f26', '#e0503c'];
  p.soft(function (g) {
    glow(g, 0, 330, far ? 260 : 520, clear ? '#fff2c8' : shut ? '#6f8fe0' : '#ff2a2a', far ? 0.5 : 0.62); glow(g, 0, 660, 560, clear ? '#ffe2a0' : shut ? '#8c86e0' : '#ff6a3a', 0.6, 130);
    [[p.x0 - 60, -40, 30, 190], [40, p.x1 + 60, 30, 190], [p.x0 - 60, p.x1 + 60, -90, 170]].forEach(function (q, n) { bank(g, n + 3, q[0], q[1], q[2] + 60, q[3], 20, cc, [0, 0.55], 0.7); });
    if (!far) E.forEach(function (e) { g.globalCompositeOperation = 'destination-out'; for (var k = 0; k < 10; k++) { g.globalAlpha = 0.8; g.drawImage(tint('haze', k % 3, '#000000'), e[0] - 118 + r() * 16, e[1] - 214 + r() * 16, 220, 400); } g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; });
    [[p.x0 - 80, -200, 420, 130], [200, p.x1 + 80, 430, 130], [-240, 240, 640, 80]].forEach(function (q, n) { bank(g, n + 13, q[0], q[1], q[2] + 70, q[3], 20, cc, [n === 0 ? 0.4 : n === 1 ? -0.4 : 0, -0.4], 0.8); });
  }, 0.42);
  // 빛살: 두 눈에서 도시로
  if (red) { g.save(); g.globalCompositeOperation = 'lighter'; E.forEach(function (e) { for (var k = 0; k < 9; k++) { var a = lerp(-0.75, 0.75, (k + r() * 0.7) / 9), l = far ? 360 : 620, w = 6 + r() * 30; g.beginPath(); g.moveTo(e[0] - ew * 0.3, e[1] + eh * 0.4); g.lineTo(e[0] + Math.sin(a) * l - w, e[1] + l); g.lineTo(e[0] + Math.sin(a) * l + w, e[1] + l); g.lineTo(e[0] + ew * 0.3, e[1] + eh * 0.4); g.closePath(); g.fillStyle = lin(g, 0, e[1], 0, e[1] + l, ['rgba(255,70,60,.26)', 'rgba(255,60,50,.09)', 'rgba(255,50,40,0)']); g.fill(); } }); g.restore(); }
  // 두 눈
  function eye(g, e, k) { g.save(); g.translate(e[0], e[1]); g.rotate(e[2] * (k ? 1 : 1));
    if (shut) { g.lineCap = 'round'; [[46, 'rgba(160,190,255,.16)'], [30, 'rgba(190,214,255,.2)'], [19, '#0a0e24'], [6, '#e4eeff']].forEach(function (q, n) { g.beginPath(); g.moveTo(-86, -10); g.quadraticCurveTo(0, 88, 86, -10); g.strokeStyle = q[1]; g.lineWidth = q[0]; if (n === 3) { g.globalAlpha = 0.9; g.translate(0, -7); } g.stroke(); }); g.restore(); return; }
    rr(g, -ew, -eh, ew * 2, eh * 2, ew); g.fillStyle = clear ? lin(g, 0, -eh, 0, eh, ['#0e0a18', '#1c1428', '#4a3040']) : lin(g, 0, -eh, 0, eh, ['#8c0016', '#ff1a2e', '#ff5a34']); g.fill(); g.save(); g.clip();
    if (clear) { glow(g, 0, eh, ew * 2.2, '#ff9a6a', 0.55, eh * 0.7); glow(g, 0, eh * 0.2, ew * 1.6, '#6a5a9c', 0.35, eh); }
    else { g.fillStyle = lin(g, 0, -eh, 0, eh, ['rgba(60,0,12,.85)', 'rgba(120,0,20,.4)', 'rgba(255,150,60,.5)']); rr(g, -ew * 0.42, -eh * 0.72, ew * 0.84, eh * 1.5, ew * 0.42); g.fill(); glow(g, 0, eh * 0.75, ew * 1.5, '#ffb050', 0.8, eh * 0.45); }
    if (!far) {      // 눈에 비친 도시와 별
      ridge(g, p, 4, eh * 0.6, 26, 0.02, clear ? '#3a2434' : '#4a0416', clear ? '#5a3a44' : '#a01420', { x0: -ew, x1: ew, bot: eh }); if (!L.old) hanbit(g, k ? -12 : 12, eh * 0.66, 90, { c: clear ? ['#2a1a2c', '#8a6a70', '#ffe0c0'] : ['#3a0410', '#c03028', '#ffd0a0'] });
      if (L.star || (!clear)) for (var i2 = 0; i2 < (L.star ? 34 : 7); i2++) { var x = lerp(-ew * 1.2, ew, r()), y = lerp(-eh * 0.8, eh * 0.55, r()), l = 22 + r() * 46; g.beginPath(); g.moveTo(x, y); g.lineTo(x + l, y - l * 1.25); g.strokeStyle = lin(g, x, y, x + l, y - l * 1.25, ['rgba(255,255,230,.95)', 'rgba(255,210,150,0)']); g.lineWidth = 1.6 + r() * 2.2; g.stroke(); el(g, x, y, 1.8 + r() * 1.6, 1.8 + r() * 1.6, '#ffffff'); } }
    g.restore();
    g.globalAlpha = 0.95; el(g, -ew * 0.3, -eh * 0.6, ew * 0.3, eh * 0.17, '#ffffff', 0.15); if (!far) { g.globalAlpha = 0.6; el(g, ew * 0.42, eh * 0.62, ew * 0.12, eh * 0.07, '#ffffff', 0.15); } g.globalAlpha = 1;
    rr(g, -ew, -eh, ew * 2, eh * 2, ew); g.strokeStyle = clear ? '#0a0612' : '#3a000c'; g.lineWidth = far ? 2.4 : 9; g.stroke(); if (!far) { rr(g, -ew - 7, -eh - 7, ew * 2 + 14, eh * 2 + 14, ew + 7); g.strokeStyle = clear ? 'rgba(255,255,255,.75)' : 'rgba(255,120,90,.8)'; g.lineWidth = 3; g.stroke(); } g.restore(); }
  E.forEach(function (e, k) { if (red) { p.glow(e[0], e[1], far ? 90 : 260, '#ff2030', 0.8, far ? 110 : 340); p.glow(e[0], e[1], far ? 40 : 150, '#ff6a40', 0.55, far ? 60 : 230); } eye(g, e, k); });
  if (red && !far) { g.save(); g.globalCompositeOperation = 'lighter'; E.forEach(function (e) { glow(g, e[0], e[1] + 90, 110, '#ff8a3a', 0.4, 90); }); g.restore(); }
  // 아래: 갑천과 다리, 아주 작은 도시
  ridge(g, p, 8, 690, 52, 0.006, clear ? '#6f94b8' : shut ? '#26346c' : '#5c1226', clear ? '#d8d0b8' : shut ? '#4a5890' : '#e0563c', { fog: 740, rim: clear ? 'rgba(255,255,255,.6)' : shut ? 'rgba(170,190,255,.4)' : 'rgba(255,150,100,.6)' });
  var dk = clear ? '#33506e' : shut ? '#10183c' : '#22061a'; if (!L.old) city(g, 23, p.x0, p.x1, 742, 12, 62, dk, clear ? '#fff6d8' : shut ? '#ffd890' : '#ffb070', { den: 0.3, env: function (u) { return 0.5 + 0.8 * f1(u * 10, 2); } });
  if (!L.old) hanbit(g, 0, 748, 190, { c: clear ? ['#33506e', '#b0c4d0', '#ffffff'] : shut ? ['#10183c', '#44548c', '#cfe0ff'] : ['#1c0414', '#7c1c28', '#ffb080'], win: clear ? '#fff2c0' : '#ffd890' }); if (!L.old) expo(g, 210, 744, 270, { dark: dk, leg: 16, red: clear ? 0 : '#d83a4a', blue: clear ? 0 : shut ? 0 : '#6a4a9c' });
  water(p, 756, clear ? ['#d8ecf0', '#7fb8d0', '#2a5a80', '#0c2038'] : shut ? ['#5868a8', '#26346c', '#0e1638', '#060814'] : ['#ff7a50', '#a01c2c', '#3a0820', '#0a0410'], clear ? ['#ffffff', '#fff0c8', '#5a98b8'] : shut ? ['#b8c8ff', '#0c1434', '#6a7cc0'] : ['#ffb080', '#2a0618', '#ff5a40'], 31);
  if (!shut) E.forEach(function (e) { for (i = 0; i < 40; i++) { var y = 762 + i * 8.6, w = (far ? 10 : 46) * (0.4 + r() * 0.8) * (1 + i * 0.012); g.globalAlpha = (1 - i / 42) * 0.75; el(g, e[0] * (1 + i * 0.004) + (r() - 0.5) * 16, y, w, 1.6 + i * 0.05, clear ? '#fffbe8' : i % 3 ? '#ff4a3a' : '#ffb070'); } }); g.globalAlpha = 1;
  if (clear) { g.save(); g.translate(E[0][0] + 6, 0); (function () { p.glow(E[0][0] + 6, 560, 90, '#dff6ff', 0.7); g.beginPath(); g.moveTo(0, 494); g.bezierCurveTo(10, 526, 27, 544, 27, 570); g.arc(0, 570, 27, 0, PI); g.bezierCurveTo(-27, 544, -10, 526, 0, 494); g.closePath(); g.fillStyle = rad(g, -8, 562, 46, ['#ffffff', '#bfeaff', '#4f9ad0']); g.fill(); g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 2.4; g.stroke(); el(g, -9, 560, 6, 10, '#ffffff', 0.3); line(g, [0, 484, 0, 494], 'rgba(230,250,255,.8)', 3); })(); g.restore(); }
  p.end(clear ? 0.3 : 0.6, clear ? '#0a1838' : '#05040f');
  if (red) p.live('s6-breath', -400, 20, 800, 620, function (g) { E.forEach(function (e) { glow(g, e[0], e[1], far ? 110 : 270, '#ff3030', 0.55, far ? 120 : 330); }); }, '', 0.25);
  p.mist(560, 170, clear ? '#ffffff' : shut ? '#8c9cd8' : '#ff6a50', 0.34, 34); if (!clear) p.twinkle(12, 31, 460, red ? '#ffd0c0' : '#dfe8ff');
};
function water(p, y, st, cols, seed, op) {      // 잔물결 진 강물
  var g = p.g, r = rnd(seed), i, h = p.y1 - y; g.fillStyle = lin(g, 0, y, 0, y + 460, st); g.fillRect(p.x0, y, p.W, h);
  for (i = 0; i < 300; i++) { var t = Math.pow(r(), 1.8), yy = y + 3 + t * Math.min(h, 520), d = 0.3 + t * 3; g.globalAlpha = (op || 0.5) * (0.3 + r() * 0.7); g.fillStyle = cols[i % cols.length]; g.beginPath(); g.ellipse(lerp(p.x0, p.x1, r()), yy, (8 + r() * 26) * d, 0.7 + d * 0.8, 0, 0, PI2); g.fill(); } g.globalAlpha = 1;
}

// ═════════ 4. skyWorlds — 하늘 구멍 너머의 다른 대전. 구멍 속만 바꿔 끼운다 ═════════
//   층(하나만): 없음 거꾸로 선 대전 · sea 까마득한 아래의 섬 (8화) · stations 역 위에 역 열 층 (18화) · ten 눈 내리는 대전 위에 뜬 열 도시 (17화 끝) · night 해 없는 밤 · road 하늘에 층층이 놓인 길 · sand 모래 · day 지지 않는 해
function chunk(g, p, x, y, w, n, o) {      // 떠 있는 땅 한 덩이와 그 위의 도시
  o = o || {}; var c = o.c || '#3a3560', d = mix(c, '#0a0820', 0.55), k = w / 200, i, r = rnd(n + 40), a = [];
  g.save(); g.translate(x, y); g.scale(k, k); if (o.glow) glow(g, 0, -30, 170, o.glow, 0.5, 110);
  a = [-100, 0]; for (i = 1; i < 14; i++) a.push(-100 + i * 14.3, 14 + Math.sin(i / 14 * PI) * (58 + r() * 44) * (i % 2 ? 1 : 0.72)); a.push(100, 0);
  poly(g, a); g.fillStyle = lin(g, 0, 0, 0, 100, [c, d]); g.fill(); for (i = 0; i < 9; i++) line(g, [-80 + i * 20, 6, -72 + i * 18 + r() * 8, 22 + r() * 34], A(d, 0.8), 2);
  g.restore(); city(g, n + 60, x - 92 * k, x + 88 * k, y + 1, 10 * k, (o.h || 62) * k, o.b || mix(c, '#0a0820', 0.3), o.win, { w0: 9 * k, w1: 20 * k, deep: 0.01, den: 0.5, wx: 4.6 * Math.max(0.7, k), wy: 5.6 * Math.max(0.7, k), env: function (u) { return 0.4 + 0.9 * Math.sin(u * PI); } });
  if (o.tower) hanbit(g, x, y + 2, o.tower * k, { c: [mix(c, '#0a0820', 0.4), mix(c, '#ffffff', 0.4), '#fff6e0'], win: o.win }); g.save(); g.translate(x, y); g.scale(k, k); el(g, 0, 1, 101, 5, o.top || mix(c, '#ffffff', 0.35)); g.restore();
}
S6.skyWorlds = function (p, L) {
  var g = p.g, r = rnd(4), i, HX = 0, HY = 318, RX = 292, RY = 236;
  if (L.ten || L.cities || L.snow) return tenCities(p, L);
  if (L.stations) return stations(p, L);
  if (L.sea) return seaBelow(p, L);
  var kind = L.night ? 'night' : L.road ? 'road' : L.sand ? 'sand' : L.day ? 'day' : 'flip';
  p.fill([[0, '#141a4c'], [0.25, '#2f3f8c'], [0.42, '#7a78bc'], [0.54, '#ffb8a0'], [0.6, '#ffe2b0'], [0.64, '#4a4a80'], [1, '#0a0c20']]);
  p.soft(function (g) { glow(g, 0, 700, 560, '#ffce90', 0.7, 130); bank(g, 2, p.x0 - 40, -240, 520, 130, 26, ['#4a4a90', '#a884b8', '#ffd8bc'], [0.35, 0.5], 0.9); bank(g, 3, 240, p.x1 + 40, 540, 130, 26, ['#4a4a90', '#a884b8', '#ffd8bc'], [-0.35, 0.5], 0.9); bank(g, 12, p.x0 - 40, p.x1 + 40, -60, 110, 26, ['#1c2460', '#3c4c98', '#8c94d0'], [0, 0.6], 0.7); }, 0.42);
  // 구멍 가장자리: 유리처럼 깨진 하늘
  function rim(k) { var a = [], n = 34; for (var i = 0; i < n; i++) { var t = i / n * PI2, q = k * (0.9 + 0.2 * h1(i * 3.7) * (i % 2 ? 1 : 0.2)); a.push(HX + Math.cos(t) * RX * q, HY + Math.sin(t) * RY * q); } return a; }
  p.glow(HX, HY, 470, kind === 'night' ? '#6a7cff' : '#7fe8ff', 0.75, 400);
  g.save(); poly(g, rim(1)); g.clip();
  var C = { flip: ['#ffe9b8', '#ff9a78', '#a8508c', '#3a2a78'], night: ['#050614', '#0c1240', '#26307c', '#4a5cb0'], road: ['#e8f6ff', '#8fd0f4', '#4a7cd0', '#28388c'], sand: ['#5a2f5c', '#c8644c', '#ffb060', '#ffe6a0'], day: ['#ffffff', '#fff0a0', '#ffc850', '#ff9a4a'] }[kind];
  g.fillStyle = lin(g, 0, HY - RY, 0, HY + RY, C); g.fillRect(HX - 340, HY - 280, 680, 560);
  if (kind === 'flip') {
    glow(g, 90, HY + 60, 300, '#ffd8a0', 0.9, 190); el(g, 96, HY + 74, 34, 34, '#fff4cc'); for (i = 0; i < 26; i++) { var s0 = 30 + r() * 46, yy0 = HY + 96 + r() * 130; g.globalAlpha = 0.5; g.drawImage(tint('puff', i % 3, i % 3 ? '#ffd0b0' : '#b0609c'), -320 + r() * 640 - s0, yy0 - s0 * 0.5, s0 * 2.4, s0); } g.globalAlpha = 1; g.save(); g.translate(0, 142); g.scale(1, -1); g.translate(0, -0);
    ridge(g, p, 6, -36, 70, 0.007, '#b05a80', '#e88a78', { bot: 200, fog: 40 }); ridge(g, p, 17, 0, 50, 0.011, '#7a3a70', '#a8586c', { bot: 200, fog: 40 });
    city(g, 71, -330, 330, 6, 24, 120, '#3c1c50', '#ffe6a0', { den: 0.5, deep: 200, env: function (u) { return Math.abs(u - 0.42) < 0.08 ? 0.3 : 0.6 + 0.7 * f1(u * 9, 2); } }); hanbit(g, -54, 8, 300, { c: ['#4a2458', '#c07a88', '#fff0c8'], win: '#ffefb0', beacon: '#ff5a4a' }); expo(g, 158, 6, 300, { dark: '#34184a', leg: 20 }); g.restore();
    for (i = 0; i < 90; i++) { g.globalAlpha = 0.6; el(g, -300 + r() * 600, 96 + r() * 44, 6 + r() * 20, 1, i % 2 ? '#ffe9c0' : '#7a3a70'); } g.globalAlpha = 1; [[-160, 330, 0.5], [110, 360, 0.4]].forEach(function (q) { boat(g, q[0], q[1], q[2], PI, '#6a3a5a'); });
  } else if (kind === 'night') { for (i = 0; i < 130; i++) { g.globalAlpha = 0.3 + r() * 0.7; el(g, -300 + r() * 600, 80 + r() * 320, 0.8 + r() * 1.6, 0.8 + r() * 1.6, '#dfe8ff'); } g.globalAlpha = 1; ridge(g, p, 6, 470, 80, 0.008, '#121848', '#26307c', { bot: 600 }); city(g, 71, -330, 330, 512, 20, 110, '#070a24', '#ffcf80', { den: 0.12 }); hanbit(g, 40, 514, 280, { c: ['#070a24', '#2c3878', '#b8c8ff'] }); }
  else if (kind === 'road') { for (i = 0; i < 6; i++) { var y = 130 + i * 66; g.save(); g.globalAlpha = 0.95; curve(g, [-330, y + 40, -110, y - 26, 120, y + 30, 340, y - 30], '#2c4a94', 15 + i * 2.4); curve(g, [-330, y + 36, -110, y - 30, 120, y + 26, 340, y - 34], '#dff2ff', 4); for (var j = 0; j < 14; j++) el(g, -300 + j * 46, y + 6 + Math.sin(j * 0.9 + i) * 18, 3.6, 2.6, '#fff0a0'); g.restore(); } city(g, 71, -330, 330, 560, 60, 260, '#28408c', '#e8f8ff', { den: 0.4, w0: 24, w1: 40 }); }
  else if (kind === 'sand') { glow(g, 120, 260, 180, '#fff0c0', 0.9); el(g, 120, 260, 44, 44, '#fff6d8'); ridge(g, p, 5, 450, 120, 0.006, '#e88a4c', '#ffc070', { bot: 600 }); hanbit(g, -90, 520, 210, { c: ['#6a3040', '#c87850', '#ffe0a0'] }); ridge(g, p, 9, 500, 90, 0.008, '#a84c3c', '#e88a4c', { bot: 600 }); }
  else { glow(g, 0, 300, 330, '#ffffff', 1); el(g, 0, 290, 80, 80, '#ffffff'); ridge(g, p, 6, 480, 60, 0.008, '#f0a050', '#ffd880', { bot: 600 }); city(g, 71, -330, 330, 524, 20, 110, '#c87840', null, {}); hanbit(g, -120, 526, 250, { c: ['#a85c34', '#f0b868', '#ffffff'] }); }
  g.restore();
  // 깨진 하늘 조각
  p.cut(function (g) { for (i = 0; i < 46; i++) { var t = i / 46 * PI2 + r() * 0.1, q = 1 + r() * 0.34, x = HX + Math.cos(t) * RX * q, y = HY + Math.sin(t) * RY * q, s = 7 + r() * 24 * (1.5 - q); g.save(); g.translate(x, y); g.rotate(r() * 6); g.globalAlpha = 0.95; pfill(g, [-s, -s * 0.4, s * 0.5, -s, s, s * 0.3, -s * 0.2, s * 0.8], ['#4a5cb0', '#8c94d8', '#34428c', '#c8b0d8'][i % 4]); g.restore(); } }, { rim: [[1.4, 1.4, '#ffffff', 0.95]], box: [-400, 20, 800, 620] });
  g.save(); g.globalCompositeOperation = 'lighter'; [[14, 0.14], [5, 0.4], [1.8, 1]].forEach(function (q) { poly(g, rim(1.004)); g.strokeStyle = A('#d8fbff', q[1]); g.lineWidth = q[0]; g.lineJoin = 'miter'; g.stroke(); }); for (i = 0; i < 13; i++) { var t2 = i / 13 * PI2 + 0.2, a = [HX + Math.cos(t2) * RX, HY + Math.sin(t2) * RY]; for (var j2 = 1; j2 < 4; j2++) a.push(HX + Math.cos(t2 + (r() - 0.5) * 0.12) * RX * (1 + j2 * 0.14), HY + Math.sin(t2 + (r() - 0.5) * 0.12) * RY * (1 + j2 * 0.14)); line(g, a, 'rgba(220,250,255,.65)', 1.5); } g.restore();
  // 우리 대전: 능선, 불빛, 올려다보는 이들
  ridge(g, p, 11, 706, 56, 0.006, '#4c5494', '#d89aa8', { fog: 760, rim: 'rgba(255,240,220,.6)' }); city(g, 33, p.x0, p.x1, 752, 10, 56, '#2a2c60', '#ffe0a0', { den: 0.36, env: function (u) { return 0.5 + 0.8 * f1(u * 9, 2); } }); hanbit(g, 214, 758, 180, { c: ['#23265a', '#7c84b8', '#fff0dc'], win: '#ffe6a8' });
  p.glow(0, 780, 420, '#9fe0ff', 0.35, 60); hill(p, 806, ['#1c2048', '#0a0c20'], 18); [[-70, 62, 0], [-20, 74, 1], [38, 60, 2], [84, 70, 3], [122, 46, 4]].forEach(function (q) { folk(g, q[0], ridgeAt(18, 806, 30, 0.004, q[0]) + 6, q[1], { c: '#0c0e26', cape: q[2] % 2 ? '#141838' : 0, wind: 1, flag: q[2] === 1 ? '#dfe4f4' : 0, arms: q[2] === 2 ? 1.6 : q[2] === 4 ? 1.8 : 0.1, dir: q[2] === 2 ? 1 : 1 }); });
  p.end(0.45); p.live('s6-breath', -400, -100, 800, 840, function (g) { glow(g, HX, HY, 400, '#8fe8ff', 0.4, 340); }, '', 0.2); p.twinkle(8, 5, 200); p.mist(470, 150, '#ffe0d0', 0.3, 40);
};
function hill(p, y, st, seed, amp) { ridge(p.g, p, seed, y, amp || 30, 0.004, st[0], st[1], { tree: 5, fog: y + 240 }); }
function snow(p, n, seed) { [0, 1].forEach(function (k) { p.live('s6-snow' + k, p.x0, p.y0 - 60, p.W, p.H + 60, function (g) { var r = rnd(seed + k); for (var i = 0; i < n; i++) { g.globalAlpha = 0.4 + r() * 0.6; el(g, lerp(p.x0, p.x1, r()), lerp(p.y0 - 60, p.y1, r()), 1 + r() * 2.4 + k, 1 + r() * 2.4 + k, '#ffffff'); } }, '', 0.6); }); }
function tenCities(p, L) {      // 눈 내리는 대전 위의 열 도시
  var g = p.g, i, C = [['#c8a040', '#ffe6a0'], ['#26306c', '#ffd890'], ['#7a5a44', '#ffcf90'], ['#4a88c8', '#ffffff'], ['#3f7a50', '#fff0b0'], ['#7a5aa8', '#ffe0ff'], ['#8c5a40', '#ffc870'], ['#2f7f8c', '#d0fff8'], ['#d89a50', null], ['#ffc860', '#ffffff']];
  p.fill([[0, '#0c1238'], [0.24, '#26387c'], [0.44, '#6a80b8'], [0.55, '#c8cfe8'], [0.62, '#e8ecf6'], [0.66, '#8a98c0'], [1, '#141c3c']]);
  p.soft(function (g) { glow(g, 0, 330, 520, '#b8d0ff', 0.45, 420); bank(g, 3, p.x0 - 40, p.x1 + 40, 40, 150, 40, ['#1c2a60', '#4a60a0', '#a8bce0'], [0, 0.55], 0.8); bank(g, 5, p.x0 - 40, p.x1 + 40, 600, 80, 30, ['#7a8cc0', '#c0cce8', '#ffffff'], [0, -0.5], 0.7); }, 0.42);
  var at = [[-236, 130, 118], [0, 96, 128], [238, 138, 116], [-124, 226, 150], [128, 236, 146], [-262, 330, 148], [4, 352, 178], [262, 344, 150], [-150, 476, 200], [160, 486, 196]];
  at.forEach(function (q, n) { var far = 1 - q[1] / 560; chunk(g, p, q[0], q[1], q[2], n, { c: mix(C[n][0], '#5a70a8', far * 0.55), win: C[n][1], glow: RING[n], top: '#f0f6ff', tower: n === 8 ? 0 : 118, h: 60 }); });
  ridge(g, p, 8, 700, 60, 0.006, '#aab8d8', '#f4f7ff', { fog: 760, rim: '#ffffff', rw: 2.4 }); city(g, 37, p.x0, p.x1, 754, 12, 60, '#4a5a8c', '#ffe0a0', { den: 0.34, env: function (u) { return 0.5 + 0.8 * f1(u * 9, 2); } }); hanbit(g, -210, 758, 190, { c: ['#3a4a7c', '#a8b8d8', '#ffffff'], win: '#ffe6a8' }); expo(g, 170, 756, 280, { dark: '#33406c', leg: 14 });
  water(p, 770, ['#dfe8f8', '#8fa4d0', '#3a4c84', '#101838'], ['#ffffff', '#5a70a8', '#c8d8f8'], 8); hill(p, 846, ['#dfe6f6', '#33406c'], 25, 34); [[-60, 66], [-16, 78], [40, 64]].forEach(function (q, n) { folk(g, q[0], ridgeAt(25, 846, 34, 0.004, q[0]) + 6, q[1], { c: '#1c2448', cape: n === 1 ? '#26305c' : 0, flag: n === 1 ? '#f4f6ff' : 0, wind: 1 }); });
  p.end(0.4, '#0a1030'); snow(p, 90, 5); p.mist(560, 130, '#ffffff', 0.35, 44);
}
function stations(p, L) {      // 역 위에 역, 열 층
  var g = p.g, r = rnd(6), i; p.fill([[0, '#0a0c2c'], [0.3, '#232a68'], [0.5, '#6a5a98'], [0.6, '#f0a088'], [0.66, '#4a3a68'], [1, '#0a0918']]); p.stars(170, 8, 420, 2);
  p.soft(function (g) { glow(g, 0, 300, 420, '#ffca80', 0.4, 480); bank(g, 3, p.x0 - 40, -210, 560, 120, 24, ['#2f2c68', '#8a6a9c', '#ffc8a4'], [0.4, 0.3], 1); bank(g, 5, 210, p.x1 + 40, 520, 120, 24, ['#2f2c68', '#8a6a9c', '#ffc8a4'], [-0.4, 0.3], 1); }, 0.42);
  for (i = 9; i >= 0; i--) { var q = i / 9, y = 706 - i * 58 - Math.pow(q, 1.4) * 40 + q * 20, w = lerp(560, 190, Math.pow(q, 0.72)), h = lerp(60, 26, q), x = Math.sin(i * 1.9) * 40 * (0.4 + q), c = mix(mix('#4a3a5c', RING[i], 0.24), '#3a4088', q * 0.45), up = i % 2;
    g.save(); g.translate(x, y); glow(g, 0, -h * 0.5, w * 0.62, '#ffb860', 0.4, h * 1.5);
    part(g, function (g) { g.beginPath(); g.moveTo(-w * 0.56, 0); g.lineTo(w * 0.56, 0); g.lineTo(w * 0.47, h * 0.24); g.lineTo(-w * 0.47, h * 0.24); g.closePath(); }, mix(c, '#0a0820', 0.35), { sd: 2, hl: 1.4, ln: 0 }); g.fillStyle = c; g.fillRect(-w * 0.42, -h * 0.72, w * 0.84, h * 0.74); g.fillStyle = '#ffe0a0'; for (var j = 0; j < 15; j++) { var ww = w * 0.036; rr(g, -w * 0.4 + j * w * 0.0535, -h * 0.56, ww, h * 0.5, ww / 2); g.fill(); }
    pfill(g, [-w * 0.47, -h * 0.7, -w * 0.36, -h * 1.04, w * 0.36, -h * 1.04, w * 0.47, -h * 0.7], mix(c, '#ffffff', 0.14)); line(g, [-w * 0.47, -h * 0.7, w * 0.47, -h * 0.7], mix(c, '#fff0d0', 0.55), 1.6); part(g, function (g) { g.beginPath(); g.rect(-h * 0.2, -h * 1.62, h * 0.4, h * 0.95); }, mix(c, '#ffffff', 0.1), { sd: 2, hl: 1, ln: 0 }); pfill(g, [-h * 0.28, -h * 1.6, 0, -h * 1.95, h * 0.28, -h * 1.6], mix(c, '#0a0820', 0.3)); el(g, 0, -h * 1.36, h * 0.145, h * 0.145, '#fff4d0'); line(g, [0, -h * 1.36, 0, -h * 1.45], '#3a2a40', 1.2); line(g, [0, -h * 1.36, h * 0.07, -h * 1.33], '#3a2a40', 1.2);
    g.save(); g.translate(up ? -w * 0.8 : w * 0.34, h * 0.0); g.scale(up ? 1 : 1, 1); var tk = w / 560; for (j = 0; j < 4; j++) { rr(g, j * 58 * tk, -20 * tk - 2, 54 * tk, 20 * tk, 3); g.fillStyle = mix(c, '#0a0820', 0.5); g.fill(); g.fillStyle = '#fff0b8'; for (var m = 0; m < 5; m++) g.fillRect((6 + j * 58 + m * 9.4) * tk, -15 * tk - 2, 6 * tk, 7 * tk); } g.restore(); g.restore(); }
  city(g, 39, p.x0, p.x1, 752, 8, 44, '#1c1838', '#ffd890', { den: 0.34 }); hill(p, 800, ['#16132c', '#0a0918'], 19); [[-50, 62], [0, 74], [48, 60], [92, 44]].forEach(function (q, n) { folk(g, q[0], ridgeAt(19, 800, 30, 0.004, q[0]) + 6, q[1], { c: '#0a0818', flag: n === 1 ? '#e8e4f4' : 0, cape: n === 1 ? '#16122c' : 0, wind: 1, arms: n === 2 ? 1.4 : 0.1 }); });
  p.end(0.5); p.twinkle(12, 9, 380); p.mist(480, 140, '#ffc8a8', 0.32, 40);
}
function seaBelow(p, L) {      // 구름 끝에서 내려다본 바다와 외딴 섬, 떨어지는 고리
  var g = p.g, r = rnd(6), i; p.fill([[0, '#bfe8f4'], [0.2, '#5fb8d8'], [0.42, '#1f7fb0'], [0.66, '#0f4c84'], [1, '#081c3c']]);
  p.soft(function (g) { glow(g, 40, 420, 420, '#7fe8e8', 0.5, 300); for (i = 0; i < 40; i++) { var s = 40 + r() * 90; g.globalAlpha = 0.16; g.drawImage(tint('haze', i % 3, i % 2 ? '#0a3c74' : '#8ff0f0'), lerp(p.x0, p.x1, r()) - s, lerp(60, 800, r()) - s * 0.4, s * 2, s * 0.8); } }, 0.3);
  for (i = 0; i < 420; i++) { var t = r(), y = lerp(40, 900, t); g.globalAlpha = 0.15 + r() * 0.45; el(g, lerp(p.x0, p.x1, r()), y, 3 + r() * 12, 0.7 + r() * 0.8, i % 3 ? '#d8fbff' : '#0a4478'); } g.globalAlpha = 1;
  // 섬: 산꼭대기 하나만 남았다
  g.save(); g.translate(40, 470); [[120, 58, 'rgba(160,250,240,.35)'], [98, 45, 'rgba(220,255,240,.6)'], [84, 37, '#f4e2b0']].forEach(function (q) { blob(g, [-q[0], 4, -q[0] * 0.6, -q[1] * 0.8, q[0] * 0.1, -q[1], q[0] * 0.8, -q[1] * 0.6, q[0], q[1] * 0.2, q[0] * 0.5, q[1], -q[0] * 0.4, q[1] * 0.9], q[2]); });
  blob(g, [-66, 2, -40, -26, 6, -34, 56, -20, 66, 6, 30, 22, -30, 22], '#5fa85a'); blob(g, [-44, -6, -16, -46, 14, -58, 40, -28, 46, 0, 6, 8, -30, 6], '#3f8450'); blob(g, [-16, -30, 4, -58, 20, -56, 32, -30, 12, -20], '#7cc070'); for (i = 0; i < 26; i++) el(g, -50 + r() * 100, -20 + r() * 34, 4, 5, ['#2f6a44', '#4c9458'][i % 2]); [[-20, 10], [2, 14], [22, 8]].forEach(function (q) { g.fillStyle = '#fff0d8'; g.fillRect(q[0], q[1] - 6, 9, 7); pfill(g, [q[0] - 2, q[1] - 6, q[0] + 4.5, q[1] - 12, q[0] + 11, q[1] - 6], '#c8584a'); }); pfill(g, [-70, -4, -66, -18, -62, -4], '#8a8078'); g.restore();
  curve(g, [-120, 520, -60, 540, 10, 530], 'rgba(255,255,255,.7)', 2); boat(g, -126, 516, 0.36, 0, '#e8e4dc');
  g.save(); g.globalCompositeOperation = 'lighter'; var tr = [-210, 60, -130, 150, -66, 230]; [[34, 0.12], [16, 0.25], [5, 0.8]].forEach(function (q) { curve(g, tr, A('#fff0b0', q[1]), q[0]); }); g.restore(); p.glow(-66, 236, 130, '#ffe9a0', 0.9); g.save(); g.translate(-66, 236); g.rotate(-0.5); el(g, 0, 0, 42, 25); g.strokeStyle = '#a87820'; g.lineWidth = 13; g.stroke(); g.strokeStyle = '#ffe08a'; g.lineWidth = 9; g.stroke(); el(g, 0, -2, 42, 25); g.strokeStyle = '#fffbe0'; g.lineWidth = 3; g.stroke(); g.restore(); spark(g, -100, 220, 58, '#ffffff', 1);
  // 새 두엇과, 가장자리를 두른 구름
  [[120, 330, 13], [152, 316, 9], [92, 350, 8]].forEach(function (q) { bird(g, q[0], q[1], q[2], '#ffffff'); });
  p.soft(function (g) { var c = ['#8fb8d8', '#e0f0fa', '#ffffff']; bank(g, 4, p.x0 - 60, p.x1 + 60, -20, 150, 40, c, [0, -0.4], 0.7); bank(g, 6, p.x0 - 60, -230, 640, 170, 34, c, [0.3, -0.5], 1.6); bank(g, 7, 240, p.x1 + 60, 660, 170, 34, c, [-0.3, -0.5], 1.6); bank(g, 9, p.x0 - 60, p.x1 + 60, 880, 130, 34, c, [0, -0.5], 0.8); }, 0.42);
  boatUnder(g, 226, 118, 0.9); p.end(0.35, '#06183a'); p.live('s6-tw0', -140, 160, 150, 150, function (g) { spark(g, -66, 236, 70, '#fff8d8', 1); }); p.mist(300, 200, '#ffffff', 0.3, 38);
}
function boatUnder(g, x, y, k) { g.save(); g.translate(x, y); g.rotate(-0.12); g.scale(k, k); part(g, function (g) { g.beginPath(); g.moveTo(-86, -10); g.quadraticCurveTo(0, 6, 92, -20); g.quadraticCurveTo(78, 34, 34, 42); g.lineTo(-44, 42); g.quadraticCurveTo(-78, 30, -86, -10); g.closePath(); }, '#d8503c', { sd: 9, hl: 3, ln: 2.6 }); g.fillStyle = '#fff4e0'; g.fillRect(-58, 10, 116, 6); part(g, function (g) { rr(g, -40, -46, 56, 38, 5); }, '#fff0d8', { sd: 6, ln: 2.4 }); [-30, -12, 4].forEach(function (q) { g.fillStyle = '#4a90b8'; g.fillRect(q, -38, 11, 12); }); part(g, function (g) { rr(g, -26, -74, 17, 30, 3); }, '#4a4a5c', { sd: 4, ln: 2.2 }); [[-14, -90, 13], [2, -108, 18], [26, -128, 25]].forEach(function (q) { el(g, q[0], q[1], q[2], q[2] * 0.85, 'rgba(255,255,255,.8)'); }); g.restore(); }

// ═════════ 5. giantWalk — 산을 지고 걸어오는 거인 ═════════
//   층: claw 산이 발을 들었다. 닭의 발 (5화) · market 장 보던 거인들이 멈춰 섰다 (23화)
function tree(g, x, y, s, c, c2) { g.fillStyle = c; [[0, 1], [0.34, 0.78], [0.66, 0.54]].forEach(function (q) { pfill(g, [x - s * 0.34 * q[1], y - s * q[0], x, y - s * (q[0] + 0.55), x + s * 0.34 * q[1], y - s * q[0]], q[0] > 0.5 ? c2 || c : c); }); }
function mount(g, w, h, seed, c, o) {      // 산 한 덩이 (밑변 가운데가 0,0)
  o = o || {}; var i, a = [], n = 40, H = function (u) { return h * Math.pow(Math.sin(clamp(u, 0, 1) * PI), 0.8) * (0.62 + 0.62 * f1(u * 4.2 + seed, 4)); }; for (i = 0; i <= n; i++) a.push(-w / 2 + w * i / n, -H(i / n)); g.beginPath(); g.moveTo(-w / 2, 0); for (i = 0; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.quadraticCurveTo(w * 0.2, h * 0.16, 0, h * 0.12); g.quadraticCurveTo(-w * 0.3, h * 0.12, -w / 2, 0); g.closePath(); g.fillStyle = lin(g, -w / 2, -h, w / 2, 0, [mix(c, '#ffffff', 0.18), c, mix(c, '#1a1440', 0.5)]); g.fill();
  g.save(); g.clip(); var r = rnd(seed + 7); for (i = 0; i < 9; i++) { var u = 0.1 + r() * 0.8; pfill(g, [-w / 2 + w * u, -H(u), -w / 2 + w * u + w * 0.05, -H(u) + h * 0.3, -w / 2 + w * u + w * 0.17, 0, -w / 2 + w * u + w * 0.26, 0, -w / 2 + w * u + w * 0.1, -H(u) + h * 0.28], A('#1a1440', 0.2)); } g.restore();
  for (i = 0; i < (o.trees || 60); i++) { u = 0.04 + r() * 0.92; var d = Math.pow(r(), 1.5) * 0.85, x = -w / 2 + w * u, y = -H(u) * (1 - d) + 2; tree(g, x, y, h * (0.07 + r() * 0.05), mix(c, '#0c1a30', 0.3 + r() * 0.25), mix(c, '#fff0b0', 0.2)); }
  return H;
}
function jige(g, x, y, k, o) {      // 지게에 산을 진 거인. (x, y) 발밑, 키 약 430. 짐은 등 뒤에서 머리 위로 솟는다
  o = o || {}; var S = o.skin || '#d09a74', C = o.cloth || '#e4d8b8', W = '#7a4c30', st = o.step == null ? 1 : o.step, Hc = o.hair || '#33242c'; g.save(); g.translate(x, y); g.scale(k, k);
  [[-54, -150, -46, -500], [54, -150, 46, -500]].forEach(function (q) { line(g, q, '#1a1018', 20); line(g, q, W, 14); }); [-1, 1].forEach(function (s) { line(g, [s * 40, -268, s * 168, -330], '#1a1018', 20); line(g, [s * 40, -268, s * 168, -330], '#94603a', 13); });
  g.save(); g.translate(0, -322); g.rotate(0.02); if (o.load) o.load(g); g.restore();
  // 다리
  [[-1, st], [1, -st]].forEach(function (q) { var s = q[0], u = q[1] > 0 ? 26 * q[1] : 0; part(g, function (g) { blob(g, [s * 8, -176, s * 78, -172, s * 84, -96, s * 68, -34 - u, s * 24, -34 - u, s * 12, -90]); }, C, { sd: 14, hl: 3, ln: 3 }); part(g, function (g) { blob(g, [s * 24, -48 - u, s * 68, -48 - u, s * 66, -16 - u, s * 28, -14 - u]); }, S, { sd: 8, ln: 3 }); part(g, function (g) { blob(g, [s * 16, -2 - u, s * 22, -26 - u, s * 62, -28 - u, s * 88, -4 - u, s * 52, 6 - u]); }, '#c8a464', { sd: 7, hl: 2, ln: 3 }); for (var j = 0; j < 4; j++) line(g, [s * (28 + j * 13), -24 - u, s * (30 + j * 14), -2 - u], '#7a5a30', 2.2); });
  // 몸: 풀어 헤친 저고리
  part(g, function (g) { blob(g, [-98, -286, -62, -326, 0, -334, 62, -326, 98, -286, 94, -210, 82, -156, 0, -144, -82, -156, -94, -210]); }, C, { sd: 20, hl: 4, ln: 3.2 }); part(g, function (g) { poly(g, [-30, -330, 30, -330, 8, -236, -8, -236]); }, S, { sd: 7, hl: 0, ln: 2.6 }); part(g, function (g) { rr(g, -88, -200, 176, 24, 9); }, '#a8443c', { sd: 6, ln: 2.8 }); pfill(g, [10, -190, 40, -186, 32, -128, 18, -132], '#8c342e');
  [-1, 1].forEach(function (s) { line(g, [s * 60, -322, s * 66, -206], '#1a1018', 19); line(g, [s * 60, -322, s * 66, -206], '#b8843c', 13); });      // 멜빵
  // 머리: 상투와 흰 수건, 순한 얼굴
  part(g, function (g) { rr(g, -14, -478, 28, 34, 12); }, Hc, { sd: 5, ln: 3 }); part(g, function (g) { g.beginPath(); g.ellipse(0, -392, 62, 60, 0, 0, PI2); }, Hc, { sd: 12, hl: 3, ln: 3.2 });
  [-1, 1].forEach(function (s) { part(g, function (g) { g.beginPath(); g.ellipse(s * 60, -380, 11, 15, 0, 0, PI2); }, S, { sd: 4, ln: 2.8 }); });
  part(g, function (g) { blob(g, [-55, -396, -40, -426, 0, -432, 40, -426, 55, -396, 50, -352, 26, -330, 0, -326, -26, -330, -50, -352]); }, S, { sd: 11, hl: 3, ln: 3 }); part(g, function (g) { g.beginPath(); g.moveTo(-62, -412); g.quadraticCurveTo(0, -438, 62, -412); g.lineTo(60, -394); g.quadraticCurveTo(0, -420, -60, -394); g.closePath(); }, '#f6efdc', { sd: 4, ln: 2.8 }); pfill(g, [56, -410, 98, -396, 88, -378, 58, -396], '#f6efdc');
  [-1, 1].forEach(function (s) { if (o.still) { g.beginPath(); g.arc(s * 22, -382, 8, 0.2, PI - 0.2); g.strokeStyle = '#2a1a22'; g.lineWidth = 4; g.lineCap = 'round'; g.stroke(); } else { el(g, s * 22, -380, 6.4, 8.4, '#2a1a22'); el(g, s * 22 - 2, -383, 2.2, 2.6, '#ffffff'); } line(g, [s * 34, -400, s * 12, -396], '#33242c', 5); g.globalAlpha = 0.4; el(g, s * 36, -360, 11, 7, '#e8604a'); g.globalAlpha = 1; });
  part(g, function (g) { g.beginPath(); g.ellipse(0, -368, 10, 8, 0, 0, PI2); }, mix(S, '#c8604a', 0.25), { sd: 3, ln: 2.2 }); g.beginPath(); g.arc(0, -354, 13, 0.25, PI - 0.25); g.strokeStyle = '#2a1a22'; g.lineWidth = 3.6; g.stroke();
  // 팔: 멜빵을 쥐었다
  [-1, 1].forEach(function (s) { part(g, function (g) { blob(g, [s * 74, -320, s * 116, -304, s * 136, -250, s * 116, -208, s * 88, -222, s * 78, -276]); }, C, { sd: 13, hl: 3, ln: 3 }); part(g, function (g) { blob(g, [s * 100, -238, s * 124, -226, s * 100, -206, s * 78, -216, s * 80, -244]); }, S, { sd: 7, ln: 3 }); part(g, function (g) { blob(g, [s * 46, -252, s * 66, -264, s * 88, -252, s * 90, -226, s * 68, -214, s * 46, -226]); }, S, { sd: 8, hl: 2, ln: 3 }); [0, 1, 2].forEach(function (j) { line(g, [s * 48, -246 + j * 10, s * 62, -246 + j * 10], '#7a4a38', 2.4); }); });
  g.restore();
}
function mountainLoad(g) {      // 산꼭대기의 집 한 채와 밭, 빨랫줄의 이불
  var H = mount(g, 470, 290, 3.3, '#4f9468', { trees: 90 }), top = [-20, -218]; for (var i = 0; i < 26; i++) curve(g, [-170 + i * 14, 6 + Math.sin(i) * 6, -172 + i * 14, 26, -168 + i * 14 + Math.sin(i * 2) * 8, 40 + (i * 7 % 5) * 8], '#5a3c34', 3);
  g.save(); g.translate(top[0], top[1]); el(g, 0, 6, 104, 20, '#8fbf5c'); for (i = 0; i < 6; i++) curve(g, [30 + i * 10, -6 + i * 1.6, 44 + i * 9, 4, 40 + i * 10, 14], i % 2 ? '#7a5a34' : '#5f9a44', 3.4);
  part(g, function (g) { rr(g, -46, -36, 60, 40, 2); }, '#f0dcb4', { sd: 7, ln: 2.6 }); g.fillStyle = '#6a3f2a'; g.fillRect(-30, -24, 13, 27); g.fillStyle = '#ffd070'; g.fillRect(-8, -24, 13, 12); part(g, function (g) { g.beginPath(); g.moveTo(-60, -32); g.quadraticCurveTo(-46, -66, -16, -68); g.quadraticCurveTo(16, -66, 28, -32); g.quadraticCurveTo(-16, -42, -60, -32); g.closePath(); }, '#d8ac58', { sd: 8, hl: 3, ln: 2.6 }); [[-16, -80, 6], [-8, -96, 9], [6, -116, 12]].forEach(function (q) { el(g, q[0], q[1], q[2], q[2], 'rgba(255,255,255,.75)'); });
  line(g, [34, 2, 34, -56], '#5a3a28', 4); line(g, [120, 8, 120, -46], '#5a3a28', 4); curve(g, [34, -54, 78, -42, 120, -44], '#f4ecd8', 2); [['#f0b84c', 40, 26], ['#fff4e4', 68, 24], ['#e8889c', 94, 22]].forEach(function (q, j) { part(g, function (g) { g.beginPath(); g.moveTo(q[1], -50 + j * 2); g.lineTo(q[1] + q[2], -46 + j); g.bezierCurveTo(q[1] + q[2] + 12, -30, q[1] + q[2] + 4, -18, q[1] + q[2] + 16, -8 + j * 3); g.bezierCurveTo(q[1] + 14, -14, q[1] + 10, -6, q[1] + 6, -12); g.closePath(); }, q[0], { sd: 5, hl: 2, ln: 2.2 }); }); g.restore();
}
S6.giantWalk = function (p, L) {
  var g = p.g, r = rnd(9), i;
  if (L.claw) return claw(p, L); if (L.market) return market(p, L);
  p.fill([[0, '#2f6ab8'], [0.2, '#6aaee0'], [0.4, '#c4e2ee'], [0.55, '#fff0cc'], [0.62, '#c8d8c0'], [1, '#1c3044']]);
  p.soft(function (g) { glow(g, 150, 250, 420, '#fff4cc', 0.7); bank(g, 2, p.x0 - 40, p.x1 + 40, 120, 120, 30, ['#7aa8d0', '#d0e6f4', '#ffffff'], [0.3, -0.4], 0.7); bank(g, 4, p.x0 - 40, -150, 470, 110, 22, ['#88b0d0', '#dcebf2', '#fffaf0'], [0.4, -0.4], 1); bank(g, 5, 170, p.x1 + 40, 490, 110, 22, ['#88b0d0', '#dcebf2', '#fffaf0'], [0.2, -0.4], 1); }, 0.42);
  ridge(g, p, 6, 640, 60, 0.006, '#8fb4c8', '#e0e4d0', { fog: 700 }); city(g, 41, p.x0, p.x1, 690, 8, 44, '#8ca4b8', null, {});
  // 거인: 하늘을 가린다. 발밑의 공원은 아주 작다
  p.glow(0, 330, 420, '#ffffff', 0.35);
  p.cut(function (g) { jige(g, -6, 790, 0.98, { load: mountainLoad, step: 1 }); }, { box: [-330, 40, 660, 770], rim: [[-4, 4, '#fff6d8', 0.75]], lit: function (g) { g.fillStyle = lin(g, 0, 420, 0, 800, ['rgba(255,244,214,0)', 'rgba(206,216,200,.62)']); g.fillRect(-300, 400, 600, 400); } });
  p.soft(function (g) { for (i = 0; i < 40; i++) { var s = 34 + r() * 60, x = (r() - 0.5) * 460; g.globalAlpha = 0.6; g.drawImage(tint('puff', i % 3, i % 2 ? '#f4ead4' : '#cfc4a8'), x - s, 770 - s * 0.7 + r() * 20, s * 2, s * 1.1); } }, 0.42);
  hanbit(g, -252, 790, 200, { c: ['#4a6078', '#b8c8d0', '#ffffff'], win: '#4a90b8' }); expo(g, 236, 786, 220, { dark: '#4a6078', leg: 14 });
  ridge(g, p, 14, 806, 26, 0.01, '#5f9458', '#2c5048', { tree: 9, fog: 900 }); for (i = 0; i < 16; i++) tree(g, lerp(p.x0, p.x1, (i + r()) / 16), 822 + r() * 14, 34 + r() * 20, '#2f6448', '#5f9c5c');
  [[-60, 40], [-28, 36], [70, 42], [104, 34], [16, 38]].forEach(function (q, n) { folk(g, q[0], 846 + n % 2 * 8, q[1], { c: ['#c84a4a', '#33508c', '#e8a040', '#3a3a5c', '#5a8c5a'][n], hair: '#2a2030', arms: n % 2 ? 1.8 : 1.2, step: 1.3, dir: n > 2 ? -1 : 1 }); });
  p.end(0.34, '#0c2440'); p.mist(520, 170, '#ffffff', 0.4, 36); p.live('s6-dust', -300, 700, 600, 130, function (g) { for (i = 0; i < 12; i++) { var s = 40 + r() * 40; g.globalAlpha = 0.5; g.drawImage(tint('puff', i % 3, '#fff6e0'), (r() - 0.5) * 420 - s, 770 - s * 0.6, s * 2, s); } }, '', 0.4);
};
function claw(p, L) {      // 계족산이 발을 들었다
  var g = p.g, r = rnd(5), i; p.fill([[0, '#1c1c50'], [0.2, '#4a3f88'], [0.38, '#b0709c'], [0.52, '#ffb48c'], [0.6, '#ffe6b4'], [0.65, '#8c7c98'], [1, '#101428']]);
  p.soft(function (g) { glow(g, -120, 640, 460, '#ffe0a0', 0.8, 160); bank(g, 3, p.x0 - 40, p.x1 + 40, 20, 170, 44, ['#33306c', '#8c5f98', '#ffb8a0'], [-0.2, 0.55], 0.7); }, 0.42);
  ridge(g, p, 6, 646, 80, 0.005, '#8c6c98', '#ffc8a0', { fog: 720, rim: 'rgba(255,240,200,.7)' });
  var F = '#d8904a', RK = '#6a6a58';
  p.cut(function (g) {      // 다리: 구름에서 내려온다
    part(g, function (g) { blob(g, [-150, -420, 150, -420, 84, -100, 62, 120, 54, 300, 62, 420, -62, 420, -50, 300, -62, 120, -84, -100]); }, F, { sd: 26, hl: 6, ln: 4 }); for (i = -6; i < 13; i++) curve(g, [-60 + Math.min(0, i) * 3, 20 + i * 32, -10, 40 + i * 32, 58 - Math.min(0, i) * 3, 22 + i * 32], '#94542c', 5);
    // 뒷발가락과 앞발가락 셋: 발가락 하나가 능선 하나
    [[[60, 380, 150, 420, 236, 476, 300, 560, 244, 540, 150, 492, 52, 450], 0], [[-60, 380, -160, 420, -262, 500, -322, 600, -254, 560, -150, 500, -46, 452], 1], [[-58, 372, 58, 372, 66, 470, 44, 580, 6, 690, -36, 582, -62, 470], 2]].forEach(function (q) { part(g, function (g) { blob(g, q[0]); }, F, { sd: 20, hl: 6, ln: 4 }); });
    [[300, 552, 336, 640, 276, 566], [-322, 590, -346, 690, -286, 590], [26, 640, 4, 770, -20, 640]].forEach(function (q) { part(g, function (g) { poly(g, q); }, '#f4e8d0', { sd: 8, hl: 2, ln: 3.6 }); });
    for (i = 0; i < 7; i++) { curve(g, [-50 + i * 2, 420 + i * 28, 0, 436 + i * 28, 50 - i * 2, 420 + i * 28], '#94542c', 4.4); if (i < 5) { curve(g, [104 + i * 34, 402 + i * 22, 100 + i * 34, 436 + i * 20, 84 + i * 36, 462 + i * 20], '#94542c', 4); curve(g, [-104 - i * 38, 402 + i * 28, -104 - i * 36, 442 + i * 22, -84 - i * 38, 470 + i * 22], '#94542c', 4); } }
    // 등에 숲과 흙
    var tr = rnd(8); for (i = 0; i < 130; i++) { var w = i % 3, t = tr(), x = w === 0 ? lerp(70, 262, t) : w === 1 ? lerp(-70, -280, t) : lerp(-50, 50, t), y = w === 0 ? 384 + Math.pow(t, 1.3) * 100 : w === 1 ? 384 + Math.pow(t, 1.3) * 120 : 374 + tr() * 26; tree(g, x, y + tr() * 16, 26 + tr() * 22, ['#2f5c48', '#3f7450', '#26483f'][i % 3], '#7ca860'); }
  }, { box: [-380, -300, 760, 1100], rim: [[5, -3, '#fff0c0', 0.8]], lit: function (g) { g.fillStyle = lin(g, 0, -160, 0, 260, ['rgba(74,58,124,1)', 'rgba(140,96,140,0)']); g.fillRect(-380, -300, 760, 580); } });
  // 난간을 붙잡고 올라간 등산객
  line(g, [206, 440, 262, 470], '#8a5a34', 4); line(g, [212, 440, 212, 456], '#8a5a34', 3); line(g, [252, 464, 252, 482], '#8a5a34', 3); g.save(); g.translate(232, 456); folk(g, 0, 36, 40, { c: '#3a4a8c', coat: '#e8443c', hair: '#2a2030', arms: 1.8 }); g.restore();
  p.soft(function (g) { bank(g, 6, p.x0 - 40, p.x1 + 40, 200, 110, 34, ['#7a5c98', '#e0a0a8', '#fff0d0'], [-0.3, 0.5], 0.7); bank(g, 7, -240, 240, 130, 80, 16, ['#8c6aa0', '#eab0ac', '#fff4dc'], [-0.3, 0.4], 0.6); }, 0.42);
  // 발밑: 불 켜진 대덕구와 떨어지는 흙
  p.glow(0, 780, 340, '#2a1c40', 0.01); g.save(); g.globalAlpha = 0.5; g.drawImage(tint('haze', 0, '#150e28'), -380, 720, 760, 150); g.restore(); city(g, 45, p.x0, p.x1, 800, 8, 46, '#2a2448', '#ffe0a0', { den: 0.4 }); hanbit(g, -286, 806, 130, { c: ['#2a2448', '#8c7ca0', '#fff0d0'], win: '#ffe6a8' });
  for (i = 0; i < 90; i++) { var x = (r() - 0.5) * 640, y = 560 + r() * 210; g.save(); g.translate(x, y); g.rotate(r() * 6); var s = 2 + r() * 8; pfill(g, [-s, -s * 0.6, s * 0.6, -s, s, s * 0.6, -s * 0.4, s], ['#5a4038', '#8c6448', '#3a2c34'][i % 3]); g.restore(); }
  hill(p, 852, ['#221c3c', '#0e0c1c'], 22); [[-80, 48], [-44, 56], [40, 46], [76, 52]].forEach(function (q, n) { folk(g, q[0], ridgeAt(22, 852, 30, 0.004, q[0]) + 5, q[1], { c: '#0e0a1c', arms: n % 2 ? 1.7 : 1.1, step: 1, flag: n === 1 ? '#efe8f0' : 0 }); });
  p.end(0.42); p.mist(130, 170, '#ffd8c8', 0.4, 40); p.live('s6-fall', -320, 560, 640, 220, function (g) { for (i = 0; i < 40; i++) el(g, (r() - 0.5) * 600, 570 + r() * 190, 1.4 + r() * 3, 2 + r() * 4, '#6a4a3c'); });
}
function market(p, L) {      // 멈춘 거인의 장날
  var g = p.g, i, r = rnd(3); p.fill([[0, '#1c3050'], [0.25, '#4a7090'], [0.45, '#9cc0c8'], [0.56, '#dfeee0'], [0.62, '#7c9ca4'], [1, '#0e1c2c']]);
  p.soft(function (g) { glow(g, 0, 480, 460, '#e8fff4', 0.6, 300); bank(g, 3, p.x0 - 40, p.x1 + 40, 60, 150, 40, ['#33506c', '#7ca0b0', '#d0e8e8'], [0, 0.5], 0.7); }, 0.42); ridge(g, p, 6, 640, 70, 0.006, '#7ca0b0', '#cfe4dc', { fog: 720 });
  function goods(n) { return function (g) { g.scale(0.62, 0.62); for (var i = 0; i < 9; i++) part(g, function (g) { g.beginPath(); g.ellipse(-150 + (i % 5) * 74 + (i > 4 ? 36 : 0), i > 4 ? -120 : -44, 56, 62, 0, 0, PI2); }, [['#c86a4a', '#e0b050', '#8cae5c'], ['#e8e0d0', '#c8d8c0', '#a8a0c0'], ['#e08a4a', '#c84a4a', '#e8c060']][n][i % 3], { sd: 14, hl: 5, ln: 4 }); }; }
  [[-226, 690, 0.82, 1, 0.42], [232, 706, 0.9, 2, 0.34], [-4, 800, 1.1, 0, 0.16]].forEach(function (q) { p.cut(function (g) { jige(g, q[0], q[1], q[2], { step: q[3] === 1 ? -1 : 1, cloth: ['#c8bca4', '#a8b4a0', '#b8a4a8'][q[3]], load: goods(q[3]), still: 1 }); }, { box: [q[0] - 230 * q[2], q[1] - 640 * q[2], 460 * q[2], 650 * q[2]], rim: [[4, 4, '#f0fff8', 0.7]], lit: function (g) { g.fillStyle = A('#8cb0b8', q[4]); g.fillRect(-900, -300, 1800, 1300); g.fillStyle = lin(g, 0, q[1] - 200, 0, q[1], ['rgba(190,220,216,0)', 'rgba(190,220,216,.6)']); g.fillRect(-900, q[1] - 220, 1800, 240); } }); });      // 멈춰서 빛깔이 식었다
  [[-300, 770, '#c86a5a'], [120, 790, '#5a8ca0'], [286, 800, '#d0a050']].forEach(function (q) { part(g, function (g) { poly(g, [q[0] - 80, q[1] - 74, q[0] + 80, q[1] - 74, q[0] + 96, q[1] - 40, q[0] - 96, q[1] - 40]); }, q[2], { sd: 8, ln: 3 }); line(g, [q[0] - 76, q[1] - 40, q[0] - 76, q[1] + 20], '#4a3c44', 6); line(g, [q[0] + 76, q[1] - 40, q[0] + 76, q[1] + 20], '#4a3c44', 6); });
  p.soft(function (g) { for (i = 0; i < 30; i++) { var s = 50 + r() * 70; g.globalAlpha = 0.6; g.drawImage(tint('puff', i % 3, '#c8dcd8'), lerp(p.x0, p.x1, r()) - s, 800 - s * 0.5, s * 2, s); } }, 0.42);
  hill(p, 850, ['#33485c', '#0e1c2c'], 27); [[-60, 34], [-34, 40], [0, 36], [30, 32]].forEach(function (q, n) { folk(g, q[0], ridgeAt(27, 850, 30, 0.004, q[0]) + 4, q[1], { c: '#10202f', flag: n === 1 ? '#f0f4f4' : 0, cape: n === 1 ? '#182c40' : 0 }); });
  for (i = 0; i < 60; i++) { g.globalAlpha = 0.8; el(g, lerp(p.x0, p.x1, r()), lerp(120, 760, r()), 1.6 + r() * 2.6, 1.6 + r() * 2.6, '#ffffff'); } g.globalAlpha = 1; p.end(0.4, '#081828'); p.mist(520, 200, '#e8fff8', 0.4, 46);
}

// ═════════ 6. doorHill — 문 만 개가 선 산비탈 ═════════
//   층: forest 구름까지 자란 나무에 문이 열매처럼 달렸다 (25화) · open 문이 모두 열린다
var DCOL = ['#c8503c', '#3f7a8c', '#d8a040', '#4f8a5a', '#8a5a9c', '#c87a4a', '#e8dcc0', '#3a4a7c', '#a8404c', '#6a8a9c'];
function door(g, x, y, h, n, o) {      // 문 하나. (x, y) 아래 가운데. 열리면 제 안의 빛이 쏟아진다
  o = o || {}; var w = h * 0.56, c = mix(DCOL[n % 10], o.fog || '#3a3a70', o.f || 0), k = h / 100, small = h < 26, st = n * 7 % 5; g.save(); g.translate(x, y); if (o.rot) g.rotate(o.rot);
  if (small) { g.fillStyle = mix(c, '#0a0820', 0.45); g.fillRect(-w / 2 - 1, -h - 1, w + 2, h + 1); g.fillStyle = o.open ? '#fff0b8' : c; g.fillRect(-w / 2, -h, w, h); if (o.open) glow(g, 0, -h / 2, h, RING[n % 10], 0.5); else if (h > 13) { g.fillStyle = '#ffd890'; g.fillRect(-w / 2, -1.4, w, 1.4); g.fillRect(w * 0.22, -h * 0.5, 1.6, 1.6); } g.restore(); return; }
  if (o.open || h > 60) glow(g, 0, -h * 0.12, h * 0.75, o.open ? RING[n % 10] : '#ffc870', o.open ? 0.65 : 0.4, o.open ? h : h * 0.3);
  g.fillStyle = '#120c1c'; g.fillRect(-w / 2 - 7 * k, -h - 7 * k, w + 14 * k, h + 7 * k); g.fillStyle = mix(c, '#2a1a30', 0.5); g.fillRect(-w / 2 - 5.4 * k, -h - 5.4 * k, w + 10.8 * k, h + 5.4 * k); g.fillStyle = mix(c, '#fff0e0', 0.2); g.fillRect(-w / 2 - 5.4 * k, -h - 5.4 * k, w + 10.8 * k, 1.6 * k);
  if (o.open) { g.fillStyle = lin(g, 0, -h, 0, 0, [mix(RING[n % 10], '#ffffff', 0.35), '#fffbe8']); g.fillRect(-w / 2, -h, w, h); part(g, function (g) { poly(g, [-w / 2, -h, -w / 2 - w * 0.42, -h * 0.93, -w / 2 - w * 0.42, h * 0.09, -w / 2, 0]); }, c, { sd: 4 * k, hl: 1.4 * k, ln: 1.8 * k }); g.restore(); return; }
  g.fillStyle = '#120c1c'; g.fillRect(-w / 2 - k, -h - k, w + 2 * k, h + k); g.fillStyle = c; g.fillRect(-w / 2, -h, w, h - 2 * k); g.fillStyle = mix(c, '#140d28', 0.4); g.fillRect(w / 2 - 4 * k, -h, 4 * k, h - 2 * k); g.fillRect(-w / 2, -6 * k, w, 4 * k); g.fillStyle = mix(c, '#fff6e0', 0.42); g.fillRect(-w / 2, -h, 1.8 * k, h - 2 * k); g.fillRect(-w / 2, -h, w, 1.6 * k);
  if (st === 0) { g.fillStyle = '#fff2d0'; g.fillRect(-w * 0.36, -h * 0.9, w * 0.72, h * 0.56); for (var i = 0; i <= 4; i++) line(g, [-w * 0.36 + w * 0.18 * i, -h * 0.9, -w * 0.36 + w * 0.18 * i, -h * 0.34], mix(c, '#1a1020', 0.4), 1.5 * k); for (i = 0; i <= 5; i++) line(g, [-w * 0.36, -h * 0.9 + h * 0.112 * i, w * 0.36, -h * 0.9 + h * 0.112 * i], mix(c, '#1a1020', 0.4), 1.5 * k); }      // 한옥 창호문
  else if (st === 1) { [-0.88, -0.46].forEach(function (q) { [-0.36, 0.05].forEach(function (u) { g.fillStyle = mix(c, '#1a1020', 0.28); g.fillRect(w * u, h * q, w * 0.31, h * 0.34); }); }); } else if (st === 2) { el(g, 0, -h * 0.72, w * 0.22, w * 0.22, '#ffe6a0'); g.strokeStyle = mix(c, '#1a1020', 0.5); g.lineWidth = 2.4 * k; g.stroke(); line(g, [0, -h * 0.72 - w * 0.22, 0, -h * 0.72 + w * 0.22], mix(c, '#1a1020', 0.5), 1.8 * k); }
  else if (st === 3) { line(g, [0, -h, 0, -2 * k], mix(c, '#1a1020', 0.55), 2.2 * k); [-1, 1].forEach(function (s) { for (var i = 0; i < 4; i++) el(g, s * w * 0.32, -h * (0.18 + i * 0.22), 2.6 * k, 2.6 * k, '#e8c060'); el(g, s * w * 0.12, -h * 0.5, 5 * k, 6 * k); g.strokeStyle = '#e8c060'; g.lineWidth = 2 * k; g.stroke(); }); } else { for (i = 0; i < 5; i++) line(g, [-w * 0.4, -h * (0.14 + i * 0.18), w * 0.4, -h * (0.14 + i * 0.18)], mix(c, '#ffffff', 0.25), 2 * k); }
  if (st !== 3) el(g, w * 0.33, -h * 0.47, 3.4 * k, 3.4 * k, '#ffe08a'); g.fillStyle = '#ffe6a8'; g.fillRect(-w / 2 + 2 * k, -3 * k, w - 4 * k, 2.6 * k); g.restore();
}
S6.doorHill = function (p, L) {
  var g = p.g, r = rnd(14), i, j, op = !!L.open; if (L.forest) return doorForest(p, L);
  p.fill([[0, '#0c1040'], [0.2, '#25307c'], [0.36, '#6a5aa8'], [0.46, '#d88a98'], [0.53, '#ffd0a0'], [0.6, '#5a4a80'], [1, '#0c0a20']]); p.stars(190, 4, 420, 2);
  p.soft(function (g) { glow(g, 150, 190, 260, '#fff2d0', 0.55); glow(g, -60, 520, 460, '#ffb890', 0.55, 180); bank(g, 5, p.x0 - 40, -60, 400, 120, 24, ['#4a4488', '#a874a4', '#ffd0b0'], [0.3, 0.4], 0.8); bank(g, 6, 60, p.x1 + 40, 330, 90, 16, ['#4a4488', '#a874a4', '#ffd0b0'], [0, -0.4], 0.7); }, 0.42);
  el(g, 156, 186, 40, 40, '#fff8e4'); g.globalAlpha = 0.25; el(g, 146, 178, 9, 7, '#c8b8c8'); el(g, 166, 198, 12, 9, '#c8b8c8'); g.globalAlpha = 1;
  // 겹겹의 비탈: 멀수록 문이 촘촘하다
  var S = [[330, 150, 9, 0.62, '#7a68a8', '#b088b0'], [430, 130, 15, 0.48, '#5f5a98', '#8c78ac'], [530, 110, 25, 0.34, '#46487e', '#6a6498'], [630, 90, 41, 0.2, '#33386a', '#4a4a80'], [738, 70, 68, 0.08, '#242850', '#33346a'], [870, 50, 112, 0, '#161838', '#1c1c40']];
  S.forEach(function (q, n) {
    var sl = function (x) { return ridgeAt(n + 3, q[0], q[1], 0.0042, x) + (n % 2 ? -1 : 1) * x * 0.16; }; g.beginPath(); g.moveTo(p.x0, p.y1); for (var x = p.x0; x <= p.x1 + 12; x += 12) g.lineTo(x, sl(x)); g.lineTo(p.x1, p.y1); g.closePath(); g.fillStyle = lin(g, 0, q[0] - q[1], 0, q[0] + 170, [q[4], q[5]]); g.fill();
    for (var row = 0; row < (n < 4 ? 5 : 2); row++) for (x = p.x0 + (row % 2) * q[2] * 0.6 - 10; x < p.x1 + 20; x += q[2] * (n > 3 ? 1.22 : 0.86) * (0.85 + r() * 0.35)) { if (r() < 0.07) continue; if (n > 3 && Math.abs(x + 26 - n * 8) < q[2] * 0.75) continue; var h = q[2] * (0.85 + r() * 0.35) * (1 + row * 0.12), id = (r() * 50) | 0; door(g, x, sl(x) + 5 + row * q[2] * 0.86 + (n < 4 ? 2 : 6), h, id, { f: q[3], fog: '#8a78b0', open: op ? r() < 0.8 : n > 2 && n < 5 && r() < 0.05, rot: n > 2 ? (r() - 0.5) * 0.09 : 0 }); }
    if (n < 5) p.soft(function (g) { glow(g, 0, q[0] + 90, 520, '#ffc0a8', 0.22, 60); }, 0.2);
  });
  // 우리: 문 사이의 오솔길
  p.glow(-14, 800, 170, '#ffdca0', 0.45, 70); p.cut(function (g) { [[-46, 74, 0], [-8, 86, 1], [32, 70, 2]].forEach(function (q) { folk(g, q[0], 842, q[1], { c: '#120e26', cape: q[2] < 2 ? '#1c1838' : 0, flag: q[2] === 1 ? '#e8e4f4' : 0, wind: 0.7, dir: 1 }); }); }, { rim: [[0, 2.4, '#ffe2b0', 0.9]], box: [-100, 690, 240, 170] });
  p.end(0.5); p.mist(520, 170, '#ffd0c0', 0.34, 40); p.twinkle(12, 5, 330);
  if (op) p.live('s6-breath', p.x0, 260, p.W, 620, function (g) { for (i = 0; i < 26; i++) glow(g, lerp(p.x0, p.x1, r()), lerp(380, 820, r()), 40 + r() * 60, RING[i % 10], 0.35); }, '', 0.25);
};
function doorForest(p, L) {      // 구름까지 자란 나무숲
  var g = p.g, r = rnd(26), i, op = !!L.open;
  p.fill([[0, '#123a44'], [0.2, '#2f7c74'], [0.4, '#8cc8a0'], [0.52, '#f0f4c4'], [0.6, '#8cb888'], [1, '#0c2220']]);
  p.soft(function (g) { glow(g, 30, 420, 480, '#fff8d0', 0.85, 420); bank(g, 5, p.x0 - 40, p.x1 + 40, 40, 130, 34, ['#3f8480', '#a8d4c0', '#ffffff'], [0, 0.5], 0.7); }, 0.42);
  function trunk(x, w, f, seed) { var c = mix('#6a3f30', '#d8ecc0', f), a = []; g.beginPath(); g.moveTo(x - w * 0.36, p.y0 - 10); g.bezierCurveTo(x - w * 0.42, 400, x - w * 0.6, 700, x - w * 1.1, 860); g.lineTo(x + w * 1.1, 860); g.bezierCurveTo(x + w * 0.6, 700, x + w * 0.42, 400, x + w * 0.36, p.y0 - 10); g.closePath(); g.fillStyle = lin(g, x - w * 0.6, 0, x + w * 0.6, 0, [mix(c, '#102420', 0.45), c, mix(c, '#fff4c0', 0.4), mix(c, '#102420', 0.2)]); g.fill(); var q = rnd(seed); for (var i = 0; i < 12; i++) { var u = (q() - 0.5) * 0.7; g.globalAlpha = 0.4; curve(g, [x + w * u, p.y0, x + w * u * 1.1, 420, x + w * u * 2, 850], mix(c, '#102420', 0.6), w * 0.03); } g.globalAlpha = 1; }
  function limb(x, y, w, d, f) { curve(g, [x, y, x + d * w * 0.5, y - w * 0.12, x + d * w, y + w * 0.06], mix('#5a3a30', '#d8ecc0', f), w * 0.07); for (var i = 0; i < 5; i++) { var u = 0.25 + i * 0.18; g.globalAlpha = 0.9; var s = w * 0.24 * (0.7 + r() * 0.6); g.drawImage(tint('puff', i % 3, mix(['#2f7a50', '#58a45c', '#a8d068'][i % 3], '#d8ecc0', f)), x + d * w * u - s, y - w * 0.12 - s * 0.7, s * 2, s * 1.2); } g.globalAlpha = 1; }
  function fruit(x, y, len, h, f) { curve(g, [x, y, x + 1, y + len * 0.5, x, y + len], mix('#d8c080', '#d8ecc0', f), Math.max(1, h * 0.03)); door(g, x, y + len + h, h, (r() * 50) | 0, { f: f, fog: '#d8ecc0', rot: (r() - 0.5) * 0.16, open: op ? r() < 0.85 : r() < 0.06 }); }
  var LY = [[14, 26, 0.72, 13, 90], [9, 44, 0.5, 25, 54], [6, 74, 0.26, 48, 34], [3, 128, 0.02, 88, 14]];
  LY.forEach(function (q, n) { var xs = []; for (i = 0; i < q[0]; i++) { var x = n === 3 ? [-318, 330, -700][i] : lerp(p.x0 - 20, p.x1 + 20, (i + 0.2 + r() * 0.6) / q[0]); if (n === 2 && Math.abs(x) < 90) x += x < 0 ? -120 : 120; xs.push(x); trunk(x, q[1], q[2], i + n * 20); } xs.forEach(function (x) { for (var j = 0; j < (n < 1 ? 2 : n < 2 ? 4 : 5); j++) limb(x, lerp(p.y0 + 40, 520, (j + r()) / 6), q[1] * (2 + r() * 1.4), j % 2 ? 1 : -1, q[2]); }); for (i = 0; i < q[4]; i++) { var y = lerp(p.y0, n === 3 ? 330 : 470, Math.pow(r(), 0.8)), x2 = n === 3 ? (i % 2 ? 1 : -1) * lerp(150, 380, r()) : lerp(p.x0, p.x1, r()); fruit(x2, y, q[3] * (0.8 + r() * 2.2), q[3] * (0.8 + r() * 0.5), q[2]); }
    p.soft(function (g) { glow(g, 30, 560, 560, '#fff8d0', 0.24 - n * 0.05, 200); }, 0.2); });
  g.save(); g.globalCompositeOperation = 'lighter'; for (i = 0; i < 7; i++) { var bx = -120 + i * 60; g.beginPath(); g.moveTo(bx, p.y0); g.lineTo(bx + 34, p.y0); g.lineTo(bx - 190 + i * 14, 860); g.lineTo(bx - 280 + i * 14, 860); g.closePath(); g.fillStyle = lin(g, 0, p.y0, 0, 860, ['rgba(255,250,210,.26)', 'rgba(255,250,210,0)']); g.fill(); } g.restore();
  // 하늘 다리와 사람들
  curve(g, [p.x0, 690, -120, 716, 120, 716, p.x1, 690], '#5a4038', 9); curve(g, [p.x0, 652, -120, 680, 120, 680, p.x1, 652], '#8a6a50', 3); for (i = -20; i <= 20; i++) line(g, [i * 18, 716 - Math.abs(i) * 0.7, i * 18, 680 - Math.abs(i) * 0.8], '#8a6a50', 2);
  p.cut(function (g) { [[-52, 68, 0], [-8, 80, 1], [40, 64, 2]].forEach(function (q) { folk(g, q[0], 712, q[1], { c: '#14241f', cape: q[2] === 1 ? '#1c3830' : 0, flag: q[2] === 1 ? '#f4f8e8' : 0, wind: 0.6, arms: q[2] === 2 ? 1.5 : 0.1 }); }); }, { rim: [[0, 2.4, '#fffbd8', 0.9]], box: [-110, 560, 240, 170] });
  hill(p, 830, ['#1c4438', '#081814'], 28, 40); p.end(0.45, '#04181a'); p.mist(480, 200, '#f4ffe0', 0.4, 44);
  if (op) p.live('s6-breath', p.x0, 0, p.W, 640, function (g) { for (i = 0; i < 24; i++) glow(g, lerp(p.x0, p.x1, r()), lerp(60, 600, r()), 40 + r() * 70, RING[i % 10], 0.4); }, '', 0.25);
}

// ═════════ 7. manStanding — 바늘구멍 너머, 두 팔을 벌리고 선 사람의 등 ═════════
//   층: tremble 다리가 떨린다 (7화) · dusk 까만 것이 얼굴까지 덮었다 (31화) · free 구멍 없이 바로 앞에서 (31화). dusk 없이 free 만이면 이제 쥔 것이 없는 두 팔 (32화)
var KC = { a: '#5d6b50', A: '#38422f', gold: '#e0b648', helm: '#4a372c', cape: '#c89a3c', capeD: '#7a5a28', steel: '#a8aeb8', fur: '#f0e8dc', skin: '#efc49c', leather: '#4a342a' };
function worldBall(g, p, x, y, s, i, dim) {      // 고리에 담긴 세계 하나
  var c = RING[i]; glow(g, x, y, s * 2.7, c, dim ? 0.3 : 0.6); g.fillStyle = rad(g, x - s * 0.3, y - s * 0.4, s * 1.5, [mix(c, '#ffffff', 0.75), mix(c, '#2a3a80', 0.15), mix(c, '#0c0a28', 0.75)]); el(g, x, y, s, s); g.fill(); g.save(); el(g, x, y, s, s); g.clip(); g.translate(x, y); g.scale(s / 25, s / 25); var d = mix(c, '#120e30', 0.68), k;
  if (i === 0) hanbit(g, 0, -24, 40, { flip: 1, c: [d, c, '#fff'] }); else if (i === 1) { el(g, 6, -9, 5, 5, '#fffbe0'); pfill(g, [-26, 26, -14, 2, -4, 14, 8, -1, 26, 26], d); } else if (i === 2) { pfill(g, [-10, 26, -12, -2, 0, -14, 12, -2, 10, 26], d); } else if (i === 3) for (k = 0; k < 3; k++) curve(g, [-26, -8 + k * 11, 0, -14 + k * 11, 26, -5 + k * 11], d, 3); else if (i === 4) pfill(g, [-26, 26, -16, -4, -8, 8, 2, -12, 12, 6, 18, -2, 26, 26], d); else if (i === 5) for (k = 0; k < 6; k++) { g.strokeStyle = d; g.lineWidth = 1.8; g.strokeRect(-17 + (k % 3) * 12, -13 + (k / 3 | 0) * 15, 7, 11); } else if (i === 6) { g.fillStyle = d; g.fillRect(-22, 2, 34, 9); g.fillRect(4, -6, 9, 10); el(g, -8, -8, 6, 5, '#fff'); } else if (i === 7) { g.fillStyle = d; g.fillRect(-26, 8, 52, 20); pfill(g, [-9, 8, 0, -10, 9, 8], d); } else if (i === 8) blob(g, [-30, 10, -10, -3, 8, 9, 30, 0, 30, 30, -30, 30], d); else { el(g, 0, -2, 10, 10, '#ffffff'); g.fillStyle = d; g.fillRect(-26, 14, 52, 14); }
  g.restore(); el(g, x, y, s * 1.13, s * 1.13); g.strokeStyle = dim ? mix(c, '#6a6680', 0.5) : mix(c, '#ffffff', 0.35); g.lineWidth = s * 0.15; g.stroke(); g.beginPath(); g.arc(x, y, s * 1.13, 3.5, 5.2); g.strokeStyle = '#ffffff'; g.lineWidth = s * 0.05; g.stroke();
}
function manBack(g, dusk) {      // 등: 갈색 투구와 금빛 띠, 해진 금빛 망토. (0,0) 은 발밑, 키 약 330
  var o = { sd: 9, hl: 2.6, ln: 2.6, ly: -0.8, lx: 0.2 };
  [[-1, '#8a909c'], [1, '#8a909c']].forEach(function (q) { var s = q[0]; part(g, function (g) { blob(g, [s * 8, -104, s * 44, -104, s * 44, -44, s * 40, -16, s * 12, -16, s * 8, -50]); }, KC.A, o); part(g, function (g) { rr(g, s > 0 ? 9 : -41, -62, 32, 34, 7); }, q[1], { sd: 7, hl: 2, ln: 2.4 }); part(g, function (g) { blob(g, [s * 6, 2, s * 8, -22, s * 38, -24, s * 48, -4, s * 40, 4]); }, KC.leather, { sd: 5, hl: 2, ln: 2.6 }); });
  // 팔: 어깨 높이로 벌렸다
  [-1, 1].forEach(function (s) { part(g, function (g) { blob(g, [s * 40, -222, s * 92, -232, s * 140, -238, s * 142, -212, s * 92, -198, s * 46, -188]); }, KC.a, o); part(g, function (g) { blob(g, [s * 124, -240, s * 178, -262, s * 188, -240, s * 136, -210]); }, KC.leather, { sd: 6, hl: 2, ln: 2.4 }); [0, 1].forEach(function (j) { line(g, [s * (142 + j * 16), -249 - j * 6, s * (149 + j * 16), -217 - j * 6], KC.gold, 4); }); part(g, function (g) { blob(g, [s * 178, -266, s * 190, -286, s * 204, -284, s * 214, -262, s * 206, -240, s * 186, -238]); }, KC.skin, { sd: 5, hl: 2, ln: 2.4 }); [0, 1, 2, 3].forEach(function (j) { line(g, [s * (188 + j * 6), -280 + j * 4, s * (190 + j * 7.4), -298 + j * 6], '#120c1c', 9.6); line(g, [s * (188 + j * 6), -280 + j * 4, s * (190 + j * 7.4), -298 + j * 6], KC.skin, 5.6); }); });
  // 망토
  part(g, function (g) { g.beginPath(); g.moveTo(-50, -218); g.bezierCurveTo(-70, -160, -84, -90, -92, -28); g.lineTo(-78, -40); g.lineTo(-70, -14); g.lineTo(-54, -34); g.lineTo(-40, -8); g.lineTo(-24, -30); g.lineTo(-8, -10); g.lineTo(10, -32); g.lineTo(24, -6); g.lineTo(42, -30); g.lineTo(56, -12); g.lineTo(72, -38); g.lineTo(90, -24); g.bezierCurveTo(82, -90, 70, -160, 50, -218); g.quadraticCurveTo(0, -236, -50, -218); g.closePath(); }, dusk ? '#241a38' : KC.cape, { sd: 18, hl: 4, ln: 2.8, lx: 0.4, ly: -0.8 });
  [[-34, -206, -48, -120, -60, -40], [-10, -212, -16, -120, -22, -40], [16, -212, 18, -120, 14, -44], [38, -206, 50, -120, 60, -50]].forEach(function (q) { curve(g, q, dusk ? '#120c20' : KC.capeD, 4); }); [[-62, -76, 9, 15], [34, -96, 7, 12], [6, -58, 6, 10]].forEach(function (q) { el(g, q[0], q[1], q[2], q[3], dusk ? '#0a0614' : '#4a3420', 0.3); });      // 이천 년의 구멍
  part(g, function (g) { poly(g, [18, -150, 52, -146, 46, -112, 14, -118]); }, dusk ? '#33284a' : '#a87c44', { sd: 4, hl: 1.5, ln: 2 }); [[18, -142], [28, -147], [40, -144], [48, -134], [22, -121], [36, -117]].forEach(function (q) { line(g, [q[0] - 3, q[1] - 3, q[0] + 3, q[1] + 3], '#f0e0b8', 2); });      // 기운 자리
  [-1, 1].forEach(function (s) { part(g, function (g) { blob(g, [s * 26, -224, s * 44, -248, s * 74, -244, s * 88, -220, s * 80, -196, s * 48, -192]); }, KC.a, { sd: 8, hl: 3, ln: 2.6 }); curve(g, [s * 46, -194, s * 68, -196, s * 86, -212], KC.gold, 5); });
  part(g, function (g) { blob(g, [-52, -226, -30, -246, 0, -250, 30, -246, 52, -226, 34, -208, 0, -202, -34, -208]); }, KC.fur, { sd: 7, hl: 2, ln: 2.4 });
  // 머리: 투구의 뒤와 날리는 띠
  curve(g, [-44, -286, -88, -274, -124, -290, -158, -276], '#120c1c', 17); curve(g, [-44, -286, -88, -274, -124, -290, -158, -276], KC.gold, 11.5); curve(g, [-44, -280, -80, -254, -112, -256, -136, -236], '#120c1c', 16); curve(g, [-44, -280, -80, -254, -112, -256, -136, -236], '#b8902e', 10.5);
  part(g, function (g) { g.beginPath(); g.moveTo(-54, -250); g.bezierCurveTo(-66, -330, -40, -358, 0, -358); g.bezierCurveTo(40, -358, 66, -330, 54, -250); g.quadraticCurveTo(0, -228, -54, -250); g.closePath(); }, dusk ? '#1c1428' : '#4a372c', { sd: 14, hl: 4, ln: 3 }); for (var i = -3; i <= 3; i++) line(g, [i * 14, -254, i * 15, -240 + Math.abs(i) * 1.6], '#2a1c1a', 6);
  part(g, function (g) { g.beginPath(); g.moveTo(-58, -300); g.quadraticCurveTo(0, -274, 58, -300); g.lineTo(58, -282); g.quadraticCurveTo(0, -256, -58, -282); g.closePath(); }, KC.gold, { sd: 5, hl: 2.4, ln: 2.6 }); part(g, function (g) { g.beginPath(); g.ellipse(-46, -284, 9, 9, 0, 0, PI2); }, KC.gold, { sd: 3, hl: 1.6, ln: 2.4 }); g.globalAlpha = 0.5; el(g, 18, -332, 16, 7, '#fff0dc', 0.5); g.globalAlpha = 1;
  if (dusk) { [[-60, -240, 60], [40, -210, 66], [-20, -150, 74], [26, -300, 46], [-34, -320, 44], [90, -224, 46], [-120, -230, 40], [0, -80, 60]].forEach(function (q, i) { g.globalAlpha = 0.85; g.drawImage(tint('puff', i % 3, '#0a0616'), q[0] - q[2], q[1] - q[2], q[2] * 2, q[2] * 2); }); g.globalAlpha = 1; [[-60, -200, -20, -260, -34, -330], [60, -190, 34, -260, 48, -320], [-90, -226, -140, -244, -180, -250], [86, -214, 130, -226, 176, -246]].forEach(function (q) { curve(g, q, '#7a62d8', 3); curve(g, q, '#d8ccff', 1.2); }); }
}
S6.manStanding = function (p, L) {
  var g = p.g, r = rnd(31), i, dusk = !!L.dusk, bare = !!L.free && !dusk, FY = 706, K = 1.02, hx = 198 * K, hy = FY - 274 * K;
  p.fill(dusk ? [[0, '#0a0818'], [0.3, '#221a44'], [0.5, '#4a3a78'], [0.6, '#2a2050'], [1, '#07060f']] : [[0, '#141848'], [0.25, '#33408c'], [0.42, '#8a8cc8'], [0.52, '#ffe8c0'], [0.58, '#8a7ca8'], [0.66, '#2a2850'], [1, '#080818']]);
  // 탑의 안: 끝없이 솟은 기둥과 위에서 쏟아지는 빛
  p.soft(function (g) { glow(g, 0, 380, 460, dusk ? '#8c6fff' : '#fff0c8', 0.75, 420); for (i = 0; i < 44; i++) { var a = r() * PI2, d = 260 + r() * 200, s = 60 + r() * 90; g.globalAlpha = 0.35; g.drawImage(tint('puff', i % 3, dusk ? '#140e30' : i % 2 ? '#c8c8ec' : '#4a5298'), Math.cos(a) * d - s, 380 + Math.sin(a) * d * 1.1 - s, s * 2, s * 2); } }, 0.36);
  [[-300, 60, 0.35], [300, 60, 0.35], [-226, 34, 0.6], [226, 34, 0.6]].forEach(function (q) { g.fillStyle = lin(g, q[0] - q[1] / 2, 0, q[0] + q[1] / 2, 0, [A(dusk ? '#140f2c' : '#232a62', 1 - q[2] * 0.6), A(dusk ? '#33285c' : '#6a72b4', 1 - q[2] * 0.6), A(dusk ? '#140f2c' : '#232a62', 1 - q[2] * 0.6)]); g.fillRect(q[0] - q[1] / 2, p.y0, q[1], FY - p.y0 + 10); for (var y = p.y0; y < FY; y += 74) { g.fillStyle = A('#ffe0a0', 0.25); g.fillRect(q[0] - q[1] / 2, y, q[1], 4); } });
  g.save(); g.globalCompositeOperation = 'lighter'; for (i = 0; i < 9; i++) { var x = -200 + i * 50; g.beginPath(); g.moveTo(x * 0.2 - 6, p.y0); g.lineTo(x * 0.2 + 12, p.y0); g.lineTo(x * 1.5 + 46, FY + 30); g.lineTo(x * 1.5 - 30, FY + 30); g.closePath(); g.fillStyle = lin(g, 0, p.y0, 0, FY, dusk ? ['rgba(150,120,255,.2)', 'rgba(150,120,255,0)'] : ['rgba(255,244,214,.3)', 'rgba(255,244,214,.03)']); g.fill(); } g.restore();
  // 바닥: 두 발이 무릎까지 파고든 돌
  g.fillStyle = lin(g, 0, FY - 40, 0, p.y1, dusk ? ['#4a3c70', '#1c1636', '#07060f'] : ['#c8b8c0', '#5a5484', '#1c1c3c', '#080818']); g.beginPath(); g.ellipse(0, FY + 210, Math.max(470, p.W * 0.6), 250, 0, 0, PI2); g.fill(); [[0, 60, 1], [0, 130, 0.6], [0, 230, 0.4]].forEach(function (q) { g.beginPath(); g.ellipse(0, FY + 4, q[1] * 1.7, q[1] * 0.3, 0, 0, PI2); g.strokeStyle = A(dusk ? '#8c78d8' : '#fff0d0', 0.35 * q[2]); g.lineWidth = 2; g.stroke(); });
  for (i = 0; i < 15; i++) { var an = i / 15 * PI2 + r() * 0.3, d1 = 70 + r() * 30; line(g, [Math.cos(an) * d1, FY + 4 + Math.sin(an) * d1 * 0.2, Math.cos(an + 0.1) * d1 * 1.7, FY + 4 + Math.sin(an + 0.1) * d1 * 0.4, Math.cos(an - 0.04) * d1 * 2.6, FY + 4 + Math.sin(an) * d1 * 0.6], dusk ? 'rgba(180,150,255,.5)' : 'rgba(40,30,70,.5)', 2.2); }
  // 열 세계와 빛줄: 두 손에서 하늘로
  var B = []; if (bare) { p.glow(0, 420, 420, '#ffdca0', 0.5, 340); for (i = 0; i < 90; i++) { g.globalAlpha = 0.3 + r() * 0.7; el(g, (r() - 0.5) * 680, 60 + r() * 620, 0.8 + r() * 2, 0.8 + r() * 2, '#fff2cc'); } g.globalAlpha = 1; } for (i = 0; i < (bare ? 0 : 10); i++) { an = (184 + i * 19.1) / 180 * PI; var rx = 308, ry = 330, s = 27 + (i === 0 || i === 9 ? 4 : 0) + Math.abs(4.5 - i) * 0.9; B.push([Math.cos(an) * rx, 408 + Math.sin(an) * ry, s]); }
  g.save(); g.globalCompositeOperation = 'lighter'; B.forEach(function (b, i) { var s = i < 5 ? -1 : 1; [[8, 0.12], [2.8, dusk ? 0.45 : 0.85]].forEach(function (q) { g.beginPath(); g.moveTo(b[0], b[1]); g.quadraticCurveTo(lerp(b[0], s * hx, 0.5) + s * 20, lerp(b[1], hy, 0.35), s * hx, hy); g.globalCompositeOperation = q[0] > 5 ? 'lighter' : 'source-over'; g.strokeStyle = A(q[0] > 5 ? RING[i] : mix(RING[i], '#ffffff', 0.25), q[1]); g.lineWidth = q[0]; g.stroke(); }); g.globalCompositeOperation = 'lighter'; [[6, 0.14], [2, 0.6]].forEach(function (q) { var k = i % 5; g.beginPath(); g.moveTo(s * hx, hy); g.bezierCurveTo(s * 150, hy + 40 + k * 5, s * 70, hy + 34 + k * 9, s * (18 + k * 3), hy + 84 + k * 10); g.strokeStyle = A(RING[i], q[1]); g.lineWidth = q[0]; g.stroke(); }); }); g.restore();
  B.forEach(function (b, i) { worldBall(g, p, b[0], b[1], b[2], i, dusk); });
  p.glow(0, FY - 190, 250, dusk ? '#8c6fff' : '#fff4d0', dusk ? 0.6 : 0.8, 270);
  function man(g0) { var o = p.g; p.g = g0; p.cut(function (g) { g.save(); g.translate(0, FY + 14); g.scale(K, K); manBack(g, dusk); g.restore(); }, { box: [-250, FY - 390, 500, 410], rim: dusk ? [[0, 3.4, '#b8a4ff', 0.9]] : [[0, 3.6, '#fff8dc', 1], [3, 1, '#ffd890', 0.6], [-3, 1, '#ffd890', 0.6]], lit: function (g) { g.fillStyle = lin(g, 0, FY - 150, 0, FY + 20, ['rgba(20,16,50,0)', 'rgba(20,16,50,.5)']); g.fillRect(-250, FY - 150, 500, 180); } }); p.g = o; }
  man(g); 
  [-1, 1].forEach(function (s) { if (!bare) p.glow(s * hx, hy - 8, 74, '#ffffff', 0.75); });
  // 발이 파고든 자리의 돌 부스러기
  g.save(); [[-27, 0], [27, 0]].forEach(function (q) { el(g, q[0] * K, FY + 18, 37, 10, dusk ? '#2a2148' : '#6a608c'); el(g, q[0] * K, FY + 21, 40, 9, dusk ? '#1c1636' : '#544c78'); }); for (i = 0; i < 26; i++) { var sx = (r() - 0.5) * 190, sy = FY + 12 + r() * 18, z = 2 + r() * 6; pfill(g, [sx - z, sy, sx - z * 0.2, sy - z, sx + z, sy, sx, sy + z * 0.5], i % 2 ? (dusk ? '#4a3c70' : '#a89cb8') : (dusk ? '#1c1636' : '#4a4470')); } g.restore();
  // 바늘구멍: 깨진 하늘의 틈으로 들여다본다
  if (!L.free) { var W = Math.max(p.W, 1500); g.save(); g.beginPath(); g.rect(-W, p.y0 - 10, W * 2, p.H + 20); var a = [], n = 40; for (i = 0; i < n; i++) { var t = i / n * PI2 - PI / 2, c = Math.cos(t), sn = Math.sin(t), q = 0.95 + 0.1 * h1(i * 5.3) * (i % 2 ? 1 : 0.2); a.push(c * 352 * Math.pow(Math.abs(c), 0.15) * q, 392 + sn * 418 * q); } g.moveTo(a[0], a[1]); for (i = n - 1; i > 0; i--) g.lineTo(a[i * 2], a[i * 2 + 1]); g.closePath(); g.fillStyle = lin(g, 0, p.y0, 0, 860, ['#0a0a22', '#10102c', '#08081a']); g.fill('evenodd'); g.globalCompositeOperation = 'lighter'; [[18, 0.13], [6, 0.35], [2, 0.95]].forEach(function (q) { poly(g, a); g.strokeStyle = A(dusk ? '#b49cff' : '#e8f4ff', q[1]); g.lineWidth = q[0]; g.stroke(); });
    for (i = 0; i < 16; i++) { var m = ((i * 5 + 2) % n) * 2, vx = a[m], vy = a[m + 1] - 392, L2 = [vx, vy + 392]; for (var j = 1; j < 4; j++) L2.push(vx * (1 + j * 0.13) + (r() - 0.5) * 30, 392 + vy * (1 + j * 0.13) + (r() - 0.5) * 30); line(g, L2, A(dusk ? '#b49cff' : '#d8ecff', 0.6), 1.7); } g.restore(); }
  p.end(0.5);
  if (L.tremble) { p.live('s6-shiver', -250, FY - 390, 500, 410, function (g) { man(g); }); p.live('s6-fall', -140, FY - 10, 280, 90, function (g) { for (i = 0; i < 30; i++) el(g, (r() - 0.5) * 240, FY + r() * 60, 1 + r() * 3, 1 + r() * 3, '#fff0d8'); }); }
  p.live('s6-breath', -400, 0, 800, 760, function (g) { B.forEach(function (b, i) { glow(g, b[0], b[1], 84, RING[i], 0.5); }); }, '', 0.25); p.twinkle(10, 12, 600, '#fff4d8');
};

// ═════════ 8. lakeSky — 하늘에 뜬 대청호. 밑에서 올려다본 배들의 배꼽 ═════════
//   층: anchor 닻이 땅까지 내려왔다 (8화)
S6.lakeSky = function (p, L) {
  var g = p.g, r = rnd(22), i, j, HZ = 470, V = function (X, Z) { return [X / Z, HZ - 300 / Z]; };      // 천장 같은 수면: Z 1 이 머리 위, 클수록 멀다
  p.fill([[0, '#0b4f7c'], [0.2, '#1f8cb0'], [0.36, '#6fd0d4'], [0.44, '#dff8e8'], [0.5, '#ffeec4'], [0.56, '#d8c8b0'], [0.62, '#6a7888'], [1, '#101c30']]);
  p.soft(function (g) { glow(g, 40, 180, 420, '#d8fff4', 0.75, 260); glow(g, 0, HZ + 20, 600, '#fff6d0', 0.8, 90); for (i = 0; i < 60; i++) { var z = 0.75 + Math.pow(r(), 2) * 5, q = V((r() - 0.5) * 1100, z), s = 130 / z; g.globalAlpha = 0.28; g.drawImage(tint('haze', i % 3, i % 3 ? '#0a4a80' : '#a8fff0'), q[0] - s, q[1] - s * 0.4, s * 2, s * 0.8); } }, 0.36);
  // 물결의 그물 빛
  g.save(); g.beginPath(); g.rect(p.x0, p.y0, p.W, HZ - 26 - p.y0); g.clip(); g.globalCompositeOperation = 'lighter'; g.lineJoin = 'round';
  for (var Z = 0.62; Z < 7; Z *= 1.17) { var n = Math.ceil(p.W * Z / 150) + 2; for (i = -n; i <= n; i++) { var cx = (i + (r() - 0.5) * 0.7) * 92, cz = Z * (1 + (r() - 0.5) * 0.1), a = []; for (j = 0; j < 6; j++) { var t = j / 6 * PI2 + r() * 0.6, q2 = V(cx + Math.cos(t) * (46 + r() * 22), cz * (1 + Math.sin(t) * 0.105)); a.push(q2[0], q2[1]); } sm_(g, a); g.strokeStyle = A(i % 3 ? '#c8fff4' : '#ffffff', clamp(0.5 - Z * 0.045, 0.1, 0.5)); g.lineWidth = clamp(3.6 / Z, 0.5, 4.4); g.stroke(); } } g.restore();
  g.save(); g.globalCompositeOperation = 'lighter'; for (i = 0; i < 8; i++) { var x = -260 + i * 76; g.beginPath(); g.moveTo(x * 0.5, 130); g.lineTo(x * 0.5 + 26, 130); g.lineTo(x * 1.3 + 90, 760); g.lineTo(x * 1.3 - 40, 760); g.closePath(); g.fillStyle = lin(g, 0, 130, 0, 760, ['rgba(220,255,240,.24)', 'rgba(220,255,240,0)']); g.fill(); } g.restore();
  // 배꼽: 배들의 밑바닥
  function hull(X, Z, k, c, rot) { var q = V(X, Z), s = k / Z; g.save(); g.translate(q[0], q[1]); g.save(); g.globalCompositeOperation = 'lighter'; glow(g, 0, 0, 130 * s, '#e8fffa', 0.55, 60 * s); g.restore(); g.rotate(rot || 0); g.scale(s, s); el(g, 0, 4, 116, 40, 'rgba(255,255,255,.35)');
    part(g, function (g) { g.beginPath(); g.moveTo(-104, 0); g.bezierCurveTo(-70, -36, 40, -38, 112, -2); g.bezierCurveTo(40, 40, -70, 38, -104, 0); g.closePath(); }, c, { sd: 12, hl: 3, ln: 3.4, ly: -1, lx: 0 }); part(g, function (g) { g.beginPath(); g.moveTo(-94, 4); g.quadraticCurveTo(0, 0, 104, 2); g.quadraticCurveTo(0, 14, -94, 4); g.closePath(); }, mix(c, '#2a1a28', 0.4), { sd: 3, hl: 2, ln: 2.4 }); [-60, -24, 14, 52].forEach(function (u) { curve(g, [u, -26 + Math.abs(u) * 0.12, u + 5, 0, u, 27 - Math.abs(u) * 0.12], mix(c, '#2a1a28', 0.3), 2.2); });
    g.save(); g.translate(-108, 2); [0, 1, 2].forEach(function (b) { g.save(); g.rotate(b * PI2 / 3 + 0.5); part(g, function (g) { g.beginPath(); g.ellipse(0, -11, 6, 12, 0, 0, PI2); }, '#e8c060', { sd: 3, hl: 1.4, ln: 2 }); g.restore(); }); el(g, 0, 0, 4.4, 4.4, '#8a6a30'); g.restore(); g.restore(); }
  [[-600, 4.6, 0.9, '#f0ece0'], [260, 4.1, 0.9, '#e8e4dc'], [820, 3.6, 0.9, '#f4f0e8'], [-700, 2.7, 0.95, '#6a8ca8']].forEach(function (q, n) { hull(q[0], q[1], q[2], q[3], (n - 1) * 0.06); }); hull(-250, 1.55, 1, '#4f7a94', 0.16); hull(330, 1.32, 1.06, '#c8a878', -0.12); hull(-30, 0.98, 1.42, '#d8543c', 0.05);
  for (i = 0; i < 40; i++) { var z2 = 0.9 + r() * 2.4, q3 = V((i % 2 ? 1 : -1) * (120 + r() * 340), z2); fish(g, q3[0], q3[1], 1.6 / z2, r() * 0.8 - 0.4, i % 3 ? 'rgba(8,50,84,.75)' : '#ffb070'); }
  // 호수의 가장자리에서 쏟아지는 물
  p.soft(function (g) { g.fillStyle = lin(g, 0, HZ - 34, 0, HZ + 12, ['rgba(236,255,248,0)', 'rgba(255,252,236,.95)', 'rgba(255,246,214,0)']); g.fillRect(p.x0, HZ - 40, p.W, 60); bank(g, 5, p.x0 - 40, p.x1 + 40, HZ + 6, 44, 34, ['#b8dce0', '#f0fbf4', '#ffffff'], [0, -0.3], 0.5); }, 0.42);
  [[-310, 30], [-286, 14], [322, 36], [290, 12]].forEach(function (q) { g.fillStyle = lin(g, 0, HZ - 10, 0, 690, ['rgba(240,255,250,.95)', 'rgba(200,240,240,.55)', 'rgba(220,250,250,0)']); g.fillRect(q[0] - q[1] / 2, HZ - 10, q[1], 230); });
  // 아래: 물이 빠진 골짜기와 댐
  ridge(g, p, 6, 606, 70, 0.006, '#7c98a0', '#e8dcc0', { fog: 670, rim: 'rgba(255,255,240,.6)' }); ridge(g, p, 12, 660, 70, 0.0075, '#56788a', '#b8b8a8', { fog: 730, tree: 3 });
  part(g, function (g) { poly(g, [150, 690, 330, 684, 330, 738, 162, 740]); }, '#b8bcb8', { sd: 8, hl: 2, ln: 0 }); for (i = 0; i < 6; i++) { g.fillStyle = '#5a7080'; g.fillRect(172 + i * 26, 696, 14, 34); }
  g.fillStyle = lin(g, 0, 700, 0, 900, ['#c8a880', '#7a6464', '#241f38']); g.beginPath(); g.moveTo(p.x0, 716); g.bezierCurveTo(-240, 730, -160, 770, 0, 772); g.bezierCurveTo(160, 770, 250, 744, p.x1, 734); g.lineTo(p.x1, p.y1); g.lineTo(p.x0, p.y1); g.closePath(); g.fill(); g.save(); g.clip(); for (i = 0; i < 16; i++) curve(g, [p.x0, 730 + i * 13, -100, 780 + i * 12, 140, 780 + i * 12, p.x1, 740 + i * 13], 'rgba(60,40,50,.22)', 2); g.restore();
  g.save(); g.translate(-206, 780); g.rotate(-0.24); boat(g, 0, 0, 0.8, 0, '#8a6a50'); g.restore();
  if (L.anchor) {      // 내려온 닻줄: 사람들이 이것을 타고 물속으로 올라간다
    var A0 = V(60, 0.98), cn = 46; for (i = 0; i < cn; i++) { var u = i / cn, x3 = lerp(A0[0], 20, u) + Math.sin(u * 5) * 10 * (1 - u), y3 = lerp(A0[1] + 30, 742, u), s3 = 5.4 + u * 1.4; g.save(); g.translate(x3, y3); if (i % 2) { el(g, 0, 0, s3 * 0.42, s3 * 1.25, '#241c28'); el(g, 0, 0, s3 * 0.2, s3, '#b0a090'); } else { el(g, 0, 0, s3 * 0.9, s3 * 1.3); g.strokeStyle = '#241c28'; g.lineWidth = 5; g.stroke(); g.strokeStyle = '#c8b8a0'; g.lineWidth = 2.6; g.stroke(); } g.restore(); }
    g.save(); g.translate(20, 742); g.rotate(0.12); part(g, function (g) { g.beginPath(); g.ellipse(0, 0, 12, 12, 0, 0, PI2); g.ellipse(0, 0, 6, 6, 0, PI2, 0, true); }, '#5a6474', { sd: 4, ln: 2.6 }); part(g, function (g) { rr(g, -6.5, 10, 13, 92, 4); }, '#5a6474', { sd: 4, hl: 2, ln: 2.6 }); part(g, function (g) { rr(g, -34, 20, 68, 11, 5); }, '#7a5a44', { sd: 3, ln: 2.6 }); part(g, function (g) { g.beginPath(); g.moveTo(-58, 66); g.quadraticCurveTo(-44, 112, 0, 116); g.quadraticCurveTo(44, 112, 58, 66); g.lineTo(66, 88); g.quadraticCurveTo(44, 134, 0, 134); g.quadraticCurveTo(-44, 134, -66, 88); g.closePath(); }, '#5a6474', { sd: 6, hl: 2.4, ln: 2.6 }); g.restore(); el(g, 14, 872, 92, 13, 'rgba(60,44,50,.6)');
    [[42, 500, 34, 1.8], [30, 590, 40, 1.8]].forEach(function (q) { folk(g, q[0], q[1], q[2], { c: '#241c38', arms: 1.8, step: 0.6, cape: '#33284c' }); });
  }
  p.cut(function (g) { [[-104, 66, 0], [-62, 78, 1], [96, 62, 2], [130, 58, 3]].forEach(function (q) { folk(g, q[0], 846, q[1], { c: '#1c1830', cape: q[2] === 1 ? '#2a2444' : 0, flag: q[2] === 1 ? '#f0ecf4' : 0, wind: 0.8, arms: q[2] === 0 ? 1.6 : q[2] === 2 ? 1.2 : 0.1 }); }); }, { rim: [[0, 2.4, '#f0fff0', 0.9]], box: [-170, 690, 360, 170] });
  p.end(0.42, '#04182c');
  p.live('s6-tw0', p.x0, p.y0, p.W, HZ - p.y0, function (g) { g.globalCompositeOperation = 'lighter'; for (i = 0; i < 46; i++) { var z = 0.7 + r() * 2.6, q = V((r() - 0.5) * 900, z); el(g, q[0], q[1], (16 + r() * 26) / z, 2.4 / z, 'rgba(240,255,250,.55)'); } }, '', 0.5); p.mist(HZ - 70, 150, '#ffffff', 0.4, 34); p.live('s6-fall', p.x0, HZ, p.W, 230, function (g) { for (i = 0; i < 60; i++) { var s = i % 2 ? 1 : -1; el(g, s * (280 + r() * 50), HZ + r() * 200, 1.2 + r() * 1.4, 4 + r() * 8, '#ffffff'); } });
};

// ═════════ 9. stillBlast — 터지다 만 폭발. 불길이 꽃잎처럼 굳었다 ═════════
//   층: star 산만 한 별이 땅 한 뼘 위에 멈춰 있다 (26화)
function petal(g, x, y, a, l, w, c, k) {      // 불의 꽃잎 하나: 뿌리는 희고 끝은 검붉다
  g.save(); g.translate(x, y); g.rotate(a); var b = k || 0; g.beginPath(); g.moveTo(-w * 0.16, 0); g.bezierCurveTo(-w * 0.9, -l * 0.32, -w * 0.62, -l * 0.72, w * b, -l); g.bezierCurveTo(w * 0.7 + w * b * 0.3, -l * 0.7, w * 0.86, -l * 0.3, w * 0.16, 0); g.closePath(); g.fillStyle = lin(g, 0, 0, 0, -l, c); g.fill();
  g.save(); g.clip(); g.globalCompositeOperation = 'lighter'; for (var i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(i * w * 0.03, 0); g.quadraticCurveTo(i * w * 0.24, -l * 0.5, i * w * 0.12 + w * b * 0.8, -l * 0.95); g.strokeStyle = lin(g, 0, 0, 0, -l, ['rgba(255,250,210,.5)', 'rgba(255,190,110,.22)', 'rgba(255,120,90,0)']); g.lineWidth = w * 0.035; g.stroke(); } g.restore();
  g.beginPath(); g.moveTo(-w * 0.16, 0); g.bezierCurveTo(-w * 0.9, -l * 0.32, -w * 0.62, -l * 0.72, w * b, -l); g.strokeStyle = 'rgba(255,240,196,.85)'; g.lineWidth = 2.4; g.stroke(); g.beginPath(); g.moveTo(w * b, -l); g.bezierCurveTo(w * 0.7 + w * b * 0.3, -l * 0.7, w * 0.86, -l * 0.3, w * 0.16, 0); g.strokeStyle = 'rgba(255,176,110,.5)'; g.lineWidth = 1.6; g.stroke(); g.restore();
}
S6.stillBlast = function (p, L) {
  var g = p.g, r = rnd(41), i, CY = 640; if (L.star) return hungStar(p, L);
  p.fill([[0, '#0b1a3c'], [0.18, '#1d3c6c'], [0.34, '#4a6a94'], [0.46, '#c8989c'], [0.54, '#ffd8a0'], [0.6, '#6a5060'], [1, '#120c1c']]); p.stars(150, 6, 380, 1.8);
  p.soft(function (g) { glow(g, 0, 470, 560, '#ff9a50', 0.6, 460); bank(g, 3, p.x0 - 40, -170, 420, 150, 26, ['#1c2c54', '#5a5c84', '#e8a08c'], [0.5, 0.3], 1.1); bank(g, 5, 170, p.x1 + 40, 420, 150, 26, ['#1c2c54', '#5a5c84', '#e8a08c'], [-0.5, 0.3], 1.1); }, 0.42);
  ridge(g, p, 7, 640, 60, 0.006, '#4c5078', '#c89088', { fog: 700 }); g.fillStyle = lin(g, 0, 660, 0, 1000, ['#e8a878', '#8a4a50', '#241628', '#120c1c']); g.fillRect(p.x0, 662, p.W, p.y1 - 662);
  // 꽃잎 네 겹: 뒤에서 앞으로
  var C = [['#ffe0a0', '#e8503a', '#7a1c44', '#2c1238'], ['#fff0bc', '#ff8038', '#d8384a', '#5c1846'], ['#fff8dc', '#ffb84c', '#ff6a3a', '#b02c4a'], ['#ffffff', '#ffe89a', '#ffb24c', '#ff7a40']];
  [[11, 1.28, 520, 150, 0], [9, 1.16, 430, 140, 1], [8, 1.02, 320, 118, 2], [6, 0.8, 200, 82, 3]].forEach(function (q, n) { p.glow(0, CY - 60, 420 - n * 60, ['#ff5a3a', '#ff8a3a', '#ffc060', '#fff0c0'][n], 0.5, 360 - n * 50); for (i = 0; i < q[0]; i++) { var u = q[0] === 1 ? 0 : i / (q[0] - 1) * 2 - 1, a = u * q[1] + (r() - 0.5) * 0.12, l = q[2] * (1 - Math.abs(u) * 0.22) * (0.86 + r() * 0.24); petal(g, u * 30, CY, a, l, q[3] * (0.8 + r() * 0.35), C[n], (r() - 0.5) * 0.5 + u * 0.34); } });
  p.glow(0, CY - 30, 230, '#ffffff', 0.95, 170); p.glow(0, CY, 420, '#fff0c0', 0.75, 40); spark(g, 0, CY - 40, 150, '#ffffff', 0.9);
  // 허공에 걸린 모래와 돌과 고리 모양의 충격
  g.save(); g.globalCompositeOperation = 'lighter'; [[330, 44, 0.5], [420, 60, 0.28]].forEach(function (q) { el(g, 0, CY + 6, q[0], q[1]); g.strokeStyle = 'rgba(255,220,170,' + q[2] + ')'; g.lineWidth = 5; g.stroke(); }); g.restore();
  p.cut(function (g) { for (i = 0; i < 90; i++) { var a = (r() * 2 - 1) * 1.45, d = 220 + r() * 330, x = Math.sin(a) * d, y = CY - 20 - Math.cos(a) * d * 0.95, s = 2 + Math.pow(r(), 3) * 24; g.save(); g.translate(x, y); g.rotate(r() * 6); pfill(g, [-s, -s * 0.5, s * 0.2, -s, s, -s * 0.1, s * 0.5, s * 0.8, -s * 0.6, s * 0.7], ['#4a3444', '#6a4650', '#33263c'][i % 3]); g.restore(); } }, { rim: [[0, -1.8, '#ffd090', 1]], box: [-600, 0, 1200, 700] });
  for (i = 0; i < 420; i++) { var a2 = (r() * 2 - 1) * 1.5, d2 = 120 + r() * 500; g.globalAlpha = 0.4 + r() * 0.6; el(g, Math.sin(a2) * d2, CY - 10 - Math.cos(a2) * d2, 0.8 + r() * 1.8, 0.8 + r() * 1.8, i % 3 ? '#ffe6b0' : '#ffffff'); } g.globalAlpha = 1;
  // 뛰던 채로 굳은 이들과, 그 사이를 걸어 들어가는 우리
  p.cut(function (g) { [[-250, 760, 70, 1], [-196, 778, 78, 1], [-306, 792, 86, 1], [236, 764, 70, -1], [288, 786, 84, -1], [190, 780, 76, -1]].forEach(function (q, n) { folk(g, q[0], q[1], q[2], { c: '#6a4a58', coat: ['#8a5a5c', '#7a5a70', '#94685c'][n % 3], hair: '#5a3c4c', arms: n % 2 ? 1.5 : 0.9, step: 1.7, dir: -q[3], hat: n % 3 === 0 ? 'sat' : '' }); }); }, { rim: [[0, 2, '#ffe8c0', 0.8]], box: [-360, 640, 720, 180] });
  p.cut(function (g) { [[-52, 84, 0], [-6, 98, 1], [44, 80, 2]].forEach(function (q) { folk(g, q[0], 846, q[1], { c: '#160e22', coat: '#1e1430', cape: q[2] < 2 ? '#2a1a3c' : 0, flag: q[2] === 1 ? '#f0e8ee' : 0, wind: 0.2, step: 0.7 }); }); }, { rim: [[0, 3, '#fff0c4', 1], [2, 0, '#ffb070', 0.6]], box: [-120, 680, 280, 180] });
  [[-52], [-6], [44]].forEach(function (q) { g.fillStyle = lin(g, 0, 846, 0, 960, ['rgba(20,10,28,.7)', 'rgba(20,10,28,0)']); pfill(g, [q[0] - 14, 844, q[0] + 14, 844, q[0] * 1.5 + 26, 970, q[0] * 1.5 - 26, 970], g.fillStyle); });
  p.end(0.45, '#0a0618'); p.live('s6-breath', -330, 330, 660, 480, function (g) { glow(g, 0, CY - 60, 320, '#ffd890', 0.5, 230); }, '', 0.3); p.live('s6-tw0', -360, 80, 720, 640, function (g) { for (i = 0; i < 22; i++) { var a = (r() * 2 - 1) * 1.3, d = 200 + r() * 330; spark(g, Math.sin(a) * d, CY - Math.cos(a) * d, 5 + r() * 9, '#fff0c0', 0.9); } }, '', 0.7);
};
function hungStar(p, L) {      // 땅 한 뼘 위에 멈춘 별
  var g = p.g, r = rnd(19), i, SX = 26, SY = 330, R = 268;
  p.fill([[0, '#1a0c34'], [0.2, '#4a1c4c'], [0.36, '#a03c48'], [0.48, '#ff8c4c'], [0.55, '#ffd890'], [0.6, '#8a4a48'], [1, '#140a18']]); p.stars(140, 6, 300, 2);
  p.soft(function (g) { glow(g, SX, SY, 620, '#ff7a30', 0.75, 560); bank(g, 3, p.x0 - 40, p.x1 + 40, 0, 170, 40, ['#3a1440', '#8c2c48', '#ff9a5c'], [0, 0.6], 0.9); }, 0.42);
  // 뒤로 끌린 불꼬리 (굳었다)
  for (i = 0; i < 26; i++) { var a = -0.62 + (r() - 0.5) * 1.5, l = R + 120 + r() * 330; petal(g, SX + Math.sin(a) * R * 0.45, SY - Math.cos(a) * R * 0.45, a * 0.75 - 0.2, l, 70 + r() * 70, i % 3 ? ['rgba(255,240,180,.95)', 'rgba(255,140,50,.85)', 'rgba(216,50,60,.6)', 'rgba(120,20,70,.1)'] : ['rgba(255,255,230,.95)', 'rgba(255,200,90,.8)', 'rgba(255,110,50,.5)', 'rgba(200,40,60,0)'], -0.3); }
  p.cut(function (g) { el(g, SX, SY, R, R, '#5a2430'); g.save(); el(g, SX, SY, R, R); g.clip(); g.fillStyle = rad(g, SX - 40, SY + 190, R * 1.9, ['#ffb050', '#c8442c', '#6a2434', '#33142c']); g.fillRect(SX - R, SY - R, R * 2, R * 2); for (i = 0; i < 40; i++) { var s = 30 + r() * 70; g.globalAlpha = 0.4; g.drawImage(tint('puff', i % 3, i % 2 ? '#3a1628' : '#a84030'), SX + (r() - 0.5) * R * 2 - s, SY + (r() - 0.5) * R * 2 - s, s * 2, s * 2); } g.globalAlpha = 1;
    for (i = 0; i < 15; i++) { var x = SX + (r() - 0.5) * R * 1.5, y = SY + (r() - 0.5) * R * 1.5, s2 = 14 + r() * 40; el(g, x, y, s2, s2 * 0.8, 'rgba(50,16,36,.55)'); g.beginPath(); g.ellipse(x, y, s2, s2 * 0.8, 0, 0.2, PI - 0.2); g.strokeStyle = 'rgba(255,170,90,.6)'; g.lineWidth = 3; g.stroke(); }
    g.globalCompositeOperation = 'lighter'; for (i = 0; i < 22; i++) { var th = -PI + PI * (i + 0.5) / 22 + (r() - 0.5) * 0.1, ln = [SX + Math.cos(th) * 30, SY + R - 6 + Math.sin(th) * 20], sg = 5 + (r() * 5 | 0); for (var j = 1; j < sg; j++) { th += (r() - 0.5) * 0.7; ln.push(ln[j * 2 - 2] + Math.cos(th) * 56 * (0.6 + r() * 0.7), ln[j * 2 - 1] + Math.sin(th) * 56 * (0.6 + r() * 0.7)); } line(g, ln, 'rgba(255,100,40,.32)', 15); line(g, ln, 'rgba(255,206,120,.95)', 3.6); line(g, ln.slice(0, 6), '#fff4c8', 5); } g.restore(); }, { box: [SX - R - 6, SY - R - 6, R * 2 + 12, R * 2 + 12], rim: [[0, -9, '#fff0b8', 0.95], [6, -4, '#ffb050', 0.8]], lit: function (g) { g.fillStyle = lin(g, 0, SY - R, 0, SY + R, ['rgba(60,16,60,.4)', 'rgba(255,140,60,0)', 'rgba(255,240,180,.75)']); g.fillRect(SX - R, SY - R, R * 2, R * 2); } });
  p.glow(SX, SY + R + 6, 380, '#fff4c8', 1, 60); p.glow(SX, SY + R, 200, '#ffffff', 0.9, 40);
  // 땅 한 뼘 아래: 모래에 묻힌 목척교와 도시
  ridge(g, p, 9, 690, 56, 0.006, '#c86a48', '#ffd08a', { fog: 740, rim: 'rgba(255,250,210,.9)' }); city(g, 35, p.x0, p.x1, 716, 6, 46, '#7a3440', null, {}); hanbit(g, -274, 724, 190, { c: ['#5a2438', '#d87850', '#fff0b8'] });
  ridge(g, p, 23, 752, 60, 0.005, '#e89458', '#7a3a40', { fog: 860, rim: '#fff0c0', rw: 2 }); for (i = 0; i < 5; i++) { g.beginPath(); g.arc(-60 + i * 74, 800, 32, PI, 0); g.lineTo(-60 + i * 74 + 38, 800); g.lineTo(-60 + i * 74 + 38, 756); g.lineTo(-60 + i * 74 - 38, 756); g.lineTo(-60 + i * 74 - 38, 800); g.closePath(); g.fillStyle = '#5a2c3c'; g.fill(); } line(g, [-104, 755, 280, 755], '#ffd8a0', 3); for (i = 0; i < 9; i++) line(g, [-98 + i * 46, 754, -98 + i * 46, 738], '#5a2c3c', 4); line(g, [-104, 738, 280, 738], '#5a2c3c', 4);
  for (i = 0; i < 200; i++) { g.globalAlpha = 0.5 + r() * 0.5; el(g, SX + (r() - 0.5) * 800, 560 + r() * 200, 1 + r() * 2.4, 1 + r() * 2.4, '#ffe6b0'); } g.globalAlpha = 1;
  hill(p, 842, ['#5a2838', '#1c0c1c'], 24, 40); p.cut(function (g) { [[-90, 58, 0], [-52, 70, 1], [-8, 56, 2]].forEach(function (q) { folk(g, q[0], ridgeAt(24, 842, 40, 0.004, q[0]) + 6, q[1], { c: '#1c0c1e', cape: q[2] === 1 ? '#2c142c' : 0, flag: q[2] === 1 ? '#fff0e0' : 0, wind: 0.2, arms: q[2] === 2 ? 1.5 : 0.1 }); }); }, { rim: [[0, 2.6, '#fff0b8', 1]], box: [-150, 690, 240, 170] });
  p.end(0.45, '#10061a'); p.live('s6-breath', SX - 420, SY - 60, 840, 460, function (g) { glow(g, SX, SY + R - 20, 400, '#ffb050', 0.6, 160); }, '', 0.25);
}

// ═════════ 10. sandTower — 왕릉인 줄 알았던 모래 언덕에서 솟은 탑 꼭대기 ═════════
//   층: sunset 해가 진다 (해가 지평선에 걸리고 하늘이 붉어진다)
S6.sandTower = function (p, L) {
  var g = p.g, r = rnd(33), i, sun = !!L.sunset, sy = sun ? 560 : 330;
  p.fill(sun ? [[0, '#1c1450'], [0.18, '#5a2c74'], [0.34, '#c84a64'], [0.46, '#ff9a54'], [0.54, '#ffe090'], [0.6, '#c87048'], [1, '#1c0e20']] : [[0, '#2a5aa0'], [0.2, '#6aa0cc'], [0.38, '#f0c890'], [0.5, '#ffe8b0'], [0.58, '#f0b070'], [1, '#3a1e28']]);
  p.soft(function (g) { glow(g, -170, sy, 480, '#fff0b8', 0.9); [[p.x0 - 40, -60, 250], [-40, p.x1 + 40, 170], [120, p.x1 + 40, 420]].forEach(function (q, n) { bank(g, n + 4, q[0], q[1], q[2], 70, 18, sun ? ['#6a2c60', '#d85c5c', '#ffd890'] : ['#c89878', '#f4d0a0', '#fffae0'], [-0.4, sun ? 0.5 : 0.2], 0.45); }); }, 0.42);
  el(g, -170, sy, 58, 58, '#fffbe4'); p.glow(-170, sy, 150, '#fff4c4', 0.8);
  var D = sun ? ['#d86a48', '#ffb468', '#8a3a44', '#5a2438', '#33162c'] : ['#e8a868', '#ffe0a0', '#c88450', '#9a5a3c', '#5a3430'];
  ridge(g, p, 6, 600, 60, 0.0045, D[1], D[0], { fog: 690, rim: 'rgba(255,250,214,.9)' }); ridge(g, p, 13, 650, 90, 0.0042, mix(D[1], D[0], 0.5), D[2], { fog: 790, rim: 'rgba(255,244,200,.9)', rw: 2 });
  for (i = 0; i < 7; i++) { var bx = [-320, -286, 238, 276, 330, 190, -230][i], bh = [40, 22, 54, 30, 44, 18, 16][i]; g.fillStyle = mix(D[2], D[0], 0.4); g.save(); g.translate(bx, 690); g.rotate((i % 3 - 1) * 0.1); g.fillRect(-11, -bh, 22, bh + 30); g.restore(); }      // 모래 위로 나온 옥상들
  // 언덕에서 솟는 탑: 전망대까지 드러났다
  p.cut(function (g) { hanbit(g, 40, 1010, 920, { c: sun ? ['#4a1c3c', '#c86a58', '#fff0b8'] : ['#6a4450', '#d8b088', '#fffbe4'], win: '#8a4a4c', side: -1, beacon: '#ff5a4a' }); }, { box: [-120, 70, 330, 720], rim: [[4, 1, '#fff6cc', 0.95]] });
  // 모래가 흘러내린다
  g.beginPath(); g.moveTo(p.x0, p.y1); g.lineTo(p.x0, 770); g.bezierCurveTo(-260, 742, -170, 640, -70, 566); g.bezierCurveTo(-30, 540, 10, 548, 40, 552); g.bezierCurveTo(80, 546, 118, 552, 150, 574); g.bezierCurveTo(230, 640, 300, 730, p.x1, 752); g.lineTo(p.x1, p.y1); g.closePath(); g.fillStyle = lin(g, -300, 560, 300, 900, [D[1], D[0], D[2], D[3]]); g.fill(); g.save(); g.clip();
  pfill(g, [40, 548, 150, 574, 330, 740, p.x1, 760, p.x1, p.y1, 60, p.y1, 20, 800, 70, 680], A(D[4], 0.42)); for (i = 0; i < 60; i++) { var x = -140 + r() * 330, t = r(); g.globalAlpha = 0.5; curve(g, [x * 0.5 + 40 * 0.5, 556 + t * 40, x * 0.9 + 10, 650 + t * 60, x * 1.9, 780 + t * 80], i % 2 ? '#fff0c0' : D[3], 1.4 + r() * 2); } g.globalAlpha = 1; for (i = 0; i < 12; i++) curve(g, [p.x0, 790 + i * 17, -140, 740 + i * 22, 60, 770 + i * 20, p.x1, 780 + i * 18], A(D[4], 0.2), 2.4); g.restore();
  g.fillStyle = lin(g, 0, 780, 0, 1100, ['rgba(30,14,28,0)', '#1c0e1c']); g.fillRect(p.x0, 780, p.W, p.y1 - 780);
  p.soft(function (g) { for (i = 0; i < 40; i++) { var s = 26 + r() * 50, u = r() * 2 - 1; g.globalAlpha = 0.6; g.drawImage(tint('puff', i % 3, i % 2 ? '#fff0c8' : D[1]), 40 + u * 170 - s, 556 + Math.abs(u) * 90 - s * 0.6 + r() * 20, s * 2, s * 1.2); } }, 0.42);
  // 전망대 지붕에 선 사람들
  p.cut(function (g) { [[-46, 62, 0], [-8, 74, 1], [92, 60, 2], [124, 54, 3]].forEach(function (q) { folk(g, q[0], 498, q[1], { c: '#241026', coat: '#33182f', cape: q[2] < 2 ? '#3c1c38' : 0, flag: q[2] === 1 ? '#fff6ea' : 0, wind: 1.2, arms: q[2] === 3 ? 1.4 : 0.1, dir: q[2] < 2 ? 1 : 1 }); }); }, { rim: [[3, 1, '#fff2c0', 1]], box: [-110, 340, 300, 170] });
  g.save(); g.globalCompositeOperation = 'lighter'; for (i = 0; i < 90; i++) { g.globalAlpha = 0.3 + r() * 0.7; el(g, -300 + r() * 640, 420 + r() * 330, 0.8 + r() * 2, 0.8 + r() * 2, '#ffe9b0'); } g.restore();
  p.end(0.4, '#1a0a1c'); p.live('s6-fall', -160, 560, 420, 230, function (g) { for (i = 0; i < 110; i++) { var u = r() * 2 - 1, t = r(); el(g, 44 + u * (60 + t * 130), 566 + t * 190, 0.9 + r() * 1.8, 1.6 + r() * 4, '#fff2c8'); } }); p.mist(520, 220, '#ffe8b8', 0.32, 30);
};

// ═════════ 12. twoSeats — 깊이 파인 두 발자국과, 그 옆의 깨끗한 자리 ═════════
//   층: flags 문밖. 낡은 깃발 열 개와 손자국 수천 개 (17화) · lamp 탑에 작은 불이 켜졌다 (28화) · man 그 자리에 선 사람 (28화)
S6.twoSeats = function (p, L) {
  var g = p.g, r = rnd(51), i; if (L.flags) return tenFlags(p, L);
  p.fill([[0, '#0a0c26'], [0.3, '#1c2250'], [0.5, '#33386c'], [1, '#0a0a1c']]);
  // 둥근 벽과 큰 창, 꺼진 고리 열 개
  g.fillStyle = lin(g, p.x0, 0, p.x1, 0, ['#0d1030', '#343a70', '#4a4f8a', '#343a70', '#0d1030']); g.fillRect(p.x0, p.y0, p.W, 640 - p.y0); for (i = 0; i < 16; i++) { var y = p.y0 + 30 + i * 52; if (y > 560) break; curve(g, [p.x0, y - 26, -180, y + 8, 180, y + 8, p.x1, y - 26], 'rgba(10,12,40,.4)', 2.4); }
  function win(x, w, h) { g.save(); g.beginPath(); g.moveTo(x - w / 2, 470); g.lineTo(x - w / 2, 470 - h + w / 2); g.arc(x, 470 - h + w / 2, w / 2, PI, 0); g.lineTo(x + w / 2, 470); g.closePath(); g.save(); g.shadowColor = 'transparent'; g.fillStyle = lin(g, 0, 470 - h, 0, 470, ['#10204c', '#33589c', '#9cc0e0', '#ffe2b8']); g.fill(); g.restore(); g.clip(); var q = rnd(x + 400); for (var i = 0; i < 30; i++) { g.globalAlpha = 0.4 + q() * 0.6; el(g, x + (q() - 0.5) * w, 470 - h + q() * h * 0.6, 1 + q() * 1.4, 1 + q() * 1.4, '#ffffff'); } g.globalAlpha = 1; ridge(g, p, 5, 446, 30, 0.012, '#4a5a8c', '#8c88a8', { x0: x - w, x1: x + w, bot: 480 }); if (Math.abs(x) < 10) hanbit(g, x, 474, 170, { c: ['#2a3568', '#8c94b8', '#fff0dc'], win: '#ffe6a8' }); g.restore(); g.beginPath(); g.moveTo(x - w / 2, 470); g.lineTo(x - w / 2, 470 - h + w / 2); g.arc(x, 470 - h + w / 2, w / 2, PI, 0); g.lineTo(x + w / 2, 470); g.closePath(); g.strokeStyle = '#12153a'; g.lineWidth = 11; g.stroke(); g.strokeStyle = '#7a80b8'; g.lineWidth = 2.4; g.stroke(); line(g, [x, 470 - h, x, 470], '#12153a', 6); line(g, [x - w / 2, 470 - h * 0.45, x + w / 2, 470 - h * 0.45], '#12153a', 6); }
  win(0, 190, 370); win(-262, 104, 260); win(262, 104, 260);
  for (i = 0; i < 10; i++) { var an = (200 + i * 15.6) / 180 * PI, rx = Math.cos(an) * 316, ry = 300 + Math.sin(an) * 262; line(g, [rx, ry - 44, rx, ry - 20], '#0a0c26', 3); ringDead(g, rx, ry, 21, RING[i]); }
  // 바닥: 돌 판이 둥글게 깔렸다
  var FY = 470; g.fillStyle = lin(g, 0, FY, 0, p.y1, ['#7a7ca8', '#5a5c8c', '#2c2e58', '#0c0c20']); g.beginPath(); g.moveTo(p.x0, FY + 34); g.quadraticCurveTo(0, FY - 26, p.x1, FY + 34); g.lineTo(p.x1, p.y1); g.lineTo(p.x0, p.y1); g.closePath(); g.fill(); g.save(); g.clip();
  p.soft(function (g) { for (i = 0; i < 90; i++) { var s = 40 + r() * 90; g.globalAlpha = 0.22; g.drawImage(tint('haze', i % 3, i % 2 ? '#a8a4c0' : '#2a2c58'), lerp(p.x0, p.x1, r()) - s, FY + r() * 460 - s * 0.4, s * 2, s * 0.8); } }, 0.4);
  [[150, 34], [270, 74], [410, 128], [590, 200], [820, 300]].forEach(function (q) { el(g, 0, 676, q[0], q[1]); g.strokeStyle = 'rgba(14,16,48,.55)'; g.lineWidth = 3; g.stroke(); el(g, 0, 678.5, q[0], q[1]); g.strokeStyle = 'rgba(200,204,240,.18)'; g.lineWidth = 1.6; g.stroke(); }); for (i = 0; i < 24; i++) { an = i / 24 * PI2; line(g, [Math.cos(an) * 270, 676 + Math.sin(an) * 74, Math.cos(an) * 1000, 676 + Math.sin(an) * 370], 'rgba(14,16,48,.45)', 2.4); }
  g.restore();
  // 창에서 내려온 빛
  g.save(); g.globalCompositeOperation = 'lighter'; [[-95, 95, -230, 300, 0.34]].forEach(function (q) { g.beginPath(); g.moveTo(q[0], 120); g.lineTo(q[1], 120); g.lineTo(q[3], 870); g.lineTo(q[2], 870); g.closePath(); g.fillStyle = lin(g, 0, 120, 0, 870, ['rgba(200,220,255,.05)', 'rgba(255,238,204,' + q[4] + ')', 'rgba(255,238,204,0)']); g.fill(); }); g.restore();
  // 깨끗한 자리: 이천 년 날마다 닦아 거울이 되었다
  g.save(); g.translate(128, 690); g.save(); g.scale(1, 0.4); el(g, 0, 0, 122, 122); g.clip(); g.fillStyle = lin(g, 0, -122, 0, 122, ['#33589c', '#9cc4ec', '#fff0d0', '#ffd8a0']); g.fillRect(-130, -130, 260, 260); g.save(); g.translate(-18, -118); g.scale(1, -1.35); g.globalAlpha = 0.8; hanbit(g, 0, 0, 160, { c: ['#33467c', '#a0acc8', '#ffffff'], win: '#fff0c0' }); g.restore(); for (i = 0; i < 24; i++) { g.globalAlpha = 0.8; el(g, (r() - 0.5) * 220, (r() - 0.7) * 160, 1.6, 3.4, '#ffffff'); } g.globalAlpha = 1; g.restore(); g.scale(1, 0.4); el(g, 0, 0, 122, 122); g.strokeStyle = '#fff6dc'; g.lineWidth = 4; g.stroke(); el(g, 0, 0, 129, 129); g.strokeStyle = 'rgba(20,22,60,.6)'; g.lineWidth = 5; g.stroke(); g.restore(); p.glow(128, 688, 190, '#fff0cc', 0.6, 86); spark(g, 196, 664, 34, '#ffffff', 0.95); spark(g, 74, 712, 20, '#ffffff', 0.8);
  // 두 발자국: 무릎이 들어갈 만큼
  function foot(x, y, m) { g.save(); g.translate(x, y); g.rotate(m * 0.1); function sole(k) { g.beginPath(); g.moveTo(-26 * k, 34 * k); g.bezierCurveTo(-34 * k, 10 * k, -28 * k, -6 * k, -30 * k, -22 * k); g.bezierCurveTo(-30 * k, -46 * k, 28 * k, -48 * k, 30 * k, -22 * k); g.bezierCurveTo(30 * k, -4 * k, 26 * k, 10 * k, 24 * k, 34 * k); g.bezierCurveTo(18 * k, 50 * k, -20 * k, 50 * k, -26 * k, 34 * k); g.closePath(); }
    for (var i = 0; i < 9; i++) { var a = i / 9 * PI2 + m, l = 60 + h1(i + m * 3) * 60; line(g, [Math.cos(a) * 40, Math.sin(a) * 40, Math.cos(a + 0.14) * l * 0.8, Math.sin(a + 0.14) * l * 0.62, Math.cos(a - 0.06) * l * 1.3, Math.sin(a - 0.06) * l * 0.9], 'rgba(10,12,36,.8)', 2.6); } sole(1.28); g.fillStyle = '#8c8eb8'; g.fill(); sole(1.12); g.fillStyle = '#3a3c6c'; g.fill(); sole(1); g.fillStyle = lin(g, 0, -40, 0, 46, ['#05061a', '#0c0e2c', '#2c2f5c']); g.fill(); g.save(); g.clip(); [10, 20, 31].forEach(function (d) { g.save(); g.translate(0, d); sole(1.02); g.strokeStyle = 'rgba(110,114,170,.3)'; g.lineWidth = 2; g.stroke(); g.restore(); }); g.restore(); g.beginPath(); g.moveTo(-26, 34); g.bezierCurveTo(-20, 52, 18, 52, 24, 34); g.strokeStyle = '#fff0d0'; g.lineWidth = 3; g.stroke(); g.restore(); }
  g.save(); g.translate(-120, 694); g.scale(1.3, 0.86); foot(-38, 0, -1); foot(40, 4, 1); for (i = 0; i < 40; i++) { an = r() * PI2; var d = 86 + r() * 50, z = 2 + r() * 6; pfill(g, [Math.cos(an) * d - z, Math.sin(an) * d * 0.6, Math.cos(an) * d, Math.sin(an) * d * 0.6 - z, Math.cos(an) * d + z, Math.sin(an) * d * 0.6 + z * 0.4], i % 2 ? '#8c8eb8' : '#2a2c58'); } g.restore();
  if (L.man) { p.glow(-118, 520, 210, '#fff0cc', 0.7, 240); g.save(); g.globalCompositeOperation = 'lighter'; for (i = 0; i < 10; i++) { var s = i < 5 ? -1 : 1; g.beginPath(); g.moveTo(-118 + s * 128, 516); g.quadraticCurveTo(-118 + s * (150 + i % 5 * 8), 300, -118 + s * (60 + i % 5 * 46), p.y0); g.strokeStyle = A(RING[i], 0.75); g.lineWidth = 2.6; g.stroke(); } g.restore(); p.cut(function (g) { g.save(); g.translate(-118, 706); g.scale(0.68, 0.68); manBack(g, false); g.restore(); }, { box: [-290, 440, 350, 275], rim: [[0, 3, '#fff6dc', 1]] }); }
  if (L.lamp || L.man) { p.glow(128, 600, 150, '#ffc860', 0.9); line(g, [128, 470, 128, 566], '#1a1c40', 3); part(g, function (g) { g.beginPath(); g.moveTo(104, 578); g.lineTo(152, 578); g.lineTo(146, 632); g.lineTo(110, 632); g.closePath(); }, '#ffd878', { sd: 5, hl: 2, ln: 3 }); part(g, function (g) { poly(g, [98, 580, 128, 558, 158, 580]); }, '#8a5a34', { sd: 3, ln: 3 }); el(g, 128, 606, 8, 14, '#ffffff'); }
  for (i = 0; i < 90; i++) { g.globalAlpha = 0.25 + r() * 0.65; el(g, -220 + r() * 480, 160 + r() * 560, 0.8 + r() * 1.7, 0.8 + r() * 1.7, '#fff2d8'); } g.globalAlpha = 1;
  g.fillStyle = lin(g, 0, 800, 0, 1080, ['rgba(8,8,24,0)', 'rgba(8,8,24,.9)']); g.fillRect(p.x0, 800, p.W, p.y1 - 800); p.end(0.6);
  p.live('s6-breath', -20, 580, 300, 220, function (g) { glow(g, 128, 688, 140, '#fff0cc', 0.6, 70); spark(g, 196, 664, 46, '#ffffff', 0.9); }); p.live('s6-mist', -260, 140, 540, 600, function (g) { for (i = 0; i < 44; i++) { g.globalAlpha = 0.4 + r() * 0.6; el(g, -230 + r() * 480, 160 + r() * 560, 1 + r() * 2, 1 + r() * 2, '#fff6e4'); } }, 'animation-duration:16s');
};
function ringDead(g, x, y, s, c) { el(g, x, y, s, s); g.strokeStyle = '#0a0a20'; g.lineWidth = s * 0.56; g.stroke(); g.strokeStyle = mix(c, '#5a5878', 0.78); g.lineWidth = s * 0.36; g.stroke(); g.beginPath(); g.arc(x, y - 0.5, s + 1, 3.4, 5.2); g.strokeStyle = '#b8b4d8'; g.lineWidth = s * 0.1; g.stroke(); }
function crest(g, i, s, c) {      // 열 집의 무늬
  g.save(); g.scale(s / 20, s / 20); g.fillStyle = g.strokeStyle = c; g.lineWidth = 3; g.lineCap = g.lineJoin = 'round';
  if (i === 0) { g.beginPath(); g.moveTo(-13, -14); g.lineTo(13, -14); g.quadraticCurveTo(14, 8, 0, 17); g.quadraticCurveTo(-14, 8, -13, -14); g.stroke(); line(g, [0, -8, 0, 8], c, 3); line(g, [-7, -2, 7, -2], c, 3); } else if (i === 1) { g.beginPath(); g.arc(0, 0, 12, PI * 0.72, PI * 2.28); g.lineWidth = 6; g.stroke(); } else if (i === 2) { [-1, 1].forEach(function (q) { g.beginPath(); g.moveTo(0, 10); g.quadraticCurveTo(q * 8, -14, q * 18, -12); g.quadraticCurveTo(q * 14, 6, 0, 10); g.fill(); }); } else if (i === 3) [-8, 1, 10].forEach(function (y) { curve(g, [-15, y, -7, y - 6, 0, y, 7, y - 6, 15, y], c, 3.4); }); else if (i === 4) { line(g, [0, 17, 0, -8], c, 3.4); pfill(g, [-6, -7, 0, -19, 6, -7], c); line(g, [-9, 4, 9, 4], c, 3); } else if (i === 5) { g.beginPath(); g.arc(-4, 0, 15, -1.1, 1.1); g.stroke(); line(g, [2, -13, 2, 13], c, 1.6); line(g, [-12, 0, 14, 0], c, 2.4); } else if (i === 6) { for (var k = -2; k <= 2; k++) { g.save(); g.rotate(k * 0.5); el(g, 0, -8, 4, 10, c); g.restore(); } } else if (i === 7) { rr(g, -7, -8, 14, 18, 3); g.stroke(); el(g, 0, 1, 3, 5, c); line(g, [-9, -11, 9, -11], c, 3); } else if (i === 8) { g.beginPath(); for (k = 0; k < 10; k++) { var a = k / 10 * PI2 - PI / 2, d = k % 2 ? 7 : 16; g.lineTo(Math.cos(a) * d, Math.sin(a) * d); } g.closePath(); g.fill(); } else { g.beginPath(); g.arc(0, 0, 14, 0.6, PI2 - 0.6); g.arc(6, 0, 10, PI2 - 0.9, 0.9, true); g.closePath(); g.fill(); }
  g.restore();
}
function gonfalon(g, x, y, h, i, c, rot) {      // 세로로 드리운 옛 깃발
  g.save(); g.translate(x, y); g.rotate(rot); line(g, [0, 8, 0, -h], '#100c1a', 9); line(g, [0, 8, 0, -h], '#6f5442', 5.4); line(g, [-31, -h + 14, 31, -h + 14], '#100c1a', 8); line(g, [-31, -h + 14, 31, -h + 14], '#7d6048', 4.6); pfill(g, [-5, -h, 0, -h - 17, 5, -h], '#c8b48c');
  var L = h * 0.52, t = -h + 16; part(g, function (g) { g.beginPath(); g.moveTo(-28, t); g.lineTo(28, t); g.quadraticCurveTo(31, t + L * 0.5, 27, t + L * 0.8); g.lineTo(21, t + L * 0.7); g.lineTo(17, t + L * 0.98); g.lineTo(8, t + L * 0.82); g.lineTo(2, t + L * 1.06); g.lineTo(-7, t + L * 0.84); g.lineTo(-15, t + L); g.lineTo(-20, t + L * 0.76); g.lineTo(-27, t + L * 0.9); g.quadraticCurveTo(-24, t + L * 0.5, -28, t); g.closePath(); }, mix(c, '#4c4664', 0.42), { sd: 8, hl: 2, ln: 2.6 }); g.save(); g.translate(0, t + L * 0.36); g.globalAlpha = 0.95; crest(g, i, 21, mix(c, '#fff6e0', 0.78)); g.restore(); el(g, 15, t + L * 0.62, 4, 6, '#14122a'); el(g, -13, t + L * 0.16, 3, 4, '#14122a'); curve(g, [-20, t + 4, -18, t + L * 0.4, -21, t + L * 0.7], 'rgba(20,14,40,.3)', 3); g.restore();
}
function tenFlags(p, L) {      // 문밖: 밖에서는 열리지 않던 돌문
  var g = p.g, r = rnd(52), i; p.fill([[0, '#0c1230'], [0.3, '#2c3a68'], [0.5, '#7a88a8'], [0.58, '#c8c8c8'], [0.62, '#5a607c'], [1, '#0c0e1e']]);
  p.soft(function (g) { glow(g, 0, 420, 480, '#c8d8f0', 0.35, 420); bank(g, 5, p.x0 - 40, p.x1 + 40, 40, 150, 40, ['#141c40', '#3a4878', '#8c9cc4'], [0, 0.5], 0.9); }, 0.42);
  // 문: 화면보다 높다
  var st = lin(g, -300, 0, 300, 0, ['#2c3350', '#5a6484', '#8c94ac', '#5a6484', '#2c3350']); g.fillStyle = '#171c38'; g.fillRect(-330, p.y0, 660, 740 - p.y0); g.fillStyle = st; g.fillRect(-292, p.y0, 288, 730 - p.y0); g.fillRect(4, p.y0, 288, 730 - p.y0); [-324, 296].forEach(function (x) { g.fillStyle = lin(g, x, 0, x + 28, 0, ['#4a5474', '#a0a8bc', '#4a5474']); g.fillRect(x, p.y0, 28, 742 - p.y0); });
  for (i = 0; i < 9; i++) { var y = p.y0 + 20 + i * 110; if (y > 660) break; [-292, 4].forEach(function (x) { g.fillStyle = 'rgba(20,24,56,.5)'; g.fillRect(x, y, 288, 6); g.fillStyle = 'rgba(220,226,244,.25)'; g.fillRect(x, y + 6, 288, 2); for (var j = 0; j < 7; j++) { el(g, x + 24 + j * 40, y + 22, 7, 7, '#2a3154'); el(g, x + 22 + j * 40, y + 19.6, 5, 5, '#a8b0c8'); } }); }
  line(g, [0, p.y0, 0, 730], '#060818', 9); p.glow(0, 380, 60, '#ffe0a0', 0.5, 420); line(g, [0, p.y0, 0, 730], 'rgba(255,226,170,.75)', 1.8);
  // 손자국 수천 개: 사람 키만큼의 높이에 몰려 있다
  function palm(x, y, s, a, c) { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); g.fillStyle = c; el(g, 0, 0, 5.4, 6, c); for (var j = 0; j < 4; j++) { g.save(); g.rotate(-0.42 + j * 0.26); rr(g, -1.3, -14, 2.8, 10, 1.4); g.fill(); g.restore(); } g.save(); g.rotate(-1.15); rr(g, -1.4, -10.4, 2.9, 8, 1.4); g.fill(); g.restore(); g.restore(); }
  for (i = 0; i < 900; i++) { var u = (r() + r() + r()) / 1.5 - 1, x = u * 290, yy = 560 + (r() + r() + r() - 1.5) * 190; if (Math.abs(x) < 9 || yy > 716) continue; g.globalAlpha = 0.16 + r() * 0.3; palm(x, yy, 0.8 + r() * 0.75, (r() - 0.5) * 0.9, i % 4 ? '#1a2044' : '#e8dcc8'); } for (i = 0; i < 46; i++) { x = (i % 2 ? 1 : -1) * (22 + r() * 130); g.globalAlpha = 0.65 + r() * 0.3; palm(x, 520 + r() * 130, 1.5 + r() * 0.5, (r() - 0.5) * 0.6, i % 3 ? '#141a3c' : '#f4e6cc'); } g.globalAlpha = 1;
  // 섬돌과 깃발 열
  [[720, 380, '#8c94ac', '#4a5474'], [750, 460, '#787f9c', '#3a4264'], [784, 560, '#5f6688', '#2a3052']].forEach(function (q) { var w = Math.max(q[1], q[1] / 380 * 330); g.fillStyle = q[2]; g.fillRect(-w, q[0], w * 2, 12); g.fillStyle = q[3]; g.fillRect(-w, q[0] + 12, w * 2, 26); }); g.fillStyle = lin(g, 0, 822, 0, 1000, ['#3a4060', '#0c0e1e']); g.fillRect(p.x0, 822, p.W, p.y1 - 822);
  p.cut(function (g) { for (i = 0; i < 10; i++) { var s = i < 5 ? -1 : 1, k = i < 5 ? 4 - i : i - 5; gonfalon(g, s * (44 + k * 69), 800 - (k % 2) * 6, 330 - k * 9 - (k % 2) * 26, i, RING[i], s * (0.012 + k * 0.016) + (h1(i) - 0.5) * 0.05); } }, { rim: [[0, 2.4, '#eef4ff', 0.7]], box: [-420, 430, 840, 390] });
  p.soft(function (g) { for (i = 0; i < 40; i++) { var s = 30 + r() * 56; g.globalAlpha = 0.5; g.drawImage(tint('puff', i % 3, '#c0c8dc'), lerp(-400, 400, r()) - s, 806 - s * 0.5, s * 2, s); } }, 0.42);
  p.end(0.6); snow(p, 40, 9); p.mist(660, 170, '#d8e2f4', 0.34, 44);
}

// ═════════ 13. helmetOpen — 문처럼 닫힌 투구, 그리고 그 안 ═════════
//   층: closed 닫혔다 (없을 때와 같다) · crack 금이 갔다 · open 두 문이 열리고 얼굴이 드러난다 · empty 한 뼘 열렸고 아무도 없다
//   생김새는 mon6.js 의 kingHead · kingFace 와 같은 자리, 같은 비율이다 (같은 사람)
var KG = { gold: '#d8b450', old: '#9a7c34', cape: '#2e2543', door: '#3b3450', door2: '#262036', crack: '#b9a4ff', crackL: '#f3edff', roof: '#4c4870', roofL: '#6f6a98', skin: '#e9bd96', hair: '#3a2e26', a: '#5d6b50', A: '#38422f' };
function P2(a) { return function (g) { poly(g, a); }; }
function kFace(g) {      // 64 칸 얼굴 좌표
  var o = { ln: 0.42 }; function pt(fn, c, sd, hl) { part(g, fn, c, { sd: sd, hl: hl, ln: 0.42, lx: -0.5, ly: -0.8 }); }
  g.fillStyle = '#171020'; g.fillRect(4, 2, 56, 46);
  pt(function (g) { g.beginPath(); g.moveTo(17.6, 24); g.quadraticCurveTo(17.6, 10.8, 31, 10.8); g.quadraticCurveTo(44.6, 10.8, 44.6, 23.4); g.quadraticCurveTo(44.8, 33, 38.6, 36.4); g.quadraticCurveTo(33, 38.6, 26.4, 36.6); g.quadraticCurveTo(17.6, 33.4, 17.6, 24); g.closePath(); }, KG.skin, 2.2, 0.5);
  g.save(); g.beginPath(); g.moveTo(17.6, 24); g.quadraticCurveTo(17.6, 10.8, 31, 10.8); g.quadraticCurveTo(44.6, 10.8, 44.6, 23.4); g.quadraticCurveTo(44.8, 33, 38.6, 36.4); g.quadraticCurveTo(33, 38.6, 26.4, 36.6); g.quadraticCurveTo(17.6, 33.4, 17.6, 24); g.clip(); glow(g, 26, 31, 9, '#7a5ad8', 0.3); g.fillStyle = 'rgba(70,40,70,.28)'; g.fillRect(16, 18, 30, 5.4); el(g, 41, 31.4, 2.6, 1.5, 'rgba(230,110,90,.3)'); line(g, [35.8, 27.4, 36.6, 30.2, 35.4, 30.6], 'rgba(120,64,54,.6)', 0.42); g.restore();
  [[32.8, 26.1, 1], [40.2, 25.9, 0.82]].forEach(function (e, i) {      // 한쪽은 아직 사람의 갈색, 한쪽은 어스름이 든 보라
    el(g, e[0], e[1] + 3.1, 2.7 * e[2], 1, 'rgba(120,70,80,.55)'); el(g, e[0], e[1], 2.35 * e[2], 3, '#1c1220'); el(g, e[0], e[1] + 0.1, 2 * e[2], 2.65, '#fdf8f0'); el(g, e[0] + 0.1, e[1] + 0.1, 1.75 * e[2], 2.5); g.fillStyle = lin(g, 0, e[1] - 2.4, 0, e[1] + 2.6, i ? ['#2a1410', '#6a3c20', '#c8884c'] : ['#2a1658', '#7a58e0', '#d8c4ff']); g.fill(); el(g, e[0] + 0.1, e[1] + 0.1, 0.8 * e[2], 1.3, '#120a16'); el(g, e[0] - 0.55, e[1] - 1, 0.62, 0.72, '#ffffff'); el(g, e[0] + 0.6, e[1] + 1.2, 0.34, 0.4, 'rgba(255,255,255,.8)');
    line(g, i ? [e[0] - 2.1, e[1] - 2.9, e[0], e[1] - 3, e[0] + 2, e[1] - 1.9] : [e[0] - 2.6, e[1] - 1.8, e[0], e[1] - 3, e[0] + 2.3, e[1] - 2.9], '#1c1220', 0.72); line(g, i ? [e[0] - 1.8, e[1] - 5.5, e[0] + 2, e[1] - 4.1] : [e[0] - 2.8, e[1] - 4, e[0] + 1.8, e[1] - 5.6], '#33241f', 1); });
  g.save(); g.globalCompositeOperation = 'lighter'; glow(g, 32.8, 26, 7, '#8f6dff', 0.5); g.restore(); [[[31.4, 29.4, 30, 32, 31.6, 33.6, 29.8, 36.4], 0.9], [[30, 32, 27.4, 32.6, 26, 34.4], 0.6], [[29.4, 25.4, 27, 24.4, 25.8, 26], 0.5]].forEach(function (q) { line(g, q[0], KG.crack, q[1]); line(g, q[0], '#ffffff', q[1] * 0.36); });
  line(g, [35.1, 33, 36.6, 32.7, 38.3, 33], '#7a4038', 0.62);
  pt(function (g) { g.beginPath(); g.moveTo(16.4, 32); g.quadraticCurveTo(13.8, 9.6, 31, 9.2); g.quadraticCurveTo(47.4, 9.4, 46.6, 28); g.lineTo(45, 25); g.lineTo(43.4, 21); g.lineTo(39.8, 19.6); g.lineTo(37.4, 22.8); g.lineTo(34.4, 18.8); g.lineTo(31.4, 22); g.lineTo(28.4, 19); g.quadraticCurveTo(25.4, 22, 25.4, 26); g.lineTo(23.8, 30.4); g.lineTo(21.8, 34.4); g.lineTo(19.4, 31.6); g.closePath(); }, KG.hair, 1.8, 0.6); [[22, 14, 19.6, 22, 21, 30], [27, 12, 22.6, 18, 23, 26], [36, 11, 41, 14, 44.4, 22]].forEach(function (q) { curve(g, q, 'rgba(200,160,130,.3)', 0.5); });
  pt(function (g) { g.beginPath(); g.moveTo(24, 11.4); g.quadraticCurveTo(17.8, 17, 18, 25); g.lineTo(18.2, 31); g.lineTo(20.8, 28.6); g.quadraticCurveTo(20.8, 20, 27, 14); g.closePath(); }, '#d9d4cc', 0.7, 0);
  pt(function (g) { g.beginPath(); g.moveTo(16.8, 18.8); g.quadraticCurveTo(31, 12.4, 46.2, 16.6); g.lineTo(46, 20); g.quadraticCurveTo(31, 15.8, 17, 22.4); g.closePath(); }, KG.gold, 0.8, 0.6);
}
function kHead(g, st) {      // 머리 가운데 (120, 112). st: closed · crack · open · empty
  function pt(fn, c, sd, hl, ln) { part(g, fn, c, { sd: sd, hl: hl, ln: ln || 1, lx: -0.4, ly: -0.8, ink: '#0c0816' }); }
  pt(function (g) { g.beginPath(); g.moveTo(94, 114); g.quadraticCurveTo(72, 108, 46, 118); g.quadraticCurveTo(56, 122, 50, 132); g.quadraticCurveTo(72, 120, 95, 124); g.closePath(); }, KG.gold, 3, 1); pt(function (g) { g.beginPath(); g.moveTo(95, 118); g.quadraticCurveTo(76, 124, 62, 146); g.quadraticCurveTo(72, 144, 74, 152); g.quadraticCurveTo(84, 132, 97, 127); g.closePath(); }, '#b3923e', 2.4, 0.8);
  var ajar = st === 'empty';
  if (st === 'open' || ajar) {
    pt(function (g) { rr(g, 90, 84, 62, 74, 10); }, '#0d0817', 0, 0, 1.2); g.save(); rr(g, 91, 85, 60, 72, 9); g.clip();
    if (ajar) { g.fillStyle = rad(g, 121, 124, 46, ['#2a2050', '#120c28', '#06040e']); g.fillRect(88, 80, 66, 80); var q = rnd(3); for (var i = 0; i < 26; i++) { g.globalAlpha = 0.4 + q() * 0.6; el(g, 94 + q() * 54, 94 + q() * 60, 0.3 + q() * 0.5, 0.3 + q() * 0.5, '#ffffff'); } g.globalAlpha = 1; glow(g, 121, 128, 22, '#ffd890', 0.28); el(g, 121, 128, 0.9, 0.9, '#fff6d8'); }
    else { glow(g, 120, 124, 50, '#6a4ad0', 0.6); g.save(); g.translate(120, 124); g.scale(2.02, 2.02); g.translate(-31, -24); kFace(g); g.restore(); } g.fillStyle = lin(g, 0, 84, 0, 104, ['rgba(6,3,14,.85)', 'rgba(6,3,14,0)']); g.fillRect(88, 84, 66, 20); g.restore();
    [[92, -1], [150, 1]].forEach(function (d) { var x = d[0], s = d[1], w = ajar ? 26 : 17, inn = ajar ? 12 : 0; x -= s * inn * 0.9; pt(P2([x, 90 + (ajar ? 2 : 0), x + s * w, 82 + (ajar ? 4 : 0), x + s * (w + 1), 162 - (ajar ? 6 : 0), x, 154 - (ajar ? 2 : 0)]), KG.door, 3.4, 1.2, 1.2); [[104, 100], [142, 146]].forEach(function (y) { line(g, [x + s * 3, y[0], x + s * (w - 2), y[1]], '#0c0816', 4.4); line(g, [x + s * 3, y[0], x + s * (w - 2), y[1]], KG.old, 3); }); for (var i = 0; i < 4; i++) el(g, x + s * w * 0.6, 112 + i * 7.6, 0.9, 0.9, '#b8a050'); line(g, [x, 91, x, 153], KG.crack, 1.5); line(g, [x, 92, x, 152], '#ffffff', 0.5); if (ajar) { el(g, x + s * 5, 128, 2.6, 3.4); g.strokeStyle = KG.gold; g.lineWidth = 1.2; g.stroke(); } });
  } else {
    pt(function (g) { g.beginPath(); g.moveTo(91, 92); g.quadraticCurveTo(120, 80, 152, 92); g.lineTo(152, 142); g.quadraticCurveTo(140, 158, 124, 160); g.quadraticCurveTo(102, 158, 91, 142); g.closePath(); }, KG.door, 6, 1.6, 1.3);
    [[96, 96, 96, 146], [104, 94, 104, 151], [112, 92, 112, 155], [119, 91, 119, 157], [135, 91, 135, 156], [143, 93, 143, 151]].forEach(function (l) { line(g, l, 'rgba(16,10,30,.45)', 0.7); });      // 널결
    line(g, [127, 86, 127, 158], '#120c20', 6); g.save(); g.globalCompositeOperation = 'lighter'; glow(g, 127, 122, 16, '#9a7cff', 0.9, 46); g.restore(); line(g, [127, 87, 127, 157], KG.crack, 3); line(g, [127, 88, 127, 156], '#ffffff', 1.5);
    [[94, 104, 123, 101], [131, 101, 150, 103], [94, 143, 123, 147], [131, 147, 149, 143]].forEach(function (l) { line(g, l, '#0c0816', 5); line(g, l, KG.old, 3.6); line(g, [l[0], l[1] - 1, l[2], l[3] - 1], '#d8b860', 0.8); }); [[99, 111], [109, 109.6], [99, 135], [109, 136.4], [144, 110], [144, 135], [98, 103.6], [110, 102.4], [137, 101.4], [147, 102.6], [99, 143.8], [111, 145.4], [138, 146], [146, 144]].forEach(function (q, i) { pt(function (g) { g.beginPath(); g.arc(q[0], q[1], i < 6 ? 1.9 : 1.2, 0, PI2); }, i < 6 ? KG.old : '#c8a850', 0.6, 0.4, 0.5); });
    [[98, 114, 123, 120.6, 121, 129.4, 102, 125], [153, 114, 131, 120.6, 133, 129.4, 150, 125]].forEach(function (q) { pt(P2(q), '#0a0614', 0, 0, 0.9); }); g.save(); g.globalCompositeOperation = 'lighter'; glow(g, 112, 123, 17, '#a98cff', 0.8, 10); glow(g, 142, 123, 17, '#a98cff', 0.8, 10); g.restore(); pfill(g, [102.6, 117.8, 121, 122.4, 119.8, 127, 105, 122.8], KG.crackL); pfill(g, [149.6, 117.8, 133, 122.4, 134.2, 127, 147.4, 122.8], KG.crackL);
    [[119.6, 134], [135, 134]].forEach(function (q) { el(g, q[0], q[1] + 3, 3, 3.8); g.strokeStyle = '#0c0816'; g.lineWidth = 2.6; g.stroke(); g.strokeStyle = KG.gold; g.lineWidth = 1.4; g.stroke(); el(g, q[0], q[1] - 0.6, 1.5, 1.5, KG.gold); });
    if (st === 'crack') [[127, 100, 118, 106, 121, 113, 108, 118, 111, 128, 99, 137], [127, 132, 136, 138, 133, 146, 145, 152], [118, 106, 108, 99, 100, 101], [127, 116, 139, 111, 143, 104, 151, 106], [111, 128, 119, 138, 113, 150]].forEach(function (l, i) { line(g, l, '#0c0816', 2.6); g.save(); g.globalCompositeOperation = 'lighter'; line(g, l, 'rgba(255,214,130,.5)', 3.4); g.restore(); line(g, l, i % 2 ? KG.crack : '#ffe2a0', 1.5); line(g, l, '#ffffff', 0.6); });
  }
  // 성문의 기와지붕
  pt(function (g) { g.beginPath(); g.moveTo(58, 58); g.quadraticCurveTo(66, 84, 86, 80); g.quadraticCurveTo(98, 74, 101, 58); g.lineTo(144, 58); g.quadraticCurveTo(148, 74, 160, 80); g.lineTo(168, 72); g.lineTo(170, 80); g.lineTo(179, 70); g.quadraticCurveTo(180, 92, 160, 98); g.quadraticCurveTo(122, 88, 84, 98); g.quadraticCurveTo(56, 92, 58, 58); g.closePath(); }, KG.roof, 6, 1.8, 1.3); [[66, 74], [80, 84], [92, 80], [108, 95], [116, 107], [123, 120], [130, 134], [138, 147], [150, 158], [164, 170]].forEach(function (x, i) { var y0 = i < 3 || i > 7 ? 82 : 60, y1 = i < 3 || i > 7 ? 94 : 89; if (i > 2 && i < 8) { curve(g, [x[0], y0, x[0] + (x[1] - 121) * 0.12, 76, x[1], y1], '#1c1836', 2); curve(g, [x[0] + 1.4, y0, x[0] + 1.4 + (x[1] - 121) * 0.12, 76, x[1] + 1.4, y1], 'rgba(168,160,220,.4)', 0.8); } });
  [[86, 95], [97, 92.4], [109, 90.6], [121, 90], [133, 90.6], [145, 92.4], [157, 95]].forEach(function (q) { pt(function (g) { g.beginPath(); g.arc(q[0], q[1], 3.6, 0, PI2); }, KG.roofL, 1, 0.7, 0.8); el(g, q[0], q[1], 1.5, 1.5); g.strokeStyle = '#2c2850'; g.lineWidth = 0.7; g.stroke(); });
  pt(function (g) { g.beginPath(); g.moveTo(94, 60); g.quadraticCurveTo(92, 48, 100, 44); g.quadraticCurveTo(101, 51, 108, 51); g.lineTo(137, 51); g.quadraticCurveTo(144, 51, 145, 44); g.quadraticCurveTo(153, 48, 151, 60); g.closePath(); }, KG.roofL, 3, 1.2, 1.1); [104, 113, 122, 131, 140].forEach(function (x) { line(g, [x, 53, x, 58.6], 'rgba(28,24,54,.6)', 0.9); });
}
S6.helmetOpen = function (p, L) {
  var g = p.g, r = rnd(66), i, st = L.open ? 'open' : L.empty ? 'empty' : L.crack ? 'crack' : 'closed', K = 4.3, X = -120 * K - 6, Y = 376 - 108 * K, warm = st === 'open' || st === 'empty';
  p.fill(st === 'open' ? [[0, '#0c0820'], [0.2, '#2a1a54'], [0.42, '#6a4a8c'], [0.56, '#4a2f6a'], [1, '#0a0614']] : st === 'empty' ? [[0, '#0a0e28'], [0.22, '#22306a'], [0.42, '#6a78b0'], [0.54, '#8c8cc0'], [0.64, '#3a3a68'], [1, '#0a0a18']] : [[0, '#06040f'], [0.22, '#1a1034'], [0.42, '#3a2468'], [0.56, '#22143c'], [1, '#07040d']]);
  p.soft(function (g) { glow(g, 0, 360, 480, st === 'empty' ? '#b8c8ff' : '#7a5cff', 0.6, 460); for (i = 0; i < 70; i++) { var a = r() * PI2, d = 230 + r() * 240, s = 60 + r() * 110; g.globalAlpha = 0.32; g.drawImage(tint('puff', i % 3, i % 3 ? (warm ? '#1c1440' : '#0c0718') : (st === 'empty' ? '#8c94c8' : '#5a44a0')), Math.cos(a) * d - s, 380 + Math.sin(a) * d * 1.2 - s, s * 2, s * 2); } }, 0.36);
  // 등 뒤의 고리 열. 얼굴이 드러나면 제 빛깔로 켜진다
  for (i = 0; i < 10; i++) { var an = (188 - i * 21.8) / 180 * PI, x = Math.cos(an) * 316, y = 420 - Math.sin(an) * 372; if (i < 9 && i !== 4) { var a2 = (188 - (i + 1) * 21.8) / 180 * PI; line(g, [x, y, Math.cos(a2) * 316, 420 - Math.sin(a2) * 372], '#0a0716', 15); line(g, [x, y, Math.cos(a2) * 316, 420 - Math.sin(a2) * 372], '#4a4560', 7); } }
  for (i = 0; i < 10; i++) { an = (188 - i * 21.8) / 180 * PI; x = Math.cos(an) * 316; y = 420 - Math.sin(an) * 372; if (st === 'open') { p.glow(x, y, 92, RING[i], 0.7); el(g, x, y, 34, 34); g.strokeStyle = '#0a0716'; g.lineWidth = 21; g.stroke(); g.strokeStyle = RING[i]; g.lineWidth = 13; g.stroke(); g.beginPath(); g.arc(x, y, 36, 3.4, 5.1); g.strokeStyle = '#ffffff'; g.lineWidth = 4; g.stroke(); } else ringDead(g, x, y, 34, RING[i]); }
  // 어깨와 깃: 타오르는 그림자
  p.cut(function (g) {
    part(g, function (g) { blob(g, [-420, 1100, -400, 760, -330, 690, -352, 560, -270, 640, -232, 560, -170, 660, 0, 690, 160, 660, 222, 548, 268, 636, 350, 556, 330, 690, 400, 760, 420, 1100]); }, KG.cape, { sd: 26, hl: 5, ln: 5 }); [-1, 1].forEach(function (s) { part(g, function (g) { blob(g, [s * 96, 760, s * 130, 690, s * 230, 676, s * 316, 730, s * 330, 850, s * 210, 880, s * 110, 850]); }, KG.a, { sd: 26, hl: 7, ln: 5 }); curve(g, [s * 112, 846, s * 214, 872, s * 326, 836], '#0c0816', 17); curve(g, [s * 112, 846, s * 214, 872, s * 326, 836], KG.gold, 10); });
    part(g, function (g) { blob(g, [-150, 760, -90, 700, 0, 690, 90, 700, 150, 760, 170, 1100, -170, 1100]); }, KG.a, { sd: 24, hl: 6, ln: 5 }); part(g, function (g) { blob(g, [-78, 580, 66, 580, 84, 690, 60, 738, -10, 752, -76, 738, -98, 690]); }, '#1c1630', { sd: 14, hl: 0, ln: 5 }); part(g, function (g) { blob(g, [-150, 742, -104, 690, -40, 722, 0, 730, 40, 722, 104, 690, 150, 742, 90, 790, 0, 806, -90, 790]); }, '#2a2244', { sd: 12, hl: 4, ln: 5 }); [[-96, 716, -120, 770, -78, 800, -120, 850, -84, 910], [104, 730, 76, 780, 104, 830, 70, 900]].forEach(function (l) { line(g, l, KG.crack, 9); line(g, l, '#ffffff', 3.6); });
    [[-206, 700, -262, 566, -150, 672], [-140, 676, -156, 548, -86, 668]].forEach(function (q) { part(g, P2(q), '#6a5aa8', { sd: 8, hl: 4, ln: 4 }); });
  }, { box: [-440, 520, 880, 600], rim: [[0, 6, st === 'empty' ? '#ffe2b8' : '#a48cff', 0.8]], lit: function (g) { g.fillStyle = lin(g, 0, 660, 0, 1000, ['rgba(10,6,20,0)', 'rgba(10,6,20,.9)']); g.fillRect(-440, 660, 880, 460); } });
  if (st === 'open') { p.glow(0, 850, 120, '#ffc94a', 0.8); el(g, 0, 850, 40, 40, '#0c0816'); el(g, 0, 850, 31, 31, '#ffca4a'); el(g, -4, 854, 17, 17, '#fff7d6'); [-15, 15].forEach(function (x) { line(g, [x, 816, x, 884], KG.old, 7); }); }
  p.glow(0, 380, 330, st === 'empty' ? '#ffe6c0' : '#8a6cff', 0.5);
  p.cut(function (g) { g.save(); g.translate(X, Y); g.scale(K, K); kHead(g, st); g.restore(); }, { box: [-340, 70, 640, 640], rim: [[0, 5, st === 'empty' ? '#ffeacc' : '#cbb8ff', 0.75], [5, 1, st === 'open' ? '#ffc8e0' : '#8f7dff', 0.5]] });
  if (st === 'closed' || st === 'crack') { var vx = X + 127 * K; p.glow(vx, 440, 90, '#b9a4ff', 0.75, 260); g.save(); g.globalCompositeOperation = 'lighter'; for (i = 0; i < 12; i++) { var an2 = -PI / 2 + (r() - 0.5) * 2.6 + (i % 2 ? PI : 0), l = 240 + r() * 320, w = 0.02 + r() * 0.03; g.beginPath(); g.moveTo(vx, 440); g.lineTo(vx + Math.cos(an2 - w) * l, 440 + Math.sin(an2 - w) * l); g.lineTo(vx + Math.cos(an2 + w) * l, 440 + Math.sin(an2 + w) * l); g.closePath(); g.fillStyle = rad(g, vx, 440, l, ['rgba(220,206,255,.3)', 'rgba(180,150,255,.06)', 'rgba(180,150,255,0)']); g.fill(); } g.restore(); }
  p.soft(function (g) { for (i = 0; i < 40; i++) { var s = 50 + r() * 90, sd = i % 2 ? 1 : -1; g.globalAlpha = 0.42; g.drawImage(tint('puff', i % 3, i % 4 ? '#0c0718' : '#3a2a6c'), sd * (230 + r() * 200) - s, 560 + r() * 330 - s, s * 2, s * 2); } }, 0.36);
  g.fillStyle = lin(g, 0, 820, 0, 1020, ['rgba(7,4,14,0)', 'rgba(7,4,14,.95)']); g.fillRect(p.x0, 820, p.W, p.y1 - 820); p.end(0.65, '#04020a');
  if (st === 'empty') p.live('s6-tw0', -200, 260, 400, 300, function (g) { spark(g, X + 121 * K, Y + 128 * K, 40, '#fff2cc', 0.9); }); else p.live('s6-breath', -300, 160, 620, 560, function (g) { if (st === 'open') { glow(g, X + 123.6 * K, Y + 128 * K, 70, '#a98cff', 0.7); } else { glow(g, X + 127 * K, 440, 100, '#b9a4ff', 0.7, 250); [112, 142].forEach(function (x) { glow(g, X + x * K, Y + 123 * K, 90, '#c8b4ff', 0.8, 50); }); } }, '', 0.4);
  p.mist(640, 220, st === 'empty' ? '#c8c8f0' : '#5a44a0', 0.36, 36);
};

// ═════════ 14. pushingHand — 떨어지면서 밀어 올린 손 ═════════
//   층: child 어린 윤슬 (2 · 10 · 28화) · 없으면 어른 윤슬 (20화). 같은 구도다
function bigHand(g, dusk) {      // 활짝 편 손바닥. 손목이 (0,0), 손끝은 위로 약 -250
  var S = '#eebd94', o = { sd: 11, hl: 4, ln: 4, lx: 0.2, ly: -1 };
  part(g, function (g) { g.beginPath(); g.moveTo(-44, 176); g.quadraticCurveTo(-58, 60, -47, 0); g.lineTo(47, 0); g.quadraticCurveTo(58, 60, 44, 176); g.closePath(); }, '#33406c', { sd: 16, hl: 4, ln: 4 }); [[-50, 44, 52, 30], [-51, 74, 53, 60]].forEach(function (q) { line(g, q, '#d8b450', 8); });
  [[-46, -108, -84, -196, -92, -232, 23], [-17, -124, -28, -232, -30, -276, 25], [17, -124, 24, -236, 26, -284, 25], [47, -110, 72, -206, 80, -246, 22]].forEach(function (f) { [[f[6] * 2 + 7, '#160e1c'], [f[6] * 2, S]].forEach(function (q) { curve(g, f.slice(0, 6), q[1], q[0]); }); curve(g, [f[0] + 7, f[1], f[2] + 8, f[3], f[4] + 7, f[5]], 'rgba(170,86,84,.35)', f[6] * 0.7); curve(g, [f[0] - f[6] * 0.55, f[1], f[2] - f[6] * 0.55, f[3], f[4] - f[6] * 0.5, f[5]], 'rgba(255,240,214,.6)', 5); [[0.42], [0.76]].forEach(function (t) { var x = lerp(f[0], f[4], t[0]) - (t[0] < 0.6 ? (f[4] - f[0]) * 0.02 : 0), y = lerp(f[1], f[5], t[0]); line(g, [x - f[6] * 0.55, y + 2, x + f[6] * 0.55, y - 1], 'rgba(140,66,66,.6)', 3); }); });
  [[61, '#160e1c'], [53, S]].forEach(function (q) { curve(g, [48, -30, 96, -70, 124, -126], q[1], q[0]); }); curve(g, [54, -22, 104, -62, 130, -118], 'rgba(170,86,84,.35)', 15); curve(g, [40, -44, 84, -80, 108, -130], 'rgba(255,240,214,.6)', 5); line(g, [90, -84, 112, -66], 'rgba(140,66,66,.6)', 3);
  part(g, function (g) { blob(g, [-46, 10, -62, -50, -68, -108, -38, -140, 0, -146, 38, -140, 66, -106, 72, -48, 48, 10, 0, 18]); }, S, o); el(g, 40, -52, 24, 36, 'rgba(226,130,110,.3)', 0.5); el(g, -40, -58, 15, 30, 'rgba(226,130,110,.24)');
  curve(g, [58, -104, 20, -92, -8, -62, -14, -8], 'rgba(140,66,66,.75)', 4); curve(g, [-60, -96, -20, -106, 26, -124], 'rgba(140,66,66,.7)', 3.6); curve(g, [-60, -72, -20, -78, 26, -56], 'rgba(140,66,66,.6)', 3.4);
  [[-52, 14, 50, -2], [-54, 30, 52, 12]].forEach(function (q) { line(g, q, '#160e1c', 19); line(g, q, '#f2ead8', 13); }); curve(g, [-50, 22, -96, 40, -126, 26, -160, 52], '#160e1c', 13); curve(g, [-50, 22, -96, 40, -126, 26, -160, 52], '#f2ead8', 8);      // 손목에 감은 천
}
function yunseul(g, kid) {      // 떠오르며 손을 뻗은 윤슬. 가슴 가운데가 (0,0). 아래를 본다
  var o = { sd: 6, hl: 2.4, ln: 3 }, H = '#4a2f38', C = kid ? '#f2b84c' : '#e8ecf4', B = kid ? '#4f86c8' : '#3a4a7c';
  // 위로 흩날리는 머리와 다리(위로 떨어진다)
  [[-1, 0.1], [1, -0.12]].forEach(function (q) { var s = q[0]; curve(g, [s * 14, -40, s * (30 + q[1] * 40), -78, s * 24, -122], '#160e1c', 25); curve(g, [s * 14, -40, s * (30 + q[1] * 40), -78, s * 24, -122], kid ? '#f0c8a0' : B, 18); part(g, function (g) { g.beginPath(); g.ellipse(s * 25, -134, 14, 19, s * 0.2, 0, PI2); }, kid ? '#e8584c' : '#f4f0e8', { sd: 5, hl: 2, ln: 3 }); });
  part(g, function (g) { g.beginPath(); g.moveTo(-34, 0); g.quadraticCurveTo(-64, -40, -56, -70); g.quadraticCurveTo(-30, -54, 0, -72); g.quadraticCurveTo(30, -54, 58, -68); g.quadraticCurveTo(62, -36, 34, 0); g.closePath(); }, B, o);
  part(g, function (g) { blob(g, [-36, 22, -40, -10, -26, -26, 26, -26, 40, -10, 36, 22, 0, 34]); }, C, o); if (!kid) { part(g, function (g) { rr(g, 12, -20, 34, 26, 5); }, '#33333f', { sd: 4, hl: 2, ln: 2.6 }); el(g, 22, -8, 6, 6, '#e8c060'); el(g, 37, -8, 6, 6, '#e8c060'); line(g, [-30, -22, 14, -14], '#7a4a34', 5); } else pfill(g, [-10, 24, 10, 24, 0, 36], '#e8584c');
  // 두 팔: 아래의 손을 향해
  [-1, 1].forEach(function (s) { curve(g, [s * 34, 6, s * 62, 44, s * 48, 96], '#160e1c', 27); curve(g, [s * 34, 6, s * 62, 44, s * 48, 96], C, 20); part(g, function (g) { blob(g, [s * 34, 92, s * 48, 86, s * 62, 94, s * 62, 114, s * 50, 124, s * 36, 114]); }, '#f0c8a0', { sd: 4, hl: 2, ln: 3 }); [0, 1, 2, 3].forEach(function (j) { line(g, [s * (39 + j * 7), 116, s * (36 + j * 9), 134 - Math.abs(j - 1.5) * 3], '#160e1c', 9); line(g, [s * (39 + j * 7), 116, s * (36 + j * 9), 134 - Math.abs(j - 1.5) * 3], '#f0c8a0', 5); }); });
  // 머리
  part(g, function (g) { blob(g, [-48, 52, -60, 20, -92, -26, -56, -12, -50, -44, -26, -14, -4, -50, 14, -14, 44, -46, 44, -8, 84, -28, 58, 22, 48, 54, 26, 82, -26, 82]); }, H, { sd: 9, hl: 3, ln: 3.2 });
  part(g, function (g) { blob(g, [-38, 50, -38, 26, -18, 14, 18, 14, 38, 26, 38, 50, 22, 76, 0, 82, -22, 76]); }, '#f6d2ac', { sd: 5, hl: 2, ln: 2.8 }); [-1, 1].forEach(function (s) { el(g, s * 17, 50, 7, 9.4, '#2a1820'); el(g, s * 17 - 2, 46.6, 2.8, 3.4, '#ffffff'); el(g, s * 17 + 2, 54, 1.5, 1.8, '#ffffff'); el(g, s * 27, 62, 6, 3.6, 'rgba(240,110,96,.45)'); line(g, [s * 11, 35, s * 24, 37], H, 3); }); el(g, 0, 68, 5.4, 6.4, '#8a3440');
  part(g, function (g) { g.beginPath(); g.moveTo(-42, 46); g.quadraticCurveTo(-40, 8, 0, 6); g.quadraticCurveTo(40, 8, 42, 46); g.lineTo(32, 28); g.lineTo(20, 36); g.lineTo(8, 24); g.lineTo(-6, 36); g.lineTo(-18, 25); g.lineTo(-30, 38); g.closePath(); }, H, { sd: 5, hl: 2, ln: 2.6 }); if (kid) [-1, 1].forEach(function (s) { part(g, function (g) { blob(g, [s * 44, 16, s * 60, -8, s * 74, -34, s * 80, -4, s * 62, 22]); }, H, { sd: 4, ln: 2.8 }); el(g, s * 46, 14, 7, 7, '#e8584c'); }); [[-50, 74, 5], [56, 66, 4]].forEach(function (q) { el(g, q[0], q[1] - 40, q[2], q[2] * 1.5, 'rgba(210,244,255,.95)'); });
}
S6.pushingHand = function (p, L) {
  var g = p.g, r = rnd(71), i, a, d, kid = !!L.child, CX = 0, CY = 720;
  p.fill(kid ? [[0, '#fff2c8'], [0.12, '#ffcf8c'], [0.26, '#e88a78'], [0.42, '#8a4a8c'], [0.6, '#33266a'], [1, '#080616']] : [[0, '#e8d8ff'], [0.12, '#a88ce0'], [0.28, '#5a44a0'], [0.45, '#2c2060'], [0.62, '#160f38'], [1, '#05040f']]);
  // 깊은 틈: 깨진 하늘 조각이 아래로 빨려 든다
  p.soft(function (g) { glow(g, 0, p.y0 + 30, 560, '#ffffff', 0.85, 330); glow(g, CX, CY, 330, kid ? '#ff8a6a' : '#8f6dff', 0.5); for (i = 0; i < 70; i++) { var a = r() * PI2, d = 220 + r() * 420, s = 70 + r() * 110; g.globalAlpha = 0.3; g.drawImage(tint('puff', i % 3, kid ? ['#5a2f6c', '#c8687c', '#ffc890'][i % 3] : ['#1c1440', '#5a4498', '#b8a0ea'][i % 3]), CX + Math.cos(a) * d - s, 480 + Math.sin(a) * d - s, s * 2, s * 2); } }, 0.36);
  g.save(); g.globalCompositeOperation = 'lighter'; for (i = 0; i < 90; i++) { a = r() * PI2; var d0 = 130 + r() * 240, l = 90 + r() * 300, w = 0.003 + r() * 0.007; g.beginPath(); g.moveTo(CX + Math.cos(a) * d0, CY + Math.sin(a) * d0); g.lineTo(CX + Math.cos(a - w) * (d0 + l), CY + Math.sin(a - w) * (d0 + l)); g.lineTo(CX + Math.cos(a + w) * (d0 + l), CY + Math.sin(a + w) * (d0 + l)); g.closePath(); g.fillStyle = A(kid ? '#ffe8c0' : '#dccfff', 0.1 + r() * 0.3); g.fill(); } g.restore();
  p.cut(function (g) { for (i = 0; i < 64; i++) { var a = r() * PI2, d = 250 + Math.pow(r(), 0.7) * 420, s = 8 + r() * 0.09 * d; g.save(); g.translate(CX + Math.cos(a) * d, CY - 160 + Math.sin(a) * d * 1.15); g.rotate(a + r()); pfill(g, [-s, -s * 0.36, s * 0.4, -s * 0.6, s, s * 0.2, -s * 0.3, s * 0.5], (kid ? ['#8a4a80', '#c8788c', '#4a2f70'] : ['#4a3a8c', '#7a64c0', '#2a205c'])[i % 3]); g.restore(); } }, { rim: [[0, 2.4, kid ? '#fff0cc' : '#ece2ff', 1]] });
  // 떨어지는 사람: 멀어진다. 팔 하나만 이쪽으로 뻗었다
  p.glow(CX, CY - 60, 250, kid ? '#ffd09a' : '#a98cff', 0.6);
  p.cut(function (g) { g.save(); g.translate(74, 716); g.rotate(-0.1);
    line(g, [92, 40, 128, -190], '#2a2030', 9); line(g, [92, 40, 128, -190], '#8a6a50', 5); g.beginPath(); g.moveTo(126, -186); g.bezierCurveTo(150, -236, 206, -206, 250, -262); g.bezierCurveTo(246, -212, 268, -186, 262, -150); g.bezierCurveTo(214, -150, 176, -96, 116, -122); g.closePath(); g.fillStyle = lin(g, 120, 0, 260, 0, ['#c8c0d8', '#ffffff', '#d8d0e4', '#ffffff']); g.fill(); g.strokeStyle = '#1a1226'; g.lineWidth = 3; g.stroke();      // 무늬 없는 깃발
    part(g, function (g) { blob(g, [-70, -20, -128, -96, -110, -150, -64, -112, -40, -168, -8, -108, 36, -160, 50, -98, 106, -128, 84, -40, 60, 30, -40, 40]); }, '#4a2c4c', { sd: 14, hl: 4, ln: 3.4 });      // 위로 펄럭이는 망토
    [[-26, 60, -60, 104, -52, 156], [22, 62, 54, 100, 40, 150]].forEach(function (q) { curve(g, q, '#160e1c', 35); curve(g, q, '#2c3560', 27); el(g, q[4], q[5] + 6, 19, 14, '#160e1c'); el(g, q[4], q[5] + 5, 16, 11, '#5a4034'); });
    curve(g, [38, -16, 84, 10, 96, 40], '#160e1c', 30); curve(g, [38, -16, 84, 10, 96, 40], '#33406c', 22); el(g, 96, 42, 13, 13, '#eebd94');
    part(g, function (g) { blob(g, [-50, -30, 0, -44, 50, -30, 46, 40, 32, 70, -32, 70, -46, 40]); }, '#33406c', { sd: 11, hl: 4, ln: 3.4 }); part(g, function (g) { rr(g, -46, 34, 92, 15, 5); }, '#6a4634', { sd: 4, ln: 3 }); el(g, 0, 41, 9, 9, '#d8b450');
    part(g, function (g) { g.beginPath(); g.ellipse(8, -72, 41, 41, 0, 0, PI2); }, '#2a1c28', { sd: 10, hl: 3, ln: 3.2 }); part(g, function (g) { blob(g, [-20, -66, -14, -90, 10, -98, 36, -88, 40, -64, 26, -44, 8, -38, -10, -46]); }, '#d8a684', { sd: 6, hl: 2, ln: 2.6 }); g.fillStyle = 'rgba(30,14,40,.72)'; blob(g, [-20, -70, -14, -92, 10, -100, 36, -90, 41, -64, 26, -58, -8, -58], 'rgba(30,14,40,.72)'); pfill(g, [-34, -76, -44, -132, -16, -108, 2, -142, 20, -110, 46, -130, 44, -78, 30, -92, 14, -80, -2, -94, -16, -78], '#2a1c28'); g.restore(); }, { box: [-150, 440, 520, 480], rim: [[0, 4, kid ? '#ffe2b0' : '#e2d4ff', 0.95]], lit: function (g) { g.fillStyle = lin(g, 0, 480, 0, 910, [A(kid ? '#6a3a74' : '#3a2c78', 0.1), A(kid ? '#33266a' : '#160f38', 0.85)]); g.fillRect(-200, 440, 620, 480); } });
  // 뻗은 팔과 손: 이쪽으로 올수록 크다
  p.glow(-34, 330, 260, '#fff6dc', 0.85);
  p.cut(function (g) { part(g, function (g) { g.beginPath(); g.moveTo(16, 716); g.quadraticCurveTo(-84, 610, -88, 486); g.lineTo(4, 480); g.quadraticCurveTo(26, 580, 56, 684); g.closePath(); }, '#33406c', { sd: 18, hl: 5, ln: 4 }); g.save(); g.translate(-40, 470); g.rotate(-0.06); bigHand(g); g.restore(); }, { box: [-260, 150, 480, 570], rim: [[0, 6, '#fff8e4', 1], [4, 2, kid ? '#ffcf90' : '#cbb8ff', 0.7]], lit: function (g) { g.fillStyle = lin(g, 0, 470, 0, 710, ['rgba(40,24,80,0)', A(kid ? '#4a2c68' : '#221850', 0.85)]); g.fillRect(-260, 470, 480, 250); } });
  // 떠오르는 윤슬
  function up(g0) { var o = p.g; p.g = g0; p.cut(function (g) { g.save(); g.translate(kid ? 150 : 164, kid ? 84 : 92); g.rotate(0.2); g.scale(kid ? 0.86 : 1.04, kid ? 0.86 : 1.04); yunseul(g, kid); g.restore(); }, { box: [-30, -130, 400, 360], rim: [[0, 4, '#ffffff', 0.9]] }); p.g = o; }
  for (i = 0; i < 90; i++) { a = r() * PI2; d = 60 + r() * 400; g.globalAlpha = 0.4 + r() * 0.6; el(g, Math.cos(a) * d, 330 + Math.sin(a) * d, 1 + r() * 2.4, 1 + r() * 2.4, '#ffffff'); } g.globalAlpha = 1;
  g.fillStyle = lin(g, 0, 800, 0, 1060, ['rgba(6,4,16,0)', 'rgba(6,4,16,.92)']); g.fillRect(p.x0, 800, p.W, p.y1 - 800); p.end(0.45, '#0a0620');
  p.live('s6-bob', -30, -130, 400, 360, up); p.live('s6-rise', -360, 100, 720, 700, function (g) { for (i = 0; i < 60; i++) { var x = -350 + r() * 700, y = 120 + r() * 650, l = 10 + r() * 40; line(g, [x, y, x, y + l], A('#ffffff', 0.25 + r() * 0.4), 1 + r() * 1.4); } }, '', 0.6);
};

// ═════════ 16. stairTwelve — 돌계단에 앉은 열두 사람의 등 ═════════
//   층: sun 해가 다 떴다 · eleven 맨 끝자리가 비었다. 따뜻하다
function sitter(g, x, y, k, o) {      // 앉은 사람의 뒷모습. (x, y) 는 앉은 자리 가운데
  g.save(); g.translate(x, y); g.scale(k, k); var W = { sd: 6, hl: 2.4, ln: 2.6, lx: 0, ly: -1 };
  if (o.gear) o.gear(g, 0); if (o.wing) [-1, 1].forEach(function (s) { part(g, function (g) { g.beginPath(); g.moveTo(s * 8, -52); g.quadraticCurveTo(s * 40, -96, s * 60, -80); g.quadraticCurveTo(s * 62, -58, s * 54, -46); g.quadraticCurveTo(s * 50, -30, s * 38, -26); g.quadraticCurveTo(s * 20, -20, s * 8, -26); g.closePath(); }, o.wing, { sd: 6, hl: 2, ln: 2.4 }); [[56, -62], [50, -44]].forEach(function (q) { curve(g, [s * 12, -42, s * 34, -56 + (q[1] + 62) * 0.7, s * q[0], q[1]], 'rgba(60,60,110,.4)', 2); }); });
  part(g, function (g) { g.beginPath(); g.moveTo(-26, -60); g.quadraticCurveTo(-40, -30, -42, 2); g.quadraticCurveTo(0, 12, 42, 2); g.quadraticCurveTo(40, -30, 26, -60); g.quadraticCurveTo(0, -70, -26, -60); g.closePath(); }, o.cape || o.coat, W); if (o.cape) [[-10, -14], [10, 14]].forEach(function (q) { curve(g, [q[0], -56, q[0] * 1.2, -26, q[1] * 1.6, 0], 'rgba(20,12,40,.3)', 2.4); });
  [-1, 1].forEach(function (s) { part(g, function (g) { blob(g, [s * 16, -62, s * 30, -64, s * 38, -52, s * 34, -40, s * 18, -44]); }, o.coat, { sd: 4, hl: 2, ln: 2.4 }); }); if (o.patch) { part(g, P2([10, -30, 26, -28, 23, -12, 8, -14]), '#8a5f34', { sd: 2, ln: 1.8 }); }
  part(g, function (g) { g.beginPath(); g.moveTo(-31, -78); g.bezierCurveTo(-40, -124, -18, -132, 0, -132); g.bezierCurveTo(18, -132, 40, -124, 31, -78); g.quadraticCurveTo(0, -62, -31, -78); g.closePath(); }, o.hair, { sd: 8, hl: 3.4, ln: 2.8, lx: 0, ly: -1 }); if (!o.helm) [-18, -6, 6, 18].forEach(function (u) { curve(g, [u * 0.6, -128, u * 1.1, -98, u * 1.15, -72], 'rgba(40,20,40,.28)', 2.4); });
  if (o.streak) [[-22, -112, -26, -92, -22, -76], [8, -126, 13, -98, 11, -74]].forEach(function (q) { curve(g, q, '#d9d4cc', 5); });
  if (o.band) { part(g, function (g) { g.beginPath(); g.moveTo(-35, -104); g.quadraticCurveTo(0, -90, 35, -104); g.lineTo(35, -94); g.quadraticCurveTo(0, -80, -35, -94); g.closePath(); }, o.band, { sd: 2, hl: 1.4, ln: 2.2 }); part(g, P2([-4, -90, -20, -72, -8, -64, 2, -84]), o.band, { sd: 2, ln: 2 }); part(g, P2([2, -90, 14, -68, 24, -76, 8, -92]), o.band, { sd: 2, ln: 2 }); }
  if (o.crown) part(g, P2([-24, -118, -28, -144, -14, -132, 0, -150, 14, -132, 28, -144, 24, -118, 0, -110]), o.crown, { sd: 4, hl: 2, ln: 2.4, lx: 0, ly: -1 });
  if (o.gear) o.gear(g, 1); g.restore();
}
S6.stairTwelve = function (p, L) {
  var g = p.g, r = rnd(81), i, sun = !!L.sun, SY = sun ? 330 : 478;
  p.fill(sun ? [[0, '#4a90d8'], [0.16, '#8cc4ec'], [0.3, '#ffe4b4'], [0.4, '#fff6d0'], [0.47, '#ffd890'], [0.55, '#c89a88'], [1, '#4a3a50']] : [[0, '#1c2460'], [0.14, '#4a4a94'], [0.27, '#b0709c'], [0.37, '#ff9c7c'], [0.44, '#ffdc9c'], [0.5, '#8a6a88'], [1, '#1c162c']]);
  if (!sun) p.stars(90, 4, 200, 1.8);
  p.soft(function (g) { glow(g, 0, SY, 620, sun ? '#fffbe0' : '#ffd890', 0.95, sun ? 520 : 330); [[p.x0 - 40, -90, 190], [110, p.x1 + 40, 130], [-60, 330, 300], [p.x0 - 40, -170, 350]].forEach(function (q, n) { bank(g, n + 4, q[0], q[1], q[2], 74 - n * 6, 18, sun ? ['#c8c0d8', '#ffe8cc', '#ffffff'] : ['#5a4488', '#e07c8c', '#ffe0a8'], [q[0] < -100 ? 0.3 : -0.3, 0.55], 0.45); }); }, 0.42);
  p.glow(0, SY, 240, '#ffffff', 0.8); el(g, 0, SY, 74, 74, '#fffdf0'); g.save(); g.globalCompositeOperation = 'lighter'; for (i = 0; i < 22; i++) { var an = i / 22 * PI2 + 0.07, l = (sun ? 520 : 340) * (0.6 + r() * 0.5), w = 0.02 + r() * 0.03; g.beginPath(); g.moveTo(0, SY); g.lineTo(Math.cos(an - w) * l, SY + Math.sin(an - w) * l); g.lineTo(Math.cos(an + w) * l, SY + Math.sin(an + w) * l); g.closePath(); g.fillStyle = rad(g, 0, SY, l, ['rgba(255,244,204,.36)', 'rgba(255,234,180,.1)', 'rgba(255,234,180,0)']); g.fill(); } g.restore();
  // 깨어나는 대전: 식장산 · 도시 · 한빛탑 · 갑천
  ridge(g, p, 6, 508, 60, 0.0055, sun ? '#a8a4c0' : '#a86c94', sun ? '#ffe8c4' : '#ffc094', { fog: 560, rim: 'rgba(255,252,224,.8)' }); ridge(g, p, 15, 540, 44, 0.008, sun ? '#8a8cb0' : '#7a4f88', sun ? '#f0d0b0' : '#e8948c', { fog: 590 });
  city(g, 47, p.x0, p.x1, 574, 8, 56, sun ? '#7a7ca4' : '#4c3a70', sun ? '#fff2cc' : '#ffe09c', { den: 0.26, env: function (u) { return Math.abs(u - 0.5) < 0.07 ? 0.3 : 0.6 + 0.7 * f1(u * 9, 2); } }); hanbit(g, -212, 580, 220, { c: sun ? ['#6a6c98', '#d8d4dc', '#ffffff'] : ['#3a2c60', '#b8808c', '#fff0c0'], win: '#ffe6a0' }); expo(g, 206, 578, 290, { dark: sun ? '#6a6c98' : '#3f3064', leg: 10 });
  g.fillStyle = lin(g, 0, 586, 0, 680, sun ? ['#fff4d0', '#a8c8dc', '#6a90b4'] : ['#ffd49c', '#c87a8c', '#4a3a70']); g.fillRect(p.x0, 586, p.W, 110); for (i = 0; i < 120; i++) { var y = 589 + r() * 80, wd = 16 + (y - 586) * 1.3; g.globalAlpha = 0.5 + r() * 0.5; el(g, (r() - 0.5) * wd * (i % 3 ? 1.6 : 9), y, 5 + r() * 16, 1.1, i % 3 ? '#fffbe4' : sun ? '#ffffff' : '#ffc89c'); } g.globalAlpha = 1;
  // 돌계단
  var SC = sun ? ['#f0dcc0', '#b89c94', '#8a7284'] : ['#d89c8c', '#7a5674', '#4c3858'];
  [[664, 560], [738, 640], [822, 740], [918, 860], [1030, 1000], [1146, 1200], [1264, 1400]].forEach(function (q, n) { var w = Math.max(q[1], p.W * 0.5 + 20), h = 34 + n * 5; g.fillStyle = lin(g, 0, q[0], 0, q[0] + h, [SC[0], mix(SC[0], SC[1], 0.6)]); g.fillRect(-w, q[0], w * 2, h); g.fillStyle = lin(g, 0, q[0] + h, 0, q[0] + 100, [SC[1], SC[2]]); g.fillRect(-w, q[0] + h, w * 2, 130); line(g, [-w, q[0] + h, w, q[0] + h], 'rgba(255,240,214,.55)', 2); for (i = 0; i < 9; i++) { var x = -w + (i + (n % 2) * 0.5) * w * 0.24; line(g, [x, q[0] + h + 3, x + 2, q[0] + 96], 'rgba(40,20,50,.28)', 2.6); } for (i = 0; i < 14; i++) { x = (r() - 0.5) * 2 * w; line(g, [x, q[0] + 6 + r() * 20, x + 14 + r() * 26, q[0] + 8 + r() * 20], 'rgba(60,34,60,.22)', 2); } });
  // 열두 사람. 아래 단 여섯, 위 단 여섯
  var Y = '#e8c060', wh = '#eef2fa', sp = function (len, tip) { return function (g, f) { if (f) return; line(g, [36, 6, 46, -len], '#1a1020', 7); line(g, [36, 6, 46, -len], '#8a5f40', 4); part(g, P2([39, -len, 47, -len - 26, 54, -len + 1]), tip || '#dfe6f0', { sd: 2, ln: 2.2 }); }; }, st = function (c) { return function (g, f) { if (f) return; line(g, [-38, 6, -44, -122], '#1a1020', 7); line(g, [-38, 6, -44, -122], '#a87c48', 4); glow(g, -44, -132, 28, c, 0.8); el(g, -44, -132, 10, 10, '#1a1020'); el(g, -44, -132, 8, 8, c); }; };
  var T = [
    { coat: '#c8ccd8', cape: '#5a7ab8', hair: '#e8c26c', crown: '#eef0f6', wing: wh, gear: function (g, f) { if (f) return; part(g, function (g) { g.beginPath(); g.moveTo(34, -34); g.lineTo(66, -38); g.quadraticCurveTo(70, -8, 52, 6); g.quadraticCurveTo(34, -6, 34, -34); }, '#4f78c0', { sd: 4, hl: 2, ln: 2.6 }); line(g, [50, -30, 51, -4], '#ffe08a', 3); } },      // 킹기태
    { coat: '#b86a4a', cape: '#8c3a34', hair: '#dcb25c', crown: Y, band: '#d8c49c', gear: sp(150) },      // 썽기원
    { coat: '#d8c8a8', cape: '#e8dcc0', hair: '#f0f0f4', crown: '#e8e8f0', band: '#d8443c', wing: '#f4dca0' },      // 김썬규
    { coat: '#4a9cb8', cape: '#2f6f94', hair: '#e8c878', crown: '#f0f4fa', wing: wh, gear: function (g, f) { if (f) return; line(g, [36, 6, 44, -134], '#1a1020', 7); line(g, [36, 6, 44, -134], '#d8e6ee', 4); line(g, [32, -132, 34, -154], '#d8e6ee', 4); line(g, [56, -136, 56, -156], '#d8e6ee', 4); line(g, [32, -132, 56, -136], '#d8e6ee', 4); line(g, [44, -134, 45, -162], '#d8e6ee', 4); } },      // 쥬신형
    { coat: '#6a9464', cape: '#48704c', hair: '#e8c26c', crown: Y, gear: sp(168, '#f0a08c') },      // 앗민
    { coat: '#8a6a48', cape: '#5a7a48', hair: '#e8be64', crown: Y, band: '#3a2a30', gear: function (g, f) { if (f) return; g.beginPath(); g.arc(24, -60, 62, -0.95, 0.95); g.strokeStyle = '#1a1020'; g.lineWidth = 9; g.stroke(); g.strokeStyle = '#a8703c'; g.lineWidth = 5; g.stroke(); line(g, [60, -110, 60, -10], '#f0e8d8', 1.8); } },      // 이앙기
    { coat: '#c89a58', cape: '#f0e8d8', hair: '#2c2430', band: '#f0f0f4' },      // 황대웅
    { coat: '#e8e0cc', cape: '#d8b868', hair: '#e8c26c', crown: Y, gear: st('#fff0b0') },      // 정규창
    { coat: '#9c86c8', cape: '#7458a8', hair: '#e8c470', crown: Y, band: '#f0e8e0', gear: st('#d8b8ff') },      // 이밍규
    { coat: '#33303c', cape: '#28402f', hair: '#e8ecee', crown: '#a8e070', wing: '#2c4a34' },      // 킹태곤
    { coat: '#5d6b50', cape: '#d0a040', hair: '#4a372c', band: '#e0b648', helm: 1, patch: 1 },      // 탑 속에 섰던 이
    { coat: '#7a8070', hair: '#5a4a40', band: '#b89a50', helm: 1, streak: 1 }      // 같은 얼굴 또 하나. 갑옷은 선 채로 두고 왔다. 맨 끝자리
  ];
  function row(ids, y, k, dx, w, off) { p.cut(function (g) { ids.forEach(function (n, j) { if (L.eleven && n === 11) return; sitter(g, (j - (ids.length - 1) / 2) * dx + off, y + (h1(n * 3) - 0.5) * 3, k, T[n]); }); }, { box: [-w, y - 260 * k, w * 2, 270 * k], rim: [[0, 4 * k, '#fff6d4', 1], [3 * k, 1, '#ffd898', 0.6]], lit: function (g) { g.fillStyle = A(sun ? '#ffe8c8' : '#4a2c60', sun ? 0.07 : 0.26); g.fillRect(-w, y - 270 * k, w * 2, 290 * k); } }); ids.forEach(function (n, j) { if (L.eleven && n === 11) return; g.fillStyle = lin(g, 0, y, 0, y + 80, ['rgba(50,24,60,.5)', 'rgba(50,24,60,0)']); var x = (j - (ids.length - 1) / 2) * dx + off; pfill(g, [x - 38 * k, y + 2, x + 38 * k, y + 2, x + (x * 0.1) + 44 * k, y + 74, x + (x * 0.1) - 44 * k, y + 74], g.fillStyle); }); }
  row([1, 5, 8, 7, 3, 9], 676, 0.86, 106, 370, -14); row([4, 2, 6, 0, 10, 11], 806, 1.05, 109, 400, -34);
  // 계단 끝에 꽂아 둔 무늬 없는 깃발
  p.cut(function (g) { line(g, [318, 812, 332, 484], '#1a1020', 8); line(g, [318, 812, 332, 484], '#9a7450', 4.6); g.beginPath(); g.moveTo(332, 490); g.bezierCurveTo(302, 476, 288, 506, 248, 490); g.bezierCurveTo(254, 512, 248, 526, 244, 542); g.bezierCurveTo(280, 556, 298, 522, 330, 544); g.closePath(); g.fillStyle = lin(g, 242, 0, 330, 0, ['#ffffff', '#dcd4e4', '#ffffff', '#e0d8e8']); g.fill(); g.strokeStyle = '#1a1020'; g.lineWidth = 2.6; g.stroke(); }, { box: [230, 470, 130, 350], rim: [[0, 3, '#fff6d4', 0.9]] });
  if (L.eleven) { p.glow(238, 800, 96, '#ffe2a0', 0.95, 40); p.glow(238, 760, 70, '#fff0c8', 0.45, 80); for (i = 0; i < 26; i++) { g.globalAlpha = 0.4 + r() * 0.6; el(g, 238 + (r() - 0.5) * 80, 800 - r() * 150, 1 + r() * 2, 1 + r() * 2, '#fff2c0'); } g.globalAlpha = 1; p.live('s6-rise', 180, 640, 120, 180, function (g) { for (i = 0; i < 16; i++) el(g, 238 + (r() - 0.5) * 80, 660 + r() * 140, 1 + r() * 1.8, 1 + r() * 1.8, '#fff6d8'); }); }      // 비어 있는데 따뜻한 자리
  for (i = 0; i < 5; i++) bird(g, -150 + i * 34 + r() * 10, 250 + Math.abs(i - 2) * 14, 9 + r() * 4, sun ? '#8a7a98' : '#5a3a68');
  p.end(sun ? 0.22 : 0.4, sun ? '#5a3a50' : '#140e2a'); p.live('s6-breath', -420, SY - 330, 840, 660, function (g) { glow(g, 0, SY, 400, '#fff2c8', 0.45, 320); }, '', 0.2); p.mist(520, 130, '#fff0dc', 0.4, 46);
};

// ═════════ 17. runningHills — 떼 지어 달리는 산 ═════════
//   층: back 멈춰 서서 집 쪽으로 돌아선다 (27화 맺음)
function flame(g, x, y, a, l, w, k) {      // 일렁이는 불길: 겹쳐 놓은 세 혀
  g.save(); g.translate(x, y); g.rotate(a); [[1, ['rgba(255,120,50,.85)', 'rgba(226,60,44,.7)', 'rgba(150,30,50,0)']], [0.68, ['#ffd070', 'rgba(255,150,60,.95)', 'rgba(255,90,50,.1)']], [0.38, ['#fffbe0', '#ffe28a', 'rgba(255,200,90,.1)']]].forEach(function (q) { var h = l * q[0], b = w * q[0], s = (k - 0.5) * 1.6; g.beginPath(); g.moveTo(-b, 0); g.bezierCurveTo(-b * 1.5, -h * 0.34, -b * 0.1, -h * 0.5, b * s, -h); g.bezierCurveTo(b * 0.7, -h * 0.66, b * 0.3 + b * s, -h * 0.5, b * 0.9, -h * 0.62); g.bezierCurveTo(b * 1.5, -h * 0.34, b * 1.2, -h * 0.12, b, 0); g.closePath(); g.fillStyle = lin(g, 0, 0, 0, -h, q[1]); g.fill(); }); g.restore();
}
function runner(g, x, y, k, o) {      // 달리는 산 하나. (x, y) 는 발밑 가운데, 폭 약 260. dir 달리는 쪽
  var c = o.c, d = o.dir || 1, run = o.run == null ? 1 : o.run, r = rnd(o.n + 5), i, dk = mix(c, '#140c24', 0.5); g.save(); g.translate(x, y); g.scale(k * d, k); if (run) g.rotate(-0.05 + r() * 0.06);
  // 바위 다리 넷
  var ph = o.n % 2, LG = run ? [[-84, ph ? -52 : 18], [-46, ph ? 14 : -40], [52, ph ? 58 : -8], [92, ph ? -4 : 62]] : [[-84, 0], [-44, 0], [48, 0], [88, 0]]; LG.forEach(function (q, j) { part(g, function (g) { blob(g, [q[0] - 24, -74, q[0] + 24, -76, q[0] + 20 + q[1] * 0.5, -36, q[0] + 22 + q[1], -4 - (run && (j + ph) % 2 ? 16 : 0), q[0] - 20 + q[1], -2 - (run && (j + ph) % 2 ? 16 : 0), q[0] - 18 + q[1] * 0.4, -38]); }, j % 2 ? '#6f6058' : '#574a4c', k < 0.6 ? { sd: 0, hl: 0, ln: 0 } : { sd: 8, hl: 2.4, ln: 2.6 / Math.max(0.6, k) }); });
  // 몸: 앞으로 쏠린 봉우리들
  var H = function (u) { return 60 + 158 * Math.pow(Math.sin(Math.PI * clamp(u, 0, 1)), 0.75) * (0.55 + 0.75 * f1(u * 3.6 + o.n * 3.1, 3)); }, lean = run ? 34 : 6, a = [-138, -58]; for (i = 0; i <= 26; i++) { var u = i / 26; a.push(-136 + u * 272 + lean * Math.sin(u * PI), -H(u) * (0.72 + 0.28 * Math.sin(u * PI))); }
  function body(g) { g.beginPath(); g.moveTo(a[0], a[1]); for (var i = 2; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.quadraticCurveTo(152, -40, 100, -48); g.quadraticCurveTo(0, -30, -104, -46); g.quadraticCurveTo(-140, -44, a[0], a[1]); g.closePath(); }
  body(g); g.fillStyle = lin(g, 0, -230, 0, -30, [mix(c, '#ffffff', 0.16), c, dk]); g.fill(); g.save(); body(g); g.clip(); for (i = 0; i < (k < 0.35 ? 0 : 8); i++) { u = 0.1 + r() * 0.8; var px = -136 + u * 272 + lean * Math.sin(u * PI), py = -H(u) * (0.72 + 0.28 * Math.sin(u * PI)); pfill(g, [px, py, px - 14, py + 70, px - 40, 0, px + 6, 0, px + 16, py + 60], A(dk, 0.35)); } g.restore(); body(g); g.strokeStyle = '#120c1c'; g.lineWidth = 2.6 / Math.max(0.6, k); g.stroke();
  // 숲 갈기: 뒤로 눕는다
  var TR = []; for (i = 0; i < (o.trees || 74) * 1.25; i++) TR.push([0.02 + r() * 0.96, Math.pow(r(), 1.7), r(), r()]); TR.sort(function (a, b) { return a[1] - b[1]; });
  TR.forEach(function (q) { u = q[0]; var dep = q[1], x0 = -136 + u * 272 + lean * Math.sin(u * PI), y0 = -H(u) * (0.72 + 0.28 * Math.sin(u * PI)) * (1 - dep * 0.62) + 4, h = 25 + q[2] * 17; g.save(); g.translate(x0, y0); g.rotate(run ? -0.62 - 0.14 * q[3] : (q[3] - 0.5) * 0.1); tree(g, 0, 0, h, mix(c, '#0c1c24', 0.5 - dep * 0.35 + q[3] * 0.12), mix(mix(c, '#0c1c24', 0.3 - dep * 0.2), o.hi || '#ffe0a0', 0.24)); g.restore(); });
  if (o.face !== 0) { [[74, -96], [112, -92]].forEach(function (e, j) { el(g, e[0], e[1], 10 - j * 2, 12 - j * 2, '#120c1c'); if (run) { el(g, e[0] + 1, e[1], 7.4 - j * 1.6, 9 - j * 2, '#fff6d8'); el(g, e[0] + 3, e[1] + 1, 3.2, 4.4, '#1a1020'); line(g, [e[0] - 9, e[1] - 15, e[0] + 8, e[1] - 19 + j * 6], '#120c1c', 3.4); } else { g.beginPath(); g.arc(e[0], e[1] - 2, 6, 0.1, PI - 0.1); g.strokeStyle = '#fff0c8'; g.lineWidth = 3; g.stroke(); } }); if (run) { el(g, 100, -66, 13, 8, '#2a1420'); el(g, 100, -62, 8, 4, '#c8584c'); } }
  if (o.house) { g.save(); g.translate(-6 + lean, -H(0.48) * 0.99 + 2); g.fillStyle = '#f0dcb4'; g.fillRect(-14, -16, 28, 17); pfill(g, [-20, -14, 0, -32, 20, -14], '#b8603c'); g.fillStyle = '#ffe080'; g.fillRect(-5, -11, 9, 8); glow(g, 0, -7, 26, '#ffd070', 0.8); g.restore(); }
  if (o.fire) { for (i = 0; i < 9; i++) { u = 0.06 + r() * 0.5; flame(g, -136 + u * 272 + lean * Math.sin(u * PI), -H(u) * 0.8, -0.7 - r() * 0.4, 44 + r() * 56, 20, r()); } }
  g.restore();
}
S6.runningHills = function (p, L) {
  var g = p.g, r = rnd(91), i, back = !!L.back;
  p.fill(back ? [[0, '#33408c'], [0.16, '#7a70b0'], [0.3, '#f0a890'], [0.4, '#ffe0a4'], [0.46, '#d8b088'], [0.56, '#6a8464'], [1, '#141e24']] : [[0, '#1c0c24'], [0.14, '#5a1c30'], [0.27, '#c8402c'], [0.36, '#ff8c3c'], [0.42, '#ffd078'], [0.48, '#a85a3c'], [1, '#1a0c14']]);
  p.soft(function (g) { glow(g, back ? 120 : -60, 420, 560, back ? '#fff0c0' : '#ffb050', 0.85, 280); bank(g, 4, p.x0 - 40, p.x1 + 40, 60, 160, 44, back ? ['#5a5494', '#c08aa8', '#ffe0b8'] : ['#1c0c1c', '#5a2028', '#e8643a'], [0, 0.55], 0.9); if (!back) bank(g, 7, p.x0 - 40, p.x1 + 40, 260, 110, 30, ['#3a1420', '#8c2f2c', '#ffa050'], [0, 0.6], 0.8); }, 0.42);
  if (back) { el(g, 120, 412, 50, 50, '#fffbe4'); p.glow(120, 412, 130, '#fff0c0', 0.8); } else for (i = 0; i < 26; i++) { glow(g, lerp(p.x0, p.x1, (i + 0.5) / 26), 450, 90, '#ff8a30', 0.4, 110); flame(g, lerp(p.x0, p.x1, (i + r()) / 26), 486, (r() - 0.5) * 0.4, 70 + r() * 150, 22 + r() * 22, r()); }
  ridge(g, p, 9, 470, 40, 0.007, back ? '#a88a9c' : '#8c3c34', back ? '#ffdcac' : '#ffb060', { fog: 520 }); g.fillStyle = lin(g, 0, 480, 0, 1000, back ? ['#e8c890', '#8ca468', '#3f6450', '#141e24'] : ['#ffb868', '#a85a44', '#4a2430', '#1a0c14']); g.fillRect(p.x0, 486, p.W, p.y1 - 486);
  // 떼: 멀리서 가까이로
  var rows = [[492, 0.17, 26, 0.7], [520, 0.27, 17, 0.52], [562, 0.42, 11, 0.32], [630, 0.66, 7, 0.14]], C = ['#4f8a5c', '#5c9460', '#3f7a64', '#6a9a54', '#4a8470'];
  rows.forEach(function (q, n) { for (i = 0; i < q[2]; i++) { var x = lerp(p.x0 - 60, p.x1 + 60, (i + 0.2 + r() * 0.6) / q[2]), hz = back ? '#ffd8a8' : '#ff9450'; runner(g, x, q[0] + (r() - 0.5) * 16 * (n + 1) * 0.6, q[1] * (0.85 + r() * 0.35), { c: mix(C[(i + n) % 5], hz, q[3]), n: i + n * 9, dir: back ? (i % 5 === 0 ? 1 : -1) : i % 9 === 0 ? -1 : 1, run: back ? 0 : 1, trees: [5, 10, 24, 48][n], face: n > 1 ? 1 : 0, hi: back ? '#ffe0a0' : '#ffb060', house: back && n > 1 && i % 3 === 0, fire: !back && n > 1 && i % 4 === 1 }); }
    p.soft(function (g) { for (i = 0; i < 26; i++) { var s = (30 + r() * 50) * (0.5 + n * 0.3); g.globalAlpha = back ? 0.28 : 0.55; g.drawImage(tint('puff', i % 3, back ? '#fff0d0' : i % 2 ? '#ffc890' : '#c87a5a'), lerp(p.x0, p.x1, r()) - s, q[0] - s * 0.5 + 8, s * 2.4, s * 1.1); } }, 0.36); });
  // 맨 앞의 큰 산 둘
  p.cut(function (g) { runner(g, back ? -170 : -140, back ? 760 : 764, 1.28, { c: '#4a8a60', n: 3, dir: back ? -1 : 1, run: back ? 0 : 1, trees: 84, hi: back ? '#ffe0a0' : '#ffa858', house: 1, fire: 0 }); runner(g, 214, back ? 744 : 748, 1.06, { c: '#5c9458', n: 8, dir: back ? -1 : 1, run: back ? 0 : 1, trees: 70, hi: back ? '#ffe0a0' : '#ffa858', fire: !back }); }, { box: [-420, 380, 840, 400], rim: [[back ? -3 : 3, 3, back ? '#fff0c4' : '#ffc070', 0.9]] });
  p.soft(function (g) { for (i = 0; i < (back ? 20 : 60); i++) { var s = 40 + r() * 80; g.globalAlpha = back ? 0.3 : 0.62; g.drawImage(tint('puff', i % 3, back ? '#ffeccc' : ['#ffc890', '#a8604c', '#e8a070'][i % 3]), lerp(p.x0, p.x1, r()) - s, 768 - s * 0.6 + r() * 24, s * 2.2, s * 1.2); } }, 0.42);
  if (!back) for (i = 0; i < 60; i++) { var x = lerp(-360, 360, r()), y = 640 + r() * 140, s = 2 + r() * 7; g.save(); g.translate(x, y); g.rotate(r() * 6); pfill(g, [-s, -s * 0.5, s * 0.5, -s, s, s * 0.5, -s * 0.3, s], ['#5a3a34', '#8c6050', '#3a2430'][i % 3]); g.restore(); }
  // 아래의 우리 배와 사람들
  hill(p, 846, back ? ['#33503f', '#141e24'] : ['#3a1c24', '#1a0c14'], 26, 30); p.cut(function (g) { [[-64, 54, 0], [-26, 66, 1], [22, 52, 2], [60, 56, 3]].forEach(function (q) { folk(g, q[0], ridgeAt(26, 846, 30, 0.004, q[0]) + 5, q[1], { c: '#160c18', cape: q[2] === 1 ? '#241428' : 0, flag: q[2] === 1 ? '#fff4e8' : 0, wind: 1.4, arms: back ? (q[2] === 2 ? 1.7 : 0.1) : q[2] % 2 ? 0.1 : 1.3, step: back ? 0 : 1.1 }); }); }, { rim: [[0, 2.6, back ? '#fff0c4' : '#ffc478', 1]], box: [-130, 700, 280, 170] });
  p.end(0.42, back ? '#101428' : '#14060c');
  if (!back) { p.live('s6-rise', p.x0, 60, p.W, 700, function (g) { g.globalCompositeOperation = 'lighter'; for (i = 0; i < 90; i++) { var x = lerp(p.x0, p.x1, r()), y = 80 + r() * 660; el(g, x, y, 1 + r() * 2.4, 1.4 + r() * 3.4, i % 3 ? '#ffb050' : '#ffe8a0'); } }, '', 0.6); p.live('s6-dust', p.x0, 660, p.W, 160, function (g) { for (i = 0; i < 18; i++) { var s = 40 + r() * 60; g.globalAlpha = 0.4; g.drawImage(tint('puff', i % 3, '#ffd0a0'), lerp(p.x0, p.x1, r()) - s, 744 - s * 0.6, s * 2, s); } }, '', 0.3); } else p.mist(470, 150, '#fff0d0', 0.4, 44);
};

// ═════════ 땅의 바탕 (land_…) — 그림이 걸리지 않은 줄의 뒤. 글과 영혼이 앞에 서니 가운데는 비우고 낮게 그린다 ═════════
function reeds(p, y, c, c2, seed, n) { var g = p.g, r = rnd(seed), i; for (i = 0; i < (n || 90); i++) { var x = lerp(p.x0, p.x1, r()), q = Math.min(1, Math.abs(x) / 330), h = (34 + r() * 74) * (0.25 + q * q), l = (r() - 0.4) * 26, yy = y + 40 - q * 26; curve(g, [x, yy + 30, x + l * 0.3, yy - h * 0.5, x + l, yy - h], c, 2 + r()); if (i % 3 === 0) el(g, x + l, yy - h, 3.4, 11 * (0.5 + q * 0.6), c2, l * 0.02); } }
function lamp(g, x, y, h, c) { line(g, [x, y, x, y - h], c, 3); line(g, [x, y - h, x + 12, y - h - 4], c, 2.4); glow(g, x + 13, y - h + 2, 42, '#ffd890', 0.8); el(g, x + 13, y - h, 4, 3, '#fff6d8'); }
var LAND = {
  dawn: function (p) {      // 갑천 둔치: 새벽 물안개, 다리와 탑
    var g = p.g, i, r = rnd(3); p.fill([[0, '#1c2c68'], [0.2, '#4a5ca0'], [0.4, '#c894a8'], [0.5, '#ffc8a0'], [0.56, '#ffe8bc'], [0.6, '#7a88b0'], [1, '#0c1430']]); p.stars(70, 3, 220, 1.6);
    p.soft(function (g) { glow(g, 120, 586, 460, '#fff0c0', 0.85, 210); [[p.x0 - 40, -80, 260], [90, p.x1 + 40, 190], [-120, 260, 390]].forEach(function (q, n) { bank(g, n + 21, q[0], q[1], q[2], 70, 16, ['#5a5a98', '#d08ca0', '#ffe0b8'], [0.3, 0.5], 0.42); }); }, 0.42); el(g, 120, 580, 38, 38, '#fffbe4');
    ridge(g, p, 6, 590, 64, 0.0055, '#7c80b0', '#ffd4b0', { fog: 640, rim: 'rgba(255,246,220,.6)' }); ridge(g, p, 15, 618, 40, 0.009, '#5a6298', '#d8a4a0', { fog: 660 }); city(g, 31, p.x0, p.x1, 646, 8, 52, '#3f4a80', '#ffe6a8', { den: 0.22 }); hanbit(g, -204, 652, 250, { c: ['#333c74', '#a094b4', '#fff0d4'], win: '#ffe6a8', beacon: '#ff6a5a' }); expo(g, 160, 650, 330, { dark: '#2c3468', leg: 18 });
    water(p, 662, ['#ffdcb0', '#a8a0c0', '#4a5c94', '#0c1430'], ['#fff4d8', '#5a6a9c', '#ffc8a0'], 5, 0.6); g.save(); g.globalAlpha = 0.4; g.translate(0, 1310); g.scale(1, -1); hanbit(g, -204, 652, 190, { c: ['#5a5c94', '#a094b4', '#ffe0c0'] }); g.restore(); for (i = 0; i < 40; i++) { g.globalAlpha = 0.7 * (1 - i / 42); el(g, 120 + (r() - 0.5) * 20, 668 + i * 7, 20 + r() * 26, 1.6, '#fff8dc'); } g.globalAlpha = 1;
    g.fillStyle = lin(g, 0, 800, 0, 960, ['#1c2a48', '#0a1024']); g.beginPath(); g.moveTo(p.x0, 780); g.quadraticCurveTo(-180, 850, 0, 856); g.quadraticCurveTo(190, 850, p.x1, 770); g.lineTo(p.x1, p.y1); g.lineTo(p.x0, p.y1); g.closePath(); g.fill(); reeds(p, 806, '#16223c', '#c89a78', 9, 130); p.end(0.42); p.mist(600, 150, '#fff0dc', 0.45, 42); p.twinkle(6, 4, 200);
  },
  windy: function (p) {      // 엑스포공원: 저녁의 다리와 탑, 물줄기
    var g = p.g, i, r = rnd(5); p.fill([[0, '#0f1c58'], [0.22, '#33489c'], [0.42, '#8a78c0'], [0.53, '#ffb0a0'], [0.59, '#ffe0a8'], [0.63, '#4a5a90'], [1, '#0a1026']]); p.stars(110, 7, 300, 1.8);
    p.soft(function (g) { glow(g, -60, 620, 520, '#ffc890', 0.7, 170); bank(g, 21, 40, p.x1 + 40, 260, 80, 18, ['#3a4090', '#a07ab8', '#ffc8b0'], [-0.3, 0.5], 0.5); bank(g, 22, p.x0 - 40, -90, 360, 80, 18, ['#3a4090', '#a07ab8', '#ffc8b0'], [0.3, 0.5], 0.5); }, 0.42);
    ridge(g, p, 9, 612, 60, 0.006, '#4c5a9c', '#e8a0a0', { fog: 660 }); city(g, 32, p.x0, p.x1, 660, 14, 84, '#28336c', '#ffe09a', { den: 0.42, env: function (u) { return Math.abs(u - 0.62) < 0.1 ? 0.3 : 1; } }); hanbit(g, 96, 672, 420, { c: ['#232c64', '#9a94bc', '#fff0dc'], win: '#ffe6a0', beacon: '#ff5a4a' }); p.glow(96, 450, 90, '#ffe0a0', 0.5);
    g.fillStyle = lin(g, 0, 660, 0, 1000, ['#5a7a8c', '#2f4a68', '#0a1026']); g.fillRect(p.x0, 668, p.W, p.y1 - 668); el(g, -140, 734, 190, 34, '#7fb8d0'); el(g, -140, 737, 180, 29, '#2f5c88'); g.save(); g.globalCompositeOperation = 'lighter'; for (i = -5; i <= 5; i++) { g.beginPath(); g.moveTo(-140 + i * 22, 740); g.quadraticCurveTo(-140 + i * 30, 740 - 190 + Math.abs(i) * 16, -140 + i * 38, 742); g.strokeStyle = 'rgba(190,236,255,.55)'; g.lineWidth = 3.4; g.stroke(); } g.restore(); for (i = 0; i < 10; i++) tree(g, lerp(p.x0, p.x1, (i + 0.5) / 10), 700 + (i % 3) * 8, 52 + r() * 26, '#1f3f58', '#4a7a78'); [[-300, 780], [230, 770], [320, 800]].forEach(function (q) { lamp(g, q[0], q[1], 92, '#141c3c'); }); hill(p, 838, ['#16223e', '#080c1e'], 31, 26); p.end(0.45); p.mist(600, 130, '#ffe0d0', 0.34, 44); p.twinkle(8, 6, 260); p.live('s6-tw0', -260, 560, 240, 190, function (g) { for (i = 0; i < 40; i++) el(g, -140 + (r() - 0.5) * 210, 570 + r() * 170, 1 + r() * 1.6, 1.6 + r() * 3, '#dff6ff'); });
  },
  stone: function (p) {      // 계족산: 겹겹의 능선과 황톳길, 산성
    var g = p.g, i, r = rnd(6); p.fill([[0, '#14305c'], [0.2, '#3a6c94'], [0.4, '#a8c4b0'], [0.52, '#f4e8b8'], [0.6, '#c8b890'], [1, '#101c20']]); p.soft(function (g) { glow(g, -130, 430, 420, '#fff4c8', 0.75, 300); bank(g, 21, p.x0 - 40, p.x1 + 40, 210, 80, 26, ['#5a86a0', '#c0d8cc', '#fffae8'], [-0.2, 0.4], 0.45); }, 0.42);
    [[470, 90, '#7fa4a8', '#e8ecc8'], [540, 90, '#5c8a88', '#c8dcb0'], [620, 90, '#3f7064', '#94b890']].forEach(function (q, n) { ridge(g, p, 30 + n, q[0], q[1], 0.005 + n * 0.0012, q[2], q[3], { fog: q[0] + 110, tree: n * 4, rim: 'rgba(255,255,230,.4)' }); if (n < 2) p.soft(function (g) { glow(g, 0, q[0] + 80, 560, '#fff8dc', 0.4, 50); }, 0.2); });
    for (i = 0; i < 24; i++) { var x = 60 + i * 13, y = 560 - Math.sin(i / 24 * PI) * 26 + i * 1.2; g.fillStyle = i % 2 ? '#a8a08c' : '#8c8474'; g.fillRect(x, y, 12, 26); if (i % 2) g.fillRect(x, y - 7, 8, 8); } ridge(g, p, 41, 700, 80, 0.006, '#2c5648', '#1c3a34', { fog: 800, tree: 9 });
    g.beginPath(); g.moveTo(-60, 1081); g.bezierCurveTo(-160, 900, 200, 850, 90, 770); g.bezierCurveTo(40, 730, -90, 734, -40, 690); g.lineTo(-20, 690); g.bezierCurveTo(-50, 730, 110, 720, 150, 770); g.bezierCurveTo(260, 860, 30, 910, 190, 1081); g.closePath(); g.fillStyle = lin(g, 0, 690, 0, 1000, ['#e8a068', '#b86a40', '#3a2420']); g.fill(); for (i = 0; i < 34; i++) { var sd = i % 2 ? 1 : -1, t = r(); tree(g, sd * lerp(170, 420, r()), 760 + t * 120, 70 + t * 90, mix('#1c4238', '#0a1818', t), mix('#5a9460', '#1c3a30', t)); } p.end(0.45, '#061418'); p.mist(480, 170, '#fffbe4', 0.4, 46);
  },
  coast: function (p) {      // 대청호: 잔잔한 물과 겹친 산
    var g = p.g, i, r = rnd(7); p.fill([[0, '#1c3c74'], [0.2, '#4a84b8'], [0.42, '#b8dce0'], [0.52, '#fff0cc'], [0.58, '#a8c4cc'], [1, '#0a1c34']]); p.soft(function (g) { glow(g, 160, 400, 380, '#fff8d8', 0.8); bank(g, 21, p.x0 - 40, 60, 300, 90, 22, ['#6f9cc0', '#d0e6ec', '#ffffff'], [0.4, 0.2], 0.55); }, 0.42);
    [[560, 90, '#8cb0c0', '#e8ecd8'], [600, 84, '#5f90a0', '#b8d4c8'], [640, 70, '#3f7480', '#7cb0a4']].forEach(function (q, n) { ridge(g, p, 33 + n, q[0], q[1], 0.0052 + n * 0.0016, q[2], q[3], { fog: 670, tree: n * 3 }); }); water(p, 664, ['#cfe8e4', '#6fa8bc', '#2f6488', '#0a1c34'], ['#ffffff', '#3f7494', '#e8f8ec'], 9, 0.55); g.save(); g.globalAlpha = 0.35; g.translate(0, 1330); g.scale(1, -1); ridge(g, p, 35, 640, 70, 0.0084, '#3f7480', '#3f7480', { bot: 664 }); g.restore();
    blob(g, [90, 716, 130, 690, 190, 684, 240, 700, 262, 718, 180, 726], '#2f6058'); for (i = 0; i < 9; i++) tree(g, 118 + i * 14, 704 - Math.sin(i / 9 * PI) * 12, 34 + r() * 14, '#24504c', '#4a8468'); boat(g, -150, 760, 1.1, 0.02, '#8a5a3c'); g.save(); g.globalAlpha = 0.3; g.translate(-150, 790); g.scale(1, -0.5); boat(g, 0, 0, 1.1, 0, '#4a3a3c'); g.restore(); reeds(p, 850, '#0f2a38', '#c8b088', 12, 110); p.end(0.42, '#04142a'); p.mist(610, 120, '#ffffff', 0.45, 40);
  },
  isle: function (p) {      // 가래울 섬: 섬 끝의 나루와 장승, 큰 물
    var g = p.g, i, r = rnd(8); p.fill([[0, '#0f2440'], [0.24, '#2f5c70'], [0.44, '#8cb0a0'], [0.54, '#f0dca8'], [0.6, '#5a8a94'], [1, '#081a26']]); p.soft(function (g) { glow(g, -40, 610, 520, '#ffe8b0', 0.65, 160); bank(g, 21, p.x0 - 40, p.x1 + 40, 180, 130, 36, ['#1c3c50', '#5a8488', '#c8d0b0'], [0, 0.55], 0.7); }, 0.42); ridge(g, p, 40, 612, 40, 0.007, '#6f9c98', '#d8d8b0', { fog: 640 }); water(p, 634, ['#e0dcb0', '#6a9c9c', '#24586c', '#081a26'], ['#fff4cc', '#2f6474', '#b8d8c8'], 10, 0.6);
    g.fillStyle = lin(g, 0, 700, 0, 960, ['#4a6a4c', '#24403c', '#081a1c']); g.beginPath(); g.moveTo(p.x1, 690); g.quadraticCurveTo(240, 694, 170, 730); g.quadraticCurveTo(60, 790, -120, 820); g.quadraticCurveTo(-280, 850, p.x0, 846); g.lineTo(p.x0, p.y1); g.lineTo(p.x1, p.y1); g.closePath(); g.fill(); [[-210, 0], [-170, 1], [-130, 2], [-90, 3]].forEach(function (q) { line(g, [q[0], 800, q[0], 744], '#3a2c2c', 6); }); g.save(); g.translate(-150, 748); g.fillStyle = '#7a5a44'; g.fillRect(-110, -6, 180, 11); g.fillStyle = '#4a3430'; g.fillRect(-110, 5, 180, 5); g.restore(); boat(g, -300, 772, 0.9, 0.03, '#6a4a3c');
    [[250, 728, 1], [308, 744, 0.86]].forEach(function (q, n) { g.save(); g.translate(q[0], q[1]); g.scale(q[2], q[2]); part(g, function (g) { blob(g, [-24, 6, -28, -70, -26, -150, -14, -176, 14, -176, 26, -150, 28, -70, 24, 6]); }, n ? '#7a8078' : '#8c9088', { sd: 11, hl: 3, ln: 3 }); part(g, function (g) { g.beginPath(); g.ellipse(0, -172, 31, 13, 0, PI, PI2); g.closePath(); }, '#5f665f', { sd: 4, ln: 3 }); [-1, 1].forEach(function (s) { el(g, s * 11, -134, 8, 9, '#2c3430'); el(g, s * 11, -134, 3.4, 4.4, '#ffe8a0'); }); part(g, function (g) { blob(g, [-7, -112, 0, -132, 7, -112, 0, -106]); }, '#7a8078', { sd: 2, ln: 2 }); curve(g, [-13, -92, 0, -86, 13, -92], '#2c3430', 4); [-8, 0, 8].forEach(function (u) { line(g, [u, -91, u, -85], '#e8e4d0', 3); }); g.restore(); }); tree(g, 190, 736, 150, '#1c3c34', '#4a7a54'); tree(g, 350, 730, 190, '#16302c', '#3a6448'); p.end(0.45, '#041418'); p.mist(590, 130, '#f0ecd0', 0.42, 44);
  },
  desert: function (p) {      // 미호동 모래톱: 낮은 해와 물결 모래, 잠긴 왕릉
    var g = p.g, i, r = rnd(9); p.fill([[0, '#3a2c68'], [0.22, '#a0587c'], [0.42, '#f09468'], [0.53, '#ffdc98'], [0.6, '#d88c58'], [1, '#28141e']]); p.soft(function (g) { glow(g, -110, 560, 460, '#fff0b8', 0.85, 260); bank(g, 21, 30, p.x1 + 40, 250, 66, 18, ['#8a4a74', '#e88870', '#ffe0a8'], [-0.3, 0.5], 0.42); }, 0.42); el(g, -110, 556, 50, 50, '#fffbe0'); ridge(g, p, 44, 600, 44, 0.005, '#c87a60', '#ffd090', { fog: 640 }); g.beginPath(); g.moveTo(80, 640); g.bezierCurveTo(130, 540, 230, 540, 290, 640); g.closePath(); g.fillStyle = lin(g, 80, 0, 290, 0, ['#e8a868', '#a85f4c']); g.fill(); pfill(g, [168, 640, 172, 604, 200, 604, 204, 640], '#4a2430');
    ridge(g, p, 46, 660, 70, 0.0042, '#ffc880', '#c8744c', { fog: 780, rim: '#fff0c0', rw: 2 }); ridge(g, p, 48, 760, 80, 0.0038, '#e8985c', '#5a2c30', { fog: 930, rim: 'rgba(255,230,170,.8)', rw: 2 }); g.save(); for (i = 0; i < 16; i++) { g.globalAlpha = 0.35; curve(g, [p.x0, 790 + i * 13, -160, 770 + i * 15, 60, 796 + i * 14, 220, 776 + i * 15, p.x1, 796 + i * 13], i % 2 ? '#ffd090' : '#7a3c3c', 2.4); } g.restore(); g.save(); g.translate(-230, 800); g.rotate(-0.16); boat(g, 0, 0, 1.2, 0, '#6a3c34'); g.restore(); p.end(0.45, '#180a14'); p.mist(600, 170, '#ffe0b0', 0.4, 26);
  },
  mire: function (p) {      // 아무도 안 온 전민동: 불 꺼진 같은 동네, 하늘에 거꾸로 걸린 탑, 식은 의자
    var g = p.g, i, r = rnd(10); p.fill([[0, '#0a1420'], [0.22, '#1c3444'], [0.42, '#4a6a74'], [0.54, '#94a8a0'], [0.6, '#4a5c64'], [1, '#080e16']]); p.soft(function (g) { glow(g, 0, 610, 540, '#c8d8c8', 0.4, 140); bank(g, 21, p.x0 - 40, p.x1 + 40, 90, 160, 40, ['#0a141e', '#2a4450', '#5c7c80'], [0, 0.6], 0.8); }, 0.42);
    p.cut(function (g) { hanbit(g, 40, p.y0 + 20, 400, { flip: 1, c: ['#3a5460', '#7c9a9c', '#d0e0d4'] }); }, { a: 0.6, box: [-60, p.y0, 220, 460], lit: function (g) { g.fillStyle = lin(g, 0, p.y0, 0, p.y0 + 260, ['rgba(16,30,40,1)', 'rgba(16,30,40,0)']); g.fillRect(-60, p.y0, 220, 300); } }); ridge(g, p, 50, 596, 50, 0.006, '#4a6670', '#94a8a0', { fog: 640 }); city(g, 61, p.x0, p.x1, 648, 20, 130, '#22343f', null, { w0: 34, w1: 58 });
    g.fillStyle = lin(g, 0, 640, 0, 960, ['#5a6c70', '#2c3a42', '#0a1018']); g.fillRect(p.x0, 646, p.W, p.y1 - 646); pfill(g, [-34, 646, 34, 646, 300, 1081, -300, 1081], '#3a4a50'); for (i = 0; i < 6; i++) { var t = i / 6, y = 656 + t * t * 300; pfill(g, [-2 - t * 5, y, 2 + t * 5, y, 4 + t * 7, y + 10 + t * 40, -4 - t * 7, y + 10 + t * 40], '#94a09c'); }
    // 양옆의 닫힌 가게와 꺼진 가로등
    [[-1, 0], [1, 1]].forEach(function (q) { var s = q[0]; [[330, 640, 110, 170], [220, 646, 74, 118], [140, 648, 48, 78]].forEach(function (b, n) { var x = s * b[0]; part(g, function (g) { g.beginPath(); g.rect(x - b[2] / 2, b[1] - b[3] + 60, b[2], b[3]); }, ['#2a3d46', '#33484f', '#3f565c'][n], { sd: 8, hl: 2, ln: 0, lx: -s, ly: -0.2 }); g.fillStyle = '#16222a'; g.fillRect(x - b[2] * 0.4, b[1] - b[3] * 0.1 + 10, b[2] * 0.8, b[3] * 0.4); for (var i = 0; i < 6; i++) line(g, [x - b[2] * 0.4, b[1] - b[3] * 0.1 + 16 + i * b[3] * 0.065, x + b[2] * 0.4, b[1] - b[3] * 0.1 + 16 + i * b[3] * 0.065], 'rgba(130,156,160,.35)', 1.6); part(g, function (g) { poly(g, [x - b[2] * 0.52, b[1] - b[3] * 0.24 + 10, x + b[2] * 0.52, b[1] - b[3] * 0.24 + 10, x + b[2] * 0.46, b[1] - b[3] * 0.1 + 12, x - b[2] * 0.46, b[1] - b[3] * 0.1 + 12]); }, ['#6a5058', '#4f6660', '#5a5a6c'][(n + q[1]) % 3], { sd: 4, hl: 1.4, ln: 0 }); }); line(g, [s * 176, 742, s * 176, 560], '#141c24', 6); curve(g, [s * 176, 562, s * 170, 546, s * 144, 548], '#141c24', 5); el(g, s * 140, 551, 8, 4.4, '#5a6a6c'); });
    [[-92, 800, 1], [104, 830, 1.2]].forEach(function (q) { g.save(); g.translate(q[0], q[1]); g.scale(q[2], q[2]); el(g, 0, 4, 34, 7, 'rgba(6,10,16,.5)'); line(g, [-18, 0, -18, -58], '#141c24', 6); line(g, [18, 0, 18, -28], '#141c24', 5); line(g, [-6, 5, -6, -24], '#141c24', 5); pfill(g, [-22, -30, 14, -34, 24, -26, -12, -22], '#6f8482'); pfill(g, [-22, -60, -14, -62, -14, -38, -22, -34], '#6f8482'); g.restore(); }); p.end(0.6, '#04080e'); snow(p, 26, 14); p.mist(600, 190, '#c0d0cc', 0.45, 54);
  },
  spire: function (p) {      // 대전역 시계탑: 밤 승강장, 기다리는 기차
    var g = p.g, i, r = rnd(11); p.fill([[0, '#0a0c28'], [0.26, '#28245c'], [0.44, '#6a4a88'], [0.54, '#e89078'], [0.6, '#4a3860'], [1, '#0a0816']]); p.stars(130, 6, 340, 1.9); p.soft(function (g) { glow(g, 0, 610, 480, '#ffb878', 0.6, 150); bank(g, 21, p.x0 - 40, p.x1 + 40, 250, 80, 24, ['#1c1c4c', '#5a4484', '#c87c8c'], [0, 0.5], 0.5); }, 0.42); city(g, 71, p.x0, p.x1, 640, 16, 90, '#1c1a40', '#ffd890', { den: 0.34 });
    // 역 건물과 시계탑
    part(g, function (g) { g.beginPath(); g.rect(-240, 556, 480, 100); }, '#6a3f4c', { sd: 14, hl: 3, ln: 0 }); for (i = 0; i < 11; i++) { g.fillStyle = '#ffd890'; g.beginPath(); g.moveTo(-222 + i * 42, 640); g.lineTo(-222 + i * 42, 596); g.arc(-209 + i * 42, 596, 13, PI, 0); g.lineTo(-196 + i * 42, 640); g.closePath(); g.fill(); } pfill(g, [-262, 558, -226, 526, 226, 526, 262, 558], '#33304c'); part(g, function (g) { g.beginPath(); g.rect(-46, 300, 92, 256); }, '#7a4a54', { sd: 14, hl: 3, ln: 0 }); pfill(g, [-60, 302, 0, 214, 60, 302], '#33304c'); line(g, [0, 216, 0, 184], '#c8a860', 4); el(g, 0, 356, 37, 37, '#33304c'); el(g, 0, 356, 31, 31, '#fff2cc'); p.glow(0, 356, 110, '#ffe6a8', 0.8); for (i = 0; i < 12; i++) { var a = i / 12 * PI2; line(g, [Math.cos(a) * 24, 356 + Math.sin(a) * 24, Math.cos(a) * 28, 356 + Math.sin(a) * 28], '#4a3440', 3); } line(g, [0, 356, 0, 336], '#33202c', 4.4); line(g, [0, 356, -9, 334], '#33202c', 3); [430, 480].forEach(function (y) { g.fillStyle = '#33202c'; g.fillRect(-18, y, 36, 30); g.fillStyle = '#e8b058'; g.fillRect(-14, y + 4, 28, 22); });
    g.fillStyle = lin(g, 0, 654, 0, 980, ['#5a4c68', '#2c2442', '#0a0816']); g.fillRect(p.x0, 654, p.W, p.y1 - 654); [[-160, -20], [160, 20]].forEach(function (q) { [[-1], [1]].forEach(function (s) { line(g, [q[1] + s[0] * 8, 660, q[0] * 2.4 + s[0] * 60, p.y1], '#c8b4c0', 3); }); for (i = 0; i < 14; i++) { var t = Math.pow(i / 14, 1.8), cx = lerp(q[1], q[0] * 2.4, t), y = 662 + t * 420, w = 14 + t * 90; line(g, [cx - w, y, cx + w, y], '#1c1630', 3 + t * 9); } }); g.save(); g.translate(232, 712); g.scale(1.1, 1.1); train(g, 0, 0, 1, '#161028'); g.restore(); [[-300, 800], [-210, 740], [318, 860]].forEach(function (q, n) { lamp(g, q[0], q[1], 110, '#141028'); }); p.end(0.5); p.mist(620, 150, '#ffd0c0', 0.36, 38); p.twinkle(8, 8, 300);
  },
  ash: function (p) {      // 꺼진 세계들: 멈춘 잿빛 도시 위로 하늘을 나는 배, 흩어진 세계 조각
    var g = p.g, i, r = rnd(12), G1 = ['#8a8490', '#7c8494', '#948a84', '#848c88', '#8c8094', '#7f8a90']; p.fill([[0, '#0c0e1a'], [0.24, '#2a2e40'], [0.44, '#5f6272'], [0.55, '#a8a4a0'], [0.61, '#5a5a66'], [1, '#0a0b14']]); p.stars(60, 6, 260, 1.4, ['#b8bcc8']); p.soft(function (g) { glow(g, 0, 600, 520, '#d8d0c8', 0.45, 170); bank(g, 21, p.x0 - 40, p.x1 + 40, 150, 130, 34, ['#161826', '#3f4254', '#7c7e8c'], [0, 0.55], 0.7); }, 0.42);
    [[-268, 250, 120, 0], [210, 196, 104, 1], [300, 360, 140, 2], [-150, 400, 92, 3], [96, 404, 74, 4], [-330, 470, 120, 5]].forEach(function (q) { chunk(g, p, q[0], q[1], q[2], q[3] + 5, { c: mix(G1[q[3]], '#3f4254', 0.3), b: '#33364a', top: '#a8a4a8', tower: q[3] % 2 ? 0 : 110, h: 60 }); }); ridge(g, p, 53, 610, 50, 0.006, '#5a5c6c', '#a8a4a0', { fog: 660 }); city(g, 77, p.x0, p.x1, 664, 12, 96, '#2c2e3c', null, {}); hanbit(g, -120, 670, 210, { c: ['#262836', '#7a7c88', '#d0ccc8'] }); p.g.save(); expo(g, 170, 666, 260, { red: '#8a7478', blue: '#747c8c', dark: '#262836', lit: '#5a5c68', leg: 16 }); g.restore();
    water(p, 680, ['#a8a4a0', '#5a5c6c', '#2c2e40', '#0a0b14'], ['#d8d4d0', '#33364a', '#8a8c98'], 13, 0.45); ridge(g, p, 55, 850, 40, 0.005, '#1c1e2c', '#0a0b14', { fog: 960 }); for (i = 0; i < 150; i++) { g.globalAlpha = 0.3 + r() * 0.6; el(g, lerp(p.x0, p.x1, r()), lerp(100, 860, r()), 0.8 + r() * 2.2, 0.8 + r() * 1.6, '#d0ccc8'); } g.globalAlpha = 1; p.end(0.55, '#06070e'); p.live('s6-breath', -190, 560, 160, 160, function (g) { glow(g, -120, 566, 60, '#ffc060', 0.9); el(g, -120, 566, 3.4, 3.4, '#fff6d8'); }); p.mist(620, 160, '#d0ccd0', 0.4, 60);      // 단 하나 남은 불
  },
  end: function (p, L) {      // 한빛탑 가는 길: 하늘까지 자란 탑. 층 bare 고리가 다 부서진 뒤 (31화) · dark 불이 다 꺼진 밤 · sun 해가 뜬다 (32화 맺음)
    var g = p.g, i, r = rnd(13), dk = !!L.dark, sn = !!L.sun, bare = dk || sn || L.bare; p.fill(dk ? [[0, '#03040e'], [0.24, '#080a20'], [0.44, '#141434'], [0.55, '#2a2444'], [0.62, '#120f24'], [1, '#040309']] : sn ? [[0, '#3f6cb8'], [0.22, '#86a4d8'], [0.42, '#ffc4a4'], [0.54, '#ffeab4'], [0.6, '#fff6d8'], [0.64, '#a87c84'], [1, '#2c1c34']] : [[0, '#080a24'], [0.22, '#1c1c5c'], [0.42, '#5a3a8c'], [0.54, '#d8788c'], [0.6, '#ffc890'], [0.64, '#3a2a58'], [1, '#0a0716']]); if (!sn) p.stars(dk ? 60 : 190, 6, 480, dk ? 1.3 : 2.2);
    p.soft(function (g) { if (!dk) { glow(g, 0, 360, 330, '#ffd8a0', 0.55, 560); glow(g, sn ? 150 : 0, sn ? 600 : 640, 520, sn ? '#fff4c0' : '#ffb880', sn ? 0.95 : 0.6, sn ? 330 : 130); } [[-1, 22], [1, 23]].forEach(function (q) { bank(g, q[1], q[0] < 0 ? p.x0 - 40 : 120, q[0] < 0 ? -120 : p.x1 + 40, 330, 110, 20, dk ? ['#05060f', '#10122a', '#23234a'] : sn ? ['#a890b8', '#ffc8b0', '#fffbe8'] : ['#241c58', '#7a4a8c', '#ffb898'], [-q[0] * 0.5, 0.3], 0.8); }); }, 0.42); if (sn) { el(g, 150, 606, 46, 46, '#fffef0'); p.glow(150, 606, 150, '#fff2c0', 0.8); } g.save(); g.globalCompositeOperation = 'lighter'; if (!dk) [[60, 0.1], [22, 0.22]].forEach(function (q) { g.fillStyle = lin(g, 0, p.y0, 0, 620, ['rgba(255,240,200,.9)', 'rgba(255,220,170,.2)']); g.globalAlpha = q[1] * 2; g.fillRect(-q[0] / 2, p.y0, q[0], 640 - p.y0); }); g.restore();
    function rings(front) { if (bare) return; for (i = 0; i < 6; i++) hoop(g, 0, 130 + i * 58, 60 + i * 13, 11 + i * 2, RING[(i * 2 + 1) % 10], 3.6, true, front); } ridge(g, p, 57, 610, 50, 0.006, dk ? '#0c0c20' : sn ? '#8c7ca8' : '#4a3470', dk ? '#1c1a34' : sn ? '#ffdcb8' : '#e89a8c', { fog: 660 }); rings(false); hanbit(g, 0, 676, 720, dk ? { c: ['#070816', '#15162e', '#2c2c50'], win: 0, beacon: 0 } : sn ? { c: ['#5a5484', '#d8bcc0', '#fffbe8'], win: '#ffe6a0', beacon: '#ff5a4a' } : { c: ['#1c1644', '#8c6c94', '#fff0cc'], win: '#ffe6a0', beacon: '#ff5a4a' }); rings(true); city(g, 79, p.x0, p.x1, 670, 10, 70, dk ? '#06071a' : sn ? '#7a6c94' : '#231a44', dk ? 0 : sn ? '#fff6d8' : '#ffd890', { den: 0.36, env: function (u) { return Math.abs(u - 0.5) < 0.12 ? 0.3 : 1; } });
    g.fillStyle = lin(g, 0, 668, 0, 1000, dk ? ['#121226', '#0a0a18', '#040309'] : sn ? ['#c89c94', '#6a4c68', '#2c1c34'] : ['#5a3c60', '#2a1c3c', '#0a0716']); g.fillRect(p.x0, 672, p.W, p.y1 - 672); pfill(g, [-26, 672, 26, 672, 250, p.y1, -250, p.y1], lin(g, 0, 672, 0, 1000, dk ? ['#26263f', '#141428', '#070712'] : sn ? ['#fff0cc', '#d8a894', '#4a3048'] : ['#ffd8a0', '#8a5a6c', '#1c1228'])); for (i = 0; i < 9; i++) { var t = Math.pow(i / 9, 1.7), y = 676 + t * 400, w = 26 + (y - 672) * 0.55; line(g, [-w, y, w, y], 'rgba(40,20,50,.35)', 1.4 + t * 4); } for (i = 0; i < 7; i++) [-1, 1].forEach(function (s) { var t = Math.pow(i / 7, 1.6), y = 690 + t * 300, x = s * (46 + (y - 672) * 0.72), h = 34 + t * 130; g.save(); g.globalAlpha = 1; if (dk) { line(g, [x, y, x, y - h], '#0a0a16', 3); line(g, [x, y - h, x + 12, y - h - 4], '#0a0a16', 2.4); } else lamp(g, x, y, h, '#1c1230'); g.restore(); }); p.end(sn ? 0.3 : 0.5, sn ? '#2c1430' : '#06040e'); p.mist(610, 130, dk ? '#2c2c50' : sn ? '#fff4d8' : '#ffd8c0', dk ? 0.24 : 0.36, 42); if (!sn && !dk) p.twinkle(12, 9, 420);
  },
  noon: function (p, L) {      // 갑천 둔치의 한낮 (1화). 층 hole: 하늘에 뚫린 구멍
    var g = p.g, i, r = rnd(17); p.fill([[0, '#1d5aa8'], [0.26, '#3c86cc'], [0.44, '#86bce0'], [0.55, '#d6e8dc'], [0.6, '#f4e8c8'], [0.64, '#6a9ab0'], [1, '#12303a']]);
    p.soft(function (g) { glow(g, 170, 120, 320, '#fffbe0', 0.8); [[p.x0 - 40, -90, 330], [90, p.x1 + 40, 270], [-150, 220, 430]].forEach(function (q, n) { bank(g, n + 21, q[0], q[1], q[2], 74, 18, ['#8fb8d8', '#eaf4fa', '#ffffff'], [0.3, -0.3], 0.62); });
      if (L.hole) { glow(g, -20, 150, 330, '#a8ecff', 0.6, 130); for (var k = 0; k < 3; k++) for (var j = 0; j < 20; j++) { var an = j / 20 * PI2 + k * 0.5, s = 40 + k * 16 + h1(j + k * 9) * 26; g.globalAlpha = 0.85 - k * 0.2; g.drawImage(tint('puff', j % 3, ['#ffffff', '#cfe4f2', '#9cc0dc'][k]), -20 + Math.cos(an) * (120 + k * 56) - s, 150 + Math.sin(an) * (34 + k * 17) - s * 0.6, s * 2, s * 1.2); } g.globalAlpha = 1; } }, 0.42);
    if (L.hole) { g.save(); g.translate(-20, 150); g.scale(1, 0.27); g.fillStyle = rad(g, 0, 0, 124, ['#0c1440', '#1c3a80', [0.8, '#5fb0e0'], [1, 'rgba(210,245,255,0)']]); g.beginPath(); g.arc(0, 0, 124, 0, PI2); g.fill(); g.restore(); for (i = 0; i < 9; i++) el(g, -90 + r() * 140, 142 + r() * 18, 1.3, 1.3, '#ffffff'); }
    ridge(g, p, 6, 590, 64, 0.0055, '#6fa89c', '#d4e6c0', { fog: 640 }); ridge(g, p, 15, 620, 42, 0.009, '#4f8c70', '#a8cc90', { fog: 660, tree: 3 }); city(g, 31, p.x0, p.x1, 648, 10, 60, '#90aabc', '#e8f6ff', { den: 0.34 }); hanbit(g, -204, 654, 262, { c: ['#6f8aa6', '#d8e2ea', '#ffffff'], win: '#5aa0c8', beacon: '#ff6a5a' }); expo(g, 160, 652, 330, { dark: '#6f8aa0', leg: 18, lit: '#ffffff' });
    water(p, 664, ['#dcf0ee', '#7cc0dc', '#2f7ca4', '#123c50'], ['#ffffff', '#4f9cc0', '#fff4cc'], 5, 0.6); g.fillStyle = lin(g, 0, 790, 0, 980, ['#4f8c54', '#28584a', '#10282e']); g.beginPath(); g.moveTo(p.x0, 780); g.quadraticCurveTo(-180, 848, 0, 852); g.quadraticCurveTo(190, 848, p.x1, 772); g.lineTo(p.x1, p.y1); g.lineTo(p.x0, p.y1); g.closePath(); g.fill(); reeds(p, 806, '#2f6a48', '#e8cc94', 9, 130);
    [[70, 330, 11], [104, 318, 9], [36, 344, 8]].forEach(function (q) { bird(g, q[0], q[1], q[2], '#ffffff'); }); p.end(0.32, '#0a2430'); p.mist(600, 130, '#ffffff', 0.32, 44);
  },
  burn: function (p, L) {      // 산들이 도망친 길 (27화): 타들어 가는 산길과 길잡이 돌. 층 green: 재 밑에서 풀이 올라온 뒤
    var g = p.g, i, r = rnd(18), k = !!L.green; p.fill(k ? [[0, '#2f3c80'], [0.22, '#6a68ac'], [0.42, '#d89c9c'], [0.54, '#ffe0a8'], [0.62, '#8ca070'], [1, '#121e20']] : [[0, '#160a1c'], [0.2, '#4a1628'], [0.4, '#b03a2c'], [0.53, '#ff9440'], [0.6, '#ffd070'], [0.66, '#5a2a2c'], [1, '#12080e']]);
    p.soft(function (g) { glow(g, -60, 600, 540, k ? '#ffeab8' : '#ff9a40', 0.8, 220); [[p.x0 - 40, 90, 190], [0, p.x1 + 40, 300]].forEach(function (q, n) { bank(g, n + 31, q[0], q[1], q[2], 120, 28, k ? ['#5a5490', '#c08ca0', '#ffe0b8'] : ['#1a0c18', '#5a2024', '#c84c30'], [0, 0.6], 0.75); }); }, 0.42);
    [[540, 110, 0.0052], [610, 90, 0.0064], [680, 70, 0.0078]].forEach(function (q, n) { ridge(g, p, 71 + n, q[0], q[1], q[2], k ? ['#8a82a8', '#6f8c80', '#4f7a58'][n] : ['#7a2c2c', '#54202a', '#341624'][n], k ? ['#f0c8a8', '#b8bc90', '#7ca068'][n] : ['#ff8a48', '#b8482c', '#6a2828'][n], { fog: q[0] + 120, tree: k ? n * 4 : 0, rim: k ? 0 : A('#ffb060', 0.6 - n * 0.1) });
      if (!k) for (i = 0; i < 15; i++) { var x = lerp(p.x0, p.x1, (i + r()) / 15); flame(g, x, ridgeAt(71 + n, q[0], q[1], q[2], x) + 6, -0.15 + r() * 0.3, 20 + n * 14 + r() * 26, 8 + n * 4, r()); } });
    if (k) runner(g, -250, 690, 0.42, { c: '#5c9460', n: 3, dir: -1, run: 0, trees: 40, hi: '#ffe0a0', house: 1 });
    g.fillStyle = lin(g, 0, 730, 0, 1000, k ? ['#6a9458', '#33583c', '#101c1c'] : ['#4a1e22', '#26101a', '#0e060c']); g.beginPath(); g.moveTo(p.x0, 730); g.quadraticCurveTo(-120, 716, 40, 734); g.quadraticCurveTo(220, 748, p.x1, 724); g.lineTo(p.x1, p.y1); g.lineTo(p.x0, p.y1); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(-90, p.y1); g.bezierCurveTo(-150, 920, 170, 860, 70, 790); g.bezierCurveTo(30, 760, -40, 756, -8, 732); g.lineTo(8, 732); g.bezierCurveTo(-8, 756, 90, 756, 124, 790); g.bezierCurveTo(230, 870, -10, 930, 130, p.y1); g.closePath(); g.fillStyle = lin(g, 0, 732, 0, 1000, k ? ['#ffe8b8', '#b89870', '#2c2820'] : ['#ffb060', '#8a4030', '#1c0c12']); g.fill();
    [[-196, 802, 1], [206, 778, 0.74], [-112, 752, 0.5]].forEach(function (q, n) { g.save(); g.translate(q[0], q[1]); g.scale(q[2], q[2]); part(g, function (g) { blob(g, [-24, 4, -26, -48, -14, -76, 12, -80, 26, -46, 24, 4]); }, k ? '#a09c90' : '#6a4c4c', { sd: 10, hl: 3, ln: 3 }); line(g, [-9, -48, 9, -52], k ? '#5a5850' : '#2c1820', 3.4); line(g, [-9, -34, 11, -36], k ? '#5a5850' : '#2c1820', 3.4); g.restore(); });
    if (k) for (i = 0; i < 90; i++) { var gx = lerp(p.x0, p.x1, r()), gy = 760 + r() * 150; line(g, [gx, gy, gx + (r() - 0.5) * 8, gy - 8 - r() * 12], ['#9cc870', '#7cb060', '#d0e090'][i % 3], 2); } else { [[-290, 830, 60], [270, 850, 70], [330, 770, 44], [-330, 760, 40], [150, 742, 24]].forEach(function (q) { glow(g, q[0], q[1], q[2] * 2.2, '#ff8030', 0.6); [-0.3, 0, 0.3].forEach(function (a) { flame(g, q[0] + a * q[2], q[1], a, q[2] * (1.2 + r() * 0.5), q[2] * 0.4, r()); }); }); }
    p.end(k ? 0.4 : 0.5, k ? '#101a1c' : '#0c0408'); if (!k) p.live('s6-rise', p.x0, 200, p.W, 640, function (g) { g.globalCompositeOperation = 'lighter'; for (var i = 0; i < 60; i++) { var x = lerp(p.x0, p.x1, r()), y = 220 + r() * 600; el(g, x, y, 1 + r() * 2, 1.4 + r() * 3, i % 2 ? '#ffb050' : '#ff7038'); } }); else p.mist(640, 120, '#fff0d0', 0.35, 44);
  },
  icesea: function (p, L) {      // 선 채로 얼어붙은 바다 (28화): 산보다 높은 파도와 그 속의 고래. 층 melt: 파도가 갈라져 지나간 뒤
    var g = p.g, i, r = rnd(19), k = !!L.melt; p.fill(k ? [[0, '#28579c'], [0.24, '#5c9ccc'], [0.44, '#bfe0e4'], [0.54, '#fff2d0'], [0.6, '#7cb4c4'], [1, '#0a2236']] : [[0, '#122450'], [0.24, '#31608f'], [0.44, '#86b8cc'], [0.55, '#dcf0ec'], [0.62, '#6fa0b8'], [1, '#0a1a30']]);
    p.soft(function (g) { glow(g, 130, 560, 420, k ? '#fff4cc' : '#e8fbff', 0.6, 240); bank(g, 21, p.x0 - 40, p.x1 + 40, 210, 110, 30, k ? ['#7cacd0', '#e0f0f4', '#ffffff'] : ['#24406c', '#5c88a8', '#b8d8e0'], [0.2, 0.5], 0.6); }, 0.42);
    ridge(g, p, 81, 620, 80, 0.006, '#6f9cb8', '#e0f0f0', { fog: 680, rim: 'rgba(255,255,255,.7)' });
    if (!k) { p.cut(function (g) {      // 왼쪽에서 솟아 오른쪽으로 말린 파도
        var W = [p.x0 - 40, 780, p.x0 - 40, 330, -250, 210, -130, 150, 20, 168, 92, 250, 60, 318, 18, 262, -46, 268, -84, 350, -70, 480, 0, 610, 110, 700, 170, 780]; blob(g, W, lin(g, -200, 150, 40, 780, ['#f4ffff', '#a8dcec', '#4f9cc4', '#23587f'])); sm_(g, W); g.save(); g.clip();
        for (i = 0; i < 34; i++) { var x = lerp(p.x0, 130, r()), y = 190 + r() * 560; curve(g, [x, y, x + 30 + r() * 40, y - 60 - r() * 60, x + 60 + r() * 50, y - 80 - r() * 90], ['rgba(255,255,255,.5)', 'rgba(20,70,120,.3)', 'rgba(190,240,255,.5)'][i % 3], 1.6 + r() * 4); }
        g.save(); g.translate(-214, 500); g.rotate(-0.24); g.globalAlpha = 0.62; blob(g, [-96, 6, -70, -34, 0, -46, 62, -28, 90, 4, 60, 34, -10, 42, -70, 34], '#1c4468'); blob(g, [84, 2, 122, -34, 134, -18, 116, 4, 134, 30, 118, 38], '#1c4468'); g.globalAlpha = 0.8; el(g, -66, -10, 4.4, 4.4, '#e8fbff'); el(g, -84, 12, 9, 13, '#0c2438'); g.restore();
        g.restore(); [[-200, 178], [-120, 150], [-40, 152], [30, 176], [84, 226], [80, 300], [48, 316]].forEach(function (q) { for (i = 0; i < 7; i++) el(g, q[0] + (r() - 0.5) * 60, q[1] + (r() - 0.5) * 30, 5 + r() * 12, 5 + r() * 11, i % 2 ? '#ffffff' : '#d4f2fa'); }); for (i = 0; i < 9; i++) { var ix = -90 + i * 19, iy = 262 + Math.abs(i - 5) * 5; pfill(g, [ix - 5, iy, ix + 5, iy, ix, iy + 24 + r() * 34], '#e4faff'); }
      }, { box: [p.x0 - 60, 100, 260 - p.x0, 720] });
      g.fillStyle = lin(g, 0, 700, 0, 980, ['#d8f0f4', '#6fa4c0', '#0a1c30']); g.beginPath(); g.moveTo(p.x0, 742); g.quadraticCurveTo(0, 706, p.x1, 736); g.lineTo(p.x1, p.y1); g.lineTo(p.x0, p.y1); g.closePath(); g.fill(); for (i = 0; i < 26; i++) { var cx = lerp(p.x0, p.x1, r()), cy = 748 + r() * 180; line(g, [cx, cy, cx + 20 + r() * 40, cy + (r() - 0.5) * 16, cx + 50 + r() * 60, cy + (r() - 0.5) * 26], i % 2 ? 'rgba(255,255,255,.55)' : 'rgba(30,80,120,.35)', 1.6); }
      [[232, 742, 62], [292, 756, 92], [344, 744, 70]].forEach(function (q, n) { pfill(g, [q[0] - 22, q[1], q[0] - 8, q[1] - q[2], q[0] + 6, q[1] - q[2] * 0.7, q[0] + 24, q[1]], n % 2 ? '#c4ecf6' : '#9cd0e4'); pfill(g, [q[0] - 8, q[1] - q[2], q[0] + 6, q[1] - q[2] * 0.7, q[0] + 2, q[1], q[0] - 6, q[1]], '#f0fdff'); }); }
    else { water(p, 676, ['#e4f4ec', '#7cc4d4', '#2f7c9c', '#0a2236'], ['#ffffff', '#4f9cb4', '#fff2cc'], 19, 0.65); [-1, 1].forEach(function (s) {      // 줄 맞춰 마을 양옆으로 지나가는 물벽 둘
      p.cut(function (g) { g.save(); g.scale(s, 1); [[150, 560, 0], [112, 640, 1]].forEach(function (q) { var x0 = q[0], y0 = q[1], W = [x0, 700 + q[2] * 60, x0 + 14, y0 + 60, x0 + 30, y0 + 6, x0 - 18, y0 - 14, x0 + 10, y0 - 44, x0 + 74, y0 - 52, x0 + 170, y0 - 20, x0 + 330, y0 + 4, 900, y0 + 10, 900, 790]; blob(g, W, lin(g, 0, y0 - 50, 0, 780, ['#f0fdff', '#8fd0e4', '#3f90b4', '#1f5c80'])); sm_(g, W); g.save(); g.clip();
        for (var n = 0; n < 26; n++) { var x = x0 + r() * 300, y = y0 - 20 + r() * 150; curve(g, [x, y + 40, x + 14, y, x + 50, y - 26], ['rgba(255,255,255,.5)', 'rgba(20,90,130,.28)'][n % 2], 1.6 + r() * 3); } g.restore(); for (n = 0; n < 26; n++) el(g, x0 - 16 + r() * 110, y0 - 34 - Math.sin(n / 26 * PI) * 16 + r() * 16, 4 + r() * 9, 4 + r() * 8, n % 3 ? '#ffffff' : '#d4f2fa'); for (n = 0; n < 18; n++) el(g, x0 - 8 + r() * 70, 704 + q[2] * 60 + r() * 12, 8 + r() * 12, 3 + r() * 4, '#f4feff'); }); g.restore(); }, { box: s < 0 ? [p.x0 - 60, 460, 70 - p.x0, 370] : [-10, 460, p.x1 + 70, 370] }); }); boat(g, 8, 762, 0.9, 0.02, '#8a5a3c'); }
    p.end(0.42, '#06182c'); if (!k) snow(p, 60, 19); p.mist(620, 130, '#ffffff', 0.4, 42);
  },
  sunland: function (p, L) {      // 해를 삼킨 용의 나라 (29화). 층 night: 해가 빠지고 처음 온 밤
    var g = p.g, i, r = rnd(20), k = !!L.night; p.fill(k ? [[0, '#0a1034'], [0.24, '#222a68'], [0.44, '#5a5494'], [0.55, '#b88ca4'], [0.62, '#3c3460'], [1, '#0a0a1c']] : [[0, '#c85a34'], [0.2, '#f08c40'], [0.42, '#ffc868'], [0.54, '#fff0b0'], [0.62, '#d89850'], [1, '#2a1418']]);
    if (k) p.stars(170, 8, 520, 2.1); p.soft(function (g) { glow(g, 30, 560, 520, k ? '#8c84d0' : '#fff0a0', k ? 0.35 : 0.85, 260); bank(g, 21, p.x0 - 40, 0, 230, 90, 20, k ? ['#1c2050', '#3c3c78', '#7c74a8'] : ['#d87840', '#ffb868', '#fff0c0'], [0.4, 0.4], 0.55); bank(g, 22, 60, p.x1 + 40, 330, 80, 18, k ? ['#1c2050', '#3c3c78', '#7c74a8'] : ['#d87840', '#ffb868', '#fff0c0'], [-0.4, 0.4], 0.55); }, 0.42);
    ridge(g, p, 91, 610, 70, 0.006, k ? '#403c74' : '#d08848', k ? '#7c70a0' : '#ffe0a0', { fog: 680 });
    p.cut(function (g) {      // 산만 한 용: 뱃속의 해
      var c = k ? '#3a3058' : '#a8402c', d = k ? '#241c40' : '#6a2420'; curve(g, [230, 676, 330, 640, 372, 540, 330, 470], c, 34); pfill(g, [330, 486, 296, 440, 344, 452, 372, 430, 362, 484], c);
      blob(g, [-150, 700, -170, 590, -96, 470, 30, 420, 160, 450, 250, 560, 252, 700], lin(g, 0, 420, 0, 700, [k ? '#4a3e70' : '#c85434', c, d])); for (i = 0; i < 9; i++) { var t = i / 8, x = -120 + t * 340, y = 520 - Math.sin(0.35 + t * 2.4) * 100; pfill(g, [x - 16, y + 12, x + 4, y - 34, x + 20, y + 10], d); }
      blob(g, [-128, 560, -190, 500, -236, 470, -300, 486, -330, 530, -300, 556, -236, 560, -190, 600, -130, 640], c); pfill(g, [-236, 474, -214, 424, -204, 482], d); pfill(g, [-262, 474, -256, 430, -236, 474], d); if (k) curve(g, [-282, 506, -272, 512, -262, 506], '#e8d8f0', 3.4); else { el(g, -272, 506, 8, 9, '#ffe070'); el(g, -274, 507, 3.4, 7, '#2a0c10'); } el(g, -318, 524, 3.4, 2.6, d); curve(g, [-326, 542, -290, 548, -256, 540], d, 3.6);
      [[-90, 700], [170, 704]].forEach(function (q) { blob(g, [q[0] - 34, q[1] + 6, q[0] - 24, q[1] - 40, q[0] + 24, q[1] - 40, q[0] + 38, q[1] + 6], d); }); if (!k) { g.fillStyle = rad(g, 50, 580, 122, ['#ffffff', '#fff2a0', [0.62, '#ffb040'], [1, 'rgba(255,120,40,0)']]); el(g, 50, 580, 122, 112); g.fill(); [-60, -20, 20, 60].forEach(function (u) { curve(g, [50 + u, 486, 50 + u * 1.35, 580, 50 + u, 672], 'rgba(150,50,30,.42)', 5); }); }
    }, { box: [-370, 380, 800, 350] }); if (!k) p.glow(50, 580, 260, '#ffd060', 0.75);
    ridge(g, p, 93, 720, 40, 0.005, k ? '#3a3560' : '#c07a40', k ? '#1c1a38' : '#5a2c24', { fog: 900 }); g.fillStyle = lin(g, 0, 780, 0, 1000, k ? ['#262448', '#0a0a1c'] : ['#7a3c28', '#2a1418']); g.fillRect(p.x0, 800, p.W, p.y1 - 800);
    [[-240, 760, 0.9], [-200, 772, 0.7], [262, 766, 0.8]].forEach(function (q) { part(g, function (g) { g.beginPath(); g.rect(q[0] - 24 * q[2], q[1] - 40 * q[2], 48 * q[2], 42 * q[2]); }, k ? '#4a4470' : '#e0a868', { sd: 6, ln: 2 }); pfill(g, [q[0] - 32 * q[2], q[1] - 38 * q[2], q[0], q[1] - 70 * q[2], q[0] + 32 * q[2], q[1] - 38 * q[2]], k ? '#2c2850' : '#a04c34'); if (!k) { g.fillStyle = '#5a2c24'; g.fillRect(q[0] - 7 * q[2], q[1] - 24 * q[2], 14 * q[2], 24 * q[2]); } });
    p.end(0.42, k ? '#060614' : '#240c10'); p.mist(640, 120, k ? '#a8a0d8' : '#fff0c0', 0.34, 44); if (k) p.twinkle(10, 8, 460);
  },
  flood: function (p, L) {      // 천 년째 강이 솟는 마을 (30화). 층 lit: 창이 하나씩 켜진 뒤
    var g = p.g, i, r = rnd(21), k = !!L.lit; p.fill([[0, '#141048'], [0.24, '#30307c'], [0.44, '#6a5cac'], [0.55, k ? '#ffb898' : '#b890b8'], [0.61, k ? '#ffdca8' : '#8c88b0'], [1, '#081026']]); p.soft(function (g) { glow(g, 0, 640, 520, k ? '#ffc890' : '#b8b0e0', 0.6, 190); glow(g, 0, 60, 380, '#9fe0ff', 0.5, 200); [[p.x0 - 40, -90, 200], [90, p.x1 + 40, 260]].forEach(function (q, n) { bank(g, n + 41, q[0], q[1], q[2], 110, 24, ['#241c5c', '#5c4c94', '#b8a0cc'], [0, 0.6], 0.7); }); }, 0.42);
    ridge(g, p, 6, 610, 70, 0.0055, '#4a4088', '#a890b8', { fog: 680 }); var top = Math.min(p.y0 - 40, -215), a = [[0, 740, 230], [4, 650, 150], [-6, 530, 104], [8, 390, 112], [0, 240, 160], [0, 90, 260], [0, top, 460]];
    p.cut(function (g) { waterBody(g, a, lin(g, 0, 740, 0, top, ['#2f7cb0', '#2a84b8', '#6fc4e4', '#d8f8ff'])); waterBody(g, a); g.clip(); flow(g, a, 3, 60, ['#0c4a80', '#1f86b4'], 7, 0.45, 0.3); flow(g, a, 4, 110, ['#8fe8f8', '#d8ffff', '#5fcbe4', '#ffffff'], 3, 0.7, 0.24); }, { a: 0.92 }); for (i = 0; i < 60; i++) { g.globalAlpha = 0.35 + r() * 0.5; el(g, (r() - 0.5) * 330, 700 + r() * 60, 3 + r() * 12, 2 + r() * 6, '#e8fbff'); } g.globalAlpha = 1;
    // 등 뒤의 마을: 빨래까지 보송하다
    [[-1, 0], [1, 1]].forEach(function (q) { var s = q[0]; g.fillStyle = lin(g, 0, 690, 0, 840, ['#4a5c70', '#1c2440']); g.beginPath(); g.moveTo(s * 900, 690); g.lineTo(s * 220, 706); g.quadraticCurveTo(s * 130, 730, s * 120, 776); g.lineTo(s * 900, 800); g.closePath(); g.fill();
      [[196, 726, 0.72], [262, 716, 0.95], [338, 722, 1.1], [430, 716, 1]].forEach(function (b, n) { var x = s * b[0], y = b[1], z = b[2]; part(g, function (g) { g.beginPath(); g.rect(x - 28 * z, y - 46 * z, 56 * z, 48 * z); }, n % 2 ? '#8c84a4' : '#a0909c', { sd: 8, hl: 2, ln: 2 }); pfill(g, [x - 38 * z, y - 43 * z, x - 16 * z, y - 74 * z, x + 16 * z, y - 74 * z, x + 38 * z, y - 43 * z], n % 2 ? '#3f4a78' : '#6a4460'); g.fillStyle = k ? '#ffe090' : '#2c2c50'; g.fillRect(x - 17 * z, y - 31 * z, 13 * z, 14 * z); g.fillRect(x + 5 * z, y - 31 * z, 13 * z, 14 * z); if (k) glow(g, x, y - 24 * z, 54 * z, '#ffc870', 0.6); });
      line(g, [s * 214, 672, s * 250, 680, s * 292, 668], '#d8d0e4', 1.6); ['#f4f0fa', '#e8a0a8', '#a0c8e8', '#f4e0a0'].forEach(function (c, n) { g.fillStyle = c; var x = s * (222 + n * 17); g.fillRect(x - 5, 675, 11, 17); }); });
    water(p, 764, ['#6fa8c8', '#2f6a9c', '#143a68', '#081026'], ['#d8f4ff', '#1c4c80', k ? '#ffd8a0' : '#a8c0e0'], 21, 0.6); if (k) for (i = 0; i < 26; i++) { var s = i % 2 ? 1 : -1; g.globalAlpha = 0.5; el(g, s * (190 + r() * 180), 770 + r() * 100, 12 + r() * 18, 1.8, '#ffd890'); } g.globalAlpha = 1; p.end(0.46, '#050a1e'); p.mist(690, 110, '#d8e8ff', 0.4, 40);
  },
  home: function (p) {      // 여는 장면: 한낮의 전민동 (열두 시 십 분, 점심때). 하늘에는 막 간 금이 하나
    var g = p.g, i, r = rnd(14); p.fill([[0, '#1d5aa8'], [0.26, '#3c86cc'], [0.44, '#7db6dc'], [0.55, '#cfe2dc'], [0.6, '#f4e6c4'], [0.63, '#7c9c84'], [1, '#16302c']]); p.soft(function (g) { glow(g, 150, 120, 300, '#fffbe0', 0.75); [[p.x0 - 40, -70, 330, 66], [60, p.x1 + 40, 400, 74], [-260, 40, 470, 40]].forEach(function (q, n) { bank(g, n + 21, q[0], q[1], q[2], q[3], 18, ['#6f9cc8', '#cfe2f0', '#ffffff'], [0.3, -0.4], 0.5); }); }, 0.42); el(g, 150, 116, 30, 30, '#fffdf0');
    [[[-300, 150, -214, 190, -168, 176, -96, 232, -30, 214, 34, 262], 5], [[-168, 176, -150, 132, -108, 108], 3], [[-96, 232, -112, 282, -86, 316], 3], [[-30, 214, 0, 176, -8, 150], 2.4]].forEach(function (q) { line(g, q[0], 'rgba(20,40,90,.55)', q[1] + 3); line(g, q[0], '#eef8ff', q[1]); }); p.glow(-100, 210, 200, '#ffffff', 0.35, 90);
    ridge(g, p, 60, 600, 56, 0.006, '#5f9a86', '#d4e2b8', { fog: 650 }); ridge(g, p, 15, 632, 36, 0.009, '#4c8464', '#a4c88c', { fog: 670, tree: 3 }); city(g, 81, p.x0, p.x1, 660, 24, 104, '#8fa8bc', '#dff0f8', { den: 0.4, w0: 24, w1: 46 }); hanbit(g, -228, 664, 230, { c: ['#4a6078', '#b8c8d0', '#ffffff'], win: '#4a90b8', beacon: '#ff5a4a' });
    g.fillStyle = lin(g, 0, 660, 0, 960, ['#7aa06c', '#3f6a4c', '#16302c']); g.fillRect(p.x0, 664, p.W, p.y1 - 664); for (i = 0; i < 7; i++) { var x = -330 + i * 110, h = 74 + (i * 37 % 50); part(g, function (g) { g.beginPath(); g.rect(x - 46, 740 - h, 92, h); }, ['#e8dcc0', '#dcc4a8', '#c8d4d0'][i % 3], { sd: 10, hl: 2, ln: 0 }); pfill(g, [x - 56, 742 - h, x - 36, 712 - h, x + 36, 712 - h, x + 56, 742 - h], ['#b0563c', '#3f6a86', '#7a5a48'][i % 3]); g.fillStyle = '#5a88a0'; g.fillRect(x - 32, 754 - h, 22, 20); if (i % 2) g.fillRect(x + 8, 754 - h, 22, 20); g.fillStyle = 'rgba(255,255,255,.6)'; g.fillRect(x - 32, 754 - h, 22, 3); } hill(p, 780, ['#3f6a4c', '#122420'], 34, 22); [[-250, 800], [30, 810], [280, 796]].forEach(function (q) { lamp(g, q[0], q[1], 96, '#1f3a38'); }); p.end(0.4); p.mist(620, 120, '#ffffff', 0.22, 46);
  },
  last: function (p) {      // 엔딩: 아침 해가 든 전민동과 갑천
    var g = p.g, i, r = rnd(15); p.fill([[0, '#4a94dc'], [0.22, '#94ccf0'], [0.42, '#ffeccc'], [0.54, '#fff8dc'], [0.6, '#b8d8b8'], [1, '#24485c']]); p.soft(function (g) { glow(g, 90, 420, 460, '#fffbe0', 0.9); [[p.x0 - 40, -60, 240], [80, p.x1 + 40, 170], [-200, 200, 380]].forEach(function (q, n) { bank(g, n + 21, q[0], q[1], q[2], 80, 18, ['#b8d4ec', '#f0f4f8', '#ffffff'], [0.3, -0.3], 0.5); }); }, 0.42); ridge(g, p, 6, 590, 60, 0.0055, '#94bcc8', '#f4f0d0', { fog: 640 }); ridge(g, p, 15, 620, 44, 0.009, '#6aa090', '#c8dcb0', { fog: 660, tree: 3 }); city(g, 31, p.x0, p.x1, 650, 10, 60, '#a8b8c8', '#ffffff', { den: 0.3 }); hanbit(g, -190, 656, 280, { c: ['#7a94b0', '#dce4ea', '#ffffff'], win: '#5aa0c8', beacon: '#ff6a5a' }); expo(g, 176, 654, 340, { dark: '#7a94a8', leg: 18, lit: '#ffffff' }); water(p, 668, ['#e8f4e8', '#8cc8dc', '#3f88a8', '#1c4458'], ['#ffffff', '#5aa0c0', '#fff4cc'], 5, 0.6); g.fillStyle = lin(g, 0, 790, 0, 1000, ['#5f9c5c', '#2f6450', '#16343c']); g.beginPath(); g.moveTo(p.x0, 780); g.quadraticCurveTo(-180, 846, 0, 850); g.quadraticCurveTo(190, 846, p.x1, 772); g.lineTo(p.x1, p.y1); g.lineTo(p.x0, p.y1); g.closePath(); g.fill(); reeds(p, 806, '#3f7a4c', '#f0d8a0', 9, 120); for (i = 0; i < 30; i++) el(g, lerp(p.x0, p.x1, r()), 830 + r() * 60, 4, 4, ['#ffe06a', '#ff9aa0', '#ffffff'][i % 3]); [[-60, 300, 12], [-20, 286, 10], [16, 306, 9]].forEach(function (q) { bird(g, q[0], q[1], q[2], '#ffffff'); }); p.end(0.24, '#0c2a3c'); p.mist(590, 140, '#ffffff', 0.4, 44);
  }
};
Object.keys(LAND).forEach(function (k) { S6['land_' + k] = LAND[k]; });

// ───────── 걸기 ─────────
var PICK = [], KEEP = 6, LAST = null;
function norm(L) { var o = {}; if (typeof L === 'string') L.split(/[\s,]+/).forEach(function (k) { if (k) o[k] = 1; }); else if (L) Object.keys(L).forEach(function (k) { if (L[k] !== false && L[k] != null) o[k] = L[k]; }); return o; }
function sceneKey(key, layer) { var L = norm(layer); return key + '|' + Object.keys(L).sort().map(function (k) { return k + '=' + JSON.stringify(L[k]); }).join('&'); }
DS.scenePic = function (key, layer, o) {
  var f = S6[key]; if (!f) return null; o = o || {};
  var w = Math.max(40, Math.round(o.w || 390)), h = Math.max(40, Math.round(o.h || 844)), dpr = o.dpr || Math.min(2, Math.max(1, globalThis.devicePixelRatio || 1)), id = sceneKey(key, layer) + '|' + w + 'x' + h + '@' + dpr, i;
  while (w * h * dpr * dpr > 1.05e6 && dpr > 0.7) dpr *= 0.94;      // 큰 화면: 넓이에 맞춰 촘촘함을 덜어 그리는 시간을 묶는다
  if (!o.fresh) for (i = 0; i < PICK.length; i++) if (PICK[i].id === id) { var hit = PICK.splice(i, 1)[0]; PICK.push(hit); return hit.el; }
  var t0 = performance.now(), p = new Paper(w, h, dpr, /^land_/.test(key)); p.el.dataset.scene = key; f(p, norm(layer)); DS.sceneMs = p.el._ms = performance.now() - t0;
  if (!o.fresh) { PICK.push({ id: id, el: p.el }); if (PICK.length > KEEP) PICK.shift(); }
  return p.el;
};
// 그림 한 장을 화폭 하나로 눌러 편다 (서막은 제 화폭에 그린다). 별은 따로 떼어 자리와 그림 두 장(켜짐, 꺼짐)으로 돌려준다. 층 old = 이천 년 전 (도시와 탑과 다리가 없다)
DS.sceneFlat = function (key, layer, o) {
  var e = DS.scenePic(key, layer, { w: o.w, h: o.h, dpr: o.dpr, fresh: 1 }); if (!e) return null;
  var b = e.querySelector('.s6-c'), c = cv(b.width, b.height), g = c.getContext('2d'), st = [[], []];
  function box(q) { return ['left', 'top', 'width', 'height'].map(function (k) { return parseFloat(q.style[k]) / 100; }); }
  e.querySelectorAll('canvas').forEach(function (q) { if (q.closest('.s6-star')) return; if (q.classList.contains('s6-c')) { g.drawImage(q, 0, 0, c.width, c.height); return; } var r = box(q); if (!r.some(isNaN)) g.drawImage(q, r[0] * c.width, r[1] * c.height, r[2] * c.width, r[3] * c.height); });
  e.querySelectorAll('.s6-star').forEach(function (q) { var r = box(q), k = q.querySelectorAll('canvas'); st[+q.dataset.row][+q.dataset.i] = { x: (r[0] + r[2] / 2) * o.w, y: (r[1] + r[3] / 2) * o.h, d: r[2] * o.w, off: k[0], on: k[1], col: q.style.getPropertyValue('--c').trim() }; });
  return { pic: c, stars: st };
};
function still(e) { return !!(e.closest('.dr-still,.still') || (DS.ui && DS.ui.calm && DS.ui.calm()) || (DS.G && DS.G.quiet)); }
// 그림을 HTML 글로도 걸 수 있게 하는 이름표: <s6-pic k="열쇠" l="{층}">. 붙는 순간 제 크기를 재서 그리고, 바로 앞에 걸렸던 그림 위로 스르르 겹친다
if (globalThis.customElements && !customElements.get('s6-pic')) customElements.define('s6-pic', class extends HTMLElement {
  connectedCallback() { var me = this; me.on = true; queueMicrotask(function () { me.paint(0); }); if (globalThis.ResizeObserver && !me.ro) { me.ro = new ResizeObserver(function () { clearTimeout(me.rt); me.rt = setTimeout(function () { if (me.on && me.sz && (Math.abs(me.sz[0] - me.clientWidth) > 2 || Math.abs(me.sz[1] - me.clientHeight) > 2)) me.paint(0, 1); }, 160); }); me.ro.observe(me); } }
  disconnectedCallback() { this.on = false; if (this.ro) { this.ro.disconnect(); this.ro = null; } if (this.pic) LAST = { el: this.pic, k: this.getAttribute('k'), sz: this.sz, at: performance.now(), by: this.par }; }
  paint(n, again) {
    var me = this, k = me.getAttribute('k'), L = {}, w = me.clientWidth, h = me.clientHeight, old = !again && LAST && performance.now() - LAST.at < 400 && LAST.by === me.parentNode ? LAST : null, el;
    if (!me.on) return; if (!w || !h) { if (n < 60) requestAnimationFrame(function () { me.paint(n + 1, again); }); return; }
    try { L = JSON.parse(me.getAttribute('l') || '{}'); } catch (x) { L = {}; } me.sz = [w, h]; me.par = me.parentNode; LAST = null;
    if (old && k === 'starsTwenty' && old.k === k && old.sz && old.sz[0] === w && old.sz[1] === h) {      // 별 그림이 이어질 때는 다시 그리지 않고 별만 켜고 끈다
      var q = starSets(norm(L)); PICK = PICK.filter(function (z) { return z.el !== old.el; }); me.textContent = ''; me.appendChild(me.pic = old.el); old.el.classList.remove('s6-in'); DS.starsTwenty(old.el).set(q[0], q[1]); return; }
    try { el = DS.scenePic(k, L, { w: w, h: h }); } catch (x) { if (DS.DEBUG) throw x; return; } if (!el) return;
    me.pic = el; me.textContent = ''; el.classList.remove('s6-in');
    if (old && old.el !== el && !still(me)) { var u = old.el; u.classList.remove('s6-in'); me.appendChild(u); setTimeout(function () { if (u.parentNode === me && me.pic !== u) u.remove(); }, 900); }
    me.appendChild(el); if (!still(me) && (!old || old.el !== el)) { void el.offsetWidth; el.classList.add('s6-in'); }
  }
});
function tag(k) { return function (L) { var o = norm(L); return '<s6-pic k="' + k + '" l="' + JSON.stringify(o).replace(/&/g, '&amp;').replace(/"/g, '&quot;') + '"></s6-pic>'; }; }
DS.PIC = DS.PIC || {};
Object.keys(S6).forEach(function (k) { DS.PIC[k] = tag(k); });
// 갈림길을 고르는 창: 그 화의 큰 그림을 빌려 건다
[['choice_3', 'giantWalk', {}], ['choice_13', 'sandTower', { sunset: 1 }], ['choice_24', 'skyWorlds', { road: 1 }]].forEach(function (q) { if (!DS.PIC[q[0]]) DS.PIC[q[0]] = function () { return tag(q[1])(q[2]); }; });
// 이야기 창이 열리면 앞으로 나올 그림을 한가할 때 미리 그려 둔다 (줄을 넘길 때 멈칫하지 않게)
function idle(fn, ms) { setTimeout(function () { if (globalThis.requestIdleCallback) requestIdleCallback(fn, { timeout: 1500 }); else fn(); }, ms || 0); }
DS.sceneWarm = function (lines, host) {
  var seen = {}, q = []; [].concat(lines || []).forEach(function (l) { if (!l || typeof l !== 'object' || !S6[l.pic]) return; var id = sceneKey(l.pic, l.layer); if (seen[id] || (l.pic === 'starsTwenty' && seen.star)) return; seen[id] = 1; if (l.pic === 'starsTwenty') seen.star = 1; q.push([l.pic, l.layer]); });
  q = q.slice(0, KEEP - 1); (function go() { var n = q.shift(), e = host && host.isConnected ? host : document.getElementById('app'); if (!n || !e || !e.clientWidth || (host && !host.isConnected)) return; try { DS.scenePic(n[0], n[1], { w: e.clientWidth, h: e.clientHeight }); } catch (x) {} idle(go, 350); })();
};
var D0 = DS.dramaStage; if (D0) DS.dramaStage = function (lines) { var st = D0.apply(this, arguments); if (st && st.bg && !(DS.G && DS.G.quiet)) idle(function () { if (st.bg.isConnected) DS.sceneWarm(lines, st.bg); }, 900); return st; };
idle(base, 4000);
})();
