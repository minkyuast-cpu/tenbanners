// 전민 2.18 「위인」 둘째 묶음의 엔진 몫: 새 효과 · 새 덧효과 · 몸에 붙은 약점 · 새 약점 배율 · 아이를 낳지 못하는 위인 (화면 없이도 돈다)
//   모두 다른 위인도 다시 쓸 수 있게 일반 꼴로 둔다. 표에 적기만 하면 된다 (wi_data2.js 머리글).
// ── 새 효과 (sk.eff 한 줄 · b 박자 · to/r/at 무리 칸은 엔진과 같다) ──
//   wMore   { when: alone|water|byAlly|vWater, m, type, stat, say }  그 조건이면 한 번 더 친다 (alone 둘레 2칸에 아군 없음 · water 내가 물가 · byAlly 적이 아군 곁 · vWater 적이 물가거나 젖음)
//   wEndure { dur }        그 시간 안에 쓰러질 피해를 한 번 체력 1로 버틴다
//   wDodge  { n, ctr, dur, expose }  공격을 n 번 피한다 (ctr: 되치기 배율 · expose: 피하는 동안 둘레 2칸 아군이 더 받는 피해)
//   wAloft  { n, dur }     가까운 아군 n 이 하늘을 난다 (땅의 위험 · 용암 · 붙어 때리는 공격을 받지 않는다)
//   wDeflect{ dur, p }     멀리서 오는 공격의 p 를 되돌린다
//   wHold   { dur, narrow } 맞은 적이 dur 초 움직이지 못한다 (우두머리 절반 · narrow: 좁은 길에서 쓰면 그 초)
//   wPullTo { n, r, g }    겨눈 자리 둘레 r 칸의 적을 가운데로 n 칸 끈다 (우두머리 · 큰 몸은 버틴다 · g: 끌려 온 적의 게이지가 찬다)
//   wGather { n, far, p, dur } 아군 n (물가가 아니면 far) 과 함께 겨눈 자리로 뛰어든다, 뛴 이의 방어 +p
//   wTop    { m }          맞은 적 가운데 가장 센 하나에게 더
//   wFlurry { n, m, r }    한 적을 n 번 더 찌른다, 쓰러지면 r 칸 안 다음 적에게
//   wStasis { dur, k }     적을 멈춘다. 멈춘 동안 받은 피해를 쌓았다가 풀릴 때 (1+k) 배로
//   wCover  { dur, k, r }  r 칸 안 가장 다친 아군의 피해를 k 배로 대신 받는다
//   wPurify { b0, per }    나쁜 상태를 걷기 전에 센다: 체력 b0% + 하나마다 per%
//   wRaise  { life, k, r } 쓰러진 적 하나를 일으켜 아군으로 (없으면 부리던 저주령). 사라질 때 둘레 아군이 조금 다친다
//   wWall   { dur }        겨눈 칸(비었으면) 에 dur 초 바위 벽
//   wGold   { v }          길 위의 아군 하나마다 골드 조금 (들판 · 시나리오에서만)
//   wHealPct{ p } · wMhp { p } (그 싸움 동안 최대 체력 +p%, 겹치지 않는다) · wDmgN { m, per, cap } 맞은 수만큼 세지는 피해
//   wBehind {}             대상의 뒤 칸으로 돌아간다 · wFF { m, say } 길 위의 아군도 조금 (쓰러지지 않는다) · wWetZap { m } 물 위 · 젖은 적을 치면 곁의 아군도 · wKillG { v } 쓰러뜨린 수만큼 게이지
// ── 새 덧효과 (sk.wx) ── sour { v, p, dur } 가까운 아군 하나의 게이지 · 공격을 깎는다 · hoarse { k2, dur } 필살 게이지가 k2 배로 찬다 · healcut { k2, dur } 받는 회복 · busy { v } 그만큼 못 움직인다 · clone 의 pop
// ── 몸에 붙은 약점 (con.u · 필살기 열쇠로 찾는다: 주간 도전에서 빌린 기술에도 붙는다) ── 아래 PAS
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var P = DS.Sim && DS.Sim.prototype, W = DS.WI || {}, SK = DS.SKILLS;
if (!P) return;
var dist = DS.fpDist || function (a, b) { return Math.abs(a.x - b.x) + Math.abs(a.y - b.y); };
function isWater(k) { return k === 'water' || k === 'ford' || k === 'sea' || k === 'deep'; }
function kindAt(sim, x, y) { return x < 0 || y < 0 || x >= sim.w || y >= sim.h ? null : sim.kind[y * sim.w + x]; }
function nearKind(sim, x, y, r, fn) { for (var yy = y - r; yy <= y + r; yy++) for (var xx = x - r; xx <= x + r; xx++) { if (Math.abs(xx - x) + Math.abs(yy - y) > r) continue; var k = kindAt(sim, xx, yy); if (k != null && fn(k)) return true; } return false; }
function wetAt(sim, v) { return nearKind(sim, v.x, v.y, 1, isWater); }
function bossy(v) { return !!v && (v.role === 'boss' || (v.fw || 1) > 1 || (v.fh || 1) > 1); }
function foe(u, v) { return v.side !== u.side && v.side !== 'neutral'; }
function allyCnt(sim, u, r) { var n = 0; sim.units.forEach(function (v) { if (v !== u && !v.dead && !v.veil && v.side === u.side && v.role !== 'shade' && dist(u, v) <= r) n++; }); return n; }
function dot(o) { return !!o && (o.type === 'poison' || o.type === 'burn' || o.type === 'reflect' || o.hz); }
function on(sim) { sim._wOn = 1; }

// ── 몸에 붙은 약점 ──
function pas(u) {
  var id = u.ult || ''; if (u._wPk === id) return u._wP;
  var S = id && SK[id], w = S && S.wi ? W[S.wi] : null;
  u._wPk = id; u._wP = w && w.con && w.con.u ? w.con.u : null; return u._wP;
}
DS.wiPas = pas;
// 엔진 소스를 읽는 곳(loot.js engReady)이 감싼 함수 밑의 본디 소스도 보게 한다 (field.js keepSrc 와 같은 까닭)
function keep(w, orig) { var mine = Function.prototype.toString.call(w); try { Object.defineProperty(w, 'toString', { value: function () { return String(orig) + '\n' + mine; }, configurable: true, writable: true }); } catch (x) {} return w; }
DS.wiKeep = keep;
var add0 = P.add;
P.add = function (s) { var u = add0.apply(this, arguments); if (u && pas(u)) on(this); return u; }; keep(P.add, add0);

// ── 새 약점 배율 (DS.WI_CON 에 더한다) ──
var CON = DS.WI_CON || {};
var NIGHT = { nether: 1, styx: 1, blood: 1, cave: 1, crypt: 1, pit: 1, dark: 1 }, DAY = { grass: 1, meadow: 1, coast: 1, highland: 1, desert: 1, isle: 1, field: 1 };
function themeOf(sim) { if (sim.wiTheme) return sim.wiTheme; var G = DS.G; return G && G.sim === sim && G.view && G.view.theme ? G.view.theme : ''; }
CON.fewAllies = function (sim, u) { var n = 0; sim.units.forEach(function (v) { if (v !== u && !v.dead && v.side === u.side && (v.role === 'cmd' || v.role === 'merc')) n++; }); return n === 0 ? [1.4, '홀로 남은 결사대'] : n <= 2 ? [1.2, '남은 결사대'] : n >= 5 ? [0.85, '아군이 많다'] : [1, '']; };
CON.company = function (sim, u) { var n = allyCnt(sim, u, 2); return n === 0 ? [0.5, '깃발이 반만 선다'] : n >= 3 ? [1.15, '사람이 모였다'] : [1, '']; };
CON.cold = function (sim, u) { if (nearKind(sim, u.x, u.y, 2, function (k) { return k === 'sand' || k === 'lava'; })) return [0.6, '눈이 녹는다']; return nearKind(sim, u.x, u.y, 2, function (k) { return k === 'ice'; }) ? [1.3, '얼음 땅'] : [1, '']; };
CON.elephant = function (sim, u) { return nearKind(sim, u.x, u.y, 2, isWater) ? [0.65, '전기가 샌다'] : [1.15, '마른 땅']; };
CON.river = function (sim, u) { return nearKind(sim, u.x, u.y, 2, isWater) ? [1.35, '물길이 열렸다'] : [0.7, '물길이 작다']; };
CON.fewFoes = function (sim, u) { var n = 0; sim.units.forEach(function (v) { if (!v.dead && !v.veil && (sim.five ? foe(u, v) : v.side === 'enemy' && u.side !== 'enemy') && dist(u, v) <= 6) n++; }); return n >= 5 ? [0.6, '적이 너무 많다'] : n <= 2 ? [1.25, '한 발이면 된다'] : [1, '']; };
CON.damp = function (sim, u) { return nearKind(sim, u.x, u.y, 1, function (k) { return isWater(k) || k === 'swamp'; }) ? [0.5, '화약이 젖었다'] : [1.1, '마른 화약']; };
CON.night = function (sim) { var t = themeOf(sim); return NIGHT[t] ? [1.2, '별이 밝다'] : DAY[t] ? [0.6, '낮의 들판'] : [1, '']; };
CON.heavy = function (sim, u) { return sim.units.some(function (v) { return !v.dead && foe(u, v) && bossy(v) && dist(u, v) <= 5; }) ? [0.75, '무거운 적'] : [1.1, '가벼운 적']; };
DS.WI_CON = CON;

// ── 겨눈 자리 · 무리 ──
function center(sim, u, tiles, tgt) { if (sim._at) return { x: sim._at[0], y: sim._at[1] }; if (tgt) return { x: tgt.x, y: tgt.y }; if (tiles && tiles.length) return { x: tiles[0][0], y: tiles[0][1] }; return { x: u.x, y: u.y }; }
function grpOf(sim, u, e, vs, c0) {
  if (!e.to) return vs;
  if (e.to === 'self') return u.dead ? [] : [u];
  var c = e.at === 'tgt' && c0 ? c0 : u, out = [];
  sim.units.forEach(function (f) { if (f.dead || (e.to === 'ally' ? f.side !== u.side : f.side === u.side || f.side === 'neutral')) return; if (e.r == null || dist(c, f) <= e.r) out.push(f); });
  return out;
}
function pwOf(u, S, id) { return S.ult ? (u.ultP || 1) * (S.wi && u._wiS === id && u._wiK > 0 ? u._wiK : 1) : 1; }
function hitM(sim, u, v, m, e) { if (v.dead) return 0; var d = sim.calc(u, v, m, e.type || null, e.stat, e.flat); sim.hurt(v, d, u, { type: e.type || u.dtype }); return d; }
function soft(sim, v, d, src) { if (v.dead) return; d = Math.min(Math.round(d), v.hp - 1); if (d > 0) sim.hurt(v, d, null, { type: 'phys', refl: true, soft: 1, by: src ? src.id : null }); }
function cond(sim, u, v, w) {
  if (w === 'alone') return allyCnt(sim, u, 2) === 0;
  if (w === 'water') return wetAt(sim, u);
  if (w === 'byAlly') return !!v && sim.units.some(function (a) { return a !== u && !a.dead && a.side === u.side && a.role !== 'shade' && dist(a, v) <= 1; });
  if (w === 'vWater') return !!v && (wetAt(sim, v) || !!(v.st && v.st.wet));
  return false;
}
function narrowAt(sim, u) { var n = 0, k = kindAt(sim, u.x, u.y); if (k === 'bridge') return true; [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var kk = kindAt(sim, u.x + d[0], u.y + d[1]); if (kk == null || kk === 'wall' || kk === 'rock' || kk === 'cliff' || kk === 'mount' || kk === 'tree' || kk === 'pillar' || isWater(kk) || kk === 'lava') n++; }); return n >= 2; }
function hold(sim, v, d, by) { if (v.dead) return; if (v.role === 'boss') { d /= 2; sim.emit({ t: 'resist', id: v.id, k: 'hold' }); } v.busy = Math.max(v.busy || 0, d); v._wHoldT = sim.t + d; sim.emit({ t: 'wiHold', id: v.id, by: by ? by.id : null, dur: d }); }
function step(sim, v, tx, ty) {
  var dx = tx - v.x, dy = ty - v.y, sx = dx ? (dx > 0 ? 1 : -1) : 0, sy = dy ? (dy > 0 ? 1 : -1) : 0, tries = Math.abs(dx) >= Math.abs(dy) ? [[sx, 0], [0, sy]] : [[0, sy], [sx, 0]];
  for (var i = 0; i < tries.length; i++) { var d = tries[i]; if (!d[0] && !d[1]) continue; var nx = v.x + d[0], ny = v.y + d[1]; if (sim.pass(v.mt || 'foot', nx, ny) && !sim.occ[ny * sim.w + nx]) { sim.moveTo(v, nx, ny); return true; } }
  return false;
}

// ── 효과 하나씩 (pre: 엔진 효과보다 먼저) ──
var PRE = { wGather: 1, wBehind: 1, wPurify: 1 };
var FX = {
  wMore: function (sim, u, e, T, pw, c) {
    var hit = 0, said = false;
    T.forEach(function (v) { if (v.dead || !foe(u, v)) return; if (!cond(sim, u, v, e.when)) return; if (!said && e.say) { sim.say(u, e.say); said = true; } hitM(sim, u, v, e.m * pw, e); hit++; });
    if (hit) sim.emit({ t: 'wiMore', id: u.id, n: hit, k: e.when });
  },
  wEndure: function (sim, u, e, T) { T.forEach(function (v) { if (v.dead) return; v._wEnd = sim.t + (e.dur || 10); }); if (T.length) sim.emit({ t: 'wiMark', id: u.id, k: 'endure', ids: T.map(function (v) { return v.id; }) }); },
  wDodge: function (sim, u, e, T) {
    T.forEach(function (v) { if (v.dead) return; v._wDg = { n: e.n || 1, t: sim.t + (e.dur || 10), ctr: e.ctr || 0, ex: e.expose || 0 }; if (e.expose) (sim._wDgL || (sim._wDgL = [])).push(v); });
    sim.emit({ t: 'wiMark', id: u.id, k: 'dodge', ids: T.map(function (v) { return v.id; }) });
  },
  wAloft: function (sim, u, e) {
    var al = sim.units.filter(function (v) { return !v.dead && v.side === u.side && v.role !== 'shade'; }).sort(function (a, b) { return dist(u, a) - dist(u, b); }).slice(0, e.n || 3);
    al.forEach(function (v) { v._wAir = sim.t + (e.dur || 10); });
    sim.emit({ t: 'wiMark', id: u.id, k: 'aloft', ids: al.map(function (v) { return v.id; }), dur: e.dur || 10 });
  },
  wDeflect: function (sim, u, e) { if (u.dead) return; u._wDf = { t: sim.t + (e.dur || 6), p: Math.min(0.9, e.p || 0.5) }; sim.emit({ t: 'wiMark', id: u.id, k: 'deflect', ids: [u.id], dur: e.dur || 6 }); },
  wHold: function (sim, u, e, T) { var d = e.narrow && narrowAt(sim, u) ? e.narrow : e.dur || 1.5; T.forEach(function (v) { if (foe(u, v)) hold(sim, v, d, u); }); },
  wPullTo: function (sim, u, e, T, pw, c) {
    var n = 0;
    sim.units.forEach(function (v) {
      if (v.dead || v.veil || !foe(u, v) || dist(c, v) > (e.r || 3)) return;
      if (bossy(v)) { sim.emit({ t: 'resist', id: v.id, k: 'pull' }); return; }
      var moved = false; for (var k = 0; k < (e.n || 2); k++) { if (Math.abs(v.x - c.x) + Math.abs(v.y - c.y) <= 0) break; if (!step(sim, v, c.x, c.y)) break; moved = true; }
      if (moved) { n++; sim.emit({ t: 'knock', id: v.id, x: v.x, y: v.y, pull: 1 }); if (e.g) v.gauge = Math.min(100, (v.gauge || 0) + e.g); }
    });
    sim.emit({ t: 'wiPull', id: u.id, x: c.x, y: c.y, n: n });
  },
  wGather: function (sim, u, e, T, pw, c) {
    if (u.dead) return;
    var cnt = wetAt(sim, u) || nearKind(sim, u.x, u.y, 2, isWater) ? e.n || 3 : e.far || 1;
    var al = sim.units.filter(function (v) { return v !== u && !v.dead && v.side === u.side && v.role !== 'shade' && !bossy(v) && dist(u, v) <= 6; }).sort(function (a, b) { return dist(u, a) - dist(u, b); }).slice(0, cnt), jumped = [u];
    var p0 = sim.freeNear(c.x, c.y, u.mt || 'foot', 2); if (p0 && !DS.fpBig(u)) { sim.moveTo(u, p0.x, p0.y); sim.emit({ t: 'leap', id: u.id, x: u.x, y: u.y }); }
    al.forEach(function (v) { var p = sim.freeNear(c.x, c.y, v.mt || 'foot', 3); if (!p) return; sim.moveTo(v, p.x, p.y); sim.emit({ t: 'leap', id: v.id, x: v.x, y: v.y }); jumped.push(v); });
    jumped.forEach(function (v) { var ob = v.buffs.def; if (ob && ob.p > (e.p || 30)) return; v.buffs.def = { p: e.p || 30, t: e.dur || 12 }; sim.emit({ t: 'buff', id: v.id, s: 'def', p: e.p || 30 }); });
    sim.emit({ t: 'wiMark', id: u.id, k: 'gather', ids: jumped.map(function (v) { return v.id; }) });
  },
  wBehind: function (sim, u, e, T, pw, c, tgt) {
    if (!tgt || tgt.dead || u.dead || DS.fpBig(u) || DS.fpBig(tgt)) return;
    var dx = tgt.x - u.x, dy = tgt.y - u.y, sx = Math.abs(dx) >= Math.abs(dy) ? (dx >= 0 ? 1 : -1) : 0, sy = sx ? 0 : (dy >= 0 ? 1 : -1), bx = tgt.x + sx, by = tgt.y + sy;
    if (sim.pass(u.mt || 'foot', bx, by) && !sim.occ[by * sim.w + bx]) { sim.moveTo(u, bx, by); u.face = tgt.x >= u.x ? 1 : -1; sim.emit({ t: 'leap', id: u.id, x: u.x, y: u.y }); }
  },
  wTop: function (sim, u, e, T, pw, c, tgt, top) { if (top && !top.dead) { hitM(sim, u, top, e.m * pw, e); sim.emit({ t: 'wiMore', id: u.id, n: 1, k: 'top', tid: top.id }); } },
  wFlurry: function (sim, u, e, T, pw, c, tgt) {
    var cur = tgt || T[0], n = e.n || 3;
    for (var i = 0; i < n && !u.dead; i++) {
      if (!cur || cur.dead) { cur = null; var bd = 99; sim.units.forEach(function (v) { if (v.dead || v.veil || !foe(u, v)) return; var d = dist(u, v); if (d <= (e.r || 2) && d < bd) { bd = d; cur = v; } }); if (!cur) break; }
      hitM(sim, u, cur, e.m * pw, e); sim.emit({ t: 'wiStab', id: u.id, tid: cur.id, i: i });
    }
  },
  wStasis: function (sim, u, e, T) {
    T.forEach(function (v) { if (v.dead || !foe(u, v)) return; var d = v.role === 'boss' ? (e.dur || 3) / 2 : e.dur || 3; v._wSt = { t: sim.t + d, acc: 0, by: u.id, k: e.k || 0 }; hold(sim, v, d, u); (sim._wStL || (sim._wStL = [])).push(v); sim._wTk = 1; });
  },
  wCover: function (sim, u, e) {
    if (u.dead) return; var best = null, br = 2;
    sim.units.forEach(function (v) { if (v === u || v.dead || v.side !== u.side || v.role === 'shade' || dist(u, v) > (e.r || 3)) return; var r = v.hp / (v.mhp || 1) + (v.role === 'cmd' ? -0.05 : 0); if (r < br) { br = r; best = v; } });
    if (best) { best._wCv = { by: u.id, t: sim.t + (e.dur || 10), k: e.k || 1.3 }; sim.emit({ t: 'wiMark', id: u.id, k: 'cover', ids: [best.id] }); }
  },
  wPurify: function (sim, u, e, T, pw) {
    T.forEach(function (v) { if (v.dead) return; var n = 0, k; for (k in v.st) n++; for (k in v.buffs) if (v.buffs[k].p < 0) n++; sim.healSay(v, v.mhp / (v.hpK || 1) * ((e.b0 || 3) + (e.per || 8) * n) / 100 * pw); });
  },
  wHealPct: function (sim, u, e, T, pw) { T.forEach(function (v) { if (!v.dead) sim.healSay(v, v.mhp / (v.hpK || 1) * (e.p || 10) / 100 * pw); }); },
  wMhp: function (sim, u, e, T) {
    T.forEach(function (v) { if (v.dead || v.role === 'shade') return; var p = e.p || 8, was = v._wMhp || 0; if (was >= p) return; var a = Math.round(v.mhp / (1 + was / 100) * (p - was) / 100); v.mhp += a; v.hp += a; v._wMhp = p; sim.emit({ t: 'heal', id: v.id, v: a, wMhp: p }); });
  },
  wDmgN: function (sim, u, e, T, pw) { var n = T.filter(function (v) { return !v.dead && foe(u, v); }).length, k = 1 + (e.per || 0.1) * Math.max(0, Math.min(n, e.cap || 6) - 1); T.forEach(function (v) { if (foe(u, v)) hitM(sim, u, v, e.m * pw * k, e); }); if (n > 1) sim.emit({ t: 'wiMore', id: u.id, n: n, k: 'count' }); },
  wFF: function (sim, u, e, T, pw, c, tgt, top, tiles) {
    var hit = 0; (tiles || []).forEach(function (t) { var v = sim.occ[t[1] * sim.w + t[0]]; if (!v || v === u || v.dead || v.side !== u.side) return; soft(sim, v, sim.calc(u, v, e.m || 0.3, e.type || null, e.stat), u); hit++; });
    if (hit && e.say) sim.say(u, e.say);
  },
  wWetZap: function (sim, u, e, T, pw, c, tgt, top, tiles, hits) {
    var done = {};
    (hits || []).forEach(function (v) { if (!foe(u, v) || !(kindAt(sim, v.x, v.y) && isWater(kindAt(sim, v.x, v.y)) || (v.st && v.st.wet))) return; sim.units.forEach(function (a) { if (a.dead || a === u || a.side !== u.side || done[a.id] || dist(a, v) > 1) return; done[a.id] = 1; soft(sim, a, sim.calc(u, a, e.m || 0.3, 'magic'), u); sim.emit({ t: 'chain', id: u.id, a: v.id, b: a.id }); }); });
  },
  wKillG: function (sim, u, e, T, pw, c, tgt, top, tiles, hits) {
    var n = 0, seen = {}; (hits || []).forEach(function (v) { if (v.dead && !seen[v.id] && foe(u, v)) { seen[v.id] = 1; n++; } });
    if (n && !u.dead) { var g0 = u.gauge; u.gauge = Math.min(100, u.gauge + (e.v || 30) * n); if (u.gauge > g0) sim.emit({ t: 'gauge', id: u.id, v: Math.round(u.gauge - g0), by: u.id }); }
  },
  wRaise: function (sim, u, e, T, pw, c) {
    if (u.dead || sim.result) return;
    var best = null, bs = -1;
    sim.units.forEach(function (v) { if (!v.dead || v.gone || v._wRaised || v.side === u.side || v.side === 'neutral' || v.role === 'shade' || bossy(v) || v.boomed) return; if (dist(c, v) > (e.r || 5)) return; var s = (v.mhp || 0) - (sim.t - (v.deadT || 0)) * 0.1; if (s > bs) { bs = s; best = v; } });
    var nu = null, life = e.life || 8, k = e.k || 0.6;
    if (best) {
      best._wRaised = 1;
      life += Math.min(8, Math.round((best.mhp || 1) / Math.max(1, u.mhp) * 4));
      var s = { side: u.side, role: 'summon', owner: u.id, type: best.type, name: '일어난 ' + (best.name || '적'), L: best.L || u.L, look: (best.look || ['skeleton', 1]).slice(), hp: Math.round(best.mhp * k), mp: 0, mmp: 0,
        atk: Math.round((best.atk || u.mag) * k), mag: Math.round((best.mag || 0) * k), def: Math.round((best.def || 0) * k), res: Math.round((best.res || 0) * k), spd: best.spd || 10, mv: best.mv || 1, mt: best.mt || 'foot',
        rng: (best.rng || [1, 1]).slice(), atkKind: best.atkKind || 'melee', dtype: best.dtype || 'phys', kind: best.kind, tags: (best.tags || []).slice(), basic: best.basic || 1, life: life, x: best.x, y: best.y, wiRaised: 1 };
      s.mhp = s.hp; nu = sim.add(s);
    } else {
      var m = DS.MERCS.m_skeleton;
      if (m) { var s2 = { side: u.side, role: 'summon', owner: u.id, type: 'm_skeleton', name: '부리던 저주령', L: u.L, look: ['m_skeleton', 1], hp: Math.round(u.mhp * k), mp: 0, mmp: 0, atk: Math.round(u.mag * k), mag: Math.round(u.mag * k), def: Math.round(u.def * (k + 0.2)), res: Math.round(u.res * k), spd: m.spd, mv: m.mv, mt: m.mt, rng: m.rng.slice(), atkKind: m.atk, dtype: m.dtype, kind: m.kind, tags: (m.tags || []).slice(), life: life, x: c.x, y: c.y };
        s2.mhp = s2.hp; nu = sim.add(s2); }
    }
    if (nu) { nu.aggro = true; nu.gauge = 50; nu.wiPop = { r: 1, p: 0.06 }; sim.emit({ t: 'wiRaise', id: u.id, tid: nu.id, x: nu.x, y: nu.y, from: best ? best.id : null }); }
  },
  wWall: function (sim, u, e, T, pw, c) {
    var p = sim.pass('foot', c.x, c.y) && !sim.occ[c.y * sim.w + c.x] ? { x: c.x, y: c.y } : null;
    if (!p) [[1, 0], [-1, 0], [0, 1], [0, -1]].some(function (d) { var x = c.x + d[0], y = c.y + d[1]; if (sim.pass('foot', x, y) && !sim.occ[y * sim.w + x]) { p = { x: x, y: y }; return true; } return false; });
    if (!p) return;
    if (!sim.block) sim.block = new Uint8Array(sim.w * sim.h);
    var i = p.y * sim.w + p.x; if (sim.block[i]) return;
    sim.block[i] = 1; (sim._wWall || (sim._wWall = [])).push({ i: i, t: sim.t + (e.dur || 4) }); sim._wTk = 1;
    sim.emit({ t: 'wiWall', id: u.id, x: p.x, y: p.y, dur: e.dur || 4 });
  },
  wGold: function (sim, u, e, T, pw, c, tgt, top, tiles) {
    var n = 0; (tiles || []).forEach(function (t) { var v = sim.occ[t[1] * sim.w + t[0]]; if (v && !v.dead && v !== u && v.side === u.side && v.role !== 'shade') n++; });
    n = Math.min(3, n); if (!n) return;
    var g = Math.round((e.v || 5) * (1 + (u.L || 1) / 10)) * n, G = DS.G;
    sim.emit({ t: 'wiGold', id: u.id, v: g, n: n });
    if (u.side === 'ally' && (sim.mode === 'zone' || sim.mode === 'scn') && G && G.sim === sim && G.save && !sim.wiNoGold) { G.save.gold = (G.save.gold || 0) + g; if (G.gain) G.gain.gold = (G.gain.gold || 0) + g; }
  }
};
DS.WI_FX2 = FX;
function custom(S) { if (S._wX == null) { S._wX = (S.eff || []).some(function (e) { return FX[e.t]; }) ? 1 : 0; } return S._wX; }

// ── 기술 풀기: 새 효과 · 외침 없음(noShout) · 좋은 효과를 받지 않음(noBuff) ──
var res0 = P.resolve;
function snap(sim, u, pu) {
  var out = null, nb = sim._wNBv === sim._ver ? sim._wNB : (sim._wNBv = sim._ver, sim._wNB = sim.units.filter(function (v) { var p = pas(v); return p && p.noBuff; }));
  if (pu && pu.noShout) sim.units.forEach(function (v) { if (v !== u && !v.dead && v.side === u.side) (out || (out = [])).push({ v: v, b: shallow(v.buffs), g: v.gauge, uc: v.uc }); });
  else if (nb.length) nb.forEach(function (v) { if (v !== u && !v.dead && v.side === u.side) (out || (out = [])).push({ v: v, b: shallow(v.buffs) }); });
  return out;
}
function shallow(b) { var o = {}; for (var k in b) o[k] = b[k]; return o; }
function revert(sim, list) {
  list.forEach(function (r) {
    var v = r.v, k, n = 0; if (v.dead) return;
    for (k in v.buffs) { var b = v.buffs[k]; if (b === r.b[k] || !(b.p > 0 || k === 'shd')) continue; if (r.b[k]) v.buffs[k] = r.b[k]; else delete v.buffs[k]; n++; }
    if (r.g != null && v.gauge > r.g) { v.gauge = r.g; n++; }
    if (r.uc != null && (v.uc || 0) > (r.uc || 0)) { v.uc = r.uc; n++; }
    if (n) sim.emit({ t: 'resist', id: v.id, k: 'wi' });
  });
}
P.resolve = function (u, id, tiles, unitTgt, o) {
  var S = SK[id];
  if (!S || (!this._wOn && !custom(S))) return res0.apply(this, arguments);
  var pu = pas(u), sv = (pu && pu.noShout) || this._wOn ? snap(this, u, pu) : null;
  if (!custom(S)) { var r0 = res0.apply(this, arguments); if (sv) revert(this, sv); return r0; }
  on(this);
  var self = this, EF = o && o.eff ? o.eff : S.eff, bi = o && o.b != null ? o.b : -1, pw = pwOf(u, S, id), c = center(this, u, tiles, unitTgt);
  var mine = EF.filter(function (e) { return FX[e.t] && !(bi >= 0 && (e.b || 0) !== bi); });
  function vsNow() { if (o && o.vs) return o.vs.filter(function (v) { return !v.dead; }); if ((S.tg === 'enemy' || S.tg === 'ally') && unitTgt) return unitTgt.dead ? [] : [unitTgt]; return self.victims(u, S, tiles); }
  var tgt = unitTgt && !unitTgt.dead ? unitTgt : null;
  mine.forEach(function (e) { if (PRE[e.t]) { try { FX[e.t](self, u, e, grpOf(self, u, e, vsNow(), tgt), pw, c, tgt, null, tiles, []); } catch (x) { if (DS.DEBUG) throw x; } } });
  var vs0 = vsNow(), top = null;
  vs0.forEach(function (v) { if (!foe(u, v)) return; if (!top || (v.role === 'boss') > (top.role === 'boss') || ((v.role === 'boss') === (top.role === 'boss') && (v.mhp || 0) > (top.mhp || 0))) top = v; });
  var hl0 = this._wHL, hu0 = this._wHU, hits = []; this._wHL = hits; this._wHU = u;
  var r;
  try { r = res0.apply(this, arguments); }
  finally { this._wHL = hl0; this._wHU = hu0; }
  mine.forEach(function (e) {
    if (PRE[e.t]) return;
    try { var T = grpOf(self, u, e, vs0.filter(function (v) { return !v.dead || e.t === 'wKillG'; }), tgt); FX[e.t](self, u, e, T, pw, c, tgt && !tgt.dead ? tgt : null, top, tiles, hits); } catch (x) { if (DS.DEBUG) throw x; }
  });
  if (sv) revert(this, sv);
  return r;
};

// ── 맞을 때 ──
var hurt0 = P.hurt;
function melee(src, v) { return dist(src, v) <= 1; }
P.hurt = function (v, dmg, src, o) {
  if (!this._wOn || v.dead) return hurt0.apply(this, arguments);
  o = o || {};
  var t = this.t, self = this;
  if (this._wHL && src === this._wHU && src) this._wHL.push(v);
  // 분신은 맞으면 사라진다 (주인의 게이지)
  if (v._wPop && src && src.side !== v.side && dmg > 0) { var ow = this.byId[v.owner]; this.emit({ t: 'miss', id: v.id, by: src.id }); this.kill(v, src); if (ow && !ow.dead) { var g0 = ow.gauge; ow.gauge = Math.max(0, ow.gauge - v._wPop); this.emit({ t: 'gauge', id: ow.id, v: Math.round(ow.gauge - g0), by: src.id }); } return; }
  // 멈춘 동안의 피해는 쌓인다
  if (v._wSt && v._wSt.t > t && dmg > 0) { v._wSt.acc += dmg; this.emit({ t: 'wiSt', id: v.id, by: v._wSt.by, v: Math.round(v._wSt.acc) }); return; }
  // 하늘을 나는 이: 땅의 위험 · 용암 · 붙어 때리기
  if (v._wAir > t && (o.hz || (!src && o.type === 'fire') || (src && !o.refl && src.side !== v.side && melee(src, v)))) { this.emit({ t: 'miss', id: v.id, by: src ? src.id : null }); return; }
  // 피한다 (되치기)
  var D = v._wDg;
  if (D && D.n > 0 && D.t > t && src && src !== v && src.side !== v.side && !o.refl && !dot(o)) {
    D.n--; this.emit({ t: 'miss', id: v.id, by: src.id });
    if (D.ctr && !src.dead && !this.result && dist(v, src) <= 2) this.hurt(src, this.calc(v, src, D.ctr), v, { type: v.dtype || 'phys', refl: true });
    return;
  }
  // 대신 받는다
  var C = v._wCv;
  if (C && C.t > t && !o.cov && src && dmg > 0) { var cu = this.byId[C.by]; if (cu && !cu.dead && cu !== v) { this.emit({ t: 'wiCover', id: cu.id, tid: v.id }); return this.hurt(cu, o.pool ? DS.tempoRound(o.pool,'cover',dmg*C.k) : Math.max(1, Math.round(dmg * C.k)), src, { type: o.type, refl: true, cov: 1, repeat:o.repeat }); } }
  // 멀리서 온 공격을 되돌린다
  var F = v._wDf;
  if (F && F.t > t && src && src.side !== v.side && !o.refl && !dot(o) && dist(src, v) > 1 && dmg > 0) { var back = o.pool ? DS.tempoRound(o.pool,'deflect',dmg*F.p) : Math.round(dmg * F.p); dmg -= back; if (back > 0 && !src.dead) { this.emit({ t: 'wiDeflect', id: v.id, tid: src.id }); this.hurt(src, back, v, { type: 'reflect', refl: true }); } if (dmg <= 0) return; }
  // 몸에 붙은 약점 · 세기
  var pv = pas(v), ps = src ? pas(src) : null;
  if (ps && ps.dealK && src !== v) dmg *= ps.dealK;
  if (pv && src && src !== v && !dot(o)) {
    if (pv.heel && (src.x - v.x) * (v.face || 1) < 0) { dmg *= pv.heel; this.emit({ t: 'weak', id: v.id, k: 'heel' }); }
    if (pv.meleeK && melee(src, v) && !o.refl) dmg *= pv.meleeK;
  }
  if (this._wDgL && this._wDgL.length && (this.five || v.side !== 'enemy') && src) {      // 피하는 이 곁의 아군은 더 맞는다
    this._wDgL = this._wDgL.filter(function (a) { return !a.dead && a._wDg && a._wDg.t > t; });
    if (this._wDgL.some(function (a) { return a !== v && a.side === v.side && dist(a, v) <= 2; })) dmg *= 1 + Math.max.apply(null, this._wDgL.map(function (a) { return a._wDg.ex || 0; }));
  }
  dmg = o.pool ? DS.tempoRound(o.pool,'weakness',dmg) : Math.round(dmg);
  // 한 번 버틴다
  if (v._wEnd > t && dmg >= v.hp && v.hp > 0 && !(v.buffs && v.buffs.shd && v.buffs.shd.p >= dmg)) { dmg = Math.max(0, v.hp - 1); v._wEnd = 0; this.say(v, '버틴다!'); this.emit({ t: 'wiMark', id: v.id, k: 'endured', ids: [v.id] }); }
  return hurt0.call(this, v, dmg, src, o);
};
var heal0 = P.heal;
P.heal = function (v, amt, quiet, healer) {
  if (this._wOn && !v.dead) { var pv = pas(v); if (pv && pv.healK) amt *= pv.healK; if (v._wHc && v._wHc.t > this.t) amt *= v._wHc.k; }
  return heal0.call(this, v, amt, quiet, healer);
};
var kill0 = P.kill;
P.kill = function (v, by) {
  var pop = !v.dead && v.wiPop && !v._popd;
  var r = kill0.apply(this, arguments);
  if (pop && v.dead) {
    v._popd = 1; var self = this, n = 0;
    this.units.forEach(function (a) { if (a === v || a.dead || a.side !== v.side || a.role === 'shade' || dist(a, v) > v.wiPop.r) return; soft(self, a, a.mhp * v.wiPop.p, null); n++; });
    this.emit({ t: 'wiPop', id: v.id, by: v.owner || null, x: v.x, y: v.y, n: n });
  }
  return r;
};

// ── 걸 때: 물 위에서 못 쓰는 이 · 덧효과 ──
var cast0 = P.cast, sayT = {};
P.cast = function (u, id, tgt, free) {
  var S = SK[id];
  if (!S || !S.ult) return cast0.apply(this, arguments);
  var pu = pas(u);
  if (pu && pu.dryCast && !free && u.ult === id && isWater(kindAt(this, u.x, u.y))) { if (this.t - (u._wDryT == null ? -9 : u._wDryT) > 4) { u._wDryT = this.t; this.say(u, '물에서는 힘이 빠진다'); } return false; }
  if (!S.wx || !S.wi) return cast0.apply(this, arguments);
  var n0 = this.units.length, ok = cast0.apply(this, arguments);
  if (!ok) return ok;
  var self = this;
  S.wx.forEach(function (x) {
    try {
      if (x.k === 'busy' && !u.dead) { u.busy = Math.max(u.busy || 0, x.v || 2); self.emit({ t: 'wiMark', id: u.id, k: 'busy', ids: [u.id], dur: x.v || 2 }); }
      else if (x.k === 'hoarse' && !u.dead) { on(self); if (!u._wHo) { u._wHo = { r0: u.ultR }; u.ultR = (u.ultR || 1) * (x.k2 || 0.5); (self._wHoL || (self._wHoL = [])).push(u); } u._wHo.t = self.t + (x.dur || 20); self._wTk = 1; self.emit({ t: 'wiMark', id: u.id, k: 'hoarse', ids: [u.id], dur: x.dur || 20 }); }
      else if (x.k === 'healcut' && !u.dead) { on(self); u._wHc = { t: self.t + (x.dur || 15), k: x.k2 || 0.5 }; self.emit({ t: 'wiMark', id: u.id, k: 'healcut', ids: [u.id], dur: x.dur || 15 }); }
      else if (x.k === 'sour') {
        var best = null, bd = 99; self.units.forEach(function (v) { if (v === u || v.dead || v.side !== u.side || v.role === 'summon' || v.role === 'shade') return; var d = dist(u, v); if (d < bd) { bd = d; best = v; } });
        if (best) { var g0 = best.gauge; best.gauge = Math.max(0, best.gauge - (x.v || 20)); self.emit({ t: 'gauge', id: best.id, v: Math.round(best.gauge - g0), by: u.id }); if (x.p) { best.buffs.atk = { p: x.p, t: x.dur || 8 }; self.emit({ t: 'buff', id: best.id, s: 'atk', p: x.p }); } self.emit({ t: 'wiMark', id: u.id, k: 'sour', ids: [best.id] }); }
      }
      else if (x.k === 'clone' && x.pop) { on(self); for (var i = n0; i < self.units.length; i++) { var c = self.units[i]; if (c && c.owner === u.id && c.role === 'summon') c._wPop = x.pop; } }
    } catch (e) { if (DS.DEBUG) throw e; }
  });
  return ok;
};
// 박자를 나눈 분신: 걸 때가 아니라 첫 박자에 생긴다 → 부를 때 주인의 표를 본다
var add1 = P.add;
P.add = function (s) {
  var u = add1.apply(this, arguments);
  if (u && u.role === 'summon' && u.owner && !u._wPop) { var ow = this.byId[u.owner], S = ow && ow.ult ? SK[ow.ult] : null; if (S && S.wx && ow._wiS === ow.ult) S.wx.forEach(function (x) { if (x.k === 'clone' && x.pop) u._wPop = x.pop; }); if (u._wPop) on(this); }
  return u;
};

// ── 틱: 멈춤이 풀린다 · 목이 돌아온다 · 바위가 걷힌다 ──
var tick0 = P.tick;
P.tick = function (dt) {
  var r = tick0.apply(this, arguments);
  if (!this._wTk) return r;
  var t = this.t, self = this, live = 0;
  if (this._wStL && this._wStL.length) {
    this._wStL = this._wStL.filter(function (v) {
      var S0 = v._wSt; if (!S0) return false;
      if (!v.dead && S0.t > t && !self.result) { live++; return true; }
      delete v._wSt;
      if (!v.dead && S0.acc > 0 && !self.result) { var by = self.byId[S0.by]; self.emit({ t: 'wiStEnd', id: v.id, by: S0.by, v: Math.round(S0.acc * (1 + S0.k)) }); self.hurt(v, Math.max(1, Math.round(S0.acc * (1 + S0.k))), by && !by.dead ? by : null, { type: 'magic', refl: true }); }
      return false;
    });
  }
  if (this._wHoL && this._wHoL.length) {
    this._wHoL = this._wHoL.filter(function (u) { var H = u._wHo; if (!H) return false; if (H.t > t && !u.dead) { live++; return true; } if (H.r0 == null) delete u.ultR; else u.ultR = H.r0; delete u._wHo; return false; });
  }
  if (this._wWall && this._wWall.length) {
    this._wWall = this._wWall.filter(function (w) { if (w.t > t && !self.result) { live++; return true; } if (self.block) self.block[w.i] = 0; self.emit({ t: 'wiWallEnd', i: w.i }); return false; });
  }
  if (!live) this._wTk = 0;
  return r;
};
// 싸움이 끝나 박자를 거둘 때 바위도 걷는다 (판이 들판처럼 이어져도 막힌 칸이 남지 않게)
var sc0 = P.seqClear;
if (sc0) P.seqClear = function () { var r = sc0.apply(this, arguments); var self = this; if (this._wWall && this._wWall.length) { this._wWall.forEach(function (w) { if (self.block) self.block[w.i] = 0; }); this._wWall = []; } return r; };
keep(P.add, add1); keep(P.resolve, res0); keep(P.hurt, hurt0); keep(P.heal, heal0); keep(P.kill, kill0); keep(P.cast, cast0); keep(P.tick, tick0); if (sc0) keep(P.seqClear, sc0);

// ── 아이를 낳지 못하는 위인 (con.noKid): 그 부부의 해는 지나가되 아이는 오지 않는다 ──
// 가계도 줄의 위인 id: 적힌 칸(p.wi) · 아직 적히지 않은 산 사람이면 그 부대원 줄 · 맹주 줄 (가계도 줄은 혼인 때 늦게 생기기도 한다)
function own2(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
DS.wiOfP = function (s, p) {
  if (!p || typeof p !== 'object') return '';
  if (typeof p.wi === 'string' && own2(W, p.wi)) return p.wi;
  if (p.st === 'live' || p.st === 'young') {
    var ms = s && Array.isArray(s.mercs) ? s.mercs : [], i; if (p.m) for (i = 0; i < ms.length; i++) if (ms[i] && ms[i].id === p.m) return typeof ms[i].wi === 'string' && own2(W, ms[i].wi) ? ms[i].wi : '';
    var c = p.c != null && s && s.chars ? s.chars[p.c] : null; if (c && +c.id === +s.hero && c.ps && typeof c.ps.wi === 'string' && own2(W, c.ps.wi)) return c.ps.wi;
  }
  return '';
};
var noKidS = null;
function noKidP(p) { var id = DS.wiOfP(noKidS, p), w = id && W[id]; return w && w.con && w.con.noKid ? w : null; }
function lordPair(s) {
  var L = s && s.lin, P2 = L && L.P, ch = s && s.chars && s.chars[s.hero], hp = ch && ch.pid && P2 ? P2[ch.pid] : null, sp = hp && hp.sp ? P2[hp.sp] : null;
  return hp && sp ? { hp: hp, sp: sp, L: L } : null;
}
DS.wiNoKid = function (s) { var q = lordPair(s); noKidS = s; try { return q ? noKidP(q.hp) || noKidP(q.sp) : null; } finally { noKidS = null; } };
var by0 = DS.linBirthYear;
if (by0) DS.linBirthYear = function (s) {
  var w = null; try { w = DS.wiNoKid(s); } catch (x) { w = null; }
  if (!w) return by0.apply(this, arguments);
  try {
    var q = lordPair(s), key = Math.min(q.hp.id, q.sp.id) + ':' + Math.max(q.hp.id, q.sp.id), b = q.L.bd && q.L.bd[key], Y = (DS.AGE && DS.AGE.year) || 600, now = (s.cal && s.cal.t) || 0;
    if (b && b.w != null && isFinite(+b.w)) b.y = Math.max(b.y || 0, Math.floor((now - b.w) / Y));
  } catch (x) { if (DS.DEBUG) throw x; }
  return [];
};
var bb0 = DS.linBirthBlock;
if (bb0) DS.linBirthBlock = function (s, hpid) { var w = null; try { w = DS.wiNoKid(s); } catch (x) {} if (!w) return bb0.apply(this, arguments); var c = w.n.charCodeAt(w.n.length - 1), j = c >= 0xac00 && c <= 0xd7a3 && (c - 0xac00) % 28 ? '은' : '는'; return w.n + j + ' 아이를 낳지 못한다'; };
})();
