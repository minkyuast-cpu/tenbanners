// 4.1.1 「손길 한 겹 더」: 마을 일 그림 · 메달 틀 · 줄 카드 · 나침반 · 빈 칸 무늬 · 공지
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  const bad = (t) => /위력|—|–|대장(?!간|장이)/.test(t);
  await L.newGame(page, '시험', 'inf');
  await L.edit(page, function () { s.gold = 500000; for (var id = 1; id <= 13; id++) DS.applyClear(s, DS.scn(id)); DS.houseOpenN(s, 3); DS.pSync(s); });
  await ev(() => { DS.G.quiet = true; DS.ui.closeAll(); DS.enterZone('haemil'); }); await sleep(1200);
  for (let i = 0; i < 6; i++) { await L.closeAll(page); await sleep(200); }
  // ── ① 그림 이름: 새 그림 7종이 있고, 없는 이름은 여전히 집 그림 ──
  let c = await ev(() => ['tw_anvil', 'tw_grave', 'tw_museum', 'tw_book', 'tw_trophy', 'tw_rings', 'tw_medal'].filter(function (k) { return DS.ICONS.indexOf(k) < 0 || DS.icon(k, 22).indexOf('ic-' + k) < 0; }));
  A(c.length === 0, 'the seven new icons exist (' + c.join() + ')');
  // ── ② 마을 일: 곳마다 다른 그림, 집 그림(없는 이름)은 없다 ──
  await ev(() => { DS.openTownWork(); }); await sleep(800);
  c = await ev(() => { var r = [].map.call(document.querySelectorAll('.twork .twrow'), function (b) { var sv = b.querySelector('.twic svg'); return b.dataset.tw + ':' + (sv ? (sv.getAttribute('class').match(/ic-([a-z_]+)/) || [])[1] : 'none'); }); var ics = r.map(function (x) { return x.split(':')[1]; }), u = {}; ics.forEach(function (k) { u[k] = 1; });
    var ic = document.querySelector('.twork .twic'), cs = getComputedStyle(ic), af = getComputedStyle(ic, '::after');
    return { r: r, n: r.length, uniq: Object.keys(u).length, house: ics.indexOf('house') >= 0, none: ics.indexOf('none') >= 0, w: parseFloat(cs.width), sh: cs.boxShadow.split('inset').length - 1, stud: af.content !== 'none' && parseFloat(af.width) === 6, txt: document.querySelector('.twork').textContent }; });
  A(c.n >= 8 && c.uniq === c.n && !c.house && !c.none, 'every town tile has its own picture, none falls back (' + c.r.join(' ') + ')');
  A(c.w === 38 && c.sh >= 3 && c.stud, 'the tile picture sits in a ringed medallion with a small stud (' + c.w + ' ' + c.sh + ' ' + c.stud + ')');
  A(!bad(c.txt), 'town work text is clean');
  await shot('town');
  // 누르면 그대로 열린다
  c = await ev(() => { var b = document.querySelector('.twork [data-tw="forge"]'); b.click(); return 1; }); await sleep(800);
  c = await ev(() => { var t = [].map.call(document.querySelectorAll('.ov .sh h3'), function (h) { return h.textContent; }); return t[t.length - 1]; });
  A(/대장간/.test(c), 'the forge tile still opens the forge (' + c + ')');
  // ── ③ 줄 카드 · 가게 주인 얼굴 · 관 ──
  await ev(() => { DS.ui.closeAll(); DS.openShop('church'); }); await sleep(800);
  c = await ev(() => { var r = document.querySelector('.ov .sb > .row'), cs = getComputedStyle(r), k = getComputedStyle(document.querySelector('.ov .f26keep .kf')), cf = document.querySelector('.ov .lid.cofi'); return { lux: DS.LUX, layers: cs.backgroundImage.split('gradient(').length - 1, kring: k.boxShadow.split('rgb').length - 1, cof: cf ? getComputedStyle(cf).backgroundImage.split('gradient(').length - 1 : -1 }; });
  A(c.lux && c.layers >= 3, 'list rows carry the fine top line (' + c.layers + ' layers)');
  A(c.kring >= 3, 'the keeper portrait has a ring (' + c.kring + ')');
  A(c.cof >= 4, 'the coffin picture has its cross (' + c.cof + ')');
  await shot('church');
  // 예전 그림에서는 줄 카드가 예전 그대로
  c = await ev(() => { DS.setLux(false); var r = document.querySelector('.ov .sb > .row'); var n = getComputedStyle(r).backgroundImage.split('gradient(').length - 1; DS.setLux(true); return n; });
  A(c <= 2, 'with the old look the rows stay as they were (' + c + ')');
  // ── ④ 지도: 안 가 본 곳의 나침반 (마을 핀이 있는 칸은 빼고) ──
  await ev(() => { DS.ui.closeAll(); DS.openMenu('map'); }); await sleep(800);
  c = await ev(() => { var f = document.querySelector('.ov .mz.unseen:not(.town) .mzimg'), t = document.querySelector('.ov .mz.town.unseen .mzimg'); return { f: f ? getComputedStyle(f, '::after').backgroundImage.indexOf('data:image/svg') >= 0 : null, fs: f ? getComputedStyle(f, '::after').backgroundSize : '', ts: t ? getComputedStyle(t, '::after').backgroundSize : 'no town' }; });
  A(c.f === true && /^20px/.test(c.fs), 'unvisited places show a compass mark (' + JSON.stringify(c) + ')');
  A(c.ts === 'no town' || /^0px/.test(c.ts), 'an unvisited town keeps only its pin (' + c.ts + ')');
  await shot('map');
  // ── ⑤ 현황 빈 화면 ──
  await ev(() => { DS.ui.closeAll(); DS.openMenu('online'); }); await sleep(1000);
  c = await ev(() => { var e = document.querySelector('.onl-off.v3'); if (!e) return 'skip'; var b = getComputedStyle(e, '::before'); return b.content !== 'none' && parseFloat(b.width) === 58 ? 'ok' : 'no'; });
  A(c === 'ok' || c === 'skip', 'the empty status screen has its emblem (' + c + ')');
  // ── ⑥ 빈 기술 칸 ──
  await ev(() => { DS.ui.closeAll(); DS.G.save.opt.speed = 1; DS.startScenario(DS.scn(14)); }); await sleep(1500); await L.skipStory(page); await sleep(2000);
  c = await ev(() => { var e = document.querySelector('#bot .arow.sk .skg:not(.f26nx)'); return e ? getComputedStyle(e).backgroundImage.indexOf('data:image/svg') >= 0 : 'none'; });
  A(c === true || c === 'none', 'an empty skill slot shows a small diamond (' + c + ')');
  // ── ⑦ 공지 ──
  c = await ev(() => { var n = DS.NOTES.filter(function (x) { return x.ver === '4.1.1'; })[0]; return { ver: n.ver, v: DS.VERSION, txt: n.title + ' ' + n.lead + ' ' + n.items.map(function (x) { return x[1]; }).join(' '), tags: n.items.map(function (x) { return x[0]; }).join() }; });
  A(c.ver === '4.1.1' && /^[4-9]\.\d+\.\d+$/.test(c.v) && !bad(c.txt) && /마을 일/.test(c.txt), 'the 4.1.1 note is there and clean');
  A(c.tags.split(',').every(function (t) { return /^(새로|변경|고침|선물|안내|확인)$/.test(t); }), 'note tags are valid (' + c.tags + ')');
  console.log('PASS');
};
