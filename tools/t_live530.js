// 따끄쎄이버 — 5.3.0 「실시간 결투」 검사: 두 창이 서로 청하고 받고, 같은 싸움을 보고, 같은 끝을 적는다 · 나가면 진다 · 어긋나면 무효
module.exports = async function (page, shot, L) {
  const A = (c, m) => { if (!c) throw new Error('ASSERT ' + m); console.log('  ok ' + m); };
  const shot2 = async (name) => { try { await page2.screenshot({ path: require('path').join(process.env.OUT || '.', 'b_' + name + '.png') }); } catch (e) {} };
  const ctx2 = await page.context().browser().newContext({ viewport: page.viewportSize(), deviceScaleFactor: 1 });
  const page2 = await ctx2.newPage(); await page2.goto(page.url());
  const P = [{ p: page, me: 'uLiveA001', cls: 'inf', name: '김하나', al: '새벽' }, { p: page2, me: 'uLiveB002', cls: 'cav', name: '이두울', al: '달빛' }];
  let lag = 60, cut = false;
  for (const x of P) {
    const other = P.find(y => y !== x);
    await x.p.exposeFunction('__lvSend', (json) => { if (cut) return; setTimeout(() => { other.p.evaluate(([from, j]) => { try { DS.liveIn(from, j); } catch (e) { window.__lvErr = String(e && e.stack || e); } }, [x.me, json]).catch(() => {}); }, lag); });
    await L.newGame(x.p, { cls: x.cls, name: x.name });
    await x.p.evaluate(([me, al]) => { DS.G.quiet = true; const s = DS.G.save; s.opt.cine = 'off'; s.gold = 90000; DS.allySet(s, al); DS.charList(s).forEach(c => { c.L = 60; }); DS.pSync(s);
      window.__m = { me, docs: {} }; DS.hallMock(window.__m); DS.hallInduct(s, 'h'); DS.DUEL_HP.mul = 1; DS.liveMock({ me, kind: 'room', send: (j) => window.__lvSend(j) }); }, [x.me, x.al]);
  }
  const ev = (i, f, a) => P[i].p.evaluate(f, a), both = (f, a) => Promise.all([ev(0, f, a), ev(1, f, a)]);
  const until = async (i, f, ms, a) => { const t0 = Date.now(); for (;;) { const v = await ev(i, f, a); if (v) return v; if (Date.now() - t0 > ms) return null; await L.sleep(150); } };
  let c = await both(() => ({ ready: DS.liveReady(), me: !!DS.hallLive.me(), pt: DS.G.save.hall.pt }));
  A(c[0].ready && c[1].ready && c[0].pt === 1000 && c[1].pt === 1000, 'both sides have a champ in the hall and a line to each other');

  // ① 청하고 받는다 → 두 창에 같은 싸움터
  A(await ev(0, () => DS.liveAsk('uLiveB002')), 'A asks B for a live duel');
  c = await ev(0, () => { const o = document.querySelector('#app .ov.lvov'); return o ? o.textContent.replace(/\s+/g, ' ') : ''; });
  A(/실시간 결투를 청했다/.test(c) && /기다리는 중/.test(c), 'A sees a waiting window (' + c.slice(0, 40) + ')');
  c = await until(1, () => { const o = document.querySelector('#app .ov.lvov'); return o && o.querySelector('[data-lv="yes"]') ? o.textContent.replace(/\s+/g, ' ') : ''; }, 5000);
  A(c && /새벽의 김하나/.test(c) && /공식 결투/.test(c) && /이기면 \+\d+점/.test(c), 'B is asked: who, which champ, and what is at stake (' + (c || '').slice(0, 70) + ')');
  await shot2('asked');
  await page2.click('#app .ov.lvov [data-lv="yes"]');
  c = await Promise.all([until(0, () => DS.arenaHallOn() && DS.liveState() && DS.liveState().st === 'run' ? DS.liveState() : null, 6000), until(1, () => DS.arenaHallOn() && DS.liveState() && DS.liveState().st === 'run' ? DS.liveState() : null, 6000)]);
  A(c[0] && c[1] && c[0].role === 'host' && c[1].role === 'guest' && c[0].seed === c[1].seed && c[0].seed > 0, 'both open the arena for the same fight (seed ' + (c[0] && c[0].seed) + ')');
  c = await Promise.all([until(0, () => document.querySelectorAll('.ar-ctl.lv .lvk').length >= 3 ? [...document.querySelectorAll('.ar-ctl.lv .lvk b')].map(b => b.textContent) : null, 8000), until(1, () => document.querySelectorAll('.ar-ctl.lv .lvk').length >= 3 ? [...document.querySelectorAll('.ar-ctl.lv .lvk b')].map(b => b.textContent) : null, 8000)]);
  A(c[0] && c[1] && c[0].indexOf('자동') >= 0 && c[1].indexOf('자동') >= 0 && c[0].join() !== c[1].join(), 'each side gets buttons for its own champ: ' + JSON.stringify(c));
  // 단추는 입장 연출 때 먼저 생긴다. 실제 조작은 양쪽 begin()이 끝난 뒤에 보낸다.
  const ready = await Promise.all([0, 1].map(i => until(i, () => {
    const session = DS.liveDbg();
    return !!(session && session.core && session.D && session.D.A && session.D.B);
  }, 6000)));
  A(ready.every(Boolean), 'both players have entered the fight');
  await shot('fight_a'); await shot2('fight_b');
  // ② 조작: 기술 예약 · 이동 · 자동. 두 창의 싸움이 같은 걸음으로 간다
  await page.click('.ar-ctl.lv .lvk[data-op="k"][data-i="1"]');
  c = await ev(1, () => { const S = DS.liveDbg(), D = S.D, cv = document.querySelector('.ar-cv'), r = cv.getBoundingClientRect(); const x0 = D.B.x, y0 = D.B.y; cv.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, clientX: r.left + r.width * 0.5, clientY: r.top + r.height * 0.2 })); return { x0, y0, q: S.core.gq.length }; });
  A(c.q === 1, 'B taps the field: a move command is queued for the host to order');
  await L.sleep(1500);
  c = await both(() => { const S = DS.liveDbg(), D = S.D; return { tick: S.core.tick, bad: S.core.bad, solo: S.core.solo, rsvA: D.A.rsv || '', bx: D.B.x, by: D.B.y, bord: !!D.B.order, lseq: S.core.lseq, seq: S.core.seq, on: [...document.querySelectorAll('.ar-ctl.lv .lvk.on')].length }; });
  A(!c[0].bad && !c[1].bad && !c[0].solo && !c[1].solo && c[0].seq >= 2 && c[1].lseq === c[0].seq && Math.abs(c[0].tick - c[1].tick) <= 12, 'commands went through the host to both machines (host ordered ' + c[0].seq + ', guest applied ' + c[1].lseq + '; ticks ' + c[0].tick + ' / ' + c[1].tick + ')');

  c = await Promise.all([until(0, () => { const r = document.querySelector('.ar-res .ar-rcard'); return r ? { txt: r.textContent.replace(/\s+/g, ' '), win: r.classList.contains('hlwin') } : null; }, 75000), until(1, () => { const r = document.querySelector('.ar-res .ar-rcard'); return r ? { txt: r.textContent.replace(/\s+/g, ' '), win: r.classList.contains('hlwin') } : null; }, 75000)]);
  if (!(c[0] && c[1])) console.log('DBG', JSON.stringify(c), JSON.stringify(await both(() => { const S = DS.liveDbg(); return S ? { st: S.st, tick: S.core && S.core.tick, hz: S.core && S.core.hz, lastH: S.core && S.core.lastH, solo: S.core && S.core.solo, bad: S.core && S.core.bad, done: S.D && S.D.done, win: S.D && S.D.win, err: window.__lvErr || '' } : { none: 1, on: DS.arenaHallOn(), err: window.__lvErr || '' }; })));
  A(c[0] && c[1] && c[0].win !== c[1].win && /공식 결투/.test(c[0].txt) && /공식 결투/.test(c[1].txt), 'the fight ends the same way on both: one wins, one loses (A ' + (c[0] && c[0].win ? 'won' : 'lost') + ') ' + (c[0] ? c[0].txt.slice(0, 60) : '') + ' | B: ' + JSON.stringify(c[1]).slice(0, 200));
  await shot('result_a'); await shot2('result_b');
  const aWon = c[0].win;
  c = await both(() => { const S = DS.liveDbg(), b = DS.G.save.hall; return { tick: S ? S.core.tick : -1, hash: S ? S.D.hash() : 0, pt: b.pt, w: b.w, l: b.l, r: b.r.length, lg: b.lg[0], pd: !!b.pd, dy: JSON.stringify(b.dy), err: window.__lvErr || '' }; });
  A(c[0].tick === c[1].tick && c[0].hash === c[1].hash && !c[0].err && !c[1].err, 'same last tick and same fight on both machines (tick ' + c[0].tick + ')');
  A((aWon ? c[0].pt > 1000 && c[1].pt < 1000 : c[0].pt < 1000 && c[1].pt > 1000) && c[0].w + c[0].l === 1 && c[1].w + c[1].l === 1 && c[0].r === 0 && c[1].r === 0 && c[0].lg.lv === 1 && !c[0].pd && !c[1].pd,
    'each side writes its own result: points ' + c[0].pt + ' / ' + c[1].pt + ', nothing left for the other to count again, no pending marker');
  await both(() => { const b = document.querySelector('.ar-res [data-ar="x"]'); if (b) b.click(); }); await L.sleep(700);
  c = await both(() => ({ on: DS.arenaHallOn(), st: DS.liveState() }));
  A(!c[0].on && !c[1].on && !c[0].st && !c[1].st, 'both are back out with no session left');

  // ③ 나가면 진다: B 가 청하고, 싸우는 중에 B 가 창을 닫는다
  await L.sleep(1800); await both(() => DS.liveReset());
  const pt0 = await both(() => DS.G.save.hall.pt);
  await ev(1, () => DS.liveAsk('uLiveA001'));
  A(await until(0, () => !!document.querySelector('#app .ov.lvov [data-lv="yes"]'), 5000), 'B asks, A is asked');
  await page.click('#app .ov.lvov [data-lv="yes"]');
  await Promise.all([until(0, () => DS.liveDbg() && DS.liveDbg().core && DS.liveDbg().core.tick > 15, 9000), until(1, () => DS.liveDbg() && DS.liveDbg().core && DS.liveDbg().core.tick > 15, 9000)]);
  await ev(1, () => DS.arenaClose());
  c = await until(0, () => { const r = document.querySelector('.ar-res .ar-rcard'); return r ? { txt: r.textContent.replace(/\s+/g, ' '), win: r.classList.contains('hlwin') } : null; }, 9000);
  A(c && c.win && /자리를 떠서/.test(c.txt), 'B leaves mid-fight: A wins at once (' + (c ? c.txt.slice(0, 50) : '') + ')');
  c = await both(() => ({ pt: DS.G.save.hall.pt, pd: !!DS.G.save.hall.pd }));
  A(c[0].pt > pt0[0] && c[1].pt < pt0[1] && !c[0].pd && !c[1].pd, 'the one who left lost points (' + pt0[1] + ' → ' + c[1].pt + '), the other gained (' + pt0[0] + ' → ' + c[0].pt + ')');
  await ev(0, () => { const b = document.querySelector('.ar-res [data-ar="x"]'); if (b) b.click(); }); await L.sleep(1900);

  // ④ 두 기기의 싸움이 어긋나면 무효
  await both(() => DS.liveReset());
  const pt1 = await both(() => DS.G.save.hall.pt);
  await ev(0, () => DS.liveAsk('uLiveB002'));
  A(await until(1, () => !!document.querySelector('#app .ov.lvov [data-lv="yes"]'), 5000), 'third fight: asked');
  await page2.click('#app .ov.lvov [data-lv="yes"]');
  await Promise.all([until(0, () => DS.liveDbg() && DS.liveDbg().core && DS.liveDbg().core.tick > 10, 9000), until(1, () => DS.liveDbg() && DS.liveDbg().core && DS.liveDbg().core.tick > 10, 9000)]);
  await ev(1, () => { const D = DS.liveDbg().D; D.A.hp = Math.max(1, D.A.hp - 77); });      // 한쪽만 고친다
  c = await Promise.all([until(0, () => !DS.arenaHallOn() && !DS.liveState(), 9000), until(1, () => !DS.arenaHallOn() && !DS.liveState(), 9000)]);
  A(c[0] && c[1], 'a fight that differs between the machines is closed on both');
  c = await both(() => ({ pt: DS.G.save.hall.pt, pd: !!DS.G.save.hall.pd, toast: (document.querySelector('#toast') || {}).textContent || '' }));
  A(c[0].pt === pt1[0] && c[1].pt === pt1[1] && !c[0].pd && !c[1].pd, 'void: no points move, nothing pending (' + c[0].pt + ' / ' + c[1].pt + ') ' + c[0].toast.slice(0, 30));
  await ctx2.close();
  console.log('live530 done');
};
