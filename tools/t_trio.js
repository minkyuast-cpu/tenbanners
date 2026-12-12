// 삼합 시험 (390×844): 출전 셋의 짝 · 단계 · 게이지 · 누르면 쓴다(저절로는 안 쓴다) · 몫마다 맞는 사람 · 끝수 · 단계별 덧 · 삼합 효과 · 없는 짝 · 검사 · 칩 · 자세히 · 도감 · 도움말 · 저장 · 물결 · 30번
//   H=844 OUT=<폴더> PAGE=<dist>/test.html node tools/shot.js tools/t_trio.js      (TRIO_SHOTS=폴더 면 보고용 화면을 그 폴더에도)
'use strict';
const fs = require('fs'), path = require('path');
module.exports = async (page, shot, L) => {
  const A = L.assert || ((c, m) => { if (!c) throw new Error(m); console.log('ok ' + m); }), ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  const OUTX = process.env.TRIO_SHOTS; if (OUTX) fs.mkdirSync(OUTX, { recursive: true });
  const snap = async (name) => { const f = await shot(name); if (OUTX) fs.copyFileSync(f, path.join(OUTX, name + '.png')); return f; };
  const fit = async () => ev(() => document.documentElement.scrollWidth <= 390);
  const bad = async (sel) => ev(s => /undefined|NaN|\[object/.test((document.querySelector(s) || document.body).textContent), sel);

  // ── 머리 없이: 열쇠 · 단계 · 검사 · 없는 짝 ──
  let c = await ev(() => ({ chk: DS.trioCheck(), n: Object.keys(DS.TRIO).length, keys: DS.trioKeys().length, k1: DS.trioKey('pike', 'inf', 'arc'), k2: DS.trioKey('xinf', 'pike', 'arc'), k3: DS.trioKey('bm', 'pike', 'arc'), k4: DS.trioKey('inf', 'inf', 'arc'),
    st: [1, 3, 3.9, 4, 6.7, 7, 9.9, 10].map(DS.trioStage), table: DS.trioTable().split('\n').length }));
  // 없는 짝: 120짝이 다 쓰였으니 한 짝을 잠시 빼고 본다
  Object.assign(c, await ev(() => { var k = 'fly+mon+sha', keep = DS.TRIO[k]; delete DS.TRIO[k]; try { return { fb: DS.trioEntry(k).fb, fbName: DS.trioName(k, 2) }; } finally { if (keep) DS.TRIO[k] = keep; } }));
  A(c.chk.length === 0, 'DS.trioCheck() finds no problems in the ' + c.n + ' written trios ' + JSON.stringify(c.chk));
  A(c.n >= 12 && c.keys === 120, '120 keys, ' + c.n + ' written');
  A(c.k1 === 'arc+inf+pike' && c.k2 === 'arc+inf+pike' && c.k3 === 'arc+inf+pike' && c.k4 === null, 'key: sorted class keys, risen / old master count as the house class, duplicates make no trio');
  A(JSON.stringify(c.st) === '[1,1,1,2,2,3,3,4]', 'stage from the average tier (floor): ' + JSON.stringify(c.st));
  A(c.fb === 1 && /합공|연환/.test(c.fbName), 'a missing trio gets a generated fallback (' + c.fbName + ')');
  A(c.table > 15, 'DS.trioTable() prints the shape/time/mech/passive table');
  // 2.12.2 쉬운 말 풀이: 120짝 × 네 단계 모두 글이 나오고 빈 곳 · 영어 · 이상한 값이 없다
  c = await ev(() => { var bad = [], n = 0; DS.trioKeys().forEach(function (k) { for (var st = 1; st <= 4; st++) { var P = DS.trioPlain(k, st), e = DS.TRIO[k]; if (!P) { bad.push(k + ' none'); continue; }
      var all = P.fin.concat(P.ride.map(function (r) { return r.txt; })).concat(DS.trioPasLines(k, st)); n += all.length;
      all.forEach(function (t) { if (!t || /undefined|NaN|null|\[object|「[a-z]+」|[a-z]{3,}/.test(t) || /이가|을를|편가|병가 /.test(t)) bad.push(k + '@' + st + ': ' + t); });
      (e && e.ride || []).forEach(function (r, i) { if (P.ride[i] && P.ride[i].txt === r.txt) bad.push(k + ' ride ' + i + ' not explained: ' + r.txt); });
      if (P.fin.length < 2) bad.push(k + '@' + st + ' finisher has no effect line'); } }); return { n: n, bad: bad.slice(0, 8), nb: bad.length, ex: DS.trioPlain('cav+fly+mar', 4).fin.join(' / ') }; });
  A(c.nb === 0 && c.n > 2000, 'plain words for all 120 trios at every stage (' + c.n + ' lines), e.g. 「' + c.ex + '」 ' + JSON.stringify(c.bad));
  c = await ev(() => { var e = JSON.parse(JSON.stringify(DS.TRIO['arc+inf+pike'])); e.names[1] = '위력 사격'; e.ph.inf = 'nope'; e.shout[0] = '긴 줄표 — 안 됨'; DS.TRIO['zz'] = e; var p = DS.trioCheck(['zz']); delete DS.TRIO['zz'];
    var d = JSON.parse(JSON.stringify(DS.TRIO['cav+fly+inf'])), keep = DS.TRIO['arc+cav+cle']; DS.TRIO['arc+cav+cle'] = d; var q = DS.trioCheck(); if (keep) DS.TRIO['arc+cav+cle'] = keep; else delete DS.TRIO['arc+cav+cle']; return { p: p, q: q.filter(function (x) { return /같다|짝이 쓴다/.test(x); }).length }; });
  A(c.p.length >= 1 && c.q >= 2, 'the validator flags bad keys / text and duplicate recipes, passives and words (' + c.p.length + ', ' + c.q + ')');

  // ── 엔진 판 (페이지 안): 몫마다 맞는 사람 · 끝수 효과 · 단계별 덧 · 없는 짝 ──
  const engine = async (key, Lv, o) => ev(([key, Lv, o]) => {
    var keepE = o && o.fb ? DS.TRIO[key] : null; if (keepE) delete DS.TRIO[key];
    try {
    var W = 20, H = 14, rows = []; for (var y = 0; y < H; y++) rows.push(new Array(W + 1).join('.'));
    var cs = key.split('+'), us = cs.map(function (c, i) { var ch = { cls: c, L: Lv, id: i + 1 }; DS.stdGear(ch, DS.tierOfL(Lv)); var u = DS.cmdSpec(ch, i === 0, null); u.x = 4 + (i === 2 ? 1 : 0); u.y = 6 + (i === 1 ? 1 : 0); u.auto = true; return u; });
    for (var i = 0; i < 8; i++) { var e = DS.enemySpec('goblin', Lv, { x: 9 + (i % 3), y: 5 + (i / 3 | 0) }); e.aggro = true; e.hp = e.mhp = e.mhp * 6; us.push(e); }
    var sim = new DS.Sim({ map: rows, units: us, seed: 9, inv: {}, mode: 'scn' }), T = DS.trioArm(sim);
    sim.update(1); sim.drain(); T.g = 100; sim.combat = true;
    var auto0 = 0; if (o && o.idle) { for (var k = 0; k < 400; k++) { sim.tick(0.05); if (T.n) auto0++; } sim.drain(); }
    var r = sim.trioFire(T.e.fin.at === 'pick' ? { x: 10, y: 6 } : null), evs = [];
    for (var j = 0; j < 400 && (T.run || j < 5); j++) { sim.tick(0.05); Array.prototype.push.apply(evs, sim.drain()); }
    var ph = evs.filter(function (e) { return e.t === 'trioPhase'; }).map(function (e) { var u = sim.byId[e.id]; return [e.cls, u ? DS.trioBase(u.cls) : null, evs.some(function (x) { return x.t === 'skill' && x.id === e.id && x.sk === e.sk; })]; });
    var st = {}, fi = evs.findIndex(function (e) { return e.t === 'trioFin'; }); evs.slice(fi).forEach(function (e) { if (e.t === 'status' && sim.byId[e.id] && sim.byId[e.id].side === 'enemy') st[e.s] = (st[e.s] || 0) + 1; });
    var fin = evs.filter(function (e) { return e.t === 'trioFin'; })[0];
    return { key: T.key, st: T.st, r: r, auto0: auto0, ph: ph, beats: evs.filter(function (e) { return e.t === 'trioBeat'; }).length, hits: evs.filter(function (e) { return e.t === 'hit' && sim.byId[e.id] && sim.byId[e.id].side === 'enemy'; }).length,
      end: evs.some(function (e) { return e.t === 'trioEnd'; }), stat: st, ride: fin ? fin.ride : -1, fb: !!T.e.fb, g: T.g, pas: sim.units.filter(function (u) { return u.trP; }).length };
    } finally { if (keepE) DS.TRIO[key] = keepE; }
  }, [key, Lv, o || {}]);
  c = await engine('arc+inf+pike', 15, { idle: true });
  A(c.auto0 === 0, 'auto battle with a full gauge never fires the 삼합기 by itself (20 s of auto units)');
  A(c.r === true && c.st === 1 && c.ph.length === 3 && c.ph.every(p => p[0] === p[1] && p[2]) && c.ph.map(p => p[0]).join() === 'inf,pike,arc', 'each phase is performed by the right unit, in order: ' + JSON.stringify(c.ph));
  A(c.beats >= 2 && c.hits > 0 && c.end && c.g === 0, 'finisher lands (' + c.beats + ' beats, ' + c.hits + ' hits) and the gauge is spent');
  A(c.ride === 0 && !c.stat.slow, 'stage 1: no rider (the finisher gives no slow — that is the stage 2 rider) ' + JSON.stringify(c.stat));
  const c2 = await engine('arc+inf+pike', 45);
  A(c2.st === 2 && c2.ride === 1 && c2.stat.slow > 0, 'stage 2: the slow rider appears ' + JSON.stringify(c2.stat));
  const c3 = await engine('arc+inf+pike', 75), c4 = await engine('arc+inf+pike', 95);
  A(c3.st === 3 && c3.ride === 2 && c4.st === 4 && c4.ride === 3, 'stage 3 / 4: riders 2 and 3 (' + c3.ride + ', ' + c4.ride + ')');
  c = await engine('fly+mon+sha', 45, { fb: 1 });
  A(c.fb && c.r === true && c.end && c.ph.length === 3 && c.hits > 0, 'a missing trio fires its fallback without errors');
  // 쓰인 짝은 모두 4단계로 한 번씩 (끝수가 나오고 몫 셋이 다 돈다)
  const wrote = await ev(() => Object.keys(DS.TRIO).filter(function (k) { return k !== 'arc+inf+pike'; }).sort()), failed = [];
  for (const k of wrote) { const r = await engine(k, 95); if (!(r.r === true && r.end && r.ph.length === 3 && r.beats >= 1)) failed.push(k + ' ' + JSON.stringify({ r: r.r, end: r.end, ph: r.ph.length, beats: r.beats })); }
  A(failed.length === 0, wrote.length + ' written trios fire at stage 4 (phases, finisher, end)' + (failed.length ? ': ' + failed.join(' | ') : ''));

  // ── 게임: 출전 → 짝 · 단계 · 칩 · 자세히 · 도감 · 도움말 ──
  await L.newGame(page, { cls: 'inf', name: '삼합' });
  const setup = async (lord, two, Lv) => L.edit(page, function () {
    var two = a.two, Lv = a.Lv; DS.charList(s).forEach(function (c) { delete c.down; c.hp = 1; c.mp = 1; }); for (var id = 1; id <= 12; id++) DS.applyClear(s, DS.scn(id));
    two.forEach(function (c) { if (!DS.hasClass(s, c)) DS.houseOpen(s, c); });
    DS.mercTidy(s); DS.charList(s).forEach(function (c) { var b = c.id === s.hero ? c.ps : DS.bearer(s, c); if (b) { b.L = Lv; b.exp = 0; b.hp = 1; } }); if (DS.pSync) DS.pSync(s);
    DS.sortieSet(s, DS.charList(s).filter(function (c) { return two.indexOf(c.cls) >= 0; }).map(function (c) { return c.id; }));
    s.opt.cine = 'off'; s.opt.speed = 1; ['tele', 'combat', 'taunt', 'mdead', 'idle', 'stance', 'shade', 'trio'].forEach(function (k) { s.seen[k] = 1; });
  }, { two: two, Lv: Lv });
  await setup('inf', ['pike', 'arc'], 45);
  c = await ev(() => { var town = !!DS.G.sim.tri; var z = Object.keys(DS.ZONES).filter(function (k) { return !DS.ZONES[k].town; })[0]; DS.enterZone(z); return town; });
  A(c === false, 'no trio in town');
  await sleep(400);
  c = await ev(() => { var t = DS.trioOfSave(DS.G.save), T = DS.G.sim.tri; return { t: t && [t.key, t.st], sim: T && [T.key, T.st], seen: DS.G.save.trio || null, pas: DS.G.sim.units.filter(function (u) { return u.trP; }).map(function (u) { return u.cls; }) }; });
  A(c.t && c.t[0] === 'arc+inf+pike' && c.t[1] === 2 && c.sim && c.sim[0] === 'arc+inf+pike', 'trio key from the sortie, stage 2 at 5단 average ' + JSON.stringify(c));
  A(c.pas.length === 3, 'passive applies to the three fielded commanders (' + c.pas.join() + ')');
  await sleep(500);
  c = await ev(() => DS.G.save.trio || []);
  A(c.indexOf('arc+inf+pike') >= 0, 'fielded trio is marked discovered: ' + JSON.stringify(c));
  // 출전을 바꾸면 삼합 효과가 걷힌다
  c = await L.edit(page, function () { DS.houseOpen(s, 'mag'); DS.mercTidy(s); var ids = DS.charList(s).filter(function (c) { return c.cls === 'mag' || c.cls === 'pike'; }).map(function (c) { return c.id; }); DS.sortieSet(s, ids); DS.charList(s).forEach(function (c) { var b = c.id === s.hero ? c.ps : DS.bearer(s, c); if (b) { b.L = 45; } }); DS.pSync(s); });
  c = await ev(() => { var T = DS.G.sim.tri; return { key: T && T.key, arcP: DS.G.sim.units.filter(function (u) { return u.cls === 'arc' && u.trP; }).length, all: DS.G.sim.units.filter(function (u) { return u.trP; }).map(function (u) { return u.trK; }) }; });
  A(c.key === 'inf+mag+pike' && c.arcP === 0 && c.all.every(k => k === 'inf+mag+pike'), 'sortie changed: old passive removed, new trio applied ' + JSON.stringify(c));
  await setup('inf', ['pike', 'arc'], 45);
  await ev(() => { DS.ui.closeAll(); DS.openMenu('party'); }); await sleep(600);
  c = await ev(() => { var b = document.querySelector('.ov .trchip'); return b ? { t: b.textContent, r: b.getBoundingClientRect().right } : null; });
  A(c && /창벽/.test(c.t) && /2단계/.test(c.t) && c.r <= 390 && await fit(), 'party tab sortie bar shows the chip 「' + (c && c.t) + '」');
  await snap('trio_chip');
  await page.click('.ov .trchip'); await sleep(500);
  c = await ev(() => { var o = [...document.querySelectorAll('.ov.trio')].pop(); return { help: !!o.querySelector('.tr3help'), nx: !!o.querySelector('.tr3nx'), q: !!o.querySelector('[data-trhelp]'), f: !!o.querySelector('[data-pfold="trnext"]'), faces: o.querySelectorAll('.tr3hd .tr3f').length, seq: o.querySelectorAll('.tr3seq > *').length }; });
  A(c.q && c.f && !c.help && !c.nx && c.faces === 3 && c.seq >= 4, '3.0.0: window opens short (how-to behind 「?」, next stage folded), three faces and the four-step order on top ' + JSON.stringify(c));
  await page.click('.ov.trio [data-trhelp]'); await sleep(300); await page.click('.ov.trio [data-pfold="trnext"]'); await sleep(300);
  c = await ev(() => { var o = [...document.querySelectorAll('.ov.trio')].pop(); var R = o.getBoundingClientRect().right, wide = [...o.querySelectorAll('*')].filter(function (x) { return x.getBoundingClientRect().right > R + 0.5; }).map(function (x) { return x.tagName + '.' + x.className; }).slice(0, 5); return o ? { t: o.textContent, sw: o.scrollWidth, w: o.clientWidth, wide: wide } : null; });
  A(c && /삼합 효과/.test(c.t) && /창벽 일제 사격/.test(c.t) && /눌러야/.test(c.t) && /다음 단계/.test(c.t) && /천 자루 창벽/.test(c.t) && /1칸 밀어내요/.test(c.t) && /마무리/.test(c.t) && !/끝수|덧:/.test(c.t) && !c.wide.length && await fit() && !(await bad('.ov.trio')), 'details popup: passive, current 삼합기, tap note, next stage ' + JSON.stringify(c));
  await snap('trio_popup');
  await page.click('.ov.trio [data-triodex]'); await sleep(500);
  c = await ev(() => { var o = [...document.querySelectorAll('.ov.trio')].pop(); return { n: o.querySelectorAll('.trx').length, on: o.querySelectorAll('.trx.on').length, q: [...o.querySelectorAll('.trx:not(.on) b')].every(b => b.textContent === '???'), sw: document.documentElement.scrollWidth }; });
  A(c.n === 120 && c.on >= 1 && c.q && c.sw <= 390, '도감: 120 rows, ' + c.on + ' discovered, the rest ???');
  await snap('trio_dex');
  await ev(() => { DS.ui.closeAll(); DS.openMenu('help'); }); await sleep(500);
  c = await ev(() => { var o = document.querySelector('.ov'); return { t: o.textContent, sw: document.documentElement.scrollWidth }; });
  A(/삼합기/.test(c.t) && /눌러야만 써요/.test(c.t) && c.sw <= 390, 'help tab has the 삼합 entry (used by tapping)');
  await ev(() => { var h = [...document.querySelectorAll('.ov h4')].filter(x => x.textContent === '삼합')[0]; if (h) h.scrollIntoView(); }); await sleep(200);
  await snap('trio_help');
  await ev(() => DS.ui.closeAll());

  // ── 저장: 둥근 길 · 쓰레기 ──
  c = await ev(() => { var s = DS.G.save, a = DS.fixSave(JSON.parse(JSON.stringify(s))), raw = JSON.parse(JSON.stringify(s)); raw.trio = ['inf+pike+arc', 'arc+inf+pike', 'arc+inf+pike', 7, null, 'zz', 'arc+arc+inf', '<b>', 'cav+fly+mar']; var b = DS.fixSave(raw); var r2 = JSON.parse(JSON.stringify(s)); r2.trio = { x: 1 }; var c2 = DS.fixSave(r2); var r3 = JSON.parse(JSON.stringify(s)); r3.trio = 'zz'; var c3 = DS.fixSave(r3);
    return { a: a.trio, b: b.trio, c: c2.trio === undefined, d: c3.trio === undefined }; });
  A(JSON.stringify(c.a).indexOf('arc+inf+pike') >= 0 && JSON.stringify(c.b) === '["arc+inf+pike","cav+fly+mar"]' && c.c && c.d, 'save field round trip and garbage tolerance ' + JSON.stringify(c));

  // ── 단계마다 삼합기 (그림): 세 짝 × 네 단계, 눌러서 쓴다 ──
  const fire = async (tag, lordCls, two, Lv, scn) => {
    await L.newGame(page, { cls: lordCls, name: '삼합' });      // 단계마다 새 판: 앞 싸움에서 쓰러진 사람이 다음 단계의 짝을 깨지 않게
    await ev(() => { DS.G.quiet = true; DS.ui.closeAll(); DS.G.scn = null; DS.enterZone(DS.G.save.town); });
    await setup(lordCls, two, Lv);
    await ev(s => { DS.ui.closeAll(); DS.G.quiet = true; DS.startScenario(DS.scn(s)); }, scn || (Lv < 30 ? 5 : 13));
    await sleep(700); await L.skipStory(page, 5); await sleep(2600);
    await ev(() => { var sim = DS.G.sim; sim.units.forEach(function (u) { if (u.side === 'enemy' && !u.dead) { sim.rouse(u); u.mhp = Math.round(u.mhp * 40); u.hp = u.mhp; } }); sim.tri.g = 100; });      // 4.0.0: 적을 질기게 (기술이 마나만 쓰게 된 뒤로 부대가 삼합기 끝수 전에 싸움을 끝내 버리곤 했다 — 이기면 삼합기는 거기서 멈춘다)
    let w = '';
    for (let i = 0; i < 80; i++) { w = await ev(() => DS.G.sim.trioWhy()); if (!w) break; await sleep(150); }
    const st = await ev(() => DS.G.sim.tri.st);
    if (w) return { ok: false, w, st };
    await ev(() => { window.__trE = []; var sim = DS.G.sim, e0 = sim.emit; sim.emit = function (e) { if (/^trio/.test(e.t)) window.__trE.push(e.t); return e0.call(this, e); }; });
    const rb = await ev(() => { var b = document.getElementById('trioBtn').getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; });
    await page.mouse.click(rb[0], rb[1]);
    if (await ev(() => DS.trioUI.aim)) { const t = await ev(() => { var sim = DS.G.sim, us = sim.trioUnits(), c = sim.trioCluster(us[0]), V = DS.G.view; return c ? V.toScreen ? V.toScreen(c.x, c.y) : null : null; }); if (t) await page.mouse.click(t[0], t[1]); else await ev(() => { var sim = DS.G.sim, c = sim.trioCluster(sim.trioUnits()[0]); DS.trioUI.tap({ x: c.x, y: c.y }); }); }
    const seen = {};
    for (let i = 0; i < 90; i++) {
      const R = await ev(() => { var T = DS.G.sim.tri, R = T && T.run; return R ? { p: R.phase, fin: R.fin, b: !!R.beats, cut: !!document.querySelector('#triocut.on'), plate: !!document.querySelector('#trioplate.on') } : { done: 1 }; });
      if (R.done) break;
      if (R.cut && !seen.cut) { seen.cut = 1; await sleep(380); await snap(tag + '_s' + st + '_cutin'); }
      if (R.p >= 2 && !seen.ph) { seen.ph = 1; await snap(tag + '_s' + st + '_phase'); }
      if (R.plate && !seen.plate) { seen.plate = 1; await sleep(320); await snap(tag + '_s' + st + '_plate'); }
      if (R.b && !seen.fin) { seen.fin = 1; await sleep(250); await snap(tag + '_s' + st + '_finisher'); }
      await sleep(90);
    }
    const evs = await ev(() => window.__trE);
    await ev(() => { DS.G.quiet = true; DS.ui.closeAll(); });
    return { ok: evs.indexOf('trio') >= 0 && evs.indexOf('trioFin') >= 0, st, seen, evs: evs.length };
  };
  for (const [tag, lord, two] of [['changbyeok', 'inf', ['pike', 'arc']], ['simji', 'mag', ['mon', 'cle']], ['gangseup', 'cav', ['fly', 'mar']]]) {
    for (const [Lv, want] of [[15, 1], [45, 2], [75, 3], [95, 4]]) {
      const r = await fire(tag, lord, two, Lv);
      A(r.ok && r.st === want && (want < 3 || r.seen.cut) && (want < 4 || r.seen.plate), tag + ' stage ' + want + ' fired by tap ' + JSON.stringify(r));
    }
  }
  // 별사냥 (칸을 고르는 끝수)
  { const r = await fire('byeolsanyang', 'mag', ['fly', 'arc'], 75); A(r.ok, 'a pick-target trio (별사냥) fires after the second tap ' + JSON.stringify(r)); }

  // ── 마지막 물결 · 30번 마지막 싸움에서도 ──
  await L.newGame(page, { cls: 'inf', name: '물결' });
  await L.edit(page, function () { DS.houseOpenN(s, 4); DS.mercTidy(s); DS.charList(s).forEach(function (c) { var b = c.id === s.hero ? c.ps : DS.bearer(s, c); if (b) { b.L = 60; b.exp = 0; } }); DS.mercTidy(s); DS.pSync(s); for (var id = 1; id <= 30; id++) DS.applyClear(s, DS.scn(id)); s.crest = s.crest || 1; s.opt.cine = 'off'; s.eg.intro = 1; ['tele', 'combat', 'taunt', 'mdead', 'idle', 'stance'].forEach(function (k) { s.seen[k] = 1; }); });
  await ev(() => { DS.ui.closeAll(); DS.standGo(DS.G.save); }); await sleep(600); await L.skipStory(page); await sleep(600);
  for (let i = 0; i < 80; i++) { if (await ev(() => DS.G.stand && DS.G.stand.std.n >= 1)) break; await sleep(100); }
  c = await ev(() => { var sim = DS.G.sim, T = sim.tri; return { std: !!sim.std, key: T && T.key, n: sim.cmds().length }; });
  A(c.std && c.key && c.n > 3, 'stand mode: all houses fight, the trio is the sortie three (' + c.key + ')');
  await ev(() => { DS.G.sim.tri.g = 100; });
  for (let i = 0; i < 60; i++) { if (!(await ev(() => DS.G.sim.trioWhy()))) break; await sleep(150); }
  c = await ev(() => { var w = DS.G.sim.trioWhy(); var r = w ? w : DS.trioUI.press(); return r; });
  for (let i = 0; i < 40 && (await ev(() => !!(DS.G.sim.tri && DS.G.sim.tri.run))); i++) await sleep(150);
  A(c === true || c === 'aim', 'stand mode: 삼합기 fires (' + c + ')');
  await snap('stand');
  await L.newGame(page, { cls: 'inf', name: '새벽' });
  await L.edit(page, function () { DS.houseOpenN(s, 9); DS.mercTidy(s); for (var id = 1; id <= 29; id++) s.cleared[id] = 1; s.crest = true; DS.charList(s).forEach(function (c) { var b = c.id === s.hero ? c.ps : DS.bearer(s, c); if (b) { b.L = 95; b.exp = 0; } }); DS.mercTidy(s); DS.pSync(s); s.opt.cine = 'off'; s.opt.speed = 1; s.items.herb = 20; });
  await ev(() => { DS.G.quiet = true; DS.ui.closeAll(); DS.startScenario(DS.scn(30)); DS.G.sim.hunt = true; });
  await sleep(900); await L.skipStory(page, 30); await ev(() => DS.ui.closeAll());
  c = await ev(() => ({ fin: !!DS.G.sim.fin, key: DS.G.sim.tri && DS.G.sim.tri.key }));
  A(c.fin && c.key, 'scenario 30 final: trio armed (' + c.key + ')');
  let fired = false;
  for (let i = 0; i < 160 && !fired; i++) {
    const r = await ev(() => { var sim = DS.G.sim; if (sim.result) return 'end'; if (sim.tri) sim.tri.g = 100; var w = sim.trioWhy(); if (w) return w; var p = sim.trioPick() ? sim.trioCluster(sim.trioUnits()[0]) : null; return sim.trioFire(p ? { x: p.x, y: p.y } : null); });
    if (r === true) fired = true; else if (r === 'end') break; await sleep(150); await L.skipStory(page, 2);
  }
  for (let i = 0; i < 40 && (await ev(() => !!(DS.G.sim.tri && DS.G.sim.tri.run))); i++) await sleep(150);
  A(fired, 'scenario 30 final: 삼합기 fires without errors');
  await snap('final');
};
