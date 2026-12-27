// 전당의 양쪽에서 11단 필살기를 실제로 시전한다. 방어를 뺀 각 타격과 시전 전후의 사양을 비교한다.
'use strict';
module.exports = async (page, shot, L) => {
  await L.newGame(page, {cls: 'inf', name: '연습'});
  await L.closeAll(page);
  const result = await page.evaluate(() => {
    const D = DS, s = JSON.parse(JSON.stringify(D.G.save)), h = s.chars[s.hero];
    let casts = 0, hits = 0;
    Object.assign(h.ps, {L:110, tz:1, fz:1, g:5});
    h.L = 110;
    const modes = [{ctl:1, rps:{me:'arA'}}, {live:1, ctl:1, rps:{me:'arA'}}, {hall:1}];
    const duel = (r, opt) => D.arenaDuel(r, r, {seed:401, ...opt});
    function cast(r, opt, left) {
      const d = duel(r, opt), sim = d.sim, u = left ? d.A : d.B, v = left ? d.B : d.A;
      // 열기·기세가 붙기 전 값을 잰다. 마지막 타격까지 보도록 양쪽 체력을 넉넉히 맞춘다.
      d.restPrompt?.();
      for (const c of [u,v]) c.hp = c.mhp = 2000000;
      sim.drain(); u.busy = 0; u.uc = u.gauge = 100;
      const hurt = sim.hurt, values = [];
      sim.hurt = function (t, n, by, o) {
        if (by === u && t === v && o?.skill === u.ult) values.push(n);
        return hurt.apply(this, arguments);
      };
      let ok = false;
      for (let i = 1; i <= 6 && !ok; i++) {
        sim.moveTo(v, u.x + (left ? i : -i), u.y);
        ok = D.arenaUltTry(sim, u, v);
      }
      for (let i = 0; i < 180; i++) { sim.t += 1/60; sim.seqTick(1/60); }
      if (!ok || !values.length || v.hp === v.mhp || !sim.drain().some(e => e.t === 'ult' && e.sk === u.ult)) throw Error('시전 ' + u.ult);
      return values;
    }
    for (const a of Object.values(D.ASC)) {
      for (const c of [h,h.ps]) { c.cls = a.cs[0]; c.tk = a.key; }
      D.pSync(s); D.stdGear(h, 11);
      const row = D.hallChampRow('self', D.hallSnap(s, 'h')), r = D.hallSpec(row, 'x:a'), before = JSON.stringify(r);
      if (r.ult !== a.ul) throw Error('등록 ' + a.ul);
      for (const left of [true,false]) {
        const ref = cast(r, {}, left);
        for (const mode of modes) {
          const got = cast(r, mode, left);
          if (ref.length !== got.length || ref.some((n,i) => Math.max(1, Math.round(n*.8)) !== got[i])) {
            throw Error([a.ul, left, JSON.stringify(mode), ref, got].join(' / '));
          }
          casts++; hits += got.length;
        }
      }
      if (JSON.stringify(r) !== before) throw Error('등록 정보 변경 ' + a.ul);
    }
    // 같은 방어 계산값으로 필살기와 계승기, 연쇄 피해 및 나눠 때린 피해를 따로 확인한다.
    const a = Object.values(D.ASC).find(a => D.SKILLS[a.ul].eff.some(e => e.t === 'chain'));
    const r = D.hallSpec(D.hallChampRow('hero', {name:'연습', cls:a.cs[0], L:110, tk:a.key}), 'x:a');
    const legacy = D.ascUltSk('w_guanyu');
    for (const mode of [...modes, {}, {live:1}, {luck:[0,0]}]) {
      const {sim, A, B} = duel(r, mode);
      const hall = mode.hall || mode.rps;
      sim.calc = () => 1003;
      sim.combo = () => 1;
      sim.units.push({...B, id:'next', y:B.y+1});
      for (const id of [a.ul, a.sk, legacy, 'w_guanyu']) {
        const want = hall && id === a.ul ? 802 : 1003, got = [];
        sim.hurt = (t,n) => got.push([t.id,n]);
        const opt = {vs:[B], eff:[{t:'dmg',m:1}], pools:{}};
        const hit = (lo,hi) => sim.resolve(A, id, null, B, {...opt, part:{lo,hi}});
        hit(0,.5); hit(.5,1);
        sim.resolve(A, id, null, B, {vs:[B], eff:[{t:'chain', n:1, r:2, m:1}]});
        if (got.length !== 3 || got[0][1]+got[1][1] !== want || got[2][0] !== 'next' || got[2][1] !== want)
          throw Error('나눔·연쇄 ' + JSON.stringify({mode,id,want,got}));
      }
    }
    return {casts, hits};
  });
  L.assert(result.casts === 720, '11단 120종 양쪽 기록·실시간·결과만 ' + JSON.stringify(result));
};
