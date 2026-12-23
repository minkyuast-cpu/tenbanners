// 따끄쎄이버 — 5.2.0 가문 이름을 직접 적는다: 새로 시작 화면의 칸 · 가문 일의 이름 바꾸기 · 전당에서는 「○○ 가문의 누구」
module.exports = async function (page, shot, L) {
  const ev = (f, a) => page.evaluate(f, a), A = (c, m) => { if (!c) throw new Error('ASSERT ' + m); console.log('  ok ' + m); };
  await ev(() => { try { localStorage.clear(); } catch (e) {} });
  await page.reload(); await page.waitForSelector('#btnNew', { timeout: 30000 });
  await page.click('#btnNew'); await page.waitForSelector('#goNew'); await page.evaluate(() => { DS.startDrawOff = true; });
  let c = await ev(() => { const o = document.querySelector('.ngov'), i = o.querySelector('#ghName'); return { has: !!i, v: i ? i.value : '', list: o.querySelectorAll('.gh-pick .gh').length, det: o.querySelector('.ndet').textContent, lab: i ? i.closest('label').textContent : '', over: o.scrollWidth > innerWidth + 3 }; });
  A(c.has && c.v.length >= 1 && c.list === 0 && /연맹 이름/.test(c.lab) && !/연맹/.test(c.det) && !c.over, 'new game: a box to type the house name (filled with 「' + c.v + '」 to start), no pick list');
  await shot('newgame');
  await page.fill('#ghName', '찡규민1'); await page.click('#goNew'); await L.sleep(400);
  c = await ev(() => ({ open: !!document.querySelector('.ngov #ghName'), bad: document.querySelector('#ghName').classList.contains('bad'), save: !!(DS.G.save && DS.G.save.lin) }));
  A(c.open && c.bad, 'a name with a number is not taken (the window stays, the box is marked)');
  for (const bad of ['찡규민가문만세다요', '찡 규민', '운 영 자', 'Magma']) { await page.fill('#ghName', bad); await page.click('#goNew'); await L.sleep(250); A(await ev(() => !!document.querySelector('.ngov #ghName') && document.querySelector('#ghName').classList.contains('bad')), 'not taken: 「' + bad + '」 (nothing is cut short without saying so)'); }
  await page.fill('#ghName', '찡규민'); await L.sleep(200);
  c = await ev(() => document.querySelector('.ngov .ndet').textContent);
  A(!/찡규민|연맹/.test(c) && /보병/.test(c) && await page.inputValue('#ghName') === '찡규민', 'the alliance name is independent of the class card');
  await page.click('[data-c="inf"]'); await page.focus('#ghName'); await page.keyboard.press('Enter'); await L.sleep(300);      // 엔터로도 출발한다
  if (await ev(() => !!document.querySelector('#ngYes'))) await page.click('#ngYes');
  await L.sleep(600); await ev(() => { DS.G.quiet = true; }); await L.skipStory(page); await L.sleep(300);
  c = await ev(() => { const s = DS.G.save; return { ally: DS.allyName(s), full: DS.allyFull(s), house: DS.houseName(s), name: s.name, wn: (DS.WI[s.chars[s.hero].ps.wi] || {}).n }; });
  A(c.ally === '찡규민' && c.full === '찡규민 연맹' && /가문$/.test(c.house) && c.name && c.name === c.wn, 'the typed name is kept: ' + c.full + ' (the lord stands in ' + c.house + ')');
  // 전당: 내 문서에 가문 이름이 실리고, 남의 줄은 「○○ 가문」으로 보인다
  c = await ev(() => new Promise(res => { const s = DS.G.save; s.opt.cine = 'off'; s.gold = 90000; DS.charList(s).forEach(x => { x.L = 60; }); DS.pSync(s); window.__m = { me: 'uMe00001', docs: {} }; DS.hallMock(window.__m); DS.hallInduct(s, 'h');
    const mine = s.hall.c, docs = window.__m.docs, now = Date.now(), mk = (id, nm, house, cn) => { const ch = JSON.parse(JSON.stringify(mine)); ch.name = cn; docs[id] = { v: 1, name: nm, house: '로저스', al: house, c: ch, dr: [0, 0], wl: [0, 0], pt: 1000, r: [], at: now }; if (house === '') delete docs[id].al; };
    mk('uFr000001', '박친구', '달빛', '박검'); mk('uFr000002', '이옛날', '', '이창'); mk('uFr000003', '최나쁨', '<b>x</b>!', '최활');
    docs.uFr000001.r = [{ t: 'uMe00001', at: now - 1000, w: 1, p: 1, q: 1, m: 1000 }];
    DS.hallPublish(true).then(() => DS.hallRefresh(() => res({ mine: docs.uMe00001 && docs.uMe00001.al, fam: ['uFr000001', 'uFr000002', 'uFr000003'].map(id => DS.hallFam(DS.hallRowOf(id))), news: s.hall.lg[0] && s.hall.lg[0].n }), true)); }));
  A(c.mine === '찡규민' && c.fam[0] === '달빛 가문' && c.fam[1] === '이옛날' && c.fam[2] === '최나쁨' && c.news === '달빛 가문', 'my hall doc carries my house name; others read as 「달빛 가문」 (a doc from before 5.2.0 or a bad name: the lord\'s name) ' + JSON.stringify(c));
  await ev(() => { DS.ui.closeAll(); DS.hallOpen('foe'); }); await L.sleep(700);
  c = await ev(() => { const o = document.querySelector('#app .ov.hallov'), rows = [...o.querySelectorAll('.hlfr .hlrow')].map(r => r.querySelector('.hltx').textContent.replace(/\s+/g, ' ')); return { st: o.querySelector('.hlst .hlk').textContent, rows, over: [...o.querySelectorAll('.hlrow')].some(r => r.getBoundingClientRect().right > innerWidth + 1) }; });
  await shot('hall');
  A(/^찡규민 가문/.test(c.st) && c.rows.some(t => /박검/.test(t) && /달빛 가문/.test(t)) && !c.over, 'the hall shows 「찡규민 가문」 on my champ and 「달빛 가문」 on the row of 박검 ' + JSON.stringify(c.rows.slice(0, 2)));
  await ev(() => { DS.G.save.hall.dy = {}; document.querySelector('#app .ov.hallov [data-id="uFr000001"][data-hl="fight"]').click(); }); await L.sleep(700);
  c = await ev(() => { const o = document.querySelector('#app .ov.hllov'); return o ? o.querySelector('.hlside.R').textContent : ''; });
  A(/달빛 가문의 챔프/.test(c) && /박검/.test(c), 'the challenge letter reads 「달빛 가문의 챔프」 (' + c + ')');
  await shot('letter');
  await ev(() => { DS.ui.closeAll(); DS.hallOpen('news'); }); await L.sleep(500);
  c = await ev(() => document.querySelector('#app .ov.hallov .hlnews').textContent.replace(/\s+/g, ' '));
  A(/달빛 가문의 박검이 도전했다/.test(c), 'news: 「달빛 가문의 박검이 도전했다」');
  // 가문 일: 이름을 직접 고쳐 적는다
  c = await ev(() => { const s = DS.G.save; const ok = DS.allySet(s, '새이름'), bad = DS.allySet(s, 'x1'), bad2 = DS.allySet(s, '아홉글자는너무길다요'); return { ok, bad, bad2, a: DS.allyName(s) }; });
  A(c.ok && !c.bad && !c.bad2 && c.a === '새이름', 'the name can be changed later; numbers and long names are refused');
  // 연맹 이름이 없는 옛 저장: 묻는 창에서도 직접 적는다
  await ev(() => { DS.ui.closeAll(); const s = DS.G.save; delete s.ally; s.opt.ghAsked = 0; }); await L.sleep(700); await ev(() => DS.askGrand()); await L.sleep(3800);
  c = await ev(() => { const i = document.querySelector('.ghask #ghAskIn'); return { has: !!i, v: i ? i.value : '' }; });
  A(c.has && c.v.length > 0, 'a save with no alliance name is asked with a box to type in (' + c.v + ')');
  await page.fill('.ghask #ghAskIn', '새벽1'); await page.click('.ghask [data-ghok]'); await L.sleep(250);
  A(await ev(() => !!document.querySelector('.ghask') && !DS.G.save.ally), 'a bad name is not taken there either');
  await page.fill('.ghask #ghAskIn', '새벽별'); await page.click('.ghask [data-ghok]'); await L.sleep(400);
  c = await ev(() => ({ a: DS.allyName(DS.G.save), open: !!document.querySelector('.ghask') }));
  A(c.a === '새벽별' && !c.open, 'the typed name is set: ' + c.a + ' 연맹');
  console.log('fam520 done');
};
