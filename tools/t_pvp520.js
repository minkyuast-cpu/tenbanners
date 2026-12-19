// 따끄쎄이버 — 5.2.0 「열린 전당」 검사: 친구가 아니어도 겨룬다 · 전당 점수와 패 · 순위 · 선물 · 기다림 없는 다시 올리기 · 갱도 이어하기
module.exports = async function (page, shot, L) {
  const ev = (f, a) => page.evaluate(f, a), A = (c, m) => { if (!c) throw new Error('ASSERT ' + m); console.log('  ok ' + m); };
  await L.newGame(page, { cls: 'inf', name: '김전당' });
  await ev(() => { DS.G.quiet = true; const s = DS.G.save; s.opt.cine = 'off'; s.gold = 90000; delete s.hall; DS.charList(s).forEach(c => { c.L = 60; }); DS.pSync(s); window.__m = { me: 'uMe00001', docs: {} }; DS.hallMock(window.__m); });
  // ① 올리기: 기다림 없이 거듭 올릴 수 있다 (값은 그대로 낸다)
  let c = await ev(() => { const s = DS.G.save, g0 = s.gold, a = DS.hallInduct(s, 'h'), g1 = s.gold, b = DS.hallInduct(s, 'h'), g2 = s.gold; return { a: a.ok, b: b.ok, c1: g0 - g1, c2: g1 - g2, pt: s.hall.pt, gap: DS.HALL.reGap }; });
  A(c.a && c.b && c.c1 > 0 && c.c2 === c.c1 && c.gap === 0 && c.pt === 1000, 'a champ can be put up again at once, each time for the same price; the hall score starts at 1000 ' + JSON.stringify(c));
  // 남의 챔프 여섯: 친구가 아니다
  await ev(() => {
    const s = DS.G.save, mine = s.hall.c, docs = window.__m.docs, now = Date.now();
    const names = ['박순위', '이도전', '최약체', '정강자', '한비슷', '오맞수'], mul = [1.0, 0.95, 0.4, 1.8, 1.05, 0.88], pts = [1320, 1110, 960, 1480, 1040, 1001];
    names.forEach((n, i) => { const c = JSON.parse(JSON.stringify(mine)); c.name = n + '의 검'; ['pow', 'hp', 'atk', 'def', 'mag', 'res'].forEach(k => { c[k] = Math.round(c[k] * mul[i]); }); docs['uFoe0000' + i] = { v: 1, name: n, house: '집', c, dr: [0, 0], wl: [0, 0], pt: pts[i], r: [], at: now - i * 1000 }; });
    docs.uOld = { v: 1, name: '옛사람', house: '', c: JSON.parse(JSON.stringify(mine)), dr: [0, 0], wl: [0, 0], r: [], at: now - 9000 };      // 5.1 의 문서: 점수 칸이 없다
  });
  c = await ev(() => new Promise(res => DS.hallRefresh(() => { const s = DS.G.save, f = DS.hallFoes(s), R = DS.hallRank(s); res({ fr: s.hall.fr.length, foes: f.map(r => r.name), first: DS.hallCan(s, f[0].id).off, weak: DS.hallCan(s, 'uFoe00002').off, strong: DS.hallCan(s, 'uFoe00003').off, old: DS.hallRowOf('uOld').pt, rank: R.list.map(x => x.name + ':' + x.pt), mine: R.mine, of: R.of }); }, true)));
  A(c.fr === 0 && c.foes.length === 7 && c.first && c.foes[c.foes.length - 1] === '최약체', 'with no friends at all the hall lists every champ put up by others, fair fights first, the far weaker one last ' + JSON.stringify(c.foes));
  A(!c.weak && c.strong && c.old === 1000, 'far weaker = practice, far stronger = official, a doc from before 5.2.0 reads as 1000 points ' + JSON.stringify([c.weak, c.strong, c.old]));
  A(c.rank[0] === '정강자:1480' && c.rank[1] === '박순위:1320' && c.of === 8 && c.mine >= 5, 'the ranking sorts everyone by score and I am in it (' + c.mine + ' of ' + c.of + ')');
  // ② 점수: 센 점수를 이기면 많이, 약한 점수에 지면 많이 · 도전과 방어
  c = await ev(() => ({ up: DS.hallDelta(1000, 1400), eq: DS.hallDelta(1000, 1000), down: DS.hallDelta(1400, 1000), t: [900, 1050, 1150, 1300, 1450, 2000].map(p => DS.hallTier(p).n) }));
  A(c.up.win > c.eq.win && c.eq.win === 16 && c.eq.lose === 16 && c.down.win < c.eq.win && c.down.lose > c.eq.lose && c.up.win + c.up.lose === 32, 'score: beating a higher score pays more, losing to a lower one costs more ' + JSON.stringify(c));
  A(c.t.join() === '돌패,쇠패,은패,금패,별패,별패', 'five plates by score ' + c.t.join(' '));
  c = await ev(() => { const s = DS.G.save, b = s.hall, g0 = s.gold, tk0 = s.tickets || 0; b.pt = 1040; const can = DS.hallCan(s, 'uFoe00000'); let r = null, n = 0; for (let seed = 1; seed < 40 && !(r && r.win); seed++) { b.dy = {}; b.pt = 1040; b.fw = 0; b.tr = 0; s.gold = g0; r = DS.hallQuick('uFoe00000', null, seed); n++; }
    return { r, pw: can.pw, gold: s.gold - g0, pt: b.pt, tr: b.tr, tier: DS.hallMyRow(s).tier, rec: b.r[0], doc: null }; });
  A(c.r && c.r.win && c.r.off && c.r.d === c.pw && c.pt === 1040 + c.pw && c.pt >= 1050, 'an official win adds the promised points (+' + c.pw + ' → ' + c.pt + ')');
  A(c.r.gold === 300 * c.tier && c.r.up && c.r.up.n === '쇠패' && c.r.up.gold === 2000 && c.gold === c.r.gold + 2000 && c.tr === 1 && c.rec.m === 1040, 'first official win of the day pays gold, reaching a new plate pays once, the record keeps my score before the fight ' + JSON.stringify(c.r));
  c = await ev(() => { const s = DS.G.save, b = s.hall, g0 = s.gold; b.dy = {}; b.pt = 1040; let r = null; for (let seed = 1; seed < 40 && !(r && r.win); seed++) { b.dy = {}; b.pt = 1040; r = DS.hallQuick('uFoe00000', null, seed); } return { gold: s.gold - g0, up: r.up, tr: b.tr }; });
  A(c.gold === 0 && c.up && c.up.gold === 0 && c.tr === 1, 'the same day and the same plate pay nothing twice ' + JSON.stringify(c));
  c = await ev(() => { const s = DS.G.save, b = s.hall; b.pt = 1200; let r = null; for (let seed = 1; seed < 60 && !(r && !r.win); seed++) { b.dy = {}; b.pt = 1200; r = DS.hallQuick('uFoe00003', null, seed); } return { r, pt: b.pt, pl: DS.hallDelta(1200, 1480).lose }; });
  A(c.r && !c.r.win && c.r.d === -c.pl && c.pt === 1200 - c.pl, 'an official loss takes points (' + c.r.d + ')');
  c = await ev(() => new Promise(res => { const s = DS.G.save, b = s.hall, docs = window.__m.docs, now = Date.now(); b.pt = 1000; b.lg = [];
    docs.uFoe00001.r = [{ t: 'uMe00001', at: now - 3000, w: 1, p: 1, q: 1, m: 1110 }]; docs.uFoe00004.r = [{ t: 'uMe00001', at: now - 2000, w: 0, p: 1, q: 1, m: 1040 }];
    DS.hallRefresh(() => res({ pt: b.pt, lg: b.lg.filter(g => g.d).map(g => g.w + ':' + g.dp), dl: b.dl, dw: b.dw }), true); }));
  A(c.lg.length === 2 && c.lg.some(x => /^1:-\d+$/.test(x)) && c.lg.some(x => /^0:\d+$/.test(x)) && c.pt !== 1000, 'while I was away: a lost defence takes points, a held one gives some (half weight) ' + JSON.stringify(c));
  // 저장소가 새 칸을 받지 않으면 예전 모양으로 올린다
  c = await ev(() => { const M = window.__m; let n = 0; M.wfail = null; const put0 = M; DS.hallMock(M); const B = DS.HALL_STATE; const s = DS.G.save; s.hall.pt = 1234;
    const docs = M.docs; Object.defineProperty(M, 'wfail', { configurable: true, get() { return null; } });
    return DS.hallPublish(true).then(ok => ({ ok, pt: docs.uMe00001 && docs.uMe00001.pt })); });
  A(c.ok && c.pt === 1234, 'my doc carries my score ' + JSON.stringify(c));
  // ③ 화면: 탭 넷 · 상대 줄 · 순위 · 도전장의 점수 줄
  await ev(() => { DS.ui.closeAll(); DS.hallOpen('foe'); }); await L.sleep(700);
  c = await ev(() => { const o = document.querySelector('#app .ov.hallov'), rows = [...o.querySelectorAll('.hlfr .hlrow')]; return { tabs: [...o.querySelectorAll('.hltabs button')].map(b => b.textContent.replace(/\d+/g, '')), on: o.querySelector('.hltabs .on').textContent, n: rows.length, fight: rows.filter(r => r.querySelector('[data-hl="fight"]')).length, badge: rows.filter(r => r.querySelector('.hlbd')).length, stake: /이기면 \+\d+점, 지면 -\d+점/.test(rows[0].textContent), pick: o.querySelector('[data-hl="pick"]').disabled, mypt: (o.querySelector('.hlst .hlpt') || {}).textContent, over: rows.some(r => r.getBoundingClientRect().right > innerWidth + .5), sw: document.documentElement.scrollWidth, vw: innerWidth }; });
  await shot('foe');
  A(c.tabs.join() === '상대,순위,친구,소식' && /상대/.test(c.on) && c.n === 7 && c.fight === 7 && c.badge === 7 && c.stake && c.pick === false && /점/.test(c.mypt) && !c.over && c.sw <= c.vw, 'the hall opens on the opponents tab: seven strangers to fight, plates and stakes shown, re-put button on, inside 390px ' + JSON.stringify(c));
  await ev(() => document.querySelector('#app .ov.hallov [data-t="rank"]').click()); await L.sleep(300);
  c = await ev(() => { const o = document.querySelector('#app .ov.hallov'), rows = [...o.querySelectorAll('.hlrank .hlrow')]; return { n: rows.length, no: rows.slice(0, 3).map(r => r.querySelector('.hlno').textContent), me: rows.filter(r => r.classList.contains('me')).length, meBtn: rows.filter(r => r.classList.contains('me') && r.querySelector('[data-hl="fight"]')).length, over: rows.some(r => r.getBoundingClientRect().right > innerWidth + .5) }; });
  await shot('rank');
  A(c.n === 8 && c.no.join() === '1,2,3' && c.me === 1 && c.meBtn === 0 && !c.over, 'the ranking tab numbers everyone, marks my row, and I cannot fight myself ' + JSON.stringify(c));
  await ev(() => { document.querySelector('#app .ov.hallov [data-t="foe"]').click(); }); await L.sleep(300);
  await ev(() => { DS.G.save.hall.dy = {}; DS.hallRedraw(); document.querySelector('#app .ov.hallov [data-hl="fight"]').click(); }); await L.sleep(700);
  c = await ev(() => { const o = document.querySelector('#app .ov.hllov'); return { has: !!o, stake: o ? (o.querySelector('.hlstake') || {}).textContent : '', who: o ? o.querySelector('.hlside.R small').textContent : '' }; });
  await shot('letter');
  A(c.has && /이기면 \+\d+점, 지면 -\d+점/.test(c.stake) && /의 챔프/.test(c.who), 'the challenge letter shows what is at stake ' + JSON.stringify(c));
  await ev(() => DS.ui.closeAll()); await L.sleep(300);
  // ④ 갱도 이어하기: 멈춘 층부터 다시
  await ev(() => { const s = DS.G.save; DS.houseOpenN(s, 3, 4); DS.charList(s).forEach(c => { c.L = 90; }); (s.mercs || []).forEach(m => { m.L = 90; }); DS.pSync(s); s.pitBest = 0; delete s.pitFrom; });
  await ev(() => { DS.ui.closeAll(); DS.openPit(); }); await L.sleep(500);
  c = await ev(() => { const o = document.querySelector('.ov .pitw').closest('.ov'); return { one: !o.querySelector('#goPit1'), go: o.querySelector('#goPit').textContent }; });
  A(c.one && c.go === '입장', 'first visit: one 입장 button, floor 1');
  await ev(() => { DS.ui.closeAll(); DS.pitRunStart(1); }); await L.sleep(1200);
  for (let i = 0; i < 3; i++) { await ev(() => { const sim = DS.G.sim; sim.units.forEach(u => { if (u.side === 'enemy' && !u.dead) sim.hurt(u, 9e9, sim.cmds()[0], {}); }); }); await L.sleep(1700); }
  c = await ev(() => ({ f: DS.G.scn && DS.G.scn.pit, top: DS.G.pitRun && DS.G.pitRun.top, best: DS.G.save.pitBest }));
  A(c.top >= 2 && c.best >= 2, 'the run went down a few floors (cleared ' + c.top + ', now on ' + c.f + ')');
  const top = c.top;
  await ev(() => DS.pitEnd('quit')); await L.sleep(900); await ev(() => DS.ui.closeAll()); await L.sleep(900);
  c = await ev(() => ({ from: DS.G.save.pitFrom, pf: DS.pitFrom(DS.G.save), scn: !!DS.G.scn }));
  A(c.from === top + 1 && c.pf === top + 1 && !c.scn, 'after quitting, the next run may start at the floor where it stopped (' + c.from + ')');
  await ev(() => { DS.ui.closeAll(); DS.openPit(); }); await L.sleep(500);
  c = await ev(() => { const o = document.querySelector('.ov .pitw').closest('.ov'), f = o.querySelector('.sfoot'); return { b1: (o.querySelector('#goPit1') || {}).textContent, go: o.querySelector('#goPit').textContent, facts: o.querySelector('.pitf').textContent.replace(/\s+/g, ' ').slice(0, 60), fit: [...f.querySelectorAll('button')].every(b => { const r = b.getBoundingClientRect(); return r.right <= innerWidth + .5 && r.width > 40; }) }; });
  await shot('pit_entry');
  A(c.b1 === '1층부터' && c.go === (top + 1) + '층부터' && /이어하기/.test(c.facts) && c.fit, 'the entry window offers 「1층부터」 and 「' + (top + 1) + '층부터」 ' + JSON.stringify(c));
  await ev(() => document.querySelector('.ov #goPit').click()); await L.sleep(1500);
  c = await ev(() => ({ f: DS.G.scn && DS.G.scn.pit, f0: DS.G.pitRun && DS.G.pitRun.f0 }));
  A(c.f === top + 1 && c.f0 === top + 1, 'the run starts on floor ' + (top + 1));
  await ev(() => { const sim = DS.G.sim; sim.units.forEach(u => { if (u.side === 'ally' && !u.dead) sim.hurt(u, 9e9, null, {}); }); }); await L.sleep(3200);
  await ev(() => DS.ui.closeAll()); await L.sleep(900);
  c = await ev(() => ({ from: DS.G.save.pitFrom, scn: !!DS.G.scn }));
  A(c.from === top + 1, 'a wipe on that floor keeps the same floor for the next try (' + c.from + ')');
  console.log('pvp520 done');
};
