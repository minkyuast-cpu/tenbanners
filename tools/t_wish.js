// 따끄쎄이버 — 5.27.0 「찜하기」 검사 (5.29.0 위인만 오는 영웅관에 맞춤): 셋까지 찜 · 한 번에 10%, 30번 안에 반드시 · 온 위인은 찜에서 빠진다 · 찜이 없으면 굴림이 예전과 같다 · 도감의 단추와 표 · 저장
'use strict';
module.exports = async function (page, shot, L) {
  const ev = (f, a) => page.evaluate(f, a), A = (c, m) => { if (!c) throw new Error('ASSERT ' + m); console.log('  ok ' + m); };
  const vp = page.viewportSize();
  await L.newGame(page, { cls: 'inf', name: '김찜' }); await L.closeAll(page);
  await ev(() => { const s = DS.G.save; s.gotMail = (s.gotMail || []).concat((DS.GIFT_MAIL || []).map(g => g.id)); delete s.pmail; DS.G.quiet = true; });
  // ① 규칙: 셋까지, 겹치지 않게, 없는 이름은 안 된다, 풀 수 있다
  let c = await ev(() => { const s = DS.G.save, T = DS.wiWishToggle, r = [T(s, 'luffy'), T(s, 'soro'), T(s, 'nami_x_nope'), T(s, 'ichigo'), T(s, 'naruto')], list = DS.wiWishes(s).slice(), off = T(s, 'soro'), after = DS.wiWishes(s).slice();
    return { r, list, off, after, max: DS.WI_WISH.max, p: DS.WI_WISH.p, txt: r.concat([off]).map(x => x.why || '').join(' ') }; });
  A(c.max === 3 && c.p === 10 && c.r[0].on && c.r[1].on && !c.r[2].on && c.r[2].why && c.r[3].on && !c.r[4].on && c.r[4].full && c.list.join() === 'luffy,soro,ichigo', 'three wishes at most, unknown names refused: ' + c.list.join());
  A(!c.off.on && c.after.join() === 'luffy,ichigo' && !/[—–]|위력|undefined/.test(c.txt), 'a wish can be dropped (' + c.after.join() + '); the fourth is refused with 「' + c.r[4].why + '」');
  // ② 확률 (5.29.0 부터 영웅관에는 위인만 온다): 찜한 위인은 한 번에 10%, 30번 안에는 반드시. 온 사람은 찜에서 빠지고 나머지는 남는다
  c = await ev(() => { const base = JSON.stringify(DS.G.save); let wish = 0, hits = 0, kept = 0, sure = 0;
    for (let i = 0; i < 400; i++) { const s = DS.Save.read(base); s.wi.s = 1000 + i * 7; s.wi.t = i * 3; s.wi.p = 0; s.wi.w = ['luffy', 'ichigo'];
      const r = DS.recruitHero(s, Math.random, {}); if (!r || !r.wi) continue; hits++; const on = r.wi.id === 'luffy' || r.wi.id === 'ichigo';
      if (on) { wish++; if (r.wi.wish === 1 && DS.wiWishes(s).indexOf(r.wi.id) < 0 && DS.wiWishes(s).length === 1 && s.wi.p === 0) kept++; } else if (r.wi.wish === undefined && DS.wiWishes(s).length === 2 && s.wi.p === 1) kept++; }
    for (let i = 0; i < 40; i++) { const s = DS.Save.read(base); s.wi.s = 500 + i * 11; s.wi.t = i; s.wi.p = DS.WI_WISH.pity - 1; s.wi.w = ['luffy', 'ichigo']; const r = DS.recruitHero(s, Math.random, {}); if (r && r.wi && r.wi.wish === 1 && s.wi.p === 0) sure++; }
    return { hits, wish, kept, sure, only: DS.WI_P.only, p: DS.WI_WISH.p, pity: DS.WI_WISH.pity }; });
  A(c.only === true && c.hits === 400, 'every pull at the hall brings a 위인 (' + c.hits + ' of 400)');
  A(c.p === 10 && c.wish >= 22 && c.wish <= 68, 'a wished hero comes about one time in ten: ' + c.wish + ' of ' + c.hits);
  A(c.kept === c.hits && c.pity === 30 && c.sure === 40, 'the hero who came leaves the wish list and the count starts again; on the 30th pull a wished hero is sure (' + c.sure + ' of 40)');
  // ③ 찜이 없으면 누가 올지는 저장의 씨앗만 따른다 (같은 씨앗, 같은 차례 → 같은 위인). 찜이 없으면 천장을 세지 않는다
  c = await ev(() => { const base = JSON.stringify(DS.G.save); const run = () => { const s = DS.Save.read(base); delete s.wi.w; s.wi.s = 4242; s.wi.t = 0; s.wi.p = 0; const out = []; for (let i = 0; i < 12; i++) { const r = DS.recruitHero(s, Math.random, {}); out.push(r && r.wi ? r.wi.id : '-'); } return { ids: out.join(), p: s.wi.p }; };
    const a = run(), b = run(); return { a: a.ids, b: b.ids, p: a.p }; });
  A(c.a === c.b && c.a.indexOf('-') < 0 && c.p === 0, 'with no wish, who comes follows the save alone (' + c.a.split(',').slice(0, 4).join() + ' …) and no count is kept');
  // ④ 함께 있지만 각성 전이면 찜할 수 있고, 오면 각성한다. 각성한 위인은 더 젊어질 수 없을 때만 찜할 수 없다
  c = await ev(() => { const s = DS.G.save; s.wi.w = []; DS.wiForce = 'mihawk'; const r1 = DS.recruitHero(s, Math.random, {}); DS.wiForce = null;
    const t1 = DS.wiWishToggle(s, 'mihawk'); let r2 = null, n = 0;
    while (n++ < 60) { const b = JSON.stringify(s); const t = DS.Save.read(b); t.wi.t += n; t.wi.p = DS.WI_WISH.pity - 1; const r = DS.recruitHero(t, Math.random, {}); if (r && r.wi && r.wi.id === 'mihawk') { const m = t.mercs.filter(x => x.wi === 'mihawk')[0], Y = DS.AGE.year; m.by = t.cal.t - 16.5 * Y; r2 = { k: r.wi.k, wish: r.wi.wish, left: DS.wiWishes(t).length, why: DS.wiWishWhy(t, 'mihawk'), again: DS.wiWishToggle(t, 'mihawk') }; m.by = t.cal.t - 40.5 * Y; r2.room = DS.wiYoungRoom(t, 'mihawk'); r2.old = DS.wiWishToggle(t, 'mihawk'); t.wi.p = DS.WI_WISH.pity - 1; const r3 = DS.recruitHero(t, Math.random, {}); r2.r3 = r3 && r3.wi ? { id: r3.wi.id, k: r3.wi.k, young: r3.wi.young, wish: r3.wi.wish, age: r3.wi.age, left: DS.wiWishes(t).length } : null; break; } }
    return { k1: r1 && r1.wi && r1.wi.k, t1, r2 }; });
  A(c.k1 === 'new' && c.t1.on && c.r2 && c.r2.k === 'up' && c.r2.wish === 1 && c.r2.left === 0, 'a hero already with us can be wished for; when they come again they awaken and leave the list');
  A(c.r2.why && !c.r2.again.on && c.r2.again.why === c.r2.why && /더 젊어질 수 없다/.test(c.r2.why), 'an awakened hero who is already sixteen cannot be wished for (only a ticket would come): 「' + c.r2.why + '」');
  // 5.35.0: 각성한 위인도 젊어질 수 있으면 찜할 수 있다. 오면 젊어지고 찜에서 빠진다
  A(c.r2.room === 10 && c.r2.old.on && c.r2.r3 && c.r2.r3.id === 'mihawk' && c.r2.r3.k === 'dup' && c.r2.r3.young === 10 && c.r2.r3.wish === 1 && c.r2.r3.age === 30 && c.r2.r3.left === 0, 'an awakened hero of forty can be wished for; the sure pull brings them and they grow ten years younger (now ' + (c.r2.r3 && c.r2.r3.age) + ')');
  // ⑤ 도감: 자세히 보기의 단추 한 줄, 카드의 표, 「찜한」 고르기
  await ev(() => { const s = DS.G.save; s.wi.w = ['luffy']; DS.G.quiet = false; DS.ui.closeAll(); DS.wiDexOpen('ichigo'); }); await L.sleep(700);
  c = await ev(() => { const o = document.querySelector('.widex'), w = o.querySelector('.wiwish'), b = w && w.querySelector('[data-wiwish]'), r = w && w.getBoundingClientRect(); return w ? { t: w.innerText.replace(/\s+/g, ' '), pressed: b.getAttribute('aria-pressed'), h: b.getBoundingClientRect().height, fit: r.left >= 0 && r.right <= innerWidth + 0.5, small: parseFloat(getComputedStyle(w.querySelector('small')).fontSize) } : null; });
  A(c && /^찜하기/.test(c.t) && /3명까지 \(1\/3\)/.test(c.t) && c.pressed === 'false' && c.h >= 40 && c.fit && c.small >= 11, 'the hero page has one line: 「' + (c && c.t) + '」 (button ' + (c && Math.round(c.h)) + 'px tall)');
  await page.click('.widex [data-wiwish]'); await L.sleep(500);
  c = await ev(() => { const o = document.querySelector('.widex'), w = o.querySelector('.wiwish'), b = w.querySelector('[data-wiwish]'), toast = (document.querySelector('#toast') || {}).innerText || ''; return { t: w.innerText.replace(/\s+/g, ' '), pressed: b.getAttribute('aria-pressed'), on: w.classList.contains('on'), list: DS.wiWishes(DS.G.save).join(), toast}; });
  A(/^찜 풀기/.test(c.t) && /찜했다 \(2\/3\)\. 한 번에 10%, 30번 안에는 반드시 온다/.test(c.t) && c.pressed === 'true' && c.on && c.list === 'luffy,ichigo' && /쿠로사키 이치고를 찜했다 \(2\/3\)/.test(c.toast), 'tapping it wishes for the hero: 「' + c.t + '」, toast 「' + c.toast.trim() + '」');
  await shot('wish_detail');
  await page.click('.widex [data-wiback]'); await L.sleep(500);
  c = await ev(() => { const o = document.querySelector('.widex'), cards = [...o.querySelectorAll('.wicard.wished')], st = o.querySelector('[data-wistate]'); st.value = 'wish'; st.dispatchEvent(new Event('change', { bubbles: true })); const shown = [...o.querySelectorAll('.wicard')].filter(x => !x.hidden);
    const mark = cards[0] ? getComputedStyle(cards[0], '::after') : null; return { ids: cards.map(x => x.dataset.wiid).sort().join(), shown: shown.map(x => x.dataset.wiid).sort().join(), out: o.querySelector('.wiinfo output').textContent, mark: mark && mark.content, fs: mark && parseFloat(mark.fontSize), hint: o.querySelector('.wiinfo details p').textContent, name: (o.querySelector('.wicard[data-wiid="ichigo"] b') || {}).textContent }; });
  A(c.ids === 'ichigo,luffy' && c.shown === 'ichigo,luffy' && c.out === '2명' && /찜/.test(c.mark) && c.fs >= 10 && /3명까지 찜해 두면/.test(c.hint) && c.name === '쿠로사키 이치고', 'wished cards carry a 「찜」 mark and 「찜한」 shows only them (' + c.shown + ')');
  await shot('wish_list');
  // ⑥ 찜한 위인이 올 때: 머리글이 달라진다
  await ev(() => { DS.ui.closeAll(); const s = DS.G.save; DS.wiForce = 'luffy'; const r = DS.recruitHero(s, Math.random, {}); DS.wiForce = null; window.__r = r; DS.wiCutForce = true; s.opt.cine = 'full'; DS.wiCut(r); }); await L.sleep(900);
  c = await ev(() => { const o = document.querySelector('.wicutov'), r = window.__r; return { wish: r.wi.wish, k: r.wi.k, t: o ? o.innerText.replace(/\s+/g, ' ') : '', cls: o ? o.querySelector('.wicut').className : '', left: DS.wiWishes(DS.G.save).join(), fit: o ? o.querySelector('.wicin').getBoundingClientRect().right <= innerWidth + 0.5 : false }; });
  A(c.wish === 1 && c.k === 'new' && /찜한 위인이 왔다/.test(c.t) && /몽키 D\. 루피/.test(c.t) && /\bwish\b/.test(c.cls) && c.left === 'ichigo' && c.fit && !/[—–]|위력|undefined/.test(c.t), 'when a wished hero comes the scene says so (' + c.t.slice(0, 40) + '); the list is now ' + c.left);
  await shot('wish_came');
  await ev(() => { DS.wiCutEnd(); DS.wiCutForce = false; DS.ui.closeAll(); }); await L.sleep(400);
  // ⑦ 영웅관 한 줄과 작품 명단
  c = await ev(() => { const s = DS.G.save, a = DS.wiPityHtml(s), w0 = s.wi.w; delete s.wi.w; const b = DS.wiPityHtml(s); s.wi.w = w0; return { a: a.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '), b: b.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ') }; });
  A(/찜한 위인까지 \d+번 한 번에 10% · 찜 1명/.test(c.a) && /도감에서 찜해 두면 그 위인이 더 잘 온다/.test(c.b) && !/위인까지 \d+번/.test(c.b), 'the recruit hall line counts down to the wished hero (' + c.a.trim() + '); with no wish it only points to the dex');
  await ev(() => { DS.ui.closeAll(); DS.wiDexOpen('ichigo'); }); await L.sleep(600);
  await page.click('.widex [data-work]'); await L.sleep(600);
  c = await ev(() => { const o = document.querySelector('.wktrail'), b = o && o.querySelector('[data-wkmember="ichigo"] strong'); return { t: b ? b.textContent : '' }; });
  A(/^찜 · 만나기 전$/.test(c.t), 'the work roster marks a wished hero: 「' + c.t + '」');
  await ev(() => DS.ui.closeAll()); await L.sleep(300);
  // ⑧ 저장: 망가진 칸은 걷히고, 찜이 없던 옛 저장은 그대로
  c = await ev(() => { const t = JSON.parse(JSON.stringify(DS.G.save)); t.wi.w = ['ichigo', 'ichigo', 'nope', 7, 'soro', 'naruto', 'nami']; const r = DS.Save.read(JSON.stringify(t)); const o = JSON.parse(JSON.stringify(DS.G.save)); delete o.wi.w; const r2 = DS.Save.read(JSON.stringify(o)); const j = JSON.parse(JSON.stringify(DS.G.save)); j.wi.w = 'x'; const r3 = DS.Save.read(JSON.stringify(j)); return { w: r.wi.w, old: r2.wi.w === undefined, junk: r3.wi.w === undefined }; });
  A(JSON.stringify(c.w) === '["ichigo","soro","naruto"]' && c.old && c.junk, 'the save keeps three known names ' + JSON.stringify(c.w) + '; old saves have no wish field');
  // ⑨ 좁은 화면 (320)
  await page.setViewportSize({ width: 320, height: 640 }); await L.sleep(300);
  await ev(() => { DS.ui.closeAll(); DS.wiDexOpen('soro'); }); await L.sleep(700);
  c = await ev(() => { const o = document.querySelector('.widex'), w = o.querySelector('.wiwish'), r = w.getBoundingClientRect(), b = w.querySelector('.btn').getBoundingClientRect(); return { fit: r.left >= 0 && r.right <= innerWidth + 0.5 && b.right <= innerWidth && document.documentElement.scrollWidth <= innerWidth + 1, h: b.height }; });
  A(c.fit && c.h >= 40, 'at 320 wide the wish line fits');
  await shot('wish_320');
  await page.setViewportSize(vp); await L.sleep(300);
  console.log('PASS t_wish');
};
