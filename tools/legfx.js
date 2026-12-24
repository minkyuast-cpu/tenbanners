// 전민 — 전설 효과 시험 (머리 없이): 모든 전설(DS.UNIQ)의 대표 효과를 엔진에서 하나씩 일으켜 본다.
//   node tools/legfx.js         전설마다 효과 칸을 모아, 칸마다 작은 판을 세우고 「있을 때」와 「없을 때」를 견준다
//   - 전설마다 효과가 하나 이상 있고, 두 전설이 같은 효과(같은 칸 묶음)를 지니지 않는다 (짝 장비 칸은 짝끼리 같으니 빼고 본다)
//   - 효과 글(ENG_TXT · 특수 줄)에 undefined · NaN · 「위력」 · 긴 줄표가 없다
//   - 병과마다 무기 · 방어구가 두 계열 이상 맞는다 · 무투가가 권갑 · 도복 전설을 찾을 수 있다 (그 지역 것 · 닿은 것)
'use strict';
const D = require('./load.js')();
let fails = 0, oks = 0;
const A = (c, m) => { if (c) { oks++; } else { fails++; console.log('FAIL ' + m); } };
const W = 15, H = 11, rows = []; for (let y = 0; y < H; y++) rows.push('.'.repeat(W));
function ally(id, x, y, fx, o) {
  const L = 50, ch = { cls: (o && o.cls) || 'inf', L, id }, t = D.tierOfL(L); D.stdGear(ch, t); const st = D.charStats(ch), C = D.CLASSES[ch.cls];
  return Object.assign({ id: 'c' + id, side: 'ally', role: 'cmd', cls: ch.cls, name: C.name, L, tier: t, look: [ch.cls, t], hp: st.hp * 10, mhp: st.hp * 10, mp: 100, mmp: 100, atk: st.atk, def: st.def, mag: st.mag, res: st.res, spd: st.spd, mv: C.mv, mt: C.mt, rng: [1, 4],
    atkKind: C.atk, dtype: C.dtype, kind: C.kind, tags: [], basic: 1, skills: [], crit: 0.06, enh: 0, hero: id === 1, x, y, auto: true, fx: fx || null }, o || {});
}
function foe(x, y, o) { const e = D.enemySpec((o && o.type) || 'goblin', 50, { x, y }); e.hp = e.mhp = e.mhp * 20; e.aggro = true; return Object.assign(e, o || {}); }
// 판: units = [아군 …, 적 …]. rand: 난수를 한 값으로 묶는다 (0.01 = 확률 효과가 늘 뜬다 · 치명타도 · 0.5 = 아무것도 안 뜬다)
function sim(units, rand) {
  const s = new D.Sim({ map: rows, units, seed: 11, inv: {}, mode: 'scn' });
  s.units.forEach(u => { u.busy = 1e9; u.gauge = 100; if (!u.st || typeof u.st !== 'object') u.st = {}; if (u.side === 'enemy') u.aggro = true; });
  s.combat = true; s.drain();
  if (rand != null) s.rand = () => rand;
  return s;
}
const evs = (s, f) => s.drain().filter(f);
const hp = u => u.mhp - u.hp;
function run(s, sec) { for (let i = 0; i < Math.round(sec / 0.05); i++) { s.tick(0.05); s.units.forEach(u => { u.busy = 1e9; }); } }
function base(fx) { return { fx: Object.assign({}, fx) }; }
// 칸마다의 확인: (값, 칸 묶음 전체) → [참/거짓, 글]
const CHK = {
  flour(v, fx) { const s = sim([ally(1, 5, 5, fx), ally(2, 5, 6, null), foe(6, 5)], 0.5), a = s.byId.c1, b = s.byId.c2, e = s.units[2]; const d0 = s.calc(e, b, 1); s.attack(a, e); const d1 = s.calc(e, b, 1); return [d1 < d0 * (1 - v * 0.8), 'floured foe hits ' + d0 + ' → ' + d1]; },
  burnHit(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5)], 0.01), e = s.units[1]; s.attack(s.byId.c1, e); return [!!e.st.burn, 'burn on hit']; },
  killBlast(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5, { hp: 1 }), foe(7, 5)], 0.5), e2 = s.units[2]; s.attack(s.byId.c1, s.units[1]); return [s.units[1].dead && hp(e2) > 0, 'neighbour of the fallen took ' + hp(e2)]; },
  firstHit(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5)], 0.5), a = s.byId.c1, e = s.units[1]; s.attack(a, e); a.gauge = 100; s.attack(a, e); const h = evs(s, x => x.t === 'hit' && x.by === 'c1').map(x => x.v); return [h[0] > h[1] * (1 + v * 0.8), 'first ' + h[0] + ' vs second ' + h[1]]; },
  toll(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5), foe(9, 5)], 0.5); run(s, 2.1); return [hp(s.units[1]) > 0 && hp(s.units[2]) === 0, 'adjacent foe paid ' + hp(s.units[1]) + ', far foe ' + hp(s.units[2])]; },
  critTwin(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5)], 0.01); s.attack(s.byId.c1, s.units[1]); const n = evs(s, x => x.t === 'hit' && x.by === 'c1').length; return [n === 2, n + ' hits on a crit']; },
  sunder(v, fx) { const s = sim([ally(1, 5, 5, fx), ally(2, 5, 6, null), foe(6, 5)], 0.5), a = s.byId.c1, e = s.units[2]; const d0 = s.calc(s.byId.c2, e, 1); for (let i = 0; i < 3; i++) { a.gauge = 100; s.attack(a, e); } const d1 = s.calc(s.byId.c2, e, 1); return [e._snN === 3 && d1 > d0, 'stacks ' + e._snN + ', ally hit ' + d0 + ' → ' + d1]; },
  banner(v, fx) { const s = sim([ally(1, 5, 5, fx), ally(2, 5, 7, null), foe(8, 8)], 0.5), b = s.byId.c2, e = s.units[2]; const d1 = s.calc(b, e, 1); s.byId.c1.fx = null; s._fxn = null; const d0 = s.calc(b, e, 1); return [d1 > d0, 'ally 2 tiles away ' + d0 + ' → ' + d1]; },
  moonPhase(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5)], 0.5), a = s.byId.c1, e = s.units[1]; s.t = 1; const up = s.calc(a, e, 1), tk1 = s.calc(e, a, 1); s.t = 9; const dn = s.calc(a, e, 1), tk2 = s.calc(e, a, 1); return [up > dn && tk2 < tk1, 'full: deal ' + up + ' take ' + tk1 + ' · waning: deal ' + dn + ' take ' + tk2]; },
  stackHit(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5)], 0.5), a = s.byId.c1, e = s.units[1]; for (let i = 0; i < 5; i++) { a.gauge = 100; s.attack(a, e); } const h = evs(s, x => x.t === 'hit' && x.by === 'c1').map(x => x.v); return [h[4] > h[0] * 1.15, 'hits ' + h.join(' ')]; },
  markHit(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5)], 0.5), e = s.units[1]; s.attack(s.byId.c1, e); return [e.st.mark && e.st.mark.p === Math.round(v * 100), 'mark ' + JSON.stringify(e.st.mark)]; },
  hitGauge(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5)], 0.01); s.attack(s.byId.c1, s.units[1]); return [evs(s, x => x.t === 'gearfx' && x.k === 'hitGauge').length === 1, 'gauge refund']; },
  quake(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5), foe(5, 4)], 0.5), a = s.byId.c1, e2 = s.units[2]; for (let i = 0; i < 4; i++) { a.gauge = 100; s.attack(a, s.units[1]); } return [hp(e2) > 0 && e2.gauge < 100, 'untouched neighbour took ' + hp(e2) + ', gauge ' + e2.gauge]; },
  mpRefund(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5)], 0.01), a = s.byId.c1; const m0 = a.mp; s.cast(a, 'bash', s.units[1]); return [a.mp === m0, 'mana ' + m0 + ' → ' + a.mp]; },
  far(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(9, 5), foe(6, 5)], 0.5), a = s.byId.c1; const f = s.calc(a, s.units[1], 1), n = s.calc(a, s.units[2], 1); return [f > n * (1 + v * 2), 'far ' + f + ' vs near ' + n]; },
  mpDmg(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5)], 0.5), a = s.byId.c1, e = s.units[1]; a.mp = a.mmp; const hi = s.calc(a, e, 1); a.mp = 0; const lo = s.calc(a, e, 1); return [hi > lo * (1 + v * 0.8), 'full mana ' + hi + ' vs empty ' + lo]; },
  killMp(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5, { hp: 1 })], 0.5), a = s.byId.c1; a.mp = 0; s.attack(a, s.units[1]); return [a.mp > 0, 'mana after kill ' + a.mp]; },
  cover(v, fx) { const s = sim([ally(1, 5, 5, fx), ally(2, 5, 6, null), foe(6, 6)], 0.5), b = s.byId.c2, e = s.units[2]; const d1 = s.calc(e, b, 1); s.byId.c1.fx = null; s._fxn = null; const d0 = s.calc(e, b, 1); return [d1 < d0, 'covered ally takes ' + d0 + ' → ' + d1]; },
  capHit(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5)], 0.5), a = s.byId.c1; s.hurt(a, Math.round(a.mhp * 0.5), s.units[1]); return [hp(a) < a.mhp * 0.4, 'a 50% hit took ' + Math.round(hp(a) / a.mhp * 100) + '%']; },
  tauntT(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(7, 5), foe(12, 5)], 0.5); run(s, 2.3); return [s.units[1].hate === 'c1' && s.units[2].hate !== 'c1', 'near foe hates ' + s.units[1].hate]; },
  shieldLow(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5)], 0.5), a = s.byId.c1; s.hurt(a, Math.round(a.mhp * 0.7), s.units[1]); const ok = !!a.buffs.shd; s.hurt(a, 1, s.units[1]); return [ok && a._slw === 1, 'shield ' + (a.buffs.shd && a.buffs.shd.p)]; },
  guardAlly(v, fx) { const s = sim([ally(1, 5, 5, fx), ally(2, 6, 6, null), foe(7, 6)], 0.5), g = s.byId.c1, b = s.byId.c2; s.hurt(b, 100, s.units[2]); return [hp(b) === 100 - Math.round(100 * v) && hp(g) === Math.round(100 * v), 'ally took ' + hp(b) + ', guard took ' + hp(g)]; },
  killQuick(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5, { hp: 1 })], 0.5), a = s.byId.c1; s.attack(a, s.units[1]); return [a.buffs.quick && a.buffs.quick.p === Math.round(v * 100), 'quick ' + JSON.stringify(a.buffs.quick)]; },
  stand(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5)], 0.5), a = s.byId.c1, e = s.units[1]; s.t = 20; a._stT = 0; const still = s.calc(e, a, 1); a._stT = 20; const moved = s.calc(e, a, 1); return [still < moved * (1 - v * 0.8), 'standing takes ' + still + ', just moved ' + moved]; },
  shed(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5)], 0.5), a = s.byId.c1; s.hurt(a, 100, s.units[1]); const h1 = hp(a); s.hurt(a, 100, s.units[1]); return [h1 === Math.round(100 * (1 - Math.min(1, v))) && hp(a) === h1 + 100, 'first hit ' + h1 + ', second ' + (hp(a) - h1)]; },
  gaugeSap(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5)], 0.5), e = s.units[1]; e.gauge = 50; s.attack(s.byId.c1, e); return [e.gauge === 50 - v, 'foe gauge 50 → ' + e.gauge]; },
  hurtGauge(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5)], 0.5), a = s.byId.c1; a.gauge = 10; s.hurt(a, 10, s.units[1]); return [a.gauge === 10 + v, 'gauge 10 → ' + a.gauge]; },
  wash(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(10, 5)], 0.5), a = s.byId.c1; a.hp = Math.round(a.mhp * 0.5); run(s, 0.2); a.st.slow = { t: 30, p: 0, acc: 0 }; run(s, 8.2); return [!a.st.slow && a.hp > a.mhp * 0.5, 'slow cleared ' + !a.st.slow + ', hp ' + Math.round(a.hp / a.mhp * 100) + '%']; },
  manaShield(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5)], 0.5), a = s.byId.c1; a.mp = a.mmp; s.hurt(a, 100, s.units[1]); return [hp(a) === 100 - Math.round(100 * v) && a.mp < a.mmp, 'hp lost ' + hp(a) + ', mana ' + Math.round(a.mp)]; },
  chillBack(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5)], 0.01), e = s.units[1]; s.hurt(s.byId.c1, 10, e); return [!!e.st.slow, 'attacker slowed']; },
  undying(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5)], 0.5), a = s.byId.c1; s.hurt(a, a.mhp * 2, s.units[1]); const alive = !a.dead && a.hp === 1; s.hurt(a, 50, s.units[1]); const inv = a.hp === 1; s.t += 5; s.hurt(a, 50, s.units[1]); return [alive && inv && a.dead, 'held at 1 hp, untouchable, then falls']; },
  grind(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5)], 0.5), a = s.byId.c1; for (let i = 0; i < 3; i++) { a.gauge = 100; s.attack(a, s.units[1]); } const n = evs(s, x => x.t === 'hit' && x.by === 'c1').length; return [n === 4, n + ' hits from 3 swings']; },
  knock(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5)], 0.01), e = s.units[1]; s.attack(s.byId.c1, e); return [e.x === 7, 'foe pushed to ' + e.x]; },
  critChain(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5), foe(8, 5), foe(13, 5)], 0.01); s.attack(s.byId.c1, s.units[1]); return [hp(s.units[2]) > 0 && hp(s.units[3]) === 0, 'chain hit ' + hp(s.units[2]) + ', far foe ' + hp(s.units[3])]; },
  rampUp(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5)], 0.5), a = s.byId.c1, e = s.units[1]; a._cbT = 0; s.t = 0.1; const d0 = s.calc(a, e, 1); s.t = 40; const d1 = s.calc(a, e, 1); return [d1 > d0 * (1 + v * 5), 'start ' + d0 + ', 40 s ' + d1]; },
  counter(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5)], 0.01), e = s.units[1]; s.hurt(s.byId.c1, 10, e); return [hp(e) > 0, 'attacker took ' + hp(e)]; },
  ultCleanse(v, fx) { const s = sim([ally(1, 5, 5, fx), ally(2, 5, 7, null), foe(10, 5)], 0.5), b = s.byId.c2, a = s.byId.c1; b.hp = Math.round(b.mhp * 0.5); b.st.poison = { t: 20, p: 3, acc: 0 }; const U = Object.keys(D.ULTS).filter(k => D.SKILLS[k] && D.SKILLS[k].tg === 'self')[0]; a.ult = U; s.cast(a, U, null, true); return [!b.st.poison && b.hp > b.mhp * 0.5, 'ally cleansed ' + !b.st.poison + ', hp ' + Math.round(b.hp / b.mhp * 100) + '% (' + U + ')']; },
  healCrit(v, fx) { const s = sim([ally(1, 5, 5, fx), ally(2, 5, 7, null), foe(6, 5)], 0.01), b = s.byId.c2; b.hp = Math.round(b.mhp * 0.5); s.attack(s.byId.c1, s.units[2]); return [b.hp > b.mhp * 0.5, 'ally healed to ' + Math.round(b.hp / b.mhp * 100) + '%']; },
  giant(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5)], 0.5), a = s.byId.c1, e = s.units[1]; e.mhp = a.mhp * 3; const big = s.calc(a, e, 1); e.mhp = 1; const small = s.calc(a, e, 1); return [big > small, 'bigger foe ' + big + ' vs smaller ' + small]; },
  // 2.1.0 부터의 칸
  killDrain(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5, { hp: 1 })], 0.5), a = s.byId.c1; s.attack(a, s.units[1]); return [a.fxK === 1, 'kill stacks ' + a.fxK]; },
  pierce(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5), foe(7, 5)], 0.5); s.attack(s.byId.c1, s.units[1]); return [hp(s.units[2]) > 0, 'foe behind took ' + hp(s.units[2])]; },
  echo(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5)], 0.01); s.cast(s.byId.c1, 'bash', s.units[1]); return [evs(s, x => x.t === 'gearfx' && x.k === 'echo').length === 1, 'echo']; },
  lone(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5)], 0.5), a = s.byId.c1, e = s.units[1]; const d1 = s.calc(a, e, 1); a.fx = null; const d0 = s.calc(a, e, 1); return [d1 > d0, 'alone ' + d0 + ' → ' + d1]; },
  curse(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(10, 5)], 0.5); run(s, 2.1); return [s.byId.c1.cursed > 0, 'cursed ticks ' + s.byId.c1.cursed]; },
  ultUp(v, fx) { const s = sim([ally(1, 5, 5, fx)], 0.5); return [s.ultUp(s.byId.c1) > 1, 'ult rate ' + s.ultUp(s.byId.c1)]; },
  exec(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5)], 0.5), a = s.byId.c1, e = s.units[1]; const d0 = s.calc(a, e, 1); e.hp = e.mhp * 0.2; const d1 = s.calc(a, e, 1); return [d1 > d0, 'low foe ' + d0 + ' → ' + d1]; },
  rage(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5)], 0.5), a = s.byId.c1, e = s.units[1]; const d0 = s.calc(a, e, 1); a.hp = a.mhp * 0.1; const d1 = s.calc(a, e, 1); return [d1 > d0, 'hurt self ' + d0 + ' → ' + d1]; },
  hpRegen(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(10, 5)], 0.5), a = s.byId.c1; a.hp = a.mhp * 0.5; run(s, 2.1); return [a.hp > a.mhp * 0.5, 'regen to ' + Math.round(a.hp / a.mhp * 1000) / 10 + '%']; },
  splash(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5), foe(6, 4)], 0.5); s.attack(s.byId.c1, s.units[1]); return [hp(s.units[2]) > 0, 'side foe took ' + hp(s.units[2])]; },
  goldUp(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5, { hp: 1, gold: 100 })], 0.5); s.attack(s.byId.c1, s.units[1]); const r = evs(s, x => x.t === 'reward')[0]; return [r && r.gold > 100, 'gold ' + (r && r.gold)]; },
  healUp(v, fx) { const go = f => { const s = sim([ally(1, 5, 5, f, { cls: 'mon' }), ally(2, 5, 6, null)], 0.5), b = s.byId.c2; b.hp = 1; s.cast(s.byId.c1, 'heal', b, true); return b.hp; }; const a1 = go(fx), a0 = go(null); return [a1 > a0, 'heal ' + a0 + ' → ' + a1]; },
  critX(v, fx) { const go = f => { const s = sim([ally(1, 5, 5, f), foe(6, 5)], 0.01); s.attack(s.byId.c1, s.units[1]); return hp(s.units[1]); }; const a1 = go(fx), a0 = go(null); return [a1 > a0, 'crit ' + a0 + ' → ' + a1]; },
  killHp(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5, { hp: 1 })], 0.5), a = s.byId.c1; a.hp = a.mhp * 0.5; s.attack(a, s.units[1]); return [a.hp > a.mhp * 0.5, 'hp after kill ' + Math.round(a.hp / a.mhp * 100) + '%']; },
  killGauge(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5, { hp: 1 })], 0.5), a = s.byId.c1; a.gauge = 60; s.attack(a, s.units[1]); return [a.gauge > 60 - s.atkCost(a), 'gauge ' + a.gauge]; },
  reflect(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5)], 0.5); s.hurt(s.byId.c1, 100, s.units[1]); return [hp(s.units[1]) > 0, 'reflected ' + hp(s.units[1])]; },
  eva(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5)], 0.01); s.attack(s.units[1], s.byId.c1); return [evs(s, x => x.t === 'miss').length > 0, 'dodged']; },
  atkTick(v, fx) { const s = sim([ally(1, 5, 5, fx), ally(2, 5, 6, null)], 0.5); return [s.atkCost(s.byId.c1) < s.atkCost(s.byId.c2), 'attack cost ' + s.atkCost(s.byId.c1)]; },
  mpRegen(v, fx) { const s = sim([ally(1, 5, 5, fx), ally(2, 5, 6, null), foe(10, 5)], 0.5); s.byId.c1.mp = 0; s.byId.c2.mp = 0; run(s, 2.1); return [s.byId.c1.mp > s.byId.c2.mp, 'mana ' + s.byId.c2.mp + ' → ' + s.byId.c1.mp]; },
  immune(v, fx) { const s = sim([ally(1, 5, 5, fx)], 0.5); return [Object.keys(v).every(k => !s.addStatus(s.byId.c1, k, 5)), 'immune ' + Object.keys(v)]; },
  slay(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5, { type: 'skeleton' })], 0.5), a = s.byId.c1, e = s.units[1]; const d1 = s.calc(a, e, 1); a.fx = null; const d0 = s.calc(a, e, 1); return [d1 > d0, 'undead ' + d0 + ' → ' + d1]; },
  // 2.14.0: 들판의 장비 칸 넷 · 기술 봉인 · 옵션에만 있던 칸 셋 (보스 사냥 · 맑은 피 · 파수꾼)
  fightGauge(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5)], 0.5), a = s.byId.c1; a.gauge = 0; s.tick(0.05); return [a.gauge >= Math.min(60, v) && a.gauge < Math.min(60, v) + 2, 'gauge at fight start ' + a.gauge]; },
  killRally(v, fx) { const s = sim([ally(1, 5, 5, fx), ally(2, 5, 6, null), ally(3, 12, 9, null), foe(6, 5, { hp: 1 })], 0.5), b = s.byId.c2, c = s.byId.c3; b.gauge = c.gauge = 0; s.attack(s.byId.c1, s.units[3]); return [b.gauge === Math.min(20, v) && c.gauge === 0, 'near ally ' + b.gauge + ', far ally ' + c.gauge]; },
  itemUp(v, fx) { const s = sim([ally(1, 5, 5, fx), ally(2, 5, 6, null)], 0.5), a = s.byId.c1, b = s.byId.c2; s.inv.herb = 2; a.hp = b.hp = 1; s.useItem(a, 'herb', a); s.useItem(b, 'herb', b); return [a.hp > b.hp * (1 + v * 0.8) && a.gauge > b.gauge, 'herb heals ' + a.hp + ' vs ' + b.hp + ', gauge left ' + a.gauge + ' vs ' + b.gauge]; },
  restGauge(v, fx) { const s = new D.Sim({ map: rows, units: [ally(1, 5, 5, fx), ally(2, 5, 6, null)], seed: 11, inv: {}, mode: 'zone' }), a = s.byId.c1, b = s.byId.c2;
    // 먼 길 가죽옷은 4초 전에 벌써 100에 닿는다. 차는 속도와 가득 찬 뒤의 상한을 따로 본다.
    a.gauge = b.gauge = 0; run(s, 2);
    const boost = [a.gauge, b.gauge], ratio = 1 + Math.min(3, v);
    const rate = b.gauge > 0 && a.gauge < 100 && Math.abs(a.gauge - b.gauge * ratio) < 1e-6;
    run(s, 2);
    return [rate && a.gauge === 100 && b.gauge < 100 && b.gauge * ratio >= 100,
      'rest gauge 2s ' + boost.join(' vs ') + ', 4s ' + a.gauge + ' vs ' + b.gauge];
  },
  seal(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5)], 0.5), a = s.byId.c1; return [s.cast(a, 'bash', s.units[1]) === false && s.attack(a, s.units[1]) !== false, 'skills sealed, basic attack works']; },
  bossDmg(v, fx) { const s = sim([ally(1, 5, 5, fx), foe(6, 5, { role: 'boss' }), foe(7, 5)], 0.5), a = s.byId.c1; const b = s.calc(a, s.units[1], 1), n = s.calc(a, s.units[2], 1); return [b > n * (1 + v * 0.8), 'boss ' + b + ' vs mob ' + n]; },
  stRes(v, fx) { const s = sim([ally(1, 5, 5, fx)], 0.5), a = s.byId.c1; s.addStatus(a, 'poison', 10, 3); return [Math.abs(a.st.poison.t - 10 * (1 - v)) < 1e-6, 'poison lasts ' + a.st.poison.t]; },
  teleRes(v, fx) { const s = sim([ally(1, 5, 5, fx), ally(2, 5, 6, null), foe(6, 5)], 0.5), a = s.byId.c1, b = s.byId.c2, e = s.units[2]; s._tele = true; s.resolve(e, 'bash', null, a); s.resolve(e, 'bash', null, b); s._tele = false; const t1 = hp(a); s.resolve(e, 'bash', null, a); return [t1 > 0 && t1 < hp(b) * (1 - v * 0.8) && hp(a) - t1 > t1, 'telegraphed ' + t1 + ' vs bare ally ' + hp(b) + ', not telegraphed ' + (hp(a) - t1)]; },
  pair(v, fx) { return [/^(sun|bro)\./.test(v), 'pair key ' + v]; }
};
// 엔진 바깥 칸 (DS.charStats 가 모은 gearFx · 장비 자체)
function xChk(k, X, id) {
  const p = id.split('.'), g = D.gear(id), cls = D.CLS_GEAR.inf.w.indexOf(p[0]) >= 0 || D.CLS_GEAR.inf.a.indexOf(p[0]) >= 0 ? 'inf' : Object.keys(D.CLS_GEAR).filter(c => D.gearFits(c, g))[0];
  const ch = { cls, L: 50, id: 9 }; D.stdGear(ch, 6); ch[g.slot] = id; const st = D.charStats(ch), f = st.gearFx || {};
  const ch0 = { cls, L: 50, id: 9 }; D.stdGear(ch0, 6); const st0 = D.charStats(ch0);
  switch (k) {
    case 'drain': return [st.drain > st0.drain, 'drain ' + st.drain];
    case 'hpm': return [f.hpm === X.hpm, 'hpm ' + f.hpm];
    case 'rng': return [st.rng[1] === st0.rng[1] + X.rng, 'range ' + st0.rng[1] + ' → ' + st.rng[1]];
    case 'skill': return [(f.skills || []).indexOf(X.skill) >= 0 && !!D.SKILLS[X.skill], 'skill ' + X.skill];
    case 'lead': return [!!f.lead && Object.keys(X.lead).every(q => f.lead[q] === X.lead[q]), 'lead ' + JSON.stringify(f.lead)];
    case 'dtype': return [f.dtype === X.dtype, 'dtype ' + f.dtype];
    case 'nobrk': return [g.nobrk === true, 'never breaks'];
    case 'enx': { const g2 = D.gear(id + '+2'); return [Math.abs(g2.amp - D.ENH.amp * 2 * X.enx) < 1e-9, 'enh amp ' + g2.amp]; }
    case 'mvm': return [Math.abs(f.mvm - (1 - X.mvm)) < 1e-9, 'move ' + f.mvm];
    case 'pair': return [g.pair === X.pair, 'pair ' + g.pair];
  }
  return [false, 'no check for ' + k];
}
// ── 전설마다 ──
const sigs = {}, txts = {};
let nLeg = 0;
for (const c in D.UNIQ) for (const l in D.UNIQ[c]) {
  const id = c + '.' + l, U = D.UNIQ[c][l], X = U.x || {}, g = D.gear(id); nLeg++;
  A(!!g && g.grade === 5, id + ' builds as a legendary');
  { const ch = { cls: 'inf', L: 40 }, sc = D.gearScore(g, ch), sc0 = D.gearScore(g); A(isFinite(sc) && isFinite(sc0) && sc0 > 0, id + ' scores ' + sc0 + ' (off-class ' + sc + ')'); }
  const keys = [];
  for (const k in X) { if (k === 'eng') { for (const e in X.eng) keys.push(e); } else keys.push(k === 'skill' ? 'skill:' + X.skill : k); }
  const own = keys.filter(k => k !== 'pair');
  A(own.length > 0, id + ' has an effect of its own (' + keys.join(', ') + ')');
  const sg = own.slice().sort().join('+');
  A(!sigs[sg], id + ' effect 「' + sg + '」 is not shared (also ' + sigs[sg] + ')'); sigs[sg] = id;
  const tx = g.special.join(' / ');
  A(tx && !/undefined|NaN|위력|—/.test(tx), id + ' effect text 「' + tx + '」');
  A(!txts[tx], id + ' effect text differs from ' + txts[tx]); txts[tx] = id;
  A(U.lore && !/—|위력/.test(U.lore + U.n), id + ' name and lore are clean');
  for (const k in X) {
    if (k === 'eng') for (const e in X.eng) {
      if (!CHK[e]) { A(false, id + ': no engine check for fx ' + e); continue; }
      const fx = D.fxMerge(null, g.fx.eng), r = CHK[e](fx[e], fx); A(r[0], id + ' fx ' + e + ': ' + r[1]);
      if (process.env.V) console.log('  ' + id.padEnd(14) + e.padEnd(11) + r[1]);
    } else { const r = xChk(k, X, id); A(r[0], id + ' ' + k + ': ' + r[1]); if (process.env.V) console.log('  ' + id.padEnd(14) + k.padEnd(11) + r[1]); }
  }
}
// 전설 손질의 칸은 모두 어느 전설이 쓴다 · 칸마다 확인이 있다
(D.LEG_FX || []).forEach(k => { A(!!CHK[k], 'LEG_FX ' + k + ' has a check'); A(Object.keys(sigs).some(s => s.split('+').indexOf(k) >= 0), 'LEG_FX ' + k + ' is used by a legendary'); });
// 짝 장비: 해 · 달, 맏이 · 막내가 함께 서면 둘 다 짝을 찾는다
{ const s = sim([ally(1, 5, 5, D.gear('sword.sun').fx.eng), ally(2, 5, 6, D.gear('lance.moon').fx.eng)], 0.5); A(s.paired(s.byId.c1) && s.paired(s.byId.c2), 'sun and moon find each other'); }
// 아무 칸도 없으면 엔진이 그대로: 같은 씨앗의 들판 싸움 두 판이 같은 사건을 낸다 (장비 없는 판)
{
  const mk = () => { const u = [ally(1, 3, 5, null), ally(2, 3, 6, null), foe(9, 5), foe(9, 6), foe(10, 5)]; const s = new D.Sim({ map: rows, units: u, seed: 7, inv: {}, mode: 'scn' }); let out = []; for (let i = 0; i < 400; i++) { s.tick(0.05); out = out.concat(s.drain().map(e => e.t + (e.v || ''))); } return out.join(','); };
  A(mk() === mk(), 'plain fights stay deterministic');
}
// ── 병과의 계열 ──
for (const c in D.CLASSES) { const G = D.CLS_GEAR[c]; A(G && G.w.length >= 2 && G.a.length >= 2, c + ' matches ' + (G ? G.w.join('/') + ' · ' + G.a.join('/') : 'nothing')); }
['bm', 'tm', 'mm'].forEach(m => D.FAMILY[D.CLASSES[m].fam].members.forEach(b => ['w', 'a'].forEach(sl => A(D.CLS_GEAR[b][sl].every(k => D.CLS_GEAR[m][sl].indexOf(k) >= 0), m + ' ' + sl + ' covers ' + b))));
// 전설 계열마다 그것이 맞는 병과가 있다 · 무투가가 찾을 수 있는 권갑 · 도복 전설
for (const c in D.UNIQ) A(Object.keys(D.CLS_GEAR).some(k => D.CLS_GEAR[k][D.GEAR_CAT[c].slot].indexOf(c) >= 0), 'some class fits ' + c);
{
  const dex = D.legDex(null), mk = dex.filter(x => /^(fist|gi)\./.test(x.id));
  A(mk.filter(x => x.id.indexOf('fist.') === 0).length >= 4 && mk.filter(x => x.id.indexOf('gi.') === 0).length >= 4, 'monk legendaries: ' + mk.map(x => x.id).join(' '));
  mk.forEach(x => { A(x.kind === 'zone' && D.ZONES[x.zone] && D.legPool(x.zone).indexOf(x.id) >= 0, x.id + ' drops in ' + x.zone); });
  const sv = { visited: {}, cleared: {}, gear: {}, chars: {}, party: [] }; mk.forEach(x => { sv.visited[x.zone] = true; });
  const rnd = D.rng(3); let got = {}; for (let i = 0; i < 4000; i++) { const id = D.rollGear({ L: 40, grade: 5, save: sv, zone: mk[i % mk.length].zone }, rnd); if (/^(fist|gi)\./.test(id)) got[id] = 1; }
  A(Object.keys(got).length === mk.length, 'all monk legendaries roll as legendary drops (' + Object.keys(got).length + '/' + mk.length + ')');
  A(D.gearFits('cle', D.gear('fist.mill')) && D.gearFits('cle', D.gear('gi.wind')) && D.gearFits('cle', D.gear('wand.mercy')) && D.gearFits('xcle', D.gear('robe.nuri')), 'monk fits fist, gi, wand, robe');
  // 떨어지는 보통 장비는 주 계열이 잦다
  const s2 = { party: [1], chars: { 1: { id: 1, cls: 'cle', L: 30 } }, gear: {} }; let cnt = {}; const r2 = D.rng(9);
  for (let i = 0; i < 3000; i++) { const id = D.rollPlain({ L: 30, save: s2 }, r2), k = id.split('.')[0]; cnt[k] = (cnt[k] || 0) + 1; }
  A(cnt.fist > cnt.wand * 1.4 && cnt.gi > cnt.robe * 1.4, 'monk plain drops favour fist/gi: ' + JSON.stringify(cnt));
}
console.log(nLeg + ' legendaries, ' + oks + ' checks passed, ' + fails + ' failed');
console.log(fails ? 'FAIL' : 'PASS');
process.exit(fails ? 1 : 0);
