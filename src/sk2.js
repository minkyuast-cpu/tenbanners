// 필살기 대개편 (sk2) 의 틀: 영웅마다 쓰임새가 다른 필살기. 설계는 docs/sk2/README.md, 만드는 법은 docs/sk2/BUILD.md
//   이 파일은 틀만 둔다. 영웅은 sk2_<묶음>.js 가 K.hero(id, { arch, base, aw }) 로 적고, 그림은 X.reg 로 건다.
//   ① 전용 소환수   K.pet(열쇠, { name, base, sprite, … }) 와 효과 wPet { pet, n, dur, at, k, ka, kh, kd, cap }
//                   base = DS.MERCS 의 종류(걸음, 거리, 치는 법을 빌린다) · sprite = 제 그림(K.art 로 그린다) · 세기는 부른 이의 몫
//   ② 쓰러진 자리에서   wReap { pet, dur, max, r, k… }  dur 초 동안 둘레 r 칸에서 쓰러진 적의 자리에 소환수가 일어난다 (max 까지)
//   모두 엔진 시계와 엔진 난수만 쓴다 (실시간 결투의 두 기기가 같아야 한다). 저장에는 아무것도 남기지 않는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var FX = DS.WI_FX2, P = DS.Sim && DS.Sim.prototype; if (!FX || !P) return;
var K = DS.sk2 = { PET: {}, HERO: {}, n: {} };
K.ARCH = { legion: '군단 소환', beast: '수호수 소환', turret: '설치', clone: '분신', flurry: '난무', barrage: '연사', sweep: '휩쓸기', dash: '돌파', snipe: '한 방', fall: '낙하',
  field: '진', chain: '연쇄', gather: '끌어모으기', form: '변신', counter: '반격', mark: '표식', time: '시간', trick: '속임수', heal: '살림', hymn: '북돋움' };
function keep(f, f0) { for (var k in f0) if (Object.prototype.hasOwnProperty.call(f0, k) && f[k] === undefined) f[k] = f0[k]; return f; }
function dist(a, b) { return Math.abs(a.x - b.x) + Math.abs(a.y - b.y); }

// ───────── 영웅의 필살기를 새 설계로 바꿔 적는다 ─────────
//   spec = { arch: '갈래 열쇠', base: { name, tg, …, eff, desc }, aw: { … } }. desc 에는 약점 문장을 적지 않는다 (지금 것을 그대로 잇는다)
var SHAPE = ['len', 'rng', 'area', 'n', 'r', 'side', 'beats', 'fall', 'zone', 'wx', 'fist', 'vfx', 'dash', 'back', 'row', 'cap', 'tempo', '_wX'];
var QUIET = { floor: 0, delay: 0, span: 0.01, draw: function () {} };
K.hero = function (id, spec) {
  if (!K.ARCH[spec.arch] && !/^new:/.test(spec.arch || '')) throw Error('sk2 갈래 ' + id);
  K.HERO[id] = spec;
  if (DS.ultMotion && DS.ultMotion.solo) DS.ultMotion.solo[id] = spec.solo || QUIET;      // 옛 마무리 동작은 새 장면과 맞지 않는다 (제 것이 있으면 spec.solo)
  [['base', false], ['aw', true]].forEach(function (q) {
    var S = DS.SKILLS[DS.wiUlt(id, q[1])], N = spec[q[0]], k; if (!S || !N) throw Error('sk2 ' + id + ' ' + q[0]);
    var weak = (S.desc || '').split(' 약점:')[1];
    SHAPE.forEach(function (key) { delete S[key]; });
    for (k in N) S[k] = N[k];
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
    hp: Math.round(u.mhp * (e.kh || k) * (D.hp || 1)), mp: 0, mmp: 0, atk: Math.round(pow * (e.ka || k) * (D.at || 1)), mag: Math.round(pow * (e.ka || k) * (D.at || 1)),
    def: Math.round((u.def || 0) * (e.kd || k + 0.2)), res: Math.round((u.res || 0) * (e.kd || k + 0.2)), spd: o.spd || m.spd, mv: o.mv != null ? o.mv : m.mv, mt: o.mt || m.mt,
    rng: (o.rng || m.rng).slice(), atkKind: o.atk || m.atk, dtype: o.dtype || m.dtype, kind: o.kind || m.kind, tags: (o.tags || m.tags || []).slice(), life: life, x: at.x, y: at.y };
  if (o.kite != null ? o.kite : m.kite) s.kite = o.kite != null ? o.kite : m.kite;
  if (u.side === 'enemy') { s.grp = u.grp; s.summoned = true; s.expMul = 0; }
  s.mhp = s.hp;
  var nu = sim.add(s); if (nu) { nu.aggro = true; nu.gauge = 40; }
  return nu;
}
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
// 그림을 건다: K.reg('jinwoo', 각성인가, { motion, cast, beat, … }). 주인, 단계, 전용 표시, 중단은 여기서 채운다
K.reg = function (id, big, spec) { spec.guest = id; spec.tier = big ? 5 : 4; spec.own = 1; if (!spec.cancel) spec.cancel = function () {}; return DS.skfx.reg(DS.wiUlt(id, big), spec); };

if (typeof document === 'undefined' || !DS.skfx || !DS.View) return;
// ═════════ 화면 ═════════
var X = DS.skfx, V = DS.View.prototype, PI2 = Math.PI * 2;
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
// 일어나는 순간: 발밑에서 빛깔 있는 기둥이 솟고, 몸은 아래에서부터 드러난다. 물러날 때는 가라앉는다
X.kind('sk2_rise', { L: 1, draw: function (g, p, f, time, W, x, y) {
  var w = W.vu[p.uid], a = f < 0.7 ? 1 : (1 - f) / 0.3, k = Math.min(1, f / 0.45), i;
  if (w) w.alpha = Math.min(1, Math.max(0.02, (f - 0.18) / 0.4));
  g.save(); g.globalAlpha = a * 0.55; g.fillStyle = p.c2; g.beginPath(); g.ellipse(x, y + 5, 13 + 5 * k, 5 + 2 * k, 0, 0, PI2); g.fill();
  g.globalAlpha = a * (1 - k) * 0.9; g.fillStyle = p.c; g.beginPath(); g.moveTo(x - 9, y + 5); g.quadraticCurveTo(x - 7, y - 20 - 30 * k, x, y - 34 - 26 * k); g.quadraticCurveTo(x + 7, y - 20 - 30 * k, x + 9, y + 5); g.closePath(); g.fill();
  for (i = 0; i < (W.calmN ? 0 : 6); i++) { var q = (f * 1.4 + i / 6) % 1; g.globalAlpha = a * (1 - q) * 0.8; g.fillStyle = i % 2 ? p.c : p.c3; g.fillRect(x + (X.hs(i, p.sd || 1) - 0.5) * 22, y + 4 - q * 34, 2, 4 + 3 * (1 - q)); }
  g.restore();
} });
X.kind('sk2_sink', { L: 0, draw: function (g, p, f, time, W, x, y) {
  g.save(); g.globalAlpha = (1 - f) * 0.6; g.fillStyle = p.c2; g.beginPath(); g.ellipse(x, y + 5, 15 * (1 - f * 0.5), 6 * (1 - f * 0.5), 0, 0, PI2); g.fill();
  g.globalAlpha = (1 - f) * 0.8; g.fillStyle = p.c; for (var i = 0; i < 4; i++) g.fillRect(x + (X.hs(i, 7) - 0.5) * 20, y + 2 - f * 18 * (0.5 + X.hs(i, 3)), 2, 3); g.restore();
} });
var h1 = V.handle1;
V.handle1 = function (e, sim) {
  try {
    if (e.t === 'sk2Pet') {
      var D = K.PET[e.pet] || {}, me = this, C = D.c || ['#9a6aff', '#1a1230', '#efe4ff'];
      (e.ids || []).forEach(function (id, i) { var u = sim.byId[id]; if (!u || !me.onScreen(u.x, u.y) || !me.skfx) return; var w = me.vu[id]; if (w) w.alpha = 0.02; me.skfx.push({ k: D.rise || 'sk2_rise', L: 1, sd: i + 1, x: u.x, y: u.y, t: -i * 0.09, dur: 0.75, uid: id, c: C[0], c2: C[1], c3: C[2] }); });
      if (sim === (DS.G && DS.G.sim) || this.liveDuel) try { DS.ui.A(D.snd || 'curse'); } catch (x) {}
    } else if (e.t === 'die') {
      var v = sim.byId[e.id], Dv = v && v.pet && K.PET[v.pet];
      if (Dv && this.skfx && this.onScreen(v.x, v.y)) { var Cv = Dv.c || ['#9a6aff', '#1a1230', '#efe4ff']; this.skfx.push({ k: 'sk2_sink', L: 0, sd: 1, x: v.x, y: v.y, t: 0, dur: 0.6, c: Cv[0], c2: Cv[1] }); }
    }
  } catch (x) { if (DS.DEBUG) throw x; }
  return h1.apply(this, arguments);
};
})();
