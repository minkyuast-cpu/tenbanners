
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';

function vnoise(x, y, sc, s) {
  var gx = x / sc, gy = y / sc, x0 = Math.floor(gx), y0 = Math.floor(gy), fx = gx - x0, fy = gy - y0, H = DS.hash2;
  fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
  var a = H(x0, y0, s), b = H(x0 + 1, y0, s), c = H(x0, y0 + 1, s), d = H(x0 + 1, y0 + 1, s);
  return (a * (1 - fx) + b * fx) * (1 - fy) + (c * (1 - fx) + d * fx) * fy;
}
function grid(w, h, ch) { var g = []; for (var y = 0; y < h; y++) { g.push([]); for (var x = 0; x < w; x++) g[y].push(ch); } return g; }
function rowsOf(g) { return g.map(function (r) { return r.join(''); }); }
var BLOCK = { M: 1, w: 1, '#': 1, H: 1, p: 1, F: 1, v: 1, L: 0 };




DS.ZONES = {

  haemil: { name: '전민동', town: true, theme: 'grass', gear: [1, 10], special: true, exits: [{ side: 'N', to: 'dawn' }],
    npcs: ['갑천 둔치 방앗간이 거꾸로 매달렸다네. 가서 밧줄 좀 잡아 주게.', '대화공단에 망치 소리가 나면 아침이에요. 오늘은 대장장이가 늦잠을 잤네.', '엑스포코아 잡화점에 약초 두고 왔어요. 싸우기 전에 챙겨 가세요.'] },
  dawn: { name: '갑천 둔치', theme: 'grass', w: 64, h: 68, seed: 11, L: [1, 9], mobs: ['slime', 'goblin', 'gobArcher', 'wolf'],
    exits: [{ side: 'S', at: 0.5, to: 'haemil' }, { side: 'E', at: 0.35, to: 'windy' }],
    gates: [{ ids: [1], fx: 0.5, fy: 0.5, icon: 'village' }, { ids: [2], fx: 0.2, fy: 0.22, icon: 'fort' }],
    terr: { forest: 0.6, hill: 0.7, water: 0.76, mount: 0.8 } },
  windy: { name: '엑스포공원', theme: 'meadow', w: 68, h: 64, seed: 23, L: [6, 14], mobs: ['goblin', 'wolf', 'gobArcher', 'orc', 'harpy'],
    exits: [{ side: 'W', at: 0.4, to: 'dawn' }, { side: 'N', at: 0.6, to: 'stone' }],
    gates: [{ ids: [3], fx: 0.3, fy: 0.74, icon: 'volcano' }, { ids: [4], fx: 0.72, fy: 0.42, icon: 'camp' }],
    terr: { forest: 0.66, hill: 0.72, water: 0.8, mount: 0.84 } },
  stone: { name: '계족산', theme: 'highland', w: 72, h: 68, seed: 37, L: [13, 26], mobs: ['orc', 'harpy', 'skeleton', 'darkMage', 'golem'],
    exits: [{ side: 'S', at: 0.6, to: 'windy' }, { side: 'E', at: 0.45, to: 'coast' }],
    gates: [{ ids: [5], fx: 0.52, fy: 0.62, icon: 'camp' }, { ids: [6], fx: 0.25, fy: 0.2, icon: 'village' }, { ids: [7], fx: 0.8, fy: 0.2, icon: 'temple' }, { dungeon: true, fx: 0.82, fy: 0.8, icon: 'cave' }],
    terr: { forest: 0.68, hill: 0.6, water: 0.84, mount: 0.76 } },
  coast: { name: '대청호', theme: 'coast', w: 72, h: 68, seed: 53, L: [25, 36], mobs: ['lizard', 'harpy', 'skelArcher', 'soldier', 'archer'],
    exits: [{ side: 'W', at: 0.45, to: 'stone' }, { side: 'S', at: 0.35, to: 'isle' }, { side: 'E', at: 0.5, to: 'desert' }],
    gates: [{ ids: [8], fx: 0.36, fy: 0.72, icon: 'port' }, { ids: [10], fx: 0.6, fy: 0.2, icon: 'lake' }],
    terr: { forest: 0.7, hill: 0.74, water: 0.66, mount: 0.86 } },
  isle: { name: '가래울 섬', theme: 'isle', w: 64, h: 64, seed: 61, L: [29, 42], mobs: ['lizard', 'golem', 'harpy', 'archer', 'soldier'],
    exits: [{ side: 'N', at: 0.35, to: 'coast' }],
    gates: [{ ids: [9], fx: 0.42, fy: 0.26, icon: 'statue' }], border: 'w',
    terr: { forest: 0.62, hill: 0.7, water: 0.74, mount: 0.84 } },
  desert: { name: '미호동 모래톱', theme: 'desert', base: 'd', w: 72, h: 64, seed: 71, L: [36, 47], mobs: ['scorpion', 'mummy', 'skeleton', 'skelArcher', 'darkMage'],
    exits: [{ side: 'W', at: 0.5, to: 'coast' }, { side: 'E', at: 0.4, to: 'mire' }],
    gates: [{ ids: [11], fx: 0.3, fy: 0.3, icon: 'oasis' }, { ids: [12, 13], fx: 0.62, fy: 0.68, icon: 'pyramid' }],
    terr: { forest: 0.9, hill: 0.62, water: 0.9, mount: 0.8 } },
  mire: { name: '저쪽 전민동', theme: 'styx', w: 72, h: 68, seed: 83, L: [45, 58], mobs: ['ghost', 'skeleton', 'darkPriest', 'gargoyle', 'darkKnight'],
    exits: [{ side: 'W', at: 0.4, to: 'desert' }, { side: 'N', at: 0.5, to: 'spire' }],
    gates: [{ ids: [14, 15], fx: 0.3, fy: 0.72, icon: 'ruin' }, { ids: [16], fx: 0.68, fy: 0.55, icon: 'camp' }, { ids: [17], fx: 0.78, fy: 0.2, icon: 'fort' }],
    terr: { forest: 0.66, hill: 0.74, water: 0.7, mount: 0.84 }, rough: 's' },
  spire: { name: '대전역 시계탑', theme: 'nether', w: 64, h: 64, seed: 97, L: [56, 70], mobs: ['demon', 'gargoyle', 'darkKnight', 'darkMage', 'ghost'],
    exits: [{ side: 'S', at: 0.5, to: 'mire' }, { side: 'N', at: 0.5, to: 'ash', tier: 8 }],
    gates: [{ ids: [18, 19, 20], fx: 0.5, fy: 0.42, icon: 'tower' }],
    terr: { forest: 0.74, hill: 0.66, water: 0.86, mount: 0.74 } },
  ash: { name: '꺼진 세계들', theme: 'blood', w: 80, h: 72, seed: 109, L: [70, 81], mobs: ['demon', 'imp', 'iceGolem', 'salamander', 'darkKnight', 'darkPriest'],
    exits: [{ side: 'S', at: 0.5, to: 'spire' }, { side: 'N', at: 0.5, to: 'end', tier: 9 }],
    gates: [{ ids: [21], fx: 0.15, fy: 0.72, icon: 'icecastle' }, { ids: [22], fx: 0.85, fy: 0.74, icon: 'volcano' }, { ids: [23], fx: 0.3, fy: 0.45, icon: 'ruin' },
            { ids: [24], fx: 0.7, fy: 0.45, icon: 'fort' }, { ids: [25], fx: 0.2, fy: 0.2, icon: 'castle' }, { ids: [26], fx: 0.82, fy: 0.2, icon: 'cave' }],
    terr: { forest: 0.76, hill: 0.68, water: 0.99, mount: 0.78 }, liquid: 'L', lava: 0.8 },
  end: { name: '한빛탑 가는 길', theme: 'lava', w: 76, h: 68, seed: 131, L: [82, 100], mobs: ['demon', 'gargoyle', 'ghost', 'darkMage', 'salamander', 'iceGolem'],
    exits: [{ side: 'S', at: 0.5, to: 'ash' }, { side: 'W', at: 0.5, to: 'beyond', tier: 10 }],
    gates: [{ ids: [27], fx: 0.2, fy: 0.7, icon: 'obelisk' }, { ids: [28], fx: 0.8, fy: 0.7, icon: 'icecastle' }, { ids: [29], fx: 0.2, fy: 0.35, icon: 'volcano' }, { ids: [30], fx: 0.8, fy: 0.36, icon: 'fort' }, { ids: [31], fx: 0.5, fy: 0.46, icon: 'castle' }, { ids: [32], fx: 0.5, fy: 0.2, icon: 'portal' }],
    terr: { forest: 0.8, hill: 0.66, water: 0.99, mount: 0.76 }, liquid: 'L', lava: 0.76 },

  beyond: { name: '식장산 눈길', theme: 'snow', w: 80, h: 72, seed: 151, L: [98, 106], more: 1, mobs: ['frostWisp', 'iceThorn', 'banshee', 'shade', 'darkKnight', 'gargoyle', 'iceGolem', 'ashGiant'],
    exits: [{ side: 'E', at: 0.5, to: 'end' }, { side: 'W', at: 0.4, to: 'starfall', tier: 11 }], gates: [],
    terr: { forest: 0.74, hill: 0.64, water: 0.82, mount: 0.74 } },
  starfall: { name: '십만대산', theme: 'moon', w: 80, h: 72, seed: 167, L: [106, 116], more: 1, mobs: ['shade', 'cultist', 'spireEye', 'demon', 'hellhound', 'darkKnight', 'golem', 'ashGiant'],
    exits: [{ side: 'E', at: 0.4, to: 'beyond' }], gates: [],
    terr: { forest: 0.86, hill: 0.6, water: 0.95, mount: 0.72 } }
};

DS.ZONE_POS = { haemil: [0, 5], dawn: [0, 4], windy: [1, 4], stone: [1, 3], coast: [2, 3], isle: [2, 4],
                desert: [3, 3], mire: [4, 3], spire: [4, 2], ash: [4, 1], end: [4, 0], beyond: [3, 0], starfall: [2, 0] };
var OPP = { N: 'S', S: 'N', E: 'W', W: 'E' };

var zcache = {};
DS.FIELD_DEN = 80;      // 2.13.0: 들판에서 몇 칸에 한 무리를 두는가 (예전 105 — 들판도 가로세로 두 배)



DS.PACK = { per: 0.2, base: 3, cap: 3, exp: 0.9, gold: 0.9, drop: 0.9 };      // 2.2.7: per 0.15 → 0.2 · cap 2.4 → 3 (들판이 진짜 싸움이게 — tune.js DS.FIELD_EN)
DS.packK = function (n) { var P = DS.PACK; return Math.max(1, Math.min(P.cap, 1 + P.per * ((+n || 0) - P.base))); };
DS.packOf = function (g, n) {
  var P = DS.PACK, len = g.list.length, m = len ? Math.max(len, Math.round(len * DS.packK(n))) : 0, list = [];
  for (var i = 0; i < m; i++) list.push(g.list[i % len]);
  var o = { id: g.id, x: g.x, y: g.y, L: g.L, list: list };
  if (g.lair) o.lair = g.lair; if (g.respawn) o.respawn = g.respawn; if (g.Lx) o.Lx = g.Lx;      // 2.14.0: 소굴 · 다시 모이는 무리의 레벨 상한 (play.js)
  if (m > len) { var f = m / len; o.ek = Math.pow(f, -P.exp); o.gk = Math.pow(f, -P.gold); o.dk = Math.pow(f, -P.drop); }
  return o;
};
DS.buildZone = function (id) {
  if (zcache[id]) return zcache[id];
  var Z = DS.ZONES[id], z = Z.town ? buildTown(id, Z) : buildField(id, Z);
  z.id = id; z.name = Z.name; z.theme = Z.theme; z.town = !!Z.town; z.def = Z;
  zcache[id] = z;
  return z;
};
DS.zoneBase = DS.buildZone;      // 지도만 짓는 본디 것: 길손 · 위인 손님이 감싸기 전 (구경 watch.js 가 남의 지역을 그릴 때 쓴다. 내 마을에 손님을 부르지 않는다)
function edgePos(side, at, w, h) {
  var a = at == null ? 0.5 : at;
  if (side === 'N') return [Math.round(a * (w - 1)), 0, 0, 1];
  if (side === 'S') return [Math.round(a * (w - 1)), h - 1, 0, -1];
  if (side === 'W') return [0, Math.round(a * (h - 1)), 1, 0];
  return [w - 1, Math.round(a * (h - 1)), -1, 0];
}
function buildField(id, Z) {
  var w = Z.w, h = Z.h, s = Z.seed, base = Z.base || '.', g = grid(w, h, base), T = Z.terr, x, y, rnd = DS.rng(s * 977 + 5);
  for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
    var a = vnoise(x, y, 5, s), b = vnoise(x, y, 7, s + 9), c = vnoise(x, y, 4, s + 17), d = vnoise(x, y, 6, s + 29), ch = base;
    if (b > T.water) ch = Z.liquid || 'w';
    else if (Z.lava && d > Z.lava) ch = 'L';
    else if (a > T.mount) ch = 'M';
    else if (a > T.hill) ch = 'h';
    else if (c > T.forest) ch = Z.rough && d > 0.5 ? Z.rough : 'f';
    if (x < 2 || y < 2 || x >= w - 2 || y >= h - 2) ch = Z.border || 'M';
    g[y][x] = ch;
  }
  var pois = [], hub = [Math.round(w / 2), Math.round(h / 2)];
  function road(x, y) { if (x < 0 || y < 0 || x >= w || y >= h) return; g[y][x] = g[y][x] === 'w' ? '=' : (g[y][x] === '=' ? '=' : 'r'); }
  function carve(x0, y0, x1, y1) {
    var x = x0, y = y0, ax = rnd() < 0.5 ? 0 : 1, n = 0;
    road(x, y);
    while ((x !== x1 || y !== y1) && n++ < 400) {
      if (x === x1) ax = 1; else if (y === y1) ax = 0; else if (rnd() < 0.22) ax = 1 - ax;
      if (ax === 0) x += x1 > x ? 1 : -1; else y += y1 > y ? 1 : -1;
      road(x, y);
    }
  }
  Z.exits.forEach(function (e) {
    var p = edgePos(e.side, e.at, w, h), px = p[0], py = p[1], dx = p[2], dy = p[3], tiles = [];
    for (var k = -1; k <= 1; k++) for (var n = 0; n < 3; n++) {
      var tx = px + (dx ? dx * n : k), ty = py + (dy ? dy * n : k);
      if (tx >= 0 && ty >= 0 && tx < w && ty < h) { g[ty][tx] = 'r'; if (n === 0) tiles.push([tx, ty]); }
    }
    var ex = { t: 'exit', to: e.to, side: e.side, x: px, y: py, tiles: tiles, tier: e.tier || 0, inx: px + dx * 3, iny: py + dy * 3 };
    pois.push(ex);
    carve(ex.inx, ex.iny, hub[0], hub[1]);
  });
  (Z.gates || []).forEach(function (G) {
    var gx = Math.max(4, Math.min(w - 5, Math.round(G.fx * (w - 1)))), gy = Math.max(6, Math.min(h - 5, Math.round(G.fy * (h - 1))));
    pois.push({ t: G.dungeon ? 'dungeon' : 'gate', ids: G.ids || [], icon: G.icon, x: gx, y: gy });
    carve(gx, gy + 1, hub[0], hub[1]);
  });

  pois.forEach(function (p) {
    if (p.t !== 'gate' && p.t !== 'dungeon') return;
    for (var yy = p.y - 3; yy <= p.y + 1; yy++) for (var xx = p.x - 2; xx <= p.x + 2; xx++) {
      if (xx < 1 || yy < 1 || xx >= w - 1 || yy >= h - 1) continue;
      var edge = xx === p.x - 2 || xx === p.x + 2 || yy === p.y - 3 || yy === p.y + 1 || yy === p.y;
      if (edge) { if (BLOCK[g[yy][xx]] || g[yy][xx] === 'L') g[yy][xx] = base; }
      else g[yy][xx] = 'H';
    }
    g[p.y][p.x] = 'r'; g[p.y + 1][p.x] = 'r';
  });

  var land = {}, lq = [[pois[0].inx, pois[0].iny]]; land[pois[0].inx + ',' + pois[0].iny] = 1;
  while (lq.length) {
    var lc = lq.pop();
    [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (dd) {
      var lx = lc[0] + dd[0], ly = lc[1] + dd[1], lk = lx + ',' + ly;
      if (lx < 0 || ly < 0 || lx >= w || ly >= h || land[lk] || BLOCK[g[ly][lx]]) return;
      land[lk] = 1; lq.push([lx, ly]);
    });
  }

  var gateL = {}; DS.SCENARIOS.forEach(function (sc) { gateL[sc.id] = sc.L; });
  var entry = pois[0], spawns = [], far = 1, tries = 0, want = Math.round(w * h / DS.FIELD_DEN);      // 2.13.0: 105 → 80 칸에 한 무리 (들판이 넓어지고 더 붐빈다)
  pois.forEach(function (p) { far = Math.max(far, Math.abs(p.x - entry.x) + Math.abs(p.y - entry.y)); });
  if (Z.exits.length < 2) far = Math.max(far, Math.round(0.8 * Math.max(entry.x, w - 1 - entry.x) + 0.8 * Math.max(entry.y, h - 1 - entry.y)));      // 5.3.0: 드나드는 곳이 하나뿐인 땅(십만대산 · 마을 길이 없어진 추동 나루)은 가장 먼 구석까지를 잰다 (가까운 입구 하나만 재면 모든 무리가 최고 레벨 · 한두 종류가 된다)
  while (spawns.length < want && tries++ < 24000) {
    x = 3 + Math.floor(rnd() * (w - 6)); y = 3 + Math.floor(rnd() * (h - 6));
    if (BLOCK[g[y][x]] || g[y][x] === 'L' || g[y][x] === 'r' || g[y][x] === '=' || !land[x + ',' + y]) continue;
    var ok = true;
    pois.forEach(function (p) { var dd = Math.abs(p.x - x) + Math.abs(p.y - y); if (dd < (p.t === 'exit' ? 12 : 9)) ok = false; });
    spawns.forEach(function (o) { if (Math.abs(o.x - x) + Math.abs(o.y - y) < 7) ok = false; });
    if (!ok) continue;
    var dE = Math.abs(x - entry.x) + Math.abs(y - entry.y), f = Math.max(0, Math.min(1, dE / far) - 0.18) / 0.82, L = Math.round(Z.L[0] + (Z.L[1] - Z.L[0]) * f), n = 2 + Math.floor(rnd() * (Z.L[0] < 12 ? 2 : 3)) + (Z.more || 0), list = [];      // 2.13.0: 무리가 조금 더 크다 (첫 들판 2~3 · 그 뒤 2~4)
    var ng = null, nd = 1e9; pois.forEach(function (p) { if (p.t !== 'gate') return; var dd = Math.abs(p.x - x) + Math.abs(p.y - y); if (dd < nd) { nd = dd; ng = p; } });      // 2.13.0: 입구 둘레(20칸 안)만 그 시나리오의 레벨 — 넓어진 들판의 먼 곳은 거리대로
    if (ng && nd < 20) { var gl = gateL[ng.ids[Math.floor(rnd() * ng.ids.length)]]; L = Math.round(gl - 2 + rnd() * 3.4); f = Math.max(0, Math.min(1, (L - Z.L[0]) / Math.max(1, Z.L[1] - Z.L[0]))); }
    if (dE < 14) L = Math.min(L, Z.L[0] + 2);
    L = Math.max(Z.L[0], Math.min(Z.L[1], L));
    for (var k = 0; k < n; k++) list.push(Z.mobs[Math.max(0, Math.min(Z.mobs.length - 1, Math.round(f * (Z.mobs.length - 1) + (rnd() * 2.4 - 1.2))))]);
    spawns.push({ id: 'g' + spawns.length, x: x, y: y, L: L, list: list });
  }
  if (DS.fieldDress) DS.fieldDress(id, Z, { w: w, h: h, g: g, land: land, pois: pois, spawns: spawns, block: BLOCK });      // 2.14.0: 들판 볼거리 · 소굴 · 필드 보스의 터 · 마을 출구 곁 레벨 (play.js — 무리 자리와 종류는 그대로)
  if (id === 'starfall') DS.tenPeaks.carve(g, spawns, pois);
  return { w: w, h: h, rows: rowsOf(g), pois: pois, spawns: spawns, seed: s };
}


var SHOPS = [['forge', 2, 3], ['arena', 6, 3], ['item', 12, 3], ['shrine', 15, 3], ['merc', 2, 9], ['church', 12, 9], ['hall', 6, 9], ['blades', 15, 9]];      // 첫째 민가 자리에 전설의 성소 (sanctum.js: 전 서버에서 가장 값진 장비 다섯 점). 집주인은 그 곁에 선다      // 5.3.0: 셋째 민가 자리에 전설의 전당 (PvP 의 집)      // 넷째 민가 자리에 근린공원 (같은 3×2칸 · 같은 문 칸 — 길과 마을 사람 자리, 가운데 깃대는 그대로)
DS.SHOP_NAME = { forge: '대화공단', weapon: '대화공단', armor: '대화공단', item: '엑스포코아', merc: '영웅관', church: '성당', house: '민가', blades: '근린공원', arena: '중앙광장', hall: '전설의 전당', shrine: '전설의 성소' };      // weapon·armor: 옛 이름으로 부르는 곳(시험 도구 등)도 대장간으로
DS.SHOP_USE = { arena: '연무장', forge: '대장간', item: '잡화점', blades: '칼 뽑기', shrine: '가장 값진 장비' };
function buildTown(id, Z) {
  var w = 19, h = 17, g = grid(w, h, Z.theme === 'coast' ? 'd' : '.'), x, y, pois = [], rnd = DS.rng(id.length * 131 + 7);
  for (y = 0; y < h; y++) for (x = 0; x < w; x++) if (x === 0 || y === 0 || x === w - 1 || y === h - 1) g[y][x] = 'F';
  for (y = 1; y < h - 1; y++) { g[y][9] = 'r'; }
  for (x = 1; x < w - 1; x++) { g[6][x] = 'r'; g[12][x] = 'r'; }
  SHOPS.forEach(function (S) {
    var bx = S[1], by = S[2];
    for (var yy = by; yy < by + 2; yy++) for (var xx = bx; xx < bx + 3; xx++) g[yy][xx] = 'H';
    g[by + 2][bx + 1] = 'r';
    pois.push({ t: 'shop', kind: S[0], x: bx + 1, y: by + 2, bx: bx, by: by });
  });
  [[5, 14], [13, 14], [3, 7], [16, 13], [11, 2]].forEach(function (p) { g[p[1]][p[0]] = 'f'; });
  g[14][15] = 'w'; g[14][16] = 'w'; g[15][15] = 'w'; g[15][16] = 'w';
  Z.exits.forEach(function (e) {
    var p = e.side === 'N' ? [9, 0, 0, 1] : e.side === 'S' ? [9, h - 1, 0, -1] : e.side === 'E' ? [w - 1, 6, -1, 0] : [0, 6, 1, 0], tiles = [];
    for (var k = -1; k <= 1; k++) { var tx = p[0] + (p[2] ? 0 : k), ty = p[1] + (p[3] ? 0 : k); g[ty][tx] = 'r'; tiles.push([tx, ty]); if (p[2]) g[ty][tx + p[2]] = 'r'; else g[ty + p[3]][tx] = 'r'; }
    pois.push({ t: 'exit', to: e.to, side: e.side, x: p[0], y: p[1], tiles: tiles, tier: 0, inx: p[0] + p[2] * 2, iny: p[1] + p[3] * 2 });
  });
  var spots = [[8, 8], [11, 13], [4, 13], [14, 7]];
  (Z.npcs || []).forEach(function (t, i) { pois.push({ t: 'npc', x: spots[i][0], y: spots[i][1], text: t, look: i }); });
  pois.push({ t: 'npc', kind: 'house', x: 17, y: 5, text: '밤마다 북쪽 하늘이 어스름해요. 조심해서 다니세요.', look: 2 });      // 민가에 살던 집주인 (하던 말은 그대로)
  if (DS.poleInfo && '.d'.indexOf(g[9][10]) >= 0) pois.push({ t: 'npc', kind: 'pole', x: 10, y: 9, look: 0, sprite: 'pole', text: '', label: DS.poleInfo(DS.G && DS.G.save).name, lx: 10, ly: 6.8 });      // 2.6.0: 마을 한가운데의 깃대 — 마을 사람처럼 한 칸을 막고 곁에서 누르면 열린다 (stage.js DS.poleOpen · 20번 전에는 「낡은 깃발」)
  return { w: w, h: h, rows: rowsOf(g), pois: pois, spawns: [], seed: 3 };
}

DS.zoneEntry = function (z, from) {
  var e = z.pois.filter(function (p) { return p.t === 'exit' && p.to === from; })[0] || z.pois.filter(function (p) { return p.t === 'exit'; })[0];
  return { x: e.inx, y: e.iny };
};

DS.routeExit = function (from, to) {
  if (from === to) return null;
  var q = [[from, null]], seen = {}; seen[from] = 1;
  while (q.length) {
    var c = q.shift();
    var ex = DS.ZONES[c[0]].exits;
    for (var i = 0; i < ex.length; i++) {
      var n = ex[i].to, first = c[1] || n;
      if (n === to) return first;
      if (!seen[n]) { seen[n] = 1; q.push([n, first]); }
    }
  }
  return null;
};




function Line(w, c, t) { this.w = w; if (c) this.c = c; this.t = t; }
Object.defineProperty(Line.prototype, 'toString', { value: function () {
  var nm = (DS.G && DS.G.save && DS.G.save.name) || '맹주';
  return ((this.w ? this.w + ': ' : '') + this.t).replace(/\{hero\}/g, nm);
} });

DS.CAST_NAME = { inf: '킹기태', cav: '썽기원', fly: '김썬규', mar: '쥬신형', pike: '앗민', arc: '이앙기', cle: '황대웅', mon: '짱규창', mag: '이밍규', sha: '킹태곤' };
var WHO = { memo: ['전장 메모'], hero: ['{hero}', 'hero'], herald: ['김철수', 'herald'], far: ['김철수'], dawn: ['김철수', 'elder_mundong'], flag: ['가문의 목소리'], chat: ['선대 단톡방'] };      // chat: 떠난 옛 가주들의 훈수 (2.4.0)

DS.bossEp = function (k) { var i = DS.SCENARIOS.findIndex(function (s) { return s.boss === k; }); return i < 0 ? 0 : DS.SCENARIOS[i].id; };      // 그 보스와 싸우는 화 (없으면 0)
DS.lordSpr = function (bound) { return DS.SPR.b_lord_free ? bound ? 'b_lord' : 'b_lord_free' : 'warlord_mundong'; };      // 김철수의 그림 이름 (새 보스 그림이 있으면 그것, 없으면 서막의 그림)
DS.CAST_OLD = { inf: '바우', cav: '우레', fly: '제비', mar: '너울', pike: '서슬', arc: '솔개', cle: '달래', mon: ['등불', '정규창'], mag: '슬기', sha: '그믐' };      // 정규창: 6.0.3 에 짱규창으로
DS.castRename = function (s) {      // 이야기의 그 사람(열쇠 cast 가 있는 사람)만. 같은 이름을 가진 다른 사람은 건드리지 않는다
  var P = s && s.lin && s.lin.P, n = 0;
  function fix(o) { var k = o && o.cast; if (k && DS.CAST_NAME[k] && [].concat(DS.CAST_OLD[k]).indexOf(o.n) >= 0) { o.n = DS.CAST_NAME[k]; n++; } }
  if (P) Object.keys(P).forEach(function (k) { fix(P[k]); });
  if (s && Array.isArray(s.mercs)) s.mercs.forEach(fix);
  return n;
};

DS.say = function (who, t) {
  var p = WHO[who];
  if (!p && DS.CAST_NAME[who]) p = [DS.CLASSES[who].name + ' ' + DS.CAST_NAME[who], who];
  if (!p && DS.BOSSES[who]) p = [DS.BOSSES[who].name, who];
  p = p || [who];
  return new Line(p[0], p[1], t);
};
var say = DS.say;



function T(id, name, zone, boss, L, layout, theme, mobs, reward, intro, outro) {
  return { id: id, name: name, zone: zone, boss: boss, L: L, layout: layout, theme: theme, mobs: mobs, reward: reward || {}, intro: intro, outro: outro,
           tier: id >= 27 ? 9 : id >= 21 ? 8 : 0, diff: (DS.TUNE && DS.TUNE[id]) || 1 };
}
DS.SCENARIOS = [
  T(1, '무너진 방앗간', 'dawn', 'grok', 2, 'village', 'grass', ['goblin', 'gobArcher'], { items: { herb: 3 } }, null, null),
  T(2, '늑대골 초소', 'dawn', 'shewolf', 5, 'fort', 'highland', ['wolf', 'goblin', 'gobArcher'], { join: 'cle' }, null, null),
  T(3, '엑스포공원 놀이터', 'windy', 'bargan', 8, 'volcano', 'volcano', ['salamander', 'goblin', 'orc'], { join: 'arc' }, null, null),
  T(4, '엑스포다리', 'windy', 'heron', 11, 'shore', 'grass', ['wolf', 'orc', 'harpy'], { join: 'cav' }, null, null),
  T(5, '울림 바위', 'stone', 'tormak', 15, 'field', 'highland', ['orc', 'harpy', 'gobArcher'], { join: 'mag', alt: 'inf' }, null, null),
  T(6, '감나무 산마을', 'stone', 'pippin', 19, 'village', 'grass', ['goblin', 'gobArcher', 'darkMage'], { join: 'mon' }, null, null),
  T(7, '계족산 사당', 'stone', 'twinsnake', 23, 'hall', 'ruins', ['skeleton', 'lizard', 'darkMage'], { join: 'pike' }, null, null),
  T(8, '대청호 부두', 'coast', 'volko', 27, 'shore', 'coast', ['lizard', 'soldier', 'archer'], { items: { endo: 2 } }, null, null),
  T(9, '가래울 섬', 'isle', 'warden', 31, 'field', 'coast', ['golem', 'lizard', 'harpy'], { join: 'mar' }, null, null),
  T(10, '달못', 'coast', 'nuri', 35, 'lake', 'lake', ['lizard', 'harpy', 'skelArcher'], { gear: 'sword.oath' }, null, null),
  T(11, '미호동 마른샘', 'desert', 'shara', 39, 'oasis', 'desert', ['scorpion', 'mummy', 'skelArcher'], { join: 'fly' }, null, null),
  T(12, '대청댐 돌문', 'desert', 'tombbeast', 42, 'desert', 'desert', ['scorpion', 'mummy', 'skelArcher'], { items: { herb: 5 } }, null, null),
  T(13, '모래톱 왕릉', 'desert', 'king', 45, 'hall', 'tomb', ['mummy', 'skeleton', 'darkMage'], { join: 'sha' }, null, null),
  T(14, '근린공원 벤치', 'mire', 'mire', 49, 'swamp', 'styx', ['ghost', 'skeleton', 'darkPriest'], { items: { mana: 3 } }, null, null),
  T(15, '거꾸로 선 한빛탑', 'mire', 'orbel', 52, 'hall', 'styx', ['darkMage', 'gargoyle', 'darkPriest'], {}, null, null),
  T(16, '갑천 갈대밭', 'mire', 'hagen', 55, 'field', 'war', ['darkKnight', 'archer', 'soldier'], {}, null, null),
  T(17, '원촌교 망루', 'mire', null, 58, 'deck', 'sky', ['harpy', 'gargoyle', 'imp'], { items: { endo: 2, mana: 3 } }, null, null),
  T(18, '소제동 뒷문', 'spire', 'gatekeeper', 61, 'fort', 'nether', ['demon', 'darkMage', 'gargoyle'], {}, null, null),
  T(19, '대전역 대합실', 'spire', 'basil', 64, 'hall', 'nether', ['demon', 'lizard', 'darkPriest'], {}, null, null),
  T(20, '시계탑 꼭대기', 'spire', 'belmar', 68, 'hall', 'palace', ['demon', 'darkKnight', 'imp'], { crest: true }, null, null),
  T(21, '유성온천 얼음숲', 'ash', 'ilva', 72, 'ice', 'snow', ['iceGolem', 'imp', 'darkPriest'], {}, null, null),
  T(22, '원동 불가마', 'ash', 'kardan', 74, 'volcano', 'lava', ['salamander', 'demon', 'darkMage'], {}, null, null),
  T(23, '중앙시장 골목', 'ash', 'swarm', 76, 'swamp', 'rot', ['imp', 'demon', 'gargoyle'], {}, null, null),
  T(24, '으능정이 하늘길', 'ash', 'roen', 77, 'fort', 'canyon', ['darkKnight', 'demon', 'archer'], {}, null, null),
  T(25, '장태산 병실', 'ash', 'morga', 79, 'hall', 'plague', ['skeleton', 'ghost', 'darkPriest', 'demon'], {}, null, null),
  T(26, '목척교 모래밭', 'ash', 'bonewyrm', 80, 'desert', 'desert', ['scorpion', 'mummy', 'skelArcher', 'ghost'], { gear: 'lance.wyrm' }, null, null),
  T(27, '테미고개 표석', 'end', 'apostle', 84, 'volcano', 'blood', ['demon', 'salamander', 'darkPriest'], {}, null, null),
  T(28, '보문산 얼음 바다', 'end', 'glacia', 89, 'ice', 'snow', ['iceGolem', 'ghost', 'darkMage'], {}, null, null),
  T(29, '보문산 불마루', 'end', 'ignar', 94, 'volcano', 'lava', ['salamander', 'demon', 'gargoyle'], {}, null, null),
  T(30, '갑천 수문', 'end', 'sluice', 96, 'sluice', 'grass', ['iceGolem', 'lizard', 'darkKnight', 'ghost'], {}, null, null),
  T(31, '한빛탑 전망대', 'end', 'chime', 98, 'gallery', 'sky', ['gargoyle', 'darkMage', 'harpy', 'ghost'], {}, null, null),
  T(32, '어스름의 문', 'end', 'herald', 99, 'gate', 'nether', ['demon', 'gargoyle', 'ghost', 'darkMage'], {}, null, null)
];

DS.OLD_PLACE = { '끓는 고개': 3, '추동 나루': 9, '물밑 왕릉': 13, '유성온천 서리궁': 21, '보문산 얼음성': 28, '물속 전민동': 'mire', '아무도 안 온 전민동': 'mire', '대전천 거울길': 'ash' };
DS.scn = function (id) { return DS.SCENARIOS[id - 1]; };
DS.nextScn = function (save) { for (var i = 0; i < DS.SCENARIOS.length; i++) if (!save.cleared[DS.SCENARIOS[i].id]) return DS.SCENARIOS[i]; return null; };

(function (s) {
  var base = s.outro;
  s.outroAlt = null;      // 글은 story2.js 가 준다 (story.js setScn 이 같은 셈으로 다시 건다)
  Object.defineProperty(s, 'outro', { enumerable: true, configurable: true, get: function () {
    var sv = DS.G && DS.G.save, h = sv && sv.chars && sv.chars[sv.hero], C = h && DS.CLASSES[h.cls], J = DS.CLASSES[s.reward.join];
    return C && J && s.reward.alt && (h.cls === s.reward.join || (C.master && C.fam === J.fam)) ? s.outroAlt : base;
  } });
})(DS.SCENARIOS[4]);








DS.PIT = { L0: 41, dL: 2, cap: 100, capL: 110, k0: 2.2, dk: 0.015, pow: 1.05, over0: 0.03, over: 0.03, xp: 0.04, xpK: 2.2, gold: [500, 85], boss5: { hp: 1.3, atk: 1.1 }, boss10: { hp: 1.6, atk: 1.2 }, ticketEvery: 25, max: 99999 };      // k0 · dk: 층의 기본 세기 (봇이 닿은 진짜 부대로 재어 권장이 적 레벨 가까이 오게 — 열 가문 · 가문원이 함께 싸우는 2.2 부대 기준)
var PIT_MOBS = [['skeleton', 'golem', 'darkMage'], ['ghost', 'darkKnight', 'darkPriest'], ['demon', 'gargoyle', 'imp'], ['lizard', 'golem', 'skelArcher'], ['mummy', 'scorpion', 'darkMage'], ['iceGolem', 'salamander', 'demon']];
var PIT_LAY = ['hall', 'fort', 'gate', 'hall'], PIT_TH = ['ruins', 'nether', 'blood'];
DS.pitFloor = function (f) { f = Math.round(+f || 1); return Math.max(1, Math.min(DS.PIT.max, isFinite(f) ? f : 1)); };
DS.pitL = function (f) { var P = DS.PIT; f = DS.pitFloor(f); return Math.min(P.capL || P.cap, P.L0 + P.dL * f); };      // 적 레벨 (5.3.0: 100 을 넘어 11단까지)
DS.pitOver = function (f) { var P = DS.PIT; f = DS.pitFloor(f); return Math.max(0, f - Math.ceil((P.cap - P.L0) / P.dL)); };      // 레벨 100 을 넘어선 층 수
DS.pitK = function (f) { var P = DS.PIT; f = DS.pitFloor(f); var capF = Math.ceil((P.cap - P.L0) / P.dL); return (1 + (P.dk / P.k0) * Math.min(f, capF)) * Math.pow(P.pow || 1, DS.pitOver(f)); };      // 힘 배율 (층마다 조금씩 · 100 넘은 층은 곱으로)

DS.pitOldToNew = function (f) {
  var P = DS.PIT, E = DS.ENEMIES && (DS.ENEMIES.golem || DS.ENEMIES.skeleton); f = DS.pitFloor(f); if (!E || !(f > 0)) return f;
  var st = function (L) { return (E.base.hp + E.grow.hp * (L - 1)) * (E.base.atk + E.grow.atk * (L - 1)); };
  var ko = 1 + P.over0 * DS.pitOver(f), So = st(Math.min(P.cap, P.L0 + P.dL * f)) * ko * ko, g = f;
  while (g > 1) { var kn = DS.pitK(g); if (st(DS.pitL(g)) * kn * kn <= So * 1.0001) break; g--; }
  return g;
};
DS.pitKind = function (f) { f = DS.pitFloor(f); return f % 10 === 0 ? 10 : f % 5 === 0 ? 5 : 0; };      // 0 보통 · 5 수문장 층 · 10 밑바닥 층
DS.pit = function (f) {
  f = DS.pitFloor(f);
  var P = DS.PIT, k = Math.floor((f - 1) / 3), mobs = PIT_MOBS[k % PIT_MOBS.length].slice(), kind = DS.pitKind(f);
  if (f > 18) { var ex = PIT_MOBS[(k + 2) % PIT_MOBS.length].filter(function (m) { return mobs.indexOf(m) < 0; }); if (ex.length) mobs.push(ex[f % ex.length]); }      // 깊을수록 다른 묶음의 하나가 섞인다
  var wall = f <= 10 && DS.LORE && DS.LORE.pit && DS.LORE.pit[f];
  var s = T(100 + f, '바닥 없는 갱도 ' + f + '층', 'stone', 'keeper', DS.pitL(f), PIT_LAY[(f - 1) % PIT_LAY.length], PIT_TH[Math.floor((f - 1) / 3) % PIT_TH.length], mobs, {},
    wall || null, ['갱도지기가 무너졌다. 아래로 가는 길이 드러났다. 바닥은 아직이다.']);
  s.pit = f; s.tier = 5; s.pitKind = kind;
  s.diff = 0.95 * P.k0 * DS.pitK(f);
  var B = kind === 10 ? P.boss10 : kind === 5 ? P.boss5 : null;
  s.bossK = B ? [B.hp, B.atk] : null;      // 갱도지기만 (buildScenario)
  s.xk = 1 + P.xp * DS.pitOver(f);      // 100 넘은 층: 경험치·골드도 조금씩 (곧게)
  return s;
};

DS.SCN_GOLD = { knee: 15, step: 200 };
DS.scnGold = function (s) { if (s.pit) return Math.round(DS.PIT.gold[0] + DS.PIT.gold[1] * s.pit); var K = DS.SCN_GOLD, n = Math.min(s.id, K.knee); return Math.round(150 + 60 * Math.pow(n, 1.55)) + Math.max(0, s.id - K.knee) * K.step; };




var SW = 13, SH0 = 20;
DS.SCN_LONG = { h: 36, posts: 5, postsEarly: 3, chest: { from: 3, gold: 6 } };      // chest (5.40.0 보물 지기): from 번 시나리오부터 궤짝 흉내쟁이 하나, 골드는 그 배

DS.scnH = function (s) { return !s || s.pit || s.boss === 'herald' ? SH0 : Math.max(SH0, Math.round(+DS.SCN_LONG.h || SH0)); };

DS.scnPosts = function (s, H, n) {
  if (H <= SH0) return [13, 9, 7].slice(0, n);
  var lo = H - 8, hi = 9, out = [];
  for (var i = 0; i < n; i++) out.push(Math.round(lo - (lo - hi) * (n > 1 ? i / (n - 1) : 0)));
  return out;
};
function buildMap(s, H) {
  var SH = H || DS.scnH(s), long = SH > SH0;
  var seed = (s.boss === 'herald' ? 30 : s.id) * 37 + 11, rnd = DS.rng(seed), L = s.layout, base = L === 'cave' ? (s.cav && s.cav.base) || '.' : { desert: 'd', oasis: 'd', ice: 'i', moon: '_', hall: '_', deck: 'v', gate: '_', gallery: 'v' }[L] || '.';
  var g = grid(SW, SH, base), x, y;
  function Y(v) { return v <= 4 ? v : v >= 16 ? v + (SH - SH0) : 4 + Math.round((v - 4) * (SH - 8) / 12); }      // 예전 줄 → 지금 줄
  function nz(ch, thr, sc, k, y0, y1) {
    for (var y = (y0 || 0); y <= (y1 == null ? SH - 1 : y1); y++) for (var x = 0; x < SW; x++)
      if (g[y][x] === base && vnoise(x, y, sc, seed + k) > thr) g[y][x] = ch;
  }
  function rect(x0, y0, x1, y1, ch) { for (var y = y0; y <= y1; y++) for (var x = x0; x <= x1; x++) if (x >= 0 && y >= 0 && x < SW && y < SH) g[y][x] = ch; }
  function border(ch) { for (var y = 0; y < SH; y++) { g[y][0] = ch; g[y][SW - 1] = ch; } for (var x = 0; x < SW; x++) g[0][x] = ch; }
  var gateCh = null;      // 방을 나누는 줄의 칸 (없으면 나누지 않는다: 제 벽이 있는 성 · 전당 · 갑판)
  switch (L) {
    case 'field': nz('f', 0.6, 3, 1); nz('h', 0.66, 4, 2); nz('M', 0.8, 3, 3); gateCh = 'M'; break;
    case 'fort':
      nz('f', 0.62, 3, 1, Y(13), SH - 1);
      rect(0, 0, SW - 1, Y(12), '_'); border('#');
      rect(0, Y(12), SW - 1, Y(12), '#'); rect(2, Y(12), 3, Y(12), '_'); rect(9, Y(12), 10, Y(12), '_');
      rect(0, Y(5), SW - 1, Y(5), '#'); rect(5, Y(5), 7, Y(5), '_');
      if (long) { var fm = Y(8.5); rect(0, fm, SW - 1, fm, '#'); rect(1, fm, 2, fm, '_'); rect(10, fm, 11, fm, '_'); }      // 긴 성: 안뜰을 둘로 나누는 벽 하나 더 (양 끝에 문)
      [[3, 8], [9, 8], [3, 10], [9, 10], [6, 9]].forEach(function (p) { var py = Y(p[1]) + (long && p[1] >= 9 ? 2 : long ? -2 : 0); if (g[py][p[0]] === '_') g[py][p[0]] = 'p'; });
      break;
    case 'hall': case 'gate':
      border('#');
      for (y = 4; y < SH - 4; y += 4) for (x = 2; x < SW - 1; x += 4) g[y][x] = 'p';
      rect(1, Y(11), 4, Y(11), '#'); rect(8, Y(11), 11, Y(11), '#'); rect(4, Y(6), 8, Y(6), '#');
      if (long) { var hm = Y(8.5) + 1; rect(4, hm, 8, hm, '#'); var hb = Y(13.5); rect(1, hb, 4, hb, '#'); rect(8, hb, 11, hb, '#'); }      // 긴 전당: 가로막는 벽 둘 더 (가운데 막힘 · 양옆 막힘이 번갈아)
      if (L === 'gate') { nz('L', 0.66, 3, 4, Y(7), Y(15)); rect(5, 1, 7, 1, 'p'); }
      break;
    case 'shore':
      nz('f', 0.64, 3, 1, 0, Y(8)); nz('h', 0.7, 3, 2, 0, Y(8));
      (long ? [Y(9), Y(13)] : [9]).forEach(function (wy, wi) {      // 긴 바닷가: 물길 둘 (다리와 얕은 물은 서로 다른 쪽에)
        var bx = wi ? 4 : 6;
        rect(0, wy, SW - 1, wy + 3, 'w'); rect(bx, wy, bx, wy + 3, '='); rect(2, wy, 2, wy + 3, '~'); rect(10, wy, 10, wy + 3, '~'); rect(1, wy + 1, 3, wy + 2, '~'); rect(9, wy + 1, 11, wy + 2, '~');
      });
      break;
    case 'lake': nz('w', 0.55, 4, 1, 4, SH - 5); nz('f', 0.66, 3, 2);
      for (y = 4; y <= SH - 5; y++) for (x = 0; x < SW; x++) if (g[y][x] === 'w' && vnoise(x, y, 2, seed + 5) > 0.45) g[y][x] = '~';
      break;
    case 'volcano': nz('L', 0.62, 3, 1, 3, SH - 5); nz('h', 0.68, 4, 2); nz('M', 0.82, 3, 3); gateCh = 'M'; break;
    case 'desert': nz('h', 0.64, 4, 1); nz('p', 0.86, 2, 2, 5, SH - 5); if (s.id === 12) { rect(0, 0, SW - 1, 0, '#'); rect(2, 1, 4, 1, '#'); rect(8, 1, 10, 1, '#'); } gateCh = 'p'; break;
    case 'oasis': nz('h', 0.7, 4, 1);
      (long ? [Y(7), Y(12.5)] : [9]).forEach(function (cy, oi) {      // 긴 오아시스: 물웅덩이 둘 (왼쪽 · 오른쪽으로 비껴서)
        var cx = long ? (oi ? 4 : 8) : 6;
        for (y = cy - 3; y <= cy + 3; y++) for (x = cx - 4; x <= cx + 4; x++) { if (x < 0 || x >= SW || y < 0 || y >= SH) continue; var e = Math.pow((x - cx) / 4.2, 2) + Math.pow((y - cy) / 3.2, 2); if (e < 0.55) g[y][x] = 'w'; else if (e < 0.9) g[y][x] = '~'; else if (e < 1.3 && rnd() < 0.5) g[y][x] = 'f'; }
      });
      break;
    case 'ice': border('#'); nz('w', 0.72, 3, 1, 4, SH - 5); nz('p', 0.84, 2, 2, 4, SH - 5); gateCh = '#'; break;
    case 'swamp': nz('s', 0.6, 3, 1); nz('w', 0.74, 4, 2, 4, SH - 5); nz('f', 0.7, 3, 3); gateCh = 'w'; break;
    case 'sluice':

      border('w');
      [Y(7), Y(13)].forEach(function (row, lower) {
        rect(1, row - 1, 11, row + 1, 'w');
        if (lower) { rect(2, row - 1, 3, row + 1, '='); rect(9, row - 1, 10, row + 1, '='); }
        else rect(5, row - 1, 7, row + 1, '=');
      });
      rect(2, Y(9), 3, Y(11), 'f'); rect(9, Y(9), 10, Y(11), 'f');
      break;
    case 'gallery':

      rect(1, 1, 11, SH - 1, '_');
      [Y(7), Y(12)].forEach(function (row) {
        rect(4, row - 1, 8, row + 1, 'v');
        [2, 10].forEach(function (x) { g[row - 2][x] = g[row + 2][x] = 'p'; });
      });
      break;
    case 'deck':
      rect(2, 4, 10, SH - 2, '_'); rect(4, 2, 8, 3, '_'); rect(3, 3, 9, 3, '_'); g[Y(7)][6] = 'p'; g[Y(13)][6] = 'p'; g[Y(10)][3] = 'p'; g[Y(10)][9] = 'p';
      if (long) { g[Y(8.5)][4] = 'p'; g[Y(8.5)][8] = 'p'; g[Y(11.5)][4] = 'p'; g[Y(11.5)][8] = 'p'; }      // 긴 갑판: 돛대와 짐 더미가 더 있다
      break;
    case 'moon': nz('h', 0.62, 3, 1); nz('M', 0.78, 3, 2); gateCh = 'M'; break;
    case 'cave':      // 5.1.0 갱도의 굴 (pitcave.js): 둘레는 바위, 안은 굴마다 다른 것 — s.cav = { base, wall, f: [[칸, 문턱, 결, y0, y1] …] }
      border((s.cav && s.cav.wall) || 'M');
      ((s.cav && s.cav.f) || []).forEach(function (q, qi) { nz(q[0], q[1], q[2], 20 + qi, q[3] == null ? 3 : q[3], q[4] == null ? 15 : q[4]); });
      break;
    case 'village':
      [[2, 12], [9, 13], [2, 7], [9, 8], [3, 3]].concat(long ? [[9, 10.5], [2, 9.5], [9, 5.5], [2, 14.5]] : []).forEach(function (p) { var hy = Y(p[1]); rect(p[0], hy, p[0] + 1, hy + 1, 'H'); });      // 긴 마을: 길 양쪽에 집이 더 있다
      rect(6, 2, 6, SH - 1, 'r'); rect(1, Y(10), 11, Y(10), 'r'); nz('f', 0.7, 3, 1); rect(1, Y(15), 4, Y(15), 'F'); rect(8, Y(15), 11, Y(15), 'F');
      if (long) { rect(1, Y(6.5), 11, Y(6.5), 'r'); rect(1, Y(12.5), 4, Y(12.5), 'F'); rect(8, Y(12.5), 11, Y(12.5), 'F'); }
      break;
  }

  var floorCh = base === 'v' ? '_' : base;
  function clr(x, y) { var c = g[y][x]; if ((BLOCK[c] || c === 'L' || c === 's') && !(c === 'p' && L === 'gate')) g[y][x] = floorCh; }
  for (y = SH - 4; y < SH; y++) for (x = 3; x <= 9; x++) clr(x, y);
  for (y = 1; y <= 3; y++) for (x = 4; x <= 8; x++) clr(x, y);

  var gateRows = [];
  if (long && gateCh) {
    var PR = DS.scnPosts(s, SH, DS.SCN_LONG.posts);
    var gn = PR.length, gp = gn >= 5 ? [[1, 2], [gn - 2, gn - 1]] : gn === 4 ? [[1, 2], [2, 3]] : gn === 3 ? [[0, 1], [1, 2]] : [];
    gp.map(function (q) { return [PR[q[0]], PR[q[1]]]; }).forEach(function (pr, gi2) {
      if (pr[0] == null || pr[1] == null) return;
      var gy = Math.round((pr[0] + pr[1]) / 2); gateRows.push(gy);
      for (x = 0; x < SW; x++) { if (g[gy][x] !== '=' && g[gy][x] !== 'r') g[gy][x] = gateCh; if (vnoise(x, gy, 2, seed + 40 + gi2) > 0.55 && g[gy + 1][x] === base) g[gy + 1][x] = gateCh; }
    });
  }

  x = 6; var pathX = [];
  var fortRows = L === 'fort' ? (long ? [Y(12), Y(8.5), Y(5)] : [12, 5]) : null, hallRows = L === 'hall' || L === 'gate' ? (long ? [Y(13.5), Y(11), Y(8.5) + 1, Y(6)] : [11, 6]) : null;
  for (y = SH - 2; y >= 2; y--) {
    if (L === 'gallery' || L === 'sluice') continue; // 처음부터 이어진 두 길을 보존한다
    if (L !== 'deck' && rnd() < 0.3) { var nx = Math.max(2, Math.min(SW - 3, x + (rnd() < 0.5 ? -1 : 1))); open(nx, y + 1); x = nx; }
    if (fortRows && fortRows.indexOf(y) >= 0) { x = y === fortRows[0] ? (x < 6 ? 3 : 9) : long && y === fortRows[1] ? (x < 6 ? 2 : 10) : 6; open(x, y + 1); }      // 성벽의 문으로
    if (hallRows && hallRows.indexOf(y) >= 0) { var hi = hallRows.indexOf(y), side = long ? (hi === 0 || hi === 1) : hi === 0; x = side ? 6 : (x <= 6 ? 2 : 10); open(x, y + 1); }      // 양옆이 막힌 벽은 가운데로, 가운데가 막힌 벽은 옆으로
    open(x, y); pathX[y] = x;
    if (gateRows.indexOf(y) >= 0) { open(x - 1, y); open(x + 1, y); open(x - 1, y + 1); open(x + 1, y + 1); }      // 방을 나누는 줄: 길목은 세 칸
  }
  if (L === 'cave') [13, 9, 7].forEach(function (py) { var px = pathX[py] == null ? 6 : pathX[py], qx; for (qx = Math.min(px, 3); qx <= Math.max(px, 9); qx++) open(qx, py); });      // 5.1.0 굴: 초소 무리가 서는 줄(13 · 9 · 7)은 길과 이어 준다 (바닥의 위험이 막지 않게)
  function open(x, y) {
    if (x < 1 || x > SW - 2 || y < 0 || y >= SH) return;
    var c = g[y][x];
    if (c === 'w') g[y][x] = L === 'lake' || L === 'oasis' || L === 'swamp' || L === 'cave' ? '~' : '=';
    else if (BLOCK[c] || c === 'L') g[y][x] = floorCh;
  }
  g.pathX = pathX;
  return g;
}

function connect(g, sx, sy, tx, ty) {
  var seen = {}, q = [[sx, sy]]; seen[sx + ',' + sy] = 1;
  while (q.length) {
    var c = q.shift(); if (c[0] === tx && c[1] === ty) return true;
    [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
      var nx = c[0] + d[0], ny = c[1] + d[1], k = nx + ',' + ny;
      if (nx < 0 || ny < 0 || nx >= SW || ny >= g.length || seen[k] || BLOCK[g[ny][nx]]) return;
      seen[k] = 1; q.push([nx, ny]);
    });
  }
  return false;
}

DS.tuneFor = function (heroCls, id) { var T = DS.TUNE_C && DS.TUNE_C[heroCls]; if (!T && heroCls === 'mag') T = DS.TUNE_M; return (T && T[id]) || 0; };



DS.frontScore = function (u) {
  if (!u) return 0;
  var D = (+u.def || 0) * 0.6 + (+u.res || 0) * 0.4, e = (+u.mhp || +u.hp || 1) * (1 + D / 80);
  if (u.taunt) e *= 1.6;
  if (u.rng && +u.rng[1] >= 3) e *= 0.55;
  if (u.kite) e *= 0.7;
  if (u.heal || (u.skills || []).some(function (k) { var S = DS.SKILLS[k]; return S && (S.tg === 'ally' || S.side === 'ally') && S.eff && S.eff[0] && S.eff[0].t === 'heal'; })) e *= 0.7;
  return e;
};
DS.formation = function (specs, starts) {
  var ord = specs.map(function (u, i) { return { i: i, f: DS.frontScore(u) }; }).sort(function (a, b) { return b.f - a.f || a.i - b.i; }), out = [];
  ord.forEach(function (o, k) { out[o.i] = starts[k % starts.length]; });
  return out;
};

DS.buildScenario = function (s, partyN, heroCls, forceDiff) {
  var SH = DS.scnH(s), long = SH > SH0, g = buildMap(s, SH), rnd = DS.rng((s.boss === 'herald' ? 30 : s.id) * 91 + 3), base = g[SH - 2][6], y, n = s.pit ? 12 : s.id;
  if (!connect(g, 6, SH - 2, 6, 2)) for (y = 2; y <= SH - 2; y++) if (BLOCK[g[y][6]]) g[y][6] = g[y][6] === 'w' ? '=' : base;
  var size = n <= 2 ? 2 : n <= 20 ? 3 : 4, nPost = long ? (n <= 2 ? DS.SCN_LONG.postsEarly : DS.SCN_LONG.posts) : n <= 2 ? 2 : 3, units = [], diff = forceDiff || DS.tuneFor(heroCls, s.id) || s.diff || 1, gi = 0;
  if (!forceDiff && !s.pit && !s.gen && DS.scnHard) diff *= DS.scnHard(s.id);      // 2.2.4: 시나리오는 조금 더 세게 (tune.js DS.HARD)
  var H7 = !forceDiff && !s.pit && !s.gen && DS.scnHard7, BK7 = H7 && DS.bossK7 ? DS.bossK7(s.id) : null;      // 2.2.7: 한 번 더 세게 (tune.js DS.HARD7 · DS.BOSS7)
  var more7 = H7 && n >= DS.HARD7.more && n <= (DS.HARD7.last || 99) ? DS.HARD7.add || 0 : 0;      // 보스 곁의 무리가 이만큼 더 (곁 무리가 없는 30번은 그대로)
  var h7 = H7 ? DS.scnHard7(s.id) : 1, h7p = 1 + (h7 - 1) * (DS.HARD7.post == null ? 1 : DS.HARD7.post);      // 초소 무리(g0 · g1 · g2)는 그 몫의 post 만큼만 — 세기는 보스 싸움에 모은다
  var TE = !s.pit && !s.gen && DS.TUNE_E && DS.TUNE_E[s.id];      // 4.0 (⑫-3): 판마다 적의 체력·공격을 따로 (1~10 은 덜 아프게·조금 더 길게)
  var mk = function (type, o) { o = o || {}; o.diff = diff * (o.grp != null && /^g\d/.test(o.grp) ? h7p : h7); if (TE) { o.hm = (o.hm || 1) * TE[0]; o.am = (o.am || 1) * TE[1]; } if (s.xk && s.xk !== 1) o.expMul = (o.expMul == null ? 1 : o.expMul) * s.xk; if (s.pit) o.xpK = DS.PIT.xpK; if (s.mobK && !o.boss) o.diff *= s.mobK; return DS.enemySpec(type, o.L || s.L, o); };      // 2.2.3 갱도: 경험치만 PIT.xpK 배 (키 다지는 곳)
  if (s.pitKind) size = 4;      // 2.2.3: 갱도 수문장 · 밑바닥 층은 무리마다 하나 더
  if (s.sizeAdd) size += s.sizeAdd;      // 5.1.0 층의 성질 「우글대는 층」
  function put(type, x, y, grp, o) { o = o || {}; o.x = x; o.y = y; o.grp = grp; var u = mk(type, o); units.push(u); return u; }
  var posts = [[rnd() < 0.5 ? 4 : 8, 13], [0, 9], [6, 7]]; posts[1][0] = posts[0][0] === 4 ? 8 : 4;
  if (s.layout === 'deck') posts = [[6, 12], [6, 9], [6, 6]];
  if (long) {      // 5.34.0 긴 던전: 초소 무리가 더 많고 멀리 떨어져 선다 (좌 · 우 · 가운데가 번갈아). 벽 줄 위에 서지 않게 한 줄 내린다
    var px0 = posts[0][0], px1 = posts[1][0], rows = DS.scnPosts(s, SH, nPost);
    posts = rows.map(function (py, i) {
      var px = s.layout === 'deck' ? 6 : [px0, px1, 6][i % 3], k2 = 0;
      while (k2++ < 2 && [px - 1, px, px + 1].filter(function (qx) { return g[py][qx] === '#'; }).length >= 2) py++;      // 벽 줄이면 한 줄 아래로
      for (var cy = py; cy <= py + 1; cy++) for (var cx = px - 1; cx <= px + 1; cx++) {      // 무리가 설 자리(세 칸 두 줄)는 비운다: 깊은 물은 얕게, 바위 · 기둥은 바닥으로 (벽은 그대로)
        var cc = g[cy] && g[cy][cx]; if (cc === 'w') g[cy][cx] = '~'; else if (cc !== '#' && (BLOCK[cc] || cc === 'L')) g[cy][cx] = base === 'v' ? '_' : base;
      }
      return [px, py];
    });
  }
  var waves = null, objective = { boss: true };
  if (!s.boss) {   // 보스 없는 방어전: 세 차례 습격
    objective = 'all'; waves = [];
    for (var wv = 0; wv < 3; wv++) {
      var list = [];
      for (var k = 0; k < 5 + wv; k++) { var u0 = mk(s.mobs[(k + wv) % s.mobs.length], { x: 2 + ((k * 3 + wv) % 9), y: (long ? SH - 16 : 3) + (k % 3), grp: 'w' + wv, L: s.L + wv }); list.push(u0); }      // 긴 던전의 방어전: 습격은 열두 줄 위에서 온다 (맨 위에서 오면 너무 멀다)
      if (wv === 0) list.forEach(function (u) { units.push(u); }); else waves.push({ n: wv + 1, units: list, text: (wv + 1) + '번째 습격!' });
    }
  } else {
    posts.slice(0, nPost).forEach(function (p) {
      var grp = 'g' + (gi++);
      for (var k = 0; k < size; k++) put(s.mobs[Math.floor(rnd() * s.mobs.length)], p[0] + (k % 2 ? 1 : -1) * Math.ceil(k / 2), p[1] + (k > 1 ? 1 : 0), grp, { L: Math.max(1, s.L - 1) });
    });
    var B = DS.BOSSES[s.boss], guard = Math.min(B.guard, n <= 1 ? 2 : n <= 4 ? 3 : 9) + (s.pitKind === 10 ? 2 : s.pitKind === 5 ? 1 : 0) + (B.guard > 0 ? more7 : 0);
    var boss = put(null, 6, 2, 'boss', s.bossK ? { boss: s.boss, L: Math.min((DS.PIT && DS.PIT.capL) || 100, s.L + 1), hm: s.bossK[0], am: s.bossK[1] } : BK7 ? { boss: s.boss, L: s.L + 1, hm: BK7[0], am: BK7[1] } : { boss: s.boss, L: s.L + 1 }); boss.obj = true;      // 2.2.3: 갱도 수문장 · 밑바닥 층의 갱도지기
    for (var q = 0; q < guard; q++) put(s.mobs[q % s.mobs.length], 6 + (q % 2 ? 1 : -1) * (1 + Math.floor(q / 2)), 3 + (q % 3 === 2 ? 1 : 0), 'boss', { L: s.L });
  }




  var CH = DS.SCN_LONG.chest;
  if (long && CH && s.boss && s.boss !== 'herald' && !s.pit && !s.gen && n >= CH.from && DS.ENEMIES && DS.ENEMIES.mimic && posts.length >= 2) {
    var mp = posts[Math.floor(Math.min(nPost, posts.length) / 2)], side = mp[0] <= 6 ? 1 : -1, spot = null;
    var taken = function (x, y) { return units.some(function (u) { return Math.abs(u.x - x) <= 1 && Math.abs(u.y - y) <= 1; }); };
    for (var dy = -2; dy >= -5 && !spot; dy--) for (var dx = 0; dx <= 3 && !spot; dx++) {
      var cx = (side > 0 ? SW - 2 : 1) - side * dx, cy = mp[1] + dy;
      if (cy < 6 || cy > SH - 6 || cx < 1 || cx > SW - 2 || Math.abs(cx - 6) < 3) continue;      // 가운데 길에서는 떨어져 있어야 한다
      if (BLOCK[g[cy][cx]] || g[cy][cx] === 'L' || g[cy][cx] === '~' || taken(cx, cy) || !connect(g, 6, SH - 2, cx, cy)) continue;
      spot = [cx, cy];
    }
    if (spot) { var tu = put('mimic', spot[0], spot[1], 'tr', { L: s.L }); tu.gold = Math.round((tu.gold || 0) * CH.gold); tu.pitRare = 1; tu.treasure = 1; tu.calmT = 1e9; }      // calmT: 궤짝인 척 자고 있다. 다가가도 깨지 않고 자동 사냥도 건드리지 않는다. 직접 때려야 깨어난다 (engine.js rouse 가 calmT 를 푼다)
  }
  var start = [[6, 17], [4, 17], [8, 17], [6, 18], [5, 18], [7, 18], [4, 18], [8, 18], [5, 19], [7, 19], [6, 19], [3, 18], [9, 18], [5, 17], [7, 17], [3, 17], [9, 17], [4, 19], [8, 19], [3, 19], [9, 19], [6, 16], [5, 16], [7, 16]].map(function (p) { return [p[0], p[1] + (SH - SH0)]; });      // 2.2.0: 모두 싸운다 — 열 가문 + 가문원까지 (출발 칸 y16~19 · x3~9 는 늘 비워 둔다)

  var decor = long && s.boss && s.boss !== 'herald' && !s.pit && !s.gen && DS.scnProps ? DS.scnProps(g, posts.slice(0, nPost), units, s.id, s.theme) : [];
  return { map: rowsOf(g), theme: s.theme, units: units, start: start, objective: objective, waves: waves, mk: mk, seed: (s.boss === 'herald' ? 30 : s.id) * 13 + 1, h: SH, posts: posts.slice(0, nPost), decor: decor };
};



DS.JOIN_TICKET = 1;

DS.houseOpenN = function (save, n, g) {
  var order = []; DS.SCENARIOS.forEach(function (x) { var r = x.reward || {}; [r.join, r.alt].forEach(function (k) { if (k && order.indexOf(k) < 0) order.push(k); }); });
  Object.keys(DS.CLASSES).forEach(function (k) { if (!DS.CLASSES[k].master && order.indexOf(k) < 0) order.push(k); });
  var out = []; order.forEach(function (k) { if (out.length < n && DS.closedCls(save).indexOf(k) >= 0) out.push(DS.houseOpen(save, k, null, g || 3)); });
  return out;
};
DS.scnTickets = function (s) { if (!s || s.pit || s.gen) return 0; return (s.id % (DS.TICKET_EVERY || 10) === 0 ? 1 : 0) + (s.reward && s.reward.join ? (DS.JOIN_TICKET || 0) : 0); };

DS.pitClear = function (save, s, out) {
  var f = s.pit, first = f > (+save.pitBest || 0);
  out.first = first; out.pitFirst = first;
  if (first) {
    var bonus = Math.round(DS.scnGold(s) * DS.BAL.gold); save.gold += bonus; out.gold += bonus; out.bonus = bonus;
    if (f % DS.PIT.ticketEvery === 0) { save.tickets = (save.tickets || 0) + 1; out.tickets = 1; }
    save.pitBest = f;
  }
  save.pitCur = f; save.pit = (+save.pitBest || 0) + 1;      // save.pit = 열린 다음 층 (옛 칸 — 글·지도가 읽는다)
  return out;
};


DS.clearGold = function (save, s) {
  var gold = DS.scnGold(s), next = s.gen && save.eg && save.eg.c && !save.eg.c[s.id];
  if (s.pit) {
    if (s.pit <= (+save.pitBest || 0)) gold /= 1 + Math.max(0, s.pit - 20) / 50;
  } else if (save.cleared[s.id]) {
    var late = next ? 0 : Math.max(0, Math.min(12, s.id - 20));
    gold *= 0.35 / (1 + late / 26);
  }
  return Math.round(gold * DS.BAL.gold);
};
DS.applyClear = function (save, s) {
  var first = !save.cleared[s.id], out = { gold: DS.clearGold(save, s), joins: [], items: {}, gear: null, first: first, crest: false, tickets: 0 };
  save.gold += out.gold;
  if (s.pit) return DS.pitClear(save, s, out);
  save.cleared[s.id] = (save.cleared[s.id] || 0) + 1;
  if (!first) return out;
  var r = s.reward;
  out.tickets = DS.scnTickets(s); save.tickets = (save.tickets || 0) + out.tickets;      // 2.2.0: 영웅 모집권은 열 번째 시나리오마다 한 장 (r35: 다섯 번째마다) · 2.2.4: 가문이 오던 시나리오(2·3·4·5·6·7·9·11·13)는 처음 깨면 한 장 더

  if (r.items) for (var k in r.items) { save.items[k] = (save.items[k] || 0) + r.items[k]; out.items[k] = r.items[k]; }
  if (r.gear && DS.gear(r.gear)) { if (DS.lootPut) DS.lootPut(save, r.gear, { at: s.name }); else save.gear[r.gear] = (save.gear[r.gear] || 0) + 1; out.gear = r.gear; }      // 2.1.0: 정해진 보상 전설 (맹세의 검 · 용뼈 창 — 옛 유물 자리)
  if (r.crest) { out.crest = !save.crest; save.crest = true; }      // 2.3.2: 대가 끊겨 다시 깨도 깃대는 이미 있다 (다시 「얻었다」고 하지 않는다)
  return out;
};




DS.RUNS_MAX = 20;
DS.runsFix = function (r) {
  if (!r || typeof r !== 'object' || Array.isArray(r)) return null;
  var n = Math.max(0, Math.round(+r.n || 0)), best = Math.max(0, Math.min(DS.SCENARIOS.length, Math.round(+r.best || 0)));
  var hist = (Array.isArray(r.hist) ? r.hist : []).filter(function (h) { return h && typeof h === 'object'; }).slice(-DS.RUNS_MAX).map(function (h) {
    var o = { c: Math.max(0, Math.round(+h.c || 0)), top: Math.max(0, Math.round(+h.top || 0)), y: Math.round(+h.y || 0), tm: Math.max(0, Math.round(+h.tm || 0)) }; if (+h.g >= 2) o.g = Math.round(+h.g); return o;
  });
  var bc = Math.max(0, Math.min(DS.SCENARIOS.length, Math.round(+r.bc || 0)));      // 2.14.0: 한 걸음에 가장 많이 끝낸 판 수 (best 는 가장 뒤 번호 — 순서 없이 걸으면 둘이 다르다)
  if (!bc) hist.forEach(function (h) { if (h.c > bc) bc = Math.min(DS.SCENARIOS.length, h.c); });
  var out = n || best || hist.length ? { n: n, best: best, hist: hist } : null; if (out && bc) out.bc = bc;
  return out;
};
DS.scnTop = function (save) { var t = 0; for (var k in (save && save.cleared) || {}) if (save.cleared[k] && +k > t) t = +k; return t; };
DS.passedEver = function (save) { return !!(save && ((save.cleared && save.cleared[DS.SCENARIOS.length]) || (save.runs && save.runs.best >= DS.SCENARIOS.length))); };      // 맺음(30번)을 한 번이라도 보았는가 (제목 글씨)
DS.lapseRestart = function (save) {
  if (!save) return null;
  var ids = Object.keys(save.cleared || {}).filter(function (k) { return save.cleared[k]; }), top = DS.scnTop(save);
  var R = DS.runsFix(save.runs) || { n: 0, best: 0, hist: [] };
  var h = { c: ids.length, top: top, y: DS.calNow ? DS.calNow(save).yr : 0, tm: Math.round(+save.time || 0) };
  var e = save.eg && typeof save.eg === 'object' ? save.eg : null, wasEg = !!(e && e.on);
  if (wasEg) { h.g = e.gen; e.on = 0; e.c = {}; if (e.call && e.call.used === 0) e.call.used = 2; }      // 진행 중인 장은 닫힌다 (세대 수는 그대로)
  R.n++; R.best = Math.max(R.best, top); R.bc = Math.max(R.bc || 0, ids.length); R.hist = R.hist.concat([h]).slice(-DS.RUNS_MAX);
  save.runs = R; save.cleared = {}; delete save.openedAt30;
  if (!DS.ZONES[save.zone]) { save.zone = 'haemil'; save.pos = null; }      // 지역은 시나리오로 잠기지 않는다 (단 경고만) — 엉뚱한 칸만 바로잡는다
  if (!DS.ZONES[save.town] || !DS.ZONES[save.town].town) save.town = 'haemil';
  return { c: ids.length, top: top, run: R.n + 1, best: R.best, eg: wasEg ? h.g : 0 };
};
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';



var walk = new WeakMap();
function today() {
  var board = DS.G.sim || DS.G.save || DS.G;
  if (!walk.has(board)) walk.set(board, {from:'',arrived:false});
  return walk.get(board);
}
DS.streetVisit = function (k) {
  var v = today();
  if (k === 'blades' && v.from) v.arrived = true;
  if (!v.from && (k === 'item' || k === 'forge')) v.from = k;
};
DS.cartAtPark = function () { return today().arrived; };
DS.streetTalk = function (k) {
  var v = today(), a = v.arrived, herbs = v.from === 'item';
  if (v.from && k === 'blades') return herbs ?
    '깻잎 꽃다발은 난생처음이네. 손주 녀석, 내가 쌈 좋아하는 건 또 어떻게 알았대?' :
    '끼익, 끼익. 저 소리 들리지? 눈 감고도 우리 손주 오는 줄 안다니까.';
  if (k === v.from) {
    if (herbs) return a ? '할머니가 좋아하셨죠? 내일은 상추도 한 단 껴 달래요.' :
      '꽃수레 꼬마가 꽃 사이에 깻잎을 꽂아 갔어요. 근린공원 할머니 드린대요.';
    return a ? '아, 할머니 들으시라고? 하마터면 양쪽 다 고칠 뻔했네.' :
      '꽃수레 꼬마가 바퀴 한쪽만 기름칠해 달래. 꼭 한쪽은 삐걱대야 한대.';
  }
  if (a && k === 'church') return herbs ? '공원에서 쌈 잔치가 났어요. 전 밥만 챙겨 갔는데 설거지는 제 몫이래요.' :
    '종을 치려고 줄을 잡았더니 공원에서 끼익. 오늘은 그 애가 한발 빨랐어요.';
  return '';
};
if (typeof document === 'undefined') return;


DS.parkKeeper = function () {
  return '<svg aria-hidden="true" viewBox="0 0 36 36" width="36" height="36" shape-rendering="crispEdges">'+
    '<path fill="#291e32" d="M13 2H23V5H26V8H29V12H31V21H28V24H24V26H29V30H32V36H4V30H7V26H12V24H8V21H5V12H7V8H10V5H13Z"/>'+
    '<path fill="#afacc3" d="M14 4H22V9H25V11H28V13H29V20H7V12H9V9H14Z"/>'+
    '<path fill="#fff8f0" d="M14 4H20V6H14ZM11 9H23V11H15V13H11V17H8V12H11Z"/>'+
    '<path fill="#ffbb7f" d="M11 15H15V13H25V17H28V21H25V24H21V27H15V24H11V21H8V17H11Z"/>'+
    '<path fill="#d95b60" d="M10 27H26V31H22V36H13V31H10ZM23 3H27V7H23Z"/>'+
    '<path fill="#578e80" d="M5 36V31H8V28H11V31H15V36ZM21 36V31H25V28H28V31H31V36Z"/>'+
    '<path fill="none" stroke="#4f3643" stroke-width="1.5" d="M10 16H17V21H11V20H10ZM19 16H26V20H25V21H19ZM17 17H19M16 23H20M13 18H15M21 18H23"/>'+
    '<path stroke="#ffdb72" stroke-width="2" d="M9 7H25M17 31H20"/></svg>';
};
var cache = {};
DS.streetArt = function (k, se, empty) {
  if (k !== 'item' && k !== 'forge' && k !== 'blades' && k !== 'arena') return null;
  se = (se | 0) & 3;
  var key = k + se + (empty ? 'e' : '');
  if (cache[key]) return cache[key];
  var c = document.createElement('canvas'); c.width=96; c.height=92;
  var g=c.getContext('2d'), ink='#292236', stone='#75738a', cream='#fff1c6', gold='#ffc459', sun='#fff19f',
      roof='#c55538', leaf='#367356', pine='#214c48', snow=se===3;
  g.scale(2,2);
  function r(x,y,w,h,col) { g.fillStyle=col; g.fillRect(x,y,w,h); }
  function d(x,y,col) { r(x,y,1,1,col); }
  function box(x,y,w,h,col) { r(x,y,w,h,ink);r(x+1,y+1,w-2,h-2,col); }
  function flower(x,y,col) { r(x-1,y,3,1,col);r(x,y-1,1,3,col);d(x,y,gold); }
  function bush(x,y,n,col,lit) {
    r(x-n+1,y-n+2,n*2-2,n*2-3,col);r(x-n+2,y-n+1,n*2-4,n*2-2,col);r(x-n,y-n+3,n*2,n*2-5,col);
    r(x-n+2,y-n+2,n,2,lit);r(x-n+3,y-n+1,n,1,lit);r(x-n+1,y-n+3,2,2,lit);
    if(snow) r(x-n+2,y-n+1,n+1,2,'#eef8ff');
  }
  function tree(x,y) {
    var dark=['#9e4960','#20614d','#a04227','#34526a'][se], mid=['#e87986','#429151','#e47c24','#a2bed0'][se], hi=['#ffcfb9','#a1c849','#ffca49','#fff6ff'][se];
    box(x-2,y-1,5,15,'#884734');r(x-1,y+5,1,6,'#bc6c3c');
    bush(x,y-1,10,ink,dark);bush(x-4,y-2,7,dark,mid);bush(x+5,y-1,6,dark,mid);bush(x+1,y-6,8,mid,hi);
    bush(x-5,y-4,5,mid,hi);bush(x+5,y-3,5,mid,hi);
    for(var i=0;i<15;i++) d(x-7+i*7%14,y-8+(i*5%10)+Math.floor(i/3),i%2?cream:hi);
  }
  function park() {
    r(3,29,42,14,pine);r(1,32,46,9,leaf);r(4,34,40,7,snow?'#d2e3ef':'#94b654');
    for(var i=0;i<4;i++) r(20-i*2,35+i*3,9+i*4,2,'#f1c48b');
    tree(10,22);tree(38,20);
    for(i=0;i<6;i++) bush(4+i*8,31,4,pine,leaf);

    r(3,35,14,2,ink);[4,14].forEach(function(x){r(x,29,1,10,ink);});
    [29,31,34].forEach(function(y){r(3,y,14,2,'#973c26');r(3,y,14,1,'#f7af59');});
    r(38,22,2,17,ink);r(37,37,4,2,stone);box(36,18,6,7,gold);r(37,19,3,4,sun);
    r(35,18,8,1,ink);r(37,16,4,2,ink);d(39,15,gold);
    for(i=0;i<2;i++){
      var x=i?34:2; bush(x+5,40,5,pine,leaf);
      for(var j=0;j<4;j++)flower(x+2+j*2,39+j%2*2,j%2?'#ff7673':cream);
    }
    box(16,33,18,6,stone);box(18,26,14,10,'#ada7a1');r(19,27,12,2,cream);
    r(22,26,6,1,ink);r(24,30,2,4,'#996539');r(23,31,4,2,gold);d(24,31,sun);
    if(!empty) {
      box(23,9,4,18,'#9ed7ed');r(24,12,1,14,'#ffffff');r(24,5,2,9,ink);
      box(23,4,4,4,gold);r(18,13,14,3,ink);r(19,13,12,2,gold);box(23,12,4,4,'#28d6ae');
      r(27,18,1,5,sun);r(25,20,5,1,sun);
    }
  }

  function plaza() {
    var tile=snow?'#e5f7ff':'#ffcf91', brick='#a64a35', clay='#db7551', shade='#733848', sand='#e7a05e';
    function oval(cx,cy,w,h,col) {
      for(var y=-h;y<=h;y++){
        var dx=Math.round(w*Math.sqrt(1-y*y/((h+.35)*(h+.35))));
        r(cx-dx,cy+y,2*dx,1,col);
      }
    }

    [0,1].forEach(function(i){
      var x=i?41:6, col=i?'#4288db':'#ef4b42', top=i?'#90e1ff':'#ff9c55';
      box(x-1,5,3,19,'#e0ab55');box(x-1,3,3,3,gold);
      for(var n=0;n<7;n++){
        var len=8-Math.floor(n/2), left=i?x-len:x+1;
        r(left,7+n,len,1,ink);r(left+1,7+n,len-2,1,n<2?top:col);
      }
      d(i?x-3:x+3,10,cream);
    });
    oval(24,32,24,11,ink);

    for(var j=0;j<7;j++){
      var x=3+6*j,y=8+Math.round(Math.pow(j-3,2)*.85);
      box(x-1,y,8,17,brick);r(x,y+1,6,3,tile);r(x,y+4,6,1,shade);
      r(x+1,y+6,4,9,ink);r(x+2,y+5,2,1,ink);
      r(x+1,y+10,4,3,'#eda445');r(x,y+6,1,7,clay);d(x+2,y+8,cream);
      r(x-1,y-1,8,2,ink);r(x,y,6,1,snow?'#ffffff':cream);
    }
    oval(24,29,24,11,ink);
    for(var i=0;i<3;i++) {
      oval(24,29+i,23-i*3,10-i,shade);
      oval(24,28+i,23-i*3,10-i,tile);
      oval(24,29+i,22-i*3,9-i,i%2?brick:clay);
    }

    for(i=0;i<13;i++) {
      var a=(i+1)*Math.PI/14, px=24+Math.round(Math.cos(a)*19), py=26-Math.round(Math.sin(a)*7)+(i%2);
      if(i===6)continue;
      r(px-1,py,3,3,ink);r(px,py+1,1,1,cream);r(px-1,py+2,3,1,i<6?'#5cc8fa':'#ff6654');
    }
    oval(24,32,15,7,ink);oval(24,32,14,6,'#ffe1a1');oval(24,32,12,5,sand);
    oval(24,32,6,3,cream);oval(24,32,4,2,'#c9793e');
    r(23,31,2,3,gold);r(22,32,4,1,sun);
    for(i=0;i<3;i++){r(19-i*2,38+i*2,10+i*4,3,ink);r(20-i*2,38+i*2,8+i*4,2,i===1?stone:'#a2a0ae');r(20-i*2,38+i*2,8+i*4,1,cream);}
    [5,42].forEach(function(x){bush(x,38,4,pine,leaf);flower(x,36,se===0?'#ff9ead':gold);});
  }
  function mall(expo) {
    var trim=expo?'#217786':'#913d3d', light=expo?'#55d1bf':'#fe8a44', wall=expo?'#e8d2aa':'#c0754e';
    if(expo) {
      box(6,7,36,9,stone);r(8,8,30,3,'#a0b3b9');box(30,3,6,6,'#c9ae89');
      r(33,0,1,5,ink);r(32,0,3,1,cream);
    } else {
      box(33,4,7,14,'#8a4846');box(32,3,9,4,roof);r(34,8,2,5,'#ff9655');
      box(9,9,10,6,stone);
    }
    box(3,12,42,30,wall);r(5,13,2,27,cream);r(41,13,3,27,trim);
    box(2,10,44,5,trim);r(3,11,41,1,light);
    if(snow){ r(2,9,44,3,'#f4faff');r(5,11,6,2,'#ddebf8');r(36,11,7,2,'#ddebf8'); }
    for(var i=0;i<7;i++) {
      var x=7+i*5;box(x,16,5,7,i%3?'#4b6680':gold);r(x+1,17,1,4,i%3?'#87bfcd':sun);
    }
    box(2,23,44,5,trim);r(4,24,40,1,light);
    box(7,29,34,13,'#453142');box(19,29,10,13,'#233047');r(21,32,6,3,'#4c657b');r(24,30,1,11,ink);d(23,36,gold);
    for(i=0;i<3;i++) {
      r(3-i,26+i*2,42+2*i,3,ink);
      for(var j=0;j<9;j++)r(4-i+j*5,26+i*2,4,2,j%2?(i===2?wall:cream):i===2?trim:light);
    }
    box(16,39,16,5,stone);r(17,40,14,1,'#ded7be');r(15,43,18,1,cream);
    if(expo) {
      for(i=0;i<2;i++) {
        x=i?32:5;box(x,36,11,6,'#a46645');r(x+1,37,9,1,gold);
        for(j=0;j<3;j++){r(x+1+j*3,34,3,3,['#d75136','#f9b534','#60af53'][j]);d(x+1+j*3,34,cream);}
      }
      box(18,14,12,10,trim);r(23,15,2,8,cream);r(20,18,8,2,cream);
    } else {
      box(7,32,10,10,stone);r(8,34,8,6,'#9e2e2b');r(9,36,6,4,'#fc761e');r(11,35,2,4,sun);r(10,38,4,2,cream);
      box(31,38,12,4,'#673d31');r(32,33,10,2,'#bccad6');r(35,34,4,4,stone);r(33,37,8,1,'#b4ada5');
      box(17,14,14,10,trim);r(19,16,10,2,cream);r(23,18,3,4,cream);r(21,21,7,1,cream);
    }
    bush(4,40,4,pine,leaf);bush(44,40,4,pine,leaf);flower(3,39,cream);flower(45,40,gold);
  }
  r(3,39,42,6,'#12132855');
  if(k==='arena') plaza(); else if(k==='blades') park(); else mall(k==='item');
  cache[key]=c;return c;
};
})();





var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var say = DS.say, NAME = DS.CAST_NAME;

function V(l, x) { Object.keys(x || {}).forEach(function (k) { l[k] = x[k]; }); return l; }
function H(t, x) { return V(say('hero', t), x); }
function C(k, t, a, x) { var l = say(k, t); if (a != null) l.a = a; return V(l, x); }





var TEN = ['inf', 'cav', 'fly', 'mar', 'pike', 'arc', 'cle', 'mon', 'mag', 'sha'];
function A(k, t, x) { return V({ w: '선대 ' + DS.CAST_NAME[k], c: k, t: t, anc: 1 }, x); }
function Own(o, x) { return V({ w: '선대 ' + DS.CAST_NAME.inf, c: 'inf', t: o.inf, anc: 1, own: o }, x); }
function S(k, t, x) { return V(k === 'own' ? { t: t, souls: ['inf'], soul0: 1 } : { t: t, souls: k === 'all' ? TEN : k }, x); }
function G(t, x) { return V(say('chat', t), x); }
function P(t) { return { w: '선대 {prev}', t: t }; }
function B(k, t, x) { return V(say(k, t), x); }
var KIN = { '꿈돌이': 'kkumdori', '꿈순이': 'kkumsuni', '꿈빛이': 'kkumbit', '꿈결이': 'kkumgyeol' };      // 꿈씨 가족은 이름만 적어도 얼굴 그림(mon6dream.js)의 열쇠가 붙는다
function W(w, t, c) { var l = { w: w, t: t }; if (c = c || KIN[w]) l.c = c; return l; }
function M(t) { return say('memo', t); }

function X(ch, l, x) { if (typeof l === 'string') l = { t: l }; l.ch = ch; return V(l, x); }


function pic(k, line, layer) { var l = V(typeof line === 'string' ? {t:line} : line,{pic:k}); if (layer) l.layer = layer; return l; }
function fx(k, line) { return V(typeof line === 'string' ? {t:line} : line,{fx:k}); }
function card(name, sub, line) { return V(typeof line === 'string' ? {t:line} : line,{card:[name, sub]}); }
DS.HANDS = { V: V, H: H, C: C, A: A, Own: Own, S: S, G: G, P: P, B: B, W: W, M: M, X: X, pic: pic, fx: fx, card: card };



var CAST = {
  inf:  { flag: '푸른',   join: '내 방패 뒤에 서. 해 뜰 때까지 내가 막을게.',          t7: '7단이냐. 나 때는 방패가 냄비 뚜껑이었다.' },
  cav:  { flag: '금빛',   join: '빚은 꼭 갚아. 그러니까 말 먹이 좀 빌리자.',        t7: '7단이면 이자는 갚았다. 원금이 남았지.' },
  fly:  { flag: '하늘빛', join: '느낌이 좋아. 높은 데는 내가 맡을게.',          t7: '7단? 난 그 높이에서 내려다봤어. 더 올라와.' },
  mar:  { flag: '쪽빛',   join: '악! 해병, 기합 넣고 들어왔다는 것이다!',        t7: '악! 7단이면 이제 겨우 이병이라는 것이다!' },
  pike: { flag: '옥빛',   join: '난 늘 늦는다. 대신 한번 서면 안 비킨다.',            t7: '7단이군. 나치고는 일찍 왔다.' },
  arc:  { flag: '풀빛',   join: '내 화살은 한 대면 돼. 실망은 안 시켜.',            t7: '7단. 실망은 안 시켰네. 아직은.' },
  cle:  { flag: '흰',     join: '전 누구든 고쳐요. 말 안 들으면 한 대 치고요.',   t7: '7단 축하해요. 이제 주먹으로도 고칠 수 있어요.' },
  mon:  { flag: '감빛',   join: '전 불을 꺼뜨리지 않습니다. 장남이든 아니든.',     t7: '7단입니까. 등잔을 조금 더 높이 드십시오.' },
  mag:  { flag: '보랏빛', join: '전 모르면 찾아봐요. 책에 다 나와요.',           t7: '7단부터는 책에 안 나와요. 직접 써야 해요.' },
  sha:  { flag: '자줏빛', join: '으스스한 건 우리가 맡지. 취미거든.',   t7: '7단이라. 이쪽으로 건너오기엔 아직 한참 멀었군.' }
};
Object.keys(CAST).forEach(function (k) { CAST[k].name = NAME[k]; CAST[k].w = '선대 ' + NAME[k]; });



var BOSS = {      // 책 9장의 글 그대로 (선장은 하오체)
  grok: { title: '밤새 밧줄을 쥔 방아꾼', say: '오지 마유! 손이 안 놓아져유!', last: '어? 손이… 펴지네유?' },
  shewolf: { title: '하나뿐인 불을 문 어미', say: '(등불을 더 세게 문다. 불 도둑인 줄 안다.)', last: '(어깨가 가벼워진다. 등불은 아직 안 놓는다.)' },
  bargan: { title: '산을 지고 걷는 거인', say: '비켜유! 쉬면 다 깨져유!', last: '어… 발이 섰슈. 이게 얼마 만이여.' },
  heron: { title: '집에 데려다준다는 배달부', say: '비켜라. 손님이 기다리신다.', last: '장대가 부러졌군. …뒤가 왜 이렇게 조용하지.' },
  tormak: { title: '산의 발목을 붙든 거인', say: '저리 가! 발 놓치면 안 된단 말이야!', last: '귀가 간지럽다! 거기 매달린 거 누구야!' },
  pippin: { title: '제 집 문을 찾는 도둑', say: '이 열쇠도 아니네. 네 건 뭐야?', last: '잠깐! 저 문 하나만 더 열어 보고!' },
  twinsnake: { title: '판결을 못 내린 재판장', say: '안 왔다! …온다! 안 왔다니까!', last: '안 왔다! 온다! …아야. 이거 깃대냐?' },
  volko: { title: '선원 몫까지 하는 선장', say: '바쁘오! 열 명 몫을 하는 중이오!', last: '손이… 키에서 떨어졌소. 누가 대답했소?' },
  warden: { title: '섬을 어깨로 받친 맏이', say: '파도가 또 왔나. 또 민다.', last: '이 파도는… 왜 안 밀리나.' },
  nuri: { title: '달을 안고 앉은 사람', say: '아아, 마이크 시험. 거기 누구세요.', last: '베어도 자꾸 오네. …너 나 맞구나.' },
  shara: { title: '만 명을 나르던 여왕', say: '안 뺏긴다. 한 명도 안 뺏긴다!', last: '다리가 꺾였다. 아이들부터 받아라!' },
  tombbeast: { title: '둑의 금을 문 사자', say: '(말을 못 한다. 물고 있어서.)', last: '(깃대를 문 채 흔든다. 아직 말을 못 한다.)' },
  king: { title: '못 자고 깨어 있는 임금', say: '짐은 눈도 안 깜빡인다!', last: '병사들아… 하암… 누가 하품을 하였느냐.' },
  mire: { title: '안 온 사람의 자리지기', say: '앉지 마요. 그 사람 자리예요.', last: '비켜 줄 사람이 와야… 비키는데요.' },
  orbel: { title: '못 보게 막아선 별지기', say: '아무것도 안 보이면, 안 슬퍼.', last: '돌아가면 안 아픈데. 왜 자꾸 와?' },
  hagen: { title: '다리를 지키는 사냥꾼', say: '한 걸음만 더 오면 쏜다.', last: '마지막 한 대다. 비켜라.' },
  gatekeeper: { title: '내일을 기다리는 씨름꾼', say: '에잇! 허리띠 꽉 잡아라!', last: '어, 어! 문고리는 반칙! 넘어간다!' },
  basil: { title: '한 분을 기다리는 역무원', say: '일 분만요! 일 분이면 돼요!', last: '전광판이… 이제 「1분 뒤」를 못 보여 드리네요.' },
  belmar: { title: '모두를 쉬게 할 종지기', say: '다들 쉴 시간입니다.', last: '바늘이 부러졌네요. 괜찮아요. 거의 다 됐어요.' },
  ilva: { title: '천 명의 꿈을 꾸는 이', say: '쉿. 다들 이제 막 웃었단 말이에요.', last: '눈꺼풀이… 왜 이렇게 무겁죠.' },
  kardan: { title: '기관차를 손으로 막은 이', say: '손대지 마! 이건 내가 막는다고!', last: '장갑이! 손이 떨어졌어! 다들 피해!' },
  swarm: { title: '등잔을 덮고 앉은 파리', say: '(날갯소리가 폭풍 같다.)', last: '(비틀비틀 내려온다. 하필이면 소 쪽으로.)' },
  roen: { title: '등불 열둘을 든 형', say: '앞이 안 보여! 알아서 피해!', last: '손이 모자라… 하나만 들어 줄래?' },
  morga: { title: '온 세상 소리를 멘 의원', say: '(종이를 든다. 「조용히.」)', last: '(가방 끈이 뚝 끊어진다. 두 손으로 하늘을 가리킨다.)' },
  bonewyrm: { title: '도시를 갈비뼈로 품은 용', say: '이 골목에는 하나도 못 떨어진다.', last: '온다. 또 온다. 꼬리로라도 막는다.' },
  apostle: { title: '길을 태우는 기사', say: '길이 있으면 기다리게 됩니다.', last: '돌이 하나 남았습니다. 그것만 태우면…' },
  glacia: { title: '파도를 얼려 버린 용', say: '녹으면 안 돼. 녹으면 덮쳐.', last: '놓으면 안 되는데… 손이 저려.' },
  ignar: { title: '해를 삼킨 용', say: '거기 서라! 이 해는 못 준다!', last: '(불을 뿜으려고 입을 있는 대로 벌린다.)' },
  sluice: { title: '강을 가슴으로 막은 이', say: '한 방울이라도 새면 끝장이다!', last: '문짝이… 삐걱. 샌다! 샌다!' },
  chime: { title: '왕의 말을 되풀이하는 종', say: '이제 그만 쉬셔도 됩니다.', last: '(추가 멎는다. 웅웅 소리가 뚝 그친다.)' },
  herald: { title: '열 세계를 쥔 사람', say: '비켜. 놓치면 다 떨어져.', last: '받았나. 정말로 다 받았나.' },
  duskking: { title: '바꿔 줄 사람이 안 온 왕', say: '하나는 늘 안 온다. 기다려 봐서 안다.', last: '아직이다. 해는 아직 안 떴다.' },

  keeper:     { title: '갱도를 지키는 석상',           say: '내려가지… 마라…',                                   last: '올라가지도… 마라…',
                floors: ['등잔지기', '수레지기', '정지기', '풀무지기', '갱목지기', '곡괭이지기', '두레박지기', '망치지기', '모루지기', '밑바닥지기'] }
};

var KEEPER = {
  say: ['등잔… 끄지 마라… 기름값은… 내가 냈다…', '수레는… 위로만… 간다… 퇴근은… 없다…', '빛깔 없는 쇠… 내 거다… 아니, 연맹 거다…', '불어라… 아니, 그쳐라… 결재가 안 났다…', '버텨라… 무너진다…',
        '파라… 아니… 그만 파라… 지시가 바뀌었다…', '물 올리지 마라… 저녁이 따라온다…', '누구냐… 동료냐… 아니다…', '이름… 내 이름이… 저 벽에…', '여기가 바닥이다… 바닥 밑에도 층이 있다…'],
  last: ['등잔이… 꺼진다… 드디어 소등이다…', '수레가… 비었다…', '쇠는 가져가라… 깃대에 써라…', '불이 식는다… 이제 됐다…', '버텼다… 오래… 버텼다…',
         '곡괭이를… 내려놓는다…', '두레박 줄이… 끊겼다…', '동료였구나… 미안하다…', '이름을… 읽어 다오…', '후임이냐… 그럼… 인수인계한다…']
};
['say', 'last'].forEach(function (k) {
  var base = BOSS.keeper[k];
  Object.defineProperty(BOSS.keeper, k, { enumerable: true, get: function () { var f = DS.G && DS.G.scn && DS.G.scn.pit; return (f && KEEPER[k][(f - 1) % KEEPER[k].length]) || base; } });      // 2.2.3: 열 층마다 돈다
});




var FUSE = {
  any: ['합일의 매듭 하나를 나눠 쥐고, 세 가주가 맹세의 깃대 앞에 섰다. {h}.', '셋이 손끝을 맞대고 외쳤다. 「합… 체!」', '로봇은 아니었다. 그래도 됐다.',
        '둘은 하나에게 스미고, 두 가문은 다음 대까지 잠든다.', '스민 이름은 깃대에 그대로 남는다. 오늘부터 8단의 길이다.'],
  battle: ['푸른빛, 금빛, 하늘빛. 세 집의 문장 띠가 한 매듭에 닿았다.', C('cav', '합체 비용은 셋이 똑같이 나눈다. 수첩에 적었다.'), C('fly', '합체하면 내가 머리 할래. 제일 높으니까.'),
           '손끝을 맞대자 세 빛깔이 쇠 달군 빛으로 섞였다. 오늘부터 「{u}」이다.'],
  tactics: ['쪽빛, 옥빛, 풀빛. 물과 창과 활의 문장 띠가 한 매듭에 닿았다.', C('mar', '악! 셋이 한 몸이면 기합도 세 배라는 것이다!'), C('pike', '교대 근무는 없어지는군. 한 몸이니.'),
            C('arc', '시끄럽다. 빨리 묶어.'), '매듭이 조였다. 오늘부터 「{u}」이다.'],
  magic: ['흰빛, 감빛, 보랏빛, 자줏빛. 문장 띠를 한 매듭에 댔다.', C('sha', '산 것 고치는 집과 죽은 것 부리는 집이 한 몸이라니. 속이 재미있겠군.'), C('cle', '싸우지 말아요. 안에서 때리면 저도 아파요.'),
          C('mon', '불을 켜겠습니다. 눈을 감지 마십시오.'), '머리 위에 낮에도 보이는 별이 떴다. 오늘부터 「{u}」이다.']
};



function fuseN(sv, kind) {      // kind 없으면 묶음 수, 'old' 는 옛 묶음 그대로 묶인 것이 있나, 'mix' 는 세 계열이 하나씩 섞인 묶음이 있나
  var U = []; try { U = DS.fuseUnions ? DS.fuseUnions(sv) : []; } catch (x) { U = []; }
  if (!kind) return U.length;
  return U.some(function (u) {
    var fs = {}; u.ids.forEach(function (id) { var c = sv.chars[id], C0 = c && DS.CLASSES[c.cls]; if (C0) fs[C0.fam] = (fs[C0.fam] || 0) + 1; });
    var k = Object.keys(fs); return kind === 'old' ? k.length === 1 : kind === 'mix' ? k.length >= 3 : false;
  });
}
function logN(sv) { return (sv && sv.lin && sv.lin.log && sv.lin.log.length) || 0; }

var CAMP = [
    { id: 'gc1', title: '영웅관 앞', when: { cleared: 2 }, lines: ['영웅관 앞. 새 이웃을 부르는 종이 한 장이 손땀에 눅눅해졌다.',
      H('이번에는 대단한 분이 올 것 같습니다.'), W('윤슬', '아까도 그러셨어요. 아까 전에도요.'),
      A('cle', '누가 와도 밥부터 먹여요. 안 먹으면 때려요.'), M('모집권이 있으면 영웅관에서 새 영웅을 부를 수 있다.')] },
    { id: 'c01', title: '등 뒤를 부탁합니다', when: { cleared: 4, at: 4 }, need: function (sv) { return DS.roomOpen(sv); }, lines: ['맹주는 눈만 감으면 매점 아저씨의 부러진 다리가 떠올랐다. 그때 고리가 울렸다.',
      A('cle', '아저씨 다리는 제가 잘 묶어 놨어요. 그런데 맹주님은 왜 못 주무세요?'), H('앞에 있는 산만 봤습니다. 제 뒤에서 사람이 다치는 줄도 모르고요.'),
      A('cle', '우리 고리가 어디 달렸게요? 깃대 꼭대기예요. 여기선 맹주님 등 뒤도 다 보여요.'),
      H('그럼 제 등 뒤를 부탁합니다. 한 번에 한 분만 말씀해 주세요. 제가 귀가 둘뿐이라서요.'),
      A('cle', '네.'), '전화에 「네.」가 네 줄 올라왔다. 맹주가 한참 만에 웃었다.'] },
    { id: 'k04', title: '의자 하나 더', when: { cleared: 4, at: 4 }, lines: ['할아버지는 밤마다 꺼진 별 자리를 올려다본다.',
      W('의자의 할아버지', '저쯤이 부엌이여. 저쯤이 마당이고.'), H('마당에는 무엇을 심으셨습니까.'),
      W('의자의 할아버지', '…고추. 하나도 안 매워.'), '맹주가 의자를 하나 더 놓았다. 다음 날 보니 넷이 되어 있었다.'] },
    { id: 'c02', title: '선대의 생일', when: { cleared: 7, at: 7 }, lines: [H('김철수 어르신 생일이 언제입니까.'),
      G('봄이다. 꽃 폈다.'), G('가을이다. 낙엽 쓸었다.'), G('겨울이다. 추웠다.'), '방에는 일곱 명인데 생일은 아홉 개가 나왔다.',
      W('윤슬', '그럼 얼굴은요? 어떻게 생기셨어요?'), '「입력 중…」이 일곱 개 떴다. 하나씩 꺼졌다. 아무도 보내지 못했다.'] },
    { id: 'h08', title: '감시 일지', when: { cleared: 9 }, lines: ['꿈순이의 수첩이 펼쳐져 있었다. 「감시 일지」.',
      '「첫째 날. 수상함.」 「둘째 날. 매우 수상함. 국밥을 먹음.」', '「셋째 날. 나도 먹음.」 「넷째 날. 이상 없음. 깍두기 맛있음.」',
      W('보리', '이거 감시예요, 맛집 수첩이에요?'), W('꿈순이', '규칙 십구 번. 남의 수첩을 보지 않습니다. …둘 다입니다.')] },
    { id: 'c03', title: '점호', when: { cleared: 10 }, lines: [A('mar', '악! 점호! 산 사람도 선다는 것이다! 하나!'),
      W('보리', '저 밥 먹는데요!'), A('mar', '악! 씹으면서 대답한다는 것이다!'), '지나가던 할머니도 섰다. 할머니의 장바구니도 섰다. 열이 되었다.',
      A('mar', '…열하나.'), '아무도 대답하지 않았다. 쥬신형은 한 번 더 부르지 않았다.'] },
    { id: 'c04', title: '열이 다 모인 밤', when: { cleared: 13, at: 13 }, lines: ['「선대」 방에 열 명이 다 모였다. 이천 년 만에 한 이야기는 이랬다.',
      G('네가 먼저 늙었다.'), G('아니지. 네 무릎이 먼저 나갔지.'), G('증거 있냐.'), A('mag', '있어요. 적어 뒀어요. 두 분 같은 날이에요.'),
      '방이 한참 조용했다. 띠링. 「ㅋ」 하나가 왔다.'] },
    { id: 'c05', title: '뒤를 보는 법', when: { ended: true }, lines: [B('hagen', '목이 아프다. 내내 앞만 봤더니.'),
      A('cle', '이리 대요. 숨 쉬고. 하나, 둘.'), '뚝.', B('hagen', '…잘 돌아간다. 불빛이 더 잘 보인다.'),
      '보라매는 다리 위에서 앞을 한 번 보고, 뒤를 열 번 보았다.'] },
    { id: 'c06', title: '세 사람 매듭', when: { cleared: 21 }, lines: ['성당에서 배로 매듭이 하나 왔다. 세 사람 손을 한데 묶는 매듭이다.',
      W('성당지기의 전화', '이걸로 묶으면 셋이 한 몸이 돼요. 밥은 세 그릇 드리고요.'),
      M('서로 다른 세 가문의 7단 Lv10 가주 셋이 성당에서 합일한다.'), B('volko', '셋이 하나가 되면, 누가 머리고 누가 팔이오?'),
      W('성당지기의 전화', '그건 묶어 봐야 알아요. 지난번에는 셋 다 머리였어요.'),
      M('출전하지 않은 가문은 경험치를 조금밖에 못 받는다. 번갈아 출전시키세요.')] },
    { id: 'n01', title: '전민동에서 온 짐', when: { cleared: 21, L: 54 }, lines: ['구름 사이로 짐이 하나 내려왔다. 전민동에서 부친 밀가루에 쪽지가 꽂혀 있었다.',
      W('할머니의 쪽지', '반죽이라도 쳐. 손이 바쁘면 덜 무거워.'), '맹주가 빵을 구웠다. 벽돌이 되었다.', H('쓸 데는 있습니다. 닻으로 쓰겠습니다.')] },
    { id: 'n02', title: '갑판의 내기', when: { cleared: 22, L: 57 }, lines: ['갑판이 시끄럽다. 누가 제일 먼저 강해지나 내기가 붙었다.',
      '상품은 튀김소보루 하나다.', C('fly', '나한테 건 사람은 하나도 없대. 느낌이 안 좋아.', ''), '저녁에 보니 상품이 반쪽이었다. 부스러기는 소한테 이어져 있었다.'] },
    { id: 'c07', title: '매듭', when: { cleared: 22, L: 60 }, lines: ['돛대에 그 매듭을 걸어 두었다. 다들 한 번씩 올려다본다.',
      '셋이 한 몸이 되면 둘은 쉰다. 이름은 마을 깃대에 남는다.', C('cle', '쉬는 거면 됐어요. 부르면 오니까요.', ''),
      '누가 매듭을 한 번 더 단단히 조여 놓았다.'] },
    { id: 'n03', title: '이름 쪽지', when: { cleared: 25, L: 62 }, lines: ['맹주가 깃대에 기대 졸고 있었다. 손에 쪽지가 한 줌이었다.',
      '멈춘 사람들의 이름이었다. 외운 이름에는 줄이 그어져 있었다.', C('mon', '깨우지 마십시오. 덮을 것만 가져오십시오.', ''),
      '담요가 일곱 장 덮였다. 맹주는 더워서 깼다.'] },
    { id: 'c08', title: '찬바람', when: { cleared: 25, L: 63 }, lines: ['뱃전 아래 어둠에서 찬바람이 올라왔다. 기적 소리와 파도 소리와 닭 소리가 섞여 있었다.',
      '소가 어둠에 대고 음매 했다. 한참 뒤에 저 아래에서 음매 했다.', C('mar', '악! 밑바닥은 해병이 먼저 밟는다는 것이다!', ''),
      M('갱도는 깊이 내려갈수록 적이 강하고 보물도 좋다.')] },
    { id: 'n04', title: '이름판', when: { cleared: 25, L: 65 }, lines: ['지나온 땅마다 이름판이 섰다. 「맹주가 지나간 자리」.',
      W('윤슬의 방송', '대청호 건 벌써 낙서됐어요. 「붕어도 지나감」이래요.'), H('사실입니다. 지우지 마십시오.')] },
    { id: 'c09', title: '방송 연습', when: { cleared: 22, L: 66 }, need: function (sv) { return !(sv.cleared && sv.cleared[28]); }, lines: [
      W('윤슬', '아아. 전민동 마을 방송입니다. 오늘 날씨 맑습니다.'), '창밖에는 재가 눈처럼 내리고 있었다.',
      W('회관 할머니', '맑기는 뭐가 맑아.'), '윤슬은 마이크를 끄고 한참 창밖을 보았다. 우산은 문 앞에 두 개 서 있었다.'] },
    { id: 'n05', title: '입력 중', when: { cleared: 25, L: 68 }, need: function (sv) { return !(sv.cleared && sv.cleared[32]); }, lines: [
      '밤이 깊었다. 아무도 없는 「선대」 방에 「입력 중…」이 떴다.', W('윤슬', '…누구세요?'),
      '한참 깜빡였다. 한빛탑의 불도 똑같이 깜빡였다.', '그리고 꺼졌다. 온 글은 없었다.'] },
    { id: 'c10', title: '갑판 닦기', when: { cleared: 25, L: 69 }, lines: ['갑판을 닦았다. 반들반들해서 켜진 별이 다 비쳤다.',
      C('cav', '얼굴이 비치는군. 좋은 배다.', ''), '소가 갑판 속의 소에게 음매 했다. 그쪽 소는 대답이 없었다.'] },
    { id: 'fb', title: '첫 묶음', when: {}, need: function (sv) { return fuseN(sv) >= 1; }, lines: ['처음으로 셋이 하나가 되었다. 두 이름은 다음 대까지 쉰다.',
      '한 사람이 밥을 세 그릇 먹었다.', H('셋 다 많이 드셨습니까.'), '한 입에서 세 사람이 대답했다. 「네.」 「응.」 「더.」'] },
    { id: 'ft', title: '옛 묶음 그대로', when: {}, need: function (sv) { return fuseN(sv, 'old'); }, lines: ['오래전부터 나란히 서던 세 집이 한 매듭에 묶였다.',
      '매듭이 꼭 맞았다. 처음부터 그 자리였던 것처럼.'] },
    { id: 'fm', title: '섞인 묶음', when: {}, need: function (sv) { return fuseN(sv, 'mix'); }, lines: ['걸음걸이도 말투도 다른 셋이 한 매듭에 묶였다.',
      '처음 하루는 오른발과 왼발이 따로 갔다. 이틀째는 춤이 되었다.'] },
    { id: 'f2', title: '두 묶음', when: {}, need: function (sv) { return fuseN(sv) === 2; }, lines: ['두 묶음이 올랐다. 매듭 하나는 아직 비어 있다.',
      W('윤슬', '재촉 안 해요. 국은 데우면 되니까요.')] },
    { id: 'c12', title: '소의 이름', when: { cleared: 22 }, lines: ['배 위에서 소의 이름을 정하기로 했다.',
      B('volko', '돛돛이로 하시오!'), W('어제 머리', '이 소는 어제 이름이 없었다.'), W('내일 머리', '내일도… 음. 말하지 않겠다.'),
      H('공평하게 투표하겠습니다.'), '소도 한 표를 냈다. 이름은 「소」로 정해졌다.'] },
    { id: 'c13', title: '두 사람 몫', when: { cleared: 25 }, lines: ['보리가 저녁상을 두 사람 몫으로 차렸다. 한 그릇을 배 난간에 놓았다.',
      B('volko', '그건 누구 것이오?'), W('보리', '별 아저씨요. 저녁은 제 집에서 먹으랬는데, 지금은 여기가 집이라서요.'),
      '소가 다가가다가 그냥 돌아섰다. 국은 별빛 아래서 천천히 식었다.'] },
    { id: 'c14', title: '세 묶음', when: {}, need: function (sv) { return fuseN(sv) >= 3; }, lines: ['세 묶음이 다 올랐다. 매듭 셋이 종 아래 나란히 걸렸다.',
      '바람이 불자 셋이 서로 부딪쳤다. 짤랑. 짤랑. 짤랑.'] },
    { id: 't01', title: '이를 가는 바람', when: { cleared: 30, at: 30, L: 84 }, lines: ['뱃머리를 한빛탑 쪽으로 돌렸다. 바람이 이를 갈았다.',
      B('volko', '이 바람은 사람을 가리오! 다들 밧줄을 꼭 잡으시오!'), C('cav', '가려 보라지. 끝까지 간다.', ''),
      '소는 아무렇지도 않게 서 있었다. 얼마나 센지는 아무도 모른다.', M('남은 싸움이 버거우면 9단까지 올리고 가자.')] },

    { id: 'b01', title: '수배 전단', when: { cleared: 21 }, need: function (sv) { return !!(sv.bty && sv.bty.n >= 1); }, lines: ['게시판에서 떼어 온 수배 전단을 벽에 붙였다.',
      W('게시판 지기', '사진이 너무 잘 나왔지요. 잡으면 미안하실 텐데요.'), H('이미 잡았습니다. 본인이 전단을 한 장 달랍니다.')] },
    { id: 'b05', title: '빈 게시판', when: { cleared: 21 }, need: function (sv) { return !!(sv.bty && sv.bty.n >= 5); }, lines: ['게시판이 휑했다. 우리가 다 떼어 간 탓이다.',
      '빈자리에 누가 적어 놓았다. 「강아지 찾습니다. 물지는 않습니다. 핥습니다.」', H('…이것도 맡겠습니다.')] },

    { id: 'p04', title: '숯검정', when: { cleared: 9 }, need: function (sv) { return (sv.pit || 1) >= 4; }, lines: ['갱도에서 올라온 날, 다들 얼굴이 숯검정이었다. 이만 하얬다.',
      A('cle', '다친 사람 손 들어요. …다 똑같이 생겨서 누가 누군지 모르겠네.'), '손이 일곱 개 올라왔다. 부대는 여섯이었다.', '일곱째가 멋쩍게 도로 내려갔다.'] },
    { id: 'p07', title: '벽 너머', when: { cleared: 13 }, need: function (sv) { return (sv.pit || 1) >= 7; }, lines: ['갱도 일곱째 층. 벽 너머에서 발소리가 들렸다. 우리보다 한 걸음 빨랐다.',
      A('sha', '벽에 귀 대지 마. 너머에서도 대고 있거든.'), H('…못 들은 걸로 하겠습니다.')] },
    { id: 'p10', title: '밑바닥 앞에서', when: { cleared: 13 }, need: function (sv) { return (sv.pit || 1) >= 10; }, lines: ['열 번째 층. 등잔 기름이 반쯤 남았다. 길은 더 내려갔다.',
      A('mon', '떨림이 끝나지 않습니다. 제 손이 닿는 것보다 깊습니다.'), H('오늘은 여기까지 하겠습니다. 반은 올라갈 때 써야 하니까요.')] },
    { id: 'c15', title: '첫 아침', when: { ended: true }, lines: ['문을 한 뼘 열어 둔 첫 아침. 막사에 해가 들었다. 다들 얼굴을 찌푸렸다.',
      C('mar', '악! 문 앞 불침번, 밤새 이상 없다는 것이다!'), C('cav', '오늘 아침 당번이 또 나라고? 어제도 나였는데?'),
      W('보리', '표를 거꾸로 거셨네요. 그거 설거지 당번이에요.')] },

    { id: 'c16', title: '제일 크게 훔친 것', when: { cleared: 29, at: 29 }, lines: ['해를 싣고 온천으로 가던 뱃길에서였다. 저마다 훔쳐 본 것을 자랑했다.',
      B('volko', '나는 밤바다요. 통째로 훔쳤소. 아침에 돌려줬소.'),
      X('3a-', '거인네 시장에서 편지가 왔다. 「지는 앉는 재미를 훔쳤슈. 이건 못 돌려줘유.」'),
      X('3b', '거인네 시장에서 편지가 왔다. 「지는 훔친 거 없슈. 빈 지게가 자꾸 가벼워서 탈이유.」'),
      X('13a', '마루의 쪽지도 있었다. 「짐의 해를 훔쳤다지? 잘했느니라. 요리사가 춤을 추더구나.」'),
      X('13b', '마루의 쪽지도 있었다. 「짐의 해를 훔쳤다지? 잘했느니라. 네 베개는 짐이 쓰노라.」'),
      W('보리', '저는 고리 열 개요.'), '그물 속에서 해가 타닥 튀었다.',
      X('24a', H('그건 돌려받았습니다. 보리 씨로요.')), X('24b', H('그건 아직 덜 받았습니다. 천천히 갚으십시오.')), X('24-', H('저는 해입니다. 오늘이 처음입니다.')),
      W('꿈돌이', '꿈돌이는 별 하나.'), '웃던 사람들이 웃음을 멈췄다. 꿈돌이가 제 두 손가락을 내려다보았다.',
      W('꿈돌이', '그것도 돌려줄 수 있어?'), W('보리', '나도 아직 못 돌려줬어. 그래서 같이 켜러 다녀. 너도 할래?')] },
    { id: 'k11', title: '지붕 위', when: { cleared: 11 }, lines: ['점심때였다. 회관 지붕 구멍으로 푸른 발이 쑥 내려왔다.',
      A('fly', '높은 데가 좋아서 올라왔는데. …구멍은 못 봤어.'), W('회관 할머니', '내려와서 국 먹어.'), A('fly', '난 못 먹는데.'),
      '할머니는 그래도 한 그릇을 지붕에 올려 두었다. 김이 하늘로 올라갔다.'] },
    { id: 'k13', title: '자장가', when: { cleared: 13, at: 13 }, lines: ['그날 밤 모래톱 쪽에서 코 고는 소리가 났다. 온 나라가 함께 골았다.',
      A('sha', '내가 자장가를 이천 곡 알아. 취미야.'), A('mon', '귀로는 못 듣습니다만, 땅이 고르게 떨립니다. 푹 자는 나라입니다.'),
      A('sha', '한 곡은 아껴 뒀어. 재울 사람이 하나 더 있거든.')] },
    { id: 'k17', title: '식사는 하셨습니까', when: { cleared: 12 }, need: function (sv) { return !(sv.cleared && sv.cleared[20]); }, lines: ['맹주가 「선대」 방에 처음으로 먼저 글을 썼다.',
      H('식사는 하셨습니까.'), G('먹었다.'), G('거짓말. 우리 못 먹잖아.'), G('…물어봐 준 게 오랜만이라 그랬다.'),
      '맹주는 다음 날도 물었다. 그다음 날도 물었다.'] },
    { id: 'ka1', title: '눈 쓸기', when: { cleared: 17, at: 17 }, need: function (sv) { return !(sv.cleared && sv.cleared[20]); }, lines: ['마당에 백 일 치 눈이 쌓여 있었다.',
      W('윤슬', '방송에서 뭐라고 하죠? 빨래 걷으라고 해요, 눈 쓸라고 해요?'), A('pike', '쓸어라. 나도 간다.'),
      '마당이 다 쓸렸다. 앗민이 빗자루를 들고 왔다.', A('pike', '…새벽에 나왔는데.')] },
    { id: 'k16', title: '얼음', when: { cleared: 17, at: 17 }, need: function (sv) { return !(sv.cleared && sv.cleared[20]); }, lines: ['집에 돌아와서도 다들 버릇처럼 굳었다. 바람 소리에 얼음. 숟가락 소리에 얼음.',
      W('윤슬', '(국을 뜬 채로) 국이 새요. 누가 땡 좀요.'), W('꿈순이', '땡. 땡. 땡. 규칙에는 없지만, 식사는 하셔야 합니다.')] },
    { id: 'k14', title: '숟가락 하나', when: { cleared: 17, at: 17 }, need: function (sv) { return !(sv.cleared && sv.cleared[20]); }, lines: ['보리의 앞치마에서 숟가락이 나왔다. 저쪽 전민동 회관에서 닦다가 들고 온 것이었다.',
      W('보리', '어떡해요. 거기 사람들 깨어나면, 한 분은 손으로 드셔야 돼요.'),
      '맹주가 그것을 받아 들었다. 손잡이에 난 자국에 엄지가 꼭 맞았다.', H('제가 가져다 드리겠습니다.')] },
    { id: 'k15', title: '딴 얘기', when: { cleared: 17, at: 17 }, need: function (sv) { return !(sv.cleared && sv.cleared[20]); }, lines: ['저쪽 탑의 그 방 이야기는 다들 피했다.',
      W('보리', '내일 뭐 먹을까요.'), A('cav', '말은 당근을 먹는다.'), W('꿈순이', '당근은… 맛있습니다.'),
      A('fly', '바람 부네. 그냥 부네.'), H('내일은 맑겠습니다.')] },
    { id: 'h18', title: '메밀묵', when: { cleared: 18, at: 18 }, lines: ['막차를 기다리는 승강장으로 도깨비가 메밀묵을 한 솥 들고 왔다. 「외상이다! 내일 갚아!」',
      A('mar', '악! 씨름한 놈은 세 그릇이라는 것이다!'), '한 사람에 한 그릇씩 돌렸다. 한 그릇이 남았다.',
      W('윤슬', '어? 누가 안 먹었지? 이런 거 남을 리가 없는데.'), '기차가 들어올 때까지 묵은 그대로 있었다.'] },
    { id: 'k19', title: '빵 반쪽', when: { cleared: 21 }, need: function (sv) { return !(sv.cleared && sv.cleared[32]); }, lines: ['회관 식탁에 튀김소보루 반쪽이 놓여 있었다. 막차를 타기 전부터 있던 것이다.',
      W('회관 할머니', '굳겄다.'), '윤슬이 손수건을 덮었다.', W('윤슬', '돌아오면 데워 줘야죠. 둘 다요.')] },
    { id: 'k20', title: '아침 인사', when: { cleared: 21 }, need: function (sv) { return !(sv.cleared && sv.cleared[32]); }, lines: ['윤슬은 아침마다 빈 「선대」 방에 글을 쓴다.',
      W('윤슬', '안녕히 주무셨어요. 저는 조금 잤어요.'), W('윤슬', '국은 오늘도 짜요. 안 고칠게요. 그 맛 아시는 분이 와야 하니까.'),
      '읽은 사람은 없었다. 다음 날 아침에도 썼다.'] },
    { id: 'kt1', title: '무늬 없는 깃발', when: { cleared: 22, L: 58 }, need: function (sv) { return !(sv.cleared && sv.cleared[28]); }, lines: ['맹주는 밤마다 깃발을 턴다. 무늬도 이름도 없는 그 깃발이다.',
      '누구 것이냐고 선장이 물었다.', H('…저도 모르겠습니다. 누구한테 갖다줘야 할 것 같습니다.')] },
    { id: 'kw1', title: '아이들의 그림', when: { cleared: 21, L: 56 }, lines: ['전민동 아이들이 그림을 보냈다. 까만 하늘에 노란 별이 열 개였다.',
      '별마다 얼굴이 있었다. 하나는 졸고 있었다.', '맹주는 그림을 반으로 접어 가슴에 넣었다. 싸울 때마다 바스락거렸다.'] },
    { id: 'kw2', title: '성당 공책', when: { cleared: 25, L: 64 }, need: function (sv) { return !(sv.cleared && sv.cleared[28]); }, lines: ['성당 앞 공책에 사람들이 한 줄씩 적고 갔다.',
      '「여기도 맑음.」 「우리 집도 맑음.」 「방송 잘 듣고 있음.」', W('윤슬', '…듣는 사람, 있었네.'), '그날 방송은 조금 떨렸다. 날씨는 맑았다.'] },
    { id: 'kr1', title: '연대기 열 줄', when: { cleared: 13 }, need: function (sv) { return logN(sv) >= 10; }, lines: [
      A('mag', '연대기가 열 줄을 넘었어요. 혼인도, 아이도, 떠난 사람도요.'), A('sha', '어스름은 이런 걸 못 삼켜. 길어서 목에 걸리거든.')] },
    { id: 'kr2', title: '연대기 서른 줄', when: { cleared: 21 }, need: function (sv) { return logN(sv) >= 30; }, lines: ['연대기가 서른 줄을 넘었다. 종이를 덧대어 붙였다.',
      '맨 끝에 누가 연필로 작게 적었다. 「여기 자리 있음.」'] },

    { id: 'sd1', title: '선대는 안 그랬는데', when: {}, need: function (sv) { return !!(DS.storyPrev && DS.storyPrev(sv)); }, lines: ['대를 이은 뒤로 어딜 가나 같은 말을 듣는다. 국밥집에서도.',
      '「선대는 안 그랬는데.」', P('나도 들었다. 내 선대도 들었다. 대대로 듣는 말이다.'), H('…그 말도 물려받은 겁니까.')] }
  ];




var PIT = {
  1: ['갱도 벽에 옛 광부의 글이 새겨져 있다.', '「첫날. 탑의 뿌리를 따라 내려간다. 쇠가 아주 좋다.」'],
  2: ['「한 층 내려갈 때마다 하늘 냄새가 다르다. 땅속인데.」'],
  3: ['「벽에서 기차 바퀴가 나왔다. 아직 따뜻하다.」'],
  4: ['「오늘은 바닷물이 새었다. 다들 신발을 벗었다. 좋아했다.」'],
  5: ['「아들이 도시락을 들고 왔다. 온 김에 별이 박힌 돌을 하나 쥐여 줬다.」'],
  6: ['「밑에서 까만 것이 올라온다. 어스름은 문으로만 오는 게 아니었다.」'],
  7: ['「돌로 파수꾼을 깎아 층마다 세웠다. 하나에게 다 맡긴 것이 잘못이었다.」'],
  8: ['「파수꾼이 우리를 못 알아본다. 너무 오래 혼자 세워 두었다.」'],
  9: ['「올라가는 길을 적어 둔다. 이름도 적어 둔다. 아들 이름도.」', '그 아래 줄지은 이름들은 닳아서 읽을 수 없다.'],
  10: ['「바닥은 없다. 여기는 닫을 수 없다. 번갈아 지킬 수밖에 없다.」', '「다음 사람에게. 등잔 기름은 왼쪽 벽 틈에 있다.」', '글은 거기서 끊겼다. 마지막 파수꾼이 돌아본다.']
};






function stageOf(save) { var c = (save && save.cleared) || {}; return c[DS.SCENARIOS.length] ? 4 : c[20] ? 3 : c[9] ? 2 : c[4] ? 1 : 0; }
var FOLK = {
  haemil: { 0: '촌장 덕보',     1: '짐꾼 꺽쇠',     2: '약초꾼 쑥이',   house: '국밥집 주인 곰배' }
};
var RUMOR = {
  1: '갑천이 하늘로 흐른다네. 둔치 방앗간이 통째로 거꾸로 매달렸대.',
  2: '갑천 둔치 북서쪽 늑대골에 밤이 한 조각 떨어졌다네. 한낮인데 거기만 별이 떴어.',
  3: '지도에서 동쪽 엑스포공원으로 가게. 산을 진 거인이 걸어온다네. 발밑을 조심하고.',
  4: '엑스포다리가 하늘로 이어졌다네. 다들 집에 간다고 줄을 섰는데, 돌아온 사람이 없어.',
  5: '지도에서 엑스포공원 위가 계족산일세. 새벽에 그 산이 한쪽 발을 들었다네. 등산객이 하늘로 올라갔어.',
  6: '고리 도둑은 계족산 북서쪽 산비탈로 갔다네. 거기 문만 만 개가 섰대.',
  7: '까만 문이 안 열린다지. 계족산 북동쪽 사당에 가서 물어보게. 대신 재판을 받아야 한다네.',
  8: '하얀 기사들이 고리를 싣고 달아난다네. 계족산 동쪽 대청호로 가게. 호수는 지금 하늘에 있어.',
  9: '고리가 가래울 섬에 떨어졌다네. 대청호 남쪽일세. 섬이 가라앉는다니 서두르고.',
  10: '달이 못에 빠져 길을 막았다네. 대청호 북쪽 달못일세. 달부터 올려야 하지 않겠나.',
  11: '대청호에서 미호동 모래톱으로 가게. 달빛이 비춘 데에 불기둥이 멈춰 서 있다네.',
  12: '누가 보리를 찾아왔다지. 미호동 모래톱 남동쪽 대청댐으로 갔다네.',
  13: '고리는 하나 남았다지. 모래톱 왕릉의 임금님이 쥐고 있다네. 거기는 해도 안 진다더군.',
  14: '고리 열 개를 다 모았다지. 이제 걸러 갈 차례일세. 한빛탑은 모래톱 밑에 묻혔다네.',
  15: '다들 어디쯤 있을까 걱정이라네. 길을 잃었으면 제일 높은 데로 올라가게.',
  16: '집에 오는 길은 갑천 다리일 걸세. 어디서든 갑천만 찾으면 되지.',
  17: '원촌교만 건너면 집일세. 세 번만 막으면 된다네.',
  18: '금실을 말리려면 대전역으로 가야지. 소제동 뒷문을 외뿔 도깨비가 지킨다네.',
  19: '시계탑으로 가는 막차가 대전역에 서 있다네. 여섯 해째 안 떠났대.',
  20: '시계탑 종이 울리기 시작했네. 열두 번 다 울리기 전에 올라가게. 보리도 거기 있을 걸세.',
  21: '별이 다 꺼졌네. 꺼진 세계로 가서 불씨를 심게. 유성온천부터일세.',
  22: '켠 별이 하나라지. 다음은 원동일세. 기차가 처음 온 날에 멈춰 있다네.',
  23: '켠 별이 둘이라지. 다음은 중앙시장일세. 거인네 시장이 됐다네.',
  24: '켠 별이 셋이라지. 다음은 으능정이 하늘길일세. 멈추지 말고 뛰게.',
  25: '켠 별이 넷이라지. 다음은 장태산 병실일세. 거기는 소리가 없다네.',
  26: '켠 별이 다섯이라지. 다음은 목척교일세. 산만 한 불덩이가 그 위에 멈춰 있다네.',
  27: '켠 별이 여섯이라지. 한빛탑 가는 길 테미고개에 불이 났다네. 길이 다 타기 전에 가게.',
  28: '켠 별이 일곱이라지. 보문산 앞바다가 통째로 얼었다네.',
  29: '켠 별이 여덟이라지. 보문산 불마루에 해를 삼킨 용이 있다네.',
  30: '켠 별이 아홉이라지. 마지막은 갑천 수문일세. 강이 하늘로 솟는다네.',
  31: '별 열 개를 다 켰다지. 이제 한빛탑에 올라 종을 치게. 소리가 사방으로 퍼지니 한 줄에 모이지 말고.',
  32: '어스름의 문일세. 김철수가 아직도 혼자 서 있다네. 가서 바꿔 주게.',
  fuse: '서로 다른 가문의 가주 셋이 7단 Lv10에 이르면 성당에서 하나가 된다네. 대신 두 가문이 잠들지.',
  tier9: '한빛탑 가는 길은 9단부터일세. 꺼진 세계들과 갱도에서 더 다지고 가게.',
  end: '회관 벽에 탑 당번표가 붙었다네. 빈칸이 아직 많다더군.'
};
var KOR_N = ['', '하나', '둘', '셋', '넷'], KOR_I = ['', '하나가', '둘이', '셋이', '넷이'];
function fuseTalk(save) {
  var out = [], P0 = DS.fuseProg ? DS.fuseProg(save) : null;
  if (P0 && P0.can) {
    if (P0.ok) out.push('7단 Lv10에 이른 이가 셋 모였다지. 매듭만 묶으면 되겠네.');
    else if (!save.crest) out.push(RUMOR.fuse);
    else if (P0.n === 2 && P0.low[0]) out.push('7단 Lv10 가문이 둘이라지. 하나만 더, ' + DS.flagName(P0.low[0].cls) + '이 가장 가깝다더군.');
    else if (P0.n > 0) out.push('7단 Lv10 가문이 ' + KOR_I[P0.n] + ' 섰다더군. 처진 집을 앞에 세우게.');
    else out.push('서로 다른 가문의 가주 셋을 7단 Lv10으로 키우게. 성당에서 하나가 된다네.');
  } else out.push(RUMOR.fuse);
  out.push('쉬는 사람도 조금은 큰다네. 그래도 키우려면 데리고 나가야지.');
  out.push(save.pitBest > 0 ? '갱도 ' + save.pitBest + '층까지 내려갔다지. 바닥은 없다네. 밑으로 갈수록 얻는 것도 많고 파수꾼도 세진다네.' : '계족산 동남쪽 갱도에 가 보게. 몇 번이고 다시 들어가 키울 수 있네.');
  out.push('혼자 다 들면 못 놓게 된다네. 자네는 나눠서 들게.');
  if (DS.LORE && DS.LORE.bountyTalk) { try { var b = DS.LORE.bountyTalk(save); if (b) out.splice(1, 0, b); } catch (x) {} }      // 현상금·정예가 있으면 그 소문
  return out;
}
function tier9Talk(save) {
  return [RUMOR.tier9, '합일한 집도 싸우러 나가야 큰다네. 8단 Lv10을 넘어서야 9단일세.', '한빛탑 가는 길바람은 사람을 가린다네. 꺼진 세계에서 버틴 이만 들이지.'];
}
var TOWN = {
  haemil: {
    1: [['대화공단 대장간에 망치 배달 왔어요. 그런데 망치가 없어서 포장을 못 뜯겠대요.', '회관 지붕은 안 고친대요. 해가 잘 들어서 할머니가 좋아하세요.', '누가 대전이 노잼이래요? 하늘에서 방앗간이 떨어지는데.'],
        ['공원에 큰 발자국이 생겼어요. 애들이 거기서 물놀이해요.', '유성온천에서 발만 담그고 간댔는데, 갑옷을 누가 삶아 놨어요.', '전민시장 튀김소보루 줄인 줄 알고 섰는데 영웅관이었어요. 하마터면 입대할 뻔했네.'],
        [{ at: 8, t: '대청호 통통배가 손님을 받는대요. 열 명까지요. 그릇이 열 개라서요.' }, '요즘은 하늘에서 떨어진 짐이 제일 많아요. 주소가 다 대전인데 우리 대전이 아니래요.', '미호동에서 호떡을 시켰더니 모래가 같이 왔어요.'],
        [{ to: 28, t: '윤슬 씨 방송이 날마다 나와요. 날씨는 날마다 맑대요. 우산은 챙기세요.' }, { at: 28, t: '윤슬 씨 방송이 요즘은 흐리면 흐리다고 해요. 그게 더 마음이 놓여요.' }, '맹주님한테 짐 부칠 게 있는데 주소가 하늘이래요. 일단 부쳤어요.', '애들이 밤마다 마을 깃대 밑에서 별을 세요. 하나 켜지면 다 같이 박수를 쳐요.', { pre: 1, t: '합일하는 날엔 전민동 사람들도 매듭 묶는 거 보러 갈 거예요.' }, { m: 3, t: '세 묶음이 북쪽으로 간다면서요. 짐은 제가 지겠습니다.' }],
        ['방앗간 얘기부터 문 연 얘기까지, 전민동 애들은 다 외워요.', '근린공원에서 꽃수레 밀던 애가 벌써 제 짐을 대신 져요. 그 수레는 아직도 삐걱댑니다.', '탑 당번 다녀왔어요. 다리는 저린데 경치가 좋아요.']],
    f1: ['합체했다는 소식이 전민동까지 왔어요. 애들이 셋씩 붙어서 「합체!」 하고 놀아요.'],
    2: [['약초는 엑스포코아 잡화점에 두고 왔어요. 급하면 싸우면서도 먹을 수 있어요.', '약초는 싸우는 중에도 아래 버튼으로 먹어요. 아끼다 쓰러지면 손해예요.', '들판에서 「기습!」 소리가 나면 대열부터 챙기세요. 뒤에 선 사람이 먼저 다쳐요.'],
        ['쓰러진 사람은 못 돌아와요. 많이 다친 이는 뒤로 물려서 고쳐 주세요.', '아끼는 가문원은 「호위」로 두세요. 맹주 가까이서만 싸우고 일찍 물러나요.', '「아프냐. 나도 아프다.」 성당 언니가 붕대 감으면서 꼭 그래요.'],
        ['출전 안 한 가문은 잘 안 커요. 번갈아 데리고 나가세요.', '장비 이름 앞뒤에 붙은 말이 옵션이에요. 읽어 보고 입히세요.', '들판에 유난히 큰 놈이 보이면 피하든지 단단히 준비하세요. 좋은 걸 떨궈요.', '붉게 깜빡이는 칸에는 곧 뭔가 떨어져요. 게이지를 남겨 두세요.'],
        [{ pre: 1, t: '서로 다른 가문의 가주 셋이 7단 Lv10이면 하나가 된대요. 두 가문은 잠들고요.' }, { pre: 1, t: '처진 사람은 앞에 세우고, 다 큰 사람은 쉬게 하세요. 쉬어도 조금은 커요.' }, { pre: 1, t: '갱도는 몇 번이고 다시 들어갈 수 있대요. 키우기엔 거기가 제일이래요.' }, { m: 3, t: '세 묶음이 다 올랐다면서요. 이제 북쪽만 남았네요. 약초 넉넉히 챙기세요.' }],
        ['갱도 일꾼은 아직도 구한대요. 탑 뿌리는 어디까지 뻗었는지 아무도 모른대요.', '약초밭에 아침 이슬이 앉아요. 요즘은 약이 잘 들어요.']],
    house: [['근린공원에서 우리 개 못 봤어요? 꽃수레만 보면 따라가요. 지난번엔 지가 타고 왔어요.', '우리 국밥집은 하늘에 안 매달렸어요. 그래도 밧줄은 한 번 묶어 놨어요.'],
            ['만석 씨네 방앗간에서 떡이 왔어요. 국밥에 넣었더니 다들 두 그릇씩 먹어요.', '근린공원 벤치에 떡 한 접시 뒀어요. 누가 오면 먹으라고요.', '우리 개 이름이 「뭣이 중헌디」예요. 밥 줄 때만 대답해요.'],
            [{ at: 10, t: '달못에서 달을 건졌다면서요. 어쩐지 어젯밤이 환했어요.' }, '문설주에 우리 애 키를 새겨요. 해마다 한 줄씩. 그게 우리 집 족보예요.', '올해가 가문력으로 몇 년인지 아세요? 부대 탭 맨 위에 나와요.'],
            ['맹주님 자리에 국 떠 놨어요. 식으면 또 데우고요. …지금 듣고 계시죠?', '전화 바꿔 드릴까요? 윤슬 씨 지금 마이크 잡고 있어요. 손을 좀 떠네요.', { pre: 1, t: '성당에서 배로 매듭을 부쳤대요. 셋이 하나가 될 때 묶는 거래요.' }, { m: 3, t: '매듭 셋이 다 묶였다면서요. 이제 문만 남았네요.' }],
            ['김철수 어르신이 떡을 세 접시나 드셨어요. 이천 년을 굶으셨대요.', '도깨비가 메밀묵을 쑤어 왔어요. 졌는데도 싱글벙글이에요.']]
  }
};
var TALK = {};      // 누를 때마다 다음 줄로 (사람·단계마다)
function pickLine(key, list) {
  if (!list || !list.length) return '';
  var k = TALK[key] || 0; TALK[key] = k + 1;
  return list[k % list.length];
}
var LAPSE_RUMOR = ['스무 해 전에도 그 깃발이 이 길을 걸었다지. 어디까지 갔는지는 다들 잊었네.', '대 끊긴 깃발을 누가 다시 들었다더군. 늦어도 오면 된 거지.'];      // 2.3.2: 대가 끊겨 처음부터 다시 걷는 동안
function rumor(save) {
  var n = DS.nextScn(save);
  if (!n) return [RUMOR.end];
  var rr = save && save.runs;
  if (rr && rr.n && !(DS.egActive && DS.egActive(save)) && n.id <= rr.best && n.tier <= DS.partyTier(save)) return [RUMOR[n.id] || RUMOR.end, LAPSE_RUMOR[(rr.n - 1) % LAPSE_RUMOR.length]];
  if (n.tier > DS.partyTier(save)) {
    var masters = DS.charList(save).filter(function (c) { return DS.CLASSES[c.cls].master || c.L > 70; }).sort(function (a, b) { return b.L - a.L; });
    if (masters.length && DS.tierOfL(masters[0].L) >= n.tier) return ['합일한 집을 앞에 세우게. 꺼진 세계의 적들은 8단은 돼야 맞설 만하다네.'];
    return n.tier >= 9 ? tier9Talk(save) : fuseTalk(save);
  }
  return [RUMOR[n.id] || RUMOR.end];
}
function npc(zoneId, i, save) {
  var t = TOWN[zoneId], st = stageOf(save), who = FOLK[zoneId] && FOLK[zoneId][i], c = (save && save.cleared) || {}, list;
  if (!t || !save) return '';
  if (i === 'house') list = t.house[st];
  else if (!t[i]) list = rumor(save);
  else {
    list = t[i][st];
    if (st === 3 && t['f' + i] && DS.charList(save).some(function (x) { return DS.CLASSES[x.cls].master; })) list = t['f' + i].concat(list);
  }
  var ms = DS.charList(save).filter(function (x) { return DS.CLASSES[x.cls].master; }).length;
  var ok = (list || []).filter(function (l) { return typeof l === 'string' || ((!l.at || c[l.at]) && (!l.to || !c[l.to]) && (!l.pre || ms < 3) && (!l.m || ms >= l.m)); });
  list = (ok.length ? ok : list || []).map(function (l) { return typeof l === 'string' ? l : l.t; });
  var line = pickLine(zoneId + ':' + i + ':' + st, list);
  return line && who ? say(who, line) : line;
}





var BOUNTY = {
  hunt:  { title: '{mob} 민원 처리', line: '「{zone}」 민원 접수: {mob} {n}마리가 떨어진 이웃들의 길을 막는다. 처리 바람.' },
  elite: { title: '{name} 검거', line: '「{zone}」에 {name} 패거리가 모였다. 우두머리만 잡으면 흩어진다.' },
  sweep: { title: '{mob} 대방출', line: '「{zone}」 하늘의 금이 또 벌어졌다. 쏟아진 적 아무나 {n}마리 (그동안 전리품이 잦다)' },
  titles: ['외눈', '뿔 부러진', '세 번 살아난', '굶주린', '목에 값 걸린', '돌 씹는', '가주 노리는', '이름값 하는',
           '월세 밀린', '야근하는', '교대 안 온', '약관 안 읽은', '통행료 떼먹은', '읽고 답 없는', '버섯 먹고 커진', '달빛 대신 벌하는']
};


DS.warrantNote = function (k, t, n) {
  if (k === 'elite') return t === 'harpy' ?
    ['우체부 “우두머리가 답장만 골라 채 가요.”','우체부 “열일곱 통이 다 청혼이에요. 한 집에!”'] :
    ['화공 “저 우두머리가 제 얼굴을 그려서 방을 붙였어요.”','화공 “제 몸값이 더 비싸던데요?”'];
  if (t === 'wolf') return ['양치기 “늑대 ' + n + '마리랑 우리 개가 밤새 합창을 해요.”','양치기 “이젠 양이 짖어요. 개는 잘 자고요.”'];
  if (t === 'slime') return ['빨래꾼 “그늘 방울 ' + n + '마리가 흰 셔츠를 한 벌씩 입고 달아났어요.”','빨래꾼 “단추 하나까지 말끔하네요. 비누를 뭘 썼지?”'];
  return ['빵집 “길에 ' + n + '마리나 있다고요? 딸이 첫 배달을 갔는데!”','빵집 “딸이 먼저 왔어요. 댁들 몫도 구워 놨대요.”'];
};
DS.warrantSay = function (sim, sv) {
  var u = sim.byId[sim.leader], c = u && sv.chars[u.ch], el = sim.warrant.k === 'elite';
  if (!sim.hunt) return el ? '금테가 우두머리야.' : '금테를 찾아봐.';
  var voice = {
    arc: el ? '깃털 하나면 돼.' : '저 발끝을 겨눠.',
    cav: '내 말도 코가 좋거든.',
    mar: '악! 물길은 제 겁니다!',
    fly: '내 그림자를 따라와.',
    mon: '발자국은 기다려 줘요.',
    mag: '쉿. 풀이 일어섰어.'
  };
  return voice[c && c.cls] || (el ? '앞줄은 내게 맡겨.' : '발자국 밟지 마.');
};
function bountyTalk(save) {
  if (!DS.bountyList) return null;
  var l = DS.bountyList(save) || [], b = l.filter(function (x) { return x && !x.done && x.title; })[0];
  return b ? (b.zoneName ? b.zoneName + ' 쪽에 ' : '') + '「' + b.title + '」 방이 붙었다네. 떼어 오면 보수는 자네 걸세.' : null;
}




var ORIGIN = {
  haemil: '전민시장 빵집에서 컸다. 행군할 때도 혼자 밀가루가 묻어 있다.',
  dawn:   '갑천 둔치에서 컸다. 비가 오면 징검다리 돌이 몇 개나 잠길지 맞힌다.',
  windy:  '엑스포공원에서 왔다. 거인의 발자국에서 헤엄을 배웠다.',
  stone:  '계족산 황톳길에서 신발을 잃고 맨발로 산을 세 번 넘었다. 아직 찾고 있다.',
  dodam:  '원동 철공소 골목에서 컸다. 무거운 것은 늘 둘이 들었다.',
  coast:  '대청호에서 왔다. 호수가 하늘로 떴을 때 배 밑에 매달려 있었다.',
  isle:   '가래울 섬 출신. 무릎까지 물이 차도 노래를 부른다. 섬은 원래 그런 줄 안다.',
  gaon:   '전민동 성당 곁에서 컸다. 합일하는 날 종 치는 게 소원이다.',
  desert: '미호동 모래톱 집안. 물 한 모금도 흘리지 않는다. 땡 소리에 잘 놀란다.',
  mire:   '저쪽 전민동에서 왔다. 불 켜진 창을 보면 한참 서 있다.',
  spire:  '대전역 시계탑에서 왔다. 계단 오르기는 자신 있다. 무릎은 자신 없다.',
  ash:    '꺼진 세계에서 깨어난 사람. 아침마다 「땡」 하고 일어난다.',
  temple: '계족산 사당의 불을 지키던 손. 꺼진 불을 다시 붙이는 법을 안다.',
  tomb:   '모래톱 왕릉에서 온 옛 병사. 서서도 잘 잔다. 임금 앞에서도 잔다.',
  forge:  '거인네 시장에서 왔다. 뜨거운 것을 맨손으로 쥔다.'
};




DS.SN_SAY_P = 0.2;
DS.SN_SAY = {
  '스타크':     { start: ['겨울은 몰라도 싸움은 오고 있다.'], kill: ['북쪽 사람은 이런 건 꼭 기억해 둔다.'] },
  '타르가르옌': { start: ['용은 없어도 성질은 있다.'] },
  '그레이조이': { kill: ['씨는 안 뿌려. 전리품만 거두지.'] },
  '웨인':       { start: ['밤이 내 편이다. 돈도 내 편이고.'] },
  '켄트':       { start: ['안경만 벗으면 딴사람이 된다던데. 투구도 그런가.'] },
  '파커':       { low: ['힘이 크면… 붕대 값도 크다…'] },
  '스트레인지': { start: ['어스름, 흥정하러 왔다. 몇 번이고.'] },
  '배너':       { low: ['화나게 하지 마. 나도 내가 무섭다.'] },
  '우치하':     { kill: ['이 눈에 비친 건 이미 끝난 거다.'] },
  '조르딕':     { start: ['우리 집은 가업이 좀 험하다. 묻지 마.'] },
  '휴우가':     { start: ['다 보여. 뒤통수 빼고는 다.'] },
  '우즈마키':   { rank: ['꿈은 촌장이다! 전민동 동장!'] },
  '아커만':     { kill: ['청소 끝. 피는 닦고 가라.'] },
  '야가미':     { kill: ['…다 계획대로야.'] },
  '노하라':     { start: ['부끄러움은 집에 두고 왔어요. 갑니다!'] },
  '죠스타':     { start: ['다음 네 말은 「또 시작이냐」다.'], low: ['작전이 하나 있지. 일단 도망치는 거다!'] },
  '벨몬트':     { kill: ['밤의 것들은 우리 집 단골이다.'] },
  '레드필드':   { start: ['바위가 막았다고? 주먹으로 밀면 된다.'] },
  '크로프트':   { start: ['무덤이 보이면 일단 들어가 본다. 집안 내력이다.'] },
  '마리오':     { kill: ['얏호! 버섯 하나만 더 있었으면.'], rank: ['공주는 다른 성에 있다던데, 단은 여기서 올랐다!'] },
  '레이너':     { start: ['준비 완료. 레이너 특공대, 깃발 들고 출격.'] },
  '몬터규':     { start: ['캐퓰렛만 아니면 누구하고도 한 깃발 쓴다.'] },
  '캐퓰렛':     { start: ['몬터규랑 같은 부대라고? …오늘만이다.'] },
  '카라마조프': { low: ['형제가 셋인데 왜 나만 맞지. 유산은 셋이 나누면서.'] },
  '다아시':     { start: ['첫인상은 나빠도 끝은 좋다. 두고 봐.'] },
  '바스커빌':   { low: ['개 짖는 소리… 우리 집 얘기는 하지 마.'] },
  '홈즈':       { kill: ['간단한 추리다. 쓰러질 놈이었어.'] },
  '말포이':     { low: ['아버지가 이 얘길 들으시면…!'] },
  '위즐리':     { start: ['빨간 머리에 빈 주머니. 그래도 식구는 많다.'] },
  '배긴스':     { start: ['두 번째 아침은 먹고 나왔어야 했는데. 세 번째도.'] },
  '아트레이데스': { start: ['두려움은 정신을 죽인다나. 난 배고픔이 더 무섭다.'] },
  '솔로':       { start: ['확률 얘기는 하지 마. 듣기 싫다.'] },
  '케노비':     { kill: ['높은 데 선 쪽이 이긴다. 산 이치다.'] },
  '코를레오네': { start: ['거절 못 할 제안을 하지. 같이 싸우자.'] },
  '심슨':       { low: ['도오!'] },
  '맥플라이':   { start: ['이 싸움, 미래에서는 이겼다던데.'] },

  '앗쎄이':     { start: ['악! 앗쎄이 해병, 출격!', '기합 넣고 간다!'], kill: ['기합! 해병은 물러서지 않는다!'], low: ['악… 이 정도는 기합이다.', '여기서 눕는 건 기열이다!'], rank: ['악! 짜세가 들어갔다는 것이다!'] }
};



DS.BARKS = {
  '로저스': { start: ['내 방패 뒤에 서', '해 뜰 때까지 선다'], kill: ['하나 막았다', '뒤는 안전하다'], low: ['방패가 아직 있다', '해 뜰 때까지는'], down: ['그 자리, 내가 선다', '…앞을 지켜라'], skill: ['성벽이 되어라!', '앞으로!'], win: ['오늘도 앞에 섰다', '방패를 내려라'] },
  '라니스터': { start: ['금빛 말굽, 달려라', '셈을 시작하지'], kill: ['빚 하나 받았다', '장부에 적어라'], low: ['이 빚은 비싸다', '이자 붙여 갚는다'], down: ['이 빚은 꼭 갚는다', '장부에 적어 둬'], skill: ['라니스터는 갚는다', '돌격!'], win: ['셈은 끝났다', '말에게 물을 줘라'] },
  '스카이워커': { start: ['느낌이 안 좋아', '내가 더 높이 있어'], kill: ['먼저 봤다', '떨어졌네'], low: ['날개가 무거워', '느낌이 진짜 안 좋아'], down: ['하늘이 하나 줄었다', '…잘 날아가'], skill: ['내리꽂는다!', '바람이 함께하길!'], win: ['하늘이 맑다', '느낌이 좋아졌어'] },
  '앗쎄이': { start: ['악! 출격!', '기합 넣고 간다'], kill: ['악! 하나 처리!', '이게 기합이다'], low: ['악… 아직 선다', '눕는 건 기열이다'], down: ['악! 전우여!', '그 몫까지 기합!'], skill: ['기합!!', '악! 상륙한다!'], win: ['악! 임무 완수!', '짜세 들어갔다'] },
  '프레이': { start: ['빗장을 걸어라', '늦지 않았다'], kill: ['문 밖으로 하나', '통과 못 한다'], low: ['문이 흔들린다', '아직 안 열린다'], down: ['교대는 내가 선다', '문 하나가 닫혔다'], skill: ['넌 못 지나간다!', '꿰어라!'], win: ['문을 열어도 된다', '교대 시간이다'] },
  '퀸': { start: ['한 대면 된다', '실망시키지 마라'], kill: ['한 대.', '넌 실망이다'], low: ['손이 떨린다', '거리를 벌린다'], down: ['화살 하나 줄었다', '…시위를 당긴다'], skill: ['숨 멈춰라', '쏴라!'], win: ['화살 주워라', '실망은 안 시켰지'] },
  '센주': { start: ['가리지 않고 고쳐요', '다치면 오세요'], kill: ['한 대 맞고 가요', '미안해요'], low: ['주먹은 아직 있어요', '숨 좀 고를게요'], down: ['안 돼요, 눈 떠요', '이름 불러 줄게요'], skill: ['진료 시작합니다!', '기를 모아요'], win: ['다들 숨 쉬죠?', '상처부터 봐요'] },
  '카마도': { start: ['불을 지키십시오', '장남이라 버팁니다'], kill: ['불씨 하나 껐습니다', '해가 이깁니다'], low: ['장남이라 참습니다', '불은 안 꺼집니다'], down: ['등잔은 제가 듭니다', '불은 제가 지킵니다'], skill: ['마음을 불태웁니다!', '해 뜨는 쪽으로'], win: ['밤이 물러갔습니다', '등잔 기름 채웁시다'] },
  '그레인저': { start: ['책에 다 나와요', '적어 둔 대로 가요'], kill: ['예상한 대로예요', '한 줄 적어 둘게요'], low: ['이건 책에 없었어요', '잠깐, 다시 계산요'], down: ['이름을 적어 둘게요', '…기록해 둘게요'], skill: ['외운 대로 갑니다!', '발음이 중요해요!'], win: ['오늘 공부 끝', '다 적었어요'] },
  '아담스': { start: ['으스스해서 좋군', '죽은 이도 편이다'], kill: ['식구가 하나 늘었군', '어서 와라'], low: ['피가 좀 모자라군', '아직은 산 쪽이다'], down: ['저녁에 다시 보자', '이따 다시 보자'], skill: ['일어나라, 식구들', '(손가락을 튕긴다)'], win: ['저녁 먹으러 가자', '오늘은 조용하군'] },
  '펜드래곤': { start: ['검을 뽑아라', '왕의 깃발이다'], kill: ['바위보다 무르군', '검이 답했다'], low: ['왕은 쓰러지지 않는다', '아직 검을 쥐었다'], down: ['원탁에 자리를 남겨라', '그 이름 새긴다'], skill: ['이 검이 증거다', '물러서라!'], win: ['검을 거둬라', '깃발을 세워라'] },
  '타르가르옌': { start: ['불과 피다', '용은 없어도 간다'], kill: ['재가 되어라', '불 맛이 어떠냐'], low: ['불은 불을 안 태운다', '아직 뜨겁다'], down: ['그 불 이어 간다', '피로 갚는다'], skill: ['불태워라!', '날개를 펴라'], win: ['재만 남았다', '불을 거둔다'] },
  '아트레이데스': { start: ['약속은 지킨다', '두려움은 버려라'], kill: ['모래로 돌아가라', '매가 봤다'], low: ['두렵지 않다', '모래가 무겁다'], down: ['약속을 잊지 않는다', '그 이름 기억한다'], skill: ['매처럼!', '바람은 우리 편'], win: ['약속을 지켰다', '물을 나눠 마시자'] },
  '벨몬트': { start: ['밤 사냥이다', '채찍을 들어라'], kill: ['밤의 것 하나', '집안 일이다'], low: ['밤이 길다', '아직 사냥 중이다'], down: ['밤에 지지 마라', '…불을 켜 둬라'], skill: ['밤을 끊는다!', '빛이 있으라'], win: ['아침이 온다', '사냥 끝이다'] },
  '스타크': { start: ['겨울처럼 간다', '무릎은 안 꿇는다'], kill: ['북쪽은 기억한다', '하나 끝냈다'], low: ['추위는 익숙하다', '아직 서 있다'], down: ['북쪽은 잊지 않는다', '늑대가 하나 갔다'], skill: ['겨울이 온다!', '무리를 지켜라'], win: ['불 가에 모여라', '겨울을 넘겼다'] },
  '우치하': { start: ['다 보인다', '눈을 떼지 마라'], kill: ['이미 끝난 일이다', '보였다'], low: ['눈은 아직 산다', '…견딘다'], down: ['그 눈 잊지 않는다', '불꽃은 남는다'], skill: ['불꽃이여!', '눈에 새겨라'], win: ['눈을 감아도 된다', '불을 끄자'] },
  '브리타니아': { start: ['황제의 깃발이다', '명한다, 나아가라'], kill: ['명령대로다', '깃발 아래 무릎'], low: ['명령은 아직이다', '물러섬은 없다'], down: ['그 충성 기억한다', '깃발에 이름을'], skill: ['명한다!', '모두 따르라'], win: ['깃발을 세워라', '오늘의 명은 끝'] },
  '죠스타': { start: ['다음 네 말은…', '운명에 간다'], kill: ['예상대로군', '이걸로 됐다'], low: ['일단 물러난다!', '작전이 하나 있다'], down: ['네 몫까지 간다', '그 뜻 잇는다'], skill: ['지금이다!', '이게 우리 집 방식'], win: ['끝났다, 가자', '별이 빛난다'] },
  '_lord': { start: ['깃발을 들어라', '열 가문, 앞으로'], kill: ['하나 넘었다', '다음!'], low: ['깃발은 서 있다', '아직이다'], down: ['그 이름 지킨다', '뒤를 맡겨라'], skill: ['지금이다!', '가문의 이름으로'], win: ['깃발을 내려라', '이겼다, 돌아가자'] }
};
DS.BARK_P = { start: 0.5, kill: 0.18, low: 0.6, down: 0.7, skill: 0.85, win: 0.9 };      // 순간마다 입을 여는 확률 (전체로는 6~10초에 하나를 넘지 않는다 — game.js bark)

var GLOSSARY = [
  '이야기의 뼈대: 무거운 것은 돌아가며 든다. 안 온 것이 아니라 오는 중이었다. (작가실의 책 TREATMENT.md)',
  '한빛탑과 고리: 탑이 열 세계를 꿰고 있다. 고리 하나가 세계 하나다. 고리가 빠지면 세계가 조각나 대전으로 떨어지고, 불이 꺼지면 그 세계는 멈춘다.',
  '저쪽 탑: 우리 탑과 꼭대기를 맞댄 거꾸로 선 탑. 그 탑이 꿰던 열 세계는 모두 꺼졌다.',
  '어스름의 왕: 저쪽 탑을 이천 년 혼자 붙들다 부서진 이. 지친 반말. 다음 세대의 왕은 그가 나간 빈 갑옷이고 공손하다.',
  '김철수: 이천 년 전에 문 안에 남은 맹주. 맨손으로 열 세계를 붙들고 있다. 32화에 나와 앉는다.',
  '선대 단톡방: 고리가 울리면 선대의 말이 전화에 글로 뜬다. 3화 뒤부터 싸움마다 한 사람이 훈수를 맡는다. 20화 맺음부터 31화까지 비어 있다. 첫 선대는 보병 킹기태, 기병 썽기원, 비병 김썬규, 해병 쥬신형, 창병 앗민, 궁병 이앙기, 승려 황대웅, 신관 짱규창, 법사 이밍규, 사교 킹태곤.',
  '열 가문은 깃발마다 맡은 일이 다르다. 보병은 맨 앞에서 방패를 들고, 궁병은 그 뒤에서 활을 쏜다. 가주가 바뀌어도 그 집 말버릇은 이어진다.',
  '맹세의 깃대: 역대 맹주와 가주의 이름을 새긴 쇠 장대. 맨 끝 줄은 늘 비어 있다(다음 사람 자리). 20번에서 얻는다.',
  '합일: 서로 다른 세 가문의 가주(7단 Lv10)가 성당에서 하나가 된다(합체). 대표가 8단에 오르고 둘은 스민다. 두 가문은 다음 세대까지 잠든다.',
  '별지기: 별(세계)을 지켜보는 꿈씨 가족. 눈을 감지 마라, 끼어들지 마라, 본 것을 말하지 마라. 꿈돌이 · 꿈순이 · 꿈빛이 · 꿈결이.',
  '다음 세대의 장: 저쪽 탑의 꺼진 열 세계를 켜러 간다. 넘겨주기 전에 한 뼘 열린 문 앞에서 마지막 물결을 막는다.',
  '바닥 없는 갱도: 탑이 땅속으로 뻗은 뿌리. 멈춘 세계들의 지하실.'
];








var LINEAGE = {
  wed: ['{a}{과와} {b}{이가} 혼인했다.',
    '{a}{과와} {b}{은는} 막사 앞에서 서로의 이름을 불렀다. 그것으로 혼례가 되었다.',
    '잔치는 짧았다. 설거지는 새벽까지 이어졌다.',
    '{a}{과와} {b}{이가} 같은 모닥불을 쓰기로 했다. 축의금은 기합으로 받았다.'],
  part: ['{a}{과와} {b}{은는} 각자의 길을 가기로 했다.'],
  widow: ['{b}{을를} 먼저 보내고, {a}{은는} 홀로 남았다.'],
  gone: ['{a}{이가} 부대를 떠났다.'],
  fusepart: ['{b}{이가} 합일하던 날 곁을 떠나, {a}{은는} 함께한 날들을 마음에 묻었다.'],
  birth: ['{house}에 아이 {kid}{이가} 태어났다.',
    '울음소리가 막사 끝까지 들렸다. 밥 먹던 사람들이 숟가락을 내려놓고 귀를 기울였다.',
    '이름은 하루를 꼬박 고민해서 지었다. 깃대 맨 아랫줄에 새겼다.',
    '작은 손이 목검을 쥐었다 놓았다. 아직은 무겁다.'],
  death: ['{a}{이가} {at}에서 숨을 거두었다.',
    '{a}, {at}에서 짐을 내려놓다.',
    '{a}, {at}에서 마지막 걸음을 멈추다.',
    '{a}, {at}에서 쓰러지다. 품에는 식은 주먹밥이 하나 있었다.'],
  heir: ['{a}{이가} {b}의 뒤를 이었다.',
    '{a}{은는} {b}의 자리에 섰다. 손이 떨렸지만 깃발은 놓지 않았다.',
    '{b}의 이름은 깃대에 남고, 깃발은 {a}에게로 갔다.'],
  adopt: ['{a}{이가} {b}의 뒤를 잇는 양자가 되었다.',
    '피는 이어지지 않았다. 이름은 이어졌다.',
    '{a}{은는} 깃대에서 {b}의 이름을 찾아 소리 내어 읽었다. 그것으로 됐다.'],
  kin: ['먼 친척 {a}{이가} 소식을 듣고 찾아와 {b}의 자리를 이었다.',
    '얼굴도 모르던 친척이 왔다. 신발이 다 해졌다. {b}의 이름만은 정확히 알았다.'],
  fuse: ['{a}{이가} 두 가주를 받아들여 8단에 올랐다.'],
  fuseIn: ['{a}{이가} {b}에게 스며 하나가 되었다.'],
  fuseU: ['{house}{이가} 함께 8단에 올라 {union}{이가} 되었다.'],
  rename: ['{a}{이가} {b}{으로} 이름을 바꿨다.'],      // r10 social: 개명권 — {a} 옛 이름, {b} 새 이름 ({으로} 는 받침에 맞춰 으로/로, social.js 가 채운다)
  coffin: ['{a}{을를} 추모했다.'],
  revive: ['{a}{이가} 돌아왔다.'],

  will: ['{b}의 유언장을 펼쳤다. 「금고 비밀번호는 내 생일.」',
    '{b}의 유언은 한 줄이었다. 「다 못 했다. 미안하다. 뒤를 부탁한다.」',
    '{b}의 유언: 「밥은 먹고 해라.」 그게 전부였다.',
    '{b}의 마지막 부탁은 「밥은 거르지 마라.」였다.',
    '{b}의 유언장 뒷면에 한 줄 더. 「빚 문서는 금고에 있다. 힘내라.」',
    '{b}의 유언장은 빗물에 번져 있었다. 읽히는 건 한 줄뿐. 「미안하다.」'],

  deathNat: ['{a}{이가} 천수를 누리고 잠들었다.',
    '{a}{은는} 모닥불 곁에서 꾸벅 졸다가, 그대로 깨지 않았다.',
    '아침에 보니 {a}{은는} 깃대에 기댄 채 잠들어 있었다. 얼굴이 편안했다.',
    '{a}{은는} 오래 걸었다. 이제 훈수 두는 쪽으로 건너갔다.',
    '{a}{은는} 깃대의 제 이름을 한 번 짚어 보고, 조용히 눈을 감았다.'],
  adult: ['{a}{이가} 성년이 되어 가문원으로 싸움에 나선다.',
    '처음으로 제 몫의 보수를 받았다. 반은 부모에게 보냈다. 반은 하루 만에 먹었다.',
    '아이였던 손이 이제 제 몫의 무기를 쥔다. 키가 부쩍 컸다.',
    '막사에 모인 어른들이 한마디씩 거들었다. 「나 때는 열 살에 나갔다.」'],
  elder: ['{a}의 머리에 서리가 내렸다.',
    '요즘 아침이면 무릎을 한참 주무른다. 그래도 앞자리는 내주지 않는다.',
    '젊은 가문원들에게 옛 싸움 이야기를 한다. 「나 때는」으로 시작한다.',
    '눈가에 주름이 늘었다. 웃을 때 더 잘 보인다.'],
  ui: {

    age: {
      calName: '가문력',
      calHint: '모두 한 해씩 함께 나이를 먹는다.',
      elderCount: '노년에 든 이',
      elderWord: '노년', elderTitle: '노년. 수명이 다해 간다',
      elderHint: '수명이 다해 간다. 후계자를 미리 정해 둔다.',
      elderHint2: '후계자를 미리 정해 둔다.',
      adultHint: '세월은 모두에게 흐른다. 타고난 수명은 사람마다 다르다.',
      youngHint: '15살에 성년이 되어 가문원이 된다.',
      youngTag: '15살에 성년',
      natTitle: '천수',
      natAge: '향년 {n}. 오래 걸었다.',
      timeTitle: '세월',
      adultNote: '가문원이 되어 맹주를 따라 싸운다. 빈 가문이 있으면 가주로 보낼 수 있다.',
      adultSbNote: '옛 맹주 가문의 아이는 그 가문의 병과로 막사에서 기다린다.',      // 2.2.1
      elderHead: '머리에 서리가 내린 이',
      elderNote: '노년에는 공격, 마공이 조금 줄어든다. 후계자를 정해 둔다.',
      mnatTitle: '오래 함께한 이들이 잠들었다',
      mnatHead: '천수를 누리고 떠난 이',
      mnatNote: '이름은 영웅관의 추모 목록에 남는다.',
      birthYoung: '갓난아기다. 가계도에서 자라 15살에 가문원이 된다.',
      birthday: '{a}의 생일',
      newYear: ['한 해가 지났다', '새해다. 깃대의 이름을 한 번씩 읽었다', '해가 바뀌었다. 모두 한 살씩 먹었다']
    },
    fuseTag: '함께 오름',
    birthNote: '아이는 가계도에서 자라 15살에 가문원이 된다.',
    farewell: '보낸다',
    heirName: '이제 {b:은는} {heir:으로} 불린다.',
    heir: {
      ask: '누가 이 이름을 잇나?',
      childAsk: '{b:이가} {a}의 자리를 잇는다.',
      kinAsk: '{house}의 먼 친척이 {a}의 자리를 잇는다.',
      adoptAsk: '이 이름을 잇겠는가.',
      adoptWarn: '양자로 들이면 되돌릴 수 없다. 이 사람이 맹주가 되어 뒤를 잇는다.',
      childWarn: '정하면 되돌릴 수 없다.',
      adoptYes: '이 이름을 잇는다', childYes: '잇게 한다',
      kinHead: '먼 친척',
      kinNote: '옛 기록에만 남은 길이다.',
      none: '이을 사람이 없다.'
    },

    griefSay: {
      father: ['…아버지', '보고 계세요, 아버지', '제가 잇겠습니다', '아버지의 검은 제가 듭니다'],
      mother: ['…어머니', '보고 계세요, 어머니', '제가 잇겠습니다', '어머니의 집은 제가 맡습니다'],
      parent: ['…안 돼', '내 아이야', '왜 네가 먼저', '대신 갔어야 했다', '일어나라, 얘야'],
      spouse: ['…가지 마', '약속했잖아', '혼자 두지 마', '같이 가자 했잖아']
    },

    griefLine: {
      child: '{a:은는} {b}의 이름을 부르며 오래 서 있었다.',
      parent: '{a:은는} {b}의 이름을 끝내 부르지 못했다.',
      spouse: '{a:은는} 깃대에서 {b}의 이름을 찾아 오래 짚고 있었다.'
    },

    chronicle: { wed: '{a:와과} {b:이가} 혼인했다.', birth: '{a:이가} 태어났다.', death: '{a:이가} {at}에서 숨을 거두었다.', heir: '{a:이가} {b}의 뒤를 이었다.', adopt: '{a:이가} {b}의 집안에 들었다.', kin: '먼 친척 {a:이가} {b}의 자리를 이었다.', fuse: '{a:이가} 두 가주를 받아들여 8단에 올랐다.', fuseIn: '{a:이가} {b}에게 스며 하나가 되었다.', coffin: '{a:을를} 추모했다.', revive: '{a:이가} 돌아왔다.', part: '{a:와과} {b:이가} 헤어졌다.' },
  }
};

function linCamp(id, test, make) {
  var c = { id: id, when: {}, need: function (sv) { return !!(sv && sv.lin && test(sv)); } };
  Object.defineProperty(c, 'lines', { enumerable: true, get: function () { var sv = DS.G && DS.G.save; try { return sv && sv.lin ? make(sv) : []; } catch (x) { return []; } } });
  return c;
}
function linNm(sv, id) { return DS.linName ? DS.linName(sv, id) : ''; }
function linLast(sv, f) { var lg = (sv.lin && sv.lin.log) || []; for (var i = lg.length - 1; i >= 0; i--) if (f(lg[i])) return lg[i]; return null; }
function linHeirOfKid(sv) { var P = sv.lin.P; return linLast(sv, function (e) { return e.t === 'heir' && e.x && e.x.kind === 'kid' && P[e.a] && P[e.a].st === 'live'; }); }
function linKidLost(sv) { var P = sv.lin.P; return linLast(sv, function (e) { var p = e.t === 'death' && P[e.a]; return p && (p.pa || []).some(function (x) { return P[x] && P[x].st === 'live'; }); }); }
function linAdopted(sv) { var P = sv.lin.P; return linLast(sv, function (e) { return e.t === 'heir' && e.x && e.x.kind === 'adopt' && P[e.a] && P[e.a].st === 'live' && !(P[e.a].pa || []).some(function (x) { return P[x] && P[x].st === 'live'; }); }); }

CAMP.push.apply(CAMP, [
    linCamp('lg1', function (sv) { return !!linHeirOfKid(sv); }, function (sv) { var e = linHeirOfKid(sv), a = linNm(sv, e.a), b = linNm(sv, e.b);
      return [a + '의 손에 ' + b + '의 깃발이 들려 있다. 자루에 손때가 반질반질하다.', { w: a, t: '손자국이 딱 맞네. 손 크기도 물려받나 봐.' }, { w: '선대 ' + b, t: '무거우면 말해라. 자루 반대쪽은 비어 있다.' }]; }),
    linCamp('lg2', function (sv) { return !!linKidLost(sv); }, function (sv) { var e = linKidLost(sv), P = sv.lin.P, k = linNm(sv, e.a), par = (P[e.a].pa || []).filter(function (x) { return P[x] && P[x].st === 'live'; })[0], pn = linNm(sv, par);
      return ['막사 한쪽에 작은 이불이 개어져 있다. 아무도 치우자는 말을 하지 않는다.', DS.josa(pn, '은는') + ' 밤마다 마을 깃대에 새긴 ' + k + '의 이름을 손끝으로 짚는다.', '어느 밤부터 옆에 한 사람이 같이 섰다. 다음 밤에는 둘이 섰다.', '아무도 말은 하지 않았다.']; }),
    linCamp('lg3', function (sv) { return !!linAdopted(sv); }, function (sv) { var e = linAdopted(sv), a = linNm(sv, e.a), b = linNm(sv, e.b);
      return [DS.josa(a, '은는') + ' ' + b + '의 이름 앞에 한참 서 있었다.', { w: a, t: '피는 안 섞였습니다. 그래도 이 깃발은 제가 듭니다.' }, '바람이 없는데 깃발이 한 번 펄럭였다. 고개를 끄덕인 것 같았다.']; })
  ]);






var GEN = {
  confirm: {
    eyebrow: '{n}대째', title: '다음 세대의 장', lead: '넘겨주기 전에, 먼저 한 뼘 열린 문 앞에 선다.',
    flagH: '가주',
    flag: {
      hand: '평화가 끝날 때, {a}{이가} {b}에게 넘긴다.',
      cord: '{a}{이가} 떠나는 해, {b}에게 깃발을 넘긴다.',
      pick: '{a}{이가} 떠나는 해, 이을 이를 고른다.',
      keep: '{a}{이가} 그대로 맡는다.',
      nokid: '넘겨받을 아이가 없다. {a}{이가} 맡는다.',
      late: '{a}{은는} 곧 천수를 맞는다.'
    },
    leaveH: '떠난다 ({yw}라면)', leave: { none: '없다. 모두 {yw}{을를} 넘긴다.', more: ' · {k} 더', head: '(가주)' },
    growH: '자란다',
    tail: '적은 더 강하다. 32화에서 이기면 앞의 싸움은 건너뛸 수 있다.',
    yes: '문 앞으로 간다', no: '아직'
  },
  pass: {
    top: '{n}대째, 가문력 {y0}년 → {y1}년', title: '{yw}', who: '가주 {a}',
    open: ['{n}대째는 물결을 {ww} 막았다.', '어스름은 {yw} 동안 문 앞에 오지 못한다.'], open0: ['{n}대째의 물결은 금방 넘쳤다.', '그래도 문 앞은 {yw} 동안 조용하다.'],      // 2.8 창의 첫 줄
    line: {
      adult: '{a}{이가} 열다섯이 되어 가문원이 되었다.',
      adultN: '{a}{이가} 가문원이 되었다.',
      adultSb: '{a}{이가} 열다섯이 되어 막사에 들었다.',      // 2.2.1: 옛 맹주 가문의 아이
      wait: '{a}{은는} 집에서 때를 기다린다.',
      elder: '{a}의 머리에 서리가 내렸다.',
      die: { pick: ['{a}{이가} 눈을 감았다.', '{a}{이가} 마지막 겨울을 넘기지 못했다.', '{a}{이가} 선대 곁으로 건너갔다.', '{a}{이가} 잠든 채 깨지 않았다.'] },
      dieWord: '{a}{이가} {w}.',
      dieKin: ['가주의 짝 {a}{이가} 눈을 감았다.', '{b}{은는} 그 이름을 오래 불렀다.', '밥상에는 수저가 두 벌 그대로였다.'],
      dieTwice: '{a}{이가} 다시 떠났다. 이번에는 돌아오지 않는다.',
      cordTie: '{a}{이가} {b}의 손에 깃발을 쥐여 주었다.',
      end: ['{yw}{이가} 지났다.', '떠난 이 {d} · 가문원이 된 아이 {k}']
    },
    seat: {
      died: '{f}의 {a}{이가} 눈을 감았다.', age: '향년 {age}.',
      ask: '누가 {f}{을를} 잇는가', other: '다른 이 ▸',
      soon: '곧 떠난다', young: '{k} 해 뒤 어른', back: '돌아온 자 · 되찾는다',
      done: ['{a}{이가} 눈을 감았다. 향년 {age}.', '{b}{이가} {f}{을를} 이었다.']
    },
    head: {
      died: '가주 {a}{이가} 짐을 내려놓았다.',
      cord: ['지난겨울 {b}의 손에', '깃발을 쥐여 두었다.'],
      nocord: ['{b}{은는} {a}의 이름을 부르며', '오래 서 있었다.'],
      nokid: '{a}{은는} 끝내 아이를 보지 못했다. 이름은 지어 두었다.',
      ask: '누가 가주가 되는가', cordTag: '깃발을 받았다',
      done: ['가주 {a}{이가} 눈을 감았다. 향년 {age}.', '{b}{이가} 가주가 되었다.', '이제 {c}.']
    }
  },
  hand: {
    when: '{y}년 겨울', grey: '{a}의 머리가 다 셌다.', ask: '누구에게 집안을 맡기는가',
    tie: ['{a}{이가} {b}의 손에', '깃발을 쥐여 주었다.'],
    say: { pick: [{ w: '{a}', t: ['깃발은 무겁다.', '들 만하다. 해 보니 그렇더라.'] }, { w: '{a}', t: ['다 못 했다. 미안하다.', '뒤를 부탁한다.'] }, { w: '{a}', t: ['무거우면 옆을 봐라.', '나는 옆에 있을 거다.'] }, { w: '{a}', t: ['밥은 먹고 해라.', '…그게 다다.'] }] },
    done: ['{b}{이가} 가주가 되었다.', '이제 {c}.', '{a}{은는} 가문원으로 곁에 남는다.'],
    go: '계속'
  },



  king: {
    come: { pick: [['문 앞에 검은 갑옷이 서 있다. 투구 속에는 아무도 없다.', '{yw} 동안 먼지 하나 안 앉았다.'], '{yw} 만에 문이 저절로 한 뼘 더 열렸다. 빈 갑옷이 걸어 나왔다.', '빈 갑옷이 또 왔다. 대마다 그랬듯이 인사부터 한다.'] },
    shade: { pick: ['김철수의 얼굴을 빌린 그림자가 길을 막았다. 이마 띠를 거꾸로 맸다.', '낯익은 얼굴이 혼자 서 있다. 진짜는 지금 회관에서 낮잠을 잔다.'] },
    shadeDawn: { pick: [{ w: '김철수', t: ['저게 나냐. 나는 저렇게 안 섰다.', '…저렇게 섰었나.'] }, { w: '김철수', t: ['또 내 얼굴이냐.', '빌려 갔으면 옆에 누구라도 세워 놔라.'] }] },
    hold: '빈 갑옷 속에 작은 불빛들이 걸려 있다. 이름이다. 우리 집 글씨다.',
    first: { w: '어스름의 왕', t: ['빈 방이 있길래', '들어왔을 뿐입니다.'] },      // 2대째, 돌아온 왕의 첫 말. 앞의 왕은 반말이었다. 이것은 존댓말이다
    say: { pick: [{ w: '어스름의 왕', t: ['{a}. 이 이름, 요즘 안 부르시더군요.', '그래서 제가 입어 봤습니다.'] }, { w: '어스름의 왕', t: ['「나야, {a}.」', '…속으셨습니까? 목소리가 참 마음에 듭니다.'] }, { w: '어스름의 왕', t: ['댁에서 떠난 분들입니다.', '안 부르는 이름은 다 제게 옵니다.', '돌려 드릴 주소를 몰라서요.'] }, { w: '어스름의 왕', t: ['{yw}면 잊기에 넉넉하지요.', '보십시오. 이만큼입니다.'] }] },
    empty: '빈 갑옷은 이번에 정말로 비었다. 걸음마다 텅텅 소리가 난다.',
    emptySay: { w: '어스름의 왕', t: ['맡은 이름이 없군요.', '그럼 맹주님 이름을 기다리지요.'] },
    dawn: { pick: [{ w: '김철수', t: ['불러라. 부르면 온다.', '나도 누가 불러서 나왔다.'] }, { w: '김철수', t: ['우리 사람 이름은 우리가 부른다.', '크게 불러라. 문은 열려 있다.'] }] },
    dawnEmpty: { w: '김철수', t: ['잃은 사람이 없는 대다.', '…잘했다. 정말 잘했다.'] },
    head: { pick: [{ w: '{h}', t: ['다 부르겠습니다.', '한 분도 안 빼고 부르겠습니다.'] }, { w: '{h}', t: ['그 이름은 빌려 드린 적이 없습니다.', '돌려받겠습니다.'] }] },
    headEmpty: { w: '{h}', t: ['이번 대에는 드릴 이름이 없습니다.', '빈손으로 돌아가십시오.'] }
  },
  close: {
    open: ['{n}대째가 문 앞에 섰다.', '빈 갑옷이 무릎을 꿇었다. 속에서 바람 소리가 났다.'],
    call: '갑옷에 걸려 있던 이름을 하나씩 불렀다.',
    light: { pick: ['부를 때마다 갑옷 속의 불빛이 하나씩 걸어 나왔다.', ['이름 하나에 불빛 하나. 하늘로 올라가다가', '한 번씩 뒤를 돌아보았다.'], '부를 때마다 갑옷이 가벼워졌다. 마지막에는 바람에 덜컹거렸다.'] },
    thank: { pick: ['풀려난 빛 하나가 {a}의 목소리로 웃었다.', ['빛 하나가 멈칫하더니 {a}의 목소리를 냈다.', '「…내 목소리, 거기까지 들려?」'], ['마지막 빛이 {a}의 목소리로 대답했다.', '「여기 있어.」']] },      // 풀려난 이름의 한마디. {a} 이 대에 떠난 이 (관에서 대답이 없던 이는 빼고)
    peace: ['{p}대째가 막은 물결 {ww}.', '그 {yw}의 평화가 끝났다.'], peace0: ['{p}대째가 지킨 {yw}의 평화가 끝났다.'],      // 2.8: 이 대를 연 마지막 물결
    flee: { pick: [['갑옷이 와르르 무너졌다. 빈 투구 하나가 문틈으로 굴러갔다.', { w: '어스름의 왕', t: ['문 앞에서 또 뵙겠습니다.', '몇 해 뒤일지는 물결이 정하겠지요.'] }],
                   ['갑옷이 스스로 투구를 주워 썼다. 꾸벅 인사했다.', { w: '어스름의 왕', t: ['여러분은 부르고, 세상은 잊습니다.', '저는 기다리기만 하면 됩니다.'] }],
                   ['빈 장갑 하나가 문틈에서 손을 흔들었다.', { w: '어스름의 왕', t: ['부른 이름보다 안 부른 이름이', '늘 많습니다.'] }],
                   ['갑옷은 무너지는 척하다가 문틈으로 숨었다.', { w: '어스름의 왕', t: ['오늘은 다 부르셨군요.', '내일도 부르시겠습니까?'] }]] },
    deep: { pick: ['굴러가는 투구 안쪽이 잠깐 보였다. 하루하루 금을 그은 자국이 빽빽했다.', ['투구 안쪽 맨 끝에 작은 글씨가 있었다.', '읽기 전에 투구가 닫혔다.'],
                   ['이번에는 투구 안쪽의 글씨를 읽었다.', '「다음 분께. 문은 열어 두세요.」', '저쪽 탑에 혼자 서 있던 사람의 글씨였다.', { w: '어스름의 왕', t: ['그래서 열어 두었습니다.', '시키신 대로요.', '…제가 뭘 잘못 읽었습니까?'] }],
                   '투구 안쪽의 글씨는 이제 다들 외운다. 「다음 분께. 문은 열어 두세요.」'] },      // 3대째부터 차례로 (5대째에 글씨를 읽는다). 엔딩의 「다음 분.」과 이어진다


    streets: [
      { place: '대전역', id: 3, wait: '기차가 서 있다. 창문에 아이가 그리다 만 동그라미가 있다.',
        hint: { a: '억쇠가 어귀에서 역 쪽으로 등을 돌려 놓았다.', b: '억쇠가 걷다 말고 지게를 내려놓았다. 승강장에 뭔가 떨어져 있다.' },
        a: ['대전역 시계가 한 칸 갔다. 기차가 움직이자 아이가 창문에 동그라미를 마저 그렸다.', '기차 안의 아이', '엄마, 저 불 또 보여! 아까부터 우릴 따라와!', '전민동 어귀에 앉은 억쇠가 기차를 따라 등을 천천히 돌리고 있었다.'],
        b: ['대전역 시계가 한 칸 갔다. 막 떠나려던 기차 옆으로 억쇠가 지게를 지고 달렸다.', '억쇠', '기차 좀 세워 봐유! 저 꼬마가 가방을 놓고 갔슈!', '창문으로 아이가 손을 내밀었다. 지게 한가운데 노란 책가방 하나가 달랑 매달려 있었다.'],
        none: ['대전역 시계가 한 칸 갔다. 아이가 창문에 동그라미를 마저 그렸다.', '기차 안의 아이', '봐, 엄마. 여기에 귀 두 개만 붙이면 돼.', '토끼 한 마리가 기차를 타고 대전을 떠났다.'] },
      { place: '유성온천', id: 13, wait: '발을 담근 할아버지 무릎 위에 김 한 줄기가 멈춰 있다.',
        hint: { a: '왕릉을 지킨 요리사가 국자를 들고 온천으로 향했다.', b: '왕릉에서 밤을 샜다. 발만 잠깐 담그고 가자.' },
        a: ['유성온천에 다시 김이 올랐다. 왕릉에서 밤을 새운 요리사가 맨 먼저 발을 담갔다.', '요리사', '아이고, 시원하다. …어르신, 왜 다들 발을 빼세요?', '손에 든 국자를 보고 국을 끓이는 줄 알았단다.'],
        b: ['왕릉에서 밤을 새우고 돌아오니 유성온천에 다시 김이 올랐다.', '발을 담근 할아버지', '자다 물에 빠지겠어. 이리 기대. 이번엔 내가 봐 줄게.', '눈을 뜨니 해가 높았다. 할아버지의 한쪽 어깨가 푹 젖어 있었다.'],
        none: ['유성온천에서 김이 피어올랐다. 할아버지 입에서 긴 한숨이 나왔다.', '발을 담근 할아버지', '어휴, 이제야 발이 좀 녹네.', '옆에 앉은 사람들이 한꺼번에 발가락을 꼼지락거렸다.'] },
      { place: '중앙시장', id: 24, wait: '가게 문이 반쯤 열려 있다. 아이가 깨진 접시를 들고 서 있다.',
        hint: { a: '보리가 아이 앞에 앉았다. 자기가 들었던 말을 해 주려나 보다.', b: '보리가 속상할 때는 솔직히 말하기로 한 약속을 떠올렸다.' },
        a: ['중앙시장 문이 마저 열렸다. 아이가 깨진 접시를 내밀자 보리가 조각 하나를 집었다.', '보리', '괜찮아. 나도 누가 그렇게 말해 줬어. 근데 이 꽃무늬 참 예쁘다.', '둘은 조각을 주워 화분에 붙였다. 봄이 오기 전에 꽃이 피었다.'],
        b: ['중앙시장 문이 마저 열렸다. 아끼던 접시가 깨졌다. 보리가 입을 열었다.', '보리', '나 지금 좀 속상해. …가지 마. 너랑 고른 거라 더 그랬어.', '아이가 보리 옆에 쪼그려 앉았다. 둘이서 꽃무늬를 하나씩 맞췄다.'],
        none: ['중앙시장 문이 마저 열렸다. 깨진 접시 조각을 아이가 하나씩 주웠다.', '시장 아주머니', '잠깐. 그 조각은 저기 붙이면 딱 맞겠다.', '가게 앞 화분에 꽃무늬가 하나 늘었다.'] },
      { place: '갑천 징검다리', id: 3, wait: '징검다리 한가운데서 빨간 장화 한 짝이 물 위에 떠 있다.',
        hint: { a: '어귀에 앉은 억쇠가 등불을 물 쪽으로 낮췄다.', b: '우리와 걷던 억쇠가 지게를 벗고 소매를 걷었다.' },
        a: ['갑천이 흐르기 시작했다. 억쇠가 어귀에서 등을 낮추자 물 위에 빨간 점이 보였다.', '억쇠', '저기유! 저 오리가 물고 가유!', '오리 뒤에는 오리 새끼 여섯 마리와 장화 주인이 줄을 지어 헤엄치고 있었다.'],
        b: ['갑천이 흐르기 시작했다. 억쇠가 지게를 물에 담갔다가 천천히 들어 올렸다.', '억쇠', '장화 한 짝 맞쥬? 딸려 온 건 어쩐대유?', '오리 새끼 여섯 마리가 지게를 타고 징검다리를 건넜다.'],
        none: ['갑천이 흐르기 시작했다. 장화 한 짝이 물살을 타고 내려갔다.', '장화 주인', '잡았다! …어, 너는 왜 여기 있어?', '장화 속에서 오리 새끼 한 마리가 고개를 내밀었다.'] },
      { place: '한밭수목원', id: 13, wait: '나뭇잎 끝에 물방울이 매달려 있다. 바로 아래에 빈 벤치가 있다.',
        hint: { a: '밤 당번을 마친 요리사가 빈 벤치를 보고 하품했다.', b: '밤마다 왕릉에 들렀더니 오늘은 마루가 우리를 찾아왔다.' },
        a: ['한밭수목원에 이슬이 떨어졌다. 왕릉에서 밤을 샌 요리사가 벤치에 누웠다.', '요리사', '국자는 여기 둘 테니 다음 사람 오면 깨워 줘요.', '다음 사람은 국자만 살짝 빼 갔다. 빈손에 따뜻한 군밤 한 알을 쥐여 줬다.'],
        b: ['한밭수목원에 이슬이 떨어졌다. 벤치에 맹주가 밤마다 왕릉에 들고 가던 베개가 있었다.', '마루', '짐이 자는 동안 너는 언제 잤느냐. 자, 오늘 밤은 내가 서마.', '맹주가 눈을 감았다. 마루가 발끝으로 조용히 낙엽을 밀어 냈다.'],
        none: ['한밭수목원에 이슬이 떨어졌다. 벤치 아래에서 고양이가 튀어나왔다.', '공원지기', '잘 잤니? 난 네가 거기 있는 줄도 몰랐다.', '고양이가 빈 벤치 위로 올라가 다시 잠들었다.'] },
      { place: '으능정이', id: 24, wait: '하늘길 아래 빵집. 문에 달린 종이 비스듬히 떠 있다.',
        hint: { a: '보리가 늦는 아이 몫으로 빵을 반 갈라 두었다.', b: '보리가 문밖을 내다봤다. 오늘도 아이가 늦는다.' },
        a: ['으능정이 빵집 문에서 딸랑 소리가 났다. 문밖에 지각한 아이가 서 있었다.', '보리', '늦어도 괜찮아. 여기 네 몫 남겨 놨어.', '아이가 반쪽 남은 튀김소보루를 또 반으로 갈랐다. 문 뒤에 동생이 숨어 있었다.'],
        b: ['으능정이 빵집 문에서 딸랑 소리가 났다. 늦은 아이가 눈치를 살폈다.', '보리', '기다리다가 화났지. 그래서 네 빵을 한 입 먹었어.', '아이가 빵을 돌려 보더니 웃었다. 「언니, 이건 세 입인데요.」'],
        none: ['으능정이 빵집 문에서 딸랑 소리가 났다. 아이가 빵 봉지를 끌어안았다.', '빵집 아이', '따뜻해! 아까 구운 거 맞죠?', '봉지를 열자 고소한 냄새가 한꺼번에 골목으로 퍼졌다.'] },
      { place: '엑스포다리', id: 3, wait: '다리 위에서 자전거 두 바퀴가 나란히 공중에 떠 있다.',
        hint: { a: '어귀에 앉은 억쇠가 자전거를 비출 준비를 한다.', b: '함께 걷던 억쇠의 지게에서 달그락 소리가 났다.' },
        a: ['엑스포다리에 자전거가 턱 내려앉았다. 억쇠가 어귀에서 등을 비췄다.', '자전거 탄 아이', '아빠, 이제 뒤에서 안 잡아 줘도 돼!', '그림자가 하나였다. 아빠는 벌써 다리 저 끝에서 두 손을 흔들고 있었다.'],
        b: ['엑스포다리에 자전거가 턱 내려앉았다. 억쇠의 지게에서 작은 바퀴 두 개가 굴러 나왔다.', '억쇠', '이제 이거 안 달아도 돼유? 그럼 지가 써도 될까유?', '그날부터 억쇠의 지게는 내리막에서 누구보다 빨랐다.'],
        none: ['엑스포다리에 자전거가 턱 내려앉았다. 아이가 힘껏 페달을 밟았다.', '자전거 탄 아이', '아빠, 나 혼자 왔어!', '아빠가 달려왔다. 아이는 아직 멈추는 법을 몰랐다.'] },
      { place: '전민동 중앙광장', id: 24, wait: '둥근 광장에 아이들이 두 팔을 벌리고 서 있다. 술래의 손끝이 닿기 직전이다.',
        hint: { a: '보리가 머뭇거렸다. 이번에는 아이들이 먼저 손을 내밀었다.', b: '보리가 아이들 앞에 섰다. 얼마나 기다렸는지 물어볼 참이다.' },
        a: ['마지막 별이 켜졌다. 전민동 중앙광장에서 술래가 보리의 손끝을 쳤다. 「땡!」', '보리', '얘들아, 나도 그냥 끼워 주는 거야?', '「그럼요.」 아이들이 보리의 손을 잡았다. 저쪽 별 열 개가 다 켜졌다.'],
        b: ['마지막 별이 켜졌다. 전민동 중앙광장에서 술래가 보리의 손끝을 쳤다. 「땡!」', '보리', '나 때문에 오래 기다렸지? 화났으면 화났다고 해도 돼.', '「엄청요! 그러니까 한 판 더 해요.」 저쪽 별 열 개가 다 켜졌다.'],
        none: ['마지막 별이 켜졌다. 전민동 중앙광장에서 술래가 아이의 손끝을 쳤다. 「땡!」', '술래', '하나, 둘… 열! 이제 다 있네.', '제일 늦게 풀려난 아이가 다음 술래를 맡았다. 저쪽 별 열 개가 다 켜졌다.'] }
    ],
    watch: [
      ['저쪽 별 열 개가 밤새 환했다. 한빛탑 문밖에 작은 의자가 하나 더 놓였다.', '문을 지키는 아이', '옆에 앉아도 돼요? 혼자 있으면 자꾸 졸려서요.', '둘이 꾸벅꾸벅 졸았다. 아침에 보니 어깨마다 담요가 한 장씩 덮여 있었다.'],
      ['저쪽 별 열 개가 다 보였다. 전민동 회관 지붕에 누가 유리창을 달았다.', '회관 할머니', '비는 새고 별은 봐야겠고. 이게 딱이지.', '바닥에서 빗물을 받던 양동이는 오늘부터 꽃병이 됐다.'],
      ['별 열 개가 모두 밝았다. 한빛탑에서 아침 당번을 부르자 사방에서 발소리가 났다.', '아침 당번', '저기요, 교대하러 왔는데요. 줄이 어디까지예요?', '맨 뒤에 선 사람이 손을 들었다. 갑천 건너편이었다.']
    ],
    more: ' 그 밖에도 {k}.',
    back: '문 너머에서 한 줄이 돌아왔다.',
    wait: { pick: ['…가는 중이다.', '…종소리는 들었다.', '…다섯 분만 더.'] },
    twice: '돌아오지 않고 깃대에만 남은 이. {list}.',
    none: '이번 대에는 부를 이름이 늘지 않았다.',
    noneFlee: '빈 갑옷은 빈손으로 왔다가 빈손으로 돌아갔다. 문은 살살 닫고 갔다.'
  },
  mem: {
    own: { stop: '{a}{이가} 걸음을 멈췄다. 여기였다.', say: { pick: [{ w: '{a}', t: ['…여기서 넘어졌지.', '이번엔 안 넘어진다.'] }, { w: '{a}', t: ['…바닥이 차가웠던 게 기억난다.'] }, { w: '{a}', t: ['…그때 누가 나를 끌어냈더라.'] }] } },
    first: { stop: ['{a}{이가} 걸음을 멈췄다.', '처음 같이 걸은 길이다.'], say: { w: '{a}', t: ['…그때는 다 젊었다.', '이제는 나만 젊다.'] } },
    saw: { w: '{a}', t: ['…{b}{이가} 여기서 쓰러졌다.', '내가 봤다.'] },
    elder: { w: '{a}', t: ['…{b}{은는} 여기서', '내 앞에 섰다.'] },
    heir: { w: '{a}', t: ['…{b}의 이름을', '여기서 한 번 부른다.'] }
  },
  card: { back: '돌아온 자, 한때 {f} {t}단', backM: '돌아온 자', hand: '집안을 맡긴 이, 한때 가주', twice: '두 번 떠난 이' },
  intro: ['회관 지붕 구멍으로 저쪽 하늘이 보인다. 별 둘이 켜졌다. 여덟이 남았다.', '아이가 물었다. 「저기도 대전이래요. 남은 동네는 누가 땡 해 줘요?」',
    '다음 세대의 장을 열면 먼저 문 앞에서 마지막 물결을 막는다.', '평화가 흐르는 동안 아이들이 자라고, 떠난 이들의 이름은 기록에 남는다.'],
  introNote: '부대 탭 맨 위에서 연다. 서두를 것은 없다.',
  up: '평화의 창을 닫은 뒤에 올릴 수 있다.'
};



var PROLOGUE = [
    '대전 유성구 전민동. 회관에 점심상이 막 차려졌다.',
    W('윤슬', '아아, 전민동 마을 방송입니다. 어젯밤 하늘에 금이 갔습니다.'),
    W('윤슬', '땅도 밤새 흔들립니다. 빨래 걷으시고, 국그릇은 꼭 잡고 드세요.'),
    fx('shake', '회관 지붕이 와장창 뚫렸다. 점심상 한가운데 사람이 떨어졌다.'),
    H('늦었다!'),
    '모두 벽시계를 보았다. 열두 시 십 분이었다.',
    W('회관 할머니', '점심 이제 시작인디.'),
    H('여기가 어딥니까.'),
    W('윤슬', '전민동이요. 어디 가시던 길인데요?'),
    '그 사람은 대답하려다가 말았다. 뛰고 있었던 것만 기억났다.',
    '주머니에 젖은 종이가 한 장 있었다. 다 번지고 「간」 한 글자만 남았다.',
    H('급한 길이었습니다. 어디로, 왜 뛰었는지를 모르겠습니다.'),
    W('회관 할머니', '이름은?'),
    H('{hero}입니다. …생각나는 건 그것뿐입니다.'),
    W('회관 할머니', '{hero}. 좋은 이름이네. 깃발 들었으니, 그럼 맹주여.'),
    H('맹주가 뭡니까?'),
    W('회관 할머니', '제일 먼저 뛰어가는 사람. 지난 맹주는 뛰다가 무릎이 나가서 그만뒀어.'),
    W('윤슬', '이천 년 전에 문을 닫은 김철수 맹주님, 모르세요? 옛날이야기요.'),
    H('모릅니다. 저는 제 이름밖에 모릅니다.'),
    '그렇게 맹주가 되었다. 손에는 무늬 하나 없는 깃발을 꼭 쥐고 있었다.',
    '숟가락이 천천히 떠올랐다. 국이 따라 떠올랐다. 국그릇도 따라갔다.',
    pic('riverUp', W('윤슬', '저기요. 갑천이 하늘로 가는데요?')),
    H('점심은 다녀와서 먹겠습니다.'),
    M('준비되면 마을 위쪽 출구로 나가세요. 왼쪽 아래를 누른 채 끌면 이동, 적을 누르면 공격.')
  ];

DS.LORE = {

  prologue: PROLOGUE, prologueR: PROLOGUE.slice(),
  ending: [],      // 엔딩 글은 story2.js ('{fallen}' 자리를 story.js 가 채운다)
  after: '회관 벽의 당번표가 길어졌다. 이제 다음 세대가 저쪽 별을 켜러 간다.',
  cast: CAST, boss: BOSS, fuse: FUSE, campAll: CAMP, pit: PIT,

  campHush: { 3: 1, 5: 1, 6: 1, 8: 1, 14: 1, 15: 1, 16: 1, 18: 1, 19: 1, 20: 1, 23: 1, 24: 1, 26: 1, 27: 1, 28: 1, 31: 1 },
  npc: npc, npcStage: stageOf, folk: FOLK, origin: ORIGIN, bounty: BOUNTY, bountyTalk: bountyTalk,
  glossary: GLOSSARY,
  lineage: LINEAGE,

  person: {
    tabHint: '맹주와 가주, 막사, 가문원 모두. 누르면 인물 정보.',
    young: '어린', long: '장수',
    canWed: '맹주가 혼인할 수 있다', candN: '배우자 후보', wedRule: '아이는 해마다 확률로 태어난다', marriedNote: '맹주는 혼인했다',
    wedListHint: '아이의 등급은 배우자 등급을 닮는다', noCand: '지금 맞을 수 있는 사람이 없다', kidPot: '아이',
    tipTitle: '맹주가 혼인할 수 있다', tipSub: '인물 탭에서 배우자 후보 확인',
    seatBar: '맹주를 따른다면', seatFol: '가문원 자리에서', seatSb: '같은 병과 가주가 되면', seatFlag: '가주 자리에서', scaleNote: '같은 레벨 기준 0~100',
    cmpTitle: '비교할 사람', cmpHint: '고른 사람을 이 자리에 놓고 겹쳐 비교', curWho: '지금 가주', curFol: '지금 가문원', candWho: '후보', pickCmpHint: '후보 줄의 「비교」로 겹쳐 본다',
    wedHead: '혼인', notYet: '아직 혼인하지 않았다', cantWed: '지금은 혼인할 수 없다', seeCand: '배우자 후보 보기',
    wedYear: '혼인한 해', together: '함께한 해', kids: '아이', nextBirth: '다음 해 아이', birthNext: '다음 해 아이', birthNone: '출산 가능성 없음',
    hi: '높음', mid: '보통', lo: '낮음', wedFade: '해가 갈수록, 아이가 늘수록 드물어진다',
    rules: ['아이는 해마다 확률로 태어난다', '아이의 등급은 배우자 등급을 닮는다', '해가 갈수록, 아이가 늘수록 드물어진다']
  },
  gen: GEN,      // 3.3.0 다음 세대의 장
  age: { deathNat: LINEAGE.deathNat, adult: LINEAGE.adult, elder: LINEAGE.elder }      // r6 나이: age.js 가 읽는 자리 (같은 글)
};

Object.defineProperty(DS.LORE, 'camp', { enumerable: true, get: function () {
  var sv = DS.G && DS.G.save;
  return CAMP.filter(function (c) {
    try { if (c.need && !(sv && c.need(sv))) return false; return !DS.storyCastOK || DS.storyCastOK(c.lines, sv); } catch (x) { return false; }
  }).map(function (c) {      // 4.0: 줄은 지금 판에 맞춰서 (story.js DS.storyFit — 지금 대장 이름·이 판에 없는 사람)
    if (!DS.storyFit) return c;
    var w = Object.create(c); Object.defineProperty(w, 'lines', { enumerable: true, get: function () { return DS.storyFit(c.lines, sv); } }); return w;
  });
} });
})();










var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var K = DS.HANDS, V = K.V, H = K.H, C = K.C, A = K.A, Own = K.Own, S = K.S, G = K.G, P = K.P, B = K.B, W = K.W, M = K.M, X = K.X, pic = K.pic, fx = K.fx, card = K.card;      // 줄을 만드는 손은 lore.js


var SCN = {
  1: {
  title: '강이 하늘로 흐른다',
  ask: '하늘로 떨어지는 방앗간을 어떻게 붙들까?',
  ans: '손을 놓아도 될 때까지 다 같이 잡았다.',
  intro: [
    card('1막', '떨어지는 세계', pic('riverUp', '갑천이 통째로 일어나 하늘의 구멍으로 쏟아져 올라가고 있었다.')),
    '물고기가 가고 나룻배가 갔다. 소 한 마리는 거꾸로 떠서 풀을 씹었다.',
    W('윤슬', '저 소는 왜 안 무서워해요?'),
    B('grok', '쟤는 원래 저래유! 그보다 여기 좀!'),
    '덩치 큰 사내가 땅에 무릎까지 박혀 밧줄을 쥐고 있었다.',
    pic('riverUp', '밧줄 끝에는 방앗간이 거꾸로 매달려 있었다. 쿵덕. 쿵덕.'),
    B('grok', '방앗간 하는 만석이유! 안에 우리 집사람이 있슈!'),
    W('만석의 아내', '찧던 건 마저 찧어야쥬!'),
    H('줄을 저한테 주십시오.'),
    B('grok', '못 줘유! 손이 안 펴져유!'),
    '새까만 것이 만석의 어깨에 올라앉아 손가락을 하나하나 누르고 있었다.',
    W('회관 할머니', '저게 어스름이여. 혼자 오래 버티면 와서 앉어.'),
    '어스름이 우리를 보더니, 만석의 남은 주먹을 번쩍 들었다. 만석이 더 놀랐다.',
    '강물에서도 까만 방울이 떨어져, 병사처럼 벌떡 일어나 길을 막았다.',
    H('제가 하겠습니다. 다들 물러나세요. 떨어지는 건 아까 해 봤습니다.')
  ],
  outro: [
    '깃대가 만석의 어깨에 앉은 어스름을 후려쳤다. 까만 것이 연기처럼 터졌다.',
    fx('shake', '눌려 있던 손이 확 펴졌다. 밧줄이 풀려 나가고 방앗간이 솟았다.'),
    '맹주가 뛰어올라 밧줄 끝을 받았다. 두 발이 땅에서 떨어졌다.',
    '윤슬이 맹주의 허리를, 할머니가 윤슬을, 물러났던 동네가 할머니를 잡았다.',
    B('grok', '…안 놓쳤네. 지가 놨는디, 안 놓쳤네.'),
    '방앗간이 쿵 내려앉고 문이 열렸다. 떡이 다 되어 있었다.',
    '절구 바닥에서 고리 하나가 날아와 깃대에 저절로 걸렸다. 짤랑.',
    W('윤슬', '저거 한빛탑에 감겨 있던 고리예요! 어젯밤에 열 개가 다 날아갔어요.'),
    H('그럼 도로 걸어야겠군요. 열 개 다 찾겠습니다.'),
    card('선대', '이천 년 전 문 앞을 지킨 열 사람', S('own', '바람도 없는데 깃발이 펴졌다. 그 아래 푸른 사람이 서 있었다.')),
    W('회관 할머니', '이천 년 전에 문을 막은 어른이여. 죽어서도 고리를 지켰구먼.'),
    Own({
      inf: '그 깃발, 무겁지. …들 만하냐.',
      cav: '고개 들어라. 깃발이 땅을 본다.',
      fly: '와. 그 깃발을 또 보네. 느낌 이상하다.',
      mar: '악! 깃발 똑바로 든다는 것이다!',
      pike: '그 깃발. …어디서 났나.',
      arc: '야. 그거 아무나 드는 깃발 아니야.',
      cle: '그 깃발은 다친 사람이 들면 안 돼요. 손 봐요.',
      mon: '입 모양을 보고 듣습니다. 그 깃발은 제가 압니다.',
      mag: '무늬 없는 깃발. 책 맨 뒷장에 딱 한 번 나와요.',
      sha: '놀랐지? 나도 놀랐어. 그 깃발 때문에.'
    }),
    H('이 깃발을 아십니까. 저는 제가 왜 들고 있는지 모릅니다.'),
    '푸른 사람은 대답하려다가 맹주의 신발을 보았다. 뛰느라 다 해져 있었다.',
    Own({
      inf: '천천히 알아라. 고리를 다 찾아라. 하나에 한 사람씩, 우리가 있다.',
      cav: '알 때까지 같이 간다. 고리마다 우리가 한 사람씩 붙어 있다.',
      fly: '느낌이 오면 말해 줄게. 고리마다 우리가 한 사람씩 있어.',
      mar: '악! 차차 안다는 것이다! 고리 하나에 한 명, 모두 열이라는 것이다!',
      pike: '…나중에. 고리부터 찾아라. 하나에 한 사람씩 기다린다.',
      arc: '때 되면 알아. 고리부터 찾아. 하나에 한 사람씩, 우리가 붙어 있어.',
      cle: '밥부터 먹고 찾아요. 고리마다 우리가 한 사람씩 있어요.',
      mon: '아직은 말씀드릴 수 없습니다. 고리마다 저희가 한 사람씩 있습니다.',
      mag: '그 뒷장은 나중에 같이 읽어요. 고리마다 우리가 한 사람씩 있어요.',
      sha: '알면 무서울 텐데. 고리마다 우리가 하나씩 숨어 있어. 놀라지 마.'
    }),
    '고리가 짤랑 울리자 맹주의 전화도 울렸다. 「선대」라는 방에 방금 그 말이 그대로 적혀 있었다.',
    W('윤슬', '어르신, 한 번만 더 말씀해 보세요. 와, 고리가 울릴 때마다 글자가 떠요!'),
    S('own', '푸른 사람은 제 오른쪽을 한 사람만큼 비워 두고 섰다.', {house: 'inf'}),
    W('윤슬', '근데 고리가 열 개 다 날아갔는데, 탑은 어떻게 서 있어요?'),
    '이번에는 글자가 안 떴다. 푸른 사람은 한빛탑을 오래 보기만 했다.',
    pic('skyWorlds', B('grok', '저 구멍 너머가 우리 대전이유. 어젯밤에 깨져서, 한 조각씩 떨어져유.')),
    pic('skyWorlds', '거기에도 대전이 있었다. 탑도 다리도 똑같은데 전부 거꾸로였다.'),
    W('윤슬', '방앗간은 한 조각이었네요. 저 대전이 통째로 떨어지는 중이에요.'),
    '풀숲에서 흰 갑옷의 기사가 벌떡 일어났다. 볼이 빵빵했다.',
    card('보리', '성심기사단 막내', W('보리', '그 고리 저희가 가져갈 건데요! 덤비… 아니다. 밥 먹고 올게요!')),
    '기사는 들판으로 도망치다가 우뚝 섰다. 한낮인데 그 앞만 밤이었다.'
  ]
},
  2: {
  title: '한낮에 떨어진 밤',
  ask: '늑대는 왜 불을 물고 있을까?',
  ans: '새끼들이 길을 잃지 않게.',
  intro: [
    '고리를 노리는 흰 기사를 쫓아왔다. 한낮의 들판에 밤이 한 조각 떨어져 있었다.',
    '밖은 한낮이고 안은 별밤이었다. 이웃 아저씨가 들어가 보았다.',
    W('이웃 아저씨', '어, 잘 시간이네.'),
    '한 발 도로 나왔다.',
    W('이웃 아저씨', '잘 잤다.'),
    '그 밤 앞에 아까 도망간 기사 보리가 앞치마를 쥐고 쪼그리고 있었다.',
    W('보리', '부대가 도망가길래 저도 뛰었거든요. 저만 방향이 틀렸어요.'),
    H('고리는 왜 가져가려고 했습니까.'),
    W('보리', '위에서 모아 오래요. 왜인지는 저도 몰라요.'),
    H('그런데 왜 여기 서 있습니까. 어두운 게 무섭습니까.'),
    W('보리', '어두운 건 안 무서워요. 어두운데 뭐가 있는 게 무섭죠.'),
    W('윤슬', '아아, 마이크 시험. 뭐가 있습니다. 방금 울었습니다.'),
    fx('dark', '맹주가 밤 안으로 들어서자 햇빛이 등 뒤에서 문처럼 닫혔다.'),
    '넓은 밤에 불은 하나였다. 별자리 박힌 큰 늑대가 그 등불을 물고 있었다.',
    W('보리', '저거 엄청 뜨거울 텐데. 왜 안 뱉어요?'),
    '늑대 어깨에 앉은 어스름이 흘러내려 까만 늑대가 되었다. 열, 스물, 온 들판.',
    '놈들이 핥을 때마다 불이 줄었다. 큰 늑대는 우리도 불 도둑인 줄 알고 막아섰다.',
    H('저 불이 꺼지기 전에 끝내겠습니다.')
  ],
  outro: [
    '어미늑대가 덮쳤다. 맹주가 깃대로 두 앞발을 받아 그대로 버텼다.',
    '어깨의 어스름이 떨어져 나가면서, 마지막으로 불을 한입 베어 물었다.',
    fx('dark', '불이 콩알만 해졌다. 캄캄한 풀숲에서 낑낑 우는 소리가 났다.'),
    W('윤슬', '새끼들이에요. 안 보여서 못 오나 봐요!'),
    '맹주가 등불로 손을 뻗다가 거두었다. 어미가 이를 더 꽉 물었다.',
    H('안 가져갑니다. 들고 계십시오. 보리 씨, 그 빵 튀긴 겁니까?'),
    W('보리', '튀김소보루니까 튀겼죠. 왜요? …설마요.'),
    '보리는 반만 떼려다가, 눈을 질끈 감고 통째로 등잔에 넣었다.',
    fx('flash', '불이 확 일어났다. 온 들판이 환해지고, 고소해졌다.'),
    '새끼 늑대 셋이 풀숲에서 구르듯 뛰어나와 불빛 밑에 한 줄로 섰다.',
    '어미가 코로 하나씩 세었다. 셋을 다 세고 나서야 제 턱을 벌렸다.',
    '등잔에 걸려 있던 둘째 고리가 깃대로 날아왔다. 짤랑.',
    S(['cle'], '푸른 사람이 불에 덴 두 손으로 등잔 손잡이에 천을 감고 있었다.', {other: 'cle'}),
    V(W('보리', '누, 누구세요?'), {other: 'cle'}),
    A('cle', '지나가던 의원이요. 이천 년쯤 지나가는 중이에요.', {other: 'cle'}),
    V({t: '둘째 고리가 울렸다. 「선대」 방에 방금 그 의원의 이름이 떴다. 황대웅.'}, {other: 'cle'}),
    A('cle', '저 탑 쪽에서 앓는 소리가 나요. 누가 무거운 걸 들고 있어요.', {other: 'cle'}),
    S(['inf'], '푸른 사람이 한 팔로 등잔 손잡이에 천을 감고 있었다.', {house: 'cle'}),
    A('inf', '킹기태다. 불이 하나뿐이길래 섰다. 해 뜰 때까지는 선다.', {house: 'cle'}),
    V(W('보리', '여기 해 안 뜨는데요?'), {house: 'cle'}),
    A('inf', '그럼 계속 선다.', {house: 'cle'}),
    V({t: '둘째 고리가 울렸다. 「선대」 방에 킹기태의 말이 떴다. 「그럼 계속 선다.」'}, {house: 'cle'}),
    S(['inf'], '킹기태는 제 오른쪽을 한 사람만큼 비워 두고 한빛탑을 보았다.', {house: 'cle'}),
    A('inf', '탑 쪽이 이상하다. 누가 무거운 걸 들고 있다.', {house: 'cle'}),
    '새끼 하나가 햇빛에 나왔다가 재채기를 했다. 어미가 얼른 안으로 밀어 넣었다.',
    '윤슬이 그것을 보다가 녹음기를 켰다. 보리가 물었다. 「그건 왜요?」',
    pic('pushingHand', W('윤슬', '아홉 살 때 하늘이 갈라져서 떨어졌는데요. 누가 저렇게 저를 밀어 올려 줬어요.'), {child: 1}),
    W('윤슬', '손밖에 못 봤어요. 그래서 소리를 모아요. 만나면 고맙다고 하려고요.'),
    '보리 앞치마에서 쪽지가 떨어졌다. 「사람은 두고 고리만 가져올 것.」',
    '보리는 그걸 두 번 읽고 얼른 접어 넣었다. 윤슬이 벌써 본 뒤였다.',
    fx('shake', '쿵. 어젯밤부터 땅이 내내 흔들렸지만, 이번에는 컸다.'),
    '엑스포공원 쪽에 산이 하나 서 있었다.',
    W('보리', '저 산, 아까는 없었는데… 방금 한 발 왔어요!')
  ]
},
  3: {
  title: '산을 진 사람',
  ask: '산을 진 거인은 왜 멈추지 못할까?',
  ans: '등에 마을이 있다.',
  intro: [
    fx('shake', '쿵. 놀이터 하나가 없어졌다.'),
    pic('giantWalk', '산이 걸어오고 있었다. 하늘을 가린 거인이 지게에 지고 왔다.'),
    pic('giantWalk', '산꼭대기에는 마을이 통째로 얹혀, 이불 빨래까지 펄럭였다.'),
    W('윤슬', '엑스포공원에 계신 분들께 알립니다! 산이 옵니다! 뛰세요!'),
    fx('shake', '쿵. 매점이 없어졌다.'),
    W('매점 아저씨', '산에 평생을 다녔는디, 산한테 쫓기기는 처음이여!'),
    '우리가 백 걸음을 뛰면 거인은 한 걸음에 따라왔고, 발자국마다 용암이 고였다.',
    B('bargan', '비켜유! 못 서유! 내려놓으면 우리 동네가 깨져유!'),
    '집채만 한 눈물이 떨어져 벤치 두 개가 떠내려갔다.',
    W('하얀 기사', '발목을 쏴라! 넘어뜨려! 고리는 지게에 있다!'),
    W('보리', '저희 부대예요. 성심기사단이요. 고리만 보면 저래요.'),
    H('산 위에 사람이 있습니다!'),
    W('하얀 기사', '사람? 쪽지에 그런 말은 없었는데…'),
    '거인의 어깨에 앉은 어스름이 자꾸 등을 떠밀었다. 용암에서 불붙은 도마뱀이 기어 나왔다.',
    W('매점 아저씨', '저기, 맹주. 내가 지게를 져 봐서 아는디, 저건 말이여…'),
    H('제가 하겠습니다. 다들 물러나세요.'),
    '아저씨는 하던 말을 접고 물러났다. 맹주는 못 멈추는 발을 막으러 뛰어올랐다.',
    M('용암 위에 오래 서 있으면 탄다. 멈추지 말고 지나갈 것.')
  ],
  outro: [
    '맹주가 거인의 무릎을 온몸으로 들이받았다. 어스름이 떨어지고, 거인이 처음으로 멈췄다.',
    fx('shake', '산이 기울었다. 큰 바위가 물러난 사람들 쪽으로 굴러떨어졌다.'),
    fx('hush', '맹주가 돌아보았을 때는 늦었다. 매점 아저씨가 바위 밑에 있었다.'),
    W('매점 아저씨', '애는 밀어냈어. 나는 다리만… 물러나라길래 물러났는디.'),
    '맹주는 바위를 들어냈다. 손이 떨려서 두 번 놓쳤다.',
    H('아까, 하시려던 말씀이 뭐였습니까.'),
    W('매점 아저씨', '지게는 작대기로 받쳐 놓고 쉬는 거여. 저 사람은 그걸 잃어버렸고.'),
    H('들으셨습니까! 거기 국기 게양대를 쓰십시오! 작대기입니다!'),
    W('산 위의 아이', '아저씨! 저 내릴래요! 멀미 나요!'),
    '거인이 게양대로 지게를 받치고, 제 손으로, 아주 살살, 어깨를 뺐다.',
    fx('shake', '뚝. 허리 펴는 소리에 온 공원의 비둘기가 날아올랐다.'),
    W('산 위의 아이', '엄마! 여기는 땅이 안 걸어가!'),
    B('bargan', '지는 억쇠여유. 저 아저씨… 지 때문이쥬.'),
    H('아닙니다. 저 때문입니다.'),
    S(['cle'], '다친 사람 고치는 황대웅이 부러진 다리에 부목을 댔다.'),
    A('cle', '석 달이면 걸어요. 맹주님은 안 때려요. 벌써 맞은 얼굴이라.'),
    H('다음에는 제가 더 빨리 뛰겠습니다.'),
    S(['arc'], '셋째 고리가 짤랑 걸리자 활 든 푸른 사람이 섰다. 「이앙기 님이 들어왔습니다.」', {other: 'arc'}),
    A('arc', '빨리 뛰면 뭐 해. 앞만 보는데. 나도 평생 딱 한 번 빗나갔어. 묻지 마.', {other: 'arc'}),
    S(['inf'], '셋째 고리가 짤랑 걸리자 한 팔뿐인 사람이 섰다. 「킹기태 님이 들어왔습니다.」', {house: 'arc'}),
    A('inf', '킹기태다. 빨리 뛸 것 없다. …네 옆이 비었더라. 그래서 왔다.', {house: 'arc'}),
    S(['inf'], '그러면서 그도 제 오른쪽을 한 사람만큼 비워 두고 섰다.', {house: 'arc'}),
    B('bargan', '이제 지는 뭘 하쥬? 져 본 게 산밖에 없는디.'),
    '해가 지고 큰 별 열 개가 떴다. 맹주가 대답하기 전에 하늘에서 소리가 났다.',
    W('상냥한 목소리', '안녕! 우와, 많이도 떨어졌네.'),
    '동글동글한 넷이 하늘에 나란히 떠서 똑같이 고개를 갸웃했다.',
    W('보리', '어, 귀엽…'),
    '눈 여덟 개가 모두 새빨갰다. 하나도 깜빡이지 않았다.'
  ]
},
  4: {
  title: '하나, 둘, 반짝',
  ask: '떨어진 사람들은 정말 집으로 돌아갈까?',
  ans: '다리 끝에는 아무것도 없었다.',
  intro: [
    '동글동글한 넷이 공원에 내려앉자 아이들이 먼저 손을 흔들었다.',
    card('꿈돌이', '먼 별에서 온 별지기', W('꿈돌이', '안녕! 꿈돌이야. 떨어진 사람들 세러 왔어. 사탕 먹을래?')),
    W('꿈돌이', '얘는 꿈순이. 쟤들은 꿈빛이랑 꿈결이. 우리는 별을 지켜보는 별지기야.'),
    W('꿈돌이', '많네! 고리가 다 빠져서 한빛탑이 자꾸 기울어. 넘어지기 전에 하나 끄자.'),
    W('윤슬', '끄다니요. 뭘요?'),
    pic('starsTwenty', W('꿈돌이', '저 별. 저기 사람 많이 살아. 예쁘지?')),
    W('윤슬', '별에 사람이 살아요?'),
    W('꿈돌이', '응. 별 하나가 세계 하나야. 열 개가 다 한빛탑에 묶여 있었어.'),
    W('보리', '근데 고리도 없는데, 아직 안 떨어지고 버티네요?'),
    W('꿈돌이', '누가 버티고 있거든. 누군지는 말 못 해. 규칙이야.'),
    H('끄면, 거기 사람들은 어떻게 됩니까.'),
    W('꿈돌이', '다 떨어지면 다 없어져. 하나 끄면 아홉이 살아. 싫으면 네가 골라 볼래?'),
    '맹주는 하늘을 보았다. 낮에 다친 아저씨가 생각났다. 손가락이 안 올라갔다.',
    W('꿈돌이', '그치. 그래서 꿈돌이가 해. 하나, 둘.'),
    fx('hush', pic('starsTwenty', '반짝.', {off: 1})),
    pic('starsTwenty', '별 하나가 꺼졌다. 소리도 없었다. 그것뿐이었다.', {off: 1}),
    '공원 의자에 앉은 할아버지가 하늘을 올려다보고 있었다.',
    W('의자의 할아버지', '…우리 집인데.'),
    W('공원 아이', '셋은? 셋은 왜 안 세?'),
    W('꿈돌이', '셋을 세면 눈을 감아야 돼. 꿈돌이는 눈 감으면 안 되거든.'),
    '보리의 입에서 빵이 떨어졌다. 빵은 한참 굴러갔다.',
    card('꿈순이', '규칙을 외우는 별지기', W('꿈순이', '규칙 이 번. 떨어진 분들은 집으로 돌려보냅니다.')),
    '엑스포다리가 하늘로 죽 늘어났다. 속이 비치는 말이 사람들을 태우고 올랐다.',
    B('heron', '하늘 배달부 삿갓이다. 다음 분. 집에 모셔다드리지.'),
    '말은 갈 때마다 꽉 차고, 올 때마다 비어 있었다. 너무 빨리 왔다.',
    W('윤슬', '맹주님, 저 위요. 다리가 중간에서 끊겼어요.'),
    H('멈추십시오! 거기는 집이 아닙니다!'),
    B('heron', '비켜라. 집에 간다고 다들 얼마나 좋아했는데.'),
    '삿갓은 뒤를 안 돌아보았다. 어깨에 앉은 어스름이 고개를 누르고 있었다.',
    '삿갓이 긴 장대로 우리를 막았다. 별지기의 빨간 눈들이 하늘에서 내려왔다.',
    M('다리는 좁다. 양옆 얕은 물로 돌아가는 길도 있다.')
  ],
  outro: [
    '장대가 부러지고 어스름이 흩어졌다. 삿갓이 처음으로 뒤를 돌아보았다.',
    '다리는 열 걸음 뒤에서 끝나 있었다. 끝에 손이 여럿 매달려 있었다.',
    '맹주가 엎드려 하나씩 받아 올렸다. 마지막 손이 올라오고, 더는 없었다.',
    B('heron', '모자라. 처음에 태운 마흔일곱이 모자라.'),
    B('heron', '내리면서 다들 고맙다고 했는데. 내가 어디에 내려 드린 거지?'),
    '삿갓은 끊긴 다리 끝에서 「손님, 손님」 하고 불렀다. 바람만 대답했다.',
    '꿈순이가 수첩을 넘겼다. 한 장 더 넘겼다. 손이 느려졌다.',
    W('꿈순이', '규칙에는… 집에 간다고 적혀 있습니다.'),
    W('꿈돌이', '끝까지 가 보라는 말은 없잖아. 그치?'),
    '말의 안장에서 넷째 고리가 풀려 날아왔다. 짤랑.',
    S(['cav'], '말 옆에 푸른 사람이 섰다. 갈기를 쓰다듬는데 손이 지나갔다.', {other: 'cav'}),
    A('cav', '좋은 말이다. 나도 말 하나는 탔다. 썽기원이다.', {other: 'cav'}),
    H('타 보시겠습니까?', {other: 'cav'}),
    A('cav', '안 탄다. 옆에서 걸으면 된다. 그게 어때서.', {other: 'cav'}),
    S(['inf'], '말 옆에 푸른 사람이 섰다. 한 팔로 고삐를 잡고 있었다.', {house: 'cav'}),
    A('inf', '킹기태다. 말은 썽기원이가 잘 탄다. 나는 못 탄다.', {house: 'cav'}),
    H('그런데 왜 고삐를 잡고 계십니까?', {house: 'cav'}),
    A('inf', '무서워하길래 옆에 섰다. 해 뜰 때까지는 선다.', {house: 'cav'}),
    S(['inf'], '그의 오른쪽은 한 사람만큼 비어 있었다. 아무도 못 서게 했다.', {house: 'cav'}),
    X('3a', '멀리 전민동 어귀에 억쇠의 등불이 켜졌다. 놀란 사람들이 그 불을 보고 갔다.'),
    X('3b', '거인 억쇠가 놀란 사람들을 어깨에 태웠다. 다리보다 높고 튼튼했다.'),
    X('3-', '거인 억쇠가 놀란 사람들 앞에 앉아 바람을 막아 주었다.'),
    W('보리', '그럼 이 고리는 뭔데요?'),
    W('꿈순이', '별을 탑에 묶어 두는 것입니다. 탑이 꼬치면, 별은 떡입니다.'),
    W('보리', '떨어진 떡은 도로 꽂으면 되잖아요.'),
    W('꿈순이', '고리 열 개를 한꺼번에 걸어야 안 빠집니다.'),
    H('그럼 열 개를 다 찾겠습니다. 별은 하나도 더 안 꺼도 됩니다.'),
    W('꿈돌이', '재밌다. 꿈순아, 따라다니면서 봐. 눈 감지 말고.'),
    pic('redEyes', '꿈순이만 남고 셋이 떠올랐다. 멀리 꿈돌이의 두 눈이 빨간 점으로 남았다.', {far: 1}),
    '맹주는 할아버지 옆에 의자를 놓고 앉아, 꺼진 자리를 같이 보았다.',
    W('윤슬', '하늘이 깨진 뒤로 땅이 내내 흔들렸잖아요. …지금은 안 흔들려요.'),
    '정말이었다. 컵의 물이 잔잔했다. 하늘에서 목소리가 들렸다.',
    W('꿈돌이', '거봐. 맞지?')
  ]
},
  5: {
  title: '계족산은 누구 발인가',
  ask: '거인은 왜 산의 발목을 붙들고 있을까?',
  ans: '남은 것이 그 발 하나였다.',
  intro: [
    '별 하나가 꺼진 뒤로, 사흘 동안 땅이 한 번도 안 흔들렸다.',
    W('윤슬', '전민동 마을 방송입니다. 찾은 고리는 넷. 사흘째 조용합니다. …좋아해도 될까요.'),
    pic('giantWalk', '나흘째 새벽, 계족산이 발을 들었다. 정말 닭의 발이었다.', {claw: 1}),
    '발가락 하나가 능선 하나였다. 등산객이 난간을 안고 하늘로 올라갔다.',
    W('등산객', '어? 저 지금 내려가는 중이었는데요?'),
    W('꿈순이', '규칙 십이 번. 산은 걷지 않습니다.'),
    '산이 발가락을 꼼지락거렸다.',
    W('꿈순이', '…십이 번은 오늘 하루 쉽니다.'),
    '우리 산인 줄 알았더니 다른 세계 닭의 발이었다. 갈라진 하늘에 발목이 끼었다.',
    W('보리', '저기, 발이 여기 있으면요. 닭은 어디 있어요?'),
    '모두 위를 보았다. 구름 속에서 무엇이 끔뻑, 하고 움직였다.',
    '하늘은 도로 닫혀 가는데, 소머리 거인이 쇠사슬로 그 발을 끌어내리고 있었다.',
    B('tormak', '가지 마! 너까지 가지 마!'),
    H('놓으셔야 합니다! 발목이 끊어집니다!'),
    B('tormak', '뭐? 안 들려! 얘는 안 준다고!'),
    '귀에 어스름이 들어앉아 있었다. 말리러 간 이웃들이 뿔에 받혀 날아왔다.',
    '귀에서 까만 것들이 흘러나와 우리 목소리를 덮었다. 거인이 뿔을 휘둘렀다.',
    M('붉은 칸은 곧 내려찍힌다. 게이지가 남아 있으면 알아서 피한다.'),
    M('그 칸으로 직접 걸어 들어가지만 말 것.')
  ],
  outro: [
    '맹주가 소머리 거인의 뿔에 매달려 깃대로 귀를 털었다. 어스름이 뽁 하고 빠졌다.',
    B('tormak', '어, 들린다. 너희, 얘 잡으러 온 거 아니었어?'),
    H('하늘이 닫힙니다. 놓아 주셔야 집에 갑니다.'),
    B('tormak', '나도 알아. 근데 우리 동네가 다 깨져서, 남은 게 얘 발 하나야.'),
    S(['mag'], '발톱 사이에서 푸른 사람이 책을 안고 나왔다. 뺨이 데어 있었다.'),
    A('mag', '발목만 보고 있었어요? 얼굴은요? 어떻게 생겼어요?'),
    fx('hush', '소머리 거인이 입을 열었다. 말이 안 나왔다.'),
    B('tormak', '생각이 안 나. 매일 붙들고 있었는데. 얼굴이 생각이 안 나.'),
    A('mag', '저는 이밍규예요. 뭐든 적어 두는 사람이요. 아는 것만 말해 봐요.'),
    B('tormak', '볏이 삐뚤어. 왼쪽으로. 병아리 때 내가 깔고 앉아서.'),
    B('tormak', '내 손바닥에서 잤어. 눈은 맨날 졸려. 아, 부리에 점!'),
    '붓이 움직였다. 졸린 병아리 하나가 책장에 앉았다.',
    fx('shake', '구름이 갈라지고 산보다 큰 얼굴이 내려왔다. 볏이 왼쪽으로 삐뚤었다.'),
    '졸린 눈이 그림을 보고, 거인을 보았다. 부리가 그 이마를 톡 건드렸다.',
    '사슬이 손에서 스르르 풀렸다.',
    B('tormak', '가. 먼저 집에 가 있어. 우렁이도 금방 갈게.'),
    W('꿈순이', '하나를 버리는 겁니까. 별을 끄는 것처럼.'),
    B('tormak', '버리긴 누가 버려. 집에 보내 준 거지.'),
    '꿈순이는 수첩의 「버림」 옆에 「보냄」이라고 적었다.',
    B('tormak', '쟤가 울면 해가 떠. 제일 깜깜할 때만 울어. 지금은 덜 깜깜하대.'),
    '사슬 끝에서 다섯째 고리가 날아왔다. 짤랑. 「이밍규 님이 들어왔습니다.」',
    S(['mag'], '이밍규가 책 맨 뒷장을 폈다. 이름만 있고 그림이 없었다.'),
    A('mag', '문 안에 남은 친구요. 신발 크기까지 적었는데… 금방 또 볼 줄 알았거든요.'),
    '그날 밤, 맹주가 깃대를 안고 앉았다. 「고리는 제가 지키겠습니다.」',
    W('윤슬', '졸리면 깨우세요. 바꿔 앉아요.'),
    H('하나도 안 졸립니다.'),
    '이마가 깃대에 닿았다. 고리들이 깨우려고 짤랑거렸다. 맹주는 못 들었다.',
    '눈을 뜨니 고리 다섯은 없고, 감만 다섯 알 매달려 있었다.',
    W('보리', '저 아니에요! 저 감 안 먹어요. 씨 있어서.')
  ],
  outroAlt: [
    '맹주가 소머리 거인의 뿔에 매달려 깃대로 귀를 털었다. 어스름이 뽁 하고 빠졌다.',
    B('tormak', '어, 들린다. 너희, 얘 잡으러 온 거 아니었어?'),
    H('하늘이 닫힙니다. 놓아 주셔야 집에 갑니다.'),
    B('tormak', '나도 알아. 근데 우리 동네가 다 깨져서, 남은 게 얘 발 하나야.'),
    S(['inf'], '발톱 사이에 푸른 사람이 섰다. 한 팔이 없고, 그 옆을 비워 두고 있었다.', {house: 'mag'}),
    A('inf', '발목만 보더라. 얼굴은 언제 봤냐.', {house: 'mag'}),
    fx('hush', '소머리 거인이 입을 열었다. 말이 안 나왔다.'),
    B('tormak', '생각이 안 나. 매일 붙들고 있었는데. 얼굴이 생각이 안 나.'),
    A('inf', '킹기태다. 아는 것만 말해 봐라. 내가 그려 보마.', {house: 'mag'}),
    B('tormak', '볏이 삐뚤어. 왼쪽으로. 병아리 때 내가 깔고 앉아서.'),
    B('tormak', '내 손바닥에서 잤어. 눈은 맨날 졸려. 아, 부리에 점!'),
    '한 팔로 흙바닥에 그린 그림은 감자 같았다. 볏만 왼쪽이었다.',
    fx('shake', '구름이 갈라지고 산보다 큰 얼굴이 내려왔다. 볏이 왼쪽으로 삐뚤었다.'),
    '졸린 눈이 감자를 보고, 거인을 보았다. 부리가 그 이마를 톡 건드렸다.',
    '사슬이 손에서 스르르 풀렸다.',
    B('tormak', '가. 먼저 집에 가 있어. 우렁이도 금방 갈게.'),
    W('꿈순이', '하나를 버리는 겁니까. 별을 끄는 것처럼.'),
    B('tormak', '버리긴 누가 버려. 집에 보내 준 거지.'),
    '꿈순이는 수첩의 「버림」 옆에 「보냄」이라고 적었다.',
    B('tormak', '쟤가 울면 해가 떠. 제일 깜깜할 때만 울어. 지금은 덜 깜깜하대.'),
    '사슬 끝에서 다섯째 고리가 날아왔다. 짤랑. 「킹기태 님이 들어왔습니다.」',
    S(['inf'], '킹기태가 흙바닥에 동그라미를 하나 더 그리다가 멈췄다.', {house: 'mag'}),
    A('inf', '문 안에 남은 친구다. 밍규도 못 그렸다. …금방 또 볼 줄 알았지.', {house: 'mag'}),
    '그날 밤, 맹주가 깃대를 안고 앉았다. 「고리는 제가 지키겠습니다.」',
    W('윤슬', '졸리면 깨우세요. 바꿔 앉아요.'),
    H('하나도 안 졸립니다.'),
    '이마가 깃대에 닿았다. 고리들이 깨우려고 짤랑거렸다. 맹주는 못 들었다.',
    '눈을 뜨니 고리 다섯은 없고, 감만 다섯 알 매달려 있었다.',
    W('보리', '저 아니에요! 저 감 안 먹어요. 씨 있어서.')
  ]
},
  6: {
  title: '문 만 개의 산비탈',
  ask: '까치는 왜 문마다 열어 볼까?',
  ans: '제 집 문을 못 찾았다.',
  intro: [
    '맹주가 졸다가 잃은 고리였다. 감 껍질을 따라 산비탈을 뛰었다. 꿈순이가 제일 앞이었다.',
    W('꿈순이', '규칙 삼십일 번. 뛰지 않습니다.'),
    pic('doorHill', '고개를 넘자 집은 한 채도 없고, 문만 만 개가 서 있었다.'),
    '저 위에서 문이 쾅 닫혔다. 열쇠 만 개를 깃털처럼 단 망토가 펄럭였다.',
    B('pippin', '이 까치가 훔친 거 아니다! 감 놓고 왔잖아!'),
    '까치가 이 문으로 들어가 저 문으로 나왔다. 우리도 줄줄이 뛰어들어',
    '눈밭을 건너고, 목욕탕을 가로지르고, 남의 결혼식 한가운데를 지났다.',
    W('신랑', '저도 뛰긴 뛰는데요! 지금 누구 쫓아요?'),
    '어느새 고리를 노리는 흰 갑옷들도 뛰었다. 화덕 삽을 멘 기사가 보리에게 빵을 주었다.',
    W('보리', '온이 오빠요. 한집에서 컸어요. 말은 안 하는데 빵은 잘 줘요.'),
    '다음 문은 하얀 부엌이었다. 작은 앞치마 두 벌이 나란히 걸려 있었다.',
    fx('hush', '반죽하던 사람이 고개를 들었다. 보리를 보고, 웃었다.'),
    '쾅. 보리가 등으로 문을 막고 섰다. 얼굴이 하얬다.',
    W('보리', '아무것도 아니에요. 가요. 따라 나오기 전에요.'),
    '막다른 곳에서 까치가 훔친 고리를 열쇠처럼 문마다 대 보고 있었다.',
    '등짐이 저보다 컸다. 그 위에 어스름까지 올라앉아 있었다.',
    B('pippin', '다 대 봐도 우리 집만 없어! 그 깃대도 열쇠지? 내놔!')
  ],
  outro: [
    '까치가 또 문으로 뛰어들었다. 맹주는 쫓지 않고, 나올 문 앞에 가서 섰다.',
    fx('shake', '쾅. 둘이 부딪쳐 어스름이 떨어졌다. 그 틈에 보리가 까치의 등짐을 들고 뛰었다.'),
    B('pippin', '도, 도둑이야!'),
    W('보리', '감 놓고 갈게요!'),
    '까치가 처음으로 뒤를 돌아보았다. 등짐은 낡은 문짝이었다.',
    '문패가 달려 있었다. 「까치네」.',
    B('pippin', '…등에 있었네. 내 집이.'),
    W('윤슬', '한 번도 뒤를 안 봤어요?'),
    B('pippin', '무거워서 고개가 안 돌아갔어.'),
    '맹주는 저도 모르게 제 어깨 너머를 한번 돌아보았다.',
    '문짝을 세우고 열었더니, 노란 불이 켜지고 된장국 냄새가 났다.',
    W('까치네 식구', '왜 이제 와! 신발 벗고 들어와!'),
    '까치는 신발을 벗었다. 끈을 푸는 데 오래 걸렸다.',
    '까치가 훔친 고리 다섯을 돌려주고, 제 집 문고리도 떼어 주었다.',
    '문고리인 줄 알고 달아 둔 것이 여섯째 고리였다. 짤랑.',
    B('pippin', '근데 내 감은?'),
    W('보리', '…씨는 뱉었어요.'),
    S(['mon'], '푸른 사람이 두리번거리며 다가왔다. 「방금 누가 불렀습니까.」', {other: 'mon'}),
    V(W('윤슬', '아니요. 안 불렀는데요.'), {other: 'mon'}),
    A('mon', '귀가 먹어서 떨림으로 듣습니다. 자주 틀립니다.', {other: 'mon'}),
    V({t: '전화가 떨리자 그가 제일 먼저 보았다. 「짱규창 님이 들어왔습니다.」'}, {other: 'mon'}),
    S(['inf'], '한 팔뿐인 푸른 사람이 산비탈 끝에, 제 옆을 비워 두고 서 있었다.', {house: 'mon'}),
    V(W('윤슬', '이 많은 문을 혼자 지키셨어요?'), {house: 'mon'}),
    A('inf', '문 앞에 서는 건 오래 해 봤다. 킹기태다.', {house: 'mon'}),
    V({t: '「선대」 방이 울렸다. 「킹기태 님이 들어왔습니다.」'}, {house: 'mon'}),
    '문 만 개가 저마다 제 집으로 열렸다. 꼭대기의 새까만 문만 빼고.',
    S(['mon'], '귀 먹은 짱규창이 그 문에 손바닥을 댔다. 한참 떼지 않았다.'),
    A('mon', '안에 누가 있습니다. …서 있습니다.'),
    '똑.'
  ]
},
  7: {
  title: '어제 머리, 내일 머리',
  ask: '이 사람은 세계를 구할까, 늦을까?',
  ans: '늦는다. 그래도 온다.',
  intro: [
    '까만 문은 밀어도 안 열렸다. 안에 누가 서 있다는데 대답이 없었다.',
    B('pippin', '저런 문은 사당 구렁이가 알아. 대신 재판을 받아야 돼.'),
    '흙인형들이 지키는 사당이었다. 꽃잎이 공중에 멈췄고, 그 사이로 머리 둘이 내려왔다.',
    W('어제 머리', '재판을 연다. 나는 지난 일만 본다.', 'twinsnake'),
    W('내일 머리', '나는 올 일만 본다.', 'twinsnake'),
    '와작. 방청석에서 보리가 강냉이를 씹었다. 두 머리가 돌아보았다.',
    W('어제 머리', '너는 어제도 강냉이를 먹었다.', 'twinsnake'),
    W('내일 머리', '내일은 배탈이 난다.', 'twinsnake'),
    W('어제 머리', '맹주는 늦는다. 바위가 구른 다음에 보고, 다 잃은 다음에 깼다.', 'twinsnake'),
    '방청석 끝에 매점 아저씨가 목발을 짚고 서 있었다. 맹주는 그쪽을 보았다.',
    H('맞습니다. 늦었습니다.'),
    W('내일 머리', '앞으로도 늦는다. 그래도 온다.', 'twinsnake'),
    W('어제 머리', '늦으면 안 온 것이다!', 'twinsnake'),
    W('내일 머리', '오면 온 것이다!', 'twinsnake'),
    fx('shake', '두 머리가 서로 물었다. 목에 낀 어스름이 쏟아지고 지붕이 내려앉았다.'),
    '구렁이는 재판이 안 끝났다며 길을 막았다. 맹주는 이번에는 뒤부터 보고 뛰어들었다.'
  ],
  outro: [
    '맹주가 구렁이의 두 입 사이에 깃대를 끼우고 버텼다. 이빨이 깃대에 걸렸다.',
    '어스름이 빠져나가자 두 머리가 처음으로 같은 쪽을 보았다. 방청석이었다.',
    W('매점 아저씨', '늦긴 늦었지. 근데 와서 물어봤어. 하려던 말이 뭐냐고.'),
    B('twinsnake', '늦었다. 왔다. …둘 다 맞다. 고리 가져가라.'),
    S(['pike'], '일곱째 고리가 짤랑 걸리고도 한참 뒤에야, 푸른 사람이 창을 끌고 나왔다.', {other: 'pike'}),
    A('pike', '가는 중이었다.', {other: 'pike'}),
    V({t: '「선대」 방이 울렸다. 「앗민 님이 들어왔습니다. (지각)」'}, {other: 'pike'}),
    S(['inf'], '일곱째 고리가 짤랑 걸리자 한 팔뿐인 사람이 먼저 섰다. 「킹기태 님이 들어왔습니다.」', {house: 'pike'}),
    A('inf', '앗민이가 먼저 와 있겠다고 했는데. …그럴 리가 없지.', {house: 'pike'}),
    S(['pike'], '한참 뒤에 앗민이 창을 끌고 왔다. 「가는 중이었다.」', {house: 'pike'}),
    '늘 늦는 앗민이 까만 문 앞에는 제일 먼저 가서 섰다.',
    A('pike', '한빛탑 뒷문이다. 하늘이 깨질 때 여기까지 날아왔다.'),
    A('pike', '이천 년 전에 김철수가 안에 남아서 닫았다. 우리 친구다.'),
    fx('flash', '창끝이 문을 그었다. 바늘구멍만 한 금이 났다.'),
    pic('manStanding', '한 사람이 서 있었다. 벌린 두 팔에 세계 열 개가 얹혀 있었다.'),
    '하나는 불이 꺼져 있었다. 꺼졌다고 가벼워지지는 않은 모양이었다.',
    B('far', '…거기, 밖에 날씨 어떻습니까.'),
    W('윤슬', '…맑아요! 아주 맑아요!'),
    '비가 오고 있었다.',
    A('pike', '김철수. 하나도 안 늙었구나. …늦었다.'),
    A('pike', '팔이 처져서 고리가 다 빠진 거다. 그래서 맨손으로 들고 있다.'),
    B('far', '괜찮다. 서 있을 만하다.'),
    A('pike', '이 문은 무늬 없는 깃발에만 열린다. 우리는 이천 년을 두드렸다.'),
    H('제 깃발에 무늬가 없습니다. 지금 열겠습니다.'),
    A('pike', '그 깃발은 문 안에 하나뿐인데. …넌 어디서 났냐.'),
    B('far', '열지 마라. 고리도 없이 내가 손을 놓으면, 세계 열 개가 다 떨어진다.'),
    H('그럼 고리를 다 찾아서, 제가 바꿔 드리러 오겠습니다.'),
    A('pike', '…나도 그랬다. 해 뜨면 바꿔 주러 온다고.'),
    B('far', '…천천히 와라.'),
    pic('manStanding', '금이 닫혔다. 그의 다리가 떨리는 것을 모두 보았다.', {tremble: 1}),
    H('고리는 셋 남았습니다. 얼른 갑시다.'),
    fx('shake', '하늘에서 닻이 떨어져 산비탈에 꽂혔다. 보리 머리에는 붕어가 떨어졌다.'),
    W('보리', '이거… 비가 아니었어요?')
  ]
},
  8: {
  title: '하늘에 뜬 호수',
  ask: '선장은 왜 배의 키를 놓지 못할까?',
  ans: '선원들이 빠진 자리를 떠날 수 없었다.',
  intro: [
    card('2막', '두 개의 탑', '문 안의 김철수를 바꿔 주기로 약속했다. 그러려면 고리 셋이 더 있어야 한다.'),
    pic('lakeSky', '닻줄을 타고 하늘로 올라가니 대청호가 통째로 떠 있었다.', {anchor: 1}),
    W('윤슬', '마을 방송입니다. 대청호는 지금 위쪽입니다. 낚시 가실 분은 올라오세요.'),
    '하얀 기사들이 여덟째 고리를 먼저 주워, 배 열두 척으로 달아나고 있었다.',
    W('하얀 기사', '보리야! 너 왜 또 그쪽이야!'),
    W('보리', '방향이 또 틀렸어요!'),
    W('윤슬', '저 사람들은 고리를 모아서 뭐 한대요?'),
    W('보리', '저한테도 안 알려 줘요. 고리만 보이면 가져오래요.'),
    '남은 배는 낡은 통통배 하나였다. 그나마 한자리에서 뱅뱅 돌았다.',
    B('volko', '돛 올리시오! 예! 닻 감으시오! 예!'),
    '갑판에는 반들반들 닦은 빈 밥그릇 열 개뿐이었다. 대답도 선장이 했다.',
    H('저 배들을 쫓아야 합니다. 같이 몰겠습니다.'),
    B('volko', '자리 없소! 우리 배는 열 명이 꽉 찼소!'),
    W('윤슬', '이 배 보험은 드셨어요?'),
    B('volko', '내가 보험이오!'),
    W('윤슬', '사고 나면 뭐 해 주시는데요?'),
    B('volko', '미안해하오! 배 키에서 손 떼시오!'),
    '어스름이 밧줄처럼 감겨, 두 손이 배 키에 꽁꽁 묶여 있었다.',
    '어스름이 키를 홱 꺾자 배가 우리를 들이받았다. 하얀 기사 몇도 막으러 돌아왔다.',
    M('선장은 물에 서면 강해진다. 뭍으로 끌어내라.')
  ],
  outro: [
    '선장이 파도로 덮쳤다. 맹주는 그 파도를 타고 들어가 선장의 손등을 탁 쳤다.',
    '감겨 있던 어스름이 끊어졌다. 우리는 얼른 저마다 밧줄을 잡았다.',
    W('모두', '돛 올립니다! 예!'),
    fx('hush', B('volko', '대답하지 마시오. 그건 우리 애들 자리요.')),
    B('volko', '우리 선원 아홉이 여기서 틈에 빠졌소. 그래서 여기를 못 뜨오.'),
    W('윤슬', '틈이 뭔데요?'),
    W('꿈순이', '하늘이 갈라진 구멍입니다. 빠지면 어디로 나올지 모릅니다.'),
    W('꿈순이', '언제로 나올지도 모릅니다. 먼 옛날일 수도, 내일일 수도 있습니다.'),
    '맹주가 제 깃발을 내려다보았다. 다 해진 신발도 보았다.',
    H('저도 그렇게 떨어졌습니다. 어디서 왔는지도, 언제에서 왔는지도 모릅니다.'),
    H('그럼 이 자리로 돌아온다는 법도 없습니다. 찾으러 다니셔야 합니다.'),
    '선장은 밥그릇 열 개를 오래 보았다. 하얀 돛은 이제 점이었다.',
    B('volko', '꽉 잡으시오. 도와 달란 게 아니오. 떨어지지 말란 거요.'),
    fx('shake', '뚝. 선장이 제 손으로 배 키를 부러뜨려 호수에 던졌다.'),
    W('보리', '그걸 왜 버려요! 이제 어떻게 가요!'),
    B('volko', '물은 늘 제일 빠른 길로 가오! 내가 여태 막았던 거요!'),
    '통통배가 호수 끝에서 뛰어내려, 하얀 돛 열두 개의 머리 위를 날았다.',
    '그 앞에 소가 떠서 물풀을 씹고 있었다. 맨 앞 배가 급히 꺾다가 뒤집혔다.',
    pic('skyWorlds', '여덟째 고리가 반짝이며 떨어졌다. 아래는 바다, 섬이 하나 있었다.', {sea: 1}),
    X('3a', '저 멀리 전민동 어귀에서 억쇠의 등불이 콩알만 하게 깜빡였다.'),
    X('3b', '저 멀리 땅에서는 억쇠가 배를 올려다보며 쿵쿵 따라 뛰었다.'),
    X('3-', '저 멀리 땅에서 억쇠가 두 팔을 흔들었다. 산이 흔들리는 것 같았다.'),
    B('volko', '또 타시오. 세계가 어디든, 물길만 있으면 가오!'),
    W('윤슬', '섬사람들이 손 흔들어요! 우리가 반가운가 봐요!'),
    '섬이 한쪽으로 기울어 있었다. 물이 벌써 발목까지 차 있었다.',
    H('아닙니다. 저건 살려 달라는 겁니다.')
  ]
},
  9: {
  title: '마지막 섬',
  ask: '돌장승 천 개는 어디로 갔을까?',
  ans: '모두 물속에서 섬을 받치고 있다.',
  intro: [
    '여덟째 고리가 떨어진 섬은 가라앉고 있었다. 이백 명이 발목까지 잠겨 있었다.',
    B('volko','다 타시오! 열 명까지!'),
    W('윤슬','가래울 섬에 알립니다. 뛰지 마세요. 뛸 데도 없습니다.'),
    '한 아저씨는 이 난리에도 화분을 꼭 안고 있었다.',
    W('화분 아저씨','구 년을 키웠어. 내일쯤 꽃이 필 거야.'),
    '물속에서는 마을을 지키는 돌장승 천 개가 어깨로 섬을 받치고 있었다.',
    '맏이 하나만 물 밖에 있었다. 한 손에 고리를 쥐고, 한 손으로 우리 배를 밀쳐 냈다.',
    B('warden','밀어낸다. 다 밀어낸다.'),
    W('섬 할머니','평생 파도만 밀었거든. 인제 다 파도로 보이나 벼.'),
    '이끼 낀 어깨에 어스름이 앉아 있었다. 섬이 한 뼘 더 내려갔다.',
    '줄 맨 앞의 아이가 떨고 있었다. 맹주가 무릎을 굽혀 눈을 맞췄다.',
    H('무서우면 옆 사람을 보세요.'),
    '아이가 옆을 보았다. 화분 아저씨가 더 떨고 있었다.',
    W('섬 아이','아저씨, 화분 제가 같이 들어 줄게요.'),
    '맏이가 발을 굴렀다. 섬을 지키던 것들이 다 일어나 우리 앞을 막았다.',
    H('장승은 제가 말리겠습니다. 그동안 한 명도 뛰지 마세요.')
  ],
  outro: [
    '장승의 손바닥이 날아왔다. 맹주가 두 팔로 받아 안고 주르륵 밀려났다.',
    '섬 끝에서 발뒤꿈치가 겨우 걸렸다. 어스름이 그 바람에 떨어져 나갔다.',
    fx('shake','장승이 버티던 힘도 같이 빠졌다. 섬이 옆으로 기울었다.'),
    '아이가 미끄러지다가 장승의 새끼손가락을 붙잡았다.',
    W('섬 아이','장승님! 무서우면 옆을 봐요! 옆이요!'),
    '파도만 보던 목이 그그극 돌아갔다.',
    fx('hush','물 밑에 똑같은 얼굴이 있었다. 천 개가 맏이만 올려다보고 있었다.'),
    B('warden','너희, 거기 있었나.'),
    '돌들이 한꺼번에 허리를 폈다. 섬이 물을 쏟으며 벌떡 일어났다.',
    '맏이가 주먹을 폈다. 여덟째 고리가 깃대로 날아와 걸렸다. 짤랑.',
    S(['mar'],'한 다리로 물 위에 선 사람이 있었다. 「쥬신형 님이 들어왔습니다.」',{other:'mar'}),
    A('mar','악! 해병 쥬신형! 다리는 하나면 선다는 것이다!',{other:'mar'}),
    S(['inf'],'한 팔뿐인 사람이 물 위에 서 있었다. 「킹기태 님이 들어왔습니다.」',{house:'mar'}),
    A('inf','킹기태다. 물 위에 서 보기는 처음이다. 좀 출렁거리더라.',{house:'mar'}),
    A('mar','점호! 다 왔는지 세는 것이다! 하나!'),
    '섬사람들이 얼결에 따라 셌다. 백구십구. 이백.',
    W('화분 아저씨','이백하나. 얘는 제가 대신 대답합니다.'),
    A('mar','우리 쪽도 센다! 여덟 왔다! 둘은 오는 중이다! 그리고, 열하나!'),
    '파도 소리만 났다.',
    A('pike','열하나째는 김철수다. 못 온다. 문 안에 서 있다.'),
    A('mag','맹주님. 아까 아이한테 한 말이요. 제 책에 그대로 있어요.'),
    A('mag','김철수가 문을 닫던 날 한 말이에요. 무서우면 옆 사람을 보라고.'),
    H('저는 그걸 어디서 들었을까요.'),
    '섬은 떴는데 물이 자꾸 도로 찼다. 섬 할머니가 하늘 호수 쪽을 가리켰다.',
    W('섬 할머니','저 봐. 달이 못에 빠졌네. 물이 넘칠 만도 하지.'),
    H('그럼 달부터 올려야겠군요. 남은 고리도 그쪽에서 찾겠습니다.'),
    A('mar','바다! 좌우로 비켜선다! 실시!'),
    '바다가 갈라졌다. 하늘 호수로 이어지는 물 계단이 솟았다.'
  ]
},
  10: {
  title: '달이 내려앉은 못',
  ask: '아씨는 왜 윤슬만 노려볼까?',
  ans: '아무도 밀어 주지 않은 윤슬이다.',
  intro: [
    W('윤슬','아아, 마을 방송입니다. 달이 못에 빠져 물이 넘칩니다. 지금 건지러 갑니다.'),
    '산만 한 달이 작은 못에 반쯤 잠겨 있었다. 물결마다 은빛이 출렁거렸다.',
    '윤슬의 녹음기가 저절로 돌기 시작했다.',
    W('녹음기','아아, 마이크 시험. 하나, 둘.'),
    W('윤슬','저 이런 거 녹음한 적 없어요. …제 목소리인데요.'),
    '달 위에 여자가 앉아 있었다. 목에 건 녹음기가 긁힌 자리까지 똑같았다.',
    fx('hush','바람이 얼굴을 가린 천을 걷었다. 윤슬이었다. 머리만 하얬다.'),
    W('두 윤슬','전민동 마을 방송입니다. 지금 앞에, 제가 있습니다.'),
    '두 목소리가 한 글자도 어긋나지 않았다.',
    B('nuri','무서우면 방송을 하지. 나도 그래. 듣는 사람은 없지만.'),
    B('nuri','너도 아홉 살에 탑에 갔지. 하늘이 갈라졌고.'),
    pic('pushingHand', W('윤슬','네. 떨어지는데, 누가 저를 밀어 올렸어요.'), {child: 1}),
    B('nuri','너는 누가 밀어 줬구나. 나는 그냥 떨어졌어.'),
    B('nuri','떨어져 보니 달도 떨어지길래 잡았어. 열네 해째야. 머리가 다 셌지.'),
    '하얀 머리 위에 어스름이 앉아 있었다. 못에서 젖은 것들이 줄줄이 일어섰다.',
    B('nuri','…왜 너만. 왜 너만 올라갔어.'),
    H('제 뒤로 오십시오.'),
    W('윤슬','저랑 싸우는데 제가 빠지면 어떡해요!')
  ],
  outro: [
    '아씨의 물결이 칼처럼 쏟아졌다. 베어도 갈라졌다가 도로 붙었다.',
    '윤슬이 싸움 한가운데로 걸어 나갔다. 마이크를 켜고, 노래를 불렀다.',
    W('윤슬','달아 달아, 집에 가자. 불 켜 놓고 기다린다.'),
    '칼 하나가 맥없이 물이 되었다. 어릴 때 엄마가 불러 주던 노래였다.',
    '아씨의 입이 저도 모르게 따라 움직였다. 앞은 같았다. 끝이 달랐다.',
    B('nuri','달아 달아, 가지 마라. 너도 가면 나 혼자다.'),
    '제 노래를 제가 듣고 아씨가 울었다. 어스름이 눈물에 미끄러졌다.',
    W('윤슬','미안해요. 나만 올라가서.'),
    B('nuri','네가 왜 미안해. …나도 누구 하나 밀어 줄걸. 그 생각은 했어.'),
    fx('shake','열네 해 버틴 팔에서 힘이 빠졌다. 달이 떨어졌다.'),
    '맹주가 받았다. 그 큰 달을 두 손으로 받고, 무릎까지 땅에 박혔다.',
    H('받았습니다. 올리겠습니다.'),
    '달이 물을 뚝뚝 흘리며 떠올랐다. 넘치던 물이 빠지고, 온 호수가 환해졌다.',
    '윤슬이 못가에 엎드려 손을 끝까지 뻗었다.',
    W('윤슬','잡아요. 이번엔 제가 끌어 줄게요.'),
    B('nuri','손이 왜 이렇게 차.'),
    W('윤슬','무서워서요. 저 맨날 이래요.'),
    B('nuri','알아. 나도 그래. …세계마다 우리가 하나씩 있나 봐.'),
    H('저를 보신 적은 없습니까. 저도 어디선가 떨어졌습니다.'),
    B('nuri','못 봤어. 봤으면 잡았지. 근데 떨어지던 날, 이상한 탑을 봤어.'),
    B('nuri','한빛탑 위에 똑같은 탑이 또 있더라. 거꾸로 서서, 꼭대기끼리 맞대고.'),
    B('nuri','나는 여기 있을게. 누가 또 떨어지면 받아야지.'),
    '달빛이 먼 모래톱까지 닿았다. 불기둥 하나가 흔들리지도 않고 서 있었다.',
    pic('stillBlast','떨어진 세계 한 조각이 터지다 말고 멈춰 있었다. 불 속에 사람들이 서 있었다.')
  ]
},
  11: {
  title: '멈춘 폭발 속으로',
  ask: '꺼진 세계의 사람들은 죽었을까?',
  ans: '멈췄을 뿐이다. 땡.',
  intro: [
    pic('stillBlast','꿈돌이가 「반짝」 끈 그 별, 할아버지네 세계였다. 터지는 순간에 멈춰 있었다.'),
    '깃발이 바람도 없이 그쪽으로 펄럭였다. 아홉째 고리가 저 불 속에 있었다.',
    '불길은 꽃잎처럼 굳었다. 공중에 걸린 모래알이 뺨에 톡톡 부딪혔다.',
    '사람들은 뛰던 채로 굳어 있었다. 모두 우리 쪽을 보고 있었다.',
    fx('shake','바삭. 소리까지 멈춘 곳이라 천둥이 친 줄 알았다.'),
    W('보리','소보루예요. 죄송해요.'),
    '공원 의자의 할아버지도 지팡이를 짚고 따라와 있었다.',
    W('의자의 할아버지','저 애. 우리 옆집 애여. 저기, 뛰는 애.'),
    W('꿈순이','지워진 세계입니다. 남은 것이 없어야 합니다.'),
    '그러면서 꿈순이는 멈춘 아이의 눈앞에 손을 흔들어 보았다.',
    '붉은 전갈 하나가 사람 다섯을 업고 그 사이를 지나갔다.',
    '불 밖에 고이 내려놓고, 모래를 털어 주고, 도로 뛰어 들어갔다.',
    W('보리','저 전갈은 왜 안 멈췄어요?'),
    A('mag','별이 꺼져도, 무언가 꼭 붙들고 있으면 안 멈춰요. 문 안의 김철수처럼요.'),
    B('shara','천스무 명 날랐다. 비켜라. 만 명 남았다.'),
    '왕관 위의 어스름이 전갈의 눈을 가렸다. 등에서 아이가 미끄러졌다.',
    '맹주가 받으려고 두 손을 뻗었다. 전갈은 뺏으려는 줄 알고 홱 돌아섰다.',
    '모래에서 작은 전갈들이 일어나 우리를 에워쌌다.',
    B('shara','내 등의 아이들에게 손대지 마라!')
  ],
  outro: [
    '전갈의 독침이 맹주의 귀를 스쳐 모래에 박혔다. 여덟 다리가 한꺼번에 꺾였다.',
    '등의 다섯이 쏟아졌다. 맹주가 둘을 받고 보리가 하나를 받았다.',
    '남은 둘은 전갈이 제 몸을 깔아 받았다. 어스름이 그 밑에 깔려 터졌다.',
    B('shara','다쳤나. 누구 다쳤나.'),
    H('한 분도 안 다쳤습니다. 다음은 저희가 업겠습니다.'),
    '이어달리기였다. 전갈의 등에서 맹주의 등으로, 보리의 등으로, 불 밖으로.',
    '할아버지는 지팡이를 버리고 뛰었다. 옆집 아이를 업고 제일 먼저 들어왔다.',
    W('의자의 할아버지','근디 얘가 안 내려. 아직도 뛰고 있어.'),
    W('보리','얼음땡이면, 이거죠 뭐. …땡.'),
    '보리가 아이의 이마를 톡 쳤다. 아무 일도 없었다.',
    S(['cle'],'그 손 위에 덴 손 하나가 겹쳐졌다. 숨을 돌려 놓는 황대웅이었다.'),
    A('cle','혼자서는 안 깨어나요. 한 번 더 해요. 같이.'),
    fx('hush','땡.'),
    '어디선가 숨소리가 났다. 후.',
    '아이가 뛰던 힘 그대로 보리의 품에 와서 부딪혔다.',
    W('옆집 아이','어디까지 뛰면 돼요?'),
    W('보리','…여기까지. 다 왔어.'),
    W('꿈순이','지워진 게… 아니었습니까.'),
    W('꿈순이','그럼 땅이 조용해진 것도, 없어져서가 아니라 멈춰서였습니다.'),
    W('보리','하나도 안 가벼워졌네요. 탑 안의 분은 열 개를 그대로 들고 계시고요.'),
    W('의자의 할아버지','그럼 우리 집도 있겄네. 나는 남아서 더 업을라네.'),
    '전갈이 모래에서 아홉째 고리를 꺼냈다. 별이 꺼져서 짤랑 대신 툭, 했다.',
    S(['fly'],'그래도 날개 꺾인 사람이 나타났다. 「김썬규 님이 들어왔습니다.」',{other:'fly'}),
    A('fly','바람 읽는 게 일인데 바람이 없네. 그래도 느낌은 좋아.',{other:'fly'}),
    S(['inf'],'그래도 한 팔뿐인 사람이 나타났다. 「킹기태 님이 들어왔습니다.」',{house:'fly'}),
    A('inf','킹기태다. 불이 꺼졌다고 안 설 수는 없지.',{house:'fly'}),
    '멈춘 불길 사이로 흰 앞치마가 걸어왔다. 손에 든 빵에서 김이 올랐다.',
    W('앞치마 두른 사람','보리야. 밥은 먹었니.')
  ]
},
  12: {
  title: '바다를 문 사자',
  ask: '세계를 하나로 뭉치면 안 될까?',
  ans: '하나가 되려면 누군가 사라져야 한다.',
  intro: [
    '보리를 부른 사람을 따라 댐 위로 올라갔다. 둑 위에 상이 차려져 있었다.',
    '세계들이 떨어지며 바다 넷이 여기로 몰렸다. 댐 하나가 그걸 막고 있었다.',
    '댐이 갈라진 자리는 돌사자가 이로 꽉 물고 있었다. 턱이 덜덜 떨렸다.',
    '소 한 마리가 상 옆을 지나갔다.',
    card('금실','성심당 주인', W('금실','앉으세요. 하얀 기사들은 제가 보냈어요. 오늘은 부탁하러 왔고요.')),
    '의자가 하나 남았다. 맹주가 손을 대자 보리가 벌떡 일어났다.',
    W('보리','거긴 앉지 마세요!'),
    W('금실','남편 자리예요. 세상을 떠난 지 오래인데, 아직 못 치웠어요.'),
    W('금실','세계마다 그이가 하나씩 있잖아요. 어디에는 살아 있어요.'),
    W('금실','빵 반죽으로 열 세계를 겹치고, 고리 열 개로 꼭 묶을 거예요.'),
    W('금실','그럼 아주 하나로 굳어요. 그이도 다시 만나요.'),
    W('윤슬','그럼 달못의 저랑 저는요? 둘 중에 누가 남아요?'),
    W('금실','덜 아픈 쪽이요. 그럼 다들 한 번만 울면 돼요.'),
    '상 끝에서 빵이 줄고 있었다. 꿈돌이였다. 입도 없는데 먹고 있었다.',
    W('꿈돌이','어렵다. 그냥 별을 끄면 되는데.'),
    W('금실','사자야, 너도 쉬어. 내내 물고 있었잖아.'),
    '금실이 빵을 사자의 코에 대 주었다. 눈이 감겼다. 턱이 스르르 벌어졌다.',
    fx('shake','댐이 쩍 갈라졌다. 물보다 먼저 어스름이 새어 나와 사자를 덮었다.'),
    '사자가 화들짝 도로 물었다. 까매진 눈으로, 다가오는 것은 다 물었다.',
    '어스름이 둑 밑까지 흘렀다. 까만 것들이 기어 올라와 사자 앞을 막았다.',
    H('놓지 마십시오! 그대로 물고 계십시오!')
  ],
  outro: [
    '사자가 깃대를 물고 흔들었다. 맹주가 깃대에 매달려 두 바퀴를 돌았다.',
    '돌던 발이 갈기의 어스름을 걷어찼다. 사자가 깃대를 뱉고 댐을 도로 물었다.',
    '잇새로 네 빛깔 물이 뿜어 나왔다. 돌로 막으면 돌이, 문짝이면 문짝이 날아갔다.',
    W('꿈돌이','터지면 다 젖어. 꿈돌이가 끌게. 하나.'),
    W('금실','반죽이요! 반죽은 갈라진 데 딱 붙어요!'),
    '금실이 반죽통을 엎었다. 혼자 치대기에는 너무 컸다.',
    '보리가 소매를 걷고 옆에 붙었다. 하나, 둘. 하나, 둘.',
    '네 손이 한 사람 손처럼 움직였다. 서로 쳐다보지도 않았다.',
    '사자의 잇자국 사이로 반죽이 꾹꾹 들어찼다. 물이 뚝 그쳤다.',
    H('이제 놓으셔도 됩니다.'),
    B('tombbeast','턱 빠지는 줄 알았네. …이거, 한 입만 먹어도 되나.'),
    H('안 됩니다.'),
    W('꿈돌이','안 터졌네. 하나는 셌으니까, 다음엔 둘부터 세고 끌 거야.'),
    W('윤슬','보리 님. 방금 두 분, 손이 똑같았어요.'),
    fx('hush', W('금실','보리야, 집에 가자. 엄마가 기다릴게.')),
    W('윤슬','그 쪽지요. 「사람은 두고 고리만 가져올 것.」 어머니 글씨였어요?'),
    W('보리','네. 말하려고 했어요. 그 말이… 가는 중이었어요.'),
    S(['pike'],'늘 늦는 앗민도 이번에는 고개를 끄덕여 주지 않았다.'),
    '윤슬이 젖은 녹음기를 닦으며 등을 돌렸다.',
    H('빵은 맛있었습니다.'),
    '금실은 상을 접었다. 빈 의자부터 챙겨 갔다.',
    '보리는 깃대의 고리를 세고 있었다. 아홉. 눈이 마주치자 손을 감췄다.',
    '물이 빠진 둑 아래로 사막이 드러났다. 반죽이 벌써 노릇하게 익어 있었다.',
    '거기는 해가 지지 않았다. 왕릉 꼭대기에서 누가 마지막 고리를 쥐고 있었다.'
  ]
},
  13: {
  title: '잠 못 드는 왕',
  ask: '임금님은 왜 눈을 못 감을까?',
  ans: '제가 자면 나라가 꺼질까 봐.',
  intro: [
    W('보리','고리 아홉 개요. 저 임금님이 쥔 게 마지막이에요.'),
    '해가 하늘 한가운데 못 박힌 나라였다. 모래 위로 뾰족한 왕릉이 솟아 있었다.',
    '문지기가 서서 잤다. 요리사는 국을 저으며 잤다. 코 고는 박자가 딱딱 맞았다.',
    W('윤슬','이 나라 노래인가 봐요. 이 절까지 있네요.'),
    '임금 마루만 깨어 있었다. 눈 밑이 무릎까지 처졌다. 두 손에 고리가 있었다.',
    B('king','재우러 왔느냐. 다들 그러더라. 짐이 자면 다 꺼진다.'),
    W('보리','짐이요? 무슨 짐이요?'),
    B('king','나 말이다. 얼마 전에 딱 한 번 졸았다. 그새 별이 하나 꺼졌다.'),
    W('윤슬','그건 꿈돌이가 끈 거예요. 임금님이 졸아서가 아니고요.'),
    B('king','짐이 잤다. 꺼졌다. 그거면 되었다.'),
    S(['sha'],'고리 속에서 으스스한 목소리가 났다.',{other:'sha'}),
    A('sha','조심해. 자장가 불러 줬더니 병사를 부르더라.',{other:'sha'}),
    S(['inf'],'고리 속에서 굵은 목소리가 났다.',{house:'sha'}),
    A('inf','저 양반 좀 재워라. 옆에 선 나까지 졸리다.',{house:'sha'}),
    B('king','짐은 안 잔다! 재우려는 자는 다 내쫓아라!'),
    '마루가 발을 굴렀다. 모래에서 병사들이 눈을 감은 채 일어났다.',
    H('제가 재워 드리겠습니다. 다들 물러나세요.')
  ],
  outro: [
    '병사들이 하품을 하며 칼을 떨어뜨렸다. 마루가 고리를 통째로 휘둘렀다.',
    '맹주가 그 고리를 두 손으로 받았다. 어스름이 튕겨 나갔다.',
    '마루는 놓지 않았다. 맹주도 놓지 않았다. 고리 하나를 마주 잡은 꼴이었다.',
    H('하룻밤만 바꿔 서시죠. 해 뜨면 깨워 드리겠습니다.'),
    B('king','네놈을 어찌 믿고. 짐은 하나도 안 졸리…'),
    '드르렁.',
    '해가 움직였다. 처음으로 모래 끝에 닿더니, 쑥 들어갔다. 밤이 왔다.',
    '맹주는 고리를 쥐고 섰다. 처음에는 할 만했다.',
    '팔이 저렸다. 다리가 떨렸다. 별은 아주 천천히 돌았다.',
    '윤슬이 자다 깨서 보았다. 맹주는 서 있었다. 한참 자다 또 깼다. 서 있었다.',
    '이번에는 한 번도 안 졸았다.',
    '윤슬의 이불이 두 장이 되어 있었다. 보리가 이불도 없이 웅크리고 잤다.',
    fx('hush','해가 떴다. 마루가 눈을 떴다. 눈가가 젖어 있었다.'),
    B('king','짐이 잤는데… 꺼지지 않았구나.'),
    H('네. 바꿔 서도, 다 그대로 있습니다.'),
    '맹주는 제가 한 말을 듣고 한빛탑 쪽을 보았다.',
    H('저 탑도 이렇게 하면 되겠습니다.'),
    '마루가 손을 폈다. 너무 오래 쥐어서 한 손가락씩 펴졌다. 짤랑. 열 개째였다.',
    S(['sha'],'등 뒤에 허리 굽은 사람이 서 있었다. 「킹태곤 님이 들어왔습니다.」',{other:'sha'}),
    A('sha','놀랐지? 뒤에서 나타나는 게 취미야.',{other:'sha'}),
    S(['inf'],'한 팔뿐인 사람이 서 있었다. 「킹기태 님이 들어왔습니다.」',{house:'sha'}),
    A('inf','킹태곤이 해 질 때까지만 봐 달라더라. 여긴 해가 안 지더라.',{house:'sha'}),
    S('all','열 사람이 다 모였다. 이천 년 만이었다. 맹주가 이름을 불렀다.'),
    '킹기태. 방패가 쿵. 썽기원. 고삐가 철썩. 김썬규. 휘파람이 휙.',
    '쥬신형. 「악!」 이앙기. 활시위가 핑. 황대웅. 주먹이 뚝.',
    '짱규창. 종이 딩. 이밍규. 책장이 사락. 킹태곤. 어느새 뒤에서 「여기.」',
    '앗민. 조용했다.',
    H('앗민 님?'),
    A('pike','가는 중이다.'),
    fx('shake', S('all','열 사람이 한꺼번에 발을 굴렀다. 쿵. 모래 나라가 통째로 튀어 올랐다.')),
    '자던 백성이 다 깼다. 서로 얼굴을 보더니, 도로 잤다.',
    '그 소리가 문 안까지 갔다. 허공에 가는 금이 갔다.',
    pic('manStanding', B('far','…소리가 많이 나네. 다들 왔냐.')),
    fx('hush','열 사람이 다 입을 열었다. 말이 안 나왔다.'),
    A('inf','…왔다. 다 왔다.'),
    H('고리 열 개, 다 모았습니다. 지금 걸러 가겠습니다.'),
    B('far','잘됐네. 팔이 좀 저렸는데.'),
    '금이 닫혔다. 그때 발 구른 자리가 푹 꺼지고, 모래가 빠져나갔다.',
    pic('sandTower','모래 속에서 창문이 나왔다. 계단이 나왔다. 파묻혀 있던 한빛탑이었다.'),
    W('보리','한빛탑이 왜 모래 밑에 있어요?'),
    W('꿈순이','떨어진 세계들이 탑 위에 쌓였습니다. 이 모래 나라가 탑을 덮은 겁니다.'),
    W('윤슬','산비탈의 까만 문은요? 거기가 뒷문이라면서요.'),
    W('꿈순이','그 문도 이번에 같이 묻혔습니다.'),
    H('그럼 내려가야겠군요. 가서 고리를 걸겠습니다.'),
    '구멍을 내려다보았다. 탑은 아래로 뻗어 있고, 맨 밑에서 별이 반짝였다.',
    W('윤슬','…이상해요. 바닥이 하늘이에요.')
  ]
},
  14: {
  title: '아무도 안 온 동네',
  ask: '저쪽 전민동 사람들은 어디를 보고 있을까?',
  ans: '아직 안 온 누군가를.',
  intro: [
    '지금 걸러 가겠다고 했다. 그런데 한빛탑 밑으로 뛰어내렸더니 하늘이 나왔다.',
    X('13a','위에서 마루네 요리사가 밤 차례를 부르는 소리가 났다. 곧 안 들렸다.'),
    X('13b','위에서 마루가 외쳤다. 「하룻밤 들르기로 했느니라!」 곧 안 들렸다.'),
    X('13-','위에서 마루가 우리를 불렀다. 곧 안 들렸다.'),
    '떨어진 곳은 전민동이었다. 창은 캄캄하고, 시계는 집집마다 열두 시 십 분이었다.',
    W('윤슬','아아. 전민동 마을 방송입니다. 들리시면 대답해 주세요.'),
    '스피커에서 바람 소리만 났다.',
    W('보리','우리 동네가 아니에요. 회관 지붕에 맹주님이 뚫은 구멍이 없어요.'),
    '회관에는 점심상이 차려진 채였다. 보리가 저도 모르게 먼지 앉은 숟가락을 닦았다.',
    W('꿈순이','또 하나의 전민동입니다. 우리 별 열 개에는 없는, 오래전에 멈춘 곳입니다.'),
    W('윤슬','전민동이 둘이라고요? 그럼 우리 전민동은 어디 있어요?'),
    pic('twoTowers','하늘에 우리 한빛탑이 거꾸로 매달려 있었다. 온 동네가 그 밑에 줄을 서 있었다.', {city: 1}),
    W('꿈순이','저 위입니다. 탑 둘이 꼭대기를 맞대고 있어, 떨어지다 건너온 겁니다.'),
    H('그럼 또 늦습니다. 기다리고 계시는데.'),
    '다들 숨도 안 쉬고 멈춰 있었다. 그런데 할머니 한 분의 눈이 맹주를 보았다.',
    '맹주가 옆으로 비켜섰다. 할머니의 눈이 따라왔다.',
    W('윤슬','아시는 분이에요?'),
    H('모르는 분입니다.'),
    '줄 끝에 빈자리가 하나 있었다. 그 옆 벤치에 진흙 덩이가 앉아 있었다.',
    B('mire','여기 자리 있어요. 자리 있어요.'),
    H('누구 자리입니까.'),
    B('mire','…누구였더라.'),
    '보리가 다리가 풀려 그 빈자리를 짚었다. 진흙 덩이의 어깨에서 어스름이 부풀었다.',
    '가로등이 하나씩 꺼졌다. 진흙 속에서 까만 것들이 따라 일어섰다.',
    fx('dark', B('mire','자리 있다고 했잖아요.'))
  ],
  outro: [
    '진흙이 벤치째 덮쳐 왔다. 맹주가 두 팔로 벤치를 받았다.',
    '부수지 않았다. 있던 자리에 도로 내려놓고, 한 걸음 물러섰다.',
    B('mire','안 앉아요?'),
    H('남의 자리에는 안 앉습니다.'),
    B('mire','저는 진흙이예요. 이 벤치가 나무였을 때부터 맡았어요.'),
    B('mire','그 사람이 오면 비켜 줄 거예요. 안 와서 못 비켜요.'),
    '윤슬이 손수건을 꺼내 빈자리에 폈다.',
    W('윤슬','이걸로 맡아 놔요. 그럼 일어나도 돼요.'),
    '진흙이가 처음으로 허리를 폈다. 뚝. 뚝. 어스름이 굴러떨어졌다.',
    B('mire','그래도 안 오면요?'),
    '윤슬은 대답하지 못했다. 손수건 귀퉁이만 다시 폈다.',
    '아까 그 할머니의 주머니에 쪽지가 비죽 나와 있었다. 「오늘 온다고 했다.」',
    '옆 사람 주머니에도 있었다. 그 옆 사람도. 글씨는 다 다른데 말이 똑같았다.',
    '한 장은 뒷면까지 빼곡했다. 맨 끝줄만 짧았다. 「오늘은.」',
    W('보리','온 동네가 한 사람을 기다린 거예요? …누구를요?'),
    '맹주의 손이 저도 모르게 제 주머니로 갔다.',
    '진흙이가 맹주를 보고 입을 벌렸다. 하려던 말을 잊은 얼굴이었다.',
    H('…갑시다. 집에 갈 길을 찾아야 합니다.'),
    '맹주는 줄을 지나쳐 걸었다. 할머니의 눈이 끝까지 따라왔다.',
    fx('hush','거리 끝에서 불빛이 움직였다. 움직이는 것은 우리뿐이었는데.'),
    '수염 긴 사람이 별 그려진 등불을 들고 왔다. 우리 얼굴을 하나씩 비췄다.',
    '등불이 보리의 얼굴에서 멈췄다. 그리고 툭 떨어졌다.',
    W('등불 든 사람','…보리야?')
  ]
},
  15: {
  title: '거꾸로 선 탑',
  ask: '꿈돌이는 무엇을 못 보게 할까?',
  ans: '누가 닦아 놓은 빈자리 하나를.',
  intro: [
    card('밀알', '저쪽 전민동에 혼자 남은 사람', W('밀알', '밀알입니다. 딸이 올까 봐 이 등불을 안 놓았더니, 저만 안 멈췄습니다.')),
    W('보리', '별 아저씨. 저희 아빠랑 똑같이 생기셨어요. 아빠는 돌아가셨는데.'),
    W('밀알', '저한테도 보리가 있었습니다. 세계마다 같은 사람이 하나씩 있으니까요.'),
    pic('twoTowers', '탑 두 개가 뾰족한 끝을 맞대고 있었다. 하나는 땅에 서고, 하나는 하늘에 매달려서.'),
    W('윤슬', '저 하늘 위가 우리 집인데, 어떻게 가요?'),
    W('밀알', '저희 탑을 오르면 여러분의 한빛탑에 닿습니다. 건너갈 길이 있을지도 모릅니다.'),
    '밀알이 등불을 들고 저쪽 탑으로 앞장섰다. 자꾸 보리를 돌아보았다.',
    '벽에 하늘 지도가 있었다. 별이 있던 자리마다 구멍이 났다. 열 개였다.',
    W('밀알', '저희 탑의 별 열 개입니다. 하루에 하나씩, 다 꺼졌습니다.'),
    A('cav', '그 별들, 우리도 봤다. 문이 열리기 전에 하루에 하나씩 꺼졌지.'),
    fx('shake', '꼭대기 가까이에서 위아래가 뒤집혔다. 모두 천장에 떨어졌다. 보리의 빵도.'),
    pic('twoTowers', '창밖으로 우리 한빛탑 꼭대기가 코앞이었다. 그 너머로 우리 갑천이 보였다.'),
    W('윤슬', '달못의 제가 본 게 이거예요. 우리 머리 위에 내내 탑이 하나 더 있었어요.'),
    W('보리', '그럼 저 안에 김철수 님도 계시겠네요. …팔 아프실 텐데.'),
    '창에 손을 대 보았다. 두꺼운 벽 같았다. 두드려도 소리가 안 건너갔다.',
    '맨 위 문 앞에 꿈돌이가 서 있었다. 손가락 두 개를 벌써 들고 있었다.',
    B('orbel', '안녕! 여기까지 왔네. 근데 이 문은 안 돼. 보면 슬퍼져.'),
    H('깃발이 자꾸 그 문 쪽으로 펄럭입니다. 창문은 다 닫혔는데요.'),
    fx('dark', '꿈돌이가 고개를 갸웃했다. 없던 입이 쭉 찢어지며 벌어졌다.'),
    B('orbel', '그럼 꿈돌이가 다 꺼 줄게. 아무것도 안 보이게. 하나, 둘.'),
    '벽에서 까만 것들이 쏟아져 나와 문 앞을 막았다. 머리 위로는 돌이 떨어졌다.',
    M('하늘에서 돌이 떨어진다. 붉은 칸이 보이면 흩어져라.')
  ],
  outro: [
    '꿈돌이의 돌은 하나 쳐 내면 둘이 떨어졌다. 이길 수 있는 상대가 아니었다.',
    '이앙기가 쏜 화살이 돌 하나를 비껴 놓았다. 한 사람이 지나갈 만했다.',
    A('inf', '가라. 여기는 해 뜰 때까지 막는다.'),
    '맹주는 이기러 가지 않았다. 돌 사이를 미끄러져 문에 깃대를 댔다. 문이 열렸다.',
    '떨어지던 돌이 전부 그 자리에 멈췄다. 꿈돌이의 손가락이 떨리고 있었다.',
    W('밀알', '저는 그 문을 날마다 밀었습니다. 한 번도 안 열렸는데요.'),
    B('orbel', '봐. 봤으면 이제 너희도 못 잊어.'),
    '둥근 방이었다. 벽에는 고리를 걸던 못 열 개만 남고, 먼지가 눈처럼 쌓였다.',
    pic('twoSeats', '방 한가운데 돌바닥에 발자국 두 개가 무릎 깊이로 파여 있었다.'),
    A('inf', '파낸 게 아니다. 서 있으면 저렇게 된다.'),
    A('inf', '…오래 서 있으면.'),
    H('여기 서 계시던 분은 누구십니까.'),
    B('orbel', '말 못 해. 규칙이야. 꿈돌이는 보기만 해.'),
    '찢어졌던 입이 도로 없어졌다. 꿈돌이가 간 자리에 사탕이 하나 있었다.',
    '이밍규가 벽 밑에서 해진 책을 주웠다. 펴지 않고 품에 넣었다.',
    W('윤슬', '발자국이 밖으로 나가요. 질질 끌었어요. 여기서 한 번 돌아봤고요.'),
    W('보리', '뭘 돌아봤는데요?'),
    fx('hush', pic('twoSeats', '파인 발자국 옆에 자리가 하나 더 있었다. 거기만 먼지가 없었다.')),
    '누가 어제 닦은 것처럼 반들반들했다.',
    A('inf', '바꿔 줄 사람 자리다. …안 왔구나.'),
    '맹주는 그 자리로 한 발을 들었다가, 밟지 못하고 도로 내렸다.',
    H('저희 탑의 그분도 저렇게 되기 전에 가야 합니다. 서두릅시다.'),
    '창밖에서, 줄 서서 멈춰 있던 이웃 하나의 고개가 우리 쪽으로 돌아왔다. 뚝.'
  ]
},
  16: {
  title: '얼음땡',
  ask: '까만 눈의 이웃들은 누구를 찾을까?',
  ans: '온다고 한 사람.',
  intro: [
    '위로는 못 간다. 길을 찾아 사흘을 헤맸다. 눈이 까매진 이웃들이 골목마다 서성였다.',
    W('밀알','(작게) 탑 문이 열려서, 기다리던 사람이 온 줄 압니다. 움직이면 붙잡습니다.'),
    W('보리','얼음!'),
    '이웃 하나가 보리의 얼굴을 두 손으로 잡고 들여다보았다. 코가 닿았다.',
    W('까만 눈의 이웃','온다고 한 사람?'),
    '보리가 고개를 젓자 손을 놓고 가 버렸다. 무는 게 아니라 묻고 있었다.',
    W('밀알','(작게) 다리로 가십시오. 거기가 여러분 동네와 제일 가깝습니다.'),
    '몇 걸음 뛰고 얼음, 몇 걸음 뛰고 땡. 그렇게 골목 열둘을 지났다.',
    S(['pike'],'늘 늦는 앗민이 한 박자 늦게 멈췄다. 골목의 고개가 다 돌아왔다.'),
    A('pike','멈추는 중이었다.'),
    '누가 맹주의 소매를 잡았다. 줄에서 맹주만 보던 그 할머니였다.',
    W('까만 눈의 할머니','온다고 한 사람?'),
    fx('hush','맹주는 고개를 저으려고 했다. 저어지지 않았다. 할머니도 놓지 않았다.'),
    '같은 물음이 온 골목에 번졌다. 윤슬이 맹주를 잡아끌었다. 소매가 찢어졌다.',
    '도시 끝 갈대밭으로 뛰어들었다. 갈대 절반이 안 흔들렸다. 꽂힌 화살이었다.',
    '다리를 등지고 사냥꾼이 서 있었다. 어스름 감긴 활시위가 손목에 파고들어 있었다.',
    B('hagen','내가 온 뒤로 이 다리를 건넌 건 바람뿐이다.'),
    '갈대밭에서 다리를 지키는 이들이 하나씩 일어나 길을 막았다.',
    B('hagen','소매에 어스름이 묻었군. 그걸 묻히고는 이 다리를 못 건넌다.')
  ],
  outro: [
    '사냥꾼의 마지막 화살이 뺨을 스쳤다. 활 든 이앙기가 딱 한 대를 마주 쏘았다.',
    '툭. 손목에 박혀 있던 활시위가 끊어졌다. 어스름이 같이 풀려 나갔다.',
    A('arc','저 갈대밭, 네가 다 심었냐. 농사 한번 크게 지었네.'),
    B('hagen','나는 보라매다. 앞만 보고 지켰다. …뒤에는 뭐가 있나.'),
    W('윤슬','우리 동네요. 불 켜져 있어요.'),
    '보라매가 돌아보았다. 어둠 끝에 창문만 한 불빛이 하나 있었다.',
    B('hagen','저렇게 작은 거였나.'),
    W('윤슬','가까이 가면 커요.'),
    '갈대밭 너머에서 아까 그 할머니의 목소리가 들렸다. 온다고 한 사람?',
    B('hagen','분이 할머니다. 동네가 멈추기 전에도 날마다 물었지. 나는 아니라고 했고.'),
    H('누구를 기다리는 겁니까.'),
    B('hagen','그걸 잊었다더군. 기다리는 것만 남고.'),
    '맹주는 찢어진 소매를 내려다보았다. 조각은 할머니가 쥐고 있었다.',
    X('13a', A('sha','마루네는 오늘 문지기 차례겠네. 우리도 집에 가자고.')),
    X('13b', A('sha','마루네 밤도 하룻밤 서 줘야지. 죽으면 못 서. 내가 알아.')),
    X('13-', A('sha','다리만 건너면 집이네. 난 이럴 때가 제일 무섭더라.')),
    W('보리','별 아저씨도 같이 가요.'),
    W('밀알','저는 못 갑니다. 우리 보리가 올지도 모르니까요.'),
    W('보리','엄마 말대로 세계가 하나가 되면요. 그럼 아저씨도 우리 집에 와요?'),
    '밀알은 대답하지 못했다. 한참 만에 다른 것을 물었다.',
    W('밀알','그 집은 저녁을 몇 시에 먹습니까.'),
    W('보리','여섯 시요. 늘 한 자리가 남아요.'),
    '밀알은 탑으로 돌아갔다. 두 번 돌아보았다.',
    fx('shake','땅이 울렸다. 온 도시가 물으며 걸어오고 있었다. 온다고 한 사람?'),
    W('보리','얼음! 얼음!'),
    '멈춘 것은 우리뿐이었다.'
  ]
},
  17: {
  title: '원촌교의 밤',
  ask: '저 문 앞의 깃발 열 개는 누가 꽂았을까?',
  ans: '아직 모른다. 그런데 무늬가 우리 것과 똑같다.',
  intro: [
    pic('twoTowers', '이 다리만 건너면 집이었다. 그런데 불 꺼진 도시가 통째로 따라 올라섰다.', { city: 1 }),
    pic('twoSeats', '다리 끝에 까만 문이 서 있었다. 그 앞에 낡은 깃발 열 개가 꽂혀 있었다.', { flags: 1 }),
    A('pike', '저쪽 탑의 뒷문이다. 우리 탑의 뒷문처럼 여기까지 날아온 거다.'),
    A('pike', '저건 내 깃발이다. 그런데 난 여기 온 적이 없다.'),
    A('mag', '저쪽 세계에도 우리 같은 열 사람이 있었나 봐요. 문짝이 다 손자국이에요.'),
    '윤슬이 버릇대로 문에 녹음기를 댔다. 쉬이, 하는 소리뿐이었다.',
    W('윤슬', '빈 소리네요. 그래도 안 지울래요.'),
    '앗민이 그 옆의 허공에 창끝을 댔다.',
    A('pike', '집에 가는 문은 여기 없다. 내가 새로 긋는다. 그동안 세 번만 막아라.'),
    A('mar', '악! 점호! 열까지 이상 무! 열하나는 김철수 자리! 비워 둔다는 것이다!'),
    '맹주가 열둘, 윤슬이 열셋이었다. 보리가 손을 반만 들었다.',
    W('보리', '열넷. 근데 저까지 세도 돼요?'),
    A('mar', '벌써 셌다! 많이 늘었다는 것이다!'),
    '까만 눈의 사람들 사이로 소 한 마리가 풀을 씹으며 지나갔다.',
    W('까만 눈의 이웃들', '온다고 한 사람? 온다고 한 사람?'),
    '이웃들 머리 위로 까만 어스름이 새 떼처럼 날아왔다.',
    fx('shake', A('inf', '문이 열릴 때까지 막아라! 이웃들은 다치게 하지 말고!')),
    M('보스는 없다. 세 번 막으면 된다. 방향을 누르면 그쪽부터 노린다.'),
  ],
  outro: [
    S(['inf', 'cav', 'cle'], '셋째 물결까지 왔다. 킹기태가 받고, 썽기원이 밀고, 황대웅이 넘어진 이웃을 눕혔다.'),
    S(['arc', 'fly'], '「왼쪽!」 김썬규가 난간 위에서 외쳤다. 이앙기의 한 대가 어스름 일곱을 꿰었다.'),
    S(['mar', 'mag'], '쥬신형이 강물을 일으켜 세웠다. 이밍규는 다리에 「여기까지」라고 적었다.'),
    '앞줄이 정말로 그 글씨 앞에 멈췄다. 킹태곤이 뒤에서 쑥 나타나자 뒷줄도 멈췄다.',
    '귀 먹은 짱규창이 다리에 손바닥을 대고 발소리를 셌다.',
    A('mon', '다 멈췄습니다. 한 사람만 빼고요.'),
    fx('dark', '강 건너 불빛이 다 꺼졌다. 발소리 하나가 느릿느릿 다가와 섰다.'),
    fx('hush', W('어둠 속의 목소리', '거기. 몇 시냐.')),
    '길 가던 사람이 묻는 말투였다. 킹기태의 방패가 스르르 내려갔다.',
    H('열두 시 십 분입니다. 이 동네 시계는 다 그렇습니다.'),
    W('어둠 속의 목소리', '…늦는군.'),
    fx('shake', '기다리던 대답이 아니었는지, 발소리가 돌아갔다. 까만 눈들이 다시 떠졌다.'),
    '앗민이 처음으로 제시간에 문을 열었다. 그런데 누가 남아서 밀어야 닫히는 문이었다.',
    '사냥꾼 보라매가 활을 내려놓고, 까만 눈들 쪽으로 걸어갔다.',
    B('hagen', '이발소 최 씨. 머리가 많이 자랐군.'),
    '까만 눈 하나가 깜빡였다. 뻗었던 손이 내려갔다.',
    B('hagen', '이름은 내가 다 안다. 여태 겨누기만 했으니, 이제 인사를 해야지.'),
    B('hagen', '문은 여기서 내가 밀마. 어서들 가라.'),
    H('…교대하러 올게요.'),
    B('hagen', '그 말을 믿고 줄 선 게 이 동네다. 맨 뒤에 서 있으마.'),
    A('pike', '꼭 지켜라. 나는 그 말을 해 놓고 이천 년을 못 지켰다.'),
    '분이 할머니가 소매 조각을 쥐고 맹주만 보고 있었다. 맹주는 문을 밀었다.',
    '닫히는 문 사이로 이름을 부르는 소리가 났다. 우체부 김 씨. 신발 가게 순이. 그리고…',
    '돌아온 대전에는 눈이 내렸다. 나갈 때는 감이 익던 가을이었다.',
    X('3a', B('bargan', '오셨슈! 전민동 어귀에서 등 켜고 백 일을 기다렸슈.')),
    X('3b', B('bargan', '찾았슈! 백 일을 찾아다녔슈. 짚신이 열 켤레유.')),
    X('3-', B('bargan', '오셨슈! 백 일이나 됐슈. 목 빠지는 줄 알았슈.')),
    H('백 일이요? 저희는 사흘 만에 왔습니다.'),
    pic('skyWorlds', '눈 오는 하늘에 열 세계가 다닥다닥 떠 있었다. 누가 끌어모은 것 같았다.', { ten: 1, snow: 1 }),
  ],
},
  18: {
  title: '도깨비 씨름',
  ask: '도깨비는 왜 하얀 빵을 안 먹을까?',
  ans: '먹으면 까먹으니까.',
  intro: [
    '저쪽의 사흘이 여기서는 백 일이었다. 맹주가 손가락을 꼽다가 멈췄다.',
    H('그럼 문 안의 그분도, 백 일을 더 서 계셨군요.'),
    pic('skyWorlds', '그사이 열 세계가 대전 위에 겹쳤다. 역 위에 역, 그 위에 또 역. 열 층이었다.', { stations: 1 }),
    W('윤슬', '고리를 걸어야 하는데, 한빛탑이 저 밑에 깔려서 안 보여요!'),
    W('꿈순이', '금실 씨가 빵 반죽으로 겹쳐 놓았습니다. 아직은 고리로 떼어 낼 수 있습니다.'),
    W('꿈순이', '하지만 고리 열 개가 금실 씨에게 가면, 아주 하나로 굳습니다.'),
    H('그럼 고리를 꼭 쥐고, 금실 씨부터 말려야겠군요.'),
    '거리마다 보리 엄마 금실의 하얀 빵 냄새. 사람들이 웃었다. 하, 하, 하. 딱 세 번씩.',
    '한 아저씨가 길가 상에 수저를 놓고 있었다. 한 벌. 두 벌. 세 벌.',
    W('수저 놓는 아저씨', '저 혼자 사는데요. 손이 자꾸 세 벌을 놓네요.'),
    fx('hush', '아저씨는 웃고 있었다. 턱에서 눈물이 떨어지는 줄은 몰랐다.'),
    W('금실', '빵을 드시면 잃은 사람이 생각 안 나요. 합칠 때 안 아프시라고요.'),
    W('금실', '맹주님도요. 늦었다는 생각, 밤마다 나시죠? 이거 드시면 안 나요.'),
    '손이 저절로 받았다. 입 앞까지 간 빵을, 맹주는 늘 하던 대로 반으로 나눴다.',
    H('보리 씨. 반쪽 드시겠습니까.'),
    W('보리', '괜찮아요. 배 안 고파요.'),
    '맹주가 보리를 보았다. 꿈순이는 「빵을 안 먹음」이라고 적다가 지웠다.',
    '금실 뒤에서 온이가 누구의 말을 받아 적고 있었다. 옆에는 아무도 없었다.',
    '금실이 시계탑 쪽으로 사라졌다. 쫓아가자 뒷문이 벌떡 일어섰다. 도깨비였다.',
    B('gatekeeper', '내가 지키는 문이다! 씨름 이기면 지나가고, 지면 메밀묵! 없으면 외상!'),
    '씨름판이 섰다는 소리에, 골목의 어스름들까지 우르르 몰려나왔다.',
  ],
  outro: [
    fx('shake', '맹주가 도깨비 허리에 달린 문고리를 잡고 휙 돌았다. 도깨비가 붕 떴다가, 쿵.'),
    B('gatekeeper', '졌다! 한 판 더 하면 안 돼?'),
    '도깨비 뒤에 하얀 빵이 산더미였다. 한 입도 안 먹은 빵이었다.',
    W('윤슬', '이거 왜 안 드셨어요?'),
    B('gatekeeper', '먹으면 까먹잖아.'),
    B('gatekeeper', '이만한 꼬맹이가 있었거든. 백 번을 지고도 웃더라.'),
    B('gatekeeper', '가면서 그랬어. 「내일 또 해요.」'),
    H('그게 언제입니까.'),
    B('gatekeeper', '백 년 전.'),
    '골목 담벼락에 금이 빽빽했다. 하루에 하나씩 그은 금이었다.',
    W('윤슬', '안 아파요? 그렇게 기다리면.'),
    B('gatekeeper', '아파. 엄청 아파.'),
    B('gatekeeper', '근데 까먹으면, 걔 왔을 때 누가 씨름해 줘.'),
    '큰길에서 웃음소리가 났다. 하, 하, 하. 보리는 그쪽을 보고 있었다.',
    H('제가 내일 또 하러 오겠습니다. 메밀묵을 걸고요.'),
    B('gatekeeper', '거짓말.'),
    '말은 그렇게 했다. 방망이가 제 발등에 떨어진 줄도 몰랐다.',
    B('gatekeeper', '…곱빼기로?'),
    H('곱빼기로요.'),
    '도깨비가 문짝을 활짝 열고 횃불을 들었다. 시계탑 가는 기차를 타는 계단이었다.',
    B('gatekeeper', '셋째 계단은 밟지 마. 삐걱거려서 기사들이 듣는다.'),
    '모두 셋째 계단을 건너뛰었다. 맨 뒤의 보리가 엄마의 편지를 다시 폈다.',
    '「저녁은 여섯 시란다. 의자는 그대로 두었어.」',
    W('안내 방송', '시계탑 가는 막차가 곧 떠납니다. 아니요, 아직요. 아직 안 돼요.'),
  ],
},
  19: {
  title: '열 시대의 막차',
  ask: '보리는 어디에 내릴까?',
  ans: '우리가 없는 쪽에.',
  intro: [
    '금실이 시계탑에서 겹친 세계를 굳히려 한다. 말려야 고리를 걸고, 김철수도 바꿔 줄 수 있다.',
    W('윤슬', '근데 고리를 노리는 분한테, 고리를 들고 가도 돼요?'),
    H('세계를 떼어 내려면 있어야 합니다. 꼭 쥐고 가겠습니다.'),
    '승강장 하나에 열 시대의 기차가 나란했다. 김을 뿜는 기차, 바퀴 없이 뜬 기차.',
    '목에 전광판을 건 초록 구렁이가 모자를 벗고 인사했다.',
    B('basil', '막차 맡은 살살이입니다. 한 분이 안 타셨어요. 일 분만 기다려 주세요.'),
    W('윤슬', '저, 일 분이 좀 긴데요.'),
    B('basil', '네. 올해로 여섯 해째입니다.'),
    W('보리', '빈자리가 하나 있으면요. 계속 그것만 보이죠.'),
    '맹주가 튀김소보루를 반으로 나눠 주었다. 보리는 받아서 앞치마에 넣었다.',
    fx('shake', '하얀 말기사들이 말을 탄 채 승강장으로 뛰어들었다.'),
    W('하얀 말기사', '고리만 두고 가시면 표값은 전부 돌려드립니다!'),
    '놀란 살살이가 열 기차를 꼬리로 휘감자, 다 같이 한 다발로 하늘에 떠올랐다.',
    '승강장에 창 든 사람 하나가 남아 있었다.',
    A('pike', '가는 중이다.'),
    A('arc', '너 서 있잖아.'),
    '지붕에서 지붕으로 뛰던 보리가 미끄러졌다. 구름 위에서 맹주가 손목을 받았다.',
    H('받았습니다.'),
    W('보리', '…지금은 저한테 잘해 주지 마요.'),
    B('basil', '출발 안 합니다! 그분이 오실 때까지, 아무도 못 떠나요!'),
  ],
  outro: [
    '마지막 한 방에 전광판이 깨졌다. 「1분 뒤」는 날아가고 「출발」만 남았다.',
    B('basil', '그분은 다음 차를 타시겠지요?'),
    H('네. 다음 차도 있습니다.'),
    '살살이가 호루라기를 불었다. 여섯 해를 참은 막차가 구름을 뚫고 솟구쳤다.',
    '시계탑 꼭대기가 코앞이었다. 지붕 끝에 하얀 말기사 하나가 매달려 있었다.',
    '맹주가 깃대를 쥔 채 보리를 보았다. 조금 오래 보았다.',
    H('보리 씨. 잠깐만 들고 있어 주세요.'),
    '보리가 두 손으로 받았다. 고리 열 개가 매달려 있었다.',
    W('보리', '무거운데요.'),
    H('그래서 부탁드리는 겁니다.'),
    '맹주가 두 손으로 기사를 끌어 올려 등에 업었다.',
    W('하얀 말기사', '…표값은 꼭 돌려드리겠습니다.'),
    fx('hush', '짤랑.'),
    '보리가 옆 기차에 서 있었다. 깃대를 안고 있었다.',
    W('윤슬', '보리 님, 거기 위험해요! 얼른 이쪽으로 오세요!'),
    '두 기차 사이가 한 걸음 벌어졌다. 보리는 뛰지 않았다.',
    W('보리', '미안해요. 아빠 자리가 비었어요. 거기 한 사람만 앉으면 돼요.'),
    '이앙기가 활을 들었다가, 도로 내렸다. 선로가 둘로 갈라졌다.',
    H('…빵은 먹었습니까.'),
    '보리가 고개를 저었다. 울고 있었다.',
    '짤랑, 짤랑. 소리가 구름 속으로 작아졌다.',
    W('꿈순이', '제 수첩에 있었습니다. 「빵을 안 먹음.」 지우지 말 걸 그랬습니다.'),
    fx('shake', '머리 위에서 시계탑이 울었다. 뎅.'),
    W('윤슬', '…하나.'),
  ],
},
  20: {
  title: '열두 번째 종',
  ask: '열두 번째 종이 울리면 무슨 일이 생길까?',
  ans: '모두 꺼진다.',
  intro: [
    '보리가 고리 열 개를 엄마에게 가져갔다. 시계탑의 종이 울렸다. 셋.',
    W('꿈순이', '고리까지 갔으니, 열두 번 울리면 한 덩어리로 굳습니다. 떡 열 개가 한 입입니다.'),
    '맹주는 계단을 세 칸씩 뛰었다. 등에 깃대가 없어서 자꾸 손이 갔다.',
    H('보리 씨부터 데리러 갑시다.'),
    W('꿈순이', '잡으러가 아니라 데리러입니까?'),
    H('빵을 안 먹고 갔습니다.'),
    '여덟. 허공에 창끝이 쑥 나왔다. 앗민이 제 문으로 걸어 나왔다.',
    A('pike', '…가는 중이었다.'),
    A('arc', '너는 네 장례식에도 늦었어.'),
    '열. 꼭대기였다. 커다란 반죽 그릇에 고리 열 개가 다 꽂혀 있었다.',
    W('금실', '오셨어요. 거의 다 됐어요. 저기 봐요. 우리 집 양반이에요.'),
    '열하나. 밀알이 내려왔다. 또 밀알, 또 밀알. 살아 있던 이가 다 끌려와 모두 열이었다.',
    '맨 끝에 별 그려진 등불을 든 이가 있었다. 저쪽 동네의 별 아저씨였다.',
    W('밀알', '문이 열리길래, 우리 보리가 부르는 줄 알았습니다.'),
    W('밀알', '보리야. 저녁은 네 집에서 먹어라.'),
    fx('hush', '똑같은 얼굴 열이 하나로 겹쳤다. 보리가 뛰어가 안은 것은 바람이었다.'),
    '별 그려진 등불만 바닥에 굴렀다. 불은 꺼져 있었다.',
    W('윤슬', '합쳐진 게 아니에요. 다 없어졌어요.'),
    W('금실', '…여보? 빼야 돼. 저 고리, 도로 빼야 돼요!'),
    '금실의 손이 닿기 전에 시계 바늘 둘이 앞을 막았다. 어스름이 앉은 종지기였다.',
    B('belmar', '저물입니다. 저는 종을 치느라 한 번도 못 쉬었어요. 다들 지치셨지요.'),
    B('belmar', '마지막 종만 치면 모두 쉴 수 있어요.'),
    '보리가 울면서 깃대를 던졌다. 고리가 하나도 없는 깃대를 맹주가 받았다.',
    H('그 종은 못 칩니다.'),
    '종지기의 어깨에서 까만 것들이 내려왔다. 하얀 말기사 몇도 따라 막았다.'
  ],
  outro: [
    '빈 깃대가 시계 바늘 둘을 한꺼번에 부러뜨렸다. 저물이 웃었다.',
    B('belmar', '안 쳐도 돼요. 벌써 열두 시라, 종은 저절로 울려요.'),
    '그 어깨에서 어스름이 떨어졌다. 「…제가 쉬고 싶었던 거군요.」 늦은 말이었다.',
    fx('shake', '열둘. 그릇이 쩍 갈라졌다. 고리 열 개가 떠올랐다. 까만 손이 받았다.'),
    W('꿈순이', '세계 사이의 벽이 무너졌습니다. 저쪽 탑에서 무언가 건너왔습니다.'),
    pic('helmetOpen', '까만 투구였다. 등에 꺼진 고리 열 개. 저쪽 탑 벽에서 없어진 그 고리였다.', {closed: 1}),
    card('어스름의 왕', '이천 년 전 문에서 나온 그 왕', B('duskking', '…거기, 밖에 날씨 어떻습니까.')),
    '윤슬의 얼굴이 하얘졌다. 한빛탑 안의 김철수가 묻던 그 말, 그 목소리였다.',
    A('inf', '김철수냐.'),
    A('sha', '맞아. 근데 아니야. 속지 마.'),
    '왕이 우리 고리 하나를 쥐었다. 고리에 금이 가고, 하늘의 별이 하나 꺼졌다.',
    A('pike', '줄 세워라. 고리를 되찾을 때까지 한 사람이 한 걸음씩 민다.'),
    S('all', '열 사람이 한 줄로 섰다. 킹기태는 제 옆자리를 하나 비워 두었다.'),
    A('inf', '여기다. 네 자리.'),
    '맹주는 그 자리로 가려고 했다. 그때 별이 하나 더 꺼졌다. 맹주는 고리로 뛰었다.',
    H('제가 하겠습니다! 다들 물러나세요!'),
    '줄 한가운데가 비었다. 어스름이 그 틈으로 쏟아져 들어왔다.',
    X('3a', '멀리 전민동에서 억쇠가 회관을 통째로 끌어안고 엎드렸다.'),
    X('3b', '억쇠가 왕 앞에 등을 댔다. 산을 지던 등이 쭉 밀려났다.'),
    X('3-', '억쇠가 두 팔로 하늘을 받쳤다. 하늘이 산보다 무거웠다.'),
    S(['mar'], '쥬신형이 한 다리로 뛰어 막았다. 왕이 한 걸음 밀렸다. 하나, 둘, 셋.'),
    '점호 소리가 여덟에서 끊겼다. 「쥬신형 님이 나갔습니다.」',
    S(['mag'], '이밍규가 책으로 왕의 눈을 가렸다. 또 한 걸음. 「이밍규 님이 나갔습니다.」'),
    S(['arc'], '이앙기는 이번에 안 빗나갔다. 좋아하는 소리는 없었다. 「이앙기 님이 나갔습니다.」'),
    S(['pike'], '앗민은 이번에 안 늦었다. 제일 앞에 있었다. 「앗민 님이 나갔습니다.」'),
    S(['cle'], '황대웅이 덴 손으로 왕의 손을 꼭 잡았다. 「황대웅 님이 나갔습니다.」'),
    S(['cav', 'fly'], '썽기원이 말도 없이 달려들고 김썬규가 난간에서 뛰어내렸다.'),
    '두 걸음. 전화가 두 번 울렸다. 이름은 차마 못 읽었다.',
    S(['mon'], '짱규창이 막다 말고 뒤를 돌아보았다. 누가 부른 줄 안 모양이었다.'),
    '아무도 안 불렀다. 「짱규창 님이 나갔습니다.」',
    S(['sha'], '킹태곤은 웃지 않았다. 왕의 투구 문에 손을 대고, 온 힘으로 밀었다.'),
    '아홉 걸음. 투구에 금이 갔다. 「킹태곤 님이 나갔습니다.」',
    S(['inf'], '한 사람이 남았다. 아직도 옆자리를 비워 두고 있었다.'),
    A('inf', '괜찮다. 해 뜰 때까지는…'),
    fx('hush', '열 걸음. 「선대」 방에는 이름이 하나도 없었다.'),
    '맹주는 불타는 고리 열 개를 맨손으로 움켜쥐고 있었다. 살이 타는데 안 놓았다.',
    B('duskking', '…그 손. 나도 그랬다.'),
    '열 걸음 밀려난 왕의 투구가 갈라졌다. 문 두 짝이 천천히 열렸다.',
    fx('hush', pic('helmetOpen', '이천 년 전, 문을 안에서 닫은 그 얼굴이었다. 김철수였다.', {open: 1})),
    W('보리', '한빛탑 안에 계신 분이… 왜 여기 있어요?'),
    W('윤슬', '아니에요. 우리 김철수는 아직 한빛탑 안에 있어요.'),
    W('윤슬', '달못의 저처럼 둘인 거예요. 저건 저쪽 탑의 김철수예요.'),
    W('보리', '그럼 저분도… 저쪽 탑에서, 내내 혼자 서 있었어요?'),
    B('duskking', '옆을 봐라. 누가 있나.'),
    '맹주가 옆을 보았다. 비워 둔 자리가 하나 있었다. 맹주의 자리였다.',
    B('duskking', '나도 바꿔 줄 사람을 기다렸다. 교대는 안 온다.'),
    B('duskking', '더는 아무도 안 기다리게, 모든 세계를 내 대에서 끝낸다.'),
    pic('starsTwenty', '맞잡은 고리 열 개가 부서졌다. 남은 별이 다 꺼지고, 열 세계가 멈췄다.', {off: 10}),
    '고리에서 튄 불씨 열 개만 맹주의 손바닥에 박혔다.',
    B('duskking', '이제 한빛탑의 너희 김철수만 손을 놓으면 끝이다. 기다리는 건 잘한다.'),
    '왕이 손을 뻗었다. 꿈순이가 맹주 앞으로 뛰어들었다.',
    W('꿈순이', '규칙… 모릅니다! 그런 거!'),
    '꿈순이의 빨간 눈이 맑아졌다. 그대로 멈췄다. 난간 위의 꿈돌이는 안 웃었다.',
    W('꿈돌이', '규칙이야. 꿈돌이는, 보기만 해.'),
    '바닥이 갈라졌다. 윤슬의 발밑이 없어졌다. 맹주가 뛰었다.',
    pic('pushingHand', '윤슬을 받아 있는 힘껏 밀어 올렸다. 그리고 대신 떨어졌다.'),
    '윤슬은 멀어지는 그 손을 보았다. 한 번 본 손이었다. 열네 해 전에.',
    fx('dark', W('윤슬', '…그 손이다.'))
  ]
},
  21: {
  title: '김까지 얼어붙은 온천',
  ask: '이렇게 편한데 왜 일어나야 할까?',
  ans: '누가 부르고 있어서.',
  intro: [
    card('3막', '꺼진 세계', '킹기태가 앉아 있었다.'),
    '방석에 편히 앉아 국을 먹고 있었다. 떠난 사람들이 한 상에 다 있었다.',
    W('윤슬', '맹주님! 오늘은 안 늦었네요!'),
    X('13a', '마루네 요리사가 국을 떠 주었다. 하나도 안 졸려 보였다.'),
    X('13b', '벽에 종이가 붙어 있었다. 「마루네 밤, 오늘은 맹주 차례.」'),
    X('13-', '마루가 푹 잔 얼굴로 밥을 두 그릇째 비우고 있었다.'),
    H('…앉으셨네요. 그럼 이건 꿈이군요.'),
    '알면서도 숟가락을 놓지 못했다. 국이 따뜻했다.',
    '찌직. 주머니에서 전화가 울었다.',
    W('윤슬의 방송', '전민동 회관입니다. 맹주님, 들리면 대답해요. 오늘 날씨 맑습니다.'),
    '눈을 떴다. 시계탑에서 떨어져 나온 곳은 해가 없는, 늑대네 밤의 나라였다.',
    '온천의 김이 그대로 얼어 숲이 되었다. 나무마다 사람들이 웃으며 자고 있었다.',
    '날개옷 입은 아씨만 안 멈췄다. 사람들의 꿈을 꼭 붙들고 있어서였다.',
    B('ilva', '깨면 아파요. 천 명 꿈은 제가 꿔 드릴 테니, 더 주무세요.'),
    H('저도 국을 남기고 왔습니다. 그런데 누가 저를 부릅니다.'),
    B('ilva', '깨우지 마요! 한 사람도 깨우지 마요!'),
    '얼음 숲에서 눈사람과 종이학이 일어났다. 천 명의 꿈이었다.',
    M('아씨의 노래를 들으면 손이 느려진다. 한꺼번에 다가서지 말 것.'),
  ],
  outro: [
    '날개가 맹주의 눈앞에서 멎었다. 아씨가 날개를 든 채로 졸고 있었다.',
    B('ilva', '저도 한숨만, 자도 될까요?'),
    H('네. 아침에 깨워 드리겠습니다.'),
    S(['cle'], '아씨가 누운 얼음 속이 푸르렀다. 황대웅이 덴 손으로 불씨를 덮고 있었다.'),
    A('cle', '왜 놀라요. 죽은 사람을 어떻게 또 죽여요. 고리가 깨져서 별마다 흩어진 거예요.'),
    A('cle', '근데 아침에요? 여긴 해가 없는데요.'),
    H('구해 오겠습니다.'),
    A('cle', '손 펴 봐요. 고리의 불씨가 열 개 박혔네.'),
    A('cle', '한 사람은 땡으로 깨워도, 세계 하나는 불씨가 있어야 해요. 별마다 하나씩 심어요.'),
    H('방송이 왔습니다. 전민동은 안 멈췄습니까.'),
    A('cle', '탑 밑의 동네잖아요. 우리 김철수가 손을 안 놓으면 거긴 안 멈춰요.'),
    H('다 깨우면, 그다음은 뭘 합니까.'),
    A('cle', '한빛탑의 종을 쳐서 다 불러요. 고리가 없으니, 다 같이 손으로 들어야죠.'),
    '맹주는 자는 얼굴들을 보았다. 다들 웃고 있었다.',
    fx('flash', H('땡.')),
    '별 하나가 켜지고, 얼음 숲은 따뜻한 비가 되었다. 천 명이 깨어났고, 천 명이 울었다.',
    W('깨어난 사람', '왜 깨웠어요. 꿈에는 우리 애가 있었는데.'),
    H('…죄송합니다.'),
    A('cle', '자는 상처는 저도 못 봐요. 이리 와요. 아픈 데부터 봅시다.'),
    '황대웅이 맹주의 덴 손에도 천을 감아 주었다.',
    A('cle', '왕의 손도 똑같이 데었던데요. 잡아 봐서 알아요.'),
    H('그분은 누구를 기다렸을까요.'),
    A('cle', '…못 물어봤네요. 앗민은 알지도 몰라요. 또 기차 소리 나는 데서 늦고 있을걸요.'),
    H('그럼 종소리가 들리면, 와 주세요.'),
    A('cle', '이 불을 돌볼 사람이 생기면요. 안 부르면 때려요.'),
    fx('shake', '하늘에서 또 닻이 떨어졌다. 이번에는 맹주의 코앞이었다.'),
    pic('lakeSky', B('volko', '배를 꼭 붙들고 있었더니 안 멈췄소! 물길만 있으면 어디든 가오!')),
    '뱃머리에서는 어미늑대가 등불을 꼭 물고 있었다. 소는 그냥 풀을 씹었다.',
    H('소는 왜 타고 있습니까.'),
    B('volko', '모르겠소. 나보다 먼저 타 있었소.'),
    '맹주가 젖은 종이를 꺼내 보았다. 「간」 앞에 글자가 더 있었다. 번져서 못 읽었다.',
    '전화를 들었다. 해도 없는 하늘이었다.',
    H('들립니다. 여기도 날씨 맑네요.'),
    fx('hush', W('윤슬의 방송', '…네.')),
    '구름이 걷히자 정말로 기관차가 보였다. 구경꾼들 코앞에 멈춰 있었다.',
    B('volko', '저거, 켜면 달리는 거 아니오?'),
  ],
},
  22: {
  title: '기차가 처음 온 날',
  ask: '다시 켜면 기차가 사람들을 덮친다. 어떻게 켤까?',
  ans: '보낸다. 어디로 가는지도 모르고.',
  intro: [
    B('volko', '켠 별 하나, 남은 별 아홉! 다 켜고 나서 종을 치는 거요?'),
    H('네. 아홉 번만 더 가 주십시오.'),
    '기차가 처음 온 날의 대전이었다. 던진 모자들이 하늘에 그대로 걸려 있었다.',
    '시커먼 기관차가 사람들 코앞에 서 있었다. 부러진 브레이크도 떠 있었다.',
    '맨 앞의 아이는 웃으며 기관차로 손을 뻗고 있었다.',
    '대장장이 혼자 안 멈췄다. 맨몸으로 기관차를 꼭 붙들고 밀고 있었다.',
    B('kardan', '얼마나 밀었냐고 묻지 마! 해가 안 움직이는데 내가 어떻게 알아!'),
    H('안 여쭸습니다.'),
    B('kardan', '켜지도 마! 켜면 이놈이 달려! 뒤가 장터고, 그 뒤가 학교야!'),
    '신호대를 꼭 감고 있던 구렁이가 눈을 떴다. 계족산 사당의 그 두 머리였다.',
    W('어제 머리', '켜지 마라. 켜면 저 아이가 다친다.', 'twinsnake'),
    W('내일 머리', '켜라. 안 켜면 저 아이는 내일이 없다.', 'twinsnake'),
    H('둘 다 맞으니 큰일입니다.'),
    W('윤슬의 방송', '오늘 날씨 맑습니다. 방금 그건, 음, 천둥이고요.'),
    '맑은데 천둥이 쳤다. 맹주는 전화를 한참 보았다.',
    '맹주가 불씨를 들고 다가서자, 기관차 화덕에서 불붙은 석탄들이 뛰어내렸다.',
    B('kardan', '불씨 들고 오지 마! 평생 걸려 내가 만든 기차야! 내가 막아!'),
    M('대장장이는 용암을 밟아도 안 탄다. 따라 들어가지 말 것.'),
  ],
  outro: [
    '쇠장갑이 날아갔다. 대장장이의 두 손이 처음으로 기관차에서 떨어졌다.',
    B('kardan', '…놨는데 왜 안 가?'),
    H('멈춰 있었습니다. 처음부터.'),
    B('kardan', '그럼 나는 여태 뭘 민 거야?'),
    S(['pike'], '굳은 김 속에 누가 또 있었다. 앗민이 아이 앞을 막고 서 있었다.'),
    A('pike', '나보다 늦은 사람은 처음 본다.'),
    H('왕이 누구를 기다렸는지 아십니까.'),
    A('pike', '모른다. 그런데 저쪽 문 앞에 내 깃발이 있더라. 거기 나도 날마다 갔던 거다.'),
    H('…왕은 아무도 안 온 줄 압니다.'),
    A('pike', '문이 안 열렸으니까. 나처럼.'),
    A('pike', '켜라. 길은 내가 낸다. 어디로 나갈지는 나도 모른다.'),
    '창끝이 허공을 길게 그었다. 기관차만 한 문이 생겼다. 손잡이까지 있었다.',
    '맹주가 한 팔로 아이를 안고 불씨를 심었다. 땡.',
    fx('shake', '기적이 터졌다. 쇳덩이가 코앞을 스쳐 한 칸, 두 칸, 열 칸, 문으로 쏟아졌다.'),
    '대장장이가 뛰었다. 제 기차의 손잡이를 잡으려고 뛰었다. 손끝만 닿았다.',
    B('kardan', '저거 내 건데!'),
    '앗민이 문을 보았다. 대장장이를 보았다. 그리고 마지막 칸 지붕으로 뛰었다.',
    A('pike', '세우면 돌려주러 온다! 이앙기한테 전해라! 화살 좀 아끼라고!'),
    H('언제 오십니까!'),
    A('pike', '가는 중이다!'),
    fx('hush', '철컥. 문이 닫혔다. 손잡이가 사라지고, 문도 사라졌다.'),
    '하늘에 걸렸던 모자들이 비처럼 쏟아졌다. 「한 번 더요!」 아이가 외쳤다.',
    '대장장이는 빈 철길만 보았다. 아이가 제 모자를 벗어 그 머리에 씌워 주었다.',
    B('kardan', '불은 내가 볼게. 역도 쓸어 놔야지. …돌려준다잖아.'),
    B('volko', '구렁이 양반, 탈 거면 뱃삯 내시오.'),
    W('어제 머리', '어제 냈다.', 'twinsnake'),
    W('내일 머리', '내일 내겠다.', 'twinsnake'),
    '앗민의 창끝이 가리키던 하늘로 들어서자, 집채만 한 파 한 조각이 떠내려왔다.',
    '머리 위에는 숟가락이 걸려 있었다. 다리보다 길었다.',
  ],
},
  23: {
  title: '거인의 시장',
  ask: '용만 한 파리는 무엇으로 잡을까?',
  ans: '늘 잡던 것으로.',
  intro: [
    '켠 별 둘, 남은 별 여덟. 이번 바다에서는 시래기 냄새가 났다.',
    B('volko', '국그릇이오! 내 평생 국물에 닻 내리기는 처음이오!'),
    pic('giantWalk', '그릇 너머에 거인들이 장을 보다 멈춰 있었다. 산을 지던 억쇠네 세계였다.', {market: 1}),
    W('어제 머리', '불씨 심을 등잔까지, 거인 걸음으로 열 걸음이다.', 'twinsnake'),
    W('내일 머리', '우리 걸음으로 사흘이다.', 'twinsnake'),
    '도마 고개를 넘고 두부 벼랑을 기어오른 끝에 멸치 숲에서 하룻밤을 잤다.',
    C('fly', '저 멸치, 밤새 나만 봤어.', ''),
    W('윤슬의 방송', '오늘 날씨 맑습니다. 콜록. 먼지가 좀 있고요.'),
    '사흘째 등잔 밑. 용만 한 것이 등을 덮고 웅크려 있었다.',
    H('무슨 사정으로 그 불을 덮고 계십니까.'),
    '그것이 앞발을 비볐다.',
    H('말 못 할 사정이 있으시군요.'),
    A('arc', '야. 그거 그냥 파리야.'),
    S(['arc'], '이앙기가 등잔 심지 끝에 서 있었다. 둘레에 화살이 백 대쯤 빗나가 있었다.'),
    H('앗민 님이 화살 좀 아끼라고 하셨습니다.'),
    A('arc', '세지 마. 쟤가 빠른 거야. 등잔에서 죽어도 안 비켜.'),
    fx('shake', '맹주가 불씨를 꺼내자 파리네 식구가 덤벼들었다. 콩고물이 눈보라처럼 쏟아졌다.'),
  ],
  outro: [
    '마지막 한 방에 파리가 비틀거리며 내려왔다. 제일 만만해 보이는 쪽으로.',
    '소였다.',
    '소가 꼬리를 한 번 휘둘렀다. 평생 하던 대로였다.',
    fx('shake', '찰싹!'),
    '용만 한 파리가 두부 벼랑을 넘어 까마득히 날아갔다. 소는 다시 풀을 씹었다.',
    A('arc', '나 백 대 쐈는데.'),
    '맹주가 소에게 정중히 고개를 숙였다. 이앙기는 빈 활만 만지작거렸다.',
    A('arc', '나 평생 딱 한 번 빗나갔거든. 오늘 건 빼고.'),
    A('arc', '이천 년 전 그날, 왕을 겨눴어. 투구 틈으로 눈이 보이는데, 그놈이 눈을 감더라.'),
    fx('hush', A('arc', '피하려는 게 아니었어. 맞으려고 감은 거야. 기다리다 지친 사람처럼.')),
    A('arc', '맞고 싶은 놈을 어떻게 맞혀. 손이 삐끗했지.'),
    A('arc', '시계탑에서는 맞혔잖아. 하나도 안 시원하더라.'),
    H('그날은 빗나간 게 아닙니다. 비켜 주신 겁니다.'),
    A('arc', '시끄러워. 불이나 켜.'),
    '맹주가 심지에 불씨를 놓았다. 땡.',
    '온 시장이 한꺼번에 왁자해졌다. 지붕보다 큰 할머니가 등잔을 들여다보았다.',
    W('억쇠 어머니', '아이구, 이놈의 파리들!'),
    '하늘이 어두워졌다. 파리채였다. 별이 꺼지던 날 집으로 쓸려 간 억쇠가 뛰어왔다.',
    B('bargan', '엄니! 그거 사람이유!'),
    '파리채가 빗나갔다. 그 바람에 사흘 온 길을 한숨에 날아가, 국그릇에 풍덩.',
    X('3a', W('억쇠 어머니', '우리 애가 그 마을 등을 켠다구유? 고마워유. 밥은 먹었슈?')),
    X('3b', W('억쇠 어머니', '우리 애랑 같이 걸어 준 양반들이라구유? 밥은 먹었슈?')),
    X('3-', W('억쇠 어머니', '우리 애 허리 펴 준 양반들이라구유? 밥은 먹었슈?')),
    H('방금 먹었습니다. 국으로요.'),
    A('arc', '먼저 가! 나 화살 백 대 뽑아야 돼. 썽기원은 저 하늘길에서 뛰고 있더라!'),
    '배가 국물을 털고 하늘길로 떠올랐다. 위에서 하얀 것이 떨어지고 있었다.',
    B('volko', '별똥별이오! 다들 소원 비시오!'),
    '별이 아니었다. 앞치마가 펄럭였다. 맹주는 벌써 난간을 넘고 있었다.',
  ],
},
  24: {
  title: '돌아오는 길',
  ask: '배신한 사람과 다시 한배를 탈 수 있을까?',
  ans: '탔다. 다 풀리지는 않은 채로.',
  intro: [
    '세계가 멈춘 뒤로 보리는 내내 시계탑에 숨어 있었다. 빵 반쪽을 꼭 쥐고 있었다.',
    '앞치마가 떨어지기 한 시간 전. 고리를 되찾으려고, 왕이 있는 꼭대기로 올라갔다.',
    '꼭대기에 왕이 등을 보이고 서 있었다. 발치에 부서진 고리 조각이 널려 있었다.',
    '조각이라도 주우려고 손을 뻗었다. 그때 왕이 제 옆 돌바닥을 소매로 닦았다.',
    '빈자리였다. 왕은 한 번 더 닦고, 돌아보지도 않고 말했다.',
    B('duskking', '그거 손 벤다. 두고 가라.'),
    W('보리', '…혼내실 거예요?'),
    fx('hush', B('duskking', '밥은 먹었냐.')),
    '보리는 대답을 못 했다. 닦아 놓은 자리 옆에 빵 반쪽을 꺼내 놓았다.',
    B('duskking', '그런 것 두지 마라. 기다리게 된다.'),
    fx('shake', '왕이 손을 저었다. 보리의 발밑이 없어졌다.'),
    '구름을 뚫고, 하늘을 뚫고, 끝도 없이 떨어지는데 누가 두 팔로 받았다.',
    '난간을 넘은 맹주였다. 둘이 한 덩어리로 하늘길을 굴렀다.',
    W('보리', '…왜 받아요.'),
    H('생각할 틈이 없었습니다.'),
    '켠 별이 셋. 넷째는 하늘길의 대전이었다. 어스름이 백 층 길을 삼키며 쫓아왔다.',
    '청년 하나가 등불 열두 개를 들고 달려왔다.',
    B('roen', '비켜! 동생들 등불이야! 하나라도 꺼지면 못 깨어나!'),
    '그 옆에서 썽기원이 제 발로 뛰고 있었다.',
    A('cav', '말이 없으면 뛴다. 그게 어때서.'),
    W('윤슬의 방송', '오늘 날씨 맑… 맹주님, 왜 헉헉대요?'),
    H('맑아서요!'),
    fx('shake', '맏형은 등불에 가려 앞이 안 보였다. 길을 막은 우리를 그대로 들이받았다.'),
  ],
  outro: [
    fx('shake', '맏형이 마지막으로 들이받았다. 맹주는 비키지 않고 등불 하나를 받아 냈다.'),
    B('roen', '떨어뜨리면 안 돼! 그거 넷째야!'),
    H('떨어지는 것은 제가 잘 받습니다.'),
    '썽기원이 둘, 선장이 둘, 늑대가 하나를 물었다. 소는 뿔에 걸고 앞질러 나갔다.',
    B('roen', '소야! 앞을 봐! 그거 셋째야!'),
    '맏형이 제일 작은 등불을 보리에게 내밀었다.',
    B('roen', '막내야. 잠깐만 들고 있어 줘.'),
    '보리가 멈칫했다. 그리고 두 손으로 받아, 끝까지 안고 뛰었다.',
    fx('flash', '빈손이 된 맏형이 처음으로 멈춰 섰다. 맹주가 불씨를 심었다. 땡.'),
    '백 층의 길이 한꺼번에 흘렀다. 우리가 선 길은 하필 뒤로 흘렀다.',
    B('volko', '뛰시오! 안 뛰면 처음으로 되돌아가오!'),
    '깨어난 동생 열한 명이 형의 등에, 팔에, 다리에 매달렸다.',
    W('막내', '형, 왜 울면서 뛰어?'),
    W('보리', '맹주님! 제가 했어요! 엄마가 시킨 거 아니에요!'),
    W('보리', '제가 하고 싶어서 했어요!'),
    W('보리', '근데 별 아저씨가 사라지면서 그랬어요. 저녁은 네 집에서 먹으라고.'),
    W('보리', '왕은 저한테 밥 먹었냐고 했어요. 자기 옆자리를 자꾸 닦으면서요.'),
    W('보리', '맹주님은 제가 가져갈 줄 알고 주셨어요? 깃대.'),
    H('네. 안 드시길래요.'),
    W('보리', '근데 왜요!'),
    H('무거워 보이셔서요.'),
    '보리의 발이 꼬였다. 썽기원이 뒷덜미를 잡아 도로 세웠다.',
    A('cav', '울 거면 뛰면서 울어라.'),
    '길이 멎었다. 배가 닿았는데 사다리가 안 내려왔다.',
    B('volko', '나는 못 태우겠소. 당신이 고리를 훔친 날, 선대 열 분이 사라졌소.'),
    W('보리', '네. 맞아요.'),
    '옆길에서 하늘 배달부 삿갓이 이름을 부르며 걸었다. 못 찾은 손님이 아직 셋이었다.',
    '썽기원이 닳도록 닦은 빈 안장을 소 등에 얹었다.',
    A('cav', '빌려주는 거다. 임자가 탈 때까지.'),
    A('cav', '다음은 저 숲의 짱규창이다. 불러도 모른다. 발을 굴러라.'),
    '맹주가 납작해진 튀김소보루를 꺼내 반으로 나눴다.',
    '보리가 두 손으로 받았다. 받기만 하고, 먹지는 못했다.',
    W('보리', '…저, 다시 타도 돼요?'),
    '선장은 등을 돌린 채였다. 소만 보리를 보고 있었다.',
    '맹주가 입을 열었다.',
  ],
},
  25: {
  title: '소리 없는 병실',
  ask: '아무 소리도 안 나는데 누가 부르고 있을까?',
  ans: '소리는 없다. 그런데 떨림이 부른다.',
  intro: [
    '켠 별이 넷. 다섯째 세계에는 소리가 없었다. 통통배도 통통거리지 않았다.',
    '선장이 외쳤다. 입만 움직였다. 더 크게 외쳤다. 입만 더 커졌다.',
    '주머니에서 전화가 떨렸다. 윤슬의 방송인데 들리지 않았다. 날씨를 몰랐다.',
    pic('doorHill', '나무숲에 열쇠지기 까치네 문 만 개가 매달려 있었다. 이제는 문마다 병실이었다.', {forest: 1}),
    X('24a', '보리가 종이에 썼다. 「저 진짜 타고 있어도 돼요?」 맹주가 썼다. 「네.」'),
    X('24b', '보리가 종이에 썼다. 「아직 화났어요?」 맹주가 썼다. 「반쯤요.」'),
    X('24-', '보리가 종이에 썼다. 「저 내릴까요?」 맹주가 종이를 뒤집어 놓았다.'),
    S(['mon'], '발을 구르자 숲 어귀에서 짱규창이 손을 흔들었다. 여기서는 혼자 신나 보였다.'),
    '소가 하품을 했다. 소리는 없었다. 그래도 온 배에 옮았다.',
    '나무다리가 휘청하더니 집채만 한 가방이 걸어왔다. 그걸 꼭 붙든 의원만 안 멈췄다.',
    B('morga', '(손가락을 입에 댄다)'),
    '의원이 종이를 들었다. 「큰 소리에 병이 옮아요. 숲의 소리는 다 압수.」',
    '그가 뱃고동도, 소의 음매도 집어 가방에 넣었다. 솔기가 뜯어지고 있었다.',
    H('(종이에 쓴다) 「그 가방, 곧 터집니다.」'),
    fx('hush', '꼬르륵.'),
    '보리의 배였다. 고리를 훔친 날부터 안 고프던 배였다. 보리가 제일 놀랐다.',
    fx('shake', '문 만 개가 덜컹거렸다. 의원이 눈을 부릅뜨고 그 소리를 압수하러 달려왔다.'),
    '문마다 소리를 빼앗긴 사람들이 가방을 보고 몰려나왔다.',
    M('역병은 부대 전체에 독을 건다. 정화와 치유를 아끼지 말 것.')
  ],
  outro: [
    '의원이 휘두른 가방이 끈째 끊어져 하늘로 날아갔다.',
    '맹주가 몸을 던져 두 팔로 받았다. 쿵 소리가 나기 바로 전이었다.',
    '의원이 종이를 들었다. 손이 떨렸다. 「고마워요. 근데 벌어져요. 터지면 끝이에요.」',
    '맹주가 불씨를 심고 입 모양으로만 「땡」 했다. 온 숲이 깨어났다.',
    '만 사람이 한꺼번에 입을 벙긋거렸다. 제 소리가 다 가방에 있었다.',
    S(['mon'], '짱규창이 벌어진 틈에 손을 넣었다. 소리 하나를 꺼내 손바닥으로 읽었다.'),
    '셋째 나무, 넷째 문. 그가 가리키면 보리가 까치발로 안고 뛰었다.',
    pic('doorHill', '기침은 할아버지 방으로, 자장가는 아기 방으로. 까치가 앞서 문을 땄다.', {forest: 1, open: 1}),
    '나르던 웃음 하나가 보리의 손가락 사이로 샜다. 푸흡. 모두 서로의 입을 막았다.',
    '음매는 소가 와서 직접 물고 갔다.',
    '마지막 소리까지 제 방을 찾았다. 만 개의 문에서 작은 숨소리가 났다.',
    B('morga', '콜록. 어? 제 목소리가 이랬어요?'),
    A('mon', '떨림이 고릅니다. 좋은 소리입니까.'),
    H('네. 다들 자는 소리입니다.'),
    '가방 맨 밑에서 윤슬의 방송이 나왔다. 아까 못 들은 것이었다.',
    W('윤슬의 방송', '마을 방송입니다. 오늘 날씨는요. …맑습니다.'),
    A('mon', '저분, 떨고 계십니다.'),
    '맹주는 전화를 오래 보았다.',
    '보리가 윤슬의 녹음기를 내밀었다. 시계탑에서 주워 둔 것이었다.',
    W('보리', '이것도 읽어 주세요. 저쪽 탑 문에 대고 녹음한 거요. 빈 소리래요.'),
    S(['mon'], '쉬이. 바람 새는 소리만 났다. 손을 얹은 짱규창의 얼굴이 하얘졌다.'),
    A('mon', '빈 소리가 아닙니다. 그런데 말씀드릴 수 없습니다. 남의 편지입니다.'),
    A('mon', '받을 사람이 아직 못 들었습니다. 만나거든, 그때 트십시오.'),
    S(['mon'], '짱규창이 바람 부는 쪽을 가리켰다. 「저 떨림은 김썬규입니다.」'),
    '배가 떴다. 짱규창이 뱃전을 세 번 두드렸다. 맹주도 안에서 세 번 두드렸다.',
    B('volko', '이제 말해도 되오? 저 앞에 저 갈비뼈 말이오. 아까부터 숨을 쉬오.')
  ]
},
  26: {
  title: '날지 못하는 용',
  ask: '떨어지는 불덩이를 누가 막을까?',
  ans: '다시는 못 난다던 둘이, 그리고 잘 받는 한 사람이.',
  intro: [
    '켠 별이 다섯. 여섯째는 꿈돌이가 맨 먼저 끈 그 별, 할아버지네 대전이었다.',
    '모래톱에 떨어진 것은 한 조각이었다. 남은 동네가 다 여기 있었다.',
    '커다란 갈비뼈 속에 골목이 있고 시장이 있었다. 뼈용이 온 동네를 품고 있었다.',
    pic('stillBlast', '그 위에 커다란 불덩이가 멈춰 있었다. 지붕에 닿기 바로 전이었다.', {star: 1}),
        W('보리', '별을 켜야 사람들이 깨어나죠? 근데 켜면, 저 불덩이도 마저 떨어지죠?'),
    H('네.'),
    W('보리', '네, 하고 끝이에요?'),
    '모래 언덕으로 긴 줄이 지나갔다. 사람이 사람을 업고, 맨 앞은 여왕전갈이었다.',
    B('shara', '너희가 깨운 아이들이다. 이제 자기들이 업겠단다. 비켜라.'),
    W('윤슬의 방송', '마을 방송입니다. 오늘 날씨 맑습니다. 쾅 소리는… 이사예요, 이사.'),
    '맹주는 전화를 귀에 대고 있었다. 방송은 벌써 끝났는데도 그랬다.',
    S(['fly'], '김썬규가 용의 이마에 기대서 있었다.'),
    A('fly', '왔어? 얘는 불덩이를 막다가 날개를 다 태웠대. 나랑 똑같지.'),
    B('bonewyrm', '또 떨어지는 것이냐. 또.'),
    '어스름이 용의 두 눈을 가렸다. 우리도 불덩이로 보이는 모양이었다.',
    H('저희는 불덩이가 아닙니다. 사람입니다.'),
    B('bonewyrm', '불덩이들은 다 그렇게 말하며 떨어진다.'),
    '모래에 묻혔던 이들도 어스름을 얹고 일어나 용의 곁에 섰다.',
    fx('shake', H('그럼 쳐 보십시오. 불덩이면 깨지겠지요.'))
  ],
  outro: [
    '뼈용의 꼬리가 정통으로 날아왔다. 맹주는 두 팔로 받았다. 스무 걸음을 밀려났다.',
    B('bonewyrm', '안 깨지는군. 불덩이가 아니구나.'),
    '용의 눈에서 어스름이 빠져나갔다. 그제야 진짜 불덩이가 보이는 모양이었다.',
    A('fly', '별을 켜야 이 동네가 깨어난대. 켜면 저게 떨어지고. 너, 날 수 있겠어?'),
    B('bonewyrm', '나는 뼈뿐이다. 바람이 다 새 나간다.'),
    W('옆집 아이', '새면 막으면 되죠! 우리 집 이불 커요. 꽃도 있어요!'),
    '천막이 오고 돛이 오고 빨래가 왔다. 줄 섰던 사람들이 다 매달려 꿰맸다.',
    B('volko', '이 속옷은 누구 거요?'),
    '모두 하늘을 보았다. 선장이 제일 오래 보았다.',
    fx('shake', '맹주가 불씨를 심었다. 땡. 멈췄던 불덩이가 마저 떨어졌다. 하늘이 찢어졌다.'),
    S(['fly'], '김썬규가 바람을 읽었다. 꽃무늬 날개가 하늘을 덮고 불덩이를 끌어안았다.'),
    '그래도 불덩이가 더 무거웠다. 용과 불이 한 덩어리로 골목 위에 떨어졌다.',
    '맹주가 골목 한가운데 서서 맨손을 들었다.',
    fx('hush', '불덩이가 손바닥에 닿았다. 신발에서 연기가 났다. 지붕 바로 위에서 멈췄다.'),
    W('보리', '사람도 받더니, 불덩이도 받네.'),
    fx('flash', '용이 불덩이를 와작 깨물었다. 불티 만 개가 온 사막에 꽃처럼 쏟아졌다.'),
    '골목 끝 집의 문이 열렸다. 모래톱에 남아 이웃을 업어 나르던 할아버지였다.',
    W('의자의 할아버지', '…우리 집이네.'),
    '할아버지가 의자를 둘 들고 나왔다. 하나에 앉았다. 하나가 남았다.',
    '그 앞에 꿈돌이가 서 있었다. 멈춘 꿈순이를 업고 있었다.',
    W('꿈돌이', '지운 거 아니었어? 다 있네. 문도, 할아버지도.'),
    W('보리', '불씨를 심으니까 켜졌어. 너는 못 켜?'),
    W('꿈돌이', '불씨가 있는 별은, 셋까지 세면 켜져. 꿈돌이는 둘까지만 세.'),
    W('의자의 할아버지', '앉어. 애 업고 서 있지 말고.'),
    '꿈돌이는 의자를 보기만 했다.',
    W('꿈돌이', '그 사람한테도 누가 앉으라고 했으면 좋았을 텐데. 꿈돌이는 보기만 했어.'),
    W('보리', '그 사람이 누군데?'),
    '꿈돌이는 입을 다물었다. 빈 의자에 사탕을 하나 놓고, 뒷걸음으로 멀어졌다.',
    A('fly', '난 안 내려갈래. 더 날 거야. …야, 산이 도망쳐 온다! 밍규가 저기 있는데!')
  ]
},
  27: {
  title: '산들의 피란',
  ask: '기억을 다 태우면 정말 편해질까?',
  ans: '편하다. 그런데 아무도 못 돌아온다.',
  intro: [
    B('tormak', '불이야! 길이 탄다! 길이 없으면 얘들은 집을 못 찾아!'),
    pic('runningHills', '켠 별이 여섯. 일곱째 세계에서는 산 수백 개가 아기 산을 꼭 붙들고 도망쳐 왔다.'),
    '조그만 아기 산이 넘어져 울었다. 닭 발목을 붙들던 그 우렁이 안아 올렸다.',
    W('윤슬의 방송', '마을 방송입니다. 오늘 날씨 맑습니다. 건조하니 산불 조심하시고요.'),
    '산 하나만 안 도망쳤다. 볏이 왼쪽으로 삐뚠 닭이 아기 산들을 품고 있었다.',
    '하얀 갑옷이 불 속을 걸어왔다. 등에 진 화덕에서 불이 쏟아졌다.',
    '길잡이 돌이 타고, 고개 이름이 타고, 땅에 찍힌 발자국까지 탔다.',
    W('보리', '오빠? 빵 하나 더 주던 오빠! 나야, 보리! …어, 오빠 이름이 뭐지?'),
    B('apostle', '태웠습니다. 제일 먼저요. 안 부르니까 편합니다.'),
    '얼굴에 투구 조각이 붙어 있었다. 시계탑에서 깨진 왕의 투구였다.',
    B('apostle', '왕의 말을 받아 적다가 배웠습니다. 올 길이 없으면, 저처럼 기다리는 사람도 없습니다.'),
    S(['mag'], '마지막 돌 하나를 이밍규가 맨손으로 덮고 있었다.'),
    A('mag', '이것만은 안 돼요. …뜨겁긴 하네요.'),
    '금실이 불 앞에 섰다. 틈마다 뛰어들어 아들을 찾느라 신발이 다 해져 있었다.',
    W('금실', '제가 업어서 키웠어요. 제 아들이에요. 데리러 왔어요.'),
    '기사가 대답 대신 빵삽을 들었다. 이름을 태운 기사 몇과 불개들이 마지막 돌을 태우려고 몰려왔다.',
    H('불부터 끄겠습니다. 부르는 건 그다음입니다.')
  ],
  outro: [
    '맹주가 내려치는 빵삽을 맨손으로 받았다. 투구 조각이 떨어져 두 쪽이 났다.',
    fx('shake', '화덕은 안 꺼졌다. 덜렁거리는 문틈으로 불이 더 쏟아졌다.'),
    fx('hush', '금실이 맨손으로 그 문을 밀었다. 치익. 그 손 위에 보리의 손이 포개졌다.'),
    '하나, 둘. 하나, 둘. 어릴 때부터 맞춰 온 반죽 박자였다. 철컥, 문이 닫혔다.',
    W('금실', '안 아프게 하려던 거였어. 다 합치면, 한 번만 울면 될 줄 알았어.'),
    W('보리', '알아. 나도 그랬어.'),
    '맹주가 불씨를 심었다. 땡. 재 밑에서 풀이 올라왔다.',
    B('apostle', '저를 낳은 엄마가 이 돌 앞에서 기다리랬습니다. 기다리다 틈에 빠졌고요.'),
    S(['mag'], '이밍규가 그제야 손을 들었다. 덴 손 밑에 아이 글씨가 한 줄 남아 있었다.'),
    '「온이 여기서 기다림.」',
    '금실이 손가락으로 그 글자를 따라갔다. 한 번. 또 한 번.',
    W('금실', '온이야.'),
    '태운 이름이었다. 그런데 대답이 먼저 나왔다.',
    B('apostle', '네.'),
    W('금실', '데리러 왔어. 늦었지.'),
    '온이가 울었다. 재 묻은 얼굴에 길이 두 줄 났다.',
    '세 사람 손이 다 데어서, 맹주가 빵을 셋으로 나눴다.',
    X('24a', W('보리', '엄마가 큰 거 먹어. 나는 받아 주는 사람이 있었어.')),
    X('24b', W('보리', '엄마가 큰 거 먹어. 나 아직 화났어. 그래도 먹어.')),
    X('24-', W('보리', '엄마가 큰 거 먹어. 얼굴이 반쪽이야.')),
    pic('runningHills', '도망치던 산들이 멈춰 섰다. 하나씩, 집 쪽으로 돌아섰다.', {back: 1}),
    '큰 닭이 부리를 벌렸다가 도로 다물었다. 우렁이 말했다. 「아직이래.」',
    B('apostle', '이 불은 길가에 둘게요. 누가 오면, 멀리서도 보이게요.'),
    '금실은 아직 못 돌아온 기사들을 찾아 나섰다. 온이가 앞치마를 털어 주었다.',
    '이밍규가 저쪽 탑에서 주운 왕의 책을 펴 들고 배까지 뛰어왔다. 숨이 찼다.',
    A('mag', '저쪽 김철수의 책이에요. 맨 끝줄이 「오늘 온다고 했다」예요. …올 사람이 있었어요.'),
    '맹주는 대답하지 못했다. 주머니 속의 젖은 종이만 만지고 있었다.'
  ]
},
  28: {
  title: '얼어붙은 바다의 고백',
  ask: '온다던 그 사람은 왜 안 왔을까?',
  ans: '오는 중이었다. 그 사람이 맹주였다.',
  intro: [
    '켠 별이 일곱. 점호 소리를 따라 바다로 갔다. 아침부터 윤슬의 방송이 없었다.',
    '배가 쿵 멈췄다. 가라앉던 섬의 바다였다. 산보다 높은 파도가 선 채로 얼어 있었다.',
    '「거기 밧줄.」 선장이 보리에게 처음으로 한마디 했다. 보리가 얼른 잡았다.',
    '그 파도 앞에 쥬신형이 한 다리로 서서 점호를 하고 있었다.',
    A('mar', '악! 배에서 내린 순서대로 번호! 화분도 센다는 것이다!'),
    '섬에서 본 화분 아저씨는 화분을 꼭 붙들고 있어서 안 멈췄다. 꽃이 피었다.',
    A('mar', '악! 엄동설한에 꽃! 화분은 오늘부로 병장이라는 것이다!'),
    '봉우리 하나를 용이 온몸으로 감고 있었다. 그 밑에 마을이 있었다.',
    B('glacia', '시끄러워! 흔들지 마! 녹으면 저 파도가 우리 마을로 떨어져!'),
    B('glacia', '떠는 거 아니야! 이건 얼음이 떠는 거야!'),
    '용의 이가 딱딱 부딪혔다. 등지느러미마다 어스름이 하나씩 앉아 있었다.',
    H('놓으십시오. 파도는 여기 바다 잘 아는 분이 맡겠답니다.'),
    A('mar', '악! 해병은 바다한테 진 적이 없다는 것이다! 비긴 적은 있다는 것이다!'),
    B('glacia', '그 다리로?'),
    A('mar', '악! 하나면 선다는 것이다!'),
    '그 고함에 얼음이 쩍 갈라졌다. 용이 놀라 발톱을 세우고, 얼음 속 어스름도 깼다.',
    M('서리 숨결은 넓게 퍼진다. 붉은 칸이 보이면 멀리 흩어져라.')
  ],
  outro: [
    '깃대가 얼음 발톱 사이를 파고들었다. 용이 마지막 어스름까지 털어 내고 놓았다.',
    '맹주가 얼음에 불씨를 심었다. 땡. 얼었던 파도가 머리 위에서 우르릉 풀렸다.',
    '쥬신형이 한 다리로 마을 앞에 섰다. 물벽을 올려다보며 숨을 들이마셨다.',
    fx('shake', A('mar', '악! 바다! 좌우로 갈라서라는 것이다!')),
    '파도가 움찔했다. 그리고 정말로 갈라져서, 마을 양옆으로 줄 맞춰 지나갔다.',
    B('glacia', '…따뜻하다. 발 담가 봐도 돼?'),
    '모두 웃는데 보리가 뱃전을 가리켰다. 젖은 바닥에 작은 발자국이 있었다.',
    '꿈돌이였다. 멈춘 꿈순이를 업고, 언제부터인지 거기 서 있었다.',
    W('꿈돌이', '의자에 못 앉아서 왔어. 꿈돌이가 본 거, 보여 줄까. 말하면 안 되는 거야.'),
    fx('hush', '빨간 눈이 켜졌다. 온 하늘이 다른 밤으로 바뀌었다.'),
    pic('twoSeats', '저쪽 탑이었다. 저쪽 김철수가 왕이 되기 전, 누가 바꿔 주러 오던 밤이었다.'),
    pic('twoSeats', '맨 처음 약속한 친구 열은 벌써 늙어 떠났다. 이제 올 사람은 하나였다.'),
    pic('twoSeats', '탑에 불이 켜지고, 무늬 없는 깃발이 하나 더 솟았다. 바꿔 줄 사람의 것이었다.', {lamp: 1}),
    pic('twoSeats', '그가 옷깃을 여몄다. 제 옆자리를 소매로 닦았다. 한 번 더 닦았다.', {lamp: 1, man: 1}),
    '누가 계단을 뛰어 올라왔다. 우리 사이를 그대로 지나갔다.',
    W('뛰는 사람', '늦었다, 늦었다!'),
    W('보리', '저 말…'),
    '문 안에서 김철수가 그 발소리를 들었다. 웃었다.',
    '그때 하늘이 갈라지고, 저 위에서 아이 하나가 떨어졌다.',
    '뛰던 사람이 멈췄다. 문은 한 걸음 앞이었다.',
    '문을 보았다. 아이를 보았다.',
    fx('hush', '문을 등지고 뛰었다.'),
    pic('pushingHand', '아이를 받아 있는 힘껏 밀어 올렸다. 그리고 대신 떨어졌다.', {child: 1}),
    '무늬 없는 깃발이 펄럭이며 멀어졌다. 발소리도 멀어졌다.',
    '문 안에는 웃던 얼굴이 그대로 남아 있었다.',
    '하루가 갔다. 한 해가 갔다. 옷깃을 다시 여몄다.',
    '또 한 해가 갔다. 옆자리에는 여전히 먼지 한 톨 없었다.',
    '어느 날, 닦던 손이 멈췄다. 그 어깨에 어스름이 앉았다.',
    '그가 탑에서 손을 놓았다. 온 동네가 그대로 멈췄다. 열두 시 십 분이었다.',
    '그날부터 저쪽 별을 하루에 하나씩 껐다. 열흘 만에 열 개가 다 꺼졌다.',
    W('꿈돌이', '그러고 걸어 나가다 틈에 빠졌어. 너희 이천 년 전으로. 어스름의 왕이 돼서.'),
    W('보리', '옛날에 문에서 나왔다는 왕이, 저분이에요?'),
    W('꿈돌이', '응. 너희 김철수가 도로 밀어 넣었지. 불 꺼진 제 동네로 돌아가, 또 기다렸어.'),
    W('꿈돌이', '틈은 때도 안 가리잖아. 아이는 열네 해 전으로 가고, 뛰던 사람은 오늘로 왔어.'),
    '밤이 걷혔다. 맹주는 주머니의 종이를 꺼냈다. 얼음 바람에 빳빳이 말라 있었다.',
    '잉크는 번졌어도 꾹꾹 눌러쓴 자국이 있었다. 「오늘 간다.」',
    H('제 글씨입니다.'),
    W('보리', '저쪽 전민동에 줄 서 있던 사람들은요…'),
    H('저희 동네입니다.'),
    H('할머니 한 분이 저를 오래 보셨습니다. 저는 누구시냐고도 안 물었습니다.'),
    H('왕이 기다린 사람도, 저였습니다.'),
    W('보리', '안 온 게 아니잖아요. 오는 중이었잖아요.'),
    H('기다린 사람한테는 같은 일입니다.'),
    '그때 전화에서 소리가 났다. 아까부터 켜져 있었다. 윤슬이 다 들은 모양이었다.',
    W('윤슬의 방송', '전민동 마을 방송입니다. 오늘 날씨, 흐립니다.'),
    '모두 전화를 보았다. 흐리다는 날은 처음이었다.',
    W('윤슬의 방송', '어제도 흐렸어요. 그제도요. 맹주님 떨어지고 하루도 안 맑았어요.'),
    W('윤슬의 방송', '시계탑에서 손을 보고 바로 알았어요. 아홉 살 때 저를 밀어 준 손.'),
    W('윤슬의 방송', '말하면 돌아오다 멈추실까 봐, 날마다 맑다고만 했어요.'),
    W('윤슬의 방송', '고맙다고 하려고 열네 해를 다 녹음했거든요. 근데 그 말이 안 나와요.'),
    W('윤슬의 방송', '제가 고맙다고 하면요. 문 안에서 기다린 분한테는 뭐라고 해요?'),
    '맹주는 전화기를 두 손으로 쥐고 있었다. 한참 뒤에야 말했다.',
    H('…내일도 방송해 주십시오. 흐리면, 흐리다고.'),
    '맹주가 종이를 접어 가슴에 넣었다. 어디로 가던 길이었는지, 이제 알았다.',
    H('별 둘을 마저 켜고 그분께 가겠습니다. 많이 늦었습니다.'),
    H('그 전에 들를 데가 있습니다. 온천에 아침을 갖다드리기로 했습니다.'),
    '먼 하늘이 깜빡했다. 누가 해를 켰다가 껐다가 하는 것 같았다.'
  ]
},
  29: {
  title: '해를 훔친 배',
  ask: '용의 배 속에 든 해를 어떻게 훔칠까?',
  ans: '아주 잘 들키면 된다. 그래야 입을 벌린다.',
  intro: [
    card('4막', '돌아가는 길', '켠 별이 여덟. 배 위는 조용했다. 왕이 기다리던 사람이 뱃머리에 서 있었다.'),
    W('윤슬의 방송', '마을 방송입니다. 오늘도 흐립니다. 이제 참말만 해요. 해 좀 보고 싶네요.'),
    '해라면 저기 하나 있었다. 커다란 용의 뱃속에서 이글이글 빛나고 있었다.',
    '마루네 나라였다. 별이 꺼지던 날, 놀란 용이 해를 꿀꺽 삼켰다고 했다.',
    S(['sha'], '뱃머리에 허리 굽은 사람이 불쑥 나타났다. 킹태곤이었다.'),
    A('sha', '놀랐지? 저 해, 훔치자. 아침 없는 온천에 아침을 준다며.'),
    H('훔쳐 본 적이 없습니다. 거짓말도 못 합니다.'),
    A('sha', '그래서 네가 딱이야. 아무도 의심 안 하는 얼굴이거든.'),
    '보리가 구운 가짜 해를 돛대에 걸었다. 소가 망을 봤다. 맹주는 냄비를 모자로 썼다.',
    H('해 관리소에서 나왔습니다. 해가 하나 더 떴습니다. 마저 삼키셔야 합니다.'),
    B('ignar', '해에서 부스러기가 떨어지는데?'),
    '구렁이의 두 머리가 거들었다. 「어제는 하나였다.」 「내일은 둘이다. 바삭하다.」',
    H('용께서는 해를 삼키셨으니, 이제 해삼이십니다.'),
    '용의 콧구멍에서 김이 픽 나왔다. 「안 웃었다.」',
    '그때였다. 망을 보던 소가 가짜 해를 와삭 베어 물었다.',
    fx('shake', B('ignar', '이놈들! 도둑이구나!')),
    '용이 벌떡 일어나 길을 막았다. 불개들이 짖으며 우르르 몰려왔다.',
    A('sha', '뛰어! 아주 잘 들켰어!')
  ],
  outro: [
    '맹주는 쫓기면서도 자꾸 용의 코앞으로만 뛰었다. 킹태곤이 시킨 대로였다.',
    '용이 불을 뿜으려고 입을 쩍 벌렸다. 해가 샐까 봐 여태 오므리던 입이었다.',
    A('sha', '지금!'),
    '보리가 소보루를 하나 더 던져 넣었다. 속은 거인네 시장 후추, 한 가마니였다.',
    B('ignar', '나를 뭘로 보고… 에, 에…'),
    fx('flash', '에취! 해가 튀어나왔다. 온 세상이 하얘졌다.'),
    B('volko', '걸렸소! 내 배에 해를 실어 보긴 처음이오!'),
    B('ignar', '너희… 처음부터 들킬 셈이었냐?'),
    A('sha', '도둑을 봐야 입을 벌리지. 입을 벌려야 뱉고.'),
    B('ignar', '…시원하네. 또 훔치러 와라.'),
    '맹주가 불씨를 심었다. 땡. 별이 꺼진 뒤 처음으로 밤이 왔다.',
    '서서 자던 문지기가 이번에는 드러누웠다.',
    X('13a', B('king', '오늘은 짐의 차례가 아니니라. 요리사가… 드르렁.')),
    X('13b', B('king', '맹주, 들르기로 한 밤이 오늘이더냐. 잘 왔… 드르렁.')),
    X('13-', B('king', '또 밤이구나. 짐은 하나도 안 졸리… 드르렁.')),
    '배는 해를 싣고 늑대네 밤의 나라로 달렸다. 그물을 풀자 해가 둥실 떠올랐다.',
    '새끼 늑대 셋이 제 그림자를 보고 짖었다. 어미가 배에서 뛰어내렸다.',
    '맹주가 잠든 학날개 아씨의 어깨를 톡톡 두드렸다.',
    H('아침입니다. 깨워 드리기로 했습니다.'),
    B('ilva', '정말 오셨네요. 아침도, 맹주님도.'),
    B('volko', '하루는 여기, 하루는 마루네요. 해도 번갈아 쓰면 되오.'),
    S(['sha'], '다들 춤을 추는데 킹태곤만 지팡이를 짚고 해를 보고 있었다.'),
    A('sha', '실컷 속였더니 참말이 하고 싶네. 내가 제일 오래 속인 건 용이 아니야.'),
    fx('hush', A('sha', '이천 년 전 문이 닫힐 때 왕의 얼굴을 봤어. 김철수랑 똑같더라.')),
    A('sha', '밀려 들어가면서 나한테 묻더라. 「이제 왔냐.」 …나는 대답을 못 했어.'),
    A('sha', '말하면 다들 문을 못 닫을까 봐, 여태 나만 알았지.'),
    '마지막 별에서 들리던 물소리가 뚝 그쳤다. 꿈돌이가 그쪽을 보았다.',
    W('꿈돌이', '꼼짝도 안 하던 사람인데. 지금, 흔들렸어.'),
    A('sha', '거기는 기태가 있어. …걔는 흔들리는 애가 아닌데.')
  ]
},
  30: {
  title: '옆에 선 사람',
  ask: '해 뜰 때까지 선다던 사람은 얼마나 서 있었을까?',
  ans: '셀 수 없이 오래. 이제는 혼자가 아니다.',
  intro: [
    pic('riverUp', '켠 별이 아홉. 마지막은 방앗간 만석네였다. 바다만 한 강이 하늘로 솟고 있었다.', {king: 1}),
    pic('riverUp', '물기둥 한가운데 점이 하나 있었다. 강은 거기서 둘로 갈라졌다.', {king: 1}),
    W('보리', '사람이에요. 선장님, 저거 사람이에요.'),
    S(['inf'], '한 팔을 벌린 킹기태였다. 그 등 뒤의 마을은 빨래까지 보송했다.'),
    W('꿈돌이', '마을은 멈췄는데, 강이랑 저 사람만 안 멈췄어. 여긴 시간이 빨라서 셀 수도 없이 지났어.'),
    H('얼마나 그러고 계셨습니까!'),
    A('inf', '모른다. 강이 하늘을 덮어서 해가 안 뜬다.'),
    A('inf', '해 뜰 때까지는 선다. 그뿐이다.'),
    '찌직. 전화가 울렸다. 윤슬의 숨이 가빴다.',
    W('윤슬의 방송', '흐립니다. 탑이 흔들려요. 빨리 오란 말은 안 할게요. …빨리 와요.'),
    '뚝 끊겼다. 강바닥에서 돌사람이 일어섰다. 가슴에 물막이 문이 달려 있었다.',
    '문짝이 어긋나 강물이 뿜어 나왔다. 그 틈에 어스름이 끼어 웃고 있었다.',
    B('sluice', '다 막아야 한다! 한 방울도 못 보낸다! 너희도 못 지나간다!'),
    A('inf', '저 문 좀 맞춰 줘라. 나는 손이 하나라서.'),
    '맹주가 「제가」까지 말하다가, 말을 고쳤다.',
    H('다들 제 옆에 서 주세요.'),
    '돌 문지기가 쿵 다가왔다. 떠내려온 어스름들이 그 뒤로 줄줄이 섰다.',
    M('문지기가 물살로 우리를 끌어당긴다. 주먹을 들어 올리면 거리를 벌리자.')
  ],
  outro: [
    '문지기의 돌주먹이 떨어졌다. 맹주가 그 밑으로 파고들어 어긋난 문짝을 어깨로 받쳤다.',
    fx('shake', '모두 달려들어 밀었다. 덜컹. 문이 제자리에 맞았다. 어스름이 납작해졌다.'),
    B('sluice', '조금씩은… 흘려도 되는군요.'),
    '물살이 순해졌다. 그래도 강은 아직 솟았다. 킹기태는 팔을 내리지 않았다.',
    S(['inf'], '맹주가 물속으로 걸어가 없는 팔 쪽에 섰다.'),
    A('inf', '넌 갈 데가 있잖아.'),
    H('압니다.'),
    '맹주는 가지 않았다. 한 팔을 벌려 물을 받았다.',
    '물이 가슴까지 왔다. 배의 등불이 켜졌다 꺼지고, 또 켜졌다. 이틀이 갔다.',
    '바깥에서는 눈 한 번 깜빡일 사이였다.',
    '맹주의 팔이 처지면 킹기태가 조금 더 들었다. 그가 처지면 맹주가 더 들었다.',
    A('inf', '언제까지 있을 거냐.'),
    H('해 뜰 때까지는 섭니다.'),
    fx('hush', '킹기태의 어깨가 떨렸다. 웃는 줄 알았다.'),
    A('inf', '이쪽이 늘 비어 있었다. 바람이 거기로만 불더라.'),
    A('inf', '…지금은 안 분다.'),
    '맹주는 왕이 닦아 놓은 옆자리를 생각했다. 거기도 바람만 불었을 것이다.',
    '맹주가 남은 손으로 마지막 불씨를 물에 띄웠다. 땡. 마을의 창이 하나씩 켜졌다.',
    '쿵덕.',
    '방앗간 만석이 바지를 걷고 들어왔다. 아내가, 이웃이, 온 마을이 뒤따라왔다.',
    B('grok', '혼자 잡으면 손이 안 놓아져유. 지가 해 봐서 알아유.'),
    '만석이 맹주의 물을 받아 들었다. 옆 사람이 또 받았다. 맹주의 팔이 비었다.',
    B('grok', '가유. 여기는 이제 돼유.'),
    H('종소리가 들리면, 와 주세요. 두 분 다요.'),
    B('grok', '가쥬. 찧던 것만 마저 찧고유.'),
    '배가 기다렸다. 맹주는 빈 팔을 내리지도 않고 그 자리에 서 있었다.',
    fx('hush', H('…가기 싫어.')),
    '존댓말이 아니었다. 만석은 하늘을 보았다. 보리는 얼른 소를 보았다.',
    S(['inf'], '킹기태가 처음으로 팔을 내렸다. 그 손으로 맹주의 등을 살살 밀었다.'),
    A('inf', '가라. 가서 김철수한테 의자나 하나 놔 줘라. 그놈도 여태 서 있다.'),
    '맹주는 배에 올랐다. 뒤를 돌아보지 않았다. 돌아보면 도로 내릴 것 같았다.',
    pic('starsTwenty', '열 번째 별이 켜졌다. 하늘이 꼭 찼다. 그때 전화가 울렸다.', {down: 10}),
    B('far', '…끝낸다. 내 대에서…'),
    fx('shake', '이제 날씨를 묻지 않았다. 손을 놓으려는 목소리였다. 한빛탑이 천천히 기울었다.')
  ]
},
  31: {
  title: '종이 울려도',
  ask: '종을 치면 정말 다 올까?',
  ans: '아무 문도 열리지 않았다.',
  intro: [
    '켠 별이 열. 이제 한빛탑의 종만 치면 됐다. 다 오기로 약속했다.',
    '별마다 제자리로 떠오르자, 깔려 있던 한빛탑이 드러났다. 배가 그 앞에 닿았다.',
    pic('twoTowers', '안에 선 김철수의 손이 풀리고 있었다. 한빛탑이 저쪽 탑 쪽으로 자꾸 기울었다.'),
    '꿈돌이의 두 동생 꿈빛이와 꿈결이가 내려왔다. 둘 다 손가락 두 개를 들고 있었다.',
    W('꿈빛이', '켜진 별이 열. 규칙에 없어.'),
    W('꿈결이', '규칙에 없어. 끄자. 하나, 둘.'),
    '꿈돌이가 그 앞을 막아섰다. 업고 있던 꿈순이를 살살 내려놓았다.',
    W('꿈돌이', '그만. 꿈돌이가 다 봤어. 보기만 하면, 사람이 부서져.'),
    W('꿈돌이', '…땡.'),
    '맹주가 그 손에 제 손을 포갰다.',
    '처음 해 보는 말이었다. 꿈순이의 손가락이 움직였다.',
    W('꿈순이', '규칙 일 번. 눈을 감지 않는다.'),
    W('꿈돌이', '응. 꿈돌이 잘 지켰어. 한 번도 안 감았어.'),
    W('꿈순이', '교대합시다. 눈은 제가 뜨고 있겠습니다.'),
    '꿈순이가 작은 손으로 빨간 눈을 덮어 주었다.',
    W('꿈돌이', '하나. 둘. …셋?'),
    W('꿈순이', '네. 셋 세셔도 됩니다.'),
    fx('dark', W('꿈돌이', '셋.')),
    pic('redEyes', '눈이 떠졌다. 맑았다. 물이 한 방울 굴러 나왔다.', {clear: 1}),
    W('꿈돌이', '꿈돌이, 꿈꿨어.'),
    W('보리', '이름이 꿈돌이잖아.'),
    W('꿈돌이', '응. 근데 처음 꿔 봤어. 꿈순아, 이거 물 어떻게 꺼?'),
    '꿈빛이와 꿈결이는 서로를 보다가 손가락을 내렸다. 눈을 비비기 시작했다.',
    '꿈돌이가 하늘로 떠올랐다. 이제 셋까지 셀 수 있었다. 별을 끄러 가는 게 아니었다.',
    '윤슬이 뛰어와 맹주 앞에 섰다. 손을 보고, 얼굴을 보았다.',
    W('윤슬', '아직도 그 말이 안 나와요.'),
    H('급한 말은 아닙니다. 녹음기는 도로 받으십시오. 받을 사람을 만나면 틀랍니다.'),
    '왕을 막으러 다들 섰다. 첫 층은 기사들을 찾아 온 금실이, 계단은 구렁이가, 창밖은 통통배가.',
    B('volko', '보리 선원! 종 줄은 선원이 당기는 거요! 꽉 잡으시오!'),
    '선장이 보리를 선원이라고 불렀다. 보리는 대답 대신 코를 훌쩍였다.',
    X('24a', W('보리', '엄마. 다녀올게요.')),
    X('24b', W('보리', '엄마. 이번엔 훔치러 가는 거 아니에요.')),
    X('24-', W('보리', '엄마. 식기 전에 올게요.')),
    W('보리', '여기 승강기 없어요?'),
    W('꿈순이', '이천 년 된 건물입니다.'),
    '맨 위 문에 깃발을 대자 스르르 열렸다. 우리 김철수가 거기 서 있었다.',
    '고리는 부서지고, 고리를 꿰던 줄 열 가닥만 남았다. 줄 끝마다 세계가 매달렸다.',
    pic('manStanding', '그 줄을 혼자 맨손으로 쥐고 있었다. 손가락이 하나씩 풀리고 있었다.', {free: 1, dusk: 1}),
    '어스름이 얼굴까지 올라와 있었다. 왕은 그가 놓기를 기다리고 있었다.',
    B('far', '…끝낸다… 내 대에서…'),
    W('윤슬', '오늘 날씨 흐립니다! 흐린데요! 조금만 더요!'),
    '큰 종에 앉은 어스름이 키 큰 그림자로 일어나 앞을 막았다. 몸이 텅 비어 웅웅 울렸다.',
    B('chime', '수고하셨습니다. 내려놓으십시오. 아무도 안 부르셔도 됩니다.'),
    '그 소리에 모두의 손이 풀렸다. 쥐고 있던 것을 다 놓고 싶어졌다.',
    '창밖에서 까만 날개들이 들이쳤다. 종을 못 치게 하려는 것이었다.',
    H('아직 못 내려놓습니다. 그 종, 좀 빌리겠습니다.'),
    M('종이 울리면 네 방향으로 충격이 번진다. 한 줄에 모이지 말자.')
  ],
  outro: [
    '맹주가 종의 추를 온몸으로 받아 안았다. 웅웅거리던 그림자가 뚝 그쳤다.',
    B('chime', '…누구를, 불러 드릴까요.'),
    H('모두요.'),
    fx('shake', '보리와 꿈순이가 줄을 당겼다. 종이 울렸다. 소리가 열 세계로 퍼져 나갔다.'),
    W('윤슬', '전민동 마을 방송입니다. 열 세계 주민 여러분.'),
    W('윤슬', '지금, 한빛탑으로 와 주세요.'),
    '열 개의 하늘이 조용했다.',
    W('보리', '…밥 먹느라 늦나 봐요.'),
    H('한 번 더 칩시다.'),
    '종이 한 번 더 울렸다. 아무 문도 열리지 않았다.',
    '아래층의 불이 꺼졌다. 발소리가 올라왔다. 느리고 무거웠다.',
    '왕이 지나는 자리마다 사람이 멈췄다. 금실이, 구렁이가, 창밖의 선장이.',
    '소도 풀을 문 채 멈췄다. 창밖에서 별이 하나씩 꺼졌다.',
    '꿈순이가 두 팔을 벌리고 섰다. 그대로 멈췄다.',
    '김철수의 손에서 줄이 미끄러졌다. 맹주가 받았다. 열 가닥을 두 손에 감았다.',
    W('보리', '맹주님, 저 이번에는 안 도망…'),
    '보리가 멈췄다.',
    W('윤슬', '들리시면…'),
    '윤슬의 입이 열린 채 멈췄다.',
    fx('hush', pic('oneLine', '맹주만 남았다. 열 세계가 두 손에 매달려 있었다.', {alone: 1})),
    '왕이 옛날에 혼자 섰던, 꼭 그런 자리였다.',
    B('duskking', '애썼다. 나도 여기까지는 해 봤다.'),
    H('올 겁니다.'),
    B('duskking', '나도 그렇게 말했다. 옷도 여몄다.'),
    '맹주의 무릎이 꺾였다. 줄은 놓지 않았다.',
    B('duskking', '옆을 봐라. 누가 있나.'),
    '맹주가 옆을 보았다.',
    '아무도 없었다.',
    B('duskking', '…그만 놓아라. 다음 사람은 없어도 된다.'),
    fx('dark', '마지막 별이 꺼졌다.'),
    fx('hush', '아무 소리도 나지 않았다.'),
    '아주 멀리서.',
    '쿵덕.'
  ]
},
  32: {
  title: '다음은 내가 선다',
  ask: '누가 이 자리에 설까?',
  ans: '다음은, 우리가.',

  intro: [
    fx('dark', '쿵덕.'),
    B('duskking', '…무슨 소리냐.'),
    fx('shake', '쿵덕. 까만 하늘이 절구만 하게 뚫렸다. 누가 거꾸로 걸어 나왔다.'),
    B('grok', '늦었쥬? 찧던 것만 마저 찧고 오느라.'),
    H('…만석 씨.'),
    '방앗간 만석이 손에 침을 뱉었다. 맹주의 손에서 줄 하나를 풀어 어깨에 감았다.',
    '구멍은 도로 닫혔다. 뒤에 아무도 없었다. 만석 하나였다.',
    B('grok', '지가 제일 가까워유. 딴 동네는 종소리가 늦게 가유.'),
    '둘이서 잡았다. 만석의 무릎이 땅에 닿고, 신발이 벗겨지고, 줄은 안 놓았다.',
    B('duskking', '둘로는 안 된다.'),
    '하늘 꼭대기에서 작은 목소리가 들렸다. 「불씨는 다 그대로네. 하나, 둘.」',
    W('꿈돌이', '…셋!'),
    fx('flash', pic('starsTwenty', '반짝. 꺼졌던 별 열 개가 한꺼번에 켜졌다. 별마다 문이 하나씩 열렸다.', {down: 10})),
    '문마다 멀리서 발소리가 났다. 아직 아무도 안 보였다.',
    '제일 가까운 문에서 달못 아씨가 뛰어나와, 멈춘 윤슬의 등에 손을 댔다.',
    B('nuri', '이번엔 내가 밀어 줄게.'),
    S(['cle'], '뒤따라온 황대웅이 그 위에 덴 손을 포갰다.'),
    A('cle', '땡.'),
    W('윤슬', '…대답해 주세요!'),
    fx('hush', '먼 문들 너머에서 대답이 왔다. 「들립니다! 가는 중입니다!」'),
    '윤슬과 아씨가 보리를, 셋이 어머니를, 넷이 기사를 쳤다. 땡. 땡. 땡. 음매.',
    '마지막 땡은 우리 부대였다. 멈췄던 칼끝이 다시 움직였다.',
    B('duskking', '오는 중이라는 말을 믿다가 이렇게 된다.'),
    H('저는 오는 쪽도 해 봤습니다. 늦어도 옵니다.'),
    '맹주의 손에는 아직 줄이 아홉이었다. 맹주는 그 줄을 두 팔에 단단히 감았다.',
    '왕의 등 뒤에서 까만 문이 열렸다. 이천 년 전 어스름이 쏟아지던 그 문이었다.',
    '왕이 그 안으로 물러서자, 우리 김철수가 앞을 막아섰다.',
    '어스름에 묶여 두 팔이 안 내려왔다. 놓으면 다 떨어지는 줄 알고 있었다.',
    W('윤슬', '전민동 마을 방송입니다. 다들 오실 때까지, 조금만 버텨 주세요.'),
    B('grok', '올 거유. 지가 왔잖유.'),
    M('모두 올 때까지 버티자. 고비를 넘을 때마다 누가 와서 줄을 받아 준다.')
  ],
  outro: [
    '하늘 끝이 붉었다. 왕이 남은 밤을 다 끌어다 그 위에 덮었다. 여태껏 제일 깜깜했다.',
    B('tormak', '지금이래.'),
    fx('shake', '꼬끼오!'),
    pic('tenSun', '산 하나가 목을 뽑아 울었다. 온 하늘이 붉어지고, 왕의 칼에 해가 닿았다.'),
    '칼이 재처럼 흩어졌다. 왕이 남은 무릎도 꿇었다. 꺼진 고리는 놓지 않았다.',
    B('duskking', '아무도 안 왔다. 나한테는.'),
    '윤슬이 앞으로 나와 녹음기를 틀었다. 쉬이, 하는 빈 소리만 났다.',
    '짱규창이 거기 손바닥을 얹었다. 문에 밴 소리를 손으로 듣고, 대신 말했다.',
    A('mon', '「김철수. 문 좀 열어 봐. 우리 왔어.」'),
    A('mon', '「해 뜨면 바꿔 준다고 했잖아. …안 열린다. 내일 또 오자.」'),
    A('mon', '「오늘도 왔다. 다리가 아파서 좀 늦었다.」'),
    '짱규창의 목소리가 조금씩 늙어 갔다. 열이던 목소리가 하나가 되었다.',
    A('mon', '「밥은 먹었냐.」'),
    A('mon', '여기까지입니다. 날마다 오셨습니다. 문이 두꺼웠습니다.'),
    B('duskking', '…왔었나.'),
    H('친구분들은 날마다 오셨습니다. 안 온 사람은 저 하나입니다.'),
    '거꾸로 선 저쪽 탑에서 사냥꾼 보라매가 내려왔다. 활 대신 큰 자루를 메고 있었다.',
    B('hagen', '그 동네는 아직 불이 꺼져 있다. 대신 이걸 전해 달라더군.'),
    '자루에서 쪽지가 쏟아졌다. 수천 장이었다. 「오늘 온다고 했다.」',
    H('탑 밑에 온 동네가 줄을 서 있었습니다.'),
    B('duskking', '오늘 왔다고, 내일도 오나.'),
    H('내일은 다른 사람이 옵니다.'),
    pic('twoSeats', '문 너머는 저쪽 탑의 그 둥근 방이었다. 발자국 옆에 반들반들한 자리가 있었다.'),
    pic('twoSeats', '이번에는 밟았다.'),
    H('교대 왔습니다.'),
    H('…늦어서 죄송합니다.'),
    '왕이 무늬 없는 깃발을 보았다. 오래 보았다.',
    B('duskking', '…길이 막혔나.'),
    H('오는 길에, 아이가 하나 떨어지고 있었습니다.'),
    B('duskking', '받았나.'),
    H('네.'),
    '윤슬이 왕 앞에 무릎을 접고 앉았다.',
    W('윤슬', '제가 그 아이예요.'),
    W('윤슬', '기다려 주셔서 고맙습니다.'),
    '왕이 처음으로 고개를 돌려 옆을 보았다.',
    B('duskking', '몇 살이냐.'),
    W('윤슬', '스물셋이요.'),
    B('duskking', '많이 컸다.'),
    B('duskking', '…그럼 됐다.'),
    '검은 갑옷에 금이 갔다. 손만은 펴지지 않았다.',
    '맹주가 그 손가락을 폈다. 하나, 둘. 그리고 나머지.',
    '펴진 손바닥에 불씨가 하나 있었다. 왕이 도로 감추려다 말았다.',
    B('duskking', '별은 다 껐는데, 이건 못 껐다. 우리 탑의 불이라서.'),
    '맹주가 두 손으로 받았다. 아직 따뜻했다.',
    '갑옷 품에서 무엇이 툭 떨어졌다. 돌처럼 굳은 빵 반쪽이었다. 보리의 것이었다.',
    B('duskking', '안 먹었다. 올 사람 줄까 하고.'),
    '맹주가 그것을 반으로 갈라 한쪽을 내밀었다. 둘이 우둑우둑 씹었다.',
    B('duskking', '맛있다. 쉬어도 되나.'),
    H('네. 제가 섭니다.'),
    '벤치 밑에서 온 진흙이가 두 사람 사이를 보며 돌계단을 톡톡 쳤다.',
    B('mire', '여기 자리 있어요. …오셨네요.'),
    '왕이 갑옷을 벗고 앉았다. 갑옷은 선 채로 비어 있었다.',
    fx('hush', pic('manStanding', '고개를 들었다. 우리 김철수가 아직 두 팔을 벌리고 있었다. 쥔 것도 없는데.', {free: 1})),
    S('all', '열 사람이 그 앞에 섰다. 해가 드니, 푸르던 얼굴이 산 사람 같았다.'),
    V(B('dawn', '킹기태. 썽기원. 김썬규. 쥬신형. 앗민. 이앙기. 황대웅. 짱규창. 이밍규. 킹태곤.'), {roll: 1}),
    B('dawn', '까먹을까 봐 날마다 불렀다. 다 있네.'),
    S(['mag'], '이밍규가 책 맨 뒷장을 폈다. 이번에는 얼굴을 보면서 그렸다.'),
    A('pike', '해 떴다.'),
    A('pike', '바꿔 주러 왔다.'),
    B('dawn', '천천히 오라고 했더니.'),
    '황대웅이 왼팔을, 쥬신형이 오른팔을 받쳐서 내려 주었다. 뚝, 뚝, 소리가 났다.',
    '맹주가 그 뒤에 의자를 하나 놓았다.',
    '김철수는 의자를 보고, 아직도 서 있는 친구를 보았다. 의자를 그쪽으로 밀었다.',
    B('dawn', '해 뜰 때까지 선다며.'),
    A('inf', '그랬지.'),
    B('dawn', '해 떴다.'),
    B('dawn', '앉아.'),
    S(['inf'], '킹기태가 앉았다. 오래 걸렸다.'),
    pic('stairTwelve', '계단에 열두 사람이 앉았다. 선대 열 사람과, 나란히 앉은 같은 얼굴 둘.'),
    pic('stairTwelve', '해가 다 떴다.', {sun: 1}),
    pic('stairTwelve', '왕이 앉았던 자리가 어느새 비어 있었다. 손을 대 보니 따뜻했다.', {eleven: 1, sun: 1}),
    A('mar', '열하나.'),
    A('mar', '아니. 열둘. 이상 무.')
  ]
}
};


DS.EP = [null];
Object.keys(SCN).forEach(function (id) { var e = SCN[id]; DS.EP[id] = { title: e.title, ask: e.ask, ans: e.ans }; });
DS.DRAMA_TITLES = DS.EP.slice(1).map(function (e) { return e.title; });

var ENDING = [
    '밤을 막았던 어스름의 문이 아직 열려 있었다. 꿈순이가 자를 꺼내 틈을 쟀다.',
    W('꿈순이', '닫아야 합니다. 안 닫으면 어스름이 또 나옵니다.'),
    W('보리', '근데 닫으면요, 또 아무도 못 오잖아요.'),
    B('bargan', '돌 하나 괴면 되겄네유. 딱 한 뼘만.'),
    W('매점 아저씨', '돌은 굴러. 작대기로 받쳐야지. 이거 써. 난 이제 없어도 걸어.'),
    '아저씨가 목발을 문틈에 받쳤다. 문은 한 뼘 열린 채로 섰다.',
    W('꿈순이', '한 뼘이면 밤마다 나옵니다. 하루도 안 빠지고요. 영원히요.'),
    H('그럼 하루도 안 빠지면 됩니다.'),
    A('inf', '막는 건 우리가 좀 하지.'),
    '그날 저녁 회관 벽에 종이가 한 장 붙었다. 「탑 당번표」. 칸이 끝도 없었다.',
    '윤슬이 그 옆에 크게 적었다. 「졸리면 깨우기. 바꿔 앉기.」 맹주는 헛기침을 했다.',
    X('3a', '맨 위에 억쇠의 글씨가 있었다. 「밤에는 내가 불 켜 두께유.」'),
    X('3b', '맨 위에 억쇠의 글씨가 있었다. 「무거운 날에 불러유. 같이 가께유.」'),
    X('3-', '맨 위에 억쇠의 글씨가 있었다. 「나는 앉아서 해도 돼유?」'),
    X('13a', '마루가 제 나라 당번표를 들고 와서 가르쳤다. 요리사가 첫 번이었다.'),
    X('13b', '마루의 줄에는 맹주의 이름이 먼저 적혀 있었다. 약속한 하룻밤이었다.'),
    X('13-', '마루가 제 이름을 적다가 잠들었다. 붓이 길게 미끄러졌다.'),
    X('24a', '보리는 한 달 치를 다 적었다가 혼났다. 하루만 남기고 지웠다.'),
    X('24b', '보리가 맹주 옆 칸에 이름을 적었다. 「여기 비었어요?」 「비었습니다.」'),
    X('24-', '보리는 제 이름 옆에 빵을 하나 그렸다.'),
    pic('skyWorlds', '문고리는 이제 양쪽에 달렸다. 갈 사람은 가도 됐다. 다들 국밥을 더 시켰다.'),
    '문간에 별 아저씨 밀알이 서 있었다. 별 열 개가 켜질 때, 겹쳐졌던 열 사람도 풀려났다.',
    W('금실', '그 사람은 빵 냄새를 싫어했어요.'),
    W('밀알', '저는 좋아합니다.'),
    '둘은 처음 만난 사람처럼 인사했다.',
    '별마다 문이 열려 있으니, 틈에 빠졌던 이들도 저마다 제 문을 찾아 나왔다.',
    '수저를 세 벌 놓던 아저씨네에 식구 둘이 돌아왔다. 막차에는 여섯 해 늦은 손님이 탔다.',
    '삿갓은 마지막 손님 셋을 집 앞에 내려 주고, 문이 열리는 것까지 보았다.',
    '통통배에서는 밥그릇 열 개가 다 찼다. 「예!」 선장 말고 아홉이 대답했다.',
    '앗민이 원동에 기차를 세웠다. 대장장이가 이번에는 손잡이를 꽉 잡았다.',
    '시계탑의 저물은 종에 「오늘 쉼」이라고 써 붙이고, 처음으로 낮잠을 잤다.',
    '할아버지네 빈 의자에는 꿈돌이가 앉았다. 발이 땅에 안 닿았다.',
    '김철수가 국을 한 숟갈 떴다. 한참 가만히 있었다.',
    B('dawn', '짜다.'),
    A('cav', '그때도 짰다.'),
    '그가 문을 열고 나갔다. 비가 오고 있었다.',
    B('dawn', '맑다면서요.'),
    W('윤슬', '방송 사고였습니다. 이천 년 만의 비, 맞고 싶으신 분만 맞으세요.'),
    '김철수는 두 팔을 벌리고 비를 맞았다. 이번에는 아무것도 안 얹혀 있었다.',
    '소가 와서 그 옆에 엎드렸다. 등에 반질반질한 빈 안장이 있었다.',
    B('dawn', '말이 아닌데.'),
    A('cav', '임자 올 때까지 빌려준 거다. 타라. 그게 어때서.'),
    '김철수는 소를 타고 비 오는 전민동을 한 바퀴 돌았다. 아주 천천히 돌았다.',
    '「선대」 방이 울렸다. 「김철수 님이 들어왔습니다.」',
    G('밥은 먹었냐.'),
    B('dawn', '먹는 중.'),
    '첫 밤은 맹주가 섰다. 어스름이 셋 나왔고, 셋 다 돌아갔다. 줄은 무거웠다.',
    '열린 문으로 아랫동네 노랫소리가 올라왔다. 들 만했다.',
    '동이 텄다. 계단에서 발소리가 났다. 쿵. 쿵.',
    B('grok', '교대 왔슈. 늦었쥬?'),
    H('…안 늦었습니다.'),
    '탑에서 내려온 맹주는 소제동으로 갔다. 도깨비가 메밀묵 곱빼기를 놓고 앉아 있었다.',
    B('gatekeeper', '진짜 왔네. 내일 또 한다더니, 진짜 왔어.'),
    '맹주가 졌다. 이긴 도깨비가 더 울었다. 담벼락의 금은 그날부터 늘지 않았다.',
    '회관에 점심상이 차려졌다. 지붕 구멍으로 해가 들었다.',
    '{fallen}',
    W('단톡방 · {deadw}', '내 마지막 말 기억하냐. 「{deadlw}」 …자리 있냐, 거기.'),
    P('나도 거기 서 봤다. 옆이 비면 불러라. 나도 간다.'),
    '빈자리마다 수저가 놓여 있었다. 맹주의 자리에만 맹주가 없었다.',
    W('윤슬', '어디 가세요? 국 식어요.'),
    '맹주는 문간에서 신발 끈을 매고 있었다. 손바닥에서 불씨가 하나 깜빡였다.',
    H('집에 다녀오겠습니다.'),
    '윤슬이 우산을 내밀었다.', W('윤슬', '그날 밀어 주셔서 고맙습니다. …이제야 나오네요, 그 말.'), '오늘은 정말 맑았다. 맹주는 우산을 받아 들고 갔다.',

    fx('dark', '저쪽 전민동. 시계는 집집마다 열두 시 십 분에 멈춰 있었다.'),
    W('꿈돌이', '하나, 둘.'),
    W('꿈돌이', '셋.'),
    pic('starsTwenty', '저쪽 탑에 불씨가 놓였다. 반짝. 별 하나가 켜지고, 벽시계가 다시 갔다.', {up: 1}),
    fx('shake', '회관 지붕이 와장창 뚫렸다. 점심상 한가운데 사람이 떨어졌다.'),
    '줄 섰던 사람들이 우르르 뛰어 들어왔다. 분이 할머니가 맨 앞이고, 보라매가 맨 뒤였다.',
    '할머니는 쥐고 있던 천 조각을 맹주의 찢어진 소매에 대 보았다. 딱 맞았다.',
    W('분이 할머니', '온다고 한 사람?'),
    H('네. 많이 늦었습니다.'),
    W('분이 할머니', '{hero}. …그래, 그 이름이었어.'),
    '모두 벽시계를 보았다. 열두 시 십 분이었다.',
    W('분이 할머니', '점심 이제 시작인디.'),
    '벽에 오래된 글씨가 걸려 있었다. 「무서우면 옆 사람을 봐라.」 날마다 보던 글씨였다.',
    '맹주 자리만 숟가락이 없었다. 보리가 들고 왔던 것을 놓으니, 엄지 자국이 꼭 맞았다.',
    '맹주가 앉았다. 누가 옆에 앉았다.',
    H('보라매 님. 밥 먹고 교대하겠습니다.'),
    B('hagen', '…맨 뒤에 서 있기를 잘했군.'),
    '회관 벽에 당번표가 붙었다. 맹주가 첫 칸에 제 이름을 적었다. 이번에는 안 번졌다.',

    fx('dark', '저쪽 탑 꼭대기. 왕이 벗고 간 갑옷 하나가 선 채로 비어 있었다.'),
    pic('helmetOpen', '투구의 문이 저절로 한 뼘 열렸다. 안에는 아무도 없었다. 햇빛만 들었다.', {empty: 1}),
    pic('helmetOpen', W('빈 투구', '다음 분. 이번에는 몇 분이십니까?'), {empty: 1}),

    fx('dark', '저쪽 탑의 다른 별. 맨 먼저 꺼진 그 마을에, 아이가 던진 공이 아직 떠 있었다.'),
    pic('starsTwenty', '별이 하나 더 켜졌다. 공이 떨어졌다. 통. 아이가 받았다.', {up: 2})
  ];



DS.lossLines = function (id) {
  if (id > 31) return ['열 세계의 줄 가운데 한 자리에만 불빛이 없었다.',
    G('이름 좀 알려 줄래. 길 잃지 않게 여기서도 불러 줄게.'),
    '누군가 이름을 불렀다. 떨리던 목소리에 다른 목소리들이 포개졌다.'];
  if (id >= 21) return ['배에 오르는 사람을 세었다. 한 자리가 비었다.',
    W('옆에 선 병사', '그 자리는 비워 두자. 아직 오는 중일지도 모르잖아.'),
    '누군가 그 자리에 물통을 놓았다. 다른 누군가 담요를 덮었다.'];
  if (id >= 14) return ['모두 제 짐을 챙겼다. 주인 없는 짐이 남았다.',
    W('뒤에 선 병사', '제가 들게요. 집 가는 길 알아요. 같은 동네라.'),
    W('옆에 선 병사', '나도 같이 가자. 반씩 들면 덜 무거워.'),
    '두 사람은 짐을 나눠 지고 한동안 그 자리에 서 있었다.'];
  return ['돌아갈 사람을 세던 손이 멎었다.',
    W('어린 병사', '…아까 저한테 길을 비켜 줬어요. 저 먼저 가라고.'),
    W('옆에 선 병사', '이리 와. 잠깐 이렇게 있자.'),
    '꺼내 놓은 붕대가 바람에 풀렸다. 한 사람이 말없이 도로 감았다.'];
};
var FALLEN = {
  base: '먼저 간 이들의 이름을 깃대에 새겼다. {dead}.',
  none: '같이 싸운 사람은 한 사람도 잃지 않았다.',
  some: function (n) { return '쓰러진 이 ' + n + '명. {dead}. 함께 왔으면 좋았을 사람들이다.'; }
};


function nm(sv, id) { return DS.linName ? DS.linName(sv, id) : '누군가'; }
function jo(w, p) {      // 받침에 맞는 조사 (game.js 의 DS.josa 와 같은 짝: 이가·은는·을를·와과)
  if (DS.josa) return DS.josa(w, p);
  w = String(w == null ? '' : w); var c = w.charCodeAt(w.length - 1), Q = { '이가': '이가', '을를': '을를', '은는': '은는', '와과': '과와' }[p];
  if (!Q) return w; return w + (c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28 ? Q[0] : Q[1]);
}
function lg(sv) { return (sv && sv.lin && sv.lin.log) || []; }
function first(sv, f) { var l = lg(sv); for (var i = 0; i < l.length; i++) if (l[i] && f(l[i])) return l[i]; return null; }
function done(sv, n) { return !!(sv && sv.cleared && sv.cleared[n]); }
function isT(t) { return function (e) { return e.t === t; }; }
function PP(sv) { return (sv && sv.lin && sv.lin.P) || {}; }
function headP(sv, pid) {      // 그 사람이 맹주 자리에 앉았는가 (숨을 거둔 뒤에도)
  var P = PP(sv), p = P[pid], n = 0; while (p && p.into && P[p.into] && n++ < 5) p = P[p.into];
  return !!p && sv.hero != null && (p.c === sv.hero || p.seat === sv.hero);
}
function kidLive(sv) {      // 살아 있는 아이 가운데 가장 늦게 태어난 이 (지금 맹주는 아이가 아니다)
  var P = PP(sv), best = null;
  for (var k in P) { var p = P[k]; if (p && p.st === 'live' && p.pa && p.pa.length && !(p.c && p.c === sv.hero) && (!best || p.id > best.id)) best = p; }
  return best;
}
function backOne(sv) {      // 관에서 돌아와 지금 살아 있는 이 가운데 처음 사람
  var P = PP(sv), best = null;
  for (var k in P) { var p = P[k]; if (p && (p.rv || p.ret) && p.st === 'live' && (!best || p.id < best.id)) best = p; }
  return best;
}

function camp(id, title, when, test, make) {
  var c = { id: id, title: title, when: when, need: function (sv) { try { return !!(sv && test(sv)); } catch (x) { return false; } } };
  Object.defineProperty(c, 'lines', { enumerable: true, get: function () {
    var sv = DS.G && DS.G.save; try { return sv && test(sv) ? make(sv) : []; } catch (x) { return []; } } });
  return c;
}

var CAMP2 = [
    camp('cw1', '소보루 탑', {}, function (sv) { return !!first(sv, isT('wed')); }, function (sv) {
      var e = first(sv, isT('wed')), a = nm(sv, e.a), b = nm(sv, e.b);
      return [jo(a, '와과') + ' ' + b + '의 혼례. 잔칫상에 튀김소보루로 탑을 쌓았다.',
        '하객들이 줄을 섰다. 사진을 찍으려고 보니 빈 접시만 있었다.',
        C('mar', '악! 축의금은 기합이라는 것이다!', ''),
        H('사진은 접시와 찍겠습니다. 두 분, 웃으십시오.'),
        '둘은 접시를 하나씩 들고 웃었다. 제일 잘 나온 사진이 되었다.'];
    }),
    camp('cb1', '마을 깃대 맨 아랫줄', {}, function (sv) { return !!first(sv, isT('birth')); }, function (sv) {
      var k = nm(sv, first(sv, isT('birth')).a);
      return [jo(k, '이가') + ' 태어난 날, 맹주는 마을 깃대 맨 아랫줄에 그 이름을 새겼다.',
        H('깃발 드는 법부터 가르치겠습니다.'),
        W('옆집 할머니', '이도 안 났어. 젖부터 먹여.'),
        '아기가 하품을 했다. 막사가 통째로 숨을 죽였다.'];
    }),
    camp('ch1', '떨리는 손', {}, function (sv) { return !!first(sv, isT('heir')); }, function (sv) {
      var e = first(sv, isT('heir')), a = nm(sv, e.a), b = e.b ? nm(sv, e.b) : '';
      var out = [jo(a, '은는') + ' 처음으로 ' + (b ? b + '의 ' : '') + '깃발을 쥐었다. 손이 떨렸다.'];
      if (b) out.push({ w: '선대 ' + b, t: '떨리면 두 손으로 쥐어라. 나도 그랬다.' });
      out.push('전화가 울렸다. 「선대」 방에 이름이 하나 늘어 있었다.', '한 줄이 더 왔다. 「밥은 먹고 해라.」');
      return out;
    }),
    camp('ch3', '새 문패', {}, function (sv) { return !!first(sv, isT('house')); }, function (sv) {
      var e = first(sv, isT('house')), x = e.x || {}, hn = x.name || '새 문패';
      return ['맹주 자리가 다른 집으로 넘어갔다.', '막사 대문에 새 문패를 걸었다. ' + hn + '.',
        '깃발도, 전화도, 「선대」 방도 그대로 따라왔다.',
        '문패가 조금 비뚤었다. 지나가던 사람마다 한 번씩 고쳐서 더 비뚤어졌다.'];
    }),
    camp('cc1', '밥그릇 하나', {}, function (sv) { return !!first(sv, isT('death')); }, function (sv) {
      var a = nm(sv, first(sv, isT('death')).a);
      return ['저녁을 짓다가 밥그릇을 하나 더 꺼냈다.',
        H('아, 맞다. ' + jo(a, '은는') + ' 늘 내 옆에서 먹었지.'),
        C('sha', '맨날 네 반찬도 가져갔잖아.', ''),
        H('응. 그래서 오늘도 계란을 두 개나 부쳤네.'),
        '둘이 계란을 하나씩 나눠 먹었다.'];
    }),

    camp('e01', '밀린 드라마', { ended: true }, function (sv) { return done(sv, 32); }, function () {
      return ['김철수가 회관 방에 누웠다. 이천 년 치 밀린 드라마를 보기로 했다.',
        B('dawn', '저 둘은 왜 서로 말을 안 하냐.'),
        H('말하면 한 회 만에 끝납니다.'),
        B('dawn', '…우리랑 똑같네. 우리는 이천 년 걸렸다.'),
        C('mag', '아직 사백 회 남았어요. 어디까지 보셨는지 적어 둘게요.')];
    }),
    camp('e02', '인수인계서', { ended: true }, function (sv) { return done(sv, 32); }, function () {
      return ['저녁 무렵, 김철수가 꼬깃꼬깃한 종이를 내밀었다.',
        B('dawn', '{hero}, 탑에서 내내 생각한 거다. 다음 사람 주려고.'),
        B('dawn', '하나. 혼자 다 하지 말 것. 둘. 밥은 먹고 할 것.'),
        H('셋째 줄은 글씨가 번졌습니다.'),
        B('dawn', '…국 흘렸다.'),
        C('mag', '국 자국이 아니던데요. …안 적을게요.')];
    }),
    camp('e03', '목검', { eg: { g: 2, after: 15 } }, function (sv) { return done(sv, 32) && !!kidLive(sv); }, function (sv) {
      var k = nm(sv, kidLive(sv).id);
      return [jo(k, '이가') + ' 김철수 앞에서 목검을 쥐었다. 자세가 엉망이다.',
        B('dawn', '자세는 됐고. 무서우면 어떻게 하라고 했냐.'),
        { w: k, t: '옆을 봐요.' },
        B('dawn', '누가 있냐.'),
        { w: k, t: '할아버지요.' },
        B('dawn', '…그럼 됐다.')];
    }),
    camp('e04', '낯익은 글씨', { eg: { g: 2, after: 1 } }, function (sv) { return done(sv, 32) && !!first(sv, isT('death')); }, function (sv) {
      var a = nm(sv, first(sv, isT('death')).a);
      return ['회관 부엌 문에 낡은 종이가 붙어 있었다. 「계란은 한 사람에 하나씩.」',
        B('dawn', '이 글씨, 기억나냐?'),
        H('네. ' + jo(a, '이가') + ' 써 붙였어요. 제 것까지 먹고 나서요.'),
        B('dawn', '그럼 저 밑에 새로 쓴 건 누구냐?'),
        H('저요. 「당번은 두 개.」')];
    }),
    camp('e05', '말이 적은 둘', { eg: { g: 2, after: 0 } }, function (sv) { return done(sv, 32) && !!backOne(sv); }, function (sv) {
      var a = nm(sv, backOne(sv).id);
      return [jo(a, '이가') + ' 김철수 곁에 앉았다.',
        B('dawn', '강바람이 차지?'),
        { w: a, t: '…춥습니다. 그래도 국이 따뜻합니다.' },
        B('dawn', '짜지.'),
        { w: a, t: '네. 짭니다.' },
        '둘은 한 그릇씩 더 먹었다.'];
    }),
    camp('e06', '문 앞 당번표', { eg: { g: 3, after: 15 } }, function (sv) { return done(sv, 32); }, function () {
      return ['회관 벽의 당번표가 또 길어졌다. 이제 문지방까지 내려왔다.',
        C('pike', '오늘은 내 차례다. 앞에 비켜라.', '오늘은 내 차례다. …어제였나.'),
        B('dawn', '맨 아랫줄은 비워 둬라. 아직 안 태어난 놈 자리다.'),
        H('어르신 차례는 언제입니까.'),
        B('dawn', '…목요일. 도시락 싸 다오.')];
    }),
    camp('e07', '또 하기로 한 씨름', { ended: true }, function (sv) { return done(sv, 32); }, function () {
      return ['도깨비가 오늘도 골목 어귀까지 나와 있었다.',
        B('gatekeeper', '또 왔네. 어제 또 온다더니, 진짜 또 왔어.'),
        '맹주가 또 졌다. 도깨비가 또 이겼다.',
        A('mar', '악! 다음은 해병이라는 것이다! 다리가 하나니 걸려 넘어질 일도 반이라는 것이다!'),
        '도깨비는 담벼락에 금 대신 이긴 횟수를 적기 시작했다.'];
    }),
    camp('e08', '낮잠', { ended: true }, function (sv) { return done(sv, 32); }, function () {
      return ['꿈돌이, 꿈빛이, 꿈결이. 셋이 한 이불에서 낮잠을 잤다.',
        '꿈순이만 눈을 뜨고 하늘을 보았다.',
        W('꿈순이', '새 규칙 일 번. 한 시간씩. 십 분 남았습니다.'),
        W('꿈돌이', '…음냐. 하나, 둘, 셋… 빵…'),
        '한 시간이 지났다. 꿈순이는 깨우지 않았다. 수첩에 「십 분 남음」이라고 또 적었다.'];
    })
  ];





DS.STORY_BOSSGEN = {
    herald: {
      say: ['(그림자가 말한다. 「나 혼자 한다. 나 혼자 한다.」)', '(옛 맹주의 얼굴을 했다. 이마 띠를 거꾸로 맸다.)', '(낯익은 얼굴이 말한다. 「옆자리는 비었다. 아무도 앉지 마라.」)'],
      last: ['(「나 혼자…」까지 말하고 흩어진다.)', '(얼굴이 먼저 흩어지고, 벌린 두 팔이 남았다가 사라진다.)', '(「다음 사람」이라는 말에 흩어진다.)']
    },
    duskking: {
      say: ['이번에는 문을 조금 더 열어 두었습니다.', '또 오셨군요. 이번 맹주님은 처음 뵙겠습니다.', '다음 분. …아, 맹주님 차례셨군요.'],
      last: ['(투구가 벗겨진다. 속에는 아무도 없다.)', '(갑옷이 하나씩 떨어진다. 마지막에 남은 것은 바람이다.)', '(빈 갑옷이 꾸벅 인사한다. 「평화가 끝날 때 또 뵙겠습니다.」)']
    }
  };



DS.CAST_LAST = { inf: '앞자리… 비우지 마라', cav: '고개… 들어라', fly: '먼저 올라가서… 볼게', mar: '악… 기합이… 좋았다는 것이다', pike: '가는… 중이다',
  arc: '한 대면… 됐지?', cle: '다 살아서… 가요', mon: '불은… 꺼뜨리지 마십시오', mag: '다… 적어 뒀어요', sha: '단톡방에서… 보자' };




DS.MSN_TXT = {
  head: '선대의 훈수', hud: '훈수',
  rw: { gold: '해내면 +{g}골드', tk: '해내면 영웅 모집권 1장', done: '이번 대 보상은 이미 받았다' },
  res: { ok: '훈수 성공', no: '훈수 놓침', done: '보상은 이번 대에 받았다' },
  st: { on: '지키는 중', miss: '놓쳤다', ok: '해냈다', wait: '아직', left: '{v}초 남음', low: '지금 {v}%', kills: '맹주 {a} · 다른 이 {b}', each: '{a} / {b} 집' },
  c: {
    nofall:   { t: '이번 판은 가주들을 모두 지켜라.', s: '가주 모두 지키기', ok: '다 살아 왔네. 이제 좀 앉아라.', no: '다친 사람부터 보자. 뒤는 우리가 볼게.' },
    fast:     { t: '{n}초 안에 끝내라. 밥 식는다.', s: '{n}초 안에 이기기', ok: '{v}초. 밥 안 식었다.', no: '{v}초 걸렸다. 밥은 데워 먹어라.' },
    noitem:   { t: '약초도 기운초도 손대지 마라. 저절로 먹는 건 봐준다.', s: '소모품 직접 안 쓰기', ok: '진짜 맨손이네. 옛날 생각난다.', no: '약초 먹었지. 다 보인다. 나도 몰래 먹었다.' },
    bosshero: { t: '우두머리에게 마지막 한 방은 맹주가 날려라.', s: '우두머리 마무리는 맹주', ok: '찍었다. 아주 잘 나왔어.', no: '다른 사람이 먼저 쳤네.' },
    hp50:     { t: '가주들 체력을 절반 이상 남겨라. 끝나기 전엔 채워도 된다.', s: '가주 체력 50% 이상', ok: '다들 멀쩡하네. 회식 가도 되겠다.', no: '아픈 데부터 보자. 성당까지 같이 갈까?' },
    herohp:   { t: '맹주는 체력 70% 이상 지켜라. 얼굴 상한다.', s: '맹주 체력 70% 이상', ok: '얼굴 멀쩡하다. 사진 찍어도 되겠다.', no: '얼굴에 반창고 붙었네. 그것도 훈장이다.' },
    ult:      { t: '맹주 필살기 한 번은 써라. 구경 좀 하자.', s: '맹주 필살기 한 번', ok: '와. 방금 그거 녹화했냐.', no: '보여 줄 틈도 없었네. 다음엔 앞줄에서 볼게.' },
    herotop:  { t: '맹주가 제일 많이 잡아라. 체면이 있지.', s: '맹주가 처치 1등', ok: '맹주가 1등. 체면 섰다.', no: '1등은 딴 사람이네. 체면은 다음 판에.' },
    allkill:  { t: '가주마다 한 놈씩은 잡아라. 공평하게.', s: '가주마다 한 놈씩', ok: '다들 한 놈씩. 공평하네.', no: '뒤에서 살려 낸 사람도 한 놈 잡은 걸로 치자.' },
    nomerc:   { t: '가문원 하나도 잃지 마라. 다 누군가의 자식이다.', s: '가문원 모두 데려오기', ok: '다 데리고 왔네. 고맙다.', no: '…한 사람이 못 왔다. 이름은 우리가 받아 둘게.' },
    rest:     { t: '맹주는 동료들을 돕되, 마지막 한 방은 양보해라.', s: '맹주는 처치 없이', ok: '진짜 하나도 안 잡았네. 구경 잘했냐.', no: '한 명은 네가 잡았네. 손이 먼저 나갔지?' },
    clean:    { t: '맹주는 한 대도 맞지 마라. 피하는 것도 실력이다.', s: '맹주 한 대도 안 맞기', ok: '한 대도 안 맞았다고? …진짜네.', no: '맞았네. 아프지? 다들 맞으면서 큰다.' }
  },

  air: {
    head: '윤슬의 방송', who: '윤슬', sad: '오늘 방송은 여기까지 할게요. …다친 데는 없어요?', kept: '약속은 지키셨어요. 옆 사람 손도 좀 잡아 주세요.',
    c: {
      nofall:   { t: '알려 드립니다. 가주님들 모두 무사히 돌아오세요.', ok: '전원 무사. 다시 알려 드립니다. 전원 무사!', no: '다친 분부터 봐 주세요. 방송은 기다릴게요.' },
      fast:     { t: '{n}초 안에 끝내 주세요. 국 식어요.', ok: '{v}초! 국에서 아직 김 나요.', no: '{v}초요. 괜찮아요. 국은 데우면 돼요.' },
      noitem:   { t: '약초랑 기운초는 아껴 주세요. 저절로 먹는 건 괜찮고요.', ok: '하나도 안 드셨네요. 가방이 그대로예요.', no: '약초 드셨죠. 잘하셨어요. 아프면 먹는 거예요.' },
      bosshero: { t: '우두머리한테 마지막 한 방은 맹주님이요. 녹음할게요.', ok: '녹음했어요. 소리가 아주 좋아요.', no: '다른 분 소리가 들어갔네요. 이것도 좋아요.' },
      hp50:     { t: '가주님들, 끝날 때 체력을 절반은 남겨 주세요.', ok: '다들 멀쩡하시네요. 다행이다.', no: '좀 쉬었다 가세요. 급해도요.' },
      herohp:   { t: '맹주님은 체력 70% 이상 지켜 주세요. 제발요.', ok: '멀쩡하시네요. 이제 숨 쉴게요.', no: '제가 다 아파요. 다음엔 피하세요.' },
      ult:      { t: '맹주님 필살기 한 번 보여 주세요. 방송이 심심해서요.', ok: '와. 방금 그거 또 해 주세요.', no: '벌써 끝났어요? 다음엔 꼭 보여 주세요.' },
      herotop:  { t: '오늘은 맹주님이 제일 많이 잡아 주세요.', ok: '맹주님이 일등입니다. 박수!', no: '일등은 다른 분이네요. 그분께 박수!' },
      allkill:  { t: '가주님마다 한 놈씩 부탁드려요. 번갈아서요.', ok: '한 분도 안 빠지셨네요.', no: '뒤에서 돌봐 주신 분도 한몫하셨어요.' },
      nomerc:   { t: '가문원을 다 데리고 와 주세요. 기다리는 집이 있어요.', ok: '다 오셨네요. 집집마다 알려 드릴게요.', no: '…한 분이 못 오셨네요. 이름 불러 드릴게요.' },
      rest:     { t: '맹주님은 오늘 하나도 잡지 마세요. 손 좀 쉬게요.', ok: '진짜 참으셨네요. 손 괜찮아요?', no: '그럴 줄 알았어요. 못 참으시더라.' },
      clean:    { t: '맹주님은 한 대도 맞지 마세요. 저 놀라요.', ok: '한 대도 안 맞으셨네요. 저도 안 놀랐고요.', no: '맞으셨죠. 저 다 들었어요.' }
    }
  }
};






DS.CHOICE_TXT = {
    3: {
      who: '엑스포공원',
      q: '하늘이 수상하다. 그래도 억쇠가 아직 답을 기다린다. 「지는 이제 뭘 하쥬?」',
      qg: '저쪽 억쇠도 산을 내려놓고 묻는다. 「지는 이제 뭘 하쥬?」',
      a: {
        l: '「여기서 문을 지켜 주세요.」', tag: '문을 지킴',
        after: [
          '억쇠가 전민동 어귀에 엉덩이를 붙였다. 앉았는데도 회관보다 컸다.',
          B('bargan', '아이구. 앉는 게 이렇게 좋은 거였슈?'),
          '밤마다 어귀에 큰 등이 켜졌다. 길 잃은 영웅 하나가 그 불을 보고 왔다.'
        ],
        eg: '전민동 어귀의 큰 등은 아직 켜져 있다. 이제는 억쇠네 막내가 켠다.'
      },
      b: {
        l: '「같이 가시죠.」', tag: '같이 걸음',
        after: [
          '억쇠가 산을 지던 지게에 우리 짐을 졌다. 한참 뒤를 돌아보았다.',
          B('bargan', '…진 거 맞쥬? 너무 가벼워서 흘린 줄 알았슈.'),
          '지게 바닥에 뜨끈한 갑옷이 한 벌 있었다. 발 시릴 때 덮던 것이란다.'
        ],
        eg: '억쇠의 지게가 회관 벽에 기대 있다. 아이들이 거기서 미끄럼을 탄다.'
      }
    },
    13: {
      who: '미호동 모래톱',
      q: '구멍으로 내려가기 직전, 마루가 소매를 잡았다. 「내일 밤은 누가 서느냐?」',
      qg: '저쪽 마루도 내내 못 잤다. 소매를 잡고 묻는다. 「내일 밤은 누가 서느냐?」',
      a: {
        l: '「이 나라 사람들이 돌아가며 섭니다.」', tag: '돌아가며 섬',
        after: [
          '문지기, 신하, 요리사가 손을 들었다. 요리사가 제일 높이 들었다.',
          B('king', '국자를 들고 서겠다고? …짐보다 든든하구나.'),
          '국자 든 불침번이 섰다는 소문에, 모래 너머에서 영웅이 하나 더 왔다.'
        ],
        eg: '마루네 나라의 밤 당번은 아직도 돈다. 국자는 대대로 물려받는다.'
      },
      b: {
        l: '「저희가 하룻밤씩 들르겠습니다.」', tag: '하룻밤씩 들름',
        after: [
          '맹주가 왕릉 벽에 차례를 적었다. 맨 윗줄에 제 이름을 크게 썼다.',
          B('king', '베개를 하나 더 놓으마. …들른다는 말, 참말이지?'),
          '마루가 금 주머니를 쥐여 주었다. 밤참값이라고 했다. 벌써 졸고 있었다.'
        ],
        eg: '하룻밤씩 들르기로 한 약속은 아직 지킨다. 이번 달은 우리 차례다.'
      }
    },
    24: {
      who: '으능정이 하늘길',
      q: '보리가 빵을 쥔 채 대답을 기다린다. 뭐라고 말할까?',
      qg: '저쪽 세계의 보리도 빈손으로 돌아왔다. 뭐라고 말할까?',
      a: {
        l: '「같이 갑시다. 다 괜찮습니다.」', tag: '바로 받아 줌', sub: '더 묻지 않는다',
        after: [
          '보리가 울었다. 울면서 빵을 한 입 먹었다. 바삭 소리가 크게 났다.',
          W('보리', '저 또 그러면 어떡해요?'),
          H('그럼 또 받겠습니다.'),
          '맏형이 무기를 하나 던져 주었다. 배가 나무숲으로 들어서자 소리가 뚝 끊겼다.'
        ],
        eg: '회관 문 앞 의자에는 늘 빵이 반쪽 놓여 있다. 늦게 온 사람 것이다.'
      },
      b: {
        l: '「아직 안 괜찮습니다. 그래도 같이 갑시다.」', tag: '화났다고 말함', sub: '화가 났다고 말해 준다',
        after: [
          '보리가 고개를 들었다. 그제야 조금 웃었다.',
          W('보리', '네. 그게 더 편해요.'),
          '보리가 빵을 한 입 먹었다. 바삭. 배 위의 모두가 참던 숨을 쉬었다.',
          '하늘길에서 영웅 하나가 따라 탔다. 배가 나무숲으로 들어서자 소리가 뚝 끊겼다.'
        ],
        eg: '회관 벽에 누가 적어 두었다. 「화나면 화났다고 하기. 밥은 같이 먹기.」'
      }
    },
    got: '받았다: {r}', egHead: '지난 갈림길들'
  };






DS.BANTER_TXT = {
  at: [0.7, 0.3],
  boss: {
    grok: [['내 손이 왜 이래유!', '제가 잡고 있습니다!'], ['방앗간 떨어져유!', '안 떨어집니다!']],
    shewolf: [['(불을 더 세게 문다)', '안 뺏습니다!'], ['(이빨에서 연기)', '안 가져갑니다!']],
    bargan: [['비켜유, 밟혀유!', '안 비킵니다!'], ['발이 식어유!', '내려놓으세요!']],
    heron: [['다음 분!', '끝이 끊겼습니다!'], ['다들 고맙댔어!', '뒤를 보십시오!']],
    tormak: [['뭐? 안 들려!', '도우러 왔습니다!'], ['저리 가라고!', '같이 당깁니다!']],
    pippin: [['이 열쇠도 아니네!', '등을 보세요!'], ['뒤에 뭐가 있다고!', '문이 있습니다!']],
    twinsnake: [['안 왔다!', '…저도 압니다.'], ['그래도 온다!', '그럼 됐습니다.']],
    volko: [['돛 올리시오! 예!', '대답은 저희가!'], ['자리 없소!', '노라도 젓죠!']],
    warden: [['다 밀어낸다!', '파도가 아닙니다!'], ['섬이… 무겁다.', '저도 받칩니다!']],
    nuri: [['듣는 사람 없어.', '저희가 듣습니다!'], ['나만 떨어졌어!', '이제 올라오세요!']],
    shara: [['손대지 마라!', '받으려는 겁니다!'], ['아직 만 명이다!', '나눠서 업죠!']],
    tombbeast: [['으읍! 으으읍!', '말씀은 이따가요!'], ['으브브븝!', '손으로 막겠습니다!']],
    king: [['짐이 졸았느냐?', '아닙니다, 아직!'], ['잠이 적이다!', '밤은 저희가 섭니다!']],
    mire: [['자리 있다니까요!', '안 앉겠습니다!'], ['…누구였더라.', '같이 찾읍시다!']],
    orbel: [['하나, 둘…', '세지 마십시오!'], ['보면 슬퍼져!', '그래도 봅니다!']],
    hagen: [['어스름은 못 나간다!', '저희는 멀쩡합니다!'], ['시위가 안 놓인다!', '저희가 끊겠습니다!']],
    gatekeeper: [['한 판 더!', '아직 첫 판입니다!'], ['다들 그냥 가더라!', '내일도 옵니다!']],
    basil: [['일 분만요!', '벌써 여섯 해입니다!'], ['빈자리가 보여요!', '다음 차가 있습니다!']],
    belmar: [['다들 피곤하시죠.', '아직 갈 데가 있습니다!'], ['종만 치면 끝나요.', '안 끝냅니다!']],
    ilva: [['더 주무세요.', '일어나야 합니다!'], ['깨면 아파요…', '같이 아프겠습니다!']],
    kardan: [['불씨 치워!', '문을 내겠습니다!'], ['손이 미끄러져!', '놓으셔도 됩니다!']],
    swarm: [['(날개가 천둥 같다)', '모두 엎드리세요!'], ['(등잔이 가물거린다)', '불은 안 뺏습니다!']],
    roen: [['난 못 서!', '하나만 주세요!'], ['꺼지면 끝이야!', '제가 잘 받습니다!']],
    morga: [['(손가락을 댄다)', '(고개를 끄덕인다)'], ['(가방이 부푼다)', '(두 손을 든다)']],
    bonewyrm: [['또 떨어지냐!', '사람입니다!'], ['다 깨진다!', '안 떨어지겠습니다!']],
    apostle: [['편해집니다.', '편하지 않습니다!'], ['이름도 태웠습니다.', '누가 적어 뒀답니다!']],
    glacia: [['녹으면 안 돼!', '받칠 사람 많습니다!'], ['나 혼자 됐어!', '춥지 않으십니까!']],
    ignar: [['웃기지 마라!', '노력해 보겠습니다!'], ['볼이 터진다!', '조금만 참으세요!']],
    sluice: [['한 방울도 안 된다!', '조금은 됩니다!'], ['다 막아야 한다!', '문짝이 어긋났습니다!']],
    chime: [['내려놓으십시오.', '아직입니다!'], ['애쓰셨습니다.', '부를 사람이 많습니다!']],
    herald: [['놓치면 떨어져!', '저희가 받았습니다!'], ['팔이… 안 내려가.', '저희가 받치겠습니다!']],
    duskking: [['하나는 늘 안 온다.', '뛰어오는 중입니다!'], ['해는 안 뜬다.', '그럼 뜰 때까지 섭니다!']]
  },
  wave: { 17: { 2: '둘째입니다. 바꿔 서세요!', 3: '셋째입니다. 옆을 보세요!' } }
};




DS.FINAL_TXT = {
  eye: '고비 {n}',
  of: '여섯 고비 가운데',
  ph: {
    1: { k: 'A', t: '묶인 김철수', sub: '빈손인데도 두 팔을 못 내린다',
      l: [['herald', '비켜. 놓치면 다 떨어져.'], ['hero', '저희가 받습니다. 이제 내려놓으셔도 됩니다.']],
      come: [['억쇠', '하늘 한쪽이 종이처럼 뜯겼다. 거인의 손이었다.', '엄니! 밀지 말고 뜯으셔유!', 'bargan'], ['맏형', '등불 열두 개가 줄지어 뛰어 들어왔다.', '동생들아, 앞을 봐! 다 왔어!', 'roen']],
      rope: [['억쇠', '받았슈. 산보다 가볍네유.', 'bargan'], ['맏형', '이건 안 떨어뜨려. 열둘이 잡았거든.', 'roen']],
      bark: [['만석', '쿵덕. 쿵덕. 박자 맞춰유!'], ['윤슬', '방송입니다! 두 분 더 오셨어요!'], ['herald', '…누가 줄을 가져갔나.']],
      end: [['', '어스름 한 겹이 벗겨졌다. 한쪽 팔이 조금 내려왔다.'], ['herald', '안 떨어지는군. …정말로 안 떨어져.']],
      pick: { 3: { a: ['억쇠', '전민동 등은 켜 두고 왔슈!'], b: ['억쇠', '이번에도 같이 가유!'] } } },
    2: { k: 'B', t: '문이 열린다', sub: '문 안에서 하얀 눈 수백 개가 떠졌다',
      l: [['radio', '더러운 닌겐들…', '어스름'], ['hero', '대열 정비!'], ['', '우리 차례다! 뒷줄이 달려 나왔다.']],
      come: [['까치', '똑. 문 하나가 열리자, 문 만 개가 벌컥 열렸다.', '우리 집 문이 제일 먼저 열렸다!', 'pippin'], ['짱규창', '까치네 문에서 짱규창이 손바닥을 떼며 나왔다.', '방금, 부르셨지요.', 'mon'], ['마루', '베개를 든 병사들이 줄을 맞춰 달려 나왔다.', '짐의 병사들이다. 푹 자고 왔느니라!', 'king'], ['여왕전갈', '여왕전갈이 등에 사람을 가득 태우고 왔다.', '이번에는 제 발로 싸우겠단다.', 'shara']],
      rope: [['까치', '이 줄은 안 훔친다. 들고만 있는다!', 'pippin'], ['마루', '졸리면 말하마. 다음은 요리사니라.', 'king'], ['여왕전갈', '만 명도 날랐다. 이것쯤이야.', 'shara']],
      bark: [['신랑', '저 아직 뛰는데요! 이제 누구 쫓아요?'], ['하얀 말기사', '표값! 돌려드리러! 왔습니다!'], ['이밍규', '적는 중이에요. 온 사람이 너무 많아요!'], ['억쇠', '밀리면 지한테 기대유!'], ['어스름', '모조리 삼켜 주마!'], ['매점 아저씨', '앞줄! 지치면 말해! 바꿔 서게!']],
      swap: ['바꿔!', '우리 차례다!', '비켜라!'],
      end: [['', '어스름이 문턱에서 멈칫했다. 줄이 더 길어져 있었다.']],
      pick: { 13: { a: ['마루', '요리사도 왔느니라. 국자를 들고.'], b: ['마루', '하룻밤씩 서 준 이다. 짐도 서마.'] } } },
    C: { k: 'C', t: '열 깃발', sub: '큰 어스름들이 줄을 밟고 들어온다',
      l: [['radio', '큰 놈들이 나온다. 한 놈도 못 지나간다!', '썽기원'], ['radio', '악! 바다! 앞으로 가라는 것이다!', '쥬신형']],
      come: [['쥬신형', '바다가 통째로 쏟아졌다. 돌장승 천 개가 타고 왔다.', '악! 점호는 이따가! 먼저 민다는 것이다!', 'mar'], ['썽기원', '산 하나가 뛰어왔다. 그 위에 썽기원이 서 있었다.', '말이 없으면 산을 탄다. 그게 어때서.', 'cav'], ['김썬규', '꽃무늬 이불 날개가 하늘을 다 덮었다.', '느낌이 왔어. 오늘은 안 떨어져!', 'fly']],
      rope: [['돌장승', '밀어내지 않는다. 같이 든다.', 'warden'], ['우렁', '힘들면 말할게. 그때 받아 줘.', 'tormak']],
      bark: [['이앙기', '끝이 보인다. 그래서 쏜다.'], ['우렁', '닭은 아직이래. 덜 깜깜하대.'], ['뒷줄', '무서우면 옆 사람을 봐라!'], ['hero', '봤습니다!'], ['황대웅', '다치면 손 들어요! 안 들면 때려요!']],
      now: { btn: '지금!', w: '김썬규', t: '지금이야! 남은 걸 다 쏟아!' },
      end: [['', '깃발 일곱이 꽂혔다. 세 자리가 비어 있었다.']] },
    3: { k: 'D', t: '어스름의 왕', sub: '바꿔 줄 사람이 안 온 사람',
      l: [['king', '물러나라. 다친다.'], ['hero', '그 말로는 아무도 못 지켰습니다.']],
      come: [['이앙기', '화살이 왕의 투구를 스쳐, 용의 콧구멍에 꽂혔다. 에취!', '일부러 비켜 쐈다. 한 대면 된다니까.', 'arc'], ['킹태곤', '왕이 돌아섰다. 킹태곤이 서 있었다.', '놀랐지?', 'sha']],
      bark: [['용 아궁이', '코가 뻥 뚫렸네. 한 번 더 해 봐라!'], ['킹태곤', '그림자는 내가 묶을게. 취미야.'], ['짱규창', '왕의 발소리가 흔들립니다.'], ['윤슬', '앞줄, 물 드세요! 뒷줄, 나오세요!']],
      swap: ['바꿔 선다!', '내가 바꿔 줄게!', '물 마시고 와!'],
      end: [['king', '몇이 오든, 밤은 하나다.']] },
    4: { k: 'E', t: '밤이 내린다', sub: '왕이 별을 모두 삼켰다',
      l: [['king', '이제 옆이 안 보이지.'], ['hero', '안 보여도 압니다.']],
      come: [['학날개 아씨', '캄캄한 속에서 등불 하나가 왔다. 어미늑대였다.', '이번에는 제가 깨우러 왔어요.', 'shewolf']],
      rope: [['학날개 아씨', '줄은 늑대가 물었어요. 안 놓을 거예요.', 'shewolf']],
      bark: [['만석', '여기유!'], ['마루', '여기니라.'], ['막내', '형, 나 여기!'], ['달못 아씨', '여기. 나 여기 있어.'], ['새끼 늑대', '아우!']],
      sweep: { king: '사라져라.', nar: '빛이 줄을 훑었다. 앞줄이 모두 넘어졌다.' },

      third: { btn: '대열 정비!', hush: '아무 소리도 나지 않았다.', first: ['옆집 아이', '…여기요.'], more: ['여기요!', '여기도요!', '여기 있슈!', '여기 있느니라!', '악! 여기라는 것이다!'],
        film: [
          { t: '맨 뒤에 먼저 간 이들도 와서 섰다. {dead}. 손을 한 번 들었다.' },
          { t: '줄 어디선가 누가 손을 흔들었다. 「여기요! 여기도요!」', rollCall: true },
          { t: '열 세계가 한 줄이었다. 왼쪽도 오른쪽도 끝이 안 보였다.', pic: 'oneLine' }
        ],
        cle: '뒤가… 꽉 찼어요. 뒤에 다 있어요!', king: '…왜 안 사라지나.', hero: '옆에서 잡았습니다.' },
      end: [['', '꺼졌던 별이 도로 켜졌다. 하나도 안 빠졌다.']] },
    5: { k: 'F', t: '빈자리 하나', sub: '점호를 하는데 하나가 모자란다',
      l: [['radio', '악! 일곱! 여덟! 아홉! …하나가 빈다는 것이다.', '쥬신형'], ['king', '하나는 늘 안 온다.']],
      before: [['맹주', '무겁습니다.']],
      come: [['보리', '마지막 줄을 보리가 받았다. 깃대를 받던 그 손이었다.', '알아요. 저번에 들어 봤어요.', 'bori'], ['킹기태', '킹기태가 없는 팔 쪽을 비워 두고 서 있었다.', '여기다. 네 자리.', 'inf']],
      free: '줄을 다 넘긴 맹주가 손을 보았다. 떨어지고 나서 처음으로, 빈손이었다.',
      rush: '왕이 뛰었다. 처음으로 뛰었다. 빈자리로 곧장 왔다.',
      hold: [['킹기태', '아직 비어 있다. 잘했다.'], ['hero', '이 자리는 못 내줍니다.']],
      miss: [['', '빈자리가 뚫렸다. 줄 든 사람들이 넘어졌다.'], ['king', '거봐라. 비면 무너진다.']],
      bark: [['킹기태', '해 뜰 때까지는 선다. 너도.'], ['hero', '이 자리는 비워 둡니다. 올 겁니다!'], ['윤슬', '앗민 님! 어디세요! 대답해 주세요!'], ['이앙기', '걔 원래 늦어. 오긴 와.']],

      last: [['앗민', '기적이 울었다. 기차가 허공을 찢고 왕을 들이받았다.', '…가는 중이었다.', 'pike'], ['대장장이', '대장장이가 뛰어내려 보리의 줄을 같이 잡았다.', '그 줄, 우리 역 거야! 같이 잡아!', 'kardan']],
      end: [['쥬신형', '악! 열! 다 왔다는 것이다!'], ['king', '…왔군.']],
      pick: { 24: { a: ['보리', '저 안 도망갔죠? 봤죠?'], b: ['보리', '이제 괜찮아요? 진짜죠?'] } } },
    6: { k: 'G', t: '다음은 내가 선다', sub: '왕의 밤이 깊을 대로 깊었다',
      l: [['dawn', '팔은 아직 안 내려온다. 등을 대라. 뒤는 내가 본다.'], ['king', '해는 안 뜬다. 내가 제일 오래 봤다.'], ['hero', '뜹니다. 조금 늦을 뿐입니다.']],

      seven: [['다', '마루', 'king'], ['음', '까치', 'pippin'], ['은', '여왕전갈', 'shara'], ['내', '우렁', 'tormak'], ['가', '돌장승', 'warden'], ['선', '학날개 아씨', 'ilva'], ['다', '보리', 'bori']],
      sevenBefore: '왕이 등 뒤의 문을 닫으려 했다. 일곱 사람이 줄을 고쳐 잡았다.',
      sevenHint: '누를 때마다 한 사람씩 외치며 문을 당겨요',
      sevenWait: '일곱 사람이 줄을 잡고 기다려요. 단추를 눌러요',
      sevenAfter: '문이 활짝 열렸다. 틈으로 새벽빛이 들었다.',
      sevenOut: [
        '왕이 등 뒤의 문을 닫으려 했다. 일곱 사람이 줄을 걸고, 한 글자씩 외치며 당겼다.',
        { t: '다. 음. 은. 내. 가. 선. 다.', tap7: 1 },
        '문이 활짝 열렸다. 틈으로 새벽빛이 들었다.'
      ],
      bark: [['만석', '당겨유! 쿵덕! 당겨유!'], ['꿈순이', '문이 한 뼘 열렸습니다. 규칙에 없습니다. 좋습니다.'], ['우렁', '이제 거의래. 거의 깜깜하대!'], ['앗민', '이번에는 밖에서 연다.']],
      end: [['', '문틈으로 붉은 빛이 한 줄 들어왔다.']] }
  },
  who: { herald: '김철수', dawn: '김철수', king: '어스름의 왕' },


  hands: {
    grok: { n: '만석', call: '여기유! 칼 와유!', catch: '받았슈! 지가 받았슈!', free: ['받았슈. 줄은 안 놨슈!', '또 받았슈. 괜찮어유.', '쿵덕. 셋이든 넷이든 받아유.'] },
    bargan: { n: '억쇠', call: '지 쪽이유! 막아 줘유!', catch: '줄은 놔도 사람은 안 놔유!' },
    roen: { n: '맏형', call: '이쪽! 등불 꺼진다!', catch: '떨어지는 거, 내가 받을게!' },
    king: { n: '마루', call: '짐을 좀 거들라!', catch: '짐이 받았느니라. 이제 자거라.' },
    pippin: { n: '까치', call: '여기 도둑이야! 줄 도둑!', catch: '이 사람은 내가 업어 간다!' },
    shara: { n: '여왕전갈', call: '이쪽이 물린다!', catch: '한 명 더 나른다. 꽉 잡아라.' },
    tormak: { n: '우렁', call: '힘들어! 지금 말한 거야!', catch: '놓는 건 줄이야. 너는 안 놔.' },
    warden: { n: '돌장승', call: '금이 간다. 옆을 봐 다오.', catch: '밀어내지 않는다. 안는다.' },
    shewolf: { n: '학날개 아씨', call: '늑대가 울어요! 이쪽이요!', catch: '한숨만 자요. 아침에 깨워 줄게요.' },
    bori: { n: '보리', call: '도와줘요! 저 무거워요!', catch: '이번에는 제가 받았어요!' }
  },


  gate: {
    first: '첫 도전에서는 아무도 떠나지 않는다. 쓰러지면 만석이 받아 준다.',
    next: '쓰러지면 줄 든 사람이 받아 준다. 받아 줄 사람이 없으면 정말로 떠난다.',
    solo: '혼자 나가도 세 번 선다. 쓰러지면 줄 든 사람이 두 번까지 일으켜 준다.',      // 한 사람만 나갈 때 한 줄 더 (한 몸에 셋이 서 있으니 세 번 선다)
    pow: '우리가 센 만큼 왕도 밤을 더 꺼낸다.'
  },
  caught: { toast: '{a} · 이 싸움에서는 쉰다. {who}의 줄이 비었다', free: '{a} · 이 싸움에서는 쉰다. 만석이 받아 주었다', hero: '조금만… 쉬겠습니다. 부탁합니다.',

    rise: '{a} · {who}의 손을 잡고 일어섰다. 아직 한 번 더 설 수 있다', rise0: '{a} · {who}의 손을 잡고 일어섰다. 이번이 마지막이다' },
  left: { one: '받아 줄 사람이 하나 남았다', none: '이제 받아 줄 사람이 없다. 쓰러지면 떠난다' },

  gone: { l: [['', '받아 줄 손이 없었다.'], ['', '{a}. 여기까지 같이 왔다.']], mag: ['이밍규', '이름, 적었어요. 제일 크게요.'], inf: ['킹기태', '그 자리는 비워 둔다.'],
    lose: '깃발은 우리가 들고 왔다. 이름은 마을 깃대에 새긴다.' },


  lose: {
    head: '잠깐 바꿔 선다',
    A: ['만석', '숨 좀 돌리고 와유. 이 줄은 지가 들고 있을게유.'],
    B: ['마루', '지치면 자거라. 짐이 깨어 있으마.'],
    C: ['쥬신형', '악! 후퇴가 아니라 바꿔 서는 것이라는 것이다!'],
    D: ['킹태곤', '죽은 척은 내가 할게. 너는 쉬고 와.'],
    E: ['윤슬', '안 보여도 저 여기 있어요. 천천히 일어나요.'],
    F: ['앗민', '너도 다시 오는 중이다. 늦어도 된다.'],
    G: ['김철수', '…천천히 와라. 이번에는 혼자가 아니다.'],
    fallen: '쓰러진 이의 자리는 비워 두었다. 그 양옆이 더 가까이 섰다.',
    why: { fin_judge: '붉은 줄이 깔리면 위나 아래로 한 칸 비킨다', fin_rain: '붉은 칸이 뜨면 그 칸에서만 나오면 된다', b_cross: '십자가 뜨면 비스듬히 비킨다', fin_breath: '왕이 숨을 들이쉬면 옆으로 돈다', e_smash: '왕이 팔을 들면 한 걸음 물러난다',
      fin_hand: '발밑이 붉어지면 바로 옮긴다', fin_arc: '칼을 크게 돌리면 두 칸 물러난다', fin_dash: '빈자리 앞에는 둘이 선다. 혼자 막으면 혼자 다 맞는다', fin_dash_solo: '돌진 앞에는 체력을 채워 둔다. 줄 든 사람이 있으면 절반만 아프다', fin_end: '초를 셀 때 약초를 아끼지 않는다. 줄이 많을수록 덜 아프다' }
  },
  help: '지난번에 온 사람들이 이번에는 먼저 와서 거든다',

  again: {
    1: [['', '쿵덕. 만석은 아직 줄을 쥐고 있었다.'], ['', '지난번에 온 사람들이 이번에는 먼저 문 앞에 와 있었다.'], ['만석', '오셨슈? 하나도 안 늦었슈.'], ['king', '또 왔나.'], ['hero', '네. 내일도 올 겁니다.']],
    2: [['', '쿵덕. 뒤에 선 사람들이 자리를 터 주었다.'], ['king', '몇 번째냐.'], ['hero', '세는 건 셋까지만 합니다. 그럼 켜지더군요.']],
    4: [['', '쿵덕. 누가 국을 데워 놓고 기다리고 있었다.'], ['king', '…지치지도 않나.'], ['hero', '지칩니다. 그래서 바꿔 섭니다.']]
  },


  asc: {
    allA: ['king', '셋씩이나 겹쳐 왔나. 그래도 밤이 더 길다.'],
    D: [['king', '너는… 한 몸에 셋이 서 있군.'], ['asc', '네. 그래서 덜 무겁습니다.'], ['king', '나는 하나로 열 몫을 했다.'], ['이밍규', '제 책에 없는 사람이에요. 지금 적을게요!']],
    E: ['asc', '어두워도 됩니다. 우리는 셋이 다 옆입니다.'],
    F: ['쥬신형', '악! 그 몸은 셋으로 센다는 것이다!'],
    G: ['dawn', '셋이 하나로 섰구나. 나는 하나로 열을 서려고 했다.'],
    deep: [['king', '그럼 남은 밤을 다 꺼내겠다.'], ['', '왕이 품에 감춰 둔 밤까지 다 풀었다.']],
    noAsc: ['dawn', '하나로 안 합쳐도 된다. 나란히 서면 된다.']
  },

  hint: { 1: '붉은 칸에서 비키며, 김철수에게서 어스름을 떼어 내자', 2: '벽의 세 틈에서 막아라. 새어 나간 놈이 줄을 문다', C: '큰 어스름부터 막아라. 뒤에는 줄 든 사람들이 있다', 3: '붉은 줄은 비키고, 금빛 칸에는 들어가 막아라', 4: '검은 땅을 피해라. 왕이 설 자리에는 흰 표식이 먼저 뜬다', 5: '왕이 빈자리로 뛴다. 여럿이면 둘이, 혼자면 혼자라도 막아라', 6: '마지막 어스름을 버텨라. 줄이 많을수록 방패가 두껍다' },
  quest: '고비 {n}: {t}',
  idle: '줄을 지켜라',
  gold: '금빛 칸에 서서 막아라',
  swapHint: '단추를 누르면 뒷줄이 앞으로 나와요',
  swapWait: '앞줄이 지쳤어요. 단추를 눌러요',
  armor: '갑옷',
  late: '날이 밝아 온다. 왕이 약해진다',
  count: '마지막 어스름',
  countSub: '{n}초 뒤에 문 앞을 모두 덮는다',
  ward: '내 뒤가 아니라 옆에 서!',
  blast: '버텼다. 지금이다!',
  tp: '…여기도 누가 있군.',
  dawnDown: '조금 먼저 쉰다. 자리 좀 봐 줘.',
  dawnBreak: '하늘 끝이 붉다',
  dawnSub: '왕이 한쪽 무릎을 꿇었다',
  rest: '숨 돌림'
};
DS.FINAL_TXT.gen = {
    who: { herald: '김철수의 그림자', dawn: '김철수의 메아리' },
    ph: {
      1: { sub: '빈 갑옷이 김철수의 얼굴을 빌려 썼다', l: [['herald', '나 혼자 한다. 다들 물러나라.'], ['hero', '흉내가 틀렸습니다. 그분은 요즘 그런 말 안 합니다.']],
        bark: [['만석', '쿵덕. 오늘은 지가 첫 당번이유!'], ['윤슬', '방송입니다! 두 분 더 오셨어요!'], ['herald', '…왜 혼자가 아닌가.']],
        end: [['', '빌려 쓴 얼굴에 금이 갔다.'], ['herald', '흉내로는… 안 되는군.']] },
      2: { sub: '그림자가 무릎을 꿇고, 한 뼘 열린 문이 더 벌어진다', l: [['', '양옆에서 어스름이 쏟아진다.'], ['hero', '대열 정비!'], ['', '뒷줄이 대답한다. 「여기 있다!」']] },
      C: { sub: '당번표의 첫 장이 다 나왔다', l: [['', '깃발이 열보다 많았다. 새 이름도 있었다.'], ['hero', '오늘 당번, 여기 있습니다!']], end: [['', '깃발이 다 꽂혔다. 바람이 한쪽으로 불었다.']] },
      3: { sub: '사람이 나간 빈 갑옷이 제 발로 걸어 나온다', l: [['king', '이번에는 몇 분이십니까?'], ['hero', '세다가 그만뒀습니다. 많아서요.']], end: [['king', '몇 분이 오시든, 밤은 하나입니다.']] },
      4: { sub: '빈 갑옷이 별을 모두 가렸다', l: [['king', '이제 옆이 안 보이시지요.'], ['hero', '안 보여도 압니다. 늘 그 자리에 있거든요.'], ['', '어둠 속에서 하나씩. 「여기요.」 「여기요.」']],
        sweep: { king: '사라져 주십시오.', nar: '빛이 줄을 훑었다. 앞줄이 모두 넘어졌다.' },
        third: { btn: '대열 정비!', hush: '아무 소리도 나지 않았다.', first: ['옆집 아이', '…여기요.'], more: ['여기요!', '여기도요!', '여기 있슈!', '여기 있느니라!', '악! 여기라는 것이다!'],
          film: [
            { t: '맨 뒤에 먼저 간 이들도 와서 섰다. {dead}. 손을 한 번 들었다.' },
            { t: '줄 어디선가 누가 손을 흔들었다. 「여기요! 여기도요!」', rollCall: true },
            { t: '열 세계가 한 줄이었다. 왼쪽도 오른쪽도 끝이 안 보였다.', pic: 'oneLine' }
          ],
          cle: '뒤가… 꽉 찼어요. 이번에도 다 있어요!', king: '…왜 안 사라지십니까.', hero: '옆에서 잡았습니다.' } },
      5: { sub: '당번표에 빈칸이 하나 있다', l: [['king', '빈칸이 하나 있군요. 제가 서도 되겠습니까.'], ['hero', '거기는 아직 안 태어난 사람 자리입니다.']],
        before: [], come: [['보리', '마지막 줄을 보리가 받았다.', '제 차례예요. 표에 적혀 있어요.', 'bori']], free: '맹주의 손이 비었다. 이제는 익숙한 일이었다.',
        rush: '빈 갑옷이 뛰었다. 빈칸으로 곧장 왔다.', miss: [['', '빈칸이 뚫렸다. 줄 든 사람들이 넘어졌다.'], ['king', '비면 무너집니다. 늘 그랬습니다.']],
        bark: [['킹기태', '해 뜰 때까지는 선다. 너도.'], ['윤슬', '앗민 님! 오늘 당번이세요!'], ['이앙기', '걔 오늘은 안 늦는대. 늦겠지.']],
        last: [['앗민', '기적이 울었다. 기차가 갑옷을 들이받았다.', '…오늘은 안 늦었다.', 'pike']], end: [['쥬신형', '악! 이상 무! 표대로 다 왔다는 것이다!'], ['king', '…또 오셨군요.']], pick: {} },
      6: { sub: '저쪽 산에서 저쪽 닭이 운다', l: [['dawn', '옆에 누가 있냐.'], ['hero', '많습니다.'], ['king', '…자리가 없군요. 다음에 오겠습니다.']],
        sevenBefore: '빈 갑옷이 문을 닫으려 했다. 일곱 사람이 줄을 고쳐 잡았다.' }
    },
    again: {
      1: [['', '문이 아직 한 뼘 열려 있었다. 줄도 그대로였다.'], ['만석', '숨 돌렸슈? 지는 아직 거뜬해유.'], ['king', '또 오셨습니까.'], ['hero', '표에 제 이름이 있어서요.']]
    },
    asc: {
      allA: ['king', '세 분씩 겹쳐 오셨군요. 그래도 밤이 더 깁니다.'],
      D: [['king', '한 몸에 세 분이 서 계시는군요.'], ['asc', '네. 그래서 덜 무겁습니다.']],
      E: ['asc', '어두워도 됩니다. 우리는 셋이 다 옆입니다.'],
      F: ['쥬신형', '악! 그 몸은 셋으로 센다는 것이다!'],
      G: ['dawn', '셋이 하나로 섰구나. 잘 물려줬군.'],
      deep: [['king', '그럼 남은 밤을 다 꺼내겠습니다.'], ['', '빈 갑옷 속에서 밤이 다 쏟아졌다.']],
      noAsc: ['dawn', '나란히 서 있구나. 그거면 된다.']
    }
  };


DS.STORY_PATCH = (DS.STORY_PATCH || []).concat([{ scn: SCN, lore: {
  'ending': ENDING,
  'endingFallen.base': FALLEN.base, 'endingFallen.none': FALLEN.none, 'endingFallen.some': FALLEN.some,
  'campAll+': CAMP2
} }]);

})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var FIRST = '하늘에 금이 갔다. 갑천이 하늘로 흐르고, 방앗간 하나가 거꾸로 매달려 있다.';

DS.ACTS = [
  { a: 1, z: 7, n: '떨어지는 세계', q: '탑 안에 누가 서 있을까?', r: '이천 년 전에 문을 닫은 김철수였다. 바꿔 주러 가기로 약속했다.' },
  { a: 8, z: 20, n: '두 개의 탑', q: '제때 바꿔 줄 수 있을까?', r: '못 했다. 바꿔 줄 사람이 안 온 다른 세계의 김철수는 왕이 되어 있었다.' },
  { a: 21, z: 28, n: '꺼진 세계', q: '왕은 누구를 기다렸을까?', r: '맹주였다. 떨어지는 아이를 받느라 못 갔다.' },
  { a: 29, z: 32, n: '돌아가는 길', q: '이제라도 바꿔 줄 수 있을까?', r: '혼자서는 못 한다. 돌아가며 들면 된다.' }
];

var before = {
  2: '방앗간 줄을 온 동네가 이어 잡았다. 만석이 손을 놓았는데도 안 떨어졌다. 첫 고리도 찾았다.',
  3: '보리가 빵 하나로 늑대의 등불을 살리고 한편이 됐다. 그런데 보리의 쪽지에는 「고리만 가져올 것」이라고 적혀 있었다.',
  4: '맹주가 뒤를 안 봐서 매점 아저씨가 다쳤다. 그날 밤 하늘에 빨간 눈이 떴다.',
  5: '꿈돌이가 별을 하나 껐더니 정말로 땅이 조용해졌다. 꿈돌이가 맞는 걸까.',
  6: '맹주가 혼자 고리를 지키다 졸았다. 고리 다섯이 없어지고 감만 남았다.',
  7: '훔쳐 간 고리는 다 찾았다. 산비탈의 문 만 개가 열렸는데, 꼭대기의 새까만 문만 그대로다.',
  8: '한빛탑 안에 김철수가 이천 년째 혼자 서 있었다. 괜찮다고 했지만 두 다리가 떨리고 있었다.',
  9: '선장이 배 키를 버리고 한편이 됐다. 섬사람들이 손을 흔든다. 반가워서가 아니라 살려 달라는 것이다.',
  10: '돌장승 천 개가 함께 허리를 펴서 섬을 살렸다. 그런데 물이 자꾸 도로 찬다.',
  11: '다른 세계의 윤슬이 말했다. 한빛탑 위에 똑같은 탑이 또 있더라고. 달빛 끝에는 멈춘 불기둥이 있다.',
  12: '꺼진 세계의 사람들은 죽지 않고 멈춰 있었다. 같이 손을 얹으면 깨어난다. 고리는 이제 하나 남았다.',
  13: '보리의 엄마 금실은 열 세계를 하나로 뭉치려 한다. 그보다 먼저 마지막 고리를 찾아야 한다.',
  14: '고리 열 개와 선대 열 사람이 다 모였다. 이제 모래에 묻힌 한빛탑으로 김철수를 바꿔 주러 간다.',
  15: '멈춰 버린 또 하나의 전민동에 떨어졌다. 온 동네가 안 온 사람 하나를 기다리고 있었다.',
  16: '저쪽 탑 꼭대기에 누가 오래 선 발자국이 있었다. 우리 김철수가 저렇게 되기 전에 돌아가야 한다.',
  17: '이웃들이 묻는다. 온다고 한 사람? 맹주는 고개를 젓지 못했다. 할머니도 소매를 놓지 않았다.',
  18: '보라매가 저쪽에 남아 문을 밀어 주었다. 맹주는 바꿔 주러 오겠다고 또 약속했다.',
  19: '도깨비는 아파도 안 잊고 기다린다고 했다. 금실을 말리려면 막차를 타야 한다.',
  20: '맹주가 잠깐 맡긴 깃대를 안고, 보리가 옆 기차로 건너갔다. 빵은 안 먹고 갔다.',
  21: '바꿔 줄 사람이 안 온 다른 세계의 김철수가 왕이 되었다. 고리는 부서지고 열 세계가 멈췄다. 맹주의 손에 불씨 열 개가 남았다.',
  22: '첫 별을 켰다. 왕은 누구를 기다렸을까. 앗민은 알지도 모른다고 한다.',
  23: '앗민은 기차를 타고 사라졌다. 왕은 아무도 안 온 줄 안다고 했다. 다음은 이앙기다.',
  24: '왕은 화살 앞에서 눈을 감았다고 한다. 맞으려고. 그런데 하늘에서 앞치마가 떨어진다.',
  25: '보리가 말했다. 왕이 밥은 먹었냐고 묻고, 자기 옆자리를 자꾸 닦더라고.',
  26: '녹음기 속에는 누가 받을 편지가 들어 있었다. 짱규창은 누구 것인지 말하지 않았다.',
  27: '꿈돌이가 끈 세계를 도로 켰다. 꿈돌이는 빈 의자에 못 앉고 가 버렸다. 산들이 불을 피해 달려온다.',
  28: '왕의 책 끝에 「오늘 온다고 했다」가 적혀 있었다. 올 사람이 있었다. 누구였을까.',
  29: '맹주는 떨어지는 아이를 받느라 문 앞에서 돌아섰다. 이제 어디로 가던 길인지 안다. 그 전에 지킬 약속이 하나 있다.',
  30: '약속한 아침을 갖다주었다. 마지막 별에는 킹기태가 있다. 그가 흔들린다고 한다.',
  31: '별 열 개를 다 켰다. 종을 치면 모두 오기로 했다. 그런데 전화 속 목소리가 끝낸다고 한다.',
  32: '종을 쳐도 아무도 안 왔다. 맹주 혼자 열 세계를 쥐고 있다. 옆에는 아무도 없다.'
};

var paths = {
  4: { a: '억쇠는 전민동 어귀에 앉아 등을 켰다.', b: '억쇠는 우리 짐을 지고 따라나섰다.' },
  14: { a: '마루네 밤은 그 나라 사람들이 돌아가며 선다.', b: '마루네 밤에는 우리가 하룻밤씩 들르기로 했다.' },
  25: { a: '다 괜찮다고 말하고 다시 배에 태웠다.', b: '아직 안 괜찮지만 같이 가자고 말했다.' }
};
function named(t, s) { return DS.founderText ? DS.founderText(t, s) : t; }      // 첫 용사의 이름을 적은 판이면 그 이름으로 (founder.js)
DS.actOf = function (id) { return DS.ACTS.filter(function (x) { return id >= x.a && id <= x.z; })[0] || null; };
DS.storyTrail = function (s, id) {
  var e = DS.EP[id];
  if (!s || !e) return null;
  var prior = id === 1 || !!s.cleared[id - 1], path = prior && paths[id] && paths[id][DS.chPick(s, id - 1)], act = DS.actOf(id);
  return {
    label: id === 1 ? '전민동 회관' : act && act.a === id ? (DS.ACTS.indexOf(act) + 1) + '막 ' + act.n : '지난 이야기',      // 막을 여는 화의 입구에는 막의 이름이 선다
    before: named(id === 1 ? FIRST : prior ? before[id] + (path ? ' ' + path : '') : '', s),
    ask: named(prior ? e.ask : '', s),
    found: named(s.cleared[id] ? e.ans : '', s)
  };
};

var far = [
  [1, '하늘에 금이 가고 다른 세계들이 조각나 대전으로 떨어진다. 맹주는 한빛탑에서 빠진 고리 열 개를 찾는다. 저는 어디로 가던 길이었는지 모른다.'],
  [2, '맹주는 한빛탑에서 빠진 고리 열 개를 찾는다. 고리를 되찾을 때마다 옛날에 문을 막은 선대가 한 사람씩 깨어난다. 고리가 울리면 그 말이 맹주의 전화에 글로 뜬다.'],
  [3, '혼자 뛰어든 맹주 때문에 매점 아저씨가 다쳤다. 고리를 찾을 때마다 옛날에 문을 막은 선대가 한 사람씩 깨어난다.'],
  [4, '별지기 꿈돌이가 별 하나를 껐다. 별 하나가 세계 하나다. 맹주는 별을 더 끄지 않으려고 고리를 다 찾기로 했다.'],
  [5, '혼자 밤새 지키겠다던 맹주가 졸다가 고리 다섯을 도둑맞았다. 고리가 없는데도 탑은 서 있다. 누가 버티고 있다고 한다.'],
  [7, '한빛탑 안에 김철수가 이천 년째 혼자 서서 열 세계를 들고 있다. 맹주는 바꿔 주러 오겠다고 약속했다. 고리 열 개를 다 걸어야 한다.'],
  [10, '배를 얻고, 섬을 살리고, 달을 올렸다. 다른 세계의 윤슬이 한빛탑 위에 똑같은 탑이 또 있다고 했다. 고리는 둘 남았다.'],
  [12, '보리는 성심당 주인 금실의 딸이었다. 금실은 열 세계를 하나로 뭉치려 한다. 마지막 고리 하나가 남았다.'],
  [13, '고리 열 개와 선대 열 사람이 다 모였다. 임금 대신 하룻밤을 서 보니, 바꿔 서도 세계는 안 꺼졌다. 이제 김철수를 바꿔 주러 간다.'],
  [15, '멈춰 버린 또 하나의 전민동에 떨어졌다. 그곳 탑에는 오래 선 발자국과 빈 옆자리가 있었다. 바꿔 줄 사람이 안 온 자리였다.'],
  [17, '멈춘 동네를 두고 돌아왔다. 맹주는 거기에도 바꿔 주러 오겠다고 약속했다. 우리 대전은 백 일이 지나 있었다.'],
  [19, '보리가 고리 열 개를 안고 엄마에게 가 버렸다. 시계탑의 종이 울리기 시작했다.'],
  [20, '바꿔 줄 사람이 안 온 다른 세계의 김철수가 어스름의 왕이었다. 고리가 부서지고 열 세계가 멈췄다. 우리 김철수는 아직 혼자 버틴다.'],
  [23, '배를 타고 멈춘 세계를 하나씩 켠다. 흩어진 선대를 만날 때마다 묻는다. 왕은 누구를 기다렸을까.'],
  [26, '보리가 돌아왔다. 꿈돌이가 끈 세계도 도로 켰다. 왕은 옆자리를 닦으며 누구를 기다린다고 한다.'],
  [28, '왕이 기다린 사람은 맹주였다. 문 앞에서 떨어지는 아이를 받느라 못 갔다. 그 아이가 윤슬이다. 맹주는 이제 갈 곳을 안다.'],
  [30, '열 세계를 다 켰다. 종소리가 들리면 모두 오기로 했다. 이제 한빛탑의 종만 치면 된다.'],
  [31, '종을 쳤지만 아무도 오지 않았다. 별은 다시 꺼지고 맹주 혼자 열 세계를 쥐었다. 그때 아주 멀리서 쿵덕 소리가 났다.'],
  [32, '모두 와서 열 세계를 나눠 들었다. 맹주는 왕에게 가서 이천 년 늦은 교대를 했다. 이제는 돌아가며 선다.']
];
DS.storySoFar = function (s) {
  var n = 0, t = '';
  while (n < DS.SCENARIOS.length && s.cleared[n + 1]) n++;
  far.forEach(function (f) { if (n >= f[0]) t = f[1]; });
  return named(t, s);
};




DS.TALE = {
  rev: 2,
  head: '이야기가 새로 바뀌었다.',
  act: [      // [이 화까지 깼으면, 글]. 맨 뒤의 것 하나
    [1, '이천 년 전, 김철수가 혼자 문 안에 남아 까만 어스름을 막았다. 오늘은 맹주가 대전 전민동에 떨어졌다. 어디로 가던 길이었는지는 저도 모른다. 맹주는 한빛탑에서 빠진 고리 열 개를 찾는다.'],
    [7, '이천 년 전에 문을 닫은 김철수가 아직도 한빛탑 안에 혼자 서 있다. 맹주는 바꿔 주러 오겠다고 약속했다. 그러려면 빠진 고리 열 개를 다 걸어야 한다.'],
    [13, '이천 년 전에 문을 닫은 김철수가 아직도 한빛탑 안에 혼자 서 있다. 맹주는 바꿔 주러 가기로 약속했다.'],
    [14, '이천 년 전에 문을 닫은 김철수가 아직도 한빛탑 안에 혼자 서 있다. 고리 열 개를 다 찾아 바꿔 주러 가다가, 멈춰 버린 또 하나의 전민동에 떨어졌다.'],
    [17, '이천 년 전에 문을 닫은 김철수가 아직도 한빛탑 안에 혼자 서 있다. 고리 열 개는 다 찾았다. 그런데 보리의 엄마 금실이 빵 반죽으로 열 세계를 겹쳐 놓았다. 고리까지 가면 아주 하나로 굳는다.'],
    [20, '어스름의 왕이 나타났다. 한빛탑 안의 김철수와 얼굴이 같은, 다른 세계의 김철수였다. 바꿔 줄 사람이 끝내 안 왔다고 했다. 고리가 부서지고 열 세계가 멈췄다. 맹주의 손에 불씨 열 개가 남았다.'],
    [21, '이천 년 전에 문을 닫은 김철수와 얼굴이 같은, 다른 세계의 김철수가 어스름의 왕이 되어 나타났다. 열 세계가 멈췄다. 맹주는 손에 박힌 불씨로 세계를 하나씩 켜며, 왕이 누구를 기다렸는지 묻고 다닌다.'],
    [28, '어스름의 왕은 바꿔 줄 사람을 기다리다 지친, 다른 세계의 김철수다. 그가 기다린 사람이 맹주였다. 맹주는 떨어지는 아이를 받느라 못 갔다. 그 아이가 윤슬이다.']
  ],
  ep: {      // 방금 깬 화
    1: '방앗간 만석을 돕고 첫 고리를 찾았다. 고리에서 깨어난 선대의 말이 전화에 떴다. 고리를 노리는 흰 기사 보리를 쫓아간다.',
    2: '흰 기사 보리가 한편이 되었다. 고리는 둘이다. 멀리서 산이 걸어온다.',
    3: '산을 진 거인 억쇠를 세웠다. 맹주가 뒤를 못 봐서 매점 아저씨가 다쳤다. 고리는 셋이다.',
    4: '별지기 꿈돌이가 별 하나를 껐다. 별 하나가 세계 하나다. 더 꺼지기 전에 고리를 다 찾기로 했다. 지금 넷이다.',
    5: '거인 우렁은 붙들던 닭을 제집으로 보내 주었다. 그날 밤 맹주가 혼자 고리를 지키다 졸아, 고리 다섯을 도둑맞았다.',
    6: '고리를 훔친 까치를 잡아 여섯을 모았다. 안 열리는 까만 문 안에 누가 서 있다.',
    7: '사당의 까만 문틈으로 그를 만났다. 고리는 일곱이다. 셋 남았다.',
    8: '통통배 선장이 한편이 되었다. 여덟째 고리는 가래울 섬에 떨어졌다.',
    9: '가라앉던 가래울 섬을 살렸다. 고리는 여덟이다. 달이 못에 빠져 물이 넘친다. 달부터 올려야 한다.',
    10: '달못에서 다른 세계의 윤슬을 만나 달을 올렸다. 한빛탑 위에 똑같은 탑이 하나 더 있단다. 고리는 여덟이다.',
    11: '꿈돌이가 끈 세계에 가 보니 사람들은 죽지 않고 멈춰 있었다. 고리는 아홉이다. 앞치마 두른 사람이 보리를 부른다.',
    12: '보리는 성심기사단을 보낸 금실의 딸이었다. 금실은 열 세계를 하나로 뭉쳐 떠난 남편을 만나려 한다. 고리는 하나 남았다.',
    13: '잠 못 드는 임금 대신 하룻밤을 서고 열째 고리를 얻었다. 선대 열 사람도 다 모였다. 모래에 묻힌 한빛탑으로 내려간다.',
    14: '그 동네 사람들은 누구를 기다리다 멈췄다. 집에 갈 길을 찾아야 한다.',
    15: '그 동네의 탑 꼭대기에는 누가 오래 서 있던 발자국과, 바꿔 줄 사람이 안 온 빈자리가 있었다.',
    16: '까만 눈의 이웃들이 「온다고 한 사람?」 하고 물으며 따라온다. 다리만 건너면 집이다.',
    17: '멈춘 전민동에서 돌아오니 백 일이 지나 있었다.',
    18: '금실은 슬픔을 잊는 하얀 빵을 나눠 준다. 막으려면 막차를 타고 시계탑으로 가야 한다.',
    19: '막차에서 보리가 고리를 들고 엄마에게 가 버렸다. 시계탑의 종이 열두 번 울리기 전에 막아야 한다.',
    20: '선대 열 사람이 왕을 막다 사라졌다. 맹주는 윤슬을 밀어 올리고 대신 떨어졌다.',
    21: '사라진 선대들은 별마다 흩어져 있었다. 황대웅을 만났고 다음은 앗민이다. 켠 별이 하나다.',
    22: '앗민은 왕이 아무도 안 온 줄 안다고 했다. 그러고는 기차를 타고 사라졌다. 켠 별이 둘이다.',
    23: '왕은 옛날에 맞으려고 눈을 감았다고 한다. 켠 별이 셋이다. 하늘에서 앞치마가 떨어진다.',
    24: '하늘에서 떨어지는 보리를 받아 배에 태웠다. 왕은 자기 옆자리를 자꾸 닦더라고 한다. 켠 별이 넷이다.',
    25: '녹음기 속에는 누가 받을 편지가 들어 있었다. 켠 별이 다섯이다.',
    26: '꿈돌이가 껐던 세계를 도로 켰다. 불씨가 있는 별은 셋까지 세면 켜진단다. 켠 별이 여섯이다.',
    27: '금실이 아들 온이를 찾았다. 왕의 책 끝에는 「오늘 온다고 했다」가 적혀 있었다. 켠 별이 일곱이다.',
    28: '켠 별이 여덟이다. 둘을 더 켜고 한빛탑의 종을 치면, 모두 와서 세계를 나눠 들기로 했다.',
    29: '해를 삼킨 용에게서 해를 꺼냈다. 켠 별이 아홉이다. 하나만 더 켜고 한빛탑의 종을 친다.',
    30: '별 열 개를 다 켰다. 이제 한빛탑의 종을 쳐서 모두를 부르면 된다.',
    31: '종을 쳤는데 아무도 안 왔다. 별은 다시 꺼지고 맹주 혼자 남았다. 그때 멀리서 쿵덕 소리가 났다.'
  },
  pick: {      // [이 화를 깰 때까지, a, b]. 옛 이야기에서 고른 답도 새 이야기에서는 이 뜻이 된다
    3: [22, '거인 억쇠는 전민동 어귀에서 등을 켠다.', '거인 억쇠는 우리와 같이 다닌다.'],
    13: [28, '마루네 밤은 그 나라 사람들이 돌아가며 선다.', '마루네 밤은 우리가 하룻밤씩 서 주기로 했다.'],
    24: [31, '보리에게는 다 괜찮다고 했다.', '보리에게는 아직 안 괜찮지만 같이 가자고 했다.']
  }
};
DS.taleDue = function (s, id) {      // id 화의 입구에서 들려줄 때인가 (읽기만 한다)
  return !!s && id > 1 && !!(s.cleared && s.cleared[id - 1] && !s.cleared[id]) && !((s.seen && +s.seen.tale || 0) >= DS.TALE.rev);
};
DS.taleText = function (s, id) {
  var T = DS.TALE, n = id - 1, act = '', out = [T.head];
  T.act.forEach(function (a) { if (n >= a[0]) act = a[1]; });
  out.push(act);
  function pick(c) { var p = DS.chPick(s, c), r = T.pick[c]; if (p && n <= r[0]) out.push(p === 'a' ? r[1] : r[2]); }
  [3, 13, 24].forEach(function (c) { if (n > c) pick(c); });
  out.push(T.ep[n] || '');
  if (T.pick[n]) pick(n);      // 방금 깬 화의 갈림길은 그 화의 이야기 뒤에
  return named(out.filter(Boolean).join(' '), s);
};
DS.taleSeen = function (s) { if (s) (s.seen || (s.seen = {})).tale = DS.TALE.rev; };
})();






















var DS = globalThis.DS = globalThis.DS || {};

DS.allyName = DS.allyName || function (s) { return String(DS.houseName ? DS.houseName(s) : '').replace(/ 가문$/, ''); };
(function () {
'use strict';
var LOG = DS.STORY_LOG = { ok: [], skip: [], err: [] };












DS.castHero = function (s) {
  var hc = s && s.chars && s.chars[s.hero], P = s && s.lin && s.lin.P; if (!hc || hc.vac || !P) return '';
  var p = hc.pid && P[hc.pid]; return p && p.c === hc.id && p.st === 'live' && p.cast && DS.CAST_NAME && DS.CAST_NAME[p.cast] ? p.cast : '';
};
DS.castNow = function (s, k) {
  var P = s && s.lin && s.lin.P, hero = k === 'hero';
  if (!s || !P || !s.chars || !(hero || (DS.CAST_NAME && DS.CAST_NAME[k]))) return 0;
  if (!hero && DS.castHero(s) === k) { var mn = ''; try { mn = DS.charName(s.chars[s.hero], s); } catch (x) { mn = ''; } return { st: 1, nm: mn || s.name || '맹주', c: 'hero', me: 1 }; }
  if (hero) {
    var hc = s.chars[s.hero]; if (!hc) return 0;
    if (hc.vac) return { st: 2 };
    var hp = hc.pid && P[hc.pid]; if (!hp || !(hp.gen > 1)) return 0;
    var hn = ''; try { hn = DS.charName(hc, s); } catch (x) { hn = ''; }
    return { st: 1, nm: hn };
  }
  if (DS.castAbsent(s, k)) return { st: 2, none: 1 };      // 4.0 ㉑: 대장이 이 집 병과로 섰다 — 이 집 사람은 이 판에 없다 (줄은 적용기가 먼저 걸러 no 글로)
  var h = null; (s.mercs || []).forEach(function (m) { if (m.cast === k) h = m; });
  if (h) { var q = h.pid && P[h.pid]; if (!q || !(q.gen > 1) || !q.hh) return 0; var tg = DS.castTag ? DS.castTag(h) : ''; return { st: 1, nm: (tg ? tg + ' ' : '') + (h.ttl || h.n || '') }; }      // ⑱ 그 집이 거둔 아이 — 「센주 가문 2대 황대웅」
  var C = DS.CLASSES[k], F = C && DS.FAMILY && DS.FAMILY[C.fam], flag = null, any = false;
  Object.keys(s.chars).forEach(function (id) { var c = s.chars[id]; if (c.cls === k) flag = c; else if (F && c.cls === F.master && !flag) flag = c; });
  for (var id in P) if (P[id].cast === k || (P[id].cls === k && P[id].k === 'c' && (P[id].gen || 1) === 1)) { any = true; break; }
  if (!flag && !any) return 0;      // 아직 합류 전
  if (!flag) return { st: 2 };
  if (flag.id === s.hero) {      // 주인공 자신의 병과는 배역이 아니다. r42: 맹주 가문이 그 집으로 옮겨 왔으면(그 집 사람이 대를 이었다) 그 배역의 목소리는 대장이다
    var seen = false; for (var q in P) if (P[q].cast === k) { seen = true; break; }
    if (!seen) return 0;
    var mn2 = ''; try { mn2 = DS.charName(flag, s); } catch (x) { mn2 = ''; } return { st: 1, nm: mn2 || s.name || '맹주', c: 'hero', me: 1 };
  }
  var b = DS.bearer ? DS.bearer(s, flag) : null;
  return b ? { st: 1, nm: b.ttl || b.n || '' } : { st: 2 };
};
DS.castOrig = function (s, k) { return !DS.castNow(s, k); };


DS.castAbsent = function (s, k) {
  if (!s || !s.chars || !DS.CAST_NAME || !DS.CAST_NAME[k]) return false;
  var hc = s.chars[s.hero]; if (!hc || hc.cls !== k) return false;
  if ((s.mercs || []).some(function (m) { return m.cast === k; })) return false;
  var P = (s.lin && s.lin.P) || {}; for (var id in P) if (P[id] && P[id].cast === k) return false;
  return true;
};      // 막간의 need 에 쓴다: 본인이 살아 있을 때만 여는 막간

DS.castAnc = function (s, k) {
  if (!s || !s.chars || !DS.CAST_NAME || !DS.CAST_NAME[k]) return false;
  if (DS.castHero(s) === k) return false;      // 그 배역 본인이 맹주가 되었다 (옛 저장) — 맹주의 입으로 (meFit)
  var r = DS.castNow(s, k);
  if (!r) return !(s.mercs || []).some(function (m) { return m.cast === k; });
  return r.st === 2;
};

var FOUND = { cle: 2, arc: 3, cav: 4, mag: 5, mon: 6, pike: 7, mar: 9, fly: 11, sha: 13 };
DS.roomOpen = function (s) { var c = (s && s.cleared) || {}; return DS.egGen && DS.egGen(s) > 1 || !!c[32] || !!c[3] && !c[20]; };
DS.founderHere = function (s, k) {      // 그 집 시조가 지금 곁에 있는가. 맹주와 같은 병과의 시조는 킹기태와 자리를 바꿔 1화에 깬다
  var c = (s && s.cleared) || {}, h = s && s.chars && s.chars[s.hero], own = h && DS.lordHouse ? DS.lordHouse(s) : 'inf';
  if (DS.egGen && DS.egGen(s) > 1 || c[32]) return true;
  return !c[20] && !!c[k === own ? 1 : FOUND[k === 'inf' ? own : k] || 1];
};
DS.ancName = function (k) { return '선대 ' + ((DS.CAST_NAME && DS.CAST_NAME[k]) || ''); };

DS.storyPrev = function (s) {
  var lg = s && s.lin && s.lin.log, P = s && s.lin && s.lin.P; if (!lg || !P) return '';
  for (var i = lg.length - 1; i >= 0; i--) { var e = lg[i]; if (e && (e.t === 'heir' || e.t === 'lapse') && e.b && P[e.b]) { var n = ''; try { n = DS.linName(s, e.b); } catch (x) { n = ''; } if (n && n !== '누군가') return n; } }
  return '';
};


var DEAD_SKIP = { '마루': 1, '김철수': 1, '누군가': 1 };
DS.storyDead = function (s, max) {
  var out = [], seen = {}, lwOf = {}, P = s && s.lin && s.lin.P || {}, lg = s && s.lin && s.lin.log || [], fl = (s && s.fallen) || [];
  Object.keys(DS.CAST_NAME || {}).forEach(function (k) { seen[DS.CAST_NAME[k]] = 1; });
  fl.forEach(function (f) { if (f && f.n && f.lw) lwOf[f.n] = String(f.lw); });
  function add(n, w) { n = String(n || '').trim(); if (!n || seen[n] || DEAD_SKIP[n] || n === (s && s.name)) return; seen[n] = 1; out.push({ n: n, lw: lwOf[n] || '', w: w }); }
  for (var i = lg.length - 1; i >= 0; i--) { var e = lg[i]; if (e && (e.t === 'heir' || e.t === 'lapse') && e.b && P[e.b]) { try { add(DS.linName(s, e.b), 3); } catch (x) {} } }
  for (var j = fl.length - 1; j >= 0; j--) { var f = fl[j]; if (f && f.n) add(f.n, f.f || f.pid ? 2 : DS.fallenNote && DS.fallenNote(f) ? 1 : 0); }
  out = out.filter(function (d) { return d.w > 0; });
  out.sort(function (a, b) { return b.w - a.w; });      // 같은 무게 안에서는 최근에 간 이가 앞 (sort 는 안정)
  return out.slice(0, max || 8);
};
function strHash(t) { var h = 7; t = String(t); for (var i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) >>> 0; return h; }
if (!DS.LORE) return;
var own = function (o, k) { return o != null && Object.prototype.hasOwnProperty.call(o, k); };


var FALLEN_TOKEN = '{fallen}', FALLEN_OLD = '쓰러진 이들의 이름은 깃대에 새겼다. 한 줄도 건너뛰지 않았다.';      // 글은 story2.js 의 'endingFallen.*' 이 덮는다
Object.defineProperty(DS.LORE, 'endingFallen', { writable: true, configurable: true, enumerable: false, value: {      // 글 점검(v_text)이 엔딩 줄과 겹친다고 세지 않게 숨긴 칸
  base: FALLEN_OLD,
  none: '한 사람도 잃지 않았다. 모두 같이 돌아왔다.',
  some: function (n) { return '쓰러진 이 ' + n + '명의 이름을 깃대에 새겼다. 한 줄도 건너뛰지 않았다.'; }
} });


var REV = {};       // 화면 이름 → 초상 키 (「승려 황대웅」 → cle, 「지게 거인 억쇠」 → bargan)
Object.keys(DS.CAST_NAME || {}).forEach(function (k) { if (DS.CLASSES[k]) REV[DS.CLASSES[k].name + ' ' + DS.CAST_NAME[k]] = k; });
Object.keys(DS.BOSSES || {}).forEach(function (k) { if (DS.BOSSES[k].name) REV[DS.BOSSES[k].name] = k; });
var LINE = Object.getPrototypeOf(DS.say('memo', ''));
function isKey(k) { if (typeof k !== 'string' || !k) return false; var l = DS.say(k, ''); return l.w !== k || !!l.c; }

function keep(o, x) { ['heir', 'gone', 'of', 'no', 'ab', 'me', 'need', 'a', 'y', 'dz', 'ch', 'roll', 'rollCall', 'chat', 'tap7', 'anc', 'souls', 'soul0', 'own', 'house', 'other', 'whole', 'pic', 'layer', 'fx', 'snd', 'card'].forEach(function (k) { if (own(x, k)) o[k] = x[k]; }); return o; }
DS.LINE_ART = ['pic', 'layer', 'fx', 'snd', 'card'];      // 화자가 바뀌어도 줄에 남는 그림 · 소리 표시 (game.js castLine 도 읽는다)
function toLine(x) {
  if (x == null || typeof x !== 'object' || typeof x.t !== 'string' || 'lines' in x) return x;
  if (x.s && isKey(x.s)) return keep(DS.say(x.s, x.t), x);
  if (!x.c && isKey(x.w)) return keep(DS.say(x.w, x.t), x);
  var o = Object.create(LINE); if (x.w) o.w = x.w; if (x.c || REV[x.w]) o.c = x.c || REV[x.w]; o.t = x.t;      // world.js 의 줄과 같은 꼴 (글자로 바꾸면 「화자: 글」)
  return keep(o, x);
}
function norm(v) {
  if (Array.isArray(v)) return v.map(function (x) {
    var d = x && typeof x === 'object' && Object.getOwnPropertyDescriptor(x, 'lines');
    if (d) { if ('value' in d && Array.isArray(d.value)) x.lines = norm(d.value); return x; }      // 막간: 객체째 두고 줄만 다듬는다 (lines 게터는 건드리지 않는다)
    return toLine(x);
  });
  return toLine(v);
}


function step(o, k) {
  if (o == null) return { miss: true };
  if (Array.isArray(o) && !/^\d+$/.test(k)) { for (var i = 0; i < o.length; i++) if (o[i] && o[i].id === k) return { key: String(i) }; return { miss: true }; }
  if (!(k in Object(o))) return { miss: true };
  return { key: k };
}

function clone(o) {
  var c = Array.isArray(o) ? [] : Object.create(Object.getPrototypeOf(o));
  Object.getOwnPropertyNames(o).forEach(function (k) { if (Array.isArray(o) && k === 'length') return; var d = Object.getOwnPropertyDescriptor(o, k); d.configurable = true; if ('value' in d) d.writable = true; Object.defineProperty(c, k, d); });
  return c;
}
function put(chain, keys, val) {      // chain[i] 의 keys[i] 칸에 chain[i+1] 이 있다. 마지막 칸에 val
  var n = keys.length, o = chain[n - 1], k = keys[n - 1], d = Object.getOwnPropertyDescriptor(o, k);
  if (d && 'value' in d && d.writable) {
    if (Array.isArray(d.value) && Array.isArray(val) && n > 1) { d.value.length = 0; Array.prototype.push.apply(d.value, val); }     // 배열은 제자리에서 (다른 코드가 쥐고 있는 참조를 살린다)
    else o[k] = val;
    return true;
  }
  if (d && d.set) { o[k] = val; return true; }
  if (d && d.configurable) { Object.defineProperty(o, k, { value: val, writable: true, enumerable: true, configurable: true }); return true; }
  if (n < 2) return false;
  var c = clone(o); Object.defineProperty(c, k, { value: val, writable: true, enumerable: true, configurable: true });
  return put(chain, keys.slice(0, n - 1), c);
}
function setLore(path, val) {
  var add = /\+$/.test(path), p = path.replace(/\+$/, ''), segs = p.split('.'), chain = [DS], keys = ['LORE'], cur = DS.LORE;
  for (var i = 0; i < segs.length; i++) {
    var s = step(cur, segs[i]); if (s.miss) { LOG.skip.push(path); return; }
    chain.push(cur); keys.push(s.key); cur = cur[s.key];
  }

  if (/^boss\.keeper\.(say|last)$/.test(p) && Array.isArray(val)) {
    var arr = val.slice(), base = typeof cur === 'string' ? cur : '';
    val = null; put(chain, keys, base);
    var kp = DS.LORE.boss.keeper, kk = segs[2];
    Object.defineProperty(kp, kk, { enumerable: true, configurable: true, get: function () { var f = DS.G && DS.G.scn && DS.G.scn.pit; return (f && arr[(f - 1) % arr.length]) || base; } });
    LOG.ok.push(path); return;
  }
  if (add) {
    if (!Array.isArray(cur)) { LOG.skip.push(path); return; }
    var dd = Object.getOwnPropertyDescriptor(chain[chain.length - 1], keys[keys.length - 1]);
    if (dd && 'value' in dd) Array.prototype.push.apply(cur, norm([].concat(val)));      // 제자리에 덧붙인다 (CAMP 같은 속 배열을 살린다)
    else if (!put(chain, keys, cur.concat(norm([].concat(val))))) { LOG.skip.push(path); return; }      // 게터가 내준 사본이면 새 배열로
    LOG.ok.push(path); return;
  }
  if (put(chain, keys, norm(val))) LOG.ok.push(path); else LOG.skip.push(path);
}


function setScn(id, o) {
  var s = DS.scn && DS.scn(+id); if (!s || !o) { LOG.skip.push('scn.' + id); return; }
  if (o.intro) { s.intro = norm(o.intro); LOG.ok.push('scn.' + id + '.intro'); }
  if (o.outroAlt && own(s, 'outroAlt')) { s.outroAlt = norm(o.outroAlt); LOG.ok.push('scn.' + id + '.outroAlt'); }
  if (o.outro) {
    var d = Object.getOwnPropertyDescriptor(s, 'outro'), base = norm(o.outro);
    if (d && d.get && own(s, 'outroAlt')) {     // 5번: 주인공의 병과에 따라 맺음이 갈린다 (world.js 의 셈 그대로)
      Object.defineProperty(s, 'outro', { enumerable: true, configurable: true, get: function () {
        var sv = DS.G && DS.G.save, h = sv && sv.chars && sv.chars[sv.hero], C = h && DS.CLASSES[h.cls], J = DS.CLASSES[s.reward.join];
        return C && J && s.reward.alt && (h.cls === s.reward.join || (C.master && C.fam === J.fam)) ? s.outroAlt : base;
      } });
    } else if (d && !('value' in d)) Object.defineProperty(s, 'outro', { value: base, writable: true, enumerable: true, configurable: true });
    else s.outro = base;
    LOG.ok.push('scn.' + id + '.outro');
  }
}

var endingTouched = false;
(DS.STORY_PATCH || []).forEach(function (P, pi) {
  if (!P) return;
  Object.keys(P.scn || {}).forEach(function (id) { try { setScn(id, P.scn[id]); } catch (e) { LOG.err.push('scn.' + id + ': ' + e.message); } });
  Object.keys(P.lore || {}).forEach(function (path) {
    try { if (/^ending\+?$/.test(path)) endingTouched = true; setLore(path, P.lore[path]); } catch (e) { LOG.err.push(path + ': ' + e.message); }
  });
});



DS.tableLoss = function(s){
  var people=s && s.lin && s.lin.P;
  return !!(s && ((s.fallen && s.fallen.length) || (s.chars && s.chars[s.hero] && s.chars[s.hero].vac) ||
    (people && Object.keys(people).some(function(k){var p=people[k];return p && p.d && (p.d.fr || p.d.why==='전사');})) ||
    DS.storyDead(s,1).length));
};
if (endingTouched) {
  var L = DS.LORE, d = Object.getOwnPropertyDescriptor(L, 'ending'), base = d && ('value' in d ? d.value : d.get && d.get.call(L));
  if (Array.isArray(base)) {
    var at = base.indexOf(FALLEN_TOKEN); if (at < 0) at = base.indexOf(FALLEN_OLD);
    var fix = base.slice(); if (at >= 0) fix[at] = L.endingFallen.base;
    var get = function () {
      var sv = DS.G && DS.G.save, f = sv && sv.fallen, out = fix.slice(), F = DS.LORE.endingFallen || {};
      if (at >= 0) out[at] = !f || f.length >= 30 ? (F.base || FALLEN_OLD) : f.length ? (typeof F.some === 'function' ? F.some(f.length, f) : F.base) : (F.none || F.base);
      if (sv) {
        if (at >= 0 && f && !f.length && DS.tableLoss(sv)) out[at]=DS.storyDead(sv,1).length ? F.base : '먼저 간 사람들의 깃발을 창가에 세웠다. 바람 한 점 없는데 살랑거렸다.';
      }
      return DS.storyFit ? DS.storyFit(out) : out;
    };
    if (d.configurable) Object.defineProperty(L, 'ending', { enumerable: true, configurable: true, get: get });
    else { var c = clone(L); Object.defineProperty(c, 'ending', { enumerable: true, configurable: true, get: get }); DS.LORE = c; }
  }
}





function heroNow(sv) {
  var hc = sv && sv.chars && sv.chars[sv.hero], P = sv && sv.lin && sv.lin.P, hp = hc && hc.pid && P && P[hc.pid];
  if (!hc || !(hp && hp.gen > 1) && !hc.vac) return '';
  var n = ''; try { n = DS.charName(hc, sv); } catch (x) { n = ''; }
  return n && n !== sv.name ? n : '';
}
function subHero(t, hn) { return hn && typeof t === 'string' ? t.replace(/\{hero\}/g, hn) : t; }
function cpLine(l, hn) {
  if (!l || typeof l !== 'object' || typeof l.t !== 'string' || !hn) return l;
  var o = Object.create(Object.getPrototypeOf(l)); Object.keys(l).forEach(function (k) { o[k] = l[k]; });
  ['t', 'heir', 'gone', 'a'].forEach(function (k) { if (typeof o[k] === 'string') o[k] = subHero(o[k], hn); });
  return o;
}
function keysOf(l) { var a = []; if (l.c && DS.CAST_NAME[l.c]) a.push(l.c); if (l.ab) a = a.concat(l.ab); if (l.of) a = a.concat(l.of); return a; }





var CALLS = { test: function (t) { t = String(t).replace(/옛 대장/g, ''); return /\{hero\}|대장님|(^|[\s"'「(])대장([,.!?\s]|[이은을께도의]|$)/.test(t); } };
function twoOf(t, K) { return typeof t === 'string' && /\{hero\}/.test(t) && t.indexOf(DS.CAST_NAME[K]) >= 0; }
var HV = '';      // 지금 대장의 화면 이름 (storyFit 이 줄마다 채운다)
function heroVoice(t, hn) { var o = DS.say('hero', subHero(t, hn)); o.w = HV || '{hero}'; return o; }
function bareLine(o) { var c = Object.create(Object.getPrototypeOf(o)); ['w', 'c', 't'].forEach(function (k) { if (o[k] != null) c[k] = o[k]; }); return c; }

function meFit(l, K, hn, out) {
  var ks = keysOf(l), mine = ks.indexOf(K) >= 0, talk = l.c === K;
  if (l.me !== undefined && (mine || twoOf(l.t, K))) {
    [].concat(l.me).forEach(function (x) { if (!x) return; x = toLine(x); if (typeof x === 'string') out.push(subHero(x, hn)); else if (x.c === K || x.c === 'hero') out.push(heroVoice(x.t, hn)); else out.push(cpLine(bareLine(x), hn)); });
    return true;
  }
  if (talk) {
    var t = l.t; if (CALLS.test(t)) t = typeof l.heir === 'string' && l.heir && !CALLS.test(l.heir) ? l.heir : '';

    if (t) {
      var spoken = heroVoice(t, hn);
      DS.LINE_ART.forEach(function (k) { if (l[k] != null) spoken[k] = l[k]; });
      out.push(spoken);
    }
    return true;
  }
  if (mine || twoOf(l.t, K)) {
    var t2 = l.t; if (twoOf(t2, K) || (mine && /\{hero\}/.test(t2))) t2 = typeof l.heir === 'string' && l.heir && !twoOf(l.heir, K) ? l.heir : '';
    if (!t2) return true;
    var o = bareLine(l); o.t = t2; if (l.of) { var of = [].concat(l.of).filter(function (k) { return k !== K; }); if (of.length) { o.of = of; ['heir', 'gone'].forEach(function (k) { if (own(l, k)) o[k] = l[k]; }); } }
    out.push(cpLine(o, hn)); return true;
  }
  return false;
}
function bare(x, hn) { x = toLine(x); return typeof x === 'string' ? subHero(x, hn) : cpLine(x, hn); }

DS.castHere = function (s, k) { return !!(s && DS.CAST_NAME && DS.CAST_NAME[k]) && (s.mercs || []).some(function (m) { return m.cast === k; }) && !DS.castNow(s, k); };

DS.chOk = function (sv, spec) {
  var m = /^(\d+)([ab-]+)$/.exec(String(spec || '')); if (!m) return true;
  var p = ''; try { p = DS.chPick ? DS.chPick(sv, +m[1]) || '' : ''; } catch (x) { p = ''; }
  return m[2].indexOf(p || '-') >= 0;
};


function lordHouse(sv) { var h = sv.chars[sv.hero], c = (h && h.cls) || 'inf'; return (DS.RISE_BASE && DS.RISE_BASE[c]) || (DS.CLASSES[c] && DS.CLASSES[c].master && DS.CLASSES[c].fam ? DS.CLASSES[c].fam : c); }
DS.lordHouse = lordHouse;
DS.storyFit = function (lines, sv) {
  sv = sv || (DS.G && DS.G.save);
  if (!Array.isArray(lines) || !sv || !sv.chars) return lines;
  var hn = heroNow(sv), out = [], K = DS.castHero(sv);
  if (K) { HV = ''; try { HV = DS.charName(sv.chars[sv.hero], sv); } catch (x) { HV = ''; } }
  var pv = null;      // 2.4.0 {prev}: 바로 앞 맹주의 이름 (처음 쓸 때 한 번 읽는다)
  function prevOf() { if (pv == null) { try { pv = DS.storyPrev(sv) || ''; } catch (x) { pv = ''; } } return pv; }
  function hasPrev(l) { return typeof l === 'string' ? l.indexOf('{prev}') >= 0 : !!l && typeof l === 'object' && ['w', 't', 'a', 'heir', 'gone'].some(function (k) { return typeof l[k] === 'string' && l[k].indexOf('{prev}') >= 0; }); }
  function subPrev(l) {
    var n = prevOf(), f = function (t) { return t.replace(/\{prev\}/g, n); };
    if (typeof l === 'string') return f(l);
    var o = Object.create(Object.getPrototypeOf(l)); Object.keys(l).forEach(function (k) { o[k] = typeof l[k] === 'string' && k !== 'c' ? f(l[k]) : l[k]; });
    return o;
  }
  var dd = null;      // 2.4.2 먼저 간 이들 (처음 쓸 때 한 번 읽는다)
  function deadOf() { if (dd == null) { try { dd = DS.storyDead(sv) || []; } catch (x) { dd = []; } } return dd; }
  var DT = /\{dead(w|lw)?\}/;
  function hasDead(l) { return typeof l === 'string' ? DT.test(l) : !!l && typeof l === 'object' && ['w', 't', 'a', 'heir', 'gone'].some(function (k) { return typeof l[k] === 'string' && DT.test(l[k]); }); }
  function subDead(l) {
    var d = deadOf(), lw = d.filter(function (x) { return x.lw; })[0];
    var f = function (t) { return t.replace(/\{dead\}/g, d.slice(0, 5).map(function (x) { return x.n; }).join('. ')).replace(/\{deadw\}/g, lw ? lw.n : '').replace(/\{deadlw\}/g, lw ? lw.lw : ''); };
    if (/\{dead(w|lw)\}/.test(JSON.stringify(l)) && !lw) return null;
    if (typeof l === 'string') return f(l);
    var o = Object.create(Object.getPrototypeOf(l)); Object.keys(l).forEach(function (k) { o[k] = typeof l[k] === 'string' && k !== 'c' ? f(l[k]) : l[k]; });
    return o;
  }
  lines.forEach(function (l) {
    if (l && typeof l === 'object' && l.ch && !DS.chOk(sv, l.ch)) return;      // 2.5.0 판의 선택지
    if (l && typeof l === 'object' && (l.house || l.other || l.own || l.soul0)) {
      var lh = lordHouse(sv);
      if (l.house && l.house !== lh || l.other && l.other === lh) return;
      if (l.own) { if (!l.own[lh]) return; var oo = Object.create(LINE); Object.keys(l).forEach(function (k) { if (k !== 'own') oo[k] = l[k]; }); oo.c = lh; oo.w = DS.ancName(lh); oo.t = l.own[lh]; l = oo; }
      if (l.soul0) { var so = Object.create(LINE); Object.keys(l).forEach(function (k) { if (k !== 'soul0') so[k] = l[k]; }); so.souls = [lh]; l = so; }
    }
    if (l && typeof l === 'object' && l.dz && deadOf().length) return;
    if (hasDead(l)) { if (!deadOf().length) return; l = subDead(l); if (l == null) return; }
    if (l && typeof l === 'object' && l.y && typeof l.t === 'string' && deadOf().length) {      // 단톡방이 이번 대의 사람들로 채워진다
      var dl = deadOf(), who = dl[strHash(l.t) % dl.length], yo = Object.create(Object.getPrototypeOf(l)); Object.keys(l).forEach(function (k) { if (k !== 'y') yo[k] = l[k]; });
      yo.w = '단톡방 · ' + who.n; l = yo;
    }
    if (l && typeof l === 'object' && l.need && !DS.castHere(sv, l.need)) return;
    if (hasPrev(l)) { if (!prevOf()) return; l = subPrev(l); }
    if (typeof l === 'string') { if (!(K && twoOf(l, K))) out.push(subHero(l, hn)); return; }
    if (!l || typeof l !== 'object' || typeof l.t !== 'string') { out.push(l); return; }
    if (l.anc || l.souls) { out.push(cpLine(l, hn)); return; }      // 5.70.0 시조의 영혼: 그대로 둔다 (맹주가 같은 집이어도 시조는 따로 있다)
    if (l.c && DS.CAST_NAME[l.c] && l.gone === undefined && l.no === undefined && DS.castAnc(sv, l.c)) {      // 2.4.0: 선대의 훈수로
      if (l.a === '') return;
      var an = Object.create(LINE); an.w = DS.ancName(l.c); an.c = l.c; an.t = subHero(l.a != null ? l.a : l.t, hn); an.anc = 1;
      DS.LINE_ART.forEach(function (k) { if (l[k] != null) an[k] = l[k]; });
      out.push(an); return;
    }
    if (K && meFit(l, K, hn, out)) return;
    var gone = keysOf(l).filter(function (k) { return DS.castAbsent(sv, k); });
    if (!gone.length) { out.push(cpLine(l, hn)); return; }
    if (l.no !== undefined) { [].concat(l.no).forEach(function (x) { if (x) out.push(bare(x, hn)); }); return; }
    if (typeof l.heir === 'string' && l.heir) {
      var talk = l.c && gone.indexOf(l.c) >= 0, other = l.c && !talk;
      out.push(talk ? cpLine(DS.say('hero', l.heir), hn) : other ? cpLine(toLine({ w: l.w, c: l.c, t: l.heir }), hn) : subHero(l.heir, hn));
    }
  });
  return out;
};
DS.storyCastOK = function (lines, sv) {      // 막간: 이 판에 없는 사람이 말하는 막간은 열지 않는다 (주고받는 말이 반쪽이 되지 않게)
  sv = sv || (DS.G && DS.G.save); if (!sv || !Array.isArray(lines)) return true;
  if (lines.some(function (l) { return l && typeof l === 'object' && l.c && DS.CAST_NAME[l.c] && DS.castAbsent(sv, l.c) && (l.gone !== undefined || l.no !== undefined); })) return false;      // 2.4.0: 그 밖의 줄은 선대가 대신 말한다
  var K = DS.castHero(sv);      // r22: 대장이 된 아홉과 대장이 주고받는 막간은 열지 않는다 (한 사람이 제게 말을 걸지 않게)
  return !(K && lines.some(function (l) { return l && l.c === K && l.me === undefined; }) && lines.some(function (l) { return l && l.c === 'hero'; }));
};
(DS.SCENARIOS || []).forEach(function (sc) {
  ['intro', 'outro', 'outroAlt'].forEach(function (k) {
    var d = Object.getOwnPropertyDescriptor(sc, k); if (!d || !d.configurable) return;
    var get = d.get ? d.get : function () { return d.value; }, set = d.get ? null : function (v) { d.value = v; };
    Object.defineProperty(sc, k, { enumerable: true, configurable: true, get: function () { var lines = DS.storyFit(get.call(sc));
      return lines; }, set: set || undefined });
  });
});

(function () {
  var G2 = DS.STORY_BOSSGEN || {};
  Object.keys(G2).forEach(function (bk) {
    var b = DS.LORE.boss && DS.LORE.boss[bk]; if (!b) return;
    ['say', 'last'].forEach(function (k) {
      var arr = G2[bk][k], d = Object.getOwnPropertyDescriptor(b, k); if (!arr || !arr.length || !d || !d.configurable) return;
      var base = 'value' in d ? d.value : d.get.call(b);
      Object.defineProperty(b, k, { enumerable: true, configurable: true, get: function () { var sc = DS.G && DS.G.scn, g = sc && sc.gen; return g > 1 ? arr[(g - 2) % arr.length] : base; } });
    });
  });
})();


Object.keys((DS.LORE && DS.LORE.cast) || {}).forEach(function (k) {
  var c = DS.LORE.cast[k], d = c && Object.getOwnPropertyDescriptor(c, 't7'); if (!d || !('value' in d) || !d.configurable) return;
  var v = d.value;
  Object.defineProperty(c, 't7', { enumerable: true, configurable: true, get: function () { var sv = DS.G && DS.G.save; return sv && (DS.castHere && DS.castHere(sv, k) || !DS.founderHere(sv, k)) ? '' : v; }, set: function (x) { v = x; } });
});
})();

;document.getElementById('firstLight').parts++;
