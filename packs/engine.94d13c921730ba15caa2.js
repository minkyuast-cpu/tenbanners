

var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var TK = DS.TICK, SK = DS.SKILLS, MT = DS.MT, STEP = 0.05;
var DIR = [[1, 0], [-1, 0], [0, 1], [0, -1]];


DS.BAL = DS.BAL || {};
if (DS.BAL.cmdCast == null) DS.BAL.cmdCast = true;

if (DS.BAL.mercAI == null) DS.BAL.mercAI = true;      // 앞장 태세에서만 (곁에 태세는 2.7.0 그대로)

if (DS.BAL.fix28 == null) DS.BAL.fix28 = true;


if (DS.BAL.ordSafe == null) DS.BAL.ordSafe = true;

if (DS.BAL.manHerb == null) DS.BAL.manHerb = true;

if (DS.BAL.cmdBest == null) DS.BAL.cmdBest = true;

if (DS.BAL.skTune == null) DS.BAL.skTune = true;
if (DS.skTune) DS.skTune(DS.BAL.skTune);


if (DS.BAL.ult == null) DS.BAL.ult = true;
if (DS.BAL.healAlly == null) DS.BAL.healAlly = 0.5;      // 2.1.1: 우리 편 치유 기술·치유 용병의 회복량 배율 (사용자 「힐러가 너무 사기 — 절반쯤」). 필살기·소모품·흡혈·장비 재생은 그대로, 적의 치유도 그대로


if (DS.BAL.ultAuto == null) DS.BAL.ultAuto = false;





function fwOf(u) { return u.fw || 1; }
function fhOf(u) { return u.fh || 1; }
function isBig(u) { return !!u && ((u.fw || 1) > 1 || (u.fh || 1) > 1); }
function dist(a, b) {
  if (!(a.fw || a.fh || b.fw || b.fh)) return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);      // 한 칸끼리 (거의 모든 경우)
  var aw = a.fw || 1, ah = a.fh || 1, bw = b.fw || 1, bh = b.fh || 1;
  return Math.max(0, a.x - (b.x + bw - 1), b.x - (a.x + aw - 1)) + Math.max(0, a.y - (b.y + bh - 1), b.y - (a.y + ah - 1));
}

function dt(x, y, v) { var bw = v.fw || 1, bh = v.fh || 1; return Math.max(0, v.x - x, x - (v.x + bw - 1)) + Math.max(0, v.y - y, y - (v.y + bh - 1)); }

function rd(x, y, u, v) { var aw = u.fw || 1, ah = u.fh || 1, bw = v.fw || 1, bh = v.fh || 1; return Math.max(0, x - (v.x + bw - 1), v.x - (x + aw - 1)) + Math.max(0, y - (v.y + bh - 1), v.y - (y + ah - 1)); }

function nearT(v, x, y) { var bw = v.fw || 1, bh = v.fh || 1; return { x: Math.max(v.x, Math.min(v.x + bw - 1, x)), y: Math.max(v.y, Math.min(v.y + bh - 1, y)) }; }
DS.fpDist = dist; DS.fpBig = isBig; DS.fpNear = nearT; DS.fpTile = dt;
DS.fpCx = function (u) { return u.x + ((u.fw || 1) - 1) / 2; }; DS.fpCy = function (u) { return u.y + ((u.fh || 1) - 1) / 2; };
function has(u, tag) { return u.tags && u.tags.indexOf(tag) >= 0; }

function Sim(o) {
  var rows = o.map, x, y, k;
  this.h = rows.length; this.w = rows[0].length; this.mode = o.mode || 'scn';
  var n = this.w * this.h;
  this.kind = new Array(n); this.cst = [new Float32Array(n), new Float32Array(n), new Float32Array(n), new Float32Array(n)];
  for (y = 0; y < this.h; y++) for (x = 0; x < this.w; x++) {
    var kd = DS.TILE_CH[rows[y][x]] || 'plain', i = y * this.w + x;
    this.kind[i] = kd;
    for (k = 0; k < 4; k++) this.cst[k][i] = DS.COST[kd][k];
  }
  this.units = []; this.byId = {}; this.occ = new Array(n).fill(null);
  this.t = 0; this.ev = []; this.tele = []; this.nid = 1; this.rand = DS.rng(o.seed || 7);
  this.leader = null; this.hunt = false; this.result = null; this.objective = o.objective || null;
  this.waves = (o.waves || []).slice(); this.combat = false; this.acc = 0; this.inv = o.inv || {};
  this.mk = o.mk || function (type, opt) { return DS.enemySpec(type, 1, opt); };
  this._d = new Float64Array(n); this._p = new Int32Array(n); this._st = new Int32Array(n); this.stamp = 0;
  this.dz = { ally: new Uint8Array(n), enemy: new Uint8Array(n) };
  this.sq = []; this.zn = []; this._qid = 0;      // 여러 박자 기술: 기다리는 박자(sq) · 남은 자리(zn) — 아래 「여러 박자」
  this.groups = []; this.chk = 0; this.block = o.block || null; this.hz = []; this._hzC = 0;      // 2.3.0: 땅에 남은 위험 (hazard)
  this.seed0 = o.seed || 7; this._ver = 0; this._allyV = -1; this._ally = null; this._us = []; this.swp = 0;      // 명부가 바뀐 횟수, 살아 있는 아군 목록(캐시), 틱마다 쓰는 임시 목록
  var self = this;
  (o.units || []).forEach(function (s) { self.add(s); });
  (o.spawns || []).forEach(function (g) { self.groups.push(g); self.spawnGroup(g); });
}
DS.Sim = Sim;
DS.bodyDist = dist;
var P = Sim.prototype;

P.emit = function (e) { this.ev.push(e); };
P.drain = function () { var e = this.ev; this.ev = []; return e; };
P.inb = function (x, y) { return x >= 0 && y >= 0 && x < this.w && y < this.h; };
P.at = function (x, y) { return this.inb(x, y) ? this.occ[y * this.w + x] : null; };
P.kindAt = function (x, y) { return this.inb(x, y) ? this.kind[y * this.w + x] : 'wall'; };
P.pass = function (mt, x, y) { return this.inb(x, y) && this.cst[MT[mt]][y * this.w + x] > 0 && !(this.block && this.block[y * this.w + x]); };
P.live = function (side) { return this.units.filter(function (u) { return !u.dead && (!side || u.side === side); }); };
P.cmds = function () { return this.units.filter(function (u) { return !u.dead && u.side === 'ally' && u.role === 'cmd'; }); };
P.q = function (u) { var b = u.buffs.quick; return b ? 1 - b.p / 100 : 1; };






DS.skMp = function (S) { var m = (S && S.mp) || 0; return m && !S.item && DS.BAL.skFree !== false ? Math.round(m * (DS.BAL.skMp || 1.5)) : m; };
P.skFree = function (u, S) { return !!(S && !S.item && DS.BAL.skFree !== false && (u.side === 'ally' || u.role === 'cmd' || u.role === 'merc')); };
DS.skMpU = function (u, S) { return P.skFree(u, S) ? DS.skMp(S) : (S && S.mp) || 0; };      // 그 사람이 내는 마나: 가주 · 용병은 1.5배, 몬스터 · 보스는 예전 값 그대로
P.skCost = function (u, S) { return this.skFree(u, S) ? 0 : S.tick * this.q(u); };
P.skCd = function (u, S) { var c = S.cd || 0; if (S.tick && !S.ult && this.skFree(u, S)) c = Math.max(c, Math.round(S.tick / TK.regen * (DS.BAL.skCdK || 1) * this.q(u) * 10) / 10); if (c && this.tac && !S.ult && !S.item) c = Math.round(c * this.tk(u, 'cd') * 10) / 10; return c; };
P.bf = function (u, s) { var b = u.buffs[s], k = b ? 1 + b.p / 100 : 1, T = this.tac; if (T) k *= this.tk(u, s); return k; };


P.tk = function (u, s) {
  var T = this.tac; if (!T) return 1; var m = u.side === 'ally' ? T.a : T.e, k = 1; if (!m) return 1;
  if (m[s]) k *= m[s];
  if (s === 'atk' && u.side === 'ally') { if (m.heroAtk && u.id === this.heroId) k *= m.heroAtk; if (m.mercAtk && u.role === 'merc') k *= m.mercAtk; if (m.cmdAtk && u.role === 'cmd') k *= m.cmdAtk; }
  return k;
};


P.freeNear = function (x, y, mt, maxR) {
  for (var r = 0; r <= (maxR || 8); r++) {
    var best = null, bd = 1e9;
    for (var dy = -r; dy <= r; dy++) for (var dx = -r; dx <= r; dx++) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
      var nx = x + dx, ny = y + dy;
      if (!this.pass(mt, nx, ny) || this.occ[ny * this.w + nx]) continue;
      var d = Math.abs(dx) + Math.abs(dy) + this.rand() * 0.3;
      if (d < bd) { bd = d; best = { x: nx, y: ny }; }
    }
    if (best) return best;
  }
  return null;
};

P.place = function (u) {
  var w = this.w, W = u.fw || 1, H = u.fh || 1, dx, dy;
  if (W === 1 && H === 1) { this.occ[u.y * w + u.x] = u; return; }
  for (dy = 0; dy < H; dy++) for (dx = 0; dx < W; dx++) this.occ[(u.y + dy) * w + u.x + dx] = u;
};
P.unplace = function (u) {
  var w = this.w, W = u.fw || 1, H = u.fh || 1, dx, dy, j;
  for (dy = 0; dy < H; dy++) for (dx = 0; dx < W; dx++) { j = (u.y + dy) * w + u.x + dx; if (j >= 0 && j < this.occ.length && this.occ[j] === u) this.occ[j] = null; }
};
P.moveTo = function (u, x, y) { this.unplace(u); u.x = x; u.y = y; this.place(u); u._stT = this.t; };      // _stT: 마지막으로 자리를 옮긴 때 (석수의 갈기)

P.fits = function (u, x, y, mt, mode) {
  var W = u.fw || 1, H = u.fh || 1, w = this.w, c = this.cst[MT[mt || u.mt || 'foot']], blk = this.block, dx, dy, j, o;
  if (x < 0 || y < 0 || x + W > w || y + H > this.h) return false;
  for (dy = 0; dy < H; dy++) for (dx = 0; dx < W; dx++) {
    j = (y + dy) * w + x + dx;
    if (!(c[j] > 0) || (blk && blk[j])) return false;
    o = this.occ[j]; if (o && o !== u && !o.dead && !(mode === 2 && o.side !== u.side)) return false;
  }
  return true;
};

P.freeFit = function (u, x, y, maxR, mt) {
  for (var r = 0; r <= (maxR || 8); r++) {
    var best = null, bd = 1e9;
    for (var dy = -r; dy <= r; dy++) for (var dx = -r; dx <= r; dx++) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
      var nx = x + dx, ny = y + dy;
      if (!this.fits(u, nx, ny, mt)) continue;
      var d = Math.abs(dx) + Math.abs(dy) + this.rand() * 0.3;
      if (d < bd) { bd = d; best = { x: nx, y: ny }; }
    }
    if (best) return best;
  }
  return null;
};
P.add = function (s) {
  var u = {}; for (var k in s) u[k] = s[k];
  if (!u.id) u.id = 'u' + (this.nid++);
  var p = isBig(u) ? (this.freeFit(u, u.x || 0, u.y || 0, 8, 'foot') || this.freeFit(u, u.x || 0, u.y || 0, 14, u.mt || 'foot')) : (this.freeNear(u.x || 0, u.y || 0, 'foot', 6) || this.freeNear(u.x || 0, u.y || 0, u.mt || 'foot', 12));
  if (!p) return null;
  u.x = p.x; u.y = p.y; u.home = { x: u.hx != null ? u.hx : p.x, y: u.hy != null ? u.hy : p.y };
  if (u.mhp == null) u.mhp = u.hp; if (u.mmp == null) u.mmp = u.mp || 0;
  if (typeof u.st === 'string') u.stance = u.st;      // 사양의 st 는 지휘관의 태세('side' = 용병을 곁에). 엔진 안에서 st 는 상태이상 표라서 stance 로 옮겨 둔다
  u.gauge = u.gauge == null ? 100 : u.gauge; u.busy = this.rand() * 0.3; u.cd = {}; u.buffs = {}; u.st = {}; u.face = u.side === 'ally' ? 1 : -1;
  u.aggro = false; u.order = null; u.auto = u.auto !== false; u.dead = false; u.tags = u.tags || []; u.skills = u.skills || [];
  u.gcd = 2 + this.rand() * 2; u.seen = 0; u.acc = 0;

  if (u.maLord) u.gcd = 0.6;
  this.units.push(u); this.byId[u.id] = u; this.place(u); this._ver++;
  this.emit({ t: 'spawn', id: u.id });
  if (u.fin === 'herald' && !this.fin && DS.FinalCtl && DS.FINAL && DS.FINAL.on) this.fin = new DS.FinalCtl(this, u);      // 2.9 마지막 싸움 (final.js): 30번의 다섯 막을 엔진 안에서 (엔진 시간 · 엔진 난수만)
  return u;
};
DS.RESPAWN = { t: 120, up: 1, over: 3 };      // 2.14.0: 들판 무리가 다시 모이는 초(예전 50) · 다시 모일 때마다 오르는 레벨 · 지역 최고 레벨을 넘는 폭
P.spawnGroup = function (g) {
  g.alive = 0; g.deadAt = null;
  for (var i = 0; i < g.list.length; i++) {
    var s = this.mk(g.list[i], { x: g.x, y: g.y, grp: g.id, L: g.L, gi: i });      // gi: 무리 안의 차례 (현상 수배의 우두머리는 첫째 하나)
    s.hx = g.x; s.hy = g.y; if (g.ek) { s.ek = g.ek; s.gk = g.gk; s.dk = g.dk; }
    if (g.re && !s.title) s.title = '다시 모인 무리';
    if (this.add(s)) g.alive++;
  }
};
P.remove = function (u) {
  if (!u.dead) this.unplace(u);
  u.dead = true; u.gone = true; delete this.byId[u.id]; this._ver++;
  var i = this.units.indexOf(u); if (i >= 0) this.units.splice(i, 1);
};


P.canSwap = function (u, o) {
  return o.side === u.side && !isBig(u) && !isBig(o) && !o.dead && !o.casting && (o.busy < 0.06 || o.idle) && !(o.order && o.order.t === 'hold') &&
    !(o.swapT > this.t) && !(u.swapT > this.t) && !(o.role === 'cmd' && u.role !== 'cmd') &&
    !(o.id === this.leader && (o.order || this.hunt));      // 길을 가는 선두는 밀어내지 않는다 (뒤따르는 이가 선두를 되돌려 놓아 제자리걸음이 되던 문제)
};


P.flood = function (u, max, mode, danger) {
  var w = this.w, h = this.h, d = this._d, p = this._p, st = this._st, stamp = ++this.stamp, cst = this.cst[MT[u.mt]], blk = this.block;
  if (!this._hk) { this._hk = new Float64Array(w * h * 4 + 8); this._hi = new Int32Array(w * h * 4 + 8); this._out = new Int32Array(w * h); }
  var hk = this._hk, hi = this._hi, out = this._out, hn = 0, on = 0, s = u.y * w + u.x, n, i, k, par, c, big = isBig(u), BW = u.fw || 1, BH = u.fh || 1;
  d[s] = 0; p[s] = -1; st[s] = stamp; hk[0] = 0; hi[0] = s; hn = 1;
  while (hn) {

    k = hk[0]; i = hi[0];
    var lk = hk[hn - 1], li = hi[hn - 1]; n = --hn;
    if (n) {
      var a = 0;
      for (;;) {
        var l = 2 * a + 1; if (l >= n) break;
        var r = l + 1; c = (r < n && hk[r] < hk[l]) ? r : l;
        if (hk[c] >= lk) break;
        hk[a] = hk[c]; hi[a] = hi[c]; a = c;
      }
      hk[a] = lk; hi[a] = li;
    }
    if (k > d[i]) continue;
    out[on++] = i;
    var x = i % w, y = (i - x) / w;
    for (var q = 0; q < 4; q++) {
      var nx = x + DIR[q][0], ny = y + DIR[q][1];
      if (nx < 0 || ny < 0 || nx + BW > w || ny + BH > h) continue;
      var j = ny * w + nx;
      if (big) { c = this.bigCost(u, nx, ny, cst, mode); if (!c) continue; }
      else {
      c = cst[j];
      if (!c || (blk && blk[j])) continue;
      var o = this.occ[j];
      if (o && o !== u) {
        if (o.side !== u.side) { if (mode !== 2) continue; c += 8; }
        else { if (!mode && !this.canSwap(u, o)) continue; c += 2; }
      }
      }
      var nd = k + c; if (danger) nd += danger[j]; if (nd > max) continue;
      if (st[j] !== stamp || nd < d[j]) {
        st[j] = stamp; d[j] = nd; p[j] = i;
        n = hn++;
        while (n > 0) { par = (n - 1) >> 1; if (hk[par] <= nd) break; hk[n] = hk[par]; hi[n] = hi[par]; n = par; }
        hk[n] = nd; hi[n] = j;
      }
    }
  }
  return out.subarray(0, on);
};

P.bigCost = function (u, x, y, cst, mode) {
  var W = u.fw || 1, H = u.fh || 1, w = this.w, blk = this.block, mx = 0, add = 0, dx, dy, j, c, o;
  cst = cst || this.cst[MT[u.mt]];
  for (dy = 0; dy < H; dy++) for (dx = 0; dx < W; dx++) {
    j = (y + dy) * w + x + dx; c = cst[j];
    if (!c || (blk && blk[j])) return 0;
    if (c > mx) mx = c;
    o = this.occ[j];
    if (o && o !== u && !o.dead) { if (mode === 2 && o.side !== u.side) add = 8; else return 0; }
  }
  return mx + add;
};



P.paced = function (u) {
  if (this.mode === 'town') return false;
  if (u.side === 'enemy') return true;
  if (!this.combat) return false;
  if (DS.BAL.engR === 0) return true;      // 예전 규칙 (비교용)
  var R = DS.BAL.engR || 7, a = this.units;
  for (var i = 0; i < a.length; i++) { var e = a[i]; if (!e.dead && e.side === 'enemy' && (e.aggro || e.role === 'boss') && dist(e, u) <= R) return true; }
  return false;
};
P.stepCost = function (u, j) {
  if (!this.paced(u)) return 0;
  var c = this.cst[MT[u.mt]][j];
  if (isBig(u)) { var x = j % this.w; c = this.bigCost(u, x, (j - x) / this.w, null, 0) || c; }
  return TK.step * c * u.mv * this.q(u);
};
P.wait = function (u, t) { u.busy = t || 0.12; u.idle = true; };
P.step = function (u, j) {
  var c = this.stepCost(u, j);
  if (u.gauge < c) { this.wait(u); return false; }
  var o = this.occ[j], w = this.w, fx = u.x, fy = u.y, x = j % w, y = (j - x) / w;
  if (u.leash) { var L = u.leash, d1 = Math.abs(x - L.x) + Math.abs(y - L.y); if (d1 > L.r && d1 > Math.abs(fx - L.x) + Math.abs(fy - L.y)) { this.wait(u, 0.25); return false; } }      // 2.9 사슬: 매인 자리에서 r 칸 밖으로는 나서지 않는다
  if (isBig(u)) {      // 2.3.0 큰 몸: 몸 전체가 들어갈 때만 (자리 바꾸기 없음)
    if (!this.fits(u, x, y)) { this.wait(u, 0.2); return false; }
    this.moveTo(u, x, y); if (x !== fx) u.face = x > fx ? 1 : -1;
    u.gauge -= c;
    var bdur = 0.26 * Math.max(0.8, Math.min(1.5, (this.bigCost(u, x, y, null, 0) || 1) * u.mv));
    u.busy = bdur; this.emit({ t: 'move', id: u.id, x: x, y: y, dur: bdur });
    return true;
  }
  if (o && o !== u) {
    if (!this.canSwap(u, o)) { this.wait(u, 0.2); return false; }
    this.occ[fy * w + fx] = o; o.x = fx; o.y = fy; o.swapT = this.t + 0.8; o.busy = Math.max(o.busy, 0.16); o.idle = false;
    this.emit({ t: 'move', id: o.id, x: fx, y: fy, dur: 0.16 });
  } else this.occ[fy * w + fx] = null;
  this.occ[j] = u; u.x = x; u.y = y; if (x !== fx) u.face = x > fx ? 1 : -1; u._stT = this.t;
  if (this.gap) DS.gapFoot(this,u,fy);
  if (this.sky && this.sky.engaged && u.order && u.order.t === 'move') DS.skyField.evade(this,u,fx,fy);
  u.gauge -= c;
  var fast = !c && !this.paced(u);
  var dur = (fast ? 0.13 : 0.2) * Math.max(0.8, Math.min(1.5, this.cst[MT[u.mt]][j] * u.mv));
  u.busy = dur; this.emit({ t: 'move', id: u.id, x: x, y: y, dur: dur });
  return true;
};


P.go = function (u, score, max) {

  if (DS.BAL.fix28 && u.gauge < 100 && this.paced(u) && !this.canStep(u)) { this.wait(u); return 'wait'; }
  var list = this.flood(u, max || 30), w = this.w, best = -1, bs = Infinity, hs = Infinity, self = u.y * w + u.x, dz = this.dz[u.side], safe = !dz[self] && !isBig(u);      // 2.3.0: 큰 몸은 붉은 칸을 가리지 않는다 (피하지 않는다)
  for (var n = 0; n < list.length; n++) {
    var i = list[n]; if (this.occ[i] && this.occ[i] !== u) continue;
    var x = i % w, s = score(x, (i - x) / w, this._d[i], i);
    if (s == null) continue;
    if (safe && dz[i]) { if (s < hs) hs = s; continue; }
    if (s < bs) { bs = s; best = i; }
  }
  if (best < 0 || best === self) { if (hs < bs) { this.wait(u, 0.15); return 'wait'; } return 'here'; }
  var j = best; while (this._p[j] !== self) j = this._p[j];
  if (safe && dz[j]) { this.wait(u, 0.15); return 'wait'; }
  return this.step(u, j) ? 'step' : 'wait';
};

P.canStep = function (u) {
  var w = this.w, c = this.cst[MT[u.mt]], k = TK.step * u.mv * this.q(u), x, y, j, q;
  for (q = 0; q < 4; q++) { x = u.x + DIR[q][0]; y = u.y + DIR[q][1]; if (x < 0 || y < 0 || x >= w || y >= this.h) continue; j = y * w + x; if (c[j] > 0 && u.gauge >= k * c[j]) return true; }
  return false;
};
P.adj = function (u, j) { var x = j % this.w; return Math.abs(x - u.x) + Math.abs((j - x) / this.w - u.y) === 1; };

P.burns = function (u) { return !has(u, 'fly') && u.passive !== 'fireborn'; };
P.goNear = function (u, tx, ty, r, max) {
  var dz = this.dz[u.side], kind = this.kind, hot = this.burns(u);
  var bg = isBig(u), pt = { x: tx, y: ty };
  return this.go(u, function (x, y, c, i) {
    var d = bg ? rd(x, y, u, pt) : Math.abs(x - tx) + Math.abs(y - ty);
    return (d <= r ? c * 0.2 : d * 100 + c) + (dz[i] ? 400 : 0) + (hot && kind[i] === 'lava' ? 3 : 0);      // 같은 값이면 용암 위에 서지 않는다
  }, max);
};




if (DS.BAL.combo === undefined) DS.BAL.combo = { win: 3, k: [0, 0.2, 0.4], max: 3 };
P.combo = function (u, v, S) {
  var B = DS.BAL.combo; if (!B || !S || S.item || u.role !== 'cmd' || (this.five ? u.side === v.side : u.side !== 'ally' || v.side !== 'enemy')) return 1;
  var c = v.cmb, t = this.t;
  if (c && t - c.t <= B.win) {
    if (c.by === u.id) return 1 + (B.k[c.n - 1] || 0);
    var ids = c.ids || {}, fresh = !ids[u.id], n = fresh ? Math.min(B.max, c.n + 1) : c.n; if (c.by != null) ids[c.by] = 1; ids[u.id] = 1;      // 4.2.0: 이미 이은 사람이 다시 쳐도 단계는 오르지 않는다 (둘이 번갈아 쳐서 셋째 단계에 닿던 것)
    v.cmb = { n: n, by: u.id, t: t, from: c.by, ids: ids };
    if (fresh || n >= B.max) {
      this.cmbN = (this.cmbN || 0) + 1; if (n > (this.cmbTop || 0)) this.cmbTop = n;
      this.emit({ t: 'combo', id: v.id, by: u.id, from: c.by, n: n });
    }
    return 1 + (B.k[n - 1] || 0);
  }
  v.cmb = { n: 1, by: u.id, t: t, ids: {} }; v.cmb.ids[u.id] = 1;
  return 1;
};

P.calc = function (u, v, m, type, stat, flat) {
  type = type || u.dtype || 'phys';
  var A = flat ? 30 + 4.5 * u.L : stat === 'atk' ? u.atk : stat === 'mix' ? (u.atk + u.mag) * 0.6 : (type === 'phys' ? u.atk : u.mag);
  var D = type === 'phys' ? v.def : v.res;
  if (!flat) A *= this.bf(u, 'atk');
  if (u.trait === 'brave' && u.hp < u.mhp * 0.5) A *= 1.2;
  D *= this.bf(v, 'def');
  if (type === 'phys' && v._snT > this.t) D *= 1 - Math.min(0.4, v._snN * v._snP);      // 전설 손질: 곡괭이로 깬 방어 (sunder — 맞은 적에게만 남는다)
  var raw = A * m, dmg = Math.max(raw * 0.15, raw - D * 0.5);
  if (type === 'phys') {
    if (DS.COUNTER[u.kind] === v.kind) dmg *= 1.25;
    if (u.atkKind === 'arrow' && has(v, 'fly')) dmg *= 1.5;
    if (has(v, 'ethereal')) dmg *= 0.5;
  }
  if (type === 'holy' && (has(v, 'undead') || has(v, 'demon'))) dmg *= 1.5;
  if (!has(v, 'fly')) {
    var k = this.kind[v.y * this.w + v.x];
    if (k === 'forest') dmg *= 0.8; else if (k === 'hill') dmg *= 0.9; else if (k === 'swamp') dmg *= 1.1;
    if (v.passive === 'marine' && (k === 'water' || k === 'ford')) dmg *= 0.75;
  }
  if (u.passive === 'marine') { var ku = this.kind[u.y * this.w + u.x]; if (ku === 'water' || ku === 'ford') dmg *= 1.25; }
  if (u.fx) {      // 장비의 효과 묶음 (없으면 아무 일도 없다)
    if (u.fx.bossDmg && v.role === 'boss') dmg *= 1 + u.fx.bossDmg;
    if (u.fx.slay) for (var tg in u.fx.slay) if (has(v, tg)) dmg *= 1 + u.fx.slay[tg];

    if (u.fx.exec && v.hp < v.mhp * 0.3) dmg *= 1 + u.fx.exec;
    if (u.fx.rage && u.mhp) dmg *= 1 + u.fx.rage * Math.max(0, 1 - u.hp / u.mhp);
    if (u.fx.lone && this.alone(u)) dmg *= 1 + Math.min(0.5, u.fx.lone);
    if (u.fx.pair && this.paired(u)) dmg *= 1.15;

    if (u.fx.far) { var fdd = dist(u, v); if (fdd > 1) dmg *= 1 + u.fx.far * Math.min(5, fdd - 1); }
    if (u.fx.mpDmg && u.mmp) dmg *= 1 + u.fx.mpDmg * Math.max(0, Math.min(1, u.mp / u.mmp));
    if (u.fx.rampUp && u._cbT != null) dmg *= 1 + u.fx.rampUp * Math.min(6, Math.floor((this.t - u._cbT) / 5));
    if (u.fx.giant && v.mhp > u.mhp) dmg *= 1 + u.fx.giant;
    if (u.fx.moonPhase && this.moonFull()) dmg *= 1 + u.fx.moonPhase;
  }
  if (u._flT > this.t) dmg *= 1 - u._flP;      // 전설 손질: 밀가루를 뒤집어쓴 적은 덜 아프게 친다 (flour)
  if (this.five || u.side === 'ally') { var bnl = this.fxNear('banner', u.side); for (var bi = 0; bi < bnl.length; bi++) { var bnr = bnl[bi]; if (!bnr.dead && (bnr === u || (u.role === 'cmd' && dist(bnr, u) <= 2))) { dmg *= 1 + Math.min(0.2, bnr.fx.banner); break; } } }      // 깃발 아래 (banner)
  if (v.st && v.st.mark) dmg *= 1 + (v.st.mark.p || 20) / 100;      // 2.2.6 표식 (궁병): 누구에게나 더 아프게 맞는다
  if (v.fx) {      // 2.1.0: 받는 쪽 장비 훅 (홀로·짝)
    if (v.fx.lone && this.alone(v)) dmg *= 1 - Math.min(0.5, v.fx.lone);
    if (v.fx.pair && this.paired(v)) dmg *= 0.9;
    if (v.fx.moonPhase && !this.moonFull()) dmg *= 1 - v.fx.moonPhase;      // 전설 손질: 기우는 달 · 버티고 선 돌짐승
    if (v.fx.stand) dmg *= 1 - Math.min(0.4, v.fx.stand) * Math.min(4, Math.floor((this.t - (v._stT || 0)) / 2)) / 4;
  }
  if (this.five || v.side === 'ally') { var cvl = this.fxNear('cover', v.side); for (var ci0 = 0; ci0 < cvl.length; ci0++) { var cvr = cvl[ci0]; if (cvr !== v && !cvr.dead && dist(cvr, v) <= 1) { dmg *= 1 - Math.min(0.3, cvr.fx.cover); this.gfx(cvr, 'cover', v.id); break; } } }      // 품이 큰 흉갑 (cover)
  if ((u.trP || v.trP || (this.tri && this.tri.solo)) && this.trioMul) dmg *= this.trioMul(u, v);      // 삼합 효과 (trio.js)
  dmg *= 0.92 + this.rand() * 0.16;
  return Math.max(1, Math.round(dmg));
};


P.alone = function (u) {
  if (u._alT === this.t) return u._al;
  var near = 0, cm = 0, us = this.units, o;
  for (var i = 0; i < us.length; i++) { o = us[i]; if (o === u || o.dead || o.side !== u.side || o.role !== 'cmd') continue; cm++; if (Math.abs(o.x - u.x) + Math.abs(o.y - u.y) <= 2) near++; }
  u._alT = this.t; u._al = near === 0 || cm === 0;
  return u._al;
};

P.paired = function (u) {
  if (u._prT === this.t) return u._pr;
  var key = String(u.fx.pair), k0 = key.split('.')[0], us = this.units, o, ok = false;
  for (var i = 0; i < us.length && !ok; i++) { o = us[i]; if (o !== u && !o.dead && o.side === u.side && o.fx && o.fx.pair && String(o.fx.pair) !== key && String(o.fx.pair).split('.')[0] === k0) ok = true; }
  u._prT = this.t; u._pr = ok;
  return ok;
};

P.drainOf = function (u) { return (u.drain || 0) + (u.fx && u.fx.killDrain ? u.fx.killDrain * (u.fxK || 0) : 0); };
P.ultCtl = function (u) { return this.ctl ? u.id === this.ctl : !!u.hero; };      // 2.1.0: 스스로 누르는 봇(DS.BAL.ultAuto)도 조작하는 한 사람만 — 지정이 없으면 맹주



P.ultSelf = function (u) {
  if (DS.BAL.ultAuto && this.ultCtl(u)) return true;
  if (DS.BAL.ultSelf === false || !u.auto || u.arena || u.side !== 'ally' || u.role !== 'cmd') return false;
  return !(this.t - (this._ultT == null ? -1e9 : this._ultT) < (DS.ULT.autoGap || 0));
};
P.ultUp = function (u) { return (u.ultR || 1) * (u.fx && u.fx.ultUp ? 1 + u.fx.ultUp : 1) * (this.tac ? this.tk(u, 'ult') : 1); };      // 필살 게이지가 차는 빠르기 (별빛 로브 등)


P.pierceAt = function (u, x, y, v, me) {
  var ax = v.x - x, ay = v.y - y, sx = Math.abs(ax) >= Math.abs(ay) ? (ax > 0 ? 1 : -1) : 0, sy = sx ? 0 : (ay > 0 ? 1 : -1);
  for (var k = 1; k <= 2; k++) {
    var px = v.x + sx*k, py = v.y + sy*k, pw = this.inb(px,py) ? this.occ[py*this.w+px] : null;
    if (pw && !pw.dead && pw.side !== u.side && pw !== me) return { x:px, y:py, unit:pw };
  }
  return null;
};
P.fxSpread = function (u, v, dmg) {
  var self = this, hit = function (x, y, k) {
    if (!self.inb(x, y)) return; var w = self.occ[y * self.w + x];
    if (w && !w.dead && w.side !== u.side && w !== v && w !== v.me) { if (!said[k0]) { said[k0] = 1; self.gfx(u, k0, w.id); } self.hurt(w, Math.max(1, Math.round(dmg * k)), u, { type: u.dtype }); if (self.drainOf(u)) self.leech(u, dmg * k * self.drainOf(u)); }
  }, said = {}, k0 = 'pierce';
  if (u.fx.pierce) {      // 맞힌 적 뒤로 두 칸 안의 첫 적 하나
    var back = this.pierceAt(u,u.x,u.y,v,v.me);
    if (back) hit(back.x,back.y,Math.min(1,u.fx.pierce));
  }
  k0 = 'splash'; if (u.fx.splash) DIR.forEach(function (d) { hit(v.x + d[0], v.y + d[1], Math.min(0.8, u.fx.splash)); });
};



P.fxNear = function (key, side) {
  var c = this._fxn;
  if (!c || c.t !== this.t) c = this._fxn = { t: this.t };
  var k = key + ':' + side; if (c[k]) return c[k];
  var o = [], us = this.units; for (var i = 0; i < us.length; i++) { var x = us[i]; if (!x.dead && x.side === side && x.fx && x.fx[key]) o.push(x); }
  return (c[k] = o);
};
P.moonFull = function () { return Math.floor(this.t / 8) % 2 === 0; };      // 달의 창: 8초마다 차고 기운다

P.gfx = function (u, k, tid, v) { var e = { t: 'gearfx', id: u.id, k: k }; if (tid != null) e.tid = tid; if (v != null) e.v = v; this.emit(e); };

P.fxAtkMul = function (u, v) {
  var f = u.fx, k = 1;
  if (f.firstHit) { var fh = u._fh || (u._fh = {}); if (!fh[v.id]) { fh[v.id] = 1; k *= 1 + Math.min(1, f.firstHit); this.gfx(u, 'firstHit', v.id); } }
  if (f.stackHit) { var sk = u._sk, sn0 = sk && sk.id === v.id ? sk.n : -1; if (sk && sk.id === v.id) sk.n = Math.min(5, sk.n + 1); else sk = u._sk = { id: v.id, n: 0 }; k *= 1 + Math.min(0.1, f.stackHit) * sk.n; if (sk.n > sn0 && sk.n > 0) this.gfx(u, 'stackHit', v.id, sk.n); }
  return k;
};

P.push1 = function (u, v) {
  if (v.dead || v.role === 'boss' || isBig(v)) return false;
  var un = nearT(u, v.x, v.y), dx = 0, dy = 0;
  if (Math.abs(v.x - un.x) >= Math.abs(v.y - un.y)) dx = v.x >= un.x ? 1 : -1; else dy = v.y >= un.y ? 1 : -1;
  var nx = v.x + dx, ny = v.y + dy;
  if (!this.pass(v.mt, nx, ny) || this.occ[ny * this.w + nx]) return false;
  this.moveTo(v, nx, ny); v.gauge = Math.max(0, v.gauge - 10);
  this.emit({ t: 'knock', id: v.id, x: v.x, y: v.y });
  return true;
};

P.fxOnHit = function (u, v, dmg, crit) {
  var f = u.fx, t = this.t, self = this, i, x;

  if (f.far && dist(u, v) >= 3) this.gfx(u, 'far', v.id);
  if (f.giant && v.mhp > u.mhp && u._gtI !== v.id) { u._gtI = v.id; this.gfx(u, 'giant', v.id); }
  if (f.exec && (v.dead ? 0 : v.hp) + dmg < v.mhp * 0.3) this.gfx(u, 'exec', v.id);
  if (f.slay) for (var sl in f.slay) if (has(v, sl)) { this.gfx(u, 'slay', v.id); break; }
  if (f.critX && crit) this.gfx(u, 'critX', v.id);
  if (!v.dead) {
    if (f.flour) { if (!(v._flT > t)) this.gfx(u, 'flour', v.id); v._flT = t + 3; v._flP = Math.min(0.3, f.flour); }
    if (f.sunder) { var sn1 = v._snT > t ? v._snN : 0; v._snN = v._snT > t ? Math.min(5, v._snN + 1) : 1; v._snT = t + 8; v._snP = Math.min(0.08, f.sunder); if (v._snN > sn1) this.gfx(u, 'sunder', v.id, v._snN); }
    if (f.markHit && !v.st.mark) { if (this.addStatus(v, 'mark', 6, Math.round(Math.min(0.2, f.markHit) * 100), this.five || u.side === 'ally' ? u.id : null)) this.gfx(u, 'markHit', v.id); }
    if (f.burnHit && this.rand() < Math.min(0.5, f.burnHit)) { if (this.addStatus(v, 'burn', 6, 3, this.five || u.side === 'ally' ? u.id : skySource(this,u))) this.gfx(u, 'burnHit', v.id); }
    if (f.gaugeSap) { v.gauge = Math.max(0, v.gauge - (v.role === 'boss' ? f.gaugeSap / 2 : f.gaugeSap)); this.gfx(u, 'gaugeSap', v.id); }
    if (f.knock && this.rand() < Math.min(0.4, f.knock)) { if (this.push1(u, v)) this.gfx(u, 'knock', v.id); }
    if (f.critTwin && crit && !this.result) { this.emit({ t: 'gearfx', id: u.id, k: 'critTwin', tid: v.id }); this.hurt(v, Math.max(1, Math.round(dmg * Math.min(1, f.critTwin))), u, { type: u.dtype, crit: true }); }
    if (f.grind && !v.dead && !this.result) { u._gr = (u._gr || 0) + 1; if (u._gr % 3 === 0) { this.emit({ t: 'gearfx', id: u.id, k: 'grind', tid: v.id }); this.hurt(v, Math.max(1, Math.round(dmg * Math.min(1, f.grind))), u, { type: u.dtype }); } }
  }
  if (u.dead || this.result) return;
  if (f.hitGauge && this.rand() < Math.min(0.3, f.hitGauge)) { u.gauge = Math.min(100, u.gauge + 25); this.emit({ t: 'gearfx', id: u.id, k: 'hitGauge' }); }
  if (crit && f.critChain) {      // 구름 망루 권갑: 치명타에서 번개가 곁의 적 둘에게
    var hit = [v], from = v;
    for (var n = 0; n < 2 && !this.result; n++) {
      var nx = null, nd = 99;
      for (i = 0; i < this.units.length; i++) { x = this.units[i]; if (x.dead || x.side === u.side || x.side === 'neutral' || hit.indexOf(x) >= 0) continue; var dd = dist(from, x); if (dd <= 3 && dd < nd) { nd = dd; nx = x; } }
      if (!nx) break;
      if (!n) this.gfx(u, 'critChain', v.id);
      hit.push(nx); this.emit({ t: 'chain', id: u.id, a: from.id, b: nx.id });
      this.hurt(nx, Math.max(1, Math.round(dmg * Math.min(1, f.critChain))), u, { type: 'magic' });
      from = nx;
    }
  }
  if (crit && f.healCrit && !u.dead) { var mt = this.mendTgt(u, 3); if (mt) { this.gfx(u, 'healCrit', mt.id); this.emit({ t: 'mend', id: u.id, tid: mt.id }); this.heal(mt, dmg * Math.min(0.6, f.healCrit)); } }
  if (f.quake && !u.dead && !this.result) {      // 울림뿔 메이스: 네 번째마다 곁의 적 모두
    u._qk = (u._qk || 0) + 1;
    if (u._qk % 4 === 0) {
      this.emit({ t: 'gearfx', id: u.id, k: 'quake' });
      this.units.slice().forEach(function (e) {
        if (e.dead || e.side === u.side || e.side === 'neutral' || dist(u, e) > 1 || self.result) return;
        self.hurt(e, self.calc(u, e, (u.basic || 1) * Math.min(1, f.quake)), u, { type: u.dtype });
        if (!e.dead) e.gauge = Math.max(0, e.gauge - (e.role === 'boss' ? 5 : 10));
      });
    }
  }
};

P.fxGuard = function (v, dmg, src, o) {
  var f = v.fx;
  if (f.shed && src && src !== v && o.type !== 'poison' && o.type !== 'burn' && this.t >= (v._shT || 0)) {
    v._shT = this.t + 12; var cut = Math.round(dmg * Math.min(1, f.shed)); dmg -= cut;
    this.emit({ t: 'gearfx', id: v.id, k: 'shed', v: cut });
    if (dmg <= 0) { this.emit({ t: 'miss', id: v.id, by: src.id }); return 0; }
  }
  if (f.capHit) { var cap = v.mhp / (v.hpK || 1) * 0.15; if (dmg > cap) { dmg = Math.round(cap + (dmg - cap) * (1 - Math.min(0.6, f.capHit))); this.gfx(v, 'capHit'); } }
  if (f.manaShield && v.mmp && v.mp > 0) {
    var part = dmg * Math.min(0.4, f.manaShield), cost = part / (v.mhp || 1) * v.mmp * 2;
    if (cost > v.mp) { part *= v.mp / cost; cost = v.mp; }
    v.mp = Math.max(0, v.mp - cost); dmg = Math.max(0, o.pool ? DS.tempoRound(o.pool,'manaShield',dmg-part) : Math.round(dmg - part)); if (part >= 1) this.gfx(v, 'manaShield');
  }
  return dmg;
};

P.fxShare = function (v, dmg, src, o) {
  var gl = this.fxNear('guardAlly', v.side);
  for (var i = 0; i < gl.length; i++) {
    var gd = gl[i]; if (gd === v || gd.dead || gd.role !== 'cmd' || dist(gd, v) > 2) continue;
    var share = dmg * Math.min(0.3, gd.fx.guardAlly);
    var sh = o.pool ? DS.tempoRound(o.pool,'guard',share) : Math.round(share); if (sh <= 0) break;
    this.emit({ t: 'gearfx', id: gd.id, k: 'guardAlly', tid: v.id, v: sh });
    this.hurt(gd, sh, src, { type: o.type, refl: true, repeat:o.repeat });
    return dmg - sh;
  }
  return dmg;
};

P.fxCleanse = function (u) {
  var self = this, k = Math.min(0.2, u.fx.ultCleanse);
  this.emit({ t: 'aura', id: u.id, r: 3 }); this.gfx(u, 'ultCleanse');
  this.units.forEach(function (f) { if (f.dead || f.side !== u.side || dist(u, f) > 3) return; f.st = {}; for (var b in f.buffs) if (f.buffs[b].p < 0) delete f.buffs[b]; self.heal(f, f.mhp / (f.hpK || 1) * k); });
};

P.fxTick = function (u, peace, dt) {
  var f = u.fx, self = this;
  if (peace) { if (u._cbT != null) { u._cbT = null; u._und = 0; u._slw = 0; u._fh = null; u._sk = null; u._qk = 0; u._gr = 0; u._mnF = null; u._stM = null; u._rpN = 0; u._mpF = false; u._alF = false; u._gtI = null; } return; }
  if (u._cbT == null) {
    u._cbT = this.t; u._tnT = this.t + 2; u._wsT = this.t + 8; u._tlA = 0;
    if (f.fightGauge && u.gauge < 100) { u.gauge = Math.min(100, u.gauge + Math.min(60, f.fightGauge)); this.gfx(u, 'fightGauge'); }      // 2.14.0: 싸움이 붙으면 게이지를 얹고 시작한다 (외눈 늑대 가죽옷 · 채비한 · 바람 방울)
    if (f.banner) this.gfx(u, 'banner');      // 싸움이 붙을 때 한 번: 깃발 · 짝
    if (f.pair && this.paired(u)) this.gfx(u, 'pair');
  }

  if (f.moonPhase) { var mf = this.moonFull(); if (u._mnF !== mf) { u._mnF = mf; this.gfx(u, 'moonPhase', null, mf ? 1 : 0); } }
  if (f.stand) { var sl = Math.min(4, Math.floor((this.t - (u._stT || 0)) / 2)); if (sl >= 4 && u._stM !== 4) this.gfx(u, 'stand'); u._stM = sl; }
  if (f.rampUp) { var rn = Math.min(6, Math.floor((this.t - u._cbT) / 5)); if (rn !== (u._rpN || 0)) { u._rpN = rn; if (rn) this.gfx(u, 'rampUp', null, rn); } }
  if (f.mpDmg) { var mfl = !!(u.mmp && u.mp >= u.mmp * 0.95); if (mfl && !u._mpF) this.gfx(u, 'mpDmg'); u._mpF = mfl; }
  if (f.lone) { var lo = this.alone(u); if (lo && !u._alF) this.gfx(u, 'lone'); u._alF = lo; }
  if (f.toll) {
    u._tlA += dt;
    if (u._tlA >= 1) { u._tlA -= 1; var tln = 0; this.units.slice().forEach(function (e) { if (e.dead || e.side === u.side || e.side === 'neutral' || dist(u, e) !== 1 || self.result) return; tln++; self.hurt(e, self.calc(u, e, Math.min(0.5, f.toll)), u, { type: u.dtype, refl: true }); }); if (tln && !u.dead) this.gfx(u, 'toll', null, tln); }
  }
  if (f.tauntT && this.t >= u._tnT) {
    u._tnT = this.t + 8;
    var tl = this.units.filter(function (e) { return !e.dead && e.side !== u.side && e.side !== 'neutral' && dist(u, e) <= 2; });
    tl.forEach(function (e) { var d = Math.min(5, f.tauntT); e.hate = u.id; e.hateT = self.t + (e.role === 'boss' ? d / 2 : d); e.hateP = 40; });
    if (tl.length) { this.emit({ t: 'taunt', id: u.id, n: tl.length, ids: tl.map(function (e) { return e.id; }), sk: 1, g: 1 }); this.gfx(u, 'tauntT', null, tl.length); }
  }
  if (f.wash && this.t >= u._wsT) {
    u._wsT = this.t + 8; u.st = {}; for (var b in u.buffs) if (u.buffs[b].p < 0) delete u.buffs[b];
    this.emit({ t: 'gearfx', id: u.id, k: 'wash' }); this.heal(u, u.mhp / (u.hpK || 1) * Math.min(0.06, f.wash));
  }
};
P.rouse = function (e) {
  if (e.sky && !(this.sky && this.sky.engaged)) return;      // 순찰 중에는 다른 무리와의 싸움에 끼지 않는다
  if (e.aggro || e.side !== 'enemy') return;
  var self = this;
  this.units.forEach(function (o) {
    if (o.dead || o.side !== 'enemy' || o.aggro) return;
    if (o === e || (e.grp != null && o.grp === e.grp && !(o.calmT > self.t))) { o.aggro = true; o.stuck = 0; if (o.treasure) o.calmT = 0; o.busy = Math.min(o.busy, 0.25 + self.rand() * 0.3); self.emit({ t: 'aggro', id: o.id }); }      // 5.40.0: 보물 지기는 맞아서 깨면 여느 적처럼 싸운다
  });
  this.combat = true;
  this.hushT = 0;      // 연막 주머니는 싸움이 붙으면 끝난다
};

function skySource(sim,u) {
  var b = sim.sky && sim.sky.u;
  return b && u && (u === b || u.owner === b.id) ? b.id : null;
}
P.hurt = function (v, dmg, src, o) {
  if (src && src.sky && src.dead) return;      // 앞 대상의 반격에 쓰러진 천마의 남은 타격
  if (o && (o.pool || o.cov) && dmg<=0) return;
  if (v.dead || v.veil) return;      // 2.9 veil: 막 사이에 물러나 있는 이 (30번 무릎 꿇은 김철수) — 맞지 않는다
  o = o || {};
  if (this.tac && this.tac.a && this.tac.a.heroTake && v.id === this.heroId && dmg > 0 && !o.refl) dmg = o.pool ? DS.tempoRound(o.pool,'heroTake',dmg*this.tac.a.heroTake) : Math.round(dmg * this.tac.a.heroTake);      // 3.3.0 작전 카드 「선봉」
  if (v._invT > this.t) return;      // 전설 손질: 안개 수의 — 버틴 뒤 잠깐은 맞지 않는다
  if (src && !o.refl && (this.five || v.side === 'ally') && v.role === 'cmd' && dmg > 1) dmg = this.fxShare(v, dmg, src, o);      // 맏이의 갑옷
  if (v.fx && dmg > 0) { dmg = this.fxGuard(v, dmg, src, o); if (dmg <= 0) return; }
  this._hv = (this._hv || 0) + 1;
  var sb = v.buffs && v.buffs.shd;      // 2.2.6 보호막 (버프 shd — p 가 남은 막는 양): 피해를 먼저 받아 낸다
  if (sb && dmg > 0 && dmg < v.mhp * 50) {
    var ab = Math.min(dmg, Math.max(0, sb.p)); sb.p -= ab; dmg -= ab;
    if (ab > 0) this.emit({ t: 'shd', id: v.id, v: Math.round(ab), end: sb.p <= 0, repeated:!!o.repeat });
    if (sb.p <= 0) { delete v.buffs.shd; this.emit({ t: 'buffEnd', id: v.id, s: 'shd' }); }
    if (dmg <= 0) { if (!o.repeat && src && src.ult && src !== v && o.type !== 'reflect') src.uc = Math.min(100, (src.uc || 0) + DS.ULT.hitGain * this.ultUp(src)); return; }
  }

  if (dmg > 0 && v.gold && v.side === 'enemy' && !v.summoned && v.pouchOwner === undefined && (this.mode === 'zone' || this.mode === 'scn')) {
    var pouch = this.units.find(function (u) { return u.side === 'ally' && !u.dead && u.role === 'cmd' && u.fx && u.fx.huntGold; });
    v.pouchOwner = pouch ? pouch.id : null;
  }
  if (this.fiveGuard) dmg = this.fiveGuard(v, dmg, src, o);      // 회피와 보호막을 거쳐 실제로 맞는 한 번만
  if (this.sky && this.sky.engaged && dmg > 0 && (v.sky || v.side === 'ally')) {
    dmg = DS.skyField.guard(this, v, dmg, src);
    if (!dmg) return;
  }
  var hpBefore = v.hp;
  if (v.sky && this.sky && src && src.side === 'ally' && dmg > 0) this.sky.last = src;
  v.hp -= dmg; this.lastHit = this.t; if (v.side === 'ally' && dmg > 0) this.hitT = this.t;      // 2.18.0: 우리 편이 마지막으로 맞은 때 (마을 이동은 이 뒤 3초부터)
  if (!o.repeat && this.tacAim && this.tacAim.marks && dmg > 0 && !o.refl && o.type !== 'reflect' && o.type !== 'poison' && o.type !== 'burn') DS.tacContact(this,v,src);
  if (v.fx && v.hp > 0) {      // 전설 손질: 마지막 비늘(보호막) · 맞으며 크는 막내
    if (v.fx.shieldLow && !v._slw && v.hp < v.mhp * 0.4) { v._slw = 1; var sla = Math.round(v.mhp / (v.hpK || 1) * Math.min(0.4, v.fx.shieldLow)), slo = v.buffs.shd; v.buffs.shd = { p: Math.max(sla, slo ? slo.p : 0), t: 10, mx: sla }; this.emit({ t: 'buff', id: v.id, s: 'shd', p: sla }); this.gfx(v, 'shieldLow'); }
    if (!o.repeat && v.fx.hurtGauge && src && src !== v && o.type !== 'poison' && o.type !== 'burn') { v.gauge = Math.min(100, v.gauge + Math.min(10, v.fx.hurtGauge)); this.gfx(v, 'hurtGauge'); }
  }
  if (v.fin && this.fin) this.fin.hurt(this, v);      // 2.9 마지막 싸움: 막의 문턱 (그 아래로는 다음 막이 와야 내려간다)
  if (v.enr && !v.enraged && v.hp > 0 && v.hp <= v.mhp * v.enr.th) this.enrage(v);      // 2.3.0 격노
  if (src && src.side === 'enemy' && v.side === 'ally') src.prov = this.t + 6;      // 우리를 때린 적은 멀어도 내버려 두지 않는다
  if (v.ult && dmg > 0) v.uc = Math.min(100, (v.uc || 0) + dmg / (v.mhp || 1) * DS.ULT.hurtGain * this.ultUp(v));      // r32: 맞으면 필살 게이지가 조금 더 찬다
  if (!o.repeat && src && src.ult && src !== v && o.type !== 'reflect') src.uc = Math.min(100, (src.uc || 0) + DS.ULT.hitGain * this.ultUp(src));
  var he = { t: 'hit', id: v.id, v: dmg, crit: !!o.crit, type: o.type || 'phys' };
  if (o.series) {
    var score = o.series[v.id] || (o.series[v.id] = {n:0,sum:0});
    he.series = o.qid; he.strikes = ++score.n; he.sum = (score.sum += dmg);
  }
  if (o.heavy) he.heavy = true;
  if (src) he.by = src.id;      // 누가 때렸는가 (독·용암처럼 때린 이가 없으면 생략)
  if (v.hp <= 0 && dmg >= (v.hp + dmg) * 2 && dmg >= v.mhp * 0.2) he.over = 1;      // 2.14.0: 남은 체력의 두 배가 넘는 끝내기
  this.emit(he);
  if (!o.repeat && this.rear && this.rear.until>this.t) DS.rearHit(this,src,v,he);
  if (!o.repeat && this.duet) DS.duetHit(this, src, v, he, o.skill);
  if (v.hp <= 0 && (v.trait === 'survivor' || v.survX) && !v.surv) { v.surv = true; v.hp = 1; v.back = true; this.say(v, '구사일생!'); }
  if (v.hp <= 0 && v.fx && v.fx.undying && !v._und && !this.result) { v._und = 1; v.hp = 1; v._invT = this.t + Math.min(4, v.fx.undying); this.gfx(v, 'undying'); }      // 전설 손질: 안개 수렁의 수의 (싸움마다 한 번)

  if (this.five) {
    he.lost = Math.max(0, hpBefore - Math.max(0, v.hp));
    if (he.lost) this.five.record(v, src, o, he.lost);
  }
  if (v.side === 'enemy') this.rouse(v);
  if (v.hp <= 0) this.kill(v, src);
  if (src && v.fx && v.fx.reflect && !o.refl && src !== v && !src.dead && !this.result)      // 받은 피해의 일부를 되돌려 준다 (되돌린 피해는 다시 되돌아오지 않는다)
    {
      var ret = dmg * Math.min(0.4, v.fx.reflect);
      ret = o.pool ? DS.tempoRound(o.pool,'reflect',ret) : Math.max(1, Math.round(ret));
      if (ret) { this.gfx(v, 'reflect', src.id); this.hurt(src, ret, v, { type: 'reflect', refl: true }); }
    }
  if (!o.repeat && src && v.fx && (v.fx.chillBack || v.fx.counter) && !v.dead && !o.refl && src !== v && !src.dead && src.side !== v.side && !this.result && dist(v, src) === 1) {      // 전설 손질: 서리 비늘(둔화) · 띠 도복(되치기)
    if (v.fx.chillBack && this.rand() < Math.min(0.5, v.fx.chillBack)) { if (this.addStatus(src, 'slow', 4, 0, this.five || v.side === 'ally' ? v.id : skySource(this,v))) this.gfx(v, 'chillBack', src.id); }
    if (v.fx.counter && !src.dead && this.t - (v._cnT == null ? -9 : v._cnT) >= 0.6 && this.rand() < Math.min(0.4, v.fx.counter)) { v._cnT = this.t; this.emit({ t: 'ctr', id: v.id, tid: src.id, g: 1 }); this.gfx(v, 'counter', src.id); this.hurt(src, this.calc(v, src, 0.6), v, { type: v.dtype || 'phys', refl: true }); }
  }

  if (!o.repeat && src && v.buffs && v.buffs.ctr && !v.dead && !o.refl && src !== v && !src.dead && src.side !== v.side && !this.result && dist(v, src) === 1 && this.t - (v.ctrT == null ? -9 : v.ctrT) >= 0.4) {
    v.ctrT = this.t; this.emit({ t: 'ctr', id: v.id, tid: src.id });
    this.hurt(src, this.calc(v, src, v.buffs.ctr.p / 100), v, { type: v.dtype || 'phys', refl: true });
  }
  if (!o.repeat && DS.secondHurt && src && (this.vs || v.sky ? src.side !== v.side : src.side === 'enemy' && v.side === 'ally') && !o.refl && dmg > 0 && !v.dead && !src.dead && !this.result) DS.secondHurt(this, v, src);
};
P.heal = function (v, amt, quiet, healer) {
  if (v.dead || amt <= 0 || v.role === 'shade') return 0;      // 2.5.0: 그림자는 고칠 수 없다
  this._hv = (this._hv || 0) + 1;
  if (v.trP && v.trP.hr !== 1) amt *= v.trP.hr;      // 삼합 효과: 받는 회복
  var a = Math.min(v.mhp - v.hp, Math.round(amt)); v.hp += a;
  if (a > 0 && !quiet) {
    var event = { t: 'heal', id: v.id, v: a };
    this.emit(event);
    if (this.duet && healer) DS.duetHeal(this, healer, v, event);
  }
  return a;
};

P.healSay = function (v, amt, healer) {
  var a = this.heal(v, amt, false, healer);
  if (a === 0 && amt >= 1 && !v.dead && v.role === 'cmd' && v.hp >= v.mhp && this.t - (v._hfT == null ? -9 : v._hfT) >= 2) { v._hfT = this.t; this.emit({ t: 'healFull', id: v.id }); }
  return a;
};
P.kill = function (v, by) {
  if (v.dead) return;
  if (v.role === 'shade' && this.shadeEnd) { this.shadeEnd(v); return; }      // 2.5.0: 그림자는 쓰러지지 않고 걷힌다 (죽음으로 세지 않는다 — shade.js)
  var self = this;
  v.dead = true; v.deadT = this.t; v.hp = 0; this.unplace(v); this._ver++;
  if (v.rsv || v.rsvU) { v.rsv = null; v.rsvU = false; }      // 2.2.3: 쓰러지면 예약도 거둔다
  this.emit({ t: 'die', id: v.id, by: by ? by.id : null });
  if (this.std) this.std.died(this, v, by);
  if (this.fin) this.fin.died(this, v, by);      // 2.9 마지막 싸움: 왕이 쓰러지면 새벽 · 쏟아진 어스름 세기      // 2.8 마지막 물결 (stand.js): 쓰러진 우리 사람은 그 싸움에서만 빠진다. 따르던 가문원은 남은 가주에게, 끝은 물결이 정한다
  if (by && by.fx && !by.dead && by.side !== v.side) {
    if (by.fx.killHp) this.heal(by, by.mhp * by.fx.killHp);
    if (by.fx.killGauge) { by.gauge = Math.min(100, by.gauge + by.fx.killGauge); this.gfx(by, 'killGauge'); }
    if (by.fx.killRally) {      // 2.14.0 함성: 3칸 안의 다른 우리 편이 게이지를 얻는다 (재날개 큰칼 · 함성)
      var krV = Math.min(20, by.fx.killRally), krN = 0;
      this.units.forEach(function (a) { if (a.dead || a === by || a.side !== by.side || dist(by, a) > 3) return; a.gauge = Math.min(100, a.gauge + krV); krN++; });
      if (krN) this.gfx(by, 'killRally', null, krN);
    }
    if (by.fx.killDrain) { var kd0 = by.fxK || 0; by.fxK = Math.min(6, kd0 + 1); if (by.fxK > kd0) this.emit({ t: 'gearfx', id: by.id, k: 'killDrain', n: by.fxK }); }      // 2.1.0: 처치 흡혈 쌓기 (싸움이 끝나면 tick 이 비운다)

    if (by.fx.killMp && by.mmp) by.mp = Math.min(by.mmp, by.mp + by.mmp * Math.min(0.2, by.fx.killMp));
    if (by.fx.killMp || by.fx.killHp) this.gfx(by, by.fx.killMp ? 'killMp' : 'killHp');      // 마른 샘 등불: 다시 붙는다
    if (by.fx.killQuick) { var kqp = Math.round(Math.min(0.3, by.fx.killQuick) * 100), kqb = by.buffs.quick; if (!kqb || kqb.p <= kqp) { by.buffs.quick = { p: kqp, t: 5 }; this.emit({ t: 'buff', id: by.id, s: 'quick', p: kqp }); this.gfx(by, 'killQuick'); } }
    if (by.fx.killBlast && !by._kb && !this.result) {
      by._kb = true; this.emit({ t: 'gearfx', id: by.id, k: 'killBlast', x: v.x, y: v.y });
      try { this.units.slice().forEach(function (e) { if (e.dead || e === v || e.side === by.side || e.side === 'neutral' || dist(v, e) > 1 || self.result) return; self.hurt(e, self.calc(by, e, Math.min(1, by.fx.killBlast)), by, { type: 'fire' }); }); } finally { by._kb = false; }
    }
  }
  this.tele = this.tele.filter(function (t) { if (t.u === v) { self.emit({ t: 'castEnd', tid: t.id, cancel: true }); return false; } return true; });
  this.reDanger();
  if ((this.five || v.side === 'ally') && v.role === 'cmd' && !this.std) {
    this.units.forEach(function (m) { if (!m.dead && m.owner === v.id) { if (m.role === 'merc') self.flee(m); else self.kill(m, by); } });   // 용병은 흩어질 뿐 죽지 않는다
    if (!this.five && !this.cmds().length && !this.result) { this.result = 'lose'; this.rsvClear(); this.emit({ t: 'lose' }); }
    else if (this.leader === v.id) { var c = this.cmds()[0]; if (c) { this.leader = c.id; this.emit({ t: 'leader', id: c.id }); } }
  }
  if (v.side === 'enemy') {
    if (v.gold && by && by.side === 'ally' && by.fx && by.fx.goldUp && !by.dead) this.gfx(by, 'goldUp', null, v.id);      // 장사꾼의 저울추
    if (v.exp || v.gold) { var re = { t: 'reward', exp: v.ek ? Math.max(1, Math.round((v.exp || 0) * v.ek)) : v.exp || 0, gold: Math.round((v.gold || 0) * (v.gk || 1) * (by && by.side === 'ally' && by.fx && by.fx.goldUp ? 1 + by.fx.goldUp : 1)), L: v.L, x: v.x, y: v.y, boss: v.role === 'boss', type: v.type };
      var wearer = v.pouchOwner != null && this.byId[v.pouchOwner];
      if (wearer && !wearer.dead && wearer.fx && wearer.fx.huntGold) re.gold *= wearer.fx.huntGold;
      if (v.ek) { re.ek = v.ek; re.dk = v.dk; } if (v.summoned) re.sum = true; if (v.night) re.night = 1; if (v.blood) re.blood = 1; if (v.moonWolf) re.wolf = 1; if (v.elite != null) re.elite = v.elite; if (v.eliteCrew != null) re.eliteCrew = v.eliteCrew; if (this.mode === 'scn') re.mode = 'scn'; this.emit(re); }      // elite·eliteCrew: 현상 수배 정예(plan), mode: 시나리오 안의 처치(현상금이 거른다)      // sum: 불려 나온 적 (전리품을 떨어뜨리지 않게 가릴 때)      // 2.2.2 ek·gk·dk: 큰 부대에 맞춰 불어난 들판 무리 — 하나하나의 경험치·골드·드랍은 조금 덜 (DS.packOf)
    if (v.split && !this.result && !v.boomed) this.splitOf(v);      // 2.3.0: 쓰러지며 갈라진다 (갈라진 것은 다시 갈라지지 않는다)
    var g = this.groups.filter(function (g) { return g.id === v.grp; })[0];
    if (g && g.alive > 0 && !v.summoned) { g.alive--; if (!g.alive) { g.deadAt = this.t; if (this.mode === 'zone') this.emit({ t: 'pack', gid: g.id, L: g.L, x: g.x, y: g.y, re: g.re || 0 }); } }      // 2.14.0: 무리 하나를 다 쓰러뜨렸다 (원정 · 소탕 — play.js)
    if (v.obj) {
      if (v.phase2) {
        var s = this.mk(null, { boss: v.phase2, x: v.x, y: v.y, grp: v.grp }); s.obj = true;
        var nu = this.add(s); if (nu) { nu.aggro = true; nu.gauge = 30; this.emit({ t: 'phase', id: nu.id }); }
      } else this.win();
    } else if (this.objective === 'all') this.checkAll();
  }
};
P.splitOf = function (v) {
  var S = v.split, n = S.n || 2, made = 0;
  for (var i = 0; i < n; i++) {
    var s = this.mk(S.type, { x: v.x, y: v.y, grp: v.grp, L: Math.max(1, v.L - (S.dL || 1)), expMul: S.exp == null ? 0.3 : S.exp });
    s.summoned = true; s.owner = v.id; delete s.split; if (S.hp) { s.hp = s.mhp = Math.max(1, Math.round(s.hp * S.hp)); }
    var nu = this.add(s); if (nu) { nu.aggro = true; nu.gauge = 50; nu.busy = 0.35; made++; }
  }
  if (made) this.emit({ t: 'split', id: v.id, n: made, x: v.x, y: v.y });
};

P.flee = function (m) {
  if (m.dead) return;
  m.dead = true; m.fled = true; m.deadT = this.t; this.unplace(m); this._ver++;
  this.emit({ t: 'die', id: m.id, flee: true });
};
P.checkAll = function () {
  if (this.result) return;
  if (!this.live('enemy').length) { if (this.waves.length) this.nextWave(); else this.win(); }
};
P.nextWave = function () {
  var wv = this.waves.shift(), self = this; if (!wv) return;
  if (this.rear) DS.rearArrive(this,wv);
  this.emit({ t: 'wave', n: wv.n || 0, text: wv.text });
  wv.units.forEach(function (s) { var u = self.add(s); if (u) { u.aggro = true; } });
  this.combat = true;
};
P.win = function () {
  if (this.result) return;
  var self = this;
  this.result = 'win'; this.rsvClear();      // 2.2.3: 싸움이 끝나면 예약도 끝
  this.units.forEach(function (e) { if (!e.dead && e.side === 'enemy') { e.dead = true; e.deadT = self.t; self._ver++; self.unplace(e); self.emit({ t: 'die', id: e.id, flee: true }); } });
  this.tele = []; this.hz = []; this.reDanger(); this.combat = false;
  this.emit({ t: 'win' });
};


P.diamond = function (cx, cy, r) {
  var out = [];
  for (var dy = -r; dy <= r; dy++) for (var dx = -r; dx <= r; dx++)
    if (Math.abs(dx) + Math.abs(dy) <= r && this.inb(cx + dx, cy + dy)) out.push([cx + dx, cy + dy]);
  return out;
};


P.rectArea = function (u, area, r0) {
  var out = [], W = u.fw || 1, H = u.fh || 1, x, y, d, r = area === 'r1' ? 1 : area === 'r2' ? 2 : area === 'r3' ? 3 : area === 'r4' ? 4 : area === 'ring' ? 3 : area === 'disc5' ? 5 : area === 'adj' ? 1 : 0;
  if (area === 'cross') {
    for (x = u.x; x < u.x + W; x++) for (var i = 1; i <= 3; i++) { if (this.inb(x, u.y - i)) out.push([x, u.y - i]); if (this.inb(x, u.y + H - 1 + i)) out.push([x, u.y + H - 1 + i]); }
    for (y = u.y; y < u.y + H; y++) for (var k = 1; k <= 3; k++) { if (this.inb(u.x - k, y)) out.push([u.x - k, y]); if (this.inb(u.x + W - 1 + k, y)) out.push([u.x + W - 1 + k, y]); }
    return out;
  }
  for (y = u.y - r; y < u.y + H + r; y++) for (x = u.x - r; x < u.x + W + r; x++) {
    if (!this.inb(x, y)) continue;
    if (area === 'adj') { if (x >= u.x && x < u.x + W && y >= u.y && y < u.y + H) continue; out.push([x, y]); continue; }
    if (area === 'disc5') { var qx0 = x < u.x ? u.x - x : x > u.x + W - 1 ? x - (u.x + W - 1) : 0, qy0 = y < u.y ? u.y - y : y > u.y + H - 1 ? y - (u.y + H - 1) : 0; if (qx0 * qx0 + qy0 * qy0 <= 30.25) out.push([x, y]); continue; }      // 8.9.26: 몸에서 다섯 칸 반까지의 원
    d = dt(x, y, u);
    if (d > r || (area === 'ring' && d < (r0 || 2))) continue;
    out.push([x, y]);
  }
  return out;
};
P.areaTiles = function (u, S, tx, ty, ride) {
  var out = [], i, self = this;
  if (S.tg === 'dir' && isBig(u)) {      // 2.3.0 큰 몸의 곧은 길: 몸 폭만큼 넓은 띠 (cone 이면 나아갈수록 넓어진다), 몸의 변에서 시작
    var W = u.fw || 1, H = u.fh || 1, ddx = tx - nearT(u, tx, ty).x, ddy = ty - nearT(u, tx, ty).y, bx = 0, by = 0;
    if (!ddx && !ddy) { ddx = tx - (u.x + (W - 1) / 2); ddy = ty - (u.y + (H - 1) / 2); }
    if (Math.abs(ddx) >= Math.abs(ddy)) bx = ddx >= 0 ? 1 : -1; else by = ddy > 0 ? 1 : -1;
    for (i = 1; i <= S.len; i++) {
      var sp = S.cone ? Math.floor(i / 2) : 0, a0, a1, k;
      if (bx) { var cx = bx > 0 ? u.x + W - 1 + i : u.x - i; a0 = u.y - sp; a1 = u.y + H - 1 + sp; for (k = a0; k <= a1; k++) if (this.inb(cx, k)) out.push([cx, k]); }
      else { var cy = by > 0 ? u.y + H - 1 + i : u.y - i; a0 = u.x - sp; a1 = u.x + W - 1 + sp; for (k = a0; k <= a1; k++) if (this.inb(k, cy)) out.push([k, cy]); }
    }
    return out;
  }
  if (S.tg === 'dir') {
    var dx = tx - u.x, dy = ty - u.y, sx = 0, sy = 0;
    if (Math.abs(dx) >= Math.abs(dy)) sx = dx >= 0 ? 1 : -1; else sy = dy > 0 ? 1 : -1;
    for (i = 1; i <= S.len; i++) {
      if (!this.inb(u.x + sx * i, u.y + sy * i)) break; out.push([u.x + sx * i, u.y + sy * i]);
      if (S.fan) for (var fw = 1; fw <= Math.min(2, Math.floor(i / 2)); fw++) [-fw, fw].forEach(function (o) { var fx = u.x + sx * i + (sx ? 0 : o), fy = u.y + sy * i + (sy ? 0 : o); if (self.inb(fx, fy)) out.push([fx, fy]); });      // 2.28.0 fan: 나아갈수록 넓어지는 부채꼴 (두 칸마다 한 칸씩, 양쪽 2칸까지)
    }
    return S.ride ? DS.rideTiles(this, u, S, out, ride) : out;
  }
  if (S.tg === 'row') { for (i = 0; i < this.w; i++) out.push([i, ty]); return out; }
  if (S.tg === 'self' && isBig(u) && S.area && S.area !== 'all' && S.area !== 'single') return this.rectArea(u, S.area, S.r0);
  if (S.tg === 'self') { tx = u.x; ty = u.y; }
  switch (S.area) {
    case 'r1': return this.diamond(tx, ty, 1);
    case 'r2': return this.diamond(tx, ty, 2);
    case 'r3': return this.diamond(tx, ty, 3);
    case 'r4': return this.diamond(tx, ty, 4);
    case 'ring': return this.diamond(tx, ty, 3).filter(function (t) { return Math.abs(t[0] - tx) + Math.abs(t[1] - ty) >= (S.r0 || 2); });
    case 'disc5':      // 8.9.26: 지름 11칸의 원 (아수라파천무). 가운데 칸에서 다섯 칸 반 안
      for (var qy = -5; qy <= 5; qy++) for (var qx = -5; qx <= 5; qx++) if (qx * qx + qy * qy <= 30.25 && this.inb(tx + qx, ty + qy)) out.push([tx + qx, ty + qy]);
      return out;
    case 'adj':
      for (var ay = -1; ay <= 1; ay++) for (var ax = -1; ax <= 1; ax++) if ((ax || ay) && this.inb(tx + ax, ty + ay)) out.push([tx + ax, ty + ay]);
      return out;
    case 'cross':
      out.push([tx, ty]);
      for (i = 1; i <= 3; i++) DIR.forEach(function (d) { if (self.inb(tx + d[0] * i, ty + d[1] * i)) out.push([tx + d[0] * i, ty + d[1] * i]); });
      return out;
    case 'all': return null;   // 전체
    default: return [[tx, ty]];
  }
};
P.victims = function (u, S, tiles) {
  var wantAlly = S.side === 'ally' || S.tg === 'ally', self = this, list;
  if (!tiles) list = this.units.filter(function (v) { return !v.dead; });
  else { list = []; tiles.forEach(function (t) { var v = self.occ[t[1] * self.w + t[0]]; if (v && !v.dead && list.indexOf(v) < 0) list.push(v); }); }
  return list.filter(function (v) {
    if (v.veil || v.sky && !v.aggro) return false;
    if (wantAlly ? v.side !== u.side : v.side === u.side) return false;
    if (S.mercOnly && v.role !== 'merc' && v.role !== 'summon') return false;
    return true;
  });
};
P.say = function (u, text, sk) {
  if (u.shade) return;
  var e = { t: 'say', id: u.id, text: text };
  if (sk) e.sk = sk;      // 이름을 외치는 기술과 일반 대사를 구분한다.
  this.emit(e);
};

P.cast = function (u, id, tgt, free) {
  var S = SK[id], c = this.skCost(u, S), self = this;
  if (!free) {
    if (u.fx && u.fx.seal && !S.item && !(u.sky && S.sky)) return false;      // 기술 봉인: 기본 공격과 아이템만
    if (u.gauge < c || (u.mp || 0) < DS.skMpU(u, S) || u.cd[id] > 0) return false;
    if (S.ult && (u.ult !== id || !((u.uc || 0) >= 100))) return false;      // r32: 필살기는 제 것이고, 게이지가 가득해야 한다

    var sweep = S.ult && DS.ascSweep && DS.ascSweep(this, u, S);
    if (sweep && !sweep.target) return false;
    if (S.item) { var key = id.slice(2); if (!(this.inv[key] > 0)) return false; this.inv[key]--; this.emit({ t: 'inv' }); }
    u.gauge -= c; u.mp -= DS.skMpU(u, S);
    if (u.fx && u.fx.mpRefund && S.mp && this.rand() < Math.min(0.5, u.fx.mpRefund)) { u.mp += DS.skMpU(u, S); this.emit({ t: 'gearfx', id: u.id, k: 'mpRefund', sk: id }); }      // 전설 손질: 요술 지팡이가 마나를 돌려준다
  }
  var cdv = this.skCd(u, S); if (cdv) { u.cd[id] = cdv; (u.cdT || (u.cdT = {}))[id] = cdv; }

  if (S.ult) { u.uc = 0; u.ultN = (u.ultN || 0) + 1; this.emit({ t: 'ult', id: u.id, sk: id }); if (u.fx && u.fx.ultCleanse) this.fxCleanse(u); }      // r32: 화면이 컷인을 띄운다      // 전설 손질: 모래 수행자 도복
  u.gcd = 2.2 + this.rand() * 1.5;
  var tx = tgt ? tgt.x : u.x, ty = tgt ? tgt.y : u.y, tiles;
  if (tgt && isBig(tgt)) { var nt0 = nearT(tgt, u.x, u.y); tx = nt0.x; ty = nt0.y; }      // 2.3.0: 큰 몸은 가장 가까운 칸을 겨눈다
  if (tgt && (tgt.x !== u.x)) u.face = tgt.x > u.x ? 1 : -1;
  if (S.tg === 'multi') {
    var foes = this.units.filter(function (v) { return !v.dead && v.side !== u.side; }), pick = [];
    while (foes.length && pick.length < S.n) pick.push(foes.splice(Math.floor(this.rand() * foes.length), 1)[0]);
    tiles = [];
    pick.forEach(function (v) {
      (S.area === 'single' ? [[v.x, v.y]] : self.areaTiles(u, { area: S.area }, v.x, v.y)).forEach(function (t) {
        if (!tiles.some(function (o) { return o[0] === t[0] && o[1] === t[1]; })) tiles.push(t);
      });
    });
  } else if (S.leap && tgt) {
    var p = null, bd = 1e9;
    if (isBig(u) || isBig(tgt)) {      // 2.3.0: 몸 전체가 들어가는, 대상에 붙은 자리
      var LW = u.fw || 1, LH = u.fh || 1, TW = tgt.fw || 1, TH = tgt.fh || 1;
      for (var ly = tgt.y - LH; ly <= tgt.y + TH; ly++) for (var lx = tgt.x - LW; lx <= tgt.x + TW; lx++) {
        if (rd(lx, ly, u, tgt) !== 1 || !this.fits(u, lx, ly)) continue;
        var ld = Math.abs(lx - u.x) + Math.abs(ly - u.y); if (ld < bd) { bd = ld; p = [lx, ly]; }
      }
    } else DIR.forEach(function (d) {
      var nx = tgt.x + d[0], ny = tgt.y + d[1];
      if (!self.pass(u.mt, nx, ny) || (self.occ[ny * self.w + nx] && self.occ[ny * self.w + nx] !== u)) return;
      var dd = Math.abs(nx - u.x) + Math.abs(ny - u.y); if (dd < bd) { bd = dd; p = [nx, ny]; }
    });
    if (p) { this.moveTo(u, p[0], p[1]); this.emit({ t: 'leap', id: u.id, x: u.x, y: u.y }); }
    var lt0 = nearT(tgt, u.x, u.y); tiles = [[lt0.x, lt0.y]];
  } else {
    var ride = S.ride ? {} : null;
    tiles = this.areaTiles(u, S, tx, ty, ride);
  }
  this.say(u, S.name, id);
  if (S.bult && u.side === 'enemy') this.emit({ t: 'bossUlt', id: u.id, sk: id });      // 2.3.0: 큰 보스의 비기 — 화면이 보스 컷인을 띄운다
  if (S.cast) {
    var T = { id: this.nid++, u: u, sk: id, tiles: tiles, t: S.cast, dur: S.cast, c: [tx, ty] };
    this.tele.push(T); u.casting = T; u.busy = S.cast + 0.35;
    this.emit({ t: 'cast', id: u.id, sk: id, tid: T.id, tiles: tiles, dur: S.cast, side: u.side });
    this.reDanger();
    return true;
  }
  if (S.beats || S.fall) return this.seqStart(u, id, tiles, tgt && tgt.id ? tgt : null, [tx, ty], ride);      // 여러 박자 · 예고 낙하: 지금은 걸어만 두고 박자마다 푼다
  this._at = [tx, ty];
  this.resolve(u, id, tiles, tgt && tgt.id ? tgt : null, ride && ride.kind === 'split' ? { split: ride, last: true } : undefined);
  this._at = null;
  if (ride && ride.kind && !u.dead) DS.rideFinish(this, u, ride, tiles);
  else if (S.dash && tiles && !u.dead) this.dashTo(u, tiles);      // 2.2.6 돌파 (기병): 길 위를 치고 그 끝까지 달려 나간다
  if (S.back && !u.dead && !this.result) this.hopBack(u, S.back, tgt && tgt.id ? tgt : null);      // 2.2.6 치고 빠지기 (비병 · 궁병)
  u.busy = 0.55;
  return true;
};

P.dashTo = function (u, tiles) {
  if (isBig(u)) return this.bigDash(u, tiles);
  var dest = null, i, t, oc;
  for (i = 0; i < tiles.length; i++) { t = tiles[i]; if (!this.pass(u.mt, t[0], t[1])) break; oc = this.occ[t[1] * this.w + t[0]]; if (!oc || oc.dead) dest = t; }
  if (!dest || (dest[0] === u.x && dest[1] === u.y)) return false;
  this.moveTo(u, dest[0], dest[1]);
  this.emit({ t: 'leap', id: u.id, x: u.x, y: u.y, dash: 1 });
  return true;
};

P.bigDash = function (u, tiles) {
  if (!tiles || !tiles.length) return false;
  var W = u.fw || 1, H = u.fh || 1, t = tiles[tiles.length - 1], sx = 0, sy = 0;
  if (t[0] >= u.x + W) sx = 1; else if (t[0] < u.x) sx = -1; else if (t[1] >= u.y + H) sy = 1; else if (t[1] < u.y) sy = -1;
  if (!sx && !sy) return false;
  var n = 0, x = u.x, y = u.y, max = Math.max(Math.abs(t[0] - u.x), Math.abs(t[1] - u.y));
  while (n < max && this.fits(u, x + sx, y + sy)) { x += sx; y += sy; n++; }
  if (!n) return false;
  this.moveTo(u, x, y); if (sx) u.face = sx;
  this.emit({ t: 'leap', id: u.id, x: u.x, y: u.y, dash: 1, big: 1 });
  return true;
};

P.hopBack = function (u, n, ref) {
  var self = this, foes = this.units.filter(function (v) { return !v.dead && v.side !== u.side && v.side !== 'neutral' && dist(u, v) <= 8; }), moved = false, dz = this.dz[u.side], hot = this.burns(u);
  if (!foes.length) return false;
  function md(x, y) { var m = 99; for (var i = 0; i < foes.length; i++) { var d = dt(x, y, foes[i]); if (d < m) m = d; } return m; }
  if (isBig(u)) return false;
  for (var k = 0; k < n; k++) {
    var cur = md(u.x, u.y), best = null, bs = cur;
    DIR.forEach(function (d) {
      var x = u.x + d[0], y = u.y + d[1], j = y * self.w + x; if (!self.pass(u.mt, x, y) || self.occ[j] || dz[j] || (hot && self.kind[j] === 'lava')) return;
      var sc = md(x, y) + (ref ? 0.01 * (Math.abs(ref.x - x) + Math.abs(ref.y - y)) : 0); if (sc > bs + 0.001) { bs = sc; best = [x, y]; }
    });
    if (!best) break;
    this.moveTo(u, best[0], best[1]); moved = true;
  }
  if (moved) this.emit({ t: 'leap', id: u.id, x: u.x, y: u.y, back: 1 });
  return moved;
};

function vsHit(v, key) {
  if (!key || !v) return false;
  var ks = key.split('|');
  for (var i = 0; i < ks.length; i++) {
    var k = ks[i];
    if (k === 'low') { if (v.hp < v.mhp * 0.5) return true; }
    else if (k === 'curse') { if ((v.buffs.def && v.buffs.def.p < 0) || (v.buffs.atk && v.buffs.atk.p < 0)) return true; }
    else if (v.st && v.st[k]) return true;
  }
  return false;
}
DS.vsHit = vsHit;

function aiVs(S, v) { for (var i = 0; i < S.eff.length; i++) if (S.eff[i].t === 'dmg' && S.eff[i].vs && vsHit(v, S.eff[i].vs)) return true; return false; }
function aiSt(S) { for (var i = 0; i < S.eff.length; i++) if (S.eff[i].t === 'status' && !S.eff[i].to) return S.eff[i].s; return null; }
function aiCl(S) { for (var i = 0; i < S.eff.length; i++) if (S.eff[i].t === 'cleanse') return true; return false; }

function dirty(f) { var k; for (k in f.st) return true; for (k in f.buffs) if (f.buffs[k].p < 0) return true; return false; }
DS.aiDirty = dirty;

P.shdAmt = function (u, e, S, pw) { var base = e.stat === 'atk' ? u.atk : u.mag; return Math.round(base * e.m * (pw || 1) + 10); };


P.resolve = function (u, id, tiles, unitTgt, o) {
  var S = SK[id], self = this, vs, pw = S.ult ? (u.ultP || 1) : 1, EF = o && o.eff ? o.eff : S.eff, bi = o && o.b != null ? o.b : -1;      // r32: 필살기의 세기 (별·등급)

  var hallMul = S.ult && S.asc && this.hallAscUltMul;
  function hallHit(d) { return hallMul && d > 0 ? Math.max(1, Math.round(d * hallMul)) : d; }
  if (o && o.vs) vs = o.vs;
  else if ((S.tg === 'enemy' || S.tg === 'ally') && unitTgt) vs = unitTgt.dead ? [] : [unitTgt];
  else vs = this.victims(u, S, tiles);
  if (u.sky && S.sky && (!S.beats || bi === S.beats.length-1)) DS.skyField.opening(this, u, vs);
  if (!o || (o.split && bi < 0)) this.emit({ t: 'skill', id: u.id, sk: id, fx: S.fx, tiles: tiles || vs.map(function (v) { return [v.x, v.y]; }), from: [u.x, u.y] });
  var hk0 = (this.five || u.side === 'ally') && !S.ult && !S.item ? DS.BAL.healAlly : 1, hup = u.fx && u.fx.healUp ? 1 + u.fx.healUp : 1, by = this.five || u.side === 'ally' ? u.id : skySource(this,u), ctr0 = vs[0] || null;

  function grp(e) {
    if (!e.to) return vs;
    if (e.to === 'self') return u.dead ? [] : [u];
    var c = e.at === 'tgt' && ctr0 ? ctr0 : u, out = [], us = self.units, f;
    for (var i = 0; i < us.length; i++) { f = us[i]; if (f.dead || (e.to === 'ally' ? f.side !== u.side : f.side === u.side || f.side === 'neutral')) continue; if (e.r == null || dist(c, f) <= e.r) out.push(f); }
    return out;
  }
  function vsk(e, v) { return e.vs && vsHit(v, e.vs) ? (self.emit({ t: 'weak', id: v.id, k: e.vs }), e.vx || 1.5) : 1; }
  var dashD0 = this._dashD;
  if (S.dash && tiles && tiles.length) { var dl = tiles[tiles.length - 1], dn = nearT(u, dl[0], dl[1]), ddx0 = dl[0] - dn.x, ddy0 = dl[1] - dn.y; this._dashD = Math.abs(ddx0) >= Math.abs(ddy0) ? [ddx0 >= 0 ? 1 : -1, 0] : [0, ddy0 > 0 ? 1 : -1]; }
  EF.forEach(function (e) {
    if (u.sky && u.dead) return;
    if (bi >= 0 && (e.b || 0) !== bi) return;      // 여러 박자: 이 박자의 효과만
    var T = grp(e);
    switch (e.t) {
      case 'dmg': T.forEach(function (v) {
        if (v.dead || u.sky && u.dead) return;


        var part = o && o.part, pool = part && o.pools[v.id], d;
        if (pool) d = pool.total;
        else {
          d = self.calc(u, v, e.m * pw * vsk(e, v), e.type || (S.item ? 'magic' : null), e.stat, e.flat);
          if (DS.BAL.combo) d = Math.max(1, Math.round(d * self.combo(u, v, S)));      // 3.4.0 연계
          if (self._tele && v.fx && v.fx.teleRes) d = Math.max(1, Math.round(d * (1 - Math.min(0.6, v.fx.teleRes))));      // 예고(붉은 칸) 기술을 덜 아프게 받는다

          if (e.hitShare) d = Math.max(1, Math.round(d * e.hitShare));
          if (e.afterDef) d = Math.round(d * e.afterDef);
          d = hallHit(d);
          if (part) pool = o.pools[v.id] = {total:d};
        }
        if (part) d = Math.round(d*part.hi) - Math.round(d*part.lo);
        if (d <= 0) return;
        var skyHp = (u.sky || v.sky) && v.hp;
        self.hurt(v, d, u, {type:e.type || u.dtype, skill:id, pool:pool, repeat:!!(pool && (pool.sent || (o.chase && o.chase.paid===bi))),
          series:o && o.series, qid:o && o.qid, heavy:o && o.heavy});
        if (pool) { pool.sent=true; if (o.chase) o.chase.paid=bi; }
        if (skyHp) d = Math.min(d, Math.max(0, skyHp - v.hp));
        if (e.drain) self.heal(u, DS.tempoRound(pool,'drain',d * e.drain));
        else if (self.drainOf(u)) self.leech(u, DS.tempoRound(pool,'leech',d * self.drainOf(u)));
        if (e.share && !u.dead) {
          var st = self.mendTgt(u, 4), gift = DS.tempoRound(pool,'gift',d * e.share * hup);
          if (st && gift) { self.emit({ t:'mend', id:u.id, tid:st.id, dark:1 }); self.heal(st,gift); }
        }
      }); break;
      case 'chain':      // 2.2.6 연쇄 (법사의 번개): 맞은 적 둘레 r 칸에서 아직 안 맞은 적 n 에게 차례로 옮겨 간다
        var hit = vs.slice(), from = vs[vs.length - 1];
        for (var cn = 0; cn < e.n && from; cn++) {
          var nx = null, nd = 99;
          for (var ci = 0; ci < self.units.length; ci++) { var cf = self.units[ci]; if (cf.dead || cf.side === u.side || cf.side === 'neutral' || hit.indexOf(cf) >= 0) continue; var cd = dist(from, cf); if (cd <= e.r && cd < nd) { nd = cd; nx = cf; } }
          if (!nx) break;
          hit.push(nx); self.emit({ t: 'chain', id: u.id, a: from.id, b: nx.id });
          var cdm = self.calc(u, nx, e.m * pw * vsk(e, nx), e.type || null, e.stat, e.flat); self.hurt(nx, hallHit(cdm), u, { type: e.type || u.dtype });
          from = nx;
        }
        break;
      case 'heal': T.forEach(function (v) { var amt=(u.mag * e.m * pw + 8) * hup * hk0;
        if (o && o.part && o.healing) amt=DS.tempoHeal(o,v,amt);
        self.healSay(v,amt,u); }); if (hup > 1 && T.length) self.gfx(u, 'healUp', null, T.length); break;      // healUp: 자비의 홀 등
      case 'buff': T.forEach(function (v) {
        if (v.dead) return;
        if (e.s === 'shd') { var amt = self.shdAmt(u, e, S, pw) * hup, ob = v.buffs.shd; v.buffs.shd = { p: Math.max(amt, ob ? ob.p : 0), t: e.dur, mx: amt }; self.emit({ t: 'buff', id: v.id, s: 'shd', p: Math.round(amt) }); return; }      // 2.2.6 보호막: 더 큰 쪽으로 (쌓이지 않는다)
        var p = e.p; if (p < 0 && v.role === 'boss') p = Math.round(p / 2);
        var ob2 = v.buffs[e.s]; if (ob2 && ob2.p > 0 && p > 0 && ob2.p > p && ob2.t > 2) return;      // 2.2.6: 더 센 같은 가호가 남아 있으면 약한 것으로 덮지 않는다 (철벽 위에 호령)
        v.buffs[e.s] = { p: p, t: e.dur }; self.emit({ t: 'buff', id: v.id, s: e.s, p: p });
      }); break;
      case 'status': T.forEach(function (v) {
        if (v.dead) return;
        self.addStatus(v, e.s, e.dur, e.p, by);
      }); break;
      case 'gauge': T.forEach(function (v) {
        if (v.dead) return;
        var g0 = v.gauge; v.gauge = Math.max(0, Math.min(100, v.gauge + (v.role === 'boss' && e.v < 0 ? e.v / 2 : e.v)));
        var gd = Math.round(v.gauge - g0);      // 2.14.0: 게이지가 깎이거나 찬 것을 알린다 (깎임은 누구나 · 참은 가주만 — 호령 한 번에 수백 줄이 나가지 않게)
        if (gd < 0 || (gd > 0 && v.role === 'cmd')) self.emit({ t: 'gauge', id: v.id, v: gd, by: u.id });
        else if (e.v < 0 && gd === 0 && v.role === 'boss') self.emit({ t: 'resist', id: v.id, k: 'gauge' });
      }); break;
      case 'cleanse': T.forEach(function (v) { var was = dirty(v); v.st = {}; for (var k in v.buffs) if (v.buffs[k].p < 0) delete v.buffs[k]; if (was && !v.dead) self.emit({ t: 'cleanse', id: v.id }); }); break;      // 2.14.0: 풀린 것이 있으면 알린다
      case 'taunt':      // 2.2.6 도발 (보병): 그 적은 dur 초 동안 쓰는 이를 노린다 (보스는 절반)
        if (u.dead) break;
        var tl = T.filter(function (v) { return !v.dead && v.side !== u.side && v.side !== 'neutral'; });
        tl.forEach(function (v) { v.hate = u.id; v.hateT = self.t + (v.role === 'boss' ? e.dur / 2 : e.dur); v.hateP = e.p || 40; });
        if (tl.length) self.emit({ t: 'taunt', id: u.id, n: tl.length, ids: tl.map(function (x) { return x.id; }), sk: 1 });
        break;
      case 'pull': T.forEach(function (v) {      // 2.2.6 끌어오기 (해병의 작살): 쓰는 이 쪽으로 n 칸 (붙으면 멈춘다 · 보스는 끌리지 않는다 · 2.3.0 큰 몸도)
        if (v.dead || v.side === u.side) return;
        if (v.role === 'boss' || isBig(v)) { self.emit({ t: 'resist', id: v.id, k: 'pull' }); return; }      // 2.14.0: 끌리지 않았다고 알린다
        for (var n = 0; n < e.n; n++) {
          if (dist(u, v) <= 1) break;
          var un = nearT(u, v.x, v.y), dx = 0, dy = 0, ax = un.x - v.x, ay = un.y - v.y;
          if (Math.abs(ax) >= Math.abs(ay)) dx = ax > 0 ? 1 : -1; else dy = ay > 0 ? 1 : -1;
          var px = v.x + dx, py = v.y + dy;
          if (!self.pass(v.mt, px, py) || self.occ[py * self.w + px]) { if (dx && ay) { dx = 0; dy = ay > 0 ? 1 : -1; } else if (dy && ax) { dy = 0; dx = ax > 0 ? 1 : -1; } else break; px = v.x + dx; py = v.y + dy; if (!self.pass(v.mt, px, py) || self.occ[py * self.w + px]) break; }
          self.moveTo(v, px, py);
        }
        self.emit({ t: 'knock', id: v.id, x: v.x, y: v.y, pull: 1 });
      }); break;
      case 'ward':      // 2.2.6 등불 (신관): r 칸 안 가장 다친 우리 편 하나에게 보호막
        if (u.dead) break;
        var wt = self.mendTgt(u, e.r);
        if (wt) { var wa = self.shdAmt(u, e, S, pw) * hup, wb = wt.buffs.shd; wt.buffs.shd = { p: Math.max(wa, wb ? wb.p : 0), t: e.dur || 12, mx: wa }; self.emit({ t: 'mend', id: u.id, tid: wt.id, ward: 1 }); self.emit({ t: 'buff', id: wt.id, s: 'shd', p: Math.round(wa) }); }
        break;
      case 'aura':      // 2.2.5 기공: 쓰는 이 둘레 e.r 칸의 우리 편을 마공 × m 만큼 (우리 편 치유 배율 · 자비 옵션 그대로)
        if (u.dead) break;
        var ak = hk0 * hup, aa = (u.mag * e.m * pw + 8) * ak;
        self.emit({ t: 'aura', id: u.id, r: e.r });
        self.units.forEach(function (f) { if (!f.dead && f.side === u.side && dist(u, f) <= e.r) self.healSay(f, aa, u); });
        break;
      case 'mend':      // 2.2.5 기 전하기: 쓰는 이 e.r 칸 안에서 가장 많이 다친 우리 편 하나(자신 포함, 체력 90% 아래)를 마공 × m 만큼
        if (u.dead) break;
        var mt = self.mendTgt(u, e.r), mk = hk0 * hup;
        if (mt) { self.emit({ t: 'mend', id: u.id, tid: mt.id }); self.heal(mt, (u.mag * e.m * pw + 8) * mk, false, u); }
        break;
      case 'knock': T.forEach(function (v) {
        if (v.dead || v.side === u.side) return;
        if (v.role === 'boss' || isBig(v)) { self.emit({ t: 'resist', id: v.id, k: 'knock' }); return; }      // 2.3.0: 큰 몸은 밀리지 않는다 · 2.14.0: 밀리지 않았다고 알린다
        var dx = 0, dy = 0, un = nearT(u, v.x, v.y), kx = 0;
        if (o && o.split) {      // 길 가운데는 가까운 빈 쪽으로, 양옆은 바깥으로 밀어 길을 낸다
          if (o.split.dx) dy = v.y >= u.y ? 1 : -1; else dx = v.x >= u.x ? 1 : -1;
          kx = (o.split.dx ? v.y === u.y : v.x === u.x) ? 1 : 0;
        }
        else if (e.dir === 'down') dy = 1;
        else if (e.dir === 'side' && self._dashD) {      // 2.3.0 돌진: 길에서 옆으로 비켜나게 (길이 가로면 위아래, 세로면 좌우 — 쓰는 이 몸의 가운데에서 먼 쪽)
          var cx2 = u.x + ((u.fw || 1) - 1) / 2, cy2 = u.y + ((u.fh || 1) - 1) / 2;
          if (self._dashD[0]) dy = v.y >= cy2 ? 1 : -1; else dx = v.x >= cx2 ? 1 : -1;
          kx = 1;
        }
        else if (Math.abs(v.x - un.x) >= Math.abs(v.y - un.y) && (v.x !== un.x || v.y !== un.y)) dx = v.x >= un.x ? 1 : -1; else dy = v.y >= un.y ? 1 : -1;
        for (var n = 0; n < e.n; n++) {
          var nx = v.x + dx, ny = v.y + dy;
          if (e.row) self.shoveRow(v, dx, dy, u.side, 3);      // 7.4.0: 뒤에 선 적까지 줄줄이 민다
          if (!self.pass(v.mt, nx, ny) || self.occ[ny * self.w + nx]) { if (kx && n === 0) { dx = -dx; dy = -dy; nx = v.x + dx; ny = v.y + dy; if (!self.pass(v.mt, nx, ny) || self.occ[ny * self.w + nx]) break; } else break; }
          self.moveTo(v, nx, ny);
        }
        self.emit({ t: 'knock', id: v.id, x: v.x, y: v.y });
      }); break;
      case 'summon':
        if (e.cap && self.units.filter(function (m) { return !m.dead && m.owner === u.id && m.role === 'summon'; }).length >= e.cap) break;      // 2.28.0: 덧효과로 부르는 것은 cap 까지
        for (var n = 0; n < e.n; n++) {
          var s;
          if (self.five || u.side === 'ally' || (u.sky && DS.MERCS[e.type])) {
            var m = DS.MERCS[e.type], kk = e.k || 0.7;      // 2.2.6 k: 부른 것의 세기 (옛 망자 부름 0.7)
            s = { side: u.side, role: 'summon', owner: u.id, type: e.type, name: m.name, L: u.L, look: [e.type, 1], hp: Math.round(u.mhp / (u.sky && u.hpK || 1) * (e.kh || kk)), mp: 0, mmp: 0,      // kh · ka · kd: 체력 · 공격 · 방어만 따로
                  atk: Math.round(u.mag * (e.ka || kk)), mag: Math.round(u.mag * kk), def: Math.round(u.def * (e.kd || kk + 0.2)), res: Math.round(u.res * kk), spd: m.spd, mv: m.mv, mt: m.mt,
                  rng: m.rng.slice(), atkKind: m.atk, dtype: m.dtype, kind: m.kind, tags: (m.tags || []).slice(), life: e.dur, x: u.x, y: u.y };
            s.mhp = s.hp; if (u.sky) s.summoned = true;
          } else { s = self.mk(e.type, { x: u.x, y: u.y, grp: u.grp, L: Math.max(1, u.L - 2), expMul: 0.25 }); s.summoned = true; s.owner = u.id; }
          var nu = self.add(s); if (nu) { nu.aggro = true; nu.gauge = 40; }
        }
        break;
      case 'blink':
        var best = null, bs = -1e9, foes = self.units.filter(function (v) { return !v.dead && v.side !== u.side; }), bgB = isBig(u);
        for (var k = 0; k < 24; k++) {
          var bx = u.x + Math.floor(self.rand() * 11) - 5, by2 = u.y + Math.floor(self.rand() * 11) - 5;
          if (bgB ? !self.fits(u, bx, by2, 'foot') : (!self.pass('foot', bx, by2) || self.occ[by2 * self.w + bx])) continue;
          var md = 99; foes.forEach(function (f) { md = Math.min(md, bgB ? rd(bx, by2, u, f) : Math.abs(f.x - bx) + Math.abs(f.y - by2)); });
          var sc = -Math.abs(md - 3) + self.rand() * 0.5 - (Math.abs(bx - u.home.x) + Math.abs(by2 - u.home.y) > 7 ? 5 : 0);
          if (sc > bs) { bs = sc; best = [bx, by2]; }
        }
        if (best) { self.moveTo(u, best[0], best[1]); self.emit({ t: 'blink', id: u.id, x: u.x, y: u.y }); }
        break;
      case 'hazard':      // 2.3.0 땅에 남는 위험 (불길 · 독웅덩이 · 서리 · 어둠): 맞은 칸에 dur 초 — 그 위에 선 다른 편이 1초마다 다친다 (예고 칸처럼 붉게 보이고, 자동 전투는 비켜 선다)
        if (!tiles) break;
        var hk = e.k || 'fire', hn = 0;
        tiles.forEach(function (t, i) { if (e.every && i % e.every) return; if (!self.pass('foot', t[0], t[1]) && !self.pass('fly', t[0], t[1])) return; self.hazAt(t[0], t[1], hk, e.dur || 6, e.p || 3, e.s || null, u); hn++; });
        if (hn) { self.emit({ t: 'hazard', id: u.id, k: hk, tiles: self.hz.filter(function (h) { return h.by === u.id && h.t0 === self.t; }).map(function (h) { return [h.x, h.y]; }), dur: e.dur || 6 }); self.reDanger(); }
        break;
      case 'emerge':      // 2.3.0 땅굴: 겨눈 자리(예고의 가운데) 곁 빈 칸으로 솟아오른다 — 몸이 들어가는 자리만
        if (u.dead || !self._at) break;
        var ex = self._at[0], ey = self._at[1], ep = isBig(u) ? self.freeFit(u, ex - ((u.fw || 1) >> 1), ey - ((u.fh || 1) >> 1), 3) : self.freeNear(ex, ey, u.mt, 3);
        if (ep) { self.moveTo(u, ep.x, ep.y); self.emit({ t: 'blink', id: u.id, x: u.x, y: u.y, burrow: 1 }); }
        break;
      case 'boom':      // 2.3.0 터지는 몸 (불똥 도깨비): 효과를 다 준 뒤 스스로 쓰러진다
        if (!u.dead) { u.boomed = true; self.kill(u, null); }
        break;
    }
  });
  this._dashD = dashD0;
  if (o && o.eff && !o.part) return;      // 자리의 맥박 · 끝 효과는 여기까지
  if (S.zone && (!o || o.last) && !u._echo && !u.dead && !this.result) this.zoneStart(u, id, tiles);      // 남는 자리: 기술(마지막 박자)이 풀린 뒤에 깔린다
  if (o && !o.last) return;
  if (DS.secondCast && u.wiSt && !u._echo && !S.item && !S.trio && !S.ult && (!o || o.last)) DS.secondCast(this, u);

  if (u.fx && u.fx.echo && !u._echo && !u.dead && !S.ult && !S.item && !S.trio && !this.result && !S.eff.some(function (e) { return e.t === 'summon' || e.t === 'blink'; }) && this.rand() < Math.min(0.4, u.fx.echo)) {
    u._echo = true; this.emit({ t: 'gearfx', id: u.id, k: 'echo', sk: id });
    try { if (o) this.resolve(u, id, tiles, unitTgt && !unitTgt.dead ? unitTgt : null, { b: -1 }); else this.resolve(u, id, tiles, unitTgt && !unitTgt.dead ? unitTgt : null); } finally { u._echo = false; }
  }
};











P.ZN = { max: 10 };
P.seqStart = function (u, id, tiles, tgt, c, ride) {
  var S = SK[id], B = S.beats || [0], F = S.fall || null, d0 = F ? (F.delay == null ? 0.8 : F.delay) : 0;
  var Q = { id: ++this._qid, u: u, sk: id, tiles: tiles, tgt: tgt, c: c, t: 0, bi: 0, at: B, n: B.length, d0: d0, dz: !!(F && F.dz !== 0 && tiles), side: u.side, end: false, tele: !!this._teleQ || !!(F && tiles) };      // tele: 예고된(붉은 칸) 기술 — 박자마다 teleRes 가 듣는다
  if (S.tempo && S.tempo.pieces) {
    Q.tempo=S.tempo; Q.origin=[u.x,u.y];
    if (!Q.tempo.heal && !Q.tempo.buff && Q.tempo.count>=5) Q.series=Object.create(null);
  }

  if (this.duet && tgt && u.order && u.order.t==='skill' && u.order.id===id && u.order.tid===tgt.id && DS.triageSkill(this,u,id)) Q.help=true;

  if (ride && ride.kind) Q.ride = ride;
  this.sq.push(Q);
  this.emit({ t: 'skill', id: u.id, sk: id, fx: S.fx, tiles: tiles || this.victims(u, S, null).map(function (v) { return [v.x, v.y]; }), from: [u.x, u.y], qid: Q.id, beats: Q.n, fall: d0, dur: d0 + B[B.length - 1] });
  var start = Q.tempo && DS.ultPart(Q);
  if (F && tiles) { this.emit({ t: 'mark', qid: Q.id, id: u.id, sk: id, tiles: tiles, dur: d0 + (start ? start.at : B[0]), side: u.side }); if (Q.dz) this.reDanger(); }
  u.busy = F ? Math.max(0.55, F.hold || 0) : Math.max(0.55, B[B.length - 1] + 0.3);
  if (Q.tempo && Q.tempo.channel) u.busy = d0 + B[B.length-1] + .3;
  if (Q.tempo && (Q.tempo.kind==='p' || Q.tempo.kind==='w' || Q.tempo.heal && !Q.tempo.channel) && !S.dash && !S.back && !Q.ride) u.busy=.55;
  this.seqTick(0);      // 0초 박자는 바로
  return true;
};

var traceWi = Object.create(null);
['baram','dalma','seongdol','narae','nol','onyu','bitna','muyeong',
 'achilles','jeonwoochi','arthur','seonnyeo','jangbogo','jangyeongsil','heojun',
 'guanyu','liubei','dracula','zhugeliang','sunwukong','dokkaebi','aladdin','mulan','zhangfei',
 'yisunsin','seondeok','kimyusin','sejong','leonidas','gwanggaeto','choemuseon',
 'anyongbok','davinci','seosan','zhaoyun','jeanne','gwakjaeu',
 'janggeum','gangkamchan','jeongpyeonggu',
 'samyeong','nightingale','curie','captainhook','gwonyul','napoleon',
 'haewonmaek','hela','jeongyakyong','blackbeard','alexander',
 'leejema','medusa','wusong','icarus','genghis','zhenghe',
 'aura','widow','gambit','namora','genie','peterpan','valkyrie',
 'douma','blackmanta','tamayo','gyomei','storm','boromir','edward',
 'giyu','raven','chopper','alphonse','ran','marco',
 'drogo','neji','odysseus','puss','gangrim','mera','okoye','sooyoung','earhart','mumen','doflamingo','hook','nobara','yoriichi','agwi','jinbe','rocklee','tinker','magneto',
 'quill','lancelot','jekyll','sam','josuke',
 'panda','faust','denji','igris','spartacus',
 'yoda','shifu','walker','ochako','katakuri',
 'youngi','koby','sue','sasuke','maul','buzz',
 'kisame','dokja','wolvie','jinwoo','darthvader','yor','shoto',
 'byakuya','brook','chewie','gimli','joaquin','tenten','jessie',
 'tien','redg','akainu','shoko','joker','taku',
 'rengoku','nightking','grievous','usopp','kara',
 'naruto','king','gandal','rocket','mystique',
 'trunks','hagrid','dende','saruman','goni','orm','hani',
 'himmel','seolhwa','pororo','snape','ppopa','garou','kamo',
 'ichigo','crong','stark','byunggu','kaitokid','mcgonagall','rak',
 'wonder','kate','colossus','recoverygirl','wednesday','shuri','iida',
 'stibu','eomer','sanji','zatanna','sindbad','hange','profx',
 'jonsnow','reiner','kiyoung','sasha','oberyn','bellatrix','anya',
 'batman','attuma','rokki','buggy','dukchun','chrollo','hooni','olaf','beru','beast','denken','polnareff','gamora',
 'yoruichi','nelson','palpatine',
 'yuta','galadriel','boba','shangchi','yamamoto','doom','akua',
 'unohana','tatsumaki','donkey','madara','legolas','tailung',
 'daewi','sabo','greenarrow','tsunade','wanda','carol','dpool',
 'frankenstein', 'namor', 'leorio', 'daenerys', 'chahaein', 'khun', 'bam', 'sera', 'renji', 'mantis', 'elssa', 'fern', 'kurt', 'flash', 'junghyuk', 'grogu', 'hermione', 'woody', 'mustang', 'tsuyu', 'hippocrates', 'akaza', 'frieza', 'beida', 'jogo', 'kenshiro', 'cassie', 'hisoka', 'kizaru', 'endeavor', 'hyunsu', 'gohan', 'doraeng', 'tanjiro', 'minato', 'robin', 'reed', 'huatuo', 'dooly', 'soro', 'jeangrey', 'zenitsu', 'ribawi', 'catwoman', 'endorsi',
 'gildong', 'tanjiru', 'douner', 'quicksilver', 'frieren', 'nick', 'ghost', 'hyungseok',
 'sauron', 'jongin', 'luke', 'mikasa', 'shrek', 'dash', 'ttochi', 'aki', 'mahito', 'ulquiorra', 'mando', 'skat', 'hansolo', 'hunk', 'tigress', 'dumbledore',
 'megumi', 'orochimaru', 'toni', 'jjangi', 'kaido', 'nezuko', 'krillin', 'todo', 'nostradamus', 'jiraiya', 'pito', 'mbaku', 'johnny',
 'phantom', 'cyclops', 'mori', 'toru', 'vegeta', 'narutto', 'huidong', 'po', 'sentry', 'elasti', 'harry', 'dio', 'luffy', 'brucelee', 'jotaro'].forEach(function (id) { traceWi[id] = true; });
P.seqBeat = function (Q, part) {
  var u = Q.u, S = SK[Q.sk], i = Q.bi, tiles = Q.tiles, vs, more = part && part.more;
  if (more) Q.sub=(Q.sub||0)+1;
  else { Q.bi++; Q.sub=0; }
  var last = Q.bi >= Q.n;
  if (!u.dead && Q.tempo && (Q.tempo.kind==='f'||Q.tempo.kind==='j') && Q.tgt && Q.tgt.dead)
    Q.tgt=DS.tempoNext(this,Q,S)||Q.tgt;
  if (u.dead || (Q.tgt && Q.tgt.dead)) { Q.end = true; Q.cancel = true; return; }
  if (S.tg === 'self' && tiles && S.area !== 'all' && !(Q.tempo && Q.tempo.kind==='p')) tiles = Q.tiles = this.areaTiles(u, S, u.x, u.y);      // 제 둘레 기술은 박자마다 제 자리에서
  if (Q.dz) { Q.dz = false; this.reDanger(); }
  vs = Q.tgt ? [Q.tgt] : this.victims(u, S, tiles);
  if (Q.tempo && Q.tempo.kind==='d') {
    if (!Q.tagged) Q.tagged=vs;
    vs=Q.tagged.filter(function(v){return !v.dead && !v.veil && v.side!==u.side;});
    tiles=vs.map(function(v){return [v.x,v.y];});
  }

  var trace=traceWi[S.wi];
  if (more && (part.first || Q.t-Q.pulseAt>=.085 || trace || S.wi==='haesol' || S.wi==='byeol')) {
    Q.pulseAt=Q.t;
    var pulse={ t:'ultPulse', qid:Q.id, id:u.id, sk:Q.sk, i:i, at:Q.d0+part.at, from:[u.x,u.y] };

    if (trace || S.tg==='multi') pulse.ids=vs.map(function(v){return v.id;});
    this.emit(pulse);
  }
  if (!more) this.emit({ t: 'beat', qid: Q.id, id: u.id, sk: Q.sk, i: i, n: Q.n, last: last, tiles: tiles || vs.map(function (v) { return [v.x, v.y]; }), ids: vs.map(function (v) { return v.id; }), from: [u.x, u.y] });
  var tl0 = this._tele; if (Q.tele) this._tele = true;
  var helped=Q.help && !i && (!part || part.first) && DS.triageBeat(this,Q);
  var opt = { b:i, last:last, vs:vs, split:Q.ride && Q.ride.kind==='split' && Q.ride };
  if (Q.tempo) {
    opt.series=Q.series; opt.qid=Q.id;
    opt.heavy=Q.tempo.kind==='g' || (last && Q.tempo.kind==='b');
    if (part) {
      opt.part=part; opt.pools=Q.pools || (Q.pools=Object.create(null)); opt.healing=Q.tempo.heal; opt.triage=Q.tempo.kind==='m';
      opt.eff=DS.ultEffects(S,Q.tempo,part);
      if (Q.tempo.kind==='f') opt.chase=Q;
    }
  }
  this._at = Q.c; this.resolve(u, Q.sk, tiles, Q.tgt, opt); this._at = null;
  if (!more) Q.pools=null;
  if (helped) DS.triageStory(this,Q,helped);
  this._tele = tl0;
  if (!last) return;
  Q.end = true;
  if (Q.ride && !u.dead && !this.result) DS.rideFinish(this, u, Q.ride, tiles);
  else if (S.dash && tiles && !u.dead && !this.result) this.dashTo(u, tiles);
  if (S.back && !u.dead && !this.result) this.hopBack(u, S.back, Q.tgt);
};
P.seqTick = function (dt) {
  var sq = this.sq, i, Q, n = 0, dzD = false;
  for (i = 0; i < sq.length; i++) {
    Q = sq[i]; Q.t += dt;
    if (Q.u.dead) { Q.end = true; Q.cancel = true; }
    if (Q.tempo && Q.tempo.channel && (Q.cut || Q.u.x!==Q.origin[0] || Q.u.y!==Q.origin[1])) {
      Q.end=Q.cancel=true;
      Q.u.busy=Math.min(.12,Q.u.busy);
    }
    while (!Q.end && Q.bi < Q.n) {
      var part=Q.tempo && DS.ultPart(Q);
      if (Q.t + 1e-6 < Q.d0 + (part ? part.at : Q.at[Q.bi])) break;
      this.seqBeat(Q,part);
      if (Q.tempo && (Q.u.dead || this.result)) { Q.end=true; Q.cancel=Q.bi<Q.n; }
    }
    if (Q.end) { if (Q.dz) dzD = true; this.emit({ t: 'seqEnd', qid: Q.id, id: Q.u.id, sk: Q.sk, cancel: !!Q.cancel }); continue; }
    sq[n++] = Q;
  }
  sq.length = n;
  if (dzD) this.reDanger();
};
P.seqFlush = function () { for (var k = 0; k < 8 && this.sq.length; k++) { for (var i = 0; i < this.sq.length; i++) this.sq[i].t = 1e6; this.seqTick(0); } };      // 시험 · 도구용: 걸려 있는 박자를 지금 모두 푼다
P.zoneStart = function (u, id, tiles) {
  var S = SK[id], Z0 = S.zone, zn = this.zn, i, n = 0;
  if (!Z0 || !tiles || !tiles.length) return null;
  for (i = 0; i < zn.length; i++) { if (zn[i].u === u && zn[i].sk === id) { this.emit({ t: 'zoneEnd', zid: zn[i].id, cancel: true }); continue; } zn[n++] = zn[i]; }
  zn.length = n;
  while (zn.length >= this.ZN.max) this.emit({ t: 'zoneEnd', zid: zn.shift().id, cancel: true });      // 한 판에 ZN.max 자리까지 (가장 오래된 것부터 걷힌다)
  var Z = { id: ++this._qid, u: u, sk: id, tiles: tiles.slice(), el: 0, dur: Z0.dur || 4, every: Z0.every || 1, next: Z0.first != null ? Z0.first : (Z0.every || 1), k: Z0.k || 'fire', to: Z0.to === 'ally' ? 'ally' : 'foe', side: u.side, dz: !!Z0.dz, n: 0 };
  zn.push(Z);
  this.emit({ t: 'zone', zid: Z.id, id: u.id, sk: id, k: Z.k, tiles: Z.tiles, dur: Z.dur, side: Z.side, to: Z.to });
  if (Z.dz) this.reDanger();
  return Z;
};
P.zoneVs = function (Z) { return this.victims(Z.u, { side: Z.to === 'ally' ? 'ally' : 'enemy' }, Z.tiles).filter(function (v) { return v.side !== 'neutral'; }); };
P.zoneTick = function (dt) {
  var zn = this.zn, i, Z, Z0, n = 0, vs, dzD = false;
  for (i = 0; i < zn.length; i++) {
    Z = zn[i]; Z0 = SK[Z.sk].zone; Z.el += dt;
    if (Z.u.dead) { if (Z.dz) dzD = true; this.emit({ t: 'zoneEnd', zid: Z.id, cancel: true }); continue; }
    while (Z.el + 1e-6 >= Z.next && Z.next <= Z.dur + 1e-6 && !Z.u.dead && !this.result) {
      Z.next += Z.every; vs = this.zoneVs(Z);
      this.emit({ t: 'zoneTick', zid: Z.id, n: ++Z.n, ids: vs.map(function (v) { return v.id; }) });
      if (vs.length && Z0.eff) this.resolve(Z.u, Z.sk, Z.tiles, null, { eff: Z0.eff, vs: vs });
    }
    if (Z.el + 1e-6 >= Z.dur) {
      if (Z0.end && !Z.u.dead && !this.result) { vs = this.zoneVs(Z); if (vs.length) this.resolve(Z.u, Z.sk, Z.tiles, null, { eff: Z0.end, vs: vs }); }
      if (Z.dz) dzD = true; this.emit({ t: 'zoneEnd', zid: Z.id }); continue;
    }
    zn[n++] = Z;
  }
  zn.length = n;
  if (dzD) this.reDanger();
};

P.seqClear = function () {
  var i;
  for (i = 0; i < this.sq.length; i++) this.emit({ t: 'seqEnd', qid: this.sq[i].id, id: this.sq[i].u.id, sk: this.sq[i].sk, cancel: true });
  for (i = 0; i < this.zn.length; i++) this.emit({ t: 'zoneEnd', zid: this.zn[i].id, cancel: true });
  this.sq.length = 0; this.zn.length = 0; this.reDanger();
};
P.reDanger = function () {
  var a = this.dz.ally, e = this.dz.enemy, w = this.w;
  a.fill(0); e.fill(0);
  this.tele.forEach(function (T) { var z = T.u.side === 'enemy' ? a : e; T.tiles.forEach(function (t) { z[t[1] * w + t[0]] = 1; }); });
  for (var i = 0; i < this.hz.length; i++) { var h = this.hz[i]; if (h.side === 'env') { a[h.y * w + h.x] = 1; e[h.y * w + h.x] = 1; } else (h.side === 'enemy' ? a : e)[h.y * w + h.x] = 1; }      // 2.3.0: 땅의 위험도 비켜 선다
  var mk = function (tl, z) { for (var k = 0; k < tl.length; k++) z[tl[k][1] * w + tl[k][0]] = 1; };
  for (i = 0; i < this.sq.length; i++) if (this.sq[i].dz) mk(this.sq[i].tiles, this.sq[i].side === 'enemy' ? a : e);      // 예고 낙하의 표시
  for (i = 0; i < this.zn.length; i++) if (this.zn[i].dz && this.zn[i].to !== 'ally') mk(this.zn[i].tiles, this.zn[i].side === 'enemy' ? a : e);      // 붉은 칸으로 치는 자리
};

P.HZ = { max: 72, boss: 0.25 };
P.hazAt = function (x, y, k, dur, p, s, u) {
  var hz = this.hz, i, h;
  for (i = 0; i < hz.length; i++) { h = hz[i]; if (h.x === x && h.y === y && h.side === u.side) { h.t = Math.max(h.t, dur); h.dur = Math.max(h.dur, dur); h.k = k; h.p = Math.max(h.p, p); h.s = s || h.s; h.by = u.id; h.t0 = this.t; return h; } }
  if (hz.length >= this.HZ.max) hz.shift();
  h = { x: x, y: y, k: k, t: dur, dur: dur, p: p, s: s, side: u.side, by: u.id, t0: this.t, acc: 0.4, id: ++this._hzC };
  hz.push(h); return h;
};
P.hazTick = function (dt) {
  var hz = this.hz, gone = false, i, h, v, n = 0;
  for (i = 0; i < hz.length; i++) {
    h = hz[i]; h.t -= dt;
    if (h.t <= 0) { gone = true; continue; }
    hz[n++] = h;
    h.acc -= dt; if (h.acc > 0) continue;
    h.acc += 1;
    v = this.occ[h.y * this.w + h.x];
    if (!v || v.dead || v.side === h.side || v.side === 'neutral' || v._hzT === this.t) continue;
    if (h.k === 'fire' && v.passive === 'fireborn') continue;
    v._hzT = this.t;
    var src = this.byId[h.by], d = Math.max(1, Math.round(v.mhp / (v.hpK || 1) * h.p / 100 * (v.role === 'boss' ? this.HZ.boss : 1)));
    this.hurt(v, d, src && !src.dead ? src : null, { type: h.k === 'fire' ? 'burn' : h.k === 'poison' ? 'poison' : 'magic', refl: true, hz: 1 });
    if (!v.dead && h.s && !v.st[h.s]) this.addStatus(v, h.s, h.s === 'slow' ? 3 : 4, h.s === 'burn' || h.s === 'poison' ? 2 : 0, skySource(this,src));
  }
  hz.length = n;
  if (gone) this.reDanger();
};

P.auraTick = function (u) {
  var A = u.aura, us = this.units, i, v, n = 0;
  for (i = 0; i < us.length; i++) {
    v = us[i]; if (v.dead || v.side === u.side || v.side === 'neutral' || dist(u, v) > (A.r || 1)) continue;
    if (v.st[A.s] && v.st[A.s].t > 1) continue;
    this.addStatus(v, A.s, A.dur || 3, A.p || 0, skySource(this,u)); n++;
  }
  if (n) this.emit({ t: 'auraFx', id: u.id, s: A.s, r: A.r || 1 });
};

P.enrage = function (u) {
  var E = u.enr; if (!E || u.enraged || u.dead) return;
  u.enraged = true;
  u.atk = Math.round(u.atk * (1 + (E.atk || 0))); u.mag = Math.round(u.mag * (1 + (E.atk || 0))); u.spd = u.spd * (1 + (E.spd || 0));
  (E.add || []).forEach(function (k) { if (SK[k] && u.skills.indexOf(k) < 0) { u.skills.push(k); u.cd[k] = SK[k].cd0 || 0; } });
  u.gauge = Math.max(u.gauge, 80); u.gcd = Math.min(u.gcd, 0.6); u.rot = 0;
  if (u.casting) { var T0 = u.casting; this.tele = this.tele.filter(function (T) { return T !== T0; }); u.casting = null; this.emit({ t: 'castEnd', tid: T0.id, cancel: true }); this.reDanger(); u.busy = 0.2; }
  this.say(u, E.say || '격노');
  this.emit({ t: 'enrage', id: u.id });
};

var ITEM_FX = { herb: 1, mana: 1, endo: 1, camp: 1, smoke: 1 };      // 엔진이 효과를 아는 소모품 (나머지는 기술 i_키 로, 길잡이 깃발은 화면 쪽 DS.useFieldItem 으로)
var ITEM_SELF = { camp: 1, smoke: 1 };      // 2.14.0: 겨누지 않고 게이지도 들지 않는 들판의 소모품
P.itemCost = function (u) { return TK.item * this.q(u) * (u.fx && u.fx.itemUp ? 0.5 : 1); };      // 약초 · 마나초에 드는 게이지 (약초 솜씨 itemUp 이면 절반)

P.useSelfItem = function (u, key) {
  var self = this, zone = this.mode === 'zone';
  if (key !== 'camp' && key !== 'smoke') return false;
  if (key === 'camp' && (this.combat || !zone)) { this.say(u, '싸움이 없을 때만 쓴다'); return false; }
  if (key === 'smoke') {
    if (!this.combat || !zone) { this.say(u, '싸울 때만 쓴다'); return false; }
    if (this.units.some(function (e) { return !e.dead && e.side === 'enemy' && e.aggro && e.role === 'boss'; })) { this.say(u, '보스 앞에서는 못 쓴다'); return false; }
  }
  this.inv[key]--; this.emit({ t: 'item', id: u.id, key: key, tid: u.id }); this.emit({ t: 'inv' });
  if (key === 'camp') this.units.forEach(function (a) {
    if (a.dead || a.side !== 'ally') return;
    self.heal(a, a.mhp * 0.3); if (a.mmp && a.mp < a.mmp) a.mp = Math.min(a.mmp, a.mp + Math.round(a.mmp * 0.3)); a.gauge = 100;
  });
  if (key === 'smoke') {      // 서로 닿지 못해 물러날 때(tick)와 같은 길: 쫓던 적이 모두 가라앉는다. 걸어 둔 예고도 거둔다
    this.units.forEach(function (e) { if (!e.dead && e.side === 'enemy' && e.aggro) { e.aggro = false; e.calmT = self.t + 12; e.stuck = 0; self.emit({ t: 'calm', id: e.id }); } });
    if (this.tele.length) { this.tele = this.tele.filter(function (T) { if (T.u.side === 'enemy') { T.u.casting = null; self.emit({ t: 'castEnd', tid: T.id, cancel: true }); return false; } return true; }); this.reDanger(); }
    this.combat = false; this.lastHit = this.t; this.hushT = Math.max(this.hushT || 0, this.t + 12);      // 연막 속에서는 다른 무리도 우리를 잘 못 본다 (살금 가루와 같은 길)
  }
  u.busy = 0.35;
  return true;
};
P.useItem = function (u, key, tgt) {
  if (!(this.inv[key] > 0) || (DS.RETIRED_ITEMS && Object.prototype.hasOwnProperty.call(DS.RETIRED_ITEMS, key))) return false;
  if (DS.BAL.fix28 && !ITEM_FX[key]) { this.say(u, '여기서는 쓸 수 없다'); return false; }      // 효과 없이 개수만 깎이던 것 (귀환 두루마리·모닥불 꾸러미가 전투 막대로 들어오면)
  if (key === 'endo') { var EN = DS.ENDO || { gauge: 50, cd: 15 }; if (this.t < (this.endoT || 0)) { this.say(u, '기운초는 ' + Math.ceil(this.endoT - this.t) + '초 뒤'); return false; } this.endoT = this.t + EN.cd; this.inv.endo--; u.gauge = Math.min(100, u.gauge + EN.gauge); this.emit({ t: 'item', id: u.id, key: key, tid: u.id }); this.emit({ t: 'inv' }); u.busy = 0.2; return true; }
  if (ITEM_SELF[key]) return this.useSelfItem(u, key);
  if (key === 'mana' && this.t < (this.manaT || 0)) { this.say(u, '마나초는 ' + Math.ceil(this.manaT - this.t) + '초 뒤'); return false; }      // 3.2.0: 마나초도 부대가 함께 쉰다 (기술이 마나만 쓰게 된 대신)
  var up = u.fx && u.fx.itemUp ? Math.min(1, u.fx.itemUp) : 0;      // 2.14.0 약초 솜씨: 효과가 늘고 드는 게이지가 절반
  var c = this.itemCost(u); if (u.gauge < c) return false;
  tgt = tgt || u; this.inv[key]--; u.gauge -= c;
  this.emit({ t: 'item', id: u.id, key: key, tid: tgt.id }); this.emit({ t: 'inv' });
  if (up) this.gfx(u, 'itemUp');
  if (key === 'herb') this.heal(tgt, tgt.mhp * 0.4 * (1 + up));
  if (key === 'mana') { var a = Math.min(tgt.mmp - tgt.mp, Math.round(tgt.mmp * 0.5 * (1 + up))); tgt.mp += a; this.emit({ t: 'mana', id: tgt.id, v: a }); this.manaT = this.t + ((DS.MANA_POT || {}).cd || 0); }
  u.busy = 0.35;
  return true;
};



P.aiItems = function (u, foes) {
  var inv = this.inv, self = this, S;
  if (!foes || !foes.length || u.role !== 'cmd') return false;
  if (inv.salve > 0 && (S = SK.i_salve) && (u.st.poison || u.st.burn) && u.hp < u.mhp * 0.6 && u.gauge >= S.tick * this.q(u) && this.cast(u, 'i_salve', u)) return true;
  if (inv.smoke > 0 && this.mode === 'zone' && u.hp < u.mhp * 0.2 && !(inv.herb > 0) && !foes.some(function (f) { return f.role === 'boss'; }) && this.useItem(u, 'smoke')) { this.fleeT = this.t + 60; this.hushT = this.t + 60; return true; }      // 달아났으면 숨을 고른다 (aiCmd)
  if (inv.mana > 0 && u.mmp && u.mp < u.mmp * 0.25 && u.gauge >= this.itemCost(u) && this.t >= (this.manaT || 0) && !(u.fx && u.fx.seal) &&
    (u.skills || []).some(function (k) { return SK[k] && !SK[k].item && DS.skMpU(u, SK[k]) > u.mp; }) && this.useItem(u, 'mana', u)) return true;
  if (inv.endo > 0 && u.gauge < 15 && this.t >= (this.endoT || 0) && (u.hp < u.mhp * 0.5 || foes.some(function (f) { return f.role === 'boss'; })) &&
    foes.some(function (f) { return dist(u, f) <= self.reach(u) + 1; }) && this.useItem(u, 'endo')) return true;
  if (inv.horn > 0 && (S = SK.i_horn) && (foes.length >= 5 || foes.some(function (f) { return f.role === 'boss'; })) && !(u.cd.i_horn > 0) && u.gauge >= S.tick * this.q(u)) {
    var cs = this.cmds(), g = 0; cs.forEach(function (c) { g += c.gauge; });
    if (cs.length && g / cs.length < 30 && this.cast(u, 'i_horn', u)) return true;
  }
  return false;
};

P.aiCamp = function (u) {
  if (!(this.inv.camp > 0) || this.mode !== 'zone' || this.combat) return false;
  var cs = this.cmds(), g = 0, hp = 0, low = false; if (!cs.length) return false;
  cs.forEach(function (c) { g += c.gauge; hp += c.hp / c.mhp; if (c.hp < c.mhp * 0.4) low = true; });
  return g / cs.length < 35 && (low || hp / cs.length < 0.6) && this.useItem(u, 'camp');
};


P.atkCost = function (u) { return TK.attack * this.q(u) * (u.fx && u.fx.atkTick ? Math.max(0.6, u.fx.atkTick) : 1); };
P.attack = function (u, v, choices) {
  var c = this.atkCost(u);
  if (u.gauge < c) { this.wait(u); return true; }
  if (choices && this.tacAim) v = DS.tacTarget(this,u,v,choices);
  if (u.evadeAim) delete u.evadeAim;
  var landed = false, startHp = v.hp;
  if (u.order && u.order.vow && this.mode==='zone') DS.vowSwing(this,u,v);
  u.gauge -= c; if (v.x !== u.x) u.face = v.x > u.x ? 1 : -1;
  var d = dist(u, v), m = (u.basic || 1) * (d < u.rng[0] ? 0.7 : 1), n = (u.passive === 'twin' || u.twin) ? 2 : 1;
  var vt = isBig(v) ? nearT(v, u.x, u.y) : v;
  this.emit({ t: 'atk', id: u.id, tid: v.id, kind: u.atkKind, tx: vt.x, ty: vt.y });
  for (var k = 0; k < n && !v.dead; k++) {
    if (v.fx && v.fx.eva && this.rand() < Math.min(0.35, v.fx.eva)) { this.emit({ t: 'miss', id: v.id, by: u.id }); this.gfx(v, 'eva', u.id); continue; }      // 회피 (회피 칸이 없는 상대에게는 주사위를 굴리지 않는다)
    var crit = this.rand() < (u.crit || 0.06) + (u.trP ? u.trP.c : 0), dmg = this.calc(u, v, m * (n > 1 ? 0.65 : 1) * (crit ? 1.5 + (u.fx && u.fx.critX || 0) : 1) * (u.fx && (u.fx.firstHit || u.fx.stackHit) ? this.fxAtkMul(u, v) : 1));      // critX: 치명타 피해 덤 (장비)
    var vx = v.x, vy = v.y, before = v.hp;
    this.hurt(v, dmg, u, { crit: crit, type: u.dtype });
    if (u.sky && u.dead) break;      // 반사로 승계한 뒤에는 이전 주인의 장비 효과가 새로 붙지 않는다.
    if (v.hp < before || v.dead) landed = true;
    if (u.sky || v.sky) dmg = Math.min(dmg, Math.max(0, before - v.hp));
    if (this.drainOf(u)) this.leech(u, dmg * this.drainOf(u));
    if (u.trP && this.trioHit) this.trioHit(u, v, dmg);      // 삼합 효과: 맞힌 상태 · 흡혈 (trio.js)
    if (u.fx && (u.fx.pierce || u.fx.splash) && !this.result) this.fxSpread(u, { x: vt.x, y: vt.y, id: v.id, me: v }, dmg);      // 2.1.0: 꿰뚫기·튀기기 (맞힌 적이 쓰러져도 그 자리에서)
    if (u.fx && u.fx.hitSt && !v.dead) for (var sk in u.fx.hitSt) if (this.rand() < Math.min(0.6, u.fx.hitSt[sk])) this.addStatus(v, sk, sk === 'poison' ? 8 : 6, sk === 'poison' ? 3 : 0, skySource(this,u));      // 적중 시 상태
    if (u.fx && !this.result && !u.dead) this.fxOnHit(u, v, dmg, crit);      // 전설 손질: 기본 공격의 덤
  }
  if (landed && DS.secondHit && (this.vs || u.sky ? u.side !== v.side : u.side === 'ally' && v.side === 'enemy') && !this.result && !u.dead) DS.secondHit(this, u, v, startHp);
  u.busy = 0.5;
  return true;
};

P.addStatus = function (v, s, dur, p, by) {
  if (v.sky && !v.aggro) return false;
  if (v.fx) { if (v.fx.immune && v.fx.immune[s]) { this.gfx(v, 'immune', null, s); return false; } if (v.fx.stRes) dur *= 1 - Math.min(0.7, v.fx.stRes); }
  var st1 = v.role === 'boss' ? dur * 0.5 : dur, st0 = v.st[s];      // 2.14.0: 같은 상태가 다시 걸리면 센 쪽 · 긴 쪽을 남긴다 (약한 표식이 센 표식을 지우지 않게 · 쌓인 독 피해도 그대로)
  if (st0) { if (st1 > st0.t) st0.t = st1; if ((p || 0) >= st0.p) { st0.p = p || 0; if (by) st0.by = by; } }
  else { v.st[s] = { t: st1, p: p || 0, acc: 0 }; if (by) v.st[s].by = by; }
  var se = { t: 'status', id: v.id, s: s }; if (st0) se.re = 1; if (v.role === 'boss') se.half = 1; this.emit(se);      // by: 우리 편이 건 화상 · 중독은 그 사람이 준 피해로 친다 (2.2.6)
  return true;
};

P.leech = function (u, amt) { var a = this.heal(u, amt, true); if (a > 0) u.leechAcc = (u.leechAcc || 0) + a; };
P.reach = function (u) { return this.reachAt(u,u.x,u.y); };
P.reachAt = function (u,x,y) { return u.rng[1] + (u.atkKind === 'arrow' && this.kind[y * this.w + x] === 'hill' ? 1 : 0) + (u.trP ? u.trP.g : 0); };      // 삼합 효과: 사거리

P.engage = function (u, v, r0, r1, fire, max) {
  var d = dist(u, v);
  if (d <= r1 && d >= r0) return fire.call(this);
  var dz = this.dz[u.side], foe = u.side === 'enemy', land = this.cst[0], kind = this.kind, hot = this.burns(u), bg = isBig(u) || isBig(v);
  var r = this.go(u, function (x, y, c, i) {
    var dd = bg ? rd(x, y, u, v) : Math.abs(x - v.x) + Math.abs(y - v.y);
    if (dd === 0) return null;
    var s = (dd <= r1 && dd >= r0) ? c - (r1 > 1 ? Math.min(dd, r1) * 0.4 : 0) : 500 + dd * 20 + c;
    if (foe && !land[i]) s += 40;
    if (hot && kind[i] === 'lava') s += 6;      // 때릴 자리가 여럿이면 용암 밖에서 때린다
    return s + (dz[i] ? 300 : 0);
  }, max || 30);
  if (r === 'here') { this.wait(u, 0.25); u.stuck = (u.stuck || 0) + 1; } else u.stuck = 0;
  return true;
};
P.foes = function (u) {   // 싸움이 붙은 상대
  return this.units.filter(function (v) { return !v.dead && !v.veil && v.side !== u.side && (u.side === 'enemy' || v.aggro); });
};
P.friends = function (u) { return this.units.filter(function (v) { return !v.dead && v.side === u.side && v.role !== 'shade'; }); };      // 2.5.0: 그림자(이름 부르기)는 고침 · 가호의 대상이 아니다 (shade.js)

P.allies = function () {
  if (this._allyV !== this._ver) { this._ally = this.units.filter(function (v) { return !v.dead && v.side === 'ally'; }); this._allyV = this._ver; }
  return this._ally;
};

P.sweep = function () {
  var us = this.units, t = this.t, n = 0, i, u;
  for (i = 0; i < us.length; i++) {
    u = us[i];
    if (u.dead && (u.side === 'enemy' || u.role === 'summon' || u.role === 'shade') && t - (u.deadT || 0) > 5) { if (this.byId[u.id] === u) delete this.byId[u.id]; u.gone = true; }
    else us[n++] = u;
  }
  us.length = n;
};
P.pickTarget = function (u, foes, anchor, maxD) {
  var best = null, bs = 1e9, r1 = this.reach(u);
  for (var i = 0; i < foes.length; i++) {
    var v = foes[i], d = dist(u, v);
    if (anchor && dist(anchor, v) > maxD && d > 3 && !(this.mode === 'zone' && v.prov > this.t && dist(anchor, v) <= 9)) continue;
    var s = d * 10 + (v.hp / v.mhp) * 6 + (d <= r1 ? -25 : 0);
    if (DS.COUNTER[u.kind] === v.kind) s -= 8;
    if (u.atkKind === 'arrow' && has(v, 'fly')) s -= 8;
    if (!this.five && u.side === 'enemy') { s += v.def * 0.05; if (v.role !== 'cmd') s += 3; if (u.hate === v.id && !(u.hateT <= this.t)) s -= u.hateP || 12; if (v.back) s += 30; if (v.shun) s += v.shun; }      // 2.5.0 shun: 적은 그림자보다 산 사람을 먼저 노린다 (shade.js)      // hate: 도발한 용병 (hateT 까지, hateP 만큼 더 노린다)      // 물러나는 용병은 덜 노린다 (아예 안 노리지는 않는다 — 곁에 남은 상대가 없으면 쫓는다)
    else { if (v.skills && v.skills.indexOf('e_heal') >= 0) s -= 10; if (u.hate === v.id && !(u.hateT <= this.t)) s -= u.hateP || 12; if (v.pri) s -= v.pri; }      // 2.3.0: 적의 도발(방패병)도 우리 편을 끌어당긴다 · pri = 먼저 쳐야 할 적(주술사 · 터지는 몸)
    if (s < bs) { bs = s; best = v; }
  }
  return best;
};


DS.BAL.dodge = DS.BAL.dodge || { ally: 0.7, enemy: 0.55, boss: 0.85, d0: 0.35, d1: 1.5 };      // 알아챌 확률 · 알아채기까지 걸리는 시간(초) d0~d1
P.dodgeRoll = function (u) {
  var D = DS.BAL.dodge, p = this.five || u.side === 'ally' ? D.ally : u.role === 'boss' ? D.boss : D.enemy;
  if (u.side === 'ally' && u.order && u.order.t === 'move') return this.t;      // 사람이 직접 옮기는 중이면 굴리지 않는다
  return this.rand() < p ? this.t + D.d0 + this.rand() * (D.d1 - D.d0) : Infinity;
};
P.dodge = function (u) {
  if (isBig(u)) return false;      // 2.3.0: 큰 몸은 예고를 맞받는다
  var dz = this.dz[u.side], w = this.w;
  if (!dz[u.y * w + u.x]) { u._dzAt = null; return false; }
  if (u.casting) return false;
  if (u._dzAt == null) u._dzAt = this.dodgeRoll(u);
  if (this.t < u._dzAt) return false;
  var r = this.go(u, function (x, y, c, i) { return dz[i] ? null : c; }, 8);
  if (r === 'here') return false;
  return true;
};


P.cutChannel = function (u) {
  this.sq.forEach(function(q){ if(q.u===u && q.tempo && q.tempo.channel) q.cut=true; });
};
P.setOrder = function (id, o) {
  var u = this.byId[id]; if (!u || u.dead || u.side !== 'ally') return;
  if (u.evadeAim) delete u.evadeAim;
  if (this.rear && o) delete this.rear.line[id];
  if (this.watch && this.watch.pick && this.watch.pick.id === id) this.watch.pick=null;      // 망루에서 새로 내린 명령이 다음 습격 예약보다 먼저다
  u.order = o;
  if (o && o.t === 'move') {
    u.holdT = 0;
    this.cutChannel(u);
  }
  if (u.busy > 0 && !u.casting) u.busy = Math.min(u.busy, o && o.t === 'move' ? 0.12 : (u.busy < 0.3 ? 0.05 : u.busy));   // 이동 명령은 무엇보다 먼저
};


P.planMove = function (u, o) {
  var self = this, w = this.w, me = u.y * w + u.x, tx = o.x, ty = o.y;
  function pick(mode) {
    var list = self.flood(u, 400, mode), best = -1, bs = Infinity, n, i, px, sc, j;
    for (n = 0; n < list.length; n++) {
      i = list[n]; if (self.occ[i] && self.occ[i] !== u && self.occ[i].side !== u.side) continue;
      px = i % w; sc = (Math.abs(px - tx) + Math.abs((i - px) / w - ty)) * 100 + self._d[i];
      if (sc < bs) { bs = sc; best = i; }
    }
    var r = { d: 1e9, path: [], foe: false };
    if (best < 0) return r;
    px = best % w; r.d = Math.abs(px - tx) + Math.abs((best - px) / w - ty);
    for (j = best; j >= 0 && j !== me; j = self._p[j]) { r.path.unshift(j); if (self.occ[j] && self.occ[j].side !== u.side) r.foe = true; }
    return r;
  }
  var a = pick(2), stuck = o.fail >= 8, b;
  if (a.foe || stuck) { b = pick(stuck ? 0 : 1); if (b.d <= a.d) a = b; }
  o.path = a.path;
};



P.ordGuard = function (u) {
  if (this.dodge(u)) return true;
  if (this.combat && u.order.t !== 'item' && u.hp < u.mhp * 0.3 && this.inv.herb > 0 && u.gauge >= TK.item) return this.useItem(u, 'herb', u);
  return false;
};

P.shoveRow = function (v, dx, dy, side, left) {
  if (left <= 0) return;
  var nx = v.x + dx, ny = v.y + dy, w = null, i, q;
  if (!this.occ[ny * this.w + nx]) return;
  for (i = 0; i < this.units.length; i++) { q = this.units[i]; if (!q.dead && q !== v && q.x === nx && q.y === ny) { w = q; break; } }
  if (!w || w.side === side || w.side !== v.side || w.role === 'boss' || isBig(w)) return;
  this.shoveRow(w, dx, dy, side, left - 1);
  if (!this.pass(w.mt, nx + dx, ny + dy) || this.occ[(ny + dy) * this.w + nx + dx]) return;
  this.moveTo(w, nx + dx, ny + dy); this.emit({ t: 'knock', id: w.id, x: w.x, y: w.y });
};
P.runOrder = function (u) {
  var o = u.order, self = this, v, S, r;
  if (o.link && !DS.linkReady(this,u,o)) {
    u.order=null; this.say(u,'연계 취소'); return false;
  }
  switch (o.t) {
    case 'hold':
      v = this.pickTarget(u, this.foes(u).filter(function (f) { return dist(u, f) <= self.reach(u); }));
      if (v) return this.attack(u, v);
      this.wait(u, 0.2); return true;
    case 'move':
      if (o.vow && this.mode==='zone') return DS.vowStep(this,u,o);


      if (o.gap && this.gap) {
        if (!DS.gapStep(this,u,o)) { u.order = null; return false; }

        var front=this.occ[o.path[0]];
        if (front && front.side==='enemy') return this.attack(u,front);
        if (this.step(u,o.path[0])) o.path.shift();
        return true;
      }
      if (o.lamp && this.mode === 'scn' && this.lamps) {
        if (!DS.lampStep(this,u,o)) { u.order = null; return false; }
        if (this.step(u,o.path[0])) o.path.shift();
        return true;
      }

      if (o.evade && o.path && o.path.length) {
        var danger = this.dz.ally, last = o.path[o.path.length-1];
        if (!danger[u.y*this.w+u.x] || danger[last] || !this.adj(u,o.path[0])) { u.order = null; return false; }
        for (var k=0;k<o.path.length;k++) {
          var j = o.path[k];
          if (this.occ[j] || !this.pass(u.mt,j%this.w,Math.floor(j/this.w))) { u.order = null; return false; }
        }
      }

      if (o.path && o.path.length && !this.adj(u, o.path[0])) o.path = null;      // 밀려났다(넉백·자리 바꿈): 이웃하지 않은 칸으로 건너뛰지 않고 길을 다시 잡는다
      if (!o.path) this.planMove(u, o);
      if (!o.path.length) {
        u.order = null;
        if (this.combat) {
          u.holdT = this.t + 5;

          if (o.evade && o.followHit && !this.expRound && (this.mode === 'scn' || this.mode === 'zone') &&
              u.x === o.x && u.y === o.y && !this.dz.ally[u.y*this.w+u.x]) u.evadeAim = o.followHit;
        }
        this.emit({ t: 'arrive', id: u.id }); return false;
      }
      var nx = o.path[0], oc = this.occ[nx];
      if (oc && oc !== u && !(oc.side === u.side && this.canSwap(u, oc))) {
        var mine = oc.side === u.side;
        o.fail = (o.fail || 0) + 1; if (o.b0 == null) o.b0 = this.t;
        if (mine && o.path.length === 1 && o.fail >= 8) { u.order = null; if (this.combat) u.holdT = this.t + 5; this.emit({ t: 'arrive', id: u.id }); return false; }      // 찍은 칸을 비켜 주지 않는 아군: 그 곁이 도착이다
        if (this.t - o.b0 > 10) {      // 10초를 기다려도 길이 열리지 않는다: 그만둔다 (화면에서 알릴 수 있게 알린다)
          u.order = null; if (this.combat) u.holdT = this.t + 5; this.emit({ t: 'blocked', id: u.id, x: o.x, y: o.y }); return false;
        }
        if (o.fail % 4 === 0) o.path = null;      // 다른 길이 열렸는지 다시 본다
        if (!mine && dist(u, oc) <= this.reach(u)) {      // 길을 막아선 적은 친다. 치고 있는 동안은 포기하지 않는다
          if (u.gauge >= this.atkCost(u)) o.b0 = this.t;
          return this.attack(u, oc);
        }
        this.wait(u, 0.12); return true;
      }
      if (this.step(u, nx)) { o.path.shift(); o.fail = 0; o.b0 = null; }
      return true;
    case 'attack':
      v = this.byId[o.tid];
      if (o.vow && (this.mode!=='zone' || this.leader!==u.id || DS.vowPack(this).indexOf(v)<0)) { u.order=null; return false; }
      if (!v || v.dead) { u.order = null; return false; }
      this.rouseNear(u, v);

      if (o.signal && u.auto && (u.rsv || u.rsvU) && v.aggro && !v.veil && !v.gone &&
          !(v._invT > this.t) && this.rsvTry(u, this.foes(u), v)) return true;
      if (o.footing && DS.footOrder(this,u,v,o)) return true;
      return this.engage(u, v, 1, this.reach(u), function () { return this.attack(u, v); }, 80);
    case 'skill':
      S = SK[o.id];
      if (o.triage && !DS.triageValid(this,u,o)) {
        u.order=null; this.say(u, '지원 취소'); return false;
      }
      if (u.fx && u.fx.seal && !S.item) { u.order = null; this.say(u, '기술 봉인'); return false; }
      if ((u.mp || 0) < DS.skMpU(u, S) || (S.item && !(this.inv[o.id.slice(2)] > 0))) { u.order = null; this.say(u, S.item ? '없다!' : '마나 부족'); return false; }
      var c = this.skCost(u, S);
      if (u.cd[o.id] > 0 && this.skFree(u, S)) { this.wait(u); return true; }      // 3.2.0: 재사용을 기다린다 (예전에 게이지가 차기를 기다리던 자리)
      if (S.tg === 'self' || S.tg === 'multi') {      // r36: 여럿을 고르는 필살기(세 갈래 화살)는 겨누지 않는다
        if (u.gauge < c) { this.wait(u); return true; }
        this.cast(u, o.id, null); u.order = null; return true;
      }
      if (S.tg === 'dir') {
        if (u.gauge < c) { this.wait(u); return true; }
        this.cast(u, o.id, { x: o.x, y: o.y }); u.order = null; return true;
      }

      if (o.wind) {
        var mark = this.byId[o.wind], shot = DS.windPlan(this, u, S, mark);
        if (shot) { o.x = shot.x; o.y = shot.y; o.approach = false; }
        else if (!o.approach || !mark || mark.dead || mark.gone || mark.veil || dist(u, o) <= S.rng[1]) {
          u.order = null; this.say(u, '표적을 놓쳤다'); return false;
        }
      }
      v = o.tid ? this.byId[o.tid] : { x: o.x, y: o.y };
      if (!v || v.dead) { u.order = null; return false; }
      if (o.tid && v.side === 'enemy') this.rouseNear(u, v);
      if (dist(u, v) < S.rng[0]) { u.order = null; this.say(u, '너무 가깝다'); return false; }
      return this.engage(u, v, S.rng[0], S.rng[1], function () {
        if (u.gauge < c) { this.wait(u); return true; }

        if (this.duet && this.duet.call && this.duet.call.order === o) this.duet.call.until = this.t + 1.5;
        this.cast(u, o.id, v); u.order = null; return true;
      }, 80);
    case 'item':
      v = o.tid ? this.byId[o.tid] : u;
      if (!v || v.dead || !(this.inv[o.key] > 0)) { u.order = null; return false; }

      if (o.air != null && !DS.airValid(this,u,v,o.air)) { u.order = null; return false; }
      if (o.key === 'endo' || ITEM_SELF[o.key]) { this.useItem(u, o.key); u.order = null; return true; }
      return this.engage(u, v, 0, 2, function () {
        if (u.gauge < this.itemCost(u)) { this.wait(u); return true; }
        this.useItem(u, o.key, v); u.order = null; return true;
      }, 80);
  }
  u.order = null; return false;
};
P.rouseNear = function (u, v) { if (v.side === 'enemy' && !v.aggro && dist(u, v) <= 7) this.rouse(v); };









P.bestMana = 300; P.bestFree = 0.6;      // 마나가 최대의 bestFree 이상이면 마나는 따지지 않는다. 그 아래로는 줄어드는 만큼 무겁게
P.bestDebuff = 2;      // 피해 없는 약화 기술(둔화·저주)의 값: 보스에게 넣는 평타 이만큼 (효과 하나에)
P.bestSup = 8;         // 가호를 건 뒤 이 초 동안은(또는 공격 기술을 쓸 때까지) 다음 가호를 미룬다
P.bestMin = 1.15;
P.bestNoOwe = 1;      // 1: 치유를 맡은 지휘관은 치유·가호·소환 뒤에 평타를 빚지지 않고 바로 공격 기술을 모은다 (aiCmd) / 2: 모든 지휘관 / 0: 끔
function posBuff(e) { return e.t === 'buff' && (e.p > 0 || e.s === 'shd'); }      // 2.2.6: 보호막(shd)은 p 대신 m 을 지닌 가호
function isOff(S) { var t = S.eff[0].t; return !(t === 'heal' || t === 'cleanse' || t === 'summon' || posBuff(S.eff[0])); }

P.estDmg = function (u, v, e, item) {
  var type = e.type || (item ? 'magic' : null) || u.dtype || 'phys';
  var A = e.flat ? 30 + 4.5 * u.L : e.stat === 'atk' ? u.atk : e.stat === 'mix' ? (u.atk + u.mag) * 0.6 : (type === 'phys' ? u.atk : u.mag);
  if (!e.flat) A *= this.bf(u, 'atk');
  var raw = A * e.m, d = Math.max(raw * 0.15, raw - (type === 'phys' ? v.def : v.res) * this.bf(v, 'def') * 0.5);
  if (type === 'phys') {
    if (DS.COUNTER[u.kind] === v.kind) d *= 1.25;
    if (u.atkKind === 'arrow' && has(v, 'fly')) d *= 1.5;
    if (has(v, 'ethereal')) d *= 0.5;
  }
  if (type === 'holy' && (has(v, 'undead') || has(v, 'demon'))) d *= 1.5;
  if (u.fx && u.fx.bossDmg && v.role === 'boss') d *= 1 + u.fx.bossDmg;
  if (v.st && v.st.mark) d *= 1 + (v.st.mark.p || 20) / 100;      // 2.2.6 표식
  if (e.vs && vsHit(v, e.vs)) d *= e.vx || 1.5;      // 2.2.6 맞물림 (둔화 · 화상 · 젖음 · 표식 …)
  if (e.hitShare) d = Math.max(1, Math.round(d * e.hitShare));
  return e.afterDef ? d * e.afterDef : d;
};

P.dotVal = function (v, e) { var bs = v.role === 'boss', n = Math.floor((bs ? e.dur * 0.5 : e.dur) / 2); return Math.min(v.hp, v.mhp * (e.p || 0) / 100 * (bs ? 0.25 : 1) * n); };

P.chainVal = function (u, v0, e, foes) {
  var hit = [v0], from = v0, out = 0, i, f, d, nx, nd;
  for (var c = 0; c < e.n; c++) { nx = null; nd = 99; for (i = 0; i < foes.length; i++) { f = foes[i]; if (hit.indexOf(f) >= 0) continue; d = dist(from, f); if (d <= e.r && d < nd) { nd = d; nx = f; } } if (!nx) break; hit.push(nx); out += Math.min(nx.hp, this.estDmg(u, nx, e)) * (nx.role === 'boss' ? 1.5 : 1); from = nx; }
  return out;
};
P.auraVal = function (u, e) {      // 2.2.5: 기공(aura)이 실제로 채울 체력의 합 (난수 없음)
  var amt = (u.mag * e.m + 8) * (this.five || u.side === 'ally' ? DS.BAL.healAlly : 1), out = 0, us = this.units, f;
  for (var i = 0; i < us.length; i++) { f = us[i]; if (!f.dead && f.side === u.side && dist(u, f) <= e.r) out += Math.min(f.mhp - f.hp, amt); }
  return out;
};
P.mendTgt = function (u, r) {      // 2.2.5: 기 전하기의 대상 — r 칸 안 우리 편 가운데 체력 비율이 가장 낮은 이 (90% 아래만 · 가주는 조금 먼저)
  if (u._mtT === this.t && u._mtR === r && u._mtV === this._hv && !(u._mtB && (u._mtB.dead || u._mtB.hp >= u._mtB.mhp))) return u._mtB;      // 2.2.6: 같은 틱 · 같은 반경이면 다시 재지 않는다 (기술마다 살필 때)
  var best = this._mendScan(u, r); u._mtT = this.t; u._mtR = r; u._mtV = this._hv; u._mtB = best; return best;
};
P._mendScan = function (u, r) {
  var best = null, lo = 0.9, us = this.units, f, rt;
  for (var i = 0; i < us.length; i++) { f = us[i]; if (f.dead || f.side !== u.side || dist(u, f) > r || f.hp >= f.mhp) continue; rt = f.hp / f.mhp - (f.role === 'cmd' ? 0.05 : 0); if (rt < lo) { lo = rt; best = f; } }
  return best;
};
P.bestSkill = function (u, foes, ord, keep) {
  var nt, self = this, best = null, bs = 0, bv = 0, mmp = u.mmp || 1, scarce = Math.max(0, 1 - (u.mp || 0) / mmp / this.bestFree), n, i, v, d;
  var BE = { m: u.basic || 1 }, ac = TK.attack * (u.fx && u.fx.atkTick ? Math.max(0.6, u.fx.atkTick) : 1), raw = 0, top = 0;
  function sumVal(S, vs) {      // 맞는 대상들의 값 합. raw 에는 지금 규칙의 머릿수(보스 2), top 에는 그 가운데 평타가 가장 잘 듣는 대상의 평타 값
    var s = 0, k, q, x, e, w, b, one, dm = S.eff[0].t === 'dmg';
    raw = 0; top = 0;
    for (k = 0; k < vs.length; k++) {
      x = vs[k]; w = x.role === 'boss' ? 1.5 : 1; raw += x.role === 'boss' ? 2 : 1;
      b = Math.min(self.estDmg(u, x, BE), x.hp); one = 0; var own = null;
      for (q = 0; q < S.eff.length; q++) {
        e = S.eff[q];
        if (e.t === 'status' && !e.to) { own = own || {}; own[e.s] = 1; }      // 여러 박자: 앞 박자가 붙인 상태를 뒤 박자가 노린다 (불 → 얼음 → 번개) — 그 몫도 값에 친다
        if (e.t === 'dmg') { d = self.estDmg(u, x, e, S.item); if (own && e.vs && !vsHit(x, e.vs) && e.vs.split('|').some(function (k9) { return own[k9]; })) d *= e.vx || 1.5; one += Math.min(d, x.hp) + (e.drain ? b * 0.2 : 0); }
        else if (e.t === 'status' && (e.s === 'burn' || e.s === 'poison')) one += x.st[e.s] ? 0 : self.dotVal(x, e) * 0.5;      // 2.2.6: 화상 · 중독은 깎을 만큼 (반쯤만 믿는다)
        else if (e.t === 'status' && e.s === 'mark') one += x.st.mark ? 0 : b * (x.role === 'boss' ? 1.2 : 0.6);      // 표식: 모두가 더 아프게 친다
        else if (e.t === 'status') one += x.st[e.s] ? 0 : b * (dm ? 0.2 : self.bestDebuff);
        else if (e.t === 'taunt' && !e.to) one += x.hate === u.id && x.hateT > self.t + 1 ? 0 : b * (u.hp > u.mhp * 0.5 ? 0.35 : 0.05);      // 도발: 튼튼할 때 값이 있다
        else if (e.t === 'pull') one += dist(u, x) > 1 ? b * 0.2 : 0;
        else if (e.t === 'buff' && e.p < 0) one += b * (dm ? 0.1 : self.bestDebuff * 0.5);
        else if (e.t === 'gauge' && e.v < 0) one += b * 0.3;
      }
      if (S.zone && S.zone.to !== 'ally') { var ZE = (S.zone.eff || []).concat(S.zone.end || []), zq, zn0 = Math.max(1, Math.floor((S.zone.dur || 4) / (S.zone.every || 1)));      // 남는 자리: 그 위에 머물 만큼만 믿는다 (맥박의 절반)
        for (zq = 0; zq < ZE.length; zq++) { if (ZE[zq].t === 'dmg') one += Math.min(self.estDmg(u, x, ZE[zq], S.item), x.hp) * (zq < (S.zone.eff || []).length ? zn0 * 0.5 : 0.5); else if (ZE[zq].t === 'gauge' && ZE[zq].v < 0) one += b * 0.15; } }
      s += one * w; if (b * w > top) top = b * w;
    }
    return s;
  }
  for (n = 0; n < ord.length; n++) {
    var id = ord[n], S = SK[id];
    if (!S || !isOff(S) || (u.mp || 0) < DS.skMpU(u, S) || u.cd[id] > 0) continue;
    if (keep && S.mp && u.mp - DS.skMpU(u, S) < keep) continue;
    if (u.rsv && this.rsvBlocks(u, id)) continue;      // 2.2.3: 예약한 기술의 마나 · 틱을 쓰지 않는다
    if (S.item && !(this.inv[id.slice(2)] > 0)) continue;
    var e0 = S.eff[0], r1 = S.rng ? S.rng[1] : 0, r0 = S.rng ? S.rng[0] : 0, holy = e0.type === 'holy', tgt = null, val = 0, tp = 0;
    if (S.tg === 'enemy') {
      var bsc = -1e9;
      for (i = 0; i < foes.length; i++) {
        v = foes[i]; d = dist(u, v); if (d > r1 || d < r0) continue;
        if (e0.t !== 'dmg' && (v.role !== 'boss' || (v.buffs[e0.s] && v.buffs[e0.s].p < 0) || v.st[e0.s])) continue;
        var sc2 = (v.role === 'boss' ? 50 : 0) + v.hp / v.mhp * 10 + (holy && (has(v, 'undead') || has(v, 'demon')) ? 20 : 0);
        if (aiVs(S, v)) sc2 += 30;      // 2.2.6: 맞물림을 노린다 (표식 · 둔화 · 화상 …) · 2.14.0: 첫 효과만이 아니라 기술의 어느 타격이든
        var se1 = aiSt(S); if (se1 && v.st[se1]) sc2 -= 12;      // 이미 그 상태인 적은 덜 (표식 · 둔화를 새 적에게)
        if (sc2 > bsc) { bsc = sc2; tgt = v; }
      }
      if (!tgt) continue;
      val = sumVal(S, [tgt]); tp = top;
    } else if (S.tg === 'tile') {
      var w1;
      for (i = 0; i < foes.length; i++) {
        v = foes[i]; d = dist(u, v); if (d > r1 || d < r0) continue;
        w1 = sumVal(S, this.victims(u, S, this.areaTiles(u, S, (nt = nearT(v, u.x, u.y)).x, nt.y)));
        if (raw >= 2 && w1 > val) { val = w1; tp = top; tgt = { x: nt.x, y: nt.y }; }
      }
      if (!tgt) continue;
    } else if (S.tg === 'self') {
      val = sumVal(S, this.victims(u, S, this.areaTiles(u, S, u.x, u.y))); tp = top;
      if (raw < 2) continue;
    } else if (S.tg === 'dir') {
      for (i = 0; i < 4; i++) {
        var t = { x: u.x + DIR[i][0], y: u.y + DIR[i][1] }, w2 = sumVal(S, this.victims(u, S, this.areaTiles(u, S, t.x, t.y)));
        if (raw >= 2 && w2 > val) { val = w2; tp = top; tgt = t; }
      }
      if (!tgt) continue;
    } else continue;
    for (i = 0; i < S.eff.length; i++) {      // 2.2.5 기공: 둘레 아군이 다쳤으면 그만큼 값이 오른다
      var ei = S.eff[i];
      if (ei.t === 'aura') val += this.auraVal(u, ei) * 0.6;
      else if (ei.t === 'mend') { var mtg = this.mendTgt(u, ei.r); if (mtg) val += Math.min(mtg.mhp - mtg.hp, (u.mag * ei.m + 8) * (this.five || u.side === 'ally' ? DS.BAL.healAlly : 1)) * (mtg.hp < mtg.mhp * 0.5 ? 1.2 : 0.6); }
      else if (ei.t === 'ward') { var wtg = this.mendTgt(u, ei.r); if (wtg && !(wtg.buffs.shd && wtg.buffs.shd.p > 20)) val += Math.min(wtg.mhp - wtg.hp + 20, this.shdAmt(u, ei)) * (wtg.hp < wtg.mhp * 0.5 ? 0.9 : 0.4); }      // 2.2.6 등불: 가장 다친 아군의 보호막
      else if (ei.t === 'chain' && S.tg === 'enemy' && tgt && tgt.id) val += this.chainVal(u, tgt, ei, foes);      // 2.2.6 연쇄 번개
      else if (ei.t === 'dmg' && ei.share) { var stg = this.mendTgt(u, 4); if (stg) val += Math.min(stg.mhp - stg.hp, val * ei.share * 0.8) * (stg.hp < stg.mhp * 0.5 ? 1.0 : 0.5); }      // 2.2.6 생기 나눔
    }
    if (val / S.tick < this.bestMin * tp / ac) continue;      // 평타만 못하다
    var sc = val / (S.tick + DS.skMpU(u, S) / mmp * this.bestMana * scarce);
    if (sc > bs * 1.0001 || (sc >= bs * 0.9999 && val > bv)) { bs = sc; bv = val; best = { id: id, tgt: tgt, val: val }; }
  }
  return best;
};


P.aiSkill = function (u, foes, dry) {
  if (u.fx && u.fx.seal) return dry ? 0 : false;
  var nt, self = this, fr = this.friends(u), boss = foes.some(function (f) { return f.role === 'boss'; }), big = boss || foes.length >= 3, q = this.q(u), dn = 0;

  var bestOn = DS.BAL.cmdBest && u.role === 'cmd', B, bGot = false, bSeen = false;
  function getB() {      // 같은 틱 안에서는 한 번만 고른다 (aiCmd 의 실제 실행과 cmdFire 의 마른 실행이 한 생각에 잇달아 부른다)
    if (!bGot) { bGot = true; if (u._bT === self.t && u._bF === foes.length) B = u._bB; else { B = self.bestSkill(u, foes, ord, keep); u._bT = self.t; u._bF = foes.length; u._bB = B; } }
    return B;
  }
  function cast(id, tgt) {
    if (dry) { dn = self.skCost(u, SK[id]); return true; }
    var original = tgt;
    if (self.duet && self.duet.open) tgt = DS.duetTarget(self, u, tgt, SK[id]);
    var pending = self.duet && self.duet.open;
    var ok = self.cast(u, id, tgt), e;
    if (ok && pending && pending === self.duet.open && tgt !== original) pending.sent = true;
    if (ok && bestOn) { e = SK[id].eff[0]; u.lastOff = isOff(SK[id]); if (posBuff(e)) u.supT = self.t + self.bestSup; else if (u.lastOff) u.supT = 0; }
    return ok;
  }


  var ord = [], pass, k0, S0, t0;
  for (pass = 0; pass < 4; pass++) for (k0 = 0; k0 < u.skills.length; k0++) {
    S0 = SK[u.skills[k0]]; if (!S0) continue; t0 = S0.eff[0].t;
    if ((t0 === 'heal' || t0 === 'cleanse' ? 0 : t0 === 'summon' ? 1 : posBuff(S0.eff[0]) ? 2 : 3) === pass) ord.push(u.skills[k0]);
  }

  var keep = 0;
  if (u.role === 'cmd' && DS.BAL.cmdCast) for (k0 = 0; k0 < ord.length; k0++) { S0 = SK[ord[k0]]; if (S0.tg === 'ally' && (S0.eff[0].t === 'heal' || (S0.eff[0].t === 'buff' && S0.eff[0].s === 'shd' && S0.eff[0].stat !== 'atk'))) { keep = Math.max(DS.skMpU(u, S0) * 3, u.mmp * 0.3); break; } }      // 2.2.6: 마공으로 보호막을 거는 신관도 (마나가 적은 보병의 수호는 빼고)
  if (bestOn) u.healer = keep > 0;
  for (var n = 0; n < ord.length; n++) {
    var id = ord[n], S = SK[id];
    if (bestOn && S && isOff(S)) {      // 공격·약화 기술: 목록에서 처음 만난 자리에서 묶음 전체를 견준다
      if (bSeen) continue; bSeen = true;
      if (!getB()) continue;
      if (dry) return this.skCost(u, SK[B.id]);
      if (u.gauge < this.skCost(u, SK[B.id])) continue;      // 게이지만 모자란다: 못한 기술로 때우지 않고 모은다 (cmdFire 가 기다린다). 뒤쪽 가호는 아래에서 살핀다
      if (cast(B.id, B.tgt)) return true;
      continue;
    }
    if (!S || (u.mp || 0) < DS.skMpU(u, S) || u.cd[id] > 0 || (!dry && u.gauge < this.skCost(u, S))) continue;
    if (u.rsv && this.rsvBlocks(u, id)) continue;      // 2.2.3: 예약
    if (keep && S.mp && S.eff[0].t !== 'heal' && S.eff[0].t !== 'cleanse' && !(S.tg === 'ally' && S.eff[0].s === 'shd') && u.mp - DS.skMpU(u, S) < keep) continue;
    if (dry && S.item && !(this.inv[id.slice(2)] > 0)) continue;
    var e0 = S.eff[0], r1 = S.rng ? S.rng[1] : 0, r0 = S.rng ? S.rng[0] : 0, tgt = null, i, v, cnt;
    if (e0.t === 'heal' || e0.t === 'cleanse') {
      if (S.tg === 'ally') {
        var low = 0.6;
        fr.forEach(function (f) { var d = dist(u, f), rt = f.hp / f.mhp - (f.role === 'cmd' ? 0.1 : 0); if (d <= r1 && rt < low && f.hp < f.mhp) { low = rt; tgt = f; } });
        if (e0.t === 'cleanse' && tgt && !dirty(tgt)) tgt = null;
        if (tgt && cast(id, tgt)) return dry ? dn : true;
      } else {
        var cl0 = aiCl(S); cnt = 0; fr.forEach(function (f) { if (dist(u, f) <= 2 && (f.hp / f.mhp < 0.7 || (cl0 && dirty(f)))) cnt++; });      // 2.14.0: 풀어 줄 이도 센다
        if (cnt >= 2 && cast(id, null)) return dry ? dn : true;
      }
      continue;
    }
    if (posBuff(e0)) {
      if (S.ai === 'boss' && !(boss || foes.length >= 5)) continue;      // 2.2.6: 큰 싸움에서만 거는 가호 (신속)
      var shd = e0.s === 'shd', all = S.area === 'all', cln = aiCl(S), lack = function (f) { var b = f.buffs[e0.s]; return !(b && (shd ? b.p > (b.mx || 0) * 0.35 : (all || b.p >= e0.p) && b.t > 3)); };      // 2.2.6: 더 약한 같은 가호만 있으면 받을 이로 친다 (모두에게 거는 호령은 예전처럼 — 서로 다시 외치지 않게)
      if (S.tg === 'self' && (!S.area || S.area === 'single')) {      // 2.2.6 자기에게만 거는 가호 (철벽): 적이 붙어 있을 때
        if (!lack(u)) continue;
        var nf = 0, nb = false; foes.forEach(function (f) { if (dist(u, f) <= 2) { nf++; if (f.role === 'boss') nb = true; } });
        if ((nf >= 2 || nb || (nf && u.hp < u.mhp * 0.7)) && cast(id, null)) return dry ? dn : true;
        continue;
      }
      if (!big && !(shd && fr.some(function (f) { return (f.hp < f.mhp * 0.6 || (cln && f.role === 'cmd' && dirty(f))) && dist(u, f) <= Math.max(r1, 2); }))) continue;      // 보호막은 작은 싸움에서도 다친 이가 있으면
      if (bestOn && u.supT > this.t && getB()) continue;      // 방금 가호를 걸었다: 이번 차례는 공격 후보에게 (bestSup 초가 지나도록 못 썼으면 — 치유에 바쁜 지휘관 — 가호를 다시 살핀다)
      if (S.tg === 'self') {
        if (S.area === 'all') {
          var need = fr.filter(function (f) { return (!S.mercOnly || f.role === 'merc' || f.role === 'summon') && lack(f); });
          if (need.length >= 2 && cast(id, null)) return dry ? dn : true;
        } else {      // 2.2.6 둘레에만 거는 가호 (성역 · 창벽): 둘레에 받을 이가 둘 이상이고 적이 가까이 있을 때
          var inA = this.victims(u, S, this.areaTiles(u, S, u.x, u.y)).filter(lack), rr = S.area === 'r2' ? 3 : 2;
          if (inA.length >= 2 && foes.some(function (f) { return dist(u, f) <= rr; }) && cast(id, null)) return dry ? dn : true;
        }
        continue;
      }
      var bs = -1;
      fr.forEach(function (f) {
        var cdt = cln && f.role === 'cmd' && dirty(f);      // 2.14.0: 상태 이상을 푸는 가호(등불 가호)는 풀어 줄 가주에게도
        if ((f.role !== 'cmd' && !(shd && f.role === 'merc')) || dist(u, f) > r1 || dist(u, f) < r0 || (!lack(f) && !cdt)) return;
        var sc;
        if (shd) { var adj = 0; foes.forEach(function (x) { if (dist(f, x) <= 1) adj++; }); if (!(f.hp < f.mhp * 0.7 || adj >= 2 || (adj && f.hp < f.mhp * 0.9) || cdt)) return; sc = (1 - f.hp / f.mhp) * 100 + adj * 12 + (f.role === 'cmd' ? 8 : 0) + (cdt ? 25 : 0); }      // 2.2.6 보호막: 다쳤거나 적이 붙은 이
        else sc = e0.s === 'def' ? 200 - Math.min.apply(null, foes.map(function (x) { return dist(f, x); })) * 10 + f.def * 0.1 : Math.max(f.atk, f.mag);
        if (sc > bs) { bs = sc; tgt = f; }
      });
      if (tgt && cast(id, tgt)) return dry ? dn : true;
      continue;
    }
    if (e0.t === 'summon') {
      cnt = this.units.filter(function (m) { return !m.dead && m.owner === u.id && m.role === 'summon'; }).length;
      if (cnt < (S.cap || 2) && cast(id, null)) return dry ? dn : true;
      continue;
    }

    if (S.tg === 'enemy') {
      var bsc = -1e9;
      for (i = 0; i < foes.length; i++) {
        v = foes[i]; var d = dist(u, v); if (d > r1 || d < r0) continue;
        if (e0.t !== 'dmg') { if (!(v.role === 'boss' || v.hp > v.mhp * 0.6) || (v.buffs[e0.s] && v.buffs[e0.s].p < 0) || v.st[e0.s]) continue; if (!big && v.role !== 'boss') continue; }
        var sc2 = (v.role === 'boss' ? 50 : 0) + v.hp / v.mhp * 10 + (e0.type === 'holy' && (has(v, 'undead') || has(v, 'demon')) ? 20 : 0);
        if (sc2 > bsc) { bsc = sc2; tgt = v; }
      }
      if (tgt && cast(id, tgt)) return dry ? dn : true;
      continue;
    }
    if (S.tg === 'tile') {
      var bc = 0;
      for (i = 0; i < foes.length; i++) {
        v = foes[i]; if (dist(u, v) > r1 || dist(u, v) < r0) continue;
        cnt = this.victims(u, S, this.areaTiles(u, S, (nt = nearT(v, u.x, u.y)).x, nt.y)).reduce(function (a, x) { return a + (x.role === 'boss' ? 2 : 1); }, 0);
        if (cnt > bc) { bc = cnt; tgt = nt; }
      }
      if (bc >= 2 && cast(id, { x: tgt.x, y: tgt.y })) return dry ? dn : true;
      continue;
    }
    if (S.tg === 'self') {
      cnt = this.victims(u, S, this.areaTiles(u, S, u.x, u.y)).reduce(function (a, x) { return a + (x.role === 'boss' ? 2 : 1); }, 0);
      if (cnt >= 2 && cast(id, null)) return dry ? dn : true;
      continue;
    }
    if (S.tg === 'dir') {
      var bd = 0, bt = null;
      DIR.forEach(function (dd) {
        var t = { x: u.x + dd[0], y: u.y + dd[1] };
        var c2 = self.victims(u, S, self.areaTiles(u, S, t.x, t.y)).reduce(function (a, x) { return a + (x.role === 'boss' ? 2 : 1); }, 0);
        if (c2 > bd) { bd = c2; bt = t; }
      });
      if (bd >= 2 && cast(id, bt)) return dry ? dn : true;
    }
  }
  return dry ? 0 : false;
};



P.cmdHold = 6;
P.bestGrace = 2;      // cmdBest: 기다린 지 cmdHold 초가 넘었어도, 고른 기술이 이 초 안에 차면 마저 기다린다 (틱 80 인 별똥별은 0 에서 7초 남짓 — 6초에 평타로 끊으면 다시 5초를 모아야 한다)
P.cmdFire = function (u, v, foes, choices) {
  var late = this.t - (u.actT || 0) > (DS.BAL.cmdHold || this.cmdHold);
  if (u.owe && u.gauge < 100 && (!late || (DS.BAL.cmdBest && u.role === 'cmd'))) {
    var need = this.aiSkill(u, foes, true);
    if (need > u.gauge && (!late || need - u.gauge <= this.bestGrace * TK.regen * u.spd / 10 * (u.st.slow ? 0.6 : 1))) { u.saving = true; this.wait(u, 0.2); return true; }
  }
  u.saving = false;
  if (u.gauge >= this.atkCost(u)) { u.owe = true; u.actT = this.t; }
  return this.attack(u, v, choices || foes);
};





P.reserve = function (id, sk) { var u = this.byId[id]; if (!u || u.dead) return false; u.rsv = sk && SK[sk] ? sk : null; return true; };
P.reserveUlt = function (id, on) { var u = this.byId[id]; if (!u || u.dead) return false; u.rsvU = !!on; return true; };
P.rsvClear = function () { this.units.forEach(function (u) { if (u.rsv || u.rsvU) { u.rsv = null; u.rsvU = false; } }); };

P.rsvNever = function (u, sk) {
  var S = SK[sk]; if (!u || u.dead || !S) return '쓸 수 없다';
  if (u.fx && u.fx.seal && !S.item) return '기술 봉인 중';
  if (DS.skMpU(u, S) > (u.mmp || 0)) return '마나가 최대치(' + Math.round(u.mmp || 0) + ')보다 많이 든다';
  if (!S.ult && (u.skills || []).indexOf(sk) < 0) return '배우지 않은 기술';
  return '';
};

P.rsvTarget = function (u, S, foes) {
  var nt, self = this, e0 = S.eff[0], r0 = S.rng ? S.rng[0] : 0, r1 = S.rng ? S.rng[1] : 0, i, v, d, best = null, bs = -1e9, fr;
  function n(vs) { return vs.reduce(function (a, x) { return a + (x.role === 'boss' ? 2 : 1); }, 0); }
  if (e0.t === 'summon') { var cnt = this.units.filter(function (m) { return !m.dead && m.owner === u.id && m.role === 'summon'; }).length; return cnt < (S.cap || 2) && foes.length ? { t: null } : null; }
  if (S.tg === 'ally') {
    fr = this.friends(u);
    fr.forEach(function (f) {
      d = dist(u, f); if (d > r1 || d < r0) return;
      var sc = e0.t === 'heal' ? (f.hp < f.mhp ? 1 - f.hp / f.mhp + (f.role === 'cmd' ? 0.1 : 0) : -1) : e0.t === 'cleanse' ? (dirty(f) ? 1 : -1) : (f.role === 'cmd' && !(f.buffs[e0.s] && f.buffs[e0.s].t > 3) ? Math.max(f.atk, f.mag) : -1);
      if (sc > 0 && sc > bs) { bs = sc; best = f; }
    });
    return best ? { t: best } : null;
  }
  if (S.tg === 'self' || S.tg === 'multi') {
    if (e0.t === 'heal' || e0.t === 'cleanse') { var cl1 = aiCl(S); fr = this.victims(u, S, this.areaTiles(u, S, u.x, u.y)); return fr.some(function (f) { return f.side === u.side && (f.hp < f.mhp || (cl1 && dirty(f))); }) ? { t: null } : null; }
    if (posBuff(e0)) return foes.length ? { t: null } : null;
    if (S.tg === 'multi') return foes.length ? { t: null } : null;
    return n(this.victims(u, S, this.areaTiles(u, S, u.x, u.y))) >= 1 ? { t: null } : null;
  }
  if (S.tg === 'enemy') {
    for (i = 0; i < foes.length; i++) { v = foes[i]; d = dist(u, v); if (d > r1 || d < r0) continue; var sc2 = (v.role === 'boss' ? 50 : 0) + v.hp / v.mhp * 10; if (sc2 > bs) { bs = sc2; best = v; } }
    return best ? { t: best } : null;
  }
  if (S.tg === 'tile') {
    for (i = 0; i < foes.length; i++) { v = foes[i]; d = dist(u, v); if (d > r1 || d < r0) continue; var c = n(this.victims(u, S, this.areaTiles(u, S, (nt = nearT(v, u.x, u.y)).x, nt.y))); if (c > bs) { bs = c; best = { x: nt.x, y: nt.y }; } }
    return best && bs >= 1 ? { t: best } : null;
  }
  if (S.tg === 'dir') {
    DIR.forEach(function (dd) { var t = { x: u.x + dd[0], y: u.y + dd[1] }, c2 = n(self.victims(u, S, self.areaTiles(u, S, t.x, t.y))); if (c2 > bs) { bs = c2; best = t; } });
    return best && bs >= 1 ? { t: best } : null;
  }
  return null;
};

DS.signalAttack = function (S) {
  return !!(S && !S.item && (S.tg === 'enemy' || S.tg === 'dir' || S.tg === 'tile' ||
    (S.tg === 'self' && S.side === 'enemy')));
};
P.signalPlan = function (u, S, v) {
  if (!DS.signalAttack(S) || !v || v.side !== 'enemy' || v.dead || v.gone || v.veil || v._invT > this.t) return null;
  if (S.tg === 'enemy') {
    var d = dist(u,v);
    return d >= S.rng[0] && d <= S.rng[1] ? {t:v, ids:[v.id]} : null;
  }
  if (DS.windSkill(u,S)) {
    var a = DS.windPlan(this,u,S,v);
    return a && {t:{x:a.x,y:a.y}, ids:a.ids};
  }
  var s = this, best = null;
  function aim(t) {
    var vs = s.victims(u,S,s.areaTiles(u,S,t.x,t.y));
    if (vs.indexOf(v) >= 0 && (!best || vs.length > best.ids.length))
      best = {t:S.tg === 'self' ? null : t, ids:vs.map(function (x) { return x.id; })};
  }
  if (S.tg === 'self') aim(u);
  else if (S.tg === 'tile') {
    var pt = nearT(v,u.x,u.y), r = DS.fpTile(pt.x,pt.y,u);
    if (r >= S.rng[0] && r <= S.rng[1]) aim(pt);
  }
  else DIR.forEach(function (dd) { aim({x:u.x+dd[0],y:u.y+dd[1]}); });
  return best;
};

P.rsvTry = function (u, foes, mark) {
  if (u.rsvU && u.ult && (u.uc || 0) >= 100 && foes.length && !(u.fx && u.fx.seal)) {      // 필살기: 가득 차면 보통 자동 겨눔으로 (틱이 모자라면 모은다)
    if (u.gauge < this.skCost(u, SK[u.ult])) { u.saving = true; this.wait(u, 0.2); return true; }
    if (this.aiUlt(u, foes, mark)) { u.rsvU = false; u.saving = false; this.emit({ t: 'rsvCast', id: u.id, sk: u.ult }); return true; }
  }
  var id = u.rsv, S = id && SK[id]; if (!S) { if (id) u.rsv = null; return false; }
  if (u.fx && u.fx.seal) return false;
  if ((u.mp || 0) < DS.skMpU(u, S) || u.cd[id] > 0) return false;      // 마나 · 재사용을 기다린다 (그동안 aiSkill 이 마나 드는 다른 기술을 막는다)
  if (u.hp < u.mhp * 0.3 && this.inv.herb > 0 && u.gauge >= TK.item) return false;      // 숨이 넘어가면 제 약초가 먼저
  var tg = mark && DS.signalAttack(S) ? this.signalPlan(u,S,mark) : this.rsvTarget(u, S, foes); if (!tg) return false;
  if (u.gauge < this.skCost(u, S)) { u.saving = true; this.wait(u, 0.2); return true; }
  if (this.cast(u, id, tg.t)) { u.rsv = null; u.saving = false; u.actT = this.t; u.owe = false; this.emit({ t: 'rsvCast', id: u.id, sk: id }); return true; }
  return false;
};

P.rsvBlocks = function (u, id) {
  var R = u.rsv && SK[u.rsv]; if (!R || id === u.rsv) return false;
  var S = SK[id]; if (!S) return false;
  if ((u.mp || 0) >= (R.mp || 0) && !(u.cd[u.rsv] > 0)) return true;
  return (S.mp || 0) > 0;
};

function afterStep(s,u,list) {
  if (u.evadeAim && list.indexOf(s.byId[u.evadeAim]) >= 0) return s.byId[u.evadeAim];
  return s.pickTarget(u,list);
}
P.aiCmd = function (u) {
  if (u.evadeAim) {
    var aimed = this.byId[u.evadeAim];
    if (!(u.holdT > this.t) || !aimed || aimed.dead || aimed.veil || !aimed.aggro ||
        dist(u,aimed) < u.rng[0] || dist(u,aimed) > this.reach(u) || this.dz.ally[u.y*this.w+u.x]) delete u.evadeAim;
  }
  var self = this, cc = DS.BAL && DS.BAL.cmdCast;
  if (this.dodge(u)) return;
  var lead = this.byId[this.leader], foes = this.foes(u), seek = this.hunt && (u === lead || !lead), zseek = seek && this.mode === 'zone';


  var mates = DS.BAL.fix28 && zseek && u === lead ? this.cmds() : null;
  if (!(this.hunt && this.mode === 'scn')) foes = foes.filter(function (f) {
    if (dist(u, f) <= 8 || (lead && dist(lead, f) <= 7) || (f.prov > self.t && dist(u, f) <= 14)) return true;
    if (mates) for (var q = 0; q < mates.length; q++) if (mates[q] !== u && dist(mates[q], f) <= 6) return true;
    return false;
  });

  if (zseek && foes.length) foes = foes.filter(function (f) { return !(f.skipT > self.t) || f.prov > self.t || dist(u, f) <= self.reach(u); });
  if (this.fleeT > this.t && this.hunt && this.mode === 'zone' && foes.length) foes = foes.filter(function (f) { return f.aggro; });      // 2.14.0: 연막으로 달아나는 동안에는 덤비는 적만 상대한다 (가라앉은 무리를 우리가 다시 깨우지 않는다)
  if (lead && u !== lead && u.auto && dist(u, lead) > 5 && lead.order && lead.order.t === 'move') { if (this.goNear(u, lead.x, lead.y, 2, 60) !== 'here') return; }
  if ((u.rsv || u.rsvU) && this.rsvTry(u, foes)) return;      // 2.2.3: 예약한 기술이 무엇보다 먼저
  if (!u.auto) {   // 수동: 닿는 적만 때린다
    if (u.saving) u.saving = false;      // 자동에서 「기술 준비」 중에 수동으로 바꾸면 표시가 남던 것
    if (DS.BAL.manHerb && foes.length && u.hp < u.mhp * 0.3 && this.inv.herb > 0 && u.gauge >= TK.item && this.useItem(u, 'herb', u)) return;      // 수동이어도 숨이 넘어가면 제 약초는 먹는다
    var near = foes.filter(function (f) { return dist(u, f) <= self.reach(u); });
    if (near.length) { this.attack(u, afterStep(this,u,near)); return; }
    this.wait(u, 0.2); return;
  }

  if (u.holdT > this.t && foes.length) {
    if (u.saving) u.saving = false;
    if (this.aiSkill(u, foes)) return;
    var nearF = foes.filter(function (f) { var d = dist(u, f); return d <= self.reach(u) && d >= 1; });
    if (nearF.length) { this.attack(u, afterStep(this,u,nearF)); return; }
    this.wait(u, 0.2); return;
  }
  if (!foes.length) {
    if (u.saving) u.saving = false;      // 「기술 준비」 표시는 싸움이 끝나면 내린다 (화면이 읽는 칸)
    if (zseek && this.inv.camp > 0 && this.aiCamp(u)) return;      // 2.14.0: 떠나기 전에 모닥불 꾸러미
    if (mates) {      // fix28: 다음 무리를 찾아 떠나기 전에, 9칸 넘게 처진 동료 지휘관이 있으면 그쪽으로 모인다 (뒤처진 동료가 따로 다른 무리를 깨워 갈라지던 낙오)
      var far = null, fd = 9;
      for (var q = 0; q < mates.length; q++) if (mates[q] !== u && dist(mates[q], u) > fd) { fd = dist(mates[q], u); far = mates[q]; }
      if (far && this.goNear(u, far.x, far.y, 3, 60) !== 'here') { u.trail = null; return; }
    }
    if (zseek && this.fleeT) {      // 2.14.0: 자동으로 연막을 쓴 뒤에는 적어도 12초, 가주가 HP 절반을 되찾을 때까지(길어야 60초) 다음 무리를 찾지 않는다
      if (this.t < this.fleeT && (this.t < this.fleeT - 48 || this.cmds().some(function (c) { return !c.dead && c.hp < c.mhp * 0.5; }))) {
        var fe = null, fd2 = 4;      // 세 칸 안에 적이 있으면 그 반대쪽으로 조금 물러난다. 그동안은 연막에 가려 적이 두 칸까지 와야 알아본다
        for (var fq = 0; fq < this.units.length; fq++) { var fo = this.units[fq]; if (!fo.dead && fo.side === 'enemy' && dist(u, fo) < fd2) { fd2 = dist(u, fo); fe = fo; } }
        u.trail = null;
        if (fe) { var fax = u.x - fe.x, fay = u.y - fe.y, fal = Math.max(1, Math.abs(fax) + Math.abs(fay));
          if (this.goNear(u, Math.max(1, Math.min(this.w - 2, Math.round(u.x + fax / fal * 4))), Math.max(1, Math.min(this.h - 2, Math.round(u.y + fay / fal * 4))), 1, 60) !== 'here') return; }
        this.wait(u, 0.4); return;
      }
      this.fleeT = 0; if (this.hushT > this.t) this.hushT = this.t;
    }
    if (zseek && DS.huntWait && DS.huntWait(this, u)) { u.trail = null; this.wait(u, 0.4); return; }      // 2.14.0 사냥 수칙 「쉬었다 간다」: 다음 무리를 찾기 전에 숨을 고른다 (play.js — 기본 끔)
    if (seek && this.seek(u)) return;      // 가까운 적이 없으면 먼 적을 찾아 나선다
    if (lead && u !== lead && dist(u, lead) > 2) { if (this.goNear(u, lead.x, lead.y, 2, dist(u, lead) > 12 ? 160 : 40) !== 'here') return; }
    this.wait(u, 0.2); return;
  }
  u.trail = null;      // 싸움이 붙었다: 찾아가던 길은 잊는다
  if (u.hp < u.mhp * 0.3 && this.inv.herb > 0 && u.gauge >= TK.item) { if (this.useItem(u, 'herb', u)) return; }
  if (this.inv.herb > 0 && u.gauge >= TK.item) {      // 곁(2칸)에서 쓰러져 가는 제 용병에게 약초를 쓴다 — 용병은 잃으면 돌아오지 않는다 (자동 지휘관만 여기까지 온다)
    var hm = null, hr = 0.25;
    this.units.forEach(function (m) { if (!m.dead && m.role === 'merc' && m.owner === u.id && dist(u, m) <= 2 && m.hp / m.mhp < hr) { hr = m.hp / m.mhp; hm = m; } });
    if (hm && this.useItem(u, 'herb', hm)) return;
  }
  if (this.aiItems(u, foes)) return;      // 2.14.0: 해독 연고 · 마나초 · 기운초 · 뿔피리 · 연막 주머니
  if (u.ult && this.ultSelf(u) && this.aiUlt(u, foes)) { this._ultT = this.t; return; }      // r32: 필살기가 가득하고 쓸 자리가 있으면 먼저 (2.2.7: 자동인 가문은 스스로 — 수동이면 단추로)
  if (this.aiSkill(u, foes)) {

    if (cc) { u.owe = !!(DS.BAL.cmdBest && u.lastOff === false && (this.bestNoOwe > 1 || (this.bestNoOwe && u.healer))); u.actT = this.t; u.saving = false; }
    return;
  }
  if (lead && u !== lead && u.stuck >= 6 && this.mode === 'zone') {      // 아무리 해도 닿지 않으면 매달리지 않고 선두 곁으로 물러난다
    if (dist(u, lead) <= 2) u.stuck = 0;
    else if (this.goNear(u, lead.x, lead.y, 2, 160) !== 'here') return;
  }
  var v = this.pickTarget(u, foes);
  if (v && this.rear && this.rear.until>this.t) {
    var guard=DS.rearStep(this,u,v,foes);
    if (guard===true) return;
    if (guard) v=guard;
  }
  if (this.duet && this.duet.open) v = DS.duetTarget(this, u, v);
  if (v) {
    this.engage(u, v, 1, this.reach(u), cc ? function () { return this.cmdFire(u, v, foes); } : function () { return this.attack(u, v, foes); }, zseek ? 80 : 0);
    if (zseek && u.stuck >= 4) { v.skipT = this.t + 8; u.stuck = 0; }      // 선두도 닿지 못하는 적은 한동안 제쳐 둔다 (서로 못 닿은 채 서 있던 문제)
  }
  else this.wait(u, 0.2);
};



P.huntPick = function (u, direct) {
  var self = this, w = this.w, h = this.h, st = this._st, d = this._d, r1 = this.reach(u), t = this.t, best = null, bc = 1e9, bi = -1, prev = u.trail && u.trail.tid;

  var b = this.hunt && this.mode === 'zone' && this.leader === u.id && this.warrant, rank = 0;
  var danger = b && !direct && DS.warrantDanger(this,b);
  this.flood(u, 160, 0, danger);
  var stamp = this.stamp;
  this.units.forEach(function (v) {
    if (v.dead || v.side !== 'enemy' || v.skipT > t || v.calmT > t || (b && (v.veil || v.gone))) return;
    var mark = b ? DS.warrantRank(b, v) : 0;
    if (mark < rank) return;

    var r = mark && u.atkKind === 'arrow' ? u.rng[1] + 1 + (u.trP ? u.trP.g : 0) : r1;
    var c = 1e9, ci = -1, dx, dy, dd, x, y, j, vw = (v.fw || 1) - 1, vh = (v.fh || 1) - 1;
    for (dy = -r; dy <= r + vh; dy++) for (dx = -r; dx <= r + vw; dx++) {      // 그 적을 때릴 수 있는 칸 가운데 가장 가까운 칸 (2.3.0: 큰 몸은 가장 가까운 칸까지)
      x = v.x + dx; y = v.y + dy; dd = vw || vh ? dt(x, y, v) : Math.abs(dx) + Math.abs(dy); if (dd < 1 || dd > r) continue;
      if (x < 0 || y < 0 || x >= w || y >= h) continue;
      j = y * w + x; if (st[j] !== stamp || (self.occ[j] && self.occ[j] !== u)) continue;
      if (d[j] < c && (!mark || dd <= self.reachAt(u, x, y))) { c = d[j]; ci = j; }
    }
    if (ci < 0) return;
    if (v.role === 'boss') c += 6;
    if (v.id === prev) c -= 3;
    if (mark > rank || c < bc) { rank = mark; bc = c; best = v; bi = ci; }
  });

  if (danger && !rank) return this.huntPick(u, true);
  if (!best) return null;
  var path = [], me = u.y * w + u.x;
  for (var k = bi; k >= 0 && k !== me; k = this._p[k]) path.unshift(k);
  var trail = { tid: best.id, x: best.x, y: best.y, path: path, fail: 0, until: t + 2.5 };
  if (rank) trail.warrant = b.id;
  return trail;
};


P.seek = function (u) {
  var h = u.trail, t = this.t, v = h && this.byId[h.tid];
  if (!h || !v || v.dead || v.skipT > t || v.calmT > t || t >= h.until || !h.path.length || !this.adj(u, h.path[0]) || dist(v, h) > 1) {
    h = u.trail = this.huntPick(u);
    if (!h) return this.seekFar(u);
    v = this.byId[h.tid];
  }
  var d = dist(u, v);
  if (v.role !== 'boss' && h.path.length <= 5) this.rouse(v);
  if (d >= 1 && d <= this.reach(u)) { u.trail = null; this.attack(u, v); return true; }
  if (!h.path.length) { v.skipT = t + 6; u.trail = null; this.wait(u, 0.2); return true; }
  var nx = h.path[0], oc = this.occ[nx];
  if (oc && oc !== u && !(oc.side === u.side && this.canSwap(u, oc))) {      // 막혔다: 잠깐 기다리고, 계속 막히면 다시 고른다
    if (oc.side !== u.side || ++h.fail > 3) u.trail = null;
    this.wait(u, 0.12); return true;
  }
  if (this.step(u, nx)) { h.path.shift(); h.fail = 0; }
  return true;
};

P.seekFar = function (u) {
  var self = this, bt = null, bd = 1e9;
  this.units.forEach(function (v) {
    if (v.dead || v.side !== 'enemy' || v.skipT > self.t || v.calmT > self.t) return;
    var d = dist(u, v) + (v.role === 'boss' ? 6 : 0); if (d < bd) { bd = d; bt = v; }
  });
  if (!bt) return false;
  if (bd <= 6) this.rouse(bt);
  this.engage(u, bt, 1, this.reach(u), function () { return this.attack(u, bt); }, 160);
  if (u.stuck >= 4) { bt.skipT = this.t + 6; u.stuck = 0; if (bd <= 9) this.rouse(bt); }
  return true;
};

P.mercBack = [0.45, 0.75]; P.mercBackSide = [0.54, 0.85];
P.mercRejoin = 2;      // fix28: 줄 끝에서 따라붙기 시작하면 줄 안쪽 이만큼까지 붙는다 (0 이면 2.7.0 처럼)




var TAUNT0 = { m_sword: 1, m_spirit: 2, m2_ogre: 2 };
function mercKey(u, k, def) { if (u[k] != null) return u[k]; var M = DS.MERCS && DS.MERCS[u.type]; return M && M[k] != null ? M[k] : def; }

function healsOf(a) {      // 2.2.6: 곁을 고치는 기술(치유 · 기공 · 기 전하기 · 등불 · 보호막)을 지닌 지휘관 (한 번 재어 둔다)
  if (a._hl == null) a._hl = (a.skills || []).some(function (k) { var S = SK[k]; return S && S.eff.some(function (e) { return e.t === 'heal' || e.t === 'aura' || e.t === 'mend' || e.t === 'ward' || (e.t === 'buff' && e.s === 'shd'); }); }) ? 1 : 0;
  return !!a._hl;
}
P.healerNear = function (u, own) {
  var al = this.allies(), best = null, bd = 99, i, a, d;
  for (i = 0; i < al.length; i++) {
    a = al[i]; if (a === u || a.dead || a.back || dist(a, own) > 4) continue;
    if (!(a.heal > 0 || (a.role === 'cmd' && a.mp >= 6 && healsOf(a)))) continue;
    d = dist(u, a); if (d < bd) { bd = d; best = a; }
  }
  return best;
};


P.kite = function (u, foes, own) {
  var K = u.kiteT > this.t ? 0 : +mercKey(u, 'kite', u.rng[0] >= 2 ? u.rng[0] : 0) || 0;
  if (K < 2) return false;
  var i, adj = false;
  for (i = 0; i < foes.length; i++) if (dist(u, foes[i]) < K) { adj = true; break; }
  if (!adj) return false;
  u.kiteT = this.t + 1.5;
  var r0 = u.rng[0], r1 = this.reach(u), dz = this.dz[u.side], kind = this.kind, hot = this.burns(u);
  var r = this.go(u, function (x, y, c, j) {
    var md = 99, inR = false, q, d;
    for (q = 0; q < foes.length; q++) { d = dt(x, y, foes[q]); if (d < md) md = d; if (d >= r0 && d <= r1) inR = true; }
    if (md < K || !inR || c > 2.5 || Math.abs(x - own.x) + Math.abs(y - own.y) > 5 || dz[j] || (hot && kind[j] === 'lava')) return null;
    return c - Math.min(md, 3);
  }, 6);
  if (r === 'here') return false;
  if (r === 'step') this.emit({ t: 'kite', id: u.id });
  return true;
};



P.taunt = function (u, foes) {
  var R = mercKey(u, 'taunt', TAUNT0[u.type] || 0); if (R === true) R = 2; R = +R || 0;
  if (!R || u.cd.taunt > 0 || u.gauge < 25 || u.hp < u.mhp * 0.6) return false;
  var al = this.allies(), list = [], hot = false, i, j, f;
  for (i = 0; i < foes.length; i++) {
    f = foes[i]; if (dist(u, f) > R || (f.hate === u.id && f.hateT > this.t + 1)) continue;
    list.push(f);
    if (!hot) for (j = 0; j < al.length; j++) { var a = al[j]; if (a !== u && !a.dead && dist(a, f) <= 1 && (a.role === 'cmd' ? a.hp < a.mhp * 0.75 : (a.back || a.rng[0] >= 2 || a.heal > 0))) { hot = true; break; } }
  }
  if (!list.length || !hot) return false;
  for (i = 0; i < list.length; i++) { f = list[i]; f.hate = u.id; f.hateT = this.t + (f.role === 'boss' ? 2.5 : 5); f.hateP = 30; }
  u.gauge -= 25; u.cd.taunt = 10; u.busy = 0.4;
  this.emit({ t: 'taunt', id: u.id, n: list.length, ids: list.map(function (x) { return x.id; }) });
  this.say(u, '도발!');
  return true;
};
P.aiMerc = function (u) {
  var own = this.byId[u.owner], self = this, MA = DS.BAL.mercAI;
  if (!own || own.dead) { if (u.role === 'merc') this.flee(u); else this.kill(u); return; }

  var side = own.stance === 'side', BK = side ? this.mercBackSide : this.mercBack;
  if (side) MA = false;      // 용병 종류별 행동은 앞장 태세에서만. 곁에 태세는 2.7.0 그대로 (재 보니 곁에 + 거리 유지·도발은 지휘관 쓰러짐·용병 이탈이 늘었다 — 경호가 자리를 비운다)

  var dOwn = dist(u, own), leash = side ? 4 : 7;

  if (DS.BAL.fix28) { if (dOwn > leash) u.rejoin = true; else if (dOwn <= leash - this.mercRejoin) u.rejoin = false; }
  if (dOwn > leash || (u.rejoin && dOwn > leash - this.mercRejoin)) {
    if (dOwn <= 16 && this.goNear(u, own.x, own.y, 2, 90) !== 'here') return;
    var np = dOwn > leash ? this.freeNear(own.x, own.y, u.mt, 4) : null;
    if (np) { this.moveTo(u, np.x, np.y); this.emit({ t: 'blink', id: u.id, x: u.x, y: u.y }); this.wait(u, 0.3); return; }
  }
  if (this.dodge(u)) return;
  if (u.heal && !(u.cd.heal > 0) && u.gauge >= 40) {
    var low = 0.65, t = null;
    this.friends(u).forEach(function (f) { var rt = f.hp / f.mhp; if (dist(u, f) <= 3 && rt < low) { low = rt; t = f; } });
    if (t) {
      u.gauge -= 40; u.cd.heal = 5; u.busy = 0.5;
      this.emit({ t: 'skill', id: u.id, sk: 'heal', fx: 'heal', tiles: [[t.x, t.y]], from: [u.x, u.y] });
      this.heal(t, (u.mag * u.heal * 1.6 + 6) * (this.five || u.side === 'ally' ? DS.BAL.healAlly : 1)); return;      // 2.1.1: 치유 용병도 절반
    }
  }
  var foes = this.foes(u);

  if (u.role === 'merc') {
    if (!foes.length) u.back = false; else if (u.hp < u.mhp * BK[0]) u.back = true; else if (u.hp > u.mhp * BK[1]) u.back = false;
    if (u.back && foes.length) {
      var dz = this.dz[u.side], kind = this.kind, hot = this.burns(u), an = MA ? this.healerNear(u, own) || own : own;      // mercAI: 고쳐 줄 이(치유 기술이 있는 지휘관·시스터)가 주인 곁에 있으면 그 곁으로
      var rr = this.go(u, function (x, y, c, i) {
        var dO = Math.abs(x - an.x) + Math.abs(y - an.y), md = 9;
        for (var q = 0; q < foes.length; q++) md = Math.min(md, dt(x, y, foes[q]));
        return (dO > 3 ? 60 + dO * 10 : 0) - md * 4 + c * 0.5 + (dz[i] ? 300 : 0) + (hot && kind[i] === 'lava' ? 20 : 0);      // 용암 위로 물러나지 않는다
      }, 14);
      if (rr === 'here') this.wait(u, 0.25);
      return;
    }
  }
  if (foes.length) {
    if (u.ult && this.ultSelf(u) && this.aiUlt(u, foes)) { this._ultT = this.t; return; }      // r32: 필살기 (용사 이상) (2.2.7: 자동이면 스스로)
    if (u.skills.length && this.aiSkill(u, foes)) { if (MA) { u.owe = false; u.actT = this.t; } return; }      // 고유 기술을 가진 용병(영웅·전설)은 기술부터 살핀다
    if (MA && this.taunt(u, foes)) return;
    if (u.heal) {      // 치유를 맡은 용병(시스터)은 싸움 한복판으로 걸어 들어가지 않는다: 닿는 적만 때린다
      var r1 = this.reach(u), nr = foes.filter(function (f) { var d = dist(u, f); return d >= 1 && d <= r1; });
      if (nr.length) { this.attack(u, this.pickTarget(u, nr), nr); return; }
    } else {
      var choices = side ? foes.filter(function (f) { return dist(own, f) <= 3; }) : foes;
      var v = this.pickTarget(u, choices, own, side ? 3 : 6);
      if (v && MA && this.kite(u, foes, own)) return;
      if (v) { this.engage(u, v, 1, this.reach(u), MA && u.skills.length ? function () { return this.cmdFire(u, v, foes, choices); } : function () { return this.attack(u, v, choices); }); return; }
    }
  }
  if (dist(u, own) > 2) { if (this.goNear(u, own.x, own.y, 2, 40) !== 'here') return; }
  this.wait(u, 0.22);
};




P.aiUlt = function (u, foes, mark) {
  var id = u.ult, S = SK[id]; if (!S || !((u.uc || 0) >= 100) || !foes.length) return false;
  if (u.fx && u.fx.seal) return false;
  if (u.gauge < this.skCost(u, S)) return false;
  var nt, self = this, e0 = S.eff[0], boss = foes.some(function (f) { return f.role === 'boss'; }), big = boss || foes.length >= 3, r0 = S.rng ? S.rng[0] : 0, r1 = S.rng ? S.rng[1] : 0, i, v, d;
  function cnt(vs) { var n = 0, b = false; vs.forEach(function (x) { n += x.role === 'boss' ? 2 : 1; if (x.role === 'boss') b = true; }); return { n: n, b: b }; }
  function good(c) { return c.n >= 2; }
  function goodTile(c) { return c.n >= 3 || (c.b && c.n >= 2); }
  if (e0.t === 'summon') {
    var have = this.units.some(function (m) { return !m.dead && m.owner === u.id && m.role === 'summon'; });
    return !have && foes.length >= 2 && this.cast(u, id, null);
  }
  if (e0.t === 'heal' || e0.t === 'cleanse' || (e0.t === 'buff' && e0.p > 0)) {
    var vs = this.victims(u, S, S.area ? this.areaTiles(u, S, u.x, u.y) : [[u.x, u.y]]);
    if (e0.t === 'buff' && !S.eff.some(function (e) { return e.t === 'heal'; })) {
      if (!big) return false;
      if (S.area && vs.length < 2) return false;
      if (!S.area && !foes.some(function (f) { return dist(u, f) <= 2; })) return false;
      return this.cast(u, id, null);
    }
    if (!S.area) return u.hp < u.mhp * 0.4 && this.cast(u, id, null);
    var low = vs.filter(function (f) { return f.hp < f.mhp * 0.7; }).length, crit = vs.some(function (f) { return f.role === 'cmd' && f.hp < f.mhp * 0.4; });
    return (low >= 2 || crit) && this.cast(u, id, null);
  }
  if (S.tg === 'multi') return (foes.length >= 2 || boss) && this.cast(u, id, null);

  if (mark && S.tg === 'enemy') foes = [mark];
  else if (mark && DS.signalAttack(S)) {
    var plan = this.signalPlan(u,S,mark);
    if (!plan) return false;
    var hits = cnt(plan.ids.map(function (k) { return self.byId[k]; }));
    return (S.tg === 'tile' ? goodTile(hits) : good(hits)) && this.cast(u,id,plan.t);
  }
  if (S.tg === 'enemy') {
    var best = null, bs = -1;
    for (i = 0; i < foes.length; i++) { v = foes[i]; d = dist(u, v); if (d > r1 || d < r0) continue; var sc = (v.role === 'boss' ? 1e6 : 0) + v.hp; if (sc > bs) { bs = sc; best = v; } }
    if (!best) return false;
    if (best.role !== 'boss' && best.hp < this.estDmg(u, best, { m: u.basic || 1 }) * 2.5) return false;      // 평타 두어 대로 끝날 적에게는 아낀다
    return this.cast(u, id, best);
  }
  if (S.tg === 'tile') {
    var bt = null, bc = { n: 0, b: false };
    for (i = 0; i < foes.length; i++) { v = foes[i]; d = dist(u, v); if (d > r1 || d < r0) continue; var c = cnt(this.victims(u, S, this.areaTiles(u, S, (nt = nearT(v, u.x, u.y)).x, nt.y))); if (c.n > bc.n) { bc = c; bt = nt; } }
    return !!bt && goodTile(bc) && this.cast(u, id, { x: bt.x, y: bt.y });
  }
  if (S.tg === 'self') { var cs = cnt(this.victims(u, S, this.areaTiles(u, S, u.x, u.y))); return good(cs) && this.cast(u, id, null); }
  if (S.tg === 'dir') {
    var bd = null, bn = { n: 0, b: false };
    DIR.forEach(function (dd) { var t = { x: u.x + dd[0], y: u.y + dd[1] }, c2 = cnt(self.victims(u, S, self.areaTiles(u, S, t.x, t.y))); if (c2.n > bn.n) { bn = c2; bd = t; } });
    return !!bd && good(bn) && this.cast(u, id, bd);
  }
  return false;
};



P.noticeRange = function (u) {
  return u.role === 'boss' ? 6 : this.hushT > this.t ? 2 : this.mode === 'zone' ? 4 : 5;
};
P.aiEnemy = function (u) {
  var self = this, allies = this.allies();
  if (!u.aggro) {
    var R = this.noticeRange(u), near = false, md = 1e9;      // 연막 주머니: 두 칸까지 다가가야 알아본다
    for (var i = 0; i < allies.length; i++) { var di = dist(u, allies[i]); if (di < md) md = di; if (di <= R) { near = true; break; } }
    if (near && this.mode !== 'town' && !(u.calmT > this.t)) { this.rouse(u); return; }
    if (u.maGuard && DS.tenPeaks.guard(this,u,md)) return;
    if (this.mode === 'zone' && md > 22 && dist(u, u.home) <= 3) { if (u.hp < u.mhp) u.hp = Math.min(u.mhp, u.hp + u.mhp * 0.3); this.wait(u, 1.2 + this.rand() * 0.6); return; }      // 2.13.0: 넓어진 들판 — 우리 편에서 먼 무리는 드문드문 생각한다 (제자리에서 쉬기만)
    if (this.mode === 'zone') {
      if (u.hp < u.mhp) u.hp = Math.min(u.mhp, u.hp + u.mhp * 0.08);
      if (dist(u, u.home) > 3) { this.goNear(u, u.home.x, u.home.y, 2, 40); return; }
      if (this.rand() < 0.12) {
        var d = DIR[Math.floor(this.rand() * 4)], nx = u.x + d[0], ny = u.y + d[1];
        if ((isBig(u) ? this.fits(u, nx, ny) : this.pass(u.mt, nx, ny) && !this.occ[ny * this.w + nx]) && Math.abs(nx - u.home.x) + Math.abs(ny - u.home.y) <= 3) { u.gauge = 100; this.step(u, ny * this.w + nx); u.busy = 0.5; return; }
      }
    }
    this.wait(u, 0.4); return;
  }
  if (!allies.length) { this.wait(u, 0.5); return; }
  if (this.mode === 'zone' && !u.sky) {      // 천마는 거리 대신 결투 시간으로 추적을 끝낸다.
    var md = 99; allies.forEach(function (a) { md = Math.min(md, dist(u, a)); });
    if (dist(u, u.home) > 11 || md > 12 || u.stuck >= 14) { u.aggro = false; u.calmT = this.t + (u.stuck >= 14 ? 10 : 7); u.stuck = 0; this.emit({ t: 'calm', id: u.id }); this.wait(u, 0.3); return; }   // 멀어졌거나, 아무리 해도 닿지 못하면 접는다
  }
  if (this.dodge(u)) return;
  if (u.skills.length && u.gcd <= 0 && this.enemySkill(u, allies)) {
    u.owe = false; u.actT = this.t + (u.casting ? u.casting.dur : 0);
    if (u.role !== 'boss') u.skills.forEach(function (id) { var S = SK[id]; if (S && S.mcd && u.cd[id] === S.cd) u.cd[id] = S.mcd; });      // 2.14.0: 보통 몬스터는 제 기술을 더 드물게 (mcd. 보스가 같은 기술을 쓸 때는 cd 그대로)
    return;
  }
  var mob = u.role !== 'boss' && u.std !== 'h' && u.skills.length && u.gcd <= 1 && !(DS.BAL && DS.BAL.mobCast === 0);      // 2.14.0: 보통 몬스터도 쓸 기술이 있으면 게이지를 모은다 (평타 값 40 을 넘는 기술이 영영 안 나가던 것)
  var v = this.pickTarget(u, allies), save = (u.role === 'boss' || u.std === 'h' || mob) && DS.BAL && DS.BAL.bossCast && this.bossSave(u);      // 2.9.1 마지막 물결의 이름 잃은 영웅도 기술을 아껴 쓴다
  if (v) this.engage(u, v, 1, this.reach(u), function () { if (save) { this.wait(u, 0.2); return true; } if (u.gauge >= this.atkCost(u)) { u.owe = true; u.actT = this.t; } return this.attack(u, v); });
  else this.wait(u, 0.3);
};



P.bossHold = 6;
P.bossSave = function (u) {
  if (!u.owe || this.t - (u.actT || 0) > (DS.BAL.bossHold || this.bossHold)) return false;
  var need = 0, n, S;
  for (n = 0; n < u.skills.length; n++) { S = SK[u.skills[n]]; if (S && !(u.cd[u.skills[n]] > 1) && (!need || S.tick < need)) need = S.tick; }
  if (u.wantSk) need = u.wantSk;      // 2.3.0 큰 보스: 차례가 온 기술의 틱
  return need > 0 && u.gauge < Math.min(100, need + TK.attack);
};
P.enemySkill = function (u, allies) {
  if (u.sky) return DS.skySkill(this, u, allies);
  if (u.fx && u.fx.seal) return false;
  var self = this, fr = this.friends(u), big = isBig(u), ord = [], n;

  for (n = 0; n < u.skills.length; n++) ord.push(u.skills[(n + (u.rot || 0)) % u.skills.length]);
  if (big && u.enraged) ord.sort(function (a, b) { return (SK[b] && SK[b].bult ? 1 : 0) - (SK[a] && SK[a].bult ? 1 : 0); });
  u.wantSk = 0;
  for (n = 0; n < ord.length; n++) {
    var id = ord[n], S = SK[id];
    if (!S || u.cd[id] > 0 || (!big && u.gauge < S.tick)) continue;
    var e0 = S.eff[0], tgt = null, ok = false, r1 = S.rng ? S.rng[1] : 0, r0 = S.rng ? S.rng[0] : 0, i, v;
    if (S.ai === 'summon') { ok = this.units.filter(function (m) { return !m.dead && m.owner === u.id; }).length + S.eff[0].n <= S.cap; }
    else if (S.ai === 'bomb') { ok = allies.some(function (a) { return dist(u, a) <= 1; }); }      // 2.3.0 터지는 몸: 붙으면
    else if (S.ai === 'far') {      // 2.3.0 땅굴 · 그림자 걸음: 닿는 곳 안에서 가장 먼(뒷줄의) 이
      var fd = -1; allies.forEach(function (a) { var d = dist(u, a); if (d > r1 || d < r0) return; var sc = d + (a.rng && a.rng[1] >= 3 ? 3 : 0) + (a.heal ? 2 : 0); if (sc > fd) { fd = sc; tgt = { x: a.x, y: a.y }; } });
      ok = !!tgt;
    }
    else if (S.ai === 'ward') { ok = !!this.mendTgt(u, S.eff[0].r || 3) || (S.eff.some(function (e) { return e.t === 'taunt'; }) && allies.some(function (a) { return dist(u, a) <= 2; })); }      // 2.3.0 보호막 · 방패
    else if (S.ai === 'near') { ok = allies.some(function (a) { return dist(u, a) <= (S.near || 2); }); }      // 2.3.0 둘레 기술: 가까이 붙었을 때
    else if (S.ai === 'enr') { ok = !!u.enraged && allies.some(function (a) { return dist(u, a) <= (S.near || 9); }); }
    else if (S.ai === 'blink') { ok = allies.some(function (a) { return dist(u, a) <= 1; }) && u.hp < u.mhp * 0.85; }
    else if (S.ai === 'buff') { ok = fr.length >= 2; }
    else if (S.ai === 'plague') { ok = allies.filter(function (a) { return !a.st.poison; }).length >= 2; }
    else if (e0.t === 'heal') {
      var low = 0.7; fr.forEach(function (f) { var rt = f.hp / f.mhp; if (dist(u, f) <= r1 && rt < low) { low = rt; tgt = f; } });
      ok = !!tgt;
    }
    else if (S.tg === 'enemy') {
      var bd = 99; allies.forEach(function (a) { var d = dist(u, a); if (d <= r1 && d >= r0 && d < bd) { bd = d; tgt = a; } });
      ok = !!tgt;
    }
    else if (S.tg === 'tile') {
      var bc = 0; allies.forEach(function (a) {
        if (dist(u, a) > r1 || dist(u, a) < r0) return;
        var c = self.victims(u, S, self.areaTiles(u, S, a.x, a.y)).length; if (c > bc) { bc = c; tgt = { x: a.x, y: a.y }; }
      });
      ok = bc >= 1;
    }
    else if (S.tg === 'self') { ok = this.victims(u, S, this.areaTiles(u, S, u.x, u.y)).length >= 1; }
    else if (S.tg === 'dir') {
      var bc2 = 0, BW = u.fw || 1, BH = u.fh || 1; DIR.forEach(function (dd) {
        var t = BW > 1 || BH > 1 ? { x: dd[0] > 0 ? u.x + BW : dd[0] < 0 ? u.x - 1 : u.x, y: dd[1] > 0 ? u.y + BH : dd[1] < 0 ? u.y - 1 : u.y } : { x: u.x + dd[0], y: u.y + dd[1] }, c = self.victims(u, S, self.areaTiles(u, S, t.x, t.y)).length;
        if (c > bc2) { bc2 = c; tgt = t; }
      });
      ok = bc2 >= (S.minN || 1);
    }
    else if (S.tg === 'row' || S.tg === 'unit') {
      var bd2 = 99; allies.forEach(function (a) { var d = dist(u, a); if (d < bd2 && d <= 7) { bd2 = d; tgt = { x: a.x, y: a.y }; } });
      ok = !!tgt;
    }
    else if (S.tg === 'multi') { ok = allies.some(function (a) { return dist(u, a) <= 8; }); }
    if (!ok) continue;
    if (big && u.gauge < S.tick) { u.wantSk = S.tick; return false; }
    u.rot = big ? u.skills.indexOf(id) + 1 : (u.rot || 0) + n + 1;
    if (this.cast(u, id, tgt, false)) return true;
  }
  return false;
};

P.think = function (u) {
  u.idle = false;
  if (u.veil) { this.wait(u, 0.3); return; }
  if (u.side === 'enemy') return this.aiEnemy(u);
  if (u.role === 'shade' && this.aiShade) return this.aiShade(u);      // 2.5.0 이름 부르기의 그림자 (shade.js)
  if (u.role === 'cmd') {
    if (u.order && DS.BAL.ordSafe && u.order.t !== 'move' && this.ordGuard(u)) { if (u.saving) u.saving = false; return; }      // 명령은 그대로 쥔 채 먼저 몸을 피한다 (이동 명령만 예외)
    if (u.order && this.runOrder(u)) { if (u.saving) u.saving = false; return; }      // 명령을 따르는 동안은 「기술 준비」를 내린다 (화면이 명령보다 이 칸을 먼저 읽는다)
    if (u.busy > 0) return;
    return this.aiCmd(u);
  }
  return this.aiMerc(u);
};


P.update = function (dt) {
  if (this.sky && this.sky.ask) return;
  this.acc += dt;
  var n = 0;
  while (this.acc >= STEP && n++ < 12) {
    this.acc -= STEP; this.tick(STEP);
    if (this.sky && this.sky.ask) { this.acc = 0; break; }      // 배속이어도 먼저 결정을 기다린다
  }
  if (n >= 12) this.acc = 0;
};
P.tick = function (dt) {
  if (this.result) { if (this.sq.length || this.zn.length) this.seqClear(); return; }
  this.t += dt;
  var us = this._us, all = this.units, i, u, self = this;
  us.length = 0; for (i = 0; i < all.length; i++) us.push(all[i]);      // 이번 틱에 볼 유닛 (도중에 늘어난 유닛은 다음 틱부터)
  this.chk -= dt;
  if (this.chk <= 0) {
    this.chk = 0.25;
    this.combat = this.mode !== 'town' && us.some(function (e) { return !e.dead && e.side === 'enemy' && e.aggro; });
    if (this._wasC && !this.combat && this.mode !== 'scn') this.rsvClear();      // 2.2.3: 들판 싸움이 끝나면 예약을 거둔다 (시나리오는 판이 끝날 때까지)
    this._wasC = this.combat;
    if (!this.combat) this.lastHit = this.t;
    else if (this.mode === 'zone' && this.t - (this.lastHit || 0) > 25) {      // 서로 닿지 못한 채 오래 끌면 적이 물러난다
      us.forEach(function (e) { if (!e.dead && e.side === 'enemy' && e.aggro && !e.sky) { e.aggro = false; e.calmT = self.t + 12; e.stuck = 0; self.emit({ t: 'calm', id: e.id }); } });
      this.combat = !!(this.sky && this.sky.engaged); this.lastHit = this.t;
    }
    if (this.mode === 'zone') this.groups.forEach(function (g) {
      if (g.alive || g.deadAt == null || self.t - g.deadAt < (g.respawn || DS.RESPAWN.t)) return;
      if (self.cmds().some(function (c) { return Math.abs(c.x - g.x) + Math.abs(c.y - g.y) < 10; })) return;
      g.re = (g.re || 0) + 1; if (g.Lx > g.L) g.L = Math.min(g.Lx, g.L + DS.RESPAWN.up);      // 2.14.0: 다시 모인 무리는 한 레벨 높다 (지역 최고 + 3 까지 — world.js 가 Lx 를 준 들판 무리만)
      self.spawnGroup(g);
    });
    if (this.waves.length && this.waves[0].t != null && this.t >= this.waves[0].t) this.nextWave();
    if (this.t - this.swp >= 3) { this.swp = this.t; this.sweep(); }
    if (this.shd && this.shadeTick) this.shadeTick();      // 2.5.0: 이름 부르기 — 자동이면 위태로울 때 스스로 (shade.js)
  }
  if (this.std) { this.std.tick(this, dt); if (this.result) return; }
  if (this.fin) { this.fin.tick(this, dt); if (this.result) return; }
  if (this.tri && this.trioTick) { this.trioTick(dt); if (this.result) return; }      // 삼합 (trio.js): 게이지 · 삼합 효과 · 쓰는 중인 삼합기의 차례      // 2.9 마지막 싸움: 막을 넘기고 막마다의 공격을 건다      // 2.8 마지막 물결 (stand.js): 물결을 부르고 센다 (엔진 시간 · 엔진 난수만)
  var peace = !this.combat;
  for (i = 0; i < us.length; i++) {
    u = us[i]; if (u.dead) continue;
    if (u.sky && this.sky && !this.sky.engaged) {

      u.busy -= dt;
      if (u.busy <= 0) DS.skyField.patrol(this,u);
      continue;
    }
    var k;
    if (typeof u.st !== 'object' || !u.st) { u.stance = u.st || null; u.st = {}; }      // 누가 태세('side')를 st 에 적어 넣었다: stance 로 옮기고 상태이상 표를 되살린다
    for (k in u.buffs) { u.buffs[k].t -= dt; if (u.buffs[k].t <= 0) { delete u.buffs[k]; this.emit({ t: 'buffEnd', id: u.id, s: k }); } }
    for (k in u.cd) if (u.cd[k] > 0) u.cd[k] -= dt;
    u.gcd -= dt;
    var slow = false;
    for (k in u.st) {
      var s = u.st[k]; s.t -= dt;
      if (k === 'slow') slow = true;
      if (k === 'poison' || k === 'burn') { s.acc += dt; if (s.acc >= 2) { s.acc -= 2; var dsrc = s.by ? this.byId[s.by] : null; this.hurt(u, Math.max(1, Math.round(u.mhp / (u.hpK || 1) * s.p / 100 * (u.role === 'boss' ? 0.25 : 1))), dsrc && !dsrc.dead ? dsrc : null, { type: k, refl: true }); if (u.dead) break; } }      // 2.2.6 화상 (법사): 중독과 같은 셈, 따로 쌓인다
      if (s.t <= 0) { delete u.st[k]; this.emit({ t: 'statusEnd', id: u.id, s: k }); }
    }
    if (u.dead) continue;
    if (u.life != null) { u.life -= dt; if (u.life <= 0) { this.kill(u); continue; } }
    if (u.fx) { this.fxTick(u, peace, dt); if (u.dead || this.result) continue; }      // 전설 손질: 싸움의 시작 · 통행세 · 빗장 · 물빛

    u.acc += dt;
    if (u.acc >= 1) {
      u.acc -= 1;
      if (this.kind[u.y * this.w + u.x] === 'lava' && !has(u, 'fly') && u.passive !== 'fireborn') { this.hurt(u, Math.max(1, Math.round(u.mhp * 0.04)), null, { type: 'fire' }); if (u.dead) continue; }
      if (u.aura && !peace && (u.side !== 'enemy' || u.aggro) && this.mode !== 'town') this.auraTick(u);      // 2.3.0 독 · 서리 기운

      if (u.trait === 'medic' && u.back && u.hp < u.mhp) u.hp = Math.min(u.mhp, u.hp + u.mhp * 0.035);
      if (peace && u.side === 'ally') {
        var rg = this.mode === 'town' ? 5 : 1;
        if (u.hp < u.mhp) u.hp = Math.min(u.mhp, u.hp + u.mhp * 0.006 * rg);
        if (u.mp < u.mmp) u.mp = Math.min(u.mmp, u.mp + u.mmp * 0.0045 * rg);
      } else if ((this.five || u.side === 'ally') && u.mmp) u.mp = Math.min(u.mmp, u.mp + u.mmp * (this.five ? this.five.regen : 0.002));
      if (!peace && u.fx && u.fx.mpRegen && u.mmp && u.mp < u.mmp) u.mp = Math.min(u.mmp, u.mp + u.mmp * u.fx.mpRegen);
      if (peace && u.side === 'ally' && this.mode !== 'town' && u.fx && u.fx.restGauge && u.gauge < 100) u.gauge = Math.min(100, u.gauge + TK.regen * Math.min(3, u.fx.restGauge) * u.spd / 10);      // 2.18.0: 덤도 이제 늘 같은 빠르기(TK.regen)에 견준다 (200% = 세 배)      // 2.14.0 장비: 쉬는 동안 게이지가 더 빨리 찬다 (초마다 덤)
      if (!peace && u.fx && u.fx.hpRegen && u.hp < u.mhp) this.heal(u, u.mhp / (u.hpK || 1) * Math.min(0.02, u.fx.hpRegen), true);      // 2.1.0 장비: 싸우는 동안 HP 가 조금씩 찬다
      if (!peace && u.fx && u.fx.curse && u.hp > u.mhp * 0.3) { u.hp = Math.max(Math.ceil(u.mhp * 0.3), u.hp - Math.max(1, Math.round(u.mhp / (u.hpK || 1) * u.fx.curse))); u.cursed = (u.cursed || 0) + 1; }      // 2.1.0 저주받은 장비: 초마다 HP 를 잃는다 (30% 아래로는 깎지 않는다 — 쓰러뜨리지 않는다)
      if (peace && u.fxK) u.fxK = 0;      // 처치 흡혈(killDrain) 쌓인 것은 그 싸움까지
      if (u.leechAcc >= 1) { this.emit({ t: 'heal', id: u.id, v: Math.round(u.leechAcc), drain: true }); u.leechAcc = 0; }
    }
    if (u.ult && !peace && !(u.uc >= 100)) u.uc = Math.min(100, (u.uc || 0) + dt * 100 / DS.ULT.charge * this.ultUp(u));      // r32: 싸우는 동안 필살 게이지가 찬다
    if (peace && u.side === 'ally' && this.mode === 'town') u.gauge = 100;      // 2.18.0: 들판에서는 싸울 때와 걸을 때를 가르지 않는다. 게이지는 늘 같은 빠르기로 찬다 (예전: 싸움이 끝나면 아주 천천히)
    else if (u.gauge < 100) u.gauge = Math.min(100, u.gauge + TK.regen * u.spd / 10 * (slow ? 0.6 : 1) * (u.trP ? u.trP.s : 1) * (this.tac ? this.tk(u, 'spd') : 1) * dt);
    if (u.busy > 0) u.busy -= dt;
    if (u.busy <= 0 && !u.casting) this.think(u);
  }
  if (this.env && this.envTick) this.envTick(dt);      // 5.1.0 갱도의 층 성질: 바닥이 스스로 내는 위험 (pitcave.js)
  if (this.hz.length) this.hazTick(dt);      // 2.3.0 땅의 위험
  if (this.sq.length) this.seqTick(dt);      // 여러 박자 · 예고 낙하
  if (this.zn.length) this.zoneTick(dt);      // 남는 자리

  if (this.tele.length) {
    var done = [];
    this.tele.forEach(function (T) { T.t -= dt; if (T.t <= 0) done.push(T); });
    if (done.length) {
      this.tele = this.tele.filter(function (T) { return done.indexOf(T) < 0; });
      this.reDanger();
      done.forEach(function (T) {
        T.u.casting = null;
        self.emit({ t: 'castEnd', tid: T.id });
        if (!T.u.dead) {
          var TS = SK[T.sk];
          if (TS && (TS.beats || TS.fall)) { self._teleQ = true; self.seqStart(T.u, T.sk, T.tiles, null, T.c); self._teleQ = false; return; }      // 예고 뒤에 여러 박자로 풀리는 기술
          self._tele = true; self._at = T.c; self.resolve(T.u, T.sk, T.tiles, null); self._tele = false; self._at = null;
          if (TS && TS.dash && !T.u.dead && !self.result) self.dashTo(T.u, T.tiles);      // 2.3.0: 예고한 돌진은 친 뒤 길 끝까지 달려 나간다
        }
      });
    }
  }
};

})();










var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
DS.SHADE = {
  dur: 12,        // 머무는 시간 (엔진 초)
  k: 0.7,         // 능력치 몫 (공격 · 마공 · 방어 · 마방)
  hk: 0.35,       // 체력 몫 (봇으로 재어 낮췄다 — 0.7 이면 위태로운 가주 곁에서 대신 맞아 주어 전멸이 눈에 띄게 줄었다)
  max: 3,         // 고를 수 있는 이름 수
  capL: 70,       // 레벨 상한 (7단 Lv10 — 합일한 이도 원래 병과의 모습으로 온다)
  fade: 0.9,      // 걷히는 그림 (화면 초)
  wait: 3,        // 싸움이 붙고 이만큼은 스스로 부르지 않는다
  low: 0.35,      // 자동: 가주(맹주 포함) 하나가 이 체력 아래면 부른다
  shun: 30,       // 적이 추모등을 덜 노리는 값 (pickTarget 점수 — 한 칸 = 10). 왕의 군대는 산 이름부터 노린다
  off: false
};
var T = DS.SHADE_TXT = {
  btn: '추모등',
  head: '누구를 기리며 등불을 켤까?',
  sub: '한 싸움에 한 번, 등불이 ' + DS.SHADE.dur + '초 동안 동료의 기술을 쓴다.',
  none: '아직 기릴 이름이 없다',
  used: '추모등은 한 싸움에 한 번만 켠다',
  gone: '추모등이 꺼졌다',
  noHere: '여기서는 추모등을 켤 수 없다',
  nobody: '등불을 켤 사람이 없다',
  hint: '동료를 기리는 등불을 켤 수 있다',
  hintLong: '추모등은 한 싸움에 한 번, 먼저 간 동료의 기술로 ' + DS.SHADE.dur + '초 동안 부대를 돕는다.'
};

var TYPE_CLS = { m_sword: 'inf', m_lancer: 'cav', m_griffin: 'fly', m_merman: 'mar', m_pike: 'pike', m_archer: 'arc', m_sister: 'cle', m_templar: 'mon', m_spirit: 'inf', m_skeleton: 'sha', m2_ogre: 'inf', m2_wyvern: 'fly', m2_ballista: 'arc', m2_abbess: 'mon' };
function baseCls(c) {
  var C = c && DS.CLASSES[c]; if (!C) return null;
  if (!C.master) return c;
  for (var k in DS.RISE_OF || {}) if (DS.RISE_OF[k] === c) return k;      // 윗길(xinf …) → 제 병과
  var F = DS.FAMILY && DS.FAMILY[C.fam]; return F ? F.members[0] : null;      // 옛 마스터 → 그 집안 첫 병과
}
function typeCls(t) {
  if (!t || !DS.MERCS[t]) return null;
  if (DS.mercTypes) for (var c in DS.CLASSES) { if (DS.CLASSES[c].master) continue; try { if (DS.mercTypes(c).indexOf(t) >= 0) return c; } catch (x) {} }
  return TYPE_CLS[t] || null;
}

function lookup(s, n) {
  var fl = s.fallen || [], f = null, p = null, P = (s.lin && s.lin.P) || {}, i, id;
  for (i = fl.length - 1; i >= 0; i--) if (fl[i] && fl[i].n === n) { f = fl[i]; break; }
  if (f && f.pid && P[f.pid]) p = P[f.pid];
  if (!p) for (id in P) { var q = P[id]; if (!q || q.st !== 'dead') continue; var nm = q.ttl || (q.gv && DS.snName ? DS.snName(q.sn, q.n) : q.n); if (nm === n || q.n === n) { p = q; break; } }      // 읽기만 (DS.linName 은 사람 줄을 맞춰 고친다)
  var sn = (p && p.snap) || {}, cls = null, L = 0;
  if (f && f.f && s.chars && s.chars[f.f]) cls = s.chars[f.f].cls;      // 깃발을 들던 이: 그 가문의 병과
  if (!cls && p && p.d && p.d.fb && s.chars && s.chars[p.d.fb]) cls = s.chars[p.d.fb].cls;
  if (!cls && f && f.cast && DS.CLASSES[f.cast]) cls = f.cast;
  if (!cls && f && f.cls && DS.CLASSES[f.cls]) cls = f.cls;
  if (!cls && sn.cls && DS.CLASSES[sn.cls]) cls = sn.cls;      // 맹주였던 이 (가계 기록의 snap)
  if (!cls && p && p.cls && DS.CLASSES[p.cls]) cls = p.cls;
  if (!cls) cls = typeCls((f && f.type) || sn.type || (p && p.type));
  cls = baseCls(cls);
  L = +(f && f.L) || +sn.L || +(p && p.L) || 1;
  return cls ? { cls: cls, L: L, f: f, p: p, sn: sn } : null;
}
function hashOf(t) { var h = 7; t = String(t); for (var i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) >>> 0; return h; }
function ultOf(r, n, L) {
  if (!DS.ULTS || !(L >= ((DS.ULT && DS.ULT.at) || 41))) return null;      // 필살기는 5단에 깨어난다 (게임 규칙 그대로)
  var who = r.f || r.sn, id = null, ok = function (k) { var U = k && DS.ULTS[k]; return !!U && (!U.cls || U.cls === r.cls); };
  if (who && DS.ultBorn) { try { id = DS.ultBorn(who); } catch (x) { id = null; } }      // 그 사람이 타고난 필살기
  if (id && DS.ultBaseOf) id = DS.ultBaseOf(id);
  if (ok(id)) return id;
  var pool = Object.keys(DS.ULTS).filter(function (k) { return DS.ULTS[k].cls === r.cls; });
  return pool.length ? pool[hashOf(n) % pool.length] : null;
}

DS.shadeCands = function (s, max) {
  if (!s || !DS.storyDead) return [];
  var out = [], dd = []; try { dd = DS.storyDead(s, 12) || []; } catch (x) { dd = []; }
  for (var i = 0; i < dd.length && out.length < (max || DS.SHADE.max); i++) {
    var d = dd[i], r = null; try { r = lookup(s, d.n); } catch (x) { r = null; }
    if (!r) continue;
    out.push({ n: d.n, lw: String(d.lw || '').slice(0, 24), w: d.w, cls: r.cls, L: r.L, ult: ultOf(r, d.n, r.L), g: (r.f && r.f.g) || r.sn.g || (r.p && r.p.g) || (r.p && r.p.k === 'c' ? DS.CAST_G || 3 : 0), lord: !!(r.p && r.p.k === 'c'), gp: r.f && r.f.id ? 'm' + r.f.id : r.p && r.p.m ? 'm' + r.p.m : r.p ? 'p' + r.p.id : '' });      // 2.6.0 g · lord · gp: 이름 고르기의 등급 테 (떠난 이도 테 색은 그대로)
  }
  return out;
};

DS.shadeSpec = function (s, c, refL) {
  var C = DS.CLASSES[c.cls]; if (!C) return null;
  var S = DS.SHADE, k = S.k, hk = S.hk == null ? k : S.hk, L = Math.max(1, Math.min(+c.L || 1, refL || 1, S.capL)), L0 = ((C.start || 1) - 1) * (DS.LV_PER_TIER || 10) + 1;
  L = Math.max(L, L0);
  var t = DS.tierOfL(L), ref = { cls: c.cls, L: L }; DS.stdGear(ref, t);
  var st = DS.charStats(ref), sk = DS.charSkills(ref).filter(function (id) { var K = DS.SKILLS[id]; return K && !K.eff.some(function (e) { return e.t === 'summon'; }); });      // 부르기(망자 부름)는 빼고
  var u = { side: 'ally', role: 'shade', shade: 1, cls: c.cls, name: T.btn, mn: T.btn, L: L, tier: t, look: [c.cls, t],
    hp: Math.max(1, Math.round(st.hp * hk)), mp: st.mp, mmp: st.mp, atk: Math.round(st.atk * k), def: Math.round(st.def * k), mag: Math.round(st.mag * k), res: Math.round(st.res * k),
    spd: st.spd, mv: C.mv, mt: C.mt, rng: st.rng.slice(), atkKind: C.atk, dtype: C.dtype, kind: C.kind, tags: (C.tags || []).slice(), basic: C.basic || 1, passive: C.passive,
    skills: sk, crit: st.crit, drain: 0, life: S.dur, auto: true, shun: S.shun || 0 };
  u.mhp = u.hp;
  if (c.ult && DS.SKILLS[c.ult]) { u.ult = c.ult; u.uc = 100; u.ultP = 1; u.ultR = 1; }      // 필살기 한 번 (쓰면 거둔다 — aiShade)
  return u;
};

DS.shadeArm = function (sim, s, o) {
  if (!sim) return null;
  sim.shd = null;
  if (DS.SHADE.off || !s || sim.mode !== 'scn' || (o && o.no)) return null;
  if (sim.units.some(function (u) { return u.arena; })) return null;      // 연무장 · 무술대회 (제 장면)
  var cands = DS.shadeCands(s), refL = DS.partyL ? DS.partyL(s) : 1;
  cands.forEach(function (c) { c.spec = DS.shadeSpec(s, c, refL); });
  sim.shd = { cands: cands.filter(function (c) { return !!c.spec; }), used: false, id: null, t0: null, n: 0 };
  return sim.shd;
};
DS.shadeOn = function (sim) { return !!(sim && sim.shd); };

var P = DS.Sim && DS.Sim.prototype; if (!P) return;
function dist(a, b) { return DS.fpDist ? DS.fpDist(a, b) : Math.abs(a.x - b.x) + Math.abs(a.y - b.y); }

P.shadeCaller = function () {
  var h = this.heroId && this.byId[this.heroId];
  if (!h) for (var i = 0; i < this.units.length; i++) { var u = this.units[i]; if (u.side === 'ally' && u.role === 'cmd' && u.hero) { h = u; break; } }
  if (!h) h = this.byId[this.leader] || null;
  if (h && !h.dead && h.side === 'ally' && h.role === 'cmd') return h;
  return this.cmds()[0] || null;
};

P.shadeCall = function (i, by, auto) {
  var S = this.shd; if (!S || S.used || this.result) return null;
  var c = S.cands[i || 0]; if (!c || !c.spec) return null;
  var who = by && this.byId[by] && !this.byId[by].dead && this.byId[by].side === 'ally' && this.byId[by].role === 'cmd' ? this.byId[by] : this.shadeCaller(); if (!who) return null;
  var sp = {}, k; for (k in c.spec) sp[k] = c.spec[k];
  sp.rng = c.spec.rng.slice(); sp.tags = c.spec.tags.slice(); sp.skills = c.spec.skills.slice(); sp.id = 'sh' + (this.nid++);
  sp.x = who.x; sp.y = who.y;      // 등을 켜는 이 곁의 빈 칸 (add 가 찾는다)
  var u = this.add(sp); if (!u) return null;
  S.used = true; S.id = u.id; S.at = this.t; S.who = i || 0; S.auto = !!auto; S.n++;
  u.aggro = true; u.gauge = 100; u.busy = 0.45; u.caller = who.id; u.face = who.face || 1;
  this.emit({ t: 'shade', id: u.id, n: c.n, lw: c.lw, cls: c.cls, by: who.id, auto: !!auto, i: i || 0 });
  return u;
};

P.shadeEnd = function (u, why) {
  if (!u || u.dead) return;
  var self = this;
  u.dead = true; u.fled = true; u.shadeGone = why || (u.life != null && u.life <= 0 ? 'time' : 'down'); u.deadT = this.t; u.hp = Math.max(0, u.hp); this.unplace(u); this._ver++;
  u.rsv = null; u.rsvU = false; u.ult = null;
  this.tele = this.tele.filter(function (t) { if (t.u === u) { self.emit({ t: 'castEnd', tid: t.id, cancel: true }); return false; } return true; });
  this.emit({ t: 'die', id: u.id, flee: true, fade: DS.SHADE.fade, shade: 1 });
  this.emit({ t: 'shadeEnd', id: u.id, why: u.shadeGone, n: u.name, cls: u.cls });
  this.reDanger();
};

P.aiShade = function (u) {
  if (this.dodge(u)) return;
  var foes = this.foes(u);
  if (!foes.length) {
    var own = this.byId[u.caller]; if (!own || own.dead) own = this.shadeCaller();
    if (own && dist(u, own) > 2 && this.goNear(u, own.x, own.y, 2, 40) !== 'here') return;
    this.wait(u, 0.25); return;
  }
  if (u.ult && (u.uc || 0) >= 100 && this.aiUlt(u, foes)) { u.ult = null; return; }
  if (u.skills.length && this.aiSkill(u, foes)) return;
  var v = this.pickTarget(u, foes);
  if (v) { this.engage(u, v, 1, this.reach(u), function () { return this.attack(u, v); }); return; }
  this.wait(u, 0.2);
};

P.shadeTick = function () {
  var S = this.shd; if (!S || S.used || !S.cands.length || this.result) return;
  if (!this.combat) return;
  if (S.t0 == null) S.t0 = this.t;
  if (this.t - S.t0 < DS.SHADE.wait || S.hold) return;
  var by = this.shadeCaller(); if (!by || !by.auto) return;
  var lo = DS.SHADE.low, want = this.cmds().some(function (c) { return c.hp < c.mhp * lo; });
  if (!want) for (var i = 0; i < this.units.length; i++) { var e = this.units[i]; if (!e.dead && e.side === 'enemy' && e.enraged) { want = true; break; } }
  if (want) this.shadeCall(0, by.id, true);
};


if (typeof document === 'undefined') return;
function G() { return DS.G; }
function U() { return DS.ui || {}; }
function esc(t) { return U().esc ? U().esc(t) : String(t); }
function A(n) { try { DS.Audio.sfx(n); } catch (x) {} }

function why(sim) {
  var S = sim && sim.shd; if (!S) return T.noHere;
  if (S.used) return sim.byId[S.id] && !sim.byId[S.id].dead ? T.used : T.gone;
  if (!S.cands.length) return T.none;
  if (sim.result) return T.used;
  if (!sim.shadeCaller()) return T.nobody;
  return '';
}
function pickOff() { var el = document.getElementById('shadepick'); if (el) el.remove(); var g = G(); if (g) g.shadePick = null; }
function pickOpen(b) {
  var g = G(), sim = g && g.sim; if (!sim || !sim.shd) return;
  pickOff();
  var sg = document.getElementById('s-game'); if (!sg) return;
  var el = document.createElement('div'); el.id = 'shadepick'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', T.head);
  el.innerHTML = '<p class="sph">' + esc(T.head) + '</p><small class="sps">' + esc(T.sub) + '</small><div class="spl">' + sim.shd.cands.map(function (c, i) {
    var C = DS.CLASSES[c.cls];
    var t = DS.tierOfL(Math.max(1, +c.L || 1)), por = DS.gfr && U().sprTag ? DS.gfr(c.g, U().sprTag(DS.lookName(c.cls, t), '', 1.5), { dead: 1, lord: c.lord, who: c.gp, cls: 's' }) : '';
    return '<button class="spn" data-i="' + i + '">' + por + '<b>' + esc(c.n) + '</b><small>' + esc((C ? C.name : '') + (c.lw ? ' · 「' + c.lw + '」' : '')) + '</small></button>';
  }).join('') + '</div><button class="spx" data-x="1" aria-label="닫기">' + (DS.icon ? DS.icon('close', 14) : '×') + '</button>';
  sg.appendChild(el); try { U().hydrate(el); } catch (x) {}
  var r = b && b.getBoundingClientRect ? b.getBoundingClientRect() : null, sr = sg.getBoundingClientRect();
  if (r) { el.style.bottom = Math.max(8, sr.bottom - r.top + 8) + 'px'; }
  el.addEventListener('click', function (e) {
    var t = e.target.closest('button'); if (!t) return;
    DS.Audio.unlock && DS.Audio.unlock();
    if (t.dataset.x) { A('cancel'); pickOff(); return; }
    var i = +t.dataset.i; pickOff(); call(i);
  });
  g.shadePick = el; A('open');
}
function call(i) {
  var g = G(), sim = g && g.sim; if (!sim) return false;
  var w = why(sim); if (w) { A('deny'); if (U().toast) U().toast(w, 1600); return false; }
  var u = sim.shadeCall(i, null, false); if (!u) { A('deny'); return false; }
  if (g.pause && U().A) {}      // 멈춘 채로 켜도 된다
  return true;
}
DS.shadeUI = {

  btn: function (into) {
    var g = G(); if (!g || !g.sim || !g.sim.shd) return null;
    var b = U().h('<button class="act item shade" data-it="shade" aria-label="' + esc(T.btn) + '">' + (DS.icon ? DS.icon('sk_lamp', 24) : '') + '<b class="nm">' + esc(T.btn) + '</b><span class="cnt num"><i class="n">1</i></span></button>');
    b.addEventListener('click', function () {
      DS.Audio.unlock && DS.Audio.unlock();
      var sim = g.sim, w = why(sim);
      if (w) { if (U().deny) U().deny(b, w === T.none ? '없음' : '한 번', w); else if (U().toast) U().toast(w, 1600); return; }
      if (g.shadePick) { pickOff(); A('cancel'); return; }
      pickOpen(b);
    });
    var lp = null; b.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    b.addEventListener('pointerdown', function () { lp = setTimeout(function () { if (U().toast) U().toast(T.hintLong, 3500); }, 480); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { b.addEventListener(ev, function () { clearTimeout(lp); }); });
    into.appendChild(b);
    var e = { b: b, shade: true, n: b.querySelector('.n'), st: null };
    g.actEls.push(e);
    return e;
  },
  upd: function (e) {
    var g = G(), sim = g && g.sim; if (!sim) return;
    var w = why(sim), S = sim.shd, live = !!(S && S.used && sim.byId[S.id] && !sim.byId[S.id].dead), st = w ? (live ? 'live' : 'off') : 'on';
    if (live) { var su = sim.byId[S.id], cl = Math.max(0, Math.ceil(su.life || 0)); if (cl !== e.cl) { e.cl = cl; var ce = e.b.querySelector('.cdn'); if (!ce) { ce = document.createElement('i'); ce.className = 'cdn num'; ce.setAttribute('aria-hidden', 'true'); e.b.appendChild(ce); } ce.textContent = cl; e.b.style.setProperty('--cdp', (cl / DS.SHADE.dur * 100) + '%'); } }
    if (st === e.st) return;
    e.st = st; e.b.classList.toggle('off', st === 'off'); e.b.classList.toggle('cool', st === 'live'); e.b.classList.toggle('ready', st === 'on');
    if (st !== 'live') { var c2 = e.b.querySelector('.cdn'); if (c2) c2.remove(); e.cl = null; }
    e.n.textContent = S && !S.used && S.cands.length ? '1' : '0';
    e.b.setAttribute('aria-label', T.btn + (w ? ', ' + w : ''));
    if (st === 'off' || st === 'live') pickOff();
    var sv = g.save;
    if (st === 'on' && sv && sv.seen && !sv.seen.shade && DS.coach && sim.combat) { sv.seen.shade = 1; setTimeout(function () { if (document.body.contains(e.b)) DS.coach(e.b, T.hint, { long: T.hintLong, ms: 5200 }); }, 600); }      // 처음 한 번 (저장의 seen 묶음)
  },

  ev: function (e) {
    var g = G(), sim = g && g.sim, V = g && g.view; if (!sim || !V) return;
    var u = sim.byId[e.id], c = sim.shd && sim.shd.cands[e.i || 0];
    if (e.t === 'shade') {
      pickOff();
      if (u) {
        V.burst(u.x, u.y, ['#ffe2a1', '#ffba60', '#ffffff'], 16, { spd: 26, up: 30, grav: -12, life: 0.9 });
        V.rings.push({ x: u.x, y: u.y + 0.3, t: 0, dur: 0.6, c: '#ffe2a1', r: 18 });
      }
      if (!(DS.calmOn && DS.calmOn())) V.flashA = Math.max(V.flashA || 0, 0.05);
      A('phase'); setTimeout(function () { A('star'); }, 260);
      DS.shadeUI.cut(e, c);
    } else if (e.t === 'shadeEnd') {
      var v = V.vu && V.vu[e.id], x = v ? v.x : u ? u.x : 0, y = v ? v.y : u ? u.y : 0;
      V.burst(x, y, ['#ffe2a1', '#ffba60'], 10, { spd: 16, up: 36, grav: -16, life: 1.1 });
      V.float(x, y, T.gone, '#ffe2a1', { dy: -22, life: 2.4, slow: true });
      A('swoosh');
    }
  },

  cut: function (e, c) {
    var sg = document.getElementById('s-game'); if (!sg) return;
    var el = document.getElementById('shadecut'); if (!el) { el = document.createElement('div'); el.id = 'shadecut'; el.setAttribute('aria-live', 'polite'); sg.appendChild(el); }
    var C = DS.CLASSES[e.cls], lw = c && c.lw ? c.lw : '';
    el.innerHTML = '<small>' + esc((e.auto ? '자동 · ' : '') + '추모등' + (C ? ' · ' + C.name : '')) + '</small><b>' + esc(e.n) + '</b>' + (lw ? '<em>「' + esc(lw) + '」</em>' : '');
    el.classList.remove('on'); void el.offsetWidth; el.classList.add('on');
    clearTimeout(el._t); el._t = setTimeout(function () { el.classList.remove('on'); }, 2200);
  },
  off: function () { pickOff(); var el = document.getElementById('shadecut'); if (el) el.classList.remove('on'); },
  why: function () { var g = G(); return why(g && g.sim); },
  open: function () { var b = document.querySelector('#acts .act.shade'); if (b) pickOpen(b); return !!document.getElementById('shadepick'); },      // 시험용
  call: function (i) { return call(i || 0); }
};
})();






var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';


DS.FIELD = {
  on: true,                      // false = 저절로 일어나는 기습·보스를 모두 끈다 (DS.fieldForce 는 된다)
  webdriver: false,              // true = 자동 브라우저(Playwright)에서도 저절로 (기본은 기존 시험이 흔들리지 않게 끈다)
  minScn: 2,                     // 이 시나리오를 깬 뒤부터 (첫 들판은 배우는 곳)
  ambush: {
    perMin: 0.3,                 // 들판 1분마다 일어날 확률 (걸리면 싸움이 없는 첫 순간에)
    grace: 30,                   // 지역에 들어선 뒤 이 초(게임 시간)는 조용하다
    cd: 150,                     // 한 번 끝난 뒤 다음까지 적어도 이 초
    hpMin: 0.5,                  // 부대 평균 체력이 이보다 낮으면 미룬다 (방금 싸운 부대를 덮치지 않는다)
    perAlly: 0.5,                // 첫 물결의 수 = 살아 있는 우리 유닛(가주+가문원) × 이 값 × 세기
    size: [3, 9], max: 10, grow: 1,    // 물결 하나의 수 (최소·최대), 상한, 다음 물결마다 +grow (2.2.2: 7·8 → 9·10 — 열 넘는 부대에도 사방에서 몰려온다)
    waves3: 6,                   // 우리 유닛이 이만큼 이상이고 레벨이 밀리지 않으면 세 물결 (아니면 둘) — 2.2.8: 물결을 나누지 않는다. 그 물결들을 모두 더한 수가 한꺼번에 (oneGo)
    oneGo: true,                 // 2.2.8: 1차 · 2차 물결 없이 한 번에 몰려온다 (수는 물결을 모두 더한 것 그대로)
    spread: 4,                   // 2.2.8: 한꺼번에 올 때 몰려오는 곳 하나에 이만큼씩 (셋 ~ 여섯 곳)
    ring: [6, 9],                // 부대 선두에서 몇 칸 떨어진 곳에서 몰려오는가 (걸어서 닿는 땅)
    gap: 30, rest: 0.25, pre: 0.9,     // 다음 물결: 앞 물결이 rest(25%) 아래로 줄었거나 gap 초가 지나면, pre 초 예고 뒤 (겹쳐 몰려오면 법사가 쓰러졌다)
    first: 0.8,                  // 경보 뒤 첫 물결까지 (실제로는 느려지는 동안)
    lvl: 1, dL: -1, atk: 0.85,   // 적 레벨 = 부대 평균 + dL ± lvl (그 지역 L 범위 안으로) · 공격 배율 (사방에서 한꺼번에 때리니 하나하나는 조금 무르게)
    mobExp: 1,                   // 기습한 적 하나의 경험치 배율 (1 = 보통 들판 적과 같다)
    gold: 0.5, exp: 0.4,         // 다 물리치면: 그 무리가 준 골드·경험치에 이 배율만큼 더 (보너스)
    drop: 1.5, bonusDrop: 3,     // 기습한 적의 드랍 배율 · 마지막 보너스 한 번의 드랍 배율
    merit: 3,                    // 싸우는 가문마다 가문 공훈 (× 2 — 2.2.0: 가솔이 없어 두 몫)
    fade: 4, life: 150,          // 남은 적이 모두 진정한 채 fade 초 → 흩어진다 · 기습 전체 상한
    slow: 0.35, slowMs: 800      // 경보 때 세상이 slow 배로 slowMs(실제 시간) 동안 느려진다 (움직임 줄이기면 없음)
  },
  boss: {
    kills: [40, 70],             // 이번 방문에서 이만큼 쓰러뜨리면 나올 수 있다 (사이에서 굴림)
    perMin: 0.5,                 // 그 뒤 1분마다 나올 확률 (걸리면 싸움이 없고 부대 체력이 hpMin 이상인 첫 순간에)
    hpMin: 0.7,
    dL: 4, dP: 2,                // 레벨 = max(지역 최고 레벨 + dL, 부대 평균 + dP)
    diff: 1,                     // 시나리오 보스와 같은 난이도 계수 (들판 적은 0.72) — 지역마다 FIELD_BOSS[z].k 를 더 곱한다 (시나리오 DS.TUNE 처럼 뒤로 갈수록 세게)
    mul: { hp: 2.5, atk: 2, def: 1.08 },      // 시나리오 보스 배율(BOSSES.mul) 위에 더 — 혼자서 아홉을 상대하니 공격이 세다 (봇 시험: 지역 최고 레벨 부대가 열에 일곱 남짓 이긴다)
    escort: 2,                   // 곁을 지키는 그 지역 몹
    dist: [9, 11],               // 선두에서 몇 칸 떨어져 나타나는가 (보스는 12칸 넘게 떨어지면 진정한다)
    expMul: 1.5, goldMul: 2,     // 쓰러뜨렸을 때 경험치·골드 (보스 기본 ×8·×6 위에)
    grade: 4, drops: 1,          // 높은 굴림 유니크 하나 보장 (2.1.1: 둘째 유니크는 뺐다 — 귀하게)
    merit: 20,                   // 싸우는 가문마다 가문 공훈 (× 2) — 정예 현상금과 같은 무게
    idle: 40, life: 300,         // 맞선 뒤 이 초 동안 아무도 때리지 않으면 / 나타난 지 이 초가 넘고 진정해 있으면 물러간다
    meet: 11, wait: 420,         // 2.14.0: 보스는 제 터(play.js 의 'den')에서 기다린다. 선두가 meet 칸 안에 오면 카드가 뜬다. wait 초 동안 아무도 오지 않으면 물러간다
    cd: 240,                     // 한 번 끝난 뒤 다음까지
    fleeGold: 0.03, fleeCap: 60, // 물러날 때 잃는 골드: 가진 것의 3%, 단마다 60 까지
    botGap: 0                    // 봇: 부대 평균이 지역 최고 레벨 - botGap 이상이면 맞선다, 아니면 물러난다
  }
};

DS.FIELD_BOSS = {
  dawn: { name: '늑대왕 외눈', title: '늑대골 등불을 베어 문 늑대',   like: 'wolf',       k: 0.85, sprite: 'b_beast',   pal: 'stone',    skills: ['b_charge', 'b_pounce', 'b_howl'],
            say: '(한쪽 눈으로 오래 본다. 그 눈에 불이 붙어 있다.)', last: '(들판 끝을 향해 운다. 어린 늑대가 받아 운다.)' },
  windy: { name: '증기 황소', title: '첫 기차의 날에서 떨어진 황소',     like: 'orc',        k: 1.1, sprite: 'b_brute',   pal: 'hunter',   skills: ['b_quake', 'b_boulder', 'e_smash'],
            say: '(콧김이 하얗게 솟는다. 달릴 철길이 없어 화가 났다.)', last: '(김이 빠진다. 천천히 무릎을 접는다.)' },
  stone: { name: '왕릉 돌장군', title: '마루네 왕릉을 잃어버린 장군', like: 'golem',   k: 1.0, mul: { hp: 3.0, atk: 1.3, def: 1.0, res: 1.3 }, sprite: 'b_brute',   pal: 'stone',    skills: ['b_boulder', 'b_quake', 'b_harden'],
            say: '(돌 눈이 붉게 켜진다. 지킬 왕릉이 안 보인다.)', last: '(돌 눈의 불이 천천히 꺼진다. 두 손을 다시 모은다.)' },
  coast: { name: '물기둥 기차뱀', title: '막차를 못 따라가 물로 온 급행',       like: 'lizard',     k: 1.3, sprite: 'b_serpent', pal: 'reaper',   skills: ['b_tide', 'b_venom', 'e_smash'],
            say: '(물기둥 속에서 기적이 운다. 서지 않는 열차다.)', last: '(긴 몸이 물속으로 미끄러져 들어간다.)' },
  isle: { name: '이끼 돌등대', title: '통통배를 기다리다 걸어 나온 등대',   like: 'golem',      k: 1.1, mul: { hp: 3.0, atk: 1.3, def: 1.0, res: 1.3 }, sprite: 'b_brute',   pal: 'jade',     skills: ['b_quake', 'b_boulder', 'e_smash'],
            say: '배가 안 온다. 그래서 내가 간다.', last: '불은… 켜 두고 가라.' },
  desert: { name: '붉은 채굴기', title: '한빛탑의 뿌리를 캐던 앞날의 기계',   like: 'scorpion',   k: 1.25, sprite: 'b_beast',   pal: 'manti',    skills: ['b_spikes', 'b_charge', 'b_pounce'],
            say: '(모래가 솟는다. 집게와 톱니가 먼저 나온다.)', last: '(톱니를 모래에 박은 채 멈춘다.)' },
  mire: { name: '검은물', title: '가로등 불을 다 마신 어스름',         like: 'ghost',      k: 1.1, mul: { hp: 3.0, atk: 1.3, def: 1.2, res: 1.1 }, sprite: 'b_brute',   pal: 'specter',  skills: ['b_dark', 'b_scythe', 'e_drain'],
            say: '여기 불 들어온 데는 다 내 자리다.', last: '아… 밝구나.' },
  spire: { name: '막차 그늘', title: '아무도 안 내리는 막차',       like: 'demon',      k: 1.1, sprite: 'b_demon',   pal: 'mephisto', skills: ['b_cross', 'b_dark', 'e_smash'],
            say: '소제동행 막차다. 손님은 네놈 하나다.', last: '종점이다… 내려라…' },
  ash: { name: '석탄 거인', title: '앗민의 기차에서 떨어진 덩치',      like: 'salamander', k: 1.3, sprite: 'b_lord',    pal: 'lava',     skills: ['b_erupt', 'b_quake', 'b_breath'],
            say: '재 위에 발자국을 남긴 자, 누구냐.', last: '불씨는… 남는다.' },
  end: { name: '재날개', title: '길을 태운 재에서 일어난 용', like: 'demon',      k: 1.6, sprite: 'b_dragon',  pal: 'plague',   skills: ['b_meteor', 'b_breath', 'b_dark'],
            say: '(날갯짓 한 번에 재가 하늘을 덮는다.)', last: '(마지막 연기가 바람에 흩어진다.)' },
  beyond: { name: '흰갈기', title: '한빛탑 쪽을 등지고 선 파수꾼', like: 'iceGolem',   k: 2.2, mul: { hp: 3.2, atk: 1.35, def: 1.1, res: 1.3 }, sprite: 'b_beast', pal: 'specter', skills: ['b_frost', 'b_pounce', 'b_howl'],
            say: '(송신탑에 빨간 불이 켜질 때마다 흰갈기가 한 발씩 다가온다.)', last: '(눈보라가 멎자 능선 너머로 붉은 등불이 줄지어 켜진다.)' },
  starfall: { name: '별 먹는 것', title: '천마신교의 산을 지키는 용',   like: 'demon',      k: 2.8, sprite: 'b_dragon', pal: 'mephisto', skills: ['b_meteor', 'b_dark', 'b_cross'],
            say: '(전각 너머로 별이 하나씩 사라진다. 검은 용이 입을 벌린다.)', last: '(삼켰던 별이 하나씩 도로 떠오른다.)' }
};

DS.FIELD_SAY = {
  amb:      ['기습이다, 방패 올려!', '등을 맞대라!', '사방에서 온다!', '인사도 없이 왔다!', '흩어지지 마라!', '깃발 아래로 모여라!'],
  ambMerc:  ['어디서 이렇게 나와!', '숨 돌릴 틈도 없군', '밤을 새우겠군!', '살아서 밥 먹자!', '이건 못 들은 얘긴데!'],
  wave:     ['또 온다!', '다음 무리다!', '꺾이지 마라, 무릎도!', '한 번만 더!'],
  ambWin:   ['다 물리쳤다', '숨 돌려라', '…다들 살아 있나?', '한 사람씩 대답해라'],
  boss:     ['저건… 급이 다르다', '느낌이 안 좋다', '도망도 전술이다. 책에 나온다'],
  fight:    ['맞선다! 깃발을 세워라!', '선대가 보고 있다!', '열 가문의 이름으로!'],
  bossWin:  ['쓰러졌다… 정말로?', '이 들판 주인이 바뀌었다', '단톡방에 자랑해야겠다'],
  flee:     ['물러나라! 뒤를 보지 마라!', '살아야 다음이 있다', '짐은 버려도 된다, 사람은 안 된다!']
};
DS.fieldStats = { ft: 0, cmdDie: 0, mercDie: 0, due: 0, amb: 0, ambWin: 0, ambFade: 0, ambMobs: 0, boss: 0, bossWin: 0, bossFlee: 0, bossLeave: 0, bossFight: 0 };

var F_ = DS.FIELD, A_ = F_.ambush, B_ = F_.boss;
function key(z) { return 'fb_' + z; }


var BMUL = { hp: 3.6, atk: 1.2, def: 1.3, res: 1.5 };
for (var zid in DS.FIELD_BOSS) {
  var D = DS.FIELD_BOSS[zid];
  if (DS.BOSSES && DS.ENEMIES && DS.ENEMIES[D.like]) DS.BOSSES[key(zid)] = { name: D.name, title: D.title, like: D.like, sprite: D.sprite, pal: D.pal, mul: D.mul || BMUL, skills: D.skills.slice(), guard: 0, field: zid };
  if (DS.LORE) { DS.LORE.boss = DS.LORE.boss || {}; DS.LORE.boss[key(zid)] = { say: D.say, last: D.last }; }
}

function dist(a, b) { return Math.abs(a.x - b.x) + Math.abs(a.y - b.y); }
function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
function nowMs() { return typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now(); }
function pick(a, r) { return a[Math.floor((r || Math.random)() * a.length)]; }
function lead(sim) { var l = sim.byId[sim.leader]; if (l && !l.dead) return l; var c = sim.cmds(); return c[0] || null; }
function allies(sim) { return sim.units.filter(function (u) { return !u.dead && u.side === 'ally' && (u.role === 'cmd' || u.role === 'merc'); }); }
function hpAvg(sim) { var a = allies(sim), s = 0; a.forEach(function (u) { s += u.hp / (u.mhp || 1); }); return a.length ? s / a.length : 0; }
function partyL(F) { return DS.partyL ? DS.partyL(F.save) : 1; }
function zoneMob(Z, L, r) {      // world.js 의 무리와 같은 고르기: 레벨이 높을수록 목록의 뒤쪽
  var f = clamp((L - Z.L[0]) / Math.max(1, Z.L[1] - Z.L[0]), 0, 1), n = Z.mobs.length;
  return Z.mobs[clamp(Math.round(f * (n - 1) + (r() * 2.4 - 1.2)), 0, n - 1)];
}

function ring(sim, u, r0, r1) {
  var list = sim.flood(u, 60, 1), w = sim.w, out = [];
  for (var i = 0; i < list.length; i++) { var j = list[i], x = j % w, y = (j - x) / w, d = Math.abs(x - u.x) + Math.abs(y - u.y); if (d >= r0 && d <= r1 && !sim.occ[j] && sim.kind[j] !== 'lava') out.push({ x: x, y: y }); }
  return out;
}

function centers(tiles, k, r) {
  if (!tiles.length) return [];
  var out = [tiles[Math.floor(r() * tiles.length)]];
  while (out.length < k) {
    var best = null, bd = -1;
    tiles.forEach(function (t) { var d = 1e9; out.forEach(function (c) { d = Math.min(d, dist(t, c)); }); d += r() * 2; if (d > bd) { bd = d; best = t; } });
    if (!best || bd < 3) break; out.push(best);
  }
  return out;
}



DS.fieldEnter = function (sim, z, save, o) {
  o = o || {};
  if (!sim || sim.mode !== 'zone' || !z || z.town || !DS.ZONES[z.id] || !DS.ZONES[z.id].mobs) { if (sim) sim.fld = null; return null; }
  var r = DS.rng(((sim.seed0 || 7) * 131 + 17) % 2147483646 + 1);
  var F = sim.fld = { zone: z.id, def: DS.ZONES[z.id], save: save, bot: !!o.bot, rnd: o.bot ? r : Math.random, t: 0, kills: 0, n: 0,
    ambNext: A_.grace, bossNext: 0, killGoal: 0, amb: null, boss: null, slowUntil: 0, ambDue: false, bossDue: false };
  F.killGoal = B_.kills[0] + Math.floor(F.rnd() * (B_.kills[1] - B_.kills[0] + 1));
  if (z.id === 'starfall' && !F.bot && DS.skyField) DS.skyField.enter(sim, save);
  return F;
};

DS.fieldAuto = function (F) {
  var G = DS.G, s = F.save;
  if (!F_.on || !s) return false;
  if (!F.bot) {
    if (!G || G.quiet || G.ending || G.scn || (G.sim && G.sim.fld !== F)) return false;
    if (!F_.webdriver && typeof navigator !== 'undefined' && navigator.webdriver) return false;
  }
  if (s.opt && s.opt.fev === false) return false;
  if (!(s.cleared && (s.cleared[F_.minScn] || Object.keys(s.cleared).filter(function (k) { return s.cleared[k]; }).length >= F_.minScn))) return false;      // 2.14.0: 2번을 건너뛰어도 두 판을 끝냈으면
  if (DS.egPassOn && DS.egPassOn(s)) return false;
  return true;
};


function ambStart(sim, F) {
  var u = lead(sim); if (!u) return null;
  var Z = F.def, pl = partyL(F), r = F.rnd, al = allies(sim).length;
  var L = clamp(Math.round(pl + A_.dL + (r() * 2 - 1) * A_.lvl), Z.L[0], Z.L[1]);
  var str = clamp(1 + (pl - L) * 0.05, 0.6, 1.35);
  var s0 = clamp(Math.round(al * A_.perAlly * str), A_.size[0], A_.size[1]), W = al >= A_.waves3 && pl >= L ? 3 : 2, sizes = [];
  for (var i = 0; i < W; i++) sizes.push(Math.min(A_.max, s0 + i * A_.grow));
  if (A_.oneGo) { sizes = [sizes.reduce(function (a, b) { return a + b; }, 0)]; W = 1; }      // 2.2.8: 한 번에 모두
  F.n++;
  var A = F.amb = { id: 'fa' + F.n, L: L, sizes: sizes, w: 0, at: sim.t + A_.first, units: [], cur: [], t0: sim.t, kg: 0, ke: 0, dead: 0, calmT: null, x: u.x, y: u.y };
  DS.fieldStats.amb++;
  sim.emit({ t: 'fAmb', k: 'start', waves: W, n: sizes.reduce(function (a, b) { return a + b; }, 0), L: L });
  return A;
}
function ambWave(sim, F, A) {
  var u = lead(sim); if (!u) return;
  var n = A.sizes[A.w], r = F.rnd, tiles = ring(sim, u, A_.ring[0], A_.ring[1]);
  if (tiles.length < 3) tiles = ring(sim, u, 3, 12);
  var nc = A.w === 0 ? (A_.oneGo ? clamp(Math.ceil(n / (A_.spread || 4)), 3, 6) : 3) : 2, cs = centers(tiles, nc, r), made = [], used = {};
  if (!cs.length) cs = [{ x: u.x, y: u.y }];
  if (tiles.length < n) { var more = ring(sim, u, 3, 13); more.forEach(function (t) { if (!tiles.some(function (q) { return q.x === t.x && q.y === t.y; })) tiles.push(t); }); }
  function spot(c) {      // 2.2.8: 그 몰려오는 곳에 가장 가까운, 아직 아무도 서지 않은 걸어서 닿는 칸 (한꺼번에 와도 겹치거나 막힌 땅에 서지 않게)
    var best = null, bd = 1e9;
    for (var j = 0; j < tiles.length; j++) { var t = tiles[j], k = t.y * sim.w + t.x; if (used[k] || sim.occ[k]) continue; var d = dist(t, c) + r() * 0.5; if (d < bd) { bd = d; best = t; } }
    if (best) used[best.y * sim.w + best.x] = 1;
    return best || c;
  }
  for (var i = 0; i < n; i++) {
    var c = spot(cs[i % cs.length]), spec = sim.mk(zoneMob(F.def, A.L, r), { x: c.x, y: c.y, grp: A.id, L: A.L });
    spec.x = c.x; spec.y = c.y; spec.hx = u.x; spec.hy = u.y;      // 집 = 부대가 있던 자리 (들판 적은 집에서 11칸 넘게 끌려가면 진정한다)
    var m = sim.add(spec); if (!m) continue;
    m.atk = Math.round(m.atk * A_.atk); m.mag = Math.round(m.mag * A_.atk); m.exp = Math.round((m.exp || 0) * A_.mobExp);
    m.fa = A.id; m.aggro = true; m.prov = sim.t + 20; m.busy = 0.25 + r() * 0.5; sim.emit({ t: 'aggro', id: m.id });
    made.push(m); A.units.push(m);
  }
  A.cur = made; A.w++; A.at = null; A.pend = null; sim.combat = true;
  DS.fieldStats.ambMobs += made.length;
  sim.emit({ t: 'fAmb', k: 'wave', w: A.w, of: A.sizes.length, n: made.length });
}
function ambEnd(sim, F, A, ok) {
  F.amb = null; F.ambNext = F.t + A_.cd; F.bossNext = Math.max(F.bossNext, F.t + 30);      // 기습 바로 뒤에 보스가 겹쳐 오지 않게
  if (!ok) {
    A.units.forEach(function (m) { if (!m.dead) sim.flee(m); });
    DS.fieldStats.ambFade++;
    sim.emit({ t: 'fAmb', k: 'fade' });
    return;
  }
  var u = lead(sim) || A, gold = Math.round(A.kg * A_.gold), exp = Math.round(A.ke * A_.exp), merit = houseMerit(F, A_.merit);
  DS.fieldStats.ambWin++;
  if (gold || exp) sim.emit({ t: 'reward', exp: exp, gold: gold, L: A.L, x: u.x, y: u.y, type: 'amb', fa: 1, zone: F.zone });      // 엔진의 처치 보상과 같은 길 (골드·경험치·승급·드랍 한 번)
  sim.emit({ t: 'fAmb', k: 'end', gold: gold, exp: exp, kills: A.dead, merit: merit });
}
function ambStep(sim, F, A) {
  if (A.at != null) { if (sim.t >= A.at) ambWave(sim, F, A); return; }
  var alive = A.cur.filter(function (m) { return !m.dead; }).length, all = A.units.filter(function (m) { return !m.dead; });
  if (A.w < A.sizes.length) {
    if (A.pend == null && (alive <= Math.floor(A.sizes[A.w - 1] * A_.rest) || sim.t - A.t0 > A_.gap * A.w + A_.first)) { A.pend = sim.t + A_.pre; sim.emit({ t: 'fAmb', k: 'warn', w: A.w + 1 }); }
    if (A.pend != null && sim.t >= A.pend) ambWave(sim, F, A);
    return;
  }
  if (!all.length) { ambEnd(sim, F, A, A.dead > 0); return; }
  var calm = all.every(function (m) { return !m.aggro; });
  if (calm) { if (A.calmT == null) A.calmT = sim.t; } else A.calmT = null;
  if ((A.calmT != null && sim.t - A.calmT > A_.fade) || sim.t - A.t0 > A_.life) ambEnd(sim, F, A, false);
}


function bossSpawn(sim, F) {
  var D = DS.FIELD_BOSS[F.zone], u = lead(sim); if (!D || !u || !DS.BOSSES[key(F.zone)]) return null;
  var Z = F.def, pl = partyL(F), r = F.rnd, L = Math.min(Math.max(100, Z.L[1] + B_.dL), Math.max(Z.L[1] + B_.dL, pl + B_.dP));      // 5.3.0: 지도 밖은 100 을 넘는다
  var tiles = ring(sim, u, B_.dist[0], B_.dist[1]), en = sim.units.filter(function (e) { return !e.dead && e.side === 'enemy'; });
  var quiet = tiles.filter(function (t) { return sim.pass('foot', t.x, t.y) && !en.some(function (e) { return dist(e, t) <= 3; }); });
  var at = quiet.length ? quiet[Math.floor(r() * quiet.length)] : tiles.length ? tiles[Math.floor(r() * tiles.length)] : null;
  var den = !F.bot && DS.fieldDen ? DS.fieldDen(sim, F) : null; if (den) at = den;      // 2.14.0: 정해진 터에 나타난다 (봇은 예전처럼 곁에)
  if (!at) return null;
  F.n++;
  var grp = 'fb' + F.n, spec = DS.enemySpec(D.like, L, { boss: key(F.zone), diff: B_.diff * (D.k || 1), x: at.x, y: at.y, grp: grp, zone: F.zone, save: F.save });
  spec.hp = spec.mhp = Math.round(spec.hp * B_.mul.hp); spec.atk = Math.round(spec.atk * B_.mul.atk); spec.mag = Math.round(spec.mag * B_.mul.atk);
  spec.def = Math.round(spec.def * B_.mul.def); spec.res = Math.round(spec.res * B_.mul.def);
  spec.exp = Math.round(spec.exp * B_.expMul); spec.gold = Math.round(spec.gold * B_.goldMul);
  spec.hx = at.x; spec.hy = at.y; spec.fb = 1;
  var b = sim.add(spec); if (!b) return null;
  b.skipT = 1e9;      // 자동 사냥은 맞서기로 정할 때까지 이 보스를 고르지 않는다
  var esc = [];
  for (var i = 0; i < B_.escort; i++) {
    var es = sim.mk(zoneMob(Z, Z.L[1], r), { x: at.x, y: at.y, grp: grp, L: Z.L[1] });
    es.x = at.x; es.y = at.y; es.hx = at.x; es.hy = at.y;
    var e = sim.add(es); if (e) { e.fb = 2; e.skipT = 1e9; esc.push(e); }
  }
  var B = F.boss = { u: b, esc: esc, t0: sim.t, ask: true, fight: false, L: L, hp0: b.hp, hurtT: sim.t, def: D };
  DS.fieldStats.boss++;
  if (den && dist(u, at) > B_.meet) { B.far = true; B.den = den.poi; sim.emit({ t: 'fBoss', k: 'far', id: b.id, L: L, x: at.x, y: at.y, lx: u.x, ly: u.y }); return B; }      // 2.14.0: 멀리 터에서 기다린다 (카드는 가까이 갔을 때)
  sim.emit({ t: 'fBoss', k: 'in', id: b.id, L: L, pl: pl, esc: esc.length });
  return B;
}
DS.fieldFight = function (sim) {
  var F = sim && sim.fld, B = F && F.boss; if (!B || B.u.dead) return false;
  B.ask = false; B.fight = true; B.hurtT = sim.t;
  [B.u].concat(B.esc).forEach(function (e) { if (!e.dead) { e.skipT = 0; e.calmT = 0; } });
  if (!B.u.dead) { sim.rouse(B.u); B.u.prov = sim.t + 15; }
  DS.fieldStats.bossFight++;
  sim.emit({ t: 'fBoss', k: 'fight', id: B.u.id });
  return true;
};

DS.fieldSafeSpot = function (sim) {
  var F = sim && sim.fld; if (!F) return null;
  var z = DS.buildZone(F.zone), to = F.save && F.save.town && DS.routeExit ? DS.routeExit(F.zone, F.save.town) : null;
  var ex = z.pois.filter(function (p) { return p.t === 'exit' && p.to === to; })[0] || z.pois.filter(function (p) { return p.t === 'exit'; })[0];
  return ex ? { x: ex.inx, y: ex.iny, poi: ex } : null;
};

DS.fieldFlee = function (sim) {
  var F = sim && sim.fld, B = F && F.boss; if (!B) return null;
  var sv = F.save, tier = DS.partyTier ? DS.partyTier(sv) : 1, lost = Math.max(0, Math.min(Math.round((sv.gold || 0) * B_.fleeGold), B_.fleeCap * tier));
  sv.gold = Math.max(0, (sv.gold || 0) - lost);
  [B.u].concat(B.esc).forEach(function (e) { if (!e.dead) sim.flee(e); });
  calmAll(sim, 15);
  F.boss = null; F.bossNext = F.t + B_.cd; F.kills = 0; F.ambNext = Math.max(F.ambNext, F.t + 60);
  DS.fieldStats.bossFlee++;
  var spot = DS.fieldSafeSpot(sim);
  sim.emit({ t: 'fBoss', k: 'flee', lost: lost, name: B.def.name, x: spot && spot.x, y: spot && spot.y });
  return { lost: lost, spot: spot, name: B.def.name };
};
DS.fieldCalm = calmAll;
function calmAll(sim, s) {
  sim.units.forEach(function (e) { if (!e.dead && e.side === 'enemy' && e.aggro) { e.aggro = false; e.calmT = sim.t + s; e.stuck = 0; sim.emit({ t: 'calm', id: e.id }); } });
  if (sim.tele.length) { sim.tele = sim.tele.filter(function (T) { if (T.u.side === 'enemy') { T.u.casting = null; sim.emit({ t: 'castEnd', tid: T.id, cancel: true }); return false; } return true; }); sim.reDanger(); }
  sim.combat = false; sim.lastHit = sim.t;
}

DS.fieldTeleport = function (sim, x, y) {
  var us = allies(sim).concat(sim.units.filter(function (u) { return !u.dead && u.side === 'ally' && u.role === 'summon'; }));
  us.forEach(function (u) { if (sim.occ[u.y * sim.w + u.x] === u) sim.occ[u.y * sim.w + u.x] = null; });
  us.forEach(function (u) {
    var p = sim.freeNear(x, y, u.mt, 8) || sim.freeNear(x, y, 'foot', 12) || { x: u.x, y: u.y };
    u.x = p.x; u.y = p.y; sim.occ[p.y * sim.w + p.x] = u; u.order = null; u.trail = null; u.holdT = 0; u.busy = 0.2;
    sim.emit({ t: 'move', id: u.id, x: p.x, y: p.y, dur: 0.01 });
  });
};
function bossLeave(sim, F, B) {
  [B.u].concat(B.esc).forEach(function (e) { if (!e.dead && (e === B.u || !e.aggro)) sim.flee(e); });
  F.boss = null; F.bossNext = F.t + B_.cd; F.kills = 0; F.ambNext = Math.max(F.ambNext, F.t + 60);
  DS.fieldStats.bossLeave++;
  sim.emit({ t: 'fBoss', k: 'leave', name: B.def.name });
}
function rosterCats(sv) {
  if (DS.rosterCats) return DS.rosterCats(sv);      // loot.js: 주 계열이 두 배로 잦은 목록
  var o = [];
  DS.charList(sv).forEach(function (c) { var G = DS.CLS_GEAR && DS.CLS_GEAR[c.cls]; if (G) G.w.concat(G.a).forEach(function (k) { if (o.indexOf(k) < 0) o.push(k); }); });
  return o;
}
function giveGear(sv, id, at) {      // loot.js 의 putGear 와 같게: 가방에 넣고, 내력(얻은 해·곳)을 남긴다
  var g = DS.gear && DS.gear(id); if (!g) return null;
  sv.gear = sv.gear || {}; sv.gear[id] = (sv.gear[id] || 0) + 1;
  if (g.grade >= 4) {
    if (!sv.gh || typeof sv.gh !== 'object' || Array.isArray(sv.gh)) sv.gh = {};
    if (!Object.prototype.hasOwnProperty.call(sv.gh, id)) { var r = { h: [], at: String(at || '').slice(0, 24), w: 1 }; try { var y = DS.calNow ? DS.calNow(sv).yr : null; if (y != null) r.y = y; } catch (x) {} sv.gh[id] = r; }
  }
  return { kind: 'gear', id: id, n: 1, grade: g.grade, name: g.name, boss: 1 };
}
function houseMerit(F, per) {
  var sv = F.save, n = 0;
  if (!DS.hAdd || !per) return 0;
  sv.party.forEach(function (id) { var hc = sv.chars[id]; if (!hc || hc.down || hc.vac) return; var p = per * 2; DS.hAdd(sv, hc, p); n += p; });
  return n;
}
function bossDown(sim, F, v) {
  var B = F.boss, sv = F.save, out = [];
  F.boss = null; F.bossNext = F.t + B_.cd; F.kills = 0; F.ambNext = Math.max(F.ambNext, F.t + 60);
  F.killGoal = B_.kills[0] + Math.floor(F.rnd() * (B_.kills[1] - B_.kills[0] + 1));
  if (DS.rollGear && sv) {
    var cats = rosterCats(sv);
    for (var i = 0; i < B_.drops; i++) { if (F.rnd() >= (DS.DROP ? DS.DROP.gear : 1)) continue; var d = giveGear(sv, DS.rollGear({ L: v.L, type: B.def.like, boss: true, cats: cats, grade: i === 0 ? B_.grade : 3, zone: F.zone, save: sv }, F.rnd), B.def.name); if (d) out.push(d); }
    if (!out.length && DS.rollItem) { var it = DS.rollItem(sv, F.zone, F.rnd, 2); if (it) out.push(it); }      // 6.0.4: 장비가 안 나온 날에도 빈손은 아니다

    var bk = key(F.zone), lg = DS.uniqFrom ? DS.uniqFrom(bk) : null, got = sv.lootGot && typeof sv.lootGot === 'object' ? sv.lootGot[bk] : 0;
    if (lg && DS.DROP && F.rnd() < DS.DROP.mul * (got ? DS.DROP.own[1] * DS.DROP.gear : DS.DROP.own[0])) {
      if (!sv.lootGot || typeof sv.lootGot !== 'object') sv.lootGot = {};
      sv.lootGot[bk] = 1; var d2 = giveGear(sv, lg, B.def.name); if (d2) out.push(d2);
    }
  }
  var merit = houseMerit(F, B_.merit);
  DS.fieldStats.bossWin++;
  sim.emit({ t: 'fBoss', k: 'down', id: v.id, name: B.def.name, x: v.x, y: v.y, drops: out, merit: merit, gold: v.gold, exp: v.exp });
}
function bossStep(sim, F, B) {
  var b = B.u;
  if (b.dead) { F.boss = null; return; }      // (flee 로 사라졌다 — 쓰러짐은 kill 이 먼저 다룬다)
  if (b.hp < B.hp0) B.hurtT = sim.t; B.hp0 = b.hp;
  if (b.aggro) B.hurtT = Math.max(B.hurtT, sim.lastHit || 0);
  if (B.far) {      // 2.14.0: 터에서 기다리는 중: 건드리지 않으면 가만히 있다. 선두가 가까이 오면(또는 맞으면) 그때 맞설지 묻는다
    var l0 = lead(sim), dd = l0 ? dist(l0, b) : 99;
    if (b.aggro || (!F.amb && dd <= B_.meet && (!sim.combat || dd <= 5))) { B.far = false; B.t0 = B.hurtT = sim.t; sim.emit({ t: 'fBoss', k: 'in', id: b.id, L: B.L, pl: partyL(F), esc: B.esc.length }); }
    else if (sim.t - B.t0 > B_.wait) bossLeave(sim, F, B);
    else [b].concat(B.esc).forEach(function (e) { if (!e.dead) e.calmT = sim.t + 1; });
    return;
  }
  if (F.bot && B.ask) {      // 봇: 그 자리에서 정한다 — 지역 최고 레벨 이상이면 맞선다
    if (partyL(F) >= F.def.L[1] - B_.botGap) DS.fieldFight(sim);
    else { var r = DS.fieldFlee(sim); if (r && r.spot) DS.fieldTeleport(sim, r.spot.x, r.spot.y); }
    return;
  }
  if (B.ask) return;
  if (!b.aggro && ((B.fight && sim.t - B.hurtT > B_.idle) || sim.t - B.t0 > B_.life)) bossLeave(sim, F, B);
}


function step(sim, dt) {
  var F = sim.fld; F.t += dt; DS.fieldStats.ft += dt;
  if (sim.sky) {
    DS.skyField.tick(sim);
    if (sim.sky.engaged || sim.sky.approach) return;
  }
  if (F.amb) ambStep(sim, F, F.amb);
  if (F.boss && (!F.amb || F.boss.far)) bossStep(sim, F, F.boss);      // 2.14.0: 기습 중에도 터의 보스는 가만히 기다린다
  if (F.amb || (F.boss && !F.boss.far) || sim.result) return;      // 2.14.0: 보스가 먼 터에서 기다리는 동안에도 기습은 온다

  if (!(F.chk > 0)) {
    F.chk = 1;
    if (!DS.fieldAuto(F)) { F.ambDue = F.bossDue = false; return; }
    if (!F.bossDue && !F.boss && F.kills >= F.killGoal && F.t >= F.bossNext && DS.FIELD_BOSS[F.zone] && F.rnd() < B_.perMin / 60) F.bossDue = true;
    if (!F.ambDue && F.t >= F.ambNext && F.rnd() < A_.perMin / 60) { F.ambDue = true; DS.fieldStats.due++; }
  }
  F.chk -= dt;
  if (sim.combat || !(F.ambDue || F.bossDue) || !lead(sim)) return;
  if (F.bossDue && !F.boss && hpAvg(sim) >= B_.hpMin) { F.bossDue = false; bossSpawn(sim, F); return; }
  if (F.ambDue && !F.amb && !F.bossDue && hpAvg(sim) >= A_.hpMin) { F.ambDue = false; ambStart(sim, F); }
}


function keepSrc(w, orig) {
  var own = Function.prototype.toString.call(w);
  try { Object.defineProperty(w, 'toString', { value: function () { return String(orig) + '\n' + own; }, configurable: true, writable: true }); } catch (x) {}
  return w;
}
var P = DS.Sim && DS.Sim.prototype;
if (P) {
  var tick0 = P.tick;
  P.tick = keepSrc(function (dt) { tick0.call(this, dt); if (this.fld && !this.result) step(this, dt); }, tick0);
  var up0 = P.update;
  P.update = keepSrc(function (dt) { var F = this.fld; if (F && F.slowUntil && nowMs() < F.slowUntil) dt *= A_.slow; return up0.call(this, dt); }, up0);
  var kill0 = P.kill;
  P.kill = function (v, by) {
    var F = this.fld; if (!F || !v || v.dead) return kill0.call(this, v, by);
    var n = this.ev.length; kill0.call(this, v, by);
    if (v.side === 'ally' && (F.amb || F.boss)) { if (v.role === 'cmd') DS.fieldStats.cmdDie++; else if (v.role === 'merc') DS.fieldStats.mercDie++; }      // 기습·보스 중에 쓰러진 우리 사람 (봇 보고용)
    if (this.sky && v.dead) DS.skyField.down(this, v, by);
    if (v.maLord && v.dead) DS.tenPeaks.down(this,v);
    if (v.side !== 'enemy' || v.sky) return;
    if (!v.summoned) F.kills++;
    if (v.fa || v.fb) for (var i = n; i < this.ev.length; i++) { var e = this.ev[i]; if (e.t === 'reward') { if (v.fa) e.fa = 1; if (v.fb === 1) e.fb = 1; } }
    var A = F.amb; if (A && v.fa === A.id) { A.kg += v.gold || 0; A.ke += v.exp || 0; A.dead++; }
    if (F.boss && v === F.boss.u) bossDown(this, F, v);
  };
  keepSrc(P.kill, kill0);
}

var rd0 = DS.rollDrop;
if (rd0) DS.rollDrop = function (save, e, rnd) {
  var k = e && e.fa ? (e.type === 'amb' ? A_.bonusDrop : A_.drop) : 1;
  if (k === 1 || !DS.DROP) return rd0.apply(this, arguments);
  var m = DS.DROP.mul; DS.DROP.mul = m * k;
  try { return rd0.apply(this, arguments); } finally { DS.DROP.mul = m; }
};
var bh0 = DS.bountyHit;
if (bh0) DS.bountyHit = function (save, e) { if (e && e.type === 'amb') return []; return bh0.apply(this, arguments); };



DS.fieldForce = function (kind, sim) {
  sim = sim || (DS.G && DS.G.sim);
  if (!sim || sim.mode !== 'zone') return '들판이 아니다';
  if (!sim.fld && DS.G && DS.G.zone) DS.fieldEnter(sim, DS.G.zone, DS.G.save);
  var F = sim.fld; if (!F) return '들판이 아니다';
  if (F.amb || F.boss) return '이미 벌어지고 있다';
  if (kind === 'boss') return bossSpawn(sim, F) ? '' : '보스가 설 자리가 없다';
  return ambStart(sim, F) ? '' : '선두가 없다';
};


var UI = { sim: null, card: null };
function $(s, r) { return (r || document).querySelector(s); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function calm() { return !!(DS.calmFx && DS.calmFx()); }
function A(n) { if (DS.Audio) DS.Audio.sfx(n); }
function host() { return $('#s-game'); }
function el(id, cls) {
  var h = host(); if (!h) return null;
  var e = document.getElementById(id); if (!e) { e = document.createElement('div'); e.id = id; h.appendChild(e); }
  if (cls != null) e.className = cls;
  return e;
}
function lvT(L) { return DS.lvText ? DS.lvText(L) : 'Lv' + L; }
function josa(w, p) { return DS.josa ? DS.josa(w, p) : w; }

function shout(kind, who, delay) {
  var G = DS.G, sv = G && G.save; if (!G || !G.view || !G.view.bark || (sv && sv.opt && sv.opt.bark === false)) return;
  var L = DS.FIELD_SAY[kind]; if (!L || !L.length) return;
  setTimeout(function () {
    var sim = G.sim; if (!sim || !sim.fld) return;
    var us = sim.units.filter(function (u) { return !u.dead && u.side === 'ally' && (who === 'merc' ? u.role === 'merc' : who === 'cmd' ? u.role === 'cmd' : (u.role === 'cmd' || u.role === 'merc')) && G.view.onScreen(u.x, u.y); });
    var notSel = us.filter(function (u) { return u.id !== G.sel; }); if (notSel.length) us = notSel;
    if (!us.length) return;
    G.view.bark(pick(us).id, pick(L), 2.2);
  }, delay || 0);
}
function edge(kind) { var e = el('fedge', ''); if (!e) return; void e.offsetWidth; e.className = 'on ' + (kind || '') + (calm() ? ' calm' : ''); clearTimeout(e._t); e._t = setTimeout(function () { e.className = ''; }, 1100); }
function fban(kind, title, sub, ms) {
  var e = el('fban', ''); if (!e) return;
  e.innerHTML = '<div class="fr"><b>' + esc(title) + '</b>' + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</div>';
  void e.offsetWidth; e.className = 'on ' + kind + (calm() ? ' calm' : '');
  clearTimeout(e._t); e._t = setTimeout(function () { e.className = 'out ' + kind; e._t = setTimeout(function () { e.className = ''; e.innerHTML = ''; }, 320); }, ms || 1500);
}
function dark(on) {      // 화면만 어둡게 — 위·아래 띠(체력 막대·단추)보다 밑에 깐다 (#cv 바로 뒤)
  var e = document.getElementById('fdark'), h = host(), cv = $('#cv');
  if (!e) { if (!on || !h) return; e = document.createElement('div'); e.id = 'fdark'; if (cv && cv.parentNode === h) h.insertBefore(e, cv.nextSibling); else h.appendChild(e); }
  e.classList.toggle('on', !!on);
}
function bossHud(u, on) {
  var G = DS.G, b = $('#boss'); if (!b) return;
  var btn = $('#fbFlee', b);
  if (!on) { if (btn) btn.remove(); b.classList.remove('fbon'); return; }
  if (G.bossId !== u.id) {
    G.bossId = u.id; G.bossTitle = u.title || ''; G.bossTxt = null; G.bcast = null; G.bossHold = 0;
    b.hidden = false; b.classList.remove('casting');
    $('b', b).textContent = u.name; $('em', b).textContent = G.bossTitle;
    if (DS.layoutInsets) DS.layoutInsets();
  }
  if (!btn) {
    btn = document.createElement('button'); btn.id = 'fbFlee'; btn.className = 'fbflee'; btn.type = 'button'; btn.textContent = '물러난다';
    btn.setAttribute('aria-label', '필드 보스에게서 물러난다');
    btn.addEventListener('click', function (ev) { ev.stopPropagation(); flee(); });
    b.appendChild(btn); b.classList.add('fbon');
  }
}
function bsay(t) { var e = $('#bsay'); if (!e || !t) return; e.textContent = t; e.classList.remove('on'); void e.offsetWidth; e.classList.add('on'); clearTimeout(e._t); e._t = setTimeout(function () { e.classList.remove('on'); }, 3200); }
function panTo(u) {
  var G = DS.G, me = G.sim && G.sim.byId[G.sel]; if (!G.view || !me || !u) return;
  G.view.pan = { x: (u.x - me.x) * 16 * 0.75, y: (u.y - me.y) * 16 * 0.75 };
}
function cardOff() {
  var G = DS.G, c = UI.card; UI.card = null;
  if (c && c.isConnected) { c.classList.add('out'); setTimeout(function () { c.remove(); }, 200); }
  if (G) { G.hold = Math.max(0, (G.hold || 0) - 1); if (G.view) G.view.pan = { x: 0, y: 0 }; }
  dark(false);
}
function bossCard(sim, e) {
  var tt = $('#toast'); if (tt) tt.classList.remove('on');      // 떠 있던 토스트가 카드 글을 덮지 않게
  var G = DS.G, F = sim.fld, B = F && F.boss; if (!B) return;
  var u = B.u, D = B.def, sv = G.save, pl = e.pl || partyL(F), gap = B.L - pl, tier = DS.partyTier ? DS.partyTier(sv) : 1;
  var lost = Math.min(Math.round((sv.gold || 0) * B_.fleeGold), B_.fleeCap * tier), hunt = !!sim.hunt;
  var c = document.createElement('div'); c.id = 'fbcard'; c.setAttribute('role', 'alertdialog'); c.setAttribute('aria-label', '필드 보스 ' + D.name);
  c.innerHTML = '<small class="fbk">' + (gap >= 6 ? '매우 위험' : '위험') + ' · 필드 보스</small><em class="fbt">' + esc(D.title) + '</em><b class="fbn">' + esc(D.name) + '</b>' +
    '<p class="fbs"><span>적 <b>' + esc(lvT(B.L)) + '</b></span><span>우리 평균 ' + esc(lvT(pl)) + '</span>' + (B.esc.length ? '<span>호위 ' + B.esc.length + '</span>' : '') + '</p>' +
    '<p class="fbw">쓰러진 가주와 가문원은 돌아오지 못한다.</p>' +
    '<div class="fbb"><button class="btn red" id="fbGo" type="button">맞선다</button><button class="btn" id="fbRun" type="button">물러난다</button></div>' +
    '<p class="fbf">물러나면 들머리로 돌아가고 골드를 ' + (lost > 0 ? lost.toLocaleString() : 0) + ' 잃는다' + (hunt ? '. 전체 자동은 멈춰 기다린다' : '') + '</p>';
  host().appendChild(c); UI.card = c; G.hold = (G.hold || 0) + 1;
  var born = nowMs();
  c.querySelector('#fbGo').addEventListener('click', function () { if (nowMs() - born < 450) return; A('ok'); cardOff(); if (DS.fieldFight(sim)) { shout('fight', 'cmd', 200); if (G.view && !calm()) G.view.shake = Math.max(G.view.shake || 0, 0.25); } });
  c.querySelector('#fbRun').addEventListener('click', function () { if (nowMs() - born < 450) return; cardOff(); flee(); });
}

function flee() {
  var G = DS.G, sim = G && G.sim, F = sim && sim.fld; if (!F || !F.boss || G.ending) return false;
  if (UI.card) cardOff();
  var r = DS.fieldFlee(sim); if (!r) return false;
  var spot = r.spot, why = spot && DS.warpTo ? DS.warpTo(G.zone.id, function (p) { return p === spot.poi; }, false, true) : 'x';
  if (why && spot) DS.fieldTeleport(sim, spot.x, spot.y);
  bossHud(null, false); G.bossId = null; var bb = $('#boss'); if (bb) bb.hidden = true; if (DS.layoutInsets) DS.layoutInsets();
  if (DS.Audio) { A('swoosh'); DS.Audio.bgm(DS.Audio.zoneTrack ? DS.Audio.zoneTrack(G.zone) : 'map'); }
  if (DS.ui) DS.ui.toast('물러났다. ' + josa(r.name, '은는') + ' 안개 속으로 사라졌다' + (r.lost ? '. 짐을 버리느라 골드를 ' + r.lost.toLocaleString() + ' 잃었다' : ''), 3600);
  shout('flee', 'cmd', 500);
  if (DS.ui && DS.ui.persist) DS.ui.persist();
  return true;
}
DS.fieldFleeUI = flee;
function onEv(sim, e) {
  var G = DS.G, F = sim.fld, v = G.view;
  if (e.t === 'fAmb') {
    if (e.k === 'start') {
      var zb = $('#banner'); if (zb) zb.classList.remove('on');      // 들어설 때의 지역 배너가 남아 있으면 걷는다
      edge('amb'); fban('amb', '기습!', '사방에서 몬스터가 쏟아진다', 1600);
      A('warn'); setTimeout(function () { A('slam'); }, 160); if (DS.ui && DS.ui.haptic) DS.ui.haptic(40);
      if (v && !calm()) { v.shake = Math.max(v.shake || 0, 0.55); v.flashC = '#d9442b'; v.flashA = Math.max(v.flashA || 0, 0.1); setTimeout(function () { if (v.flashC === '#d9442b') v.flashC = null; }, 700); F.slowUntil = nowMs() + A_.slowMs; }
      shout('amb', 'cmd', 450); shout('ambMerc', 'merc', 1900);
    } else if (e.k === 'warn') { if (DS.vban) DS.vban('wave', e.w + '번째 무리', '또 몰려온다', 1100); A('warn'); shout('wave', 'any', 300); }
    else if (e.k === 'wave') { if (e.w > 1 && v && !calm()) v.shake = Math.max(v.shake || 0, 0.3); }
    else if (e.k === 'end') {
      setTimeout(function () { fban('win', '기습을 물리쳤다', '처치 ' + e.kills + ' · 보너스 +' + e.gold.toLocaleString() + '골드 · 경험치 +' + Math.round(e.exp * DS.BAL.exp).toLocaleString(), 1900); A('slam'); if (DS.Audio && DS.Audio.duck) DS.Audio.duck(5, 1200); }, 350);
      if (e.merit && DS.ui) setTimeout(function () { if (!UI.card) DS.ui.toast('기습을 버텨 냈다. 싸운 가문 공훈 +' + e.merit, 3000); }, 2300);
      shout('ambWin', 'any', 900);
    } else if (e.k === 'fade') { if (DS.ui) DS.ui.toast('기습한 무리가 흩어졌다', 2400); }
  } else if (e.t === 'fBoss') {
    var u = sim.byId[e.id];
    if (e.k === 'in' && u) {
      var zb2 = $('#banner'); if (zb2) zb2.classList.remove('on');
      dark(true); edge('boss'); fban('boss', u.name, '필드 보스 · ' + (u.title || ''), 2200);
      A('bossIn'); if (DS.Audio) DS.Audio.bgm('boss'); if (DS.Audio && DS.Audio.duck) DS.Audio.duck(4, 1600);
      if (v && !calm()) v.shake = Math.max(v.shake || 0, 0.45);
      panTo(u); bossHud(u, true); bsay(DS.FIELD_BOSS[F.zone] && DS.FIELD_BOSS[F.zone].say);
      shout('boss', 'cmd', 600);
      if ((u.fw > 1 || u.fh > 1) && DS.bigCine && DS.cineMode && DS.cineMode() !== 'off') { var ec = e; G.hold = (G.hold || 0) + 1; setTimeout(function () { G.hold = Math.max(0, (G.hold || 1) - 1); if (!DS.bigCine(u, sim, '필드 보스 · ' + (u.title || ''))) bossCard(sim, ec); else { var w = setInterval(function () { if (!DS.cineBusy || !DS.cineBusy()) { clearInterval(w); if (sim.fld && sim.fld.boss && sim.fld.boss.ask) bossCard(sim, ec); } }, 200); } }, 900); }      // 2.3.0: 큰 필드 보스는 등장 연출 뒤에 카드
      else bossCard(sim, e);
    } else if (e.k === 'far' && u) {      // 2.14.0: 먼 터에 나타났다 (가까이 가면 'in')
      fban('boss', u.name, '필드 보스가 나타났다. ' + (DS.dirWord ? DS.dirWord(e.x - e.lx, e.y - e.ly) + '의 터' : '제 터') + '에서 기다린다', 2800); A('warn');
    } else if (e.k === 'fight') { if (DS.Audio) DS.Audio.bgm('boss'); }
    else if (e.k === 'down') {
      bossHud(null, false);
      setTimeout(function () { fban('win', e.name + ' 격파', '필드 보스를 쓰러뜨렸다 · 전리품 ' + (e.drops || []).length, 2000); A('rare'); if (DS.Audio && DS.Audio.duck) DS.Audio.duck(6, 1600); if (v && !calm()) v.shake = Math.max(v.shake || 0, 0.35); }, 900);
      (e.drops || []).forEach(function (d, i) {
        if (!v) return; var col = (DS.gearCol && DS.gearCol(d.grade)) || '#f6cf57';
        if (v.lootFx && d.kind === 'gear') { try { v.lootFx(e.x, e.y, d.grade, { kind: 'gear', id: d.id, i: i }); } catch (x) {} }
        v.float(e.x, e.y, d.name, col, { dy: -12 - i * 9, life: 2.6, big: true, delay: 0.5 + i * 0.25 });
      });
      var bm = $('#bMenu'); if (bm && e.drops && e.drops.length) bm.classList.add('newdot');
      if (DS.lootCall && e.drops && e.drops.some(function (d) { return d.kind === 'gear'; })) DS.lootCall(e.drops.filter(function (d) { return d.kind === 'gear'; }), { delay: 2300 });      // 2.1.1: 필드 보스의 유니크를 가운데에 크게
      if (DS.ui) setTimeout(function () { DS.ui.toast(e.name + ' 격파. 전리품 ' + (e.drops || []).map(function (d) { return d.name; }).join(', ') + (e.merit ? ' · 싸운 가문 공훈 +' + e.merit : ''), 4200); }, 2800);
      shout('bossWin', 'any', 1500);
    } else if (e.k === 'leave') { bossHud(null, false); if (DS.ui) DS.ui.toast(josa(e.name, '이가') + ' 들판 저편으로 물러갔다', 3000); }
  }
}
DS.fieldFrame = function (now, evs) {
  var G = DS.G, sim = G && G.sim; if (!sim) return;
  if (UI.sim !== sim) {      // 지역이 바뀌었다: 남은 연출을 걷는다
    UI.sim = sim; if (UI.card) cardOff(); dark(false); var fb = $('#fban'); if (fb) { fb.className = ''; fb.innerHTML = ''; }
    var b = $('#boss'); if (b) { var bt = $('#fbFlee', b); if (bt) bt.remove(); b.classList.remove('fbon'); }
  }
  var F = sim.fld; if (!F) return;
  for (var i = 0; i < evs.length; i++) { var e = evs[i]; if (e.t === 'fAmb' || e.t === 'fBoss') { try { onEv(sim, e); } catch (x) { if (DS.loopErr) DS.loopErr(x, 'field:' + e.t); } } }
  var B = F.boss;
  if (UI.card && (!B || !B.ask)) cardOff();
  if (UI.card && (G.hold || 0) < 1) G.hold = 1;      // 카드가 떠 있는 동안 들판은 멈춰 있다 (다른 창이 닫히며 hold 를 내려도)
  if (B && !B.u.dead && !B.far) { bossHud(B.u, true); if (B.u.aggro && DS.Audio) DS.Audio.bgm('boss'); }
};

DS.fieldOptRow = function (o) {
  var on = !o || o.fev !== false;
  return '<div class="row"><div class="tx"><b>들판 습격</b><small>들판에서 가끔 기습과 필드 보스가 나타난다</small></div><button class="btn small' + (on ? ' gold' : '') + '" data-opt="fev">' + (on ? '켬' : '끔') + '</button></div>';
};
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var SK = DS.SKILLS, EN = DS.ENEMIES, BO = DS.BOSSES; if (!SK || !EN || !BO) return;


DS.BIG_HP = { 2: 1.05, 4: 1.12, 8: 1.2 };


var NEW_SK = {

  e_blast:    { name: '자폭', tick: 30, tg: 'self', area: 'r1', side: 'enemy', cast: 1.1, fx: 'fire', ai: 'bomb', cd: 99, eff: [{ t: 'dmg', m: 1.9, type: 'magic' }, { t: 'status', s: 'burn', dur: 6, p: 2 }, { t: 'boom' }] },
  e_ward:     { name: '수호 부적', tick: 40, tg: 'self', fx: 'ward', ai: 'ward', cd: 9, eff: [{ t: 'ward', r: 3, m: 1.0, dur: 10 }] },
  e_drum:     { name: '전투 북', tick: 40, tg: 'self', area: 'all', side: 'ally', fx: 'buffRed', ai: 'buff', cd: 18, eff: [{ t: 'buff', s: 'atk', p: 15, dur: 10 }] },
  e_bulwark:  { name: '방패 세우기', tick: 35, tg: 'self', area: 'adj', side: 'ally', fx: 'guard', ai: 'ward', cd: 11, eff: [{ t: 'buff', s: 'shd', m: 0.9, stat: 'atk', dur: 8 }, { t: 'buff', s: 'shd', m: 1.2, stat: 'atk', dur: 8, to: 'self' }, { t: 'taunt', to: 'foe', r: 2, dur: 4, p: 30 }] },
  e_soak:     { name: '물벼락', tick: 45, rng: [1, 4], tg: 'tile', area: 'r1', cast: 1.2, fx: 'water', cd: 11, mcd: 20, eff: [{ t: 'dmg', m: 0.6, type: 'magic' }, { t: 'status', s: 'wet', dur: 10 }] },
  e_chain:    { name: '사슬 번개', tick: 50, rng: [1, 4], tg: 'enemy', fx: 'thunder', cd: 8, mcd: 14, eff: [{ t: 'dmg', m: 0.95, type: 'magic', vs: 'wet', vx: 1.5 }, { t: 'chain', n: 2, r: 2, m: 0.6, type: 'magic' }] },
  e_burrow:   { name: '땅굴 습격', tick: 50, rng: [2, 6], tg: 'unit', area: 'r1', cast: 1.4, fx: 'quake', ai: 'far', cd: 10, eff: [{ t: 'emerge' }, { t: 'dmg', m: 1.25 }, { t: 'status', s: 'slow', dur: 4 }] },
  e_shadow:   { name: '그림자 걸음', tick: 45, rng: [2, 6], tg: 'unit', cast: 0.8, fx: 'dark', ai: 'far', cd: 9, eff: [{ t: 'emerge' }, { t: 'dmg', m: 1.5, vs: 'low', vx: 1.3 }, { t: 'status', s: 'mark', dur: 6, p: 20 }] },
  e_spit:     { name: '독물 쏘기', tick: 45, rng: [1, 3], tg: 'tile', area: 'single', fx: 'poison', cd: 9, mcd: 12, eff: [{ t: 'dmg', m: 0.8, type: 'magic', stat: 'atk' }, { t: 'status', s: 'poison', dur: 8, p: 3 }, { t: 'hazard', k: 'poison', dur: 5, p: 2 }] },
  e_frostbolt:{ name: '서리 화살', tick: 45, rng: [1, 3], tg: 'enemy', fx: 'frost', cd: 7, mcd: 10, eff: [{ t: 'dmg', m: 1.0, type: 'magic' }, { t: 'status', s: 'slow', dur: 5 }] },
  e_wail:     { name: '울부짖음', tick: 50, tg: 'self', area: 'r2', side: 'enemy', cast: 1.4, fx: 'dark', ai: 'near', near: 2, cd: 12, eff: [{ t: 'dmg', m: 0.85, type: 'magic' }, { t: 'gauge', v: -30 }, { t: 'status', s: 'slow', dur: 4 }] },
  e_firewall: { name: '불길 긋기', tick: 55, tg: 'dir', len: 4, cast: 1.2, fx: 'fire', cd: 12, eff: [{ t: 'dmg', m: 0.9, type: 'magic' }, { t: 'hazard', k: 'fire', dur: 6, p: 3, s: 'burn' }] },
  e_pounce:   { name: '덮치기', tick: 45, rng: [2, 3], tg: 'enemy', leap: true, fx: 'slash', cd: 8, eff: [{ t: 'dmg', m: 1.2 }, { t: 'status', s: 'burn', dur: 4, p: 2 }] },
  b_sumScorp: { name: '새끼 전갈', tick: 50, tg: 'self', fx: 'quake', ai: 'summon', cap: 4, cd: 16, eff: [{ t: 'summon', type: 'scorpion', n: 2 }] },

  e_gore:      { name: '들이받기', tick: 40, tg: 'dir', len: 4, cast: 1.1, dash: true, fx: 'thrust', cd: 9, eff: [{ t: 'dmg', m: 1.3 }, { t: 'knock', n: 1, dir: 'side' }] },
  e_hitrun:    { name: '치고 빠지기', tick: 40, rng: [1, 1], tg: 'enemy', back: 2, fx: 'slash', cd: 5, eff: [{ t: 'dmg', m: 1.25 }] },
  e_gust:      { name: '밀어내는 바람', tick: 40, rng: [1, 3], tg: 'enemy', fx: 'wind', cd: 8, eff: [{ t: 'dmg', m: 0.7, type: 'magic' }, { t: 'knock', n: 2 }, { t: 'gauge', v: -20 }] },
  e_lob:       { name: '바위 던지기', tick: 40, rng: [3, 6], tg: 'unit', area: 'r1', cast: 1.5, fx: 'quake', ai: 'far', cd: 10, eff: [{ t: 'dmg', m: 1.2 }, { t: 'status', s: 'slow', dur: 4 }] },
  e_raise:     { name: '뼈 일으키기', tick: 40, tg: 'self', fx: 'dark', ai: 'summon', cap: 2, cd: 14, eff: [{ t: 'summon', type: 'skeleton', n: 1 }] },
  e_shell:     { name: '껍질에 숨기', tick: 35, tg: 'self', fx: 'guard', ai: 'near', near: 1, cd: 12, eff: [{ t: 'buff', s: 'ctr', p: 70, dur: 6, to: 'self' }, { t: 'buff', s: 'def', p: 30, dur: 6, to: 'self' }] },
  e_harpoon:   { name: '작살 던지기', tick: 40, rng: [2, 5], tg: 'unit', fx: 'hook', ai: 'far', cd: 10, eff: [{ t: 'dmg', m: 0.8 }, { t: 'pull', n: 3 }, { t: 'status', s: 'slow', dur: 3 }] },
  e_spring:    { name: '맑은 샘', tick: 40, tg: 'self', area: 'r3', side: 'ally', fx: 'water', ai: 'ward', cd: 14, eff: [{ t: 'cleanse' }, { t: 'heal', m: 0.5 }], zone: { dur: 6, every: 1.5, k: 'water', to: 'ally', eff: [{ t: 'heal', m: 0.35 }] } },
  e_mirage:    { name: '신기루', tick: 30, tg: 'self', fx: 'wind', ai: 'blink', cd: 8, eff: [{ t: 'blink' }] },
  e_dust:      { name: '모래바람', tick: 40, rng: [1, 3], tg: 'tile', area: 'r1', fx: 'wind', cd: 9, eff: [{ t: 'dmg', m: 0.8, type: 'magic' }, { t: 'buff', s: 'atk', p: -20, dur: 8 }] },
  e_leech:     { name: '피 빨기', tick: 40, rng: [1, 1], tg: 'enemy', fx: 'poison', cd: 7, eff: [{ t: 'dmg', m: 1.0, drain: 1.0 }, { t: 'buff', s: 'def', p: -25, dur: 10 }] },
  e_decoy:     { name: '홀리기', tick: 30, tg: 'self', fx: 'dark', ai: 'near', near: 3, cd: 8, eff: [{ t: 'taunt', to: 'foe', r: 3, dur: 5, p: 45 }] },
  e_glare:     { name: '십자 눈빛', tick: 40, tg: 'unit', area: 'cross', cast: 1.6, fx: 'dark', cd: 12, eff: [{ t: 'dmg', m: 1.0, type: 'magic' }, { t: 'status', s: 'mark', dur: 8, p: 25 }] },
  e_icering:   { name: '얼음 가시', tick: 40, tg: 'self', area: 'ring', r0: 2, side: 'enemy', cast: 1.3, fx: 'frost', cd: 9, eff: [{ t: 'dmg', m: 1.2, type: 'magic' }, { t: 'status', s: 'slow', dur: 5 }, { t: 'hazard', k: 'frost', dur: 5, p: 2, s: 'slow', every: 2 }] },
  e_shove:     { name: '휩쓸기', tick: 40, tg: 'self', area: 'adj', side: 'enemy', cast: 1.0, fx: 'quake', ai: 'near', near: 1, cd: 9, eff: [{ t: 'dmg', m: 1.1 }, { t: 'knock', n: 2 }] },
  e_emberfall: { name: '불비', tick: 40, tg: 'multi', n: 2, area: 'single', cast: 1.8, fx: 'meteor', cd: 14, eff: [{ t: 'dmg', m: 1.0, type: 'magic' }, { t: 'hazard', k: 'fire', dur: 3, p: 2, s: 'burn' }] },

  bb_rush:     { name: '돌진', tick: 50, tg: 'dir', len: 6, cast: 1.6, dash: true, fx: 'thrust', cd: 11, minN: 1, eff: [{ t: 'dmg', m: 1.45 }, { t: 'knock', n: 1, dir: 'side' }, { t: 'gauge', v: -20 }] },
  bb_slam:     { name: '땅울림', tick: 50, tg: 'self', area: 'r2', side: 'enemy', cast: 2.0, fx: 'quake', ai: 'near', near: 3, cd: 12, eff: [{ t: 'dmg', m: 1.35 }, { t: 'knock', n: 2 }, { t: 'gauge', v: -25 }] },
  bb_stomp:    { name: '발 구르기', tick: 40, tg: 'self', area: 'adj', side: 'enemy', fx: 'quake', ai: 'near', near: 1, cd: 7, eff: [{ t: 'dmg', m: 1.05 }, { t: 'knock', n: 1 }] },
  bb_tail:     { name: '꼬리 후리기', tick: 40, tg: 'self', area: 'adj', side: 'enemy', fx: 'slash', ai: 'near', near: 1, cd: 8, eff: [{ t: 'dmg', m: 1.15 }, { t: 'knock', n: 1 }] },
  bb_rocks:    { name: '바위 비', tick: 55, tg: 'multi', n: 6, area: 'single', cast: 2.2, fx: 'quake', cd: 13, eff: [{ t: 'dmg', m: 1.3 }, { t: 'status', s: 'slow', dur: 5 }] },
  bb_meteor:   { name: '불비', tick: 55, tg: 'multi', n: 6, area: 'single', cast: 2.4, fx: 'meteor', cd: 14, eff: [{ t: 'dmg', m: 1.35, type: 'magic' }, { t: 'hazard', k: 'fire', dur: 5, p: 3, s: 'burn' }] },
  bb_pool:     { name: '독웅덩이', tick: 50, tg: 'multi', n: 4, area: 'r1', cast: 1.8, fx: 'poison', cd: 13, eff: [{ t: 'dmg', m: 0.9, type: 'magic', stat: 'atk' }, { t: 'hazard', k: 'poison', dur: 7, p: 3, s: 'poison', every: 2 }] },
  bb_firebreath: { name: '불숨', tick: 50, tg: 'dir', len: 4, cone: true, cast: 1.8, fx: 'fire', cd: 11, minN: 1, eff: [{ t: 'dmg', m: 1.4, type: 'magic' }, { t: 'status', s: 'burn', dur: 6, p: 2 }, { t: 'hazard', k: 'fire', dur: 5, p: 3, every: 2 }] },
  bb_frostbreath:{ name: '서리숨', tick: 50, tg: 'dir', len: 4, cone: true, cast: 1.8, fx: 'frost', cd: 11, minN: 1, eff: [{ t: 'dmg', m: 1.3, type: 'magic' }, { t: 'status', s: 'slow', dur: 6 }, { t: 'hazard', k: 'frost', dur: 5, p: 2, s: 'slow', every: 2 }] },
  bb_venombreath:{ name: '독숨', tick: 50, tg: 'dir', len: 4, cone: true, cast: 1.8, fx: 'poison', cd: 11, minN: 1, eff: [{ t: 'dmg', m: 1.1, type: 'magic', stat: 'atk' }, { t: 'status', s: 'poison', dur: 10, p: 4 }, { t: 'hazard', k: 'poison', dur: 6, p: 3, every: 2 }] },
  bb_bonebreath: { name: '망자의 숨', tick: 50, tg: 'dir', len: 4, cone: true, cast: 1.8, fx: 'dark', cd: 11, minN: 1, eff: [{ t: 'dmg', m: 1.4, type: 'magic' }, { t: 'buff', s: 'atk', p: -20, dur: 10 }] },
  bb_wing:     { name: '날갯짓', tick: 45, tg: 'self', area: 'r2', side: 'enemy', cast: 1.4, fx: 'wind', ai: 'near', near: 2, cd: 12, eff: [{ t: 'dmg', m: 0.8 }, { t: 'knock', n: 2 }, { t: 'gauge', v: -30 }] },
  bb_burrow:   { name: '땅굴', tick: 50, rng: [2, 7], tg: 'unit', area: 'r1', cast: 1.6, fx: 'quake', ai: 'far', cd: 14, eff: [{ t: 'emerge' }, { t: 'dmg', m: 1.2 }, { t: 'gauge', v: -20 }] },

  bu_cataclysm: { name: '대지 붕괴', tick: 60, tg: 'self', area: 'r4', side: 'enemy', cast: 3.0, fx: 'quake', ai: 'enr', near: 6, bult: true, cd: 22, eff: [{ t: 'dmg', m: 1.5 }, { t: 'knock', n: 2 }, { t: 'gauge', v: -30 }] },
  bu_inferno:   { name: '겁화', tick: 60, tg: 'multi', n: 9, area: 'r1', cast: 3.0, fx: 'meteor', ai: 'enr', bult: true, cd: 22, eff: [{ t: 'dmg', m: 1.55, type: 'magic' }, { t: 'hazard', k: 'fire', dur: 6, p: 3, s: 'burn', every: 2 }] },
  bu_glacier:   { name: '얼음 시대', tick: 60, tg: 'self', area: 'r4', side: 'enemy', cast: 3.0, fx: 'frost', ai: 'enr', near: 6, bult: true, cd: 22, eff: [{ t: 'dmg', m: 1.4, type: 'magic' }, { t: 'status', s: 'slow', dur: 6 }, { t: 'gauge', v: -30 }] },
  bu_plague:    { name: '죽음의 안개', tick: 60, tg: 'multi', n: 9, area: 'r1', cast: 3.0, fx: 'poison', ai: 'enr', bult: true, cd: 22, eff: [{ t: 'dmg', m: 1.05, type: 'magic' }, { t: 'status', s: 'poison', dur: 10, p: 3 }, { t: 'hazard', k: 'poison', dur: 6, p: 3, every: 2 }] },
  bu_horn:      { name: '뿔 폭풍', tick: 60, tg: 'dir', len: 8, cast: 2.2, dash: true, fx: 'thrust', ai: 'enr', bult: true, cd: 18, eff: [{ t: 'dmg', m: 1.9 }, { t: 'knock', n: 1, dir: 'side' }, { t: 'gauge', v: -30 }] },
  bu_moon:      { name: '달 울음', tick: 60, tg: 'self', area: 'r3', side: 'enemy', cast: 2.4, fx: 'wind', ai: 'enr', near: 5, bult: true, cd: 20, eff: [{ t: 'dmg', m: 1.4 }, { t: 'gauge', v: -40 }, { t: 'status', s: 'slow', dur: 6 }] },
  bu_tomb:      { name: '왕의 저주', tick: 60, tg: 'multi', n: 8, area: 'single', cast: 2.6, fx: 'dark', ai: 'enr', bult: true, cd: 20, eff: [{ t: 'dmg', m: 1.5, type: 'magic' }, { t: 'buff', s: 'atk', p: -20, dur: 12 }] },
  bu_dusk:      { name: '어스름 강림', tick: 60, tg: 'self', area: 'ring', r0: 2, side: 'enemy', cast: 3.2, fx: 'dark', ai: 'enr', near: 6, bult: true, cd: 24, eff: [{ t: 'dmg', m: 1.9, type: 'magic' }, { t: 'gauge', v: -50 }] }
};
for (var k in NEW_SK) if (!SK[k]) SK[k] = NEW_SK[k];
DS.BIG_ULT = Object.keys(NEW_SK).filter(function (k) { return NEW_SK[k].bult; });



var NEW_EN = {
  boomer:      { name: '부푼 반죽', kind: 'beast', mt: 'foot', sprite: 'boomer', tags: ['fire'], passive: 'fireborn', skills: ['e_blast'], pri: 8,
                 base: { hp: 22, atk: 8, def: 2, mag: 12, res: 3 }, grow: { hp: 2.4, atk: 0.8, def: 0.35, mag: 1.2, res: 0.45 }, spd: 12, mv: 0.85, rng: [1, 1], atk: 'melee', info: '붙으면 터진다. 멀리서 잡아라.' },
  bigSlime:    { name: '그늘 왕방울', kind: 'beast', mt: 'foot', sprite: 'bigSlime', split: { type: 'slime', n: 2, dL: 1, hp: 0.75 },
                 base: { hp: 40, atk: 10, def: 3, mag: 0, res: 3 }, grow: { hp: 4.4, atk: 1.0, def: 0.55, mag: 0, res: 0.45 }, spd: 7, mv: 1.3, rng: [1, 1], atk: 'melee', info: '쓰러지면 둘로 갈라진다.' },
  gobShaman:   { name: '그늘 북잡이', kind: 'mage', mt: 'foot', sprite: 'gobShaman', skills: ['e_ward', 'e_drum'], pri: 6,
                 base: { hp: 24, atk: 3, def: 2, mag: 11, res: 6 }, grow: { hp: 2.8, atk: 0.2, def: 0.4, mag: 1.1, res: 0.8 }, spd: 10, mv: 1, rng: [1, 3], atk: 'bolt', dtype: 'magic', info: '북을 쳐서 동료에게 보호막을 씌운다. 먼저 쳐라.' },
  skelGuard:   { name: '끊긴 방패', kind: 'inf', mt: 'foot', sprite: 'skelGuard', tags: ['undead'], skills: ['e_bulwark'],
                 base: { hp: 44, atk: 10, def: 9, mag: 0, res: 3 }, grow: { hp: 4.6, atk: 1.0, def: 1.3, mag: 0, res: 0.45 }, spd: 8, mv: 1.2, rng: [1, 1], atk: 'melee', info: '방패를 세우고 눈길을 끈다. 신성에 약하다.' },
  sandworm:    { name: '기차 지렁이', kind: 'beast', mt: 'foot', sprite: 'sandworm', skills: ['e_burrow'],
                 base: { hp: 46, atk: 14, def: 6, mag: 0, res: 3 }, grow: { hp: 4.6, atk: 1.25, def: 0.9, mag: 0, res: 0.45 }, spd: 9, mv: 1.1, rng: [1, 1], atk: 'melee', info: '땅 밑으로 숨어 뒷줄을 노린다. 솟기 전에 기적이 운다.' },
  shade:       { name: '그늘 자객', kind: 'inf', mt: 'foot', sprite: 'shade', tags: ['demon'], skills: ['e_shadow'],
                 base: { hp: 30, atk: 15, def: 4, mag: 0, res: 6 }, grow: { hp: 3.2, atk: 1.35, def: 0.6, mag: 0, res: 0.8 }, spd: 13, mv: 0.8, rng: [1, 1], atk: 'melee', info: '바닥으로 건너와 약한 이를 찌른다.' },
  stormcaller: { name: '별 번개지기', kind: 'mage', mt: 'foot', sprite: 'stormcaller', skills: ['e_soak', 'e_chain'], pri: 4,
                 base: { hp: 26, atk: 3, def: 3, mag: 14, res: 8 }, grow: { hp: 2.9, atk: 0.2, def: 0.45, mag: 1.3, res: 1.0 }, spd: 10, mv: 1, rng: [1, 3], atk: 'bolt', dtype: 'magic', info: '물벼락으로 적시고 번개로 꿴다.' },
  toad:        { name: '구리 두꺼비', kind: 'beast', mt: 'swim', sprite: 'toad', passive: 'marine', skills: ['e_spit'], aura: { s: 'poison', r: 1, p: 2, dur: 4 },
                 base: { hp: 40, atk: 11, def: 5, mag: 8, res: 5 }, grow: { hp: 4.2, atk: 1.1, def: 0.8, mag: 0.8, res: 0.7 }, spd: 9, mv: 1.1, rng: [1, 1], atk: 'melee', info: '둘레에 독 기운이 돈다. 붙어 싸우면 중독된다.' },
  frostWisp:   { name: '별 등불', kind: 'spirit', mt: 'fly', sprite: 'frostWisp', tags: ['fly'], skills: ['e_frostbolt'], aura: { s: 'slow', r: 1, dur: 3 },
                 base: { hp: 24, atk: 2, def: 3, mag: 13, res: 9 }, grow: { hp: 2.6, atk: 0.2, def: 0.5, mag: 1.25, res: 1.0 }, spd: 12, mv: 0.8, rng: [1, 3], atk: 'bolt', dtype: 'magic', info: '곁에 서면 몸이 굳는다.' },
  banshee:     { name: '끊긴 노래', kind: 'spirit', mt: 'fly', sprite: 'banshee', tags: ['undead', 'ethereal'], skills: ['e_wail', 'e_drain'],
                 base: { hp: 30, atk: 3, def: 2, mag: 13, res: 9 }, grow: { hp: 3.2, atk: 0.2, def: 0.4, mag: 1.2, res: 1.0 }, spd: 11, mv: 0.9, rng: [1, 1], atk: 'bolt', dtype: 'magic', info: '토막 난 노래가 게이지를 깎는다. 물리 공격은 절반.' },
  cultist:     { name: '화덕 사제', kind: 'mage', mt: 'foot', sprite: 'cultist', skills: ['e_firewall', 'e_fire'],
                 base: { hp: 30, atk: 4, def: 3, mag: 15, res: 7 }, grow: { hp: 3.1, atk: 0.3, def: 0.5, mag: 1.35, res: 0.9 }, spd: 10, mv: 1, rng: [1, 3], atk: 'bolt', dtype: 'magic', info: '땅에 불길을 남긴다. 불 위에 서지 마라.' },
  hellhound:   { name: '그늘 불개', kind: 'beast', mt: 'foot', sprite: 'hellhound', tags: ['fire', 'demon'], passive: 'fireborn', skills: ['e_pounce'],
                 base: { hp: 38, atk: 15, def: 5, mag: 6, res: 6 }, grow: { hp: 3.9, atk: 1.35, def: 0.75, mag: 0.5, res: 0.8 }, spd: 14, mv: 0.75, rng: [1, 1], atk: 'melee', info: '빛을 물러 온 개. 빠르게 덮치고 불을 옮긴다.' }
};

var EN214 = {
  boar:        { name: '증기 멧돼지', kind: 'beast', mt: 'foot', sprite: 'boar', skills: ['e_gore'],
                 base: { hp: 34, atk: 12, def: 4, mag: 0, res: 2 }, grow: { hp: 3.7, atk: 1.15, def: 0.65, mag: 0, res: 0.4 }, spd: 10, mv: 0.9, rng: [1, 1], atk: 'melee', info: '곧게 달려와 들이받는다. 붉은 줄에서 비켜라.' },
  gobRider:    { name: '그늘 말잡이', kind: 'cav', mt: 'horse', sprite: 'gobRider', skills: ['e_hitrun'],
                 base: { hp: 34, atk: 12, def: 4, mag: 0, res: 3 }, grow: { hp: 3.6, atk: 1.15, def: 0.7, mag: 0, res: 0.45 }, spd: 12, mv: 0.75, rng: [1, 1], atk: 'melee', info: '치고 물러난다. 창병으로 막아라.' },
  gust:        { name: '별 바람개비', kind: 'spirit', mt: 'fly', sprite: 'gust', tags: ['fly'], skills: ['e_gust'],
                 base: { hp: 24, atk: 2, def: 2, mag: 12, res: 8 }, grow: { hp: 2.7, atk: 0.2, def: 0.4, mag: 1.15, res: 0.9 }, spd: 12, mv: 0.8, rng: [1, 2], atk: 'bolt', dtype: 'magic', info: '바람으로 멀리 밀어낸다. 화살에 약하다.' },
  rockOrc:     { name: '돌빵 기사', kind: 'arc', mt: 'foot', sprite: 'rockOrc', skills: ['e_lob'],
                 base: { hp: 40, atk: 13, def: 5, mag: 0, res: 2 }, grow: { hp: 4.1, atk: 1.2, def: 0.75, mag: 0, res: 0.4 }, spd: 8, mv: 1.2, rng: [2, 3], atk: 'arrow', info: '이틀 지난 빵을 뒷줄에 던진다. 돌이다. 붉은 칸에서 흩어져라.' },
  boneCaller:  { name: '끊긴 지휘자', kind: 'mage', mt: 'foot', sprite: 'boneCaller', skills: ['e_raise'], pri: 7,
                 base: { hp: 26, atk: 3, def: 2, mag: 12, res: 7 }, grow: { hp: 2.9, atk: 0.2, def: 0.4, mag: 1.15, res: 0.9 }, spd: 10, mv: 1, rng: [1, 3], atk: 'bolt', dtype: 'magic', info: '끊긴 병사를 자꾸 불러 세운다. 먼저 쳐라.' },
  crab:        { name: '집게 로봇', kind: 'beast', mt: 'swim', sprite: 'crab', passive: 'marine', skills: ['e_shell'],
                 base: { hp: 44, atk: 12, def: 9, mag: 0, res: 4 }, grow: { hp: 4.5, atk: 1.15, def: 1.25, mag: 0, res: 0.55 }, spd: 9, mv: 1.1, rng: [1, 1], atk: 'melee', info: '껍질에 숨으면 때린 쪽이 다친다. 멀리서 쳐라.' },
  pirate:      { name: '집게 기사', kind: 'pike', mt: 'foot', sprite: 'pirate', skills: ['e_harpoon'],
                 base: { hp: 40, atk: 13, def: 6, mag: 0, res: 4 }, grow: { hp: 4.2, atk: 1.2, def: 0.9, mag: 0, res: 0.55 }, spd: 11, mv: 1, rng: [1, 2], atk: 'thrust', info: '팔보다 긴 빵 집게로 뒷줄을 끌어온다. 기병은 조심.' },
  spring:      { name: '별 샘지기', kind: 'spirit', mt: 'swim', sprite: 'spring', passive: 'marine', skills: ['e_spring'], pri: 6,
                 base: { hp: 28, atk: 3, def: 3, mag: 12, res: 9 }, grow: { hp: 3.0, atk: 0.2, def: 0.45, mag: 1.15, res: 1.0 }, spd: 11, mv: 1, rng: [1, 3], atk: 'bolt', dtype: 'magic', info: '샘을 깔아 무리를 고치고 씻는다. 먼저 쳐라.' },
  sandMage:    { name: '끊긴 길손', kind: 'mage', mt: 'foot', sprite: 'sandMage', skills: ['e_mirage', 'e_dust'],
                 base: { hp: 28, atk: 3, def: 3, mag: 14, res: 8 }, grow: { hp: 3.0, atk: 0.2, def: 0.45, mag: 1.3, res: 0.95 }, spd: 11, mv: 0.9, rng: [1, 3], atk: 'bolt', dtype: 'magic', info: '붙으면 사라진다. 모래바람은 공격을 깎는다.' },
  leech:       { name: '그늘 거머리', kind: 'beast', mt: 'swim', sprite: 'leech', passive: 'marine', skills: ['e_leech'],
                 base: { hp: 36, atk: 13, def: 4, mag: 0, res: 5 }, grow: { hp: 3.8, atk: 1.25, def: 0.65, mag: 0, res: 0.7 }, spd: 12, mv: 0.9, rng: [1, 1], atk: 'melee', info: '기운을 빨아 살아나고 방어를 깎는다. 빨리 잡아라.' },
  mistFake:    { name: '끊긴 웃음', kind: 'spirit', mt: 'fly', sprite: 'mistFake', tags: ['ethereal'], skills: ['e_decoy'],
                 base: { hp: 26, atk: 2, def: 2, mag: 9, res: 9 }, grow: { hp: 2.9, atk: 0.2, def: 0.4, mag: 0.85, res: 1.0 }, spd: 13, mv: 0.8, rng: [1, 1], atk: 'bolt', dtype: 'magic', info: '눈길만 끄는 가짜다. 속지 말고 다른 적부터.' },
  spireEye:    { name: '그늘 눈', kind: 'spirit', mt: 'fly', sprite: 'spireEye', tags: ['fly', 'demon'], skills: ['e_glare'], pri: 4,
                 base: { hp: 30, atk: 3, def: 4, mag: 15, res: 9 }, grow: { hp: 3.1, atk: 0.2, def: 0.55, mag: 1.35, res: 1.0 }, spd: 10, mv: 0.9, rng: [1, 3], atk: 'bolt', dtype: 'magic', info: '문틈처럼 벌어진 눈이 십자로 노려본다. 맞으면 표식이 남는다.' },
  iceThorn:    { name: '고드름 기계', kind: 'giant', mt: 'foot', sprite: 'iceThorn', skills: ['e_icering'],
                 base: { hp: 58, atk: 12, def: 10, mag: 12, res: 8 }, grow: { hp: 5.4, atk: 1.1, def: 1.35, mag: 1.0, res: 0.85 }, spd: 7, mv: 1.4, rng: [1, 1], atk: 'melee', info: '두세 칸 밖에 가시가 솟는다. 붙거나 멀리 서라.' },
  magma:       { name: '화덕 덩이', kind: 'beast', mt: 'foot', sprite: 'magma', tags: ['fire'], passive: 'fireborn', aura: { s: 'burn', r: 1, p: 2, dur: 4 }, split: { type: 'boomer', n: 2, dL: 1, hp: 1 },
                 base: { hp: 46, atk: 13, def: 5, mag: 8, res: 5 }, grow: { hp: 4.6, atk: 1.2, def: 0.75, mag: 0.6, res: 0.65 }, spd: 8, mv: 1.3, rng: [1, 1], atk: 'melee', info: '곁에 서면 불이 붙는다. 쓰러지면 부푼 반죽이 나온다.' },
  ashGiant:    { name: '화물 거인', kind: 'giant', mt: 'foot', sprite: 'ashGiant', tags: ['fire'], passive: 'fireborn', skills: ['e_shove'],
                 base: { hp: 68, atk: 16, def: 9, mag: 0, res: 6 }, grow: { hp: 6.2, atk: 1.4, def: 1.3, mag: 0, res: 0.7 }, spd: 8, mv: 1.3, rng: [1, 1], atk: 'melee', info: '둘레를 휩쓸어 밀어낸다. 용암을 등지지 마라.' },
  emberSeer:   { name: '불티 사제', kind: 'mage', mt: 'foot', sprite: 'emberSeer', skills: ['e_emberfall'], pri: 5,
                 base: { hp: 30, atk: 4, def: 3, mag: 15, res: 8 }, grow: { hp: 3.1, atk: 0.3, def: 0.5, mag: 1.35, res: 0.95 }, spd: 10, mv: 1, rng: [1, 3], atk: 'bolt', dtype: 'magic', info: '어디에 있든 머리 위로 불이 떨어진다. 붉은 칸에서 비켜라.' }
};
for (k in NEW_EN) if (!EN[k]) EN[k] = NEW_EN[k];
for (k in EN214) if (!EN[k]) EN[k] = EN214[k];
DS.NEW_MOBS = Object.keys(NEW_EN);
DS.MOBS214 = Object.keys(EN214);



var ENR = function (add, say, th) { return { th: th || 0.4, atk: 0.12, spd: 0.15, add: add, say: say || '격노' }; };
var BIG_STORY = {
  bargan:    { sz: [2, 2], skills: ['b_erupt', 'bb_slam', 'e_smash'], enr: ENR(['bu_inferno'], '산이 기운다') },
  tormak:    { sz: [1, 2], skills: ['bb_rush', 'b_quake', 'e_smash'], enr: ENR(['bu_horn'], '사슬이 끊어진다') },
  twinsnake: { sz: [2, 1], skills: ['b_venom', 'bb_pool', 'bb_tail'], enr: ENR(['bu_plague'], '두 머리가 처음으로 같은 말을 한다') },
  warden:    { sz: [2, 2], skills: ['b_boulder', 'b_harden', 'bb_slam', 'e_smash'], enr: ENR(['bu_cataclysm'], '어깨의 섬이 기운다') },
  shara:     { sz: [2, 2], skills: ['b_spikes', 'bb_burrow', 'bb_tail'], enr: ENR(['bu_plague'], '등의 아이들을 끌어안는다') },
  king:      { sz: [1, 2], skills: ['b_sumSkel', 'b_curse', 'b_dark'], enr: ENR(['bu_tomb'], '졸음이 온다. 그래서 화가 난다') },
  gatekeeper:{ sz: [2, 2], skills: ['b_quake', 'b_sumImp', 'bb_rocks', 'e_smash'], enr: ENR(['bu_cataclysm'], '샅바를 고쳐 맨다') },
  swarm:     { sz: [2, 2], skills: ['b_sumImp', 'b_cloud', 'bb_wing', 'e_smash'], enr: ENR(['bu_plague'], '등잔이 꺼지려 한다', 0.35) },
  bonewyrm:  { sz: [4, 2], skills: ['bb_bonebreath', 'b_sumSkel', 'bb_wing', 'bb_tail'], enr: ENR(['bu_plague'], '또 별이 떨어진다', 0.35) },
  glacia:    { sz: [4, 2], skills: ['bb_frostbreath', 'bb_wing', 'bb_tail', 'e_smash'], enr: ENR(['bu_glacier'], '파도가 한 뼘 움직인다', 0.35) },
  ignar:     { sz: [4, 2], skills: ['bb_firebreath', 'b_erupt', 'bb_tail', 'bb_meteor'], enr: ENR(['bu_inferno'], '웃음이 터지려 한다', 0.35) },
  duskking:  { sz: [2, 4], enr: ENR(['bu_dusk'], '꺼진 고리 열이 모두 돈다', 0.3) }
};
for (k in BIG_STORY) if (BO[k]) { var b0 = BO[k], X = BIG_STORY[k]; b0.sz = X.sz; if (X.skills) b0.skills = X.skills; b0.enr = X.enr; }
if (BO.shara) { BO.shara.enr.atk = 0; BO.shara.mul.hp = 3.75; }      // 여왕 전갈: 큰 몸이 된 몫(권장 +4)을 되돌린다 — 격노는 빨라지기만, 체력 배율 4.2 → 3.75 (큰 몸 1.12 를 곱하면 예전과 같다)

var BIG_FIELD = {
  dawn:   { sz: [2, 1], skills: ['bb_rush', 'b_pounce', 'b_howl'], enr: ENR(['bu_moon'], '외눈이 달을 본다') },
  windy:  { sz: [1, 2], skills: ['b_quake', 'b_boulder', 'bb_rush'], enr: ENR(['bu_cataclysm'], '증기가 새어 나온다') },
  stone:  { sz: [2, 2], skills: ['b_boulder', 'bb_slam', 'b_harden'], enr: ENR(['bu_cataclysm'], '관이 뒤로 넘어간다') },
  coast:  { sz: [4, 2], skills: ['b_tide', 'bb_venombreath', 'bb_tail'], enr: ENR(['bu_plague'], '기적이 길게 운다') },
  isle:   { sz: [2, 2], skills: ['b_quake', 'b_boulder', 'bb_slam'], enr: ENR(['bu_cataclysm'], '등대 불이 붉어진다') },
  desert: { sz: [2, 2], skills: ['b_spikes', 'bb_burrow', 'b_sumScorp', 'bb_rush'], enr: ENR(['bu_plague'], '톱니가 거꾸로 돈다') },
  mire:   { sz: [2, 2], skills: ['b_dark', 'b_scythe', 'bb_pool'], enr: ENR(['bu_plague'], '가로등이 다 꺼진다') },
  spire:  { sz: [1, 2], skills: ['b_cross', 'b_dark', 'bb_rush'], enr: ENR(['bu_tomb'], '막차의 문이 닫힌다') },
  ash:    { sz: [2, 2], skills: ['b_erupt', 'bb_slam', 'bb_firebreath'], enr: ENR(['bu_inferno'], '석탄이 달아오른다') },
  end:    { sz: [4, 2], skills: ['b_meteor', 'bb_firebreath', 'bb_wing', 'bb_tail'], enr: ENR(['bu_inferno'], '재날개가 연기를 뿜는다') },
  beyond:   { sz: [2, 2], skills: ['b_frost', 'bb_slam', 'bb_rush', 'b_howl'], enr: ENR(['bu_moon'], '눈보라가 멎는다') },
  starfall: { sz: [4, 2], skills: ['b_meteor', 'b_dark', 'bb_wing', 'bb_tail'], enr: ENR(['bu_inferno'], '별이 하나 더 진다') }
};
for (k in BIG_FIELD) { var fb = BO['fb_' + k], fd = DS.FIELD_BOSS && DS.FIELD_BOSS[k], Y = BIG_FIELD[k]; if (fb) { fb.sz = Y.sz; fb.skills = Y.skills.slice(); fb.enr = Y.enr; } if (fd) { fd.sz = Y.sz; fd.skills = Y.skills.slice(); } }
if (BO.fb_coast) { BO.fb_coast.mt = 'swim'; BO.fb_coast.passive = 'marine'; }
if (BO.fb_end) { BO.fb_end.mt = 'fly'; BO.fb_end.tags = ['fly']; }

BO.pitGolem = { name: '돌무쇠', title: '갱도 수문장', like: 'golem', sprite: 'bb_pitGolem', pal: '', sz: [2, 2], mul: { hp: 2.8, atk: 1.15, def: 1.15, res: 3.0, spd: 1.2 }, skills: ['b_cavein', 'bb_slam', 'bb_stomp', 'e_smash'], guard: 4, enr: ENR(['bu_cataclysm'], '갱도가 무너진다') };
BO.pitWorm = { name: '바닥 큰지렁이', title: '갱도 밑바닥에 사는 것', like: 'sandworm', sprite: 'bb_pitWorm', pal: '', sz: [4, 2], mul: { hp: 2.8, atk: 1.15, def: 1.1, res: 2.4, spd: 1.1 }, skills: ['bb_burrow', 'bb_venombreath', 'bb_tail', 'b_cavein'], guard: 4, enr: ENR(['bu_plague'], '땅 밑이 꿈틀댄다') };
BO.pitTitan = { name: '갱도 산거인', title: '바닥 없는 갱도의 주인', like: 'golem', sprite: 'bb_pitTitan', pal: '', sz: [2, 4], mul: { hp: 2.5, atk: 1.1, def: 1.15, res: 3.0, spd: 1.1 }, skills: ['b_cavein', 'bb_rocks', 'bb_slam', 'e_smash'], guard: 4, enr: ENR(['bu_cataclysm'], '산거인이 일어선다') };
DS.BIG_BOSSES = Object.keys(BO).filter(function (k) { return BO[k].sz && (BO[k].sz[0] > 1 || BO[k].sz[1] > 1); });


if (DS.LORE) {
  DS.LORE.boss = DS.LORE.boss || {};
  DS.LORE.boss.pitGolem = DS.LORE.boss.pitGolem || { title: '갱도 수문장', say: '(바위 문이 걸어 나온다. 들어온 사람을 내려다본다.)', last: '(무너진 돌 사이로 아랫길이 보인다.)' };
  DS.LORE.boss.pitWorm = DS.LORE.boss.pitWorm || { title: '갱도 밑바닥에 사는 것', say: '(바닥이 울더니 입이 열린다.)', last: '(긴 몸이 땅속으로 다시 가라앉는다.)' };
  DS.LORE.boss.pitTitan = DS.LORE.boss.pitTitan || { title: '바닥 없는 갱도의 주인', say: '더 내려온 자는… 없었다…', last: '너희가… 처음이다… 다음 놈에게… 일러 줘라…' };
}


var ZONE_MOBS = {      // 2.13.0: 지역마다 종류를 늘렸다 (넓어진 들판에 더 많이 · 더 여러 가지) · 2.14.0: 새 몬스터 열여섯. 목록의 끝자리가 그 지역에서 가장 흔하다 (지역의 얼굴)
  dawn:   ['slime', 'goblin', 'gobArcher', 'boar', 'bigSlime', 'gobShaman', 'wolf', 'harpy'],
  windy:  ['goblin', 'wolf', 'gobArcher', 'boar', 'bigSlime', 'gobShaman', 'skelArcher', 'orc', 'toad', 'boomer', 'gobRider', 'harpy', 'gust'],
  stone:  ['gobShaman', 'orc', 'gust', 'harpy', 'boomer', 'skeleton', 'rockOrc', 'skelArcher', 'skelGuard', 'darkMage', 'boneCaller', 'gargoyle', 'iceGolem', 'golem'],
  coast:  ['toad', 'lizard', 'crab', 'stormcaller', 'harpy', 'skeleton', 'skelArcher', 'spring', 'darkPriest', 'skelGuard', 'soldier', 'archer', 'pirate'],
  isle:   ['lizard', 'toad', 'crab', 'skelArcher', 'golem', 'stormcaller', 'harpy', 'spring', 'darkMage', 'salamander', 'archer', 'gargoyle', 'pirate', 'soldier'],
  desert: ['boomer', 'sandworm', 'mummy', 'skeleton', 'salamander', 'skelGuard', 'skelArcher', 'boneCaller', 'cultist', 'darkMage', 'hellhound', 'sandMage', 'scorpion'],
  mire:   ['toad', 'ghost', 'skeleton', 'skelArcher', 'banshee', 'mistFake', 'mummy', 'imp', 'boneCaller', 'darkPriest', 'shade', 'gargoyle', 'darkKnight', 'leech'],
  spire:  ['imp', 'demon', 'shade', 'skelGuard', 'gargoyle', 'frostWisp', 'darkKnight', 'banshee', 'mistFake', 'cultist', 'darkMage', 'hellhound', 'ghost', 'spireEye'],
  ash:    ['demon', 'imp', 'boomer', 'iceGolem', 'frostWisp', 'shade', 'salamander', 'magma', 'cultist', 'gargoyle', 'iceThorn', 'darkKnight', 'hellhound', 'darkPriest', 'golem'],
  end:    ['hellhound', 'imp', 'demon', 'gargoyle', 'shade', 'banshee', 'ghost', 'darkMage', 'skelGuard', 'cultist', 'salamander', 'frostWisp', 'magma', 'iceThorn', 'darkKnight', 'emberSeer', 'iceGolem', 'golem', 'ashGiant'],
  beyond:   ['frostWisp', 'ghost', 'iceThorn', 'banshee', 'shade', 'skelGuard', 'boneCaller', 'gargoyle', 'darkKnight', 'spireEye', 'golem', 'ashGiant', 'iceGolem'],
  starfall: ['shade', 'mistFake', 'banshee', 'cultist', 'darkMage', 'emberSeer', 'spireEye', 'magma', 'hellhound', 'darkKnight', 'golem', 'ashGiant', 'demon']
};
if (DS.ZONES) for (k in ZONE_MOBS) if (DS.ZONES[k] && DS.ZONES[k].mobs) DS.ZONES[k].mobs = ZONE_MOBS[k].filter(function (m) { return EN[m]; });


var SCN_ADD = { 2: ['boar', 'bigSlime'], 3: 'boomer', 4: 'gust', 5: 'rockOrc', 6: ['gobShaman', 'gobRider'], 7: 'skelGuard', 8: ['stormcaller', 'pirate'], 9: 'crab', 10: ['stormcaller', 'spring'], 12: 'sandworm', 13: 'mistFake',
  14: ['toad', 'leech'], 15: ['banshee', 'mistFake'], 17: ['shade', 'frostWisp'], 18: 'spireEye', 26: 'sandMage', 27: 'emberSeer', 28: 'frostWisp', 29: 'ashGiant', 32: 'spireEye' };
var SCN_SWAP = { 22: [['darkMage', 'cultist'], ['salamander', 'magma']], 23: [['imp', 'boomer']], 25: [['ghost', 'banshee'], ['skeleton', 'boneCaller']], 26: [['scorpion', 'sandworm']], 27: [['salamander', 'hellhound']],
  28: [['darkMage', 'iceThorn']], 29: [['gargoyle', 'hellhound'], ['salamander', 'magma']], 32: [['darkMage', 'emberSeer']] };
if (DS.SCENARIOS) DS.SCENARIOS.forEach(function (s) {
  if (!s || !s.mobs) return;
  [].concat(SCN_ADD[s.id] || []).forEach(function (a) { if (EN[a] && s.mobs.indexOf(a) < 0) s.mobs = s.mobs.concat([a]); });
  (SCN_SWAP[s.id] || []).forEach(function (sw) { if (EN[sw[1]] && s.mobs.indexOf(sw[1]) < 0) s.mobs = s.mobs.map(function (m) { return m === sw[0] ? sw[1] : m; }); });
});

var PIT_ADD = ['skelGuard', 'banshee', 'boomer', 'stormcaller', 'sandworm', 'cultist',      // 2.14.0: 묶음을 열여덟으로 (7~18층은 그대로 · 19층부터 새 얼굴이 돈다)
  'boneCaller', 'rockOrc', 'pirate', 'frostWisp', 'sandMage', 'spireEye', 'shade', 'hellhound', 'toad', 'stormcaller', 'crab', 'cultist'];      // 센 얼굴은 19~36층에. 46층과 52층은 예전 그대로 (깊은 층은 이미 빠듯하다. 서리 가시와 안개 허깨비는 넣으면 오히려 쉬워져서 뺐다)
var pit0 = DS.pit;
if (pit0) DS.pit = function (f) {
  var s = pit0(f), g = Math.floor((s.pit - 1) / 3) % PIT_ADD.length, add = PIT_ADD[g];
  if (add && s.pit > 6 && s.mobs.indexOf(add) < 0) s.mobs = s.mobs.concat([add]);      // 1~6층은 2.2.9 그대로 (봇이 오래 다지는 얕은 층에서 사람을 더 잃었다)
  if (s.pitKind === 10) s.boss = Math.floor(s.pit / 10) % 2 ? 'pitTitan' : 'pitWorm';
  else if (s.pitKind === 5) s.boss = 'pitGolem';
  return s;
};

var bs0 = DS.buildScenario, FLOOR = { '#': 1, p: 1, M: 1, H: 1, F: 1, v: 1, w: 1, L: 1, s: 1, f: 0, h: 0 };
DS.bigSpot = function (s) {
  var B = s && s.boss && BO[s.boss], P2 = B && B.phase2 && BO[B.phase2], z = [1, 1];
  [B, P2].forEach(function (b) { if (b && b.sz) { z[0] = Math.max(z[0], b.sz[0]); z[1] = Math.max(z[1], b.sz[1]); } });
  return z[0] > 1 || z[1] > 1 ? { x: 6 - ((z[0] - 1) >> 1), y: 2, w: z[0], h: z[1] } : null;
};
if (bs0) DS.buildScenario = function (s, partyN, heroCls, forceDiff) {
  var r = bs0(s, partyN, heroCls, forceDiff), sp = DS.bigSpot(s);
  if (!sp || !r || !r.map) return r;
  var rows = r.map.map(function (row) { return row.split(''); }), base = rows[rows.length - 2][6], fl = base === 'v' ? '_' : (FLOOR[base] ? '.' : base);
  for (var y = sp.y; y < sp.y + sp.h && y < rows.length - 1; y++) for (var x = sp.x; x < sp.x + sp.w && x < rows[0].length - 1; x++) if (FLOOR[rows[y][x]]) rows[y][x] = fl;
  r.map = rows.map(function (row) { return row.join(''); });
  r.units.forEach(function (u) { if (u.obj && u.fw) { u.x = sp.x; u.y = sp.y; } });
  return r;
};
})();

;document.getElementById('firstLight').parts++;
