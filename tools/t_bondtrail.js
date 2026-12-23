// 도감 안에서 작품을 찾아 비교하고 돌아온다. 막사의 선택으로 인연이 풀리는지도 미리 확인한다.
'use strict';
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (fn, arg) => page.evaluate(fn, arg);
  const tap = async sel => { await page.locator(sel).first().tap({ timeout: 16000 }); await L.sleep(330); };
  const dex = '.dxhall:not(.ghost) .widex ', book = '.wktrail:not(.ghost) ', pair = '.sg-stage:not(.ghost) ';
  const ids = sel => page.locator(sel).evaluateAll(es => es.map(e => e.dataset.wiid || e.dataset.person || e.dataset.wkmember));
  const fits = sel => page.locator(sel).evaluateAll(es => es.length && es.every(e => {
    const r = e.getBoundingClientRect();
    return r.left >= -1 && r.right <= innerWidth + 1 && e.scrollWidth <= e.clientWidth + 1;
  }));
  await page.waitForSelector('#s-title:not(.tin) #btnNew');
  await page.evaluate(() => { DS.skillHall(); }); await tap('[data-sr=find]');
  await page.locator('.sg-book input').fill('ㅅㅂ ㅅㅎㄷ');
  A((await ids('.sg-book [data-person]:visible')).length === 4, '첫 화면에서 작품 초성으로 찾는다');
  await tap('.sg-book [data-close]'); await tap('[data-sr=close]');
  await L.newGame(page, {cls:'inf', name:'한이음'}); await L.closeAll(page);
  await ev(() => { DS.G.quiet = true; DS.G.save.opt.cine = 'off'; DS.wiDexOpen(); });
  await L.sleep(420);
  const query = page.locator(dex+'input');
  await tap(dex+'.wkbox summary');
  await query.fill('달마루');
  A(!await page.locator(dex+'.wbbox:visible').count() && await page.locator(dex+'.wicard:visible').count() === 1, '펼친 인연이 검색 결과를 가리지 않는다');
  await query.fill('새벽 수호대');
  A((await ids(dex+'.wicard:visible')).sort().join() === 'bitna,byeol,dalma,seongdol', '작품 이름으로 네 명을 찾는다');
  await shot('search');
  await tap(dex+'[data-wiid=dalma]'); await tap(dex+'.wklink');
  A((await ids(book+'[data-wkmember]')).length === 4 && await page.locator(book+'.wkpanel').innerText().then(t=>t.includes('3명 더')), '위인 설명에서 작품의 후보와 조건을 본다');
  await tap(book+'[data-wkmember=dalma]');
  A((await page.locator(pair+'[data-move]').evaluateAll(es=>es.map(e=>e.dataset.move))).join() === 'w_dalma,w_dalma_x', '한 명이면 기본과 각성을 본다');
  await tap(pair+'[data-close]'); await tap(book+'[data-close]'); await tap(dex+'[data-wiback]');
  A(await query.inputValue() === '새벽 수호대', '작품과 기술 구경을 닫아도 검색 조건이 남는다');
  await tap(dex+'.wiquery [data-wireset]');
  A(await page.locator(dex+'.wkbox[open]').count() === 1, '조건을 지우면 인연 목록이 다시 펼쳐진다');
  // 5.30.0: 도감이 모든 위인을 미리 보여 준다. 숨은 위인은 없고, 명단에는 그 작품의 모두가 이름과 함께 나온다
  const whole = await ev(() => {
    const known = DS.wiShelfRows().map(r=>r.w.id), B = DS.WI_WORK.find(b => b.k === 'w_op');
    return {k:B.k, n:B.ids.length, all:DS.WI_WORK.every(b => b.ids.every(id=>known.includes(id)))};
  });
  await tap(dex+'[data-work="'+whole.k+'"]');
  const shown = await ids(book+'[data-wkmember]');
  A(whole.all && shown.length === whole.n && shown.includes('luffy') && !await page.locator(book+'.wksecret').count(), '숨은 위인이 없다. 명단에 그 작품의 모두가 나온다');
  await tap(book+'[data-close]');
  const team = await ev(() => {
    DS.ui.closeAll();
    const s = DS.G.save;
    const ms = ['seongdol','dalma'].map(id => {
      const m = DS.addMerc(s, 'm_sword', 5, 0); m.o=0; m.sb=1; m.wi=id; m.n=DS.WI[id].n; return m.id;
    });
    DS.wiRec(s).o.byeol = {n:1, live:0, d:1};
    DS.mercTidy(s); DS.wiDexOpen();
    return {ms, snap:JSON.stringify([s.wi,s.wtr,s.wtk,s.tickets])};
  });
  await L.sleep(430); await tap(dex+'.wkbox summary');
  A(await page.locator(dex+'.wkbox .wbr').first().getAttribute('data-work') === 'w_dawn', '두 명이 모인 작품이 먼저 온다');
  await tap(dex+'.wknear');
  A(await fits(book+'[data-wkmember], '+book+'.sfoot button') && await page.locator(book+'.lit').count() === 2 &&
    (await page.locator(book+'.wkpanel').innerText()).includes('한 명 더') && (await page.locator(book+'[data-wkmember=byeol]').innerText()).includes('떠남'), '떠난 위인은 세지 않고 남은 자리와 후보를 보여 준다');
  await shot('near');
  await tap(book+'[data-wkcompare]'); await tap(book+'[data-wkmember=seongdol]');
  await tap(book+'[data-wkmember=seongdol]');
  A(!await page.locator(pair).count() && !await page.locator(book+'[aria-pressed=true]').count(), '같은 위인을 두 번 누르면 선택을 푼다');
  await tap(book+'[data-wkmember=dalma]'); await tap(book+'[data-wkmember=bitna]');
  A((await page.locator(pair+'[data-move]').evaluateAll(es=>es.map(e=>e.dataset.move))).join() === 'w_dalma,w_bitna', '우리 집 위인과 후보의 기술을 함께 본다');
  await tap(pair+'[data-close]'); await tap(book+'[data-close]');
  A(await ev(() => { const s=DS.G.save;return JSON.stringify([s.wi,s.wtr,s.wtk,s.tickets]); }) === team.snap, '인연의 첫 장면과 위인 기록, 모집권을 건드리지 않는다');
  const more = await ev(() => {
    DS.ui.closeAll(); const s=DS.G.save;
    const ms=['bitna','byeol','','',''].map(id=>{
      const m=DS.addMerc(s,'m_sword',id?5:1,0);m.sb=1;m.o=0;
      if (id) {m.wi=id;m.n=DS.WI[id].n;} return m.id;
    });
    DS.mercTidy(s); DS.openMenu('party'); return ms;
  });
  await L.sleep(420); await tap('[data-bsel]');
  const pick = id => tap('[data-bpick="'+id+'"]');
  await pick(team.ms[0]); await tap('[data-bgo]');
  A(!await page.locator('.mfirebox .wkloss').count(), '넷 중 한 명만 보내면 경고하지 않는다');
  await tap('.mfirebox [data-close]'); await pick(team.ms[1]); await tap('[data-bgo]');
  A((await page.locator('.mfirebox .wkloss').innerText()).includes('새벽 수호대 · 4명 → 2명'), '여럿을 방출할 때 풀리는 인연을 보여 준다');
  await tap('.mfirebox [data-close]');
  for (const id of more.slice(2)) await pick(id);
  await tap('[data-bswap]');
  A((await page.locator('.mswapbox .wkloss').innerText()).includes('4명 → 2명') && await fits('.mswapbox .wkloss, .mswapbox button'), '교환 전에도 실제로 남을 인원과 경고를 확인한다');
  await shot('notice');
  const prev = await ev(() => {
    const s=DS.G.save, m=s.mercs.find(m=>m.wi==='byeol');
    s.mercs.splice(s.mercs.indexOf(m),1);
    return [s.mercs.length,s.tickets,s.wtk].join();
  });
  await tap('#yesSwap');
  A(await ev(()=>{const s=DS.G.save;return [s.mercs.length,s.tickets,s.wtk].join();})===prev, '확인하는 사이에 남을 인원이 바뀌면 보내지 않는다');
};
