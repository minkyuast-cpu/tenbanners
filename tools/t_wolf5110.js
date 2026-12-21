// 따끄쎄이버 — 5.11.0 「달 먹는 늑대」 검사: 붉은 달에 열두 마리를 잡으면 나타난다 (한 달에 한 번) · 보스 막대와 알림 · 잡으면 유니크 장비와 잡은 수 · 저장
'use strict';
module.exports = async function (page, shot, L) {
  const ev = (f, a) => page.evaluate(f, a), A = (c, m) => { if (!c) throw new Error('ASSERT ' + m); console.log('  ok ' + m); };
  await L.newGame(page, { cls: 'inf', name: '김달' }); await L.closeAll(page);
  // ① 늑대의 세기: 부대보다 두 레벨 위의 어미늑대 보스. 레벨이 오를수록 체력 배율이 커진다. 지도 밖에서도 잡을 수 있는 크기
  let c = await ev(() => { const mk = (Lv, z) => { const s = JSON.parse(JSON.stringify(DS.G.save)); DS.charList(s).forEach(ch => { ch.L = Lv; }); DS.pSync(s); const w = DS.moonWolfSpec(s, z, 3, 3), m = DS.fieldSpec('wolf', w.L, { zone: z, save: Object.assign({}, s, { time: 100 }) }); return { L: w.L, pl: DS.partyL(s), role: w.role, name: w.name, k: w.mhp / m.mhp, a: w.atk / m.atk, sk: w.skills.join(), wolf: w.moonWolf, gold: w.gold > m.gold * 4 }; };
    return { lo: mk(5, 'dawn'), mid: mk(45, 'coast'), hi: mk(90, 'end'), out: mk(100, 'beyond') }; });
  A(c.lo.role === 'boss' && c.lo.name === '달 먹는 늑대' && c.lo.L === c.lo.pl + 2 && c.lo.wolf === 1 && /b_pounce/.test(c.lo.sk) && c.lo.gold, 'the wolf is a boss two levels above the party with the mother wolf\'s moves');
  A(c.lo.k < c.mid.k && c.mid.k < c.hi.k && c.lo.k > 4 && c.hi.k < 200 && c.out.k < c.hi.k, 'its health grows with the party (x' + [c.lo.k, c.mid.k, c.hi.k].map(x => x.toFixed(0)).join(', x') + ' of a plain wolf) and stays within reach beyond the map (x' + c.out.k.toFixed(1) + ' of a wolf there)');
  // ② 순수 규칙: 열두 마리에서 부를 때가 된다 · 나타난 뒤에는 다시 부르지 않는다 · 잡으면 유니크 장비 하나와 잡은 수 · 저장을 거쳐도 그대로
  c = await ev(() => { const s = JSON.parse(JSON.stringify(DS.G.save)); s.time = 3 * 180 + 45; const due = []; for (let i = 0; i < 13; i++) due.push(DS.moonKill(s).wolf);
    s.moon.w = 1; const again = DS.moonKill(s).wolf; let seed = 5; const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
    const r = DS.moonWolfKill(s, { t: 'reward', L: 10, wolf: 1, boss: true, type: 'wolf' }, rnd), after = DS.moonKill(s).wolf;
    const k = JSON.parse(JSON.stringify(s)); DS.fixSave(k);
    s.time = 8 * 180 + 45; const next = []; for (let i = 0; i < 12; i++) next.push(DS.moonKill(s).wolf);
    const junk = { moon: { n: 3, k: 2, r: 1, best: 2, tk: 0, w: 9, wolves: -3 } }; DS.moonFix(junk);
    return { due: due.join(), again, after, drops: r.drops.map(d => [d.kind, d.grade]), n: r.n, w: k.moon.w, wolves: k.moon.wolves, next: next[11], w2: s.moon.w, keep: s.moon.wolves, junk: [junk.moon.w, junk.moon.wolves] }; });
  A(c.due === 'false,false,false,false,false,false,false,false,false,false,false,true,true' && !c.again && !c.after, 'the wolf is due at twelve kills and only once a moon');
  A(c.drops.length === 1 && c.drops[0][0] === 'gear' && c.drops[0][1] === 4 && c.n === 1 && c.w === 2 && c.wolves === 1 && c.next === true && c.w2 === 0 && c.keep === 1 && c.junk.join() === '0,0', 'killing it drops one unique and counts (kept through a save); the next red moon can bring another; junk is repaired');
  // ③ 들판에서: 열두 마리를 잡으면 큰 띠와 보스 막대와 함께 나타난다
  await ev(() => { DS.G.save.time = 100; DS.ui.closeAll(); DS.enterZone('dawn'); }); await L.sleep(1800); await L.closeAll(page);
  await ev(() => { DS.G.save.time = 3 * 180 + 12; }); await L.sleep(1200);
  await ev(() => { const sim = DS.G.sim, me = sim.cmds()[0]; me.mhp = me.hp = 9e6; sim.units.filter(u => u.blood && !u.dead).slice(0, 12).forEach(u => sim.hurt(u, 9e9, me, {})); });
  await L.sleep(1500);
  c = await ev(() => { const sim = DS.G.sim, w = sim.units.filter(u => u.moonWolf)[0], me = sim.cmds()[0], boss = document.querySelector('#boss'), ban = document.querySelector('#nmban');
    return { n: sim.units.filter(u => u.moonWolf).length, near: w ? Math.abs(w.x - me.x) + Math.abs(w.y - me.y) : 99, aggro: w && w.aggro, bar: boss && !boss.hidden ? boss.innerText.replace(/\s+/g, ' ') : '', ban: ban ? ban.innerText.replace(/\s+/g, ' ') : '', w: DS.G.save.moon.w }; });
  A(c.n === 1 && c.near <= 9 && c.aggro && /달 먹는 늑대/.test(c.bar) && c.w === 1, 'at twelve kills the wolf appears ' + c.near + ' tiles away, already hunting, with a boss bar (「' + c.bar.slice(0, 30) + '」)');
  await shot('wolf');
  // 더 잡아도 둘째 늑대는 없다
  await ev(() => { const sim = DS.G.sim, me = sim.cmds()[0]; sim.units.filter(u => u.blood && !u.dead && !u.moonWolf).slice(0, 4).forEach(u => sim.hurt(u, 9e9, me, {})); }); await L.sleep(900);
  c = await ev(() => DS.G.sim.units.filter(u => u.moonWolf).length);
  A(c === 1, 'no second wolf in the same moon');
  // ④ 잡는다: 유니크 장비가 떨어지고, 띠가 뜨고, 잡은 수가 저장된다. 붉은 달 사냥 수에는 들어가지 않는다
  c = await ev(() => { const sim = DS.G.sim, me = sim.cmds()[0], w = sim.units.filter(u => u.moonWolf)[0], k0 = DS.G.save.moon.k, bag0 = Object.keys(DS.G.save.gear || {}).length; sim.hurt(w, 9e12, me, {}); return { k0, bag0 }; });
  await L.sleep(1500);
  const d = await ev(() => ({ moon: DS.G.save.moon, bag: Object.keys(DS.G.save.gear || {}).length, ban: (document.querySelector('#nmban') || {}).innerText || '', card: !!document.querySelector('.lootcall') }));
  A(d.moon.w === 2 && d.moon.wolves === 1 && d.moon.k === c.k0 && (d.bag === c.bag0 + 1 || d.card) && /달 먹는 늑대를 잡았다/.test(d.ban) && /늑대 1마리째/.test(d.ban), 'the kill is recorded (늑대 1마리째), a unique lands in the bag, a band says so, and the hunt tally is unchanged');
  await shot('killed');
};
