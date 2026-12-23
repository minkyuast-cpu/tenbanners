// 2.16.0 lt 「오래 하는 것」: 주간 도전 (weekly.js) · 가문 박물관 (museum.js) · 길손 (visit.js · peers.js)
//   H=844 OUT=<폴더> node tools/shot.js tools/t_lt216.js
// 세 대를 걸은 판 (t_saga.js 의 것과 같은 걸음 + 대마다 가호 하나) — L.edit 가 본문을 저장 위에서 돌린다: s, DS
function RICH() {
  var Y = DS.AGE.year, out = {};
  function tick(sec, yrs) { s.time = (s.time || 0) + sec; if (yrs) DS.ageAdvance(s, yrs * Y); }
  function age(n) { for (var i = 0; i < n; i++) { DS.ageAdvance(s, Y); DS.ageCheck(s, '해밀'); DS.ageSettle(s, '해밀'); DS.linAutoAll(s); DS.mercTidy(s); DS.pSync(s); } }
  function legend(c, at) { var id = c + '.' + Object.keys(DS.UNIQ[c])[1]; DS.lootPut(s, id, { at: at, w: 1 }); return id; }
  function killBearer(ch, at) { var b = ch && DS.bearer(s, ch); if (!b) return null; var m = DS.loseMerc(s, b.id); var f = DS.fallenRecord(m, at); f.tm = Math.round(s.time); s.fallen.push(f); DS.linMercDied(s, m, at); DS.mercTidy(s); DS.pSync(s); return m; }
  function wed() { var h = s.chars[s.hero], c = s.mercs.filter(function (m) { return m.h && m.sx !== h.sx; })[0] || s.mercs.filter(function (m) { return m.h; })[0]; if (!c) { var r0 = DS.recruitHero(s, Math.random); c = r0 && (r0.m || r0); DS.mercTidy(s); } if (c.sx === h.sx) c.sx = h.sx === 'm' ? 'f' : 'm'; return DS.linWed(s, { c: s.hero }, { m: c.id }, { anywhere: true }); }
  function refill() { (DS.bnEmpty(s) || []).forEach(function (cid) { var ch = s.chars[cid] || cid; DS.recruitHero(s, Math.random, { ch: ch }); }); DS.mercTidy(s); DS.pSync(s); }
  function boon() { if (!s.lg) return; if (!(s.lg.owe > 0)) s.lg.owe = 1; DS.lgAutoPick(s); }      // 그 대의 가호 하나 (museum.js 가 고른 대를 적는다)
  var id, h, hs, st;
  s.gold = 300000; s.opt.cine = 'off'; s.crest = 1;
  DS.houseOpenN(s, 9); DS.mercTidy(s); DS.pSync(s);
  for (id = 1; id <= 12; id++) { tick(400, id % 3 ? 0 : 1); DS.applyClear(s, DS.scn(id)); }
  wed(); age(6); out.leg = legend('sword', '달못');
  hs = DS.charList(s).filter(function (c) { return c.id !== s.hero; }); tick(300); killBearer(hs[0], '달못');
  for (id = 13; id <= 30; id++) { tick(400, id % 3 ? 0 : 1); DS.applyClear(s, DS.scn(id)); }
  h = s.chars[s.hero]; h.ls = DS.ageOf(s, h) + 6;
  tick(200); DS.standMark(s, 7); DS.standClose(s, { w: 14, r: 14, b: 5, last: '' });
  st = DS.egStart(s); out.g2 = st && st.g;
  DS.egRunAuto(s, { heir: 'first', keep: 'light', hand: true, call: 'none' }); boon();
  refill(); DS.charList(s).forEach(function (c) { var b = c.id === s.hero ? c.ps : DS.bearer(s, c); if (b) { b.L = 70; b.exp = 0; } }); DS.mercTidy(s); DS.pSync(s);
  for (id = 1; id <= 30; id++) { tick(300, id % 4 ? 0 : 1); DS.applyClear(s, DS.egScn(id, s.eg.gen, s)); }
  out.leg2 = legend('bow', '첨탑 꼭대기');
  hs = DS.charList(s).filter(function (c) { return c.id !== s.hero && DS.bearer(s, c); }); tick(300); killBearer(hs[0], '첨탑 꼭대기');
  wed(); age(3);
  tick(200); DS.standMark(s, 9); DS.standClose(s, { w: 9, r: 9, b: 3, last: '' });
  st = DS.egStart(s); out.g3 = st && st.g;
  DS.egRunAuto(s, { heir: 'first', keep: 'light', hand: true, call: 'none' }); boon();
  refill();
  for (id = 1; id <= 5; id++) { tick(400, id % 3 ? 0 : 1); DS.applyClear(s, DS.egScn(id, s.eg.gen, s)); }
  hs = DS.charList(s).filter(function (c) { return c.id !== s.hero && DS.bearer(s, c); }); tick(300); killBearer(hs[0], '모래 언덕');
  // 유품 하나를 1대째에 (없을 때만 · 받침대 그림용), 숙적 한 줄 (그 꾸러미가 없어도 방이 열리는지)
  var anyHl = Object.keys(s.gh || {}).some(function (k) { return s.gh[k] && s.gh[k].hl; });
  if (!anyHl) { s.gh = s.gh || {}; s.gh[out.leg] = s.gh[out.leg] || {}; s.gh[out.leg].hl = { n: '올찬', p: 0, lw: '깃발을 부탁한다', y: 4, at: '달못', hc: 2, hn: '', k: 'c', N: 1, g: 1 }; }
  s.nem = { n: 2, live: [{ id: 1, type: 'goblin', nm: '이빨 빠진 고블린', L: 12, tr: 'tough', y: 3, v: [{ n: '올찬', k: 'head', y: 3, at: '달못' }] }], past: [{ id: 2, type: 'goblin', nm: '가주 잡이 절름발이 고블린', L: 9, y0: 2, y: 5, v: [{ n: '아람', k: 'head', y: 2, at: '달못' }], by: { n: '한울' } }], bg: [] };
  if (s.lg) { s.lg.pend = []; s.lg.owe = 0; } s.cineQ = []; s.news = []; s.fzWake = []; s.pmail = [];
  out.gen = s.eg.gen; out.picks = s.lg ? s.lg.picks.slice() : []; out.bp = s.mu ? s.mu.bp.slice() : null;
  return out;
}
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  const top = () => ev(() => { const a = [].slice.call(document.querySelectorAll('#app .ov:not(.ghost)')); return a.length ? a[a.length - 1].className : ''; });
  const sw = () => ev(() => document.documentElement.scrollWidth);
  await L.newGame(page, { cls: 'inf', name: '시험', plain: true });      // 5.36.0: 맞춘 몸의 기준 줄을 재는 시험이라 위인이 아닌 맹주로 (위인 맹주는 제 결이 남는다 · weekly.js)
  let c;
  // ── 0. 순수 함수: 주 번호 · 판 · 점수 · 저장 고치기 · 남의 줄 거르기 ──
  c = await ev(() => {
    const k = DS.wkKey(), mon = DS.wkStartMs(k), p1 = DS.wkPlan(k), p2 = DS.wkPlan(k), q = DS.wkPlan(k + 1), d = new Date(mon + 32400000);
    const sp = DS.wkScoreParts({ w: 5, t: 100, a: 3, win: true, ovk: 100, limit: 240 }), sl = DS.wkScoreParts({ w: 3, t: 100, a: 2, win: false, ovk: 2, limit: 240 });
    const fx = DS.fixSave(Object.assign(JSON.parse(JSON.stringify(DS.G.save)), { wk: { k: 'x', best: { s: -5 }, hist: 'no', got: 7, pb: 1e9 }, mu: 'bad', vz: { b: 99, t: -1, g: ['a', 5, 5, -2] } }));
    const fx2 = DS.fixSave(Object.assign(JSON.parse(JSON.stringify(DS.G.save)), { wk: [1, 2], mu: { bp: 'zz' }, vz: 7 }));
    return { k, same: p1 === p2 || JSON.stringify(p1) === JSON.stringify(p2), dow: d.getUTCDay(), kPrev: DS.wkKey(mon - 1), kAt: DS.wkKey(mon), kEnd: DS.wkKey(mon + 7 * 864e5 - 1), kNext: DS.wkKey(mon + 7 * 864e5),
      tw: p1.tw, N: p1.N, limit: p1.limit, boss: !!DS.BOSSES[p1.boss], rows: p1.rows.length, diff: JSON.stringify(q.waves) !== JSON.stringify(p1.waves) || q.boss !== p1.boss || q.theme !== p1.theme,
      sp, sl, fx: { wk: fx.wk, mu: fx.mu, vz: fx.vz }, fx2: { wk: fx2.wk, mu: fx2.mu, vz: fx2.vz }, can: DS.wkCan(DS.G.save), label: DS.wkLabel(k), left: DS.wkLeft() };
  });
  A(c.same && c.dow === 1 && c.kPrev === c.k - 1 && c.kAt === c.k && c.kEnd === c.k && c.kNext === c.k + 1, 'week key: Monday 00:00 KST to Sunday, same plan every time for the same week — ' + c.label + ' / ' + c.left);
  A(c.tw.length >= 1 && c.tw.length <= 2 && c.N === 5 && c.boss && c.rows === 17 && c.diff && (c.limit === 240 || c.limit === 200), 'plan: five waves, one or two twists (' + c.tw.join('+') + '), a real boss, next week differs');
  A(c.sp.wave === 5000 && c.sp.sec === 1680 && c.sp.alive === 900 && c.sp.ovk === 600 && c.sl.wave === 3000 && c.sl.sec === 0 && c.sl.alive === 0 && c.sl.ovk === 100, 'score parts: waves, time left and survivors only on a win, overkill capped — ' + JSON.stringify(c.sp) + ' ' + JSON.stringify(c.sl));
  A(c.fx.wk && c.fx.wk.k === 0 && c.fx.wk.best === null && Array.isArray(c.fx.wk.hist) && c.fx.wk.pb <= 12000 && c.fx.mu === undefined && c.fx.vz.b === 0 && c.fx.vz.t === 0 && c.fx.vz.g.join() === '5' && c.fx2.wk === undefined && c.fx2.vz === undefined && c.fx2.mu && c.fx2.mu.bp.length === 0, 'fixSave: broken wk / mu / vz never throw and are cleaned — ' + JSON.stringify(c.fx) + ' ' + JSON.stringify(c.fx2));
  A(c.can === 'lockScn', 'weekly challenge is locked before scenario 3 (' + c.can + ')');
  // ── 1. 여는 곳: 마을 일 목록 · 부대 탭 ──
  await L.edit(page, function () { DS.houseOpenN(s, 4); DS.mercTidy(s); [1, 2, 3].forEach(function (i) { DS.applyClear(s, DS.scn(i)); }); s.gold = 500; s.items = { herb: 2, mana: 1 }; s.cineQ = []; s.news = []; if (s.lg) { s.lg.pend = []; s.lg.owe = 0; } DS.pSync(s); });
  await L.closeAll(page);
  await ev(() => { DS.G.quiet = true; DS.ui.closeAll(); DS.enterZone(DS.G.save.town); }); await sleep(600); await L.closeAll(page);
  await ev(() => { DS.ui.closeAll(); DS.openTownWork(); }); await sleep(600);
  c = await ev(() => ({ wk: !!document.querySelector('[data-tw="wk"]'), mus: !!document.querySelector('[data-tw="mus"]'), t: (document.querySelector('[data-tw="wk"]') || {}).innerText }));
  A(c.wk && c.mus && /주간 도전/.test(c.t) && (await sw()) <= 390, 'town service list has 「주간 도전」 and 「가문 박물관」 rows: ' + String(c.t).replace(/\s+/g, ' '));
  await shot('town_rows');
  await ev(() => { DS.ui.closeAll(); DS.openMenu('party'); }); await sleep(700);
  c = await ev(() => ({ wk: !!document.querySelector('.plk[data-wk]'), mus: !!document.querySelector('.plk[data-mus]'), over: [].some.call(document.querySelectorAll('.plinks .plk'), b => b.scrollWidth > b.clientWidth + 1) }));
  A(c.wk && c.mus && !c.over && (await sw()) <= 390, '부대 tab link row has both buttons and nothing overflows');
  await ev(() => { const e = document.querySelector('.plk[data-wk]'); if (e) e.scrollIntoView({ block: 'center' }); }); await sleep(300);
  await shot('party_links');
  // ── 2. 남의 줄 (가짜): 거르기 ──
  c = await ev(() => {
    const k = DS.wkKey(), now = Date.now(), d = (name, cls, tier, w, l) => ({ name, cls, tier, at: now - 4e5, x: Object.assign({}, w ? { w } : {}, l ? { l } : {}) });
    const n = DS.peersFake([
      { id: 'u_aaa', d: d('한별', 'mag', 9, [k, 8421, 131, 3, 5], [2, 1, 3]) }, { id: 'u_bbb', d: d('도윤', 'cav', 7, [k, 7310, 164, 2, 5], [1, 2, 0]) },
      { id: 'u_ccc', d: d('새벽', 'arc', 10, [k, 6990, 180, 3, 5], [1, 0, 5]) }, { id: 'u_ddd', d: d('미르', 'inf', 5, [k, 4270, 152, 0, 4], [0, 3, 6]) },
      { id: 'u_eee', d: d('Rowan', 'cle', 6, [k, 3180, 120, 0, 3], null) }, { id: 'u_fff', d: d('<img src=x onerror=alert(1)>', 'sha', 4, [k, 2105, 77, 0, 2], [2, 2, 1]) },
      { id: 'u_bad1', d: d('점수꾼', 'inf', 3, [k, 999999, 1, 3, 5], null) }, { id: 'u_bad2', d: d('지난주', 'inf', 3, [k - 1, 5000, 100, 3, 5], null) },
      { id: 'u_bad3', d: d('없는병과', 'zzz', 3, [k, 5000, 100, 3, 5], null) }, { id: '../etc', d: d('길', 'inf', 3, [k, 5000, 100, 3, 5], null) }, { id: 'u_bad4', d: 'junk' },
      { id: 'u_bad5', d: d('큰단', 'inf', 99, [k, 5000, 100, 3, 5], null) }, { id: 'u_bad6', d: d('장난', 'inf', 3, [k, 5000.5, 100, 3, 5], [9, 9, 99]) }, { id: 'u_bad7', d: d('셈틀림', 'inf', 3, [k, 9000, 100, 0, 1], null) }]);
    const B = DS.wkBoard(DS.G.save, k, DS.peersNow()), pool = DS.visitPool(DS.G.save);
    return { n, rows: B.rows.map(r => (r.name || '?') + ':' + r.s), pool: pool.map(v => v.name + '/' + v.cls + '/' + v.sx + v.v), anon: B.rows.filter(r => !r.name).length, html: DS.wkBoardHtml(DS.G.save, k, 8) };
  });
  A(c.rows.join() === '한별:8421,도윤:7310,새벽:6990,미르:4270,Rowan:3180,?:2105' && c.anon === 1, 'board keeps only sane rows of this week, sorted; a bad name shows as nameless — ' + c.rows.join(' ') + ' (kept docs ' + c.n + ')');
  A(c.pool.join() === '한별/mag/f1,도윤/cav/m2,새벽/arc/m0,미르/inf/3' && !/<img|onerror=alert\(1\)>/.test(c.html) && /이름 없는 맹주/.test(c.html), 'visitors: only filtered names with a look snapshot; nothing unescaped reaches the page — ' + c.pool.join(' '));
  // ── 3. 주간 도전: 들어가는 창 ──
  await ev(() => { DS.ui.closeAll(); DS.wkOpen(); }); await sleep(900);
  c = await ev(() => { const o = document.querySelector('.ov.wks'); return { tw: o.querySelectorAll('.wkt').length, who: o.querySelectorAll('.wkp').length, rows: o.querySelectorAll('.wkr').length, go: o.querySelector('#wkGo') && !o.querySelector('#wkGo').disabled, t: o.innerText.replace(/\s+/g, ' ').slice(0, 300) }; });
  A(c.tw >= 1 && c.who === 3 && c.rows === 6 && c.go && (await sw()) <= 390, 'entry sheet: twists, three fighters, a filled board, an enabled start button — ' + c.t);
  await shot('wk_entry');
  await ev(() => { const b = document.querySelector('.ov.wks .sb'); b.scrollTop = b.scrollHeight; }); await sleep(300);
  await shot('wk_entry_board');
  // ── 4. 싸움: 맞춘 능력치 · 사본 저장 · HUD ──
  const before = await ev(() => { const s = DS.G.save; window.__real = s; return { items: JSON.stringify(s.items), gold: s.gold, fallen: (s.fallen || []).length, hp: JSON.stringify(DS.charList(s).map(c => [c.id, c.hp, c.mp, c.ps ? c.ps.hp : null])), mercs: s.mercs.length, L: s.chars[s.hero].L, t: s.time }; });
  await page.click('#wkGo'); await sleep(1500);
  for (let i = 0; i < 100; i++) { if (await ev(() => DS.G.stand && DS.G.stand.std.wk && DS.G.stand.std.n >= 1 && DS.G.sim.units.some(u => u.side === 'enemy' && !u.dead))) break; await sleep(100); }
  await ev(() => { DS.G.pause = true; }); await sleep(500);
  c = await ev(() => {
    const G = DS.G, sim = G.sim, std = G.stand.std, real = window.__real, L = DS.wkLive(), al = sim.units.filter(u => u.side === 'ally');
    const ref = { id: -1, cls: al[0].cls, L: 100, st: '' }; DS.stdGear(ref, 10); const sp = DS.cmdSpec(ref, false, null);
    DS.ui.persist(); const disk = JSON.parse(localStorage.getItem('tenbanners_v5') || '{}');
    const hud = document.getElementById('wkHud'), q = document.getElementById('quest'), hr = hud.getBoundingClientRect(), qr = q.getBoundingClientRect();
    return { clone: G.save !== real && L && L.real === real && L.clone === G.save, wk: !!std.wk, n: std.n, al: al.map(u => u.role + u.L + '/' + u.tier).join(), merc: al.filter(u => u.role !== 'cmd').length, atk: [al[0].atk, sp.atk, al[0].mhp, sp.mhp],
      fx: al.some(u => u.fx || u.trait || u.twin || u.survX), inv: JSON.stringify(sim.inv), kit: JSON.stringify(L.plan.kit), realItems: JSON.stringify(real.items), diskItems: JSON.stringify(disk.items), diskWk: disk.wk || null,
      hud: hud.innerText.replace(/\s+/g, ' '), hudOk: hr.width > 30 && hr.top >= qr.bottom - 1 && hr.right <= innerWidth, quest: q.innerText.replace(/\s+/g, ' '), zn: document.getElementById('zName').textContent, sub: document.getElementById('zSub').textContent,
      foes: sim.units.filter(u => u.side === 'enemy').map(u => u.L).join(), exp: sim.units.filter(u => u.side === 'enemy').some(u => u.exp || u.gold), scnStand: !!(G.scn && G.scn.stand) };
  });
  A(c.clone && c.wk && c.scnStand && c.n >= 1, 'the fight runs on a copy of the save inside the last-wave frame (G.save is the copy, the real save is set aside)');
  A(c.al === 'cmd100/10,cmd100/10,cmd100/10' && !c.merc && !c.fx && Math.abs(c.atk[0] - c.atk[1]) <= 1 && Math.abs(c.atk[2] - c.atk[3]) <= 2, 'roster is normalised: three commanders at level 100 with the standard line, no kin, no traits or gear effects — ' + c.al + ' atk/hp ' + c.atk.join('/'));
  A(c.inv === c.kit && c.realItems === before.items && c.diskItems === before.items && !c.exp, 'fixed kit in the fight (' + c.inv + '); the real bag and the stored save are untouched (' + c.diskItems + '); enemies give no exp or gold');
  A(c.hudOk && /\d:\d\d/.test(c.hud) && /점/.test(c.hud) && /주간 도전: 물결 1\/5/.test(c.quest) && /그만두기/.test(c.quest) && c.zn === '주간 도전', 'HUD: quest line 「' + c.quest + '」, chip 「' + c.hud + '」 under it, place ' + c.zn + ' / ' + c.sub);
  A((await sw()) <= 390, 'no horizontal scroll in the fight');
  await shot('wk_fight');
  // 이름 잃은 영웅의 모습: 같은 병과의 길손이 있으면 성별 · 살빛만 입는다 (능력치 · 이름은 그대로) · 나누기를 끄면 그대로
  c = await ev(() => {
    const G = DS.G, sim = G.sim, mk = (id, cls, x) => { const u = DS.standHeroSpec(cls, 1); u.id = id; u.x = x; u.y = 3; return sim.add(u); };
    const a = mk('shT1', 'mag', 4), a0 = [a.atk, a.mhp, a.name], plain = DS.unitSpriteName(Object.assign(Object.create(a), { side: 'ally' }));
    DS.standOnHero(G.stand.std, { id: 'shT1', n: 2, k: 0, first: false });
    const worn = DS.unitSpriteName(Object.assign(Object.create(a), { side: 'ally' }));
    const b = mk('shT2', 'pike', 6); DS.standOnHero(G.stand.std, { id: 'shT2', n: 2, k: 1, first: false });      // 창병 길손은 없다
    G.save.opt.vz = false; const c2 = mk('shT3', 'mag', 8); DS.standOnHero(G.stand.std, { id: 'shT3', n: 2, k: 0, first: false }); delete G.save.opt.vz;
    const r = { a: [a.arSide, a.sx, a.vzV, a.vzN], same: a0.join() === [a.atk, a.mhp, a.name].join(), name: a.name, plain, worn, b: !!b.arSide, off: !!c2.arSide };
    [a, b, c2].forEach(u => sim.kill(u)); G.stand.std.k -= 3;
    return r;
  });
  A(c.a.join() === '1,f,1,한별' && c.same && /^이름 잃은/.test(c.name) && /x=f/.test(c.worn) && /v=1/.test(c.worn) && c.worn !== c.plain && !c.b && !c.off, 'last-wave hero wears a visiting lord of the same class (look only: ' + c.plain + ' → ' + c.worn + '), numbers and name unchanged; no match or sharing off → as before');
  await page.setViewportSize({ width: 844, height: 390 }); await sleep(1200);
  c = await ev(() => { const hud = document.getElementById('wkHud').getBoundingClientRect(), q = document.getElementById('quest').getBoundingClientRect(); return { sw: document.documentElement.scrollWidth, ok: hud.top >= q.bottom - 1 && hud.right <= innerWidth && hud.bottom <= innerHeight, hud: [Math.round(hud.left), Math.round(hud.top)] }; });
  A(c.sw <= 844 && c.ok, 'landscape 844x390: chip stays under the quest line, nothing overflows ' + JSON.stringify(c));
  await shot('wk_fight_land');
  await page.setViewportSize({ width: 390, height: 844 }); await sleep(600);
  // 한 사람이 쓰러진다 → 본편의 사람은 멀쩡하다. 그리고 끝까지 막은 것으로 끝낸다
  await ev(() => { const G = DS.G, sim = G.sim, v = sim.units.filter(u => u.side === 'ally' && u.id !== G.sel)[0]; G.pause = false; sim.kill(v); });
  await sleep(900);
  c = await ev(() => { const G = DS.G, std = G.stand.std, sim = G.sim; const r = { fall: std.fall.length, live: std.allies(sim).length, lost: (G.lost || []).length }; sim.units.forEach(u => { if (u.side === 'enemy' && !u.dead) sim.kill(u); }); std.q.length = 0; std.n = std.N; std.w = std.N - 1; std.next = null; std.cleared(sim); return r; });
  A(c.fall === 1 && c.live === 2, 'a fallen commander only leaves this fight (' + JSON.stringify(c) + ')');
  for (let i = 0; i < 80; i++) { if (await ev(() => !!document.querySelector('.ov.wkro'))) break; await sleep(150); }
  await sleep(1200);
  c = await ev(() => {
    const real = window.__real, o = document.querySelector('.ov.wkro'), w = real.wk;
    return { o: !!o, t: o ? o.innerText.replace(/\s+/g, ' ') : '', score: o ? +o.querySelector('#wkScore').textContent.replace(/\D/g, '') : 0, wk: w, items: JSON.stringify(real.items), gold: real.gold, rows: o ? o.querySelectorAll('.wkr').length : 0, me: o ? (o.querySelector('.wkr.me') || {}).innerText : '',
      disk: JSON.parse(localStorage.getItem('tenbanners_v5')).wk, x: JSON.stringify(DS.ltX(real)) };
  });
  A(c.o && c.wk && c.wk.best && c.wk.best.s === c.score && c.wk.best.w === 5 && c.wk.best.a === 2 && c.wk.n === 1 && c.wk.pb === c.score && c.score >= 5600 && /다섯 물결을 모두 막았다/.test(c.t), 'result: win with two standing, score ' + c.score + ' = best of the week and personal best — ' + c.t.slice(0, 160));
  A(c.items === JSON.stringify({ herb: 4, mana: 2, endo: 1 }) && c.gold === before.gold + 100 && c.wk.got.p === c.wk.k && c.wk.got.b === c.wk.k && /약초 2/.test(c.t) && /기운초 1/.test(c.t), 'rewards once: taking part 약초 2 · 마나초 1, beating the personal best 기운초 1 + gold 100 (bag ' + c.items + ', gold ' + before.gold + ' → ' + c.gold + ')');
  A(c.rows >= 6 && /시험/.test(c.me) && c.disk && c.disk.best.s === c.score && new RegExp('"w":\\[' + c.wk.k + ',' + c.score).test(c.x) && /"l":\[/.test(c.x), 'board on the result shows the filled rows and my row; the record is stored and offered to my own document as ' + c.x);
  A((await sw()) <= 390, 'result has no horizontal scroll');
  await shot('wk_result');
  // 다시 도전 → 그만두기: 보상은 다시 주지 않는다
  await page.click('#wkAgain'); await sleep(1500);
  for (let i = 0; i < 100; i++) { if (await ev(() => DS.G.stand && DS.G.stand.std.wk && !DS.G.stand.fin && DS.G.stand.std.n >= 1)) break; await sleep(100); }
  c = await ev(() => ({ on: !!(DS.G.stand && DS.G.stand.std.wk), clone: DS.G.save !== window.__real && DS.wkLive().real === window.__real, al: DS.G.sim.units.filter(u => u.side === 'ally' && !u.dead).length }));
  A(c.on && c.clone && c.al === 3, 'retry starts a fresh fight with everyone standing again');
  await page.click('#quest'); await sleep(500);
  A(/그만둘까/.test(await ev(() => (document.querySelector('.ov.modal') || {}).innerText || '')), 'tapping the quest line asks before giving up');
  await page.click('#wkQuit');
  for (let i = 0; i < 80; i++) { if (await ev(() => !!document.querySelector('.ov.wkro'))) break; await sleep(150); }
  await sleep(600);
  c = await ev(() => { const real = window.__real, o = document.querySelector('.ov.wkro'); return { t: o.innerText.replace(/\s+/g, ' '), wk: real.wk, items: JSON.stringify(real.items), gold: real.gold }; });
  A(/칼을 거두었다/.test(c.t) && /이미 받았다/.test(c.t) && c.wk.n === 2 && c.items === JSON.stringify({ herb: 4, mana: 2, endo: 1 }) && c.gold === before.gold + 100 && c.wk.best.w === 5, 'second run: counted, best kept, no second reward — ' + c.t.slice(0, 120));
  await page.click('#wkBack'); await sleep(1500); await L.closeAll(page);
  c = await ev(() => { const G = DS.G, s = G.save; return { real: s === window.__real, live: !!DS.wkLive(), stand: !!G.stand, scn: !!G.scn, town: !!(G.zone && G.zone.town), hud: !!document.getElementById('wkHud'), fallen: (s.fallen || []).length, mercs: s.mercs.length, L: s.chars[s.hero].L, hp: JSON.stringify(DS.charList(s).map(c => [c.id, c.hp, c.mp, c.ps ? c.ps.hp : null])), down: DS.charList(s).filter(c => c.down || c.vac).length, t: s.time }; });
  A(c.real && !c.live && !c.stand && !c.scn && c.town && !c.hud, 'back in town on the real save, frame and chip gone');
  A(c.fallen === before.fallen && c.mercs === before.mercs && c.L === before.L && c.hp === before.hp && !c.down, 'campaign state untouched: nobody fell, health and levels as before (' + c.hp + ')');
  // ── 5. 길손: 마을에 선다 · 선물은 한 번 · 한마디 · 겨루기 ──
  c = await ev(() => { const v = DS.visitPool(DS.G.save).filter(x => x.name === '한별')[0]; DS.visitForce(v); DS.G.zone = null; DS.enterZone(DS.G.save.town); const z = DS.G.zone, p = z.pois.filter(q => q.kind === 'visit')[0]; return { p: p ? { x: p.x, y: p.y, label: p.label, sub: p.sub, sprite: p.sprite } : null, decor: p ? DS.G.view.decor.filter(d => d.x === p.x && d.y === p.y).length : 0, block: p ? DS.G.sim.block[p.y * z.w + p.x] : 0 }; });
  A(c.p && c.p.label === '한별' && c.p.sub === '길손' && /x=f/.test(c.p.sprite) && c.decor === 1 && c.block === 1, 'a visiting lord stands in town with a name plate: ' + JSON.stringify(c.p));
  await sleep(900); await L.closeAll(page); await sleep(3200);      // 마을 이름 띠가 지나간 뒤
  await shot('visit_town');
  await ev(() => { const p = DS.G.zone.pois.filter(q => q.kind === 'visit')[0]; DS.visitOpen(p); }); await sleep(700);
  c = await ev(() => { const o = document.querySelector('.ov.vzov'); return { t: o.innerText.replace(/\s+/g, ' '), opts: [].map.call(o.querySelectorAll('[data-vzdo]'), b => b.dataset.vzdo + (b.disabled ? '-' : '+')).join() }; });
  A(/길손/.test(c.t) && /한별/.test(c.t) && /그레인저 가문/.test(c.t) && /차 한 잔/.test(c.t) && c.opts === 'gift+,spar+,tip+' && (await sw()) <= 390, 'visitor sheet: name, house, class, banner line from the fixed list and three choices — ' + c.t.slice(0, 140));
  await shot('visit_sheet');
  await page.click('[data-vzdo="gift"]'); await sleep(400);
  c = await ev(() => ({ herb: DS.G.save.items.herb, g: DS.G.save.vz.g.length, t: document.querySelector('.ov.vzov').innerText.replace(/\s+/g, ' ') }));
  A(c.herb === 5 && c.g === 1 && /약초 1/.test(c.t) && /또 봅시다/.test(c.t), 'gift: 약초 +1 once, then the visitor says goodbye — ' + c.t.slice(0, 100));
  await page.click('#vzClose'); await sleep(600);
  c = await ev(() => { const z = DS.G.zone; return { poi: z.pois.filter(q => q.kind === 'visit').length, decor: DS.G.view.decor.filter(d => /x=f/.test(d.sprite || '')).length, cur: !!DS.visitCur() }; });
  A(!c.poi && !c.decor && !c.cur, 'after the exchange the visitor leaves the town at once');
  c = await ev(() => { const v = DS.visitPool(DS.G.save).filter(x => x.name === '한별')[0]; DS.visitForce(v); DS.G.zone = null; DS.enterZone(DS.G.save.town); const p = DS.G.zone.pois.filter(q => q.kind === 'visit')[0]; DS.ui.closeAll(); const o = DS.visitOpen(p); const g = o.querySelector('[data-vzdo="gift"]'); const r = { dis: g.disabled, t: g.innerText.replace(/\s+/g, ' ') }; o.querySelector('[data-vzdo="tip"]').click(); r.tip = o.querySelector('#vzSay').textContent; r.ok = DS.VISIT_TIP.some(x => r.tip.indexOf(x) >= 0); return r; });
  A(c.dis && /이미 받았다/.test(c.t) && c.ok, 'the same lord gives no second gift; a tip comes from the fixed list: ' + c.tip);
  await page.click('#vzClose'); await sleep(500);
  // 겨루기: 같은 틀 · 점수도 보상도 없다
  await ev(() => { window.__vzc = DS.VISIT.chance; DS.VISIT.chance = 0; });      // 세운 길손은 마지막 들른 때를 적지 않는다: 돌아올 때 새 길손이 뽑히지 않게
  const wk0 = await ev(() => JSON.stringify(DS.G.save.wk) + JSON.stringify(DS.G.save.items) + DS.G.save.gold);
  await ev(() => { const v = DS.visitPool(DS.G.save).filter(x => x.name === '도윤')[0]; DS.visitForce(v); DS.G.zone = null; DS.enterZone(DS.G.save.town); DS.ui.closeAll(); const p = DS.G.zone.pois.filter(q => q.kind === 'visit')[0]; DS.visitOpen(p).querySelector('[data-vzdo="spar"]').click(); });
  await sleep(1500);
  for (let i = 0; i < 100; i++) { if (await ev(() => DS.G.stand && DS.G.stand.std.wk && DS.G.sim.units.some(u => u.side === 'enemy' && !u.dead))) break; await sleep(100); }
  await sleep(700);
  c = await ev(() => { const G = DS.G, sim = G.sim, h = sim.units.filter(u => u.side === 'enemy')[0]; return { spar: !!G.stand.std.plan.spar, n: sim.units.filter(u => u.side === 'enemy').length, name: h.name, look: [h.arSide, h.sx, h.vzV].join(), quest: document.getElementById('quest').innerText.replace(/\s+/g, ' '), clone: G.save !== window.__real, zn: document.getElementById('zName').textContent }; });
  A(c.spar && c.n === 1 && c.name === '도윤' && c.look === '1,m,2' && /겨루기/.test(c.quest) && c.clone && c.zn === '길손과 겨루기', 'sparring: one visiting lord with their name and look, on a copy of the save — ' + JSON.stringify(c));
  await shot('visit_spar');
  await ev(() => { const sim = DS.G.sim; sim.units.forEach(u => { if (u.side === 'enemy' && !u.dead) sim.kill(u); }); });
  for (let i = 0; i < 80; i++) { if (await ev(() => !!document.querySelector('.ov.wkro'))) break; await sleep(150); }
  await sleep(500);
  c = await ev(() => document.querySelector('.ov.wkro').innerText.replace(/\s+/g, ' '));
  A(/겨루기에서 이겼다/.test(c) && /도윤/.test(c), 'sparring result: ' + c.slice(0, 80));
  await page.click('#wkBack'); await sleep(1500); await L.closeAll(page);
  c = await ev(() => ({ same: JSON.stringify(DS.G.save.wk) + JSON.stringify(DS.G.save.items) + DS.G.save.gold, real: DS.G.save === window.__real, poi: DS.G.zone.pois.filter(q => q.kind === 'visit').length, town: !!DS.G.zone.town }));
  A(c.same === wk0 && c.real && !c.poi && c.town, 'sparring changes nothing in the save (no score, no reward) and the visitor is gone afterwards');
  await ev(() => { DS.VISIT.chance = window.__vzc; });
  // ── 6. 설정의 끄기 하나 ──
  await ev(() => { DS.ui.closeAll(); DS.openMenu('opt'); }); await sleep(800);
  await ev(() => { const b = document.querySelector('[data-vz="sw"]'); b.scrollIntoView({ block: 'center' }); }); await sleep(300);
  c = await ev(() => { const b = document.querySelector('[data-vz="sw"]'), r = b.closest('.row'), h4 = [].filter.call(document.querySelectorAll('h4'), h => /온라인/.test(h.textContent))[0]; return { on: b.textContent, t: r.innerText.replace(/\s+/g, ' '), ban: !!document.querySelector('[data-vz="ban"]'), inOnline: !!(h4 && h4.nextElementSibling && h4.nextElementSibling.contains(b)) }; });
  A(c.on === '켬' && c.ban && c.inOnline && /길손과 기록 나누기/.test(c.t) && (await sw()) <= 390, 'settings: one switch in the 「온라인」 block, on by default — ' + c.t.slice(0, 90));
  await shot('opt_switch');
  await page.click('[data-vz="ban"]'); await sleep(400);
  const ban = await ev(() => DS.G.save.vz.b);
  await page.click('[data-vz="sw"]'); await sleep(500);
  c = await ev(() => { const s = DS.G.save, k = DS.wkKey(); return { opt: s.opt.vz, btn: document.querySelector('[data-vz="sw"]').textContent, ban: !!document.querySelector('[data-vz="ban"]'), x: DS.ltX(s), pool: DS.visitPool(s).length, rows: DS.wkBoard(s, k, DS.ltShare(s) ? DS.peersNow() : []).rows.length, html: DS.wkBoardHtml(s, k, 8) }; });
  A(c.opt === false && c.btn === '끔' && !c.ban && c.x === null && c.pool === 0 && c.rows === 1 && /설정에서 나누기를 켜면/.test(c.html), 'switched off: nothing is published, no visitors, the board is personal-best only');
  await page.click('[data-vz="sw"]'); await sleep(400);
  c = await ev(() => ({ opt: DS.G.save.opt.vz, x: JSON.stringify(DS.ltX(DS.G.save)), pool: DS.visitPool(DS.G.save).length }));
  A(c.opt === undefined && c.pool === 4 && new RegExp('"l":\\[[12],0,' + ban + '\\]').test(c.x), 'switched back on: snapshot is offered again with the chosen banner line (' + c.x + ')');
  // ── 7. 박물관: 새 판의 첫 방 ──
  await ev(() => { DS.ui.closeAll(); DS.musOpen(); }); await sleep(700);
  c = await ev(() => { const o = document.querySelector('.ov.mus'), rooms = o.querySelectorAll('.musroom'); return { n: rooms.length, t: o.querySelector('#musT').textContent, door: rooms[0].innerText.replace(/\s+/g, ' '), keys: [].map.call(rooms, r => r.dataset.key).join(), sw: document.documentElement.scrollWidth }; });
  A(c.n === 3 && c.keys === 'door,g1,rec' && c.t === '들머리' && /박물관/.test(c.door) && /방으로 가는 문/.test(c.door) && c.sw <= 390, 'a young save still gets an entrance, its first room and the hall of records — ' + c.door.slice(0, 120));
  await shot('mus_first_door');
  await page.click('#musNext'); await sleep(900);
  c = await ev(() => { const o = document.querySelector('.ov.mus'), r = o.querySelector('.musroom[data-key="g1"]'); return { t: o.querySelector('#musT').textContent, at: o.musAt(), txt: r.innerText.replace(/\s+/g, ' '), face: !!r.querySelector('.musframe canvas, .musframe img, .musframe .spr') }; });
  A(c.at === 1 && /1대째의 방/.test(c.t) && /지금 쓰는 방/.test(c.txt) && /시험/.test(c.txt) && c.face && /받침대가 비어 있다/.test(c.txt), 'first room of a young save: the living lord in the frame, a friendly line, empty pedestal — ' + c.txt.slice(0, 140));
  await ev(() => { const t = document.querySelector('#toast'); if (t) t.classList.remove('on'); }); await shot('mus_first_room');
  await ev(() => DS.ui.closeAll());
  // ── 8. 박물관: 세 대를 걸은 판 ──
  const R = await L.edit(page, RICH);
  A(R.gen === 3 && R.picks.length >= 2 && R.bp && R.bp.length === R.picks.length && R.bp[R.bp.length - 2] === 1 && R.bp[R.bp.length - 1] === 2, 'three generations walked; each boon is tagged with the generation that earned it: picks ' + R.picks.join() + ' → ' + JSON.stringify(R.bp));
  await L.closeAll(page);
  await ev(() => { DS.G.quiet = true; DS.ui.closeAll(); DS.enterZone(DS.G.save.town); }); await sleep(600);
  for (let i = 0; i < 6; i++) { await L.closeAll(page); await sleep(700); }      // 세 대를 걸으며 쌓인 소식 · 이야기 창을 모두 넘긴다
  await sleep(2500);
  c = await ev(() => { const a = JSON.stringify(DS.G.save), D = DS.musData(DS.G.save), b = JSON.stringify(DS.G.save); return { same: a === b, rooms: D.rooms.map(r => r.k + (r.g || '')).join(), g1: D.rooms[1], g2: D.rooms[2], rec: D.rooms.filter(r => r.k === 'rec')[0], nem: D.rooms.filter(r => r.k === 'nem')[0] }; });
  A(c.same && c.rooms === 'door,gen1,gen2,gen3,rec,nem', 'museum data is read-only and has a room per generation, the records hall and (with save.nem) a nemesis room: ' + c.rooms);
  A(c.g1.lord && c.g1.lord.n && c.g1.wave && c.g1.wave.w === 14 && c.g1.boons.length === 1 && c.g1.ev.length >= 2 && c.g1.heir.length >= 1 && c.g1.end && c.g2.wave.w === 9 && c.g2.boons.length === 1, 'room 1: lord ' + c.g1.lord.n + ', ' + c.g1.years + ', 「' + c.g1.end + '」, wave ' + c.g1.wave.w + ', boon ' + c.g1.boons[0].n + ', events ' + c.g1.ev.map(e => e.h).join('/') + ', heirloom ' + c.g1.heir[0].n);
  A(c.rec.rec.some(r => r.k === 'wave' && /열네 번/.test(r.v)) && c.rec.rec.some(r => r.k === 'rank') && c.rec.rec.some(r => r.k === 'old') && c.rec.rec.some(r => r.k === 'wk') && c.nem.rows.length === 2 && /아직 들판/.test(c.nem.rows[0].sub) && /한울/.test(c.nem.rows[1].sub), 'records: ' + c.rec.rec.map(r => r.h + ' ' + r.v).join(' · ') + ' | nemeses: ' + c.nem.rows.map(r => r.n + ' (' + r.sub + ')').join(' · '));
  await ev(() => { DS.ui.closeAll(); DS.musOpen('g1'); }); await sleep(1000);
  c = await ev(() => { const o = document.querySelector('.ov.mus'), r = o.querySelector('.musroom[data-key="g1"]'), box = o.querySelector('#musRooms'); return { at: o.musAt(), t: o.querySelector('#musT').textContent, n: o.querySelector('#musN').textContent, txt: r.innerText.replace(/\s+/g, ' '), film: !!r.querySelector('[data-musfilm]'), want: !!(DS.chronFilmGens && DS.chronFilm && DS.chronFilmGens(DS.G.save).some(x => x.g === 1)), sw: document.documentElement.scrollWidth, over: [].some.call(r.querySelectorAll('.musin *'), e => e.getBoundingClientRect().right > innerWidth + 1) }; });
  A(c.at === 1 && c.t === '1대째의 방' && c.n === '2 / 6' && /마지막 물결/.test(c.txt) && /열네 번/.test(c.txt) && /이 대가 남긴 가호/.test(c.txt) && /남긴 유품/.test(c.txt) && c.film === c.want && c.sw <= 390 && !c.over, 'room 1 on screen (film button only when the chronicle package has a film for it: ' + c.want + '): ' + c.txt.slice(0, 200));
  if (c.want) {      // 영상 꾸러미가 함께 있을 때: 단추가 진짜 영상을 연다 · 닫으면 박물관으로 돌아온다
    const ff = await ev(() => { const v = DS.filmForce; DS.filmForce = true; return v; });
    await page.click('.musroom[data-key="g1"] [data-musfilm]'); await sleep(900);
    c = await ev(() => ({ film: !!document.querySelector('.ov.filmov'), sw: document.documentElement.scrollWidth }));
    A(c.film && c.sw <= 390, 'the 「연대기 보기」 button opens the real chronicle film');
    await shot('mus_film');
    await ev(() => { const b = document.querySelector('.ov.filmov [data-close]'); if (b) b.click(); }); await sleep(900);
    c = await ev(f => { DS.filmForce = f; return { film: !!document.querySelector('.ov.filmov'), mus: !!document.querySelector('.ov.mus') }; }, ff);
    A(!c.film && c.mus, 'closing the film returns to the museum');
  }
  await ev(() => { const t = document.querySelector('#toast'); if (t) t.classList.remove('on'); }); await shot('mus_room1');
  await ev(() => { const r = document.querySelector('.musroom[data-key="g1"]'); r.scrollTop = r.scrollHeight; }); await sleep(400);
  await shot('mus_room1_floor');
  await page.click('#musNext'); await sleep(900);
  A(await ev(() => document.querySelector('.ov.mus').musAt() === 2), 'next button walks to room 2');
  await ev(() => { const t = document.querySelector('#toast'); if (t) t.classList.remove('on'); }); await shot('mus_room2');
  await ev(() => document.querySelector('.ov.mus').musGo('g3', true)); await sleep(500);
  await ev(() => { const t = document.querySelector('#toast'); if (t) t.classList.remove('on'); }); await shot('mus_room3_now');
  await ev(() => document.querySelector('.ov.mus').musGo('rec', true)); await sleep(500);
  c = await ev(() => { const o = document.querySelector('.ov.mus'), r = o.querySelector('.musroom[data-key="rec"]'); return { t: o.querySelector('#musT').textContent, txt: r.innerText.replace(/\s+/g, ' '), over: [].some.call(r.querySelectorAll('.musin *'), e => e.getBoundingClientRect().right > innerWidth + 1) }; });
  A(c.t === '기록의 방' && /마지막 물결 최고/.test(c.txt) && /가장 오래 산 사람/.test(c.txt) && /가문의 가호/.test(c.txt) && !c.over, 'hall of records: ' + c.txt.slice(0, 200));
  await shot('mus_records');
  await ev(() => document.querySelector('.ov.mus').musGo('nem', true)); await sleep(500);
  await shot('mus_nemesis');
  // 연대기 영상 꾸러미가 있을 때의 단추 (가짜 문으로): 누르면 그 대를 넘긴다
  c = await ev(() => { DS.ui.closeAll(); window.__film = []; DS.chronFilmGens = function () { return [{ g: 1 }, { g: 2 }]; }; DS.chronFilm = function (s, g, cb) { window.__film.push(g); if (cb) cb(); }; const o = DS.musOpen('g2'); const b = o.querySelector('.musroom[data-key="g2"] [data-musfilm]'), b3 = o.querySelector('.musroom[data-key="g3"] [data-musfilm]'); if (b) b.click(); const r = { b: !!b, b3: !!b3, film: window.__film.join(), t: b ? b.textContent : '' }; delete DS.chronFilmGens; delete DS.chronFilm; return r; });
  A(c.b && !c.b3 && c.film === '2' && c.t === '연대기 보기', 'with the chronicle package present, finished rooms get a 「연대기 보기」 button that plays that generation');
  await sleep(500); await shot('mus_room2_film');
  await page.setViewportSize({ width: 844, height: 390 }); await sleep(900);
  c = await ev(() => { const o = document.querySelector('.ov.mus'); o.musGo('g1', true); const r = o.querySelector('.musroom[data-key="g1"]'); return { sw: document.documentElement.scrollWidth, at: o.musAt(), over: [].some.call(r.querySelectorAll('.musin *'), e => e.getBoundingClientRect().right > innerWidth + 1) }; });
  A(c.sw <= 844 && c.at === 1 && !c.over, 'museum in landscape keeps its room and fits');
  await sleep(400); await shot('mus_room1_land');
  await page.setViewportSize({ width: 390, height: 844 }); await sleep(500);
  await ev(() => { DS.ui.closeAll(); DS.peersFake(null); });
  A(await ev(() => DS.peersNow().length === 0 && DS.visitPool(DS.G.save).length === 0 && DS.peersState() === 'off'), 'without the online runtime there are no peers: personal-best mode, no visitors');
};
