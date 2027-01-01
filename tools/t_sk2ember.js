// 도감 첫 시전에서 어느 판정과 같은 프레임에 조각이 생겼는지 확인한다.
'use strict';
module.exports = async function (page, shot, L) {
  const failures = await page.evaluate(() => {
    const D = DS, stat = D.skfx.stat, err = stat.err, over = stat.over;
    const save = JSON.stringify(D.G.save), bad = new Set();
    const tests = {
      yangmanchun({big, all, at, beats, check}) {
        const walls = at(0, 'ym_build'), [bow] = at(0, 'ym_bow'), [shot] = at(1, 'ym_shot');
        check(walls.length === (big ? 2 : 1) && walls.every(p => p.uid), '첫 박자 성벽 수');
        check(all('ym_days').length === +big && bow?.big === big, '낮과 밤, 활 당김');
        check(shot?.big === big && shot.tid === bow?.tid && beats[1].ids.includes(shot.tid), '조준한 대상에 착탄');
      },
      zhugeliang({big, all, at, beats, check, zone}) {
        const [fan] = all('zg_fan'), [field] = all('zg_stones');
        check(fan?.big === big && fan.i === beats.length - 1, '부채의 마지막 휘두름');
        // 도감 가장자리에서 잘린 칸까지 진을 늘리지 않는다.
        check(zone && field?.zid === zone.zid && field.dur === zone.dur && zone.dur === (big ? 8 : 6) &&
          field.len === zone.tiles.length * 16 && field.x === zone.tiles[0][0] && field.y === zone.tiles[0][1] &&
          field.x1 === zone.tiles.at(-1)[0] && field.y1 === zone.tiles.at(-1)[1], '팔진도 양 끝과 수명');
        beats.forEach((e, i) => {
          const [wind] = at(i, 'zg_wind');
          check(wind?.big === big && wind.i === i && !!wind.fin === !!e.last &&
            wind.x === field?.x && wind.y === field.y && wind.len === field.len, '판정 칸을 훑는 바람 ' + i);
        });
      },
      jangbogo({big, all, at, check}) {
        const [sea] = at(0, 'jb_strait'), wakes = all('jb_wake');
        check(all('jb_horn')[0]?.big === big && sea?.n === (big ? 3 : 1), '뱃고동과 항로 수');
        check(wakes.every(p => p.uid && p.r === 3) && new Set(wakes.map(p => p.uid)).size === sea?.n, '배마다 기력 파도');
      },
      gwakjaeu({big, all, at, beats, check, wearer, v}) {
        const gear = wearer.prism, guard = wearer.u._wDg;
        check(gear && guard && gear.a.guard === guard && gear.a.left === (big ? 4 : 3) &&
          gear.keep(gear.a, wearer, v), '남은 회피 매듭');
        if (gear && guard) {
          const copy = {u:{_wDg:{...guard}}};
          check(!gear.keep(gear.a, copy, v) && !gear.keep(gear.a, wearer, {sim:{t:guard.t}}), '회피 교체와 만료');
        }
        const foe = v.sim.units.find(u => u.side !== wearer.u.side && !u.dead);
        if (gear && guard && foe) {
          for (let n = big ? 4 : 3; n > 0; n--) {
            v.sim.hurt(wearer.u, 1, foe, {type:'phys'});
            v.frame(.04, v.sim.drain());
            check(guard.n === n - 1 && gear.a.left === guard.n, '회피 한 번에 매듭 하나');
          }
          // 반격 잔상은 실제 전투 시각으로 0.31초까지 남는다.
          for (let i = 0; i < 10; i++) {
            v.sim.update(.04);
            v.frame(.04, v.sim.drain());
          }
          check(!D.ultMotion.worn(v, wearer, 'prism'), '소진 뒤 옷깃');
        } else check(false, '회피 상대');
        const [silk] = all('gj_silk');
        check(silk?.big === big && silk.fin && silk.step === beats.length - 1, '마지막 옷자락');
        beats.forEach((e, i) => {
          const cuts = at(i, 'gj_cut');
          check(cuts.filter(p => !p.fin).length === e.ids.length &&
            cuts.filter(p => p.fin).length === +(big && !!e.last), '엇갈려 베기 ' + i);
          check(at(i, 'gj_ghost').length === (e.last ? e.tiles.length : 0), '지나간 자리 ' + i);
        });
      },
      xiangyu({big, all, beats, check, turns}) {
        const [pike] = all('xy_pike'), [earth] = all('xy_lift');
        check(pike?.big === big && earth?.pike === pike && earth.L === 0 && pike.L === 1, '창과 뒤집힌 땅');
        check(beats.every((e, i) => turns[i] === i + 1) && pike?.count === beats.length, '창의 회전과 막타');
      },
      dokkaebi({big, all, at, beats, check, frames}) {
        const [field] = all('dk_field'), [snow] = all('dk_snow');
        check(field?.a.big === big && field.a === snow?.a && !field.a.cut, '눈 내리는 동안');
        beats.forEach((e, i) => {
          const marks = at(i, 'dk_land');
          const heals = frames[i].filter(v => v.t === 'heal' && v.v > 0 && e.ids.includes(v.id));
          check(marks.filter(p => p.heal).length === heals.length &&
            heals.every(v => marks.some(p => p.tid === v.id && p.heal)), '회복한 아군 ' + i);
          check(marks.every(p => e.ids.includes(p.tid) && (p.heal || p.ward || p.clean)), '눈송이를 받은 자리');
          check(marks.filter(p => p.ward).length === (e.last ? e.ids.length : 0), '마지막 눈의 방벽');
        });
      },
      davinci({big, all, check}) {
        const [drawing] = all('dv_draw'), [step] = all('dv_step'), [walk] = all('dv_walk');
        check(all('dv_book').length === +big && drawing?.seq.gold === big, '종이와 공책');
        const machines = all('dv_wing');
        check(machines.map(p => p.part).join() === (big ? '0,1,2' : '0') &&
          machines.every(p => p.dur === (big ? .54 : 1.08)), '한 대의 연속 발사와 세 가지 발명품');
        check(all('dv_bud').length === (big ? 12 : 6), '날틀의 불씨');
        check(step?.uid && walk?.tid === step.uid && walk.seq === drawing?.seq && !drawing.seq.cancel, '종이에서 나온 사자');
      },
      wednesday({big, all, at, beats, check}) {
        check(all('wd_needle')[0]?.big === big, '첫 바늘');
        beats.forEach((e, i) => {
          const [thread] = at(i, 'wd_thread'), birds = at(i, 'wd_crows');
          check(thread && !!thread.poison === !!e.last &&
            thread.pts.map(p => p.tid).join() === e.ids.join(), '실로 꿰는 순서 ' + i);
          check(birds.length === +(big && !!e.last) && birds.every(p => p.pts === thread.pts), '까마귀가 내려앉을 곳');
        });
      },
      flash({all, at, beats, skill, check}) {
        check(all('fl_grey')[0]?.stop === skill.beats[0], '시간이 멈추는 순간');
        beats.forEach((e, i) => {
          const [bolt] = at(i, 'fl_bolt'), [strike] = at(i, 'fl_return');
          check(e.last ? !bolt : bolt?.path.length === e.ids.length + 1 && bolt.rev === i &&
            bolt.span === skill.beats[i + 1] - skill.beats[i], '출발점까지 달리는 번개 ' + i);
          check(!i ? !strike : strike?.pts.length === e.ids.length && !!strike.fin === !!e.last, '귀환 타격 ' + i);
        });
      },
      po({big, all, at, beats, skill, check}) {
        const [hold] = all('po_hands'), [wave] = at(0, 'po_ring'), [snap] = at(0, 'po_snap');
        check(hold?.big === big && hold.wait === skill.beats[0] && hold.tid === beats[0].id && hold.aim.tid === beats[0].ids[0], '한 명을 겨누고 숨 고르기');
        check(wave?.big === big && snap?.big === big && wave.x === snap.x && wave.y === snap.y &&
          wave.L === 0 && snap.L === 1 && snap.dur < wave.dur, '같은 자리에서 터지는 파문');
      },
      seongdol({big, all, at, beats, check, frames}) {
        const [gate] = all('sd_gate');
        check(gate?.big === big && gate.i === beats.length - 1, '돌문이 닫히는 박자');
        beats.forEach((e, i) => {
          const [shock] = at(i, 'sd_stone'), [chips] = at(i, 'sd_chip');
          check(shock && !!shock.stomp === (big && !!e.last) && !!shock.fin === !!e.last, '발 구르기 ' + i);
          const ids = frames[i].filter(v => v.t === 'buff' && v.s === 'shd').map(v => v.id);
          check(chips && chips.pts.filter(p => !p.ward).map(p => p.tid).join() === e.ids.join(), '문에 닿은 적');
          check(chips && chips.pts.filter(p => p.ward).map(p => p.tid).sort().join() === ids.sort().join(), '보호막을 받은 아군');
        });
      },
      nol({big, all, at, beats, check}) {
        const fires = at(0, 'nl_beacon'), balls = all('nl_ball'), [ship] = at(0, 'nl_ship');
        check(ship?.big === big && fires.length === (big ? 3 : 1) &&
          fires.length === all('nl_signal').length && at(0, 'nl_line').length === +big, '신호 화살과 봉화');
        check(balls.length === beats.length - 1, '함포 발사 수');
        beats.slice(1).forEach((e, i) => {
          const blooms = at(i + 1, 'nl_bloom'), ball = balls[i], flower = big && !!e.last;
          const point = big ? e.last ? ship : fires[i] : fires[0];
          check(point && ball && ball.x === point.x && ball.y === point.y &&
            blooms.length === (flower ? 2 : 1) && blooms.every(p =>
              p.x === ball.x && p.y === ball.y && !!p.flower === flower), '봉화와 착탄 ' + i);
          check(blooms.some(p => p.L === 1 && !p.ground) &&
            blooms.some(p => p.L === 0 && p.ground) === flower, '불꽃과 바닥 꽃잎 ' + i);
        });
      },
    };

    const cancelled = [
      'ym_build', 'ym_bow', 'ym_shot', 'zg_wind', 'zg_stones', 'jb_strait',
      'jb_wake', 'gj_cut', 'gj_ghost', 'dk_land', 'dv_walk', 'dv_step',
      'wd_thread', 'wd_crows', 'fl_bolt', 'fl_return', 'po_snap', 'po_ring',
      'sd_stone', 'sd_chip', 'nl_ship', 'nl_line', 'nl_ball', 'nl_beacon',
      'nl_bloom'
    ];
    function run(id, big, cancel) {
      const w = D.WI[id], sid = D.wiUlt(id, big), skill = D.SKILLS[sid];
      const s = D.skillSample(w.cls, w, sid, true), m = s.sim;
      const cv = document.createElement('canvas'), v = new D.View(cv);
      v.setScene(m, {rows:s.rows, theme:'grass', seed:61, season:1, pois:[], decor:[]});
      v.W = cv.width = 320; v.H = cv.height = 232;
      v.trans = v.focus = null; v.onScreen = () => true;
      const seen = new Set(), beats = [], batch = [], frames = [], turns = [];
      const check = (ok, label) => { if (!ok) bad.add(sid + (cancel ? ' 중단 ' : ' ') + label); };
      v.sfx = name => check(D.Audio.has(name), '효과음 ' + name);
      const all = kind => [...seen].filter(p => p.k === kind);
      const at = (i, kind) => (batch[i] || []).filter(p => p.k === kind);
      let stopped = false, zone;
      const end = 115;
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
          if (e.t === 'zone') zone = e;
          if (e.t === 'seqEnd' && e.cancel) stopped = true;
          if (e.t === 'beat') {
            beats.push(e); batch.push(fresh); frames.push(events);
            if (id === 'xiangyu') turns.push(all('xy_pike')[0]?.count);
          }
        }
      }
      for (const name of Object.keys(v.sfxT)) check(D.Audio.has(name), '강조음 ' + name);
      check(stopped === cancel && beats.length === (cancel ? 0 : skill.beats.length), '박자 수');
      if (!cancel) tests[id]({big, all, at, skill, beats, check, zone, frames, turns, v, wearer:v.vu[m.heroId]});
      else check(cancelled.every(k => !all(k).length), '중단 뒤 남은 타격');
    }
    for (const id of Object.keys(tests)) for (const big of [false, true]) {
      run(id, big, false); run(id, big, true);
    }
    if (stat.err !== err || stat.over !== over) bad.add('그림 오류 또는 한도 초과');
    if (JSON.stringify(D.G.save) !== save) bad.add('저장 변경');
    return [...bad];
  });
  L.assert(!failures.length, '그림과 실제 판정 ' + failures.join(', '));
};
