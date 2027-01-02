













var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var FX = DS.WI_FX2, P = DS.Sim && DS.Sim.prototype; if (!FX || !P) return;
var K = DS.sk2 = { PET: {}, HERO: {}, WAS: {}, STATE: {} };
K.ARCH = { legion: '군단 소환', beast: '수호수 소환', turret: '설치', clone: '분신', flurry: '난무', barrage: '연사', sweep: '휩쓸기', dash: '돌파', snipe: '한 방', fall: '낙하',
  field: '진', chain: '연쇄', gather: '끌어모으기', form: '변신', counter: '반격', mark: '표식', time: '시간', trick: '속임수', heal: '살림', hymn: '북돋움' };
function keep(f, f0) { for (var k in f0) if (Object.prototype.hasOwnProperty.call(f0, k) && f[k] === undefined) f[k] = f0[k]; return f; }
function dist(a, b) { return Math.abs(a.x - b.x) + Math.abs(a.y - b.y); }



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

FX.wOrbit = function (sim, u, e) {
  if (u.dead || sim.result) return;
  var L = sim._sk2O || (sim._sk2O = []), i; for (i = L.length - 1; i >= 0; i--) if (L[i].u === u) L.splice(i, 1);
  L.push({ u: u, e: e, sid: sim._sk2id, until: sim.t + (e.dur || 8), next: sim.t + (e.every || 1) });
  sim.emit({ t: 'sk2Orbit', id: u.id, dur: e.dur || 8, r: e.r || 1, k: e.k || null, sk: sim._sk2id });
};

FX.wTrap = function (sim, u, e, T, pw, c, tgt) {
  if (u.dead || sim.result) return;
  var at = e.at === 'self' || !c ? u : c, sp = e.spread || 1, cand = [], x, y, out = [], L = sim._sk2T || (sim._sk2T = []);
  for (y = at.y - sp; y <= at.y + sp; y++) for (x = at.x - sp; x <= at.x + sp; x++) { if (!sim.pass('foot', x, y) || L.some(function (t) { return t.x === x && t.y === y; })) continue; cand.push({ x: x, y: y, d: (Math.abs(x - at.x) + Math.abs(y - at.y)) * 100 + Math.abs(x - u.x) + Math.abs(y - u.y) }); }
  cand.sort(function (a, b) { return a.d - b.d || a.y - b.y || a.x - b.x; });
  cand.slice(0, e.n || 3).forEach(function (q) { var t = { id: 't' + (sim._sk2Tn = (sim._sk2Tn || 0) + 1), x: q.x, y: q.y, u: u, e: e, sid: sim._sk2id, until: sim.t + (e.dur || 12) }; L.push(t); out.push({ id: t.id, x: t.x, y: t.y }); });
  if (out.length) sim.emit({ t: 'sk2Trap', id: u.id, traps: out, dur: e.dur || 12, k: e.k || null, sk: sim._sk2id });
};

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

K.reg = function (id, big, spec) { spec.guest = id; spec.tier = big ? 5 : 4; spec.own = 1; if (!spec.cancel) spec.cancel = function () {}; return DS.skfx.reg(DS.wiUlt(id, big), spec); };

if (typeof document === 'undefined' || !DS.skfx || !DS.View) return;

var X = DS.skfx, V = DS.View.prototype, PI2 = Math.PI * 2;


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

K.doomPoint = function (V, p) {
  if (p.a.breakAt != null) return [p.a.x, p.a.y];
  var w = V.vu[p.tid], list = V.sim._wDmL;
  if (!w || w.gone || w.u.veil || w.u.dead || !list || list.indexOf(p.mark) < 0) return null;
  return [w.x * 16 + 8, w.y * 16 + 8];
};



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

var N = DS.mon6, T = DS.artTools, HT = DS.artHumanTools;
if (N && T && HT) {
  N.G6.pet = { name: '소환수', rim: '#dfe8ff' };
  var part = T.part;
  K.art = { add: N.add, halo: N.kit.halo, shine: N.kit.shine, circ: HT.circ, el: HT.el, cap: HT.cap, line: T.line, curve: T.curve, dot: T.dot, css: T.css, rgb: T.rgb,
    P: function (g, f, c, sd, hl, ln, gl) { part(g, f, c, { sd: sd, hl: hl, ln: ln, gl: gl }); },
    R: function (x, y, w, h, r) { return function (g) { T.RR(g, x, y, w, h, r); }; },
    V: function (p) { return function (g) { T.poly(g, p); }; },
    B: function (p) { return function (g) { T.blob(g, p); }; },

    lean: function (g, pose, a, fn) { g.save(); g.translate(32, 60); g.rotate(pose === 'atk' ? a : pose === 'hit' ? -a * 0.8 : 0); g.translate(-32, -60 - (pose === 'cast' ? 2 : 0)); fn(); g.restore(); }
  };
}

function petSeam(g, x, y, r, dark, mid, light, a) {
  var b = Math.floor(r * 0.58);
  g.globalAlpha = a * 0.78; g.fillStyle = dark;
  g.fillRect(x - r, y - 1, r * 2, 3); g.fillRect(x - b, y - 2, b * 2, 5);
  g.globalAlpha = a; g.fillStyle = mid;
  g.fillRect(x - r - 2, y - 1, r - b + 3, 1); g.fillRect(x - b, y - 2, b + 2, 1);
  g.fillRect(x + b - 1, y + 1, r - b + 3, 1); g.fillRect(x - 2, y + 2, b + 2, 1);
  g.fillStyle = light; g.fillRect(x - b - 1, y - 1, 3, 1); g.fillRect(x + b - 2, y + 1, 3, 1);
}

function petChip(g, x, y, dx, h, w, dark, mid, light) {
  var u = x + dx, v = y - h, m = x + Math.round(dx * 0.4), n = y - Math.round(h * 0.45);
  g.fillStyle = dark; g.beginPath(); g.moveTo(x, y + 1); g.lineTo(m - w, n); g.lineTo(u, v); g.lineTo(m + w, n + 1); g.fill();
  g.fillStyle = mid; g.beginPath(); g.moveTo(x, y); g.lineTo(m - w, n); g.lineTo(u, v); g.lineTo(m, n + 1); g.fill();
  g.fillStyle = light; g.fillRect(u, v, 1, 1); g.fillRect(m - w, n, w, 1);
}
X.kind('sk2_rise', { L: 0, draw: function (g, p, f, time, W, x, y) {
  var w = W.vu[p.uid], D = w && w.u && K.PET[w.u.pet], air = D && D.base === 'm_griffin', heavy = D && D.still && !air;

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

function at(W, p) { var w = p.tid != null && W.vu ? W.vu[p.tid] : null; if (w && !w.gone) { p.lx = w.x; p.ly = w.y; } return [p.lx * 16 + 8, p.ly * 16 + 4]; }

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

var aw0 = X.awakeStart, aw1 = X.awakeEnd;
if (aw0) X.awakeStart = function (c) { if (c && c.S && c.S.sk2) return; return aw0.apply(this, arguments); };
if (aw1) X.awakeEnd = function (c) { if (c && c.S && c.S.sk2) return; return aw1.apply(this, arguments); };

var du0 = V.drawUnit;
V.drawUnit = function (g, v) {
  var D = v && v.u && v.u.pet && K.PET[v.u.pet], z = D && D.size;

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



(function (K) {
'use strict';
if (!K || typeof document==='undefined') return;
var pens=new WeakMap(), tones=new Map();
function tint(c,r,g,b,a){
  return 'rgb('+Math.round((c>>16)*(1-a)+r*a)+','+Math.round(((c>>8)&255)*(1-a)+g*a)+','+Math.round((c&255)*(1-a)+b*a)+')';
}
function ramp(color){
  var v=tones.get(color);
  if(v)return v;
  if(typeof color!=='string' || !/^#[0-9a-f]{6}$/i.test(color))return null;
  var rgb=parseInt(color.slice(1),16);

  var luma=(rgb>>16)*.3+((rgb>>8)&255)*.59+(rgb&255)*.11;
  if(luma<46 || luma>238)return null;
  v={top:tint(rgb,255,255,240,.48),lit:tint(rgb,255,250,226,.19),
     shade:tint(rgb,33,18,59,.18),deep:tint(rgb,14,14,40,.39)};
  if(tones.size>=256)tones.clear();
  tones.set(color,v);
  return v;
}
function Pen(g){
  this.g=g;
  this.canvas=g.canvas;
  this.reset();

  var a=['save','restore','clip','scale','rotate','translate','transform','setTransform','getTransform',
    'closePath','fillRect','strokeRect','drawImage','setLineDash','createLinearGradient','createRadialGradient'];
  for(var i=0;i<a.length;i++)if(g[a[i]])this[a[i]]=g[a[i]].bind(g);
}
var P=Pen.prototype;
['fillStyle','strokeStyle','globalAlpha','globalCompositeOperation','lineWidth','lineCap','lineJoin','lineDashOffset','imageSmoothingEnabled'].forEach(function(k){
  Object.defineProperty(P,k,{get:function(){return this.g[k];},set:function(v){this.g[k]=v;}});
});
P.reset=function(){this.x0=this.y0=Infinity;this.x1=this.y1=-Infinity;};
P.beginPath=function(){this.reset();this.g.beginPath();};
P.point=function(x,y){
  if(x<this.x0)this.x0=x;
  if(x>this.x1)this.x1=x;
  if(y<this.y0)this.y0=y;
  if(y>this.y1)this.y1=y;
};
P.moveTo=function(x,y){this.point(x,y);this.g.moveTo(x,y);};
P.lineTo=function(x,y){this.point(x,y);this.g.lineTo(x,y);};
P.quadraticCurveTo=function(a,b,x,y){this.point(a,b);this.point(x,y);this.g.quadraticCurveTo(a,b,x,y);};
P.bezierCurveTo=function(a,b,c,d,x,y){this.point(a,b);this.point(c,d);this.point(x,y);this.g.bezierCurveTo(a,b,c,d,x,y);};
P.ellipse=function(x,y,w,h,rot,a,b,ccw){this.point(x-w,y-h);this.point(x+w,y+h);this.g.ellipse(x,y,w,h,rot,a,b,ccw);};
P.arc=function(x,y,r,a,b,ccw){this.point(x-r,y-r);this.point(x+r,y+r);this.g.arc(x,y,r,a,b,ccw);};
P.rect=function(x,y,w,h){this.point(x,y);this.point(x+w,y+h);this.g.rect(x,y,w,h);};
P.fill=function(){
  var g=this.g, w=this.x1-this.x0, h=this.y1-this.y0, a=g.globalAlpha;
  if(w<4 || h<4 || w+h<13 || a<.08 || this.left<=0 || arguments.length)return g.fill.apply(g,arguments);
  var color=g.fillStyle, ink=ramp(color);
  if(!ink)return g.fill();
  this.left--;


  var x=(this.x0+this.x1)*.5, dx=Math.min(w*.38,h*.6,h*h*.55/w);
  var grad=g.createLinearGradient(x-dx*.5,this.y0,x+dx*.5,this.y1);
  grad.addColorStop(0,ink.top);grad.addColorStop(.12,ink.top);
  grad.addColorStop(.125,ink.lit);grad.addColorStop(.34,ink.lit);
  grad.addColorStop(.345,color);grad.addColorStop(.65,color);
  grad.addColorStop(.655,ink.shade);grad.addColorStop(.84,ink.shade);
  grad.addColorStop(.845,ink.deep);grad.addColorStop(1,ink.deep);
  g.fillStyle=grad;g.fill();g.fillStyle=color;
};
P.stroke=function(){
  var g=this.g,w=g.lineWidth,a=g.globalAlpha;
  if(w<1.2 || a<.12 || this.left<=0 || this.x1-this.x0+this.y1-this.y0<9 || arguments.length)return g.stroke.apply(g,arguments);
  var c=g.strokeStyle,ink=ramp(c);
  if(!ink)return g.stroke();
  this.left--;
  g.save();
  g.lineJoin='round';g.lineWidth=w+Math.min(1.35,w*.74);
  g.globalAlpha=a*a*.8;g.strokeStyle=ink.deep;g.stroke();
  g.restore();g.stroke();
  if(w>=2.2){
    g.strokeStyle=ink.top;g.lineWidth=w*.32;g.stroke();
    g.strokeStyle=c;g.lineWidth=w;
  }
};
K.paint=function(g,W){
  if(g instanceof Pen || !W || DS.ultMotion.compact(W) || !g.canvas || !g.createLinearGradient)return g;
  var pen=pens.get(g);
  if(!pen){pen=new Pen(g);pens.set(g,pen);}
  if(pen.left===undefined || pen.clock!==W.time){pen.clock=W.time;pen.left=40;}
  pen.reset();
  return pen;
};
})(DS.sk2);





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


G.buzz = function (c, ms) {
  if (!c || !c.mine || !c.on || c.calm) return;
  var s = DS.G && DS.G.save; if (s && s.opt && s.opt.hap === false) return;
  try { if (typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate(ms); } catch (x) {}
};
G.n = function (V, n) { return V && V.lite ? Math.ceil(n / 2) : n; };
G.t = function (V, time) { return V && V.calmN ? 0 : time; };      // 조용한 화면은 흔들리지 않는다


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

  var A = g.globalAlpha, v, k, c; if (A < 0.012) { g.restore(); return; }
  if (r > 12) { v = 0.012 / A; k = v < 0.05 ? 1 - v * 4 : v < 0.2 ? 0.8 - (v - 0.05) / 0.6 : 0.55; c = 32 * (1 - k); g.drawImage(s, c, c, 64 - 2 * c, 64 - 2 * c, x - r * k, y - r * k * (sy || 1), r * 2 * k, r * 2 * k * (sy || 1)); } else g.drawImage(s, x - r, y - r * (sy || 1), r * 2, r * 2 * (sy || 1));
  g.restore();
}

G.glow = function (g, x, y, r, col, a, sy) { blob(g, x, y, r, col, a == null ? 1 : a, sy, true); };

G.soft = function (g, x, y, r, col, a, sy) { blob(g, x, y, r, col, a == null ? 1 : a, sy, false); };

G.orb = function (g, x, y, r, col, a) { a = a == null ? 1 : a; G.glow(g, x, y, r * 2.4, col, a * 0.55); G.glow(g, x, y, r * 1.25, col, a); G.glow(g, x, y, r * 0.6, '#ffffff', a); };

G.pool = function (g, x, y, r, col, a) { G.glow(g, x, y + 4, r, col, a == null ? 0.6 : a, 0.42); };

G.shadow = function (g, x, y, r, a) { G.soft(g, x, y + 5, r, '#000000', a == null ? 0.35 : a, 0.34); };

G.pillar = function (g, x, y, w, h, col, a) {
  a = a == null ? 1 : a; var s = spr(col), s2 = spr('#ffffff'); if (!s || !(a > 0)) return;
  g.save(); g.globalCompositeOperation = 'lighter'; g.imageSmoothingEnabled = true;
  var A = g.globalAlpha; g.globalAlpha = A * min(1, a * 0.7); g.drawImage(s, x - w, y - h, w * 2, h * 1.12);
  g.globalAlpha = A * min(1, a); g.drawImage(s, x - w * 0.5, y - h, w, h * 1.08); g.drawImage(s2, x - w * 0.2, y - h * 0.96, w * 0.4, h);
  g.restore(); G.pool(g, x, y, w * 1.5, col, a * 0.7);
};



G.ring = function (g, x, y, r, col, a, o) {
  if (!(a > 0) || !(r > 0)) return; o = o || {}; var w = o.w || 3, sq = o.sq == null ? 0.46 : o.sq || 1;
  g.save(); g.globalCompositeOperation = 'lighter'; var A = g.globalAlpha; g.translate(x, y); g.scale(1, sq);
  if (A * a < 0.014) { g.restore(); return; }
  g.strokeStyle = col; if (A * a * 0.28 > 0.012) { g.globalAlpha = A * a * 0.28; g.lineWidth = w * 2.6; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke(); }
  g.globalAlpha = A * a * 0.85; g.lineWidth = w; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke();
  if (o.core !== false) { g.strokeStyle = '#ffffff'; g.globalAlpha = A * a * 0.9; g.lineWidth = max(0.6, w * 0.34); g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke(); }
  g.restore();
};

G.flare = function (g, x, y, r, col, a, rot) {
  if (!(a > 0) || !(r > 0)) return; var i, k;
  G.glow(g, x, y, r * 0.9, col, a);
  g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= min(1, a); g.translate(x, y); g.rotate(rot || 0); g.fillStyle = '#ffffff';
  for (i = 0; i < 2; i++) { k = i ? 0.62 : 1; g.beginPath(); g.moveTo(-r * k, 0); g.lineTo(0, -r * 0.09); g.lineTo(r * k, 0); g.lineTo(0, r * 0.09); g.fill(); g.rotate(PI / 2); }
  g.restore();
};

G.lines = function (g, x, y, r0, r1, n, seed, col, a, sq) {
  if (!(a > 0)) return; var i, an, q, w, c, s, k0, k1;
  g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= min(1, a); g.fillStyle = col; sq = sq || 1;
  for (i = 0; i < n; i++) {
    an = (i + hs(i, seed) * 0.8) / n * TAU; q = 0.55 + 0.45 * hs(i, seed + 3); w = 0.035 + 0.03 * hs(i, seed + 5); c = cos(an); s = sin(an) * sq; k0 = r0 + (r1 - r0) * (1 - q) * 0.5; k1 = r0 + (r1 - r0) * q;
    g.beginPath(); g.moveTo(x + c * k0, y + s * k0); g.lineTo(x + cos(an + w) * k1, y + sin(an + w) * sq * k1); g.lineTo(x + cos(an - w) * k1, y + sin(an - w) * sq * k1); g.fill();
  }
  g.restore();
};

G.hit = function (g, x, y, r, f, col, seed) {
  var k = out(f), a = 1 - u01(f);
  if (f < 0.3) G.glow(g, x, y, r * (0.9 + f * 2), '#ffffff', (0.3 - f) / 0.3 * 0.9);
  G.glow(g, x, y, r * (0.7 + k * 0.6), col, a * 0.8);
  G.ring(g, x, y + 3, r * (0.25 + k * 0.95), col, a * a, { w: 2.4 * (1 - f) + 0.6 });
  G.lines(g, x, y, r * (0.3 + k * 0.5), r * (0.7 + k * 0.9), 9, seed || 1, '#ffffff', a * (f < 0.5 ? 1 : 2 - f * 2) * 0.8, 0.8);
  if (f < 0.45) G.flare(g, x, y, r * (0.7 + f), col, 1 - f / 0.45, 0.4);
};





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

G.streak = function (g, x0, y0, x1, y1, w, col, a) {
  if (!(a > 0)) return; var dx = x1 - x0, dy = y1 - y0, L = sqrt(dx * dx + dy * dy) || 1, nx = -dy / L, ny = dx / L, pass, k, A;
  g.save(); g.globalCompositeOperation = 'lighter'; A = g.globalAlpha;
  for (pass = 0; pass < 3; pass++) {
    k = pass === 0 ? 2.4 : pass === 1 ? 1 : 0.4; g.fillStyle = pass === 2 ? '#ffffff' : col; g.globalAlpha = A * min(1, a) * (pass === 0 ? 0.22 : pass === 1 ? 0.85 : 1);
    g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1 - dx * 0.16 + nx * w * k, y1 - dy * 0.16 + ny * w * k); g.lineTo(x1, y1); g.lineTo(x1 - dx * 0.16 - nx * w * k, y1 - dy * 0.16 - ny * w * k); g.fill();
  }
  g.restore(); G.glow(g, x1, y1, w * 3.2, col, a * 0.9);
};

G.beam = function (g, x0, y0, x1, y1, w, col, a, flick) {
  if (!(a > 0)) return; var k = 1 + 0.12 * sin((flick || 0) * 43), A, i, ws = [w * 3.4 * k, w * 1.7 * k, w * 0.7], as = [0.2, 0.75, 1];
  g.save(); g.globalCompositeOperation = 'lighter'; A = g.globalAlpha; g.lineCap = 'round';
  for (i = 0; i < 3; i++) { g.strokeStyle = i === 2 ? '#ffffff' : col; g.globalAlpha = A * min(1, a) * as[i]; g.lineWidth = ws[i]; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); }
  g.restore(); G.orb(g, x0, y0, w * 1.6, col, a * 0.9); G.orb(g, x1, y1, w * 2.1 * k, col, a);
};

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

G.embers = function (g, x, y, w, h, time, seed, col, n, a) {
  var i, q, px, py; a = a == null ? 1 : a;
  for (i = 0; i < n; i++) { q = (time * (0.35 + 0.4 * hs(i, seed)) + hs(i, seed + 1)) % 1; px = x + (hs(i, seed + 2) - 0.5) * w + sin(time * 2.2 + i) * 2.5; py = y - q * h; G.glow(g, px, py, 1.8 + 1.6 * hs(i, seed + 3), i % 3 ? col : '#ffffff', a * sin(PI * q)); }
};

G.puff = function (g, x, y, f, seed, col, a, o) {
  o = o || {}; var n = o.n || 6, r = o.r || 18, s = o.s || 9, rise = o.rise == null ? 6 : o.rise, i, an, k = out(f), al = (a == null ? 0.5 : a) * (1 - u01(f));
  if (!(al > 0)) return;
  for (i = 0; i < n; i++) { an = hs(i, seed) * TAU; G.soft(g, x + cos(an) * r * k * (0.5 + 0.5 * hs(i, seed + 1)), y + sin(an) * r * k * (o.flat ? 0.3 : 0.55) - rise * f * (0.4 + hs(i, seed + 2)), s * (0.7 + 0.6 * hs(i, seed + 3)) * (0.6 + 0.6 * k), col, al, o.flat ? 0.6 : 1); }
};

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





G.dust = function (g, x, y, q, seed, a, big, cols) {
  if (!(a > 0.01)) return; var n = big ? 8 : 5, k = 1 - Math.pow(1 - u01(q), 3), C = cols || ['#a8946e', '#d2c09a', '#efe4c6'], i;
  function ball(col, cx, cy, rx, ry) { g.fillStyle = col; g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, TAU); g.fill(); }
  g.save(); g.globalAlpha *= a;
  for (i = 0; i < n; i++) { var an = hs(i, seed) * TAU, d = (big ? 30 : 15) * k * (0.45 + 0.55 * hs(i, seed + 1)), r = (big ? 11 : 7) * (0.55 + 0.75 * k) * (0.7 + 0.6 * hs(i, seed + 2)), cx = x + cos(an) * d, cy = y + sin(an) * d * 0.42 - (6 + 14 * hs(i, seed + 3)) * q - r * 0.3;
    ball(C[0], cx, cy + r * 0.22, r * 1.06, r * 0.9); ball(C[1], cx, cy, r, r * 0.84); ball(C[2], cx - r * 0.22, cy - r * 0.26, r * 0.62, r * 0.48); }
  g.restore();
};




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


G.fade = function (cv, b, s, k) {
  var q = cv && cv.getContext && cv.getContext('2d'), w, h, g, i; if (!q) return cv; k = k || 1; b = (b == null ? 24 : b) * k; s = (s == null ? 40 : s) * k; w = cv.width; h = cv.height; q.save(); q.setTransform(1, 0, 0, 1, 0, 0); q.globalAlpha = 1; q.globalCompositeOperation = 'destination-out';
  if (b > 0) { g = q.createLinearGradient(0, h - b, 0, h); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.55, 'rgba(0,0,0,0.45)'); g.addColorStop(1, 'rgba(0,0,0,1)'); q.fillStyle = g; q.fillRect(0, h - b, w, b); }
  if (s > 0) for (i = 0; i < 2; i++) { g = q.createLinearGradient(i ? w : 0, 0, i ? w - s : s, 0); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.35, 'rgba(0,0,0,0.85)'); g.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = g; q.fillRect(i ? w - s : 0, 0, s, h); }
  q.restore(); return cv;
};


G.warm = function (c, L) {
  var n = 0; if (!c || !c.at || !L || !L.length) return c;
  (function go() { if (n < L.length) c.at(0.05, function () { try { L[n++](); } finally { go(); } }); })(); return c;
};
})();



var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var K = DS.sk2, X = DS.skfx, U = DS.ultfx; if (!K) return;


K.pet('jw_spear', { name: '그림자 창병', base: 'm_pike', sprite: 'sk2_jw_spear', c: ['#8f7dff', '#15102e', '#dfe6ff'] });
K.pet('jw_bow', { name: '그림자 궁수', base: 'm_archer', sprite: 'sk2_jw_bow', hp: 0.8, c: ['#8f7dff', '#15102e', '#dfe6ff'] });
K.hero('jinwoo', { arch: 'legion',
  base: { name: '일어나라', tg: 'self', area: 'adj', side: 'enemy', fx: 'dark', ic: 'mark', beats: [0.55, 1.05],
    eff: [{ t: 'dmg', m: 0.8, b: 0 }, { t: 'dmg', m: 0.8, b: 1 }, { t: 'wPet', pet: 'jw_spear', n: 2, dur: 18, k: 0.7, ka: 0.72, kh: 0.9, kd: 1.1, b: 1 }, { t: 'wReap', pet: 'jw_spear', dur: 18, max: 1, r: 4, k: 0.7, ka: 0.72, kh: 0.9, kd: 1.1, b: 1 }],
    desc: '발밑에서 그림자가 번져 둘레 적을 두 번 친다. 모두 130%. 그림자 창병 둘이 일어나 18초 동안 싸운다. 그동안 4칸 안에서 처음 쓰러지는 적도 그림자 창병이 되어 일어난다.' },
  aw: { name: '임금의 땅', tg: 'self', area: 'adj', side: 'enemy', fx: 'dark', ic: 'mark', beats: [0.5, 0.95, 1.5],
    eff: [{ t: 'dmg', m: 0.6, b: 0 }, { t: 'dmg', m: 0.6, b: 1 }, { t: 'dmg', m: 1.0, b: 2 }, { t: 'gauge', v: -30, b: 2 },
      { t: 'wPet', pet: 'jw_spear', n: 1, dur: 22, k: 0.75, ka: 0.8, kh: 0.9, kd: 1.1, b: 2 }, { t: 'wPet', pet: 'jw_bow', n: 1, dur: 22, k: 0.75, ka: 0.8, kh: 0.9, kd: 1.1, b: 2 },
      { t: 'wReap', pet: 'jw_spear', dur: 22, max: 2, r: 5, k: 0.75, ka: 0.8, kh: 0.9, kd: 1.1, b: 2 }],
    desc: '그림자의 땅이 넓게 번져 둘레 적을 세 번 친다. 모두 170%, 게이지를 30 깎는다. 그림자 창병과 그림자 궁수가 일어나 22초 동안 싸운다. 그동안 5칸 안에서 쓰러지는 적은 그림자 창병이 되어 일어난다 (둘까지).' } });


if (K.art) (function () {
  var A = K.art, P = A.P, V = A.V, B = A.B, cap = A.cap, dot = A.dot, line = A.line, C = '#161b40', C2 = '#2a3272', C3 = '#3d4a9c', E = '#a8e0ff';
  function body(g, pose, step, bow) {
    var s = step === 1 ? -1.4 : step === 2 ? 1.4 : 0, atk = pose === 'atk', cast = pose === 'cast';
    P(g, B([13, 60, 19, 56.4, 32, 55.4, 45, 56.4, 51, 60, 32, 62.6]), C2, 1, 0.3, 0);      // 발밑의 안개
    P(g, cap(27.4, 43, 25.6 - s, 57.6, 3.5), C, 1.2, 0.5); P(g, cap(36.6, 43, 38.4 + s, 57.6, 3.5), C, 1.2, 0.5);
    P(g, V([27, 44, 37, 44, 39, 52, 32, 49, 25, 52]), C2, 1, 0.5);      // 허리 갑옷
    P(g, V([21.6, 27, 42.4, 27, 39.6, 45.4, 24.4, 45.4]), C, 3, 1);
    line(g, [32, 29, 32, 44], C3, 1.1);
    P(g, V([16.6, 25, 26.4, 22.4, 27.6, 30.6, 18.6, 33]), C2, 1.6, 0.9); P(g, V([37.6, 22.4, 47.4, 25, 45.4, 33, 36.4, 30.6]), C2, 1.6, 0.9);      // 어깨
    P(g, V([24.4, 23.6, 25, 12.4, 32, 8.4, 39, 12.4, 39.6, 23.6, 32, 26]), C, 2.6, 1);      // 투구
    P(g, V([30.6, 9.4, 33.4, 9.4, 37.4, 0.6, 31.4, 4]), C3, 0.8, 0.5);
    P(g, V([26, 15.4, 38, 15.4, 37.4, 19.6, 26.6, 19.6]), '#0a0c1e', 0, 0, 0); dot(g, 29, 17.5, 1.5, E); dot(g, 35.4, 17.5, 1.5, E);
    if (bow) {
      var px = atk ? 50 : 47, py = atk ? 30 : 34; P(g, cap(42, 30, px - 2, py, 2.6), C, 1, 0.4);
      A.curve(g, px, py - 15, px + 9, py, px, py + 15, C3, 2.2); line(g, [px, py - 15, atk ? px - 9 : px, py, px, py + 15], E, 0.7);
      if (atk || cast) { line(g, [px - 9, py, px + 10, py], E, 1.4); P(g, V([px + 9, py - 2.4, px + 15, py, px + 9, py + 2.4]), E, 0, 0, 0); }
      P(g, cap(22, 30, atk ? 40 : 26, atk ? 30 : 40, 2.6), C, 1, 0.4);
    } else {
      var tx = atk ? 60 : cast ? 44 : 50, ty = atk ? 34 : cast ? 4 : 9, bx = atk ? 20 : cast ? 40 : 44, by = atk ? 38 : 58;
      P(g, cap(22, 30, 24, 41, 2.6), C, 1, 0.4);
      line(g, [bx, by, tx, ty], C3, 2.2); P(g, V(atk ? [56, 30.6, 64, 33.4, 56.6, 37.6] : cast ? [41, 6, 44, -4, 47, 6] : [47, 11.6, 51.4, 1, 53.6, 11.6]), E, 0.8, 0.6);
      P(g, cap(42, 30, atk ? 44 : 45.6, atk ? 36 : 34, 2.6), C, 1, 0.4);
    }
  }
  [['sk2_jw_spear', 0], ['sk2_jw_bow', 1]].forEach(function (q) {
    A.add(q[0], { g: 'pet', rim: '#8f7dff', glow: function (g) { A.halo(g, 32, 40, 26, '#6a58e0', 0.3); }, draw: function (g, pose, step) {
      if (pose === 'die') { P(g, B([9, 60, 17, 54.6, 32, 52.6, 47, 54.6, 55, 60, 32, 63]), C, 2, 0.6); dot(g, 27.6, 57, 1.3, E); dot(g, 35, 57, 1.3, E); return; }
      A.lean(g, pose, 0.16, function () { body(g, pose, step, q[1]); });
    } });
  });
})();

if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, hs = X.hs, out = U.out, u01 = U.u01;
var JW = { k: '#07061a', d: '#2a2070', v: '#8f7dff', e: '#dfe6ff', m: '#15103c' };

function jwPool(g, x, y, R, k, t, ph) { var i, n = 30, an, rr; g.beginPath(); for (i = 0; i <= n; i++) { an = i / n * PI * 2; rr = R * k * (1 + 0.07 * sin(an * 5 + t * 2.2 + ph)); g[i ? 'lineTo' : 'moveTo'](x + cos(an) * rr, y + sin(an) * rr * 0.46); } }

X.kind('jw_land', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  var el = f * p.dur, wane = u01((el - p.dur + 1.3) / 1.3), a = u01(el / 0.1) * (1 - wane), R = p.r * G.out(el / 0.45) * (1 - 0.22 * wane), t = G.t(V, time), i, lite = V.lite, A, an, age, nf = lite ? 5 : 10;
  y += 4; g.save(); g.globalAlpha *= a; A = g.globalAlpha;
  G.soft(g, x, y, R * 2.2, JW.k, 0.95, 0.5);
  [[1.1, 0.35, JW.d, 1], [1, 0.95, JW.k, 2], [0.7, 0.6, JW.m, 3], [0.36, 0.5, JW.d, 4]].forEach(function (q) { g.globalAlpha = A * q[1]; g.fillStyle = q[2]; jwPool(g, x, y, R, q[0], t, q[3]); g.fill(); });
  g.save(); g.globalCompositeOperation = 'lighter'; jwPool(g, x, y, R, 1.02, t, 2); g.strokeStyle = JW.v; g.lineWidth = 1.8; g.globalAlpha = A * (0.5 + 0.2 * sin(t * 6)); g.stroke(); g.strokeStyle = JW.e; g.lineWidth = 0.6; g.globalAlpha = A * 0.6; g.stroke(); g.restore();
  g.globalAlpha = A;
  for (i = 0; i < nf; i++) { an = i / nf * PI * 2 + 0.3; G.fire(g, x + cos(an) * R * 0.97, y + sin(an) * R * 0.45, 8, 10 + 9 * hs(i, 3), t + i, i, 0.5, ['#2a2070', '#6a58e0', '#cfd6ff']); }
  G.embers(g, x, y, R * 1.7, 46, t * 1.1, 5, JW.v, lite ? 6 : 14, 0.9);
  for (i = 0; i < p.at.length; i++) { age = el - p.at[i]; if (age > 0 && age < 0.45) G.ring(g, x, y, R * (0.2 + 0.95 * G.out(age / 0.45)), i === p.at.length - 1 ? JW.e : JW.v, 1 - age / 0.45, { w: 2.2 }); }
  g.restore();
} });

X.kind('jw_spike', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  var k = f < 0.22 ? G.back(f / 0.22) : 1 - 0.35 * u01((f - 0.6) / 0.4), a = f < 0.6 ? 1 : (1 - f) / 0.4, H = p.h * k, i, j, lean = p.i % 2 ? 1 : -1;
  for (j = 0; j < p.pts.length; j++) {
    var px = x + p.pts[j][0] * 16, py = y + p.pts[j][1] * 16 + 6;
    G.pool(g, px, py - 4, 16, JW.v, 0.7 * a);
    g.save(); g.globalAlpha *= a;
    for (i = -1; i <= 1; i++) { var w = i ? 4 : 6.4, h = H * (i ? 0.6 + 0.12 * hs(j, i + 3) : 1), bx = px + i * 7, tx = bx + i * 3 + lean * (2 + h * 0.08), ty = py - h;
      g.fillStyle = JW.k; g.beginPath(); g.moveTo(bx - w, py); g.lineTo(tx, ty); g.lineTo(bx + w, py); g.fill();
      g.fillStyle = JW.d; g.beginPath(); g.moveTo(bx - w, py); g.lineTo(tx, ty); g.lineTo(bx - w * 0.2, py); g.fill();
      g.save(); g.globalCompositeOperation = 'lighter'; g.lineJoin = 'round'; g.strokeStyle = JW.v; g.lineWidth = 1.4; g.beginPath(); g.moveTo(bx - w, py); g.lineTo(tx, ty); g.lineTo(bx + w, py); g.stroke(); g.strokeStyle = JW.e; g.lineWidth = 0.5; g.beginPath(); g.moveTo(bx - w, py); g.lineTo(tx, ty); g.stroke(); g.restore();
      if (!i && f < 0.35) G.flare(g, tx, ty, 7, JW.e, 1 - f / 0.35, 0.3); }
    g.restore();
    if (f < 0.6) { G.glow(g, px, py - 6, (p.fin ? 22 : 16) * (1 - f / 0.6) + 6, JW.v, 0.8 * (1 - f / 0.6)); G.ring(g, px, py, 5 + (p.fin ? 24 : 17) * G.out(f / 0.6), JW.e, 1 - f / 0.6, { w: 1.6 }); if (!V.lite) G.sparks(g, px, py - 6, f / 0.6, j + 9, JW.e, { n: 5, r: 18, up: 0.8, len: 5 }); if (!V.lite) G.debris(g, px, py, f / 0.6, j + 4, '#3b3490', { n: 5, r: 16, h: 16, s: 2.2, dark: JW.k }); }
  }
} });

function jwShade(g, G, s) {
  g.fillStyle = JW.k; g.beginPath(); g.moveTo(-7, 0); g.lineTo(-8, -13); g.lineTo(-5, -16); g.lineTo(-4.6, -22); g.lineTo(0, -25.5); g.lineTo(4.6, -22); g.lineTo(5, -16); g.lineTo(8, -13); g.lineTo(7, 0); g.fill(); g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = JW.v; g.lineWidth = 1.1; g.lineJoin = 'round'; g.stroke(); g.restore();
  g.fillStyle = JW.d; g.beginPath(); g.moveTo(-8, -13); g.lineTo(-5, -16); g.lineTo(-2, -13); g.lineTo(-4, -4); g.fill(); g.fillRect(-0.6, -29, 1.2, 5);
  g.fillStyle = '#4a40b0'; g.fillRect(s * 9, -31, 1.4, 31); g.fillStyle = JW.v; g.beginPath(); g.moveTo(s * 9 - 1.4, -30); g.lineTo(s * 9 + 0.7, -37); g.lineTo(s * 9 + 2.8, -30); g.fill();
  G.glow(g, -2, -19.5, 2.6, '#a8e0ff', 1); G.glow(g, 2, -19.5, 2.6, '#a8e0ff', 1);
}

X.kind('jw_rise', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  var el = f * p.dur, n = p.big ? 8 : 5, i, t = G.t(V, time), fade = 1 - u01((el - 0.25) / (p.dur - 0.25)), top = V.cam.y - 12;
  y += 6;
  G.pillar(g, x, y, (p.big ? 44 : 30) * (0.5 + 0.5 * G.out(el * 5)) * (0.5 + 0.5 * fade), y - top, JW.d, fade); G.pillar(g, x, y, (p.big ? 22 : 15) * (0.5 + 0.5 * fade), y - top, JW.v, fade * (0.85 + 0.15 * sin(t * 26)));
  G.embers(g, x, y, 50, y - top, t * 2.2, 7, JW.e, V.lite ? 6 : 14, fade);
  for (i = 0; i < n; i++) {
    var an = i / n * PI * 2 + 0.4, d = el - 0.06 * i, k = G.back(d / 0.3), go = u01((d - 0.75) / 0.5), px = x + cos(an) * p.r * 0.78, py = y + sin(an) * p.r * 0.36; if (d <= 0 || go >= 1) continue;
    G.pool(g, px, py - 4, 15, JW.v, 0.8 * (1 - go));
    g.save(); g.beginPath(); g.rect(px - 16, py - 44, 32, 45); g.clip(); g.globalAlpha *= 1 - go; g.translate(px, py + 30 * (1 - k) - 6 * go); jwShade(g, G, cos(an) > 0 ? 1 : -1); g.restore();
    if (d < 0.35) G.ring(g, px, py, 4 + 14 * G.out(d / 0.35), JW.v, 1 - d / 0.35, { w: 1.4 });
    if (go > 0) G.puff(g, px, py - 12, go, i + 3, '#2c2668', 0.7, { n: 4, r: 9, s: 6, rise: 14 });
  }
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('jinwoo', big)], B = S.beats, Z = B[B.length - 1], R = big ? 62 : 46;
  K.reg('jinwoo', big, { motion: big ? '그림자의 땅을 넓히고 군대를 일으키기' : '그림자를 번지게 하고 병사를 일으키기',
    cast: function (c) {
      if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c);
      c.dim(Z - 0.4).castPose(JW.v).sfx('dark').light(c.ux, c.uy, 40, JW.v, 0.5, 0.5);
      c.jw = c.fx('jw_land', { x: c.ux, y: c.uy, r: R, at: B, dur: Z + 2.6 });
      if (!c.calm) c.pose('back', B[0] - 0.06, 2);
      K.G.buzz(c, [20, 40, 20]);
    },
    cancel: function (c) { c.jwCut = true; if (c.jw) c.jw.t = c.jw.dur; },
    beat: function (c, i, L) {
      var pts = [], G = K.G;
      if (L) { var jp = c.fx('w3_prop', { x: c.ux, y: c.uy, track: { get cancel() { return c.jwCut; } }, key: big ? 'p3_throne' : 'p3_legion', way: 'rise', z: big ? 0.66 : 0.72, dy: big ? 18 : 15, gy: 60, gl: '#6a3aff', gr: 124, hot: 0.2, em: '#a88aff', sink: 30, d: 0.05, dur: 3.45 }); c.dim(0.05); }
      if (L) { c.fx('jw_rise', { x: c.ux, y: c.uy, r: R, big: big, dur: 1.5 }); }
      c.hits(function (tx, ty) { pts.push([tx - c.ux, ty - c.uy]); c.burst(tx, ty - 0.3, [JW.v, JW.d, JW.e], c.lite ? 3 : 6, { spd: 60, up: 40, life: 0.4 }); }, 10);
      if (pts.length) c.fx('jw_spike', { x: c.ux, y: c.uy, pts: pts, i: i, fin: L, h: L ? (big ? 56 : 46) : 30 + 4 * i, dur: L ? 0.8 : 0.55 });
      if (L) c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: '일어나라.', s: c.u.face < 0 ? -1 : 1, c: [JW.v, JW.k, JW.e], dur: 1.4 });      // 붓의 공용 말풍선. 가시 위에 보이게 뒤에 만든다
      c.sfx(L ? 'slam' : 'slash').shake(L ? (big ? 0.38 : 0.28) : 0.15).stop(L ? 0.07 : 0.03).light(c.ux, c.uy, R, JW.v, L ? 0.7 : 0.45, L ? 0.5 : 0.25);
      if (!L) { G.buzz(c, 24); if (i === B.length - 2) c.at(0.1, function (c2) { if (!c.jwCut) { c2.sfx('charge'); G.buzz(c2, [12, 70, 12, 70, 12]); } }); return; }
      c.boom('quakeHit').flash(JW.e, 0.08).wash(JW.d, 0.1, 0.9); G.buzz(c, [80, 40, 150]);
      [0.2, 0.45, 0.75].forEach(function (t, j) { c.at(t, function (c2) { if (!c.jwCut) c2.shake(0.22 - 0.05 * j); }); });
    } });
});
})();

;document.getElementById('firstLight').parts++;
