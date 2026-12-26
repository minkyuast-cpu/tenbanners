// 8.4.0 비책 싸움 (duelpick.js): 셋 뽑기, 같으면 사라짐, 효과, 두 기기 같음, 새지 않음. node tools/h_duelpick.js → PASS
'use strict';
const A = require('node:assert/strict'), DS = require('./load.js')(), P = DS.DUELPICK, C = DS.DUELCARD;
const U = { inf: 'w_musashi', mag: 'w_merlin', cav: 'w_guanyu' }, SP = {};
for (const c in U) { const s = DS.newSave('시험', c); s.chars[s.hero].L = 60; DS.pSync(s); SP[c] = DS.arenaSpec(s, 'h'); SP[c].ult = U[c]; SP[c].ultP = SP[c].ultR = 1; }
const cp = o => JSON.parse(JSON.stringify(o)), mk = (a, b, seed, o) => DS.arenaDuel(cp(SP[a]), cp(SP[b]), Object.assign({ seed, ctl: 1, rps: { me: 'arA' } }, o));
{ // ① 셋: 늘 서로 다르고, 여덟이 고르게
  const n = {}; for (let i = 1; i <= 8000; i++) { const L = DS.duelCards(i * 7 + 3); A.equal(new Set(L.map(c => c.k)).size, 3); L.forEach(c => { n[c.k] = (n[c.k] || 0) + 1; }); } A.equal(Object.keys(n).length, 8); A.ok(Object.values(n).every(x => x > 2600 && x < 3400), JSON.stringify(n)); }
const upto = (D, f, max) => { for (let i = 0; i < (max || 4000) && !f(); i++) D.step(0.0125, false, 0.025); };
{ // ② 고르는 동안 싸움은 멎고, 늦게 온 것 · 틀린 것 · 두 번은 받지 않는다
  const D = mk('inf', 'mag', 5); D.step(0.0125, false, 0.025); const t = D.sim.t; A.equal(t, 0); A.ok(!D.cmd('arA', 'c', 3, 1) && !D.cmd('arA', 'c', 0, 2)); A.ok(D.cmd('arA', 'c', 0, 1) && !D.cmd('arA', 'c', 1, 1)); A.ok(D.cmd('arB', 'c', 2, 1)); upto(D, () => D.pk.res); A.equal(D.pk.res, 'ok'); A.equal(D.sim.t, 0); A.ok(!D.cmd('arA', 'c', 1, 1)); upto(D, () => D.pk.over); A.equal(D.pk.on.arA, D.pk.cards[0]); A.equal(D.pk.on.arB, D.pk.cards[2]); A.ok(D.promptAt >= D.wt + 5.9); D.step(0.05); A.ok(D.sim.t > 0); }
{ // ③ 같으면 둘 다 사라진다
  const D = mk('inf', 'mag', 6); D.step(0.01); D.cmd('arA', 'c', 1, 1); D.cmd('arB', 'c', 1, 1); upto(D, () => D.pk.over); A.equal(D.pk.res, 'same'); A.ok(!D.pk.on.arA && !D.pk.on.arB); }
{ // ④ 안 고르면 저절로 정해지고 끝까지 간다
  const D = mk('cav', 'inf', 9); upto(D, () => D.pk.over); A.ok(D.pk.over && D.pk.pick.arA != null && D.pk.pick.arB != null); A.ok(D.wt <= P.me + P.show + 0.2); D.run(20000); A.ok(D.done); }
{ // ⑤ 효과: 숫자가 적힌 그대로
  const by = k => C.find(c => c.k === k), dmg = (ka, kb, hpB) => { const D = mk('inf', 'inf', 11); D.pk.cards = [by(ka) || by('spark'), by(kb) || by('boots'), by('spark')]; D.pk.pick.arA = 0; D.pk.pick.arB = 1; upto(D, () => D.pk.over); if (!ka) D.pk.on.arA = null; if (!kb) D.pk.on.arB = null; D.B.hp = D.B.mhp * (hpB || 1); D.A.hp = D.A.mhp * 0.5; const a0 = D.A.hp, b0 = D.B.hp; D.sim.hurt(D.B, 1000, D.A, {}); return { d: b0 - D.B.hp, a: D.A.hp - a0, D }; };
  const n = dmg().d, near = (x, y) => Math.abs(x / y - 1) < 0.02; A.ok(n > 0); A.ok(near(dmg('blade').d, n * 1.1)); A.ok(near(dmg('rush').d, n * 1.3)); A.ok(near(dmg(null, 'wall').d, n * 0.9)); A.ok(near(dmg(null, 'grit').d, n)); A.ok(near(dmg(null, 'grit', 0.4).d, n * 0.83)); let r = dmg('leech'); A.ok(near(r.a, r.d * 0.09)); r = dmg(null, 'thorn'); A.ok(near(-r.a, r.d * 0.1));
  const q = dmg(null, 'thorn'); q.D.A.hp = 1.5; q.D.sim.hurt(q.D.B, 1e5, q.D.A, {}); A.ok(q.D.A.hp >= 1); const uc = k => { const D = dmg(k).D; D.A.uc = D.B.uc = 0; D.A.busy = D.B.busy = 99; for (let i = 0; i < 40; i++) D.step(0.05); return D.A.uc; }; A.ok(near(uc('spark'), uc() * 1.5), [uc('spark'), uc()].join()); }
{ // ⑥ 실시간의 두 기기: 같은 명령이면 끝까지 같은 해시, 고른 것이 다르면 해시도 다르다
  const go = pb => { const D = mk('inf', 'cav', 21, { live: true }), H = []; for (let i = 0; i < 1500 && !D.done; i++) { if (i === 8) D.cmd('arA', 'c', 0, 1); if (i === 14) D.cmd('arB', 'c', pb, 1); D.step(0, true, 0.1); if (i % 50 === 0) H.push(D.hash()); } return H.join(); }; A.equal(go(1), go(1)); A.notEqual(go(1), go(2)); }
// ⑦ 새지 않는다
A.ok(!DS.arenaDuel(cp(SP.inf), cp(SP.mag), { seed: 5 }).pk);
console.log('PASS 비책 싸움');
