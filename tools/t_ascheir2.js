// 8.9.82 선대의 기술을 이어받은 맹주 (화면): 싸움터의 기술 줄 · 이어받은 기술을 눌러 쓰기 · 인물 창의 표
//   셋째 대까지 이어 기술이 가장 많은 경우로 본다.  W=390 H=844 (좁은 화면: W=320 H=568)
'use strict';
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep, until = async (f, ms) => { const t = Date.now(); while (Date.now() - t < ms) { if (await ev(f)) return true; await sleep(120); } return false; };
  await L.newGame(page, { cls: 'inf', name: '김시험' }); await L.closeAll(page);
  await L.edit(page, function () {
    DS.G.quiet = true; DS.houseOpenN(s, 10); DS.charList(s).forEach(function (c) { var b = c.id === s.hero ? c.ps : DS.bearer(s, c); if (b) { b.L = 100; b.exp = 0; b.fz = 1; } }); DS.pSync(s);
    for (var i = 1; i < 12; i++) s.cleared[i] = 1;
    var cs = DS.ascCands(s), h = cs.filter(function (x) { return x.role === 'hero'; })[0], o = cs.filter(function (x) { return x.cls !== h.cls; }); DS.ascend(s, [h.key, o[0].key, o[1].key]);
    ['mag', 'sha'].forEach(function (c) { s.chars[s.hero].down = true; DS.linSettle(s, '시험터'); DS.linSucceed(s, s.hero, null, { rnd: function () { return 0.3; } }); var w = DS.heroPs(s); w.fz = 1; w.L = 100; s.chars[s.hero].cls = c; DS.pSync(s); DS.ascendHeir(s); });
    DS.sortieFix(s); DS.partySync(s);
  });
  await L.closeAll(page); await ev(() => DS.startScenario(DS.scn(12))); A(await until(() => DS.G.scn && DS.G.sim.mode === 'scn', 12000), '시나리오가 열린다'); await L.closeAll(page); await sleep(1500);
  const k = await ev(() => { const s = DS.G.save, h = s.chars[s.hero], r = document.querySelector('#acts .arow.sk'), b = [...r.querySelectorAll('.act[data-sk]')], ids = b.map(x => x.dataset.sk), q = b.map(x => x.getBoundingClientRect()); return { n: DS.charSkills(h).length, kit: h.asK.length, miss: DS.charSkills(h).filter(i => ids.indexOf(i) < 0), rows: new Set(q.map(x => Math.round(x.top))).size, minH: Math.min(...q.map(x => x.height)), minW: Math.min(...q.map(x => x.width)), sw: r.scrollWidth, cw: r.clientWidth, over: document.documentElement.scrollWidth > innerWidth, bot: document.querySelector('#bot').getBoundingClientRect().height }; });
  await shot('기술줄'); A(!k.miss.length && !k.over && k.minH >= 40 && k.minW >= 40 && k.kit >= 10, '기술마다 단추가 있고 옆으로 넘긴다: ' + JSON.stringify(k));
  await ev(() => { const r = document.querySelector('#acts .arow.sk'); r.scrollLeft = r.scrollWidth; }); await sleep(300); await shot('기술줄 끝');
  A(await ev(() => { const b = [...document.querySelectorAll('#acts .arow.sk .act[data-sk]')].pop().getBoundingClientRect(); return b.right <= innerWidth + 1 && b.left >= 0; }), '끝까지 넘기면 마지막 기술이 보인다');
  // 이어받은 기술을 실제로 쓴다 (엔진이 「배우지 않은 기술」이라 하지 않는다)
  const w = await ev(() => { const S = DS.G.sim, h = DS.G.save.chars[DS.G.save.hero], u = S.byId['c' + h.id], out = []; u.mp = u.mmp = 9999; h.asK.forEach(id => { const K = DS.SKILLS[id], e = S.units.filter(x => x.side === 'enemy' && !x.dead)[0]; u.cd = {}; u.gcd = 0; u.gauge = 100; const t = K.tg === 'self' ? [u.x, u.y] : e ? [e.x, e.y] : [u.x + 1, u.y]; let r = ''; try { r = S.canSkill ? S.canSkill(u, id, t[0], t[1]) : ''; } catch (x) { r = 'ERR ' + x.message; } if (/배우지|ERR/.test(String(r))) out.push(id + ':' + r); }); return { bad: out, auto: u.skills.length }; });
  A(!w.bad.length && w.auto === k.n, '이어받은 기술을 배운 것으로 안다: ' + JSON.stringify(w));
  await ev(() => { DS.G.sim.byId['c' + DS.G.save.hero].auto = true; }); await sleep(3500); A(await ev(() => !DS.G.sim.byId['c' + DS.G.save.hero] || DS.G.sim.t > 1), '자동 전투가 돈다');
  await ev(() => DS.openMenu('party')); await sleep(500); await ev(() => { const e = document.querySelector('.hk.lord') || document.querySelector('[data-char]'); if (e) e.click(); }); await sleep(600);
  await ev(() => { const b = document.querySelector('[data-pfold="csk"]'); if (b) b.click(); }); await sleep(500); const t = await ev(() => { const r = [...document.querySelectorAll('.row.sk .tg')].filter(x => /선대의 기술/.test(x.textContent)); if (r[0]) r[0].scrollIntoView({ block: 'center' }); return { tags: r.length, kit: DS.G.save.chars[DS.G.save.hero].asK.length, folds: [...document.querySelectorAll('[data-pfold]')].map(x => x.dataset.pfold).join() }; }); await sleep(300); await shot('인물 창');
  A(t.tags === t.kit, '인물 창에 「선대의 기술」 표: ' + JSON.stringify(t));
};
