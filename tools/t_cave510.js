// 따끄쎄이버 — 5.1.0 「갱도의 굴」 검사: 다섯 층마다 다른 굴 (땅 · 지도 · 몬스터 · 굴지기 · 주인), 층의 성질, 갱도 전용 몬스터, 화면.
module.exports = async function (page, shot, L) {
  const ev = (f, a) => page.evaluate(f, a), A = (c, m) => { if (!c) throw new Error('ASSERT ' + m); console.log('  ok ' + m); };
  await L.newGame(page, { cls: 'mag', name: '연기' });
  await ev(() => { const s = DS.G.save; s.opt.cine = 'off'; DS.G.quiet = true; DS.houseOpenN(s, 3, 4); DS.charList(s).forEach(c => { c.L = 80; }); (s.mercs || []).forEach(m => { m.L = 80; }); DS.pSync(s); s.pitBest = 12; });
  // ① 굴의 틀: 열두 굴 · 다섯 층씩 · 예순 층 뒤에는 더 깊은 곳에서 다시
  let c = await ev(() => {
    const o = { n: DS.CAVES.length, names: [], bad: [], lords: {}, keeps: {}, both: [], lvl: [], deep: DS.caveAt(61).name, deeper: DS.caveAt(121).name, k5: DS.caveAt(5).k, i6: DS.caveAt(6).i };
    for (let f = 1; f <= 120; f++) {
      const s = DS.pit(f, 0), A = DS.caveAt(f);
      if (f <= 60 && A.k === 0) o.names.push(s.caveN);
      if (s.cave !== A.C.id || !DS.BOSSES[s.boss] || !DS.THEMES[s.theme] || s.name !== '바닥 없는 갱도 ' + f + '층') o.bad.push('f' + f);
      s.mobs.forEach(m => { if (!DS.ENEMIES[m]) o.bad.push('mob' + f + m); });
      if (s.mobs.indexOf('sandMage') >= 0 && s.mobs.indexOf('boneCaller') >= 0) o.both.push(f);
      if (s.L !== DS.pitL(f) || s.pitKind !== DS.pitKind(f)) o.lvl.push(f);
      if (A.k === 4) { o.lords[s.boss] = 1; if (!(DS.BOSSES[s.boss].sz)) o.bad.push('lordsmall' + f); } else o.keeps[s.boss] = 1;
      if ((A.k === 0 || A.k === 4) && s.trait) o.bad.push('trait' + f);
      if (A.k >= 1 && A.k <= 3 && !DS.CAVE_TR[s.trait]) o.bad.push('notrait' + f);
    }
    o.nl = Object.keys(o.lords).length; o.nk = Object.keys(o.keeps).length; return o;
  });
  A(c.n === 12 && c.names.length === 12 && new Set(c.names).size === 12 && c.k5 === 4 && c.i6 === 1, 'twelve caves of five floors each, each with its own name (' + c.names.join(', ') + ')');
  A(!c.bad.length && !c.both.length && !c.lvl.length, 'floors 1 to 120: known theme, boss and mobs, enemy level and floor kind unchanged, traits only on the 2nd to 4th floor of a cave (' + JSON.stringify([c.bad, c.both, c.lvl]) + ')');
  A(c.nl === 12 && c.nk === 11, 'twelve different cave lords (all big bodies) and eleven different keepers (' + c.nl + ', ' + c.nk + ')');
  A(/^깊은 /.test(c.deep) && /^더 깊은 /.test(c.deeper), 'after floor 60 the caves come round again deeper (' + c.deep + ', ' + c.deeper + ')');
  // ② 굴지기와 주인의 세기: 같은 층의 갱도지기와 같은 값 둘레 (체력 0.7 ~ 1.4배 · 공격 또는 마력 0.6 ~ 1.2배)
  c = await ev(() => {
    const out = [], ref = (f) => { const s = DS.pit(f, 0); s.boss = 'keeper'; s.trait = null; return DS.buildScenario(s, 6, 'inf').units.filter(u => u.role === 'boss')[0]; };
    for (let f = 6; f <= 59; f++) { const A = DS.caveAt(f); if (A.k === 4) continue; const s = DS.pit(f, 0); s.trait = null; const b = DS.buildScenario(s, 6, 'inf').units.filter(u => u.role === 'boss')[0], r = ref(f), hp = b.hp / r.hp, at = Math.max(b.atk, b.mag) / r.atk; if (hp < 0.7 || hp > 1.4 || at < 0.6 || at > 1.2) out.push(f + ':' + b.name + ' ' + hp.toFixed(2) + '/' + at.toFixed(2)); }
    return out;
  });
  A(!c.length, 'every cave keeper sits near the old keeper of the same floor in health and attack (' + c.join(' ') + ')');
  // ③ 층의 성질: 씨앗마다 다르고 같은 씨앗이면 같다 · 성질이 하는 일
  c = await ev(() => {
    const o = {}, t = (i, s) => DS.caveTraits(i, s).join();
    o.same = t(0, 7) === t(0, 7) && t(3, 99) === t(3, 99); o.diff = new Set([1, 2, 3, 4, 5, 6, 7, 8].map(s => t(0, s) + '|' + t(1, s))).size;
    o.uniq = Array.from({ length: 24 }, (_, i) => i).every(i => Array.from({ length: 40 }, (_, s) => s).every(s => new Set(DS.caveTraits(i, s)).size === 3));
    const mk = (tr) => { DS.pitForce = { trait: tr }; const s = DS.pit(7); const b = DS.buildScenario(s, 6, 'inf'); const sim = new DS.Sim({ map: b.map, units: b.units, mk: b.mk, objective: b.objective, waves: b.waves, seed: 5, mode: 'scn' }); DS.dealApply(sim, ['blade']); DS.caveApply(sim, s); DS.pitForce = null; return { s, b, sim }; };
    const base = mk(''); o.n0 = base.b.units.length; o.gold0 = DS.scnGold(base.s); o.hp0 = base.b.units.filter(u => u.grp === 'g0')[0].hp;
    let x = mk('rage'); o.rage = x.sim.tac.e.atk; o.deal = x.sim.tac.a.atk; o.dealE = DS.DEAL.e.atk;
    x = mk('fast'); o.fast = x.sim.tac.e.spd; x = mk('hard'); o.hard = x.sim.tac.e.def;
    x = mk('swarm'); o.swarm = x.b.units.length - o.n0;
    x = mk('elite'); o.elite = x.b.units.filter(u => u.pitElite).length; o.eliteName = x.b.units.filter(u => u.pitElite).every(u => /^정예 /.test(u.name));
    x = mk('gold'); o.gold = DS.scnGold(x.s) / o.gold0;
    x = mk('chest'); const mi = x.b.units.filter(u => u.type === 'mimic'); o.mimic = mi.length; o.mimicGold = mi[0] ? mi[0].gold : 0; o.mobGold = x.b.units.filter(u => u.role === 'mob' && !u.pitRare)[0].gold;
    x = mk('gslime'); o.gs = x.b.units.filter(u => u.type === 'goldSlime').length;
    x = mk('venom'); o.env = x.sim.env && x.sim.env.k; const sim = x.sim; const me = Object.assign({}, DS.partySpecs(DS.G.save)[0]); me.x = 6; me.y = 17; sim.add(me); sim.units.forEach(u => { if (u.side === 'enemy') u.aggro = true; }); sim.combat = true;
    for (let i = 0; i < 60 && !sim.hz.length; i++) { sim.combat = true; sim.envTick(0.5); } o.hz = sim.hz.length; o.hzSide = sim.hz[0] && sim.hz[0].side; o.hzK = sim.hz[0] && sim.hz[0].k;
    if (sim.hz[0]) { const h = sim.hz[0]; sim.reDanger(); o.dzA = sim.dz.ally[h.y * sim.w + h.x]; o.dzE = sim.dz.enemy[h.y * sim.w + h.x]; }
    return o;
  });
  A(c.same && c.diff >= 6 && c.uniq, 'floor traits: the same seed gives the same three, other seeds give others, never the same trait twice in a cave (' + c.diff + ' of 8 differ)');
  A(Math.abs(c.rage - 1.15 * c.dealE) < 1e-9 && Math.abs(c.deal - 1.15) < 1e-9 && Math.abs(c.fast - 1.15) < 1e-9 && Math.abs(c.hard - 1.25) < 1e-9, 'angry, quick and tough floors raise the enemy side and stack with a deal card (' + [c.rage, c.fast, c.hard, c.deal].join(' ') + ')');
  A(c.swarm >= 3 && c.elite === 3 && c.eliteName && Math.abs(c.gold - 1.5) < 0.01, 'crowded floor adds one per pack (+' + c.swarm + '), elite floor names three elites, gold vein pays half more (x' + c.gold.toFixed(2) + ')');
  A(c.mimic === 1 && c.mimicGold > c.mobGold * 8 && c.gs === 2, 'chest floor hides one mimic worth a lot of gold (' + c.mimicGold + ' vs ' + c.mobGold + '), golden floor has two gold slimes');
  A(c.env === 'poison' && c.hz > 0 && c.hzSide === 'env' && c.hzK === 'poison' && c.dzA === 1 && c.dzE === 1, 'poison floor: the ground makes pools that belong to nobody and both sides step around them ' + JSON.stringify([c.hz, c.hzSide, c.dzA, c.dzE]));
  // ④ 화면: 입장 창의 굴 목록 · 층에 들 때 굴 이름 · 성질 딱지 · 굴의 주인
  await ev(() => { DS.ui.closeAll(); DS.openPit(); }); await L.sleep(600);
  c = await ev(() => { const o = document.querySelector('.ov .cavestrip'), li = o ? Array.from(o.querySelectorAll('li')) : []; return { n: li.length, t: li.map(x => x.textContent), off: li.filter(x => x.classList.contains('off')).length, rules: document.querySelectorAll('.ov .pitrule li').length }; });
  A(c.n >= 4 && /버려진 갱도/.test(c.t[0]) && /주인 돌무쇠/.test(c.t[0]) && c.t[1].includes(await ev(() => DS.pit(7).caveN)) && /물 고인 굴/.test(c.t[2]) && /주인 \?\?\?/.test(c.t[2]) && /\?\?\?/.test(c.t[c.n - 1]) && c.off >= 1 && c.rules === 5, 'entry window lists the caves: seen ones by name, the lord once beaten, deeper ones as ??? (' + c.t.join(' | ') + ')');
  await shot('entry');
  await ev(() => { DS.ui.closeAll(); DS.pitForce = { trait: 'chest' }; DS.pitRunStart(1); }); await L.sleep(1500);
  c = await ev(() => ({ sub: document.querySelector('#zSub').textContent, chip: !!document.querySelector('#cavechip:not([hidden])'), chipT: (document.querySelector('#cavechip b') || {}).textContent, cave: DS.G.scn.caveN, w3: !!DS.G.view.maps[0]._w3, seed: DS.G.pitRun.seed, caves: DS.G.pitRun.caves.join() }));
  A(c.sub === '버려진 갱도' && c.chip && c.chipT === '버려진 갱도' && c.cave === '버려진 갱도' && c.caves === '버려진 갱도', 'floor 1: the chip names the cave (no trait on the first floor of a cave) ' + JSON.stringify(c));
  await ev(() => { const G = DS.G; G.pitRun.fin = 'x'; G.pitRun = null; G.scn = null; DS.startScenario(DS.pit(7)); }); await L.sleep(1800);
  c = await ev(() => { const ch = document.querySelector('#cavechip:not([hidden])'), q = document.querySelector('#quest'); if (ch) ch.click(); return { chip: ch ? ch.querySelector('b').textContent : '', line: ch ? ch.querySelector('small').textContent : '', open: !!(ch && ch.classList.contains('open')), quest: q ? q.textContent : '', eliteless: DS.G.sim.units.filter(u => u.pitRare).length, sub: document.querySelector('#zSub').textContent, boss: DS.G.scn.boss, mimic: DS.G.sim.units.filter(u => u.type === 'mimic').length, trait: DS.G.sim.trait, theme: DS.G.view.theme, lay: DS.G.scn.layout }; });
  A(c.chip === (await ev(() => DS.pit(7).caveN)) + ', 빵 상자 층' && c.line.length > 4 && c.open && /갱도 7층/.test(c.quest) && c.sub === (await ev(() => DS.pit(7).caveN)) && c.boss === 'pc_gobK' && c.mimic === 1 && c.eliteless === 1 && c.trait === 'chest' && c.theme === 'canyon' && c.lay === 'cave', 'floor 7 is the goblin cave: its own keeper, ground and map; the chip names cave and trait and opens with the one-line rule; the mimic is in the fight ' + JSON.stringify(c));
  await shot('gob7');
  await ev(() => { const G = DS.G; DS.pitForce = null; G.pitRun.fin = 'x'; G.pitRun = null; G.scn = null; DS.startScenario(DS.pit(10)); }); await L.sleep(1800);
  c = await ev(() => { const b = DS.G.sim.units.filter(u => u.role === 'boss')[0]; return { name: b.name, fw: b.fw, fh: b.fh, art: !!DS.bigCanvas(b, {}), chip: !!document.querySelector('#cavechip:not([hidden])'), lore: !!(DS.LORE.boss.pc_gobL && DS.LORE.boss.pc_gobL.say) }; });
  A(c.name === (await ev(() => DS.BOSSES.pc_gobL.name)) && c.fw === 2 && c.fh === 2 && c.art && c.chip && c.lore, 'floor 10: the goblin king is a big body with its own picture and lines ' + JSON.stringify(c));
  await shot('gob10');
  // 바닥의 위험이 화면에 실제로 그려진다 (5.1.0 검토: 한 줄이 주석에 먹혀 어디서도 안 보였다) · 판이 끝나면 딱지가 사라진다
  c = await ev(async () => {
    const G = DS.G, sim = G.sim, v = G.view, me = sim.cmds()[0], cvs = document.querySelector('#cv'), wait = (ms) => new Promise(r => setTimeout(r, ms));
    G.pause = true; await wait(250);
    let x = me.x, y = me.y, ok = false;
    for (let dy = -3; dy <= 3 && !ok; dy++) for (let dx = -3; dx <= 3; dx++) { const tx = me.x + dx, ty = me.y + dy; if (tx > 0 && ty > 0 && tx < sim.w - 1 && ty < sim.h - 1 && sim.pass('foot', tx, ty) && !sim.occ[ty * sim.w + tx] && !sim.hz.some(h => h.x === tx && h.y === ty)) { x = tx; y = ty; ok = true; break; } }
    const grab = () => { const s = v.screenOf(x, y), k = cvs.width / cvs.getBoundingClientRect().width, im = cvs.getContext('2d').getImageData(Math.round(s.x * k) - 4, Math.round(s.y * k) - 4, 8, 8).data; let R = 0, B = 0; for (let i = 0; i < im.length; i += 4) { R += im[i]; B += im[i + 2]; } return [Math.round(R / 64), Math.round(B / 64)]; };
    const a = grab(); sim.hazAt(x, y, 'fire', 30, 1, 'burn', { side: 'env', id: 0 });
    // 불꽃은 깜빡인다. 한 번만 재면 어두운 순간에 걸릴 수 있어 여섯 번 재서 가장 붉은 때를 본다.
    let b = a, d = -999; for (let i = 0; i < 6; i++) { await wait(170); const g = grab(), di = (g[0] - a[0]) - (g[1] - a[1]); if (di > d) { d = di; b = g; } }
    sim.hz.length = 0; G.pause = false;
    return { ok, a, b, d };
  });
  A(c.ok && c.d > 12, 'a floor hazard is really drawn on the tile (fire turns it red: ' + JSON.stringify(c) + ')');
  await ev(() => DS.pitEnd('quit')); await L.sleep(1200); await ev(() => DS.ui.closeAll()); await L.sleep(900);
  c = await ev(() => ({ chip: !!document.querySelector('#cavechip:not([hidden])'), scn: !!DS.G.scn, run: !!DS.G.pitRun }));
  A(!c.chip && !c.scn, 'after the run ends the cave chip is gone from the field screen ' + JSON.stringify(c));
  // ⑤ 그림: 새 굴지기 · 주인 · 몬스터가 모두 제 그림으로 구워진다 · 예전 그림 느낌에서도 층이 열린다
  c = await ev(() => {
    const miss = [];
    Object.keys(DS.BOSSES).filter(k => /^pc_/.test(k)).forEach(k => { const B = DS.BOSSES[k]; let ok = false; try { ok = B.sz ? !!DS.bigCanvas({ type: k, fw: B.sz[0], fh: B.sz[1] }, {}) : !!DS.artCanvas(B.sprite, B.pal, {}); } catch (e) { ok = false; } if (!ok) miss.push(k); });
    ['goldSlime', 'mimic'].forEach(k => { let ok = false; try { ok = !!DS.artCanvas(k, null, {}) && !!DS.artCanvas(k, null, { pose: 'atk' }); } catch (e) {} if (!ok) miss.push(k); });
    return miss;
  });
  A(!c.length, 'every new keeper, lord and monster bakes its own picture (' + c.join(' ') + ')');
  await ev(() => DS.setLux(false)); await L.sleep(1500);
  await ev(() => { const G = DS.G; if (G.pitRun) { G.pitRun.fin = 'x'; G.pitRun = null; } G.scn = null; DS.startScenario(DS.pit(22)); }); await L.sleep(1500);
  c = await ev(() => ({ w3: !!DS.G.view.maps[0]._w3, w: DS.G.view.maps[0].width, cols: DS.G.view.mw, cave: DS.G.scn.caveN }));
  A(!c.w3 && c.w === c.cols * 32 && c.cave === '쇳물 굴', 'with the old look a cave floor still opens on the old pixel map ' + JSON.stringify(c));
  await ev(() => DS.setLux(true)); await L.sleep(1200);
  console.log('cave510 done');
};
