// 11단의 다섯 기술. 실제 초월 뒤 등록한 기록과, 같은 옛 기록을 읽는 결투 양쪽을 검사한다.
'use strict';
module.exports = async function (page, shot, L) {
  await L.newGame(page, { cls: 'inf', hero: 'jeanne' });
  await L.closeAll(page);
  const result = await page.evaluate(() => {
    const D = DS, s = JSON.parse(JSON.stringify(D.G.save)), errors = D.skfx.stat.err;
    D.houseOpenN(s, 9); D.mercTidy(s);
    for (const c of D.charList(s)) {
      const b = c.id === s.hero ? c.ps : D.bearer(s, c);
      if (b) { b.L = 100; b.exp = 0; b.fz = 1; }
    }
    D.mercTidy(s); D.pSync(s);
    const cs = D.ascCands(s), leader = cs.find(c => c.role === 'hero'), group = [leader];
    for (const c of cs) if (!group.some(x => x.cls === c.cls) && group.length < 3) group.push(c);
    if (!D.ascend(s, group.map(c => c.key))) throw Error('초월');
    D.mercTidy(s); D.pSync(s);
    const hero = s.chars[s.hero], snap = D.hallSnap(s, 'h'), row = D.hallChampRow('self', snap);
    if (!row || row.ult !== D.ASC[hero.tk].ul || row.skills.filter(k => k.startsWith('xu_')).length !== 3) throw Error('전당 등록');
    for (const change of [{ L: 100 }, { tk: 'bad' }, { cls: Object.keys(D.CLASSES).find(k => !snap.tk.split('+').includes(k) && D.RISE_OF[k]) }]) {
      const r = D.hallChampRow('low', { ...snap, ...change, ul: row.ult });
      if (r && (r.tk || r.ult === row.ult)) throw Error('잘못된 초월 기록');
    }
    // 옛 전당의 ul은 직업 필살기, sk에는 무기 기술이 남을 수 있다. 장비에서 한 칸만 복원한다.
    for (const rare of [false, true]) {
      const copy = JSON.parse(JSON.stringify(s)), h = copy.chars[copy.hero], blade = D.asura;
      const id = rare ? blade.trueId : blade.id, sk = rare ? blade.trueSid : blade.sid;
      if (!blade.grant(copy, rare) || !D.equip(copy, h, id)) throw Error('보상 검 장착');
      const before = D.hallSnap(copy, 'h'), record = { ...before, ul: row.ult, sk: before.sk + ',' + sk };
      for (const spec of [D.arenaSpec(copy, 'h'), D.hallSpec(D.hallChampRow('prev', record), 'x:a'),
                          D.hallSpec(D.hallLive.row(record, 'peer'), 'x:b')]) {
        if (spec.ult !== sk || spec.skills.includes(sk) ||
            spec.skills.filter(k => k.startsWith('xu_')).join() !== row.skills.filter(k => k.startsWith('xu_')).join())
          throw Error('무기와 계승기 중복 또는 누락 ' + id);
        for (const left of [true, false]) {
          const duel = D.arenaDuel(spec, spec, { seed: 401, live: spec.arKey === 'x:b' });
          const sim = duel.sim, me = left ? duel.A : duel.B, target = left ? duel.B : duel.A;
          sim.drain(); me.busy = 0; me.uc = me.gauge = 100;
          sim.moveTo(target, me.x + (left ? 1 : -1), me.y);
          if (!D.arenaUltTry(sim, me, target) || !sim.drain().some(e => e.t === 'ult' && e.sk === sk))
            throw Error('무기 필살기 시전 ' + id);
        }
      }
      D.unequip(copy, h, 'w');
      if (D.arenaSpec(copy, 'h').ult !== row.ult) throw Error('직업 필살기 복원');
    }
    const v = new D.View(document.createElement('canvas'));
    v.onScreen = () => true; v.sfx = () => {};
    let n = 0, flashes = 0, skills = 0;
    v.grandFx = function (...args) { skills++; return D.View.prototype.grandFx.apply(this, args); };
    v.ultBlast = function (...args) { flashes++; return D.View.prototype.ultBlast.apply(this, args); };
    for (const a of Object.values(D.ASC)) {
      // 대표 병과와 초월 조합을 바꿔 120가지의 등록과 복원을 모두 확인한다.
      for (const x of [hero, hero.ps]) { x.tk = a.key; x.cls = a.cs[0]; }
      const u = D.arenaSpec(s, 'h'), hs = D.hallSnap(s, 'h'), rank = D.arenaChampRow('rank', D.arenaChampSnap(s));
      const old = D.hallChampRow('old', { ...hs, ul: '' }), live = D.hallLive.row({ ...hs, ul: 'unknown' }, 'peer');
      for (const r of [u, rank, old, live]) {
        if (!r || r.ult !== a.ul || r.skills[0] !== a.sk || r.skills.slice(1, 4).join() !== u.skills.slice(1, 4).join()) throw Error(a.key + ' 등록');
      }
      for (const source of [u, D.hallSpec(old, 'x:a'), D.hallSpec(live, 'x:b')]) {
        for (const left of [true, false]) {
          const duel = D.arenaDuel(source, source, { seed: 401, live: source.arKey === 'x:b' });
          const sim = duel.sim, b = left ? duel.A : duel.B, target = left ? duel.B : duel.A;
          sim.drain(); b.busy = 0; b.hp = Math.floor(b.mhp * .4); b.uc = b.gauge = 100;
          let ok = false;
          for (let d = 1; d <= 6 && !ok; d++) {
            sim.moveTo(target, b.x + (left ? d : -d), b.y);
            ok = D.arenaUltTry(sim, b, target);
          }
          const ev = sim.drain();
          if (!ok || !ev.some(e => e.t === 'ult' && e.sk === a.ul) || !ev.some(e => e.t === 'skill' && e.sk === a.ul)) throw Error(a.ul + ' 시전');
          if (!v.map) v.setScene(sim, { rows: D.ARENA.map, theme: 'highland', seed: 39, pois: [], decor: [] });
          v.sim = sim; v.skReset(); v.vu = {}; v.time = 0; v.spd = 1; v.liveDuel = source.arKey === 'x:b';
          for (const k of ['parts', 'rings', 'shapes', 'floats', 'lights', 'lines', 'projs']) v[k] = [];
          sim.units.forEach(unit => v.vu[unit.id] = v.mkVu(unit, true));
          v.skClock(); v.handle(ev); n++;
          if (flashes !== n || !v.vu[b.id].ultHit || v.vu[b.id].ultHit.id !== b.id) throw Error(a.ul + ' ' + b.id);
          // 필살 게이지와 무관하게 쓰는 11단 고유 기술도 두 색 모두에서 그려지는가.
          const next = D.arenaDuel(source, source, { seed: 402 }), actor = left ? next.A : next.B, foe = left ? next.B : next.A;
          const skill = D.SKILLS[a.sk], prev = skills;
          next.sim.moveTo(foe, actor.x + (left ? 2 : -2), actor.y);
          actor.busy = 0; actor.gauge = 100; actor.mp = actor.mmp;
          const aim = skill.tg === 'self' || skill.tg === 'multi' ? null : foe;
          v.sim = next.sim; v.skReset(); v.vu = {};
          next.sim.units.forEach(unit => v.vu[unit.id] = v.mkVu(unit, true));
          next.sim.drain();
          if (!next.sim.cast(actor, a.sk, aim)) throw Error(a.sk + ' 시전');
          const batch = next.sim.drain();
          v.skClock(); v.handle(batch);
          if (skills <= prev || batch.some(e => e.t === 'ult') || !batch.some(e => e.t === 'skill' && e.sk === a.sk)) throw Error(a.sk + ' 연출');
        }
      }
    }
    return { n, flashes, errors: D.skfx.stat.err - errors };
  });
  L.assert(result.n === 720 && result.flashes === result.n && !result.errors, '11단 120조합 × 연무장·전당·실시간 × 청·홍 ' + JSON.stringify(result));
};
