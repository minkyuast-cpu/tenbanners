// 4.3.1 「밤샘 손질」: 하던 판이 있으면 새로 시작 전에 한 번 더 묻는다 · 영웅관 첫 모집권과 마을 딱지의 종류와 수
//   · 별 선물 단추 옆에 받을 것 (여러 단계면 모두 더한 것) · 출전 창의 자동 전투 글 · 지도의 「들판」
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  const bad = (t) => /위력|—|–|대장(?!간|장이)|undefined|NaN|\[object/.test(t);
  await sleep(600);
  await L.newGame(page, '김하나', 'inf');
  await ev(() => { DS.G.save.gold = 4321; DS.ui.persist(); });

  // ── ① 딱지의 모집권 수 ──
  let c = await ev(() => { var s = DS.G.save, o = {}; s.tickets = 2; s.ltk = 10; s.wtk = 1; o.wi = DS.townBadges(s).merc; s.wtk = 0; o.a = DS.townBadges(s).merc; s.tickets = 0; o.b = DS.townBadges(s).merc; s.ltk = 0; s.wtk = 0; o.c = DS.townBadges(s).merc; s.tickets = 2; return o; });
  A(c.wi === '모집권 2' && c.a === '모집권 2' && c.b === '' && c.c === '', 'the hall tag counts the one ticket kind and ignores the old fields (5.32.0) (' + JSON.stringify(c) + ')');

  // ── ①-b 별의 셈: 싸움 뒤 천수로 떠난 이는 세지 않는다 (싸우다 떠난 이는 별 하나) ──
  c = await ev(() => { var G = DS.G, q0 = G.lineageQ, l0 = G.lost, o = {}; G.lost = [];
    G.lineageQ = [{ t: 'death', k: 'c', ch: 1, nat: 1 }]; o.nat = DS.resultStars(); o.natN = DS.resultNat;
    G.lineageQ = [{ t: 'death', k: 'c', ch: 1, ev: { x: { why: '천수를 누림' } } }]; o.nat2 = DS.resultStars();
    G.lineageQ = [{ t: 'death', k: 'c', ch: 1 }]; o.war = DS.resultStars();
    G.lineageQ = [{ t: 'death', k: 'c', ch: 1, nat: 1 }, { t: 'death', k: 'c', ch: 2 }]; o.both = DS.resultStars();
    G.lineageQ = [{ t: 'death', k: 'c', ch: 1, nat: 1 }]; G.lost = [{}]; o.natLost = DS.resultStars();
    G.lineageQ = q0; G.lost = l0; return o; });
  A(c.nat === 3 && c.natN === 1 && c.nat2 === 3 && c.war === 1 && c.both === 1 && c.natLost === 2, 'a natural death after the fight does not cost stars; a death in the fight still does (' + JSON.stringify(c) + ')');

  // ── ①-c 4.3.2: 별 장부는 반듯한 번호만 읽는다 · 이 싸움 전에 이미 쓰러져 있던 지휘관은 별에 세지 않는다 ──
  c = await ev(() => { var s = DS.G.save, st0 = s.stars, o = {};
    s.stars = { '1': 7, '01': 2, '1e1': 3, ' 5': 3, 'x': 2, '-1': 3, '0': 3, '2.5': 3, '3': 2 }; o.one = DS.starsOf(s, 1); o.ten = DS.starsOf(s, 10); o.five = DS.starsOf(s, 5); o.three = DS.starsOf(s, 3); o.total = DS.starsTotal(s);
    s.stars = st0;
    var G = DS.G, q0 = G.lineageQ, l0 = G.lost, b0 = G.wsBase; G.lost = [];
    G.lineageQ = [{ t: 'death', k: 'c', ch: 1 }]; G.wsBase = { sim: G.sim, down: {}, pre: { 1: 1 }, stars: 3 }; o.pre = DS.resultStars();
    G.wsBase = { sim: {}, down: {}, pre: { 1: 1 }, stars: 3 }; o.other = DS.resultStars();
    G.lineageQ = q0; G.lost = l0; G.wsBase = b0; return o; });
  A(c.one === 3 && c.ten === 0 && c.five === 0 && c.three === 2 && c.total === 5, 'odd keys in the star map are dropped, not read as other scenarios (' + JSON.stringify(c) + ')');
  const cK = await ev(() => { var s = DS.G.save, st0 = s.stars, c0 = s.cleared, o = {}; s.stars = {}; s.cleared = { '01': 1, ' 3': 1, '4.0': 1, '5e0': 1, '0x6': 1, '2': 1 }; o.total = DS.starsTotal(s); o.two = DS.starsOf(s, 2); o.one = DS.starsOf(s, 1); s.stars = st0; s.cleared = c0; return o; });
  A(cK.total === 1 && cK.two === 1 && cK.one === 0, '4.3.3: odd keys in the cleared map give no stars (' + JSON.stringify(cK) + ')');
  A(c.pre === 3 && c.other === 1, 'a commander who was already down before this battle does not cost its stars; the note of another battle does not apply (' + JSON.stringify(c) + ')');

  // ── ② 별 선물: 두 단계가 밀려 있으면 단추 옆에 둘을 더한 것 ──
  await ev(() => { var s = DS.G.save; s.stars = s.stars || {}; for (var i = 1; i <= 8; i++) { s.cleared[i] = 1; s.stars[i] = 3; } DS.ui.persist(); DS.openMenu('map'); }); await sleep(900);
  c = await ev(() => { var o = document.querySelector('#app .ov.menu'), ms = o.querySelector('.mstars'), b = ms.querySelector('.stclaim'), w = ms.querySelector('.stwhat'), sb = o.querySelector('.sb'), now = o.querySelector('.mapnow');
    return { t: ms.innerText.replace(/\s+/g, ' '), w: w ? w.innerText : '', fit: !sb || sb.scrollWidth <= sb.clientWidth + 1, in: w ? w.getBoundingClientRect().right <= innerWidth : false, btn: !!b, now: now ? now.innerText.replace(/\s+/g, ' ') : '' }; });
  A(c.btn && c.w === '모집권 2장, 9,000골드' && c.fit && c.in && !bad(c.t), 'two steps are due: the button says what both give together (' + c.t + ')');
  A(!/필드/.test(c.now), 'the map card does not say 「필드」 (' + c.now + ')');
  await shot('star_due');
  c = await ev(() => { window.__t = []; var t0 = DS.ui.toast; DS.ui.toast = function (m) { window.__t.push(String(m)); return t0.apply(this, arguments); }; var s = DS.G.save, g0 = s.gold, t0k = s.tickets; document.querySelector('#app .ov.menu .stclaim').click(); return { dg: s.gold - g0, dt: s.tickets - t0k, paid: s.starPaid, toast: window.__t.join('|'), t: document.querySelector('#app .ov.menu .mstars').innerText.replace(/\s+/g, ' ') }; });
  A(c.dg === 9000 && c.dt === 2 && c.paid === 2 && /^별 선물 2개: 모집권 2장, 9,000골드를 받았다$/.test(c.toast) && /30개에 모집권/.test(c.t) && !bad(c.toast), 'the claim pays what the label said and the toast counts the gifts (' + c.toast + ')');
  await ev(() => { DS.G.save.gold = 4321; DS.ui.persist(); }); await L.closeAll(page);

  // ── ③ 하던 판이 있는데 새로 시작: 한 번 더 묻는다. 그만두면 그대로, 누르면 새 판 ──
  await ev(() => { DS.G.save.ws = { n: 5, best: 7 }; DS.ui.persist(); });
  await page.reload(); await sleep(1500);
  c = await ev(() => { var b = document.querySelector('#btnCont'), st = b && b.querySelector('.tc-st'), r = b.getBoundingClientRect(), n = document.querySelector('#btnNew').getBoundingClientRect(); return { st: st ? st.innerText : '', in: st ? st.getBoundingClientRect().right <= r.right : false, sw: document.documentElement.scrollWidth, vw: innerWidth, newIn: n.bottom <= innerHeight }; });
  A(c.st === '별 24, 연승 5' && c.in && c.sw <= c.vw && c.newIn, 'the continue card shows the stars and the running streak (' + JSON.stringify(c) + ')');
  // 키가 작은 화면: 「새로 시작」이 화면 안에 있다 (「새 집」 카드가 있으면 그 위에 선다)
  const vp0 = page.viewportSize();
  for (const [w, h] of [[360, 740], [320, 790]]) {
    await page.setViewportSize({ width: w, height: h }); await sleep(500);
    c = await ev(() => { var n = document.querySelector('#btnNew').getBoundingClientRect(), b = document.querySelector('#btnCont').getBoundingClientRect(), mv = document.querySelector('#mvCard'), m = mv ? mv.getBoundingClientRect() : null; return { n: [Math.round(n.top), Math.round(n.bottom)], vh: innerHeight, in: n.bottom <= innerHeight && n.top >= 0, cont: b.bottom <= innerHeight, card: !!m, above: !m || n.bottom <= m.top + 1 }; });
    A(c.in && c.cont && c.above, w + 'x' + h + ': 「이어하기」 and 「새로 시작」 are both in view (' + JSON.stringify(c) + ')');
  }
  await page.setViewportSize(vp0); await sleep(400);
  await page.click('#btnNew'); await page.waitForSelector('#goNew'); await page.evaluate(() => { DS.startDrawOff = true; }); await page.click('[data-c="inf"]');
  await page.click('#goNew'); await sleep(400);
  c = await ev(() => { var q = document.querySelector('.ngask'); if (!q) return {}; var r = q.getBoundingClientRect(), y = q.querySelector('#ngYes').getBoundingClientRect(); return { t: q.innerText.replace(/\s+/g, ' '), in: r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight, yh: Math.round(y.height), disk: JSON.parse(localStorage.getItem('tenbanners_v5')).gold, game: !document.querySelector('#s-game').hidden }; });
  A(/새로 시작할까/.test(c.t || '') && /지워진다/.test(c.t) && c.in && c.yh >= 44 && c.disk === 4321 && !c.game && !bad(c.t), 'with a game in progress 「출발」 asks first and nothing is erased yet (' + JSON.stringify(c) + ')');
  await page.keyboard.press('Enter'); await sleep(200); await ev(() => document.querySelector('#goNew').click()); await sleep(300);
  A(await ev(() => document.querySelectorAll('.ngask').length) === 1 && await ev(() => JSON.parse(localStorage.getItem('tenbanners_v5')).gold) === 4321, 'pressing 「출발」 again while the question is up does not stack a second one or erase anything');
  await shot('ask');
  await ev(() => document.querySelector('.ngask [data-close]').click()); await sleep(400);
  c = await ev(() => ({ ask: !!document.querySelector('.ngask'), form: !!document.querySelector('#goNew'), disk: JSON.parse(localStorage.getItem('tenbanners_v5')).gold, game: !document.querySelector('#s-game').hidden }));
  A(!c.ask && c.form && c.disk === 4321 && !c.game, '「그만두기」 keeps the old game and stays on the form (' + JSON.stringify(c) + ')');
  await page.click('#goNew'); await sleep(400); await page.click('#ngYes'); await sleep(900);
  await ev(() => { DS.G.quiet = true; }); await L.skipStory(page); await sleep(400); await ev(() => DS.ui.persist());
  c = await ev(() => ({ name: DS.charName(DS.G.save.chars[DS.G.save.hero]), gold: DS.G.save.gold, ask: !!document.querySelector('.ngask'), game: !document.querySelector('#s-game').hidden }));
  A(/둘째/.test(c.name) && c.gold !== 4321 && !c.ask && c.game, '「지우고 새로 시작」 starts the new game (' + JSON.stringify(c) + ')');

  // ── ④ 저장이 없으면 묻지 않는다 ──
  await ev(() => { DS.G.save = null; DS.G.running = false; localStorage.clear(); }); await page.reload(); await sleep(600); await ev(() => { localStorage.clear(); }); await page.reload(); await sleep(1500);      // 떠날 때의 저장이 다시 쓰지 않게 두 번
  await page.click('#btnNew'); await page.waitForSelector('#goNew'); await page.evaluate(() => { DS.startDrawOff = true; }); await page.click('[data-c="inf"]'); await page.click('#goNew'); await sleep(700);
  c = await ev(() => ({ ask: !!document.querySelector('.ngask'), game: !document.querySelector('#s-game').hidden }));
  A(!c.ask && c.game, 'without a save there is no question (' + JSON.stringify(c) + ')');
};
