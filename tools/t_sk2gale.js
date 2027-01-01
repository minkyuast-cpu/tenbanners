// 도감 첫 시전에서 어느 판정과 같은 프레임에 조각이 생겼는지 확인한다.
'use strict';
module.exports = async function (page, shot, L) {
  const failures = await page.evaluate(() => {
    const D = DS, stat = D.skfx.stat, err = stat.err, over = stat.over;
    const save = JSON.stringify(D.G.save), bad = new Set();
    const tests = {
      newton({big, all, at, beats, check}) {
        const [well] = all('nt_well');
        check(well?.r === (big ? 64 : 48) && well.L === 0, '끌어당기는 자리');
        check(all('nt_apple').length === beats.length - 1, '낙하 수');
        for (let i = 1; i < beats.length; i++) {
          const [a] = at(i - 1, 'nt_apple'), [b] = at(i, 'nt_split');
          check(a && b && a.small === (i === 2) && b.small === a.small &&
            b.x === a.x && b.y === a.y && a.x === well?.x && a.y === well.y, '사과의 낙하와 분리');
        }
      },
      jangyeongsil({big, all, at, beats, check}) {
        const carts = all('jy_cart'), fans = all('jy_fan');
        check(carts.length === (big ? 3 : 1) && carts.flatMap(p => p.fire).length === 4, '화차와 점화 수');
        check(fans.length === 4, '발사 수');
        beats.forEach((e, i) => {
          const [hit] = at(i, 'jy_hit'), fan = fans[i];
          check(hit && fan && hit.giant === (big && e.last) && fan.giant === hit.giant &&
            hit.x === fan.x && hit.y === fan.y && hit.pts.length === e.ids.length, '불화살 착탄 ' + i);
        });
      },
      leonidas({big, all, skill, check}) {
        const [wall] = all('q4ln_wall'), [spear] = all('q4ln_spear');
        check(wall && spear && wall.big === big && wall.hit === skill.beats[0] &&
          wall.x === spear.x && wall.y === spear.y, '창을 든 자리와 방패 벽');
        check(all('q4ln_arrows').length === +big, '화살비');
      },
      nelson({big, all, at, beats, check}) {
        const [rock] = all('ne_rock'), [press] = all('ne_press');
        check(press && rock && press.big === big && rock.stage === 2 &&
          rock.hit === press.at[2] && rock.again === press.at.at(-1) - rock.hit, '중력 반전');
        check(all('ne_crush').length === (big ? 2 : 1), '운석 수');
        for (let i = 2; i < beats.length; i++) {
          const [hit] = at(i, 'ne_crush');
          check(hit && hit.fin === beats[i].last && hit.x === rock?.x && hit.y === rock?.y, '운석 충돌');
        }
      },
      ondal({big, all, at, beats, check, prior}) {
        const [ride] = all('on_ride'), [path] = all('on_tracks');
        check(path && ride && path.st === (big ? 2 : Math.min(prior, 2)) && ride.st === path.st && ride.len === path.len &&
          ride.a === path.a && ride.go === path.go, '첫 돌진의 궤적');
        check(all('on_slide').length === +big && at(0, 'on_rocks').length === +big, '돌진 뒤 낙석');
        beats.forEach((e, i) => {
          const [impact] = at(i, 'on_break');
          check(impact && impact.rock === (big && e.last) && impact.pts.length === e.ids.length, '충돌 ' + i);
        });
      },
      seolhwa({big, all, at, beats, check}) {
        const [bottle] = all('sh_flask');
        check(bottle && bottle.big === big && bottle.strike > 0, '해독제');
        beats.forEach((e, i) => {
          for (const kind of ['sh_rain', 'sh_pool']) {
            const [drop] = at(i, kind);
            check(drop && drop.i === i && drop.fin === e.last && drop.big === big &&
              drop.pts.map(p => p.tid).join() === e.ids.join(), '약비 대상 ' + i);
          }
        });
      },
      medusa({big, all, at, beats, check}) {
        const [arc] = all('md_bow'), [shot] = all(big ? 'md_volley' : 'md_gaze');
        check(shot && (big ? arc && arc.x === shot.x && arc.y === shot.y : !arc), '시선과 활시위');
        const i = beats.length - 1, stones = at(i, 'md_stone');
        check(stones.length > 0 && all('md_stone').length === stones.length &&
          stones.map(p => p.tid).join() === beats[i].ids.join(), '마지막 타격의 석화 대상');
        check(all('md_break_go').length === stones.length, '석화 해제');
      },
      seonnyeo({big, all, at, beats, check}) {
        const [silk] = all('sn_threads');
        check(silk && silk.a.big === big && silk.a.n === beats.length, '비단 회전 수');
        beats.forEach((e, i) => {
          const knots = at(i, 'sn_knot');
          const hits = knots.filter(p => !p.heal && !p.air);
          check(hits.map(p => p.tid).join() === e.ids.join(), '매듭 위치 ' + i);
          check(knots.some(p => p.heal) === e.last, '회복 박자');
          check(knots.some(p => p.air) === (big && e.last), '공중에 띄우기');
        });
      },
      toru({big, all, at, beats, check}) {
        const [low] = all('tr_low'), [high] = all('tr_high');
        check(low && high && low.pair === high.pair && low.pair.done && low.pair.i === beats.length, '낙하문 한 쌍');
        check(all('tr_dial').length === +big && at(1, 'tr_dial').length === +big, '두 번째 낙하 뒤 되감기');
        beats.forEach((e, i) => {
          const [land] = at(i, 'tr_land');
          check(land && land.fin === e.last && land.recall === (big && i === 1), '착지 ' + i);
        });
      },
      muyeong({big, all, at, beats, check}) {
        const [shade] = all('my_shade'), [prop] = all(big ? 'my_sun' : 'my_thread');
        check(shade && prop && shade.seq === prop.seq && shade.seq.big === big, '그림자와 실');
        beats.forEach((e, i) => {
          const [strike] = at(i, 'my_snap'), [chip] = at(i, 'my_splinter');
          check(chip && chip.L === 0 && chip.i === i && chip.fin === e.last, '그림자 파편 ' + i);
          check(strike && strike.seq === shade?.seq && strike.i === i && strike.fin === e.last, '그림자 타격 ' + i);
        });
      },
      gimli({big, all, at, beats, check}) {
        const [axe] = all('gm_axe'), last = beats.length - 1;
        check(axe && axe.big === big && axe.i === last && axe.fin && axe.pts.length === beats[last].ids.length, '도끼의 마지막 접점');
        const [crack] = at(last, 'gm_crack');
        check(crack && crack.big === big && crack.a === axe?.a && all('gm_crack').length === 1, '마지막 지면 균열');
      },
      shangchi({big, all, at, beats, check, orbit, v}) {
        const [wind] = all('sc_go');
        check(wind && wind.big === big && wind.ts.length === beats.length, '고리 모으기');
        beats.forEach((e, i) => {
          const [wave] = at(i, 'sc_bell');
          check(wave && wave.big === (big && e.last), '바람이 터지는 박자 ' + i);
        });
        const key = big ? 'sc_rings2' : 'sc_rings', [loop] = at(beats.length - 1, key);
        check(loop && all(key).length === 1 && loop.r === 2, '마지막 타격 뒤 회전');
        check(orbit[0]?.k === key && orbit[0].dur === (big ? 8 : 6) &&
          orbit.at(-1)?.t === 'sk2OrbitEnd' && !v.skfx.some(p => p.k === key), '고리 만료');
        check(orbit.filter(e => e.t === 'sk2OrbitHit').length === (big ? 5 : 4), '회전 타격 수');
      },
    };

    const cancelled = [
      'nt_split', 'jy_hit', 'q4ln_arrows', 'ne_crush', 'on_rocks', 'on_break',
      'sh_rain', 'sh_pool', 'md_stone', 'md_break_go', 'sn_knot', 'tr_dial',
      'tr_land', 'my_snap', 'my_splinter', 'gm_crack', 'sc_bell', 'sc_rings', 'sc_rings2'
    ];
    function run(id, big, cancel, prior = 0) {
      const w = D.WI[id], sid = D.wiUlt(id, big), skill = D.SKILLS[sid];
      const s = D.skillSample(w.cls, w, sid, true), m = s.sim;
      if (prior) m.byId[m.heroId]._wiN = prior;
      const cv = document.createElement('canvas'), v = new D.View(cv);
      v.setScene(m, {rows:s.rows, theme:'grass', seed:61, season:1, pois:[], decor:[]});
      v.W = cv.width = 320; v.H = cv.height = 232;
      v.trans = v.focus = null; v.sfx = () => {}; v.onScreen = () => true;
      const seen = new Set(), beats = [], batch = [], orbit = [];
      const check = (ok, label) => { if (!ok) bad.add(sid + (cancel ? ' 중단 ' : ' ') + label); };
      const all = kind => [...seen].filter(p => p.k === kind);
      const at = (i, kind) => (batch[i] || []).filter(p => p.k === kind);
      let stopped = false;
      const end = id === 'shangchi' && !cancel ? 270 : 115;
      for (let frame = -10; frame <= end; frame++) {
        m.update(.04);
        if (!frame) check(s.cast(), '첫 시전');
        if (cancel && frame === 1) m.seqClear();
        const events = m.drain();
        v.frame(.04, events);
        const fresh = v.skfx.filter(p => !seen.has(p));
        fresh.forEach(p => seen.add(p));
        for (const e of events) {
          if (e.id !== m.heroId) continue;
          if (e.t.startsWith('sk2Orbit')) orbit.push(e);
          if (e.t === 'sk2OrbitHit') {
            const p = v.skfx.find(part => part.k === (big ? 'sc_rings2' : 'sc_rings'));
            check(p && p.tid === e.id && Number.isFinite(p.hitT) && Math.abs(p.t - p.hitT) < .05, '회전 충격');
          }
          if (e.t === 'seqEnd' && e.cancel) stopped = true;
          if (e.t === 'beat') { beats.push(e); batch.push(fresh); }
        }
      }
      check(stopped === cancel && beats.length === (cancel ? 0 : skill.beats.length), '박자 수');
      if (!cancel) tests[id]({big, all, at, skill, beats, check, prior, orbit, v});
      else check(cancelled.every(k => !all(k).length), '중단 뒤 남은 타격');
    }
    for (const id of Object.keys(tests)) for (const big of [false, true]) {
      run(id, big, false); run(id, big, true);
    }
    for (const n of [1, 2, 3]) run('ondal', false, false, n);
    if (stat.err !== err || stat.over !== over) bad.add('그림 오류 또는 한도 초과');
    if (JSON.stringify(D.G.save) !== save) bad.add('저장 변경');
    return [...bad];
  });
  L.assert(!failures.length, '그림과 실제 판정 ' + failures.join(', '));
};
