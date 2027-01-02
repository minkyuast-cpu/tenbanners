// 전민 — 2.28.0 「초월」: 10단 Lv10 가주 셋(서로 다른 세 병과)이 하나로 합쳐져 한 사람이 11단이 된다. 짝은 10C3 = 120가지, 짝마다 고유한 11단.
//   내용(이름 · 내력 · 기술 이름 · 필살기 이름 · 첫마디 · 역할 순서)은 asc_data_a~d.js 가 DS.ascAdd(열쇠, 글)로 넣는다. 열쇠 = 세 병과를 영문 순으로 '+' 로 이은 것 (예: 'arc+cav+inf').
//   이 파일은 그 글에서 병과 표 · 기술 · 필살기 · 모습을 만든다.
//   기술(zs_) = 모양(role[0]) + 주피해(role[1]) + 덧효과(role[2]). 필살기(uz_) = 큰 모양(role[2]) + 주피해(role[0]) + 덧효과(role[1]) — 역할이 한 칸씩 돈다.
//   세기: 세 병과 윗길(10단)의 L100 값에서 칸마다 (0.6 × 가장 큰 값 + 0.4 × 평균) × ASC_K, 두드러진 칸(lean)은 × ASC_LEAN. 레벨마다 셋 가운데 가장 큰 성장의 ASC_G 배씩.
//   11단 L101~110. 한 레벨에 10단 전체만큼의 경험치가 든다 (meta.js EXP_TIER[11]).
//   초월(DS.ascend): 대표가 11단 1레벨(L101)이 되고(tz · tk), 나머지 둘은 합일처럼 흡수된다 (명부에 「fused」, 두 가문은 이번 세대 동안 잠든다 · 장비는 가방으로).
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
// ── 모양: [기술, 필살기] → { 사양, 피해 배율 m, 글 } ──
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
// ── 주피해: 피해 한 줄의 꼴 · 덧붙는 효과 · 배율 k · 글 ──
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
// ── 덧효과 ──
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
// 기술 하나: sh = 모양 병과, mn = 주피해 병과, rd = 덧효과 병과, big = 필살기인가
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
// 전장 전체를 치던 11단 필살기. 단추의 예고와 실제 다섯 박자가 같은 칸을 쓴다.
DS.ascSweep = function (sim, u, S) {
  if (!S || !S.asc || !S.ult || S.area !== 'r4') return null;
  var tiles = sim.areaTiles(u, S, u.x, u.y);
  var ids = sim.victims(u, S, tiles).filter(function (v) { return v.side !== 'neutral'; }).map(function (v) { return v.id; });
  return { target: ids.length ? {} : null, ids: ids, label: ids.length ? ids.length + '명' : '4칸 안',
    hint: ids.length ? '둘레 4칸 안의 적 ' + ids.length + '명' : '적이 4칸 안에 들어오면 쓸 수 있다' };
};
function idOf(key) { return key.split('+').join(''); }
// 세기: 세 윗길의 L100 값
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
  // 주 공격: 셋이 저마다 낼 수 있던 큰 쪽(공격 · 마법)의 합 × ASC_SUM 에 맞춘다 (모양 — 어느 쪽이 큰지 — 는 그대로)
  var O = X.reduce(function (a, x) { return a + Math.max(x.base.atk + x.grow.atk * 99, x.base.mag + x.grow.mag * 99); }, 0) * DS.ASC_SUM, top = Math.max(raw.atk, raw.mag), f = top > 0 ? O / top : 1;
  if (f > 1) { raw.atk *= f; raw.mag *= f; }
  for (var k in raw) base[k] = r2(raw[k] - grow[k] * 100);
  return { base: base, grow: grow, X: X };
}
// 모습: 몸은 역할 순서에서 말을 타지 않는 첫 병과의 10단 모습, 무기는 다른 병과의 것, 빛깔은 셋의 빛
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
// 2.28.2 이름에 맞춘 모습: lk { k: human|horse|peg|dragon|hawk, head, body, wpn, sh, wing, cape, scarf, a, q, m, b, Y, mc, mm, horn }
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

// 내용 한 짝을 넣는다 (asc_data_*.js)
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
// 11단 기술: 제 10단까지의 기술 + 다른 두 병과의 10단 고유 기술 + 11단 기술(맨 앞 — 자동 전투가 앞쪽부터 살핀다)
// 2.28.3: 11단의 기술 = 11단 기술 + 하나가 된 세 사람의 필살기 (필살기 게이지가 아니라 마나 · 재사용 대기로 쓰는 기술)
DS.ASC_UX = { mp: 30, cd: 10, tick: 45 };
// 저장된 맹주가 아닌 실제로 나간 필살기에서 직업을 찾는다. 전당 상대와 옛 기록도 같은 이름을 쓴다.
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
  // skAlias는 타고난 필살기를 기본 이름으로 돌린다. 초월로 물려받을 때는 셋 모두 이미 10단이었다.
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
  // 7.4.0 (주인의 말: 「10단 맹주의 기술들은 모두 가지고 올라오도록」): 대표가 10단까지 쓰던 기술을 하나도 잃지 않는다
  return [A.sk].concat(DS.ascUlts(ch).map(DS.ascUltSk).filter(Boolean), DS.charSkills(base), DS.ascKFix(ch.asK) || []).filter(function (id, i, a) { return id && a.indexOf(id) === i; });      // asK = 선대 맹주에게 이어받은 기술 (맨 뒤)
};
// ── 8.9.81 선대의 기술: 11단 맹주가 죽은 뒤 후계가 다시 11단이 되면, 선대가 죽기 전에 쓰던 기술을 모두 이어받는다 (주인의 말: 「다시 11단되면 죽기전의 기술들을 가지고 갈 수 있게」) ──
//   asK = 제 것이 아닌 선대의 기술 이름들 (11단 기술 · 기술이 된 필살기 xu_ · 10단까지의 기술). 사람(ps · m) · 가문 줄 · 가계도(P)에 asU 와 나란히 남고, 대를 이어 쌓인다
DS.ASC_KMAX = 40;
var KSET = null;
DS.ascKOk = function (id) {
  if (typeof id !== 'string' || id.length > 40) return false;
  if (/^xu_/.test(id)) return DS.ascUltSk(id.slice(3)) === id;
  if (!KSET) { KSET = {}; Object.keys(DS.CLASSES).forEach(function (c) { var C = DS.CLASSES[c]; (C.skills || []).forEach(function (q) { KSET[q[0]] = 1; }); for (var k in C.kit || {}) KSET[C.kit[k]] = 1; }); Object.keys(DS.ASC).forEach(function (k) { KSET[DS.ASC[k].sk] = 1; }); }
  return own(KSET, id) && own(DS.SKILLS, id) && !DS.SKILLS[id].ult;
};
DS.ascKFix = function (a) { if (!Array.isArray(a)) return null; var o = a.map(function (x) { return DS.skOld && typeof x === 'string' && !/^xu_/.test(x) && !own(DS.SKILLS, x) ? DS.skOld(x) : x; }).filter(function (x, i, b) { return DS.ascKOk(x) && b.indexOf(x) === i; }).slice(0, DS.ASC_KMAX); return o.length ? o : null; };
// 가계도의 그 사람(11단이던 선대)이 죽기 전에 쓰던 기술. 이어받은 것까지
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
// ── 이름 · 모습: 11단은 그 짝의 것 ──
var ln0 = DS.lookName;
if (ln0) DS.lookName = function (cls, tier, tk) { if (tier >= 11 && tk) { var zc = DS.ascCls(tk); if (zc) return zc + '_11'; } if (DS.CLASSES[cls] && DS.CLASSES[cls].asc) return cls + '_11'; return ln0(cls, Math.min(10, tier)); };
// 전투 사양: 11단 가주는 그 짝의 모습 (생김새 꼴 bearerLook 대신)
var cs0 = DS.cmdSpec;
DS.cmdSpec = function (ch, hero, who) {
  var u = cs0(ch, hero, who), tk = ch && ch.tk && u.L > 100 ? ch.tk : null, zc = tk ? DS.ascCls(tk) : null;
  if (zc && u.L > 100) { u.look = [zc, 11]; u.tier = 11; u.tk = tk; delete u.sprite; delete u.pal; delete u.big; delete u.plook; }
  return u;
};
// 필살기: 11단은 그 짝의 필살기
var uf0 = DS.ultFor;
if (uf0) DS.ultFor = function (s, who) { var id = uf0(s, who), A = DS.ascOf(who); return id && A ? A.ul : id; };
var us0 = DS.ultSpec;
if (us0) DS.ultSpec = function (u, who, hero, cmd) { var r = us0(u, who, hero, cmd), A = DS.ascOf(who); if (u && u.ult && A) u.ult = A.ul; return r; };

// ───────── 초월 ─────────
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
// 초월: keys = 사람 열쇠 셋, opt.rep = 대표의 열쇠. 돌려주는 것: 대표 (DS.lastAsc = { tk, A, repWho, trio, gone … })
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
// ───────── 8.9.56 혼자 초월: 11단까지 오른 맹주가 죽으면, 그 뒤를 이은 맹주는 10단 Lv10 에서 혼자 다시 11단이 된다 ─────────
//   (주인의 말: 「후계는 혼자 다시 초월할 수 있게」. 합일과 초월로 가문이 잠들어, 같은 세대 안에서는 가주 셋을 다시 모을 수 없었다)
//   선대 = 가계도에서 초월했고(as3) 죽었으며 맹주였던 사람 가운데 가장 나중 사람. 초월한 선대 맹주가 살아서 곁에 있으면 아직 이을 것이 없다.
//   직업 = 선대의 짝. 후계의 병과가 그 짝에 없으면 선대의 병과 자리에 제 병과를 넣는다. 사라지는 사람도, 잠드는 가문도 없다.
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
// 저장 다듬기: 도감(ascSeen)은 아는 짝만
var fx0 = DS.fixSave;
if (fx0) DS.fixSave = function (s0) {
  var r = fx0.apply(this, arguments), z = r && r.ascSeen;
  if (r && z != null) { if (typeof z !== 'object' || Array.isArray(z)) delete r.ascSeen; else { for (var k in z) if (!own(DS.ASC, k)) delete z[k]; else z[k] = 1; } }
  if (r) r.ascN = Math.max(0, Math.round(+r.ascN || 0)) || undefined;
  if (r) try { DS.ascKBack(r); DS.ascStamp(r); DS.pSync(r); } catch (x) { if (DS.DEBUG) throw x; }      // 8.9.81
  return r;
};
// 봇 · 시험용: 셋을 골라 차례로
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
