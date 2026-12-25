// 2.14.0 시험: 들판의 놀거리 — 볼거리(보물 상자 · 선대의 표석 · 쉼터) · 소굴 · 필드 보스의 터 · 원정 보너스 · 낮은 레벨 도전 보상 · 몬스터 도감 · 2번부터 현상 수배(옛 수배 옮기기)
//   · 다시 모인 무리 · 마을 출구 곁 레벨 · 다시 걸은 길의 판 수 · 게이지가 저장된다 · 사냥 수칙 · 들판 소탕
//   H=844 OUT=<폴더> PAGE=<dist/test.html> node tools/shot.js tools/t_play214.js
'use strict';
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  // ── 들판마다 볼거리가 선다 (지역의 pois 목록에 새 종류로) ──
  const fz = await ev(() => { var o = {}; Object.keys(DS.ZONES).forEach(function (id) { if (DS.ZONES[id].town) return; var z = DS.buildZone(id), c = {}, ok = true; z.pois.forEach(function (p) { c[p.t] = (c[p.t] || 0) + 1; if (p.k != null && !(DS.COST[DS.TILE_CH[z.rows[p.y][p.x]] || 'plain'][0] > 0)) ok = false; }); c.walk = ok; c.lairPack = z.spawns.filter(function (g) { return g.lair; }).length; o[id] = c; }); return o; });
  A(Object.keys(fz).length === 12 && Object.keys(fz).every(k => fz[k].chest >= 3 && fz[k].stele === 1 && fz[k].rest === 2 && fz[k].lair >= 2 && fz[k].lair === fz[k].lairPack && fz[k].den === 2 && fz[k].walk), 'every field has chests, a stele, two rests, lairs and two boss dens on walkable ground ' + JSON.stringify(fz.dawn) + ' ' + JSON.stringify(fz.ash));
  const cap = await ev(() => ['dawn'].map(function (id) { var z = DS.buildZone(id), Z = DS.ZONES[id], mid = Math.round((Z.L[0] + Z.L[1]) / 2), ex = z.pois.filter(function (p) { return p.t === 'exit' && DS.ZONES[p.to].town; })[0]; var near = z.spawns.filter(function (g) { return Math.abs(g.x - ex.x) + Math.abs(g.y - ex.y) < 20; }); return { n: near.length, max: Math.max.apply(null, near.map(function (g) { return g.L; })), mid: mid }; }));
  A(cap.every(c => c.n > 0 && c.max <= c.mid), 'packs beside a town exit are no longer the top level of the field ' + JSON.stringify(cap));
  await L.newGame(page, { cls: 'inf', name: '놀이' });
  await L.edit(page, function () { ['tele', 'combat', 'taunt', 'mdead', 'idle', 'stance', 'shade', 'trio'].forEach(function (k) { s.seen[k] = 1; }); s.opt.cine = 'off'; });
  const calmAll = () => ev(() => { DS.G.sim.units.forEach(function (u) { if (u.side === 'enemy') { u.aggro = false; u.calmT = 1e9; } }); DS.G.sim.combat = false; });
  const goTo = async (zone, kind, i) => { await ev(([zone, kind, i]) => { DS.ui.closeAll(); DS.G.quiet = true; var p = DS.buildZone(zone).pois.filter(function (q) { return q.t === kind; })[i || 0]; DS.enterZone(zone, null, { x: p.x, y: p.y }); }, [zone, kind, i]); await sleep(1300); await L.skipStory(page, 3); await ev(() => DS.ui.closeAll()); await calmAll(); await sleep(300); };
  const tapPoi = async (kind, i) => { await ev(() => { if (DS.lootCallClear) DS.lootCallClear(); }); await sleep(350); const at = await ev(([kind, i]) => { var G = DS.G, p = G.zone.pois.filter(function (q) { return q.t === kind; })[i || 0], me = G.sim.byId[G.sel], s = G.view.screenOf(p.x, p.y), r = document.getElementById('cv').getBoundingClientRect(); return { x: r.left + s.x, y: r.top + s.y, on: Math.abs(me.x - p.x) + Math.abs(me.y - p.y) <= 2 }; }, [kind, i]); await page.mouse.click(at.x, at.y); await sleep(1100); return at; };
  // ── 보물 상자: 한 번 열린다 (골드 + 무엇 하나) ──
  await goTo('dawn', 'chest', 0);
  const c0 = await ev(() => { var p = DS.G.zone.pois.filter(function (q) { return q.t === 'chest'; })[0]; return { label: p.label, gold: DS.G.save.gold, fp: p.fp }; });
  A(c0.label === '보물 상자' && c0.fp === 1, 'an unopened chest is labelled on the field ' + JSON.stringify(c0));
  await shot('chest');
  const tp = await tapPoi('chest', 0);
  const c1 = await ev(() => { var p = DS.G.zone.pois.filter(function (q) { return q.t === 'chest'; })[0], t = document.getElementById('toast'); return { on: !!p.done, label: p.label, gold: DS.G.save.gold, toast: t ? t.textContent : '', done: DS.fpDone(DS.G.save, 'dawn', p.k) }; });
  A(tp.on && c1.done && c1.on && c1.label === '' && c1.gold >= c0.gold + 105 && /상자를 열었다/.test(c1.toast), 'tapping the chest opens it once: gold ' + c0.gold + ' → ' + c1.gold + ' (' + c1.toast + ')');
  await tapPoi('chest', 0);
  const c2 = await ev(() => ({ gold: DS.G.save.gold, toast: document.getElementById('toast').textContent }));
  A(c2.gold === c1.gold && /이미 연/.test(c2.toast), 'a second tap gives nothing (' + c2.toast + ')');
  // ── 선대의 표석: 선대 단톡방의 세 줄 + 공훈 한 번 ──
  await goTo('dawn', 'stele', 0);
  await tapPoi('stele', 0);
  const st = await ev(() => { var o = document.querySelector('.ov'), t = o ? o.innerText : ''; return { story: /선대/.test(t), txt: t.slice(0, 60), done: DS.fpDone(DS.G.save, 'dawn', 's') }; });
  A(st.story && st.done, 'the stele speaks in the ancestors\' chat (' + st.txt.replace(/\n/g, ' ') + ')');
  await shot('stele');
  await L.skipStory(page, 6); await ev(() => DS.ui.closeAll());
  // ── 쉼터: HP · 마나 +30%, 게이지 가득, 방문마다 한 번 ──
  await goTo('dawn', 'rest', 0);
  await ev(() => { DS.G.sim.units.forEach(function (u) { if (u.side === 'ally') { u.hp = Math.max(1, Math.round(u.mhp * 0.4)); u.gauge = 5; } }); });
  await tapPoi('rest', 0);
  const rs = await ev(() => { var c = DS.G.sim.cmds()[0], p = DS.G.zone.pois.filter(function (q) { return q.t === 'rest'; })[0]; return { hp: c.hp / c.mhp, g: c.gauge, used: !!DS.G.sim.pl.rest[p.k], toast: document.getElementById('toast').textContent }; });
  A(rs.used && rs.g >= 99 && rs.hp > 0.68 && rs.hp < 0.75 && /쉬었다/.test(rs.toast), 'the rest spot heals 30% and fills the gauge (' + rs.hp.toFixed(2) + ', ' + rs.g + ')');
  await shot('rest');
  await tapPoi('rest', 0);
  A(/이미 썼다/.test(await ev(() => document.getElementById('toast').textContent)), 'one rest per visit');
  // ── 소굴: 우두머리 하나와 정예들, 첫 처치에 유니크 ──
  await goTo('dawn', 'lair', 0);
  const lr = await ev(() => { var G = DS.G, p = G.zone.pois.filter(function (q) { return q.t === 'lair'; })[0], us = G.sim.units.filter(function (u) { return u.grp === p.gid; }), g = G.sim.groups.filter(function (x) { return x.id === p.gid; })[0]; return { n: us.length, boss: us.filter(function (u) { return u.lair != null; }).map(function (u) { return u.name + '|' + u.title; }), crew: us.filter(function (u) { return u.eliteCrew === 'lair'; }).length, respawn: g.respawn, label: p.label }; });
  A(lr.boss.length === 1 && /소굴의 우두머리/.test(lr.boss[0]) && lr.crew === lr.n - 1 && lr.n >= 4 && lr.respawn === 600 && lr.label === '소굴', 'a lair holds one named leader and an elite crew ' + JSON.stringify(lr));
  await shot('lair');
  const lk = await ev(async () => { var G = DS.G, s = G.save, b = G.sim.units.filter(function (u) { return u.lair != null; })[0], g0 = s.gold, n0 = Object.keys(s.gear).length, gid = b.lair; G.sim.kill(b, G.sim.cmds()[0]); await new Promise(function (r) { setTimeout(r, 700); }); return { gold: s.gold - g0, gear: Object.keys(s.gear).length - n0, done: DS.fpDone(s, 'dawn', 'L' + gid) }; });
  A(lk.done && lk.gold >= 200 && lk.gear >= 1, 'the first lair kill of a generation pays gold and a unique ' + JSON.stringify(lk));
  await sleep(600); await ev(() => { if (DS.lootCallClear) DS.lootCallClear(); DS.ui.closeAll(); });
  // ── 원정 보너스: 무리 다섯마다 +4%, 마을에 들어서면 끝난다 ──
  await L.edit(page, function () { DS.charList(s).forEach(function (c) { c.L = 6; }); if (DS.pSync) DS.pSync(s); });
  await ev(() => { DS.ui.closeAll(); DS.enterZone('dawn'); }); await sleep(1200); await L.skipStory(page, 3); await ev(() => DS.ui.closeAll()); await calmAll();
  const xp = await ev(async () => { var G = DS.G, sim = G.sim, me = sim.cmds()[0], n = 0; sim.groups.forEach(function (g) { if (n >= 5 || g.lair || !g.alive || g.L < DS.partyL(G.save) - 8) return; sim.units.filter(function (u) { return u.grp === g.id; }).forEach(function (u) { sim.kill(u, me); }); n++; }); await new Promise(function (r) { setTimeout(r, 500); }); var g2 = sim.groups.filter(function (g) { return g.alive && !g.lair; })[0], u2 = sim.units.filter(function (u) { return u.grp === g2.id; })[0], base = Math.round((u2.gold || 0) * (u2.gk || 1)), ev0 = sim.ev.length; sim.kill(u2, me); var rw = sim.ev.slice(ev0).filter(function (e) { return e.t === 'reward'; })[0]; return { n: n, info: DS.xpInfo(G.save), base: base, got: rw && rw.gold, xb: rw && rw.xb, sweep: DS.sweepInfo(G.save, 'dawn') }; });
  A(xp.n === 5 && xp.info.pct === 4 && xp.xb === 0.04 && xp.got === Math.round(xp.base * 1.04) && xp.sweep.n >= 5, 'five packs out in the field: +4% gold and drops (' + xp.info.text + ', kill gold ' + xp.base + ' → ' + xp.got + ', ' + xp.sweep.text + ')');
  await ev(() => DS.enterZone('haemil')); await sleep(900); await ev(() => DS.ui.closeAll());
  A(await ev(() => !DS.G.save.xp && DS.xpBonus(DS.G.save) === 0), 'walking into a town ends the expedition bonus');
  // ── 다시 모인 무리: 120초 · 한 레벨 높다 ──
  await ev(() => { DS.enterZone('dawn'); }); await sleep(1200); await ev(() => DS.ui.closeAll()); await calmAll();
  const re = await ev(async () => { var sim = DS.G.sim, me = sim.cmds()[0], g = sim.groups.filter(function (x) { return x.alive && !x.lair && Math.abs(x.x - me.x) + Math.abs(x.y - me.y) > 14; })[0], L0 = g.L; sim.units.filter(function (u) { return u.grp === g.id; }).forEach(function (u) { sim.kill(u, me); }); var d0 = g.deadAt; g.deadAt = sim.t - 60; await new Promise(function (r) { setTimeout(r, 700); }); var early = g.alive; g.deadAt = sim.t - 121; await new Promise(function (r) { setTimeout(r, 900); }); var u = sim.units.filter(function (x) { return x.grp === g.id && !x.dead && x.L === g.L; })[0]; return { early: early, alive: g.alive, L0: L0, L: g.L, Lx: g.Lx, t: DS.RESPAWN.t, title: u && u.title }; });
  A(re.t === 120 && re.early === 0 && re.alive > 0 && re.L === re.L0 + 1 && re.L <= re.Lx && re.title === '다시 모인 무리', 'a wiped pack comes back after 120 s one level higher ' + JSON.stringify(re));
  // ── 게이지가 저장된다: 들판에서 끄고 다시 켜도 그대로 ──
  const gid = await ev(() => { var c = DS.G.sim.byId[DS.G.sel]; DS.G.sim.units.forEach(function (u) { if (u.side === 'enemy') { u.aggro = false; u.calmT = 1e9; } }); c.gauge = 17; DS.ui.persist(); return { id: c.id, saved: DS.G.save.gk && DS.G.save.gk[c.id] }; });
  A(gid.saved >= 17 && gid.saved < 25, 'the field gauge is written into the save (' + gid.saved + ')');
  await page.reload(); await page.waitForSelector('#btnCont', { timeout: 30000 }); await page.click('#btnCont'); await sleep(1500); await L.skipStory(page, 5); await ev(() => { DS.G.quiet = true; DS.ui.closeAll(); });
  const g2 = await ev((id) => { var c = DS.G.sim.byId[id]; return { g: c ? c.gauge : -1, zone: DS.G.zone.id }; }, gid.id);
  A(g2.zone === 'dawn' && g2.g >= 17 && g2.g < 60, /* 5.10.0: 1.5배속이라 기다리는 동안 더 찬다 */ 'after a reload in the field the gauge is where it was, not full (' + g2.g.toFixed(1) + ')');
  // ── 필드 보스는 제 터에서 기다린다 ──
  await calmAll();
  const fb = await ev(async () => { var G = DS.G, sim = G.sim, why = DS.fieldForce('boss'), B = sim.fld.boss; await new Promise(function (r) { setTimeout(r, 600); }); var me = sim.byId[G.sel]; return { why: why, far: !!(B && B.far), den: !!(B && B.den && B.den.t === 'den'), d: B ? Math.abs(B.u.x - me.x) + Math.abs(B.u.y - me.y) : -1, card: !!document.getElementById('fbcard'), ban: (document.getElementById('fban') || {}).textContent || '', label: B && B.den ? B.den.label : '', name: B ? B.u.name : '', hud: !document.getElementById('boss').hidden }; });
  A(fb.why === '' && fb.far && fb.den && fb.d > 11 && !fb.card && !fb.hud && /터/.test(fb.ban) && fb.label === fb.name, 'the field boss appears far away at its den and waits (no card yet) ' + JSON.stringify(fb));
  await shot('boss_far');
  const fb2 = await ev(async () => { var G = DS.G, sim = G.sim, B = sim.fld.boss; DS.fieldTeleport(sim, B.u.x + 7, B.u.y); for (var i = 0; i < 30 && !document.getElementById('fbcard'); i++) await new Promise(function (r) { setTimeout(r, 200); }); return { far: B.far, card: !!document.getElementById('fbcard') }; });
  A(!fb2.far && fb2.card, 'walking up to the den raises the fight or flee card ' + JSON.stringify(fb2));
  await shot('boss_card');
  await sleep(600); await ev(() => { var b = document.getElementById('fbRun'); if (b) b.click(); }); await sleep(900); await ev(() => DS.ui.closeAll());
  // ── 현상 수배는 2번부터 · 옛 정예 수배는 맞는 무리로 옮긴다 ──
  const b0 = await ev(() => DS.bountyList(DS.G.save).length);
  await L.edit(page, function () { s.cleared[1] = 1; s.cleared[2] = 1; s.visited.dawn = true; });
  const b1 = await ev(() => { var s = DS.G.save, l = DS.bountyList(s), el = s.bty.list.filter(function (b) { return b.k === 'elite'; })[0]; return { n: l.length, grade: el && el.r.grade, shard: DS.bountyShard(s).need }; });
  A(b0 === 0 && b1.n === 3 && b1.grade === 3 && b1.shard === 0, 'bounties open after scenario 2 (elite pays a plain unique and no shards before the crest) ' + JSON.stringify(b1));
  const mg = await ev(() => { var s = DS.G.save, z = DS.buildZone('dawn'); s.bty.list = s.bty.list.filter(function (b) { return b.k !== 'elite'; }); var old = { id: s.bty.seq++, k: 'elite', z: 'dawn', c: 0, L: 5, g: 'g3', gn: 3, t: 'demon', n: 1, x: 2, y: 2, name: '외눈 데몬', r: { gold: 500, grade: 3 } }; s.bty.list.push(old); var f = DS.fixSave(JSON.parse(JSON.stringify(s))); DS.bountyState(f); var b = f.bty.list.filter(function (x) { return x.id === old.id; })[0], sp = b && z.spawns.filter(function (g) { return g.id === b.g; })[0]; DS.bountyState(s); return { kept: !!b, fit: !!(sp && sp.x === b.x && sp.y === b.y && sp.list[0] === b.t && !sp.lair), name: b && b.name, gold: b && b.r.gold }; });
  A(mg.kept && mg.fit && await ev((n) => DS.LORE.bounty.titles.some(t => n.indexOf(t + ' ') === 0), mg.name) && !/데몬/.test(mg.name) && mg.gold === 500, 'a stale elite bounty is re-pointed at a real pack and keeps its reward (' + mg.name + ')');
  await ev(() => DS.openMenu('party')); await sleep(400);
  const bb = await ev(async () => { var b = document.querySelector('.ov [data-pfold="bty"]'); if (!b) return { btn: false }; var t = b.textContent; if (!/현상 수배/.test(document.querySelector('.ov').innerText)) b.click(); await new Promise(function (r) { setTimeout(r, 300); }); return { btn: true, t: t, board: /현상 수배/.test(document.querySelector('.ov').innerText), shard: /깃술 조각/.test(document.querySelector('.ov').innerText) }; });
  A(bb.btn && /수배/.test(bb.t) && bb.board && !bb.shard, 'the bounty board shows in the party tab ' + JSON.stringify(bb));
  await shot('bounty');
  // ── 설정: 사냥 수칙 · 몬스터 도감 ──
  await ev(() => { DS.ui.closeAll(); DS.openMenu('opt'); }); await sleep(400);
  const hr0 = await ev(() => { var b = document.querySelector('.ov [data-opt="hr"]'); return b ? b.textContent : null; });
  await ev(() => document.querySelector('.ov [data-opt="hr"]').click()); await sleep(300);
  const hr1 = await ev(() => ({ t: document.querySelector('.ov [data-opt="hr"]').textContent, v: DS.G.save.opt.hr }));
  A(hr0 === '끔' && hr1.t === '켬' && hr1.v === true, 'the hunting rule row toggles (off by default)');
  const hw = await ev(() => { var sim = DS.G.sim, c = sim.cmds()[0]; sim.units.forEach(function (u) { if (u.side === 'ally') u.hp = Math.max(1, Math.round(u.mhp * 0.3)); }); var a = DS.huntWait(sim, c); sim.units.forEach(function (u) { if (u.side === 'ally') { u.hp = u.mhp; u.gauge = 100; } }); var b = DS.huntWait(sim, c); DS.G.save.opt.hr = false; return [a, b, DS.huntWait(sim, c)]; });
  A(hw[0] === true && hw[1] === false && hw[2] === false, 'with the rule on auto-hunt rests when hurt and goes again when full ' + JSON.stringify(hw));
  await ev(() => { var s = DS.G.save; DS.dexHit(s, { type: 'slime', L: 2 }); for (var i = 0; i < 30; i++) DS.dexHit(s, { type: 'goblin', L: 3 }); DS.playQ.length = 0; });
  await ev(() => document.querySelector('.ov [data-mdex]').click()); await sleep(500);
  const dx = await ev(() => { var o = document.querySelectorAll('.ov'), sh = o[o.length - 1], cells = sh.querySelectorAll('[data-mdx]'), kinds = {}; Object.keys(DS.ZONES).forEach(function (z) { (DS.ZONES[z].mobs || []).forEach(function (k) { kinds[k] = 1; }); }); return { h: sh.dxTitle || sh.querySelector('header h3').textContent, cells: cells.length, kinds: Object.keys(kinds).length, on: sh.querySelectorAll('.dexc.on').length, met: DS.dexCount(DS.G.save).n, hd: sh.querySelector('.dexhd').textContent.slice(0, 12) }; });
  A(dx.h === '몬스터 도감' && dx.cells >= dx.kinds && dx.on >= 2 && dx.on === dx.met, 'the bestiary lists every field kind read from the data (' + dx.cells + ' cells, ' + dx.on + ' met)');
  await ev(() => { var b = document.querySelector('.ov [data-mdx="goblin"]'); if (b.getAttribute('aria-expanded') !== 'true') b.click(); }); await sleep(300);      // 5.17.0: 새로 적힌 칸은 이미 펼쳐져 있다 (dexslip.js)
  const dw = await ev(() => { var o = document.querySelectorAll('.ov'), sh = o[o.length - 1]; return sh.querySelector('.dexsel').innerText; });
  A(dw.includes(await ev(() => DS.ENEMIES.goblin.name)) && /약점: /.test(dw) && /3\d마리/.test(dw), 'thirty kills write the weak point (' + dw.replace(/\n/g, ' ') + ')');
  await shot('dex');
  const bad = await L.badText(page, '.ov:last-of-type'); A(!bad.length, 'no broken text in the bestiary ' + JSON.stringify(bad));
  A(await ev(() => { var o = document.querySelectorAll('.ov'); return !/—/.test(o[o.length - 1].innerText); }), 'no em-dash in the bestiary');
  await ev(() => DS.ui.closeAll());
  // 처음 잡은 종류: 골드와 한 줄
  const fk = await ev(() => { var s = DS.G.save, g0 = s.gold; DS.playQ.length = 0; var r = DS.dexHit(s, { type: 'demon', L: 6 }); return { gold: s.gold - g0, note: DS.playQ[0], n: r.n, nm: DS.ENEMIES.demon.name }; });
  A(fk.n === 1 && fk.gold === 60 && fk.note.indexOf('처음 잡았다: ' + fk.nm) === 0, 'a first kill pays 10 gold per level (' + fk.note + ')');
  // ── 낮은 레벨 도전 보상 ──
  const dr = await ev(() => { var s = DS.G.save, sc = DS.scn(6), d = DS.dareInfo(s, sc), g0 = s.gold; DS.dareRnd = function () { return 0; }; var out = DS.applyClear(s, sc); DS.dareRnd = null; return { gap: d && d.gap, text: d && d.text, base: DS.scnGold(sc), gold: out.gold, got: s.gold - g0, drop: out.dare && out.dare.drop && out.dare.drop.name, again: !!DS.applyClear(s, sc).dare }; });
  A(dr.gap >= 3 && dr.gold === Math.round(dr.base * (1 + Math.min(1.5, 0.1 * dr.gap))) && dr.got === dr.gold && dr.drop && !dr.again, 'winning under the recommended level pays more, once (' + dr.text + ' · ' + dr.base + ' → ' + dr.gold + ', ' + dr.drop + ')');
  // 입구 창에 한 줄로 미리 보인다 (다시 그려져도 한 줄)
  const gl = await ev(async () => { var s = DS.G.save, sc = [7, 8, 9, 10, 11, 12, 13, 14].map(DS.scn).filter(function (x) { return x && !s.cleared[x.id] && DS.dareInfo(s, x); })[0]; if (!sc) return null; DS.ui.closeAll(); DS.openGate(sc, null); await new Promise(function (r) { setTimeout(r, 300); }); var o = document.querySelectorAll('.ov'), ov = o[o.length - 1], el = ov.querySelector('.dareln'), sh = ov.querySelector('.sheet'); if (sh) sh.click(); await new Promise(function (r) { setTimeout(r, 200); }); return { t: el && el.textContent, want: DS.dareInfo(s, sc).text, n: ov.querySelectorAll('.dareln').length }; });
  A(gl && gl.t === gl.want && gl.n === 1 && /낮다/.test(gl.t) && !/—/.test(gl.t), 'the gate sheet shows the under-level reward line once (' + (gl && gl.t) + ')');
  await shot('gate_dare');
  await ev(() => DS.ui.closeAll());
  // ── 금빛 무리 ──
  const gp = await ev(async () => { var G = DS.G, sim = G.sim; if (!sim || sim.mode !== 'zone' || !sim.fld) return { mode: sim && sim.mode }; var g = DS.goldPack(sim, sim.fld); await new Promise(function (r) { setTimeout(r, 400); }); var tt = document.getElementById('toast').textContent; var me = sim.cmds()[0], ev0 = sim.ev.length; sim.kill(g.us[0], me); var rw = sim.ev.slice(ev0).filter(function (e) { return e.t === 'reward'; })[0]; g.until = sim.t; return { n: g.us.length, nm: g.us.map(function (m) { return m.name; }).join(', '), gp: rw && rw.gp, toast: tt, paused: !!G.paused, evn: sim.ev.length }; });
  A(gp.n >= 3 && /^금빛 /.test(gp.nm) && gp.gp === 1 && /금빛 무리다/.test(gp.toast), 'a golden pack shows up with a toast and pays more ' + JSON.stringify(gp));
  await sleep(1500);
  const ge = await ev(() => ({ gp: !!DS.G.sim.pl.gp, toast: document.getElementById('toast').textContent }));
  A(!ge.gp && /달아났다/.test(ge.toast), 'the golden pack runs away when its time is up (' + ge.toast + ')');
  // ── 들판 소탕: 25 · 50 · 100% ──
  const sw = await ev(() => { var s = JSON.parse(JSON.stringify(DS.G.save)), got = []; DS.buildZone('windy').spawns.forEach(function (g) { var r = DS.sweepHit(s, 'windy', g.id); if (r) got = got.concat(r.got); }); return { n: got.length, a: got.map(function (o) { return o.pct; }), gold: got[0] && got[0].gold, d2: !!(got[1] && got[1].drop), d3: !!(got[2] && got[2].drop), merit: got[2] && got[2].merit, info: DS.sweepInfo(s, 'windy'), again: DS.sweepHit(s, 'windy', 'g0').got.length }; });
  A(sw.n === 3 && sw.a.join() === '25,50,100' && sw.gold > 0 && sw.d2 && sw.d3 && sw.merit > 0 && sw.info.pct === 100 && sw.again === 0, 'sweeping a field pays at 25, 50 and 100% once ' + JSON.stringify(sw.info));
  // ── 다시 걸은 길: 가장 뒤 번호가 아니라 끝낸 판 수 ──
  const rn = await ev(() => { var s = JSON.parse(JSON.stringify(DS.G.save)); s.cleared = { 1: 1, 12: 1 }; var r = DS.lapseRestart(s); return { c: r.c, bc: s.runs.bc, best: s.runs.best }; });
  A(rn.c === 2 && rn.bc === 2 && rn.best === 12, 'a broken line remembers how many scenarios were finished, not the highest number ' + JSON.stringify(rn));
  await L.edit(page, function () { s.runs = { n: 1, best: 12, bc: 2, hist: [{ c: 2, top: 12, y: 3, tm: 100 }] }; });
  await ev(() => DS.openMenu('map')); await sleep(400);
  const mt = await ev(() => document.querySelector('.ov').innerText);
  A(/2판을 끝냈다/.test(mt) && !/12번까지/.test(mt), 'the map tab says two scenarios, not "as far as 12"');
  await ev(() => DS.ui.closeAll());
};
