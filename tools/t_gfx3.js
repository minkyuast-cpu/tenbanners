// 2.15.0 시험: 유닛과 전투 이펙트의 결 — 새 그림 모드의 매끈한 이펙트(구운 고리 · 충격 별 한 장, 채워 그리는 베기 · 찌르기, 한 획 선 · 번개) · 알갱이 모양과 더한 빛 묶음 ·
//   발밑 표식 한 장(보스 · 정예 · 고른 유닛 · 큰 몸) · 몸의 생기(숨 · 달려들기 · 맞음, 체력 막대는 그대로) · 지역 빛깔과 어두운 땅의 테 · 픽셀 모드 · 가볍게 · 움직임 줄이기는 옛 그대로
//   H=844 OUT=<폴더> PAGE=$PWD/../dist/test.html node tools/shot.js tools/t_gfx3.js
'use strict';
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  await L.newGame(page, { cls: 'inf', name: '결' });
  await L.closeAll(page);
  await ev(() => {
    DS.G.save.opt.speed = 1; DS.Audio.set({ sfx: false, bgm: false }); DS.gfxOpt = DS.gfxOpt || {}; DS.gfxOpt.force = true;      // 시험 기계가 느려 lowFx 가 걸려도 새 이펙트 길을 본다 (느린 기기의 길은 아래에서 따로)
    window.__frame = function (dt) { var V = DS.G.view; V.rLast = performance.now() - 16; V.frame(dt, []); };
    // 줄 세우기: 평평한 판에 가주 하나와 적 여럿 (스스로 움직이지 않는다)
    window.__line = function (theme, mobs, o) {
      o = o || {}; var W = 17, H = 13, rows = [], y, G = DS.G, units = [];
      for (y = 0; y < H; y++) rows.push(new Array(W + 1).join('.'));
      var ch = { cls: 'inf', L: 55, id: 1 }; DS.stdGear(ch, 6); var st = DS.charStats(ch), C = DS.CLASSES.inf;
      units.push({ id: 'c1', side: 'ally', role: 'cmd', cls: 'inf', name: C.name, L: 55, tier: 6, look: ['inf', 6], hp: st.hp, mhp: st.hp, mp: 99, mmp: 99, atk: st.atk, def: st.def, mag: st.mag, res: st.res, spd: st.spd, mv: C.mv, mt: C.mt, rng: st.rng, atkKind: C.atk, dtype: C.dtype, kind: C.kind, tags: [], basic: 1, skills: [], crit: 0, enh: 0, hero: true, x: 3, y: 6, auto: true });
      mobs.forEach(function (m, i) { var e = m.bt ? DS.enemySpec(null, 60, { boss: m.bt, x: m.x, y: m.y, grp: 'b' }) : DS.enemySpec(m.t || m, 60, { x: m.x != null ? m.x : 5 + (i % 5) * 2, y: m.y != null ? m.y : 4 + Math.floor(i / 5) * 3, boss: m.boss }); if (m.boss) e.role = 'boss'; if (m.elite) e.elite = 0; e.hp = e.mhp; units.push(e); });
      var sim = new DS.Sim({ map: rows, units: units, seed: 7, inv: {}, mode: 'scn', mk: function (t, q) { return DS.enemySpec(t, 50, q); } });
      sim.units.forEach(function (u) { u.busy = 1e9; u.aggro = u.side === 'enemy'; u.gauge = 40; if (u.side === 'enemy') u.face = -1; });
      sim.combat = true; G.pause = true; G.quiet = true; G.sim = sim;
      G.view.setScene(sim, { rows: rows, theme: theme, seed: 5 }); G.view.trans = null; G.view.focus = null; G.view.sel = o.sel === false ? null : 'c1'; G.sel = 'c1';
      G.view.time = 10; for (var i = 0; i < 4; i++) __frame(0.05);
      return sim.units.map(function (u) { return u.id; });
    };
    // 그리기 호출을 센다: drawImage · fillRect · stroke · 'lighter' 로 바꾼 횟수 · 그 아래서 그린 장수 · 그릴 때의 세로 배율
    window.__spy = function (fn) {
      var g = DS.G.view.g, o = { img: 0, rect: 0, stroke: 0, fill: 0, sw: 0, lit: 0, imgD: [], rectD: [], tf: [] }, P = CanvasRenderingContext2D.prototype, d = Object.getOwnPropertyDescriptor(P, 'globalCompositeOperation');
      // 폰의 기본 배율은 2나 3일 수 있으므로 몸과 체력 막대의 변화는 그리기 직전 배율을 기준으로 잰다.
      g.drawImage = function () { o.img++; if (d.get.call(g) === 'lighter') o.lit++; o.imgD.push(g.getTransform().d / m0.d); return P.drawImage.apply(g, arguments); };
      g.fillRect = function () { o.rect++; o.rectD.push(g.getTransform().d / m0.d); return P.fillRect.apply(g, arguments); };
      g.stroke = function () { o.stroke++; return P.stroke.apply(g, arguments); };
      g.fill = function () { o.fill++; return P.fill.apply(g, arguments); };
      g.transform = function (a, b, c, e) { o.tf.push([a, e]); return P.transform.apply(g, arguments); };
      Object.defineProperty(g, 'globalCompositeOperation', { configurable: true, get: function () { return d.get.call(g); }, set: function (v) { if (v === 'lighter') o.sw++; d.set.call(g, v); } });
      var m0 = g.getTransform();
      try { g.save(); fn(g); g.restore(); } finally { delete g.drawImage; delete g.fillRect; delete g.stroke; delete g.fill; delete g.transform; delete g.globalCompositeOperation; }
      var m1 = g.getTransform(); o.bal = m0.a === m1.a && m0.d === m1.d && m0.e === m1.e && m0.f === m1.f; o.op = g.globalCompositeOperation; o.smooth = g.imageSmoothingEnabled;
      return o;
    };
    window.__clearFx = function () { var V = DS.G.view; V.parts.length = 0; V.rings.length = 0; V.shapes.length = 0; V.lines.length = 0; V.projs.length = 0; if (V.skClear) V.skClear(); };
    // 이펙트 한 가지를 올리고 V.drawFx 가 그리는 호출을 센다 (빈 판과의 차이)
    window.__fx = function (put) {
      var V = DS.G.view; __clearFx(); var z = __spy(function (g) { V.drawFx(g, 0); }); put(V);
      var n = { parts: V.parts.length, kinds: V.parts.map(function (p) { return p.k; }) }, a = __spy(function (g) { V.drawFx(g, 0); });
      n.img = a.img - z.img; n.rect = a.rect - z.rect; n.stroke = a.stroke - z.stroke; n.fill = a.fill - z.fill; n.sw = a.sw - z.sw; n.lit = a.lit - z.lit; n.bal = a.bal; n.op = a.op; n.smooth = a.smooth; __clearFx(); return n;
    };
    window.__puts = {
      rings: function (V) { [['#ffffff', 9], ['#b181e6', 12], ['#7fdcff', 6]].forEach(function (r) { V.rings.push({ x: 8, y: 6, dur: 0.4, c: r[0], r: r[1], t: 0.2 }); }); },
      gold: function (V) { V.rings.push({ x: 8, y: 6, dur: 0.4, c: '#f6cf57', r: 12, t: 0.2, w: 2 }); },
      slash: function (V) { var o = { k: 'slash', x: 8, y: 6, a: 0.4, s: 1, dur: 0.18, c: '#fff0a0' }; V.shape(o); o.t = 0.09; },
      thrust: function (V) { var o = { k: 'thrust', x: 8, y: 6, a: 0.5, dur: 0.18, c: '#f1ead9' }; V.shape(o); o.t = 0.09; },
      impact: function (V) { var o = { k: 'impact', x: 8, y: 6, dur: 0.22, c: '#ffd24a', r: 8 }; V.shape(o); o.t = 0.1; },
      sigil: function (V) { var o = { k: 'sigil', x: 8, y: 6, dur: 1, c: '#c9a0ff', r: 18 }; V.shape(o); o.t = 0.4; },
      bolt: function (V) { var o = { k: 'bolt', x: 8, y: 6, dur: 0.3, pts: DS.VX.boltPts(8, 6) }; V.shape(o); o.t = 0.03; },
      line: function (V) { V.lines.push({ x0: 5 * 16, y0: 8 * 16, x1: 9 * 16, y1: 7 * 16, c: '#ff4a5e', life: 0.16, t: 0.03, w: 2 }); },
      fire: function (V) { V.burst(8, 6, ['#ff9a3c'], 9, { up: 30, grav: -20, spd: 14, life: 0.9 }); },
      rock: function (V) { V.burst(8, 6, ['#a8754a'], 8, { up: 16, grav: 60, spd: 30, life: 0.6, size: 2 }); },
      leaf: function (V) { V.burst(8, 6, ['#7fe07a'], 8, { spd: 12, life: 0.9 }); },
      smoke: function (V) { V.burst(8, 6, ['#3a2a5a'], 8, { spd: 12, life: 0.9 }); },
      white: function (V) { V.burst(8, 6, ['#ffffff'], 8, { spd: 12, life: 0.9 }); },
      fading: function (V) { V.burst(8, 6, ['#ffffff'], 8, { spd: 12, life: 0.9 }); V.parts.forEach(function (p) { p.t = p.life * 0.9; }); },
      many: function (V) { for (var i = 0; i < 60; i++) V.burst(8, 6, ['#ff9a3c', '#ffffff', '#7fe07a'], 12, { spd: 20, life: 2 }); }
    };
    window.__all = function () { var o = {}; for (var k in __puts) o[k] = __fx(__puts[k]); return o; };
    window.__unit = function (id, times) { var V = DS.G.view, v = V.vu[id], t0 = V.time, out = []; (times || [V.time]).forEach(function (t) { V.time = t; out.push(__spy(function (g) { V.drawUnit(g, v); })); }); V.time = t0; return out; };
  });
  const calls = (o) => o.img + o.rect + o.stroke + o.fill;

  // ── 새 그림 모드: 이펙트는 매끈한 한 장 ──
  A(await ev(() => DS.ART === 'new' && DS.VX.sm() === true), 'the new art mode turns the smooth effect path on');
  const mobs = [{ t: 'orc', x: 6, y: 5, boss: 1 }, { t: 'goblin', x: 9, y: 5, elite: 1 }, { t: 'goblin', x: 11, y: 5 }, { t: 'imp', x: 13, y: 5 }, { t: 'emberSeer', x: 6, y: 8 }, { t: 'demon', x: 9, y: 8 }];
  let ids = await ev((m) => __line('meadow', m), mobs);
  const nw = await ev(() => __all());
  A(nw.rings.img === 3 && nw.rings.rect === 0, 'three hit rings are three sprite draws and no dot loops ' + JSON.stringify([nw.rings.img, nw.rings.rect]));
  A(nw.impact.img === 1 && nw.impact.rect === 0 && nw.impact.fill === 0, 'an impact star is one drawImage ' + JSON.stringify([nw.impact.img, nw.impact.rect]));
  A(['slash', 'thrust'].every(k => nw[k].fill === 3 && nw[k].rect === 0 && nw[k].img === 0 && nw[k].stroke === 0), 'a slash arc and a thrust streak are three filled shapes each (rim, colour, white edge), no squares ' + ['slash', 'thrust'].map(k => k + ' ' + nw[k].fill + '/' + nw[k].rect).join(', '));
  A(nw.sigil.img === 2 && nw.sigil.rect === 6, 'the cast sigil is two sprite layers and six orbiting lights ' + JSON.stringify([nw.sigil.img, nw.sigil.rect]));
  A(nw.bolt.stroke === 2 && nw.bolt.rect === 0 && nw.line.stroke === 2 && nw.line.rect === 0, 'a lightning bolt and a beam line are two strokes each, not rows of squares ' + JSON.stringify([nw.bolt.stroke, nw.bolt.rect, nw.line.stroke, nw.line.rect]));
  A(Object.keys(nw).every(k => nw[k].bal && nw[k].op === 'source-over' && nw[k].smooth === false), 'after the effects the canvas state is back (blend mode, transform, smoothing off for the layers after)');
  // 알갱이 모양
  const kindOk = (o, re) => o.parts > 0 && o.kinds.every(k => re.test(k));
  A(kindOk(nw.fire, /^ember$/) && kindOk(nw.rock, /^shard2?$/) && kindOk(nw.leaf, /^leaf2?$/) && kindOk(nw.smoke, /^puff$/) && kindOk(nw.white, /^dot$/), 'particles pick a shape by what they are: embers rise, rubble is shards, green is leaves, dark is smoke ' + ['fire', 'rock', 'leaf', 'smoke', 'white'].map(k => k + ' ' + nw[k].kinds[0]).join(', '));
  A(['fire', 'rock', 'leaf', 'smoke', 'white'].every(k => nw[k].img === nw[k].parts && nw[k].rect === 0), 'each particle is one sprite draw');
  A(nw.fading.img === 0 && nw.fading.rect === nw.fading.parts, 'a particle about to go out is one faint dot (no sprite)');
  A(nw.fire.sw === 0 && nw.gold.sw === 0 && nw.fire.lit === 0, 'on bright ground nothing is drawn additively (the colours stay true)');
  A(nw.many.parts <= 240 && nw.many.parts >= 200 && nw.many.img <= 130 && nw.many.img >= 72 && nw.many.img + nw.many.rect === nw.many.parts, 'the particle cap holds (' + nw.many.parts + ' of 720 asked) and a crowded field keeps shaped particles near a hundred (' + nw.many.img + ' sprites, the rest plain dots)');
  // 어두운 땅: 불 · 금빛만 더한 빛, 한 묶음으로
  ids = await ev((m) => __line('nether', m), mobs);
  const dk = await ev(() => __all());
  A(dk.fire.sw === 1 && dk.fire.lit === dk.fire.parts && dk.fire.op === 'source-over', 'on dark ground the embers are additive and batched into one blend switch (' + dk.fire.lit + ' sprites, ' + dk.fire.sw + ' switch)');
  A(dk.gold.sw === 1 && dk.gold.lit === 1 && dk.rings.sw === 0 && dk.leaf.sw === 0 && dk.smoke.sw === 0 && dk.white.sw === 0, 'only fire and gold glow: white, violet, green and smoke stay ordinary');
  await shot('gfx3_fx_new');

  // ── 발밑 표식: 한 장 ──
  const dec = await ev(() => { var a = DS.VX.decal('boss', '#ff5a6a', 134, 50), b = DS.VX.decal('boss', '#ff5a6a', 134, 50), px = a.getContext('2d').getImageData(0, 0, a.width, a.height).data, n = 0, mid = px[(a.height / 2 * a.width + a.width / 2) * 4 + 3], top = px[(2 * a.width + a.width / 2) * 4 + 3]; for (var i = 3; i < px.length; i += 4) if (px[i] > 40) n++; return { same: a === b, w: a.width, h: a.height, fill: n / (a.width * a.height), mid: mid, top: top, kinds: ['elite', 'sel', 'grade', 'cast'].every(function (k) { return DS.VX.decal(k, '#f6cf57', 72, 26).width === 72; }) }; });
  A(dec.same && dec.kinds && dec.w === 134 && dec.h === 50 && dec.fill > 0.05 && dec.mid < 80, 'ground decals are cached flat ring sprites baked at screen size, see-through in the middle ' + JSON.stringify(dec));
  ids = await ev((m) => __line('meadow', m), mobs);
  const un = await ev((ids) => ({ hero: __unit(ids[0])[0], boss: __unit(ids[1])[0], elite: __unit(ids[2])[0], mob: __unit(ids[3])[0] }), ids);
  A(Object.keys(un).every(k => un[k].bal && un[k].img >= 1), 'hero, boss, elite and mob draw with the canvas state restored');

  // ── 몸의 생기 ──
  const T = []; for (let i = 0; i < 14; i++) T.push(10 + i * 0.21);
  const lv = await ev((a) => { var ids = a[0], T = a[1], V = DS.G.view, pick = function (id) { return __unit(id, T).map(function (o) { return o.tf.length ? o.tf[o.tf.length - 1] : null; }); };
    var mob = pick(ids[3]), boss = pick(ids[1]), one = __unit(ids[3], [10.4])[0], v = V.vu[ids[3]], hit, lunge, lungeY;
    v.hit = { dx: 1, dy: 0, t: 0.5, k: 2 }; hit = __unit(ids[3])[0].tf.pop(); v.hit = null;
    v.lunge = { dx: 1, dy: 0, t: 0.5 }; lunge = __unit(ids[3])[0].tf.pop(); v.lunge = { dx: 0, dy: 1, t: 0.5 }; lungeY = __unit(ids[3])[0].tf.pop(); v.lunge = null;
    return { mob: mob, boss: boss, hit: hit, lunge: lunge, lungeY: lungeY, imgD: one.imgD, rectD: one.rectD, tf: one.tf }; }, [ids, T]);
  const amp = (l) => Math.max.apply(null, l.map(q => Math.abs(q[1] - 1))), uniq = (l) => new Set(l.map(q => q[1].toFixed(4))).size;
  A(lv.mob.every(q => q) && uniq(lv.mob) >= 10 && amp(lv.mob) > 0.012 && amp(lv.mob) <= 0.0251, 'a standing unit breathes continuously, about 2.5% (' + uniq(lv.mob) + ' distinct scales in 14 frames, peak ' + amp(lv.mob).toFixed(4) + ')');
  A(lv.boss.every(q => q) && amp(lv.boss) <= 0.0301 && uniq(lv.boss) >= 8, 'a boss heaves slowly, at most 3% (' + amp(lv.boss).toFixed(4) + ')');
  A(lv.hit[1] < 0.9 && lv.hit[0] > 1.05, 'a hit squashes the body for a moment ' + JSON.stringify(lv.hit.map(x => +x.toFixed(3))));
  A(lv.lunge[0] > 1.1 && lv.lunge[1] < 0.96 && lv.lungeY[1] > 1.08, 'a lunge stretches the body along the strike ' + JSON.stringify([lv.lunge, lv.lungeY].map(q => q.map(x => +x.toFixed(3)))));
  A(lv.imgD.some(d => Math.abs(d - lv.tf[0][1]) < 1e-6) && lv.rectD.length >= 2 && lv.rectD.every(d => d === 1), 'the body scales from the feet in the same draw, and the HP bar and marks stay unscaled (' + lv.rectD.length + ' rects at scale 1)');
  // 큰 몸
  const bigK = await ev(() => Object.keys(DS.BOSSES).filter(function (k) { return (DS.enemySpec(null, 60, { boss: k, x: 1, y: 1 }).fw || 1) > 1; })[0]);
  const bids = await ev((k) => __line('meadow', [{ bt: k, x: 8, y: 5 }], { sel: false }), bigK);
  const bg = await ev((a) => { var V = DS.G.view, T = a[1], o = __unit(a[0], T); return { tf: o.map(function (q) { return q.tf.length ? q.tf[q.tf.length - 1] : null; }), bal: o.every(function (q) { return q.bal; }), rect: o[0].rect, img: o[0].img, fw: V.vu[a[0]].u.fw }; }, [bids[1], T]);
  A(bg.fw >= 2 && bg.bal && bg.tf.every(q => q) && amp(bg.tf) > 0.01 && amp(bg.tf) <= 0.0301, 'a big boss (' + bigK + ') heaves too, at most 3% (' + amp(bg.tf).toFixed(4) + ') ' + JSON.stringify([bg.fw, bg.bal]));

  // ── 움직임 줄이기 · 가볍게 ──
  const calm = await ev((a) => { DS.gfxOpt = DS.gfxOpt || {}; DS.gfxOpt.calm = true; __frame(0.016); var V = DS.G.view, o = __unit(a[0], a[1]), r = { calmN: V.calmN, tf: o.reduce(function (n, q) { return n + q.tf.filter(function (t) { return t[0] !== 1 || t[1] !== 1; }).length; }, 0), bal: o.every(function (q) { return q.bal; }) }; DS.gfxOpt.calm = null; __frame(0.016); return r; }, [bids[1], T]);
  A(calm.calmN === true && calm.tf === 0 && calm.bal, 'with reduced motion the bodies do not breathe or squash');
  ids = await ev((m) => __line('meadow', m), mobs);
  const calm2 = await ev((a) => { DS.gfxOpt.calm = true; __frame(0.016); var o = __unit(a[0][3], a[1]).concat(__unit(a[0][1], a[1])), n = o.reduce(function (s, q) { return s + q.tf.filter(function (t) { return t[0] !== 1 || t[1] !== 1; }).length; }, 0); DS.gfxOpt.calm = null; __frame(0.016); return n; }, [ids, T]);
  A(calm2 === 0, 'the same for small units and bosses under reduced motion');
  const lite = await ev((a) => { var V = DS.G.view, q0 = DS.G.save.opt.fxq; DS.G.save.opt.fxq = 'lite'; __line('meadow', [{ bt: a[0], x: 8, y: 5 }], { sel: false }); var id = DS.G.sim.units[1].id, o = __unit(id, a[1]), n = o.reduce(function (s, q) { return s + q.tf.filter(function (t) { return t[1] !== 1; }).length; }, 0), r = { lite: V.lite, tf: n, parts: 0 };
    __clearFx(); for (var i = 0; i < 60; i++) V.burst(8, 6, ['#ff9a3c'], 12, { spd: 20, life: 2 }); r.parts = V.parts.length; for (i = 0; i < 6; i++) __frame(0.016); __clearFx(); DS.G.save.opt.fxq = q0; __frame(0.016); r.back = V.lite; return r; }, [bigK, T]);
  A(lite.lite === true && lite.back === false && lite.tf === 0 && lite.parts > 0 && lite.parts <= 240, 'with effects set to light the big body is not rescaled and the particle cap still holds (' + lite.parts + ')');

  // 느린 기기 (lowFx 가 걸린 판): 이펙트는 옛 사각형으로, 발밑 표식과 숨은 그대로
  const slow = await ev((m) => { var ids = __line('meadow', m), V = DS.G.view, r = {}; DS.gfxOpt.force = false; V.lowFx = true; __frame(0.016); r.sm = DS.VX.sm(); r.fx = __all(); r.boss = __unit(ids[1])[0]; V.lowFx = false; DS.gfxOpt.force = true; __frame(0.016); r.back = DS.VX.sm(); return r; }, mobs);
  A(slow.sm === false && slow.back === true && slow.fx.rings.img === 0 && slow.fx.rings.rect > 30 && slow.fx.slash.fill === 0 && slow.fx.fire.kinds.every(k => k === 0) && slow.fx.fire.img === 0, 'on a slow device (lowFx latched) the effects fall back to the cheap pixel squares');
  A(slow.boss.img === un.boss.img && slow.boss.fill === un.boss.fill && slow.boss.rect === un.boss.rect && slow.boss.tf.length >= 1, 'but the ground decal and the breathing stay (they cost no more than before) ' + JSON.stringify([slow.boss.img, slow.boss.fill, slow.boss.rect]));
  // ── 지역 빛깔 · 어두운 땅의 테 ──
  const zv = await ev(() => {
    var V = DS.G.view, th0 = V.theme, o = { names: Object.keys(DS.ART_ZV).sort(), n: 0 }, e = function (s, x) { var u = { sprite: s, side: 'enemy' }; for (var k in x || {}) u[k] = x[k]; return DS.unitSprite(u); };
    o.names.forEach(function (k) { o.n += Object.keys(DS.ART_ZV[k]).length; });
    V.theme = 'lava'; o.lava = e('imp'); o.pal = e('imp', { pal: 'x' }); o.ally = e('imp', { side: 'ally' }); o.seer = e('emberSeer'); o.gob = e('goblin');
    V.theme = 'meadow'; o.meadow = e('imp');
    var diff = function (name, th) { var a = DS.spriteCanvas(name, null, { hd: true }), b = DS.spriteCanvas(name, 'z:' + th, { hd: true }); if (!a || !b || !a.art || !b.art || a.width !== b.width) return -1; var x = a.getContext('2d').getImageData(0, 0, a.width, a.height).data, y = b.getContext('2d').getImageData(0, 0, b.width, b.height).data, n = 0; for (var i = 0; i < x.length; i += 4) if (Math.abs(x[i] - y[i]) + Math.abs(x[i + 1] - y[i + 1]) + Math.abs(x[i + 2] - y[i + 2]) > 24) n++; return n; };
    o.diff = {}; o.names.forEach(function (k) { Object.keys(DS.ART_ZV[k]).forEach(function (th) { o.diff[k + ':' + th] = diff(k, th); }); });
    V.theme = th0; return o;
  });
  A(zv.names.join() === 'darkKnight,demon,gargoyle,ghost,hellhound,imp' && zv.n >= 12 && zv.n <= 20, 'six much-reused late monsters have zone colours, ' + zv.n + ' palettes in all (bounded)');
  A(zv.lava[1] === 'z:lava' && !zv.meadow[1] && zv.pal[1] === 'x' && !zv.ally[1] && !zv.seer[1] && !zv.gob[1], 'the zone colour applies only to those enemies on their late lands (own palettes, allies and the ember seer keep theirs) ' + JSON.stringify([zv.lava, zv.meadow, zv.pal, zv.seer]));
  A(Object.keys(zv.diff).every(k => zv.diff[k] > 60), 'every zone palette really repaints the body ' + JSON.stringify(zv.diff));
  const rimOf = async (theme) => ev((a) => { var ids = __line(a[0], a[1]), V = DS.G.view, f = DS.spriteCanvas, seen = {}, cur = null; DS.spriteCanvas = function (n, p, o) { if (cur && o && o.rim !== undefined) seen[cur] = o.rim; return f.apply(this, arguments); };
    try { ids.forEach(function (id) { cur = id; seen[id] = seen[id] || null; V.drawUnit(V.g, V.vu[id]); }); } finally { DS.spriteCanvas = f; } return { hero: seen[ids[0]], mob: seen[ids[3]], seer: seen[ids[5]] }; }, [theme, mobs]);
  const rS = await rimOf('styx'), rL = await rimOf('lava'), rM = await rimOf('meadow');
  A(rS.mob === 'd' && rS.seer === 'd' && rS.hero === null && rL.mob === 'e' && rM.mob === null, 'enemies get a light rim on dark lands, the ember rim on hot lands, none on bright ones; allies never ' + JSON.stringify([rS, rL, rM]));
  await ev((m) => { __line('lava', m); }, mobs); await shot('gfx3_lava_new');

  // ── 그림 저장고는 넘치지 않는다 ──
  const grow = await ev((m) => { __line('lava', m); var V = DS.G.view, k, i, n1, n2; for (i = 0; i < 90; i++) { if (i % 9 === 0) for (k in __puts) if (k !== 'many') __puts[k](V); __frame(0.016); if (i === 44) n1 = DS.VX.stat().n; } n2 = DS.VX.stat().n; __clearFx(); return { n1: n1, n2: n2, area: DS.VX.stat().area, scale: DS.VX.stat().scale }; }, mobs);
  A(grow.n2 - grow.n1 <= 6 && grow.n2 < 160 && grow.area < 1.5e6 && grow.scale > 1, 'a fight with a selected hero, a boss, elites and every effect settles on a small sprite set (' + grow.n1 + ' then ' + grow.n2 + ' sprites, ' + Math.round(grow.area / 1000) + 'k px, scale ' + grow.scale.toFixed(2) + ')');
  const cache = await ev(() => { var cv = document.createElement('canvas'); cv.width = cv.height = 64; var g = cv.getContext('2d'), n0 = DS.VX.stat().n, i, h; for (i = 0; i < 900; i++) { h = ('00000' + (i * 9973 + 4096).toString(16)).slice(-6); DS.VX.ring(g, '#' + h, 32, 32, 12, 8, false); } return { n0: n0, n1: DS.VX.stat().n }; });
  A(cache.n0 < 200 && cache.n1 <= 701, 'the effect sprite cache stays small in play (' + cache.n0 + ') and flushes itself when flooded (' + cache.n1 + ' after 900 colours)');

  // ── 싸움 한 판을 그대로 돌려 본다 (새 그림) ──
  const run = async (tag) => ev((m) => { __line('nether', m); var V = DS.G.view, k, i; for (i = 0; i < 24; i++) { if (i % 6 === 0) for (k in __puts) if (k !== 'many') __puts[k](V); __frame(0.016); } var r = { parts: V.parts.length, shapes: V.shapes.length, smooth: V.g.imageSmoothingEnabled, op: V.g.globalCompositeOperation, alpha: V.g.globalAlpha }; __clearFx(); return r; }, mobs);
  const r1 = await run('new');
  A(r1.parts > 0 && r1.parts <= 240 && r1.op === 'source-over' && r1.alpha === 1, 'two dozen full frames with every effect run clean in the new art mode ' + JSON.stringify(r1));

  // ── 픽셀 모드: 옛 그림 그대로 ──
  await ev(() => { DS.setArt('pixel'); });
  A(await ev(() => DS.VX.sm() === false), 'pixel mode turns the smooth path off');
  ids = await ev((m) => __line('nether', m), mobs);
  const px = await ev(() => __all());
  A(px.rings.img === 0 && px.rings.rect > 30 && ['slash', 'thrust', 'impact', 'sigil', 'bolt', 'line'].every(k => px[k].img === 0 && px[k].rect > 0 && px[k].stroke === 0 && px[k].fill === 0), 'pixel mode still draws rings, arcs, stars and lines as pixel squares ' + ['rings', 'slash', 'thrust', 'impact', 'sigil', 'bolt', 'line'].map(k => k + ' ' + px[k].rect).join(', '));
  A(['fire', 'rock', 'leaf', 'smoke', 'white'].every(k => px[k].kinds.every(q => q === 0) && px[k].img === 0 && px[k].rect >= px[k].parts) && px.fire.sw === 0 && px.many.parts <= 240, 'pixel particles are squares as before, never additive, same cap');
  A(nw.rings.img + nw.rings.rect < px.rings.rect / 10 && calls(nw.slash) < calls(px.slash) && calls(nw.impact) < calls(px.impact) && calls(nw.bolt) < calls(px.bolt) && calls(nw.line) < calls(px.line), 'the new path makes fewer draw calls than the pixel path for the same effect (rings ' + calls(nw.rings) + ' vs ' + calls(px.rings) + ', slash ' + calls(nw.slash) + ' vs ' + calls(px.slash) + ', bolt ' + calls(nw.bolt) + ' vs ' + calls(px.bolt) + ')');
  const pu = await ev((a) => { var ids = a[0], V = DS.G.view, e = DS.unitSprite({ sprite: 'imp', side: 'enemy' }), o = { boss: __unit(ids[1])[0], elite: __unit(ids[2])[0], hero: __unit(ids[0])[0], zv: e[1] || null, tf: 0 }; __unit(ids[3], a[1]).forEach(function (q) { o.tf += q.tf.filter(function (t) { return t[1] !== 1; }).length; }); return o; }, [ids, T]);
  A(pu.zv === null && pu.tf === 0 && pu.boss.bal && pu.hero.bal, 'pixel mode has no zone repaint and no body scaling');
  A(calls(un.boss) < calls(pu.boss) && calls(un.elite) <= calls(pu.elite) && calls(un.hero) <= calls(pu.hero), 'boss, elite and selection rings cost fewer calls as decals (boss ' + calls(un.boss) + ' vs ' + calls(pu.boss) + ', elite ' + calls(un.elite) + ' vs ' + calls(pu.elite) + ', selected ' + calls(un.hero) + ' vs ' + calls(pu.hero) + ')');
  const pr = await ev((m) => { var ids = __line('styx', m), V = DS.G.view, f = DS.spriteCanvas, rim; DS.spriteCanvas = function (n, p, o) { if (o && o.rim !== undefined) rim = o.rim; return f.apply(this, arguments); }; try { V.drawUnit(V.g, V.vu[ids[3]]); } finally { DS.spriteCanvas = f; } return rim === undefined ? null : rim; }, mobs);
  A(pr === null, 'pixel mode adds no dark-land rim');
  const r2 = await run('pixel');
  A(r2.parts > 0 && r2.parts <= 240 && r2.op === 'source-over' && r2.alpha === 1, 'two dozen full frames run clean in pixel mode ' + JSON.stringify(r2));
  await ev((m) => { __line('lava', m); }, mobs); await shot('gfx3_lava_pixel');
  await ev(() => { DS.setArt('new'); DS.G.pause = false; });
  await sleep(200);
};
