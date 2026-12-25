// 6.6.0 덩치 · 긴 이름: 위인의 키는 보이는 것만 바꾼다. 초상 칸의 이름과 단 이름은 잘리지 않는다.
'use strict';
module.exports = async function (page, shot, L) {
  const ev = (f, a) => page.evaluate(f, a), A = (c, m) => { if (!c) throw new Error('ASSERT ' + m); console.log('  ok ' + m); };
  await L.newGame(page, { cls: 'inf', plain: true }); await L.closeAll(page);
  let c = await ev(() => { const K = DS.WI_BODY, k = Object.keys(K), f = DS.wiBodyOf; return { n: k.length, lost: k.filter(x => !DS.WI[x]), out: k.filter(x => !(K[x] >= 0.66 && K[x] <= 1.26)), a: f('inf6#x=m,wi=hagrid'), b: f('mag6#wi=yoda,wa=1'), c: f('inf6#wi=kimyusin'), d: f('inf6'), e: f(null), g: f('mag6#g=child,wi=yoda'), h: f('mar6#g=child,wi=hagrid') }; });
  A(c.n > 80 && !c.lost.length && !c.out.length, c.n + ' heroes have a height of their own, all within bounds');
  A(c.a > 1.2 && c.b < 0.75 && c.c === 1 && c.d === 1 && c.e === 1 && c.g === 1 && c.h > 1.2, 'the picture name tells the height, and a child picture is not shrunk twice');
  // 그림의 높이를 잰다: 같은 자리에 세 사람
  c = await ev(() => { const rows = []; for (let y = 0; y < 9; y++) rows.push('...........'); const ids = ['hagrid', 'caesar', 'yoda'], sim = new DS.Sim({ map: rows, seed: 1, inv: {}, mode: 'scn', objective: 'all' });
    ids.forEach((id, i) => { const h = DS.WI[id], ch = { id: 8000 + i, cls: h.cls, L: 55 }; DS.stdGear(ch, 6); const u = DS.cmdSpec(ch, false); delete u.ch; Object.assign(u, { id: 't' + i, x: 2 + i * 3, y: 4, skills: [], wiShow: id, wiShowA: false, arSide: 1, sx: h.look.sx }); sim.add(u); });
    const cv = document.createElement('canvas'); cv.className = 'px'; cv.style.cssText = 'position:fixed;left:0;top:0;width:352px;height:288px'; document.body.appendChild(cv);
    const v = new DS.View(cv); v.setScene(sim, { rows, theme: 'grass', seed: 61, pois: [], decor: [] }); v.trans = null; v.focus = null; v.resize(); for (let i = 0; i < 12; i++) { v.k0 = v.kb = v.k = 2; v.cam.x = 0; v.cam.y = 0; v.frame(0.03, []); }
    // 드로 호출을 세지 않고 변환된 크기를 직접 본다
    const pr = CanvasRenderingContext2D.prototype, di = pr.drawImage, H = []; const g = document.createElement('canvas').getContext('2d'); pr.drawImage = function (im) { if (this === g && im && im.art) { const m = this.getTransform(), a = arguments; H.push((a.length > 5 ? a[8] : a[4]) * m.d); } return di.apply(this, arguments); };
    const out = ids.map((id, i) => { H.length = 0; g.setTransform(1, 0, 0, 1, 0, 0); v.vu['t' + i].cast = null; v.drawUnit(g, v.vu['t' + i]); return Math.max(...H); }); pr.drawImage = di;
    const same = sim.units.map(u => [u.x, u.y, !!u.big].join()).join(' '); cv.remove(); return { out, bz: ids.map((_, i) => v.vu['t' + i].bz), same }; });
  A(c.out[0] / c.out[1] > 1.15 && c.out[2] / c.out[1] < 0.82 && c.same === '2,4,false 5,4,false 8,4,false', 'Hagrid is drawn big, Yoda small, and each still stands on one square (' + c.out.map(x => x.toFixed(1)).join(' / ') + ')');
  // 초상 칸: 위인 이름 모두와 단 이름 모두를 넣어 본다
  for (const w of [390, 320]) {
    await page.setViewportSize({ width: w, height: 844 }); await L.sleep(300);
    c = await ev(() => { DS.G.save.opt.cine = 'off'; DS.G.quiet = true; const s = DS.G.save; for (const k of ['mag', 'cle']) if (!DS.charList(s).some(c => c.cls === k)) DS.houseOpen(s, k, null, 3); s.party = DS.charList(s).map(c => c.id).slice(0, 3); DS.rebuildParty(); DS.hudRepaint();
      const box = document.querySelector('#chips'), el = box.querySelector('.chip'), cn = el.querySelector('.cn'), b = cn.querySelector('b'), t = cn.querySelector('.ctt'), cr = el.getBoundingClientRect(), bad = [], small = []; let split = '';
      const T = new Set(); for (const k in DS.CLASSES) if (DS.CLASSES[k].tiers) for (let i = 1; i <= 10; i++) for (const tk of [undefined, 0, 1]) { try { T.add(DS.tierName(k, i, tk)); } catch (e) {} }
      const tl = [...T].filter(Boolean), names = DS.WI_LIST.map(x => x.n), bars = el.querySelector('.bars').getBoundingClientRect();
      for (let i = 0; i < Math.max(tl.length, names.length); i++) { const nm = names[i % names.length], tt = tl[i % tl.length], ln = DS.chipLines(nm); if (nm === '미야모토 무사시') split = ln.join('/'); if (ln.join(nm.indexOf(' ') > 0 ? ' ' : '') !== nm) bad.push('줄 ' + nm);
        cn.className = 'cn' + (ln.length > 1 ? ' two' : ' n3'); b.innerHTML = ln.map(x => '<span>' + x + '</span>').join(' '); t.textContent = tt; DS.chipFit(box);
        [...b.children, t].forEach(e => { const r = e.getBoundingClientRect(); if (r.right > cr.right + 0.5) bad.push(e.textContent + ' ' + Math.round(r.right - cr.right)); const m = new DOMMatrix(getComputedStyle(e).transform); if (m.a < 0.6) small.push(e.textContent + ' ' + m.a.toFixed(2)); }); if (t.getBoundingClientRect().bottom > bars.top + 1.5) bad.push('막대 ' + nm); }
      DS.hudRepaint(); return { bad, small, n: names.length, t: tl.length, split }; });
    A(!c.bad.length && !c.small.length, w + ': ' + c.n + ' names and ' + c.t + ' titles all fit without being cut' + (c.bad.length ? ' — ' + c.bad.slice(0, 6).join(', ') : '') + (c.small.length ? ' — ' + c.small.slice(0, 6).join(', ') : ''));
    A(c.split === '미야모토/무사시', 'a long name breaks at the space'); await shot('chips_' + w);
  }
};
