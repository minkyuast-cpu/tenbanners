// 2.17.0 r2 「두 번째 길」 (r2.js): 길 고르기 · 걸음 차례 · 비틀기 · 숨은 무리 · 제 표시 · 보상과 기록
//   H=844 OUT=<폴더> node tools/shot.js tools/t_r2217.js
// 1대째를 끝내고 2대째를 연 판 — L.edit 가 본문을 저장 위에서 돌린다: s, DS
function GEN2() {
  var Y = DS.AGE.year, id;
  function tick(sec, yrs) { s.time = (s.time || 0) + sec; if (yrs) DS.ageAdvance(s, yrs * Y); }
  s.gold = 300000; s.opt.cine = 'off'; s.crest = 1;
  DS.houseOpenN(s, 6); DS.mercTidy(s); DS.pSync(s);
  for (id = 1; id <= DS.EG.last; id++) { tick(300, id % 5 ? 0 : 1); DS.applyClear(s, DS.scn(id)); }
  var h = s.chars[s.hero]; h.ls = DS.ageOf(s, h) + 60;
  tick(200); DS.standMark(s, 7); DS.standClose(s, { w: 6, r: 6, b: 2, last: '' });
  var st = DS.egStart(s);
  DS.egRunAuto(s, { heir: 'first', keep: 'light', hand: true, call: 'none' });
  if (s.lg) { if (s.lg.owe > 0) DS.lgAutoPick(s); s.lg.pend = []; s.lg.owe = 0; }
  (DS.bnEmpty(s) || []).forEach(function (cid) { DS.recruitHero(s, Math.random, { ch: s.chars[cid] || cid }); }); DS.mercTidy(s); DS.pSync(s);
  s.cineQ = []; s.news = []; s.fzWake = []; s.pmail = []; s.items = { herb: 4, mana: 2, endo: 1 };
  return { g: st && st.g, gen: s.eg.gen, on: s.eg.on, pass: !!s.eg.pass, r2: s.r2 };
}
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  const sw = () => ev(() => document.documentElement.scrollWidth);
  const toastOff = () => ev(() => { const t = document.querySelector('#toast'); if (t) t.classList.remove('on'); });
  await L.newGame(page, { cls: 'inf', name: '시험' });
  let c;
  // ── 0. 순수 함수: 걸음 차례 · 비틀기 표 · 저장 고치기 · 고르지 않으면 아는 길 그대로 ──
  c = await ev(() => {
    const R = DS.R2, ord = R.order, zoneOk = ord.every((id, i) => DS.scn(id).zone === DS.scn(i + 1).zone || (['coast', 'isle'].indexOf(DS.scn(id).zone) >= 0 && ['coast', 'isle'].indexOf(DS.scn(i + 1).zone) >= 0));
    const tws = Object.keys(R.tw).map(k => R.tw[k]), bad = tws.filter(k => !DS.r2Twist(k));
    const fx = DS.fixSave(Object.assign(JSON.parse(JSON.stringify(DS.G.save)), { r2: { ask: 9, g: 7, c: { 3: 1, 99: 1, x: 1 }, hist: [{ g: 2, n: 30, fin: 1 }, { g: 1 }, 'no', { g: 3, n: 999, fin: 0, y: -4 }] } }));
    const fx2 = DS.fixSave(Object.assign(JSON.parse(JSON.stringify(DS.G.save)), { r2: 'bad' })), fx3 = DS.fixSave(JSON.parse(JSON.stringify(DS.G.save)));
    return { N: DS.SCENARIOS.length, gate: DS.EG.last, gateBoss: DS.scn(DS.EG.last).boss, n: ord.length, uniq: new Set(ord).size, last: ord[ord.length - 1], moved: ord.filter((id, i) => id !== i + 1).length, zoneOk, tw: tws.length, bad, lines: Object.keys(DS.R2_TXT.scn).length,
      fx: fx.r2, fx2: fx2.r2, fx3: fx3.r2, offer: DS.r2Offer(DS.G.save), on: DS.r2On(DS.G.save), kinds: Array.from(new Set(tws)).sort().join() };
  });
  A(c.n === c.N && c.uniq === c.N && c.last === c.gate && c.gateBoss === 'herald' && c.moved >= 20 && c.zoneOk, 'order: a permutation of all ' + c.N + ' scenarios, the gate (' + c.gate + ') stays last, ' + c.moved + ' fights move, every step stays in its own region');
  A(c.tw === c.N && !c.bad.length && c.lines === c.N, 'every scenario has one valid twist (' + c.kinds + ') and one line of text');
  A(c.fx.ask === 0 && c.fx.g === 0 && Object.keys(c.fx.c).length === 0 && c.fx.hist.length === 2 && c.fx.hist[1].n === c.N && c.fx.hist[1].y === 0 && c.fx2 === undefined && c.fx3 === undefined, 'fixSave: junk in save.r2 is cleaned, a save without it stays without it — ' + JSON.stringify(c.fx));
  A(!c.offer && !c.on, 'generation 1 is never asked and never on the second road');
  // ── 1. 2대째를 연다: 물을 것이 생긴다. 고르지 않으면 판은 아는 길과 글자 그대로 같다 ──
  c = await L.edit(page, GEN2);
  A(c.g === 2 && c.gen === 2 && c.on === 1 && !c.pass && c.r2 && c.r2.ask === 2 && c.r2.g === 0, 'opening generation 2 leaves one pending question: ' + JSON.stringify(c.r2));
  c = await ev(() => {
    const s = DS.G.save, a = JSON.stringify(s), bare = JSON.parse(a); delete bare.r2;
    const same = [1, 4, 17, 25, 30, DS.EG.last].every(id => JSON.stringify(DS.egScn(id, 2, s)) === JSON.stringify(DS.egScn(id, 2, bare)));
    const key = u => [u.type, u.L, u.spd, u.x, u.y, u.grp, !!u.obj];      // 체력 · 공격은 판을 세울 때마다 조금씩 다르다 (아는 길도) — 틀만 견준다
    const b1 = DS.buildScenario(DS.egScn(4, 2, s), 3, 'inf'), b2 = DS.buildScenario(DS.egScn(4, 2, bare), 3, 'inf');
    const old = JSON.parse(a); delete old.r2; old.eg.c = { 1: 1, 2: 1 };      // 걷던 대 (옛 저장): 묻지 않는다
    return { offer: DS.r2Offer(s), on: DS.r2On(s), same, build: JSON.stringify(b1.units.map(key)) === JSON.stringify(b2.units.map(key)) && !b1.r2 && !(b1.waves || []).length, next: DS.nextScn(s).id, rec: DS.recL(DS.egScn(4, 2, s)), recBare: DS.recL(DS.egScn(4, 2, bare)), oldOffer: DS.r2Offer(DS.fixSave(old)), untouched: JSON.stringify(s.r2) === JSON.stringify(JSON.parse(a).r2) && JSON.stringify(s.eg) === JSON.stringify(JSON.parse(a).eg) };
  });
  A(c.offer && !c.on && c.same && c.build && c.next === 1 && c.rec === c.recBare && c.untouched, 'until the road is picked, scenarios, fights, order and recommended levels are exactly the known road');
  A(!c.oldOffer, 'a generation already in progress (old save) is not asked');
  // ── 2. 길을 고르는 창: 마을에 들어서면 한 번 뜬다 ──
  await L.closeAll(page);
  await ev(() => { DS.G.quiet = false; DS.ui.closeAll(); DS.enterZone(DS.G.save.town); });
  await page.waitForSelector('.ov.r2ov', { timeout: 15000 }); await sleep(500); await toastOff();
  c = await ev(() => { const o = document.querySelector('.ov.r2ov'), sh = o.querySelector('.sheet').getBoundingClientRect(); return { txt: o.innerText.replace(/\s+/g, ' '), btn: o.querySelectorAll('[data-r2]').length, close: !!o.querySelector('[data-close]'), fit: sh.bottom <= innerHeight + 1 && sh.right <= innerWidth + 1,
    over: [].some.call(o.querySelectorAll('.r2ask *'), e => e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).overflow !== 'visible') }; });
  A(/어느 길로 걷는가/.test(c.txt) && /거꾸로/.test(c.txt) && /비틀기/.test(c.txt) && /뒤에서 온다/.test(c.txt) && /12% 더 세다/.test(c.txt) && /2에서 10까지/.test(c.txt) && /아는 길보다 훨씬 어렵다/.test(c.txt) && /몇 배로/.test(c.txt) && /돌아오지 않는다/.test(c.txt) && /가문 공훈 \+300/.test(c.txt), 'choice sheet says what differs, that it is harder, that deaths are real and what the reward is: ' + c.txt.slice(0, 220));
  A(c.btn === 2 && !c.close && c.fit && !c.over && (await sw()) <= 390, 'choice sheet: two buttons, no close button, fits the portrait screen');
  await shot('choice');
  await page.setViewportSize({ width: 844, height: 390 }); await sleep(500);
  c = await ev(() => { const sh = document.querySelector('.ov.r2ov .sheet').getBoundingClientRect(), b = document.querySelector('.ov.r2ov [data-r2="go"]').getBoundingClientRect(); return { fit: sh.bottom <= innerHeight + 1 && sh.top >= -1 && b.bottom <= innerHeight + 1, w: document.documentElement.scrollWidth }; });
  A(c.fit && c.w <= 844, 'choice sheet fits the landscape screen with both buttons visible');
  await shot('choice_land');
  await page.setViewportSize({ width: 390, height: 844 }); await sleep(400);
  await page.click('.ov.r2ov [data-r2="go"]'); await sleep(300);
  c = await ev(() => ({ open: !!document.querySelector('.ov.r2ov'), on: DS.r2On(DS.G.save), t: document.querySelector('.ov.r2ov [data-r2="go"]').textContent }));
  A(c.open && !c.on && /확인/.test(c.t), 'the second road needs a second tap: ' + c.t);
  await page.click('.ov.r2ov [data-r2="go"]'); await sleep(500);
  c = await ev(() => ({ open: !!document.querySelector('.ov.r2ov'), on: DS.r2On(DS.G.save), offer: DS.r2Offer(DS.G.save), r2: DS.G.save.r2, next: DS.nextScn(DS.G.save) }));
  A(!c.open && c.on && !c.offer && c.r2.g === 2 && c.r2.ask === 0, 'picked: generation 2 walks the second road and is not asked again');
  A(c.next.id === 2 && c.next.L === 2 && c.next.r2.p === 1 && c.next.r2.tw === 'fast', 'first step is scenario 2 at the level of step 1 (enemy level ' + c.next.L + ', twist ' + c.next.r2.tw + ')');
  await ev(() => { DS.G.quiet = true; });
  // ── 3. 판: 레벨 · 권장 · 비틀기 · 숨은 무리 ──
  c = await ev(() => {
    const s = DS.G.save, bare = JSON.parse(JSON.stringify(s)); delete bare.r2;
    const sc = id => DS.egScn(id, 2, s), kn = id => DS.egScn(id, 2, bare), out = {};
    const B = id => DS.buildScenario(sc(id), 3, 'inf'), K = id => DS.buildScenario(kn(id), 3, 'inf');
    const sum = (r, f) => r.units.filter(u => u.side === 'enemy').concat([].concat.apply([], (r.waves || []).map(w => w.units))).reduce((n, u) => n + f(u), 0), cnt = r => r.units.filter(u => u.side === 'enemy').length + (r.waves || []).reduce((n, w) => n + w.units.length, 0);
    out.lv = [2, 1, 20, 18, 26, 21, 30, DS.EG.last].map(id => [id, sc(id).L, DS.scn(DS.r2SlotOf(id)).L, sc(id).tier, DS.scn(DS.r2SlotOf(id)).tier]);
    out.rec = [1, 2, 4, 20, 25].map(id => [id, DS.recL(sc(id)), DS.recOfL(sc(id).L), DS.recHalf(sc(id)) - DS.halfOfL(sc(id).L)]);
    const f2 = B(2), k2 = K(2); out.fast = f2.units.filter(u => u.role === 'boss')[0].spd / DS.enemySpec(null, 3, { boss: sc(2).boss }).spd;
    out.rear2 = (f2.waves || []).filter(w => w.r2 === 'rear').map(w => [w.t, w.units.length, w.units.every(u => u.y >= 18)])[0]; out.g0 = f2.units.filter(u => u.grp === 'g0').length; out.k2waves = (k2.waves || []).length;
    const r3 = B(3), k3 = K(3), bossAtk = r => r.units.filter(u => u.role === 'boss')[0].atk; out.rage = bossAtk(r3) / (bossAtk(DS.buildScenario(Object.assign({}, sc(3), { r2: Object.assign({}, sc(3).r2, { tw: 'noitem' }) }), 3, 'inf')));
    const r1 = B(1), n1 = DS.buildScenario(Object.assign({}, sc(1), { r2: Object.assign({}, sc(1).r2, { tw: 'noitem' }) }), 3, 'inf'); out.thick = [cnt(r1), cnt(n1)];
    const r17 = B(17), k17 = DS.buildScenario(Object.assign({}, sc(17), { r2: Object.assign({}, sc(17).r2, { tw: 'noitem' }) }), 3, 'inf'); out.def = [cnt(r17), cnt(k17), (r17.waves || []).length, r17.objective];
    const r12 = B(12); out.twin = r12.units.filter(u => u.role === 'boss').map(u => [u.type, !!u.obj, u.mhp]);
    const r24 = B(24); out.hero = (r24.waves || []).filter(w => w.r2 === 'hero').map(w => [w.t, w.units.length, w.units[0].name, w.units[0].mhp, r24.units.filter(u => u.role === 'boss')[0].mhp])[0];
    const gate = DS.EG.last, r30 = B(gate); out.r30 = [(r30.waves || []).filter(w => w.r2).length, sc(gate).r2.rear];      // 5.56.1: 마지막 싸움(어스름의 문)은 32번
    out.harder = [6, 9, 12, 19, 28].map(id => { const a = B(id), b = K(id); return [id, sum(a, u => u.mhp) / sum(b, u => u.mhp)]; });
    out.intro = sc(4).intro.slice(-1)[0]; out.gate = DS.egGate({ t: 'gate', ids: [5, 6, 7] }, s).id; out.walk = DS.r2Walk(s, 2);
    return out;
  });
  A(c.lv.every(r => r[1] === r[2] && r[3] === r[4]), 'enemy level and tier come from the step, not the scenario: ' + c.lv.map(r => r[0] + '→L' + r[1]).join(' '));
  A(c.rec.every(r => r[1] >= r[2] + 2 && r[3] >= 2) && c.rec[2][1] === c.rec[2][2] + 6, 'recommended and half levels are raised with the road (label follows the real difficulty): ' + c.rec.map(r => r[0] + ':' + r[2] + '→' + r[1]).join(' '));
  A(Math.abs(c.fast - 1.2) < 0.01 && Math.abs(c.rage - 1.25) < 0.02 && c.thick[0] > c.thick[1] && c.def[0] > c.def[1] && c.def[3] === 'all', 'twists change the fight: fast ×' + c.fast.toFixed(2) + ', rage ×' + c.rage.toFixed(2) + ', thick ' + c.thick[1] + '→' + c.thick[0] + ' foes, defence ' + c.def[1] + '→' + c.def[0]);
  A(c.rear2 && c.rear2[0] === 20 && c.rear2[1] >= 2 && c.rear2[2] && c.g0 === 0 && c.k2waves === 0, 'the first roadside pack is hidden and comes from behind after ' + (c.rear2 && c.rear2[0]) + 's (' + (c.rear2 && c.rear2[1]) + ' foes)');
  A(c.twin.length === 2 && c.twin[0][1] && !c.twin[1][1] && c.twin[1][0] === 'shara' && c.twin[1][2] < c.twin[0][2], 'two bosses: the second one (' + c.twin[1][0] + ') is weaker and is not the objective');
  A(c.hero && c.hero[0] === 26 && c.hero[1] === 1 && /이름 잃은/.test(c.hero[2]) && c.hero[3] < c.hero[4] * 1.5, 'nameless hero arrives alone after ' + c.hero[0] + 's: ' + c.hero[2] + ' hp ' + c.hero[3] + ' (boss ' + c.hero[4] + ')');
  A(c.r30[0] === 0 && !c.r30[1], 'the last fight keeps its own script (no hidden pack)');
  A(c.harder.every(r => r[1] >= 1.05), 'fights that keep their step are stronger than on the known road (all foes, hidden pack included): ' + c.harder.map(r => r[0] + ' ×' + r[1].toFixed(2)).join(' '));
  A(c.intro.includes(await ev(() => DS.R2_TXT.scn[4])) && c.gate === 7 && c.walk && c.walk.cur === 1 && c.walk.n === 0, 'one new line per scenario (「' + c.intro + '」), a shared gate serves the earliest step first (7)');
  // ── 4. 지도 탭 · 입구 창 ──
  await ev(() => { DS.ui.closeAll(); DS.enterZone(DS.G.save.town); }); await sleep(500); await L.closeAll(page);
  await ev(() => { DS.ui.closeAll(); DS.openMenu('map'); }); await sleep(800);
  c = await ev(() => { const rows = [].slice.call(document.querySelectorAll('.msl[data-scn]')); const e = document.querySelector('#hjscn'); if (e) e.scrollIntoView({ block: 'start' }); return { ids: rows.slice(0, 6).map(b => +b.dataset.scn), tag: rows[0] ? rows[0].innerText.replace(/\s+/g, ' ') : '', tags: document.querySelectorAll('.msl .mt.r2t').length }; });
  A(c.ids.join() === '2,1,4,3,7,6' && /빠른 적/.test(c.tag) && c.tags >= 10 && (await sw()) <= 390, 'map tab lists the fights in walking order with their twists: ' + c.ids.join(',') + ' | ' + c.tag.slice(0, 80));
  await sleep(300); await toastOff(); await shot('map_rows');
  await ev(() => { DS.ui.closeAll(); const s = DS.G.save; DS.openGate(DS.egScn(4, 2, s), null); }); await sleep(600);
  c = await ev(() => { const sh = [].slice.call(document.querySelectorAll('.ov .sheet')).pop(), g = sh.querySelector('.r2gate'); return { band: g ? g.innerText.replace(/\s+/g, ' ') : '', facts: sh.querySelector('.facts').innerText.replace(/\s+/g, ' '), fit: g && g.getBoundingClientRect().right <= innerWidth + 1, go: sh.querySelector('#goScn').textContent }; });
  A(/3번째 걸음/.test(c.band) && /빈 가방/.test(c.band) && /쓸 수 없다/.test(c.band) && /뒤에서 온다/.test(c.band) && c.fit && (await sw()) <= 390, 'gate window carries the road band: ' + c.band);
  A(/권장 1단 Lv7/.test(c.facts) && /적 1단 Lv8/.test(c.facts) && /위험/.test(c.go), 'gate window: recommended level and the warning match the road (' + c.facts.slice(0, 60) + ' · 「' + c.go + '」)');
  await shot('gate');
  // 몸판이 다시 그려져도 띠는 남는다 (출전을 바꾸었을 때)
  c = await ev(() => { const sh = [].slice.call(document.querySelectorAll('.ov .sheet')).pop(), gb = sh.querySelector('.sb.gate'); gb.innerHTML = gb.innerHTML; return !!sh.querySelector('.r2gate'); });
  A(c, 'the band survives a redraw of the gate body');
  // ── 5. 싸움: 띠 · 빈 가방 · 잠든 필살기 · 뒤에서 오는 무리 ──
  await ev(() => { DS.ui.closeAll(); const s = DS.G.save; DS.charList(s).forEach(ch => { const b = ch.id === s.hero ? ch.ps : DS.bearer(s, ch); if (b) { b.L = 60; b.exp = 0; } }); DS.mercTidy(s); DS.pSync(s); DS.rebuildParty(); s.seen['gen2_4'] = 1; s.seen['gen2_5'] = 1; s.seen['gen2_2'] = 1; DS.startScenario(DS.egScn(4, 2, s)); });
  await sleep(3200); await toastOff();
  c = await ev(() => { const sim = DS.G.sim, s = DS.G.save, h = document.querySelector('#r2Hud'), q = document.querySelector('#quest'), hr = h && h.getBoundingClientRect(), qr = q && q.getBoundingClientRect(), row = document.querySelector('.act.item.herb'), sh = document.querySelector('.act.item.shade'), m = document.querySelector('#msn'), mr = m && !m.hidden ? m.getBoundingClientRect() : null;
    if (row) row.click();
    return { hud: h ? h.innerText.replace(/\s+/g, ' ') : '', under: !!(hr && qr && hr.top >= qr.bottom - 1 && hr.right <= innerWidth), inv: JSON.stringify(sim.inv), items: JSON.stringify(s.items), dim: row ? +getComputedStyle(row).opacity : 1, shade: sh ? +getComputedStyle(sh).opacity : -1, toast: (document.querySelector('#toast') || {}).textContent || '', clash: !!(hr && mr && hr.left < mr.right && mr.left < hr.right && hr.top < mr.bottom && mr.top < hr.bottom), herb: s.items.herb, r2: sim.r2, waves: sim.waves.map(w => [w.t, w.units.length]), scn: DS.G.scn.id }; });
  A(/두 번째 길/.test(c.hud) && /빈 가방/.test(c.hud) && c.under, 'fight HUD shows the road and the twist under the goal line: ' + c.hud);
  A(c.inv === '{}' && /herb/.test(c.items) && c.dim < 0.5 && c.shade !== c.dim && /빈 가방/.test(c.toast) && c.herb === 4 && !c.clash && c.r2.tw === 'noitem', 'empty bag: nothing can be used in this fight, the real bag is untouched (' + c.items + '), item buttons are dimmed and say why, the hint pill is not covered ' + JSON.stringify([c.dim, c.shade, c.toast, c.herb, c.clash]));
  await L.sleep(900);
  c = await ev(() => { const h = document.querySelector('#r2Hud'), f = document.querySelector('#foes'), a = h && h.getBoundingClientRect(), b = f && !f.hidden ? f.getBoundingClientRect() : null; return { foes: !!b, clash: !!(a && b && a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom) }; });
  A(c.foes && !c.clash, '4.2.0: the second-road chip stands clear of the enemy counter (' + JSON.stringify(c) + ')');
  await shot('fight_hud');
  await page.setViewportSize({ width: 844, height: 390 }); await sleep(700); await toastOff();
  await L.sleep(900);
  c = await ev(() => { const h = document.querySelector('#r2Hud'), f = document.querySelector('#foes'), a = h && h.getBoundingClientRect(), b = f && !f.hidden ? f.getBoundingClientRect() : null; return { foes: !!b, clash: !!(a && b && a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom) }; });
  A(!c.clash, '4.2.0: the second-road chip is not covered by the enemy counter (' + JSON.stringify(c) + ')');
  c = await ev(() => { const h = document.querySelector('#r2Hud'), r = h && h.getBoundingClientRect(); return { ok: !!(r && r.left >= 0 && r.right <= innerWidth && r.bottom <= innerHeight && r.width > 40), w: document.documentElement.scrollWidth }; });
  A(c.ok && c.w <= 844, 'fight HUD band fits in landscape');
  await shot('fight_hud_land');
  await page.setViewportSize({ width: 390, height: 844 }); await sleep(500);
  // 뒤에서 오는 무리: 시간을 당겨 본다 (엔진의 시계를 20초 뒤로)
  c = await ev(async () => { const sim = DS.G.sim, n0 = sim.units.filter(u => u.side === 'enemy' && !u.dead).length; sim.t = Math.max(sim.t, 20.2); let rear = [];
    for (let i = 0; i < 60 && !rear.length; i++) { await new Promise(r => setTimeout(r, 50)); rear = sim.units.filter(u => u.grp === 'r2r'); }      // 오는 그 순간을 잰다 (곧 싸움에 섞여 움직이고 쓰러진다)
    return { n0, n1: sim.units.filter(u => u.side === 'enemy' && !u.dead).length, rear: rear.length, aggro: rear.every(u => u.aggro), y: rear.map(u => u.y), left: sim.waves.length }; });
  A(c.rear >= 2 && c.aggro && c.n1 >= c.n0 + c.rear - 1 && c.y.every(y => y >= 14), 'after 20s the hidden pack arrives behind the party (' + c.rear + ' foes at rows ' + c.y.join(',') + ') ' + JSON.stringify(c));
  await sleep(700); await toastOff(); await shot('fight_rear');
  // 물러난다 → 띠가 걷힌다. 가방은 그대로
  await ev(() => { const sim = DS.G.sim; sim.units.forEach(u => { if (u.side === 'enemy') u.dead = true; }); DS.ui.closeAll(); DS.G.scn = null; DS.G.ending = false; DS.enterZone(DS.G.save.town); }); await sleep(900); await L.closeAll(page);
  c = await ev(() => ({ hud: !!document.querySelector('#r2Hud'), cls: document.querySelector('#s-game').classList.contains('r2-noitem'), items: JSON.stringify(DS.G.save.items) }));
  A(!c.hud && !c.cls && /"herb":4/.test(c.items), 'leaving the fight removes the band and gives the item row back');
  await ev(() => { DS.ui.closeAll(); DS.startScenario(DS.egScn(5, 2, DS.G.save)); }); await sleep(2600);
  c = await ev(() => { const sim = DS.G.sim, al = sim.units.filter(u => u.side === 'ally' && u.role === 'cmd'), h = al[0]; h.ult = 'x_fake'; h.uc = 100; const r = sim.cast(h, Object.keys(DS.SKILLS).filter(k => DS.SKILLS[k].ult)[0], null); return { ults: al.map(u => u.ult || ''), cast: r, after: h.ult, hud: (document.querySelector('#r2Hud') || {}).innerText }; });
  A(c.ults.slice(1).every(u => !u) && c.cast === false && !c.after && /잠든 필살기/.test(c.hud), 'sleeping ultimates: nobody carries one and a re-armed one cannot be cast');
  await ev(() => { const sim = DS.G.sim; DS.ui.closeAll(); DS.G.scn = null; DS.G.ending = false; DS.enterZone(DS.G.save.town); }); await sleep(900); await L.closeAll(page);
  // ── 6. 진짜로 한 판 깬다 (2번 = 첫 걸음): 결과 창의 줄 · 제 표시 ──
  await ev(() => { DS.G.quiet = true; DS.ui.closeAll(); const s = DS.G.save; s.opt.hunt = true; s.opt.speed = 2; DS.startScenario(DS.egScn(2, 2, s)); DS.G.sim.hunt = true; });
  let res = null; for (let i = 0; i < 300 && !res; i++) { res = await ev(() => DS.G.sim && DS.G.sim.result); if (!res) { await L.skipStory(page, 2); await sleep(400); } }
  A(res === 'win', 'a level 60 party wins the first step (' + res + ')');
  await page.waitForSelector('.ov .result.res2', { timeout: 20000 }); await sleep(1800); await toastOff();
  c = await ev(() => { const b = [].slice.call(document.querySelectorAll('.ov .result.res2')).pop(), r = b.querySelector('.r2res'); return { t: r ? r.innerText.replace(/\s+/g, ' ') : '', fit: r && r.getBoundingClientRect().right <= innerWidth + 1, r2: DS.G.save.r2, egc: Object.keys(DS.G.save.eg.c).join(), N: DS.SCENARIOS.length }; });
  A(c.t.indexOf('두 번째 길, 1 / ' + c.N) >= 0 && c.fit && c.r2.c[2] === 1 && c.egc === '2', 'result window: 「' + c.t + '」, own clear mark for scenario 2');
  await ev(() => { const r = document.querySelector('.ov .result.res2 .r2res'); if (r) r.scrollIntoView({ block: 'center' }); }); await sleep(300);
  await shot('result');
  await L.settle(page, 20000); await L.closeAll(page);
  c = await ev(() => ({ next: DS.nextScn(DS.G.save).id, walk: DS.r2Walk(DS.G.save, 2) }));
  A(c.next === 1 && c.walk.n === 1 && c.walk.cur === 1, 'next step is scenario 1; the walk counts one fight');
  // ── 7. 끝까지 걷는다: 보상 (가문 공훈) · 기록 · 박물관 패 · 연대기 줄 · 필름 한 줄 ──
  c = await L.edit(page, function () {
    var hx0 = {}, out = null, gold0 = s.gold, tk0 = s.tickets || 0; DS.charList(s).forEach(function (ch) { hx0[ch.id] = +ch.hx || 0; });
    DS.R2.order.forEach(function (id) { if (!s.eg.c[id]) { s.time += 200; out = DS.applyClear(s, DS.egScn(id, s.eg.gen, s)); } });
    var up = DS.charList(s).filter(function (ch) { return !ch.vac; }).map(function (ch) { return (+ch.hx || 0) - hx0[ch.id]; });
    if (s.lg) { if (s.lg.owe > 0) DS.lgAutoPick(s); s.lg.pend = []; s.lg.owe = 0; } s.cineQ = []; s.news = [];
    return { out: out && out.r2, eg: out && out.eg, up: up, r2: s.r2, on: DS.r2On(s), walk: DS.r2Walk(s, 2), saga: (DS.sagaData(s).gens.filter(function (g) { return g.g === 2; })[0] || {}).rows.filter(function (r) { return r[0] === '두 번째 길'; }), tk: (s.tickets || 0) - tk0 };
  });
  A(c.out && c.out.done && c.out.fin && c.out.fin.merit === 300 && c.eg.done && c.up.length >= 3 && c.up.every(v => v === 300), 'finishing the road: every standing house gets +300 house merit (' + c.up.join(',') + ') and nothing else');
  A(!c.on && c.r2.g === 0 && c.r2.hist.length === 1 && c.r2.hist[0].g === 2 && c.r2.hist[0].fin === 1 && c.walk.fin === 1 && c.saga.length === 1 && /끝까지 걸었다/.test(c.saga[0][1]) && c.tk === 0, 'record: ' + JSON.stringify(c.r2.hist) + ', chronicle line 「' + (c.saga[0] || [])[1] + '」');
  await L.closeAll(page); await ev(() => { DS.ui.closeAll(); DS.enterZone(DS.G.save.town); }); await sleep(600); for (let i = 0; i < 5; i++) await L.closeAll(page);
  await sleep(1500); for (let i = 0; i < 3; i++) await L.closeAll(page);
  await ev(() => { DS.ui.closeAll(); DS.musOpen('g2'); }); await sleep(1000); await toastOff();
  c = await ev(() => { const r = document.querySelector('.musroom[data-key="g2"]'), p = r && r.querySelector('.r2plq'); if (p) p.scrollIntoView({ block: 'center' }); return { t: p ? p.innerText.replace(/\s+/g, ' ') : '', fin: p && p.classList.contains('fin'), fit: p && p.getBoundingClientRect().right <= innerWidth + 1, g1: !!document.querySelector('.musroom[data-key="g1"] .r2plq') }; });
  A(/두 번째 길/.test(c.t) && /끝까지 걸은 대/.test(c.t) && c.fin && c.fit && !c.g1 && (await sw()) <= 390, 'museum: generation 2 has the plaque (「' + c.t + '」), generation 1 has none');
  await sleep(300); await shot('museum_plaque');
  c = await ev(() => { DS.ui.closeAll(); const s = DS.G.save, F = DS.filmScript ? DS.filmScript(s, 2) : null; return { film: !!F, line: DS.r2FilmLine(s, 2), line1: DS.r2FilmLine(s, 1) }; });
  A(/두 번째 길을 걸은 대/.test(c.line) && c.line1 === '', 'film title card gets one line for that generation: ' + c.line.replace(/<[^>]+>/g, ''));
  if (c.film) {
    await ev(() => { DS.G.quiet = false; DS.chronFilm(DS.G.save, 2, null, {}); }); await sleep(1600);
    c = await ev(() => { const e = document.querySelector('.fm-r2'); return { on: !!e, t: e ? e.textContent : '' }; });
    if (c.on) { await toastOff(); await shot('film_title'); }
    console.log('    film title line on screen: ' + c.on);
    await ev(() => { DS.G.quiet = true; DS.ui.closeAll(); document.querySelectorAll('.ov').forEach(o => { try { o.close ? o.close() : o.remove(); } catch (e) {} }); }); await sleep(500); await L.closeAll(page);
  }
  // ── 8. 다음 대: 다시 묻는다 · 아는 길을 고르면 그대로 · 대가 끊기면 길도 끝난다 ──
  c = await L.edit(page, function () {
    s.time += 200; DS.standMark(s, 9); DS.standClose(s, { w: 5, r: 5, b: 1, last: '' });
    var st = DS.egStart(s); DS.egRunAuto(s, { heir: 'first', keep: 'light', hand: true, call: 'none' });
    (DS.bnEmpty(s) || []).forEach(function (cid) { DS.recruitHero(s, Math.random, { ch: s.chars[cid] || cid }); }); DS.mercTidy(s); DS.pSync(s);
    if (s.lg) { s.lg.pend = []; s.lg.owe = 0; } s.cineQ = []; s.news = []; s.fzWake = [];
    var offer = DS.r2Offer(s), ok = DS.r2Pick(s, false), nx = DS.nextScn(s);
    return { g: st && st.g, offer: offer, ok: ok, on: DS.r2On(s), again: DS.r2Offer(s), next: nx && nx.id, r2: !!(nx && nx.r2), hist: s.r2.hist.length };
  });
  A(c.g === 3 && c.offer && c.ok && !c.on && !c.again && c.next === 1 && !c.r2 && c.hist === 1, 'generation 3 is asked again; the known road leaves everything as it was');
  c = await L.edit(page, function () {
    s.time += 200; [1, 2, 3].forEach(function (id) { DS.applyClear(s, DS.egScn(id, s.eg.gen, s)); });
    for (var id = 4; id <= DS.EG.last; id++) DS.applyClear(s, DS.egScn(id, s.eg.gen, s));
    DS.standMark(s, 9); DS.standClose(s, { w: 5, r: 5, b: 1, last: '' }); DS.egStart(s); DS.egRunAuto(s, { heir: 'first', keep: 'light', hand: true, call: 'none' });
    (DS.bnEmpty(s) || []).forEach(function (cid) { DS.recruitHero(s, Math.random, { ch: s.chars[cid] || cid }); }); DS.mercTidy(s); DS.pSync(s);
    var p = DS.r2Pick(s, true); [2, 1, 4].forEach(function (id) { DS.applyClear(s, DS.egScn(id, s.eg.gen, s)); });
    var g = s.eg.gen, n = DS.r2Count(s), r = DS.lapseRestart(s);
    if (s.lg) { s.lg.pend = []; s.lg.owe = 0; } s.cineQ = []; s.news = []; s.fzWake = [];
    return { p: p, g: g, n: n, lapse: !!r, on: DS.r2On(s), eg: s.eg.on, hist: s.r2.hist, walk: DS.r2Walk(s, g), line: DS.r2WalkLine(DS.r2Walk(s, g)), next: DS.nextScn(s).id, plq: DS.r2Plaque(s, g).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ') };
  });
  A(c.p && c.g === 4 && c.n === 3 && c.lapse && !c.on && !c.eg && c.hist.length === 2 && c.hist[1].fin === 0 && c.hist[1].n === 3 && c.next === 1, 'a lapse on the second road closes the chapter like on the known road and ends the road there: ' + JSON.stringify(c.hist[1]));
  A(/3판 걷다가 대가 끊겼다/.test(c.line) && /대가 끊겼다/.test(c.plq), 'the cut road is remembered: 「' + c.line + '」');
  await L.closeAll(page);
};
