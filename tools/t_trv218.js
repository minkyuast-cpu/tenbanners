// 2.18.0 싸움 · 걸음을 가르지 않는다: 게이지는 늘 같은 빠르기 · 마을 이동(지도 · 귀환)은 마지막으로 맞고 3초 뒤 · 갱도는 지도에서 바로
//   H=844 OUT=<폴더> node tools/shot.js tools/t_trv218.js
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  await L.newGame(page, { cls: 'inf', name: '시험' });
  let c = await ev(() => {
    const G = DS.G, s = G.save, f = DS.ZONES[s.town].exits[0].to; s.opt.cine = 'off';
    DS.enterZone(f, null, null); return { f, town: s.town, z: G.zone.id, mode: G.sim.mode };
  });
  A(c.z === c.f && c.mode === 'zone', 'walked out into the field ' + c.f);
  await sleep(600);
  // ── 1. 게이지: 싸움이 없어도 싸울 때와 같은 빠르기로 찬다 ──
  c = await ev(() => {
    const G = DS.G, sim = G.sim; G.pause = true;
    sim.units.forEach(e => { if (e.side === 'enemy') e.aggro = false; });
    const me = sim.cmds()[0]; me.gauge = 0; me.order = null;
    for (let i = 0; i < 60; i++) sim.update(1 / 60);
    const peaceG = me.gauge, combat = sim.combat;
    G.pause = false;
    return { peaceG, combat, want: DS.TICK.regen * me.spd / 10 };
  });
  A(!c.combat && c.peaceG >= c.want * 0.7, 'gauge refills at the fighting pace outside a fight: ' + c.peaceG.toFixed(1) + ' in 1 s (fight pace ' + c.want.toFixed(1) + ')');
  // ── 2. 맞으면 3초 동안 지도로 못 옮긴다. 싸움 중이어도 3초가 지나면 간다 ──
  c = await ev(() => {
    const G = DS.G, sim = G.sim, me = sim.cmds()[0], t0 = sim.t, hp0 = me.hp;
    sim.hurt(me, 3, null, {}); const hitOk = sim.hitT === sim.t; me.hp = hp0;
    return { hitOk, w: DS.hitWait(), why: DS.warpWhy(G.save.town), held: DS.travelHeld() };
  });
  A(c.hitOk && c.w > 2 && /방금 맞았다\. 3초 뒤/.test(c.why) && c.held, 'a hit holds travel for 3 seconds: ' + c.why);
  await sleep(3200);
  c = await ev(() => { const G = DS.G; G.sim.combat = true; return { w: DS.hitWait(), why: DS.warpWhy(G.save.town), held: DS.travelHeld() }; });
  A(c.w === 0 && c.why === '' && !c.held, 'three quiet seconds later travel opens even with the fight flag on');
  // ── 3. 지도 탭: 갱도 줄은 가 본 적이 없어도 있다. 누르면 걷지 않고 층 고르기 창 ──
  await ev(() => DS.openMenu('map'));
  await sleep(500);
  c = await ev(() => { const b = document.querySelector('.ov .msl.pit'); return { has: !!b, txt: b ? b.textContent : '', z: DS.G.zone.id, vis: !!DS.G.save.visited[DS.ZONES ? Object.keys(DS.ZONES).filter(id => (DS.ZONES[id].gates || []).some(g => g.dungeon))[0] : ''] }; });
  A(c.has && /바로 들어가기/.test(c.txt) && !c.vis, 'the map lists the pit before its region is visited: ' + c.txt.replace(/\s+/g, ' '));
  await shot('map-pit');
  const z0 = c.z;
  await ev(() => document.querySelector('.ov .msl.pit').click());
  await sleep(700);
  c = await ev(() => ({ pit: !!document.querySelector('.ov .pitw'), z: DS.G.zone.id, scn: !!DS.G.scn }));
  A(c.pit && c.z === z0 && !c.scn, 'tapping it opens the floor window right here (no walk, no warp)');
  await ev(() => { const o = document.querySelector('.ov .pitw'); const ov = o && o.closest('.ov'); ov.close(); });
  await sleep(300);
  await ev(() => DS.openMenu('map')); await sleep(400);
  c = await ev(() => { const b = document.querySelector('.ov .mapj [data-wpit]'); if (b) b.click(); return !!b; });
  await sleep(600);
  c = { chip: c, pit: await ev(() => !!document.querySelector('.ov .pitw')) };
  A(c.chip && c.pit, 'the top 「갱도」 chip opens the same window');
  await shot('pit-window');
  await ev(() => { const o = document.querySelector('.ov .pitw'); const ov = o && o.closest('.ov'); if (ov && ov.close) ov.close(); else document.querySelector('.ov [data-close]').click(); });
  await sleep(400);
  c = await ev(() => document.documentElement.scrollWidth);
  A(c <= 400, 'no sideways scroll');
};
