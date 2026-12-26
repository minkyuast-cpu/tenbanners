// 따끄쎄이버 — 5.31.0 「열 번 모집」 검사: 모집권 → 골드 차례로 열 번 · 값은 한 번씩 부를 때와 같다 · 결과는 열 줄 한 장 · 찜과 각성이 눈에 띈다
'use strict';
module.exports = async function (page, shot, L) {
  const ev = (f, a) => page.evaluate(f, a), A = (c, m) => { if (!c) throw new Error('ASSERT ' + m); console.log('  ok ' + m); };
  const vp = page.viewportSize(), last = "[].slice.call(document.querySelectorAll('#app .ov')).pop()";
  await L.newGame(page, { cls: 'inf', name: '김열번', plain: true });      // 5.36.0: 열 사람이 모두 새로 오는 것을 세는 시험이라 맹주는 위인이 아닌 사람으로 await L.closeAll(page);
  await ev(() => { const s = DS.G.save; s.gotMail = (s.gotMail || []).concat((DS.GIFT_MAIL || []).map(g => g.id)); delete s.pmail; DS.G.quiet = true; s.opt.cine = 'full'; });
  // ① 모아 둔 모집권으로 열 번
  await ev(() => { DS.G.save.tickets = 12; });
  await ev(() => { DS.ui.closeAll(); DS.openShop('merc'); }); await L.sleep(700);
  let c = await ev(() => { const s = DS.G.save, o = [].slice.call(document.querySelectorAll('#app .ov')).pop(), b = o.querySelector('[data-pull10]'), one = o.querySelector('[data-pull="1"]'), r = b.getBoundingClientRect(), r1 = one.getBoundingClientRect(); return { wtk: s.tickets, plan: DS.tenPlan(s), t: b.innerText.replace(/\s+/g, ' '), gold: b.classList.contains('gold'), h: r.height, side: Math.abs(r.top - r1.top) < 2 && r.left > r1.right - 1, fit: r.right <= innerWidth + 0.5, g0: s.gold, n0: s.mercs.filter(m => m.wi).length }; });
  A(c.wtk === 12 && c.plan.w === 0 && c.plan.t === 10 && c.plan.g === 0 && c.plan.ok && /^열 번 모집 모집권 10장$/.test(c.t) && c.gold && c.h >= 44 && c.side && c.fit, 'a player saving up 12 tickets can spend ten at once: 「' + c.t + '」, next to the single button');
  await shot('ten_button');
  const g0 = c.g0;
  await page.click('#app .ov [data-pull10]'); await L.sleep(1500);
  c = await ev(() => { const s = DS.G.save, o = document.querySelector('.tenov'), rows = o ? [...o.querySelectorAll('.tenrow')] : [], names = rows.map(r => r.querySelector('b').textContent); const box = o && o.querySelector('.result').getBoundingClientRect();
    return { n: rows.length, h2: o ? o.querySelector('h2').textContent : '', sum: o ? o.querySelector('.tensum').textContent : '', wi: s.mercs.filter(m => m.wi).length + (s.chars[s.hero].ps && s.chars[s.hero].ps.wi ? 1 : 0), wtk: (s.tickets || 0) - 2, gold: s.gold, uniq: new Set(names).size, tags: rows.map(r => r.querySelector('.tentag').textContent).join('|'), por: rows.filter(r => r.querySelector('.tenpor canvas, .tenpor .spr, .tenpor img')).length, fit: !!box && box.left >= 0 && box.right <= innerWidth + 0.5 && box.bottom <= innerHeight + 0.5, small: rows.some(r => parseFloat(getComputedStyle(r.querySelector('small')).fontSize) < 11), rh: rows.length ? rows[0].getBoundingClientRect().height : 0, t: o ? o.innerText.replace(/\s+/g, ' ') : '', cut: !!document.querySelector('.wicutov') }; });
  // 한 번에 같은 위인이 두 번 오면 가문에는 한 명만 남고 두 번째 줄은 각성이다.
  const check = await ev(() => {
    const s = DS.G.save, rows = [...document.querySelectorAll('.tenov .tenrow')], count = new Map();
    const valid = rows.every(r => {
      const id = r.dataset.widex, n = count.get(id) || 0;
      count.set(id,n+1);
      return r.classList.contains(n === 0 ? 'k-new' : n === 1 ? 'k-up' : 'k-dup');
    });
    const on = rows.filter(r => r.classList.contains('ten-on') && r.querySelector('small').textContent.endsWith('출전'));
    const party = s.party.filter(h => h !== s.hero).map(h => DS.bearer(s,s.chars[h],1).wi);
    return { valid:valid && [...count.keys()].every(id => s.mercs.some(m => m.wi === id)), size:count.size,
      marked:on.map(r => r.dataset.widex).sort().join() === party.sort().join() };
  });
  A(check.valid && check.marked,'every draw matches a recruit, awakening or duplicate and each active recruit is marked once');
  A(c.n === 10 && c.h2 === '열 사람이 왔다' && c.wtk === 0 && c.gold === g0 && c.wi === check.size && !c.cut, 'ten heroes came for ten tickets and no gold (' + c.wi + ' heroes in the house now); quiet play shows no scene');
  A(/새로 온 위인 \d+명/.test(c.sum) && c.por === 10 && await page.locator(".tenrow .ink-ten").count() === 10 && c.fit && !c.small && c.rh >= 44 && !/[—–]|위력|undefined/.test(c.t), 'one sheet lists all ten with faces: 「' + c.sum + '」 (' + c.tags + ')');
  await shot('ten_sheet');
  await page.click('.tenov [data-close]'); await L.sleep(500);
  c = await ev(() => ({ toast: (document.querySelector('#toast') || {}).innerText || '', open: !!document.querySelector('.tenov') }));
  A(!c.open && /새로 온 위인/.test(c.toast), 'closing it leaves a short summary: 「' + c.toast.trim() + '」');
  // ② 섞어서: 영웅 모집권 3장 + 골드 일곱 번. 값은 한 번씩 부를 때와 같다 (에누리 없음). 빈 가문이 찰수록 값이 오르므로 단추에는 가장 많이 들 때의 값을 적는다
  c = await ev(() => { const s = DS.G.save; s.tickets = 3; s.gold = 5000000; const P = DS.tenPlan(s), seq = []; for (let i = 0; i < 7; i++) seq.push(DS.recruitPrice(s, i)); return { P, first: DS.recruitPrice(s, 0), total: DS.recruitTotal(s, 7), heat: DS.recruitHeat(s), e: DS.recruitOpenN(s) }; });
  A(c.P.w === 0 && c.P.t === 3 && c.P.g === 7 && c.P.ok && c.P.min >= c.first * 7 && c.P.gold >= c.P.min, 'three tickets and seven paid pulls: between ' + c.P.min + ' (empty houses stay) and ' + c.P.gold + ' (one fills each time); ' + c.e + ' empty houses now');
  const lo = c.first * 7, hi = c.P.gold, heat0 = c.heat, more = c.P.gold > c.P.min;
  await ev(() => { DS.ui.closeAll(); DS.openShop('merc'); }); await L.sleep(600);
  c = await ev(() => { const o = [].slice.call(document.querySelectorAll('#app .ov')).pop(); return o.querySelector('[data-pull10]').innerText.replace(/\s+/g, ' '); });
  A((more ? /^열 번 모집 모집권 3장 \+ 최대 [\d,]+$/ : /^열 번 모집 모집권 3장 \+ [\d,]+$/).test(c) && c.replace(/[^\d]/g, '').slice(1) === String(hi), 'the button says what it will spend at most: 「' + c + '」');
  // 한 번씩 부를 때의 값을 그대로 낸다: 부를 때마다 그때의 값을 적어 두고 견준다
  await ev(() => { const s = DS.G.save, rh = DS.recruitHero; window.__paid = []; DS.recruitHero = function (sv) { const before = DS.recruitPrice(sv, 0), tk = sv.tickets || 0, r = rh.apply(this, arguments); if (r) window.__paid.push(tk > 0 ? 0 : before); return r; }; window.__rh = rh; });
  await page.click('#app .ov [data-pull10]'); await L.sleep(1500);
  c = await ev(() => { DS.recruitHero = window.__rh; const s = DS.G.save, o = document.querySelector('.tenov'); return { n: o ? o.querySelectorAll('.tenrow').length : 0, tk: s.tickets || 0, spent: 5000000 - s.gold, heat: DS.recruitHeat(s), paid: window.__paid, sum: window.__paid.reduce((a, b) => a + b, 0) }; });
  A(c.n === 10 && c.tk === 0 && c.paid.slice(0, 3).join() === '0,0,0', 'ten came; the three tickets went first');
  A(c.spent === c.sum && c.spent >= lo && c.spent <= hi && Math.abs(c.heat - (heat0 + 7)) < 0.01, 'gold spent is exactly the seven single prices at the time of each pull (' + c.paid.slice(3).join(' + ') + ' = ' + c.spent + '), never more than the button said (' + hi + ')');
  await ev(() => DS.ui.closeAll()); await L.sleep(300);
  // ③ 골드가 모자라면 아무도 부르지 않는다
  c = await ev(() => { const s = DS.G.save; s.tickets = 0; delete s.wtk; s.gold = 10; DS.ui.closeAll(); DS.openShop('merc'); const n0 = s.mercs.length; return { n0, P: DS.tenPlan(s) }; }); await L.sleep(600);
  const n0 = c.n0;
  A(!c.P.ok && c.P.g === 10, 'with no tickets and no gold the plan is not affordable');
  await page.click('#app .ov [data-pull10]'); await L.sleep(600);
  c = await ev(() => { const s = DS.G.save, o = [].slice.call(document.querySelectorAll('#app .ov')).pop(), b = o.querySelector('[data-pull10]'); return { n: s.mercs.length, gold: s.gold, ten: !!document.querySelector('.tenov'), poor: b.classList.contains('poor') }; });
  A(c.n === n0 && c.gold === 10 && !c.ten && c.poor, 'pressing it then calls no one and takes nothing');
  await ev(() => DS.ui.closeAll()); await L.sleep(300);
  // ④ 찜과 각성이 눈에 띈다. 장면은 가장 반가운 한 사람만 (찜한 위인)
  await ev(() => { const s = DS.G.save; s.gold = 9999999; DS.G.quiet = true; const have = id => s.mercs.some(m => m.wi === id); const pick = DS.WI_LIST.map(w => w.id).filter(id => !have(id));
    const a = pick[0], b = pick[1], w = pick[2]; DS.wiForce = a; const r1 = DS.recruitHero(s, Math.random, {}); const r2 = DS.recruitHero(s, Math.random, {}); DS.wiForce = b; const r3 = DS.recruitHero(s, Math.random, {}); DS.wiWishToggle(s, w); DS.wiForce = w; const r4 = DS.recruitHero(s, Math.random, {}); DS.wiForce = null;
    window.__rs = [r1, r2, r3, r4]; window.__w = DS.WI[w].n; DS.G.quiet = false; DS.wiTenShow(window.__rs); }); await L.sleep(1200);
  // 7.8.0: 한 명씩 넘겨 본다. 찜한 위인이 맨 끝
  const names = [];
  for (let i = 0; i < 4; i++) { await page.waitForFunction(() => document.querySelector('.hdw-card.open'), null, { timeout: 5000 }); await L.sleep(320); names.push(await ev(() => document.querySelector('.hdw-front h2').textContent)); if (i === 3) await shot('ten_cut'); await page.click('[data-hdwnext]'); await L.sleep(80); }
  A(names[3] === await ev(() => window.__w), 'one hero at a time, the wished hero (' + names[3] + ') last: ' + names.join(', ')); await L.sleep(700);
  c = await ev(() => { const o = document.querySelector('.tenov'), rows = o ? [...o.querySelectorAll('.tenrow')] : []; return { n: rows.length, h2: o ? o.querySelector('h2').textContent : '', k: rows.map(r => r.className.replace(/tenrow\s*/, '')).join('|'), tags: rows.map(r => r.querySelector('.tentag').textContent).join('|'), sum: o ? o.querySelector('.tensum').textContent : '' }; });
  A(c.n === 4 && c.h2 === '4명이 왔다' && /k-new/.test(c.k) && /k-up/.test(c.k) && /wish/.test(c.k) && /각성 \+25%/.test(c.tags) && /찜새로/.test(c.tags) && /각성 1명/.test(c.sum), 'then the sheet marks the awakening (+25%) and the wished hero: ' + c.tags);
  await shot('ten_marks');
  // ⑤ 좁은 화면 (320)
  await page.setViewportSize({ width: 320, height: 640 }); await L.sleep(400);
  c = await ev(() => { const o = document.querySelector('.tenov'), box = o.querySelector('.result').getBoundingClientRect(), rows = [...o.querySelectorAll('.tenrow')]; return { fit: box.left >= 0 && box.right <= innerWidth + 0.5 && rows.every(r => r.getBoundingClientRect().right <= innerWidth + 0.5 && r.scrollWidth <= r.clientWidth + 1) && document.documentElement.scrollWidth <= innerWidth + 1 }; });
  A(c.fit, 'at 320 wide the sheet fits');
  await ev(() => { DS.G.quiet = true; DS.ui.closeAll(); const s = DS.G.save; s.tickets = 1; DS.openShop('merc'); }); await L.sleep(700);
  c = await ev(() => { const o = [].slice.call(document.querySelectorAll('#app .ov')).pop(), b = o.querySelector('[data-pull10]'), r = b.getBoundingClientRect(), b1 = o.querySelector('[data-pull="1"]').getBoundingClientRect(); return { fit: r.right <= innerWidth + 0.5 && b1.left >= 0 && b.scrollWidth <= b.clientWidth + 1, h: r.height }; });
  A(c.fit && c.h >= 44, 'and the two buttons still fit side by side');
  await shot('ten_320');
  await page.setViewportSize(vp); await L.sleep(300);
  console.log('PASS t_ten');
};
