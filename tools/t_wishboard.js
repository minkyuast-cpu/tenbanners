// 5.27.1 영웅관 → 작품 인연 → 네 번째 찜 → 영웅관. 모집하지 않고 순서와 자리를 지킨다.
'use strict';
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = f => page.evaluate(f);
  const tap = async sel => { await page.locator(sel).tap({timeout:16000}); await L.sleep(370); };
  const dex = '.dxhall:not(.ghost) .widex ', work = '.wktrail:not(.ghost) ', board = '.wishboard:not(.ghost) ';
  const bar = '.mercs:not(.ghost) [data-wishbar]', wishes = () => ev(() => DS.wiWishes(DS.G.save).join());
  // 금빛 단추를 지나가는 빛(aSheen)이 단추 밖으로 나가는 동안 scrollWidth 가 커진다. 재는 것은 글자이니 장식은 끈다
  const fits = sel => page.locator(sel).evaluateAll(es => es.length && es.every(e => {
    const r = e.getBoundingClientRect();
    return r.left >= -1 && r.right <= innerWidth + 1 && e.scrollWidth <= e.clientWidth + 1 &&
      (e.tagName !== 'BUTTON' || (r.width >= 44 && r.height >= 44));
  }));
  await L.newGame(page, {cls:'arc', name:'한가람'}); await L.closeAll(page);
  await page.addStyleTag({content:'.btn.gold::after{animation:none!important;display:none!important}'});
  await ev(() => { DS.G.save.opt.cine = 'off'; DS.openShop('merc'); });
  await L.sleep(600);
  A(await fits(bar) && /0\/3/.test(await page.innerText(bar)), '모집 전 빈 찜 세 자리가 보인다');
  await tap(bar);
  A(await page.getAttribute(dex+'[data-wipeek]', 'aria-pressed') === 'true' &&
    !await page.locator(dex+'.wicard:not([hidden]):not(.wican).st-none').count(), '이름을 볼 수 있는 위인부터 고른다');
  const query = page.locator(dex+'input');
  await query.fill('새벽 수호대');
  await tap(dex+'[data-wiid=dalma]'); await tap(dex+'.wklink');
  A(await fits(work+'button') && await page.locator(work+'[data-wkstar]').count() === 4, '기술과 찜은 서로 다른 단추다');
  await tap(work+'[data-wkcompare]');
  A(!await page.locator(work+'[data-wkstar]:visible').count(), '비교할 때는 찜을 건드리지 않는다');
  await tap(work+'[data-wkcompare]');
  // 찜이 실제로 들어온 뒤에 다음 것을 누른다 (기계가 바쁘면 370ms 안에 화면이 다시 그려지지 않아 다음 누름이 헛돈다)
  for (const id of ['dalma','seongdol','bitna']) { await tap(work+'[data-wkstar='+id+']'); for (let i = 0; i < 15 && (await wishes()).split(',').indexOf(id) < 0; i++) await L.sleep(200); }
  const first = 'dalma,seongdol,bitna';
  A(await wishes() === first && await fits(work+'button'), '작품에서 셋을 바로 찜한다');
  await shot('roster');
  const swap = work+'[data-wkstar=byeol]';
  await tap(swap);
  A(await fits(board+'.sheet, '+board+'.sb, '+board+'button') && await page.locator(board+'[data-wishslot]').count() === 3 &&
    /별하/.test(await page.innerText(board+'.wishnew')), '교체할 사람을 고르기 전에는 그대로 둔다');
  await shot('swap');
  await tap(board+'[data-close]');
  A(await wishes() === first && await page.locator(swap).evaluate(e=>document.activeElement===e), '취소하면 누르던 자리로 돌아온다');
  await tap(swap);
  await ev(() => DS.G.save.wi.w.reverse());
  await tap(board+'[data-wishslot="1"]');
  A(await wishes() === 'bitna,seongdol,dalma', '고르던 중 명단이 달라지면 교체하지 않는다');
  await ev(() => DS.G.save.wi.w.reverse());
  await tap(swap); await tap(board+'[data-wishslot="1"]');
  A(await wishes() === 'dalma,byeol,bitna' && await page.getAttribute(swap,'aria-pressed') === 'true' &&
    await page.getAttribute(work+'[data-wkstar=seongdol]','aria-pressed') === 'false', '가운데 자리만 바꾼다');
  await tap(work+'[data-close]');
  A(await page.getAttribute(dex+'[data-wiwish]','aria-pressed') === 'true', '열려 있던 상세에도 반영한다');
  await tap(dex+'[data-wiback]');
  A(await query.inputValue() === '새벽 수호대' && await page.locator(dex+'.wished:visible').count() === 3, '검색과 표가 남는다');
  await tap(dex+'[data-wiid=seongdol]'); await tap(dex+'[data-wiwish]');
  await tap(board+'[data-wishslot="2"]');
  A(await wishes() === 'dalma,byeol,seongdol' && await page.getAttribute(dex+'[data-wiwish]','aria-pressed') === 'true', '상세에서도 한 자리를 고른다');
  await tap('.dxhall:not(.ghost) .sfoot [data-close]');
  A(/달마루 · 별하 · 성돌/.test(await page.innerText(bar)) && /찜 3명/.test(await page.innerText('.mercs .wipity')) &&
    await ev(() => { const s=DS.G.save, r=DS.Save.read(localStorage.getItem(DS.Save.KEY));
      return r.wi.w.join() === s.wi.w.join() && !('wtk' in s) && s.tickets === 0 && !s.wi.p && !s.wi.t;
    }), '영웅관을 다시 열지 않아도 맞고 모집 횟수와 표는 그대로다');
  await tap(bar); await L.sleep(1800);
  A(await fits(board+'.sheet, '+board+'.sb, '+board+'button') && /10% 확률로 찜한 후보 중 한 명이 와요\. 30번 안에는 꼭 와요/.test(await page.innerText(board+'.sb')), '위인이 올 때의 확률을 안내한다');
  await shot('hall');
  await tap(board+'[data-wishslot="1"]');
  A(await wishes() === 'dalma,seongdol' && /찜 2명/.test(await page.innerText('.mercs .wipity')), '모집 전에 한 명만 풀 수 있다');
  await tap(bar); await tap(board+'[data-wishfind]');
  A(await page.locator(dex+'.wished:visible').count() === 2, '고르기로 돌아가면 두 명이 남는다');
  await ev(() => {
    DS.ui.closeAll();
    const s=DS.G.save;
    for (const id of ['dalma','seongdol','seongdol']) DS.recruitHero(s,null,{wi:id});
    DS.wiSync(s);
    s.wi.w = ['dalma','bitna','byeol'];
    DS.openShop('merc');
  });
  await L.sleep(600); await tap(bar);
  A(await page.locator(board+'.wishbond').count() === 2 && /각성/.test(await page.innerText(board+'[data-wishslot="0"]')) &&
    await fits(board+'button'), '각성 후보와 한 명만 더 오면 맺어지는 인연을 구별한다');
  await shot('bond');
  A(await ev(() => {
    const s=DS.G.save, before=s.wi.w.join(), secret=DS.wiDex(s).find(r=>r.st==='none' && !DS.wiShelfRows().some(x=>x.w.id===r.w.id));
    // 5.35.0: 각성한 위인은 더 젊어질 수 없을 때만 거절한다 (또 오면 젊어지므로). 성돌을 열여섯 살로 두고 거절을, 마흔 살로 두고 받아들임을 본다
    const m=s.mercs.find(x=>x.wi==='seongdol'), by0=m.by, Y=DS.AGE.year; m.by=s.cal.t-16.5*Y;
    const bad=['seongdol','bitna','unknown'].some(id=>DS.wiWishReplace(s,'dalma',id)), kept=s.wi.w.join()===before;
    m.by=s.cal.t-40.5*Y; const ok=DS.wiWishReplace(s,'dalma','seongdol'), now=s.wi.w.join(); s.wi.w=before.split(','); m.by=by0;
    // 5.30.0: 도감이 모든 위인을 미리 보여 주므로 숨은 이름은 이제 없다
    return !bad && kept && ok && now==='seongdol,bitna,byeol' && !DS.wiWishReplace(s,'missing','dalma') && !secret;
  }), '더 젊어질 수 없는 각성 위인, 중복, 잘못된 자리는 거절하고 젊어질 수 있는 각성 위인은 받는다. 숨은 이름은 이제 없다');
  console.log('PASS t_wishboard');
};
