





var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
DS.SKFX = DS.SKFX || {};
var X = DS.skfx = {};


X.BUDGET = {
  1: { dur: 0.5, parts: 14, shapes: 8,  light: [16, 0.40], shake: 0,    stop: 0,    flash: 0,    wash: 0,    decal: 0, ghost: 0, dim: 0, streak: 0,  snd: 1 },
  2: { dur: 0.9, parts: 28, shapes: 14, light: [22, 0.50], shake: 0.12, stop: 0.03, flash: 0.04, wash: 0,    decal: 1, ghost: 0, dim: 0, streak: 0,  snd: 2 },
  3: { dur: 1.4, parts: 48, shapes: 22, light: [28, 0.60], shake: 0.22, stop: 0.05, flash: 0.06, wash: 0.05, decal: 2, ghost: 2, dim: 0, streak: 0,  snd: 3 },
  4: { dur: 2.0, parts: 70, shapes: 30, light: [36, 0.75], shake: 0.32, stop: 0.07, flash: 0.08, wash: 0.08, decal: 3, ghost: 3, dim: 1, streak: 6,  snd: 4 },
  5: { dur: 2.8, parts: 96, shapes: 40, light: [44, 0.85], shake: 0.45, stop: 0.09, flash: 0.10, wash: 0.10, decal: 4, ghost: 5, dim: 1, streak: 12, snd: 5 },
  6: { dur: 3.6, parts: 130, shapes: 52, light: [58, 0.95], shake: 0.6, stop: 0.13, flash: 0.15, wash: 0.15, decal: 5, ghost: 7, dim: 1, streak: 18, snd: 5 }      // 2.28.3: 11단 필살기 (삼합기 4단계보다 크다)
};
X.CAP = { fx: 80, big: 130, q: 96, rings: 64, lines: 56 };      // 온 화면의 상한 (big = 2초 넘는 큰 장면까지 친 끝 상한: 끝의 장면이 먼저 버려지지 않게): 새 그림 조각 · 기다리는 안무 · 고리 · 선 (알갱이 240 · 모양 48 은 view.js)
X.stat = { runs: {}, err: 0, fx: 0, parts: 0, shapes: 0, rings: 0, lines: 0, q: 0, over: 0 };      // 시험이 읽는다 (tools/t_skfx.js): 돈 횟수 · 오류 · 가장 많았던 때의 수
var tierC = {};

X.tierOf = function (id) {
  if (tierC[id]) return tierC[id];
  var S = DS.SKILLS[id], F = DS.SKFX[id], t = 1, lo = 99, c, L, i;
  if (!S) return 1;
  if (F && F.tier) t = F.tier;
  else if (S.asc) t = S.ult ? 6 : 5;      // 2.28.3: 11단 기술 · 필살기
  else if (S.asx) t = Math.max(4, X.tierOf(S.asx));      // 2.28.3: 11단이 기술로 쓰는 필살기 — 필살기 그대로의 크기
  else if (/^ux_/.test(id)) t = 5; else if (S.ult) t = 4; else if (S.rise) t = 3;
  else {
    for (c in DS.CLASSES) { if (DS.CLASSES[c].master) continue; L = DS.CLASSES[c].skills || []; for (i = 0; i < L.length; i++) if (L[i][0] === id && L[i][1] < lo) lo = L[i][1]; }
    t = lo <= 3 ? 1 : lo <= 7 ? 2 : 1;
  }
  return (tierC[id] = t);
};

X.DEFS = {};
X.def = function (id, patch) {
  var S = DS.SKILLS[id], k; if (!S) return null;
  if (!X.DEFS[id]) X.DEFS[id] = { was: JSON.parse(JSON.stringify(S)) };
  for (k in patch) { if (patch[k] === null) delete S[k]; else S[k] = patch[k]; }
  return S;
};
X.reg = function (id, spec) { DS.SKFX[id] = typeof spec === 'function' ? { cast: spec } : spec; tierC[id] = 0; return DS.SKFX[id]; };

X.PAL = {};

X.KINDS = {};
X.kind = function (name, spec) { if (!name || !spec || typeof spec.draw !== 'function') return false; X.KINDS[name] = spec; return true; };

X.sound = function (name, fn, lvl) { return !!(DS.Audio && DS.Audio.def && DS.Audio.def(name, fn, lvl)); };

var VP = DS.View && DS.View.prototype; if (!VP) return;
var VX = DS.VX || {}, pxLine = VX.pxLine;
function hs(i, s) { var x = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453; return x - Math.floor(x); }      // 차례와 씨앗으로 정해지는 0~1 (프레임마다 같은 값)
function env(f, a, b) { return f < a ? f / a : f > 1 - b ? (1 - f) / b : 1; }      // 들어오고(a) 나가는(b) 세기
function ease(f) { return 1 - (1 - f) * (1 - f); }
X.hs = hs; X.env = env; X.ease = ease;
var DASH = [3.2, 2.2], NODASH = [];
function SM() { return !!(VX.sm && VX.sm()); }      // 2.15.0: 새 그림 모드 — 점 고리는 매끈한 한 획, 채운 타원은 한 번의 fill (view.js 의 구운 그림과 같은 결)
function ellDots(g, cx, cy, rx, ry, n, w, ph, dash) {
  if (SM()) { if (rx < 0.3 || ry < 0.2) return; if (!dash && VX.thin && VX.thin(g, cx, cy, rx, ry, w * 0.8)) return; g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, 6.2832); g.lineWidth = w * 0.8; g.strokeStyle = g.fillStyle; if (dash) { g.setLineDash(DASH); g.lineDashOffset = -(ph || 0) * rx; } g.stroke(); if (dash) g.setLineDash(NODASH); return; }
  for (var i = 0; i < n; i++) { var a = i / n * 6.2832 + (ph || 0); g.fillRect(Math.round(cx + Math.cos(a) * rx - w / 2), Math.round(cy + Math.sin(a) * ry - w / 2), w, w); } }
function discRows(g, cx, cy, rx, ry) {
  if (SM()) { if (rx < 0.3) return; g.beginPath(); g.ellipse(cx, cy, rx, Math.max(0.5, ry), 0, 0, 6.2832); g.fill(); return; }
  ry = Math.max(1, Math.round(ry)); for (var y = -ry; y <= ry; y++) { var w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y * y) / (ry * ry + 0.5)))); if (w > 0) g.fillRect(Math.round(cx - w), Math.round(cy + y), w * 2, 1); } }

var KITE = [5, 7, 7, 7, 7, 7, 5, 5, 3, 3, 1], TOWER = [5, 7, 7, 7, 7, 7, 7, 7, 7, 5];
function drawShield(g, x, y, s, c, c2, tower, edge) {
  var R = tower ? TOWER : KITE, n = R.length, i, w, top = Math.round(y - n * s / 2), a0 = g.globalAlpha;
  x = Math.round(x);
  g.fillStyle = edge || '#1b1626';
  for (i = 0; i < n; i++) { w = R[i] * s; g.fillRect(x - w / 2 - 1, top + i * s - (i === 0 ? 1 : 0), w + 2, s + (i === 0 || i === n - 1 ? 1 : 0)); }
  g.fillStyle = c;
  for (i = 0; i < n; i++) { w = R[i] * s; g.fillRect(x - w / 2, top + i * s, w, s); }
  g.fillStyle = c2 || '#ffffff';
  g.fillRect(x - s / 2, top + s, s, (n - 3) * s); g.fillRect(x - 2.5 * s, top + 3 * s, 5 * s, s);      // 십자 띠
  g.globalAlpha = a0 * 0.55; g.fillStyle = '#ffffff'; g.fillRect(x - R[1] * s / 2, top + s, s, (tower ? 7 : 4) * s); g.globalAlpha = a0;      // 왼쪽 빛
}
X.drawShield = drawShield;

var RUNE = [[1, 1, 1, 0, 1, 0, 1, 0, 1], [1, 0, 1, 1, 1, 1, 0, 1, 0], [0, 1, 0, 1, 0, 1, 1, 1, 1], [1, 1, 0, 0, 1, 1, 1, 0, 1]];
function drawRune(g, x, y, k, s) { var R = RUNE[(k | 0) % 4], i; s = s || 1; x = Math.round(x); y = Math.round(y); for (i = 0; i < 9; i++) if (R[i]) g.fillRect(x + ((i % 3) - 1) * s - (s >> 1), y + (((i / 3) | 0) - 1) * s - (s >> 1), s, s); }

function mkCrack(r, n, sd) {
  var out = [], xs = [], ys = [], as = [], i, k, len, nx, ny;
  for (i = 0; i < n; i++) { xs.push(0); ys.push(0); as.push(i / n * 6.2832 + hs(i, sd) * 0.8); }
  for (k = 0; k < 3; k++) for (i = 0; i < n; i++) {
    len = r / 3 * (0.65 + hs(i * 7 + k, sd) * 0.7); as[i] += (hs(i * 13 + k, sd) - 0.5) * 1.0;
    nx = xs[i] + Math.cos(as[i]) * len; ny = ys[i] + Math.sin(as[i]) * len * 0.5; out.push(xs[i], ys[i], nx, ny); xs[i] = nx; ys[i] = ny;
  }
  return out;
}

function mkZap(x0, y0, x1, y1, jit, n) {
  var out = [x0, y0], dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1, px = -dy / L, py = dx / L, i, q, j;
  n = n || Math.max(3, Math.min(8, Math.round(L / 9)));
  for (i = 1; i < n; i++) { q = i / n; j = (i % 2 ? 1 : -1) * jit * (0.4 + Math.random() * 0.8); out.push(x0 + dx * q + px * j, y0 + dy * q + py * j); }
  out.push(x1, y1); return out;
}
X.mkZap = mkZap;


function Ctx(V, e, S, u, v, tier) {
  var B = X.BUDGET[tier] || X.BUDGET[1], T = e.tiles || [];

  this.id = S.asx || e.sk;
  this.V = V; this.e = e; this.S = DS.SKILLS[this.id]; this.u = u; this.v = v; this.tier = tier; this.B = B; this.qid = e.qid || 0;
  this.lite = !!V.lite; this.calm = !!V.calmN; this.pk = this.lite && !(V.fxK < 1) ? 0.5 : 1;      // 가볍게: 알갱이 절반 (설정의 「가볍게」는 V.burst 가 이미 줄인다)
  this.pn = 0; this.sn = 0; this.dn = 0; this.gn = 0; this.t0 = V.gclk || 0; this.i = 0; this.ids = null;
  this.ux = v ? v.x : e.from ? e.from[0] : 0; this.uy = v ? v.y : e.from ? e.from[1] : 0;
  this.ally = !!u && u.side === 'ally'; this.on = !!u && V.onScreen(this.ux, this.uy);
  this.mine = this.ally && u.role === 'cmd';
  this.setTiles(T);
}
var CP = Ctx.prototype;
CP.setTiles = function (T) {
  var i, sx = 0, sy = 0, n = T ? T.length : 0, dx, dy, d;
  this.tiles = T || [];
  for (i = 0; i < n; i++) { sx += T[i][0]; sy += T[i][1]; }
  this.cx = n ? sx / n : this.ux; this.cy = n ? sy / n : this.uy;
  dx = this.cx - this.ux; dy = this.cy - this.uy; d = Math.sqrt(dx * dx + dy * dy);
  if (d < 0.01) { dx = this.u && this.u.face < 0 ? -1 : 1; dy = 0; d = 1; this.dist = 0; } else this.dist = d;
  this.dx = dx / d; this.dy = dy / d; this.ang = Math.atan2(dy, dx);
  return this;
};

CP.at = function (t, fn) {
  var V = this.V; t = Math.min(t, this.B.dur * 2 + 1);
  if (t <= 0) { try { fn(this); } catch (x) { skErr(x, this.id); } return this; }
  if (V.skq.length < X.CAP.q) V.skq.push({ T: (V.gclk || 0) + t, fn: fn, c: this }); else X.stat.over++;
  return this;
};
CP.ok = function () { if (this.sn >= this.B.shapes) { X.stat.over++; return false; } this.sn++; return true; };
CP.vis = function (x, y) { return this.V.onScreen(x, y); };
CP.burst = function (x, y, cols, n, o) {
  if (!this.V.onScreen(x, y)) return this;
  n = Math.min(Math.ceil(n * this.pk), this.B.parts - this.pn); if (n <= 0) return this;
  var start = this.V.parts.length;
  this.pn += n; this.V.burst(x, y, cols, n, o);
  if (DS.ultfx && n > 1) DS.ultfx.gift(this, start);
  return this;
};

CP.spray = function (x, y, cols, n, ang, spread, o) {
  var V = this.V, pool, p, i, a, sp; o = o || {};
  if (!V.onScreen(x, y)) return this;
  n = Math.min(Math.ceil(n * this.pk * (V.fxK < 1 ? V.fxK : 1)), this.B.parts - this.pn, 240 - V.parts.length); if (n <= 0) return this;
  var start = V.parts.length;
  this.pn += n; pool = V.pfree || (V.pfree = []);
  for (i = 0; i < n; i++) {
    a = ang + (Math.random() - 0.5) * 2 * spread; sp = (o.spd || 40) * (0.5 + Math.random() * 0.8); p = pool.length ? pool.pop() : {};
    p.x = x * 16 + 8 + (Math.random() - 0.5) * (o.spread || 6); p.y = y * 16 + 8 + (Math.random() - 0.5) * (o.spread || 6);
    p.vx = Math.cos(a) * sp; p.vy = Math.sin(a) * sp * 0.8 - (o.up || 0); p.g = o.grav == null ? 30 : o.grav;
    p.life = (o.life || 0.45) * (0.6 + Math.random() * 0.6); p.t = 0; p.c = cols[i % cols.length]; p.s = o.size || (Math.random() < 0.4 ? 2 : 1);
    p.k = VX.pkind ? VX.pkind(p.c, o, i, V.lite ? 999 : V.parts.length) : 0;      // 2.15.0: 알갱이의 모양 (view.js)
    V.parts.push(p);
  }
  if (DS.ultfx && n > 1) DS.ultfx.gift(this, start);
  return this;
};
CP.ring = function (x, y, r, col, o) {
  var V = this.V; o = o || {};
  if (!V.onScreen(x, y) || V.rings.length >= X.CAP.rings || !this.ok()) return this;
  V.rings.push({ x: x, y: y, t: -(o.d || 0), dur: o.dur || 0.4, c: col, r: r, w: o.w || 1, inv: !!o.inv, rise: !!o.rise }); return this;
};
CP.shape = function (o) { if (this.V.onScreen(o.x, o.y) && this.ok()) this.V.shape(o); return this; };      // view.js 의 옛 모양 (slash · thrust · impact · bolt · pillar · flame · sigil · soul)
CP.line = function (x0, y0, x1, y1, col, o) {
  var V = this.V; o = o || {};
  if (V.lines.length >= X.CAP.lines || !(V.onScreen(x0, y0) || V.onScreen(x1, y1)) || !this.ok()) return this;
  V.lines.push({ x0: x0 * 16 + 8, y0: y0 * 16 + 6, x1: x1 * 16 + 8, y1: y1 * 16 + 6, c: col, life: o.dur || 0.2, t: 0, w: o.w || 1, zig: !!o.zig }); return this;
};




var TAIL = X.TAIL = { keep: 2, hold: 0.8, out: 0.4, max: 7 }, RULE = /stOf|\.sim\b|sk2S|sk2F|K\.has|\.buffs|_w[A-Z]|\.zn\b|onGallop|hgT\(|sjLive/, ruleC = {};
function ruled(k) { var q = ruleC[k], K0; if (q != null) return q; K0 = X.KINDS[k]; return (ruleC[k] = !K0 || K0.keep || RULE.test(String(K0.src || K0.draw).replace(/\w+\.sim\s*&&\s*\w+\.sim\.result|\.sim\.result/g, '')) ? 1 : 0) === 1; }

function marks(c, o) { var T = c.S.beats || [0], z = T[T.length - 1], L = (c.S.eff || []).concat(c.S.wx || []), i, d; for (i = 0; i < L.length; i++) { d = L[i].dur || (L[i].ds && L[i].ds.dur) || 0; if (d && (Math.abs(o.dur - d) < 1.2 || Math.abs(o.dur - z - d) < 1.2)) return true; } return false; }
function tail(c, o) { return !!(c.S && c.S.sk2 && !c.zoned && (o.tid == null || o.dur >= 2.2 && !marks(c, o)) && !o.ids && !o.end && !o.keep && !o.uid && !(o.dur > TAIL.max) && !ruled(o.k)); }
VP.skTail = function (d) {
  var L = this.skfx, i, p, C = [], K = [], now = this.gclk || 0, old, n = 0;
  for (i = 0; i < L.length; i++) { p = L[i]; if (p._k && p.t >= 0 && p.dur >= 1.2 && K.indexOf(p._k) < 0) K.push(p._k); }
  this._skSh = Math.max(0, Math.min(1, (this._skSh || 0) + (K.length >= SHADE.from ? d : -d) / SHADE.io));
  for (i = 0; i < L.length; i++) { p = L[i]; if (p._o != null) p._o += d; else if (p._c && p.t >= 0 && p.dur >= 2.2 && p._c.doneT != null && !p._c.gone && C.indexOf(p._c) < 0) C.push(p._c); }
  if (C.length <= TAIL.keep) return;
  C.sort(function (a, b) { return a.doneT - b.doneT; });
  for (n = 0; C.length - n > TAIL.keep; n++) { old = C[n]; if (!old.over || now - old.doneT < TAIL.hold) break; old.gone = 1; X.stat.tail = (X.stat.tail || 0) + 1; for (i = 0; i < L.length; i++) { p = L[i]; if (p._c === old && p._o == null && p.dur - p.t > TAIL.out) p._o = 0; } }
};

VP.skFade = function (g, c, layer) {
  var L = this.skfx, i, p, a = 0, cv, q; if (!g.getTransform || !g.canvas) return;
  for (i = 0; i < L.length; i++) { p = L[i]; if (p._c !== c || !(p._o > 0) || p.L !== layer || p.t < 0) continue;
    if (!q) { a = 1 - p._o / TAIL.out; if (a <= 0) return; cv = this._skOut || (this._skOut = document.createElement('canvas')); if (cv.width !== g.canvas.width || cv.height !== g.canvas.height) { cv.width = g.canvas.width; cv.height = g.canvas.height; } q = cv.getContext('2d'); q.setTransform(1, 0, 0, 1, 0, 0); q.globalAlpha = 1; q.globalCompositeOperation = 'source-over'; q.clearRect(0, 0, cv.width, cv.height); }
    q.save(); q.setTransform(g.getTransform()); drawSk(q, p, p.t / p.dur, this.time, this); q.restore(); }
  if (!q) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = a; g.globalCompositeOperation = 'source-over'; g.drawImage(cv, 0, 0); g.restore();
};

var SHADE = X.SHADE = { from: 3, io: 0.3, a: 0.5, c: '#141826' }, shadeC;
VP.skShade = function (g) {
  var z = this._skSh || 0, id, w, cv, q, gr; if (!(z > 0)) return;
  if (!shadeC) { cv = shadeC = document.createElement('canvas'); cv.width = cv.height = 48; q = cv.getContext('2d'); gr = q.createRadialGradient(24, 24, 0, 24, 24, 24); gr.addColorStop(0, SHADE.c); gr.addColorStop(0.6, SHADE.c + 'e0'); gr.addColorStop(1, SHADE.c + '00'); q.fillStyle = gr; q.fillRect(0, 0, 48, 48); }
  g.save(); g.globalAlpha = SHADE.a * z; for (id in this.vu) { w = this.vu[id]; if (!w || w.gone || w.dying >= 0 || !w.u || w.u.dead || w.u.veil || !this.onScreen(w.x, w.y)) continue; g.drawImage(shadeC, w.x * 16 - 5, w.y * 16 - 11, 26, 33); } g.restore();
};
var DECAL = { stain: 1, crack: 1 }, LAYER = { sigil: 0, shock: 0, crack: 0, stain: 0, shadow: 0, ghost: 0, streak: 2 };

CP.fx = function (k, o) {
  var V = this.V; o = o || {}; o.k = k;
  if (DECAL[k]) { if (this.dn >= (this.lite ? Math.min(1, this.B.decal) : this.B.decal)) return null; }
  if (o.x != null && !V.onScreen(o.x, o.y) && !(o.x1 != null && V.onScreen(o.x1, o.y1))) return null;
  if (o.x == null && o.x0 != null && !V.onScreen(o.x0, o.y0) && !V.onScreen(o.x1, o.y1)) return null;
  if (V.skfx.length >= ((o.dur || 0) >= 2 ? X.CAP.big : X.CAP.fx)) { X.stat.over++; return null; }
  if (this.gone && (o.dur || 0) >= 1.2 && tail(this, o)) return null;      // 이미 걷은 시전이 늦게 거는 여운
  if (!this.ok()) return null;
  if (DECAL[k]) this.dn++;
  o.t = -(o.d || 0); o.dur = o.dur || 0.4; o.L = o.L != null ? o.L : (LAYER[k] != null ? LAYER[k] : X.KINDS[k] && X.KINDS[k].L != null ? X.KINDS[k].L : 1); o.sd = o.sd != null ? o.sd : (V.skfx.length * 7 + (o.x || 0) * 3 + (o.y || 0)) % 97;
  if (this.S && this.S.sk2 && (k === 'arc' || k === 'crack' || k === 'impact' || k === 'uf_slit' || k === 'uf_scar')) o.sk2Hit = true;
  if (k === 'crack') o.seg = mkCrack(o.r || 14, o.n || 5, o.sd);
  if (k === 'zap' && !o.pts) { o.pts = mkZap(o.x0 * 16 + 8, o.y0 * 16 + 6 - (o.h0 || 0), o.x1 * 16 + 8, o.y1 * 16 + 6 - (o.h1 || 0), o.jit == null ? 4 : o.jit, o.segs); if (o.fork && !this.lite) { var m = (o.pts.length >> 2) << 1; o.fk = mkZap(o.pts[m], o.pts[m + 1], o.pts[m] + (Math.random() - 0.5) * 22, o.pts[m + 1] + 8 + Math.random() * 10, 3, 3); } }
  if (k === 'zap' && this.calm) o.nf = 1;      // 움직임 줄이기: 깜빡이지 않는 번개
  if (k === 'emit') { var tot = Math.ceil((o.rate || 8) * o.dur) * (o.n || 1); tot = Math.min(tot, this.B.parts - this.pn); if (tot <= 0) { this.sn--; return null; } this.pn += tot; o.left = Math.ceil(tot * this.pk); o.acc = 0; }
  if (o.c2 == null && (k === 'cloud')) o.c2 = '#5a5478';
  if (this.S && this.S.sk2) o._k = this; if (tail(this, o)) o._c = this;
  V.skfx.push(o); return o;
};
CP.light = function (x, y, r, col, a, life) { if (this.V.onScreen(x, y)) this.V.light(x * 16 + 8, y * 16 + 6, Math.min(r, this.B.light[0]), col, Math.min(a, this.B.light[1]), life || 0.4); return this; };

CP.shake = function (a) { a = Math.min(a, this.B.shake); if (a > 0 && this.on && !this.calm) this.V.shake = Math.max(this.V.shake, a); return this; };
CP.stop = function (s) { s = Math.min(s, this.B.stop); if (s > 0 && this.on && this.mine && !this.calm) this.V.hitStop(s); return this; };
CP.flash = function (col, a) { a = Math.min(a, this.B.flash) * (this.calm ? 0.5 : 1); if (a > 0 && this.on) { this.V.flashA = Math.max(this.V.flashA || 0, a); this.V.flashC = col; } return this; };
CP.wash = function (col, a, dur, battleOnly) { a = Math.min(a, this.B.wash) * (this.calm ? 0.5 : 1); if (a > 0 && this.on) this.V.skWash = { c: col, a: a, t: 0, dur: dur || 0.8, battleOnly: battleOnly }; return this; };
CP.dim = function (dur) { if (this.B.dim && this.v && this.on && this.mine) this.V.ultDim = { t: 0, dur: this.calm ? Math.min(0.4, dur || 0.65) : (dur || 0.65), id: this.u.id }; return this; };
CP.streak = function (n, ang, col, dur, al) { n = Math.min(n, this.B.streak); if (n > 0 && this.on && !this.calm && !this.lite) this.fx('streak', { n: n, a: ang, c: col, dur: dur || 0.5, al: al || 0.3 }); return this; };

CP.pose = function (k, dur, amp, dx, dy) {
  var v = this.v; if (!v || (this.calm && (k === 'shake' || k === 'spin'))) return this;
  if (!v.skp) this.V.skPoses.push(v);
  v.skp = { k: k, t: 0, dur: dur || 0.3, amp: amp == null ? 3 : amp, dx: dx == null ? this.dx : dx, dy: dy == null ? this.dy : dy, ox: 0, oy: 0 };
  return this;
};

CP.lunge = function (dx, dy) { if (this.v) this.v.lunge = { dx: dx == null ? this.dx : dx, dy: dy == null ? this.dy : dy, t: 0 }; return this; };
CP.castPose = function (col) { if (this.v) this.v.cast = { t: 0, c: col || '#ffffff' }; return this; };

CP.ghost = function (dx, dy, tint, dur, a) {
  var v = this.v, u = this.u, sp, cv, w;
  if (!v || this.gn >= this.B.ghost || this.lite || (u.fw || 1) > 1 || !DS.spriteCanvas) return this;
  try { sp = DS.unitSprite(u); cv = DS.spriteCanvas(v.dn || sp[0], sp[1], { flip: u.face < 0, tint: tint || null, hd: 1 }); } catch (x) { return this; }
  w = cv.lw || cv.width / 2;
  if (this.fx('ghost', { cv: cv, px: Math.round((v.x + (dx || 0)) * 16 + (16 - w) / 2), py: Math.round((v.y + (dy || 0)) * 16 - 2 + (16 - w)), w: w, x: v.x, y: v.y, dur: dur || 0.3, a: a || 0.5 })) this.gn++;
  return this;
};
CP.sfx = function (name, arg) { if (this.on || this.V.onScreen(this.cx, this.cy)) this.V.sfx(name, arg); return this; };

CP.boom = function (name) { var V = this.V; if (!(this.on || V.onScreen(this.cx, this.cy))) return this; if (V.sfxT[name] && V.time - V.sfxT[name] < 0.07) return this; V.sfxT[name] = V.time; if (DS.Audio && DS.Audio.sk) DS.Audio.sk(name, this.B.snd); return this; };
CP.float = function (x, y, text, col, o) { if (this.V.onScreen(x, y)) this.V.float(x, y, text, col, o); return this; };

CP.each = function (fn, max) {
  var T = this.tiles, n = 0, i, d;
  for (i = 0; i < T.length && n < (max || 13); i++) { if (!this.V.onScreen(T[i][0], T[i][1])) continue; d = Math.abs(T[i][0] - this.cx) + Math.abs(T[i][1] - this.cy); fn.call(this, T[i][0], T[i][1], n++, d); }
  return this;
};

CP.hits = function (fn, max) {
  var ids = this.ids || [], n = 0, i, w;
  for (i = 0; i < ids.length && n < (max || 8); i++) { w = this.V.vu[ids[i]]; if (!w || !this.V.onScreen(w.x, w.y)) continue; fn.call(this, w.x, w.y, n++, w.u); }
  return this;
};

CP.who = function (ally, fn, max) {
  var V = this.V, T = this.tiles, set = {}, i, id, w, n = 0, me = this.u ? this.u.side : 'ally';
  for (i = 0; i < T.length; i++) set[T[i][0] + ',' + T[i][1]] = 1;
  for (id in V.vu) { w = V.vu[id]; if (n >= (max || 8)) break; if (w.dying >= 0 || !w.u || w.u.dead || (w.u.side === me) !== !!ally || w.u.side === 'neutral') continue; if (!set[w.u.x + ',' + w.u.y] || !V.onScreen(w.x, w.y)) continue; fn.call(this, w.x, w.y, n++, w.u); }
  return this;
};

CP.near = function (x, y, r, fn, max) {
  var V = this.V, id, w, n = 0, me = this.u ? this.u.side : 'ally';
  for (id in V.vu) { w = V.vu[id]; if (n >= (max || 6)) break; if (w.dying >= 0 || !w.u || w.u.dead || w.u.side === me || w.u.side === 'neutral') continue; if (Math.abs(w.u.x - x) + Math.abs(w.u.y - y) > r || !V.onScreen(w.x, w.y)) continue; fn.call(this, w.x, w.y, n++, w.u); }
  return this;
};
CP.pos = function (id) { var w = this.V.vu[id]; return w ? [w.x, w.y] : null; };
CP.rnd = function (a) { return (Math.random() - 0.5) * 2 * (a || 1); };
X.Ctx = Ctx;
function skErr(x, id) { X.stat.err++; X.lastErr = id + ': ' + (x && x.message); if (DS.loopErr) DS.loopErr(x, 'skfx:' + id); else if (typeof console !== 'undefined') console.error('skfx ' + id, x); }


VP.skReset = function () { this.wearEpoch = (this.wearEpoch || 0) + 1; this.scenes = []; this.blessings = []; this.skfx = []; this.skq = []; this.skSeq = {}; this.skZone = {}; this.skLast = {}; this.skPoses = []; this.skWash = null; this._skSh = 0; this.gclk = null; this.gdt = 0; };

VP.skClock = function () {
  var s = this.sim, g = s ? s.t + (s.acc || 0) : 0;
  if (!this.skfx) this.skReset();
  if (this.gclk == null || g < this.gclk - 0.2) { this.gdt = 0; this.gclk = g; return; }
  if (g > this.gclk) { this.gdt = Math.min(0.25, g - this.gclk); this.gclk = g; } else this.gdt = 0;
};

VP.skSkill = function (e, v, u) {
  var S = DS.SKILLS[e.sk], F = S && DS.SKFX[S.asx || e.sk], c;
  if (!F || !S || !u) return false;
  c = new Ctx(this, e, S, u, v, X.tierOf(e.sk));
  if (e.qid) this.skSeq[e.qid] = c;
  this.skLast[e.id] = c; c.cn = 0;
  X.stat.runs[e.sk] = (X.stat.runs[e.sk] || 0) + 1;
  try {
    if (F.cast) F.cast(c);
    if (S.wa) X.awakeStart(c);
    if (!e.qid) { c.doneT = this.gclk || 0; c.over = 1; }
    if (!e.qid && F.beat) { var ids = []; c.who(S.side === 'ally' || S.tg === 'ally', function (x, y, k, w) { ids.push(w.id); }, 12); c.ids = ids; F.beat(c, 0, true); }
    if (S.wa && !e.qid) X.awakeEnd(c);
  } catch (x) { skErr(x, e.sk); }
  return true;
};

VP.skChain = function (e) {
  var c = this.skLast && this.skLast[e.id], F = c && DS.SKFX[c.id], a = this.vu[e.a], b = this.vu[e.b];
  if (!c || !F || !F.chain || !a || !b || (this.gclk || 0) - c.t0 > 0.6) return false;
  try { F.chain(c, [a.x, a.y], [b.x, b.y], c.cn++); } catch (x) { skErr(x, c.id); }
  return true;
};

VP.skEv = function (e, v, u) {
  var c, F, S, Z;
  if (!this.skfx) this.skReset();
  switch (e.t) {
    case 'mark':
      this.tele['q' + e.qid] = { tiles: e.tiles, dur: e.dur, t: 0, side: e.side };      // 예고 칸은 옛 약속 그대로 (적 = 붉게 · 우리 = 푸르게)
      c = this.skSeq[e.qid]; F = c && DS.SKFX[c.id];
      if (c && F && F.mark) { try { F.mark(c, e); } catch (x) { skErr(x, e.sk); } }
      if (e.side === 'enemy' || !c) this.sfx('warn');
      break;
    case 'ultPulse':

      c = this.skSeq[e.qid]; F = c && DS.SKFX[c.id];
      if (F && F.pulse) { c.ids = e.ids; try { F.pulse(c, e); } catch (x) { skErr(x, e.sk); } }
      break;
    case 'beat':
      if (e.i === 0) delete this.tele['q' + e.qid];
      c = this.skSeq[e.qid]; F = c && DS.SKFX[c.id]; S = DS.SKILLS[e.sk];
      if (c && F) {
        c.t0 = this.gclk || 0; c.i = e.i; c.ids = e.ids; c.cn = 0;
        if (c.v) { c.ux = c.v.x; c.uy = c.v.y; }
        c.setTiles(e.tiles); if (e.last) c.doneT = this.gclk || 0;
        try {
          if (F.beat) F.beat(c, e.i, e.last);
          if (e.last && S.wa) X.awakeEnd(c);
        } catch (x) { skErr(x, e.sk); }
      }
      else if (S && (e.i > 0 || S.fall)) { this.fx(S.fx, e.tiles, e.from); if (S.grand) this.grandFx(e.tiles, e.from, S); }      // 제 연출이 없는 여러 박자 기술: 박자마다 공용 연출
      break;
    case 'seqEnd':
      delete this.tele['q' + e.qid]; c = this.skSeq[e.qid]; F = c && DS.SKFX[c.id];
      if (c && e.cancel && c.S.wa) X.awakeEnd(c,true);
      if (c && e.cancel && F && F.cancel) { try { F.cancel(c); } catch (x) { skErr(x, e.sk); } }
      if (c) c.over = 1;
      delete this.skSeq[e.qid];
      break;
    case 'zone':
      S = DS.SKILLS[e.sk]; if (!S) break; F = DS.SKFX[S.asx || e.sk];
      c = new Ctx(this, e, S, u, v, X.tierOf(e.sk)); c.B = X.BUDGET[1]; c.zoned = 1;      // 자리: 깔릴 때 T1 예산 · 맥박마다 T2 까지 · 다할 때 T3 까지 (기술 단계가 낮으면 그 단계)
      this.skZone[e.zid] = { c: c, k: e.k, pulse: 0, edge: null };
      if (F && F.zone) { try { F.zone(c, e); } catch (x) { skErr(x, e.sk); } }
      break;
    case 'zoneTick':
      Z = this.skZone[e.zid]; if (!Z) break;
      Z.pulse = 1; c = Z.c; if (!c) break; c.B = X.BUDGET[Math.min(2, c.tier)]; c.pn = 0; c.sn = 0; c.dn = 0; c.ids = e.ids; c.i = e.n; c.t0 = this.gclk || 0; F = DS.SKFX[c.id];
      if (F && F.zoneTick) { try { F.zoneTick(c, e); } catch (x) { skErr(x, c.id); } }
      break;
    case 'zoneEnd':
      Z = this.skZone[e.zid]; if (!Z) break;
      c = Z.c; if (!c) { delete this.skZone[e.zid]; break; } c.B = X.BUDGET[Math.min(3, c.tier)]; c.pn = 0; c.sn = 0; c.dn = 0; F = DS.SKFX[c.id];
      if (F && F.zoneEnd && !e.cancel) { try { F.zoneEnd(c, e); } catch (x) { skErr(x, c.id); } }
      delete this.skZone[e.zid];
      break;
  }
};

VP.skFrame = function (fdt) {
  var q = this.skq, i, n = 0, it, now = this.gclk || 0, d = fdt > 0 ? this.gdt : 0, L = this.skfx, p, st = X.stat, v, s, f, k;
  if (!L) { this.skReset(); return; }
  if (DS.direction) DS.direction.tick(this,d);
  if (this.sim && this.sim.result && !this.skOver) { this.skOver = true; for (k in this.tele) if (k.charAt(0) === 'q') delete this.tele[k]; } else if (this.sim && !this.sim.result) this.skOver = false;      // 판이 끝나면 남은 예고 표시를 지운다 (연무장은 끝난 뒤 틱이 돌지 않는다)
  for (i = 0; i < q.length; i++) { it = q[i]; if (it.T <= now + 1e-6) { try { it.fn(it.c); } catch (x) { skErr(x, it.c.id); } } else q[n++] = it; }
  q.length = n;
  this.skTail(d);
  n = 0;
  for (i = 0; i < L.length; i++) {
    p = L[i]; p.t += d; if (p._o >= TAIL.out) continue;
    if (p.t >= p.dur) { if (p.end) { try { p.end.call(this, p); } catch (x) { skErr(x, 'end:' + p.k); } } continue; }
    if (p.k === 'emit' && p.t > 0 && p.left > 0) { p.acc += d * (p.rate || 8); while (p.acc >= 1 && p.left > 0) { p.acc -= 1; k = Math.min(p.left, p.n || 1); p.left -= k; this.burst(p.x + (Math.random() - 0.5) * (p.sp || 0), p.y + (Math.random() - 0.5) * (p.sp || 0) * 0.6, p.cols, k, p.o); } }
    L[n++] = p;
  }
  L.length = n;
  if (this.skWash) { this.skWash.t += d; if (this.skWash.t >= this.skWash.dur) this.skWash = null; }
  n = 0;
  for (i = 0; i < this.skPoses.length; i++) {
    v = this.skPoses[i]; s = v.skp; if (!s) continue;
    s.t += d; f = s.t / s.dur;
    if (this.skOver || f >= 1 || v.dying >= 0) { v.skp = null; continue; }
    s.ox = 0; s.oy = 0;
    switch (s.k) {
      case 'back': k = f < 0.55 ? -Math.sin(f / 0.55 * 1.5708) : f < 0.7 ? -1 + (f - 0.55) / 0.15 * 2.3 : 1.3 * (1 - (f - 0.7) / 0.3); s.ox = s.dx * k * s.amp; s.oy = s.dy * k * s.amp; break;
      case 'hop': s.oy = -s.amp * 4 * f * (1 - f) * (f < 0.6 ? 1 : 1.2); s.ox = s.dx * Math.sin(f * 3.1416) * 1.5; break;
      case 'sink': s.oy = Math.sin(f * 3.1416) * s.amp * 0.5; break;
      case 'rise': s.oy = -s.amp * env(f, 0.25, 0.25); break;
      case 'shake': s.ox = Math.sin(s.t * 70) * s.amp * (1 - f); break;
      case 'spin': s.ox = Math.cos(f * 12.566) * s.amp * (1 - f * 0.5); s.oy = Math.sin(f * 12.566) * s.amp * 0.4; break;
    }
    this.skPoses[n++] = v;
  }
  this.skPoses.length = n;
  if (L.length > st.fx) st.fx = L.length; if (this.parts.length > st.parts) st.parts = this.parts.length; if (this.shapes.length > st.shapes) st.shapes = this.shapes.length;
  if (this.rings.length > st.rings) st.rings = this.rings.length; if (this.lines.length > st.lines) st.lines = this.lines.length; if (q.length > st.q) st.q = q.length;
};


var ZC = { fire: ['255,120,40', '#ffd75e', '#ff6a2a'], frost: ['150,215,255', '#ffffff', '#9fe8ec'], storm: ['196,180,255', '#ffffff', '#c9a8ff'], ward: ['120,180,255', '#ffffff', '#9fd0ff'],
  wall: ['150,190,240', '#ffffff', '#cfe3ff'], gold: ['255,220,120', '#fff6d0', '#f6cf57'], poison: ['120,200,60', '#d6ff8a', '#7ab83a'], dark: ['140,80,200', '#e0c8ff', '#7446ad'], water: ['110,176,230', '#d6fbff', '#6fb0e6'], wind: ['220,235,240', '#ffffff', '#cdd5e3'] };
X.ZC = ZC;
VP.skZones = function (g) {
  var zn = this.sim && this.sim.zn, t = this.time, i, k, Z, C, VZ, a, T, q, px, py, e, set, j, lite = this.lite, ph;
  if (!zn || !zn.length) return;
  for (i = 0; i < zn.length; i++) {
    Z = zn[i]; C = ZC[Z.k] || ZC.fire; VZ = this.skZone[Z.id] || (this.skZone[Z.id] = { c: null, k: Z.k, pulse: 0, edge: null }); T = Z.tiles;
    a = Math.max(0, Math.min(1, Z.el / 0.3, (Z.dur - Z.el) / 0.5));
    if (!VZ.edge) { set = {}; VZ.edge = []; for (k = 0; k < T.length; k++) set[T[k][0] + ',' + T[k][1]] = 1; for (k = 0; k < T.length; k++) { q = T[k]; VZ.edge.push((set[q[0] + ',' + (q[1] - 1)] ? 0 : 1) | (set[q[0] + ',' + (q[1] + 1)] ? 0 : 2) | (set[(q[0] - 1) + ',' + q[1]] ? 0 : 4) | (set[(q[0] + 1) + ',' + q[1]] ? 0 : 8)); } }
    if (VZ.pulse > 0) VZ.pulse = Math.max(0, VZ.pulse - (this.gdt || 0) * 3);
    for (k = 0; k < T.length; k++) {
      q = T[k]; if (!this.onScreen(q[0], q[1])) continue;
      px = q[0] * 16; py = q[1] * 16; e = VZ.edge[k];
      g.fillStyle = 'rgba(' + C[0] + ',' + ((0.1 + 0.04 * Math.sin(t * 3 + q[0] + q[1]) + 0.14 * VZ.pulse) * a).toFixed(3) + ')'; g.fillRect(px, py, 16, 16);
      if (e) { g.fillStyle = 'rgba(' + (Z.side === 'enemy' && Z.to !== 'ally' ? '255,90,90' : C[0]) + ',' + (0.55 * a).toFixed(3) + ')'; if (e & 1) g.fillRect(px, py, 16, 1); if (e & 2) g.fillRect(px, py + 15, 16, 1); if (e & 4) g.fillRect(px, py, 1, 16); if (e & 8) g.fillRect(px + 15, py, 1, 16); }
      if (lite) continue;
      for (j = 0; j < 2; j++) { ph = (t * (Z.k === 'frost' ? 0.5 : 1.1) + j * 0.5 + (q[0] * 7 + q[1] * 3) * 0.13) % 1; g.globalAlpha = a * (1 - ph) * 0.9; g.fillStyle = j ? C[1] : C[2]; g.fillRect(px + 3 + ((j * 5 + q[0] * 3 + q[1]) % 10), py + 13 - ph * (Z.k === 'frost' ? 5 : 10), 1, 1); }
      g.globalAlpha = 1;
    }
  }
};









X.kind('impact', { L: 1, draw: function (g, p, f, time, V, x, y) {
  if (!p.sk2Hit || V.calmN || V.lite || V.fxK < 1 || (V.sim && V.sim.result)) return;
  var t = p.tid != null && V.vu && V.vu[p.tid], n = p.n || 8, r = p.r || 20, dir = p.a || 0;
  if (t && !t.gone) { x = t.x * 16 + 8; y = t.y * 16 + 5; }
  var go = 0.36 + 0.64 * ease(Math.min(1, f * 1.65)), tail = 0.24 + 0.76 * ease(f);
  var j, i, a, dx, dy, d, w, h, b, s, u = Math.min(2.05, r * 0.071) * (1 - f * f);
  g.save(); g.translate(x, y); g.rotate(dir); g.globalAlpha = Math.min(0.89, (1 - f) * 1.95);
  for (j = 0; j < 2; j++) {
    g.beginPath();
    for (i = 0; i < n; i++) {
      a = (i + 0.57 * (hs(i, p.sd) - 0.5)) * 6.2832 / n;
      dx = Math.cos(a); dy = Math.sin(a); d = r * go * (i % 2 ? 0.54 + 0.26 * hs(i + 2, p.sd) : i === 0 ? 1 : 0.78 + 0.22 * hs(i + 7, p.sd));
      w = u * (i % 2 ? 0.62 : 1); b = d * tail; h = b + (d - b) * 0.31; s = j ? -0.12 : 1;
      g.moveTo(dx * d, dy * d); g.lineTo(dx * h - dy * w * s, dy * h + dx * w * s);
      g.lineTo(dx * b, dy * b); g.lineTo(dx * h + dy * w, dy * h - dx * w); g.closePath();
    }
    if (!j) { g.strokeStyle = '#241b32'; g.lineWidth = 0.81 * (1 - f); g.lineJoin = 'bevel'; g.stroke(); }
    g.fillStyle = j ? '#fffde2' : p.c; g.fill();
  }
  g.restore();
} });


function fracture(g, p, f, x, y) {
  var s = p.seg, n = s.length / 12, i, j, k, l, u, v, a, b, path, hot, dx, dy;
  if (!p.fault) {
    path = p.fault = new Path2D(); hot = p.seam = new Path2D();
    for (i = 0; i < n; i++) {
      j = i * 4; l = n * 4;
      u = s[j + 2]; v = s[j + 3]; a = s[j + l + 2]; b = s[j + l + 3];
      dx = -v * 1.6; dy = u; k = (i % 2 ? 1.18 : 1.93) / Math.max(1, Math.sqrt(dx * dx + dy * dy)); dx *= k; dy *= k * 0.7;
      path.moveTo(0, 0); path.lineTo(u * 0.6 + dx, v * 0.6 + dy); path.lineTo(u, v);
      path.lineTo(a + dx * 0.6, b + dy * 0.6); path.lineTo(s[j + l * 2 + 2], s[j + l * 2 + 3]);
      path.lineTo(a - dx * 0.35, b - dy * 0.35); path.lineTo(u - dx * 1.3, v - dy * 1.3); path.closePath();
      if (!(i % 2)) {
        path.moveTo(u, v); path.lineTo(u + dx, v + dy); path.lineTo(u * 1.4 + dx * 4, v * 1.4 + dy * 4); path.closePath();
      }
      hot.moveTo(0, 0); hot.lineTo(u - dx * 0.55, v - dy * 0.55); hot.lineTo(a, b);
    }
  }
  var grow = 0.16 + 0.84 * ease(Math.min(1, f * p.dur / 0.18)), fade = Math.min(1, (1 - f) * 3);
  g.save(); g.translate(x, y); g.scale(grow, grow);
  g.globalAlpha = fade * 0.45; g.fillStyle = '#eac18a'; g.fill(p.fault);
  g.translate(0, -0.75); g.globalAlpha = fade * 0.88; g.fillStyle = '#191624'; g.fill(p.fault);
  if (p.c && f < 0.48) {
    g.globalAlpha = fade * (1 - f / 0.48); g.strokeStyle = p.c; g.lineWidth = 0.95; g.lineJoin = 'bevel'; g.stroke(p.seam);
  }
  g.restore();
}


function bladeArc(g, p, f, x, y, r, tail, head) {
  var start = p.a0 + p.sw * tail, end = p.a0 + p.sw * head, span = end - start, rev = span < 0;
  if (Math.abs(span) < 0.03) return;
  var w = (p.w || 2) * 1.5 * Math.min(1, (1 - f) * 4), steps = Math.ceil(Math.abs(span) * 5) + 3;
  g.save(); g.translate(x, y); g.scale(1, 0.62);
  g.globalAlpha = Math.min(1, (1 - f) * 5);
  g.beginPath(); g.arc(0, 0, r + w * 0.42, start, end, rev);
  for (var j = 1; j <= steps; j++) {
    var t = j / steps, a = end - span * t, b = r + w * (0.42 - Math.min(1, t * 5) * (1 - t) * 1.28);
    g.lineTo(Math.cos(a) * b, Math.sin(a) * b);
  }
  g.closePath(); g.lineJoin = 'bevel'; g.lineWidth = 1.45; g.strokeStyle = '#1c1929'; g.stroke(); g.fillStyle = p.c; g.fill();
  g.beginPath(); g.arc(0, 0, r + w * 0.42, start + span * 0.36, end, rev);
  for (j = 1; j <= steps; j++) {
    t = j / steps; a = end - span * t * 0.64; b = r + w * (0.42 - 0.32 * Math.sin(t * 3.1416));
    g.lineTo(Math.cos(a) * b, Math.sin(a) * b);
  }
  g.fillStyle = '#fffdeb'; g.fill();
  if (w >= 4) {
    g.beginPath(); g.arc(0, 0, Math.max(1, r - w), start + span * 0.54, end - span * 0.12, rev);
    g.lineWidth = 1; g.strokeStyle = p.c2 || p.c; g.stroke();
  }
  g.restore();
}

function arcSm(g, p, cx, cy, r, k, q) {      // 2.15.0 큰 호 (새 그림 모드): 꼬리 k ~ 머리 q
  var a0 = p.a0 + p.sw * k, a1 = p.a0 + p.sw * q, ccw = p.sw < 0, w = p.w || 2, ry = r * 0.62;
  if (Math.abs(a1 - a0) < 0.03) return;
  g.lineCap = 'round'; g.beginPath(); g.ellipse(cx, cy, r, ry, 0, a0, a1, ccw);
  g.globalAlpha = 0.6; g.lineWidth = w + 1.4; g.strokeStyle = '#1b1626'; g.stroke(); g.globalAlpha = 0.92; g.lineWidth = w; g.strokeStyle = p.c; g.stroke();
  if (p.c2 && r > 4) { g.beginPath(); g.ellipse(cx, cy, r - 3, (r - 3) * 0.62, 0, a0 + (a1 - a0) * 0.3, a1, ccw); g.lineWidth = 0.9; g.strokeStyle = p.c2; g.stroke(); }
  g.globalAlpha = 1; g.beginPath(); g.ellipse(cx, cy, r, ry, 0, a0 + (a1 - a0) * 0.75, a1, ccw); g.lineWidth = w + 0.5; g.strokeStyle = '#ffffff'; g.stroke();
}
function drawSk(g, p, f, time, V) {
  var cx = (p.x || 0) * 16 + 8 + (p.ox || 0), cy = (p.y || 0) * 16 + 8 + (p.oy || 0), a, r, n, j, i, w, x, y, q, k, h;
  switch (p.k) {
    case 'sigil':      // r 반지름 · c 빛깔 · c2 룬 빛깔 · sides 안의 별(0 없음) · skip 별 꼭짓점 건너뛰기 · spin 도는 빠르기
      r = (p.r || 16) * (0.5 + 0.5 * Math.min(1, f * 5)); a = env(f, 0.12, 0.3); n = Math.max(16, Math.round(r * 1.5)); q = time * (p.spin || 1.2); w = r >= 13 ? 2 : 1;
      g.globalAlpha = a * 0.35; g.fillStyle = '#1b1626'; ellDots(g, cx, cy + 6, r, r * 0.5, n, w, q);      // 밝은 땅에서도 읽히게 어두운 밑점
      g.globalAlpha = a * 0.95; g.fillStyle = p.c;
      ellDots(g, cx, cy + 5, r, r * 0.5, n, w, q); ellDots(g, cx, cy + 5, r * 0.72, r * 0.36, Math.round(n * 0.6), 1, -q * 1.4, 1);
      if (p.sides && pxLine) { g.globalAlpha = a * 0.6; for (j = 0; j < p.sides; j++) { k = j / p.sides * 6.2832 + q * 0.5; h = (j + (p.skip || 1)) / p.sides * 6.2832 + q * 0.5; pxLine(g, cx + Math.cos(k) * r * 0.72, cy + 5 + Math.sin(k) * r * 0.36, cx + Math.cos(h) * r * 0.72, cy + 5 + Math.sin(h) * r * 0.36, 1); } }
      g.globalAlpha = a; g.fillStyle = p.c2 || '#ffffff'; n = p.runes == null ? (p.sides || 4) : p.runes;
      for (j = 0; j < n; j++) { k = j / n * 6.2832 + q * 0.5; g.fillRect(Math.round(cx + Math.cos(k) * r * 0.86) - 1, Math.round(cy + 5 + Math.sin(k) * r * 0.43) - 1, 2, 2); }
      break;
    case 'shock':      // r0 → r 로 퍼지는 고리 · w 굵기 · dust 먼지 빛깔
      r = (p.r0 || 2) + ((p.r || 20) - (p.r0 || 2)) * ease(f); a = 1 - f * f; n = Math.max(16, Math.round(r * 1.6));
      if (!p.thin) { g.globalAlpha = a * 0.16; g.fillStyle = p.c; discRows(g, cx, cy + 5, r, r * 0.5); }      // 고리 안의 옅은 빛 (밝은 땅에서도 충격파가 읽힌다)
      if (SM()) { g.globalAlpha = a; VX.ring(g, p.c, cx, cy + 5, r, r * 0.5, (p.w || 2) > 1); } else {      // 2.15.0: 구운 고리 한 장 (어두운 테 · 빛깔 · 밝은 안쪽 줄이 한 장에)
      g.globalAlpha = a * 0.4; g.fillStyle = '#1b1626'; ellDots(g, cx, cy + 6, r + 1, (r + 1) * 0.5, n, p.w || 2, 0.2);
      g.globalAlpha = a; g.fillStyle = p.c; ellDots(g, cx, cy + 5, r, r * 0.5, n, p.w || 2, 0.2);
      g.globalAlpha = a * 0.7; g.fillStyle = p.c2 || '#ffffff'; if (r > 5) ellDots(g, cx, cy + 5, r - 2.5, (r - 2.5) * 0.5, Math.round(n * 0.6), 1, 0.5);
      }
      if (p.dust) { g.fillStyle = p.dust; for (j = 0; j < 10; j++) { k = hs(j, p.sd) * 6.2832; q = r - hs(j + 9, p.sd) * 4; g.globalAlpha = a * 0.8; g.fillRect(Math.round(cx + Math.cos(k) * q), Math.round(cy + 5 + Math.sin(k) * q * 0.5 - f * 5 * hs(j + 3, p.sd)), j % 3 ? 1 : 2, j % 3 ? 1 : 2); } }
      break;
    case 'crack':      // r 길이 · n 갈래 · c 달아오른 빛(없으면 검은 금만)
      if (!pxLine) break;
      if (p.sk2Hit && SM() && !V.calmN && !V.lite) { fracture(g, p, f, cx, cy + 5); break; }
      n = p.seg.length >> 2; k = Math.ceil(n * Math.min(1, f * 6)); a = f < 0.75 ? 1 : (1 - f) / 0.25;
      if (p.c && f < 0.5) { g.globalAlpha = a * (1 - f * 2); g.fillStyle = p.c; for (j = 0; j < k; j++) pxLine(g, cx + p.seg[j * 4], cy + 6 + p.seg[j * 4 + 1], cx + p.seg[j * 4 + 2], cy + 6 + p.seg[j * 4 + 3], 1); }
      g.globalAlpha = a * 0.85; g.fillStyle = '#1b1626'; h = n / 3; for (j = 0; j < k; j++) pxLine(g, cx + p.seg[j * 4], cy + 5 + p.seg[j * 4 + 1], cx + p.seg[j * 4 + 2], cy + 5 + p.seg[j * 4 + 3], j < h && (p.r || 14) >= 12 ? 2 : 1);
      break;
    case 'stain':      // r 반지름 · c 바탕 · a 세기 · c2 반짝이는 점 · n 점 수 · grow 번지며 커진다
      r = (p.r || 10) * (p.grow ? Math.min(1, 0.4 + f * 4) : 1); a = (p.a || 0.5) * env(f, 0.04, 0.4);
      g.globalAlpha = a; g.fillStyle = p.c; discRows(g, cx, cy + 5, r, r * 0.5);
      if (p.c2) { g.fillStyle = p.c2; n = p.n || 6; for (j = 0; j < n; j++) { if (Math.sin(time * 5 + j * 1.9 + p.sd) < 0.1) continue; k = hs(j, p.sd) * 6.2832; q = hs(j + 5, p.sd) * r * 0.9; g.globalAlpha = Math.min(1, a * 2); g.fillRect(Math.round(cx + Math.cos(k) * q), Math.round(cy + 5 + Math.sin(k) * q * 0.5), 1, 1); } }
      break;
    case 'shadow': g.globalAlpha = 0.08 + 0.3 * f; g.fillStyle = '#000000'; r = (p.r || 8) * (0.35 + 0.65 * f); discRows(g, cx, cy + 6, r, r * 0.42); break;
    case 'ghost': g.globalAlpha = (p.a || 0.5) * (1 - f); if (p.cv) g.drawImage(p.cv, p.px, p.py, p.w, p.w); break;
    case 'beam':      // (x0,y0)→(x1,y1) 칸 좌표 · w 굵기 · c 겉 · c2 속
      if (!pxLine) break;
      w = Math.max(1, Math.round((p.w || 3) * (1 - f * 0.8))); g.globalAlpha = f < 0.5 ? 1 : (1 - f) / 0.5; g.fillStyle = p.c;
      x = p.x0 * 16 + 8; y = p.y0 * 16 + 6; q = p.x1 * 16 + 8; k = p.y1 * 16 + 6;
      pxLine(g, x, y - (w >> 1), q, k - (w >> 1), w); if (w > 1) { g.fillStyle = p.c2 || '#ffffff'; pxLine(g, x, y - (w >> 1) + 1, q, k - (w >> 1) + 1, Math.max(1, w - 2)); }
      break;
    case 'zap':      // (x0,y0)→(x1,y1) 칸 좌표 · h0 · h1 그 끝의 높이(픽셀 — 하늘에서 치면 h0 = 60) · c 겉빛 · w 굵기 · jit 꺾임 · fork 곁가지
      if (!pxLine) break;
      g.globalAlpha = (f < 0.5 ? 1 : (1 - f) / 0.5) * (!p.nf && Math.floor(f * 8) % 3 === 1 ? 0.5 : 1);
      for (i = 0; i < 2; i++) { g.fillStyle = i ? '#ffffff' : p.c; w = i ? 1 : (p.w || 3); for (j = 2; j < p.pts.length; j += 2) pxLine(g, p.pts[j - 2] - (i ? 0 : 1), p.pts[j - 1], p.pts[j] - (i ? 0 : 1), p.pts[j + 1], w); if (p.fk) for (j = 2; j < p.fk.length; j += 2) pxLine(g, p.fk[j - 2], p.fk[j - 1], p.fk[j], p.fk[j + 1], 1); }
      break;
    case 'orb':      // (x,y)→(x1,y1) 칸 좌표로 날아간다 · h 포물선 높이 · head: ember · ice · shield · rune · star · s 크기 · tr 꼬리 수
      x = cx + ((p.x1 - p.x) * 16) * f; y = cy - 2 + ((p.y1 - p.y) * 16) * f - (p.h || 0) * 4 * f * (1 - f);
      n = p.tr == null ? 3 : p.tr;
      for (j = n; j >= 1; j--) { q = Math.max(0, f - j * 0.07); g.globalAlpha = 0.6 - j * 0.12; g.fillStyle = j % 2 ? p.c : (p.c2 || p.c); w = Math.max(1, (p.s || 3) - j); g.fillRect(Math.round(cx + ((p.x1 - p.x) * 16) * q - w / 2), Math.round(cy - 2 + ((p.y1 - p.y) * 16) * q - (p.h || 0) * 4 * q * (1 - q) - w / 2), w, w); }
      g.globalAlpha = 1; drawHead(g, p, x, y, (p.x1 - p.x), (p.y1 - p.y) - (p.h || 0) * 0.25 * (1 - 2 * f), time);
      break;
    case 'drop':      // (x,y) 칸으로 떨어진다 · h 처음 높이 · sx 처음에 옆으로 비낀 만큼 · head: meteor · star · ice · shield · rock · s 크기
      q = f * f; x = cx + (p.sx || 0) * (1 - q); y = cy + 4 - (p.h || 80) * (1 - q);
      n = p.tr == null ? 5 : p.tr; k = Math.sqrt((p.sx || 0) * (p.sx || 0) + (p.h || 80) * (p.h || 80)) || 1;
      for (j = n; j >= 1; j--) { g.globalAlpha = Math.min(1, f * 4) * (0.9 - j * 0.14); g.fillStyle = j > 2 ? (p.c2 || '#d9442b') : (p.c || '#ff9a3c'); w = Math.max(1, (p.s || 5) - 1 - (j >> 1)); g.fillRect(Math.round(x + (p.sx || 0) / k * j * 5 - w / 2), Math.round(y - (p.h || 80) / k * j * 5 - w / 2), w, w); }
      g.globalAlpha = Math.min(1, f * 4); drawHead(g, p, x, y, -(p.sx || 0), (p.h || 80), time);
      break;
    case 'cone':      // (x,y)에서 a 쪽으로 · spread 벌어짐(라디안의 절반) · len 길이
      for (k = 0; k < 4; k++) {
        q = f * 1.3 - k * 0.12; if (q <= 0 || q > 1) continue; r = (p.len || 30) * q; g.globalAlpha = (1 - q) * 0.9; g.fillStyle = k % 2 ? (p.c2 || '#ffffff') : p.c; n = Math.max(3, Math.round(r * p.spread * 0.6));
        if (SM()) { if (r < 0.5) continue; g.beginPath(); g.ellipse(cx, cy - 1, r, r * 0.75, 0, p.a - p.spread, p.a + p.spread); g.lineWidth = k ? 0.9 : 1.8; g.lineCap = 'round'; g.strokeStyle = g.fillStyle; g.stroke(); continue; }      // 2.15.0: 물결 하나가 한 획
        for (j = 0; j <= n; j++) { a = p.a - p.spread + 2 * p.spread * j / n; g.fillRect(Math.round(cx + Math.cos(a) * r), Math.round(cy - 1 + Math.sin(a) * r * 0.75), k ? 1 : 2, k ? 1 : 2); }
      }
      break;
    case 'arc':      // 가운데 (x,y) 둘레를 a0 에서 sw 만큼 휩쓰는 큰 호 · r 반지름 · w 굵기
      r = p.r || 16; q = Math.min(1, f * 1.5); k = f > 0.35 ? (f - 0.35) / 0.65 : 0; n = Math.max(8, Math.round(Math.abs(p.sw) * r / 1.4));
      if (p.sk2Hit && SM() && !V.calmN && !V.lite) { bladeArc(g, p, f, cx, cy + 2, r, k, q); break; }
      if (SM()) { arcSm(g, p, cx, cy + 2, r, k, q); break; }      // 2.15.0: 어두운 테 · 빛깔 · 흰 머리, 세 획
      for (j = Math.floor(k * n); j <= Math.ceil(q * n); j++) {
        a = p.a0 + p.sw * j / n; h = (j / n - k) / ((q - k) || 1); w = h > 0.75 ? (p.w || 2) + 1 : h > 0.3 ? (p.w || 2) : 1;
        g.globalAlpha = 0.3 + 0.7 * Math.max(0, h); g.fillStyle = h > 0.82 ? '#ffffff' : p.c;
        g.fillRect(Math.round(cx + Math.cos(a) * r - w / 2), Math.round(cy + 2 + Math.sin(a) * r * 0.62 - w / 2), w, w);
        if (p.c2 && h > 0.3) { g.fillStyle = p.c2; g.fillRect(Math.round(cx + Math.cos(a) * (r - 3)), Math.round(cy + 2 + Math.sin(a) * (r - 3) * 0.62), 1, 1); }
      }
      break;
    case 'shield':      // s 배율 · c 바탕 · c2 띠 · tower 네모 방패 · rise 땅에서 솟는다 · fall 위에서 내려찍는다(픽셀) · pop 처음 그 몫 동안 하얗게
      a = env(f, 0.06, 0.3); y = p.rise ? (1 - Math.min(1, f * 6)) * 7 : p.fall ? -(1 - Math.min(1, f * 5)) * (p.fall > 1 ? p.fall : 14) : 0;
      g.globalAlpha = a; if (p.pop && f < p.pop) drawShield(g, cx, cy + y, p.s || 1, '#ffffff', '#ffffff', p.tower, '#cfe3ff'); else drawShield(g, cx, cy + y, p.s || 1, p.c, p.c2, p.tower);
      break;
    case 'spike':      // 땅에서 솟는 가시(얼음 · 바위): h 높이 · w 밑 너비 · c [밝음, 가운데, 그늘] · lean 기울기 · up 솟는 데 드는 몫
      q = Math.min(1, f / (p.up || 0.12)); h = Math.round((p.h || 14) * ease(q)); a = f > 0.8 ? (1 - f) / 0.2 : 1; g.globalAlpha = a;
      for (i = 0; i < h; i++) {
        w = Math.max(1, Math.round((p.w || 5) * (1 - i / (p.h || 14)))); x = Math.round(cx + (p.lean || 0) * i / (p.h || 14) - w / 2); y = Math.round(cy + 6 - i);
        g.fillStyle = p.c[1]; g.fillRect(x, y, w, 1); g.fillStyle = p.c[0]; g.fillRect(x, y, Math.max(1, w >> 1), 1); if (w > 2) { g.fillStyle = p.c[2]; g.fillRect(x + w - 1, y, 1, 1); }
      }
      if (q >= 1 && Math.sin(time * 9 + cx) > 0.6) { g.fillStyle = '#ffffff'; g.fillRect(Math.round(cx + (p.lean || 0)) - 1, Math.round(cy + 6 - h) - 1, 2, 2); }
      break;
    case 'column':      // 하늘에서 내리는 기둥: w 너비 · h 높이 · c 겉 · c2 속 · a 세기
      w = Math.max(1, Math.round((p.w || 6) * Math.min(1, f * 8) * (1 - f * f))); h = p.h || 72; a = (p.a || 0.75) * (1 - f * 0.6);
      g.globalAlpha = a; g.fillStyle = p.c; g.fillRect(cx - w, cy + 6 - h, w * 2, h); r = Math.max(1, w - 2);
      g.globalAlpha = Math.min(1, a + 0.2); g.fillStyle = p.c2 || '#ffffff'; g.fillRect(cx - r, cy + 6 - h, r * 2, h); g.fillRect(cx - w - 2, cy + 5, w * 2 + 4, 1);
      break;
    case 'dome':      // 둥근 지붕(보호 · 성역): r 반지름 · c 빛깔 · c2 도는 반짝임
      r = (p.r || 20) * (0.7 + 0.3 * Math.min(1, f * 5)); a = env(f, 0.1, 0.35) * (p.a || 0.9); y = cy + 5; n = Math.max(14, Math.round(r * 1.3));
      g.fillStyle = p.c; g.globalAlpha = a * 0.7; ellDots(g, cx, y, r, r * 0.45, n, 1, time * 0.8);
      if (SM()) { g.globalAlpha = a * 0.75; g.beginPath(); g.ellipse(cx, y, r, r * 0.85, 0, 3.1416, 6.2832); g.lineWidth = 1; g.strokeStyle = p.c; g.stroke(); g.globalAlpha = a * 0.25; g.beginPath(); g.ellipse(cx, y, r * 0.5, r * 0.85, 0, 3.1416, 6.2832); g.stroke(); } else      // 2.15.0: 지붕의 둥근 선이 한 획
      for (j = 0; j <= n; j++) { k = 3.1416 + j / n * 3.1416; g.globalAlpha = a * ((j + Math.floor(time * 10)) % 5 ? 0.55 : 1); g.fillRect(Math.round(cx + Math.cos(k) * r), Math.round(y + Math.sin(k) * r * 0.85), 1, 1); if (j % 2) { g.globalAlpha = a * 0.3; g.fillRect(Math.round(cx + Math.cos(k) * r * 0.5), Math.round(y + Math.sin(k) * r * 0.85), 1, 1); } }
      g.fillStyle = p.c2 || '#ffffff'; g.globalAlpha = a; for (j = 0; j < 3; j++) { k = 3.1416 + ((time * 0.5 + j / 3) % 1) * 3.1416; g.fillRect(Math.round(cx + Math.cos(k) * r) - 1, Math.round(y + Math.sin(k) * r * 0.85) - 1, 2, 2); }
      break;
    case 'cloud':      // 먹구름: hgt 머리 위 높이 · w 너비 · c · c2 두 빛깔 · lit 안에서 번쩍인다
      a = env(f, 0.15, 0.25); y = cy - (p.hgt || 34); w = p.w || 22;
      for (j = 0; j < 6; j++) { x = cx - w / 2 + hs(j, p.sd) * w * 0.7 + Math.sin(time * 1.5 + j) * 1.5; q = 7 + hs(j + 3, p.sd) * 7; h = 4 + hs(j + 6, p.sd) * 3; g.globalAlpha = a * 0.92; g.fillStyle = j % 2 ? p.c2 : p.c; g.fillRect(Math.round(x), Math.round(y - h / 2 + (j % 3) * 2 - 2), Math.round(q), Math.round(h)); }
      if (p.lit && !V.calmN && hs(Math.floor(time * 12), p.sd) > 0.62) { g.globalAlpha = a * 0.45; g.fillStyle = '#ffffff'; g.fillRect(Math.round(cx - w * 0.3), Math.round(y - 2), Math.round(w * 0.6), 3); }
      break;
    case 'book':      // 펼친 책: hgt 머리 위 높이 · c 글줄 빛
      a = env(f, 0.12, 0.25); x = Math.round(cx); y = Math.round(cy - (p.hgt || 20) + Math.sin(time * 4) * 1); w = Math.round(6 * Math.min(1, f * 6));
      g.globalAlpha = a; g.fillStyle = '#3a2458'; g.fillRect(x - w - 1, y - 4, w * 2 + 3, 9); g.fillStyle = '#f4ead8'; g.fillRect(x - w, y - 4, w, 8); g.fillRect(x + 1, y - 4, w, 8);
      g.fillStyle = p.c; for (j = 0; j < 3; j++) { g.fillRect(x - w + 1, y - 2 + j * 2, Math.max(0, w - 2), 1); g.fillRect(x + 2, y - 2 + j * 2, Math.max(0, w - 2), 1); }
      g.fillStyle = '#1b1626'; g.fillRect(x, y - 4, 1, 9);
      break;
    case 'gate':      // 성문: 문살이 하얗게 번쩍하고 조각나 흩어진다 · c 문살 · c2 가로대
      a = f < 0.5 ? 1 : (1 - f) / 0.5; q = f > 0.25 ? (f - 0.25) * 16 : 0; x = cx - 7; y = cy - 11; g.globalAlpha = a;
      for (j = 0; j < 4; j++) { g.fillStyle = f < 0.15 ? '#ffffff' : p.c; g.fillRect(Math.round(x + 1 + j * 4 + (j - 1.5) * q), Math.round(y + (j === 0 || j === 3 ? 3 : 0) + q * hs(j, p.sd) * 0.8), 2, 16 - (j === 0 || j === 3 ? 3 : 0)); }
      for (j = 0; j < 3; j++) { g.fillStyle = f < 0.15 ? '#ffffff' : (p.c2 || p.c); g.fillRect(Math.round(x - q), Math.round(y + 3 + j * 5 - q * (1 - j) * 0.6), 14 + Math.round(q * 2), 1); }
      break;
    case 'star':      // 네 갈래 반짝임: s 크기 · c 빛깔
      r = Math.max(0, (p.s || 4) * Math.sin(3.1416 * f)); x = Math.round(cx); y = Math.round(cy); g.globalAlpha = 1; g.fillStyle = p.c;
      if (SM()) { if (r > 0.4) VX.star(g, p.c, cx, cy, r + 1); break; }      // 2.15.0: 구운 별 한 장
      g.fillRect(x - Math.round(r), y, Math.round(r) * 2 + 1, 1); g.fillRect(x, y - Math.round(r), 1, Math.round(r) * 2 + 1); g.fillStyle = '#ffffff'; g.fillRect(x - 1, y - 1, 3, 3);
      break;
    case 'rune':      // 룬 글자 하나: ri 무늬(0~3) · s 배율 · up 떠오르는 픽셀
      g.globalAlpha = env(f, 0.15, 0.4); g.fillStyle = p.c; drawRune(g, cx, cy - (p.up || 0) * f, p.ri || 0, p.s || 1);
      break;
    default: if (X.KINDS[p.k]) X.KINDS[p.k].draw(g, p, f, time, V, cx, cy); break;      // 병과 파일이 더한 조각 (X.kind)
    case 'streak':      // 화면 좌표: n 줄 · a 방향 · al 세기
      a = env(f, 0.15, 0.4) * (p.al || 0.3); g.fillStyle = p.c; q = Math.cos(p.a); k = Math.sin(p.a);
      for (j = 0; j < p.n; j++) {
        h = ((f * (1.4 + hs(j + 7, p.sd)) + hs(j + 3, p.sd)) % 1) * 2 - 0.5; x = hs(j, p.sd) * V.W + q * h * V.W * 0.5; y = hs(j + 31, p.sd) * V.H + k * h * V.W * 0.5; w = 36 + hs(j + 11, p.sd) * 60;
        g.globalAlpha = a * (0.5 + 0.5 * hs(j + 17, p.sd));
        if (Math.abs(q) > 0.92) g.fillRect(x, y, w, 1.5); else if (Math.abs(k) > 0.92) g.fillRect(x, y, 1.5, w); else for (i = 0; i < w; i += 3) g.fillRect(x + q * i, y + k * i, 2, 2);
      }
      break;
  }
  g.globalAlpha = 1;
}
function drawHead(g, p, x, y, vx, vy, time) {
  var s = p.s || 3, L = Math.sqrt(vx * vx + vy * vy) || 1, ux = vx / L, uy = vy / L, i, w;
  x = Math.round(x); y = Math.round(y);
  switch (p.head) {
    case 'ember': g.fillStyle = p.c2 || '#d9442b'; g.fillRect(x - 2, y - 2, 4, 4); g.fillStyle = p.c || '#ff9a3c'; g.fillRect(x - 1, y - 2, 3, 3); g.fillStyle = '#ffd75e'; g.fillRect(x - 1, y - 1, 2, 2); break;
    case 'ice': if (pxLine) { g.fillStyle = p.c2 || '#5fa8e6'; pxLine(g, x - ux * 8, y - uy * 8, x, y, 3); g.fillStyle = p.c || '#bfefff'; pxLine(g, x - ux * 6, y - uy * 6 + 1, x + ux * 2, y + uy * 2 + 1, 1); g.fillStyle = '#ffffff'; g.fillRect(Math.round(x + ux * 2), Math.round(y + uy * 2), 2, 2); } break;
    case 'shield': drawShield(g, x, y, p.s || 1, p.c, p.c2, p.tower); break;
    case 'rune': g.fillStyle = p.c; drawRune(g, x, y, p.ri || 0, p.s && p.s > 3 ? 2 : 1); break;
    case 'star': g.fillStyle = p.c || '#dff4ff'; g.fillRect(x - s, y, s * 2 + 1, 1); g.fillRect(x, y - s, 1, s * 2 + 1); g.fillStyle = '#ffffff'; g.fillRect(x - 1, y - 1, 3, 3); break;
    case 'meteor': w = Math.max(1, s / 2);      // 둥근 불덩이: 어두운 돌 · 주황 · 노란 심
      g.fillStyle = '#7a1f1f'; discRows(g, x, y, w + 1, w + 1); g.fillStyle = p.c || '#ff9a3c'; discRows(g, x, y, w, w);
      g.fillStyle = '#ffd75e'; discRows(g, x - 1, y - 1, Math.max(1, w - 2), Math.max(1, w - 2)); if (s >= 5) { g.fillStyle = '#ffffff'; g.fillRect(x - 2, y - 2, 2, 2); } break;
    case 'icicle': for (i = 0; i < s * 3; i++) { w = Math.max(1, Math.round(s * (1 - i / (s * 3)))); g.fillStyle = p.c2 || '#9fe8ec'; g.fillRect(x - (w >> 1), y - s * 3 + i + 3, w, 1); g.fillStyle = '#ffffff'; g.fillRect(x - (w >> 1), y - s * 3 + i + 3, Math.max(1, w >> 1), 1); } break;
    case 'rock': g.fillStyle = '#3a2a22'; g.fillRect(x - s / 2 - 1, y - s / 2 - 1, s + 2, s + 2); g.fillStyle = p.c || '#a8754a'; g.fillRect(x - s / 2, y - s / 2, s, s); g.fillStyle = '#d8c39a'; g.fillRect(x - s / 2, y - s / 2, Math.max(1, s >> 1), 1); break;
    default: g.fillStyle = p.c; g.fillRect(x - (s >> 1), y - (s >> 1), s, s); g.fillStyle = '#ffffff'; g.fillRect(x - (s >> 2), y - (s >> 2), Math.max(1, s >> 1), Math.max(1, s >> 1));
  }
}

VP.skDraw = function (g, layer) {

  var L = this.skfx, i, p, f, w, F, ended = this.sim && this.sim.result;
  if (!L) return;
  if (layer === 0) this.skZones(g);
  if (DS.direction) {
    try { DS.direction.draw(this,g,layer); } catch (x) { skErr(x,'direction'); this.scenes.length=0; this.blessings.length=0; }
  }
  for (i = 0; i < L.length; i++) { p = L[i]; if (p.L !== layer || p.t < 0 || p.k === 'emit' || (ended && p.battleOnly)) continue; if (p._o > 0) { if (!F || F.indexOf(p._c) < 0) { (F = F || []).push(p._c); this.skFade(g, p._c, layer); g.globalAlpha = 1; } continue; } f = p.t / p.dur; drawSk(g, p, f, this.time, this); }
  if (layer === 0 && !ended) this.skShade(g);
  if (DS.ultMotion && this.scenes && this.scenes.length && layer<2) {
    try { DS.ultMotion.draw(this,g,layer); }
    catch (x) { skErr(x,'ultMotion'); this.scenes.length=0; }
  }
  if (layer === 2 && (w = this.skWash) && !(ended && w.battleOnly) && VX.hexA) { f = w.t / w.dur; g.fillStyle = VX.hexA(w.c, w.a * env(f, 0.2, 0.5)); g.fillRect(0, 0, this.W, this.H); }
  g.globalAlpha = 1;
};
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx; if (!X) return;

var P = X.PAL.inf = { steel: '#cfe3ff', white: '#ffffff', blue: '#5b8fd6', deep: '#2f4f8a', iron: '#8f9ab3', dust: '#d8c39a', earth: '#a8754a', dirt: '#6f4a2c', gold: '#f6cf57', pale: '#fff6d0' };
var SPARK = [P.white, P.steel, P.pale], DUST = [P.dust, P.earth, P.dirt], STEEL = [P.steel, P.white, P.blue], GOLD = [P.gold, P.pale, P.white];
var ROCK = [P.dust, P.earth, P.dirt];



X.def('cmd_inf', { desc: '호령. 모든 아군의 방어 +15% (25초). 둘레 2칸 적은 6초 동안 나를 노린다.' });

X.def('inf_bash', { beats: [0.16] });

X.def('inf_cover', { beats: [0.14] });

X.def('xinf_bash', { beats: [0.18, 0.5],
  eff: [{ t: 'dmg', m: 1.25 }, { t: 'taunt', dur: 8 }, { t: 'dmg', m: 1.85, b: 1 }, { t: 'gauge', v: -40, b: 1 }, { t: 'buff', s: 'shd', m: 0.8, stat: 'atk', dur: 10, to: 'self', b: 1 }],
  desc: '붙은 적을 방패로 밀치고(125%) 성벽처럼 내리찍는다(185%). 게이지를 깎고 8초 동안 나를 노리게 한다. 내게 보호막(공격의 80%).' });

X.def('xinf_aegis', {
  eff: [{ t: 'buff', s: 'shd', m: 1.0, stat: 'atk', dur: 15 }, { t: 'taunt', to: 'foe', r: 3, dur: 8 }],
  zone: { dur: 10, every: 2.5, k: 'wall', to: 'ally', eff: [{ t: 'buff', s: 'def', p: 30, dur: 3.5 }, { t: 'buff', s: 'shd', m: 0.25, stat: 'atk', dur: 8 }] },
  desc: '둘레 2칸에 10초 동안 방진을 친다. 아군에게 보호막(공격의 100%), 둘레 3칸 적은 나를 노린다. 방진 안의 아군은 방어 +30%, 2.5초마다 보호막을 공격의 25%까지 되찾는다.' });

X.def('xinf_quake', { beats: [0.3, 0.62],
  eff: [{ t: 'dmg', m: 1.5 }, { t: 'gauge', v: -40 }, { t: 'dmg', m: 0.85, b: 1 }, { t: 'knock', n: 1, b: 1 }, { t: 'status', s: 'slow', dur: 8, b: 1 }],
  desc: '방패로 땅을 내리쳐 둘레 2칸 적에게 150%, 게이지를 깎는다. 곧이어 땅이 무너지며 85%, 밀어내고 둔화.' });

X.def('u_ram', { beats: [0.42] });
X.def('ux_ram', { beats: [0.5],
  eff: [{ t: 'dmg', m: 3.8 }, { t: 'dmg', m: 0.6, to: 'foe', at: 'tgt', r: 1 }, { t: 'gauge', v: -80 }, { t: 'knock', n: 3 }],
  desc: '붙은 적 하나에 440%, 게이지를 크게 깎고 3칸 밀어낸다. 부서진 문 조각이 곁의 적에게 60%.' });

X.def('u_riposte', { beats: [0.2, 0.5],
  eff: [{ t: 'dmg', m: 1.0 }, { t: 'dmg', m: 1.05, b: 1 }, { t: 'knock', n: 1, b: 1 }, { t: 'buff', s: 'ctr', p: 100, dur: 10, to: 'self', b: 1 }],
  desc: '둘레 모든 적을 두 번 휩쓴다. 100%, 이어서 105%와 밀어내기. 10초 동안 붙어 때린 적을 100%로 되친다.' });
X.def('ux_riposte', { beats: [0.2, 0.48, 0.8],
  eff: [{ t: 'dmg', m: 0.8 }, { t: 'dmg', m: 0.9, b: 1 }, { t: 'dmg', m: 1.1, b: 2 }, { t: 'knock', n: 1, b: 2 }, { t: 'buff', s: 'ctr', p: 120, dur: 12, to: 'self', b: 2 }],
  desc: '둘레 2칸 모든 적을 세 번 휩쓴다. 80%, 90%, 110%. 마지막에 밀어낸다. 12초 동안 붙어 때린 적을 120%로 되친다.' });

X.def('ux_bastion', {
  eff: [{ t: 'buff', s: 'def', p: 70, dur: 16 }, { t: 'buff', s: 'shd', m: 1.8, stat: 'atk', dur: 16 }, { t: 'taunt', to: 'foe', r: 4, dur: 10 }],
  zone: { dur: 12, every: 3, k: 'gold', to: 'ally', eff: [{ t: 'buff', s: 'shd', m: 0.4, stat: 'atk', dur: 8 }] },
  desc: '둘레 2칸 아군의 방어 +70%, 보호막(공격의 180%, 16초). 둘레 4칸 적은 나를 노린다. 성벽이 12초 서 있고, 그 안의 아군은 3초마다 보호막을 공격의 40%까지 되찾는다.' });


function sparks(c, x, y, n, sp) { c.burst(x, y, SPARK, n, { spd: sp || 34, life: 0.22 }); }
function dust(c, x, y, n) { c.burst(x, y + 0.3, DUST, n, { up: 16, grav: 70, spd: 20, life: 0.45, spread: 10 }); }

function wallRing(c, x, y, r, n, o) {
  for (var i = 0; i < n; i++) {
    var a = i / n * 6.2832 - 1.5708;
    c.fx('shield', { x: x + Math.cos(a) * r / 16, y: y + Math.sin(a) * r * 0.55 / 16 + 0.1, s: o.s || 1, tower: 1, rise: 1, c: o.c || P.blue, c2: o.c2 || P.steel, d: (o.d || 0) + i * (o.gap || 0.05), dur: o.dur || 1.2 });
  }
}


X.reg('cmd_inf', { cast: function (c) {
  c.castPose(P.steel).pose('rise', 0.3, 1.5).sfx('shout').ring(c.ux, c.uy, 13, P.steel, { dur: 0.35 });
  c.each(function (x, y, i, d) { c.fx('shield', { x: x, y: y - 0.85, s: 0.5, rise: 1, c: P.blue, c2: P.steel, d: 0.06 + Math.min(0.2, d * 0.04), dur: 0.55 }); c.burst(x, y - 0.4, [P.steel, P.blue], 2, { up: 22, grav: -16, spd: 5, life: 0.5 }); }, 7);
} });

X.reg('inf_bash', {
  cast: function (c) { c.pose('back', 0.34, 3); },
  beat: function (c) {
    var x = c.cx, y = c.cy;
    c.fx('shield', { x: x - c.dx * 0.3, y: y - c.dy * 0.3 - 0.1, s: 1, c: P.blue, c2: P.steel, pop: 0.2, dur: 0.24 });
    c.shape({ k: 'impact', x: x, y: y, dur: 0.2, c: P.white, r: 7 }).ring(x, y, 9, P.steel, { dur: 0.25 });
    sparks(c, x, y, 7); c.lunge().light(x, y, 14, P.steel, 0.35, 0.2).boom('shieldSlam');
  } });

X.reg('inf_wall', { cast: function (c) {
  var x = c.ux, y = c.uy, f = c.u.face < 0 ? -1 : 1, at = [[0.62, 0.12], [0.42, -0.4], [0.42, 0.55]];
  c.pose('sink', 0.4, 3).boom('wallUp');
  at.forEach(function (p, k) {
    c.fx('shield', { x: x + f * p[0], y: y + p[1], s: 1, tower: 1, fall: 13, c: P.blue, c2: P.steel, d: k * 0.07, dur: 1.0 });
    c.at(0.1 + k * 0.07, function () { dust(c, x + f * p[0], y + p[1], 4); if (k === 0) { c.shake(0.1); c.fx('shock', { x: x, y: y, r: 17, c: P.steel, dust: P.dust, dur: 0.35 }); c.fx('crack', { x: x + f * 0.4, y: y, r: 9, n: 4, dur: 1.6 }); } });
  });
  c.ring(x, y, 15, P.steel, { inv: true, w: 2, dur: 0.4, d: 0.25 }).light(x, y, 20, P.steel, 0.45, 0.5);
} });

X.reg('inf_cover', {
  cast: function (c) { c.pose('back', 0.3, 2).sfx('shieldUp'); c.fx('orb', { x: c.ux, y: c.uy - 0.2, x1: c.cx, y1: c.cy - 0.2, h: 5, head: 'shield', s: 0.75, c: P.blue, c2: P.steel, dur: 0.14, tr: 3 }); },
  beat: function (c) {
    var x = c.cx, y = c.cy;
    c.fx('shield', { x: x, y: y - 0.15, s: 1.5, rise: 1, c: P.blue, c2: P.steel, dur: 0.7 });
    c.fx('dome', { x: x, y: y, r: 11, c: P.steel, dur: 0.85 });
    c.ring(x, y, 12, P.blue, { w: 2, dur: 0.4 }).line(c.ux, c.uy, x, y, P.steel, { dur: 0.22 });
    c.burst(x, y, STEEL, 8, { up: 24, grav: -18, spd: 8, life: 0.6 }).light(x, y, 18, P.steel, 0.45, 0.5).boom('guard');
  } });

X.reg('xinf_bash', {
  cast: function (c) { c.pose('back', 0.36, 3).ghost(-c.dx * 0.3, -c.dy * 0.3, P.blue, 0.3, 0.45); },
  beat: function (c, i) {
    var x = c.cx, y = c.cy;
    if (i === 0) {
      c.fx('shield', { x: x - c.dx * 0.3, y: y - c.dy * 0.3 - 0.1, s: 1, c: P.blue, c2: P.gold, pop: 0.2, dur: 0.24 });
      c.shape({ k: 'impact', x: x, y: y, dur: 0.2, c: P.white, r: 7 }); sparks(c, x, y, 6); c.lunge().shake(0.08).sfx('shieldSlam');
      c.pose('hop', 0.32, 6);
      c.at(0.2, function () { c.fx('shield', { x: x, y: y - 0.35, s: 2, tower: 1, fall: 20, c: P.blue, c2: P.gold, dur: 0.5 }); });      // 0.12초 뒤(둘째 박자)에 닿는다
      return;
    }
    c.fx('shock', { x: x, y: y, r: 22, c: P.steel, w: 2, dust: P.dust, dur: 0.4 }); c.fx('crack', { x: x, y: y, r: 13, n: 6, dur: 2.2 });
    c.spray(x, y, ROCK, 12, -1.5708, 1.1, { spd: 50, grav: 160, life: 0.5, size: 2 }); sparks(c, x, y - 0.2, 10, 44);
    c.shape({ k: 'impact', x: x, y: y, dur: 0.26, c: P.white, r: 12 }).light(x, y, 26, P.steel, 0.6, 0.35);
    c.shake(0.2).stop(0.05).flash(P.steel, 0.05).boom('quakeHit');
    c.at(0.1, function () { c.fx('dome', { x: c.ux, y: c.uy, r: 9, c: P.gold, dur: 0.6 }); });      // 내 보호막
  } });

X.reg('xinf_aegis', {
  cast: function (c) {
    var x = c.ux, y = c.uy;
    c.pose('sink', 0.5, 3).boom('wallUp').ghost(0, 0, P.steel, 0.4, 0.4);
    c.fx('sigil', { x: x, y: y, r: 31, c: P.steel, c2: P.gold, sides: 4, dur: 1.4, spin: 0.5 });
    wallRing(c, x, y, 34, 6, { s: 1, c2: P.gold, dur: 1.3, gap: 0.05 });
    c.at(0.35, function () { c.fx('dome', { x: x, y: y, r: 33, c: P.steel, c2: P.gold, dur: 0.9 }); c.fx('shock', { x: x, y: y, r: 36, c: P.steel, dur: 0.45 }); c.shake(0.14).flash(P.steel, 0.04).sfx('guard'); c.burst(x, y, STEEL, 14, { up: 30, grav: -20, spd: 14, life: 0.7, spread: 30 }); });
    c.light(x, y, 28, P.steel, 0.5, 0.8);
  },
  zoneTick: function (c) {
    c.fx('shock', { x: c.cx, y: c.cy, r: 34, c: P.steel, w: 1, dur: 0.5 });
    c.hits(function (x, y) { c.fx('shield', { x: x, y: y - 0.85, s: 0.5, rise: 1, c: P.blue, c2: P.gold, dur: 0.5 }); c.burst(x, y - 0.3, [P.steel, P.gold], 2, { up: 20, grav: -14, spd: 4, life: 0.5 }); }, 6);
    c.sfx('shieldUp');
  } });

X.reg('xinf_quake', {
  cast: function (c) {
    c.pose('hop', 0.36, 7).ghost(0, -0.2, P.blue, 0.3, 0.4);
    c.at(0.2, function () { c.fx('shield', { x: c.ux + (c.u.face < 0 ? -0.4 : 0.4), y: c.uy + 0.15, s: 1.4, tower: 1, fall: 12, c: P.blue, c2: P.gold, dur: 0.7 }); });
  },
  beat: function (c, i) {
    var x = c.ux, y = c.uy;
    if (i === 0) {
      c.fx('shock', { x: x, y: y, r: 38, c: P.steel, w: 3, dust: P.dust, dur: 0.45 }); c.fx('crack', { x: x, y: y, r: 30, n: 8, dur: 2.4 });
      c.spray(x, y, ROCK, 12, -1.5708, 1.3, { spd: 54, grav: 170, life: 0.55, size: 2 });
      c.each(function (tx, ty, k, d) { if (d > 0.5) c.at(d * 0.05, function () { dust(c, tx, ty, 1); }); }, 12);
      c.light(x, y, 28, P.steel, 0.6, 0.4).shake(0.22).stop(0.05).flash(P.steel, 0.05).boom('quakeHit');
      return;
    }
    c.hits(function (hx, hy, k) { c.fx('spike', { x: hx + c.rnd(0.2), y: hy + 0.1, h: 12, w: 6, c: ROCK, lean: c.rnd(2), dur: 0.55 }); if (k < 4) c.spray(hx, hy, ROCK, 3, -1.5708, 0.8, { spd: 40, grav: 150, life: 0.4 }); }, 6);
    c.fx('shock', { x: x, y: y, r: 42, c: P.dust, c2: P.earth, w: 2, dust: P.dirt, dur: 0.5 }); c.fx('stain', { x: x, y: y, r: 26, c: P.dirt, a: 0.22, dur: 2.2 });
    c.shake(0.16).sfx('boom');
  } });

function bastion(c, grand) {
  var x = c.ux, y = c.uy, n = grand ? 10 : 8, R = grand ? 38 : 34, T = n * 0.05 + 0.15;
  c.dim(grand ? 1.3 : 0.9).pose('sink', 0.5, 3).boom('wallUp').ghost(0, 0, grand ? P.gold : P.steel, 0.5, 0.45);
  c.fx('sigil', { x: x, y: y, r: R - 2, c: P.steel, c2: P.gold, sides: 4, dur: grand ? 2.4 : 1.8, spin: 0.4 });
  if (grand) c.fx('sigil', { x: x, y: y, r: R + 8, c: P.gold, c2: P.white, sides: 8, skip: 3, dur: 2.4, spin: -0.3, d: 0.1 });
  wallRing(c, x, y, R, n, { s: grand ? 1.25 : 1, c2: P.gold, dur: grand ? 2.0 : 1.6, gap: 0.05 });
  if (grand) wallRing(c, x, y, 18, 6, { s: 1, c: P.deep, c2: P.gold, dur: 1.8, gap: 0.04, d: 0.12 });
  for (var k = 0; k < n; k += 2) (function (k) { var a = k / n * 6.2832 - 1.5708; c.at(0.08 + k * 0.05, function () { dust(c, x + Math.cos(a) * R / 16, y + Math.sin(a) * R * 0.55 / 16, 3); }); })(k);
  c.at(T, function () {
    c.fx('dome', { x: x, y: y, r: R + 2, c: grand ? P.gold : P.steel, c2: P.white, dur: grand ? 1.4 : 1.0 });
    c.fx('shock', { x: x, y: y, r: R + 6, c: P.steel, c2: P.gold, w: 3, dur: 0.5 });
    c.who(true, function (ax, ay) { c.fx('shield', { x: ax, y: ay - 0.9, s: 0.5, rise: 1, c: P.blue, c2: P.gold, dur: 0.7 }); c.burst(ax, ay - 0.3, GOLD, 3, { up: 26, grav: -18, spd: 5, life: 0.6 }); }, 6);
    c.burst(x, y, grand ? GOLD : STEEL, grand ? 26 : 18, { up: 34, grav: -22, spd: 18, life: 0.8, spread: 36 });
    c.light(x, y, 40, grand ? P.gold : P.steel, 0.75, 0.9).shake(grand ? 0.34 : 0.24).stop(0.06).flash(grand ? P.gold : P.steel, grand ? 0.09 : 0.06).wash(grand ? P.gold : P.blue, grand ? 0.09 : 0.06, grand ? 1.4 : 1.0).sfx('guard');
    if (grand) { c.fx('column', { x: x, y: y, w: 8, h: 90, c: P.gold, c2: P.white, a: 0.6, dur: 0.6 }); c.streak(10, -1.5708, P.gold, 0.7, 0.28); c.fx('emit', { x: x, y: y - 0.5, sp: 3.5, rate: 14, n: 1, dur: 1.4, cols: GOLD, o: { up: 26, grav: -14, spd: 4, life: 0.9 } }); }
  });
}
X.reg('u_bastion', { cast: function (c) { bastion(c, false); } });

X.reg('ux_bastion', {
  cast: function (c) { bastion(c, true); },
  zoneTick: function (c) {
    c.fx('shock', { x: c.cx, y: c.cy, r: 36, c: P.gold, c2: P.white, w: 2, dur: 0.6 });
    c.hits(function (x, y) { c.fx('shield', { x: x, y: y - 0.85, s: 0.5, rise: 1, c: P.blue, c2: P.gold, dur: 0.6 }); c.burst(x, y - 0.3, GOLD, 3, { up: 22, grav: -14, spd: 4, life: 0.6 }); }, 6);
    c.sfx('shieldUp');
  } });

function ram(c, i, grand) {
  var x = c.cx, y = c.cy, a = c.ang, g1 = grand ? P.gold : P.steel;
  c.fx('gate', { x: x, y: y, c: P.iron, c2: P.earth, dur: 0.5 });
  if (grand) c.fx('gate', { x: x + c.dx * 0.5, y: y + c.dy * 0.5, c: P.gold, c2: P.dirt, dur: 0.6, d: 0.05 });
  c.fx('shield', { x: x - c.dx * 0.35, y: y - c.dy * 0.35 - 0.15, s: grand ? 2.5 : 2, c: P.blue, c2: P.gold, pop: 0.25, dur: 0.34 });
  c.shape({ k: 'impact', x: x, y: y, dur: 0.3, c: P.white, r: grand ? 18 : 14 });
  c.fx('shock', { x: x, y: y, r: grand ? 32 : 26, c: g1, w: 3, dust: P.dust, dur: 0.45 }); c.fx('crack', { x: x, y: y, r: grand ? 24 : 16, n: grand ? 9 : 7, c: grand ? P.gold : null, dur: 2.6 });
  if (grand) c.fx('shock', { x: x, y: y, r: 46, c: P.white, w: 2, dur: 0.6, d: 0.12 });
  c.spray(x, y, [P.iron, P.earth, P.dirt, P.steel], grand ? 34 : 24, a, 0.7, { spd: grand ? 90 : 74, grav: 60, life: 0.6, size: 2 });      // 문 조각이 밀려난 쪽으로 튄다
  sparks(c, x, y, grand ? 16 : 12, 54);
  c.fx('beam', { x0: x, y0: y + 0.2, x1: x + c.dx * (grand ? 3 : 2), y1: y + c.dy * (grand ? 3 : 2) + 0.2, w: 3, c: P.dust, c2: P.pale, dur: 0.35 });      // 날아간 길의 먼지
  c.lunge().light(x, y, grand ? 44 : 36, g1, 0.8, 0.45).shake(grand ? 0.45 : 0.32).stop(grand ? 0.09 : 0.07).flash(P.white, grand ? 0.1 : 0.08).boom('quakeHit').sfx('shieldSlam');
  if (grand) {
    c.near(Math.round(x), Math.round(y), 1, function (nx, ny, k, w) { if (Math.abs(nx - x) + Math.abs(ny - y) < 0.5) return; c.at(0.06 + k * 0.03, function () { c.shape({ k: 'impact', x: nx, y: ny, dur: 0.22, c: P.gold, r: 8 }); c.spray(nx, ny, [P.iron, P.earth], 3, a, 1.2, { spd: 40, life: 0.3 }); }); }, 5);
    c.wash(P.steel, 0.08, 0.9); c.fx('emit', { x: x + c.dx, y: y + c.dy, sp: 2, rate: 16, n: 1, dur: 0.9, cols: DUST, o: { up: 14, grav: 40, spd: 14, life: 0.6 } }); c.fx('stain', { x: x, y: y, r: 22, c: P.dirt, a: 0.25, dur: 3 });
  }
}
function ramUp(c, grand) {
  var T = grand ? 0.5 : 0.42;
  c.dim(grand ? 1.1 : 0.8).pose('back', T + 0.22, grand ? 7 : 6).sfx('swoosh');
  c.ring(c.ux, c.uy, grand ? 26 : 20, grand ? P.gold : P.steel, { inv: true, w: 2, dur: T * 0.8 });
  for (var k = 1; k <= (grand ? 4 : 3); k++) (function (k) { c.at(k * 0.07, function () { c.ghost(-c.dx * 0.22 * k, -c.dy * 0.22 * k, grand ? P.gold : P.blue, 0.34, 0.5 - k * 0.07); }); })(k);
  c.at(T * 0.45, function () { c.streak(grand ? 12 : 6, c.ang, grand ? P.pale : P.steel, T * 0.9, 0.3); });
  if (grand) c.at(0.1, function () { c.fx('emit', { x: c.ux, y: c.uy, sp: 1.2, rate: 30, n: 1, dur: 0.38, cols: GOLD, o: { up: 26, grav: -30, spd: 10, life: 0.4 } }); });
}
X.reg('u_ram', { cast: function (c) { ramUp(c, false); }, beat: function (c, i) { ram(c, i, false); } });
X.reg('ux_ram', { cast: function (c) { ramUp(c, true); }, beat: function (c, i) { ram(c, i, true); } });


function whirl(c, i, last, grand) {
  var x = c.ux, y = c.uy, R = grand ? [20, 28, 38] : [17, 23], r = R[Math.min(i, R.length - 1)], col = last ? (grand ? P.gold : P.white) : i ? P.white : P.steel, dir = i % 2 ? -1 : 1;
  c.fx('arc', { x: x, y: y, r: r, a0: c.ang, sw: dir * 6.6, c: col, c2: P.blue, w: last ? 3 : 2, dur: 0.3 });
  if (grand || last) c.fx('arc', { x: x, y: y, r: r - 5, a0: c.ang + 3.14, sw: dir * 6.6, c: P.steel, w: 1, dur: 0.3 });
  c.ghost(dir * 0.25, 0, P.blue, 0.26, 0.4);
  c.hits(function (hx, hy, k) { c.shape({ k: 'impact', x: hx, y: hy, dur: 0.22, c: last ? P.white : P.steel, r: last ? 10 : 7 }); if (k < 6) sparks(c, hx, hy, last ? 4 : 3, 40); }, 8);
  c.light(x, y, last ? 36 : 24, P.steel, last ? 0.7 : 0.45, 0.3);
  if (!last) { c.shake(0.1 + i * 0.06).sfx('whirl'); return; }
  c.fx('shock', { x: x, y: y, r: r + 8, c: P.steel, c2: P.white, w: 3, dust: P.dust, dur: 0.5 }); c.fx('crack', { x: x, y: y, r: grand ? 20 : 12, n: grand ? 8 : 5, dur: 2.2 });
  c.burst(x, y, STEEL, grand ? 24 : 16, { spd: 70, life: 0.4, flat: true });
  c.shake(grand ? 0.45 : 0.28).stop(grand ? 0.09 : 0.06).flash(P.steel, grand ? 0.1 : 0.07).boom('shieldSlam').sfx('whirl');
  c.at(0.18, function () { c.fx('dome', { x: x, y: y, r: 12, c: grand ? P.gold : P.steel, dur: 0.9 }); c.ring(x, y, 12, grand ? P.gold : P.steel, { rise: true, w: 2, dur: 0.6 }); });      // 되치기 자세
  if (grand) { c.wash(P.steel, 0.08, 0.8); c.fx('stain', { x: x, y: y, r: 30, c: P.dirt, a: 0.2, dur: 2.6 }); }
}
function whirlUp(c, grand) {
  c.dim(grand ? 1.4 : 0.8).pose('spin', grand ? 1.0 : 0.7, 2).sfx('swoosh');
  if (grand) { c.streak(12, 0, P.steel, 1.0, 0.26); c.fx('emit', { x: c.ux, y: c.uy - 0.2, sp: 2.4, rate: 34, n: 1, dur: 0.85, cols: STEEL, o: { up: 46, grav: -40, spd: 26, life: 0.5, flat: true } }); c.fx('column', { x: c.ux, y: c.uy, w: 5, h: 60, c: P.steel, c2: P.white, a: 0.35, dur: 0.9, d: 0.1 }); }
}
X.reg('u_riposte', { cast: function (c) { whirlUp(c, false); }, beat: function (c, i, last) { whirl(c, i, last, false); } });
X.reg('ux_riposte', { cast: function (c) { whirlUp(c, true); }, beat: function (c, i, last) { whirl(c, i, last, true); } });
})();



















var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx; if (!X) return;
var P = X.PAL.cav = { gold: '#ffe27a', pale: '#fff6d0', deep: '#e8bb45', dark: '#8a5a14', white: '#ffffff', red: '#c8323c', dust: '#d8c39a', earth: '#a8754a', dirt: '#6f4a2c', print: '#3a2a1c',
  bolt: '#fff0a0', sky: '#bfe0ff', storm: '#7fa8e6', cloud: '#3d4660', cloud2: '#5c6a8a', wood: '#b08a4a', ash: '#1b1622', mend: '#b6f0a0' };
var GOLD = [P.gold, P.pale, P.white], DUST = [P.dust, P.earth, P.dirt], BOLT = [P.white, P.bolt, P.sky], COIN = [P.gold, P.deep, P.pale];


X.def('cmd_cav', { desc: '호령. 모든 아군의 공격 +12% (12초), 게이지 +40.' });

X.def('cav_charge', { beats: [0.14] });

X.def('cav_trample', { beats: [0.2, 0.42],
  eff: [{ t: 'dmg', m: 0.7 }, { t: 'dmg', m: 0.78, b: 1 }, { t: 'status', s: 'slow', dur: 6, b: 1 }],
  desc: '말을 세워 앞발로 두 번 내리찍는다. 둘레 1칸 적에게 70%, 이어서 78%와 둔화.' });

X.def('cav_hunt', { beats: [0.16] });

X.def('xcav_charge', { beats: [0.16, 0.42],
  eff: [{ t: 'dmg', m: 0.85 }, { t: 'chain', n: 2, r: 2, m: 0.5, vs: 'wet', vx: 1.5 }, { t: 'dmg', m: 1.15, b: 1 }, { t: 'gauge', v: -30, b: 1 }],
  desc: '번개가 먼저 직선 5칸을 달린다. 85%, 곁의 둘에게 50%. 곧이어 그 길을 꿰뚫고 달려 나간다. 115%, 게이지를 깎는다. 젖은 적에게 옮겨 간 번개는 1.5배.' });

X.def('xcav_bolt', { beats: [0.18, 0.45],
  eff: [{ t: 'dmg', m: 0.95, vs: 'low', vx: 1.4 }, { t: 'dmg', m: 1.55, vs: 'low', vx: 1.4, b: 1 }, { t: 'chain', n: 3, r: 2, m: 0.6, b: 1, vs: 'wet', vx: 1.5 }],
  desc: '2~5칸 밖의 적에게 뛰어들어 창을 꽂는다. 95%. 그 창에 벼락이 떨어져 155%, 곁의 셋에게 60%. 체력이 절반 아래인 적에게 1.4배. 젖은 적에게 옮겨 간 번개는 1.5배.' });

X.def('xcav_storm', { beats: [0.25],
  eff: [{ t: 'dmg', m: 2.0 }, { t: 'gauge', v: -40 }, { t: 'chain', n: 4, r: 2, m: 0.5, vs: 'wet', vx: 1.5 }],
  zone: { dur: 3, every: 1, k: 'storm', eff: [{ t: 'dmg', m: 0.3 }] },
  desc: '먹구름을 끌고 직선 7칸을 달린다. 길 위의 적에게 200%, 게이지를 깎고 곁의 넷에게 번개(50%). 먹구름은 3초 동안 길 위에 남아 1초마다 벼락 30%. 젖은 적에게 옮겨 간 번개는 1.5배.' });

X.def('u_goldrush', { beats: [0.45] });

X.def('ux_goldrush', { beats: [0.5],
  eff: [{ t: 'dmg', m: 2.5 }, { t: 'gauge', v: -60 }],
  zone: { dur: 0.8, every: 0.8, k: 'gold', eff: [{ t: 'dmg', m: 1.0 }, { t: 'chain', n: 3, r: 2, m: 0.6 }] },
  desc: '직선 8칸을 번개처럼 꿰뚫는다. 250%, 게이지를 깎는다. 0.8초 뒤 천둥이 그 길을 따라 친다. 100%, 곁의 셋에게 번개(60%).' });

X.def('u_stampede', { beats: [0.3, 0.55, 0.85],
  eff: [{ t: 'dmg', m: 0.6 }, { t: 'dmg', m: 0.65, b: 1 }, { t: 'dmg', m: 0.9, b: 2 }, { t: 'status', s: 'slow', dur: 8, b: 2 }, { t: 'buff', s: 'quick', p: 30, dur: 10, to: 'self', b: 2 }],
  desc: '말을 세우고 한 바퀴 돌며 둘레 2칸을 세 번 짓밟는다. 60%, 65%, 90%와 둔화. 10초 동안 내 행동 소모 −30%.' });
X.def('ux_stampede', { beats: [0.3, 0.52, 0.74, 1.05],
  eff: [{ t: 'dmg', m: 0.55 }, { t: 'dmg', m: 0.6, b: 1 }, { t: 'dmg', m: 0.65, b: 2 }, { t: 'dmg', m: 1.05, b: 3 }, { t: 'status', s: 'slow', dur: 10, b: 3 }, { t: 'buff', s: 'quick', p: 40, dur: 12, to: 'self', b: 3 }],
  desc: '둘레 2칸을 네 번 짓밟는다. 말굽마다 천둥이 친다. 55%, 60%, 65%, 마지막에 105%와 둔화. 12초 동안 내 행동 소모 −40%.' });

X.def('u_debt', { beats: [0.4] });
X.def('ux_debt', { beats: [0.4, 0.85],
  eff: [{ t: 'dmg', m: 2.2, drain: 0.5, vs: 'low', vx: 1.6 }, { t: 'dmg', m: 1.5, drain: 0.5, vs: 'low', vx: 1.6, b: 1 }],
  desc: '5칸 안의 적에게 벼락처럼 달려들어 220%. 곧이어 이자로 벼락 150%. 체력이 절반 아래인 적에게 1.6배. 준 피해의 절반만큼 회복.' });


X.sound('cav_gallop', function (tone, noise) { [0, 0.06, 0.13].forEach(function (d, i) { noise(0.045, 0.16, 360 + i * 40, 0.9, d); }); tone(150, 110, 0.06, 'triangle', 0.05, 0.13); }, 3.7);      // 말굽 셋
X.sound('cav_stomp', function (tone, noise) { noise(0.18, 0.28, 200, 0.7, 0, 'lowpass'); tone(120, 46, 0.18, 'square', 0.09); noise(0.03, 0.1, 1700, 1.2, 0.01); }, 1.6);      // 앞발이 땅을 찍는다
X.sound('cav_lance', function (tone, noise) { noise(0.05, 0.2, 2600, 1.2); tone(720, 210, 0.09, 'sawtooth', 0.05); noise(0.09, 0.16, 480, 0.9, 0.03); }, 3.67);      // 창끝이 꿰뚫는다
X.sound('cav_rush', function (tone, noise) { noise(0.28, 0.12, 1300, 0.6); [0, 0.05, 0.1, 0.15].forEach(function (d) { noise(0.04, 0.14, 380, 0.9, d); }); tone(170, 60, 0.26, 'square', 0.08, 0.04); }, 1.6);      // 달려 나간다: 바람 · 말굽 · 낮은 한 방
X.sound('cav_coin', function (tone) { tone(1568, 1568, 0.04, 'square', 0.03); tone(1976, 1976, 0.12, 'triangle', 0.03, 0.04); }, 4.1);      // 금화가 튄다
X.sound('cav_spark', function (tone, noise) { noise(0.04, 0.12, 3400, 1.2); noise(0.04, 0.1, 2300, 1.0, 0.06); tone(1500, 600, 0.04, 'sawtooth', 0.025, 0.02); }, 5.3);      // 창끝에 이는 불꽃


function hoofU(g, x, y, dx, dy, k) {      // 말굽 자국: 열린 쪽이 온 쪽
  if (Math.abs(dx) >= Math.abs(dy)) { var s = dx >= 0 ? 1 : -1; g.fillRect(x - k, y - 2 * k, 3 * k, k); g.fillRect(x - k, y + 2 * k, 3 * k, k); g.fillRect(s > 0 ? x + 2 * k : x - 2 * k, y - k, k, 3 * k); }
  else { var t = dy >= 0 ? 1 : -1; g.fillRect(x - 2 * k, y - k, k, 3 * k); g.fillRect(x + 2 * k, y - k, k, 3 * k); g.fillRect(x - k, t > 0 ? y + 2 * k : y - 2 * k, 3 * k, k); }
}

X.kind('cav_hoof', { L: 0, draw: function (g, p, f, time, V, cx, cy) {
  var x = Math.round(cx), y = Math.round(cy + 5), k = p.s || 1;
  if (p.air) { y = Math.round(cy - 1 - (1 - Math.min(1, f * 6)) * 6); g.globalAlpha = (f > 0.5 ? (1 - f) / 0.5 : 1) * 0.5; g.fillStyle = P.print; hoofU(g, x, y + 1, p.dx || 1, p.dy || 0, k); g.globalAlpha = f > 0.5 ? (1 - f) / 0.5 : 1; g.fillStyle = f < 0.3 ? '#ffffff' : (p.c || P.gold); hoofU(g, x, y, p.dx || 1, p.dy || 0, k); return; }
  g.globalAlpha = X.env(f, 0.05, 0.5) * 0.7; g.fillStyle = P.print; hoofU(g, x, y, p.dx || 1, p.dy || 0, k);
  if (p.c && f < 0.4) { g.globalAlpha = 1 - f / 0.4; g.fillStyle = p.c; hoofU(g, x, y - 1, p.dx || 1, p.dy || 0, k); }
} });

X.kind('cav_lance', { L: 1, draw: function (g, p, f, time, V, cx, cy) {
  var L = DS.VX.pxLine, ca = Math.cos(p.a || 0), sa = Math.sin(p.a || 0), len = p.len || 14, w = p.w || 1, q, tx, ty, bx, by, fl = Math.sin(time * 18 + (p.sd || 0)) > 0 ? 1 : 0;
  g.globalAlpha = f > 0.7 ? (1 - f) / 0.3 : 1;
  if (p.plant) { q = Math.min(1, f / 0.1); tx = cx; ty = cy + 4; bx = cx - (p.lean || 0); by = ty - len * q; ca = (tx - bx) / len; sa = 1; }
  else { q = X.ease(Math.min(1, f / (p.gt || 0.3))); tx = cx + ca * (p.go || 0) * (q - 1); ty = cy - 3 + sa * (p.go || 0) * (q - 1); bx = tx - ca * len; by = ty - sa * len; }
  g.fillStyle = p.c2 || P.wood; L(g, bx, by, tx, ty, w);
  g.fillStyle = p.c || P.gold; L(g, tx - (tx - bx) * 0.3, ty - (ty - by) * 0.3, tx, ty, w + 1);
  g.fillStyle = '#ffffff'; g.fillRect(Math.round(tx) - 1, Math.round(ty) - 1, 2, 2);
  g.fillStyle = p.flag || P.red; q = p.plant ? 0.12 : 0.55; g.fillRect(Math.round(bx + (tx - bx) * q) + (p.plant ? 1 : 0), Math.round(by + (ty - by) * q) - (p.plant ? 0 : 3) + fl, 4, 2); g.fillRect(Math.round(bx + (tx - bx) * q) + (p.plant ? 1 : 0), Math.round(by + (ty - by) * q) - (p.plant ? 0 : 3) + 2 - fl, 3, 1);
} });

X.kind('cav_coin', { L: 1, draw: function (g, p, f, time, V, cx, cy) {
  var x = cx, y = cy, r = p.s || 2, wk = Math.max(0.3, Math.abs(Math.cos(time * (p.spin || 14) + (p.sd || 0)))), i, hw, pass, R;
  if (p.x1 != null) { x += (p.x1 - p.x) * 16 * f; y += (p.y1 - p.y) * 16 * f; }
  y -= (p.h || 0) * 4 * f * (1 - f); x = Math.round(x); y = Math.round(y);
  g.globalAlpha = X.env(f, 0.05, 0.12);
  for (pass = 0; pass < 2; pass++) {      // 어두운 테 → 금빛 낯
    g.fillStyle = pass ? (p.c || P.gold) : P.dark; R = r + 1 - pass;
    for (i = -R; i <= R; i++) { hw = Math.max(1, Math.round(Math.sqrt(Math.max(0, R * R - i * i + 0.6)) * wk + (pass ? 0 : 0.5))); g.fillRect(x - hw, y + i, hw * 2, 1); }
  }
  g.fillStyle = '#ffffff'; g.fillRect(x - Math.max(1, Math.round(r * wk * 0.5)), y - r + 1, 1, Math.max(1, r));
} });

X.kind('cav_chev', { L: 1, draw: function (g, p, f, time, V, cx, cy) {
  var s = p.dir < 0 ? -1 : 1, x = Math.round(cx + s * (p.go || 6) * (X.ease(f) - 0.5)), y = Math.round(cy), k, i;
  g.globalAlpha = X.env(f, 0.15, 0.4);
  for (k = 0; k < (p.n || 2); k++) { g.fillStyle = k ? p.c : (p.c2 || '#ffffff'); for (i = -2; i <= 2; i++) g.fillRect(x - s * k * 4 + s * (2 - Math.abs(i)) - (s < 0 ? 1 : 0), y + i, 2, 1); }
} });



function lane(c) { var T = c.tiles, i, d, bd = -1, e = null; for (i = 0; i < T.length; i++) { d = Math.abs(T[i][0] - c.ux) + Math.abs(T[i][1] - c.uy); if (d > bd) { bd = d; e = T[i]; } } return e ? { x: e[0], y: e[1], n: Math.max(1, Math.round(bd)) } : { x: c.ux + c.dx, y: c.uy + c.dy, n: 1 }; }
function dust(c, x, y, n) { c.burst(x, y + 0.3, DUST, n, { up: 14, grav: 60, spd: 18, life: 0.4, spread: 8 }); }
function hoof(c, x, y, dx, dy, o) { o = o || {}; return c.fx('cav_hoof', { x: x, y: y, dx: dx, dy: dy, c: o.c, s: o.s, d: o.d || 0, dur: o.dur || 1.2 }); }

function prints(c, x0, y0, x1, y1, n, o) {
  o = o || {}; var dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1, px = -dy / L * 0.2, py = dx / L * 0.2, k, q;
  for (k = 0; k < n; k++) { q = (k + 0.7) / (n + 0.4); hoof(c, x0 + dx * q + (k % 2 ? px : -px), y0 + dy * q + (k % 2 ? py : -py), dx, dy, { c: o.c, s: o.s, d: (o.d || 0) + k * (o.gap || 0.02), dur: o.dur }); }
}

function rush(c, o) {
  var e = lane(c), x0 = c.ux, y0 = c.uy;
  c.fx('beam', { x0: x0, y0: y0, x1: e.x, y1: e.y, w: o.w || 3, c: o.c || P.gold, c2: o.c2 || P.pale, dur: o.dur || 0.3 });
  if (o.prints) prints(c, x0, y0, e.x, e.y, o.prints, { c: o.pc, s: o.ps, gap: 0.16 / o.prints, dur: o.pdur });
  c.hits(function (hx, hy) { var d = Math.abs(hx - x0) + Math.abs(hy - y0); c.at(Math.min(0.16, d * 0.03), function () { c.shape({ k: 'impact', x: hx, y: hy, dur: 0.22, c: o.ic || P.white, r: o.ir || 7 }); c.burst(hx, hy, o.sp || GOLD, o.sn || 2, { spd: 36, life: 0.22 }); }); }, o.max || 4);
  return e;
}

function shoe(c, x, y, col, big) { return c.fx('cav_hoof', { x: x, y: y - 0.1, dx: 0, dy: -1, air: 1, L: 1, s: 2, c: col || P.gold, dur: big ? 0.36 : 0.28 }); }

function chainZap(c, a, b, n) { var d = 0.04 + n * 0.05; if (n < 3) c.fx('zap', { x0: a[0], y0: a[1], x1: b[0], y1: b[1], h0: 3, h1: 3, c: P.sky, w: 2, jit: 4, d: d, dur: 0.2 }); c.at(d, function () { c.burst(b[0], b[1], BOLT, 3, { spd: 36, life: 0.2 }); c.light(b[0], b[1], 14, P.bolt, 0.4, 0.2); }); }

function skyZap(c, x, y, w, o) { o = o || {}; return c.fx('zap', { x0: x + c.rnd(0.35), y0: y, x1: x, y1: y, h0: o.h0 || 70, h1: o.h1 || 0, c: o.c || P.bolt, w: w || 3, jit: o.jit || 5, fork: o.fork, d: o.d || 0, dur: o.dur || 0.24 }); }


X.reg('cmd_cav', { cast: function (c) {
  var f = c.u.face < 0 ? -1 : 1;
  c.pose('hop', 0.32, 5).sfx('cav_gallop').ring(c.ux, c.uy, 12, P.gold, { dur: 0.3 });
  dust(c, c.ux - f * 0.3, c.uy, 3);
  c.each(function (x, y, i, d) { c.fx('cav_chev', { x: x, y: y - 0.95, dir: f, c: P.gold, c2: P.pale, go: 7, d: 0.05 + Math.min(0.2, d * 0.04), dur: 0.5 }); c.burst(x, y - 0.3, GOLD, 1, { up: 22, grav: -16, spd: 5, life: 0.5 }); }, 6);
} });

X.reg('cav_charge', {
  cast: function (c) { c.pose('back', 0.3, 3).sfx('cav_gallop'); dust(c, c.ux - c.dx * 0.4, c.uy - c.dy * 0.4, 3); },
  beat: function (c) {
    rush(c, { w: 3, prints: 2, max: 3, sn: 2, dur: 0.26 });
    c.spray(c.ux, c.uy + 0.3, DUST, 4, c.ang + 3.1416, 0.6, { spd: 30, up: 8, life: 0.35 });
    c.lunge().light(c.ux + c.dx, c.uy + c.dy, 14, P.gold, 0.35, 0.2).boom('cav_lance');
  } });

X.reg('cav_trample', {
  cast: function (c) { c.pose('hop', 0.22, 6).sfx('cav_gallop'); },
  beat: function (c, i, last) {
    var f = c.u.face < 0 ? -1 : 1, x = c.ux + f * 0.5, y = c.uy + (i ? 0.25 : -0.1);
    hoof(c, x - 0.16, y - 0.12, f, 0, { c: P.gold, s: 2, dur: 1.4 }); hoof(c, x + 0.22, y + 0.2, f, 0, { c: P.gold, s: 2, d: 0.03, dur: 1.4 });
    c.fx('shock', { x: c.ux, y: c.uy, r: last ? 22 : 15, c: P.dust, c2: P.pale, w: last ? 2 : 1, dust: P.earth, dur: 0.35 });
    c.hits(function (hx, hy) { shoe(c, hx, hy, P.gold, last); c.burst(hx, hy, GOLD, 1, { spd: 30, life: 0.2 }); }, 3);
    dust(c, x, y, last ? 8 : 5);
    if (!last) { c.pose('hop', 0.2, 5).sfx('cav_stomp'); return; }
    c.fx('crack', { x: x, y: y, r: 10, n: 5, dur: 1.6 }); c.spray(x, y, DUST, 6, -1.5708, 1.2, { spd: 40, grav: 150, life: 0.4, size: 2 });
    c.light(c.ux, c.uy, 20, P.gold, 0.4, 0.3).shake(0.12).stop(0.03).boom('cav_stomp');
  } });

X.reg('cav_hunt', {
  cast: function (c) {
    var a = [c.ux, c.uy], b = c.e.from || a;
    c.low = false; c.who(false, function (x, y, k, w) { if (w.hp < w.mhp * 0.5) c.low = true; }, 1);
    c.fx('beam', { x0: a[0], y0: a[1] + 0.3, x1: b[0], y1: b[1] + 0.3, w: 2, c: P.dust, c2: P.pale, dur: 0.3 });
    prints(c, a[0], a[1], b[0], b[1], 3, { gap: 0.04, dur: 1.0 }); dust(c, a[0], a[1], 4); c.sfx('cav_gallop');
  },
  beat: function (c) {
    var x = c.cx, y = c.cy, low = c.low;
    c.fx('cav_lance', { x: x, y: y, a: c.ang, len: 15, go: 12, gt: 0.3, c: P.gold, dur: 0.32 });
    c.shape({ k: 'impact', x: x, y: y, dur: 0.22, c: P.white, r: low ? 11 : 8 }).ring(x, y, 10, low ? P.red : P.gold, { dur: 0.28 });
    c.spray(x, y, low ? [P.red, P.gold, P.white] : GOLD, low ? 12 : 8, c.ang, 0.7, { spd: 46, life: 0.3 });
    if (low) c.shape({ k: 'slash', x: x, y: y, a: c.ang, s: 1, c: P.red, big: 1, dur: 0.24 });
    c.lunge().light(x, y, 18, P.gold, 0.45, 0.22).shake(low ? 0.12 : 0.08).boom('cav_lance');
  } });

X.reg('xcav_charge', {
  cast: function (c) {
    var hx = c.ux + c.dx * 0.5, hy = c.uy - 0.3;
    c.pose('back', 0.6, 4).sfx('cav_spark'); c.burst(hx, hy, BOLT, 5, { spd: 18, life: 0.2 });
    c.fx('zap', { x0: hx - 0.3, y0: hy, x1: hx + 0.4, y1: hy + 0.2, h0: 6, h1: -2, c: P.bolt, w: 1, jit: 3, dur: 0.16 });
    c.fx('zap', { x0: hx + 0.3, y0: hy - 0.2, x1: hx - 0.2, y1: hy + 0.3, h0: 0, h1: 5, c: P.sky, w: 1, jit: 3, d: 0.07, dur: 0.14 });
  },
  beat: function (c, i) {
    var e = lane(c), x0 = c.ux, y0 = c.uy;
    if (i === 0) {
      c.fx('zap', { x0: x0 + c.dx * 0.4, y0: y0 + c.dy * 0.4, x1: e.x + c.dx * 0.3, y1: e.y + c.dy * 0.3, h0: 5, h1: 4, c: P.bolt, w: 3, jit: 4, fork: 1, dur: 0.24 });
      c.hits(function (hx, hy) { c.shape({ k: 'impact', x: hx, y: hy, dur: 0.2, c: P.sky, r: 8 }); c.burst(hx, hy, BOLT, 3, { spd: 40, life: 0.2 }); }, 4);
      c.light((x0 + e.x) / 2, (y0 + e.y) / 2, 28, P.bolt, 0.5, 0.2).flash(P.bolt, 0.04).shake(0.1).boom('zap');
      return;
    }
    rush(c, { w: 4, prints: 3, pc: P.bolt, max: 4, ir: 10, sn: 3 });
    c.ghost(c.dx * e.n * 0.33, c.dy * e.n * 0.33, P.gold, 0.3, 0.45).ghost(c.dx * e.n * 0.66, c.dy * e.n * 0.66, P.bolt, 0.36, 0.4);
    c.fx('stain', { x: x0 + c.dx * e.n * 0.35, y: y0 + c.dy * e.n * 0.35, r: 6, c: P.ash, a: 0.4, c2: P.bolt, n: 4, dur: 2 }); c.fx('stain', { x: x0 + c.dx * e.n * 0.75, y: y0 + c.dy * e.n * 0.75, r: 6, c: P.ash, a: 0.4, c2: P.bolt, n: 4, dur: 2.2 });
    c.spray(x0, y0 + 0.3, DUST, 8, c.ang + 3.1416, 0.6, { spd: 40, up: 8, life: 0.4 });
    c.at(0.15, function () { c.fx('shock', { x: c.u.x, y: c.u.y, r: 16, c: P.gold, w: 2, dust: P.dust, dur: 0.35 }); dust(c, c.u.x, c.u.y, 5); });
    c.lunge().light((x0 + e.x) / 2, (y0 + e.y) / 2, 28, P.gold, 0.6, 0.3).shake(0.2).stop(0.05).flash(P.gold, 0.05).wash(P.bolt, 0.04, 0.5).boom('cav_rush');
  },
  chain: chainZap });

X.reg('xcav_bolt', {
  cast: function (c) {
    var a = [c.ux, c.uy], b = c.e.from || a;
    c.fx('zap', { x0: a[0], y0: a[1], x1: b[0], y1: b[1], h0: 4, h1: 4, c: P.bolt, w: 2, jit: 3, dur: 0.2 });
    c.ghost(0, 0, P.bolt, 0.3, 0.45); c.burst(a[0], a[1], BOLT, 5, { spd: 24, life: 0.22 }); c.sfx('cav_spark');
  },
  beat: function (c, i) {
    var x = c.cx, y = c.cy, lean = c.dx * 5;
    if (i === 0) {
      c.fx('cav_lance', { x: x, y: y, plant: 1, len: 17, lean: lean, c: P.gold, dur: 0.62 });
      c.shape({ k: 'impact', x: x, y: y, dur: 0.2, c: P.white, r: 8 }); c.spray(x, y, GOLD, 6, c.ang, 0.8, { spd: 40, life: 0.25 });
      c.fx('star', { x: x - lean / 16, y: y - 4.7, s: 4, c: P.bolt, dur: 0.3 });
      c.at(0.13, function () { c.burst(x - lean / 16, y - 1, BOLT, 3, { spd: 14, life: 0.16 }); });
      c.lunge().shake(0.08).sfx('cav_lance');
      return;
    }
    skyZap(c, x - lean / 16, y, 4, { h0: 76, h1: 14, jit: 6, fork: 1, dur: 0.26 }); skyZap(c, x, y, 2, { h0: 76, c: P.sky, jit: 7, d: 0.05, dur: 0.2 });
    c.fx('column', { x: x, y: y, w: 4, h: 60, c: P.bolt, c2: P.white, a: 0.45, dur: 0.22 });
    c.fx('shock', { x: x, y: y, r: 24, c: P.bolt, c2: P.white, w: 2, dur: 0.4 }); c.fx('crack', { x: x, y: y, r: 12, n: 6, c: P.bolt, dur: 2.2 }); c.fx('stain', { x: x, y: y, r: 9, c: P.ash, a: 0.45, c2: P.bolt, dur: 2.2 });
    c.shape({ k: 'impact', x: x, y: y, dur: 0.26, c: P.white, r: 14 }); c.burst(x, y, BOLT, 16, { spd: 54, life: 0.3 }); c.spray(x, y, GOLD, 8, -1.5708, 0.9, { spd: 50, grav: 120, life: 0.4 });
    c.light(x, y, 28, P.bolt, 0.6, 0.3).flash(P.white, 0.06).wash(P.sky, 0.04, 0.5).shake(0.22).stop(0.05).boom('thunderBig');
  },
  chain: chainZap });

X.reg('xcav_storm', {
  cast: function (c) { c.pose('back', 0.45, 4).sfx('cav_spark'); c.fx('cloud', { x: c.ux, y: c.uy, hgt: 30, w: 24, c: P.cloud, c2: P.cloud2, lit: 1, dur: 0.5 }); },
  beat: function (c) {
    var e = rush(c, { w: 4, c: P.storm, c2: P.bolt, prints: 3, max: 4, ir: 9, sp: BOLT, sn: 3 }), x0 = c.ux, y0 = c.uy, k = 0;
    [0.2, 0.5, 0.8].forEach(function (q, j) { c.fx('cloud', { x: x0 + c.dx * e.n * q, y: y0 + c.dy * e.n * q, hgt: 34 + (j % 2) * 4, w: 22, c: P.cloud, c2: P.cloud2, lit: 1, d: q * 0.16, dur: 3.3 }); });
    c.ghost(c.dx * e.n * 0.4, c.dy * e.n * 0.4, P.storm, 0.32, 0.45).ghost(c.dx * e.n * 0.75, c.dy * e.n * 0.75, P.bolt, 0.38, 0.4);
    c.hits(function (hx, hy) { if (k++ < 2) skyZap(c, hx, hy, 2, { h0: 34, d: 0.08 + k * 0.05, dur: 0.2 }); }, 2);
    c.spray(x0, y0 + 0.3, DUST, 8, c.ang + 3.1416, 0.6, { spd: 40, up: 8, life: 0.4 });
    c.lunge().light((x0 + e.x) / 2, (y0 + e.y) / 2, 28, P.storm, 0.55, 0.3).shake(0.18).stop(0.04).flash(P.bolt, 0.05).wash(P.storm, 0.05, 0.6).boom('cav_rush');
  },
  chain: chainZap,
  zoneTick: function (c) {
    var n = 0;
    c.hits(function (x, y) { n++; skyZap(c, x, y, 2, { h0: 34, dur: 0.2 }); c.burst(x, y, BOLT, 3, { spd: 36, life: 0.2 }); c.light(x, y, 16, P.bolt, 0.4, 0.2); }, 4);
    if (n) c.sfx('zap');
  } });


function goldUp(c, grand) {
  var T = grand ? 0.5 : 0.45, e = lane(c), k;
  c.dim(grand ? 1.2 : 0.85).pose('back', T + 0.2, grand ? 7 : 6).sfx('cav_gallop');
  c.ring(c.ux, c.uy, grand ? 26 : 20, P.gold, { inv: true, w: 2, dur: T * 0.8 });
  c.fx('beam', { x0: c.ux, y0: c.uy + 0.35, x1: e.x, y1: e.y + 0.35, w: 1, c: P.pale, c2: P.pale, dur: T });      // 달릴 길
  for (k = 1; k <= (grand ? 3 : 2); k++) (function (k) { c.at(k * 0.08, function () { c.ghost(-c.dx * 0.22 * k, -c.dy * 0.22 * k, grand ? P.bolt : P.gold, 0.34, 0.5 - k * 0.08); }); })(k);
  c.fx('emit', { x: c.ux, y: c.uy + 0.3, sp: 1, rate: 24, n: 1, dur: T - 0.05, cols: grand ? [P.gold, P.white, P.sky] : GOLD, o: { up: 22, grav: -20, spd: 10, life: 0.4 } });
  c.at(T * 0.5, function () { c.streak(grand ? 12 : 6, c.ang, P.pale, T * 0.9 + 0.2, 0.3); });
  if (grand) { c.at(0.12, function () { c.sfx('cav_spark'); skyZap(c, c.ux, c.uy - 0.2, 2, { h0: 50, h1: 10, dur: 0.18 }); }); c.at(0.3, function () { c.fx('zap', { x0: c.ux - 0.5, y0: c.uy, x1: c.ux + 0.5, y1: c.uy - 0.3, h0: 2, h1: 8, c: P.sky, w: 1, jit: 3, dur: 0.16 }); }); }
}
function goldRush(c, grand) {
  var e = lane(c), n = e.n, x0 = c.ux, y0 = c.uy, mx = (x0 + e.x) / 2, my = (y0 + e.y) / 2;
  c.fx('beam', { x0: x0, y0: y0, x1: e.x, y1: e.y, w: grand ? 7 : 6, c: P.gold, c2: P.white, dur: 0.42 });
  c.fx('beam', { x0: x0, y0: y0 + 0.3, x1: e.x, y1: e.y + 0.3, w: 2, c: P.deep, c2: P.gold, dur: 0.55 });
  c.fx('cav_lance', { x: e.x, y: e.y, a: c.ang, len: 22, go: n * 16, gt: 0.4, w: 2, c: P.white, dur: 0.42 });
  prints(c, x0, y0, e.x, e.y, Math.min(n, grand ? 7 : 6), { c: grand ? P.bolt : P.gold, s: 2, gap: 0.03, dur: 2.2 });
  c.hits(function (hx, hy) { var d = Math.abs(hx - x0) + Math.abs(hy - y0); c.at(Math.min(0.18, d * 0.025), function () { c.shape({ k: 'impact', x: hx, y: hy, dur: 0.26, c: P.white, r: 12 }); c.burst(hx, hy, GOLD, 3, { spd: 44, life: 0.26 }); }); }, 5);
  c.spray(x0, y0 + 0.3, DUST, 10, c.ang + 3.1416, 0.7, { spd: 50, up: 10, life: 0.45, size: 2 });
  c.spray(mx, my, GOLD, grand ? 24 : 22, c.ang, 0.35, { spd: 96, life: 0.5, spread: n * 7 });
  [0.25, 0.5, 0.75].forEach(function (q) { c.burst(x0 + (e.x - x0) * q, y0 + (e.y - y0) * q, GOLD, 5, { up: 24, grav: -14, spd: 6, life: 0.7 }); });
  c.ghost(c.dx * n * 0.5, c.dy * n * 0.5, P.gold, 0.36, 0.45); if (grand) c.ghost(c.dx * n * 0.8, c.dy * n * 0.8, P.bolt, 0.4, 0.4);
  c.at(0.16, function () {      // 내려서는 자리
    var lx = c.u.x, ly = c.u.y;
    c.fx('shock', { x: lx, y: ly, r: grand ? 30 : 24, c: P.gold, c2: P.white, w: 3, dust: P.dust, dur: 0.45 }); c.fx('crack', { x: lx, y: ly, r: 12, n: 5, c: grand ? P.bolt : null, dur: 2.4 }); dust(c, lx, ly, 8);
  });
  c.lunge().light(mx, my, grand ? 44 : 36, P.gold, 0.8, 0.45).shake(grand ? 0.4 : 0.32).stop(grand ? 0.08 : 0.07).flash(P.white, grand ? 0.09 : 0.08).wash(P.gold, grand ? 0.08 : 0.06, 0.7).boom('cav_rush').sfx('cav_lance');
  if (grand) { c.fx('zap', { x0: x0, y0: y0, x1: e.x, y1: e.y, h0: 9, h1: 9, c: P.bolt, w: 2, jit: 5, segs: 8, dur: 0.3 }); c.fx('zap', { x0: x0, y0: y0, x1: e.x, y1: e.y, h0: -1, h1: -1, c: P.sky, w: 1, jit: 5, segs: 8, d: 0.06, dur: 0.3 }); }
}

function goldThunder(c) {
  var T = c.tiles, n = T.length, k;
  if (!n) return;
  for (k = 0; k < 4; k++) (function (k) {
    var t = T[Math.min(n - 1, Math.round((k + 0.5) / 4 * n - 0.5))];
    c.at(k * 0.05, function () { skyZap(c, t[0], t[1], k === 3 ? 4 : 3, { h0: 84, fork: k % 2, jit: 6 }); c.burst(t[0], t[1], BOLT, 5, { spd: 50, life: 0.26 }); if (k % 2) c.fx('shock', { x: t[0], y: t[1], r: 20, c: P.bolt, c2: P.white, w: 2, dur: 0.4 }); else c.fx('stain', { x: t[0], y: t[1], r: 7, c: P.ash, a: 0.45, c2: P.bolt, n: 4, dur: 2.4 }); });
  })(k);
  c.hits(function (x, y) { c.shape({ k: 'impact', x: x, y: y, dur: 0.24, c: P.white, r: 10 }); }, 5);
  c.fx('column', { x: T[n - 1][0], y: T[n - 1][1], w: 5, h: 80, c: P.bolt, c2: P.white, a: 0.5, dur: 0.3, d: 0.15 });
  c.light(c.cx, c.cy, 28, P.bolt, 0.6, 0.35).flash(P.white, 0.06).wash(P.sky, 0.05, 0.6).shake(0.22).boom('thunderBig');
}
X.reg('u_goldrush', { cast: function (c) { goldUp(c, false); }, beat: function (c) { goldRush(c, false); } });
X.reg('ux_goldrush', { cast: function (c) { goldUp(c, true); }, beat: function (c) { goldRush(c, true); }, zoneEnd: goldThunder });


function stampUp(c, grand) {
  c.dim(grand ? 1.5 : 1.1).pose('hop', 0.3, 7).sfx('cav_gallop').ring(c.ux, c.uy, 30, P.dust, { inv: true, w: 2, dur: 0.3 });
  dust(c, c.ux, c.uy, 6);
  if (grand) c.fx('cloud', { x: c.ux, y: c.uy, hgt: 46, w: 34, c: P.cloud, c2: P.cloud2, lit: 1, dur: 1.4 });
}
function stamp(c, i, last, grand) {
  var x = c.ux, y = c.uy, n = c.S.beats.length, sec = 6.2832 / n, a0 = c.ang + i * sec, r = last ? 38 : 20 + i * 6, k, a, d, z = 0;
  c.fx('arc', { x: x, y: y, r: 13 + i * 4, a0: a0, sw: sec + 0.6, c: P.dust, c2: P.earth, w: 2, dur: 0.28 });
  for (k = 0; k < (grand ? 2 : 3); k++) { a = a0 + (k + 0.5) / 3 * sec; d = 1.1 + (k % 2) * 0.55; hoof(c, x + Math.cos(a) * d, y + Math.sin(a) * d * 0.75, -Math.sin(a), Math.cos(a), { c: grand ? P.bolt : P.gold, s: 2, d: k * 0.03, dur: 1.8 }); }
  c.fx('shock', { x: x, y: y, r: r, c: last ? P.gold : P.dust, c2: P.pale, w: last ? 3 : 2, dust: P.earth, dur: 0.4 });
  c.hits(function (hx, hy) { shoe(c, hx, hy, grand ? P.bolt : P.gold, last); if (grand && z++ < (last ? 3 : 1)) { skyZap(c, hx, hy, last ? 3 : 2, { h0: 60, d: z * 0.03 }); c.burst(hx, hy, BOLT, 3, { spd: 40, life: 0.2 }); } }, last ? 4 : grand ? 2 : 3);
  c.burst(x, y + 0.3, DUST, last ? 14 : 7, { up: 14, grav: 60, spd: 44, life: 0.45, spread: 16, flat: true });
  c.light(x, y, last ? 36 : 22, grand ? P.bolt : P.gold, last ? 0.7 : 0.4, 0.3);
  if (!last) { c.pose('hop', 0.2, 5).shake(0.12 + i * 0.05).sfx('cav_stomp'); if (grand) c.flash(P.bolt, 0.03); return; }
  c.fx('crack', { x: x, y: y, r: grand ? 24 : 18, n: 7, c: grand ? P.bolt : null, dur: 2.4 }); c.fx('stain', { x: x, y: y, r: 28, c: P.dirt, a: 0.2, dur: 2.6 });
  c.spray(x, y, DUST, grand ? 16 : 14, -1.5708, 1.4, { spd: 60, grav: 160, life: 0.5, size: 2 });
  c.shake(grand ? 0.45 : 0.3).stop(grand ? 0.09 : 0.06).flash(grand ? P.white : P.gold, grand ? 0.1 : 0.07).boom('cav_stomp');
  if (grand) { c.fx('column', { x: x, y: y, w: 6, h: 84, c: P.bolt, c2: P.white, a: 0.5, dur: 0.3 }); c.wash(P.sky, 0.08, 0.8).sfx('thunderBig'); c.fx('emit', { x: x, y: y, sp: 3, rate: 12, n: 1, dur: 0.9, cols: BOLT, o: { up: 26, grav: -14, spd: 6, life: 0.7 } }); }
  c.at(0.2, function () { c.ring(c.ux, c.uy, 12, P.gold, { rise: true, w: 2, dur: 0.5 }); c.fx('cav_chev', { x: c.ux, y: c.uy - 1.0, dir: c.u.face < 0 ? -1 : 1, n: 3, c: P.gold, c2: P.pale, go: 8, dur: 0.6 }); });      // 몸이 가벼워진다
}
X.reg('u_stampede', { cast: function (c) { stampUp(c, false); }, beat: function (c, i, last) { stamp(c, i, last, false); } });
X.reg('ux_stampede', { cast: function (c) { stampUp(c, true); }, beat: function (c, i, last) { stamp(c, i, last, true); } });


function debtUp(c, grand) {
  var a = [c.ux, c.uy], b = c.e.from || a;
  c.dim(grand ? 1.3 : 0.9).sfx('cav_gallop').ghost(0, 0, grand ? P.bolt : P.gold, 0.35, 0.4);
  c.fx('beam', { x0: a[0], y0: a[1] + 0.3, x1: b[0], y1: b[1] + 0.3, w: 2, c: grand ? P.bolt : P.dust, c2: P.pale, dur: 0.3 }); prints(c, a[0], a[1], b[0], b[1], 3, { gap: 0.04, c: grand ? P.bolt : null, dur: 1.2 });
  c.ring(c.cx, c.cy, 15, P.gold, { inv: true, w: 2, dur: 0.34, d: 0.06 });
  c.at(0.12, function () { c.pose('back', 0.44, 4); c.fx('cav_coin', { x: b[0], y: b[1] - 0.7, h: 8, s: grand ? 3 : 2, spin: 24, dur: 0.28 }); c.sfx('cav_coin'); });
  c.at(0.2, function () { c.streak(grand ? 10 : 6, c.ang, P.pale, 0.4, 0.28); });
}
function collect(c, x, y, n) {      // 금화가 내게 돌아온다
  for (var k = 0; k < n; k++) c.fx('cav_coin', { x: x + c.rnd(0.3), y: y - 0.3, x1: c.ux, y1: c.uy - 0.3, h: 4 + k * 2, s: k % 2 ? 1 : 2, spin: 20, d: 0.08 + k * 0.05, dur: 0.34 });
  c.at(0.4 + n * 0.02, function () { c.ring(c.ux, c.uy, 11, P.gold, { rise: true, w: 2, dur: 0.5 }); c.burst(c.ux, c.uy - 0.2, [P.gold, P.mend, P.white], 6, { up: 24, grav: -16, spd: 6, life: 0.6 }); c.sfx('cav_coin'); });
}
function debt(c, i, last, grand) {
  var x = c.cx, y = c.cy;
  if (i === 0) {
    c.fx('cav_lance', { x: x, y: y, a: c.ang, len: 18, go: 13, gt: 0.25, w: 2, c: P.gold, dur: 0.36 });
    c.shape({ k: 'impact', x: x, y: y, dur: 0.28, c: P.white, r: 14 });
    c.fx('shock', { x: x, y: y, r: 24, c: P.gold, c2: P.white, w: 3, dur: 0.4 }); c.fx('crack', { x: x, y: y, r: 13, n: 6, dur: 2.4 });
    c.spray(x, y, COIN, 22, c.ang, 0.8, { spd: 70, up: 20, grav: 120, life: 0.55, size: 2 });
    collect(c, x, y, grand ? 3 : 5);
    c.lunge().light(x, y, 36, P.gold, 0.75, 0.4).shake(0.3).stop(0.07).flash(P.gold, 0.08).wash(P.gold, 0.06, 0.6).boom('cav_lance');
    if (grand) { c.fx('cav_coin', { x: x, y: y - 2.0, s: 4, spin: 9, d: 0.08, dur: 0.5 }); c.fx('star', { x: x, y: y - 5, s: 5, c: P.bolt, d: 0.15, dur: 0.3 }); }
    return;
  }
  skyZap(c, x, y - 1.6, 4, { h0: 70, h1: 0, jit: 6, fork: 1, dur: 0.26 }); skyZap(c, x, y, 4, { h0: 30, jit: 4, dur: 0.26 }); skyZap(c, x, y, 2, { h0: 90, c: P.sky, jit: 8, d: 0.05, dur: 0.22 });
  c.fx('column', { x: x, y: y, w: 7, h: 92, c: P.bolt, c2: P.white, a: 0.55, dur: 0.3 });
  c.fx('shock', { x: x, y: y, r: 30, c: P.bolt, c2: P.white, w: 3, dur: 0.45 }); c.fx('shock', { x: x, y: y, r: 48, c: P.white, w: 1, dur: 0.65, d: 0.1 });
  c.fx('stain', { x: x, y: y, r: 14, c: P.ash, a: 0.45, c2: P.gold, n: 8, dur: 3.4 }); c.shape({ k: 'impact', x: x, y: y, dur: 0.3, c: P.white, r: 17 });
  c.burst(x, y, BOLT, 20, { spd: 64, life: 0.32 }); c.spray(x, y, COIN, 18, -1.5708, 1.3, { spd: 74, grav: 140, life: 0.6, size: 2 });
  collect(c, x, y, 5); c.float(x, y + 0.3, '이자', P.gold, { dx: c.dx * 18, big: true, life: 0.8 });
  c.fx('emit', { x: x, y: y, sp: 2.5, rate: 12, n: 1, dur: 1.0, cols: COIN, o: { up: 26, grav: -14, spd: 5, life: 0.8 } });
  c.light(x, y, 44, P.bolt, 0.85, 0.45).shake(0.45).stop(0.09).flash(P.white, 0.1).wash(P.sky, 0.08, 0.8).boom('thunderBig');
}
X.reg('u_debt', { cast: function (c) { debtUp(c, false); }, beat: function (c, i, last) { debt(c, i, last, false); } });
X.reg('ux_debt', { cast: function (c) { debtUp(c, true); }, beat: function (c, i, last) { debt(c, i, last, true); } });
})();

















var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx; if (!X) return;
var P = X.PAL.fly = { white: '#ffffff', sky: '#dff4ff', blue: '#62b0ee', teal: '#9fe8ec', deep: '#2f6fa8', grey: '#cdd5e3', storm: '#8f9ab3', dust: '#d8c39a', earth: '#a8754a', dirt: '#6f4a2c', fire: '#ff9a3c', flame: '#ffd75e', coal: '#d9442b', ash: '#1b1016', gold: '#f6cf57', mark: '#ff6a5a' };
var AIR = [P.white, P.grey, P.sky], DUST = [P.dust, P.earth, P.dirt], ROCK = [P.dust, P.earth, P.dirt, P.grey], FIRE = [P.fire, P.flame, P.coal], TEAL = [P.teal, P.white, P.sky], K = '#1b1626';
var hs = X.hs, env = X.env, ease = X.ease;


X.def('cmd_fly', { desc: '호령. 모든 아군의 행동 소모 −15% (25초), 게이지 +15.' });

X.def('fly_dive', { beats: [0.2] });
X.def('fly_gale', { beats: [0.16] });

X.def('xfly_dive', { beats: [0.4, 0.66],
  eff: [{ t: 'dmg', m: 1.3, vs: 'mark', vx: 1.5 }, { t: 'dmg', m: 0.72, vs: 'mark', vx: 1.5, b: 1 }, { t: 'status', s: 'mark', dur: 8, p: 20, b: 1 }],
  desc: '2~5칸 밖의 적에게 내리꽂아 130%, 날아오르며 발톱으로 72% (둘 다 표식이 있으면 1.5배). 표식을 남기고 세 칸 날아오른다.' });

X.def('xfly_roar', { beats: [0.25, 0.6],
  eff: [{ t: 'dmg', m: 0.7 }, { t: 'buff', s: 'atk', p: -20, dur: 10 }, { t: 'gauge', v: -30 }, { t: 'dmg', m: 1.2, b: 1, vs: 'burn', vx: 1.3 }, { t: 'knock', n: 1, b: 1 }],      // 2.14.0: 바람이 불을 키운다 (화상 입은 적에게 1.3배)
  desc: '포효로 둘레 2칸 적에게 70%, 공격 −20% (10초), 게이지를 깎는다. 이어서 날개 바람 120%로 밀어내고 날아오른다. 불붙은 적에게는 바람이 1.3배.' });

X.def('xfly_breath', { beats: [0.25, 0.47, 0.7],
  eff: [{ t: 'dmg', m: 0.7, type: 'magic', stat: 'atk' }, { t: 'status', s: 'burn', dur: 8, p: 3 }, { t: 'dmg', m: 0.75, type: 'magic', stat: 'atk', b: 1 }, { t: 'dmg', m: 0.9, type: 'magic', stat: 'atk', b: 2 }, { t: 'status', s: 'mark', dur: 8, p: 20, b: 2 }],
  desc: '용이 직선 5칸에 불을 세 번 쏟아 낸다. 70%, 75%, 90%. 화상을 입히고, 마지막에 표식.' });

X.def('u_stoop', { beats: [0.7], desc: '2~6칸 밖의 적 위로 솟구쳤다가 0.7초 뒤 내리꽂는다. 300%(표식이 있으면 1.5배), 세 칸 날아오른다.' });
X.def('ux_stoop', { beats: [0.9],
  eff: [{ t: 'dmg', m: 3.6, vs: 'mark', vx: 1.6 }, { t: 'dmg', m: 0.45, to: 'foe', at: 'tgt', r: 1 }],
  desc: '2~7칸 밖의 적 위로 솟구쳤다가 0.9초 뒤 내리꽂는다. 360%(표식이 있으면 1.6배), 꽂힌 자리의 충격이 그 적과 곁의 적에게 45%. 네 칸 날아오른다.' });

X.def('u_gale', { beats: [0.3, 0.55, 0.85],
  eff: [{ t: 'dmg', m: 0.55 }, { t: 'dmg', m: 0.6, b: 1 }, { t: 'dmg', m: 0.95, b: 2 }, { t: 'knock', n: 1, b: 2 }, { t: 'status', s: 'mark', dur: 10, p: 20, b: 2 }],
  desc: '겨눈 십자 범위를 돌개바람이 세 번 휘감는다. 55%, 60%, 95%. 마지막에 밀어내고 표식을 남긴다.' });

X.def('ux_gale', { beats: [0.3, 0.55, 0.85],
  eff: [{ t: 'dmg', m: 0.6 }, { t: 'dmg', m: 0.65, b: 1 }, { t: 'dmg', m: 0.85, b: 2 }, { t: 'status', s: 'mark', dur: 12, p: 25, b: 2 }],
  zone: { dur: 3, every: 1.5, k: 'wind', eff: [{ t: 'dmg', m: 0.35 }], end: [{ t: 'knock', n: 1 }] },
  desc: '겨눈 2칸 반경을 태풍이 세 번 휘감는다. 60%, 65%, 85%, 표식(+25%). 태풍의 눈은 3초 남아 그 안의 적에게 1.5초마다 35%, 걷히면서 밀어낸다.' });

X.def('u_canopy', { beats: [0.3] });
X.def('ux_canopy', { beats: [0.3] });


X.sound('fly_flap', function (tone, noise) { noise(0.12, 0.16, 500, 0.7, 0, 'lowpass'); noise(0.1, 0.08, 1400, 0.9, 0.05); }, 5.9);      // 날갯짓
X.sound('fly_swoop', function (tone, noise) { noise(0.26, 0.1, 2400, 1.2); tone(900, 300, 0.24, 'sine', 0.03); }, 2.6);      // 내리꽂는 바람
X.sound('fly_cry', function (tone) { tone(1500, 1150, 0.08, 'triangle', 0.03); tone(1650, 1000, 0.13, 'triangle', 0.028, 0.09); }, 4.2);      // 매 울음 (작게)
X.sound('fly_roar', function (tone, noise) { tone(140, 70, 0.5, 'sawtooth', 0.08); tone(147, 62, 0.5, 'sawtooth', 0.06); noise(0.5, 0.2, 350, 0.5, 0, 'lowpass'); noise(0.3, 0.06, 1800, 0.8, 0.05); }, 1.9);      // 용의 포효
X.sound('fly_gale', function (tone, noise) { noise(0.45, 0.16, 900, 1.2); noise(0.35, 0.1, 2200, 1.4, 0.08); tone(260, 520, 0.4, 'sine', 0.025); }, 3.0);      // 돌개바람


function PL(g, a, b, c, d, w) { DS.VX.pxLine(g, a, b, c, d, w); }
function disc(g, cx, cy, rx, ry) { ry = Math.max(1, Math.round(ry)); for (var y = -ry; y <= ry; y++) { var w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y * y) / (ry * ry + 0.5)))); if (w > 0) g.fillRect(Math.round(cx - w), Math.round(cy + y), w * 2, 1); } }

X.kind('fly_feather', { L: 1, draw: function (g, p, f, time, V, cx, cy) {
  var n = p.n || 3, sp = p.sp || 8, i, x, y, q, a, s, w;
  for (i = 0; i < n; i++) {
    q = f * (1 + hs(i, p.sd) * 0.5); if (q >= 1) continue; a = env(q, 0.1, 0.35); w = f * p.dur * 5 + i * 2.1;
    x = Math.round(cx + (hs(i + 5, p.sd) - 0.5) * 2 * sp + Math.sin(w) * 3); y = Math.round(cy - (p.up || 8) * Math.sin(Math.min(1, q * 3) * 1.5708) + (p.fall || 12) * q * q + (hs(i + 9, p.sd) - 0.5) * sp * 0.5);
    s = Math.sin(w) > 0 ? 1 : -1;
    g.globalAlpha = a * 0.45; g.fillStyle = K; g.fillRect(x, y + 1, 2, 1);
    g.globalAlpha = a; g.fillStyle = i % 2 ? (p.c2 || p.c) : p.c; g.fillRect(x, y, 2, 1); g.fillRect(x + s, y - 1, 2, 1); g.fillStyle = '#ffffff'; g.fillRect(x + s * 2, y - 2, 1, 1);
  }
} });

X.kind('fly_wing', { L: 1, draw: function (g, p, f, time, V, cx, cy) {
  var n = p.n || 6, s = p.s || 13, sd = p.side || 1, q = ease(Math.min(1, f / 0.25)), an = -1.3 + 0.75 * q + (f > 0.25 ? (f - 0.25) * 0.9 : 0), a = env(f, 0.08, 0.35), ox = cx + sd * 2, oy = cy - 4, ca = Math.cos(an) * sd, sa = Math.sin(an), j, t, bx, by, len, px = ox, py = oy, tx, ty;
  g.globalAlpha = a * 0.35; g.fillStyle = K; PL(g, ox, oy + 1, ox + ca * s, oy + sa * s + 1, 2);
  for (j = 1; j <= n; j++) {
    t = j / n; bx = ox + ca * s * t; by = oy + sa * s * t; len = s * 0.62 * Math.sin(3.1416 * (0.18 + 0.72 * t)) * (0.4 + 0.6 * q);
    tx = bx + sd * len * 0.28; ty = by + len;
    g.globalAlpha = a * 0.3; g.fillStyle = K; PL(g, bx + 1, by + 1, tx + 1, ty + 1, 1);
    g.globalAlpha = a * 0.9; g.fillStyle = j % 2 ? (p.c2 || p.c) : p.c; PL(g, bx, by, tx, ty, 1);
    if (p.mem) { g.globalAlpha = a * 0.75; g.fillStyle = p.c2 || p.c; PL(g, px, py, tx, ty, 1); }
    px = tx; py = ty;
  }
  g.globalAlpha = a; g.fillStyle = p.c; PL(g, ox, oy, ox + ca * s, oy + sa * s, 2);
  g.fillStyle = '#ffffff'; g.fillRect(Math.round(ox + ca * s), Math.round(oy + sa * s), 2, 2);
} });

X.kind('fly_shadow', { L: 0, draw: function (g, p, f, time, V, cx, cy) {
  var r = (p.r || 8) * (p.grow ? 0.4 + 0.6 * f : 1), a = (p.a || 0.3) * (p.grow ? 0.35 + 0.65 * f : 1) * env(f, 0.12, 0.1), y = cy + 6;
  g.globalAlpha = a; g.fillStyle = '#000000';
  disc(g, cx, y, r * 0.42, r * 0.26); disc(g, cx - r * 0.72, y - r * 0.08, r * 0.55, r * 0.16); disc(g, cx + r * 0.72, y - r * 0.08, r * 0.55, r * 0.16);
} });

X.kind('fly_gust', { L: 1, draw: function (g, p, f, time, V, cx, cy) {
  var n = p.n || 8, e = ease(f), al = 1 - f * f, i, a, d, len, x0, y0, ca, sa;
  for (i = 0; i < n; i++) {
    a = p.rad ? i / n * 6.2832 + hs(i, p.sd) * 0.5 : p.a + (hs(i, p.sd) - 0.5) * 2 * (p.spread || 0.4); ca = Math.cos(a); sa = Math.sin(a) * 0.62;
    d = (p.r0 || 4) + ((p.r || 30) - (p.r0 || 4)) * e * (0.65 + 0.35 * hs(i + 7, p.sd)); len = (p.len || 7) * (0.6 + 0.8 * hs(i + 3, p.sd)) * (1 - f * 0.4);
    x0 = cx + ca * d; y0 = cy + sa * d + (hs(i + 13, p.sd) - 0.5) * (p.jit == null ? 6 : p.jit);
    g.globalAlpha = al * 0.4; g.fillStyle = K; PL(g, x0 - ca * len, y0 - sa * len + 1, x0, y0 + 1, 1);
    g.globalAlpha = al * (i % 2 ? 0.95 : 0.75); g.fillStyle = i % 3 ? p.c : (p.c2 || '#ffffff'); PL(g, x0 - ca * len, y0 - sa * len, x0, y0, 1);
  }
} });

X.kind('fly_twister', { L: 1, draw: function (g, p, f, time, V, cx, cy) {
  var H = p.h || 36, N = Math.max(5, Math.round(H / 3.5)), a = env(f, 0.1, 0.15), t = f * p.dur * (p.spin || 9), up = Math.min(1, f * 6), k, j, r, y, ph, sway, fr, w, x;
  for (k = 0; k < N * up; k++) {
    r = (p.r0 || 2) + ((p.r1 || 12) - (p.r0 || 2)) * Math.pow(k / N, 0.8); y = cy + 6 - k * (H / N); sway = Math.sin(t * 0.35 + k * 0.5) * k * 0.3;
    for (j = 0; j < 3; j++) {
      ph = t + k * 0.9 + j * 2.094; fr = Math.sin(ph) > 0; w = fr ? Math.max(2, Math.round(r * 0.55)) : Math.max(1, Math.round(r * 0.25));
      x = Math.round(cx + sway + Math.cos(ph) * r - w / 2); y = Math.round(y);
      if (fr) { g.globalAlpha = a * 0.4; g.fillStyle = K; g.fillRect(x, y + 1 + Math.round(Math.sin(ph) * r * 0.3), w, 1); }
      g.globalAlpha = a * (fr ? 0.95 : 0.35); g.fillStyle = j ? p.c : (p.c2 || '#ffffff');
      g.fillRect(x, y + Math.round(Math.sin(ph) * r * 0.3), w, fr && r >= 6 ? 2 : 1);
    }
  }
} });

X.kind('fly_roar', { L: 1, draw: function (g, p, f, time, V, cx, cy) {
  var r = (p.r0 || 6) + ((p.r || 40) - (p.r0 || 6)) * ease(f), a = 1 - f * f, n = Math.max(14, Math.round(r * 0.9)), i, an, rr, x, y;
  for (i = 0; i < n; i++) {
    an = i / n * 6.2832; rr = r + (i % 2 ? 2 : -1.5); x = Math.round(cx + Math.cos(an) * rr); y = Math.round(cy + 2 + Math.sin(an) * rr * 0.62);
    g.globalAlpha = a * 0.4; g.fillStyle = K; g.fillRect(x, y + 1, 2, 1);
    g.globalAlpha = a; g.fillStyle = i % 2 ? p.c : (p.c2 || '#ffffff'); g.fillRect(x, y, 2, i % 2 ? 2 : 1);
  }
} });

X.kind('fly_breath', { L: 1, draw: function (g, p, f, time, V, cx, cy) {
  var t = f * p.dur, len = p.len || 80, front = len * Math.min(1, t / (p.adv || 0.15)), tail = f > 0.8 ? len * (f - 0.8) / 0.2 : 0, ca = Math.cos(p.a), sa = Math.sin(p.a), W = p.w || 8, fr = Math.floor(t * 24), d, w, x, y, fl, h;
  for (d = tail; d < front; d += 2) {
    w = Math.round(2 + (W - 2) * Math.min(1, d / (len * 0.4))); fl = (hs(d + fr * 7, p.sd) - 0.5) * w * 0.8; h = w >> 1;
    x = Math.round(cx + ca * d - sa * fl); y = Math.round(cy - 3 + sa * d + ca * fl);
    g.globalAlpha = 0.8; g.fillStyle = P.coal; g.fillRect(x - h, y - h, w, w);
    if (w > 2) { g.globalAlpha = 0.9; g.fillStyle = P.fire; g.fillRect(x - h + 1, y - h + 1, w - 2, w - 2); }
    if (w > 4 && hs(d + fr * 3, p.sd) > 0.35) { g.fillStyle = d < len * 0.3 ? '#ffffff' : P.flame; g.fillRect(x - h + 2, y - h + 2, w - 4, w - 4); }
  }
} });

X.kind('fly_claw', { L: 1, draw: function (g, p, f, time, V, cx, cy) {
  var q = Math.min(1, f / 0.4), k = f > 0.4 ? (f - 0.4) / 0.6 : 0, s = p.s || 8, dir = p.dir || 1, j, x0, y0;
  for (j = -1; j <= 1; j++) {
    x0 = cx - s * dir + j * 4; y0 = cy - s - 2 + Math.abs(j);
    g.globalAlpha = (1 - k) * 0.45; g.fillStyle = K; PL(g, x0 + 2 * s * dir * k * q + 1, y0 + 2 * s * k * q + 1, x0 + 2 * s * dir * q + 1, y0 + 2 * s * q + 1, 1);
    g.globalAlpha = 1 - k * 0.7; g.fillStyle = j ? p.c : '#ffffff'; PL(g, x0 + 2 * s * dir * k * q, y0 + 2 * s * k * q, x0 + 2 * s * dir * q, y0 + 2 * s * q, j ? 1 : 2);
  }
} });


function tp(c) { var p = c.ids && c.ids.length ? c.pos(c.ids[0]) : null; return p || [c.cx, c.cy]; }      // 한 사람을 겨눈 기술: 그 사람이 지금 선 자리
function head(c) { return [c.ux + c.dx * 0.4, c.uy + c.dy * 0.4 - 0.35]; }      // 탈것의 머리
function brand(c, x, y, d) { c.ring(x, y, 11, P.mark, { inv: true, w: 2, dur: 0.3, d: d || 0 }); }      // 표식
function wings(c, x, y, s, o) { o = o || {}; for (var k = -1; k <= 1; k += 2) c.fx('fly_wing', { x: x, y: y, side: k, s: s, n: o.n || 6, mem: o.mem, c: o.c || P.white, c2: o.c2 || P.grey, d: o.d || 0, dur: o.dur || 0.36 }); }
function feathers(c, x, y, n, sp, dur, c2) { c.fx('fly_feather', { x: x, y: y, n: n, sp: sp, up: Math.min(14, 5 + sp * 0.4), fall: 10 + sp * 0.5, c: P.white, c2: c2 || P.grey, dur: dur || 0.8 }); }


X.reg('cmd_fly', { cast: function (c) {
  var x = c.ux, y = c.uy;
  c.castPose(P.sky).pose('rise', 0.3, 2).sfx('fly_cry');
  c.fx('beam', { x0: x, y0: y - 0.6, x1: x, y1: y - 2.6, w: 2, c: P.sky, c2: P.white, dur: 0.22 });
  c.fx('star', { x: x, y: y - 2.7, s: 4, c: P.sky, d: 0.12, dur: 0.3 });
  c.ring(x, y, 12, P.sky, { dur: 0.35 });
  c.each(function (ax, ay, i, d) {
    if (i < 5) c.fx('fly_feather', { x: ax, y: ay - 1.0, n: 1, sp: 2, up: 4, fall: 9, c: P.white, c2: P.sky, d: 0.15 + Math.min(0.2, d * 0.04), dur: 0.6 });
    c.burst(ax, ay - 0.3, [P.sky, P.teal], 2, { up: 20, grav: -14, spd: 5, life: 0.45 });
  }, 7);
} });

X.reg('fly_dive', {
  cast: function (c) { c.pose('hop', 0.22, 9).sfx('fly_swoop'); },
  beat: function (c) {
    var t = tp(c), x = t[0], y = t[1];
    c.fx('beam', { x0: x - c.dx * 1.3, y0: y - 2.3, x1: x, y1: y, w: 2, c: P.sky, c2: P.white, dur: 0.16 });
    c.shape({ k: 'impact', x: x, y: y, dur: 0.2, c: P.white, r: 8 }).ring(x, y + 0.2, 11, P.dust, { dur: 0.28 });
    feathers(c, x, y - 0.3, 3, 9, 0.7);
    c.burst(x, y, AIR, 6, { spd: 30, up: 12, grav: 30, life: 0.35 });
    c.lunge().light(x, y, 14, P.sky, 0.38, 0.2).boom('punch');
  } });

X.reg('fly_gale', {
  cast: function (c) { c.pose('sink', 0.16, 3).sfx('fly_flap'); },
  beat: function (c) {
    var x = c.ux, y = c.uy;
    c.pose('rise', 0.3, 3); wings(c, x, y, 13);
    c.fx('fly_gust', { x: x, y: y, rad: 1, n: 10, r0: 7, r: 27, len: 7, c: P.grey, c2: P.white, dur: 0.34 });
    c.fx('shock', { x: x, y: y, r: 25, c: P.grey, w: 1, thin: 1, dust: P.dust, dur: 0.36 });
    c.hits(function (hx, hy) { c.shape({ k: 'impact', x: hx, y: hy, dur: 0.2, c: P.white, r: 7 }); c.spray(hx, hy, [P.dust, P.grey, P.white], 3, Math.atan2(hy - y, hx - x), 0.6, { spd: 40, life: 0.3 }); }, 5);
    feathers(c, x, y - 0.5, 4, 14, 0.8);
    c.light(x, y, 20, P.sky, 0.4, 0.3).shake(0.1).boom('fly_gale');
  } });

X.reg('xfly_dive', {
  cast: function (c) {
    var T = c.S.beats[0];
    c.pose('rise', T + 0.03, 34).sfx('fly_cry');
    c.fx('fly_shadow', { x: c.cx, y: c.cy, r: 11, grow: 1, a: 0.34, dur: T });      // 꽂힐 자리에 날개 그림자가 자란다
    feathers(c, c.ux, c.uy - 0.4, 3, 8, 0.7, P.teal);
    c.at(T * 0.45, function () { c.sfx('fly_swoop'); });
  },
  beat: function (c, i) {
    var t = tp(c), x = t[0], y = t[1];
    if (i === 0) {
      c.fx('beam', { x0: x - c.dx * 1.6, y0: y - 3.4, x1: x, y1: y, w: 3, c: P.teal, c2: P.white, dur: 0.2 });
      c.ghost(-c.dx * 0.35, -0.9, P.teal, 0.3, 0.5).ghost(-c.dx * 0.7, -1.8, P.teal, 0.26, 0.35);
      c.shape({ k: 'impact', x: x, y: y, dur: 0.26, c: P.white, r: 12 });
      c.fx('shock', { x: x, y: y, r: 22, c: P.teal, c2: P.white, w: 2, dust: P.dust, dur: 0.4 }); c.fx('crack', { x: x, y: y, r: 10, n: 5, dur: 2 });
      c.spray(x, y, ROCK, 10, -1.5708, 1.1, { spd: 48, grav: 150, life: 0.45, size: 2 }); c.burst(x, y, AIR, 8, { spd: 40, life: 0.3 });
      feathers(c, x, y - 0.4, 5, 12, 0.9, P.teal);
      c.lunge().light(x, y, 26, P.teal, 0.55, 0.3).shake(0.2).stop(0.05).flash(P.teal, 0.05).boom('quakeHit');
      return;
    }
    c.pose('hop', 0.3, 8);
    c.fx('fly_claw', { x: x, y: y, s: 8, dir: c.dx < 0 ? -1 : 1, c: P.teal, dur: 0.26 });
    c.shape({ k: 'impact', x: x, y: y, dur: 0.2, c: P.white, r: 8 }); brand(c, x, y, 0.06);
    c.burst(x, y, [P.white, P.teal, P.mark], 8, { spd: 44, life: 0.28 });
    c.light(x, y, 20, P.teal, 0.45, 0.25).shake(0.12).boom('slash');
  } });

X.reg('xfly_roar', {
  cast: function (c) { c.pose('rise', 0.3, 4).ring(c.ux, c.uy, 22, P.teal, { inv: true, w: 2, dur: 0.24 }); c.at(0.08, function () { c.sfx('fly_roar'); }); },
  beat: function (c, i) {
    var x = c.ux, y = c.uy, h = head(c);
    if (i === 0) {
      c.fx('fly_roar', { x: h[0], y: h[1], r0: 6, r: 38, c: P.teal, c2: P.white, dur: 0.4 }); c.fx('fly_roar', { x: h[0], y: h[1], r0: 6, r: 46, c: P.teal, c2: P.white, d: 0.09, dur: 0.42 }); c.fx('fly_roar', { x: h[0], y: h[1], r0: 4, r: 30, c: P.sky, c2: P.white, d: 0.18, dur: 0.36 });
      c.pose('shake', 0.3, 1.5);
      c.hits(function (hx, hy, k) { c.burst(hx, hy - 0.3, [P.storm, P.grey], 2, { up: -6, grav: 60, spd: 6, life: 0.4 }); if (k < 4) c.ring(hx, hy, 9, P.storm, { inv: true, dur: 0.3, d: 0.1 }); }, 6);
      c.light(x, y, 28, P.teal, 0.5, 0.35).shake(0.18).flash(P.teal, 0.04).wash(P.deep, 0.05, 0.7);
      return;
    }
    c.pose('rise', 0.3, 3).sfx('fly_flap'); wings(c, x, y, 19, { c: P.teal, c2: P.white, mem: 1, n: 5, dur: 0.4 });
    c.fx('fly_gust', { x: x, y: y, rad: 1, n: 14, r0: 10, r: 46, len: 9, c: P.grey, c2: P.white, dur: 0.4 });
    c.fx('shock', { x: x, y: y, r: 40, c: P.grey, c2: P.white, w: 2, dust: P.dust, dur: 0.45 }); c.fx('stain', { x: x, y: y, r: 26, c: P.dust, a: 0.18, dur: 2 });
    c.hits(function (hx, hy) { c.shape({ k: 'impact', x: hx, y: hy, dur: 0.22, c: P.white, r: 8 }); c.spray(hx, hy, AIR.concat([P.dust]), 3, Math.atan2(hy - y, hx - x), 0.6, { spd: 46, life: 0.3 }); }, 6);
    feathers(c, x, y - 0.5, 6, 20, 1.0, P.teal);
    c.light(x, y, 28, P.sky, 0.55, 0.35).shake(0.22).stop(0.05).boom('fly_gale').sfx('boom');
  } });

X.reg('xfly_breath', {
  cast: function (c) { var h = head(c); c.pose('back', 0.42, 3).ring(h[0], h[1], 12, P.fire, { inv: true, dur: 0.22 }).light(h[0], h[1], 14, P.fire, 0.45, 0.3).sfx('fly_roar'); },
  beat: function (c, i, last) {
    var h = head(c), T = c.tiles, n = T.length, B = c.S.beats, k, t, e = n ? T[n - 1] : [c.cx, c.cy];
    if (i === 0) { c.fx('fly_breath', { x: h[0], y: h[1], a: c.ang, len: Math.max(16, (Math.abs(e[0] - h[0]) + Math.abs(e[1] - c.uy)) * 16 + 6), w: 8, adv: 0.14, dur: B[2] - B[0] + 0.16 }); c.pose('shake', 0.5, 1).sfx('fireRoar'); }
    for (k = i * 2; k < Math.min(n, i * 2 + 2); k++) { t = T[k]; c.shape({ k: 'flame', x: t[0], y: t[1], dur: 0.5, d: (k - i * 2) * 0.06 }); }
    c.hits(function (hx, hy, q) { c.burst(hx, hy, FIRE, 3, { up: 28, grav: -18, spd: 10, life: 0.45 }); if (last && q < 4) brand(c, hx, hy, 0.05); }, 5);
    t = T[Math.min(n - 1, i * 2)] || e; c.light(t[0], t[1], 24, P.fire, 0.5, 0.3);
    if (!last) { c.shake(0.1); return; }
    if (n > 1) c.fx('stain', { x: T[1][0], y: T[1][1], r: 15, c: P.ash, a: 0.4, c2: P.fire, n: 6, dur: 2.6 });
    if (n > 3) c.fx('stain', { x: T[3][0], y: T[3][1], r: 15, c: P.ash, a: 0.4, c2: P.fire, n: 6, dur: 2.6 });
    c.fx('shock', { x: e[0], y: e[1], r: 20, c: P.fire, c2: P.flame, w: 2, dur: 0.4 });
    c.spray(e[0], e[1], FIRE, 10, c.ang, 0.8, { spd: 50, up: 10, life: 0.4 });
    c.shake(0.2).flash(P.fire, 0.05).wash(P.fire, 0.05, 0.6).boom('emberPop');
  } });


function stoopUp(c, grand) {
  var T = c.S.beats[0], x = c.cx, y = c.cy;
  c.dim(T + 0.35).pose('rise', T + 0.02, grand ? 150 : 110).ghost(0, 0, P.white, 0.4, 0.5).sfx('fly_cry').sfx('fly_flap');
  c.streak(grand ? 12 : 6, -1.5708, P.sky, 0.45, 0.25);
  feathers(c, c.ux, c.uy - 0.5, grand ? 6 : 4, 10, 1.0, P.teal);
  c.burst(c.ux, c.uy + 0.3, DUST, 8, { up: 10, grav: 40, spd: 26, life: 0.4, spread: 10 });      // 박차고 오른 자리
  c.fx('fly_shadow', { x: x, y: y, r: grand ? 17 : 14, grow: 1, a: 0.38, dur: T });
  c.ring(x, y, grand ? 30 : 24, P.sky, { inv: true, w: 2, dur: T * 0.5, d: T * 0.5 });
  if (grand) {
    c.fx('sigil', { x: x, y: y, r: 17, c: P.teal, c2: P.white, sides: 0, runes: 6, dur: T + 0.1, spin: 2 });
    c.fx('star', { x: x - c.dx * 0.5, y: y - 6.5, s: 5, c: P.white, d: T * 0.4, dur: 0.35 }); c.wash(P.deep, 0.07, T + 0.2);
  }
  c.at(T - 0.3, function () { c.sfx(grand ? 'fallWhistle' : 'fly_swoop'); });
  c.at(T - 0.2, function () { c.streak(grand ? 12 : 6, 1.5708, P.white, 0.3, 0.3); });
}
function stoop(c, grand) {
  var t = tp(c), x = t[0], y = t[1];
  c.fx('column', { x: x, y: y, w: grand ? 10 : 7, h: grand ? 112 : 96, c: P.sky, c2: P.white, a: 0.65, dur: 0.3 });
  c.ghost(0, -1.0, P.teal, 0.3, 0.5).ghost(0, -2.1, P.teal, 0.26, 0.35); if (grand) c.ghost(0, -3.2, P.teal, 0.22, 0.25);
  c.shape({ k: 'impact', x: x, y: y, dur: 0.3, c: P.white, r: grand ? 20 : 16 });
  c.fx('shock', { x: x, y: y, r: grand ? 36 : 30, c: P.sky, c2: P.white, w: 3, dust: P.dust, dur: 0.45 }); c.fx('shock', { x: x, y: y, r: grand ? 48 : 42, c: P.white, w: 1, thin: 1, dur: 0.55, d: 0.1 });
  c.fx('crack', { x: x, y: y, r: grand ? 26 : 18, n: grand ? 9 : 7, c: grand ? P.teal : null, dur: 2.6 }); c.fx('stain', { x: x, y: y, r: grand ? 22 : 16, c: P.dirt, a: 0.22, dur: 2.6 });
  c.spray(x, y, ROCK, grand ? 28 : 20, -1.5708, 1.3, { spd: 70, grav: 160, life: 0.55, size: 2 }); c.burst(x, y, AIR, grand ? 18 : 14, { spd: 60, life: 0.35, flat: true });
  feathers(c, x, y - 0.6, grand ? 12 : 8, 18, grand ? 1.6 : 1.2, P.teal);
  c.lunge().light(x, y, grand ? 44 : 36, P.sky, 0.8, 0.45).shake(grand ? 0.45 : 0.32).stop(grand ? 0.09 : 0.07).flash(P.white, grand ? 0.1 : 0.08).wash(P.sky, grand ? 0.1 : 0.06, grand ? 0.9 : 0.6).boom('quakeHit');
  if (!grand) return;
  c.near(Math.round(x), Math.round(y), 1, function (nx, ny) { if (Math.abs(nx - x) + Math.abs(ny - y) < 0.5) return; c.shape({ k: 'impact', x: nx, y: ny, dur: 0.22, c: P.teal, r: 8, d: 0.06 }); c.spray(nx, ny, ROCK, 3, Math.atan2(ny - y, nx - x), 0.8, { spd: 44, life: 0.3 }); }, 5);
  c.fx('shock', { x: x, y: y, r: 62, c: P.teal, w: 1, thin: 1, dur: 0.7, d: 0.2 });
  c.fx('fly_gust', { x: x, y: y, rad: 1, n: 14, r0: 10, r: 52, len: 9, c: P.grey, c2: P.white, dur: 0.5 });
  c.fx('emit', { x: x, y: y - 0.2, sp: 3, rate: 12, n: 1, dur: 1.1, cols: [P.dust, P.grey, P.teal], o: { up: 20, grav: -8, spd: 6, life: 0.8 } });
  c.streak(10, c.ang, P.white, 0.4, 0.22);
}
X.reg('u_stoop', { cast: function (c) { stoopUp(c, false); }, beat: function (c) { stoop(c, false); } });
X.reg('ux_stoop', { cast: function (c) { stoopUp(c, true); }, beat: function (c) { stoop(c, true); } });


function galeUp(c, grand) {
  var x = c.cx, y = c.cy, B = c.S.beats, T = B[B.length - 1];
  c.dim(T + 0.3).pose('sink', 0.3, 3).sfx('fly_flap');
  c.at(0.14, function () {
    c.pose('rise', 0.4, 3).sfx('fly_flap'); wings(c, c.ux, c.uy, grand ? 20 : 16, { dur: 0.45, mem: grand, c: grand ? P.teal : P.white, c2: grand ? P.white : P.grey });
    c.fx('fly_gust', { x: c.ux, y: c.uy - 0.2, a: c.ang, spread: 0.3, n: 8, r0: 8, r: Math.max(20, c.dist * 16), len: 9, c: P.grey, c2: P.white, dur: 0.3 });
  });
  c.fx('fly_twister', { x: x, y: y, h: grand ? 56 : 38, r0: 2, r1: grand ? 20 : 12, c: P.grey, c2: P.white, spin: 10, d: 0.12, dur: T + 0.1 });
  if (grand) { c.wash(P.storm, 0.08, T + 0.4); c.streak(12, 0.1, P.grey, T, 0.24); c.fx('sigil', { x: x, y: y, r: 36, c: P.grey, c2: P.white, sides: 0, runes: 6, spin: 3, dur: T + 0.2 }); }
  c.at(0.22, function () { c.sfx('fly_gale'); });
}
function gale(c, i, last, grand) {
  var x = c.cx, y = c.cy, R = grand ? 30 : 15;
  if (!last) {
    c.fx('arc', { x: x, y: y, r: R - 4 + i * 5, a0: i * 2.1, sw: 6.6, c: P.white, c2: P.grey, w: 1 + i, dur: 0.28 });
    c.hits(function (hx, hy) { c.shape({ k: 'impact', x: hx, y: hy, dur: 0.18, c: P.grey, r: 6 }); c.burst(hx, hy, AIR, 2, { spd: 40, life: 0.25, flat: true }); }, 3);
    c.burst(x, y, [P.dust, P.grey, P.white], 6, { spd: 50, life: 0.3, flat: true, spread: R });
    c.shake(0.1 + i * 0.05).sfx('wind'); return;
  }
  c.fx('fly_gust', { x: x, y: y, rad: 1, n: grand ? 16 : 12, r0: 8, r: grand ? 52 : 36, len: 9, c: P.grey, c2: P.white, dur: 0.4 });
  c.fx('shock', { x: x, y: y, r: grand ? 44 : 30, c: P.grey, c2: P.white, w: 3, dust: P.dust, dur: 0.45 });
  c.hits(function (hx, hy) { c.shape({ k: 'impact', x: hx, y: hy, dur: 0.22, c: P.white, r: 9 }); brand(c, hx, hy, 0.06); c.spray(hx, hy, AIR, 3, Math.atan2(hy - y, hx - x), 0.6, { spd: 50, life: 0.3 }); }, grand ? 6 : 5);
  feathers(c, x, y - 1, grand ? 10 : 7, grand ? 30 : 18, 1.2);
  c.fx('stain', { x: x, y: y, r: grand ? 30 : 18, c: P.dust, a: 0.2, dur: 2.4 });
  c.streak(grand ? 10 : 6, c.ang, P.white, 0.4, 0.25);
  c.light(x, y, 36, P.sky, 0.6, 0.4).shake(grand ? 0.4 : 0.3).stop(grand ? 0.08 : 0.06).flash(P.white, grand ? 0.09 : 0.07).wash(P.sky, 0.06, 0.6).boom('fly_gale').sfx('boom');
}
X.reg('u_gale', { cast: function (c) { galeUp(c, false); }, beat: function (c, i, last) { gale(c, i, last, false); } });
X.reg('ux_gale', { cast: function (c) { galeUp(c, true); }, beat: function (c, i, last) { gale(c, i, last, true); },
  zone: function (c, e) { c.fx('fly_twister', { x: c.cx, y: c.cy, h: 30, r0: 2, r1: 10, c: P.grey, c2: P.white, spin: 8, dur: e.dur }); },
  zoneTick: function (c) {
    c.fx('arc', { x: c.cx, y: c.cy, r: 28, a0: c.i * 1.7, sw: 6.6, c: P.white, c2: P.grey, w: 1, dur: 0.4 });
    c.hits(function (hx, hy) { c.shape({ k: 'impact', x: hx, y: hy, dur: 0.18, c: P.grey, r: 6 }); c.burst(hx, hy, AIR, 2, { spd: 40, life: 0.25, flat: true }); }, 6);
    c.sfx('wind');
  },
  zoneEnd: function (c) {
    var x = c.cx, y = c.cy;
    c.fx('fly_gust', { x: x, y: y, rad: 1, n: 14, r0: 8, r: 50, len: 9, c: P.grey, c2: P.white, dur: 0.4 }); c.fx('shock', { x: x, y: y, r: 42, c: P.grey, c2: P.white, w: 2, dust: P.dust, dur: 0.45 });
    c.hits(function (hx, hy) { c.shape({ k: 'impact', x: hx, y: hy, dur: 0.2, c: P.white, r: 7 }); c.spray(hx, hy, AIR, 3, Math.atan2(hy - y, hx - x), 0.6, { spd: 46, life: 0.3 }); }, 6);
    feathers(c, x, y - 0.8, 6, 24, 1.0); c.shake(0.18).boom('fly_gale');
  } });


function canopyUp(c, grand) {
  var x = c.ux, y = c.uy;
  c.dim(grand ? 1.3 : 1.0).pose('rise', grand ? 1.0 : 0.8, 5).sfx('fly_flap').ghost(0, 0, grand ? P.teal : P.white, 0.5, 0.4);
  c.fx('fly_shadow', { x: x, y: y, r: grand ? 64 : 42, grow: 1, a: 0.22, dur: grand ? 1.8 : 1.4 });
  wings(c, x, y - 0.9, grand ? 46 : 32, { n: 8, mem: grand, c: grand ? P.teal : P.white, c2: grand ? P.gold : P.grey, dur: grand ? 1.2 : 0.95 });
  c.fx('sigil', { x: x, y: y, r: 34, c: grand ? P.teal : P.sky, c2: P.white, sides: 0, runes: 6, dur: 1.2, spin: 0.8 });
  if (grand) { c.wash(P.deep, 0.08, 1.4); c.streak(12, 0.05, P.sky, 1.0, 0.22); }
}
function canopy(c, grand) {
  var x = c.ux, y = c.uy;
  c.sfx('fly_flap');
  c.fx('fly_feather', { x: x, y: y - 2, n: grand ? 14 : 10, sp: grand ? 60 : 38, up: 4, fall: 34, c: P.white, c2: grand ? P.teal : P.grey, dur: grand ? 1.9 : 1.5 });
  c.hits(function (ax, ay) {
    c.fx('dome', { x: ax, y: ay, r: 9, c: grand ? P.teal : P.sky, dur: 0.7 }); c.ring(ax, ay, 9, P.teal, { rise: true, dur: 0.5 });
    c.burst(ax, ay - 0.3, TEAL, 3, { up: 24, grav: -16, spd: 5, life: 0.6 });
  }, grand ? 8 : 6);
  c.fx('shock', { x: x, y: y, r: grand ? 52 : 38, c: P.sky, c2: P.white, w: 2, dur: 0.5 });
  c.light(x, y, 40, P.sky, 0.7, 0.8).shake(grand ? 0.2 : 0.12).flash(P.sky, grand ? 0.08 : 0.05).wash(grand ? P.teal : P.sky, grand ? 0.08 : 0.05, 1.0).boom('guard');
  if (!grand) return;
  c.fx('column', { x: x, y: y, w: 7, h: 100, c: P.teal, c2: P.white, a: 0.5, dur: 0.5 }); c.fx('shock', { x: x, y: y, r: 66, c: P.gold, w: 1, thin: 1, dur: 0.7, d: 0.12 });
  c.fx('emit', { x: x, y: y - 0.4, sp: 4, rate: 12, n: 1, dur: 1.2, cols: TEAL, o: { up: 26, grav: -14, spd: 5, life: 0.9 } });
}
X.reg('u_canopy', { cast: function (c) { canopyUp(c, false); }, beat: function (c) { canopy(c, false); } });
X.reg('ux_canopy', { cast: function (c) { canopyUp(c, true); }, beat: function (c) { canopy(c, true); } });
})();


















var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx; if (!X) return;
var P = X.PAL.mar = { sea: '#8fd0ff', foam: '#d6fbff', white: '#ffffff', mid: '#4fa6d8', deep: '#2f86a6', abyss: '#1d4f6e', night: '#12304a', chain: '#cdd5e3', iron: '#8f9ab3', rust: '#4a5468', dark: '#1b2030',
  cry: '#ff8a6a', gold: '#ffd98a', kr: '#356a86', dust: '#d8c39a', earth: '#a8754a', dirt: '#6f4a2c' };
var SEA = [P.foam, P.sea, P.mid], FOAM = [P.white, P.foam, P.sea], IRON = [P.white, P.chain, P.iron], DUST = [P.dust, P.earth, P.dirt], CRY = [P.cry, P.gold, P.white];
var MA = { type: 'magic', stat: 'atk' };
function ma(o) { o.type = MA.type; o.stat = MA.stat; return o; }


X.def('cmd_mar', { desc: '호령. 모든 아군의 방어 +12% (20초), 게이지 +25.' });

X.def('mar_hook', { beats: [0.14] });
X.def('mar_surge', { beats: [0.24] });

X.def('xmar_surge', { beats: [0.25, 0.62],
  eff: [ma({ t: 'dmg', m: 0.8 }), { t: 'status', s: 'wet', dur: 14 }, ma({ t: 'dmg', m: 1.2, b: 1 }), { t: 'knock', n: 2, b: 1 }],
  desc: '직선 4칸에 물결이 두 번 친다. 잔물결 80%와 젖음, 이어서 큰 물결 120%와 두 칸 밀어내기.' });

X.def('xmar_whirl', { beats: [0.3],
  eff: [ma({ t: 'dmg', m: 0.95 }), { t: 'pull', n: 1 }, { t: 'status', s: 'wet', dur: 12 }],
  zone: { dur: 3, every: 1, k: 'water', eff: [ma({ t: 'dmg', m: 0.32 }), { t: 'status', s: 'slow', dur: 3 }] },
  desc: '겨눈 2칸 반경에 소용돌이가 인다. 95%, 한 칸 끌어오고 젖게 한다. 소용돌이는 3초 돌며, 그 안의 적은 1초마다 32%와 둔화.' });

X.def('xmar_tsunami', { fall: { delay: 0.8 },
  eff: [ma({ t: 'dmg', m: 2.65 }), { t: 'knock', n: 2 }, { t: 'status', s: 'wet', dur: 14 }, { t: 'gauge', v: -40 }],
  desc: '직선 6칸에 0.8초 뒤 해일이 덮친다. 265%, 두 칸 밀어내고 젖게 하며 게이지를 깎는다. 덮치기 전에 비켜설 수 있다.' });

X.def('u_landing', { beats: [0.45] });

X.def('ux_landing', { beats: [0.5],
  eff: [ma({ t: 'dmg', m: 2.3 }), { t: 'status', s: 'wet', dur: 14 }, { t: 'gauge', v: -50 }],
  zone: { dur: 0.9, every: 0.9, k: 'water', eff: [ma({ t: 'dmg', m: 0.8 }), { t: 'pull', n: 1 }] },
  desc: '해일을 타고 직선 7칸을 달린다. 230%, 젖게 하고 게이지를 깎는다. 0.9초 뒤 뒤따르는 물결이 그 길의 적을 내 쪽으로 한 칸 쓸어 오며 80%.' });

X.def('u_warcry', { beats: [0.3] });
X.def('ux_warcry', { beats: [0.3, 0.8],
  eff: [{ t: 'buff', s: 'atk', p: 35, dur: 16 }, { t: 'gauge', v: 50 }, { t: 'cleanse' }, { t: 'buff', s: 'shd', m: 0.6, stat: 'atk', dur: 12, b: 1 }],
  desc: '모든 아군의 공격 +35% (16초), 게이지 +50, 상태 이상을 털어 낸다. 곧이어 바다가 답해 모든 아군에게 보호막(공격의 60%, 12초).' });

X.def('u_moor', { beats: [0.4, 0.8],
  eff: [{ t: 'dmg', m: 1.2 }, { t: 'status', s: 'slow', dur: 10 }, { t: 'dmg', m: 0.95, b: 1 }, { t: 'pull', n: 1, b: 1 }],
  desc: '겨눈 십자 범위에 쇠닻을 던진다. 꽂히며 120%와 둔화. 곧이어 사슬을 당겨 95%, 한 칸 끌어온다.' });

X.def('ux_moor', { beats: [0.45, 0.9],
  eff: [{ t: 'dmg', m: 1.3 }, { t: 'status', s: 'slow', dur: 6 }, { t: 'dmg', m: 0.8, b: 1 }, { t: 'pull', n: 1, b: 1 }],
  zone: { dur: 3, every: 1, k: 'water', eff: [{ t: 'dmg', m: 0.4 }, { t: 'status', s: 'slow', dur: 4 }] },
  desc: '겨눈 2칸 반경에 큰 닻이 떨어진다. 130%와 둔화. 곧이어 사슬을 당겨 80%, 한 칸 끌어온다. 그 자리는 3초 동안 깊은 물이 되어, 촉수가 그 안의 적을 1초마다 40%로 죄고 둔화시킨다.' });


X.sound('mar_chain', function (tone, noise) { [0, 0.045, 0.09].forEach(function (d) { noise(0.035, 0.1, 3400, 1.6, d); }); tone(700, 480, 0.12, 'square', 0.025); }, 3.7);      // 사슬이 풀린다
X.sound('mar_surge', function (tone, noise) { noise(0.34, 0.14, 700, 0.5, 0, 'lowpass'); tone(160, 320, 0.3, 'sine', 0.05); noise(0.2, 0.06, 2400, 0.8, 0.1); }, 1.43);      // 물이 밀려온다
X.sound('mar_splash', function (tone, noise) { noise(0.3, 0.24, 1100, 0.5); noise(0.4, 0.16, 300, 0.5, 0.03, 'lowpass'); tone(140, 60, 0.25, 'sine', 0.08); }, 1.5);      // 물마루가 부서진다
X.sound('mar_anchor', function (tone, noise) { noise(0.3, 0.3, 170, 0.6, 0, 'lowpass'); tone(100, 40, 0.3, 'square', 0.1); tone(520, 480, 0.1, 'triangle', 0.04, 0.01); noise(0.05, 0.1, 2600, 1.4, 0.02); }, 1.24);      // 쇠닻이 꽂힌다
X.sound('mar_cry', function (tone, noise) { tone(196, 294, 0.22, 'sawtooth', 0.06); tone(294, 440, 0.22, 'square', 0.035, 0.02); noise(0.16, 0.1, 1000, 0.8); tone(98, 98, 0.2, 'triangle', 0.05); }, 2.1);      // 악!
X.sound('mar_deep', function (tone, noise) { tone(70, 46, 0.45, 'sine', 0.1); noise(0.45, 0.12, 220, 0.6, 0, 'lowpass'); }, 0.8);      // 깊은 물이 운다


function disc(g, cx, cy, rx, ry) { ry = Math.max(1, Math.round(ry)); for (var y = -ry; y <= ry; y++) { var w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y * y) / (ry * ry + 0.5)))); if (w > 0) g.fillRect(Math.round(cx - w), Math.round(cy + y), w * 2, 1); } }

X.kind('mar_chain', { L: 1, draw: function (g, p, f, time, V, cx, cy) {
  var out = p.out == null ? 0.4 : p.out, q = out > 0 ? Math.min(1, f / out) : 1, r = f > out ? (f - out) / ((1 - out) || 1) : 0, ex, ey, n, i, x, y, t, sag;
  ex = (p.x1 - p.x) * 16 * q; ey = (p.y1 - p.y) * 16 * q - (p.h || 0) * 4 * q * (1 - q);
  if (p.x2 != null) { t = X.ease(Math.min(1, r / (p.pt || 0.5))); ex += (p.x2 - p.x1) * 16 * t; ey += (p.y2 - p.y1) * 16 * t; }
  sag = (p.sag || 0) * (p.taut ? Math.max(0, 1 - r * 5) : 1) * (q < 1 ? q : 1);
  n = Math.max(2, Math.round(Math.sqrt(ex * ex + ey * ey) / 3));
  g.globalAlpha = f > 0.85 ? (1 - f) / 0.15 : 1;
  for (i = 0; i <= n; i++) {
    t = i / n; x = Math.round(cx + ex * t); y = Math.round(cy - 3 + ey * t + sag * 4 * t * (1 - t));
    if (i % 2) { g.fillStyle = p.c || P.chain; g.fillRect(x - 1, y, 2, 1); } else { g.fillStyle = p.c2 || P.iron; g.fillRect(x, y - 1, 1, 3); }
  }
  if (p.hook !== 0) { x = Math.round(cx + ex); y = Math.round(cy - 3 + ey); g.fillStyle = P.dark; g.fillRect(x - 2, y - 2, 5, 5); g.fillStyle = P.white; g.fillRect(x - 1, y - 1, 3, 1); g.fillRect(x + 1, y - 1, 1, 3); g.fillStyle = P.chain; g.fillRect(x - 1, y + 1, 2, 1); }
} });

X.kind('mar_wave', { L: 1, draw: function (g, p, f, time, V, cx, cy) {
  var q = p.lin ? f : X.ease(f), dx = (p.x1 - p.x) * 16, dy = (p.y1 - p.y) * 16, hz = Math.abs(dx) >= Math.abs(dy), s = (hz ? dx : dy) >= 0 ? 1 : -1, x = Math.round(cx + dx * q), y = Math.round(cy + dy * q);
  var a = X.env(f, 0.08, 0.2), H = Math.round((p.h || 14) * X.env(f, 0.18, 0.25)), i, k, wb, xf, hw, hc;
  if (H < 2) return;
  g.globalAlpha = a * 0.5; g.fillStyle = P.foam;      // 지나온 길의 거품
  if (hz) { for (i = Math.min(cx, x); i < Math.max(cx, x); i += 3) g.fillRect(Math.round(i), y + 6 + ((i >> 1) % 2), 2, 1); } else { for (i = Math.min(cy, y); i < Math.max(cy, y); i += 3) g.fillRect(x - 4 + ((i >> 1) % 3) * 3, Math.round(i) + 5, 2, 1); }
  g.globalAlpha = a;
  if (hz) {      // 옆에서 본 물마루: 뒤로 길게 눕고, 앞은 위로 갈수록 내밀다가 끝이 말려 떨어진다
    for (i = 0; i < H; i++) {
      k = i / H; wb = Math.round((p.w || 9) * 1.5 * Math.pow(1 - k, 1.4)) + 2; xf = x + Math.round(s * k * k * (p.curl || 6));
      g.fillStyle = k > 0.74 ? P.white : k > 0.42 ? P.sea : i < 2 ? P.deep : P.mid; g.fillRect(s > 0 ? xf - wb : xf, y + 6 - i, wb, 1);
      g.fillStyle = k > 0.6 ? P.foam : P.deep; g.fillRect(s > 0 ? xf - wb : xf + wb - 1, y + 6 - i, 1, 1);
      if (k > 0.25 && i % 2 === 0) { g.fillStyle = P.foam; g.fillRect(s > 0 ? xf - 2 : xf, y + 6 - i, 2, 1); }
    }
    xf = x + Math.round(s * (p.curl || 6)); i = Math.max(2, Math.round(H * 0.16));      // 말린 끝
    g.fillStyle = P.white; g.fillRect(s > 0 ? xf : xf - i - 1, y + 7 - H, i + 1, 2); g.fillRect(s > 0 ? xf + i - 1 : xf - i - 1, y + 9 - H, 2, i);
    g.fillStyle = P.foam; g.fillRect(s > 0 ? xf + i - 2 : xf - i, y + 9 - H + i, 2, 1);
    g.fillStyle = P.white; for (i = 0; i < 4; i++) g.fillRect(x + s * (2 + i * 2) + Math.round((X.hs(i, p.sd) - 0.5) * 4), y + 6 - H - Math.round(X.hs(i + 5, p.sd) * 4 + Math.sin(time * 14 + i) * 1.5), 1, 1);
  } else {
    hw = Math.round((p.w || 9) * 0.9);
    for (i = -hw; i <= hw; i++) { hc = Math.max(2, Math.round(H * 0.7 * (1 - (i / hw) * (i / hw) * 0.6))); g.fillStyle = P.mid; g.fillRect(x + i, y + 6 - hc, 1, hc); g.fillStyle = (i + Math.floor(time * 10)) % 3 ? P.sea : P.foam; g.fillRect(x + i, y + 6 - hc, 1, Math.max(1, hc >> 1)); g.fillStyle = P.white; g.fillRect(x + i, y + 5 - hc - (i & 1), 1, 2); }
  }
} });

X.kind('mar_whirl', { L: 0, draw: function (g, p, f, time, V, cx, cy) {
  var r = (p.r || 30) * (p.grow ? Math.min(1, 0.3 + f * 3) : Math.min(1, 0.5 + f * 6)), a = X.env(f, 0.08, 0.2) * (p.a || 0.9), arms = p.arms || 3, n = Math.max(8, Math.round(r * 0.7)), j, i, t, rr, an, sp = (p.spin || 3.2) * time, y0 = cy + 5;
  g.globalAlpha = a * 0.36; g.fillStyle = P.abyss; disc(g, cx, y0, r, r * 0.5);
  g.globalAlpha = a * 0.55; g.fillStyle = P.night; disc(g, cx, y0, r * 0.26, r * 0.13);
  for (j = 0; j < arms; j++) for (i = 0; i < n; i++) {
    t = i / n; rr = r * (0.12 + 0.88 * t); an = j / arms * 6.2832 + t * 3.6 - sp;
    g.globalAlpha = a * (0.35 + 0.65 * t); g.fillStyle = i % 4 === 0 ? P.white : t > 0.6 ? P.foam : P.sea;
    g.fillRect(Math.round(cx + Math.cos(an) * rr), Math.round(y0 + Math.sin(an) * rr * 0.5), t > 0.5 ? 2 : 1, 1);
  }
} });

var ANCH = [[3, 3], [3, 1, 5, 1], [3, 3], [1, 7], [4, 1], [4, 1], [0, 1, 4, 1, 8, 1], [0, 2, 4, 1, 7, 2], [1, 2, 4, 1, 6, 2], [2, 5], [3, 3]];
function anchor(g, x, y, s, c, c2) {
  var r, k, R, top = y - ANCH.length * s, lx = x - Math.round(4.5 * s);
  g.fillStyle = P.dark; for (r = 0; r < ANCH.length; r++) { R = ANCH[r]; for (k = 0; k < R.length; k += 2) g.fillRect(lx + R[k] * s - 1, top + r * s - 1, R[k + 1] * s + 2, s + 2); }
  g.fillStyle = c; for (r = 0; r < ANCH.length; r++) { R = ANCH[r]; for (k = 0; k < R.length; k += 2) g.fillRect(lx + R[k] * s, top + r * s, R[k + 1] * s, s); }
  g.fillStyle = c2; for (r = 3; r < ANCH.length; r++) { R = ANCH[r]; g.fillRect(lx + R[0] * s, top + r * s, 1, s); } g.fillRect(lx + 4 * s, top + 3 * s, 1, 6 * s);
}
X.kind('mar_anchor', { L: 1, draw: function (g, p, f, time, V, cx, cy) {
  var s = p.s || 1, x = cx, y = cy + 6, q = 1;
  if (p.x1 != null) { q = Math.min(1, f / (p.ft || 0.5)); x += (p.x1 - p.x) * 16 * q; y += (p.y1 - p.y) * 16 * q - (p.h || 0) * 4 * q * (1 - q); }
  else if (p.fall) { q = Math.min(1, f / (p.ft || 0.2)); y -= (1 - q * q) * p.fall; }
  g.globalAlpha = f > 0.85 ? (1 - f) / 0.15 : Math.min(1, f * 10);
  anchor(g, Math.round(x), Math.round(y) + (q >= 1 ? s : 0), s, p.c || P.chain, p.c2 || P.white);
} });

X.kind('mar_tent', { L: 1, draw: function (g, p, f, time, V, cx, cy) {
  var H = p.h || 22, up = p.up || 0.1, q = f < up ? X.ease(f / up) : f > 0.85 ? (1 - f) / 0.15 : 1, h = Math.round(H * q), i, w, x, k;
  for (i = 0; i < h; i++) {
    k = i / H; w = Math.max(1, Math.round((p.w || 4) * (1 - k * 0.75))); x = Math.round(cx + Math.sin(i * 0.3 + time * (p.spd || 4) + (p.sd || 0)) * k * (p.sw || 4) + (p.lean || 0) * k * k - w / 2);
    g.fillStyle = P.dark; g.fillRect(x - 1, cy + 6 - i, w + 2, 1);
    g.fillStyle = p.c || P.kr; g.fillRect(x, cy + 6 - i, w, 1); g.fillStyle = p.c2 || P.sea; g.fillRect(x, cy + 6 - i, 1, 1);
    if (i % 3 === 1 && w > 1) { g.fillStyle = P.foam; g.fillRect(x + w - 1, cy + 6 - i, 1, 1); }
  }
} });


function lane(c) { var T = c.tiles, i, d, bd = -1, e = null; for (i = 0; i < T.length; i++) { d = Math.abs(T[i][0] - c.ux) + Math.abs(T[i][1] - c.uy); if (d > bd) { bd = d; e = T[i]; } } return e ? { x: e[0], y: e[1], n: Math.max(1, Math.round(bd)) } : { x: c.ux + c.dx, y: c.uy + c.dy, n: 1 }; }
function hand(c) { return [c.ux + c.dx * 0.3, c.uy + c.dy * 0.3]; }
function wave(c, x0, y0, x1, y1, o) { o = o || {}; return c.fx('mar_wave', { x: x0, y: y0, x1: x1, y1: y1, h: o.h || 14, w: o.w || 9, curl: o.curl, lin: o.lin, d: o.d || 0, dur: o.dur || 0.35 }); }

function splash(c, x, y, n, sp) { c.spray(x, y, FOAM, n, -1.5708, 0.9, { spd: sp || 50, grav: 140, life: 0.45, size: 2 }); }
function drops(c, x, y, n) { c.burst(x, y, SEA, n, { spd: 30, up: 10, grav: 90, life: 0.4 }); }
function wet(c, x, y, r, dur, a) { return c.fx('stain', { x: x, y: y, r: r, c: P.mid, a: a || 0.26, c2: P.foam, n: 6, grow: 1, dur: dur || 2.5 }); }


X.reg('cmd_mar', { cast: function (c) {
  c.pose('sink', 0.3, 2).sfx('shout').ring(c.ux, c.uy, 12, P.sea, { dur: 0.3 });
  c.each(function (x, y, i, d) { c.fx('mar_anchor', { x: x + 0.36, y: y, s: 1, fall: 9, ft: 0.25, d: 0.05 + Math.min(0.2, d * 0.04), dur: 0.6 }); c.burst(x + 0.36, y + 0.3, [P.sea, P.chain], 1, { up: 14, spd: 8, life: 0.35 }); }, 6);
} });

X.reg('mar_hook', {
  cast: function (c) { var h = hand(c); c.pose('back', 0.26, 2).sfx('mar_chain'); c.fx('mar_chain', { x: h[0], y: h[1], x1: c.cx, y1: c.cy, out: 1, sag: 1, dur: 0.14 }); },
  beat: function (c) {
    var h = hand(c), x = c.cx, y = c.cy, fx = x, fy = y;
    c.hits(function (hx, hy, k, w) { x = hx; y = hy; fx = w.x; fy = w.y; }, 1);
    c.fx('mar_chain', { x: h[0], y: h[1], x1: x, y1: y, x2: fx, y2: fy, out: 0, pt: 0.45, dur: 0.36 });
    c.shape({ k: 'impact', x: x, y: y, dur: 0.2, c: P.white, r: 7 }).ring(x, y, 9, P.chain, { inv: true, dur: 0.25 });
    c.burst(x, y, IRON, 6, { spd: 34, life: 0.22 }); c.spray(fx, fy + 0.3, DUST, 3, c.ang + 3.1416, 0.5, { spd: 26, life: 0.3 });
    c.light(x, y, 14, P.chain, 0.35, 0.2).boom('hook');
  } });

X.reg('mar_surge', {
  cast: function (c) {
    var e = lane(c);
    c.pose('back', 0.34, 3).sfx('mar_surge').ring(c.ux, c.uy, 12, P.sea, { inv: true, dur: 0.22 });
    wave(c, c.ux + c.dx * 0.3, c.uy + c.dy * 0.3, e.x + c.dx * 0.4, e.y + c.dy * 0.4, { h: 13, dur: 0.4 });
  },
  beat: function (c) {
    var e = lane(c), mx = (c.ux + e.x) / 2 + c.dx * 0.5, my = (c.uy + e.y) / 2 + c.dy * 0.5;
    c.hits(function (hx, hy) { c.shape({ k: 'impact', x: hx, y: hy, dur: 0.2, c: P.foam, r: 7 }); splash(c, hx, hy, 4); }, 3);
    wet(c, mx, my, 13 + e.n * 2, 2.4); drops(c, e.x, e.y, 8);
    c.fx('shock', { x: e.x, y: e.y, r: 15, c: P.sea, c2: P.foam, w: 1, dur: 0.35, thin: 1 });
    c.lunge().light(mx, my, 20, P.sea, 0.4, 0.3).shake(0.1).boom('mar_splash');
  } });

X.reg('xmar_surge', {
  cast: function (c) {
    var e = lane(c);
    c.pose('back', 0.3, 3).sfx('mar_surge').ghost(-c.dx * 0.25, -c.dy * 0.25, P.sea, 0.3, 0.4);
    wave(c, c.ux + c.dx * 0.3, c.uy + c.dy * 0.3, e.x + c.dx * 0.3, e.y + c.dy * 0.3, { h: 9, w: 7, dur: 0.4 });
  },
  beat: function (c, i) {
    var e = lane(c), x0 = c.ux + c.dx * 0.3, y0 = c.uy + c.dy * 0.3, mx = (c.ux + e.x) / 2 + c.dx * 0.5, my = (c.uy + e.y) / 2 + c.dy * 0.5;
    if (i === 0) {
      c.hits(function (hx, hy) { drops(c, hx, hy, 3); c.ring(hx, hy, 8, P.sea, { dur: 0.25 }); }, 4);
      c.shake(0.08).sfx('water'); c.pose('back', 0.36, 5);
      c.at(0.07, function () { wave(c, x0 - c.dx * 0.6, y0 - c.dy * 0.6, e.x + c.dx * 1.6, e.y + c.dy * 1.6, { h: 22, w: 13, curl: 9, dur: 0.48 }); c.sfx('mar_surge'); });      // 0.3초 뒤(둘째 박자)에 닿는다
      return;
    }
    c.hits(function (hx, hy) { c.shape({ k: 'impact', x: hx, y: hy, dur: 0.24, c: P.white, r: 10 }); splash(c, hx, hy, 5, 64); }, 4);
    wet(c, mx, my, 16 + e.n * 3, 3); wet(c, e.x + c.dx, e.y + c.dy, 12, 2.6, 0.2);
    c.fx('shock', { x: mx, y: my, r: 30, c: P.sea, c2: P.foam, w: 2, dur: 0.4 }); c.fx('beam', { x0: x0, y0: y0 + 0.3, x1: e.x + c.dx * 1.5, y1: e.y + c.dy * 1.5 + 0.3, w: 3, c: P.foam, c2: P.white, dur: 0.3 });
    c.burst(mx, my, FOAM, 12, { up: 18, grav: 80, spd: 50, life: 0.5, spread: e.n * 8 });
    c.ghost(c.dx * 0.25, c.dy * 0.25, P.foam, 0.26, 0.35);
    c.lunge().light(mx, my, 28, P.sea, 0.6, 0.35).shake(0.2).stop(0.05).flash(P.foam, 0.05).wash(P.deep, 0.05, 0.6).boom('mar_splash');
  } });

X.reg('xmar_whirl', {
  cast: function (c) { c.castPose(P.sea).pose('rise', 0.4, 2).sfx('mar_deep').ghost(0, 0, P.sea, 0.35, 0.35); c.fx('mar_whirl', { x: c.cx, y: c.cy, r: 12, grow: 1, spin: 5, dur: 0.36 }); },
  beat: function (c) {
    var x = c.cx, y = c.cy, D = c.S.zone.dur;
    c.fx('mar_whirl', { x: x, y: y, r: 36, spin: 3.4, dur: D + 0.35 });
    c.fx('shock', { x: x, y: y, r: 38, c: P.sea, c2: P.foam, w: 2, dur: 0.45 });
    c.hits(function (hx, hy, k, w) { c.shape({ k: 'impact', x: hx, y: hy, dur: 0.22, c: P.foam, r: 8 }); c.line(hx, hy, w.x, w.y, P.foam, { dur: 0.2 }); splash(c, hx, hy, 3); }, 5);
    c.burst(x, y, FOAM, 14, { spd: 60, up: 8, grav: 60, life: 0.45, spread: 20, flat: true });
    c.light(x, y, 28, P.sea, 0.55, 0.4).shake(0.16).stop(0.04).flash(P.sea, 0.05).wash(P.deep, 0.05, 0.7).boom('mar_splash');
  },
  zoneTick: function (c) {
    c.hits(function (x, y) { c.ring(x, y, 8, P.foam, { inv: true, dur: 0.35 }); c.burst(x, y + 0.2, SEA, 2, { up: 16, grav: 60, spd: 14, life: 0.35 }); }, 6);
    c.sfx('water');
  },
  zoneEnd: function (c) { c.fx('shock', { x: c.cx, y: c.cy, r: 30, c: P.foam, w: 1, dur: 0.4, thin: 1 }); drops(c, c.cx, c.cy, 8); } });

X.reg('xmar_tsunami', {
  cast: function (c) { c.pose('back', 0.6, 4).sfx('mar_deep').ghost(0, 0, P.sea, 0.4, 0.35); },
  mark: function (c, e) {
    var T = e.dur, L = lane(c), bx = c.ux - c.dx * 0.9, by = c.uy - c.dy * 0.9, ex = L.x + c.dx * 0.6, ey = L.y + c.dy * 0.6, a = c.ang, n = L.n;
    c.fx('beam', { x0: L.x, y0: L.y + 0.35, x1: c.ux, y1: c.uy + 0.35, w: 2, c: P.foam, c2: P.sea, dur: T * 0.7 });      // 빠지는 물
    c.spray((c.ux + L.x) / 2, (c.uy + L.y) / 2 + 0.3, SEA, 10, a + 3.1416, 0.25, { spd: 70, grav: 0, life: 0.4, spread: n * 9 });
    wave(c, bx, by, bx + c.dx * 0.01, by + c.dy * 0.01, { h: 20, w: 12, curl: 3, lin: 1, dur: T - 0.2 });      // 뒤에 서는 물의 벽
    c.at(Math.max(0, T - 0.42), function () { c.sfx('mar_surge'); });
    c.at(Math.max(0, T - 0.3), function () { wave(c, bx, by, ex, ey, { h: 27, w: 15, curl: 10, dur: 0.5 }); wave(c, bx - c.dx * 0.8, by - c.dy * 0.8, ex - c.dx * 0.6, ey - c.dy * 0.6, { h: 16, w: 10, d: 0.09, dur: 0.5 }); });
    c.L = L;
  },
  beat: function (c) {
    var L = c.L || lane(c), x0 = c.ux, y0 = c.uy, mx = (x0 + L.x) / 2, my = (y0 + L.y) / 2;
    c.hits(function (hx, hy) { var d = Math.abs(hx - x0) + Math.abs(hy - y0); c.at(Math.min(0.12, d * 0.02), function () { c.shape({ k: 'impact', x: hx, y: hy, dur: 0.24, c: P.white, r: 10 }); splash(c, hx, hy, 5, 66); }); }, 5);
    wet(c, x0 + (L.x - x0) * 0.3, y0 + (L.y - y0) * 0.3, 20, 3.2); wet(c, x0 + (L.x - x0) * 0.75, y0 + (L.y - y0) * 0.75, 20, 3.4);
    c.fx('shock', { x: mx, y: my, r: 34, c: P.sea, c2: P.foam, w: 3, dur: 0.45 }); c.fx('shock', { x: L.x, y: L.y, r: 24, c: P.foam, w: 1, dur: 0.5, d: 0.1, thin: 1 });
    c.fx('beam', { x0: x0, y0: y0 + 0.3, x1: L.x + c.dx, y1: L.y + c.dy + 0.3, w: 4, c: P.foam, c2: P.white, dur: 0.34 });
    c.burst(mx, my, FOAM, 14, { up: 20, grav: 80, spd: 56, life: 0.55, spread: L.n * 9 });
    c.light(mx, my, 28, P.sea, 0.6, 0.4).shake(0.22).stop(0.05).flash(P.foam, 0.06).wash(P.deep, 0.05, 0.7).boom('mar_splash');
  } });


function landUp(c, grand) {
  var T = grand ? 0.5 : 0.45, x = c.ux, y = c.uy;
  c.dim(grand ? 1.2 : 0.9).pose('rise', T + 0.1, grand ? 5 : 4).sfx('mar_surge').ghost(0, 0, P.sea, 0.4, 0.4);
  c.ring(x, y, grand ? 28 : 22, P.sea, { inv: true, w: 2, dur: T * 0.7 }).ring(x, y, 14, P.foam, { inv: true, dur: T * 0.6, d: 0.12 });
  wave(c, x - c.dx * 0.5, y - c.dy * 0.5 + 0.1, x - c.dx * 0.49, y - c.dy * 0.49 + 0.1, { h: grand ? 18 : 14, w: 13, curl: 3, lin: 1, dur: T + 0.05 });
  c.fx('emit', { x: x, y: y + 0.3, sp: 1.2, rate: 22, n: 1, dur: T - 0.05, cols: SEA, o: { up: 26, grav: -10, spd: 8, life: 0.4 } });
  c.at(T * 0.5, function () { c.streak(grand ? 12 : 6, c.ang, P.foam, T * 0.9 + 0.2, 0.28); });
}
function land(c, grand) {
  var e = lane(c), n = e.n, x0 = c.ux, y0 = c.uy, lx = c.u.x, ly = c.u.y, mx = (x0 + e.x) / 2, my = (y0 + e.y) / 2;
  wave(c, x0, y0, e.x + c.dx * 0.4, e.y + c.dy * 0.4, { h: grand ? 30 : 24, w: grand ? 17 : 14, curl: 10, dur: 0.34 });
  wave(c, x0 - c.dx * 0.7, y0 - c.dy * 0.7, e.x - c.dx * 0.5, e.y - c.dy * 0.5, { h: grand ? 18 : 14, w: 10, d: 0.06, dur: 0.36 });
  c.fx('beam', { x0: x0, y0: y0 + 0.3, x1: e.x, y1: e.y + 0.3, w: grand ? 5 : 4, c: P.sea, c2: P.foam, dur: 0.4 });
  c.hits(function (hx, hy) { var d = Math.abs(hx - x0) + Math.abs(hy - y0); c.at(Math.min(0.16, d * 0.025), function () { c.shape({ k: 'impact', x: hx, y: hy, dur: 0.26, c: P.white, r: 11 }); splash(c, hx, hy, 5, 70); }); }, 5);
  c.ghost(c.dx * n * 0.35, c.dy * n * 0.35, P.sea, 0.34, 0.45).ghost(c.dx * n * 0.7, c.dy * n * 0.7, P.foam, 0.4, 0.4);
  wet(c, x0 + (e.x - x0) * 0.3, y0 + (e.y - y0) * 0.3, 18, 3.2); wet(c, x0 + (e.x - x0) * 0.8, y0 + (e.y - y0) * 0.8, 18, 3.4);
  c.burst(mx, my, FOAM, 16, { up: 22, grav: 80, spd: 60, life: 0.55, spread: n * 9 });
  c.at(0.16, function () {      // 뭍에 내려선다
    c.fx('column', { x: lx, y: ly, w: grand ? 8 : 6, h: grand ? 64 : 48, c: P.sea, c2: P.foam, a: 0.55, dur: 0.34 });
    c.fx('shock', { x: lx, y: ly, r: grand ? 34 : 28, c: P.sea, c2: P.foam, w: 3, dur: 0.45 }); splash(c, lx, ly, grand ? 16 : 12, 84);
    if (grand) c.fx('shock', { x: lx, y: ly, r: 50, c: P.foam, w: 1, dur: 0.65, d: 0.1 });
  });
  c.lunge().light(mx, my, grand ? 44 : 36, P.sea, 0.8, 0.45).shake(grand ? 0.42 : 0.32).stop(grand ? 0.09 : 0.07).flash(P.foam, grand ? 0.1 : 0.08).wash(P.deep, grand ? 0.1 : 0.07, 0.8).boom('mar_splash');
  if (grand) c.fx('emit', { x: mx, y: my, sp: n * 0.9, rate: 14, n: 1, dur: 0.9, cols: FOAM, o: { up: 22, grav: -8, spd: 5, life: 0.7 } });
}

function follow(c) {
  var T = c.tiles, n = T.length, a, b;
  if (!n) return;
  a = T[0]; b = T[n - 1];
  wave(c, a[0] - (b[0] - a[0]) / n * 0.5, a[1] - (b[1] - a[1]) / n * 0.5, b[0], b[1], { h: 20, w: 13, curl: 8, dur: 0.38 });
  c.fx('beam', { x0: a[0], y0: a[1] + 0.3, x1: b[0], y1: b[1] + 0.3, w: 3, c: P.foam, c2: P.white, dur: 0.34 });
  c.hits(function (x, y, k, w) { c.shape({ k: 'impact', x: x, y: y, dur: 0.22, c: P.foam, r: 9 }); c.line(x, y, w.x, w.y, P.foam, { dur: 0.22 }); splash(c, x, y, 4, 56); }, 5);
  c.fx('shock', { x: c.cx, y: c.cy, r: 30, c: P.sea, c2: P.foam, w: 2, dur: 0.4 }); c.burst(c.cx, c.cy, FOAM, 10, { up: 18, grav: 80, spd: 50, life: 0.5, spread: n * 8 });
  c.light(c.cx, c.cy, 28, P.sea, 0.55, 0.35).flash(P.foam, 0.05).wash(P.deep, 0.05, 0.6).shake(0.2).boom('mar_splash');
}
X.reg('u_landing', { cast: function (c) { landUp(c, false); }, beat: function (c) { land(c, false); } });
X.reg('ux_landing', { cast: function (c) { landUp(c, true); }, beat: function (c) { land(c, true); }, zoneEnd: follow });


function cryUp(c, grand) {
  c.dim(grand ? 1.5 : 1.0).pose('sink', 0.3, 3).ghost(0, 0, P.cry, 0.3, 0.35);
  c.ring(c.ux, c.uy, 26, P.cry, { inv: true, w: 2, dur: 0.28 }).ring(c.ux, c.uy, 16, P.gold, { inv: true, dur: 0.24, d: 0.06 });
}
function cry(c, i, last, grand) {
  var x = c.ux, y = c.uy, f = c.u.face < 0 ? -1 : 1;
  if (i === 0) {
    c.pose('hop', 0.3, 5).float(x, y + 0.3, '악!', P.cry, { dx: f * 16, big: true, life: 0.7 });
    c.fx('cone', { x: x + f * 0.3, y: y - 0.3, a: f > 0 ? 0 : 3.1416, spread: 0.9, len: grand ? 52 : 44, c: P.cry, c2: P.gold, dur: 0.45 });
    c.fx('cone', { x: x - f * 0.3, y: y - 0.3, a: f > 0 ? 3.1416 : 0, spread: 0.9, len: grand ? 46 : 38, c: P.gold, c2: P.white, dur: 0.45, d: 0.04 });
    c.fx('shock', { x: x, y: y, r: 32, c: P.cry, c2: P.gold, w: 3, dur: 0.45 }); c.fx('shock', { x: x, y: y, r: 54, c: P.white, w: 1, dur: 0.6, d: 0.1, thin: 1 });
    c.each(function (ax, ay, k, d) { c.at(Math.min(0.3, d * 0.05), function () { c.ring(ax, ay, 9, P.cry, { w: 2, dur: 0.35 }); c.burst(ax, ay - 0.3, CRY, 3, { up: 26, grav: -18, spd: 6, life: 0.6 }); c.spray(ax, ay - 0.2, SEA, 2, 1.5708, 0.5, { spd: 30, grav: 120, life: 0.35 }); }); }, 8);
    c.burst(x, y - 0.3, CRY, 14, { spd: 70, life: 0.35, flat: true });
    c.light(x, y, 36, P.cry, 0.7, 0.4).shake(grand ? 0.3 : 0.26).stop(0.05).flash(P.cry, 0.07).wash(P.cry, 0.06, 0.8).boom('mar_cry');
    if (!grand) c.streak(6, -1.5708, P.gold, 0.5, 0.24);
    return;
  }

  c.fx('shock', { x: x, y: y, r: 44, c: P.sea, c2: P.foam, w: 3, dur: 0.5 }); c.fx('shock', { x: x, y: y, r: 66, c: P.foam, w: 1, dur: 0.7, d: 0.1 });
  c.fx('column', { x: x, y: y, w: 8, h: 80, c: P.sea, c2: P.foam, a: 0.5, dur: 0.45 }); c.fx('mar_whirl', { x: x, y: y, r: 26, spin: 5, a: 0.7, dur: 0.9 });
  c.each(function (ax, ay, k, d) { c.at(Math.min(0.3, d * 0.05), function () { c.fx('dome', { x: ax, y: ay, r: 10, c: P.sea, c2: P.foam, dur: 0.9 }); splash(c, ax, ay + 0.2, 3, 44); }); }, 8);
  splash(c, x, y, 16, 90); c.streak(10, -1.5708, P.foam, 0.7, 0.26);
  c.fx('emit', { x: x, y: y - 0.3, sp: 4, rate: 14, n: 1, dur: 1.1, cols: FOAM, o: { up: 24, grav: -12, spd: 5, life: 0.8 } });
  c.light(x, y, 44, P.sea, 0.8, 0.6).shake(0.4).stop(0.08).flash(P.foam, 0.1).wash(P.deep, 0.1, 1.0).boom('mar_splash');
}
X.reg('u_warcry', { cast: function (c) { cryUp(c, false); }, beat: function (c, i, last) { cry(c, i, last, false); } });
X.reg('ux_warcry', { cast: function (c) { cryUp(c, true); }, beat: function (c, i, last) { cry(c, i, last, true); } });


function moorUp(c, grand) {
  var h = hand(c), T = grand ? 0.45 : 0.4, s = grand ? 3 : 2;
  c.dim(grand ? 1.4 : 1.0).pose('back', T + 0.1, grand ? 6 : 5).sfx('mar_chain').ghost(-c.dx * 0.25, -c.dy * 0.25, P.chain, 0.3, 0.4);
  c.fx('mar_anchor', { x: h[0], y: h[1], x1: c.cx, y1: c.cy, h: grand ? 20 : 14, ft: 1, s: s, dur: T });
  c.fx('mar_chain', { x: h[0], y: h[1], x1: c.cx, y1: c.cy - 0.5, h: grand ? 20 : 14, out: 1, sag: -2, hook: 0, dur: T });
  c.fx('shadow', { x: c.cx, y: c.cy, r: grand ? 16 : 11, dur: T });
  c.at(T * 0.45, function () { c.streak(grand ? 10 : 6, c.ang, P.chain, T * 0.8, 0.26); c.sfx('fallWhistle'); });
}
function moor(c, i, last, grand) {
  var h = hand(c), x = c.cx, y = c.cy, s = grand ? 3 : 2, D = grand ? c.S.zone.dur : 0, k, a;
  if (i === 0) {      // 꽂힌다
    c.fx('mar_anchor', { x: x, y: y, s: s, dur: grand ? 1.1 : 1.0 });
    c.fx('mar_chain', { x: h[0], y: h[1], x1: x, y1: y - 0.5, out: 0, sag: 2.5, hook: 0, dur: grand ? 0.47 : 0.42 });
    c.fx('shock', { x: x, y: y, r: grand ? 36 : 26, c: P.chain, c2: P.white, w: 3, dust: P.dust, dur: 0.45 }); c.fx('crack', { x: x, y: y, r: grand ? 22 : 15, n: grand ? 8 : 6, dur: 2.6 });
    c.hits(function (hx, hy) { c.shape({ k: 'impact', x: hx, y: hy, dur: 0.24, c: P.white, r: 9 }); }, 5);
    c.spray(x, y, DUST, grand ? 20 : 16, -1.5708, 1.3, { spd: 60, grav: 160, life: 0.5, size: 2 }); c.burst(x, y, IRON, 10, { spd: 50, life: 0.26 });
    c.light(x, y, 36, P.chain, 0.7, 0.35).shake(grand ? 0.36 : 0.28).stop(0.06).flash(P.chain, 0.07).boom('mar_anchor');
    c.at(0.16, function () { c.pose('back', 0.34, 5); });
    return;
  }

  c.fx('mar_chain', { x: h[0], y: h[1], x1: x, y1: y - 0.5, out: 0, hook: 0, c: P.white, dur: 0.3 });
  c.fx('beam', { x0: x, y0: y + 0.35, x1: x - c.dx * 1.2, y1: y - c.dy * 1.2 + 0.35, w: 3, c: P.dirt, c2: P.dust, dur: 0.5 });      // 닻이 긁은 고랑
  c.hits(function (hx, hy, k, w) { c.shape({ k: 'impact', x: hx, y: hy, dur: 0.22, c: P.chain, r: 8 }); c.line(hx, hy, w.x, w.y, P.chain, { dur: 0.22, w: 1 }); c.spray(hx, hy + 0.3, DUST, 3, c.ang + 3.1416, 0.5, { spd: 36, life: 0.3 }); }, 5);
  c.fx('shock', { x: x, y: y, r: grand ? 30 : 22, c: P.chain, w: 2, dust: P.dust, dur: 0.4, thin: 1 });
  c.light(x, y, 28, P.chain, 0.5, 0.3).shake(grand ? 0.3 : 0.24).stop(0.05).flash(P.white, grand ? 0.06 : 0.05).boom('hook').sfx('mar_chain');
  if (!grand) { c.wash(P.deep, 0.05, 0.6); return; }

  c.fx('stain', { x: x, y: y, r: 34, c: P.night, a: 0.4, c2: P.sea, n: 10, grow: 1, dur: D + 0.4 }); c.fx('mar_whirl', { x: x, y: y, r: 30, spin: 1.6, a: 0.6, dur: D + 0.3 });
  for (k = 0; k < 4; k++) { a = k / 4 * 6.2832 + 0.6; c.fx('mar_tent', { x: x + Math.cos(a) * 1.5, y: y + Math.sin(a) * 0.95, h: 20 + (k % 2) * 5, w: 4, sw: 4, lean: -Math.cos(a) * 6, up: 0.08, d: 0.1 + k * 0.06, dur: D + 0.1 }); }
  c.fx('shock', { x: x, y: y, r: 52, c: P.sea, c2: P.foam, w: 1, dur: 0.65, d: 0.1 }); splash(c, x, y, 16, 80);
  c.fx('emit', { x: x, y: y, sp: 3, rate: 8, n: 1, dur: 1.4, cols: SEA, o: { up: 20, grav: -10, spd: 4, life: 0.8 } });
  c.wash(P.night, 0.1, 1.2).sfx('mar_deep');
}
X.reg('u_moor', { cast: function (c) { moorUp(c, false); }, beat: function (c, i, last) { moor(c, i, last, false); } });
X.reg('ux_moor', { cast: function (c) { moorUp(c, true); }, beat: function (c, i, last) { moor(c, i, last, true); },
  zoneTick: function (c) {
    c.hits(function (x, y, k) { c.fx('mar_tent', { x: x + 0.35, y: y + 0.1, h: 13, w: 3, sw: 3, lean: -5, up: 0.2, d: k * 0.04, dur: 0.5 }); c.ring(x, y, 8, P.sea, { inv: true, dur: 0.35 }); c.burst(x, y + 0.2, SEA, 2, { up: 16, grav: 60, spd: 14, life: 0.35 }); }, 5);
    c.sfx('mar_deep');
  },
  zoneEnd: function (c) { c.fx('shock', { x: c.cx, y: c.cy, r: 32, c: P.foam, w: 1, dur: 0.4, thin: 1 }); drops(c, c.cx, c.cy, 10); } });
})();


















var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx; if (!X) return;
var P = X.PAL.pike = { steel: '#bff0d8', pale: '#e8fff4', white: '#ffffff', teal: '#4c9a8a', deep: '#2c6a60', leaf: '#b6f0a0', wood: '#b08a5a', bark: '#7a5a36', iron: '#8f9ab3', dark: '#1b2a26',
  dust: '#d8c39a', earth: '#a8754a', dirt: '#6f4a2c', wine: '#a8324a', lees: '#5a1a2a', candle: '#ffd98a', flame: '#ff9a3c', smoke: '#9aa0a8' };
var STEEL = [P.pale, P.steel, P.teal], DUST = [P.dust, P.earth, P.dirt], WOOD = [P.wood, P.bark, P.dust], WINE = [P.wine, P.lees, P.pale];


X.def('cmd_pike', { desc: '호령. 모든 아군의 방어 +15%, 공격 +5% (25초).' });

X.def('pike_pin', { beats: [0.12] });
X.def('pike_skewer', { beats: [0.14] });

X.def('xpike_skewer', { beats: [0.18, 0.5],
  eff: [{ t: 'dmg', m: 1.05, vs: 'slow', vx: 1.4 }, { t: 'dmg', m: 1.35, vs: 'slow', vx: 1.4, b: 1 }, { t: 'status', s: 'slow', dur: 8, b: 1 }],
  desc: '직선 4칸을 꿰뚫고(105%) 비틀어 뽑는다(135%). 둔화된 적에게 1.4배. 뽑힌 적은 둔화.' });

X.def('xpike_forest', { beats: [0.3],
  eff: [{ t: 'dmg', m: 1.4 }, { t: 'status', s: 'slow', dur: 10 }, { t: 'buff', s: 'ctr', p: 80, dur: 12, to: 'self' }],
  zone: { dur: 4.5, every: 1.5, k: 'wind', eff: [{ t: 'dmg', m: 0.3 }] },
  desc: '둘레 2칸에 창의 숲이 솟는다. 적에게 140%와 둔화, 12초 동안 붙어 때린 적을 80%로 되찌른다. 숲은 4.5초 서 있고, 그 안의 적은 1.5초마다 30%.' });

X.def('xpike_lance', { fall: { delay: 0.7 }, beats: [0, 0.2, 0.42],
  eff: [{ t: 'dmg', m: 0.75, vs: 'slow', vx: 1.3 }, { t: 'dmg', m: 0.75, vs: 'slow', vx: 1.3, b: 1 }, { t: 'dmg', m: 1.1, vs: 'slow', vx: 1.3, b: 2 }, { t: 'gauge', v: -30, b: 2 }, { t: 'status', s: 'slow', dur: 8, b: 2 }],
  desc: '겨눈 2칸 반경에 0.7초 뒤 창이 세 번 쏟아진다. 75%, 75%, 110%. 둔화된 적에게 1.3배. 마지막에 게이지를 깎고 둔화. 떨어지기 전에 비켜설 수 있다.' });

X.def('u_crossbar', { beats: [0.4, 0.8],
  eff: [{ t: 'dmg', m: 1.5, vs: 'slow', vx: 1.3 }, { t: 'dmg', m: 1.15, vs: 'slow', vx: 1.3, b: 1 }, { t: 'status', s: 'slow', dur: 8, b: 1 }, { t: 'gauge', v: -30, b: 1 }],
  desc: '직선 4칸을 큰 창으로 꿰뚫고(150%) 빗장을 걸어 잠근다(115%). 둔화된 적에게 1.3배. 둔화, 게이지를 깎는다.' });

X.def('ux_crossbar', { beats: [0.45, 0.85],
  eff: [{ t: 'dmg', m: 1.9, vs: 'slow', vx: 1.4 }, { t: 'dmg', m: 1.4, vs: 'slow', vx: 1.4, b: 1 }, { t: 'status', s: 'slow', dur: 10, b: 1 }, { t: 'gauge', v: -20, b: 1 }],
  zone: { dur: 3, every: 1, k: 'wall', eff: [{ t: 'gauge', v: -10 }] },
  desc: '직선 6칸을 큰 창으로 꿰뚫고(190%) 빗장을 걸어 잠근다(140%). 둔화된 적에게 1.4배. 둔화, 게이지를 깎는다. 빗장은 3초 걸려 있고, 그 줄의 적은 1초마다 게이지 −10.' });

X.def('u_feast', { beats: [0.4, 0.8],
  eff: [{ t: 'dmg', m: 0.65 }, { t: 'status', s: 'slow', dur: 8 }, { t: 'dmg', m: 1.15, b: 1 }, { t: 'buff', s: 'atk', p: -30, dur: 12, b: 1 }],
  desc: '문이 닫히고 촛불이 꺼진다. 둘레 2칸 적에게 65%와 둔화. 곧이어 어둠 속에서 창이 찌른다. 115%, 공격 −30% (12초).' });
X.def('ux_feast', { beats: [0.4, 0.75, 1.1],
  eff: [{ t: 'dmg', m: 0.6 }, { t: 'status', s: 'slow', dur: 10 }, { t: 'dmg', m: 0.85, b: 1 }, { t: 'dmg', m: 0.95, b: 2 }, { t: 'buff', s: 'atk', p: -40, dur: 14, b: 2 }],
  desc: '문이 닫히고 촛불이 꺼진다. 둘레 2칸 적에게 60%와 둔화. 어둠 속에서 창이 두 번 찌른다. 85%, 95%와 공격 −40% (14초).' });

X.def('u_gatekeep', { beats: [0.35] });

X.def('ux_gatekeep', { beats: [0.4],
  eff: [{ t: 'buff', s: 'def', p: 55, dur: 18 }, { t: 'buff', s: 'atk', p: 30, dur: 18 }, { t: 'buff', s: 'ctr', p: 75, dur: 18 }],
  zone: { dur: 6, every: 3, k: 'ward', to: 'foe', eff: [{ t: 'dmg', m: 0.15 }, { t: 'gauge', v: -15 }] },
  desc: '둘레 2칸 아군의 방어 +55%, 공격 +30%, 붙어 때린 적을 75%로 되찌른다 (18초). 철문은 6초 서 있고, 그동안 둘레 2칸의 적을 3초마다 찌른다. 15%, 게이지 −15.' });


X.sound('pike_thrust', function (tone, noise) { noise(0.06, 0.18, 3000, 1.4); tone(900, 260, 0.08, 'sawtooth', 0.045); noise(0.07, 0.14, 600, 0.9, 0.035); }, 4.11);      // 창끝이 꿴다
X.sound('pike_plant', function (tone, noise) { noise(0.1, 0.22, 320, 0.8, 0, 'lowpass'); tone(210, 120, 0.1, 'triangle', 0.08); noise(0.03, 0.1, 2200, 1.3, 0.02); }, 2.45);      // 자루가 땅에 박힌다
X.sound('pike_volley', function (tone, noise) { [0, 0.07, 0.14].forEach(function (d, i) { noise(0.1, 0.1, 2600 - i * 500, 1.3, d); }); tone(700, 300, 0.24, 'sine', 0.025); }, 3.1);      // 창이 쏟아진다
X.sound('pike_slam', function (tone, noise) { noise(0.26, 0.3, 190, 0.6, 0, 'lowpass'); tone(96, 42, 0.26, 'square', 0.1); tone(640, 600, 0.07, 'triangle', 0.035, 0.015); noise(0.04, 0.1, 1900, 1.2, 0.02); }, 1.27);      // 문 · 빗장이 닫힌다



function spear(g, bx, by, tx, ty, w, ch, cs) {
  var L = DS.VX.pxLine, dx = tx - bx, dy = ty - by, n = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / n, uy = dy / n, hl = Math.min(6, n * 0.4), hx = tx - ux * hl, hy = ty - uy * hl;
  g.fillStyle = cs; L(g, bx, by, hx, hy, w);
  g.fillStyle = ch; L(g, hx, hy, tx, ty, w + 1);
  g.fillRect(Math.round(hx - uy * 2), Math.round(hy + ux * 2), w, w); g.fillRect(Math.round(hx + uy * 2), Math.round(hy - ux * 2), w, w);
  g.fillStyle = '#ffffff'; g.fillRect(Math.round(tx), Math.round(ty), w, w);
}


X.kind('pike_spear', { L: 1, draw: function (g, p, f, time, V, cx0, cy0) {
  var len0 = p.len || 16, w = p.w || 1, n = p.n || 1, sp = p.sp || 10, j, cx, cy, len, q, tx, ty, bx, by, al, k, off, ca, sa, ff;
  for (j = 0; j < n; j++) {      // n 자루를 한 조각으로 (숲 · 쏟아지는 창): 자리 · 길이 · 때를 조금씩 흩는다
    cx = cx0; cy = cy0; len = len0; ff = f; al = 1;
    if (j) { cx += (X.hs(j, p.sd) - 0.5) * sp; cy += (X.hs(j + 7, p.sd) - 0.5) * sp * 0.6; len = len0 * (0.8 + X.hs(j + 3, p.sd) * 0.35); ff = Math.max(0, f - X.hs(j + 5, p.sd) * (p.lag || 0.04)); }
    if (p.m === 'plant') {
      q = X.ease(Math.min(1, ff / (p.up || 0.1))); al = f > 0.85 ? (1 - f) / 0.15 : 1; bx = cx; by = cy + 6; tx = cx + (p.lean || 0) * q; ty = by - len * q;
    } else if (p.m === 'fall') {
      q = Math.min(1, ff / (p.ft || 0.4)); q *= q; al = f > 0.8 ? (1 - f) / 0.2 : Math.min(1, ff * 8); k = Math.sqrt((p.sx || 0) * (p.sx || 0) + (p.h || 80) * (p.h || 80)) || 1;
      tx = cx + (p.sx || 0) * (1 - q); ty = cy + 5 - (p.h || 80) * (1 - q); bx = tx + (p.sx || 0) / k * len; by = ty - (p.h || 80) / k * len;
    } else if (p.m === 'up') {
      q = f * f; al = 1 - f * 0.5; k = Math.sqrt((p.sx || 0) * (p.sx || 0) + (p.h || 80) * (p.h || 80)) || 1;
      tx = cx + (p.sx || 0) * q; ty = cy - 8 - (p.h || 80) * q; bx = tx - (p.sx || 0) / k * len; by = ty + (p.h || 80) / k * len;
    } else {
      ca = Math.cos(p.a || 0); sa = Math.sin(p.a || 0); q = X.ease(Math.min(1, f / (p.gt || 0.3))); off = p.rev ? -(p.go || 0) * q : (p.go || 0) * (q - 1); al = f > 0.75 ? (1 - f) / 0.25 : 1;
      tx = cx + ca * off; ty = cy - 3 + sa * off; bx = tx - ca * len; by = ty - sa * len;
    }
    if (al <= 0) continue;
    g.globalAlpha = al; spear(g, bx, by, tx, ty, w, p.c || P.steel, p.c2 || P.wood);
    if (p.m === 'plant' && q >= 1 && Math.sin(time * 9 + cx) > 0.7) { g.fillStyle = '#ffffff'; g.fillRect(Math.round(tx) - 1, Math.round(ty) - 1, 2, 2); }
  }
} });

function barSeg(g, hz, s, x, y, a, b, o, t) { if (hz) g.fillRect(s > 0 ? x + a : x - b, y + o, b - a, t); else g.fillRect(x - 1 + o, s > 0 ? y + a : y - b, t, b - a); }
X.kind('pike_bar', { L: 1, draw: function (g, p, f, time, V, cx, cy) {
  var q = X.ease(Math.min(1, f / (p.in || 0.1))), w = p.w || 3, dx = (p.x1 - p.x) * 16 * q, dy = (p.y1 - p.y) * 16 * q, hz = Math.abs(dx) >= Math.abs(dy), n = Math.round(Math.abs(hz ? dx : dy)), s = (hz ? dx : dy) >= 0 ? 1 : -1, x = Math.round(cx), y = Math.round(cy - 3), i;
  var wh = p.lk && f >= p.lk && f < p.lk + (p.lf || 0.04);
  g.globalAlpha = (f > 0.9 ? (1 - f) / 0.1 : 1) * (p.fade && f > p.fade ? 0.5 : 1);      // fade: 그 몫부터 옅게 (오래 걸린 빗장이 사람들을 가리지 않게)
  g.fillStyle = P.dark; barSeg(g, hz, s, x, y, 0, n, -1, w + 2);
  g.fillStyle = wh ? '#ffffff' : (p.c || P.wood); barSeg(g, hz, s, x, y, 0, n, 0, w);
  g.fillStyle = wh ? '#ffffff' : P.bark; barSeg(g, hz, s, x, y, 0, n, w - 1, 1);
  g.fillStyle = wh ? '#ffffff' : (p.c2 || P.iron); for (i = 5; i < n - 4; i += 10) barSeg(g, hz, s, x, y, i, i + 2, 0, w);
  for (i = 0; i < 6; i++) { g.fillStyle = i < 2 ? P.iron : P.pale; barSeg(g, hz, s, x, y, n + i, n + i + 1, Math.round(i / 2) - 1, Math.max(1, w + 2 - i)); }      // 창끝
} });

X.kind('pike_clamp', { L: 1, draw: function (g, p, f, time, V, cx, cy) {
  var q = Math.min(1, f / (p.in || 0.15)), x = Math.round(cx), y = Math.round(cy - 3 - (1 - q * q) * (p.fall || 18)), wh = q >= 1 && f < (p.in || 0.15) + 0.06;
  g.globalAlpha = (f > 0.9 ? (1 - f) / 0.1 : Math.min(1, f * 10)) * (p.fade && f > p.fade ? 0.5 : 1);
  g.fillStyle = P.dark; g.fillRect(x - 6, y - 5, 12, 4); g.fillRect(x - 6, y - 2, 4, 11); g.fillRect(x + 2, y - 2, 4, 11);
  g.fillStyle = wh ? '#ffffff' : (p.c || P.iron); g.fillRect(x - 5, y - 4, 10, 2); g.fillRect(x - 5, y - 2, 2, 10); g.fillRect(x + 3, y - 2, 2, 10);
  g.fillStyle = wh ? '#ffffff' : P.pale; g.fillRect(x - 5, y - 4, 10, 1); g.fillRect(x - 5, y - 3, 1, 10);
} });

X.kind('pike_door', { L: 0, draw: function (g, p, f, time, V, cx, cy) {
  var sh = p.sh || 0.3, q = Math.min(1, f / sh), off = Math.round((1 - q * q) * 9), x = Math.round(cx), y = Math.round(cy), H = p.h || 17, W = p.w || 11, wh = q >= 1 && f < sh + 0.05, i, k, lx;
  g.globalAlpha = f > 0.85 ? (1 - f) / 0.15 : Math.min(1, f * 8);
  g.fillStyle = P.dark; g.fillRect(x - W - 11, y - H, 2, H + 1); g.fillRect(x + W + 9, y - H, 2, H + 1); g.fillRect(x - W - 11, y - H - 2, W * 2 + 22, 2);      // 문틀
  for (k = 0; k < 2; k++) {
    lx = k ? x + off : x - W - off;
    g.fillStyle = P.dark; g.fillRect(lx - 1, y - H, W + 2, H + 1);
    g.fillStyle = wh ? '#ffffff' : P.bark; g.fillRect(lx, y - H + 1, W, H - 1);
    g.fillStyle = wh ? '#ffffff' : P.wood; for (i = 0; i < W; i += 3) g.fillRect(lx + i, y - H + 1, 2, H - 1);
    g.fillStyle = wh ? '#ffffff' : P.iron; g.fillRect(lx, y - H + 3, W, 1); g.fillRect(lx, y - 4, W, 1);
  }
  if (q >= 1) { g.fillStyle = P.dark; g.fillRect(x - W + 1, y - Math.round(H / 2) - 2, W * 2 - 2, 4); g.fillStyle = wh ? '#ffffff' : P.iron; g.fillRect(x - W + 2, y - Math.round(H / 2) - 1, W * 2 - 4, 2); }      // 빗장
} });

X.kind('pike_candle', { L: 1, draw: function (g, p, f, time, V, cx, cy) {
  var x = Math.round(cx), y = Math.round(cy + 3), out = p.out || 0.6, h, q;
  g.globalAlpha = Math.min(1, f * 10) * (f > 0.9 ? (1 - f) / 0.1 : 1);
  g.fillStyle = P.dark; g.fillRect(x - 2, y - 4, 4, 6); g.fillStyle = P.pale; g.fillRect(x - 1, y - 4, 2, 5);
  if (f < out) { h = 3 + (Math.sin(time * 22 + (p.sd || 0)) > 0 ? 1 : 0); g.fillStyle = P.flame; g.fillRect(x - 1, y - 4 - h, 2, h); g.fillStyle = P.candle; g.fillRect(x - 1, y - 6, 2, 2); g.fillStyle = '#ffffff'; g.fillRect(x - 1, y - 5, 1, 1); }
  else { q = (f - out) / (1 - out); g.globalAlpha = (1 - q) * 0.8; g.fillStyle = P.smoke; g.fillRect(x - 1 + Math.round(Math.sin(q * 6 + (p.sd || 0)) * 2), y - 6 - Math.round(q * 12), 2, 2); g.fillRect(x + Math.round(Math.sin(q * 5 + 2) * 2), y - 5 - Math.round(q * 7), 1, 1); }
} });

X.kind('pike_gate', { L: 0, draw: function (g, p, f, time, V, cx, cy) {
  var W = p.w || 30, H = p.h || 26, q = Math.min(1, f / (p.in || 0.12)), x = Math.round(cx - W / 2), y = Math.round(cy + 6 - H - (1 - q * q) * (p.fall || 30)), i, wh = q >= 1 && f < (p.in || 0.12) + 0.05;
  g.globalAlpha = (f > 0.8 ? (1 - f) / 0.2 : 1) * 0.92;
  for (i = 0; i <= W; i += 5) { g.fillStyle = P.dark; g.fillRect(x + i - 1, y, 3, H + 2); g.fillStyle = wh ? '#ffffff' : (p.c || P.iron); g.fillRect(x + i, y, 1, H); g.fillRect(x + i, y + H, 1, 2); g.fillStyle = wh ? '#ffffff' : P.pale; g.fillRect(x + i, y, 1, 3); }
  for (i = 0; i < 3; i++) { g.fillStyle = P.dark; g.fillRect(x - 1, y + 3 + i * 9 - 1, W + 3, 3); g.fillStyle = wh ? '#ffffff' : (p.c || P.iron); g.fillRect(x, y + 3 + i * 9, W + 1, 1); }
  g.fillStyle = P.dark; g.fillRect(x - 2, y - 3, W + 5, 4); g.fillStyle = wh ? '#ffffff' : (p.c2 || P.teal); g.fillRect(x - 1, y - 2, W + 3, 2);
} });

X.kind('pike_cross', { L: 1, draw: function (g, p, f, time, V, cx, cy) {
  var r = (p.s || 5) * (0.6 + 0.4 * Math.min(1, f * 6)), x = Math.round(cx), y = Math.round(cy);
  g.globalAlpha = X.env(f, 0.1, 0.35);
  spear(g, x - r, y + r, x + r, y - r, 1, p.c || P.steel, p.c2 || P.wood); spear(g, x + r, y + r, x - r, y - r, 1, p.c || P.steel, p.c2 || P.wood);
} });


function lane(c) { var T = c.tiles, i, d, bd = -1, e = null; for (i = 0; i < T.length; i++) { d = Math.abs(T[i][0] - c.ux) + Math.abs(T[i][1] - c.uy); if (d > bd) { bd = d; e = T[i]; } } return e ? { x: e[0], y: e[1], n: Math.max(1, Math.round(bd)) } : { x: c.ux + c.dx, y: c.uy + c.dy, n: 1 }; }
function dust(c, x, y, n) { c.burst(x, y + 0.3, DUST, n, { up: 14, grav: 60, spd: 18, life: 0.4, spread: 8 }); }
function plant(c, x, y, o) { o = o || {}; return c.fx('pike_spear', { m: 'plant', x: x, y: y, len: o.len || 15, lean: o.lean || 0, up: o.up, w: o.w, n: o.n, sp: o.sp, lag: o.lag, c: o.c, c2: o.c2, d: o.d || 0, dur: o.dur || 0.7 }); }
function thrust(c, x, y, a, o) { o = o || {}; return c.fx('pike_spear', { x: x, y: y, a: a, len: o.len || 16, go: o.go == null ? 12 : o.go, gt: o.gt || 0.3, rev: o.rev, w: o.w, c: o.c, c2: o.c2, d: o.d || 0, dur: o.dur || 0.3 }); }
function sparks(c, x, y, n, sp) { c.burst(x, y, STEEL, n, { spd: sp || 34, life: 0.22 }); }

function pierce(c, max, r, n) { var x0 = c.ux, y0 = c.uy; c.hits(function (hx, hy) { var d = Math.abs(hx - x0) + Math.abs(hy - y0); c.at(Math.min(0.12, d * 0.025), function () { c.shape({ k: 'impact', x: hx, y: hy, dur: 0.22, c: P.white, r: r || 7 }); sparks(c, hx, hy, n || 2); }); }, max || 4); }


X.reg('cmd_pike', { cast: function (c) {
  c.pose('sink', 0.3, 2).sfx('pike_plant').ring(c.ux, c.uy, 12, P.steel, { dur: 0.3 });
  c.each(function (x, y, i, d) { plant(c, x + 0.38, y, { len: 14, lean: 1, d: 0.05 + Math.min(0.2, d * 0.04), dur: 0.6 }); c.burst(x + 0.38, y - 0.5, [P.steel, P.leaf], 1, { up: 22, grav: -16, spd: 5, life: 0.5 }); }, 6);
} });

X.reg('pike_pin', {
  cast: function (c) { c.pose('back', 0.28, 2); },
  beat: function (c) {
    var x = c.cx, y = c.cy;
    thrust(c, x, y + 0.25, c.ang, { len: 13, go: 10, dur: 0.2 });
    plant(c, x + 0.15, y + 0.05, { len: 11, lean: -c.dx * 5 - 1, up: 0.05, d: 0.12, dur: 0.6 });
    c.shape({ k: 'impact', x: x, y: y + 0.2, dur: 0.2, c: P.white, r: 6 }).ring(x, y + 0.2, 9, P.teal, { inv: true, w: 2, dur: 0.35, d: 0.08 });
    sparks(c, x, y + 0.3, 6); c.lunge().light(x, y, 14, P.steel, 0.35, 0.2).boom('pike_thrust');
  } });

X.reg('pike_skewer', {
  cast: function (c) { c.pose('back', 0.3, 3); },
  beat: function (c) {
    var e = lane(c);
    thrust(c, e.x + c.dx * 0.45, e.y + c.dy * 0.45, c.ang, { len: e.n * 16 + 4, go: e.n * 16 - 4, gt: 0.35, dur: 0.32 });
    c.line(c.ux, c.uy - 0.1, e.x + c.dx * 0.4, e.y + c.dy * 0.4 - 0.1, P.pale, { dur: 0.16 });
    pierce(c, 3, 7, 3); c.lunge().light(c.ux + c.dx * 1.5, c.uy + c.dy * 1.5, 16, P.steel, 0.35, 0.2).boom('pike_thrust');
  } });

X.reg('pike_brace', { cast: function (c) {
  var f = c.u.face < 0 ? -1 : 1, n = 0;
  c.pose('sink', 0.4, 3).boom('pike_plant');
  c.who(true, function (x, y, i, w) { var me = w === c.u, k; for (k = 0; k < (me ? 3 : 2); k++) plant(c, x + f * (0.3 + k * 0.3), y + 0.05 + (k % 2) * 0.12, { len: 16 - k, lean: f * 6, d: n * 0.05 + k * 0.04, dur: 1.1 }); n++; dust(c, x + f * 0.5, y, 2); }, 4);
  c.at(0.1, function () { c.fx('shock', { x: c.ux, y: c.uy, r: 20, c: P.steel, dust: P.dust, dur: 0.35 }); c.fx('crack', { x: c.ux + f * 0.4, y: c.uy, r: 9, n: 4, dur: 1.6 }); c.shake(0.1); });
  c.ring(c.ux, c.uy, 13, P.teal, { rise: true, w: 2, dur: 0.5, d: 0.2 }).light(c.ux, c.uy, 20, P.steel, 0.45, 0.5);
} });

X.reg('xpike_skewer', {
  cast: function (c) { c.pose('back', 0.38, 4).ghost(-c.dx * 0.3, -c.dy * 0.3, P.teal, 0.3, 0.45).sfx('swoosh'); },
  beat: function (c, i) {
    var e = lane(c), ex = e.x + c.dx * 0.45, ey = e.y + c.dy * 0.45, mx = (c.ux + e.x) / 2, my = (c.uy + e.y) / 2;
    if (i === 0) {
      thrust(c, ex, ey, c.ang, { len: e.n * 16 + 4, go: e.n * 16 - 4, gt: 0.25, w: 2, dur: 0.44 });      // 뽑을 때까지 꿰인 채 (0.32초 뒤)
      c.line(c.ux, c.uy - 0.1, ex, ey - 0.1, P.pale, { dur: 0.16 });
      pierce(c, 4, 8, 3); c.lunge().light(mx, my, 24, P.steel, 0.45, 0.22).shake(0.1).boom('pike_thrust');
      c.at(0.14, function () { c.pose('back', 0.3, 3); });
      return;
    }
    thrust(c, ex, ey, c.ang, { len: e.n * 16 + 4, go: e.n * 16 - 2, gt: 0.5, rev: 1, w: 2, c: P.white, dur: 0.22 });
    c.fx('beam', { x0: ex, y0: ey, x1: c.ux, y1: c.uy, w: 3, c: P.steel, c2: P.white, dur: 0.26 });
    c.hits(function (hx, hy) { c.shape({ k: 'slash', x: hx, y: hy, a: c.ang + 3.1416, s: 1, c: P.steel, big: 1, dur: 0.22 }); c.spray(hx, hy, STEEL, 5, c.ang + 3.1416, 0.6, { spd: 60, life: 0.3 }); }, 4);
    c.ghost(c.dx * 0.3, c.dy * 0.3, P.steel, 0.26, 0.4);
    c.fx('shock', { x: c.ux + c.dx * 0.5, y: c.uy + c.dy * 0.5, r: 16, c: P.steel, w: 2, dust: P.dust, dur: 0.35 }); c.fx('crack', { x: mx, y: my, r: 12, n: 4, dur: 2 });
    c.light(mx, my, 28, P.steel, 0.6, 0.3).shake(0.2).stop(0.05).flash(P.steel, 0.05).wash(P.teal, 0.04, 0.5).boom('pike_thrust');
  } });

X.reg('xpike_forest', {
  cast: function (c) { c.pose('sink', 0.5, 3).sfx('pike_plant').ghost(0, 0, P.teal, 0.4, 0.4); c.ring(c.ux, c.uy, 32, P.steel, { inv: true, w: 2, dur: 0.3 }); dust(c, c.ux, c.uy, 4); },
  beat: function (c) {
    var x = c.ux, y = c.uy, D = c.S.zone.dur, k = 0;
    c.each(function (tx, ty, i, d) { if (d < 0.5 || (d < 1.5 && i % 2)) return; plant(c, tx + c.rnd(0.12), ty + 0.1, { len: 16 + (k % 3) * 2, lean: (tx - x) * 1.6, up: 0.03, n: 3, sp: 13, lag: 0.02, d: (d - 1) * 0.06 + (k % 3) * 0.02, dur: D + 0.2 }); k++; }, 13);
    c.fx('shock', { x: x, y: y, r: 38, c: P.steel, c2: P.pale, w: 2, dust: P.dust, dur: 0.45 }); c.fx('crack', { x: x, y: y, r: 22, n: 7, dur: 2.4 });
    c.hits(function (hx, hy) { c.shape({ k: 'impact', x: hx, y: hy, dur: 0.24, c: P.white, r: 9 }); c.spray(hx, hy, STEEL, 3, -1.5708, 0.7, { spd: 44, grav: 100, life: 0.35 }); }, 5);
    c.burst(x, y + 0.3, DUST, 12, { up: 14, grav: 60, spd: 44, life: 0.45, spread: 20, flat: true });
    c.light(x, y, 28, P.steel, 0.6, 0.4).shake(0.2).stop(0.05).flash(P.steel, 0.05).wash(P.teal, 0.04, 0.6).boom('pike_plant');
  },
  zoneTick: function (c) {
    var n = 0;
    c.hits(function (x, y) { n++; c.shape({ k: 'thrust', x: x, y: y + 0.3, a: -1.5708, c: P.pale, big: 1, dur: 0.22 }); c.burst(x, y, STEEL, 2, { spd: 30, life: 0.2 }); }, 5);
    if (n) c.sfx('pike_thrust');
  } });

X.reg('xpike_lance', {
  cast: function (c) { c.pose('back', 0.34, 4).sfx('pike_volley'); c.fx('pike_spear', { m: 'up', x: c.ux, y: c.uy, len: 16, h: 110, sx: (c.cx - c.ux) * 6, w: 2, dur: 0.4 }); },
  mark: function (c, e) {
    var x = c.cx, y = c.cy, T = e.dur, B = c.S.beats, T0 = c.tiles, b;
    c.fx('shadow', { x: x, y: y, r: 26, dur: T + 0.3 });
    c.fx('star', { x: x - 0.6, y: y - 5.6, s: 3, c: P.pale, dur: 0.3, d: Math.max(0, T - 0.5) }); c.fx('star', { x: x + 0.8, y: y - 5.1, s: 4, c: P.steel, dur: 0.3, d: Math.max(0, T - 0.4) });
    for (b = 0; b < B.length; b++) (function (b) {
      var n = b === B.length - 1 ? 5 : 3, k;
      c.at(Math.max(0, T + B[b] - 0.2), function () {
        for (k = 0; k < n; k++) { var t = T0.length ? T0[(b * 5 + k * 3 + 1) % T0.length] : [x, y]; c.fx('pike_spear', { m: 'fall', x: t[0] + c.rnd(0.25), y: t[1] + c.rnd(0.2), len: 15, h: 100, sx: -24, ft: 0.34, n: 3, sp: 22, lag: 0.07, d: k * 0.015, dur: 0.58 + (b === 2 ? 0.3 : 0) }); }
        c.spray(x, y - 2.5, STEEL, 6, 1.5708, 0.25, { spd: 150, grav: 240, life: 0.2, spread: 46 });
        if (b) c.sfx('pike_volley');
      });
    })(b);
  },
  beat: function (c, i, last) {
    var x = c.cx, y = c.cy;
    c.hits(function (hx, hy) { c.shape({ k: 'impact', x: hx, y: hy, dur: 0.22, c: P.white, r: last ? 10 : 7 }); sparks(c, hx, hy, 2); }, 2);
    dust(c, x + c.rnd(0.8), y + c.rnd(0.6), 3);
    if (!last) { c.shake(0.08).sfx('pike_thrust'); return; }
    c.fx('shock', { x: x, y: y, r: 36, c: P.steel, c2: P.pale, w: 2, dust: P.dust, dur: 0.45 });
    c.burst(x, y + 0.3, DUST, 10, { up: 14, grav: 60, spd: 40, life: 0.45, spread: 24, flat: true });
    c.light(x, y, 28, P.steel, 0.6, 0.35).shake(0.22).stop(0.05).flash(P.steel, 0.06).wash(P.teal, 0.04, 0.5).boom('pike_plant');
  } });


function barUp(c, grand) {
  var T = grand ? 0.45 : 0.4, e = lane(c), k;
  c.dim(grand ? 1.3 : 0.9).pose('back', T + 0.2, grand ? 7 : 6).sfx('swoosh');
  c.ring(c.ux, c.uy, grand ? 26 : 20, P.steel, { inv: true, w: 2, dur: T * 0.8 });
  c.line(c.ux, c.uy + 0.3, e.x, e.y + 0.3, P.pale, { dur: T });
  for (k = 1; k <= (grand ? 3 : 2); k++) (function (k) { c.at(k * 0.08, function () { c.ghost(-c.dx * 0.22 * k, -c.dy * 0.22 * k, grand ? P.leaf : P.teal, 0.34, 0.5 - k * 0.08); }); })(k);
  c.at(T * 0.5, function () { c.streak(grand ? 12 : 6, c.ang, P.pale, T * 0.9, 0.28); });
}
function bar(c, i, last, grand) {
  var e = lane(c), x0 = c.ux + c.dx * 0.4, y0 = c.uy + c.dy * 0.4, ex = e.x + c.dx * 0.3, ey = e.y + c.dy * 0.3, mx = (c.ux + e.x) / 2, my = (c.uy + e.y) / 2, D = grand ? 0.4 + c.S.zone.dur + 0.1 : 1.25, pts, k;
  if (i === 0) {
    c.fx('pike_bar', { x: x0, y: y0, x1: ex, y1: ey, w: grand ? 4 : 3, in: 0.12 / D, lk: 0.4 / D, lf: 0.05 / D, fade: grand ? 1.3 / D : 0, dur: D });
    c.fx('beam', { x0: x0, y0: y0, x1: ex, y1: ey, w: grand ? 6 : 5, c: P.steel, c2: P.white, dur: 0.26 });
    pierce(c, 5, 11, 3);
    c.spray(ex, ey, STEEL, grand ? 16 : 12, c.ang, 0.5, { spd: 80, life: 0.4 }); c.spray(c.ux, c.uy + 0.3, DUST, 8, c.ang + 3.1416, 0.7, { spd: 40, up: 8, life: 0.4 });
    c.fx('shock', { x: c.ux + c.dx * 0.6, y: c.uy + c.dy * 0.6, r: 20, c: P.steel, w: 2, dust: P.dust, dur: 0.4 });
    c.lunge().light(mx, my, 36, P.steel, 0.7, 0.35).shake(grand ? 0.3 : 0.24).stop(0.05).flash(P.steel, 0.06).boom('pike_thrust');
    return;
  }
  pts = grand ? [0.08, 0.5, 0.92] : [0.1, 0.9];
  for (k = 0; k < pts.length; k++) (function (k) {
    var px = x0 + (ex - x0) * pts[k], py = y0 + (ey - y0) * pts[k];
    c.fx('pike_clamp', { x: px, y: py, fall: 22, in: 0.08 / (D - 0.4), fade: grand ? 0.9 / (D - 0.4) : 0, d: k * 0.04, dur: D - 0.4 });
    c.at(0.08 + k * 0.04, function () { c.fx('shock', { x: px, y: py, r: 15, c: P.iron, c2: P.pale, w: 2, dust: P.dust, dur: 0.35, thin: 1 }); dust(c, px, py, 4); sparks(c, px, py - 0.2, 4, 44); if (k < 2) c.fx('crack', { x: px, y: py, r: 10, n: 4, dur: 2.4 }); });
  })(k);
  c.hits(function (hx, hy) { c.shape({ k: 'impact', x: hx, y: hy, dur: 0.26, c: P.white, r: 11 }); c.ring(hx, hy, 9, P.teal, { inv: true, w: 2, dur: 0.4, d: 0.08 }); }, 5);
  c.at(0.08, function () { c.light(mx, my, 40, P.steel, 0.75, 0.4).shake(grand ? 0.45 : 0.32).stop(grand ? 0.09 : 0.07).flash(P.white, grand ? 0.1 : 0.08).wash(P.teal, grand ? 0.09 : 0.06, 0.8).boom('pike_slam'); });
  if (grand) { c.fx('shock', { x: mx, y: my, r: 50, c: P.pale, w: 1, dur: 0.6, d: 0.14 }); c.fx('stain', { x: mx, y: my, r: 24, c: P.dirt, a: 0.2, dur: 3 }); c.fx('emit', { x: mx, y: my - 0.2, sp: e.n * 0.8, rate: 12, n: 1, dur: 1.0, cols: STEEL, o: { up: 22, grav: -12, spd: 5, life: 0.8 } }); }
}
X.reg('u_crossbar', { cast: function (c) { barUp(c, false); }, beat: function (c, i, last) { bar(c, i, last, false); } });
X.reg('ux_crossbar', { cast: function (c) { barUp(c, true); }, beat: function (c, i, last) { bar(c, i, last, true); },
  zoneTick: function (c) { c.hits(function (x, y) { c.ring(x, y, 8, P.teal, { inv: true, dur: 0.35 }); c.burst(x, y - 0.2, [P.iron, P.pale], 2, { spd: 16, life: 0.3 }); }, 6); c.sfx('runeTick'); },
  zoneEnd: function (c) {      // 빗장이 부서진다
    c.each(function (x, y, i) { if (i % 2 === 0) c.spray(x, y - 0.2, WOOD, 4, -1.5708, 1.4, { spd: 46, grav: 130, life: 0.5, size: 2 }); }, 8);
    c.fx('shock', { x: c.cx, y: c.cy, r: 30, c: P.dust, w: 1, dur: 0.4, thin: 1 }); c.sfx('pike_plant');
  } });


function feastUp(c, grand) {
  var x = c.ux, y = c.uy, T = 0.4, D = grand ? 1.3 : 1.0, k, a;
  c.dim(grand ? 1.7 : 1.3).pose('sink', 0.5, 3).wash(P.lees, 0.06, D + 0.4);
  for (k = 0; k < 6; k++) { a = k / 6 * 6.2832 + 0.5; c.fx('pike_candle', { x: x + Math.cos(a) * 2.1, y: y + Math.sin(a) * 1.25, out: (T + 0.02) / 0.9, d: k * 0.02, dur: 0.9 }); }
  c.fx('pike_door', { x: x, y: y - 2.0, sh: T / (D + 0.3), dur: D + 0.3 });
  c.light(x, y, 30, P.candle, 0.4, 0.4);
}
function stab(c, n, flip, r) {      // 맞은 이마다 바깥(flip 이면 안쪽)에서 들어오는 창
  c.hits(function (hx, hy, k) {
    var ox = hx - c.ux, oy = hy - c.uy, L = Math.sqrt(ox * ox + oy * oy) || 1, s = flip ? -1 : 1, a = Math.atan2(-oy * s, -ox * s) + (k % 2 ? 0.25 : -0.25);
    thrust(c, hx, hy, a, { len: 17, go: 16, gt: 0.3, w: 1, d: k * 0.025, dur: 0.34 });
    c.at(0.06 + k * 0.025, function () { c.shape({ k: 'impact', x: hx, y: hy, dur: 0.24, c: P.white, r: r }); c.spray(hx, hy, WINE, 4, a, 0.7, { spd: 50, life: 0.3 }); });
  }, n);
}
function feast(c, i, last, grand) {
  var x = c.ux, y = c.uy, k, a;
  if (i === 0) {      // 문이 닫힌다
    dust(c, x - 0.6, y - 2.0, 4); dust(c, x + 0.6, y - 2.0, 4);
    for (k = 0; k < 6; k += 2) { a = k / 6 * 6.2832 + 0.5; c.burst(x + Math.cos(a) * 2.1, y + Math.sin(a) * 1.25 - 0.3, [P.smoke, P.pale], 2, { up: 16, grav: -10, spd: 4, life: 0.6 }); }
    c.fx('shock', { x: x, y: y, r: 38, c: P.lees, c2: P.wine, w: 2, dur: 0.45, thin: 1 });
    c.hits(function (hx, hy) { c.ring(hx, hy, 9, P.wine, { inv: true, w: 2, dur: 0.35 }); }, grand ? 3 : 5);
    c.wash(P.dark, 0.08, grand ? 1.3 : 0.9).shake(0.16).stop(0.04).boom('pike_slam');
    return;
  }
  stab(c, grand ? 4 : 6, i === 2, last ? 11 : 8);
  c.light(x, y, last ? 36 : 24, P.wine, last ? 0.6 : 0.4, 0.3);
  if (!last) { c.shake(0.2).flash(P.wine, 0.05).boom('pike_thrust'); return; }
  c.fx('stain', { x: x + 0.3, y: y + 0.3, r: 24, c: P.lees, a: 0.34, c2: P.wine, n: 8, grow: 1, dur: 3.4 }); c.fx('crack', { x: x, y: y, r: 16, n: 6, dur: 2.4 });
  c.fx('shock', { x: x, y: y, r: 40, c: P.wine, c2: P.pale, w: 3, dur: 0.45 });
  c.burst(x, y, WINE, grand ? 20 : 16, { spd: 64, life: 0.4, flat: true });
  c.shake(grand ? 0.42 : 0.3).stop(grand ? 0.09 : 0.07).flash(P.wine, grand ? 0.1 : 0.08).boom('pike_thrust').sfx('pike_plant');
  if (grand) {
    c.each(function (tx, ty, j, d) { if (d < 1.5 || j % 2) return; plant(c, tx, ty + 0.1, { len: 16, lean: (x - tx) * 2.2, up: 0.06, d: 0.05 + (j % 4) * 0.03, dur: 1.5 }); }, 13);
    c.fx('shock', { x: x, y: y, r: 56, c: P.pale, w: 1, dur: 0.65, d: 0.12 }); c.wash(P.lees, 0.1, 1.0);
    c.fx('emit', { x: x, y: y, sp: 3.5, rate: 12, n: 1, dur: 1.0, cols: [P.candle, P.wine, P.smoke], o: { up: 22, grav: -12, spd: 5, life: 0.8 } });
  }
}
X.reg('u_feast', { cast: function (c) { feastUp(c, false); }, beat: function (c, i, last) { feast(c, i, last, false); } });
X.reg('ux_feast', { cast: function (c) { feastUp(c, true); }, beat: function (c, i, last) { feast(c, i, last, true); } });


function gateUp(c, grand) {
  var x = c.ux, y = c.uy, D = grand ? c.S.zone.dur + 0.5 : 1.7, R = grand ? 1.25 : 1.05;
  c.dim(grand ? 1.3 : 0.9).pose('sink', 0.5, 3).sfx('pike_plant').ghost(0, 0, grand ? P.leaf : P.teal, 0.45, 0.4);
  plant(c, x - R, y + 0.1, { len: grand ? 30 : 26, w: 2, up: 0.08 / D * 1.7, dur: D }); plant(c, x + R, y + 0.1, { len: grand ? 30 : 26, w: 2, up: 0.08 / D * 1.7, d: 0.06, dur: D });
  dust(c, x - R, y, 3); dust(c, x + R, y, 3);
  c.ring(x, y, 34, P.steel, { inv: true, w: 2, dur: 0.32 });
}
function gate(c, grand) {
  var x = c.ux, y = c.uy;
  c.fx('pike_gate', { x: x, y: y + 0.1, w: grand ? 38 : 32, h: grand ? 30 : 26, fall: 34, in: 0.07, c: P.iron, c2: grand ? P.leaf : P.teal, dur: grand ? 1.8 : 1.5 });
  c.at(0.1, function () {
    c.fx('shock', { x: x, y: y, r: grand ? 42 : 36, c: P.steel, c2: P.pale, w: 3, dust: P.dust, dur: 0.5 }); c.fx('crack', { x: x, y: y + 0.2, r: grand ? 22 : 16, n: 6, dur: 2.4 });
    c.burst(x, y + 0.35, DUST, 14, { up: 12, grav: 60, spd: 46, life: 0.45, spread: 26, flat: true });
    c.who(true, function (ax, ay) { c.fx('pike_cross', { x: ax, y: ay - 1.0, s: 5, dur: 0.8 }); c.burst(ax, ay - 0.3, [P.steel, P.leaf, P.white], 3, { up: 26, grav: -18, spd: 5, life: 0.6 }); }, 6);
    c.burst(x, y, STEEL, grand ? 22 : 16, { up: 32, grav: -20, spd: 16, life: 0.8, spread: 34 });
    c.light(x, y, 40, P.steel, 0.75, 0.8).shake(grand ? 0.38 : 0.26).stop(0.06).flash(P.steel, grand ? 0.09 : 0.06).wash(P.teal, grand ? 0.09 : 0.06, grand ? 1.3 : 1.0).boom('pike_slam');
    if (grand) { c.fx('shock', { x: x, y: y, r: 56, c: P.leaf, w: 1, dur: 0.7, d: 0.12 }); c.fx('column', { x: x, y: y, w: 7, h: 84, c: P.steel, c2: P.white, a: 0.5, dur: 0.5 }); c.streak(10, -1.5708, P.steel, 0.7, 0.26); c.fx('emit', { x: x, y: y - 0.4, sp: 3.5, rate: 12, n: 1, dur: 1.3, cols: [P.steel, P.leaf, P.white], o: { up: 24, grav: -14, spd: 4, life: 0.9 } }); }
  });
}
X.reg('u_gatekeep', { cast: function (c) { gateUp(c, false); }, beat: function (c) { gate(c, false); } });
X.reg('ux_gatekeep', { cast: function (c) { gateUp(c, true); }, beat: function (c) { gate(c, true); },
  zoneTick: function (c) {
    var n = 0;
    c.hits(function (hx, hy, k) { var a = Math.atan2(hy - c.cy, hx - c.cx); n++; thrust(c, hx, hy, a, { len: 15, go: 12, gt: 0.35, d: k * 0.03, dur: 0.3 }); c.shape({ k: 'impact', x: hx, y: hy, dur: 0.2, c: P.white, r: 7, d: 0.06 + k * 0.03 }); c.burst(hx, hy, STEEL, 2, { spd: 30, life: 0.2 }); }, 5);
    c.fx('shock', { x: c.cx, y: c.cy, r: 34, c: P.steel, w: 1, dur: 0.5, thin: 1 });
    if (n) c.sfx('pike_thrust');
  } });
})();


















var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx; if (!X) return;
var P = X.PAL.arc = { cream: '#f1ead9', white: '#ffffff', red: '#ff6a5a', deep: '#c0392b', leaf: '#d6f5b0', green: '#5fae5a', wood: '#a8754a', dark: '#6f4a2c', dust: '#d8c39a', dirt: '#6f4a2c', gold: '#f6cf57', pale: '#fff6d0', night: '#1c2440' };
var SPARK = [P.white, P.cream, P.pale], DUST = [P.dust, P.wood, P.dirt], LEAF = [P.leaf, P.green, P.cream], GOLD = [P.gold, P.pale, P.white], K = '#1b1626';
var hs = X.hs, env = X.env, ease = X.ease;


X.def('charisma', { desc: '호령. 모든 아군의 공격, 방어 +20% (30초), 게이지 +25.' });

X.def('arc_mark', { beats: [0.12] });
X.def('arc_retreat', { beats: [0.1] });

X.def('xarc_mark', { beats: [0.16, 0.42],
  eff: [{ t: 'dmg', m: 0.65 }, { t: 'status', s: 'mark', dur: 14, p: 25 }, { t: 'dmg', m: 0.9, b: 1 }],
  desc: '최대 6칸. 표식 화살 65%로 표식(받는 피해 +25%, 14초)을 박고, 곧바로 본 화살 90%가 그 표식을 맞힌다.' });

X.def('xarc_pierce', { beats: [0.32] });

X.def('xarc_storm', { fall: { delay: 0.5 }, beats: [0, 0.25, 0.5],
  eff: [{ t: 'dmg', m: 0.65, vs: 'mark', vx: 1.4 }, { t: 'dmg', m: 0.7, vs: 'mark', vx: 1.4, b: 1 }, { t: 'dmg', m: 0.9, vs: 'mark', vx: 1.4, b: 2 }, { t: 'status', s: 'mark', dur: 10, p: 20, b: 2 }],
  desc: '겨눈 2칸 반경에 0.5초 뒤 화살비가 세 번 쏟아진다. 65%, 70%, 90% (표식이 있으면 1.4배). 마지막 화살비가 표식을 남긴다.' });

X.def('u_oneshot', { beats: [0.7], desc: '최대 7칸. 숨을 고르고 0.7초 뒤 적 하나에 340%, 표식이 있으면 1.4배.' });
X.def('ux_oneshot', { beats: [0.9], desc: '최대 9칸. 숨을 고르고 0.9초 뒤 적 하나에 460%, 표식이 있으면 1.5배.' });

X.def('u_three', { beats: [0.26], eff: [{ t: 'dmg', m: 1.85 }, { t: 'status', s: 'mark', dur: 8, p: 20 }, { t: 'status', s: 'slow', dur: 6 }], desc: '적 셋에게 185%, 표식과 둔화.' });
X.def('ux_three', { beats: [0.3], eff: [{ t: 'dmg', m: 2.28 }, { t: 'status', s: 'mark', dur: 10, p: 20 }, { t: 'status', s: 'slow', dur: 6 }], desc: '적 다섯에게 228%, 표식과 둔화.' });

X.def('u_deluge', { beats: [0.4],
  eff: [{ t: 'dmg', m: 0.85 }, { t: 'status', s: 'mark', dur: 10, p: 20 }],
  zone: { dur: 3, every: 1, k: 'wind', eff: [{ t: 'dmg', m: 0.35 }] },
  desc: '겨눈 2칸 반경에 화살 85%, 맞은 적 모두에게 표식. 화살비는 3초 동안 이어져 그 안의 적에게 1초마다 35%.' });
X.def('ux_deluge', { beats: [0.45],
  eff: [{ t: 'dmg', m: 1.1 }, { t: 'status', s: 'mark', dur: 12, p: 25 }],
  zone: { dur: 3.5, every: 1, k: 'wind', eff: [{ t: 'dmg', m: 0.3 }], end: [{ t: 'dmg', m: 0.5 }] },
  desc: '겨눈 2칸 반경에 화살 110%, 맞은 적 모두에게 표식(+25%). 화살비는 3.5초 동안 이어져 그 안의 적에게 1초마다 30%, 그치면서 50%.' });


X.sound('arc_twang', function (tone, noise) { tone(330, 210, 0.09, 'triangle', 0.08); tone(660, 430, 0.05, 'sine', 0.03); noise(0.05, 0.08, 3000, 1.5, 0.01); }, 2.7);      // 시위
X.sound('arc_thock', function (tone, noise) { noise(0.05, 0.2, 700, 1.0); tone(420, 180, 0.07, 'square', 0.05); tone(1300, 900, 0.04, 'triangle', 0.02, 0.01); }, 3.4);      // 화살이 박힌다
X.sound('arc_volley', function (tone, noise) { for (var k = 0; k < 6; k++) noise(0.05, 0.1, 2600 + k * 260, 2, k * 0.05); noise(0.36, 0.07, 1500, 0.8); }, 4.6);      // 화살비
X.sound('arc_heart', function (tone) { tone(72, 50, 0.1, 'sine', 0.14); tone(62, 44, 0.1, 'sine', 0.1, 0.13); }, 1.05);      // 숨을 고른다
X.sound('arc_snipe', function (tone, noise) { noise(0.04, 0.3, 5000, 1.2); tone(1500, 300, 0.1, 'sawtooth', 0.05); noise(0.25, 0.2, 260, 0.6, 0.03, 'lowpass'); tone(120, 50, 0.22, 'square', 0.08, 0.03); }, 2.1);      // 한 발
X.sound('arc_hawk', function (tone) { tone(1500, 1150, 0.08, 'triangle', 0.03); tone(1650, 1000, 0.13, 'triangle', 0.028, 0.09); }, 4.2);      // 매 울음 (작게)


function PL(g, a, b, c, d, w) { DS.VX.pxLine(g, a, b, c, d, w); }

function arrow(g, x, y, ux, uy, n, c, c2, cf) {
  var tx = x - ux * n, ty = y - uy * n, a = g.globalAlpha;
  g.globalAlpha = a * 0.45; g.fillStyle = K; PL(g, tx, ty + 1, x, y + 1, 1);
  g.globalAlpha = a; g.fillStyle = c || P.cream; PL(g, tx, ty, x, y, 1);
  g.fillStyle = cf || P.red; g.fillRect(Math.round(tx - uy * 1.6), Math.round(ty + ux * 1.6), 1, 1); g.fillRect(Math.round(tx + uy * 1.6), Math.round(ty - ux * 1.6), 1, 1); g.fillRect(Math.round(tx + ux), Math.round(ty + uy), 1, 1);
  g.fillStyle = c2 || P.white; g.fillRect(Math.round(x + ux * 0.5) - 1, Math.round(y + uy * 0.5) - 1, 2, 2);
}

X.kind('arc_arrow', { L: 1, draw: function (g, p, f, time, V, cx, cy) {
  var dx = (p.x1 - p.x) * 16, dy = (p.y1 - p.y) * 16, h = (p.h || 0) * 4, x = cx + dx * f, y = cy - 2 + dy * f - h * f * (1 - f), vx = dx, vy = dy - h * (1 - 2 * f), L = Math.sqrt(vx * vx + vy * vy) || 1, n = p.len || 6;
  vx /= L; vy /= L;
  if (p.tr) { g.globalAlpha = 0.4; g.fillStyle = p.c3 || '#ffffff'; PL(g, x - vx * (n + p.tr), y - vy * (n + p.tr), x - vx * (n + 1), y - vy * (n + 1), 1); }
  g.globalAlpha = 1; arrow(g, x, y, vx, vy, n, p.c, p.c2, p.cf);
} });

X.kind('arc_rain', { L: 1, draw: function (g, p, f, time, V, cx, cy) {
  var t = f * p.dur, n = p.n || 8, fall = p.fall || 0.14, stag = p.stag || 0, h = p.h || 64, sx = p.sx == null ? 16 : p.sx, k = Math.sqrt(sx * sx + h * h) || 1, ux = -sx / k, uy = h / k, fade = Math.min(1, (1 - f) / 0.3), i, ti, a, rr, lx, ly, q;
  for (i = 0; i < n; i++) {
    ti = t - hs(i, p.sd) * stag; if (ti < 0) continue;
    a = hs(i + 11, p.sd) * 6.2832; rr = Math.sqrt(hs(i + 23, p.sd)) * (p.r || 0); lx = cx + Math.cos(a) * rr; ly = cy + 5 + Math.sin(a) * rr * 0.5;
    if (ti < fall) {
      q = ti / fall; lx += sx * (1 - q); ly -= h * (1 - q);
      g.globalAlpha = 0.35; g.fillStyle = '#ffffff'; PL(g, lx - ux * 18, ly - uy * 18, lx - ux * 8, ly - uy * 8, 1);
      g.globalAlpha = 1; arrow(g, lx, ly, ux, uy, 7, p.c, p.c2, p.cf);
    } else if (!p.gone) { g.globalAlpha = fade; arrow(g, lx, ly, ux, uy, 5, p.c, P.dark, p.cf); }
  }
} });

X.kind('arc_reticle', { L: 1, draw: function (g, p, f, time, V, cx, cy) {
  var cl = p.close || 0.3, q = Math.min(1, f / cl), e = ease(q), R = (p.r0 || 16) + ((p.r || 7) - (p.r0 || 16)) * e, a = env(f, 0.06, 0.2), rot = (1 - e) * (p.spin || 0), lock = q >= 1 && (f - cl) * p.dur < 0.09, tk = p.tick || 3, s, k, ca, sa, o, n;
  cy -= 1; n = Math.max(12, Math.round(R * 1.1));
  for (s = 0; s < 2; s++) {
    o = s ? 0 : 1; g.fillStyle = s ? (lock ? '#ffffff' : p.c) : K;
    g.globalAlpha = a * (s ? 0.85 : 0.4);
    for (k = 0; k < n; k++) { if ((k * 4 / n) % 1 < 0.22) continue; ca = rot + k / n * 6.2832; g.fillRect(Math.round(cx + Math.cos(ca) * R) + o, Math.round(cy + Math.sin(ca) * R) + o, 1, 1); }      // 네 토막의 테
    g.globalAlpha = a * (s ? 1 : 0.5);
    for (k = 0; k < 4; k++) { ca = Math.cos(rot + k * 1.5708); sa = Math.sin(rot + k * 1.5708); PL(g, cx + ca * (R - 2) + o, cy + sa * (R - 2) + o, cx + ca * (R + tk) + o, cy + sa * (R + tk) + o, 1); }      // 눈금
  }
} });

X.kind('arc_sight', { L: 1, draw: function (g, p, f) {
  var x0 = p.x0 * 16 + 8, y0 = p.y0 * 16 + 6, x1 = p.x1 * 16 + 8, y1 = p.y1 * 16 + 6, dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1, gr = Math.min(1, f / (p.grow || 0.25)) * L, ph = (f * p.dur * 36) % 5, a = env(f, 0.1, 0.15) * (p.a || 0.8), d;
  for (d = ph; d <= gr; d += 5) {
    g.globalAlpha = a * 0.4; g.fillStyle = K; g.fillRect(Math.round(x0 + dx / L * d), Math.round(y0 + dy / L * d) + 1, 2, 1);
    g.globalAlpha = a * (0.55 + 0.45 * d / L); g.fillStyle = p.c; g.fillRect(Math.round(x0 + dx / L * d), Math.round(y0 + dy / L * d), 2, 1);
  }
} });

X.kind('arc_chev', { L: 1, draw: function (g, p, f, time, V, cx, cy) {
  var x = Math.round(cx), y = Math.round(cy - (p.up || 6) * ease(f)), k, j;
  g.globalAlpha = env(f, 0.15, 0.4);
  for (k = 0; k < 2; k++) for (j = 0; j < 3; j++) {
    g.fillStyle = K; g.fillRect(x - j, y + j + k * 4 + 2, 1, 1); g.fillRect(x + j, y + j + k * 4 + 2, 1, 1);
    g.fillStyle = k ? p.c : (p.c2 || p.c); g.fillRect(x - j, y + j + k * 4, 1, 2); g.fillRect(x + j, y + j + k * 4, 1, 2);
  }
} });

X.kind('arc_flag', { L: 1, draw: function (g, p, f, time, V, cx, cy) {
  var up = Math.round((1 - Math.min(1, f * 6)) * 6), x = Math.round(cx) - 7, y = Math.round(cy) - 21 + up, r, w;
  g.globalAlpha = env(f, 0.1, 0.3); g.fillStyle = K; g.fillRect(x - 1, y - 1, 3, 18 - up); g.fillStyle = p.c; g.fillRect(x, y, 1, 16 - up);
  for (r = 0; r < 5; r++) { w = 8 - r * 1.6; g.fillStyle = r ? (p.c2 || p.c) : p.c; g.fillRect(x + 1, y + r + (r > 1 ? Math.round(Math.sin(time * 9 + r)) : 0), Math.round(w), 1); }
} });

X.kind('arc_groove', { L: 0, draw: function (g, p, f) {
  var x0 = p.x0 * 16 + 8, y0 = p.y0 * 16 + 13, x1 = p.x1 * 16 + 8, y1 = p.y1 * 16 + 13, a = 1 - f * f, i, q;
  g.globalAlpha = a * 0.5; g.fillStyle = K; PL(g, x0, y0, x1, y1, 1);
  g.globalAlpha = a * 0.6; g.fillStyle = p.c || P.dust;
  for (i = 0; i < 12; i++) { q = hs(i, p.sd); g.fillRect(Math.round(x0 + (x1 - x0) * q), Math.round(y0 + (y1 - y0) * q + (i % 2 ? 1 : -1)), i % 3 ? 1 : 2, 1); }
} });


function bow(c) { return [c.ux + c.dx * 0.35, c.uy + c.dy * 0.35 - 0.1]; }      // 활 끝
function tp(c) { var p = c.ids && c.ids.length ? c.pos(c.ids[0]) : null; return p || [c.cx, c.cy]; }      // 한 사람을 겨눈 기술: 그 사람이 지금 선 자리
function shoot(c, x1, y1, o) { var b = bow(c); o = o || {}; return c.fx('arc_arrow', { x: b[0], y: b[1], x1: x1, y1: y1 - 0.1, h: o.h || 0, len: o.len || 6, c: o.c || P.cream, c2: o.c2 || P.white, cf: o.cf || P.red, tr: o.tr || 0, dur: o.dur || 0.12, d: o.d || 0 }); }
function brand(c, x, y, d) { c.ring(x, y, 11, P.red, { inv: true, w: 2, dur: 0.3, d: d || 0 }); }      // 표식이 박힌다
function stuck(c, x, y, dx, dur) { c.fx('arc_rain', { x: x, y: y, n: 1, r: 0, fall: 0.001, sx: -(dx || 0.6) * 9, h: 8, c: P.cream, cf: P.red, dur: dur || 1.6 }); }      // 박혀 남는 화살 한 대


X.reg('charisma', { cast: function (c) {
  c.castPose(P.gold).pose('rise', 0.4, 2).sfx('shout');
  c.fx('arc_flag', { x: c.ux, y: c.uy, c: P.gold, c2: P.red, dur: 0.9 });
  c.ring(c.ux, c.uy, 14, P.gold, { dur: 0.4 }).ring(c.ux, c.uy, 22, P.pale, { dur: 0.5, d: 0.1 });
  c.each(function (x, y, i, d) { c.fx('arc_chev', { x: x, y: y - 1.0, c: P.gold, c2: P.pale, up: 6, d: 0.1 + Math.min(0.25, d * 0.04), dur: 0.65 }); c.burst(x, y - 0.3, GOLD, 2, { up: 22, grav: -16, spd: 5, life: 0.5 }); }, 8);
  c.light(c.ux, c.uy, 20, P.gold, 0.45, 0.5);
} });

X.reg('arc_mark', {
  cast: function (c) {
    c.lunge().sfx('arc_twang'); shoot(c, c.cx, c.cy, { dur: 0.12 });
    c.fx('arc_reticle', { x: c.cx, y: c.cy, r0: 15, r: 7, close: 0.2, c: P.red, dur: 0.6 });
  },
  beat: function (c) {
    var t = tp(c), x = t[0], y = t[1];
    c.shape({ k: 'impact', x: x, y: y, dur: 0.18, c: P.white, r: 6 }).ring(x, y, 9, P.red, { inv: true, dur: 0.25 });
    c.spray(x, y, [P.cream, P.red, P.white], 6, c.ang, 0.9, { spd: 30, life: 0.22 });
    c.light(x, y, 12, P.red, 0.35, 0.2).boom('arc_thock');
  } });

X.reg('arc_retreat', {
  cast: function (c) {
    var b = bow(c);
    c.lunge().sfx('arc_twang'); shoot(c, c.cx, c.cy, { dur: 0.1, len: 7, tr: 8 });
    c.fx('cone', { x: b[0], y: b[1], a: c.ang, spread: 0.5, len: 11, c: P.cream, c2: P.white, dur: 0.2 });
  },
  beat: function (c) {
    var t = tp(c), x = t[0], y = t[1], ox = c.ux, oy = c.uy, nx = c.u.x, ny = c.u.y;      // 엔진은 이미 물러섰다 (c.u) · 화면의 몸(c.ux)은 아직 쏜 자리
    c.shape({ k: 'impact', x: x, y: y, dur: 0.2, c: P.white, r: 8 }).ring(x, y, 10, P.cream, { dur: 0.25 });
    c.spray(x, y, SPARK, 8, c.ang, 0.8, { spd: 40, life: 0.25 });
    c.light(x, y, 16, P.cream, 0.4, 0.2).shake(0.06).boom('arc_thock');
    if (Math.abs(nx - ox) + Math.abs(ny - oy) < 0.5) return;
    c.fx('stain', { x: ox, y: oy, r: 7, c: P.dust, a: 0.3, dur: 1.2 });
    c.burst(ox, oy + 0.3, DUST, 6, { up: 14, grav: 60, spd: 18, life: 0.4, spread: 8 });
    c.spray((ox + nx) / 2, (oy + ny) / 2, LEAF, 6, Math.atan2(ny - oy, nx - ox), 0.5, { spd: 26, up: 10, grav: 40, life: 0.5 });
    c.line(ox, oy + 0.4, nx, ny + 0.4, P.dust, { dur: 0.24 });
  } });

X.reg('xarc_mark', {
  cast: function (c) {
    var b = bow(c);
    c.lunge().sfx('arc_hawk').sfx('arc_twang');
    c.fx('arc_reticle', { x: c.cx, y: c.cy, r0: 24, r: 9, close: 0.16, spin: 2.4, tick: 4, c: P.red, dur: 1.0 });
    c.fx('arc_sight', { x0: b[0], y0: b[1], x1: c.cx, y1: c.cy, c: P.red, dur: 0.46 });
    shoot(c, c.cx, c.cy, { dur: 0.16, c2: P.red });
  },
  beat: function (c, i) {
    var t = tp(c), x = t[0], y = t[1];
    if (i === 0) {
      c.shape({ k: 'impact', x: x, y: y, dur: 0.18, c: P.red, r: 6 }); brand(c, x, y); c.burst(x, y, [P.red, P.cream], 5, { spd: 28, life: 0.22 }); c.sfx('arc_thock');
      c.fx('star', { x: x, y: y - 0.2, s: 4, c: P.red, dur: 0.24 });
      c.at(0.04, function () { c.lunge().sfx('arc_twang'); shoot(c, x, y, { dur: 0.22, len: 9, tr: 12, c2: P.gold }); });      // 본 화살: 둘째 박자에 닿는다
      return;
    }
    c.shape({ k: 'impact', x: x, y: y, dur: 0.26, c: P.white, r: 12 }); c.fx('shock', { x: x, y: y, r: 22, c: P.red, c2: P.white, w: 2, dur: 0.35 });
    c.fx('beam', { x0: x, y0: y, x1: x + c.dx * 1.5, y1: y + c.dy * 1.5, w: 2, c: P.cream, c2: P.white, dur: 0.25 });
    c.fx('stain', { x: x, y: y, r: 8, c: P.deep, a: 0.3, c2: P.red, n: 4, dur: 1.8 });
    c.spray(x, y, [P.white, P.cream, P.red], 14, c.ang, 0.5, { spd: 60, life: 0.3 }); c.burst(x, y, [P.red, P.white], 8, { spd: 36, life: 0.3 });
    c.light(x, y, 26, P.red, 0.55, 0.3).shake(0.16).stop(0.04).flash(P.red, 0.04).boom('arc_thock');
  } });

X.reg('xarc_pierce', {
  cast: function (c) {
    var b = bow(c), T = c.tiles, e = T.length ? T[T.length - 1] : [c.cx, c.cy];
    c.pose('back', 0.46, 3).sfx('swoosh').ghost(-c.dx * 0.25, -c.dy * 0.25, P.cream, 0.3, 0.4);
    c.fx('arc_sight', { x0: b[0], y0: b[1], x1: e[0], y1: e[1], c: P.cream, a: 0.75, dur: 0.34 });
    c.ring(b[0], b[1], 14, P.cream, { inv: true, dur: 0.28 }).light(b[0], b[1], 14, P.cream, 0.4, 0.3);
  },
  beat: function (c) {
    var b = bow(c), T = c.tiles, e = T.length ? T[T.length - 1] : [c.cx, c.cy], x1 = e[0] + c.dx * 0.4, y1 = e[1] + c.dy * 0.4, ux = c.ux, uy = c.uy;
    c.fx('beam', { x0: b[0], y0: b[1], x1: x1, y1: y1, w: 3, c: P.cream, c2: P.white, dur: 0.3 });
    c.fx('arc_arrow', { x: b[0], y: b[1], x1: x1, y1: y1, len: 12, tr: 16, c: P.white, c2: P.gold, cf: P.red, dur: 0.12 });
    c.fx('arc_groove', { x0: b[0], y0: b[1], x1: x1, y1: y1, c: P.dust, dur: 2.2 });
    c.hits(function (hx, hy, k) {
      var d = (Math.abs(hx - ux) + Math.abs(hy - uy)) * 0.018;
      c.shape({ k: 'impact', x: hx, y: hy, dur: 0.22, c: P.white, r: 9, d: d }); brand(c, hx, hy, d + 0.05);
      if (k < 5) c.spray(hx, hy, SPARK, 5, c.ang, 0.5, { spd: 50, life: 0.28 });
    }, 6);
    c.fx('shock', { x: b[0] + c.dx * 0.5, y: b[1] + c.dy * 0.5, r: 16, c: P.cream, thin: 1, w: 1, dur: 0.3 });
    stuck(c, e[0], e[1], c.dx || 0.3, 1.6);
    c.spray(b[0], b[1], DUST, 6, c.ang + 3.1416, 0.6, { spd: 26, up: 6, life: 0.35 });
    c.light(c.cx, c.cy, 26, P.cream, 0.5, 0.25).shake(0.2).stop(0.05).flash(P.cream, 0.05).boom('arc_snipe');
  } });

X.reg('xarc_storm', {
  cast: function (c) {
    var b = bow(c), k;
    c.pose('sink', 0.4, 2).sfx('arc_twang');
    for (k = 0; k < 4; k++) c.fx('arc_arrow', { x: b[0], y: b[1], x1: b[0] + c.dx * (0.7 + k * 0.5), y1: b[1] - 6 - (k % 2), len: 6, tr: 6, c: P.cream, c2: P.white, cf: P.red, d: k * 0.05, dur: 0.26 });
    c.at(0.12, function () { c.sfx('arc_twang'); });
  },
  mark: function (c, e) {
    var x = c.cx, y = c.cy, B = c.S.beats, T = e.dur, off = [[-0.8, -0.3], [0.8, 0.3], [0, 0]], k;
    c.fx('shadow', { x: x, y: y, r: 26, dur: T + B[2] });
    c.at(Math.max(0, T - 0.3), function () { c.sfx('arc_volley'); });
    for (k = 0; k < 3; k++) (function (k) {
      c.at(Math.max(0, T + B[k] - 0.14), function () { c.fx('arc_rain', { x: x + off[k][0], y: y + off[k][1], r: k === 2 ? 34 : 24, n: k === 2 ? 14 : 8, fall: 0.14, stag: 0.08, sx: k % 2 ? -16 : 16, c: P.cream, c2: P.white, cf: P.red, dur: 1.5 - k * 0.2 }); });
    })(k);
  },
  beat: function (c, i, last) {
    var x = c.cx, y = c.cy;
    c.hits(function (hx, hy, k) {
      c.shape({ k: 'impact', x: hx, y: hy, dur: 0.2, c: last ? P.white : P.cream, r: last ? 9 : 6 }); c.burst(hx, hy, SPARK, 2, { spd: 30, life: 0.2 });
      if (last && k < 3) brand(c, hx, hy, 0.06);
    }, last ? 4 : 2);
    c.burst(x, y + 0.2, DUST, last ? 10 : 6, { up: 12, grav: 50, spd: 30, life: 0.4, spread: last ? 44 : 30 });
    if (!last) { c.shake(0.08 + i * 0.04).sfx('arc_thock'); return; }
    c.fx('shock', { x: x, y: y, r: 36, c: P.cream, w: 2, dust: P.dust, dur: 0.4 }); c.fx('stain', { x: x, y: y, r: 24, c: P.dirt, a: 0.18, dur: 2 });
    c.light(x, y, 28, P.cream, 0.5, 0.3).shake(0.2).stop(0.04).flash(P.cream, 0.04).boom('arc_thock');
  } });


function aim(c, grand) {
  var b = bow(c), T = c.S.beats[0], x = c.cx, y = c.cy;
  c.dim(T + 0.3).pose('sink', T, 2).wash(P.night, grand ? 0.09 : 0.07, T + 0.3).sfx('arc_heart');
  c.at(T * 0.5, function () { c.sfx('arc_heart'); });
  c.fx('arc_sight', { x0: b[0], y0: b[1], x1: x, y1: y, c: grand ? P.gold : P.red, a: 0.9, grow: 0.3, dur: T + 0.04 });
  c.fx('arc_reticle', { x: x, y: y, r0: grand ? 34 : 26, r: 6, close: T / (T + 0.5), spin: grand ? 4.7 : 3.1, tick: 4, c: P.red, dur: T + 0.5 });
  if (grand) {
    c.fx('arc_reticle', { x: x, y: y, r0: 46, r: 12, close: T / (T + 0.5), spin: -3.1, tick: 3, c: P.gold, dur: T + 0.5 });
    c.fx('sigil', { x: c.ux, y: c.uy, r: 13, c: P.cream, c2: P.gold, sides: 0, runes: 4, dur: T + 0.2 });
    c.fx('emit', { x: b[0], y: b[1], sp: 0.6, rate: 14, n: 1, dur: T - 0.1, cols: GOLD, o: { up: 12, grav: -20, spd: 6, life: 0.4 } });
  }
  c.ring(b[0], b[1], grand ? 22 : 16, P.cream, { inv: true, dur: T * 0.5, d: T * 0.45 });
  c.at(T - 0.12, function () { c.fx('star', { x: b[0], y: b[1], s: grand ? 5 : 4, c: P.white, dur: 0.16 }); });      // 촉 끝이 번쩍
}
function snipe(c, grand) {
  var b = bow(c), t = tp(c), x = t[0], y = t[1], a = Math.atan2(y - b[1], x - b[0]), dx = Math.cos(a), dy = Math.sin(a), far = grand ? 4.5 : 1.6;
  c.fx('beam', { x0: b[0], y0: b[1], x1: x, y1: y, w: grand ? 5 : 4, c: P.cream, c2: P.white, dur: 0.24 });
  c.fx('beam', { x0: x, y0: y, x1: x + dx * far, y1: y + dy * far, w: 2, c: grand ? P.gold : P.dust, c2: P.pale, dur: grand ? 0.45 : 0.3 });      // 꿰뚫고 나간 길
  c.shape({ k: 'impact', x: x, y: y, dur: 0.3, c: P.white, r: grand ? 20 : 15 });
  c.fx('shock', { x: x, y: y, r: grand ? 34 : 28, c: P.red, c2: P.white, w: 3, dust: P.dust, dur: 0.45 }); c.fx('shock', { x: x, y: y, r: grand ? 46 : 38, c: P.white, w: 1, thin: 1, dur: 0.55, d: 0.1 });
  c.fx('crack', { x: x, y: y, r: grand ? 20 : 13, n: grand ? 8 : 6, c: grand ? P.red : null, dur: 2.4 });
  c.fx('cone', { x: x, y: y, a: a, spread: 0.45, len: grand ? 46 : 30, c: P.cream, c2: P.white, dur: 0.35 });
  c.spray(x, y, [P.white, P.cream, P.red], grand ? 30 : 22, a, 0.45, { spd: grand ? 110 : 84, life: 0.4, size: 2 }); c.burst(x, y, [P.white, P.red, P.cream], grand ? 16 : 12, { spd: 50, life: 0.35 });
  c.spray(b[0], b[1], DUST, 6, a + 3.1416, 0.7, { spd: 30, up: 6, life: 0.35 });      // 반동의 먼지
  stuck(c, x + dx * 0.2, y, dx || 0.3, 1.8);
  c.streak(grand ? 12 : 6, a, P.cream, 0.4, 0.3);
  c.light(x, y, grand ? 44 : 36, P.red, 0.8, 0.4).light(b[0], b[1], 18, P.cream, 0.5, 0.2).shake(grand ? 0.45 : 0.3).stop(grand ? 0.09 : 0.07).flash(P.white, grand ? 0.1 : 0.08).boom('arc_snipe');
  if (!grand) return;
  c.ghost(-dx * 0.25, -dy * 0.25, P.cream, 0.35, 0.4).wash(P.red, 0.08, 0.7);
  c.fx('stain', { x: x, y: y, r: 16, c: P.deep, a: 0.3, c2: P.red, n: 8, dur: 3 });
  c.at(0.22, function () {      // 뒤늦게 터지는 바람
    c.fx('shock', { x: x, y: y, r: 58, c: P.white, w: 1, thin: 1, dur: 0.6 }); c.fx('arc_groove', { x0: x, y0: y, x1: x + dx * far, y1: y + dy * far, c: P.dust, dur: 2.6 });
    c.fx('emit', { x: x + dx * 2, y: y + dy * 2, sp: 2.5, rate: 14, n: 1, dur: 0.8, cols: DUST, o: { up: 12, grav: 30, spd: 12, life: 0.6 } }); c.sfx('boom');
  });
}
X.reg('u_oneshot', { cast: function (c) { aim(c, false); }, beat: function (c) { snipe(c, false); } });
X.reg('ux_oneshot', { cast: function (c) { aim(c, true); }, beat: function (c) { snipe(c, true); } });


var BEND = [0, -7, 7, -12, 12];
function nock(c, grand) {
  var b = bow(c), T = c.S.beats[0], fl = 0.16;
  c.dim(T + 0.3).pose('back', T + 0.2, 3).sfx('swoosh');
  if (grand) c.fx('sigil', { x: c.ux, y: c.uy, r: 13, c: P.cream, c2: P.gold, sides: 5, skip: 2, dur: T + 0.3 });
  c.each(function (x, y, i) {
    c.fx('arc_sight', { x0: b[0], y0: b[1], x1: x, y1: y, c: grand ? P.gold : P.cream, a: 0.65, dur: T });
    c.fx('arc_reticle', { x: x, y: y, r0: 14, r: 7, close: (T - 0.02) / (T + 0.3), c: P.red, dur: T + 0.3 });
    c.fx('arc_arrow', { x: b[0], y: b[1], x1: x, y1: y - 0.1, h: BEND[i % 5], len: 8, tr: 10, c: P.cream, c2: grand ? P.gold : P.white, cf: P.red, d: T - fl, dur: fl });
  }, grand ? 5 : 3);
  c.at(T - fl, function () { c.lunge().sfx('arc_twang'); c.streak(grand ? 10 : 6, c.ang, P.cream, 0.35, 0.25); });
}
function volley(c, grand) {
  c.each(function (x, y) { c.burst(x, y + 0.3, DUST, 2, { up: 10, grav: 50, spd: 14, life: 0.35 }); }, 5);
  c.hits(function (x, y, k) {
    c.shape({ k: 'impact', x: x, y: y, dur: 0.24, c: P.white, r: grand ? 12 : 10 }); brand(c, x, y, 0.05);
    if (k < 3) c.fx('stain', { x: x, y: y, r: 9, c: P.green, a: 0.3, c2: P.leaf, n: 5, dur: 2.2 });      // 둔화: 발밑에 감기는 풀빛
    c.burst(x, y, SPARK, 6, { spd: 40, life: 0.3 }); c.burst(x, y + 0.3, LEAF, 4, { up: 8, grav: 20, spd: 14, life: 0.6 });
    c.light(x, y, 22, P.cream, 0.5, 0.3);
    if (grand) {
      c.fx('shock', { x: x, y: y, r: 18, c: P.gold, w: 1, thin: 1, dur: 0.4, d: 0.14 });
      c.fx('star', { x: x, y: y - 0.3, s: 4, c: P.gold, d: 0.2 + k * 0.05, dur: 0.26 });      // 꽂힌 화살이 차례로 금빛으로 한 번 더 번쩍
    }
  }, 5);
  c.shake(grand ? 0.36 : 0.24).stop(grand ? 0.07 : 0.05).flash(P.cream, grand ? 0.09 : 0.06).boom('arc_thock');
  if (grand) c.wash(P.green, 0.06, 0.7);
}
X.reg('u_three', { cast: function (c) { nock(c, false); }, beat: function (c) { volley(c, false); } });
X.reg('ux_three', { cast: function (c) { nock(c, true); }, beat: function (c) { volley(c, true); } });


function delugeUp(c, grand) {
  var b = bow(c), x = c.cx, y = c.cy, T = c.S.beats[0], k;
  c.dim(T + 0.5).wash(P.night, grand ? 0.1 : 0.08, grand ? 2.0 : 1.5).pose('sink', T, 2).sfx('arc_twang');
  for (k = 0; k < (grand ? 7 : 5); k++) c.fx('arc_arrow', { x: b[0], y: b[1], x1: b[0] + c.dx * (0.5 + k * 0.4), y1: b[1] - 6.5 - (k % 3) * 0.5, len: 6, tr: 6, c: P.cream, c2: P.white, cf: P.red, d: k * 0.035, dur: 0.24 });
  c.at(0.1, function () { c.sfx('arc_twang'); });
  c.fx('shadow', { x: x, y: y, r: 34, dur: T + 0.3 });
  if (grand) c.at(0.16, function () { c.fx('beam', { x0: x - 4, y0: y - 5.6, x1: x + 4, y1: y - 4.4, w: 4, c: P.cream, c2: P.white, dur: 0.45 }); c.streak(12, 1.85, P.cream, 0.9, 0.28); });      // 하늘이 갈라진다
  else c.at(Math.max(0, T - 0.25), function () { c.streak(6, 1.85, P.cream, 0.6, 0.25); });
  c.at(Math.max(0, T - 0.3), function () { c.sfx('arc_volley'); });
  c.at(Math.max(0, T - 0.14), function () { c.fx('arc_rain', { x: x, y: y, r: 36, n: grand ? 34 : 24, fall: 0.14, stag: 0.32, sx: 16, c: P.cream, c2: P.white, cf: P.red, dur: 1.6 }); });
}
function deluge(c, grand) {
  var x = c.cx, y = c.cy;
  c.hits(function (hx, hy, k) { c.shape({ k: 'impact', x: hx, y: hy, dur: 0.22, c: P.white, r: 9, d: k * 0.02 }); brand(c, hx, hy, 0.06 + k * 0.02); c.burst(hx, hy, SPARK, 3, { spd: 34, life: 0.24 }); }, 6);
  c.fx('shock', { x: x, y: y, r: 38, c: P.cream, w: 3, dust: P.dust, dur: 0.45 }); c.fx('stain', { x: x, y: y, r: 30, c: P.dirt, a: 0.2, dur: grand ? 4.5 : 3.5 });
  c.burst(x, y + 0.2, DUST, grand ? 26 : 20, { up: 14, grav: 50, spd: 36, life: 0.5, spread: 60 });
  c.light(x, y, 36, P.cream, 0.6, 0.4).shake(grand ? 0.4 : 0.28).stop(grand ? 0.08 : 0.06).flash(P.cream, grand ? 0.09 : 0.06).boom('arc_thock');
  if (grand) { c.fx('shock', { x: x, y: y, r: 54, c: P.white, w: 1, thin: 1, dur: 0.6, d: 0.12 }); c.fx('crack', { x: x, y: y, r: 22, n: 7, dur: 3 }); }
}
function rainTick(c, grand) {
  var T = c.tiles, t = T.length ? T[(c.i * 5) % T.length] : [c.cx, c.cy];
  c.fx('arc_rain', { x: (c.cx + t[0]) / 2, y: (c.cy + t[1]) / 2, r: 30, n: grand ? 10 : 7, fall: 0.1, stag: 0.3, sx: c.i % 2 ? -16 : 16, c: P.cream, c2: P.white, cf: P.red, dur: 0.9 });
  c.hits(function (hx, hy) { c.shape({ k: 'impact', x: hx, y: hy, dur: 0.18, c: P.cream, r: 5, d: 0.08 }); c.burst(hx, hy, SPARK, 2, { spd: 26, life: 0.2 }); }, 5);
  c.burst(c.cx, c.cy + 0.2, DUST, 5, { up: 10, grav: 50, spd: 24, life: 0.35, spread: 50 }); c.sfx('arrow');
}
X.reg('u_deluge', { cast: function (c) { delugeUp(c, false); }, beat: function (c) { deluge(c, false); }, zoneTick: function (c) { rainTick(c, false); } });
X.reg('ux_deluge', { cast: function (c) { delugeUp(c, true); }, beat: function (c) { deluge(c, true); }, zoneTick: function (c) { rainTick(c, true); },
  zoneEnd: function (c) {
    var x = c.cx, y = c.cy;
    c.fx('arc_rain', { x: x, y: y, r: 36, n: 18, fall: 0.1, stag: 0.1, sx: 16, c: P.cream, c2: P.gold, cf: P.red, dur: 1.2 });
    c.fx('shock', { x: x, y: y, r: 40, c: P.cream, c2: P.white, w: 2, dust: P.dust, dur: 0.45, d: 0.08 });
    c.hits(function (hx, hy) { c.shape({ k: 'impact', x: hx, y: hy, dur: 0.22, c: P.white, r: 9, d: 0.08 }); }, 6);
    c.burst(x, y + 0.2, DUST, 14, { up: 14, grav: 50, spd: 34, life: 0.45, spread: 56 }); c.light(x, y, 28, P.cream, 0.55, 0.35).shake(0.2).flash(P.cream, 0.05).boom('arc_volley');
  } });
})();


















var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx; if (!X) return;
var P = X.PAL.cle = { chi: '#ffd28a', pale: '#fff6d0', orange: '#f08a3a', deep: '#c85a1e', white: '#ffffff', palm: '#bfe8ff', blue: '#7fd0ff', deepblue: '#4a8fd0', gold: '#f6cf57', dust: '#d8c39a', earth: '#a8754a', dirt: '#6f4a2c', rock: '#8f9ab3', heal: '#9ef08a' };
var HIT = [P.white, P.pale, P.chi], GOLDHIT = [P.gold, P.white, P.chi], PALM = [P.palm, P.white, P.blue], GOLD = [P.gold, P.pale, P.white], ROCK = [P.dust, P.earth, P.dirt], K = '#1b1626';
var hs = X.hs, env = X.env, ease = X.ease;


X.def('cmd_cle', { desc: '호령. 모든 아군의 방어 +15% (20초), 기를 고르게 돌려 모두 조금 회복.' });

X.def('cle_combo', { beats: [0, 0.14, 0.28], eff: [{ t: 'dmg', m: 0.6 }, { t: 'mend', r: 4, m: 1.3 }, { t: 'dmg', m: 0.6, b: 1 }, { t: 'dmg', m: 0.7, b: 2 }] });

X.def('cle_kick', { beats: [0.16] });

X.def('cle_palm', { beats: [0, 0.18], eff: [{ t: 'dmg', m: 1.8, type: 'magic', stat: 'mix', b: 1 }, { t: 'knock', n: 1, b: 1 }, { t: 'aura', r: 2, m: 1.2 }, { t: 'mend', r: 4, m: 1.0 }],
  desc: '기를 모으며 둘레 2칸 아군을 회복하고, 4칸 안에서 가장 다친 아군은 더 회복. 곧바로 2칸 안의 적 하나에 기공 180%(마법 저항으로 막는다), 1칸 밀어낸다.' });

X.def('xcle_combo', { beats: [0, 0.22, 0.5], eff: [{ t: 'dmg', m: 0.8 }, { t: 'mend', r: 4, m: 1.6 }, { t: 'dmg', m: 0.8, b: 1 }, { t: 'dmg', m: 0.9, b: 2 }],
  desc: '붙은 적을 주먹, 주먹, 올려차기로 세 번 친다. 모두 250%. 4칸 안에서 가장 다친 아군 하나를 회복.' });

X.def('xcle_hands', { beats: [0, 0.14, 0.24, 0.34, 0.44, 0.54, 0.74],
  eff: [{ t: 'dmg', m: 0.5, b: 1 }, { t: 'mend', r: 4, m: 1.2 }, { t: 'dmg', m: 0.5, b: 2 }, { t: 'dmg', m: 0.5, b: 3 }, { t: 'dmg', m: 0.5, b: 4 }, { t: 'dmg', m: 0.5, b: 5 }, { t: 'dmg', m: 0.6, b: 6 }, { t: 'gauge', v: -40, b: 6 }] });

X.def('xcle_heaven', { beats: [0.3, 0.62],
  eff: [{ t: 'dmg', m: 1.15, type: 'magic', stat: 'mix' }, { t: 'aura', r: 2, m: 1.2 }, { t: 'dmg', m: 1.55, type: 'magic', stat: 'mix', b: 1 }, { t: 'knock', n: 2, b: 1 }],
  desc: '직선 5칸을 하늘의 손이 내리눌러 기공 115%, 이어서 땅이 갈라지며 155%, 두 칸 밀어낸다. 둘레 2칸 아군을 회복.' });

X.def('u_flurry', { beats: [0.18, 0.3, 0.4, 0.49, 0.57, 0.9],
  eff: [{ t: 'dmg', m: 0.5 }, { t: 'dmg', m: 0.5, b: 1 }, { t: 'dmg', m: 0.5, b: 2 }, { t: 'dmg', m: 0.5, b: 3 }, { t: 'dmg', m: 0.5, b: 4 }, { t: 'dmg', m: 0.85, drain: 0.2, b: 5 }, { t: 'gauge', v: -40, b: 5 }],
  desc: '붙은 적 하나에 다섯 번 몰아치고(50%씩) 힘을 모아 한 방(85%). 게이지를 깎고, 마지막 한 방의 피해 일부만큼 회복.' });

X.def('ux_flurry', { beats: [0.18, 0.29, 0.39, 0.48, 0.56, 0.85, 1.2],
  eff: [{ t: 'dmg', m: 0.6 }, { t: 'dmg', m: 0.6, b: 1 }, { t: 'dmg', m: 0.6, b: 2 }, { t: 'dmg', m: 0.6, b: 3 }, { t: 'dmg', m: 0.6, b: 4 }, { t: 'dmg', m: 0.7, b: 5 }, { t: 'gauge', v: -60, b: 5 }, { t: 'dmg', m: 0.82, drain: 0.3, b: 6 }],
  desc: '붙은 적 하나에 다섯 번 몰아치고(60%씩) 크게 한 방(70%), 뒤늦게 몸 안에서 기가 터진다(82%). 게이지를 크게 깎고, 마지막 피해 일부만큼 회복.' });

X.def('u_stance', { beats: [0.3] });
X.def('ux_stance', { beats: [0.4] });

X.def('u_palm', { beats: [0.55], desc: '기를 모아 0.55초 뒤 직선 4칸에 기공 230%, 1칸 밀어낸다. 둘레 2칸 아군을 조금 회복.' });
X.def('ux_palm', { beats: [0.65, 1.05],
  eff: [{ t: 'dmg', m: 2.5, type: 'magic', stat: 'mix' }, { t: 'dmg', m: 0.8, type: 'magic', stat: 'mix', b: 1 }, { t: 'knock', n: 2, b: 1 }, { t: 'aura', r: 2, m: 1.2, b: 1 }],
  desc: '기를 모아 직선 6칸에 기공 250%. 이어서 열린 하늘에서 빛이 내려 80%, 2칸 밀어낸다. 둘레 2칸 아군을 회복.' });


X.sound('cle_pulse', function (tone, noise) { noise(0.22, 0.22, 240, 0.7, 0, 'lowpass'); tone(200, 60, 0.2, 'sine', 0.1); tone(660, 330, 0.12, 'sine', 0.03, 0.02); }, 1.6);      // 기가 터진다
X.sound('cle_breath', function (tone, noise) { noise(0.3, 0.06, 700, 0.6, 0, 'lowpass'); tone(196, 294, 0.3, 'sine', 0.045); }, 1.85);      // 숨을 고른다
X.sound('cle_bell', function (tone, noise) { tone(196, 195, 0.5, 'sine', 0.08); tone(392, 390, 0.4, 'sine', 0.035); tone(588, 585, 0.3, 'triangle', 0.02); noise(0.05, 0.1, 500, 0.8); }, 1.4);      // 절의 종


function PL(g, a, b, c, d, w) { DS.VX.pxLine(g, a, b, c, d, w); }

var HAND = ['....1.1..', '..1.1.1.1', '..1.1.1.1', '1.1111111', '111111111', '.11111111', '..111111.', '...1111..'];
function hand(g, x, y, s, flip) { var r, q; for (r = 0; r < 8; r++) for (q = 0; q < 9; q++) if (HAND[r].charAt(q) === '1') g.fillRect(x + ((flip ? 8 - q : q) - 4.5) * s, y + (r - 4) * s, s, s); }

function handG(g, x, y, s, o) {
  var r, q, u, v, dx, dy, h = Math.max(1, Math.round(s * 0.6));
  for (r = 0; r < 8; r++) for (q = 0; q < 9; q++) {
    if (HAND[r].charAt(q) !== '1') continue; u = q - 4; v = r - 3.5;
    if (o === 1) { dx = -v; dy = u; } else if (o === 2) { dx = -u; dy = -v; } else if (o === 3) { dx = v; dy = -u; } else { dx = u; dy = v; }
    g.fillRect(Math.round(x + dx * s - s / 2), Math.round(y + dy * s * 0.6 - h / 2), s, h);
  }
}

var FIST = ['.11112.', '1111122', '1133332', '1111122', '1222332', '.11112.'];
function fist(g, x, y, s, left, c, c2, mode) {      // mode 0 = 한 빛깔(밑그림 · 번쩍임) · 1 = 제 빛깔
  var r, q, v;
  for (r = 0; r < 6; r++) for (q = 0; q < 7; q++) {
    v = FIST[r].charAt(q); if (v === '.') continue;
    if (mode) g.fillStyle = v === '1' ? c : v === '2' ? c2 : K;
    g.fillRect(x + ((left ? 6 - q : q) - 3.5) * s, y + (r - 3) * s, s, s);
  }
}
X.kind('cle_fist', { L: 1, draw: function (g, p, f, time, V, cx, cy) {
  var s = p.s || 1, q = Math.min(1, f / 0.45), back = (p.fly || 0) * (1 - ease(q)), ca = Math.cos(p.a || 0), sa = Math.sin(p.a || 0), x = Math.round(cx - ca * back), y = Math.round(cy - 2 - sa * back);
  var a = f < 0.5 ? 1 : 1 - (f - 0.5) / 0.5, left = ca < -0.3, pop = f > 0.4 && f < 0.62, tr = (p.tr || 4) * s, j;
  g.globalAlpha = a * 0.6; g.fillStyle = p.c2 || '#ffffff';
  for (j = -1; j <= 1; j++) PL(g, x - ca * (3.5 * s + 2) - sa * j * s * 1.5, y - sa * (3.5 * s + 2) + ca * j * s * 1.5, x - ca * (3.5 * s + 2 + tr * (j ? 0.6 : 1)) - sa * j * s * 1.5, y - sa * (3.5 * s + 2 + tr * (j ? 0.6 : 1)) + ca * j * s * 1.5, 1);
  g.globalAlpha = a * 0.8; g.fillStyle = K; fist(g, x + 1, y + 1, s, left, 0, 0, 0); fist(g, x - 1, y, s, left, 0, 0, 0);
  g.globalAlpha = a;
  if (pop) { g.fillStyle = '#ffffff'; fist(g, x, y, s, left, 0, 0, 0); } else fist(g, x, y, s, left, p.c, p.c2 || '#fff6d0', 1);
} });

X.kind('cle_palm', { L: 1, draw: function (g, p, f, time, V, cx, cy) {
  var q = p.x1 != null ? ease(Math.min(1, f / (p.mv || 0.8))) : 0, x = Math.round(cx + (p.x1 != null ? (p.x1 - p.x) * 16 * q : 0)), y = Math.round(cy - 2 + (p.y1 != null ? (p.y1 - p.y) * 16 * q : 0));
  var a = env(f, 0.08, 0.3) * (p.al || 0.92), s = Math.max(1, Math.round((p.s || 2) * (p.grow ? 0.6 + 0.4 * Math.min(1, f * 5) : 1)));
  g.globalAlpha = a * 0.55; g.fillStyle = p.c2 || K; hand(g, x + 1, y + 1, s, p.flip);
  g.globalAlpha = a; g.fillStyle = f < (p.pop == null ? 0.18 : p.pop) ? '#ffffff' : p.c; hand(g, x, y, s, p.flip);
  if (s > 1) { g.globalAlpha = a * 0.7; g.fillStyle = '#ffffff'; g.fillRect(x - s, y + s, s * 2, s); }
} });

X.kind('cle_print', { L: 0, draw: function (g, p, f, time, V, cx, cy) {
  var a = env(f, 0.03, 0.5);
  g.globalAlpha = a * 0.3; g.fillStyle = K; handG(g, cx + 1, cy + 7, p.s || 2, p.o || 0);
  g.globalAlpha = a * (f < 0.12 ? 1 : 0.75); g.fillStyle = f < 0.12 ? '#ffffff' : p.c; handG(g, cx, cy + 6, p.s || 2, p.o || 0);
} });

X.kind('cle_aura', { L: 1, draw: function (g, p, f, time, V, cx, cy) {
  var a = env(f, 0.1, 0.3), t = f * p.dur * 9, H = p.h || 20, j, x, h;
  for (j = 0; j < 10; j++) {
    x = Math.round(cx + (j < 5 ? -9 + j : 5 + (j - 5))); h = Math.round(H * (0.45 + 0.55 * Math.abs(Math.sin(t + j * 1.7))) * (0.6 + 0.4 * hs(j, p.sd)) * (j === 0 || j === 9 ? 0.6 : 1));
    g.globalAlpha = a * 0.75; g.fillStyle = j % 2 ? p.c : (p.c2 || '#fff6d0'); g.fillRect(x, cy + 7 - h, 1, h);
    g.globalAlpha = a; g.fillStyle = '#ffffff'; g.fillRect(x, cy + 7 - h, 1, 2);
  }
} });

X.kind('cle_mount', { L: 0, draw: function (g, p, f, time, V, cx, cy) {
  var H = p.h || 46, W = p.w || 60, up = ease(Math.min(1, f / 0.18)), a = env(f, 0.05, 0.4), h = Math.round(H * up), top = Math.round(cy + 6 - h), i, half, x0;
  for (i = 0; i < h; i++) {
    half = Math.round((i / H) * W / 2 * (1 + 0.14 * Math.sin(i * 0.8)) + 1); x0 = Math.round(cx - half + Math.sin(i * 0.37) * 2);
    g.globalAlpha = a * 0.34; g.fillStyle = i < H * 0.22 ? '#ffffff' : p.c; g.fillRect(x0, top + i, half * 2, 1);
    g.globalAlpha = a * 0.8; g.fillStyle = p.c2 || '#ffffff'; g.fillRect(x0, top + i, 1, 1); g.fillRect(x0 + half * 2 - 1, top + i, 1, 1);
  }
  for (i = 0; i < h * 0.55; i++) {      // 곁의 작은 봉우리
    half = Math.round((i / H) * W / 2 * 0.9 + 1); x0 = Math.round(cx - W * 0.33 - half);
    g.globalAlpha = a * 0.24; g.fillStyle = p.c; g.fillRect(x0, top + Math.round(h * 0.45) + i, half * 2, 1);
  }
} });

var MINI = ['1.1.1', '1.1.1', '11111', '11111', '.111.'];
function mini(g, x, y) { var r, q; for (r = 0; r < 5; r++) for (q = 0; q < 5; q++) if (MINI[r].charAt(q) === '1') g.fillRect(x + q - 2, y + r - 2, 1, 1); }
X.kind('cle_halo', { L: 1, draw: function (g, p, f, time, V, cx, cy) {
  var a = env(f, 0.08, 0.3), t = f * p.dur, k, j, n, R, an, x, y, open = f * 6;
  for (k = 0; k < 2; k++) {
    R = (p.r || 14) + k * 8; n = 5 + k * 4;
    for (j = 0; j < n; j++) {
      if (Math.abs(j - (n - 1) / 2) / n > open) continue;
      an = 3.1416 + (j + 0.5) / n * 3.1416 + Math.sin(t * 3 + k) * 0.05; x = Math.round(cx + Math.cos(an) * R * 1.15); y = Math.round(cy - 2 + Math.sin(an) * R);
      g.globalAlpha = a * 0.7; g.fillStyle = p.c3 || K; mini(g, x + 1, y + 1);
      g.globalAlpha = a; g.fillStyle = k ? (p.c2 || p.c) : p.c; mini(g, x, y);
    }
  }
} });

X.kind('cle_wheel', { L: 1, draw: function (g, p, f, time, V, cx, cy) {
  var R = (p.r || 16) * (0.5 + 0.5 * Math.min(1, f * 5)), a = env(f, 0.1, 0.3) * 0.9, rot = f * p.dur * 1.4, n = Math.round(R * 1.8), i, an;
  cy -= 3;
  for (i = 0; i < n; i++) { an = i / n * 6.2832; g.globalAlpha = a * 0.4; g.fillStyle = K; g.fillRect(Math.round(cx + Math.cos(an) * R), Math.round(cy + Math.sin(an) * R) + 1, 1, 1); g.globalAlpha = a; g.fillStyle = p.c; g.fillRect(Math.round(cx + Math.cos(an) * R), Math.round(cy + Math.sin(an) * R), 1, 1); }
  for (i = 0; i < 8; i++) { an = rot + i * 0.7854; g.globalAlpha = a * 0.7; g.fillStyle = p.c; PL(g, cx + Math.cos(an) * (R - 5), cy + Math.sin(an) * (R - 5), cx + Math.cos(an) * R, cy + Math.sin(an) * R, 1); g.globalAlpha = a; g.fillStyle = p.c2 || '#ffffff'; g.fillRect(Math.round(cx + Math.cos(an) * (R + 2)) - 1, Math.round(cy + Math.sin(an) * (R + 2)) - 1, 2, 2); }
} });


function tp(c) { var p = c.ids && c.ids.length ? c.pos(c.ids[0]) : null; return p || [c.cx, c.cy]; }      // 한 사람을 겨눈 기술: 그 사람이 지금 선 자리
function fistAt(c) { return [c.ux + c.dx * 0.35, c.uy + c.dy * 0.35 - 0.2]; }      // 내지르는 손
function lineO(c) { return Math.abs(c.dx) >= Math.abs(c.dy) ? (c.dx > 0 ? 1 : 3) : (c.dy > 0 ? 2 : 0); }      // 길의 방향 (손자국이 가리키는 쪽)


X.reg('cle_combo', { beat: function (c, i, last) {
  var t = tp(c), x = t[0], y = t[1], o = i ? 0.14 : -0.14;
  c.lunge();
  if (!last) {
    c.fx('cle_fist', { x: x - c.dx * 0.3 - c.dy * o, y: y - c.dy * 0.3 + c.dx * o - (i ? 0 : 0.12), a: c.ang, s: 1, fly: 5, c: P.chi, c2: P.pale, dur: 0.16 });
    c.burst(x, y, HIT, 3, { spd: 26, life: 0.18 }); c.sfx('punch'); return;
  }
  c.fx('arc', { x: x - c.dx * 0.25, y: y, r: 8, a0: c.ang - 1.5, sw: 3, c: P.pale, c2: P.orange, w: 2, dur: 0.18 });
  c.shape({ k: 'impact', x: x, y: y, dur: 0.16, c: P.white, r: 6 });
  c.burst(x, y, HIT, 5, { spd: 34, life: 0.2 }); c.boom('kick');
} });

X.reg('cmd_cle', { cast: function (c) {
  var x = c.ux, y = c.uy;
  c.castPose(P.chi).pose('sink', 0.5, 2).sfx('cle_breath');
  c.ring(x, y, 18, P.pale, { inv: true, dur: 0.26 }).ring(x, y, 20, P.chi, { dur: 0.4, d: 0.24 });
  c.each(function (ax, ay, i, d) { if (i < 6) c.ring(ax, ay, 7, P.chi, { rise: true, dur: 0.45, d: 0.24 + Math.min(0.2, d * 0.04) }); c.burst(ax, ay - 0.2, [P.chi, P.pale, P.heal], 2, { up: 20, grav: -14, spd: 4, life: 0.5 }); }, 7);
} });

X.reg('cle_kick', {
  cast: function (c) { c.pose('hop', 0.18, 6); c.line(c.ux, c.uy - 0.2, c.u.x, c.u.y - 0.5, P.pale, { dur: 0.18 }); },
  beat: function (c) {
    var t = tp(c), x = t[0], y = t[1];
    c.fx('arc', { x: x - c.dx * 0.2, y: y - 0.1, r: 9, a0: c.ang - 1.7, sw: 3.4, c: P.white, c2: P.chi, w: 2, dur: 0.2 });
    c.shape({ k: 'impact', x: x, y: y, dur: 0.2, c: P.pale, r: 8 });
    c.fx('shock', { x: c.u.x, y: c.u.y, r: 11, c: P.dust, w: 1, thin: 1, dur: 0.28 });
    c.burst(x, y, HIT, 7, { spd: 38, up: 8, life: 0.25 });
    c.lunge().light(x, y, 14, P.chi, 0.38, 0.2).boom('kick');
  } });

X.reg('cle_palm', {
  cast: function (c) { c.pose('back', 0.3, 3).sfx('qi'); },
  beat: function (c, i) {
    var t = tp(c), x = t[0], y = t[1], h = fistAt(c);
    if (i === 0) { c.ring(h[0], h[1], 13, P.palm, { inv: true, w: 2, dur: 0.18 }); c.burst(h[0], h[1], PALM, 4, { spd: 8, life: 0.2 }); return; }
    c.fx('cle_palm', { x: x - c.dx * 0.35, y: y - c.dy * 0.35 - 0.1, s: 2, flip: c.dx < 0, c: P.palm, c2: P.deepblue, dur: 0.3 });
    c.fx('cone', { x: x + c.dx * 0.3, y: y + c.dy * 0.3, a: c.ang, spread: 0.55, len: 24, c: P.blue, c2: P.white, dur: 0.32 });
    c.ring(x, y, 13, P.blue, { w: 2, dur: 0.32 }).shape({ k: 'impact', x: x, y: y, dur: 0.22, c: P.white, r: 9 });
    c.spray(x, y, PALM, 8, c.ang, 0.6, { spd: 46, life: 0.3 }); c.burst(x, y, PALM, 6, { spd: 30, life: 0.3, flat: true });
    c.light(x, y, 20, P.blue, 0.48, 0.3).shake(0.1).flash(P.palm, 0.03).boom('cle_pulse');
  } });

X.reg('xcle_combo', { beat: function (c, i, last) {
  var t = tp(c), x = t[0], y = t[1], o = i ? 0.16 : -0.16;
  if (!last) {
    c.lunge();
    c.fx('cle_fist', { x: x - c.dx * 0.15 - c.dy * o, y: y - c.dy * 0.15 + c.dx * o - 0.1, a: c.ang, s: 2, fly: 7, c: P.chi, c2: P.gold, dur: 0.2 });
    c.fx('star', { x: x - c.dy * o, y: y - 0.3 + c.dx * o, s: 3, c: P.gold, d: 0.06, dur: 0.2 });
    c.burst(x, y, GOLDHIT, 5, { spd: 34, life: 0.22 }); c.shake(0.06 + i * 0.03).sfx('punch');
    if (i === 1) c.at(0.1, function () { c.pose('hop', 0.3, 8); });
    return;
  }
  c.fx('arc', { x: x - c.dx * 0.15, y: y, r: 13, a0: 1.5708, sw: (c.dx < 0 ? -1 : 1) * 3.6, c: P.white, c2: P.gold, w: 3, dur: 0.26 });
  c.fx('column', { x: x, y: y, w: 3, h: 34, c: P.gold, c2: P.white, a: 0.5, dur: 0.24 });
  c.ghost(0, 0.2, P.chi, 0.3, 0.45);
  c.shape({ k: 'impact', x: x, y: y - 0.3, dur: 0.26, c: P.white, r: 12 });
  c.fx('shock', { x: x, y: y, r: 20, c: P.chi, c2: P.white, w: 2, dust: P.dust, dur: 0.38 }); c.fx('crack', { x: x, y: y, r: 9, n: 5, dur: 2 });
  c.spray(x, y, GOLDHIT, 10, -1.5708, 0.8, { spd: 60, grav: 120, life: 0.4 }); c.burst(x, y, HIT, 8, { spd: 40, life: 0.28 });
  c.light(x, y, 26, P.chi, 0.55, 0.3).shake(0.2).stop(0.05).flash(P.chi, 0.05).boom('kick');
} });

X.reg('xcle_hands', {
  cast: function (c) { c.pose('sink', 0.7, 2).sfx('qi'); },
  beat: function (c, i, last) {
    var t = tp(c), x = t[0], y = t[1], k;
    if (i === 0) { c.fx('cle_halo', { x: c.ux, y: c.uy, r: 14, c: P.pale, c2: P.gold, c3: P.deep, dur: 1.0 }); c.ghost(-0.3, 0, P.gold, 0.6, 0.3).ghost(0.3, 0, P.gold, 0.6, 0.3); return; }
    if (!last) {
      for (k = 0; k < 2; k++) c.fx('cle_palm', { x: x + (hs(i * 3 + k, 7) - 0.5) * 0.9 - c.dx * 0.2, y: y - 0.15 + (hs(i * 5 + k, 3) - 0.5) * 0.8, s: 1, flip: k, c: k ? P.pale : P.chi, c2: P.deep, pop: 0.3, d: k * 0.05, dur: 0.18 });
      c.burst(x, y, HIT, 3, { spd: 30, life: 0.18 }); if (i % 2) c.lunge(); c.shake(0.05).sfx('punch'); return;
    }
    c.lunge();
    c.fx('cle_palm', { x: x - c.dx * 0.2, y: y - 0.2, s: 3, c: P.gold, c2: P.deep, grow: 1, dur: 0.34 });
    c.ring(x, y, 18, P.gold, { w: 2, dur: 0.35 }); c.fx('shock', { x: x, y: y, r: 22, c: P.chi, c2: P.white, w: 2, dur: 0.4 });
    c.shape({ k: 'impact', x: x, y: y, dur: 0.26, c: P.white, r: 12 });
    c.spray(x, y, GOLDHIT, 8, c.ang, 0.5, { spd: 56, life: 0.3 }); c.burst(x, y, GOLDHIT, 12, { spd: 40, life: 0.32 });
    c.light(x, y, 28, P.gold, 0.6, 0.3).shake(0.2).stop(0.05).flash(P.gold, 0.05).wash(P.gold, 0.04, 0.5).boom('cle_pulse');
  } });

X.reg('xcle_heaven', {
  cast: function (c) {
    c.pose('rise', 0.3, 4).sfx('qi').ghost(0, 0, P.palm, 0.4, 0.35); c.ring(c.ux, c.uy, 20, P.palm, { inv: true, w: 2, dur: 0.28 });
    c.each(function (x, y, k) { c.fx('shadow', { x: x, y: y, r: 7, d: k * 0.03, dur: 0.3 - k * 0.03 }); }, 5);
  },
  beat: function (c, i) {
    var x = c.cx, y = c.cy, T = c.tiles, n = T.length, o = lineO(c);
    if (i === 0) {
      c.pose('sink', 0.3, 3);
      c.each(function (tx, ty, k) { c.fx('cle_print', { x: tx, y: ty, s: 2, o: o, c: P.palm, d: k * 0.035, dur: 1.1 }); c.burst(tx, ty + 0.2, PALM, 2, { spd: 20, life: 0.3, flat: true }); }, 5);
      c.hits(function (hx, hy) { c.shape({ k: 'impact', x: hx, y: hy, dur: 0.2, c: P.palm, r: 8 }); }, 3);
      c.light(x, y, 26, P.blue, 0.5, 0.3).shake(0.14).flash(P.palm, 0.03).sfx('cle_pulse'); return;
    }
    if (n > 1) c.fx('crack', { x: T[1][0], y: T[1][1], r: 16, n: 5, c: P.orange, dur: 2.4 });
    if (n > 3) c.fx('crack', { x: T[3][0], y: T[3][1], r: 16, n: 5, c: P.orange, dur: 2.4 });
    c.hits(function (hx, hy) { c.fx('spike', { x: hx + c.rnd(0.2), y: hy + 0.1, h: 12, w: 6, c: ROCK, lean: c.rnd(2), dur: 0.5 }); c.spray(hx, hy, ROCK, 3, -1.5708, 0.8, { spd: 44, grav: 150, life: 0.4, size: 2 }); }, 3);
    c.fx('shock', { x: x, y: y, r: 34, c: P.chi, c2: P.white, w: 2, dust: P.dust, dur: 0.42 });
    c.each(function (tx, ty) { c.spray(tx, ty, ROCK, 3, -1.5708, 1.0, { spd: 40, grav: 150, life: 0.4 }); }, 5);
    c.light(x, y, 28, P.chi, 0.55, 0.3).shake(0.22).stop(0.05).flash(P.chi, 0.05).wash(P.chi, 0.04, 0.5).boom('quakeHit');
  } });


function flurryUp(c, grand) {
  c.dim(grand ? 1.5 : 1.2).pose('shake', 0.6, 1).sfx('swoosh').ghost(-c.dx * 0.2, 0.12, P.chi, 0.5, 0.35).ghost(-c.dx * 0.2, -0.12, P.chi, 0.5, 0.35);
  c.streak(grand ? 12 : 6, c.ang, P.chi, 0.7, 0.24);
  if (grand) { c.fx('sigil', { x: c.ux, y: c.uy, r: 13, c: P.chi, c2: P.gold, sides: 8, skip: 3, dur: 1.3 }); c.ghost(-c.dx * 0.4, 0, P.gold, 0.6, 0.3); }
}
function drain(c, x, y) { c.at(0.12, function () { c.line(x, y, c.ux, c.uy, P.heal, { dur: 0.25, zig: true }); c.burst(c.ux, c.uy, [P.heal, P.pale], 5, { up: 22, grav: -16, spd: 6, life: 0.5 }); }); }      // 되찾는 기
function flurry(c, i, last, grand) {
  var t = tp(c), x = t[0], y = t[1], B = c.S.beats, k, h;
  if (i < 5) {      // 몰아치기: 박자마다 주먹 셋이 다른 자리에
    for (k = 0; k < 3; k++) c.fx('cle_fist', { x: x - c.dx * 0.25 + (hs(i * 3 + k, 5) - 0.5) * 0.7, y: y - 0.1 + (hs(i * 7 + k, 2) - 0.5) * 0.8, a: c.ang, s: 1, fly: 9, tr: 7, c: [P.chi, P.orange, P.chi][(i + k) % 3], c2: P.pale, d: k * 0.03, dur: 0.14 });
    c.burst(x, y, HIT, 3, { spd: 36, life: 0.18 }); c.lunge().shake(0.06 + i * 0.02).sfx('punch');
    if (i === 4) { h = fistAt(c); c.pose('back', (B[5] - B[4]) / 0.7, 5); c.ring(h[0], h[1], 18, P.gold, { inv: true, w: 2, dur: (B[5] - B[4]) * 0.8 }); }      // 크게 당긴다
    return;
  }
  if (i === 5) {      // 크게 한 방
    c.fx('cle_fist', { x: x - c.dx * 0.1, y: y - 0.1, a: c.ang, s: 2, fly: 12, tr: 9, c: P.chi, c2: P.pale, dur: 0.3 });
    c.shape({ k: 'impact', x: x, y: y, dur: 0.3, c: P.white, r: 16 });
    c.fx('shock', { x: x, y: y, r: 28, c: P.chi, c2: P.white, w: 3, dust: P.dust, dur: 0.45 });
    c.fx('cone', { x: x, y: y, a: c.ang, spread: 0.5, len: 40, c: P.chi, c2: P.white, dur: 0.35 });
    c.fx('crack', { x: x, y: y, r: 14, n: 6, dur: 2.4 });
    c.spray(x, y, HIT, 20, c.ang, 0.5, { spd: 90, life: 0.4, size: 2 }); c.burst(x, y, HIT, 12, { spd: 50, life: 0.35 });
    c.ghost(-c.dx * 0.3, 0, P.chi, 0.3, 0.45);
    c.light(x, y, 36, P.chi, 0.8, 0.4).shake(grand ? 0.36 : 0.32).stop(0.07).flash(P.white, 0.08).wash(P.chi, 0.06, 0.6).boom('cle_pulse').sfx('punch');
    if (!grand) { drain(c, x, y); return; }
    for (k = 0; k < 3; k++) c.fx('star', { x: x + (k - 1) * 0.3, y: y - 0.2 + (k % 2) * 0.3, s: 3 + k, c: P.gold, d: 0.08 + k * 0.08, dur: 0.3 });      // 몸 안에 남은 기
    return;
  }
  c.fx('column', { x: x, y: y, w: 8, h: 84, c: P.chi, c2: P.white, a: 0.6, dur: 0.35 });      // 안에서 터진다
  c.fx('shock', { x: x, y: y, r: 38, c: P.gold, c2: P.white, w: 3, dust: P.dust, dur: 0.5 }); c.fx('shock', { x: x, y: y, r: 54, c: P.white, w: 1, thin: 1, dur: 0.6, d: 0.12 });
  c.fx('crack', { x: x, y: y, r: 22, n: 8, c: P.orange, dur: 3 }); c.fx('stain', { x: x, y: y, r: 18, c: P.dirt, a: 0.25, c2: P.chi, n: 8, dur: 3 });
  c.shape({ k: 'impact', x: x, y: y, dur: 0.32, c: P.white, r: 20 });
  c.fx('cone', { x: x, y: y, a: c.ang, spread: 0.6, len: 46, c: P.gold, c2: P.white, dur: 0.4 });
  c.burst(x, y, GOLDHIT, 30, { spd: 90, life: 0.5, size: 2 });
  c.fx('emit', { x: x, y: y - 0.2, sp: 2.5, rate: 14, n: 1, dur: 1.0, cols: GOLD, o: { up: 26, grav: -14, spd: 5, life: 0.8 } });
  c.streak(10, -1.5708, P.gold, 0.5, 0.25);
  c.light(x, y, 44, P.gold, 0.85, 0.5).shake(0.45).stop(0.09).flash(P.white, 0.1).wash(P.gold, 0.1, 0.9).boom('cle_pulse').sfx('boom');
  drain(c, x, y);
}
X.reg('u_flurry', { cast: function (c) { flurryUp(c, false); }, beat: function (c, i, last) { flurry(c, i, last, false); } });
X.reg('ux_flurry', { cast: function (c) { flurryUp(c, true); }, beat: function (c, i, last) { flurry(c, i, last, true); } });


function stanceUp(c, grand) {
  var x = c.ux, y = c.uy, T = c.S.beats[0];
  c.dim(T + 0.7).pose('sink', T + 0.3, 3).sfx('qi');
  c.ring(x, y, 30, P.gold, { inv: true, w: 2, dur: T }).ring(x, y, 22, P.chi, { inv: true, dur: T * 0.8, d: T * 0.2 });
  c.fx('emit', { x: x, y: y, sp: 2.4, rate: 20, n: 1, dur: T, cols: GOLD, o: { up: 26, grav: -30, spd: 4, life: 0.4 } });
  if (grand) c.fx('sigil', { x: x, y: y, r: 30, c: P.gold, c2: P.white, sides: 8, skip: 3, dur: T + 1.4, spin: 0.5 });
}
function stance(c, grand) {
  var x = c.ux, y = c.uy;
  c.fx('cle_mount', { x: x, y: y, h: grand ? 62 : 46, w: grand ? 84 : 62, c: P.rock, c2: grand ? P.gold : P.pale, dur: grand ? 2.2 : 1.7 });
  if (grand) c.fx('cle_wheel', { x: x, y: y - 0.4, r: 17, c: P.gold, c2: P.pale, dur: 2.2 });
  c.fx('cle_aura', { x: x, y: y, h: grand ? 28 : 21, c: P.gold, c2: P.pale, dur: grand ? 2.0 : 1.6 });
  c.fx('shock', { x: x, y: y, r: grand ? 34 : 26, c: P.gold, c2: P.white, w: 3, dust: P.dust, dur: 0.45 }); c.fx('crack', { x: x, y: y, r: grand ? 20 : 14, n: grand ? 8 : 6, c: grand ? P.gold : null, dur: 2.6 });
  c.fx('dome', { x: x, y: y, r: 11, c: P.gold, c2: P.white, dur: 1.0 });
  c.spray(x, y + 0.3, ROCK, 10, -1.5708, 1.3, { spd: 44, grav: 150, life: 0.45, size: 2 }); c.burst(x, y, GOLD, grand ? 22 : 16, { up: 30, grav: -20, spd: 14, life: 0.8, spread: 16 });
  c.light(x, y, grand ? 44 : 36, P.gold, 0.75, 0.9).shake(grand ? 0.4 : 0.26).stop(grand ? 0.07 : 0.05).flash(P.gold, grand ? 0.1 : 0.06).wash(P.gold, grand ? 0.1 : 0.06, grand ? 1.3 : 1.0).boom('quakeHit').sfx('cle_bell');
  if (!grand) return;
  c.fx('column', { x: x, y: y, w: 9, h: 100, c: P.gold, c2: P.white, a: 0.55, dur: 0.5 }); c.fx('shock', { x: x, y: y, r: 52, c: P.white, w: 1, thin: 1, dur: 0.6, d: 0.12 });
  c.fx('emit', { x: x, y: y - 0.4, sp: 3, rate: 14, n: 1, dur: 1.4, cols: GOLD, o: { up: 26, grav: -14, spd: 4, life: 0.9 } });
  c.streak(10, -1.5708, P.gold, 0.7, 0.25); c.ghost(0, 0, P.gold, 0.6, 0.45);
}
X.reg('u_stance', { cast: function (c) { stanceUp(c, false); }, beat: function (c) { stance(c, false); } });
X.reg('ux_stance', { cast: function (c) { stanceUp(c, true); }, beat: function (c) { stance(c, true); } });


function palmUp(c, grand) {
  var h = fistAt(c), T = c.S.beats[0];
  c.dim(T + 0.4).pose('back', T / 0.68, grand ? 6 : 5).sfx('qi');
  c.ring(h[0], h[1], grand ? 30 : 24, P.palm, { inv: true, w: 2, dur: T * 0.6 }).ring(h[0], h[1], grand ? 22 : 18, P.blue, { inv: true, dur: T * 0.5, d: T * 0.4 });
  c.fx('emit', { x: h[0], y: h[1], sp: 1.6, rate: 22, n: 1, dur: T - 0.05, cols: PALM, o: { spd: 14, grav: -10, life: 0.3 } });
  c.fx('sigil', { x: c.ux, y: c.uy, r: grand ? 16 : 12, c: P.palm, c2: P.white, sides: grand ? 8 : 0, skip: 3, runes: 4, dur: T + 0.2 });
  c.at(T * 0.5, function () { c.ghost(-c.dx * 0.2, -c.dy * 0.2, P.palm, 0.35, 0.4); c.sfx('swoosh'); });
  if (grand) c.wash(P.deepblue, 0.07, T + 0.3);
}
function palmHit(c, grand) {
  var T = c.tiles, n = T.length, e = n ? T[n - 1] : [c.cx, c.cy], s0 = n ? T[0] : [c.cx, c.cy], x = c.cx, y = c.cy, px = -c.dy, py = c.dx, ux = c.ux, uy = c.uy, k;
  c.fx('cle_palm', { x: s0[0] - c.dx * 0.3, y: s0[1] - c.dy * 0.3 - 0.2, x1: e[0], y1: e[1] - 0.2, mv: 0.75, s: grand ? 5 : 4, flip: c.dx < 0, c: P.palm, c2: P.deepblue, al: 0.8, dur: grand ? 0.42 : 0.36 });
  c.fx('beam', { x0: ux + c.dx * 0.5, y0: uy + c.dy * 0.5, x1: e[0] + c.dx * 0.5, y1: e[1] + c.dy * 0.5, w: grand ? 6 : 5, c: P.blue, c2: P.white, dur: 0.36 });
  c.hits(function (hx, hy, q) { var d = (Math.abs(hx - ux) + Math.abs(hy - uy)) * 0.035; c.shape({ k: 'impact', x: hx, y: hy, dur: 0.24, c: P.white, r: 10, d: d }); c.spray(hx, hy, PALM, 4, c.ang, 0.5, { spd: 60, life: 0.3 }); }, 5);
  c.each(function (tx, ty) {      // 길이 열린다: 돌이 양옆으로
    c.spray(tx + px * 0.4, ty + py * 0.4, ROCK, 2, Math.atan2(py, px), 0.5, { spd: 40, up: 12, grav: 120, life: 0.4, size: 2 });
    c.spray(tx - px * 0.4, ty - py * 0.4, ROCK, 2, Math.atan2(-py, -px), 0.5, { spd: 40, up: 12, grav: 120, life: 0.4, size: 2 });
  }, 6);
  c.fx('shock', { x: s0[0], y: s0[1], r: grand ? 30 : 24, c: P.palm, c2: P.white, w: 3, dust: P.dust, dur: 0.42 });
  c.fx('crack', { x: x, y: y, r: grand ? 26 : 20, n: 6, c: P.blue, dur: 2.6 }); c.fx('stain', { x: x, y: y, r: grand ? 30 : 24, c: P.dirt, a: 0.2, dur: 2.6 });
  c.streak(grand ? 12 : 6, c.ang, P.palm, 0.4, 0.3);
  c.light(x, y, grand ? 44 : 36, P.blue, 0.75, 0.4).shake(grand ? 0.4 : 0.32).stop(grand ? 0.08 : 0.07).flash(P.palm, grand ? 0.09 : 0.08).wash(P.blue, 0.06, 0.7).boom('cle_pulse').sfx('quakeHit');
  if (!grand) return;
  c.fx('column', { x: e[0], y: e[1], w: 8, h: 110, c: P.palm, c2: P.white, a: 0.6, d: 0.28, dur: 0.4 });      // 손바닥이 하늘로 솟는다
  for (k = 0; k < 3; k++) c.fx('star', { x: x + (k - 1) * 1.6 * (c.dx || 0.6), y: y - 6 + (k % 2) * 0.5 + (k - 1) * 1.6 * c.dy, s: 4, c: P.white, d: 0.32 + k * 0.06, dur: 0.3 });
}
function skyFall(c) {
  var x = c.cx, y = c.cy, o = lineO(c);
  c.each(function (tx, ty, k) {
    c.fx('column', { x: tx, y: ty, w: 4, h: 96, c: P.palm, c2: P.white, a: 0.5, d: k * 0.03, dur: 0.32 });
    if (k % 2 === 0) c.fx('cle_print', { x: tx, y: ty, s: 2, o: o, c: P.pale, d: k * 0.03, dur: 1.5 });
    c.burst(tx, ty, [P.white, P.palm, P.heal], 3, { up: 26, grav: -14, spd: 8, life: 0.6 });
  }, 6);
  c.hits(function (hx, hy) { c.shape({ k: 'impact', x: hx, y: hy, dur: 0.24, c: P.white, r: 9 }); }, 5);
  c.fx('shock', { x: x, y: y, r: 44, c: P.palm, c2: P.white, w: 2, dur: 0.5 }); c.fx('shock', { x: x, y: y, r: 58, c: P.white, w: 1, thin: 1, dur: 0.6, d: 0.12 });
  c.fx('emit', { x: x, y: y, sp: 5, rate: 14, n: 1, dur: 1.2, cols: [P.white, P.palm, P.heal], o: { up: 24, grav: -12, spd: 5, life: 0.9 } });
  c.light(x, y, 44, P.palm, 0.8, 0.5).shake(0.3).stop(0.06).flash(P.white, 0.1).wash(P.pale, 0.1, 1.0).boom('cle_pulse').sfx('holy');
}
X.reg('u_palm', { cast: function (c) { palmUp(c, false); }, beat: function (c) { palmHit(c, false); } });
X.reg('ux_palm', { cast: function (c) { palmUp(c, true); }, beat: function (c, i) { if (i === 0) palmHit(c, true); else skyFall(c); } });
})();





















var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx; if (!X) return;
var P = X.PAL.mon = { lamp: '#ffe0a0', glow: '#fff0a0', pale: '#fff8d8', white: '#ffffff', amber: '#f09a4a', ember: '#ffb24a', deep: '#b8651e', frame: '#5a3a1a', dusk: '#3a2410', rose: '#ffc9a8', night: '#1a1430', mint: '#c8f5b0', ash: '#2a1c10' };
var LAMP = [P.lamp, P.glow, P.white], WARM = [P.amber, P.lamp, P.pale], HOLY = [P.white, P.pale, P.lamp], MEND = [P.mint, P.pale, P.lamp];
function holy(m, b) { var o = { t: 'dmg', m: m, type: 'holy' }; if (b) o.b = b; return o; }


X.def('cmd_mon', { desc: '호령. 모든 아군의 행동 소모 −12%, 방어 +8% (20초).' });

X.def('mon_smite', { beats: [0.15], desc: '빛의 창을 내리꽂는다. 신성 240% (잔상, 짙은 그늘에게 1.5배). 그 빛이 4칸 안 가장 다친 아군에게 작은 보호막(마공의 90%)이 된다.' });
X.def('mon_ward', { beats: [0.15], desc: '아군 하나에게 등불을 보낸다. 보호막(마공의 220%, 15초)을 씌우고 상태 이상을 푼다.' });
X.def('mon_haste', { beats: [0.1], desc: '아군 하나에게 빛의 날개를 단다. 행동 소모 −35% (20초), 게이지 +30.' });

X.def('mon_sanct', {
  eff: [{ t: 'buff', s: 'shd', m: 1.2, dur: 15 }, { t: 'buff', s: 'def', p: 20, dur: 20 }, { t: 'heal', m: 0.25 }],
  zone: { dur: 8, every: 2.5, k: 'gold', to: 'ally', eff: [{ t: 'heal', m: 0.03 }] },
  desc: '둘레 2칸에 8초 동안 성역을 연다. 아군에게 보호막(마공의 120%, 15초)과 방어 +20% (20초), 조금 회복. 성역 안의 아군은 2.5초마다 조금씩 더 회복한다 (세 번).' });

X.def('xmon_smite', { beats: [0.2, 0.6],
  eff: [holy(1.25), holy(1.85, 1), { t: 'ward', r: 4, m: 1.3, b: 1 }],
  desc: '빛의 창을 꽂고(신성 125%) 그 빛을 터뜨린다(185%). 잔상, 짙은 그늘에게 1.5배. 4칸 안 가장 다친 아군에게 보호막(마공의 130%).' });

X.def('xmon_halo', { beats: [0.35, 0.7],
  eff: [{ t: 'buff', s: 'shd', m: 1.6, dur: 15, b: 1 }, { t: 'cleanse' }, { t: 'heal', m: 0.8 }],
  desc: '빛의 고리가 둘레 2칸에 내려앉는다. 아군의 상태 이상을 풀고 회복시킨 뒤, 곧이어 보호막(마공의 160%, 15초).' });

X.def('xmon_sun', { fall: { delay: 0.8 },
  eff: [holy(1.55), { t: 'ward', r: 4, m: 1.5 }],
  zone: { dur: 3, every: 1, k: 'gold', eff: [holy(0.35)] },
  desc: '겨눈 2칸 반경에 0.8초 뒤 해가 내려앉는다. 신성 155%, 가장 다친 아군에게 보호막(마공의 150%). 해는 3초 머물며 그 위의 적에게 1초마다 35%. 잔상, 짙은 그늘에게 1.5배. 내려앉기 전에 비켜설 수 있다.' });

X.def('u_lampdance', { beats: [0.25, 0.6, 1.0],
  eff: [holy(0.75), { t: 'status', s: 'burn', dur: 8, p: 2 }, holy(0.8, 1), holy(1.0, 2), { t: 'ward', r: 4, m: 1.5, b: 2 }],
  desc: '등잔불을 들고 세 걸음 춤춘다. 직선 4칸에 신성 75%, 80%, 100%와 화상 (잔상, 짙은 그늘에게 1.5배). 춤이 끝나면 가장 다친 아군에게 보호막(마공의 150%).' });
X.def('ux_lampdance', { beats: [0.25, 0.55, 0.9, 1.35],
  eff: [holy(0.7), { t: 'status', s: 'burn', dur: 10, p: 3 }, holy(0.7, 1), holy(0.8, 2), holy(1.1, 3), { t: 'ward', r: 4, m: 2.2, b: 3 }],
  desc: '성화를 들고 네 걸음 춤춘다. 직선 6칸에 신성 70%, 70%, 80%, 110%와 화상 (잔상, 짙은 그늘에게 1.5배). 춤이 끝나면 가장 다친 아군에게 큰 보호막(마공의 220%).' });

X.def('u_lantern', { beats: [0.5], desc: '등잔불을 모든 아군에게 나눈다. 행동 소모 −35% (18초), 보호막(마공의 90%, 15초).' });
X.def('ux_lantern', { beats: [0.5, 1.1],
  eff: [{ t: 'buff', s: 'quick', p: 45, dur: 20 }, { t: 'buff', s: 'shd', m: 1.4, dur: 16, b: 1 }],
  desc: '천 개의 등불을 띄운다. 모든 아군의 행동 소모 −45% (20초), 곧이어 보호막(마공의 140%, 16초).' });

X.def('u_sunrise', { beats: [0.55], desc: '어둠을 걷고 해가 뜬다. 둘레 2칸 적에게 신성 190% (잔상, 짙은 그늘에게 1.5배). 둘레 2칸 아군의 상태 이상을 풀고 보호막(마공의 80%, 12초).' });
X.def('ux_sunrise', { beats: [0.5, 1.05],
  eff: [holy(0.9), holy(1.75, 1), { t: 'cleanse', to: 'ally', r: 3, b: 1 }, { t: 'buff', s: 'shd', m: 1.2, dur: 14, to: 'ally', r: 3, b: 1 }],
  desc: '먼동이 트고(둘레 2칸 적에게 신성 90%) 해가 솟는다(175%). 잔상, 짙은 그늘에게 1.5배. 둘레 3칸 아군의 상태 이상을 풀고 보호막(마공의 120%, 14초).' });


X.sound('mon_lance', function (tone, noise) { tone(1568, 740, 0.12, 'triangle', 0.07); tone(392, 196, 0.14, 'sine', 0.09, 0.02); noise(0.08, 0.1, 1700, 1.2); }, 1.5);      // 빛의 창: 맑게 떨어지는 한 음과 짧은 바람
X.sound('mon_bell', function (tone) { tone(880, 878, 0.32, 'sine', 0.06); tone(1320, 1316, 0.22, 'sine', 0.025); tone(440, 440, 0.26, 'sine', 0.03); }, 1.3);      // 등불의 작은 종
X.sound('mon_swift', function (tone, noise) { tone(660, 990, 0.07, 'triangle', 0.05); tone(880, 1320, 0.07, 'triangle', 0.05, 0.06); tone(1175, 1760, 0.09, 'triangle', 0.04, 0.12); noise(0.2, 0.05, 1400, 0.6); }, 4.3);      // 신속: 빠르게 오르는 세 음
X.sound('mon_judge', function (tone, noise) { [523, 784, 1047].forEach(function (f, i) { tone(f, f, 0.3, 'triangle', 0.05, i * 0.015); }); tone(140, 60, 0.25, 'sine', 0.15); noise(0.18, 0.12, 900, 0.7, 0, 'lowpass'); }, 1.17);      // 심판: 밝은 화음과 낮은 울림
X.sound('mon_dawn', function (tone) { tone(196, 392, 0.45, 'sine', 0.07); tone(294, 588, 0.45, 'sine', 0.045, 0.05); tone(392, 784, 0.4, 'triangle', 0.02, 0.1); }, 1.4);      // 해가 뜬다: 천천히 오르는 화음


function pxl() { return DS.VX && DS.VX.pxLine; }

function zcut(V, p) { if (p.zid && !p.cut && !(V.skZone && V.skZone[p.zid])) { p.cut = 1; p.dur = Math.min(p.dur, p.t + 0.3); } }
function disc(g, cx, cy, rx, ry, clip) { ry = Math.max(1, Math.round(ry)); cx = Math.round(cx); cy = Math.round(cy); for (var y = -ry; y <= ry; y++) { if (clip != null && cy + y >= clip) break; var w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y * y) / (ry * ry + 0.5)))); if (w > 0) g.fillRect(cx - w, cy + y, w * 2, 1); } }

X.kind('mon_lamp', { L: 1, draw: function (g, p, f, time, V, cx, cy) {
  zcut(V, p);
  var s = p.s || 1, a = X.env(f, p.in == null ? 0.12 : p.in, p.out == null ? 0.3 : p.out), x = cx, y = cy, fl = Math.sin(time * 16 + p.sd) > 0 ? 1 : 0;
  if (p.x1 != null) { x = cx + (p.x1 - p.x) * 16 * f; y = cy + (p.y1 - p.y) * 16 * f - (p.h || 0) * 4 * f * (1 - f); a = Math.min(1, f * 8); }
  y -= (p.hgt || 0) + (p.up || 0) * f; x += Math.sin(time * 4 + p.sd) * (p.sway || 0);
  x = Math.round(x); y = Math.round(y); g.globalAlpha = a;
  if (p.bare) {      // 불씨: 호박빛 방울에 흰 심
    g.fillStyle = P.dusk; g.globalAlpha = a * 0.5; g.fillRect(x - 2, y - 1, 5, 4); g.fillRect(x - 1, y - 3, 3, 2);
    g.globalAlpha = a; g.fillStyle = P.amber; g.fillRect(x - 1, y, 3, 2); g.fillRect(x, y - 2 - fl, 1, 2 + fl); g.fillStyle = P.glow; g.fillRect(x, y - 1, 1, 2); g.fillStyle = P.white; g.fillRect(x, y, 1, 1);
    return;
  }
  var w = 5 * s, x0 = x - Math.floor(w / 2);
  g.fillStyle = P.frame; g.fillRect(x0 + 2 * s, y - 5 * s, s, 2 * s); g.fillRect(x0, y - 3 * s, w, s); g.fillRect(x0, y + 2 * s, w, s); g.fillRect(x0 + s, y + 3 * s, 3 * s, s);      // 고리 · 지붕 · 받침
  g.fillStyle = P.deep; g.fillRect(x0, y - 2 * s, w, 4 * s);      // 기둥
  g.fillStyle = p.c || P.lamp; g.fillRect(x0 + s, y - 2 * s, 3 * s, 4 * s);      // 유리 안의 빛
  g.fillStyle = P.white; g.fillRect(x0 + 2 * s, y - s - fl, s, 2 * s + fl);      // 심지 (깜빡인다)
} });

X.kind('mon_ray', { L: 1, draw: function (g, p, f, time, V, cx, cy) {
  var L = pxl(); if (!L) return;
  var q = Math.min(1, f / (p.in || 0.25)), hd = p.hold == null ? 0.6 : p.hold, a = f < hd ? 1 : (1 - f) / (1 - hd), x0 = cx + (p.sx || 0), y0 = cy - (p.h || 60), x1 = x0 + (cx - x0) * q, y1 = y0 + (cy - 1 - y0) * q, w = p.w || 2;
  g.globalAlpha = a * 0.45; g.fillStyle = P.deep; L(g, x0 - 1, y0, x1 - 1, y1, w + 2);      // 밝은 땅에서도 읽히게 짙은 테
  g.globalAlpha = a; g.fillStyle = p.c || P.glow; L(g, x0, y0, x1, y1, w);
  g.fillStyle = P.white; L(g, x0 + (w > 2 ? 1 : 0), y0, x1 + (w > 2 ? 1 : 0), y1, 1);
  if (q >= 1) { x1 = Math.round(x1); y1 = Math.round(y1); g.fillStyle = p.c || P.glow; g.fillRect(x1 - 3, y1, 7 + (w > 2 ? 1 : 0), 1); g.fillRect(x1, y1 - 2, w, 5); g.fillStyle = P.white; g.fillRect(x1 - 1, y1 - 1, 3, 3); }      // 창끝
} });

X.kind('mon_halo', { L: 1, draw: function (g, p, f, time, V, cx, cy) {
  var r = p.r || 5, hg = p.h0 != null ? p.h0 + (p.h1 - p.h0) * X.ease(Math.min(1, f / (p.fall || 0.8))) : (p.hgt || 0), y = cy + 5 - hg, a = X.env(f, 0.1, 0.3), n = Math.max(16, Math.round(r * (r >= 12 ? 2.6 : 3.6))), w = r >= 12 ? 2 : 1, j, k, sq = r >= 12 ? 0.45 : 0.4;
  for (j = 0; j < n; j++) {
    k = j / n * 6.2832 + time * (p.spin || 0.7);
    g.globalAlpha = a * (r >= 12 ? 0.45 : 0.8); g.fillStyle = r >= 12 ? P.dusk : P.deep; g.fillRect(Math.round(cx + Math.cos(k) * r - w / 2), Math.round(y + 1 + Math.sin(k) * r * sq - w / 2), w, w);
    g.globalAlpha = a * (Math.sin(k) < 0 ? 0.6 : 1); g.fillStyle = p.c || (r >= 12 ? P.lamp : P.glow); g.fillRect(Math.round(cx + Math.cos(k) * r - w / 2), Math.round(y + Math.sin(k) * r * sq - w / 2), w, w);
  }
  g.globalAlpha = a; g.fillStyle = p.c2 || P.white;
  for (j = 0; j < (r >= 12 ? 4 : 2); j++) { k = time * 2.4 + j * 6.2832 / (r >= 12 ? 4 : 2); g.fillRect(Math.round(cx + Math.cos(k) * r) - (w > 1 ? 1 : 0), Math.round(y + Math.sin(k) * r * sq) - (w > 1 ? 1 : 0), w + (w > 1 ? 1 : 0), w + (w > 1 ? 1 : 0)); }
} });

X.kind('mon_sun', { L: 1, draw: function (g, p, f, time, V, cx, cy) {
  zcut(V, p);
  var L = pxl(), r = p.r || 8, hg = p.h0 != null ? p.h0 + (p.h1 - p.h0) * X.ease(Math.min(1, f / (p.fall || 1))) : (p.hgt || 0), sq = p.flat ? 0.5 : 1, y = cy + (p.flat ? 5 : p.half ? 6 : 0) - hg, a = X.env(f, p.in == null ? 0.1 : p.in, p.out == null ? 0.25 : p.out) * (p.a || 1), clip = p.half ? cy + 7 : null, n = p.rays || 8, j, k, r0, r1, ry = p.ray || 6;
  if (L) for (j = 0; j < n; j++) {
    k = j / n * 6.2832 + time * (p.spin == null ? 0.5 : p.spin); if (p.half && Math.sin(k) > 0.05) continue;
    r0 = r + 2; r1 = r + 2 + (j % 2 ? ry * 0.55 : ry) * (0.85 + 0.15 * Math.sin(time * 6 + j));
    g.globalAlpha = a * (p.flat ? 0.75 : 0.9); g.fillStyle = j % 2 ? P.lamp : P.amber;
    L(g, cx + Math.cos(k) * r0, y + Math.sin(k) * r0 * sq, cx + Math.cos(k) * r1, y + Math.sin(k) * r1 * sq, p.rw || 1);
  }
  g.globalAlpha = a; g.fillStyle = P.amber; disc(g, cx, y, r, r * sq, clip);
  g.fillStyle = P.lamp; disc(g, cx, y, r - 1, (r - 1) * sq, clip);
  if (r > 4) { g.fillStyle = P.pale; disc(g, cx - 1, y - (p.flat ? 0 : 1), r - 3, (r - 3) * sq, clip); }
} });

X.kind('mon_wing', { L: 1, draw: function (g, p, f, time, V, cx, cy) {
  var L = pxl(); if (!L) return;
  var a = X.env(f, 0.1, 0.35), fl = Math.sin(f * 3.1416 * (p.flaps || 2) * 2), s = p.s || 1, sd, k, ang, len, x0, y0, x1, y1;
  for (sd = -1; sd <= 1; sd += 2) for (k = 0; k < 3; k++) {
    ang = -0.25 - k * 0.42 - fl * 0.22; len = (9 - k * 2) * s; x0 = cx + sd * 4; y0 = cy - 2 - (p.hgt || 0); x1 = x0 + sd * Math.cos(ang) * len; y1 = y0 + Math.sin(ang) * len;
    g.globalAlpha = a * 0.45; g.fillStyle = P.deep; L(g, x0, y0 + 1, x1, y1 + 1, 1);
    g.globalAlpha = a; g.fillStyle = k ? (p.c || P.glow) : P.white; L(g, x0, y0, x1, y1, 1);
    g.fillStyle = P.white; g.fillRect(Math.round(x1), Math.round(y1), 1, 1);
  }
} });

X.kind('mon_cross', { L: 1, draw: function (g, p, f, time, V, cx, cy) {
  var Ln = Math.round((p.len || 14) * (0.4 + 0.6 * Math.min(1, f * 6))), w = Math.max(1, Math.round((p.w || 3) * (1 - f * 0.8))), a = f < 0.4 ? 1 : (1 - f) / 0.6, x = Math.round(cx), y = Math.round(cy - (p.hgt || 4)), h2 = w >> 1;
  g.globalAlpha = a * 0.4; g.fillStyle = P.deep; g.fillRect(x - h2 - 1, y - Math.round(Ln * 1.4) - 1, w + 2, Math.round(Ln * 2.2) + 2); g.fillRect(x - Ln - 1, y - h2 - 1, Ln * 2 + 2, w + 2);
  g.globalAlpha = a; g.fillStyle = p.c || P.glow; g.fillRect(x - h2, y - Math.round(Ln * 1.4), w, Math.round(Ln * 2.2)); g.fillRect(x - Ln, y - h2, Ln * 2, w);
  g.fillStyle = P.white; g.fillRect(x, y - Ln, 1, Math.round(Ln * 1.7)); g.fillRect(x - Ln + 2, y, Ln * 2 - 4, 1); g.fillRect(x - 2, y - 2, 5, 5);
} });


function hand(c) { return [c.ux + (c.u.face < 0 ? -0.3 : 0.3), c.uy - 0.5]; }

function warded(c, dur) {
  var V = c.V, id, w, b, best = null, lo = 9, me = c.u.side, rt; dur = dur || 12;
  for (id in V.vu) {
    w = V.vu[id]; if (!w.u || w.u.dead || w.dying >= 0 || w.u.side !== me || !w.u.buffs) continue;
    b = w.u.buffs.shd; if (!b || b.t < dur - 0.3 || b.t > dur + 0.001 || !V.onScreen(w.x, w.y)) continue;
    rt = w.u.hp / (w.u.mhp || 1); if (rt < lo) { lo = rt; best = w; }
  }
  return best;
}

function wardTo(c, fx, fy, big) {
  var w = warded(c, 12), x, y; if (!w) return;
  x = w.x; y = w.y;
  c.fx('orb', { x: fx, y: fy - 0.3, x1: x, y1: y - 0.4, h: 6, head: 'star', s: 2, c: P.glow, c2: P.amber, dur: 0.2, tr: 3 });
  c.at(0.2, function () { c.fx('mon_lamp', { x: x, y: y, hgt: 15, bare: !big, up: 3, dur: 0.8 }); c.fx('dome', { x: x, y: y, r: big ? 10 : 8, c: P.lamp, dur: 0.7 }); c.burst(x, y - 0.3, LAMP, big ? 5 : 3, { up: 20, grav: -14, spd: 5, life: 0.5 }); });
}
function rose(c, t) { c.fx('sigil', { x: c.cx, y: c.cy, r: 31, c: P.lamp, c2: P.white, sides: 8, skip: 3, dur: t + 0.25, spin: 0.25 }); }      // 성역의 땅무늬: 여덟 갈래 빛
function motes(c, x, y, cols, n) { c.burst(x, y - 0.2, cols, n, { up: 22, grav: -16, spd: 5, life: 0.6 }); }


X.reg('cmd_mon', { cast: function (c) {
  var n = 0;
  c.castPose(P.lamp).pose('rise', 0.4, 2).sfx('mon_bell');
  c.fx('mon_lamp', { x: c.ux, y: c.uy, hgt: 18, sway: 1.5, dur: 0.7 }); c.ring(c.ux, c.uy, 13, P.lamp, { dur: 0.4 });
  c.each(function (x, y, i) { if (n >= 6 || Math.abs(x - c.ux) + Math.abs(y - c.uy) < 0.5) return; n++; c.fx('mon_lamp', { x: x, y: y, hgt: 14, bare: 1, up: 4, d: 0.06 + n * 0.03, dur: 0.6 }); c.burst(x, y - 0.4, LAMP, 2, { up: 22, grav: -16, spd: 5, life: 0.5 }); }, 9);
} });

X.reg('mon_smite', {
  cast: function (c) { var h = hand(c); c.castPose(P.lamp).pose('rise', 0.3, 1.5); c.fx('mon_lamp', { x: h[0], y: h[1], hgt: 5, sway: 2, dur: 0.4 }); },
  beat: function (c) {
    var x = c.cx, y = c.cy;
    c.fx('mon_ray', { x: x, y: y, h: 64, sx: c.u.face < 0 ? 18 : -18, w: 2, dur: 0.26 });
    c.shape({ k: 'impact', x: x, y: y, dur: 0.2, c: P.white, r: 7 }).ring(x, y, 9, P.lamp, { dur: 0.28 });
    c.burst(x, y, HOLY, 7, { spd: 32, up: 10, life: 0.25 }).light(x, y, 16, P.glow, 0.4, 0.25).boom('mon_lance');
    wardTo(c, x, y, false);
  } });

X.reg('mon_ward', {
  cast: function (c) { var h = hand(c); c.castPose(P.lamp); c.fx('mon_lamp', { x: h[0], y: h[1] - 0.2, x1: c.cx, y1: c.cy - 1.38, h: 5, dur: 0.15 }); },
  beat: function (c) {
    var x = c.cx, y = c.cy;
    c.fx('mon_lamp', { x: x, y: y, hgt: 22, sway: 1, in: 0.01, dur: 1.0 }); c.fx('dome', { x: x, y: y, r: 10, c: P.lamp, c2: P.white, dur: 0.9 });
    c.ring(x, y, 11, P.white, { inv: true, dur: 0.3 }).ring(x, y, 10, P.lamp, { rise: true, dur: 0.5, d: 0.1 });
    c.burst(x, y, LAMP, 8, { up: 24, grav: -18, spd: 7, life: 0.6 }).light(x, y, 16, P.glow, 0.4, 0.5).boom('ward');
  } });

X.reg('mon_haste', {
  cast: function (c) { var h = hand(c); c.castPose(P.glow); c.fx('orb', { x: h[0], y: h[1], x1: c.cx, y1: c.cy - 0.3, h: 3, head: 'star', s: 3, c: P.glow, c2: P.amber, dur: 0.1, tr: 3 }); },
  beat: function (c) {
    var x = c.cx, y = c.cy;
    c.fx('mon_wing', { x: x, y: y, flaps: 2, dur: 0.75 });
    c.fx('arc', { x: x, y: y + 0.2, r: 9, a0: 0, sw: 6.6, c: P.glow, w: 1, dur: 0.3 }); c.fx('arc', { x: x, y: y + 0.2, r: 12, a0: 3.14, sw: 6.6, c: P.lamp, w: 1, dur: 0.34, d: 0.14 });
    c.ring(x, y, 10, P.glow, { rise: true, dur: 0.4 }).ring(x, y, 10, P.white, { rise: true, dur: 0.4, d: 0.16 });
    c.spray(x, y + 0.3, LAMP, 12, -1.5708, 0.3, { spd: 58, grav: -10, life: 0.35, spread: 10 });
    c.light(x, y, 18, P.glow, 0.45, 0.4).boom('mon_swift');
  } });

X.reg('mon_sanct', {
  cast: function (c) {
    var x = c.ux, y = c.uy;
    c.pose('sink', 0.5, 3).castPose(P.lamp).sfx('mon_bell');
    c.ring(x, y, 30, P.lamp, { w: 2, dur: 0.4 });
    c.at(0.15, function () {
      c.fx('dome', { x: x, y: y, r: 33, c: P.lamp, c2: P.white, dur: 1.0 }); c.fx('shock', { x: x, y: y, r: 34, c: P.lamp, c2: P.white, w: 1, thin: 1, dur: 0.5 });
      c.who(true, function (ax, ay) { c.ring(ax, ay, 9, P.mint, { rise: true, dur: 0.5 }); motes(c, ax, ay, MEND, 3); }, 6);
      c.light(x, y, 22, P.glow, 0.45, 0.8).boom('ward');
    });
  },
  zone: function (c, e) { rose(c, c.S.zone.first || c.S.zone.every); c.fx('mon_lamp', { x: c.cx, y: c.cy, hgt: 25, sway: 1, out: 0.06, zid: e.zid, dur: e.dur }); },      // 성역이 서 있는 동안: 땅의 빛무늬(유닛 밑)와 가운데 위의 등불
  zoneTick: function (c) {
    var Z = c.S.zone, left = Z.dur - c.i * Z.every;
    if (left > 0.3) rose(c, Math.min(Z.every, left));      // 빛무늬는 맥박마다 다시 그린다 (자리가 걷히면 다음 맥박에 이어지지 않는다)
    c.fx('shock', { x: c.cx, y: c.cy, r: 32, c: P.lamp, w: 1, thin: 1, dur: 0.6 });
    c.hits(function (x, y) { c.ring(x, y, 8, P.mint, { rise: true, dur: 0.45 }); motes(c, x, y, MEND, 2); }, 6);
    c.sfx('mon_bell');
  },
  zoneEnd: function (c) { c.burst(c.cx, c.cy - 1.5, LAMP, 5, { spd: 14, grav: 20, life: 0.4 }); } });

X.reg('xmon_smite', {
  cast: function (c) { c.castPose(P.lamp).pose('rise', 0.5, 2.5).ghost(0, 0, P.lamp, 0.4, 0.35); c.fx('mon_lamp', { x: c.ux, y: c.uy, hgt: 20, s: 2, sway: 1, dur: 0.75 }); },
  beat: function (c, i) {
    var x = c.cx, y = c.cy;
    if (i === 0) {
      c.fx('mon_ray', { x: x, y: y, h: 76, sx: c.u.face < 0 ? 22 : -22, w: 3, in: 0.14, hold: 0.8, dur: 0.5 });
      c.shape({ k: 'impact', x: x, y: y, dur: 0.2, c: P.white, r: 8 }).ring(x, y, 10, P.lamp, { dur: 0.3 });
      c.burst(x, y, HOLY, 7, { spd: 34, up: 10, life: 0.25 }).light(x, y, 20, P.glow, 0.5, 0.4).shake(0.08).sfx('mon_lance');
      return;
    }
    c.fx('mon_cross', { x: x, y: y, len: 17, w: 5, hgt: 4, dur: 0.45 }); c.fx('column', { x: x, y: y, w: 4, h: 60, c: P.lamp, c2: P.white, a: 0.55, dur: 0.3 });
    c.fx('shock', { x: x, y: y, r: 24, c: P.lamp, c2: P.white, w: 2, dur: 0.4 }); c.fx('crack', { x: x, y: y, r: 12, n: 6, c: P.glow, dur: 2.2 });
    c.burst(x, y, HOLY, 16, { spd: 56, life: 0.3 }).spray(x, y, WARM, 8, -1.5708, 1.0, { spd: 40, grav: 60, life: 0.45 });
    c.light(x, y, 28, P.glow, 0.6, 0.35).flash(P.glow, 0.06).wash(P.lamp, 0.04, 0.5).shake(0.2).stop(0.05).boom('mon_judge');
    wardTo(c, x, y, true);
  } });

X.reg('xmon_halo', {
  cast: function (c) {
    c.castPose(P.lamp).pose('rise', 0.8, 2.5).ghost(0, 0, P.lamp, 0.4, 0.35).sfx('mon_bell');
    c.fx('mon_halo', { x: c.ux, y: c.uy, r: 34, h0: 78, h1: 0, fall: 0.44, spin: 1.2, dur: 0.8 });
  },
  beat: function (c, i) {
    var x = c.ux, y = c.uy;
    if (i === 0) {
      c.fx('shock', { x: x, y: y, r: 36, c: P.lamp, c2: P.white, w: 1, thin: 1, dur: 0.5 });
      c.hits(function (ax, ay) { c.ring(ax, ay, 10, P.white, { inv: true, dur: 0.3 }); motes(c, ax, ay, MEND, 3); }, 6);
      c.light(x, y, 26, P.glow, 0.5, 0.5).wash(P.lamp, 0.04, 0.6).sfx('heal');
      return;
    }
    c.hits(function (ax, ay, k) { c.fx('mon_halo', { x: ax, y: ay, r: 5, hgt: 21, d: k * 0.03, dur: 1.1 }); motes(c, ax, ay, LAMP, 2); }, 6);
    c.ring(x, y, 36, P.lamp, { rise: true, w: 2, dur: 0.6 }).light(x, y, 28, P.glow, 0.5, 0.5).flash(P.glow, 0.04).boom('ward');
  } });

X.reg('xmon_sun', {
  cast: function (c) { c.castPose(P.amber).pose('rise', 0.6, 2.5).ghost(0, 0, P.lamp, 0.4, 0.35).sfx('mon_dawn'); c.fx('mon_lamp', { x: c.ux, y: c.uy, hgt: 20, s: 2, dur: 0.7 }); },
  mark: function (c, e) {
    var x = c.cx, y = c.cy, T = e.dur;
    c.fx('sigil', { x: x, y: y, r: 34, c: P.lamp, c2: P.white, sides: 8, skip: 3, dur: T + 0.15, spin: 1.2 });
    c.fx('mon_sun', { x: x, y: y, r: 8, h0: 118, h1: 4, fall: 1, rays: 8, ray: 6, in: 0.2, out: 0.02, dur: T });
  },
  beat: function (c) {
    var x = c.cx, y = c.cy;
    c.fx('shock', { x: x, y: y, r: 38, c: P.lamp, c2: P.white, w: 3, dur: 0.45 }); c.fx('shock', { x: x, y: y, r: 47, c: P.white, w: 1, thin: 1, dur: 0.55, d: 0.1 });
    c.fx('column', { x: x, y: y, w: 8, h: 84, c: P.lamp, c2: P.white, a: 0.55, dur: 0.35 });
    c.hits(function (hx, hy) { c.shape({ k: 'impact', x: hx, y: hy, dur: 0.24, c: P.white, r: 8 }); c.burst(hx, hy, HOLY, 3, { spd: 36, life: 0.3 }); }, 6);
    c.burst(x, y, WARM, 14, { spd: 60, up: 10, life: 0.4, spread: 20 });
    c.light(x, y, 28, P.glow, 0.6, 0.6).flash(P.glow, 0.06).wash(P.lamp, 0.05, 0.7).shake(0.2).stop(0.05).boom('mon_judge');
    wardTo(c, x, y, true);
  },
  zone: function (c, e) { c.fx('mon_sun', { x: c.cx, y: c.cy, L: 0, flat: 1, r: 13, rays: 12, ray: 22, rw: 2, spin: 0.6, in: 0.02, out: 0.12, a: 0.9, zid: e.zid, dur: e.dur + 0.2 }); },      // 땅에 내려앉은 해 (유닛 밑) — 자리가 서 있는 동안
  zoneTick: function (c) {
    c.fx('shock', { x: c.cx, y: c.cy, r: 34, c: P.lamp, w: 1, thin: 1, dur: 0.5 });
    c.hits(function (x, y) { c.fx('column', { x: x, y: y, w: 2, h: 24, c: P.lamp, c2: P.white, a: 0.5, dur: 0.25 }); c.burst(x, y, WARM, 2, { up: 20, grav: -10, spd: 8, life: 0.35 }); }, 6);
    c.sfx('holy');
  },
  zoneEnd: function (c) { c.ring(c.cx, c.cy, 30, P.lamp, { inv: true, dur: 0.4 }); c.burst(c.cx, c.cy, WARM, 8, { up: 26, grav: -14, spd: 16, life: 0.5, spread: 20 }); } });


function danceUp(c, grand) {
  var T = c.S.beats[c.S.beats.length - 1];
  c.dim(grand ? 1.8 : 1.3).castPose(P.ember).sfx('mon_bell');
  c.fx('mon_lamp', { x: c.ux, y: c.uy, hgt: 20, s: 2, sway: 3, c: P.ember, dur: T + 0.3 });
  c.fx('sigil', { x: c.ux, y: c.uy, r: 12, c: P.ember, c2: P.pale, sides: 0, runes: 4, dur: T + 0.2, spin: 2.4 });
  if (grand) c.wash(P.amber, 0.05, T + 0.3);
}
function dance(c, i, last, grand) {
  var px = -c.dy, py = c.dx, sg = i % 2 ? -1 : 1, x = c.ux, y = c.uy, T = c.tiles, far = T.length ? T[T.length - 1] : [c.cx, c.cy], col = last ? P.white : i % 2 ? P.glow : P.ember;
  c.ghost(px * sg * 0.35, py * sg * 0.35, P.ember, 0.3, 0.4);      // 춤의 걸음: 옆으로 비낀 잔상
  c.pose(last ? 'spin' : 'hop', last ? 0.4 : 0.25, last ? 2 : 4);
  c.fx('arc', { x: x + c.dx * 0.5, y: y + c.dy * 0.5, r: 13 + i * 3, a0: c.ang - sg * (last ? 3.1 : 1.6), sw: sg * (last ? 6.6 : 3.2), c: col, c2: P.amber, w: last ? 3 : 2, dur: 0.28 });      // 등불이 그리는 호
  c.each(function (tx, ty, k) { c.shape({ k: 'flame', x: tx, y: ty, dur: last ? 0.6 : 0.4, d: k * 0.04 }); }, last ? 4 : 3);      // 불길이 줄을 따라 번진다
  c.hits(function (hx, hy) { c.burst(hx, hy, WARM, last ? 4 : 2, { up: 26, grav: -10, spd: 14, life: 0.4 }); }, 6);
  c.light(x + c.dx, y + c.dy, last ? 36 : 22, P.ember, last ? 0.7 : 0.45, 0.3);
  if (!last) { c.shake(0.1 + i * 0.04).sfx('fire'); return; }
  c.fx('beam', { x0: x, y0: y, x1: far[0], y1: far[1], w: grand ? 5 : 4, c: P.ember, c2: P.pale, dur: 0.38 });
  c.each(function (tx, ty, k) { c.fx('column', { x: tx, y: ty, w: 3, h: 28 + k * 5, c: P.ember, c2: P.pale, a: 0.6, d: k * 0.04, dur: 0.36 }); }, grand ? 5 : 3);
  c.fx('shock', { x: far[0], y: far[1], r: grand ? 30 : 24, c: P.ember, c2: P.pale, w: 3, dur: 0.45 });
  c.fx('stain', { x: (x + far[0]) / 2, y: (y + far[1]) / 2, r: 16, c: P.ash, a: 0.3, c2: P.ember, n: 8, dur: 3 });
  c.burst(far[0], far[1], WARM, 14, { spd: 60, up: 12, life: 0.45 });
  c.streak(grand ? 10 : 6, c.ang, P.ember, 0.5, 0.25);
  c.flash(P.glow, grand ? 0.1 : 0.08).wash(P.amber, grand ? 0.1 : 0.07, grand ? 1.0 : 0.7).shake(grand ? 0.42 : 0.28).stop(grand ? 0.08 : 0.06).boom('fireRoar');
  wardTo(c, far[0], far[1], true);
  if (grand) { c.fx('shock', { x: far[0], y: far[1], r: 46, c: P.white, w: 1, thin: 1, dur: 0.65, d: 0.12 }); c.fx('emit', { x: (x + far[0]) / 2, y: (y + far[1]) / 2, sp: 4, rate: 14, n: 1, dur: 1.2, cols: WARM, o: { up: 26, grav: -12, spd: 5, life: 0.9 } }); }
}
X.reg('u_lampdance', { cast: function (c) { danceUp(c, false); }, beat: function (c, i, last) { dance(c, i, last, false); } });
X.reg('ux_lampdance', { cast: function (c) { danceUp(c, true); }, beat: function (c, i, last) { dance(c, i, last, true); } });


function lanternUp(c, grand) {
  var T = c.S.beats[0], n = 0;
  c.dim(grand ? 1.6 : 1.1).castPose(P.lamp).pose('rise', grand ? 1.2 : 0.7, 3).ghost(0, 0, P.lamp, 0.5, 0.4).sfx('mon_bell');
  c.fx('mon_lamp', { x: c.ux, y: c.uy, hgt: 22, s: 2, sway: 1, dur: grand ? 1.6 : 1.0 }); c.fx('sigil', { x: c.ux, y: c.uy, r: 13, c: P.lamp, c2: P.white, sides: 0, runes: 6, dur: grand ? 1.5 : 0.9 });
  c.each(function (x, y) { if (n >= 6 || Math.abs(x - c.ux) + Math.abs(y - c.uy) < 0.5) return; var d = 0.1 + n * 0.04; n++; c.fx('mon_lamp', { x: c.ux, y: c.uy - 1.4, x1: x, y1: y - 1.38, h: 7, d: d, dur: Math.max(0.1, T - d) }); }, 12);
}
function lanterns(c, i, last, grand) {
  var x = c.ux, y = c.uy, k, n = 0;
  if (i === 0) {
    c.hits(function (ax, ay) { c.fx('mon_lamp', { x: ax, y: ay, hgt: 22, up: 9, sway: 1, in: 0.01, dur: grand ? 1.5 : 1.3 }); motes(c, ax, ay, LAMP, 3); n++; }, 6);
    c.fx('shock', { x: x, y: y, r: 30, c: P.lamp, c2: P.white, w: 1, thin: 1, dur: 0.5 }); c.light(x, y, 30, P.glow, 0.6, 0.6);
    if (grand) { c.wash(P.lamp, 0.06, 0.8).sfx('ward'); return; }
  }
  c.hits(function (ax, ay) { c.fx('dome', { x: ax, y: ay, r: 9, c: P.lamp, c2: P.white, dur: 0.9 }); if (grand) motes(c, ax, ay, LAMP, 2); }, 6);
  c.flash(P.glow, grand ? 0.08 : 0.06).wash(P.lamp, grand ? 0.1 : 0.07, grand ? 1.6 : 1.0).boom('ward');
  if (!grand) return;
  for (k = 0; k < 12; k++) c.fx('mon_lamp', { x: x + (X.hs(k, 3) - 0.5) * 10, y: y + (X.hs(k, 7) - 0.5) * 6 + 1, hgt: 2, up: 44 + X.hs(k, 5) * 16, sway: 2, s: k % 5 === 0 ? 2 : 1, c: k % 3 ? P.lamp : P.ember, d: k * 0.05, in: 0.08, out: 0.35, dur: 2.2 });      // 하늘로 떠오르는 등불들
  c.fx('shock', { x: x, y: y, r: 44, c: P.lamp, c2: P.white, w: 2, thin: 1, dur: 0.7 }); c.fx('shock', { x: x, y: y, r: 60, c: P.white, w: 1, thin: 1, dur: 0.9, d: 0.15 });
  c.fx('emit', { x: x, y: y - 0.5, sp: 5, rate: 12, n: 1, dur: 1.4, cols: LAMP, o: { up: 24, grav: -12, spd: 4, life: 1.0 } });
  c.light(x, y, 44, P.glow, 0.7, 1.0).sfx('mon_dawn');
}
X.reg('u_lantern', { cast: function (c) { lanternUp(c, false); }, beat: function (c, i, last) { lanterns(c, i, last, false); } });
X.reg('ux_lantern', { cast: function (c) { lanternUp(c, true); }, beat: function (c, i, last) { lanterns(c, i, last, true); } });


function dawnUp(c, grand) {
  var T = c.S.beats[c.S.beats.length - 1], r = grand ? 15 : 13;
  c.dim(grand ? 1.6 : 1.1).wash(P.night, grand ? 0.1 : 0.08, T + 0.1).castPose(P.amber).pose('rise', T + 0.2, 3).ghost(0, 0, P.amber, 0.5, 0.4).sfx('mon_dawn');
  c.fx('mon_sun', { x: c.ux, y: c.uy, L: 0, half: 1, r: r, h0: -r, h1: 4, fall: 0.85, rays: 10, ray: 8, spin: 0.3, in: 0.05, out: 0.2, dur: T + 0.35 });      // 땅금 위로 떠오르는 해 (쓰는 이 뒤 · 유닛 밑)
  c.fx('beam', { x0: c.ux - 2.3, y0: c.uy + 0.05, x1: c.ux + 2.3, y1: c.uy + 0.05, w: 2, c: P.amber, c2: P.pale, dur: T + 0.1 });      // 땅금
}
function dawn(c, i, last, grand) {
  var x = c.ux, y = c.uy, k, a, len = grand ? 3.1 : 2.3;
  if (!last) {      // 먼동
    c.fx('shock', { x: x, y: y, r: 36, c: P.rose, c2: P.pale, w: 2, dur: 0.45 });
    c.hits(function (hx, hy) { c.ring(hx, hy, 8, P.rose, { dur: 0.3 }); c.burst(hx, hy, [P.rose, P.pale], 2, { spd: 26, life: 0.3 }); }, 5);
    c.light(x, y, 30, P.rose, 0.5, 0.4).shake(0.12).sfx('holy');
    return;
  }
  for (k = 0; k < 8; k++) { a = k / 8 * 6.2832 + 0.39; c.fx('beam', { x0: x + Math.cos(a) * 0.5, y0: y + Math.sin(a) * 0.3, x1: x + Math.cos(a) * len, y1: y + Math.sin(a) * len * 0.62, w: 3, c: P.lamp, c2: P.white, d: k * 0.012, dur: 0.42 }); }      // 햇살
  c.fx('shock', { x: x, y: y, r: 40, c: P.lamp, c2: P.white, w: 3, dur: 0.5 }); c.fx('shock', { x: x, y: y, r: grand ? 58 : 50, c: P.white, w: 1, thin: 1, dur: 0.6, d: 0.1 });
  c.hits(function (hx, hy) { c.shape({ k: 'impact', x: hx, y: hy, dur: 0.26, c: P.white, r: 9 }); c.burst(hx, hy, HOLY, 4, { spd: 40, life: 0.3 }); }, 5);
  c.who(true, function (ax, ay) { if (Math.abs(ax - x) + Math.abs(ay - y) < 0.5) return; c.fx('dome', { x: ax, y: ay, r: 9, c: P.lamp, c2: P.white, dur: 0.9 }); motes(c, ax, ay, LAMP, 2); }, 4);
  c.fx('column', { x: x, y: y, w: grand ? 9 : 7, h: 92, c: P.lamp, c2: P.white, a: 0.5, dur: 0.4 });
  c.burst(x, y, WARM, grand ? 24 : 18, { up: 34, grav: -20, spd: 22, life: 0.7, spread: 30 });
  c.streak(grand ? 10 : 6, -1.5708, P.pale, 0.6, 0.25);
  c.light(x, y, 44, P.glow, 0.8, 0.7).flash(P.pale, grand ? 0.1 : 0.08).wash(P.lamp, grand ? 0.1 : 0.08, grand ? 1.4 : 1.0).shake(grand ? 0.4 : 0.28).stop(grand ? 0.08 : 0.07).boom('mon_judge');
  if (grand) {
    c.fx('mon_sun', { x: x, y: y, r: 11, h0: 12, h1: 50, fall: 1, rays: 12, ray: 9, in: 0.08, out: 0.4, a: 0.95, dur: 0.95 });      // 해가 하늘로 솟는다
    c.fx('stain', { x: x, y: y, r: 36, c: P.lamp, a: 0.16, c2: P.white, n: 12, dur: 3.2 });
    c.fx('emit', { x: x, y: y, sp: 4.5, rate: 12, n: 1, dur: 1.3, cols: LAMP, o: { up: 24, grav: -12, spd: 4, life: 0.9 } });
  }
}
X.reg('u_sunrise', { cast: function (c) { dawnUp(c, false); }, beat: function (c, i, last) { dawn(c, i, last, false); } });
X.reg('ux_sunrise', { cast: function (c) { dawnUp(c, true); }, beat: function (c, i, last) { dawn(c, i, last, true); } });
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx; if (!X) return;

var P = X.PAL.mag = { fire: '#ff9a3c', flame: '#ffd75e', coal: '#d9442b', ash: '#1b1016', ice: '#9fe8ec', frost: '#d6fbff', deepice: '#5fa8e6', bolt: '#fff0a0', volt: '#c9a8ff', arc: '#b89cff', deeparc: '#8d6be0', star: '#dff4ff', night: '#22306e', sky: '#8fb0ff', white: '#ffffff' };
var FIRE = [P.fire, P.flame, P.coal], ICE = [P.frost, P.ice, P.deepice], ICEC = [P.white, P.ice, P.deepice], BOLT = [P.bolt, P.white, P.volt], ARC = [P.arc, P.white, P.deeparc], STAR = [P.white, P.star, P.sky, P.flame];
var MAG = { type: 'magic' };



X.def('cmd_mag', { desc: '호령. 모든 아군의 공격 +15% (25초).' });

X.def('mag_ember', { beats: [0.2] });
X.def('mag_frost', { beats: [0.14] });
X.def('mag_bolt', { beats: [0.12] });

X.def('mag_meteor', { fall: { delay: 0.9 },
  eff: [{ t: 'dmg', m: 1.35, type: 'magic', vs: 'burn', vx: 1.3 }, { t: 'status', s: 'burn', dur: 6, p: 1.5 }],
  desc: '겨눈 십자 범위에 0.9초 뒤 운석이 떨어진다. 135%, 화상. 이미 화상을 입은 적에게 1.3배. 떨어지기 전에 비켜설 수 있다.' });

var VS = 'wet|slow';
X.def('xmag_bolt', { beats: [0.25, 0.55],
  eff: [{ t: 'dmg', m: 1.05, type: 'magic', stat: 'mix', vs: VS, vx: 1.5 }, { t: 'chain', n: 3, r: 2, m: 0.55, type: 'magic', stat: 'mix', vs: VS, vx: 1.5 },
    { t: 'dmg', m: 0.65, type: 'magic', stat: 'mix', vs: VS, vx: 1.5, b: 1 }, { t: 'chain', n: 3, r: 2, m: 0.35, type: 'magic', stat: 'mix', vs: VS, vx: 1.5, b: 1 }],
  desc: '먹구름에서 벼락이 두 번 떨어진다. 105%, 이어서 65%. 칠 때마다 2칸 안의 셋에게 옮겨 간다(55%, 35%). 얼거나 젖은 적에게 1.5배.' });

X.def('xmag_prism', { beats: [0.2, 0.5, 0.8],
  eff: [{ t: 'dmg', m: 0.55, type: 'magic' }, { t: 'status', s: 'burn', dur: 8, p: 2 },
    { t: 'dmg', m: 0.45, type: 'magic', vs: 'burn', vx: 1.3, b: 1 }, { t: 'status', s: 'slow', dur: 8, b: 1 },
    { t: 'dmg', m: 0.45, type: 'magic', vs: 'slow', vx: 1.3, b: 2 }],
  desc: '2칸 반경에 불, 얼음, 번개가 차례로 터진다. 불 55%와 화상, 얼음 45%와 둔화, 번개 45%. 얼음은 화상 입은 적에게, 번개는 둔화된 적에게 1.3배.' });

X.def('xmag_nova', { fall: { delay: 1.0 },
  eff: [{ t: 'dmg', m: 2.5, type: 'magic', vs: 'burn', vx: 1.3 }, { t: 'status', s: 'burn', dur: 8, p: 3 }, { t: 'gauge', v: -30 }],
  zone: { dur: 4, every: 1, k: 'fire', eff: [{ t: 'dmg', m: 0.12, type: 'magic' }] },
  desc: '겨눈 2칸 반경에 1초 뒤 큰 운석이 떨어진다. 250% (화상 입은 적에게 1.3배), 화상과 게이지 깎기. 구덩이가 4초 동안 불타 그 위의 적에게 1초마다 12%.' });

X.def('u_skyfire', { fall: { delay: 1.0 },
  eff: [{ t: 'dmg', m: 2.3, type: 'magic' }, { t: 'status', s: 'burn', dur: 10, p: 3 }],
  desc: '겨눈 2칸 반경에 1초 뒤 별 하나가 떨어진다. 230%, 긴 화상.' });
X.def('ux_skyfire', { fall: { delay: 0.9 }, beats: [0, 0.22, 0.44, 0.66, 1.0],
  eff: [{ t: 'dmg', m: 0.55, type: 'magic' }, { t: 'status', s: 'burn', dur: 12, p: 4 }, { t: 'dmg', m: 0.55, type: 'magic', b: 1 }, { t: 'dmg', m: 0.55, type: 'magic', b: 2 }, { t: 'dmg', m: 0.55, type: 'magic', b: 3 }, { t: 'dmg', m: 1.1, type: 'magic', b: 4 }],
  desc: '겨눈 2칸 반경에 0.9초 뒤 별이 다섯 번 쏟아진다. 55%씩 네 번, 마지막에 110%. 긴 화상.' });

X.def('u_spellbook', { beats: [0.4] });
var VX4 = { type: 'magic', stat: 'mix', vs: VS, vx: 1.4 };
function v4(o) { for (var k in VX4) o[k] = VX4[k]; return o; }
X.def('ux_spellbook', { beats: [0.35, 0.7, 1.15],
  eff: [v4({ t: 'dmg', m: 1.35 }), v4({ t: 'chain', n: 5, r: 2, m: 0.25 }), v4({ t: 'dmg', m: 1.35, b: 1 }), v4({ t: 'chain', n: 5, r: 2, m: 0.25, b: 1 }), v4({ t: 'dmg', m: 1.35, b: 2 }), v4({ t: 'chain', n: 5, r: 2, m: 0.3, b: 2 })],
  desc: '금단의 세 줄을 읽는다. 적 하나에 뇌격 135%씩 세 번, 칠 때마다 곁의 다섯에게 옮겨 간다(25%, 25%, 30%). 얼거나 젖은 적에게 1.4배.' });

X.def('u_icejail', { beats: [0.3],
  eff: [{ t: 'dmg', m: 1.3, type: 'magic', vs: 'burn', vx: 1.4 }, { t: 'status', s: 'slow', dur: 12 }],
  zone: { dur: 5, every: 1, k: 'frost', eff: [{ t: 'gauge', v: -10 }] },
  desc: '2칸 반경에 서리 감옥을 세운다. 130%(화상 입은 적에게 1.4배)와 긴 둔화. 감옥은 5초 남아, 갇힌 적의 게이지를 1초마다 깎는다.' });
X.def('ux_icejail', { beats: [0.35],
  eff: [{ t: 'dmg', m: 1.35, type: 'magic', vs: 'burn', vx: 1.4 }, { t: 'status', s: 'slow', dur: 14 }],
  zone: { dur: 6, every: 1, k: 'frost', eff: [{ t: 'gauge', v: -12 }], end: [{ t: 'dmg', m: 0.65, type: 'magic' }] },
  desc: '2칸 반경을 얼려 가둔다. 135%(화상 입은 적에게 1.4배)와 긴 둔화. 감옥은 6초 남아 갇힌 적의 게이지를 1초마다 깎고, 깨지면서 65%.' });


function hand(c) { return [c.ux + (c.u.face < 0 ? -0.3 : 0.3), c.uy - 0.45]; }      // 지팡이 끝
function flames(c, max, dur) { c.each(function (x, y, i, d) { c.shape({ k: 'flame', x: x, y: y, dur: dur || 0.5, d: Math.min(0.15, d * 0.04) }); }, max); }

function zapTo(c, x0, y0, x1, y1, col, w, o) { o = o || {}; return c.fx('zap', { x0: x0, y0: y0, x1: x1, y1: y1, h0: o.h0 || 0, h1: o.h1 == null ? 3 : o.h1, c: col, w: w || 3, jit: o.jit == null ? 4 : o.jit, fork: o.fork, dur: o.dur || 0.22, d: o.d || 0 }); }

function chainZap(col) { return function (c, a, b, n) { var d = 0.05 + n * 0.05; if (n < 3) zapTo(c, a[0], a[1], b[0], b[1], col, 2, { h0: 3, d: d, dur: 0.2 }); c.at(d, function () { c.burst(b[0], b[1], BOLT, 3, { spd: 36, life: 0.2 }); c.light(b[0], b[1], 14, col, 0.4, 0.2); }); }; }      // 모양 예산을 아낀다: 줄기는 셋까지, 나머지는 불티와 빛만


X.reg('cmd_mag', { cast: function (c) {
  c.castPose(P.arc).pose('rise', 0.4, 2).sfx('chant'); c.fx('sigil', { x: c.ux, y: c.uy, r: 11, c: P.arc, sides: 0, runes: 3, dur: 0.6 });
  c.each(function (x, y, i, d) { c.fx('rune', { x: x, y: y - 0.8, c: P.white, ri: i, s: 2, up: 7, d: 0.08 + Math.min(0.2, d * 0.04), dur: 0.65 }); c.burst(x, y - 0.3, ARC, 2, { up: 22, grav: -16, spd: 5, life: 0.5 }); }, 7);
} });

X.reg('mag_ember', {
  cast: function (c) { var h = hand(c); c.castPose(P.fire); c.fx('orb', { x: h[0], y: h[1], x1: c.cx, y1: c.cy, h: 7, head: 'ember', c: P.fire, c2: P.coal, s: 3, dur: 0.2, tr: 3 }); },
  beat: function (c) {
    c.shape({ k: 'flame', x: c.cx, y: c.cy, dur: 0.45 }).ring(c.cx, c.cy, 10, P.fire, { dur: 0.3 });
    c.burst(c.cx, c.cy, FIRE, 5, { up: 30, grav: -18, life: 0.5, spread: 8 });
    c.each(function (x, y, i, d) { if (d > 0.5) c.burst(x, y, FIRE, 2, { up: 26, grav: -16, spd: 8, life: 0.45 }); }, 5);
    c.light(c.cx, c.cy, 16, P.fire, 0.4, 0.4).boom('emberPop');
  } });

X.reg('mag_frost', {
  cast: function (c) { var h = hand(c); c.fx('orb', { x: h[0], y: h[1], x1: c.cx, y1: c.cy - 0.1, h: 0, head: 'ice', c: P.frost, c2: P.deepice, s: 2, dur: 0.14, tr: 2 }); c.castPose(P.ice).sfx('iceShot'); },
  beat: function (c) {
    var x = c.cx, y = c.cy;
    c.fx('spike', { x: x, y: y + 0.1, h: 10, w: 5, c: ICEC, lean: c.dx * 3, dur: 0.5 });
    c.shape({ k: 'impact', x: x, y: y, dur: 0.2, c: P.white, r: 7 }).ring(x, y, 9, P.ice, { dur: 0.3 });
    c.spray(x, y, ICE, 8, c.ang, 1.2, { spd: 40, up: 8, grav: 80, life: 0.4, size: 2 });
    c.light(x, y, 14, P.ice, 0.4, 0.3).boom('iceBreak');
  } });

X.reg('mag_bolt', {
  cast: function (c) { var h = hand(c); c.castPose(P.bolt).pose('rise', 0.3, 1.5).sfx('runeTick'); c.burst(h[0], h[1], BOLT, 4, { spd: 16, life: 0.2 }); c.fx('sigil', { x: c.ux, y: c.uy, r: 9, c: P.bolt, sides: 0, runes: 3, dur: 0.4 }); },
  beat: function (c) {
    var h = hand(c), x = c.cx, y = c.cy;
    zapTo(c, h[0], h[1], x, y, P.volt, 3, { fork: 1 });
    c.shape({ k: 'impact', x: x, y: y, dur: 0.24, c: P.white, r: 9 }).ring(x, y, 11, P.bolt, { dur: 0.3 });
    c.burst(x, y, BOLT, 9, { spd: 44, life: 0.24 }).light(x, y, 22, P.volt, 0.5, 0.22).light(h[0], h[1], 12, P.bolt, 0.4, 0.2);
    c.flash(P.bolt, 0.04).shake(0.08).boom('zap');
  },
  chain: chainZap(P.volt) });

function meteorMark(c, e, o) {
  var x = c.cx, y = c.cy, T = e.dur, fall = o.fall || 0.32;
  c.fx('sigil', { x: x, y: y, r: o.r, c: o.c || P.fire, c2: o.c2 || P.flame, sides: o.sides || 0, skip: o.skip, runes: o.runes, dur: T + 0.15, spin: 1.6 });
  c.fx('shadow', { x: x, y: y, r: o.sh, dur: T });
  c.fx('star', { x: x + o.sx / 16, y: y - o.h / 16, s: 4, c: o.c2 || P.flame, dur: 0.4, d: Math.max(0, T - fall - 0.4) });      // 하늘에서 반짝
  c.at(Math.max(0, T - fall - 0.25), function () { c.sfx(o.snd || 'fallWhistle'); });
  c.at(T - fall, function () { c.fx('drop', { x: x, y: y, h: o.h, sx: o.sx, head: o.head || 'meteor', s: o.s, c: o.hc, c2: o.hc2, tr: o.tr, dur: fall }); });
}
X.reg('mag_meteor', {
  cast: function (c) { c.castPose(P.fire).pose('rise', 0.5, 2).sfx('chant'); c.fx('sigil', { x: c.ux, y: c.uy, r: 10, c: P.fire, sides: 0, runes: 3, dur: 0.6 }); },
  mark: function (c, e) { meteorMark(c, e, { r: 15, sh: 9, h: 92, sx: 34, s: 5 }); },
  beat: function (c) {
    var x = c.cx, y = c.cy;
    c.fx('shock', { x: x, y: y, r: 21, c: P.fire, c2: P.flame, w: 2, dust: P.coal, dur: 0.4 }); c.fx('stain', { x: x, y: y, r: 12, c: P.ash, a: 0.5, c2: P.fire, dur: 3 });
    flames(c, 5, 0.5); c.spray(x, y, FIRE.concat(['#7a1f1f']), 14, -1.5708, 1.3, { spd: 48, grav: 110, life: 0.55, size: 2 });
    c.light(x, y, 22, P.fire, 0.5, 0.5).shake(0.12).flash(P.fire, 0.04).boom('meteorHit');
  } });

X.reg('xmag_bolt', {
  cast: function (c) {
    c.castPose(P.volt).pose('rise', 0.7, 2).sfx('chant').ghost(0, 0, P.volt, 0.4, 0.35);
    c.fx('cloud', { x: c.cx, y: c.cy, hgt: 40, w: 28, c: '#3a3550', c2: '#5a5478', lit: 1, dur: 1.0 });
  },
  beat: function (c, i, last) {
    var x = c.cx, y = c.cy;
    zapTo(c, x + c.rnd(0.3), y, x, y, last ? P.bolt : P.volt, last ? 4 : 3, { h0: 40, h1: 0, fork: 1, jit: 5, dur: 0.24 });
    c.shape({ k: 'impact', x: x, y: y, dur: 0.24, c: P.white, r: last ? 13 : 9 }); c.burst(x, y, BOLT, last ? 14 : 8, { spd: 50, life: 0.26 });
    c.light(x, y, 28, P.volt, 0.6, 0.25);
    if (!last) { c.flash(P.volt, 0.04).shake(0.1).boom('zap'); return; }
    zapTo(c, x - 0.4, y, x + 0.2, y, P.volt, 2, { h0: 40, h1: 0, jit: 6, dur: 0.2, d: 0.05 });
    c.fx('column', { x: x, y: y, w: 4, h: 46, c: P.volt, c2: P.white, a: 0.5, dur: 0.22 });
    c.fx('shock', { x: x, y: y, r: 24, c: P.volt, c2: P.white, w: 2, dur: 0.4 }); c.fx('stain', { x: x, y: y, r: 9, c: P.ash, a: 0.45, c2: P.bolt, dur: 2 });
    c.flash(P.white, 0.06).wash(P.volt, 0.04, 0.5).shake(0.2).stop(0.04).boom('thunderBig');
  },
  chain: chainZap(P.volt) });

X.reg('xmag_prism', {
  cast: function (c) {
    c.castPose(P.arc).pose('rise', 1.0, 2.5).sfx('chant').ghost(0, 0, P.arc, 0.4, 0.35);
    c.fx('sigil', { x: c.cx, y: c.cy, r: 34, c: P.arc, c2: P.white, sides: 3, dur: 1.3, spin: 0.8 });
    [P.fire, P.ice, P.bolt].forEach(function (col, k) { c.fx('rune', { x: c.ux + (k - 1) * 0.6, y: c.uy - 1.0, c: col, ri: k, s: 2, up: 5, d: k * 0.08, dur: 0.9 }); });      // 모양 22 가운데: 걸 때 5 · 불 5 · 얼음 6 · 번개 6
  },
  beat: function (c, i) {
    var x = c.cx, y = c.cy;
    if (i === 0) {      // 불
      flames(c, 4, 0.5); c.fx('shock', { x: x, y: y, r: 34, c: P.fire, c2: P.flame, w: 2, dur: 0.4 });
      c.burst(x, y, FIRE, 12, { up: 34, grav: -20, spd: 30, life: 0.55, spread: 30 }); c.light(x, y, 28, P.fire, 0.55, 0.4).shake(0.1).sfx('fireRoar');
    } else if (i === 1) {      // 얼음
      c.fx('stain', { x: x, y: y, r: 32, c: P.ice, a: 0.3, c2: P.white, n: 10, grow: 1, dur: 1.6 });
      c.hits(function (hx, hy, k) { c.fx('spike', { x: hx, y: hy + 0.1, h: 12, w: 5, c: ICEC, lean: c.rnd(2), dur: 0.6 }); }, 4);
      c.fx('shock', { x: x, y: y, r: 34, c: P.ice, c2: P.white, w: 2, dur: 0.4 }); c.burst(x, y, ICE, 10, { spd: 40, grav: 60, life: 0.45, spread: 30, size: 2 });
      c.light(x, y, 28, P.ice, 0.55, 0.4).shake(0.1).sfx('freeze');
    } else {      // 번개
      c.hits(function (hx, hy, k) { zapTo(c, hx + c.rnd(0.4), hy, hx, hy, P.volt, k ? 2 : 3, { h0: 60, h1: 0, jit: 5, d: k * 0.03, dur: 0.22 }); c.burst(hx, hy, BOLT, 2, { spd: 40, life: 0.2 }); }, 4);
      c.fx('shock', { x: x, y: y, r: 38, c: P.volt, c2: P.white, w: 3, dur: 0.45 }); c.burst(x, y, BOLT, 12, { spd: 60, life: 0.3, spread: 30 });
      c.fx('emit', { x: x, y: y, sp: 3, rate: 14, n: 1, dur: 0.5, cols: [P.white, P.frost], o: { up: 24, grav: -20, spd: 5, life: 0.6 } });      // 김
      c.light(x, y, 28, P.volt, 0.6, 0.3).flash(P.white, 0.06).wash(P.arc, 0.05, 0.6).shake(0.2).stop(0.05).boom('thunderBig');
    }
  } });

X.reg('xmag_nova', {
  cast: function (c) { c.castPose(P.fire).pose('rise', 0.7, 2.5).sfx('chant').ghost(0, 0, P.fire, 0.4, 0.35); c.fx('sigil', { x: c.ux, y: c.uy, r: 12, c: P.fire, c2: P.flame, sides: 3, dur: 0.8 }); },
  mark: function (c, e) {
    meteorMark(c, e, { r: 34, sh: 22, h: 112, sx: 44, s: 9, fall: 0.4, sides: 6, skip: 2, tr: 6 });
    var x = c.cx, y = c.cy; c.at(e.dur - 0.62, function () { c.fx('drop', { x: x - 0.9, y: y + 0.3, h: 100, sx: 40, head: 'meteor', s: 3, dur: 0.36 }); c.fx('drop', { x: x + 0.8, y: y - 0.4, h: 100, sx: 40, head: 'meteor', s: 3, dur: 0.42, d: 0.06 }); });
  },
  beat: function (c) {
    var x = c.cx, y = c.cy;
    c.fx('shock', { x: x, y: y, r: 38, c: P.fire, c2: P.flame, w: 3, dust: P.coal, dur: 0.45 }); c.fx('shock', { x: x, y: y, r: 48, c: P.white, w: 1, dur: 0.55, d: 0.1 });
    c.fx('crack', { x: x, y: y, r: 30, n: 8, c: P.fire, dur: 3 }); c.fx('stain', { x: x, y: y, r: 26, c: P.ash, a: 0.4, c2: P.fire, n: 10, dur: 4 });
    flames(c, 8, 0.6); c.spray(x, y, FIRE.concat(['#7a1f1f', '#3a2a22']), 24, -1.5708, 1.4, { spd: 70, grav: 130, life: 0.65, size: 2 });
    c.shape({ k: 'impact', x: x, y: y, dur: 0.3, c: P.white, r: 16 });
    c.light(x, y, 28, P.fire, 0.6, 0.6).shake(0.22).stop(0.05).flash(P.flame, 0.06).wash(P.fire, 0.05, 0.7).boom('meteorHit');
  },
  zoneTick: function (c) { var T = c.tiles, k; for (k = 0; k < 3 && T.length; k++) { var t = T[(c.i * 5 + k * 4) % T.length]; c.shape({ k: 'flame', x: t[0], y: t[1], dur: 0.6, d: k * 0.1 }); } c.hits(function (x, y) { c.burst(x, y, FIRE, 2, { up: 24, grav: -16, spd: 8, life: 0.4 }); }, 5); } });


function nightUp(c, grand) {
  c.dim(grand ? 2.2 : 1.6).wash(P.night, grand ? 0.1 : 0.08, grand ? 2.4 : 1.7).pose('rise', grand ? 1.4 : 1.0, 3).castPose(P.sky).sfx('chant').ghost(0, 0, P.sky, 0.5, 0.4);
  c.fx('book', { x: c.ux, y: c.uy, hgt: 24, c: P.sky, dur: grand ? 1.8 : 1.2 }); c.fx('sigil', { x: c.ux, y: c.uy, r: 13, c: P.sky, c2: P.white, sides: 5, skip: 2, dur: 1.0 });
}
function starHit(c, x, y, big, grand) {
  var r = big ? (grand ? 44 : 38) : 16;
  c.fx('shock', { x: x, y: y, r: r, c: P.sky, c2: P.white, w: big ? 3 : 2, dur: big ? 0.5 : 0.35 });
  if (!big) { c.burst(x, y, STAR, 8, { spd: 44, up: 14, life: 0.4 }); c.shape({ k: 'flame', x: x, y: y, dur: 0.45 }); c.light(x, y, 20, P.sky, 0.5, 0.3).shake(0.12).sfx('emberPop'); return; }
  c.fx('column', { x: x, y: y, w: grand ? 11 : 9, h: 96, c: P.sky, c2: P.white, a: 0.7, dur: 0.4 }); c.fx('shock', { x: x, y: y, r: r + 10, c: P.white, w: 1, dur: 0.6, d: 0.1 });
  c.fx('crack', { x: x, y: y, r: 28, n: 8, c: P.sky, dur: 3 }); c.fx('stain', { x: x, y: y, r: 26, c: '#12142a', a: 0.36, c2: P.sky, n: 12, dur: grand ? 4.5 : 3.5 });
  c.spray(x, y, STAR, grand ? 34 : 28, -1.5708, 1.5, { spd: 80, grav: 90, life: 0.7, size: 2 }); flames(c, grand ? 6 : 4, 0.6);
  c.shape({ k: 'impact', x: x, y: y, dur: 0.32, c: P.white, r: 18 });
  c.light(x, y, 44, P.sky, 0.85, 0.7).shake(grand ? 0.45 : 0.3).stop(grand ? 0.09 : 0.07).flash(P.white, grand ? 0.1 : 0.08).boom('meteorHit');
  if (grand) { c.fx('shock', { x: x, y: y, r: 60, c: P.sky, w: 1, dur: 0.8, d: 0.2 }); c.fx('emit', { x: x, y: y, sp: 4, rate: 12, n: 1, dur: 1.2, cols: STAR, o: { up: 26, grav: -12, spd: 5, life: 0.9 } }); }
}
X.reg('u_skyfire', {
  cast: function (c) { nightUp(c, false); },
  mark: function (c, e) {
    var x = c.cx, y = c.cy; c.fx('star', { x: x - 1.2, y: y - 6.2, s: 5, c: P.star, dur: 0.7 }); c.sfx('starFall');
    meteorMark(c, e, { r: 34, sh: 20, h: 124, sx: -22, s: 6, head: 'star', hc: P.star, hc2: P.sky, c: P.sky, c2: P.white, sides: 5, skip: 2, fall: 0.38, tr: 7, snd: 'starFall' });
    c.at(e.dur - 0.5, function () { c.streak(6, 1.5708, P.star, 0.6, 0.25); });
  },
  beat: function (c) { starHit(c, c.cx, c.cy, true, false); } });
X.reg('ux_skyfire', {
  cast: function (c) { nightUp(c, true); },
  mark: function (c, e) {
    var x = c.cx, y = c.cy, T = e.dur, B = c.S.beats, k, pts = c.pts = [], off = [[-1.1, -0.5], [0.9, 0.6], [-0.6, 0.9], [1.0, -0.8]];
    for (k = 0; k < 6; k++) c.fx('star', { x: x - 2.4 + k * 0.95, y: y - 5.2 - (k % 3) * 0.7, s: 3 + (k % 2) * 2, c: k % 2 ? P.star : P.flame, dur: 0.6, d: k * 0.09 });
    c.sfx('starFall');
    c.fx('sigil', { x: x, y: y, r: 36, c: P.sky, c2: P.white, sides: 5, skip: 2, dur: T + B[B.length - 1] + 0.2, spin: 1.2 }); c.fx('sigil', { x: x, y: y, r: 44, c: P.star, sides: 0, runes: 8, dur: T + B[B.length - 1] + 0.2, spin: -0.8 });
    c.fx('shadow', { x: x, y: y, r: 24, dur: T + B[B.length - 1] });
    for (k = 0; k < 4; k++) (function (k) {      // 작은 별 넷: 박자마다 다른 칸에 (닿는 때가 박자와 맞게 미리 띄운다)
      var p = [x + off[k][0], y + off[k][1]]; pts.push(p);
      c.at(T + B[k] - 0.3, function () { c.fx('drop', { x: p[0], y: p[1], h: 110, sx: k % 2 ? 30 : -26, head: k % 2 ? 'meteor' : 'star', s: 4, c: k % 2 ? P.fire : P.star, c2: k % 2 ? P.coal : P.sky, tr: 5, dur: 0.3 }); if (k === 0) c.streak(12, 1.9, P.star, 1.3, 0.25); });
    })(k);
    c.at(T + B[4] - 0.42, function () { c.sfx('fallWhistle'); c.fx('drop', { x: x, y: y, h: 130, sx: -18, head: 'star', s: 8, c: P.star, c2: P.sky, tr: 8, dur: 0.42 }); });
  },
  beat: function (c, i, last) { var p = !last && c.pts && c.pts[i] ? c.pts[i] : [c.cx, c.cy]; starHit(c, p[0], p[1], last, true); if (last) c.wash(P.sky, 0.1, 0.8); } });


function runes(c, n, t0, gap, dur) {
  for (var k = 0; k < n; k++) (function (k) { c.at(t0 + k * gap, function () { c.fx('orb', { x: c.ux, y: c.uy - 1.5, x1: c.cx, y1: c.cy - 0.3, h: (k % 2 ? 6 : -4), head: 'rune', ri: k, c: k % 2 ? P.arc : P.white, c2: P.deeparc, s: 2, dur: dur, tr: 2 }); if (k % 2 === 0) c.sfx('runeTick'); }); })(k);
}
function verse(c, i, last, grand) {
  var x = c.cx, y = c.cy, bx = c.ux, by = c.uy - 1.5;
  zapTo(c, bx, by, x, y, P.arc, last ? 4 : 3, { fork: 1, jit: 5, h0: 0, h1: 3, dur: 0.26 });
  c.shape({ k: 'impact', x: x, y: y, dur: 0.26, c: P.white, r: last ? 15 : 10 }); c.burst(x, y, ARC, last ? 18 : 10, { spd: 54, life: 0.3 });
  c.fx('sigil', { x: x, y: y, r: 14 + i * 7, c: P.arc, c2: P.white, sides: 6, skip: 2, dur: 0.8, spin: i % 2 ? -1.5 : 1.5 });
  c.light(x, y, 36, P.arc, 0.7, 0.3).light(bx, by, 16, P.arc, 0.5, 0.25);
  if (!last) { c.flash(P.arc, 0.05).shake(0.14 + i * 0.06).boom('zap'); if (grand) runes(c, 3, 0.08, 0.06, 0.2); return; }
  c.fx('shock', { x: x, y: y, r: grand ? 40 : 28, c: P.arc, c2: P.white, w: 3, dur: 0.5 }); c.fx('crack', { x: x, y: y, r: grand ? 22 : 14, n: 7, c: P.arc, dur: 2.6 });
  c.fx('column', { x: x, y: y, w: grand ? 8 : 5, h: grand ? 96 : 60, c: P.arc, c2: P.white, a: 0.6, dur: 0.3 });
  c.shake(grand ? 0.45 : 0.28).stop(grand ? 0.09 : 0.07).flash(P.white, grand ? 0.1 : 0.08).wash(P.deeparc, grand ? 0.1 : 0.06, grand ? 1.0 : 0.6).boom('thunderBig');
  if (grand) {
    zapTo(c, x - 0.5, y, x - 0.1, y, P.arc, 3, { h0: 90, h1: 0, jit: 7, dur: 0.24, d: 0.04 }); zapTo(c, x + 0.6, y, x + 0.1, y, P.volt, 2, { h0: 90, h1: 0, jit: 7, dur: 0.24, d: 0.08 });
    c.fx('shock', { x: x, y: y, r: 56, c: P.white, w: 1, dur: 0.7, d: 0.15 }); c.fx('stain', { x: x, y: y, r: 22, c: '#1a1030', a: 0.5, c2: P.arc, n: 10, dur: 4 });
    c.fx('emit', { x: x, y: y - 0.3, sp: 3, rate: 14, n: 1, dur: 1.2, cols: ARC, o: { up: 28, grav: -14, spd: 5, life: 0.9 } }); c.streak(10, -1.5708, P.arc, 0.6, 0.25);
  }
}
function bookUp(c, grand) {
  c.dim(grand ? 1.8 : 1.0).castPose(P.arc).pose('rise', grand ? 1.5 : 0.8, 3).sfx('chant').ghost(0, 0, P.arc, 0.5, 0.4);
  c.fx('book', { x: c.ux, y: c.uy, hgt: 24, c: P.arc, dur: grand ? 1.7 : 1.0 }); c.fx('sigil', { x: c.ux, y: c.uy, r: 13, c: P.arc, c2: P.white, sides: 6, skip: 2, dur: grand ? 1.6 : 0.9 });
  runes(c, grand ? 4 : 6, 0.08, 0.045, grand ? 0.2 : 0.22);
  if (grand) c.wash(P.deeparc, 0.06, 1.6);
}
X.reg('u_spellbook', { cast: function (c) { bookUp(c, false); }, beat: function (c, i, last) { verse(c, i, last, false); }, chain: chainZap(P.arc) });
X.reg('ux_spellbook', { cast: function (c) { bookUp(c, true); }, beat: function (c, i, last) { verse(c, i, last, true); }, chain: chainZap(P.arc) });


function jailUp(c, grand) {
  c.dim(grand ? 1.5 : 1.0).wash(P.deepice, grand ? 0.1 : 0.07, grand ? 1.6 : 1.0).castPose(P.ice).pose('rise', 0.7, 2.5).sfx('freeze').ghost(0, 0, P.ice, 0.4, 0.4);
  c.fx('stain', { x: c.cx, y: c.cy, r: 36, c: P.ice, a: 0.28, c2: P.white, n: 12, grow: 1, dur: grand ? 6.6 : 5.6 });
  c.fx('sigil', { x: c.cx, y: c.cy, r: 36, c: P.frost, c2: P.white, sides: grand ? 6 : 0, skip: 2, runes: grand ? 12 : 6, dur: grand ? 1.6 : 1.0, spin: grand ? 0.3 : 0.9 });
  c.burst(c.cx, c.cy, ICE, 10, { spd: 10, grav: -6, life: 0.6, spread: 60 });
}
function jail(c, grand) {
  var x = c.cx, y = c.cy, D = c.S.zone.dur, k = 0, cxr = Math.round(x), cyr = Math.round(y);
  c.each(function (tx, ty, i, d) {      // 둘레(가운데에서 2칸)의 칸마다 얼음 기둥 — 감옥이 다할 때까지 서 있다
    if (Math.abs(tx - cxr) + Math.abs(ty - cyr) !== 2) return;
    c.fx('spike', { x: tx + c.rnd(0.15), y: ty + 0.15, h: 15 + (k % 3) * 3, w: 5, c: ICEC, lean: (tx - x) * 1.2, up: 0.03, d: k * 0.02, dur: D + 0.15 }); k++;
  }, 13);
  if (grand) c.fx('spike', { x: x, y: y + 0.2, h: 34, w: 11, c: ICEC, up: 0.03, dur: D + 0.15 });
  c.hits(function (hx, hy, i) { c.shape({ k: 'impact', x: hx, y: hy, dur: 0.24, c: P.white, r: 8 }); c.spray(hx, hy, ICE, 3, -1.5708, 1.2, { spd: 36, grav: 80, life: 0.4, size: 2 }); }, 6);
  c.fx('shock', { x: x, y: y, r: 38, c: P.ice, c2: P.white, w: 3, dur: 0.45 }); c.burst(x, y, ICE, grand ? 22 : 16, { spd: 60, grav: 50, life: 0.5, spread: 20, size: 2 });
  c.light(x, y, 40, P.ice, 0.7, 0.5).shake(grand ? 0.4 : 0.26).stop(grand ? 0.08 : 0.06).flash(P.frost, grand ? 0.1 : 0.07).boom('iceBreak').sfx('freeze');
  if (grand) { c.fx('column', { x: x, y: y, w: 9, h: 90, c: P.ice, c2: P.white, a: 0.5, dur: 0.4 }); c.fx('shock', { x: x, y: y, r: 54, c: P.white, w: 1, dur: 0.7, d: 0.12 }); c.fx('emit', { x: x, y: y - 3.2, sp: 4.5, rate: 6, n: 1, dur: D, cols: [P.white, P.frost], o: { up: -14, grav: 6, spd: 5, life: 1.6 } }); }      // 눈
}
function jailTick(c) { c.hits(function (x, y, i) { c.ring(x, y, 8, P.ice, { inv: true, dur: 0.35 }); c.burst(x, y - 0.2, ICE, 2, { up: 10, grav: 30, spd: 10, life: 0.4 }); }, 6); c.sfx('runeTick'); }
function jailEnd(c, grand) {
  var x = c.cx, y = c.cy;
  c.each(function (tx, ty, i, d) { if (i % 2 === 0) c.spray(tx, ty, ICE, 3, -1.5708, 1.4, { spd: 46, grav: 110, life: 0.5, size: 2 }); }, 13);
  c.fx('shock', { x: x, y: y, r: 40, c: P.frost, c2: P.white, w: 2, dur: 0.45 }); c.boom('iceBreak');
  if (grand) { c.burst(x, y, ICE, 16, { spd: 70, grav: 60, life: 0.55, size: 2 }); c.hits(function (hx, hy) { c.shape({ k: 'impact', x: hx, y: hy, dur: 0.24, c: P.white, r: 9 }); }, 6); c.light(x, y, 28, P.ice, 0.6, 0.4).shake(0.22).flash(P.frost, 0.06); }
}
X.reg('u_icejail', { cast: function (c) { jailUp(c, false); }, beat: function (c) { jail(c, false); }, zoneTick: jailTick, zoneEnd: function (c) { jailEnd(c, false); } });
X.reg('ux_icejail', { cast: function (c) { jailUp(c, true); }, beat: function (c) { jail(c, true); }, zoneTick: jailTick, zoneEnd: function (c) { jailEnd(c, true); } });
})();





















var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx; if (!X) return;
var P = X.PAL.sha = { violet: '#b181e6', deep: '#7446ad', dark: '#2b2440', ink: '#1a1030', pit: '#0d0816', lilac: '#e0c8ff', bone: '#efe6d0', dust: '#b8ad98', green: '#b6ff5a', sick: '#7ab83a', moss: '#2a3a12', life: '#d6ff8a', blood: '#d8324a', rose: '#ff6a9a', white: '#ffffff' };
var DARK = [P.violet, P.lilac, P.deep], BONE = [P.bone, P.white, P.dust], PLAGUE = [P.green, P.sick, P.lilac], BLOOD = [P.blood, P.rose, P.deep], LIFE = [P.life, P.white, P.green], EARTH = ['#4a3a5a', P.dust, P.deep];
function mg(m, b, o) { var e = { t: 'dmg', m: m, type: 'magic' }, k; if (b) e.b = b; if (o) for (k in o) e[k] = o[k]; return e; }


X.def('cmd_sha', { desc: '호령. 모든 아군의 공격 +22%, 대신 방어 −8% (20초).' });

X.def('sha_drain', { beats: [0.15], desc: '생기를 실처럼 뽑아낸다. 흑마법 150%, 중독된 적에게는 1.25배. 준 피해의 60%로 4칸 안 가장 다친 아군(자신 포함)을 고친다.' });
X.def('sha_raise', { beats: [0.2], desc: '땅에서 해골 병사를 일으킨다. 40초 동안 싸운다 (둘까지).' });
X.def('sha_hex', { beats: [0.2], desc: '십자 범위의 적에게 낙인을 찍는다. 120%, 방어 −20%, 공격 −15% (12초).' });

X.def('sha_plague', { beats: [0.25],
  eff: [mg(0.85, 0, { vs: 'curse', vx: 1.4 }), { t: 'status', s: 'poison', dur: 12, p: 3 }],
  zone: { dur: 4, every: 2, k: 'poison', eff: [mg(0.38, 0, { vs: 'curse', vx: 1.4 })], end: [{ t: 'status', s: 'poison', dur: 10.5, p: 3 }] },
  desc: '십자 범위에 독안개를 터뜨린다. 85%, 12초 중독. 안개는 4초 남아 그 안의 적에게 2초마다 38%, 걷힐 때 안에 있는 적을 다시 중독시킨다. 저주받은 적에게 1.4배.' });

X.def('xsha_drain', { beats: [0.2, 0.5, 0.85],
  eff: [mg(0.65, 0, { share: 0.8, vs: 'poison', vx: 1.25 }), mg(0.65, 1, { share: 0.8, vs: 'poison', vx: 1.25 }), mg(0.75, 2, { share: 0.8, vs: 'poison', vx: 1.25 })],      // 2.14.0: 중독된 적에게 1.25배 (독을 건 뒤에 뽑는다)
  desc: '영혼을 세 번에 걸쳐 뽑아낸다. 흑마법 65%, 65%, 75%. 중독된 적에게는 1.25배. 뽑을 때마다 준 피해의 80%로 가장 다친 아군을 고친다.' });
X.def('xsha_legion', { beats: [0.45], desc: '땅을 갈라 망령 병사 둘을 일으킨다. 40초 동안 싸운다 (넷까지).' });

X.def('xsha_doom', { beats: [0.25],
  eff: [mg(0.7, 0, { vs: 'curse', vx: 1.4 }), { t: 'status', s: 'poison', dur: 12, p: 4 }, { t: 'buff', s: 'def', p: -25, dur: 12 }],
  zone: { dur: 3, every: 1, k: 'dark', end: [mg(1.2)] },
  desc: '2칸 반경에 죽음의 장막을 드리운다. 70% (저주받은 적에게 1.4배), 강한 중독, 방어 −25% (12초). 장막은 3초 동안 셋을 세고 떨어져 안에 남은 적에게 120%.' });

X.def('u_newmoon', { beats: [0.7], desc: '그믐달 아래 해골 병사 셋을 일으킨다. 30초 동안 싸운다.' });
X.def('ux_newmoon', { beats: [0.75], desc: '달이 가려진 밤, 불사 병사 다섯을 일으킨다. 35초 동안 싸운다.' });

X.def('u_violet', { beats: [0.35],
  eff: [mg(0.85), { t: 'status', s: 'poison', dur: 12, p: 5 }, { t: 'buff', s: 'def', p: -20, dur: 12 }],
  zone: { dur: 4, every: 1, k: 'dark', end: [mg(0.42)] },
  desc: '2칸 반경에 자줏빛 장막을 친다. 85%, 강한 중독, 방어 −20% (12초). 장막은 4초 뒤 닫히며 안에 남은 적에게 42%.' });
X.def('ux_violet', { beats: [0.4],
  eff: [mg(1.2), { t: 'status', s: 'poison', dur: 14, p: 6 }, { t: 'buff', s: 'def', p: -30, dur: 14 }],
  zone: { dur: 5, every: 1, k: 'dark', end: [mg(0.58)] },
  desc: '2칸 반경에 명계의 장막을 친다. 120%, 아주 강한 중독, 방어 −30% (14초). 장막은 5초 뒤 닫히며 안에 남은 적에게 58%.' });

X.def('u_supper', { beats: [0.35, 0.8],
  eff: [mg(0.8, 0, { share: 0.6 }), mg(0.9, 1, { share: 0.6 })],
  desc: '둘레 2칸 적의 생기를 두 번 들이켠다. 흑마법 80%, 90%. 준 피해의 60%로 가장 다친 아군들을 고친다.' });
X.def('ux_supper', { beats: [0.35, 0.75, 1.2],
  eff: [mg(0.7, 0, { share: 0.8 }), mg(0.7, 1, { share: 0.8 }), mg(0.9, 2, { share: 0.8 })],
  desc: '둘레 2칸 적의 생기를 세 번 들이켠다. 흑마법 70%, 70%, 90%. 준 피해의 80%로 가장 다친 아군들을 고친다.' });


X.sound('sha_sip', function (tone, noise) { tone(180, 520, 0.22, 'sawtooth', 0.04); tone(360, 900, 0.2, 'sine', 0.04, 0.04); noise(0.2, 0.06, 900, 2); }, 3.0);      // 빨아들이는 소리
X.sound('sha_pact', function (tone) { tone(110, 98, 0.3, 'sawtooth', 0.05); tone(165, 147, 0.3, 'square', 0.025); tone(900, 500, 0.05, 'sine', 0.05, 0.18); }, 2.5);      // 계약: 낮은 웅얼거림과 떨어지는 한 방울
X.sound('sha_grave', function (tone, noise) { noise(0.3, 0.2, 220, 0.7, 0, 'lowpass'); tone(90, 50, 0.25, 'sine', 0.12); tone(1200, 700, 0.03, 'square', 0.04, 0.12); tone(1500, 900, 0.03, 'square', 0.03, 0.18); }, 1.2);      // 흙이 갈라지고 뼈가 부딪친다
X.sound('sha_brand', function (tone, noise) { noise(0.18, 0.12, 1800, 1.2); tone(140, 70, 0.2, 'square', 0.07); tone(233, 220, 0.25, 'sawtooth', 0.03); }, 1.4);      // 낙인: 지지는 소리와 낮은 쿵
X.sound('sha_fog', function (tone, noise) { noise(0.45, 0.08, 500, 0.5, 0, 'lowpass'); tone(260, 180, 0.3, 'square', 0.025); tone(140, 150, 0.35, 'sawtooth', 0.02); }, 3.0);      // 안개가 퍼진다 (날벌레의 낮은 웅웅)
X.sound('sha_toll', function (tone) { tone(196, 194, 0.5, 'sine', 0.09); tone(392, 388, 0.35, 'sine', 0.035); tone(587, 580, 0.25, 'sine', 0.02); }, 0.9);      // 낮은 종
X.sound('sha_soul', function (tone, noise) { tone(520, 130, 0.4, 'sawtooth', 0.05); tone(260, 65, 0.45, 'sine', 0.1); noise(0.3, 0.1, 700, 0.8, 0, 'lowpass'); }, 1.5);      // 넋이 뽑혀 나온다
X.sound('sha_doom', function (tone, noise) { tone(98, 49, 0.45, 'sine', 0.14); noise(0.3, 0.16, 300, 0.6, 0, 'lowpass'); tone(196, 185, 0.4, 'sawtooth', 0.03); }, 1.1);      // 장막이 떨어진다


function pxl() { return DS.VX && DS.VX.pxLine; }

function zcut(V, p) { if (p.zid && !p.cut && !(V.skZone && V.skZone[p.zid])) { p.cut = 1; p.dur = Math.min(p.dur, p.t + 0.3); } }
function disc(g, cx, cy, rx, ry) { ry = Math.max(1, Math.round(ry)); cx = Math.round(cx); cy = Math.round(cy); for (var y = -ry; y <= ry; y++) { var w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y * y) / (ry * ry + 0.5)))); if (w > 0) g.fillRect(cx - w, cy + y, w * 2, 1); } }
function glyph(g, R, x, y, s, pad) { var i, j, row; for (i = 0; i < R.length; i++) { row = R[i]; for (j = 0; j < row.length; j++) if (row.charAt(j) === '#') g.fillRect(x + j * s - pad, y + i * s - pad, s + pad * 2, s + pad * 2); } }

X.kind('sha_thread', { L: 1, draw: function (g, p, f, time) {
  var ax = p.x0 * 16 + 8, ay = p.y0 * 16 + 6 - (p.h0 == null ? 4 : p.h0), bx = p.x1 * 16 + 8, by = p.y1 * 16 + 6 - (p.h1 || 0), dx = bx - ax, dy = by - ay, L = Math.sqrt(dx * dx + dy * dy) || 1;
  var n = Math.max(6, Math.round(L)), q = p.grow ? Math.min(1, f / p.grow) : 1, a = f > 0.75 ? (1 - f) / 0.25 : 1, sag = p.sag == null ? 5 : p.sag, w = p.w || 1, nb = p.beads == null ? 3 : p.beads, i, t, wv, x, y, k, ph = Math.floor(time * 12);
  for (i = Math.floor((1 - q) * n); i <= n; i++) {
    t = i / n; wv = Math.sin(t * 9 + time * 7 + p.sd) * 1.3 * Math.sin(t * 3.1416);
    x = Math.round(ax + dx * t - dy / L * wv); y = Math.round(ay + dy * t + dx / L * wv + sag * 4 * t * (1 - t));
    g.globalAlpha = a * 0.5; g.fillStyle = P.ink; g.fillRect(x, y + 1, w, w);
    g.globalAlpha = a; g.fillStyle = (i + ph) % 5 === 0 ? (p.c2 || P.lilac) : p.c; g.fillRect(x, y, w, w);
  }
  if (q < 1) return;
  for (k = 0; k < nb; k++) {
    t = (f * (p.speed || 2.5) + k / nb) % 1; wv = Math.sin(t * 9 + time * 7 + p.sd) * 1.3 * Math.sin(t * 3.1416);
    x = Math.round(ax + dx * t - dy / L * wv); y = Math.round(ay + dy * t + dx / L * wv + sag * 4 * t * (1 - t));
    g.globalAlpha = a; g.fillStyle = p.bead || P.life; g.fillRect(x - 1, y - 1, 3, 3); g.fillStyle = P.white; g.fillRect(x, y, 1, 1);
  }
} });

var BRAND = ['..###..', '.#...#.', '#..#..#', '.#...#.', '..###..'];
X.kind('sha_brand', { L: 1, draw: function (g, p, f, time, V, cx, cy) {
  var ld = p.land || 0.2, q = Math.min(1, f / ld), s = (p.s || 1) + (q < 1 && p.fall ? 1 : 0), a = f > 0.7 ? (1 - f) / 0.3 : 1, hot = q >= 1 && f < ld + 0.1;
  var x = Math.round(cx - 3.5 * s), y = Math.round(cy - (p.hgt || 3) - (1 - q * q) * (p.fall || 0) - 2.5 * s);
  g.globalAlpha = a * 0.65; g.fillStyle = P.ink; glyph(g, BRAND, x, y, s, 1);
  g.globalAlpha = a * (q >= 1 && !hot ? 0.75 + 0.25 * Math.sin(time * 14 + p.sd) : 1); g.fillStyle = hot ? P.white : (p.c || P.lilac); glyph(g, BRAND, x, y, s, 0);
  g.fillStyle = hot ? P.white : (p.c2 || P.rose); g.fillRect(x + 3 * s, y + 2 * s, s, s);
} });

X.kind('sha_grave', { L: 1, draw: function (g, p, f, time, V, cx, cy) {
  var L = pxl(), a = X.env(f, 0.08, 0.3), r = p.r || 7, up = Math.min(1, f / 0.3), h = Math.round((p.h || 9) * X.ease(up) * (f > 0.75 ? (1 - f) / 0.25 : 1)), x = Math.round(cx), y = Math.round(cy) + 7, j, k, wg;
  g.globalAlpha = a * 0.85; g.fillStyle = P.ink; disc(g, x, y, r, r * 0.4);
  g.globalAlpha = a; for (j = 0; j < 12; j++) { k = j / 12 * 6.2832 + 0.3; g.fillStyle = j % 3 ? (p.c || P.violet) : P.lilac; g.fillRect(Math.round(x + Math.cos(k) * r), Math.round(y + Math.sin(k) * r * 0.4), j % 3 ? 1 : 2, 1); }      // 무덤 둘레의 밝은 점 (어두운 땅에서도 읽힌다)
  if (L) { g.fillStyle = P.pit; L(g, x - r + 2, y, x - 1, y - 1, 1); L(g, x - 1, y - 1, x + 2, y + 1, 1); L(g, x + 2, y + 1, x + r - 2, y, 1); }
  if (h <= 0 || p.noarm) return;
  x += p.lean || 0; wg = Math.sin(time * 12 + p.sd) > 0 ? 1 : 0;
  k = h >> 1; j = p.lean > 0 ? -1 : 1;      // 팔은 가운데에서 한 번 꺾인다
  g.fillStyle = P.ink; g.globalAlpha = a * 0.55; g.fillRect(x - 1 + j, y - k - 1, 4, k + 1); g.fillRect(x - 1, y - h - 1, 4, h - k + 1); g.fillRect(x - 3, y - h - 6, 8, 6);
  g.globalAlpha = a; g.fillStyle = P.dust; g.fillRect(x + j + 1, y - k, 1, k); g.fillRect(x + 1, y - h, 1, h - k); g.fillStyle = P.bone; g.fillRect(x + j, y - k, 1, k); g.fillRect(x, y - h, 1, h - k);      // 팔뼈 (두 마디)
  g.fillRect(x - 1, y - h - 2, 4, 2);      // 손바닥
  g.fillRect(x - 2, y - h - 3 - wg, 1, 2); g.fillRect(x, y - h - 5, 1, 3); g.fillRect(x + 2, y - h - 4 - (1 - wg), 1, 2 + (1 - wg));      // 손가락 셋 (꿈틀거린다)
  g.fillRect(x + 3, y - h - 2, 1, 1); g.fillStyle = P.dust; g.fillRect(x + 2, y - h - 2, 1, 2);      // 엄지 · 손등의 그늘
} });

var SKULL = ['.#####.', '#######', '#..#..#', '#..#..#', '###.###', '.#####.'], TEETH = ['.#.#.#.'];
X.kind('sha_skull', { L: 1, draw: function (g, p, f, time, V, cx, cy) {
  var s = p.s || 1, a = X.env(f, 0.15, 0.3) * (p.a || 1), x = Math.round(cx - 3.5 * s), y = Math.round(cy - (p.hgt || 16) - 3.5 * s - (p.up || 0) * f + Math.sin(time * 4 + p.sd)), jw = p.jaw && Math.sin(time * 11) > 0 ? s : 0;
  g.globalAlpha = a * 0.6; g.fillStyle = P.ink; glyph(g, SKULL, x, y, s, 1); glyph(g, TEETH, x, y + 6 * s + jw, s, 1);
  g.globalAlpha = a; g.fillStyle = p.c || P.bone; glyph(g, SKULL, x, y, s, 0); glyph(g, TEETH, x, y + 6 * s + jw, s, 0);
  g.fillStyle = p.c2 || P.violet; g.globalAlpha = a * (0.7 + 0.3 * Math.sin(time * 9)); g.fillRect(x + s, y + 2 * s, 2 * s, 2 * s); g.fillRect(x + 4 * s, y + 2 * s, 2 * s, 2 * s);      // 눈구멍의 빛
  g.fillStyle = P.pit; g.globalAlpha = a; g.fillRect(x + s, y + 2 * s, s, s); g.fillRect(x + 5 * s, y + 2 * s, s, s);
} });

X.kind('sha_moon', { L: 1, draw: function (g, p, f, time, V, cx, cy) {
  var r = p.r || 9, a = X.env(f, 0.12, 0.25), x = Math.round(cx), y = Math.round(cy - (p.hgt || 60) + Math.sin(time * 1.5) * 1), yy, w1, w2, ox = r * 0.5, r2 = r * 0.9, j, k, n;
  g.globalAlpha = a * 0.6; g.fillStyle = P.ink; disc(g, x, y, r + 5, r + 5);
  if (p.full) {
    n = Math.round(r * 5); g.globalAlpha = a * (0.75 + 0.25 * Math.sin(time * 5)); g.fillStyle = p.c2 || P.violet; for (j = 0; j < n; j++) { k = j / n * 6.2832; g.fillRect(Math.round(x + Math.cos(k) * (r + 2)) - 1, Math.round(y + Math.sin(k) * (r + 2)) - 1, 2, 2); }
    g.globalAlpha = a; g.fillStyle = p.c || P.bone; disc(g, x, y, r + 1, r + 1); g.fillStyle = P.pit; disc(g, x, y, r - 1, r - 1);
    g.fillStyle = P.white; k = time * 0.8; g.fillRect(Math.round(x + Math.cos(k) * (r + 1)) - 1, Math.round(y + Math.sin(k) * (r + 1)) - 1, 3, 3);      // 테를 도는 빛 한 점
    return;
  }
  g.globalAlpha = a; g.fillStyle = p.c || P.bone;
  for (yy = -r; yy <= r; yy++) { w1 = Math.round(Math.sqrt(r * r - yy * yy)); w2 = r2 * r2 - yy * yy > 0 ? Math.sqrt(r2 * r2 - yy * yy) : 0; k = Math.round(ox - w2) + w1; if (!w2) k = w1 * 2; if (k > 0) g.fillRect(x - w1, y + yy, Math.min(k, w1 * 2), 1); }
  g.fillStyle = p.c2 || P.lilac; for (yy = -r + 1; yy < r; yy += 2) { w1 = Math.round(Math.sqrt(r * r - yy * yy)); g.fillRect(x - w1, y + yy, 1, 1); }
} });

X.kind('sha_veil', { L: 1, draw: function (g, p, f, time, V, cx, cy) {
  zcut(V, p);
  var h = p.h || 34, w = p.w || 12, q = Math.min(1, f / (p.drop || 0.12)), a = (p.a || 0.5) * (f > 0.88 ? (1 - f) / 0.12 : 1), top = Math.round(cy + 6 - h), len = h * X.ease(q), j, x, sw, x0 = Math.round(cx - w / 2), k;
  if (p.hold != null && f > p.hold) { k = Math.min(1, (f - p.hold) / (p.back || 0.05)); len = h + ((p.val || 11) - h) * k; a = Math.min(0.9, a * (1 + 0.6 * k)); }
  for (j = 0; j < w; j += 2) {
    sw = Math.round(Math.sin(time * 2.2 + j * 0.9 + p.sd) * 1.5); x = x0 + j;
    g.globalAlpha = a; g.fillStyle = (j >> 1) % 2 ? (p.c || P.violet) : (p.c2 || P.deep); g.fillRect(x, top, 2, Math.max(1, Math.round(len + sw)));
    g.globalAlpha = Math.min(1, a * 1.7); g.fillStyle = p.hem || P.lilac; g.fillRect(x, top + Math.max(1, Math.round(len + sw)) - 1, 2, 1);      // 밑단
  }
  g.globalAlpha = Math.min(1, a * 1.7); g.fillStyle = p.hem || P.lilac; g.fillRect(x0 - 1, top - 1, w + 2, 1);      // 가로대
} });

var DIG = { 1: ['.#.', '##.', '.#.', '.#.', '###'], 2: ['###', '..#', '###', '#..', '###'], 3: ['###', '..#', '.##', '..#', '###'] };
X.kind('sha_count', { L: 1, draw: function (g, p, f, time, V, cx, cy) {
  var R = DIG[p.n] || DIG[1], s = p.s || 3, a = X.env(f, 0.08, 0.35), x = Math.round(cx - 1.5 * s), y = Math.round(cy - (p.hgt || 30) - 2.5 * s - f * 3);
  g.globalAlpha = a * 0.7; g.fillStyle = P.ink; glyph(g, R, x, y, s, 1);
  g.globalAlpha = a; g.fillStyle = f < 0.12 ? P.white : (p.c || P.bone); glyph(g, R, x, y, s, 0);
  g.fillStyle = p.c2 || P.violet; g.fillRect(x - 2, y + 5 * s + 2, 3 * s + 4, 1);
} });

X.kind('sha_fog', { L: 1, draw: function (g, p, f, time, V, cx, cy) {
  zcut(V, p);
  var a = X.env(f, 0.06, 0.2) * (p.a || 0.4), r = p.r || 16, n = p.n || 7, sp = Math.min(1, f * 8 + 0.25), j, k, rr, x, y, w, h, sd = p.sd;
  for (j = 0; j < n; j++) {
    k = X.hs(j, sd) * 6.2832 + time * 0.25 * (j % 2 ? 1 : -1); rr = (0.25 + X.hs(j + 3, sd) * 0.75) * r * sp;
    x = cx + Math.cos(k) * rr; y = cy + 4 + Math.sin(k) * rr * 0.5 - X.hs(j + 5, sd) * 3; w = 8 + X.hs(j + 7, sd) * 8; h = 3 + X.hs(j + 9, sd) * 3;
    g.globalAlpha = a; g.fillStyle = j % 2 ? (p.c2 || P.sick) : (p.c || P.green); g.fillRect(Math.round(x - w / 2), Math.round(y - h / 2), Math.round(w), Math.round(h));
    g.globalAlpha = a * 0.6; g.fillRect(Math.round(x - w / 2) + 2, Math.round(y - h / 2) - 1, Math.round(w) - 4, 1);
  }
  n = p.flies == null ? 6 : p.flies;
  for (j = 0; j < n; j++) {
    k = time * (5 + X.hs(j, sd + 1) * 4) + j * 2.1; rr = 4 + X.hs(j + 2, sd + 1) * (r - 4);
    x = Math.round(cx + Math.cos(k) * rr * sp); y = Math.round(cy - 3 + Math.sin(k * 1.3) * 5 - X.hs(j, sd + 2) * 7);
    g.globalAlpha = Math.min(1, a * 2.4); g.fillStyle = P.moss; g.fillRect(x, y, 2, 1); g.fillStyle = P.life; g.fillRect(x + (Math.sin(k * 6) > 0 ? 1 : 0), y - 1, 1, 1);      // 몸과 날개
  }
} });


function hand(c) { return [c.ux + (c.u.face < 0 ? -0.3 : 0.3), c.uy - 0.45]; }

function owned(c) { var s = {}, id, w; for (id in c.V.vu) { w = c.V.vu[id]; if (w.u && w.u.owner === c.u.id) s[id] = 1; } return s; }
function risen(c, fn, max) {
  var id, w, n = 0, s = c.own || (c.own = {});
  for (id in c.V.vu) { w = c.V.vu[id]; if (!w.u || w.u.owner !== c.u.id || s[id] || w.u.dead) continue; s[id] = 1; if (n < (max || 5) && c.V.onScreen(w.x, w.y)) fn(w.x, w.y, n++); }
  return n;
}

function grave(c, x, y, big, lean) {
  c.fx('sha_grave', { x: x, y: y, r: big ? 9 : 7, h: big ? 12 : 9, lean: lean == null ? 5 : lean, c: P.violet, dur: big ? 0.9 : 0.8 });
  c.spray(x, y + 0.3, EARTH, big ? 6 : 5, -1.5708, 0.9, { spd: 34, grav: 120, life: 0.4 });
}

function rim(c, fn) { var cxr = Math.round(c.cx), cyr = Math.round(c.cy), k = 0; c.each(function (tx, ty) { if (Math.abs(tx - cxr) + Math.abs(ty - cyr) !== 2) return; fn(tx, ty, k++); }, 13); }


X.reg('cmd_sha', { cast: function (c) {
  var n = 0;
  c.castPose(P.blood).pose('sink', 0.4, 2).sfx('sha_pact');
  c.fx('sigil', { x: c.ux, y: c.uy, r: 13, c: P.blood, c2: P.white, sides: 5, skip: 2, dur: 0.7 });
  c.each(function (x, y) {
    if (n >= 6) return; var d = 0.05 + n * 0.03; n++;
    c.fx('drop', { x: x, y: y - 0.55, h: 22, s: 3, c: P.blood, c2: P.rose, tr: 3, d: d, dur: 0.22 });
    c.at(d + 0.22, function () { c.burst(x, y - 0.5, BLOOD, 2, { spd: 22, up: 8, grav: 60, life: 0.35, size: 2 }); });
  }, 9);
} });

X.reg('sha_drain', {
  cast: function (c) { var h = hand(c); c.castPose(P.violet); c.fx('sha_thread', { x0: c.cx, y0: c.cy, x1: h[0], y1: h[1], grow: 0.9, beads: 0, c: P.violet, dur: 0.17 }); },
  beat: function (c) {
    var h = hand(c), x = c.cx, y = c.cy;
    c.fx('sha_thread', { x0: x, y0: y, x1: h[0], y1: h[1], beads: 3, c: P.violet, bead: P.life, dur: 0.45 });
    c.ring(x, y, 10, P.violet, { inv: true, dur: 0.3 }); c.burst(x, y, DARK, 5, { spd: 22, life: 0.3 });
    c.at(0.22, function () { c.ring(c.ux, c.uy, 8, P.life, { rise: true, dur: 0.4 }); c.burst(h[0], h[1], LIFE, 4, { up: 18, grav: -14, spd: 5, life: 0.45 }); });
    c.light(x, y, 14, P.violet, 0.4, 0.3).light(h[0], h[1], 10, P.life, 0.35, 0.4).pose('back', 0.3, 2).boom('sha_sip');
  } });

X.reg('sha_raise', {
  cast: function (c) { c.own = owned(c); c.castPose(P.violet).pose('sink', 0.4, 2); c.ring(c.ux, c.uy, 12, P.violet, { inv: true, dur: 0.3 }); c.fx('sha_skull', { x: c.ux, y: c.uy, hgt: 19, c2: P.green, dur: 0.5 }); },
  beat: function (c) {
    c.at(0.03, function () {
      if (!risen(c, function (x, y) { grave(c, x, y, false); c.ring(x, y, 9, P.bone, { dur: 0.3 }); }, 2)) grave(c, c.ux + (c.u.face < 0 ? -1 : 1), c.uy, false);
      c.boom('sha_grave');
    });
  } });

X.reg('sha_hex', {
  cast: function (c) {
    c.castPose(P.violet).sfx('curse');
    c.fx('sigil', { x: c.cx, y: c.cy, r: 15, c: P.violet, c2: P.rose, sides: 5, skip: 2, dur: 0.8, spin: -1.5 });
    c.fx('sha_brand', { x: c.cx, y: c.cy, hgt: 27, s: 2, land: 0.01, dur: 0.24 });
  },
  beat: function (c) {
    var x = c.cx, y = c.cy;
    c.hits(function (hx, hy, k) {
      c.fx('sha_brand', { x: hx, y: hy, hgt: 3, fall: 16, land: 0.16, d: k * 0.03, dur: 0.85 });
      c.burst(hx, hy, DARK, 3, { spd: 20, grav: 40, life: 0.35 }); if (k < 3) c.ring(hx, hy, 9, P.violet, { inv: true, dur: 0.3, d: k * 0.03 });
    }, 5);
    c.fx('stain', { x: x, y: y, r: 13, c: P.ink, a: 0.35, c2: P.violet, dur: 2.5 });
    c.light(x, y, 20, P.violet, 0.45, 0.35).shake(0.08).boom('sha_brand');
  } });

X.reg('sha_plague', {
  cast: function (c) { var h = hand(c); c.castPose(P.green).sfx('swoosh'); c.fx('orb', { x: h[0], y: h[1], x1: c.cx, y1: c.cy, h: 8, s: 3, c: P.green, c2: P.sick, dur: 0.25, tr: 3 }); },
  beat: function (c) {
    var x = c.cx, y = c.cy;
    c.fx('sha_fog', { x: x, y: y, r: 19, n: 8, flies: 0, a: 0.4, dur: 0.7 });      // 터지며 퍼지는 첫 안개 (남는 안개는 자리가 깔릴 때)
    c.fx('stain', { x: x, y: y, r: 16, c: P.moss, a: 0.3, c2: P.green, grow: 1, dur: c.S.zone.dur + 0.5 });
    c.ring(x, y, 17, P.green, { dur: 0.4 }); c.burst(x, y, PLAGUE, 10, { spd: 26, up: 8, grav: -6, life: 0.6, spread: 14 });
    c.hits(function (hx, hy) { c.burst(hx, hy, PLAGUE, 2, { up: 14, grav: -8, spd: 8, life: 0.5 }); }, 5);
    c.light(x, y, 18, P.green, 0.35, 0.4).boom('sha_fog');
  },
  zone: function (c, e) { c.fx('sha_fog', { x: c.cx, y: c.cy, r: 19, n: 8, flies: 7, a: 0.4, zid: e.zid, dur: e.dur + 0.3 }); },      // 남는 안개와 날벌레 — 자리가 서 있는 동안
  zoneTick: function (c) { c.hits(function (x, y, k) { c.burst(x, y - 0.2, PLAGUE, 2, { up: 12, grav: -8, spd: 8, life: 0.5 }); if (k < 3) c.ring(x, y, 7, P.green, { inv: true, dur: 0.3 }); }, 5); c.sfx('poison'); },
  zoneEnd: function (c) { c.burst(c.cx, c.cy, PLAGUE, 8, { spd: 30, grav: -10, life: 0.5, spread: 20 }); c.hits(function (x, y) { c.ring(x, y, 8, P.green, { rise: true, dur: 0.4 }); }, 5); } });

X.reg('xsha_drain', {
  cast: function (c) {
    var h = hand(c), T = c.S.beats[2];
    c.castPose(P.violet).ghost(0, 0, P.violet, 0.4, 0.35).sfx('sha_sip');
    c.fx('sha_thread', { x0: c.cx, y0: c.cy, x1: h[0], y1: h[1], grow: 0.14, beads: 4, sag: 7, speed: 3, c: P.violet, bead: P.life, dur: T + 0.35 });
    c.fx('sha_thread', { x0: c.cx, y0: c.cy, x1: h[0], y1: h[1], grow: 0.14, beads: 0, sag: 2, c: P.deep, c2: P.violet, sd: 31, dur: T + 0.35 });
    c.fx('sigil', { x: c.cx, y: c.cy, r: 10, c: P.violet, c2: P.lilac, sides: 0, runes: 3, dur: T + 0.3, spin: -2.5 });
  },
  beat: function (c, i, last) {
    var h = hand(c), x = c.cx, y = c.cy;
    c.fx('orb', { x: x, y: y - 0.3, x1: h[0], y1: h[1], h: 4, s: last ? 4 : 3, c: P.bone, c2: P.violet, dur: 0.25, tr: 4 });      // 뽑혀 나오는 넋
    c.ring(x, y, 10 + i * 2, P.violet, { inv: true, dur: 0.3 }); c.burst(x, y, DARK, 5 + i * 2, { spd: 26, life: 0.3 });
    c.pose('back', 0.3, 2 + i).light(x, y, 18, P.violet, 0.45, 0.25);
    c.at(0.25, function () { c.burst(h[0], h[1], LIFE, 4, { up: 18, grav: -14, spd: 5, life: 0.45 }); c.light(h[0], h[1], 12, P.life, 0.4, 0.3); });
    if (!last) { c.shake(0.06 + i * 0.04).sfx('sha_sip'); return; }
    c.fx('sha_skull', { x: x, y: y, hgt: 13, up: 10, a: 0.85, c: P.lilac, c2: P.violet, dur: 0.55 });
    c.fx('shock', { x: x, y: y, r: 20, c: P.violet, c2: P.lilac, w: 2, thin: 1, dur: 0.4 }); c.fx('stain', { x: x, y: y, r: 10, c: P.ink, a: 0.4, c2: P.violet, dur: 2 });
    c.at(0.25, function () { c.fx('column', { x: c.ux, y: c.uy, w: 3, h: 40, c: P.life, c2: P.white, a: 0.45, dur: 0.35 }); c.ring(c.ux, c.uy, 12, P.life, { rise: true, w: 2, dur: 0.5 }); });
    c.wash(P.deep, 0.04, 0.5).shake(0.16).stop(0.04).flash(P.violet, 0.04).boom('sha_soul');
  } });

X.reg('xsha_legion', {
  cast: function (c) {
    var x = c.ux, y = c.uy;
    c.own = owned(c); c.pose('sink', 0.6, 3).castPose(P.violet).ghost(0, 0, P.violet, 0.4, 0.4).sfx('sha_toll');
    c.fx('stain', { x: x, y: y, r: 22, c: P.ink, a: 0.5, c2: P.lilac, n: 10, grow: 1, dur: 2.4 });
    c.fx('sigil', { x: x, y: y, r: 22, c: P.violet, c2: P.bone, sides: 6, skip: 2, dur: 1.3, spin: -0.8 });
    c.fx('sha_skull', { x: x, y: y, hgt: 25, s: 2, c2: P.green, jaw: 1, dur: 1.0 });
  },
  beat: function (c) {
    var x = c.ux, y = c.uy;
    c.fx('shock', { x: x, y: y, r: 30, c: P.violet, c2: P.lilac, w: 2, dur: 0.45 }); c.fx('crack', { x: x, y: y, r: 18, n: 6, c: P.violet, dur: 2.2 });
    c.shake(0.18).flash(P.violet, 0.05).wash(P.deep, 0.05, 0.7).stop(0.04).boom('sha_grave');
    c.at(0.03, function () {
      risen(c, function (sx, sy, k) {
        c.fx('column', { x: sx, y: sy, w: 4, h: 44, c: P.violet, c2: P.lilac, a: 0.55, d: k * 0.08, dur: 0.4 });
        c.at(k * 0.08, function () { grave(c, sx, sy, true, k % 2 ? -5 : 5); c.burst(sx, sy - 0.3, BONE, 5, { spd: 30, up: 14, life: 0.4 }); c.light(sx, sy, 20, P.violet, 0.5, 0.4); });
      }, 4);
    });
  } });

function clock(c) { c.fx('sigil', { x: c.cx, y: c.cy, r: 35, c: P.violet, c2: P.bone, sides: 0, runes: 12, dur: 1.25, spin: -0.6 }); }      // 땅의 시계 무늬: 맥박마다 다시 그린다 (자리가 걷히면 이어지지 않는다)
function count(c, n) { c.fx('sha_count', { x: c.cx, y: c.cy, n: n, s: 3, hgt: 36, dur: 0.95 }); c.sfx('sha_toll'); }
X.reg('xsha_doom', {
  cast: function (c) {
    c.castPose(P.violet).pose('rise', 0.5, 2.5).ghost(0, 0, P.violet, 0.4, 0.35).sfx('curse');
    c.fx('cloud', { x: c.cx, y: c.cy, hgt: 46, w: 44, c: P.dark, c2: '#4a3a6a', dur: 0.7 });
  },
  beat: function (c) {
    var x = c.cx, y = c.cy;
    c.hits(function (hx, hy, k) { c.fx('column', { x: hx, y: hy, w: 2, h: 42, c: P.deep, c2: P.violet, a: 0.6, d: k * 0.02, dur: 0.28 }); c.burst(hx, hy, DARK, 3, { spd: 22, grav: 50, life: 0.35 }); }, 6);
    c.fx('shock', { x: x, y: y, r: 36, c: P.violet, c2: P.lilac, w: 1, thin: 1, dur: 0.45 });
    c.light(x, y, 26, P.violet, 0.5, 0.35).shake(0.1).sfx('dark');
  },
  zone: function (c, e) { clock(c); count(c, 3); },
  zoneTick: function (c) { if (c.i < 3) { clock(c); count(c, 3 - c.i); } c.hits(function (x, y, k) { if (k < 4) c.ring(x, y, 8, P.violet, { inv: true, dur: 0.35 }); }, 6); },
  zoneEnd: function (c) {
    var x = c.cx, y = c.cy;
    rim(c, function (tx, ty, k) { c.fx('sha_veil', { x: tx, y: ty, h: 36, w: 13, drop: 0.3, a: 0.6, d: k * 0.015, dur: 0.6 }); });
    c.fx('sha_skull', { x: x, y: y, hgt: 22, s: 3, a: 0.85, jaw: 1, dur: 0.6 });
    c.fx('shock', { x: x, y: y, r: 38, c: P.violet, c2: P.lilac, w: 3, dur: 0.45 }); c.fx('crack', { x: x, y: y, r: 22, n: 7, c: P.violet, dur: 2.4 });
    c.hits(function (hx, hy) { c.shape({ k: 'impact', x: hx, y: hy, dur: 0.24, c: P.lilac, r: 9 }); c.burst(hx, hy, DARK, 4, { spd: 34, life: 0.35 }); }, 6);
    c.burst(x, y, BONE, 10, { spd: 50, up: 10, life: 0.4, spread: 20 });
    c.light(x, y, 28, P.violet, 0.6, 0.4).shake(0.22).stop(0.05).flash(P.violet, 0.06).wash(P.deep, 0.05, 0.6).boom('sha_doom');
  } });


function moonUp(c, grand) {
  var T = c.S.beats[0];
  c.own = owned(c);
  c.dim(T + 0.7).wash(P.ink, grand ? 0.1 : 0.08, T + 0.9).castPose(P.violet).pose('rise', T, 3).ghost(0, 0, P.violet, 0.5, 0.4).sfx('sha_toll');
  c.fx('sha_moon', { x: c.ux, y: c.uy, hgt: 60, r: grand ? 11 : 9, full: grand ? 1 : 0, dur: T + (grand ? 1.5 : 1.1) });
  c.fx('sigil', { x: c.ux, y: c.uy, r: 13, c: P.violet, c2: P.bone, sides: 5, skip: 2, dur: T + 0.3, spin: -1 });
  c.at(T * 0.5, function () { c.fx('column', { x: c.ux, y: c.uy, w: 2, h: 56, c: P.lilac, c2: P.white, a: 0.3, dur: T * 0.5 + 0.1 }); });      // 달빛이 쓰는 이에게 먼저 닿는다
}
function moonRise(c, grand) {
  var x = c.ux, y = c.uy;
  c.fx('shock', { x: x, y: y, r: grand ? 40 : 34, c: P.violet, c2: P.lilac, w: 3, dur: 0.5 });
  c.streak(grand ? 12 : 6, 1.5708, P.lilac, 0.6, 0.22);
  c.shake(grand ? 0.4 : 0.26).stop(grand ? 0.08 : 0.05).flash(P.lilac, grand ? 0.1 : 0.07).boom('sha_grave');
  if (grand) { c.fx('shock', { x: x, y: y, r: 56, c: P.white, w: 1, thin: 1, dur: 0.7, d: 0.14 }); c.fx('stain', { x: x, y: y, r: 30, c: P.ink, a: 0.35, c2: P.violet, n: 12, dur: 3.5 }); }
  c.at(0.03, function () {
    risen(c, function (sx, sy, k) {
      var d = k * (grand ? 0.07 : 0.09);
      c.fx('column', { x: sx, y: sy, w: 4, h: 72, c: P.lilac, c2: P.white, a: 0.5, d: d, dur: 0.45 });      // 달빛 줄기
      c.at(d, function () { grave(c, sx, sy, true, k % 2 ? -5 : 5); c.burst(sx, sy - 0.3, BONE, grand ? 6 : 5, { spd: 32, up: 14, life: 0.4 }); c.light(sx, sy, 22, P.lilac, 0.5, 0.45); if (k === 0) c.sfx('sha_grave'); });
      if (grand) c.at(d + 0.45, function () { c.fx('sha_skull', { x: sx, y: sy, hgt: 20, up: 6, a: 0.8, c2: P.green, dur: 0.6 }); });      // 일어선 이마다 넋의 얼굴이 스친다
    }, grand ? 5 : 3);
    if (grand) c.fx('emit', { x: x, y: y, sp: 5, rate: 14, n: 1, dur: 1.4, cols: DARK, o: { up: 22, grav: -12, spd: 5, life: 0.9 } });
  });
}
X.reg('u_newmoon', { cast: function (c) { moonUp(c, false); }, beat: function (c) { moonRise(c, false); } });
X.reg('ux_newmoon', { cast: function (c) { moonUp(c, true); }, beat: function (c) { moonRise(c, true); } });


function veilUp(c, grand) {
  var T = c.S.beats[0], h = grand ? 42 : 36;
  c.dim(grand ? 1.3 : 1.0).wash(P.deep, grand ? 0.1 : 0.07, 1.2).castPose(P.violet).pose('rise', 0.6, 2.5).ghost(0, 0, P.violet, 0.4, 0.4).sfx('sha_toll');
  c.fx('sigil', { x: c.cx, y: c.cy, r: 36, c: P.violet, c2: P.lilac, sides: grand ? 8 : 0, skip: 3, runes: 8, dur: T + 0.7, spin: 0.7 });
  rim(c, function (tx, ty, k) { c.fx('sha_veil', { x: tx, y: ty, h: h, w: 13, drop: T / (T + 0.6), a: 0.55, dur: T + 0.6 }); });      // 둘레에 천이 떨어져 닫힌다 (자락은 자리가 깔릴 때 걸린다)
}
function veilHit(c, grand) {
  var x = c.cx, y = c.cy;
  c.fx('shock', { x: x, y: y, r: 38, c: P.violet, c2: P.lilac, w: 3, dur: 0.45 });
  c.hits(function (hx, hy) { c.ring(hx, hy, 10, P.violet, { inv: true, dur: 0.3 }); c.burst(hx, hy, PLAGUE, 3, { up: 14, grav: -8, spd: 10, life: 0.5 }); }, 6);
  c.burst(x, y, DARK, grand ? 20 : 14, { spd: 50, grav: 30, life: 0.5, spread: 24 });
  c.fx('stain', { x: x, y: y, r: 30, c: P.ink, a: 0.25, c2: P.violet, n: 10, dur: c.S.zone.dur + 0.4 });
  c.light(x, y, 36, P.violet, 0.65, 0.5).shake(grand ? 0.36 : 0.26).stop(grand ? 0.07 : 0.06).flash(P.violet, grand ? 0.09 : 0.07).boom('sha_doom');
  if (grand) { c.fx('shock', { x: x, y: y, r: 54, c: P.lilac, w: 1, thin: 1, dur: 0.7, d: 0.12 }); c.streak(8, 1.5708, P.violet, 0.5, 0.2); }
}
function veilHang(c, e, grand) { rim(c, function (tx, ty) { c.fx('sha_veil', { x: tx, y: ty, h: grand ? 42 : 36, w: 13, drop: 0.001, hold: 0.3 / e.dur, back: 0.3 / e.dur, val: 9, a: 0.55, zid: e.zid, dur: e.dur }); }); }      // 자락만 위에 걸려 남는다 — 자리가 서 있는 동안
function veilTick(c, grand) {
  c.hits(function (x, y, k) {
    c.burst(x, y - 0.6, DARK, 2, { up: -10, grav: 26, spd: 5, life: 0.5 });      // 가라앉는 숨
    if (grand && k < 3) c.fx('sha_grave', { x: x, y: y, r: 5, h: 8, lean: k % 2 ? -5 : 5, dur: 0.7 });
  }, 6);
  c.fx('shock', { x: c.cx, y: c.cy, r0: 36, r: 8, c: P.violet, w: 1, thin: 1, dur: 0.6 });      // 안으로 조여 드는 고리
  c.sfx('curse');
}
function veilEnd(c, grand) {
  var x = c.cx, y = c.cy;
  rim(c, function (tx, ty, k) { c.fx('sha_veil', { x: tx, y: ty, h: grand ? 42 : 36, w: 13, drop: 0.3, a: 0.6, d: k * 0.015, dur: 0.6 }); });
  c.ring(x, y, 38, P.violet, { inv: true, w: 2, dur: 0.4 });
  c.hits(function (hx, hy) { c.shape({ k: 'impact', x: hx, y: hy, dur: 0.24, c: P.lilac, r: 8 }); c.burst(hx, hy, DARK, 3, { spd: 30, life: 0.35 }); }, 6);
  c.light(x, y, 28, P.violet, 0.55, 0.4).shake(0.2).flash(P.violet, 0.05).boom('sha_doom');
  if (grand) { c.fx('sha_skull', { x: x, y: y, hgt: 22, s: 3, a: 0.85, jaw: 1, c2: P.green, dur: 0.6 }); c.fx('shock', { x: x, y: y, r: 44, c: P.lilac, w: 2, dur: 0.5 }); c.wash(P.deep, 0.05, 0.6); }
}
X.reg('u_violet', { cast: function (c) { veilUp(c, false); }, beat: function (c) { veilHit(c, false); }, zone: function (c, e) { veilHang(c, e, false); }, zoneTick: function (c) { veilTick(c, false); }, zoneEnd: function (c) { veilEnd(c, false); } });
X.reg('ux_violet', { cast: function (c) { veilUp(c, true); }, beat: function (c) { veilHit(c, true); }, zone: function (c, e) { veilHang(c, e, true); }, zoneTick: function (c) { veilTick(c, true); }, zoneEnd: function (c) { veilEnd(c, true); } });


function supperUp(c, grand) {
  var B = c.S.beats, T = B[B.length - 1], x = c.ux, y = c.uy;
  c.dim(T + 0.5).wash(P.ink, grand ? 0.08 : 0.06, T + 0.3).castPose(P.violet).pose('rise', T, 3).ghost(0, 0, P.violet, 0.5, 0.4).sfx('dark');
  c.fx('sigil', { x: x, y: y, r: 36, c: P.bone, c2: P.rose, sides: 0, runes: 8, dur: T + 0.6, spin: 0.5 });
  if (grand) c.fx('sigil', { x: x, y: y, r: 45, c: P.violet, c2: P.lilac, sides: 8, skip: 3, dur: T + 0.6, spin: -0.4 });
  c.who(false, function (ex, ey, k) { c.fx('sha_thread', { x0: ex, y0: ey, x1: x, y1: y - 0.5, grow: 0.2, beads: 2, sag: 4, speed: T * 2.2, c: P.violet, bead: P.life, sd: k * 13, dur: T + 0.3 }); }, 6);
}
function supper(c, i, last, grand) {
  var x = c.ux, y = c.uy;
  c.hits(function (hx, hy, k) { if (k < 4) c.ring(hx, hy, 9 + i, P.violet, { inv: true, dur: 0.3 }); c.burst(hx, hy, DARK, 2 + (last ? 1 : 0), { spd: 22, life: 0.3 }); }, 6);
  c.light(x, y - 0.5, 20, P.life, 0.4, 0.3);
  if (!last) { c.pose('sink', 0.25, 2).shake(0.1 + i * 0.05).sfx('sha_sip'); return; }
  c.hits(function (hx, hy, k) { c.fx('orb', { x: hx, y: hy - 0.3, x1: x, y1: y - 0.6, h: 5, s: 3, c: P.bone, c2: P.violet, d: k * 0.015, dur: 0.22, tr: 3 }); }, 6);      // 넋이 모여든다
  c.fx('shock', { x: x, y: y, r: 38, c: P.violet, c2: P.lilac, w: 3, dur: 0.5 }); c.fx('stain', { x: x, y: y, r: 28, c: P.ink, a: 0.3, c2: P.violet, n: 10, dur: 3 });
  c.at(0.22, function () {
    c.fx('column', { x: x, y: y, w: grand ? 7 : 5, h: grand ? 70 : 54, c: P.life, c2: P.white, a: 0.5, dur: 0.4 }); c.ring(x, y, 14, P.life, { rise: true, w: 2, dur: 0.6 });
    c.burst(x, y - 0.3, LIFE, grand ? 22 : 16, { up: 30, grav: -18, spd: 14, life: 0.7, spread: 16 }); c.light(x, y, 36, P.life, 0.6, 0.5);
  });
  c.shake(grand ? 0.4 : 0.28).stop(grand ? 0.08 : 0.06).flash(P.violet, grand ? 0.09 : 0.07).wash(P.deep, grand ? 0.09 : 0.07, 0.9).boom('sha_soul');
  if (grand) {
    c.fx('sha_skull', { x: x, y: y, hgt: 30, s: 2, jaw: 1, c2: P.green, dur: 0.9 });
    c.fx('shock', { x: x, y: y, r: 54, c: P.white, w: 1, thin: 1, dur: 0.7, d: 0.12 });
    c.fx('emit', { x: x, y: y - 0.3, sp: 3, rate: 14, n: 1, dur: 1.3, cols: LIFE, o: { up: 26, grav: -14, spd: 5, life: 0.9 } });
    c.streak(8, -1.5708, P.life, 0.6, 0.2);
  }
}
X.reg('u_supper', { cast: function (c) { supperUp(c, false); }, beat: function (c, i, last) { supper(c, i, last, false); } });
X.reg('ux_supper', { cast: function (c) { supperUp(c, true); }, beat: function (c, i, last) { supper(c, i, last, true); } });
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx; if (!X) return;



(function (S) { var e = S && S.eff && S.eff[0]; if (e && e.t === 'dmg' && !e.vs) { e.vs = 'slow'; e.vx = 1.25; } })(DS.SKILLS.bb_slam);


['u_silent', 'ux_silent'].forEach(function (id) { X.def(id, { beats: [0.28] }); });
['u_show', 'ux_show'].forEach(function (id) { X.def(id, { beats: [0.22] }); });

if (!(DS.View && DS.View.prototype)) return;
var P = X.PAL.pk = { white: '#ffffff', plain: '#e8e2d0', warm: '#ffb35a', amber: '#ffd27a', green: '#9ef08a', mint: '#d6ffb0', red: '#ff6a5a', rose: '#ffd0c0', ink: '#2b2440', pale: '#cdd5e3', leaf: '#b6f5a0', gold: '#f6cf57' };


function steady(c, g) {
  var x = c.ux, y = c.uy, col = g ? P.gold : P.plain;
  c.pose('sink', 0.35, 2).castPose(col).boom('shieldUp');
  c.fx('sigil', { x: x, y: y, r: g ? 15 : 12, c: col, c2: P.white, sides: 0, spin: 0.6, dur: 1.0 });
  c.ring(x, y, 10, col, { rise: true, dur: 0.5 }).ring(x, y, 14, P.white, { rise: true, dur: 0.55, d: 0.18 });
  c.at(0.3, function () {
    c.pose('rise', 0.3, 2).burst(x, y, [col, P.white], g ? 12 : 8, { up: 26, grav: -18, spd: 8, life: 0.7, spread: 10 }).light(x, y, 26, col, 0.6, 0.5);
    if (g) c.ring(x, y, 20, P.gold, { w: 2, dur: 0.5 }).flash(P.gold, 0.04);
  });
}

function rally(c, g) {
  var x = c.ux, y = c.uy;
  c.pose('hop', 0.3, 4).boom('shout');
  c.fx('shock', { x: x, y: y, r: g ? 40 : 32, c: P.warm, c2: P.amber, w: 2, dur: 0.5 });
  c.ring(x, y, 12, P.amber, { dur: 0.35 }).light(x, y, 28, P.warm, 0.55, 0.45);
  c.at(0.14, function () {
    c.who(true, function (ax, ay, k) {
      if (!c.lite && (ax !== x || ay !== y)) c.line(x, y - 0.2, ax, ay - 0.2, P.amber, { dur: 0.18 });
      c.ring(ax, ay, 8, P.warm, { rise: true, dur: 0.4, d: k * 0.03 }).burst(ax, ay - 0.3, [P.amber, P.white], 3, { up: 22, grav: -12, spd: 5, life: 0.55 });
    }, g ? 10 : 8);
    if (g) c.ring(x, y, 24, P.gold, { w: 2, dur: 0.5, d: 0.1 });
  });
}

function live(c, g) {
  var x = c.ux, y = c.uy;
  c.pose('shake', 0.22, 2).sfx('ward');
  c.at(0.2, function () {
    c.pose('sink', 0.4, 3).boom('heal');
    c.fx('dome', { x: x, y: y, r: g ? 15 : 12, c: P.green, c2: P.mint, dur: 1.0 });
    c.ring(x, y, 9, P.green, { rise: true, dur: 0.5 }).ring(x, y, 12, P.mint, { rise: true, dur: 0.55, d: 0.15 });
    c.burst(x, y, [P.green, P.mint, P.white], g ? 14 : 9, { up: 30, grav: -22, spd: 7, life: 0.8, spread: 9 }).light(x, y, 24, P.green, 0.55, 0.6);
    if (g) c.fx('shield', { x: x, y: y - 0.85, s: 0.7, rise: 1, c: P.green, c2: P.gold, dur: 0.7 });
  });
}

function showUp(c) { c.pose('spin', 0.3, 2).sfx('swoosh'); }
function showHit(c, g) {
  var x = c.ux, y = c.uy, i;
  for (i = 0; i < 4; i++) c.shape({ k: 'slash', x: x + Math.cos(i * 1.5708) * 0.8, y: y + Math.sin(i * 1.5708) * 0.8, a: i * 1.5708 + 1.2, s: i % 2 ? 1 : -1, dur: 0.22, c: g ? P.gold : P.amber, big: true });
  c.fx('shock', { x: x, y: y, r: g ? 30 : 24, c: P.amber, c2: P.white, w: 2, dur: 0.35 });
  c.hits(function (hx, hy) { c.shape({ k: 'impact', x: hx, y: hy, dur: 0.22, c: P.white, r: 7 }).burst(hx, hy, [P.amber, P.white], 4, { spd: 34, life: 0.3 }); }, 8);
  c.shake(g ? 0.3 : 0.22).stop(0.05).flash(P.amber, 0.05).light(x, y, 30, P.amber, 0.6, 0.3).boom('whirl');
  c.at(0.22, function () { c.ring(x, y, g ? 44 : 30, P.red, { w: 2, dur: 0.45 }).ring(x, y, g ? 30 : 20, P.rose, { dur: 0.4, d: 0.08 }); });
}

function silentUp(c) { c.dim(0.6).pose('back', 0.28, 3); }
function silentHit(c, g) {
  var x = c.cx, y = c.cy;
  c.lunge().line(c.ux, c.uy - 0.1, x, y - 0.1, P.white, { dur: 0.16, w: g ? 2 : 1 });
  c.shape({ k: 'thrust', x: x, y: y, a: c.ang, dur: 0.2, c: P.white }).shape({ k: 'impact', x: x, y: y, dur: 0.24, c: g ? P.gold : P.pale, r: g ? 10 : 8 });
  c.burst(x, y, [P.white, P.pale], g ? 9 : 6, { spd: 44, life: 0.3 }).ring(x, y, 9, P.pale, { dur: 0.25 });
  c.stop(0.07).shake(0.16).light(x, y, 18, P.white, 0.6, 0.2).sfx('slash');
  if (g) c.at(0.12, function () { c.ring(x, y, 14, P.gold, { inv: true, dur: 0.3 }); });
}

function cover(c, g) {
  var x = c.ux, y = c.uy;
  c.pose('rise', 0.35, 2).castPose(P.leaf).boom('heal');
  c.fx('shock', { x: x, y: y, r: g ? 38 : 32, c: P.leaf, c2: P.white, dur: 0.6 });
  c.who(true, function (ax, ay, k) {
    c.fx('shield', { x: ax, y: ay - 0.85, s: 0.55, rise: 1, c: P.leaf, c2: g ? P.gold : P.white, d: k * 0.04, dur: 0.7 });
    c.burst(ax, ay - 0.2, [P.leaf, P.white], 3, { up: 24, grav: -16, spd: 4, life: 0.6 });
  }, g ? 10 : 8);
  c.light(x, y, 28, P.leaf, 0.5, 0.5).sfx('ward');
}
X.reg('u_steady', { cast: function (c) { steady(c, false); } });
X.reg('ux_steady', { cast: function (c) { steady(c, true); } });
X.reg('u_rally', { cast: function (c) { rally(c, false); } });
X.reg('ux_rally', { cast: function (c) { rally(c, true); } });
X.reg('u_live', { cast: function (c) { live(c, false); } });
X.reg('ux_live', { cast: function (c) { live(c, true); } });
X.reg('u_show', { cast: showUp, beat: function (c) { showHit(c, false); } });
X.reg('ux_show', { cast: showUp, beat: function (c) { showHit(c, true); } });
X.reg('u_silent', { cast: silentUp, beat: function (c) { silentHit(c, false); } });
X.reg('ux_silent', { cast: silentUp, beat: function (c) { silentHit(c, true); } });
X.reg('u_cover', { cast: function (c) { cover(c, false); } });
X.reg('ux_cover', { cast: function (c) { cover(c, true); } });
})();








var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var VP = DS.View && DS.View.prototype, X = DS.skfx; if (!VP) return;
var FXC = (DS.VX && DS.VX.FXC) || {};
var STC = { poison: '#9ccc3c', slow: '#9fe8ec', burn: '#ff9a3c', mark: '#ff6a5a', wet: '#6fb0e6' };
var BFC = { atk: '#ff6a7a', def: '#62b0ee', quick: '#f6cf57', ctr: '#ffb35a', shd: '#d6ecff' };
var FB = DS.fb214 = { stat: { gauge: 0, weak: 0, shd: 0, resist: 0, full: 0, cut: 0, kill: 0, merge: 0, skip: 0, tell: 0, pips: 0, cleanse: 0, end: 0, drop: 0 } };      // 시험이 읽는다 (tools/t_sk214.js)
var ST = FB.stat;


if (X && X.sound) {
  X.sound('gaugeCut', function (tone, noise) { tone(660, 330, 0.08, 'square', 0.05); noise(0.05, 0.06, 1800, 1.5); }, 2.4);
  X.sound('weakPop', function (tone) { tone(784, 1175, 0.07, 'triangle', 0.06); tone(1175, 1568, 0.06, 'triangle', 0.05, 0.05); }, 2.6);
  X.sound('shdBreak', function (tone, noise) { noise(0.08, 0.14, 3600, 1.6); noise(0.06, 0.08, 2200, 1.2, 0.05); tone(1320, 880, 0.09, 'triangle', 0.04); }, 2.8);
  X.sound('castCut', function (tone, noise) { tone(520, 260, 0.1, 'square', 0.05); noise(0.06, 0.08, 1200, 1.2, 0.02); }, 2.4);
  X.sound('killOk', function (tone) { tone(880, 1320, 0.06, 'triangle', 0.05); tone(1320, 1760, 0.08, 'sine', 0.04, 0.05); }, 2.2);
  X.sound('tellTick', function (tone) { tone(440, 440, 0.05, 'square', 0.04); }, 2.2);
  X.sound('darkWave', function (tone, noise) { tone(110, 55, 0.3, 'sawtooth', 0.07); noise(0.25, 0.08, 300, 0.8); }, 1.6);
  X.sound('warnBig', function (tone) { tone(440, 440, 0.12, 'square', 0.07); tone(440, 440, 0.12, 'square', 0.07, 0.18); }, 1.4);
}


function note(V, ux, uy, text, col, o, pri) {
  var fx = ux * 16 + 8, fy = uy * 16 - 2, n = 0, i, q;
  for (i = 0; i < V.floats.length; i++) { q = V.floats[i]; if (q.num || q.call || q.leg || q.t > q.life * 0.7) continue; if (Math.abs(q.x - fx) < 12 && q.y < fy + 6 && q.y > fy - 60) n++; }
  if (n >= 3 && !pri) { ST.drop++; return null; }
  if (n >= 2) o.small = true;
  if (n) o.delay = (o.delay || 0) + Math.min(n, 3) * 0.1;
  return V.float(ux, uy, text, col, o);
}
FB.note = note;

VP.fb = function (e, v, u, on, ux, uy, sim) {
  if (!v || !u || !on) return;
  var now = this.time, lite = !!this.lite;
  switch (e.t) {
    case 'gauge':
      if (e.v < 0) {
        v.gFlash = 0.14;
        if (now - (v.ggT == null ? -9 : v.ggT) < 0.6) return;      // 자리(남는 기술)가 초마다 깎을 때 글자가 쌓이지 않게
        v.ggT = now; ST.gauge++;
        this.rings.push({ x: v.x, y: v.y, t: 0, dur: 0.25, c: '#f6cf57', r: 9, inv: true });
        if (u.role === 'boss' || u.role === 'cmd' || (e.by && e.by === this.sel)) {      // 글자는 보스 · 가주 · 내가 고른 가주가 깎았을 때만
          note(this, ux, uy, '게이지 −' + (-e.v), u.side === 'ally' ? '#ffb0bc' : '#f6cf57', { dy: -10, life: 0.7, s: 1 }, u.role === 'boss' || (e.by && e.by === this.sel) ? 1 : 0);
          this.sfx('gaugeCut');
        }
      } else {
        if (now - (v.ggU == null ? -9 : v.ggU) < 1) return;
        v.ggU = now; v.gFlash = 0.14; ST.gauge++;
        if (!lite) this.rings.push({ x: v.x, y: v.y, t: 0, dur: 0.3, c: '#f6cf57', r: 7, rise: true });
      }
      return;
    case 'resist':      // 보스 · 큰 몸은 밀리지도 끌리지도 않는다: 기술이 고장 난 것이 아니라고 알린다
      if (e.k !== 'knock' && e.k !== 'pull') return;
      if (now - (v.rsT == null ? -99 : v.rsT) < 4) return;
      v.rsT = now; ST.resist++;
      note(this, ux, uy, e.k === 'pull' ? '안 끌림' : '안 밀림', '#c9cfdb', { dy: -10, life: 0.7, s: 1 }, 0);
      return;
    case 'healFull':
      ST.full++;
      note(this, ux, uy, '가득', '#8fd98a', { dy: -8, life: 0.6, s: 1 }, 0);
      return;
    case 'cleanse':      // 상태 이상이 풀렸다 (어느 편이든)
      if (now - (v.clT == null ? -9 : v.clT) < 1) return;
      v.clT = now; ST.cleanse++;
      this.rings.push({ x: v.x, y: v.y, t: 0, dur: 0.35, c: '#ffffff', r: 9, rise: true });
      if (u.role === 'cmd' || u.role === 'boss') note(this, ux, uy, '풀림', '#e6f6ff', { dy: -8, life: 0.7, s: 1 }, 1);
      return;
    case 'statusEnd': case 'buffEnd':      // 끝났다: 가주와 보스만, 옅은 고리 하나 (글자 · 소리 없이)
      if (lite || this.calmN || !(u.role === 'cmd' || u.role === 'boss')) return;
      if (e.t === 'buffEnd' && e.s === 'shd' && now - (v.sbT == null ? -9 : v.sbT) < 0.3) return;      // 깨진 보호막은 깨짐 연출이 이미 말했다
      if (now - (v.enT == null ? -9 : v.enT) < 0.5) return;
      v.enT = now; ST.end++;
      this.rings.push({ x: v.x, y: v.y, t: 0, dur: 0.3, c: (e.t === 'statusEnd' ? STC[e.s] : BFC[e.s]) || '#cdd5e3', r: 8, rise: true });
      return;
  }
};

VP.fbWeak = function (e, v, u, ux, uy) {
  var now = this.time, ks = String(e.k || '').split('|'), c = '#ffd75e', i;
  v.wkHit = now;
  if (now - (v.wkT == null ? -9 : v.wkT) < 1.2) return;
  v.wkT = now; ST.weak++;
  for (i = 0; i < ks.length; i++) if (STC[ks[i]] && u.st && u.st[ks[i]]) { c = STC[ks[i]]; break; }
  note(this, ux, uy, '약점', '#ffd75e', { dy: -14, life: 0.7 }, 1);
  this.rings.push({ x: v.x, y: v.y, t: 0, dur: 0.22, c: c, r: 11 });
  if (!this.lite && !this.calmN) this.shape({ k: 'impact', x: v.x, y: v.y, dur: 0.22, c: c, r: u.big ? 9 : 6 });
  this.sfx('weakPop');
};

VP.fbShdBreak = function (v, u, ux, uy) {
  v.sbT = this.time; v.barFlash = Math.max(v.barFlash || 0, 0.1); ST.shd++;
  this.rings.push({ x: v.x, y: v.y, t: 0, dur: 0.3, c: '#d6ecff', r: 13 });
  if (!this.calmN) this.burst(v.x, v.y, ['#d6ecff', '#ffffff', '#9fd0ff'], this.lite ? 4 : 9, { spd: 46, up: 18, life: 0.35 });
  if (u.role === 'cmd' || u.role === 'boss') { note(this, ux, uy, '보호막 깨짐', '#bfe8ff', { dy: -12, life: 0.8, s: 1 }, 1); this.sfx('shdBreak'); }
};

VP.fbCut = function (T, sim) {
  if (!T || !T.uid) return;
  var cu = sim && sim.byId ? sim.byId[T.uid] : null, cv = this.vu[T.uid], n = 0, i, p;
  if (!cu || !cv || !cu.dead || cu.side !== 'enemy' || !this.onScreen(cu.x, cu.y)) return;      // 격노로 스스로 거둔 시전은 알리지 않는다
  ST.cut++;
  note(this, cv.x, cv.y, '끊었다!', '#9fe8ec', { dy: -12, life: 0.9 }, 1);
  this.sfx('castCut');
  if (this.lite || this.calmN) return;
  for (i = 0; i < (T.tiles || []).length && n < 6; i += Math.max(1, Math.floor(T.tiles.length / 6))) { p = T.tiles[i]; if (!this.onScreen(p[0], p[1])) continue; this.rings.push({ x: p[0], y: p[1], t: 0, dur: 0.25, c: '#9fe8ec', r: 8, inv: true }); n++; }
};

VP.fbKill = function (e, v, u, sim) {
  if (!e.by || u.side !== 'enemy') return;
  var k = sim && sim.byId ? sim.byId[e.by] : null; if (!k || k.side !== 'ally' || k.role !== 'cmd' || !(e.by === this.sel || !k.auto)) return;
  var ls = this.lastSk && this.lastSk[e.by], bySkill = !!(ls && this.time - ls.t < 1.5);
  ST.kill++;
  this.burst(v.x, v.y, ['#ffe9a8', '#ffffff'], this.lite ? 2 : 5, { spd: 40, up: 22, life: 0.45 });
  if (!this.lite) this.rings.push({ x: v.x, y: v.y, t: 0, dur: 0.3, c: '#ffe9a8', r: 10, rise: true });
  if (bySkill && !this.calmN && u.role !== 'boss') this.hitStop(0.03);
  this.sfx('killOk');
};

VP.fbStatus = function (e, v, u) {
  var now = this.time, T = v.stT || (v.stT = {}), A = this.stAgg || (this.stAgg = {}), a = A[e.s];
  if (e.re && T[e.s] != null && now - T[e.s] < 4) { ST.skip++; return true; }
  T[e.s] = now;
  if (a && a.side === u.side && now - a.t < 0.12 && this.floats.indexOf(a.f) >= 0) { a.n++; a.f.text = a.name + ' x' + a.n; ST.merge++; return true; }
  return false;
};
VP.fbStNew = function (e, u, f, name) { (this.stAgg || (this.stAgg = {}))[e.s] = { t: this.time, f: f, n: 1, name: name, side: u.side }; };




var PIP = { slow: ['xxxxx', 'xxxxx', '.xxx.', '.xxx.', '..x..'], burn: ['..x..', '.xxx.', '.xxx.', 'xxxxx', 'xxxxx'], wet: ['..x..', '..x..', 'xxxxx', '..x..', '..x..'], poison: ['xxxxx', 'x...x', 'x...x', 'x...x', 'xxxxx'], mark: ['x...x', '.x.x.', '..x..', '.x.x.', 'x...x'] };
var PIDX = { slow: 0, burn: 1, wet: 2, poison: 3, mark: 4 }, atlas = null, PW = 7;
function pipAtlas() {
  if (atlas) return atlas;
  var c = document.createElement('canvas'), g, k, r, q; c.width = PW * 5; c.height = PW; g = c.getContext('2d');
  for (k in PIDX) {
    g.fillStyle = 'rgba(16,13,24,.9)'; g.fillRect(PIDX[k] * PW, 0, PW, PW);
    g.fillStyle = STC[k];
    for (r = 0; r < 5; r++) for (q = 0; q < 5; q++) if (PIP[k][r].charAt(q) === 'x') g.fillRect(PIDX[k] * PW + 1 + q, 1 + r, 1, 1);
  }
  return (atlas = c);
}
FB.pipShape = PIP;
VP.fbPips = function (g, u, v, x0, top, w, t) {
  var n = 0, x = x0 - 1, k, b, i, A;
  if (v.gFlash > 0) { v.gFlash -= 1 / 60; g.fillStyle = '#ffffff'; g.fillRect(x0, top + 2, w, 1); }      // 게이지가 깎이거나 찬 순간: 게이지 줄이 한 번 하얗게
  for (k in u.st) {
    i = PIDX[k];
    if (i == null) { g.fillStyle = '#9fe8ec'; g.fillRect(x + 2, top - 6, 3, 3); }
    else { A = A || pipAtlas(); g.drawImage(A, i * PW, 0, PW, PW, x, top - 8, PW, PW); }
    x += PW; n++;
    if ((k === 'burn' || k === 'poison') && !this.lite && !this.calmN && t - (v.stP || 0) > 0.9) {      // 타거나 중독된 몸에서 알갱이 하나 (한 프레임에 셋까지)
      if (this._spT !== t) { this._spT = t; this._spN = 0; }
      if (this._spN < 3) { this._spN++; v.stP = t + Math.random() * 0.4; this.burst(v.x, v.y - 0.2, [STC[k]], 1, { up: 14, grav: -8, spd: 5, life: 0.5, spread: 6 }); }
    }
  }
  if (n) x += 1;
  for (k in u.buffs) { b = u.buffs[k]; g.fillStyle = b.p < 0 ? '#b181e6' : BFC[k] || '#f6cf57'; g.fillRect(x, top - 4, 2, 2); if (b.p < 0) g.fillRect(x, top - 2, 2, 1); x += 3; n++; }      // 깎인 능력치는 보랏빛에 한 줄 더 (아래로 처진 모양)
  if (u.hate && u.hateT > (this.sim ? this.sim.t : 0) && u.side === 'enemy') { g.fillStyle = '#ff8a5a'; g.fillRect(x0 + w + 1, top - 1, 3, 2); g.fillRect(x0 + w + 2, top + 1, 1, 1); }      // 도발당한 적: 막대 오른쪽의 작은 방패
  if (n) ST.pips++;
  return n;
};

function tellList(sk) {
  var out = [], i, id, S, j, e, dmg, deb, wide;
  for (i = 0; i < sk.length; i++) {
    id = typeof sk[i] === 'string' ? sk[i] : sk[i] && sk[i][0]; S = id && DS.SKILLS[id];
    if (!S || S.cast || S.fall || !S.eff || S.side === 'ally') continue;
    dmg = deb = false; wide = (S.area && S.area !== 'single') || S.tg === 'dir' || S.tg === 'self' || S.tg === 'multi' || !!S.leap;
    for (j = 0; j < S.eff.length; j++) { e = S.eff[j]; if (e.to === 'self' || e.to === 'ally') continue; if (e.t === 'dmg') dmg = true; else if (e.t === 'status' || e.t === 'pull' || e.t === 'knock' || (e.t === 'gauge' && e.v < 0) || (e.t === 'buff' && e.p < 0)) deb = true; }
    if (deb || (dmg && wide)) out.push({ id: id, tick: S.tick || 40, c: (FXC[S.fx] || ['#ffb0bc'])[0] });      // 한 명을 그냥 세게 치는 기술은 알리지 않는다 (거의 모든 적이 늘 켜져 있게 된다)
  }
  return out;
}
FB.tellList = tellList;
VP.fbTell = function (g, u, v, px, py, w, h, t) {
  if (u.side !== 'enemy' || !u.aggro || !u.skills || !u.skills.length) return;
  var L = v.tlL, i, S, hit = null;
  if (!L || v.tlK !== u.skills) { v.tlK = u.skills; L = v.tlL = tellList(u.skills); }
  for (i = 0; i < L.length; i++) { S = L[i]; if (u.gauge >= S.tick - 12 && !(u.cd && u.cd[S.id] > 0)) { hit = S; break; } }
  if (!hit) { v.tlOn = 0; return; }
  if (!v.tlOn) { v.tlOn = 1; ST.tell++; if (u.role === 'boss') this.sfx('tellTick'); }

  var p = this.lite || this.calmN ? 0 : (Math.sin(t * 9 + v.bob) > 0 ? 1 : 0), cy = Math.round(py + h / 2), a = px - 5 + p, b = px + w + 4 - p, i2;
  g.globalAlpha = 0.95; g.fillStyle = '#14101e';
  for (i2 = 0; i2 < 5; i2++) { g.fillRect(a - 1 + i2, cy - 4 + i2, 2, 9 - i2 * 2); g.fillRect(b - i2, cy - 4 + i2, 2, 9 - i2 * 2); }
  g.fillStyle = hit.c;
  for (i2 = 0; i2 < 4; i2++) { g.fillRect(a + i2, cy - 3 + i2, 1, 7 - i2 * 2); g.fillRect(b - i2, cy - 3 + i2, 1, 7 - i2 * 2); }
  g.globalAlpha = 1;
};

VP.fbHear = function (tiles, from) {
  var i, n;
  if (from && this.onScreen(from[0], from[1])) return true;
  if (!tiles || !tiles.length) return !from;
  for (i = 0, n = Math.min(tiles.length, 40); i < n; i++) if (tiles[i] && this.onScreen(tiles[i][0], tiles[i][1])) return true;
  return false;
};

var BIGS = { dark: 'darkWave', fire: 'fireRoar', quake: 'quakeHit', thunder: 'thunderBig', frost: 'freeze' };
VP.fbSnd = function (name, tiles, base) { return tiles && tiles.length >= 9 && BIGS[name] && DS.Audio && DS.Audio.has && DS.Audio.has(BIGS[name]) ? BIGS[name] : base; };
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, tau = Math.PI * 2;
if (!X || !DS.View) return;

var paths = {};
function ink(g, d, color, width, fill) {
  var p = paths[d] || (paths[d] = new Path2D(d));
  g.lineWidth = width + 1.55; g.strokeStyle = '#1a1835b8'; g.stroke(p);
  if (fill) { g.fillStyle = fill; g.fill(p); }
  g.lineWidth = width; g.strokeStyle = color; g.stroke(p);
  if (width > 1.5) { g.lineWidth = 0.62; g.strokeStyle = '#fffde8'; g.stroke(p); }
}
function pair(g, fn) {
  for (var i = -1; i <= 1; i += 2) { g.save(); g.scale(i,1); fn(i); g.restore(); }
}
function fan(g, n, a, fn) {
  for (var i = 0; i < n; i++) { g.save(); g.rotate(a + tau * i / n); fn(i); g.restore(); }
}
var list = {};
function seal(name, life, paint) { list[name] = { dur: life, paint: paint }; }

seal('bastion',1.26,function(g,t,s) {
  for (var i = -2; i <= 2; i++) {
    g.save(); g.translate(i*13, -9-Math.abs(i)*2); g.scale(1, Math.max(0.01,Math.min(1,t*5-Math.abs(i)*0.56)));
    ink(g,'M-6 0V-16H-3V-12H3V-16H6V0M-4 -7H4','#a5dbff',1.3,'#193b7699'); g.restore();
  }
});
seal('ram',0.67,function(g,t,s) {
  pair(g,function(){g.translate(23*s,-4+18*t*t);g.rotate(s*1.05);
    ink(g,'M1 -21H13V14H1L5 6L0 0L5 -8ZM3 -15H11M5 9H11','#c6e5ff',1.45,'#385ba4b4');});
});
seal('riposte',0.79,function(g,t,s){
  g.scale(1,0.72);fan(g,3,4.8*s,function(){ink(g,'M-4 -23Q29 -31 31 8Q23 -18 -4 -23Z','#91ceff',1.1,'#eefaffcf');});
});

seal('goldrush',0.64,function(g,t,s,p){
  g.rotate(p.a);g.translate(34*s-19,0);
  pair(g,function(){ink(g,'M-39 15L-8 5L9 7L21 0L7 13L-7 10Z','#ffbc34',1.6,'#ffee81cc');});
});
seal('stampede',0.94,function(g,t,s){
  for(var i=0;i<4;i++){var q=t*3-i*0.43;if(q<0||q>=1.6)continue;
    g.save();g.translate((i-1.5)*16,(i%2?9:-9)-18*Math.max(0,1-q*3));g.rotate(-0.55);
    ink(g,'M-5 5Q-10 -8 0 -8Q10 -8 5 5','#ed9635',3.5);g.restore();}
});
seal('debt',0.71,function(g,t,s){
  pair(g,function(){g.rotate(-0.67);g.translate(3+30*(1-s),0);
    ink(g,'M1 -20L8 -12L6 4L14 14L5 9L1 17Z','#ffa73c',1.3,'#ffdc76bb');});
});

seal('stoop',0.66,function(g,t,s){
  g.translate(0,-23+38*s);
  for(var i=-1;i<=1;i++){g.save();g.translate(i*8,Math.abs(i)*-5);
    ink(g,'M11 -34Q-9 -5 -9 14Q-3 -11 11 -34Z','#d3f9ff',1.2,'#63d8ffed');g.restore();}
});
seal('gale',1.12,function(g,t,s){
  for(var i=0;i<5;i++){g.save();g.translate(Math.sin(8*t+i)*4,12-i*9);g.scale(0.27+0.23*i,0.7);
    if(i%2)g.scale(-1,1);ink(g,'M-22 -8C-43 4 12 7 24 -3Q34 -10 15 -9','#91efeb',2.6);g.restore();}
});
seal('canopy',1.24,function(g,t,s){
  pair(g,function(){g.translate(3,-11);g.rotate(0.56-0.98*s+0.16*Math.sin(9*t));
    ink(g,'M0 3Q8 -14 42 -12L28 -4L37 -4L19 2L27 4L9 7L12 10Z','#e4ffff',1.3,'#7edce1be');});
});

seal('landing',0.83,function(g,t,s,p){
  g.rotate(p.a);g.translate(s*36-20,0);
  pair(g,function(){ink(g,'M-18 34Q23 19 8 0Q26 0 20 11Q19 6 17 7Q18 21 -18 34Z','#a3f8ff',2,'#037bbebd');});
});
seal('warcry',0.76,function(g,t,s){
  pair(g,function(){for(var i=0;i<3;i++){g.save();g.translate(6+22*s+7*i,-2);g.scale(1,0.6+i*0.28);
    ink(g,'M0 -21Q14 0 0 21','#ff8d64',2.3);g.restore();}});
});
seal('moor',0.93,function(g,t,s){
  g.translate(0,12-31*(1-s)-12*t*t);g.rotate(-0.35+0.7*t);
  ink(g,'M0 -12A4 4 0 1 0 0 -20A4 4 0 1 0 0 -12V16M-8 -7H8M-17 2Q0 29 17 2M-18 10L-17 1L-9 4M18 10L17 1L9 4','#77d1ff',3);
});

seal('crossbar',0.86,function(g,t,s,p){
  g.rotate(p.a);pair(g,function(){g.rotate(0.55-0.35*s);g.translate(-20+39*s,0);
    ink(g,'M-47 0H6M2 -4L17 0L2 4L5 0Z','#6ffcc9',1.65,'#cefff0');});
});
seal('feast',0.87,function(g,t,s){
  g.scale(1,0.71);fan(g,7,0.6*t,function(){g.translate(0,-40+23*s);
    ink(g,'M0 -16V-4M-3 -7L0 4L3 -7Z','#8cffe6',1.5,'#007960');});
});
seal('gatekeep',1.07,function(g,t,s){
  g.translate(0,8-28*(1-s));pair(g,function(){ink(g,'M9 -28V5L12 11L15 5V-28M21 -28V2L24 8L27 2V-28M6 -18H31','#83ffbd',1.65,'#154843a8');});
});

seal('oneshot',0.58,function(g,t,s){
  fan(g,4,0.6*(1-s),function(){g.translate(0,-33+18*s);
    ink(g,'M-7 -1Q0 -5 7 -1M0 -12V5','#ff9e73',2.1);});
});
seal('deluge',1.05,function(g,t,s){
  for(var i=0;i<8;i++){var q=Math.min(1,5*t-i*0.39);if(q<0)continue;
    g.save();g.translate((i-3.5)*8+18*q-10,12*Math.sin(i*4)-56+62*q);g.rotate(-0.32);
    ink(g,'M0 -19V3M-2 -21L0 -17L2 -21M-2 -2L0 2L2 -2','#bbff95',1.2);g.restore();}
});
seal('three',0.72,function(g,t,s,p){
  g.rotate(p.a);for(var i=-1;i<=1;i++){g.save();g.rotate(i*0.69);g.translate(-28+51*s,0);
    ink(g,'M-26 0H5M-4 -4L6 0L-4 4','#acff6e',2.2);g.restore();}
});

seal('flurry',0.97,function(g,t,s){
  for(var i=0;i<6;i++){var q=t*6-i;if(q<0||q>1.5)continue;g.save();g.rotate(i*2.4);
    g.translate(0,-32+20*Math.min(1,q));ink(g,'M-6 -10H6V3L1 7H-4L-7 3ZM-3 -2V3M1 -2V4M5 -2V2','#ff973d',1.4,'#c74821bd');g.restore();}
});
seal('stance',1.36,function(g,t,s){
  for(var i=-3;i<=3;i++){g.save();g.translate(0,9);g.rotate(i*0.49*s);
    ink(g,'M0 0Q-12 -11 0 -28Q12 -11 0 0Z','#ffdc84',1.1,'#ff752c68');g.restore();}
});
seal('palm',0.78,function(g,t,s,p){
  g.rotate(p.a);g.translate(30*s-12,0);
  ink(g,'M-10 -10L9 -16Q14 -14 7 -10L0 -7L16 -7Q20 -4 15 -3H2L19 -2Q24 1 18 2H2L15 4Q19 7 13 8L0 6L9 10Q12 14 6 14L-10 9Z','#ffd990',1.5,'#e75b29ab');
});

seal('lampdance',1.17,function(g,t,s,p){
  for(var i=-2;i<=2;i++){var q=1.55*t-0.13*(i+2);if(q<0||q>1)continue;g.save();
    g.translate(Math.cos(p.a)*i*13,Math.sin(p.a)*i*13);g.scale(1,Math.sin(q*3.14));
    ink(g,'M0 5Q-12 0 -3 -14L-2 -6Q4 -13 1 -21Q15 0 0 5Z','#ffc64e',1.8,'#fe632cad');g.restore();}
});
seal('lantern',1.45,function(g,t,s){
  pair(g,function(i){g.translate(16+7*t,-5-t*(i===1?26:19));g.rotate(Math.sin(6*t)*0.16);
    ink(g,'M-5 -8H5Q12 0 5 8H-5Q-12 0 -5 -8ZM0 -8V8M-5 -11H5M-5 11H5M0 11V16','#ffcf64',1.8,'#fe691ee3');});
});
seal('sunrise',1.29,function(g,t,s){
  g.translate(0,-23*s);ink(g,'M-30 1H30M-15 0A15 15 0 0 1 15 0Z','#ffdd59',1.9,'#ffc049be');
  for(var i=-4;i<=4;i++){g.save();g.rotate(i*0.34);ink(g,'M0 -19V-28','#ffe281',1.95);g.restore();}
});

seal('skyfire',0.95,function(g,t,s){
  fan(g,6,0.83*s,function(){g.translate(0,-30*s);ink(g,'M0 -13L5 1L-2 7L-6 1ZM-6 1L0 -3L5 1','#ffab59',1.4,'#873440d1');});
});
seal('spellbook',0.99,function(g,t,s){
  pair(g,function(){g.translate(0,-17*s);g.scale(0.4+0.6*s,1);
    ink(g,'M0 -7Q7 -14 18 -11V8Q9 5 0 12ZM4 -5L13 -7M4 -1L15 -3M4 3L10 2','#efddff',1.35,'#4c2090c4');});
});
seal('icejail',1.22,function(g,t,s){
  for(var i=-2;i<=2;i++){g.save();g.translate(i*13,12);g.scale(1,Math.min(1,0.12+Math.max(0,t*5-Math.abs(i)*0.6)));
    g.rotate(-i*0.16);ink(g,'M-5 0L-4 -23L2 -35L6 -18L5 0ZM-4 -23L1 -15L6 -18M1 -15V0','#b0faff',1.2,'#309ffff0');g.restore();}
});

seal('newmoon',1.31,function(g,t,s){
  g.translate(0,-25*s);ink(g,'M0 -15A15 15 0 1 1 -0.1 -15Z','#db9aff',2,'#1e103de6');
  g.translate(5*s,-2);ink(g,'M2 -12Q-13 0 2 12Q-21 0 2 -12Z','#dda8ff',1.5,'#fff5ff');
});
seal('violet',1.18,function(g,t,s){
  g.scale(1,0.18+0.82*Math.sin(t*Math.PI));
  ink(g,'M-34 0Q0 -30 34 0Q0 30 -34 0ZM0 -13L6 0L0 13L-6 0Z','#ec9aff',1.85,'#47136eb8');
});
seal('supper',1.02,function(g,t,s){
  fan(g,5,3.2*t,function(){g.translate(0,-39+32*t);
    ink(g,'M0 0Q-8 -7 9 -15Q2 -8 6 -5Q9 2 0 0Z','#f189ff',1.5,'#772699d9');});
});

seal('steady',0.89,function(g,t,s){
  g.translate(0,10-4*s);ink(g,'M-20 0H20M-14 -5H14M-7 -10H7','#f5eacc',2.2);
});
seal('rally',1.06,function(g,t,s){
  pair(g,function(){g.translate(23-15*s,-14*s);g.rotate(-0.48*s);
    ink(g,'M-6 -6H6L4 7H-4ZM6 -3Q17 -3 5 4M-6 -2H6','#ffc155',1.2,'#cf7121ce');});
});
seal('live',0.78,function(g,t,s){
  g.scale(0.8+0.23*Math.sin(t*12),1);
  ink(g,'M-30 0H-11L-6 -12L0 9L8 -20L12 0H30','#baff71',2.5);
});
seal('show',0.81,function(g,t,s){
  g.translate(0,-22*s);g.rotate(Math.cos(t*9)*0.21);
  ink(g,'M-14 5L-19 -9L-8 -3L0 -14L8 -3L19 -9L14 5ZM-14 9H14','#ffcd53',1.6,'#dc5635ce');
});
seal('silent',0.51,function(g,t,s){
  g.rotate(-0.51);g.scale(s,1);ink(g,'M-43 1L16 -3L42 -1L-19 2Z','#f0f6ff',0.9,'#241d38e3');
});
seal('cover',1.19,function(g,t,s){
  pair(g,function(){g.translate(3,-3);g.rotate(0.45-0.79*s);
    ink(g,'M0 12Q20 3 13 -16Q34 0 0 12Z','#ccffac',1.45,'#5fd991b8');});
});
seal('x_steady',1.39,function(g,t,s){
  g.scale(s,1);ink(g,'M-36 9L-18 -9L-11 -1L0 -21L15 -4L22 -12L36 9M-20 13H20','#f8e29e',2);
});
seal('x_rally',1.45,function(g,t,s){
  fan(g,6,-0.67*s,function(){g.translate(0,-14-15*s);
    ink(g,'M-7 2L-5 -5H5L7 2ZM0 3V9M-4 9H4','#ffae51',1.35,'#ff883cba');});
});
seal('x_live',1.22,function(g,t,s){
  g.translate(0,11);g.scale(1,s);ink(g,'M0 0V-26Q-16 -24 -20 -40Q-1 -42 0 -26Q5 -46 24 -36Q18 -20 0 -26M-12 0H12','#dcff86',1.85,'#389d69da');
});
seal('x_show',1.11,function(g,t,s){
  fan(g,10,t*0.68,function(i){g.translate(0,-18-13*s);g.scale(1,i%2?0.6:1);
    ink(g,'M0 -18L4 0L0 7L-4 0Z','#ffe06b',1.25,'#f7401dbc');});
});
seal('x_silent',0.69,function(g,t,s){
  g.rotate(0.24);pair(g,function(){g.translate(12*s,0);ink(g,'M2 -33L-3 1L4 34L1 1L5 -19Z','#e6eaff',1.35,'#2c174aeb');});
});
seal('x_cover',1.41,function(g,t,s){
  g.translate(0,-14*s);g.scale(s,s);ink(g,'M0 16C-54 -16 -11 -33 0 -13C11 -33 54 -16 0 16ZM-30 8Q0 43 30 8','#d7ffba',1.7,'#4397609e');
});
X.kind('baseSeal',{ L:1, draw:function(g,p,f,time,v,x,y){
  if (v.lite || v.lowFx || v.calmN) return;
  var s = X.ease(Math.min(1,f*2.9));
  g.save();g.translate(x,y);
  g.lineJoin = 'round';g.lineCap = 'round';
  g.globalAlpha = X.env(f,0.09,0.42)*0.89;
  if (p.grand) g.scale(1.23,1.23);
  list[p.seal].paint(g,f,s,p);
  g.restore();
} });
Object.keys(list).forEach(function(name){
  var id = name.slice(0,2)==='x_' ? 'u'+name : 'u_'+name;
  var spec = DS.SKFX[id];
  if (!spec) return;
  var key = spec.beat ? 'beat' : 'cast', old = spec[key];
  spec[key] = function(c,i) {

    if (!i && c.id === id && !c.lite && !c.calm && !c.V.lowFx && typeof Path2D !== 'undefined' && c.sn < c.B.shapes && c.V.skfx.length < X.CAP.fx) {
      var self = c.S.tg === 'self' || c.S.tg === 'multi';
      c.fx('baseSeal',{seal:name,x:self?c.ux:c.cx,y:self?c.uy:c.cy,dur:list[name].dur,a:c.ang,grand:c.tier===5});
    }
    return old.apply(this,arguments);
  };
});
})();



var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X=DS.skfx;
if (!X || !X.kind || !DS.SKFX) return;
var paths=Object.create(null), pi=Math.PI, tau=2*pi, sin=Math.sin, cos=Math.cos;
var ice='#a7faff', pearl='#fffdda', gold='#ffcd55', ink='#211b43', fire='#ff7436', jade='#53f6ca', violet='#ce86fa';
var art={
  bastion:'#549af5',ram:'#ff9142',riposte:'#5fd3fc',
  goldrush:'#ffe353',stampede:'#d9c5ff',debt:'#f9bd3d',
  stoop:'#3fc9e2',gale:'#35e5b8',canopy:'#43ca82',
  landing:'#27c9ef',warcry:'#72dafa',moor:'#408cf9',
  crossbar:'#fa8a5c',feast:'#f45460',gatekeep:'#f2c66b',
  oneshot:'#92ed78',deluge:'#58bafd',three:'#b9ee5a',
  flurry:'#ff7731',stance:'#ffcc6a',palm:'#ff9067',
  lampdance:'#ff845d',lantern:'#ffbf42',sunrise:'#ffe578',
  skyfire:'#ff573e',spellbook:'#ab68ff',icejail:'#6ce9ff',
  newmoon:'#7368c9',violet:'#bc67ff',supper:'#e33777'
};
function draw(g,p,f,time,V,x,y) {
  if (V.calmN || V.lite || typeof Path2D==='undefined') return;
  var key=p.emblem, col=art[key], t=Math.min(1,f*2.7), rise=1-(1-t)*(1-t), tail=Math.max(0,(f-0.63)/0.37);
  var i,a,h,q,fade=Math.min(1,f*7,Math.max(0,1-tail))*0.96;
  function shape(s,c,e,w) {
    var d=paths[s] || (paths[s]=new Path2D(s));
    if (c) { g.fillStyle=c; g.fill(d); }
    if (e) { g.strokeStyle=e; g.lineWidth=w||0.85; g.stroke(d); }
  }
  function disc(x0,y0,rx,ry,c,e,w) {
    g.beginPath(); g.ellipse(x0,y0,rx,ry,0,0,tau);
    if (c) { g.fillStyle=c; g.fill(); }
    if (e) {g.strokeStyle=e; g.lineWidth=w||1;g.stroke();}
  }
  function place(x0,y0,ang,sx,sy) { g.save(); g.translate(x0,y0); if (ang) g.rotate(ang); g.scale(sx,sy==null?sx:sy); }
  function star(x0,y0,s,c) {
    place(x0,y0,0,s); shape('M0 -5L1 -1L4 0L1 1L0 5L-1 1L-4 0L-1 -1Z',c); g.restore();
  }
  g.save();
  try {
    g.globalAlpha=fade; g.lineJoin='round'; g.lineCap='round';

    var top=V.cam.y+((V.inset&&V.inset.top)||0)/V.k;
    g.translate(x,y+(y-top<87?48:-66)-6*rise);
    var size=(0.68+0.48*rise+0.14*sin(pi*t))*(1-0.16*tail);
    g.scale(size,size);
    switch(key) {
      case 'bastion':
        for (i=-2;i<=2;i++) {
          h=Math.max(0,Math.min(1,4*f-0.24*Math.abs(i)));
          place(i*11,9-Math.abs(i),0,1,h+0.01);
          shape('M-6 3V-12H-3V-9H0V-12H3V-9H5V-12H6V3Z','#1b385d',ice);
          shape('M-5 -6H5M-5 -2H5M0 -6V-2M-3 -2V2M3 -2V2',null,'#63b8e6');
          g.restore();
        }
        place(0,-10*rise,0,1);
        shape('M0 -12L10 -8L8 3Q5 9 0 12Q-5 9 -8 3L-10 -8Z','#163a86',gold,1.6);
        shape('M0 -9L3 -3L8 -2L3 0L0 9L-3 0L-8 -2L-3 -3Z',pearl);g.restore();break;
      case 'ram':
        for(i=-1;i<=1;i+=2){
          place(i*(9+17*tail),0,i*tail*1.6,i,1);
          shape('M0 12V-10H5V-16H8V-11H14V-15H17V12Z','#643341',gold);
          shape('M1 8L6 -1L2 -4L10 -9M1 8L12 1',null,fire,1.8);g.restore();
        }
        place(-20+23*rise,0,0,1);
        shape('M-23 -4H4L14 0L4 5H-23L-16 0Z',fire,pearl,1.4);
        shape('M-13 -7L2 -3L6 0L2 3L-13 7L-7 0Z','#9d273d',gold);
        disc(1,0,2,2,pearl);g.restore();break;
      case 'riposte':
        for(i=0;i<6;i++){
          place(0,0,f*4.9+i*tau/6,rise);
          shape('M7 -3Q21 -12 30 1Q22 -4 9 1Z','#57b9eb',pearl);
          shape('M8 -7L12 4M5 0L13 -4',null,gold,1.7);g.restore();
        }
        star(0,0,1.8,pearl);break;
      case 'goldrush':
        place(-28+42*rise,-3*sin(pi*t),-0.15,1);
        shape('M-32 -11L-7 -9L-29 0L3 -3L-34 12L14 4L26 -5L5 -11Z','#fb910e',pearl);
        shape('M-28 7L-4 -4L-20 -3L5 -13L1 -6L17 -6L-9 4L0 -2Z',pearl);
        shape('M-3 -4L6 -12L4 -17L12 -13L18 -13L21 -6L27 0L23 4L14 0L9 10L-11 12Q-6 7 -3 -4Z','#632762',gold,1.3);
        disc(16,-8,1.6,1,pearl);g.restore();break;
      case 'stampede':
        for(i=0;i<4;i++){
          q=Math.max(0,Math.min(1,(f-i*0.11)*6)); if(!q) continue;
          place(i*13-19,(i%2?6:-6)-22*(1-q),0.2,q);
          shape('M-4 8C-12 -15 12 -15 4 8L1 8C8 -8 -8 -8 -1 8Z',violet,pearl);
          shape('M-9 7L-4 12L-7 14M9 7L5 11L8 14',null,gold);g.restore();
        }break;
      case 'debt':
        for(i=-1;i<=1;i++){
          place(16*i,-17+rise*(i?21:15),0.15*i,0.24+0.76*Math.abs(cos(f*7+i)),1);
          disc(0,0,9,9,'#a4551d',pearl);disc(0,0,7,7,gold,'#ea933d');
          shape('M-3 -3H3V3H-3Z',ink,pearl);g.restore();
        }
        shape('M9 -21L-6 2H0L-8 20L10 -4H4Z',pearl,'#8975ff',1.3);break;
      case 'stoop':
        place(0,-29+34*rise,0,1);
        shape('M0 16L-26 -15L-8 -6L-16 -18L0 -9L16 -18L8 -6L26 -15Z','#127da7',ice,1.5);
        shape('M-16 -8L-3 1L0 -18L3 1L16 -8L0 13Z',pearl);g.restore();break;
      case 'gale':
        for(i=0;i<4;i++){
          place(0,0,i*pi/2+5*f,1,0.8);
          shape('M-5 -5C-2 -25 22 -25 28 -6C14 -20 2 -12 -5 -5Z','#218483',jade);
          shape('M3 -19Q17 -25 26 -13',null,pearl);g.restore();
        }
        disc(0,0,6,5,ink,jade);disc(0,0,1.7,4,pearl);break;
      case 'canopy':
        for(i=-1;i<=1;i+=2){
          place(0,2,i*(-0.65+rise*0.48+0.13*sin(f*9)),i,1);
          shape('M1 5L14 -14L35 -18Q27 -8 32 6Q20 1 18 11Q12 6 5 14Z','#145358',jade,1.5);
          shape('M1 5L14 -14L18 11M14 -14L32 6M14 -14L35 -18',null,pearl);g.restore();
        }star(0,4,1.6,gold);break;
      case 'landing':
        for(i=-1;i<=1;i++){
          place(i*17+14*rise-8,i*4,0,1,0.4+0.6*rise);
          shape('M-17 9C-3 5 -7 -20 11 -15Q21 -12 13 -6C13 -14 -1 -9 6 1Q10 8 17 9Z','#1566a9',ice);
          shape('M-15 7Q-2 2 1 -11Q8 -17 15 -12M-7 8Q0 5 0 0',null,'#69efff',1.7);g.restore();
        }break;
      case 'warcry':
        place(0,0,-0.28,1);
        shape('M-22 -6C-10 4 -5 3 12 -13L20 5Q-7 15 -22 -2Z','#33759a',pearl,1.4);
        shape('M-13 0L-16 4M-6 2L-7 9M4 -5L8 8M10 -12L17 6',null,gold,2);g.restore();
        for(i=0;i<3;i++){place(19+i*5*rise,-7,0,1);shape('M0 -9Q9 0 0 9',null,ice,1.5);g.restore();}break;
      case 'moor':
        place(0,-23+25*rise,sin(f*8)*0.25,1);
        disc(0,-15,4,4,ink,ice,2);
        shape('M0 -11V16M-10 -6H10M-18 2Q0 27 18 2',null,ink,5);
        shape('M0 -11V16M-10 -6H10M-18 2Q0 27 18 2',null,ice,2.5);
        shape('M-19 -4L-19 7L-10 2ZM19 -4L19 7L10 2Z',gold,pearl);g.restore();break;
      case 'crossbar':
        for(i=-1;i<=1;i+=2){
          place(i*(30-28*rise),0,i<0?pi:0,1);
          shape('M-28 -2L3 -2L1 -7L23 0L1 7L3 2H-28Z','#973341',gold);
          shape('M-25 0L16 0L2 -4',null,pearl,1.4);g.restore();
        }star(0,0,3*tail,pearl);break;
      case 'feast':
        for(i=0;i<9;i++){
          place(0,0,tau*i/9+0.38*rise,1,rise);
          shape('M0 -7L-3 -15L0 -24L3 -15Z','#b52943',gold);
          shape('M0 -21V-6',null,pearl);g.restore();
        }
        disc(0,0,8,8,ink,fire,2);star(0,0,1.5,gold);break;
      case 'gatekeep':
        place(0,11,0,1,rise);
        shape('M-24 0V-22H24V0H14V-12Q0 -24 -14 -12V0Z','#663445',gold,1.3);
        shape('M-30 -25Q-17 -19 0 -30Q17 -19 30 -25L24 -20H-24Z',ink,pearl);
        shape('M-20 -17V-2M20 -17V-2',null,gold,2);g.restore();
        for(i=-2;i<=2;i++){place(5*i,-5,0,1,rise*rise);shape('M-1 0H1V12L0 16L-1 12Z',ice,ink);g.restore();}break;
      case 'oneshot':
        for(i=0;i<4;i++){
          place(0,0,pi*i/2+0.6*(1-rise),1);
          place(19-9*rise,0,0,1);shape('M2 -10Q9 -7 10 -2M-3 0H13',null,ink,3);
          shape('M2 -10Q9 -7 10 -2M-3 0H13',null,col,1.6);g.restore();g.restore();
        }
        disc(0,0,4,4,ink,pearl);star(0,0,0.8+tail*5,fire);break;
      case 'deluge':
        for(i=0;i<9;i++){
          q=(f*1.4+i*0.38)%1;
          place((i-4)*6+9-18*q,-27+52*q,0.32,1);
          shape('M0 -16V3',null,'#27669b',2.4);shape('M0 -16V3',null,ice);
          shape('M-3 0L0 8L3 0L0 1Z',ice,ink);g.restore();
        }break;
      case 'three':
        for(i=-2;i<=2;i++){
          place(0,12,0.42*i*rise,1);
          place(0,-26*rise,0,1);
          shape('M0 19V-5M-2 16L0 13L2 16',null,ink,2.4);
          shape('M0 19V-5M-2 16L0 13L2 16',null,col);
          shape('M0 -10L-4 -1L0 -3L4 -1Z',gold,pearl);g.restore();g.restore();
        }break;
      case 'flurry':
        for(i=0;i<5;i++){
          q=(f*2+i*0.31)%1;place((i-2)*11,14-26*q,0.16*(i-2),0.64+0.34*q);
          shape('M-6 10V-4L-4 -7H4L7 -3V3L4 7V10Z','#c2452d',gold);
          shape('M-3 -5V-1M0 -5V-1M3 -5V-1M6 0H0L1 3H4M-6 6H4',null,pearl);
          g.restore();
        }break;
      case 'stance':
        for(i=-3;i<=3;i++){
          place(0,9,0.44*i*rise,1);
          shape('M0 5Q-13 -6 0 -27Q13 -6 0 5Z','#bf651f',gold);
          shape('M0 2Q-6 -7 0 -18Q6 -7 0 2Z',pearl);g.restore();
        }
        disc(0,8,12,2,gold,pearl);break;
      case 'palm':
        place(0,5-10*rise,-0.12,0.55+rise*0.64);
        shape('M-8 14L-16 -2Q-15 -6 -12 -4L-7 1V-12Q-5 -16 -3 -12V-4V-16Q-1 -20 1 -16V-4V-14Q3 -18 5 -14V-3V-10Q7 -13 9 -10V6L5 14Z','#a83026',gold,1.4);
        shape('M-6 2L0 9L6 2M-6 5L0 12L6 5',null,fire);star(0,2,1.5,pearl);g.restore();break;
      case 'lampdance':
        for(i=0;i<5;i++){
          a=i*tau/5+f*3; place(cos(a)*19,sin(a)*11,sin(a)*0.62,1);
          shape('M0 8Q-9 3 -4 -5L-3 0Q2 -4 0 -13Q12 1 0 8Z','#f55828',gold);
          shape('M0 6Q-3 3 1 -3Q4 4 0 6Z',pearl);g.restore();
        }break;
      case 'lantern':
        for(i=0;i<7;i++){
          place((i-3)*9+sin(f*5+i)*2,13-33*f+sin(i*4)*9,0.12*sin(i+f*5),i%2?0.76:1);
          shape('M-3 -6Q-7 -1 -3 5H3Q7 -1 3 -6Z','#fa7630',gold);
          shape('M-3 -6H3M-3 5H3M0 5V9',null,'#790f34',1.4);
          disc(0,-1,2.5,4,pearl);g.restore();
        }break;
      case 'sunrise':
        place(0,11-17*rise,0,1);
        for(i=0;i<14;i++){
          place(0,0,i*tau/14+f*0.65,1,i%2?0.82:1);
          shape('M0 -25L-2 -12H2Z',gold,pearl);g.restore();
        }
        disc(0,0,12,12,fire,gold,2);disc(0,0,9,9,pearl);g.restore();
        shape('M-28 11H28M-18 15H16M-6 19H9',null,pearl,1.5);break;
      case 'skyfire':
        for(i=-1;i<=1;i++){
          q=Math.min(1.25,f*1.8+0.13*i);
          place(18*i-20+30*q,-25+42*q,-0.62,i?0.64:1);
          shape('M-9 1L-9 -20L-5 -14L0 -35L4 -13L8 -24L9 1Z',fire,gold);
          disc(0,0,9,9,'#922644',pearl);shape('M-8 -4L0 -7L5 -3L2 1L5 6L-3 3L-5 5Z',fire);
          g.restore();
        }break;
      case 'spellbook':
        for(i=-1;i<=1;i+=2){
          place(0,2,i*0.18,i*(0.22+0.78*rise),1);
          shape('M0 -5L17 -14L20 6L0 12Z',ink,gold);
          shape('M0 -6L14 -16L18 3L0 10Z',violet,pearl);
          shape('M4 -5L11 -10M4 -1L12 -6M5 3L14 -2',null,ink,1.4);g.restore();
        }
        place(0,-9-8*rise,0.18*sin(f*5),1);
        shape('M2 -9L-7 2H-2L-3 9L6 -3H1Z',pearl,col);g.restore();break;
      case 'icejail':
        for(i=0;i<6;i++){
          place(0,0,i*tau/6+0.6*rise,1,0.2+0.8*rise);
          shape('M0 -25L-5 -14L0 -4L5 -14Z','#2a87db',ice);
          shape('M0 -25L0 -4L4 -14Z',pearl);
          shape('M-7 -17L0 -10L7 -17',null,ice,1.5);g.restore();
        }break;
      case 'newmoon':
        disc(0,-5,15,15,ink,violet,2);
        shape('M-4 -18Q-13 3 11 4C-4 18 -24 -4 -4 -18Z',ice);
        for(i=-2;i<=2;i++){
          place(i*11,12-6*rise*cos(i*2),0,0.8,rise);
          shape('M-4 7V1C-14 -12 14 -12 4 1V7Z',ink,violet);
          shape('M-5 -3L-1 -2L-2 0ZM5 -3L1 -2L2 0Z',ice);g.restore();
        }break;
      case 'violet':
        for(i=-1;i<=1;i+=2){
          place(i*(12+10*rise),0,0,i,1);
          shape('M-22 -13H3L0 17L-7 8L-12 14L-11 -6Z','#542169',violet);
          shape('M-22 -13Q-7 -9 -6 7M-7 -13L-1 10',null,col);g.restore();
        }
        disc(0,-3,12,7,ink,violet);disc(0,-3,3,6*rise,jade);break;
      case 'supper':
        place(0,4,0,1);
        shape('M-13 -10H13Q12 1 2 3V10L10 13H-10L-2 10V3Q-12 1 -13 -10Z','#672344',gold);
        disc(0,-10,13,3,col,pearl);
        for(i=-2;i<=2;i++){
          q=(f+i*0.22+1)%1;place(i*13*(1-q),-11-16*sin(q*pi),0,0.8);
          shape('M0 -6C-11 7 11 7 0 -6Z',col,'#ffb6ce');g.restore();
        }g.restore();break;
    }
  } finally { g.restore(); }
}
X.kind('highSeal',{L:1,draw:draw});
Object.keys(art).forEach(function (key) {
  var entry=DS.SKFX['ux_'+key];
  if (!entry) return;
  var cast=entry.cast;
  entry.cast=function (c) {
    if (!c.calm && !c.lite && c.on) {
      var self=c.S.tg==='self'||c.S.tg==='multi';
      c.fx('highSeal',{emblem:key,x:self?c.ux:c.cx,y:self?c.uy:c.cy,dur:1.32});
    }
    if (cast) return cast.apply(this,arguments);
  };
});
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx;
var art = {
  cmd_inf:['#8bd9ff','M-11 -8L0 -12L11 -8L9 4L0 12L-9 4ZM0 -9V8M-8 -3H8'],
  cmd_cav:['#ffc468','M-10 9L-6 0L-9 -4L-4 -10L4 -7L6 -11L10 2L6 4L2 0L4 8ZM-9 -6L-13 0M-7 3L-13 6'],
  cmd_fly:['#affcff','M0 8L-6 5L-14 -8L-4 -4L0 2L4 -4L14 -8L6 5ZM-11 -1L-5 1M11 -1L5 1'],
  cmd_mar:['#58e4ee','M-2 -10H2V-6H-2ZM0 -6V10M-6 -4H6M-10 1Q0 19 10 1M-10 6V1H-5M10 6V1H5'],
  cmd_pike:['#d9ffa1','M-7 9V-7L-9 -3H-5L-7 -7M0 11V-12L-3 -6H3L0 -12M7 9V-7L5 -3H9L7 -7'],
  charisma:['#ffdca4','M-8 -11Q8 0 -8 11L-3 0ZM-12 0H12L8 -3M12 0L8 3'],
  cmd_cle:['#ffbc8c','M-8 4Q-6 -2 -6 -4Q0 -16 6 -4L8 4L11 6H-11ZM-2 9Q0 13 2 9M0 -10V-13'],
  cmd_mon:['#ffe990','M0 10Q-16 1 -12 -5L-5 -1Q-4 -7 0 -11Q4 -7 5 -1L12 -5Q16 1 0 10ZM-5 -1L0 8L5 -1'],
  cmd_mag:['#aabaff','M0 -12L9 0L0 12L-9 0ZM0 -12L3 0L0 12L-3 0ZM-9 0H9'],
  cmd_sha:['#ff7894','M0 -12C-4 -6 -9 -1 -8 4Q0 17 8 4C9 -1 4 -6 0 -12ZM-5 2Q0 8 5 2L0 -1Z']
};
var paths = {};
X.kind('orderMark',{L:1, draw:function (g,p,f,time,v,x,y) {
  var a = art[p.order], path = paths[p.order] || (paths[p.order] = new Path2D(a[1]));
  g.save(); g.translate(x,y-18-10*Math.min(1,f*3)); g.globalAlpha = X.env(f,.14,.25);
  g.lineJoin = 'round'; g.lineWidth = 3; g.strokeStyle = '#11192b'; g.stroke(path);
  g.fillStyle = '#19233ded'; g.fill(path); g.lineWidth = 1.35; g.strokeStyle = a[0]; g.stroke(path);
  g.restore();
}});
Object.keys(art).forEach(function (id) {
  var spec = DS.SKFX[id], cast = spec.cast;
  spec.cast = function (c) {
    if (cast) cast.apply(this,arguments);
    if (!c.calm && !c.lite && typeof Path2D !== 'undefined' && c.sn < c.B.shapes) c.fx('orderMark',{x:c.ux,y:c.uy,dur:.85,order:id});
  };
});
})();


(function (D) {
'use strict';
var sim, rows = {}, frame = 0;
function read(w) {
  var l = D.pL(w), cap = D.pCap(w), e = l >= cap ? 0 : +w.exp || 0;
  return { l:l, cap:cap, e:e, at:l + e / D.expNeed(l) };
}
function paint(r, at) {
  var done = at >= r.to.cap, cap = r.to.cap;

  var f = done ? 1 : at === r.to.at ? r.to.e / D.expNeed(r.to.l) : at - Math.floor(at);
  var text = done ? (cap < 100 ? '합일' : '최고') : Math.floor(f * 100) + '%';
  r.fill.style.transform = 'scaleX(' + f + ')';
  r.rail.style.setProperty('--xp-tip', f * 100 + '%');
  if (text !== r.label.textContent) r.label.textContent = text;
}
function clean(r) {
  if (r.mote) r.mote.remove();
  r.mote = null;
}
function mount(g) {
  var m = g.sim, prev = rows, on = m && !g.stand && (m.mode === 'zone' || m.mode === 'scn') && m.expRound == null;
  var top = document.getElementById('top');
  top.classList.toggle('has-xp', !!on);
  rows = {};
  if (on) Object.keys(g.chipEls).forEach(function (id) {
    var c = g.chipEls[id], w = D.bearer(g.save, g.save.chars[c.ch], true);
    if (!w) return;

    var old = prev[id], r = rows[id] = sim === m && old && old.who === w ? old : { who:w, to:read(w) };
    var el = r.el = document.createElement('span');
    el.className = 'xp-track';
    el.innerHTML = '<b>XP</b><span class="xp-rail"><i></i></span><strong></strong><small></small>';
    c.el.appendChild(el);
    r.rail = el.children[1]; r.fill = r.rail.firstChild; r.label = el.children[2]; r.pop = el.lastChild;
    if (!r.anim) r.to = read(w);
    paint(r, r.anim ? r.anim.shown : r.to.at);
    describe(r);
  });
  Object.keys(prev).forEach(function (id) { if (prev[id] !== rows[id]) clean(prev[id]); });
  sim = on ? m : null;
}
function describe(r) {
  var a = r.to;
  r.el.parentNode.title = r.el.parentNode.getAttribute('aria-label') + ' · 경험치 ' +
    (a.l >= a.cap ? (a.cap < 100 ? '합일 대기' : '최고') : Math.floor(a.e) + ' / ' + D.expNeed(a.l));
}
function launch(r, point, now, gain) {
  var a = r.anim = { start:now, from:r.from, shown:r.from, gain:gain, flight:0 };
  if (!point) return;
  var b = r.rail.getBoundingClientRect();
  if (!b.width || b.left < 0 || b.right > innerWidth) return;
  var mote = r.mote = document.createElement('i');
  mote.className = 'xp-mote'; mote.setAttribute('aria-hidden','true');
  point.host.appendChild(mote);
  a.x = point.x; a.y = point.y;
  a.dx = b.left - point.left + b.width * (a.from % 1) - a.x;
  a.dy = b.top - point.top + b.height / 2 - a.y;
  a.bend = Math.min(76, Math.max(26, Math.abs(a.dy) / 5)) * (a.dx < 0 ? -1 : 1);
  a.flight = 420 + Math.min(115, Math.abs(a.dx) * .6);
  fly(r, a, 0);
}

function fly(r, a, t) {
  var b = 4 * t * (1 - t), v = 4 - 8 * t;
  var x = a.x + a.dx*t*t + a.bend*b, y = a.y + a.dy*t*t - 18*b;
  var angle = Math.atan2(2*t*a.dy - 18*v, 2*t*a.dx + a.bend*v);
  r.mote.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) rotate(' + angle + 'rad) scale(' + (.62 + .5*b) + ')';
}
function tick(now) {
  frame = 0;
  var calm = D.calmFx() || sim !== D.G.sim || document.hidden, busy = false;
  Object.keys(rows).forEach(function (id) {
    var r = rows[id], a = r.anim;
    if (!a) return;
    var elapsed = Math.max(0, now - a.start), t = elapsed - a.flight;
    if (calm || t >= 1050) {
      clean(r); r.anim = null; r.el.classList.remove('arrive'); paint(r,r.to.at); return;
    }
    busy = true;
    if (t < 0) { fly(r, a, elapsed/a.flight); return; }
    if (a.hit && t > 390 && a.shown === r.to.at) return;
    if (!a.hit) {
      clean(r); a.hit = true;
      r.pop.textContent = a.gain < .1 ? '+<0.1' : '+' + (a.gain < 1 ? Math.round(a.gain*10)/10 : Math.round(a.gain));
      r.el.classList.add('arrive');
    }

    var k = Math.min(1, t / 390), end = r.to.at, next = Math.floor(a.from)+1;
    if (k === 1) a.shown = end;
    else if (end < next) a.shown = a.from + (end - a.from)*(1-Math.pow(1-k,3));
    else if (k < .52) a.shown = a.from + (next - a.from)*Math.min(.99999, k/.4);
    else a.shown = Math.floor(end) + (end%1)*(1-Math.pow((1-k)/.48,3));
    paint(r,a.shown);
  });
  if (busy) frame = requestAnimationFrame(tick);
}
function reward(g, e) {
  if (g.sim !== sim || !sim) return;
  var host = document.getElementById('s-game'), now = performance.now(), point, calm = D.calmFx() || document.hidden || host.hidden;
  if (!calm && e.x != null && e.y != null && g.view && g.view.onScreen(e.x,e.y)) {
    var pt = g.view.screenOf(e.x,e.y), cv = document.getElementById('cv').getBoundingClientRect(), h = host.getBoundingClientRect();
    point = {host:host,left:h.left,top:h.top,x:cv.left-h.left+pt.x,y:cv.top-h.top+pt.y-6};
  }
  Object.keys(rows).forEach(function (id) {
    var r = rows[id], before = r.to, to = read(r.who), a = r.anim;
    if (before.at === to.at && before.cap === to.cap) return;
    r.to = to; describe(r);
    if (calm || to.at <= before.at || before.l >= before.cap) {
      clean(r); r.anim = null; r.el.classList.remove('arrive'); paint(r,to.at); return;
    }
    var gain = to.e - before.e;
    for (var l = before.l; l < to.l; l++) gain += D.expNeed(l);

    if (a && !a.hit && now - a.start < a.flight) { a.gain += gain; return; }
    if (a && !a.hit) { clean(r); gain += a.gain; }
    r.from = a ? a.shown : before.at;
    r.el.classList.remove('arrive');
    launch(r, point, now, gain);
    if (!frame) frame = requestAnimationFrame(tick);
  });
}
D.xpHud = { mount:mount, reward:reward };
})(DS);

;document.getElementById('firstLight').parts++;
