// 2.24.0 시험: 위인은 어디서나 빨강 (부를 때만이 아니라 막사 · 맹주 · 쓰러진 뒤 · 가계도) · 맹주 자리를 이어도 위인 그대로 (모습 · 필살기 · 도감)
//   H=844 OUT=<폴더> node tools/shot.js tools/t_wired224.js
'use strict';
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  const errs = []; page.on('pageerror', e => errs.push(String(e && e.message || e)));
  await L.newGame(page, { cls: 'inf', name: '한울', plain: true });      // 5.37.0: 목록의 첫 위인을 새로 데려오는 시험이라 맹주는 위인이 아닌 사람으로
  await L.edit(page, function () { ['tele', 'combat', 'taunt', 'mdead', 'idle', 'stance', 'shade', 'trio'].forEach(function (k) { s.seen[k] = 1; }); s.opt.cine = 'off'; s.gold = 1e7; s.cineQ = []; s.news = []; });
  const tabFr = async (tab) => {
    await ev((tab) => { DS.ui.closeAll(); DS.G.quiet = true; DS.openMenu(tab); }, tab); await sleep(900);
    return ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(); if (!o) return null;
      return { fr: [].slice.call(o.querySelectorAll('.gfr.g5[data-gp]')).map(function (e) { return e.getAttribute('data-gp') + (e.classList.contains('wi') ? ':wi' : ':gold'); }),
        bd: [].slice.call(o.querySelectorAll('.gbdg.g5')).map(function (e) { return e.textContent + (e.classList.contains('wi') ? ':wi' : ''); }) }; });
  };
  // ① 막사의 위인: 테 · 등급 표가 빨강 (금빛 전설이 아니다)
  let c = await ev(() => { var s = DS.G.save, r = DS.recruitHero(s, null, { wi: DS.WI_LIST[0].id }); DS.Save.write ? DS.Save.write(s) : 0; return { mid: r.m.id, wi: r.m.wi, cls: DS.gfrCls(5, { who: 'm' + r.m.id }), red: DS.WI_COL }; });
  const mid = c.mid, wid = c.wi;
  A(/\bwi\b/.test(c.cls) && c.red === '#ff6f61', 'a 위인 frame is red from the moment it is drawn ' + JSON.stringify(c));
  c = await tabFr('party'); await shot('party_wi');
  A(c && c.fr.indexOf('m' + mid + ':wi') >= 0 && !c.fr.some(x => x === 'm' + mid + ':gold'), 'party tab: the 위인 frame is red ' + JSON.stringify(c));
  // ② 맹주 자리를 넘겨받는다 (넘김): 위인 칸 · 모습 · 필살기 · 빨강이 그대로
  c = await ev((mid) => {
    var s = DS.G.save, h0 = s.chars[s.hero]; h0.L = 60; if (h0.ps) h0.ps.L = 60;
    var r = DS.nkDo(s, mid, { body: 'bury' }), h = s.chars[s.hero], P = s.lin.P[h.pid], spr = DS.ui.charSpr(h, 3);
    return { r: !!r, name: DS.charName(h, s), wn: DS.WI[h.ps.wi].n, ps: h.ps && { wi: h.ps.wi, g: h.ps.g, ul: h.ps.ul }, P: P && { wi: P.wi, st: P.st }, look: /wi=/.test(spr), live: !!DS.wiLive(s, h.ps.wi), dex: (DS.wiDex(s).filter(function (d) { return d.w.id === h.ps.wi; })[0] || {}).st, cls: DS.gfrCls(5, { who: 'c' + h.id }) };
  }, mid);
  A(c.r && c.name === c.wn && c.ps.wi === wid && c.ps.g === 5 && c.ps.ul === 'w_' + wid && c.P.wi === wid && c.look && c.live && c.dex === 'live' && /\bwi\b/.test(c.cls), 'a 위인 who takes the 맹주 seat stays a 위인: own name, look, skill, 도감 and red frame ' + JSON.stringify(c));
  await ev(() => { DS.ui.closeAll(); }); await sleep(300);
  c = await tabFr('people'); await shot('people_lord');
  const heroKey = await ev(() => 'c' + DS.G.save.hero);
  A(c && c.fr.indexOf(heroKey + ':wi') >= 0, 'people tab: the 위인 맹주 frame is red ' + JSON.stringify(c));
  c = await ev(() => { var s = DS.G.save, t = DS.Save.read(JSON.stringify(s)), h = t.chars[t.hero]; return { wi: h.ps.wi, P: t.lin.P[h.pid].wi }; });
  A(c.wi === wid && c.P === wid, 'the 위인 맹주 survives save and load ' + JSON.stringify(c));
  // ③ 2.23.0 까지 망가진 저장: 위인 칸을 잃은 맹주를 다시 위인으로 (쓰러진 것으로 잘못 센 한 번도 되돌린다)
  c = await ev(() => {
    var s = DS.G.save, t = JSON.parse(JSON.stringify(s)), h = t.chars[t.hero], id = h.ps.wi; t.ver = '2.23.0';
    delete h.ps.wi; delete h.ps.wa; delete t.lin.P[h.pid].wi; var o = t.wi.o[id]; o.live = 0; o.d = 1;
    var u = DS.Save.read(JSON.stringify(t)), hh = u.chars[u.hero], oo = u.wi.o[id];
    return { wi: hh.ps.wi, P: u.lin.P[hh.pid].wi, live: oo.live, d: oo.d || 0, id: id };
  });
  A(c.wi === c.id && c.P === c.id && c.live === 1 && c.d === 0, 'an old save whose 위인 맹주 lost the mark is healed on load ' + JSON.stringify(c));
  // ④ 쓰러진 위인 · 가계도 · 깃대: 그 뒤에도 빨강
  c = await ev(() => {
    var s = DS.G.save, r = DS.recruitHero(s, null, { wi: DS.WI_LIST[1].id }), m = r.m; m.o = 0;
    var fr = DS.fallenRecord(m, '시험'); s.fallen = (s.fallen || []).concat([fr]); DS.loseMerc(s, m.id); if (DS.linMercDied) DS.linMercDied(s, m, '시험', 'test');
    DS.wiKeyFlush(); var f = (s.fallen || []).filter(function (x) { return x.id === m.id; })[0];
    return { f: f && { wi: f.wi, g: f.g }, key: DS.wiKeyOf('m' + m.id), cls: DS.gfrCls(5, { who: 'm' + m.id, dead: 1 }), mid: m.id };
  });
  A(c.f && c.f.wi && c.key >= 1 && /\bwi\b/.test(c.cls) && /\bdead\b/.test(c.cls), 'a fallen 위인 keeps the red frame ' + JSON.stringify(c));
  // 추모 기록 화면의 이름: 빨강
  await ev(() => { DS.ui.closeAll(); DS.G.quiet = true; DS.openMenu('people'); }); await sleep(600);
  c = await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(); return o ? [].slice.call(o.querySelectorAll('.gfr.dead[data-gp]')).map(function (e) { return e.getAttribute('data-gp') + (e.classList.contains('wi') ? ':wi' : ''); }) : []; });
  await shot('people_fallen');
  // 그림: 위인 띠는 빨강, 보통 전설은 금빛 그대로
  c = await ev(() => ({ gold: DS.gfrCls(5, {}), plain4: DS.gfrCls(4, { who: 'c' + DS.G.save.hero }) }));
  A(!/\bwi\b/.test(c.gold) && !/\bwi\b/.test(c.plain4), 'a plain 전설 frame stays gold, and the red never lands on a lower grade ' + JSON.stringify(c));
  A(!errs.length, 'no page errors ' + errs.slice(0, 3).join(' | '));
};
