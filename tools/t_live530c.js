// 따끄쎄이버 — 5.3.0 「실시간 결투」 검사 3: 한쪽만 공식인 판은 없다 · 싸우는 중의 거절은 버린다 · 화면이 멈춰 있던 쪽이 진다 · 소식이 끊기면 둘 다 따로 간다(무효 아님)
//   · 끊긴 판의 패배는 한 번만 센다 · 서로 같은 때에 청하면 하나로 합친다 · 거절한 사람의 창은 잠깐 뜨지 않는다 · 싸움터를 못 열면 무효
module.exports = async function (page, shot, L) {
  const A = (c, m) => { if (!c) throw new Error('ASSERT ' + m); console.log('  ok ' + m); };
  const ctx2 = await page.context().browser().newContext({ viewport: page.viewportSize(), deviceScaleFactor: 1 });
  const page2 = await ctx2.newPage(); await page2.goto(page.url());
  const P = [{ p: page, me: 'uLiveA001', cls: 'inf', name: '김하나', al: '새벽' }, { p: page2, me: 'uLiveB002', cls: 'cav', name: '이두울', al: '달빛' }];
  let cut = false;
  for (const x of P) {
    const other = P.find(y => y !== x);
    await x.p.exposeFunction('__lvSend', (json) => { if (cut) return; setTimeout(() => { other.p.evaluate(([from, j]) => { try { DS.liveIn(from, j); } catch (e) { window.__lvErr = String(e && e.stack || e); } }, [x.me, json]).catch(() => {}); }, 50); });
    await L.newGame(x.p, { cls: x.cls, name: x.name });
    await x.p.evaluate(([me, al]) => { DS.G.quiet = true; const s = DS.G.save; s.opt.cine = 'off'; s.gold = 90000; DS.allySet(s, al); DS.charList(s).forEach(c => { c.L = 60; }); DS.pSync(s);
      window.__m = { me, docs: {} }; DS.hallMock(window.__m); DS.hallInduct(s, 'h'); DS.DUEL_HP.mul = 1; DS.liveMock({ me, kind: 'room', send: (j) => window.__lvSend(j) }); }, [x.me, x.al]);
  }
  const ev = (i, f, a) => P[i].p.evaluate(f, a), both = (f, a) => Promise.all([ev(0, f, a), ev(1, f, a)]);
  const until = async (i, f, ms, a) => { const t0 = Date.now(); for (;;) { const v = await ev(i, f, a); if (v) return v; if (Date.now() - t0 > ms) return null; await L.sleep(120); } };
  const running = (n) => Promise.all([0, 1].map(i => until(i, (n) => { const S = DS.liveDbg(); return S && S.core && S.core.tick > n ? { role: S.role, off: !!S.off } : null; }, 10000, n)));
  const card = (i, ms) => until(i, () => { const r = document.querySelector('.ar-res .ar-rcard'); return r ? { txt: r.textContent.replace(/\s+/g, ' '), win: r.classList.contains('hlwin') } : null; }, ms);
  const closeAll = async () => { await both(() => { const b = document.querySelector('.ar-res [data-ar="x"]'); if (b) b.click(); else if (DS.arenaHallOn()) DS.arenaClose(); }); await L.sleep(1900); await both(() => DS.liveReset()); };
  const pts = () => both(() => { const b = DS.G.save.hall; return { pt: b.pt, w: b.w, l: b.l, r: b.r.length, pd: !!b.pd }; });
  const accept = async (i) => { A(await until(i, () => !!document.querySelector('#app .ov.lvov [data-lv="yes"]'), 6000), 'asked'); await P[i].p.click('#app .ov.lvov [data-lv="yes"]'); };

  // ① 서로 같은 때에 청한다 → 한 판으로 합쳐진다. 그 판에서: 싸우는 중의 「거절」은 버린다 · 화면이 멈춰 있던 쪽이 진다
  await both((id) => DS.liveAsk(id === 'uLiveA001' ? 'uLiveB002' : 'uLiveA001'), null).catch(() => {});
  await ev(0, () => DS.liveState() || DS.liveAsk('uLiveB002')); await ev(1, () => DS.liveState() || DS.liveAsk('uLiveA001'));
  let c = await running(12);
  A(c[0] && c[1] && c[0].role !== c[1].role && c[0].off && c[1].off, 'both asked at the same moment: one fight, one host (' + (c[0] && c[0].role) + ' / ' + (c[1] && c[1].role) + '), official on both sides');
  const hostI = c[0].role === 'host' ? 0 : 1, guestI = 1 - hostI, p0 = await pts();
  await ev(hostI, () => { DS.liveDbg().lastPump = performance.now() - 9000; });      // 방장의 화면이 9초 멈춰 있었다
  c = await Promise.all([card(0, 9000), card(1, 9000)]);
  if (!(c[hostI] && c[guestI] && !c[hostI].win && c[guestI].win)) console.log('DBG', hostI, JSON.stringify(c), JSON.stringify(await both(() => { const S = DS.liveDbg(); return { st: DS.liveState(), done: S && S.D && S.D.done, win: S && S.D && S.D.win, how: S && S.D && S.D.how, toast: (document.querySelector('#toast') || {}).textContent, err: window.__lvErr || '' }; })));
  A(c[hostI] && c[guestI] && !c[hostI].win && c[guestI].win && /자리를 떠서/.test(c[guestI].txt), 'the side whose screen stood still for 9 seconds loses; the other wins at once');
  let p1 = await pts();
  A(p1[hostI].pt < p0[hostI].pt && p1[guestI].pt > p0[guestI].pt && p1[0].r === 0 && p1[1].r === 0 && !p1[0].pd && !p1[1].pd, 'one loss, one win, nothing left to be counted twice (' + p1[0].pt + ' / ' + p1[1].pt + ')');
  await closeAll();
  // ② 끊긴 실시간 결투(새로 고침)의 패배: 한 번, 상대가 또 세지 않는 모양으로
  c = await ev(0, () => { const b = DS.G.save.hall, r0 = b.r.length, l0 = b.l; b.pd = { id: 'uLiveB002', k: '', at: Date.now() - 4000, tp: 1000, p: 100, q: 100, n: '달빛 가문', cn: '이두울', lv: 1 }; const o = DS.hallForfeit(), o2 = DS.hallForfeit(); DS.HALL_STATE.ff = 0; return { o: !!o && !o.win, o2, r: b.r.length - r0, l: b.l - l0, lg: b.lg[0] }; });
  A(c.o && c.o2 === null && c.r === 0 && c.l === 1 && c.lg.ff === 1 && c.lg.lv === 1, 'a live fight cut by a reload is one loss, and is not put where the other side would count it again');
  // ③ 소식이 끊기면 둘 다 따로 끝까지 간다 (무효로 닫히지 않는다)
  await ev(0, () => DS.liveAsk('uLiveB002')); await accept(1);
  c = await running(10); A(c[0] && c[1], 'second fight runs');
  cut = true; await both(() => { document.querySelector('.ar-ctl.lv .lvk[data-op="a"]').click(); });
  c = await Promise.all([until(0, () => DS.liveDbg() && DS.liveDbg().core.solo, 22000), until(1, () => DS.liveDbg() && DS.liveDbg().core.solo, 22000)]);
  A(c[0] && c[1], 'the line goes dead: after 8 seconds both carry on alone');
  c = await Promise.all([card(0, 45000), card(1, 45000)]);
  A(c[0] && c[1] && !/무효/.test(c[0].txt) && !/무효/.test(c[1].txt), 'both finish their own fight and keep their own result (A ' + (c[0] && c[0].win ? 'won' : 'lost') + ', B ' + (c[1] && c[1].win ? 'won' : 'lost') + ')');
  cut = false; await closeAll();
  c = await both(() => ({ st: DS.liveState(), on: DS.arenaHallOn(), pd: !!DS.G.save.hall.pd, toast: (document.querySelector('#toast') || {}).textContent || '' }));
  A(!c[0].st && !c[1].st && !c[0].pd && !c[1].pd && !/무효/.test(c[0].toast + c[1].toast), 'no session, no pending marker, no void notice afterwards');
  // ④ 거절한 사람이 바로 다시 청해도 창은 뜨지 않는다 (60초)
  await both(() => DS.liveMock(null)); await both(() => { DS.DUEL_HP.mul = 1; DS.liveMock({ me: window.__m.me, kind: 'room', send: (j) => window.__lvSend(j) }); });
  await ev(0, () => DS.liveAsk('uLiveB002'));
  A(await until(1, () => !!document.querySelector('#app .ov.lvov [data-lv="no"]'), 6000), 'asked a third time'); await page2.click('#app .ov.lvov [data-lv="no"]'); await L.sleep(3300);
  await ev(0, () => DS.liveAsk('uLiveB002')); await L.sleep(1500);
  c = await ev(1, () => ({ prompt: !!document.querySelector('#app .ov.lvov'), st: DS.liveState() }));
  A(!c.prompt && !c.st, 'right after a refusal the same player cannot put the window up again');
  await ev(0, () => { const o = document.querySelector('#app .ov.lvov [data-close]'); if (o) o.click(); }); await L.sleep(2800); await both(() => DS.liveReset());
  // ⑤ 한쪽만 공식인 판은 없다: 훨씬 약한 챔프를 올린 쪽과는 둘 다 연습 · 나가도 점수가 움직이지 않는다
  await ev(1, () => { const s = DS.G.save; DS.charList(s).forEach(c => { c.L = 12; }); DS.pSync(s); DS.hallInduct(s, 'h'); });
  const q0 = await pts();
  await ev(1, () => DS.liveAsk('uLiveA001'));
  c = await until(0, () => { const o = document.querySelector('#app .ov.lvov'); return o && o.querySelector('[data-lv="yes"]') ? o.textContent.replace(/\s+/g, ' ') : ''; }, 6000);
  A(c && /연습 결투/.test(c) && !/이기면/.test(c), 'a far weaker champ asks: the stronger side is told it is practice (' + (c || '').slice(0, 60) + ')');
  await page.click('#app .ov.lvov [data-lv="yes"]');
  c = await running(8);
  A(c[0] && c[1] && !c[0].off && !c[1].off, 'the fight is practice on both sides');
  await ev(0, (from) => { const S = DS.liveDbg(); DS.liveIn(from, { st: 'no', to: window.__m.me, k: S.k, n: 1e9 }); }, 'uLiveB002');
  c = await ev(0, () => ({ st: DS.liveState() && DS.liveState().st, on: DS.arenaHallOn() }));
  A(c.st === 'run' && c.on, 'a 「거절」 that arrives in the middle of a fight changes nothing');
  await ev(0, () => DS.arenaClose()); await card(1, 8000); await closeAll();
  c = await pts();
  A(c[0].pt === q0[0].pt && c[1].pt === q0[1].pt && c[0].w + c[0].l === q0[0].w + q0[0].l && c[1].w + c[1].l === q0[1].w + q0[1].l && !c[0].pd && !c[1].pd, 'walking out of a practice fight moves no points on either side');
  // ⑥ 받은 쪽이 싸움터를 열지 못하면 둘 다 무효 (공짜 승리가 없다)
  await ev(1, () => { const s = DS.G.save; DS.charList(s).forEach(c => { c.L = 60; }); DS.pSync(s); DS.hallInduct(s, 'h'); });
  const r0 = await pts();
  await ev(0, () => DS.liveAsk('uLiveB002'));
  A(await until(1, () => !!document.querySelector('#app .ov.lvov [data-lv="yes"]'), 6000), 'asked once more');
  await ev(1, () => { const f = DS.arenaCan; let n = 0; DS.arenaCan = () => (++n >= 2 ? '지금은 갈 수 없다' : f()); window.__ac = f; document.querySelector('#app .ov.lvov [data-lv="yes"]').click(); });
  c = await Promise.all([until(0, () => !DS.liveState() && !DS.arenaHallOn(), 9000), until(1, () => !DS.liveState() && !DS.arenaHallOn(), 9000)]);
  await ev(1, () => { DS.arenaCan = window.__ac; });
  const r1 = await pts(), errs = await both(() => window.__lvErr || '');
  A(c[0] && c[1] && r1[0].pt === r0[0].pt && r1[1].pt === r0[1].pt && !r1[0].pd && !r1[1].pd && !errs[0] && !errs[1], 'the accepter cannot open the arena: the fight is called off on both sides, no points, no error');
  await ctx2.close();
  console.log('live530c done');
};
