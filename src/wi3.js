// 전민 2.19 「위인」 셋째 묶음의 엔진 몫: 새 효과 넷 · 새 약점 배율 셋 · 몸에 붙은 약점 하나 (화면 없이도 돈다)
//   wi2.js 처럼 다른 위인도 다시 쓸 수 있게 일반 꼴로 둔다. 표에 적기만 하면 된다 (wi_data3.js 머리글).
// ── 새 효과 (sk.eff 한 줄 · b 박자 · to/r/at 무리 칸은 엔진과 같다) ──
//   wWish    { n, hp, atk, m }  지니의 소원 n 개 (겹치지 않게 고른다): 아군 모두 체력 hp% · 아군 모두 공격 +atk% (10초) · 맞은 적에게 m 배 더
//   wSummonAt{ type, n, dur, k, ka, kh } 겨눈 자리에 부하 n 을 dur 초 부른다 (세기는 쓰는 이의 공격 · 마공 가운데 큰 쪽 × ka)
//   wDoom    { dur, m, type }   맞은 적의 몸에 dur 초 뒤 터지는 피해 m 을 심는다 (그 사이 쓰러지거나 싸움이 끝나면 없다)
//   wFour    { p, dur }         아군마다 병과(체질)에 맞춰 공격 · 방어 · 빠르기 +p% 또는 체력 p% 가운데 하나
// ── 새 약점 배율 (con.k) ── learn 쓸수록 세다 · tick 싸움이 길면 약하다 · late 싸움이 길면 세다
// ── 몸에 붙은 약점 (con.u) ── hurtK 받는 피해 배율
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var P = DS.Sim && DS.Sim.prototype, FX = DS.WI_FX2, CON = DS.WI_CON, keep = DS.wiKeep, pas = DS.wiPas;
if (!P || !FX || !CON || !keep || !pas) return;
var dist = DS.fpDist || function (a, b) { return Math.abs(a.x - b.x) + Math.abs(a.y - b.y); };
function foe(u, v) { return v.side !== u.side && v.side !== 'neutral'; }
function mates(sim, u) { return sim.units.filter(function (v) { return !v.dead && !v.veil && v.side === u.side && v.role !== 'shade'; }); }
function hitM(sim, u, v, m, e) { if (v.dead) return 0; var d = sim.calc(u, v, m, e.type || null, e.stat); sim.hurt(v, d, u, { type: e.type || u.dtype }); return d; }
function buffUp(sim, v, s, p, dur) { var ob = v.buffs[s]; if (ob && ob.p > p && ob.t > 2) return; v.buffs[s] = { p: p, t: dur }; sim.emit({ t: 'buff', id: v.id, s: s, p: p }); }
// 이 싸움이 붙은 지 몇 초 (들판에서는 싸움마다 새로 센다 · 싸움 표시가 없는 판은 판이 열린 때부터)
function since(sim) { return Math.max(0, (sim.t || 0) - (sim._wCbT != null ? sim._wCbT : 0)); }

// ── 새 약점 배율 ──
CON.learn = function (sim, u) { var n = u._wiN || 0; return n <= 1 ? [0.75, '아직 서툴다'] : n >= 3 ? [1.2, '배운 만큼 세다'] : [1, '']; };
CON.tick = function (sim) { var s = since(sim); return s < 20 ? [1.2, '막 시작한 싸움'] : s > 60 ? [0.7, '시가가 다 탔다'] : [1, '']; };
CON.late = function (sim) { var k = 0.7 + 0.6 * Math.min(1, since(sim) / 40); k = Math.round(k * 100) / 100; return [k, k >= 1.1 ? '마법사가 왔다' : k <= 0.9 ? '아직 오는 중' : '']; };

// ── 새 효과 ──
var WISH = [{ k: 'hp', say: '지니: 모두 나아라!' }, { k: 'atk', say: '지니: 힘을 내라!' }, { k: 'hit', say: '지니: 한 번 더!' }];
FX.wWish = function (sim, u, e, T, pw, c, tgt, top, tiles, hits) {
  if (u.dead) return;
  var pool = WISH.slice(), got = [], n = Math.min(pool.length, e.n || 1);
  for (var i = 0; i < n; i++) got.push(pool.splice(Math.floor(sim.rand() * pool.length) % pool.length, 1)[0]);
  var vs = [], seen = {};
  (hits || []).concat(T || []).forEach(function (v) { if (!v.dead && foe(u, v) && !seen[v.id]) { seen[v.id] = 1; vs.push(v); } });
  got.forEach(function (w) {
    sim.say(u, w.say);
    if (w.k === 'hp') mates(sim, u).forEach(function (v) { sim.healSay(v, v.mhp / (v.hpK || 1) * (e.hp || 15) / 100 * pw); });
    else if (w.k === 'atk') mates(sim, u).forEach(function (v) { buffUp(sim, v, 'atk', e.atk || 25, 10); });
    else vs.forEach(function (v) { hitM(sim, u, v, (e.m || 1.2) * pw, e); });
  });
  sim.emit({ t: 'wiWish', id: u.id, ks: got.map(function (w) { return w.k; }) });
};
FX.wSummonAt = function (sim, u, e, T, pw, c) {
  if (u.dead || sim.result) return;
  var m = DS.MERCS && DS.MERCS[e.type || 'm_sword']; if (!m) return;
  var k = e.k || 0.5, pow = Math.max(u.atk || 0, u.mag || 0), out = [];
  for (var i = 0; i < (e.n || 2); i++) {
    var s = { side: u.side, role: 'summon', owner: u.id, type: e.type || 'm_sword', name: m.name, L: u.L, look: [e.type || 'm_sword', 1], hp: Math.round(u.mhp * (e.kh || k)), mp: 0, mmp: 0,
      atk: Math.round(pow * (e.ka || k)), mag: Math.round((u.mag || 0) * k), def: Math.round((u.def || 0) * (e.kd || k + 0.2)), res: Math.round((u.res || 0) * k), spd: m.spd, mv: m.mv, mt: m.mt,
      rng: m.rng.slice(), atkKind: m.atk, dtype: m.dtype, kind: m.kind, tags: (m.tags || []).slice(), life: e.dur || 10, x: c.x, y: c.y };
    if (u.side === 'enemy') { s.grp = u.grp; s.summoned = true; }
    s.mhp = s.hp;
    var nu = sim.add(s); if (nu) { nu.aggro = true; nu.gauge = 40; out.push(nu.id); }
  }
  if (out.length) sim.emit({ t: 'wiSummonAt', id: u.id, x: c.x, y: c.y, ids: out });
};
FX.wDoom = function (sim, u, e, T, pw) {
  var L = sim._wDmL || (sim._wDmL = []), dur = e.dur || 3;
  T.forEach(function (v) {
    if (v.dead || !foe(u, v)) return;
    var d = sim.calc(u, v, (e.m || 1.5) * pw, e.type || null, e.stat);
    L.push({ v: v, by: u, d: d, t: sim.t + dur, type: e.type || u.dtype || 'phys' });
    sim.emit({ t: 'wiDoom', id: v.id, by: u.id, dur: dur });
  });
};
var FOUR = { inf: 'def', pike: 'def', mar: 'def', cav: 'quick', fly: 'quick', arc: 'quick', cle: 'atk', sha: 'atk', mon: 'heal', mag: 'heal' };
var FOURM = { m_sword: 'def', m_pike: 'def', m_lancer: 'quick', m_archer: 'quick', m_templar: 'heal', m_sister: 'heal' };
var FOURS = ['atk', 'def', 'quick', 'heal'];
function fourOf(v) {
  var c = v.cls || ''; if (FOUR[c]) return FOUR[c];
  if (FOURM[v.type]) return FOURM[v.type];
  var h = 0, s = String(v.type || v.id || ''); for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return FOURS[Math.abs(h) % 4];
}
FX.wFour = function (sim, u, e, T, pw) {
  var p = e.p || 20, dur = e.dur || 12, n = 0;
  T.forEach(function (v) {
    if (v.dead || v.side !== u.side || v.role === 'shade') return;
    var k = fourOf(v); n++;
    if (k === 'heal') sim.healSay(v, v.mhp / (v.hpK || 1) * p / 100 * pw); else buffUp(sim, v, k, p, dur);
  });
  if (n) sim.emit({ t: 'wiFour', id: u.id, n: n });
};

// ── 몸에 붙은 약점: 받는 피해 ──
var hurt0 = P.hurt;
P.hurt = function (v, dmg, src, o) {
  if (this._wOn && !v.dead && dmg > 0 && src && src !== v && !(o && (o.soft || o.hz))) { var pv = pas(v); if (pv && pv.hurtK) dmg = o && o.pool ? DS.tempoRound(o.pool,'hurtK',dmg*pv.hurtK) : Math.round(dmg * pv.hurtK); }
  return hurt0.apply(this, [v, dmg, src, o]);
};
// ── 틱: 싸움이 붙은 때를 적는다 · 심어 둔 피해가 터진다 ──
var tick0 = P.tick;
P.tick = function (dt) {
  var r = tick0.apply(this, arguments);
  if (this.combat) { if (!this._wCb) { this._wCb = 1; this._wCbT = this.t; } } else if (this._wCb) this._wCb = 0;
  var L = this._wDmL;
  if (L && L.length) {
    var t = this.t, self = this;
    if (this.result) { this._wDmL = []; return r; }
    this._wDmL = L.filter(function (D) {
      if (D.v.dead || D.by.sky && D.by.dead) return false;      // 같은 틱의 앞선 폭발로 천마가 바뀐 경우
      if (D.t > t) return true;
      if (!self.result) { self.emit({ t: 'wiDoomEnd', id: D.v.id, by: D.by.id, v: Math.round(D.d) }); self.hurt(D.v, Math.max(1, Math.round(D.d)), D.by.dead ? null : D.by, { type: D.type, refl: true }); }
      return false;
    });
  }
  return r;
};
var sc0 = P.seqClear;
if (sc0) { P.seqClear = function () { this._wDmL = []; return sc0.apply(this, arguments); }; keep(P.seqClear, sc0); }
keep(P.hurt, hurt0); keep(P.tick, tick0);
})();
