// 2.15.0 시험: 들판 그리기와 공기 (view.js) — 지역 · 계절의 빛깔(가장자리 그림 한 장) · 매끈한 빛 · 물비늘과 용암 결 · 구름 그림자와 부드러운 안개
//   새 그리기 길이 오류 없이 돌고, 픽셀 그림 · 「가볍게」 · 느린 기기에서는 예전 그리기가 그대로다
//   H=844 OUT=<폴더> PAGE=$PWD/../dist/test.html node tools/shot.js tools/t_gfx2.js
'use strict';
module.exports = async function (page, shot, L) {
  await page.addInitScript(() => { globalThis.__W3_OFF = 1; }); await page.evaluate(() => { DS.W3 = false; if (DS.luxViewFlush) DS.luxViewFlush(); });      // 5.0: 이 시험은 옛 픽셀 지도 그리기를 본다 (3D 세계는 t_w3500 이 본다)
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  await L.newGame(page, { cls: 'inf', name: '빛깔' });
  await L.edit(page, function () { ['tele', 'combat', 'taunt', 'mdead', 'idle', 'stance', 'shade', 'trio'].forEach(function (k) { s.seen[k] = 1; }); s.opt.cine = 'off'; s.opt.fxq = ''; });
  await ev(() => {
    DS.gfxOpt = Object.assign(DS.gfxOpt || {}, { calm: false });
    window.__errs = []; var le = DS.loopErr; DS.loopErr = function (x, w) { window.__errs.push(w + ': ' + (x && x.message)); if (le) return le.apply(this, arguments); };
    // 그리기 호출을 세는 도우미: f 를 도는 동안 drawImage(그림 크기별) · fillRect 수, 끝난 뒤의 붓 상태
    window.__spy = function (f) {
      var v = DS.G.view, g = v.g, di = g.drawImage, fr = g.fillRect, o = { img: 0, rect: 0, sizes: {}, aBy: {}, amax: 0, lighter: 0 };
      g.drawImage = function (im) { o.img++; var k = im.width + 'x' + im.height; o.sizes[k] = (o.sizes[k] || 0) + 1; if (g.globalAlpha > o.amax) o.amax = g.globalAlpha; if (!(g.globalAlpha <= o.aBy[k])) o.aBy[k] = g.globalAlpha; if (g.globalCompositeOperation === 'lighter') o.lighter++; return di.apply(g, arguments); };
      g.fillRect = function () { o.rect++; return fr.apply(g, arguments); };
      try { f(v, g); } finally { delete g.drawImage; delete g.fillRect; }
      o.op = g.globalCompositeOperation; o.alpha = g.globalAlpha; o.smooth = g.imageSmoothingEnabled;
      return o;
    };
    window.__px = function (cv, x, y) { return Array.prototype.slice.call(cv.getContext('2d').getImageData(x, y, 1, 1).data); };
    // 화면 가운데를 그 종류의 칸이 많은 곳으로 (멈춘 채)
    window.__spot = function (chars) {
      var v = DS.G.view, rows = v.map.rows, vw = Math.ceil(v.W / v.k / 16), vh = Math.ceil(v.H / v.k / 16), best = null, bn = -1, x, y, i, j;
      for (y = 0; y + vh <= v.mh; y += 3) for (x = 0; x + vw <= v.mw; x += 3) { var n = 0; for (j = 0; j < vh; j++) for (i = 0; i < vw; i++) if (chars.indexOf(rows[y + j][x + i]) >= 0) n++; if (n > bn) { bn = n; best = [x, y]; } }
      DS.G.pause = true; v.focus = null; v.pan = { x: 0, y: 0 }; v.cam.x = best[0] * 16; v.cam.y = best[1] * 16; v.snap = false; return bn;
    };
  });
  const enter = async (id) => { await ev((id) => { DS.G.pause = false; DS.ui.closeAll(); DS.G.quiet = true; DS.enterZone(id); }, id); await sleep(1500); await L.skipStory(page, 3); await ev(() => { DS.ui.closeAll(); DS.gfxOpt.force = 1; }); await sleep(400); };

  // ── 11. 지역의 빛깔: 한 장 · 옅게 · 어두운 땅은 더 어두워지지 않는다 ──
  const vg = await ev(() => {
    var W = DS.gfxWorld, out = { themes: 0, bad: [], max: 0 }, OLD = { styx: 0.42, swamp: 0.4, rot: 0.4, plague: 0.4, nether: 0.44, palace: 0.4, blood: 0.42, lava: 0.46, volcano: 0.42, tomb: 0.36 };
    Object.keys(W.VIG).forEach(function (th) {
      [null, 0, 1, 2, 3].forEach(function (se) {
        var cv = W.vignette(th, se); if (!cv || cv.width !== 64 || cv.height !== 64) { out.bad.push(th + ' size'); return; }
        var top = __px(cv, 32, 18), mid = __px(cv, 32, 30), bot = __px(cv, 32, 42), a = Math.max(top[3], mid[3], bot[3]) / 255; if (a > out.max) out.max = a;      // 가운데 둥근 자리 (가장자리 어둠이 닿지 않는 곳)의 빛깔만
        if (mid[3] < 4) out.bad.push(th + ':' + se + ' no tint'); if (a > 0.105) out.bad.push(th + ':' + se + ' tint ' + a.toFixed(3));
        if (OLD[th]) { var c = __px(cv, 1, 1)[3] / 255; if (c > OLD[th] + 0.02) out.bad.push(th + ' corner darker ' + c.toFixed(2)); }
      });
      out.themes++;
    });
    var g0 = W.vignette('grass', 0), g3 = W.vignette('grass', 3), l0 = W.vignette('lava', null), l3 = W.vignette('lava', 3), a = __px(g0, 32, 20), b = __px(g3, 32, 20);
    out.seasonDiff = Math.abs(a[0] - b[0]) + Math.abs(a[2] - b[2]); out.winterCool = b[2] > b[0]; out.springWarm = a[0] > a[2]; out.noSeason = l0 === l3; out.cached = W.vignette('grass', 0) === g0;
    var lv = __px(l0, 32, 42), lt = __px(l0, 32, 18); out.lavaWarm = lv[0] > lv[2] * 2 && lv[3] >= lt[3];
    return out;
  });
  A(vg.themes >= 24 && !vg.bad.length, 'every theme has a 64x64 grade sheet, tint at most about 10% (max ' + vg.max.toFixed(3) + '), dark zones not darker than before ' + JSON.stringify(vg.bad));
  A(vg.seasonDiff > 20 && vg.winterCool && vg.springWarm && vg.noSeason && vg.cached && vg.lavaWarm, 'seasons shift the grade on temperate land only (winter cool, spring warm), lava stays warm from below ' + JSON.stringify(vg));

  await enter('dawn');
  let st = await ev(() => { var v = DS.G.view; return { vig: !!(v.vig && v.vig.width === 64), same: v.vig === DS.gfxWorld.vignette(v.theme, v.map.season), lit: !!(v.maps[0] && v.maps[0]._lit), clouds: v.clouds ? v.clouds.length : 0, theme: v.theme, season: v.map.season }; });
  A(st.vig && st.same && st.lit, 'the field uses the grade sheet for its theme and season, and the baked map keeps its light sheet ' + JSON.stringify(st));
  // 그리기는 그대로 한 번: 프레임 하나에서 가장자리 그림은 미리 늘여 둔 한 장을 보간 없이 (64×64 를 프레임마다 늘이지 않는다). gfxOpt.fit = 0 이면 예전처럼 바로 늘인다
  let fr = await ev(() => {
    var v = DS.G.view, g = v.g, di = g.drawImage, o = { fit: 0, raw: 0, smooth: null }; v.lowHp = 0; v.frame(0.016, []);
    g.drawImage = function (im) { if (im === v.vigS) { o.fit++; o.smooth = g.imageSmoothingEnabled; } else if (im === v.vig) o.raw++; return di.apply(g, arguments); };
    try { v.frame(0.016, []); o.w = v.vigS && v.vigS.width; o.cw = v.cv.width; o.of = v.vigS && v.vigS._of === v.vig; var keep = v.vigS; v.frame(0.016, []); o.kept = v.vigS === keep && o.fit === 2;
      DS.gfxOpt.fit = 0; var f0 = o.fit; v.frame(0.016, []); o.old = o.raw === 1 && o.fit === f0; delete DS.gfxOpt.fit; } finally { delete g.drawImage; }
    var a = __px(v.vigS, v.vigS.width >> 1, v.vigS.height >> 1), b = __px(v.vig, 32, 32), c = __px(v.vigS, 1, 1), d = __px(v.vig, 0, 0); o.match = Math.abs(a[3] - b[3]) <= 2 && Math.abs(c[3] - d[3]) <= 6;
    return o;
  });
  A(fr.fit === 2 && fr.raw === 1 && fr.smooth === false && fr.w === Math.ceil(fr.cw / 2) && fr.of && fr.kept && fr.old && fr.match, 'one frame blits one pre-fitted grade sheet without smoothing (built once, same picture as the 64x64 sheet); gfxOpt.fit = 0 gives the old direct stretch ' + JSON.stringify(fr));
  // 계절이 바뀌면 빛깔도 바뀐다
  const sea = await ev(async () => { var v = DS.G.view, o = DS.seasonNow, v0 = v.vig; DS.seasonNow = function () { return 2; }; v.seaT = -9; await new Promise(r => setTimeout(r, 400)); var r = { season: v.map.season, changed: v.vig !== v0, is: v.vig === DS.gfxWorld.vignette('grass', 2) }; DS.seasonNow = function () { return 0; }; v.seaT = -9; await new Promise(r => setTimeout(r, 400)); DS.seasonNow = o; r.back = v.map.season; return r; });
  A(sea.season === 2 && sea.changed && sea.is && sea.back === 0, 'a season change rebuilds the grade with the map ' + JSON.stringify(sea));

  // ── 10. 빛: 새 그림은 매끈한 둥근 빛, 픽셀 그림은 예전 디더. 수와 상한은 그대로 ──
  const gl = await ev(() => {
    var W = DS.gfxWorld, lv = function (cv) { var d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data, s = {}, n = 0, sum = 0; for (var i = 3; i < d.length; i += 4) { if (!s[d[i]]) { s[d[i]] = 1; n++; } sum += d[i]; } return { w: cv.width, levels: n, mean: sum / (d.length / 4) / 255, mid: d[((cv.height >> 1) * cv.width + (cv.width >> 1)) * 4 + 3], edge: d[3] }; };
    var a = lv(W.glowTex('#ff9a3c')), art = DS.ART; DS.setArt('pixel'); var b = lv(W.glowTex('#ff9a3c')); DS.setArt(art);
    var v = DS.G.view; v.lights.length = 0; for (var i = 0; i < 60; i++) v.light(v.cam.x + 100, v.cam.y + 200, 20, '#ff9a3c', 0.5, 0.5);
    return { soft: a, px: b, cap: v.lights.length, same: W.glowTex('#ff9a3c') !== null && DS.ART === art };
  });
  A(gl.soft.w === 96 && gl.soft.levels > 40 && gl.soft.mid > 230 && gl.soft.edge === 0, 'new art: glow is a smooth 96 px radial sprite ' + JSON.stringify(gl.soft));
  A(gl.px.w === 24 && gl.px.levels <= 6, 'pixel art: glow stays the dithered 24 px sprite ' + JSON.stringify(gl.px));
  A(Math.abs(gl.soft.mean - gl.px.mean) < 0.06 && gl.cap === 40, 'same light energy as before (mean alpha ' + gl.soft.mean.toFixed(3) + ' vs ' + gl.px.mean.toFixed(3) + ') and the 40-light cap holds');
  const dl = await ev(() => {
    var v = DS.G.view, run = function () { v.lights.length = 0; for (var i = 0; i < 12; i++) v.light(v.cam.x + 60 + i * 8, v.cam.y + 200, 20, '#ff9a3c', 0.5, 0.5); v.g.imageSmoothingEnabled = false; return __spy(function (v, g) { v.drawLights(g, 0.016); }); };
    var a = run(), art = DS.ART; DS.setArt('pixel'); var b = run(); DS.setArt(art); v.lights.length = 0; return { soft: a, px: b };
  });
  A(dl.soft.img === 12 && dl.px.img === 12 && dl.soft.lighter === 12 && dl.soft.sizes['96x96'] === 12 && dl.px.sizes['24x24'] === 12, 'drawLights: one additive blit per light in both art modes ' + JSON.stringify([dl.soft.sizes, dl.px.sizes]));
  A(dl.soft.op === 'source-over' && dl.soft.alpha === 1 && dl.soft.smooth === false && dl.px.smooth === false, 'drawLights restores the canvas state');

  // ── 15. 물: 줄기마다 흘러가는 빛줄 (새 그림) · 예전 물비늘 (픽셀 그림) ──
  const wn = await ev(() => __spot('w~'));
  const wa = await ev(() => { var v = DS.G.view; v.time = 20; v.g.setTransform(v.dpr * v.k, 0, 0, v.dpr * v.k, 0, 0); var a = __spy(function (v, g) { v.drawWater(g); }), art = DS.ART; DS.setArt('pixel'); var b = __spy(function (v, g) { v.drawWater(g); }); DS.setArt(art); return { soft: a, px: b, wet: v.wetN }; });
  A(wn > 100 && wa.soft.img > 5 && wa.soft.img <= 96 && wa.soft.rect === 0 && wa.soft.sizes['96x12'] === wa.soft.img, 'new art: water highlights are run-merged glint sprites, capped (' + wa.soft.img + ' blits over ' + wn + ' wet tiles on screen)');
  A(wa.px.img === 0 && wa.px.rect > wn / 4, 'pixel art: the old per-tile ripples still draw (' + wa.px.rect + ' rects)');
  A(wa.soft.img < wa.px.rect && wa.soft.op === 'source-over' && wa.soft.alpha === 1 && wa.soft.amax <= 0.61, 'fewer draw calls than before and the canvas state is restored ' + JSON.stringify({ img: wa.soft.img, rect: wa.px.rect, amax: wa.soft.amax }));
  // 물가는 건드리지 않는다: 빛줄은 줄기 안쪽 2px 에만
  const shore = await ev(() => {
    var v = DS.G.view, g = v.g, di = g.drawImage, bad = 0, n = 0; v.g.setTransform(1, 0, 0, 1, 0, 0);
    g.drawImage = function (im, x, y, w, h) { n++; var ty = Math.floor(y / 16), x0 = Math.floor(x / 16), x1 = Math.floor((x + w) / 16), yy = Math.floor((y + h) / 16); if (yy !== ty || !v.wet[ty * v.mw + x0] || !v.wet[ty * v.mw + x1] || x - x0 * 16 < 0) bad++; for (var q = x0; q <= x1; q++) if (!v.wet[ty * v.mw + q]) bad++; };
    try { for (var t = 0; t < 40; t++) { v.time = 20 + t * 0.7; v.drawWater(g); } } finally { delete g.drawImage; }
    return { n: n, bad: bad };
  });
  A(shore.n > 200 && shore.bad === 0, 'every glint stays inside its water run and tile row over time (' + shore.n + ' checked)');
  await shot('gfx2_water');
  // 구름 그림자: 트인 땅에만 · 가볍게 / 느린 기기 / 픽셀 그림에서는 없다
  const cl = await ev(() => {
    var v = DS.G.view, o = {}, put = function () { v.clouds.forEach(function (c, i) { c.x = v.cam.x + 20 + i * 5; c.y = v.cam.y + 150; }); };
    var run = function () { put(); return __spy(function (v, g) { v.drawAmbient(g, 0.016); }); }, n128 = function (r) { return r.sizes['128x80'] || 0; };
    o.n = v.clouds.length; var r = run(); o.rich = n128(r); o.amax = r.aBy['128x80'] || 0; o.state = r.op + r.alpha;      // 5.4.1: 구름 그림자만 잰다 (바닥 빛은 따로 그린다)
    v.clouds[0].x = v.cam.x - 5000; r = __spy(function (v, g) { v.drawAmbient(g, 0.016); }); o.cull = n128(r);
    v.lowFx = true; DS.gfxOpt.force = 0; o.low = n128(run()); v.lowFx = false; DS.gfxOpt.force = 1;
    DS.G.save.opt.fxq = 'lite'; o.lite = n128(run()); DS.G.save.opt.fxq = '';
    var art = DS.ART; DS.setArt('pixel'); o.px = n128(run()); DS.setArt(art);
    DS.gfxOpt.calm = true; v.calmN = true; put(); var x0 = v.clouds[0].x; v.drawAmbient(v.g, 0.5); o.calmStill = v.clouds[0].x === x0; DS.gfxOpt.calm = false; v.calmN = false; v.drawAmbient(v.g, 0.5); o.moves = v.clouds[0].x > x0;
    return o;
  });
  A(cl.n >= 1 && cl.n <= 6 && cl.rich === cl.n && cl.cull === cl.n - 1 && cl.amax <= 0.16, 'open field: ' + cl.n + ' cached cloud shadows, drawn only when on screen, at most 16% dark ' + JSON.stringify(cl));
  A(cl.low === 0 && cl.lite === 0 && cl.px === 0 && cl.calmStill && cl.moves && cl.state === 'source-over1', 'cloud shadows are off on slow devices, in lite mode and in pixel art, and stand still with reduced motion');
  await ev(() => { var v = DS.G.view; v.clouds.forEach(function (c, i) { c.x = v.cam.x + 30 + i * 60; c.y = v.cam.y + 180 + i * 90; }); }); await sleep(300);
  await shot('gfx2_clouds');
  // 느린 기기: 덧그림(물 · 빛)은 예전처럼 꺼진다
  const low = await ev(() => { var v = DS.G.view, n = 0, w = v.drawWater, l = v.drawLights; v.drawWater = function () { n++; }; v.drawLights = function () { n++; }; v.lowFx = true; DS.gfxOpt.force = 0; v.frame(0.016, []); var a = n; v.lowFx = false; v.frame(0.016, []); delete v.drawWater; delete v.drawLights; DS.gfxOpt.force = 1; return [a, n]; });
  A(low[0] === 0 && low[1] === 2, 'the slow-device gate still switches water and lights off ' + JSON.stringify(low));

  // 붉은 가장자리 (대장이 위태로울 때)도 미리 늘여 둔 한 장
  const red = await ev(() => { var v = DS.G.view, g = v.g, di = g.drawImage, n = 0, raw = 0; v.lowHp = 1; g.drawImage = function (im) { if (im === v.redS) n++; else if (v.redVig && im === v.redVig) raw++; return di.apply(g, arguments); }; try { v.frame(0.016, []); v.frame(0.016, []); } finally { delete g.drawImage; } v.lowHp = 0; return { n: n, raw: raw, ok: !!(v.redS && v.redS._of === v.redVig) }; });
  A(red.n === 2 && red.raw === 0 && red.ok, 'the low-HP red edge also uses a pre-fitted sheet ' + JSON.stringify(red));

  // ── 14. 안개: 어두운 늪은 부드러운 자락 (새 그림) · 네모 띠 (가볍게 · 픽셀) · 구름 그림자 없음 ──
  await enter('mire');
  const fog = await ev(() => {
    var v = DS.G.view, o = { clouds: v.clouds, amb: v.ambA && v.ambA[0], theme: v.theme }, run = function () { return __spy(function (v, g) { v.drawAmbient(g, 0.016); }); };
    v.rain = []; var r = run(); o.soft = r.sizes['96x32'] || 0; o.softRect = r.rect; o.amax = r.aBy['96x32'] || 0;
    DS.G.save.opt.fxq = 'lite'; r = run(); o.lite = r.sizes['96x32'] || 0; o.liteRect = r.rect; DS.G.save.opt.fxq = '';
    var art = DS.ART; DS.setArt('pixel'); r = run(); o.px = r.sizes['96x32'] || 0; o.pxRect = r.rect; DS.setArt(art);
    return o;
  });
  A(fog.amb === 'fog' && fog.clouds === null && fog.soft === 7 && fog.softRect <= 15 && fog.amax < 0.45, 'swamp fog: seven soft wisps from one cached sprite, no cloud shadows in a dark zone ' + JSON.stringify(fog));
  A(fog.lite === 0 && fog.px === 0 && fog.liteRect >= 7 && fog.pxRect >= 7, 'lite mode and pixel art keep the old fog bands');
  await shot('gfx2_mire');
  const dark = await ev(() => { var v = DS.G.view; v.time = 30; v.lights.length = 0; v.g.imageSmoothingEnabled = false; var r = __spy(function (v, g) { v.drawLights(g, 0.016); }); return { n: r.img, lighter: r.lighter, op: r.op }; });
  A(dark.n >= 1 && dark.n === dark.lighter && dark.op === 'source-over', 'dark zone: the party lantern and gate torches still glow (' + dark.n + ' additive blits)');

  // ── 15. 용암: 결과 둥근 거품 (새 그림) · 예전 거품 (픽셀) ──
  await enter('end');
  const ln = await ev(() => __spot('L'));
  const la = await ev(() => { var v = DS.G.view; v.time = 20; v.g.setTransform(v.dpr * v.k, 0, 0, v.dpr * v.k, 0, 0); var a = __spy(function (v, g) { v.drawWater(g); }), art = DS.ART; DS.setArt('pixel'); var b = __spy(function (v, g) { v.drawWater(g); }); DS.setArt(art); return { soft: a, px: b, lavaN: v.lavaN, clouds: v.clouds }; });
  A(ln > 60 && la.lavaN > 0 && la.soft.sizes['112x24'] > 0 && la.soft.lighter === la.soft.sizes['112x24'] && la.soft.rect === 0 && la.soft.op === 'source-over', 'new art: lava veins are additive strips over the lava runs, bubbles are sprites ' + JSON.stringify(la.soft.sizes));
  A(la.px.img === 0 && la.px.rect > 20 && la.soft.img < la.px.rect && la.clouds === null, 'pixel art keeps the old lava bubbles, and the new path uses fewer calls (' + la.soft.img + ' vs ' + la.px.rect + ')');
  await shot('gfx2_lava');

  // ── 여러 땅을 돌며 프레임이 오류 없이 돈다 (새 그림 · 픽셀 그림 · 가볍게) ──
  for (const id of ['coast', 'desert', 'spire', 'haemil']) {
    await enter(id);
    const r = await ev(async () => { var v = DS.G.view, art = DS.ART; DS.G.pause = false; await new Promise(r => setTimeout(r, 350)); DS.setArt('pixel'); await new Promise(r => setTimeout(r, 250)); DS.setArt(art); DS.G.save.opt.fxq = 'lite'; await new Promise(r => setTimeout(r, 250)); DS.G.save.opt.fxq = ''; return { vig: !!v.vig, clouds: v.clouds ? v.clouds.length : 0, theme: v.theme }; });
    A(r.vig, id + ' (' + r.theme + ') renders in new, pixel and lite modes, clouds ' + r.clouds);
  }
  // 시나리오 (굴 속): 구름 그림자가 없다
  await ev(() => { DS.G.pause = false; DS.G.quiet = true; DS.ui.closeAll(); DS.startScenario(DS.scn(13)); }); await sleep(1500); await L.skipStory(page, 4); await ev(() => DS.ui.closeAll()); await sleep(500);
  const sc = await ev(() => { var v = DS.G.view; return { theme: v.theme, clouds: v.clouds, vig: !!v.vig }; });
  A(sc.vig && sc.clouds === null, 'a tomb scenario has its grade and no cloud shadows ' + JSON.stringify(sc));
  const errs = await ev(() => window.__errs);
  A(errs.length === 0, 'no draw errors were swallowed by the loop ' + JSON.stringify(errs.slice(0, 3)));
};
