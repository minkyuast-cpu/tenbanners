// 8.3.0 숙적 난입 (nemraid.js): 오는 때와 오지 않는 때, 이김 · 달아남 · 싸움이 먼저 끝남. node tools/h_nemraid.js → PASS
'use strict';
const A = require('node:assert/strict'), D = require('./load')(), Z = D.NEMRAID, ST = D.nemRaidStat;
function field(scn, o) {
  o = o || {}; const s = D.newSave('하늘', 'inf'); D.persons(s).forEach(p => { p.who.L = o.L || 60; }); D.pSync(s); s.time = 5000;
  s.nem = { n: 1, live: [{ id: 1, type: 'wolf', nm: '웃는 늑대', L: 50, z: 'windy', z0: 'windy', y: 1, tm: 0, yg: 1, gy: 0, gw: 0, w: 1, tr: 'smash', at: 0, n: 0, v: [{ pid: 0, n: '이하늘', k: 'head', seat: 1, y: 1, at: '' }] }], past: [], bg: [] };
  const sc = o.pit ? Object.assign({}, D.scn(scn), { pit: 3 }) : D.scn(scn), b = D.buildScenario(D.scn(scn), 1, 'inf');
  const sim = new D.Sim({ map: b.map, units: b.units, mk: b.mk, objective: b.objective, waves: b.waves, seed: 7, inv: s.items, mode: 'scn' });
  const u = sim.add(Object.assign({}, D.partySpecs(s)[0], { x: b.start ? b.start.x : 6, y: b.start ? b.start.y : (b.h || 20) - 3 })); u.hp = u.mhp = 1e7; u.auto = false; sim.leader = u.id;
  D.nemArm(sim, s, { sc }); sim.combat = true; sim.live('enemy').forEach(v => { v.busy = 9999; });
  const run = t => { const ev = [], end = sim.t + t; while (sim.t < end - 1e-6 && !sim.result) { sim.combat = true; sim.live('enemy').forEach(v => { v.busy = 9999; }); u.busy = 9999; sim.tick(0.1); ev.push(...sim.drain().filter(e => e.t === 'nem')); } return ev; };
  return { s, sim, u, run };
}
const E = D.ENEMIES; A.ok(E.wolf, '시험에 쓰는 적');
{ // ① 억지로 부르면 온다. 레벨은 판의 권장에 맞추고 저장의 레벨은 그대로
  const f = field(20, { L: 70 }); A.ok(D.nemRaidForce(f.sim)); const ev = f.run(1); A.ok(ev.some(e => e.k === 'raid')); const X = f.sim.raid; A.ok(X.u.L >= D.recL(D.scn(20)) - Z.back && X.u.L <= 73, X.u.L); A.equal(f.s.nem.live[0].L, 50); A.equal(X.esc.length, D.NEM.escort);
  // 쓰러뜨리면 복수 + 모두의 필살 게이지
  f.u.uc = 5; f.u.ult = f.u.ult || 'inf_ult'; X.u.survX = false; X.u.surv = true; f.sim.kill(X.u, f.u); const e2 = f.run(0.3); A.ok(e2.some(e => e.k === 'down') && e2.some(e => e.k === 'raidDown')); A.equal(f.u.uc, 100); A.equal(f.s.nem.live.length, 0); A.equal(f.s.nem.past.length, 1); }
{ // 뛰어든 뒤 stare 초는 덤비지 않는다
  const f = field(20, { L: 70 }); D.nemRaidForce(f.sim); let n = 0, h = 0; const h0 = f.sim.hurt; f.sim.hurt = function (v, d, src) { if (src && f.sim.raid && (src === f.sim.raid.u || f.sim.raid.esc.includes(src)) && v.side === 'ally') { n++; h = h || f.sim.t - f.sim.raid.t0; } return h0.apply(this, arguments); };
  const end = f.sim.t + 14; while (f.sim.t < end) { f.sim.combat = true; f.u.busy = 9999; f.sim.live('enemy').forEach(v => { if (v.nem == null && !(f.sim.raid && f.sim.raid.esc.includes(v))) v.busy = 9999; }); f.sim.tick(0.1); f.sim.drain(); }
  A.ok(n > 0, '그 뒤에는 덤빈다'); A.ok(h >= Z.stare - 0.11, '첫 일격 ' + h); }
{ // ② 시간이 다 되면 무리와 함께 달아나고 저장에 남는다
  const f = field(20, { L: 70 }); D.nemRaidForce(f.sim); f.run(1); const X = f.sim.raid, ev = f.run(Z.stay + 1); A.ok(ev.some(e => e.k === 'raidWarn') && ev.some(e => e.k === 'raidOut')); A.ok(X.u.fled && X.esc.every(q => q.dead)); A.equal(f.s.nem.live.length, 1); A.ok(!f.sim.result); A.ok(!f.run(5).some(e => e.k === 'raid')); }
{ // ③ 싸움이 먼저 끝나면 살아서 남는다
  const f = field(20, { L: 70 }); D.nemRaidForce(f.sim); f.run(1); f.sim.drain(); f.sim.win(); A.ok(f.sim.drain().some(e => e.k === 'raidOut' && e.end)); A.equal(f.s.nem.live.length, 1); }
{ // ④ 오지 않는 곳: 갱도 · 첫 판 · 32화 · 약한 부대 · 갓 덮친 뒤
  const no = (f, w) => { f.run(0.6); f.sim.live('enemy').filter(v => v.role !== 'boss').slice(0, 17).forEach(v => f.sim.kill(v, f.u)); A.ok(!f.run(40).some(e => e.k === 'raid'), w); };
  no(field(20, { L: 70, pit: 1 }), '갱도'); no(field(1, { L: 70 }), '첫 판'); no(field(32, { L: 100 }), '32화'); no(field(20, { L: 20 }), '약한 부대');
  const f = field(20, { L: 70 }); f.s.nem.live[0].at = 1e9; no(f, '쉬는 때'); }
{ // ⑤ 때가 되면 저절로 온다 (판을 바꿔 가며 대부분 온다)
  let n = 0; for (let i = 8; i <= 27; i++) { if (i === 17) continue; const f = field(i, { L: 85 }); f.run(0.6); f.sim.live('enemy').filter(v => v.role !== 'boss').slice(0, 17).forEach(v => f.sim.kill(v, f.u)); if (f.run(25).some(e => e.k === 'raid')) n++; } A.ok(n >= 5 && n <= 15, '저절로 온 판 ' + n); console.log('저절로 온 판 ' + n + ' / 19'); }
console.log('PASS 숙적 난입');
