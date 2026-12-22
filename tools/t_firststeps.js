// 5.15.0 첫 출전. 우편을 미뤘다가 받고 영웅관과 지도에서 입구까지 간다.
'use strict';
module.exports = async function (page, shot, L) {
  const ev = (f, a) => page.evaluate(f, a), A = L.assert;
  const click = s => page.click(s, { timeout: 7500 });
  const see = async n => { await L.sleep(510); await shot(n); };
  const fits = sel => ev(s => {
    const nodes = [...document.querySelectorAll(s)];
    return nodes.length > 0 && nodes.every(e => e.scrollWidth <= e.clientWidth + 2 && e.getBoundingClientRect().right <= innerWidth + 1);
  }, sel);
  await click('#btnNew'); await page.fill('#cmdName', '김한울'); await page.fill('#ghName', '새벽');
  await click('.ncard[data-c="arc"]'); await see('start');
  A(await fits('.ngov .ngsb,.ngov .ngl,.ngov .ncard') && await ev(() =>
    document.querySelector('.ncard.on').dataset.c === 'arc' && /영웅관/.test(document.querySelector('.ndet').innerText) &&
    !/시나리오를 깨며/.test(document.querySelector('.ngov').innerText)), 'both names, class and recruitment hint fit');
  await click('#goNew'); await L.sleep(700); await ev(() => { DS.G.quiet = true; });
  await L.closeAll(page);
  const before = await ev(() => {
    const s = DS.G.save, t = DS.Save.read(JSON.stringify(s)), hash = JSON.stringify([s.tickets,s.pmail,s.gotMail]);
    const nw = t.pmail.length === 7 && t.pmail.every(m => m.nw === 1);
    const p = JSON.parse(JSON.stringify(t));
    p.pmail[0].tk = 777; p.pmail.push({ id:'ttuk274', tk:999 },{ id:'bad' });
    p.gotMail = ['wi2210']; p.tickets = 0; p.wtk = 0;
    const got = DS.giftClaim(p, ['ttuk274','ttuk274','wi2210','bad']);
    const again = DS.giftTake(p, 'ttuk274');
    DS.showGiftMail(null);
    return { nw, hash, tk:s.tickets, clean:got.length === 1 && !again && !p.wtk && p.tickets === 10 && p.pmail.length === 5 };
  });
  A(before.nw && before.clean, 'all seven keep their new game flag, forged amounts and duplicate claims are ignored');
  await see('mail');
  A(await fits('.gmov .sb,.gmov .gift-sum,.gmov .sfoot,.gmov summary') && await ev(() => {
    const b = document.querySelector('.gmov [data-gmall]').getBoundingClientRect();
    return b.height >= 40 && b.bottom <= innerHeight + 1 && document.querySelectorAll('.gmov details').length === 7;
  }), 'mail and claim button fit');
  await click('.gmov [data-close]'); await L.sleep(360);
  A(await ev(h => {
    DS.giftAuto(); const s = DS.G.save;
    return !document.querySelector('.ov.gmov') && JSON.stringify([s.tickets,s.pmail,s.gotMail]) === h;
  }, before.hash), 'later leaves every letter and balance unchanged');
  await ev(() => { DS.showGiftMail(null); });
  await click('.letter:nth-of-type(4) summary');
  await click('.gmov [data-gmtake="v3open"]');
  await page.waitForSelector('.gmov .letter:nth-of-type(7)', {state:'detached', timeout:5000});
  A(await ev(n => {
    const s = DS.G.save;
    return s.tickets === n+30 && s.ltk === 3 && s.pmail.length === 6 && !s.pmail.some(m => m.id === 'v3open');
  }, before.tk), 'taking one specific letter leaves the others');
  await ev(() => { const b = document.querySelector('[data-gmall]'); b.click(); b.click(); });
  await page.waitForSelector('.gmov', { state:'detached', timeout:5000 });
  A(await ev(n => {
    const st = localStorage.getItem(DS.Save.KEY), t = DS.Save.read(st);
    return [DS.G.save,JSON.parse(st),t,DS.Save.read(JSON.stringify(t))].every(s =>
      !s.pmail && s.tickets === n+80 && s.wtk === 7 && s.pwi === 6 && s.ltk === 17 && new Set(s.gotMail).size === 7);
  }, before.tk), 'all balances persist through two reloads, including the reserved tickets');
  await click('#quest b'); await L.sleep(2000); await see('hall');
  A(await fits('.ov.mercs .sb,.first-team,.first-team>div') && await ev(() =>
    document.querySelectorAll('.first-team .vacant').length === 2 && !!document.querySelector('[data-firstgate="1"]')), 'one member can visit the gate');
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
