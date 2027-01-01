// 바닥 없는 갱도 재도전. MOBILE=1 H=844 node tools/shot.js tools/t_pitstart.js
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (fn, arg) => page.evaluate(fn, arg);
  const prev = '[data-pstep="-1"]', next = '[data-pstep="1"]', scale = '.pit-scale input';
  const ready = n => page.waitForFunction(f => DS.G.scn && DS.G.scn.pit === f && !DS.G.ending, n);
  await L.newGame(page, { name:'다래', cls:'inf', plain:true });
  await L.closeAll(page);
  await ev(() => {
    const s = DS.G.save;
    DS.G.quiet = true; s.opt.cine = 'off'; DS.houseOpenN(s, 3, 4);
    DS.charList(s).forEach(c => { c.L = 90; if (c.ps) c.ps.L = 90; });
    DS.pSync(s); DS.ultRevealed(s); s.seen.pit1 = 1;
  });
  const choices = await ev(() => {
    const s = DS.G.save;
    return [0,4,5,9,10,63,99999].map(f => {
      s.pitBest = f;
      const o = DS.openPit(null), go = o.querySelector('#goPit'), bar = o.querySelector('.pit-scale input');
      const list = [go.textContent];
      if (bar) {
        list.push(+bar.max);
        o.querySelector('[data-pstep="-1"]').click();
        list.push(+go.dataset.from);
        bar.value = 0; bar.dispatchEvent(new Event('input'));
        list.push(+go.dataset.from);
      }
      o.close(); return list.join('/');
    });
  });
  A(choices.join(' ') === '입장 5층부터 6층부터/1/5/5 10층부터/1/5/5 11층부터/2/10/5 64층부터/12/60/5 99999층부터/19999/99995/5', 'cleared stops and resume at each boundary ' + choices);
  await L.sleep(350);
  const safe = await ev(() => {
    const s = DS.G.save;
    s.pitBest = s.lootPit = 23; s.pit = 24; s.pitN = 7;
    DS.pitGo(7); DS.pitGo(25);
    const o = DS.openPit('지금은 갈 수 없다');
    const locked = !o.querySelector('.pitpick :enabled,#goPit:enabled,#goPit1:enabled');
    o.close(); return locked && !DS.G.scn && s.pitN === 7;
  });
  A(safe, 'locked entrance and invalid stops cannot start a run');
  await L.sleep(350);
  await ev(() => { DS.openMenu('map'); });
  await page.click('.ov .mpit'); await L.sleep(400);
  const selected = f => ev(n => {
    const $ = sel => document.querySelector(sel), sc = DS.pit(n);
    return $('#goPit').textContent === n + '층부터' && $('.pit-at b').textContent.endsWith(' ' + n + '층') &&
      $('.pit-at span').textContent === sc.caveN + ' · ' + DS.recText(sc);
  }, f);
  A(await selected(24) && await page.isDisabled(next), 'map defaults to the next uncleared floor');
  await page.click(prev); await page.click(prev);
  A(await selected(15), '24 → 20 → 15, with the right cave and difficulty');
  await shot('select');
  const member = await page.locator('.pitso .in[data-sotg]').first().getAttribute('data-sotg');
  const face = '.pitso [data-sotg="' + member + '"]';
  await page.click(face);
  A(await page.getAttribute(face, 'aria-pressed') === 'false' && await selected(15), 'changing the party keeps the choice');
  await page.click(face);
  for (const [width,height] of [[320,605],[844,390],[390,844]]) {
    // 데스크톱 시험 창에서는 크기를 바꿔도 기기 각도가 바뀌지 않는다.
    await ev(side => { if (typeof window.orientation !== 'number') DS.upright.fake(side ? 90 : null); }, width > height);
    await page.setViewportSize({width,height}); await L.sleep(450);
    const fits = await ev(([w,h]) => {
      const q = document.querySelector('.pitpick'), r = q.getBoundingClientRect(), g = document.querySelector('#goPit').getBoundingClientRect();
      // upright.js는 상자와 innerWidth를 세로 좌표로 돌린다. 문서 전체의 scrollWidth는 실제 화면 폭이다.
      return innerWidth === Math.min(w,h) && innerHeight === Math.max(w,h) &&
        q.scrollWidth <= q.clientWidth && document.documentElement.scrollWidth <= w &&
        r.left >= 0 && r.right <= innerWidth + 1 && g.left >= 0 && g.right <= innerWidth + 1 && g.bottom <= innerHeight + 1;
    }, [width,height]);
    A(fits && await selected(15), 'selection and entrance fit ' + width + '×' + height);
    if (width !== 390) await shot('size' + width);
  }
  await page.press(scale, 'Home');
  A(await selected(5) && await page.isDisabled(prev), 'first stop is the cleared fifth floor');
  await page.press(scale, 'End');
  A(await selected(24), 'last stop is resume');
  const box = await page.locator(scale).boundingBox();
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  A(await selected(15), 'move several stops with a single tap');
  await page.click('.pitw + .sfoot [data-close]'); await L.sleep(350);
  A(await ev(() => {
    const s = DS.G.save;
    return s.pitBest === 23 && s.pit === 24 && s.pitN === 7 && !DS.G.pitRun;
  }), 'preview and cancel leave the save and attempt count alone');
  await ev(() => { const s = DS.G.save; s.pitBest = s.lootPit = 25; s.pit = 26; DS.openPit(null); });
  await page.click(prev); await page.click('#goPit'); await ready(25);
  A(await ev(() => {
    const g = DS.G, r = g.pitRun;
    DS.pitGo(5);
    return g.save.pitN === 8 && r.f0 === 25 && r.n === 1 && !r.cleared && g.scn.pit === 25;
  }), 'one run starts at 25, no skipped clears or extra entries');
  await ev(() => { DS.ui.closeAll(); DS.G.sim.win(); }); await ready(26);
  A(await ev(() => {
    const g = DS.G, r = g.pitRun, s = g.save;
    return r.cleared === 1 && r.top === 25 && !r.first.length && (+s.tickets || 0) === r.tk0 &&
      s.pitBest === 25 && s.lootPit === 25 && DS.pitFrom(s) === 26;
  }), 'replaying 25 grants no first-clear bonus or extra ticket');
  await ev(() => { DS.G.sim.win(); }); await ready(27);
  A(await ev(() => DS.G.pitRun.cleared === 2 && DS.G.pitRun.first.join() === '26' && DS.G.save.pitBest === 26),
    'a new clear advances the record normally');
  await ev(() => { DS.pitEnd('quit'); });
  await page.click('.ov .pitres [data-close]'); await L.settle(page, 20000);
  await ev(() => { DS.openPit(null); });
  A(await selected(27), 'reopening defaults to the new resume floor');
  await page.press(scale,'Home'); await page.click(next); await page.click('#goPit'); await ready(10);
  A(await ev(() => DS.G.pitRun.f0 === 10 && DS.G.save.pitBest === 26 && DS.pitFrom(DS.G.save) === 27),
    'starting deeper in the cleared range preserves the furthest unlock');
};
