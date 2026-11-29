// 2.10.1 시험: 남은 해 알림 (노년 10 · 5 · 3 · 1 · 연출 · 초상의 남은 해) · 합일해도 수명이 늘지 않는다 · 막사 일괄 방출
//   H=844 OUT=<폴더> node tools/shot.js tools/t_life.js
'use strict';
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep, bad = t => /undefined|NaN|위력|—/.test(t);
  await L.newGame(page, '세월', 'inf');
  await L.edit(page, function () {
    DS.houseOpenN(s, 9); DS.mercTidy(s); if (DS.pSync) DS.pSync(s); s.opt.cine = 'full';
    for (var id = 1; id <= 20; id++) DS.applyClear(s, DS.scn(id)); s.crest = s.crest || 1;
  });
  await L.closeAll(page);

  // ── 남은 해 알림: 맹주 ──
  let r = await ev(() => {
    var s = DS.G.save, ch = s.chars[s.hero], a = DS.ageOf(s, ch), out = { a: a, st: [] };
    delete ch.eld; delete ch.eldW;
    var step = function (left) { ch.ls = a + left; var e = DS.ageCheck(s).filter(function (x) { return x.t === 'elder' && x.ch === ch.id; }); out.st.push(left + ':' + e.map(function (x) { return (x.again ? 'again' : 'first') + x.w + '/' + x.left; }).join(',')); return e; };
    step(12); step(10); step(10); step(7); step(5); step(4); step(3); step(2); step(1); step(1);
    return out;
  });
  console.log('HERO STEPS ' + r.st.join(' | '));
  A(r.st.join('|') === '12:|10:first10/10|10:|7:|5:again5/5|4:|3:again3/3|2:|1:again1/1|1:', 'the lord is warned once at 10 years left (old age), then at 5, 3 and 1, never twice for the same step');

  // ── 가주도 (가계도의 사람) · 초상의 남은 해 ──
  r = await ev(() => {
    var s = DS.G.save, ch = s.chars[s.hero], hs = DS.charList(s).filter(function (c) { return c.id !== s.hero && DS.bearer(s, c); }), b = DS.bearer(s, hs[0]), a = DS.ageOf(s, b);
    delete b.eld; delete b.eldW; b.ls = a + 7; var e = DS.ageCheck(s).filter(function (x) { return x.t === 'elder' && x.mid === b.id; });
    window.__eld = [{ t: 'elder', ch: ch.id, a: DS.linOf(s, ch).id, left: 1, w: 1, again: 1 }].concat(e);
    return { n: e.length, left: e[0] && e[0].left, hid: hs[0].id, bn: b.n };
  });
  A(r.n === 1 && r.left === 7, 'a house leader gets the same warning (7 years left)');
  await ev(() => { DS.G.quiet = true; DS.ui.closeAll(); DS.openMenu('party'); }); await sleep(700);
  let p = await ev((hid) => {
    var lord = document.querySelector('.hk.lord .hkag'), cell = document.querySelector('.hk[data-ch="' + hid + '"] .hkag');
    var tags = [].slice.call(document.querySelectorAll('.agk.old')).map(function (x) { return x.textContent; });
    return { lord: lord ? lord.textContent : '', lordHot: !!(lord && lord.classList.contains('hot')), cell: cell ? cell.textContent : '', cellHot: !!(cell && cell.classList.contains('hot')), tags: tags };
  }, r.hid);
  await shot('party_left');
  A(p.lord === '1년' && p.lordHot && p.cell === '7년' && !p.cellHot, 'house cards show the years left on the portrait (lord 「' + p.lord + '」 red, leader 「' + p.cell + '」)');

  // ── 연출과 알림 창 ──
  await ev(() => { DS.openLineageRite(window.__eld, function () { window.__eldDone = 1; }); }); await sleep(900);
  let c = await ev(() => { var i = DS.cineInfo(), el = document.querySelector('.cine.ck-elder'); return { k: i && i.k, hold: i && i.hold, txt: el ? el.textContent : '', n: el && el.querySelector('.cag b') ? el.querySelector('.cag b').textContent : '', hot: !!(el && el.querySelector('.cag.hot')) }; });
  await shot('elder_cine');
  A(c.k === 'elder' && c.hold && /남은 해 1년/.test(c.txt) && /올해를 넘기기 어렵다/.test(c.txt) && c.n === '1' && c.hot && /그 밖에 1명/.test(c.txt) && !bad(c.txt), 'the most urgent one gets a cinematic: hourglass 1 (red), 「' + c.txt.replace(/\s+/g, ' ').slice(0, 80) + '」');
  await ev(() => DS.cineSkip()); await sleep(700);
  let m = await ev(() => { var o = document.querySelector('.ov .agev'); return o ? o.textContent : ''; });
  await shot('elder_modal');
  A(/남은 해 1년/.test(m) && /남은 해 7년/.test(m) && !bad(m), 'then the list shows each person with the years left: 「' + m.replace(/\s+/g, ' ').slice(0, 120) + '」');
  await ev(() => { var b = document.querySelector('.ov .agev [data-close]'); if (b) b.click(); }); await sleep(400);
  A(await ev(() => !!window.__eldDone), 'the warning chain finishes and hands back');

  // ── 합일: 수명은 그대로 ──
  r = await ev(() => {
    var s = DS.G.save; DS.charList(s).forEach(function (c) { var b = c.id === s.hero ? c.ps : DS.bearer(s, c); if (b) { b.L = 70; b.exp = 0; } }); DS.mercTidy(s); if (DS.pSync) DS.pSync(s);
    var cands = DS.fuseCands(s).filter(function (x) { return x.ch.id !== s.hero; }), keys = cands.slice(0, 3).map(function (x) { return x.key; }), rep = cands[0].ch.id;
    var who = keys.map(function (k) { return DS.pByKey(s, k); }), rw0 = who[0], ls0 = rw0.ls, gain = DS.fuseLsGain(s, who, rep);
    var rw = DS.fuse(s, keys, { rep: rep });
    return { ok: !!rw, ls0: ls0, ls1: rw && rw.ls, gain: gain, last: DS.lastFuse && DS.lastFuse.ls };
  });
  A(r.ok && r.ls0 === r.ls1 && r.gain === 0 && r.last === 0, 'fusing no longer adds years: lifespan ' + r.ls0 + ' → ' + r.ls1 + ', preview +' + r.gain);

  // ── 막사 일괄 방출 ──
  r = await ev(() => {
    var s = DS.G.save, mk = function (g, lk) { var m = DS.addMerc(s, 'm_sword', g, 0); m.o = 0; m.sb = 1; if (lk) m.lk = 1; return m.id; };
    var ids = { g1: [mk(1), mk(1)], g2: [mk(2), mk(2)], g3: [mk(3)], lk: [mk(1, 1)] }; DS.mercTidy(s); window.__ids = ids;
    return { bar: DS.barracks(s).length, ids: ids };
  });
  const bar0 = r.bar, ids = r.ids;
  await ev(() => { DS.ui.closeAll(); DS.openMenu('party'); }); await sleep(600);
  A(await ev(() => !!document.querySelector('[data-bsel]')), 'the barracks header has 「여러 명 방출」');
  await page.click('[data-bsel]'); await sleep(300);
  p = await ev((lk) => ({ pick: document.querySelectorAll('.bpick [data-bpick]').length, lkRow: !!document.querySelector('.bpick [data-bpick="' + lk + '"]'), q: [].slice.call(document.querySelectorAll('.bqrow [data-bq]')).map(function (b) { return b.textContent; }) }), ids.lk[0]);
  A(p.pick >= 5 && !p.lkRow, 'pick mode: rows become checkboxes, locked people cannot be picked (' + p.pick + ' pickable, quick: ' + p.q.join(', ') + ')');
  await page.click('.bqrow [data-bq="g1"]'); await sleep(250);
  await page.click('.bpick [data-bpick="' + ids.g2[0] + '"]'); await sleep(250);
  await shot('bulk_pick');
  p = await ev(() => ({ on: document.querySelectorAll('.bpick .brow.on').length, go: (document.querySelector('[data-bgo]') || {}).textContent || '' }));
  A(p.on >= 3 && /명 방출/.test(p.go), 'a grade button picks that whole grade, rows toggle one by one (' + p.on + ' picked, 「' + p.go + '」)');
  const nOn = p.on;
  await page.click('[data-bgo]'); await sleep(400);
  let q = await ev(() => { var o = document.querySelector('.ov .mfirebox'); return o ? o.textContent : ''; });
  await shot('bulk_confirm');
  A(new RegExp(nOn + '명을 방출할까').test(q) && /되돌릴 수 없음/.test(q), 'one confirmation for all of them: 「' + q.replace(/\s+/g, ' ').slice(0, 60) + '」');
  await page.click('#yesFire'); await sleep(500);
  p = await ev((ids) => { var s = DS.G.save, has = function (id) { return s.mercs.some(function (m) { return m.id === id; }); }; return { bar: DS.barracks(s).length, g1: ids.g1.filter(has).length, lk: has(ids.lk[0]), g3: has(ids.g3[0]), pick: !!document.querySelector('.bpick') }; }, ids);
  await shot('bulk_done');
  A(p.bar === bar0 - nOn && p.g1 === 0 && p.lk && p.g3 && !p.pick, 'they are released together, the locked and unpicked stay, pick mode ends (barracks ' + bar0 + ' → ' + p.bar + ')');
  await page.click('[data-bsel]').catch(() => {}); await sleep(200);
  await page.click('[data-bend]').catch(() => {}); await sleep(200);
  A(await ev(() => !document.querySelector('.bpick')), '「그만」 leaves pick mode without releasing anyone');
};
