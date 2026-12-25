// 전민 — 브라우저 시험 도우미 (tools/shot.js 가 시험 모듈에 넘긴다)
'use strict';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const L = module.exports = {};
L.sleep = sleep;
// 이야기 창을 모두 넘긴다 (건너뛰기 단추가 있으면 그것, 없으면 끝까지 누른다)
L.skipStory = async function (page, max) {
  for (let i = 0; i < (max || 40); i++) {
    const has = await page.evaluate(() => !!document.querySelector('.ov.story'));
    if (!has) return;
    const sk = await page.$('.ov.story .skip');
    if (sk) await sk.click();
    else {
      // 한두 줄짜리 전투 도입에는 건너뛰기가 없다. 가로 화면에서 y=400은 창 밖이다.
      const v = page.viewportSize();
      const position = v && (v.width <= 195 || v.height <= 400)
        ? { x: Math.floor(v.width / 2), y: Math.floor(v.height / 2) } : { x: 195, y: 400 };
      await page.click('.ov.story', { position }).catch(() => {});
    }
    await sleep(320);
  }
};
// 떠 있는 창을 모두 닫는다 (이야기 → 넘김, 나머지 → closeAll)
L.closeAll = async function (page) {
  await L.skipStory(page);
  await page.evaluate(() => { try { DS.ui.closeAll(); } catch (e) {} });
  await sleep(200);
};
// 새로 시작: #btnNew → 병과 → #goNew → (맹주가 뽑히는 장면은 건너뛴다) → 이야기 넘김
L.newGame = async function (page, o) {
  o = o || {};
  await page.evaluate(() => { try { localStorage.clear(); } catch (e) {} });
  await page.reload(); await page.waitForSelector('#btnNew', { timeout: 30000 });
  await page.evaluate(() => { DS.prologueOff = true; DS.loginGate = null; });      // 웹판의 로그인 문은 t_logingate, 서막(prologue.js)은 t_prologue 가 본다. 여기서는 바로 병과 고르는 창으로
  await page.click('#btnNew'); await page.waitForSelector('#goNew'); await page.evaluate(() => { DS.startDrawOff = true; });
  // 5.37.0: 맹주의 이름은 쓰지 않는다 (고른 병과의 위인이 맹주다). o.hero = 위인 id 로 맹주를 정한다. o.name 을 준 옛 시험은 시작한 뒤 맹주의 이름만 그 이름으로 바꿔 둔다
  //   시험이 판마다 같게 돌도록, 따로 정하지 않으면 그 병과 목록의 첫 위인이 맹주다. o.plain = 위인이 아닌 맹주 (옛 저장 · 2세 맹주와 같은 모습)
  if (o.cls) await page.click('[data-c="' + o.cls + '"]');
  await page.evaluate((id) => { DS.wiStartForce = id || DS.wiStartPool(document.querySelector('.ncard.on').dataset.c)[0].id; }, o.hero || process.env.TB_HERO || '');      // TB_HERO: 손으로 돌릴 때 맹주를 바꿔 본다
  await page.click('#goNew');
  await sleep(250);
  if (await page.evaluate(() => !!document.querySelector('#ngYes'))) await page.click('#ngYes');      // 4.3.1: 하던 판이 있으면 한 번 더 묻는다
  await sleep(600);
  await page.evaluate(() => { DS.G.quiet = true; DS.wiStartForce = null; if (DS.startDrawEnd) DS.startDrawEnd(); });
  await L.skipStory(page);
  if (o.plain) await L.plainLord(page);
  if (o.name) await page.evaluate((n) => { const s = DS.G.save, h = s.chars[s.hero]; s.name = n; h.name = n; const p = s.lin && s.lin.P && h.pid ? s.lin.P[h.pid] : null; if (p) p.n = n; try { DS.ui.persist(); } catch (e) {} }, o.name);
  await sleep(300);
};
// 맹주를 위인이 아닌 사람으로 (옛 저장의 맹주 · 자리를 이은 아이와 같다). 위인 기록도 비운다
L.plainLord = async function (page, name) {
  await page.evaluate((n) => {
    const s = DS.G.save, h = s.chars[s.hero], ps = h.ps, id = ps.wi; if (!id) return;
    delete ps.wi; delete ps.wa; delete ps.wo; delete ps.nk; delete ps.ul; ps.g = DS.CAST_G || 3;
    const nm = n || '김한울'; s.name = nm; h.name = nm;
    const p = s.lin && s.lin.P && h.pid ? s.lin.P[h.pid] : null; if (p) { p.n = nm; delete p.wi; delete p.wa; delete p.wo; }
    if (s.wi) { delete s.wi.o[id]; s.wi.h = s.wi.h.filter(e => e.id !== id); if (!Object.keys(s.wi.o).length && !s.wi.h.length && !(s.wi.t > 0)) delete s.wi; }      // 아무도 온 적 없는 판처럼
    try { DS.rebuildParty(); } catch (e) {} try { DS.ui.persist(); } catch (e) {}
  }, name || '');
};
// 저장을 바꾸고 다시 세운다 (마을 · 들판 · 시나리오 밖)
L.edit = async function (page, fn, arg) {
  const r = await page.evaluate(([src, a]) => { const f = new Function('s', 'DS', 'a', src); const out = f(DS.G.save, DS, a); try { DS.rebuildParty(); } catch (e) {} DS.ui.persist(); return out; }, [String(fn).replace(/^[^{]*\{/, '').replace(/\}\s*$/, ''), arg]);
  return r;
};
// 페이지 안에서 값 얻기
L.ev = (page, fn, arg) => page.evaluate(fn, arg);
// 시나리오 하나를 자동으로 싸운다 (전체 자동 켜고, 이길 때까지 · 결과 창과 이야기를 넘긴다). 돌려주는 것: 'win' | 'lose' | 'timeout'
L.fightScenario = async function (page, id, maxMs) {
  await page.evaluate(id => { DS.G.quiet = true; DS.ui.closeAll(); DS.G.save.opt.hunt = true; DS.startScenario(DS.scn(id)); DS.G.sim.hunt = true; DS.G.save.opt.speed = 2; }, id);
  const t0 = Date.now();
  while (Date.now() - t0 < (maxMs || 120000)) {
    const r = await page.evaluate(() => DS.G.sim && DS.G.sim.result);
    if (r) { await sleep(3500); return r; }
    await L.skipStory(page, 3);
    await sleep(400);
  }
  return 'timeout';
};
// 결과 창·가계도 창·이야기를 닫으며 들판으로 돌아올 때까지
L.settle = async function (page, maxMs) {
  const t0 = Date.now();
  while (Date.now() - t0 < (maxMs || 20000)) {
    const st = await page.evaluate(() => ({ ov: !!document.querySelector('.ov'), scn: !!DS.G.scn, story: !!document.querySelector('.ov.story') }));
    if (!st.ov && !st.scn) return true;
    if (st.story) await L.skipStory(page, 5);
    else {
      const b = await page.$('.ov [data-close], .ov .btn.gold');
      if (b) await b.click().catch(() => {}); else await page.evaluate(() => DS.ui.closeAll());
    }
    await sleep(500);
  }
  return false;
};
// 2.2.4: 칩 줄이 멈출 때까지 (부드러운 밀기 · 관성 · 칩 가장자리 맞춤이 끝나고 scrollLeft 가 여러 프레임 그대로). 정해진 시간만 쉬면 브라우저가 바쁠 때(시험 둘을 함께 돌릴 때) 밀기가 덜 끝나 줄 모양 검사가 흔들렸다
L.chipRest = async function (page, maxMs) {
  await sleep(60);
  return page.evaluate((maxMs) => new Promise(res => {
    const b = document.querySelector('#chips'), t0 = performance.now(); let last = -1, same = 0;
    (function tick() {
      const sl = b ? b.scrollLeft : 0, mx = b ? b.scrollWidth - b.clientWidth : 0, tgt = b && b._tgt != null && b._tgtT && performance.now() - b._tgtT < 3000 ? Math.max(0, Math.min(mx, b._tgt)) : sl, busy = !!(b && (b._gl || b.classList.contains('drag')));
      same = Math.abs(sl - last) < 0.5 && !busy && Math.abs(sl - tgt) < 1.5 ? same + 1 : 0; last = sl;
      if (same >= 8 || performance.now() - t0 > maxMs) { requestAnimationFrame(() => res(same >= 8)); return; }
      requestAnimationFrame(tick);
    })();
  }), maxMs || 6000);
};
// 창 안의 글에서 NaN · undefined · null 찾기
L.badText = async function (page, sel) {
  return page.evaluate(sel => { const el = document.querySelector(sel || 'body'); const t = el ? el.innerText : ''; const m = t.match(/[^\n]{0,30}(NaN|undefined|\bnull\b|\[object)[^\n]{0,30}/g); return m || []; }, sel);
};
L.assert = function (c, msg) { if (!c) throw new Error('ASSERT ' + msg); console.log('ok  ' + msg); };
