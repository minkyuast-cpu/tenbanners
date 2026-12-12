// 4.2.0 가방 · 대장간 고침: 잠금이 실패한 강화 뒤에도 남는다 · 판매가는 쉬게 해도 그대로 · 손으로 뺀 것을 도로 고르지 않는다
//   · 가방을 다시 열면 고른 것이 없다 · 한도에서도 더 좋은 유니크는 남는다 · 보통 유품은 겹치지 않는다 · 경고는 점 수로
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  const bad = (t) => /위력|—|–|대장(?!간|장이)|undefined|NaN/.test(t);
  const st = () => ev(() => {
    var o = document.querySelector('#app .ov.menu'), s = DS.G.save; if (!o) return null; var chip = function (q) { var b = o.querySelector(q); return b ? b.innerText.replace(/\s+/g, ' ').trim() + (b.getAttribute('aria-pressed') === 'true' ? '[on]' : '') + (b.disabled ? '[dis]' : '') : null; };
    var on = [].map.call(o.querySelectorAll('.lrow.on [data-loot-ck]'), function (b) { return b.dataset.lootCk; }).sort().join(' ');
    return { g1: chip('[data-loot-pg="1"]'), g4: chip('[data-loot-pg="4"]'), on: on, line: ((o.querySelector('.lt3 .bpn') || {}).innerText || '').replace(/\s+/g, ' '), foot: ((o.querySelector('.sfoot [data-loot-sellsel]') || {}).innerText || '').replace(/\s+/g, ' '), gold: s.gold, bulk: (o.querySelector('[data-loot-bulk]') || { getAttribute: function () { return null; } }).getAttribute('aria-expanded') };
  });
  await L.newGame(page, { cls: 'inf', name: '시험' });
  await L.edit(page, function () {
    s.gold = 500000; s.lock = {}; s.items.prot = 5;
    Object.keys(s.gear).forEach(function (k) { delete s.gear[k]; });
    s.chars[s.hero].w = 'sword.A+9'; DS.pSync(s);
    s.gear['lance.A'] = 1; s.gear['lance.B'] = 1; s.gear['bow.A'] = 1; s.gear['lance.A~hex'] = 1; s.gear['bow.gale'] = 1;
    s.lock['lance.A~hex'] = 1;
  });
  await ev(() => { DS.G.quiet = true; }); await L.closeAll(page);

  // ── ① 잠근 장비: 강화가 실패해 그대로 남으면 잠금도 남는다 ──
  let c;
  // 화면에서: 자세히 창 → 강화 → 굴림 (Math.random 을 잠깐 높여 실패하게)
  await ev(() => { DS.ui.closeAll(); DS.openMenu('bag'); }); await sleep(600);
  await ev(() => { window.__r0 = Math.random; Math.random = function () { return 0.999; }; document.querySelector('[data-loot-open="lance.A~hex"]').click(); }); await sleep(500);
  await ev(() => { var b = document.querySelector('.ov [data-loot-enh]'); if (b) b.click(); }); await sleep(600);
  c = await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(), b = o.querySelector('[data-enh-go], .enhgo, .btn.gold, .btn.red'); var bs = [].map.call(o.querySelectorAll('button'), function (x) { return x.innerText.replace(/\s+/g, ' ').trim(); }); return { cls: o.className, bs: bs }; });
  const goTxt = c.bs.filter(function (t) { return /^강화 \d+%|부서져도 강화한다|^강화한다/.test(t); })[0];
  A(!!goTxt, 'the forge ask window offers the roll (' + c.bs.join(' | ') + ')');
  await ev((t) => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(); var b = [].filter.call(o.querySelectorAll('button'), function (x) { return x.innerText.replace(/\s+/g, ' ').trim() === t; })[0]; b.click(); }, goTxt); await sleep(3200);
  c = await ev(() => { Math.random = window.__r0; var s = DS.G.save, o = [].slice.call(document.querySelectorAll('#app .ov')).pop(); return { lock: !!s.lock['lance.A~hex'], gear: s.gear['lance.A~hex'] || 0, plus: s.gear['lance.A~hex+1'] || 0, t: o.innerText.replace(/\s+/g, ' ') }; });
  A(c.gear === 1 && c.plus === 0 && /실패/.test(c.t), 'the roll failed and the piece stayed (' + c.t.slice(0, 90) + ')');
  A(c.lock, 'the lock stays on a piece that survived a failed roll');
  A(/부적이 지켰다/.test(c.t) && !/부적가/.test(c.t), 'the charm line reads 「부적이 지켰다」');
  A(!bad(c.t), 'forge result text is clean');
  await shot('forge_fail');
  await ev(() => { DS.ui.closeAll(); delete DS.G.save.lock['lance.A~hex']; });

  // ── ② 손으로 뺀 것은 등급을 다시 봐도 도로 고르지 않는다 ──
  await ev(() => { DS.openMenu('bag'); }); await sleep(600);
  c = await st(); A(c.bulk === 'false' && !c.on && !c.foot, 'a freshly opened bag has nothing picked (' + JSON.stringify(c) + ')');
  await page.click('[data-loot-bulk]'); await sleep(300);
  c = await st(); A(/잠근 것은 팔 수 없다\. 전설과 유품은 직접 고른다/.test(c.line), 'the hint says what cannot be sold (' + c.line + ')');
  await page.click('[data-loot-pg="1"]'); await sleep(300);
  await page.click('[data-loot-ck="lance.B"]'); await sleep(300);
  await page.click('[data-loot-pg="4"]'); await sleep(300);
  c = await st(); A(c.on === 'lance.A~hex' && /그 밖에 2점도 골라 두었다/.test(c.line), 'the unique view picks the unique and counts the rest as 「그 밖에」 (' + c.line + ')');
  await page.click('[data-loot-ck="lance.A~hex"]'); await sleep(300);
  await page.click('[data-loot-pg="1"]'); await sleep(300);
  c = await st(); A(c.on === 'bow.A lance.A' && /2점 판매/.test(c.foot), 'coming back to 「보통」 does not re-pick the row taken out by hand (' + c.on + ')');
  await page.click('[data-loot-pg="4"]'); await sleep(300);
  c = await st(); A(c.on === '' && /2점 판매/.test(c.foot), 'coming back to 「유니크」 does not re-pick it either (' + c.foot + ')');
  // 「해제」 뒤에는 다시 한 번 골라 준다
  await page.click('[data-loot-pick="none"]'); await sleep(300); await page.click('[data-loot-pg="1"]'); await sleep(300);
  c = await st(); A(c.on === 'bow.A lance.A lance.B', 'after 「해제」 the grade offers its picks again (' + c.on + ')');
  await shot('bag_pick');

  // ── ③ 가방을 닫았다 열면 고른 것이 남지 않는다 (새로 주운 것이 몰래 끼지 않는다) ──
  await ev(() => { DS.ui.closeAll(); var s = DS.G.save; s.gear['lance.A'] += 2; DS.openMenu('bag'); }); await sleep(600);
  c = await st(); A(!c.on && !c.foot && c.bulk === 'false', 'reopening the bag clears the pick and the grade view (' + JSON.stringify(c) + ')');

  // ── ④ 확인 창의 경고: 점 수로 센다 · 지금 것보다 좋은 것도 알린다 ──
  await ev(() => { var s = DS.G.save; s.gear['lance.A+2'] = 3; s.chars[s.hero].w = null; DS.pSync(s); var o = document.querySelector('#app .ov.menu'); o.draw(); }); await sleep(400);
  await page.click('[data-loot-bulk]'); await sleep(300);
  await page.click('[data-loot-ck="lance.A+2"]'); await sleep(300);
  await page.click('[data-loot-ck="lance.B"]'); await sleep(300);
  await page.click('.sfoot [data-loot-sellsel]'); await sleep(500);
  c = await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(); return { t: o.innerText.replace(/\s+/g, ' '), w: [].map.call(o.querySelectorAll('.mwarn'), function (p) { return p.textContent; }) }; });
  A(/4점을 팔까/.test(c.t) && c.w.some(function (t) { return /강화한 장비, 유품 3점/.test(t); }), 'the warning counts pieces, not kinds (' + c.w.join(' / ') + ')');
  A(c.w.some(function (t) { return /지금 입은 것보다 좋은 장비 \d+점/.test(t); }), 'it also warns about pieces better than what is worn (' + c.w.join(' / ') + ')');
  A(!bad(c.t), 'confirm text is clean');
  await shot('confirm');
  await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(); o.querySelector('[data-close]').click(); }); await sleep(300);
  // 눌린 칩은 셀 것이 없어져도 꺼지지 않는다
  await page.click('[data-loot-pick="none"]'); await sleep(200);
  await ev(() => { var s = DS.G.save; Object.keys(s.gear).forEach(function (k) { var g = DS.gear(k); if (g && g.grade === 4 && !s.lock[k]) delete s.gear[k]; }); s.gear['lance.A~hex'] = 1; var o = document.querySelector('#app .ov.menu'); o.draw(); }); await sleep(300);
  await page.click('[data-loot-pg="4"]'); await sleep(300);
  await ev(() => { DS.G.save.lock['lance.A~hex'] = 1; var o = document.querySelector('#app .ov.menu'); o.draw(); }); await sleep(300);
  c = await st(); A(/\[on\]/.test(c.g4) && !/\[dis\]/.test(c.g4), 'a pressed chip stays pressable when its count drops to zero (' + c.g4 + ')');
  await page.click('[data-loot-pg="4"]'); await sleep(300);
  c = await st(); A(!/\[on\]/.test(c.g4), 'and it can be un-pressed (' + c.g4 + ')');
  await ev(() => { DS.ui.closeAll(); });

  // ── ⑤ 판매가: 누구를 출전시키든 쉬게 하든 그대로 ──
  c = await L.edit(page, function () {
    DS.houseOpenN(s, 5); var ids = DS.charList(s).map(function (c) { return c.id; }).filter(function (i) { return i !== s.hero; });
    var lv = {}; lv[s.hero] = 60; ids.forEach(function (id, k) { lv[id] = k === 0 ? 5 : 60; });      // 낮은 가문 하나, 나머지는 높다
    DS.charList(s).forEach(function (c) { var b = c.id === s.hero ? c.ps : DS.bearer(s, c); c.L = lv[c.id]; if (b) b.L = c.L; });
    var p = function () { return ['lance.A', 'lance.A~hex', 'bow.gale'].map(function (k) { return DS.gear(k).sell; }).join(','); };
    var out = { n: ids.length, sell: [], L: [], ref: [] }, keep = s.party.slice();
    [[s.hero, ids[0], ids[1]], [s.hero, ids[1]], [s.hero], [s.hero, ids[1], ids[2]], [s.hero, ids[0]]].forEach(function (pt) { s.party = pt; DS.pSync(s); out.sell.push(p()); out.L.push(DS.gearSellL()); out.ref.push(DS.gearRefL()); });
    s.party = keep; DS.pSync(s);
    return out;
  });
  A(c.n >= 3 && c.sell.every(function (x) { return x === c.sell[0]; }) && c.L.every(function (x) { return x === 60; }), 'the sell price is the same whoever is sent out or rested (' + c.sell.join(' | ') + ', Lv ' + c.L.join() + ')');
  A(c.ref[0] < c.ref[1] && c.ref[3] === c.L[3], 'the best sortie sells at its own party level; a weaker sortie no longer sells for less or more (party Lv ' + c.ref.join() + ')');

  // ── ⑥ 가방 한도: 지금 것보다 좋은 유니크는 남는다 · 보통 유품과 같은 물건은 겹치지 않는다 ──
  c = await L.edit(page, function () {
    var h = s.chars[s.hero]; Object.keys(s.gear).forEach(function (k) { delete s.gear[k]; }); s.lock = {}; s.gh = {};
    h.w = null; DS.pSync(s);
    var pool = Object.keys(DS.GEAR_CAT || {}), n = 0, i = 0, cats = ['lance', 'bow', 'staff', 'axe', 'dagger', 'robe', 'armor', 'mace'];
    // 한도를 채운다: 맹주가 못 쓰는 유니크로
    var made = [];
    ['lance.A~hex', 'lance.B~hex', 'lance.C~hex', 'bow.A~hex', 'bow.B~hex', 'bow.C~hex'].forEach(function (k) { if (DS.gear(k) && DS.gear(k).grade === 4) made.push(k); });
    var per = Math.ceil(DS.DROP.bag / Math.max(1, made.length)); made.forEach(function (k) { s.gear[k] = per; });
    var g0 = s.gold, d1 = DS.lootPut ? DS.lootPut(s, 'sword.A~hex') : null;
    return { made: made.length, fancy: Object.keys(s.gear).reduce(function (a, k) { return a + (DS.gear(k).grade >= 4 ? s.gear[k] : 0); }, 0), cap: DS.DROP.bag, has: !!DS.lootPut, d1: d1, in1: s.gear['sword.A~hex'] || 0, dg: s.gold - g0 };
  });
  A(c.has && c.fancy >= c.cap && !!c.d1, 'the bag-limit case is really exercised (' + JSON.stringify({ has: c.has, fancy: c.fancy, cap: c.cap }) + ')');
  A(c.in1 === 1 && !c.d1.sold && c.dg === 0, 'at the bag limit a unique better than what is worn is kept, not sold (' + JSON.stringify(c.d1) + ')');
  // 보통 유품과 같은 물건: 쓸 데가 없으면 그 자리에서 팔고 (겹치지 않는다), 지금 입은 것보다 좋으면 남긴다
  c = await L.edit(page, function () {
    var h = s.chars[s.hero], id = null; Object.keys(s.gear).forEach(function (k) { delete s.gear[k]; }); s.lock = {}; s.gh = {};
    ['sword.A', 'sword.B', 'lance.A', 'lance.B', 'axe.A', 'bow.A', 'wand.A', 'wand.B', 'dagger.A', 'mace.A'].forEach(function (k) { var g = DS.gear(k); if (!id && g && g.grade < 2 && g.slot === 'w' && DS.canEquip(h, k)) id = k; });
    if (!id) return { id: null };
    h.w = id; DS.pSync(s);      // 같은 것을 이미 입고 있다 → 더 좋지 않다
    s.gh[id] = { hl: { n: '김아무', p: 1, lw: '', y: 1, at: '', hc: 99, hn: 'x', k: 'c', N: 1, g: 1 } }; s.gear[id] = 1; s.lock[id] = 1;
    var g0 = s.gold, d1 = DS.lootPut(s, id), o = { id: id, hl: !!DS.hlOf(s, id), sold1: d1.sold || 0, have1: s.gear[id], dg1: s.gold - g0 };
    h.w = null; DS.pSync(s); delete s.gear[id];      // 맹주가 맨손이고 유품은 가방에 없다 → 이 물건이 더 좋다
    var g1 = s.gold, d2 = DS.lootPut(s, id); o.sold2 = d2.sold || 0; o.have2 = s.gear[id] || 0; o.dg2 = s.gold - g1;
    return o;
  });
  A(c.id && c.hl && c.sold1 > 0 && c.have1 === 1 && c.dg1 === c.sold1, 'a useless copy of a plain heirloom is sold on the spot, never stacked (' + JSON.stringify(c) + ')');
  A(c.sold2 === 0 && c.have2 === 1 && c.dg2 === 0, 'but a copy that is better than what is worn is kept');
  console.log('PASS');
};
