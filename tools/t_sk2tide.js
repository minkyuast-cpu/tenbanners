// 기술 구경의 시전, 타격, 소환수 발동과 그림을 같은 프레임에서 대조한다.
'use strict';
module.exports = async (page, shot, L) => {
  const failures = await page.evaluate(() => {
    const D = DS, bad = [], initial = JSON.stringify(D.G.save), stat = D.skfx.stat;
    const errors = stat.err, overflow = stat.over;
    function replay(id, big, cancel) {
      const w = D.WI[id], key = D.wiUlt(id, big), S = D.SKILLS[key];
      const sample = D.skillSample(w.cls, w, key, true), m = sample.sim;
      const canvas = document.createElement('canvas'), v = new D.View(canvas);
      v.setScene(m, {rows: sample.rows, theme: 'grass', seed: 61, season: 1, pois: [], decor: []});
      v.trans = v.focus = null; v.onScreen = () => true; v.sfx = () => {};
      v.W = canvas.width = 320; v.H = canvas.height = 232;
      const check = (ok, msg) => { if (!ok) bad.push(key + (cancel ? ' 중단 ' : ' ') + msg); };
      const seen = new Set(), all = k => [...seen].filter(p => p.k === k);
      let count = 0, pulses = 0, stopped = false;
      for (let n = -10; n <= (cancel ? 80 : 135); n++) {
        m.update(.04);
        if (!n) check(sample.cast(), '첫 시전');
        if (cancel && n === 4) m.seqClear();
        const events = m.drain();
        v.frame(.04, events);
        const fresh = v.skfx.filter(p => !seen.has(p));
        fresh.forEach(p => seen.add(p));
        const made = k => fresh.filter(p => p.k === k);
        for (const e of events) {
          if (e.t === 'sk2Pulse' && /^ys_ship/.test(e.pet)) {
            pulses++;
            check(made('ys_volley').some(p => p.uid === e.id && p.x === e.x && p.y === e.y), '남은 배의 포격');
          }
          if (e.id !== m.heroId) continue;
          if (e.t === 'seqEnd' && e.cancel) stopped = true;
          if (e.t !== 'beat') continue;
          count++;
          if (id === 'yisunsin') {
            const ships = all('ys_ship');
            check(ships.length === 1 && ships[0].big === big && ships[0].fin === e.last, '함대와 돌진');
            check(made('ys_shot').length === 1 && made('ys_shot')[0].fin === e.last, '함포 발사');
          }
          if (id === 'guanyu') {
            const [dragon] = all('gwu_dragon');
            check(dragon && dragon.i === e.i && dragon.fin === e.last && dragon.big === big, '용의 굽이');
            if (!e.i || big && e.last)
              check(all('gy_blade').some(p => p.chop === !!e.last && p.hit != null), '언월도 타격');
          }
          if (id === 'cheokjungyeong') {
            const blades = made('cj_pierce');
            check(blades.length === 1 && blades[0].last === e.last && blades[0].big === big, '돌파와 회전 베기');
          }
          if (id === 'narae') {
            const letters = made(e.i < 2 ? 'nr_mail' : 'nr_rain');
            check(letters.length === Math.min(4, e.ids.length) &&
              letters.every(p => e.i >= 2 || p.cut === e.i), '전달과 칼깃');
          }
          if (id === 'mulan' && e.last) check(made('q4mu_snow').length === 1, '눈사태 끝');
          if (id === 'simcheong') {
            const [flower] = all('sc_lotus');
            check(flower && flower.big === big && flower.n === count && flower.full === e.last, '회복과 개화');
          }
        }
      }
      check(count === (cancel ? 0 : S.beats.length) && stopped === cancel, '실제 박자');
      if (id === 'yisunsin') check(all('ys_volley').length === pulses && (cancel ? !pulses : pulses > 0), '소환수 발동 횟수');
      if (id === 'narae') check((all('nr_rain').length > 0) === (big && !cancel), '각성 칼깃 비');
      if (id === 'mulan') check(all('q4mu_slide').length === count && all('q4mu_petal').length === +(big && !cancel), '눈사태와 꽃잎');
      if (cancel) check(!['ys_shot', 'nr_mail', 'q4mu_slide'].some(k => all(k).length), '중단 뒤 타격');
      if (cancel) check(!v.skfx.some(p => !p.k.startsWith('sk2_')), '남은 조각');
    }
    for (const id of ['yisunsin','guanyu','simcheong','narae','cheokjungyeong','mulan']) for (const big of [false, true]) {
      replay(id, big, false);
      replay(id, big, true);
    }
    if (stat.err !== errors || stat.over !== overflow) bad.push('그림 오류 또는 한도 초과');
    if (initial !== JSON.stringify(D.G.save)) bad.push('저장 변경');
    return bad;
  });
  L.assert(!failures.length, '개별 연출의 발동과 중단 ' + failures.join(', '));
};
