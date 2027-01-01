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
      storm({big, all, at, frames, check}) {
        const [cloud] = all('st_cloud'), [bolt] = at(1, 'st_jump'), [back] = at(2, 'st_jump');
        const chain = frames[1].filter(e => e.t === 'chain');
        check(cloud?.big === big && cloud.rain != null && !at(0, 'st_jump').length, '먼저 젖은 뒤 벼락');
        check(chain.length > 0 && bolt?.pts.length === 1 + chain.length && !bolt.back, '튄 적 수만큼 번개');
        check(big ? back?.back && back.from === bolt?.pts.at(-1) : !back, '각성 벼락은 마지막 적에서 되돌아오기');
      },
      jonsnow({big, all, at, beats, zone, check}) {
        const [ice] = all('jon_field');
        check(ice && zone && ice.zid === zone.zid && ice.dur === zone.dur &&
          JSON.stringify(ice.tiles) === JSON.stringify(zone.tiles), '실제 눈보라가 남은 칸과 시간');
        check(at(0, 'jon_ridge')[0]?.big === big && all('jon_wolf').length === +big, '얼음 능선과 각성 때만 도는 흰 늑대');
        check(at(beats.length - 1, 'jon_cleave')[0]?.big === big, '마지막에 내리긋는 칼날');
      },
      nobara({big, all, at, beats, check}) {
        const [doll] = all('nb_doll');
        check(doll?.fin && doll.next === beats.length && all('nb_nail').length === 3, '못 세 개와 망치');
        beats.forEach((e, i) => {
          const [p] = at(i, i < 3 ? 'nb_nail' : 'nb_echo');
          check(p?.tid === e.ids[0] && p.big === big && (i < 3 ? p.ring != null : p.fin === e.last), '못과 울림이 닿은 적 ' + i);
        });
      },
      alexander({big, all, at, beats, check}) {
        const [loop] = at(0, 'q4al_knot'), [blade] = at(0, 'q4al_sword');
        const end = beats.length - 1;
        check(loop?.n === (big ? 3 : 2) && (big ? !blade : blade?.strike), '매듭 수와 한 칼');
        check(at(end, 'q4al_cut')[0]?.big === big && all('q4al_ride').length === (big ? 2 : 1), '매듭이 끊기는 때와 돌진');
        if (big) {
          for (let i = 1; i <= end; i++) check(at(i, 'q4al_stab').length === 1, '창이 닿는 때 ' + i);
          check(at(end, 'q4al_stab')[0]?.big && at(3, 'q4al_ride')[0]?.pass, '각성 마지막 돌진');
        }
      },
      nightingale({big, all, at, frames, check}) {
        check(all('ng_lamps')[0]?.big === big && all('night_glow').length > 0, '첫 등불과 집중 치료');
        frames.forEach((events, i) => {
          const healed = [...new Set(events.filter(e => e.t === 'heal' && e.v > 0 && !e.drain).map(e => e.id))];
          const tid = events.find(e => e.t === 'mend')?.tid;
          const rings = at(i, 'ng_mend'), focus = at(i, 'night_glow');
          check(healed.length ? JSON.stringify(rings[0]?.to) === JSON.stringify(healed) : !rings.length, '실제 회복한 아군 ' + i);
          check(healed.includes(tid) ? focus[0]?.tid === tid : !focus.length, '집중 치료를 받은 자리 ' + i);
        });
        const [speed] = at(0, 'ng_quick');
        check(speed?.buffs.length && speed.buffs.every(b => b.p === (big ? 30 : 20)), '빠른 공격이 남은 동안의 심지');
      },
      stark({all, at, beats, big, check}) {
        const [axe] = all('stark_axe');
        check(axe?.big === big && axe.done && axe.n === (big ? 3 : 1), '도끼를 내려친 횟수');
        beats.forEach((e, i) => {
          const [split] = at(i, 'stark_rift'), [vent] = at(i, 'stark_vent');
          const tip = e.tiles.at(-1);
          check(split?.len === e.tiles.length && split.fin === e.last, '판정 칸에 맞춘 바위 틈 ' + i);
          check(e.last ? vent?.x === tip[0] && vent.y === tip[1] : !vent, '마지막 칸에서만 분출 ' + i);
        });
      },
      akainu({big, all, at, beats, check, zone, skill}) {
        const [sea] = all('ak_sea'), [rain] = at(1, 'ak_hail');
        check(zone && sea && sea.zid === zone.zid && sea.dur === zone.dur &&
          JSON.stringify(sea.tiles) === JSON.stringify(zone.tiles), '용암이 남는 칸과 시간');
        check(big ? rain?.dur === skill.beats[2] - skill.beats[1] : !rain, '두 번째 분출부터 유성까지');
        beats.forEach((e, i) => {
          const [p] = at(i, 'ak_vent');
          check(p?.beat === i && p.big === big, '분화구 ' + i);
        });
      },
      seosan({big, all, at, check, v, frames, skill}) {
        const [ring] = at(0, 'ss_beads'), state = ring?.ss;
        check(state?.big === big && ring.dur === skill.eff[2].dur && all('ss_swords').length === +big, '염주 수명과 검');
        const guards = frames[0].filter(e => e.t === 'buff' && e.s === 'ctr');
        check(guards.length && state?.gifts.length === guards.length, '실제 반격을 얻은 사람 수');
        for (const {id} of guards) {
          const w = v.vu[id], attire = D.ultMotion.worn(v, w);
          check(attire && attire.a === state && attire.buff === w.u.buffs.ctr && !attire.riposte, '실제 반격 전 염주만 착용');
          if (!attire) continue;
          w.u.buffs.ctr = {...attire.buff};
          check(!D.ultMotion.worn(v, w), '다른 반격으로 바뀌면 염주 풀기');
        }
      },
      saruman({big, all, at, beats, check}) {
        const [call] = all('sm_voice'), [pull] = at(0, 'sm_pull');
        check(call && pull && call.x === pull.x && call.y === pull.y && pull.big === big, '같은 곳으로 이끄는 목소리');
        for (let i = 1; i < beats.length; i++) {
          const [p] = at(i, big ? 'sm_fire' : 'sm_quake');
          check(p && p.fin === beats[i].last && p.pts.length === beats[i].ids.length, '지진과 불이 닿은 곳 ' + i);
        }
      },
      curie({big, all, at, zone, history, skill, check}) {
        const [glass] = all('cu_vial'), [shards] = at(0, 'cu_shatter'), [light] = at(0, 'cu_glow');
        check(glass && shards && !shards.fin && light?.big === big && shards.x === light.x && shards.y === light.y, '약병이 깨진 자리');
        const hazard = history.find(e => e.t === 'hazard' && e.k === 'poison');
        check(light?.dur === skill.eff[2].dur && light.cells.length > 0 && light.cells.length === hazard?.tiles.length, '빛이 남는 시간');
        const waves = all('cu_pulse');
        check(big ? zone && waves.length === 4 && waves.every(p => p.zid === zone.zid) : !zone && !waves.length, '각성 때만 기력을 빼앗는 파동');
        check(all('cu_shatter').filter(p => p.fin).length === +big, '각성 때만 마지막에 빛나는 결정');
      },
      goni({big, all, at, beats, check}) {
        check(all('go_mat').length === 1 && all('go_peek').length === 1 && all('go_fly').length === 3, '담요를 편 뒤 세 번 던지는 패');
        check(all('go_last').length === +big && all('go_moon').length === +big, '각성 때 마지막 패에서 나오는 달');
        beats.forEach((e, i) => {
          const hits = at(i, 'go_stamp');
          check(hits.length === e.ids.length && hits.every(p => p.idx === i && e.ids.includes(p.tid)), '패가 닿은 적 ' + i);
        });
      },
      hisoka({big, all, at, check}) {
        const [wind] = all('hi_reel'), [snap] = at(1, 'hi_snap');
        check(wind?.big === big && snap?.big === big && !at(0, 'hi_snap').length, '두 번째 박자에 줄 당김');
        check(all('hi_gum').length >= 2, '껌으로 이은 적');
        check(all('hi_cloth').length === +big && all('hi_rock').length === +big, '각성 때만 천을 걷고 바위를 당김');
      },
      luffy({big, all, at, skill, beats, check}) {
        const salvo = all('lf_fists');
        check(salvo.length === 6 && salvo[0].i === -1 && salvo[0].span === skill.beats[0], '첫 주먹을 당기는 구간');
        check(beats.length === 5, '주먹 다섯 묶음');
        beats.forEach((e, i) => {
          const a = at(i, 'lf_fists'), p = a[0];
          check(a.length === 1 && p.i === i && p.tid === e.ids[0] && p.fire === big, '실제 표적에 주먹 ' + i);
          check(p?.fin === e.last && e.last === (i === 4), '끝에만 손바닥 ' + i);
        });
      },
      jeongpyeonggu({big, all, at, beats, check}) {
        const wings = all('jp_wing'), rocks = all('jp_rock');
        check(wings.length === 2 && wings[0].rig === wings[1].rig && wings[0].rig.big === big, '비거와 그림자');
        check(rocks.length === beats.length, '박자마다 한 발씩 싣기');
        beats.forEach((e, i) => {
          const rock = rocks.find(p => p.i === i), [land] = at(i, 'jp_land');
          check(rock && land?.rig === rock.rig && land.dx === rock.dx && land.fin === e.last &&
            rock.heavy === (big && e.last), '돌의 낙하 지점과 막타 ' + i);
        });
      },
      robinhood({big, all, at, beats, history, check}) {
        const shots = all('rh_shot'), bows = all('rh_bow');
        check(bows.length === beats.length && shots.length === beats.length, '활을 당기고 놓은 횟수');
        check(shots.reduce((n, p) => n + p.pts.length - 1, 0) === history.filter(e => e.t === 'chain').length,
          '실제 연쇄 수');
        beats.forEach((e, i) => {
          const [shot] = at(i, 'rh_shot');
          check(shot?.tid === e.ids[0] && shot.gold === (big && e.last) &&
            shot.split === (i > 0 && shots[i - 1].tid === shot.tid), '같은 표적에 꽂힌 화살만 쪼개기 ' + i);
        });
      },
      giyu({big, all, at, beats, check}) {
        check(all('gy_drop').length === 1 && at(0, 'gy_calm').length === 1, '물방울과 반격 자세');
        check(at(1, 'gy_dragon').length === +big, '각성 연타의 물살');
        check(at(beats.length - 1, 'gy_cut')[0]?.big === big && all('gy_cut').length === 1, '물가르기 한 번');
      },
      shoto({big, all, at, skill, frames, check}) {
        const [front] = all(big ? 'sh_berg' : 'sh_run'), [burst] = at(1, 'sh_burst');
        check(front?.go === skill.beats[0] && front.hit === skill.beats[1], '빙벽과 발화 시점');
        check(burst?.big === big && burst.dir === front.dir && all('sh_burst').length === 1, '갈라진 방향으로 터지기');
        const [half] = at(1, 'sh_half');
        const state = frames[1].find(e => e.t === 'sk2State' && e.s === 'sh_half' && e.on);
        check(state && state.dur === skill.eff.find(e => e.s === 'sh_half').dur &&
          half?.tid === state.id && half.dur === state.dur + 0.2, '반쪽 땅의 수명과 화면 여유 시간');
      },
      mihawk({big, all, at, skill, check}) {
        const [aim] = all('mh_aim'), [cut] = at(0, 'mh_cut'), [scar] = at(1, 'mh_scar');
        check(aim?.big === big && aim.dur === skill.beats[0], '칼끝이 닿기 전까지 겨누기');
        check(cut?.big === big && scar?.big === big && scar.a === cut.a && !at(0, 'mh_scar').length, '두 번째 박자에 바닥이 갈라짐');
      },
      sasha({big, all, at, beats, check}) {
        const [bait] = all('ss_bait'), rain = all('ss_rain');
        check(bait?.pot === big && rain.length === beats.length - 1, '감자와 솥, 화살비 횟수');
        rain.forEach((p, i) => {
          check(at(i, 'ss_rain')[0] === p && p.land != null && p.fin === beats[i + 1].last, '다음 박자에 꽂히는 화살 ' + i);
        });
      },
      gambit({big, all, at, beats, check}) {
        const [deck] = all('gb_cards');
        const waves = beats.slice(0, big ? 3 : 2), targets = waves.flatMap(e => e.ids);
        check(deck?.big === big && deck.dealt === waves.length - 1 &&
          targets.every(id => deck.ctx.hand[id] === targets.filter(t => t === id).length), '실제 표적마다 꽂힌 카드 수');
        check(at(2, 'gb_fall').length === +big && all('gb_fall').length === +big, '각성의 마지막 한 장');
      },
      grogu({big, all, at, beats, frames, check}) {
        const [lift] = all('gg_lift');
        check(lift?.big === big && all('gg_still').length === +big, '공중에 멈춘 물체');
        beats.forEach((e, i) => {
          const heals = frames[i].filter(v => v.t === 'heal' && v.v > 0);
          const glow = at(i, 'gg_glow');
          check(glow.filter(p => p.heal).length === heals.length &&
            heals.every(v => glow.some(p => p.heal && p.tid === v.id)), '체력을 받은 자리 ' + i);
          check(glow.every(p => p.focus === !!i && p.ward === (!i && lift.a.party.includes(p.tid))), '보호막과 후속 회복');
        });
        check(lift?.a.party.length > 0, '처음 보호한 동료');
      },
      maitogai({big, all, at, zone, skill, check}) {
        const [coil] = all('mg_coil'), [gust] = at(0, 'mg_steam'), [haze] = all('mg_haze');
        check(coil?.big === big && coil.dur === skill.beats[0] && gust?.big === big && gust.len > 0, '출발과 돌파');
        check(big ? zone && haze?.zid === zone.zid && haze.dur === zone.dur && haze.tiles.length === zone.tiles.length :
          !haze && !zone, '각성의 열기가 머무는 칸');
      },
      crong({big, all, at, beats, check}) {
        const swings = all('cr_tail').filter(s => !s.pre);
        check(swings.length === (big ? 3 : 2) && swings.every((p, i) => !i || p.dir === -swings[i - 1].dir),
          '번갈아 휘두르는 방향과 횟수');
        beats.forEach((e, i) => {
          const stomp = big && i < 3;
          check(at(i, 'cr_turf').length === +(stomp || e.last) && at(i, 'cr_tail').length === +!stomp &&
            at(i, 'cr_leaves').length === +e.last, '발 구르기와 마지막 낙엽 ' + i);
        });
      },
      light({big, all, beats, check}) {
        const [page] = all('lt_book');
        check(page?.big === big && page.fin > 0 && (page.turn != null) === big, '종이가 넘어가는 박자');
        check(all('lt_sand').length >= beats.length, '모래가 흐르는 예약마다 한 개');
      },
      mori({big, all, at, beats, check}) {
        const [wind] = all('mr_gale'), [air] = all('mr_air');
        const [land] = at(beats.length - 1, 'mr_break');
        check(wind && wind.a === air?.a && wind.a.tid === beats.at(-1).ids[0] && wind.a.done, '마지막 타격까지 쫓는 돌풍');
        check(land?.big === big && all('mr_break').length === 1 &&
          at(beats.length - 1, 'mr_scale')[0]?.n === (big ? 4 : 2), '착지 충격과 비늘');
      },
    };

    const cancelled = [
      'jp_land', 'rh_shot', 'gy_cut', 'gy_dragon',
      'sh_burst', 'sh_half', 'mh_cut', 'mh_scar', 'ss_rain',
      'gb_fall', 'gb_charge',
      'gg_glow', 'mg_steam', 'mg_print', 'mg_haze',
      'cr_leaves', 'cr_turf', 'lt_sand',
      'mr_break', 'mr_scale',
      'ym_build', 'ym_bow', 'ym_shot', 'zg_wind', 'zg_stones', 'jb_strait',
      'jb_wake', 'gj_cut', 'gj_ghost', 'dk_land', 'dv_walk', 'dv_step',
      'wd_thread', 'wd_crows', 'fl_bolt', 'fl_return', 'po_snap', 'po_ring',
      'sd_stone', 'sd_chip', 'nl_ship', 'nl_line', 'nl_ball', 'nl_beacon',
      'nl_bloom', 'hu_moth', 'hu_queen', 'jk_land', 'ea_guard', 'ea_block_go',
      'ky_road', 'zf_roar', 'gw_charge', 'gw_stele', 'ag_freeze', 'ag_eyes',
      'ag_cold', 'ag_hand', 'hw_blade', 'hk_salvo', 'hk_fuse', 'hk_smoke',
      'tg_ground', 'tg_mark',
      'st_jump', 'jon_field', 'jon_wolf', 'jon_ridge', 'jon_cleave', 'nb_nail', 'nb_echo',
      'q4al_knot', 'q4al_stab', 'q4al_cut', 'ng_mend', 'night_glow', 'ng_quick', 'stark_rift', 'stark_vent',
      'ak_sea', 'ak_vent', 'ak_hail', 'ak_slag', 'ss_beads', 'sm_pull', 'sm_quake', 'sm_fire',
      'cu_glow', 'cu_pulse', 'cu_shatter', 'go_fly', 'go_last', 'go_moon', 'go_stamp', 'hi_gum', 'hi_rock', 'hi_snap'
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
      const delayed = [];
      const check = (ok, label) => { if (!ok) bad.add(sid + (cancel ? ' 중단 ' : ' ') + label); };
      v.sfx = name => check(D.Audio.has(name), '효과음 ' + name);
      const all = kind => [...seen].filter(p => p.k === kind);
      const at = (i, kind) => (batch[i] || []).filter(p => p.k === kind);
      let stopped = false, zone;
      const end = id === 'curie' || id === 'light' ? 185 : 115;
      for (let frame = -10; frame <= end; frame++) {
        m.update(.04);
        if (!frame) check(s.cast(), '첫 시전');
        if (cancel && frame === 1) m.seqClear();
        const events = m.drain();
        v.frame(.04, events);
        const fresh = v.skfx.filter(p => !seen.has(p));
        fresh.forEach(p => seen.add(p));
        for (const e of events) {
          if (e.t === 'wiDoom' || e.t === 'wiDoomEnd') delayed.push([e, v.gclk]);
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
      if (!cancel && (id === 'light' || id === 'gambit')) {
        const marks = all(id === 'light' ? 'lt_sand' : 'gb_charge');
        const started = delayed.filter(([e]) => e.t === 'wiDoom');
        const ended = delayed.filter(([e]) => e.t === 'wiDoomEnd');
        check(started.length && marks.length === started.length && ended.length === started.length, '예약 수와 종료 수');
        check(new Set(marks.map(p => p.mark)).size === started.length, '겹친 표식도 예약별로 분리');
        for (const [seed] of started) {
          const mark = marks.find(p => p.a.seed === seed);
          check(mark?.tid === seed.id && mark.a.big === big &&
            ended.some(([e, t]) => e.id === seed.id && t === mark.a.breakAt), '예약이 터진 자리와 시각 ' + seed.id);
        }
      }
      if (!cancel) tests[id]({big, all, at, skill, beats, history, pulses, check, zone, frames, turns, v, wearer:v.vu[m.heroId]});
      else {
        check(cancelled.every(k => !all(k).length), '중단 뒤 남은 타격');
        if (id === 'luffy') check(all('lf_fists').every(p => p.i === -1 && p.t >= p.dur), '당기던 주먹 회수');
      }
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
