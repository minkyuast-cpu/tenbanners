// 5.43.0 방의 흔적: 긴 던전의 방 구석에 놓는 소품 (roomprops.js). 그림뿐이어야 한다.
const L = require('./lib.js');
module.exports = async (page, shot) => {
  let fail = 0; const A = (c, m) => { console.log((c ? '  ok ' : '  FAIL ') + m); if (!c) fail++; };
  const ev = (f, a) => page.evaluate(f, a);
  await L.newGame(page, { cls: 'inf' }); await L.closeAll(page);
  const r = await ev(() => {
    const out = { total: 0, bad: [], zero: [], same: true, unitsSame: true, short: [] }, P = DS.ROOM_PROPS;
    const sig = b => JSON.stringify(b.units.map(u => [u.type || u.kind || u.name, u.x, u.y, u.group || '']));
    for (let id = 1; id <= DS.SCENARIOS.length; id++) {      // 5.56.1: 이야기의 모든 판 (30 · 31번이 늘었다)
      const sc = DS.scn(id), b = DS.buildScenario(sc, 3, 'inf'), d = b.decor || [], W = b.map[0].length;
      if (b.h !== 36) { if (d.length) out.short.push(id); continue; }
      out.total += d.length; if (!d.length) out.zero.push(id);
      const kinds = (DS.ROOM_THEME[sc.theme] || []).map(k => 'rp_' + k), names = d.map(p => p.sprite);
      if (!kinds.length) out.bad.push(id + ' theme ' + sc.theme + ' has no list');
      if (names.length !== new Set(names).size) out.bad.push(id + ' same prop twice');
      d.forEach(p => {
        if (P.indexOf(p.sprite) < 0) out.bad.push(id + ' sprite ' + p.sprite);
        if (kinds.indexOf(p.sprite) < 0) out.bad.push(id + ' ' + p.sprite + ' does not belong to ' + sc.theme);
        if (!p.still) out.bad.push(id + ' not still');
        if (Math.abs(p.x - (W - 1) / 2) < 3) out.bad.push(id + ' on the middle road ' + p.x);
        if (DS.ROOM_GROUND.indexOf(b.map[p.y][p.x]) < 0) out.bad.push(id + ' not on bare ground ' + b.map[p.y][p.x]);
        if (b.units.some(u => Math.abs(u.x - p.x) <= 1 && Math.abs(u.y - p.y) <= 1)) out.bad.push(id + ' next to a unit');
        if (b.start && Math.abs(b.start.x - p.x) <= 1 && Math.abs(b.start.y - p.y) <= 1) out.bad.push(id + ' on the start');
      });
      if (d.length > b.posts.length - 1) out.bad.push(id + ' more props than rooms');
      const b2 = DS.buildScenario(sc, 3, 'inf'); if (JSON.stringify(b2.decor) !== JSON.stringify(d)) out.same = false;
      const f0 = DS.scnProps; DS.scnProps = null; const b3 = DS.buildScenario(sc, 3, 'inf'); DS.scnProps = f0;
      if (sig(b3) !== sig(b) || b3.map.join('') !== b.map.join('')) out.unitsSame = false;
    }
    return out;
  });
  A(r.total >= 40, 'the long scenarios carry room props (' + r.total + ' in all, none in ' + JSON.stringify(r.zero) + ')');
  A(!r.bad.length, 'each prop suits its land, none twice in one map, on bare ground by a wall, away from the road, the enemies and the start ' + JSON.stringify(r.bad.slice(0, 4)));
  A(r.same, 'the same scenario always gets the same props');
  A(r.unitsSame, 'the map and every enemy stand exactly where they stood without the props');
  A(!r.short.length, 'short maps (the 20 row ones) get none ' + JSON.stringify(r.short));
  // 5.51.0: 땅마다 다른 흔적. 표의 이름은 모두 그림이 있고, 그림은 모두 어느 땅에선가 쓰인다
  const th = await ev(() => { const P = DS.ROOM_PROPS, T = DS.ROOM_THEME, used = {}, bad = []; Object.keys(T).forEach(k => { if (T[k].length < 4) bad.push(k + ' short'); T[k].forEach(n => { used['rp_' + n] = 1; if (P.indexOf('rp_' + n) < 0) bad.push(k + ' ' + n); }); });
    const art = P.filter(n => { const cv = DS.spriteCanvas(n, null, { hd: 1 }); return !(cv && cv.width > 0 && cv.art); });
    const seen = {}; for (let id = 1; id <= DS.SCENARIOS.length; id++) (DS.buildScenario(DS.scn(id), 3, 'inf').decor || []).forEach(p => { seen[p.sprite] = 1; });
    return { n: P.length, bad, unused: P.filter(n => !used[n]), art, seen: Object.keys(seen).length, snow: (DS.buildScenario(DS.scn(21), 3, 'inf').decor || []).map(p => p.sprite), themes: [...new Set(DS.SCENARIOS.map(sc => sc.theme))].filter(k => !T[k]) }; });
  A(th.n === 12 && !th.bad.length && !th.unused.length && !th.art.length && !th.themes.length, 'twelve props, each drawn and each listed for some land; every land in the story has a list ' + JSON.stringify([th.bad, th.unused, th.art, th.themes]));
  A(th.seen >= 11 && th.snow.indexOf('rp_icetent') >= 0 && th.snow.indexOf('rp_boat') < 0, 'the story maps show ' + th.seen + ' of them (the snow map has the frozen tent, not the boat)');

  const g = await ev(async () => {
    const s = DS.G.save; for (let id = 1; id <= 6; id++) DS.applyClear(s, DS.scn(id)); DS.G.quiet = true; DS.ui.closeAll(); s.opt.hunt = false;
    DS.startScenario(DS.scn(7)); const sim = DS.G.sim, V = DS.G.view; sim.hunt = false;
    const d = V.decor.slice(), n = sim.units.length;
    const onUnit = d.some(p => sim.units.some(u => u.x === p.x && u.y === p.y));
    const art = d.every(p => { const cv = DS.spriteCanvas(p.sprite, null, { flip: p.flip, hd: 1 }); return cv && cv.width > 0 && !!cv.art; });
    const h = sim.units.find(u => u.side === 'ally'); h.mhp = h.hp = 99999;
    return { n: d.length, units: n, onUnit, art, first: d[0], hx: h.x, hy: h.y };
  });
  A(g.n >= 2 && g.art, 'the battle screen holds the props as drawn pictures (' + g.n + ')');
  A(!g.onUnit, 'no fighter starts on a prop');
  // 소품 자리로 걸어 들어갈 수 있다 (길을 막지 않는다)
  const walk = await ev(async (p) => {
    const sim = DS.G.sim, h = sim.units.find(u => u.side === 'ally');
    const free = !sim.blocked || !sim.blocked(p.x, p.y);
    const pass = typeof sim.passable === 'function' ? sim.passable(p.x, p.y) : null;
    return { free, pass, occ: sim.units.filter(u => u.x === p.x && u.y === p.y).length };
  }, g.first);
  A(walk.free && walk.pass !== false && walk.occ === 0, 'a prop tile stays open ground for the fight ' + JSON.stringify(walk));
  await ev((p) => { const sim = DS.G.sim, V = DS.G.view, h = sim.units.find(u => u.side === 'ally'); if (sim.unplace) sim.unplace(h); h.x = p.x + (p.x > 6 ? -1 : 1); h.y = p.y + 1; if (sim.place) sim.place(h); V.snap = true; }, g.first);
  await L.sleep(1500); await shot('room_prop');
  const still = await ev(() => { const V = DS.G.view; return { err: (window.__errs || []).length, n: V.decor.length }; });
  A(still.n === g.n, 'the props stay through the fight');

  // 옛 그림 설정: 소품을 놓지 않고, 싸우다 바꿔도 멈추지 않는다
  const px = await ev(async () => {
    let err = ''; const V = DS.G.view;
    try { DS.setArt('pixel'); await new Promise(r => setTimeout(r, 700)); DS.setArt('toon'); await new Promise(r => setTimeout(r, 500)); } catch (e) { err = String(e); }
    DS.G.sim.result = DS.G.sim.result || null;
    DS.setArt('pixel'); DS.ui.closeAll(); DS.startScenario(DS.scn(7)); const n = DS.G.view.decor.length; DS.setArt('new');
    return { err, n };
  });
  A(!px.err, 'changing the art setting in the middle of a fight does not break the screen ' + px.err);
  A(px.n === 0, 'with the old pixel art the props are left out (' + px.n + ')');
  console.log(fail ? 'FAIL t_roomprops ' + fail : 'PASS t_roomprops');
  if (fail) throw new Error('t_roomprops ' + fail);
};
