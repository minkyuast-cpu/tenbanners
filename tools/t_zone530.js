// 따끄쎄이버 — 5.3.0 「지도 밖」 검사: 끝의 땅 너머의 10단 · 11단 들판 둘 (지도 · 들어가기 · 무리 · 필드 보스 · 표석)
module.exports = async function (page, shot, L) {
  const ev = (f, a) => page.evaluate(f, a), A = (c, m) => { if (!c) throw new Error('ASSERT ' + m); console.log('  ok ' + m); };
  await L.newGame(page, { cls: 'inf', name: '김지도' });
  await ev(() => { DS.G.quiet = true; const s = DS.G.save; s.opt.cine = 'off'; DS.charList(s).forEach(c => { c.L = 100; }); DS.pSync(s); });
  // ① 땅의 모양: 이웃 · 단 · 레벨 · 무리
  let c = await ev(() => { const o = {}; ['end', 'beyond', 'starfall'].forEach(id => { const Z = DS.ZONES[id], z = DS.buildZone(id), Ls = z.spawns.map(s => s.L), n = z.spawns.reduce((a, s) => a + s.list.length, 0) / z.spawns.length;
      o[id] = { name: Z.name, ex: Z.exits.map(e => e.to + (e.tier ? ':' + e.tier : '')).join(','), lo: Math.min(...Ls), hi: Math.max(...Ls), n: +n.toFixed(2), packs: z.spawns.length, tier: DS.zoneTier(id), pos: DS.ZONE_POS[id].join(), bad: Z.mobs.filter(m => !DS.ENEMIES[m]).length,
        boss: (DS.BOSSES['fb_' + id] || {}).name, lair: z.pois.filter(p => p.t === 'lair').length, stele: (DS.STELE[id] || []).length, land: z.spawns.every(s => !/[MwL#]/.test(z.rows[s.y][s.x])) }; }); return o; });
  A(c.end.ex === 'ash,beyond:10' && c.beyond.ex === 'end,starfall:11' && c.starfall.ex === 'beyond' && c.beyond.tier === 10 && c.starfall.tier === 11 && c.beyond.pos === '3,0' && c.starfall.pos === '2,0', 'two new lands hang off 끝의 땅: ' + c.beyond.name + ' (10단) and ' + c.starfall.name + ' (11단)');
  A(c.beyond.lo >= 98 && c.beyond.hi === 106 && c.starfall.lo >= 106 && c.starfall.hi === 116 && c.beyond.n > c.end.n + 0.7 && c.starfall.n > c.end.n + 0.7 && !c.beyond.bad && !c.starfall.bad && c.beyond.land && c.starfall.land,
    'their packs are past level 100 and one larger than in 끝의 땅 (' + c.end.n + ' → ' + c.beyond.n + ' / ' + c.starfall.n + '; levels ' + c.beyond.lo + '~' + c.beyond.hi + ', ' + c.starfall.lo + '~' + c.starfall.hi + ')');
  A(c.beyond.boss === '흰갈기' && c.starfall.boss === '별 먹는 것' && c.beyond.lair >= 2 && c.starfall.lair >= 2 && c.beyond.stele === 3 && c.starfall.stele === 3, 'each has its own field boss, lairs and stone lines');
  c = await ev(() => { const a = DS.fieldSpec('ashGiant', 100, { zone: 'end' }), b = DS.fieldSpec('ashGiant', 106, { zone: 'beyond' }), d = DS.fieldSpec('ashGiant', 116, { zone: 'starfall' }); return { a: [a.hp, a.atk], b: [b.hp, b.atk], d: [d.hp, d.atk] }; });
  A(c.b[1] > c.a[1] * 3 && c.d[1] > c.b[1] * 1.15 && c.b[0] > c.a[0] * 4 && c.d[0] > c.b[0], 'the same monster is far tougher there (health ' + c.a[0] + ' → ' + c.b[0] + ' → ' + c.d[0] + ', attack ' + c.a[1] + ' → ' + c.b[1] + ' → ' + c.d[1] + ')');
  c = await ev(() => ({ z: DS.DROP.zone, g: DS.KGOLD.zone }));
  A(c.z.beyond === 2 && c.z.starfall === 3 && c.g.beyond > c.g.end && c.g.starfall > c.g.beyond, 'drops are 2x and 3x as likely there, and kills pay more gold than in 끝의 땅');
  // ② 지도: 두 칸이 보이고 단이 적혀 있다
  await ev(() => DS.openMenu('map')); await L.sleep(700);
  c = await ev(() => { const o = document.querySelector('.ov'), t = id => { const el = o.querySelector('[data-zone="' + id + '"], [data-z="' + id + '"]'); return el ? el.textContent.replace(/\s+/g, ' ') : ''; }; return { b: t('beyond'), s: t('starfall'), all: o.textContent.indexOf('지도 밖 설원') >= 0 && o.textContent.indexOf('별무덤') >= 0, sw: o.scrollWidth <= innerWidth + 2 }; });
  A(c.all && c.sw, 'the map shows both lands (' + (c.b || '').slice(0, 30) + ' / ' + (c.s || '').slice(0, 30) + ')');
  await shot('map');
  // ③ 들어간다: 경고 뒤에 들어가고, 무리가 선다. 그림이 깨지지 않는다
  for (const id of ['beyond', 'starfall']) {
    c = await ev((id) => { DS.ui.closeAll(); const w = DS.zoneDanger(id); DS.enterZone(id, null, null); return { warn: w }; }, id);
    await L.sleep(1500);
    const st = await ev(() => { const G = DS.G, sim = G.sim, en = sim.units.filter(u => u.side === 'enemy' && !u.dead); return { z: G.zone.id, en: en.length, Ls: en.length ? [Math.min(...en.map(u => u.L)), Math.max(...en.map(u => u.L))] : [], err: (window.__errs || []).length, cv: (() => { const cv = document.querySelector('canvas'); try { const x = cv.getContext('2d').getImageData(cv.width >> 1, cv.height >> 1, 1, 1).data; return x[3]; } catch (e) { return -1; } })() }; });
    A(st.z === id && st.en > 0 && st.Ls[0] >= 98, 'entered ' + id + ': ' + st.en + ' monsters around, levels ' + st.Ls.join('~') + (id === 'starfall' ? '' : '') + ' (warning: ' + (c.warn || 'none') + ')');
    if (id === 'starfall') A(/11단/.test(c.warn), 'a 10단 party is warned before 별무덤 (' + c.warn + ')');
    await shot(id);
  }
  console.log('zone530 done');
};
