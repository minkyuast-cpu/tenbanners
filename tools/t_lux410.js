// 4.1.0 「검정과 아이보리」: 기본 켬 · html.lux · 색 표(var) · 그림 느낌 스위치(바로 바뀌고 이 기기에 남는다) · 별 반짝임 · 예전 그림은 그대로
//   H=844 OUT=<폴더> node tools/shot.js tools/t_lux410.js
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  const bad = (t) => /undefined|NaN|위력|[—–]|대장(?!간|장이)|샤넬|디올|chanel|dior/i.test(t);
  await sleep(700);
  // ── ① 첫 화면부터 새 그림 ──
  let c = await ev(() => { var lg = document.querySelector('#s-title .logo .lg-ko'), st = lg ? getComputedStyle(lg, '::before') : null; return { pop: DS.LUX, cls: document.documentElement.classList.contains('lux'), look: document.documentElement.classList.contains('lookB'), stroke: st ? st.webkitTextStrokeWidth : '', y: getComputedStyle(document.documentElement).getPropertyValue('--x-ch').trim(), ver: DS.VERSION }; });
  A(c.pop === true && c.cls && c.look, 'the new look is on by default and html has the lux class (' + JSON.stringify(c) + ')');
  A(c.y === '#cbb682' && parseFloat(c.stroke) <= 3.5, 'the palette is champagne and the title logo keeps a thin outline (' + c.y + ', ' + c.stroke + ')');
  A(/^[4-9]\.\d+\.\d+$/.test(c.ver), 'version 4.x (' + c.ver + ')');
  await shot('lux_title');
  await L.newGame(page, '시험', 'inf');
  await L.edit(page, function () { for (var id = 1; id <= 13; id++) DS.applyClear(s, DS.scn(id)); DS.houseOpenN(s, 3); DS.charList(s).forEach(function (c) { var b = c.id === s.hero ? c.ps : DS.bearer(s, c); if (b) { b.L = 60; b.exp = 0; } }); DS.pSync(s); s.opt.cine = 'full'; });
  await ev(() => { DS.G.quiet = true; DS.ui.closeAll(); DS.enterZone('haemil'); }); await sleep(1500);
  for (let i = 0; i < 6; i++) { await L.closeAll(page); await sleep(250); }
  // ── ② 화면 틀: 색 표가 먹는다 · 크기는 그대로 ──
  const probe = () => ev(() => {
    var q = function (s) { return document.querySelector(s); }, cs = function (e) { return e ? getComputedStyle(e) : null; }, r = function (e) { var b = e.getBoundingClientRect(); return [Math.round(b.left), Math.round(b.top), Math.round(b.width), Math.round(b.height)].join(); };
    var sheet = q('.ov .sheet'), h3 = q('.ov .sh h3'), btn = q('.ov .sfoot .btn'), row = q('.ov .row'), tab = q('.ov .mtabs button[aria-current]');
    return { fill:cs(sheet).backgroundColor, edge:cs(sheet).borderTopColor, header:cs(h3.parentElement).backgroundColor, sheetBg: cs(sheet).backgroundImage.length, sheetCol: cs(sheet).backgroundImage.replace(/url\([^)]*\)/g, 'url').slice(0, 200), sheetAll: cs(sheet).backgroundImage.replace(/url\([^)]*\)/g, 'url'), h3Bg: cs(h3).backgroundImage.slice(-90), h3r: r(h3), btnR: r(btn), rowR: r(row), tabR: r(tab), sheetR: r(sheet), btnSh: cs(btn).boxShadow, btnTs: cs(btn).textShadow, h3Col: cs(h3).color, h3Clip: cs(h3).clipPath, txt: cs(row).color };
  });
  await ev(() => { DS.openMenu('opt'); }); await sleep(900);
  const P1 = await probe();
  // 5.33.1 무늬와 금테 대신 남색 바탕과 얇은 테, 장식 없는 제목을 쓴다. 예전 그림의 크기와 위치도 아래에서 대조한다.
  A(P1.sheetAll==='none' && P1.fill==='rgb(16, 21, 35)', 'ink background without a pattern '+JSON.stringify(P1));
  A(P1.edge==='rgb(57, 69, 91)', 'blue-grey panel edge '+P1.edge);
  A(P1.header==='rgb(24, 31, 48)' && P1.h3Bg==='none' && P1.h3Col==='rgb(248, 245, 237)' && P1.h3Clip==='none', 'plain ivory heading '+JSON.stringify(P1));
  A(P1.btnTs === 'none' && !/rgb\(10, 8, 6\)/.test(P1.btnSh), 'buttons have no hard text shadow (' + P1.btnTs + ')');
  c = await ev(() => { var row = [].slice.call(document.querySelectorAll('.ov .row')).filter(function (r) { return r.querySelector('[data-lux]'); })[0]; if (row) row.scrollIntoView({ block: 'center' }); return row ? { t: row.innerText.replace(/\s+/g, ' '), on: row.querySelector('[data-lux="1"]').getAttribute('aria-pressed'), h: Math.round(row.querySelector('[data-lux="0"]').getBoundingClientRect().height) } : null; });
  A(c && /그림 느낌/.test(c.t) && /고급/.test(c.t) && /예전/.test(c.t) && c.on === 'true' && !bad(c.t), 'settings has the art style row, the new look pressed (' + JSON.stringify(c) + ')');
  A(c.h >= 38, 'the style buttons are tall enough to tap (' + c.h + ')');
  await sleep(300); await shot('lux_opt');
  // ── ③ 예전으로: 바로 바뀌고 남는다 · 자리와 크기는 같다 ──
  await page.click('.ov [data-lux="0"]'); await sleep(1300);
  c = await ev(() => ({ pop: DS.LUX, cls: document.documentElement.classList.contains('lux'), ls: localStorage.getItem('tb_lux'), on: document.querySelector('.ov [data-lux="0"]').getAttribute('aria-pressed') }));
  A(c.pop === false && !c.cls && c.ls === '0' && c.on === 'true', 'tapping 예전 turns the new look off at once and remembers it (' + JSON.stringify(c) + ')');
  await ev(() => { document.querySelector('.ov .sb').scrollTop = 0; DS.ui.closeAll(); DS.openMenu('opt'); }); await sleep(800);
  const P0 = await probe();
  A(!/rgb\(26, 26, 29\)/.test(P0.sheetAll) && /rgb\(47, 38, 28\)|rgb\(34, 27, 20\)/.test(P0.sheetAll), 'the old wood panel is back (' + P0.sheetAll.slice(-160) + ')');
  A(/rgb\(154, 49, 39\)|rgb\(110, 31, 25\)/.test(P0.h3Bg), 'the old lacquer ribbon is back (' + P0.h3Bg + ')');
  const lt = q => { const z = q.split(','); return [z[0], z[1], z[3]].join(); };      // 7.10.1: 새 그림 느낌의 제목은 리본 안쪽 여백이 없어 폭만 다르다
  A(lt(P0.h3r) === lt(P1.h3r) && P0.btnR === P1.btnR && P0.rowR === P1.rowR && P0.tabR === P1.tabR && P0.sheetR === P1.sheetR, 'sizes and places are the same in both styles (' + [P0.h3r, P1.h3r, P0.btnR, P1.btnR, P0.rowR, P1.rowR].join(' | ') + ')');
  await shot('lux_old_opt');
  await ev(() => DS.ui.closeAll()); await sleep(900); await shot('lux_old_field');
  // 지도와 사람 그림도 예전 색으로 다시 구웠다: 같은 그림의 색 세기를 견준다
  const sat = () => ev(() => { var cv = DS.spriteCanvas('inf_2', null, { hd: 1 }), g = cv.getContext('2d'), d = g.getImageData(0, 0, cv.width, cv.height).data, n = 0, s = 0, dark = 0; for (var i = 0; i < d.length; i += 4) { if (d[i + 3] < 200) continue; var mx = Math.max(d[i], d[i + 1], d[i + 2]), mn = Math.min(d[i], d[i + 1], d[i + 2]); n++; s += mx ? (mx - mn) / mx : 0; if (mx < 40) dark++; } return { sat: s / n, dark: dark / n, n: n }; });
  const S0 = await sat();
  await ev(() => { DS.openMenu('opt'); }); await sleep(600); await page.click('.ov [data-lux="1"]'); await sleep(900);
  c = await ev(() => ({ pop: DS.LUX, cls: document.documentElement.classList.contains('lux'), ls: localStorage.getItem('tb_lux') }));
  A(c.pop === true && c.cls && c.ls === '1', 'tapping 고급 turns it back on (' + JSON.stringify(c) + ')');
  const S1 = await sat();
  A(S1.sat > S0.sat * 1.02 && S1.sat < S0.sat * 1.3 && S1.dark >= S0.dark, 'the new sprites are a little clearer (not loud) with a black outline (' + S0.sat.toFixed(3) + ' → ' + S1.sat.toFixed(3) + ', ink ' + S0.dark.toFixed(3) + ' → ' + S1.dark.toFixed(3) + ')');
  await ev(() => DS.ui.closeAll()); await sleep(1200);
  c = await ev(() => { var v = DS.G.view; return { maps: !!(v.maps && v.maps[0]), tone: !!v.luxT }; });
  A(c.maps, 'the map was baked again after switching');
  // ── ④ 싸움: 화면을 덮는 무늬는 없다 · 별 반짝임 (셋까지, 우두머리는 늘) · 규칙은 그대로 ──
  await ev(() => { DS.G.save.opt.speed = 1; DS.startScenario(DS.scn(14)); }); await sleep(1500); await L.skipStory(page); await sleep(2000);
  c = await ev(() => { var g = DS.G, v = g.view, sim = g.sim, me = sim.byId[g.sel], o = { tone: !!v.luxT, n0: (v.luxs || []).length }; g.pause = false;
    var foes = sim.units.filter(function (u) { return u.side === 'enemy' && !u.dead && u.role !== 'boss'; }); o.foes = foes.length;
    for (var i = 0; i < Math.min(5, foes.length); i++) sim.hurt(foes[i], foes[i].mhp * 9, me, {});
    return o; });
  await sleep(120);
  let c2 = await ev(() => { var v = DS.G.view; return { n: (v.luxs || []).length, bam: !!DS.luxStar(0), w: DS.luxStar(0).width, boss: DS.luxStar(1) !== DS.luxStar(0), tone: typeof DS.luxTone }; });
  A(!c.tone && c2.tone === 'undefined', 'no pattern layer covers the battle screen');
  A(c2.n >= 1 && c2.n <= 3 && c2.bam && c2.w > 100 && c2.boss, 'kills show a small star, at most three at once (' + c2.n + ' of ' + Math.min(5, c.foes) + ' kills)');
  await shot('lux_star');
  await sleep(1200);
  c = await ev(() => (DS.G.view.luxs || []).length); A(c === 0, 'the stars fade out (' + c + ')');
  c = await ev(() => { var g = DS.G, v = g.view, o = {}; v.luxKill(3, 3, false); v.luxKill(3, 3, false); o.thr = v.luxs.length; v.luxKill(4, 4, true); o.boss = v.luxs.length; DS.LUX = false; var sim = g.sim, f = sim.units.filter(function (u) { return u.side === 'enemy' && !u.dead; })[0]; v.luxs.length = 0; v.luxAt = -9; if (f) sim.hurt(f, f.mhp * 9, sim.byId[g.sel], {}); return o; });
  await sleep(150);
  c2 = await ev(() => { var n = DS.G.view.luxs.length; DS.LUX = true; return n; });
  A(c.thr === 1 && c.boss === 2, 'two kills in the same moment show one star, a boss always shows (' + JSON.stringify(c) + ')');
  A(c2 === 0, 'with the old look no star is added (' + c2 + ')');
  // ── ⑤ 공지 ──
  c = await ev(() => { var n = DS.NOTES.filter(function (x) { return x.ver === '4.1.0'; })[0]; return { ver: n.ver, title: n.title, txt: n.lead + ' ' + n.items.map(function (x) { return x[0] + ' ' + x[1]; }).join(' '), tags: n.items.map(function (x) { return x[0]; }).join() }; });
  A(c.ver === '4.1.0' && c.title === '검정과 아이보리' && !bad(c.txt) && /그림 느낌/.test(c.txt), 'the 4.1.0 note is there and clean');
  A(c.tags.split(',').every(function (t) { return /^(새로|변경|고침|선물|안내|확인)$/.test(t); }), 'note tags are valid (' + c.tags + ')');
  console.log('PASS');
};
