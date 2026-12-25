// 따끄쎄이버 「지금 접속한 사람 · 구경하기」 검사: 접속 목록 · 구경의 시작과 끝 · 마을 / 들판 / 본편 싸움이 따라오는가 · 허락을 끈 때 · 끊긴 때 · 엉터리 값 · 내 저장이 그대로인가 · 쓰기 횟수
//   ① ~ ⑦: 방의 통로 흉내 (DS.liveMock) · ⑧: 웹 판의 통로 흉내 (가짜 Firestore: 전당 문서의 lv 칸). 실제 서비스에는 아무것도 쓰지 않는다
module.exports = async function (page, shot, L) {
  const A = (c, m) => { if (!c) throw new Error('ASSERT ' + m); console.log('  ok ' + m); };
  const ctx2 = await page.context().browser().newContext({ viewport: page.viewportSize(), deviceScaleFactor: 1, hasTouch: true });
  const page2 = await ctx2.newPage(); await page2.goto(page.url());
  page2.on('pageerror', e => { console.log('SCRIPT ERROR (page 2) ' + e); errs2++; }); let errs2 = 0;
  // 0 = 보는 쪽 (찍는 화면) · 1 = 노는 쪽
  const P = [{ p: page, me: 'uSeeA00001', cls: 'cav', name: '김하나', al: '새벽' }, { p: page2, me: 'uPlayB0002', cls: 'inf', name: '이두울', al: '달빛' }];
  const sent = { uSeeA00001: [], uPlayB0002: [] }; let cut = false;
  for (const x of P) {
    const other = P.find(y => y !== x);
    await x.p.exposeFunction('__send', (json) => { sent[x.me].push(json); if (!cut) setTimeout(() => other.p.evaluate(([f, j]) => DS.liveIn(f, j), [x.me, json]).catch(() => {}), 60); });
    await L.newGame(x.p, { cls: x.cls, name: x.name });
    await x.p.evaluate(([me, al]) => { DS.G.quiet = true; const s = DS.G.save; s.opt.cine = 'off'; s.gold = 50000; DS.allySet(s, al); DS.charList(s).forEach(c => { c.L = 30; }); DS.pSync(s); DS.rebuildParty(); DS.liveMock({ me, kind: 'room', send: j => window.__send(j) }); DS.liveNet.get(); }, [x.me, x.al]);
  }
  const ev = (i, f, a) => P[i].p.evaluate(f, a);
  const until = async (i, f, ms, a) => { const t0 = Date.now(); for (;;) { const v = await ev(i, f, a); if (v) return v; if (Date.now() - t0 > ms) return null; await L.sleep(120); } };
  const toastIs = (i, re) => until(i, (q) => { const t = document.querySelector('#toast'), m = t && t.classList.contains('on') ? t.textContent : ''; return new RegExp(q).test(m) ? m : ''; }, 4000, re.source);
  const toast = i => ev(i, () => (document.querySelector('#toast') || {}).textContent || '');
  const noOv = i => until(i, () => !document.querySelector('#app .ov.wtov:not(.ghost)') && !DS.watchState(), 4000);
  let c;

  // ① 접속 목록 (현황 탭 맨 위)
  const list = (nw) => ev(0, (nw) => {
    const O = DS.Online, now = Date.now(); O.st = 'ready'; O.uid = 'uSeeA00001'; O.plState = 'ok'; O.plUnsub = O.plUnsub || (() => {}); O.roomUnsub = O.roomUnsub || (() => {}); O.room = {}; const none = { orderBy: () => none, limit: () => none, where: () => none, get: () => Promise.resolve({ docs: [] }), onSnapshot: () => () => {} }; O.db = { collection: () => none, doc: () => ({ set: () => Promise.resolve(), get: () => Promise.resolve(null) }) };
    const mk = (id, name, cls, tier, zone, at) => ({ id, name, cls, tier, cleared: 3, top: tier, merged: 0, time: 5000, at, seen: 0, zone, nw: 0 });
    O.players = [mk('uPlayB0002', '이두울', 'inf', 3, 'haemil', now - 20000), mk('uThree0003', '<b>박셋</b>', 'mag', 6, Object.keys(DS.ZONES)[2], now - 60000), mk('uOld000004', '옛사람', 'arc', 5, 'haemil', now - 9e6)];
    O.players[1].nw = nw ? 1 : 0;
    O.peers = O.players.slice(0, 2).map(r => ({ kind: 'viewer', by: r.id, peer: r.id }));
    const doc = { v: 1, name: '이두울', al: '달빛', house: 'x', c: null, dr: [0, 0], wl: [0, 0], pt: 1000, r: [], at: now };
    DS.hallInduct(DS.G.save, 'h'); doc.c = JSON.parse(JSON.stringify(DS.G.save.hall.c)); doc.c.name = '이두울'; DS.HALL_STATE.rows = [DS.hallRow('uPlayB0002', doc)];
    DS.ui.closeAll(); DS.openMenu('online'); O.redraw();
  }, nw);
  await list(true); await L.sleep(600);
  c = await ev(0, () => {
    const b = document.querySelector('#wtNow'), r = [...b.querySelectorAll('.wtrow')], f = e => { const q = e.getBoundingClientRect(); return [q.width, q.height, q.right]; };
    return { h: b.querySelector('h4').textContent, first: document.querySelector('#onlBox').firstElementChild === b, rows: r.map(x => x.querySelector('.tx').textContent), me: r[0].classList.contains('me') && !r[0].querySelector('button'), btn: r.slice(1).map(x => [...x.querySelectorAll('button')].map(y => y.textContent + (y.getAttribute('aria-disabled') || ''))), fit: [...b.querySelectorAll('button')].every(x => { const q = f(x); return q[0] >= 44 && q[1] >= 44 && q[2] <= innerWidth; }), over: document.documentElement.scrollWidth <= innerWidth, old: !!document.querySelector('#onlBox .onl-list'), html: !!b.querySelector('.tx b b') };
  });
  A(/지금 접속한 사람 3명/.test(c.h) && c.first && c.me && c.rows.length === 3 && /새벽.*나/.test(c.rows[0]) && /이두울/.test(c.rows[1]) && /달빛 가문/.test(c.rows[1]) && /전민동/.test(c.rows[1]) && !c.html, 'the online list sits on top of the tab: me first, then who is here (name, house, place) ' + JSON.stringify(c.rows));
  A(c.btn[0].join() === '구경,도전' && c.btn[1].join() === '구경true' && c.fit && c.over && c.old, 'buttons: watch (dim when that person turned it off), fight only for a person with a champ, 44px, nothing runs over the edge, the old list follows');
  await shot('list');
  await ev(0, () => DS.ui.closeAll());

  // 저장 견주기: 플레이 시간까지 그대로인가
  await ev(0, () => { window.__snap = () => { const s = JSON.parse(JSON.stringify(DS.G.save)); return { s: JSON.stringify(s), units: JSON.stringify(DS.G.sim.units.map(u => [u.id, u.x, u.y, u.hp, u.mp, u.gauge, u.dead])), t: DS.G.sim.t, zone: DS.G.zone.id }; }; });
  // 노는 쪽의 자리와 보는 쪽의 자리를 견준다 (보는 쪽은 조금 뒤를 본다 → 잠깐 사이의 자취 가운데 가까운 것)
  const watchNear = async (ms) => {
    const tr = [], out = [], t0 = Date.now();
    while (Date.now() - t0 < ms) {
      const b = await ev(1, () => { const C = DS.watchCast(), o = {}; Object.keys(C.refs).forEach(i => { const u = C.refs[i]; if (!u.dead) o['w' + i] = [u.x, u.y, Math.ceil(100 * u.hp / u.mhp), u.side]; }); return o; }); tr.push([Date.now(), b]);
      const a = await ev(0, () => { const S = DS.watchState(); if (!S || !S.us) return null; const o = {}; Object.keys(S.us).forEach(k => { const u = S.us[k], v = S.view.vu[k]; o[k] = [v ? v.x : u.x, v ? v.y : u.y, u.hp, u.side]; }); return o; }); if (a) out.push([Date.now(), a]);
      await L.sleep(150);
    }
    let n = 0, bad = 0, hpBad = 0, moved = 0; const first = {};
    out.forEach(([t, a]) => { if (t - t0 < 3200) return; Object.keys(a).forEach(k => {
      const near = tr.filter(x => x[0] <= t + 50 && x[0] > t - 4200 && x[1][k]).map(x => x[1][k]); if (!near.length) return; n++;
      if (Math.min(...near.map(q => Math.abs(q[0] - a[k][0]) + Math.abs(q[1] - a[k][1]))) > 1.6) bad++;
      if (Math.min(...near.map(q => Math.abs(q[2] - a[k][2]))) > 12) hpBad++;
      if (first[k] && (Math.abs(first[k][0] - a[k][0]) + Math.abs(first[k][1] - a[k][1])) > 1.5) moved++; first[k] = first[k] || a[k];
    }); });
    return { n, bad, hpBad, moved, seen: Object.keys(first).length };
  };

  // ② 구경 시작: 마을
  await L.sleep(1800);
  A(sent.uPlayB0002.length === 0, 'nobody watches: the player sends nothing');
  const s0 = await ev(0, () => { DS.G.save.opt.pubNote = 1; DS.peekStart('uPlayB0002', '이두울'); return window.__snap(); });
  A(await until(0, () => { const S = DS.watchState(); return S && S.live && S.view; }, 8000), 'watching starts');
  await ev(1, () => { const g = DS.G, me = g.sim.cmds()[0]; let n = 0; window.__walk = setInterval(() => { n++; if (!DS.G.scn && DS.G.zone.town) g.sim.cmd ? g.sim.cmd(me.id, 9, n % 2 ? 11 : 6) : me.order = { t: 'move', x: 9, y: n % 2 ? 11 : 6 }; }, 2600); });
  c = await watchNear(9000);
  A(c.n > 10 && c.bad / c.n < 0.1 && c.moved > 0, 'town: the walk is followed ' + JSON.stringify(c));
  await shot('town');
  c = await ev(0, () => { const S = DS.watchState(), o = document.querySelector('.wtov'), b = [...o.querySelectorAll('.wt-bot button')].map(x => x.getBoundingClientRect()); return { place: S.place, nm: o.querySelector('.wt-top b').textContent, msg: S.note, btn: b.every(r => r.height >= 44 && r.right <= innerWidth && r.bottom <= innerHeight), peek: DS.G.peek, town: S.sim.mode }; });
  A(/전민동/.test(c.place) && c.nm === '이두울' && !c.msg && c.btn && c.peek === 1 && c.town === 'town', 'name and place on top, two buttons at the bottom ' + JSON.stringify(c));
  c = await ev(1, () => { const e = document.querySelector('#wtSeen'), r = e.getBoundingClientRect(); return { t: e.textContent, on: !e.hidden, fit: r.right <= innerWidth && r.height < 34 }; });
  A(c.on && c.t === '새벽 님이 구경 중' && c.fit, 'the player sees a small note: ' + c.t);
  c = await until(0, () => { const p = document.querySelector('.wt-sq'), st = DS.watchState(); return p && st && st.live && p.querySelector('.sqc.lord') ? { t: p.innerText.replace(/\s+/g, ' '), n: p.querySelectorAll('.sqc').length } : null; }, 6000); const own = await ev(1, () => { const r = DS.squadRead(DS.squadPack(DS.G.save, 1)); return { n: r[0].n, L: r[0].tier + '단 Lv' + r[0].lv }; });
  A(c && c.n === 10 && c.t.indexOf(own.n) >= 0 && c.t.indexOf(own.L) >= 0, 'the squad that player has now is shown below (' + own.n + ' ' + own.L + ')');
  // 응원
  await page.click('.wtov [data-wv="cheer"]');
  A(await until(1, () => { const e = document.querySelector('#wtSeen'); return !e.hidden && DS.WATCH_CHEER.some(w => e.textContent === '새벽 님: ' + w); }, 3000), 'a cheer (one of the fixed words) pops up on the player');
  await page2.screenshot({ path: (process.env.OUT || '.') + '/player_cheer.png' });
  A(await ev(0, () => document.querySelector('.wtov [data-wv="cheer"]').disabled), 'the cheer button rests for a while');

  // ③ 들판
  await ev(1, () => { clearInterval(window.__walk); const z = Object.keys(DS.ZONES).find(k => !DS.ZONES[k].town); DS.enterZone(z); const sm = DS.G.sim, me = sm.byId[DS.G.sel]; const e = sm.units.filter(u => u.side === 'enemy' && !u.dead).sort((a, b) => Math.abs(a.x - me.x) + Math.abs(a.y - me.y) - Math.abs(b.x - me.x) - Math.abs(b.y - me.y))[0]; const p = sm.freeNear(e.x + 4, e.y, 'foot', 8); sm.moveTo(me, p.x, p.y); DS.G.view.vu[me.id].x = p.x; DS.G.view.vu[me.id].y = p.y; sm.hunt = true; DS.G.save.opt.hunt = true; sm.cmds().forEach(c => { c.auto = true; }); });
  A(await until(0, () => { const S = DS.watchState(); return S && S.sim && S.sim.mode === 'zone'; }, 9000), 'the player leaves town: the field shows up');
  c = await watchNear(13000); await shot('field');
  A(c.n > 30 && c.bad / c.n < 0.12 && c.hpBad / c.n < 0.2 && c.seen > 1, 'field hunt: places and health follow ' + JSON.stringify(c));

  // ④ 본편 싸움
  await ev(1, () => { DS.G.save.opt.hunt = true; DS.startScenario(DS.scn(3)); DS.G.sim.hunt = true; });
  A(await until(0, () => { const S = DS.watchState(); return S && S.sim && S.sim.mode === 'scn' && /시나리오 3/.test(S.place); }, 9000), 'a story fight starts: the watcher sees it');
  await L.sleep(3000); c = await watchNear(16000); await shot('story');
  A(c.n > 60 && c.bad / c.n < 0.12 && c.hpBad / c.n < 0.2, 'story fight: places and health follow ' + JSON.stringify(c));
  c = await ev(0, () => { const S = DS.watchState(); return { st: S.stat, w: S.sim.w + 'x' + S.sim.h }; }); console.log('  story', JSON.stringify(c), 'longest packet', Math.max(...sent.uPlayB0002.map(j => j.length)));
  A(c.st.bad === 0 && Math.max(...sent.uPlayB0002.map(j => j.length)) < 5700, 'every packet is read and stays small');

  // ⑤ 나가면 있던 그대로 · 보내기도 멈춘다
  const s1 = await ev(0, () => { document.querySelector('.wtov [data-wv="out"]').click(); return window.__snap(); }); A(await noOv(0), 'leaving closes the window');
  A(s1.zone === s0.zone && s1.units === s0.units && s1.t === s0.t, 'my own field stood still: same places, same engine time');
  c = await ev(0, ([a, b]) => { const x = JSON.parse(a), y = JSON.parse(b), d = []; for (const k of new Set([...Object.keys(x), ...Object.keys(y)])) if (JSON.stringify(x[k]) !== JSON.stringify(y[k])) d.push(k + (k === 'time' ? ':' + (y[k] - x[k]).toFixed(1) : '')); return d; }, [s0.s, s1.s]);
  A(!c.length, 'my save did not change (' + (c.join() || 'nothing') + ')');
  A(await until(1, () => !DS.watchCast().on && document.querySelector('#wtSeen').hidden, 3000), 'the player stops sending and the note goes away');
  const n0 = sent.uPlayB0002.length; await L.sleep(3000); A(sent.uPlayB0002.length <= n0 + 1, 'nothing more is sent');
  await ev(1, () => { DS.ui.closeAll(); DS.enterZone('haemil'); });

  // ⑥ 허락을 끈 사람 · 끊긴 사람 · 자리를 비운 사람
  await ev(1, () => { DS.G.save.opt.wt = false; });
  c = await ev(1, () => ({ x: DS.onlineXP.map(f => f(DS.G.save)).some(p => p && p.nw === 1), fix: (() => { const s = JSON.parse(JSON.stringify(DS.G.save)); s.opt.wt = 'x'; return DS.fixSave(s).opt.wt === undefined; })(), keep: DS.fixSave(JSON.parse(JSON.stringify(DS.G.save))).opt.wt === false }));
  A(c.x && c.fix && c.keep, 'the setting is one field in the save, odd values are dropped, and the public record carries it');
  await ev(0, () => DS.peekStart('uPlayB0002', '이두울')); A(await noOv(0) && await toastIs(0, /구경을 꺼 둔/), 'a person who turned it off is not shown: ' + await toast(0));
  await ev(0, () => DS.watchReset()); await ev(1, () => { delete DS.G.save.opt.wt; });
  await L.sleep(4200); await ev(0, () => { DS.WATCH.lost.room = 3500; DS.WATCH.wait = 3500; DS.peekStart('uPlayB0002', '이두울'); });
  A(await until(0, () => { const S = DS.watchState(); return S && S.live; }, 8000), 'watching again');
  cut = true; A(await until(0, () => !DS.watchState(), 9000) && await toastIs(0, /끊겼/), 'the line is cut: told and sent back (' + await toast(0) + ')');
  await ev(0, () => DS.peekStart('uPlayB0002', '이두울')); A(await until(0, () => !DS.watchState(), 9000) && await toastIs(0, /대답이 없/), 'nobody answers: told and sent back'); cut = false;
  await ev(1, () => DS.watchReset()); await ev(0, () => { DS.WATCH.lost.room = 16000; DS.WATCH.wait = 15000; });
  // 10분: 계속 볼지 묻는다
  await ev(0, () => { DS.WATCH.ask = 1500; DS.WATCH.askWait = 5000; DS.peekStart('uPlayB0002', '이두울'); });
  A(await until(0, () => { const b = document.querySelector('.wtov [data-wv="stay"]'); return b && b.getBoundingClientRect().height >= 44; }, 6000), 'after the time is up it asks'); await L.sleep(500); await shot('ask');
  await ev(0, () => { DS.WATCH.ask = 5000; document.querySelector('.wtov [data-wv="stay"]').click(); });
  A(await until(0, () => { const S = DS.watchState(); return S && S.live && !S.note; }, 4000), 'staying goes on');
  A(await until(0, () => !DS.watchState(), 15000), 'no answer: it closes by itself'); await ev(0, () => { DS.WATCH.ask = 600000; DS.WATCH.askWait = 30000; });
  // 구경 가운데 결투 청이 와도 통로가 섞이지 않는다
  await ev(0, () => { DS.hallInduct(DS.G.save, 'h'); DS.peekStart('uPlayB0002', '이두울'); }); await ev(1, () => DS.hallInduct(DS.G.save, 'h'));
  A(await until(0, () => { const S = DS.watchState(); return S && S.live; }, 8000), 'watching once more');
  await ev(1, () => { DS.ui.closeAll(); DS.G.save.opt.hunt = false; return DS.liveAsk('uSeeA00001'); });
  A(await until(0, () => !!document.querySelector('.ov.lvov [data-lv="yes"]'), 6000), 'the watched person asks for a duel: the watcher gets the question');
  await L.sleep(500); A(await ev(0, () => { const b = document.querySelector('.ov.lvov [data-lv="yes"]'), r = b.getBoundingClientRect(), e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return e === b || b.contains(e); }), 'the question lies on top of the watch screen');
  await ev(0, () => document.querySelector('.ov.lvov [data-lv="yes"]').click());
  c = await Promise.all([0, 1].map(i => until(i, () => { const D = DS.liveDbg(); return D && D.core && D.core.tick > 40 ? { w: !!DS.watchState(), bad: D.core.bad } : null; }, 14000)));
  A(c[0] && c[1] && !c[0].w && !c[0].bad && !c[1].bad, 'they fight for real: the watch window is gone, the two fights agree');
  // 결투를 하는 사람을 셋째 사람이 본다: 장면이 결투 소식에 얹혀 간다 (쓰기가 늘지 않는다)
  const d0 = sent.uPlayB0002.length; await ev(1, () => { const D = DS.liveNet.now(); window.__w0 = D.writes; DS.liveIn('uThird0003', JSON.stringify({ st: 'watch', to: 'uPlayB0002', k: 'yyyyyyyy', nm: '박셋', n: 1, at: Date.now() })); }); await L.sleep(3500);
  const du = sent.uPlayB0002.slice(d0).map(j => JSON.parse(j)), wv = du.filter(o => o && o.w); c = await ev(0, (w) => { const p = DS.watchParse(w); return p ? { m: p.S.m, name: p.S.name, u: p.F[p.F.length - 1].u.map(x => x.d.side + x.d.role + x.hp) } : null; }, (wv[wv.length - 1] || {}).w || '');
  const bad = await Promise.all([0, 1].map(i => ev(i, () => { const D = DS.liveDbg(); return D && D.core ? D.core.bad : 'none'; }))); await page2.screenshot({ path: (process.env.OUT || '.') + '/player_duel.png' });
  A(c && c.m === 'd' && c.u.length === 2 && wv.length > 2 && du.every(o => o && o.st === 'run') && !bad[0] && !bad[1], 'a third person can watch the live duel: the scene rides on the duel messages, the duel goes on ' + JSON.stringify(c));
  // 그 장면을 실제로 그려 본다
  const last = wv[wv.length - 1].w;
  await ev(1, () => DS.arenaClose()); await L.sleep(2500); await ev(0, () => DS.arenaClose()); await L.sleep(1500); for (const i of [0, 1]) await ev(i, () => { DS.ui.closeAll(); DS.liveReset(); DS.watchReset(); });
  await ev(0, (w) => { DS.peekStart('uDuel00005', '최다섯'); const f = JSON.parse(w); let n = 0; window.__du = setInterval(() => { if (!DS.watchState()) return clearInterval(window.__du); const a = JSON.parse(w); a[3].forEach(x => { x[0] += ++n * 1000; x[3][1] = 4 + n % 3; }); DS.liveIn('uDuel00005', JSON.stringify({ st: 'run', to: 'uOther', k: 'qqqqqqqq', n: n, h: 5, w: JSON.stringify(a) })); }, 1000); }, last);
  A(await until(0, () => { const S = DS.watchState(); return S && S.live && S.sim && Object.keys(S.us).length === 2 && S.place === '결투'; }, 6000), 'the duel is drawn from those messages'); await L.sleep(2500); await shot('duel'); await ev(0, () => { clearInterval(window.__du); DS.watchReset(); });

  // ⑦ 엉터리 값
  c = await ev(0, (good) => {
    const f = JSON.parse(good).f, P = DS.watchParse, G0 = JSON.parse(f), m = (fn) => { const a = JSON.parse(f); fn(a); return P(JSON.stringify(a)); }, out = {};
    out.good = !!P(f); out.junk = [null, 5, '', '{}', '[]', '[1]', '[1,null,[],[]]', 'x'.repeat(20000), '[1,{"m":"t","z":"__proto__"},[],[]]', '[1,{"m":"t","z":"constructor"},[[1]],[[1]]]'].every(x => P(x) === null);
    out.zone = m(a => { a[1] = { m: 'f', z: 'nowhere', k: 1 }; }) === null;
    out.map = m(a => { a[1] = { m: 's', z: 3, w: 9999, r: '.'.repeat(100), k: 1 }; }) === null && m(a => { a[1] = { m: 's', z: 3, w: 10, r: '<'.repeat(100), k: 1 }; }) === null && m(a => { a[1] = { m: 's', z: 99999, w: 10, r: '.'.repeat(100), k: 1 }; }) === null;
    out.sprite = m(a => { a[2].forEach(r => { r[3] = 'no_such_thing'; }); }) === null && m(a => { a[2].forEach(r => { r[3] = '<img src=x onerror=alert(1)>'; }); }) === null;
    let p = m(a => { a[3].forEach(q => { q[3][1] = 1e9; q[3][2] = -50; q[3][3] = 5e9; }); }); out.clamp = !!p && p.F.every(q => q.u.every(u => u.x >= 0 && u.y >= 0 && u.x < p.S.w && u.y < p.S.h && u.hp <= 100));
    p = m(a => { a[3].forEach(q => { q[3][1] = 'NaN'; }); }); out.nan = !p || p.F.every(q => q.u.every(u => Number.isInteger(u.x)));
    p = m(a => { const r = a[2][0]; for (let i = 0; i < 3000 && JSON.stringify(a).length < 8000; i++) a[2].push([900 + i].concat(r.slice(1))); }); out.many = !p || p.F.every(q => q.u.length <= 48);
    p = m(a => { a[3].forEach(q => { q[4] = [['s', 0, q[3][0], 'constructor', 1, 1, '1.1'], ['h', 0, 77777, 5, 0], ['zz'], null, ['h', 0, q[3][0], 1e99, 0], ['s', 0, q[3][0], Object.keys(DS.SKILLS)[0], 2, 2, 'x.y.900.3.2.2']]; }); }); out.ev = !!p && p.F.every(q => q.ev.every(e => e.t !== 'skill' || (DS.SKILLS.hasOwnProperty(e.sk) && e.tiles.length === 1)));
    out.big = m(a => { a[2].forEach(r => { r[9] = 5; r[10] = 5; r[5] = 'nope'; }); }) === null;
    return out;
  }, sent.uPlayB0002.find(j => /"f":"\[1,\{"m":"t"/.test(j.replace(/\\"/g, '"'))) || sent.uPlayB0002.find(j => /"f"/.test(j)));
  A(Object.values(c).every(Boolean), 'odd values are dropped or held in range ' + JSON.stringify(c));
  await ev(0, () => DS.peekStart('uPlayB0002', '이두울')); await until(0, () => { const S = DS.watchState(); return S && S.live; }, 8000);
  c = await ev(0, () => { const at = Date.now(); for (const x of [{ st: 'show', f: 'zz' }, { st: 'show', f: { a: 1 } }, { st: 'show', f: '[1,{"m":"f","z":"x"},[],[]]' }, { st: 'show', no: 'x' }, { st: 'watch' }, [], 'x', 7]) { try { if (x && typeof x === 'object') { x.n = 1e6; x.at = at - (x.st === 'watch' ? 1e9 : 0); } DS.liveIn('uPlayB0002', JSON.stringify(x)); } catch (e) { return 'threw ' + e; } } return !!DS.watchState() || 'closed'; });
  A(c === true || c === 'closed', 'junk from the line does not break the screen (' + c + ')');
  await ev(0, () => DS.liveIn('uPlayB0002', JSON.stringify({ st: 'watch', to: 'uSeeA00001', k: 'abcdefgh', nm: '<img src=x>대통령', n: 5e6, at: Date.now() })));
  c = await ev(0, () => { DS.watchReset(); DS.liveIn('uX00000001', JSON.stringify({ st: 'watch', to: 'uSeeA00001', k: 'abcdefgh', nm: '<img src=x onerror=1>', n: 5, at: Date.now() })); const e = document.querySelector('#wtSeen'); const r = { t: e.textContent, img: !!e.querySelector('img'), on: DS.watchCast().on }; DS.watchReset(); return r; });
  A(!c.img && c.on && /구경 중/.test(c.t) && !/[<>]/.test(c.t), 'a rude or broken name does not get on the screen (' + c.t + ')');
  await ev(1, () => DS.watchReset());

  // ⑧ 웹 판의 통로 (가짜 Firestore): 전당 문서가 없던 사람도 된다 · 여럿이 봐도 쓰기는 한 벌 · 쓰기 횟수
  const db = { docs: {}, writes: {}, reads: {}, bad: 0 };
  const push = (id) => P.forEach(x => x.p.evaluate(([i, j]) => window.__dbIn && window.__dbIn(i, j), [id, db.docs[id] ? JSON.stringify(db.docs[id]) : 'null']).catch(() => {}));
  for (const x of P) {
    await x.p.exposeFunction('__dbSet', (id, json, up) => { db.writes[id] = (db.writes[id] || 0) + 1; if (up && !db.docs[id]) return 'not-found'; db.docs[id] = up ? Object.assign(db.docs[id], JSON.parse(json)) : JSON.parse(json); setTimeout(() => push(id), 200); return ''; });
    await x.p.exposeFunction('__dbGet', (id) => { db.reads[x.me] = (db.reads[x.me] || 0) + 1; return db.docs[id] ? JSON.stringify(db.docs[id]) : 'null'; });
    await x.p.exposeFunction('__dbRead', () => { db.reads[x.me] = (db.reads[x.me] || 0) + 1; });
    await x.p.evaluate((me) => {
      const O = DS.Online; O.st = 'ready'; O.uid = me; O.room = null; delete DS.G.save.hall; DS.HALL_STATE.werr = ''; DS.watchReset();
      const subs = window.__subs = [], docs = {}, strict = (v, a) => { if (v === undefined) throw { code: 'invalid-argument' }; if (Array.isArray(v)) { if (a) throw { code: 'invalid-argument' }; v.forEach(y => strict(y, true)); } else if (v && typeof v === 'object') Object.keys(v).forEach(k => strict(v[k], false)); };
      const fire = (s) => { if (s.id) { window.__dbRead(); s.cb({ exists: !!docs[s.id], id: s.id, data: () => docs[s.id] }); } else { const l = Object.keys(docs).filter(i => docs[i] && docs[i][s.f] === s.v); const sig = JSON.stringify(l.map(i => docs[i])); if (sig !== s.sig) { s.sig = sig; if (l.length) window.__dbRead(); s.cb({ docs: l.map(i => ({ id: i, exists: true, data: () => docs[i] })) }); } } };
      window.__dbIn = (id, json) => { docs[id] = JSON.parse(json); subs.forEach(s => { if (!s.id || s.id === id) fire(s); }); };
      const wr = (id, o, up) => { strict(o, false); return window.__dbSet(id, JSON.stringify(o), up).then(c => { if (c) throw { code: c }; }); };
      const un = s => () => { const i = subs.indexOf(s); if (i >= 0) subs.splice(i, 1); };
      O.db = { doc: (path) => { const id = path.split('/')[1], hall = path.indexOf('hall/') === 0; return { update: o => hall ? wr(id, o, true) : Promise.resolve(), set: o => hall ? wr(id, o, false) : Promise.resolve(), get: () => window.__dbGet(id).then(j => ({ exists: j !== 'null', data: () => JSON.parse(j) })), onSnapshot: cb => { const s = { id, cb }; subs.push(s); window.__dbGet(id).then(j => { docs[id] = JSON.parse(j); fire(s); }); return un(s); } }; },
        collection: () => ({ where: (f, op, v) => ({ onSnapshot: cb => { const s = { f, v, cb, sig: '' }; subs.push(s); setTimeout(() => cb({ docs: [] }), 0); return un(s); }, orderBy: () => ({ limit: () => ({ get: () => { window.__q = (window.__q || 0) + 1; return Promise.resolve({ docs: [{ id: 'a1' }, { id: 'b2' }, { id: O.uid }] }); } }) }) }) }) };
      O.onlineSet = () => ({ ids: {}, others: 0 }); O.plUnsub = null; DS.liveMock(null); DS.liveListen();
    }, x.me);
  }
  await ev(1, () => { DS.G.save.opt.hunt = true; DS.ui.closeAll(); DS.startScenario(DS.scn(4)); DS.G.sim.hunt = true; });
  await ev(0, () => DS.peekStart('uPlayB0002', '이두울'));
  A(await until(0, () => { const S = DS.watchState(); return S && S.live && S.view && S.sim.mode === 'scn'; }, 12000), 'web line: a person without a hall document can watch one without a hall document');
  await ev(1, () => DS.liveIn('uThird0003', JSON.stringify({ st: 'watch', to: 'uPlayB0002', k: 'zzzzzzzz', nm: '박셋', n: 1, at: Date.now() })));
  c = await ev(1, () => ({ who: DS.watchCast().who.length, t: document.querySelector('#wtSeen').textContent })); A(c.who === 2 && /외 1명이 구경 중/.test(c.t), 'two people watch: ' + c.t);
  const w1 = Object.assign({}, db.writes), r1 = Object.assign({}, db.reads), t1 = Date.now();
  // 실제로는 둘째 사람의 문서가 목록에 없으니 다음 소식에 빠진다 (목록에서 빠지면 나간 것)
  await L.sleep(12000); const near = await watchNear(9000); const sec = (Date.now() - t1) / 1000, wB = db.writes.uPlayB0002 - w1.uPlayB0002, wA = db.writes.uSeeA00001 - w1.uSeeA00001, rA = (db.reads.uSeeA00001 || 0) - (r1.uSeeA00001 || 0);
  A(near.n > 40 && near.bad / near.n < 0.15, 'web line: the fight is followed ' + JSON.stringify(near));
  console.log('  web: ' + sec.toFixed(0) + 's, player wrote ' + wB + ', watcher wrote ' + wA + ', watcher read ' + rA);
  A(wB <= sec / 2 + 2 && wA <= sec / 25 + 2 && rA <= sec / 2 + 4, 'web line: at most one write per 2 seconds for the player, one per 25 seconds for the watcher');
  A(db.docs.uPlayB0002.lvTo === null && db.docs.uPlayB0002.lv.st === 'show' && db.docs.uPlayB0002.v === 1 && !('w' in db.docs.uPlayB0002), 'only the lv and lvTo fields of the hall document are used');
  await shot('web_story');
  // 가만히 있으면 거의 쓰지 않는다
  await ev(1, () => { DS.ui.closeAll(); DS.enterZone('haemil'); DS.G.sim.hunt = false; }); await L.sleep(5000); const w2 = db.writes.uPlayB0002; await L.sleep(11000);
  A(db.writes.uPlayB0002 - w2 <= 2, 'standing still costs almost no writes (' + (db.writes.uPlayB0002 - w2) + ' in 11 s)');
  await page.click('.wtov [data-wv="out"]'); A(await until(1, () => !DS.watchCast().on, 4000), 'web line: leaving stops the sending'); await L.sleep(1200);
  A(db.docs.uPlayB0002.lv === null && db.docs.uSeeA00001.lv === null, 'both fields are emptied');
  A(await ev(0, () => !DS.G.save.hall && !('wt' in DS.G.save.opt)), 'nothing new in my save');
  // 저장소가 막으면: 구경만 쉰다
  await ev(1, () => { const O = DS.Online, d0 = O.db.doc; O.db.doc = p => { const x = d0(p), u = x.update; x.update = o => o.lv && o.lv.st === 'show' ? Promise.reject({ code: 'permission-denied' }) : u(o); return x; }; });
  await ev(0, () => { DS.WATCH.wait = 4000; DS.peekStart('uPlayB0002', '이두울'); }); A(await until(0, () => !DS.watchState(), 9000), 'the store refuses: the watcher is sent back');
  A(await ev(1, () => !DS.watchOK() && !DS.watchCast().on && DS.liveNet.now().err !== 'denied'), 'only watching rests, live duels are left alone');

  // ⑨ 마을의 「접속 n명」 칩
  await ev(0, () => { DS.ui.closeAll(); DS.watchChip(true); });
  A(await until(0, () => { const b = document.querySelector('#onlChip'); return !b.hidden && b.textContent === '접속 3명'; }, 6000), 'a small chip in town: 접속 3명'); await shot('chip');
  c = await ev(0, () => { const b = document.querySelector('#onlChip').getBoundingClientRect(), t = document.querySelector('#bot').getBoundingClientRect(); const q0 = window.__q; for (let i = 0; i < 20; i++) DS.watchChip(); return { ok: b.width >= 44 && b.height >= 44 && b.right <= innerWidth && b.bottom <= innerHeight, over: !(b.right > t.left && b.left < t.right && b.bottom - 6 > t.top && b.top < t.bottom), q: window.__q - q0 }; });
  A(c.ok && c.over && c.q === 0, 'it is big enough to press, sits above the bar, and reads once in three minutes ' + JSON.stringify(c));
  await page.click('#onlChip'); A(await until(0, () => !!document.querySelector('#app .ov.menu #wtNow'), 3000), 'pressing it opens the list');
  await ev(0, () => { DS.ui.closeAll(); const z = Object.keys(DS.ZONES).find(k => !DS.ZONES[k].town); DS.enterZone(z); }); A(await until(0, () => document.querySelector('#onlChip').hidden, 5000), 'outside of town the chip is gone');
  await ev(0, () => { const O = DS.Online; O.uid = null; DS.enterZone('haemil'); O.players = []; DS.openMenu('online'); }); await L.sleep(500);
  A(await ev(0, () => !document.querySelector('#wtNow') && !!document.querySelector('#onlBox .onl-me')), 'signed out: only the old guide');
  A(errs2 === 0, 'no errors on the player side');
  await ctx2.close(); console.log('watch done');
};
