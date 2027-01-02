'use strict';
// 전설의 성소: 마을 오른쪽 위에 다섯 점이 꽂히고, 누르면 장비와 주인이 보인다. 가짜 기록만 쓴다.
module.exports = async (page, shot, L) => {
  const A = L.assert, ev = f => page.evaluate(f);
  await L.newGame(page, { cls: 'inf' }); await L.skipStory(page); await L.closeAll(page);
  await ev(() => {
    const now = Date.now(), pl = (id, name, sq, x) => ({ id, d: { v: 2, name, at: now - 36e5, x: Object.assign({ sq }, x || {}) } });
    window.__m = { me: 'me', p: [
      pl('a', '가람', 'sha,110,김개똥,3,sword.asura+27,light.basil+15;cle,90,달래,2,wand.A+10,robe.A+3;@,3,200'),
      pl('b', '<b>나루', 'mon,100,등불,3,fist.mill+13,gi.sand+10;@,1,10'), pl('c', '다온', 'inf,100,바우,3,sword.trueasura+30,heavy.wall+15;@,1,10'),
      pl('d', '@#$%', 'arc,80,솔개,3,bow.A+10;@,1,10'), pl('e', '숨은이', 'mag,100,슬기,3,sword.asura+30;@,1,10', { nw: 1 }), pl('f', '가짜', 'inf,100,바우,3,sword.none+99;@,1,10') ],
      c: [{ id: 'a', d: { cls: 'sha', L: 110, name: '김개똥', w: 'sword.asura+27', a: 'light.basil~guard+15', at: now } }, { id: 'e', d: { cls: 'mag', L: 100, name: '슬기', w: 'sword.asura+30', at: now } }, { id: 'g', d: { cls: 'mag', L: 60, name: '홀로', w: 'staff.A+20', at: now - 9e7 } }] };
    DS.sanctumMock(window.__m); return DS.sanctumLoad(true);
  });
  let r = await ev(() => DS.sanctumState().rows.map(x => [x.uid, x.id, x.v, x.owner, x.me]));
  A(r[0][1] === 'sword.trueasura+30' && r[1][1] === 'sword.asura+27', 'most valuable first ' + JSON.stringify(r.slice(0, 5)));
  A(!r.some(x => x[0] === 'e') && !r.some(x => x[0] === 'f'), 'people who turned viewing off and unknown gear never show');
  A(r.every((x, i) => !i || r[i - 1][2] >= x[2]) && r.some(x => x[0] === 'g') && r.filter(x => x[4]).length >= 1, 'sorted; champion-only people and my own gear count');
  A(r.filter(x => x[0] === 'd').every(x => x[3] === '이름 없는 맹주'), 'a bad name is not shown');
  const go = async (x, y, n) => { await page.evaluate(([x, y]) => { const V = DS.G.view, u = DS.G.sim.byId['c' + DS.G.save.hero]; u.x = x; u.y = y; const v = V.vu[u.id]; if (v) { v.x = v.fx = v.tx = x; v.y = v.fy = v.ty = y; } V.snap = true; }, [x, y]); await L.sleep(1200); await shot(n); };
  await go(15, 6, 'town'); await go(15, 2, 'behind');
  r = await ev(() => { const z = DS.G.zone, p = z.pois.find(q => q.kind === 'shrine'), h = z.pois.find(q => q.kind === 'house'); return { l: p && p.label, x: p.x, y: p.y, h: h && h.t, door: z.rows[p.y][p.x] }; });
  A(r.l === '전설의 성소' && r.h === 'npc' && r.door === 'r', 'the shrine stands with its name; its old owner still lives here ' + JSON.stringify(r));
  await ev(() => { DS.openShop('shrine'); }); await L.sleep(500); await shot('list');
  r = await ev(() => { const o = document.querySelector('.ov.sanct'), b = [...o.querySelectorAll('.snr')], w = o.querySelector('.sb'); return { n: b.length, t: b[0].innerText.replace(/\s+/g, ' '), html: /<b>나루/.test(w.innerHTML), over: w.scrollWidth - w.clientWidth, h: Math.min(...b.map(x => x.offsetHeight)), cut: b.filter(x => x.scrollWidth > x.clientWidth + 1).length }; });
  A(r.n === 5 && /다온/.test(r.t) && !r.html && r.over <= 0 && r.h >= 48 && !r.cut, 'five rows with owners fit the screen ' + JSON.stringify(r));
  await page.click('.snr[data-sn="0"]'); await L.sleep(400); await shot('detail');
  r = await ev(() => { const o = document.querySelector('.ov.snd'), w = o.querySelector('.sb'); return { t: w.innerText.replace(/\s+/g, ' ').slice(0, 120), own: /다온/.test(w.innerText), foot: !!o.querySelector('.sfoot [data-close]'), over: w.scrollWidth - w.clientWidth }; });
  A(r.own && r.foot && r.over <= 0, 'details show the item and its owner ' + JSON.stringify(r)); await L.closeAll(page);
  await ev(() => { DS.sanctumMock({ me: 'me', p: [], c: [], fail: 1 }); DS.openShop('shrine'); }); await L.sleep(500); await shot('offline');
  A(await ev(() => /서버에 닿지 않는다/.test(document.querySelector('.ov.sanct').innerText)), 'no server: says so'); await L.closeAll(page);
  await ev(() => { DS.sanctumMock(null); });
};
