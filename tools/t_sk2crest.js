// 실제 도감 대진에서 첫 시전과 중단을 비교한다. 각 조각은 그 조각을 만든 판정과 대조한다.
'use strict';
module.exports = async function (page, shot, L) {
  const errors = await page.evaluate(() => {
    const D = DS, bad = [], save = JSON.stringify(D.G.save), stat = D.skfx.stat;
    const err = stat.err, over = stat.over;
    function replay(id, big, cancel) {
      const w = D.WI[id], key = D.wiUlt(id, big), beats = D.SKILLS[key].beats;
      const s = D.skillSample(w.cls, w, key, true), m = s.sim;
      const cv = document.createElement('canvas'), v = new D.View(cv);
      v.setScene(m, {rows:s.rows, theme:'grass', seed:61, season:1, pois:[], decor:[]});
      v.trans = v.focus = null; v.onScreen = () => true; v.sfx = () => {};
      v.W = cv.width = 320; v.H = cv.height = 232;
      const check = (ok, label) => { if (!ok) bad.push(key + (cancel ? ' 중단 ' : ' ') + label); };
      const seen = new Set(), all = k => [...seen].filter(p => p.k === k);
      let stopped = false, hits = 0, steam = 0, guns = 0;
      for (let frame = -10; frame <= (cancel ? 78 : 125); frame++) {
        m.update(.04);
        if (!frame) check(s.cast(), '첫 시전');
        if (cancel && frame === 5) m.seqClear();
        const events = m.drain();
        v.frame(.04, events);
        const fresh = v.skfx.filter(p => !seen.has(p));
        fresh.forEach(p => seen.add(p));
        const made = k => fresh.filter(p => p.k === k);
        for (const e of events) {
          if (e.t === 'sk2Pulse' && /^hj_pot/.test(e.pet)) {
            steam++;
            check(made('hj_steam').some(p => p.uid === e.id && p.x === e.x && p.y === e.y), '약탕관의 회복');
          }
          if (e.id !== m.heroId) continue;
          if (e.t === 'sk2Pet' && e.pet === 'cm_cannon') guns += e.ids.length;
          if (e.t === 'seqEnd' && e.cancel) stopped = true;
          if (e.t !== 'beat') continue;
          hits++;
          if (id === 'merlin') {
            const [core] = all('me_void');
            check(core && core.big === big && core.hit === beats.at(-1) && core.meet < core.hit, '응축과 발사');
          }
          if (id === 'heojun') {
            const books = all('hj_books');
            check(all('hj_brew')[0]?.fire != null && books.length === +big && (!big || books[0].fire != null), '달임과 책갈피');
          }
          if (id === 'choemuseon') {
            const arrow = all('cm_volley')[e.i];
            check(arrow && arrow.big === big && Math.abs(arrow.d + arrow.dur - beats[e.i]) < .001, '화살 도착');
            check(made('cm_powder')[0]?.fin === e.last, '화약 폭발');
          }
          if (id === 'gumiho') {
            const [fan] = all('gm9_fan');
            check(fan && fan.n === hits && fan.fin === e.last && all('gm9_pearl')[0]?.fan === fan, '구슬과 꼬리');
          }
          if (id === 'baram') check(made('br_gust')[0]?.fin === e.last, '돌풍');
          if (id === 'nupi' && e.last) check(made('np_front').some(p => p.big === big && !p.pull) && made('np_surge').length === +big, '지면 충격');
          if (id === 'lubu') {
            const [ring] = all('lu_ring'), [cut] = made('lu_sweep');
            check(ring && ring.big === big && ring.fin === e.last && cut && cut.back === !!e.i && cut.pts.length, '창날의 방향과 접점');
          }
          if (id === 'seondeok') {
            const [stars] = all('sd_stars');
            check(stars && stars.big === big && stars.count === hits && (stars.fin != null) === e.last, '별빛과 회복');
            if (e.last) {
              const tower = m.units.find(u => u.owner === e.id && u.pet === (big ? 'sd_tower2' : 'sd_tower'));
              check(tower && stars?.land?.[0] === tower.x * 16 + 8 && stars.land[1] === tower.y * 16 + 14, '첨성대 착지');
            }
          }
          if (id === 'arthur') check(made('ar_slash')[0]?.fin === e.i && all('ar_draw').length === 2, '되돌려 베기');
          if (id === 'bitna') {
            const [bell] = all('bn_bell');
            check(bell && bell.big === big && bell.strike >= 0 && bell.fin === e.last && made('bn_wave')[0]?.fin === e.last, '종과 울림');
          }
          if (id === 'kizaru' && e.last) check(all('kz_beam').length === 2 && all('kz_heel').length === +big, '왕복과 착지');
        }
        if (stopped) check(!v.skfx.some(p => /^(me_void|me_sky|hj_brew|hj_books|cm_prime|cm_volley|br_sail|br_field|gm9_fan|gm9_pearl|ar_draw|ar_ring|bn_bell|kz_lens|kz_sword|q4th_wind|q4th_cloud|lu_ring|lu_sweep|sd_stars)$/.test(p.k)), '시전 잔상');
      }
      check(stopped === cancel && hits === (cancel ? 0 : beats.length), '박자');
      if (id === 'merlin') check(all('me_sky').length === +big, '별하늘');
      if (id === 'heojun') check(all('hj_steam').length === steam && (cancel ? steam === 0 : steam > 0), '약탕관 맥박');
      if (id === 'choemuseon') check(all('cm_volley').length === beats.length && guns === (cancel ? 0 : big ? 3 : 1) && all('cm_powder').length === hits, '화포와 화약');
      if (id === 'arthur') check(all('ar_ring').length === +big && all('ar_set').length === +!cancel, '원탁과 바위 칼');
      if (id === 'kizaru') check(all(big ? 'kz_sword' : 'kz_lens').length === 1, '빛 모으기');
      if (id === 'thor') check(all('q4th_wind')[0]?.catchAt === beats[1] && all('q4th_cloud').length === +big, '망치 회수와 먹구름');
      if (id === 'baram') check(all('br_sail').length === +(big && !cancel), '각성 돛');
    }
    for (const id of ['merlin','heojun','choemuseon','nupi','gumiho','baram','kizaru','arthur','bitna','thor','lubu','seondeok']) {
      for (const big of [false,true]) for (const cancel of [false,true]) replay(id, big, cancel);
    }
    if (stat.err !== err || stat.over !== over) bad.push('그림 오류 또는 한도 초과');
    if (JSON.stringify(D.G.save) !== save) bad.push('저장 변경');
    return [...new Set(bad)];
  });
  L.assert(!errors.length, '위인별 첫 시전·적중·중단 ' + errors.join(', '));
};
