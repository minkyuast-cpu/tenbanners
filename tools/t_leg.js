// 전설 손질 시험: 병과마다 두 계열 이상 · 전설마다 제 그림(다른 dataURL) · 제 효과 글 · 가방 · 자세히 · 도감 · 전설 그림 한 장 (390 폭) · 무투가의 전설
//   H=844 OUT=<폴더> PAGE=<dist/test.html> node tools/shot.js tools/t_leg.js
'use strict';
module.exports = async (page, shot, L, X) => {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep, bad = t => /undefined|NaN|위력|—/.test(t);
  await L.newGame(page, { cls: 'cle', name: '전설' });
  await L.edit(page, function () {
    s.gold = 500000; for (var id = 1; id <= 12; id++) DS.applyClear(s, DS.scn(id)); DS.houseOpenN(s, 9); DS.mercTidy(s); if (DS.pSync) DS.pSync(s);
    for (var z in DS.ZONES) s.visited[z] = true; s.opt.cine = 'off';
    for (var c in DS.UNIQ) for (var l in DS.UNIQ[c]) s.gear[c + '.' + l] = 1;
  });
  await L.closeAll(page);

  // ── 규칙: 병과마다 두 계열 이상 · 전설의 그림과 글 ──
  let r = await ev(() => {
    var out = { cls: [], few: [], ids: [], urls: {}, dupUrl: [], txt: {}, dupTxt: [], badTxt: [], noIco: [], shared: [], grades: [] };
    for (var c in DS.CLASSES) { var G = DS.CLS_GEAR[c]; out.cls.push(c + ' ' + G.w.join('/') + ' · ' + G.a.join('/')); if (G.w.length < 2 || G.a.length < 2) out.few.push(c); }
    var plainUrl = {}; for (var k in DS.GEAR_CAT) { var pc = DS.iconCanvas('gear', k + '.A'); if (pc) plainUrl[pc.toDataURL()] = k; }
    for (var c2 in DS.UNIQ) for (var l in DS.UNIQ[c2]) {
      var id = c2 + '.' + l, g = DS.gear(id), cv = DS.iconCanvas('gear', id), cv2 = DS.iconCanvas('gear', id + '+5'); out.ids.push(id);
      if (!cv) { out.noIco.push(id); continue; }
      var u = cv.toDataURL(); if (out.urls[u]) out.dupUrl.push(id + '=' + out.urls[u]); out.urls[u] = id;
      if (plainUrl[u]) out.shared.push(id + '=' + plainUrl[u]);
      if (!cv2 || cv2.toDataURL() !== u) out.shared.push(id + ' changes with +5');
      var t = (g.special || []).join(' / '); if (!t || /undefined|NaN|위력|—/.test(t + g.name + g.lore)) out.badTxt.push(id + ': ' + t);
      if (out.txt[t]) out.dupTxt.push(id + '=' + out.txt[t]); out.txt[t] = id;
      if (DS.iconGrade('gear', id) !== 5) out.grades.push(id);
    }
    out.n = out.ids.length; delete out.urls; delete out.txt; return out;
  });
  console.log('CLASSES ' + r.cls.join(' | '));
  A(!r.few.length, 'every class matches at least two weapon and two armour families' + (r.few.length ? ' (short: ' + r.few + ')' : ''));
  A(r.n >= 68 && !r.noIco.length, r.n + ' legendaries, every one has an icon' + (r.noIco.length ? ' (none: ' + r.noIco + ')' : ''));
  A(!r.dupUrl.length, 'every legendary icon is its own picture (distinct dataURL)' + (r.dupUrl.length ? ' dup: ' + r.dupUrl.join(', ') : ''));
  A(!r.shared.length, 'legendary icons differ from the plain family icons and stay the same when enhanced' + (r.shared.length ? ' (' + r.shared.join(', ') + ')' : ''));
  A(!r.dupTxt.length && !r.badTxt.length, 'every legendary has its own effect text, clean of undefined/NaN/위력/em-dash' + (r.dupTxt.concat(r.badTxt).length ? ' (' + r.dupTxt.concat(r.badTxt).join(' | ') + ')' : ''));
  A(!r.grades.length, 'legendary icons keep the gold (grade 5) frame');

  // ── 무투가가 찾는 전설 ──
  r = await ev(() => {
    var s = DS.G.save, h = s.chars[s.hero], mk = DS.legDex(s).filter(function (x) { return /^(fist|gi)\./.test(x.id); });
    return { cls: h.cls, mk: mk.map(function (x) { return x.id + '@' + x.zone + ':' + x.kind; }), pools: mk.every(function (x) { return DS.legPool(x.zone).indexOf(x.id) >= 0; }),
      fits: mk.every(function (x) { return DS.gearFits(h.cls, DS.gear(x.id)); }), also: DS.gearFits(h.cls, DS.gear('wand.mercy')) && DS.gearFits(h.cls, DS.gear('robe.nuri')), lines: mk.map(function (x) { return DS.gear(x.id).name + ': ' + DS.gear(x.id).special.join(' / '); }) };
  });
  console.log('MONK ' + r.mk.join(' ') + '\n  ' + r.lines.join('\n  '));
  A(r.mk.filter(x => /^fist\./.test(x)).length >= 4 && r.mk.filter(x => /^gi\./.test(x)).length >= 4 && r.pools && r.mk.every(x => /:zone$/.test(x)), 'monk: 4+ 권갑 and 4+ 도복 legendaries, each dropping in its zone');
  A(r.fits && r.also, 'monk (' + r.cls + '): fits every 권갑/도복 legendary and also 성구/로브');

  // ── 가방 ──
  await ev(() => { DS.ui.closeAll(); DS.openMenu('bag'); }); await sleep(600);
  r = await ev(() => { var o = document.querySelector('.ov'), rows = o ? o.querySelectorAll('[data-loot-open]') : []; return { n: rows.length, txt: o ? o.innerText : '', sw: document.documentElement.scrollWidth }; });
  A(r.n >= 68 && !bad(r.txt) && r.sw <= 390, 'bag lists ' + r.n + ' rows, fits 390 px, no undefined/NaN');
  await shot('bag');
  // 자세히: 권갑 하나 · 달의 창
  for (const id of ['fist.cloud', 'lance.moon', 'heavy.elder']) {
    await ev((id) => { var b = document.querySelector('[data-loot-open="' + id + '"]'); b.scrollIntoView(); b.click(); }, id); await sleep(500);
    r = await ev(() => { var d = document.querySelector('.ldet'); return d ? { t: d.innerText, ico: !!d.querySelector('.ico.gi.g5'), lax: [].map.call(d.querySelectorAll('.lax'), function (x) { return x.textContent; }) } : null; });
    A(r && r.ico && r.lax.some(x => /^고유/.test(x)) && !bad(r.t), id + ' detail: gold-framed icon and 「' + (r && r.lax.join(' | ')) + '」');
    await shot('detail_' + id.replace('.', '_'));
    await ev(() => { var d = document.querySelectorAll('.ov'); var t = d[d.length - 1]; var c = t.querySelector('[data-close]'); if (c) c.click(); else DS.ui.closeAll(); }); await sleep(300);
  }
  // ── 도감 ──
  await ev(() => { DS.ui.closeAll(); DS.openDex(); }); await sleep(500);
  r = await ev(() => { var o = document.querySelector('.ov.dex'); return { n: o.querySelectorAll('.dexc').length, on: o.querySelectorAll('.dexc.on').length, txt: o.innerText, sw: document.documentElement.scrollWidth }; });
  A(r.n >= 68 && r.on === r.n && !bad(r.txt) && r.sw <= 390, 'dex shows ' + r.n + ' legendaries, all found, fits 390 px');
  await shot('dex');
  await ev(() => { document.querySelector('[data-dex="gi.spire"]').click(); }); await sleep(300);
  await shot('dex_pick');
  await L.closeAll(page);

  // ── 전설 그림 한 장: 그림 · 이름 · 효과 줄 (시험용 덮개, 쪽마다 한 장) ──
  const pages = await ev(() => {
    var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var h = '<div id="legGrid" style="position:fixed;inset:0;z-index:99999;background:#1a1629;color:#efe6d0;overflow:auto;padding:8px 12px;box-sizing:border-box;font:12px/1.35 \'TB Body B\',sans-serif">';
    for (var c in DS.UNIQ) for (var l in DS.UNIQ[c]) {
      var id = c + '.' + l, g = DS.gear(id);
      h += '<div class="lgi" style="display:flex;gap:8px;align-items:center;padding:4px 0;border-bottom:1px solid #2b2440">' + DS.iconHtml('gear', id, { size: 32 }) + DS.iconHtml('gear', id, { size: 24 }) +
        '<div style="min-width:0"><b style="color:#f0b64a">' + esc(g.name) + '</b> <small style="color:#9a90b8">' + esc(g.kind) + ' · ' + esc(id) + '</small><br><small>' + esc(g.special.join(' / ')) + '</small></div></div>';
    }
    document.body.insertAdjacentHTML('beforeend', h + '</div>');
    var o = document.getElementById('legGrid'); return { n: o.querySelectorAll('.lgi').length, sh: o.scrollHeight, ch: o.clientHeight, sw: o.scrollWidth, cw: o.clientWidth, txt: o.innerText };
  });
  A(pages.n >= 68 && pages.sw <= pages.cw && !bad(pages.txt), 'icon sheet: ' + pages.n + ' legendaries with name and effect line, no overflow at 390 px');
  for (let y = 0, i = 1; y < pages.sh; y += pages.ch - 20, i++) { await ev((y) => { document.getElementById('legGrid').scrollTop = y; }, y); await sleep(150); await shot('icons_' + i); }
  await ev(() => document.getElementById('legGrid').remove());
};
