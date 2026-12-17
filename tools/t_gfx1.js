// 2.14.0 시험: 지형 굽기 (tiles.js) — 바둑판 없는 땅 · 빛 굽기(그림자 · 깊은 물 · 용암 빛 · 횃불 · 칸 눈금) · 물가 · 둘째 장(덩이 굽기)이 통째 굽기와 같다 · 계절 · 작은 지도가 쓰는 색
//   H=844 OUT=<폴더> PAGE=$PWD/../dist/test.html node tools/shot.js tools/t_gfx1.js
'use strict';
module.exports = async function (page, shot, L) {
  await page.addInitScript(() => { globalThis.__W3_OFF = 1; }); await page.evaluate(() => { DS.W3 = false; if (DS.luxViewFlush) DS.luxViewFlush(); });      // 5.0: 이 시험은 옛 픽셀 지도 그리기를 본다 (3D 세계는 t_w3500 이 본다)
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  // 지도 하나를 굽고 재는 도우미 (페이지 안)
  await ev(() => {
    window.__gm = function (id, season) {
      var m;
      if (id[0] === 's' && +id.slice(1) > 0) { var s = DS.scn(+id.slice(1)), b = DS.buildScenario(s, 3, 'inf'); m = { rows: b.map, theme: b.theme, seed: s.id }; }
      else { var z = DS.buildZone(id); m = { rows: z.rows, theme: z.theme, seed: z.seed, pois: z.pois }; }
      if (season != null) m.season = season;
      return m;
    };
    window.__px = function (cv) { return new Uint32Array(cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data.buffer); };
    window.__diff = function (a, b) { var x = new Uint8Array(a.buffer), y = new Uint8Array(b.buffer), n = 0; for (var i = 0; i < x.length; i += 4) if (Math.abs(x[i] - y[i]) > 2 || Math.abs(x[i + 1] - y[i + 1]) > 2 || Math.abs(x[i + 2] - y[i + 2]) > 2) n++; return n; };
    window.__lum = function (v) { return (v & 255) * 0.3 + ((v >> 8) & 255) * 0.59 + ((v >> 16) & 255) * 0.11; };
  });
  // ── 모든 들판 · 마을 · 여러 시나리오 땅이 굽힌다 ──
  const all = await ev(() => {
    var out = {}, ids = Object.keys(DS.ZONES).concat(['s3', 's13', 's14', 's15', 's17', 's20', 's21', 's22', 's25', 's30']);
    ids.forEach(function (id) { try { var m = __gm(id), t = performance.now(), cv = DS.paintMap(m, 0); out[id] = { ok: cv.width === m.rows[0].length * 32 && cv.height === m.rows.length * 32, lit: !!(cv._lit && cv._lit.over && cv._lit.over.width === m.rows[0].length * 4), ms: Math.round(performance.now() - t) }; } catch (e) { out[id] = { ok: false, err: String(e) }; } });
    return out;
  });
  A(Object.keys(all).length >= 23 && Object.keys(all).every(k => all[k].ok && all[k].lit), 'every zone, town and scenario theme bakes with a light sheet ' + JSON.stringify(all));
  console.log('bake ms (frame 0): ' + Object.keys(all).map(k => k + ' ' + all[k].ms).join(', '));
  // ── 바둑판이 없다: 평지 칸의 바탕색이 한 가지 ──
  const flat = await ev(() => {
    var m = __gm('dawn'), cv = DS.paintMap(m, 0), src = cv._src, w = m.rows[0].length, set = {}, n = 0;
    for (var y = 0; y < m.rows.length && n < 400; y++) for (var x = 0; x < w && n < 400; x++) {
      if (m.rows[y][x] !== '.') continue; n++;
      var cnt = {}, best = 0, bc = 0; for (var j = 0; j < 16; j++) for (var i = 0; i < 16; i++) { var v = src[(y * 16 + j) * (w * 16) + x * 16 + i]; cnt[v] = (cnt[v] || 0) + 1; if (cnt[v] > best) { best = cnt[v]; bc = v; } }
      set[bc] = (set[bc] || 0) + 1;
    }
    return { n: n, kinds: Object.keys(set).length };
  });
  A(flat.n >= 300 && flat.kinds === 1, 'plain ground has one base colour, no checkerboard ' + JSON.stringify(flat));
  // ── 빛 굽기: 나무 그림자 · 칸 눈금 · 깊은 물 ──
  const lit = await ev(() => {
    var m = __gm('dawn'), cv = DS.paintMap(m, 0), Lt = cv._lit, w = m.rows[0].length, h = m.rows.length, og = Lt.over.getContext('2d'), sh = 0, shN = 0, x, y;
    for (y = 1; y < h - 2 && shN < 30; y++) for (x = 1; x < w - 2 && shN < 30; x++) if (m.rows[y][x] === 'f' && m.rows[y + 1][x] === '.' && m.rows[y + 1][x + 1] === '.') { shN++; if (og.getImageData(Math.round((x + 0.7) * 4), Math.round((y + 1.05) * 4), 1, 1).data[3] > 24) sh++; }
    var p = __px(cv), W = cv.width, cue = 0, cueN = 0;
    for (y = 2; y < h - 2 && cueN < 60; y++) for (x = 2; x < w - 2 && cueN < 60; x++) if (Lt.cue && Lt.cue[y * w + x]) {
      cueN++; var c = __lum(p[(y * 32) * W + x * 32]), r = [__lum(p[(y * 32 + 6) * W + x * 32 + 6]), __lum(p[(y * 32 - 7) * W + x * 32 + 6]), __lum(p[(y * 32 + 6) * W + x * 32 - 7]), __lum(p[(y * 32 - 7) * W + x * 32 - 7])].sort(function (a, b) { return a - b; });
      if (c < (r[1] + r[2]) / 2 - 5) cue++;
    }
    // 깊은 물: 물가에서 네 칸 넘게 떨어진 물은 물가에 붙은 물보다 어둡다
    var deep = [], shal = [];
    function wet(x, y) { return x < 0 || y < 0 || x >= w || y >= h || 'w~='.indexOf(m.rows[y][x]) >= 0; }
    for (y = 4; y < h - 4; y++) for (x = 4; x < w - 4; x++) { if (m.rows[y][x] !== 'w') continue; var d = 9; for (var dy = -4; dy <= 4; dy++) for (var dx = -4; dx <= 4; dx++) if (!wet(x + dx, y + dy)) d = Math.min(d, Math.max(Math.abs(dx), Math.abs(dy))); var a = 0; for (var j = 8; j < 24; j += 5) for (var i = 8; i < 24; i += 5) a += __lum(p[(y * 32 + j) * W + x * 32 + i]); (d >= 4 ? deep : d === 1 ? shal : []).push(a / 16); }
    function avg(a) { return a.reduce(function (s, v) { return s + v; }, 0) / (a.length || 1); }
    return { shN: shN, sh: sh, cueN: cueN, cue: cue, deepN: deep.length, shalN: shal.length, deep: +avg(deep).toFixed(1), shal: +avg(shal).toFixed(1), add: !!Lt.add, lights: Lt.lights };
  });
  A(lit.shN >= 10 && lit.sh >= lit.shN * 0.9, 'trees cast a soft shadow down-right ' + JSON.stringify(lit));
  A(lit.cueN >= 40 && lit.cue >= lit.cueN * 0.75, 'flat ground keeps a faint tile cue at tile corners ' + lit.cue + '/' + lit.cueN);
  A(lit.deepN > 10 && lit.shalN > 20 && lit.deep < lit.shal - 6, 'open water is darker than water near the shore (' + lit.deep + ' < ' + lit.shal + ')');
  A(lit.add && lit.lights >= 2, 'gates get a baked warm light (' + lit.lights + ' lights)');
  // ── 용암 빛 · 던전 횃불 ──
  const glow = await ev(() => {
    var m = __gm('end'), cv = DS.paintMap(m, 0), p = __px(cv), W = cv.width, w = m.rows[0].length, h = m.rows.length, near = [], far = [], x, y;
    function isL(x, y) { return x >= 0 && y >= 0 && x < w && y < h && m.rows[y][x] === 'L'; }
    for (y = 3; y < h - 3; y++) for (x = 3; x < w - 3; x++) { if (m.rows[y][x] !== '.') continue; var d = 9; for (var dy = -3; dy <= 3; dy++) for (var dx = -3; dx <= 3; dx++) if (isL(x + dx, y + dy)) d = Math.min(d, Math.max(Math.abs(dx), Math.abs(dy))); var v = p[(y * 32 + 16) * W + x * 32 + 16]; (d === 1 ? near : d === 9 ? far : []).push((v & 255) - ((v >> 16) & 255)); }
    function avg(a) { return a.reduce(function (s, v) { return s + v; }, 0) / (a.length || 1); }
    var d15 = DS.paintMap(__gm('s15'), 0)._lit;
    return { nearN: near.length, farN: far.length, near: +avg(near).toFixed(1), far: +avg(far).toFixed(1), add: !!cv._lit.add, torch: d15.lights, torchAdd: !!d15.add };
  });
  A(glow.add && glow.nearN > 20 && glow.farN > 20 && glow.near > glow.far + 8, 'ground next to lava glows red-orange (red minus blue ' + glow.near + ' vs ' + glow.far + ')');
  A(glow.torch >= 1 && glow.torchAdd, 'dungeon walls carry torches with a light pool (' + glow.torch + ')');
  // ── 둘째 장: 덩이 굽기 = 통째 굽기, 물결은 두 장이 다르다 ──
  const two = await ev(() => {
    var out = {};
    ['mire', 'end', 'haemil', 's15', 's14'].forEach(function (id) { var m = __gm(id), a = DS.paintMap(m, 0), J = DS.paintMapJob(m, 1, a), n = 0; while (!J.step() && n < 9999) n++; var b = __px(J.cv), f = __px(DS.paintMap(m, 1)); out[id] = { delta: __diff(b, f), anim: __diff(b, __px(a)), dirty: J.dirty || 0, blocks: J.blocks || 0 }; });
    return out;
  });
  A(Object.keys(two).every(k => two[k].delta === 0), 'the second water frame baked in blocks equals a full bake, lighting included ' + JSON.stringify(two));
  A(two.mire.anim > 500 && two.end.anim > 500, 'water and lava still animate between the two frames ' + two.mire.anim + ' / ' + two.end.anim);
  A(two.end.dirty < two.end.blocks * 0.8 && two.s15.dirty <= two.s15.blocks, 'small props do not make every block dirty for the second frame ' + two.end.dirty + '/' + two.end.blocks);
  // ── 계절: 겨울 · 가을 굽기가 되고 봄과 다르다 ──
  const sea = await ev(() => { var a = __px(DS.paintMap(__gm('dawn', 0), 0)), o = {}; [2, 3].forEach(function (se) { var cv = DS.paintMap(__gm('dawn', se), 0); o[se] = { d: __diff(a, __px(cv)), lit: !!cv._lit }; }); return o; });
  A(sea[2].d > 100000 && sea[3].d > 100000 && sea[2].lit && sea[3].lit, 'autumn and winter re-bakes work and look different ' + JSON.stringify(sea));
  // ── 작은 지도가 쓰는 색 이름이 그대로 있다 ──
  const th = await ev(() => { var bad = []; Object.keys(DS.THEMES).forEach(function (k) { ['b', 'road', 'tree', 'hill', 'rock', 'water', 'ford', 'plank', 'wall', 'wallL', 'floor', 'lava', 'swamp', 'ice', 'sand'].forEach(function (c) { if (!/^#[0-9a-f]{6}$/i.test(DS.THEMES[k][c] || '')) bad.push(k + '.' + c); }); }); return { n: Object.keys(DS.THEMES).length, bad: bad }; });
  A(th.n >= 24 && !th.bad.length, 'theme colours the minimap reads are all still there ' + th.bad.join(','));
  // ── 게임 안: 들판에 서면 첫 장이 뜨고, 쉴 때 둘째 장이 채워진다. 작은 지도도 그려진다 ──
  await L.newGame(page, { cls: 'inf', name: '굽기' });
  await L.edit(page, function () { ['tele', 'combat', 'taunt', 'mdead', 'idle', 'stance', 'shade', 'trio'].forEach(function (k) { s.seen[k] = 1; }); s.opt.cine = 'off'; });
  await ev(() => { DS.ui.closeAll(); DS.G.quiet = true; DS.enterZone('dawn'); });
  await sleep(1500); await L.skipStory(page, 3); await ev(() => DS.ui.closeAll());
  let ok = false;
  for (let i = 0; i < 40 && !ok; i++) { ok = await ev(() => { var v = DS.G.view; return !!(v.maps[0] && v.maps[1] && v.maps[1].width === v.maps[0].width); }); if (!ok) await sleep(300); }
  A(ok, 'in the field the second map frame arrives while idle');
  const mm = await ev(() => { var c = document.querySelector('#mini canvas'); if (!c) return null; var d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, set = {}; for (var i = 0; i < d.length; i += 16) set[d[i] + ',' + d[i + 1] + ',' + d[i + 2]] = 1; return { w: c.width, cols: Object.keys(set).length }; });
  A(mm && mm.cols >= 4, 'the minimap still paints its own terrain ' + JSON.stringify(mm));
  await shot('gfx1_dawn');
  await ev(() => { DS.enterZone('end'); }); await sleep(1500); await L.skipStory(page, 3); await ev(() => DS.ui.closeAll()); await sleep(600);
  await shot('gfx1_end');
  await ev(() => { DS.G.quiet = true; DS.ui.closeAll(); DS.startScenario(DS.scn(15)); }); await sleep(1800); await L.skipStory(page, 5); await ev(() => DS.ui.closeAll()); await sleep(600);
  A(await ev(() => { var v = DS.G.view; return !!(v.maps[0] && v.maps[0].width === v.mw * 32); }), 'a dungeon scenario bakes its map');
  await shot('gfx1_dungeon');
};
