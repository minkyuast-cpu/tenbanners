
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';


var BASE = {
  b: '#5d9e58', d: '#4f8a4c', l: '#74b565', road: '#b99a68', roadD: '#a3854f',
  tree: '#2f6b3a', treeL: '#4c9a52', treeD: '#1f4a2a', trunk: '#6f4a2c',
  hill: '#8cc270', hillD: '#447a44', rock: '#8d8a9a', rockL: '#b3b0c0', rockD: '#5f5c6e', snow: '#f1f5f8',
  water: '#3d7fc6', waterL: '#6fb0e6', waterD: '#2f65a6', ford: '#69a9d8',
  floor: '#8b8ea3', floorD: '#6c6f86', floorL: '#9da0b5', wall: '#6b6880', wallL: '#8f8ca6', wallD: '#3f3c52',
  lava: '#d9442b', lavaL: '#ff9a3c', lavaH: '#ffd75e', lavaD: '#7a1f1f',
  swamp: '#4d6b52', swampD: '#3b5245', reed: '#8fb86a', plank: '#a8754a', plankD: '#6f4a2c', ice: '#bfe3f2', iceL: '#e9f7fd', iceD: '#8fc3dc',
  sand: '#dcc48c', sandD: '#c4aa70', sandL: '#eedaa6', sky: '#5aa0e0', skyL: '#dff0ff'
};
function th(o) { var t = {}; for (var k in BASE) t[k] = BASE[k]; for (k in o) t[k] = o[k]; return t; }
var THEMES = {
  grass: th({}),
  desert: th({ b: '#cf9462', d: '#b87c4e', l: '#e2ad7c', sand: '#d49a66', sandD: '#b98052', sandL: '#e8b888', hill: '#dfa878', hillD: '#9a6238',      // r8: 「붉은 모래 사막」 — 노란 모래(해안과 같은 색)에서 붉은 황토로
    tree: '#3a8a5a', treeL: '#5ab57a', rock: '#b08a55', rockL: '#d0aa70', rockD: '#7d5f38', snow: '#e6c888', floor: '#b89a62', floorD: '#96793f', floorL: '#cfb27a', wall: '#8d7040', wallL: '#b39255', wallD: '#54401f', water: '#2f8fa8', waterL: '#6cc6d6', waterD: '#226f86', ford: '#5fb8c8' }),
  tomb: th({ b: '#8a7448', d: '#75603a', l: '#a08a5a', sand: '#b89a62', sandD: '#96793f', sandL: '#cfb27a', floor: '#a89060', floorD: '#86703f', floorL: '#c0a878', wall: '#7d6540', wallL: '#a08555', wallD: '#4a3a22' }),
  sky: th({ b: '#8a6a48', d: '#74573a', l: '#a07f58', floor: '#a47a4e', floorD: '#7d5a36', floorL: '#bd9566', wall: '#6f4a2c', wallL: '#c9a227', wallD: '#3d2616' }),
  moon: th({ b: '#8b8b9c', d: '#77778a', l: '#a2a2b3', floor: '#9494a6', floorD: '#787889', floorL: '#adadbd', hill: '#b9b9c9', hillD: '#5c5c70', rock: '#6e6e82', rockL: '#9a9aae', rockD: '#45455a', snow: '#c9c9d9', wall: '#5c5c70', wallL: '#8a8aa0', wallD: '#2f2f42', sky: '#0c0c1a', skyL: '#ffffff' }),
  lake: th({ b: '#5a9a62', d: '#4c8656', l: '#70b06f' }),
  highland: th({ b: '#8aa05a', d: '#768b4b', l: '#a0b56b', hill: '#b3c77a', hillD: '#667a3f', tree: '#4a7a3a', treeL: '#6a9a4c' }),
  coast: th({ b: '#d9c38a', d: '#c4ac72', l: '#e8d6a2', hill: '#ead9a8', hillD: '#b39a62', tree: '#3a8a5a', treeL: '#5ab57a' }),
  volcano: th({ b: '#5a5058', d: '#4a4149', l: '#6d6168', hill: '#7a6c72', hillD: '#3c3339', tree: '#3a2f33', treeL: '#5a4a4a', rock: '#4f454c', rockL: '#6f6369', rockD: '#322b30', snow: '#ff9a3c' }),
  jungle: th({ b: '#3f7d4c', d: '#33693f', l: '#529660', tree: '#1f5a33', treeL: '#3a8a4a', swamp: '#3f6658', swampD: '#2f5045' }),
  ruins: th({ b: '#4f7f55', d: '#426d49', l: '#629566', floor: '#8e8a7a', floorD: '#6f6b5d', floorL: '#a39f8e', wall: '#6f6a5a', wallL: '#948f7c', wallD: '#403c32' }),
  swamp: th({ b: '#4a5e4a', d: '#3c4d3e', l: '#5d7359', tree: '#2b4034', treeL: '#3f5a45', hill: '#6a8062', hillD: '#33453a', swamp: '#46594e', swampD: '#33443c' }),
  styx: th({ b: '#454a66', d: '#383c55', l: '#565c7c', tree: '#2a2d44', treeL: '#3f4463', water: '#27455e', waterL: '#3f7088', waterD: '#1b3246', ford: '#3b6a84', floor: '#6a6e8c', floorD: '#51556f', floorL: '#7c80a0', swamp: '#3c4660', swampD: '#2d3550' }),
  canyon: th({ b: '#9a7b57', d: '#836644', l: '#b08f67', hill: '#c2a077', hillD: '#6f5335', rock: '#7d5f43', rockL: '#a07f5c', rockD: '#553e2a', snow: '#c9a67c' }),
  nether: th({ b: '#3e3554', d: '#322a45', l: '#4c4266', floor: '#5a5173', floorD: '#463e5c', floorL: '#6a6085', wall: '#4a3f66', wallL: '#6a5c8c', wallD: '#241d38', hill: '#756a94', hillD: '#3a3152' }),
  lava: th({ b: '#4a3340', d: '#3c2833', l: '#5a404e', floor: '#5c4450', floorD: '#48343f', floorL: '#6d5260', wall: '#523540', wallL: '#75505c', wallD: '#2a1a22' }),
  rot: th({ b: '#5e5a3a', d: '#4d4a2e', l: '#736e48', tree: '#3a3a24', treeL: '#575534', hill: '#807a50', hillD: '#444127', swamp: '#565c36', swampD: '#42472a', floor: '#6b6648', floorD: '#555138', floorL: '#7d7858', wall: '#4d4a33', wallL: '#6d6949', wallD: '#2a281a' }),
  snow: th({ b: '#dfe8f0', d: '#c5d2df', l: '#f4f8fb', tree: '#4a7a6a', treeL: '#e9f2f5', hill: '#f4f8fb', hillD: '#a9bccd', water: '#2f5f96', waterL: '#5a8ec4', waterD: '#234a78' }),
  palace: th({ b: '#43345c', d: '#36294c', l: '#52416f', floor: '#5d4a7a', floorD: '#493962', floorL: '#70598f', wall: '#4d3a6e', wallL: '#c9a227', wallD: '#271c3a', hill: '#c9a227', hillD: '#7a5f14' }),
  war: th({ b: '#7a7355', d: '#666046', l: '#8d8666', tree: '#4a4a30', treeL: '#666a44', hill: '#9a9270', hillD: '#555038', wall: '#5a5648', wallL: '#7d7866', wallD: '#33302a', road: '#9a8562', roadD: '#84704f' }),
  plague: th({ b: '#5a5d48', d: '#4a4d3a', l: '#6d7058', floor: '#6f7060', floorD: '#585a4b', floorL: '#828372', wall: '#55564a', wallL: '#777868', wallD: '#2e2f27', swamp: '#586238', swampD: '#444c2a', hill: '#8a8c74', hillD: '#474939' }),
  blood: th({ b: '#473a40', d: '#392e34', l: '#584a50', floor: '#5b4b52', floorD: '#463a40', floorL: '#6c5b62', wall: '#4b3a43', wallL: '#766069', wallD: '#241a20', hill: '#85717a', hillD: '#3a2d34', lavaD: '#5a0f1f' })      // r8: 「잿빛 변경」 — 적갈색(끝의 땅과 같은 색)에서 재색으로. 불씨·재 입자는 그대로
};

var FILL = {
  tomb: { hill: '#b89a62', hillD: '#6f5a33', tree: '#5a6a3a', treeL: '#7d8c4c', treeD: '#39451f', rock: '#8a7650', rockL: '#b09a6c', rockD: '#5c4c30', snow: '#d8c090' },
  moon: { tree: '#4c4c66', treeL: '#7c7c98', treeD: '#2c2c40', trunk: '#3a3a4c', road: '#a09cae', roadD: '#84809a' },
  coast: { rock: '#9a9488', rockL: '#c2bcae', rockD: '#6a6458', snow: '#e6dfcc', treeD: '#27603f', road: '#c9ab78', roadD: '#b0935f' },
  jungle: { treeD: '#123d22', hill: '#5aa860', hillD: '#2a5a36', rock: '#6f7f6a', rockL: '#93a38c', rockD: '#48553f', snow: '#b9d0a8' },
  swamp: { treeD: '#1a2a22', rock: '#5e6a5a', rockL: '#83907c', rockD: '#3c463a', snow: '#a8b89a', road: '#8a7f62', roadD: '#70664d' },
  styx: { treeD: '#1a1c2e', trunk: '#23202e', hill: '#5f668a', hillD: '#2d3048', rock: '#565b7a', rockL: '#7f85a6', rockD: '#33364c', snow: '#aab6d6', road: '#7b7888', roadD: '#625f70', reed: '#7f96a8' },
  canyon: { tree: '#6a6a34', treeL: '#8f8f48', treeD: '#45451f', road: '#b89468', roadD: '#9d7a52' },
  nether: { tree: '#4a2f6e', treeL: '#7d58b0', treeD: '#2a1a44', trunk: '#241a30', rock: '#4c4468', rockL: '#736a94', rockD: '#2c2642', snow: '#bda8e8', road: '#6e6380', roadD: '#574d68' },
  lava: { hill: '#7a5560', hillD: '#382430', tree: '#5a2f2c', treeL: '#c2623a', treeD: '#30181a', trunk: '#231416', rock: '#58434c', rockL: '#7e626a', rockD: '#32242a', snow: '#ff9a3c', road: '#7a6558', roadD: '#5f4d43' },
  rot: { treeD: '#24240f', rock: '#6b674c', rockL: '#8f8a68', rockD: '#45422e', snow: '#b0aa80', road: '#8a7c58', roadD: '#706444' },
  snow: { treeD: '#2c5246', rockL: '#c3c8d6', road: '#c2b8a6', roadD: '#a69c8a' },
  palace: { tree: '#4a2f6e', treeL: '#7d58b0', treeD: '#2a1a44', rock: '#4c4468', rockL: '#736a94', rockD: '#2c2642', snow: '#c9a227' },
  war: { treeD: '#2e2e1c', rock: '#77705e', rockL: '#9c9580', rockD: '#4c473a', snow: '#c4bca4' },
  plague: { tree: '#3f4a30', treeL: '#5f6e46', treeD: '#27301c', rock: '#66685a', rockL: '#8b8d7c', rockD: '#414338', snow: '#b4b6a0', road: '#857f66', roadD: '#6b6650' },
  blood: { tree: '#5e2d3c', treeL: '#96505e', treeD: '#34161f', trunk: '#27121a', rock: '#5c4550', rockL: '#86656f', rockD: '#33242b', snow: '#d9c2c6', road: '#7d6a62', roadD: '#62514b' }
};
for (var fk in FILL) for (var fc in FILL[fk]) THEMES[fk][fc] = FILL[fk][fc];

THEMES.meadow = th({ b: '#84ad56', d: '#6f9748', l: '#a3c468', hill: '#b6cf74', hillD: '#5f8440', tree: '#3d7a3a', treeL: '#63a850', treeD: '#27522a', road: '#c2a26a', roadD: '#a98a52' });
THEMES.isle = th({ b: '#e3d6a4', d: '#cfc08a', l: '#f0e6bc', hill: '#8ccf8a', hillD: '#3f8a5a', tree: '#2f8a66', treeL: '#58c08c', treeD: '#1c5a44', rock: '#8a94a0', rockL: '#b4bcc6', rockD: '#5c6672', snow: '#dfe8ea', water: '#2f93b8', waterL: '#7fd3e6', waterD: '#22708e', ford: '#63bdd4', road: '#cdb383', roadD: '#b39a69' });

var DECO = { grass: 1, meadow: 1, highland: 1, lake: 1, jungle: 1, ruins: 1, isle: 2, coast: 2, desert: 2, tomb: 2, canyon: 2, sky: 2, moon: 2, war: 3, swamp: 3, styx: 3, nether: 3, lava: 3, rot: 3, plague: 3, blood: 3, volcano: 3, palace: 3, snow: 4 };
for (var tk in THEMES) { THEMES[tk].name = tk; THEMES[tk].deco = DECO[tk] || 0; }

var PROPS = {
  grass: ['flower', 'flower', 'tuft', 'bush', 'rock'], meadow: ['flower', 'tuft', 'tuft', 'reed', 'rock'], lake: ['flower', 'tuft', 'reed', 'bush'], highland: ['rock', 'rock', 'heather', 'heather', 'tuft'],
  ruins: ['flower', 'rock', 'tuft', 'rock'], jungle: ['bush', 'bush', 'flower', 'mush', 'tuft'], coast: ['shell', 'pebble', 'star', 'drift'], isle: ['shell', 'star', 'drift', 'pebble'],
  desert: ['cactus', 'skull', 'ripple', 'ripple', 'drybush', 'pebble'], tomb: ['skull', 'pot', 'pebble', 'ripple'], canyon: ['drybush', 'rock', 'pebble'], sky: ['pebble'], moon: ['crater', 'crater', 'pebble', 'rock'],
  war: ['arrow', 'helm', 'bone', 'crack'], swamp: ['reed', 'mush', 'puddle', 'bone'], styx: ['grave', 'reed', 'twig', 'bone', 'puddle'], nether: ['crystal', 'rune', 'crack', 'bone'], palace: ['crystal', 'rune'],
  lava: ['shard', 'vent', 'embers', 'bone'], blood: ['stump', 'ashpile', 'embers', 'bone'], volcano: ['shard', 'embers', 'vent'], rot: ['mush', 'puddle', 'bone', 'twig'], plague: ['bone', 'mush', 'puddle', 'grave'],
  snow: ['icex', 'snowmound', 'rock']
};
var TREES = {
  grass: [0, 1, 2], meadow: [0, 1, 0], lake: [0, 1, 2], highland: [2, 0, 2], ruins: [0, 1, 2], jungle: [0, 3, 1, 0], coast: [3, 0, 3], isle: [3, 3, 0], desert: [6, 6, 3], tomb: [3, 6, 4], canyon: [4, 6, 0], sky: [0, 1, 2], moon: [5, 4, 4],
  war: [4, 0, 2], swamp: [4, 0, 4], styx: [4, 4, 2], nether: [5, 5, 4], palace: [5, 5, 0], lava: [7, 7, 4], blood: [7, 4, 7], volcano: [7, 4, 7], rot: [4, 4, 0], plague: [4, 4, 0], snow: [2, 2, 2]
};
var TALLK = { forest: 1, hill: 1, mount: 1, pillar: 1 };
DS.THEMES = THEMES;



var SEASON_OK = { grass: 1, meadow: 1, lake: 1, highland: 1, ruins: 1 }, SEASON_SOFT = { coast: 1, isle: 1 }, seasonC = {};
var mixC = {};
function mix(a, b, f) { var mk = a + b + f, mv = mixC[mk]; return mv || (mixC[mk] = mix0(a, b, f)); }
function mix0(a, b, f) { var x = parseInt(a.slice(1), 16), y = parseInt(b.slice(1), 16), r = Math.round((x >> 16) + ((y >> 16) - (x >> 16)) * f), g = Math.round(((x >> 8) & 255) + (((y >> 8) & 255) - ((x >> 8) & 255)) * f), bl = Math.round((x & 255) + ((y & 255) - (x & 255)) * f); return '#' + ((1 << 24) | (r << 16) | (g << 8) | bl).toString(16).slice(1); }
function palOf(m) {
  var th = THEMES[m.theme] ? m.theme : 'grass', T = THEMES[th], se = m.season;
  if (!(se >= 1 && se <= 3) || !SEASON_OK[th]) return T;
  var key = th + ':' + se; if (seasonC[key]) return seasonC[key];
  var o = {}, k; for (k in T) o[k] = T[k];
  if (se === 1) { o.b = mix(T.b, '#3f8f3a', 0.22); o.d = mix(T.d, '#357a33', 0.22); o.l = mix(T.l, '#58a84a', 0.22); o.tree = mix(T.tree, '#1f5a2a', 0.25); o.treeL = mix(T.treeL, '#3f9040', 0.25); }
  else if (se === 2) { o.b = mix(T.b, '#c2a04a', 0.42); o.d = mix(T.d, '#a8843a', 0.42); o.l = mix(T.l, '#dcbc62', 0.42); o.hill = mix(T.hill, '#d8b866', 0.4); o.hillD = mix(T.hillD, '#8a6a34', 0.35);
    o.tree = mix(T.tree, '#c2622a', 0.72); o.treeL = mix(T.treeL, '#eaa23c', 0.78); o.treeD = mix(T.treeD, '#7a3418', 0.6); }
  else { o.b = mix(T.b, '#dfe8f0', 0.4); o.d = mix(T.d, '#c5d2df', 0.4); o.l = mix(T.l, '#f4f8fb', 0.5); o.hill = mix(T.hill, '#f4f8fb', 0.6); o.hillD = mix(T.hillD, '#a9bccd', 0.4);
    o.tree = mix(T.tree, '#4a7a6a', 0.6); o.treeL = mix(T.treeL, '#eef5f8', 0.85); o.treeD = mix(T.treeD, '#2c5246', 0.5); o.road = mix(T.road, '#d6d2cc', 0.3); o.roadD = mix(T.roadD, '#b8b2aa', 0.3);
    o.water = mix(T.water, '#8fc3dc', 0.3); o.waterL = mix(T.waterL, '#e9f7fd', 0.35); o.deco = 0; o.winter = 1; }
  return (seasonC[key] = o);
}
DS.seasonNow = function () { try { var s = DS.G && DS.G.save; return s && DS.calNow ? DS.calNow(s).season : null; } catch (e) { return null; } };
DS.seasonLand = function (theme) { return SEASON_OK[theme] ? 2 : SEASON_SOFT[theme] ? 1 : 0; };      // 2 = 땅 빛깔까지 · 1 = 지붕 · 공기만 · 0 = 계절이 없는 땅

function hash(x, y, s) {
  var h = (x * 374761393 + y * 668265263 + s * 2147483647) | 0;
  h = (h ^ (h >>> 13)) * 1274126177 | 0;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
var shC = {};
function shade(hex, f) { var sk = hex + '|' + f, sv = shC[sk]; return sv || (shC[sk] = shade0(hex, f)); }      // 2.14 gfx: 칸마다 같은 색을 다시 셈하지 않는다
function shade0(hex, f) {   // f<0 어둡게, f>0 밝게
  var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  function c(v) { return Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f))); }
  return 'rgb(' + c(r) + ',' + c(g) + ',' + c(b) + ')';
}
DS.shade = shade;

function chk(hex, f) { var n = parseInt(hex.slice(1), 16), L = ((n >> 16) * 30 + ((n >> 8) & 255) * 59 + (n & 255) * 11) / 100; return shade(hex, L < 120 ? f * 0.5 : f); }


function paintTile(g, kind, T, tx, ty, seed, frame, nb, tall) {
  var ox = tx * 16, oy = ty * 16, i, x, y, r, c, fs0 = null;
  function px(x, y, c) { if (c !== fs0) { g.fillStyle = c; fs0 = c; } g.fillRect(ox + x, oy + y, 1, 1); }
  function rect(x, y, w, h, c) { if (c !== fs0) { g.fillStyle = c; fs0 = c; } g.fillRect(ox + x, oy + y, w, h); }
  function rnd(n) { return hash(tx * 31 + n, ty * 17 + n * 7, seed + n); }
  function ground(base, dk, lt) {
    rect(0, 0, 16, 16, base);      // 2.14 gfx: 바둑판 무늬를 걷었다 (칸 눈금은 빛 굽기의 모서리 점이 맡는다)
    for (i = 0; i < 4; i++) px(Math.floor(rnd(i) * 16), Math.floor(rnd(i + 40) * 16), dk);      // 2.14 gfx: 잔점을 줄였다 (칸 모서리 눈금이 묻히지 않게)
    for (i = 0; i < 3; i++) px(Math.floor(rnd(i + 80) * 16), Math.floor(rnd(i + 120) * 16), lt);
  }
  function joins(k) { return k === 'road' || k === 'bridge' || k === null; }      // 길이 이어지는 이웃 (지도 밖 포함)

  function blob(bx, by, br, sq, cm, cl, cd, co) {
    for (var yy = Math.floor(by - br - 1); yy <= by + br + 1; yy++) for (var xx = Math.floor(bx - br - 1); xx <= bx + br + 1; xx++) {
      if (xx < -3 || xx > 18 || yy < -9 || yy > 15) continue;      // 2.14 gfx: 수관은 윗칸 · 옆칸으로 조금 넘친다
      var rr2 = Math.sqrt((xx - bx) * (xx - bx) + (yy - by) * (yy - by) * sq);
      if (rr2 <= br) px(xx, yy, (xx < bx + 0.5 && yy < by && rr2 < br * 0.7) ? cl : (yy > by + br * 0.45 || xx > bx + br * 0.65 ? cd : cm));
      else if (rr2 <= br + 0.9 && yy > by - 1) px(xx, yy, co);
    }
  }

  function mound(mx, my, rx, ry) {
    for (var yy = -4; yy < 16; yy++) for (var xx = -3; xx < 19; xx++) {
      var ex = (xx - mx) / rx, ey = (yy - my) / ry, e = ex * ex + ey * ey;
      if (e <= 1) px(xx, yy, yy >= my + ry * 0.62 ? T.hillD : (ey < -0.35 ? shade(T.hill, 0.18) : T.hill));
      else if (e <= 1.4 && yy > my + ry * 0.55) px(xx, yy, shade(T.hillD, -0.3));
    }
  }
  function water(base, lt, dk) {
    rect(0, 0, 16, 16, base);
    for (i = 0; i < 4; i++) {
      x = Math.floor(rnd(i + 3) * 12) + (frame ? 2 : 0); y = Math.floor(rnd(i + 23) * 14) + 1;
      rect(x % 13, y, 3, 1, lt);
      rect((x + 7) % 13, (y + 5) % 15, 2, 1, dk);
    }
  }
  switch (kind) {
    case 'plain':
      ground(T.b, T.d, T.l);
      if (rnd(200) > 0.6) { x = 2 + Math.floor(rnd(201) * 11); y = 3 + Math.floor(rnd(202) * 10); px(x, y, T.l); px(x + 1, y - 1, T.l); px(x + 2, y, T.l); }
      r = rnd(210);
      var pl = T.winter ? PROPS.snow : PROPS[T.name];
      if (r > 0.84 && pl && (T.deco || T.winter)) {      // 2.14 gfx: 땅마다 다른 잔소품 — 같은 무늬가 줄지어 보이지 않게 드문드문
        x = 2 + Math.floor(rnd(211) * 9); y = 4 + Math.floor(rnd(212) * 7);
        var big = r > 0.93, dkc = shade(T.d, -0.3);
        switch (pl[Math.floor(rnd(214) * pl.length)]) {
          case 'flower': c = ["#ffffff", "#ffe27a", "#ff9db5", "#c9b6ff"][Math.floor(rnd(213) * 4)]; px(x, y, c); px(x + 1, y + 1, T.d); if (big) { px(x + 4, y + 2, c); px(x + 4, y + 3, T.d); px(x + 2, y + 4, c); } break;
          case 'pebble': rect(x, y, 2, 1, T.rock); px(x, y - 1, T.rockL); px(x + 2, y, T.rockD); if (big) { px(x + 5, y + 3, T.rockL); px(x + 6, y + 3, T.rockD); } break;
          case 'bone': if (big) { rect(x, y, 3, 2, shade(T.l, 0.45)); px(x, y + 1, T.d); px(x + 2, y + 1, T.d); px(x + 1, y + 2, shade(T.l, 0.45)); } else { c = shade(T.l, 0.4); rect(x, y, 4, 1, c); px(x - 1, y - 1, c); px(x - 1, y + 1, c); px(x + 4, y - 1, c); px(x + 4, y + 1, c); } break;
          case 'crack': px(x, y, dkc); px(x + 1, y + 1, dkc); px(x + 2, y + 1, dkc); px(x + 3, y + 2, dkc); if (big) { px(x + 4, y + 2, dkc); px(x + 2, y + 2, dkc); px(x + 2, y + 3, dkc); } break;
          case 'icex': px(x, y, "#ffffff"); px(x - 1, y, T.d); px(x + 1, y, T.d); px(x, y - 1, T.d); px(x, y + 1, T.d); break;
          case 'tuft': rect(x, y, 1, 3, T.l); rect(x + 2, y - 1, 1, 4, T.l); rect(x + 4, y + 1, 1, 2, T.l); px(x + 1, y + 3, T.d); px(x + 3, y + 3, T.d); break;
          case 'bush': rect(x, y + 4, 6, 1, dkc); blob(x + 2.5, y + 1.5, 2.6, 1.3, T.tree, T.treeL, T.treeD, shade(T.treeD, -0.35)); break;
          case 'rock': rect(x, y + 4, 6, 1, dkc); rect(x, y + 1, 6, 3, T.rock); rect(x + 1, y, 4, 1, T.rockL); rect(x, y + 1, 2, 1, T.rockL); rect(x + 4, y + 2, 2, 2, T.rockD); if (big) { rect(x + 6, y + 3, 2, 1, T.rock); px(x + 6, y + 2, T.rockL); } break;
          case 'heather': c = big ? '#d6a8e0' : '#b48ad0'; px(x, y + 1, c); px(x + 2, y, c); px(x + 3, y + 2, c); px(x + 5, y + 1, c); px(x + 1, y + 3, c); rect(x + 1, y + 2, 1, 1, T.d); rect(x + 3, y + 3, 2, 1, T.d); px(x + 4, y, T.l); break;
          case 'reed': for (i = 0; i < 3; i++) { rect(x + i * 2, y - (i & 1), 1, 5 + (i & 1), T.reed); px(x + i * 2, y - 1 - (i & 1), i === 1 ? '#8a6a3a' : shade(T.reed, 0.3)); } px(x + 1, y + 5, T.d); px(x + 3, y + 5, T.d); break;
          case 'shell': rect(x, y, 2, 2, '#fbe3d6'); px(x, y, '#ffffff'); px(x + 1, y + 1, '#e8b0a0'); px(x + 2, y + 2, T.d); if (big) { px(x + 5, y + 3, '#fbe3d6'); px(x + 6, y + 4, T.d); } break;
          case 'star': c = '#f0925a'; rect(x, y + 1, 3, 1, c); rect(x + 1, y, 1, 3, c); px(x + 1, y + 1, '#ffc08a'); px(x + 3, y + 3, T.d); break;
          case 'drift': rect(x, y, 6, 1, '#8a6a4a'); px(x + 1, y - 1, '#a8855e'); px(x + 4, y - 1, '#8a6a4a'); rect(x + 1, y + 1, 5, 1, T.d); break;
          case 'cactus': rect(x + 2, y - 2, 2, 7, T.tree); rect(x + 2, y - 2, 1, 7, T.treeL); rect(x, y, 1, 3, T.tree); px(x + 1, y + 2, T.tree); rect(x + 5, y - 1, 1, 3, T.tree); px(x + 4, y + 1, T.tree); rect(x + 1, y + 5, 5, 1, dkc); if (big) px(x + 2, y - 3, '#ff9db5'); break;
          case 'skull': c = '#efe6d0'; rect(x, y, 4, 3, c); rect(x + 1, y + 3, 2, 1, c); px(x + 1, y + 1, '#3a3030'); px(x + 3, y + 1, '#3a3030'); px(x, y, '#ffffff'); rect(x, y + 4, 5, 1, dkc); if (big) { rect(x + 5, y + 2, 3, 1, c); px(x + 8, y + 1, c); px(x + 8, y + 3, c); } break;
          case 'ripple': rect(x, y, 7, 1, T.d); rect(x + 1, y - 1, 5, 1, T.l); rect(x + 3, y + 3, 6, 1, T.d); rect(x + 4, y + 2, 4, 1, T.l); break;
          case 'drybush': c = '#8a6a3a'; px(x + 2, y + 3, c); px(x + 2, y + 2, c); px(x + 1, y + 1, c); px(x, y, c); px(x + 3, y + 1, c); px(x + 4, y, c); px(x + 2, y, c); px(x + 5, y + 2, c); rect(x + 1, y + 4, 4, 1, dkc); break;
          case 'grave': rect(x, y - 1, 4, 6, T.rock); rect(x + 1, y - 2, 2, 1, T.rock); rect(x, y - 1, 1, 6, T.rockL); px(x + 1, y - 2, T.rockL); rect(x + 3, y, 1, 5, T.rockD); px(x + 2, y, T.rockD); rect(x + 1, y + 1, 3, 1, T.rockD); px(x + 2, y + 2, T.rockD); rect(x - 1, y + 5, 7, 1, dkc); break;
          case 'twig': c = T.trunk; px(x, y + 3, c); px(x + 1, y + 2, c); px(x + 2, y + 2, c); px(x + 3, y + 1, c); px(x + 4, y, c); px(x + 2, y + 1, c); px(x + 2, y, c); px(x + 5, y + 1, c); break;
          case 'mush': rect(x, y, 4, 2, '#d8b8a0'); rect(x + 1, y - 1, 2, 1, '#e8cdb8'); px(x + 1, y, '#f6ece0'); rect(x + 1, y + 2, 2, 2, '#efe6d0'); rect(x, y + 4, 4, 1, dkc); if (big) { rect(x + 5, y + 2, 2, 1, '#d8b8a0'); px(x + 5, y + 3, '#efe6d0'); } break;
          case 'puddle': c = mix(T.b, T.waterD, 0.55); rect(x, y, 7, 2, c); rect(x + 1, y - 1, 5, 1, c); rect(x + 1, y + 2, 5, 1, c); px(x + 2, y, mix(c, '#ffffff', 0.3)); px(x + 3, y, mix(c, '#ffffff', 0.3)); break;
          case 'crystal': rect(x + 1, y - 2, 2, 7, T.snow); rect(x + 1, y - 2, 1, 7, mix(T.snow, '#ffffff', 0.5)); px(x + 1, y - 3, mix(T.snow, '#ffffff', 0.5)); rect(x + 3, y + 1, 1, 4, T.treeL); if (big) { rect(x + 4, y + 2, 2, 3, T.snow); px(x + 4, y + 1, mix(T.snow, '#ffffff', 0.5)); } rect(x, y + 5, 6, 1, dkc); break;
          case 'rune': rect(x, y, 5, 4, T.rockD); rect(x, y, 5, 1, T.rockL); rect(x, y + 4, 6, 1, dkc); px(x + 1, y + 2, T.snow); px(x + 3, y + 2, T.snow); px(x + 2, y + 1, mix(T.snow, '#ffffff', 0.5)); break;
          case 'stump': rect(x, y, 4, 3, '#2a1c1c'); rect(x, y, 4, 1, '#54403a'); px(x + 1, y, '#6a5048'); rect(x, y + 3, 5, 1, dkc); if (big) px(x + 2, y + 1, '#ff9a3c'); break;
          case 'ashpile': c = shade(T.l, 0.3); rect(x, y + 1, 6, 2, c); rect(x + 1, y, 3, 1, c); px(x + 2, y, shade(T.l, 0.5)); px(x + 4, y + 2, T.d); px(x + 1, y + 2, T.d); break;
          case 'embers': px(x, y, dkc); px(x + 1, y + 1, dkc); px(x + 2, y + 1, '#ff7a2a'); px(x + 3, y + 2, dkc); px(x + 4, y + 2, '#ffd75e'); px(x + 5, y + 3, dkc); if (big) { px(x + 2, y + 2, dkc); px(x + 2, y + 3, '#ff7a2a'); } break;
          case 'shard': c = '#1c1418'; for (i = 0; i < 6; i++) rect(x + 2 - (i >> 1), y - 1 + i, 1 + (i >> 1) * 2 - (i > 3 ? 0 : 0), 1, c); rect(x + 2, y - 1, 1, 4, '#8a7a86'); px(x + 1, y + 3, '#5a4c56'); rect(x - 1, y + 5, 7, 1, dkc); break;
          case 'vent': rect(x, y, 6, 3, '#1a0c0c'); rect(x + 1, y - 1, 4, 1, '#1a0c0c'); rect(x + 1, y + 1, 4, 1, '#ff7a2a'); px(x + 2, y + 1, '#ffd75e'); px(x + 3, y - 3, shade(T.l, 0.3)); break;
          case 'arrow': c = '#8a7a58'; px(x, y + 4, c); px(x + 1, y + 3, c); px(x + 2, y + 2, c); px(x + 3, y + 1, c); px(x + 4, y, '#e0525e'); px(x + 5, y, '#e0525e'); px(x + 4, y - 1, '#e0525e'); px(x + 1, y + 5, dkc); break;
          case 'helm': rect(x, y + 1, 4, 3, '#8f9ab3'); rect(x + 1, y, 2, 1, '#8f9ab3'); px(x + 1, y + 1, '#c9d2e4'); rect(x, y + 3, 4, 1, '#5a6478'); rect(x, y + 4, 5, 1, dkc); break;
          case 'snowmound': rect(x, y + 1, 6, 2, '#ffffff'); rect(x + 1, y, 4, 1, '#ffffff'); rect(x + 1, y + 3, 6, 1, T.d); break;
          case 'crater': rect(x + 1, y, 4, 1, T.d); rect(x, y + 1, 1, 2, T.d); rect(x + 5, y + 1, 1, 2, T.l); rect(x + 1, y + 3, 4, 1, T.l); break;
          case 'pot': c = '#b06a4a'; rect(x, y + 1, 4, 4, c); rect(x + 1, y, 2, 1, '#d08a66'); px(x, y + 1, '#d08a66'); px(x + 3, y + 1, T.b); px(x + 3, y + 2, '#7a4630'); rect(x, y + 5, 5, 1, dkc); break;
        }
      }
      break;
    case 'road':
      rect(0, 0, 16, 16, T.road);
      for (i = 0; i < 8; i++) px(Math.floor(rnd(i) * 16), Math.floor(rnd(i + 40) * 16), T.roadD);
      for (i = 0; i < 3; i++) px(Math.floor(rnd(i + 80) * 16), Math.floor(rnd(i + 120) * 16), shade(T.road, 0.2));
      for (i = 0; i < 2; i++) { x = 2 + Math.floor(rnd(i + 150) * 11); y = 2 + Math.floor(rnd(i + 160) * 11); rect(x, y, 2, 1, T.roadD); px(x, y - 1, shade(T.road, 0.2)); }      // 자갈
      var rl = !joins(nb.l), rr = !joins(nb.r), ru = !joins(nb.u), rd = !joins(nb.d), eg = shade(T.roadD, -0.12);
      if (rl) rect(0, 0, 1, 16, T.roadD);
      if (rr) rect(15, 0, 1, 16, T.roadD);
      if (ru) rect(0, 0, 16, 1, T.roadD);
      if (rd) rect(0, 15, 16, 1, eg);

      if (rl && ru) { rect(0, 0, 2, 1, T.b); px(0, 1, T.b); px(2, 0, T.roadD); px(1, 1, T.roadD); px(0, 2, T.roadD); }
      if (rr && ru) { rect(14, 0, 2, 1, T.b); px(15, 1, T.b); px(13, 0, T.roadD); px(14, 1, T.roadD); px(15, 2, T.roadD); }
      if (rl && rd) { rect(0, 15, 2, 1, T.b); px(0, 14, T.b); px(2, 15, eg); px(1, 14, eg); px(0, 13, eg); }
      if (rr && rd) { rect(14, 15, 2, 1, T.b); px(15, 14, T.b); px(13, 15, eg); px(14, 14, eg); px(15, 13, eg); }
      break;
    case 'forest':
      if (!tall) { ground(T.b, T.d, T.l); break; }      // 2.14 gfx: 키 큰 것은 둘째 차례에 — 윗칸을 조금 덮어 숲이 겹쳐 보인다
      var tl = TREES[T.name] || TREES.grass, fv = tl[Math.floor(rnd(220) * tl.length)], fo = shade(T.treeD, -0.35), jx = Math.floor(rnd(221) * 3) - 1, bs = shade(T.d, -0.25);

      if (fv < 3) { if (nb.l === 'forest') { blob(-0.5, 9, 3.4, 1.2, T.treeD, T.treeD, T.treeD, fo); } if (nb.r === 'forest') { blob(15.5, 9, 3.4, 1.2, T.tree, T.tree, T.treeD, fo); } }
      if (fv === 0) {      // 둥근 큰 나무
        rect(4, 13, 9, 2, bs); rect(7 + jx, 8, 2, 6, T.trunk);
        blob(7.5 + jx, 3, 5.7, 1.2, T.tree, T.treeL, T.treeD, fo);
        px(5 + jx, 1, shade(T.treeL, 0.25)); px(6 + jx, 0, shade(T.treeL, 0.25));
      } else if (fv === 1) {      // 키 큰 나무와 어린 나무
        rect(2, 13, 12, 2, bs); rect(5, 7, 2, 7, T.trunk); rect(11, 11, 1, 3, T.trunk);
        blob(11.5, 9.5, 3, 1.2, T.tree, T.treeL, T.treeD, fo);
        blob(5.5, 2, 4.9, 1.25, T.tree, T.treeL, T.treeD, fo);
        px(4, -1, shade(T.treeL, 0.25));
      } else if (fv === 2) {      // 뾰족한 침엽수
        rect(4, 13, 9, 2, bs); rect(7 + jx, 11, 2, 3, T.trunk);
        for (y = 0; y < 15; y++) { var fw = 1 + Math.floor(y * 0.42) + (y % 4 === 3 ? 1 : 0), cxp = 8 + jx; for (x = cxp - fw; x < cxp + fw; x++) px(x, y - 3, x < cxp - 1 && y % 4 < 2 ? T.treeL : (x > cxp || y % 4 === 3 ? T.treeD : T.tree)); px(cxp - fw - 1, y - 3, fo); px(cxp + fw, y - 3, fo); }
        px(7 + jx, -4, fo); px(8 + jx, -4, fo);
      } else if (fv === 3) {      // 야자나무
        rect(5, 13, 8, 2, bs);
        for (y = 1; y < 14; y++) { x = 8 + jx - (y < 5 ? 1 : 0) + (y > 10 ? 1 : 0); rect(x, y, 2, 1, y % 3 === 0 ? shade(T.trunk, -0.2) : T.trunk); px(x, y, shade(T.trunk, 0.2)); }
        var fr = [[-1, 0, -1], [-2, -1, -1], [-3, -1, 0], [-4, 0, 1], [-5, 1, 1], [-6, 3, 1], [1, 0, -1], [2, -1, -1], [3, -1, 0], [4, 0, 1], [5, 1, 1], [6, 3, 1], [-1, -2, -1], [-2, -3, 0], [-3, -4, 0], [1, -2, -1], [2, -3, 0], [3, -4, 0], [0, -2, -1], [0, -3, -1]];
        for (i = 0; i < fr.length; i++) { x = 7 + jx + fr[i][0] + (fr[i][0] > 0 ? 1 : 0); y = 1 + fr[i][1]; rect(x, y, 1, 2, fr[i][2] > 0 ? T.treeD : T.tree); px(x, y, fr[i][2] < 0 ? T.treeL : T.tree); px(x, y + 2, fo); }
        rect(7 + jx, 0, 2, 2, T.tree); px(7 + jx, 2, '#6a4a2a'); px(8 + jx, 2, '#8a6238');
      } else if (fv === 4 || fv === 7) {      // 잎 진 나무 (7 = 불탄 나무: 불씨가 남았다). 좌우로 뒤집히고 자리도 조금씩 달라 줄 맞춰 서지 않는다
        var tk = fv === 7 ? '#2a1a1c' : T.trunk, tkL = fv === 7 ? '#4a3034' : mix(T.trunk, T.treeL, 0.45), ms = rnd(225) > 0.5 ? 1 : -1, dj = Math.floor(rnd(226) * 5) - 2, dy0 = Math.floor(rnd(227) * 3), bxm = 7 + dj + (ms < 0 ? 1 : 0);
        rect(5 + dj, 13, 7, 2, bs); rect(7 + dj, 3 + dy0, 2, 11 - dy0, tk); rect(7 + dj, 3 + dy0, 1, 11 - dy0, tkL); px(6 + dj, 13, tk); px(9 + dj, 13, tk);
        var br = [[-1, 6], [-2, 5], [-3, 4], [-3, 3], [-4, 2], [-4, 1], [-5, 0], [-2, 3], [-2, 2], [2, 8], [3, 7], [4, 6], [4, 5], [5, 4], [6, 3], [3, 5], [3, 4], [0, 2], [1, 1], [1, 0], [0, -1], [1, -2], [2, -3], [-1, 0], [-2, -1]];
        for (i = 0; i < br.length; i++) px(bxm + br[i][0] * ms, br[i][1] + dy0, br[i][0] * ms < 0 ? tkL : tk);
        if (fv === 7) { px(bxm + 6 * ms, 2 + dy0, '#ff9a3c'); px(bxm - 5 * ms, -1 + dy0, '#ff7a2a'); px(bxm + 2 * ms, -4 + dy0, '#ffd75e'); px(8 + dj, 9, '#ff7a2a'); }
        else if (rnd(223) > 0.5) { px(bxm - 5 * ms, -1 + dy0, T.treeL); px(bxm + 6 * ms, 2 + dy0, T.treeL); px(bxm + 2 * ms, -4 + dy0, T.treeL); }
      } else if (fv === 5) {      // 수정 기둥
        rect(3, 13, 11, 2, bs); var cw = mix(T.snow, '#ffffff', 0.45);
        for (y = -4; y < 14; y++) { var hw2 = y < 0 ? 1 + ((y + 4) >> 1) : 3; rect(8 + jx - hw2, y, hw2, 1, T.treeL); rect(8 + jx, y, hw2, 1, T.tree); px(8 + jx - hw2, y, cw); px(8 + jx + hw2 - 1, y, T.treeD); }
        for (y = 5; y < 14; y++) { rect(2 + ((13 - y) >> 3), y, 3, 1, T.treeL); px(2 + ((13 - y) >> 3), y, cw); px(4 + ((13 - y) >> 3), y, T.treeD); }
        for (y = 7; y < 14; y++) { rect(11, y, 3, 1, T.tree); px(11, y, T.treeL); px(13, y, T.treeD); }
        px(3, 4, cw); px(12, 6, T.treeL); px(7 + jx, -5, cw); px(6 + jx, -1, T.snow);
      } else {      // 선인장
        rect(4, 13, 9, 2, bs);
        rect(6 + jx, -1, 4, 15, T.tree); rect(6 + jx, -1, 1, 15, T.treeL); rect(9 + jx, 0, 1, 14, T.treeD); rect(7 + jx, -2, 2, 1, T.tree);
        rect(2 + jx, 3, 2, 5, T.tree); rect(2 + jx, 3, 1, 5, T.treeL); rect(4 + jx, 6, 2, 2, T.tree); px(2 + jx, 2, T.tree); px(3 + jx, 2, T.tree);
        rect(12 + jx, 1, 2, 6, T.tree); rect(13 + jx, 1, 1, 6, T.treeD); rect(10 + jx, 5, 2, 2, T.tree); px(12 + jx, 0, T.tree); px(13 + jx, 0, T.treeD);
        for (i = 0; i < 4; i++) px(7 + jx + (i & 1), 2 + i * 3, T.treeD);
        if (rnd(224) > 0.6) { px(7 + jx, -3, '#ff9db5'); px(8 + jx, -3, '#ffd0dc'); }
      }
      break;
    case 'hill':
      if (!tall) { ground(T.b, T.d, T.l); break; }
      var hv = Math.floor(rnd(240) * 3), hl = shade(T.hill, 0.18), hj = Math.floor(rnd(241) * 5) - 2, hy = Math.floor(rnd(242) * 4) - 2;
      if (nb.l === 'hill' && rnd(243) > 0.55) { rect(0, 8, 3, 3, T.hill); rect(0, 11, 3, 2, T.hillD); rect(0, 8, 3, 1, hl); }      // 옆 언덕과 등성이가 이어진다 (가끔만 — 줄줄이 이어지면 띠처럼 보인다)
      if (hv === 1) { mound(5 + hj, 7 + hy, 5.4, 4.8); mound(10.5 + hj, 9.5 + hy, 5.4, 4.2); px(4 + hj, 6 + hy, T.hillD); px(11 + hj, 8 + hy, hl); }      // 겹친 두 둔덕
      else if (hv === 2) { mound(8.5 + hj, 8 + hy, 6.4, 5); px(4 + hj, 7 + hy, T.hillD); px(11 + hj, 6 + hy, T.hillD); px(12 + hj, 7 + hy, hl); px(7 + hj, 5 + hy, hl); }
      else { mound(7.5 + hj, 7 + hy, 7.6, 6.4); px(5 + hj, 6 + hy, T.hillD); px(10 + hj, 8 + hy, T.hillD); px(8 + hj, 4 + hy, shade(T.hill, 0.3)); }
      break;
    case 'mount':
      if (!tall) { ground(T.b, T.d, T.l); break; }
      var mv = Math.floor(rnd(230) * 3), pk = mv === 0 ? [[7.5, -2, 1.9, 1]] : mv === 1 ? [[5.5, -1, 1.9, 1], [11.5, 4, 1.7, 1]] : [[9.5, -2, 1.9, 1], [4, 5, 1.7, 1]];

      var mjx = Math.floor(rnd(231) * 3) - 1, mjy = Math.floor(rnd(232) * 3) - (rnd(234) > 0.7 ? 3 : 0), mjs = 0.92 + rnd(233) * 0.2, mb = nb.d === 'mount' ? 16 : 15;
      for (i = 0; i < pk.length; i++) { pk[i][0] += mjx; pk[i][1] += mjy; pk[i][2] *= mjs; }
      if (nb.l === 'mount') pk.push([-1.5, 8, 1.5, 0]);      // 능선: 옆 산과 어깨가 맞닿는다
      if (nb.r === 'mount') pk.push([16.5, 8, 1.5, 0]);
      var mo = shade(T.rockD, -0.4), sn = shade(T.snow, -0.12);
      for (x = 0; x < 16; x++) {
        var mt = 99, own = null;
        for (i = 0; i < pk.length; i++) { r = pk[i][1] + Math.abs(x + 0.5 - pk[i][0]) * pk[i][2]; if (r < mt) { mt = r; own = pk[i]; } }
        mt = Math.round(mt); if (mt > 14) continue;
        for (y = mt; y < mb; y++) {
          c = x + 0.5 < own[0] - (y > own[1] + 6 ? 1 : 0) ? T.rockL : (x + 0.5 > own[0] + 2 ? T.rockD : T.rock);
          if (own[3] && y < own[1] + 4 - ((x + (own[0] | 0)) & 1)) c = x + 0.5 > own[0] + 1 ? sn : T.snow;
          else if ((x * 7 + y * 3 + (seed & 7)) % 11 === 0) c = T.rockD;      // 바위 결
          px(x, y, c);
        }
        px(x, mt - 1, mo);
      }
      if (mb === 15) rect(nb.l === 'mount' ? 0 : 1, 15, nb.l === 'mount' ? (nb.r === 'mount' ? 16 : 15) : (nb.r === 'mount' ? 15 : 14), 1, shade(T.rockD, -0.25));      // 발치의 짙은 줄은 맨 아랫줄 산에만 (산줄기 속은 아랫산이 덮는다)
      break;
    case 'water': water(T.water, T.waterL, T.waterD); break;
    case 'ford':
      water(T.ford, shade(T.ford, 0.3), T.water);
      for (i = 0; i < 3; i++) { x = 1 + Math.floor(rnd(i + 60) * 12); y = 1 + Math.floor(rnd(i + 70) * 12); rect(x, y, 2, 2, T.rock); px(x, y, T.rockL); }
      break;
    case 'bridge':
      water(T.water, T.waterL, T.waterD);
      var vert = (nb.l === 'water' || nb.r === 'water' || nb.l === 'ford' || nb.r === 'ford');
      if (vert) {
        rect(2, 0, 12, 16, T.plank);
        for (y = 3; y < 16; y += 4) rect(2, y, 12, 1, T.plankD);
        rect(2, 0, 1, 16, T.plankD); rect(13, 0, 1, 16, T.plankD);
      } else {
        rect(0, 2, 16, 12, T.plank);
        for (x = 3; x < 16; x += 4) rect(x, 2, 1, 12, T.plankD);
        rect(0, 2, 16, 1, T.plankD); rect(0, 13, 16, 1, T.plankD);
      }
      break;
    case 'wall':      // 2.14 gfx: 벽에 두께 — 아래가 트인 벽은 윗면(밝다) + 앞면(벽돌), 속 벽은 윗면만
      var wtop = lum(T.wallL) - lum(T.wall) > 55 ? mix(T.wall, '#ffffff', 0.16) : mix(T.wall, T.wallL, 0.72), wj = mix(wtop, T.wallD, 0.28), face = nb.d !== 'wall' && nb.d !== null && nb.d !== 'void';
      rect(0, 0, 16, 16, wtop);
      if (!face) {
        rect(0, 7, 16, 1, wj); rect(((ty & 1) ? 4 : 11), 0, 1, 7, wj); rect(((ty & 1) ? 11 : 4), 8, 1, 8, wj); rect(0, 15, 16, 1, wj);
        for (i = 0; i < 2; i++) px(1 + Math.floor(rnd(i) * 14), 1 + Math.floor(rnd(i + 9) * 13), mix(wtop, '#ffffff', 0.14));
      } else {
        rect(((tx & 1) ? 5 : 10), 0, 1, 6, wj);
        rect(0, 6, 16, 1, T.wallL); rect(0, 7, 16, 9, T.wall); rect(0, 7, 16, 1, mix(T.wall, T.wallD, 0.45));
        rect(0, 11, 16, 1, T.wallD); for (x = 3; x < 16; x += 8) rect(x, 8, 1, 3, T.wallD); for (x = 7; x < 16; x += 8) rect(x, 12, 1, 3, T.wallD);
        rect(0, 15, 16, 1, shade(T.wallD, -0.25));
        for (i = 0; i < 2; i++) px(Math.floor(rnd(i) * 16), 8 + Math.floor(rnd(i + 9) * 6), shade(T.wall, 0.12));
        if (nb.torch) { rect(7, 10, 2, 4, '#2a2028'); rect(6, 9, 4, 1, '#2a2028'); rect(7, 7, 2, 2, '#ff9a3c'); px(7 + (frame ? 1 : 0), 6, '#ffd75e'); px(7 + (frame ? 0 : 1), 7, '#ffe9a0'); px(8 - (frame ? 1 : 0), 5, '#ff7a2a'); }      // 벽 횃불 (빛 굽기가 바닥에 불빛을 얹는다)
      }
      if (nb.u !== 'wall' && nb.u !== null) rect(0, 0, 16, 1, lum(T.wallL) - lum(T.wall) > 55 ? T.wallL : mix(wtop, '#ffffff', 0.22));
      if (nb.l !== 'wall' && nb.l !== null) rect(0, 0, 1, face ? 6 : 16, mix(wtop, '#ffffff', 0.12));
      if (nb.r !== 'wall' && nb.r !== null) rect(15, 0, 1, face ? 6 : 16, wj);
      break;
    case 'floor': case 'pillar':
      if (tall) {      // 기둥: 받침 · 몸 · 머리. 머리가 윗칸으로 6px 솟는다
        rect(2, 14, 13, 1, shade(T.floorD, -0.3));
        rect(5, -3, 6, 15, T.wall); rect(5, -3, 2, 15, T.wallL); rect(9, -3, 2, 15, T.wallD); rect(7, -2, 1, 13, mix(T.wall, T.wallD, 0.4));
        rect(3, 11, 10, 3, T.wall); rect(3, 11, 10, 1, T.wallL); rect(11, 12, 2, 2, T.wallD); rect(3, 14, 10, 1, T.wallD);
        rect(3, -6, 10, 3, T.wallL); rect(4, -6, 8, 1, mix(T.wallL, '#ffffff', 0.25)); rect(11, -5, 2, 2, T.wall); rect(3, -3, 10, 1, T.wallD);
        break;
      }
      r = rnd(90); c = r < 0.34 ? T.floor : r < 0.67 ? chk(T.floor, 0.05) : mix(T.floor, T.floorD, 0.2);      // 2.14 gfx: 바둑판 대신 닳은 정도가 다른 판석
      rect(0, 0, 16, 16, c);
      rect(0, 0, 16, 1, T.floorD); rect(0, 0, 1, 16, T.floorD);
      rect(1, 1, 15, 1, T.floorL);
      if (kind === 'pillar') break;
      for (i = 0; i < 3; i++) px(2 + Math.floor(rnd(i) * 12), 3 + Math.floor(rnd(i + 30) * 11), T.floorD);
      r = rnd(99);
      if (r > 0.86) { x = 3 + Math.floor(rnd(98) * 6); y = 4 + Math.floor(rnd(97) * 6); px(x, y, T.floorD); px(x + 1, y + 1, T.floorD); px(x + 2, y + 1, T.floorD); px(x + 3, y + 2, T.floorD); px(x + 3, y + 3, T.floorD); px(x + 4, y + 4, T.floorD); px(x + 2, y + 2, T.floorD); }      // 금 간 판석
      else if (r > 0.78) { x = 3 + Math.floor(rnd(98) * 8); y = 5 + Math.floor(rnd(97) * 7); rect(x, y, 2, 1, T.floorL); px(x + 1, y + 1, T.floorD); px(x + 2, y + 1, T.floorD); px(x + 3, y - 1, T.floorL); }      // 부스러기
      break;
    case 'lava':
      rect(0, 0, 16, 16, T.lava);
      for (i = 0; i < 5; i++) {
        x = Math.floor(rnd(i + 5) * 12) + (frame ? 1 : 0); y = Math.floor(rnd(i + 15) * 12) + (frame ? 1 : 0);
        rect(x % 13, y % 13, 3, 2, T.lavaL); px((x + 1) % 13, y % 13, T.lavaH);
      }
      for (i = 0; i < 3; i++) px(Math.floor(rnd(i + 50) * 16), Math.floor(rnd(i + 60) * 16), T.lavaD);
      if (rnd(70) > 0.68) { c = mix(T.lava, T.lavaD, 0.6); x = 1 + Math.floor(rnd(71) * 9); y = 2 + Math.floor(rnd(72) * 9); rect(x, y, 5, 3, c); rect(x + 1, y - 1, 3, 1, c); rect(x + 1, y + 3, 3, 1, c); px(x + 4, y + 3, T.lavaH); px(x + 5, y + 2 - (frame ? 1 : 0), T.lavaH); px(x + 1, y, mix(T.lava, T.lavaD, 0.85)); }      // 2.14 gfx: 굳은 껍질 조각
      break;
    case 'swamp':
      rect(0, 0, 16, 16, T.swamp);
      for (i = 0; i < 4; i++) { x = Math.floor(rnd(i + 2) * 11); y = Math.floor(rnd(i + 12) * 12); rect(x, y, 4 + (i & 1), 2, T.swampD); }
      for (i = 0; i < 3; i++) { x = 1 + Math.floor(rnd(i + 30) * 13); y = 3 + Math.floor(rnd(i + 40) * 10); rect(x, y, 1, 3, T.reed); px(x, y - 1, shade(T.reed, 0.3)); }
      px(Math.floor(rnd(77) * 14) + 1, Math.floor(rnd(78) * 14) + (frame ? 1 : 0), shade(T.swamp, 0.3));
      break;
    case 'ice':
      rect(0, 0, 16, 16, T.ice);
      for (i = 0; i < 2; i++) { x = 2 + Math.floor(rnd(i + 4) * 9); y = 2 + Math.floor(rnd(i + 14) * 9); px(x, y + 2, T.iceL); px(x + 1, y + 1, T.iceL); px(x + 2, y, T.iceL); }
      px(Math.floor(rnd(31) * 15), Math.floor(rnd(32) * 15), T.iceD);
      px(Math.floor(rnd(33) * 15), Math.floor(rnd(34) * 15), T.iceD);
      break;
    case 'sand':
      rect(0, 0, 16, 16, T.sand);
      for (i = 0; i < 3; i++) { x = Math.floor(rnd(i + 3) * 10); y = 2 + Math.floor(rnd(i + 13) * 12); rect(x, y, 4 + (i & 1) * 2, 1, T.sandD); px(x + 1, y - 1, T.sandL); px(x + 2, y - 1, T.sandL); }
      for (i = 0; i < 4; i++) px(Math.floor(rnd(i + 50) * 16), Math.floor(rnd(i + 60) * 16), T.sandL);
      break;
    case 'house':
      ground(T.b, T.d, T.l);
      break;
    case 'fence':
      ground(T.b, T.d, T.l);
      rect(0, 3, 16, 11, T.treeD); rect(0, 2, 16, 9, T.tree);
      for (i = 0; i < 6; i++) { x = Math.floor(rnd(i + 5) * 14); y = 2 + Math.floor(rnd(i + 25) * 7); rect(x, y, 2, 2, T.treeL); }
      rect(0, 13, 16, 1, shade(T.treeD, -0.4));
      break;
    case 'void':
      rect(0, 0, 16, 16, T.sky);
      if (rnd(3) > 0.55) { x = Math.floor(rnd(4) * 9) + (frame ? 1 : 0); y = 2 + Math.floor(rnd(5) * 10); rect(x, y, 6, 2, T.skyL); rect(x + 1, y - 1, 3, 1, T.skyL); rect(x + 2, y + 2, 5, 1, shade(T.skyL, -0.12)); }
      else if (rnd(6) > 0.7) px(Math.floor(rnd(7) * 16), Math.floor(rnd(8) * 16), T.skyL);
      break;
  }
}


function landmark(g, icon, ox, oy) {
  var K = '#1b1626', x, y, i;
  function R(x, y, w, h, c) { g.fillStyle = c; g.fillRect(ox + x, oy + y, w, h); }
  function tri(cx, top, half, hgt, c, cD) { for (var y = 0; y < hgt; y++) { var hw = Math.max(1, Math.round(half * (y + 1) / hgt)); R(cx - hw, top + y, hw, 1, c); R(cx, top + y, hw, 1, cD); } }
  function ell(cx, cy, rx, ry, c) { for (var y = -ry; y <= ry; y++) { var hw = Math.round(rx * Math.sqrt(1 - (y * y) / (ry * ry + 0.01))); R(cx - hw, cy + y, hw * 2, 1, c); } }
  R(4, 29, 40, 3, 'rgba(0,0,0,.28)');
  switch (icon) {
    case 'castle': case 'fort': case 'icecastle':
      var c = icon === 'icecastle' ? ['#bfe3f2', '#8fc3dc', '#f2fbff', '#5aa0c8'] : icon === 'fort' ? ['#a08c66', '#6e5c3e', '#c2ae88', '#b84a55'] : ['#a09cad', '#6a6677', '#c9c6d6', '#e0525e'];
      R(8, 14, 32, 17, c[0]); R(34, 14, 6, 17, c[1]);
      for (x = 8; x < 40; x += 6) R(x, 11, 3, 3, c[2]);
      R(2, 7, 10, 24, c[0]); R(9, 7, 3, 24, c[1]); R(36, 7, 10, 24, c[0]); R(43, 7, 3, 24, c[1]);
      R(1, 4, 12, 4, c[2]); R(35, 4, 12, 4, c[2]); R(1, 4, 3, 2, K); R(6, 4, 2, 2, K); R(10, 4, 3, 2, K); R(35, 4, 3, 2, K); R(40, 4, 2, 2, K); R(44, 4, 3, 2, K);
      R(19, 19, 10, 12, K); R(21, 21, 6, 10, '#3d2616'); R(20, 18, 8, 1, K);
      R(5, 13, 2, 4, K); R(40, 13, 2, 4, K); R(23, 0, 1, 11, K); R(24, 1, 6, 4, c[3]); R(24, 5, 4, 1, c[3]);
      break;
    case 'tower':
      R(15, 4, 18, 27, '#6a5c8c'); R(27, 4, 6, 27, '#4a3f66'); R(13, 1, 22, 4, '#8f80b0'); R(13, 1, 3, 2, K); R(19, 1, 3, 2, K); R(26, 1, 3, 2, K); R(32, 1, 3, 2, K);
      R(20, 22, 8, 9, K); R(22, 24, 4, 7, '#ff4d6d'); R(21, 9, 3, 5, '#ffd24a'); R(21, 16, 3, 3, K); R(27, 12, 2, 4, K);
      break;
    case 'volcano':
      tri(24, 5, 23, 26, '#6d5a66', '#4a3a44'); R(17, 4, 14, 3, '#ff9a3c'); R(19, 3, 10, 1, '#ffd75e');
      R(22, 7, 2, 11, '#ff9a3c'); R(26, 7, 2, 7, '#ffd75e'); R(15, 18, 2, 5, '#d9442b'); R(21, 1, 2, 2, '#8a8494'); R(26, 0, 3, 2, '#a7a1b0');
      break;
    case 'pyramid':
      tri(24, 2, 23, 29, '#ecd08a', '#b89650');
      for (y = 8; y < 30; y += 5) R(24 - Math.round(23 * (y - 1) / 29), y, Math.round(46 * (y - 1) / 29), 1, 'rgba(90,60,20,.35)');
      R(21, 23, 6, 8, K); R(22, 24, 4, 7, '#3d2616');
      break;
    case 'cave':
      ell(24, 22, 22, 12, '#7d766a'); ell(22, 19, 16, 8, '#a9a294'); R(2, 26, 44, 6, '#7d766a'); ell(24, 25, 8, 9, K); R(16, 26, 16, 6, K); R(20, 9, 3, 2, '#c9c2b4');
      break;
    case 'camp':
      tri(15, 10, 11, 20, '#d9bc82', '#96753f'); R(13, 22, 4, 8, K); tri(35, 14, 9, 16, '#c0525e', '#7e2c3a'); R(34, 23, 3, 7, K);
      R(25, 2, 1, 12, K); R(26, 3, 6, 4, '#e0525e'); R(23, 26, 4, 3, '#ff9a3c'); R(24, 24, 2, 2, '#ffd75e');
      break;
    case 'village':
      R(4, 17, 16, 13, '#e2cfa6'); R(16, 17, 4, 13, '#b9a47a'); tri(12, 7, 11, 10, '#c0525e', '#8a3040'); R(9, 22, 5, 8, '#6f4a2c');
      R(28, 19, 15, 11, '#e2cfa6'); R(39, 19, 4, 11, '#b9a47a'); tri(35, 10, 10, 9, '#4c9a52', '#2f6b3a'); R(33, 23, 4, 7, '#6f4a2c'); R(15, 20, 3, 3, '#62b0ee');
      break;
    case 'temple': case 'ruin':
      var tc = icon === 'ruin' ? ['#8a8ea8', '#5c6080'] : ['#d8d2c0', '#a39c88'];
      R(3, 27, 42, 4, tc[1]); R(5, 25, 38, 2, tc[0]);
      [7, 16, 28, 37].forEach(function (cx, n) { var top = icon === 'ruin' ? [12, 18, 9, 21][n] : 10; R(cx, top, 4, 25 - top, tc[0]); R(cx + 3, top, 1, 25 - top, tc[1]); R(cx - 1, top - 1, 6, 2, tc[0]); });
      if (icon === 'temple') { tri(24, 1, 22, 8, tc[0], tc[1]); R(21, 16, 6, 9, K); } else { R(30, 24, 6, 3, tc[0]); R(12, 22, 3, 3, tc[1]); }
      break;
    case 'port':
      R(0, 25, 48, 3, '#a8754a'); for (x = 2; x < 48; x += 8) R(x, 25, 2, 7, '#6f4a2c');
      R(11, 16, 26, 7, '#7a5232'); R(13, 23, 22, 2, '#5e3a22'); R(8, 16, 3, 3, '#7a5232'); R(37, 15, 4, 4, '#7a5232'); R(23, 1, 2, 15, '#3d2616');
      R(14, 4, 9, 10, '#f1ead9'); R(25, 3, 10, 11, '#f1ead9'); R(25, 3, 10, 2, '#d8cfb6'); R(23, 0, 5, 2, '#e0525e');
      break;
    case 'airship':
      ell(24, 9, 20, 8, '#c0445e'); ell(22, 7, 14, 4, '#e06a80'); R(8, 9, 32, 1, '#7e2940'); R(12, 16, 1, 6, K); R(35, 16, 1, 6, K); R(24, 17, 1, 5, K);
      R(11, 22, 26, 6, '#a8754a'); R(14, 28, 20, 2, '#6f4a2c'); R(11, 22, 26, 1, '#d0a070'); R(37, 23, 5, 2, '#6f4a2c'); R(42, 21, 2, 6, '#cdd5e3');
      break;
    case 'lake': case 'oasis':
      ell(24, 22, 20, 8, '#2f65a6'); ell(24, 21, 18, 6, '#3d7fc6'); R(14, 19, 6, 1, '#9fd0f5'); R(26, 23, 8, 1, '#9fd0f5');
      if (icon === 'oasis') { R(36, 6, 2, 16, '#8a5a36'); ell(37, 6, 8, 3, '#3a8a5a'); R(30, 4, 6, 2, '#5ab57a'); R(39, 3, 6, 2, '#5ab57a'); }
      else { R(5, 12, 1, 8, '#8fb86a'); R(8, 14, 1, 6, '#8fb86a'); R(41, 13, 1, 7, '#8fb86a'); ell(24, 21, 3, 2, '#d6fbff'); }
      break;
    case 'statue':
      R(15, 26, 18, 5, '#6a6677'); R(17, 23, 14, 3, '#8d8a9a'); R(18, 8, 12, 15, '#9b97a6'); R(27, 8, 3, 15, '#6a6677'); R(19, 2, 10, 7, '#b3b0c0');
      R(21, 5, 2, 2, '#7fe3ff'); R(26, 5, 2, 2, '#7fe3ff'); R(13, 10, 5, 9, '#9b97a6'); R(30, 10, 5, 9, '#6a6677');
      break;
    case 'obelisk':
      R(15, 27, 18, 4, '#3a2a2a'); R(18, 24, 12, 3, '#4a3636'); R(20, 6, 8, 18, '#5a4040'); R(26, 6, 2, 18, '#3a2a2a'); R(21, 3, 6, 3, '#5a4040'); R(23, 1, 2, 2, '#5a4040');
      R(22, 10, 4, 1, '#ff9a3c'); R(22, 14, 4, 1, '#ff9a3c'); R(22, 18, 4, 1, '#ff9a3c');
      for (i = 0; i < 5; i++) { x = [12, 16, 30, 34, 23][i]; y = [16, 9, 10, 17, -4][i]; R(x, y + 6, 3, 4, '#ff9a3c'); R(x + 1, y + 4, 1, 3, '#ffd75e'); }
      break;
    case 'portal':
      R(8, 6, 6, 25, '#4a3f66'); R(34, 6, 6, 25, '#4a3f66'); R(8, 2, 32, 6, '#6a5c8c'); R(12, 0, 24, 3, '#8f80b0');
      R(14, 8, 20, 23, '#2a0f3a'); ell(24, 19, 8, 10, '#7446ad'); ell(24, 19, 5, 7, '#b181e6'); ell(24, 19, 2, 3, '#ffffff');
      break;
    case 'moon':
      ell(24, 15, 14, 14, '#b9b9c9'); ell(22, 13, 11, 11, '#d6d6e4'); ell(19, 11, 3, 3, '#9a9aae'); ell(28, 18, 4, 3, '#9a9aae'); ell(26, 8, 2, 2, '#9a9aae');
      break;
  }
}

var ROOF = { forge: ['#5a5466', '#3a3446'], weapon: ['#c0525e', '#8a3040'], armor: ['#4f7fd0', '#2f559c'], item: ['#4c9a52', '#2f6b3a'], merc: ['#e08a3c', '#a8602a'], church: ['#e9e2d0', '#b9ae96'], house: ['#a8754a', '#6f4a2c'], hall: ['#d8c48a', '#9a7f3e'] };

var WALLS = { grass: ['#eadcbc', '#c4b48e', '#8a7a58'], highland: ['#d2cdc0', '#a9a394', '#6f6a5c'], coast: ['#f6f1e4', '#d3ccb8', '#9a8f78'] };

var HROOF = [['#a8754a', '#6f4a2c'], ['#c0525e', '#8a3040'], ['#6a7f9a', '#465a74'], ['#d0b060', '#a08038']];



var MOUND = [['#8a6a44', '#a8855a', '#654a30'], ['#7d746a', '#9a9284', '#5a5248'], ['#8a6e4c', '#a88a60', '#624c36']];      // 바닷가: 모래빛 마을 바닥에 묻히지 않게 젖은 흙빛
var MOUND_HW = [5, 9, 12, 14, 16, 17, 18, 19, 20, 20, 21, 21, 22, 22, 22, 23, 23, 23, 23, 22];      // 줄마다 반폭 (11 ~ 30줄)
var MOUND_BL = [      // [바닥 x, 바닥 y, 기울기(한 줄 오를 때 옆으로), 날 길이, 코 폭, 자루 길이, 녹슨 쇠]
  [13, 18, -0.4, 6, 6, 3, 1], [34, 16, 0.45, 6, 6, 3, 0], [8, 24, -0.25, 4, 5, 2, 1]];
function moundTop(x) { for (var i = 0; i < MOUND_HW.length; i++) if (Math.abs(x - 24) <= MOUND_HW[i]) return 11 + i; return 31; }
function bladeMound(g, ox, oy, theme, frame, se, o) {
  if (DS.streetArt) return g.drawImage(DS.streetArt('blades', se, o && o.sil), ox, oy-14, 48, 46);
  o = o || {};
  var K = '#1b1626', st = theme === 'highland' ? 1 : theme === 'coast' ? 2 : 0, E = MOUND[st], x, y, i, hw;
  function R(x, y, w, h, col) { g.fillStyle = col; g.fillRect(ox + x, oy + y, w, h); }
  function P(x, y, col) { g.fillStyle = col; g.fillRect(ox + x, oy + y, 1, 1); }
  function hs(a, b) { return ((a * 73856093) ^ (b * 19349663) ^ 2654435) >>> 0; }
  R(3, 29, 42, 3, 'rgba(0,0,0,.28)');

  R(24 - MOUND_HW[0], 10, MOUND_HW[0] * 2 + 1, 1, K);
  for (i = 0; i < MOUND_HW.length; i++) { hw = MOUND_HW[i]; R(23 - hw, 11 + i, hw * 2 + 3, 1, K); }
  for (i = 0; i < MOUND_HW.length; i++) {
    hw = MOUND_HW[i]; y = 11 + i;
    R(24 - hw, y, hw * 2 + 1, 1, E[0]);
    R(24 - hw, y, Math.max(1, Math.round(hw * 0.55)), 1, E[1]);
    R(24 + Math.round(hw * 0.45), y, hw - Math.round(hw * 0.45) + 1, 1, E[2]);
    if (i < 3) R(24 - hw, y, hw + 2, 1, E[1]);
  }
  for (i = 0; i < 34; i++) { x = 4 + hs(i, 3) % 41; y = 12 + hs(i, 7) % 18; if (y >= moundTop(x) + 1 && y < 30) P(x, y, (i & 1) ? E[2] : E[1]); }      // 흙 알갱이

  var stones = [[5, 26, 4, 3], [12, 28, 5, 2], [36, 27, 4, 3], [16, 21, 3, 2], [27, 18, 3, 2], [40, 22, 3, 2]];
  if (st === 1) stones = stones.concat([[9, 20, 3, 2], [21, 16, 3, 2], [31, 14, 3, 2], [33, 21, 4, 2], [24, 23, 3, 2], [7, 23, 2, 2]]);
  stones.forEach(function (q) { R(q[0] - 1, q[1] - 1, q[2] + 2, q[3] + 2, K); R(q[0], q[1], q[2], q[3], '#8d8a9a'); R(q[0], q[1], q[2] - 1, 1, '#b3b0c0'); R(q[0] + q[2] - 1, q[1] + 1, 1, q[3] - 1, '#5f5b6b'); if (se === 3) R(q[0], q[1] - 1, q[2], 1, '#f4f8fb'); });

  var leaf = se === 2 ? ['#c9a04a', '#a8843a'] : se === 1 ? ['#3f8f3a', '#2f6b2f'] : ['#5f9a48', '#7fbf5a'];
  if (se === 3) {
    for (i = 0; i < 6; i++) { hw = MOUND_HW[i]; R(24 - hw, 11 + i, hw * 2 + 1, 1, i < 4 ? '#f4f8fb' : '#dfe8f0'); }
    for (i = 0; i < 9; i++) { x = 6 + hs(i, 11) % 36; y = moundTop(x) + 5 + hs(i, 13) % 3; if (y < 29) P(x, y, '#f4f8fb'); }
    R(3, 29, 42, 1, '#dfe8f0');
  } else if (st !== 2) {
    for (i = 0; i < (st === 1 ? 6 : 12); i++) { x = 3 + hs(i, 17) % 42; y = Math.min(29, moundTop(x)); P(x, y - 1, leaf[i & 1]); P(x + 1, y, leaf[0]); if (i % 3 === 0) P(x - 1, y, leaf[1]); }
    for (i = 0; i < 5; i++) { x = 2 + i * 10 + hs(i, 19) % 4; P(x, 29, leaf[1]); P(x + 1, 28, leaf[0]); P(x + 2, 29, leaf[1]); }
    if (se === 0) [[10, 20, '#ff9db5'], [33, 19, '#ffe27a'], [20, 25, '#ffffff'], [39, 24, '#ff9db5'], [27, 27, '#ffe27a']].forEach(function (f) { P(f[0], f[1], f[2]); });
    if (se === 2) for (i = 0; i < 8; i++) { x = 5 + hs(i, 23) % 38; y = moundTop(x) + 2 + hs(i, 29) % 8; if (y < 29) P(x, y, ['#c2622a', '#eaa23c', '#7a3418'][i % 3]); }
  } else {
    [[9, 27, '#f4f0e6'], [14, 24, '#f0b8a8'], [33, 26, '#f4f0e6'], [41, 27, '#f0b8a8'], [26, 20, '#f4f0e6']].forEach(function (f) { P(f[0], f[1], f[2]); P(f[0] + 1, f[1], '#c9c0b0'); });
  }

  function blade(bx, by, sl, len, gw, gl, rust, glow) {
    var px = [], key = {}, t, cx;
    function put(x, y, c) { x = Math.round(x); var k = x + ',' + y; if (key[k]) { for (var j = 0; j < px.length; j++) if (px[j][0] === x && px[j][1] === y) px[j][2] = c; return; } key[k] = 1; px.push([x, y, c]); }
    var stl = glow ? ['#fff4d0', '#e8c46a'] : rust ? ['#a8a094', '#7a6658'] : ['#c9cdd8', '#6f7486'];
    for (t = 0; t < len; t++) { cx = bx + t * sl; put(cx, by - t, stl[0]); put(cx + 1, by - t, stl[1]); }
    cx = bx + len * sl; for (t = 0; t < gw; t++) put(cx - Math.floor((gw - 2) / 2) + t, by - len, glow ? '#f6cf57' : rust ? '#6f5a48' : '#5a5466');
    for (t = 1; t <= gl; t++) { cx = bx + (len + t) * sl; put(cx, by - len - t, t % 2 ? '#6f4a2c' : '#8a5a36'); put(cx + 1, by - len - t, t % 2 ? '#4a301c' : '#6f4a2c'); }
    cx = bx + (len + gl + 1) * sl; put(cx, by - len - gl - 1, glow ? '#ffe27a' : '#c08f2c'); put(cx + 1, by - len - gl - 1, glow ? '#c08f2c' : '#8a6a3a');
    px.forEach(function (q) { [[1, 0], [-1, 0], [0, -1], [0, 1]].forEach(function (d) { var nx = q[0] + d[0], ny = q[1] + d[1]; if (ny <= by && !key[nx + ',' + ny]) P(nx, ny, K); }); });
    px.forEach(function (q) { P(q[0], q[1], q[2]); });
  }

  (function () { var bx = 19, by = 13, sl = -0.15, n = 17, t, x0; for (t = 0; t < n; t++) { x0 = Math.round(bx + t * sl); P(x0 - 1, by - t, K); P(x0 + 1, by - t, K); P(x0, by - t, t > n - 3 ? '#8d8a9a' : (t & 1) ? '#8a5a36' : '#a8754a'); } x0 = Math.round(bx + n * sl); P(x0, by - n, K); R(x0 - 2, by - n + 3, 1, 5, '#a04848'); R(x0 - 3, by - n + 4, 1, 3, '#8a3040'); P(x0 - 1, by - n + 3, '#a04848'); })();

  (function () { var bx = 40, by = 21, sl = 0.3, n = 9, t, x0; R(36, 18, 5, 5, K); R(37, 19, 3, 3, '#8d8a9a'); P(37, 19, '#b3b0c0'); R(37, 21, 3, 1, E[2]); for (t = 0; t < n; t++) { x0 = Math.round(bx + t * sl); P(x0 - 1, by - t, K); P(x0 + 2, by - t, K); P(x0, by - t, '#8a5a36'); P(x0 + 1, by - t, '#6f4a2c'); } x0 = Math.round(bx + n * sl); R(x0 - 1, by - n, 4, 1, K); })();
  MOUND_BL.forEach(function (b) { blade(b[0], b[1], b[2], b[3], b[4], b[5], b[6], false); });

  for (x = 10; x <= 17; x++) { y = 9 + Math.round(Math.sin((x - 10) / 7 * Math.PI) * 2); P(x, y, '#c9a56a'); if (x % 2 === 0) { P(x, y + 1, '#f4f0e6'); P(x, y + 2, '#e0d8c8'); } }

  if (!o.sil) {
    var ga = frame ? 0.15 : 0.1;
    [11, 8, 5].forEach(function (r) { g.globalAlpha = ga; g.fillStyle = '#ffd06a'; for (var dy = -r; dy <= r; dy++) { var w = Math.round(Math.sqrt(r * r - dy * dy) * 0.8); g.fillRect(ox + 25 - w, oy + 6 + dy, w * 2 + 2, 1); } }); g.globalAlpha = 1;
    blade(25, 13, 0, 8, 8, 4, false, true);
    P(23, 14, '#ffd06a'); P(28, 14, '#ffd06a'); P(24, 15, '#ffe8a8'); P(27, 15, '#ffd06a'); P(25, 14, '#fff4d0'); P(26, 14, '#ffe8a8');
  } else { P(24, 13, E[2]); P(25, 13, K); P(26, 13, K); P(27, 13, E[2]); }

  R(16, 25, 16, 5, K); R(17, 26, 14, 3, '#9a96a6'); R(17, 26, 14, 1, '#c9c6d6'); R(17, 28, 14, 1, '#77738a');
  P(22, 25, '#f6cf57'); P(23, 25, '#ffe27a'); P(25, 25, '#f6cf57'); P(26, 25, '#c08f2c');
  [18, 29].forEach(function (cx, n) {
    R(cx - 1, 21, 3, 5, K); R(cx, 22, 1, 3, '#efe6d0'); P(cx, 22, '#ffffff');
    var tall = (frame + n) % 2 === 0;
    g.globalAlpha = 0.28; R(cx - 2, 17, 5, 5, '#ffd06a'); g.globalAlpha = 1;
    P(cx, 21, '#ff9a3c'); P(cx, 20, '#ffd24a'); if (tall) P(cx, 19, '#fff1c0');
  });
  R(38, 24, 7, 6, K); R(39, 27, 5, 2, '#8d8a9a'); R(39, 27, 4, 1, '#b3b0c0'); R(40, 25, 3, 2, '#9a96a6'); P(40, 25, '#c9c6d6'); P(41, 24, '#8d8a9a'); P(41, 23, K);
  if (se === 3) { R(40, 24, 2, 1, '#f4f8fb'); R(17, 25, 4, 1, '#f4f8fb'); R(28, 25, 3, 1, '#f4f8fb'); }
}


DS.bladeMoundCanvas = function (theme, se, frame, o) {
  var sp = DS.w3Sprite && DS.w3Sprite(o && o.sil ? 'shop-parkx' : 'shop-park', DS.w3Leaf(se)), c3;
  if (sp) { c3 = document.createElement('canvas'); c3.width = 384; c3.height = 368; c3._w3 = 1; var g3 = c3.getContext('2d'); g3.imageSmoothingQuality = 'high'; g3.drawImage(sp, 0, -72, 416, 416); return c3; }
  var cv = document.createElement('canvas'); cv.width = 48; cv.height = 46; bladeMound(cv.getContext('2d'), 0, 14, theme || 'grass', frame || 0, se == null ? 0 : se, o); return cv; };
function building(g, kind, ox, oy, theme, frame, hv, se) {
  if (DS.streetArt && (kind === 'forge' || kind === 'item' || kind === 'arena')) return g.drawImage(DS.streetArt(kind, se), ox, oy-14, 48, 46);
  if (kind === 'shrine') return;      // 전설의 성소는 지도에 굽지 않고 그때그때 그린다 (sanctum.js)
  if (kind === 'blades') return bladeMound(g, ox, oy, theme, frame, se);
  var K = '#1b1626', c = (kind === 'house' && hv >= 0 ? HROOF[hv % 4] : ROOF[kind]) || ROOF.house, W = WALLS[theme] || WALLS.grass, st = theme === 'highland' ? 1 : theme === 'coast' ? 2 : 0, x, y;
  if (st === 1) c = [mix(c[0], '#66728a', 0.36), mix(c[1], '#3f4a60', 0.36)]; else if (st === 2) c = [mix(c[0], '#e8804c', 0.3), mix(c[1], '#a04e2a', 0.3)];      // 2.14 gfx: 고원 마을은 푸른 돌기와, 바닷가 마을은 붉은 기와 빛이 돈다 (가게 빛깔은 알아볼 만큼 남긴다)
  function R(x, y, w, h, col) { g.fillStyle = col; g.fillRect(ox + x, oy + y, w, h); }
  R(2, 30, 44, 2, 'rgba(0,0,0,.3)');

  if (kind !== 'church') { R(35, 0, 6, 6, K); R(36, 1, 4, 5, st === 1 ? '#8d8a9a' : '#b06a4a'); R(36, 1, 4, 1, st === 1 ? '#b3b0c0' : '#d08a66'); if (!(kind === 'house' && hv > 0)) { g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(ox + 37 + frame, oy - 3 - frame, 2, 2); g.fillRect(ox + 39 - frame, oy - 6 - frame, 2, 1); if (kind === 'house') { g.fillRect(ox + 38 + frame, oy - 9 - frame, 3, 2); g.fillRect(ox + 41 - frame, oy - 12, 2, 1); } } }

  R(2, 14, 44, 17, K); R(3, 14, 42, 16, W[0]); R(39, 14, 6, 16, W[1]); R(3, 14, 42, 1, W[2]);
  if (st === 1) { for (y = 18; y < 30; y += 4) R(3, y, 42, 1, W[1]); for (y = 0; y < 3; y++) for (x = 6 + (y & 1) * 5; x < 44; x += 10) R(x, 15 + y * 4, 1, 3, W[1]); }      // 돌벽 줄눈
  else if (st === 2) R(3, 27, 42, 3, '#7fb6d6');      // 바닷가: 푸른 허리띠
  else { R(3, 28, 42, 2, W[1]); R(16, 15, 1, 15, W[2]); R(31, 15, 1, 15, W[2]); }      // 풀밭 마을: 나무 기둥

  R(0, 4, 48, 11, K); R(2, 2, 44, 3, K);
  R(1, 5, 46, 9, c[0]); R(3, 3, 42, 2, c[0]); R(3, 3, 42, 1, shade(c[0], 0.25)); R(1, 12, 46, 2, c[1]);
  if (st === 1) { for (y = 7; y < 12; y += 2) R(1, y, 46, 1, c[1]); for (x = 3; x < 46; x += 4) R(x, 5, 1, 2, c[1]); }      // 슬레이트 결
  else for (x = 4; x < 46; x += 6) R(x, 6, 1, 6, c[1]);
  if (st === 2) for (x = 1; x < 47; x += 4) R(x, 12, 2, 3, '#f6f1e4');      // 줄무늬 차양
  if (se === 3) { R(3, 3, 42, 2, '#ffffff'); R(1, 5, 46, 2, '#f4f8fb'); for (x = 2; x < 46; x += 5) R(x + ((x * 7) % 3), 7, 2, 1, '#f4f8fb'); R(1, 5, 46, 1, '#ffffff'); if (kind !== 'church') R(36, 0, 4, 1, '#ffffff'); }      // 2.6 겨울: 지붕에 눈

  R(19, 18, 10, 13, K); R(20, 19, 8, 12, '#6f4a2c'); R(21, 20, 6, 11, '#8a5a36'); R(26, 25, 1, 2, '#f6cf57'); R(18, 30, 12, 1, shade(W[1], -0.15));
  R(6, 18, 9, 8, K); R(7, 19, 7, 6, '#62b0ee'); R(7, 19, 3, 2, '#a9dcff'); R(10, 19, 1, 6, W[0]); R(7, 22, 7, 1, W[0]);
  R(32, 18, 9, 8, K); R(33, 19, 7, 6, '#62b0ee'); R(33, 19, 3, 2, '#a9dcff'); R(36, 19, 1, 6, W[0]); R(33, 22, 7, 1, W[0]);
  if (st === 0) { R(6, 26, 9, 2, '#6f4a2c'); R(32, 26, 9, 2, '#6f4a2c'); [7, 10, 13, 33, 36, 39].forEach(function (fx, n) { R(fx, 25, 1, 1, ['#ff9db5', '#ffe27a', '#ffffff'][n % 3]); }); }      // 꽃 상자
  else if (st === 2) { R(14, 23, 5, 8, K); R(15, 24, 3, 6, '#a8754a'); R(15, 25, 3, 1, '#5e3a22'); R(15, 28, 3, 1, '#5e3a22'); R(29, 26, 4, 5, K); R(30, 27, 2, 3, '#c9a56a'); }      // 나무통과 상자
  else { R(15, 26, 4, 5, K); R(16, 27, 2, 3, '#8d8a9a'); R(16, 27, 2, 1, '#b3b0c0'); }      // 고원: 장작더미 대신 돌확

  R(17, 7, 14, 10, K); R(18, 8, 12, 8, '#f7ecd0');
  if (kind === 'forge') { R(20, 12, 8, 2, '#4a4458'); R(22, 14, 4, 1, '#4a4458'); R(21, 15, 6, 1, '#2b2638'); R(20, 12, 8, 1, '#8f9ab3'); R(25, 8, 1, 4, '#8a5a36'); R(23, 8, 5, 2, '#8f9ab3'); R(19, 10, 1, 1, '#ffb347'); R(29, 9, 1, 1, '#ffd24a'); }      // r37 대장간: 모루와 망치, 불티
  else if (kind === 'weapon') { R(23, 9, 2, 5, '#8f9ab3'); R(21, 13, 6, 1, '#c08f2c'); R(23, 14, 2, 1, '#6f4a2c'); }
  else if (kind === 'armor') { R(21, 9, 6, 4, '#3572b8'); R(22, 13, 4, 1, '#3572b8'); R(23, 14, 2, 1, '#3572b8'); R(23, 10, 2, 2, '#f6cf57'); }
  else if (kind === 'item') { R(23, 9, 2, 2, '#8f9ab3'); R(22, 11, 4, 4, '#e0525e'); R(22, 11, 4, 1, '#f7b0b8'); }
  else if (kind === 'merc') { R(20, 9, 1, 6, K); R(21, 9, 6, 4, '#e0525e'); R(22, 10, 2, 2, '#f6cf57'); }
  else if (kind === 'church') { R(23, 9, 2, 6, '#c08f2c'); R(21, 11, 6, 2, '#c08f2c'); R(21, -7, 6, 11, K); R(22, -6, 4, 10, W[0]); R(19, -9, 10, 4, K); R(20, -8, 8, 3, c[1]); R(23, -3, 2, 3, '#62b0ee'); R(23, -14, 2, 6, '#f6cf57'); R(21, -12, 6, 2, '#f6cf57'); }
  else if (hv === 1) { R(23, 9, 2, 2, '#ff9db5'); R(22, 10, 4, 1, '#ff9db5'); R(24, 11, 1, 3, '#4c9a52'); R(22, 12, 2, 1, '#4c9a52'); R(22, 14, 5, 1, '#b06a4a'); }      // 꽃집 같은 집: 화분
  else if (hv === 2) { R(21, 11, 5, 3, '#62b0ee'); R(22, 10, 3, 1, '#62b0ee'); R(26, 10, 1, 5, '#3572b8'); R(27, 11, 1, 3, '#3572b8'); R(22, 11, 1, 1, K); }      // 물고기 잡는 집
  else if (hv === 3) { R(21, 12, 6, 3, '#c9a56a'); R(22, 10, 4, 2, '#e0c080'); R(23, 9, 2, 1, '#e0c080'); R(21, 14, 6, 1, '#8a6a3a'); }      // 빵 굽는 집: 빵 한 덩이
  else { R(21, 10, 6, 1, '#8a7a58'); R(21, 12, 6, 1, '#8a7a58'); R(21, 14, 4, 1, '#8a7a58'); }
  if (se === 3 && kind === 'church') { R(20, -8, 8, 1, '#ffffff'); }
}

var COT = [['#a8754a', '#6f4a2c'], ['#c0525e', '#8a3040'], ['#6a7f9a', '#465a74'], ['#7a8a4a', '#566434']];
function cottage(g, ox, oy, n) {
  var K = '#1b1626', c = COT[n % 4], y;
  function R(x, y, w, h, col) { g.fillStyle = col; g.fillRect(ox + x, oy + y, w, h); }
  R(2, 30, 28, 2, 'rgba(0,0,0,.3)');
  R(22, 1, 6, 7, K); R(23, 2, 4, 6, '#b06a4a'); R(23, 2, 4, 1, '#d08a66');
  R(2, 14, 28, 17, K); R(3, 15, 26, 15, '#eadcbc'); R(24, 15, 5, 15, '#c4b48e'); R(3, 15, 26, 1, '#8a7a58'); R(3, 28, 26, 2, '#c4b48e');
  for (y = 0; y < 6; y++) { R(5 - y - 1, 4 + y * 2, 22 + y * 2 + 2, 2, K); }
  for (y = 0; y < 6; y++) { R(5 - y, 4 + y * 2, 22 + y * 2, 2, y === 5 ? c[1] : c[0]); R(5 - y, 4 + y * 2, 22 + y * 2, 1, y === 0 ? shade(c[0], 0.25) : c[0]); if (y) R(5 - y, 4 + y * 2 + 1, 22 + y * 2, 1, y % 2 ? c[1] : c[0]); }
  R(0, 15, 32, 1, K);
  R(12, 19, 8, 12, K); R(13, 20, 6, 10, '#6f4a2c'); R(14, 21, 4, 9, '#8a5a36'); R(17, 25, 1, 2, '#f6cf57');
  R(4, 19, 7, 7, K); R(5, 20, 5, 5, '#62b0ee'); R(5, 20, 2, 2, '#a9dcff'); R(7, 20, 1, 5, '#eadcbc'); R(5, 22, 5, 1, '#eadcbc');
  R(21, 19, 7, 7, K); R(22, 20, 5, 5, '#62b0ee'); R(22, 20, 2, 2, '#a9dcff'); R(24, 20, 1, 5, '#c4b48e'); R(22, 22, 5, 1, '#c4b48e');
}



var DAMPK = { plain: 1, sand: 1, road: 1, ice: 1, floor: 1 };

function torchAt(K, x, y, seed) { return K(x, y) === 'wall' && K(x, y + 1) === 'floor' && (x + y * 2 + (seed | 0)) % 3 === 0 && hash(x * 7 + 3, y * 11 + 5, (seed | 0) + 17) < 0.55; }
function shorePass(g, T, frame, w, h, K) {
  var W = w * 16, H = h * 16, img = null, d = null, x, y, i, j, C = {};
  function u(hex) { return C[hex] || (C[hex] = px32(hx(hex))); }
  function isWet(t) { return t === 'water' || t === 'ford' || t === 'lava' || t === 'bridge' || t === null; }
  function isSw(t) { return t === 'swamp' || isWet(t); }
  function landOf(a, b) { return a === 'sand' || b === 'sand' ? T.sand : a === 'floor' || b === 'floor' ? T.floor : a === 'road' || b === 'road' ? T.road : a === 'ice' || b === 'ice' ? T.ice : T.b; }
  var bankW = u(mix(T.d, '#241c2c', 0.55)), foamW = u(mix(T.waterL, '#ffffff', lum(T.water) < 80 ? 0.34 : 0.6));      // 어두운 물(수렁)은 물마루도 덜 희게 — 점선 테처럼 튀지 않게
  var P = {
    water: { bank: bankW, foam: foamW, s1: u(mix(T.water, T.waterL, 0.5)), s2: u(mix(T.water, T.waterL, 0.25)), base: T.water },
    ford: { bank: bankW, foam: foamW, s1: u(mix(T.ford, '#ffffff', 0.24)), s2: u(mix(T.ford, '#ffffff', 0.11)), base: T.ford },
    lava: { bank: u(mix(T.lavaD, '#120608', 0.45)), foam: u(T.lavaH), s1: u(T.lavaL), s2: u(mix(T.lava, T.lavaL, 0.45)), base: T.lava },
    swamp: { bank: 0, foam: u(mix(T.swampD, '#0c1014', 0.3)), s1: 0, s2: 0, base: T.swamp }
  };
  for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
    var t = K(x, y), pal = P[t]; if (!pal) continue;
    var wf = t === 'swamp' ? isSw : isWet, ku = K(x, y - 1), kdn = K(x, y + 1), kl = K(x - 1, y), kr = K(x + 1, y);
    var U = !wf(ku), D = !wf(kdn), L = !wf(kl), R = !wf(kr), UL = !U && !L && !wf(K(x - 1, y - 1)), UR = !U && !R && !wf(K(x + 1, y - 1)), DL = !D && !L && !wf(K(x - 1, y + 1)), DR = !D && !R && !wf(K(x + 1, y + 1));
    if (!(U || D || L || R || UL || UR || DL || DR)) continue;
    if (!img) { img = g.createImageData(W, H); d = new Uint32Array(img.data.buffer); }
    var X = x * 16, Y = y * 16, RR = 5, lava = t === 'lava', sw = t === 'swamp';
    var cUL = U && L ? u(landOf(ku, kl)) : 0, cUR = U && R ? u(landOf(ku, kr)) : 0, cDL = D && L ? u(landOf(kdn, kl)) : 0, cDR = D && R ? u(landOf(kdn, kr)) : 0;
    var damp = u(mix(landOf(D ? kdn : kr, R ? kr : kdn), pal.base, 0.42));
    for (j = 0; j < 16; j++) for (i = 0; i < 16; i++) {
      var cx = i + 0.5, cy = j + 0.5, dm = 99, sd = 0, lc = 0, q, ax, ay;
      if (U) { dm = cy; sd = 1; }
      if (L && cx < dm) { dm = cx; sd = 2; }
      if (D && 16 - cy < dm) { dm = 16 - cy; sd = 3; }
      if (R && 16 - cx < dm) { dm = 16 - cx; sd = 3; }
      if (U && L && cx < RR && cy < RR) { ax = RR - cx; ay = RR - cy; q = RR - Math.sqrt(ax * ax + ay * ay); if (q < dm) { dm = q; sd = 1; lc = cUL; } }
      if (U && R && cx > 16 - RR && cy < RR) { ax = cx - 16 + RR; ay = RR - cy; q = RR - Math.sqrt(ax * ax + ay * ay); if (q < dm) { dm = q; sd = 1; lc = cUR; } }
      if (D && L && cx < RR && cy > 16 - RR) { ax = RR - cx; ay = cy - 16 + RR; q = RR - Math.sqrt(ax * ax + ay * ay); if (q < dm) { dm = q; sd = 3; lc = cDL; } }
      if (D && R && cx > 16 - RR && cy > 16 - RR) { ax = cx - 16 + RR; ay = cy - 16 + RR; q = RR - Math.sqrt(ax * ax + ay * ay); if (q < dm) { dm = q; sd = 3; lc = cDR; } }
      if (UL) { q = Math.sqrt(cx * cx + cy * cy); if (q < dm) { dm = q; sd = 1; } }
      if (UR) { q = Math.sqrt((16 - cx) * (16 - cx) + cy * cy); if (q < dm) { dm = q; sd = 1; } }
      if (DL) { q = Math.sqrt(cx * cx + (16 - cy) * (16 - cy)); if (q < dm) { dm = q; sd = 3; } }
      if (DR) { q = Math.sqrt((16 - cx) * (16 - cx) + (16 - cy) * (16 - cy)); if (q < dm) { dm = q; sd = 3; } }
      if (dm >= 8.5) continue;
      var gx = X + i, gy = Y + j, c = 0;
      if (dm < 0) c = lc;
      else if (sw) { if (dm < 1.2) c = pal.foam; }
      else {
        var e = dm - (lava ? 1.2 : sd === 1 ? 2 : sd === 2 ? 1 : 0), lap = sd === 3 && frame && !lava ? 1 : 0, wob = (((gx >> 2) * 7 + (gy >> 2) * 13 + (gx >> 2) * (gy >> 2)) % 3) - 1;
        if (e < 0) c = pal.bank;
        else if (e < lap) c = damp;
        else if (e < lap + 1) c = ((gx + gy * 3 + frame * 5) % 13) < 2 ? pal.s1 : pal.foam;
        else if (e < 3 + wob + frame) c = pal.s1;
        else if (e < 5.5 + wob + frame * 0.5) c = pal.s2;
      }
      if (c) d[gy * W + gx] = c;
    }

    if (!sw) {
      var tint = lava ? '#1a0c0c' : T.waterD, tf = lava ? 0.38 : 0.26;
      if (D && DAMPK[kdn] && y + 1 < h) { c = u(mix(landOf(kdn, kdn), tint, tf)); for (i = 0; i < 16; i++) d[(Y + 16) * W + X + i] = c; }
      if (R && DAMPK[kr] && x + 1 < w) { c = u(mix(landOf(kr, kr), tint, tf)); for (j = 0; j < 16; j++) d[(Y + j) * W + X + 16] = c; }
      if (lava && U && DAMPK[ku] && y > 0) { c = u(mix(landOf(ku, ku), tint, tf)); for (i = 0; i < 16; i++) d[(Y - 1) * W + X + i] = c; }
      if (lava && L && DAMPK[kl] && x > 0) { c = u(mix(landOf(kl, kl), tint, tf)); for (j = 0; j < 16; j++) d[(Y + j) * W + X - 1] = c; }
    }
  }
  if (!img) return;
  var tc = mkCv(W, H); tc.getContext('2d').putImageData(img, 0, 0); g.drawImage(tc, 0, 0);
}

function paintMap1(m, frame) {
  var h = m.rows.length, w = m.rows[0].length;
  var cv = document.createElement('canvas'); cv.width = w * 16; cv.height = h * 16;
  var g = cv.getContext('2d'), T = palOf(m), x, y, hn = 0;
  function k(x, y) { return (x < 0 || y < 0 || x >= w || y >= h) ? null : DS.TILE_CH[m.rows[y][x]]; }
  var sd7 = (m.seed || 1) * 7 + 3, kk;
  for (y = 0; y < h; y++) for (x = 0; x < w; x++) { kk = k(x, y); paintTile(g, kk, T, x, y, sd7, frame, { l: k(x - 1, y), r: k(x + 1, y), u: k(x, y - 1), d: k(x, y + 1), torch: kk === 'wall' && torchAt(k, x, y, m.seed) }, 0); }
  try { shorePass(g, T, frame, w, h, k); } catch (e) {}      // 2.14 gfx: 물가 · 용암가 · 늪 가장자리
  for (y = 0; y < h; y++) for (x = 0; x < w; x++) { kk = k(x, y); if (TALLK[kk]) paintTile(g, kk, T, x, y, sd7, frame, { l: k(x - 1, y), r: k(x + 1, y), u: k(x, y - 1), d: k(x, y + 1) }, 1); }      // 2.14 gfx: 키 큰 것(나무 · 산 · 언덕 · 기둥)은 위에서 아래로 한 번 더 — 윗칸을 조금 덮는다
  (m.pois || []).forEach(function (p) {
    if (p.t === 'gate' || p.t === 'dungeon') landmark(g, p.icon, (p.x - 1) * 16, (p.y - 2) * 16);
    if (p.t === 'shop') building(g, p.kind, p.bx * 16, p.by * 16, m.theme, frame, p.kind === 'house' ? hn++ : -1, m.season);
  });
  if (m.pois && m.pois.some(function (p) { return p.t === 'shop'; })) try { townProps(g, m, T); } catch (e) {}      // r11: 세대마다 늘어나는 마을 소품

  if (!m.pois) for (y = 0; y < h - 1; y++) for (x = 0; x < w - 1; x++)
    if (m.rows[y][x] === 'H' && m.rows[y][x + 1] === 'H' && m.rows[y + 1][x] === 'H' && (x === 0 || m.rows[y][x - 1] !== 'H') && (y === 0 || m.rows[y - 1][x] !== 'H')) cottage(g, x * 16, y * 16, x * 3 + y * 5 + (m.seed || 0));
  return cv;
}



function epx(src, w, h, out) {
  var o = out || new Uint32Array(w * h * 4), W2 = w * 2, x, y;
  for (y = 0; y < h; y++) {
    var r0 = y * w, ru = (y > 0 ? y - 1 : y) * w, rd = (y < h - 1 ? y + 1 : y) * w;
    for (x = 0; x < w; x++) {
      var P = src[r0 + x], A = src[ru + x], D = src[rd + x], C = src[r0 + (x > 0 ? x - 1 : x)], B = src[r0 + (x < w - 1 ? x + 1 : x)];
      var i = y * 2 * W2 + x * 2;
      if (C !== B && A !== D) {
        o[i] = C === A ? A : P; o[i + 1] = A === B ? B : P; o[i + W2] = D === C ? C : P; o[i + W2 + 1] = B === D ? D : P;
      } else { o[i] = o[i + 1] = o[i + W2] = o[i + W2 + 1] = P; }
    }
  }
  return o;
}
function hx(hex) { var v = parseInt(hex.slice(1), 16); return [(v >> 16) & 255, (v >> 8) & 255, v & 255]; }
function px32(c) { return (255 << 24) | (c[2] << 16) | (c[1] << 8) | c[0]; }      // 리틀 엔디언 RGBA

function fine(o32, src, w, h, m, T, frame) {
  var W2 = w * 2, H2 = h * 2, tw = w / 16, th2 = h / 16, seed = (m.seed || 1) * 31 + 7, tx, ty, n, X, Y, i;
  function c32(hex) { return px32(hx(hex)); }
  var gb = [c32(T.b), c32(shade(T.b, 0.035))], gL = c32(shade(T.b, 0.22)), gD = c32(shade(T.b, -0.16));
  var rd = T.road ? c32(T.road) : 0, rL = T.road ? c32(shade(T.road, 0.22)) : 0, rD = T.road ? c32(shade(T.road, -0.22)) : 0;
  var wa = T.water ? c32(T.water) : 0, wL = T.water ? c32(shade(T.water, 0.32)) : 0;
  var fl = T.floor ? c32(T.floor) : 0, fD = T.floor ? c32(shade(T.floor, -0.14)) : 0, fL = T.floor ? c32(shade(T.floor, 0.1)) : 0;
  var wl = T.wall ? c32(T.wall) : 0, wD = T.wall ? c32(shade(T.wall, -0.18)) : 0;
  var sa = T.sand ? c32(T.sand) : 0, sD = T.sand ? c32(shade(T.sand, -0.12)) : 0, sL = T.sand ? c32(shade(T.sand, 0.12)) : 0;
  var tr = T.tree ? c32(T.tree) : 0, tL = T.tree ? c32(shade(T.tree, 0.3)) : 0;
  var rk = T.rock ? c32(T.rock) : 0, rkD = T.rock ? c32(shade(T.rock, -0.25)) : 0;
  function S(x, y) { x = x >> 1; y = y >> 1; return x < 0 || y < 0 || x >= w || y >= h ? 0 : src[y * w + x]; }
  function put(x, y, c, need) { if (x < 0 || y < 0 || x >= W2 || y >= H2) return; if (need && need.indexOf(S(x, y)) < 0) return; o32[y * W2 + x] = c; }
  for (ty = 0; ty < th2; ty++) for (tx = 0; tx < tw; tx++) {
    var k = DS.TILE_CH[m.rows[ty][tx]], ox = tx * 32, oy = ty * 32;
    function r(j) { return hash(tx * 37 + j, ty * 23 + j * 3, seed + j); }
    if (k === 'plain') for (n = 0; n < 3; n++) {      // 풀포기: 잎 셋(가운데 길게) + 밑동 그늘
      X = ox + 2 + Math.floor(r(n) * 27); Y = oy + 3 + Math.floor(r(n + 9) * 25); if (gb.indexOf(S(X, Y)) < 0) continue;
      put(X, Y + 1, gL, gb); put(X + 1, Y, gL, gb); put(X + 1, Y - 1, gL, gb); put(X + 2, Y + 1, gL, gb); put(X, Y + 2, gD, gb); put(X + 1, Y + 2, gD, gb); put(X + 2, Y + 2, gD, gb);
    }
    else if (k === 'road' && rd) for (n = 0; n < 3; n++) { X = ox + 3 + Math.floor(r(n) * 25); Y = oy + 3 + Math.floor(r(n + 9) * 25); put(X, Y, rL, [rd]); put(X + 1, Y, rL, [rd]); put(X, Y + 1, rD, [rd]); put(X + 1, Y + 1, rD, [rd]); put(X + 2, Y + 1, rD, [rd]); }
    else if ((k === 'water' || k === 'ford') && wa) for (n = 0; n < 2; n++) { X = ox + 3 + ((Math.floor(r(n) * 22) + frame * 3) % 24); Y = oy + 4 + Math.floor(r(n + 9) * 24); put(X, Y + 1, wL, [wa]); put(X + 1, Y, wL, [wa]); put(X + 2, Y, wL, [wa]); put(X + 3, Y + 1, wL, [wa]); }
    else if (k === 'floor' && fl) { for (X = ox; X < ox + 32; X++) { put(X, oy + 15, fD, [fl]); put(X, oy + 31, fD, [fl]); put(X, oy + 16, fL, [fl]); } var jx = ox + ((ty & 1) ? 8 : 24); for (Y = oy; Y < oy + 15; Y++) put(jx, Y, fD, [fl]); for (Y = oy + 16; Y < oy + 31; Y++) put(jx + ((ty & 1) ? 16 : -16), Y, fD, [fl]); }
    else if (k === 'wall' && wl) { for (i = 0; i < 4; i++) { Y = oy + 7 + i * 8; for (X = ox; X < ox + 32; X++) put(X, Y, wD, [wl]); var vx = ox + ((i & 1) ? 6 : 22); for (var yy = Y - 7; yy < Y; yy++) put(vx, yy, wD, [wl]); } }
    else if (k === 'sand' && sa) for (n = 0; n < 2; n++) { X = ox + 2 + Math.floor(r(n) * 22); Y = oy + 4 + Math.floor(r(n + 9) * 24); for (i = 0; i < 6; i++) { put(X + i, Y + (i === 0 || i === 5 ? 1 : 0), sD, [sa]); put(X + i, Y - 1 + (i === 0 || i === 5 ? 1 : 0), sL, [sa]); } }
    else if (k === 'forest' && tr) for (n = 0; n < 6; n++) { X = ox + 2 + Math.floor(r(n) * 28); Y = oy + 2 + Math.floor(r(n + 9) * 22); put(X, Y, tL, [tr]); if (n & 1) put(X + 1, Y, tL, [tr]); }
    else if ((k === 'mount' || k === 'hill') && rk) for (n = 0; n < 2; n++) { X = ox + 6 + Math.floor(r(n) * 18); Y = oy + 8 + Math.floor(r(n + 9) * 14); for (i = 0; i < 4; i++) put(X + i, Y + (i >> 1), rkD, [rk]); }
  }
}





var GCK = new Uint32Array(4096), GCR = new Uint32Array(4096);
function gradeMap(o) {
  var pv = -1, pr = 0;      // r30: 같은 색이 이어지면 앞의 답을 그대로
  var ck = GCK, cr = GCR, ci; ck.fill(0);      // 2.14 gfx: 지도의 색은 몇백 가지뿐 — 본 색은 작은 표에서 바로 찾는다 (답은 같다)
  for (var i = 0, n = o.length; i < n; i++) {
    var v = o[i]; if (v === pv) { o[i] = pr; continue; }
    ci = ((v ^ (v >>> 9) ^ (v >>> 17)) & 4095); if (ck[ci] === v) { pv = v; pr = o[i] = cr[ci]; continue; }
    var a = v >>> 24; if (!a) continue;
    var r = v & 255, g = (v >> 8) & 255, b = (v >> 16) & 255, l = r * 0.3 + g * 0.59 + b * 0.11;
    if (DS.LUX) {      // 4.1.0 고급: 채도를 조금 덜고(10%) 밝고 어두움을 살짝 벌린다. 따뜻한 물은 빼고 맑게, 아주 밝은 곳은 아이보리로
      r = r + (l - r) * 0.1; g = g + (l - g) * 0.1; b = b + (l - b) * 0.1;
      r = (r - 120) * 1.05 + 121; g = (g - 120) * 1.05 + 121; b = (b - 120) * 1.05 + 122;
      if (l > 205) { r -= 5; g -= 7; b -= 12; }
    } else {
    r = r + (l - r) * 0.18 + 5; g = g + (l - g) * 0.18 + 1; b = b + (l - b) * 0.18 - 6;
    if (l > 200) { r -= 8; g -= 8; b -= 10; }
    }
    r = r < 0 ? 0 : r > 255 ? 255 : r | 0; g = g < 0 ? 0 : g > 255 ? 255 : g | 0; b = b < 0 ? 0 : b > 255 ? 255 : b | 0;
    o[i] = (a << 24 | b << 16 | g << 8 | r) >>> 0; pv = v; pr = o[i]; ck[ci] = v; cr[ci] = pr;
  }
}
function toonMap(o, W, H, keep) {
  var x, y, i, j, k, b = new Uint32Array(o.length), K = new Uint8Array(W * H);
  keep.forEach(function (r) { for (var yy = Math.max(0, r[1] * 2); yy < Math.min(H, (r[1] + r[3]) * 2); yy++) for (var xx = Math.max(0, r[0] * 2); xx < Math.min(W, (r[0] + r[2]) * 2); xx++) K[yy * W + xx] = 1; });
  var cv = new Uint32Array(9), cn = new Int32Array(9);
  for (var pass = 0; pass < 2; pass++) {
    b.set(o);
    for (y = 1; y < H - 1; y++) for (x = 1; x < W - 1; x++) {
      i = y * W + x; if (K[i]) continue;
      var c0 = b[i], or4 = (b[i - 1] === c0) + (b[i + 1] === c0) + (b[i - W] === c0) + (b[i + W] === c0); if (or4 >= 3) continue;
      if (or4 === 2 && (b[i - W - 1] === c0) + (b[i - W + 1] === c0) + (b[i + W - 1] === c0) + (b[i + W + 1] === c0) >= 2) continue;      // 2.14 gfx: 가운데 색의 무게가 14 가운데 8 이상이면 어차피 그 색이 이긴다      // r30: 가운데+곧은 이웃 셋이 같으면 그 색이 이긴다(8/14) — 바뀌지 않으니 건너뛴다 (지도 굽기 210→?ms)
      var ns = 0, best = c0, bv = 0;
      for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) {
        var c = b[i + dy * W + dx], wgt = dx === 0 && dy === 0 ? 2 : (dx && dy ? 1 : 2);
        for (k = 0; k < ns; k++) if (cv[k] === c) break;
        if (k === ns) { cv[ns] = c; cn[ns] = 0; ns++; }
        cn[k] += wgt;
      }
      for (k = 0; k < ns; k++) if (cn[k] > bv) { bv = cn[k]; best = cv[k]; }
      if (bv >= 7) o[i] = best;
    }
  }
  function L(c) { return (c & 255) * 0.3 + ((c >> 8) & 255) * 0.59 + ((c >> 16) & 255) * 0.11; }
  function sc(c, f) { var r = c & 255, g2 = (c >> 8) & 255, bl = (c >> 16) & 255; if (f < 0) { f = -f; r = r * (1 - f) + 30 * f; g2 = g2 * (1 - f) + 22 * f; bl = bl * (1 - f) + 48 * f; } else { r += (255 - r) * f; g2 += (250 - g2) * f; bl += (235 - bl) * f; } return (255 << 24) | (Math.round(bl) << 16) | (Math.round(g2) << 8) | Math.round(r); }
  b.set(o);
  for (y = 1; y < H - 1; y++) for (x = 1; x < W - 1; x++) {
    i = y * W + x; if (K[i]) continue;
    var p = b[i], n0 = b[i - 1], n1 = b[i + 1], n2 = b[i - W], n3 = b[i + W];
    if (n0 === p && n1 === p && n2 === p && n3 === p) continue;      // r30: 면 한가운데는 할 일이 없다 (전엔 칸마다 배열을 새로 만들었다 — 400만 개)
    var lp = L(p), dark = 0;
    if ((n0 !== p && L(n0) - lp > 14) || (n1 !== p && L(n1) - lp > 14) || (n2 !== p && L(n2) - lp > 14) || (n3 !== p && L(n3) - lp > 14)) dark = 1;
    if (dark) o[i] = sc(p, -0.32);
    else if (b[i - W] !== p && L(b[i - W]) < lp - 14 && y > 1) o[i] = sc(p, 0.16);
  }
}

DS.gfxGen = function () {
  var S = DS.G && DS.G.save; if (!S) return 1;
  if (S.gen > 0) return S.gen;
  try { var ch = S.chars && S.chars[S.hero], p = ch && ch.pid && S.lin && S.lin.P ? S.lin.P[ch.pid] : null; return p && p.gen > 0 ? p.gen : 1; } catch (e) { return 1; }
};
DS.gfxHouse = function () { var S = DS.G && DS.G.save; return S && S.lin && S.lin.sur || null; };
function townProps(g, m, T) {
  var gen = Math.min(6, DS.gfxGen()), house = DS.gfxHouse(), K = '#1b1626', w = m.rows[0].length, h = m.rows.length, spots = [], x, y;
  function flat(c) { c = DS.TILE_CH[c]; return c === 'plain' || c === 'sand'; }
  for (y = 1; y < h - 1; y++) for (x = 1; x < w - 1; x++) if (flat(m.rows[y][x]) && (DS.TILE_CH[m.rows[y + 1][x]] === 'road' || DS.TILE_CH[m.rows[y][x + 1]] === 'road' || DS.TILE_CH[m.rows[y][x - 1]] === 'road')) spots.push([x, y]);
  var busy = {}; (m.pois || []).forEach(function (p) { if (p.t === 'shop') for (var yy = p.by - 1; yy <= p.by + 2; yy++) for (var xx = p.bx - 1; xx <= p.bx + 3; xx++) busy[xx + ',' + yy] = 1; busy[p.x + ',' + p.y] = 1; });
  spots = spots.filter(function (s) { return !busy[s[0] + ',' + s[1]]; });
  spots.sort(function (a, b) { return hash(a[0], a[1], 91) - hash(b[0], b[1], 91); });
  var far = []; spots.forEach(function (s) { if (far.every(function (f) { return Math.abs(f[0] - s[0]) + Math.abs(f[1] - s[1]) >= 5; })) far.push(s); }); spots = far;      // 한곳에 몰리지 않게
  function R(ox, oy, x, y, w2, h2, c) { g.fillStyle = c; g.fillRect(ox + x, oy + y, w2, h2); }

  var own = m.theme === 'coast' ? ['rack', 'crate', 'boat'] : m.theme === 'highland' ? ['logs', 'cairn', 'hay'] : ['hay', 'cart', 'bed'], nOwn = Math.min(spots.length, own.length);
  var kinds = own.slice(0, nOwn).concat(['pot', 'pot', 'banner', 'well', 'lamp', 'lamp', 'statue', 'bunting', 'lamp', 'pot']), want = Math.min(spots.length, nOwn + [0, 0, 3, 5, 7, 9, 10][gen]);
  for (var i = 0; i < want; i++) {
    var kd = kinds[i], ox = spots[i][0] * 16, oy = spots[i][1] * 16;
    if (kd === 'hay') { R(ox, oy, 2, 7, 12, 8, K); R(ox, oy, 3, 8, 10, 6, '#d8b860'); R(ox, oy, 3, 8, 10, 1, '#f0d888'); R(ox, oy, 3, 11, 10, 1, '#b89440'); R(ox, oy, 7, 8, 1, 6, '#b89440'); continue; }
    if (kd === 'cart') { R(ox, oy, 2, 6, 12, 6, K); R(ox, oy, 3, 7, 10, 4, '#a8754a'); R(ox, oy, 3, 7, 10, 1, '#c9955e'); R(ox, oy, 3, 11, 4, 4, K); R(ox, oy, 4, 12, 2, 2, '#6f4a2c'); R(ox, oy, 10, 11, 4, 4, K); R(ox, oy, 11, 12, 2, 2, '#6f4a2c'); R(ox, oy, 13, 8, 3, 1, K); continue; }
    if (kd === 'bed') { R(ox, oy, 2, 9, 12, 5, K); R(ox, oy, 3, 10, 10, 3, '#6f4a2c'); R(ox, oy, 4, 10, 8, 1, '#3f8f4c'); R(ox, oy, 4, 9, 1, 1, '#ff9db5'); R(ox, oy, 6, 8, 1, 2, '#ffe27a'); R(ox, oy, 8, 9, 1, 1, '#ffffff'); R(ox, oy, 10, 8, 1, 2, '#c9b6ff'); continue; }
    if (kd === 'logs') { R(ox, oy, 2, 8, 12, 7, K); R(ox, oy, 3, 9, 10, 2, '#8a5a36'); R(ox, oy, 3, 12, 10, 2, '#8a5a36'); R(ox, oy, 5, 9, 8, 1, '#a8754a'); R(ox, oy, 5, 12, 8, 1, '#a8754a'); R(ox, oy, 3, 9, 2, 2, '#d8b888'); R(ox, oy, 3, 12, 2, 2, '#d8b888'); continue; }
    if (kd === 'cairn') { R(ox, oy, 3, 10, 10, 5, K); R(ox, oy, 4, 11, 8, 3, '#9a96a6'); R(ox, oy, 4, 11, 8, 1, '#c9c6d6'); R(ox, oy, 5, 6, 6, 5, K); R(ox, oy, 6, 7, 4, 3, '#b3b0c0'); R(ox, oy, 6, 7, 4, 1, '#d6d3e0'); R(ox, oy, 6, 3, 4, 4, K); R(ox, oy, 7, 4, 2, 2, '#9a96a6'); continue; }
    if (kd === 'rack') { R(ox, oy, 2, 3, 12, 2, K); R(ox, oy, 2, 3, 2, 12, K); R(ox, oy, 12, 3, 2, 12, K); R(ox, oy, 3, 4, 10, 1, '#8a5a36'); R(ox, oy, 3, 5, 1, 9, '#8a5a36'); R(ox, oy, 12, 5, 1, 9, '#8a5a36'); for (var f = 0; f < 3; f++) { R(ox, oy, 5 + f * 2, 5, 2, 5, K); R(ox, oy, 5 + f * 2, 5, 1, 4, f === 1 ? '#c4d8e4' : '#9fc0d6'); } continue; }
    if (kd === 'crate') { R(ox, oy, 2, 7, 10, 8, K); R(ox, oy, 3, 8, 8, 6, '#c9a56a'); R(ox, oy, 3, 8, 8, 1, '#e0c080'); R(ox, oy, 3, 11, 8, 1, '#8a6a3a'); R(ox, oy, 6, 8, 1, 6, '#8a6a3a'); R(ox, oy, 10, 3, 5, 6, K); R(ox, oy, 11, 4, 3, 4, '#a8754a'); R(ox, oy, 11, 5, 3, 1, '#5e3a22'); continue; }
    if (kd === 'boat') { R(ox, oy, 0, 9, 16, 5, K); R(ox, oy, 1, 10, 14, 3, '#8a5a36'); R(ox, oy, 1, 10, 14, 1, '#c9955e'); R(ox, oy, 3, 11, 10, 1, '#5e3a22'); R(ox, oy, 2, 6, 11, 2, K); R(ox, oy, 3, 6, 9, 1, '#c9a56a'); continue; }
    if (kd === 'pot') { R(ox, oy, 5, 9, 6, 5, K); R(ox, oy, 6, 10, 4, 3, '#b06a4a'); R(ox, oy, 6, 10, 4, 1, '#d08a66'); R(ox, oy, 6, 7, 1, 2, '#3f8f4c'); R(ox, oy, 8, 6, 1, 3, '#3f8f4c'); R(ox, oy, 6, 6, 1, 1, ['#ff9db5', '#ffe27a', '#c9b6ff'][i % 3]); R(ox, oy, 8, 5, 1, 1, '#ffffff'); }
    else if (kd === 'banner' && gen >= 2) {      // 가문 깃발 기둥: 그 집 문장
      R(ox, oy, 7, 1, 2, 14, K); R(ox, oy, 7.5, 1, 1, 13, '#8a5a36');
      if (house && DS.crestCanvas) { try { g.fillStyle = K; g.fillRect(ox + 1, oy + 1, 7, 8); g.drawImage(DS.crestCanvas(house, 1), ox + 1.5, oy + 1.5, 6, 6); } catch (e) {} } else { R(ox, oy, 2, 2, 5, 6, '#c0303a'); }
    }
    else if (kd === 'well' && gen >= 3) { R(ox, oy, 2, 6, 12, 9, K); R(ox, oy, 3, 9, 10, 5, '#9a96a6'); R(ox, oy, 3, 9, 10, 1, '#c9c6d6'); R(ox, oy, 4, 7, 8, 2, '#3572b8'); R(ox, oy, 3, 1, 1, 6, K); R(ox, oy, 12, 1, 1, 6, K); R(ox, oy, 2, 0, 12, 2, '#8a3040'); }
    else if (kd === 'lamp' && gen >= 4) { R(ox, oy, 7, 3, 2, 12, K); R(ox, oy, 5, 1, 6, 4, K); R(ox, oy, 6, 2, 4, 2, '#ffe27a'); R(ox, oy, 6, 2, 1, 1, '#ffffff'); }
    else if (kd === 'statue' && gen >= 5) { R(ox, oy, 3, 11, 10, 4, K); R(ox, oy, 4, 12, 8, 2, '#9a96a6'); R(ox, oy, 6, 2, 4, 9, K); R(ox, oy, 7, 3, 2, 8, '#c9c6d6'); R(ox, oy, 6, 0, 4, 3, K); R(ox, oy, 7, 1, 2, 2, '#c9c6d6'); R(ox, oy, 10, 1, 1, 6, K); }
    else if (kd === 'bunting' && gen >= 5) { for (var b = 0; b < 4; b++) { R(ox, oy, b * 4, 2 + (b & 1), 4, 1, K); R(ox, oy, b * 4 + 1, 3 + (b & 1), 2, 2, ['#e0525e', '#f6cf57', '#62b0ee', '#7fcf6a'][b]); } }
  }
}



function lum(hex) { var n = parseInt(hex.slice(1), 16); return ((n >> 16) * 30 + ((n >> 8) & 255) * 59 + (n & 255) * 11) / 100; }
var LQ = 4, litSpr = null;
function mkCv(w, h) { var c = document.createElement('canvas'); c.width = Math.max(1, w); c.height = Math.max(1, h); return c; }
function litSprites() {
  if (litSpr) return litSpr;
  function radial(col, mid) { var c = mkCv(32, 32), g = c.getContext('2d'), gr = g.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, 'rgba(' + col + ',1)'); gr.addColorStop(0.5, 'rgba(' + col + ',' + mid + ')'); gr.addColorStop(1, 'rgba(' + col + ',0)'); g.fillStyle = gr; g.fillRect(0, 0, 32, 32); return c; }
  function lin(col, hz) { var c = mkCv(hz ? 16 : 1, hz ? 1 : 16), g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, hz ? 16 : 0, hz ? 0 : 16); gr.addColorStop(0, 'rgba(' + col + ',1)'); gr.addColorStop(0.55, 'rgba(' + col + ',.35)'); gr.addColorStop(1, 'rgba(' + col + ',0)'); g.fillStyle = gr; g.fillRect(0, 0, 16, 16); return c; }
  litSpr = { sh: radial('14,10,34', 0.6), gl: radial('255,128,44', 0.45), warm: radial('255,190,104', 0.4), dn: lin('14,10,34', 0), rt: lin('14,10,34', 1) };
  return litSpr;
}
var CUE = { plain: 1, sand: 1, ice: 1 }, WETK = { water: 1, ford: 1, bridge: 1 };

function staticLights(m) {
  var out = [];
  (m.pois || []).forEach(function (p) {
    if (p.t === 'gate' || p.t === 'dungeon') out.push({ x: p.x + 0.5, y: p.y + 0.25, r: 2.3, a: 0.6 });
    else if (p.t === 'shop') out.push({ x: p.bx + 1.5, y: p.by + 2.35, r: 1.6, a: 0.45 });
  });
  var h = m.rows.length, w = m.rows[0].length, x, y;
  function K(x, y) { return x < 0 || y < 0 || x >= w || y >= h ? null : DS.TILE_CH[m.rows[y][x]]; }
  for (y = 0; y < h - 1; y++) for (x = 0; x < w; x++) if (m.rows[y][x] === '#' && torchAt(K, x, y, m.seed)) out.push({ x: x + 0.5, y: y + 1.15, r: 2.1, a: 0.62, torch: 1 });
  return out;
}
function lightBuild(m, T) {
  var h = m.rows.length, w = m.rows[0].length, Q = LQ, S = litSprites(), seed = (m.seed || 1) * 131 + 7, x, y, i, k, n;
  var kd = new Array(w * h); for (y = 0; y < h; y++) for (x = 0; x < w; x++) kd[y * w + x] = DS.TILE_CH[m.rows[y][x]] || 'plain';
  function K(x, y) { return x < 0 || y < 0 || x >= w || y >= h ? null : kd[y * w + x]; }
  var Lb = lum(T.b), dark = Lb < 100, pale = Lb > 165;
  var over = mkCv(w * Q, h * Q), og = over.getContext('2d'); og.imageSmoothingEnabled = true;
  var c1 = mkCv(w, h), g1 = c1.getContext('2d'); g1.imageSmoothingEnabled = true;      // 칸마다 1px 인 밑장 — 부드럽게 늘리면 칸 사이가 고르게 이어진다

  function tone(cell, aL, aD, sd) {
    var nw = Math.ceil(w / cell) + 2, nh = Math.ceil(h / cell) + 2, c = mkCv(nw, nh), g = c.getContext('2d'), v;
    for (y = 0; y < nh; y++) for (x = 0; x < nw; x++) { v = hash(x, y, seed + sd); g.fillStyle = v > 0.5 ? 'rgba(255,238,196,' + ((v - 0.5) * 2 * aL).toFixed(3) + ')' : 'rgba(18,22,58,' + ((0.5 - v) * 2 * aD).toFixed(3) + ')'; g.fillRect(x, y, 1, 1); }
    g1.drawImage(c, 0, 0, nw, nh, -cell, -cell, nw * cell, nh * cell);
  }
  tone(3, pale ? 0.07 : dark ? 0.07 : 0.085, dark ? 0.055 : 0.12, 0); tone(7, pale ? 0.06 : dark ? 0.07 : 0.08, dark ? 0.05 : 0.11, 57);

  var dep = new Uint8Array(w * h), lav = 0;
  for (i = 0; i < w * h; i++) { dep[i] = kd[i] === 'water' || kd[i] === 'lava' ? 9 : 0; if (kd[i] === 'lava') lav++; }
  for (n = 1; n <= 4; n++) for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
    i = y * w + x; if (dep[i] !== 9) continue;
    var me = kd[i], near = false;
    for (var dy = -1; dy <= 1 && !near; dy++) for (var dx = -1; dx <= 1; dx++) { k = K(x + dx, y + dy); if (k === null) continue; var di = dep[(y + dy) * w + x + dx]; if (n === 1 ? (me === 'lava' ? k !== 'lava' : !WETK[k]) : di === n - 1) { near = true; break; } }
    if (near) dep[i] = n + 10;
  }
  for (i = 0; i < w * h; i++) dep[i] = dep[i] === 9 ? 5 : dep[i] > 10 ? dep[i] - 10 : 0;
  var wa = [0, 0, 0.1, 0.18, 0.24, 0.28], wk = T.water && lum(T.water) < 80 ? 0.7 : 1;
  for (y = 0; y < h; y++) for (x = 0; x < w; x++) { i = y * w + x; if (dep[i] > 1) { g1.fillStyle = kd[i] === 'water' ? 'rgba(6,14,52,' + (wa[dep[i]] * wk).toFixed(3) + ')' : 'rgba(255,214,110,' + (wa[dep[i]] * 0.75).toFixed(3) + ')'; g1.fillRect(x, y, 1, 1); } }
  og.drawImage(c1, 0, 0, w * Q, h * Q);

  var sk = dark ? 0.85 : 1;
  function blobS(cx, cy, bw, bh, a) { og.globalAlpha = a * sk; og.drawImage(S.sh, (cx - bw / 2) * Q, (cy - bh / 2) * Q, bw * Q, bh * Q); }
  for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
    k = kd[y * w + x];
    if (k === 'forest') blobS(x + 0.64, y + 0.84, 1.45, 0.95, 0.4);
    else if (k === 'mount') blobS(x + 0.68, y + 0.9, 1.7, 1.15, 0.46);
    else if (k === 'hill') blobS(x + 0.62, y + 0.88, 1.35, 0.7, 0.26);
    else if (k === 'pillar') blobS(x + 0.78, y + 0.9, 1.25, 0.8, 0.5);
    else if (k === 'fence') blobS(x + 0.55, y + 1.0, 1.3, 0.6, 0.3);
    else if (k === 'wall' || k === 'house') {
      var kb = K(x, y + 1), kr = K(x + 1, y), wa2 = k === 'wall' ? 0.5 : 0.36;
      if (kb !== null && kb !== 'wall' && kb !== 'house' && kb !== 'void') { og.globalAlpha = wa2 * sk; og.drawImage(S.dn, x * Q, (y + 1) * Q, Q, Q * 0.7); }
      if (kr !== null && kr !== 'wall' && kr !== 'house' && kr !== 'void') { og.globalAlpha = wa2 * 0.7 * sk; og.drawImage(S.rt, (x + 1) * Q, y * Q, Q * 0.45, Q); }
    }
  }
  (m.pois || []).forEach(function (p) { if (p.t === 'gate' || p.t === 'dungeon') blobS(p.x + 0.8, p.y + 0.08, 3.5, 1.0, 0.36); });
  og.globalAlpha = 1; og.globalCompositeOperation = 'destination-out';
  for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
    k = kd[y * w + x]; var er = k === 'lava' || k === 'wall' || k === 'house' ? 1 : k === 'mount' ? 0.45 : k === 'road' || k === 'bridge' ? 0.4 : k === 'void' ? 1 : 0;
    if (er) { og.fillStyle = 'rgba(0,0,0,' + er + ')'; og.fillRect(x * Q, y * Q, Q, Q); }
  }
  og.globalCompositeOperation = 'source-over';

  var lights = staticLights(m), add = null, lk = pale ? 0.3 : dark ? 1 : 0.6;
  if (lav || lights.length) {
    add = mkCv(w * Q, h * Q); var ag = add.getContext('2d'); ag.imageSmoothingEnabled = true;
    for (y = 0; y < h && lav; y++) for (x = 0; x < w; x++) {
      i = y * w + x; if (kd[i] !== 'lava') continue;
      if (dep[i] === 1) { ag.globalAlpha = 0.2; ag.drawImage(S.gl, (x - 1.2) * Q, (y - 1.2) * Q, 3.4 * Q, 3.4 * Q); }
    }
    if (lav) { ag.globalAlpha = 1; ag.globalCompositeOperation = 'destination-out'; ag.fillStyle = 'rgba(0,0,0,.65)'; for (y = 0; y < h; y++) for (x = 0; x < w; x++) if (kd[y * w + x] === 'lava') ag.fillRect(x * Q, y * Q, Q, Q); ag.globalCompositeOperation = 'source-over'; }
    lights.forEach(function (p) { ag.globalAlpha = Math.min(1, p.a * lk); ag.drawImage(S.warm, (p.x - p.r) * Q, (p.y - p.r) * Q, p.r * 2 * Q, p.r * 2 * Q); });
  }

  var cue = new Uint8Array(w * h), any = 0;
  for (y = 1; y < h; y++) for (x = 1; x < w; x++) if (CUE[kd[y * w + x]] && CUE[kd[y * w + x - 1]] && CUE[kd[(y - 1) * w + x]] && CUE[kd[(y - 1) * w + x - 1]]) { cue[y * w + x] = 1; any = 1; }
  return { w: w, h: h, over: over, add: add, addA: pale ? 0.5 : 0.8, lights: lights.length, cue: any ? cue : null, tick: Lb > 105 ? 'rgba(24,28,58,.24)' : 'rgba(255,255,255,.13)' };
}

function lightApply(g, L, r) {
  var W = L.w * 32, H = L.h * 32, x, y;
  g.save();
  if (r) { g.beginPath(); g.rect(r[0], r[1], r[2], r[3]); g.clip(); }
  g.imageSmoothingEnabled = true;

  var S = 32 / LQ, sx = 0, sy = 0, sw = L.over.width, sh = L.over.height;
  if (r) { sx = Math.max(0, Math.floor(r[0] / S) - 2); sy = Math.max(0, Math.floor(r[1] / S) - 2); sw = Math.min(L.over.width, Math.ceil((r[0] + r[2]) / S) + 2) - sx; sh = Math.min(L.over.height, Math.ceil((r[1] + r[3]) / S) + 2) - sy; }
  g.drawImage(L.over, sx, sy, sw, sh, sx * S, sy * S, sw * S, sh * S);
  if (L.add) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = L.addA; g.drawImage(L.add, sx, sy, sw, sh, sx * S, sy * S, sw * S, sh * S); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; }
  if (L.cue) {
    var x0 = r ? Math.max(1, Math.floor(r[0] / 32)) : 1, y0 = r ? Math.max(1, Math.floor(r[1] / 32)) : 1, x1 = r ? Math.min(L.w - 1, Math.ceil((r[0] + r[2]) / 32)) : L.w - 1, y1 = r ? Math.min(L.h - 1, Math.ceil((r[1] + r[3]) / 32)) : L.h - 1;
    g.fillStyle = L.tick;
    for (y = y0; y <= y1; y++) for (x = x0; x <= x1; x++) if (L.cue[y * L.w + x]) g.fillRect(x * 32 - 1, y * 32 - 1, 2, 2);
  }
  g.restore();
}


var BLK = 8;
function hdPipe(src, w, h, keep) {      // 카툰+새 그림 판의 픽셀 처리: EPX → 가게 곧은 선 → 카툰 → 색조 (칸 좌표를 쓰지 않는 순수 픽셀 처리)
  var o32 = epx(src, w, h);
  keep.forEach(function (r) {
    for (var yy = Math.max(0, r[1]); yy < Math.min(h, r[1] + r[3]); yy++) for (var xx = Math.max(0, r[0]); xx < Math.min(w, r[0] + r[2]); xx++) {
      var v = src[yy * w + xx], j = yy * 2 * w * 2 + xx * 2; o32[j] = o32[j + 1] = o32[j + w * 2] = o32[j + w * 2 + 1] = v;
    }
  });
  try { toonMap(o32, w * 2, h * 2, keep); } catch (e) {}
  try { gradeMap(o32); } catch (e) {}
  return o32;
}

function deltaJob(m, frame, base) {
  var s0 = base._src, J = { done: false, cv: null, dirty: 0, blocks: 0 }, st = 0, src, w, h, keep, list = [], g, Lt = base._lit || null;
  if (!s0) return null;
  J.step = function () {
    if (J.done) return true;
    if (st === 0) { J.c1 = paintMap1(m, frame); st = 2; return false; }      // 16px 장을 그린다 (한 조각)
    if (st === 2) {      // 첫 장과 다른 덩이를 찾는다
      var c1 = J.c1; J.c1 = null; w = c1.width; h = c1.height;
      if (s0.length !== w * h || base.width !== w * 2) { J.cv = DS.paintMap(m, frame); J.done = true; return true; }
      src = new Uint32Array(c1.getContext('2d').getImageData(0, 0, w, h).data.buffer); keep = base._keep || [];
      var tw = w / 16, th = h / 16, bw = Math.ceil(tw / BLK), bh = Math.ceil(th / BLK), bx, by, x, y, i;
      for (by = 0; by < bh; by++) for (bx = 0; bx < bw; bx++) {
        var x0 = bx * BLK * 16, y0 = by * BLK * 16, x1 = Math.min(w, x0 + BLK * 16), y1 = Math.min(h, y0 + BLK * 16), d = false;
        for (y = y0; y < y1 && !d; y++) for (x = x0, i = y * w + x0; x < x1; x++, i++) if (src[i] !== s0[i]) { d = true; break; }
        if (d) list.push([x0, y0, x1, y1]);
      }
      J.dirty = list.length; J.blocks = bw * bh;
      J.cv = document.createElement('canvas'); J.cv.width = w * 2; J.cv.height = h * 2; g = J.cv.getContext('2d'); g.drawImage(base, 0, 0);
      st = 1; if (!list.length) J.done = true; return J.done;
    }
    var b = list.shift(); if (!b) { J.done = true; return true; }
    b = [Math.max(0, b[0] - 2), Math.max(0, b[1] - 2), Math.min(w, b[2] + 2), Math.min(h, b[3] + 2)];      // 덩이 둘레 2px(2배 지도 4px)도 바뀐 칸의 영향을 받는다 (EPX 1 + 카툰 3)
    var M = 16, ax = Math.max(0, b[0] - M), ay = Math.max(0, b[1] - M), bx2 = Math.min(w, b[2] + M), by2 = Math.min(h, b[3] + M), sw = bx2 - ax, sh = by2 - ay, yy;
    var sub = new Uint32Array(sw * sh); for (yy = 0; yy < sh; yy++) sub.set(src.subarray((ay + yy) * w + ax, (ay + yy) * w + ax + sw), yy * sw);
    var kp = keep.map(function (r) { return [r[0] - ax, r[1] - ay, r[2], r[3]]; });
    var o = hdPipe(sub, sw, sh, kp), W2 = sw * 2, iw = (b[2] - b[0]) * 2, ih = (b[3] - b[1]) * 2, ox = (b[0] - ax) * 2, oy = (b[1] - ay) * 2;
    var img = g.createImageData(iw, ih), d32 = new Uint32Array(img.data.buffer);
    for (yy = 0; yy < ih; yy++) d32.set(o.subarray((oy + yy) * W2 + ox, (oy + yy) * W2 + ox + iw), yy * iw);
    g.putImageData(img, b[0] * 2, b[1] * 2);
    if (Lt) lightApply(g, Lt, [b[0] * 2, b[1] * 2, iw, ih]);      // 2.14 gfx: 새로 구운 덩이에 빛을 다시 얹는다 (첫 장과 같은 빛)
    if (!list.length) J.done = true;
    return J.done;
  };
  return J;
}

DS.paintMapJob = function (m, frame, base) {
  var J = null;
  if (DS.w3On && DS.w3On(m)) return (J = { done: false, cv: null, step: function () { if (!J.done) { J.cv = frame && base && base._w3 ? base : DS.paintMap(m, frame); J.done = true; } return true; } });      // 5.0: 3D 세계는 한 번에 굽는다. 둘째 장은 첫 장을 그대로 쓴다 (큰 그림을 두 장 쥐지 않는다. 물결은 화면이 따로 그린다)
  if (base && frame && DS.TOON !== false && DS.ART === 'new') { try { J = deltaJob(m, frame, base); } catch (e) { J = null; } }
  if (J) return J;
  J = { done: false, cv: null, step: function () { if (!J.done) { J.cv = DS.paintMap(m, frame); J.done = true; } return true; } };
  return J;
};
DS.paintMap = function (m, frame, base) {
  if (DS.w3On && DS.w3On(m)) { if (frame && base && base._w3) return base; try { var c3 = DS.w3Paint(m, 0); if (c3) return c3; } catch (e3) { if (DS.DEBUG) throw e3; } }      // 5.0 3D 세계 (world3d.js). 못 그리면 아래 옛 그림으로
  if (base && frame) { var J = DS.paintMapJob(m, frame, base); try { while (!J.step()); } catch (e) { J = null; } if (J && J.cv) return J.cv; }      // 한 번에 다 (시험·옛 호출)
  var c1 = paintMap1(m, frame), w = c1.width, h = c1.height;
  var d1 = c1.getContext('2d').getImageData(0, 0, w, h), src = new Uint32Array(d1.data.buffer);
  var cv = document.createElement('canvas'); cv.width = w * 2; cv.height = h * 2;
  var g = cv.getContext('2d'), img = g.createImageData(w * 2, h * 2), o32 = new Uint32Array(img.data.buffer);
  epx(src, w, h, o32);      // 2.14 gfx: 그림 버퍼에 바로 쓴다 (큰 배열 하나와 복사 한 번을 던다)

  var keep = [];
  (m.pois || []).forEach(function (p) { if (p.t === 'shop') keep.push([p.bx * 16, p.by * 16, 48, 32]); });
  if (!m.pois) for (var cy = 0; cy < m.rows.length - 1; cy++) for (var cx = 0; cx < m.rows[0].length - 1; cx++)
    if (m.rows[cy][cx] === 'H' && m.rows[cy][cx + 1] === 'H' && m.rows[cy + 1][cx] === 'H' && (cx === 0 || m.rows[cy][cx - 1] !== 'H') && (cy === 0 || m.rows[cy - 1][cx] !== 'H')) keep.push([cx * 16, cy * 16, 32, 32]);
  keep.forEach(function (r) {
    for (var yy = Math.max(0, r[1]); yy < Math.min(h, r[1] + r[3]); yy++) for (var xx = Math.max(0, r[0]); xx < Math.min(w, r[0] + r[2]); xx++) {
      var v = src[yy * w + xx], j = yy * 2 * w * 2 + xx * 2; o32[j] = o32[j + 1] = o32[j + w * 2] = o32[j + w * 2 + 1] = v;
    }
  });

  var T = palOf(m), W2 = w * 2, tw = w / 16, th2 = h / 16, seed = (m.seed || 1) * 13 + 5;
  var rules = [], k;
  function rule(base, lt, dk, n, blade) { if (!base) return; var c = hx(base); rules.push([px32(c), px32(hx(shade(base, lt))), px32(hx(shade(base, -dk))), n, blade]); }
  rule(T.b, 0.16, 0.12, 5, 1); rule(shade(T.b, 0.035), 0.15, 0.12, 5, 1);
  rule(T.road, 0.14, 0.12, 4, 0); rule(T.sand, 0.12, 0.1, 4, 0); rule(T.tree, 0.22, 0.2, 12, 0); rule(T.treeL, 0.25, 0.12, 6, 0); rule(T.treeD, 0.14, 0.2, 6, 0);
  rule(T.hill, 0.15, 0.14, 6, 0); rule(T.rock, 0.18, 0.15, 8, 0); rule(T.rockL, 0.2, 0.12, 4, 0); rule(T.floor, 0.1, 0.1, 2, 0); rule(T.wall, 0.12, 0.14, 2, 0);
  rule(T.water, 0.28, 0.1, 3, 2); rule(T.swamp, 0.14, 0.12, 2, 0); rule(T.ice, 0.3, 0.08, 2, 0); rule(T.lava, 0.3, 0.12, 2, 2);
  var map = {}; rules.forEach(function (r) { map[r[0]] = r; });
  var TOON = DS.TOON !== false;
  for (var ty = 0; ty < th2 && !TOON; ty++) for (var tx = 0; tx < tw; tx++) {
    for (var n = 0; n < 12; n++) {
      var sx = tx * 16 + Math.floor(hash(tx * 31 + n, ty * 17 + n * 5, seed + n) * 16), sy = ty * 16 + Math.floor(hash(tx * 13 + n * 3, ty * 29 + n, seed + 77 + n) * 16);
      var r = map[src[sy * w + sx]]; if (!r || n >= r[3]) continue;
      var X = sx * 2 + (n & 1), Y = sy * 2 + ((n >> 1) & 1), i = Y * W2 + X;
      if (r[4] === 1) {      // 풀잎: 위는 밝은 잎끝, 아래 반 픽셀은 그늘 — 한 칸 옆에 짧은 잎 하나
        o32[i] = r[1]; if (Y + 1 < h * 2) o32[i + W2] = r[2]; if (n % 3 === 0 && X + 2 < W2 && Y + 1 < h * 2) { o32[i + W2 + 2] = r[1]; }
      } else if (r[4] === 2) {      // 물비늘·용암 결: 가로로 짧은 반 픽셀 선 (장면 두 장이 번갈아 반짝인다)
        if ((n + frame) & 1) { o32[i] = r[1]; if (X + 1 < W2) o32[i + 1] = r[1]; if (X + 2 < W2) o32[i + 2] = r[1]; }
      } else {      // 자갈·바위 결·나뭇잎 반짝임: 밝은 점 + 오른쪽 아래 짙은 점 (빛은 왼쪽 위)
        o32[i] = r[1]; if (X + 1 < W2 && Y + 1 < h * 2) o32[i + W2 + 1] = r[2];
      }
    }
  }
  if (TOON) try { toonMap(o32, w * 2, h * 2, keep); } catch (e) {}      // r13 toon: 면을 고르게 + 경계에 색 있는 선
  if (TOON && DS.ART === 'new') try { gradeMap(o32); } catch (e) {}      // r14 새 그림: 지도 색도 「진중한」 톤으로 (채도 18% 덜고 살짝 따뜻하게) — 새 인물 그림과 결을 맞춘다
  else if (DS.HD2 !== false) try { fine(o32, src, w, h, m, T, frame); } catch (e) {}
  g.putImageData(img, 0, 0);
  try { var Lt = lightBuild(m, T); lightApply(g, Lt, null); cv._lit = Lt; } catch (e) {}      // 2.14 gfx: 빛 굽기 (그림자 · 깊은 물 · 용암 빛 · 땅 얼룩 · 칸 눈금)
  if (!frame) { cv._src = src; cv._keep = keep; }      // r30: 둘째 장이 다른 칸만 굽도록 첫 장의 16px 바탕을 쥐고 있는다 (둘째 장을 구우면 view 가 놓는다)
  return cv;
};

function townPropList(m) {
  var gen = Math.min(6, DS.gfxGen()), w = m.rows[0].length, h = m.rows.length, spots = [], x, y, out = [];
  function flat(c) { c = DS.TILE_CH[c]; return c === 'plain' || c === 'sand'; }
  for (y = 1; y < h - 1; y++) for (x = 1; x < w - 1; x++) if (flat(m.rows[y][x]) && (DS.TILE_CH[m.rows[y + 1][x]] === 'road' || DS.TILE_CH[m.rows[y][x + 1]] === 'road' || DS.TILE_CH[m.rows[y][x - 1]] === 'road')) spots.push([x, y]);
  var busy = {}; (m.pois || []).forEach(function (p) { if (p.t === 'shop') for (var yy = p.by - 1; yy <= p.by + 2; yy++) for (var xx = p.bx - 1; xx <= p.bx + 3; xx++) busy[xx + ',' + yy] = 1; busy[p.x + ',' + p.y] = 1; });
  spots = spots.filter(function (s) { return !busy[s[0] + ',' + s[1]]; });
  spots.sort(function (a, b) { return hash(a[0], a[1], 91) - hash(b[0], b[1], 91); });
  var far = []; spots.forEach(function (s) { if (far.every(function (f) { return Math.abs(f[0] - s[0]) + Math.abs(f[1] - s[1]) >= 5; })) far.push(s); }); spots = far;
  var own = m.theme === 'coast' ? ['rack', 'crate', 'boat'] : m.theme === 'highland' ? ['logs', 'cairn', 'hay'] : ['hay', 'cart', 'bed'], nOwn = Math.min(spots.length, own.length);
  var kinds = own.slice(0, nOwn).concat(['pot', 'pot', 'banner', 'well', 'lamp', 'lamp', 'statue', 'bunting', 'lamp', 'pot']), want = Math.min(spots.length, nOwn + [0, 0, 3, 5, 7, 9, 10][gen]);
  for (var i = 0; i < want; i++) { var kd = kinds[i]; if ((kd === 'banner' && gen < 2) || (kd === 'well' && gen < 3) || (kd === 'lamp' && gen < 4) || ((kd === 'statue' || kd === 'bunting') && gen < 5)) continue; out.push({ x: spots[i][0], y: spots[i][1], kind: kd, i: i }); }
  return out;
}
DS.w3T = { palOf: palOf, hash: hash, shade: shade, mix: mix, TREES: TREES, PROPS: PROPS, TALLK: TALLK, townPropList: townPropList, torchAt: torchAt, lum: lum, staticLights: staticLights };
DS.landmarkCanvas = function (icon) { var cv = document.createElement('canvas'); cv.width = 48; cv.height = 32; landmark(cv.getContext('2d'), icon, 0, 0); return cv; };
})();






var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var TT = null;      // tiles.js 의 도우미 (DS.w3T)
if (globalThis.__W3_OFF) DS.W3 = false;      // 시험용 스위치: 옛 지도 그리기를 검사하는 시험은 page.addInitScript 로 이것을 켠다
function mk(w, h) { var c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }

var GROUND = { grass: 'grass', meadow: 'grass', lake: 'grass', highland: 'grass', ruins: 'grass', jungle: 'grass', sky: 'grass', coast: 'sand', isle: 'sand', desert: 'sand', canyon: 'sand', tomb: 'sand',
  moon: 'rock', war: 'dirt', swamp: 'mud', styx: 'mud', nether: 'rock', palace: 'cobble', lava: 'rock', blood: 'dirt', volcano: 'rock', rot: 'mud', plague: 'dirt', snow: 'snow' };
var TEX = ['grass', 'dirt', 'sand', 'cobble', 'rock', 'snow', 'mud', 'water', 'water2'];

var DECO = { flower: ['flower0', 'flower1'], pebble: ['pebble'], bone: ['bone', 'bonepile'], tuft: ['tuft'], bush: ['bush'], rock: ['rock0', 'rock1'], heather: ['heather'], reed: ['reed'], shell: ['shell'], star: ['star'], drift: ['drift'],
  cactus: ['cactus'], skull: ['skull'], drybush: ['drybush'], grave: ['grave'], twig: ['twig'], mush: ['mush'], puddle: ['puddle'], crystal: ['crystal'], rune: ['rune'], stump: ['stump'], ashpile: ['ashpile'], embers: ['embers'],
  shard: ['shard'], vent: ['vent'], arrow: ['arrow'], helm: ['helm'], snowmound: ['snowmound'], crater: ['crater'], pot: ['pot'] };
var DECO_TINT = { pebble: 'rock', tuft: 'l', bush: 'tree', rock0: 'rock', rock1: 'rock', crystal: 'waterL', crater: 'd' };      // 물들일 층의 빛깔 (그 땅의 색 이름)
var SHOP = { forge: 'shop-forge', weapon: 'shop-forge', merc: 'shop-merc', item: 'shop-item', arena: 'shop-arena', church: 'shop-church', house: 'shop-house', blades: 'shop-park', hall: 'lm-temple' };      // 5.3.0: 전설의 전당 = 흰 기둥의 사당 그림
var PROP = { hay: 'tp-hay', cart: 'tp-cart', bed: 'tp-bed', rack: 'tp-rack', crate: 'tp-crate', boat: 'tp-boat', logs: 'tp-logs', cairn: 'tp-cairn', pot: 'tp-pot', banner: 'tp-banner', well: 'tp-well', lamp: 'tp-lamp', statue: 'tp-statue', bunting: 'tp-bunting' };
var LM = { fort: 1, castle: 1, icecastle: 1, oasis: 1, ruin: 1, temple: 1, volcano: 1, camp: 1, village: 1, cave: 1, tower: 1, statue: 1, pyramid: 1, portal: 1, port: 1, obelisk: 1, lake: 1 };

var LEAF = ['#f7a9bd', '#6fae52', '#ea8c3c', '#e3ebf3'];      // 근린공원 벚나무의 잎: 봄 꽃 · 여름 잎 · 가을 단풍 · 겨울 눈꽃
DS.w3Leaf = function (se) { return LEAF[(se | 0) & 3]; };


var LMTOP = { camp: 0.39, castle: 0.18, cave: 0.59, fort: 0.29, icecastle: 0.23, lake: 0.52, oasis: 0.18, obelisk: 0.30, port: 0.39, portal: 0.29, pyramid: 0.41, ruin: 0.27, statue: 0.30, temple: 0.25, tower: 0.26, village: 0.40, volcano: 0.26 };
DS.w3LmLy = function (p) { return p && LM[p.icon] ? p.y - 0.9 + (LMTOP[p.icon] - 0.72) * 3.76 - 1.25 : null; };      // 3D 세계에서 입구 이름표의 세로 자리 (칸): 명소 그림을 가리지 않게 그 머리 위로
function has(n) { return DS.blHas && DS.blHas(n); }
function img(n) { return DS.blImg ? DS.blImg(n) : null; }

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

DS.w3On = function (m) {
  if (DS.W3 === false || !m || !m.rows || !DS.blOn || !DS.blOn() || typeof document === 'undefined') return false;
  TT = TT || DS.w3T; if (!TT) return false;
  var k = (m.theme || 'grass') + '|' + (m.pois ? 'p' : 's');
  if (DS.w3On.no && DS.w3On.no[k]) return false;
  return true;
};
DS.w3Miss = function (m) { TT = TT || DS.w3T; return missing(need(m)); };      // 시험용: 이 지도에 모자란 그림


var texC = {}, sprC = {}, sprN = 0, fitC = new WeakMap();
function hex2(c) { return c; }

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

DS.w3Sprite = function (base, col) {
  if (!DS.blOn || !DS.blOn() || typeof document === 'undefined') return null;
  if (spNames(base).some(function (n) { return !img(n); })) return null;
  return sprite(base, col);
};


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

  var scrR = null;
  function scr(rs) { var c = tmp.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, W, H); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'low'; scrR = rs || null; if (rs) clipTo(c, rs); return c; }
  function stamp(c, mask, alpha) {
    c.globalAlpha = 1; c.globalCompositeOperation = 'destination-in'; c.drawImage(mask, 0, 0, W, H); c.globalCompositeOperation = 'source-over';
    if (scrR) { c.restore(); clipTo(g, scrR); }
    g.globalAlpha = alpha == null ? 1 : alpha; g.drawImage(tmp, 0, 0); g.globalAlpha = 1;
    if (scrR) { g.restore(); scrR = null; }
  }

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

  g.fillStyle = pat(tex(GROUND[th] || 'grass', T.b, P)); g.fillRect(0, 0, W, H);

  for (i = 0; i < Math.round(w * h / 14); i++) {
    var bx = hash(i, 3, sd) * W, by = hash(i, 7, sd + 5) * H, br = (1.4 + hash(i, 11, sd + 9) * 2.2) * S, lt = hash(i, 13, sd + 2) > 0.5;
    var gr = g.createRadialGradient(bx, by, 0, bx, by, br); gr.addColorStop(0, lt ? 'rgba(255,255,230,.09)' : 'rgba(0,20,10,.1)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(bx - br, by - br, br * 2, br * 2);
  }

  if (has0.sand && GROUND[th] !== 'sand') layer(g, W, H, maskOf(w, h, S, isK('sand'), 0.1, 0.42), pat(tex('sand', T.sand, P)), 1, tmp, region(isK('sand')));
  if (has0.road) {
    var roadC = GROUND[th] === 'sand' ? shade(T.roadD, -0.08) : near(T.road, T.b, 30) ? shade(T.road, Lb > 120 ? -0.17 : 0.2) : T.road;      // 길이 땅과 빛깔이 비슷한 곳(모래땅 · 어두운 땅)은 길을 더 짙게 · 더 밝게
    var rRoad = region(isK('road'));
    layerCol(g, W, H, maskOf(w, h, S, isK('road'), 0.07, 0.4), shade(T.roadD, -0.18), GROUND[th] === 'sand' ? 0.3 : 0.4, rRoad);      // 길가의 짙은 테
    layer(g, W, H, maskOf(w, h, S, isK('road'), 0.0, 0.34), pat(tex('dirt', roadC, P)), 1, tmp, rRoad);
  }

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

  if (has0.water || has0.ford || has0.bridge) {
    var wAll = isK('water', 'ford', 'bridge'), rW = region(wAll);
    layerCol(g, W, H, maskOf(w, h, S, wAll, 0.16, 0.5), shade(T.d, -0.42), 0.55, rW);
    layerCol(g, W, H, maskOf(w, h, S, wAll, 0.09, 0.46), shade(T.waterL, 0.25), 0.9, rW);      // 물가의 밝은 띠 (얕은 물 · 거품)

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

  if (has0.lava) {
    var rL = region(isK('lava'));
    layerCol(g, W, H, maskOf(w, h, S, isK('lava'), 0.14, 0.5), '#2a0f0a', 0.7, rL);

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

    for (y = 0; y < h; y++) for (x = 0; x < w; x++) if (isV(x, y) && K(x, y - 1) && !isV(x, y - 1)) {
      var cg = vc.createLinearGradient(0, y * S, 0, y * S + S * 0.62), cb = shade(T.floorD || T.d, -0.1);
      cg.addColorStop(0, cb); cg.addColorStop(0.55, shade(cb, -0.2)); cg.addColorStop(1, 'rgba(0,0,0,0)'); vc.fillStyle = cg; vc.fillRect(x * S, y * S - 1, S, S * 0.62 + 1);
      vc.fillStyle = 'rgba(0,0,0,.22)'; for (i = 0; i < 3; i++) vc.fillRect(x * S + (0.12 + i * 0.3 + rnd(x, y, 360 + i) * 0.1) * S, y * S, Math.max(1, S / 40), S * (0.2 + rnd(x, y, 364 + i) * 0.22));
    }
    stamp(vc, maskOf(w, h, S, isV, 0.0, 0.08));
  }

  g.fillStyle = dark ? 'rgba(255,255,255,.1)' : 'rgba(0,0,0,.1)';
  for (y = 1; y < h; y++) for (x = 1; x < w; x++) { k = K(x, y); if (k === 'plain' || k === 'road' || k === 'sand') g.fillRect(x * S - 1.5, y * S - 1.5, 3, 3); }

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

      var th2 = S - (open ? 0 : -up); g.fillStyle = wtop; g.fillRect(X0, ty0, S, th2);
      g.fillStyle = shade(wtop, Math.round((rnd(x, y, 380) - 0.5) * 0.1 * 25) / 25); g.fillRect(X0, ty0, S, S);
      g.fillStyle = 'rgba(0,0,0,.13)'; g.fillRect(X0, ty0 + S * 0.5, S, lw1); g.fillRect(X0 + (y % 2 ? S * 0.5 : 0), ty0, lw1, S * 0.5); g.fillRect(X0 + (y % 2 ? 0 : S * 0.5), ty0 + S * 0.5, lw1, S * 0.5);
      if (gp) { g.globalCompositeOperation = 'overlay'; g.globalAlpha = 0.3; g.fillStyle = gp; g.fillRect(X0, ty0, S, S + (open ? up : 0)); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; }
      g.fillStyle = 'rgba(255,255,255,.2)'; if (K(x, y - 1) !== 'wall') g.fillRect(X0, ty0, S, lw1 * 1.5); if (K(x - 1, y) !== 'wall') g.fillRect(X0, ty0, lw1 * 1.5, S);
      g.fillStyle = 'rgba(0,0,0,.3)'; if (K(x + 1, y) !== 'wall') g.fillRect(X0 + S - lw1 * 1.5, ty0, lw1 * 1.5, S);
      if (open) { g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(X0, Y0 + S - up - lw1, S, lw1 * 1.5); }
    }
  }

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

  if (m.pois && m.pois.some(function (p) { return p.t === 'shop'; })) for (y = 0; y < h - 1; y++) for (x = 0; x < w - 1; x++) {
    if (K(x, y) === 'water' && K(x + 1, y + 1) === 'water' && K(x + 1, y) === 'water' && K(x, y + 1) === 'water' && K(x - 1, y) !== 'water' && K(x, y - 1) !== 'water' && K(x + 2, y) !== 'water' && K(x, y + 2) !== 'water') put('tp-pond', null, x + 1, y + 1, 4, 0.598, 1, false);
  }
  if (m.pois && m.pois.some(function (p) { return p.t === 'shop'; })) TT.townPropList(m).forEach(function (q) { if (PROP[q.kind]) put(PROP[q.kind], null, q.x + 0.5, q.y + 0.62, 2, 0.78, 1, false); });
  items.sort(function (a, b) { return a.y - b.y; });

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

  var occ = [];
  for (i = 0; i < items.length; i++) {
    var io = items[i]; if (io.front == null) continue;
    var so = io.so; if (!so) continue;
    var ow = io.tiles * 16, oh = ow * io.sp.height / io.sp.width * io.sy, ox3 = io.cx * 16 - ow / 2, oyy = io.cy * 16 - oh * io.oy;
    occ.push({ cv: so.cv, x: ox3, y: oyy, w: ow, h: oh, flip: io.flip, cx: io.cx * 16, front: io.front, bx0: ox3 + ow * so.box[0], by0: oyy + oh * so.box[1], bx1: ox3 + ow * so.box[2], by1: oyy + oh * so.box[3] });
  }

  for (k in tall) { var tq = tall[k], tw3 = tq.tiles * 16, th3 = tw3 * tq.sp.height / tq.sp.width * tq.sy; tall[k] = { base: tq.base, col: tq.col, x: tq.cx * 16 - tw3 / 2, y: tq.cy * 16 - th3 * tq.oy, w: tw3, h: th3, flip: tq.flip, cx: tq.cx * 16 }; }
  cv._w3 = 1; cv._w3occ = occ; cv._w3tall = tall; cv._w3w = w;
  return cv;
};

DS.w3TallAt = function (cv, tx, ty) {
  var t = cv && cv._w3tall && cv._w3tall[ty * cv._w3w + tx]; if (!t) return null;
  if (t.cv === undefined) { var so = solid(t.base, t.col); t.cv = so ? so.cv : null; }
  return t.cv ? t : null;
};

if (typeof document !== 'undefined') setTimeout(function () { try { if (DS.blOn && DS.blOn() && DS.blWhen) DS.blWhen((DS.BLN || []).filter(function (n) { return /^(tx|sp)_/.test(n); }).map(function (n) { return n.replace(/_/g, '-'); }), null); } catch (e) {} }, 400);
})();

;document.getElementById('firstLight').parts++;
