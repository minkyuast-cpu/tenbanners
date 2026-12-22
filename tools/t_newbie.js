// 처음 한 시간의 걸림돌 (390×844 놀이 시험에서 나온 것) — 실제 화면에서 본다.
//   H=844 OUT=qa_out/newbie PAGE=../dist/test.html node tools/shot.js tools/t_newbie.js
//   NB_SOFT=1 이면 틀린 것도 멈추지 않고 적기만 한다 (고치기 전 화면을 찍을 때)
//   ① 진 뒤 · 권장 아래: 목표 줄이 「힘을 기를 때」 + 사냥할 들판으로 바로 가기 (시나리오는 입구로 그대로 들어간다)
//   ② 쓰러짐 창: 남은 가주의 체력 막대 · 맹주가 30% 아래면 붉게 「맹주가 위태롭다」
//   ③ 1~5번 훈수에 「약초도 기운초도 손대지 마라」 · 「아무도 쓰러지지 마라」가 없다
//   ④ 출전 줄의 빈 자리 → 영웅관 (마을 일 문지기 그대로) · 모집권이 있고 셋보다 적으면 목표 줄이 영웅관부터
//   ⑤ 1번 싸움이 시작되면 「전체 자동」 코치
//   ⑥ 입구 창의 자동 전투 한 줄 · 「위험」이면 「위험, 그래도 입장」
//   ⑦ 작은 것: 바로 가기 뒤 묵은 코치 · 「길 안내」, 결과 창의 모집권 그림, 창 위 토스트 자리, 기록의 「시나리오 4 뒤」
'use strict';
module.exports = async (page, shot, L) => {
  const SOFT = !!process.env.NB_SOFT, sleep = L.sleep, ev = (f, a) => page.evaluate(f, a);
  const bad = [];
  const A = (c, m) => { if (c) { console.log('ok  ' + m); return; } if (SOFT) { bad.push(m); console.log('BAD ' + m); return; } L.assert(false, m); };
  const until = async (f, ms, a) => { const t0 = Date.now(); for (;;) { const r = await ev(f, a).catch(() => null); if (r) return r; if (Date.now() - t0 > (ms || 6000)) return r; await sleep(150); } };
  const quest = () => ev(() => { var q = document.querySelector('#quest'), s = q.querySelector('span'), b = q.querySelector('b'); return { t: s ? s.textContent : '', b: b ? b.textContent.trim() : '', fit: !s || s.scrollHeight <= s.clientHeight + 1 }; });
  const topOv = () => ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov:not(.ghost)')).pop(); return o ? o.innerText.replace(/\s+/g, ' ') : ''; });
  const closeTop = () => ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov:not(.ghost)')).pop(); if (o && o.close) o.close(); });

  await L.newGame(page, { name: '아린' });
  await ev(() => { var s = DS.G.save; s.seen.joy = 1; s.seen.combat = 1; });

  // ───────── ④ 모집권 안내 · 빈 자리 → 영웅관 ─────────
  await L.edit(page, function () { s.tickets = 3; });
  await L.closeAll(page);
  await ev(() => DS.updateQuest());
  let q = await quest();
  A(q.t === '출전 1/3 · 동료 모집' && q.b === '바로 가기' && q.fit, 'tickets and 1 of 3 in the sortie before 2: the quest says 「' + q.t + '」 [' + q.b + ']');
  await shot('q_ticket');
  await page.click('#quest b').catch(() => {}); await sleep(500);
  let c = await ev(() => !!document.querySelector('#app .ov .gacha'));
  A(c, 'its 바로 가기 opens the 영웅관');
  await shot('q_ticket_hall');
  await L.closeAll(page);

  await ev(() => DS.openGate(DS.scn(1))); await sleep(400);
  c = await ev(() => [].map.call(document.querySelectorAll('.ov .sof.none'), function (e) { return { tag: e.tagName, hall: e.hasAttribute('data-sohall'), t: e.innerText.replace(/\s+/g, ' ') }; }));
  A(c.length === 2 && c.every(x => x.tag === 'BUTTON' && x.hall && /빈 자리/.test(x.t)), 'gate: the two empty slots 「빈 자리 / 영웅관」 are buttons (' + JSON.stringify(c) + ')');
  await shot('gate_empty');
  await page.click('.ov .sof.none').catch(() => {}); await sleep(500);
  c = await ev(() => ({ hall: !!document.querySelector('#app .ov .gacha'), gate: !!document.querySelector('#app .ov .sb.gate') }));
  A(c.hall && c.gate, 'tapping an empty slot opens the 영웅관 over the gate');
  await shot('gate_slot_hall');
  // 입구 새로 그리기는 새 가문이 열렸을 때의 시험이다. 같은 병과가 오면 막사로 간다(t_firststeps).
  const wiOff = await ev(() => { const before = !!DS.WI_OFF; DS.WI_OFF = true; DS.G.save.hpity = DS.HOUSE_OPEN.pity; return before; });
  await page.click('.ov .gacha [data-pull]');
  await ev(before => { DS.WI_OFF = before; }, wiOff);
  await sleep(900);
  const calmDown = async () => { for (let i = 0; i < 30; i++) { const st = await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov:not(.ghost)')).pop(); return { cine: !!(DS.cineBusy && DS.cineBusy()) || !!document.querySelector('.cine'), story: !!document.querySelector('.ov.story'), other: !!(o && !o.querySelector('.gacha') && !o.querySelector('.sb.gate')) }; });
    if (st.cine) { await ev(() => { if (DS.cineSkip) DS.cineSkip(); }); await sleep(400); continue; } if (st.story) { await L.skipStory(page, 4); continue; } if (st.other) { await closeTop(); await sleep(300); continue; } if (i > 3) return; await sleep(400); } };
  await calmDown();
  await closeTop(); await sleep(400); await calmDown();
  c = await ev(() => { var g = document.querySelector('#app .ov .sb.gate'); return g ? { n: g.querySelectorAll('.sof.in').length, t: g.querySelector('.soh').innerText } : null; });
  A(c && c.n === 2, 'after recruiting from the slot, closing the 영웅관 redraws the gate sortie (' + (c && c.t.replace(/\s+/g, ' ')) + ')');
  await shot('gate_after_recruit');
  await ev(() => { DS.G.ending = true; }); await page.click('.ov .sof.none').catch(() => {}); await sleep(300);
  c = await ev(() => ({ hall: !!document.querySelector('#app .ov .gacha'), toast: document.querySelector('#toast').textContent }));
  await ev(() => { DS.G.ending = false; });
  A(!c.hall && /마을 일/.test(c.toast), 'the slot keeps the 영웅관 guard (busy → 「' + c.toast + '」)');
  await L.closeAll(page);

  // ───────── ⑦a 바로 가기로 입구에 닿으면 묵은 코치 · 「길 안내」가 없다 ─────────
  await L.edit(page, function () { s.tickets = 0; });
  await L.closeAll(page);
  await ev(() => { if (DS.G.zone.id !== 'haemil') DS.enterZone('haemil'); }); await sleep(300); await L.closeAll(page);
  await ev(() => { DS.G.save.wtk = 0; DS.G.save.ltk = 0; DS.updateQuest(); });      // 5.19.0: 새 판은 위인 모집권 10장도 들고 시작한다. 그것도 다 쓴 셈으로 본다
  q = await quest();
  A(/^다음: 1\. /.test(q.t) && q.b === '바로 가기', 'no tickets left: the quest is back to 「' + q.t + '」 [' + q.b + ']');
  await ev(() => { var G = DS.G, z = G.zone, ex = z.pois.filter(function (p) { return p.t === 'exit' && p.side === 'N'; })[0]; G.quiet = false; G.coachAt = -1e9; DS.coach({ x: ex.x, y: ex.y + 1 }, '마을 위쪽 출구로 나가세요', { ms: 20000 }); document.querySelector('#quest').click(); });
  await until(() => !!document.querySelector('#app .ov .sb.gate'), 4000); await sleep(500);
  c = await ev(() => ({ zone: DS.G.zone.id, coach: !!document.querySelector('.coach'), gate: !!document.querySelector('#app .ov .sb.gate') }));
  q = await quest();
  A(c.zone === 'dawn' && c.gate && !c.coach, 'after 바로 가기 to the S1 gate: the gate is open and the town coach is gone ' + JSON.stringify(c));
  A(/^다음: 1\. /.test(q.t) && q.b === '입장', 'at the gate the quest button says 「' + q.b + '」, not 「길 안내」');
  await shot('warp_gate');
  await closeTop(); await sleep(300);
  await page.click('#quest b').catch(() => {}); await sleep(500);
  A(await ev(() => !!document.querySelector('#app .ov .sb.gate')), 'its 입장 opens the gate again without walking');

  // ───────── ⑤ 1번 싸움의 「전체 자동」 코치 ─────────
  await ev(() => { var s = DS.G.save; s.seen.autoTip = 0; s.opt.hunt = false; DS.G.quiet = false; });
  await page.click('#goScn'); await sleep(500);
  await L.skipStory(page, 30);
  c = await until(() => { var k = document.querySelector('.coach'); return DS.G.scn && k && /알아서 싸운다/.test(k.textContent) ? { t: k.textContent, seen: DS.G.save.seen.autoTip, hint: document.querySelector('#bHunt').classList.contains('hint') } : null; }, 9000);
  A(c && c.seen === 1 && c.hint, 'scenario 1 start: the 전체 자동 coach shows (「' + (c && c.t) + '」), once per save');
  await sleep(500); await shot('s1_autotip');
  await ev(() => { DS.G.pause = true; DS.G.quiet = true; });
  c = await ev(() => { var m = document.getElementById('msn'); return m ? m.innerText.replace(/\s+/g, ' ') : ''; });
  A(!/손대지 마라|쓰러지지 마라/.test(c), 'scenario 1 훈수 is not noitem / nofall (「' + c.slice(0, 60) + '」)');

  // ───────── ① 퇴각 뒤: 힘을 기를 때 ─────────
  await ev(() => { var s = DS.G.save; s.opt.hunt = false; DS.G.sim.hunt = false; });
  await ev(() => { var b = document.querySelector('#quest b'), r = b.getBoundingClientRect(); b.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2, detail: 1 })); });
  await until(() => !!document.querySelector('#yesRet'), 3000); await sleep(900);
  await page.click('#yesRet'); await sleep(800);
  await L.settle(page, 15000); await sleep(600);
  c = await ev(() => ({ zone: DS.G.zone.id, scn: !!DS.G.scn, pl: DS.partyL(DS.G.save), hunt: !!DS.G.sim.hunt }));
  q = await quest();
  A(!c.scn && c.zone === 'dawn' && q.t === '힘을 기를 때: 여기서 사냥, 한 레벨 더' && q.b === '자동 사냥' && q.fit, 'after a retreat from 1 (avg Lv' + c.pl + '): 「' + q.t + '」 [' + q.b + '] instead of 「다음: 1…」');
  await shot('after_retreat_field');
  await page.click('#quest b').catch(() => {}); await sleep(700);
  c = await ev(() => !!DS.G.sim.hunt); q = await quest();
  A(c && q.b === '', 'its 자동 사냥 turns on the hunt, then the button goes away (' + JSON.stringify(q) + ')');
  await ev(() => { document.querySelector('#bHunt').click(); }); await sleep(300);
  A(await ev(() => !!document.querySelector('.gate, [data-poi]') || DS.G.zone.pois.some(function (p) { return p.t === 'gate' && p.ids.indexOf(1) >= 0; })), 'scenario 1 gate still stands in the field (normal entry)');
  await ev(() => { DS.ui.closeAll(); DS.enterZone('haemil'); }); await sleep(600); await L.closeAll(page);
  q = await quest();
  A(q.t === '힘을 기를 때: 새벽 들판, 한 레벨 더' && q.b === '바로 가기' && q.fit, 'in town after the loss: 「' + q.t + '」 [' + q.b + ']');
  await shot('after_retreat_town');
  await page.click('#quest').catch(() => {}); await sleep(900);
  A(await ev(() => DS.G.zone.id === 'dawn'), 'its 바로 가기 leads to 새벽 들판');
  await L.closeAll(page);

  // ───────── ① 권장 아래 · ⑥ 위험 입구 · ③ 훈수 ─────────
  await L.edit(page, function () {
    for (var id = 1; id <= 4; id++) DS.applyClear(s, DS.scn(id));
    s.visited.windy = true; s.tickets = 0; DS.houseOpenN(s, 2);
    DS.charList(s).forEach(function (c) { var b = c.id === s.hero ? c.ps : DS.bearer(s, c); if (b) { b.L = 4; b.exp = 0; } });
    DS.mercTidy(s); DS.pSync(s);
  });
  await ev(() => { DS.ui.closeAll(); DS.enterZone('haemil'); }); await sleep(600); await L.closeAll(page);
  await ev(() => DS.updateQuest());
  q = await quest();
  c = await ev(() => ({ pl: DS.lvText ? DS.lvText(DS.partyL(DS.G.save)) : DS.partyL(DS.G.save), rec: DS.recL(DS.scn(5)) }));
  A(/^힘을 기를 때: (새벽 들판|바람재 평원), 2단 Lv1까지$/.test(q.t) && q.b === '바로 가기' && q.fit, 'avg ' + c.pl + ' under 권장 of 5: 「' + q.t + '」 [' + q.b + ']');
  await shot('under_rec_town');
  await ev(() => DS.openGate(DS.scn(5))); await sleep(400);
  c = await ev(() => { var o = document.querySelector('#app .ov'); return { tag: (o.querySelector('.tagw') || {}).textContent || '', btn: o.querySelector('#goScn').textContent, lock: [].map.call(o.querySelectorAll('.lock'), function (p) { return p.textContent; }).join(' | ') }; });
  A(c.tag === '위험' && c.btn === '위험, 그래도 입장', 'scenario 5 entry shows 위험 and the button reads 「' + c.btn + '」');
  A(/자동 전투는 스스로 물러나지 않는다\. 위태로우면 직접 퇴각하자/.test(c.lock) && !/위험하면 퇴각/.test(c.lock), 'the auto line is advice: 「' + c.lock + '」');
  await page.evaluate(() => { var sb = document.querySelector('#app .ov .sb.gate'); sb.scrollTop = sb.scrollHeight; }); await sleep(200);
  await shot('s5_entry_risk');
  await L.closeAll(page);
  await ev(() => DS.openGate(DS.scn(1))); await sleep(300);
  c = await ev(() => document.querySelector('#goScn').textContent);
  A(c === '입장', 'a safe gate keeps 「입장」');
  await L.closeAll(page);
  c = await ev(() => { var s = DS.G.save, ctx = { boss: true, ult: true, cmds: 3, mercs: 2, ranged: true }, early = {}, six = {}; for (var id = 1; id <= 5; id++) for (var n = 1; n <= 60; n++) early[DS.msnPick(s, id, ctx, n)] = 1; for (var m = 1; m <= 80; m++) six[DS.msnPick(s, 6, ctx, m)] = 1; return { early: Object.keys(early), six: Object.keys(six) }; });
  A(c.early.indexOf('noitem') < 0 && c.early.indexOf('nofall') < 0 && c.early.length >= 6 && c.six.indexOf('noitem') >= 0 && c.six.indexOf('nofall') >= 0, '훈수 1~5: ' + c.early.join(',') + ' (no noitem / nofall) · from 6 they come back');

  // ───────── ② 쓰러짐 창: 남은 사람의 체력 · 맹주 위태 ─────────
  await ev(() => { var G = DS.G; G.quiet = true; DS.ui.closeAll(); DS.startScenario(DS.scn(5)); G.pause = true; }); await sleep(900);
  await L.skipStory(page); await L.closeAll(page);
  c = await ev(() => { var G = DS.G, sim = G.sim, s = G.save, us = sim.cmds(), lord = sim.byId['c' + s.hero]; G.quiet = false; var low = function () { lord.hp = Math.max(1, Math.round(lord.mhp * 0.2)); }; low(); var iv = setInterval(function () { if (document.querySelector('.result.fell2') || lord.dead) clearInterval(iv); else low(); }, 30); var u = us.filter(function (x) { return x.ch !== s.hero; })[0]; G.pause = false; sim.kill(u); return { n: us.length, fell: u.name }; });
  await until(() => !!document.querySelector('.ov .result.fell2'), 9000); await sleep(400);
  c = await ev(() => { var o = document.querySelector('.ov .result.fell2'), li = [].map.call(o.querySelectorAll('.fellhp li'), function (l) { return { cls: l.className, t: l.innerText.replace(/\s+/g, ' '), w: l.querySelector('.fhb u').style.width }; }), w = o.querySelector('.felllord'); DS.G.pause = true; return { li: li, warn: w ? w.textContent : '', col: w ? getComputedStyle(w).color : '', ps: [].filter.call(o.querySelectorAll('p'), function (p) { return !p.hidden; }).length }; });
  A(c.li.length >= 2 && c.li.every(x => /\d+ \/ \d+/.test(x.t) && /%$/.test(x.w)) && /lord/.test(c.li[0].cls) && /low/.test(c.li[0].cls), 'the fall modal lists the remaining party with HP bars: ' + c.li.map(x => x.t + ' (' + x.w + ')').join(' · '));
  A(c.warn === '맹주가 위태롭다' && /255, 122, 138/.test(c.col) && c.ps === 2, 'the 맹주 under 30% is red with 「' + c.warn + '」 (' + c.col + '), still two text lines');
  await shot('down_modal');
  await sleep(500); await page.click('.ov .result.fell2 #yesRet').catch(() => {}); await sleep(800);
  await ev(() => { DS.G.quiet = true; DS.G.pause = false; });
  await L.settle(page, 20000); await sleep(400);
  for (let i = 0; i < 20 && (await ev(() => !!document.querySelector('#stgkeep') || !!document.querySelector('#app .ov:not(.ghost)'))); i++) { await ev(() => { if (DS.cineBusy && DS.cineBusy()) DS.cineSkip(); var b = document.querySelector('#app .ov:not(.ghost) [data-close]'); if (b) b.click(); }); await sleep(400); }

  // ───────── ⑦b 결과 창의 모집권 그림 ─────────
  c = await ev(() => { var sv = DS.G.save, sc = DS.scn(6); DS.ui.closeAll(); var r = DS.applyClear(sv, sc); r.drops = []; r.msn = { skip: 1 }; r.tickets = 1; DS.ui.takeSnap(sc); DS.showResult(sc, r, null);
    var o = [].slice.call(document.querySelectorAll('.ov .result.res2')).pop(), sl = [].filter.call(o.querySelectorAll('.rw .slot'), function (x) { return /모집권/.test(x.textContent); })[0], ref = DS.iconHtml('misc', 'ticket', { size: 36 });
    return { has: !!sl, html: sl ? sl.querySelector('.box').innerHTML : '', ref: ref }; });
  A(c.has && c.html === c.ref && !/M3 7h18v3/.test(c.html), 'battle result: the 모집권 slot uses the gold ticket icon of the mail / 영웅관');
  await sleep(1200);
  { const el = await page.$('.ov .result.res2 .rw'); if (el) await el.screenshot({ path: require('path').join(process.env.OUT || '.', 'zz_result_ticket.png') }).catch(() => {}); }
  await shot('result_ticket');
  await L.closeAll(page);

  // ───────── ⑦c 창 위 토스트는 초상 아래 ─────────
  for (let i = 0; i < 20; i++) { const b = await ev(() => !!(DS.cineBusy && DS.cineBusy()) || !!document.querySelector('#app .ov:not(.ghost)')); if (!b) break; await ev(() => { if (DS.cineBusy && DS.cineBusy()) DS.cineSkip(); else DS.ui.closeAll(); }); await sleep(400); }
  await ev(() => { DS.ui.closeAll(); DS.openMenu('party'); DS.ui.toast('해찬 출전', 4000); }); await sleep(400);
  c = await ev(() => { var t = document.querySelector('#toast').getBoundingClientRect(), ch = document.querySelector('#chips').getBoundingClientRect(); return { tt: Math.round(t.top), cb: Math.round(ch.bottom), over: document.querySelector('#toast').classList.contains('over') }; });
  A(c.over && c.tt >= c.cb, 'toast over a sheet sits below the top portraits (toast top ' + c.tt + ' ≥ chips bottom ' + c.cb + ')');
  await shot('toast_below_top');
  await L.closeAll(page);

  // ───────── ⑦d 기록의 때 ─────────
  c = await ev(() => DS.lgWhen ? { a: DS.lgWhen({ s: 4 }), b: DS.lgWhen({ s: 0 }), c: DS.lgWhen(null) } : { a: '시나리오 4 뒤' });
  A(c.a === '4장을 깬 뒤' && c.b === '첫 장을 깨기 전' && c.c === '', 'death record time: 「' + c.a + '」 · 「' + c.b + '」 (was 「시나리오 4 뒤」)');

  if (bad.length) console.log('SOFT: ' + bad.length + ' not yet:\n  ' + bad.join('\n  '));
};
