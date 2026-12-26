// 6.9.0 계승식: 부대 탭의 「물려주기」부터 큰 장면을 지나 새 맹주가 설 때까지. 진짜 손가락으로 끝까지 간다
'use strict';
module.exports = async function (page, shot, L) {
  const ev = (f, a) => page.evaluate(f, a), A = (c, m) => { if (!c) throw new Error('ASSERT ' + m); console.log('  ok ' + m); };
  const wait = async (f, ms) => { const t = Date.now(); let c; while (!(c = await ev(f)) && Date.now() - t < ms) await L.sleep(100); return c; };
  await L.newGame(page, { cls: 'inf', plain: true }); await L.closeAll(page);
  await ev(() => { const s = DS.G.save; s.opt.cine = 'full'; DS.G.quiet = true; s.tickets = 30; for (const id of ['heojun', 'zhaoyun', 'yoda']) { DS.wiForce = id; DS.recruitHero(s, Math.random, {}); } DS.wiForce = null; s.chars[s.hero].ps.L = 45; DS.pSync(s); DS.rebuildParty(); });
  // ① 앉은 지 한 해가 안 됐으면 흐리고, 까닭을 말한다
  await ev(() => { const s = DS.G.save, p = s.lin.P[s.chars[s.hero].pid]; window.__sat = p.sat; p.sat = (s.cal && s.cal.t) || 0; DS.G.quiet = false; DS.openMenu('party'); }); await L.sleep(600);
  const at = () => ev(() => { const b = document.querySelector('.menu .hk.lord [data-nk]'), a = document.querySelector('.menu .hk.lord [data-solord]'); if (!b || !a) return null; const r = b.getBoundingClientRect(), q = a.getBoundingClientRect(), k = b.closest('.hk').getBoundingClientRect(); return { t: b.textContent, dim: b.classList.contains('dim'), h: r.height, side: Math.abs(r.top - q.top) < 3 && r.left >= q.right, inn: r.right <= k.right && q.left >= k.left, x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
  let c = await at(); A(c && c.t === '물려주기' && c.side && c.inn && c.h >= 44, 'the button sits right beside 출전 in the lord cell'); A(c.dim, 'dim before a year has passed');
  await page.mouse.click(c.x, c.y); await L.sleep(300); A(await ev(() => /한 해가 지나야/.test(document.querySelector('#toast').textContent) && !document.querySelector('.nkov:not(.ghost)')), 'and it tells why');
  await ev(() => { const s = DS.G.save; delete s.lin.P[s.chars[s.hero].pid].sat; DS.ui.closeAll(); DS.openMenu('party'); }); await L.sleep(600); c = await at(); A(!c.dim, 'ready'); await shot('tab');
  // ② 고른다 → 길게 누른다
  await page.mouse.click(c.x, c.y); await wait(() => document.querySelector('.nkov:not(.ghost) .nkh') ? 1 : 0, 3000); await L.sleep(1000); await shot('pick');
  const b4 = await ev(() => { const s = DS.G.save, row = [...document.querySelectorAll('.nkov .nkh')].filter(b => /허준/.test(b.textContent))[0]; row.click(); return { old: DS.charName(s.chars[s.hero], s), hero: s.hero, gold: s.gold }; });
  await L.sleep(1000); await ev(() => { const b = document.querySelector('#nkNext'); b.scrollIntoView({ block: 'center' }); b.click(); }); await L.sleep(1100);
  const hb = await (await page.$('#nkHold')).boundingBox(); await page.mouse.move(hb.x + hb.width / 2, hb.y + hb.height / 2); await page.mouse.down(); c = await wait(() => DS.passState && DS.passState() ? 1 : 0, 6000); await page.mouse.up(); A(c, 'holding starts the grand scene');
  c = await ev(() => ({ busy: DS.cineBusy(), ov: document.querySelectorAll('#app .ov:not(.ghost)').length, hero: DS.G.save.hero })); A(c.busy && !c.ov && c.hero !== b4.hero, 'every window is gone and the seat has already moved');
  await L.sleep(500); await page.mouse.click(195, 400); A((await ev(() => DS.passState().beat)) === 0, 'an early tap does nothing');
  // ③ 대목마다
  const see = async (t, n) => { await ev(t => DS.passSeek(t), t - 0.6); await L.sleep(700); const r = await ev(() => { const e = document.querySelector('.passcine'), l = e.querySelector('.pc-line'), m = e.querySelector('.pc-name'); return { beat: DS.passState().beat, line: l.textContent, cry: e.querySelector('.pc-cry').classList.contains('on') ? e.querySelector('.pc-cry').textContent : '', name: m.hidden ? '' : m.innerText.replace(/\s+/g, ' '), wide: e.scrollWidth > innerWidth + 1, big: m.hidden ? 0 : m.querySelector('b').getBoundingClientRect().width }; }); await shot(n); return r; };
  c = await see(2.7, 'flags'); A(c.beat === 0 && /깃발 열/.test(c.line), 'ten flags stand');
  c = await see(4.8, 'old'); A(c.beat === 1 && c.line.indexOf(b4.old) === 0, c.line);
  c = await see(7.0, 'say'); A(c.beat === 2 && /^「.{4,24}」$/.test(c.line), 'the last words: ' + c.line);
  c = await see(9.6, 'pass'); A(c.beat === 3, 'the flag is handed over');
  c = await see(12.6, 'star'); A(c.beat === 4 && /별이 되었다/.test(c.line), c.line);
  c = await see(14.3, 'troop'); A(c.beat === 5 && c.cry === '대열 정비!', 'the troop answers');
  c = await see(17.2, 'name'); A(c.beat === 6 && /^새 맹주 허준/.test(c.name) && !c.wide && c.big <= 390 && !/undefined|NaN/.test(c.name), 'the new name: ' + c.name.slice(0, 70));
  await page.mouse.click(195, 700); c = await wait(() => !DS.passState() && document.querySelector('.gbd') ? 1 : 0, 6000); A(c, 'a tap ends it and the closing window opens');
  c = await ev(() => { const s = DS.G.save; return { n: DS.charName(s.chars[s.hero], s), left: document.querySelectorAll('.passcine').length, busy: DS.cineBusy() }; }); A(/허준/.test(c.n) && !c.left && !c.busy, 'the new lord sits: ' + c.n);
  await ev(() => DS.ui.closeAll()); await L.sleep(300);
  // ④ 누르기만 해도 끝까지 간다 · 줄인 연출에서는 예전 장면
  c = await ev(async () => { const s = DS.G.save, h = s.chars[s.hero], sp = DS.ui.charSpr(h, 4); let done = 0; const S = DS.passScene({ old: sp, por: [sp], fc: '#c04a3a', names: ['가', '나'], title: '', sub: '', say: '' }, [], () => { done = 1; }); S.t = 1.7; let n = 0; for (; n < 12 && !done; n++) { await new Promise(r => setTimeout(r, 260)); if (DS.passState() && DS.passState().beat === 6) DS.passSeek(17); S.next(); } await new Promise(r => setTimeout(r, 500)); s.opt.cine = 'short'; const short = DS.passOK(); s.opt.cine = 'full'; return { done, n, short, full: DS.passOK() }; });
  A(c.done && c.n <= 10 && !c.short && c.full, 'taps alone walk through it (' + c.n + '), and the short setting keeps the old scene'); await ev(() => { DS.G.quiet = true; });
};
