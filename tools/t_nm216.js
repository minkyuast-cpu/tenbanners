// 2.16.0 숙적 (nemesis.js): 가주를 쓰러뜨린 적이 이름을 얻고 달아난다 → 그 들판에 서 있다(이름표 · 작은 지도) → 덮친다 → 쓰러뜨리면 복수 장면 · 전리품 · 연대기
//   · 목록(몬스터 도감 머리 · 설정 탭) · 뒤를 이은 이의 복수 · 보스에게 진 빚 · 연출 설정(끔 · 짧게 · 움직임 줄이기) · 저장 왕복 · 가로 화면
//   H=844 OUT=<폴더> PAGE=<dist/test.html> node tools/shot.js tools/t_nm216.js
'use strict';
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  await L.newGame(page, { cls: 'inf', name: '시험' });
  await page.evaluate(() => { DS.isNight = () => false; });      // 5.7.0: 숙적의 세기는 낮 무리와 견준다 (밤 무리는 공격이 세서 차이가 줄어 보인다)
  await L.edit(page, function () {
    s.seen.rest = 1;      // 2.18.0 게이지 안내가 토스트 확인과 겹치지 않게
    s.gold = 50000; for (var id = 1; id <= 6; id++) DS.applyClear(s, DS.scn(id)); DS.houseOpenN(s, 4);
    DS.charList(s).forEach(function (c) { var b = c.id === s.hero ? c.ps : DS.bearer(s, c); if (b) { b.L = 22; b.exp = 0; } });
    ['tele', 'combat', 'taunt', 'mdead', 'idle', 'stance', 'shade', 'trio'].forEach(function (k) { s.seen[k] = 1; });
    Object.keys(DS.ZONES).forEach(function (k) { s.visited[k] = true; });
    s.opt.cine = 'full'; s.opt.calm = false; DS.mercTidy(s); DS.pSync(s);
    DS.buyCoffin(s); DS.buyCoffin(s);      // 빈 관이 있으면 쓰러진 가주가 가계의 사람으로 남는다 (사람 창의 「…에게 쓰러졌다」 줄을 본다)
    delete s.pmail; s.gotMail = DS.GIFT_MAIL.map(function (g) { return g.id; });      // 우편 창이 끼어들지 않게 (시험 표시를 끄는 대목이 있다)
  });
  await L.closeAll(page);
  const st = () => ev(() => { var s = DS.G.save, n = s.nem || { live: [], past: [], bg: [] }; return { live: n.live.map(function (r) { return { id: r.id, name: DS.nemName(r), nm: r.nm, L: r.L, z: r.z, type: r.type, tr: r.tr, w: r.w, v: r.v.map(function (v) { return v.n + ':' + v.k + ':' + v.pid; }) }; }), past: n.past.map(function (q) { return { nm: q.nm, gone: !!q.gone, boss: q.boss || '', by: q.by ? q.by.n + ':' + q.by.rel : '' }; }), bg: n.bg.map(function (b) { return b.b; }), stats: DS.nemStats }; });
  const calmAll = () => ev(() => { DS.G.sim.units.forEach(function (u) { if (u.side === 'enemy') { u.aggro = false; u.calmT = 1e9; } }); DS.G.sim.combat = false; });
  // 떠 있는 창 · 연출을 걷는다 (숙적의 띠 · 장면은 두고)
  const clear = async (until, maxMs) => {
    const t0 = Date.now();
    while (Date.now() - t0 < (maxMs || 15000)) {
      if (await ev(until)) return true;
      await ev(() => { if (DS.cineBusy && DS.cineBusy()) DS.cineSkip(); var o = document.querySelector('#app .ov:not(.ghost)'); if (o && !o.classList.contains('story')) DS.ui.closeAll(); });
      await L.skipStory(page, 3);
      await sleep(250);
    }
    return false;
  };
  const waitScene = async (ms) => { await clear(() => !!DS.nemSceneOn(), ms || 8000); return ev(() => DS.nemSceneOn()); };      // 다른 창(우편 따위)이 끼어들면 닫으며 기다린다
  const fonts = () => ev(() => (document.fonts && document.fonts.ready ? document.fonts.ready.then(function () { return new Promise(function (r) { requestAnimationFrame(function () { requestAnimationFrame(r); }); }); }) : 0));      // 글꼴 조각이 늦게 오면 그 줄이 잠깐 비어 보인다 — 찍기 전에 기다린다
  const noScroll = () => ev(() => document.documentElement.scrollWidth <= window.innerWidth && document.body.scrollWidth <= window.innerWidth);

  // ── 규칙: 깨진 저장은 버려지고, 없는 저장은 그대로다 ──
  const fx = await ev(() => {
    var a = JSON.parse(JSON.stringify(DS.G.save)); a.nem = { live: [{ id: 'x' }, null, 5, { id: 3, type: 'nope' }], past: 'q', bg: [{ b: 'zz' }] }; DS.fixSave(a);
    var b = JSON.parse(JSON.stringify(DS.G.save)); b.nem = 'junk'; DS.fixSave(b);
    var c = JSON.parse(JSON.stringify(DS.G.save)); c.nem = { n: 4, live: [{ id: 4, type: 'orc', nm: '웃는 오크', L: 999, z: 'nowhere', z0: 'stone', y: 2, tr: 'zzz', v: [{ n: '도란', k: 'head' }] }], past: [], bg: [] }; DS.fixSave(c);
    return { a: a.nem == null, b: b.nem == null, c: c.nem && c.nem.live[0], none: DS.G.save.nem == null, cap: DS.ZONES.stone.L[1] + DS.NEM.over };
  });
  A(fx.a && fx.b && fx.none && fx.c && fx.c.z === 'stone' && fx.c.L === fx.cap && fx.c.tr === 'tough', 'fixSave: junk 숙적 data is dropped, a half-broken record is repaired (zone → stone, level capped at ' + fx.cap + '), a save without the field stays without it');

  // ── 태어남: 들판의 적이 가주 하나를 쓰러뜨린다 ──
  await ev(() => { DS.ui.closeAll(); DS.G.quiet = true; DS.enterZone('stone'); }); await sleep(1300); await L.skipStory(page, 3); await ev(() => DS.ui.closeAll());
  // 가까운 무리 곁으로 (보이는 곳에서 일어나게)
  await ev(() => { var G = DS.G, sim = G.sim, me = sim.cmds()[0], foes = sim.units.filter(function (u) { return !u.dead && u.side === 'enemy' && u.role !== 'boss' && u.elite == null; }).sort(function (a, b) { return (Math.abs(a.x - me.x) + Math.abs(a.y - me.y)) - (Math.abs(b.x - me.x) + Math.abs(b.y - me.y)); }); var f = foes[0], p = sim.freeNear(f.x, f.y + 2, 'foot', 4) || { x: f.x, y: f.y }; DS.fieldTeleport(sim, p.x, p.y); });
  await sleep(900);
  const b0 = await ev(() => { var G = DS.G, sim = G.sim, n0 = sim.cmds().length, why = DS.nemForce('born'), k = sim.units.filter(function (u) { return u.nmk; })[0]; if (!k) return { why: why }; var hp = k.hp; sim.hurt(k, 99999, sim.cmds()[0], {}); return { why: why, name: k.name, title: k.title, hp0: hp, hp1: k.hp, dead: k.dead, cmds: [n0, sim.cmds().length], id: k.id }; });
  A(b0.why === '' && /^가주 잡이 /.test(b0.name) && b0.title === '숙적' && b0.hp1 === b0.hp0 && !b0.dead && b0.cmds[1] === b0.cmds[0] - 1, 'the enemy that struck down a 가주 gets a name on the spot (「' + b0.name + '」) and cannot be hurt while it gloats');
  // 쓰러진 가주가 영웅이면 이별 연출과 추도 창이 먼저 뜨고 띠는 그 뒤에 온다. 둘을 넘기고 넉넉히 기다린다
  let bb = ''; for (let i = 0; i < 90 && !/born/.test(bb); i++) { await sleep(120); bb = await ev(() => { var ci = DS.cineInfo && DS.cineInfo(); if (ci && ci.hold && ci.age > 800) DS.cineSkip(); var rite = document.querySelector('#app .ov.rite:not(.ghost)'), send = rite && [].filter.call(rite.querySelectorAll('button'), function (x) { return /보낸다/.test(x.textContent); })[0]; if (send) send.click(); var e = document.getElementById('nmban'); return e && /on/.test(e.className) ? e.className + '|' + e.innerText.replace(/\s+/g, ' ').trim() : ''; }); }
  A(/born/.test(bb) && bb.indexOf(b0.name) >= 0 && /을 쓰러뜨리고 달아났다|를 쓰러뜨리고 달아났다/.test(bb), 'a big band tells the player a 숙적 was born: ' + bb);
  await sleep(350); await shot('born_mark'); A(await noScroll(), 'no horizontal scroll with the band up');
  let c = await st();
  A(c.live.length === 1 && c.live[0].name === b0.name && c.live[0].z === 'stone' && c.live[0].v.length === 1 && /:head:/.test(c.live[0].v[0]) && c.stats.born >= 1, 'the death is written to the family record and save.nem holds the 숙적: ' + JSON.stringify(c.live[0]));
  let gone = false; for (let i = 0; i < 30 && !gone; i++) { gone = await ev((id) => { var u = DS.G.sim.byId[id]; return !!(u && u.dead && u.fled); }, b0.id); if (!gone) await sleep(200); }
  A(gone, 'after a moment it leaves the fight alive (fled, not killed)');
  await sleep(300); await shot('born_gone');
  const chron = await ev(() => { var s = DS.G.save, E = (s.lin.log || []).slice(-6).map(function (e) { try { return DS.linEvText(s, e); } catch (x) { return ''; } }); return E.join(' / '); });
  A(/숙적이 되었다/.test(chron), 'the chronicle has the line (' + chron.slice(-90) + ')');
  const vp = +c.live[0].v[0].split(':')[2];
  if (vp) {
    await ev((pid) => { DS.ui.closeAll(); DS.lgCard(pid); }, vp); await sleep(500);
    const card = await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(); return o ? o.innerText.replace(/\s+/g, ' ') : ''; });
    A(card.indexOf(b0.name + '에게 쓰러졌다') >= 0, 'the victim’s person window says who struck them down');
    await shot('person_card'); await ev(() => DS.ui.closeAll());
  } else console.log('note: the fallen 가주 had no family record (no empty coffin) — person window line not shown for them');

  // ── 돌아옴: 그 들판에 다시 들어서면 서 있다 ──
  await ev(() => { DS.ui.closeAll(); DS.enterZone('haemil'); }); await sleep(1000); await ev(() => DS.ui.closeAll());
  await ev(() => { DS.G.save.opt.mini = true; DS.enterZone('stone'); }); await sleep(1300); await L.skipStory(page, 3); await ev(() => DS.ui.closeAll());
  const h0 = await ev(() => { var G = DS.G, sim = G.sim, X = sim.nmF; if (!X) return null; var u = X.u, me = sim.cmds()[0], z = G.zone, pd = Math.min.apply(null, z.pois.filter(function (p) { return p.t === 'exit' || p.t === 'gate' || p.t === 'dungeon' || p.t === 'rest'; }).map(function (p) { return Math.abs(p.x - u.x) + Math.abs(p.y - u.y); }));
    return { name: u.name, L: u.L, RL: X.R.L, nmk: u.nmk, esc: X.esc.length, far: Math.abs(u.x - me.x) + Math.abs(u.y - me.y), poi: pd, hp: u.mhp, aggro: !!u.aggro, skip: u.skipT > 1e8, packHp: DS.fieldSpec(u.type, u.L, { x: 0, y: 0, grp: 'q', zone: 'stone', save: G.save }).hp, packAtk: (function (q) { return Math.max(q.atk, q.mag); })(DS.fieldSpec(u.type, u.L, { x: 0, y: 0, grp: 'q', zone: 'stone', save: G.save })), atk: Math.max(u.atk, u.mag) }; });
  A(h0 && h0.name === b0.name && h0.nmk && h0.esc === 2 && h0.L === h0.RL && !h0.aggro && h0.skip, 'back in that field the 숙적 stands there with two followers, calm, not an auto-hunt target ' + JSON.stringify(h0));
  A(h0.far >= 9 && h0.poi >= 7, 'it stands away from where the party came in (' + h0.far + ' tiles) and from exits, gates and rests (' + h0.poi + ')');
  A(h0.hp >= h0.packHp * 15 && h0.atk >= h0.packAtk * 1.8, 'it is much tougher than a pack enemy of its kind and level (hp ' + h0.hp + ' vs ' + h0.packHp + ', attack ' + h0.atk + ' vs ' + h0.packAtk + ')');
  A(await clear(() => { var e = document.getElementById('nmban'); return !!(e && /on/.test(e.className) && /here/.test(e.className)); }, 12000), 'a band says the 숙적 is in this field');
  await sleep(300); await shot('here_banner');
  await sleep(3200);
  // 곁으로 옮겨 이름표 · 작은 지도 표시를 본다
  const moveNem = (spots) => ev((spots) => { var G = DS.G, sim = G.sim, X = sim.nmF, me = sim.cmds()[0], us = [X.u].concat(X.esc), i = 0;
    us.forEach(function (u) { for (; i < spots.length; i++) { var x = me.x + spots[i][0], y = me.y + spots[i][1]; if (sim.pass('foot', x, y) && !sim.occ[y * sim.w + x]) { sim.unplace(u); u.x = x; u.y = y; sim.place(u); u.home = { x: x, y: y }; u.aggro = false; u.calmT = 1e9; sim.emit({ t: 'move', id: u.id, x: x, y: y, dur: 0.01 }); i++; break; } } });
    sim.units.forEach(function (u) { if (u.side === 'enemy' && !u.nmk) { u.calmT = 1e9; u.aggro = false; } }); sim.combat = false; }, spots);
  await moveNem([[0, -5], [-1, -6], [1, -6], [0, -6], [-2, -5], [2, -5], [-3, -4], [3, -4], [5, 0], [-5, 0], [0, 5]]);
  await sleep(1200);
  const mini = await ev(() => { var G = DS.G, u = G.sim.nmF.u, cv = document.querySelector('#mini canvas'); if (!cv) return { cv: false }; var S = cv.width / G.zone.w, g = cv.getContext('2d'), x = Math.round((u.x + 0.5) * S), y = Math.round((u.y + 0.5) * S), d = g.getImageData(Math.max(0, x - 4), Math.max(0, y - 4), 9, 9).data, red = 0; for (var i = 0; i < d.length; i += 4) if (d[i] > 220 && d[i + 1] < 120 && d[i + 2] < 150) red++; return { cv: true, red: red, legend: DS.nemLegend() }; });
  A(mini.cv && mini.red >= 6 && /숙적/.test(mini.legend), 'the small map shows a red mark where it stands (' + mini.red + ' red pixels) and the map legend names it');
  await shot('field_plate'); A(await noScroll(), 'field: no horizontal scroll');
  await ev(() => { DS.openMenu('map'); }); await sleep(600);
  await ev(() => { var j = document.querySelector('.ov.menu [data-hj="field"]'); if (j) j.click(); }); await sleep(600);
  const lg = await ev(() => { var p = document.querySelector('.maplg.fmlg'); return p ? p.innerText.replace(/\s+/g, ' ') : ''; });
  A(/숙적/.test(lg), 'map tab legend: ' + lg);
  await shot('map_legend'); await ev(() => DS.ui.closeAll());

  // ── 목록: 몬스터 도감 머리의 줄 → 숙적 창 ──
  await ev(() => DS.dexOpen()); await sleep(500);
  const row = await ev(() => { var b = document.querySelector('#app .ov [data-nmopen]'); return b ? b.innerText.replace(/\s+/g, ' ') : ''; });
  A(/숙적/.test(row) && /떠도는 숙적 1/.test(row), 'the monster codex has a 숙적 row (' + row + ')');
  await shot('dex_row');
  await page.click('#app .ov [data-nmopen]'); await sleep(600);
  const ls = await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(); return { zone: DS.ZONES.stone.name, t: o.innerText.replace(/\s+/g, ' '), cards: o.querySelectorAll('.nmc').length, spr: !!o.querySelector('.nmc .nmi canvas, .nmc .nmi img, .nmc .nmi .spr'), sw: [].every.call(o.querySelectorAll('.nmc, .nmc *, .nmhd, .nmp li'), function (e) { var r = e.getBoundingClientRect(); return r.left >= 0 && r.right <= window.innerWidth + 0.5; }) }; });
  A(ls.cards === 1 && ls.t.indexOf(c.live[0].nm) >= 0 && /가주 잡이/.test(ls.t) && ls.t.indexOf(c.live[0].v[0].split(':')[0]) >= 0 && /마지막으로 본 곳/.test(ls.t) && ls.t.indexOf(ls.zone) >= 0 && /특징/.test(ls.t) && ls.spr && ls.sw, 'the 숙적 list shows the name, who it struck down, where it was last seen and its trait ' + JSON.stringify(ls).slice(0, 400));
  await shot('list_live'); A(await noScroll(), 'list: no horizontal scroll');
  await ev(() => DS.ui.closeAll());
  const optRow = await ev(() => /숙적/.test(DS.fieldOptRow ? DS.fieldOptRow({}) : ''));
  A(optRow, 'the settings tab also has a row that opens the list');

  // ── 가로 화면: 이름표 · 덮치기 · 복수 장면 ──
  await page.setViewportSize({ width: 844, height: 390 }); await sleep(900);
  await moveNem([[5, 0], [6, -1], [6, 1], [5, 1], [5, -1], [-5, 0], [-6, 1], [-6, -1], [4, 2], [4, -2], [7, 0]]); await sleep(900);
  await shot('field_land');
  await ev(() => { DS.G.sim.units.forEach(function (u) { if (u.side === 'ally' && !u.dead) { u.mhp = Math.max(u.mhp, 9e6); u.hp = u.mhp; } }); });      // 4.0.0: 습격 싸움에서 아군이 쓰러져 장례 창이 장면 뒤에 끼어들지 않게
  const a0 = await ev(() => { var why = DS.nemForce('amb'), G = DS.G, X = G.sim.nmF, me = G.sim.cmds()[0]; return { why: why, d: Math.abs(X.u.x - me.x) + Math.abs(X.u.y - me.y), aggro: !!X.u.aggro, amb: X.amb }; });
  A(a0.why === '' && a0.aggro && a0.d >= 3 && a0.d <= 10 && a0.amb === 1, 'the 숙적 can ambush: it appears ' + a0.d + ' tiles away and attacks');
  await sleep(500);
  const ab = await ev(() => { var e = document.getElementById('nmban'), b = document.getElementById('boss'); return { ban: e ? e.className + '|' + e.innerText.replace(/\s+/g, ' ') : '', boss: b && !b.hidden ? b.textContent.replace(/\s+/g, ' ') : '' }; });
  A(/amb/.test(ab.ban) && /숙적 습격/.test(ab.ban) && ab.boss.indexOf(b0.name) >= 0 && /숙적/.test(ab.boss), 'ambush band and a boss-style health bar with its name ' + JSON.stringify(ab));
  await shot('ambush_land'); A(await noScroll(), 'landscape ambush: no horizontal scroll');
  await sleep(600);
  const g0 = await ev(() => { var s = DS.G.save; return { gold: s.gold, bag: Object.keys(s.gear).reduce(function (a, k) { return a + (s.gear[k] > 0 ? s.gear[k] : 0); }, 0) }; });
  const d0 = await ev(() => { DS.G.quiet = false; return DS.nemForce('down'); });      // 시험 표시(G.quiet)를 끄고 본다: 켜져 있으면 장면이 저절로 닫힌다 (아래에서 따로 본다)
  A(d0 === '', 'the 숙적 is struck down');
  let on = await waitScene();
  A(on && on.hold && !on.blood && on.title === '원수를 갚았다', 'the revenge scene opens and waits for a tap ' + JSON.stringify(on));
  await sleep(1700);
  const sc = await ev(() => { var el = document.querySelector('.nmsc'), r = el.querySelector('.nsi').getBoundingClientRect(); return { t: el.innerText.replace(/\s+/g, ' '), top: Math.round(r.top), bot: Math.round(r.bottom), left: Math.round(r.left), right: Math.round(r.right), W: window.innerWidth, H: window.innerHeight, hold: DS.G.hold, av: !!el.querySelector('.nsf.av canvas, .nsf.av img, .nsf.av .spr'), foe: !!el.querySelector('.nsf.foe canvas, .nsf.foe img, .nsf.foe .spr') }; });
  A(sc.t.indexOf(b0.name) >= 0 && /쓰러뜨렸다/.test(sc.t) && /편히 쉬어라|갚았다는 것이다|갚았다/.test(sc.t) && /쓰러진/.test(sc.t) && /공훈/.test(sc.t) && sc.av && sc.foe && sc.hold >= 1, 'scene text: ' + sc.t.slice(0, 150));
  A(sc.top >= 0 && sc.bot <= sc.H && sc.left >= 0 && sc.right <= sc.W, 'landscape: the scene fits the screen (' + [sc.top, sc.bot, sc.H].join('/') + ')');
  await fonts(); await shot('revenge_land');
  await page.mouse.click(420, 200); await sleep(500);
  // 4.3.1: 앞서 들판에서 가주가 쓰러졌으면 싸움이 끝나는 대로 장례 창이 이어서 뜬다 (장면을 닫은 직후일 수도 있다). 그때 멈춰 있는 것은 그 창 때문이다
  A(await ev(() => !document.querySelector('.nmsc') && (DS.G.hold === 0 || !!document.querySelector('.ov.funov'))), 'a tap closes it and the fight goes on (or the pending funeral follows)');
  for (let i = 0; i < 6 && await ev(() => !!document.querySelector('.ov.funov')); i++) { await ev(() => { var b = document.querySelector('.ov.funov [data-close]'); if (b) b.click(); }); await sleep(700); }
  c = await st();
  const g1 = await ev(() => { var s = DS.G.save, P = s.lootP || s.prov || null; return { gold: s.gold, bag: Object.keys(s.gear).reduce(function (a, k) { return a + (s.gear[k] > 0 ? s.gear[k] : 0); }, 0), e: DS.nemLastDown ? { drops: DS.nemLastDown.drops.map(function (d) { return d.name + ':' + d.grade; }), merit: DS.nemLastDown.merit, gold: DS.nemLastDown.gold } : null }; });
  A(c.live.length === 0 && c.past.length === 1 && c.past[0].nm === b0.name && !c.past[0].gone && c.stats.down >= 1, 'it moves to the past list as avenged: ' + JSON.stringify(c.past[0]));
  A(g1.e && g1.e.drops.length === 1 && /:4$/.test(g1.e.drops[0]) && g1.bag === g0.bag + 1 && g1.gold > g0.gold && g1.e.merit > 0, 'reward: one unique-grade piece (' + g1.e.drops[0] + '), gold ' + g0.gold + ' → ' + g1.gold + ', house merit +' + g1.e.merit);
  const chron2 = await ev(() => { var s = DS.G.save; return (s.lin.log || []).slice(-6).map(function (e) { try { return DS.linEvText(s, e); } catch (x) { return ''; } }).join(' / '); });
  A(/원수를 갚았다/.test(chron2), 'chronicle: ' + chron2.slice(-80));
  await clear(() => !document.querySelector('.lcall, #lootcall, .cine') && !(DS.cineBusy && DS.cineBusy()), 6000);
  await calmAll();

  // ── 세로 화면: 같은 장면 다시 · 뒤를 이은 이의 복수 ──
  await page.setViewportSize({ width: 390, height: 844 }); await sleep(800);
  await ev(() => { if (DS.lootCallClear) DS.lootCallClear(); DS.ui.closeAll(); DS.nemScene(DS.nemLastDown); });
  on = await waitScene();
  A(on && on.hold, 'the scene can be shown again (portrait)');
  await sleep(1700); await fonts(); await shot('revenge'); A(await noScroll(), 'revenge scene: no horizontal scroll');
  const early = await ev(() => { DS.nemSceneSkip(); return !document.querySelector('.nmsc:not(.out)'); }); await sleep(400);
  A(early, 'DS.nemSceneSkip closes it');
  // 앞 맹주를 쓰러뜨린 숙적을 지금 맹주가 갚는다 (뒤를 이은 이)
  await ev(() => { var s = DS.G.save, S = s.nem, yr = DS.calNow(s).yr; S.live.push({ id: ++S.n, type: 'gobShaman', nm: '기다리는 고블린 주술사', L: 24, z: 'stone', z0: 'stone', y: Math.max(1, yr - 7), tm: 0, yg: yr, gy: 2, gw: 2, w: 1, tr: 'drain', at: 0, n: 0, fc: DS.FLAG[s.chars[s.hero].cls], v: [{ pid: 0, n: '선대 가람', k: 'hero', seat: s.hero, cls: s.chars[s.hero].cls, y: Math.max(1, yr - 7), at: '돌마루 고원' }, { pid: 0, n: '다온', k: 'head', seat: 99, cls: 'arc', y: Math.max(1, yr - 3), at: '바람재' }] }); DS.fixSave(s); DS.ui.closeAll(); DS.enterZone('haemil'); });
  await sleep(1000); await ev(() => { DS.ui.closeAll(); DS.enterZone('stone'); }); await sleep(1300); await L.skipStory(page, 3); await ev(() => DS.ui.closeAll());
  const h1 = await ev(() => { var X = DS.G.sim.nmF; return X ? { name: X.u.name, sk: X.u.skills.indexOf('e_drain') >= 0, L: X.u.L } : null; });
  A(h1 && /^맹주 잡이 /.test(h1.name) && h1.sk, 'a 숙적 that struck down a 맹주 is titled 「맹주 잡이」 and carries its extra skill ' + JSON.stringify(h1));
  await sleep(400);
  A((await ev(() => DS.nemForce('amb'))) === '', 'it ambushes (portrait)');
  await sleep(700); await shot('ambush');
  const bar = await ev(() => { var b = document.getElementById('boss'), r = b.getBoundingClientRect(); return { on: !b.hidden, w: Math.round(r.right), t: b.innerText.replace(/\s+/g, ' ') }; });
  A(bar.on && bar.w <= 390 && bar.t.indexOf('맹주 잡이') >= 0, 'portrait: the health bar fits (' + bar.t.slice(0, 40) + ')');
  await sleep(500);
  await ev(() => { DS.ui.closeAll(); DS.nemForce('down'); });
  on = await waitScene();
  if (!on) console.log('     debug ' + JSON.stringify(await ev(() => ({ q: DS.nemQ(), ov: (document.querySelector('#app .ov:not(.ghost)') || {}).className, ending: DS.G.ending, cine: DS.cineBusy && DS.cineBusy(), fb: !!document.querySelector('#fbcard'), live: DS.G.save.nem.live.length, last: DS.nemLastDown && DS.nemLastDown.name, nem: DS.G.sim.units.filter(function (u) { return u.nem != null; }).map(function (u) { return [u.name, u.dead, u.hp]; }) }))));
  A(on && on.blood && on.title === '뒤를 이은 이가 갚았다', 'the heir’s revenge is a special scene ' + JSON.stringify(on));
  await sleep(1700);
  const sc2 = await ev(() => { var el = document.querySelector('.nmsc'), e = DS.nemLastDown, r = el.querySelector('.nsi').getBoundingClientRect(); var e7 = Object.assign({}, e, { years: 7 }); return { cls: el.className, t: el.innerText.replace(/\s+/g, ' '), y7: DS.nemSceneText(e7).note, drops: e.drops.length, rel: e.av.rel, years: e.years, top: Math.round(r.top), bot: Math.round(r.bottom), H: window.innerHeight }; });
  A(/blood/.test(sc2.cls) && sc2.rel === 'heir' && sc2.drops === 2 && /앞 맹주의 빚은 내가 갚았다/.test(sc2.t) && /다온의 몫까지/.test(sc2.t) && /7년 만이다/.test(sc2.y7) && sc2.top >= 0 && sc2.bot <= sc2.H, 'heir scene: two pieces, the heir’s line, the years and the other victim (' + sc2.t.slice(0, 200) + ' | ' + sc2.y7 + ')');
  await fonts(); await shot('revenge_heir');
  await page.mouse.click(195, 420); await sleep(500);
  A(await ev(() => !document.querySelector('.nmsc')), 'tap closes the heir scene');
  await clear(() => !(DS.cineBusy && DS.cineBusy()), 4000); await calmAll();

  // ── 연출 설정: 끔 = 알림 글만 · 짧게 = 저절로 닫힌다 · 움직임 줄이기 ──
  await ev(() => { if (DS.lootCallClear) DS.lootCallClear(); DS.ui.closeAll(); DS.G.save.opt.cine = 'off'; DS.nemScene(DS.nemLastDown); }); await sleep(900);
  const off = await ev(() => ({ sc: !!document.querySelector('.nmsc'), toast: document.getElementById('toast').textContent, hold: DS.G.hold }));
  A(!off.sc && /갚았다/.test(off.toast) && off.hold === 0, '연출 「끔」: no scene, a toast line instead (' + off.toast.slice(0, 50) + ')');
  await ev(() => { DS.G.save.opt.cine = 'full'; DS.G.quiet = true; DS.nemScene(DS.nemLastDown); });
  on = null; for (let i = 0; i < 30 && !on; i++) { await sleep(100); on = await ev(() => DS.nemSceneOn()); }
  A(on && !on.hold, 'in automated runs (G.quiet) the scene never waits for a tap');
  await sleep(2300);
  A(await ev(() => !document.querySelector('.nmsc') && DS.G.hold === 0), 'G.quiet: it closes by itself within two seconds');
  await ev(() => { DS.G.quiet = false; DS.G.save.opt.cine = 'short'; DS.nemScene(DS.nemLastDown); });
  on = await waitScene();
  A(on && !on.hold && (await ev(() => !!document.querySelector('.nmsc.auto .nsbar'))), '연출 「짧게」: the scene does not wait');
  await sleep(4600);
  A(await ev(() => !document.querySelector('.nmsc') && DS.G.hold === 0), '「짧게」: it closes by itself');
  await ev(() => { var s = DS.G.save; s.opt.cine = 'full'; s.opt.calm = true; if (DS.applyCalm) DS.applyCalm(); DS.nemScene(DS.nemLastDown); });
  on = await waitScene();
  await sleep(300);
  const cm = await ev(() => { var el = document.querySelector('.nmsc'); return el ? { calm: /calm/.test(el.className), an: getComputedStyle(el.querySelector('.nsr')).animationName } : null; });
  A(cm && cm.calm && cm.an === 'none', '움직임 줄이기: the scene shows without motion');
  await fonts(); await shot('revenge_calm');
  await ev(() => { DS.nemSceneSkip(); var s = DS.G.save; s.opt.calm = false; if (DS.applyCalm) DS.applyCalm(); DS.G.quiet = true; }); await sleep(400);

  // ── 목록: 지난 숙적 · 넘치면 가장 오래된 것이 자취를 감춘다 ──
  const cap3 = await ev(() => { var G = DS.G, s = G.save, sim = G.sim, out = [];
    for (var i = 0; i < 4; i++) { var cm2 = sim.cmds().filter(function (q) { return !q.hero; })[0]; if (!cm2) break; out.push(DS.nemForce('born')); }
    return { why: out, cmds: sim.cmds().length }; });
  await clear(() => false, 2500);
  c = await st();
  console.log('     after more deaths: live ' + c.live.length + ', past ' + c.past.length + ' ' + JSON.stringify(cap3));
  A(c.live.length >= 1 && c.live.length <= 3, 'never more than three live 숙적 (' + c.live.length + ')');
  await ev(() => { var s = DS.G.save, S = s.nem, yr = DS.calNow(s).yr; while (S.live.length < 3) S.live.push({ id: ++S.n, type: 'orc', nm: (S.live.length < 2 ? '늦게 온' : '끈질긴') + ' 오크', L: 20, z: 'windy', z0: 'windy', y: yr, tm: 0, yg: yr, gy: 0, gw: 0, w: 0, tr: 'rage', at: 0, n: 0, v: [{ pid: 0, n: '한울', k: 'head', seat: 98, cls: 'cav', y: yr, at: '바람재' }] }); DS.fixSave(s); });
  const n3 = await ev(() => DS.G.save.nem.live.map(function (r) { return r.id; }));
  // 넷째: 빈 가문을 다시 채우고 들판에 들어서서 가주 하나가 또 쓰러진다 → 가장 오래된 숙적이 자취를 감춘다
  await ev(() => { var s = DS.G.save; DS.houseOpenN(s, 4); DS.charList(s).forEach(function (c2) { var b = c2.id === s.hero ? c2.ps : DS.bearer(s, c2); if (b) { b.L = 24; b.exp = 0; } }); DS.mercTidy(s); DS.pSync(s); DS.rebuildParty(); DS.ui.closeAll(); DS.enterZone('haemil'); });
  await sleep(1000); await ev(() => { DS.ui.closeAll(); DS.enterZone('windy'); }); await sleep(1300); await L.skipStory(page, 3); await ev(() => DS.ui.closeAll());
  const fade = await ev(() => { var G = DS.G, s = G.save, sim = G.sim, cm2 = sim.cmds().filter(function (q) { return !q.hero; })[0], first = s.nem.live[0].id, here = sim.nmF ? sim.nmF.R.id : 0; if (!cm2) return { skip: 1 }; var foe = sim.units.filter(function (u) { return !u.dead && u.side === 'enemy' && u.nem == null && u.role !== 'boss' && u.elite == null && !u.eliteCrew; })[0]; cm2.survX = false; cm2.surv = true; sim.kill(cm2, foe); return { first: first, here: here, n: s.nem.live.length, foe: foe.name }; });
  A(!fade.skip && fade.n === 3 && fade.here, 'with three live 숙적, one of them stands in 바람재 (' + JSON.stringify(fade) + ')');
  await clear(() => { var n = DS.G.save.nem; return n.past.some(function (q) { return q.gone; }); }, 8000);
  c = await st();
  A(c.live.length === 3 && c.past.some(q => q.gone) && c.live.every(r => r.id !== fade.first) && c.stats.fade >= 1, 'a fourth 숙적 pushes the oldest out: it is listed as gone, not avenged (' + c.live.map(r => r.name).join(', ') + ')');
  await clear(() => false, 3500);
  await ev(() => { DS.ui.closeAll(); DS.nemOpen(); }); await sleep(600);
  const ls2 = await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(); return { t: o.innerText.replace(/\s+/g, ' '), cards: o.querySelectorAll('.nmc').length, past: o.querySelectorAll('.nmp li').length, ok: o.querySelectorAll('.nmp li.ok').length }; });
  A(ls2.cards === 3 && ls2.past >= 3 && ls2.ok >= 2 && /지난 숙적/.test(ls2.t) && /갚았다/.test(ls2.t) && /뒤를 이은 이/.test(ls2.t) && /자취를 감췄다/.test(ls2.t), 'the list keeps past 숙적 and who avenged them (' + ls2.past + ' past, ' + ls2.cards + ' live)');
  await shot('list_full'); A(await noScroll(), 'full list: no horizontal scroll');
  await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(), sb = o.querySelector('.sb') || o; sb.scrollTop = sb.scrollHeight; }); await sleep(300); await shot('list_past');
  await ev(() => DS.ui.closeAll());

  // ── 해가 가면 자라고, 가까운 들판으로 옮긴다 ──
  const yr = await ev(() => { var s = JSON.parse(JSON.stringify(DS.G.save)); DS.fixSave(s); var R = s.nem.live[0], L0 = R.L, z0 = R.z0, seen = {}; R.L = Math.min(R.L, 14); var La = R.L; for (var i = 0; i < 12; i++) { DS.ageAdvance(s, DS.AGE.year); DS.nemSync(s); seen[R.z] = 1; } var near = (DS.ZONES[z0].exits || []).map(function (e) { return e.to; }).concat([z0]); return { up: R.L - La, zs: Object.keys(seen), ok: Object.keys(seen).every(function (k) { return near.indexOf(k) >= 0 && !DS.ZONES[k].town; }), cap: R.L <= DS.ZONES[R.z].L[1] + DS.NEM.over }; });
  A(yr.up >= 1 && yr.up <= 4 && yr.ok && yr.cap, 'over twelve years it grows a little (+' + yr.up + ', at most 4) and only roams fields next to where it was made (' + yr.zs.join(', ') + ')');

  // ── 저장 왕복 ──
  await ev(() => { DS.ui.closeAll(); DS.enterZone('haemil'); }); await sleep(900);
  const before = await st();
  await ev(() => DS.ui.persist()); await sleep(300);
  await page.reload(); await page.waitForSelector('#btnCont', { timeout: 30000 }); await page.click('#btnCont'); await sleep(1500); await L.skipStory(page, 5);
  await ev(() => { DS.G.quiet = true; });
  const after = await st();
  A(after.live.length === before.live.length && after.past.length === before.past.length && JSON.stringify(after.live.map(r => r.name)) === JSON.stringify(before.live.map(r => r.name)), 'the 숙적 survive a save and reload (' + after.live.map(r => r.name).join(', ') + ')');

  // ── 이름 있는 보스: 떠돌지 않는다. 갚을 빚으로 적히고, 그 보스를 쓰러뜨리면 갚는다 ──
  await ev(() => { var s = DS.G.save; DS.houseOpenN(s, 4); DS.charList(s).forEach(function (c2) { var b = c2.id === s.hero ? c2.ps : DS.bearer(s, c2); if (b) { b.L = 30; b.exp = 0; } }); DS.mercTidy(s); DS.pSync(s); DS.rebuildParty(); s.opt.cine = 'full'; DS.ui.closeAll(); DS.G.quiet = true; DS.startScenario(DS.scn(3)); });
  await sleep(1500); await L.skipStory(page, 6); await ev(() => DS.ui.closeAll());
  const bo = await ev(() => { var G = DS.G, sim = G.sim, boss = sim.units.filter(function (u) { return !u.dead && u.side === 'enemy' && u.role === 'boss'; })[0], cm2 = sim.cmds().filter(function (q) { return !q.hero; })[0]; if (!boss || !cm2) return { no: 1, boss: !!boss, cm: !!cm2 }; var n0 = boss.name, hp0 = boss.mhp; cm2.survX = false; cm2.surv = true; sim.kill(cm2, boss); return { name: boss.name, n0: n0, type: boss.type, same: boss.mhp === hp0, nmk: !!boss.nmk, dead: boss.dead }; });
  A(!bo.no && bo.name === bo.n0 && bo.same && !bo.nmk && !bo.dead, 'a named boss that strikes down a 가주 stays as it is (' + bo.name + ' — no new name, no stat change, does not leave)');
  await clear(() => { var n = DS.G.save.nem; return !!(n && n.bg.length); }, 8000);
  c = await st();
  A(c.bg.length === 1 && c.bg[0] === bo.type, 'the boss is written down as a debt to repay (' + c.bg[0] + ')');
  await clear(() => false, 2500);
  await ev(() => { DS.ui.closeAll(); DS.nemOpen(); }); await sleep(600);
  const ls3 = await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(); return o.innerText.replace(/\s+/g, ' '); });
  A(/갚을 빚/.test(ls3) && ls3.indexOf(bo.name) >= 0, 'the list shows the debt');
  await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(), h = o.querySelector('.nmc.bg'); if (h) h.scrollIntoView({ block: 'center' }); }); await sleep(300);
  await shot('list_debt'); await ev(() => DS.ui.closeAll());
  await ev(() => { var G = DS.G, sim = G.sim, boss = sim.units.filter(function (u) { return !u.dead && u.side === 'enemy' && u.role === 'boss'; })[0]; while (boss && boss.phase2) { sim.kill(boss, sim.cmds()[0]); boss = sim.units.filter(function (u) { return !u.dead && u.side === 'enemy' && u.role === 'boss'; })[0]; } if (boss) { boss._invT = 0; sim.kill(boss, sim.cmds()[0]); } });
  await clear(() => { var n = DS.G.save.nem; return !!(n && !n.bg.length && n.past.some(function (q) { return q.boss; })); }, 6000);
  c = await st();
  A(c.bg.length === 0 && c.past.some(q => q.boss === bo.type || q.boss) && c.stats.bdown >= 1, 'striking the boss down repays the debt');
  await ev(() => { DS.G.quiet = false; });
  on = null; for (let i = 0; i < 120 && !on; i++) { await ev(() => { if (DS.cineBusy && DS.cineBusy()) DS.cineSkip(); var o = document.querySelector('#app .ov:not(.ghost)'); if (o && !o.classList.contains('story')) { var b = o.querySelector('[data-close], .btn.gold'); if (b) b.click(); else DS.ui.closeAll(); } }); await L.skipStory(page, 3); await sleep(250); on = await ev(() => DS.nemSceneOn()); }
  A(on && on.title && /갚았다/.test(on.title), 'after the result windows the revenge scene for the boss plays (' + (on && on.title) + ')');
  await sleep(1700); await fonts(); await shot('revenge_boss');
  const hb = await ev(() => { var h0 = DS.G.hold, sp = !!document.querySelector('.nmsc .nsf.foe .spr, .nmsc .nsf.foe canvas, .nmsc .nsf.foe img'); DS.nemSceneSkip(); return { h0: h0, h1: DS.G.hold, sp: sp }; }); await sleep(400);
  A(hb.sp && hb.h1 === hb.h0 - 1 && (await ev(() => !document.querySelector('.nmsc'))), 'the boss is pictured, and closing the scene gives the game back (' + JSON.stringify(hb) + ')');
};
