// 2.15.1 가방: 등급으로 한꺼번에 고르기(보통 · 유니크 칩) · 빼기 칩(강화한 것 · 지금 것보다 좋은 것) · 잠근 것과 유품은 늘 빠진다 · 삼합기 고리 위의 기술 이름
//   H=844 OUT=<폴더> node tools/shot.js tools/t_bag2151.js
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  await L.newGame(page, { cls: 'inf', name: '시험' });
  await L.edit(page, function () {
    s.gold = 1000; s.lock = s.lock || {};
    Object.keys(s.gear).forEach(function (k) { delete s.gear[k]; });
    s.chars[s.hero].w = 'sword.A+9'; DS.pSync(s);      // 맹주가 좋은 검을 들고 있어, 가방의 창은 「더 좋은 것」이 아니다
    s.gear['lance.A'] = 3; s.gear['lance.A+2'] = 1; s.gear['lance.A~hex'] = 2; s.gear['lance.A~hex+1'] = 1; s.gear['bow.gale'] = 1; s.gear['lance.B'] = 1; s.lock['lance.B'] = 1;
    window.__ids = Object.keys(s.gear).filter(function (k) { return s.gear[k] > 0; }).map(function (k) { var g = DS.gear(k); return k + ':' + (g ? g.grade + '/' + (g.enh || 0) : 'x'); }).join(' ');
  });
  await L.closeAll(page);
  let ids = await ev(() => window.__ids);
  await ev(() => { DS.ui.closeAll(); DS.openMenu('bag'); }); await sleep(700);
  const st = () => ev(() => {
    var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(), s = DS.G.save, chip = function (q) { var b = o.querySelector(q); return b ? { t: b.innerText.replace(/\s+/g, ' ').trim(), on: b.getAttribute('aria-pressed') === 'true' || b.getAttribute('aria-checked') === 'true', dis: b.disabled } : null; };
    var on = [].map.call(o.querySelectorAll('.lrow.on [data-loot-ck]'), function (b) { return b.dataset.lootCk; }).sort().join(' ');
    return { g1: chip('[data-loot-pg="1"]'), g4: chip('[data-loot-pg="4"]'), g5: !!o.querySelector('[data-loot-pg="5"]'), xe: chip('[data-loot-px="enh"]'), xu: chip('[data-loot-px="up"]'), on: on, old: !!o.querySelector('[data-loot-pick="all"]'),
      line: (o.querySelector('.lt3 .bpn') || {}).innerText, foot: ((o.querySelector('.sfoot [data-loot-sellsel]') || {}).innerText || '').replace(/\s+/g, ' '), sw: document.documentElement.scrollWidth, opt: [s.opt.bpe || 0, s.opt.bpu || 0], gold: s.gold };
  });
  let c = await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(), b = o.querySelector('[data-loot-bulk]'); return { b: !!b, ex: b && b.getAttribute('aria-expanded'), chips: !!o.querySelector('[data-loot-pg]'), l3: !!o.querySelector('.lt3') }; });
  A(c.b && c.ex === 'false' && !c.chips && !c.l3, '3.0.0: the bulk-sell chips stay behind 「한꺼번에 팔기」 until asked ' + JSON.stringify(c));
  await page.click('[data-loot-bulk]'); await sleep(350);
  c = await st();
  A(c.g1 && c.g4 && !c.g5 && !c.old && c.xe.on && c.xu.on && c.sw <= 390, 'bag tools: 「보통」「유니크」 chips, no legend chip, no old 「정리할 n점」 link, both exclude chips on — ' + ids + ' ' + JSON.stringify(c));
  A(/^보통 3$/.test(c.g1.t) && /^유니크 2$/.test(c.g4.t) && !c.on && !c.foot, 'counts leave out the enhanced, the locked and the legend: ' + c.g1.t + ' / ' + c.g4.t);
  await shot('bag_tools');
  await page.click('[data-loot-pg="1"]'); await sleep(350); c = await st();
  A(c.on === 'lance.A' && c.g1.on && !c.g4.on && /3점 판매/.test(c.foot) && /3점 선택/.test(c.line), '「보통」 picks every plain piece that is not enhanced or locked: ' + c.on + ' → ' + c.foot);
  await page.click('[data-loot-pg="4"]'); await sleep(350); c = await st();
  A(c.on === 'lance.A lance.A~hex' && c.g4.on && /5점 판매/.test(c.foot), '「유니크」 adds the uniques: ' + c.on + ' → ' + c.foot);
  await page.click('[data-loot-px="enh"]'); await sleep(350); c = await st();
  A(!c.xe.on && c.opt[0] === 1 && /^보통 4$/.test(c.g1.t) && /^유니크 3$/.test(c.g4.t) && !c.g1.on && !c.g4.on && c.on === 'lance.A lance.A~hex', 'exclude chip off: enhanced pieces count too (' + c.g1.t + ', ' + c.g4.t + '), the pick itself stays');
  await page.click('[data-loot-pg="1"]'); await sleep(350); c = await st();
  A(/lance\.A\+2/.test(c.on) && c.g1.on, 'now 「보통」 also takes the +2: ' + c.on);
  await shot('bag_picked');
  await page.click('[data-loot-px="enh"]'); await sleep(350); c = await st();
  A(c.xe.on && c.opt[0] === 0 && c.on === 'lance.A lance.A~hex' && /5점 판매/.test(c.foot), 'exclude chip back on: the enhanced pieces leave the pick (' + c.on + ')');
  await page.click('[data-loot-pg="4"]'); await sleep(350); c = await st();
  A(c.on === 'lance.A' && !c.g4.on, 'a pressed grade chip un-picks that grade: ' + c.on);
  await page.click('[data-loot-pick="none"]'); await sleep(350); c = await st();
  A(!c.on && !c.foot, '「해제」 clears the pick');
  // 더 좋은 것: 맹주의 무기를 벗기면 가방의 무기가 「더 좋은 것」이 된다
  const up = await ev(() => { var s = DS.G.save, h = s.chars[s.hero]; window.__w = h.w; h.w = null; DS.pSync(s); var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(); o.draw(); return 1; }); await sleep(400);
  c = await st(); const better = await ev(() => document.querySelectorAll('.lootbag .lrow .lup').length);
  A(better > 0, 'with no weapon on the 맹주, bag weapons show 「더 좋다」 (' + better + ')');
  {
    const n1 = +c.g1.t.replace(/\D/g, ''); await page.click('[data-loot-px="up"]'); await sleep(350); const d = await st();
    A(+d.g1.t.replace(/\D/g, '') + +d.g4.t.replace(/\D/g, '') > n1 + +c.g4.t.replace(/\D/g, '') && d.opt[1] === 1, 'pieces better than what is worn are left out until the chip is turned off (' + c.g1.t + ' ' + c.g4.t + ' → ' + d.g1.t + ' ' + d.g4.t + ')');
    await page.click('[data-loot-px="up"]'); await sleep(350);
  }
  // 판매: 확인 창 하나 · 골드 · 남는 것
  await ev(() => { var s = DS.G.save; s.chars[s.hero].w = window.__w; DS.pSync(s); var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(); o.draw(); }); await sleep(300);
  c = await st();
  await page.click('[data-loot-pg="1"]'); await sleep(300); await page.click('[data-loot-pg="4"]'); await sleep(300);
  const pre = await st();
  await page.click('.sfoot [data-loot-sellsel]'); await sleep(500); await shot('bag_confirm');
  const q = await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(); return { t: o.innerText.replace(/\s+/g, ' '), warn: !!o.querySelector('.mwarn') }; });
  A(/팔까\?/.test(q.t) && !q.warn && /판매 \+/.test(q.t), 'one confirm window, no warning when nothing enhanced or legendary is in it — ' + q.t.slice(0, 80));
  await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(); o.querySelector('[data-loot-yes]').click(); }); await sleep(600);
  c = await st(); const left = await ev(() => { var s = DS.G.save; return Object.keys(s.gear).filter(function (k) { return s.gear[k] > 0; }).sort().join(' '); });
  A(c.gold > pre.gold && /lance\.A\+2/.test(left) && /lance\.B/.test(left) && /lance\.A~hex\+1/.test(left) && !/lance\.A( |$)/.test(left) && !/lance\.A~hex( |$)/.test(left), 'sold: gold ' + pre.gold + ' → ' + c.gold + ', the enhanced and the locked stay — ' + left);
  const persisted = await ev(() => { var s = DS.G.save; s.opt.bpe = 1; DS.ui.persist(); var raw = JSON.stringify(s); var t = JSON.parse(raw); DS.fixSave(t); return t.opt.bpe === 1; });
  A(persisted, 'the exclude choice survives a save round trip');
  await L.closeAll(page);

  // ───────── 삼합기 고리 위의 기술 이름 ─────────
  await L.edit(page, function () { DS.houseOpenN(s, 4); DS.mercTidy(s); for (var id = 1; id <= 13; id++) DS.applyClear(s, DS.scn(id)); DS.charList(s).forEach(function (c) { var b = c.id === s.hero ? c.ps : DS.bearer(s, c); if (b) { b.L = 40; b.exp = 0; } }); DS.mercTidy(s); DS.pSync(s); });
  await L.closeAll(page);
  await ev(() => { DS.ui.closeAll(); DS.enterZone('dawn'); }); await sleep(1500); await L.closeAll(page); await sleep(400);
  const tq = () => ev(() => { var b = document.getElementById('trioBtn'), n = b && b.querySelector('.trn'), r = n && n.getBoundingClientRect(), br = b && b.getBoundingClientRect(), t = DS.G.sim.tri;
    return { ok: !!(b && !b.hidden && t), name: n ? n.textContent : '', exp: t ? t.e.names[t.st - 1] : '', nr: r ? [r.left, r.top, r.right, r.bottom, n.scrollWidth, n.clientWidth] : null, br: br ? [br.left, br.top, br.right, br.bottom] : null, lab: b ? b.getAttribute('aria-label') : '', iw: innerWidth, pe: n ? getComputedStyle(n).pointerEvents : '' }; });
  let t = await tq();
  A(t.ok && t.name && t.name === t.exp && t.nr[3] <= t.br[1] + 8 && t.nr[2] <= t.iw && t.nr[0] >= 0 && t.pe === 'none' && t.lab.indexOf(t.name) >= 0, 'trio ring carries the name of its skill above it (「' + t.name + '」) ' + JSON.stringify(t.nr) + ' ring ' + JSON.stringify(t.br));
  await shot('trio_name');
  t = await ev(() => { var n = document.querySelector('#trioBtn .trn'), keep = n.textContent; n.textContent = '살아 있다, 살아 있어'; var r = n.getBoundingClientRect(), o = { l: r.left, r: r.right, cut: n.scrollWidth > n.clientWidth + 1, iw: innerWidth }; n.textContent = keep; return o; });
  A(t.l >= 0 && t.r <= t.iw && !t.cut, 'the longest name (12 letters) fits on a 390 px screen ' + JSON.stringify(t));
  await ev(() => { var sim = DS.G.sim; sim.tri.g = 100; }); await sleep(500);
  t = await ev(() => { DS.ui.toast('낮은 레벨로 이겼다. 골드 +2,484, 강화 보호 부적 1, 막아서는 홀리 완드 한 자루를 얻었다', 4000); return 1; }); await sleep(450);
  t = await ev(() => { var ts = [].slice.call(document.querySelectorAll('#s-game .toast, #s-game > .toast, .toast')), x = ts.pop(), r = x && x.getBoundingClientRect(), n = document.querySelector('#trioBtn .trn').getBoundingClientRect(), b = document.getElementById('trioBtn').getBoundingClientRect();
    var hit = function (a, c) { return a.left < c.right && a.right > c.left && a.top < c.bottom && a.bottom > c.top; }; return r ? { n: hit(r, n), b: hit(r, b), tr: [r.left, r.top, r.right, r.bottom] } : null; });
  A(!t || (!t.n && !t.b), 'a wide toast covers neither the ring nor its name ' + JSON.stringify(t));
  await shot('trio_toast');
  await page.setViewportSize({ width: 844, height: 390 }); await sleep(700);
  t = await tq();
  A(t.ok && t.name === t.exp && t.nr[2] <= t.iw && t.nr[1] >= 0, 'landscape: the name stays on screen ' + JSON.stringify(t.nr));
  await shot('trio_land');
};
