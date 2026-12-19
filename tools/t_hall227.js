// 2.27.0 시험: 전설의 전당 — 챔프 등록 · 친구 코드 · 비동기 1:1 결투 (공식/연습) · 하루 3판 · 복수전 · 떠나 있는 동안 생긴 일
//   H=844 OUT=<폴더> node tools/shot.js tools/t_hall227.js
'use strict';
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  const errs = []; page.on('pageerror', e => errs.push(String(e && e.message || e)));
  await L.newGame(page, { cls: 'inf', name: '김전당' });
  await ev(() => { DS.G.quiet = true; }); await L.skipStory(page);
  await L.edit(page, function () { ['tele', 'combat', 'taunt', 'mdead', 'idle', 'stance', 'shade', 'trio'].forEach(function (k) { s.seen[k] = 1; }); s.cineQ = []; s.news = []; s.gold = 50000; delete s.hall; });
  // 가짜 저장소 (나 + 친구 셋은 등록 뒤에 채운다)
  await ev(() => { DS.hallMock({ me: 'uMe00001', docs: {} }); });
  // ── 마을 일 줄 · 빈 전당 ──
  let c2 = null;
  let c = await ev(() => { var s = DS.G.save; return { rows: DS.ltTownRows(function (k, ic, t, sub) { return '[' + k + ':' + t + ']'; }, s), cands: DS.hallCands(s).map(function (x) { return x.key + ':' + x.tier; }), code: DS.hallCode('uMe00001') }; });
  A(/\[hall:전설의 전당\]/.test(c.rows), 'the town list has a 전설의 전당 row ' + c.rows.slice(-60));
  A(c.cands.length >= 1 && /^h:/.test(c.cands[0]) && /^[A-HJ-NP-Z2-9]{6}$/.test(c.code), 'the lord can be inducted and my friend code is 6 clear letters ' + JSON.stringify(c));
  await ev(() => { DS.ui.closeAll(); DS.hallOpen('fr'); }); await sleep(500);
  c = await ev(() => { var o = document.querySelector('#app .ov.hallov'); return { has: !!o, empty: !!(o && o.querySelector('.hlempty [data-hl="pick"]')), code: o ? (o.querySelector('.hlc') || {}).textContent : '', inp: !!(o && o.querySelector('#hlCode')), sw: document.documentElement.scrollWidth, vw: innerWidth }; });
  await shot('empty');
  A(c.has && c.empty && c.code === await ev(() => DS.hallCode('uMe00001')) && c.inp && c.sw <= c.vw, 'the hall opens with an empty statue spot, my code and a code box ' + JSON.stringify(c));
  // ── 등록: 고르기 → 확인 → 등록 연출 ──
  await page.click('#app .ov.hallov [data-hl="pick"]'); await sleep(400);
  c = await ev(() => { var o = document.querySelector('#app .ov.hlpicko'); return { n: o ? o.querySelectorAll('[data-hp]').length : 0, cost: o ? (o.querySelector('.hlcost') || {}).textContent : '' }; });
  await shot('pick');
  A(c.n >= 1 && /골드/.test(c.cost), 'the picker lists who can be inducted with the price ' + JSON.stringify(c));
  const gold0 = await ev(() => DS.G.save.gold);
  await page.click('#app .ov.hlpicko [data-hp="h"]'); await sleep(300);
  await shot('ask');
  await page.click('#app .ov [data-hl2="yes"]'); await sleep(2600);
  c = await ev(() => { var s = DS.G.save, b = s.hall, o = document.querySelector('#app .ov.hlcov'); var r = o && o.querySelector('.hlcine').getBoundingClientRect();
    return { cine: !!o, nm: o ? o.querySelector('.hlnm2').textContent : '', spans: o ? o.querySelectorAll('.hlnm2 span').length : 0, spr: !!(o && o.querySelector('.hlspr2 .spr, .hlspr2 canvas, .hlspr2 i, .hlspr2 span')), say: o ? (o.querySelector('.hlsay') || {}).textContent : '',
      c: !!b.c, ck: b.ck, k: b.c && b.c.k, pow: b.c && b.c.pow, gold: s.gold, ra: b.ra > 0, fit: !!(r && r.left >= 0 && r.right <= innerWidth + .5), sw: document.documentElement.scrollWidth, vw: innerWidth, writes: DS.hallMock && 0 }; });
  await shot('cine');
  const tier = await ev(() => DS.hallMyRow().tier);
  A(c.cine && c.nm.length > 0 && c.spans === Array.from(c.nm).length && c.spr && c.say.length > 4, 'the 등록 연출 plays: statue, the name carved letter by letter, the keeper speaks ' + JSON.stringify(c));
  A(c.c && c.ck === 'h' && c.k === 'lord' && c.pow > 0 && c.ra && gold0 - c.gold === 1000 * tier, 'induction freezes the lord and takes tier × 1000 gold (' + (gold0 - c.gold) + ' for tier ' + tier + ')');
  A(c.fit && c.sw <= c.vw, 'the 등록 연출 fits 390px');
  await page.click('#app .ov.hlcov [data-close]'); await sleep(300);
  // 5.2.0: 다시 올리기에 기다림이 없다 (예전: 7일 뒤)
  c = await ev(() => { var s = DS.G.save, r = DS.hallInduct(s, 'h'); return { ok: r.ok, why: r.why, gold: s.gold, btn: (document.querySelector('#app .ov.hallov [data-hl="pick"]') || {}).disabled }; });
  A(c.ok && c.btn === false, '5.2.0: re-induction has no waiting time (button on, works right away) ' + JSON.stringify(c));
  // 올린 문서
  c = await ev(() => { var M = DS.hallMock(Object.assign({}, { me: 'uMe00001', docs: {} })); return DS.hallPublish(true).then(function (ok) { var d = M.docs.uMe00001; return { ok: ok, v: d && d.v, fc: d && d.fc, c: !!(d && d.c), lk: d && d.c && d.c.lk, nested: JSON.stringify(d).indexOf('[[') >= 0, row: !!DS.hallRow('uMe00001', d) }; }); });
  A(c.ok && c.v === 1 && c.fc === await ev(() => DS.hallCode('uMe00001')) && c.c && !c.nested && c.row, 'my hall doc is written (no nested lists for Firestore) and reads back as a clean row ' + JSON.stringify(c));
  // ── 친구 셋: 비슷한 놈 · 훨씬 센 놈 · 챔프 없는 놈 ──
  await ev(() => {
    var M = DS.hallMock({ me: 'uMe00001', docs: {} }), b = DS.G.save.hall, now = Date.now();
    var mk = function (nm, cn, dL) { var c = JSON.parse(JSON.stringify(b.c)); c.name = cn; c.L = Math.max(1, c.L + dL); if (dL) ['hp', 'atk', 'mag', 'def', 'res'].concat(dL < 0 ? ['pow'] : []).forEach(function (k) { c[k] = Math.round(c[k] * (dL < 0 ? 0.3 : 3)); }); delete c.lk; return { v: 1, fc: '', name: nm, house: '', c: c, dr: [0, 0], wl: [0, 0], r: [], at: now - 1000 }; };
    M.docs.uFr00001 = mk('박친구', '돌쇠', 0); M.docs.uFr00001.fc = DS.hallCode('uFr00001');
    M.docs.uFr00002 = mk('최약자', '허수아비', -1); M.docs.uFr00002.fc = DS.hallCode('uFr00002');
    M.docs.uFr00004 = mk('최강자', '천하무적', 45); M.docs.uFr00004.fc = DS.hallCode('uFr00004');
    M.docs.uFr00003 = { v: 1, fc: DS.hallCode('uFr00003'), name: '이빈손', house: '', c: null, dr: [0, 0], wl: [0, 0], r: [], at: now - 2000 };
    M.docs.uBad = { v: 2, junk: true };
  });
  c = await ev(() => new Promise(function (res) {
    var out = {}, codes = [['bad', 'AB'], ['me', DS.hallCode('uMe00001')], ['none', 'ZZZZZZ'], ['f1', DS.hallCode('uFr00001').toLowerCase()], ['dup', DS.hallCode('uFr00001')], ['f2', DS.hallCode('uFr00002')], ['f3', DS.hallCode('uFr00003')]];
    var i = 0; (function next() { if (i >= codes.length) { out.fr = DS.G.save.hall.fr.map(function (f) { return f.id; }); res(out); return; } var k = codes[i++]; DS.hallAddCode(k[1], function (ok, msg) { out[k[0]] = (ok ? 'ok:' : 'no:') + msg; next(); }); })();
  }));
  A(/^no:/.test(c.bad) && /^no:/.test(c.me) && /^no:/.test(c.none) && /^ok:/.test(c.f1) && /^no:/.test(c.dup) && /^ok:/.test(c.f2) && /^ok:/.test(c.f3) && c.fr.join() === 'uFr00001,uFr00002,uFr00003', 'friend codes: bad, my own, unknown and repeat are refused with a reason; lower case works ' + JSON.stringify(c));
  c = await ev(() => { var s = DS.G.save, a = DS.hallCan(s, 'uFr00001'), b = DS.hallCan(s, 'uFr00002'), e = DS.hallCan(s, 'uFr00003'); return { a: [a.ok, a.off, a.left, Math.round(a.mine.pow), Math.round(a.them.pow)], b: [b.ok, b.off, Math.round(b.them.pow)], bw: b.why, e: [e.ok, e.why] }; });
  A(c.a[0] && c.a[1] && c.a[2] === 3, 'a friend near my power is an official duel with 3 tries today ' + JSON.stringify(c.a));
  A(c.b[0] && !c.b[1] && c.b[2] / c.a[3] < 0.8 && c.bw.length > 4, '5.2.0: a champ far weaker than mine (under 80%) is practice only, not recorded ' + JSON.stringify(c));
  c2 = await ev(() => { var s = DS.G.save, x = DS.hallCan(s, 'uFr00004'); return [x.ok, x.off, Math.round(x.them.pow), Math.round(x.mine.pow), x.pw, x.pl]; });
  A(c2[0] && c2[1] && c2[2] > c2[3] && c2[4] >= 1, '5.2.0: a far stronger champ is always an official duel, friend or not ' + JSON.stringify(c2));
  A(!c.e[0] && c.e[1].length > 2, 'a friend with no champ cannot be fought ' + JSON.stringify(c.e));
  await ev(() => { DS.ui.closeAll(); DS.hallOpen('fr'); }); await sleep(600);
  c = await ev(() => { var o = document.querySelector('#app .ov.hallov'), rows = o ? [].slice.call(o.querySelectorAll('.hlfr .hlrow')) : [];
    return { n: rows.length, tags: rows.map(function (r) { var t = r.querySelector('.hltag'); return t ? t.className.replace('hltag ', '') : '-'; }), fight: rows.map(function (r) { return !!r.querySelector('[data-hl="fight"]'); }), statue: !!(o && o.querySelector('.hlst .hlnm')), sw: document.documentElement.scrollWidth, vw: innerWidth,
      over: rows.some(function (r) { var b = r.getBoundingClientRect(); return b.right > innerWidth + .5; }) }; });
  await shot('hall');
  A(c.n === 3 && c.tags.join() === 'off,pr,-' && c.fight.join() === 'true,true,false' && c.statue && !c.over && c.sw <= c.vw, 'the hall lists the friends tagged official / practice, my statue on top, all inside 390px ' + JSON.stringify(c));
  // ── 연습 결투는 기록 안 됨 ──
  c = await ev(() => { var b = DS.G.save.hall, w0 = b.w + b.l, r = DS.hallQuick('uFr00002', null, 7); return { r: r, n: b.w + b.l - w0, rr: b.r.length, dy: JSON.stringify(b.dy) }; });
  A(c.r && !c.r.off && c.n === 0 && c.rr === 0 && c.dy === '{}', 'a practice duel runs but writes no record ' + JSON.stringify(c));
  // ── 공식 결투 셋 → 넷째는 연습 ──
  c = await ev(() => { var b = DS.G.save.hall, out = []; for (var i = 0; i < 4; i++) { var r = DS.hallQuick('uFr00001', null, 11 + i); out.push(r ? (r.off ? 'O' : 'P') + (r.win ? 'w' : 'l') : 'x'); } return { out: out, wl: b.w + b.l, r: b.r.length, t: b.r[0] && b.r[0].t, left: DS.hallCan(DS.G.save, 'uFr00001').left, lg: b.lg.filter(function (g) { return !g.d; }).length }; });
  A(c.out.slice(0, 3).every(function (x) { return x[0] === 'O'; }) && c.out[3][0] === 'P' && c.wl === 3 && c.r === 3 && c.t === 'uFr00001' && c.left === 0 && c.lg === 3, 'three official duels a day per friend, the fourth is practice ' + JSON.stringify(c));
  // 내 문서에 결과 r 이 실렸나 (친구가 읽을 것)
  c = await ev(() => { DS.hallRefresh(function () {}, true); return new Promise(function (res) { setTimeout(function () { var me = DS.hallRowOf('uMe00001'); res({ r: me ? me.r.length : -1, t: me && me.r[0] ? me.r[0].t : '', wl: me ? me.wl : null }); }, 300); }); });
  A(c.r === 3 && c.t === 'uFr00001' && c.wl[0] + c.wl[1] === 3, 'my published doc carries the last results for the defender to find ' + JSON.stringify(c));
  // ── 떠나 있는 동안: 친구가 나를 이겼다 → 소식 · 팝업 · 복수전 ──
  await ev(() => { DS.ui.closeAll(); }); await sleep(200);
  c = await ev(() => new Promise(function (res) {
    var M = DS.hallMock({ me: 'uMe00001', docs: {} });
    // 친구 문서들을 다시 (위의 mock 을 새로 만들었으니)
    var b = DS.G.save.hall, now = Date.now();
    var mk = function (nm, cn, dL, fc) { var c = JSON.parse(JSON.stringify(b.c)); c.name = cn; c.L = Math.max(1, c.L + dL); if (dL) ['hp', 'atk', 'mag', 'def', 'res'].concat(dL < 0 ? ['pow'] : []).forEach(function (k) { c[k] = Math.round(c[k] * (dL < 0 ? 0.3 : 3)); }); delete c.lk; return { v: 1, fc: fc, name: nm, house: '', c: c, dr: [0, 0], wl: [0, 0], r: [], at: now - 1000 }; };
    M.docs.uFr00001 = mk('박친구', '돌쇠', 0, DS.hallCode('uFr00001'));
    M.docs.uFr00001.r = [{ t: 'uMe00001', at: now - 5000, w: 1, p: 100, q: 100 }, { t: 'uMe00001', at: now - 9000, w: 0, p: 100, q: 100 }, { t: 'uSomeone', at: now - 4000, w: 1, p: 1, q: 1 }];
    M.docs.uFr00002 = mk('최약자', '허수아비', -1, DS.hallCode('uFr00002'));
    var dw0 = b.dw, dl0 = b.dl;
    DS.hallRefresh(function () { res({ lg: b.lg.filter(function (g) { return g.d; }).map(function (g) { return g.w + ':' + g.nw; }), dw: b.dw - dw0, dl: b.dl - dl0, fresh: DS.HALL_STATE.fresh }); }, true);
  }));
  A(c.lg.join() === '1:1,0:1' && c.dw === 1 && c.dl === 1 && c.fresh === 2, 'the scan finds the two duels aimed at me (one lost, one held), ignores others ' + JSON.stringify(c));
  c = await ev(() => new Promise(function (res) { DS.hallRefresh(function () { res(DS.G.save.hall.lg.filter(function (g) { return g.d; }).length); }, true); }));
  A(c === 2, 'scanning again adds nothing twice ' + c);
  await ev(() => { DS.ui.closeAll(); DS.hallAway(); }); await sleep(500);
  c = await ev(() => { var o = document.querySelector('#app .ov.hlawov'); return { has: !!o, rows: o ? o.querySelectorAll('.hlnw').length : 0, rev: o ? o.querySelectorAll('[data-hl="rev"]').length : 0, txt: o ? o.innerText.replace(/\s+/g, ' ').slice(0, 120) : '', nw: DS.G.save.hall.lg.filter(function (g) { return g.nw; }).length, fresh: DS.HALL_STATE.fresh, sw: document.documentElement.scrollWidth, vw: innerWidth }; });
  await shot('away');
  A(c.has && c.rows === 2 && c.rev === 1 && c.nw === 0 && c.fresh === 0 && c.sw <= c.vw, 'the 떠나 있는 동안 popup lists both, offers one 복수전 (for the loss) and marks them seen ' + JSON.stringify(c));
  A(/자리를 비운 사이|떠나 있는 동안/.test(c.txt), 'the popup is titled plainly 「' + c.txt.slice(0, 40) + '」');
  // 복수전: 하루 횟수를 쓰지 않는다 (오늘 이미 3판을 다 썼다)
  await page.click('#app .ov.hlawov [data-hl="rev"]'); await sleep(700);
  c = await ev(() => { var o = document.querySelector('#app .ov.hllov'); return { has: !!o, rule: o ? o.querySelector('.hlrule').className + ' ' + o.querySelector('.hlrule').textContent : '', sides: o ? o.querySelectorAll('.hlside').length : 0, go: !!(o && o.querySelector('[data-hl3="go"]')), sw: document.documentElement.scrollWidth, vw: innerWidth }; });
  await sleep(900); await shot('letter');
  A(c.has && c.sides === 2 && c.go && /off/.test(c.rule) && /복수전/.test(c.rule) && c.sw <= c.vw, 'the 복수전 opens the 도전장 as an official duel that uses no daily try ' + JSON.stringify(c));
  // 결투 화면 → 결과만 → 결과 카드
  await page.click('#app .ov.hllov [data-hl3="go"]'); await sleep(1200);
  c = await ev(() => { var o = document.querySelector('#app .ov.arhall'); return { has: !!o, note: o ? (o.querySelector('.ar-inote') || {}).textContent : '', skip: !!(o && o.querySelector('[data-ar="tskip"]')) }; });
  await shot('duel');
  A(c.has && /자리에 없고/.test(c.note) && c.skip, 'the duel plays in the arena with a note that the friend is away and a 결과만 button ' + JSON.stringify(c));
  await ev(() => { var b = document.querySelector('#app .ov.arhall [data-ar="tskip"]'); if (b) b.click(); }); await sleep(4500);
  c = await ev(() => { var o = document.querySelector('#app .ov.arhall'), card = o && o.querySelector('.ar-rcard'); var b = DS.G.save.hall, g = b.lg.filter(function (x) { return x.d && x.w; })[0];
    return { card: card ? card.className : '', txt: card ? card.innerText.replace(/\s+/g, ' ').slice(0, 100) : '', back: !!(o && o.querySelector('[data-ar="x"]')), rv: g && g.rv, wl: b.w + b.l, dy: JSON.stringify(b.dy) }; });
  await shot('result');
  A(/hl(win|lose)/.test(c.card) && c.back && c.rv === 1 && c.wl === 4 && /"uFr00001":\[\d+,3(,\d+)?\]/.test(c.dy), 'the result card shows, the revenge is used up, the record counts it, the daily count stays 3 ' + JSON.stringify(c));
  await page.click('#app .ov.arhall [data-ar="x"]'); await sleep(500);
  c = await ev(() => { var s = DS.G.save, g = s.hall.lg.filter(function (x) { return x.d && x.w; })[0]; return { can: DS.hallCan(s, 'uFr00001', g.k).rev, hall: !!document.querySelector('#app .ov.hallov') }; });
  A(c.can === false, 'a revenge cannot be used twice ' + JSON.stringify(c));
  // ── 싸우다 닫아도 그 판은 기록된다 ──
  await ev(() => { var b = DS.G.save.hall; b.dy = {}; DS.ui.closeAll(); }); await sleep(200);
  const wl0 = await ev(() => DS.G.save.hall.w + DS.G.save.hall.l);
  await ev(() => { DS.hallChallenge('uFr00001'); }); await sleep(500);
  await page.click('#app .ov.hllov [data-hl3="go"]'); await sleep(1500);
  await ev(() => { var o = document.querySelector('#app .ov.arhall'); if (o && o.close) o.close(); else DS.ui.closeAll(); }); await sleep(500);
  c = await ev(() => { var b = DS.G.save.hall; return { wl: b.w + b.l, dy: JSON.stringify(b.dy), open: !!document.querySelector('#app .ov.arhall') }; });
  A(c.wl === wl0 + 1 && /\[\d+,1(,\d+)?\]/.test(c.dy) && !c.open, 'closing mid-duel still finishes and records that duel (no escaping a loss) ' + JSON.stringify(c));
  // ── 연무장의 셋째 탭 ──
  await ev(() => { DS.ui.closeAll(); }); await sleep(200);
  c = await ev(() => { if (!DS.arenaOpen) return 'noarena'; DS.arenaOpen(); var t = document.querySelector('#app .ov [data-m="hall"]'); return t ? t.textContent : 'none'; }); await sleep(300);
  A(/전설의 전당/.test(c), 'the arena has a 전설의 전당 tab 「' + c + '」');
  if (c !== 'noarena' && c !== 'none') { await page.click('#app .ov [data-m="hall"]'); await sleep(500); }
  c = await ev(() => !!document.querySelector('#app .ov.hallov'));
  A(c, 'the arena tab opens the hall');
  // ── 연출 끔 · 저장소 거절 ──
  c = await ev(() => { DS.ui.closeAll(); DS.G.save.opt.cine = 'off'; var o = DS.hallCineInduct(DS.G.save); var calm = o && !!o.querySelector('.hlcine.calm'); if (o) o.close(); DS.G.save.opt.cine = 'on'; return calm; });
  A(c, 'with cinematics off the 등록 연출 shows still (no animation)');
  c = await ev(() => { DS.hallMock({ me: 'uMe00001', docs: {}, wfail: 'permission-denied', fail: 'permission-denied' }); DS.G.save.hall.r.unshift({ t: 'uFr00001', at: Date.now(), w: 1, p: 1, q: 1 }); return DS.hallPublish(true).then(function (ok) { return new Promise(function (res) { DS.hallRefresh(function () { DS.hallOpen(); setTimeout(function () { var o = document.querySelector('#app .ov.hallov'); res({ ok: ok, werr: DS.HALL_STATE.werr, note: o ? (o.querySelector('.hlnote') || {}).textContent : '' }); }, 300); }, true); }); }); });
  A(!c.ok && c.werr === 'denied' && c.note.length > 4, 'when the store says no, the hall says so plainly ' + JSON.stringify(c));
  // 오프라인
  c = await ev(() => { DS.ui.closeAll(); DS.hallMock(null); var O = DS.Online, st = O.st; O.st = 'off'; DS.hallOpen(); var o = document.querySelector('#app .ov.hallov:not(.ghost)'); var r = { note: o ? (o.querySelector('.hlnote') || {}).textContent : '', statue: !!(o && o.querySelector('.hlst')), code: !!(o && o.querySelector('.hlc')) }; O.st = st; return r; });
  A(c.note.length > 4 && c.statue && !c.code, 'offline, the hall still shows my champ but no code or friends ' + JSON.stringify(c));
  await shot('off');
  A(errs.length === 0, 'no page errors ' + errs.join(' | '));
};
