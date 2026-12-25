// 6.5.0 필살기 무대: 합류하는 창과 각성한 창에서 그 위인의 필살기가 바로 돈다. 본편의 부대와 싸움은 그대로다.
'use strict';
module.exports = async function (page, shot, L) {
  const ev = (f, a) => page.evaluate(f, a), A = (c, m) => { if (!c) throw new Error('ASSERT ' + m); console.log('  ok ' + m); };
  await L.newGame(page, { cls: 'inf', plain: true }); await L.closeAll(page);
  // ① 390명 모두 두 필살기가 무대에서 나간다 (그리지 않고 셈만)
  const bad = await ev(() => { const out = []; DS.WI_LIST.forEach(w => [false, true].forEach(aw => { const sid = DS.wiUlt(w.id, aw); try { const r = DS.skillSample(w.cls, w, sid, true); for (let i = 0; i < 9; i++) r.sim.update(0.05); if (!r.cast()) out.push(sid); } catch (x) { out.push(sid + ' ' + x.message); } })); return { n: DS.WI_LIST.length, out }; });
  A(bad.n >= 390 && !bad.out.length, 'all ' + bad.n + ' heroes can show both ultimates' + (bad.out.length ? ' — ' + bad.out.slice(0, 8).join(', ') : ''));
  const st = () => ev(() => { const o = [...document.querySelectorAll('.ink-ov:not(.ghost)')].pop(); if (!o || !o.ulStage) return null; const c = o.querySelector('.ulst canvas'), r = c.getBoundingClientRect(), b = o.querySelector('.ulre'); return Object.assign({}, o.ulStage, { t: o.innerText.replace(/\s+/g, ' '), w: r.width, h: r.height, fit: r.left >= 0 && r.right <= innerWidth, bt: getComputedStyle(b).display !== 'none' ? b.textContent : '', wide: o.querySelector('.ink-body').scrollWidth > o.querySelector('.ink-body').clientWidth + 1 }); });
  const wait = async (f, ms) => { const t = Date.now(); let c; do { c = await st(); if (c && f(c)) return c; await L.sleep(120); } while (Date.now() - t < ms); return c; };
  const pull = async id => { await ev(id => { const s = DS.G.save; s.tickets = 5; DS.wiForce = id; DS.wiCutForce = true; if (!document.querySelector('[data-pull="1"]')) DS.openShop('merc'); }, id); await L.sleep(500);
    await ev(() => document.querySelector('[data-pull="1"]').click()); await page.waitForFunction(() => document.querySelector('.wicutov:not(.ghost)')); await ev(() => DS.wiCutEnd()); };
  await ev(() => { const s = DS.G.save; s.opt.cine = 'full'; DS.G.quiet = false; DS.UL_STAGE.rest = 200; });
  // ② 새로 온 위인: 창이 열리면 바로 돈다
  await pull('zhaoyun'); let c = await wait(c => c.fired > 0, 6000);
  A(c && c.sid === 'w_zhaoyun' && c.run && c.fired === 1 && c.w > 200 && c.h > 100 && c.fit && !c.wide && !c.bt && /필살기 · 장판파 단기/.test(c.t), 'a new hero casts the ultimate by itself (' + Math.round(c.w) + '×' + Math.round(c.h) + ')');
  await L.sleep(500); await shot('join');
  c = await wait(c => !c.run, 26000); A(c.n === 3 && c.fired === 3 && c.bt === '다시 보기', 'it plays three times and rests');
  await ev(() => document.querySelector('.ink-ov:not(.ghost) .ulst').click()); c = await wait(c => c.fired > 3, 5000); A(c.run && c.fired === 4, 'a tap plays it again');
  A(await ev(() => !DS.G.sim.units.some(u => /^test/.test(String(u.id)) || (u.side === 'enemy' && DS.G.sim.mode === 'town')) && JSON.stringify(DS.G.save).indexOf('"test0"') < 0 && DS.G.view.sim === DS.G.sim), 'nobody from the small stage walks into the real field or the save');
  await ev(() => { window.__st = document.querySelector('.ink-ov:not(.ghost)').ulStage; document.querySelector('.ink-ov:not(.ghost) .ink-join [data-close]').click(); }); await L.sleep(500);
  A(await ev(() => !window.__st.run), 'closing the window stops it');
  // ③ 같은 위인이 또 오면 각성: 바뀐 필살기
  await pull('zhaoyun'); c = await wait(c => c.fired > 0, 6000);
  A(c && c.sid === 'w_zhaoyun_x' && /각성/.test(c.t) && /장판파 단기 ▸ 일신시담/.test(c.t) && /능력 \+25%/.test(c.t) && !c.wide && !/undefined|NaN/.test(c.t), 'an awakening shows old ▸ new and casts the new one');
  await L.sleep(500); await shot('awake'); await ev(() => document.querySelector('.ink-ov:not(.ghost) .ink-join [data-close]').click()); await L.sleep(500);
  // ④ 연출 끄기: 각성은 예전처럼 한 줄, 새 위인의 무대는 누를 때만
  await ev(() => { DS.ui.closeAll(); DS.G.save.opt.cine = 'off'; DS.wiForce = 'heojun'; DS.G.save.tickets = 5; DS.openShop('merc'); }); await L.sleep(500); await ev(() => document.querySelector('[data-pull="1"]').click()); await L.sleep(1200);
  c = await st(); A(c && !c.run && c.fired === 0 && c.bt === '필살기 보기', 'with scenes off it waits for a tap');
  await ev(() => document.querySelector('.ink-ov:not(.ghost) .ulre').click()); c = await wait(c => c.fired > 0, 5000); A(c.fired === 1, 'and then plays'); c = await wait(c => !c.run, 9000); A(c.n === 1, 'only once');
  await ev(() => { document.querySelector('.ink-ov:not(.ghost) .ink-join [data-close]').click(); DS.wiForce = null; DS.wiCutForce = false; DS.G.quiet = true; });
};
