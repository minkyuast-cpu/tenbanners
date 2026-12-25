// 「위인의 특색」 시험 (390×844 · 320 폭)
//   W=390 H=844 DSF=2 OUT=<폴더> PAGE=<…/dist/test.html> node tools/shot.js tools/t_herostats.js
//   ① 지키는 셈 셋: 한 사람의 곱 1.00(±1%) · 병과마다 칸 평균 1.00(±1.5%) · 칸마다 80~125 (행동 회복 92~108)
//   ② 같은 위인은 어디서나 같은 몸: 부대 사양 · 들판 · 시나리오 · 연습 결투 · 기술 구경 · 전당 기록 · 갱도의 위인 · 주간 도전. 표에 없는 위인은 병과 기본
//   ③ 「특색」 한 줄: 숫자와 맞는다 · 도감과 비교 화면과 소환 연출에 나온다 · 390 과 320 폭에서 넘치지 않는다
'use strict';
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  const closeAll = async () => { await L.closeAll(page); for (let i = 0; i < 12; i++) { if (!(await ev(() => !!(DS.cineBusy && DS.cineBusy())))) break; await ev(() => DS.cineSkip()); await sleep(250); } };
  await L.newGame(page, { cls: 'inf', name: '한울' });
  await closeAll();
  await ev(() => { DS.G.quiet = true; DS.Audio && DS.Audio.set && DS.Audio.set({ sfx: false, bgm: false }); });

  // ① 셈 셋 (표에 없는 위인은 1.00 으로 친다 · 다른 가지가 위인을 더하거나 id 를 바꿔도 이 셈은 그대로 서야 한다)
  let c = await ev(() => {
    var out = { n: DS.WI_LIST.length, has: 0, bad: [], orphan: [], cls: {} }, by = {};
    Object.keys(DS.WI_STAT).forEach(function (id) { if (!DS.WI[id]) out.orphan.push(id); });
    DS.WI_LIST.forEach(function (w) {
      var raw = DS.WI_STAT[w.id], k = DS.wiStat(w.id);
      if (raw && !k) out.bad.push('unreadable ' + w.id);
      if (k) out.has++; else k = { hp: 1, at: 1, df: 1, rs: 1, sp: 1 };
      var four = k.hp * k.at * k.df * k.rs, all = four * k.sp;      // 값 치르기: 행동 회복 1% = 공격 1% (엔진의 게이지가 spd 에 곧게 비례한다)
      if (Math.abs(all - 1) > 0.01) out.bad.push('budget ' + w.id + ' ' + all.toFixed(4));
      if (k.sp === 1 && Math.abs(four - 1) > 0.01) out.bad.push('four ' + w.id + ' ' + four.toFixed(4));
      ['hp', 'at', 'df', 'rs'].forEach(function (s) { if (k[s] < 0.80 - 1e-9 || k[s] > 1.25 + 1e-9) out.bad.push('range ' + w.id + ' ' + s + ' ' + k[s]); });
      if (k.sp < 0.92 - 1e-9 || k.sp > 1.08 + 1e-9) out.bad.push('speed ' + w.id + ' ' + k.sp);
      (by[w.cls] = by[w.cls] || []).push(k);
    });
    Object.keys(by).forEach(function (cl) {
      out.cls[cl] = by[cl].length;
      ['hp', 'at', 'df', 'rs', 'sp'].forEach(function (s) { var m = by[cl].reduce(function (a, k) { return a + k[s]; }, 0) / by[cl].length; if (Math.abs(m - 1) > 0.015) out.bad.push('mean ' + cl + ' ' + s + ' ' + m.toFixed(4)); });
    });
    return out;
  });
  if (c.orphan.length) console.log('note: table rows without a hero (renamed ids?): ' + c.orphan.join(', '));
  A(c.n >= 390 && c.has === c.n, c.has + ' of ' + c.n + ' heroes have their own spread');      // 모든 위인에게 줄이 있어야 한다 (새 위인을 더하는 가지는 줄도 함께 더한다. 줄이 없으면 「두루 고르다」로 보인다)
  A(!c.bad.length, 'budget 1.00 ±1% · class means 1.00 ±1.5% · every stat inside 0.80~1.25, speed inside ±8% ' + JSON.stringify(c.bad.slice(0, 8)));

  // 덤: 게임의 전투력 셈(DS.power)으로도 누구도 크게 세거나 약하지 않다 (방어·마방은 체력·공격만큼 값지지 않아서 곱만 맞추면 벌어진다)
  c = await ev(() => {
    var lo = 9, hi = 0, who = [];
    DS.WI_LIST.forEach(function (w) {
      [55, 95].forEach(function (Lv) {
        var ch = { id: 9000, cls: w.cls, L: Lv }; DS.stdGear(ch, DS.tierOfL(Lv));
        var r = DS.power(DS.cmdSpec(ch, false, { wi: w.id, wa: 1, g: 5, L: Lv })) / DS.power(DS.cmdSpec(ch, false, { g: 5, L: Lv }));      // 5.29.0: 각성한 위인으로 잰다 (각성 전은 × DS.WI_P.raw — t_wionly 가 본다)
        lo = Math.min(lo, r); hi = Math.max(hi, r); if (r < 0.94 || r > 1.06) who.push(w.id + '@' + Lv + ' ' + r.toFixed(3));
      });
    });
    return { lo: lo, hi: hi, who: who };
  });
  A(!c.who.length, 'power of every hero stays within 6% of the class standard at Lv55 and Lv95 (' + c.lo.toFixed(3) + ' ~ ' + c.hi.toFixed(3) + ') ' + c.who.slice(0, 6).join(', '));

  // ② 한 사람을 모집해 여러 곳에서 같은 몸인지 본다
  const HERO = await ev(() => ['hunk', 'thing', 'nupi'].filter(function (id) { return DS.WI[id] && DS.wiStat(id); })[0] || DS.WI_LIST.filter(function (w) { return DS.wiStat(w.id); })[0].id);
  const rec = await L.edit(page, function () { s.gold = 900000; s.cineQ = []; s.news = []; var r = DS.recruitHero(s, null, { wi: a }); r.m.wo = 1; return { role: r.role, mid: r.m.id, ch: r.ch ? r.ch.id : 0 }; }, HERO);      // 5.29.0: 능력 배분 표만 보려고 「옛 위인」으로 둔다 (각성 전 배율은 t_wionly 가 본다)
  await closeAll();
  A(rec.role === 'open' || rec.role === 'bear', HERO + ' joined as the head of a house (' + rec.role + ')');
  const near = (a, b, tol) => Math.abs(a - b) <= (tol == null ? 1.01 : tol);
  const same = (u, base, k) => near(u.mhp, base.mhp * k.hp) && near(u.atk, base.atk * k.at) && near(u.mag, base.mag * k.at) && near(u.def, base.def * k.df) && near(u.res, base.res * k.rs) && near(u.spd, base.spd * k.sp, 0.001);
  c = await ev(([id, mid, chId]) => {
    var s = DS.G.save, ch = s.chars[chId], m = s.mercs.filter(function (x) { return x.id === mid; })[0], plain = {}, pick = function (u) { return u ? { mhp: u.mhp, hp: u.hp, atk: u.atk, mag: u.mag, def: u.def, res: u.res, spd: u.spd, wiSt: u.wiSt || '' } : null; };
    for (var k in m) plain[k] = m[k]; delete plain.wi;      // 같은 사람에게서 위인 표식만 뗀 것 = 병과 기본
    var spec = DS.cmdSpec(ch, false, m), base = DS.cmdSpec(ch, false, plain);
    var party = DS.partySpecs(s).filter(function (u) { return u.wiSt === id; })[0];
    var field = DS.G.sim ? DS.G.sim.units.filter(function (u) { return u.side === 'ally' && u.ch === chId; })[0] : null;
    var snap = DS.hallSnap(s, 'm' + mid);
    // 표에서 빼면 병과 기본으로 돌아간다 (새로 들어올 위인의 모습)
    var row = DS.WI_STAT[id]; delete DS.WI_STAT[id];
    var none = DS.cmdSpec(ch, false, m), noneTxt = DS.wiTrait(id); DS.WI_STAT[id] = row;
    return { k: DS.wiStat(id), spec: pick(spec), base: pick(base), party: pick(party), field: pick(field), snap: snap ? { mhp: snap.hp, atk: snap.atk, mag: snap.mag, def: snap.def, res: snap.res, spd: snap.spd / 100, wi: snap.wi } : null, none: pick(none), noneTxt: noneTxt, twice: pick(DS.wiStatApply(spec, id)) };
  }, [HERO, rec.mid, rec.ch]);
  A(c.spec && c.base && !c.base.wiSt && same(c.spec, c.base, c.k), 'unit spec = class standard × the table ' + JSON.stringify([c.k, c.base, c.spec]));
  A(c.spec.mhp !== c.base.mhp && c.spec.hp === c.spec.mhp, 'the spread really changes the body and it starts at full health');
  A(c.twice.mhp === c.spec.mhp && c.twice.atk === c.spec.atk, 'applying twice does not multiply twice');
  A(c.party && same(c.party, c.base, c.k), 'party (field · scenarios · 갱도 · 다섯 고개 all start from DS.partySpecs) carries the same body');
  A(c.field && c.field.wiSt === HERO && near(c.field.mhp, c.spec.mhp) && near(c.field.atk, c.spec.atk) && near(c.field.def, c.spec.def) && near(c.field.spd, c.spec.spd, 0.001), 'the unit standing in the field has it ' + JSON.stringify(c.field));
  A(c.snap && c.snap.wi === HERO && near(c.snap.mhp, c.spec.mhp) && near(c.snap.atk, c.spec.atk) && near(c.snap.def, c.spec.def) && near(c.snap.res, c.spec.res) && near(c.snap.spd, c.spec.spd, 0.006), '전당 record is frozen from the same body ' + JSON.stringify(c.snap));
  A(c.none && !c.none.wiSt && c.none.mhp === c.base.mhp && c.none.atk === c.base.atk && c.none.def === c.base.def && c.none.res === c.base.res && c.none.spd === c.base.spd && c.noneTxt === '두루 고르다', 'a hero without a row is the class standard and says 「' + c.noneTxt + '」');

  // 사람 없이 병과 표로 몸을 짓는 곳들
  c = await ev(() => {
    var out = {}, pick = function (u) { return { mhp: u.mhp, atk: u.atk, def: u.def, res: u.res, spd: u.spd, st: u.wiSt || '' }; };
    // 표가 있을 때와 없을 때로 두 번 지어 견준다 (연무장은 체력을 제 식으로 늘리니 병과 표와 바로 견줄 수 없다)
    var off = function (ids, f) { var keep = {}; ids.forEach(function (id) { keep[id] = DS.WI_STAT[id]; delete DS.WI_STAT[id]; }); try { return f(); } finally { ids.forEach(function (id) { DS.WI_STAT[id] = keep[id]; }); } };
    var a = DS.WI_DAWN_IDS[0], b = DS.WI_DAWN_IDS[1], duel = function () { var d = DS.dawnDuel(a, b, false); return [pick(d.A), pick(d.B)]; }, d1 = duel(), d0 = off([a, b], duel);
    out.duel = [{ id: a, k: DS.wiStat(a), u: d1[0], b: d0[0] }, { id: b, k: DS.wiStat(b), u: d1[1], b: d0[1] }];
    var w = DS.WI[a], samp = function () { return pick(DS.skillSample(w.cls, w, 'w_' + a).sim.byId.test0); };
    out.sample = { k: DS.wiStat(a), u: samp(), b: off([a], samp) };
    // 갱도의 위인: 같은 층을 표가 있을 때와 없을 때로 두 번 짓는다
    var f = 29, wl = DS.pitWi(f, 7), id = wl[0], foe = function () { var s = DS.pit(f, 7); s.trait = null; return DS.buildScenario(s, 6, 'inf').units.filter(function (u) { return u.wiFoe === id; })[0]; };
    out.pit = { id: id, k: DS.wiStat(id), u: pick(foe()), b: off([id], function () { return pick(foe()); }) };
    return out;
  });
  const ratio = (x) => near(x.u.mhp, x.b.mhp * x.k.hp) && near(x.u.atk, x.b.atk * x.k.at) && near(x.u.def, x.b.def * x.k.df) && (x.u.res == null || near(x.u.res, x.b.res * x.k.rs)) && (x.u.spd == null || near(x.u.spd, x.b.spd * x.k.sp, 0.001));
  A(c.duel.every(x => x.u.st === x.id && !x.b.st && ratio(x)), '연습 결투: both fighters are their own heroes ' + JSON.stringify(c.duel.map(x => [x.id, x.u.mhp, x.b.mhp])));
  A(c.sample.u.st && !c.sample.b.st && ratio(c.sample), '기술 구경: the caster has the hero body');
  A(c.pit.k && ratio(c.pit), '갱도의 위인 ' + c.pit.id + ': the foe is the same person ' + JSON.stringify([c.pit.u, c.pit.b]));
  c = await ev(([id, chId]) => {
    var s = DS.G.save, plan = DS.wkPlan(DS.wkKey()), ch = s.chars[chId], u = DS.wkSpec(s, ch, plan), row = DS.WI_STAT[id]; delete DS.WI_STAT[id]; var b = DS.wkSpec(s, ch, plan); DS.WI_STAT[id] = row;
    return { k: DS.wiStat(id), u: { mhp: u.mhp, hp: u.hp, atk: u.atk, def: u.def, res: u.res, spd: u.spd }, b: { mhp: b.mhp, atk: b.atk, def: b.def, res: b.res, spd: b.spd } };
  }, [HERO, rec.ch]);
  A(ratio(c) && c.u.hp === c.u.mhp, '주간 도전: the evened body keeps the hero spread ' + JSON.stringify([c.u, c.b]));

  // 저장: 칸을 더하지 않았다. 저장했다 읽어도 같은 몸
  c = await ev(([id, mid, chId]) => {
    var s0 = DS.G.save, txt = JSON.stringify(s0), s = DS.Save.read(txt), m = s.mercs.filter(function (x) { return x.id === mid; })[0], u = DS.cmdSpec(s.chars[chId], false, m), u0 = DS.cmdSpec(s0.chars[chId], false, s0.mercs.filter(function (x) { return x.id === mid; })[0]);
    return { keys: /wiSt|WI_STAT|witrait/.test(txt), same: u.mhp === u0.mhp && u.atk === u0.atk && u.def === u0.def && u.res === u0.res && u.spd === u0.spd };
  }, [HERO, rec.mid, rec.ch]);
  A(!c.keys && c.same, 'nothing new is written to the save, and a reloaded save builds the same hero');

  // ③ 글이 숫자와 맞는다 (시험이 따로 다시 센다)
  c = await ev(() => {
    var bad = [], seen = {}, N = { hp: '체력', at: '공격', df: '몸', rs: '마법에', sp: '손' }, UP = { hp: '높', at: '세', df: '단단하', rs: '강하', sp: '빠르' }, DN = { hp: '낮', at: '약하', df: '무르', rs: '약하', sp: '느리' };
    DS.WI_LIST.forEach(function (w) {
      var k = DS.wiStat(w.id), t = DS.wiTrait(w.id); if (!k) { if (t !== '두루 고르다') bad.push(w.id + ' flat ' + t); return; }
      if (/—|–|위력|대장|undefined|NaN/.test(t) || t.length > 24) bad.push(w.id + ' text ' + t);
      var up = '', uv = 0, dn = '', dv = 0;
      ['hp', 'at', 'df', 'rs', 'sp'].forEach(function (s) { var v = Math.round((k[s] - 1) * 100) * (s === 'sp' ? 2 : 1); if (v > uv) { up = s; uv = v; } if (v < dv) { dn = s; dv = v; } });
      var parts = t.split('고 ');
      if (uv >= 3 && dv <= -3) {
        if (parts.length !== 2 || parts[0].indexOf(N[up]) < 0 || parts[0].indexOf(UP[up]) < 0 || parts[1].indexOf(N[dn]) < 0 || parts[1].indexOf(DN[dn]) < 0) bad.push(w.id + ' words ' + t + ' ' + up + uv + ' ' + dn + dv);
        if ((uv >= 14) !== /아주/.test(parts[0]) || (dv <= -14) !== /아주/.test(parts[1] || '')) bad.push(w.id + ' size ' + t + ' ' + uv + ' ' + dv);
      } else bad.push(w.id + ' has no clear strength and price ' + JSON.stringify(k));
      var key = w.cls + '|' + t; if (seen[key]) bad.push(w.id + ' same line as ' + seen[key] + ': ' + t); seen[key] = w.id;
    });
    return { bad: bad, ex: ['hunk', 'ribawi', 'saita', 'profx'].filter(function (id) { return DS.WI[id]; }).map(function (id) { return DS.WI[id].n + ': ' + DS.wiTrait(id); }) };
  });
  A(!c.bad.length, 'every line names the biggest strength and the biggest price, and no two heroes of a class share a line ' + JSON.stringify(c.bad.slice(0, 6)));
  console.log('   ' + c.ex.join(' / '));

  // 화면: 도감의 한 사람 · 두 사람 비교 · 소환 연출 (390 과 320)
  const OTHER = await ev((h) => DS.WI_LIST.filter(function (w) { return w.cls === DS.WI[h].cls && w.id !== h && DS.wiStat(w.id); })[0].id, HERO);
  const fit = () => ev(() => { var box = document.querySelector('.widex'), t = [].slice.call(document.querySelectorAll('.witrait')); return !!box && t.length > 0 && document.documentElement.scrollWidth <= innerWidth && box.scrollWidth <= box.clientWidth + 1 && t.every(function (el) { var r = el.getBoundingClientRect(); return r.width > 0 && r.left >= 0 && r.right <= innerWidth + 0.5 && el.scrollWidth <= el.clientWidth + 1; }); });
  for (const W of [390, 320]) {
    await page.setViewportSize({ width: W, height: W === 390 ? 844 : 640 }); await sleep(500);
    await closeAll();
    await ev((id) => { DS.wiDexOpen(id); }, HERO); await sleep(450);
    c = await ev((id) => { var el = document.querySelector('.widet .wisk .witrait'); return { t: el ? el.textContent.replace(/\s+/g, ' ').trim() : '', want: '특색 ' + DS.wiTrait(id), con: !!document.querySelector('.widet .wisk .wicon') }; }, HERO);
    A(c.t === c.want && c.con && await fit(), W + ': 도감 shows 「' + c.t + '」 under the weakness and it fits');
    await ev(() => { var el = document.querySelector('.widet .witrait'); if (el) el.scrollIntoView({ block: 'center' }); }); await sleep(200);
    await shot('detail_' + W);
    await page.locator('[data-wipick]').first().click(); await sleep(350);
    await page.locator('.widex input[type=search]').fill(await ev((id) => DS.WI[id].sk.name, OTHER)); await sleep(350);
    await page.locator('[data-wiid="' + OTHER + '"]').first().click(); await sleep(450);
    c = await ev(([a, b]) => { var p = document.querySelector('.wipair'), t = p ? [].slice.call(p.querySelectorAll('.witrait')).map(function (el) { return el.textContent.trim(); }) : [], h = p ? [].slice.call(p.querySelectorAll('h5')).map(function (el) { return el.textContent; }) : []; return { t: t, want: [DS.wiTrait(a), DS.wiTrait(b)], h: h }; }, [HERO, OTHER]);
    A(c.t.length === 2 && c.t.slice().sort().join('|') === c.want.slice().sort().join('|') && c.h.indexOf('특색') === c.h.indexOf('약점') + 1 && await fit(), W + ': the compare view shows both lines side by side 「' + c.t.join('」「') + '」');
    await ev(() => { var el = document.querySelector('.wipair .witrait'); if (el) el.scrollIntoView({ block: 'center' }); }); await sleep(200);
    await shot('compare_' + W);
    await closeAll();
    await ev((id) => { DS.wiCutForce = true; DS.wiCut({ wi: { id: id, k: 'new' } }, function () {}); }, HERO); await sleep(1500);
    c = await ev((id) => { var el = document.querySelector('.wicut .witrait'), r = el ? el.getBoundingClientRect() : null; return { t: el ? el.textContent.trim() : '', want: '특색 · ' + DS.wiTrait(id), ok: !!r && r.left >= 0 && r.right <= innerWidth + 0.5 && r.bottom <= innerHeight && document.documentElement.scrollWidth <= innerWidth }; }, HERO);
    A(c.t === c.want && c.ok, W + ': the recruit reveal says 「' + c.t + '」');
    await shot('reveal_' + W);
    await ev(() => { DS.wiCutEnd(); DS.wiCutForce = false; }); await sleep(300);
    await ev((id) => { DS.wiCutForce = true; DS.wiCut({ wi: { id: id, k: 'up' } }, function () {}); }, HERO); await sleep(600);
    A(await ev(() => !!document.querySelector('.wicut') && !document.querySelector('.wicut .witrait')), W + ': an awakening reveal stays as it was (no line)');
    await ev(() => { DS.wiCutEnd(); DS.wiCutForce = false; }); await sleep(300);
  }
  await page.setViewportSize({ width: 390, height: 844 }); await sleep(400);
  await closeAll();

  // 시나리오 안에서도 같은 몸 (마지막에: 싸움터에 들어간 채로 끝낸다)
  const want = await ev(([mid, chId]) => { var s = DS.G.save, u = DS.cmdSpec(s.chars[chId], false, s.mercs.filter(function (x) { return x.id === mid; })[0]); return { mhp: u.mhp, atk: u.atk, def: u.def, res: u.res, spd: u.spd }; }, [rec.mid, rec.ch]);
  await ev(() => { DS.G.quiet = true; DS.ui.closeAll(); DS.startScenario(DS.scn(1)); });
  await sleep(1200); await L.skipStory(page, 6); await sleep(400);
  c = await ev((chId) => { var u = DS.G.sim && DS.G.sim.mode === 'scn' ? DS.G.sim.units.filter(function (x) { return x.side === 'ally' && x.ch === chId; })[0] : null; return u ? { mhp: u.mhp, atk: u.atk, def: u.def, res: u.res, spd: u.spd, wiSt: u.wiSt } : null; }, rec.ch);
  A(c && c.wiSt === HERO && c.mhp === want.mhp && c.atk === want.atk && c.def === want.def && c.res === want.res && near(c.spd, want.spd, 0.001), 'inside a scenario the hero unit has the same body ' + JSON.stringify(c));
  await shot('scenario');
  console.log('PASS t_herostats');
};
