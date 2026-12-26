// 7.0.0 시험: 도전 결투(절반 속도 · 가위바위보와 기세) · 현황(겹친 목록 없음 · 누구나 도전 · 「누구의 누구」 · 명성) · 마지막 물결 뒤의 전당 물음
'use strict';
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep, errs = []; page.on('pageerror', e => errs.push(String(e && e.message || e)));
  const until = async (f, ms, a) => { const t0 = Date.now(); for (;;) { const v = await ev(f, a); if (v) return v; if (Date.now() - t0 > ms) return null; await sleep(60); } };
  await L.newGame(page, { cls: 'inf', name: '김나나' }); await ev(() => { DS.G.quiet = true; }); await L.skipStory(page);
  await page.evaluate(() => { DS.DUELPICK.on = false; });      // 8.4.0 비책은 t_duelpick.js 가 본다
  await ev(() => {
    const s = DS.G.save, now = Date.now(); s.gold = 90000; s.founder = '달래'; delete s.hall; DS.charList(s).forEach(c => { c.L = 45; }); DS.pSync(s); s.eg = Object.assign(s.eg || {}, { gen: 3 }); DS.lgFix(s); s.lg.pts = 1500;
    DS.hallMock({ me: 'uMe', docs: {} });
    const O = DS.Online; O.st = 'ready'; O.uid = 'uMe'; O.plState = 'ok'; O.plUnsub = () => {}; O.roomUnsub = () => {}; O.room = {}; const none = { orderBy: () => none, limit: () => none, where: () => none, get: () => Promise.resolve({ docs: [] }), onSnapshot: () => () => {} }; O.db = { collection: () => none, doc: () => ({ set: () => Promise.resolve(), get: () => Promise.resolve(null) }) };
    const pl = (id, name, cls, tier, sq, at) => ({ id, name, cls, tier, cleared: 5, top: tier, merged: 0, time: 4000, at, seen: at, zone: '', nw: 0, sq });
    O.players = [ pl('uMe', '달래', 'inf', 5, DS.squadPack(s, 0), now), pl('uSq', '봄이', 'mon', 5, 'mon,45,ali,11;inf,40,돌쇠,2;@,4,2500', now - 1000), pl('uChamp', '구름', 'cav', 5, '', now - 8e7), pl('uBare', '차돌', 'arc', 3, '', now - 7.5e7) ];
    O.peers = [{ kind: 'viewer', by: 'uSq', peer: 'uSq' }];
    const c = DS.hallSnap(s, 'h'); c.name = '번개'; const doc = { v: 1, name: '번개', al: '옛이름', c, dr: [3, 1], wl: [9, 2], pt: 1180, r: [], at: now }; DS.hallMock({ me: 'uMe', docs: { uChamp: doc } });
  });
  A(await ev(() => !!DS.WI.ali), 'the sample hero is in the game');
  // ── 현황 ──
  await ev(() => { DS.ui.closeAll(); DS.openMenu('online'); }); await sleep(900); await ev(() => DS.Online.redraw()); await sleep(500);
  let c = await ev(() => { const b = document.querySelector('#onlBox'), r = [...b.querySelectorAll('.onl-list .orow')]; return { now: !!document.querySelector('#wtNow'), rows: r.map(x => ({ t: x.querySelector('.tx b').textContent.replace(/\s+/g, ' ').trim(), f: (x.querySelector('.hlfm') || {}).textContent || '', on: !!x.querySelector('.onl-on'), b: [...x.querySelectorAll('button')].map(y => y.textContent) })), fit: [...b.querySelectorAll('.orow *')].every(x => { const q = x.getBoundingClientRect(); return !q.width || q.right <= innerWidth + 1; }), big: [...b.querySelectorAll('.orow button')].every(x => x.getBoundingClientRect().height >= 43.5) }; });
  const row = n => c.rows.filter(x => x.t.indexOf(n) >= 0)[0] || { t: '', f: '', b: [] };
  A(!c.now && c.rows.length === 4, 'the double list on top is gone, each person is listed once ' + JSON.stringify(c).slice(0, 400));
  A(/봄이의 네테로/.test(row('봄이').t) && row('봄이').on && /구름의 번개/.test(row('구름').t) && !row('구름').on, 'names read 「누구의 누구」, and only who is here is marked ' + JSON.stringify(c.rows.map(x => x.t)));
  A(['봄이', '구름', '차돌'].every(n => /도전/.test(row(n).b.join())) && !/도전/.test(row('달래').b.join()) && c.fit && c.big, 'everyone but me has a 도전 button, here or not ' + JSON.stringify(c.rows.map(x => x.b)));
  A(/은패/.test(row('구름').f) && /1,180점/.test(row('구름').f) && /대명문/.test(row('봄이').f) && /4대째/.test(row('봄이').f) && /명문/.test(row('달래').f) && /3대째/.test(row('달래').f), 'fame shows: badge and points, house rank and generation ' + JSON.stringify(c.rows.map(x => x.f)));
  await ev(() => { const l = document.querySelector('#onlBox .onl-list'); l.scrollIntoView({ block: 'start' }); }); await sleep(200); await shot('list');
  // ── 전당에 아무것도 없는 사람 · 나도 챔프가 없다: 연습 도전 ──
  await ev(() => document.querySelector('#onlBox [data-wt="fight"][data-id="uBare"]').click()); await until(() => !!document.querySelector('#app .ov.hllov'), 3000); await sleep(1300);
  c = await ev(() => { const o = document.querySelector('#app .ov.hllov'); return o ? o.textContent.replace(/\s+/g, ' ') : ''; });
  A(/달래의 /.test(c) && /차돌의 /.test(c) && /연습 결투/.test(c), 'a person with nothing in the hall can still be challenged (practice) ' + c.slice(0, 120));
  await ev(() => document.querySelector('#app .ov.hllov [data-close]').click()); await sleep(400);
  await ev(() => document.querySelector('#onlBox [data-wt="fight"][data-id="uSq"]').click()); await until(() => !!document.querySelector('#app .ov.hllov'), 3000); await sleep(1300); await shot('letter');
  c = await ev(() => { const x = DS.hallCanAny('uSq'); return { nm: x.them.name, tier: x.them.tier, wi: x.them.wi, off: x.off, pow: x.them.pow > 100, before: JSON.stringify(DS.G.save.hall || null) }; });
  A(c.nm === '네테로' && c.tier === 5 && c.wi === 'ali' && !c.off && c.pow, 'the stand-in is that person\'s lord as shown in the list ' + JSON.stringify(c));
  // ── 싸움 ──
  await ev(() => document.querySelector('#app .ov.hllov [data-hl3="go"]').click()); A(await until(() => { const g = document.querySelector('.ar-ic.R .ar-grit'); return g && /패기 \+\d+%/.test(g.textContent); }, 3000), 'the card tells the grit of the weaker side'); await sleep(500); await shot('card'); await until(() => { const S = DS.arenaState(); return S && S.phase === 'fight'; }, 9000);
  c = await ev(() => ({ a: document.querySelector('.ar-hp.L b').textContent, b: document.querySelector('.ar-hp.R b').textContent, spd: DS.arenaState().view.spd, t: DS.arenaState().D.sim.t, at: performance.now() })); await sleep(2500);
  const c1 = await ev(() => ({ t: DS.arenaState().D.sim.t, at: performance.now(), pace: DS.arenaState().view.pace, rps: !!DS.arenaState().D.rps }));
  const sp = (c1.t - c.t) / ((c1.at - c.at) / 1000);
  A(/^달래의 /.test(c.a) && c.b === '봄이의 네테로', 'both names in the fight are 「누구의 누구」 (' + c.a + ' / ' + c.b + ')');
  A(c.spd === 0.5 && (c1.rps || (sp <= c.spd + 0.06 && sp > 0.1 && c1.pace === c.spd)), '기록 상대도 실시간과 같은 1배속 (' + sp.toFixed(2) + ' of ' + c.spd + ')');
  // 체력을 내려 가위바위보를 부른다
  await ev(() => { const D = DS.arenaState().D; if (!D.rps && !D.rn) D.B.hp = D.B.mhp * 0.69; });
  c = await until(() => { const e = document.querySelector('.ar-rps [data-p="1"]'); if (!e) return null; const D = DS.arenaState().D, r = [...document.querySelectorAll('.ar-rps button')].map(x => { const q = x.getBoundingClientRect(); return [q.width, q.height, q.left, q.right]; }); return { n: r.length, r, t: document.querySelector('.ar-rps').textContent.replace(/\s+/g, ' ') }; }, 9000);
  A(c && c.n === 3 && c.r.every(x => x[0] >= 80 && x[1] >= 90 && x[2] >= 0 && x[3] <= 391) && /가위바위보/.test(c.t), 'at 70% the fight stops for 가위바위보: three big buttons ' + JSON.stringify(c));
  await sleep(350); await shot('rps');
  // 이길 때까지 (상대가 낸 것을 보고 낸다)
  c = await until(() => { const S = DS.arenaState(), D = S.D, q = D.rps; if (q && q.res == null && q.pick.arB != null && q.pick.arA == null) { document.querySelector('.ar-rps [data-p="' + (q.pick.arB + 1) % 3 + '"]').click(); return { ok: q.pick.arA != null, id: q.id }; } return null; }, 6000);
  A(c && c.ok, 'my press is taken'); await until(() => { const e = document.querySelector('.ar-rps.hit'); return !!e; }, 3000); await sleep(350); await shot('win');
  c = await ev(() => ({ t: document.querySelector('.ar-rps').textContent, mo: DS.arenaState().D.mo, K: DS.arenaState().D.rpsK })); const K = c.K, up = '+' + K * 20 + '%', dn = '-' + K * 20 + '%';      // 8.1.0: 승부사의 마당이 뽑히면 두 배
  A(/이겼다/.test(c.t) && c.t.indexOf(up) >= 0 && c.mo.arA === K && c.mo.arB === -K, 'win: +20% for me, -20% for the other ' + JSON.stringify(c));
  await until(() => !document.querySelector('.ar-rps'), 5000); await sleep(500);
  c = await ev(() => [...document.querySelectorAll('.ar-mo')].map(x => [x.textContent, x.hidden, x.classList.contains('up')])); A(c.length === 2 && c[0][0].indexOf(up) >= 0 && !c[0][1] && c[0][2] && c[1][0].indexOf(dn) >= 0 && !c[1][1], 'the momentum stays on screen for both ' + JSON.stringify(c)); await shot('mo');
  // 7.3.3 싸움터가 눌리지 않는다: 그림의 크기 = 보이는 크기, 해설이 길어져도
  { const q = () => ev(() => { const c = document.querySelector('.ar-cv'), V = DS.arenaState().view; return [V.W, V.H, c.clientWidth, c.clientHeight, c.width / c.clientWidth / (c.height / c.clientHeight)]; });
    const a = await q(); await ev(() => { document.querySelector('.ar-cast span').textContent = '아주 긴 해설입니다. '.repeat(12); }); const b = await q();
    A(a[0] === a[2] && a[1] === a[3] && Math.abs(a[4] - 1) < 0.01 && b[3] === a[3], 'the field is not squashed ' + JSON.stringify([a, b])); }
  // 7.3.2 기술 고르기: 자동이 처음 · 누른 기술을 먼저 · 직접으로 바꾸면 누른 기술만
  c = await ev(() => { const b = [...document.querySelectorAll('.lvbar button')], r = b.map(x => x.getBoundingClientRect()); return { n: b.map(x => x.querySelector('b').textContent), a: document.querySelector('.lvbar [data-op="a"]').textContent, fit: r.every(q => q.height >= 44 && q.right <= innerWidth && q.bottom <= innerHeight), man: DS.arenaState().D.live.arA.man, live: DS.arenaState().view.liveDuel }; });
  A(c.n.length >= 5 && /자동/.test(c.a) && c.man === 0 && c.fit && !c.live, 'a record duel has the skill row too, automatic at first ' + JSON.stringify(c)); await shot('pad');
  c = await ev(() => { const D = DS.arenaState().D, u = D.A, i = u.skills.findIndex(k => !DS.SKILLS[k].ult); u.mp = u.mmp; u.cd = {}; window.__cast = []; const st = D.step; D.step = function () { const e = st.apply(this, arguments); e.forEach(x => { if (x.t === 'skill' && x.id === 'arA') window.__cast.push(x.sk); }); return e; }; document.querySelector('.lvbar [data-op="k"][data-i="' + i + '"]').click(); return { sk: u.skills[i], rsv: u.rsv, pk: D.picked.arA }; });
  A(c.rsv === c.sk && c.pk === c.sk, 'pressing a skill puts it first'); const pk = c.sk; A(await until(k => window.__cast.length && window.__cast[0] === k, 15000, pk), 'and it is the next skill used (' + pk + ' / ' + await ev(() => window.__cast.join()) + ')');
  await ev(() => document.querySelector('.lvbar [data-op="a"]').click()); await sleep(300); c = await ev(() => ({ man: DS.arenaState().D.live.arA.man, t: document.querySelector('.lvbar [data-op="a"]').textContent })); A(c.man === 1 && /직접/.test(c.t), 'one press: only what I press ' + JSON.stringify(c)); await ev(() => document.querySelector('.lvbar [data-op="a"]').click());
  // 7.1.1 체력 10배 · 열기 · 패기
  c = await ev(() => { const D = DS.arenaState().D; D.rnAt = D.sim.t + 99; D.sim.t = Math.ceil(D.sim.t / 12) * 12 + 11.6; return { k: D.B.hpK, g: D.grit, t: D.sim.t }; }); A(c.k === 10 && c.g.arB > 1.05 && c.g.arA === 1, 'ten times the health, and the weaker side has grit ' + JSON.stringify(c));
  await until(() => document.querySelector('.ar-heat b.on') && /열기 [3-9]배/.test(document.querySelector('.ar-heat em').textContent), 6000); await sleep(250); await shot('heat');
  c = await ev(() => { const e = document.querySelector('.ar-heat em'), q = e.getBoundingClientRect(), m = [...document.querySelectorAll('.ar-mo')].map(x => x.getBoundingClientRect()); return { t: e.textContent, clear: m.every(r => r.right <= q.left || r.left >= q.right) }; }); A(/열기 [3-9]배/.test(c.t) && c.clear, 'the heat shows and stands clear of the momentum chips ' + JSON.stringify(c));
  await ev(() => { DS.arenaState().D.rnAt = 0; });
  // 아무것도 누르지 않으면 저절로 낸다 · 결과만 보기
  await ev(() => { const D = DS.arenaState().D; if (!D.done) D.A.hp = Math.min(D.A.hp, D.A.mhp * 0.39); });
  c = await until(() => { const D = DS.arenaState() && DS.arenaState().D; return !D || D.done || D.rlog.length > 1 ? { n: D ? D.rlog.length : 9 } : null; }, 14000); A(!!c, 'left alone, a hand is thrown for me ' + JSON.stringify(c));
  await ev(() => { const b = document.querySelector('.lvbar [data-ar="tskip"]'); if (b) b.click(); });
  c = await until(() => { const r = document.querySelector('.ar-res .ar-rcard'); return r ? r.textContent.replace(/\s+/g, ' ') : null; }, 9000); await sleep(300); await shot('result');
  A(c && /연습 결투/.test(c) && /기세/.test(c), 'the result card tells the momentum and that it was practice ' + (c || '').slice(0, 140));
  await ev(() => document.querySelector('.ar-res [data-ar="x"]').click()); await sleep(600);
  A(await ev(() => !DS.G.save.hall || !(DS.G.save.hall.w || DS.G.save.hall.l || DS.G.save.hall.pd)), 'a practice duel leaves no record');
  // ── 마지막 물결 뒤: 전당에 올릴까 ──
  await ev(() => { DS.ui.closeAll(); window.__pass = 0; const s = DS.G.save, on = DS.egPassOn; DS.egPassOn = () => true; s.eg.pass = s.eg.pass || null; return DS.hallRefresh(null, true); }); await sleep(500);
  await ev(() => DS.hallAsk(() => { window.__pass++; })); await sleep(1000); await shot('ask');
  c = await ev(() => { const o = document.querySelector('#app .ov.hlkov'); return { t: o.textContent.replace(/\s+/g, ' '), fit: [...o.querySelectorAll('*')].every(x => { const q = x.getBoundingClientRect(); return !q.width || q.right <= innerWidth + 1; }), want: DS.hallAskWant() }; });
  A(/전당에 올릴까/.test(c.t) && /비어 있다/.test(c.t) && /첫 챔프/.test(c.t) && c.fit && c.want, 'after the last wave it asks, with both powers side by side ' + c.t.slice(0, 160));
  const g0 = await ev(() => DS.G.save.gold); await ev(() => document.querySelector('[data-hk="yes"]').click()); await sleep(1200);
  c = await ev(() => ({ c: !!DS.G.save.hall.c, gold: DS.G.save.gold, cine: !!document.querySelector('.ov.hlcov'), pass: window.__pass, want: DS.hallAskWant() })); A(c.c && c.gold === g0 && c.cine && !c.pass && !c.want, 'yes: the lord stands in the hall for free, once in a generation ' + JSON.stringify(c));
  await ev(() => document.querySelector('.ov.hlcov [data-close]').click()); await sleep(500); A(await ev(() => window.__pass === 1), 'then the years go on');
  await ev(() => { const s = DS.G.save; delete s.hall.ag; DS.charList(s).forEach(c => { c.L = 60; }); DS.pSync(s); DS.hallAsk(() => { window.__pass++; }); }); await sleep(900); await shot('ask2');
  c = await ev(() => document.querySelector('.ov.hlkov').textContent.replace(/\s+/g, ' ')); A(/더 높다/.test(c), 'a stronger lord than the one standing there: the difference is told ' + c.slice(60, 220));
  await ev(() => document.querySelector('[data-hk="no"]').click()); await sleep(500); A(await ev(() => window.__pass === 2 && !document.querySelector('.ov.hlkov')), 'no: nothing changes and the years go on');
  await ev(() => { DS.ui.closeAll(); DS.hallOpen('rank'); }); await sleep(900); await shot('rank');
  c = await ev(() => [...document.querySelectorAll('#app .ov.hallov .hlrow')].map(x => x.textContent.replace(/\s+/g, ' '))); A(c.some(t => /구름의 번개/.test(t) && /은패/.test(t) && /12승 3패/.test(t)) && c.some(t => /달래의 /.test(t) && /명문/.test(t)), 'the hall ranking shows the same names and fame ' + JSON.stringify(c));
  A(!errs.length, 'no script errors ' + errs.join(' | '));
};
