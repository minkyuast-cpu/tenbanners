// 5.19.0 운영 우편 종료. 구판에서 받은 보상과 선택 기록은 건드리지 않는다.
'use strict';
module.exports = async function (page, shot, L) {
  const res = await page.evaluate(() => {
    const d = DS, ids = ['thanks273','gold2123','ttuk274','leg2140','wi2210','v3open','parody5110','doom5120','v4open'];
    const fresh = d.newSave('김한울','arc'), bad = [];
    if (fresh.wtk !== 10 || d.giftFresh(fresh) || d.giftInbox(fresh).length) bad.push('start');
    for (let flags = 0; flags < 128; flags++) {
      let s = d.newSave('그날','inf');
      s.ver = '5.17.0'; s.build = '10.17.0'; s.gold = 137; s.tickets = 2 + flags;
      s.wtk = flags % 8; s.ltk = flags % 18; s.pwi = flags % 7;
      if (!(flags % 2)) delete s.wtk;
      s.gotMail = ids.slice(2).filter((id,i) => flags & (1 << i));
      s.pmail = ids.concat(['unknown','ttuk274']).map(id => ({id,tk:777,wtk:32,nw:1}));
      const balances = a => JSON.stringify([a.gold,a.wtk||0,a.ltk||0,a.pwi||0,a.tickets,a.gotMail||[]]);
      const expected = balances(s);
      for(let i = 0; i < 2; i++) {
        s = d.Save.read(JSON.stringify(s));
        if (!s || s.pmail || d.giftFresh(s) || d.giftMail(s) || d.giftInbox(s).length ||
            d.giftClaim(s,ids).length || ids.some(id => d.giftTake(s,id)) || balances(s) !== expected) bad.push(flags);
      }
    }
    delete fresh.wtk;
    if (d.Save.read(JSON.stringify(fresh)).wtk) bad.push('spent');
    return bad;
  });
  L.assert(!res.length, 'all old promotions expired, earned balances and spent tickets survive double reload in 128 combinations ' + res.slice(0,3));
};
