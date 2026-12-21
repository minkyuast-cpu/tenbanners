// 2.21.0 시험: 모집 등급 확률 (일반 30 · 고급 30 · 영웅 20 · 전설 20, 희귀 없음 · 전설 가운데 1/4 은 위인 = 5%) · 위인 모집권 (우편 선물 · 영웅관 단추 · 가방 줄)
//   H=844 OUT=<폴더> node tools/shot.js tools/t_gacha221.js
'use strict';
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  await L.newGame(page, { cls: 'inf', name: '뽑기' });
  await L.edit(page, function () { ['tele', 'combat', 'taunt', 'mdead', 'idle', 'stance', 'shade', 'trio'].forEach(function (k) { s.seen[k] = 1; }); s.opt.cine = 'off'; });
  // ── 확률표 ──
  let c = await ev(() => ({ p: [1, 2, 3, 4, 5].map(function (g) { return DS.GRADES[g].p; }), wi: DS.WI_P.rate }));
  A(c.p.join() === '30,30,0,20,20' && c.wi === 5, 'grade table 30 / 30 / 0 / 20 / 20 and 위인 5% ' + JSON.stringify(c));
  // 굴림 하나만 (희귀가 나오지 않는다 · 위인 몫을 뺀 전설은 15/95)
  c = await ev(() => {
    var n = 200000, cnt = [0, 0, 0, 0, 0, 0], cut = [0, 0, 0, 0, 0, 0], i;
    for (i = 0; i < n; i++) cnt[DS.gradeRoll(Math.random)]++;
    for (i = 0; i < n; i++) cut[DS.gradeRoll(Math.random, 5)]++;
    return { cnt: cnt.map(function (x) { return +(100 * x / n).toFixed(2); }), cut: cut.map(function (x) { return +(100 * x / n).toFixed(2); }) };
  });
  const near = (a, b, d) => Math.abs(a - b) <= d;
  A(c.cnt[3] === 0 && near(c.cnt[1], 30, 0.8) && near(c.cnt[2], 30, 0.8) && near(c.cnt[4], 20, 0.8) && near(c.cnt[5], 20, 0.8), 'plain roll: no 희귀, 30 / 30 / 20 / 20 ' + JSON.stringify(c.cnt));
  A(c.cut[3] === 0 && near(c.cut[5], 100 * 15 / 95, 0.8) && near(c.cut[1], 100 * 30 / 95, 0.8), 'with the 위인 share taken out, 전설 is 15/95 of the rest ' + JSON.stringify(c.cut));
  // 실제 모집 (빈 판 여럿): 위인 ≈ 5% · 위인까지 친 전설 ≈ 20% · 희귀 0
  c = await ev(() => {
    var n = 0, g = [0, 0, 0, 0, 0, 0], wi = 0;
    for (var k = 0; k < 80; k++) {
      var s = DS.newSave('굴림' + k, 'inf'); s.gold = 1e9; s.eg = s.eg || {}; s.eg.seed = 3000 + k * 7919; s.wi = { p: 0, t: 0, s: 0 }; s.pity = 0;
      for (var i = 0; i < 40; i++) { var r = DS.recruitHero(s); if (!r) break; n++; g[r.g]++; if (r.wi) wi++; s.wi.p = 0; s.pity = 0; }
    }
    return { n: n, g: g.map(function (x) { return +(100 * x / n).toFixed(1); }), wi: +(100 * wi / n).toFixed(2) };
  });
  A(c.n >= 2000 && c.g[3] === 0 && near(c.wi, 5, 1.8) && near(c.g[5], 20, 3) && near(c.g[1], 30, 3) && near(c.g[2], 30, 3) && near(c.g[4], 20, 3), 'real pulls: 위인 ≈ 5%, 전설 (위인 포함) ≈ 20%, no 희귀 ' + JSON.stringify(c));
  // 영웅관의 확률 줄
  await ev(() => { DS.ui.closeAll(); DS.G.quiet = true; DS.openShop('merc'); }); await sleep(500);
  await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(), b = o && o.querySelector('[data-pfold="rates"]'); if (b) b.click(); }); await sleep(400);
  c = await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(), r = o && o.querySelector('.rates'), w = o && o.querySelector('.rwi'); return { r: r ? r.innerText.replace(/\s+/g, ' ') : '', w: w ? w.innerText : '' }; });
  await shot('rates');
  A(!/희귀/.test(c.r) && (c.r.match(/%/g) || []).length === 4 && /20%/.test(c.r) && /30%/.test(c.r) && /위인은 5%다/.test(c.w), 'the rates line shows four grades and the 위인 share 「' + c.r + ' / ' + c.w + '」');
  // ── 위인 모집권 우편: 옛 저장에도 · 새 판에도 · 받기를 눌러야 · 위조한 수는 코드의 값 ──
  c = await ev(() => {
    var f = DS.newSave('새판', 'inf'); DS.giftFresh(f); var fresh = (f.pmail || []).some(function (m) { return m.id === 'wi2210' && m.wtk === 1; });
    var o = DS.newSave('옛판', 'inf'); o.ver = '2.20.0'; o.gotMail = ['thanks273', 'ttuk274', 'gold2123', 'leg2140', 'v3open', 'v4open']; DS.giftMail(o); var old = (o.pmail || []).map(function (m) { return m.id; }).join();
    var before = o.wtk || 0; o.pmail[0].wtk = 999; DS.giftTake(o, 'wi2210'); var again = DS.giftMail(o);
    return { fresh: fresh, old: old, before: before, after: o.wtk, again: again, got: o.gotMail.indexOf('wi2210') >= 0 };
  });
  A(c.fresh && c.old === 'wi2210,parody5110,doom5120' && c.before === 0 && c.after === 1 && !c.again && c.got, 'the 위인 모집권 mail reaches new and old saves, gives exactly 1 on 받기 (forged count ignored), never twice ' + JSON.stringify(c));
  // 우편 창 (화면)
  await L.edit(page, function () { s.pmail = [{ id: 'wi2210', t: '', b: '', wtk: 1 }]; s.gotMail = (s.gotMail || []).filter(function (x) { return x !== 'wi2210'; }); delete s.wtk; });
  await ev(() => { DS.ui.closeAll(); DS.G.quiet = false; DS.showGiftMail(null); }); await sleep(900);
  c = await ev(() => { var o = document.querySelector('.ov.gmov'); return o ? o.innerText.replace(/\s+/g, ' ') : ''; });
  await shot('wi_mail');
  A(/위인 모집권/.test(c) && /×1/.test(c) && !/—|위력/.test(c), 'the mail window shows 위인 모집권 ×1 「' + c.slice(0, 120) + '」');
  await ev(() => document.querySelector('.ov.gmov [data-gmtake]').click()); await sleep(1200);
  c = await ev(() => ({ wtk: DS.G.save.wtk || 0, st: (JSON.parse(localStorage.getItem(DS.Save.KEY)) || {}).wtk || 0 }));
  A(c.wtk === 1 && c.st === 1, '받기 gives 1 위인 모집권 and it is saved ' + JSON.stringify(c));
  // 가방 줄
  await ev(() => { DS.ui.closeAll(); DS.G.quiet = true; }); await sleep(300);
  c = await ev(() => { DS.ui.openMenu ? DS.ui.openMenu('bag') : null; var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(); return o ? o.innerText.replace(/\s+/g, ' ') : ''; });
  if (c) A(/위인 모집권/.test(c), 'the bag lists the 위인 모집권');
  // ── 영웅관 단추: 위인이 꼭 온다 · 두 천장 · 골드 · 모집권은 그대로 ──
  await ev(() => { DS.ui.closeAll(); DS.G.quiet = true; DS.openShop('merc'); }); await sleep(500);
  c = await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(), b = o && o.querySelector('[data-pull="wi"]'), r = o && o.querySelector('.gtk.wtk'); return { btn: b ? b.innerText.replace(/\s+/g, ' ') : '', dis: b ? b.disabled : null, row: r ? r.innerText.replace(/\s+/g, ' ') : '' }; });
  await shot('wi_hall');
  A(/모집/.test(c.btn) && /1장 → 0장/.test(c.btn) && c.dis === false && /위인 모집권/.test(c.row) && /위인이 꼭 온다/.test(c.row), 'hero hall shows the 위인 ticket row and button 「' + c.btn + '」');
  c = await ev(async () => {
    var s = DS.G.save; s.wi = s.wi || {}; s.wi.p = 37; s.pity = 7; var g0 = s.gold, t0 = s.tickets || 0, h0 = (s.wi.h || []).length;
    var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(); o.querySelector('[data-pull="wi"]').click(); await new Promise(function (r) { setTimeout(r, 700); });
    var h = (s.wi.h || [])[(s.wi.h || []).length - 1];
    return { got: (s.wi.h || []).length === h0 + 1, k: h && h.k, wtk: s.wtk || 0, wp: s.wi.p, pity: s.pity, gold: s.gold === g0, tk: (s.tickets || 0) === t0 };
  });
  await sleep(1500); await shot('wi_pull');
  A(c.got && c.k !== 'dup' && c.wtk === 0 && c.wp === 37 && c.pity === 7 && c.gold && c.tk, 'the 위인 ticket brings a 위인 (not a wasted duplicate), and leaves both pity counts, gold and plain tickets alone ' + JSON.stringify(c));
  // 이미 각성한 위인은 고르지 않는다: 모두 각성했으면 단추가 잠긴다
  c = await ev(() => {
    var s = DS.G.save, P = DS.wiPool(s), saved = DS.wiPool;
    DS.wiPool = function () { return P.filter(function (r) { return r.L; }).map(function (r) { return { w: r.w, L: { who: { wa: 1 } } }; }); };
    s.wtk = 1; DS.ui.closeAll(); DS.openShop('merc');
    var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(), b = o && o.querySelector('[data-pull="wi"]'), r = { dis: b ? b.disabled : null, t: b ? b.innerText.replace(/\s+/g, ' ') : '' };
    DS.wiPool = saved; delete s.wtk; return r;
  });
  A(c.dis === true && /올 위인이 없다/.test(c.t), 'when every 위인 that could come is already awakened, the button is locked 「' + c.t + '」');
  // 옛 저장: wtk 가 망가져 있으면 버린다
  c = await ev(() => { var t = JSON.parse(localStorage.getItem(DS.Save.KEY)); t.wtk = 'x'; var a = DS.Save.read(JSON.stringify(t)); t.wtk = 5000; var b = DS.Save.read(JSON.stringify(t)); return { a: a.wtk, b: b.wtk }; });
  A(c.a == null && c.b === 99, 'a broken 위인 ticket count is dropped and a huge one is capped ' + JSON.stringify(c));
};
