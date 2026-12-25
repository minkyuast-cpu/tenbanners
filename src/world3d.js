// 따끄쎄이버 — 5.0 「입체 세계」: 지도를 픽셀 타일 대신 3D 로 렌더한 땅 무늬와 조각(나무 · 언덕 · 산 · 건물 · 소품)으로 굽는다.
//   고급 차림(DS.LUX)에서만. 그림은 assets/bl/tx_*.webp(땅 무늬: 잿빛 결 → 그 땅의 빛깔로 물들인다) · sp_*_b/_t.webp(조각: 제 빛깔 층 + 물들일 층).
//   만든 곳: tools/blender/world*.py (world_lib.py 의 같은 카메라 · 같은 빛). 조각의 틀: small = 가로 2칸에 원점이 (50%, 78%), big = 가로 4칸에 원점이 (50%, 72%).
//   DS.w3On(m) 이 참이면 tiles.js 의 DS.paintMap 이 DS.w3Paint(m, frame) 을 부른다. 그림이 아직 안 읽혔으면 옛 그림으로 굽고, 읽히면 지도를 다시 굽는다.
//   지도의 칸 · 길 · 규칙은 그대로다 (m.rows 를 읽기만 한다). 예전 그림 느낌에서는 한 점도 바뀌지 않는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var TT = null;      // tiles.js 의 도우미 (DS.w3T)
if (globalThis.__W3_OFF) DS.W3 = false;      // 시험용 스위치: 옛 지도 그리기를 검사하는 시험은 page.addInitScript 로 이것을 켠다
function mk(w, h) { var c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }
// 그 땅의 맨바닥 무늬
var GROUND = { grass: 'grass', meadow: 'grass', lake: 'grass', highland: 'grass', ruins: 'grass', jungle: 'grass', sky: 'grass', coast: 'sand', isle: 'sand', desert: 'sand', canyon: 'sand', tomb: 'sand',
  moon: 'rock', war: 'dirt', swamp: 'mud', styx: 'mud', nether: 'rock', palace: 'cobble', lava: 'rock', blood: 'dirt', volcano: 'rock', rot: 'mud', plague: 'dirt', snow: 'snow' };
var TEX = ['grass', 'dirt', 'sand', 'cobble', 'rock', 'snow', 'mud', 'water', 'water2'];
// 평지의 잔소품 → 조각 이름 (없는 것은 그리지 않는다: 금 · 물결 무늬 같은 바닥 자국)
var DECO = { flower: ['flower0', 'flower1'], pebble: ['pebble'], bone: ['bone', 'bonepile'], tuft: ['tuft'], bush: ['bush'], rock: ['rock0', 'rock1'], heather: ['heather'], reed: ['reed'], shell: ['shell'], star: ['star'], drift: ['drift'],
  cactus: ['cactus'], skull: ['skull'], drybush: ['drybush'], grave: ['grave'], twig: ['twig'], mush: ['mush'], puddle: ['puddle'], crystal: ['crystal'], rune: ['rune'], stump: ['stump'], ashpile: ['ashpile'], embers: ['embers'],
  shard: ['shard'], vent: ['vent'], arrow: ['arrow'], helm: ['helm'], snowmound: ['snowmound'], crater: ['crater'], pot: ['pot'] };
var DECO_TINT = { pebble: 'rock', tuft: 'l', bush: 'tree', rock0: 'rock', rock1: 'rock', crystal: 'waterL', crater: 'd' };      // 물들일 층의 빛깔 (그 땅의 색 이름)
var SHOP = { forge: 'shop-forge', weapon: 'shop-forge', merc: 'shop-merc', item: 'shop-item', arena: 'shop-arena', church: 'shop-church', house: 'shop-house', blades: 'shop-park', hall: 'lm-temple' };      // 5.3.0: 전설의 전당 = 흰 기둥의 사당 그림
var PROP = { hay: 'tp-hay', cart: 'tp-cart', bed: 'tp-bed', rack: 'tp-rack', crate: 'tp-crate', boat: 'tp-boat', logs: 'tp-logs', cairn: 'tp-cairn', pot: 'tp-pot', banner: 'tp-banner', well: 'tp-well', lamp: 'tp-lamp', statue: 'tp-statue', bunting: 'tp-bunting' };
var LM = { fort: 1, castle: 1, icecastle: 1, oasis: 1, ruin: 1, temple: 1, volcano: 1, camp: 1, village: 1, cave: 1, tower: 1, statue: 1, pyramid: 1, portal: 1, port: 1, obelisk: 1, lake: 1 };

var LEAF = ['#f7a9bd', '#6fae52', '#ea8c3c', '#e3ebf3'];      // 근린공원 벚나무의 잎: 봄 꽃 · 여름 잎 · 가을 단풍 · 겨울 눈꽃
DS.w3Leaf = function (se) { return LEAF[(se | 0) & 3]; };

// 명소 그림에서 몸통이 시작하는 높이 (그림 세로의 비율): 이름표를 그 위에 올린다
var LMTOP = { camp: 0.39, castle: 0.18, cave: 0.59, fort: 0.29, icecastle: 0.23, lake: 0.52, oasis: 0.18, obelisk: 0.30, port: 0.39, portal: 0.29, pyramid: 0.41, ruin: 0.27, statue: 0.30, temple: 0.25, tower: 0.26, village: 0.40, volcano: 0.26 };
DS.w3LmLy = function (p) { return p && LM[p.icon] ? p.y - 0.9 + (LMTOP[p.icon] - 0.72) * 3.76 - 1.25 : null; };      // 3D 세계에서 입구 이름표의 세로 자리 (칸): 명소 그림을 가리지 않게 그 머리 위로
function has(n) { return DS.blHas && DS.blHas(n); }
function img(n) { return DS.blImg ? DS.blImg(n) : null; }
// 이 지도를 굽는 데 드는 그림 이름들 (조각은 _b 는 꼭, _t 는 있으면)
function spNames(base) { var a = ['sp-' + base + '-b']; if (has('sp-' + base + '-t')) a.push('sp-' + base + '-t'); return a; }
function need(m) {
  var T = TT.palOf(m), th = T.name || 'grass', out = TEX.map(function (n) { return 'tx-' + n; }), seen = {}, y, x, ch, k;
  function add(base) { if (!seen[base]) { seen[base] = 1; out = out.concat(spNames(base)); } }
  var kinds = {};
  for (y = 0; y < m.rows.length; y++) for (x = 0; x < m.rows[y].length; x++) { k = DS.TILE_CH[m.rows[y][x]]; kinds[k] = 1; }
  if (kinds.forest) (TT.TREES[th] || TT.TREES.grass).forEach(function (v) { add('tree' + v); });
  if (kinds.hill) { add('hill0'); add('hill1'); }
  if (kinds.mount) { add('mount0'); add('mount1'); add('mount2'); }
  if (kinds.pillar) add('pillar');
  if (kinds.fence) add('hedge');
  if (kinds.house) { add('cottage0'); add('cottage1'); add('cottage2'); }
  var pl = T.winter ? TT.PROPS.snow : TT.PROPS[th];
  if (pl && (T.deco || T.winter)) pl.forEach(function (d) { (DECO[d] || []).forEach(add); });
  (m.pois || []).forEach(function (p) {
    if (p.t === 'shop' && SHOP[p.kind]) add(SHOP[p.kind]);
    if ((p.t === 'gate' || p.t === 'dungeon') && LM[p.icon]) add('lm-' + p.icon);
  });
  if (m.pois && m.pois.some(function (p) { return p.t === 'shop'; })) { for (k in PROP) add(PROP[k]); add('tp-pond'); }
  return out;
}
function missing(names) { return names.filter(function (n) { return !has(n); }); }
var asked = {};
// 3D 세계로 구울 수 있나: 고급 차림 · 필요한 그림이 다 들어 있다
DS.w3On = function (m) {
  if (DS.W3 === false || !m || !m.rows || !DS.blOn || !DS.blOn() || typeof document === 'undefined') return false;
  TT = TT || DS.w3T; if (!TT) return false;
  var k = (m.theme || 'grass') + '|' + (m.pois ? 'p' : 's');
  if (DS.w3On.no && DS.w3On.no[k]) return false;
  return true;
};
DS.w3Miss = function (m) { TT = TT || DS.w3T; return missing(need(m)); };      // 시험용: 이 지도에 모자란 그림

// ── 물들이기 ──
var texC = {}, sprC = {}, sprN = 0, fitC = new WeakMap();
function hex2(c) { return c; }
// 땅 무늬: 잿빛 결(가운데 밝기 0.5)을 그 빛깔 위에 「오버레이」로 얹는다. 4칸 × 4칸짜리 한 장 (P 화소)
function tex(name, col, P) {
  var key = name + '|' + col + '|' + P, c = texC[key]; if (c) return c;
  var im = img('tx-' + name); if (!im) return null;
  c = mk(P, P); var g = c.getContext('2d');
  g.fillStyle = col; g.fillRect(0, 0, P, P);
  g.globalCompositeOperation = 'overlay'; g.imageSmoothingQuality = 'high'; g.globalAlpha = name === 'grass' ? 0.72 : name === 'rock' ? 0.42 : name === 'mud' ? 0.65 : name.indexOf('water') === 0 ? 0.7 : 0.9; g.drawImage(im, 0, 0, P, P); g.globalAlpha = 1;
  g.globalCompositeOperation = 'source-over';
  return (texC[key] = c);
}
function texRaw(name, P) {      // 제 빛깔 그대로 쓰는 무늬 (용암)
  var key = name + '|raw|' + P, c = texC[key]; if (c) return c;
  var im = img('tx-' + name); if (!im) return null;
  c = mk(P, P); c.getContext('2d').drawImage(im, 0, 0, P, P); return (texC[key] = c);
}
// 조각: 제 빛깔 층(_b) 위에 물들인 층(_t × 빛깔)을 얹은 한 장
function sprite(base, col) {
  var key = base + '|' + (col || ''), c = sprC[key]; if (c !== undefined) return c;
  var b = img('sp-' + base + '-b'); if (!b) return (sprC[key] = null);
  if (sprN > 240) { sprC = {}; sprN = 0; }
  var w = b.naturalWidth, h = b.naturalHeight; c = mk(w, h); var g = c.getContext('2d');
  g.drawImage(b, 0, 0);
  var t = col && has('sp-' + base + '-t') ? img('sp-' + base + '-t') : null;
  if (t) {
    var k = mk(w, h), kg = k.getContext('2d');
    kg.drawImage(t, 0, 0, w, h); kg.globalCompositeOperation = 'multiply'; kg.fillStyle = col; kg.fillRect(0, 0, w, h);
    kg.globalCompositeOperation = 'destination-in'; kg.drawImage(t, 0, 0, w, h);
    g.drawImage(k, 0, 0);
  }
  sprN++; return (sprC[key] = c);
}
// 조각을 몸통과 땅 그림자로 가른다: 그림자를 뺀 그림 · 그림자만 · 몸통의 범위 [x0, y0, x1, y1] (0~1). 화면이 그 뒤에 선 유닛 위에 반투명으로 다시 그린다
var occC = {};
function solid(base, col) {
  var key = base + '|' + (col || ''), o = occC[key]; if (o !== undefined) return o;
  var sp = sprite(base, col); if (!sp) return (occC[key] = null);
  var w = sp.width, h = sp.height, c = mk(w, h), g = c.getContext('2d'); g.drawImage(sp, 0, 0);
  var x0 = w, y0 = h, x1 = 0, y1 = 0;
  try {
    var id = g.getImageData(0, 0, w, h), d = id.data, i, x, y;
    var sc = mk(w, h), sg = sc.getContext('2d'), sid = sg.createImageData(w, h), sdt = sid.data, any = 0;
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) { i = (y * w + x) * 4; if (d[i + 3] < 250 && Math.max(d[i], d[i + 1], d[i + 2]) < 46) { if (d[i + 3]) { sdt[i] = d[i]; sdt[i + 1] = d[i + 1]; sdt[i + 2] = d[i + 2]; sdt[i + 3] = d[i + 3]; any = 1; } d[i + 3] = 0; } else if (d[i + 3] > 128) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } }
    g.putImageData(id, 0, 0); if (any) sg.putImageData(sid, 0, 0);
  } catch (e) { return (occC[key] = null); }
  if (x1 <= x0) return (occC[key] = null);
  return (occC[key] = { cv: c, sh: any ? sc : null, box: [x0 / w, y0 / h, (x1 + 1) / w, (y1 + 1) / h] });      // sh = 땅 그림자만 (조각들보다 먼저 깔아, 그림자가 이웃 나무의 머리를 덮지 않게 한다)
}
// 마을의 다른 그림(거리의 깃발 · 깃대 · 공원 그림)이 같은 조각을 쓴다. 아직 안 읽혔거나 예전 그림이면 null
DS.w3Sprite = function (base, col) {
  if (!DS.blOn || !DS.blOn() || typeof document === 'undefined') return null;
  if (spNames(base).some(function (n) { return !img(n); })) return null;
  return sprite(base, col);
};
// 바람에 나부끼는 천: 렌더한 천 한 장을 잘게 썰어 밀고, 물결을 따라 밝기를 얹은 n 장을 구워 둔다. hang = 위에서 드리운 천, 아니면 왼쪽을 깃대에 묶은 깃발
//   f = 천이 묶인 자리와 끝자리 (그림 안의 비율), amp = 끝이 움직이는 폭 (그림 너비의 비율)
var clothC = {};
DS.w3Cloth = function (base, col, hang, f0, f1, amp, n) {
  var key = base + '|' + (col || ''), o = clothC[key]; if (o) return o;
  var sp = DS.w3Sprite(base, col); if (!sp) return null;
  var w = sp.width, h = sp.height, L = hang ? h : w, st = 2; o = [];
  for (var k = 0; k < n; k++) {
    var c = mk(w, h), g = c.getContext('2d'); g.imageSmoothingEnabled = true;
    for (var q = 0; q < L; q += st) {
      var t = (q / L - f0) / (f1 - f0), e = Math.max(0, Math.min(1, t)), d = Math.sin(k / n * Math.PI * 2 - t * 5.2) * amp * w * e;
      if (hang) g.drawImage(sp, 0, q, w, st, d, q, w, st); else g.drawImage(sp, q, 0, st, h, q, d, st, h);
    }
    g.globalCompositeOperation = 'source-atop';
    var gr = hang ? g.createLinearGradient(0, h * f0, 0, h * f1) : g.createLinearGradient(w * f0, 0, w * f1, 0);
    for (var i = 0; i <= 12; i++) { var s = Math.cos(k / n * Math.PI * 2 - i / 12 * 5.2) * i / 12; gr.addColorStop(i / 12, s > 0 ? 'rgba(255,248,225,' + (s * 0.2).toFixed(3) + ')' : 'rgba(26,12,40,' + (-s * 0.26).toFixed(3) + ')'); }
    g.fillStyle = gr; g.fillRect(0, 0, w, h); o.push(c);
  }
  return (clothC[key] = o);
};
DS.w3Flush = function () { clothC = {}; texC = {}; sprC = {}; sprN = 0; occC = {}; fitC = new WeakMap(); };

// ── 가면: 그 지형의 칸들을 모서리가 둥근 덩이로 (낮은 해상도로 그려 부드럽게 늘린다) ──
function maskOf(w, h, S, is, grow, round) {
  var q = 10, lo = mk(w * q, h * q), g = lo.getContext('2d'), x, y, e = grow * q, r = round * q;
  g.fillStyle = '#fff';
  for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
    if (!is(x, y)) continue;
    var L = is(x - 1, y), R = is(x + 1, y), U = is(x, y - 1), D = is(x, y + 1);
    var x0 = x * q - (L ? 0.5 : e), y0 = y * q - (U ? 0.5 : e), x1 = (x + 1) * q + (R ? 0.5 : e), y1 = (y + 1) * q + (D ? 0.5 : e);
    var rtl = !L && !U ? r : 0, rtr = !R && !U ? r : 0, rbr = !R && !D ? r : 0, rbl = !L && !D ? r : 0;
    g.beginPath(); g.moveTo(x0 + rtl, y0); g.lineTo(x1 - rtr, y0); if (rtr) g.quadraticCurveTo(x1, y0, x1, y0 + rtr); g.lineTo(x1, y1 - rbr); if (rbr) g.quadraticCurveTo(x1, y1, x1 - rbr, y1);
    g.lineTo(x0 + rbl, y1); if (rbl) g.quadraticCurveTo(x0, y1, x0, y1 - rbl); g.lineTo(x0, y0 + rtl); if (rtl) g.quadraticCurveTo(x0, y0, x0 + rtl, y0); g.closePath(); g.fill();
  }
  var hs = Math.max(16, Math.round(S / 2)), hi = mk(w * hs, h * hs), hg = hi.getContext('2d'); hg.imageSmoothingEnabled = true; hg.imageSmoothingQuality = 'high';      // 반 해상도 (깔 때 늘린다)
  hg.drawImage(lo, 0, 0, w * hs, h * hs); hg.drawImage(hi, 0, 0); hg.drawImage(hi, 0, 0);      // 겹쳐 그려 가장자리를 조금 또렷하게 (흐린 띠를 좁힌다)
  return hi;
}
// 가면 안에만 무늬를 깐다
//   rs = 그 지형이 있는 덩이들의 네모 (있으면 그 안에서만 칠한다: 큰 들판에서 빈 땅까지 칠하지 않는다)
function clipTo(c, rs) { c.save(); c.beginPath(); for (var i = 0; i < rs.length; i++) c.rect(rs[i][0], rs[i][1], rs[i][2], rs[i][3]); c.clip(); }
function layer(g, W, H, mask, fill, alpha, tmp, rs) {
  var tg = tmp.getContext('2d'); tg.globalCompositeOperation = 'source-over'; tg.clearRect(0, 0, W, H);
  if (rs) { clipTo(tg, rs); clipTo(g, rs); }
  tg.fillStyle = fill; tg.fillRect(0, 0, W, H);
  tg.globalCompositeOperation = 'destination-in'; tg.imageSmoothingEnabled = true; tg.imageSmoothingQuality = 'low'; tg.drawImage(mask, 0, 0, W, H);
  tg.globalCompositeOperation = 'source-over';
  g.globalAlpha = alpha == null ? 1 : alpha; g.drawImage(tmp, 0, 0); g.globalAlpha = 1;
  if (rs) { tg.restore(); g.restore(); }
}
// 가면 안에 한 빛깔을 깐다: 작은 가면 장을 그 빛깔로 물들여 한 번에 늘려 얹는다 (큰 장을 세 번 칠하지 않는다)
function layerCol(g, W, H, mask, col, alpha, rs) {
  var mg = mask.getContext('2d'); mg.globalCompositeOperation = 'source-in'; mg.fillStyle = col; mg.fillRect(0, 0, mask.width, mask.height); mg.globalCompositeOperation = 'source-over';
  if (rs) clipTo(g, rs);
  g.globalAlpha = alpha == null ? 1 : alpha; g.imageSmoothingQuality = 'low'; g.drawImage(mask, 0, 0, W, H); g.imageSmoothingQuality = 'high'; g.globalAlpha = 1;
  if (rs) g.restore();
}

DS.w3Paint = function (m, frame) {
  TT = TT || DS.w3T;
  var names = need(m), mis = missing(names);
  if (mis.length && !DS.W3_DEV) { (DS.w3On.no = DS.w3On.no || {})[(m.theme || 'grass') + '|' + (m.pois ? 'p' : 's')] = 1; return null; }      // 그림이 모자란 땅은 옛 그림으로 (다시 묻지 않는다)
  if (DS.W3_DEV) names = names.filter(has);
  if (DS.blWhen && !DS.blWhen(names, function () { try { if (DS.luxViewFlush) DS.luxViewFlush(); } catch (e) {} })) return null;      // 아직 읽는 중: 이번에는 옛 그림, 읽히면 다시 굽는다
  var h = m.rows.length, w = m.rows[0].length, dpr = (typeof devicePixelRatio === 'number' && devicePixelRatio) || 1;
  var S = w * h > 3000 ? 40 : w * h > 1300 ? 48 : (dpr >= 2.5 && w * h <= 700 ? 80 : 64), W = w * S, H = h * S, P = S * 4;      // 큰 들판은 한 칸을 조금 작게 (그림 한 장이 너무 커지지 않게) · 작은 지도는 3배 화면에서 더 곱게
  var T = TT.palOf(m), th = T.name || 'grass', sd = (m.seed || 1) * 7 + 3, shade = TT.shade, hash = TT.hash, mix = TT.mix, lum = TT.lum;
  function K(x, y) { return (x < 0 || y < 0 || x >= w || y >= h) ? null : DS.TILE_CH[m.rows[y][x]]; }
  function isK() { var a = arguments; return function (x, y) { var k = K(x, y); for (var i = 0; i < a.length; i++) if (k === a[i]) return true; return false; }; }
  function rnd(x, y, n) { return hash(x * 31 + n, y * 17 + n * 7, sd + n); }
  var cv = mk(W, H), g = cv.getContext('2d'), tmp = mk(W, H), x, y, k, i;
  g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
  function pat(c) { return g.createPattern(c, 'repeat'); }
  // 밑그림 장 (바닥돌 · 물 · 용암 · 하늘을 지도 전체에 한 번 그린 뒤 가면으로 오려 얹는다). tmp 를 돌려 쓴다
  var scrR = null;
  function scr(rs) { var c = tmp.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, W, H); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'low'; scrR = rs || null; if (rs) clipTo(c, rs); return c; }
  function stamp(c, mask, alpha) {
    c.globalAlpha = 1; c.globalCompositeOperation = 'destination-in'; c.drawImage(mask, 0, 0, W, H); c.globalCompositeOperation = 'source-over';
    if (scrR) { c.restore(); clipTo(g, scrR); }
    g.globalAlpha = alpha == null ? 1 : alpha; g.drawImage(tmp, 0, 0); g.globalAlpha = 1;
    if (scrR) { g.restore(); scrR = null; }
  }
  // 그 지형이 (둘레 한 칸까지) 있는 6칸 덩이들을 줄마다 이어 붙인 네모들 (화소). 작은 지도는 통째로
  function region(is) {
    if (w * h <= 700) return null;
    var B = 6, out = [], bx, by, xx, yy, hit, run;
    for (by = 0; by < h; by += B) {
      run = -1;
      for (bx = 0; bx < w; bx += B) {
        hit = false;
        for (yy = Math.max(0, by - 1); yy < Math.min(h, by + B + 1) && !hit; yy++) for (xx = Math.max(0, bx - 1); xx < Math.min(w, bx + B + 1); xx++) if (is(xx, yy)) { hit = true; break; }
        if (hit) { if (run < 0) run = bx; } else if (run >= 0) { out.push([run * S, by * S, (bx - run) * S, Math.min(B, h - by) * S]); run = -1; }
      }
      if (run >= 0) out.push([run * S, by * S, (w - run) * S, Math.min(B, h - by) * S]);
    }
    return out;
  }
  function near(c1, c2, d) { return Math.abs(lum(c1) - lum(c2)) < d; }
  var Lb = lum(T.b), dark = Lb < 100, pale = Lb > 165;
  var has0 = {}, nWall = 0; for (y = 0; y < h; y++) for (x = 0; x < w; x++) { k = K(x, y); has0[k] = 1; if (k === 'wall') nWall++; }
  var poiAt = {}; (m.pois || []).forEach(function (p) { poiAt[p.x + ',' + p.y] = 1; });
  // ① 맨바닥
  g.fillStyle = pat(tex(GROUND[th] || 'grass', T.b, P)); g.fillRect(0, 0, W, H);
  // 넓게 얼룩: 같은 무늬가 줄지어 보이지 않게 밝고 어두운 자리
  for (i = 0; i < Math.round(w * h / 14); i++) {
    var bx = hash(i, 3, sd) * W, by = hash(i, 7, sd + 5) * H, br = (1.4 + hash(i, 11, sd + 9) * 2.2) * S, lt = hash(i, 13, sd + 2) > 0.5;
    var gr = g.createRadialGradient(bx, by, 0, bx, by, br); gr.addColorStop(0, lt ? 'rgba(255,255,230,.09)' : 'rgba(0,20,10,.1)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(bx - br, by - br, br * 2, br * 2);
  }
  // ② 지형 층: 모래 · 길 · 돌바닥 · 늪 · 얼음
  if (has0.sand && GROUND[th] !== 'sand') layer(g, W, H, maskOf(w, h, S, isK('sand'), 0.1, 0.42), pat(tex('sand', T.sand, P)), 1, tmp, region(isK('sand')));
  if (has0.road) {
    var roadC = GROUND[th] === 'sand' ? shade(T.roadD, -0.08) : near(T.road, T.b, 30) ? shade(T.road, Lb > 120 ? -0.17 : 0.2) : T.road;      // 길이 땅과 빛깔이 비슷한 곳(모래땅 · 어두운 땅)은 길을 더 짙게 · 더 밝게
    var rRoad = region(isK('road'));
    layerCol(g, W, H, maskOf(w, h, S, isK('road'), 0.07, 0.4), shade(T.roadD, -0.18), GROUND[th] === 'sand' ? 0.3 : 0.4, rRoad);      // 길가의 짙은 테
    layer(g, W, H, maskOf(w, h, S, isK('road'), 0.0, 0.34), pat(tex('dirt', roadC, P)), 1, tmp, rRoad);
  }
  // 돌바닥: 칸마다 판돌 한 장 (더러 둘 · 셋으로 쪼갠다). 이음매 · 모서리 빛 · 금
  function nearFloor(x, y) { var a = K(x - 1, y), b = K(x + 1, y), c = K(x, y - 1), d = K(x, y + 1); return a === 'floor' || b === 'floor' || c === 'floor' || d === 'floor' || a === 'wall' || b === 'wall' || c === 'wall' || d === 'wall'; }
  function isFl(x, y) { var kk = K(x, y); return kk === 'floor' || kk === 'wall' || (kk === 'pillar' && nearFloor(x, y)); }
  if (has0.floor || has0.wall) {
    var fc = scr(region(isFl)), seam = shade(T.floorD, -0.32), bv = Math.max(1, Math.round(S / 32));
    fc.fillStyle = T.floor; fc.fillRect(0, 0, W, H);
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
      if (!isFl(x, y) || K(x, y) === 'wall') continue;
      var FX = x * S, FY = y * S, r1 = rnd(x, y, 300), tone = (rnd(x, y, 301) - 0.5) * 0.11;
      var parts = r1 < 0.12 ? [[0, 0, 0.5, 1], [0.5, 0, 0.5, 1]] : r1 < 0.24 ? [[0, 0, 1, 0.5], [0, 0.5, 1, 0.5]] : r1 < 0.3 ? [[0, 0, 0.5, 0.5], [0.5, 0, 0.5, 0.5], [0, 0.5, 1, 0.5]] : [[0, 0, 1, 1]];
      for (i = 0; i < parts.length; i++) {
        var pp = parts[i], px = FX + pp[0] * S, py = FY + pp[1] * S, pw = pp[2] * S, ph = pp[3] * S;
        fc.fillStyle = shade(T.floor, Math.round((tone + (rnd(x, y, 310 + i) - 0.5) * 0.07) * 50) / 50); fc.fillRect(px, py, pw, ph);
        fc.fillStyle = 'rgba(255,255,255,.14)'; fc.fillRect(px + bv, py + bv, pw - 2 * bv, bv); fc.fillRect(px + bv, py + bv, bv, ph - 2 * bv);
        fc.fillStyle = 'rgba(0,0,0,.15)'; fc.fillRect(px + bv, py + ph - 2 * bv, pw - 2 * bv, bv); fc.fillRect(px + pw - 2 * bv, py + bv, bv, ph - 2 * bv);
        fc.fillStyle = seam; fc.globalAlpha = 0.6; fc.fillRect(px, py, pw, bv); fc.fillRect(px, py, bv, ph); fc.fillRect(px, py + ph - bv * 0.5, pw, bv * 0.5); fc.fillRect(px + pw - bv * 0.5, py, bv * 0.5, ph); fc.globalAlpha = 1;
      }
      if (rnd(x, y, 320) > 0.88) {      // 금 간 돌
        var c0x = FX + (0.2 + rnd(x, y, 321) * 0.6) * S, c0y = FY + (0.15 + rnd(x, y, 322) * 0.3) * S;
        fc.strokeStyle = seam; fc.globalAlpha = 0.5; fc.lineWidth = Math.max(1, S / 48); fc.beginPath(); fc.moveTo(c0x, c0y);
        fc.lineTo(c0x + (rnd(x, y, 323) - 0.5) * 0.3 * S, c0y + 0.22 * S); fc.lineTo(c0x + (rnd(x, y, 324) - 0.5) * 0.4 * S, c0y + 0.45 * S); fc.stroke(); fc.globalAlpha = 1;
      }
    }
    var grain = texRaw('rock', P); if (grain) { fc.globalCompositeOperation = 'overlay'; fc.globalAlpha = 0.2; fc.fillStyle = fc.createPattern(grain, 'repeat'); fc.fillRect(0, 0, W, H); }
    stamp(fc, maskOf(w, h, S, isFl, 0.02, 0.1));
  }
  if (has0.swamp) {
    var swC = near(T.swamp, T.b, 26) ? shade(T.swamp, Lb > 110 ? -0.2 : 0.16) : T.swamp;      // 늪이 땅과 비슷한 빛이면 더 갈라 보이게
    var rSw = region(isK('swamp'));
    layerCol(g, W, H, maskOf(w, h, S, isK('swamp'), 0.1, 0.45), shade(T.swampD, -0.2), 0.55, rSw); layer(g, W, H, maskOf(w, h, S, isK('swamp'), 0.02, 0.4), pat(tex('mud', swC, P)), 1, tmp, rSw);
  }
  if (has0.ice) layer(g, W, H, maskOf(w, h, S, isK('ice'), 0.04, 0.3), pat(tex('snow', T.ice, P)), 1, tmp, region(isK('ice')));
  // ③ 물 · 여울: 물가의 흙 둑 → 밝은 띠 → 물 (무늬를 두 크기로 겹치고 넓은 얼룩을 얹어 같은 물비늘이 줄지어 보이지 않게)
  if (has0.water || has0.ford || has0.bridge) {
    var wAll = isK('water', 'ford', 'bridge'), rW = region(wAll);
    layerCol(g, W, H, maskOf(w, h, S, wAll, 0.16, 0.5), shade(T.d, -0.42), 0.55, rW);
    layerCol(g, W, H, maskOf(w, h, S, wAll, 0.09, 0.46), shade(T.waterL, 0.25), 0.9, rW);      // 물가의 밝은 띠 (얕은 물 · 거품)
    // 물 무늬 한 장 (12칸 × 12칸): 4칸짜리 무늬 위에 6칸짜리 무늬를 어긋나게 겹쳤다. 같은 물비늘이 4칸마다 되풀이되지 않는다
    var wkey = 'w2|' + T.water + '|' + P, wt = texC[wkey];
    if (!wt) { var wt1 = tex('water', T.water, P), wt2 = tex('water2', T.water, Math.round(P * 1.5)); wt = mk(P * 3, P * 3); var wtg = wt.getContext('2d'); wtg.fillStyle = wtg.createPattern(wt1, 'repeat'); wtg.fillRect(0, 0, P * 3, P * 3); if (wt2) { wtg.globalAlpha = 0.5; wtg.translate(Math.round(S * 1.3), Math.round(S * 0.7)); wtg.fillStyle = wtg.createPattern(wt2, 'repeat'); wtg.fillRect(-S * 2, -S * 2, P * 3 + S * 2, P * 3 + S * 2); } texC[wkey] = wt; }
    var wc = scr(rW);
    wc.fillStyle = wc.createPattern(wt, 'repeat'); wc.fillRect(0, 0, W, H);
    for (i = 0; i < Math.round(w * h / 9); i++) {
      var wx = hash(i, 23, sd + 71) * W, wy = hash(i, 29, sd + 73) * H; if (!wAll(Math.floor(wx / S), Math.floor(wy / S))) continue;
      var wr = (1.2 + hash(i, 31, sd + 79) * 2) * S, wl = hash(i, 37, sd + 83) > 0.45, wg = wc.createRadialGradient(wx, wy, 0, wx, wy, wr);
      wg.addColorStop(0, wl ? 'rgba(210,240,255,.16)' : 'rgba(0,18,50,.2)'); wg.addColorStop(1, 'rgba(0,0,0,0)'); wc.fillStyle = wg; wc.fillRect(wx - wr, wy - wr, wr * 2, wr * 2);
    }
    stamp(wc, maskOf(w, h, S, wAll, 0.02, 0.4));
    if (has0.ford) {      // 여울: 얕고 밝은 물에 디딤돌 몇 개
      layerCol(g, W, H, maskOf(w, h, S, isK('ford'), 0.03, 0.46), shade(T.ford, 0.1), 0.34, region(isK('ford')));
      for (y = 0; y < h; y++) for (x = 0; x < w; x++) if (K(x, y) === 'ford') for (i = 0; i < 3; i++) {
        var sx0 = (x + 0.18 + rnd(x, y, 330 + i) * 0.64) * S, sy0 = (y + 0.2 + rnd(x, y, 340 + i) * 0.6) * S, sr = (0.07 + rnd(x, y, 350 + i) * 0.06) * S;
        g.fillStyle = 'rgba(0,20,40,.28)'; g.beginPath(); g.ellipse(sx0 + sr * 0.2, sy0 + sr * 0.35, sr * 1.15, sr * 0.8, 0, 0, 6.2832); g.fill();
        g.fillStyle = shade(T.rock || '#8a8a92', 0.12); g.beginPath(); g.ellipse(sx0, sy0, sr * 1.1, sr * 0.75, 0, 0, 6.2832); g.fill();
        g.fillStyle = 'rgba(255,255,255,.3)'; g.beginPath(); g.ellipse(sx0 - sr * 0.25, sy0 - sr * 0.22, sr * 0.5, sr * 0.28, 0, 0, 6.2832); g.fill();
      }
    }
  }
  // ④ 용암 · 빈 곳
  if (has0.lava) {
    var rL = region(isK('lava'));
    layerCol(g, W, H, maskOf(w, h, S, isK('lava'), 0.14, 0.5), '#2a0f0a', 0.7, rL);
    // 용암은 무늬를 이어 붙이지 않고 지도 전체에 한 번 그린다: 끓는 바탕 · 검붉은 얼룩 · 밝은 얼룩 · 금빛 줄기 · 크고 작은 검은 껍질
    var lg = scr(rL), li, lx, ly, lr, lgr, ln = Math.round(w * h * 1.3);
    lg.fillStyle = '#cf3d18'; lg.fillRect(0, 0, W, H);
    for (li = 0; li < ln; li++) {
      if (K(Math.floor((lx = hash(li, 1, sd + 31) * W) / S), Math.floor((ly = hash(li, 2, sd + 37) * H) / S)) !== 'lava') continue;
      lr = (0.5 + hash(li, 3, sd + 41) * 0.9) * S; lgr = lg.createRadialGradient(lx, ly, 0, lx, ly, lr);
      if (li % 3 === 0) { lgr.addColorStop(0, 'rgba(110,18,10,.5)'); lgr.addColorStop(1, 'rgba(110,18,10,0)'); } else { lgr.addColorStop(0, 'rgba(255,196,84,.62)'); lgr.addColorStop(0.5, 'rgba(255,128,36,.3)'); lgr.addColorStop(1, 'rgba(255,90,20,0)'); }
      lg.fillStyle = lgr; lg.fillRect(lx - lr, ly - lr, lr * 2, lr * 2);
    }
    lg.lineCap = 'round'; lg.lineJoin = 'round';
    for (li = 0; li < ln * 0.5; li++) {      // 금빛 줄기 (식은 껍질 사이로 흐르는 불)
      lx = hash(li, 15, sd + 91) * W; ly = hash(li, 16, sd + 93) * H; if (K(Math.floor(lx / S), Math.floor(ly / S)) !== 'lava') continue;
      var la = hash(li, 17, sd + 95) * 6.28, ll = (0.25 + hash(li, 18, sd + 97) * 0.5) * S;
      lg.strokeStyle = 'rgba(255,222,120,.5)'; lg.lineWidth = Math.max(1, S / 28); lg.beginPath(); lg.moveTo(lx, ly);
      lg.quadraticCurveTo(lx + Math.cos(la + 0.6) * ll * 0.6, ly + Math.sin(la + 0.6) * ll * 0.5, lx + Math.cos(la) * ll, ly + Math.sin(la) * ll * 0.7); lg.stroke();
    }
    for (li = 0; li < ln * 1.5; li++) {
      lx = hash(li, 5, sd + 43) * W; ly = hash(li, 6, sd + 47) * H; if (K(Math.floor(lx / S), Math.floor(ly / S)) !== 'lava') continue;
      var q0 = hash(li, 7, sd + 53); lr = (0.12 + q0 * q0 * 0.34) * S; var nv = 5 + Math.floor(hash(li, 8, sd + 59) * 4), a0 = hash(li, 9, sd + 61) * 6.28, vi;
      lg.beginPath(); for (vi = 0; vi < nv; vi++) { var va = a0 + vi * 6.2832 / nv, vr = lr * (0.72 + hash(li, 10 + vi, sd + 67) * 0.5); if (vi) lg.lineTo(lx + Math.cos(va) * vr * 1.15, ly + Math.sin(va) * vr * 0.85); else lg.moveTo(lx + Math.cos(va) * vr * 1.15, ly + Math.sin(va) * vr * 0.85); } lg.closePath();
      lg.fillStyle = q0 > 0.8 ? 'rgba(70,24,16,.9)' : 'rgba(34,15,13,.93)'; lg.fill(); lg.lineWidth = Math.max(1, S / 40); lg.strokeStyle = 'rgba(255,150,60,.4)'; lg.stroke();
    }
    stamp(lg, maskOf(w, h, S, isK('lava'), 0.03, 0.42));
  }
  if (has0['void']) {      // 빈 곳: 그 땅의 하늘 (밝은 하늘에는 구름, 어두운 하늘에는 별) + 땅 끝의 낭떠러지
    var isV = isK('void'), vc = scr(region(isV)), skyD = lum(T.sky) < 70, vgr = vc.createLinearGradient(0, 0, 0, H);
    vgr.addColorStop(0, shade(T.sky, -0.12)); vgr.addColorStop(1, skyD ? shade(T.sky, 0.1) : mix(T.sky, T.skyL, 0.42)); vc.fillStyle = vgr; vc.fillRect(0, 0, W, H);
    var nvd = 0; for (y = 0; y < h; y++) for (x = 0; x < w; x++) if (isV(x, y)) nvd++;
    if (skyD) { vc.fillStyle = T.skyL; for (i = 0; i < nvd * 3; i++) { vc.globalAlpha = 0.3 + hash(i, 41, sd) * 0.6; var sr2 = (0.012 + hash(i, 43, sd) * 0.02) * S; vc.beginPath(); vc.arc(hash(i, 45, sd + 3) * W, hash(i, 47, sd + 5) * H, sr2, 0, 6.2832); vc.fill(); } vc.globalAlpha = 1; }
    else for (i = 0; i < Math.round(w * h / 7); i++) {      // 구름: 둥근 덩이 여럿 (아래쪽은 옅은 그늘)
      var kx = hash(i, 51, sd + 11) * W, ky = hash(i, 53, sd + 13) * H; if (!isV(Math.floor(kx / S), Math.floor(ky / S))) continue;
      var kw = (0.7 + hash(i, 55, sd + 17) * 1.1) * S, nb = 4 + Math.floor(hash(i, 57, sd + 19) * 3), bi;
      for (bi = 0; bi < nb; bi++) { var ox = (bi / (nb - 1) - 0.5) * kw * 1.5, rr = kw * (0.32 + hash(i * 7 + bi, 59, sd) * 0.2) * (1 - Math.abs(bi / (nb - 1) - 0.5) * 0.7); vc.fillStyle = mix(T.sky, T.skyL, 0.62); vc.globalAlpha = 0.55; vc.beginPath(); vc.ellipse(kx + ox, ky + kw * 0.1, rr * 1.1, rr * 0.62, 0, 0, 6.2832); vc.fill(); }
      for (bi = 0; bi < nb; bi++) { var ox2 = (bi / (nb - 1) - 0.5) * kw * 1.5, rr2 = kw * (0.32 + hash(i * 7 + bi, 59, sd) * 0.2) * (1 - Math.abs(bi / (nb - 1) - 0.5) * 0.7); vc.fillStyle = T.skyL; vc.globalAlpha = 0.9; vc.beginPath(); vc.ellipse(kx + ox2, ky - rr2 * 0.12, rr2, rr2 * 0.6, 0, 0, 6.2832); vc.fill(); }
      vc.globalAlpha = 1;
    }
    // 낭떠러지: 땅이 끝나는 아랫단에 돌 옆면이 보이고 아래로 스러진다
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) if (isV(x, y) && K(x, y - 1) && !isV(x, y - 1)) {
      var cg = vc.createLinearGradient(0, y * S, 0, y * S + S * 0.62), cb = shade(T.floorD || T.d, -0.1);
      cg.addColorStop(0, cb); cg.addColorStop(0.55, shade(cb, -0.2)); cg.addColorStop(1, 'rgba(0,0,0,0)'); vc.fillStyle = cg; vc.fillRect(x * S, y * S - 1, S, S * 0.62 + 1);
      vc.fillStyle = 'rgba(0,0,0,.22)'; for (i = 0; i < 3; i++) vc.fillRect(x * S + (0.12 + i * 0.3 + rnd(x, y, 360 + i) * 0.1) * S, y * S, Math.max(1, S / 40), S * (0.2 + rnd(x, y, 364 + i) * 0.22));
    }
    stamp(vc, maskOf(w, h, S, isV, 0.0, 0.08));
  }
  // 칸 눈금: 걸을 수 있는 땅의 모서리마다 옅은 점 (자리를 가늠하게). 돌바닥은 판돌이 눈금이다
  g.fillStyle = dark ? 'rgba(255,255,255,.1)' : 'rgba(0,0,0,.1)';
  for (y = 1; y < h; y++) for (x = 1; x < w; x++) { k = K(x, y); if (k === 'plain' || k === 'road' || k === 'sand') g.fillRect(x * S - 1.5, y * S - 1.5, 3, 3); }
  // ⑤ 다리: 널빤지 바닥 + 물 쪽에만 난간 (꺾인 다리 · 두 칸 너비 다리도 한 덩이로 이어진다)
  if (has0.bridge) {
    var landK = function (kk) { return !!kk && kk !== 'water' && kk !== 'void' && kk !== 'lava' && kk !== 'bridge'; };
    var brDir = function (x, y) {      // 건너는 쪽: 땅에 닿는 끝이 많은 쪽, 같으면 긴 쪽
      var x0 = x, x1 = x, y0 = y, y1 = y; while (K(x0 - 1, y) === 'bridge') x0--; while (K(x1 + 1, y) === 'bridge') x1++; while (K(x, y0 - 1) === 'bridge') y0--; while (K(x, y1 + 1) === 'bridge') y1++;
      var he = (landK(K(x0 - 1, y)) ? 1 : 0) + (landK(K(x1 + 1, y)) ? 1 : 0), ve = (landK(K(x, y0 - 1)) ? 1 : 0) + (landK(K(x, y1 + 1)) ? 1 : 0);
      return he !== ve ? he > ve : null;
    };
    var brH = {}, brSeen = {};      // 끝이 땅에 닿지 않는 칸(넓은 다리의 가운데 · 곁에 붙은 칸)은 그 다리 덩이의 많은 쪽을 따른다
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) if (K(x, y) === 'bridge' && !brSeen[y * w + x]) {
      var st = [[x, y]], comp = [], nh = 0, nv2 = 0, cur; brSeen[y * w + x] = 1;
      while (st.length) { cur = st.pop(); comp.push(cur); var dd = brDir(cur[0], cur[1]); if (dd === true) nh++; else if (dd === false) nv2++; [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (o) { var nx = cur[0] + o[0], ny = cur[1] + o[1]; if (K(nx, ny) === 'bridge' && !brSeen[ny * w + nx]) { brSeen[ny * w + nx] = 1; st.push([nx, ny]); } }); }
      comp.forEach(function (c2) { var d2 = brDir(c2[0], c2[1]); brH[c2[1] * w + c2[0]] = d2 === null ? nh >= nv2 : d2; });
    }
    var wood = '#a8763f', woodD = '#6b4724', woodL = '#cf9d5f', bt = Math.max(3, Math.round(S * 0.11)), np = 6, pw2 = S / np, BX, BY;
    g.fillStyle = 'rgba(6,18,38,.3)'; for (y = 0; y < h; y++) for (x = 0; x < w; x++) if (K(x, y) === 'bridge') g.fillRect(x * S + S * 0.05, y * S + S * 0.12, S, S);      // 물에 지는 그림자
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) if (K(x, y) === 'bridge') {
      BX = x * S; BY = y * S; var hz = brH[y * w + x];
      for (i = 0; i < np; i++) {
        g.fillStyle = shade(wood, Math.round((rnd(x * np + i, y, 370) - 0.5) * 0.2 * 25) / 25 + (hz ? 0 : 0));
        if (hz) g.fillRect(BX + i * pw2, BY, pw2 + 0.5, S); else g.fillRect(BX, BY + i * pw2, S, pw2 + 0.5);
        g.fillStyle = 'rgba(46,26,10,.5)'; if (hz) g.fillRect(BX + i * pw2, BY, Math.max(1, S / 44), S); else g.fillRect(BX, BY + i * pw2, S, Math.max(1, S / 44));
        g.fillStyle = 'rgba(255,236,190,.16)'; if (hz) g.fillRect(BX + i * pw2 + Math.max(1, S / 44), BY, Math.max(1, S / 44), S); else g.fillRect(BX, BY + i * pw2 + Math.max(1, S / 44), S, Math.max(1, S / 44));
      }
      g.fillStyle = 'rgba(40,22,8,.55)';      // 못 자국
      for (i = 0; i < np; i++) { if (hz) { g.fillRect(BX + (i + 0.45) * pw2, BY + S * 0.2, 2, 2); g.fillRect(BX + (i + 0.45) * pw2, BY + S * 0.78, 2, 2); } else { g.fillRect(BX + S * 0.2, BY + (i + 0.45) * pw2, 2, 2); g.fillRect(BX + S * 0.78, BY + (i + 0.45) * pw2, 2, 2); } }
    }
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) if (K(x, y) === 'bridge') {      // 난간과 기둥 · 땅에 닿는 끝의 받침 턱
      BX = x * S; BY = y * S; var kn = K(x, y - 1), ks = K(x, y + 1), kw2 = K(x - 1, y), ke = K(x + 1, y), ps = Math.round(S * 0.17);
      var rail = function (kk) { return kk !== 'bridge' && !landK(kk); };
      if (landK(kn)) { g.fillStyle = woodD; g.fillRect(BX, BY - bt * 0.3, S, bt * 0.6); } if (landK(ks)) { g.fillStyle = woodD; g.fillRect(BX, BY + S - bt * 0.3, S, bt * 0.6); }
      if (landK(kw2)) { g.fillStyle = woodD; g.fillRect(BX - bt * 0.3, BY, bt * 0.6, S); } if (landK(ke)) { g.fillStyle = woodD; g.fillRect(BX + S - bt * 0.3, BY, bt * 0.6, S); }
      if (rail(kw2)) { g.fillStyle = woodD; g.fillRect(BX, BY, bt, S); g.fillStyle = woodL; g.fillRect(BX, BY, bt * 0.45, S); }
      if (rail(ke)) { g.fillStyle = woodD; g.fillRect(BX + S - bt, BY, bt, S); g.fillStyle = woodL; g.fillRect(BX + S - bt, BY, bt * 0.45, S); }
      if (rail(kn)) { g.fillStyle = 'rgba(30,16,6,.35)'; g.fillRect(BX, BY + bt, S, bt * 0.5); g.fillStyle = woodD; g.fillRect(BX, BY, S, bt); g.fillStyle = woodL; g.fillRect(BX, BY, S, bt * 0.45); }
      if (rail(ks)) { g.fillStyle = woodD; g.fillRect(BX, BY + S - bt * 1.5, S, bt * 1.5); g.fillStyle = woodL; g.fillRect(BX, BY + S - bt * 1.5, S, bt * 0.5); }
      var post = function (cx2, cy2) { g.fillStyle = 'rgba(20,10,4,.35)'; g.fillRect(cx2 - ps / 2 + 1, cy2 - ps / 2 + 2, ps, ps * 1.3); g.fillStyle = woodD; g.fillRect(cx2 - ps / 2, cy2 - ps / 2, ps, ps * 1.25); g.fillStyle = woodL; g.fillRect(cx2 - ps / 2, cy2 - ps / 2, ps, ps * 0.68); g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(cx2 - ps / 2, cy2 - ps / 2, ps, Math.max(1, ps * 0.14)); };
      if (rail(kn) || rail(kw2)) post(BX + ps * 0.3, BY + ps * 0.2); if (rail(kn) || rail(ke)) post(BX + S - ps * 0.3, BY + ps * 0.2);
      if (rail(ks) || rail(kw2)) post(BX + ps * 0.3, BY + S - ps * 0.75); if (rail(ks) || rail(ke)) post(BX + S - ps * 0.3, BY + S - ps * 0.75);
    }
  }
  // ⑥ 벽: 솟은 돌담 (윗면 + 벽돌 쌓은 남쪽 옆면 + 발치 그늘) · 횃불
  var lights = TT.staticLights ? TT.staticLights(m) : [];
  if (has0.wall) {
    var wtop = lum(T.wallL) - lum(T.wall) > 55 ? mix(T.wall, '#ffffff', 0.16) : mix(T.wall, T.wallL, 0.72);
    if (near(wtop, T.floor, 34)) wtop = mix(wtop, lum(T.floor) > 70 ? T.wallD : '#ffffff', 0.3);      // 바닥과 빛깔이 비슷하면 담을 더 짙게 (바닥과 한 덩이로 보이지 않게)
    var wface = mix(wtop, T.wallD, 0.55), mort = shade(wface, -0.34), up = Math.round(S * 0.44), rows = 3, rh = up / rows, grainW = texRaw('rock', P), gp = grainW ? pat(grainW) : null, lw1 = Math.max(1, Math.round(S / 40));
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) if (K(x, y) === 'wall') {      // 발치 그늘 (아래 · 오른쪽)
      var kb = K(x, y + 1), kr = K(x + 1, y);
      if (kb && kb !== 'wall') { var sg = g.createLinearGradient(0, (y + 1) * S, 0, (y + 1) * S + S * 0.5); sg.addColorStop(0, 'rgba(0,0,0,.46)'); sg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = sg; g.fillRect(x * S, (y + 1) * S, S, S * 0.5); }
      if (kr && kr !== 'wall') { var sg2 = g.createLinearGradient((x + 1) * S, 0, (x + 1) * S + S * 0.3, 0); sg2.addColorStop(0, 'rgba(0,0,0,.3)'); sg2.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = sg2; g.fillRect((x + 1) * S, y * S - up * 0.5, S * 0.3, S); }
    }
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) if (K(x, y) === 'wall') {
      var open = K(x, y + 1) !== 'wall', X0 = x * S, Y0 = y * S, ty0 = Y0 - up, r, c;
      if (open) {      // 옆면: 벽돌 세 켜 (켜마다 반 장씩 어긋난다)
        var fy = Y0 + S - up; g.fillStyle = wface; g.fillRect(X0, fy, S, up);
        for (r = 0; r < rows; r++) for (c = -1; c < 2; c++) {
          var bx0 = X0 + (c + (r % 2 ? 0.5 : 0)) * S * 0.5 + (r % 2 ? 0 : 0), bxa = Math.max(X0, bx0), bxb = Math.min(X0 + S, bx0 + S * 0.5); if (bxb <= bxa) continue;
          g.fillStyle = shade(wface, Math.round((hash(Math.floor(bx0 / (S * 0.5)) + 977, y * 3 + r, sd + 401) - 0.5) * 0.16 * 25) / 25); g.fillRect(bxa, fy + r * rh, bxb - bxa, rh);
          g.fillStyle = mort; if (bx0 >= X0) g.fillRect(bx0, fy + r * rh, lw1, rh);
        }
        g.fillStyle = mort; for (r = 1; r < rows; r++) g.fillRect(X0, fy + r * rh - lw1 / 2, S, lw1);
        var fg = g.createLinearGradient(0, fy, 0, Y0 + S); fg.addColorStop(0, 'rgba(0,0,0,.05)'); fg.addColorStop(1, 'rgba(0,0,0,.36)'); g.fillStyle = fg; g.fillRect(X0, fy, S, up);
      }
      // 윗면: 큰 돌 두 켜 + 결
      var th2 = S - (open ? 0 : -up); g.fillStyle = wtop; g.fillRect(X0, ty0, S, th2);
      g.fillStyle = shade(wtop, Math.round((rnd(x, y, 380) - 0.5) * 0.1 * 25) / 25); g.fillRect(X0, ty0, S, S);
      g.fillStyle = 'rgba(0,0,0,.13)'; g.fillRect(X0, ty0 + S * 0.5, S, lw1); g.fillRect(X0 + (y % 2 ? S * 0.5 : 0), ty0, lw1, S * 0.5); g.fillRect(X0 + (y % 2 ? 0 : S * 0.5), ty0 + S * 0.5, lw1, S * 0.5);
      if (gp) { g.globalCompositeOperation = 'overlay'; g.globalAlpha = 0.3; g.fillStyle = gp; g.fillRect(X0, ty0, S, S + (open ? up : 0)); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; }
      g.fillStyle = 'rgba(255,255,255,.2)'; if (K(x, y - 1) !== 'wall') g.fillRect(X0, ty0, S, lw1 * 1.5); if (K(x - 1, y) !== 'wall') g.fillRect(X0, ty0, lw1 * 1.5, S);
      g.fillStyle = 'rgba(0,0,0,.3)'; if (K(x + 1, y) !== 'wall') g.fillRect(X0 + S - lw1 * 1.5, ty0, lw1 * 1.5, S);
      if (open) { g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(X0, Y0 + S - up - lw1, S, lw1 * 1.5); }
    }
  }
  // 붙박이 불빛: 횃불 · 관문 · 가게 문 앞의 따뜻한 빛 (밝은 땅에서는 약하게)
  if (lights.length) {
    var lk = pale ? 0.3 : dark ? 1 : 0.62;
    if (nWall > w * h * 0.08) { g.fillStyle = 'rgba(14,10,34,.2)'; g.fillRect(0, 0, W, H); }      // 실내: 조금 어둑하게 깔아 불빛이 살게
    g.globalCompositeOperation = 'lighter';
    lights.forEach(function (p) {
      var cx = p.x * S, cy = p.y * S, rr = p.r * S * 1.15, lgd = g.createRadialGradient(cx, cy, 0, cx, cy, rr), a = Math.min(0.6, p.a * lk * 0.55);
      lgd.addColorStop(0, 'rgba(255,176,84,' + a.toFixed(3) + ')'); lgd.addColorStop(0.45, 'rgba(255,140,60,' + (a * 0.42).toFixed(3) + ')'); lgd.addColorStop(1, 'rgba(255,120,40,0)');
      g.fillStyle = lgd; g.fillRect(cx - rr, cy - rr, rr * 2, rr * 2);
    });
    g.globalCompositeOperation = 'source-over';
    lights.forEach(function (p) {      // 횃불: 벽에 꽂은 자루 + 불꽃
      if (!p.torch) return;
      var cx = p.x * S, cy = (p.y - 0.15) * S - S * 0.2, fw = S * 0.11;
      g.fillStyle = '#2a1c12'; g.fillRect(cx - fw * 0.32, cy - fw * 0.2, fw * 0.64, fw * 2.2); g.fillStyle = '#5a4630'; g.fillRect(cx - fw * 0.75, cy - fw * 0.35, fw * 1.5, fw * 0.5);
      var fl = g.createRadialGradient(cx, cy - fw * 1.1, 0, cx, cy - fw * 1.1, fw * 1.7); fl.addColorStop(0, '#fff6c8'); fl.addColorStop(0.35, '#ffc64a'); fl.addColorStop(0.75, 'rgba(255,110,30,.85)'); fl.addColorStop(1, 'rgba(255,80,20,0)');
      g.fillStyle = fl; g.beginPath(); g.moveTo(cx, cy - fw * 3.1); g.quadraticCurveTo(cx + fw * 1.5, cy - fw * 1.1, cx, cy - fw * 0.2); g.quadraticCurveTo(cx - fw * 1.5, cy - fw * 1.1, cx, cy - fw * 3.1); g.fill();
    });
  }
  // ⑦ 조각: 위에서 아래로 (아래 칸의 것이 위 칸의 것을 덮는다)
  var items = [], tall = {};
  function put(base, col, cx, cy, tiles, oy, sc, flip, sy, front, tk) {      // cx, cy = 발밑 자리(칸 단위) · tiles = 그림의 가로 칸 수 · oy = 원점의 세로 자리 · sy = 세로로 늘리는 배수 · front = 이 줄부터는 앞에 선 것 (가림 겹) · tk = 키 큰 것의 칸 번호
    var sp = sprite(base, col); if (!sp) return;
    var it = { y: cy, sp: sp, cx: cx, cy: cy, tiles: tiles * (sc || 1), oy: oy, flip: !!flip, sy: sy || 1, base: base, col: col, front: front };
    items.push(it); if (tk != null) tall[tk] = it;
  }
  function apart(c0, d) { return near(c0, T.b, d) ? mix(c0, Lb < 118 ? '#ffffff' : '#000000', Lb < 118 ? 0.34 : 0.26) : c0; }      // 땅과 빛깔이 비슷한 조각은 더 밝게 · 더 짙게 (어두운 땅의 산이 안 보이던 것)
  var trees = TT.TREES[th] || TT.TREES.grass, pl = T.winter ? TT.PROPS.snow : TT.PROPS[th];
  var mountC = apart(th === 'snow' ? T.snow : T.rock, 48), hillC = apart(T.hill, 30);
  var pilC = lum(T.wallL) - lum(T.wall) > 55 ? T.wallL : mix(T.wallL, '#ffffff', 0.3); if (near(pilC, T.floor, 40)) pilC = mix(pilC, lum(T.floor) > 150 ? T.wallD : '#ffffff', 0.4);
  for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
    k = K(x, y);
    if (k === 'forest') {
      var fv = trees[Math.floor(rnd(x, y, 220) * trees.length)];
      put('tree' + fv, fv === 5 ? T.waterL : fv === 6 ? T.tree : T.treeL, x + 0.5 + (rnd(x, y, 221) - 0.5) * 0.22, y + 0.72 + (rnd(x, y, 222) - 0.5) * 0.16, 2, 0.78, 0.92 + rnd(x, y, 223) * 0.22, rnd(x, y, 224) > 0.5, 1, null, y * w + x);
    } else if (k === 'hill') put('hill' + (rnd(x, y, 230) > 0.5 ? 1 : 0), hillC, x + 0.5 + (rnd(x, y, 233) - 0.5) * 0.2, y + 0.66 + (rnd(x, y, 234) - 0.5) * 0.14, 2, 0.78, 0.96 + rnd(x, y, 231) * 0.3, rnd(x, y, 232) > 0.5);
    else if (k === 'mount') put('mount' + Math.floor(rnd(x, y, 240) * 3), mountC, x + 0.5, y + 0.74, 2, 0.78, 1.02 + rnd(x, y, 241) * 0.16, rnd(x, y, 242) > 0.5, 1, null, y * w + x);
    else if (k === 'pillar') put('pillar', pilC, x + 0.5, y + 0.72, 2, 0.78, 1.22, false, 1, null, y * w + x);
    else if (k === 'fence') {      // 이 놀이의 「울타리」 칸은 산울타리다. 세로로 이어진 줄은 사이에 한 덩이를 더 놓아 잇는다
      put('hedge', T.tree, x + 0.5, y + 0.56, 2, 0.78, 1, rnd(x, y, 250) > 0.5);
      if (K(x, y + 1) === 'fence') put('hedge', T.tree, x + 0.5, y + 1.06, 2, 0.78, 0.94, rnd(x, y, 251) > 0.5);
    } else if (k === 'plain' && pl && (T.deco || T.winter) && !poiAt[x + ',' + y]) {
      var r0 = rnd(x, y, 210);
      if (r0 > 0.84) { var dn = DECO[pl[Math.floor(rnd(x, y, 214) * pl.length)]]; if (dn) { var db = dn[Math.floor(rnd(x, y, 215) * dn.length)]; put(db, DECO_TINT[db] ? T[DECO_TINT[db]] : null, x + 0.3 + rnd(x, y, 211) * 0.4, y + 0.4 + rnd(x, y, 212) * 0.4, 2, 0.78, r0 > 0.93 ? 1.1 : 0.9, rnd(x, y, 216) > 0.5); } }
    }
  }
  // 시나리오 지도의 민가: 2×2 덩이마다 집 한 채, 남는 낱칸은 작은 헛간 (지나갈 수 없는 칸이 빈 땅으로 보이지 않게)
  if (!m.pois && has0.house) {
    var used = {};
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
      if (m.rows[y][x] !== 'H' || used[y * w + x]) continue;
      if (x + 1 < w && y + 1 < h && m.rows[y][x + 1] === 'H' && m.rows[y + 1][x] === 'H' && m.rows[y + 1][x + 1] === 'H' && !used[y * w + x + 1] && !used[(y + 1) * w + x] && !used[(y + 1) * w + x + 1]) {
        used[y * w + x] = used[y * w + x + 1] = used[(y + 1) * w + x] = used[(y + 1) * w + x + 1] = 1;
        put('cottage' + ((x * 3 + y * 5 + (m.seed || 0)) % 3), null, x + 1, y + 1.05, 4, 0.72, 1, false, 1, y + 1.5);
      } else { used[y * w + x] = 1; put('cottage' + ((x * 5 + y * 3 + (m.seed || 0)) % 3), null, x + 0.5, y + 0.6, 4, 0.72, 0.52, (x + y) % 2 === 1, 1, y + 0.5); }
    }
  }
  (m.pois || []).forEach(function (p) {
    if (p.t === 'shop' && SHOP[p.kind]) put(SHOP[p.kind], p.kind === 'blades' ? DS.w3Leaf(m.season) : T.hill, p.bx + 1.5, p.by + 1.0, 4, 0.72, p.kind === 'church' ? 1.12 : 1, false, 1, p.by + 1.5);
    if ((p.t === 'gate' || p.t === 'dungeon') && LM[p.icon]) put('lm-' + p.icon, p.icon === 'oasis' ? T.sand : p.icon === 'pyramid' ? T.sandD : apart(T.rock, 40), p.x + 0.5, p.y - 0.9, 4, 0.72, 0.94, false, 1, p.y - 0.5);
  });
  // 마을 연못(2×2 칸): 물가에 돌을 두르고 연잎을 띄운다
  if (m.pois && m.pois.some(function (p) { return p.t === 'shop'; })) for (y = 0; y < h - 1; y++) for (x = 0; x < w - 1; x++) {
    if (K(x, y) === 'water' && K(x + 1, y + 1) === 'water' && K(x + 1, y) === 'water' && K(x, y + 1) === 'water' && K(x - 1, y) !== 'water' && K(x, y - 1) !== 'water' && K(x + 2, y) !== 'water' && K(x, y + 2) !== 'water') put('tp-pond', null, x + 1, y + 1, 4, 0.598, 1, false);
  }
  if (m.pois && m.pois.some(function (p) { return p.t === 'shop'; })) TT.townPropList(m).forEach(function (q) { if (PROP[q.kind]) put(PROP[q.kind], null, q.x + 0.5, q.y + 0.62, 2, 0.78, 1, false); });
  items.sort(function (a, b) { return a.y - b.y; });
  // 조각은 쓸 크기에 가깝게 한 번 곱게 줄여 두고, 놓을 때는 가볍게 그린다 (수천 번을 곱게 줄이면 굽는 데 오래 걸린다)
  function fit(im, tiles) {
    var tw = Math.round(tiles * S * 1.16); if (tw >= im.width) return im;
    var c0 = fitC.get(im); if (!c0) fitC.set(im, (c0 = {})); if (c0[tw]) return c0[tw];
    var fcv = mk(tw, Math.round(tw * im.height / im.width)), fg2 = fcv.getContext('2d'); fg2.imageSmoothingEnabled = true; fg2.imageSmoothingQuality = 'high'; fg2.drawImage(im, 0, 0, fcv.width, fcv.height); return (c0[tw] = fcv);
  }
  g.imageSmoothingQuality = 'low';
  for (var pass = 0; pass < 2; pass++) for (i = 0; i < items.length; i++) {      // 먼저 땅 그림자를 다 깔고, 그다음 몸통을 위에서 아래로
    var it = items[i], sv = it.so === undefined ? (it.so = solid(it.base, it.col)) : it.so, im2 = sv ? (pass ? sv.cv : sv.sh) : (pass ? it.sp : null); if (!im2) continue;
    im2 = fit(im2, it.tiles >= 3.5 ? 4 : it.tiles >= 2.4 ? 2.6 : 2);
    var dw = it.tiles * S, dh = dw * it.sp.height / it.sp.width * it.sy, dx = it.cx * S - dw / 2, dy = it.cy * S - dh * it.oy;
    if (it.flip) { g.save(); g.translate(it.cx * S * 2, 0); g.scale(-1, 1); g.drawImage(im2, dx, dy, dw, dh); g.restore(); } else g.drawImage(im2, dx, dy, dw, dh);
  }
  // 가림 겹 목록 (지도 단위: 한 칸 = 16): 화면이 유닛을 그릴 때, 그 뒤에 선 유닛 위에 반투명으로 다시 그린다
  var occ = [];
  for (i = 0; i < items.length; i++) {
    var io = items[i]; if (io.front == null) continue;
    var so = io.so; if (!so) continue;
    var ow = io.tiles * 16, oh = ow * io.sp.height / io.sp.width * io.sy, ox3 = io.cx * 16 - ow / 2, oyy = io.cy * 16 - oh * io.oy;
    occ.push({ cv: so.cv, x: ox3, y: oyy, w: ow, h: oh, flip: io.flip, cx: io.cx * 16, front: io.front, bx0: ox3 + ow * so.box[0], by0: oyy + oh * so.box[1], bx1: ox3 + ow * so.box[2], by1: oyy + oh * so.box[3] });
  }
  // 키 큰 것(나무 · 산 · 기둥)의 칸 표: 바로 윗칸에 선 유닛의 발치를 그 머리가 살짝 가린다 (나무 꼭대기를 밟고 선 듯 보이지 않게). 그림은 처음 쓸 때 만든다
  for (k in tall) { var tq = tall[k], tw3 = tq.tiles * 16, th3 = tw3 * tq.sp.height / tq.sp.width * tq.sy; tall[k] = { base: tq.base, col: tq.col, x: tq.cx * 16 - tw3 / 2, y: tq.cy * 16 - th3 * tq.oy, w: tw3, h: th3, flip: tq.flip, cx: tq.cx * 16 }; }
  cv._w3 = 1; cv._w3occ = occ; cv._w3tall = tall; cv._w3w = w;
  return cv;
};
// 화면이 묻는다: 이 칸에 키 큰 것이 서 있나 (있으면 그림자 뺀 그림과 자리)
DS.w3TallAt = function (cv, tx, ty) {
  var t = cv && cv._w3tall && cv._w3tall[ty * cv._w3w + tx]; if (!t) return null;
  if (t.cv === undefined) { var so = solid(t.base, t.col); t.cv = so ? so.cv : null; }
  return t.cv ? t : null;
};
// 세계 그림은 처음에 한가할 때 미리 읽어 둔다 (지도를 구울 때 기다리지 않게)
if (typeof document !== 'undefined') setTimeout(function () { try { if (DS.blOn && DS.blOn() && DS.blWhen) DS.blWhen((DS.BLN || []).filter(function (n) { return /^(tx|sp)_/.test(n); }).map(function (n) { return n.replace(/_/g, '-'); }), null); } catch (e) {} }, 400);
})();
