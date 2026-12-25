// 5.40.0 「보물 지기」: 긴 던전(시나리오 3~29의 보스 판)의 가운데 방 구석에 궤짝 흉내쟁이 하나가 숨어 있다.
//   잡지 않아도 이긴다 (목표는 보스). 자고 있어서 다가가도 깨지 않고 자동 사냥도 건드리지 않는다. 직접 때려야 깨어난다.
//   잡으면 보통 적의 여섯 배쯤 골드를 준다. 갱도 · 32번 · 방어전 · 처음 두 판에는 없다.
const L = require('./lib.js');
module.exports = async (page, shot) => {
  const ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  const A = (ok, msg) => { if (!ok) throw new Error('ASSERT ' + msg); console.log('  ok ' + msg); };
  await L.newGame(page, { cls: 'inf' }); await L.closeAll(page);
  // ① 어디에 서는가
  let c = await ev(() => {
    const out = { have: [], none: [], bad: [], k: DS.SCN_LONG.chest };
    const BL = { M: 1, w: 1, '#': 1, H: 1, p: 1, F: 1, v: 1 };
    for (let id = 1; id <= 32; id++) {
      const s = DS.scn(id), b = DS.buildScenario(s, 3, 'inf'), ms = b.units.filter(u => u.treasure);
      if (!ms.length) { out.none.push(id); continue; }
      const m = ms[0], mob = b.units.find(u => /^g0/.test(u.grp || '')), ch = b.map[m.y][m.x];
      out.have.push(id);
      if (ms.length !== 1 || m.grp !== 'tr' || m.obj || !m.pitRare || !(m.calmT > 1e6) || BL[ch] || Math.abs(m.x - 6) < 3 || m.y < 6 || m.y > b.h - 6 || !(m.gold >= mob.gold * 4) || m.L !== s.L || b.objective.boss !== true ||
        b.units.some(u => u !== m && Math.abs(u.x - m.x) <= 1 && Math.abs(u.y - m.y) <= 1)) out.bad.push(id + ':' + m.x + ',' + m.y + ':' + ch + ':' + m.gold + '/' + mob.gold);
    }
    const pit = DS.pitScn ? DS.buildScenario(DS.pitScn(12), 3, 'inf').units.filter(u => u.treasure).length : 0;
    const keep = DS.SCN_LONG.chest; DS.SCN_LONG.chest = null; const off = DS.buildScenario(DS.scn(9), 3, 'inf').units.filter(u => u.treasure).length; DS.SCN_LONG.chest = keep;
    return Object.assign(out, { pit, off });
  });
  A(c.have.length >= 24 && c.have[0] === 3 && c.have.indexOf(29) >= 0 && c.none.indexOf(1) >= 0 && c.none.indexOf(2) >= 0 && c.none.indexOf(32) >= 0, 'a treasure mimic hides in ' + c.have.length + ' long boss scenarios (3 to 31); none in ' + c.none.join(', '));
  A(!c.bad.length, 'each one stands alone on open ground, off the middle path, in its own group, is not the objective and carries at least four times a guard\'s gold ' + JSON.stringify(c.bad));
  A(c.pit === 0 && c.off === 0, 'none in the pit, and none when the switch is off');
  // ② 실제 판: 보이고, 잡으면 골드가 들어오고, 잡지 않아도 목표는 보스다
  await ev(() => { const s = DS.G.save; for (let id = 1; id <= 4; id++) DS.applyClear(s, DS.scn(id)); DS.G.quiet = true; DS.ui.closeAll(); DS.startScenario(DS.scn(5)); });
  await sleep(1200);
  c = await ev(() => { const sim = DS.G.sim, m = sim.units.find(u => u.treasure), h = sim.units.find(u => u.side === 'ally'); window.__m = m; window.__h = h;
    const r = { name: m.name, gold: m.gold, aggro: !!m.aggro, g0: DS.G.save.gold, q: document.getElementById('quest').innerText.replace(/\s+/g, ' ') };
    sim.unplace && sim.unplace(h); h.x = m.x - 1; h.y = m.y; sim.place && sim.place(h); DS.G.save.opt.hunt = true; sim.hunt = true; return r; });
  A(c.name === await ev(() => DS.ENEMIES.mimic.name) && c.gold > 0 && !c.aggro && /목표/.test(c.q) && c.q.indexOf(c.name) < 0, 'in scenario 5 it waits asleep (' + c.name + ', ' + c.gold + ' gold); the goal line still names only the boss: 「' + c.q + '」');
  await sleep(2600);
  let d = await ev(() => { const m = window.__m, h = window.__h; return { aggro: !!m.aggro, hp: m.hp === m.mhp, dist: Math.abs(h.x - m.x) + Math.abs(h.y - m.y) }; });
  A(!d.aggro && d.hp, 'standing right next to it with auto hunt on does not wake it and nobody attacks it (the lord has walked off, ' + d.dist + ' tiles away)');
  // 직접 때리면 깨어나 싸운다
  await ev(() => { const sim = DS.G.sim, m = window.__m, h = window.__h; sim.hunt = false; DS.G.save.opt.hunt = false; sim.unplace && sim.unplace(h); h.x = m.x - 1; h.y = m.y; sim.place && sim.place(h); m.atk = 0; m.mag = 0; h.mhp = h.hp = 99999; h.order = { t: 'attack', tid: m.id }; });      // 시험의 맹주는 1레벨이다: 깨운 궤짝에게 먼저 쓰러지지 않게 해 둔다      // 적을 눌렀을 때 game.js 가 내리는 것과 같은 명령
  for (let i = 0; i < 30; i++) { await sleep(250); if (await ev(() => window.__m.hp < window.__m.mhp)) break; }
  d = await ev(() => { const m = window.__m; const r = { aggro: !!m.aggro, calm: m.calmT }; m.hp = 1; DS.G.sim.hunt = true; return r; });
  A(d.aggro && !(d.calm > 0), 'an attack order (what a tap on it gives) wakes it and it fights like any enemy from then on');
  for (let i = 0; i < 40; i++) { await sleep(250); if (await ev(() => window.__m.dead)) break; }
  for (let i = 0; i < 24; i++) { await sleep(250); if (await ev((g0) => DS.G.save.gold > g0, c.g0)) break; }      // 값은 쓰러진 뒤 화면이 그 일을 읽을 때 들어온다 (기계가 바쁘면 늦다)
  await sleep(300);
  d = await ev(() => ({ dead: !!window.__m.dead, g1: DS.G.save.gold, over: !!DS.G.ending }));
  A(d.dead && d.g1 - c.g0 >= c.gold && !d.over, 'killing it pays at least its gold (' + c.g0 + ' → ' + d.g1 + ') and the fight goes on');
  await shot('treasure');
  // ③ 5.41.0: 처음 화면에 들어올 때 한 번만 알린다 (조용한 시험에서는 뜨지 않고 봤다고 적지도 않는다)
  c = await ev(() => ({ seen: DS.G.save.seen.treasure || 0, text: DS.TREASURE_HINT }));
  A(!c.seen && c.text === '보물 궤짝이 자고 있다. 누르면 싸운다.', 'a quiet run does not mark the hint as seen');
  await ev(() => { DS.ui.closeAll(); DS.G.save.opt.hunt = false; DS.startScenario(DS.scn(6)); DS.G.sim.hunt = false; });
  await sleep(1200);
  await ev(() => { const sim = DS.G.sim, m = sim.units.find(u => u.treasure), h = sim.byId[sim.heroId] || sim.units.find(u => u.side === 'ally'); window.__m = m; sim.unplace && sim.unplace(h); h.x = m.x - 3; h.y = m.y + 1; sim.place && sim.place(h); h.mhp = h.hp = 99999; DS.G.coachAt = -1e9; DS.G.quiet = false; });
  let got = null;
  for (let i = 0; i < 24 && !got; i++) { await sleep(300); got = await ev(() => { const k = document.getElementById('toast'), t = k ? (k.textContent || '').trim() : ''; return /보물 궤짝/.test(t) ? { t, fits: k.getBoundingClientRect().right <= innerWidth + 0.5 && k.getBoundingClientRect().left >= -0.5, hole: !!document.querySelector('.coach') } : null; }); }
  A(got && got.t === c.text && got.fits && !got.hole, 'when the sleeping chest first comes on screen the game says so in one line: 「' + (got && got.t) + '」');
  await shot('treasure_hint');
  c = await ev(() => { const m = window.__m; return { seen: DS.G.save.seen.treasure, aggro: !!m.aggro, hp: m.hp === m.mhp }; });
  A(c.seen === 1 && !c.aggro && c.hp, 'it is remembered in the save and the chest still sleeps');
  await ev(() => { const k = document.getElementById('toast'); if (k) k.textContent = ''; }); await sleep(1800);
  A(!(await ev(() => /보물 궤짝/.test((document.getElementById('toast') || {}).textContent || ''))), 'the hint does not come back');
  await ev(() => { DS.G.quiet = true; });
  console.log('PASS t_treasure');
};
