// 필살기 대개편 (sk2) 의 틀: 영웅마다 쓰임새가 다른 필살기. 설계는 docs/sk2/README.md, 만드는 법은 docs/sk2/BUILD.md
//   이 파일은 틀만 둔다. 영웅은 sk2_<묶음>.js 가 K.hero(id, { arch, base, aw }) 로 적고, 그림은 X.reg 로 건다.
//   ① 전용 소환수   K.pet(열쇠, { name, base, sprite, … }) 와 효과 wPet { pet, n, dur, at, k, ka, kh, kd, cap }
//                   base = DS.MERCS 의 종류(걸음, 거리, 치는 법을 빌린다) · sprite = 제 그림(K.art 로 그린다) · 세기는 부른 이의 몫
//   ② 쓰러진 자리에서   wReap { pet, dur, max, r, k… }  dur 초 동안 둘레 r 칸에서 쓰러진 적의 자리에 소환수가 일어난다 (max 까지)
//   ③ 소환수의 구실     K.pet 의 still(제자리) · idle(스스로 치지 않는다) · pulse { every, r, eff, aid, push } · end { r, eff, aid, push } · on [상태, 초, 세기]
//   ④ 맴도는 무기       wOrbit { dur, every, r, eff, k }   쓴 사람을 따라다니며 every 초마다 둘레 r 칸의 적에게 eff
//   ⑤ 덫               wTrap { n, dur, spread, r, blast, eff, k, at }   겨눈 자리와 그 둘레에 n 개. 적이 밟으면 blast 칸에 eff
//   ⑥ 변신             wForm { dur, hit, r, k }   dur 초 동안 평타가 맞을 때마다 그 자리 r 칸에 hit. 능력치는 buff 효과로 따로 준다
//   ⑦ 그 밖            wCull { th }  체력이 th 아래인 보통 적은 쓰러진다 · wSwap { pet }  제 소환수와 자리를 바꾼다
//   ⑧ 영웅만의 상태     K.state(이름, { pre, took, hit, tick, every, end, k }) 와 효과 wState { s, dur, … }. 맞기 전 · 맞은 뒤 · 친 뒤 · 박자마다 · 끝날 때를 받는다
//                       손: K.sub(sim, 부른 이, 기술, 자리, { r, eff, aid, push }) 덧효과 풀기 · K.deal(sim, 준 이, 맞는 이, 피해, 종류) 날피해 · K.put / K.has / K.off
//   덧효과(eff · aid · hit)는 엔진이 아는 효과 목록이고, 세기는 모두 부른 이의 것으로 잰다 (sim.resolve). eff 는 적에게, aid 는 우리 편에게
//   모두 엔진 시계와 엔진 난수만 쓴다 (실시간 결투의 두 기기가 같아야 한다). 저장에는 아무것도 남기지 않는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var FX = DS.WI_FX2, P = DS.Sim && DS.Sim.prototype; if (!FX || !P) return;
var K = DS.sk2 = { PET: {}, HERO: {}, WAS: {}, STATE: {} };
K.ARCH = { legion: '군단 소환', beast: '수호수 소환', turret: '설치', clone: '분신', flurry: '난무', barrage: '연사', sweep: '휩쓸기', dash: '돌파', snipe: '한 방', fall: '낙하',
  field: '진', chain: '연쇄', gather: '끌어모으기', form: '변신', counter: '반격', mark: '표식', time: '시간', trick: '속임수', heal: '살림', hymn: '북돋움' };
function keep(f, f0) { for (var k in f0) if (Object.prototype.hasOwnProperty.call(f0, k) && f[k] === undefined) f[k] = f0[k]; return f; }
function dist(a, b) { return Math.abs(a.x - b.x) + Math.abs(a.y - b.y); }

// ───────── 영웅의 필살기를 새 설계로 바꿔 적는다 ─────────
//   spec = { arch: '갈래 열쇠', base: { name, tg, …, eff, desc }, aw: { … } }. desc 에는 약점 문장을 적지 않는다 (지금 것을 그대로 잇는다)
var SHAPE = ['len', 'rng', 'area', 'n', 'r', 'side', 'beats', 'fall', 'zone', 'vfx', 'dash', 'back', 'row', 'cap', 'tempo', '_wX'];      // 약점의 덧효과(wx) · 맨손 표시(fist) · 기병 전법(ride)은 적지 않으면 옛것이 이어진다
var QUIET = { floor: 0, delay: 0, span: 0.01, draw: function () {}, scene: function () {} };
K.hero = function (id, spec) {
  if (!K.ARCH[spec.arch] && !/^new:/.test(spec.arch || '')) throw Error('sk2 갈래 ' + id);
  K.HERO[id] = spec;
  if (DS.ultMotion && DS.ultMotion.solo) DS.ultMotion.solo[id] = spec.solo || QUIET;
  if (DS.direction && DS.direction.book) delete DS.direction.book[id];      // 병과의 옛 무기 동작과 소품도 얹지 않는다
  var w0 = DS.WI && DS.WI[id]; if (w0 && w0.sk && spec.base && spec.aw) { w0.sk.name = spec.base.name; if (w0.sk.aw) w0.sk.aw.name = spec.aw.name; }      // 도감 · 모집 · 기술 구경이 읽는 이름      // 옛 마무리 동작은 새 장면과 맞지 않는다 (제 것이 있으면 spec.solo)
  [['base', false], ['aw', true]].forEach(function (q) {
    var S = DS.SKILLS[DS.wiUlt(id, q[1])], N = spec[q[0]], k; if (!S || !N) throw Error('sk2 ' + id + ' ' + q[0]);
    var weak = (S.desc || '').split(' 약점:')[1];
    if (!K.WAS[S.wi + (q[1] ? '_x' : '')]) K.WAS[S.wi + (q[1] ? '_x' : '')] = JSON.parse(JSON.stringify(S));      // 고치기 전의 것: tools/sk2pow.js 가 세기를 견준다
    if (DS.skfx && DS.skfx.DEFS) delete DS.skfx.DEFS[DS.wiUlt(id, q[1])];      // 옛 한 방과의 견줌(skdmg)은 새 설계에 맞지 않는다
    SHAPE.forEach(function (key) { delete S[key]; });
    for (k in N) S[k] = N[k];
    if (weak) { weak = weak.split(' 전법 · ')[0]; var rb = S.ride && DS.rideBook && DS.rideBook[S.ride]; if (rb) weak += ' 전법 · ' + rb.name + ': ' + rb.text; }      // 기병 전법(ride)은 적지 않으면 옛것이 이어지고 null 이면 끈다. 글은 쓸 때만 붙는다
    S.desc = N.desc + (weak ? ' 약점:' + weak : '');
    S.tempo = { kind: 'z', name: K.ARCH[spec.arch] || spec.arch.replace(/^new:/, '') }; S.sk2 = spec.arch;      // 조각(pieces)이 없으니 엔진은 적힌 박자 그대로 푼다. 도감은 이 이름을 꼬리표로 보인다
    delete DS.SKILLS['xu_' + DS.wiUlt(id, q[1])];      // 11단이 물려받는 짝은 새 설계에서 다시 만든다 (asc.js)
  });
  return spec;
};
K.archName = function (sk) { var a = sk && sk.sk2; return a ? K.ARCH[a] || a.replace(/^new:/, '') : ''; };

// ───────── ① 전용 소환수 ─────────
K.pet = function (key, def) { def.key = key; K.PET[key] = def; return def; };
function spawn(sim, u, D, e, at, life) {
  var m = DS.MERCS[D.base || 'm_sword'], o = D.over || {}, k = e.k || 0.6, pow = Math.max(u.atk || 0, u.mag || 0);
  var s = { side: u.side, role: 'summon', owner: u.id, type: D.base || 'm_sword', pet: D.key, name: D.name, L: u.L, sprite: D.sprite, pal: D.pal || null,
    hp: Math.round(u.mhp / (u.sky && u.hpK || 1) * (e.kh || k) * (D.hp || 1)), mp: 0, mmp: 0, atk: Math.round(pow * (e.ka || k) * (D.at || 1)), mag: Math.round(pow * (e.ka || k) * (D.at || 1)),
    def: Math.round((u.def || 0) * (e.kd || k + 0.2)), res: Math.round((u.res || 0) * (e.kd || k + 0.2)), spd: o.spd || m.spd, mv: o.mv != null ? o.mv : m.mv, mt: o.mt || m.mt,
    rng: (o.rng || m.rng).slice(), atkKind: o.atk || m.atk, dtype: o.dtype || m.dtype, kind: o.kind || m.kind, tags: (o.tags || m.tags || []).slice(), life: life, x: at.x, y: at.y };
  if (o.kite != null ? o.kite : m.kite) s.kite = o.kite != null ? o.kite : m.kite;
  if (u.side === 'enemy') { s.grp = u.grp; s.summoned = true; s.expMul = 0; }
  s.mhp = s.hp;
  var nu = sim.add(s); if (!nu) return null;
  nu.aggro = true; nu.gauge = 40; nu.sk = sim._sk2id || null;
  if (D.still) nu.leash = { x: nu.x, y: nu.y, r: 0 };
  if (D.idle) nu.busy = 1e9;
  if (D.pulse) nu._pt = D.pulse.first != null ? D.pulse.first : D.pulse.every;
  if (D.taunt) { nu._tt = D.taunt.every || 4; lure(sim, nu, D.taunt); }
  if (D.clone) { nu.clone = u.id; if (u.arSide) nu.arSide = u.arSide; }
  return nu;
}
function lure(sim, m, q) { sim.units.forEach(function (v) { if (v.dead || v.side === m.side || v.side === 'neutral' || dist(m, v) > (q.r || 2)) return; v.hate = m.id; v.hateT = sim.t + (v.role === 'boss' ? (q.dur || 3) / 2 : q.dur || 3); v.hateP = q.p || 40; }); }
function mine(sim, u, key) { return sim.units.filter(function (m) { return !m.dead && m.owner === u.id && m.role === 'summon' && (!key || m.pet === key); }); }
FX.wPet = function (sim, u, e, T, pw, c, tgt) {
  if (u.dead || sim.result) return;
  var D = K.PET[e.pet]; if (!D) return;
  var at = e.at === 'aim' && c ? c : e.at === 'tgt' && tgt && !tgt.dead ? tgt : u, out = [], i, have;
  if (e.cap) { have = mine(sim, u, e.pet); while (have.length + (e.n || 1) > e.cap && have.length) sim.kill(have.shift(), null); }      // 넘치면 오래된 것부터 물러난다
  for (i = 0; i < (e.n || 1); i++) { var nu = spawn(sim, u, D, e, at, e.dur || 12); if (nu) out.push(nu.id); }
  if (out.length) sim.emit({ t: 'sk2Pet', id: u.id, pet: e.pet, ids: out, x: at.x, y: at.y });
};
// ───────── ② 쓰러진 자리에서 일어난다 ─────────
FX.wReap = function (sim, u, e) {
  if (u.dead || sim.result || !K.PET[e.pet]) return;
  var L = sim._sk2R || (sim._sk2R = []);
  for (var i = L.length - 1; i >= 0; i--) if (L[i].u === u) L.splice(i, 1);      // 같은 사람의 것은 새것 하나만
  L.push({ u: u, e: e, until: sim.t + (e.dur || 12), left: e.max || 2 });
  sim.emit({ t: 'sk2Reap', id: u.id, dur: e.dur || 12, r: e.r || 4 });
};
var kill0 = P.kill;
P.kill = keep(function (v, by) {
  var was = v && !v.dead, r = kill0.apply(this, arguments), L = this._sk2R, i, w;
  if (was && v.dead && v.sk2S) for (var sk in v.sk2S) K.off(this, v, sk, 'dead');
  if (was && v.dead && v.pet && K.PET[v.pet] && K.PET[v.pet].end && !this.result) { var ow = this.byId[v.owner], En = K.PET[v.pet].end; if (ow && !ow.dead && v.sk) this.emit({ t: 'sk2End', pet: v.pet, x: v.x, y: v.y, r: En.r || 1, ids: sub(this, ow, v.sk, v, En) }); }
  if (!was || !v.dead || !L || !L.length || this.result || v.role === 'summon' || v.summoned || v.fled) return r;
  for (i = 0; i < L.length; i++) {
    w = L[i];
    if (w.left <= 0 || this.t > w.until || w.u.dead || v.side === w.u.side || v.side === 'neutral' || dist(w.u, v) > (w.e.r || 4)) continue;
    var nu = spawn(this, w.u, K.PET[w.e.pet], w.e, v, Math.max(4, w.until - this.t));
    if (nu) { w.left--; this.emit({ t: 'sk2Pet', id: w.u.id, pet: w.e.pet, ids: [nu.id], x: v.x, y: v.y, reap: 1 }); break; }
  }
  return r;
}, kill0);
K.pets = mine;

// ───────── 덧효과를 한 자리에 푼다 (소환수의 박자 · 덫 · 맴도는 무기 · 변신한 평타가 함께 쓴다) ─────────
var res1 = P.resolve;
P.resolve = keep(function (u, id) { var was = this._sk2id; this._sk2id = id; try { return res1.apply(this, arguments); } finally { this._sk2id = was; } }, res1);      // 덧효과가 제 기술을 알도록
function near(sim, at, r, u, foe) { return sim.units.filter(function (v) { return !v.dead && v.role !== 'shade' && (foe ? v.side !== u.side && v.side !== 'neutral' : v.side === u.side) && dist(at, v) <= r; }); }
function away(sim, from, v, n) {      // from 에서 멀어지는 쪽으로 n 칸 (보스와 큰 몸은 밀리지 않는다)
  if (v.dead) return; if (v.role === 'boss' || v.big) { sim.emit({ t: 'resist', id: v.id, k: 'knock' }); return; }
  for (var i = 0; i < n; i++) {
    var dx = v.x - from.x, dy = v.y - from.y, sx = dx > 0 ? 1 : dx < 0 ? -1 : 0, sy = dy > 0 ? 1 : dy < 0 ? -1 : 0, T = Math.abs(dx) >= Math.abs(dy) ? [[sx || 1, 0], [0, sy]] : [[0, sy], [sx, 0]], ok = false;
    for (var j = 0; j < 2 && !ok; j++) { var d = T[j]; if (!d[0] && !d[1]) continue; var nx = v.x + d[0], ny = v.y + d[1]; if (sim.pass(v.mt || 'foot', nx, ny) && !sim.occ[ny * sim.w + nx]) { sim.moveTo(v, nx, ny); ok = true; } }
    if (!ok) break;
  }
}
function sub(sim, src, sid, at, q) {
  if (!src || src.dead || sim.result || !DS.SKILLS[sid]) return [];
  var R = q.blast != null ? q.blast : q.r || 0, foes = near(sim, at, R, src, true), pals = q.aid ? near(sim, at, R, src, false) : [];
  if (q.eff && foes.length) sim.resolve(src, sid, null, null, { eff: q.eff, vs: foes });
  if (q.hit && foes.length) sim.resolve(src, sid, null, null, { eff: q.hit, vs: foes });
  if (q.aid && pals.length) sim.resolve(src, sid, null, null, { eff: q.aid, vs: pals });
  if (q.push) foes.forEach(function (v) { away(sim, at, v, q.push); });
  return foes.concat(pals).map(function (v) { return v.id; });
}
// ───────── ④ 맴도는 무기 ─────────
FX.wOrbit = function (sim, u, e) {
  if (u.dead || sim.result) return;
  var L = sim._sk2O || (sim._sk2O = []), i; for (i = L.length - 1; i >= 0; i--) if (L[i].u === u) L.splice(i, 1);
  L.push({ u: u, e: e, sid: sim._sk2id, until: sim.t + (e.dur || 8), next: sim.t + (e.every || 1) });
  sim.emit({ t: 'sk2Orbit', id: u.id, dur: e.dur || 8, r: e.r || 1, k: e.k || null, sk: sim._sk2id });
};
// ───────── ⑤ 덫 ─────────
FX.wTrap = function (sim, u, e, T, pw, c, tgt) {
  if (u.dead || sim.result) return;
  var at = e.at === 'self' || !c ? u : c, sp = e.spread || 1, cand = [], x, y, out = [], L = sim._sk2T || (sim._sk2T = []);
  for (y = at.y - sp; y <= at.y + sp; y++) for (x = at.x - sp; x <= at.x + sp; x++) { if (!sim.pass('foot', x, y) || L.some(function (t) { return t.x === x && t.y === y; })) continue; cand.push({ x: x, y: y, d: (Math.abs(x - at.x) + Math.abs(y - at.y)) * 100 + Math.abs(x - u.x) + Math.abs(y - u.y) }); }
  cand.sort(function (a, b) { return a.d - b.d || a.y - b.y || a.x - b.x; });
  cand.slice(0, e.n || 3).forEach(function (q) { var t = { id: 't' + (sim._sk2Tn = (sim._sk2Tn || 0) + 1), x: q.x, y: q.y, u: u, e: e, sid: sim._sk2id, until: sim.t + (e.dur || 12) }; L.push(t); out.push({ id: t.id, x: t.x, y: t.y }); });
  if (out.length) sim.emit({ t: 'sk2Trap', id: u.id, traps: out, dur: e.dur || 12, k: e.k || null, sk: sim._sk2id });
};
// ───────── ⑥ 변신 ─────────
FX.wForm = function (sim, u, e) {
  if (u.dead || sim.result) return;
  u.sk2F = { until: sim.t + (e.dur || 10), e: e, sid: sim._sk2id };
  (sim._sk2F || (sim._sk2F = [])).push(u);
  sim.emit({ t: 'sk2Form', id: u.id, dur: e.dur || 10, k: e.k || null, sk: sim._sk2id });
};
var hurt0 = P.hurt;
P.hurt = keep(function (v, dmg, src, o) {
  if (src && src.sky && src.dead || v.sky && !v.aggro) return;
  var B = v && v.sk2S, k, D, F, r, inn = this._sk2in;
  if (B && !inn && dmg > 0 && !v.dead) { for (k in B) { D = K.STATE[k]; if (D && D.pre) { this._sk2in = 1; try { dmg = D.pre(this, v, dmg, src, o || {}, B[k]); } finally { this._sk2in = 0; } if (!(dmg > 0)) return 0; } } }
  var skyHp = (v.sky || src && src.sky) && v.hp;
  r = hurt0.call(this, v, dmg, src, o);
  if (skyHp) dmg = Math.min(dmg, Math.max(0, skyHp - v.hp));
  if (inn || this.result || !(dmg > 0)) return r;
  if (B) for (k in B) { D = K.STATE[k]; if (D && D.took) { this._sk2in = 1; try { D.took(this, v, dmg, src, o || {}, B[k]); } finally { this._sk2in = 0; } } }
  if (!src || src.dead || (o && (o.refl || o.soft || o.type === 'poison' || o.type === 'burn' || o.type === 'reflect'))) return r;
  if (src.sk2S) for (k in src.sk2S) { D = K.STATE[k]; if (D && D.hit) { this._sk2in = 1; try { D.hit(this, src, v, dmg, o || {}, src.sk2S[k]); } finally { this._sk2in = 0; } } }
  if (o && o.skill) return r;      // 아래는 평타만
  F = src.sk2F; D = src.pet && K.PET[src.pet];
  if (F && F.e.hit && this.t <= F.until) { this._sk2in = 1; try { this.emit({ t: 'sk2FormHit', id: src.id, tid: v.id, ids: sub(this, src, F.sid, v, F.e) }); } finally { this._sk2in = 0; } }
  else if (D) { var ow = this.byId[src.owner]; if (D.on && !v.dead) this.addStatus(v, D.on[0], D.on[1] || 3, D.on[2] || 0, ow && ow.sky ? ow.id : ow || src); if (D.leech && ow && !ow.dead) this.heal(ow, Math.max(1, Math.round(dmg * D.leech)), true, ow); }
  return r;
}, hurt0);
// ───────── ⑧ 영웅만의 상태 ─────────
K.state = function (name, def) { def.name = name; K.STATE[name] = def; return def; };
K.has = function (v, name) { return v && v.sk2S && v.sk2S[name] || null; };
K.put = function (sim, v, name, o) {
  if (!v || v.dead || !K.STATE[name]) return null;
  var dur = o.dur || 6; if (v.role === 'boss' && o.half) dur /= 2;
  var B = v.sk2S || (v.sk2S = {}), st = B[name] = { until: sim.t + dur, by: o.by ? o.by.id : null, sid: o.sid || sim._sk2id || null, e: o.e || {}, n: 0, v: 0, _t: K.STATE[name].every || 0.25 };
  var L = sim._sk2S || (sim._sk2S = []); if (L.indexOf(v) < 0) L.push(v);
  sim.emit({ t: 'sk2State', id: v.id, s: name, on: 1, dur: dur, sk: st.sid });
  return st;
};
K.off = function (sim, v, name, why) {
  var st = v && v.sk2S && v.sk2S[name], D = K.STATE[name]; if (!st) return;
  delete v.sk2S[name]; sim.emit({ t: 'sk2State', id: v.id, s: name, on: 0 });
  if (D && D.end) { var inn = sim._sk2in; sim._sk2in = 1; try { D.end(sim, v, st, why || 'off'); } finally { sim._sk2in = inn; } }
};
K.sub = sub; K.near = near; K.away = away; K.dist = dist;
K.deal = function (sim, src, v, dmg, type) { if (!v || v.dead || src && src.sky && src.dead || !(dmg >= 1)) return; var inn = sim._sk2in; sim._sk2in = 1; try { hurt0.call(sim, v, Math.round(dmg), src && !src.dead ? src : null, { type: type || 'phys', refl: true }); } finally { sim._sk2in = inn; } };
FX.wState = function (sim, u, e, T) { (T || []).forEach(function (v) { K.put(sim, v, e.s, { dur: e.dur, by: u, e: e, half: e.half !== 0 }); }); };
// ───────── ⑦ 그 밖 ─────────
FX.wCull = function (sim, u, e, T) {      // 보통 적만 (우두머리 · 큰 몸 · 사람 상대는 아니다)
  var ids = []; (T || []).forEach(function (v) { if (v.dead || v.side === u.side || v.role !== 'mob' || v.big || v.hp > v.mhp * Math.min(0.25, e.th || 0.15)) return; ids.push(v.id); sim.kill(v, u); });
  if (ids.length) sim.emit({ t: 'sk2Cull', id: u.id, ids: ids });
};
FX.wSwap = function (sim, u, e) {
  if (u.dead || sim.result) return;
  var L = mine(sim, u, e.pet).filter(function (m) { return !m.big; }); if (!L.length || u.big) return;
  L.sort(function (a, b) { return dist(b, u) - dist(a, u) || (a.id < b.id ? -1 : 1); });
  var m = L[0], ux = u.x, uy = u.y, mx = m.x, my = m.y;
  sim.unplace(u); sim.unplace(m); u.x = mx; u.y = my; m.x = ux; m.y = uy; sim.place(u); sim.place(m); u._stT = m._stT = sim.t; if (m.leash) { m.leash.x = ux; m.leash.y = uy; }
  sim.emit({ t: 'sk2Swap', id: u.id, pid: m.id, from: [ux, uy], to: [mx, my] }); sim.emit({ t: 'blink', id: u.id, x: mx, y: my, from: [ux, uy], to: [mx, my] }); sim.emit({ t: 'blink', id: m.id, x: ux, y: uy, from: [mx, my], to: [ux, uy] });
};
// ───────── 박자: 소환수의 구실 · 맴도는 무기 · 덫 · 변신의 끝 (엔진 시계로만) ─────────
var tick0 = P.tick;
P.tick = keep(function (dt) {
  var r = tick0.apply(this, arguments), sim = this, us = this.units, i, m, D, L, w, n;
  if (this.result) { this._sk2O = this._sk2T = this._sk2S = null; return r; }
  for (i = 0; i < us.length; i++) {
    m = us[i]; if (m.dead || !m.pet) continue; D = K.PET[m.pet]; if (!D) continue;
    if (D.idle) m.busy = 1e9;
    if (D.taunt) { m._tt -= dt; if (m._tt <= 0) { m._tt += D.taunt.every || 4; lure(this, m, D.taunt); } }
    if (D.pulse) { m._pt -= dt; if (m._pt <= 0) { m._pt += D.pulse.every; w = this.byId[m.owner]; if (w && !w.dead && m.sk) this.emit({ t: 'sk2Pulse', id: m.id, pet: m.pet, x: m.x, y: m.y, r: D.pulse.r || 1, ids: sub(this, w, m.sk, m, D.pulse) }); } }
  }
  L = this._sk2O; if (L && L.length) { for (i = n = 0; i < L.length; i++) { w = L[i]; if (w.u.dead || this.t > w.until + 1e-6) { this.emit({ t: 'sk2OrbitEnd', id: w.u.id }); continue; } if (this.t + 1e-6 >= w.next) { w.next += w.e.every || 1; this.emit({ t: 'sk2OrbitHit', id: w.u.id, ids: sub(this, w.u, w.sid, w.u, w.e) }); } L[n++] = w; } L.length = n; }
  L = this._sk2T; if (L && L.length) { for (i = n = 0; i < L.length; i++) { w = L[i];
      if (w.u.dead || this.t > w.until) { this.emit({ t: 'sk2TrapEnd', tid: w.id }); continue; }
      if (near(this, w, w.e.r || 0, w.u, true).length) { this.emit({ t: 'sk2TrapGo', tid: w.id, x: w.x, y: w.y, id: w.u.id, k: w.e.k || null, sk: w.sid, ids: sub(this, w.u, w.sid, w, { r: w.e.blast != null ? w.e.blast : w.e.r || 0, eff: w.e.eff, push: w.e.push }) }); continue; }
      L[n++] = w; } L.length = n; }
  L = this._sk2S; if (L && L.length) { for (i = n = 0; i < L.length; i++) { w = L[i]; var B = w.sk2S, any = 0, k, st; if (w.dead || !B) continue;
      for (k in B) { st = B[k]; D = K.STATE[k]; if (this.t > st.until) { K.off(this, w, k, 'time'); continue; } if (D && D.tick) { st._t -= dt; if (st._t <= 0) { st._t += D.every || 0.25; this._sk2in = 1; try { D.tick(this, w, st); } finally { this._sk2in = 0; } } } }
      for (k in B) { any = 1; break; }      // 끝나면서 새 상태를 건 것도 남긴다
      if (any) L[n++] = w; } L.length = n; }
  L = this._sk2F; if (L && L.length) { for (i = n = 0; i < L.length; i++) { w = L[i]; if (w.dead || !w.sk2F || this.t > w.sk2F.until) { if (w.sk2F) { delete w.sk2F; this.emit({ t: 'sk2FormEnd', id: w.id }); } continue; } L[n++] = w; } L.length = n; }
  return r;
}, tick0);
// 그림을 건다: K.reg('jinwoo', 각성인가, { motion, cast, beat, … }). 주인, 단계, 전용 표시, 중단은 여기서 채운다
K.reg = function (id, big, spec) { spec.guest = id; spec.tier = big ? 5 : 4; spec.own = 1; if (!spec.cancel) spec.cancel = function () {}; return DS.skfx.reg(DS.wiUlt(id, big), spec); };

if (typeof document === 'undefined' || !DS.skfx || !DS.View) return;
// ═════════ 화면 ═════════
var X = DS.skfx, V = DS.View.prototype, PI2 = Math.PI * 2;
// 갬빗과 라이토의 표식은 연출 시간이 아닌 전투의 예약 한 건을 따라간다.
// riftFlow가 같은 예약의 wiDoomEnd를 받으면 breakAt과 터진 자리를 남기고 burst를 부른다.
K.trackDoom = function (c, big, kind, burst) {
  c.readBeat = function (ctx, events, i) {
    var pending = ctx.V.sim._wDmL || [];
    while (++i < events.length) {
      var e = events[i];
      if (DS.ultMotion.beatBoundary(e.t)) break;
      if (e.t !== 'wiDoom' || e.by !== ctx.u.id) continue;
      for (var j = pending.length - 1; j >= 0; j--) {
        var mark = pending[j];
        if (mark.by !== ctx.u || mark.v.id !== e.id) continue;
        ctx.fx(kind, { x: mark.v.x, y: mark.v.y, tid: e.id, mark: mark, ctx: ctx, burst: burst,
          a: { seed: e, big: big }, dur: e.dur + 1.36 });
        break;
      }
    }
  };
};
// 이미 심은 힘은 시전자가 쓰러져도 남는다. 취소되거나 대상이 사라지면 거둔다.
K.doomPoint = function (V, p) {
  if (p.a.breakAt != null) return [p.a.x, p.a.y];
  var w = V.vu[p.tid], list = V.sim._wDmL;
  if (!w || w.gone || w.u.veil || w.u.dead || !list || list.indexOf(p.mark) < 0) return null;
  return [w.x * 16 + 8, w.y * 16 + 8];
};

// 승패가 나면 그림 시계가 멎는다. 이 뒤에 실리는 조각(sk2 의 것)은 판이 끝나면 그리지 않는다 (얼어붙어 남지 않게)
// 엔진의 공용 조각(orb, ring …)도 sk2 기술이 낸 것은 판이 끝나면 걷는다 (skDraw 의 battleOnly)
if (X.Ctx) { var CP = X.Ctx.prototype, fx0 = CP.fx; CP.fx = function () { var p = fx0.apply(this, arguments); if (p && this.S && this.S.sk2) p.battleOnly = 1; return p; }; }
var kind0 = X.kind;
X.kind = function (name, spec) {
  var draw = spec && spec.draw;
  if (typeof draw === 'function' && !draw.sk2) {
    var shade = !spec.ink && spec.L !== 2 && name && name.indexOf('sk2_') !== 0;
    spec.draw = function (g, p, f, time, W) {
      if (W && W.sim && W.sim.result) return;
      if (shade && K.paint) arguments[0] = K.paint(g, W);
      return draw.apply(this, arguments);
    };
    spec.draw.sk2 = 1; if (!spec.src) spec.src = draw;      // 원문: skfx.js 의 ruled 가 엔진의 상태를 읽는 그림을 가려낸다
  }
  return kind0.call(this, name, spec);
};
// 소환수 그림을 그리는 손 (mon6 의 결: 64×64, 발밑이 y 60, 가운데가 x 32. 자세 '' · atk · hit · cast · die, 걸음 0 · 1 · 2)
var N = DS.mon6, T = DS.artTools, HT = DS.artHumanTools;
if (N && T && HT) {
  N.G6.pet = { name: '소환수', rim: '#dfe8ff' };
  var part = T.part;
  K.art = { add: N.add, halo: N.kit.halo, shine: N.kit.shine, circ: HT.circ, el: HT.el, cap: HT.cap, line: T.line, curve: T.curve, dot: T.dot, css: T.css, rgb: T.rgb,
    P: function (g, f, c, sd, hl, ln, gl) { part(g, f, c, { sd: sd, hl: hl, ln: ln, gl: gl }); },
    R: function (x, y, w, h, r) { return function (g) { T.RR(g, x, y, w, h, r); }; },
    V: function (p) { return function (g) { T.poly(g, p); }; },
    B: function (p) { return function (g) { T.blob(g, p); }; },
    // 치면 앞으로, 맞으면 뒤로 기운다
    lean: function (g, pose, a, fn) { g.save(); g.translate(32, 60); g.rotate(pose === 'atk' ? a : pose === 'hit' ? -a * 0.8 : 0); g.translate(-32, -60 - (pose === 'cast' ? 2 : 0)); fn(); g.restore(); }
  };
}
// 소환과 퇴장은 같은 틈을 여닫는다. 앞턱만 밝히고 가운데를 비워 발과 편 가르는 밑줄을 남긴다.
function petSeam(g, x, y, r, dark, mid, light, a) {
  var b = Math.floor(r * 0.58);
  g.globalAlpha = a * 0.78; g.fillStyle = dark;
  g.fillRect(x - r, y - 1, r * 2, 3); g.fillRect(x - b, y - 2, b * 2, 5);
  g.globalAlpha = a; g.fillStyle = mid;
  g.fillRect(x - r - 2, y - 1, r - b + 3, 1); g.fillRect(x - b, y - 2, b + 2, 1);
  g.fillRect(x + b - 1, y + 1, r - b + 3, 1); g.fillRect(x - 2, y + 2, b + 2, 1);
  g.fillStyle = light; g.fillRect(x - b - 1, y - 1, 3, 1); g.fillRect(x + b - 2, y + 1, 3, 1);
}
// 두 면의 밝기가 다른 파편. 한쪽 끝은 땅에 박히고, 반대쪽 끝은 솟으며 기운다.
function petChip(g, x, y, dx, h, w, dark, mid, light) {
  var u = x + dx, v = y - h, m = x + Math.round(dx * 0.4), n = y - Math.round(h * 0.45);
  g.fillStyle = dark; g.beginPath(); g.moveTo(x, y + 1); g.lineTo(m - w, n); g.lineTo(u, v); g.lineTo(m + w, n + 1); g.fill();
  g.fillStyle = mid; g.beginPath(); g.moveTo(x, y); g.lineTo(m - w, n); g.lineTo(u, v); g.lineTo(m, n + 1); g.fill();
  g.fillStyle = light; g.fillRect(u, v, 1, 1); g.fillRect(m - w, n, w, 1);
}
X.kind('sk2_rise', { L: 0, draw: function (g, p, f, time, W, x, y) {
  var w = W.vu[p.uid], D = w && w.u && K.PET[w.u.pet], air = D && D.base === 'm_griffin', heavy = D && D.still && !air;
  // 몸은 View가 등장 때부터 밝힌다. 늦게 솟은 조각이 이미 움직인 몸을 다시 투명하게 만들지 않는다.
  if (w && (w.gone || (w.u && w.u.dead))) return;
  var open = W.calmN ? 1 : Math.min(1, f * 5), r = Math.round(3 + open * (D && D.size > 1.35 ? 8 : 6));
  x = Math.round(x); y = Math.round(y) + 6; g.save();
  if (f < 0.65) petSeam(g, x, y, r, p.c2, p.c, p.c3, Math.min(1, (0.65 - f) * 2.6) * (W.calmN ? 0.6 : 1));
  for (var i = 0; i < (W.calmN ? 0 : W.lite ? 2 : 4); i++) {
    var s = i % 2 ? 1 : -1, q = (f - i * 0.075) * 1.3;
    if (q <= 0 || q >= 1) continue;
    var arc = 4 * q * (1 - q), h = Math.round(arc * (heavy ? 5 : air ? 8 : 10) * (i < 2 ? 1 : 0.55));
    var dx = s * Math.round(r * (i < 2 ? 0.77 : 0.46) + q * (heavy ? 7 : 4));
    var by = y + (i < 2 ? 0 : 2) - Math.round(air ? q * 10 : heavy ? arc * 3 : q * q * 5);
    g.globalAlpha = Math.min(1, (1 - q) * 2, q * 7);
    petChip(g, x + dx, by, s * Math.round((air ? 7 : heavy ? 5 : 3) * arc), h, heavy ? 3 : 2, p.c2, p.c, p.c3);
    if (!W.lite) {
      g.fillStyle = i < 2 ? p.c3 : p.c;
      g.fillRect(x + dx + s * (2 + Math.round(q * 3)), by - h - Math.round(arc * (1 + 3 * X.hs(i, p.sd))), 1, 2);
    }
  }
  g.restore();
} });
X.kind('sk2_sink', { L: 0, draw: function (g, p, f, time, W, x, y) {
  var k = W.calmN ? 0.4 : f * f, r = Math.max(2, Math.round(11 * (1 - k))), a = Math.min(1, (1 - f) * 3);
  x = Math.round(x); y = Math.round(y) + 6; g.save();
  petSeam(g, x, y, r, p.c2, p.c, p.c3, a * (W.calmN ? 0.55 : 0.9));
  for (var i = 0; i < (W.calmN ? 0 : W.lite ? 2 : 4); i++) {
    var q = Math.min(1, f * 1.12 + i * 0.06), s = i % 2 ? 1 : -1;
    if (q >= 1) continue;
    g.globalAlpha = 1 - q * q;
    petChip(g, x + s * Math.round((1 - q * q) * (i < 2 ? 12 : 7)), y - Math.round((1 - q * q) * (i < 2 ? 3 : 8)), s * 2, Math.round((1 - q) * 7), 2, p.c2, p.c, p.c3);
  }
  g.restore();
} });
// 공용 조각: 영웅이 제 조각(k)을 주지 않으면 이것으로 보인다. p.c = [빛깔, 어두운 빛깔, 밝은 빛깔]
function at(W, p) { var w = p.tid != null && W.vu ? W.vu[p.tid] : null; if (w && !w.gone) { p.lx = w.x; p.ly = w.y; } return [p.lx * 16 + 8, p.ly * 16 + 4]; }
// 맥동은 바닥을 쓸고 가는 물결, 마지막 타격은 바깥으로 쪼개지는 파편. 셋 이상 한꺼번에 터져도 한가운데는 맑게 둔다.
X.kind('sk2_ring', { L: 0, draw: function (g, p, f, time, W, x, y) {
  var k = W.calmN ? 1 : Math.min(1, f * 2), r = (p.r + 0.5) * 16 * (0.25 + 0.75 * k);
  var a = Math.min(1, (1 - f) * 1.9) * (p.fin ? 0.75 : 1), c = p.c, n = W.lite ? 4 : p.fin ? 6 : 8;
  y += 5; g.save();
  g.globalAlpha = a * (p.fin ? 0.08 : 0.17); g.fillStyle = c[0]; g.beginPath(); g.ellipse(x, y, r, r * 0.5, 0, 0, PI2); g.fill();
  g.globalAlpha = a * 0.65; g.strokeStyle = p.fin ? c[0] : c[2]; g.lineWidth = W.calmN ? 1 : 1 + (1 - k);
  g.beginPath(); g.ellipse(x, y, r, r * 0.5, 0, 0, PI2); g.stroke();
  if (!p.fin && !W.lite && !W.calmN && f > 0.13) {
    var echo = r * Math.min(0.94, f * 1.4);
    g.globalAlpha = a * 0.44; g.strokeStyle = c[0]; g.lineWidth = 1;
    g.beginPath(); g.ellipse(x, y, echo, echo * 0.5, 0, 0, PI2); g.stroke();
  }
  for (var i = 0; i < n; i++) {
    var t = i * PI2 / n + (W.calmN ? 0 : p.fin ? 0.25 : f * 0.95), u = Math.cos(t), v = Math.sin(t);
    var q = W.calmN ? 0.5 : Math.max(0, (f - (i % 2) * 0.11) * 1.1), h = 4 * q * (1 - q);
    if (h <= 0) continue;
    var d = r + (p.fin ? 7 * q : (i % 2 ? 1 : -2) * h), bx = Math.round(x + u * d), by = Math.round(y + v * d * 0.5);
    g.globalAlpha = a * Math.min(1, h * 2) * (v > 0 ? 1 : 0.75);
    if (p.fin) {
      petChip(g, bx, by, Math.round(u * 7 * h), Math.round((6 - 4 * v) * h), 2, c[1], c[0], c[2]);
    } else {
      var tail = d * (W.lite ? 0.65 : 0.45), dx = Math.round(tail * (v - 0.22 * u)), dy = Math.round(-0.5 * tail * (u + 0.22 * v));
      var lift = Math.round((i % 2 ? 3 : 5) * h);
      g.fillStyle = c[1]; g.beginPath(); g.moveTo(bx + dx, by + dy); g.lineTo(bx, by + 2); g.lineTo(bx + 3 * u, by - lift); g.fill();
      g.fillStyle = c[0]; g.beginPath(); g.moveTo(bx + dx, by + dy); g.lineTo(bx, by); g.lineTo(bx + 3 * u, by - lift); g.fill();
      g.fillStyle = c[2]; g.fillRect(bx - 1, by - lift, 3, 1);
      if (!W.lite) {
        g.beginPath(); g.moveTo(bx + dx * 0.8, by + dy * 0.8); g.lineTo(bx + 3 * u, by - lift); g.lineTo(bx, by - lift * 0.4); g.fill();
      }
      if (!W.lite && !W.calmN) g.fillRect(bx + Math.round(3 * u), by - lift - 2, 1, 1);
    }
  }
  g.restore();
} });
X.kind('sk2_spark', { L: 1, draw: function (g, p, f, time, W) {
  // 맞은 자리의 양편으로 얇은 쐐기가 튄다. 끝이 먼저 빠져나가고 어두운 파편이 뒤늦게 떨어진다.
  var o = at(W, p), calm = W.calmN, lean = calm || W.lite || W.lowFx;
  var q = calm ? 0.27 : 1 - (1 - f) * (1 - f), a = 1 - f * f, seed = p.sd || 0;
  g.save(); g.translate(o[0], o[1] - 5);
  for (var i = 0; i < (lean ? 4 : 6); i++) {
    var j = i >> 1, d = i % 2 ? 1 : -1, k = X.hs(i + 3, seed);
    var ang = (j - 0.5) * 0.94 + k * 0.42 - 0.2, dx = d * Math.cos(ang), dy = Math.sin(ang) * 0.66;
    var head = (j === 2 ? 6 : 9) + (9 + 7 * k) * q, tail = 3 + (head - 4) * (calm ? 0.1 : f);
    var x = tail * dx, y = tail * dy, w = (j ? 1.25 : 1.65) * a;
    g.globalAlpha = a; g.fillStyle = p.c[0];
    g.beginPath(); g.moveTo(x - w * dy, y + w * dx); g.lineTo(head * dx, head * dy);
    g.lineTo(x + w * dy, y - w * dx); g.lineTo(x - dx * w, y - dy * w); g.fill();
    g.fillStyle = p.c[2]; g.beginPath(); g.moveTo(x, y); g.lineTo(head * dx, head * dy);
    g.lineTo(x + w * dy, y - w * dx); g.fill();
    if (!lean && j < 2) {
      g.fillStyle = p.c[1]; g.fillRect(Math.round(x + 2 * d), Math.round(y + 9 * f * f + 1), 1.5, 1.5);
    }
  }
  g.restore();
} });
X.kind('sk2_orbit', { L: 1, draw: function (g, p, f, time, W, x, y) {      // 둘레를 도는 날 셋
  var o = at(W, p), a = Math.min(1, f * p.dur / 0.3, (1 - f) * p.dur / 0.3), t = W.calmN ? 0.4 : time * 3.2, R = (p.r + 0.35) * 16, i;
  g.save(); g.globalAlpha = a * 0.22; g.strokeStyle = p.c[0]; g.lineWidth = 1; g.beginPath(); g.ellipse(o[0], o[1] + 2, R, R * 0.5, 0, 0, PI2); g.stroke();
  for (i = 0; i < 3; i++) { var an = t + i * PI2 / 3, bx = o[0] + Math.cos(an) * R, by = o[1] - 6 + Math.sin(an) * R * 0.5; g.globalAlpha = a * (Math.sin(an) > 0 ? 1 : 0.55);
    g.save(); g.translate(bx, by); g.rotate(an + Math.PI / 2); g.fillStyle = p.c[2]; g.beginPath(); g.moveTo(-8, 0); g.lineTo(0, -2.6); g.lineTo(9, 0); g.lineTo(0, 2.6); g.closePath(); g.fill(); g.fillStyle = p.c[0]; g.fillRect(-10, -1, 3, 2); g.restore(); }
  g.restore();
} });
X.kind('sk2_trap', { L: 0, draw: function (g, p, f, time, W, x, y) {
  // 밟는 판과 양쪽 톱니. 걷힐 때 톱니가 먼저 접히며, 영웅이 따로 그린 덫은 이 조각을 쓰지 않는다.
  var a = Math.min(1, p.t * 5, (p.dur - p.t) * 5), c = p.c, r = W.calmN ? 6 : 3 + Math.round(3 * a);
  x = Math.round(x); y = Math.round(y) + 4; g.save();
  petSeam(g, x, y, r, c[1], c[0], c[2], a * 0.86);
  g.globalAlpha = a; g.fillStyle = c[1]; g.fillRect(x - r - 1, y - 3, 2, 5); g.fillRect(x + r - 1, y - 3, 2, 5);
  g.fillStyle = c[0]; g.fillRect(x - r, y - 3, 2, 2); g.fillRect(x + r - 2, y - 3, 2, 2);
  g.fillRect(x - 2, y - 1, 4, 2);
  g.globalAlpha = a * (W.calmN || W.lite ? 0.75 : 0.68 + 0.3 * Math.sin(time * 4 + p.sd));
  g.fillStyle = c[2]; g.fillRect(x - 1, y - 1, 2, 1); g.fillRect(x - r, y - 3, 1, 1); g.fillRect(x + r - 1, y - 3, 1, 1);
  g.restore();
} });
X.kind('sk2_form', { L: 0, draw: function (g, p, f, time, W, x, y) {      // 변신한 몸의 발밑 기운
  var o = at(W, p), a = Math.min(1, f * p.dur / 0.3, (1 - f) * p.dur / 0.4), t = W.calmN ? 0 : time, i;
  g.save(); g.globalAlpha = a * 0.34; g.fillStyle = p.c[0]; g.beginPath(); g.ellipse(o[0], o[1] + 5, 13 + Math.sin(t * 5) * 1.5, 5.6, 0, 0, PI2); g.fill();
  for (i = 0; i < (W.calmN ? 0 : 5); i++) { var q = (t * 0.9 + i / 5) % 1; g.globalAlpha = a * (1 - q) * 0.75; g.fillStyle = i % 2 ? p.c[2] : p.c[0]; g.fillRect(o[0] + (X.hs(i, 11) - 0.5) * 20, o[1] + 4 - q * 28, 1.6, 4); }
  g.restore();
} });
X.kind('sk2_petring', { L: 0, draw: function (g, p, f, time, W, x, y) {
  var w = W.vu[p.tid]; if (!w || w.gone || (w.u && w.u.dead)) { p.dur = Math.min(p.dur, p.t + 0.05); return; }
  // 그림자의 양 끝만 감싼다. 큰 몸은 발을 축으로 커지므로 폭만 넓힌다. 수명이 다하면 안쪽으로 접힌다.
  var D = w.u && K.PET[w.u.pet], size = D && D.size || 1, c = p.c, air = D && D.base === 'm_griffin';
  var life = w.u && w.u.life != null ? Math.min(1, Math.max(0, w.u.life * 2)) : 1;
  var a = Math.min(1, p.t * 3.5) * (0.45 + life * 0.55), r = Math.round(6 + (size - 1) * 4 + (W.calmN ? 2 : 2 * life));
  x = Math.round(w.x * 16) + 8; y = Math.round(w.y * 16) + 14; g.save();
  g.globalAlpha = a * 0.72; g.fillStyle = c[1];
  g.fillRect(x - r - 1, y - 1, 3, 3); g.fillRect(x + r - 2, y - 1, 3, 3);
  g.fillRect(x - r + 1, y + 1, 4, 2); g.fillRect(x + r - 5, y + 1, 4, 2);
  g.globalAlpha = a * 0.86; g.fillStyle = c[0];
  g.fillRect(x - r, y - 1, 2, 2); g.fillRect(x + r - 2, y - 1, 2, 2);
  g.fillRect(x - r + 1, y + 1, 3, 1); g.fillRect(x + r - 4, y + 1, 3, 1);
  if (!W.lite) {
    if (air) {
      g.fillRect(x - r - 2, y - 2, 2, 1); g.fillRect(x + r, y - 2, 2, 1);
    } else if (D && D.still) {
      g.fillRect(x - r - 1, y - 2, 4, 2); g.fillRect(x + r - 3, y - 2, 4, 2);
    } else {
      g.fillRect(x - r + 3, y + 2, 3, 1); g.fillRect(x + r - 6, y + 2, 3, 1);
    }
    g.globalAlpha = a * (W.calmN ? 0.7 : 0.67 + 0.22 * Math.sin(p.t * 3.6));
    g.fillStyle = c[2]; g.fillRect(x - r, y - 1, 2, 1); g.fillRect(x + r - 2, y - 1, 2, 1);
  }
  g.restore();
} });
X.kind('sk2_cull', { L: 1, draw: function (g, p, f, time, W, x, y) {      // 한 줄로 긋는 마무리
  var k = Math.min(1, f / 0.3); g.save(); g.globalAlpha = f < 0.5 ? 1 : (1 - f) * 2; g.strokeStyle = p.c[2]; g.lineWidth = 2.6 * (1 - f) + 0.6; g.beginPath(); g.moveTo(x - 14, y - 16); g.lineTo(x - 14 + 28 * k, y - 16 + 20 * k); g.stroke(); g.restore();
} });
function colors(sk, pet) { var S = sk && DS.SKILLS[sk], H = S && K.HERO[S.wi], D = pet && K.PET[pet]; return (D && D.c) || (H && H.c) || ['#9a6aff', '#1a1230', '#efe4ff']; }
function own(k, tail, base) { return k && X.KINDS[k + tail] ? k + tail : k && !tail && X.KINDS[k] ? k : base; }
// 각성에 얹히던 공용 그림(별 그림, 마무리 조각)은 새로 설계한 영웅에게는 얹지 않는다: 제 장면이 주인공이다
var aw0 = X.awakeStart, aw1 = X.awakeEnd;
if (aw0) X.awakeStart = function (c) { if (c && c.S && c.S.sk2) return; return aw0.apply(this, arguments); };
if (aw1) X.awakeEnd = function (c) { if (c && c.S && c.S.sk2) return; return aw1.apply(this, arguments); };
// 소환수의 크기: K.pet 의 size (1.5 = 한 배 반). 발밑을 붙박아 키운다. 칸은 그대로 한 칸을 차지한다
var du0 = V.drawUnit;
V.drawUnit = function (g, v) {
  var D = v && v.u && v.u.pet && K.PET[v.u.pet], z = D && D.size;
  // 빛으로 이동하는 동안 원래 자리에는 희미한 잔상만 둔다. 실좌표와 체력은 그대로다.
  if (v && v.skp && v.skp.k === 'light' && !this.calmN && !(this.sim && this.sim.result)) {
    var alpha = v.alpha;
    v.alpha *= 0.18;
    try { return du0.apply(this, arguments); } finally { v.alpha = alpha; }
  }
  if (!z || z === 1 || v.ds) return du0.apply(this, arguments);
  var cx = v.x * 16 + 8, cy = v.y * 16 + 15;
  g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy);
  try { return du0.apply(this, arguments); } finally { g.restore(); }
};
var h1 = V.handle1;
V.handle1 = function (e, sim) {
  try {
    var me = this, F = this.skfx, M = this._sk2 || (this._sk2 = { o: {}, t: {}, f: {}, s: {} }), C, u, p, k;
    function put(o) { F.push(o); return o; }
    function cut(map, id) { var q = map[id]; if (q) { q.dur = Math.min(q.dur, Math.max(0.01, q.t) + 0.25); delete map[id]; } }
    function spark(id, c) { var v = sim.byId[id]; if (v && me.onScreen(v.x, v.y)) put({ k: 'sk2_spark', L: 1, sd: v.x * 3 + v.y, tid: id, lx: v.x, ly: v.y, x: v.x, y: v.y, t: 0, dur: 0.32, c: c }); }
    if (e.t === 'blink' && e.x == null) { u = sim.byId[e.id]; if (e.to) { e.x = e.to[0]; e.y = e.to[1]; } else if (u) { e.x = u.x; e.y = u.y; } }      // 자리 옮김을 알릴 때 x · y 를 빠뜨리면 화면의 몸이 사라진다: 여기서 채운다
    if (!F) return h1.apply(this, arguments);
    if (e.t === 'sk2Swap') {
      // 같은 박자에 다른 기술로 밀릴 수도 있다. 실제 교환이 성립한 두 칸만 연결한다.
      u = sim.byId[e.id];
      var skill = u && DS.SKILLS[u.ult], hero = skill && K.HERO[skill.wi];
      k = hero && hero.swapFx;
      if (k && X.KINDS[k] && (this.onScreen(e.from[0], e.from[1]) || this.onScreen(e.to[0], e.to[1])))
        put({ k: k, L: 1, x: e.from[0], y: e.from[1], tx: e.to[0], ty: e.to[1], t: 0, dur: 0.4 });
    } else if (e.t === 'sk2Pet') {
      var D = K.PET[e.pet] || {}; C = colors(null, e.pet);
      (e.ids || []).forEach(function (id, i) { u = sim.byId[id]; if (!u) return;
        if (u.clone) { try { var ow = sim.byId[u.clone]; if (ow) u.arLook = DS.unitSpriteName(ow); } catch (x) {} }      // 분신은 부른 이의 모습으로
        if (!D.bare) put({ k: 'sk2_petring', L: 0, sd: 1, tid: id, lx: u.x, ly: u.y, x: u.x, y: u.y, t: 0, dur: (u.life || 20) + 0.5, c: C });
        if (!me.onScreen(u.x, u.y)) return; var w = me.vu[id]; if (w) w.alpha = 0.02;
        var rise = own(D.rise, '', 'sk2_rise');      // 공용 조각은 이웃한 줄의 체력을 가리지 않게 몸 뒤에 그린다
        put({ k: rise, L: rise === 'sk2_rise' ? 0 : 1, sd: i + 1, x: u.x, y: u.y, t: -i * 0.09, dur: 0.75, uid: id, c: C[0], c2: C[1], c3: C[2] }); });
      if (sim === (DS.G && DS.G.sim) || this.liveDuel) try { DS.ui.A(D.snd || 'curse'); } catch (x) {}
    } else if (e.t === 'die') {
      u = sim.byId[e.id]; var Dv = u && u.pet && K.PET[u.pet];
      if (Dv && this.onScreen(u.x, u.y)) { C = colors(null, u.pet); put({ k: 'sk2_sink', L: 0, sd: 1, x: u.x, y: u.y, t: 0, dur: 0.6, c: C[0], c2: C[1], c3: C[2] }); }
    } else if (e.t === 'sk2Pulse' || e.t === 'sk2End') {
      var Dp = K.PET[e.pet] || {}, Q = (e.t === 'sk2End' ? Dp.end : Dp.pulse) || {}; C = colors(null, e.pet);
      if (this.onScreen(e.x, e.y)) put({ k: own(Q.k, '', 'sk2_ring'), L: 0, sd: 1, x: e.x, y: e.y, t: 0, dur: Q.dur || 0.6, r: e.r, c: C, uid: e.id, fin: e.t === 'sk2End' });
      (e.ids || []).forEach(function (id) { spark(id, C); });
    } else if (e.t === 'sk2Orbit') {
      u = sim.byId[e.id]; cut(M.o, e.id); if (u) M.o[e.id] = put({ k: own(e.k, '', 'sk2_orbit'), L: 1, sd: 1, tid: e.id, lx: u.x, ly: u.y, x: u.x, y: u.y, t: 0, dur: e.dur + 0.2, r: e.r, c: colors(e.sk) });
    } else if (e.t === 'sk2OrbitEnd') cut(M.o, e.id);
    else if (e.t === 'sk2OrbitHit') { p = M.o[e.id]; C = p ? p.c : colors(null); if (p) p.hitT = p.t; (e.ids || []).forEach(function (id) { spark(id, C); }); }
    else if (e.t === 'sk2Trap') { C = colors(e.sk); (e.traps || []).forEach(function (q, i) { M.t[q.id] = put({ k: own(e.k, '', 'sk2_trap'), L: 0, sd: i * 5 + 1, x: q.x, y: q.y, t: -i * 0.08, dur: e.dur + 0.3, c: C }); }); }
    else if (e.t === 'sk2TrapEnd') cut(M.t, e.tid);
    else if (e.t === 'sk2TrapGo') { cut(M.t, e.tid); C = colors(e.sk); if (this.onScreen(e.x, e.y)) put({ k: own(e.k, '_go', 'sk2_ring'), L: 1, sd: 1, x: e.x, y: e.y, t: 0, dur: 0.55, r: 1, c: C }); (e.ids || []).forEach(function (id) { spark(id, C); }); }
    else if (e.t === 'sk2Form') { u = sim.byId[e.id]; cut(M.f, e.id); if (u) M.f[e.id] = put({ k: own(e.k, '', 'sk2_form'), L: 0, sd: 1, tid: e.id, lx: u.x, ly: u.y, x: u.x, y: u.y, t: 0, dur: e.dur + 0.3, c: colors(e.sk) }); }
    else if (e.t === 'sk2FormEnd') cut(M.f, e.id);
    else if (e.t === 'sk2FormHit') { p = M.f[e.id]; C = p ? p.c : colors(null); (e.ids || []).forEach(function (id) { spark(id, C); }); }
    else if (e.t === 'sk2State') { var Ds = K.STATE[e.s], key = e.id + '|' + e.s; cut(M.s, key); u = sim.byId[e.id]; if (e.on && Ds && Ds.k && X.KINDS[Ds.k] && u) M.s[key] = put({ k: Ds.k, L: Ds.L != null ? Ds.L : 1, sd: 1, tid: e.id, lx: u.x, ly: u.y, x: u.x, y: u.y, t: 0, dur: e.dur + 0.2, c: colors(e.sk) }); }
    else if (e.t === 'sk2Cull') (e.ids || []).forEach(function (id) { u = sim.byId[id]; if (u && me.onScreen(u.x, u.y)) put({ k: 'sk2_cull', L: 1, sd: 1, x: u.x, y: u.y, t: 0, dur: 0.4, c: colors(null) }); });
  } catch (x) { if (DS.DEBUG) throw x; }
  return h1.apply(this, arguments);
};
})();
