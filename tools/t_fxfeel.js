// 전설 느낌 시험 (390×844): 전설이 일하는 순간 그 자리에 금테 말 · 빛 · 소리가 난다 (엔진 'gearfx' → view.js V.legFx)
//   H=844 OUT=<폴더> PAGE=<…/dist/test.html> node tools/shot.js tools/t_fxfeel.js
//   ① 말 표(DS.LEG_WORD): 전설 칸마다 말이 있고, 2~5 음절 · 「위력」 · 긴 줄표 없음
//   ② 칸마다 작은 판을 세우고 전설을 든 채 일으킨다: 그 칸의 말이 뜬다 (싸움에서 처음이면 그 전설의 그림도) · 같은 판을 전설 없이 세우면 아무 말도 없다
//   ③ 쉼: 잦은 칸(통행세 · 연타 · 달아오름 · 갈기)은 처음 한 번, 그 뒤로 2~3초에 한 번 · 늘 걸린 칸은 바뀔 때만
//   ④ 움직임 줄이기(calm): 흔들림 없이 말은 그대로 · 가볍게(lite): 알갱이가 준다 · 고리 없음
'use strict';
const path = require('path');
module.exports = async (page, shot, L, env) => {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a);
  await L.newGame(page, { cls: 'inf', name: '전설' });
  await L.closeAll(page);
  await ev(() => { DS.G.save.opt.speed = 1; DS.G.save.opt.fxq = ''; DS.gfxOpt = Object.assign(DS.gfxOpt || {}, { calm: false }); DS.Audio.set({ sfx: false, bgm: false }); });
  // ── 무대 ──
  await ev(() => {
    var W = 15, H = 13, F = window.LFX = {};
    F.rows = []; for (var y = 0; y < H; y++) F.rows.push(new Array(W + 1).join('.'));
    F.mkCh = function (n, gid, cls) {
      var S = DS.G.save, h = JSON.parse(JSON.stringify(S.chars[S.hero])), g = gid ? DS.gear(gid) : null;
      h.id = 900 + n; h.cls = cls || (g ? Object.keys(DS.CLS_GEAR).filter(function (c) { return DS.gearFits(c, g); })[0] : 'inf'); h.L = 50; h.down = false;
      DS.stdGear(h, 6); if (g) h[g.slot] = gid; S.chars[h.id] = h; return h;
    };
    F.cmd = function (n, gid, x, y, cls) { var u = DS.cmdSpec(F.mkCh(n, gid, cls), n === 1); u.x = x; u.y = y; u.side = 'ally'; u.auto = true; u.hp = u.mhp = u.mhp * 10; u.mp = u.mmp = Math.max(100, u.mmp || 0); u.crit = 0.06; return u; };
    F.foe = function (x, y, o) { var e = DS.enemySpec((o && o.type) || 'goblin', 45, { x: x, y: y }); e.hp = e.mhp = e.mhp * 20; e.aggro = true; if (o && o.hp) e.hp = o.hp; return e; };
    // o: { gid, cls, foes: [[x,y,{hp}]], pals: [[x,y]], rand }
    F.stage = function (o) {
      var G = DS.G, units = [F.cmd(1, o.gid, 6, 6, o.cls)];
      (o.pals || []).forEach(function (p, i) { units.push(F.cmd(2 + i, null, p[0], p[1])); });
      (o.foes || [[7, 6]]).forEach(function (p) { units.push(F.foe(p[0], p[1], p[2])); });
      var sim = new DS.Sim({ map: F.rows, units: units, seed: 21, inv: {}, mode: 'scn' });
      sim.units.forEach(function (u) { u.busy = 1e9; u.gauge = 100; if (!u.st || typeof u.st !== 'object') u.st = {}; if (u.side === 'enemy') { u.aggro = true; u.face = -1; } });
      sim.combat = true; sim.hunt = true;
      if (o.rand != null) { var rv = o.rand; sim.rand = function () { return rv; }; }
      G.pause = true; G.quiet = true; G.sim = sim;
      G.view.setScene(sim, { rows: F.rows, theme: 'meadow', seed: 5 }); G.view.trans = null; G.view.focus = null; G.view.sel = 'c901'; G.sel = 'c901';
      G.view.legStat = { shown: {}, muted: {}, log: [] };
      F.cur = { sim: sim, a: sim.byId.c901, foes: sim.units.filter(function (u) { return u.side === 'enemy'; }), pals: sim.units.filter(function (u) { return u.side === 'ally' && u.id !== 'c901'; }), gfx: [], seen: {}, ico: {}, maxLive: 0 };
      F.frame(); sim.ev.length = 0;
      return F.cur;
    };
    F.frame = function () {
      var c = F.cur, V = DS.G.view, evs = c.sim.drain(), i, f, live = 0;
      for (i = 0; i < evs.length; i++) if (evs[i].t === 'gearfx') c.gfx.push(evs[i].k);
      V.rLast = performance.now() - 50; var fz = DS.fxFreeze; DS.fxFreeze = false;
      try { V.frame(0.05, evs); } finally { DS.fxFreeze = fz; }
      for (i = 0; i < V.floats.length; i++) { f = V.floats[i]; if (!f.leg) continue; live++; c.seen[f.leg + ':' + f.text] = 1; if (f.ico) c.ico[f.leg] = 1; }
      c.maxLive = Math.max(c.maxLive, live);
    };
    F.step = function (n) { var c = F.cur; for (var i = 0; i < (n || 1); i++) { c.sim.acc = 0; c.sim.tick(0.05); c.sim.units.forEach(function (u) { if (u.busy < 1e8) u.busy = 1e9; }); F.frame(); } };
    F.hit = function (n, gap) { var c = F.cur; for (var i = 0; i < (n || 1); i++) { c.a.gauge = 100; c.sim.attack(c.a, c.foes[0]); c.a.busy = 1e9; F.frame(); F.step(gap || 1); } };
    var ultSelf = Object.keys(DS.ULTS).filter(function (k) { return DS.SKILLS[k] && DS.SKILLS[k].tg === 'self'; })[0];
    // 칸 → [전설, 무대, 일으키기]
    F.CASES = {
      critTwin: ['lance.twin', { rand: 0.01 }, function () { F.hit(1); }],
      grind: ['fist.mill', { rand: 0.5 }, function () { F.hit(3, 4); }],
      quake: ['wand.tormak', { rand: 0.5, foes: [[7, 6], [6, 5]] }, function () { F.hit(4, 4); }],
      shed: ['light.basil', {}, function (c) { c.sim.hurt(c.a, 100, c.foes[0]); F.frame(); }],
      knock: ['fist.tide', { rand: 0.01 }, function () { F.hit(1); }],
      critChain: ['fist.cloud', { rand: 0.01, foes: [[7, 6], [9, 6]] }, function () { F.hit(1); }],
      counter: ['gi.wind', { rand: 0.01 }, function (c) { c.sim.hurt(c.a, 10, c.foes[0]); F.frame(); }],
      undying: ['robe.ghost', {}, function (c) { c.sim.hurt(c.a, c.a.mhp * 2, c.foes[0]); F.frame(); }],
      shieldLow: ['heavy.wyrm', {}, function (c) { c.sim.hurt(c.a, Math.round(c.a.mhp * 0.7), c.foes[0]); F.frame(); }],
      markHit: ['bow.hagen', { rand: 0.5 }, function () { F.hit(1); }],
      moonPhase: ['lance.moon', {}, function () { F.step(4); }],
      killBlast: ['sword.ignar', { rand: 0.5, foes: [[7, 6, { hp: 1 }], [8, 6]] }, function () { F.hit(1); }],
      burnHit: ['sword.kardan', { rand: 0.01 }, function () { F.hit(1); }],
      healCrit: ['gi.isle', { rand: 0.01, pals: [[6, 8]] }, function (c) { c.pals[0].hp = Math.round(c.pals[0].mhp * 0.5); F.hit(1); }],
      ultCleanse: ['gi.sand', { pals: [[6, 8]], foes: [[11, 6]] }, function (c) { var b = c.pals[0]; b.hp = Math.round(b.mhp * 0.5); b.st.poison = { t: 20, p: 3, acc: 0 }; c.a.ult = ultSelf; c.sim.cast(c.a, ultSelf, null, true); c.a.busy = 1e9; F.frame(); }],
      echo: ['staff.echo', { rand: 0.01 }, function (c) { c.sim.cast(c.a, 'bash', c.foes[0], true); c.a.busy = 1e9; F.frame(); }],
      guardAlly: ['heavy.elder', { pals: [[7, 7]], foes: [[8, 7]] }, function (c) { c.sim.hurt(c.pals[0], 100, c.foes[0]); F.frame(); }],
      far: ['staff.orbel', { rand: 0.5, foes: [[10, 6]] }, function () { F.hit(1); }],
      killDrain: ['sword.thirst', { rand: 0.5, foes: [[7, 6, { hp: 1 }], [11, 6]] }, function () { F.hit(1); }],
      wash: ['robe.nuri', { foes: [[12, 6]] }, function () { F.step(170); }],
      toll: ['lance.heron', {}, function () { F.step(130); }],
      stackHit: ['bow.shara', { rand: 0.5 }, function () { F.hit(5, 8); }],
      stand: ['light.tomb', { foes: [[12, 6]] }, function () { F.step(200); }],
      rampUp: ['fist.ember', { foes: [[12, 6]] }, function () { F.step(620); }]
    };
    F.run = function (k, withGear) {
      var C = F.CASES[k], o = Object.assign({}, C[1], { gid: withGear ? C[0] : null }), c = F.stage(o), V = DS.G.view;
      C[2](c); F.step(2);
      var st = V.legStat, words = st.log.filter(function (x) { return x.k === k || (k === 'rampUp' && x.k === 'rampUp'); }).map(function (x) { return x.w; });
      return { k: k, gid: C[0], gfx: c.gfx.filter(function (q) { return q === k; }).length, gfxAll: c.gfx.length, shown: st.shown[k] || 0, muted: st.muted[k] || 0, words: words, seen: Object.keys(c.seen), ico: !!c.ico[k], allShown: st.log.length, maxLive: c.maxLive };
    };
  });
  // 처음 열린 화면에서 전투 표시보다 먼저 장비 효과가 도착할 수 있다.
  const early = await ev(() => {
    const c = LFX.stage({gid:'sword.sun'}), view = DS.G.view;
    const v = view.vu[c.a.id], fight = view.lgFight;
    const hit = () => view.legFx({t:'gearfx',id:c.a.id,k:'firstHit',tid:c.foes[0].id},v,c.a,true,c.sim);
    try {
      delete view.lgFight; delete v.lgFid; delete v.lgT; delete v.lgF;
      hit(); hit();
      view.lgFight = 1; hit();
      return [view.legStat.shown.firstHit,view.legStat.muted.firstHit,view.legStat.log.every(x=>x.first)];
    } finally { view.lgFight = fight; }
  });
  A(early[0]===2 && early[1]===1 && early[2], '첫 전투 직전의 첫 칼, 연속 효과 쉼, 다음 전투에서 다시 표시');
  // ── ① 말 표 ──
  let r = await ev(() => {
    var W = DS.LEG_WORD, bad = [], miss = [], k, keys = DS.LEG_FX.slice(), extra = ['killDrain', 'pierce', 'splash', 'echo', 'exec', 'critX', 'goldUp', 'healUp', 'slay', 'reflect', 'lone', 'killGauge', 'eva', 'immune', 'pair', 'killHp'];
    keys.concat(extra).forEach(function (q) { if (!W[q]) miss.push(q); });
    var all = []; for (k in W) all.push(W[k][0]); all.push('그믐달', '불주먹', '갑옷 부숨');
    all.forEach(function (w) { var n = (w.match(/[가-힣]/g) || []).length; if (n < 2 || n > 5 || /위력|—|–/.test(w)) bad.push(w); });
    return { n: Object.keys(W).length, miss: miss, bad: bad, all: all };
  });
  console.log('WORDS ' + r.all.join(' · '));
  A(!r.miss.length, 'every legendary effect key has a word (' + r.n + ' keys)' + (r.miss.length ? ' missing: ' + r.miss.join(',') : ''));
  A(!r.bad.length, 'words are 2 to 5 syllables, no 「위력」, no dashes' + (r.bad.length ? ' bad: ' + r.bad.join(',') : ''));
  // ── ② 칸마다 ──
  const keys = await ev(() => Object.keys(LFX.CASES));
  const must = ['critTwin', 'grind', 'quake', 'shed', 'knock', 'critChain', 'counter', 'undying', 'shieldLow', 'markHit', 'moonPhase', 'killBlast', 'burnHit', 'healCrit', 'ultCleanse'];
  A(must.every(k => keys.indexOf(k) >= 0) && keys.length >= 15, keys.length + ' keys staged, including the 15 required');
  const fail = [], rows = {};
  const SHOT = { critTwin: 3, quake: 3, killBlast: 3, critChain: 3, ultCleanse: 19, moonPhase: 3, knock: 3, shieldLow: 3, undying: 3 };      // 그 칸 · 일으킨 뒤 몇 틱에 찍나
  for (const k of keys) {
    const a = await ev((k) => LFX.run(k, true), k);
    rows[k] = a;
    const w = await ev((k) => DS.LEG_WORD[k][0], k);
    const ok = a.gfx >= 1 && a.shown >= 1 && a.seen.some(s => s.indexOf(k + ':') === 0);
    console.log('  ' + k.padEnd(11) + a.gid.padEnd(13) + ' gfx ' + String(a.gfx).padStart(2) + ' shown ' + a.shown + ' muted ' + String(a.muted).padStart(2) + ' icon ' + (a.ico ? 'y' : 'n') + '  ' + a.seen.filter(s => s.indexOf(k + ':') === 0).map(s => s.split(':')[1]).join(' / '));
    if (!ok) fail.push(k + ' gfx ' + a.gfx + ' shown ' + a.shown + ' seen ' + a.seen.join(','));
    else if (!a.ico) fail.push(k + ' first time in the fight shows no item icon');
    if (SHOT[k]) {      // 그 순간을 한 장 (다시 일으켜 말이 떠 있을 때)
      const at = await ev(([k, n]) => { var C = LFX.CASES[k]; LFX.stage(Object.assign({}, C[1], { gid: C[0] })); C[2](LFX.cur); LFX.step(n); var s = DS.G.view.screenOf(LFX.cur.a.x, LFX.cur.a.y); return { x: s.x, y: s.y }; }, [k, SHOT[k]]);
      await ev(() => { var st = document.getElementById('lfxHide') || document.head.appendChild(Object.assign(document.createElement('style'), { id: 'lfxHide' })); st.textContent = '#s-game > *:not(#cv) { visibility: hidden !important; }'; });
      const cx = Math.max(0, Math.min(env.W - 300, Math.round(at.x - 150))), cy = Math.max(0, Math.round(at.y - 170));
      await page.screenshot({ path: path.join(env.OUT, 'fx_' + k + '.png'), clip: { x: cx, y: cy, width: 300, height: 240 } });
      await ev(() => { document.getElementById('lfxHide').textContent = ''; });
    }
    const b = await ev((k) => LFX.run(k, false), k);
    if (b.gfxAll || b.allShown || b.seen.length) fail.push(k + ' without the item still drew ' + JSON.stringify({ gfx: b.gfxAll, shown: b.allShown, seen: b.seen }));
    void w;
  }
  A(!fail.length, 'every staged key fires its word (with the item icon the first time) and nothing shows without the item' + (fail.length ? ' :: ' + fail.join(' | ') : ''));
  // ── ③ 쉼 ──
  const t = rows.toll, sh = rows.stackHit, rp = rows.rampUp, sd = rows.stand, ws = rows.wash;
  A(t.gfx >= 6 && t.shown >= 2 && t.shown <= 3 && t.muted >= 3, 'toll: ' + t.gfx + ' ticks in 6.5 s, word shown ' + t.shown + ' times (first, then every 3 s), ' + t.muted + ' muted');
  A(sh.gfx >= 4 && sh.shown === 1 && sh.muted >= 3, 'stackHit: ' + sh.gfx + ' stacks, word once (' + sh.words.join(',') + '), ' + sh.muted + ' muted');
  A(rp.gfx === 6 && rp.shown === 2 && rp.words.join(',') === '달아오름,불주먹', 'rampUp aura: 6 steps in 31 s, words only at the first step and at max (' + rp.words.join(',') + ')');
  A(sd.gfx === 1 && sd.shown === 1, 'stand (석수의 갈기): one word when it reaches max stacks after standing still (' + sd.gfx + ' events in 10 s)');
  A(ws.gfx === 1 && ws.shown === 1, 'wash: one word per 8 s cleanse');
  A(Object.values(rows).every(a => a.maxLive <= 8), 'at most 8 legendary words on screen at once (peak ' + Math.max.apply(null, Object.values(rows).map(a => a.maxLive)) + ')');
  // ── ④ calm · lite ──
  r = await ev(() => {
    var F = LFX, V = DS.G.view, out = {};
    function once(tag) {
      var c = F.stage({ gid: 'wand.tormak' }); F.frame();
      V.shake = 0; var p0 = V.parts.length, r0 = V.rings.length;
      V.handle1({ t: 'gearfx', id: c.a.id, k: 'quake' }, c.sim);
      out[tag] = { shake: V.shake, parts: V.parts.length - p0, rings: V.rings.length - r0, words: V.floats.filter(function (f) { return f.leg === 'quake'; }).length };
    }
    once('normal');
    DS.gfxOpt.calm = true; once('calm'); DS.gfxOpt.calm = false;
    DS.G.save.opt.fxq = 'lite'; once('lite'); DS.G.save.opt.fxq = '';
    return out;
  });
  console.log('CALM/LITE ' + JSON.stringify(r));
  A(r.normal.shake > 0 && r.normal.words === 1, 'normal: quake word with a small shake');
  A(r.calm.shake === 0 && r.calm.words === 1 && r.calm.parts <= r.normal.parts, 'calm: no shake, the word still shows, particles ' + r.calm.parts + ' ≤ ' + r.normal.parts);
  A(r.lite.words === 1 && r.lite.parts < r.normal.parts && r.lite.rings === 0, 'lite: word shows, particles ' + r.lite.parts + ' < ' + r.normal.parts + ', no rings');
  await ev(() => { DS.G.pause = false; });
};
