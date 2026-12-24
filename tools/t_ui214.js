// 2.14.0 시험: 화면 — 작은 지도 · 들판 지도 · 무리 레벨 꼬리표 · 「게이지」 한 낱말 · 고른 목표 · 지도 탭 손질 · 화면 밖 입구 표시 · 한 입구의 여러 번호
//   H=844 OUT=<폴더> node tools/shot.js tools/t_ui214.js
'use strict';
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  await L.newGame(page, { cls: 'inf', name: '지도' });
  await L.edit(page, function () { ['tele', 'combat', 'taunt', 'mdead', 'idle', 'stance', 'shade', 'trio'].forEach(function (k) { s.seen[k] = 1; }); s.opt.cine = 'off'; });
  // ── 마을: 작은 지도가 없다 ──
  await ev(() => { DS.ui.closeAll(); DS.G.quiet = true; DS.enterZone('haemil'); });
  await sleep(900); await L.skipStory(page, 3); await ev(() => { DS.ui.closeAll(); DS.miniTick(); });
  let m = await ev(() => { var b = document.getElementById('mini'); return { there: !!b, shown: !!(b && !b.hidden && b.offsetWidth) }; });
  A(!m.shown, 'no minimap in town ' + JSON.stringify(m));
  // ── 들판: 작은 지도가 뜬다 · 땅과 점이 그려진다 ──
  await ev(() => DS.enterZone('dawn')); await sleep(1500); await L.skipStory(page, 3); await ev(() => DS.ui.closeAll()); await sleep(500);
  const px = () => ev(() => {
    var b = document.getElementById('mini'), c = b && b.querySelector('canvas'); if (!c || b.hidden) return null;
    var r = b.getBoundingClientRect(), top = document.getElementById('top').getBoundingClientRect(), g = c.getContext('2d'), d = g.getImageData(0, 0, c.width, c.height).data, cols = {}, white = 0, gold = 0, i;
    for (i = 0; i < d.length; i += 4) { cols[(d[i] >> 4) + ',' + (d[i + 1] >> 4) + ',' + (d[i + 2] >> 4)] = 1; if (d[i] === 0x5f && d[i + 1] === 0xe0 && d[i + 2] === 0xf5) white++; if (d[i] > 230 && d[i + 1] > 170 && d[i + 1] < 235 && d[i + 2] < 140) gold++; }
    return { w: r.width, h: r.height, left: r.left, right: r.right, top: r.top, topBot: top.bottom, cw: c.width, ch: c.height, cols: Object.keys(cols).length, white: white, gold: gold, vw: innerWidth };
  });
  m = await px();
  A(m && m.w >= 60 && m.w <= 110 && m.h >= 60 && m.h <= 110 && m.right <= m.vw && m.left > m.vw / 2 && m.top >= m.topBot - 2, 'the field shows a small map at the top right, under the top bar ' + JSON.stringify(m));
  A(m.cols >= 6 && m.white >= 9 && m.gold >= 6, 'it draws terrain, the party (sky blue) and the gates (gold) ' + JSON.stringify({ cols: m.cols, white: m.white, gold: m.gold }));
  await shot('field_minimap');
  // 무리의 점: 무리가 죽으면 점이 사라진다 (살아 있는 무리만)
  const dots = await ev(() => { var sim = DS.G.sim, z = DS.G.zone; return { groups: sim.groups.length, alive: sim.groups.filter(function (g) { return g.alive > 0; }).length, w: z.w, h: z.h }; });
  A(dots.groups >= 45 && dots.alive === dots.groups, 'every pack is alive at the start (' + dots.alive + ' / ' + dots.groups + ')');
  // 모르는 종류의 장소 (다른 조가 넣을 상자 · 쉼터 · 둥지 …): 분홍 점(범례의 「들를 곳」)으로 찍히고 아무것도 깨지지 않는다
  const unk = await ev(() => {
    var z = DS.G.zone, c = document.querySelector('#mini canvas'), S = c.width / z.w, err = '';
    z.pois.push({ t: 'zz_new_kind', x: 6, y: 6 }); z.pois.push({ t: 'zz_no_place' }); z.pois.push({ t: 'zz_hidden', x: 9, y: 6, mini: false }); z.pois.push({ t: 'zz_col', x: 12, y: 6, mini: '#00ffff' });
    try { DS.miniTick(); } catch (e) { err = String(e); }
    var g = c.getContext('2d'), at = function (x, y) { var d = g.getImageData(Math.round((x + 0.5) * S), Math.round((y + 0.5) * S), 1, 1).data; return [d[0], d[1], d[2]]; };
    return { err: err, neutral: at(6, 6), hidden: at(9, 6), col: at(12, 6) };
  });
  A(!unk.err && unk.neutral[0] > 240 && unk.neutral[1] > 140 && unk.neutral[1] < 180 && unk.neutral[2] > 190 && unk.col[0] < 20 && unk.col[1] > 240 && unk.col[2] > 240 && !(unk.hidden[0] > 170 && unk.hidden[2] > 190), 'an unknown place kind is a small pink 「들를 곳」 dot (no crash; it was grey, too close to the white pack dots); mini:false hides it, mini:"#0ff" colours it ' + JSON.stringify(unk));
  await sleep(700);      // 그 장소들이 있는 채로 화면이 몇 번 더 그려진다 (오류가 나면 틀이 잡는다)
  // ── 무리 레벨 꼬리표 · 화면 밖 입구 표시: 한 장면에 그려진 글자를 엿본다 ──
  const spy = (prep) => ev(async (prep) => {
    var P = CanvasRenderingContext2D.prototype, f0 = P.fillText, got = [];
    if (prep) (new Function(prep))();
    P.fillText = function (t, x, y) { if (this.canvas && this.canvas.id === 'cv') got.push([String(t), String(this.fillStyle), Math.round(x), Math.round(y)]); return f0.apply(this, arguments); };
    DS.txLog = function (t, x, y, w, h, col) { got.push([String(t), String(col), Math.round(x), Math.round(y)]); };      // 2.15.0: 구워 둔 글자 판은 fillText 가 아니라 그림 한 장으로 찍힌다 (같은 글 · 자리 · 색을 여기로 알려 준다)
    await new Promise(r => setTimeout(r, 500)); P.fillText = f0; DS.txLog = null; return got;
  }, prep || '');
  // 가장 가까운 무리 곁으로 화면을 옮겨 (부대는 그대로) 꼬리표를 본다
  const near = await ev(() => { var sim = DS.G.sim, me = sim.byId[DS.G.sel], g = sim.groups.slice().sort(function (a, b) { return Math.abs(a.x - me.x) + Math.abs(a.y - me.y) - Math.abs(b.x - me.x) - Math.abs(b.y - me.y); })[0]; return { id: g.id, L: g.L, x: g.x, y: g.y, d: Math.abs(g.x - me.x) + Math.abs(g.y - me.y) }; });
  await ev((g) => { var sim = DS.G.sim, me = sim.byId[DS.G.sel]; sim.units.forEach(function (u) { if (u.side === 'enemy') u.aggro = false; }); DS.G.view.pan = { x: (g.x - me.x) * 16, y: (g.y - me.y) * 16 }; DS.G.view.snap = true; }, near);
  await sleep(500);
  let txt = await spy();
  let tags = txt.filter(t => /^\d+단 Lv\d+$/.test(t[0]));
  const col = await ev(() => { var s = DS.G.save, pl = DS.partyL(s); return { pl: pl, safe: DS.packCol(1, 50), low: DS.packCol(40, DS.recOfL(40) - 1), risk: DS.packCol(40, 1), same: DS.recOfL(40) > DS.halfOfL(40) }; });
  A(col.safe === '#e9e4d6' && col.risk === '#ff6b6b' && (!col.same || col.low === '#f6cf57'), 'pack colours: safe white, under the recommended level yellow, under the even-odds level red ' + JSON.stringify(col));
  A(tags.length >= 1 && tags.every(t => /^#(e9e4d6|f6cf57|ff6b6b)$/i.test(t[1])), 'resting packs carry a level tag under their feet in a danger colour (' + tags.slice(0, 4).map(t => t[0] + ' ' + t[1]).join(', ') + ')');
  await shot('pack_tags');
  // 싸움이 붙은 무리는 꼬리표가 없다
  const fight = await ev(() => {      // 같은 장면을 한 번 더 그려 본다: 모두 싸움이 붙었을 때 · 다시 쉴 때
    var P = CanvasRenderingContext2D.prototype, f0 = P.fillText, n = 0, v = DS.G.view, g = document.getElementById('cv').getContext('2d'), en = DS.G.sim.units.filter(function (u) { return u.side === 'enemy'; }), was = en.map(function (u) { return u.aggro; }), o = {};
    P.fillText = function (t) { if (/^\d+단 Lv\d+$/.test(String(t))) n++; return f0.apply(this, arguments); };
    DS.txLog = function (t) { if (/^\d+단 Lv\d+$/.test(String(t))) n++; };      // 2.15.0: 글자 판
    en.forEach(function (u) { u.aggro = true; }); v.drawFieldMarks(g); o.fight = n; n = 0;
    en.forEach(function (u, i) { u.aggro = false; }); v.drawFieldMarks(g); o.rest = n;
    en.forEach(function (u, i) { u.aggro = was[i]; }); P.fillText = f0; DS.txLog = null; return o;
  });
  A(fight.fight === 0 && fight.rest >= 1, 'packs that are fighting lose the tag ' + JSON.stringify(fight));
  await ev(() => { var sim = DS.G.sim; sim.units.forEach(function (u) { if (u.side === 'enemy') { u.aggro = false; } }); sim.combat = false; DS.G.view.pan = { x: 0, y: 0 }; });
  // ── 화면 밖 입구: 가장자리에 번호 ──
  await ev(() => { DS.enterZone('dawn', 'haemil'); }); await sleep(900); await ev(() => DS.ui.closeAll()); await sleep(300);
  const off = await ev(() => { var v = DS.G.view, z = DS.G.zone, o = {}; z.pois.forEach(function (p) { if (p.t === 'gate') { var s = v.screenOf(p.x, p.y); o[p.ids.join('.')] = s.x > 0 && s.x < v.W && s.y > v.inset.top && s.y < v.H - v.inset.bottom; } }); return { on: o, guide: v.guide }; });
  txt = await spy();
  const edge = txt.filter(t => t[0] === '2' && /^#(f0b64a|ffe27a)$/i.test(t[1]));
  A(off.on['2'] === false && edge.length >= 1, 'a gate that is off screen (2) gets a marker with its number at the screen edge ' + JSON.stringify(off.on) + ' ' + JSON.stringify(edge.slice(0, 1)));
  const dup = await ev(() => {      // 길 안내 화살표가 가리키는 입구는 표시를 겹쳐 그리지 않는다
    var P = CanvasRenderingContext2D.prototype, f0 = P.fillText, got = [], v = DS.G.view, g = document.getElementById('cv').getContext('2d'), g0 = v.guide, p1 = DS.G.zone.pois.filter(function (p) { return p.t === 'gate' && p.ids[0] === 1; })[0], o = {};
    P.fillText = function (t) { got.push(String(t)); return f0.apply(this, arguments); };
    DS.txLog = function (t) { got.push(String(t)); };      // 2.15.0: 글자 판
    v.guide = null; v.drawFieldMarks(g); o.free = got.indexOf('1') >= 0; got = [];
    v.guide = { x: p1.x, y: p1.y - 1 }; v.drawFieldMarks(g); o.guided = got.indexOf('1') >= 0; o.other = got.indexOf('2') >= 0;
    v.guide = g0; P.fillText = f0; DS.txLog = null; return o;
  });
  A(dup.free && !dup.guided && dup.other, 'the gate the guide arrow already points at gets no second marker ' + JSON.stringify(dup));
  await shot('edge_marker');
  // ── 게이지: 한 낱말 · 화면의 설명 ──
  const gz = await ev(async () => {
    var tk = document.querySelector('#info .tick'), o = { lab: (tk.querySelector('.tkl') || {}).textContent, aria: tk.querySelector('i').getAttribute('aria-label') };
    tk.click(); await new Promise(r => setTimeout(r, 200)); o.toast = document.getElementById('toast').textContent;
    var me = DS.G.sim.byId[DS.G.sel]; me.gauge = 30; await new Promise(r => setTimeout(r, 500)); o.info = document.getElementById('infoText').textContent; o.seen = DS.G.save.seen.rest;
    return o;
  });
  A(gz.lab === '게이지' && gz.aria === '행동 게이지' && /행동 게이지/.test(gz.toast) && /기술은 게이지를 쓰지 않고/.test(gz.toast), 'the gauge is labelled 「게이지」 and a tap explains it (' + gz.toast + ')');
  A(/쉬는 중, 게이지가 찬다/.test(gz.info) && gz.seen === 1, 'while resting with a low gauge the info line says so, and the first time a coach line explains it (' + gz.info + ')');
  const tick = await ev(() => {
    var bad = [], scan = function (name, o) { var t = (JSON.stringify(o, function (k, v) { return typeof v === 'function' ? undefined : v; }) || '').replace(/택틱스|조이스틱/g, ''); if (/틱/.test(t)) bad.push(name + ': ' + t.slice(Math.max(0, t.indexOf('틱') - 20), t.indexOf('틱') + 12)); };
    scan('skills', DS.SKILLS); scan('items', DS.ITEMS); scan('classes', DS.CLASSES); scan('lore', DS.LORE); scan('gear', DS.GEAR); scan('affix', DS.AFFIX || {}); scan('legend', DS.LEGENDS || DS.LEG || {});
    DS.openMenu('help'); var help = document.querySelector('.ov.menu .sb').innerText.replace(/택틱스|조이스틱/g, ''); DS.ui.closeAll();      // 「택틱스마스터」는 병과 이름
    if (/틱/.test(help)) bad.push('help');
    if (/틱/.test(document.getElementById('bot').innerText)) bad.push('hud');
    return { bad: bad, hp: /체력과 마나도 싸움이 끝나면 그대로다.\s*쉬면 아주 천천히 돌아온다/.test(help), g: /행동 게이지는 싸울 때나 걸을 때나 같은 빠르기로 찬다.\s*싸움이 끝나도 비워지지 않고/.test(help), tag: /발밑에 단과 레벨이 뜬다/.test(help), self: /저절로 차지 않는다/.test(help) };
  });
  A(tick.bad.length === 0, 'no 「틱」 left in skills, items, gear, help or the HUD ' + JSON.stringify(tick.bad));
  A(tick.hp && tick.g && tick.tag && !tick.self, 'help tells the truth: HP and mana come back slowly at rest, the gauge carries over, packs carry level tags ' + JSON.stringify(tick));
  // ── 작은 지도를 누르면 지도 탭의 「이 들판」 ──
  await ev(() => { DS.ui.closeAll(); document.getElementById('mini').click(); }); await sleep(700);
  let fm = await ev(() => { var o = document.querySelector('.ov.menu'), c = o && o.querySelector('.fmapcv'), sb = o && o.querySelector('.sb'); if (!c) return null; var r = c.getBoundingClientRect(), b = sb.getBoundingClientRect(), g = c.getContext('2d'), d = g.getImageData(0, 0, c.width, c.height).data, cols = {}, i; for (i = 0; i < d.length; i += 16) cols[(d[i] >> 4) + ',' + (d[i + 1] >> 4) + ',' + (d[i + 2] >> 4)] = 1;
    return { w: r.width, h: r.height, vis: r.top < b.bottom && r.bottom > b.top, top: sb.scrollTop, cols: Object.keys(cols).length, chips: [].map.call(o.querySelectorAll('.fchips .chipbtn'), function (x) { return x.textContent.trim(); }), h4: o.querySelector('#hjfield').textContent, docW: document.documentElement.scrollWidth }; });
  A(fm && fm.w >= 250 && fm.w <= 372 && fm.cols >= 6 && fm.vis && fm.top > 0 && /갑천 둔치/.test(fm.h4), 'tapping the minimap opens the map tab scrolled to a large map of this field ' + JSON.stringify(fm));
  A(fm.chips.length === 4 && /^1 /.test(fm.chips[0]) && fm.chips.some(c => /전민동/.test(c)) && fm.chips.some(c => /^2 /.test(c)) && fm.docW <= 390, 'the field map lists its two gates and two exits as buttons ' + JSON.stringify(fm.chips));
  await shot('field_map_tab');
  // ── 지도 탭 손질: 건너뛰기 단추 · 남은 수 · 꼬리표 ──
  const mt = await ev(async () => {
    var o = document.querySelector('.ov.menu'), sb = o.querySelector('.sb'); sb.scrollTop = 0;
    var j = [].map.call(o.querySelectorAll('.hjump.mapj [data-hj]'), function (x) { return x.textContent; }), left = {}; [].forEach.call(o.querySelectorAll('.mz .mzleft'), function (x) { left[x.parentNode.dataset.z] = +x.textContent; });
    var want = {}; DS.SCENARIOS.forEach(function (sc) { if (!DS.G.save.cleared[sc.id]) want[sc.zone] = (want[sc.zone] || 0) + 1; });
    var rk = [].map.call(o.querySelectorAll('.msl[data-scn] .mt.rk'), function (x) { return x.parentNode.parentNode.parentNode.dataset.scn + ':' + x.textContent; });
    var gate = DS.recTag(DS.G.save, DS.scn(13)).tag, row13 = (o.querySelector('.msl[data-scn="13"] .mt.rk') || {}).textContent || '';
    o.querySelector('[data-hj="rest"]').click(); await new Promise(r => setTimeout(r, 200));
    var hd = o.querySelector('#hjrest').getBoundingClientRect(), b = sb.getBoundingClientRect();
    return { N: DS.SCENARIOS.length, j: j, left: left, want: want, rk: rk.length, gate: gate, row13: row13, top: sb.scrollTop, hdIn: hd.top >= b.top - 2 && hd.top < b.top + b.height / 2, empty: o.querySelectorAll('.msl[data-scn] .mt:not(.rk):not(.lt):not(.ok):not(.ch):not(.goal)').length };
  });
  // 5.19.0 부터 「남은」 수는 다음 판도 센다 (전체 = 남은 + 끝낸). 아직 하나도 안 깼으니 전체 판 수 (5.56.1 부터 32, 게임에서 읽는다)
  A(mt.j.length === 3 && /이 들판/.test(mt.j[0]) && new RegExp('전체 ' + mt.N + '(?!\\d)').test(mt.j[1]) && new RegExp('남은 ' + mt.N + '(?!\\d)').test(mt.j[2]) && mt.top > 200 && mt.hdIn, 'jump buttons at the top of the map tab; 「남은 ' + mt.N + '」 scrolls to that list ' + JSON.stringify(mt.j) + ' top ' + mt.top);
  A(JSON.stringify(mt.left) === JSON.stringify(mt.want) || Object.keys(mt.want).every(k => mt.left[k] === mt.want[k]), 'each zone box shows how many scenarios are left there ' + JSON.stringify(mt.left));
  A(mt.rk >= 20 && mt.gate === '위험' && mt.row13 === '위험' && mt.empty === 0, 'open rows carry the same verdict tag as the gate sheet (13: ' + mt.row13 + '), and no empty 「훈수」 tag (' + mt.rk + ' tagged rows)');
  await shot('map_rows');
  // ── 고른 목표 ──
  await ev(() => { DS.G.save.tickets = 0; DS.G.save.wtk = 0; DS.G.save.ltk = 0; DS.updateQuest(); });      // 첫 판들의 「영웅관에서 모집권을 쓰자」 안내는 목표보다 먼저다 — 모집권을 비우고 본다 (5.19.0 부터 위인 · 전설 모집권도 센다)
  await ev(() => document.querySelector('.ov.menu .msl[data-scn="2"]').click());
  let q = '';
  for (let i = 0; i < 40; i++) { q = await ev(() => document.querySelector('#quest span').textContent); if (/목표: 2\./.test(q)) break; await sleep(150); }
  await sleep(700); await ev(() => DS.ui.closeAll());
  let pn = await ev(() => { var s = DS.G.save, o = { pin: s.pin && s.pin.id, st: {} }; DS.G.zone.pois.forEach(function (p) { if (p.t === 'gate') o.st[p.ids[0]] = p.state; }); o.guide = DS.G.view.guide; var g2 = DS.G.zone.pois.filter(function (p) { return p.t === 'gate' && p.ids[0] === 2; })[0]; o.at = g2 && o.guide && o.guide.x === g2.x; return o; });
  A(/목표: 2\./.test(q) && pn.pin === 2 && pn.st[2] === 'next' && pn.st[1] === 'open' && pn.at, 'choosing an open scenario on the map pins it: the quest bar reads 「' + q + '」, its gate turns gold and the guide points there ' + JSON.stringify(pn.st));
  await shot('pinned_goal');
  pn = await ev(async () => { DS.openMenu('map'); await new Promise(r => setTimeout(r, 300)); var o = document.querySelector('.ov.menu'), r = o.querySelector('.msl.pin'); return { N: DS.SCENARIOS.length, target: o.querySelector('[data-maptarget]').dataset.maptarget, row: r && r.dataset.scn, tag: r && (r.querySelector('.mt.goal') || {}).textContent, j: o.querySelector('.hjump.mapj [data-hj="scn"]').textContent, card: (o.querySelector('.mapnow .mnext') || {}).textContent }; });
  A(pn.row === '2' && pn.tag === '목표' && new RegExp('전체 ' + pn.N + '(?!\\d)').test(pn.j) && pn.target === '2' && /목표 2\./.test(pn.card), 'the map row is tagged 「목표」 ' + JSON.stringify(pn));
  // 「다음」 줄을 누르면 풀린다
  await ev(() => document.querySelector('.ov.menu .msl.next[data-scn="1"]').click());
  for (let i = 0; i < 40; i++) { q = await ev(() => document.querySelector('#quest span').textContent); if (/다음: 1\./.test(q) || /힘을 기를 때/.test(q)) break; await sleep(150); }
  await sleep(700); await ev(() => DS.ui.closeAll());
  pn = await ev(() => { var s = DS.G.save, o = { pin: s.pin === undefined, st: {} }; DS.G.zone.pois.forEach(function (p) { if (p.t === 'gate') o.st[p.ids[0]] = p.state; }); return o; });
  A(pn.pin && pn.st[1] === 'next' && pn.st[2] === 'open' && !/목표/.test(q), 'tapping the 「다음」 row clears the pin (' + q + ')');
  // 깨면 풀린다 · 대가 끊기면 풀린다 · 저장 손질
  const pf = await ev(() => {
    var s = DS.G.save, o = {};
    DS.pinSet(s, 5); o.set = s.pin && s.pin.id; s.cleared[5] = 1; o.cleared = DS.pinScn(s) === null && s.pin === undefined; delete s.cleared[5];
    DS.pinSet(s, 7); s.pin.k = '9:0'; o.lapse = DS.pinScn(s) === null && s.pin === undefined;
    DS.pinSet(s, 1); o.next = s.pin === undefined;
    var c = JSON.parse(JSON.stringify(s)); c.pin = 'x'; o.bad = DS.fixSave(c).pin === undefined;
    c = JSON.parse(JSON.stringify(s)); c.pin = { id: 7, k: '0:0' }; o.keep = (DS.fixSave(c).pin || {}).id === 7;
    c = JSON.parse(JSON.stringify(s)); delete c.pin; o.old = !!DS.fixSave(c) && DS.pinScn(c) === null;
    DS.markPois(); return o;
  });
  A(pf.set === 5 && pf.cleared && pf.lapse && pf.next && pf.bad && pf.keep && pf.old, 'the pin clears when its scenario is cleared or the line lapses; a broken pin is dropped on load and an old save without one loads ' + JSON.stringify(pf));
  // ── 한 입구의 여러 번호 ──
  await ev(() => DS.enterZone('desert')); await sleep(900); await ev(() => DS.ui.closeAll());
  const mg = await ev(() => { var o = {}, s = DS.G.save; ['desert', 'spire'].forEach(function (id) { var z = id === DS.G.zone.id ? DS.G.zone : null; if (!z) return; var p = z.pois.filter(function (q) { return q.t === 'gate' && q.ids.length > 1; })[0]; o[id] = p.label + ' / ' + p.sub; }); return o; });
  A(/^12\. /.test(mg.desert) && /13번도 여기/.test(mg.desert), 'a gate that holds two scenarios says so under its label (' + mg.desert + ')');
  const gp = await ev(async () => {
    var p = DS.G.zone.pois.filter(function (q) { return q.t === 'gate' && q.ids.length > 1; })[0]; DS.openGateAt(p); await new Promise(r => setTimeout(r, 350));
    var first = document.querySelector('.ov:not(.ghost)'), hold0 = DS.G.hold;
    document.querySelector('.ov .gpick [data-gp="13"]').click();
    var now = document.querySelectorAll('.ov:not(.ghost)'), top = now[now.length - 1], ghosts = document.querySelectorAll('.ov.ghost').length;
    var o = { n: now.length, ghosts: ghosts, swap: top.classList.contains('gswap'), gone: !first.isConnected, h: top.querySelector('header h3').textContent, on: (top.querySelector('.gpick .on') || {}).textContent, hold: [hold0, DS.G.hold], anim: getComputedStyle(top.querySelector('.sheet')).animationName };
    var sm = top.querySelector('.sobar .soh small'); if (sm) { var t0 = sm.innerHTML; sm.textContent = '나간 얼굴을 누르면 쉰다. 빈 자리에 다른 얼굴을 넣는다, 가문원 2명도 함께'; o.hint = { ws: getComputedStyle(sm).whiteSpace, cut: sm.scrollWidth > sm.clientWidth + 1, h: Math.round(sm.getBoundingClientRect().height), in: sm.getBoundingClientRect().right <= top.querySelector('.sheet').getBoundingClientRect().right, t: sm.textContent }; sm.innerHTML = t0; } else o.hint = null;      // 가장 긴 안내 글을 넣어 본다
    return o;
  });
  A(gp.n === 1 && gp.ghosts === 0 && gp.swap && gp.gone && /13/.test(gp.h) && /13/.test(gp.on || '') && gp.hold[0] === 1 && gp.hold[1] === 1 && gp.anim === 'none', 'the number tabs switch the gate sheet in place (no close and reopen) ' + JSON.stringify(gp));
  A(gp.hint && gp.hint.ws === 'normal' && !gp.hint.cut && gp.hint.h >= 28 && gp.hint.in, 'the longest sortie hint wraps to a second line instead of being cut off ' + JSON.stringify(gp.hint));
  await shot('gate_tabs');
  await ev(() => DS.ui.closeAll());
  // 고른 목표가 이 입구의 둘째 번호면, 걸어가서 열어도 그 번호가 열린다
  const pg = await ev(async () => {
    var s = DS.G.save; DS.pinSet(s, 13); var p = DS.G.zone.pois.filter(function (q) { return q.t === 'gate' && q.ids.length > 1; })[0], lab = p.label + ' / ' + p.sub + ' / ' + p.state;
    DS.openGateAt(p); await new Promise(r => setTimeout(r, 300)); var o = document.querySelectorAll('.ov:not(.ghost) .sheet header h3'), h = o[o.length - 1].textContent; DS.ui.closeAll(); DS.pinSet(s, 0);
    return { lab: lab, h: h, un: s.pin === undefined };
  });
  A(/^13\. /.test(pg.lab) && /12번도 여기/.test(pg.lab) && /next$/.test(pg.lab) && /13/.test(pg.h) && pg.un, 'with 13 pinned the pyramid gate shows 13 and opens on 13 (' + pg.lab + ')');
  // ── 설정: 작은 지도 끄기 ──
  await ev(() => { DS.ui.closeAll(); DS.enterZone('dawn'); }); await sleep(1000); await L.skipStory(page, 3); await ev(() => DS.ui.closeAll());
  const op = await ev(async () => {
    DS.miniTick(); var b = document.getElementById('mini'), o = { on: !b.hidden };
    DS.openMenu('opt'); await new Promise(r => setTimeout(r, 300)); var btn = document.querySelector('.ov.menu [data-opt="mini"]'); o.row = !!btn; btn.click(); await new Promise(r => setTimeout(r, 200));
    o.opt = DS.G.save.opt.mini; o.off = b.hidden; document.querySelector('.ov.menu [data-opt="mini"]').click(); await new Promise(r => setTimeout(r, 200)); o.back = !b.hidden && DS.G.save.opt.mini === true; DS.ui.closeAll(); return o;
  });
  A(op.on && op.row && op.opt === false && op.off && op.back, 'settings has a 「작은 지도」 switch that hides and shows it ' + JSON.stringify(op));
  // ── 그리는 값: 작은 지도 한 번 · 꼬리표 한 장면 ──
  const perf = await ev(() => { var t0 = performance.now(), i; for (i = 0; i < 200; i++) DS.miniTick(); var a = (performance.now() - t0) / 200; var v = DS.G.view, g = document.getElementById('cv').getContext('2d'); t0 = performance.now(); for (i = 0; i < 200; i++) v.drawFieldMarks(g); return { mini: +a.toFixed(3), marks: +((performance.now() - t0) / 200).toFixed(3) }; });
  A(perf.mini < 2 && perf.marks < 2, 'cheap to draw: minimap ' + perf.mini + ' ms three times a second, field marks ' + perf.marks + ' ms a frame');
  // ── 시나리오 안: 작은 지도가 없다 · 훈수 창과 이름 부르기 띠가 겹치지 않는다 ──
  await ev(() => { DS.ui.closeAll(); DS.startScenario(DS.scn(1)); }); await sleep(1200); await L.skipStory(page, 6); await ev(() => DS.ui.closeAll()); await sleep(400);
  const sc = await ev(() => {
    DS.miniTick(); var b = document.getElementById('mini'), host = document.getElementById('s-game'), o = { mini: !!(b && !b.hidden && b.offsetWidth) };
    var msn = document.getElementById('msn'), made = false; if (!msn) { msn = document.createElement('div'); msn.id = 'msn'; host.appendChild(msn); made = true; }
    var cut = document.getElementById('shadecut'), made2 = false; if (!cut) { cut = document.createElement('div'); cut.id = 'shadecut'; host.appendChild(cut); made2 = true; }
    var h0 = msn.hidden, c0 = msn.className, t0 = msn.innerHTML; msn.hidden = false; msn.className = 'pop'; if (!t0) msn.innerHTML = '<span class="mh">단톡방 훈수</span><span class="mt">약초도 기운초도 손대지 마라. 저절로 먹는 건 봐준다.</span><span class="mr">해내면 +1,000골드</span>';
    var a = msn.getBoundingClientRect(), c = cut.getBoundingClientRect(); o.msnBot = Math.round(a.bottom); o.cutTop = Math.round(c.top);
    msn.hidden = h0; msn.className = c0; msn.innerHTML = t0; if (made) msn.remove(); if (made2) cut.remove();
    return o;
  });
  A(!sc.mini, 'no minimap inside a scenario');
  A(sc.cutTop >= sc.msnBot, 'the 이름 부르기 banner sits below the 훈수 popup (popup ends ' + sc.msnBot + ', banner starts ' + sc.cutTop + ')');
};
