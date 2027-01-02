// 따끄쎄이버 — 5.3.0 「지도 밖」 검사: 한빛탑 가는 길 너머의 10단 · 11단 들판 둘 (지도 · 들어가기 · 무리 · 필드 보스 · 표석)
module.exports = async function (page, shot, L) {
  const ev = (f, a) => page.evaluate(f, a), A = (c, m) => { if (!c) throw new Error('ASSERT ' + m); console.log('  ok ' + m); };
  await L.newGame(page, { cls: 'inf', name: '김지도' });
  await ev(() => { DS.G.quiet = true; const s = DS.G.save; s.opt.cine = 'off'; DS.charList(s).forEach(c => { c.L = 100; }); DS.pSync(s); });
  // ① 땅의 모양: 이웃 · 단 · 레벨 · 무리
  let c = await ev(() => { const o = {}; ['end', 'beyond', 'starfall'].forEach(id => { const Z = DS.ZONES[id], z = DS.buildZone(id), Ls = z.spawns.map(s => s.L), n = z.spawns.reduce((a, s) => a + s.list.length, 0) / z.spawns.length;
      o[id] = { name: Z.name, ex: Z.exits.map(e => e.to + (e.tier ? ':' + e.tier : '')).join(','), lo: Math.min(...Ls), hi: Math.max(...Ls), n: +n.toFixed(2), packs: z.spawns.length, tier: DS.zoneTier(id), pos: DS.ZONE_POS[id].join(), bad: Z.mobs.filter(m => !DS.ENEMIES[m]).length,
        boss: (DS.BOSSES['fb_' + id] || {}).name, lair: z.pois.filter(p => p.t === 'lair').length, stele: (DS.STELE[id] || []).length, land: z.spawns.every(s => !/[MwL#]/.test(z.rows[s.y][s.x])) }; }); return o; });
  A(c.end.ex === 'ash,beyond:10' && c.beyond.ex === 'end,starfall:11' && c.starfall.ex === 'beyond' && c.beyond.tier === 10 && c.starfall.tier === 11 && c.beyond.pos === '3,0' && c.starfall.pos === '2,0', 'two new lands hang off 한빛탑 가는 길: ' + c.beyond.name + ' (10단) and ' + c.starfall.name + ' (11단)');
  A(c.beyond.lo >= 98 && c.beyond.hi === 106 && c.starfall.lo >= 106 && c.starfall.hi === 116 && c.beyond.n > c.end.n + 0.7 && c.starfall.n > c.end.n + 0.7 && !c.beyond.bad && !c.starfall.bad && c.beyond.land && c.starfall.land,
    'their packs are past level 100 and one larger than in 한빛탑 가는 길 (' + c.end.n + ' → ' + c.beyond.n + ' / ' + c.starfall.n + '; levels ' + c.beyond.lo + '~' + c.beyond.hi + ', ' + c.starfall.lo + '~' + c.starfall.hi + ')');
  A(c.beyond.boss === '흰갈기' && c.starfall.boss === '별 먹는 것' && c.beyond.lair >= 2 && c.starfall.lair >= 2 && c.beyond.stele === 3 && c.starfall.stele === 3, 'each has its own field boss, lairs and stone lines');
  c = await ev(() => { const a = DS.fieldSpec('ashGiant', 100, { zone: 'end' }), b = DS.fieldSpec('ashGiant', 106, { zone: 'beyond' }), d = DS.fieldSpec('ashGiant', 116, { zone: 'starfall' }); return { a: [a.hp, a.atk], b: [b.hp, b.atk], d: [d.hp, d.atk] }; });
  A(c.b[1] > c.a[1] * 3 && c.d[1] > c.b[1] * 1.15 && c.b[0] > c.a[0] * 4 && c.d[0] > c.b[0], 'the same monster is far tougher there (health ' + c.a[0] + ' → ' + c.b[0] + ' → ' + c.d[0] + ', attack ' + c.a[1] + ' → ' + c.b[1] + ' → ' + c.d[1] + ')');
  c = await ev(() => ({ z: DS.DROP.zone, g: DS.KGOLD.zone }));
  A(c.z.beyond === 2 && c.z.starfall === 3 && c.g.beyond > c.g.end && c.g.starfall > c.g.beyond, 'drops are 2x and 3x as likely there, and kills pay more gold than in 한빛탑 가는 길');
  // ② 지도: 두 칸이 보이고 단이 적혀 있다
  await ev(() => DS.openMenu('map')); await L.sleep(700);
  c = await ev(() => { const o = document.querySelector('.ov'), t = id => { const el = o.querySelector('[data-zone="' + id + '"], [data-z="' + id + '"]'); return el ? el.textContent.replace(/\s+/g, ' ') : ''; }; return { b: t('beyond'), s: t('starfall'), all: o.textContent.indexOf('식장산 눈길') >= 0 && o.textContent.indexOf('십만대산') >= 0, sw: o.scrollWidth <= innerWidth + 2 }; });
  A(c.all && c.sw, 'the map shows both lands (' + (c.b || '').slice(0, 30) + ' / ' + (c.s || '').slice(0, 30) + ')');
  await shot('map');
  // ③ 들어간다: 경고 뒤에 들어가고, 무리가 선다. 그림이 깨지지 않는다
  for (const id of ['beyond', 'starfall']) {
    c = await ev((id) => { DS.ui.closeAll(); const w = DS.zoneDanger(id); DS.enterZone(id, null, null); return { warn: w }; }, id);
    await L.sleep(1500);
    const st = await ev(() => { const G = DS.G, sim = G.sim, en = sim.units.filter(u => u.side === 'enemy' && !u.dead); return { z: G.zone.id, en: en.length, Ls: en.length ? [Math.min(...en.map(u => u.L)), Math.max(...en.map(u => u.L))] : [], err: (window.__errs || []).length, cv: (() => { const cv = document.querySelector('canvas'); try { const x = cv.getContext('2d').getImageData(cv.width >> 1, cv.height >> 1, 1, 1).data; return x[3]; } catch (e) { return -1; } })() }; });
    A(st.z === id && st.en > 0 && st.Ls[0] >= 98, 'entered ' + id + ': ' + st.en + ' monsters around, levels ' + st.Ls.join('~') + (id === 'starfall' ? '' : '') + ' (warning: ' + (c.warn || 'none') + ')');
    if (id === 'starfall') A(/11단/.test(c.warn), 'a 10단 party is warned before 십만대산 (' + c.warn + ')');
    await shot(id);
  }
  // ④ 마을은 해밀 하나: 도담 · 가온이 없다. 그 마을의 물건은 때가 되면 해밀에 들어온다. 그 마을에 서 있던 저장은 해밀에서 깬다
  c = await ev(() => { const s = DS.G.save, towns = Object.keys(DS.ZONES).filter(z => DS.ZONES[z].town), bad = []; Object.keys(DS.ZONES).forEach(z => (DS.ZONES[z].exits || []).forEach(e => { if (!DS.ZONES[e.to]) bad.push(z + '→' + e.to); }));
    const v0 = s.visited, c0 = s.cleared; s.visited = { haemil: 1 }; s.cleared = {}; DS.charList(s).forEach(x => { x.L = 5; }); DS.pSync(s);
    const a = DS.itemKeys(s, 'haemil'); s.visited.stone = 1; const b = DS.itemKeys(s, 'haemil'); DS.charList(s).forEach(x => { x.L = 60; }); DS.pSync(s); const d = DS.itemKeys(s, 'haemil');
    const raw = JSON.parse(JSON.stringify(s)); raw.zone = 'gaon'; raw.town = 'gaon'; raw.pos = { x: 3, y: 3 }; const f = DS.fixSave(raw);
    s.visited = v0; s.cleared = c0; DS.charList(s).forEach(x => { x.L = 100; }); DS.pSync(s);
    return { towns, bad, pos: Object.keys(DS.ZONE_POS).filter(z => !DS.ZONES[z]), a: a.length, b: b.length, d: d.length, open: ['smoke','horn'].every(k => !a.includes(k) && b.includes(k) && d.includes(k)), clean: a.concat(b,d).every(k => !DS.RETIRED_ITEMS[k]), fz: f.zone, ft: f.town, fp: f.pos }; });
  A(c.towns.join() === 'haemil' && !c.bad.length && !c.pos.length, 'one town is left (해밀); no road or map cell points at a town that is gone');
  A(c.a === 3 && c.b === 5 && c.d === 5 && c.open && c.clean, 'smoke and horn unlock in 해밀 and retired wares never return');
  A(c.fz === 'haemil' && c.ft === 'haemil' && !c.fp, 'a save that stood in 가온 wakes up in 해밀');
  // ④-1 해밀에 전설의 전당 건물이 섰다: 이름표가 붙고, 문 앞에서 누르면 전당이 열린다
  await ev(() => { DS.ui.closeAll(); DS.enterZone('haemil', null, { x: 7, y: 12 }); }); await L.sleep(1600); await L.closeAll(page);
  c = await ev(() => { const z = DS.G.zone, p = z.pois.filter(q => q.t === 'shop' && q.kind === 'hall')[0], houses = z.pois.filter(q => q.t === 'shop' && q.kind === 'house').length; return { shrine: z.pois.filter(q => q.t === 'shop' && q.kind === 'shrine' && q.label === '전설의 성소').length, plaza:z.pois.filter(q=>q.t==='shop' && q.kind==='arena' && q.x===p.x && q.y<p.y && q.label==='중앙광장').length, has: !!p, label: p && p.label, x: p && p.x, y: p && p.y, houses, miss: DS.w3Miss ? DS.w3Miss({ rows: z.rows, theme: z.theme, seed: z.seed, pois: z.pois }) : [] }; });
  A(c.has && c.label === '전설의 전당' && c.houses === 0 && c.shrine === 1 && c.plaza === 1 && !c.miss.length, 'the town has a hall building with its name on it (door at ' + c.x + ',' + c.y + '), drawn with real art');
  await L.sleep(500); await shot('town');
  await ev(() => DS.openShop('hall')); await L.sleep(500);
  A(await ev(() => !!document.querySelector('#app .ov.hallov')), 'its door opens the hall');
  await ev(() => DS.ui.closeAll());
  // ⑤ 갱도: 층마다 같은 비율로 세진다 · 옛 기록은 같은 세기의 새 층으로
  c = await ev(() => { const k = f => DS.pit(f).diff, o = { pitV: 2, pitBest: 80, lootPit: 80 }, n = { pitV: 2, pitBest: 0 }; DS.pitFix(o); const first = o.pitBest; DS.pitFix(o); DS.pitFix(n);
    return { r30: k(31) / k(30), r60: k(61) / k(60), r200: k(201) / k(200), r10: k(11) / k(10), grow: [1, 10, 20, 30, 40, 60].map(f => +k(f).toFixed(2)), map: [10, 30, 50, 80].map(f => DS.pitOldToNew(f)), first, again: o.pitBest, old: o.pitOld, loot: o.lootPit, n: n.pitBest, nOld: n.pitOld, lvl: [DS.pitL(10), DS.pitL(30), DS.pitL(60)] }; });
  A(Math.abs(c.r60 - 1.05) < 1e-6 && Math.abs(c.r200 - 1.05) < 1e-6 && Math.abs(c.r30 - 1.05) < 0.01 && c.r10 > 1.004 && c.grow.every((v, i) => !i || v > c.grow[i - 1]), 'past floor 30 every floor is 5% stronger than the one above, however deep (60→61 x' + c.r60.toFixed(3) + ', 200→201 x' + c.r200.toFixed(3) + '); strength by floor ' + c.grow.join(' '));
  A(c.map[0] <= 10 && c.map[1] < 30 && c.map[2] < 50 && c.map[3] < 80 && c.map.every((v, i) => !i || v > c.map[i - 1]) && c.first === c.map[3] && c.again === c.first && c.old === 80 && c.loot === 80 && c.n === 0 && c.nOld == null,
    'a record under the old rule moves to the floor of the same strength, once (80 → ' + c.first + '), and the old number is kept');
  await ev(() => { const s = DS.G.save; s.pitBest = 44; s.pitOld = 80; DS.ui.closeAll(); DS.enterZone('stone'); }); await L.sleep(900);
  await ev(() => { DS.ui.closeAll(); DS.openPit(null); }); await L.sleep(500);
  c = await ev(() => { const o = document.querySelector('.ov .pitw'); return o ? o.textContent.replace(/\s+/g, ' ') : ''; });
  A(/예전 기록/.test(c) && /80층/.test(c) && /44층/.test(c), 'the pit window still shows the old number next to the new one');
  await shot('pit');
  console.log('zone530 done');
};
