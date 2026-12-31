// 위인 찾기, 두 기술 비교, 보기 전 자리. 390과 320에서 실제 도감소의 손잡이로 확인한다.
'use strict';
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a);
  const dex = page.locator('.ov.dxhall:not(.ghost) .widex');
  const search = dex.locator('input'), cards = dex.locator('.wicard:visible');
  const tap = sel => dex.locator(sel).click({timeout: 5000});
  const ids = () => cards.evaluateAll(bs => bs.map(b => b.dataset.wiid));
  const fit = () => ev(() => {
    const box = document.querySelector('.dxhall:not(.ghost) .sb');
    return box.scrollWidth <= box.clientWidth + 1 && [...box.querySelectorAll('.wifind > *, .winav, .wipair > div, .wicard b, .wiactions button')].every(el => el.scrollWidth <= el.clientWidth + 1);
  });
  const scroll = () => dex.evaluate(el => el.closest('.sb').scrollTop);
  await L.newGame(page, { cls: 'inf', name: '김도감', plain: true }); /* 5.36.0: 위인이 아닌 맹주로 (옛 저장 · 2세 맹주와 같다) */
  await ev(() => {
    DS.ui.closeAll(); DS.G.quiet = true;
    const s = DS.G.save;
    s.opt.cine = 'off';
    for (const wi of ['kimyusin', 'yisunsin', 'yisunsin']) DS.recruitHero(s, Math.random, {wi});
    DS.wiRec(s).o.jeanne = {n: 1, d: 1, live: 0};
    DS.wiDexOpen();
    window.beforeWI = JSON.stringify(s.wi);
  });
  await dex.waitFor(); await L.sleep(350);
  const total = await ev(() => DS.WI_LIST.length);
  // 5.70.0: 한 번에 한 병과만. 처음은 맹주의 병과이고, 얼굴도 그 병과만 그린다
  const per = await ev(() => { const c = {}; DS.WI_LIST.forEach(w => c[w.cls] = (c[w.cls] || 0) + 1); return c; });
  const drawn = () => dex.locator('.wicard canvas').count();
  A(await cards.count() === per.inf && await fit(), 'the first view shows only the class of the lord: ' + per.inf);
  A(await drawn() === per.inf, 'only that class is drawn: ' + await drawn());
  let seen = 0;
  for (const c of Object.keys(per)) { await tap('[data-wiclass="' + c + '"]'); seen += await cards.count(); A(await cards.count() === per[c] && await dex.locator('[data-wiclass="' + c + '"]').getAttribute('aria-pressed') === 'true', 'class ' + c + ' ' + per[c]); }
  A(seen === total, 'ten tabs hold everyone: ' + seen);
  await tap('[data-wiclass="inf"]');
  A(await dex.locator('.st-none b').evaluateAll(bs => bs.length > 0 && bs.every(b => b.textContent && b.textContent !== '???')) && await dex.locator('.st-none .wipor canvas').first().evaluate(c => !/brightness\(0\)/.test(getComputedStyle(c).filter) && !/brightness\(0\)/.test(getComputedStyle(c.parentNode).filter)), '5.39.0: heroes not met yet show their name and face in the list');
  await tap('.wbbox:not(.wkbox) summary');
  A(await dex.locator('.wbr:visible').count() === 12, 'twelve bonds expand');
  await tap('.wbbox:not(.wkbox) summary');
  await shot('list');
  for (const [key, n] of [['met', 3], ['live', 2], ['aw', 1], ['dead', 1], ['none', total - 3]]) {
    await dex.locator('[data-wistate]').selectOption(key);
    A(await cards.count() === n, key + ' count ' + n);
  }
  await tap('.wiquery [data-wireset]');
  await search.fill('ㅇ ㅅ ㅅ');
  A((await ids()).includes('yisunsin') && await search.evaluate(el => el === document.activeElement), 'initials and focus');
  await search.fill('계백');
  A((await ids()).includes('gyebaek'), 'search finds a hero by name before meeting them (5.30.0: the dex previews everyone)');
  await search.fill('<img src=x onerror=alert(1)>');
  A(await cards.count() === 0 && await dex.locator('.wiempty').isVisible() && !await dex.locator('img').count(), 'empty result is safe');
  await tap('.wiempty button');
  await tap('[data-wipeek]');
  const available = await ev(() => DS.WI_LIST.length);      // 5.30.0: 모두 미리 볼 수 있다
  A(await cards.count() === available, 'preview uses the same rules as the book');
  await dex.locator('[data-wistate]').selectOption('none');
  await tap('[data-wiclass="inf"]');
  A((await cards.count()) === await ev(() => DS.WI_LIST.filter(w => w.cls === 'inf').length) - 2, 'a class tab narrows a search');
  await search.fill('사람이성이다');
  A((await ids()).join() === 'seongdol' && await cards.locator('b').innerText() === '성돌', 'awakened skill search with both filters');
  await search.fill('ㅅㄷ'); await search.press('Enter');
  A((await ids()).includes('seongdol'), 'preview by initials');
  await search.fill('성돌');
  await tap('[data-wiid="seongdol"]');
  A(await dex.locator('.widh b').innerText() === '성돌' && await fit(), 'name follows the public preview');
  await tap('[data-wipick]');
  A(await cards.count() > 1 && await dex.locator('[data-wiid="seongdol"]').isDisabled(), 'one hit opens more candidates, no self pair');
  await search.fill('이순신'); await search.press('Enter');
  await shot('choose');
  await tap('[data-wiid="yisunsin"]');
  const pair = await dex.locator('.wipair').innerText();
  A(await fit() && await ev(text => ['seongdol', 'yisunsin'].every(id => {
    const w = DS.WI[id]; return [w.n, DS.SKILLS[DS.wiUlt(id, false)].name, DS.SKILLS[DS.wiUlt(id, true)].name, w.con.d].every(t => text.includes(t));
  }), pair), 'both people, skills, awakenings and weaknesses fit side by side');
  await shot('compare');
  if (page.viewportSize().height >= 620) {
    const onScreen = await dex.evaluate(el => {
      const b = el.closest('.sb'); b.scrollTop = b.scrollHeight;
      const rect = el.querySelector('.wipairhead').getBoundingClientRect(), box = b.getBoundingClientRect();
      return rect.top >= box.top - 1 && rect.bottom <= box.bottom && el.querySelector('.wipair .btn').getBoundingClientRect().top >= rect.bottom;
    });
    A(onScreen, 'the two names stay above the last comparison row');
    await shot('weakness');
  }
  await tap('[data-show-wi="seongdol"]');
  await page.waitForSelector('.skill-room [data-sr="close"]');
  await page.click('.skill-room [data-sr="close"]');
  A(await dex.locator('.wipair').isVisible(), 'preview closes back onto the comparison');
  await tap('[data-wirepick]'); await tap('[data-wicancel]');
  A(await search.inputValue() === '이순신' && await cards.count() === 1, 'cancel keeps the second search');
  await tap('.wiquery [data-wireset]');
  await tap('[data-wiclass="inf"]');
  await tap('[data-wiid="kimyusin"]');
  await tap('[data-wistep="1"]');
  A(await dex.locator('.widh b').innerText() === '잔 다르크', 'next follows the current order');
  await tap('[data-wistep="-1"]');
  A(await dex.locator('[data-wistep="-1"]').isDisabled(), 'stops at first match');
  await tap('[data-wiback]');
  A(await dex.locator('[data-wiclass="inf"]').getAttribute('aria-pressed') === 'true', 'back keeps the class');
  await tap('.wiquery [data-wireset]');
  const last = cards.last();
  await last.evaluate(el => el.scrollIntoView({block: 'center'}));
  const prev = await scroll();
  await last.click(); await L.sleep(100);
  A(prev > 500 && await scroll() === 0, 'details open at the top');
  await tap('[data-wiback]'); await L.sleep(100);
  A(Math.abs((await scroll()) - prev) < 3, 'the last row returns to the same position');
  A(await ev(() => JSON.stringify(DS.G.save.wi) === window.beforeWI), 'browsing never changes the collection');
  await ev(() => DS.wiDexOpen('gyebaek'));
  A(await dex.locator('.widh b').innerText() === '계백' && await dex.locator('[data-show-wi]').count() === 1, 'a hero not met yet opens with name and preview (5.30.0: the dex previews everyone)');
  await tap('[data-wipick]');
  A(await cards.count() === await cards.locator('canvas').count(), 'direct links also draw the visible portraits on return');
  await tap('[data-wiid="kimyusin"]');
  A(await dex.locator('[data-show-wi]').count() === 2 && (await dex.locator('.wipair').innerText()).includes('계백'), 'comparison shows both sides by name, each with a preview');
  await tap('[data-wiback]');
  A(!await dex.locator('.wipin').isVisible() && await fit(), 'back clears comparison');
};
