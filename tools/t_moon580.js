// 따끄쎄이버 — 5.8.0 「붉은 달」 검사: 몇 밤에 한 번 뜬다 · 들판의 무리가 물든다 (보스 · 숙적은 그대로) · 잡은 수만큼 상 (되풀이 없음) · 뜨고 지는 알림과 딱지 · 저장
'use strict';
module.exports = async function (page, shot, L) {
  const ev = (f, a) => page.evaluate(f, a), A = (c, m) => { if (!c) throw new Error('ASSERT ' + m); console.log('  ok ' + m); };
  await L.newGame(page, { cls: 'inf', name: '김달' }); await L.closeAll(page);
  // ① 언제 뜨나: 셋째 밤부터 다섯 밤마다, 밤인 동안만
  let c = await ev(() => { const T = n => n * 180 + 45; return { on: [0, 1, 2, 3, 4, 7, 8, 9, 13].map(n => DS.isBlood({ time: T(n) })), day: DS.isBlood({ time: 3 * 180 + 120 }), bad: [DS.isBlood(null), DS.isBlood({ time: -1 }), DS.isBlood({ time: 'x' })] }; });
  A(c.on.join() === 'false,false,false,true,false,false,true,false,true' && !c.day && c.bad.every(x => x === false), 'the red moon rises on night 3 and every fifth night after, only while it is night');
  // ② 상: 8 · 16 · 26마리. 한 달에 한 번씩, 모집권은 처음 한 번만. 저장을 거쳐도 그대로
  c = await ev(() => { const T = n => n * 180 + 45, s = JSON.parse(JSON.stringify(DS.G.save)); s.time = T(3); const g0 = s.gold, t0 = s.tickets || 0, p0 = (s.items && s.items.prot) || 0, steps = [];
    for (let i = 0; i < 30; i++) { const h = DS.moonKill(s); if (h.step >= 0) steps.push([h.k, h.step, h.gold, h.prot, h.tk]); }
    const one = { gold: s.gold - g0, tk: (s.tickets || 0) - t0, prot: s.items.prot - p0, moon: JSON.stringify(s.moon), pay: [DS.moonGold(s, 0), DS.moonGold(s, 1)] };
    const r = JSON.parse(JSON.stringify(s)); DS.fixSave(r); const kept = JSON.stringify(r.moon) === JSON.stringify(s.moon);
    s.time = T(8); let again = 0; for (let i = 0; i < 30; i++) { const h = DS.moonKill(s); if (h.step >= 0) again += h.tk; }
    const junk = { moon: { n: 'x', k: -5, r: 99, best: 1e9, tk: 'y' } }; DS.moonFix(junk); const arr = { moon: [1] }; DS.moonFix(arr);
    return { steps, one, kept, again, n2: s.moon.n, tk2: (s.tickets || 0) - t0, best: s.moon.best, off: DS.moonKill({ time: 100 }), junk: JSON.stringify(junk.moon), arr: 'moon' in arr }; });
  A(c.steps.map(x => x[0]).join() === '8,16,26' && c.one.gold === c.one.pay[0] + c.one.pay[1] && c.one.tk === 1 && c.one.prot === 1 && c.kept, 'rewards at 8, 16 and 26 kills: ' + c.one.pay.join(' + ') + ' gold, then a charm and (the first time only) a ticket; the record survives a save');
  A(c.again === 0 && c.n2 === 8 && c.tk2 === 1 && c.best === 30 && c.off === null && c.junk === '{"n":0,"k":0,"r":0,"best":0,"tk":1,"w":0,"wolves":0}' && !c.arr, 'the next red moon starts a new count without a second ticket; nothing counts outside a red moon; junk records are repaired');
  // ③ 붉은 달 무리: 공격 +30%, 골드 2배, 체력은 같다
  c = await ev(() => { const mk = t => DS.fieldSpec('goblin', 30, { zone: 'dawn', save: { time: t } }), d = mk(100), b = mk(3 * 180 + 45), fb = DS.fieldSpec('goblin', 30, { zone: 'dawn', save: { time: 3 * 180 + 45 }, grp: 'fb1' });
    return { atk: [d.atk, b.atk], gold: [d.gold, b.gold], hp: d.mhp === b.mhp, mark: [b.blood, b.night, fb.blood], M: DS.MOON }; });
  A(Math.abs(c.atk[1] / c.atk[0] - c.M.am) < 0.03 && c.gold[1] === c.gold[0] * c.M.gold && c.hp && c.mark.join() === '1,1,', 'red moon packs hit ' + c.atk.join(' > ') + ' and pay ' + c.gold.join(' > ') + ' gold with the same health; field bosses are untouched');
  // ④ 들판에서 달이 뜬다: 큰 띠, 딱지, 이미 나와 있던 무리가 물든다, 처치가 세어진다
  await ev(() => { DS.G.save.time = 100; DS.ui.closeAll(); DS.enterZone('dawn'); }); await L.sleep(1800); await L.closeAll(page);
  c = await ev(() => DS.G.sim.units.filter(u => u.night || u.blood).length);
  A(c === 0, 'by day nothing is marked');
  await ev(() => { DS.G.save.time = 3 * 180 + 12; }); await L.sleep(1200);
  c = await ev(() => { const sim = DS.G.sim, es = sim.units.filter(u => u.side === 'enemy' && !u.dead), ban = document.querySelector('#nmban'), chip = document.querySelector('#moonchip');
    return { blood: es.filter(u => u.blood).length, plain: es.filter(u => !u.blood).map(u => u.role + (u.elite != null || u.eliteCrew != null ? 'E' : '') + (u.gp ? 'G' : '')), ban: ban ? ban.innerText.replace(/\s+/g, ' ') : '', chip: chip && !chip.hidden ? chip.innerText.replace(/\s+/g, ' ') : '',
      fit: chip ? (r => r.left >= 0 && r.right <= innerWidth)(chip.getBoundingClientRect()) : false }; });
  A(c.blood > 20 && c.plain.every(x => /boss|E|G/.test(x)) && /붉은 달이 떴다/.test(c.ban) && /붉은 달 사냥 0 \/ 8 \d:\d\d/.test(c.chip) && c.fit, 'the moon rises in the field: a band, a chip (「' + c.chip + '」) and ' + c.blood + ' packs turn red (bosses and elites stay)');
  await shot('rise');
  c = await ev(() => { const sim = DS.G.sim, me = sim.cmds()[0], g0 = DS.G.save.gold; const v = DS.G.view, g = v.g, mt = g.measureText, seen = []; g.measureText = function (t) { seen.push(String(t)); return mt.apply(g, arguments); }; try { v.drawFieldMarks(g, []); } finally { delete g.measureText; }
    sim.units.filter(u => u.blood && !u.dead).slice(0, 8).forEach(u => sim.hurt(u, 9e9, me, {})); return { g0, tags: seen.filter(t => /^붉은 달 \d+단 Lv/.test(t)).length }; });
  await L.sleep(1000);
  const g1 = await ev(() => ({ moon: DS.G.save.moon, gold: DS.G.save.gold, pay: DS.moonGold(DS.G.save, 0), ban: (document.querySelector('#nmban') || {}).innerText || '', chip: document.querySelector('#moonchip').innerText.replace(/\s+/g, ' ') }));
  A(c.tags >= 1 && g1.moon.k === 8 && g1.moon.r === 1 && g1.gold - c.g0 >= g1.pay && /사냥 8마리/.test(g1.ban) && /사냥 8 \/ 16/.test(g1.chip), 'eight kills: tags read 「붉은 달 …」, the count is saved, the first reward (' + g1.pay + ' gold) arrives with a band, the chip moves on (「' + g1.chip + '」)');
  await shot('step');
  // ⑤ 달이 진다: 알림과 함께 딱지가 사라진다. 물든 무리는 그대로, 더는 세지 않는다
  await ev(() => { DS.ui.closeAll(); DS.G.save.time = 3 * 180 + 85; }); await L.sleep(1200);
  c = await ev(() => { const sim = DS.G.sim, me = sim.cmds()[0], k0 = DS.G.save.moon.k, w = sim.units.filter(u => u.blood && !u.dead)[0]; if (w) sim.hurt(w, 9e9, me, {});
    return { ban: (document.querySelector('#nmban') || {}).innerText || '', hidden: document.querySelector('#moonchip').hidden, left: !!w, k0 }; });
  await L.sleep(500);
  const k1 = await ev(() => DS.G.save.moon.k);
  A(/붉은 달이 졌다/.test(c.ban) && /사냥 8마리/.test(c.ban) && c.hidden && c.left && k1 === c.k0, 'the moon sets: a band with the tally, the chip goes, leftover red packs no longer count');
  // ⑥ 시나리오 안에서는 띠도 딱지도 없다
  await ev(() => { DS.ui.closeAll(); DS.G.quiet = true; DS.G.save.time = 100; DS.startScenario(DS.scn(1)); }); await L.sleep(1200); await L.skipStory(page, 5);
  await ev(() => { const b = document.querySelector('#nmban'); if (b) { b.className = ''; b.innerHTML = ''; } DS.G.save.time = 8 * 180 + 12; }); await L.sleep(1000);
  c = await ev(() => ({ ban: (document.querySelector('#nmban') || {}).innerText || '', hidden: document.querySelector('#moonchip').hidden, blood: DS.G.sim.units.filter(u => u.blood).length }));
  A(!/붉은 달/.test(c.ban) && c.hidden && c.blood === 0, 'inside a scenario: no band, no chip, no red packs');
};
