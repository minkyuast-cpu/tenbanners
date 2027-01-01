// 첫 시전의 실제 박자와 그림을 대조한다. 첫 박자 전에 끊은 경우도 같은 대진으로 돌린다.
'use strict';
module.exports = async (page, shot, L) => {
  const failures = await page.evaluate(() => {
    const D = DS, stat = D.skfx.stat, errors = stat.err, over = stat.over;
    const save = JSON.stringify(D.G.save), bad = new Set();
    function replay(id, big, cancel) {
      const w = D.WI[id], sid = D.wiUlt(id, big), beats = D.SKILLS[sid].beats;
      const s = D.skillSample(w.cls, w, sid, true), m = s.sim;
      const v = new D.View(document.createElement('canvas'));
      v.setScene(m, {rows:s.rows, theme:'grass', seed:61, season:1, pois:[], decor:[]});
      v.trans = v.focus = null; v.sfx = () => {}; v.onScreen = () => true;
      v.W = v.cv.width = 320; v.H = v.cv.height = 232;
      const check = (ok, what) => { if (!ok) bad.add(sid + (cancel ? ' 중단 ' : ' ') + what); };
      const seen = new Set(), all = k => [...seen].filter(p => p.k === k);
      let hits = 0, stopped = false, flowers, volley;
      for (let f = -10; f <= (cancel ? 80 : 110); f++) {
        m.update(.04);
        if (!f) check(s.cast(), '첫 시전');
        if (cancel && f === 1) m.seqClear();
        const events = m.drain();
        v.frame(.04, events);
        const added = v.skfx.filter(p => !seen.has(p));
        added.forEach(p => seen.add(p));
        const made = k => added.find(p => p.k === k);
        for (const e of events) {
          if (e.id !== m.heroId) continue;
          if (e.t === 'seqEnd' && e.cancel) stopped = true;
          if (e.t !== 'beat') continue;
          hits++;
          if (id === 'euljimundeok' && e.i) {
            const wave = all('eu_wave')[e.i-1];
            check(wave?.go != null && wave.fin === e.last, '둑과 파도');
            if (e.last) check(made('eu_wake')?.pts.every(t => e.ids.includes(t.tid)), '물살이 닿은 곳');
          }
          if (id === 'zhaoyun') {
            const [horse] = all('zy_horse');
            check(horse && horse.big === big && horse.back === !!(e.i%2) && horse.fin === e.last && horse.pts.length, '백마의 방향과 창끝');
          }
          if (id === 'onyu') {
            flowers = e.ids;
            check(all('on_tree')[0]?.big === big && made('on_field')?.L === 0 && !made('on_petal'), '꽃밭을 먼저 펼침');
          }
          if (id === 'caesar') {
            if (!e.i) check(made(big ? 'cs_shell' : 'cs_march')?.seq.hit === beats[0], '강을 건넘');
            else check(all('cs_shell')[0]?.seq.open != null, '방패 펼침');
          }
          if (id === 'sejong') {
            const marks = added.filter(p => p.k === 'sj_glyph');
            check(marks.length === e.ids.length && marks.every(p => e.ids.includes(p.tid)), '글자가 붙은 적');
            if (e.last) check(made('sj_line')?.book.big === big && marks.every(p => p.mark?.v.id === p.tid), '표식과 잇는 선');
          }
          if (id === 'haesol') check(made('ho_wave')?.big === big, '등대의 첫 물결');
          if (id === 'napoleon') {
            const [guns] = all('np_barrage');
            check(guns && guns.big === big && guns.count === hits && guns.at[e.i] === D.SKILLS[sid].fall.delay + beats[e.i], '포탄이 닿는 시각');
          }
          if (id === 'musashi') {
            check(made('ms_cut')?.dir === (e.i ? -1 : 1), '교차하는 두 칼');
            if (e.last) check(made('ms_cross')?.tid === e.ids[0], '적의 칼자국');
          }
          if (id === 'leejema') {
            const lines = added.filter(p => p.k === 'lj_line');
            check(lines.length && lines.every(p => e.ids.includes(p.tid) && p.a.clean === (big && !e.i)), '체질별 깃발과 회복');
          }
          if (id === 'wanggeon') {
            const [ship] = all('wg_ship'), surf = made('wg_surf');
            check(ship?.land && surf?.big === big && surf.x === ship.x && surf.y === ship.y, '상륙과 물보라');
          }
          if (id === 'hector') {
            const [sea] = all('he_back');
            check(sea?.hit != null && sea.wait === beats[0] && made('he_quake')?.big === big, '균열과 해일');
          }
          if (id === 'williamtell') {
            if (!e.i) {
              volley = D.sk2.has(m.byId[m.heroId], 'wt_volley');
              check(volley && made('wt_volley')?.tid === m.heroId, '빛의 화살 연사');
            } else check(made('wt_last')?.tid === e.ids[0], '마지막 화살의 과녁');
          }
        }
      }
      check(stopped === cancel && hits === (cancel ? 0 : beats.length), '박자 수');
      if (id === 'euljimundeok') check(all('eu_wave').length === (cancel ? 0 : beats.length-1), '둑 수');
      if (id === 'onyu') check(all('on_field').length === +!cancel, '꽃밭 시작');
      if (id === 'onyu') {
        const petals = all('on_petal');
        check(petals.length === (cancel ? 0 : flowers.length) && petals.every(p => p.big === big && p.L === 0), '회복한 아군 발밑의 꽃잎');
      }
      if (id === 'caesar') {
        check(all('cs_dice').length === +big && all(big ? 'cs_shell' : 'cs_march').length === +!cancel, '주사위와 방패 합류');
      }
      if (id === 'sejong') {
        const ink = all('sj_glyph').filter(p => p.mark);
        check(cancel ? !all('sj_glyph').length : ink.length && ink.every(p => p.a.breakAt != null), '표식이 터질 때만 먹이 번짐');
      }
      if (id === 'haesol') check(all('ho_far').length === +big && all('ho_wave').length === +!cancel, '먼 배와 첫 파도');
      if (id === 'napoleon') check(all('np_barrage')[0]?.count === hits, '포격 횟수');
      if (id === 'musashi') check(all('ms_ink').length === +!cancel && all('ms_cut').length === hits, '먹빛 십자');
      if (id === 'leejema') check(all('lj_flags')[0]?.big === big && !!all('lj_line').length === !cancel, '약 보따리');
      if (id === 'wanggeon') check(all('wg_surf').length === hits, '상륙 수');
      if (id === 'hector') check(all('he_quake').length === hits, '공간 균열 수');
      if (id === 'williamtell') {
        check(all('wt_star').length === +big && all('wt_last').length === +(big && !cancel), '별과 마지막 한 발');
        check(cancel ? !volley : volley?.log?.length === (big ? 14 : 12), '열두 발과 열네 발');
      }
    }
    for (const id of ['euljimundeok','zhaoyun','onyu','sejong','caesar','haesol','napoleon','musashi','leejema','williamtell','wanggeon','hector']) {
      for (const big of [false,true]) for (const cancel of [false,true]) replay(id, big, cancel);
    }
    if (stat.err !== errors || stat.over !== over) bad.add('그림 오류 또는 한도 초과');
    if (JSON.stringify(D.G.save) !== save) bad.add('저장 변경');
    return [...bad];
  });
  L.assert(!failures.length, '위인별 첫 시전·적중·중단 ' + failures.join(', '));
};
