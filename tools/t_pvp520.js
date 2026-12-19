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
    names.forEach((n, i) => { const c = JSON.parse(JSON.stringify(mine)); c.name = n + '의 검'; ['pow', 'hp', 'atk', 'def', 'mag', 'res'].forEach(k => { c[k] = Math.round(c[k] * mul[i]); }); docs['uFoe0000' + i] = { v: 1, name: n, house: '집', c, dr: [0, 0], wl: [20, 5], pt: pts[i], r: [], at: now - i * 1000 }; });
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
  // ②-1 지어낸 점수 · 지어낸 결과를 믿지 않는다
  c = await ev(() => { const mine = DS.G.save.hall.c, mk = (pt, wl, nm) => DS.hallRow('uX', { v: 1, name: '가짜', house: '집', c: Object.assign(JSON.parse(JSON.stringify(mine)), nm ? { name: nm } : {}), dr: [0, 0], wl, pt, r: [], at: Date.now() });
    return { big: mk(9999, [0, 0]).pt, str: mk('9999', [50, 0]).pt, arr: mk([5000], [50, 0]).pt, ok: mk(1300, [20, 3]).pt, nm: mk(1000, [0, 0], 'img src=x on').champ.name, nm2: mk(1000, [0, 0], '달빛 검 3호').champ.name,
      far: DS.hallDelta(1000, 9999), zero: DS.hallDelta(0, 1000), low: DS.hallDelta(1400, 0) }; });
  A(c.big === 1000 && c.str === 1000 && c.arr === 1000 && c.ok === 1300, 'a score nobody could have won (or one that is not a number) reads as 1000 ' + JSON.stringify([c.big, c.str, c.arr, c.ok]));
  A(c.nm === '이름 없는 챔프' && c.nm2 === '달빛 검 3호', 'a champ name with odd letters is not shown as written (' + c.nm + ' / ' + c.nm2 + ')');
  A(c.far.win === 29 && c.far.lose === 3 && c.low.win === 3 && c.low.lose === 29 && c.zero.win > 16, 'the score gap counts up to 400: never 「-0점」, and a score of 0 is 0 ' + JSON.stringify([c.far, c.zero, c.low]));
  c = await ev(() => new Promise(res => { const s = DS.G.save, b = s.hall, docs = window.__m.docs, now = Date.now(), me = 'uMe00001'; b.pt = 1000; b.dd = [0, 0, 0];
    const p0 = b.pt, seq = [];
    for (let i = 0; i < 45; i++) b.lg.unshift({ k: 'me:' + (now + i), id: 'uFoe00000', n: 'x', cn: 'y', w: 1, at: now + i, nw: 0, rv: 0, d: 0, dp: 1 }); b.lg = b.lg.slice(0, 40);      // 소식 40줄이 새 것으로 밀려났다
    const again = n => DS.hallRefresh(() => { seq.push(b.pt); if (n > 1) again(n - 1); else res({ p0, seq, lg: b.lg.length }); }, true); again(4); }));
  A(c.seq.every(x => x === c.p0), 'old defence results are not counted again when the news log has rolled over ' + JSON.stringify(c.seq));
  c = await ev(() => new Promise(res => { const s = DS.G.save, b = s.hall, docs = window.__m.docs, now = Date.now(), me = 'uMe00001'; b.pt = 1500; b.dd = [0, 0, 0]; b.tr = 4; const d0 = b.dl;
    docs.uFoe00000.r = Array.from({ length: 10 }, (_, i) => ({ t: me, at: now - 100 - i, w: 1, p: 1, q: 1, m: 1 }));      // 한 사람이 지어낸 「이겼다」 열 줄
    DS.hallRefresh(() => { const a = { pt: b.pt, n: b.dl - d0 }; for (let k = 1; k < 6; k++) docs['uFoe0000' + k].r = Array.from({ length: 4 }, (_, i) => ({ t: me, at: now - 500 - i, w: 1, p: 1, q: 1, m: 1 }));
      DS.hallRefresh(() => res({ a, pt: b.pt, n: b.dl - d0, dd: b.dd }), true); }, true); }));
  A(c.a.n === 4 && c.a.pt >= 1500 - 40 && c.pt === 1500 - 40 && c.dd[2] === 40, 'made-up results: four a day per player at most, and defence moves my score 40 a day at most ' + JSON.stringify(c));
  c = await ev(() => new Promise(res => { const s = DS.G.save, b = s.hall, docs = window.__m.docs, now = Date.now(); b.pt = 1000; b.dd = [0, 0, 0]; b.tr = 0; const g0 = s.gold;
    ['uGain001', 'uGain002'].forEach((id, j) => { docs[id] = JSON.parse(JSON.stringify(docs.uFoe00004)); docs[id].name = '새손님'; docs[id].at = now - 20000 - j; docs[id].r = Array.from({ length: 4 }, (_, i) => ({ t: 'uMe00001', at: now - 50 - j * 10 - i, w: 0, p: 1, q: 1, m: 1400 })); });
    DS.hallRefresh(() => { const o = { pt: b.pt, tr: b.tr, gold: s.gold - g0, up: !!DS.HALL_STATE.up }; delete docs.uGain001; delete docs.uGain002; DS.HALL_STATE.up = null; DS.hallRefresh(() => res(o), true); }, true); }));
  A(c.pt === 1040 && c.tr === 0 && c.gold === 0, 'made-up 「I lost to you」 rows lift my score 40 a day at most (' + c.pt + ')');
  // ②-2 약한 챔프를 세워 두고 점수만 지킬 수 없다 · 도중에 나가면 진다
  c = await ev(() => new Promise(res => { const s = DS.G.save, b = s.hall, docs = window.__m.docs; b.pt = 1000; docs.uFoe00002.pt = 1049; docs.uFoe00002.wl = [20, 0];
    DS.hallRefresh(() => { const a = DS.hallCan(s, 'uFoe00002').off; docs.uFoe00002.pt = 1050; DS.hallRefresh(() => { const zc = DS.hallCan(s, 'uFoe00002'), z = zc.off; window.__pw = zc.pw; docs.uFoe00002.pt = 960; DS.hallRefresh(() => res({ a, z }), true); }, true); }, true); }));
  A(!c.a && c.z && await ev(() => window.__pw) === 3, 'a far weaker champ is practice, unless its score is 50 or more above mine: then it is official, for 3 points at most');
  // 날짜를 바꿔 적어도 한 사람에게서 하루 네 판까지 · 앞날의 줄은 받지 않는다 · 복수전은 한 상대와 하루 한 번
  c = await ev(() => new Promise(res => { const s = DS.G.save, b = s.hall, docs = window.__m.docs, now = Date.now(), me = 'uMe00001'; b.pt = 1500; b.dd = [0, 0, 0]; b.pa = { d: 0, n: {} }; b.at = now - 20 * 864e5; b.lg = []; const d0 = b.dl;
    docs.uDay0001 = JSON.parse(JSON.stringify(docs.uFoe00004)); docs.uDay0001.name = '날짜꾼'; docs.uDay0001.r = Array.from({ length: 10 }, (_, i) => ({ t: me, at: now - i * 864e5 - 777, w: 1, p: 1, q: 1, m: 1000 }));
    docs.uDay0002 = JSON.parse(JSON.stringify(docs.uFoe00004)); docs.uDay0002.name = '앞날꾼'; docs.uDay0002.r = Array.from({ length: 6 }, (_, i) => ({ t: me, at: now + 3600e3 * (i + 1), w: 1, p: 1, q: 1, m: 1000 }));
    DS.hallRefresh(() => { const cnt = id => b.lg.filter(g => g.d && g.id === id).length, n1 = cnt('uDay0001'), sf = b.sf <= Date.now() && cnt('uDay0002') === 0; DS.hallRefresh(() => { const n2 = cnt('uDay0001'), rv = b.lg.filter(g => g.d && g.w && g.id === 'uDay0001' && !g.rv); if (rv.length < 2) { res({ n1, n2, sf, rv: rv.length, lg: b.lg.map(g => g.id + ':' + g.d + g.w).join(' '), bsf: b.sf - now }); return; }
      const c1 = DS.hallCan(s, 'uDay0001', rv[0].k); b.dy.uDay0001 = [Math.floor((Date.now() + 32400000) / 86400000), 0, 1]; const c2 = DS.hallCan(s, 'uDay0001', rv[1].k); b.dy = {}; delete docs.uDay0001; delete docs.uDay0002;
      DS.hallRefresh(() => res({ n1, n2, sf, rv: rv.length, r1: c1.rev, r2: c2.rev }), true); }, true); }, true); }));
  A(c.n1 === 4 && c.n2 === 4 && c.sf, 'rows written under ten different dates still count four a day from one player, rows dated ahead of now are not taken ' + JSON.stringify(c));
  A(c.r1 === true && c.r2 === false, 'one revenge fight a day against one player');
  c = await ev(() => { const s = DS.G.save, b = s.hall; DS.ui.closeAll(); b.pt = 1200; b.dy = {}; const l0 = b.l, r0 = b.r.length;
    b.pd = { id: 'uFoe00000', k: '', at: Date.now() - 5000, tp: 1320, p: 100, q: 100, n: '박순위', cn: '박순위의 검' };      // 공식 결투를 시작하고 새로 고친 저장
    const o1 = DS.hallForfeit(), o2 = DS.hallForfeit();
    return { o1, o2, pd: !!b.pd, pt: b.pt, l: b.l - l0, dy: (b.dy.uFoe00000 || [])[1], lg: b.lg[0], lose: DS.hallDelta(1200, 1320).lose, r: b.r[0] }; });
  A(c.o1 && !c.o1.win && c.o2 === null && !c.pd && c.pt === 1200 - c.lose && c.l === 1 && c.dy === 1 && c.lg.ff === 1 && c.r.w === 0, 'an official fight that was started but never finished (reload) is written as a loss, once ' + JSON.stringify([c.pt, c.l, c.dy]));
  await ev(() => { DS.HALL_STATE.ff = 0; DS.G.save.hall.dy = {}; });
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
  // ④ 갱도 이어하기: 가장 깊이 깬 층의 다음 층부터
  await ev(() => { const s = DS.G.save; DS.houseOpenN(s, 3, 4); DS.charList(s).forEach(c => { c.L = 90; }); (s.mercs || []).forEach(m => { m.L = 90; }); DS.pSync(s); s.pitBest = 0; });
  await ev(() => { DS.ui.closeAll(); DS.openPit(); }); await L.sleep(500);
  c = await ev(() => { const o = document.querySelector('.ov .pitw').closest('.ov'); return { one: !o.querySelector('#goPit1'), go: o.querySelector('#goPit').textContent }; });
  A(c.one && c.go === '입장', 'first visit: one 입장 button, floor 1');
  await ev(() => { DS.ui.closeAll(); DS.pitRunStart(1); }); await L.sleep(1200);
  for (let i = 0; i < 3; i++) { await ev(() => { const sim = DS.G.sim; sim.units.forEach(u => { if (u.side === 'enemy' && !u.dead) sim.hurt(u, 9e9, sim.cmds()[0], {}); }); }); await L.sleep(1700); }
  c = await ev(() => ({ f: DS.G.scn && DS.G.scn.pit, top: DS.G.pitRun && DS.G.pitRun.top, best: DS.G.save.pitBest }));
  A(c.top >= 2 && c.best >= 2, 'the run went down a few floors (cleared ' + c.top + ', now on ' + c.f + ')');
  const top = c.top;
  await ev(() => DS.pitEnd('quit')); await L.sleep(900);
  c = await ev(() => { const o = document.querySelector('.ov .pitres'); return o ? o.innerText.replace(/\s+/g, ' ') : ''; });
  A(new RegExp('다음 ?' + (top + 1) + '층부터 이어갈 수 있다').test(c) && !/다음 ?다음/.test(c) && !/다시 들어가면 1층부터/.test(c), 'the run result says where the next run may start');
  await ev(() => DS.ui.closeAll()); await L.sleep(900);
  c = await ev(() => ({ pf: DS.pitFrom(DS.G.save), scn: !!DS.G.scn }));
  A(c.pf === top + 1 && !c.scn, 'after quitting, the next run may start one floor below the deepest cleared (' + c.pf + ')');
  await ev(() => { DS.ui.closeAll(); DS.openPit(); }); await L.sleep(500);
  c = await ev(() => { const o = document.querySelector('.ov .pitw').closest('.ov'), f = o.querySelector('.sfoot'); return { b1: (o.querySelector('#goPit1') || {}).textContent, go: o.querySelector('#goPit').textContent, facts: o.querySelector('.pitf').textContent.replace(/\s+/g, ' ').slice(0, 60), fit: [...f.querySelectorAll('button')].every(b => { const r = b.getBoundingClientRect(); return r.right <= innerWidth + .5 && r.width > 40; }) }; });
  await shot('pit_entry');
  A(c.b1 === '1층부터' && c.go === (top + 1) + '층부터' && /이어하기/.test(c.facts) && c.fit, 'the entry window offers 「1층부터」 and 「' + (top + 1) + '층부터」 ' + JSON.stringify(c));
  // 「1층부터」를 골랐다가 바로 나와도 이어하기 자리는 남는다
  await ev(() => document.querySelector('.ov #goPit1').click()); await L.sleep(1500);
  c = await ev(() => ({ f: DS.G.scn && DS.G.scn.pit })); A(c.f === 1, '「1층부터」 starts on floor 1');
  await ev(() => DS.pitEnd('quit')); await L.sleep(900); await ev(() => DS.ui.closeAll()); await L.sleep(900);
  c = await ev(() => ({ pf: DS.pitFrom(DS.G.save) }));
  A(c.pf === top + 1, 'picking 「1층부터」 and leaving at once keeps the resume floor (' + c.pf + ')');
  await ev(() => { DS.ui.closeAll(); DS.openPit(); }); await L.sleep(500);
  await ev(() => document.querySelector('.ov #goPit').click()); await L.sleep(1500);
  c = await ev(() => ({ f: DS.G.scn && DS.G.scn.pit, f0: DS.G.pitRun && DS.G.pitRun.f0 }));
  A(c.f === top + 1 && c.f0 === top + 1, 'the run starts on floor ' + (top + 1));
  await ev(() => { const sim = DS.G.sim; sim.units.forEach(u => { if (u.side === 'ally' && !u.dead) sim.hurt(u, 9e9, null, {}); }); }); await L.sleep(3200);
  await ev(() => DS.ui.closeAll()); await L.sleep(900);
  c = await ev(() => ({ pf: DS.pitFrom(DS.G.save), scn: !!DS.G.scn }));
  A(c.pf === top + 1, 'a wipe on that floor keeps the same floor for the next try (' + c.pf + ')');
  // 이어하기의 성질: 나갔다 들어와도 같은 층은 같은 성질 · 이어서 시작한 첫 층에는 골드 성질이 없다
  c = await ev(() => { const G = DS.G, s = G.save, keep = G.pitRun, kb = s.pitBest; s.pitBest = 11; s.pitSd = 4242; const front = new Set(), old = new Set(), good = [], plain = [];
    for (let sd = 1; sd < 300; sd++) { G.pitRun = { seed: sd, f0: 1, fin: '' }; front.add(DS.pit(13).trait || '-'); old.add(DS.pit(8).trait || '-');
      for (const f of [12, 13, 14, 27, 48]) { s.pitBest = f - 1; s.pitSd = sd * 7919; G.pitRun = { seed: sd, f0: f, fin: '' }; const t = DS.pit(f).trait; if (t && DS.CAVE_TR[t].good) good.push(f + ':' + t); G.pitRun = { seed: sd, f0: 1, fin: '' }; const t2 = DS.pit(f).trait; if (t2 && DS.CAVE_TR[t2].good) plain.push(t2); }
      s.pitBest = 11; s.pitSd = 4242; }
    G.pitRun = keep; s.pitBest = kb; return { front: front.size, old: old.size, good: good.length, plain: plain.length }; });
  A(c.front === 1 && c.old > 2, 'a floor not yet cleared keeps one trait whatever run reaches it (no re-draw by leaving); cleared floors still change from run to run (' + c.old + ' kinds)');
  A(c.good === 0 && c.plain > 50, 'a run never starts on a gold trait when it resumes on that floor (a run from floor 1 still meets them: ' + c.plain + ')');
  console.log('pvp520 done');
};
