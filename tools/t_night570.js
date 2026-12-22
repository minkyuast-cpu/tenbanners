// 따끄쎄이버 — 5.7.0 「밤 사냥」 검사: 밤에 들판에 나온 무리는 더 아프고 더 준다 · 낮 무리, 숙적, 필드 보스, 시나리오는 그대로 · 꼬리표와 한 번의 안내
'use strict';
module.exports = async function (page, shot, L) {
  const ev = (f, a) => page.evaluate(f, a), A = (c, m) => { if (!c) throw new Error('ASSERT ' + m); console.log('  ok ' + m); };
  await L.newGame(page, { cls: 'inf', name: '김밤' }); await L.closeAll(page);
  // ① 밤인지는 놀이 시간으로만 정한다 (해가 지는 그림과 같은 식)
  let c = await ev(() => ({ on: [0, 5, 10, 45, 80, 85, 90, 135, 180 + 45].map(t => DS.isNight({ time: t })), bad: [DS.isNight(null), DS.isNight({}), DS.isNight({ time: -3 }), DS.isNight({ time: 'x' })],
    pic: [10, 45, 80].every(t => { DS.G.save.time = t; return DS.daylight(DS.G.view).night > 0.5; }) && [0, 90, 135].every(t => { DS.G.save.time = t; return DS.daylight(DS.G.view).night < 0.5; }) }));
  A(c.on.join() === 'false,false,true,true,true,false,false,false,true' && c.bad.every(x => x === false) && c.pic, 'night comes from play time only and matches the picture: ' + c.on.join(' '));
  // ② 밤 무리: 공격과 골드가 오르고 표시가 붙는다. 낮 무리, 숙적, 필드 보스는 그대로
  c = await ev(() => { const N = DS.NIGHT, mk = (t, o) => DS.fieldSpec('goblin', 30, Object.assign({ zone: 'dawn', save: { time: t } }, o || {}));
    const d = mk(100), n = mk(45), nm = mk(45, { grp: 'nm3' }), fb = mk(45, { grp: 'fb1' }), ns = DS.fieldSpec('goblin', 30, { zone: 'dawn' });
    return { atk: [d.atk, n.atk], gold: [d.gold, n.gold], hp: [d.mhp, n.mhp], mark: [d.night, n.night, nm.night, fb.night, ns.night], same: nm.atk === d.atk && fb.atk === d.atk && ns.atk === d.atk && nm.gold === d.gold, N }; });
  A(Math.abs(c.atk[1] / c.atk[0] - c.N.am) < 0.03 && Math.abs(c.gold[1] / c.gold[0] - c.N.gold) < 0.03 && c.hp[0] === c.hp[1] && c.mark.join() === ',1,,,' && c.same,
    'night packs hit ' + c.atk[0] + ' > ' + c.atk[1] + ' and pay ' + c.gold[0] + ' > ' + c.gold[1] + ' gold, with the same health; day packs, rivals, field bosses and packs without a save are unchanged');
  // ③ 전리품: 밤 무리의 처치는 더 잘 떨어뜨린다 (같은 난수로 4000번)
  c = await ev(() => { const s0 = JSON.stringify(DS.G.save), run = night => { const s = JSON.parse(s0); s.zone = 'dawn'; let seed = 7, n = 0; const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
      for (let i = 0; i < 4000; i++) { const e = { t: 'reward', exp: 40, gold: 10, L: DS.partyL(s) + 2, type: 'goblin', zone: 'dawn' }; if (night) e.night = 1; n += DS.rollDrop(s, e, rnd).length; } return n; };
    const out = [run(false), run(true)]; DS.playQ.length = 0; if (DS.G.laterQ) DS.G.laterQ.length = 0; return out; });      // 가짜 처치가 남긴 도감 알림은 걷는다 (뒤의 밤 안내 자리를 차지한다)
  A(c[0] > 100 && c[1] / c[0] > 1.12 && c[1] / c[0] < 1.45, 'night kills drop more: ' + c[0] + ' > ' + c[1] + ' drops in 4000 kills (x' + (c[1] / c[0]).toFixed(2) + ')');
  // ④ 밤의 들판에 들어선다: 무리에 표시와 「밤」 꼬리표, 처치 소식에 night, 안내는 한 번
  await ev(() => { DS.G.save.time = 40; DS.ui.closeAll(); DS.enterZone('dawn'); }); await L.sleep(2400);
  c = await ev(() => { const sim = DS.G.sim, es = sim.units.filter(u => u.side === 'enemy' && u.grp != null && !u.boss), toast = document.querySelector('#toast');
    return { n: es.length, night: es.filter(u => u.night).length, seen: DS.G.save.seen.night, toast: toast ? toast.textContent : '' }; });
  A(c.n > 5 && c.night === c.n && c.seen === 1 && /밤이다/.test(c.toast), 'entering a field at night: all ' + c.n + ' pack members are night ones, told once (「' + c.toast.slice(0, 30) + '」)');
  await shot('night_field');
  c = await ev(() => { const v = DS.G.view, g = v.g, mt = g.measureText, seen = []; g.measureText = function (t) { seen.push(String(t)); return mt.apply(g, arguments); }; try { v.drawFieldMarks(g, []); } finally { delete g.measureText; }
    const sim = DS.G.sim, w = sim.units.filter(u => u.night)[0], me = sim.cmds()[0]; sim.hurt(w, 9e9, me, {}); const re = sim.drain().filter(e => e.t === 'reward')[0];
    return { tags: seen.filter(t => /^밤 \d+단 Lv/.test(t)).length, all: seen.filter(t => /단 Lv/.test(t)).length, night: re && re.night, gold: re && re.gold }; });
  A(c.tags >= 1 && c.tags === c.all && c.night === 1 && c.gold > 0, 'pack tags read 「밤 1단 Lv…」 (' + c.tags + ' on screen) and the kill carries the night mark');
  // ⑤ 낮에 들어서면 없다 · 두 번째 밤에는 다시 알리지 않는다 · 시나리오의 적은 그대로
  await ev(() => { DS.ui.toast(''); DS.G.save.time = 130; DS.ui.closeAll(); DS.enterZone('haemil'); }); await L.sleep(900);
  await ev(() => { DS.ui.closeAll(); DS.enterZone('dawn'); }); await L.sleep(1200);
  c = await ev(() => DS.G.sim.units.filter(u => u.side === 'enemy' && u.night).length);
  A(c === 0, 'entering by day: no night packs');
  await ev(() => { DS.G.save.time = 40; DS.ui.closeAll(); DS.enterZone('haemil'); }); await L.sleep(900);
  await ev(() => { const t = document.querySelector('#toast'); if (t) t.textContent = ''; DS.ui.closeAll(); DS.enterZone('dawn'); }); await L.sleep(2400);
  c = await ev(() => ({ t: (document.querySelector('#toast') || {}).textContent || '', n: DS.G.sim.units.filter(u => u.night).length }));
  A(!/밤이다/.test(c.t) && c.n > 5, 'the second night says nothing, the packs are still night ones (' + c.n + ')');
  await ev(() => { DS.G.quiet = true; DS.G.save.time = 40; DS.startScenario(DS.scn(1)); }); await L.sleep(1200); await L.skipStory(page, 5);
  c = await ev(() => DS.G.sim.units.filter(u => u.side === 'enemy' && u.night).length);
  A(c === 0, 'scenario enemies are never night ones');
};
