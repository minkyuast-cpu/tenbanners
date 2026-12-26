// 8.2.0 합동 필살기 (jointult.js): 조건, 배율, 한 방, 쉬는 시간, 다른 자리에 새지 않기. node tools/h_joint.js → PASS
'use strict';
const A = require('node:assert/strict'), D = require('./load')(), J = D.JOINT, S = D.SKILLS;
function field(ids, seed) {
  const sv = D.newSave('하늘', 'inf'); ids.forEach(wi => D.recruitHero(sv, null, { wi })); D.wiSync(sv);
  const s = new D.Sim({ map: Array(15).fill('.'.repeat(15)), mode: 'scn', seed: seed || 11 }), us = ids.map((id, i) => {
    const m = sv.mercs.find(x => x.wi === id), ch = sv.chars[m.o] && m.h ? sv.chars[m.o] : D.charList(sv).find(c => c.cls === D.WI[id].cls), sp = D.cmdSpec(Object.assign({}, ch, { L: 60 }), false, Object.assign({}, m, { L: 60 }));
    const u = s.add(Object.assign({}, sp, { id: 'c' + (i + 1), x: 5 + i * 2, y: 8, side: 'ally', role: 'cmd', fx: null })); u.ult = 'w_' + id; u.ultP = u.ultR = 1; u.uc = 0; u.gauge = 100; u.mp = u.mmp = 300; u._wb = { d: 0, r: 0, h: 0, g: 0, k: [] }; return u; });
  s.leader = us[0].id; s.combat = true;
  const put = (x, y) => { const v = s.add(Object.assign({}, us[0], { id: 'v' + s.units.length, x, y, side: 'enemy', role: 'mon', hp: 1e6, mhp: 1e6, def: 20, res: 20, ult: null, _wb: null, hero: false, fx: null, buffs: {}, st: {}, cd: {} })); v.aggro = true; v.busy = 999; return v; };
  const fire = (u, v) => { u.uc = 100; u.gauge = 100; u.busy = 0; u.casting = null; return s.cast(u, u.ult, S[u.ult].tg === 'dir' ? { x: v.x, y: v.y } : S[u.ult].tg === 'self' || S[u.ult].tg === 'multi' ? null : v); };
  const run = t => { const ev = []; const end = s.t + t; while (s.t < end) { us.forEach(u => { u.busy = 99; }); s.tick(0.05); ev.push(...s.drain()); } return ev; };
  return { s, us, put, fire, run, sv };
}
const pair = ['jumong', 'musashi'], tie = us => us.forEach(u => u._wb.k = ['t']);
{ // ① 이어 쓰면 합동, 인연이 없으면 아니다
  let f = field(pair); tie(f.us); let v = f.put(6, 6); A.ok(f.fire(f.us[0], v)); let ev = f.s.drain(); A.ok(ev.some(e => e.t === 'jointOpen')); A.ok(D.jointOpen(f.s)); f.run(1);
  A.ok(f.fire(f.us[1], v)); ev = f.s.drain(); A.ok(ev.some(e => e.t === 'joint' && e.a === 'c1' && e.b === 'c2')); A.ok(!D.jointOpen(f.s)); ev = f.run(2); const h = ev.filter(e => e.t === 'jointHit'); A.equal(h.length, 1); A.ok(h[0].ids.length >= 1 && h[0].ids.length <= J.max); A.equal(f.s.jointN, 1);
  // 쉬는 시간: 곧바로 다시 열리지 않는다
  A.ok(f.fire(f.us[0], v)); A.ok(!D.jointOpen(f.s)); f.run(J.gap); A.ok(f.fire(f.us[0], v)); A.ok(D.jointOpen(f.s));
  f = field(pair); f.us[0]._wb.k = ['a']; f.us[1]._wb.k = ['b']; v = f.put(6, 6); f.fire(f.us[0], v); A.ok(!D.jointOpen(f.s)); f.run(1); f.fire(f.us[1], v); A.ok(!f.run(2).some(e => e.t === 'joint' || e.t === 'jointHit')); }
{ // ② 늦으면 없다 · 같은 사람이 또 쓰면 아니다 · 짝이 쓰러지면 닫힌다
  let f = field(pair); tie(f.us); const v = f.put(6, 6); f.fire(f.us[0], v); f.run(J.win + 0.3); A.ok(!D.jointOpen(f.s)); f.s.drain(); f.fire(f.us[1], v); A.ok(!f.s.drain().some(e => e.t === 'joint'));
  f = field(pair); tie(f.us); const w = f.put(6, 6); f.fire(f.us[0], w); f.run(1); f.fire(f.us[0], w); A.ok(!f.s.drain().some(e => e.t === 'joint')); f.s.byId.c1.dead = true; A.ok(!D.jointOpen(f.s)); }
{ // ③ 배율: 둘째 필살기 × k, 한 방은 둘의 힘을 더한 것. 게이지는 up 배
  const f = field(pair); tie(f.us); const v = f.put(6, 6), hit = () => { const h = v.hp = 1e6; f.s.hurt(v, 1000, f.us[1], {}); return h - v.hp; }, a0 = hit(); f.fire(f.us[0], v); const up0 = f.s.ultUp(f.us[1]), upA = f.s.ultUp(f.us[0]); A.ok(Math.abs(up0 / upA - J.up) < 0.01); f.run(0.5); f.fire(f.us[1], v); const a1 = hit(); A.ok(Math.abs(a1 / a0 - J.k) < 0.02, [a0, a1].join()); f.run(4); A.equal(hit(), a0); }
{ // ④ 연무장 · 결투 · 인연 없는 싸움에는 새지 않는다
  const f = field(pair); tie(f.us); f.us[0].arena = 1; const v = f.put(6, 6); f.fire(f.us[0], v); A.ok(!D.jointOpen(f.s)); }
{ // ⑤ 실제 저장에서 맺어지는 인연으로도 된다 (도원결의)
  const ids = ['liubei', 'guanyu', 'zhangfei'], f = field(ids); const B = D.WI_BOND.find(b => b.k === 'peach'); f.us.forEach(u => u._wb.k = [B.k]); const v = f.put(6, 6); f.fire(f.us[0], v); f.run(1); f.fire(f.us[2], v); A.ok(f.s.drain().some(e => e.t === 'joint' && e.k === 'peach')); A.equal(D.JOINT.max, 5); }
console.log('PASS 합동 필살기: 이어 쓰기 · 늦음 · 쉬는 시간 · 배율 · 새지 않음');
