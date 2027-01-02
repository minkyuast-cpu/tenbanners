// 7.0.1 시험: 강화할 때마다 「부적 바르고 · 그냥」을 고른다 · 바른 부적은 성공해도 사라진다 · 맹세의 검은 부서지지 않는 대신 +5 40, +6 30, +7 20, 그 뒤 10%
'use strict';
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  await L.newGame(page, { cls: 'inf' }); await L.skipStory(page);
  let c = await ev(() => { const r = (id, n) => DS.enhRate(DS.gear(id + (n ? '+' + n : ''))); return { oath: [0, 3, 4, 5, 6, 7, 8, 12, 19].map(n => r('sword.oath', n)), end: r('sword.oath', 20), plain: [3, 4, 5, 9, 19].map(n => r('sword.A', n)), safe: DS.enhSafe(DS.gear('sword.oath+9')) }; });
  A(c.oath.join() === '90,60,40,30,20,10,10,10,10' && c.end === 40 && c.plain.join() === '60,50,50,50,10' && c.safe, 'the oath sword: 40, 30, 20, then 10% for good, ordinary gear reaches 10% at the top ' + JSON.stringify(c));
  c = await ev(() => { const mk = () => { const s = JSON.parse(JSON.stringify(DS.G.save)); s.gold = 1e7; s.items.prot = 3; s.gear = { 'sword.A+5': 1, 'sword.oath+5': 1 }; return s; }, out = {}; let s, r;
    s = mk(); r = DS.enhance(s, { id: 'sword.A+5', prot: true }, () => 0); out.win = [r.ok, r.prot, s.items.prot, !!s.gear['sword.A+6']];
    s = mk(); r = DS.enhance(s, { id: 'sword.A+5', prot: true }, () => 0.999); out.keep = [r.ok, r.kept, s.items.prot, !!s.gear['sword.A+5']];
    s = mk(); r = DS.enhance(s, { id: 'sword.A+5' }, () => 0.999); out.plain = [r.ok, !!r.kept, s.items.prot, !!s.gear['sword.A+5']];
    s = mk(); r = DS.enhance(s, { id: 'sword.oath+5', prot: true }, () => 0.35); out.oath = [r.ok, r.kept, s.items.prot, r.rate, !!s.gear['sword.oath+5']];
    s = mk(); r = DS.enhance(s, { id: 'sword.oath+5' }, () => 0.29); out.oathWin = [r.ok, !!s.gear['sword.oath+6']]; return out; });
  A(c.win.join() === 'true,true,2,true' && c.keep.join() === 'false,true,2,true' && c.plain.join() === 'false,false,3,false', 'a charm put on is spent, win or lose; without it the gear breaks and no charm is spent ' + JSON.stringify(c));
  A(c.oath.join() === 'false,true,3,30,true' && c.oathWin.join() === 'true,true', 'the oath sword never breaks and never eats a charm');
  // ── 창: 두 단추 ──
  await L.edit(page, function () { s.gold = 1e7; s.items.prot = 3; s.gear = { 'sword.A+5': 2, 'sword.oath+5': 1 }; s.opt.cine = 'off'; }); await L.closeAll(page);
  await ev(() => { DS.forgeOpen({ id: 'sword.A+5' }); }); await sleep(500); await shot('ask');
  c = await ev(() => { const o = document.querySelector('.ov.enhov'), b = [...o.querySelectorAll('button')].map(x => { const q = x.getBoundingClientRect(); return [x.id, x.textContent.replace(/\s+/g, ' '), q.height, q.right <= innerWidth && q.bottom <= innerHeight]; }); return { b, t: o.textContent.replace(/\s+/g, ' ') }; });
  const p = c.b.find(x => x[0] === 'protEnh'), y = c.b.find(x => x[0] === 'yesEnh');
  A(p && y && /부적 바르고 강화/.test(p[1]) && /3장 있음/.test(p[1]) && /그냥 강화/.test(y[1]) && /부서진다/.test(y[1]) && p[2] >= 44 && y[2] >= 44 && c.b.every(x => x[3]) && await ev(() => [...document.querySelectorAll('.ov.enhov .enhp span, .ov.enhov .enhj')].every(x => x.scrollWidth <= x.clientWidth + 1 && x.getBoundingClientRect().right <= document.querySelector('.ov.enhov #protEnh').getBoundingClientRect().right)) && /성공해도 사라진다/.test(c.t), 'two clear buttons: with a charm, or just so ' + JSON.stringify(c.b));
  await ev(() => { window.__r = Math.random; Math.random = () => 0; document.querySelector('#protEnh').click(); }); await sleep(2100); await ev(() => { Math.random = window.__r; }); await sleep(300); await shot('win');
  c = await ev(() => ({ n: DS.G.save.items.prot, g: Object.keys(DS.G.save.gear).join(), t: document.querySelector('.ov.enhov').textContent.replace(/\s+/g, ' '), b: ['againProt', 'againEnh'].map(i => !!document.querySelector('#' + i + ':not([disabled])')) }));
  A(c.n === 2 && /sword\.A\+6/.test(c.g) && /바른 부적이 사라졌다. 2장 남았다/.test(c.t) && c.b.join() === 'true,true', 'success spends the charm and says so; both ways are offered again ' + JSON.stringify(c));
  c = await ev(() => { const o = document.querySelector('.ov.enhov .sheet').getBoundingClientRect(), q = document.querySelector('.ov.enhov .forge > [data-close]').getBoundingClientRect(); return [Math.round(q.bottom), Math.round(o.bottom)]; }); A(c[0] <= c[1], 'the close button is whole ' + c.join('/'));
  await ev(() => document.querySelector('#againEnh').click()); await sleep(400);
  c = await ev(() => ({ sure: !!document.querySelector('#yesRisk'), n: DS.G.save.items.prot })); A(c.sure && c.n === 2, 'without a charm a high gear asks once more'); await ev(() => document.querySelector('.ov.enhov [data-close]').click()); await sleep(400);
  await ev(() => { DS.forgeOpen({ id: 'sword.oath+5' }); }); await sleep(500); await shot('oath');
  c = await ev(() => ({ p: !!document.querySelector('#protEnh'), y: document.querySelector('#yesEnh').textContent, t: document.querySelector('.ov.enhov').textContent.replace(/\s+/g, ' ') })); A(!c.p && /30%/.test(c.y) && /그대로 남는다/.test(c.t), 'the oath sword needs no charm: one button at 30% ' + JSON.stringify(c));
};
