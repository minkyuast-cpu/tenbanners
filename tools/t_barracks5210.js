// 막사에서 위인과 전설을 가려 고르고, 확인하는 동안 명단이 바뀌면 교환을 멈춘다.
'use strict';
module.exports = async function (page, shot, L) {
  const ev = (f, a) => page.evaluate(f, a), A = L.assert;
  const tap = async sel => { await page.click(sel); await L.sleep(250); };
  await L.newGame(page, { cls: 'inf', name: '한울' });
  await L.closeAll(page);
  const init = await ev(() => {
    const s = DS.G.save;
    DS.G.quiet = true;
    const mk = (g, wi, lock) => {
      const m = DS.addMerc(s, 'm_sword', g, 0);
      m.sb = 1; m.o = 0;
      if (wi) { m.wi = wi.id; m.n = wi.n; }
      if (lock) m.lk = 1;
      return m.id;
    };
    const wis = DS.WI_LIST.filter(w => w.cls === 'inf').slice(0, 8);
    const wi = wis.slice(0, 7).map(w => mk(5, w));
    const locked = mk(5, wis[7], true);
    const legends = [5, 5, 5].map(g => mk(g));
    [1, 2, 3, 4, 1, 2, 3, 4].forEach(g => mk(g));
    DS.mercTidy(s); DS.ui.closeAll(); DS.openMenu('party');
    return { wi, locked, legends, count: DS.barracks(s).length, tk: s.tickets, wtk: s.wtk };
  });
  await L.sleep(500);
  await tap('[data-bsel]');
  const view = () => ev(() => {
    const q = s => document.querySelector('.bar-select ' + s);
    const rows = q('.bpick'), list = rows.getBoundingClientRect(), first = rows.firstElementChild.getBoundingClientRect();
    const actions = q('.bselgo').getBoundingClientRect();
    return {
      first: first.top >= list.top - 1 && first.bottom <= list.bottom + 1,
      fit: actions.bottom <= innerHeight + 1 && actions.right <= innerWidth + 1 && rows.scrollWidth <= rows.clientWidth + 1 &&
        q('.sb').scrollWidth <= q('.sb').clientWidth + 1 && (actions.top >= list.bottom || actions.left >= list.right),
      ids: Array.from(rows.querySelectorAll('.brow.on[aria-checked="true"]'), el => +el.dataset.bpick),
      hint: q('.bswh').textContent, wi: q('[data-bq="wi"]').innerText, active: q('[data-bq="wi"]').getAttribute('aria-pressed'), g5: q('[data-bq="g5"]').innerText,
      traits: rows.querySelectorAll('[data-bpick] .btrait').length, off: q('[data-bswap]').disabled
    };
  });
  let c = await view();
  A(c.first && c.fit && c.off, '처음부터 첫 사람과 조작 단추가 보인다');
  A(c.wi === '위인 7' && c.g5 === '전설 3' && c.traits === 7, '등급이 같아도 위인을 따로 세고 특색을 보여 준다');
  A(await ev(id => !document.querySelector('[data-bpick="' + id + '"]') && !!document.querySelector('.bpick .no:disabled'), init.locked), '잠근 위인은 빠진다');
  await tap('[data-bq="g5"]'); c = await view();
  const onlyLegends = v => v.active === 'false' && v.ids.length === 3 && v.ids.every(id => init.legends.includes(id));
  A(onlyLegends(c) && c.off && /2명 더/.test(c.hint), '전설을 고르면 위인은 따라오지 않는다');
  await tap('[data-bq="wi"]'); c = await view();
  A(c.fit && !c.off && c.active === 'true' && c.ids.length === 10 && /모집권 2장/.test(c.hint) && /위인 7명이 포함돼요/.test(c.hint), '열 명을 보내면 모집권 두 장이고, 위인 일곱이 섞였다고 알린다 (5.32.0: 모집권은 한 가지)');
  await shot('ten');
  await tap('[data-bq="keepwi"]');
  A(onlyLegends(await view()), '위인만 빼고 나머지 선택은 그대로 둔다');
  await tap('[data-bq="wi"]');
  await tap('[data-bswap]');
  A(await ev(() => {
    const box = document.querySelector('.mswapbox'), r = box.getBoundingClientRect();
    return box.querySelectorAll('.mlist .wi').length === 7 && box.querySelectorAll('.mlist li').length === 10 &&
      [...box.querySelectorAll('button')].every(b => b.getBoundingClientRect().bottom <= Math.min(innerHeight, r.bottom) + 1 && b.scrollWidth <= b.clientWidth + 1);
  }), '확인 창에서 위인을 구별하고, 취소와 교환 단추가 함께 보인다');
  await shot('confirm');
  // 열 명 중 다섯을 잠그면 나머지 다섯만으로도 교환은 가능하지만, 확인했던 명단과 다르다.
  await ev(ids => DS.G.save.mercs.forEach(m => { if (ids.includes(m.id)) m.lk = 1; }), init.wi.slice(0, 5));
  await tap('#yesSwap');
  A(await ev(a => {
    const s = DS.G.save;
    return DS.barracks(s).length === a.count && s.tickets === a.tk && s.wtk === a.wtk &&
      document.querySelectorAll('.bpick .no').length === 6 && !document.querySelector('.bpick .on');
  }, init), '확인 중 다섯 명의 잠금이 바뀌면 누구도 보내지 않고 명단을 다시 연다');
  await tap('[data-bend]');
  A(await ev(() => !document.querySelector('.bar-select') && !!document.querySelector('[data-bsel]') && !!document.querySelector('.menu .sfoot [data-gohall]')), '막사로 돌아오면 영웅관으로 갈 수 있다');
  console.log('PASS t_barracks5210');
};
