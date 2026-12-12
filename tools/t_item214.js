// 2.14.0 시험: 들판의 소모품 아홉 · 부적 넷 · 들판 보스의 전설 · 자동 전투의 물건 쓰기 · 길잡이 깃발
//   H=844 OUT=<폴더> node tools/shot.js tools/t_item214.js
'use strict';
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  const NINE = ['camp', 'smoke', 'drum', 'hush', 'flag', 'salve', 'horn', 'ward', 'firepot'];
  const NEWLEG = ['sword.ashw', 'lance.claw', 'bow.scale', 'bow.hunt', 'wand.horn', 'staff.lost', 'fist.crack', 'fist.pack', 'heavy.watch', 'heavy.coal', 'light.wolf', 'light.road', 'robe.moss'];
  // ── 표: 물건 · 부적 · 글 ──
  const reg = await ev((NINE) => {
    var o = { miss: [], gone: [], sk: [], bad: [], cap: [], mg: {} }, k;
    NINE.forEach(function (k) { var it = DS.ITEMS[k]; if (!it || !it.field || !(it.max > 0) || !(it.price > 0)) o.miss.push(k); if (DS.GONE_ITEMS[k]) o.gone.push(k); });
    ['salve', 'horn', 'ward', 'firepot'].forEach(function (k) { var S = DS.SKILLS['i_' + k]; if (!S || !S.item || S.mp !== 0 || !S.eff || !S.eff.length) o.sk.push(k); });
    ['herb', 'mana', 'endo'].forEach(function (k) { if (DS.ITEMS[k].max) o.cap.push(k); });
    for (k in DS.ITEMS) if (/틱|위력|—|undefined|NaN/.test(DS.ITEMS[k].name + DS.ITEMS[k].desc)) o.bad.push(k);
    ['mg_bell', 'mg_pouch', 'mg_fang', 'mg_moss'].forEach(function (k) { var m = DS.MGEAR[k]; o.mg[k] = m && m.fx && DS.ITEMS[k] && DS.ITEMS[k].merc ? Object.keys(m.fx).join() : ''; });
    o.herb = DS.ITEMS.herb.desc; o.mana = DS.ITEMS.mana.desc;
    o.icons = NINE.filter(function (k) { return !DS.iconHtml('item', k); }).concat(Object.keys(o.mg).filter(function (k) { return !DS.iconHtml('item', k); }));
    o.svg = NINE.filter(function (k) { return DS.ICONS.indexOf('it_' + k) < 0; });
    return o;
  }, NINE);
  A(!reg.miss.length && !reg.gone.length, 'nine field items are registered with a price and a carry limit, and are no longer "gone" items ' + JSON.stringify([reg.miss, reg.gone]));
  A(!reg.sk.length, 'salve, horn, ward and firepot are plain item skills ' + reg.sk.join());
  A(!reg.cap.length, 'herb, mana and endo keep no carry cap');
  A(!reg.bad.length, 'no item text uses 틱, 위력 or a long dash ' + reg.bad.join());
  A(/쓰는 사람/.test(reg.herb) && /쓰는 사람/.test(reg.mana), 'herb and mana say they heal the one who uses them (' + reg.herb + ')');
  A(reg.mg.mg_bell === 'fightGauge' && reg.mg.mg_pouch === 'itemUp' && reg.mg.mg_fang === 'killGauge' && reg.mg.mg_moss === 'hpRegen', 'four new charms carry an effect ' + JSON.stringify(reg.mg));
  A(!reg.icons.length && !reg.svg.length, 'every new item has a pixel icon and an action bar icon ' + JSON.stringify([reg.icons, reg.svg]));
  // ── 전설 열셋 ──
  const lg = await ev((NEWLEG) => {
    var o = { miss: [], txt: [], word: [], field: 0, fb: {}, zone: [] }, dex = DS.legDex(DS.newSave('도감', 'inf'));
    NEWLEG.forEach(function (id) { var g = DS.gear(id); if (!g || g.grade !== 5 || !g.uniq) { o.miss.push(id); return; } var t = (g.special || []).join(' '); if (!t) o.txt.push(id); if (/undefined|NaN|위력|—|틱/.test(t + g.name)) o.txt.push(id); });
    ['fightGauge', 'killRally', 'itemUp', 'restGauge', 'seal'].forEach(function (k) { if (!DS.LEG_WORD[k] || DS.LEG_FX.indexOf(k) < 0) o.word.push(k); });
    dex.forEach(function (x) { if (x.kind === 'field') { o.field++; o.fb[x.zone] = x.id; } });
    ['dawn', 'stone', 'spire'].forEach(function (z) { o.zone.push(DS.legPool(z).length); });
    o.pool = DS.legPool('stone').indexOf('fist.crack') >= 0 && DS.legPool('spire').indexOf('fist.pack') >= 0 && DS.legPool('dawn').indexOf('light.road') >= 0;
    o.seal = DS.gear('lance.claw').fx.eng.seal; o.n = dex.length;
    // 들판 보스의 전설은 주사위(legRoll)에서 나오지 않는다
    var sv = DS.newSave('주사위', 'inf'), i, r, hit = 0, fbs = {}; Object.keys(DS.ZONES).forEach(function (z) { sv.visited[z] = 1; });
    dex.forEach(function (x) { if (x.kind === 'field') fbs[x.id] = 1; });
    for (i = 0; i < 600; i++) { r = DS.rollGear({ zone: i % 2 ? 'dawn' : 'ash', save: sv, L: 60, type: 'goblin', grade: 5 }, Math.random); if (r && fbs[r.split('~')[0].split('+')[0]]) hit++; }
    o.roll = hit; o.reach = DS.uniqFrom('fb_dawn') === 'light.wolf' && !DS.uniqFrom('fb_haemil');
    return o;
  }, NEWLEG);
  A(!lg.miss.length && !lg.txt.length, 'thirteen new legendaries build with clean text ' + JSON.stringify([lg.miss, lg.txt]));
  A(!lg.word.length, 'the new effect keys have a word and count as legendary effects ' + lg.word.join());
  A(lg.field === 10 && lg.fb.dawn === 'light.wolf' && lg.fb.isle === 'robe.moss', 'the codex lists ten field boss legendaries, one per field (' + lg.field + ' of ' + lg.n + ')');
  A(lg.pool && lg.seal && lg.roll === 0 && lg.reach, 'three come from a field\'s own pool, and field boss pieces never come from the common roll ' + JSON.stringify([lg.pool, lg.roll]));
  // ── 엔진: 겨누지 않는 물건 · 효과 · 자동 ──
  const eng = await ev(() => {
    var W = 24, H = 14, rows = [], y, o = {};
    for (y = 0; y < H; y++) rows.push(new Array(W + 1).join('.'));
    function ally(id, x, y, fx) { var ch = { cls: 'inf', L: 50, id: id }, t = DS.tierOfL(50); DS.stdGear(ch, t); var st = DS.charStats(ch), C = DS.CLASSES.inf; return { id: 'c' + id, side: 'ally', role: 'cmd', cls: 'inf', name: C.name, L: 50, tier: t, look: ['inf', t], hp: st.hp * 10, mhp: st.hp * 10, mp: 100, mmp: 100, atk: st.atk, mag: st.mag, def: st.def, res: st.res, spd: st.spd, mov: C.mov, rng: C.rng.slice(), atkKind: C.atkKind, skills: [], x: x, y: y, fx: fx || null }; }
    function foe(x, y, p) { var e = DS.enemySpec('goblin', 50, { x: x, y: y }), k; e.hp = e.mhp = e.mhp * 20; for (k in p || {}) e[k] = p[k]; return e; }
    function sim(units, mode, inv) { var s = new DS.Sim({ map: rows, units: units, seed: 11, inv: inv || {}, mode: mode || 'zone' }); s.units.forEach(function (u) { u.busy = 1e9; u.gauge = 100; if (!u.st || typeof u.st !== 'object') u.st = {}; }); s.drain(); s.rand = function () { return 0.5; }; return s; }
    var s, a, b, c, e;
    s = sim([ally(1, 5, 5), ally(2, 5, 6), foe(20, 12)], 'zone', { camp: 2 }); a = s.byId.c1; b = s.byId.c2; a.hp = 1; a.mp = 0; a.gauge = 0; b.gauge = 5;
    o.camp = [s.useItem(a, 'camp'), a.hp / a.mhp > 0.29, a.mp, a.gauge, b.gauge, s.inv.camp]; s.rouse(s.units[2]); o.campFight = [s.useItem(a, 'camp'), s.inv.camp];
    s = sim([ally(1, 5, 5)], 'scn', { camp: 1, smoke: 1, drum: 1 }); o.scn = [s.useItem(s.byId.c1, 'camp'), s.useItem(s.byId.c1, 'smoke'), s.useItem(s.byId.c1, 'drum'), s.inv.camp + s.inv.smoke + s.inv.drum];
    s = sim([ally(1, 5, 5), foe(7, 5), foe(8, 5)], 'zone', { smoke: 2 }); a = s.byId.c1; o.smokePeace = s.useItem(a, 'smoke'); s.rouse(s.units[1]); s.rouse(s.units[2]);
    o.smoke = [s.useItem(a, 'smoke'), s.units[1].aggro, s.combat, s.inv.smoke];
    s = sim([ally(1, 5, 5), foe(7, 5, { role: 'boss' })], 'zone', { smoke: 1 }); s.rouse(s.units[1]); o.smokeBoss = [s.useItem(s.byId.c1, 'smoke'), s.inv.smoke];
    s = sim([ally(1, 5, 5), foe(12, 5, { grp: 1 }), foe(13, 5, { grp: 1 }), foe(22, 13, { grp: 3 })], 'zone', { drum: 2 }); a = s.byId.c1;
    o.drum = [s.useItem(a, 'drum'), s.units[1].aggro, s.units[1].gk, s.units[3].aggro, s.inv.drum];
    s = sim([ally(1, 5, 5), foe(8, 5)], 'zone', { hush: 1 }); a = s.byId.c1; e = s.units[1]; e.busy = 0; o.hush = [s.useItem(a, 'hush'), s.hushT > s.t]; s.aiEnemy(e); o.hush.push(e.aggro); a.x = 6; s.aiEnemy(e); o.hush.push(e.aggro, s.hushT);
    s = sim([ally(1, 5, 5), ally(2, 5, 6), ally(3, 9, 9)], 'zone', { salve: 1 }); a = s.byId.c1; b = s.byId.c2; c = s.byId.c3; [a, b, c].forEach(function (u) { s.addStatus(u, 'poison', 10, 3); });
    o.salve = [s.cast(a, 'i_salve', a), !!a.st.poison, !!b.st.poison, !!c.st.poison, s.inv.salve];
    s = sim([ally(1, 5, 5), ally(2, 15, 10), foe(20, 12)], 'zone', { horn: 2 }); a = s.byId.c1; b = s.byId.c2; a.gauge = 50; b.gauge = 10; o.horn = [s.cast(a, 'i_horn', a), b.gauge, a.cd.i_horn, s.cast(a, 'i_horn', a)];
    s = sim([ally(1, 5, 5), ally(2, 5, 6)], 'zone', { ward: 1 }); o.ward = [s.cast(s.byId.c1, 'i_ward', s.byId.c2), JSON.stringify(s.byId.c2.buffs)];
    s = sim([ally(1, 5, 5), foe(8, 5), foe(8, 6), foe(12, 12)], 'zone', { firepot: 1 }); o.fire = [s.cast(s.byId.c1, 'i_firepot', { x: 8, y: 5 }), s.units[1].hp < s.units[1].mhp, !!s.units[2].st.burn, s.units[3].hp === s.units[3].mhp];
    // 효과 칸
    s = sim([ally(1, 5, 5, { itemUp: 0.5 }), ally(2, 5, 6)], 'zone', { herb: 2, mana: 2 }); a = s.byId.c1; b = s.byId.c2; a.hp = b.hp = 1; a.mp = b.mp = 0; s.useItem(a, 'herb', a); s.useItem(b, 'herb', b); s.useItem(a, 'mana', a); s.manaT = 0; s.useItem(b, 'mana', b);      // 3.2.0: 마나초는 부대가 함께 쉰다. 여기서는 효과 칸만 보려고 쉼을 푼다
    o.itemUp = [+(a.hp / a.mhp).toFixed(2), +(b.hp / b.mhp).toFixed(2), a.mp, b.mp, 100 - a.gauge, 100 - b.gauge];
    s = sim([ally(1, 5, 5, { fightGauge: 40 }), ally(2, 5, 7), foe(6, 5)], 'zone', {}); a = s.byId.c1; b = s.byId.c2; a.gauge = b.gauge = 0; s.rouse(s.units[2]); s.tick(0.05); o.fightGauge = [Math.round(a.gauge), Math.round(b.gauge)];
    s = sim([ally(1, 5, 5, { killRally: 12 }), ally(2, 5, 6), ally(3, 15, 12), foe(6, 5, { hp: 1 })], 'zone', {}); b = s.byId.c2; c = s.byId.c3; b.gauge = c.gauge = 0; s.rouse(s.units[3]); s.attack(s.byId.c1, s.units[3]); o.killRally = [b.gauge, c.gauge, s.units[3].dead];
    s = sim([ally(1, 5, 5, { restGauge: 2 }), ally(2, 5, 6)], 'zone', {}); a = s.byId.c1; b = s.byId.c2; a.gauge = b.gauge = 0; for (y = 0; y < 80; y++) { s.tick(0.05); s.units.forEach(function (u) { u.busy = 1e9; }); } o.restGauge = [a.gauge, b.gauge];
    // 자동 전투
    var sk = Object.keys(DS.SKILLS).filter(function (k) { return DS.SKILLS[k].mp > 10 && !DS.SKILLS[k].item; })[0];
    s = sim([ally(1, 5, 5), foe(7, 5)], 'zone', { mana: 2 }); a = s.byId.c1; a.skills = [sk]; s.rouse(s.units[1]); a.mp = 0; o.aMana = [s.aiItems(a, [s.units[1]]), a.mp, s.inv.mana]; a.mp = 90; o.aMana.push(s.aiItems(a, [s.units[1]]));
    s = sim([ally(1, 5, 5), foe(6, 5)], 'zone', { endo: 2 }); a = s.byId.c1; s.rouse(s.units[1]); a.gauge = 5; o.aEndo = [s.aiItems(a, [s.units[1]])]; a.hp = a.mhp * 0.4; o.aEndo.push(s.aiItems(a, [s.units[1]]), s.inv.endo); a.gauge = 5; o.aEndo.push(s.aiItems(a, [s.units[1]]));
    s = sim([ally(1, 5, 5), foe(6, 5)], 'zone', { salve: 1 }); a = s.byId.c1; s.rouse(s.units[1]); s.addStatus(a, 'poison', 10, 3); a.hp = a.mhp * 0.5; o.aSalve = [s.aiItems(a, [s.units[1]]), !!a.st.poison];
    s = sim([ally(1, 5, 5), foe(6, 5)], 'zone', { smoke: 1, herb: 1 }); a = s.byId.c1; s.rouse(s.units[1]); a.hp = a.mhp * 0.1; o.aSmoke = [s.aiItems(a, [s.units[1]])]; s.inv.herb = 0; o.aSmoke.push(s.aiItems(a, [s.units[1]]), s.combat);
    s = sim([ally(1, 5, 5), ally(2, 5, 6), foe(6, 5), foe(7, 5), foe(7, 6), foe(8, 5), foe(8, 6)], 'zone', { horn: 1 }); a = s.byId.c1; b = s.byId.c2; s.units.slice(2).forEach(function (q) { s.rouse(q); }); a.gauge = 30; b.gauge = 10; o.aHorn = [s.aiItems(a, s.units.slice(2, 5)), s.aiItems(a, s.units.slice(2)), b.gauge];
    s = sim([ally(1, 5, 5), ally(2, 5, 6), foe(20, 12)], 'zone', { camp: 2 }); a = s.byId.c1; b = s.byId.c2; a.gauge = 80; b.gauge = 70; a.hp = b.hp = 1; o.aCamp = [s.aiCamp(a)]; a.gauge = 10; b.gauge = 20; a.hp = a.mhp; b.hp = b.mhp; o.aCamp.push(s.aiCamp(a)); a.hp = Math.round(a.mhp * 0.3); o.aCamp.push(s.aiCamp(a), a.gauge, s.inv.camp);
    return o;
  });
  A(eng.camp[0] && eng.camp[1] && eng.camp[2] === 30 && eng.camp[3] === 100 && eng.camp[4] === 100 && eng.camp[5] === 1 && !eng.campFight[0] && eng.campFight[1] === 1, 'camp bundle: +30% HP and mana and a full gauge for all, only out of a fight ' + JSON.stringify([eng.camp, eng.campFight]));
  A(!eng.scn[0] && !eng.scn[1] && !eng.scn[2] && eng.scn[3] === 3, 'camp, smoke and drum are refused in a scenario and nothing is spent ' + JSON.stringify(eng.scn));
  A(!eng.smokePeace && eng.smoke[0] && !eng.smoke[1] && !eng.smoke[2] && eng.smoke[3] === 1 && !eng.smokeBoss[0] && eng.smokeBoss[1] === 1, 'smoke pouch ends a field fight, but not against a boss ' + JSON.stringify([eng.smoke, eng.smokeBoss]));
  A(eng.drum[0] && eng.drum[1] && eng.drum[2] > 1.29 && !eng.drum[3] && eng.drum[4] === 1, 'war drum calls packs within nine tiles and they pay 30% more gold ' + JSON.stringify(eng.drum));
  A(eng.hush[0] && eng.hush[1] && !eng.hush[2] && eng.hush[3] && eng.hush[4] === 0, 'quiet powder: enemies notice only from two tiles, and it ends when a fight starts ' + JSON.stringify(eng.hush));
  A(eng.salve[0] && !eng.salve[1] && !eng.salve[2] && eng.salve[3] && eng.salve[4] === 0, 'salve cleans the chosen tile and the tiles beside it ' + JSON.stringify(eng.salve));
  A(eng.horn[0] && eng.horn[1] === 45 && eng.horn[2] === 45 && !eng.horn[3], 'horn gives every ally +35 gauge, once per 45 seconds ' + JSON.stringify(eng.horn));
  A(eng.ward[0] && /def/.test(eng.ward[1]) && eng.fire.every(Boolean), 'stone charm buffs defence, fire pot burns a cross and spares what is far ' + JSON.stringify([eng.ward, eng.fire]));
  A(eng.itemUp[0] > eng.itemUp[1] + 0.15 && eng.itemUp[2] === 75 && eng.itemUp[3] === 50 && eng.itemUp[4] < eng.itemUp[5], 'itemUp: stronger herbs and mana for half the gauge ' + JSON.stringify(eng.itemUp));
  A(eng.fightGauge[0] >= 40 && eng.fightGauge[1] < 5, 'fightGauge: +40 gauge when a fight starts ' + JSON.stringify(eng.fightGauge));
  A(eng.killRally[0] === 12 && eng.killRally[1] === 0 && eng.killRally[2], 'killRally: a kill gives +12 gauge to allies within three tiles only ' + JSON.stringify(eng.killRally));
  A(eng.restGauge[0] > eng.restGauge[1] * 2, 'restGauge: resting refills the gauge faster ' + JSON.stringify(eng.restGauge.map(v => +v.toFixed(1))));
  A(eng.aMana[0] && eng.aMana[1] === 50 && eng.aMana[2] === 1 && !eng.aMana[3], 'auto: drinks mana only when a skill cannot be paid ' + JSON.stringify(eng.aMana));
  A(!eng.aEndo[0] && eng.aEndo[1] && eng.aEndo[2] === 1 && !eng.aEndo[3], 'auto: eats endo only when hurt or against a boss, and respects the shared rest ' + JSON.stringify(eng.aEndo));
  A(eng.aSalve[0] && !eng.aSalve[1] && !eng.aSmoke[0] && eng.aSmoke[1] && !eng.aSmoke[2], 'auto: salve when poisoned and hurt, smoke only as a last resort with no herb left ' + JSON.stringify([eng.aSalve, eng.aSmoke]));
  A(!eng.aHorn[0] && eng.aHorn[1] && eng.aHorn[2] === 45 && !eng.aCamp[0] && !eng.aCamp[1] && eng.aCamp[2] && eng.aCamp[3] === 100 && eng.aCamp[4] === 1, 'auto: horn only in a big fight with a low gauge, camp before the next pack only when both tired and hurt ' + JSON.stringify([eng.aHorn, eng.aCamp]));
  // ── 드랍: 들판마다 제 물건이 더 자주 ──
  const dr = await ev(() => {
    var n = { mire: 0, dawn: 0 }, base = 0, i, k, sv = DS.newSave('드랍', 'inf'), seed = 7;
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    ['mire', 'dawn'].forEach(function (z) { for (i = 0; i < 4000; i++) { sv.items = {}; k = DS.rollItem(sv, z, rnd, 1); k = k ? k.id : ''; if (k === 'smoke') n[z]++; if (z === 'dawn' && (k === 'herb' || k === 'mana' || k === 'endo')) base++; } });
    return { n: n, base: base, w: DS.DROP.fieldItem, k: DS.itemDropK('dawn') };
  });
  A(dr.n.mire > dr.n.dawn * 2 && dr.n.dawn > 0 && dr.base > 2000, 'the smoke pouch drops more often in its own field, and the base three stay the usual drop ' + JSON.stringify(dr));
  A(Math.abs(dr.base / 4000 * dr.k - 6 / 7.2) < 0.04, 'field items and new charms drop on top: herbs, mana and endo fall as often as before (share ' + (dr.base / 4000).toFixed(3) + ' × ' + dr.k.toFixed(3) + ')');
  // ── 화면 ──
  await L.newGame(page, { cls: 'inf', name: '물건' });
  await L.edit(page, function () { ['tele', 'combat', 'taunt', 'mdead', 'idle', 'stance', 'shade', 'trio'].forEach(function (k) { s.seen[k] = 1; }); s.opt.cine = 'off'; s.gold = 50000; s.items.camp = 2; s.items.mg_bell = 1; s.items.prot = 1; });
  const town = await ev(() => DS.G.save.town);
  // 가방: 물건 · 보호 부적도 보인다
  let bag = await ev(async () => { DS.openMenu('bag'); await new Promise(r => setTimeout(r, 400)); var t = document.querySelector('.ov .sheet').textContent; return { bell: /바람 방울/.test(t) || t.indexOf(DS.ITEMS.mg_bell.name) >= 0, prot: t.indexOf('강화 보호 부적') >= 0, camp: t.indexOf('모닥불 꾸러미') >= 0, use: !!document.querySelector('.ov [data-use="camp"]') }; });
  A(bag.bell && bag.prot && bag.camp && bag.use, 'the bag lists a charm, the forge talisman and the camp bundle (with a use button) ' + JSON.stringify(bag));
  await shot('bag');
  // 마을에서 모닥불: 못 쓴다 (까닭)
  const twUse = await ev(() => { var w = DS.useFieldItem('camp'); return { w: w, n: DS.G.save.items.camp }; });
  A(twUse.w && twUse.n === 2, 'the camp bundle is refused in town with a reason (' + twUse.w + ')');
  await ev(() => DS.ui.closeAll());
  // 잡화점: 이 마을이 파는 들판 물건
  const shop = await ev(async () => { DS.openShop('item'); await new Promise(r => setTimeout(r, 400)); var ks = Array.prototype.map.call(document.querySelectorAll('.ov [data-it][data-n="1"]'), function (b) { return b.dataset.it; }); var b = document.querySelector('.ov [data-it="flag"][data-n="1"]'); if (b) b.click(); return { ks: ks, flag: DS.G.save.items.flag || 0, gold: DS.G.save.gold }; });
  A(shop.ks.indexOf('herb') >= 0 && shop.ks.indexOf('camp') >= 0 && shop.ks.indexOf('flag') >= 0 && shop.ks.indexOf('salve') >= 0 && shop.ks.indexOf('mg_bell') < 0, 'the general store sells the field items of this town next to the base three ' + shop.ks.join());
  A(shop.flag === 1 && shop.gold === 50000 - 200, 'a guide flag costs a flat 200 gold (' + shop.gold + ')');
  await shot('shop');
  await ev(() => DS.ui.closeAll());
  // 들판: 한 가지면 그대로, 둘 이상이면 「물건」 단추 뒤의 판
  await L.edit(page, function () { s.items.flag = 0; });
  await ev(() => { DS.ui.closeAll(); DS.G.quiet = true; DS.enterZone('dawn'); });
  await sleep(1500); await L.skipStory(page, 3); await ev(() => DS.ui.closeAll());
  await ev(() => { var sim = DS.G.sim; sim.units.forEach(function (u) { if (u.side === 'enemy') { u.aggro = false; u.calmT = sim.t + 600; } }); });
  let bar = await ev(() => { var q = function (s) { return Array.prototype.map.call(document.querySelectorAll(s), function (b) { return b.dataset.it || 'more'; }); }; return { row: q('#acts .arow.it:not(.tray) .act.item'), off: !!document.querySelector('#acts .act[data-it="camp"].off') }; });
  A(bar.row.join() === 'herb,mana,endo,camp' && !bar.off, 'with one kind of field item it sits right on the bar ' + bar.row.join());
  await L.edit(page, function () { s.items.flag = 1; s.items.hush = 1; s.items.smoke = 1; s.items.firepot = 2; });
  await ev(() => DS.renderActs && DS.renderActs()); await sleep(300);
  bar = await ev(async () => {
    var q = function (s) { return Array.prototype.map.call(document.querySelectorAll(s), function (b) { return b.dataset.it || 'more'; }); }, o = { row: q('#acts .arow.it:not(.tray) .act.item') };
    var mb = document.querySelector('#acts .act.mbtn'); if (mb) mb.click(); await new Promise(r => setTimeout(r, 300));
    o.tray = q('#acts .arow.tray .act.item'); o.smokeOff = !!document.querySelector('#acts .tray .act[data-it="smoke"].off'); o.campOff = !!document.querySelector('#acts .tray .act[data-it="camp"].off');
    o.svg = !!document.querySelector('#acts .tray .act[data-it="flag"] svg.ic-it_flag');
    return o;
  });
  A(bar.row.join() === 'herb,mana,endo,more' && bar.tray.length === 5 && bar.tray.indexOf('firepot') >= 0, 'with several kinds a 「물건」 button opens a tray ' + JSON.stringify(bar));
  A(bar.smokeOff && !bar.campOff && bar.svg, 'what cannot be used now is dimmed (smoke at peace), and each has its own icon');
  await shot('tray');
  // 모닥불 (판에서): 게이지가 가득
  const camp = await ev(async () => { var sim = DS.G.sim, c = sim.byId[DS.G.sel] || sim.cmds()[0]; sim.cmds().forEach(function (u) { u.gauge = 3; u.hp = Math.max(1, Math.round(u.mhp * 0.5)); }); document.querySelector('#acts .tray .act[data-it="camp"]').click(); for (var i = 0; i < 30 && DS.G.save.items.camp === 2; i++) await new Promise(r => setTimeout(r, 100)); await new Promise(r => setTimeout(r, 200)); return { n: DS.G.save.items.camp, g: c.gauge, hp: c.hp / c.mhp }; });
  A(camp.n === 1 && camp.g >= 99 && camp.hp > 0.75, 'using the camp bundle from the tray fills the gauge and heals ' + JSON.stringify(camp));
  // 불단지 (판에서): 판이 닫히고 겨눈다
  const aim = await ev(async () => { document.querySelector('#acts .act.mbtn').click(); await new Promise(r => setTimeout(r, 250)); document.querySelector('#acts .tray .act[data-it="firepot"]').click(); await new Promise(r => setTimeout(r, 250)); var o = { aim: DS.G.aim ? DS.G.aim.id : '', tray: !!document.querySelector('#acts .tray'), box: null }; var b = document.querySelector('#acts .act.mbtn').getBoundingClientRect(), p = document.querySelector('#bPause').getBoundingClientRect(); o.box = [Math.round(b.width), Math.round(b.right), Math.round(p.left), Math.round(p.width)]; DS.G.aim = null; if (DS.G.view) DS.G.view.aim = null; return o; });
  A(aim.aim === 'i_firepot' && !aim.tray, 'picking the fire pot from the tray closes the tray and starts aiming ' + JSON.stringify(aim));
  A(aim.box[0] >= 40 && aim.box[1] <= aim.box[2] && aim.box[3] >= 38, 'the fourth slot fits beside the party buttons ' + JSON.stringify(aim.box));
  // 길잡이 깃발: 꽂고, 마을에 갔다가 지도에서 돌아온다
  const fl = await ev(() => { var sim = DS.G.sim, c = sim.byId[DS.G.sel] || sim.cmds()[0], x0 = c.x, y0 = c.y; DS.fieldTeleport(sim, Math.round(sim.w / 2), Math.round(sim.h / 2)); if (Math.abs(c.x - x0) + Math.abs(c.y - y0) < 10) return { ok: false, f: null, at: { x: c.x, y: c.y } }; var ok = DS.useCtl('flag'); return { ok: ok, f: DS.G.save.flag, at: { x: c.x, y: c.y }, from: { x: x0, y: y0 }, n: DS.G.save.items.flag }; });
  A(fl.ok && fl.f && fl.f.z === 'dawn' && fl.f.x === fl.at.x && fl.f.y === fl.at.y && fl.n === 0, 'planting the guide flag far from the entrance records this spot ' + JSON.stringify(fl.f) + ' entrance ' + JSON.stringify(fl.from));
  const keep = await ev(() => { var a = JSON.parse(JSON.stringify(DS.G.save)); a.flag = { z: 'nowhere', x: 1, y: 1 }; DS.fixSave(a); var b = JSON.parse(JSON.stringify(DS.G.save)); DS.fixSave(b); var c = JSON.parse(JSON.stringify(DS.G.save)); delete c.flag; DS.fixSave(c); return { bad: a.flag === undefined, good: !!b.flag, none: c.flag === undefined }; });
  A(keep.bad && keep.good && keep.none, 'the save guard keeps a good flag, drops a broken one, and old saves load without it ' + JSON.stringify(keep));
  await ev((t) => DS.enterZone(t), town); await sleep(900); await ev(() => DS.ui.closeAll());
  const back = await ev(async () => { var why = DS.warpTo('dawn'); await new Promise(r => setTimeout(r, 1200)); DS.ui.closeAll(); var sim = DS.G.sim, c = sim.cmds()[0]; return { why: why || '', z: DS.G.zone.id, x: c.x, y: c.y, f: DS.G.save.flag || null }; });
  A(back.z === 'dawn' && Math.abs(back.x - fl.at.x) + Math.abs(back.y - fl.at.y) <= 2 && !back.f, 'travelling to that field from the map lands on the flag, and the flag is used up ' + JSON.stringify(back) + ' flag ' + JSON.stringify(fl.at));
  // 부적: 가주에게 들리면 효과가 붙는다
  const ch = await ev(() => {
    var s = JSON.parse(JSON.stringify(DS.G.save)), m = DS.addMerc(s, 'm_sword', 1, s.hero); s.items.mg_bell = 1;
    var ok = DS.giveMercItem(s, m.id, 'mg_bell'), u = DS.mercSpec(s.chars[s.hero], m);
    var o = { ok: ok, fx: u.fx ? u.fx.fightGauge : 0, left: s.items.mg_bell || 0 }; DS.giveMercItem(s, m.id, null); o.back = s.items.mg_bell; return o;
  });
  A(ch.ok && ch.fx === 15 && ch.left === 0 && ch.back === 1, 'a charm goes through the existing item slot and gives its effect ' + JSON.stringify(ch));
  const ch2 = await ev(() => { var a = DS.fxMerge(null, DS.MGEAR.mg_pouch.fx), b = DS.fxMerge({ itemUp: 0.9 }, DS.MGEAR.mg_pouch.fx); return [a.itemUp, b.itemUp]; });
  A(ch2[0] === 0.25 && ch2[1] <= 1, 'charm effects merge with gear effects under the same caps ' + JSON.stringify(ch2));
  // 들판 보스: 제 전설을 떨어뜨린다 (처음 20%, 받은 뒤 4% — 여기서는 확률을 1 로 올려 본다)
  const fb = await ev(async () => {
    var own0 = DS.DROP.own.slice(), s = DS.G.save, sim = DS.G.sim, o = { own: own0 };
    sim.units.forEach(function (u) { if (u.side === 'enemy') { u.aggro = false; u.calmT = sim.t + 600; } });
    DS.DROP.own = [1, 1]; o.why = DS.fieldForce('boss', sim);
    var B = sim.fld && sim.fld.boss ? sim.fld.boss.u : null; o.boss = B ? B.name : '';
    var before = s.gear['light.wolf'] || 0, held = Object.keys(s.chars).some(function (k) { var c = s.chars[k]; return c && (c.w === 'light.wolf' || c.a === 'light.wolf'); });
    if (B) sim.kill(B, sim.cmds()[0]);
    await new Promise(r => setTimeout(r, 300));
    DS.DROP.own = own0;
    o.got = (s.gear['light.wolf'] || 0) - before; o.mark = s.lootGot && s.lootGot.fb_dawn; o.held = held;
    o.worn = Object.keys(s.chars).some(function (k) { var c = s.chars[k]; return c && c.a === 'light.wolf'; });
    return o;
  });
  A(fb.boss && (fb.got === 1 || fb.worn) && fb.mark === 1 && fb.own[0] === 0.2 && fb.own[1] === 0.04, 'the dawn field boss drops its own legendary (20% the first time, 4% after) ' + JSON.stringify(fb));
  await sleep(600); await ev(() => DS.ui.closeAll());
  const dex = await ev(() => { var x = DS.legDex(DS.G.save).filter(function (q) { return q.id === 'light.wolf'; })[0]; return x ? { kind: x.kind, found: !!x.found, zone: x.zone } : null; });
  A(dex && dex.kind === 'field' && dex.found, 'the codex marks it as found, from the field boss ' + JSON.stringify(dex));
  await shot('end');
};
