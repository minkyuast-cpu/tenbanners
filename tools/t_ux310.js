// 3.1.0 「3판 맞이」: 첫 화면 연출 · 이어하기 카드 · 3판 맞이 · 맞이 선물 · 마을의 아래 판(마을 여섯 칸 + 출전) · 전투 화면(남은 적 · 위험 · 기술 단추)
//   H=844 OUT=<폴더> node tools/shot.js tools/t_ux310.js
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  const bad = (t) => /undefined|NaN|위력|[—–]|대장(?!간|장이)/.test(t);
  await sleep(600);

  // ── 첫 화면: 「3판」 표시 · 연출 (글자 다섯 벌이 내려앉는 동안 단추는 눌리지 않고, 화면을 누르면 바로 끝난다) ──
  await ev(() => { DS.titleIntroReset(); DS.titleShow(); }); await sleep(250);
  let c = await ev(() => { var t = document.querySelector('#s-title'), b = document.querySelector('#btnNew'), r = b.getBoundingClientRect(), hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    return { tin: t.classList.contains('tin'), lgc: t.querySelectorAll('.logo .lg-ko.lgc').length, lgs: t.querySelectorAll('.logo .lg-ko.lgs').length, first: t.querySelector('.logo .lg-ko').textContent, hitBtn: !!(hit && hit.closest('#btnNew')), t3: (t.querySelector('.tver .t3') || {}).textContent, ver: t.querySelector('.tver .num').textContent, sw: document.documentElement.scrollWidth, vw: innerWidth }; });
  await shot('title_intro');
  A(c.tin && c.lgc === 5 && c.lgs === 1 && c.first === '따끄쎄이버' && !c.hitBtn, 'title intro: five letter layers drop in, buttons cannot be pressed meanwhile ' + JSON.stringify(c));
  A(c.t3 === '4판' && /^v\d+\.\d+\.\d+$/.test(c.ver) && c.sw <= c.vw, 'the title shows the 「3판」 mark beside the version, no sideways scroll ' + JSON.stringify(c));
  await page.mouse.click(195, 420); await sleep(200);
  c = await ev(() => { var t = document.querySelector('#s-title'), b = document.querySelector('#btnNew'), r = b.getBoundingClientRect(), hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    return { tin: t.classList.contains('tin'), lgc: t.querySelectorAll('.logo .lg-ko.lgc').length, hitBtn: !!(hit && hit.closest('#btnNew')), ov: !!document.querySelector('.ov'), vis: getComputedStyle(t.querySelector('.logo .lg-ko')).visibility }; });
  A(!c.tin && c.lgc === 0 && c.hitBtn && !c.ov && c.vis === 'visible', 'a tap ends the intro at once: layers gone, buttons work, nothing opened by that tap ' + JSON.stringify(c));
  c = await ev(() => { DS.titleShow(); var t = document.querySelector('#s-title'); return { tin: t.classList.contains('tin'), lgc: t.querySelectorAll('.lgc').length }; });
  A(!c.tin && c.lgc === 0, 'the intro plays once per visit (drawing the title again does not replay it)');

  // ── 판을 만들고 마을로 ──
  await L.newGame(page, '시험', 'inf');
  await L.edit(page, function () {
    s.gold = 45000; for (var id = 1; id <= 13; id++) DS.applyClear(s, DS.scn(id)); DS.houseOpenN(s, 7); DS.mercTidy(s);
    DS.charList(s).forEach(function (c, i) { var b = c.id === s.hero ? c.ps : DS.bearer(s, c); if (b) { b.L = [78, 70, 64, 55, 47, 38, 30][i] || 20; b.exp = 0; } });
    s.tickets = 7; s.items = s.items || {}; s.items.herb = 0; DS.pSync(s); s.opt.cine = 'off';
  });
  await ev(() => { DS.G.quiet = true; DS.ui.closeAll(); DS.enterZone('haemil'); }); await sleep(1800); await L.closeAll(page); await sleep(900);
  c = await ev(() => { var b = document.querySelector('#bot'), go = document.querySelector('#bGo'), tw = [].slice.call(document.querySelectorAll('#acts .arow.tw .twt')), sk = document.querySelector('#acts .arow.sk'), r = go.getBoundingClientRect();
    return { town: b.classList.contains('town'), n: tw.length, names: tw.map(function (t) { return t.querySelector('b').textContent; }).join(), badges: tw.map(function (t) { var e = t.querySelector('.twtb'); return e ? e.textContent : ''; }).join('|'),
      minW: Math.min.apply(null, tw.map(function (t) { return t.getBoundingClientRect().width; })), minH: Math.min.apply(null, tw.map(function (t) { return t.getBoundingClientRect().height; })),
      sk: sk ? getComputedStyle(sk).display : 'none', go: !go.hidden, goT: go.textContent, goW: Math.round(r.width), goH: Math.round(r.height), txt: b.innerText, sw: document.documentElement.scrollWidth, vw: innerWidth, dockH: Math.round(b.getBoundingClientRect().height) }; });
  await shot('town_dock');
  A(c.town && c.n === 6 && c.names === '대장간,영웅관,잡화점,교회,도감소,마을 일' && c.sk === 'none', 'town: the bottom row is six town tiles instead of skills ' + JSON.stringify({ n: c.n, names: c.names, sk: c.sk }));
  A(/모집권 7/.test(c.badges) && /약초 없음/.test(c.badges), 'the tiles carry what to do now (tickets, no herbs): ' + c.badges);
  A(c.minW >= 56 && c.minH >= 44 && c.sw <= c.vw, 'tiles are easy to press (' + Math.round(c.minW) + '×' + Math.round(c.minH) + '), no sideways scroll');
  A(c.go && /출전/.test(c.goT) && /14\./.test(c.goT) && c.goW >= 60 && c.goH >= 44 && !bad(c.txt), 'the gold 「출전」 button names the next scenario: ' + c.goT.replace(/\s+/g, ' '));
  const dockTown = c.dockH;
  await ev(() => document.querySelector('#acts .twt[data-twd="forge"]').click()); await sleep(600);
  c = await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(); return o ? o.innerText.slice(0, 60) : ''; });
  A(/대장간/.test(c), 'pressing the 대장간 tile opens the forge without walking: 「' + c.replace(/\s+/g, ' ').slice(0, 40) + '」');
  await L.closeAll(page); await sleep(300);
  await ev(() => { DS.G.save.items.herb = 3; DS.G.save.tickets = 0; }); await sleep(1100);
  c = await ev(() => [].slice.call(document.querySelectorAll('#acts .arow.tw .twtb')).map(function (e) { return e.textContent; }).join('|'));
  A(!/모집권|약초/.test(c), 'the badges clear by themselves when the reason is gone: 「' + c + '」');
  await ev(() => document.querySelector('#bGo').click()); await sleep(2200);
  c = await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(); return { zone: DS.G.zone && DS.G.zone.id, town: document.querySelector('#bot').classList.contains('town'), go: !document.querySelector('#bGo').hidden, gate: o ? o.innerText.slice(0, 80) : '', sk: getComputedStyle(document.querySelector('#acts .arow.sk')).display, dockH: Math.round(document.querySelector('#bot').getBoundingClientRect().height) }; });
  A(c.zone !== 'haemil' && !c.town && !c.go && c.sk !== 'none', '「출전」 leaves the town for the scenario entrance; the dock turns back to skills ' + JSON.stringify(c).slice(0, 200));
  A(Math.abs(c.dockH - dockTown) <= 1, 'the dock keeps its height between town and field (' + dockTown + ' / ' + c.dockH + ')');

  // ── 전투 화면: 남은 적 · 위험 · 기술 단추 ──
  await ev(() => { DS.G.quiet = true; DS.ui.closeAll(); DS.G.save.opt.speed = 1; DS.startScenario(DS.scn(14)); }); await sleep(1500); await L.skipStory(page); await sleep(2600);
  c = await ev(() => { var f = document.querySelector('#foes'), n = 0; DS.G.sim.units.forEach(function (u) { if (u.side === 'enemy' && !u.dead) n++; }); var r = f.getBoundingClientRect(), top = document.querySelector('#top').getBoundingClientRect();
    var a = document.querySelector('#acts .arow.sk .act[data-sk]:not(.ult)'), so = a && (a.querySelector('.sock svg, .sock canvas, .sock img') || a.querySelector('.sock')), mp = a && a.querySelector('.mpb'), tk = null, R = function (e) { return e ? e.getBoundingClientRect() : null; }, rs = R(so), rm = R(mp), rt = rm;      // 3.2.0: 게이지 숫자는 없다 (마나만)
    return { shown: !f.hidden, num: +f.querySelector('b').textContent, n: n, l: Math.round(r.left), rgt: Math.round(r.right), t: Math.round(r.top), topB: Math.round(top.bottom), vw: innerWidth, town: document.querySelector('#bot').classList.contains('town'), go: !document.querySelector('#bGo').hidden,
      over: !!(rs && rm && rt && (rm.left < rs.right - 2 && rm.right > rs.left + 2 && rm.top < rs.bottom - 2 && rm.bottom > rs.top + 2 || rt.left < rs.right - 2 && rt.right > rs.left + 2 && rt.top < rs.bottom - 2 && rt.bottom > rs.top + 2)), has: !!(rs && rm && rt), peril: document.querySelector('#s-game').classList.contains('peril') }; });
  await shot('battle');
  A(c.shown && c.num === c.n && c.n > 0 && c.rgt <= c.vw && c.l > c.vw / 2 && !c.town && !c.go, 'battle: 「적 N」 at the top right matches the living enemies (' + c.num + ' / ' + c.n + ')');
  A(c.has && !c.over, 'portrait: the mana number sits beside the skill picture, not over it');
  await ev(() => { var g = DS.G, u = g.sim.byId[g.sel] || g.sim.units.filter(function (x) { return x.side === 'ally' && !x.dead; })[0]; g.sim.combat = true; window.__pu = u.id; u.hp = Math.max(1, Math.round(u.mhp * 0.2)); DS.battleHud(); });
  c = await ev(() => ({ peril: document.querySelector('#s-game').classList.contains('peril'), sel: DS.G.sel, pu: window.__pu })); await shot('peril');
  const perilOn = c.peril;
  await ev(() => { var g = DS.G; g.sim.units.forEach(function (u) { if (u.side === 'ally' && !u.dead) u.hp = u.mhp; }); DS.battleHud(); });
  c = await ev(() => document.querySelector('#s-game').classList.contains('peril'));
  A(perilOn && !c, 'the screen edge turns red when the chosen fighter drops under 30% HP, and clears when healed');
  await ev(() => { var g = DS.G; g.sim.units.forEach(function (u) { if (u.side === 'enemy' && !u.dead) { u.hp = 0; u.dead = true; } }); DS.battleHud(); });
  c = await ev(() => document.querySelector('#foes').hidden);
  A(c, 'the enemy counter hides when none are left');

  // ── 이어하기 카드 · 3판 맞이 (3판을 처음 맞는 기기) ──
  await ev(() => { var g = DS.G; g.quiet = true; DS.ui.closeAll(); if (g.scn && DS.quitScenario) { try { DS.quitScenario(); } catch (x) {} } });
  await ev(() => { var s = DS.G.save; DS.G.scn = null; DS.G.ending = null; DS.enterZone('haemil'); }); await sleep(1200); await L.closeAll(page);
  await ev(() => { var s = DS.G.save; s.gotMail = (s.gotMail || []).concat(['ttuk274', 'leg2140', 'wi2210', 'v4open']); s.pmail = (s.pmail || []).filter(function (m) { return m.id === 'v3open'; }); DS.ui.persist(); DS.Save.setMeta({ seenVer: '3.0.0', w3: 0, w4: 1 }); DS.ui.closeAll(); DS.G.running = false; DS.G.save = null; DS.titleIntroReset(); DS.titleShow(); });
  await sleep(3300);
  c = await ev(() => { var b = document.querySelector('#btnCont'), r = b.getBoundingClientRect(), f = b.querySelector('.tc-face'), fr = f && f.getBoundingClientRect(); return { card: b.classList.contains('tcont'), face: !!(f && f.querySelector('canvas, .spr') && fr.width >= 40), t: b.innerText.replace(/\s+/g, ' '), nw: !!b.querySelector('.tc-new'), h: Math.round(r.height), ov: !!document.querySelector('.ov'), tin: document.querySelector('#s-title').classList.contains('tin'), sw: document.documentElement.scrollWidth, vw: innerWidth }; });
  await shot('title_card');
  A(c.card && c.face && /이어하기/.test(c.t) && /시험/.test(c.t) && /단 Lv \d+/.test(c.t) && c.h >= 56 && c.sw <= c.vw && !bad(c.t), 'continue is a card: face, name and place, tier and level: 「' + c.t + '」');
  A(c.nw && !c.ov && !c.tin, 'on a device that last saw 3.0.0 the card says 「3판 맞이」, and the notes do not pop over the title');
  await page.click('#btnCont'); await sleep(500);
  c = await ev(() => { var w = document.querySelector('.ov .w3'); return { w3: !!w, run: !!DS.G.running, all: !!(w && w.classList.contains('w3-all')), meta: DS.Save.meta() }; });
  A(c.w3 && !c.run && !c.all && c.meta.w3 === 1, 'pressing continue plays the 3판 welcome first (once per device) ' + JSON.stringify(c));
  await page.mouse.click(195, 300); await sleep(300);
  c = await ev(() => { var w = document.querySelector('.ov .w3'), r = w.getBoundingClientRect(), b = w.querySelector('[data-w3go="1"]').getBoundingClientRect(); return { all: w.classList.contains('w3-all'), run: !!DS.G.running, t: w.innerText.replace(/\s+/g, ' '), flags: w.querySelectorAll('.w3f').length, fit: w.scrollHeight <= w.clientHeight + 1, btnIn: b.bottom <= innerHeight && b.height >= 44, sw: document.documentElement.scrollWidth, vw: innerWidth }; });
  await shot('welcome3');
  A(c.all && !c.run && c.flags === 10 && c.fit && c.btnIn && c.sw <= c.vw, 'a tap shows the rest at once; ten flags, everything fits without scrolling ' + JSON.stringify({ all: c.all, flags: c.flags, fit: c.fit, btnIn: c.btnIn }));
  A(/세 번째 판이 열렸다/.test(c.t) && /마을/.test(c.t) && /전투/.test(c.t) && /첫 화면/.test(c.t) && /모집권 30장/.test(c.t) && /전설 영웅 모집권 3장/.test(c.t) && /깃발을 든다/.test(c.t) && !bad(c.t), 'welcome text: 「' + c.t.slice(0, 120) + '」');
  await page.click('[data-w3go="1"]'); await sleep(1500);
  c = await ev(() => ({ run: !!DS.G.running, w3: !!document.querySelector('.w3'), notes: !!document.querySelector('.ov .notes, .ov.notes'), pm: (DS.G.save.pmail || []).map(function (m) { return m.id; }).join(), meta: DS.Save.meta(), ver: DS.VERSION }));
  A(c.run && !c.w3 && c.pm === 'v3open,parody5110,doom5120' && c.meta.seenVer === c.ver, '「깃발을 든다」 goes on into the game; the gift mail is waiting ' + JSON.stringify(c));

  // ── 맞이 선물: 영웅 모집권 30장 + 전설 영웅 모집권 3장 ──
  await L.closeAll(page);
  c = await ev(() => ({ tk: DS.G.save.tickets || 0, ltk: DS.G.save.ltk || 0 }));
  await ev(() => { DS.G.quiet = false; DS.ui.closeAll(); DS.showGiftMail(null); }); await sleep(900); await shot('gift_mail');
  const txt = await ev(() => { var o = document.querySelector('.ov.gmov'); return o ? o.innerText.replace(/\s+/g, ' ') : ''; });
  await ev(() => document.querySelector('.ov.gmov [data-gmtake]').click()); await sleep(400);
  const c2 = await ev(() => ({ tk: DS.G.save.tickets || 0, ltk: DS.G.save.ltk || 0, btn: document.querySelector('.ov.gmov [data-gmtake]').textContent, got: (DS.G.save.gotMail || []).indexOf('v3open') >= 0, pm: (DS.G.save.pmail || []).some(function (m) { return m.id !== 'parody5110' && m.id !== 'doom5120'; }) }));      // 5.11.0: 패러디 영웅 우편은 따로 남아 있다
  A(/3판 맞이 선물/.test(txt) && /×30/.test(txt) && /×3/.test(txt) && !bad(txt) && c2.tk === c.tk + 30 && c2.ltk === c.ltk + 3 && c2.got && !c2.pm && /30장/.test(c2.btn) && /3장/.test(c2.btn), 'the welcome gift gives 30 tickets and 3 legend tickets once (' + c.tk + ' → ' + c2.tk + ', ' + c.ltk + ' → ' + c2.ltk + '): 「' + c2.btn + '」');
  await ev(() => { var s = DS.G.save; if (s.pmail) { (s.gotMail = s.gotMail || []).push('parody5110', 'doom5120'); delete s.pmail; } DS.ui.closeAll(); DS.ui.persist(); });      // 5.11.0: 이어서 뜨는 패러디 영웅 우편은 이 시험의 일이 아니다
  await sleep(1500); await L.closeAll(page);
  c = await ev(() => { var t = JSON.parse(localStorage.getItem(DS.Save.KEY)); t.pmail = [{ id: 'v3open', tk: 9999, ltk: 9999 }]; t.gotMail = (t.gotMail || []).filter(function (x) { return x !== 'v3open'; }); t.tickets = 0; t.ltk = 0; var s = DS.Save.read(JSON.stringify(t)); DS.giftTake(s, 'v3open'); var again = DS.giftMail(s); return { tk: s.tickets, ltk: s.ltk, again: again }; });
  A(c.tk === 30 && c.ltk === 3 && !c.again, 'a forged amount still pays the code amount, never twice ' + JSON.stringify(c));

  // ── 그 뒤의 첫 화면: 맞이 표시가 사라지고, 다시 이어 해도 맞이는 없다 ──
  await ev(() => { DS.ui.persist(); DS.ui.closeAll(); DS.G.running = false; DS.G.save = null; DS.titleShow(); }); await sleep(400);
  c = await ev(() => ({ nw: !!document.querySelector('#btnCont .tc-new'), tin: document.querySelector('#s-title').classList.contains('tin') }));
  await page.click('#btnCont'); await sleep(900);
  const c3 = await ev(() => ({ run: !!DS.G.running, w3: !!document.querySelector('.w3') }));
  A(!c.nw && !c.tin && c3.run && !c3.w3, 'afterwards continue goes straight in (no second welcome)');

  // ── 가로 화면 ──
  await page.setViewportSize({ width: 844, height: 390 }); await sleep(600);
  await ev(() => { DS.G.quiet = true; DS.ui.closeAll(); DS.enterZone('haemil'); }); await sleep(1500); await L.closeAll(page); await sleep(900);
  c = await ev(() => { var b = document.querySelector('#bot'), tw = [].slice.call(document.querySelectorAll('#acts .arow.tw .twt')), go = document.querySelector('#bGo'), r = go.getBoundingClientRect(); return { town: b.classList.contains('town'), n: tw.length, minW: Math.min.apply(null, tw.map(function (t) { return t.getBoundingClientRect().width; })), minH: Math.min.apply(null, tw.map(function (t) { return t.getBoundingClientRect().height; })), go: !go.hidden, goIn: r.right <= innerWidth && r.bottom <= innerHeight, sw: document.documentElement.scrollWidth, vw: innerWidth, sh: document.documentElement.scrollHeight, vh: innerHeight }; });
  await shot('town_dock_land');
  A(c.town && c.n === 6 && c.minW >= 56 && c.minH >= 40 && c.go && c.goIn && c.sw <= c.vw, 'landscape town dock: six tiles and 「출전」 fit ' + JSON.stringify(c));
  await ev(() => { var s = DS.G.save; s.gotMail = (s.gotMail || []).filter(function (x) { return x !== 'v3open'; }); s.pmail = [{ id: 'v3open', t: '', b: '', tk: 30, ltk: 3 }]; DS.Save.setMeta({ seenVer: '3.0.0', w3: 0, w4: 1 }); DS.ui.persist(); DS.ui.closeAll(); DS.G.running = false; DS.G.save = null; DS.titleShow(); }); await sleep(500);
  await page.click('#btnCont'); await sleep(400); await page.mouse.click(420, 120); await sleep(300);
  c = await ev(() => { var w = document.querySelector('.ov .w3'); if (!w) return null; var b = w.querySelector('[data-w3go="1"]').getBoundingClientRect(); return { fit: w.scrollHeight <= w.clientHeight + 1, gift: !!w.querySelector('.w3-gift'), btnIn: b.bottom <= innerHeight && b.top >= 0, sw: document.documentElement.scrollWidth, vw: innerWidth }; });
  await shot('welcome3_land');
  A(c && c.fit && c.gift && c.btnIn && c.sw <= c.vw, 'landscape welcome (with the gift line) fits without scrolling ' + JSON.stringify(c));
  console.log('PASS');
};
