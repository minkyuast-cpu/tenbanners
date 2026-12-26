// 7.8.1 초상의 크기: 점을 읽지 못하거나 엉뚱하게 읽히는 휴대폰에서도 정한 크기로 나온다
'use strict';
module.exports = async function (page, shot, L) {
  const A = (c, m) => { if (!c) throw new Error('ASSERT ' + m); console.log('  ok ' + m); };
  await L.newGame(page, { cls: 'mon', name: '김크기', plain: true }); await L.closeAll(page);
  const run = mode => page.evaluate(async mode => {
    const P = CanvasRenderingContext2D.prototype, g0 = P.getImageData;
    if (mode === 'noise') P.getImageData = function () { const d = g0.apply(this, arguments); for (let i = 0; i < d.data.length; i += 97) d.data[i] ^= (Math.random() * 3) | 0; return d; };
    if (mode === 'block') P.getImageData = function () { const d = g0.apply(this, arguments); d.data.fill(255); return d; };
    DS.artFlush(); if (DS.bigFlush) DS.bigFlush();
    const bad = [], names = [], add = (n, p, x) => names.push([n, p || '', x]);
    DS.WI_LIST.filter((w, i) => i % 9 === 0 || w.id === 'pito').forEach(w => [false, true].forEach(a => add(DS.wiDressAdd(DS.dressName(DS.lookName(w.cls, a ? 8 : 6), { x: 'm' }), w.id, a), '', 4)));
    add('zarcclemon_11#w=wand.A,a=robe.A,g=youth,x=m,wi=pito,wa=1', '', 4); Object.keys(DS.CLASSES).slice(0, 14).forEach(c => add(DS.lookName(c, 5), '', 3)); ['goblin', 'wolf', 'skeleton', 'slime'].forEach(k => DS.ENEMIES && DS.ENEMIES[k] && add(DS.ENEMIES[k].spr || k, '', 2));
    const box = document.createElement('div'); box.style.cssText = 'position:fixed;left:0;top:0;opacity:0'; document.querySelector('#app').appendChild(box); let n = 0, bust = 0;
    for (const x of names) { box.innerHTML = DS.ui.sprTag(x[0], x[1], x[2]); try { DS.ui.hydrate(box); } catch (e) { continue; } await Promise.resolve(); await new Promise(r => setTimeout(r, 0)); const c = box.querySelector('canvas'); if (!c) continue; n++; if (c.classList.contains('bust')) bust++; const w = parseFloat(c.style.width); if (!(w === 16 * x[2] || w === 24 * x[2])) bad.push(x[0].slice(0, 40) + ' ' + w); }
    box.remove(); P.getImageData = g0; DS.artFlush(); return { n, bust, bad };
  }, mode);
  const want = await run(''); A(want.n > 80 && !want.bad.length, '보통: ' + want.n + '장 모두 정한 크기 (초상 ' + want.bust + '장) ' + want.bad.slice(0, 4));
  for (const m of ['noise', 'block']) { const r = await run(m); A(r.n === want.n && !r.bad.length && r.bust >= want.bust * 0.9, (m === 'noise' ? '점을 흐리게 읽어도' : '점 읽기를 막아도') + ' 같은 크기, 같은 초상 ' + r.bust + ' ' + r.bad.slice(0, 4)); }
};
