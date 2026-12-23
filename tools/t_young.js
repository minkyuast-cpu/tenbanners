// 따끄쎄이버 — 5.33.0 「다시 젊어진다」 검사: 이미 각성한 위인이 또 오면 모집권 대신 열 살 젊어진다 · 열여섯 살 아래로는 내려가지 않는다 · 더 젊어질 수 없으면 모집권 · 노년에서 벗어난다
'use strict';
module.exports = async function (page, shot, L) {
  const ev = (f, a) => page.evaluate(f, a), A = (c, m) => { if (!c) throw new Error('ASSERT ' + m); console.log('  ok ' + m); };
  const vp = page.viewportSize();
  await L.newGame(page, { cls: 'inf', name: '김젊음' }); await L.closeAll(page);
  await ev(() => { const s = DS.G.save; s.gotMail = (s.gotMail || []).concat((DS.GIFT_MAIL || []).map(g => g.id)); delete s.pmail; DS.G.quiet = true; s.opt.cine = 'full'; });
  // (나이는 반 해를 더해 둔다: 꼭 맞는 해에서는 소수 셈으로 한 살이 어긋날 수 있다)
  // ① 처음 오고, 또 와서 각성하고, 세 번째에는 열 살 젊어진다 (모집권은 받지 않는다)
  let c = await ev(() => { const s = DS.G.save, Y = DS.AGE.year, pull = () => { DS.wiForce = 'mihawk'; const r = DS.recruitHero(s, Math.random, {}); DS.wiForce = null; return r; };
    const r1 = pull(), m = s.mercs.filter(x => x.wi === 'mihawk')[0]; m.by = s.cal.t - 45.5 * Y; m.ls = 70; const P = s.lin && s.lin.P, p = P && m.pid ? P[m.pid] : null; if (p) p.by = m.by;
    const r2 = pull(), t0 = s.tickets || 0, by0 = m.by, a0 = DS.ageOf(s, m), r3 = pull();
    return { k: [r1.wi.k, r2.wi.k, r3.wi.k], young: r3.wi.young, age: r3.wi.age, a0, a1: DS.ageOf(s, m), dby: (m.by - by0) / Y, tk: (s.tickets || 0) - t0, p: p ? p.by === m.by : null, n: s.mercs.filter(x => x.wi === 'mihawk').length, wa: m.wa, Y: DS.WI_YOUNG }; });
  A(c.k.join() === 'new,up,dup' && c.Y.years === 10 && c.Y.min === 16, 'the same hero three times: comes, awakens, comes again');
  A(c.young === 10 && c.a0 === 45 && c.a1 === 35 && c.age === 35 && c.dby === 10 && c.tk === 0 && c.n === 1 && c.wa === 1 && c.p !== false, 'the third time the awakened hero grows ten years younger (45 → ' + c.a1 + ') and no ticket is given');
  // ② 열여섯 살 아래로는 내려가지 않는다. 더 젊어질 수 없으면 예전처럼 모집권 한 장
  c = await ev(() => { const s = DS.G.save, Y = DS.AGE.year, m = s.mercs.filter(x => x.wi === 'mihawk')[0], pull = () => { DS.wiForce = 'mihawk'; const r = DS.recruitHero(s, Math.random, {}); DS.wiForce = null; return r; };
    m.by = s.cal.t - 20.5 * Y; const t0 = s.tickets || 0, r1 = pull(), a1 = DS.ageOf(s, m), t1 = s.tickets || 0, r2 = pull(), a2 = DS.ageOf(s, m), t2 = s.tickets || 0;
    return { y1: r1.wi.young, a1, d1: t1 - t0, y2: r2.wi.young, a2, d2: t2 - t1, k: r2.wi.k }; });
  A(c.y1 === 4 && c.a1 === 16 && c.d1 === 0, 'at twenty the hero only goes back to sixteen (' + c.y1 + ' years)');
  A(c.y2 === undefined && c.a2 === 16 && c.d2 === 1 && c.k === 'dup', 'at sixteen there is nothing to give back, so a ticket comes as before');
  // ③ 노년에서 벗어난다: 노년의 표시와 능력 깎임이 걷힌다
  c = await ev(() => { const s = DS.G.save, Y = DS.AGE.year, m = s.mercs.filter(x => x.wi === 'mihawk')[0], ch = s.chars[m.o] || s.chars[s.hero];
    m.ls = 60; m.by = s.cal.t - 56.5 * Y; m.eld = 1; m.eldW = 5; const st0 = DS.ageStage(s, m), u0 = DS.cmdSpec(ch, false, m).atk;
    DS.wiForce = 'mihawk'; const r = DS.recruitHero(s, Math.random, {}); DS.wiForce = null; const u1 = DS.cmdSpec(ch, false, m).atk;
    return { st0, st1: DS.ageStage(s, m), eld: m.eld, eldW: m.eldW, y: r.wi.young, left: m.ls - DS.ageOf(s, m), u0, u1, mul: DS.AGE.elderMul }; });
  A(c.st0 === 'elder' && c.st1 === 'adult' && c.eld === undefined && c.eldW === undefined && c.y === 10 && c.left === 14, 'an old hero with four years left has fourteen again and is no longer marked old');
  A(c.u1 > c.u0 && Math.abs(c.u0 / c.u1 - c.mul) < 0.03, 'the attack cut of old age is gone (' + c.u0 + ' → ' + c.u1 + ')');
  // ④ 맹주인 위인: 나이는 가문 줄에 있다
  c = await ev(() => { const s = JSON.parse(JSON.stringify(DS.G.save)), t = DS.Save.read(JSON.stringify(s)), ch = t.chars[t.hero], Y = DS.AGE.year; ch.by = t.cal.t - 40.5 * Y; const n = DS.wiYounger(t, { lord: 1, ch, who: ch.ps }); return { n, age: DS.ageOf(t, ch), none: DS.wiYounger(t, { who: {} }), noAge: DS.wiYounger(t, null) }; });
  A(c.n === 10 && c.age === 30 && c.none === 0 && c.noAge === 0, 'a hero who is the lord grows younger on the house row; someone without an age gets nothing');
  // ⑤ 장면과 알림: 「10살 젊어졌다. 이제 n살」
  await ev(() => { const s = DS.G.save, Y = DS.AGE.year, m = s.mercs.filter(x => x.wi === 'mihawk')[0]; m.ls = 70; m.by = s.cal.t - 48.5 * Y; DS.wiForce = 'mihawk'; const r = DS.recruitHero(s, Math.random, {}); DS.wiForce = null; window.__r = r; DS.G.quiet = false; DS.wiCutForce = true; DS.wiCut(r); }); await L.sleep(900);
  c = await ev(() => { const o = document.querySelector('.wicutov'), b = o && o.querySelector('.wicin').getBoundingClientRect(); return { t: o ? o.innerText.replace(/\s+/g, ' ') : '', fit: !!b && b.left >= 0 && b.right <= innerWidth + 0.5, r: window.__r.wi }; });
  A(c.r.k === 'dup' && c.r.young === 10 && c.r.age === 38 && /다시 만난 위인/.test(c.t) && /10살 젊어졌다\. 이제 38살/.test(c.t) && !/모집권/.test(c.t) && c.fit && !/[—–]|위력|undefined/.test(c.t), 'the scene says so: 「' + c.t.slice(0, 80) + '」');
  await shot('young_cut');
  await ev(() => { DS.wiCutEnd(); DS.wiCutForce = false; DS.G.quiet = true; DS.ui.closeAll(); }); await L.sleep(500);
  // ⑥ 열 번 모집의 한 장: 「10살 젊어짐」, 모집권 줄과 따로 센다
  await ev(() => { const s = DS.G.save, Y = DS.AGE.year, m = s.mercs.filter(x => x.wi === 'mihawk')[0]; const pull = () => { DS.wiForce = 'mihawk'; const r = DS.recruitHero(s, Math.random, {}); DS.wiForce = null; return r; };
    m.by = s.cal.t - 50.5 * Y; const a = pull(); m.by = s.cal.t - 16.5 * Y; const b = pull(); DS.wiTenShow([a, b]); }); await L.sleep(900);
  c = await ev(() => { const o = document.querySelector('.tenov'), rows = o ? [...o.querySelectorAll('.tenrow')] : []; return { tags: rows.map(r => r.querySelector('.tentag').textContent).join('|'), cls: rows.map(r => r.className).join('|'), sum: o ? o.querySelector('.tensum').textContent : '', fit: o ? rows.every(r => r.scrollWidth <= r.clientWidth + 1) : false, op: rows.length ? getComputedStyle(rows[0]).opacity : '' }; });
  A(c.tags === '10살 젊어짐|모집권 1장' && /\byg\b/.test(c.cls.split('|')[0]) && !/\byg\b/.test(c.cls.split('|')[1]) && /젊어진 위인 1명 · 모집권 1장/.test(c.sum) && c.fit && c.op === '1', 'the ten-pull sheet marks it: ' + c.tags + ' (' + c.sum + ')');
  await shot('young_sheet');
  await ev(() => DS.ui.closeAll()); await L.sleep(300);
  // ⑦ 안내 글과 저장
  await ev(() => { DS.ui.closeAll(); DS.wiDexOpen(); }); await L.sleep(600);
  c = await ev(() => { const o = document.querySelector('.widex'), h = o.querySelector('.wiinfo details p').textContent, s = DS.G.save, m = s.mercs.filter(x => x.wi === 'mihawk')[0], r = DS.Save.read(JSON.stringify(s)), m2 = r.mercs.filter(x => x.wi === 'mihawk')[0]; return { h, same: m2.by === m.by && m2.ls === m.ls && m2.wa === 1 }; });
  A(/각성한 위인이 또 오면 10살 젊어진다/.test(c.h) && c.same, 'the dex explains it and the younger age survives a save: 「' + c.h.slice(0, 70) + '」');
  // ⑦-2 (5.35.0) 각성한 위인도 찜한다: 도감의 찜 줄이 젊어질 해와 지금 나이를 말하고, 찜한 위인이 젊어지면 장면의 머리글이 달라진다
  await ev(() => { const s = DS.G.save, Y = DS.AGE.year, m = s.mercs.filter(x => x.wi === 'mihawk')[0]; m.ls = 70; m.by = s.cal.t - 44.5 * Y; s.wi.w = []; DS.ui.closeAll(); DS.wiDexOpen('mihawk'); }); await L.sleep(700);
  c = await ev(() => { const o = document.querySelector('.widex'), w = o.querySelector('.wiwish'); return { t: w ? w.innerText.replace(/\s+/g, ' ') : '', room: DS.wiYoungRoom(DS.G.save, 'mihawk'), age: DS.wiAgeOf(DS.G.save, 'mihawk'), fit: w ? w.getBoundingClientRect().right <= innerWidth + 0.5 : false }; });
  A(c.room === 10 && c.age === 44 && /^찜하기 찜하면 다시 올 확률이 오른다\. 또 오면 10살 젊어진다 \(지금 44살\)$/.test(c.t) && c.fit, 'an awakened hero has a wish line that says what will happen: 「' + c.t + '」');
  await page.click('.widex [data-wiwish="mihawk"]'); await L.sleep(400);
  await shot('young_wish');
  await ev(() => { const s = DS.G.save; DS.ui.closeAll(); s.wi.p = DS.WI_WISH.pity - 1; const r = DS.recruitHero(s, Math.random, {}); window.__r2 = r; DS.G.quiet = false; DS.wiCutForce = true; DS.wiCut(r); }); await L.sleep(900);
  c = await ev(() => { const o = document.querySelector('.wicutov'), r = window.__r2.wi; return { r, t: o ? o.innerText.replace(/\s+/g, ' ') : '', left: DS.wiWishes(DS.G.save).length }; });
  A(c.r.id === 'mihawk' && c.r.k === 'dup' && c.r.young === 10 && c.r.wish === 1 && c.left === 0 && /찜한 위인이 젊어졌다/.test(c.t) && /10살 젊어졌다\. 이제 34살/.test(c.t), 'the wished awakened hero comes on the sure pull and the scene says 「찜한 위인이 젊어졌다」');
  await ev(() => { DS.wiCutEnd(); DS.wiCutForce = false; DS.G.quiet = true; DS.ui.closeAll(); window.__r = window.__r2; }); await L.sleep(400);
  // ⑧ 좁은 화면 (320): 장면
  await page.setViewportSize({ width: 320, height: 640 }); await L.sleep(300);
  await ev(() => { DS.ui.closeAll(); DS.G.quiet = false; DS.wiCutForce = true; DS.wiCut(window.__r); }); await L.sleep(900);
  c = await ev(() => { const o = document.querySelector('.wicutov'), b = o.querySelector('.wicin').getBoundingClientRect(); return { fit: b.left >= 0 && b.right <= innerWidth + 0.5 && document.documentElement.scrollWidth <= innerWidth + 1 }; });
  A(c.fit, 'at 320 wide the scene fits');
  await ev(() => { DS.wiCutEnd(); DS.wiCutForce = false; DS.G.quiet = true; DS.ui.closeAll(); });
  await page.setViewportSize(vp); await L.sleep(300);
  console.log('PASS t_young');
};
