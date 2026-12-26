// 7.4.0 11단은 혼자 나간다 (화면): 부대 탭에서 고르기, 맹주 되부르기, 시나리오에 혼자 서기, 쓰러진 뒤
'use strict';
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep, until = async (f, ms, a) => { const t = Date.now(); while (Date.now() - t < ms) { if (await ev(f, a)) return true; await sleep(120); } return false; };
  await L.newGame(page, { cls: 'inf', name: '나루' }); await L.closeAll(page);
  const X = await L.edit(page, function () {
    DS.houseOpenN(s, 10); s.lin && (DS.G.quiet = true);
    DS.charList(s).forEach(function (c) { var b = c.id === s.hero ? c.ps : DS.bearer(s, c); if (b) { b.L = 95; b.fz = 1; c.L = 95; } }); DS.pSync(s); DS.sortieFix(s); DS.partySync(s);
    for (var i = 1; i < 12; i++) s.cleared[i] = 1;
    var x = DS.benched(s)[0], b = DS.bearer(s, x), C = ['inf', 'cav', 'fly', 'mar', 'pike', 'arc', 'cle', 'mon', 'mag', 'sha'], k = C.indexOf(x.cls);
    b.tz = 1; b.fz = 1; b.tk = DS.ascKey([x.cls, C[(k + 3) % 10], C[(k + 7) % 10]]); b.L = 103; DS.pSync(s); DS.partySync(s); return x.id;
  });
  await L.closeAll(page); const st = () => ev(() => { const s = DS.G.save; return { p: s.party.slice(), hero: s.hero, al: DS.G.sim.units.filter(u => u.side === 'ally' && !u.dead).map(u => u.id), sel: DS.G.sel }; });
  let c = await st(); A(c.p.length === 3 && c.p.indexOf(X) < 0, 'a tier 11 never joins by itself ' + JSON.stringify(c));
  await ev(() => DS.openMenu('party')); await sleep(600);
  await ev(id => { const b = document.querySelector('.hgh [data-sotg="' + id + '"]'); b.scrollIntoView({ block: 'center' }); b.click(); }, X); await sleep(700);
  c = await st(); A(c.p.join() === String(X) && c.al.length === 1 && c.al[0] === 'c' + X && c.sel === 'c' + X, 'picked: it goes alone, the lord rests ' + JSON.stringify(c));
  c = await ev(() => { const h = document.querySelector('.soh').innerText.replace(/\s+/g, ' '), l = document.querySelector('.hk.lord .hkso'); return { h, l: l.textContent, tog: l.hasAttribute('data-sotg'), sw: document.documentElement.scrollWidth <= innerWidth }; });
  A(/1 \/ 1/.test(c.h) && /혼자/.test(c.h) && c.l === '쉼' && c.tog && c.sw, 'the tab says so ' + JSON.stringify(c)); await ev(() => { document.querySelector('.soh').scrollIntoView({ block: 'start' }); }); await sleep(250); await shot('party');
  await ev(() => document.querySelector('.hk.lord .hkso').click()); await sleep(700);
  c = await st(); A(c.p.length === 3 && c.p[0] === c.hero && c.al.indexOf('c' + X) < 0, 'tapping the lord brings the old three back ' + JSON.stringify(c));
  await ev(id => document.querySelector('.hgh [data-sotg="' + id + '"]').click(), X); await sleep(500); await ev(() => DS.ui.closeAll()); await sleep(400);
  // 시나리오
  await ev(() => { DS.openGate(DS.scn(12)); }); await sleep(800); c = await ev(() => (document.querySelector('.sobar.gate') || {}).innerText || ''); A(/혼자/.test(c), 'the gate says so too'); await shot('gate'); await ev(() => DS.ui.closeAll()); await sleep(300);
  await ev(() => DS.startScenario(DS.scn(12))); A(await until(() => DS.G.scn && DS.G.sim.mode === 'scn', 12000), 'the scenario starts'); await L.closeAll(page); await sleep(1500);
  c = await ev(id => { const S = DS.G.sim; return { al: S.units.filter(u => u.side === 'ally').map(u => u.id), hid: S.heroId, sel: DS.G.sel, tri: !!S.tri }; }, X);
  A(c.al.length >= 1 && c.al[0] === 'c' + X && c.al.every(i => i.charAt(0) !== 'c' || i === 'c' + X) && c.hid === 'c' + X, 'alone on the field and leading ' + JSON.stringify(c)); await shot('scn');
  c = await ev(() => { const r = document.querySelector('#acts .arow.sk'), b = [...r.querySelectorAll('.act')], q = r.getBoundingClientRect(); return { n: b.length, scroll: r.scrollWidth > r.clientWidth, h: q.height, ok: b.every(x => x.getBoundingClientRect().height >= 44), page: document.documentElement.scrollWidth <= innerWidth }; });
  A(c.n >= 9 && c.ok && c.page, 'every skill has a button in the row ' + JSON.stringify(c)); await ev(() => { const r = document.querySelector('#acts .arow.sk'); r.scrollLeft = r.scrollWidth; }); await sleep(300); await shot('acts');
  // 쓰러진다: 맹주는 살아 있고 다시 맹주가 나선다
  await ev(id => { const u = DS.G.sim.byId['c' + id]; DS.G.sim.kill(u, null); }, X);
  A(await until(() => !DS.G.scn || !!document.querySelector('#app .ov.r26, #app .result.lose'), 15000), 'the loss screen comes'); await sleep(1200); await shot('lose');
  for (let i = 0; i < 40 && await ev(() => !!DS.G.scn || !DS.G.running && !!DS.G.ending); i++) { await ev(() => { const b = [...document.querySelectorAll('#app .ov:not(.ghost) [data-close], #app .ov:not(.ghost) .btn.gold')].pop(); if (b) b.click(); }); await sleep(500); }
  for (let i = 0; i < 40 && await ev(() => !!document.querySelector('.cine, #app .ov:not(.ghost)')); i++) { if (await page.$('.cine')) await page.click('.cine').catch(() => {}); else await ev(() => { const b = [...document.querySelectorAll('#app .ov:not(.ghost) [data-close], #app .ov:not(.ghost) .btn.gold')].pop(); if (b) b.click(); }); await sleep(500); }      // 7.10.2: 쓰러진 가주의 추모 장면과 추도 창을 사람처럼 넘긴다
  await L.closeAll(page); await sleep(800); c = await st(); A(c.p[0] === c.hero && c.p.indexOf(X) < 0 && c.al.indexOf('c' + c.hero) >= 0, 'afterwards the lord stands again ' + JSON.stringify(c));
  console.log('PASS');
};
