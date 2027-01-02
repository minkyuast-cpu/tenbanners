// 열 개의 깃발 — 세계(마을·필드)와 시나리오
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

// ───────── 세계 ─────────
// 필드: gates = 시나리오 입구 (ids 는 순서대로 열린다), exits = 이웃 지역
// npcs = 마을 사람의 기본 대사. 진행에 따라 바뀌는 대사는 lore.js 의 DS.LORE.npc 가 내준다
DS.ZONES = {
  // 5.3.0: 마을은 전민동 하나다 (도담 · 가온을 없앴다). 그 두 마을의 물건은 전민동에 들어온다 (loot.js DS.townOpen)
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
  // 5.3.0 지도 밖: 한빛탑 가는 길 너머의 고난이도 들판 둘 (시나리오 입구가 없다 — 사냥과 필드 보스만). more = 무리마다 한 마리 더
  beyond: { name: '식장산 눈길', theme: 'snow', w: 80, h: 72, seed: 151, L: [98, 106], more: 1, mobs: ['frostWisp', 'iceThorn', 'banshee', 'shade', 'darkKnight', 'gargoyle', 'iceGolem', 'ashGiant'],
    exits: [{ side: 'E', at: 0.5, to: 'end' }, { side: 'W', at: 0.4, to: 'starfall', tier: 11 }], gates: [],
    terr: { forest: 0.74, hill: 0.64, water: 0.82, mount: 0.74 } },
  starfall: { name: '십만대산', theme: 'moon', w: 80, h: 72, seed: 167, L: [106, 116], more: 1, mobs: ['shade', 'cultist', 'spireEye', 'demon', 'hellhound', 'darkKnight', 'golem', 'ashGiant'],
    exits: [{ side: 'E', at: 0.4, to: 'beyond' }], gates: [],
    terr: { forest: 0.86, hill: 0.6, water: 0.95, mount: 0.72 } }
};
// 세계 지도에서의 위치 (열, 행)
DS.ZONE_POS = { haemil: [0, 5], dawn: [0, 4], windy: [1, 4], stone: [1, 3], coast: [2, 3], isle: [2, 4],
                desert: [3, 3], mire: [4, 3], spire: [4, 2], ash: [4, 1], end: [4, 0], beyond: [3, 0], starfall: [2, 0] };
var OPP = { N: 'S', S: 'N', E: 'W', W: 'E' };

var zcache = {};
DS.FIELD_DEN = 80;      // 2.13.0: 들판에서 몇 칸에 한 무리를 두는가 (예전 105 — 들판도 가로세로 두 배)
// 2.2.2 들판 무리의 크기: 무리 수는 셋이 싸우던 때에 맞춰져 있다 — 싸우는 유닛(가주 + 가문원) 수에 따라 불린다.
//   배율 k = 1 + per × (유닛 − base), 1 ~ cap. 무리 목록을 되풀이해 늘린다 (3마리 → 열 유닛 6 · 열여섯 유닛 7).
//   불어난 만큼 하나하나의 경험치·골드·드랍은 (늘어난 배수)^-0.9 — 무리 전체로는 조금 더 준다 (싸움이 길어진 몫. 봇 12판: 캠페인 6.68 → 6.58시간, 0.8 이면 6.27 · 1.0 이면 6.96)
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
  // 입구 건물과 그 둘레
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
  // 걸어서 닿는 땅 (몬스터는 여기에만 둔다)
  var land = {}, lq = [[pois[0].inx, pois[0].iny]]; land[pois[0].inx + ',' + pois[0].iny] = 1;
  while (lq.length) {
    var lc = lq.pop();
    [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (dd) {
      var lx = lc[0] + dd[0], ly = lc[1] + dd[1], lk = lx + ',' + ly;
      if (lx < 0 || ly < 0 || lx >= w || ly >= h || land[lk] || BLOCK[g[ly][lx]]) return;
      land[lk] = 1; lq.push([lx, ly]);
    });
  }
  // 몬스터 무리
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
// 마을: 19×17, 가운데 십자 길과 가게들
// r37: 무기점·방어구점이 없어졌다 — 그 자리는 대장간(강화만) 하나와 민가. 장비는 적이 떨어뜨린다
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
// 지역에 들어설 때 서는 자리
DS.zoneEntry = function (z, from) {
  var e = z.pois.filter(function (p) { return p.t === 'exit' && p.to === from; })[0] || z.pois.filter(function (p) { return p.t === 'exit'; })[0];
  return { x: e.inx, y: e.iny };
};
// 지역 사이 길 찾기: from → to 로 가려면 어느 출구로?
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

// ───────── 이야기 줄 ─────────
// 지문은 문자열, 대사는 { w: 화자, c: 초상에 쓸 병과·보스 키, t: 글 }. 글 속의 {hero} 는 화면에서 주인공 이름으로 바꿔 끼운다.
// 화자 표시를 모르는 화면에서도 읽히도록, 줄을 글자로 바꾸면 「화자: 글」이 된다 ({hero} 도 이름으로 바뀐다).
function Line(w, c, t) { this.w = w; if (c) this.c = c; this.t = t; }
Object.defineProperty(Line.prototype, 'toString', { value: function () {
  var nm = (DS.G && DS.G.save && DS.G.save.name) || '맹주';
  return ((this.w ? this.w + ': ' : '') + this.t).replace(/\{hero\}/g, nm);
} });
// 열 가문의 가주 열 사람 (이야기 글 안에서만 쓰는 이름 — 화면의 지휘관 이름은 클래스명 그대로다)
DS.CAST_NAME = { inf: '킹기태', cav: '썽기원', fly: '김썬규', mar: '쥬신형', pike: '앗민', arc: '이앙기', cle: '황대웅', mon: '짱규창', mag: '이밍규', sha: '킹태곤' };
var WHO = { memo: ['전장 메모'], hero: ['{hero}', 'hero'], herald: ['김철수', 'herald'], far: ['김철수'], dawn: ['김철수', 'elder_mundong'], flag: ['가문의 목소리'], chat: ['선대 단톡방'] };      // chat: 떠난 옛 가주들의 훈수 (2.4.0)
// 5.69.0 주인이 지은 이름이다. 그전의 이름(CAST_OLD)이 적힌 저장은 읽을 때 새 이름으로 고친다 (banner.js 의 저장 고치기 → DS.castRename)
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
// say('cle', '…') → 승려 황대웅, say('belmar', '…') → 보스 이름, say('memo', '…') → 전장 메모, say('chat', '…') → 선대 단톡방
DS.say = function (who, t) {
  var p = WHO[who];
  if (!p && DS.CAST_NAME[who]) p = [DS.CLASSES[who].name + ' ' + DS.CAST_NAME[who], who];
  if (!p && DS.BOSSES[who]) p = [DS.BOSSES[who].name, who];
  p = p || [who];
  return new Line(p[0], p[1], t);
};
var say = DS.say;

// ───────── 시나리오 ─────────
// 1막(1~10) 물려받은 빚 · 2막(11~20) 지워지는 이름 · 3막(21~32) 넘겨주는 사람들. 도입 · 맺음 글은 story2.js 에 있다 (2.4.0 — 여기에는 판의 틀만)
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
// 6.0 에서 바뀐 이름. 옛 저장의 기록에는 옛 이름이 글자로 남아 있다 (연대기 영상 film.js 가 배경을 찾을 때 읽는다)
DS.OLD_PLACE = { '끓는 고개': 3, '추동 나루': 9, '물밑 왕릉': 13, '유성온천 서리궁': 21, '보문산 얼음성': 28, '물속 전민동': 'mire', '아무도 안 온 전민동': 'mire', '대전천 거울길': 'ash' };
DS.scn = function (id) { return DS.SCENARIOS[id - 1]; };
DS.nextScn = function (save) { for (var i = 0; i < DS.SCENARIOS.length; i++) if (!save.cleared[DS.SCENARIOS[i].id]) return DS.SCENARIOS[i]; return null; };
// 5번은 주인공의 병과에 따라 합류하는 이가 다르다 (보상의 join / alt). 규칙은 그대로 두고, 맺음 글만 맞는 쪽을 내준다.
(function (s) {
  var base = s.outro;
  s.outroAlt = null;      // 글은 story2.js 가 준다 (story.js setScn 이 같은 셈으로 다시 건다)
  Object.defineProperty(s, 'outro', { enumerable: true, configurable: true, get: function () {
    var sv = DS.G && DS.G.save, h = sv && sv.chars && sv.chars[sv.hero], C = h && DS.CLASSES[h.cls], J = DS.CLASSES[s.reward.join];
    return C && J && s.reward.alt && (h.cls === s.reward.join || (C.master && C.fam === J.fam)) ? s.outroAlt : base;
  } });
})(DS.SCENARIOS[4]);
// 바닥 없는 갱도 (2.2.3: 끝없는 층 — 반복해 키를 다지는 곳). 층마다 벽에 옛 광부의 글이 있다 (DS.LORE.pit — 1~10층)
//   적 레벨 = PIT.L0 + PIT.dL × 층 (100 에서 멈춘다) · 세기 = 0.95 × (k0 + dk × 층, 30층까지), 그 위로는 층마다 힘 배율이 곧게 오른다 (1 + over × 넘은 층 — 지수가 아니다. 500층도 유한).
//   경험치는 PIT.xpK 배 (골드 · 드랍은 그대로 — 들판 무리보다 질긴 적을 상대로 들판만큼 키가 자라게, 봇으로 맞춤).
//   5층마다 「수문장 층」(갱도지기가 더 질기고 무리가 하나 더), 10층마다 「밑바닥 층」(더 질기고 세다 · 첫 돌파에 높은 굴림 유니크).
//   지도는 네 틀(hall · fort · gate · hall)을 돌려 쓰고, 층 번호로 씨앗이 달라 기둥·벽 자리가 바뀐다. 적 구성도 층 번호로 (세 묶음씩 돌고, 깊을수록 섞인다)
// 5.3.0 「층마다 더 세게」: 예전에는 30층(적 레벨 100)을 넘으면 층마다 처음 세기의 3%씩만 더해져, 깊이 갈수록 한 층의 차이가 흐려졌다 (60층 → 61층 +1.6%).
//   이제 30층까지는 레벨에 더해 층마다 dk 씩, 그 뒤로는 층마다 pow 배씩 곱해진다 (체력 · 공격 모두 — 늘 같은 비율로 세진다). over0 = 예전 식 (옛 기록을 옮길 때만 쓴다)
//   capL = 적 레벨이 닿는 끝 (110 = 11단 Lv10 — 30층부터 35층까지 한 층에 두 레벨씩 11단으로 올라선다). 힘의 곱(pow)은 그대로 30층 뒤부터
DS.PIT = { L0: 41, dL: 2, cap: 100, capL: 110, k0: 2.2, dk: 0.015, pow: 1.05, over0: 0.03, over: 0.03, xp: 0.04, xpK: 2.2, gold: [500, 85], boss5: { hp: 1.3, atk: 1.1 }, boss10: { hp: 1.6, atk: 1.2 }, ticketEvery: 25, max: 99999 };      // k0 · dk: 층의 기본 세기 (봇이 닿은 진짜 부대로 재어 권장이 적 레벨 가까이 오게 — 열 가문 · 가문원이 함께 싸우는 2.2 부대 기준)
var PIT_MOBS = [['skeleton', 'golem', 'darkMage'], ['ghost', 'darkKnight', 'darkPriest'], ['demon', 'gargoyle', 'imp'], ['lizard', 'golem', 'skelArcher'], ['mummy', 'scorpion', 'darkMage'], ['iceGolem', 'salamander', 'demon']];
var PIT_LAY = ['hall', 'fort', 'gate', 'hall'], PIT_TH = ['ruins', 'nether', 'blood'];
DS.pitFloor = function (f) { f = Math.round(+f || 1); return Math.max(1, Math.min(DS.PIT.max, isFinite(f) ? f : 1)); };
DS.pitL = function (f) { var P = DS.PIT; f = DS.pitFloor(f); return Math.min(P.capL || P.cap, P.L0 + P.dL * f); };      // 적 레벨 (5.3.0: 100 을 넘어 11단까지)
DS.pitOver = function (f) { var P = DS.PIT; f = DS.pitFloor(f); return Math.max(0, f - Math.ceil((P.cap - P.L0) / P.dL)); };      // 레벨 100 을 넘어선 층 수
DS.pitK = function (f) { var P = DS.PIT; f = DS.pitFloor(f); var capF = Math.ceil((P.cap - P.L0) / P.dL); return (1 + (P.dk / P.k0) * Math.min(f, capF)) * Math.pow(P.pow || 1, DS.pitOver(f)); };      // 힘 배율 (층마다 조금씩 · 100 넘은 층은 곱으로)
// 옛 기록(5.2.0 까지의 식으로 깬 층)을 같은 세기의 새 층으로: 그 층보다 세지 않은 가장 깊은 새 층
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
// 시나리오 보상 골드: 15번까지는 옛 곡선, 그 뒤로는 판마다 SCN_GOLD.step 씩만 오른다 (r12 경제 — 15판 뒤 증가율을 눕힌다)
DS.SCN_GOLD = { knee: 15, step: 200 };
DS.scnGold = function (s) { if (s.pit) return Math.round(DS.PIT.gold[0] + DS.PIT.gold[1] * s.pit); var K = DS.SCN_GOLD, n = Math.min(s.id, K.knee); return Math.round(150 + 60 * Math.pow(n, 1.55)) + Math.max(0, s.id - K.knee) * K.step; };

// 5.34.0 (주인 결정) 긴 던전: 시나리오의 싸움터는 세로 DS.SCN_LONG.h 칸이다 (예전 20칸). 갱도의 굴은 예전 그대로 20칸.
//   예전 그림의 세로 자리(가운데 4 ~ 16 줄)를 Y() 로 늘려 놓는다: 보스의 방(위 네 줄)과 출발 자리(아래 네 줄)는 그대로, 그 사이가 길어진다.
//   탁 트인 싸움터에는 가로막는 줄(gates)을 두어 방처럼 나눈다. 길은 그 줄을 뚫고 지난다. 초소 무리는 posts 줄에 선다 (DS.scnPosts).
var SW = 13, SH0 = 20;
DS.SCN_LONG = { h: 36, posts: 5, postsEarly: 3, chest: { from: 3, gold: 6 } };      // chest (5.40.0 보물 지기): from 번 시나리오부터 궤짝 흉내쟁이 하나, 골드는 그 배
// 갱도의 굴과 마지막 싸움(30번 · 제 싸움터가 따로 있다 — final.js)은 예전 그대로 20칸
DS.scnH = function (s) { return !s || s.pit || s.boss === 'herald' ? SH0 : Math.max(SH0, Math.round(+DS.SCN_LONG.h || SH0)); };
// 초소 무리가 서는 줄 (아래에서 위로). 예전 20칸: 13 · 9 · 7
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
      // 두 물길을 건너는 다리. 위쪽은 넓은 다리 하나, 아래쪽은 양 갈래 나무다리.
      border('w');
      [Y(7), Y(13)].forEach(function (row, lower) {
        rect(1, row - 1, 11, row + 1, 'w');
        if (lower) { rect(2, row - 1, 3, row + 1, '='); rect(9, row - 1, 10, row + 1, '='); }
        else rect(5, row - 1, 7, row + 1, '=');
      });
      rect(2, Y(9), 3, Y(11), 'f'); rect(9, Y(9), 10, Y(11), 'f');
      break;
    case 'gallery':
      // 두 전망 난간 사이에 빈 승강로. 종의 십자 공격은 위층에서 대각선으로 피한다.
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
  // 출발 자리와 보스 자리는 비운다
  var floorCh = base === 'v' ? '_' : base;
  function clr(x, y) { var c = g[y][x]; if ((BLOCK[c] || c === 'L' || c === 's') && !(c === 'p' && L === 'gate')) g[y][x] = floorCh; }
  for (y = SH - 4; y < SH; y++) for (x = 3; x <= 9; x++) clr(x, y);
  for (y = 1; y <= 3; y++) for (x = 4; x <= 8; x++) clr(x, y);
  // 5.34.0 방을 나누는 줄 (긴 싸움터 · 탁 트인 곳만): 초소 줄 사이 두 곳을 가로막고, 길이 지나는 자리만 세 칸 열어 둔다 (아래의 길이 뚫는다)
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
  // 아래에서 위로 반드시 이어지는 길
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
// 길이 이어졌는지 확인하고, 끊겼으면 세로로 뚫는다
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
// r44: 대장 병과마다의 초반 배율 (DS.TUNE_C[병과][판] — 예전에는 법사만 DS.TUNE_M). 없으면 0 (시나리오 배율 그대로)
DS.tuneFor = function (heroCls, id) { var T = DS.TUNE_C && DS.TUNE_C[heroCls]; if (!T && heroCls === 'mag') T = DS.TUNE_M; return (T && T[id]) || 0; };
// r44 대열: 시나리오 출발 자리(앞줄부터)를 버티는 힘 순서로 나눠 준다 — 튼튼한 이·도발하는 방패가 앞줄, 멀리 쏘는 이·고치는 이는 뒷줄.
//   첫 가문을 열 병과 가운데 고르면서(궁병·법사·승려 대장) 대장이 늘 맨 앞 가운데에 서서 먼저 쓰러지던 것. 사양의 순서(선두·선택)는 그대로, 자리만 바꾼다.
//   돌려주는 것: specs 와 같은 길이의 [x, y] 목록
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
// 시나리오 전투 준비물: 지형, 적, 출발 자리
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
  // 5.40.0 보물 지기: 긴 던전의 가운데 방 구석에 궤짝 흉내쟁이(갱도의 그 몬스터) 하나가 숨어 있다.
  //   잡지 않아도 이긴다 (목표는 보스). 자고 있어서 직접 눌러 때려야 싸움이 붙는다: 들를지 말지는 고르는 몫이고, 잡으면 골드가 쏟아진다.
  //   봇 40판: 깨어서 끼어들게 두면 쓰러짐 3.3 → 5.2, 자동 사냥이 달려들게 두면 전멸 153 → 204. 그래서 재웠다 (난이도를 올리지 않는다).
  //   자리는 가운데 초소의 맞은편 벽 쪽, 초소보다 두 줄 위. 길과 이어진 빈 칸을 찾지 못하면 두지 않는다.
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
  // 5.43.0 방의 흔적: 초소 사이의 방 구석에 소품 하나씩 (roomprops.js · 그림뿐이라 길과 싸움에 닿지 않는다 · 따로 굴린 씨앗이라 적의 자리는 그대로다)
  var decor = long && s.boss && s.boss !== 'herald' && !s.pit && !s.gen && DS.scnProps ? DS.scnProps(g, posts.slice(0, nPost), units, s.id, s.theme) : [];
  return { map: rowsOf(g), theme: s.theme, units: units, start: start, objective: objective, waves: waves, mk: mk, seed: (s.boss === 'herald' ? 30 : s.id) * 13 + 1, h: SH, posts: posts.slice(0, nPost), decor: decor };
};
// 보상 적용. 돌려주는 값: 화면에 보여 줄 목록
// 2.2.4: 시나리오로 가문이 합류하던 길(DS.joinOf · DS.joinPlan · DS.startSwap)은 걷었다. 보상의 join 은 이제 「처음 깨면 모집권 한 장 더」와 이야기(5번 맺음 글)만 읽는다
// 2.2.4: 처음 깰 때의 영웅 모집권 — 열 번째마다 한 장 + 예전에 가문이 합류하던 시나리오(보상의 join)는 한 장 더 (가문은 이제 영웅관에서만 연다 · 여는 빠르기를 예전과 비슷하게)
DS.JOIN_TICKET = 1;
// 시험 · 시뮬레이션용: 닫힌 가문을 예전 합류 차례(이야기 차례 — 보상의 join · alt)로 n 곳 연다 (가주는 등급 g, 기본 희귀). 돌려주는 것: 연 가문들
DS.houseOpenN = function (save, n, g) {
  var order = []; DS.SCENARIOS.forEach(function (x) { var r = x.reward || {}; [r.join, r.alt].forEach(function (k) { if (k && order.indexOf(k) < 0) order.push(k); }); });
  Object.keys(DS.CLASSES).forEach(function (k) { if (!DS.CLASSES[k].master && order.indexOf(k) < 0) order.push(k); });
  var out = []; order.forEach(function (k) { if (out.length < n && DS.closedCls(save).indexOf(k) >= 0) out.push(DS.houseOpen(save, k, null, g || 3)); });
  return out;
};
DS.scnTickets = function (s) { if (!s || s.pit || s.gen) return 0; return (s.id % (DS.TICKET_EVERY || 10) === 0 ? 1 : 0) + (s.reward && s.reward.join ? (DS.JOIN_TICKET || 0) : 0); };
// 2.2.3 갱도 층을 깼다: 최고 층(save.pitBest) · 지금 층(save.pitCur) · 처음 깬 층이면 보너스 골드(층 골드만큼 한 번 더), PIT.ticketEvery 층마다 처음 깰 때 모집권 한 장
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
// 처음 깰 때와 새 세대의 첫 도전, 거래나 도전 조건의 보너스는 그대로 둔다.
// 반복 돌파 골드만 조정한다. 깊은 층에서 더 적게 받는 역전이 없도록 층수와 함께 완만히 오른다.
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
  // 2.2.4: 시나리오를 깨도 가문은 오지 않는다 — 가문은 영웅관에서 그 병과의 영웅이 와야 열린다 (DS.recruitHero · DS.houseOpen). out.joins 는 늘 비어 있다 (옛 결과 창 칸)
  if (r.items) for (var k in r.items) { save.items[k] = (save.items[k] || 0) + r.items[k]; out.items[k] = r.items[k]; }
  if (r.gear && DS.gear(r.gear)) { if (DS.lootPut) DS.lootPut(save, r.gear, { at: s.name }); else save.gear[r.gear] = (save.gear[r.gear] || 0) + 1; out.gear = r.gear; }      // 2.1.0: 정해진 보상 전설 (맹세의 검 · 용뼈 창 — 옛 유물 자리)
  if (r.crest) { out.crest = !save.crest; save.crest = true; }      // 2.3.2: 대가 끊겨 다시 깨도 깃대는 이미 있다 (다시 「얻었다」고 하지 않는다)
  return out;
};
// 2.3.2 대가 끊기면 이야기는 처음으로: 깬 시나리오(save.cleared)를 모두 지운다 — 다음 시나리오 · 지도 표시 · 처음 깬 보상(골드 · 장비 · 모집권)은
//   모두 save.cleared 를 읽으니, 다시 깨면 처음 깬 보상을 또 받는다. 가문 · 사람 · 레벨 · 단 · 장비 · 가방 · 깃대 · 관 · 가계도 · 갱도 기록 · 본 막간(seen)은 그대로.
//   다음 세대의 장(endgame)이 진행 중이었으면 그 장도 닫힌다 (30번 맺음을 다시 보아야 장이 열린다) — 세대 수(eg.gen)는 그대로라 다음에 여는 장은 그다음 대.
//   save.runs = { n: 다시 시작한 수, best: 가장 멀리 간 시나리오 번호, hist: [{ c: 잃은 시나리오 수, top: 가장 뒤 번호, y: 가문력, tm: 플레이 초, g: 닫힌 장의 대(있으면) }] (많아야 20) }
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
