// 2.15.0 시험: 장면 그림 — 타이틀 밤 풍경(화면 전체 · 기기 해상도 · 10fps · 가려지면 멈춘다) · 도입의 밤 언덕 · 시나리오 카드(싸움이 움직이기 전에 걷힌다) · 사건 연출의 배경 · 빛살 · 먼지
//   픽셀 그림 모드는 예전 그림 그대로, 움직임 줄이기면 멈춘 그림.
//   H=844 OUT=<폴더> node tools/shot.js tools/t_gfx4.js
'use strict';
module.exports = async function (page, shot, L, X) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  const inked = (sel) => ev((sel) => { var c = document.querySelector(sel); if (!c || c.width < 8) return 0; var d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, seen = {}, n = 0; for (var i = 0; i < d.length; i += 4 * 97) { var k = (d[i] >> 3) + ',' + (d[i + 1] >> 3) + ',' + (d[i + 2] >> 3) + ',' + (d[i + 3] > 8 ? 1 : 0); if (!seen[k]) { seen[k] = 1; n++; } } return n; }, sel);
  // ── ① 타이틀: 화면 전체가 밤 풍경 ──
  await ev(() => { try { localStorage.clear(); } catch (e) {} });
  await page.reload(); await page.waitForSelector('#btnNew', { timeout: 30000 }); await sleep(2700);      // 3.1.0: 첫 화면 연출(2.3초)이 끝난 뒤에 본다
  let t = await ev(() => { var h = document.querySelector('#s-title'), c = h.querySelector('.tsc-cv'), a = h._tsc, S = a && a.scene(), r = c && c.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
    function hit(id) { var e = document.querySelector(id); if (!e) return null; var q = e.getBoundingClientRect(), top = document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2); return { in: q.top >= 0 && q.bottom <= innerHeight + 1 && q.left >= 0 && q.right <= innerWidth + 1, top: !!top && (top === e || e.contains(top)) }; }
    return { tsc: h.classList.contains('tsc'), cw: c ? c.width : 0, ch: c ? c.height : 0, w: r ? Math.round(r.width) : 0, h: r ? Math.round(r.height) : 0, hw: h.clientWidth, hh: h.clientHeight, dpr: dpr, slots: S ? S.slots.length : 0, on: a ? a.on() : null, old: getComputedStyle(h.querySelector('.title-art canvas')).display,
      nw: hit('#btnNew'), nt: hit('#btnNotes'), ver: (document.querySelector('.tver') || {}).textContent || '', logo: !!document.querySelector('#s-title .logo, #s-title h1') }; });
  A(t.tsc && t.cw > 0 && t.slots === 10, 'title: the whole page is one night scene with ten banners ' + JSON.stringify([t.cw, t.ch, t.slots]));
  A(t.w === t.hw && Math.abs(t.h - t.hh) <= 1 && Math.abs(t.cw - t.w * t.dpr) <= 1 && Math.abs(t.ch - t.h * t.dpr) <= 1, 'title: drawn at page size x device pixel ratio (' + t.cw + 'x' + t.ch + ' for ' + t.w + 'x' + t.h + ' @' + t.dpr + ')');
  A(t.old === 'none', 'title: the old 16px strip is not shown beside the new scene');
  A(t.nw && t.nw.in && t.nw.top && t.nt && t.nt.top && /v\d+\.\d+/.test(t.ver), 'title: 새로 시작, 공지사항 and the version stay on screen and on top ' + JSON.stringify([t.nw, t.nt, t.ver]));
  A(await inked('#s-title .tsc-cv') > 40, 'title: the scene really has a picture in it');
  let f0 = await ev(() => document.querySelector('#s-title')._tsc.frames()); await sleep(1500);
  let f1 = await ev(() => document.querySelector('#s-title')._tsc.frames());
  A(t.on && f1 - f0 >= 4 && f1 - f0 <= 17, 'title: only banners and fog move, at about ten frames a second (' + (f1 - f0) + ' frames in 1.5s)');
  await shot('title');
  // 픽셀 그림 모드: 예전 띠 그림 그대로
  let px = await ev(() => { DS.setArt('pixel'); var h = document.querySelector('#s-title'), cv = h.querySelector('.title-art canvas'), old = h._tsc; DS.titleArt(cv); var r = { tsc: h.classList.contains('tsc'), hook: !!h._tsc, oldOn: old.on(), disp: getComputedStyle(cv).display, w: cv.width };
    DS.setArt('new'); var w = h.querySelector('.tsc-bg'); if (w) w.remove(); DS.titleArt(cv); r.back = h.classList.contains('tsc') && h.querySelectorAll('.tsc-bg').length === 1; return r; });
  A(!px.tsc && !px.hook && !px.oldOn && px.disp !== 'none' && px.w > 0, 'pixel art mode: the title falls back to the old strip and the scene loop is stopped ' + JSON.stringify(px));
  A(px.back, 'back in the new art mode the scene is rebuilt (one canvas)');
  // 움직임 줄이기: 멈춘 그림 한 장
  let cm = await ev(async () => { var h = document.querySelector('#s-title'), cv = h.querySelector('.title-art canvas'), was = DS.gfxOpt && DS.gfxOpt.calm; DS.gfxOpt = DS.gfxOpt || {}; DS.gfxOpt.calm = true; h.querySelectorAll('.tsc-bg').forEach(function (w) { w.remove(); }); DS.titleArt(cv); await new Promise(function (r) { setTimeout(r, 500); });
    var a = h._tsc, r = { on: a.on(), fr: a.frames(), S: !!a.scene() }; DS.gfxOpt.calm = was; h.querySelectorAll('.tsc-bg').forEach(function (w) { w.remove(); }); DS.titleArt(cv); return r; });
  A(cm.S && !cm.on && cm.fr >= 1 && cm.fr <= 2, 'reduced motion: the title is one still frame, no loop ' + JSON.stringify(cm));
  // ── ② 도입: 같은 밤 언덕, 깃발이 내려간다 ──
  await page.click('#btnNew'); await page.waitForSelector('#goNew'); await page.evaluate(() => { DS.startDrawOff = true; });
  await page.click('[data-c="inf"]'); await page.click('#goNew');
  await sleep(900);
  let hid = await ev(() => { var h = document.querySelector('#s-title'), a = h._tsc; return { hidden: h.hidden, on: a ? a.on() : null, size: a ? a.size() : null, S: a ? !!a.scene() : null }; });
  A(hid.hidden && hid.on === false && hid.S === false && hid.size[0] === 1, 'title hidden: the loop is off and the baked picture is dropped ' + JSON.stringify(hid));
  let pr = null;
  for (let i = 0; i < 12 && !(pr && pr.beat === 'b' && pr.hd); i++) { await page.mouse.click(X.W / 2, X.H * 0.47); await sleep(900); pr = await ev(() => { var o = document.querySelector('.ov.story'), cv = o && o.querySelector('.stg-cv'), a = cv && cv._art; return { beat: o ? o.dataset.beat : '', hd: !!(a && a.hd), on: a ? a.on() : null, cls: cv ? cv.classList.contains('hd') : false, w: cv ? cv.width : 0, cw: cv ? Math.round(cv.getBoundingClientRect().width) : 0 }; }); }
  A(pr && pr.beat === 'b' && pr.hd && pr.cls && pr.w >= pr.cw && pr.cw > 200, 'prologue: the hill is the same scene kit at screen resolution ' + JSON.stringify(pr));
  A(await inked('.ov.story .stg-cv') > 40, 'prologue: the hill has a picture in it');
  await ev(() => { window.__pa = document.querySelector('.ov.story .stg-cv')._art; });
  await shot('prologue');
  let dn = -1;
  for (let i = 0; i < 12 && dn < 9; i++) { await page.mouse.click(X.W / 2, X.H * 0.47); await sleep(700); dn = await ev(() => window.__pa.down()); if (!(await ev(() => !!document.querySelector('.ov.story')))) break; }
  A(dn === 9, 'prologue: nine banners come down as before (' + dn + ')');
  await ev(() => { DS.G.quiet = true; }); await L.skipStory(page); await sleep(1100);
  let po = await ev(() => { var a = window.__pa, f = a.frames(); return new Promise(function (r) { setTimeout(function () { r({ on: a.on(), d: a.frames() - f }); }, 400); }); });
  A(!po.on && po.d === 0, 'prologue closed: its loop is stopped ' + JSON.stringify(po));
  // ── ③ 시나리오 카드 ──
  await L.edit(page, function () { ['tele', 'combat', 'taunt', 'mdead', 'idle', 'stance', 'shade', 'trio'].forEach(function (k) { s.seen[k] = 1; }); s.opt.cine = 'off'; });
  await L.closeAll(page);
  const all = await ev(() => { var bad = [], n = 0, foe = 0; (DS.SCENARIOS || []).forEach(function (s) { try { var a = DS.cardArt(s, 390, 128); if (!a || !a.querySelector('.sc-land')) bad.push(s.id); else { n++; if (a.querySelector('.sc-foe')) foe++; } } catch (e) { bad.push(s.id + ' ' + e.message); } }); return { bad: bad, n: n, foe: foe }; });
  A(all.n >= 30 && !all.bad.length && all.foe >= all.n * 0.8, 'every scenario gets a landscape strip and nearly all a foe shape ' + JSON.stringify(all));
  const card = async (id) => ev((id) => new Promise(function (res) {
    DS.G.quiet = true; DS.ui.closeAll(); DS.startScenario(DS.scn(id)); DS.G.sim.hunt = false;
    var b = document.getElementById('banner'), t0 = performance.now(), o = { seen: false, land: 0, foe: false, boss: false, title: '', sub: '', bars: 0, top: -1, bot: -1 };
    (function poll() {
      var now = performance.now(), sim = DS.G.sim;
      if (!o.seen && now - t0 > 90 && b.classList.contains('on') && b.children.length && (b.classList.contains('scard') || /시나리오/.test(b.textContent))) { o.seen = true; o.at = Math.round(now - t0); o.scard = b.classList.contains('scard'); o.boss = b.classList.contains('boss'); var l = b.querySelector('.sc-land'); o.land = l ? l.width : 0; o.foe = !!b.querySelector('.sc-foe'); o.bars = b.querySelectorAll('.sc-bar').length; o.title = (b.querySelector('b') || {}).textContent || ''; o.sub = (b.querySelector('span') || {}).textContent || ''; var r = b.getBoundingClientRect(); o.top = Math.round(r.top); o.bot = Math.round(r.bottom); }
      if (sim && sim.t > 0) { o.moveAt = Math.round(now - t0); o.onAtMove = b.classList.contains('on'); o.scardAtMove = b.classList.contains('scard'); o.kids = b.children.length; o.op = getComputedStyle(b).opacity; res(o); return; }
      if (now - t0 > 6000) { o.timeout = true; o.hold = DS.G.hold; o.ov = (document.querySelector('.ov, .cine') || {}).className || ''; res(o); return; }
      requestAnimationFrame(poll);
    })();
  }), id);
  let c5 = await card(5);
  A(c5.seen && c5.scard && c5.bars === 2 && c5.land > 0 && c5.foe && c5.boss && c5.at <= 400, 'scenario card: letterbox, landscape strip and the boss shape ' + JSON.stringify(c5));
  A(/5/.test(c5.title) && c5.sub.length > 2, 'scenario card: title and ribbon text as before (' + c5.title + ' / ' + c5.sub + ')');
  A(!c5.timeout && c5.onAtMove === false && c5.scardAtMove === false && c5.kids === 0 && +c5.op === 0, 'scenario card: fully gone and emptied when the fight starts to move (card at ' + c5.at + 'ms, fight at ' + c5.moveAt + 'ms)');
  await ev(() => { DS.G.quiet = true; DS.ui.closeAll(); DS.startScenario(DS.scn(22)); DS.G.sim.hunt = false; }); await sleep(420); await shot('card');
  await sleep(1500); await ev(() => { DS.G.quiet = true; DS.ui.closeAll(); DS.G.scn = null; DS.enterZone('haemil'); }); await sleep(1300); await L.closeAll(page);
  // 픽셀 그림 모드: 그림 없는 예전 띠, 그래도 싸움 전에 걷힌다
  await ev(() => DS.setArt('pixel'));
  const nul = await ev(() => ({ card: DS.cardArt(DS.scn(5)), back: DS.sceneBack('wed', 390, 236) }));
  A(nul.card === null && nul.back === null, 'pixel art mode: no card art and no event backdrop');
  let cp = await card(14);
  A(cp.seen && !cp.scard && cp.bars === 0 && cp.title.length > 0 && cp.onAtMove === false, 'pixel art mode: the plain banner as before, gone when the fight moves ' + JSON.stringify(cp));
  await ev(() => DS.setArt('new'));
  await ev(() => { DS.G.quiet = true; DS.ui.closeAll(); DS.G.scn = null; DS.enterZone('haemil'); }); await sleep(1300); await L.closeAll(page);
  await L.edit(page, function () { s.opt.cine = 'full'; });
  // ── ④ 사건 연출: 배경 띠 · 빛살 · 먼지 · 큰 초상 ──
  const backs = await ev(() => { var o = {}, bad = []; ['wed', 'succ', 'fuse', 'ascend', 'death', 'fallx', 'birth', 'adult', 'elder', 'open', 'reopen', 'rank', 'ticket', 'wake', 'handover', 'lapse', 'boss', 'pit'].forEach(function (k) { try { var c = DS.sceneBack(k, 390, 236); if (!c || !c.width) bad.push(k); else o[c.dataset.back] = 1; } catch (e) { bad.push(k + ' ' + e.message); } }); return { kinds: Object.keys(o).sort(), bad: bad, none: DS.sceneBack('nosuch', 390, 236) }; });
  A(!backs.bad.length && backs.kinds.join() === 'cave,church,field,home' && backs.none === null, 'every event kind has a backdrop (church, home, field, cave) ' + JSON.stringify(backs));
  const cine = (k, calm) => ev(async (a) => {
    var s = DS.G.save, U = DS.ui, cs = DS.charList(s), p = cs.slice(0, 2).map(function (c) { return U.charSpr(c, 4); }), was = DS.gfxOpt.calm;
    if (a[1]) { DS.gfxOpt.calm = true; document.documentElement.classList.add('calm'); }
    DS.cine({ k: a[0], title: a[0] === 'wed' ? '혼인' : '가주가 잠들다', sub: '시험 가문', por: a[0] === 'wed' ? [p[0], p[1]] : [p[0]] });
    await new Promise(function (r) { setTimeout(r, 1300); });
    var el = document.querySelector('.cine'), o = { has: !!el };
    if (el) { var bk = el.querySelector('.cbk'), fan = el.querySelector('.cfan'), mt = el.querySelector('.cmt'), cst = el.querySelector('.cst').getBoundingClientRect(), fr = fan.getBoundingClientRect(), bust = el.querySelector('.cfa canvas'), fa = el.querySelector('.cfa').getBoundingClientRect();
      o.calm = el.classList.contains('calm'); o.big = el.classList.contains('cbig'); o.bk = bk && bk.querySelector('canvas') ? bk.querySelector('canvas').dataset.back : ''; o.bkOp = +getComputedStyle(bk).opacity; o.fanAnim = getComputedStyle(fan).animationName; o.fanOp = +getComputedStyle(fan).opacity; o.motes = mt.children.length; o.mtDisp = getComputedStyle(mt).display;
      o.dy = Math.round(Math.abs((fr.top + fr.height / 2) - (cst.top + cst.height / 2))); o.fa = Math.round(fa.width); o.bust = bust ? Math.round(bust.getBoundingClientRect().width) : 0; o.tap = !!el.querySelector('.ctap'); o.rib = (el.querySelector('.crib') || {}).textContent || ''; o.hid = [bk, fan, mt].every(function (e) { return e.getAttribute('aria-hidden') === 'true' && getComputedStyle(e).pointerEvents === 'none'; }); }
    if (a[1]) { DS.gfxOpt.calm = was; if (DS.applyCalm) DS.applyCalm(); else document.documentElement.classList.remove('calm'); }
    return o; }, [k, calm]);
  let w = await cine('wed');
  A(w.has && w.bk === 'church' && w.bkOp > 0.3 && w.motes === 10 && w.mtDisp !== 'none' && /cnFanSpin/.test(w.fanAnim) && w.fanOp > 0.1 && w.hid, 'wedding: church backdrop, turning light fan and dust, none of them tappable ' + JSON.stringify(w));
  A(w.dy <= 6, 'the light fan sits behind the portraits (off by ' + w.dy + 'px)');
  A(w.big && w.fa >= 108 && w.bust >= 96 && w.bust <= w.fa && w.rib.indexOf('혼인') >= 0, 'bigger busts fill the frame, the ribbon text is unchanged ' + JSON.stringify([w.fa, w.bust, w.rib]));
  await shot('cine_wed');
  await ev(() => DS.cineSkip()); await sleep(600);
  A(!(await ev(() => !!document.querySelector('.cine'))), 'the event closes as before');
  let d = await cine('death', true);
  A(d.has && d.calm && d.bk === 'church' && d.mtDisp === 'none' && d.fanAnim === 'none' && d.bkOp > 0.3, 'reduced motion: backdrop stays, the fan is still and there is no dust ' + JSON.stringify(d));
  await ev(() => DS.cineSkip()); await sleep(600);
  await ev(() => DS.setArt('pixel'));
  let pw = await cine('wed');
  A(pw.has && pw.bk === '' && !pw.big && pw.fa < 100 && pw.rib.indexOf('혼인') >= 0, 'pixel art mode: the event plays without a backdrop and with the old portrait size ' + JSON.stringify(pw));
  await ev(() => { DS.cineSkip(); DS.setArt('new'); }); await sleep(500);
  // ── ⑤ 타이틀로 돌아오면 다시 돈다 (새로 고침 = 이어하기가 있는 타이틀) ──
  await ev(() => { DS.ui.persist(); try { sessionStorage.clear(); } catch (e) {} });
  const back = await ev(async () => { var h = document.querySelector('#s-title'), g = document.querySelector('#s-game'); if (!h._tsc) return { skip: true }; var a = h._tsc, was = [h.hidden, g.hidden]; g.hidden = true; h.hidden = false; await new Promise(function (r) { setTimeout(r, 700); }); var f = a.frames(); await new Promise(function (r) { setTimeout(r, 600); }); var o = { on: a.on(), d: a.frames() - f, size: a.size(), cont: !!document.querySelector('#btnNew') }; h.hidden = was[0]; g.hidden = was[1]; await new Promise(function (r) { setTimeout(r, 300); }); o.off = !a.on() && a.size()[0] === 1; return o; });
  A(back.skip || (back.on && back.d >= 2 && back.size[0] > 100 && back.off), 'title shown again: the scene is rebuilt and moves, hidden again: it stops ' + JSON.stringify(back));
};
