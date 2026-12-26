// 6.4.0 옛사람 단짝: 역사와 옛이야기 속의 짝. 처음 맺어질 때 서로 한마디씩 하고, 들은 말은 도감에 남는다.
'use strict';
module.exports = async function (page, shot, L) {
  const ev = (f, a) => page.evaluate(f, a), A = (c, m) => { if (!c) throw new Error('ASSERT ' + m); console.log('  ok ' + m); };
  await L.newGame(page, { cls: 'inf', plain: true }); await L.closeAll(page);
  let c = await ev(() => { const D = DS.WI_DUO.filter(b => b.old), all = DS.WI_DUO, ids = [].concat(...all.map(b => b.ids)), txt = D.map(b => [b.work, b.n, b.fl].concat(b.talk.map(t => t[1])).join(' ')).join(' ');
    return { n: D.length, talk: D.every(b => b.talk.length === b.ids.length && b.talk.every((t, i) => t[0] === b.ids[i] && DS.WI[t[0]] && t[1].length <= 40)), dup: ids.length !== new Set(ids).size, keys: new Set(all.map(b => b.k)).size === all.length, bad: /[—–]|위력|undefined/.test(txt) || /대장(?!간|장)/.test(txt), pan: DS.wbByKey('d_never').ids.indexOf('peterpan') >= 0, never: DS.wbByKey('d_never').ids.length }; });
  A(c.n === 21 && c.talk && !c.dup && c.keys && !c.bad, c.n + ' old pairs, one short line for each person, nobody in two pairs');
  A(c.pan && c.never === 3, 'Peter Pan joins the Neverland pair');
  const add = ids => ev(ids => { const s = DS.G.save; s.gotMail = (s.gotMail || []).concat((DS.GIFT_MAIL || []).map(g => g.id)); delete s.pmail; if (!s.wi || typeof s.wi !== 'object') s.wi = { p: 0, t: 0, o: {}, h: [] }; s.wi.o = s.wi.o || {};
    ids.forEach(id => { const m = DS.addMerc(s, 'm_sword', 5, 0); m.o = 0; m.sb = 1; m.wi = id; m.n = DS.WI[id].n; s.wi.o[id] = { n: 1, live: 1 }; }); DS.mercTidy(s); }, ids);
  await add(['sejong', 'caesar']);
  c = await ev(() => { const s = DS.G.save; return [DS.wbOn(s, DS.wbByKey('h_clock')), DS.wbTalk(s, DS.wbByKey('h_clock')), DS.wbOn(s, DS.wbByKey('h_king'))]; });
  A(!c[0] && c[1] === '' && !c[2], 'one alone says nothing');
  // 만나기 전의 도감: 말은 아직 안 보이고, 나눈다는 것만 알려 준다
  const book = k => ev(async k => { DS.ui.closeAll(); DS.wiDexOpen(); await new Promise(r => setTimeout(r, 500)); const b = document.querySelector('.widex .wkduo [data-work="' + k + '"]'); b.closest('details').open = true; b.click(); await new Promise(r => setTimeout(r, 500)); const o = document.querySelector('.wktrail'); return { t: o.innerText.replace(/\s+/g, ' '), p: o.querySelectorAll('.wbtalk p').length, wide: o.scrollWidth > o.clientWidth + 1 }; }, k);
  c = await book('h_clock'); A(c.p === 0 && /서로 한마디씩 해요/.test(c.t) && !/물이 알아서/.test(c.t) && !c.wide, 'before they meet the page only hints at the talk');
  await ev(() => DS.ui.closeAll()); await add(['jangyeongsil', 'napoleon']);
  c = await ev(() => { const s = DS.G.save, d = document.createElement('div'), f = k => { d.innerHTML = DS.wbTalk(s, DS.wbByKey(k)); return [...d.querySelectorAll('b')].map(b => b.textContent).join(); }; return [DS.wbOn(s, DS.wbByKey('h_clock')), f('h_clock'), DS.wbOn(s, DS.wbByKey('h_king')), f('h_king')]; });
  A(c[0] && c[1] === '세종대왕,장영실' && c[2] && c[3] === '율리우스 카이사르,나폴레옹', 'only those who are here speak, in order (' + c[1] + ' / ' + c[3] + ')');
  await ev(() => { DS.G.quiet = false; DS.wbForce = true; DS.G.save.opt.cine = 'full'; DS.wbShow(DS.wbByKey('h_clock')); }); await L.sleep(2800);
  c = await ev(() => { const o = document.querySelector('.wbcutov'), r = o.querySelector('.wicin').getBoundingClientRect(), p = [...o.querySelectorAll('.wbtalk p')]; return { t: o.innerText.replace(/\s+/g, ' '), n: p.length, seen: p.every(x => +getComputedStyle(x).opacity > 0.95), fit: r.left >= 0 && r.right <= innerWidth + 0.5 && r.top >= 0 && r.bottom <= innerHeight && p.every(x => x.scrollWidth <= x.clientWidth + 1) }; });
  A(c.n === 2 && c.seen && c.fit && /경복궁의 단짝/.test(c.t) && /몇 시인지/.test(c.t) && /종을 치게/.test(c.t), 'the scene shows both lines (' + c.t.slice(0, 60) + ')');
  await shot('scene');
  await ev(() => { const o = document.querySelector('.wbcutov'); o.wbEnd(); }); await L.sleep(400);
  await ev(() => { DS.wbShow(DS.wbByKey('h_king')); }); await L.sleep(2800); await shot('scene_three'); await ev(() => { document.querySelector('.wbcutov').wbEnd(); DS.wbForce = false; DS.G.quiet = true; DS.G.save.wtr = ['h_clock']; }); await L.sleep(400);
  c = await book('h_clock'); A(c.p === 2 && /물이 알아서/.test(c.t) && !c.wide, 'what they said stays in the dex'); await shot('book');
  // 장면이 없는 단짝은 예전 그대로
  // 8.6.0 작품 단짝도 모두에게 한마디. 장면에서는 셋까지
  c = await ev(() => { const D = DS.WI_DUO.filter(b => !b.old), txt = D.map(b => b.talk.map(t => t[1]).join(' ')).join(' '); return { n: D.length, all: D.every(b => b.talk.length === b.ids.length && b.ids.every(id => b.talk.some(t => t[0] === id)) && b.talk.every(t => t[1].length <= 32)), bad: /[—–]|위력|undefined/.test(txt) || /대장(?!간|장)/.test(txt), none: DS.wbTalk(DS.G.save, DS.wbByKey('d_toy')) === '' }; });
  A(c.n === 17 && c.all && !c.bad && c.none, c.n + ' work pairs: every member has a line');
  await add(['saita', 'king', 'mumen', 'tatsumaki', 'garou']); await ev(() => { DS.ui.closeAll(); DS.G.quiet = false; DS.wbForce = true; DS.wbShow(DS.wbByKey('d_hero')); }); await L.sleep(2800); await shot('work_five');
  c = await ev(() => { const o = document.querySelector('.wbcutov'), r = o.querySelector('.wicin').getBoundingClientRect(); return { n: o.querySelectorAll('.wbtalk p').length, fit: r.top >= 0 && r.bottom <= innerHeight && r.left >= 0 && r.right <= innerWidth + 0.5 }; }); A(c.n === 3 && c.fit, 'five heroes: three lines, still fits');
};
