// 2.15.0 시험: 글자 판 · 벡터 아이콘 · 그린 지도 · 눈으로 본 버그 (P5)
//   들판 글자(장소 · 출구 · 이름 · 기술 외침)가 구워 둔 판으로 그려진다 · 끄면 예전 그리기 · 아이콘이 벡터로, 픽셀 그림 모드와 전설 고유 그림은 예전 픽셀로
//   지도 탭: 지금 선 곳만 바로 굽고 나머지는 쉬는 틈에, 안 가 본 곳은 굽지 않는다 · 건너뛰기 단추 · 남은 수 · 「이 들판」 · 바로 가기가 그대로
//   H=844 OUT=<폴더> PAGE=$PWD/../dist/test.html node tools/shot.js tools/t_gfx5.js
'use strict';
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  const inst = () => ev(() => {
    window.__ink = function (cv) { var d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data, n = 0, col = {}, k = 0; for (var i = 0; i < d.length; i += 4) if (d[i + 3] > 200) { n++; var c = (d[i] >> 4) + ',' + (d[i + 1] >> 4) + ',' + (d[i + 2] >> 4); if (!col[c]) { col[c] = 1; k++; } } return { n: n, k: k, fill: n / (cv.width * cv.height) }; };
    window.__rc = function (e) { var r = e.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height }; };
    window.__hit = function (a, b) { return a.w > 0 && b.w > 0 && a.l < b.r - 0.5 && b.l < a.r - 0.5 && a.t < b.b - 0.5 && b.t < a.b - 0.5; };
  });
  await inst();

  // ── 아이콘: 소모품 · 재화 · 장비 칸이 모두 벡터, 전설 고유 그림과 픽셀 모드는 예전 그대로 ──
  const ic = await ev(() => {
    var I = DS.ICON, V = DS.ICON_VEC, out = { size: V && V.size, items: 0, bad: [], thin: [], gear: [], leg: [], miss: [] }, k, cv, m;
    for (k in I.item) { if (!V.has(I.item[k][0])) out.miss.push('item ' + k); cv = DS.iconCanvas('item', k); if (!cv || !cv._vec || cv.width !== V.size) { out.bad.push(k); continue; } out.items++; m = __ink(cv); if (m.fill < 0.12 || m.k < 4) out.thin.push(k + ' ' + m.fill.toFixed(2) + '/' + m.k); }
    for (k in I.misc) { if (!V.has(I.misc[k][0])) out.miss.push('misc ' + k); cv = DS.iconCanvas('misc', k); if (!cv || !cv._vec || cv.width !== V.size) out.bad.push('misc ' + k); else { m = __ink(cv); if (m.fill < 0.12 || m.k < 4) out.thin.push(k); } }
    for (k in I.gear) if (!V.has(I.gear[k][0])) out.miss.push('gear ' + k);
    for (k in DS.GEAR_CAT) { cv = DS.iconCanvas('gear', k + '.A'); out.gear.push(k + ' ' + (cv && cv._vec ? cv.width : 0)); }
    var n = 0; for (var c in DS.UNIQ) for (var l in DS.UNIQ[c]) { if (n++ > 8) break; cv = DS.iconCanvas('gear', c + '.' + l); out.leg.push(cv ? (cv._vec ? 'vec' : 'px' + cv.width) : 'none'); }
    out.html = DS.iconHtml('item', 'herb'); out.unk = DS.ICON_VEC.has('no_such_shape');
    out.url = DS.iconCanvas('item', 'herb').toDataURL().length;
    return out;
  });
  A(ic.size === 56 && ic.items >= 20 && !ic.bad.length && !ic.miss.length, 'every consumable, currency and gear slot shape has a vector icon (' + ic.items + ' items) ' + JSON.stringify(ic.bad.concat(ic.miss)));
  A(!ic.thin.length, 'the vector icons are filled, shaded drawings, not empty canvases ' + JSON.stringify(ic.thin));
  A(ic.gear.length >= 6 && ic.gear.every(x => / 56$/.test(x)), 'plain gear of every slot type is vector ' + ic.gear.join(', '));
  A(ic.leg.length > 5 && ic.leg.every(w => /^px\d+$/.test(w)) && ic.unk === false, 'legend gear keeps its own pixel picture, unknown shapes fall back ' + JSON.stringify(ic.leg));
  A(/^<span class="ico gi g\d gi-\d+"><\/span>$/.test(ic.html), 'the icon markup the screens use is unchanged ' + ic.html);
  const px = await ev(() => {
    var o = {};
    DS.setArt('pixel'); DS.iconFlush(); o.pixel = !!DS.iconCanvas('item', 'herb')._vec; o.pw = DS.iconCanvas('item', 'herb').width; o.pg = !!DS.iconCanvas('gear', Object.keys(DS.GEAR_CAT)[0] + '.A')._vec;
    DS.setArt('new'); DS.iconFlush(); DS.iconVec = false; o.off = !!DS.iconCanvas('item', 'herb')._vec; o.ow = DS.iconCanvas('item', 'herb').width;
    DS.iconVec = true; DS.iconFlush(); o.back = !!DS.iconCanvas('item', 'herb')._vec;
    return o;
  });
  A(!px.pixel && !px.pg && !px.off && px.pw > 0 && px.ow > 0 && px.back, 'pixel art mode and the off switch give the old pixel icons ' + JSON.stringify(px));

  // ── 들판 글자 판 ──
  await L.newGame(page, { cls: 'inf', name: '가람' });
  await L.edit(page, function () {
    ['tele', 'combat', 'taunt', 'mdead', 'idle', 'stance', 'shade', 'trio'].forEach(function (k) { s.seen[k] = 1; }); s.opt.cine = 'off'; s.gold = 20000;
    for (var id = 1; id <= 13; id++) DS.applyClear(s, DS.scn(id));
    DS.charList(s).forEach(function (c) { var b = c.id === s.hero ? c.ps : DS.bearer(s, c); if (b) { b.L = 45; b.exp = 0; } });
    ['dawn', 'windy', 'haemil', 'coast'].forEach(function (z) { if (DS.ZONE_POS[z]) s.visited[z] = 1; }); DS.pSync(s);
  });
  await L.closeAll(page); await inst();      // 새 게임이 쪽을 다시 읽으면 도우미도 다시
  await ev(() => { DS.ui.closeAll(); DS.G.quiet = true; DS.enterZone('dawn'); }); await sleep(1500); await L.skipStory(page, 3); await ev(() => DS.ui.closeAll());
  let tx = null;
  for (let i = 0; i < 25; i++) { tx = await ev(() => DS.txStat()); if (tx.on && tx.n > 0) break; await sleep(200); }
  A(tx.on && tx.n > 0 && tx.n <= 260, 'field text is drawn from baked plates once the fonts are in ' + JSON.stringify(tx));
  A((tx.by.p || 0) >= 1 && (tx.by.n || 0) >= 1, 'place or exit names and commander names are plates ' + JSON.stringify(tx.by));
  await shot('gfx5_plates');
  const off = await ev(async () => { var a = DS.txStat().n; DS.txPlate = false; await new Promise(r => setTimeout(r, 700)); var b = DS.txStat(); DS.txPlate = true; return { a: a, b: b.n, on: b.on }; });
  A(off.on === false && off.b === off.a, 'with the switch off the old direct drawing runs and nothing is baked ' + JSON.stringify(off));
  // 픽셀 그림 모드 · 가볍게: 그대로 그려진다 (오류 없음은 shot.js 가 본다)
  const modes = await ev(async () => {
    var o = {}, s = DS.G.save;
    DS.setArt('pixel'); await new Promise(r => setTimeout(r, 600)); o.pixel = DS.txStat().on;
    DS.setArt('new'); s.opt.fxq = 'lite'; await new Promise(r => setTimeout(r, 600)); o.lite = DS.fxLite() && DS.txStat().on; delete s.opt.fxq;
    return o;
  });
  A(modes.pixel && modes.lite, 'plates draw in pixel art mode and in the light effects setting ' + JSON.stringify(modes));

  // ── 지도 탭 ──
  const m0 = await ev(() => {
    DS.ui.closeAll(); var st0 = DS.mapThumbStat(); DS.openMenu('map');
    var st = DS.mapThumbStat(), cells = document.querySelectorAll('.mapgrid .mz[data-z]'), here = DS.G.zone.id, o = { n: cells.length, all: Object.keys(DS.ZONE_POS).length, th: document.querySelectorAll('.mz .mzth').length, img: document.querySelectorAll('.mz .mzimg').length };
    o.pins = document.querySelectorAll('.mz.town .mzpin').length; o.towns = document.querySelectorAll('.mz.town').length;
    o.baked = st.baked - st0.baked; o.queue = st.queue; o.hereBg = getComputedStyle(document.querySelector('.mz[data-z="' + here + '"] .mzimg')).backgroundImage.slice(0, 26);
    o.card = getComputedStyle(document.querySelector('.mapgrid .mapnow')).backgroundImage.indexOf('data:image') >= 0;
    o.jump = Array.prototype.map.call(document.querySelectorAll('.hjump.mapj [data-hj]'), function (b) { return b.dataset.hj + ':' + b.textContent; });
    o.left = document.querySelectorAll('.mz .mzleft').length; o.hereTag = (document.querySelector('.mz .mzhere') || {}).textContent;
    o.txt = Array.prototype.slice.call(cells).every(function (c) { return (c.querySelector('b') || c).textContent.trim().length > 0; });
    return o;
  });
  A(m0.n === m0.all && m0.th === m0.n && m0.img === m0.n && m0.txt, 'every zone cell has its swatch, picture layer and name ' + JSON.stringify({ n: m0.n, th: m0.th, img: m0.img }));
  A(m0.towns >= 2 && m0.pins === m0.towns, 'towns carry a pin (' + m0.pins + ')');
  A(m0.baked === 1 && /^url\("data:image\/jpeg/.test(m0.hereBg) && m0.card, 'only the zone we stand in is baked at once, and the card shows the ground around the party ' + JSON.stringify({ baked: m0.baked, queue: m0.queue, bg: m0.hereBg }));
  A(m0.queue >= 2, 'the other visited zones wait for idle slices (' + m0.queue + ')');
  A(m0.jump.some(x => /^field:이 들판/.test(x)) && m0.jump.some(x => /^scn:/.test(x)) && m0.left > 0 && m0.hereTag === '여기', 'jump chips, remaining counts and the here tag are still there ' + JSON.stringify(m0.jump) + ' left ' + m0.left);
  await shot('gfx5_map_early');
  let st = null;
  for (let i = 0; i < 60; i++) { st = await ev(() => DS.mapThumbStat()); if (!st.queue) break; await sleep(250); }
  const m1 = await ev(() => {
    var s = DS.G.save, o = { seen: [], fog: [] };
    Array.prototype.forEach.call(document.querySelectorAll('.mapgrid .mz[data-z]'), function (c) { var id = c.dataset.z, bg = getComputedStyle(c.querySelector('.mzimg')).backgroundImage; (s.visited[id] || id === DS.G.zone.id ? o.seen : o.fog).push(id + (bg.indexOf('data:image') >= 0 ? ':1' : ':0')); });
    return o;
  });
  A(st.queue === 0 && m1.seen.length >= 3 && m1.seen.every(x => /:1$/.test(x)), 'visited zones get their thumbnails lazily ' + JSON.stringify(m1.seen) + ' ' + JSON.stringify(st));
  A(m1.fog.length >= 3 && m1.fog.every(x => /:0$/.test(x)), 'zones never visited are not baked (theme swatch under fog) ' + m1.fog.length);
  console.log('thumb bake: ' + st.baked + ' zones, ' + st.ms + ' ms in all, slowest slice ' + st.max + ' ms');
  await shot('gfx5_map');
  const m2 = await ev(async () => {
    var a = DS.mapThumbStat().baked; DS.ui.closeAll(); DS.openMenu('map'); await new Promise(r => setTimeout(r, 500)); var o = { again: DS.mapThumbStat().baked - a };
    var chip = document.querySelector('.hjump.mapj [data-hj="field"]'); chip.click(); await new Promise(r => setTimeout(r, 300));
    o.field = !!document.querySelector('#hjfield'); o.mini = !!document.querySelector('#hjfield ~ * canvas, .fmap canvas, .minimap canvas, #hjfield + * svg, .ov canvas');
    return o;
  });
  A(m2.again === 0 && m2.field, 'reopening the map bakes nothing again, and the field map section is still there ' + JSON.stringify(m2));
  // 바로 가기: 마을 칸을 누르면 그 마을로
  await ev(() => document.querySelector('.mapgrid .mz[data-z="haemil"]').click());
  let zid = '';
  for (let i = 0; i < 40; i++) { zid = await ev(() => DS.G.zone && DS.G.zone.id); if (zid === 'haemil') break; await sleep(200); }
  A(zid === 'haemil', 'tapping a town cell still travels there (' + zid + ')');
  await sleep(600); await ev(() => DS.ui.closeAll());
  // 끄기 · 픽셀 그림 모드
  const m3 = await ev(async () => {
    var o = {}, a = DS.mapThumbStat().baked;
    DS.setArt('pixel'); DS.iconFlush(); DS.openMenu('map'); await new Promise(r => setTimeout(r, 300)); o.pixel = DS.mapThumbStat().baked - a; o.n = document.querySelectorAll('.mapgrid .mz[data-z]').length; DS.ui.closeAll();
    DS.setArt('new'); DS.iconFlush(); DS.mapThumbs = false; DS.G.save.visited.isle = 1; a = DS.mapThumbStat().baked; DS.openMenu('map'); await new Promise(r => setTimeout(r, 900)); o.off = DS.mapThumbStat().baked - a; o.offN = document.querySelectorAll('.mapgrid .mz[data-z] .mzth').length; DS.mapThumbs = true; DS.ui.closeAll();
    return o;
  });
  A(m3.pixel >= 1 && m3.n === m0.n, 'pixel art mode bakes its own thumbnail and the map still lists every zone ' + JSON.stringify(m3));
  A(m3.off === 0 && m3.offN === m0.n, 'with thumbnails switched off the map is the plain swatch map');

  // ── 눈으로 본 버그 ──
  // 7. 긴 지역 이름 옆에서도 계절 글이 남는다
  await ev(() => { DS.ui.closeAll(); DS.enterZone('desert'); }); await sleep(1300); await L.skipStory(page, 2); await ev(() => DS.ui.closeAll()); await sleep(500);
  const cal = await ev(() => { var el = document.getElementById('zCal'), t = el.querySelector('.zct'), y = el.querySelector('.zyr'), n = document.getElementById('zName'); return { tight: el.classList.contains('tight'), t2: el.classList.contains('tight2'), tw: t.getBoundingClientRect().width, yw: y.getBoundingClientRect().width, txt: t.textContent, cut: n.scrollWidth > n.clientWidth + 1, name: n.textContent }; });
  A(cal.tight && !cal.t2 && cal.tw > 6 && cal.yw === 0 && !cal.cut, 'beside a long zone name the year folds away but the season word stays, and the name is not cut ' + JSON.stringify(cal));
  // 13. 부대 단추의 점이 단추 안에
  const dot = await ev(() => { var b = document.getElementById('bMenu'), had = b.classList.contains('bardot'); b.classList.add('bardot'); var cs = getComputedStyle(b, '::before'), o = { top: parseFloat(cs.top), left: parseFloat(cs.left), w: parseFloat(cs.width) }; if (!had) b.classList.remove('bardot'); return o; });
  A(dot.top >= 6 && dot.left >= 6 && dot.w <= 8, 'the dot on the party button sits inside the button ' + JSON.stringify(dot));
  // 12. 접는 줄의 화살표는 그린 꺾쇠
  const pf = await ev(async () => { DS.openMenu('bag'); await new Promise(r => setTimeout(r, 400)); var i = document.querySelector('.pfold > i'); var o = i ? { fs: getComputedStyle(i).fontSize, bw: parseFloat(getComputedStyle(i).borderRightWidth) } : null; DS.ui.closeAll(); return o; });
  if (pf) A(pf.fs === '0px' && pf.bw >= 1.5, 'fold rows show a drawn chevron, not a font arrow ' + JSON.stringify(pf)); else console.log('note: no fold row in this bag, chevron not checked');
  // 1 · 9 · 11: 시나리오에서 — NEW 표가 숫자를 덮지 않는다 · 훈수 알림이 낮고 보스를 가리지 않는다 · 전사 알림이 훈수 띠 아래
  await ev(() => { DS.ui.closeAll(); DS.startScenario(DS.scn(10)); DS.G.sim.hunt = true; DS.G.save.opt.speed = 1; }); await sleep(1500); await L.skipStory(page, 3); await ev(() => DS.ui.closeAll()); await sleep(700);
  const nb = await ev(() => {
    var o = { n: 0, cover: [], txt: '' };
    Array.prototype.forEach.call(document.querySelectorAll('#acts .act'), function (a) { var b = a.querySelector('.newb'); if (!b) return; o.n++; o.txt = b.textContent; var r = __rc(b); ['.mpb', '.tkc', ':scope > b'].forEach(function (q) { var e = a.querySelector(q); if (e && __hit(r, __rc(e))) o.cover.push(q); }); });
    return o;
  });
  A(nb.n >= 1 && nb.txt === 'NEW' && !nb.cover.length, 'the NEW mark on a skill button covers neither the cost numbers nor the skill name (' + nb.n + ') ' + JSON.stringify(nb.cover));
  await shot('gfx5_scn');
  const ms = await ev(() => {
    var e = document.getElementById('msn'), o = { pop: !e.hidden && e.classList.contains('pop'), txt: e.textContent, hud: __rc(document.getElementById('top')).b };
    if (!o.pop) return o;
    var r = __rc(e), V = DS.G.view, c = __rc(document.getElementById('cv')), k = V.k || 2; o.h = r.h; o.top = r.t; o.boss = [];
    DS.G.sim.units.forEach(function (u) { if (u.role !== 'boss' || u.dead || u.side !== 'enemy' || !V.vu[u.id]) return; var s = V.screenOf(V.vu[u.id].x, V.vu[u.id].y), bx = c.l + s.x, by = c.t + s.y - 6 * k; o.boss.push(bx > r.l && bx < r.r && by > r.t && by < r.b ? 'under' : 'clear'); });
    var m = document.getElementById('mourn'), was = m.hidden; m.hidden = false; o.mourn = __rc(m).t >= r.b - 1; m.hidden = was;
    return o;
  });
  if (ms.pop) {
    A(/훈수/.test(ms.txt) && /해내면/.test(ms.txt) && ms.h <= 56 && ms.top >= ms.hud - 1, 'the advice popup is a low two-line strip under the top bar, same words (' + Math.round(ms.h) + 'px) ' + ms.txt);
    A(ms.boss.every(x => x === 'clear'), 'the advice popup does not sit on the boss ' + JSON.stringify(ms.boss));
    A(ms.mourn, 'the fallen notice opens below the advice popup');
  } else console.log('note: no advice popup this run (' + ms.txt + ')');
  for (let i = 0; i < 30; i++) { if (await ev(() => { var e = document.getElementById('msn'); return e.hidden || !e.classList.contains('pop'); })) break; await sleep(300); }
  await sleep(700);      // 내린 자리는 0.3초마다 살피므로 조금 기다린다
  const pill = await ev(() => { var e = document.getElementById('msn'), m = document.getElementById('mourn'); if (e.hidden) return null; var was = m.hidden; m.hidden = false; var o = { ok: __rc(m).t >= __rc(e).b - 1, dy: document.getElementById('s-game').style.getPropertyValue('--msn-dy') }; m.hidden = was; return o; });
  if (pill) A(pill.ok && !pill.dy, 'the fallen notice also clears the small advice strip, and the popup offset is gone ' + JSON.stringify(pill));
  // 기술 외침 판 · 말풍선 밑 이름표: 싸움을 돌린다
  await ev(() => { DS.G.save.opt.speed = 2; var V = DS.G.view, c = DS.G.sim.cmds()[0]; if (V.bark && c) V.bark(c.id, '여기는 내가 맡는다', 2.5); });
  let by = {};
  for (let i = 0; i < 40; i++) { by = (await ev(() => DS.txStat())).by; if (by.c) break; await sleep(300); await L.skipStory(page, 1); }
  A((by.c || 0) >= 1 && (by.t || 0) >= 1, 'skill calls and floating numbers use baked text in a fight ' + JSON.stringify(by));
  // 8. 결과 화면: 내용이 아래 단추 줄에 닿기 전에 흐려진다
  await ev(() => { if (DS.G.sim && !DS.G.sim.result) DS.G.sim.win(); });
  for (let i = 0; i < 40 && !(await ev(() => !!document.querySelector('.ov.res26 .result'))); i++) { await sleep(250); await L.skipStory(page, 1); }
  await sleep(1500);
  const rs = await ev(() => { var b = document.querySelector('.result.rsplit > .rbody'); if (!b) return null; var cs = getComputedStyle(b); return { pad: parseFloat(cs.paddingBottom), mask: (cs.maskImage || cs.webkitMaskImage || 'none').slice(0, 15), foot: !!document.querySelector('.result.rsplit > .rfoot button') }; });
  if (rs) A(rs.pad >= 24 && /gradient/.test(rs.mask) && rs.foot, 'the result list fades out above the button row ' + JSON.stringify(rs)); else console.log('note: result screen is not the split kind here');
  await shot('gfx5_result');
  const end = await ev(() => DS.txStat());
  A(end.n <= 260, 'the text plate cache stays bounded (' + end.n + ')');
};
