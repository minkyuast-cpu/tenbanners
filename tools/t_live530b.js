// 따끄쎄이버 — 5.3.0 「실시간 결투」 검사 2: 웹 판의 통로(전당 문서의 lv 칸) · 전당 화면의 「실시간」 단추 · 거절 · 청 거두기
module.exports = async function (page, shot, L) {
  const A = (c, m) => { if (!c) throw new Error('ASSERT ' + m); console.log('  ok ' + m); };
  const ctx2 = await page.context().browser().newContext({ viewport: page.viewportSize(), deviceScaleFactor: 1 });
  const page2 = await ctx2.newPage(); await page2.goto(page.url());
  const P = [{ p: page, me: 'uWebA0001', cls: 'inf', name: '김하나', al: '새벽' }, { p: page2, me: 'uWebB0002', cls: 'cav', name: '이두울', al: '달빛' }];
  const writes = { uWebA0001: 0, uWebB0002: 0 };
  for (const x of P) {
    const other = P.find(y => y !== x);
    // 가짜 저장소: 쓴 것은 280ms 뒤에 상대의 듣는 이에게 닿는다 (Firestore 처럼 문서 통째로)
    await x.p.exposeFunction('__dbPut', (id, json) => { writes[id]++; setTimeout(() => { other.p.evaluate(([i, j]) => window.__dbIn(i, j), [id, json]).catch(() => {}); }, 280); });
    await L.newGame(x.p, { cls: x.cls, name: x.name });
    await x.p.evaluate(([me, al]) => {
      DS.G.quiet = true; const s = DS.G.save; s.opt.cine = 'off'; s.gold = 90000; DS.allySet(s, al); DS.charList(s).forEach(c => { c.L = 60; }); DS.pSync(s);
      window.__m = { me, docs: {} }; DS.hallMock(window.__m); DS.hallInduct(s, 'h');
      const docs = window.__fs = {}; let sub = null;
      window.__dbIn = (id, json) => { const o = JSON.parse(json); docs[id] = Object.assign(docs[id] || {}, o); if (sub && docs[id][sub.f] === sub.v) sub.cb({ docs: [{ id, exists: true, data: () => docs[id] }] }); };
      const O = DS.Online; O.st = 'ready'; O.uid = me; O.room = null;
      const strict = (v, inArr) => { if (v === undefined) throw { code: 'invalid-argument', message: 'undefined' }; if (Array.isArray(v)) { if (inArr) throw { code: 'invalid-argument', message: 'Nested arrays are not supported' }; v.forEach(x => strict(x, true)); } else if (v && typeof v === 'object') Object.keys(v).forEach(k => strict(v[k], false)); };
      window.__bad = 0;
      O.db = { doc: (path) => ({ update: (o) => { try { strict(o, false); } catch (e) { window.__bad++; throw e; } window.__dbPut(path.split('/')[1], JSON.stringify(o)); return Promise.resolve(); } }),
        collection: () => ({ where: (f, op, v) => ({ onSnapshot: (cb) => { sub = { f, v, cb }; setTimeout(() => cb({ docs: [] }), 0); return () => { sub = null; }; } }) }) };
      DS.DUEL_HP.mul = 1; DS.liveMock(null); DS.liveListen();
    }, [x.me, x.al]);
  }
  const ev = (i, f, a) => P[i].p.evaluate(f, a), both = (f, a) => Promise.all([ev(0, f, a), ev(1, f, a)]);
  const until = async (i, f, ms, a) => { const t0 = Date.now(); for (;;) { const v = await ev(i, f, a); if (v) return v; if (Date.now() - t0 > ms) return null; await L.sleep(150); } };
  // ① 전당의 친구 줄에 「실시간」 단추
  await ev(0, () => new Promise(res => { const s = DS.G.save, d = window.__m.docs; d.uWebB0002 = { v: 1, name: '이두울', al: '달빛', house: 'x', c: JSON.parse(JSON.stringify(s.hall.c)), dr: [0, 0], wl: [0, 0], pt: 1000, r: [], at: Date.now() }; d.uWebB0002.c.name = '이두울';
    s.hall.fr.push({ id: 'uWebB0002', n: '달빛 가문', at: Date.now() }); DS.hallRefresh(() => { DS.ui.closeAll(); DS.hallOpen('fr'); res(); }, true); }));
  await L.sleep(600);
  let c = await ev(0, () => { const o = document.querySelector('#app .ov.hallov'), b = o.querySelector('.hlrow [data-hl="live"]'), r = b && b.closest('.hlrow').getBoundingClientRect(); return { has: !!b, txt: b ? b.textContent : '', fit: r ? r.right <= innerWidth + 1 : false, hint: /지금 접속한 상대와 바로 겨룬다/.test(o.textContent), foe: (() => { o.querySelector('[data-t="foe"]').click(); return document.querySelectorAll('#app .ov.hallov [data-hl="live"]').length; })() }; });
  A(c.has && c.txt === '실시간' && c.fit && c.hint && c.foe === 0, 'the friends tab has a 「실시간」 button on each friend with a champ (the opponents tab only for those known to be here) ' + JSON.stringify(c));
  await ev(0, () => document.querySelector('#app .ov.hallov [data-t="fr"]').click()); await L.sleep(300); await shot('hall_fr');
  // ② 거절
  await ev(0, () => document.querySelector('#app .ov.hallov .hlrow [data-hl="live"]').click());
  A(await until(1, () => !!document.querySelector('#app .ov.lvov [data-lv="no"]'), 6000), 'pressing it asks the friend (through the hall doc)');
  await page2.click('#app .ov.lvov [data-lv="no"]');
  c = await until(0, () => !document.querySelector('#app .ov.lvov') && !DS.liveState() ? ((document.querySelector('#toast') || {}).textContent || 'x') : null, 6000);
  A(c && /거절/.test(c), 'B says no: A is told (' + c + ')');
  // ③ 청을 거두면 상대의 묻는 창도 닫힌다
  await L.sleep(3300); await both(() => DS.liveReset());
  await ev(0, () => DS.liveAsk('uWebB0002'));
  A(await until(1, () => !!document.querySelector('#app .ov.lvov [data-lv="yes"]'), 6000), 'asked again');
  await ev(0, () => document.querySelector('#app .ov.lvov [data-close]').click());
  A(await until(1, () => !document.querySelector('#app .ov.lvov') && !DS.liveState(), 6000), 'A takes the ask back: the window on B closes');
  // ④ 한 판 (둘 다 자동) · 싸우는 중 전당 문서를 다시 써도 실시간 칸이 남는다
  await L.sleep(2800); await both(() => DS.liveReset());
  const w0 = Object.assign({}, writes);
  await ev(0, () => DS.liveAsk('uWebB0002'));
  A(await until(1, () => !!document.querySelector('#app .ov.lvov [data-lv="yes"]'), 6000), 'asked a third time');
  await page2.click('#app .ov.lvov [data-lv="yes"]');
  await Promise.all([until(0, () => DS.liveDbg() && DS.liveDbg().core && DS.liveDbg().core.tick > 5, 12000), until(1, () => DS.liveDbg() && DS.liveDbg().core && DS.liveDbg().core.tick > 5, 12000)]);
  // 7.4.0: 싸우는 중에는 전당 문서를 통째로 다시 쓰지 않는다 (신호가 지워진다). 끝난 뒤에 올린다
  c = await both(() => { const m = window.__m, at = m.docs[m.me].at; DS.HALL_STATE.wSig = ''; DS.HALL_STATE.wAt = 0; return DS.hallPublish(true).then(r => { const S = DS.liveDbg(); return { put: r, same: m.docs[m.me].at === at, live: !!DS.liveDoc(), dly: S.core.dly }; }); });
  A(c.every(x => x.put === false && x.same && x.live) && c[0].dly === 10, 'my hall doc is not rewritten mid-fight; the slow line uses a longer delay (' + JSON.stringify(c) + ')');

  c = await Promise.all([until(0, () => { const r = document.querySelector('.ar-res .ar-rcard'); return r ? { win: r.classList.contains('hlwin') } : null; }, 170000), until(1, () => { const r = document.querySelector('.ar-res .ar-rcard'); return r ? { win: r.classList.contains('hlwin') } : null; }, 170000)]);
  A(c[0] && c[1] && c[0].win !== c[1].win, 'over the slow line the fight still ends the same on both (A ' + (c[0] && c[0].win ? 'won' : 'lost') + ', ' + JSON.stringify(c) + ')');
  c = await both(() => { const S = DS.liveDbg(); return { tick: S.core.tick, hash: S.D.hash(), bad: S.core.bad, solo: S.core.solo, pt: DS.G.save.hall.pt }; });
  const bad = await both(() => window.__bad);
  A(bad[0] === 0 && bad[1] === 0, 'nothing the store would refuse was written (no array inside an array, no undefined)');
  A(c[0].tick === c[1].tick && c[0].hash === c[1].hash && !c[0].bad && !c[1].bad && !c[0].solo && !c[1].solo && c[0].pt + c[1].pt === 2000, 'same last tick, same fight, points moved one way (' + c[0].pt + ' / ' + c[1].pt + ')');
  const secs = c[0].tick / 10, wa = writes.uWebA0001 - w0.uWebA0001, wb = writes.uWebB0002 - w0.uWebB0002;
  A(wa / secs < 3.2 && wb / secs < 3.2, 'writes stay low: ' + wa + ' + ' + wb + ' writes for a ' + secs.toFixed(0) + ' second fight');
  await both(() => { const b = document.querySelector('.ar-res [data-ar="x"]'); if (b) b.click(); }); await L.sleep(2200);
  c = await both(() => ({ doc: !!DS.liveDoc(), st: DS.liveState() }));
  A(!c[0].doc && !c[1].doc && !c[0].st && !c[1].st, 'after the fight the live fields are cleared');
  await ctx2.close();
  console.log('live530b done');
};
