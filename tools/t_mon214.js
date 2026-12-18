// 2.14.0 시험: 새 몬스터 열여섯 — 만들어지고 · 제 그림이 있고(빌린 옛 그림과 다르고) · 제 지역에 나오고 · 적의 생각으로 제 기술을 쓴다
//   잠자던 옛 기술 깨우기(보통 몬스터도 게이지를 모은다 · 몬스터 전용 쉬는 시간 mcd · 보스는 cd 그대로) · 시나리오 · 갱도 배치 · 전리품 계열 · 암흑기사는 말을 탄다
//   H=844 OUT=<폴더> node tools/shot.js tools/t_mon214.js
'use strict';
const path = require('path');
module.exports = async function (page, shot, L, X) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a);
  // ── 표: 열여섯 종 · 기술 · 설명 ──
  const T = await ev(() => {
    var D = DS, o = { n: D.MOBS214.length, old: D.NEW_MOBS.length, bad: [], info: [], tick: [] };
    D.MOBS214.forEach(function (k) {
      var e = D.ENEMIES[k], u = null; try { u = D.enemySpec(k, 30, { x: 1, y: 1, grp: 'g' }); } catch (x) { o.bad.push(k + ':' + x.message); }
      if (!e || !u || !(u.mhp > 0) || !(u.atk > 0 || u.mag > 0) || !u.name) o.bad.push(k);
      if (!e.info || e.info.length < 8 || /—|위력|틱/.test(e.info + e.name)) o.info.push(k);
      (e.skills || []).forEach(function (s) { var S = D.SKILLS[s]; if (!S) o.bad.push(k + ' skill ' + s); else if (S.tick > 40) o.tick.push(s + ' ' + S.tick); });
    });
    o.dead = ['b_sumSlime', 'b_sumHound'].filter(function (s) { return D.SKILLS[s]; });
    o.ice = D.ENEMIES.iceGolem.info;
    o.noInfo = Object.keys(D.ENEMIES).filter(function (k) { return !D.ENEMIES[k].info; });
    return o;
  });
  A(T.n === 16 && T.old === 12 && !T.bad.length, 'sixteen new kinds build from the table (and the old twelve stay their own list) ' + T.bad.join(' '));
  A(!T.info.length && !T.noInfo.length, 'every kind has a plain one-line note ' + T.info.concat(T.noInfo).join(' '));
  A(!T.tick.length, 'every new skill costs no more than a basic attack (gauge 40) ' + T.tick.join(', '));
  A(!T.dead.length && !/불/.test(T.ice), 'dead summon skills are gone and the ice golem note no longer claims a fire weakness (' + T.ice + ')');
  // ── 그림: 새 그림 표에 있고, 빌린 옛 그림과 한눈에 다르다 · 픽셀 그림 대신도 있다 ──
  const G = await ev(() => {
    var PX = { boar: 'wolf', gobRider: 'wolf', gust: 'ghost', rockOrc: 'orc', boneCaller: 'darkPriest', crab: 'scorpion', pirate: 'soldier', spring: 'ghost', sandMage: 'darkMage', leech: 'slime', mistFake: 'ghost', spireEye: 'imp', iceThorn: 'iceGolem', magma: 'slime', ashGiant: 'golem', emberSeer: 'darkPriest' };
    function px(name, pose) { var c = DS.artCanvas(name, '', { pose: pose || '' }); if (!c) return null; var d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; return { d: d, w: c.width }; }
    function diff(a, b) { if (!a || !b || a.w !== b.w) return 1; var n = 0, t = 0; for (var i = 0; i < a.d.length; i += 4) { var on = a.d[i + 3] > 40 || b.d[i + 3] > 40; if (!on) continue; t++; if (Math.abs(a.d[i] - b.d[i]) + Math.abs(a.d[i + 1] - b.d[i + 1]) + Math.abs(a.d[i + 2] - b.d[i + 2]) + Math.abs(a.d[i + 3] - b.d[i + 3]) > 60) n++; } return t ? n / t : 0; }
    var o = { none: [], same: [], pose: [], spr: [], min: 1 };
    DS.MOBS214.forEach(function (k) {
      var a = px(DS.ENEMIES[k].sprite), b = px(DS.ENEMIES[PX[k]].sprite);
      if (!a) { o.none.push(k); return; }
      var d = diff(a, b); o.min = Math.min(o.min, d); if (d < 0.35) o.same.push(k + ' ' + d.toFixed(2));
      if (diff(a, px(DS.ENEMIES[k].sprite, 'atk')) < 0.01) o.pose.push(k);
      if (!DS.SPR[k]) o.spr.push(k);
    });
    var dk = DS.artSpecOf('darkKnight', '', ''); o.dk = dk && dk.kind;
    return o;
  });
  A(!G.none.length && !G.same.length, 'each new kind has its own drawing, clearly unlike the old kind it stands in for (least different ' + Math.round(G.min * 100) + '%) ' + G.none.concat(G.same).join(' '));
  A(!G.pose.length && !G.spr.length, 'the drawings move when attacking and a pixel stand-in exists ' + G.pose.concat(G.spr).join(' '));
  A(G.dk === 'cav', 'the dark knight (cavalry) is drawn on a horse (' + G.dk + ')');
  // ── 지역 · 시나리오 · 갱도 ──
  const Z = await ev(() => {
    var D = DS, o = { zone: {}, missing: [], bothScn: [], unknown: [], scnOf: {}, desertLast: '' };
    Object.keys(D.ZONES).forEach(function (id) { var Zd = D.ZONES[id]; if (!Zd.mobs) return; var z = D.buildZone(id), c = {}; z.spawns.forEach(function (g) { g.list.forEach(function (m) { c[m] = (c[m] || 0) + 1; }); }); Zd.mobs.forEach(function (m) { if (!D.ENEMIES[m]) o.unknown.push(id + ':' + m); if (D.MOBS214.indexOf(m) >= 0) { o.zone[m] = (o.zone[m] || 0) + (c[m] || 0); if (!c[m]) o.missing.push(id + ':' + m); } }); });
    D.MOBS214.forEach(function (k) { if (!o.zone[k]) o.missing.push(k); });
    o.desertLast = D.ZONES.desert.mobs.slice(-2).join(',');
    D.SCENARIOS.forEach(function (s) { if (!s || !s.mobs) return; s.mobs.forEach(function (m) { if (!D.ENEMIES[m]) o.unknown.push('scn' + s.id + ':' + m); if (D.MOBS214.indexOf(m) >= 0) o.scnOf[m] = (o.scnOf[m] || []).concat([s.id]); }); if (s.mobs.indexOf('sandMage') >= 0 && s.mobs.indexOf('boneCaller') >= 0) o.bothScn.push(s.id); });
    o.s8 = D.scn(8).mobs.join(','); o.s2 = D.scn(2).mobs.join(',');
    o.pit = [7, 10, 13, 16, 19, 22, 25, 28, 31, 34, 37, 40, 43, 46, 49, 52, 55].map(function (f) { var p = D.pit(f); p.mobs.forEach(function (m) { if (!D.ENEMIES[m]) o.unknown.push('pit' + f + ':' + m); }); if (p.mobs.indexOf('sandMage') >= 0 && p.mobs.indexOf('boneCaller') >= 0) o.bothScn.push('pit' + f); return p.mobs[p.mobs.length - 1]; });
    return o;
  });
  A(!Z.missing.length && !Z.unknown.length, 'every new kind really shows up in the packs of its field ' + Object.keys(Z.zone).map(k => k + ' ' + Z.zone[k]).join(', ') + ' ' + Z.missing.concat(Z.unknown).join(' '));
  A(/sandMage|scorpion/.test(Z.desertLast.split(',')[1]) && /sandMage|scorpion/.test(Z.desertLast.split(',')[0]), 'the desert is led by desert kinds (' + Z.desertLast + ')');
  A(Object.keys(Z.scnOf).length === 16, 'every new kind also meets the player in a scenario ' + Object.keys(Z.scnOf).map(k => k + ':' + Z.scnOf[k].join('/')).join(' '));
  A(!Z.bothScn.length, 'the mirage mage and the bone caller never share a scenario or pit list ' + Z.bothScn.join(' '));
  A(/stormcaller/.test(Z.s8) && /pirate/.test(Z.s8) && /boar/.test(Z.s2) && /bigSlime/.test(Z.s2), 'a scenario can take two extra kinds (8: ' + Z.s8 + ' · 2: ' + Z.s2 + ')');
  A(Z.pit.length === 17 && new Set(Z.pit).size >= 10 && ['rockOrc', 'emberSeer', 'magma', 'mistFake', 'gust', 'sandMage'].every(k => Z.pit.indexOf(k) >= 0), '5.1.0: the pit is twelve caves now and the 2.14 kinds still live there, each in its own cave (' + Z.pit.join(' ') + ')');
  // ── 적의 생각으로 제 기술을 쓴다 (새 열여섯) ──
  const S = await ev(() => {
    var D = DS, out = {}, open = []; for (var y = 0; y < 14; y++) open.push('..............');
    function ally(x, y, o) { var u = { side: 'ally', role: 'cmd', name: '아군', L: 30, hp: 99999, mhp: 99999, mp: 50, mmp: 50, atk: 60, mag: 60, def: 30, res: 30, spd: 10, mv: 1, mt: 'foot', rng: [1, 1], atkKind: 'melee', dtype: 'phys', kind: 'inf', x: x, y: y, auto: true }; for (var k in o || {}) u[k] = o[k]; return u; }
    D.MOBS214.forEach(function (k) {
      var sim = new D.Sim({ map: open, seed: 13, mode: 'scn', inv: {}, mk: function (t, o) { return D.enemySpec(t, o.L || 30, o); } }), u = sim.add(D.enemySpec(k, 30, { x: 5, y: 5, grp: 'm' }));
      var fr = sim.add(D.enemySpec('goblin', 30, { x: 4, y: 4, grp: 'm' })); fr.hp = Math.round(fr.mhp * 0.5);
      var al = [sim.add(ally(6, 5, { heal: 1 })), sim.add(ally(8, 5, { rng: [2, 4], atkKind: 'arrow' }))];
      sim.units.forEach(function (x) { x.aggro = true; if (x !== u) x.busy = 1e9; }); sim.combat = true; sim.drain();
      var seen = {}, ev2 = {}, err = '';
      for (var q = 0; q < 700; q++) {
        if (k === 'sandMage') u.hp = Math.min(u.hp, Math.round(u.mhp * 0.6));
        try { sim.tick(0.05); } catch (x) { err = x.message; break; }
        sim.drain().forEach(function (e) { if ((e.t === 'skill' || e.t === 'cast') && e.id === u.id) seen[e.sk] = (seen[e.sk] || 0) + (e.t === 'cast' || !D.SKILLS[e.sk].cast ? 1 : 0); ev2[e.t] = (ev2[e.t] || 0) + 1; });
        if (u.dead) break; al.forEach(function (a) { a.hp = a.mhp; });
      }
      var sk = D.ENEMIES[k].skills || [];
      out[k] = { skills: sk.length, used: sk.filter(function (s) { return seen[s]; }).length, n: sk.map(function (s) { return seen[s] || 0; }), ev: ev2, err: err, owned: sim.units.filter(function (m) { return !m.dead && m.owner === u.id; }).length, st: al.map(function (a) { return Object.keys(a.st || {}).join('+'); }).join('|') };
      if (k === 'magma') { sim.kill(u, al[0]); out[k].split = sim.units.filter(function (m) { return !m.dead && m.type === 'boomer'; }).length; }
    });
    return out;
  });
  Object.keys(S).forEach(k => { const o = S[k]; A(o.used === o.skills && !o.err, 'new kind ' + k + ' uses ' + o.used + '/' + o.skills + ' skills by its own thinking (' + o.n.join(',') + ' times in 35 s) ' + o.err); });
  A(S.boar.ev.knock > 0 && S.gust.ev.knock > 0 && S.ashGiant.ev.knock > 0, 'the boar, the whirlwind and the ash giant push people away');
  A(S.pirate.ev.knock > 0 || S.pirate.ev.pull > 0, 'the harpoon pirate drags the far one in ' + JSON.stringify(S.pirate.ev));
  A(S.boneCaller.owned >= 1 && S.boneCaller.owned <= 2, 'the bone caller raises skeletons, never more than two at once (' + S.boneCaller.owned + ')');
  A(S.sandMage.ev.blink > 0, 'the mirage mage slips away when cornered');
  A(S.spring.ev.zone > 0 && S.spring.ev.heal > 0, 'the spring spirit lays a healing pool');
  A(S.mistFake.ev.taunt > 0, 'the mist phantom draws eyes to itself');
  A(S.iceThorn.ev.hazard > 0 && S.emberSeer.ev.hazard > 0, 'ice thorns and falling embers leave dangerous ground');
  A(S.magma.ev.auraFx > 0 && S.magma.split === 2, 'the magma lump burns those beside it and breaks into two fire imps (' + S.magma.split + ')');
  A(S.crab.ev.buff > 0, 'the spiny crab hides in its shell');
  // ── 잠자던 옛 기술: 보통 몬스터도 게이지를 모아 쓴다 · 그러나 드물게 (mcd) · 보스는 cd 그대로 ──
  const W = await ev(() => {
    var D = DS, open = []; for (var y = 0; y < 14; y++) open.push('..............');
    function ally(x, y, o) { var u = { side: 'ally', role: 'cmd', name: '아군', L: 30, hp: 99999, mhp: 99999, mp: 50, mmp: 50, atk: 60, mag: 60, def: 30, res: 30, spd: 10, mv: 1, mt: 'foot', rng: [1, 1], atkKind: 'melee', dtype: 'phys', kind: 'inf', x: x, y: y, auto: true }; for (var k in o || {}) u[k] = o[k]; return u; }
    function run(type, sk, secs, boss) {
      var sim = new D.Sim({ map: open, seed: 5, mode: 'scn', inv: {}, mk: function (t, o) { return D.enemySpec(t, o.L || 30, o); } }), u = sim.add(boss ? D.enemySpec(null, 30, { boss: type, x: 5, y: 5, grp: 'b' }) : D.enemySpec(type, 30, { x: 5, y: 5, grp: 'm' }));
      var fr = sim.add(D.enemySpec('goblin', 30, { x: 4, y: 5, grp: 'm' })); fr.hp = Math.round(fr.mhp * 0.4);
      var a = sim.add(ally(6, 5)), b = sim.add(ally(7, 5));
      sim.units.forEach(function (x) { x.aggro = true; if (x !== u) x.busy = 1e9; }); sim.combat = true; sim.drain();
      var n = 0, atk = 0, cdMax = 0;
      for (var q = 0; q < secs * 20; q++) { sim.tick(0.05); sim.drain().forEach(function (e) { if (e.id !== u.id) return; if (e.t === 'skill' && e.sk === sk) n++; if (e.t === 'atk') atk++; }); cdMax = Math.max(cdMax, u.cd[sk] || 0); a.hp = a.mhp; b.hp = b.mhp; fr.hp = Math.round(fr.mhp * 0.4); }
      return { n: n, atk: atk, cd: Math.round(cdMax * 10) / 10 };
    }
    var o = {};
    o.orc = run('orc', 'e_smash', 40); o.priest = run('darkPriest', 'e_heal', 40); o.mage = run('darkMage', 'e_fire', 40); o.cult = run('cultist', 'e_firewall', 40); o.mummy = run('mummy', 'e_poison', 40);
    o.boss = run('grok', 'e_smash', 40, true);
    D.BAL.mobCast = 0; o.orc0 = run('orc', 'e_smash', 40); o.mage0 = run('darkMage', 'e_fire', 40); delete D.BAL.mobCast;
    o.S = { smash: [D.SKILLS.e_smash.cd, D.SKILLS.e_smash.mcd], heal: [D.SKILLS.e_heal.cd, D.SKILLS.e_heal.mcd] };
    return o;
  });
  A(W.orc0.n <= 1 && W.mage0.n <= 1, 'before: an orc or a dark mage in reach almost never used its skill (' + W.orc0.n + ', ' + W.mage0.n + ' in 40 s)');
  ['orc', 'priest', 'mage', 'cult', 'mummy'].forEach(k => A(W[k].n >= 2 && W[k].n <= 4 && W[k].atk >= 3, 'now: ' + k + ' saves gauge and uses its skill a few times, not every cycle (' + W[k].n + ' skills, ' + W[k].atk + ' basic attacks in 40 s)'));
  A(W.orc.cd > W.S.smash[0] && W.orc.cd <= W.S.smash[1] && W.boss.cd <= W.S.smash[0] && W.boss.n > W.orc.n, 'the longer rest is for common monsters only: orc ' + W.orc.cd + 's, boss ' + W.boss.cd + 's (boss used it ' + W.boss.n + ' times)');
  // ── 전리품 계열 (작살 해적 → 창 · 가벼운 갑옷, 재 거인 → 무거운 갑옷) ──
  const F = await ev(() => {
    var r = 7; function rnd() { r = (r * 1103515245 + 12345) & 0x7fffffff; return r / 0x7fffffff; }
    function share(type, cats) { var n = 0, h = 0; for (var i = 0; i < 500; i++) { var g = DS.rollPlain({ L: 30, type: type }, rnd); if (!g) continue; n++; if (cats.indexOf(String(g).split('.')[0]) >= 0) h++; } return n ? h / n : 0; }
    return { pirate: share('pirate', ['lance', 'light']), base: share('slime', ['lance', 'light']), giant: share('ashGiant', ['heavy']), base2: share('slime', ['heavy']), cult: share('cultist', ['staff', 'robe']), base3: share('slime', ['staff', 'robe']) };
  });
  A(F.pirate > F.base + 0.2 && F.giant > F.base2 + 0.2 && F.cult > F.base3 + 0.2, 'new and 2.3.0 kinds drop gear of their own family (pirate ' + Math.round(F.pirate * 100) + '% vs ' + Math.round(F.base * 100) + '% · ash giant ' + Math.round(F.giant * 100) + '% vs ' + Math.round(F.base2 * 100) + '% · cultist ' + Math.round(F.cult * 100) + '% vs ' + Math.round(F.base3 * 100) + '%)');
  // ── 화면: 줄 세운 그림표 · 들판의 무리 ──
  await L.newGame(page, { cls: 'inf', name: '몬스터' });
  await L.edit(page, function () { ['tele', 'combat', 'taunt', 'mdead', 'idle', 'stance', 'shade', 'trio'].forEach(function (k) { s.seen[k] = 1; }); s.opt.cine = 'off'; });
  const sheet = await ev(() => { var U = DS.ui, h = '<div class="result" style="max-width:380px"><h2>새 몬스터 열여섯</h2><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;text-align:center;font-size:11px">'; DS.MOBS214.forEach(function (k) { h += '<div>' + U.sprTag(DS.ENEMIES[k].sprite, '', 3) + '<br>' + DS.ENEMIES[k].name + '</div>'; }); U.overlay(h + '</div></div>', 'modal'); return document.querySelectorAll('.ov canvas.px').length; });
  await L.sleep(500);
  A(sheet >= 16, 'the lineup sheet draws all sixteen (' + sheet + ' pictures)');
  await shot('lineup');
  await L.closeAll(page);
  for (const zk of [['coast', 'pirate'], ['mire', 'leech'], ['end', 'ashGiant']]) {
    await ev((z) => { DS.ui.closeAll(); DS.G.quiet = true; DS.enterZone(z); }, zk[0]);
    await L.sleep(1500); await L.skipStory(page, 3); await ev(() => DS.ui.closeAll());
    const f = await ev((k) => { var sim = DS.G.sim, u = sim.units.filter(function (x) { return !x.dead && x.side === 'enemy' && x.type === k; })[0]; if (!u) return null; sim.units.forEach(function (x) { if (x.side === 'enemy') { x.aggro = false; x.calmT = sim.t + 99; } }); DS.G.view.focus = u.id; return { n: u.name, x: u.x, y: u.y, kinds: sim.units.filter(function (x) { return x.side === 'enemy' && Math.abs(x.x - u.x) + Math.abs(x.y - u.y) <= 6; }).map(function (x) { return x.type; }) }; }, zk[1]);
    A(f && f.kinds.length >= 1, 'in the ' + zk[0] + ' field a pack with ' + (f ? f.n : zk[1]) + ' stands (' + (f ? f.kinds.join(',') : '') + ')');
    await L.sleep(1200); await shot('field_' + zk[0]);
  }
};
