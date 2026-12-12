// 전민 2.16.0 「가문 박물관」: 지나온 대를 방으로 걷는다. 방 하나에 한 대.
//   들머리(문장 · 가문 이름 · 방으로 가는 문) → 1대째의 방 → … → 지금 대의 방(아직 쓰는 중) → 기록의 방 → (있으면) 숙적의 방.
//   대의 방: 벽에 맹주의 초상(이름 · 다스린 해 · 어떻게 끝났나), 마지막 물결의 기록, 그 대가 고른 가호(깃발), 큰 사건(작은 액자), 바닥의 받침대에 그 대 사람들이 남긴 유품.
//   기록의 방: 마지막 물결 최고 · 가문의 등급 · 아이가 가장 많은 사람 · 가장 오래 산 사람 · 합계 · 가문의 가호 모두 · 주간 도전 최고.
//   읽기만 한다: 가문사(saga.js)의 DS.sagaData 가 저장의 사본에서 대마다 추린 것을 그대로 쓴다. 고치는 저장 칸은 하나뿐:
//     save.mu = { bp: [가호를 고른 대 …] } — save.lg.picks 와 같은 차례 (DS.lgPick 을 감싸서 적는다). 예전 저장의 가호는 결산 기록(lg.hist)과 수가 맞으면 그 차례로, 아니면 기록의 방에만 건다.
//   다른 꾸러미와 맞물리는 곳 (없으면 조용히 빠진다):
//     연대기 영상 (film.js): DS.chronFilmGens(save) → [{ g }] 에 그 대가 있으면 「연대기 보기」 단추, 누르면 DS.chronFilm(save, g, 돌아올 때 부를 것).
//     숙적 (nemesis.js): save.nem 에 줄이 있으면 숙적의 방. DS.nemList(save) 가 있으면 그것으로, 없으면 save.nem.live · past 를 그대로 읽는다.
//   위쪽은 순수 함수 (머리 없는 시험이 부른다). 「── 화면」 아래는 브라우저에서만. build.js 에서 saga · legacy · heirloom · stand 뒤.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var T = DS.MUS_TXT = {
  title: '가문 박물관', door: '들머리', gen: '{g}대째의 방', genNow: '{g}대째의 방 (지금)', rec: '기록의 방', nem: '숙적의 방',
  hello: '{h} 박물관', helloSub: '가문력 {y}년, {g}대째', guide: '옆으로 넘기면 다음 방이다', doorsH: '방으로 가는 문', doorNow: '지금',
  fresh: '아직 첫 방을 짓는 중이다. 벽은 비었지만 못은 넉넉히 박아 두었다.', walk: '문을 하나씩 지나며 지나온 대를 본다. 뛰지 않는다.',
  yrs: '가문력 {a}~{b}년', yr1: '가문력 {a}년', yrNow: '가문력 {a}년부터 지금까지',
  lord: '맹주', lords: '이 대를 이끈 사람들', carry: '앞 대의 맹주가 이어 이끌었다',
  nowTag: '지금 쓰는 방', nowLine: '이 방은 아직 닫히지 않았다. 남은 벽은 지금의 맹주가 채운다.',
  waveH: '마지막 물결', wave: '물결 {ww}을 막았다', waveP: '다음 대가 {yw} 쉬었다', waveNot: '아직 치르지 않았다',
  boonH: '이 대가 남긴 가호', boonNone: '가호 깃발을 걸 자리가 비어 있다',
  evH: '큰 사건', evNone: '큰일 없이 조용했다',
  heirH: '남긴 유품', heirNone: '받침대가 비어 있다. 유품은 떠난 이가 남긴다.', heirOf: '{n}의 유품', heirWhen: '{y}년', lw: '「{lw}」',
  film: '연대기 보기',
  recH: '가문이 세운 기록', recWave: '마지막 물결 최고', recWaveV: '{ww}', recWaveS: '{g}대째', recRank: '가문의 등급', recKids: '아이가 가장 많은 사람', recKidsV: '{a}, {n}명', recOld: '가장 오래 산 사람', recOldV: '{a}, {age}살', recOldL: '{a}, {age}살 (살아 있다)',
  recWk: '주간 도전 최고', recWkV: '{s}점', recGen: '이어 온 대', recGenV: '{g}대',
  recNone: '아직 세운 기록이 없다. 첫 줄은 지금 대가 쓴다.', sumH: '모두 합쳐', boonAllH: '가문의 가호', boonN: '{n} ×{c}',
  nemH: '우리 사람을 쓰러뜨린 적', nemLive: '아직 들판을 떠돈다', nemGone: '자취를 감췄다', nemPaid: '{y}년에 갚았다', nemPaidBy: '{y}년에 {a}{이가} 갚았다', nemVic: '쓰러진 이: {a}', nemLv: '레벨 {l}',
  link: '박물관', linkSub: '대마다 한 방', rowN: '가문 박물관', rowSub: '지나온 대 둘러보기',
  prev: '앞 방', next: '다음 방', close: '나가기', of: '{i} / {n}'
};
function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function num(v, d) { v = +v; return isFinite(v) ? v : d; }
function str(v, n) { return typeof v === 'string' ? Array.from(v).slice(0, n || 40).join('') : ''; }
function tryF(f, d) { try { var v = f(); return v == null ? d : v; } catch (x) { return d; } }
function bat(w) { w = String(w == null ? '' : w).replace(/[」』"'\)\]\s.]+$/, ''); var c = w.charCodeAt(w.length - 1); return c >= 0xac00 && c <= 0xd7a3 ? (c - 0xac00) % 28 : (/[013678]$/.test(w) ? 1 : 0); }
function fill(t, v) { return String(t == null ? '' : t).replace(/\{(\w+)\}(\{(이가|은는|을를|과와)\})?/g, function (all, k, j, pair) { var w = v && v[k] != null ? String(v[k]) : ''; return w + (pair ? (bat(w) > 0 ? pair[0] : pair[1]) : ''); }); }
function YW(n) { return DS.standYW ? DS.standYW(n) : n + '년'; }
function WW(n) { return DS.standWW ? DS.standWW(n) : n + '번'; }

// ── 저장: 가호를 고른 대 ──
DS.musFix = function (s) {
  if (!s || s.mu == null) return s;
  var m = s.mu; if (typeof m !== 'object' || Array.isArray(m)) { delete s.mu; return s; }
  var n = s.lg && Array.isArray(s.lg.picks) ? s.lg.picks.length : 0, bp = [];
  (Array.isArray(m.bp) ? m.bp : []).slice(0, n).forEach(function (g) { g = Math.round(+g); bp.push(g >= 1 && g <= 9999 ? g : 0); });
  s.mu = { bp: bp }; return s;
};
var fx0 = DS.fixSave;
if (fx0) DS.fixSave = function (s) { var r = fx0.apply(this, arguments); if (r) { try { DS.musFix(r); } catch (x) { delete r.mu; if (DS.DEBUG) throw x; } } return r; };
function settledGen(s) {      // 방금 닫은 대 (가호는 그 대의 몫이다): 결산 기록의 마지막 줄. 없으면 지금 대
  var H = s.lg && Array.isArray(s.lg.hist) ? s.lg.hist : [], h = H[H.length - 1], g = h && Math.round(+h.g);
  return g >= 1 ? g : Math.max(1, Math.round(num(s.eg && s.eg.gen, 1)));
}
var lp0 = DS.lgPick;
if (lp0) DS.lgPick = function (s, k) {
  var n0 = s && s.lg && Array.isArray(s.lg.picks) ? s.lg.picks.length : -1, r = lp0.apply(this, arguments);
  try {
    if (r && s && s.lg && Array.isArray(s.lg.picks) && s.lg.picks.length === n0 + 1) {
      var m = s.mu && typeof s.mu === 'object' && Array.isArray(s.mu.bp) ? s.mu : (s.mu = { bp: [] });
      while (m.bp.length < n0) m.bp.push(0);
      m.bp[n0] = settledGen(s);
    }
  } catch (x) { if (DS.DEBUG) throw x; }
  return r;
};
// 가호 → 대 (0 = 모른다)
DS.musBoonGens = function (s) {
  var picks = s && s.lg && Array.isArray(s.lg.picks) ? s.lg.picks : [], H = s && s.lg && Array.isArray(s.lg.hist) ? s.lg.hist : [], bp = s && s.mu && Array.isArray(s.mu.bp) ? s.mu.bp : [];
  var guess = picks.length <= H.length && !bp.some(function (g) { return g > 0; });      // 표가 하나도 없는 옛 저장: 결산 한 번에 가호 하나였다면 그 차례
  return picks.map(function (k, i) { var g = Math.round(+bp[i]) || 0; if (!g && guess && H[i]) g = Math.round(+H[i].g) || 0; return { k: k, g: g > 0 ? g : 0 }; });
};

// ── 방 ──
var EV_ORD = ['fuse', 'lapse', 'lost', 'legend', 'move', 'back', 'born', 'wed', 'nat'];
function evRows(G1, K) {
  var by = {}; (G1.rows || []).forEach(function (r) { for (var k in K) if (K[k] === r[0] && !by[k]) by[k] = r; });
  var out = []; EV_ORD.forEach(function (k) { if (by[k] && out.length < 4) out.push({ k: k, h: by[k][0], t: by[k][1] }); });
  return out;
}
function endText(r) {
  var E = (DS.SAGA_TXT && DS.SAGA_TXT.end) || {}, e = (r && r.end) || {}, a = e.age;
  switch (e.k) {
    case 'battle': return fill(a != null ? E.battle : E.battleNoAge, { at: e.at || '싸움터', age: a });
    case 'nat': return fill(a != null ? E.nat : E.natNoAge, { age: a });
    case 'hand': return fill(a != null ? E.handAge : E.hand, { b: e.b || '', age: a });
    case 'fused': return E.fused || '';
    case 'live': return fill(a != null ? E.live : E.liveNoAge, { age: a });
    case 'wait': return E.wait || '';
    default: return E.gone || '';
  }
}
function heirs(s, gens) {
  var gh = s.gh && typeof s.gh === 'object' ? s.gh : {}, out = {}, G = gens.length;
  var genOfYear = function (y) { var r = 1; gens.forEach(function (g) { if (g.y0 <= y) r = g.g; }); return r; };
  for (var id in gh) {
    var r = gh[id], hl = r && r.hl; if (!hl || typeof hl !== 'object' || !hl.n) continue;
    var gd = tryF(function () { return DS.gear(id); }, null); if (!gd) continue;
    var g = Math.round(+hl.g) || genOfYear(num(hl.y, 1)); g = Math.max(1, Math.min(G, g));
    (out[g] = out[g] || []).push({ id: id, n: str(hl.n, 12), g: gd.short || gd.name || '', lw: str(hl.lw, 60), y: Math.round(num(hl.y, 0)), at: str(hl.at, 16), lord: hl.k === 'h' });
  }
  for (var k in out) out[k].sort(function (a, b) { return (b.lord ? 1 : 0) - (a.lord ? 1 : 0) || a.y - b.y; });
  return out;
}
function mostKids(s) {
  var P = s.lin && s.lin.P && typeof s.lin.P === 'object' ? s.lin.P : {}, cnt = {}, best = null;
  for (var k in P) { var c = P[k]; if (!c || !(c.pa instanceof Array) || c.ad) continue; c.pa.forEach(function (pid) { if (P[pid] && pid !== c.id) cnt[pid] = (cnt[pid] || 0) + 1; }); }
  for (k in cnt) if (!best || cnt[k] > best.n || (cnt[k] === best.n && +k < best.pid)) best = { pid: +k, n: cnt[k] };
  if (!best || best.n < 1) return null;
  var p = P[best.pid], nm = tryF(function () { return DS.linName ? DS.linName(s, best.pid) : ''; }, '') || str(p.ttl || p.n, 16);
  return nm ? { a: str(String(nm), 20), n: best.n } : null;
}
// 숙적: [{ n 이름, sub 한 줄, vic 쓰러뜨린 사람들, spr 스프라이트 이름, pal, live }]
DS.musNem = function (s) {
  var N = s && s.nem; if (!N || typeof N !== 'object') return [];
  var live = [], past = [];
  var L = DS.nemList ? tryF(function () { return DS.nemList(s); }, null) : null;
  var E = function (type) { return (DS.ENEMIES && own(DS.ENEMIES, type) && DS.ENEMIES[type]) || (DS.BOSSES && own(DS.BOSSES, type) && DS.BOSSES[type]) || {}; };
  var vic = function (v) { return (Array.isArray(v) ? v : []).map(function (x) { return x && typeof x === 'object' ? str(x.n, 12) : ''; }).filter(Boolean).slice(0, 4).join(', '); };
  var one = function (R, isLive) {
    if (!R || typeof R !== 'object') return null;
    var nm = str(R.name || (isLive && DS.nemName && R.nm && R.v ? tryF(function () { return DS.nemName(R); }, '') : '') || R.nm, 24); if (!nm) return null;
    var e = E(R.type || R.boss), by = R.by && typeof R.by === 'object' ? str(R.by.n, 12) : '', y = Math.round(num(R.y, 0));
    var sub = isLive ? T.nemLive : R.gone ? T.nemGone : by ? fill(T.nemPaidBy, { y: y || '?', a: by }) : fill(T.nemPaid, { y: y || '?' });
    return { n: nm, sub: sub, vic: vic(R.v), spr: str(R.sprite || e.sprite, 24), pal: str(R.pal || e.pal || '', 16), live: !!isLive, L: Math.round(num(R.L, 0)) };
  };
  ((L && L.live) || (Array.isArray(N.live) ? N.live : [])).forEach(function (R) { var o = one(R, true); if (o) live.push(o); });
  ((L && L.past) || (Array.isArray(N.past) ? N.past.slice().reverse() : [])).forEach(function (R) { var o = one(R, false); if (o) past.push(o); });
  return live.concat(past).slice(0, 12);
};
DS.musFilmGens = function (s) {      // 연대기 영상이 있는 대 { g: 1 }
  var out = {}; if (!DS.chronFilmGens || !DS.chronFilm) return out;
  var r = tryF(function () { return DS.chronFilmGens(s); }, null);
  (Array.isArray(r) ? r : []).forEach(function (x) { var g = Math.round(+(x && typeof x === 'object' ? x.g : x)); if (g >= 1) out[g] = 1; });
  return out;
};
DS.musData = function (s) {
  var D = DS.sagaData ? DS.sagaData(s) : null; if (!D) return null;
  var c = tryF(function () { return JSON.parse(JSON.stringify(s)); }, s), K = (DS.SAGA_TXT && DS.SAGA_TXT.k) || {}, H = D.head, gens = D.gens || [];
  var HL = tryF(function () { return heirs(c, gens); }, {}), BG = tryF(function () { return DS.musBoonGens(c); }, []), film = DS.musFilmGens(s), rooms = [];
  var doors = [];
  gens.forEach(function (G1) {
    var rs = G1.reigns || [], main = rs[rs.length - 1] || G1.carryR || null, done = !G1.cur;
    var boons = BG.filter(function (b) { return b.g === G1.g && DS.LG_BOON && DS.LG_BOON[b.k]; }).map(function (b) { var B = DS.LG_BOON[b.k]; return { k: b.k, n: B.n, d: String(B.d || '').replace('{v}', B.v) }; });
    var room = { k: 'gen', g: G1.g, cur: !!G1.cur, name: fill(G1.cur ? T.genNow : T.gen, { g: G1.g }),
      lord: main ? { n: main.n || '', sub: main.sub || '', face: main.face || null, carry: !rs.length } : null,
      lords: rs.length > 1 ? rs.slice(0, -1).map(function (r) { return { n: r.n || '', face: r.face || null }; }) : [],
      years: G1.cur ? fill(T.yrNow, { a: G1.y0 }) : G1.y1 > G1.y0 ? fill(T.yrs, { a: G1.y0, b: G1.y1 }) : fill(T.yr1, { a: G1.y0 }),
      end: main ? endText(main) : '', wave: G1.wave || null, boons: boons, ev: evRows(G1, K), line: G1.line || '', heir: (HL[G1.g] || []).slice(0, 4), heirMore: Math.max(0, (HL[G1.g] || []).length - 4), film: !!film[G1.g],
      empty: !done && !(G1.rows || []).length && !(HL[G1.g] || []).length };
    rooms.push(room); doors.push({ g: G1.g, n: main ? main.n || '' : '', cur: !!G1.cur });
  });
  // 기록의 방
  var rec = [], sb = DS.standBest ? tryF(function () { return DS.standBest(c); }, null) : null, mk = tryF(function () { return mostKids(c); }, null), old = D.sum && D.sum.oldest;
  if (sb && sb.w > 0) rec.push({ k: 'wave', h: T.recWave, v: fill(T.recWaveV, { ww: WW(sb.w) }), s: sb.g ? fill(T.recWaveS, { g: sb.g }) : '' });
  if (H.rank) rec.push({ k: 'rank', h: T.recRank, v: H.rank, s: H.ttl || '' });
  if (mk) rec.push({ k: 'kids', h: T.recKids, v: fill(T.recKidsV, mk), s: '' });
  if (old && old.n) rec.push({ k: 'old', h: T.recOld, v: fill(old.live ? T.recOldL : T.recOldV, { a: old.n, age: old.age }), s: '' });
  if (H.gen > 1) rec.push({ k: 'gen', h: T.recGen, v: fill(T.recGenV, { g: H.gen }), s: '' });
  if (s.wk && s.wk.pb > 0) rec.push({ k: 'wk', h: T.recWk, v: fill(T.recWkV, { s: s.wk.pb }), s: '' });
  var all = {}, allL = []; BG.forEach(function (b) { if (DS.LG_BOON && DS.LG_BOON[b.k]) all[b.k] = (all[b.k] || 0) + 1; });
  for (var k in all) allL.push({ k: k, n: DS.LG_BOON[k].n, c: all[k] });
  rooms.push({ k: 'rec', name: T.rec, rec: rec, cells: (D.sum && D.sum.cells) || [], boons: allL });
  var nem = tryF(function () { return DS.musNem(c); }, []);
  if (nem.length) rooms.push({ k: 'nem', name: T.nem, rows: nem });
  rooms.unshift({ k: 'door', name: T.door, head: H, doors: doors, fresh: gens.length <= 1 && !(gens[0] && (gens[0].rows || []).length) });
  return { head: H, rooms: rooms };
};

// ── 화면 ──
var U = DS.ui;
if (!U || typeof document === 'undefined') return;
var G = DS.G, esc = U.esc;
function sv() { return (DS.wkLive && DS.wkLive() ? DS.wkLive().real : null) || G.save; }
function mercOf(s, id) { var a = Array.isArray(s.mercs) ? s.mercs : []; for (var i = 0; i < a.length; i++) if (a[i] && a[i].id === id) return a[i]; return null; }
function portrait(f, px, cls) {
  if (!f) return '';
  var s = sv(), spr = '';
  try {
    if (f.live === 'c' && s.chars[f.ref]) spr = U.charSpr(s.chars[f.ref], px);
    else if (f.live === 'm') { var m = mercOf(s, f.ref); if (m && U.mercSpr) spr = U.mercSpr(m, px); }
    if (!spr && f.cls && DS.lookName && DS.dressName) spr = U.sprTag(DS.dressName(DS.lookName(f.cls, DS.tierOfL(f.L || 1)), { x: f.sx || '', v: f.v || 0 }), '', px);
    if (!spr && U.goneSpr) spr = U.goneSpr({ type: f.type, g: f.g || 1, v: f.v || 0, L: f.L || 1, cls: f.fb || '' }, px);
  } catch (x) { spr = ''; }
  return '<span class="musface ' + (cls || '') + (f.dead ? ' dead' : '') + '">' + spr + '</span>';
}
function crest(s, size) { return tryF(function () { return DS.lgCrest ? DS.lgCrest(s, size) : ''; }, '') || ''; }
function doorHtml(R, s) {
  var H = R.head, html = '<div class="muswall"><div class="muscrest" aria-hidden="true">' + crest(s, 84) + '</div><h3>' + esc(fill(T.hello, { h: H.house || H.ally || '' })) + '</h3><p class="mussub">' + esc(fill(T.helloSub, { y: H.year, g: H.gen })) + (H.rank ? ' · ' + esc(H.rank) : '') + '</p>' +
    '<p class="musq">' + esc(R.fresh ? T.fresh : T.walk) + '</p></div>';
  html += '<div class="musfloor"><h5>' + esc(T.doorsH) + '</h5><div class="musdoors">';
  R.doors.forEach(function (d) { html += '<button class="musdoor' + (d.cur ? ' cur' : '') + '" data-musgo="g' + d.g + '"><i aria-hidden="true"></i><b>' + esc(fill(T.gen, { g: d.g }).replace(/의 방$/, '')) + '</b><small>' + esc(d.cur ? T.doorNow : d.n) + '</small></button>'; });
  html += '<button class="musdoor rec" data-musgo="rec"><i aria-hidden="true"></i><b>' + esc(T.rec) + '</b><small>' + esc(T.recH) + '</small></button></div><p class="musguide">' + esc(T.guide) + '</p></div>';
  return html;
}
function genHtml(R) {
  var L = R.lord, html = '<div class="muswall">';
  html += '<div class="musplq"><b>' + esc(fill(T.gen, { g: R.g })) + '</b><small>' + esc(R.years) + '</small>' + (R.cur ? '<i class="musnow">' + esc(T.nowTag) + '</i>' : '') + '</div>';
  html += '<div class="musmain"><div class="musframe"><i class="muslamp" aria-hidden="true"></i>' + (L ? portrait(L.face, 5, 'big') : '<span class="musface big"></span>') + '</div><div class="musname"><small>' + esc(T.lord) + '</small><b>' + esc(L ? L.n : '') + '</b>' + (L && L.sub ? '<small>' + esc(L.sub) + '</small>' : '') + '<p>' + esc(L && L.carry ? T.carry : R.end) + '</p>' +
    (R.film ? '<button class="btn small musfilm" data-musfilm="' + R.g + '">' + esc(T.film) + '</button>' : '') + '</div></div>';
  if (R.lords.length) html += '<div class="muslords"><small>' + esc(T.lords) + '</small><div>' + R.lords.map(function (l) { return '<span>' + portrait(l.face, 2, 'sm') + '<b>' + esc(l.n) + '</b></span>'; }).join('') + '</div></div>';
  html += '<div class="muswave' + (R.wave ? '' : ' none') + '"><small>' + esc(T.waveH) + '</small><b>' + esc(R.wave ? fill(T.wave, { ww: WW(R.wave.w) }) : T.waveNot) + '</b>' + (R.wave && R.wave.p ? '<i>' + esc(fill(T.waveP, { yw: YW(R.wave.p) })) + '</i>' : '') + '</div>';
  if (DS.r2Plaque) html += DS.r2Plaque(DS.G && DS.G.save, R.g);      // 2.17.0 r2: 두 번째 길을 걸은 대의 패
  html += '<h5>' + esc(T.boonH) + '</h5><div class="musboons">' + (R.boons.length ? R.boons.map(function (b) { return '<span class="musboon" title="' + esc(b.d) + '"><b>' + esc(b.n) + '</b><small>' + esc(b.d) + '</small></span>'; }).join('') : '<p class="musnone">' + esc(T.boonNone) + '</p>') + '</div>';
  html += '<h5>' + esc(T.evH) + '</h5><div class="musevs">' + (R.ev.length ? R.ev.map(function (e) { return '<div class="musev mk-' + e.k + '"><small>' + esc(e.h) + '</small><p>' + esc(e.t) + '</p></div>'; }).join('') : '<p class="musnone">' + esc(R.cur ? T.nowLine : T.evNone) + '</p>') + '</div>';
  if (R.line) html += '<p class="musq">' + esc(R.line) + '</p>';
  html += '</div><div class="musfloor"><h5>' + esc(T.heirH) + '</h5><div class="musheirs">';
  if (R.heir.length) R.heir.forEach(function (h) { html += '<div class="musped"><span class="musitem" aria-hidden="true">' + (DS.iconHtml ? tryF(function () { return DS.iconHtml('gear', h.id, { size: 36 }); }, '') : '') + '</span><i class="musbase" aria-hidden="true"></i><b>' + esc(fill(T.heirOf, { n: h.n })) + '</b><small>' + esc(h.g) + (h.y ? ' · ' + esc(fill(T.heirWhen, { y: h.y })) : '') + '</small>' + (h.lw ? '<q>' + esc(h.lw) + '</q>' : '') + '</div>'; });
  else html += '<div class="musped empty"><span class="musitem" aria-hidden="true"></span><i class="musbase" aria-hidden="true"></i><small>' + esc(T.heirNone) + '</small></div>';
  html += '</div></div>';
  return html;
}
function recHtml(R) {
  var html = '<div class="muswall"><div class="musplq"><b>' + esc(T.rec) + '</b><small>' + esc(T.recH) + '</small></div>';
  if (R.rec.length) html += '<div class="musrecs">' + R.rec.map(function (r) { return '<div class="musrec ' + r.k + '"><i class="mustro" aria-hidden="true"></i><small>' + esc(r.h) + '</small><b>' + esc(r.v) + '</b>' + (r.s ? '<em>' + esc(r.s) + '</em>' : '') + '</div>'; }).join('') + '</div>';
  else html += '<p class="musq">' + esc(T.recNone) + '</p>';
  html += '</div><div class="musfloor">';
  if (R.cells.length) html += '<h5>' + esc(T.sumH) + '</h5><div class="muscells">' + R.cells.map(function (c) { return '<span><b class="num">' + (U.fmtN ? U.fmtN(c[1]) : c[1]) + (c[2] ? '<em>' + esc(c[2]) + '</em>' : '') + '</b><small>' + esc(c[0]) + '</small></span>'; }).join('') + '</div>';
  if (R.boons.length) html += '<h5>' + esc(T.boonAllH) + '</h5><div class="musboons all">' + R.boons.map(function (b) { return '<span class="musboon"><b>' + esc(b.n) + '</b>' + (b.c > 1 ? '<small>×' + b.c + '</small>' : '') + '</span>'; }).join('') + '</div>';
  html += '</div>';
  return html;
}
function nemHtml(R) {
  var html = '<div class="muswall"><div class="musplq"><b>' + esc(T.nem) + '</b><small>' + esc(T.nemH) + '</small></div><div class="musnems">';
  R.rows.forEach(function (r) {
    html += '<div class="musnem' + (r.live ? ' live' : '') + '"><span class="musface sm" aria-hidden="true">' + (r.spr && DS.SPR && DS.SPR[r.spr] ? U.sprTag(r.spr, r.pal, 2) : '') + '</span><div><b>' + esc(r.n) + '</b><small>' + esc(r.sub) + (r.L ? ' · ' + esc(fill(T.nemLv, { l: r.L })) : '') + '</small>' + (r.vic ? '<p>' + esc(fill(T.nemVic, { a: r.vic })) + '</p>' : '') + '</div></div>';
  });
  return html + '</div></div><div class="musfloor"></div>';
}
function roomHtml(R, s) { return R.k === 'door' ? doorHtml(R, s) : R.k === 'gen' ? genHtml(R) : R.k === 'rec' ? recHtml(R) : R.k === 'wi' && DS.wiRoomHtml ? DS.wiRoomHtml(R, s) : nemHtml(R); }
// 여는 곳. at: 'g3' (그 대의 방) · 'rec' · 'now' (지금 대의 방) · 없으면 들머리
DS.musOpen = function (at) {
  var s = sv(); if (!s) return null;
  var D = tryF(function () { return DS.musData(s); }, null); if (!D) return null;
  var rooms = D.rooms, html = '<header class="mush"><span><small>' + esc(T.title) + '</small><b id="musT"></b></span><em id="musN"></em></header><div class="musrooms" id="musRooms" tabindex="0">';
  rooms.forEach(function (R, i) { html += '<section class="musroom mus-' + R.k + (R.cur ? ' cur' : '') + '" data-i="' + i + '" data-key="' + (R.k === 'gen' ? 'g' + R.g : R.k) + '" aria-label="' + esc(R.name) + '"><div class="musin">' + roomHtml(R, s) + '</div></section>'; });
  html += '</div><nav class="musnav"><button class="btn" id="musPrev" aria-label="' + esc(T.prev) + '">◀</button><button class="btn" data-close>' + esc(T.close) + '</button><button class="btn" id="musNext" aria-label="' + esc(T.next) + '">▶</button></nav>';
  var o = U.overlay(html, 'mus'), box = U.$('#musRooms', o), cur = -1, raf = 0;
  U.hydrate(o);
  function idxOf(key) { for (var i = 0; i < rooms.length; i++) { var R = rooms[i]; if ((R.k === 'gen' ? 'g' + R.g : R.k) === key || (key === 'now' && R.cur)) return i; } return 0; }
  function mark() {
    var w = box.clientWidth || 1, i = Math.max(0, Math.min(rooms.length - 1, Math.round(box.scrollLeft / w)));
    if (i === cur) return; cur = i;
    U.$('#musT', o).textContent = rooms[i].name; U.$('#musN', o).textContent = fill(T.of, { i: i + 1, n: rooms.length });
    U.$('#musPrev', o).disabled = i <= 0; U.$('#musNext', o).disabled = i >= rooms.length - 1;
  }
  function go(i, quick) { i = Math.max(0, Math.min(rooms.length - 1, i)); var x = i * (box.clientWidth || 1); if (quick || U.calm() || !box.scrollTo) box.scrollLeft = x; else box.scrollTo({ left: x, behavior: 'smooth' }); if (quick) mark(); }
  o.musGo = function (key, quick) { go(idxOf(key), quick); };
  o.musAt = function () { return cur; };
  box.addEventListener('scroll', function () { if (raf) return; raf = requestAnimationFrame(function () { raf = 0; mark(); }); }, { passive: true });
  o.addEventListener('click', function (e) {
    var b = e.target.closest('[data-musgo]'); if (b) { U.A('tap'); go(idxOf(b.dataset.musgo)); return; }
    if (e.target.closest('#musPrev')) { U.A('tap'); go(cur - 1); return; }
    if (e.target.closest('#musNext')) { U.A('tap'); go(cur + 1); return; }
    var f = e.target.closest('[data-musfilm]');
    if (f && DS.chronFilm) { U.A('ok'); var g = +f.dataset.musfilm; try { DS.chronFilm(sv(), g, function () {}); } catch (x) { if (DS.DEBUG) throw x; } }
  });
  o.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') go(cur - 1); else if (e.key === 'ArrowRight') go(cur + 1); });
  var onRs = function () { if (o.isConnected && cur >= 0) box.scrollLeft = cur * (box.clientWidth || 1); };
  window.addEventListener('resize', onRs);
  o.onclose = function () { window.removeEventListener('resize', onRs); if (raf) cancelAnimationFrame(raf); };
  go(at ? idxOf(at) : 0, true); mark();
  return o;
};

// ── 여는 곳: 마을 일 목록 · 부대 탭 아래 단추 줄 ──
var rows0 = DS.ltTownRows, click0 = DS.ltTownClick, links0 = DS.ltLinks;
DS.ltTownRows = function (row, s) { return (rows0 ? rows0.apply(this, arguments) : '') + row('mus', 'tw_museum', T.rowN, T.rowSub); };
DS.ltTownClick = function (k, o) { if (k === 'mus') { U.A('tap'); DS.musOpen(); return true; } return click0 ? click0.apply(this, arguments) : false; };
DS.ltLinks = function (s) { return (links0 ? links0.apply(this, arguments) : '') + (s && s.lin ? '<button class="plk" data-mus="1"><b>' + esc(T.link) + '</b><small>' + esc(T.linkSub) + '</small></button>' : ''); };
document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-mus]'); if (!b) return; U.A('tap'); DS.musOpen(); });
})();
