// 4.2.0 저장 지키기: 남이 준 저장의 문장(svg)은 그림만 통과 · 더 새 판이 쓴 저장은 덮지 않는다
//   · 다른 창이 저장을 바꾸면 이 창은 저장을 멈춘다 · 별과 「판의 선택지」는 이긴 그 자리에서 저장에 남는다 · 갱도 체력 되돌리기도 0~1 로 다듬는다
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  await sleep(600);
  await L.newGame(page, '시험', 'inf');
  await ev(() => { DS.G.quiet = true; DS.ui.closeAll(); }); await sleep(600);
  for (let i = 0; i < 5; i++) { await L.closeAll(page); await sleep(150); }

  // ── ① 문장 거르기 ──
  let c = await ev(() => {
    var f = DS.cineOkSvg, bad = {
      spaced: '<svg onload ="window.__x=1" viewBox="0 0 1 1"></svg>',
      img: '<svg viewBox="0 0 9 9"><foreignObject width="9" height="9"><img src="x" onerror ="window.__x=1"></foreignObject></svg>',
      script: '<svg><script>window.__x=1</scr' + 'ipt></svg>', link: '<svg><a href="javascript:window.__x=1"><rect width="9" height="9"/></a></svg>',
      use: '<svg><use href="data:image/svg+xml,x"/></svg>', anim: '<svg><animate attributeName="x" onbegin="window.__x=1"/></svg>',
      style: '<svg><rect style="background:url(https://example.com/x)"/></svg>', url: '<svg><rect fill="url(https://example.com/x)"/></svg>',
      ent: '<svg><rect fill="&#106;avascript:1"/></svg>', lpar: '<svg><rect fill="url&lpar;https://example.com/x)" width="9" height="9"/></svg>', cls: '<svg class="ov modal" viewBox="0 0 9 9"><rect width="9" height="9"/></svg>', cls2: '<svg class="crest ov"><rect/></svg>', nul: '<svg><g\u0000script>1</g\u0000script></svg>', notsvg: '<div>hi</div>', big: '<svg>' + new Array(7000).join('a') + '</svg>'
    }, out = { pass: [], real: 0, realBad: 0 };
    Object.keys(bad).forEach(function (k) { if (f(bad[k])) out.pass.push(k); });
    Object.keys(DS.CLASSES).forEach(function (cl) { var x; try { x = DS.houseCrest(cl, 52); } catch (e) { return; } if (typeof x === 'string' && x) { out.real++; if (f(x) !== x) out.realBad++; } });
    [1, 2, 3, 4].forEach(function (fr) { ['inf', 'bm'].forEach(function (cl) { var x; try { x = DS.houseCrest(cl, 52, { frame: fr, lord: 1, title: '시험 가문' }); } catch (e) { return; } if (typeof x === 'string' && x) { out.real++; if (f(x) !== x) out.realBad++; } }); });      // 4.3.0: 테두리 · 맹주 표시가 붙은 문장도
    out.okUrl = f('<svg viewBox="0 0 9 9"><defs><linearGradient id="g"><stop offset="0"/></linearGradient></defs><rect fill="url(#g)" width="9" height="9"/></svg>') !== '';
    return out;
  });
  A(c.pass.length === 0, 'no hostile crest passes the filter (' + c.pass.join() + ')');
  A(c.real > 20 && c.realBad === 0 && c.okUrl, 'every real crest still passes (' + c.real + ' checked, ' + c.realBad + ' rejected)');

  // ── ② 더 새 판이 쓴 저장은 덮지 않는다 (저장 번호가 같아도) ──
  c = await ev(() => {
    var K = DS.Save.KEY, raw0 = localStorage.getItem(K), o = JSON.parse(raw0); o.need = '99.0.0'; o.gold = 424242;
    var raw1 = JSON.stringify(o); localStorage.setItem(K, raw1);
    var ok = DS.Save.store(DS.G.save), why = DS.Save.why, kept = localStorage.getItem(K) === raw1;
    localStorage.setItem(K, raw0);
    var ok2 = DS.Save.store(DS.G.save), why2 = DS.Save.why;
    return { ok: ok, why: why, kept: kept, ok2: ok2, why2: why2 };
  });
  A(c.ok === false && c.why === 'newer' && c.kept, 'a save written by a newer build is not overwritten (' + JSON.stringify(c) + ')');
  A(c.ok2 === true && !c.why2, 'ordinary saving still works afterwards');

  // ── ③ 별: 이긴 자리에서 적고, 결과 창은 다시 주지 않는다 ──
  c = await ev(() => {
    var s = DS.G.save, sc = DS.scn(1), t0 = s.tickets, g0 = s.gold, out = {};
    DS.G.lineageQ = []; DS.G.lost = [];
    out.n = DS.resultStars();
    DS.G.lost = [{ id: 1 }]; out.n2 = DS.resultStars(); DS.G.lost = [];
    var o = {}; var r = DS.starsAtWin(sc, o);
    out.put = !!r && o.star === r && DS.starsOf(s, 1) === 3;
    out.again = DS.starsAtWin(sc, o) === null;
    out.pit = DS.starsAtWin({ id: 1, pit: 3 }, {}) === null;
    out.same = s.tickets === t0 && s.gold === g0;      // 별 3개로는 아직 선물이 없다
    return out;
  });
  A(c.n === 3 && c.n2 === 2, 'the star count is the same rule as the result window (' + c.n + ', ' + c.n2 + ')');
  A(c.put && c.again && c.pit && c.same, 'stars are written at the moment of victory, once (' + JSON.stringify(c) + ')');

  // ── ④ 판의 선택지: 고르기 전에 닫았던 판은 다시 묻는다 ──
  c = await ev(() => {
    var s = DS.G.save, n = DS.CHOICE_IDS[0], sc = DS.scn(n), out = { n: n };
    delete s.chPend; if (s.chs) delete s.chs[n];
    out.plain = DS.chDue(s, sc, { first: false });
    s.chPend = { n: n, k: DS.cycKey ? DS.cycKey(s) : 'g1r0' };
    out.pend = DS.chDue(s, sc, { first: false });
    s.chPend = { n: n, k: 'g9r9' }; out.otherGen = DS.chDue(s, sc, { first: false });
    s.chPend = { n: n, k: DS.cycKey ? DS.cycKey(s) : 'g1r0' };
    DS.chSet(s, n, 'a', sc); out.cleared = s.chPend === undefined; out.after = DS.chDue(s, sc, { first: true });
    return out;
  });
  A(c.plain === 0 && c.pend === c.n && c.otherGen === 0, 'a pending choice is offered again, only in its own generation (' + JSON.stringify(c) + ')');
  A(c.cleared && c.after === 0, 'choosing clears the pending mark and the choice is not offered twice');

  // ── ④-b (4.3.0) 저장 글 안의 첫 need 가 옛 것이어도, 맨 바깥 need 가 더 새 판이면 덮지 않는다 ──
  c = await ev(() => {
    var K = DS.Save.KEY, raw0 = localStorage.getItem(K), o = JSON.parse(raw0), n = {}, out = {};
    Object.keys(o).forEach(function (k, i) { if (k === 'need') return; n[k] = o[k]; if (i === 0) n.aa = { need: '1.0.0' }; });
    n.need = '99.0.0'; n.gold = 515151; var theirs = JSON.stringify(n);
    out.firstOld = /"need":"1\.0\.0"/.test(theirs) && theirs.indexOf('"need":"1.0.0"') < theirs.indexOf('"need":"99.0.0"') && /^\{"v":/.test(theirs);
    localStorage.setItem(K, theirs);
    out.ok = DS.Save.store(DS.G.save); out.why = DS.Save.why; out.kept = localStorage.getItem(K) === theirs;
    localStorage.setItem(K, raw0); out.back = DS.Save.store(DS.G.save);
    return out;
  });
  A(c.firstOld && c.ok === false && c.why === 'newer' && c.kept && c.back !== false, 'a newer top-level need is honoured even when an older nested one comes first (' + JSON.stringify(c) + ')');

  // ── ④-c (4.3.0) 「이 게임은 이 창이 한다」: 다른 창이 게임을 시작하면 이 창이 멈춘다. 저장소 비우기는 남의 저장이 아니다 ──
  c = await ev(() => {
    var out = {}, mine = localStorage.getItem('tenbanners_own');
    out.claimed = !!mine && /^[a-z0-9]+:\d+$/.test(mine);
    out.self = DS.tabStale({ key: 'tenbanners_own', newValue: mine, oldValue: null });
    out.cleared = DS.tabStale({ key: null, newValue: null, oldValue: null });
    out.calm = !DS.G.saveStale && !document.querySelector('.tabstale');
    out.hit = DS.tabStale({ key: 'tenbanners_own', newValue: 'zzother:' + Date.now(), oldValue: mine });
    out.stale = !!DS.G.saveStale; var el = document.querySelector('.tabstale'); out.ov = !!el; out.z = el ? getComputedStyle(el).zIndex : '';
    out.t0 = DS.G.save.time || 0;
    return out;
  });
  await sleep(700);
  const t1 = await ev(() => { var o = { t: DS.G.save.time || 0 }; DS.openBag && 0; var all = document.querySelectorAll('.ov'); o.top = all.length ? all[all.length - 1].classList.contains('tabstale') : false; DS.G.saveStale = false; var el = document.querySelector('.tabstale'); if (el) el.remove(); return o; });
  A(c.claimed && c.self === false && c.cleared === false && c.calm, 'starting the game claims it for this window; own claim and a cleared storage do not stop it (' + JSON.stringify(c) + ')');
  A(c.hit && c.stale && c.ov && c.z === '95', 'another window starting the game stops this one, with the notice above every other window (' + JSON.stringify(c) + ')');
  A(t1.t === c.t0 && t1.top, 'a stopped window does not keep playing behind the notice (' + c.t0 + ' -> ' + t1.t + ')');
  await sleep(300);

  // ── ⑤ 다른 창이 저장을 바꿨다: 이 창은 저장을 멈추고 새로 고침만 남긴다 ──
  c = await ev(() => {
    var K = DS.Save.KEY, out = {};
    out.other = DS.tabStale({ key: 'something_else', newValue: '1', oldValue: '0' });
    out.same = DS.tabStale({ key: K, newValue: 'x', oldValue: 'x' });
    out.before = !!DS.G.saveStale;
    var raw = localStorage.getItem(K), o = JSON.parse(raw); o.gold = 777777; var theirs = JSON.stringify(o);
    localStorage.setItem(K, theirs);
    out.hit = DS.tabStale({ key: K, newValue: theirs, oldValue: raw });
    out.stale = !!DS.G.saveStale; out.ov = !!document.querySelector('.tabstale');
    DS.G.save.gold = 5; DS.ui.persist();
    out.kept = localStorage.getItem(K) === theirs;
    DS.ui.closeAll(); out.still = !!document.querySelector('.tabstale');
    return out;
  });
  A(c.other === false && c.same === false && !c.before, 'unrelated storage changes are ignored');
  A(c.hit && c.stale && c.ov && c.still, 'the other window\'s save stops this window (' + JSON.stringify(c) + ')');
  A(c.kept, 'this window no longer writes over the other window\'s save');
  await shot('save420-tabstale');
  const fit = await ev(() => { var b = document.querySelector('.tabstale .result'), r = b && b.getBoundingClientRect(); return r ? { w: Math.round(r.width), in: r.left >= 0 && r.right <= innerWidth + 1, sw: b.scrollWidth <= b.clientWidth + 1 } : null; });
  A(fit && fit.in && fit.sw, 'the notice fits the screen (' + JSON.stringify(fit) + ')');

  // ── ⑥ 갱도 체력 되돌리기: 엉뚱한 값도 0~1 로 다듬어진다 (다시 열어 본다) ──
  await ev(() => {
    var K = DS.Save.KEY, o = JSON.parse(localStorage.getItem(K)), pv = { c: {}, m: {}, ps: 44 };
    pv.c[o.hero] = [9, -3]; o.pitVit = pv; o.gold = 1234; delete o.need;
    DS.G.saveStale = false; DS.G.save = null;      // 이 창은 더 쓰지 않는다
    localStorage.setItem(K, JSON.stringify(o));
  });
  await page.reload(); await page.waitForSelector('#btnCont', { timeout: 20000 });
  await page.click('#btnCont'); await sleep(1200);
  c = await ev(() => { var s = DS.G.save, h = s && s.chars[s.hero]; return s ? { hp: h.hp, mp: h.mp, ps: h.ps ? h.ps.hp : null, pv: s.pitVit === undefined, gold: s.gold } : null; });
  A(c && c.gold === 1234 && c.pv, 'the reloaded save is the edited one and the pit snapshot is used up (' + JSON.stringify(c) + ')');
  A(c.hp > 0 && c.hp <= 1 && c.mp >= 0 && c.mp <= 1 && (c.ps == null || (c.ps >= 0 && c.ps <= 1)), 'restored vitals are clamped to 0..1 (' + JSON.stringify(c) + ')');
};
