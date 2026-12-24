// 5.15.0 첫 출전. 위인 모집권을 확인하고 영웅관과 지도에서 입구까지 간다.
'use strict';
module.exports = async function (page, shot, L) {
  const ev = (f, a) => page.evaluate(f, a), A = L.assert;
  const click = s => page.click(s, { timeout: 7500 });
  const see = async n => { await L.sleep(510); await shot(n); };
  const fits = sel => ev(s => {
    const nodes = [...document.querySelectorAll(s)];
    return nodes.length > 0 && nodes.every(e => e.scrollWidth <= e.clientWidth + 2 && e.getBoundingClientRect().right <= innerWidth + 1);
  }, sel);
  await click('#btnNew'); await page.fill('#ghName', '새벽'); await ev(() => { DS.startDrawOff = true; });      // 5.36.0: 맹주가 뽑히는 장면은 t_startdraw 가 본다
  await click('.ncard[data-c="arc"]'); await see('start');
  A(await fits('.ngov .ngsb,.ngov .ngl,.ngov .ncard') && await ev(() =>
    document.querySelector('.ncard.on').dataset.c === 'arc' && /영웅관/.test(document.querySelector('.ndet').innerText) &&
    !/시나리오를 깨며/.test(document.querySelector('.ngov').innerText)), 'both names, class and recruitment hint fit');
  await click('#goNew'); await L.sleep(700); await ev(() => { DS.G.quiet = true; DS.G.save.opt.cine = 'off'; });
  await L.closeAll(page);
  A(await ev(() => {
    const s = DS.G.save, t = DS.Save.read(JSON.stringify(s));
    DS.showGiftMail(null);
    return DS.townBadges(s).merc === '' && [s,t].every(x => !('wtk' in x) && !x.pmail && !x.ltk && !x.pwi && x.tickets === 0)
      && !document.querySelector('.gmov,#giftBtn');
  }), 'no tickets, no inbox or popup on a fresh start');
  await ev(() => { DS.G.save.tickets = 12; DS.G.mercSeen = false; }); await L.sleep(700);
  await click('#quest b'); await L.sleep(2000); await see('hall');
  A(await fits('.ov.mercs .sb,.first-team,.first-team>div') && await ev(() =>
    document.querySelectorAll('.first-team .vacant').length === 2 && !!document.querySelector('[data-firstgate="1"]')), 'one member can visit the gate');
  A(await ev(() => {
    const btn = document.querySelector('.ov.mercs [data-pull="1"]');
    const row = document.querySelector('.ov.mercs .gacha .gtk'), title = row.querySelector('.gtx b');
    return btn && /12/.test(btn.textContent) && (innerWidth>innerHeight || btn.getBoundingClientRect().top < innerHeight) &&
      row.scrollWidth<=row.clientWidth+1 && title.getBoundingClientRect().height<=30 && row.getBoundingClientRect().height<112
      && /모집권 12/.test(document.querySelector('.ov.mercs .tkpill').textContent);
  }), 'earned tickets visible in the hall');
  await click('[data-firstgate]');
  await page.waitForSelector('.gate-window #goScn'); await see('gate');
  A(await fits('.gate-window .sb,.gate-window .facts') && await ev(() =>
    DS.G.zone.id === DS.scn(1).zone && !DS.G.scn && document.querySelectorAll('.ov:not(.ghost)').length === 1), 'gate opens once without entering');
  await click('[data-sohall]');
  await page.waitForSelector('.ov.mercs');
  A(await ev(() => !document.querySelector('[data-firstgate]')), 'no second gate inside the hero hall opened from the gate');
  // 맹주와 같은 병과를 골라 주어 빈자리가 그대로인 까닭까지 확인한다.
  A(await ev(() => {
    const s = DS.G.save, recruit = DS.recruitHero, prev = s.tickets, count = DS.barracks(s).length;
    try {
      DS.recruitHero = save => recruit(save, () => .57, { ch:save.chars[save.hero] });
      document.querySelector('.ov.mercs [data-pull="1"]').click();
    } finally { DS.recruitHero = recruit; }
    return DS.barracks(s).length === count+1 && s.tickets === prev-1 && s.party.length === 1 &&
      document.querySelectorAll('.first-team .vacant').length === 2 && /궁병.*막사/.test(document.querySelector('.first-team p').textContent);
  }), 'a second archer goes to the barracks and the hint explains the open seats');
  await L.closeAll(page); await ev(() => DS.openShop('merc')); await L.sleep(400);
  const before = await ev(() => DS.G.save.tickets);
  await click('[data-pull="1"]');
  A(await ev(n => DS.G.save.tickets === n - 1 && DS.Save.read(JSON.stringify(DS.G.save)).tickets === n - 1, before), 'one pull spends exactly one ticket');
  await L.closeAll(page);
  await ev(() => { const s = DS.G.save; s.cleared[1] = 1; DS.updateQuest(); DS.openMenu('map'); });
  await L.sleep(2300); await see('map');
  A(await fits('.menu .map-target,.menu .mapj,.mapj .chipbtn') && await ev(() => {
    const b = document.querySelector('.menu [data-maptarget="2"]'), s = DS.scn(2);
    return b && b.innerText.includes(s.name) && b.innerText.includes(DS.recTag(DS.G.save,s).tag) &&
      b.getBoundingClientRect().bottom < innerHeight && document.querySelectorAll('.menu .msl[data-scn]').length === DS.SCENARIOS.length;
  }), 'next target and difficulty visible, all rows retained');
  await ev(() => { DS.G.ending = true; document.querySelector('[data-maptarget]').click(); DS.G.ending = false; });
  A(await ev(() => !!document.querySelector('.menu [data-maptarget]') && !DS.G.save.pin), 'checks travel limits again when tapped');
  await click('.menu [data-maptarget]');
  await page.waitForSelector('.gate-window #goScn');
  A(await ev(() => !DS.G.scn && document.querySelector('.gate-head h2').textContent === DS.scn(2).name), 'map opens the next gate without starting a fight');
  await L.closeAll(page);
  await ev(() => { DS.pinSet(DS.G.save, 13); DS.openMenu('map'); });
  await see('pin');
  A(await ev(() => {
    const b = document.querySelector('[data-maptarget="13"]');
    return !!b && b.innerText.includes(DS.scn(13).name) && b.innerText.includes('위험');
  }), 'a different selected goal takes priority and warns of danger');
};
