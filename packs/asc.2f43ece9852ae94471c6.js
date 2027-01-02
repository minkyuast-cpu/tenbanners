






var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var own = function (o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); };
DS.ASC = {};
DS.ASC_ORD = [];
DS.ASC_MIN = 100;      // 10단 Lv10
DS.ASC_N = 3;
DS.ASC_K = 1.45; DS.ASC_LEAN = 1.12; DS.ASC_G = 3;
DS.ASC_SUM = 2; DS.ASC_SUMH = 1.3; DS.ASC_SPD = 1.6;      // 2.28.3: 주 공격(공격 · 마법 가운데 큰 쪽)은 셋의 합 × ASC_SUM, HP 는 셋의 합 × ASC_SUMH — 11단 하나가 10단 Lv10 셋보다 세다
DS.ASC_UM = 1.8;      // 2.28.3: 11단 필살기 배율 — 10단 셋의 삼합기(4단계)보다 세다
DS.ASC_UB = { beats: [0, 0.3, 0.6, 1.0, 1.5], pre: 0.45, post: 0.6 };      // 2.28.3: 11단 필살기는 다섯 박자 — 세 사람의 몫으로 세 번, 크게 한 번, 여진 한 번
DS.ASC_HX = 2000;      // 대표 가문의 공훈
var CLS = ['inf', 'cav', 'fly', 'mar', 'pike', 'arc', 'cle', 'mon', 'mag', 'sha'];
var NM = { inf: '보병', cav: '기병', fly: '비병', mar: '해병', pike: '창병', arc: '궁병', cle: '승려', mon: '신관', mag: '법사', sha: '사교' };

var SHAPE = {
  inf:  [{ s: { tg: 'self', area: 'r2', side: 'enemy' }, m: 2.6, d: '둘레 2칸 적에게' }, { s: { tg: 'self', area: 'r3', side: 'enemy' }, m: 3.4, d: '둘레 3칸 적에게' }],
  cav:  [{ s: { tg: 'dir', len: 7, dash: true }, m: 2.7, d: '직선 7칸을 달려 꿰뚫는다.', d2: '길 위의 적에게' }, { s: { tg: 'dir', len: 9, dash: true }, m: 3.6, d: '직선 9칸을 달려 꿰뚫는다.', d2: '길 위의 적에게' }],
  fly:  [{ s: { tg: 'enemy', rng: [2, 6], leap: true, area: 'r1', back: 2 }, m: 2.9, d: '2~6칸 밖의 적에게 내리꽂아 그 둘레 1칸에', fx: 'dive' }, { s: { tg: 'enemy', rng: [2, 7], leap: true, area: 'r2', back: 3 }, m: 3.6, d: '2~7칸 밖의 적에게 내리꽂아 그 둘레 2칸에', fx: 'dive' }],
  mar:  [{ s: { tg: 'dir', len: 6 }, m: 2.7, d: '직선 6칸에' }, { s: { tg: 'dir', len: 8, fan: true }, m: 3.3, d: '직선 8칸으로 퍼지는 부채꼴에' }],
  pike: [{ s: { tg: 'tile', rng: [1, 3], area: 'cross' }, m: 2.6, d: '3칸 안 한 곳에서 십자로 솟는 창끝,' }, { s: { tg: 'tile', rng: [1, 4], area: 'cross' }, m: 3.4, d: '4칸 안 한 곳에서 십자로 솟는 창끝,' }],
  arc:  [{ s: { tg: 'dir', len: 6, fan: true }, m: 2.5, d: '부채꼴 6칸에' }, { s: { tg: 'dir', len: 8, fan: true }, m: 3.3, d: '부채꼴 8칸에' }],
  cle:  [{ s: { tg: 'enemy', rng: [1, 1], fist: true }, m: 4.2, hits: 4, d: '붙은 적을 네 번 친다. 모두', fx: 'fist' }, { s: { tg: 'enemy', rng: [1, 1], fist: true }, m: 6.0, hits: 6, d: '붙은 적을 여섯 번 친다. 모두', fx: 'fist' }],
  mon:  [{ s: { tg: 'self', area: 'r3', side: 'enemy' }, m: 2.3, d: '둘레 3칸 적에게' }, { s: { tg: 'self', area: 'r4', side: 'enemy' }, m: 2.2, d: '내 둘레 4칸 안의 적에게' }],
  mag:  [{ s: { tg: 'tile', rng: [2, 6], area: 'r2' }, m: 2.6, d: '2칸 반경에' }, { s: { tg: 'tile', rng: [2, 7], area: 'r3' }, m: 3.4, d: '3칸 반경에' }],
  sha:  [{ s: { tg: 'tile', rng: [1, 5], area: 'ring', r0: 2 }, m: 2.6, d: '가운데를 비운 테 모양(2~3칸)에' }, { s: { tg: 'self', area: 'ring', r0: 2, side: 'enemy' }, m: 3.4, d: '내 둘레의 큰 테(2~3칸)에' }]
};

var MAIN = {
  inf:  { dm: {}, k: 0.9, add: [{ t: 'taunt', dur: 8 }, { t: 'buff', s: 'shd', m: 0.8, stat: 'atk', dur: 10, to: 'self' }], w: '물리', d: '맞은 적은 8초 동안 나를 노리고, 내게 보호막.', fx: 'shield', ic: 'shieldbash' },
  cav:  { dm: {}, k: 0.9, add: [{ t: 'chain', n: 3, r: 2, m: 0.6 }], w: '물리', d: '번개가 곁의 적 셋에게 옮겨 간다 (60%).', fx: 'thunder', ic: 'bolt' },
  fly:  { dm: { vs: 'mark', vx: 1.5 }, k: 0.95, add: [{ t: 'status', s: 'mark', dur: 10, p: 20 }], w: '물리', x: '표식이 있으면 1.5배', d: '표식을 남긴다.', fx: 'wind', ic: 'dive' },
  mar:  { dm: { type: 'magic', stat: 'atk' }, k: 0.95, add: [{ t: 'knock', n: 2 }, { t: 'status', s: 'wet', dur: 14 }], w: '물', d: '두 칸 밀어내고 젖게 한다.', fx: 'water', ic: 'wave' },
  pike: { dm: { vs: 'slow', vx: 1.4 }, k: 0.95, add: [{ t: 'status', s: 'slow', dur: 8 }], w: '물리', x: '둔화된 적에게 1.4배', d: '둔화.', fx: 'thrust', ic: 'skewer' },
  arc:  { dm: { vs: 'low', vx: 1.5 }, k: 0.95, add: [], w: '물리', x: '체력이 절반 아래면 1.5배', d: '', fx: 'arrowRain', ic: 'volley' },
  cle:  { dm: { type: 'magic', stat: 'mix' }, k: 0.95, add: [{ t: 'gauge', v: -50 }], w: '기공', d: '행동 게이지를 크게 깎는다.', fx: 'palm', ic: 'fist' },
  mon:  { dm: { type: 'holy' }, k: 0.95, add: [{ t: 'aura', r: 2, m: 1.0 }], w: '신성', x: '잔상, 짙은 그늘에게 1.5배', d: '둘레 2칸 아군을 고친다.', fx: 'holy', ic: 'sun' },
  mag:  { dm: { type: 'magic', vs: 'burn', vx: 1.3 }, k: 0.95, add: [{ t: 'status', s: 'burn', dur: 8, p: 3 }], w: '불', x: '화상 입은 적에게 1.3배', d: '화상.', fx: 'fire', ic: 'flame' },
  sha:  { dm: { type: 'magic', drain: 0.4 }, k: 0.9, add: [{ t: 'status', s: 'poison', dur: 10, p: 4 }], w: '흑마법', x: '준 피해의 40%를 되찾는다', d: '중독.', fx: 'dark', ic: 'drain' }
};

var RIDER = {
  inf:  { add: [{ t: 'buff', s: 'def', p: 30, dur: 12, to: 'ally', r: 2 }], d: '둘레 2칸 아군 방어 +30% (12초).' },
  cav:  { add: [{ t: 'buff', s: 'quick', p: 40, dur: 12, to: 'self' }], d: '내 행동 소모 −40% (12초).' },
  fly:  { add: [{ t: 'knock', n: 1 }, { t: 'buff', s: 'atk', p: -20, dur: 10 }], d: '한 칸 밀어내고 적 공격 −20% (10초).' },
  mar:  { add: [{ t: 'pull', n: 1 }, { t: 'status', s: 'slow', dur: 8 }], d: '한 칸 끌어오고 둔화.' },
  pike: { add: [{ t: 'buff', s: 'ctr', p: 80, dur: 12, to: 'self' }], d: '12초 동안 나를 때린 적을 되찌른다.' },
  arc:  { add: [{ t: 'status', s: 'mark', dur: 12, p: 25 }], d: '표식 (받는 피해 +25%, 12초).' },
  cle:  { add: [{ t: 'mend', r: 4, m: 1.4 }], d: '4칸 안에서 가장 다친 아군 하나를 고친다.' },
  mon:  { add: [{ t: 'cleanse', to: 'ally', r: 3 }, { t: 'ward', r: 4, m: 1.4 }], d: '둘레 3칸 아군의 상태 이상을 풀고, 가장 다친 아군에게 보호막.' },
  mag:  { add: [{ t: 'buff', s: 'def', p: -25, dur: 12 }], d: '적 방어 −25% (12초).' },
  sha:  { add: [{ t: 'summon', type: 'm_skeleton', n: 1, dur: 30, k: 0.9, ka: 1.2, kh: 1.25, kd: 1.4, cap: 3 }, { t: 'status', s: 'poison', dur: 8, p: 3 }], d: '망령 병사 하나를 부른다 (셋까지, 30초). 중독.' }
};
DS.ASC_SHAPE = SHAPE; DS.ASC_MAIN = MAIN; DS.ASC_RIDER = RIDER;
function cp(o) { return JSON.parse(JSON.stringify(o)); }
function r2(v) { return Math.round(v * 100) / 100; }
function pc(m) { return Math.round(m * 100) + '%'; }

function mkSkill(sh, mn, rd, big) {
  var S = SHAPE[sh][big ? 1 : 0], M = MAIN[mn], R = RIDER[rd], o = cp(S.s), eff = [], m = S.m * M.k * (big ? DS.ASC_UM : 1), i;
  if (S.hits) { var per = r2(m / S.hits); for (i = 0; i < S.hits; i++) { var dd = cp(M.dm); dd.t = 'dmg'; dd.m = per; eff.push(dd); } }
  else { var d0 = cp(M.dm); d0.t = 'dmg'; d0.m = r2(m); eff.push(d0); }
  M.add.forEach(function (e) { eff.push(cp(e)); });
  R.add.forEach(function (e) { eff.push(cp(e)); });
  if (big) {      // 2.28.3: 다섯 박자 (박자마다 대상을 다시 잰다)
    var UB = DS.ASC_UB; eff.forEach(function (e) { e.b = 3; });
    [0, 1, 2, 4].forEach(function (b) { var dx = cp(M.dm); dx.t = 'dmg'; dx.m = r2(m * (b === 4 ? UB.post : UB.pre)); dx.b = b; eff.push(dx); });
    o.beats = UB.beats.slice();
  }
  o.eff = eff; o.fx = S.fx || M.fx; o.ic = M.ic; o.grand = 1; o.asc = 1;
  if (big) { o.tick = 40; o.mp = 0; o.ult = true; } else { o.mp = 24; o.tick = 45; o.cd = 4; }
  var head = S.d + (S.d2 ? ' ' + S.d2 : '') + ' ' + M.w + ' ' + pc(m) + (M.x ? ' (' + M.x + ')' : '') + '.';
  if (big) head = (S.hits ? '붙은 적을 ' + M.w + ' ' + pc(m * DS.ASC_UB.pre) + '씩 세 번 치고, ' + ({ 4: '네', 6: '여섯' }[S.hits] || S.hits) + ' 번 몰아쳐 모두 ' : S.d + (S.d2 ? ' ' + S.d2 : '') + ' ' + M.w + ' ' + pc(m * DS.ASC_UB.pre) + '씩 세 번, 크게 ') + pc(m) + (M.x ? ' (' + M.x + ')' : '') + ', 여진 ' + pc(m * DS.ASC_UB.post) + '.';
  o.desc = [head, M.d, R.d].filter(Boolean).join(' ');
  return o;
}
DS.ascMkSkill = mkSkill;

DS.ascSweep = function (sim, u, S) {
  if (!S || !S.asc || !S.ult || S.area !== 'r4') return null;
  var tiles = sim.areaTiles(u, S, u.x, u.y);
  var ids = sim.victims(u, S, tiles).filter(function (v) { return v.side !== 'neutral'; }).map(function (v) { return v.id; });
  return { target: ids.length ? {} : null, ids: ids, label: ids.length ? ids.length + '명' : '4칸 안',
    hint: ids.length ? '둘레 4칸 안의 적 ' + ids.length + '명' : '적이 4칸 안에 들어오면 쓸 수 있다' };
};
function idOf(key) { return key.split('+').join(''); }

function statOf(cs, lean) {
  var X = cs.map(function (c) { return DS.CLASSES[DS.RISE_OF[c]]; }), base = {}, grow = {}, raw = {};
  ['hp', 'mp', 'atk', 'def', 'mag', 'res'].forEach(function (st) {
    var v = X.map(function (x) { return x.base[st] + x.grow[st] * 99; }), g = X.map(function (x) { return x.grow[st]; });
    var mx = Math.max.apply(null, v), av = v.reduce(function (a, b) { return a + b; }, 0) / v.length;
    var v101 = (0.6 * mx + 0.4 * av) * DS.ASC_K * (st === lean ? DS.ASC_LEAN : 1);
    if (st === 'hp' || st === 'mp') v101 = Math.max(v101, v.reduce(function (a, b) { return a + b; }, 0) * DS.ASC_SUMH);
    grow[st] = r2(Math.max.apply(null, g) * DS.ASC_G);
    raw[st] = v101;
  });

  var O = X.reduce(function (a, x) { return a + Math.max(x.base.atk + x.grow.atk * 99, x.base.mag + x.grow.mag * 99); }, 0) * DS.ASC_SUM, top = Math.max(raw.atk, raw.mag), f = top > 0 ? O / top : 1;
  if (f > 1) { raw.atk *= f; raw.mag *= f; }
  for (var k in raw) base[k] = r2(raw[k] - grow[k] * 100);
  return { base: base, grow: grow, X: X };
}

var WPN = { inf: 'gsword', cav: 'spear', fly: 'spear', mar: 'trident', pike: 'halberd', arc: 'lbow', cle: 'gaunt', mon: 'orb', mag: 'orb', sha: 'sstaff' };
var HEAD = { inf: 'horned', cav: 'helm', fly: 'horned', mar: 'crown', pike: 'horned', arc: 'hood', cle: 'circlet', mon: 'mitre', mag: 'wizhat', sha: 'darkhood' };      // 머리 = 둘째(주피해) 병과의 꼴
var WSET = { gsword: 1, sword: 1, shield: 1, spear: 1, trident: 1, halberd: 1, lbow: 1, bow: 1, gaunt: 1, orb: 1, sstaff: 1, cross: 1, staff: 1, mace: 1, wand: 1 };
function mkLook(role) {
  var L = DS.RISE_ART && DS.RISE_ART.look; if (!L) return null;
  var bc = role.filter(function (c) { return L['x' + c]; })[0] || 'inf', B = L['x' + bc][2];
  var wc = role.filter(function (c) { return c !== bc; })[0], items = B[2].filter(function (it) { return !WSET[it] && !/^aura|^mwing/.test(it); });
  var head = HEAD[role[1]] || B[0];
  var w = WPN[wc] || WPN[bc]; if (bc === 'cle') w = 'gaunt';
  items = ['aura3', 'mwing2'].concat(items, [w]); if (bc === 'inf' && wc !== 'arc') items.push('shield');
  var P1 = DS.TRIO_PAL || {}, p = cp(B[3]), a = P1[role[0]], b = P1[role[1]], c = P1[role[2]];
  if (a) { p.a = a[0]; p.A = a[2]; p.u = a[1]; p.U = a[0]; }      // 갑옷 · 옷 = 첫째(모양) 병과의 빛
  if (b) { p.q = b[0]; p.Q = b[2]; p.m = b[1]; p.M = b[0]; }      // 망토 · 쇠붙이 = 둘째(주피해)
  if (c) { p.Y = c[1]; p.b = c[0]; p.w = c[1]; p.c = c[1]; p.C = c[0]; p.x = c[1]; }      // 빛 · 날개 · 띠 = 셋째(덧효과)
  p.h = p.h || '#f6cf57'; p.H = p.H || '#c08f2c'; p.i = p.i || '#ffffff'; p.I = p.I || '#f6cf57';
  if (!p.l) p.l = '#fff6dc'; if (!p.o) p.o = '#6f4a2c'; if (!p.z) p.z = '#0f0c18';
  return [head, B[1], items, p];
}
DS.ascMkLook = mkLook;

function hx(c) { var n = parseInt(String(c).slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
function hs(r) { return '#' + r.map(function (v) { v = Math.max(0, Math.min(255, Math.round(v))); return (v < 16 ? '0' : '') + v.toString(16); }).join(''); }
function dk(c, f) { return hs(hx(c).map(function (v) { return v * (1 - (f || 0.38)); })); }
function lt(c, f) { return hs(hx(c).map(function (v) { return v + (255 - v) * (f || 0.5); })); }
var K_CLOTH = [3, 9, ['hqqqqqqh', 'hqQqqQqh', 'hbbbbbbh']], K_HEAD = [10, 4, ['.kmMk', 'kmmhk']], K_CAPE = [0, 6, ['..kq', '.kqq', 'kqQk']], K_LANCE = [9, 7, ['iiiiiiw']], K_CROWN = [5, 0, ['i..i', 'irii']], K_HORN = [14, 1, ['.w', 'w.']],
    K_WING2 = [0, 0, ['k', 'wk', 'wwk', 'wwwk', 'kwmwk', 'kwmmk', '.kwmk', '..kw']];
var H_WING = [0, 3, ['kk..........kk', 'khk........khk', 'khhk......khhk']], H_BAND = [1, 6, ['b............b', '.b..........b.']], H_SPEAR = [11, 0, ['w', 'w', 'o', 'o', 'o']], H_TAIL = [5, 13, ['kTTTTk', 'kTkkTk', '.k..k.']], H_CROWN = [6, 0, ['i..i', 'iiii']];
function over(rows, pats) {
  var g = rows.map(function (r) { return r.split(''); });
  pats.forEach(function (p) { p[2].forEach(function (r, dy) { for (var dx = 0; dx < r.length; dx++) { var y = p[1] + dy, x = p[0] + dx; if (r[dx] !== '.' && g[y] && x >= 0 && x < g[y].length) g[y][x] = r[dx] === '_' ? '.' : r[dx]; } }); });
  return g.map(function (r) { return r.join(''); });
}
function lkOf(L, role) {
  var base = mkLook(role) || ['helm', 'armor', [], {}], p = cp(base[3]);
  p.a = L.a; p.A = dk(L.a); p.u = lt(L.a, 0.35); p.U = L.a;
  p.q = L.q; p.Q = dk(L.q);
  p.m = L.m; p.M = dk(L.m, 0.3); p.w = lt(L.m, 0.6); p.g = L.b;
  p.b = L.b; p.B = dk(L.b); p.i = L.b; p.I = dk(L.b, 0.25); p.r = L.b; p.R = dk(L.b);
  p.Y = L.Y; p.c = L.Y; p.C = dk(L.Y, 0.3); p.x = L.Y;
  var items = ['aura3'];
  if (L.wing === 2) items.push('mwing2'); else if (L.wing === 1) items.push('mwing');
  if (L.cape) items.push('cape'); if (L.scarf) items.push('scarf');
  items.push(L.wpn); if (L.sh && L.wpn !== 'bow' && L.wpn !== 'lbow') items.push('shield');
  var look = [L.head, L.body, items, p], out = { look: look, art: null, pix: null };
  var P = DS.SPRP, RAW = P && P.RAW;
  if (L.k === 'horse') {
    out.art = { kind: 'cav', H: { c: L.mc, mane: L.mm, cloth: L.q, trim: L.b, helm: L.m, horn: L.horn ? L.b : 0, wings: L.wing ? L.mm : 0 } };
    if (RAW && RAW.knight) out.pix = [over(RAW.knight, [K_CROWN, K_CAPE, K_CLOTH, K_HEAD, K_LANCE].concat(L.wing ? [K_WING2] : []).concat(L.horn ? [K_HORN] : []).concat([[0, 0, P.ITEM.aura3[2]]])),
      { a: L.a, A: dk(L.a), h: L.mc, H: dk(L.mc), m: L.mm, M: dk(L.mm), q: L.q, Q: dk(L.q), b: L.b, i: L.m, r: L.b, w: lt(L.mm, 0.4), Y: L.Y }];
  } else if (L.k === 'peg' || L.k === 'dragon' || L.k === 'hawk') {
    var F = L.k === 'dragon' ? { mount: 'dragon', c: L.mc, wing: L.mm, belly: lt(L.mc, 0.6), eye: L.Y, horn: L.b, cr: L.mm }
      : L.k === 'hawk' ? { mount: 'hawk', c: L.mc, w: L.mm, cr: L.b, wing: L.mm }
      : { mount: 'peg', c: L.mc, mane: L.mm, w: L.mm, horn: L.horn ? L.b : 0 };
    out.art = { kind: 'fly', F: F };
    if (RAW && RAW.hawk) out.pix = [over(RAW.hawk, [H_CROWN, H_WING, H_BAND, H_SPEAR, H_TAIL, [0, 0, P.ITEM.aura3[2]]]),
      { a: L.a, A: dk(L.a), b: L.b, h: L.mc, H: dk(L.mc), y: lt(L.mc, 0.6), T: L.mm, i: L.b, w: lt(L.m, 0.5), Y: L.Y, o: '#6f4a2c' }];
  }
  return out;
}
DS.ASC_ART = DS.ASC_ART || {};


DS.ascAdd = function (key, e) {
  if (!e || typeof key !== 'string' || own(DS.ASC, key)) return;
  var cs = key.split('+'); if (cs.length !== 3 || cs.some(function (c) { return CLS.indexOf(c) < 0 || !DS.RISE_OF || !DS.CLASSES[DS.RISE_OF[c]]; })) return;
  var role = (e.role instanceof Array && e.role.slice().sort().join('+') === key) ? e.role.slice() : cs.slice();
  var id = idOf(key), zc = 'z' + id, st = statOf(cs, e.lean), X0 = DS.CLASSES[DS.RISE_OF[role[0]]];
  var sk = mkSkill(role[0], role[1], role[2], false), ul = mkSkill(role[2], role[0], role[1], true);
  sk.name = e.sk; ul.name = e.ul; ul.fl = e.ulfl || ''; sk.zk = key; ul.zk = key;
  if (e.fx) sk.fx = e.fx; if (e.ufx) ul.fx = e.ufx; if (e.ic) sk.ic = e.ic; if (e.uic) ul.ic = e.uic;      // 2.28.2 이름에 맞춘 기술 그림 (효과는 그대로)
  DS.SKILLS['zs_' + id] = sk; DS.SKILLS['uz_' + id] = ul;
  var spd = r2(Math.max.apply(null, st.X.map(function (x) { return x.spd || 1; })) * DS.ASC_SPD);      // 2.28.3: 세 몸이 하던 일을 한 몸이 — 더 빨리 움직인다
  var C = { name: e.t, short: e.t, asc: key, start: 11, kind: X0.kind, mt: X0.mt, master: true, tiers: [e.t], base: st.base, grow: st.grow, spd: spd, mv: X0.mv, rng: X0.rng.slice(), atk: X0.atk, dtype: X0.dtype,
    skills: [['zs_' + id, 11]], aura: (DS.TRIO_PAL && DS.TRIO_PAL[role[2]] ? DS.TRIO_PAL[role[2]][1] : '#ffffff'), kit: {}, blurb: e.fl || '', role: role, lean: e.lean };
  DS.CLASSES[zc] = C;
  DS.CLS_GEAR[zc] = DS.CLS_GEAR[role[0]]; if (DS.GEAR_ALSO && DS.GEAR_ALSO[role[0]]) DS.GEAR_ALSO[zc] = DS.GEAR_ALSO[role[0]];
  DS.FLAG[zc] = DS.FLAG[role[0]]; if (DS.ORDER && DS.ORDER[role[0]]) DS.ORDER[zc] = DS.ORDER[role[0]];
  if (DS.RISE_BASE) DS.RISE_BASE[zc] = role[0];
  var P = DS.SPRP, LK = null;
  try { LK = e.lk && e.lk.head ? lkOf(e.lk, role) : null; } catch (x) { LK = null; }
  var lk = LK ? LK.look : mkLook(role);
  if (lk && DS.LOOKP) DS.LOOKP[zc + '_11'] = lk;
  if (LK && LK.art) DS.ASC_ART[zc + '_11'] = LK.art;
  if (lk && P && DS.SPR) { try { DS.SPR[zc + '_11'] = LK && LK.pix ? P.def(LK.pix[0], LK.pix[1]) : P.def(P.compose(lk[0], lk[1], lk[2]), lk[3]); } catch (x) { /* 그림이 없는 곳(시험 도구) */ } }
  if (LK && LK.art) { var MC = DS.CLASSES[DS.RISE_OF[LK.art.kind === 'cav' ? 'cav' : 'fly']]; if (MC) { C.kind = MC.kind; C.mt = MC.mt; C.mv = Math.max(C.mv || 0, MC.mv || 0); } }      // 탈것을 탄 모습이면 움직임도 탈것대로
  DS.ASC[key] = { key: key, id: id, cls: zc, t: e.t, fl: e.fl || '', role: role, lean: e.lean, sk: 'zs_' + id, ul: 'uz_' + id, sn: e.sk, un: e.ul, ulfl: e.ulfl || '', say: e.say || '', cs: cs };
  DS.ASC_ORD.push(key);
};
DS.ascKey = function (cls3) { var a = (cls3 || []).slice().sort(); return a.length === 3 ? a.join('+') : ''; };
DS.ascOf = function (w) { return DS.ascOk && DS.ascOk(w) ? DS.ASC[w.tk] : null; };


DS.ASC_UX = { mp: 30, cd: 10, tick: 45 };

DS.ascUltJob = function (S) { var a = S && S.ult && S.asc && DS.ASC[S.zk]; return a ? a.t : ''; };
DS.ascUltOk = function (id) { return typeof id === 'string' && own(DS.SKILLS, id) && !!DS.SKILLS[id].ult && !DS.SKILLS[id].weaponUlt && !DS.SKILLS[id].zk; };
DS.ascUltSk = function (id) {      // 필살기 → 기술로 쓰는 짝 (xu_<필살기>)
  if (!DS.ascUltOk(id)) return null;
  var k = 'xu_' + id; if (own(DS.SKILLS, k)) return k;
  var U = DS.SKILLS[id], S = JSON.parse(JSON.stringify(U)); ['ult', 'cls', 'rise', 'of', 'up', 'pk'].forEach(function (f) { delete S[f]; });
  S.mp = DS.ASC_UX.mp; S.cd = DS.ASC_UX.cd; S.tick = DS.ASC_UX.tick; S.asx = id;
  DS.SKILLS[k] = S; return k;
};
DS.ascUFix = function (a) {      // 저장된 필살기 셋을 고른다 (없으면 null)
  if (!Array.isArray(a)) return null;

  var o = a.slice(0, 3).map(function (x) {
    var id = DS.skAlias ? DS.skAlias(x) : x;
    return DS.ascUltOk(id) && DS.ultUp ? DS.ultUp(id, DS.ASC_MIN) : id;
  }).filter(DS.ascUltOk);
  return o.length ? o : null;
};
DS.ascUlts = function (w) {      // 그 사람이 가져온 필살기 셋 (옛 저장: 병과마다 첫 필살기)
  var A = w && DS.ASC[w.tk]; if (!A) return [];
  var a = Array.isArray(w.asU) ? w.asU.filter(DS.ascUltOk) : [];
  if (a.length < 3) A.cs.forEach(function (c) {
    if (a.some(function (id) { var b = DS.ULT_BASE && DS.ULT_BASE[id] || id; return DS.ULTS[b] && DS.ULTS[b].cls === c; })) return;
    var f = Object.keys(DS.ULTS).filter(function (k) { return DS.ULTS[k].cls === c && !(DS.ULT_BASE && DS.ULT_BASE[k]); })[0];
    if (f) { var u = DS.ultUp ? DS.ultUp(f, 100) : f; if (DS.ascUltOk(u)) a.push(u); }
  });
  return a.slice(0, 3);
};
DS.ascSkills = function (ch) {
  var A = DS.ASC[ch.tk];
  var base = {}, k; for (k in ch) base[k] = ch[k]; base.L = 100; delete base.tk;

  return [A.sk].concat(DS.ascUlts(ch).map(DS.ascUltSk).filter(Boolean), DS.charSkills(base), DS.ascKFix(ch.asK) || []).filter(function (id, i, a) { return id && a.indexOf(id) === i; });      // asK = 선대 맹주에게 이어받은 기술 (맨 뒤)
};


DS.ASC_KMAX = 40;
var KSET = null;
DS.ascKOk = function (id) {
  if (typeof id !== 'string' || id.length > 40) return false;
  if (/^xu_/.test(id)) return DS.ascUltSk(id.slice(3)) === id;
  if (!KSET) { KSET = {}; Object.keys(DS.CLASSES).forEach(function (c) { var C = DS.CLASSES[c]; (C.skills || []).forEach(function (q) { KSET[q[0]] = 1; }); for (var k in C.kit || {}) KSET[C.kit[k]] = 1; }); Object.keys(DS.ASC).forEach(function (k) { KSET[DS.ASC[k].sk] = 1; }); }
  return own(KSET, id) && own(DS.SKILLS, id) && !DS.SKILLS[id].ult;
};
DS.ascKFix = function (a) { if (!Array.isArray(a)) return null; var o = a.map(function (x) { return DS.skOld && typeof x === 'string' && !/^xu_/.test(x) && !own(DS.SKILLS, x) ? DS.skOld(x) : x; }).filter(function (x, i, b) { return DS.ascKOk(x) && b.indexOf(x) === i; }).slice(0, DS.ASC_KMAX); return o.length ? o : null; };

DS.ascKit = function (s, p, n) {
  if (!p) return []; var tk = own(DS.ASC, p.asT) ? p.asT : '', cls = p.snap && p.snap.cls || p.cls || '', up = Array.isArray(p.asK) ? p.asK : null;
  if (!tk) { var g = DS.ascLegacy(s); if (g && g.p === p) tk = g.tk; } if (!tk) return [];
  if (!own(DS.CLASSES, cls) || DS.ASC[tk].cs.indexOf(cls) < 0) cls = DS.ASC[tk].cs[0];
  if (!up && !(n > 8)) { var q = DS.ascFrom(s, p); if (q) up = DS.ascKit(s, q, (n || 0) + 1); }      // 이 규칙이 생기기 전에 혼자 오른 선대: 그 선대의 것부터 거슬러 오른다
  return DS.ascSkills({ cls: cls, L: 101, tk: tk, asU: DS.ascUFix(p.asU) || [], asK: up || [] });
};
DS.ascFrom = function (s, p) {      // 혼자 오른 사람(p)이 길을 이은 선대 (없으면 null)
  var P = s && s.lin && s.lin.P, log = s && s.lin && Array.isArray(s.lin.log) ? s.lin.log : [], r = null, k, q; if (!P || !p) return null;
  if (p.asH && P[p.asH] && P[p.asH] !== p) return P[p.asH];
  log.forEach(function (e) { if (e && e.t === 'ascHeir' && e.a === p.id && P[e.b] && P[e.b] !== p) r = P[e.b]; });
  if (!r && Array.isArray(p.as3) && p.as3.length === 1) for (k in P) { q = P[k]; if (q && q !== p && Array.isArray(q.as3) && q.st === 'dead' && (q.seat || q.hand) && q.id < p.id && (!r || q.id > r.id)) r = q; }      // 연대기가 잘린 저장: 저보다 앞선 11단 맹주
  return r;
};
DS.ascInherit = function (s, w, from) {      // w(방금 11단이 된 맹주)에게 선대 from(가계도 사람)의 기술을 넘긴다. 돌려주는 것: 새로 얻은 기술 이름들
  if (!w || !from || !DS.ascOk(w)) return []; var h = s.chars[s.hero], me = DS.ascSkills({ cls: h.cls, L: 101, tk: w.tk, asU: w.asU });
  var k = DS.ascKFix((Array.isArray(w.asK) ? w.asK : []).concat(DS.ascKit(s, from)).filter(function (id) { return me.indexOf(id) < 0; }));
  w.asK = k || []; return w.asK.slice();
};
DS.ascStamp = function (s) {      // 11단 맹주의 짝 · 필살기 · 이어받은 기술을 가계도에도 적어 둔다 (죽은 뒤 후계가 읽는다)
  var w = DS.heroPs(s), h = s && s.chars && s.chars[s.hero], p = h && h.pid && s.lin && s.lin.P && s.lin.P[h.pid]; if (!w || !p || !DS.ascOk(w)) return;
  p.asT = w.tk; if (Array.isArray(w.asU)) p.asU = w.asU.slice(); if (Array.isArray(w.asK)) p.asK = w.asK.slice();
  if (!Array.isArray(p.as3)) p.as3 = Array.isArray(w.as3) ? w.as3.slice() : [h.name || s.name || '맹주'];
};
DS.ascKBack = function (s) {      // 이 규칙이 생기기 전에 혼자 다시 오른 맹주에게 선대의 기술을 돌려준다 (저장을 읽을 때 한 번)
  var w = DS.heroPs(s), h = s && s.chars && s.chars[s.hero], p = h && h.pid && s.lin && s.lin.P && s.lin.P[h.pid]; if (!w || !p || !DS.ascOk(w) || Array.isArray(w.asK)) return;
  var q = DS.ascFrom(s, p); if (q) DS.ascInherit(s, w, q);
};
var ls9 = DS.linSettle;
if (ls9) DS.linSettle = function (s) { try { DS.ascStamp(s); } catch (x) { if (DS.DEBUG) throw x; } return ls9.apply(this, arguments); };

var ln0 = DS.lookName;
if (ln0) DS.lookName = function (cls, tier, tk) { if (tier >= 11 && tk) { var zc = DS.ascCls(tk); if (zc) return zc + '_11'; } if (DS.CLASSES[cls] && DS.CLASSES[cls].asc) return cls + '_11'; return ln0(cls, Math.min(10, tier)); };

var cs0 = DS.cmdSpec;
DS.cmdSpec = function (ch, hero, who) {
  var u = cs0(ch, hero, who), tk = ch && ch.tk && u.L > 100 ? ch.tk : null, zc = tk ? DS.ascCls(tk) : null;
  if (zc && u.L > 100) { u.look = [zc, 11]; u.tier = 11; u.tk = tk; delete u.sprite; delete u.pal; delete u.big; delete u.plook; }
  return u;
};

var uf0 = DS.ultFor;
if (uf0) DS.ultFor = function (s, who) { var id = uf0(s, who), A = DS.ascOf(who); return id && A ? A.ul : id; };
var us0 = DS.ultSpec;
if (us0) DS.ultSpec = function (u, who, hero, cmd) { var r = us0(u, who, hero, cmd), A = DS.ascOf(who); if (u && u.ult && A) u.ult = A.ul; return r; };


DS.ascCan = function (p) { return !!p && (p.role === 'hero' || p.role === 'bear') && !!p.ch && !p.ch.vac && !p.ch.down && !DS.ascOk(p.who) && !DS.CLASSES[p.ch.cls].master && !!(DS.RISE_OF && DS.RISE_OF[p.ch.cls]); };
function ent(s, p) { return { key: DS.pKey(s, p.who), who: p.who, ch: p.ch, L: DS.pL(p.who), exp: +p.who.exp || 0, cls: p.ch.cls, role: p.role, dep: p.dep }; }
DS.ascPool = function (s) { return DS.persons(s).filter(DS.ascCan).map(function (p) { return ent(s, p); }); };
DS.ascCands = function (s) { return DS.ascPool(s).filter(function (c) { return c.L >= DS.ASC_MIN; }); };
DS.ascDone = function (s) { return DS.persons(s).filter(function (p) { return DS.ascOk(p.who); }).map(function (p) { return { who: p.who, ch: p.ch, role: p.role, A: DS.ASC[p.who.tk] }; }); };
DS.ascProg = function (s) {
  var pool = DS.ascPool(s), ready = pool.filter(function (c) { return c.L >= DS.ASC_MIN; });
  var cls = {}; ready.forEach(function (c) { cls[c.cls] = 1; });
  return { ready: ready, pool: pool, n: Math.min(DS.ASC_N, ready.length), of: DS.ASC_N, ok: Object.keys(cls).length >= DS.ASC_N, done: DS.ascDone(s), heir: DS.ascHeir(s), shut: DS.fzShutList ? DS.fzShutList(s).length : 0 };
};
DS.ascOk3 = function (s, keys, opt) {
  if (!(keys instanceof Array) || keys.length !== DS.ASC_N) return { ok: false, why: '10단 Lv10 가주 ' + DS.ASC_N + '명을 고른다' };
  var cand = {}, seen = {}, cls = {}; DS.ascCands(s).forEach(function (c) { cand[c.key] = c; });
  for (var i = 0; i < keys.length; i++) {
    var w = DS.pByKey(s, keys[i]), k = DS.pKey(s, w); if (!w) return { ok: false, why: '찾을 수 없는 사람이 있다' };
    if (seen[k]) return { ok: false, why: '같은 사람을 두 번 골랐다' }; seen[k] = 1;
    var c = cand[k]; if (!c) return { ok: false, why: DS.ascOk(w) ? '이미 11단인 사람이 있다' : '10단 Lv10 가주만 초월한다' };
    if (cls[c.cls]) return { ok: false, why: '서로 다른 세 병과를 고른다' }; cls[c.cls] = 1;
  }
  var tk = DS.ascKey(Object.keys(cls)); if (!own(DS.ASC, tk)) return { ok: false, why: '이 짝은 아직 길이 없다' };
  var who = keys.map(function (k2) { return DS.pByKey(s, k2); }), hp = DS.heroPs(s), rep = opt && opt.rep != null ? String(opt.rep) : null;
  if (rep != null && keys.indexOf(rep) < 0) return { ok: false, why: '대표는 고른 셋 가운데서 정한다' };
  if (rep != null && hp && who.indexOf(hp) >= 0 && rep !== 'h') return { ok: false, why: '맹주가 들면 맹주가 대표다' };
  return { ok: true, why: '', tk: tk };
};
DS.ascRepKey = function (s, keys, rep) {      // 대표: 맹주가 들면 맹주 · 아니면 고른 사람 · 아니면 공훈이 큰 가문의 가주
  var hp = DS.heroPs(s); if (hp && keys.some(function (k) { return DS.pByKey(s, k) === hp; })) return 'h';
  if (rep != null && keys.indexOf(String(rep)) >= 0) return String(rep);
  var hs = keys.map(function (k) { return { k: k, h: DS.whoHouse(s, DS.pByKey(s, k)) }; }).sort(function (a, b) { return DS.houseCmp(a.h, b.h); });
  return hs[0] ? hs[0].k : keys[0];
};

DS.ascend = function (s, keys, opt) {
  keys = (keys || []).map(String); opt = opt || {};
  var chk = DS.ascOk3(s, keys, opt); if (!chk.ok) return null;
  var rk = DS.ascRepKey(s, keys, opt.rep), who = keys.map(function (k) { return DS.pByKey(s, k); }), rw = DS.pByKey(s, rk), hp = DS.heroPs(s), gen = DS.genNow(s);
  var nameOf = function (w) { return w === hp ? (s.chars[s.hero].name || s.name || '맹주') : (w.ttl || w.n || ''); };
  var houses = who.map(function (w) { return DS.whoHouse(s, w); }), ri = who.indexOf(rw), H = houses[ri], names = who.map(nameOf);
  var trio = [names[ri]].concat(names.filter(function (n, i) { return i !== ri; }));
  var from = { L: DS.pL(rw), tier: DS.tierOfL(DS.pL(rw)) }, heirOf = rw === hp ? DS.ascLegacy(s) : null;      // 11단이던 선대 맹주가 있으면 셋이 오를 때도 그 기술을 잇는다
  var ulx = [rw].concat(who.filter(function (w) { return w !== rw; })).map(function (w) { var id = null; try { id = DS.ultFor(s, w); } catch (x) { id = null; } return id; }).filter(DS.ascUltOk);      // 세 사람의 필살기 (하나가 되기 전, 10단의 것)
  rw.tz = 1; rw.tk = chk.tk; rw.fz = 1; rw.L = 101; rw.exp = 0; rw.as3 = trio.slice(); rw.asG = gen; rw.asU = ulx; delete rw.asK; if (heirOf) DS.ascInherit(s, rw, heirOf.p);
  if (H) { H.dae = gen; if (DS.hAdd) DS.hAdd(s, H, DS.ASC_HX); else H.hx = (+H.hx || 0) + DS.ASC_HX; }
  var gone = [], z = s.fzShut = s.fzShut && typeof s.fzShut === 'object' && !Array.isArray(s.fzShut) ? s.fzShut : {};
  houses.forEach(function (h, i) {
    if (h === H || !h) return;
    var w = who[i];
    ['w', 'a'].forEach(function (sl) { var id = h[sl]; if (id) { s.gear[id] = (s.gear[id] || 0) + 1; h[sl] = null; } });      // 든 장비는 가방으로
    gone.push({ cls: h.cls, name: names[i], hid: h.id, m: w, hx: +h.hx || 0 });
    DS.loseMerc(s, w.id);
    z[h.cls] = { g: gen, t: Math.round(+s.time || 0), by: H ? H.cls : '', rep: names[ri], n: names[i], asc: chk.tk };
    delete s.chars[h.id];
    s.party = (s.party || []).filter(function (id) { return id !== h.id; });
    if (Array.isArray(s.sortie)) s.sortie = s.sortie.filter(function (e) { return e && e.h !== h.id; });
  });
  if (DS.mercTidy) DS.mercTidy(s);
  DS.pSync(s);
  if (DS.sortieFix) { var hold = DS.sortieHold; DS.sortieHold = null; try { DS.sortieFix(s); } finally { DS.sortieHold = hold; } }
  if (DS.partySync) DS.partySync(s);
  DS.lastAsc = { tk: chk.tk, A: DS.ASC[chk.tk], ults: DS.ascUlts(rw), ids: keys, rk: rk, repWho: rw, rep: H ? H.id : 0, repCls: H ? H.cls : '', trio: trio, names: names, gone: gone, gen: gen, from: from, hx: DS.ASC_HX, kit: (rw.asK || []).slice(), kitOf: heirOf ? heirOf.name : '' };
  if (DS.linAscRec) { try { DS.linAscRec(s, DS.lastAsc); } catch (x) { /* 가계도 기록이 없어도 초월은 그대로 */ } }
  s.ascN = (+s.ascN || 0) + 1; (s.ascSeen = s.ascSeen && typeof s.ascSeen === 'object' && !Array.isArray(s.ascSeen) ? s.ascSeen : {})[chk.tk] = 1;      // 도감
  return rw;
};




DS.ascLegacy = function (s) {
  var Lr = s && s.lin, P = Lr && Lr.P, best = null, k, p, log = Lr && Array.isArray(Lr.log) ? Lr.log : []; if (!P) return null;
  for (k in P) { p = P[k]; if (!p || !Array.isArray(p.as3)) continue; if (p.st === 'live' && p.hand) return null; if (p.st === 'dead' && (p.seat || p.hand) && (!best || p.id > best.id || (p.d && best.d && +p.d.tm > +best.d.tm))) best = p; }
  if (!best) return null;
  var tk = own(DS.ASC, best.asT) ? best.asT : '';
  if (!tk) log.forEach(function (e) { if (e && e.a === best.id && e.x && own(DS.ASC, e.x.asc)) tk = e.x.asc; });      // 8.9.56 앞의 저장: 연대기 → 흡수된 사람 → 도감
  if (!tk) (best.asIn || []).forEach(function (id) { var q = P[id]; if (q && q.fuAt && own(DS.ASC, q.fuAt.asc)) tk = q.fuAt.asc; });
  if (!tk) Object.keys(s.ascSeen || {}).forEach(function (x) { if (own(DS.ASC, x)) tk = x; });
  return tk ? { p: best, tk: tk, cls: best.snap && best.snap.cls || '', name: best.ttl || best.n || '선대 맹주', ults: DS.ascUFix(best.asU) || [] } : null;
};
DS.ascHeir = function (s) {      // { ok, why, tk, from, L } · 이을 선대가 없으면 null
  var w = DS.heroPs(s), h = s && s.chars && s.chars[s.hero], g = w && h && !h.down && !DS.ascOk(w) ? DS.ascLegacy(s) : null; if (!g) return null;
  if (!h.cls || DS.CLASSES[h.cls].master || !(DS.RISE_OF && DS.RISE_OF[h.cls])) return null;
  var cs = g.tk.split('+'), tk = g.tk; if (cs.indexOf(h.cls) < 0) { var i = Math.max(0, cs.indexOf(g.cls)); cs[i] = h.cls; tk = DS.ascKey(cs); }
  if (!own(DS.ASC, tk)) return null;
  var L = DS.pL(w); return { ok: L >= DS.ASC_MIN, why: L >= DS.ASC_MIN ? '' : '맹주가 10단 Lv10이 되면 할 수 있다', tk: tk, from: g.name, pid: g.p.id, L: L, ults: g.ults, kit: DS.ascKit(s, g.p) };
};
DS.ascendHeir = function (s) {
  var H = DS.ascHeir(s); if (!H || !H.ok) return null;
  var w = DS.heroPs(s), h = s.chars[s.hero], gen = DS.genNow(s), me = h.name || s.name || '맹주', from = { L: DS.pL(w), tier: DS.tierOfL(DS.pL(w)) }, u = null;
  try { u = DS.ultFor(s, w); } catch (x) { u = null; }
  var ul = [u].concat(H.ults.slice(1)).filter(DS.ascUltOk).filter(function (x, i, a) { return a.indexOf(x) === i; }).slice(0, 3);      // 제 필살기 + 선대에게 흡수된 두 사람의 것 (모르면 병과의 것 — ascUlts)
  w.tz = 1; w.tk = H.tk; w.fz = 1; w.L = 101; w.exp = 0; w.as3 = [me]; w.asG = gen; w.asU = ul; delete w.asK; DS.ascInherit(s, w, s.lin.P[H.pid]);      // 선대가 죽기 전에 쓰던 기술을 모두
  h.dae = gen; if (DS.hAdd) DS.hAdd(s, h, DS.ASC_HX); else h.hx = (+h.hx || 0) + DS.ASC_HX;
  DS.pSync(s); if (DS.sortieFix) DS.sortieFix(s); if (DS.partySync) DS.partySync(s);
  DS.lastAsc = { tk: H.tk, A: DS.ASC[H.tk], ults: DS.ascUlts(w), ids: ['h'], rk: 'h', repWho: w, rep: h.id, repCls: h.cls, trio: [me], names: [me], gone: [], gen: gen, from: from, hx: DS.ASC_HX, heir: H.from, heirPid: H.pid, kit: DS.ascKit(s, s.lin.P[H.pid]).filter(function (id) { return DS.charSkills({ cls: h.cls, L: 100 }).concat([DS.ASC[H.tk].sk, DS.ascUltSk(u)]).indexOf(id) < 0; }), kitOf: H.from };
  if (DS.linAscRec) { try { DS.linAscRec(s, DS.lastAsc); } catch (x) { /* 가계도 기록이 없어도 초월은 그대로 */ } }
  s.ascN = (+s.ascN || 0) + 1; (s.ascSeen = s.ascSeen && typeof s.ascSeen === 'object' && !Array.isArray(s.ascSeen) ? s.ascSeen : {})[H.tk] = 1;
  return w;
};

var fx0 = DS.fixSave;
if (fx0) DS.fixSave = function (s0) {
  var r = fx0.apply(this, arguments), z = r && r.ascSeen;
  if (r && z != null) { if (typeof z !== 'object' || Array.isArray(z)) delete r.ascSeen; else { for (var k in z) if (!own(DS.ASC, k)) delete z[k]; else z[k] = 1; } }
  if (r) r.ascN = Math.max(0, Math.round(+r.ascN || 0)) || undefined;
  if (r) try { DS.ascKBack(r); DS.ascStamp(r); DS.pSync(r); } catch (x) { if (DS.DEBUG) throw x; }      // 8.9.82
  return r;
};

DS.ascAuto = function (s, max) {
  var n = 0; max = max == null ? 9 : max;
  while (n < max) {
    var cs = DS.ascCands(s), pick = [], cls = {};
    cs.sort(function (a, b) { return (b.role === 'hero') - (a.role === 'hero') || (b.dep ? 1 : 0) - (a.dep ? 1 : 0); }).forEach(function (c) { if (pick.length < 3 && !cls[c.cls]) { cls[c.cls] = 1; pick.push(c.key); } });
    if (pick.length < 3 || !DS.ascend(s, pick)) break; n++;
  }
  return n;
};
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var A = DS.ascAdd; if (!A) return;
A('arc+cav+cle', { t: '삼관패왕', fl: '세 번의 결전에서 왕관을 하나씩 빼앗은 천하제일의 기수.', role: ['arc', 'cav', 'cle'], lean: 'atk', sk: '삼관 번개살', ul: '패왕의 진격', ulfl: '세 번째 왕관은 내가 쓴다!', say: '첫 왕관은 활로, 둘째는 말로, 셋째는 맨손으로 땄지.', fx: 'thunder', ufx: 'kick', ic: 'bolt', uic: 'hoof',
  lk: { k: 'horse', head: 'crown', body: 'armor', wpn: 'bow', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#2a6ad0', q: '#f0f0f0', m: '#d0d8e0', b: '#ffd040', Y: '#fff2a0', mc: '#8a5a30', mm: '#2a1a10', horn: 0 } });
A('arc+cav+fly', { t: '창공의매왕', fl: '먹구름 위에서 적의 깃발을 꿰뚫는 매들의 왕.', role: ['fly', 'cav', 'arc'], lean: 'atk', sk: '송골매 급강하', ul: '매눈 화살폭풍', ulfl: '매의 눈은 하나도 놓치지 않는다!', say: '날개를 접는다. 이제 떨어진다.', fx: 'dive', ufx: 'arrowRain', ic: 'bolt', uic: 'volley',
  lk: { k: 'hawk', head: 'hood', body: 'tunic', wpn: 'lbow', sh: 0, wing: 2, cape: 0, scarf: 0, a: '#8a6a40', q: '#d8c8a0', m: '#c0c0c0', b: '#3a2a18', Y: '#ffe0a0', mc: '#6a4a2a', mm: '#f0e8d8', horn: 0 } });
A('arc+cav+inf', { t: '불멸의군단', fl: '쓰러진 전우들의 방패까지 짊어진 한 사람의 군단.', role: ['arc', 'inf', 'cav'], lean: 'def', sk: '방패벽 투창', ul: '로마 군단 진군', ulfl: '깃발을 따라라! 한 발도 물러서지 마라!', say: '우리는 하나다. 군단이다.', fx: 'shield', ufx: 'charge', ic: 'bulwark', uic: 'charge',
  lk: { k: 'horse', head: 'helm', body: 'armor', wpn: 'sword', sh: 1, wing: 0, cape: 1, scarf: 0, a: '#b8402a', q: '#8a1a1a', m: '#d0b070', b: '#ffd468', Y: '#ff9060', mc: '#5a3a2a', mm: '#1a1010', horn: 0 } });
A('arc+cav+mag', { t: '화룡신궁', fl: '용의 불을 화살에 담아 달리는 말 탄 사수.', role: ['arc', 'mag', 'cav'], lean: 'atk', sk: '용입김 화살', ul: '불용 기마돌격', ulfl: '말발굽 소리에 불길이 따라온다!', say: '용의 숨, 말의 다리. 다 갖췄다.', fx: 'fire', ufx: 'charge', ic: 'flame', uic: 'hoof',
  lk: { k: 'horse', head: 'tricorn', body: 'armor', wpn: 'bow', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#2a5a3a', q: '#c03020', m: '#a0a0a8', b: '#e0a024', Y: '#ff6424', mc: '#2a2a2a', mm: '#c03020', horn: 0 } });
A('arc+cav+mar', { t: '황금해적왕', fl: '일곱 바다에 흩어진 보물을 모아 함대를 세운 해적왕.', role: ['arc', 'cav', 'mar'], lean: 'hp', sk: '보물섬의 갈고리', ul: '황금의 폭우', ulfl: '엑스 표시 자리다! 다 파내라!', say: '보물은 언제나 다음 섬에 있다.', fx: 'hook', ufx: 'buffGold', ic: 'hook', uic: 'wave',
  lk: { k: 'horse', head: 'band', body: 'tunic', wpn: 'sword', sh: 0, wing: 0, cape: 0, scarf: 1, a: '#c08a3a', q: '#3a6a8a', m: '#e0e0e0', b: '#ffc020', Y: '#ffe060', mc: '#a07040', mm: '#f0e0c0', horn: 0 } });
A('arc+cav+mon', { t: '은월성기사', fl: '밤마다 은빛 말을 타고 달빛을 뿌리는 기사.', role: ['mon', 'cav', 'arc'], lean: 'res', sk: '은달 고리치기', ul: '보름달 내림', ulfl: '보름달이 떴다. 어둠은 물러가라.', say: '달이 뜨면 내 차례다.', fx: 'buffBlue', ufx: 'holy', ic: 'lamp', uic: 'star',
  lk: { k: 'horse', head: 'circlet', body: 'robe', wpn: 'staff', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#c8d0f0', q: '#3a3a8a', m: '#f0f0ff', b: '#a0b0ff', Y: '#e0e8ff', mc: '#f0f0f8', mm: '#b0b8e0', horn: 1 } });
A('arc+cav+pike', { t: '운명창제', fl: '창을 던져 운명의 저울을 뒤집는 승부사.', role: ['pike', 'arc', 'cav'], lean: 'atk', sk: '운명의 창끝', ul: '황금 쇄도', ulfl: '던졌다! 하늘도 판돈을 걸어라!', say: '행운이 날 따라오느라 숨이 찰걸.', fx: 'thrust', ufx: 'charge', ic: 'skewer', uic: 'star',
  lk: { k: 'horse', head: 'plume', body: 'tunic', wpn: 'halberd', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#e0b020', q: '#c02060', m: '#f8f8f8', b: '#40e080', Y: '#fff468', mc: '#ffffff', mm: '#e0b020', horn: 0 } });
A('arc+cav+sha', { t: '흑야기황', fl: '제 목을 가져간 왕을 찾아 검은 마차를 몰고 달리는 기사.', role: ['cav', 'sha', 'arc'], lean: 'atk', sk: '참수의 질주', ul: '검은 마차 행렬', ulfl: '검은 마차가 온다. 이름을 불러 주마.', say: '왕의 목소리는 아직도 기억한다.', fx: 'dark', ufx: 'curse', ic: 'drain', uic: 'skull',
  lk: { k: 'horse', head: 'darkhood', body: 'armor', wpn: 'gsword', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#2a2a3a', q: '#4a1a5a', m: '#8090a0', b: '#60ff90', Y: '#30c060', mc: '#151515', mm: '#40ff80', horn: 0 } });
A('arc+cle+fly', { t: '천공권신', fl: '구름을 뚫고 떨어져 주먹으로 적진을 여는 권법의 신.', role: ['fly', 'cle', 'arc'], lean: 'atk', sk: '구름 가른 주먹', ul: '천공의 화살비', ulfl: '고개 들어라! 하늘이 쏟아진다!', say: '난 뛰어내린 적 없어. 하늘을 박찼지.', fx: 'dive', ufx: 'wind', ic: 'dive', uic: 'gust',
  lk: { k: 'human', head: 'mask', body: 'gi', wpn: 'fists', sh: 0, wing: 1, cape: 0, scarf: 1, a: '#ff7020', q: '#2050c0', m: '#dcdce4', b: '#ffffff', Y: '#a0e0ff' } });
A('arc+cle+inf', { t: '산맥파괴자', fl: '다리 하나를 지키려고 양쪽 산을 통째로 옮긴 거인.', role: ['cle', 'inf', 'arc'], lean: 'def', sk: '바위산 쪼개기', ul: '산맥의 포효', ulfl: '이 다리 건너려면 나부터 넘어라!', say: '맞아도 금방 낫는다. 또 와라.', fx: 'fist', ufx: 'quake', ic: 'shieldbash', uic: 'brace',
  lk: { k: 'human', head: 'orc', body: 'tunic', wpn: 'club', sh: 0, wing: 0, cape: 0, scarf: 0, a: '#5a8a4a', q: '#6a4a2a', m: '#8a7a6a', b: '#c0b080', Y: '#90c070' } });
A('arc+cle+mag', { t: '무영살수', fl: '달빛 아래서도 그림자 하나 남기지 않는 전설의 자객.', role: ['cle', 'arc', 'mag'], lean: 'atk', sk: '등 뒤 네 비수', ul: '연막 폭탄', ulfl: '연기가 걷히면 나는 없다.', say: '이름은 없다. 그림자만 있다.', fx: 'thrust', ufx: 'dark', ic: 'pin', uic: 'retreat',
  lk: { k: 'human', head: 'hood', body: 'tunic', wpn: 'kunai', sh: 0, wing: 0, cape: 0, scarf: 1, a: '#2a2a30', q: '#601818', m: '#c0c8d0', b: '#a02020', Y: '#602060' } });
A('arc+cle+mar', { t: '북해광전사', fl: '곰 가죽을 쓰고 아픔도 잊은 채 싸우는 북쪽 전사.', role: ['cle', 'arc', 'mar'], lean: 'hp', sk: '울부짖는 도끼', ul: '곰가죽 포효', ulfl: '악! 아픈 줄 모르는 것이다!', say: '피가 끓는다. 멈출 수 없다.', fx: 'slash', ufx: 'buffRed', ic: 'hook', uic: 'horn',
  lk: { k: 'human', head: 'horned', body: 'tunic', wpn: 'axe', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#7a4a2a', q: '#3a2a1a', m: '#b0b0b0', b: '#d02020', Y: '#ff3020' } });
A('arc+cle+mon', { t: '성좌신궁', fl: '겨울밤 나란히 뜬 별 셋을 시위에 거는 사냥꾼.', role: ['mon', 'cle', 'arc'], lean: 'mag', sk: '별자리 사냥', ul: '세 별의 심판', ulfl: '저 세 별이 떨어지는 곳을 봐.', say: '하늘에 내 자리가 있다.', fx: 'chi', ufx: 'holy', ic: 'hunt', uic: 'star',
  lk: { k: 'human', head: 'band', body: 'tunic', wpn: 'lbow', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#1a2a5a', q: '#4a6ad0', m: '#ececfa', b: '#fafafa', Y: '#a0c0ff' } });
A('arc+cle+pike', { t: '만수지왕', fl: '늑대와 곰을 친구로 둔 숲속 짐승의 왕.', role: ['cle', 'pike', 'arc'], lean: 'atk', sk: '늑대 이빨 물기', ul: '짐승 떼 부르기', ulfl: '얘들아, 나와라! 사냥 시간이다!', say: '혼자가 아니다. 숲이 다 내 편이다.', fx: 'slash', ufx: 'wind', ic: 'hunt', uic: 'horn',
  lk: { k: 'human', head: 'knot', body: 'tunic', wpn: 'spear', sh: 0, wing: 0, cape: 0, scarf: 1, a: '#6a5a3a', q: '#3a5a2a', m: '#c0a080', b: '#e0d0a0', Y: '#a0d060' } });
A('arc+cle+sha', { t: '수라투신', fl: '얼굴 셋에 팔 여섯, 싸움을 멈추지 않는 전사.', role: ['arc', 'sha', 'cle'], lean: 'atk', sk: '삼면의 살기', ul: '육비난격', ulfl: '팔이 여섯이다. 막아 볼 테냐!', say: '싸움이 끝나면 또 싸운다.', fx: 'curse', ufx: 'fist', ic: 'drain', uic: 'fist',
  lk: { k: 'human', head: 'crown', body: 'gi', wpn: 'gaunt', sh: 0, wing: 0, cape: 0, scarf: 1, a: '#c02a2a', q: '#e8a828', m: '#ffd85a', b: '#2a1a1a', Y: '#ff4040' } });
A('arc+fly+inf', { t: '폭풍사냥꾼', fl: '돌아오는 곤봉에 회오리를 감아 던지는 하늘의 사냥꾼.', role: ['fly', 'inf', 'arc'], lean: 'def', sk: '역풍 강하', ul: '폭풍의 귀환', ulfl: '던졌다. 이제 돌아온다. 조심해라.', say: '갔다가 꼭 돌아온다. 나도 그렇다.', fx: 'dive', ufx: 'wind', ic: 'retreat', uic: 'gust',
  lk: { k: 'hawk', head: 'bald', body: 'tunic', wpn: 'club', sh: 1, wing: 2, cape: 0, scarf: 0, a: '#c07030', q: '#e0c080', m: '#8a5a2a', b: '#f4f4f4', Y: '#ffd488', mc: '#a06030', mm: '#e0b070', horn: 0 } });
A('arc+fly+mag', { t: '별의파괴자', fl: '하늘의 별을 깨뜨려 불비를 내리는 마법사.', role: ['mag', 'arc', 'fly'], lean: 'mag', sk: '별무리 파열', ul: '유성 대낙하', ulfl: '소원 빌 틈도 없다! 떨어진다!', say: '별이 내 편이다. 다 비켜라.', fx: 'quake', ufx: 'meteor', ic: 'star', uic: 'meteor',
  lk: { k: 'dragon', head: 'wizhat', body: 'robe', wpn: 'wand', sh: 0, wing: 2, cape: 1, scarf: 0, a: '#5a2a8a', q: '#ff6020', m: '#ffd080', b: '#ffc040', Y: '#ff8020', mc: '#8a2a1a', mm: '#ffa040', horn: 1 } });
A('arc+fly+mar', { t: '천공함대제독', fl: '구름을 돛으로 삼아 하늘을 건너는 무적 함대의 지휘관.', role: ['arc', 'fly', 'mar'], lean: 'atk', sk: '돛대 갈고리살', ul: '무적 함대 포격', ulfl: '모든 배, 쏴라! 바다를 덮어라!', say: '수평선이 다 내 배다.', fx: 'arrow', ufx: 'water', ic: 'hook', uic: 'wave',
  lk: { k: 'human', head: 'tricorn', body: 'armor', wpn: 'sword', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#1a3a6a', q: '#c0a040', m: '#e8e8e8', b: '#ffd848', Y: '#60a0ff' } });
A('arc+fly+mon', { t: '홍련불사조', fl: '불타 재가 되어도 다시 살아나는 불사조.', role: ['fly', 'arc', 'mon'], lean: 'res', sk: '홍련강하', ul: '불사조의 비상', ulfl: '재가 되어도 나는 다시 난다!', say: '몇 번이라도 다시 태어난다.', fx: 'fire', ufx: 'fire', ic: 'flame', uic: 'sun',
  lk: { k: 'hawk', head: 'plume', body: 'robe', wpn: 'orb', sh: 0, wing: 2, cape: 0, scarf: 0, a: '#e04a2a', q: '#7a1a10', m: '#ffd27a', b: '#ffcc33', Y: '#ff8a2a', mc: '#e04020', mm: '#ffb020', horn: 0 } });
A('arc+fly+pike', { t: '은익전신', fl: '날개 달린 말을 타고 용감한 전사를 고르는 여전사.', role: ['fly', 'arc', 'pike'], lean: 'def', sk: '은날개 강림', ul: '전장의 심판', ulfl: '용감했다. 이제 하늘로 데려간다.', say: '방패를 들어라. 내가 지켜본다.', fx: 'dive', ufx: 'thrust', ic: 'dive', uic: 'skewer',
  lk: { k: 'peg', head: 'tiara', body: 'armor', wpn: 'spear', sh: 1, wing: 2, cape: 1, scarf: 0, a: '#d0d8e8', q: '#4a6ab0', m: '#f0f4ff', b: '#ffd860', Y: '#e0f0ff', mc: '#ffffff', mm: '#e8e8f8', horn: 0 } });
A('arc+fly+sha', { t: '흑익군주', fl: '날개 한 번 펼쳐 검은 새 천 마리를 불러내는 밤의 군주.', role: ['arc', 'sha', 'fly'], lean: 'atk', sk: '까마귀 깃털바람', ul: '검은 날개의 밤', ulfl: '해를 가려라. 한 줄기 빛도 남기지 마!', say: '오늘은 해가 일찍 질 거다.', fx: 'dark', ufx: 'dive', ic: 'hex', uic: 'skull',
  lk: { k: 'hawk', head: 'darkhood', body: 'robe', wpn: 'sstaff', sh: 0, wing: 2, cape: 1, scarf: 0, a: '#1a1a2a', q: '#3a2a4a', m: '#8080a0', b: '#a040e0', Y: '#62308e', mc: '#101018', mm: '#2a2a40', horn: 0 } });
A('arc+inf+mag', { t: '불멸의수호신', fl: '여신에게 마지막 방패를 물려받은 불멸의 수호자.', role: ['arc', 'mag', 'inf'], lean: 'def', sk: '달군 방패빛', ul: '여신의 철벽', ulfl: '이 방패 앞에서는 다 멈춘다!', say: '내 뒤에 서라. 다 막아 준다.', fx: 'fire', ufx: 'shield', ic: 'bulwark', uic: 'shieldbash',
  lk: { k: 'human', head: 'helm', body: 'armor', wpn: 'mace', sh: 1, wing: 0, cape: 1, scarf: 0, a: '#e0c060', q: '#2a5a9a', m: '#f0e8c0', b: '#fffff0', Y: '#ffe080' } });
A('arc+inf+mar', { t: '개벽의선봉', fl: '바다가 길을 가로막자 섬을 끌어와 다리를 놓은 선봉장.', role: ['arc', 'inf', 'mar'], lean: 'def', sk: '섬을 당기는 밧줄', ul: '첫 깃발', ulfl: '여기다! 깃발 꽂아라!', say: '길이 없으면 만들면 된다.', fx: 'hook', ufx: 'brace', ic: 'hook', uic: 'mark',
  lk: { k: 'human', head: 'band', body: 'tunic', wpn: 'axe', sh: 0, wing: 0, cape: 0, scarf: 1, a: '#8a6a3a', q: '#4a6a3a', m: '#a0a0a0', b: '#e0c070', Y: '#c0e080' } });
A('arc+inf+mon', { t: '태양성자', fl: '구름을 걷고 모두를 따뜻하게 비추는 햇살 수도사.', role: ['mon', 'inf', 'arc'], lean: 'res', sk: '한낮 햇살 고리', ul: '한여름 햇볕', ulfl: '해가 떴다. 다들 일어나라!', say: '오늘은 맑음. 내가 정했다.', fx: 'holy', ufx: 'sanct', ic: 'sun', uic: 'sanct',
  lk: { k: 'human', head: 'bald', body: 'gi', wpn: 'beads', sh: 0, wing: 0, cape: 0, scarf: 0, a: '#ffb020', q: '#ff7828', m: '#ffe488', b: '#fff0a0', Y: '#fff060' } });
A('arc+inf+pike', { t: '철벽창군', fl: '천 개의 창을 한 몸처럼 움직이는 방패 군단의 주인.', role: ['inf', 'pike', 'arc'], lean: 'def', sk: '창숲 둘러치기', ul: '천 개의 창벽', ulfl: '대열을 지켜라! 창을 내밀어라!', say: '한 발도 안 들어온다.', fx: 'thrust', ufx: 'guard', ic: 'pin', uic: 'bulwark',
  lk: { k: 'human', head: 'plume', body: 'armor', wpn: 'spear', sh: 1, wing: 0, cape: 0, scarf: 0, a: '#b08040', q: '#3a5a8a', m: '#d8b878', b: '#8a3020', Y: '#e0c090' } });
A('arc+inf+sha', { t: '진혼의악사', fl: '죽은 이를 달래는 노래로 망령을 다루는 자.', role: ['arc', 'inf', 'sha'], lean: 'hp', sk: '잠재우는 종소리', ul: '마지막 장송곡', ulfl: '쉬어라. 이 노래가 마지막이다.', say: '울지 마라. 노래로 보내 준다.', fx: 'curse', ufx: 'dark', ic: 'skull', uic: 'ward',
  lk: { k: 'human', head: 'veil', body: 'robe', wpn: 'staff', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#3a3a4a', q: '#1a1a24', m: '#c0c0d0', b: '#8080c0', Y: '#6060a0' } });
A('arc+mag+mar', { t: '폭풍해황', fl: '뱃노래 한 소절로 폭풍을 불러내는 바다의 마법사.', role: ['mar', 'mag', 'arc'], lean: 'mag', sk: '뱃고동 불화살', ul: '폭풍의 뱃노래', ulfl: '어기여차! 파도야 밀어라!', say: '닻 올려라. 바다가 부른다.', fx: 'fire', ufx: 'water', ic: 'flame', uic: 'wave',
  lk: { k: 'human', head: 'band', body: 'tunic', wpn: 'trident', sh: 0, wing: 0, cape: 0, scarf: 1, a: '#f4f6fa', q: '#1a3a8a', m: '#c8c8c8', b: '#2060c0', Y: '#80c0ff' } });
A('arc+mag+mon', { t: '칠광대현자', fl: '빛 한 줄기를 일곱 빛깔로 나누는 유리 수도사.', role: ['mon', 'arc', 'mag'], lean: 'mag', sk: '무지개 꺾기', ul: '일곱 빛 폭발', ulfl: '빨주노초파남보! 다 받아라!', say: '빛은 하나지만 색은 일곱이다.', fx: 'buffBlue', ufx: 'holy', ic: 'star', uic: 'lamp',
  lk: { k: 'human', head: 'circlet', body: 'robe', wpn: 'orb', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#a0e0f0', q: '#e060c0', m: '#fcfcfc', b: '#60f0a0', Y: '#f0a0ff' } });
A('arc+mag+pike', { t: '빙하창제', fl: '숨결만 닿아도 모두 얼어붙는 서리 창수.', role: ['pike', 'arc', 'mag'], lean: 'def', sk: '고드름 솟구침', ul: '한겨울 눈보라', ulfl: '꽁꽁 얼어라! 봄은 안 온다!', say: '추운가? 이제 시작이다.', fx: 'frost', ufx: 'frost', ic: 'frost', uic: 'frost',
  lk: { k: 'human', head: 'helm', body: 'armor', wpn: 'halberd', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#a0d0f0', q: '#f0f8ff', m: '#e0f8ff', b: '#60a0e0', Y: '#c0f0ff' } });
A('arc+mag+sha', { t: '황혼의무법자', fl: '현상금이 붙은 채 사막을 떠도는 무법자.', role: ['arc', 'sha', 'mag'], lean: 'mag', sk: '무법자 독화살', ul: '석양의 결투', ulfl: '해가 지면 결투다. 먼저 쏘는 쪽이 이긴다.', say: '현상금이 또 올랐군. 좋다.', fx: 'poison', ufx: 'dark', ic: 'plague', uic: 'skull',
  lk: { k: 'human', head: 'mask', body: 'tunic', wpn: 'bow', sh: 0, wing: 0, cape: 1, scarf: 1, a: '#a06a3a', q: '#5a2a1a', m: '#b8b8b8', b: '#e0a040', Y: '#ff8040' } });
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var A = DS.ascAdd; if (!A) return;
A('arc+mar+mon', {
  t: '북극성의사도',
  fl: '별 하나 없는 밤에도 배들을 고향으로 이끄는 길잡이.',
  role: ['mon', 'arc', 'mar'],
  lean: 'res',
  sk: '별빛 닻줄',
  ul: '붙박이별 빛살',
  ulfl: '내가 북쪽이다. 길 잃지 마라!',
  say: '어디서든 나를 보면 집에 갈 수 있어.',
  fx: 'hook', ufx: 'holy', ic: 'hook', uic: 'star',
  lk: { k: 'human', head: 'circlet', body: 'robe', wpn: 'lbow', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#dfe8ff', q: '#1c2a5a', m: '#cfd8e8', b: '#fff4a8', Y: '#bcd6ff' }
});
A('arc+mar+pike', {
  t: '삼지창해황',
  fl: '세 갈래 창을 들어 바다와 강과 비를 다스리는 황제.',
  role: ['pike', 'arc', 'mar'],
  lean: 'atk',
  sk: '세 갈래 물기둥',
  ul: '삼지창 해일',
  ulfl: '세 갈래가 바다를 가른다!',
  say: '창끝이 셋이면 빠져나갈 틈도 없다.',
  fx: 'thrust', ufx: 'water', ic: 'skewer', uic: 'wave',
  lk: { k: 'human', head: 'crown', body: 'armor', wpn: 'trident', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#2a8a9a', q: '#0f3d55', m: '#d9c27a', b: '#7ff0e0', Y: '#3ac0d8' }
});
A('arc+mar+sha', {
  t: '망령선장',
  fl: '물속에 가라앉은 함대를 거느리고 육지를 지나는 선장.',
  role: ['mar', 'sha', 'arc'],
  lean: 'mag',
  sk: '유령의 걸음',
  ul: '망자들의 함대',
  ulfl: '뒤를 봐. 아니, 거기 말고.',
  say: '나를 잡으려면 먼저 나를 봐야지.',
  fx: 'dark', ufx: 'water', ic: 'drain', uic: 'skull',
  lk: { k: 'human', head: 'mask', body: 'robe', wpn: 'bow', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#e8ecf2', q: '#2a2f3a', m: '#9aa4b8', b: '#b0c8ff', Y: '#8a7cff' }
});
A('arc+mon+pike', {
  t: '만월신궁',
  fl: '초승달로 활을 깎아 보름달을 쏘아 올리는 명궁.',
  role: ['mon', 'pike', 'arc'],
  lean: 'res',
  sk: '달무리 둘러치기',
  ul: '은빛 보름 화살',
  ulfl: '보름달이 떴다. 숨을 데는 없다!',
  say: '오늘은 보름이야. 내가 가장 밝은 날.',
  fx: 'mark', ufx: 'holy', ic: 'mark', uic: 'volley',
  lk: { k: 'human', head: 'tiara', body: 'robe', wpn: 'spear', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#c8d0e8', q: '#3a3f78', m: '#e8eaf5', b: '#fff2c0', Y: '#d8e0ff' }
});
A('arc+mon+sha', {
  t: '천등귀왕',
  fl: '길 잃은 넋이 하나 돌아올 때마다 호박등을 켜는 귀왕.',
  role: ['arc', 'sha', 'mon'],
  lean: 'mag',
  sk: '호박등 넋불',
  ul: '천 개의 혼불',
  ulfl: '불을 밝혀라! 오늘은 모두 집에 간다!',
  say: '딱 한 등만 더 켜면 다 돌아와.',
  fx: 'dark', ufx: 'arrowRain', ic: 'lamp', uic: 'flame',
  lk: { k: 'human', head: 'goblin', body: 'tunic', wpn: 'bow', sh: 0, wing: 0, cape: 0, scarf: 1, a: '#ff8a1e', q: '#2a5a1a', m: '#5a3a1a', b: '#ffd23a', Y: '#ffa040' }
});
A('arc+pike+sha', {
  t: '흉조의군주',
  fl: '밤마다 까마귀 떼를 풀어 황금 들판을 검게 물들이는 허수아비.',
  role: ['pike', 'arc', 'sha'],
  lean: 'hp',
  sk: '일어선 짚단',
  ul: '까마귀의 들판',
  ulfl: '까악! 이 밭에 들어온 건 너희다!',
  say: '낮엔 서 있고, 밤엔 걷는다.',
  fx: 'curse', ufx: 'mark', ic: 'hex', uic: 'ward',
  lk: { k: 'human', head: 'bandage', body: 'tunic', wpn: 'trident', sh: 0, wing: 0, cape: 0, scarf: 1, a: '#d8b04a', q: '#6a4a2a', m: '#8a8a8a', b: '#3a2a1a', Y: '#7a5ac0' }
});
A('cav+cle+fly', {
  t: '폭풍의화신',
  fl: '들판을 휩쓸며 모든 것을 하늘로 감아올리는 바람.',
  role: ['cle', 'fly', 'cav'],
  lean: 'atk',
  sk: '회오리 네 바퀴',
  ul: '깔때기 돌풍',
  ulfl: '빨려 들어가면 못 나온다!',
  say: '바람 분다. 날아가기 싫으면 엎드려.',
  fx: 'wind', ufx: 'charge', ic: 'gust', uic: 'haste',
  lk: { k: 'hawk', head: 'band', body: 'gi', wpn: 'fists', sh: 0, wing: 2, cape: 0, scarf: 1, a: '#a8c8d0', q: '#4a6a78', m: '#e0e8ee', b: '#ffffff', Y: '#b8f0ff', mc: '#6a7a88', mm: '#d0e0ea', horn: 0 }
});
A('cav+cle+inf', {
  t: '금강수호신',
  fl: '등 뒤에 한 사람이라도 남아 있으면 무릎을 굽히지 않는 수호신.',
  role: ['inf', 'cle', 'cav'],
  lean: 'def',
  sk: '금강장',
  ul: '모두 내 뒤로',
  ulfl: '내 뒤에 있으면 아무도 못 다친다!',
  say: '걱정 마. 내가 앞에 선다.',
  fx: 'palm', ufx: 'cover', ic: 'bulwark', uic: 'cover',
  lk: { k: 'horse', head: 'helm', body: 'armor', wpn: 'sword', sh: 1, wing: 0, cape: 1, scarf: 0, a: '#4a7ac8', q: '#1a2a5a', m: '#d8dde8', b: '#ffd54a', Y: '#8ab8ff', mc: '#f0ece0', mm: '#c8b890', horn: 0 }
});
A('cav+cle+mag', {
  t: '황금연금왕',
  fl: '황금을 만드는 비법으로 적의 갑옷을 녹이는 연금술의 달인.',
  role: ['cle', 'mag', 'cav'],
  lean: 'mag',
  sk: '현자의 네 방울',
  ul: '황금의 용광로',
  ulfl: '이 물약 한 방울이면 갑옷도 녹는다!',
  say: '조금만 섞으면 돼. 펑 하고 터지기 전에.',
  fx: 'fire', ufx: 'poison', ic: 'flame', uic: 'plague',
  lk: { k: 'horse', head: 'wizhat', body: 'robe', wpn: 'orb', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#3aa060', q: '#5a2a7a', m: '#c8a050', b: '#ffdc60', Y: '#7aff9a', mc: '#8a5a3a', mm: '#3a2a1a', horn: 0 }
});
A('cav+cle+mar', {
  t: '황금사자왕',
  fl: '맨손으로 열두 시련을 이겨 내고 사자 가죽을 두른 왕.',
  role: ['cle', 'mar', 'cav'],
  lean: 'hp',
  sk: '열두 시련',
  ul: '사자왕의 돌격',
  ulfl: '악! 힘이면 다 된다는 것이다!',
  say: '무거운 거 있으면 다 가져와.',
  fx: 'fist', ufx: 'charge', ic: 'fist', uic: 'charge',
  lk: { k: 'human', head: 'circlet', body: 'tunic', wpn: 'club', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#c88a4a', q: '#8a5a20', m: '#7a5a3a', b: '#ffcc66', Y: '#ffb040' }
});
A('cav+cle+mon', {
  t: '천뢰무신',
  fl: '다친 전우 앞에 뛰어들어 여섯 번의 발차기로 벼락을 부른다.',
  role: ['cav', 'mon', 'cle'],
  lean: 'res',
  sk: '성광돌파',
  ul: '천뢰육연각',
  ulfl: '발끝에서 천둥이 여섯 번 울린다!',
  say: '다친 사람은 내 뒤로. 길은 내가 연다.',
  fx: 'holy', ufx: 'kick', ic: 'hoof', uic: 'bolt',
  lk: { k: 'horse', head: 'knot', body: 'tunic', wpn: 'bow', sh: 0, wing: 0, cape: 0, scarf: 0, a: '#b07a4a', q: '#3a6a3a', m: '#c0b090', b: '#e8d8a0', Y: '#a0ffb0', mc: '#8a5a30', mm: '#3a2410', horn: 0 }
});
A('cav+cle+pike', {
  t: '천문수호장',
  fl: '하늘과 땅 사이에 놓인 마지막 문을 지키는 무장.',
  role: ['pike', 'cle', 'cav'],
  lean: 'def',
  sk: '천문 호령',
  ul: '닫히는 하늘문',
  ulfl: '이 문을 넘을 자, 앞으로 나와라!',
  say: '하늘로 가는 길? 내 등 뒤에 있지.',
  fx: 'palm', ufx: 'guard', ic: 'ward', uic: 'brace',
  lk: { k: 'horse', head: 'plume', body: 'armor', wpn: 'halberd', sh: 1, wing: 0, cape: 1, scarf: 0, a: '#6a6a78', q: '#7a1a1a', m: '#c8ccd8', b: '#d8a83a', Y: '#ffe08a', mc: '#3a3a40', mm: '#1a1a1a', horn: 0 }
});
A('cav+cle+sha', {
  t: '망자의검성',
  fl: '죽어서도 칼을 놓지 않은 검은 기사.',
  role: ['cav', 'sha', 'cle'],
  lean: 'atk',
  sk: '해골말 돌진',
  ul: '사령육참',
  ulfl: '살아 있는 것은 모두 멈춰라!',
  say: '나는 이미 죽었다. 그래서 겁도 없다.',
  fx: 'dark', ufx: 'slash', ic: 'drain', uic: 'skull',
  lk: { k: 'horse', head: 'skull', body: 'armor', wpn: 'gsword', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#2a2a34', q: '#3a0a2a', m: '#9ab0b8', b: '#6aff9a', Y: '#4aff8a', mc: '#1a1a1a', mm: '#6aff9a', horn: 0 }
});
A('cav+fly+inf', {
  t: '천하대원수',
  fl: '하늘과 땅의 모든 군대를 한 손으로 지휘하는 장수.',
  role: ['inf', 'fly', 'cav'],
  lean: 'def',
  sk: '군기 휘두르기',
  ul: '전군 돌격 명령',
  ulfl: '전군, 내 깃발을 따라라!',
  say: '오늘부터 이 땅은 내 깃발 아래다.',
  fx: 'buffRed', ufx: 'charge', ic: 'horn', uic: 'shieldbash',
  lk: { k: 'horse', head: 'orc', body: 'armor', wpn: 'axe', sh: 1, wing: 0, cape: 1, scarf: 0, a: '#8a2a1a', q: '#3a1a10', m: '#a8a8a8', b: '#e8b040', Y: '#ff5a3a', mc: '#2a1a14', mm: '#8a2a1a', horn: 0 }
});
A('cav+fly+mag', {
  t: '혜성의기사',
  fl: '말꼬리에 붙은 불꽃으로 밤하늘을 가르는 기사.',
  role: ['fly', 'mag', 'cav'],
  lean: 'mag',
  sk: '꼬리불 낙하',
  ul: '하늘 긴 꼬리',
  ulfl: '소원 빌 틈도 없을 거야!',
  say: '다음에 언제 올지는 나도 몰라.',
  fx: 'meteor', ufx: 'charge', ic: 'meteor', uic: 'star',
  lk: { k: 'peg', head: 'hood', body: 'robe', wpn: 'wand', sh: 0, wing: 2, cape: 1, scarf: 0, a: '#3a4ab8', q: '#1a1a4a', m: '#e0e8ff', b: '#ffe27a', Y: '#7ad8ff', mc: '#e8f0ff', mm: '#8ad0ff', horn: 1 }
});
A('cav+fly+mar', {
  t: '야천의암살자',
  fl: '달이 구름 뒤에 숨는 순간 적진을 가로지르는 하늘의 자객.',
  role: ['fly', 'mar', 'cav'],
  lean: 'atk',
  sk: '검은 날개 기습',
  ul: '달 없는 밤',
  ulfl: '악! 들킨 적은 한 번도 없다는 것이다!',
  say: '조용히 들어가서 조용히 끝낸다.',
  fx: 'dive', ufx: 'thrust', ic: 'dive', uic: 'pin',
  lk: { k: 'hawk', head: 'band', body: 'tunic', wpn: 'kunai', sh: 0, wing: 2, cape: 0, scarf: 1, a: '#4a5a3a', q: '#2a3020', m: '#5a5a5a', b: '#c8b060', Y: '#9aff6a', mc: '#5a4a3a', mm: '#3a3020', horn: 0 }
});
A('cav+fly+mon', {
  t: '태양신기사',
  fl: '태양이 내뿜는 불꽃을 타고 적진을 달리는 빛의 기사.',
  role: ['cav', 'mon', 'fly'],
  lean: 'mag',
  sk: '번쩍 햇불 질주',
  ul: '눈부신 섬광탄',
  ulfl: '눈 감아! 늦었으면 어쩔 수 없고!',
  say: '너무 밝아서 미안. 원래 이래.',
  fx: 'holy', ufx: 'thunder', ic: 'sun', uic: 'lamp',
  lk: { k: 'peg', head: 'crown', body: 'robe', wpn: 'staff', sh: 0, wing: 2, cape: 1, scarf: 0, a: '#ffb020', q: '#c84a10', m: '#fff0b0', b: '#ffffff', Y: '#ffe040', mc: '#fff4d0', mm: '#ffb040', horn: 0 }
});
A('cav+fly+pike', {
  t: '금익창황',
  fl: '금빛 날개를 접고 먹구름을 뚫어 적진에 창을 꽂는 기사.',
  role: ['cav', 'fly', 'pike'],
  lean: 'atk',
  sk: '금빛 돌풍',
  ul: '낙뢰십자창',
  ulfl: '창끝에 벼락을 싣는다!',
  say: '내 그림자가 보이면 벌써 늦었다.',
  fx: 'wind', ufx: 'thunder', ic: 'hunt', uic: 'skewer',
  lk: { k: 'hawk', head: 'helm', body: 'armor', wpn: 'spear', sh: 0, wing: 2, cape: 0, scarf: 0, a: '#b07838', q: '#5a3a1a', m: '#d0d0d8', b: '#f0f0f0', Y: '#ffd27a', mc: '#8a5a2a', mm: '#f4f0e8', horn: 0 }
});
A('cav+fly+sha', {
  t: '악몽의지배자',
  fl: '잠든 사람의 꿈속을 달리는 검은 불꽃 말.',
  role: ['fly', 'cav', 'sha'],
  lean: 'hp',
  sk: '잠결 말발굽',
  ul: '깨지 않는 밤',
  ulfl: '깨어나도 꿈이다. 소리쳐 봐!',
  say: '눈 감아. 이제부터 내 시간이다.',
  fx: 'curse', ufx: 'dark', ic: 'hoof', uic: 'hex',
  lk: { k: 'peg', head: 'darkhood', body: 'robe', wpn: 'sstaff', sh: 0, wing: 2, cape: 1, scarf: 0, a: '#1a1a2a', q: '#3a0a4a', m: '#6a6a8a', b: '#ff3a8a', Y: '#a03aff', mc: '#120a18', mm: '#ff4a2a', horn: 1 }
});
A('cav+inf+mag', {
  t: '강철파괴신',
  fl: '성벽을 마주치면 한층 더 속도를 내는 강철의 화신.',
  role: ['cav', 'inf', 'mag'],
  lean: 'def',
  sk: '강철 들이받기',
  ul: '대폭주',
  ulfl: '비켜! 브레이크는 없다!',
  say: '나는 안 멈춘다. 비키는 건 너희다.',
  fx: 'charge', ufx: 'quake', ic: 'charge', uic: 'bolt',
  lk: { k: 'horse', head: 'mask', body: 'armor', wpn: 'mace', sh: 1, wing: 0, cape: 0, scarf: 0, a: '#5a5a62', q: '#3a3a42', m: '#e07a2a', b: '#ffb030', Y: '#ff7a20', mc: '#4a4a52', mm: '#2a2a30', horn: 1 }
});
A('cav+inf+mar', {
  t: '태산거신',
  fl: '산보다 크고 바위보다 단단한 옛 거인.',
  role: ['inf', 'mar', 'cav'],
  lean: 'hp',
  sk: '태산진각',
  ul: '천지개벽',
  ulfl: '악! 하늘도 내가 들고 있다는 것이다!',
  say: '작아서 안 보였다. 미안하다.',
  fx: 'quake', ufx: 'brace', ic: 'wave', uic: 'bulwark',
  lk: { k: 'human', head: 'bald', body: 'armor', wpn: 'gaunt', sh: 0, wing: 0, cape: 0, scarf: 0, a: '#8a7a6a', q: '#4a3a2a', m: '#b8a890', b: '#e0c890', Y: '#c0a070' }
});
A('cav+inf+mon', {
  t: '승전의성기사',
  fl: '패색이 짙을수록 가장 먼저 승리의 잔을 드는 기사.',
  role: ['mon', 'inf', 'cav'],
  lean: 'hp',
  sk: '황금 잔의 섬광',
  ul: '승리의 축배',
  ulfl: '약속했지? 오늘은 다 같이 건배다!',
  say: '잔은 셋 다 채워 놔. 내가 데려올 테니.',
  fx: 'buffGold', ufx: 'heal', ic: 'star', uic: 'sanct',
  lk: { k: 'horse', head: 'plume', body: 'armor', wpn: 'orb', sh: 1, wing: 0, cape: 1, scarf: 0, a: '#f0d870', q: '#7a1a3a', m: '#fff6d0', b: '#ffffff', Y: '#ffe890', mc: '#f8f4e8', mm: '#e8c860', horn: 0 }
});
A('cav+inf+pike', {
  t: '대지분쇄왕',
  fl: '말을 달려 성벽을 허물고 도끼창을 내려쳐 땅을 가르는 왕.',
  role: ['cav', 'pike', 'inf'],
  lean: 'atk',
  sk: '성벽 가르기',
  ul: '대지 붕괴',
  ulfl: '성벽 아래 땅부터 뒤집는다!',
  say: '이 성, 문이 어디였지? 아, 이제 여기네.',
  fx: 'thrust', ufx: 'quake', ic: 'shieldbash', uic: 'brace',
  lk: { k: 'horse', head: 'knot', body: 'armor', wpn: 'halberd', sh: 1, wing: 0, cape: 0, scarf: 0, a: '#f0b020', q: '#3a3a3a', m: '#9a9aa0', b: '#2a2a2a', Y: '#ffcc30', mc: '#6a5030', mm: '#2a1a10', horn: 0 }
});
A('cav+inf+sha', {
  t: '함락의마왕',
  fl: '목마 한 필에 군세를 감춰 철옹성을 무너뜨린 책략가.',
  role: ['sha', 'cav', 'inf'],
  lean: 'hp',
  sk: '목마의 복병',
  ul: '성문이 열린 밤',
  ulfl: '선물 고마웠지? 이제 열어 볼까!',
  say: '쉿. 다들 숨 참아. 곧 문이 열린다.',
  fx: 'thunder', ufx: 'poison', ic: 'cover', uic: 'drain',
  lk: { k: 'horse', head: 'darkhood', body: 'tunic', wpn: 'kunai', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#8a5a2a', q: '#5a3a1a', m: '#b0b0b0', b: '#d8b878', Y: '#7a4aa0', mc: '#a0703a', mm: '#5a3a1a', horn: 0 }
});
A('cav+mag+mar', {
  t: '사막폭풍왕',
  fl: '모래폭풍을 휘파람으로 불러 모으는 유목민의 왕.',
  role: ['cav', 'mar', 'mag'],
  lean: 'mag',
  sk: '초원 바람 질주',
  ul: '모래폭풍 몰이',
  ulfl: '바람이 부는 쪽이 우리 집이다!',
  say: '오늘 밤은 어디서 잘까? 저쪽 진영 어때?',
  fx: 'wind', ufx: 'thunder', ic: 'haste', uic: 'gust',
  lk: { k: 'horse', head: 'band', body: 'tunic', wpn: 'lbow', sh: 0, wing: 0, cape: 0, scarf: 1, a: '#c8783a', q: '#2a6a8a', m: '#a08060', b: '#e8d0a0', Y: '#ffd090', mc: '#9a6a3a', mm: '#2a1a10', horn: 0 }
});
A('cav+mag+mon', {
  t: '신검의창조자',
  fl: '신들의 무기를 벼리고 부러진 전설의 검을 다시 잇는 장인.',
  role: ['mon', 'mag', 'cav'],
  lean: 'mag',
  sk: '불꽃의 망치',
  ul: '신검의 탄생',
  ulfl: '검이 운다. 이제 꺼낼 때다!',
  say: '대충은 없다. 다시 두드린다.',
  fx: 'fire', ufx: 'buffGold', ic: 'flame', uic: 'star',
  lk: { k: 'horse', head: 'knot', body: 'tunic', wpn: 'mace', sh: 0, wing: 0, cape: 0, scarf: 0, a: '#8a4a2a', q: '#3a2a20', m: '#d0d0d0', b: '#ffb040', Y: '#ff8030', mc: '#5a4030', mm: '#1a1410', horn: 0 }
});
A('cav+mag+pike', {
  t: '지축의파괴신',
  fl: '성벽보다 높은 어깨로 산맥을 밀어내는 거대한 짐승.',
  role: ['pike', 'mag', 'cav'],
  lean: 'atk',
  sk: '땅울림 엄니',
  ul: '대지진군',
  ulfl: '쿵! 쿵! 땅이 내 발에 운다!',
  say: '작은 것들은 밟히기 전에 비켜라.',
  fx: 'quake', ufx: 'charge', ic: 'horn', uic: 'hoof',
  lk: { k: 'horse', head: 'orc', body: 'armor', wpn: 'spear', sh: 0, wing: 0, cape: 0, scarf: 0, a: '#6a5a3a', q: '#3a2a1a', m: '#e8e0c8', b: '#a08050', Y: '#c06a2a', mc: '#5a4a3a', mm: '#2a2018', horn: 1 }
});
A('cav+mag+sha', {
  t: '환영마황',
  fl: '사막 한복판에 유령 도시를 통째로 불러내는 환술사.',
  role: ['mag', 'cav', 'sha'],
  lean: 'mag',
  sk: '사막의 신기루',
  ul: '타오르는 아지랑이',
  ulfl: '가까이 와 봐. 아무것도 없을걸?',
  say: '내가 보여? 그건 내가 아니야.',
  fx: 'buffBlue', ufx: 'fire', ic: 'retreat', uic: 'sun',
  lk: { k: 'horse', head: 'veil', body: 'robe', wpn: 'wand', sh: 0, wing: 0, cape: 1, scarf: 1, a: '#e8c890', q: '#c8608a', m: '#f0e0b0', b: '#8ae8ff', Y: '#ffb0e0', mc: '#e0c090', mm: '#c89060', horn: 0 }
});
A('cav+mar+mon', {
  t: '북해의패왕',
  fl: '뿔 투구 쓰고 큰 배로 바다를 건너온 뱃사람.',
  role: ['mon', 'mar', 'cav'],
  lean: 'hp',
  sk: '뱃머리 박치기',
  ul: '용머리배 상륙',
  ulfl: '악! 노를 저어라! 해변이 보인다는 것이다!',
  say: '배 대라! 오늘은 육지 구경이다!',
  fx: 'water', ufx: 'holy', ic: 'shieldbash', uic: 'horn',
  lk: { k: 'human', head: 'horned', body: 'armor', wpn: 'axe', sh: 1, wing: 0, cape: 1, scarf: 0, a: '#7a5a3a', q: '#2a5a8a', m: '#c0c4cc', b: '#e8c050', Y: '#8ad0ff' }
});
A('cav+mar+pike', {
  t: '초원의창왕',
  fl: '강을 건너는 동안 창끝의 이슬 한 방울도 놓치지 않는 기마 무사.',
  role: ['mar', 'pike', 'cav'],
  lean: 'def',
  sk: '휘파람 창끝',
  ul: '강물 건너 돌격',
  ulfl: '말아, 달려라! 강물쯤이야!',
  say: '말 위가 내 집이다. 내려올 일 없다.',
  fx: 'thrust', ufx: 'water', ic: 'pin', uic: 'charge',
  lk: { k: 'horse', head: 'hood', body: 'tunic', wpn: 'sword', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#8a1a2a', q: '#2a2a3a', m: '#d8d8e0', b: '#e8c060', Y: '#ff7a6a', mc: '#3a2418', mm: '#120c08', horn: 0 }
});
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var A = DS.ascAdd; if (!A) return;

A('cav+mar+sha', {
  t: '황금뇌제',
  fl: '황금 도시의 문을 열고 금빛 벼락을 쏟아 내는 왕.',
  role: ['cav', 'mar', 'sha'],
  lean: 'atk',
  sk: '황금 물결 질주',
  ul: '금빛 벼락 고리',
  ulfl: '악! 반짝이는 건 전부 금이라는 것이다!',
  say: '금빛 길을 따라오너라. 끝에 내가 있다.',
  fx: 'water', ufx: 'thunder', ic: 'wave', uic: 'bolt',
  lk: { k: 'horse', head: 'crown', body: 'armor', wpn: 'trident', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#e8b830', q: '#7a4a10', m: '#fff0a0', b: '#ffd700', Y: '#ffe066', mc: '#c8a040', mm: '#fff2b0', horn: 0 }
});

A('cav+mon+pike', {
  t: '적관창성',
  fl: '병사 백 명을 이끄는 붉은 깃털 투구의 지휘관.',
  role: ['pike', 'mon', 'cav'],
  lean: 'def',
  sk: '적관십자창',
  ul: '독수리 깃발 돌격',
  ulfl: '깃발을 따르라! 한 줄로 뚫는다!',
  say: '백 명이 하나처럼. 대열 맞춰!',
  fx: 'holy', ufx: 'charge', ic: 'skewer', uic: 'charge',
  lk: { k: 'horse', head: 'plume', body: 'armor', wpn: 'spear', sh: 1, wing: 0, cape: 1, scarf: 0, a: '#b8302a', q: '#6a1410', m: '#d8d0c0', b: '#e0b040', Y: '#ffcf70', mc: '#8a6040', mm: '#3a2a20', horn: 0 }
});

A('cav+mon+sha', {
  t: '그림자상왕',
  fl: '밤마다 열리는 시장에서 천둥과 벼락까지 사들인 거상.',
  role: ['cav', 'sha', 'mon'],
  lean: 'res',
  sk: '그림자 밀거래',
  ul: '벼락 경매',
  ulfl: '낙찰! 배달은 머리 위로 해 드리죠!',
  say: '천둥은 다 팔렸고요. 벼락은 좀 남았습니다.',
  fx: 'dark', ufx: 'thunder', ic: 'drain', uic: 'hex',
  lk: { k: 'horse', head: 'darkhood', body: 'robe', wpn: 'kunai', sh: 0, wing: 0, cape: 1, scarf: 1, a: '#2a2a34', q: '#4a1a4a', m: '#9a9aa8', b: '#c89a30', Y: '#7a3aa0', mc: '#1a1a20', mm: '#5a4a60', horn: 0 }
});

A('cav+pike+sha', {
  t: '미궁패왕',
  fl: '침입자를 뿔로 꿰어 미궁의 벽에 내리꽂는 황소 왕.',
  role: ['sha', 'pike', 'cav'],
  lean: 'atk',
  sk: '미궁 뿔찌르기',
  ul: '미궁붕괴',
  ulfl: '문은 닫혔다. 이제 뛰어 봐라!',
  say: '출구를 찾나? 네가 들어온 문을 봐라.',
  fx: 'thrust', ufx: 'charge', ic: 'horn', uic: 'charge',
  lk: { k: 'human', head: 'horned', body: 'armor', wpn: 'axe', sh: 0, wing: 0, cape: 0, scarf: 0, a: '#6a3a20', q: '#3a1a10', m: '#a0a0a0', b: '#c04020', Y: '#c03020' }
});

A('cle+fly+inf', {
  t: '하늘을진자',
  fl: '온 하늘을 두 어깨에 지고 버티는 거인.',
  role: ['inf', 'cle', 'fly'],
  lean: 'def',
  sk: '하늘 기둥 장풍',
  ul: '하늘의 추락',
  ulfl: '잠깐 내려놓겠다. 무거우니 비켜라!',
  say: '하늘이 무겁다고? 나한텐 딱 좋다.',
  fx: 'palm', ufx: 'quake', ic: 'brace', uic: 'dive',
  lk: { k: 'human', head: 'band', body: 'gi', wpn: 'fists', sh: 0, wing: 0, cape: 0, scarf: 0, a: '#8a7a5a', q: '#4a5a7a', m: '#c0b090', b: '#6a8ac0', Y: '#9ab8ff' }
});

A('cle+fly+mag', {
  t: '차원권성',
  fl: '두 지점을 맞접어 적의 코앞에 주먹을 꽂는 공간의 달인.',
  role: ['cle', 'mag', 'fly'],
  lean: 'atk',
  sk: '허공 밟기',
  ul: '차원 붕괴',
  ulfl: '여기? 아니, 벌써 네 머리 위다!',
  say: '거리는 숫자일 뿐. 바로 갑니다.',
  fx: 'fist', ufx: 'dive', ic: 'haste', uic: 'star',
  lk: { k: 'human', head: 'wizhat', body: 'robe', wpn: 'gaunt', sh: 0, wing: 1, cape: 0, scarf: 0, a: '#5a3ac0', q: '#2a1a6a', m: '#d0d0ff', b: '#40e0ff', Y: '#a070ff' }
});

A('cle+fly+mar', {
  t: '혈해의포식자',
  fl: '핏빛 파도 아래서 함선을 한입에 가르는 심해의 사냥꾼.',
  role: ['fly', 'cle', 'mar'],
  lean: 'hp',
  sk: '침몰의 송곳니',
  ul: '혈해의 아귀',
  ulfl: '악! 이 바다는 내 밥상이라는 것이다!',
  say: '피 한 방울이면 네가 어디 있든 찾는다.',
  fx: 'dive', ufx: 'water', ic: 'hook', uic: 'wave',
  lk: { k: 'dragon', head: 'bald', body: 'tunic', wpn: 'trident', sh: 0, wing: 0, cape: 0, scarf: 0, a: '#3a5a70', q: '#1a2a40', m: '#e8f0f0', b: '#80a0b0', Y: '#4ab0d0', mc: '#5a7a90', mm: '#dfe8ee', horn: 0 }
});

A('cle+fly+mon', {
  t: '소원의마신',
  fl: '낡은 램프를 문지르면 연기와 함께 나오는 정령.',
  role: ['cle', 'fly', 'mon'],
  lean: 'res',
  sk: '소원 세 주먹',
  ul: '램프 속 회오리',
  ulfl: '소원은 하나! 너희를 날려 버리는 것!',
  say: '주인님, 소원을 말씀하세요. 셋까지만.',
  fx: 'fist', ufx: 'wind', ic: 'lamp', uic: 'gust',
  lk: { k: 'human', head: 'knot', body: 'gi', wpn: 'fists', sh: 0, wing: 0, cape: 0, scarf: 1, a: '#3a80e0', q: '#a02a80', m: '#ffd84a', b: '#ffcc33', Y: '#70c8ff' }
});

A('cle+fly+pike', {
  t: '천년장승신',
  fl: '천 년 묵은 장승에 깃들어 마을 어귀를 지키는 수호신.',
  role: ['pike', 'cle', 'fly'],
  lean: 'res',
  sk: '장승의 눈',
  ul: '천 년의 일격',
  ulfl: '저 문턱은 넘지 못한다!',
  say: '내가 여기 선 뒤로 이 마을엔 성벽이 없지.',
  fx: 'palm', ufx: 'quake', ic: 'ward', uic: 'dive',
  lk: { k: 'human', head: 'mask', body: 'robe', wpn: 'halberd', sh: 0, wing: 0, cape: 0, scarf: 0, a: '#8a5a2a', q: '#c03a2a', m: '#5a3a1a', b: '#2a2a2a', Y: '#e0a050' }
});

A('cle+fly+sha', {
  t: '검은산의군주',
  fl: '높은 산에서 날아올라 제 그림자로 골짜기를 덮는 거대한 새.',
  role: ['cle', 'sha', 'fly'],
  lean: 'res',
  sk: '벼랑 끝의 발톱',
  ul: '안데스의 그늘',
  ulfl: '빙글빙글 돌다가 한 번에 내려간다!',
  say: '기다리는 건 자신 있다. 아주 오래.',
  fx: 'poison', ufx: 'dive', ic: 'drain', uic: 'dive',
  lk: { k: 'hawk', head: 'bald', body: 'tunic', wpn: 'gaunt', sh: 0, wing: 0, cape: 0, scarf: 1, a: '#2a2a2a', q: '#f0f0f0', m: '#c08060', b: '#e0dcd0', Y: '#8a4a8a', mc: '#222226', mm: '#f2f2f2', horn: 0 }
});

A('cle+inf+mag', {
  t: '마안의사왕',
  fl: '눈만 마주쳐도 돌이 된다는 뱀들의 왕.',
  role: ['mag', 'cle', 'inf'],
  lean: 'mag',
  sk: '돌이 되는 눈빛',
  ul: '맹독의 숨결',
  ulfl: '눈을 뜨는 순간, 돌이 된다.',
  say: '눈을 감는 게 좋을 거다. 쉬익.',
  fx: 'curse', ufx: 'fire', ic: 'hex', uic: 'flame',
  lk: { k: 'human', head: 'hood', body: 'robe', wpn: 'wand', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#3a8a3a', q: '#1a4a2a', m: '#c0e040', b: '#e0d040', Y: '#a0ff40' }
});

A('cle+inf+mar', {
  t: '칠해총사령관',
  fl: '칼끝이 가리키는 곳에 모든 함대의 포화를 모으는 해병.',
  role: ['mar', 'cle', 'inf'],
  lean: 'hp',
  sk: '전열 호령',
  ul: '칠해의 일제사격',
  ulfl: '전 함대, 내 칼끝을 향해 쏴라!',
  say: '악! 칼 한 번에 일곱 바다가 움직인다는 것이다!',
  fx: 'palm', ufx: 'water', ic: 'horn', uic: 'wave',
  lk: { k: 'human', head: 'tricorn', body: 'tunic', wpn: 'sword', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#1a3a7a', q: '#c02a2a', m: '#e0e0e0', b: '#e8c040', Y: '#5a8aff' }
});

A('cle+inf+mon', {
  t: '심판의해치',
  fl: '옳고 그름을 가려 나쁜 이를 뿔로 받는 상상의 짐승.',
  role: ['inf', 'cle', 'mon'],
  lean: 'def',
  sk: '옳고 그름 가르기',
  ul: '정의의 외뿔',
  ulfl: '나쁜 놈은 이리 와라. 뿔 맛 좀 봐라!',
  say: '거짓말은 안 통한다. 냄새로 안다.',
  fx: 'palm', ufx: 'guard', ic: 'sanct', uic: 'horn',
  lk: { k: 'human', head: 'horned', body: 'armor', wpn: 'mace', sh: 1, wing: 0, cape: 0, scarf: 0, a: '#e0b030', q: '#2a8a5a', m: '#f0e0a0', b: '#3ac080', Y: '#80ffb0' }
});

A('cle+inf+pike', {
  t: '불면의창귀',
  fl: '해가 천 번 뜨는 동안 단 한 번도 성문을 내주지 않은 파수꾼.',
  role: ['inf', 'pike', 'cle'],
  lean: 'hp',
  sk: '불침의 창륜',
  ul: '천야 연환격',
  ulfl: '여기서 밤을 새운 건 나 하나로 족하다!',
  say: '눈 좀 붙이라고? 자네 먼저 자게.',
  fx: 'thrust', ufx: 'fist', ic: 'pin', uic: 'shieldbash',
  lk: { k: 'human', head: 'helm', body: 'armor', wpn: 'halberd', sh: 1, wing: 0, cape: 0, scarf: 0, a: '#7a8a9a', q: '#3a4a5a', m: '#e0e8f0', b: '#4ac0e0', Y: '#a0e0ff' }
});

A('cle+inf+sha', {
  t: '백골군주',
  fl: '무너진 무덤에서 전우들의 뼈를 일으켜 세우는 불사의 기사.',
  role: ['inf', 'cle', 'sha'],
  lean: 'hp',
  sk: '무덤 흙 장풍',
  ul: '죽지 않는 뼈 방패',
  ulfl: '이미 죽었다. 또 죽을 일은 없다!',
  say: '뼈마디가 쑤신다. 싸울 날씨다.',
  fx: 'dark', ufx: 'shield', ic: 'skull', uic: 'bulwark',
  lk: { k: 'human', head: 'skull', body: 'bones', wpn: 'sword', sh: 1, wing: 0, cape: 0, scarf: 0, a: '#d8d0b8', q: '#3a3a2a', m: '#7a7a6a', b: '#5a8a4a', Y: '#70ff90' }
});

A('cle+mag+mar', {
  t: '폭포의무신',
  fl: '절벽을 타고 쏟아지는 폭포를 손바닥 위에 거둬들인 무신.',
  role: ['mar', 'cle', 'mag'],
  lean: 'mag',
  sk: '폭포를 거스른 장',
  ul: '하늘 쏟아붓기',
  ulfl: '악! 하늘에 모아 둔 물을 몽땅 쏟겠습니다!',
  say: '악! 폭포를 거꾸로 타고 올라왔습니다!',
  fx: 'chi', ufx: 'water', ic: 'gust', uic: 'wave',
  lk: { k: 'human', head: 'veil', body: 'robe', wpn: 'staff', sh: 0, wing: 0, cape: 0, scarf: 0, a: '#4ab0e0', q: '#1a5a8a', m: '#e0f8ff', b: '#f0f8ff', Y: '#a0e8ff' }
});

A('cle+mag+mon', {
  t: '겁화마신',
  fl: '사막 모래 속 불길에서 태어난 불의 정령.',
  role: ['cle', 'mag', 'mon'],
  lean: 'atk',
  sk: '겁화연권',
  ul: '사막의 불폭풍',
  ulfl: '모래도 녹는다. 너도 녹아라!',
  say: '덥다고? 이제 시작이다.',
  fx: 'fist', ufx: 'fire', ic: 'flame', uic: 'sun',
  lk: { k: 'human', head: 'orc', body: 'gi', wpn: 'fists', sh: 0, wing: 0, cape: 0, scarf: 0, a: '#e04a1a', q: '#7a1a0a', m: '#ffb040', b: '#ffe060', Y: '#ff7a20' }
});

A('cle+mag+pike', {
  t: '무간옥주',
  fl: '바다 한가운데 세운 감옥에 악귀들마저 가두는 옥사장.',
  role: ['pike', 'cle', 'mag'],
  lean: 'def',
  sk: '지옥의 쇠창살',
  ul: '나갈 문 없는 섬',
  ulfl: '여기 들어오면 나가는 문은 없다.',
  say: '점호 시간이다. 한 명도 빠짐없이.',
  fx: 'thrust', ufx: 'ward', ic: 'skewer', uic: 'ward',
  lk: { k: 'human', head: 'band', body: 'tunic', wpn: 'club', sh: 0, wing: 0, cape: 0, scarf: 0, a: '#5a6070', q: '#e8e8e8', m: '#3a3a40', b: '#f0c020', Y: '#6a7a90' }
});

A('cle+mag+sha', {
  t: '재앙의성녀',
  fl: '세상의 재앙을 상자에 가두고 마지막 희망을 지키는 성녀.',
  role: ['mag', 'sha', 'cle'],
  lean: 'mag',
  sk: '봉인의 균열',
  ul: '재앙의 해방',
  ulfl: '희망만은 내 손에 남겨 둘게요.',
  say: '다들 물러나요. 봉인이 갈라졌어요.',
  fx: 'dark', ufx: 'fire', ic: 'plague', uic: 'star',
  lk: { k: 'human', head: 'tiara', body: 'robe', wpn: 'orb', sh: 0, wing: 0, cape: 0, scarf: 0, a: '#c04a8a', q: '#4a1a4a', m: '#f0d080', b: '#ffd0f0', Y: '#ff60c0' }
});

A('cle+mar+mon', {
  t: '여명의권성',
  fl: '수평선 너머 첫 햇살을 주먹에 담아 오는 바다의 권법가.',
  role: ['cle', 'mar', 'mon'],
  lean: 'res',
  sk: '수평선 가르기',
  ul: '바다 위의 일출',
  ulfl: '하늘과 바다 사이, 다 끌어당긴다!',
  say: '저 끝까지 가 보자. 끝이 있다면.',
  fx: 'water', ufx: 'buffGold', ic: 'wave', uic: 'sun',
  lk: { k: 'human', head: 'circlet', body: 'gi', wpn: 'beads', sh: 0, wing: 0, cape: 0, scarf: 1, a: '#f0a040', q: '#2a6ab0', m: '#fff0c0', b: '#ffe080', Y: '#ffb860' }
});

A('cle+mar+pike', {
  t: '해룡무신',
  fl: '창끝으로 바다를 가르고 여섯 번의 주먹질로 해일을 일으킨 무신.',
  role: ['mar', 'pike', 'cle'],
  lean: 'atk',
  sk: '파도를 가른 창',
  ul: '해룡육연격',
  ulfl: '악! 이번엔 바다가 물러설 차례다!',
  say: '내 발자국만 밟아. 바다가 닫히기 전에.',
  fx: 'thrust', ufx: 'kick', ic: 'mark', uic: 'fist',
  lk: { k: 'human', head: 'hood', body: 'tunic', wpn: 'spear', sh: 0, wing: 0, cape: 0, scarf: 1, a: '#5a7a3a', q: '#3a4a2a', m: '#c0c0a0', b: '#a0c060', Y: '#c8f080' }
});

A('cle+mar+sha', {
  t: '불멸의해병',
  fl: '바다에 잠긴 전우들까지 불러내 끝내 전원을 귀환시킨 해병.',
  role: ['cle', 'sha', 'mar'],
  lean: 'hp',
  sk: '전우의 주먹',
  ul: '끝나지 않은 점호',
  ulfl: '악! 마지막 한 명까지 대답해라!',
  say: '이름을 다 부르기 전엔 배 안 띄웁니다.',
  fx: 'dark', ufx: 'palm', ic: 'fist', uic: 'skull',
  lk: { k: 'human', head: 'bandage', body: 'gi', wpn: 'fists', sh: 0, wing: 0, cape: 0, scarf: 0, a: '#2a4a2a', q: '#c02020', m: '#d0c080', b: '#ffd040', Y: '#8a3ab0' }
});

A('cle+mon+pike', {
  t: '시간의파수신',
  fl: '시곗바늘이 겹치는 찰나를 지키는 거대한 종탑의 주인.',
  role: ['cle', 'pike', 'mon'],
  lean: 'res',
  sk: '시곗바늘 연타',
  ul: '정각 종소리',
  ulfl: '뎅! 뎅! 정각이다, 모두 멈춰라!',
  say: '시간 맞춰 왔습니다. 한 치도 늦지 않게.',
  fx: 'fist', ufx: 'chi', ic: 'pin', uic: 'lamp',
  lk: { k: 'human', head: 'mitre', body: 'armor', wpn: 'halberd', sh: 0, wing: 0, cape: 0, scarf: 0, a: '#b89060', q: '#2a3a5a', m: '#e8d8a0', b: '#d4af37', Y: '#f0e0a0' }
});

A('cle+mon+sha', {
  t: '명계의악성',
  fl: '노래로 저승의 문까지 열었다는 수금 악사.',
  role: ['mon', 'cle', 'sha'],
  lean: 'res',
  sk: '황천의 선율',
  ul: '돌아보지 않는 노래',
  ulfl: '뒤는 보지 않는다. 노래만 부른다.',
  say: '한 곡 들려 드리죠. 끝까지 들으세요.',
  fx: 'dark', ufx: 'holy', ic: 'skull', uic: 'star',
  lk: { k: 'human', head: 'circlet', body: 'robe', wpn: 'staff', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#f0e8d0', q: '#5a3a8a', m: '#ffd060', b: '#e0c060', Y: '#c8a0ff' }
});

A('cle+pike+sha', {
  t: '종말의책사',
  fl: '전장을 체스판으로 삼아 적의 왕을 외통수로 몰아넣는 책사.',
  role: ['sha', 'cle', 'pike'],
  lean: 'mag',
  sk: '왕의 퇴로',
  ul: '최후의 한 수',
  ulfl: '왕을 눕히시죠. 갈 곳이 없습니다.',
  say: '다음 한 수면 끝납니다. 체크.',
  fx: 'mark', ufx: 'dark', ic: 'mark', uic: 'skewer',
  lk: { k: 'human', head: 'crown', body: 'robe', wpn: 'sstaff', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#1a1a1a', q: '#f4f4f4', m: '#c0c0c0', b: '#e8e8e8', Y: '#9a6ad0' }
});

A('fly+inf+mag', {
  t: '천벌집행자',
  fl: '용을 타고 하늘에서 내려와 거대한 검으로 심판을 내리는 처형인.',
  role: ['inf', 'mag', 'fly'],
  lean: 'atk',
  sk: '용염 폭격',
  ul: '천벌의 검',
  ulfl: '내 검이 닿는 곳에 하늘이 무너진다!',
  say: '구름에 가려도 네 그림자는 보인다.',
  fx: 'fire', ufx: 'meteor', ic: 'flame', uic: 'meteor',
  lk: { k: 'dragon', head: 'helm', body: 'armor', wpn: 'gsword', sh: 0, wing: 0, cape: 0, scarf: 0, a: '#c03a2a', q: '#3a3a3a', m: '#ff9a40', b: '#ffc040', Y: '#ff5a2a', mc: '#a02a1a', mm: '#ffb070', horn: 1 }
});

A('fly+inf+mar', {
  t: '하늘의선봉장',
  fl: '성문이 열리기도 전에 적의 성벽에 깃발을 꽂는 선봉장.',
  role: ['fly', 'inf', 'mar'],
  lean: 'hp',
  sk: '선봉 낙하',
  ul: '천공의 군기',
  ulfl: '악! 선봉은 뒤를 보지 않는다는 것이다!',
  say: '제일 먼저 가겠습니다. 따라오십시오.',
  fx: 'dive', ufx: 'wind', ic: 'shieldbash', uic: 'gust',
  lk: { k: 'peg', head: 'plume', body: 'armor', wpn: 'sword', sh: 1, wing: 0, cape: 0, scarf: 0, a: '#e0e0e8', q: '#2a5ac0', m: '#f8f8ff', b: '#3a8aff', Y: '#9ad0ff', mc: '#f0f0f8', mm: '#a0c8ff', horn: 0 }
});

A('fly+inf+mon', {
  t: '폭풍지휘자',
  fl: '바람을 현으로 삼아 천둥과 번개를 지휘하는 악사.',
  role: ['inf', 'fly', 'mon'],
  lean: 'res',
  sk: '지휘봉 바람결',
  ul: '마지막 악장',
  ulfl: '모두 숨죽여라. 이제 절정이다!',
  say: '자, 첫 박자부터 갑니다. 하나, 둘.',
  fx: 'wind', ufx: 'cover', ic: 'haste', uic: 'bulwark',
  lk: { k: 'human', head: 'knot', body: 'tunic', wpn: 'wand', sh: 0, wing: 0, cape: 1, scarf: 0, a: '#1a1a2a', q: '#c02a3a', m: '#f0f0f0', b: '#ffd060', Y: '#ffe8a0' }
});

A('fly+inf+pike', {
  t: '천공성주',
  fl: '하늘에 뜬 마지막 성채의 창병들을 이끄는 수호자.',
  role: ['pike', 'fly', 'inf'],
  lean: 'def',
  sk: '성벽 창 숲',
  ul: '끝까지 버티는 요새',
  ulfl: '성문은 열리지 않는다. 절대로.',
  say: '성벽에 올라라. 창을 세워라.',
  fx: 'brace', ufx: 'thrust', ic: 'bulwark', uic: 'brace',
  lk: { k: 'dragon', head: 'plume', body: 'armor', wpn: 'halberd', sh: 1, wing: 0, cape: 0, scarf: 0, a: '#6a6a60', q: '#3a3a5a', m: '#d8d8c8', b: '#b8a070', Y: '#e0d8b0', mc: '#7a7a70', mm: '#a8a090', horn: 1 }
});

A('fly+inf+sha', {
  t: '열두고개산신',
  fl: '열두 고개 너머까지 노랫소리를 실어 나르는 산신.',
  role: ['inf', 'sha', 'fly'],
  lean: 'hp',
  sk: '고개 넘는 가락',
  ul: '열두 고개 넘기',
  ulfl: '아리랑 아라리요, 같이 넘자!',
  say: '함께 부르면 고개도 낮아진다.',
  fx: 'healDark', ufx: 'dive', ic: 'lamp', uic: 'dive',
  lk: { k: 'hawk', head: 'veil', body: 'robe', wpn: 'beads', sh: 0, wing: 0, cape: 0, scarf: 1, a: '#f4f0e8', q: '#2a6a8a', m: '#c8a060', b: '#d04050', Y: '#ffd0e0', mc: '#f8f8f8', mm: '#202020', horn: 0 }
});

})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var A = DS.ascAdd; if (!A) return;
A('fly+mag+mar', { t: '승천청룡', fl: '천 년 동안 물속에서 숨을 고르다 마침내 하늘에 오른 용.', role: ['mar', 'fly', 'mag'], lean: 'mag',
  sk: '천 년의 비늘', ul: '청룡승천', ulfl: '올라간다. 강물도 함께!', say: '물 밖에도 하늘이 있구나. 천 년 만에 보는군.',
  fx: 'thrust', ufx: 'water', ic: 'skewer', uic: 'wave',
  lk: { k: 'dragon', head: 'knot', body: 'tunic', wpn: 'spear', sh: 0, wing: 0, cape: 0, scarf: 1,
        a: '#2a7a8a', q: '#14424e', m: '#bfe8f0', b: '#7fd4c8', Y: '#4ac0e0', mc: '#2f8f8a', mm: '#a8e6dc', horn: 0 } });
A('fly+mag+mon', { t: '극광의사도', fl: '북쪽 밤하늘에 빛의 장막을 드리우는 별의 사제.', role: ['mag', 'fly', 'mon'], lean: 'res',
  sk: '하늘빛 커튼', ul: '오색 하늘불', ulfl: '온 하늘이 춤춘다. 다 같이 타올라라!', say: '밤이 길수록 나는 더 밝다.',
  fx: 'ward', ufx: 'fire', ic: 'ward', uic: 'sun',
  lk: { k: 'peg', head: 'tiara', body: 'robe', wpn: 'wand', sh: 0, wing: 2, cape: 1, scarf: 0,
        a: '#3ad69a', q: '#6a3ac8', m: '#d8fff0', b: '#ff7ae0', Y: '#5affc0', mc: '#e8f4ff', mm: '#7affd0', horn: 0 } });
A('fly+mag+pike', { t: '천둥창신', fl: '먹구름을 타고 다니며 벼락을 던지는 창잡이.', role: ['fly', 'mag', 'pike'], lean: 'atk',
  sk: '벼락 급강하', ul: '하늘 갈라 창벼락', ulfl: '번쩍! 소리는 그다음에 온다!', say: '구름이 모였다. 이제 친다.',
  fx: 'dive', ufx: 'thunder', ic: 'dive', uic: 'bolt',
  lk: { k: 'hawk', head: 'plume', body: 'armor', wpn: 'spear', sh: 0, wing: 2, cape: 1, scarf: 0,
        a: '#f2d23a', q: '#2a3a7a', m: '#e8f0ff', b: '#ffffff', Y: '#8ab8ff', mc: '#4a5a8a', mm: '#ffe85a', horn: 0 } });
A('fly+mag+sha', { t: '일식의마왕', fl: '태양을 집어삼켜 한낮을 밤으로 바꾸는 마왕.', role: ['sha', 'mag', 'fly'], lean: 'mag',
  sk: '해 테두리 불', ul: '달이 삼킨 해', ulfl: '해가 사라졌다. 아무도 나를 못 본다!', say: '대낮인데 별이 보이지? 나 때문이다.',
  fx: 'fire', ufx: 'dark', ic: 'flame', uic: 'drain',
  lk: { k: 'dragon', head: 'darkhood', body: 'robe', wpn: 'orb', sh: 0, wing: 2, cape: 1, scarf: 0,
        a: '#1a1426', q: '#3a1a4a', m: '#ffb83a', b: '#ff7a1a', Y: '#ffcf4a', mc: '#241a30', mm: '#ff9a3a', horn: 1 } });
A('fly+mar+mon', { t: '대양의수호신', fl: '표류한 이들을 찾아 수평선 너머까지 나는 바다의 수호자.', role: ['mar', 'mon', 'fly'], lean: 'hp',
  sk: '등대의 날개', ul: '폭풍 속의 구원', ulfl: '악! 한 명도 바다에 두고 안 간다는 것이다!', say: '바람이 멎으면 내가 날갯짓을 하면 돼.',
  fx: 'holy', ufx: 'water', ic: 'gust', uic: 'cover',
  lk: { k: 'hawk', head: 'band', body: 'tunic', wpn: 'staff', sh: 0, wing: 2, cape: 0, scarf: 1,
        a: '#f4f6fa', q: '#2a5a9a', m: '#c8a86a', b: '#3a3a3a', Y: '#a8d8ff', mc: '#f0f2f6', mm: '#2a2a34', horn: 0 } });
A('fly+mar+pike', { t: '심연사냥꾼', fl: '하늘에서 갈고리창을 던져 바다 밑의 거수까지 건져 올리는 사냥꾼.', role: ['fly', 'pike', 'mar'], lean: 'atk',
  sk: '심연 낚아채기', ul: '바다를 뜨는 그물', ulfl: '악! 그물 안에 든 바다까지 끌어올린다!', say: '제일 굵은 줄로 줘. 오늘은 섬을 낚을 거야.',
  fx: 'dive', ufx: 'hook', ic: 'hook', uic: 'pin',
  lk: { k: 'hawk', head: 'bald', body: 'tunic', wpn: 'halberd', sh: 0, wing: 2, cape: 0, scarf: 1,
        a: '#f6efe0', q: '#d88a2a', m: '#9aa8b8', b: '#ffb03a', Y: '#ffd8a0', mc: '#faf6ee', mm: '#f2a03a', horn: 0 } });
A('fly+mar+sha', { t: '유령함대제독', fl: '영원히 항구에 닿지 못하고 떠도는 유령선의 선장.', role: ['mar', 'sha', 'fly'], lean: 'hp',
  sk: '망령의 순풍', ul: '저주받은 함대', ulfl: '악! 이 배는 절대 가라앉지 않는다는 것이다!', say: '항구는 없다. 하늘이 내 바다다.',
  fx: 'dark', ufx: 'dive', ic: 'plague', uic: 'skull',
  lk: { k: 'human', head: 'tricorn', body: 'bones', wpn: 'sword', sh: 0, wing: 1, cape: 1, scarf: 0,
        a: '#5a8a7a', q: '#1e3a34', m: '#a8c8b8', b: '#8affd0', Y: '#4affb0' } });
A('fly+mon+pike', { t: '불의해방자', fl: '하늘에서 불을 몰래 가져와 사람에게 준 거인.', role: ['mon', 'fly', 'pike'], lean: 'res',
  sk: '태초의 불씨', ul: '첫 불의 선물', ulfl: '이 불은 모두의 것이다. 받아라!', say: '벌은 내가 받는다. 불은 너희가 가져라.',
  fx: 'buffRed', ufx: 'holy', ic: 'brace', uic: 'lamp',
  lk: { k: 'peg', head: 'circlet', body: 'robe', wpn: 'staff', sh: 0, wing: 2, cape: 1, scarf: 0,
        a: '#c87a3a', q: '#7a3a1a', m: '#ffd27a', b: '#ffa83a', Y: '#ff7a2a', mc: '#f2e6d0', mm: '#ff8a3a', horn: 0 } });
A('fly+mon+sha', { t: '악령대공', fl: '성문을 두드린 자의 머리 위에 성을 통째로 떨어뜨리는 악령.', role: ['fly', 'sha', 'mon'], lean: 'atk',
  sk: '빗장 부수기', ul: '성채낙하', ulfl: '그리 탐나던 성이다. 받아라!', say: '손님이 왔군. 성문을 열어 드려라.',
  fx: 'dive', ufx: 'curse', ic: 'hex', uic: 'mark',
  lk: { k: 'human', head: 'veil', body: 'robe', wpn: 'wand', sh: 0, wing: 1, cape: 0, scarf: 0,
        a: '#c8d0e8', q: '#7a6aa8', m: '#e8e0ff', b: '#b8a8ff', Y: '#9a8aff' } });
A('fly+pike+sha', { t: '혈월백작', fl: '천 년 된 성의 주인. 달이 붉어지면 박쥐 떼와 함께 날아오른다.', role: ['fly', 'sha', 'pike'], lean: 'hp',
  sk: '박쥐 떼 낙하', ul: '핏빛 가시 숲', ulfl: '해가 뜨기 전에 끝내 주지.', say: '어서 오게. 저녁 먹을 시간이군.',
  fx: 'dark', ufx: 'thrust', ic: 'dive', uic: 'skewer',
  lk: { k: 'human', head: 'darkhood', body: 'armor', wpn: 'halberd', sh: 0, wing: 2, cape: 1, scarf: 0,
        a: '#2a0a12', q: '#9a0a1a', m: '#e8e8f0', b: '#ff2a3a', Y: '#c8102a' } });
A('inf+mag+mar', { t: '심연용황', fl: '꼬리를 한 번 휘둘러 섬을 뒤집는 바다 밑의 고대 용.', role: ['mar', 'mag', 'inf'], lean: 'def',
  sk: '심연의 숨결', ul: '해룡의 역린', ulfl: '악! 바다 전체가 내 몸이라는 것이다!', say: '배들아, 길을 비켜라.',
  fx: 'fire', ufx: 'water', ic: 'flame', uic: 'wave',
  lk: { k: 'human', head: 'horned', body: 'armor', wpn: 'trident', sh: 1, wing: 0, cape: 0, scarf: 0,
        a: '#1a4a6a', q: '#0a2a3a', m: '#7ae0ff', b: '#3affd8', Y: '#1a8aff' } });
A('inf+mag+mon', { t: '천기대현자', fl: '하늘의 별자리를 읽어 적이 내딛을 다음 걸음까지 계산하는 현자.', role: ['inf', 'mag', 'mon'], lean: 'mag',
  sk: '별자리 해독', ul: '천기의 해답', ulfl: '별이 하나 남았군. 네가 설 자리다!', say: '자네가 왜 왔는지는 알아. 왜 늦었지?',
  fx: 'fire', ufx: 'buffGold', ic: 'lamp', uic: 'star',
  lk: { k: 'human', head: 'wizhat', body: 'robe', wpn: 'orb', sh: 0, wing: 0, cape: 1, scarf: 0,
        a: '#3a5ad8', q: '#f2f2f8', m: '#ffe85a', b: '#ffcc33', Y: '#7ac8ff' } });
A('inf+mag+pike', { t: '사막의심판관', fl: '사람 얼굴에 사자 몸으로 사막 길을 지키는 수수께끼꾼.', role: ['pike', 'mag', 'inf'], lean: 'def',
  sk: '타는 모래 창', ul: '모래무덤의 심판', ulfl: '오답이다. 모래 속에 잠들어라.', say: '한 번만 묻겠다. 목숨을 걸겠나?',
  fx: 'fire', ufx: 'wind', ic: 'sun', uic: 'hex',
  lk: { k: 'human', head: 'crown', body: 'armor', wpn: 'spear', sh: 1, wing: 0, cape: 0, scarf: 0,
        a: '#d8b04a', q: '#2a5aa8', m: '#f2e2a0', b: '#1a3a8a', Y: '#ffd86a' } });
A('inf+mag+sha', { t: '악몽의광대', fl: '웃는 얼굴 뒤에 눈물을 그린 서커스 광대.', role: ['inf', 'sha', 'mag'], lean: 'mag',
  sk: '깔깔 풍선 독', ul: '서커스 대행진', ulfl: '자, 다들 날 봐! 쇼가 시작된다!', say: '웃어. 웃는 얼굴이 제일 무섭거든.',
  fx: 'poison', ufx: 'mark', ic: 'plague', uic: 'horn',
  lk: { k: 'human', head: 'mask', body: 'tunic', wpn: 'club', sh: 0, wing: 0, cape: 0, scarf: 1,
        a: '#f2f2f2', q: '#d82a5a', m: '#ffe23a', b: '#2a2a2a', Y: '#ff5ac8' } });
A('inf+mar+mon', { t: '불락의해신', fl: '밀려오는 파도를 성벽처럼 세워 항구를 지키는 수문장.', role: ['inf', 'mar', 'mon'], lean: 'def',
  sk: '파도의 성벽', ul: '무너지지 않는 성', ulfl: '악! 이 성문은 안 열린다는 것이다!', say: '내 뒤로 와라. 여기는 안전하다.',
  fx: 'water', ufx: 'shield', ic: 'wave', uic: 'bulwark',
  lk: { k: 'human', head: 'helm', body: 'armor', wpn: 'mace', sh: 1, wing: 0, cape: 0, scarf: 0,
        a: '#8a8f9a', q: '#3a5a7a', m: '#c8ccd8', b: '#5a6a7a', Y: '#9ac8e8' } });
A('inf+mar+pike', { t: '검은돛해적왕', fl: '깃발을 내걸고 바다를 휘젓는 날쌘 해적.', role: ['inf', 'pike', 'mar'], lean: 'hp',
  sk: '갈고리 밧줄 당기기', ul: '해적선 들이받기', ulfl: '악! 저 배는 이제 우리 거라는 것이다!', say: '돛 올려라. 보물이 기다린다.',
  fx: 'hook', ufx: 'charge', ic: 'hook', uic: 'charge',
  lk: { k: 'human', head: 'tricorn', body: 'tunic', wpn: 'spear', sh: 0, wing: 0, cape: 1, scarf: 1,
        a: '#9a2a2a', q: '#2a2a3a', m: '#d8d0b8', b: '#e8b84a', Y: '#ff8a5a' } });
A('inf+mar+sha', { t: '망자군단장', fl: '바다에 잠든 병사들을 깨워 물 밑으로 진군하는 망자들의 장수.', role: ['inf', 'sha', 'mar'], lean: 'hp',
  sk: '심연의 손아귀', ul: '망자의 상륙', ulfl: '전원 기상! 고향 땅을 밟으러 간다!', say: '눈 떴다. 근데 왜 아무도 안 반겨?',
  fx: 'poison', ufx: 'dark', ic: 'drain', uic: 'skull',
  lk: { k: 'human', head: 'skull', body: 'bones', wpn: 'fists', sh: 0, wing: 0, cape: 0, scarf: 0,
        a: '#6a8a4a', q: '#4a3a2a', m: '#9aa88a', b: '#3a4a2a', Y: '#8aff5a' } });
A('inf+mon+pike', { t: '명계수호신', fl: '세 쌍의 눈으로 산 자와 죽은 자의 경계를 지키는 파수꾼.', role: ['pike', 'mon', 'inf'], lean: 'def',
  sk: '저승문 빗장', ul: '명계의 송곳니', ulfl: '세 갈래 길, 어느 쪽도 놓치지 않는다!', say: '한 번 지나간 자는 돌아갈 수 없다.',
  fx: 'sanct', ufx: 'slash', ic: 'sanct', uic: 'hunt',
  lk: { k: 'human', head: 'orc', body: 'armor', wpn: 'gaunt', sh: 1, wing: 0, cape: 0, scarf: 0,
        a: '#3a2a2a', q: '#8a1a1a', m: '#c8c8c8', b: '#ff6a2a', Y: '#ff3a1a' } });
A('inf+mon+sha', { t: '천명의예언자', fl: '연기 속에서 내일 일을 먼저 보는 예언자.', role: ['sha', 'inf', 'mon'], lean: 'res',
  sk: '내일의 고리', ul: '피할 수 없는 날', ulfl: '이미 보았다. 너희가 지는 모습을.', say: '네가 올 줄 알고 있었다.',
  fx: 'ward', ufx: 'curse', ic: 'ward', uic: 'hex',
  lk: { k: 'human', head: 'veil', body: 'robe', wpn: 'beads', sh: 0, wing: 0, cape: 1, scarf: 0,
        a: '#e8e0c8', q: '#6a3a8a', m: '#c8a8ff', b: '#ffd86a', Y: '#b88aff' } });
A('inf+pike+sha', { t: '종언의사신', fl: '검은 옷자락이 스친 자의 마지막 숨을 거두는 사신.', role: ['inf', 'sha', 'pike'], lean: 'res',
  sk: '영혼 수확', ul: '종언의 대낫', ulfl: '명단에 네 이름이 있다.', say: '시간 다 됐다. 가자.',
  fx: 'dark', ufx: 'slash', ic: 'skull', uic: 'mark',
  lk: { k: 'human', head: 'skull', body: 'bones', wpn: 'halberd', sh: 0, wing: 0, cape: 1, scarf: 0,
        a: '#1a1a1e', q: '#0a0a10', m: '#d8dce8', b: '#5a5a6a', Y: '#6a3aaa' } });
A('mag+mar+mon', { t: '사해의제독', fl: '바다 위 모든 배를 이끄는 함대의 우두머리.', role: ['mar', 'mag', 'mon'], lean: 'mag',
  sk: '대포 줄줄이 쏘기', ul: '전 함대 출항', ulfl: '악! 전 함대, 앞으로라는 것이다!', say: '모든 배는 내 신호를 기다려라.',
  fx: 'fire', ufx: 'water', ic: 'volley', uic: 'wave',
  lk: { k: 'human', head: 'plume', body: 'armor', wpn: 'sword', sh: 0, wing: 0, cape: 1, scarf: 0,
        a: '#1a2a5a', q: '#f2f2f2', m: '#ffd24a', b: '#e8b830', Y: '#5a9aff' } });
A('mag+mar+pike', { t: '빙해창군', fl: '바다 밑에 감춰 둔 빙산을 창끝으로 들어 올리는 창의 달인.', role: ['pike', 'mar', 'mag'], lean: 'atk',
  sk: '빙산의 창날', ul: '뒤집힌 빙산', ulfl: '보이는 건 겨우 끝자락이다!', say: '배들은 조심해라. 나는 안 비킨다.',
  fx: 'water', ufx: 'frost', ic: 'skewer', uic: 'frost',
  lk: { k: 'human', head: 'bald', body: 'armor', wpn: 'mace', sh: 1, wing: 0, cape: 0, scarf: 0,
        a: '#d8f0ff', q: '#4a8ac8', m: '#ffffff', b: '#8ad0ff', Y: '#bfeaff' } });
A('mag+mar+sha', { t: '마해의지배자', fl: '나침반의 바늘을 꺾어 함대를 통째로 삼키는 마의 바다를 다스린다.', role: ['mag', 'sha', 'mar'], lean: 'mag',
  sk: '실종의 삼각진', ul: '불타는 나침반', ulfl: '나침반이 돈다. 다들 길을 잃어라!', say: '들어온 건 봤는데 나간 건 못 봤지?',
  fx: 'dark', ufx: 'fire', ic: 'drain', uic: 'flame',
  lk: { k: 'human', head: 'hood', body: 'robe', wpn: 'sstaff', sh: 0, wing: 0, cape: 1, scarf: 0,
        a: '#1a5a5a', q: '#0a2a30', m: '#9affe0', b: '#2affc0', Y: '#3a6aff' } });
A('mag+mon+pike', { t: '불멸의화룡', fl: '화염 속에서 허물을 벗을 때마다 더욱 거대해지는 불의 용.', role: ['pike', 'mag', 'mon'], lean: 'atk',
  sk: '화룡의 꼬리창', ul: '불꽃 속의 탈피', ulfl: '이 불은 나한테 목욕물이다!', say: '불 좀 더 세게. 아직 춥다.',
  fx: 'fire', ufx: 'quake', ic: 'flame', uic: 'meteor',
  lk: { k: 'human', head: 'goblin', body: 'tunic', wpn: 'spear', sh: 0, wing: 0, cape: 0, scarf: 1,
        a: '#e05a1a', q: '#7a2a0a', m: '#ffd04a', b: '#ff9a2a', Y: '#ff6a1a' } });
A('mag+mon+sha', { t: '시간의절대자', fl: '흐르는 시간을 손에 쥐고 다스리는 거인.', role: ['sha', 'mag', 'mon'], lean: 'res',
  sk: '시간의 화륜', ul: '영겁의 침식', ulfl: '째깍. 너희 시간은 이제 끝났다.', say: '조금 늦었군. 아니, 내가 빨랐나.',
  fx: 'buffGold', ufx: 'dark', ic: 'star', uic: 'hex',
  lk: { k: 'human', head: 'mitre', body: 'robe', wpn: 'orb', sh: 0, wing: 0, cape: 1, scarf: 0,
        a: '#b8962a', q: '#3a2a5a', m: '#f2e8c0', b: '#ffe08a', Y: '#d8c8ff' } });
A('mag+pike+sha', { t: '독거미여왕', fl: '모래 밑에 거미줄을 펼쳐 사막 전체를 덫으로 만든 독거미의 여왕.', role: ['pike', 'sha', 'mag'], lean: 'atk',
  sk: '여덟 다리 독침', ul: '거미줄 덫', ulfl: '걸렸다. 이제 못 움직인다!', say: '사각사각. 거미줄 다 쳤다.',
  fx: 'poison', ufx: 'curse', ic: 'pin', uic: 'plague',
  lk: { k: 'human', head: 'mask', body: 'robe', wpn: 'kunai', sh: 0, wing: 0, cape: 0, scarf: 0,
        a: '#3a2a1a', q: '#8a3a1a', m: '#c8a87a', b: '#ff6a1a', Y: '#9a3aff' } });
A('mar+mon+pike', { t: '강철함대군주', fl: '철갑 전함의 뱃머리에서 바다를 양쪽으로 가르는 함대의 주인.', role: ['mon', 'mar', 'pike'], lean: 'def',
  sk: '쇠배 물결 밀기', ul: '큰 대포 십자 쏘기', ulfl: '악! 대포 발사라는 것이다!', say: '철판 두께 보여 줄까?',
  fx: 'water', ufx: 'holy', ic: 'shieldbash', uic: 'sanct',
  lk: { k: 'human', head: 'helm', body: 'armor', wpn: 'gsword', sh: 1, wing: 0, cape: 0, scarf: 0,
        a: '#5a6a7a', q: '#2a3440', m: '#b8c4d0', b: '#d82a2a', Y: '#8aa8c8' } });
A('mar+mon+sha', { t: '심해의가희', fl: '바위 위에서 노래해 뱃사람을 홀리는 바다 요정.', role: ['mar', 'sha', 'mon'], lean: 'mag',
  sk: '유혹의 선율', ul: '심해의 진혼곡', ulfl: '내 노래 들었지? 이제 이리 와.', say: '귀 막아도 소용없다. 들릴 테니까.',
  fx: 'curse', ufx: 'water', ic: 'hex', uic: 'wave',
  lk: { k: 'human', head: 'tiara', body: 'robe', wpn: 'trident', sh: 0, wing: 0, cape: 0, scarf: 1,
        a: '#2ac8b8', q: '#1a5a7a', m: '#f0e0ff', b: '#ff8ad8', Y: '#5affe8' } });
A('mar+pike+sha', { t: '황천인도자', fl: '죽은 사람을 태우고 저승 강을 건너는 뱃사공.', role: ['pike', 'sha', 'mar'], lean: 'hp',
  sk: '황천의 물결', ul: '망자의 나룻배', ulfl: '악! 뱃삯은 미리 낸다는 것이다!', say: '동전 하나. 그것뿐이면 된다.',
  fx: 'dark', ufx: 'frost', ic: 'skewer', uic: 'skull',
  lk: { k: 'human', head: 'hood', body: 'robe', wpn: 'staff', sh: 0, wing: 0, cape: 1, scarf: 0,
        a: '#3a3a4a', q: '#1a1a26', m: '#8a9a8a', b: '#5aff9a', Y: '#4a8a7a' } });
A('mon+pike+sha', { t: '자정의흑기사', fl: '시계가 열두 번 울리면 깨어나는 한밤의 기사.', role: ['sha', 'pike', 'mon'], lean: 'res',
  sk: '열두 시 종소리', ul: '자정의 장막', ulfl: '열두 번째 종이다. 불을 꺼라.', say: '해는 졌다. 지금부터 내 시간이다.',
  fx: 'guard', ufx: 'dark', ic: 'ward', uic: 'drain',
  lk: { k: 'human', head: 'helm', body: 'armor', wpn: 'sword', sh: 1, wing: 0, cape: 1, scarf: 0,
        a: '#1a1e3a', q: '#0a0c1e', m: '#c8d0f0', b: '#8a9aff', Y: '#4a4aaa' } });
})();

;document.getElementById('firstLight').parts++;
