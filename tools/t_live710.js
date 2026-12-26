// 7.1.0 시험: 현황의 「실시간 도전」 → 상대가 싸우는 중이면 맡아 두었다가 묻는다 → 수락 → 두 사람이 저마다 가위바위보 → 두 창의 싸움이 같다. 둘 다 전당에 챔프가 없다 (연습)
module.exports = async function (page, shot, L) {
  const A = (c, m) => { if (!c) throw new Error('ASSERT ' + m); console.log('  ok ' + m); };
  const ctx2 = await page.context().browser().newContext({ viewport: page.viewportSize(), deviceScaleFactor: 2 }), page2 = await ctx2.newPage(); await page2.goto(page.url());
  const shot2 = async n => { try { await page2.screenshot({ path: require('path').join(process.env.OUT || '.', 'b_' + n + '.png') }); } catch (e) {} };
  const P = [{ p: page, me: 'uLiveA001', cls: 'inf', nm: '달래' }, { p: page2, me: 'uLiveB002', cls: 'cav', nm: '봄이' }];
  for (const x of P) {
    const other = P.find(y => y !== x);
    await x.p.exposeFunction('__lvSend', j => { setTimeout(() => other.p.evaluate(([f, j]) => { try { DS.liveIn(f, j); } catch (e) { window.__lvErr = String(e && e.stack || e); } }, [x.me, j]).catch(() => {}), 60); });
  }
  await Promise.all(P.map(async (x, i) => { await L.newGame(x.p, { cls: x.cls }); await L.skipStory(x.p);
    await x.p.evaluate(([me, nm, o]) => { DS.G.quiet = true; const s = DS.G.save, now = Date.now(); s.opt.cine = 'off'; s.founder = nm; DS.charList(s).forEach(c => { c.L = 45; }); DS.pSync(s); delete s.hall;
      DS.DUEL_HP.mul = 3; DS.hallMock({ me, docs: {} }); DS.liveMock({ me, kind: 'room', send: j => window.__lvSend(j) });
      const O = DS.Online; O.st = 'ready'; O.uid = me; O.plState = 'ok'; O.plUnsub = () => {}; O.roomUnsub = () => {}; O.room = {}; const none = { orderBy: () => none, limit: () => none, where: () => none, get: () => Promise.resolve({ docs: [] }), onSnapshot: () => () => {} }; O.db = { collection: () => none, doc: () => ({ set: () => Promise.resolve(), get: () => Promise.resolve(null) }) };
      const mk = (id, name) => ({ id, name, cls: 'cav', tier: 5, cleared: 4, top: 5, merged: 0, time: 4000, at: now, seen: now, zone: '', nw: 0, sq: '' }); O.players = [mk(me, nm), mk(o[0], o[1]), Object.assign(mk('uOff', '차돌'), { at: now - 9e7 })]; O.peers = [{ kind: 'viewer', by: o[0], peer: 'p' }]; }, [x.me, x.nm, [P[1 - i].me, P[1 - i].nm]]); }));
  const ev = (i, f, a) => P[i].p.evaluate(f, a), both = (f, a) => Promise.all([ev(0, f, a), ev(1, f, a)]);
  const until = async (i, f, ms, a) => { const t0 = Date.now(); for (;;) { const v = await ev(i, f, a); if (v) return v; if (Date.now() - t0 > ms) return null; await L.sleep(80); } };
  // ── 단추 ──
  await ev(0, () => { DS.ui.closeAll(); DS.openMenu('online'); DS.Online.redraw(); }); await L.sleep(700); await shot('row');
  let c = await ev(0, () => [...document.querySelectorAll('.onl-list .orow')].map(r => ({ t: r.querySelector('.onm').textContent, b: [...r.querySelectorAll('.obtn button')].map(b => b.textContent), fit: [...r.querySelectorAll('button')].every(b => { const q = b.getBoundingClientRect(); return q.height >= 43.5 && q.right <= innerWidth && b.scrollWidth <= b.clientWidth + 1; }) })));
  const row = n => c.find(x => x.t === n); A(row('봄이').b.join() === '실시간 도전,기록과 도전,구경' && row('차돌').b.join() === '도전' && row('달래').b.length === 0 && c.every(x => x.fit), 'who is here has 실시간 도전, who is away only 도전 ' + JSON.stringify(c));
  // ── 상대가 싸우는 중: 맡아 두고, 끝나면 묻는다 ──
  await ev(1, () => { DS.ui.closeAll(); window.__sim = DS.G.sim; Object.defineProperty(DS.G.sim, 'combat', { configurable: true, get: () => true, set: () => {} }); });
  await ev(0, () => document.querySelector('.onl-list [data-wt="live"]').click());
  A(await until(0, () => { const h = document.querySelector('.lvov .lvheld'); return h && !h.hidden && /끝나면/.test(h.textContent); }, 4000), 'the asker is told: the other is fighting, they will be asked right after'); await shot('held');
  A(await ev(1, () => !!DS.liveHeld() && !document.querySelector('.ov.lvov')), 'nothing covers the screen of the one who fights');
  await ev(1, () => { delete window.__sim.combat; window.__sim.combat = false; });
  c = await until(1, () => { const o = document.querySelector('#app .ov.lvov [data-lv="yes"]'); return o ? document.querySelector('#app .ov.lvov').textContent.replace(/\s+/g, ' ') : null; }, 6000); await shot2('asked');
  A(c && /달래의 /.test(c) && /실시간 결투를 청했다/.test(c) && /연습/.test(c), 'the fight is over: B is asked, by name, practice ' + c);
  await page2.click('#app .ov.lvov [data-lv="yes"]');
  A((await Promise.all([0, 1].map(i => until(i, () => DS.liveDbg() && DS.liveDbg().core && DS.liveDbg().core.tick > 8, 12000)))).every(Boolean), 'both are in the same fight');
  // ── 가위바위보: 저마다 낸다 (A 바위, B 가위) ──
  for (let n = 0; n < 3; n++) {
    const got = await Promise.all([0, 1].map(i => until(i, () => { const D = DS.liveDbg() && DS.liveDbg().D; if (!D || D.done) return 'end'; return document.querySelector('.ar-rps [data-p]') ? 'rps' : null; }, 40000)));
    if (got.indexOf('end') >= 0 || got.indexOf(null) >= 0) { A(n > 0, 'at least one throw came (' + got + ')'); break; }
    if (!n) { await shot('rps'); }
    await Promise.all([ev(0, () => document.querySelector('.ar-rps [data-p="1"]').click()), ev(1, () => document.querySelector('.ar-rps [data-p="0"]').click())]);
    const say = await Promise.all([0, 1].map(i => until(i, () => { const e = document.querySelector('.ar-rps.hit'); return e ? e.textContent : null; }, 6000))); if (!n) await Promise.all([shot('won'), shot2('lost')]);
    c = await both(() => ({ mo: DS.liveDbg().D.mo, log: DS.liveDbg().D.rlog.slice(-1)[0] }));
    A(c[0].log.slice(1).join() === '1,0,1' && c[1].log.slice(1).join() === '1,0,1' && /이겼다/.test(say[0]) && /졌다/.test(say[1]) && c[0].mo.arA === n + 1 && c[1].mo.arB === -n - 1, 'throw ' + (n + 1) + ': both hands reach both phones, one wins and one loses ' + JSON.stringify(c.map(x => x.mo)));
    await Promise.all([0, 1].map(i => until(i, () => !document.querySelector('.ar-rps'), 6000)));
  }
  await both(() => { const b = document.querySelector('.ar-ctl.lv .lvk[data-op="a"]'); if (b) b.click(); });
  c = await Promise.all([0, 1].map(i => until(i, () => { const r = document.querySelector('.ar-res .ar-rcard'); return r ? { t: r.textContent.replace(/\s+/g, ' '), w: r.classList.contains('hlwin') } : null; }, 100000)));
  A(c[0] && c[1] && c[0].w !== c[1].w && /연습 결투/.test(c[0].t), 'one wins, one loses, no record ' + (c[0] && c[0].t.slice(0, 90))); await shot('result');
  c = await both(() => ({ h: DS.liveDbg() ? DS.liveDbg().D.hash() : 0, e: window.__lvErr || '', rec: DS.G.save.hall ? (DS.G.save.hall.w | 0) + (DS.G.save.hall.l | 0) : 0, up: !!(DS.G.save.hall && DS.G.save.hall.c) }));
  A(c[0].h === c[1].h && !c[0].e && !c[1].e && !c[0].rec && !c[1].rec && !c[0].up, 'the same fight on both phones, nothing recorded, no champ slipped into the hall'); await ctx2.close();
};
