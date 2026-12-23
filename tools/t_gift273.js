// 5.19.0 운영 우편 종료. 구판에서 받은 보상과 선택 기록은 건드리지 않는다.
'use strict';
module.exports = async function (page, shot, L) {
  const res = await page.evaluate(() => {
    const d = DS, ids = ['thanks273','gold2123','ttuk274','leg2140','wi2210','v3open','parody5110','doom5120','v4open'];
    const fresh = d.newSave('김한울','arc'), bad = [];
    if (fresh.tickets !== 12 || 'wtk' in fresh || d.giftFresh(fresh) || d.giftInbox(fresh).length) bad.push('start');      // 5.32.0: 모집권은 한 가지 (12장)
    for (let flags = 0; flags < 128; flags++) {
      let s = d.newSave('그날','inf');
      s.ver = '5.17.0'; s.build = '10.17.0'; s.gold = 137; s.tickets = 2 + flags;
      s.wtk = flags % 8; s.ltk = flags % 18; s.pwi = flags % 7;
      if (!(flags % 2)) delete s.wtk;
      s.gotMail = ids.slice(2).filter((id,i) => flags & (1 << i));
      s.pmail = ids.concat(['unknown','ttuk274']).map(id => ({id,tk:777,wtk:32,nw:1}));
      // 5.32.0: 옛 저장의 위인 모집권과 전설 영웅 모집권은 영웅 모집권으로 합쳐진다. 합친 수가 그대로인지 본다
      const balances = a => JSON.stringify([a.gold,a.pwi||0,(a.tickets||0)+(a.wtk||0)+(a.ltk||0),a.gotMail||[]]);
      const expected = balances(s);
      for(let i = 0; i < 2; i++) {
        s = d.Save.read(JSON.stringify(s));
        if (!s || s.pmail || d.giftFresh(s) || d.giftMail(s) || d.giftInbox(s).length ||
            d.giftClaim(s,ids).length || ids.some(id => d.giftTake(s,id)) || balances(s) !== expected || 'wtk' in s || 'ltk' in s) bad.push(flags);
      }
    }
    fresh.tickets = 0;
    if (d.Save.read(JSON.stringify(fresh)).tickets) bad.push('spent');
    return bad;
  });
  L.assert(!res.length, 'all old promotions expired, earned balances and spent tickets survive double reload in 128 combinations ' + res.slice(0,3));
};
