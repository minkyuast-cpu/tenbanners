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
      huatuo({big, all, at, history, check, v}) {
        const [bud] = all('hu_bud'), [moth] = all('hu_moth');
        const phases = history.filter(e => e.t === 'sk2State' && e.s === 'hu_moth');
        check(bud?.big === big && phases.length === 2 && phases[0].on && !phases[1].on &&
          moth?.tid === phases[0].id && !v.skfx.includes(moth) && phases[0].dur === (big ? 2.1 : 2.3), '나비가 깨어나고 거두어지는 때');
        check(at(1, 'hu_queen').length === +big && all('hu_queen').length === +big, '두 번째 회복에 큰 나비');
      },
      jeongyakyong({all, at, skill, beats, frames, big, check}) {
        const [hook] = all('jk_hook'), cranes = all('jk_crane');
        const pulled = frames[0].filter(e => e.t === 'knock' && e.pull).map(e => e.id);
        check(pulled.length && hook?.rig.ids.join() === pulled.join(), '밧줄로 끌려온 적');
        check(cranes.length === (big ? 4 : 2) && cranes.every(p =>
          p.rig === hook.rig && p.drop === skill.beats[p.order]), '도르래가 풀리는 순서');
        beats.slice(1).forEach((e, i) => {
          const [stone] = at(i + 1, 'jk_land');
          check(stone?.x === hook.x && stone.y === hook.y && !!stone.fin === !!e.last, '성돌 낙하 ' + i);
        });
      },
      byeol({all, beats, big, skill, check}) {
        const [sky] = all('by_star'), [land] = all('by_shadow');
        check(sky && land && sky.x === land.x && sky.y === land.y && !sky.ox && !sky.oy &&
          land.hit === sky.hit && sky.hit.length === beats.length, '별 그림자와 착탄');
        check(sky?.delay === skill.fall.delay && sky.stars.map(q => q[4]).join() ===
          (big ? '0,2,4,3,1' : '0,1'), '바깥에서 가운데로');
        beats.forEach((e,i) => check(Math.abs(sky.hit[i] - sky.delay - skill.beats[i]) < .09, '별이 닿은 때 ' + i));
      },
      earhart({all, big, beats, skill, wearer, check, v}) {
        const [flight] = all(big ? 'ea_cage' : 'ea_plumes'), guard = all('ea_guard');
        check(flight && flight.at.join() === skill.beats.join() &&
          flight.hit === beats.length - 1 && flight.to.map(q => q.tid).sort().join() === beats[0].ids.slice().sort().join(), '붉은 깃의 왕복 대상과 박자');
        const allies = guard.map(p => v.sim.byId[p.tid]);
        check(guard.length === (big ? 2 : 1) && allies.every(u => D.sk2.has(u, 'ea_guard')), '보호받는 아군');
        const foe = v.sim.units.find(u => u.side !== wearer.u.side && !u.dead);
        if (!foe) return check(false, '깃을 깨는 상대');
        for (const u of allies) {
          v.sim.hurt(u, 1, foe, {type:'phys'});
          v.sim.update(.04);
          v.frame(.04, v.sim.drain());
          check(!D.sk2.has(u, 'ea_guard') && v.skfx.some(p => p.k === 'ea_block_go' &&
            p.x === u.x && p.y === u.y), '아군이 맞은 자리에서 부서지는 깃');
        }
      },
      kimyusin({all, big, beats, zone, check}) {
        const [peaks] = all('ky_peaks'), roads = all('ky_road');
        check(peaks?.big === big && peaks.n === beats.length - 1 &&
          peaks.at.length === peaks.n && peaks.at.every((t,i) => t < (peaks.at[i+1] ?? peaks.fin)), '솟는 순서와 돌파');
        check(roads.length === +big && roads.every(p => p.zid === zone?.zid &&
          p.dur === zone.dur && JSON.stringify(p.tiles) === JSON.stringify(zone.tiles)), '돌파한 자리에만 남는 길');
      },
      zhangfei({big, all, at, beats, wearer, check}) {
        const [spear] = all('zf_spear'), deck = all('zf_bridge'), guard = wearer.attire;
        const buff = wearer.u.buffs.ctr;
        check(buff?.p === (big ? 60 : 40) && guard?.buff === buff &&
          guard.keep(guard.a, wearer) && !guard.keep(guard.a, {u:{buffs:{ctr:{...buff}}}}), '되치기를 바꾸면 거두는 창끝');
        check(spear?.tid === wearer.u.id && spear.fin && deck.length === +big &&
          deck.every(p => p.L === 0 && p.fin), '호령과 무너지는 다리');
        beats.forEach((e,i) => {
          const [echo] = at(i, 'zf_roar');
          check(echo?.twice === (big && !!e.last) && echo.pts.length === e.ids.length, '호령의 파동 ' + i);
        });
      },
      gwanggaeto({big, all, at, beats, frames, check}) {
        const [land] = all('gw_land'), last = beats.length - 1;
        check(land?.fin && land.big === big && land.to > land.from, '마지막 경계까지 확장');
        check(at(last, 'gw_stele').length === +big &&
          all('gw_stele').length === +big, '마지막에 세우는 비석');
        beats.forEach((e,i) => {
          const [rush] = at(i, 'gw_charge');
          check(rush?.fin === e.last && rush.n === (big && e.last ? 8 : 4), '바깥을 향한 창 ' + i);
          const riders = frames[i].filter(q => q.t === 'sk2Pet' && q.pet === 'gw_rider');
          check(riders.length === (e.last ? 1 : 0) && riders.every(q => q.ids.length === (big ? 3 : 2)), '철갑 기병 등장 ' + i);
        });
      },
      agwi({all, at, beats, big, check}) {
        const [table] = all('ag_table'), [ice] = at(0, 'ag_freeze');
        check(ice && table?.seq === ice.seq && ice.seq.beat === beats.length - 1, '멈춘 판의 마지막 박자');
        check(all('ag_eyes').length === +big && all('ag_hand').length === +big, '숨긴 패와 그림자');
        check(all('ag_cold').length === 3, '세 번 스치는 찬 바람');
        beats.slice(1).forEach((e, n) => {
          const [p] = at(n + 1, big && e.last ? 'ag_hand' : 'ag_cold');
          check(p?.idx === n + 1 && e.ids.includes(p.tid), '패가 멈춘 대상 ' + n);
        });
      },
      haewonmaek({all, at, beats, big, check}) {
        const [wind] = all('hw_vortex'), n = beats.length;
        check(wind?.a.big === big && wind.a.done && all('hw_sweep').length === n &&
          all('hw_sweep')[0].pre, '칼바람이 일어난 뒤 마지막 일격');
        beats.slice(0, -1).forEach((e,i) => {
          const [cut] = at(i, 'hw_sweep');
          check(cut?.i === i && cut.a === wind.a, '회오리가 쓸고 간 횟수 ' + i);
        });
        const [rise] = at(n-2, 'hw_blade'), [end] = at(n-1, 'hw_blade');
        check(rise && !rise.fin && end?.fin && rise.a === end.a, '막타 직전 들어 올린 칼');
      },
      captainhook({all, at, big, beats, check, frames, pulses}) {
        const [deck] = all('hk_deck'), [hook] = all('hk_hook');
        const guns = frames[0].find(e => e.t === 'sk2Pet'), fuses = at(0, 'hk_fuse');
        check(deck?.a.big === big && hook?.a === deck.a && deck.a.ready < deck.a.shot &&
          all('hk_flag').length === +big, '갑판과 쇠갈고리, 각성의 깃발');
        check(at(1, 'hk_salvo').length === beats[1].ids.length && !at(0, 'hk_salvo').length, '두 번째 박자에 피격');
        check(fuses.length === (big ? 3 : 1) &&
          fuses.map(p => p.uid).join() === guns?.ids.join(), '대포마다 붙는 심지');
        const smoke = all('hk_smoke');
        check(pulses.length >= fuses.length && smoke.length === pulses.length &&
          smoke.every((p,i) => p.uid === pulses[i].id && p.x === pulses[i].x &&
            p.y === pulses[i].y), '실제 발사한 포구에만 연기');
      },
      jeanne({all, beats, big, check, frames, v}) {
        const [flag] = all('jd_flag');
        check(flag?.big === big && flag.ward < flag.fin &&
          flag.ids.join() === beats[1].ids.join(), '깃발을 따라 보호받은 아군');
        const e = frames[1].find(q => q.t === 'sk2Pet' && q.pet === 'jn_flag');
        const post = e && v.sim.byId[e.ids[0]];
        check(big ? post && flag.land[0] === post.x * 16 + 8 &&
          flag.land[1] === post.y * 16 + 14 : !e && !flag.land, '실제 세워진 깃대 위치');
      },
      tigress({big, all, at, frames, beats, check}) {
        const last = beats.length - 1;
        check(all('tg_wind').length === 2 && at(last - 1, 'tg_wind').length === 1, '두 번째 힘 모으기');
        beats.forEach((e,i) => {
          const [mark] = at(i, 'tg_mark');
          check(mark?.tid === e.ids[0] && mark.fin === e.last &&
            !!mark.push === frames[i].some(h => h.t === 'knock' && h.id === mark.tid), '주먹이 닿은 자리와 밀려난 거리 ' + i);
        });
        check(at(last, 'tg_ground').length === (big ? 0 : 1), '기본 막타에 땅을 쪼개기');
      },
    };

    const cancelled = [
      'ym_build', 'ym_bow', 'ym_shot', 'zg_wind', 'zg_stones', 'jb_strait',
      'jb_wake', 'gj_cut', 'gj_ghost', 'dk_land', 'dv_walk', 'dv_step',
      'wd_thread', 'wd_crows', 'fl_bolt', 'fl_return', 'po_snap', 'po_ring',
      'sd_stone', 'sd_chip', 'nl_ship', 'nl_line', 'nl_ball', 'nl_beacon',
      'nl_bloom', 'hu_moth', 'hu_queen', 'jk_land', 'ea_guard', 'ea_block_go',
      'ky_road', 'zf_roar', 'gw_charge', 'gw_stele', 'ag_freeze', 'ag_eyes',
      'ag_cold', 'ag_hand', 'hw_blade', 'hk_salvo', 'hk_fuse', 'hk_smoke',
      'tg_ground', 'tg_mark'
    ];
    function run(id, big, cancel, openLane = false) {
      const w = D.WI[id], sid = D.wiUlt(id, big), skill = D.SKILLS[sid];
      const s = D.skillSample(w.cls, w, sid, true), m = s.sim;
      const caster = m.byId[m.heroId], start = caster.x;
      if (openLane) {
        const tip = start + skill.len;
        const last = m.units.find(u => u.x === tip && u.y === caster.y);
        if (last) m.moveTo(last, tip, last.y + 2);
      }
      const cv = document.createElement('canvas'), v = new D.View(cv);
      v.setScene(m, {rows:s.rows, theme:'grass', seed:61, season:1, pois:[], decor:[]});
      v.W = cv.width = 320; v.H = cv.height = 232;
      v.trans = v.focus = null; v.onScreen = () => true;
      const seen = new Set(), history = [], pulses = [], beats = [], batch = [], frames = [], turns = [];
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
          if (e.t === 'sk2Pulse') pulses.push(e);
          if (e.id !== m.heroId) continue;
          history.push(e);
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
      if (id === 'kimyusin' && !cancel) {
        check(caster.x === start + (openLane ? skill.len : 0) &&
          history.filter(e => e.t === 'leap').length === +openLane, '막힌 끝칸과 열린 끝칸');
      }
      if (!cancel) tests[id]({big, all, at, skill, beats, history, pulses, check, zone, frames, turns, v, wearer:v.vu[m.heroId]});
      else check(cancelled.every(k => !all(k).length), '중단 뒤 남은 타격');
    }
    for (const id of Object.keys(tests)) for (const big of [false, true]) {
      run(id, big, false); run(id, big, true);
      if (id === 'kimyusin') run(id, big, false, true);
    }
    if (stat.err !== err || stat.over !== over) bad.add('그림 오류 또는 한도 초과');
    if (JSON.stringify(D.G.save) !== save) bad.add('저장 변경');
    return [...bad];
  });
  L.assert(!failures.length, '그림과 실제 판정 ' + failures.join(', '));
};
