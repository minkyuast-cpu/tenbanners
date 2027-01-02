// 8.9.56 혼자 초월 (화면): 성당의 상자 → 확인 창 → 연출 → 결과 창
//   H=844 OUT=<폴더> PAGE=<…/dist/test.html> node tools/shot.js tools/t_ascheir.js
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  await L.newGame(page, { cls: 'inf', name: '김시험', plain: true });
  await L.edit(page, function () {
    DS.houseOpenN(s, 10); DS.charList(s).forEach(function (c) { var b = c.id === s.hero ? c.ps : DS.bearer(s, c); if (b) { b.L = 100; b.exp = 0; b.fz = 1; } }); DS.mercTidy(s); DS.pSync(s);
    var cs = DS.ascCands(s), h = cs.filter(function (x) { return x.role === 'hero'; })[0], o = cs.filter(function (x) { return x.cls !== h.cls; }); DS.ascend(s, [h.key, o[0].key, o[1].key]);
    s.chars[s.hero].down = true; DS.linSettle(s, '시험터'); DS.linSucceed(s, s.hero, null, { rnd: function () { return 0.3; } });
    s.chars[s.hero].cls = 'mag'; var w = DS.heroPs(s); w.fz = 1; w.L = 96; DS.pSync(s);
  });
  await L.closeAll(page);
  const open = async () => { await ev(() => { DS.G.quiet = true; DS.ui.closeAll(); DS.openShop('church'); }); await sleep(500); };
  await open(); await shot('1-아직');
  let t = await ev(() => { const b = document.querySelector('.aheir'); return b ? { t: b.innerText.replace(/\s+/g, ' '), btn: !!b.querySelector('[data-ascheir]') } : null; });
  A(t && !t.btn && /4레벨 남음/.test(t.t), '96레벨이면 남은 레벨을 보이고 단추는 없다: ' + (t && t.t));
  await L.edit(page, function () { var w = DS.heroPs(s); w.L = 100; DS.pSync(s); }); await L.closeAll(page); await open(); await shot('2-가능');
  t = await ev(() => { const b = document.querySelector('.aheir'), r = b && b.querySelector('[data-ascheir]'), q = r && r.getBoundingClientRect(); return b ? { t: b.innerText.replace(/\s+/g, ' '), w: q && q.width, over: document.documentElement.scrollWidth > innerWidth + 1, bad: DS.townBadges(DS.G.save).church } : null; });
  A(t && t.w > 120 && !t.over && !/undefined|NaN/.test(t.t), '단추가 보이고 글이 온전하다: ' + (t && t.t)); A(t.bad === '초월 가능', '마을의 성당 타일에 「초월 가능」');
  A(await ev(() => [...document.querySelectorAll('.ov [data-ascheir]')].length === 2 && !document.querySelector('.ov [data-ascgo]')), '아래 단추도 「혼자 초월」이다');
  await ev(() => [...document.querySelectorAll('.ov [data-ascheir]')].pop().click()); await sleep(400); await shot('3-확인');
  t = await ev(() => { const o = document.querySelector('#yesAscH'); return o ? o.closest('.ascask').innerText.replace(/\s+/g, ' ') : ''; }); A(/길을 잇는다/.test(t) && !/undefined/.test(t), '확인 창: ' + t);
  await ev(() => document.querySelector('#yesAscH').click()); await sleep(1500); await shot('4-연출');
  const c = await ev(() => { const s = DS.G.save, w = DS.heroPs(s); return { ok: DS.ascOk(w), L: w.L, cine: !!document.querySelector('.cine,.cin,[class*=cine]') }; }); A(c.ok && c.L === 101, '맹주가 11단 1레벨');
  for (let i = 0; i < 12 && !(await ev(() => !!document.querySelector('.ascres'))); i++) { await page.mouse.click(195, 700); await sleep(500); }
  await sleep(300); await shot('5-결과'); t = await ev(() => { const o = document.querySelector('.ascres'); return o ? o.innerText.replace(/\s+/g, ' ') : ''; }); A(/혼자 초월/.test(t) && !/두 가주를|undefined|NaN/.test(t), '결과 창: ' + t.slice(0, 120));
  A(!(await ev(() => !!DS.ascHeir(DS.G.save))), '오른 뒤에는 다시 뜨지 않는다');
  // 8.9.82 선대의 기술을 이어받는다: 결과 창 · 전투의 기술 줄
  A(/기술 \d+개를 이어받았다/.test(t), '결과 창에 이어받은 기술이 보인다: ' + t.slice(-220));
  await ev(() => { DS.ui.closeAll(); DS.rebuildParty(); }); await sleep(600);
  const k = await ev(() => { const s = DS.G.save, h = s.chars[s.hero], me = DS.G.sim.byId['c' + h.id], row = document.querySelector('.arow.sk'), b = [...document.querySelectorAll('.arow.sk .act[data-sk]')], q = document.querySelector('#bot').getBoundingClientRect(); return { n: DS.charSkills(h).length, me: me && me.skills.length, kit: (h.asK || []).length, btn: b.filter(x => !x.classList.contains('ult')).length, miss: (h.asK || []).filter(i => !b.some(x => x.dataset.sk === i)), scroll: row && row.scrollWidth > row.clientWidth, over: document.documentElement.scrollWidth > innerWidth + 1, bot: Math.round(q.bottom), vh: innerHeight, txt: row && row.innerText.slice(0, 200) }; });
  await shot('6-기술줄'); A(k.kit >= 6 && !k.over && !/undefined/.test(k.txt || ''), '기술 줄: ' + JSON.stringify(k));
  await ev(() => { const r = document.querySelector('.arow.sk'); if (r) r.scrollLeft = 99999; }); await sleep(300); await shot('7-기술줄 끝');
};
