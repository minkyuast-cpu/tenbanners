// sk2 틀의 효과가 엔진에서 실제로 도는가: 소환수의 박자와 끝, 맴도는 무기, 덫, 변신한 평타, 쓰러뜨리기, 자리 바꾸기. node tools/h_sk2kit.js → PASS
'use strict';
const A = require('node:assert/strict'), D = require('./load')(), K = D.sk2;
K.pet('t_tower', { name: '시험 탑', base: 'm2_ballista', sprite: 'sk2_jw_bow', still: 1, idle: 1, pulse: { every: 2, r: 2, eff: [{ t: 'dmg', m: 0.3 }, { t: 'status', s: 'slow', dur: 3 }], aid: [{ t: 'heal', m: 0.2 }], push: 1 }, end: { r: 2, eff: [{ t: 'dmg', m: 0.5 }] } });
K.pet('t_dog', { name: '시험 개', base: 'm_sword', sprite: 'sk2_jw_spear', on: ['slow', 3, 0] });
function run(eff, secs, prep) {
  const w = D.WI.jinwoo, sid = 'w_jinwoo', S = D.SKILLS[sid], keep = JSON.stringify(S);
  S.eff = eff; S.beats = [0.3]; delete S._wX;
  try {
    const sim = D.skillSample(w.cls, w, sid, true).sim, u = sim.byId[sim.heroId], foes = sim.units.filter(v => v.side === 'enemy'), ev = [];
    sim.units.forEach(v => { v.mhp = 999999; v.hp = 500000; }); if (prep) prep(sim, u, foes);
    u.uc = 100; u.gauge = 100; u.busy = 0; A.ok(sim.cast(u, sid, null, true), '시전');
    for (let i = 0; i < secs * 20; i++) { sim.tick(0.05); sim.drain().forEach(e => ev.push(Object.assign({ at: sim.t }, e))); }
    return { sim, u, foes, ev, n: t => ev.filter(e => e.t === t).length };
  } finally { const o = JSON.parse(keep); for (const k in S) delete S[k]; Object.assign(S, o); }
}
let r;
// 설치물: 제자리, 스스로 치지 않고, 2초마다 둘레를 치고 민다. 사라질 때 터진다
r = run([{ t: 'dmg', m: 0.1 }, { t: 'wPet', pet: 't_tower', n: 1, dur: 7, k: 0.6 }], 9);
const tw = r.sim.units.find(m => m.pet === 't_tower'); A.ok(tw, '탑'); A.equal(r.n('sk2Pulse'), 3, '탑의 박자'); A.equal(r.n('sk2End'), 1, '탑의 끝'); A.ok(tw.dead && tw.x === tw.leash.x && tw.y === tw.leash.y, '탑은 제자리');
A.equal(r.ev.filter(e => e.t === 'atk' && e.id === tw.id).length, 0, '탑은 스스로 치지 않는다'); A.ok(r.ev.some(e => e.t === 'hit' && e.by === r.u.id && e.at > 1.5), '탑의 피해는 부른 이의 것');
// 소환수의 평타에 상태가 붙는다
r = run([{ t: 'wPet', pet: 't_dog', n: 2, dur: 8, k: 0.6 }], 6); A.equal(r.sim.units.filter(m => m.pet === 't_dog').length, 2); A.ok(r.ev.some(e => e.t === 'status' && e.s === 'slow'), '개의 평타는 느리게 한다');
// 넘치면 오래된 것부터 물러난다
r = run([{ t: 'wPet', pet: 't_dog', n: 2, dur: 8, k: 0.6, cap: 2 }, { t: 'wPet', pet: 't_dog', n: 1, dur: 8, k: 0.6, cap: 2 }], 1); A.equal(r.sim.units.filter(m => m.pet === 't_dog' && !m.dead).length, 2, '모자');
// 맴도는 무기: 6초 동안 1초마다
r = run([{ t: 'wOrbit', dur: 6, every: 1, r: 1, eff: [{ t: 'dmg', m: 0.2 }] }], 8); A.equal(r.n('sk2Orbit'), 1); A.equal(r.n('sk2OrbitHit'), 6, '도는 박자'); A.equal(r.n('sk2OrbitEnd'), 1);
// 덫: 적이 선 칸의 것은 바로 터지고, 빈 칸의 것은 남았다가 걷힌다
r = run([{ t: 'wTrap', at: 'self', n: 5, dur: 4, spread: 1, eff: [{ t: 'dmg', m: 0.5 }, { t: 'gauge', v: -20 }] }], 6);
A.equal(r.n('sk2Trap'), 1); const set = r.ev.find(e => e.t === 'sk2Trap').traps.length; A.ok(set >= 3, '덫 ' + set); A.ok(r.n('sk2TrapGo') >= 1, '밟힌 덫'); A.equal(r.n('sk2TrapGo') + r.n('sk2TrapEnd'), set, '덫은 모두 걷힌다');
// 변신: 평타가 맞을 때마다 덧효과
r = run([{ t: 'wForm', dur: 6, hit: [{ t: 'dmg', m: 0.3 }], r: 1 }], 8, (sim, u) => { u.auto = true; }); A.equal(r.n('sk2Form'), 1); A.equal(r.n('sk2FormEnd'), 1); A.ok(r.n('sk2FormHit') >= 1, '변신한 평타 ' + r.n('sk2FormHit')); A.ok(!r.u.sk2F, '변신이 끝났다');
// 쓰러뜨리기: 체력이 문턱 아래인 보통 적만
r = run([{ t: 'dmg', m: 0.01 }, { t: 'wCull', th: 0.15 }], 1, (sim, u, foes) => { foes[0].hp = foes[0].mhp * 0.1; foes[1].hp = foes[1].mhp * 0.1; foes[1].role = 'boss'; });
A.equal(r.n('sk2Cull'), 1); A.deepEqual(r.ev.find(e => e.t === 'sk2Cull').ids.length, 1, '보스는 남는다');
// 자리 바꾸기
r = run([{ t: 'wPet', pet: 't_dog', n: 1, dur: 8, k: 0.6 }, { t: 'wSwap', pet: 't_dog' }], 0.5); const sw = r.ev.find(e => e.t === 'sk2Swap'); A.ok(sw, '바꿈'); A.deepEqual([r.u.x, r.u.y], sw.to); A.equal(r.sim.occ[r.u.y * r.sim.w + r.u.x], r.u);
// 영웅만의 상태: 맞기 전에 줄이고, 박자마다 세고, 끝날 때 터진다
K.state('t_shell', { every: 1, pre: (sim, v, dmg) => Math.round(dmg / 2), took: (sim, v, dmg, src, o, st) => { st.v += dmg; }, tick: (sim, u, st) => { st.n++; }, end: (sim, u, st, why) => { u._tEnd = [why, st.n, st.v]; K.sub(sim, u, st.sid, u, { r: 2, eff: [{ t: 'dmg', m: 0.4 }] }); } });
r = run([{ t: 'wState', s: 't_shell', dur: 3, to: 'self' }], 5, (sim, u, foes) => { sim._tU = u; }); A.equal(r.ev.filter(e => e.t === 'sk2State').length, 2, '상태의 시작과 끝'); A.equal(r.u._tEnd[0], 'time'); A.ok(r.u._tEnd[1] >= 2 && r.u._tEnd[1] <= 3, '상태의 박자 ' + r.u._tEnd[1]); A.ok(!K.has(r.u, 't_shell')); A.ok(r.ev.some(e => e.t === 'hit' && e.by === r.u.id && e.at > 2.9), '끝날 때 터진다');
{ const w = D.WI.jinwoo, sim = D.skillSample(w.cls, w, 'w_jinwoo', true).sim, u = sim.byId[sim.heroId], f = sim.units.find(v => v.side === 'enemy'); u.hp = u.mhp = 10000; K.put(sim, u, 't_shell', { dur: 5, by: u }); sim.hurt(u, 100, f, { type: 'phys' }); A.equal(u.hp, 9950, '맞기 전에 절반'); K.deal(sim, f, u, 30); A.equal(u.hp, 9920, '날피해는 상태를 거치지 않는다'); sim.kill(u, f); A.equal(u._tEnd[0], 'dead'); }
// 끝나면서 같은 유닛에게 다음 상태를 걸어도 그 상태가 돈다
K.state('t_a', { end: (sim, u, st) => { K.put(sim, u, 't_b', { dur: 1, by: u }); } }); K.state('t_b', { end: (sim, u) => { u._tB = 1; } });
r = run([{ t: 'wState', s: 't_a', dur: 1, to: 'self' }], 3); A.equal(r.u._tB, 1, '이어 건 상태도 끝까지 돈다'); delete K.STATE.t_a; delete K.STATE.t_b;
delete K.STATE.t_shell;
// 소환수: 눈길을 끌고, 문 만큼 주인을 고친다
K.pet('t_bait', { name: '시험 미끼', base: 'm_sword', sprite: 'sk2_jw_spear', taunt: { r: 3, dur: 3, every: 2 }, leech: 0.5, clone: 1 });
r = run([{ t: 'wPet', pet: 't_bait', n: 1, dur: 6, k: 0.8 }], 3, (sim, u) => { u.hp = Math.round(u.mhp * 0.3); u._h0 = u.hp; }); const bait = r.sim.units.find(m => m.pet === 't_bait'); A.ok(r.foes.some(f => f.hate === bait.id), '미끼가 눈길을 끈다'); A.equal(bait.clone, r.u.id); A.ok(r.u.hp > r.u._h0, '문 만큼 주인이 낫는다');
delete K.PET.t_bait;
// 같은 씨앗이면 같은 결과 (실시간 결투)
const a = run([{ t: 'wPet', pet: 't_tower', n: 1, dur: 7, k: 0.6 }, { t: 'wOrbit', dur: 4, every: 1, r: 1, eff: [{ t: 'dmg', m: 0.2 }] }], 6), b = run([{ t: 'wPet', pet: 't_tower', n: 1, dur: 7, k: 0.6 }, { t: 'wOrbit', dur: 4, every: 1, r: 1, eff: [{ t: 'dmg', m: 0.2 }] }], 6);
A.equal(JSON.stringify(a.ev.filter(e => e.t === 'hit').map(e => [e.id, e.v])), JSON.stringify(b.ev.filter(e => e.t === 'hit').map(e => [e.id, e.v])), '같은 씨앗');
delete K.PET.t_tower; delete K.PET.t_dog;
console.log('PASS sk2 틀: 설치물 · 평타 상태 · 모자 · 맴도는 무기 · 덫 · 변신 · 쓰러뜨리기 · 자리 바꾸기 · 상태 · 미끼와 흡혈 · 같은 씨앗');
