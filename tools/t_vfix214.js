// 2.14.0 시험: 눈으로 본 검수에서 나온 것들: 금빛 무리가 보인다 · 필드 보스 카드 앞에서는 지도로 못 빠져나간다 · 토스트와 삼합기 고리가 물건 판을 비켜 선다
//   · 「소굴」 표지와 우두머리 이름 · 남은 수 꼬리표와 권장 단 · 전설 도감의 고른 칸 · 도감 제목의 수 · 물건 판이 저절로 펴지지 않는다 · 터의 표지 · 목표 줄의 줄바꿈 · 가로 화면의 기술 단추 너비
//   H=844 OUT=<폴더> PAGE=<dist/test.html> node tools/shot.js tools/t_vfix214.js
'use strict';
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  const calm = () => ev(() => { var sim = DS.G.sim; sim.units.forEach(function (u) { if (u.side === 'enemy') { u.aggro = false; u.calmT = sim.t + 600; } }); sim.combat = false; });
  const closeOv = async () => { for (let i = 0; i < 8; i++) { const has = await ev(() => { var o = document.querySelectorAll('.ov'); if (!o.length) return false; var b = o[o.length - 1].querySelector('.btn.gold, [data-close]'); if (b) b.click(); else DS.ui.closeAll(); return true; }); if (!has) break; await sleep(400); } };
  const zone = async (z, at) => { await ev(([z, at]) => { DS.ui.closeAll(); DS.G.quiet = true; DS.playQ.length = 0; DS.enterZone(z, null, at || undefined); }, [z, at]); await sleep(1500); await L.skipStory(page, 4); await ev(() => DS.ui.closeAll()); await closeOv(); await calm(); await ev(() => { DS.playQ.length = 0; var t = document.getElementById('toast'); if (t) t.classList.remove('on'); }); await sleep(300); };
  const rect = (q) => ev((q) => { var e = document.querySelector(q); if (!e || e.hidden || e.offsetParent === null) return null; var b = e.getBoundingClientRect(); return [Math.round(b.left), Math.round(b.top), Math.round(b.right), Math.round(b.bottom)]; }, q);
  // 화면에 그려진 글자를 한 장만 모은다 (캔버스 fillText)
  const texts = () => ev(async () => {
    var P = CanvasRenderingContext2D.prototype, f0 = P.fillText, got = [], on = true;
    P.fillText = function (t, x, y) { if (on && this.canvas && this.canvas.id === 'cv') { var m = this.measureText(String(t)), fs = parseFloat((this.font.match(/(\d+(\.\d+)?)px/) || [0, 10])[1]); got.push({ t: String(t), x: x, y: y, w: m.width, h: fs }); } return f0.apply(this, arguments); };
    DS.txLog = function (t, x, y, w, h) { if (on) got.push({ t: String(t), x: x, y: y, w: w, h: h }); };      // 2.15.0: 구워 둔 글자 판은 fillText 가 아니라 그림 한 장으로 찍힌다 (같은 글 · 자리 · 크기를 여기로 알려 준다)
    await new Promise(function (r) { requestAnimationFrame(function () { requestAnimationFrame(r); }); }); on = false; P.fillText = f0; DS.txLog = null;
    var seen = {}; return got.filter(function (q) { var k = q.t + '|' + Math.round(q.x / 3) + '|' + Math.round(q.y / 3); if (seen[k]) return false; seen[k] = 1; return true; });
  });

  await L.newGame(page, { cls: 'inf', name: '검수' });
  await L.edit(page, function () {
    ['tele', 'combat', 'taunt', 'mdead', 'idle', 'stance', 'shade', 'trio'].forEach(function (k) { s.seen[k] = 1; }); s.opt.cine = 'off';
    for (var id = 1; id <= 12; id++) DS.applyClear(s, DS.scn(id));
    DS.houseOpenN(s, 6); DS.charList(s).forEach(function (c) { var b = c.id === s.hero ? c.ps : DS.bearer(s, c); if (b) { b.L = 42; b.exp = 0; } }); DS.mercTidy(s); DS.pSync(s); s.gold = 80000; s.tickets = 0;
    Object.keys(DS.FIELD_ITEMS).forEach(function (k) { s.items[k] = 2; });
  });
  await zone('dawn');

  // ───────── ① 금빛 무리: 작은 지도의 금빛 점 · 들판의 금빛 꼬리표 · 범례 ─────────
  const gp = await ev(() => { var sim = DS.G.sim, r = null; for (var i = 0; i < 30 && !r; i++) r = DS.goldPack(sim, sim.fld); if (!r) return null; var u = r.us[0]; DS.fieldTeleport(sim, u.x - 3, u.y + 2); DS.G.view.snap = true; return { n: r.us.length, gp: r.us.every(function (m) { return m.gp === 1; }), name: u.name }; });
  A(gp && gp.n >= 1 && gp.gp && /^금빛 /.test(gp.name), 'a golden pack spawns with marked units ' + JSON.stringify(gp));
  await calm(); await sleep(2200); await calm(); await sleep(300);
  const dot = await ev(() => { DS.miniTick(); var z = DS.G.zone, c = document.querySelector('#mini canvas'), S = c.width / z.w, g = c.getContext('2d'), u = DS.G.sim.pl.gp.us.filter(function (m) { return !m.dead; })[0];
    var cx = Math.round((u.x + 0.5) * S), cy = Math.round((u.y + 0.5) * S), at = function (dx, dy) { var d = g.getImageData(cx + dx, cy + dy, 1, 1).data; return [d[0], d[1], d[2]]; }; return [at(1, 1), at(-1, -1), at(1, -1)]; });
  A(dot.some(p => p[0] > 240 && p[1] > 200 && p[1] < 230 && p[2] < 100), 'the minimap shows the golden pack as a gold dot ' + JSON.stringify(dot));
  let tx = await texts();
  A(tx.some(q => /^금빛 무리 \d+단 Lv\d+$/.test(q.t)), 'the field tags it 「금빛 무리 n단 Lv n」 (' + tx.map(q => q.t).filter(t => /단 Lv/.test(t)).join(' | ') + ')');
  await shot('gold_pack');
  await ev(() => document.getElementById('mini').click()); await sleep(900);
  const lg = await ev(() => { var p = document.querySelector('.ov.menu .fmlg'); return p ? p.textContent : ''; });
  A(/금빛 무리/.test(lg) && /들를 곳/.test(lg), 'the field map legend names the gold dot and the place dots (' + lg + ')');
  await ev(() => DS.ui.closeAll());
  await ev(() => { var sim = DS.G.sim; if (sim.pl.gp) { sim.pl.gp.us.forEach(function (m) { if (!m.dead) sim.flee(m); }); sim.pl.gp = null; } });

  // ───────── ④ ⑤ 「소굴」 표지는 우두머리 이름 · 꼬리표와 겹치지 않는다 ─────────
  const lairs = await ev(() => DS.G.zone.pois.filter(function (p) { return p.t === 'lair'; }).length);
  let hits = [];
  for (let i = 0; i < lairs; i++) {
    await ev((i) => { var G = DS.G, p = G.zone.pois.filter(function (q) { return q.t === 'lair'; })[i], me = G.sim.byId[G.sel]; G.view.pan = { x: (p.x - me.x) * 16, y: (p.y - me.y) * 16 }; G.view.snap = true; }, i);
    await sleep(350); tx = await texts();
    const lb = tx.filter(q => q.t === '소굴');
    lb.forEach(a => tx.forEach(b => { if (b === a || b.t === a.t) return; const ox = Math.min(a.x + a.w / 2 + 5, b.x + b.w / 2) - Math.max(a.x - a.w / 2 - 5, b.x - b.w / 2), oy = Math.min(a.y + a.h * 0.8, b.y + b.h / 2) - Math.max(a.y - a.h * 0.8, b.y - b.h / 2); if (ox > 2 && oy > 2) hits.push('lair ' + i + ': 「' + b.t + '」 ' + Math.round(ox) + 'x' + Math.round(oy)); }));
  }
  await ev(() => { DS.G.view.pan = { x: 0, y: 0 }; DS.G.view.snap = true; });
  A(lairs >= 1 && !hits.length, 'no text sits on a 「소굴」 label (' + lairs + ' lairs) ' + hits.join(', '));

  // ───────── ③ ⑪ ⑯ 물건 판: 토스트와 삼합기 고리가 비켜 서고, 저절로 다시 펴지지 않는다 ─────────
  await zone('dawn');
  await ev(() => document.querySelector('#acts .act.mbtn').click()); await sleep(450);
  await ev(() => DS.ui.toast('연막 주머니: 싸울 때만 쓴다', 2600)); await sleep(350);
  let tr = await rect('#acts .arow.it.tray'), to = await rect('#toast'), ring = await rect('#trioBtn');
  A(tr && to && to[3] <= tr[1], 'a toast shown while the item tray is open sits above the tray ' + JSON.stringify({ tray: tr, toast: to }));
  A(!ring || ring[3] <= tr[1] || ring[0] >= tr[2], 'the 삼합기 ring stands clear of the open tray ' + JSON.stringify({ tray: tr, ring: ring }));
  await shot('tray_toast');
  await ev(() => document.querySelector('#acts .act.mbtn').click()); await sleep(350);
  await ev(() => DS.ui.toast('쉬었다. 모두 HP와 마나가 30% 찼다. 게이지도 가득 찼다', 2600)); await sleep(350);
  to = await rect('#toast'); ring = await rect('#trioBtn');
  A(to && (!ring || to[3] <= ring[1] || to[2] <= ring[0] || to[1] >= ring[3]), 'a long toast does not run under the 삼합기 ring ' + JSON.stringify({ toast: to, ring: ring }));
  await ev(() => { var s = DS.G.save; Object.keys(DS.FIELD_ITEMS).forEach(function (k) { s.items[k] = 0; }); s.items.salve = 1; s.items.camp = 1; DS.G.itemsOpen = null; DS.renderActs(); }); await sleep(300);
  await ev(() => document.querySelector('#acts .act.mbtn').click()); await sleep(300);
  await ev(() => { DS.G.save.items.salve = 0; }); await sleep(1100);
  await ev(() => { DS.G.save.items.horn = 1; }); await sleep(1200);
  const re = await ev(() => ({ tray: !!document.querySelector('#acts .tray'), open: DS.G.itemsOpen || null, more: !!document.querySelector('#acts .act.mbtn') }));
  A(!re.tray && !re.open && re.more, 'the tray does not pop open by itself when a second kind arrives later ' + JSON.stringify(re));
  await ev(() => { var s = DS.G.save; Object.keys(DS.FIELD_ITEMS).forEach(function (k) { s.items[k] = 2; }); DS.renderActs(); });

  // ───────── ⑱ 목표 줄: 쉼표 뒤에서만 꺾는다 ─────────
  await ev(() => { DS.pinSet(DS.G.save, 30); DS.updateQuest(); }); await sleep(300);
  const q = await ev(() => { var el = document.getElementById('quest'), sp = el.querySelector('span'), a = [].map.call(sp.querySelectorAll('.qs'), function (e) { var r = e.getClientRects(); return { t: e.textContent, lines: r.length, w: Math.round(e.offsetWidth) }; }); return { t: sp.textContent, segs: a, free: el.classList.contains('qfree'), fit: sp.scrollHeight <= sp.clientHeight + 1, col: sp.clientWidth }; });
  A(/^목표: 30\. /.test(q.t) && q.segs.length >= 2 && q.fit && (q.free || q.segs.every(s => s.lines === 1)), 'the quest line keeps 「' + (q.segs[0] || {}).t + '」 whole and breaks after the comma ' + JSON.stringify(q));
  await ev(() => { DS.pinSet(DS.G.save, 0); DS.updateQuest(); });

  // ───────── ⑦ 지도: 남은 수 꼬리표가 권장 단 글자를 덮지 않는다 ─────────
  await ev(() => DS.openMenu('map')); await sleep(600);
  const mz = await ev(() => [].map.call(document.querySelectorAll('.ov.menu .mz'), function (b) { var k = b.querySelector('.mzleft'), sm = b.querySelector('small'); if (!k || !sm) return null; var r = document.createRange(); r.selectNodeContents(sm); var a = k.getBoundingClientRect(), t = r.getBoundingClientRect(); return { z: b.dataset.z, cut: a.left < t.right - 1 && a.right > t.left + 1 && a.top < t.bottom - 1 && a.bottom > t.top + 1 }; }).filter(Boolean));
  A(mz.length >= 5 && mz.every(x => !x.cut), 'no 남은 수 badge covers the tier text of a zone box (' + mz.length + ' badges) ' + JSON.stringify(mz.filter(x => x.cut)));
  await shot('map_badges');
  await ev(() => DS.ui.closeAll());

  // ───────── ⑧ 전설 도감: 고른 칸의 글이 칸 안에 ─────────
  await ev(() => { var s = DS.G.save; DS.legDex(s).filter(function (x) { return x.kind === 'field'; }).forEach(function (x) { s.gear[x.id] = 1; }); });
  await ev(() => DS.openDex()); await sleep(600);
  await ev(() => { var o = document.querySelectorAll('.ov'), sh = o[o.length - 1], cs = [].filter.call(sh.querySelectorAll('.dexc.on'), function (c) { return /들판 보스/.test(c.textContent); }); if (cs[0]) { cs[0].scrollIntoView({ block: 'center' }); cs[0].click(); } }); await sleep(400);
  const dc = await ev(() => { var c = document.querySelector('.dexc.cur'); if (!c) return null; var r = c.getBoundingClientRect(); return { w: Math.round(r.width), sw: c.scrollWidth, cw: c.clientWidth, kids: [].map.call(c.children, function (k) { var b = k.getBoundingClientRect(); return Math.round(b.left - r.left) + '..' + Math.round(b.right - r.left); }), out: [].some.call(c.children, function (k) { var b = k.getBoundingClientRect(); return b.left < r.left - 1 || b.right > r.right + 1; }) }; });
  A(dc && !dc.out && dc.sw <= dc.cw + 1, 'the selected cell of a field boss legend keeps its text inside the cell ' + JSON.stringify(dc));
  await shot('legdex_sel');
  await ev(() => DS.ui.closeAll());

  // ───────── ⑫ 몬스터 도감: 제목의 수 = 아래 칸의 수 ─────────
  await ev(() => { var s = DS.G.save; ['slime', 'goblin', 'demon'].forEach(function (k) { DS.dexHit(s, { type: k, L: 5 }); }); DS.playQ.length = 0; delete s.dxn; DS.dexOpen(); });      // 5.17.0: 새 기록이 있으면 그 칸이 저절로 펼쳐진다. 여기서는 칸 수만 센다 await sleep(600);
  const dx = await ev(() => { var o = document.querySelectorAll('.ov'), sh = o[o.length - 1]; return [].map.call(sh.querySelectorAll('h4.fam'), function (h) { var g = h.nextElementSibling, note = ''; if (g && g.classList.contains('dexmore')) { note = g.textContent; g = g.nextElementSibling; } var m = /(\d+) \/ (\d+)/.exec(h.querySelector('.own').textContent); return { h: h.textContent, n: m ? +m[1] : -1, of: m ? +m[2] : -1, cells: g.children.length, met: g.querySelectorAll('.dexc.on').length, note: note }; }); });
  A(dx.length >= 8 && dx.every(x => x.n < 0 || (x.n === x.met && x.of === x.cells)), 'each bestiary heading counts the cells under it ' + JSON.stringify(dx.filter(x => x.n >= 0 && !(x.n === x.met && x.of === x.cells))));
  A(dx.some(x => /모두 합쳐 \d+ \/ \d+/.test(x.note)), 'a zone that shares kinds with earlier zones says so in one line (' + (dx.filter(x => x.note)[0] || {}).note + ')');
  await ev(() => DS.ui.closeAll());

  // ───────── ⑬ 알림 글자: 머리 위에 셋이면 덜 중요한 것은 버린다 ─────────
  const fl = await ev(() => { var v = DS.G.view, FB = DS.fb214, me = v.vu[DS.G.sel], d0 = FB.stat.drop, n0;
    v.float(me.x, me.y, '하나', '#fff', { life: 2 }); v.float(me.x, me.y, '둘', '#fff', { life: 2 }); v.float(me.x, me.y, '셋', '#fff', { life: 2 }); n0 = v.floats.length;
    var a = FB.note(v, me.x, me.y, '가득', '#8fd98a', { dy: -8, life: 0.6 }, 0), b = FB.note(v, me.x, me.y, '약점', '#ffd75e', { dy: -14, life: 0.7 }, 1);
    var ys = v.floats.slice(-4).map(function (f) { return Math.round(f.y); });
    return { dropped: a === null, drop: FB.stat.drop - d0, kept: !!b, small: !!(b && b.small), late: !!(b && b.delay > 0), n: v.floats.length - n0, ys: ys, apart: ys.every(function (y, i) { return ys.indexOf(y) === i; }) }; });
  A(fl.dropped && fl.drop === 1 && fl.kept && fl.small && fl.late && fl.n === 1 && fl.apart, 'with three texts over a unit a minor note is dropped; an important one comes small, a beat later, on its own line ' + JSON.stringify(fl));
  const pip = await ev(() => { var P = DS.fb214.pipShape, k = Object.keys(P); return { n: k.length, five: k.every(function (x) { return P[x].length === 5 && P[x].every(function (r) { return r.length === 5; }); }), distinct: k.map(function (x) { return P[x].join(''); }).filter(function (s, i, a) { return a.indexOf(s) === i; }).length }; });
  A(pip.n === 5 && pip.five && pip.distinct === 5, 'status pips are five distinct 5×5 shapes ' + JSON.stringify(pip));

  // ───────── ② ⑩ 필드 보스: 카드 앞에서는 어디로도 못 옮긴다 · 싸우는 동안 터의 표지는 걷힌다 ─────────
  await zone('dawn');
  const fb = await ev(async () => { var G = DS.G, sim = G.sim, why = DS.fieldForce('boss'), B = sim.fld.boss; if (!B) return { why: why }; DS.fieldTeleport(sim, B.u.x + 6, B.u.y); G.view.snap = true; for (var i = 0; i < 50 && !document.getElementById('fbcard'); i++) await new Promise(function (r) { setTimeout(r, 200); }); return { why: why, card: !!document.getElementById('fbcard'), den: !!B.den }; });
  A(fb.card, 'the field boss card comes up ' + JSON.stringify(fb));
  await sleep(600);
  const g0 = await ev(() => DS.G.save.gold);
  let st = await ev(() => { var s = DS.G.save; s.flag = { z: 'windy', x: 20, y: 20 }; var r = { held: DS.travelHeld(), why: DS.warpWhy('haemil'), warp: DS.warpTo('haemil'), flag: DS.warpTo('windy'), kept: !!s.flag, zone: DS.G.zone.id }; delete s.flag; return r; });
  A(st.held && /필드 보스/.test(st.why) && st.warp === st.why && st.flag === st.why && st.kept && st.zone === 'dawn', 'with the card up every way out (the planted flag too) is refused with one reason ' + JSON.stringify(st));
  await ev(() => document.getElementById('quest').click()); await sleep(500);
  const qg = { zone: await ev(() => DS.G.zone.id), toast: await rect('#toast'), card: await rect('#fbcard'), go: await rect('#fbGo'), txt: await ev(() => document.getElementById('toast').textContent) };
  A(qg.zone === 'dawn' && /필드 보스|적이 가까이/.test(qg.txt) && qg.toast && qg.card && qg.toast[3] <= qg.card[1] && qg.toast[1] > 200, 'the 「바로 가기」 of the quest bar is refused too (with enemies pressing it says so first), and its toast sits just above the card, not on its buttons ' + JSON.stringify(qg));
  await shot('boss_card_toast');
  await sleep(2600);
  await ev(() => document.getElementById('mini').click()); await sleep(900);
  st = await ev(() => { var o = document.querySelector('.ov.menu'), chips = o ? o.querySelectorAll('.fchips .chipbtn') : []; var ex = [].filter.call(chips, function (c) { return c.dataset.z; })[0]; if (ex) ex.click(); var cell = o && o.querySelector('.mapgrid .mz.town'); if (cell) cell.click(); var row = o && o.querySelector('.mslist .msl'); if (row) row.click();
    return { chips: chips.length, off: [].every.call(chips, function (c) { return c.classList.contains('off'); }), grid: !!(o && o.querySelector('.mapgrid.off')), rowOff: !!(row && row.classList.contains('off')), go: row ? row.querySelector('.go').textContent : '' }; });
  await sleep(500);
  const af = await ev(() => ({ zone: DS.G.zone.id, scn: !!DS.G.scn, gold: DS.G.save.gold, card: !!document.getElementById('fbcard'), toast: document.getElementById('toast').textContent }));
  A(st.chips >= 2 && st.off && st.grid && st.rowOff && st.go === '못 감', 'the map dims its chips, zone boxes and scenario rows ' + JSON.stringify(st));
  A(af.zone === 'dawn' && !af.scn && af.gold === g0 && af.card && /필드 보스/.test(af.toast), 'tapping them goes nowhere and costs nothing ' + JSON.stringify(af));
  await shot('boss_card_map');
  await ev(() => DS.ui.closeAll()); await sleep(300);
  await ev(() => document.getElementById('fbGo').click()); await sleep(1500);
  let den = await ev(() => { var B = DS.G.sim.fld.boss; return { fight: !!(B && B.fight), held: DS.travelHeld(), lab: B && B.den ? B.den.label : null }; });
  A(den.fight && den.lab === '', 'while the boss fights at its den the 「필드 보스의 터」 label is taken down ' + JSON.stringify(den));
  await shot('boss_fight');
  await ev(() => { var sim = DS.G.sim; sim.cmds().forEach(function (c) { c.mhp *= 30; c.hp = c.mhp; }); });
  // 다시 카드 앞에서 물러난다: 값을 치른다
  await zone('dawn');
  const fb2 = await ev(async () => { var G = DS.G, sim = G.sim; DS.fieldForce('boss'); var B = sim.fld.boss; if (!B) return null; DS.fieldTeleport(sim, B.u.x + 6, B.u.y); G.view.snap = true; for (var i = 0; i < 50 && !document.getElementById('fbcard'); i++) await new Promise(function (r) { setTimeout(r, 200); }); return { card: !!document.getElementById('fbcard'), gold: G.save.gold }; });
  A(fb2 && fb2.card, 'a second boss card comes up ' + JSON.stringify(fb2));
  await sleep(700); await ev(() => document.getElementById('fbRun').click()); await sleep(1200);
  const fled = await ev(() => ({ gold: DS.G.save.gold, held: DS.travelHeld(), card: !!document.getElementById('fbcard'), dens: DS.G.zone.pois.filter(function (p) { return p.t === 'den'; }).map(function (p) { return p.label; }) }));
  A(fled.gold < fb2.gold && !fled.held && !fled.card && fled.dens.every(l => l === '필드 보스의 터'), 'the real 물러난다 still works: it costs gold, frees travel and the den labels are back ' + JSON.stringify(fled) + ' from ' + fb2.gold);

  // ───────── ⑨ 가로 화면: 기술 단추가 2.13 너비로 ─────────
  await zone('dawn');
  await page.setViewportSize({ width: 844, height: 390 }); await sleep(900);
  const ld = await ev(() => { var sk = [].map.call(document.querySelectorAll('#acts .arow.sk > *:not(.second-slot)'), function (b) { return Math.round(b.getBoundingClientRect().width); }), it = [].map.call(document.querySelectorAll('#acts .arow.it:not(.tray) > *'), function (b) { return Math.round(b.getBoundingClientRect().width); });
    var q = document.getElementById('quest'), sp = q.querySelector('span'); return { free: q.classList.contains('qfree'), lines: [].map.call(sp.querySelectorAll('.qs'), function (e) { return e.getClientRects().length; }), sk: sk, it: it, two: [].filter.call(document.querySelectorAll('#acts .arow.sk .act .nm, #acts .arow.sk .act b'), function (b) { return b.textContent.length === 2; }).map(function (b) { return b.textContent + (b.scrollWidth > b.clientWidth + 1 ? ' CUT' : ''); }), quest: sp.textContent, fit: sp.scrollHeight <= sp.clientHeight + 1 }; });
  A(ld.it.length === 4 && ld.sk.length === 5 && ld.sk.slice(1).every(w => w >= 76) && ld.it.every(w => w >= 38), 'landscape with a fourth item slot: skill buttons are back near 80px ' + JSON.stringify(ld));
  A(ld.two.length >= 1 && ld.two.every(t => !/CUT/.test(t)) && ld.fit && !ld.free && ld.lines.length >= 2 && ld.lines.every(n => n === 1), 'two-letter skill names are not cut and the quest line breaks only after its comma in landscape ' + JSON.stringify(ld));
  await ev(() => document.querySelector('#acts .act.mbtn').click()); await sleep(450);
  tr = await rect('#acts .arow.it.tray'); ring = await rect('#trioBtn'); const mini = await rect('#mini');
  A(tr && mini && (tr[1] >= mini[3] || tr[2] <= mini[0]) && (!ring || tr[2] <= ring[0] || tr[3] <= ring[1]), 'the landscape tray is one low row clear of the minimap and the ring ' + JSON.stringify({ tray: tr, mini: mini, ring: ring }));
  await shot('land_tray');
  await ev(() => document.querySelector('#acts .act.mbtn').click());
  await page.setViewportSize({ width: 390, height: 844 }); await sleep(600);
};
