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
var SHOP = { forge: 'shop-forge', weapon: 'shop-forge', armor: 'shop-armor', merc: 'shop-merc', item: 'shop-item', church: 'shop-church', house: 'shop-house', blades: 'blades' };
var PROP = { hay: 'tp-hay', cart: 'tp-cart', bed: 'tp-bed', rack: 'tp-rack', crate: 'tp-crate', boat: 'tp-boat', logs: 'tp-logs', cairn: 'tp-cairn', pot: 'tp-pot', banner: 'tp-banner', well: 'tp-well', lamp: 'tp-lamp', statue: 'tp-statue', bunting: 'tp-bunting' };
var LM = { fort: 1, castle: 1, icecastle: 1, oasis: 1, ruin: 1, temple: 1, volcano: 1, camp: 1, village: 1, cave: 1, tower: 1, statue: 1, pyramid: 1, portal: 1, port: 1, obelisk: 1, lake: 1 };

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
  if (kinds.bridge) { add('bridge-h'); add('bridge-v'); }
  if (kinds.house) { add('cottage0'); add('cottage1'); add('cottage2'); }
  var pl = T.winter ? TT.PROPS.snow : TT.PROPS[th];
  if (pl && (T.deco || T.winter)) pl.forEach(function (d) { (DECO[d] || []).forEach(add); });
  (m.pois || []).forEach(function (p) {
    if (p.t === 'shop' && SHOP[p.kind]) add(SHOP[p.kind]);
    if ((p.t === 'gate' || p.t === 'dungeon') && LM[p.icon]) add('lm-' + p.icon);
  });
  if (m.pois && m.pois.some(function (p) { return p.t === 'shop'; })) for (k in PROP) add(PROP[k]);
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
var texC = {}, sprC = {}, sprN = 0;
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
// 가림 겹: 큰 조각(건물 · 명소)의 땅 그림자를 뺀 그림과 몸통의 범위 [x0, y0, x1, y1] (0~1). 화면이 그 뒤에 선 유닛 위에 반투명으로 다시 그린다
var occC = {};
function solid(base, col) {
  var key = base + '|' + (col || ''), o = occC[key]; if (o !== undefined) return o;
  var sp = sprite(base, col); if (!sp) return (occC[key] = null);
  var w = sp.width, h = sp.height, c = mk(w, h), g = c.getContext('2d'); g.drawImage(sp, 0, 0);
  var x0 = w, y0 = h, x1 = 0, y1 = 0;
  try {
    var id = g.getImageData(0, 0, w, h), d = id.data, i, x, y;
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) { i = (y * w + x) * 4; if (d[i + 3] < 250 && Math.max(d[i], d[i + 1], d[i + 2]) < 46) d[i + 3] = 0; else if (d[i + 3] > 128) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } }
    g.putImageData(id, 0, 0);
  } catch (e) { return (occC[key] = null); }
  if (x1 <= x0) return (occC[key] = null);
  return (occC[key] = { cv: c, box: [x0 / w, y0 / h, (x1 + 1) / w, (y1 + 1) / h] });
}
DS.w3Flush = function () { texC = {}; sprC = {}; sprN = 0; occC = {}; };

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
// 가면 안에만 무늬(또는 한 빛깔)를 깐다
function layer(g, W, H, mask, fill, alpha, tmp) {
  var tg = tmp.getContext('2d'); tg.globalCompositeOperation = 'source-over'; tg.clearRect(0, 0, W, H);
  tg.fillStyle = fill; tg.fillRect(0, 0, W, H);
  tg.globalCompositeOperation = 'destination-in'; tg.imageSmoothingEnabled = true; tg.imageSmoothingQuality = 'high'; tg.drawImage(mask, 0, 0, W, H);
  tg.globalCompositeOperation = 'source-over';
  g.globalAlpha = alpha == null ? 1 : alpha; g.drawImage(tmp, 0, 0); g.globalAlpha = 1;
}

DS.w3Paint = function (m, frame) {
  TT = TT || DS.w3T;
  var names = need(m), mis = missing(names);
  if (mis.length && !DS.W3_DEV) { (DS.w3On.no = DS.w3On.no || {})[(m.theme || 'grass') + '|' + (m.pois ? 'p' : 's')] = 1; return null; }      // 그림이 모자란 땅은 옛 그림으로 (다시 묻지 않는다)
  if (DS.W3_DEV) names = names.filter(has);
  if (DS.blWhen && !DS.blWhen(names, function () { try { if (DS.luxViewFlush) DS.luxViewFlush(); } catch (e) {} })) return null;      // 아직 읽는 중: 이번에는 옛 그림, 읽히면 다시 굽는다
  var h = m.rows.length, w = m.rows[0].length, S = w * h > 3000 ? 40 : w * h > 1300 ? 48 : 64, W = w * S, H = h * S, P = S * 4;      // 큰 들판은 한 칸을 조금 작게 (그림 한 장이 너무 커지지 않게)
  var T = TT.palOf(m), th = T.name || 'grass', sd = (m.seed || 1) * 7 + 3, shade = TT.shade, hash = TT.hash;
  function K(x, y) { return (x < 0 || y < 0 || x >= w || y >= h) ? null : DS.TILE_CH[m.rows[y][x]]; }
  function isK() { var a = arguments; return function (x, y) { var k = K(x, y); for (var i = 0; i < a.length; i++) if (k === a[i]) return true; return false; }; }
  function rnd(x, y, n) { return hash(x * 31 + n, y * 17 + n * 7, sd + n); }
  var cv = mk(W, H), g = cv.getContext('2d'), tmp = mk(W, H), x, y, k, i;
  g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
  function pat(c) { return g.createPattern(c, 'repeat'); }
  // ① 맨바닥
  g.fillStyle = pat(tex(GROUND[th] || 'grass', T.b, P)); g.fillRect(0, 0, W, H);
  // 넓게 얼룩: 같은 무늬가 줄지어 보이지 않게 밝고 어두운 자리
  for (i = 0; i < Math.round(w * h / 14); i++) {
    var bx = hash(i, 3, sd) * W, by = hash(i, 7, sd + 5) * H, br = (1.4 + hash(i, 11, sd + 9) * 2.2) * S, lt = hash(i, 13, sd + 2) > 0.5;
    var gr = g.createRadialGradient(bx, by, 0, bx, by, br); gr.addColorStop(0, lt ? 'rgba(255,255,230,.09)' : 'rgba(0,20,10,.1)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(bx - br, by - br, br * 2, br * 2);
  }
  // ② 지형 층: 모래 · 길 · 돌바닥 · 늪 · 얼음
  var has0 = {}; for (y = 0; y < h; y++) for (x = 0; x < w; x++) has0[K(x, y)] = 1;
  if (has0.sand && GROUND[th] !== 'sand') layer(g, W, H, maskOf(w, h, S, isK('sand'), 0.1, 0.42), pat(tex('sand', T.sand, P)), 1, tmp);
  if (has0.road) {
    var rm = maskOf(w, h, S, isK('road'), 0.0, 0.34);
    layer(g, W, H, maskOf(w, h, S, isK('road'), 0.07, 0.4), shade(T.roadD, -0.18), GROUND[th] === 'sand' ? 0.16 : 0.4, tmp);      // 길가의 짙은 테 (모래땅에서는 옅게: 금 그은 듯 보인다)
    layer(g, W, H, rm, pat(tex('dirt', T.road, P)), 1, tmp);
  }
  if (has0.floor || has0.wall || has0.pillar) layer(g, W, H, maskOf(w, h, S, isK('floor', 'wall', 'pillar'), 0.02, 0.12), pat(tex('cobble', T.floor, P)), 1, tmp);
  if (has0.swamp) { layer(g, W, H, maskOf(w, h, S, isK('swamp'), 0.1, 0.45), shade(T.swampD, -0.2), 0.5, tmp); layer(g, W, H, maskOf(w, h, S, isK('swamp'), 0.02, 0.4), pat(tex('mud', T.swamp, P)), 1, tmp); }
  if (has0.ice) layer(g, W, H, maskOf(w, h, S, isK('ice'), 0.04, 0.3), pat(tex('snow', T.ice, P)), 1, tmp);
  // ③ 물 · 여울: 물가의 흙 둑 → 물 → 얕은 가장자리 빛
  if (has0.water || has0.ford || has0.bridge) {
    var wAll = isK('water', 'ford', 'bridge');
    layer(g, W, H, maskOf(w, h, S, wAll, 0.16, 0.5), shade(T.d, -0.42), 0.55, tmp);
    layer(g, W, H, maskOf(w, h, S, wAll, 0.09, 0.46), shade(T.waterL, 0.25), 0.9, tmp);      // 물가의 밝은 띠 (얕은 물 · 거품)
    layer(g, W, H, maskOf(w, h, S, wAll, 0.02, 0.4), pat(tex(frame ? 'water2' : 'water', T.water, P)), 1, tmp);
    // (깊은 물을 따로 짙게 칠하지 않는다: 칸 모양의 네모 얼룩이 보였다)
    if (has0.ford) layer(g, W, H, maskOf(w, h, S, isK('ford'), 0.0, 0.3), shade(T.ford, 0.1), 0.5, tmp);
  }
  // ④ 용암 · 빈 곳
  if (has0.lava) {
    layer(g, W, H, maskOf(w, h, S, isK('lava'), 0.14, 0.5), '#2a0f0a', 0.7, tmp);
    // 용암은 무늬를 이어 붙이지 않고 지도 전체에 한 번 그린다 (같은 무늬가 줄지어 보이지 않게): 끓는 바탕 · 밝은 얼룩 · 크고 작은 검은 껍질
    var lv = mk(W, H), lg = lv.getContext('2d'), li, lx, ly, lr, lgr, ln = Math.round(w * h * 1.3);
    lg.fillStyle = '#cf3d18'; lg.fillRect(0, 0, W, H);
    for (li = 0; li < ln; li++) { if (K(Math.floor((lx = hash(li, 1, sd + 31) * W) / S), Math.floor((ly = hash(li, 2, sd + 37) * H) / S)) !== 'lava') continue; lr = (0.5 + hash(li, 3, sd + 41) * 0.9) * S; lgr = lg.createRadialGradient(lx, ly, 0, lx, ly, lr); lgr.addColorStop(0, 'rgba(255,196,84,.62)'); lgr.addColorStop(0.5, 'rgba(255,128,36,.3)'); lgr.addColorStop(1, 'rgba(255,90,20,0)'); lg.fillStyle = lgr; lg.fillRect(lx - lr, ly - lr, lr * 2, lr * 2); }
    for (li = 0; li < ln * 1.5; li++) {
      lx = hash(li, 5, sd + 43) * W; ly = hash(li, 6, sd + 47) * H; if (K(Math.floor(lx / S), Math.floor(ly / S)) !== 'lava') continue;
      var q0 = hash(li, 7, sd + 53); lr = (0.12 + q0 * q0 * 0.34) * S; var nv = 5 + Math.floor(hash(li, 8, sd + 59) * 4), a0 = hash(li, 9, sd + 61) * 6.28, vi;
      lg.beginPath(); for (vi = 0; vi < nv; vi++) { var va = a0 + vi * 6.2832 / nv, vr = lr * (0.72 + hash(li, 10 + vi, sd + 67) * 0.5); if (vi) lg.lineTo(lx + Math.cos(va) * vr * 1.15, ly + Math.sin(va) * vr * 0.85); else lg.moveTo(lx + Math.cos(va) * vr * 1.15, ly + Math.sin(va) * vr * 0.85); } lg.closePath();
      lg.fillStyle = q0 > 0.8 ? 'rgba(70,24,16,.9)' : 'rgba(34,15,13,.93)'; lg.fill(); lg.lineWidth = Math.max(1, S / 40); lg.strokeStyle = 'rgba(255,150,60,.35)'; lg.stroke();
    }
    layer(g, W, H, maskOf(w, h, S, isK('lava'), 0.03, 0.42), lg.createPattern(lv, 'no-repeat'), 1, tmp);
  }
  if (has0['void']) layer(g, W, H, maskOf(w, h, S, isK('void'), 0.02, 0.1), '#07060c', 1, tmp);
  // 칸 눈금: 걸을 수 있는 땅의 모서리마다 옅은 점 (자리를 가늠하게)
  g.fillStyle = 'rgba(0,0,0,.1)';
  for (y = 1; y < h; y++) for (x = 1; x < w; x++) { k = K(x, y); if (k === 'plain' || k === 'road' || k === 'sand' || k === 'floor') g.fillRect(x * S - 1.5, y * S - 1.5, 3, 3); }
  // ⑤ 벽: 솟은 돌 블록 (윗면 + 남쪽 옆면 + 발치 그늘)
  if (has0.wall) {
    var wt = pat(tex('rock', T.wallL, P)), wf = pat(tex('cobble', T.wallD, P)), up = Math.round(S * 0.34);
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) if (K(x, y) === 'wall' && K(x, y + 1) !== 'wall') {      // 발치 그늘
      var sg = g.createLinearGradient(0, (y + 1) * S, 0, (y + 1) * S + S * 0.42); sg.addColorStop(0, 'rgba(0,0,0,.42)'); sg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = sg; g.fillRect(x * S, (y + 1) * S, S, S * 0.42);
    }
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) if (K(x, y) === 'wall') {
      var open = K(x, y + 1) !== 'wall', X0 = x * S, Y0 = y * S;
      if (open) { g.fillStyle = wf; g.fillRect(X0, Y0 + S - up, S, up); var fg = g.createLinearGradient(0, Y0 + S - up, 0, Y0 + S); fg.addColorStop(0, 'rgba(0,0,0,.18)'); fg.addColorStop(1, 'rgba(0,0,0,.5)'); g.fillStyle = fg; g.fillRect(X0, Y0 + S - up, S, up); }
      g.fillStyle = wt; g.fillRect(X0, Y0 - up, S, S - (open ? 0 : -up));
      g.fillStyle = 'rgba(255,255,255,.16)'; if (K(x, y - 1) !== 'wall') g.fillRect(X0, Y0 - up, S, 2); if (K(x - 1, y) !== 'wall') g.fillRect(X0, Y0 - up, 2, S);
      g.fillStyle = 'rgba(0,0,0,.28)'; if (K(x + 1, y) !== 'wall') g.fillRect(X0 + S - 2, Y0 - up, 2, S); if (open) g.fillRect(X0, Y0 + S - up - 2, S, 2);
    }
  }
  // ⑥ 조각: 위에서 아래로 (아래 칸의 것이 위 칸의 것을 덮는다)
  var items = [];
  function put(base, col, cx, cy, tiles, oy, sc, flip, sy, front) {      // cx, cy = 발밑 자리(칸 단위) · tiles = 그림의 가로 칸 수 · oy = 원점의 세로 자리 · sy = 세로로 늘리는 배수 · front = 이 줄부터는 앞에 선 것 (가림 겹)
    var sp = sprite(base, col); if (!sp) return;
    items.push({ y: cy, sp: sp, cx: cx, cy: cy, tiles: tiles * (sc || 1), oy: oy, flip: !!flip, sy: sy || 1, base: base, col: col, front: front });
  }
  var trees = TT.TREES[th] || TT.TREES.grass, pl = T.winter ? TT.PROPS.snow : TT.PROPS[th];
  for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
    k = K(x, y);
    if (k === 'forest') {
      var fv = trees[Math.floor(rnd(x, y, 220) * trees.length)];
      put('tree' + fv, fv === 5 ? T.waterL : fv === 6 ? T.tree : T.treeL, x + 0.5 + (rnd(x, y, 221) - 0.5) * 0.22, y + 0.72 + (rnd(x, y, 222) - 0.5) * 0.16, 2, 0.78, 0.92 + rnd(x, y, 223) * 0.22, rnd(x, y, 224) > 0.5);
    } else if (k === 'hill') put('hill' + (rnd(x, y, 230) > 0.5 ? 1 : 0), T.hill, x + 0.5, y + 0.66, 2, 0.78, 1.05 + rnd(x, y, 231) * 0.12, rnd(x, y, 232) > 0.5);
    else if (k === 'mount') put('mount' + Math.floor(rnd(x, y, 240) * 3), th === 'snow' ? T.snow : T.rock, x + 0.5, y + 0.74, 2, 0.78, 1.02 + rnd(x, y, 241) * 0.16, rnd(x, y, 242) > 0.5);
    else if (k === 'pillar') put('pillar', T.wallL, x + 0.5, y + 0.7, 2, 0.78, 1, false);
    else if (k === 'fence') put('hedge', T.tree, x + 0.5, y + 0.56, 2, 0.78, 1, rnd(x, y, 250) > 0.5);      // 이 놀이의 「울타리」 칸은 산울타리다
    else if (k === 'bridge') { var bh = K(x, y - 1) === 'water' || K(x, y + 1) === 'water' || K(x - 1, y) === 'bridge' || K(x + 1, y) === 'bridge'; put(bh ? 'bridge-h' : 'bridge-v', null, x + 0.5, y + 0.5, 2, 0.78, 1, false, bh ? 1 : 1.27); }      // 세로 다리: 비스듬한 시점이라 깊이가 79% 로 찍힌다 → 한 칸을 채우게 늘린다
    else if (k === 'plain' && pl && (T.deco || T.winter)) {
      var r = rnd(x, y, 210);
      if (r > 0.84) { var dn = DECO[pl[Math.floor(rnd(x, y, 214) * pl.length)]]; if (dn) { var db = dn[Math.floor(rnd(x, y, 215) * dn.length)]; put(db, DECO_TINT[db] ? T[DECO_TINT[db]] : null, x + 0.3 + rnd(x, y, 211) * 0.4, y + 0.4 + rnd(x, y, 212) * 0.4, 2, 0.78, r > 0.93 ? 1.1 : 0.9, rnd(x, y, 216) > 0.5); } }
    }
  }
  // 시나리오 지도의 민가 (H 칸 2×2 덩이)
  if (!m.pois) for (y = 0; y < h - 1; y++) for (x = 0; x < w - 1; x++)
    if (m.rows[y][x] === 'H' && m.rows[y][x + 1] === 'H' && m.rows[y + 1][x] === 'H' && (x === 0 || m.rows[y][x - 1] !== 'H') && (y === 0 || m.rows[y - 1][x] !== 'H')) put('cottage' + ((x * 3 + y * 5 + (m.seed || 0)) % 3), null, x + 1, y + 1.05, 4, 0.72, 1, false, 1, y + 1.5);
  (m.pois || []).forEach(function (p) {
    if (p.t === 'shop' && SHOP[p.kind]) put(SHOP[p.kind], T.hill, p.bx + 1.5, p.by + 1.0, 4, 0.72, 1, false, 1, p.by + 1.5);
    if ((p.t === 'gate' || p.t === 'dungeon') && LM[p.icon]) put('lm-' + p.icon, p.icon === 'oasis' ? T.sand : p.icon === 'pyramid' ? T.sandD : T.rock, p.x + 0.5, p.y - 0.9, 4, 0.72, 0.94, false, 1, p.y - 0.5);
  });
  if (m.pois && m.pois.some(function (p) { return p.t === 'shop'; })) TT.townPropList(m).forEach(function (q) { if (PROP[q.kind]) put(PROP[q.kind], null, q.x + 0.5, q.y + 0.62, 2, 0.78, 1, false); });
  items.sort(function (a, b) { return a.y - b.y; });
  for (i = 0; i < items.length; i++) {
    var it = items[i], dw = it.tiles * S, dh = dw * it.sp.height / it.sp.width * it.sy, dx = it.cx * S - dw / 2, dy = it.cy * S - dh * it.oy;
    if (it.flip) { g.save(); g.translate(it.cx * S * 2, 0); g.scale(-1, 1); g.drawImage(it.sp, dx, dy, dw, dh); g.restore(); } else g.drawImage(it.sp, dx, dy, dw, dh);
  }
  // 가림 겹 목록 (지도 단위: 한 칸 = 16): 화면이 유닛을 그릴 때, 그 뒤에 선 유닛 위에 반투명으로 다시 그린다
  var occ = [];
  for (i = 0; i < items.length; i++) {
    var io = items[i]; if (io.front == null) continue;
    var so = solid(io.base, io.col); if (!so) continue;
    var ow = io.tiles * 16, oh = ow * io.sp.height / io.sp.width * io.sy, ox = io.cx * 16 - ow / 2, oyy = io.cy * 16 - oh * io.oy;
    occ.push({ cv: so.cv, x: ox, y: oyy, w: ow, h: oh, front: io.front, bx0: ox + ow * so.box[0], by0: oyy + oh * so.box[1], bx1: ox + ow * so.box[2], by1: oyy + oh * so.box[3] });
  }
  cv._w3 = 1; cv._w3occ = occ;
  return cv;
};
// 세계 그림은 처음에 한가할 때 미리 읽어 둔다 (지도를 구울 때 기다리지 않게)
if (typeof document !== 'undefined') setTimeout(function () { try { if (DS.blOn && DS.blOn() && DS.blWhen) DS.blWhen((DS.BLN || []).filter(function (n) { return /^(tx|sp)_/.test(n); }).map(function (n) { return n.replace(/_/g, '-'); }), null); } catch (e) {} }, 400);
})();
