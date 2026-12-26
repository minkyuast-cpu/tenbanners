// 6.8.2 한 사람에게만 가는 편지: 그 이름의 하던 판에만 한 번. 다른 사람과 새 판에는 가지 않는다
'use strict';
module.exports = async function (page, shot, L) {
  const ev = (f, a) => page.evaluate(f, a), A = (c, m) => { if (!c) throw new Error('ASSERT ' + m); console.log('  ok ' + m); };
  await L.newGame(page, { cls: 'inf', plain: true }); await L.closeAll(page);
  // 진짜 편지의 받는 이는 시험에서 바꿔 끼운다
  let c = await ev(() => { const g = DS.GIFT_MAIL.filter(x => x.to)[0]; g.to = DS.giftTo('시험이'); const s0 = DS.G.save, mk = (o) => Object.assign(JSON.parse(JSON.stringify(s0)), { gotMail: DS.GIFT_MAIL.filter(x => !x.to).map(x => x.id), pmail: undefined, ver: '6.8.0' }, o), ids = s => (s.pmail || []).map(m => m.id);
    const out = {}, run = (k, o) => { const s = mk(o); DS.giftMail(s); out[k] = ids(s).indexOf(g.id) >= 0; return s; };
    const s = run('me', { founder: '시험이' }); run('ally', { founder: undefined, ally: '시험이' }); run('other', { founder: '다른이' }); run('late', { founder: '시험이', ver: '6.8.2' }); run('hero', { founder: '다른이', name: '시험이' }); run('br', { founder: '[시험이]' });
    const f = mk({ founder: '시험이', ver: undefined }); DS.giftFresh(f); out.fresh = ids(f).indexOf(g.id) >= 0;
    const g0 = s.gold, m = s.pmail[0]; DS.giftTake(s, g.id); out.plus = s.gold - g0; DS.giftMail(s); out.again = ids(s).length; out.letter = [m.t, m.b, m.from, m.gold].join('|'); return out; });
  A(c.me && c.ally && c.br && !c.other && !c.late && !c.hero && !c.fresh, 'only the running game of that name gets it');
  A(c.plus === 1000000 && c.again === 0, 'one million gold, once'); A(c.letter === '이세계에서 온 편지|열겜에 감사드립니다...|이세계의 관장자 찡규민|1000000', 'the letter: ' + c.letter);
  await ev(() => { const s = DS.G.save, g = DS.GIFT_MAIL.filter(x => x.to)[0]; s.founder = '시험이'; s.ver = '6.8.0'; s.gotMail = DS.GIFT_MAIL.filter(x => !x.to).map(x => x.id); delete s.pmail; s.gold = 1234; DS.giftMail(s); DS.G.quiet = false; DS.showGiftMail(null); }); await L.sleep(700);
  c = await ev(() => { const o = [...document.querySelectorAll('#app .ov:not(.ghost)')].pop(), s = o && o.querySelector('.sheet'); return { t: o ? o.innerText.replace(/\s+/g, ' ') : '', wide: s ? s.scrollWidth > s.clientWidth + 1 : true }; });
  A(/이세계의 관장자 찡규민/.test(c.t) && /열겜에 감사드립니다\.\.\./.test(c.t) && /1,000,000/.test(c.t) && !c.wide, 'the window shows who sent it and the gold (' + c.t.slice(0, 90) + ')'); await shot('letter');
};
