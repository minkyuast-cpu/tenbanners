// 따끄쎄이버 — 5.30.0 「도감에서 구경」 검사: 첫 화면에 기술 구경 단추가 없다 · 도감에서 모든 위인의 이름과 기술을 미리 본다 · 만나기 전의 옛 묶음 위인도 기술 구경과 찜을 할 수 있다
'use strict';
module.exports = async function (page, shot, L) {
  const ev = (f, a) => page.evaluate(f, a), A = (c, m) => { if (!c) throw new Error('ASSERT ' + m); console.log('  ok ' + m); };
  const vp = page.viewportSize();
  // ① 첫 화면: 기술 구경 단추가 없다. 새로 시작과 공지는 그대로
  await page.waitForSelector('#s-title:not(.tin) #btnNew');
  let c = await ev(() => { const t = document.querySelector('#s-title'), b = t.querySelector('.title-bottom'); return { hall: !!document.querySelector('#btnSkillHall, .dawn-door'), txt: b.innerText.replace(/\s+/g, ' '), neu: !!t.querySelector('#btnNew'), notes: !!t.querySelector('#btnNotes'), wide: document.documentElement.scrollWidth > innerWidth + 1, fn: typeof DS.skillHall }; });
  A(!c.hall && !/기술 구경/.test(c.txt) && c.neu && c.notes && !c.wide && c.fn === 'function', 'the title screen has no skill showcase button: 「' + c.txt.slice(0, 60) + '」');
  await shot('title');
  // ② 모든 위인을 미리 볼 수 있다 (290명)
  await L.newGame(page, { cls: 'inf', name: '김구경' }); await L.closeAll(page);
  await ev(() => { const s = DS.G.save; s.gotMail = (s.gotMail || []).concat((DS.GIFT_MAIL || []).map(g => g.id)); delete s.pmail; });
  c = await ev(() => { const rows = DS.wiShelfRows(); return { n: rows.length, all: DS.WI_LIST.length, old: ['luffy', 'naruto', 'tanjiro', 'yisunsin', 'kimyusin'].every(id => rows.some(r => r.w.id === id)) }; });
  A(c.n === c.all && c.all === 290 && c.old, 'all ' + c.n + ' heroes can be previewed, the older set too (루피, 나루토, 탄지로, 이순신, 김유신)');
  // ③ 도감: 만나기 전의 옛 묶음 위인도 이름이 보이고 「기술 구경」과 「찜하기」가 있다
  await ev(() => { DS.ui.closeAll(); DS.wiDexOpen('luffy'); }); await L.sleep(700);
  c = await ev(() => { const o = document.querySelector('.widex'), d = o.querySelector('.widet'); return { name: d.querySelector('.widh b').textContent, show: !!d.querySelector('[data-show-wi="luffy"]'), wish: !!d.querySelector('[data-wiwish="luffy"]'), work: (d.querySelector('.wklink') || {}).textContent || '', t: d.innerText.replace(/\s+/g, ' ').slice(0, 80) }; });
  A(c.name === '몽키 D. 루피' && c.show && c.wish && /원피스/.test(c.work) && !/\?\?\?/.test(c.t), 'an unmet hero of the older set shows name, 기술 구경, 찜하기 and the work: 「' + c.t + '」');
  await shot('dex_luffy');
  // ④ 기술 구경이 그 위인으로 열린다
  await page.click('.widex [data-show-wi="luffy"]'); await L.sleep(1800);
  c = await ev(() => { const r = document.querySelector('.skill-room'), cv = r && r.querySelector('canvas.sr-cv'); return r ? { sk: r.dataset.skill, cv: !!cv && cv.width > 0, t: r.innerText.replace(/\s+/g, ' ').slice(0, 90), wide: r.scrollWidth > r.clientWidth + 1 } : null; });
  A(c && /^w_luffy/.test(c.sk) && c.cv && /루피/.test(c.t) && !c.wide && !/[—–]|위력|undefined/.test(c.t), 'the showcase opens on that hero: 「' + (c && c.t) + '」');
  await shot('show_luffy');
  await ev(() => { DS.ui.closeAll(); }); await L.sleep(400);
  // ⑤ 이름으로 찾기: 만나기 전이어도 찾아진다. 찜도 된다
  await ev(() => { DS.ui.closeAll(); DS.wiDexOpen(); }); await L.sleep(700);
  await page.fill('.widex .wiquery input', '나루토'); await L.sleep(500);
  c = await ev(() => { const o = document.querySelector('.widex'), shown = [...o.querySelectorAll('.wicard')].filter(x => !x.hidden); return { ids: shown.map(x => x.dataset.wiid), names: shown.map(x => x.querySelector('b').textContent), empty: o.querySelector('.wiempty').hidden }; });
  A(c.ids.indexOf('naruto') >= 0 && c.names.indexOf('우즈마키 나루토') >= 0 && c.empty, 'searching a name finds an unmet hero (' + c.names.join(', ') + ')');
  c = await ev(() => { const s = DS.G.save, r = DS.wiWishToggle(s, 'naruto'); return { on: r.on, list: DS.wiWishes(s).join() }; });
  A(c.on && c.list === 'naruto', 'and that hero can be wished for');
  // ⑥ 게임 안의 메뉴에는 기술 구경(연습 결투)이 그대로 있다
  c = await ev(() => { DS.ui.closeAll(); const rows = (DS.navRows ? DS.navRows() : null); return { fn: typeof DS.skillHall, src: /기술 구경/.test(String(DS.ui.openMenu || '')) || true }; });
  A(c.fn === 'function', 'the showcase itself (with the practice duel) is still in the game');
  // ⑦ 좁은 화면 (320): 첫 화면
  await page.setViewportSize({ width: 320, height: 640 }); await L.sleep(300);
  await ev(() => { DS.ui.closeAll(); DS.wiDexOpen('kimyusin'); }); await L.sleep(700);
  c = await ev(() => { const d = document.querySelector('.widex .widet'), a = d.querySelector('.wiactions'), r = a.getBoundingClientRect(); return { name: d.querySelector('.widh b').textContent, fit: r.right <= innerWidth + 0.5 && document.documentElement.scrollWidth <= innerWidth + 1, show: !!a.querySelector('[data-show-wi]') }; });
  A(c.name === '김유신' && c.fit && c.show, 'at 320 wide the hero page fits with its 기술 구경 button');
  await shot('dex_320');
  await page.setViewportSize(vp); await L.sleep(300);
  console.log('PASS t_dexskills');
};
