// 전민 — 2.16.0 세월 (평화의 창에서 해가 흐르는 동안): 해마다의 머리(철 그림 · 맹주 집 나이 · 태어난 아이와 잠든 이의 수) · 태어남과 잠듦의 장면 · 썰 · 끝의 돌아보기.
//   규칙은 건드리지 않는다. 누가 태어나고 누가 잠드는가는 endgame.js DS.egYear (age.js · lineage.js) 가 정하고, 여기는 그 결과를 읽어 보여 주고 글을 고를 뿐이다.
//   썰과 철은 저장 씨앗 · 해 · 사람 번호의 해시로 정한다 (난수 흐름을 쓰지 않는다 — 다시 불러와도 같은 이야기).
//   저장: save.eg.pass.yr = { v, B 태어난 아이 · G 어른이 된 아이 · T 썰 · u 쓴 썰 번호 · ch 긴 이야기 · dy 잠든 해 · pc 나온 수 · se 철 · hd0 · hd 가주가 깃발을 든 때 · fast · sum } — 창이 닫히면 창과 함께 지워진다 (DS.yrFix 가 거른다)
//   봇 · 시험의 DS.egRunAuto 는 이 파일을 부르지 않는다 (결과가 같다). 화면은 「── 화면」 아래, 브라우저에서만.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
DS.YR = { hold: { full: 4200, mid: 2900, row: 420, tale: 900, tale2: 500, plain: 700, min: 200, ch: 12 }, short: 0.62, fast: 0.3, guard: 280, full: 2, mid: 2, best: 3, tMax: 140, babyAge: 5 };
var TX = function () { return DS.YR_TXT || {}; };
function LP(s) { return (s && s.lin && s.lin.P) || {}; }
function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function bat(w) { w = String(w).replace(/[」』"'\)\]\s.!?]+$/, ''); var c = w.charCodeAt(w.length - 1); return c >= 0xac00 && c <= 0xd7a3 ? (c - 0xac00) % 28 : (/[013678]$/.test(w) ? 1 : 0); }
function jo(w, pair) { if (pair === '으로') { var b = bat(w); return b && b !== 8 ? '으로' : '로'; } return bat(w) > 0 ? pair[0] : pair[1]; }
function fill(t, v) { return String(t == null ? '' : t).replace(/\{(\w+)\}(\{(이가|은는|을를|과와|으로)\})?/g, function (all, k, j, pair) { var w = v && v[k] != null ? String(v[k]) : ''; return w + (pair ? jo(w, pair) : ''); }); }
DS.yrFill = fill;
function prng(seed) { var a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) >>> 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function seedOf(s, y, salt) { var e = s.eg || {}; return ((e.seed || 1) ^ Math.imul(y | 0, 0x9E3779B1) ^ Math.imul((e.gen || 1) + 7, 40503) ^ Math.imul(salt | 0, 0x85EBCA6B)) >>> 0; }
function hpick(a, seed) { return a && a.length ? a[(seed >>> 0) % a.length] : ''; }
function nm(s, pid) { return DS.egName ? DS.egName(s, pid) : (LP(s)[pid] || {}).n || ''; }
function calY(s) { return DS.calNow ? DS.calNow(s).yr : 0; }
function isKid(q, p) { var pa = q.pa || []; return pa.indexOf(p.id) >= 0 || !!(p.fu && pa.some(function (x) { return p.fu.indexOf(x) >= 0; })); }
function mercOf(s, id) { for (var i = 0; i < s.mercs.length; i++) if (s.mercs[i].id === id) return s.mercs[i]; return null; }
function houseN(s, cls) { return cls && DS.flagName ? DS.flagName(cls, s) : ''; }
function isMar(cls) { var C = cls && DS.CLASSES && DS.CLASSES[cls]; if (!C) return false; if (cls === 'mar') return true; var F = C.master && C.fam && DS.FAMILY && DS.FAMILY[C.fam]; return !!(F && F.members && F.members.indexOf('mar') >= 0) || cls === 'xmar'; }
function heroP(s) { var h = s.chars && s.chars[s.hero]; return h && !h.vac && !h.down && h.pid ? LP(s)[h.pid] || null : null; }

// ── 창의 칸 ──
function passOf(s) { return s && s.eg && s.eg.pass ? s.eg.pass : null; }
function Y_(s, make) {
  var ps = passOf(s); if (!ps) return null;
  if (!ps.yr || typeof ps.yr !== 'object' || Array.isArray(ps.yr)) { if (!make) return null; ps.yr = { v: 1 }; }
  var y = ps.yr;
  ['B', 'G', 'T', 'u', 'ch'].forEach(function (k) { if (!Array.isArray(y[k])) y[k] = []; });
  ['dy', 'pc', 'se'].forEach(function (k) { if (!y[k] || typeof y[k] !== 'object' || Array.isArray(y[k])) y[k] = {}; });
  return y;
}
DS.yrOf = function (s) { return Y_(s, false); };
// 읽을 때: 깨진 칸은 걷는다 (없어도 되는 칸뿐 — 걷혀도 창은 그대로 흐른다)
DS.yrFix = function (s) {
  try {
    var ps = passOf(s); if (!ps || ps.yr == null) return s;
    if (typeof ps.yr !== 'object' || Array.isArray(ps.yr)) { delete ps.yr; return s; }
    var y = Y_(s, false), num = function (v) { return typeof v === 'number' && isFinite(v); };
    y.B = y.B.filter(num).slice(0, 80); y.G = y.G.filter(num).slice(0, 80); y.u = y.u.filter(num).slice(-400);
    y.T = y.T.filter(function (t) { return t && typeof t === 'object' && num(t.y) && typeof t.t === 'string' && t.t.length <= 200; }).map(function (t) { return { y: Math.round(t.y), t: t.t.replace(/[<>&\u0000-\u001f]/g, ''), m: typeof t.m === 'string' ? t.m.slice(0, 1) : 'w', s: num(t.s) ? Math.max(1, Math.min(9, Math.round(t.s))) : 1, i: num(t.i) ? Math.round(t.i) : -1 }; }).slice(-DS.YR.tMax);
    y.ch = y.ch.filter(function (c) { return c && typeof c === 'object' && typeof c.k === 'string' && num(c.y); }).slice(-30);
    ['dy', 'pc', 'se', 'hd', 'hd0'].forEach(function (k) { if (y[k] == null) return; if (typeof y[k] !== 'object' || Array.isArray(y[k])) { delete y[k]; return; } for (var q in y[k]) if (!num(y[k][q])) delete y[k][q]; });
    y.fast = y.fast ? 1 : 0; y.sum = y.sum ? 1 : 0;
  } catch (x) { try { delete s.eg.pass.yr; } catch (x2) {} }
  return s;
};
var fx0 = DS.fixSave;
if (fx0) DS.fixSave = function (s) { var r = fx0(s); if (r) DS.yrFix(r); return r; };

// ── 사람 (지금 살아 있는 이) ──
//   { key, pid, mid, name, sx, age, minor, elder, old, role: lord|head|kin|bar|kid, cls, house, type, q, t, mar, hum, talk, sp, pa, cnt }
var BEAST = { m_griffin: 1 };
function facts(s) {
  var P = LP(s), hero = s.chars && s.chars[s.hero], list = [], by = {}, hp = heroP(s), Yr = Y_(s, false) || { pc: {} };
  function push(o, ent, p) {
    var a = DS.ageOf ? DS.ageOf(s, ent) : null; o.age = a == null ? 30 : a;
    o.minor = !!(p && p.st === 'young'); if (!o.minor && o.age < 15) o.age = 15;
    var M = o.type && DS.MERCS && DS.MERCS[o.type], K = o.type && DS.AGE_KIND && DS.AGE_KIND[o.type];
    o.elder = !o.minor && !!DS.ageStage && DS.ageStage(s, ent) === 'elder';
    o.hum = !K && !(M && M.big); o.talk = !(M && M.big) && !BEAST[o.type];
    o.old = o.elder || (o.hum && o.age >= 50);
    o.sx = (p && p.sx) || ent.sx || 'm'; o.pid = p ? p.id : 0; o.sp = p && p.sp ? p.sp : 0; o.pa = p && p.pa ? p.pa.slice() : [];
    o.key = p ? 'p' + p.id : 'm' + (ent.id || 0); o.cnt = Yr.pc[o.key] || 0;
    o.mar = isMar(o.cls) || (o.role === 'bar' && (ent.cast === 'mar' || ent.nc === 'mar'));
    o.house = o.role === 'bar' ? '막사' : houseN(s, o.cls);
    list.push(o); by[o.key] = o;
  }
  if (hp && hero) { var ps = hero.ps || {}; push({ role: 'lord', cls: hero.cls, type: ps.type || '', q: ps.q || '', t: ps.t || '', name: nm(s, hp.id) }, hero, hp); }
  (s.mercs || []).forEach(function (m) {
    if (!m || !DS.MERCS[m.type]) return;
    var p = m.pid && P[m.pid] && P[m.pid].m === m.id && P[m.pid].st === 'live' ? P[m.pid] : null, ch = m.o && s.chars[m.o] ? s.chars[m.o] : null;
    var role = m.h && ch && ch.id !== s.hero ? 'head' : ch && ch.id === s.hero && !m.h && !m.sb ? 'kin' : 'bar';
    push({ role: role, cls: role === 'bar' ? '' : ch.cls, type: m.type, q: m.q || '', t: m.t || '', name: p ? nm(s, p.id) : (m.ttl || m.n || ''), mid: m.id }, m, p);
  });
  Object.keys(P).map(Number).sort(function (a, b) { return a - b; }).forEach(function (k) {
    var p = P[k]; if (!p || p.st !== 'young' || !p.ya) return;
    var hc = p.hx && s.chars[p.hx] ? s.chars[p.hx] : hero;
    push({ role: 'kid', cls: hc ? hc.cls : '', type: p.ya.type || '', q: '', t: '', name: nm(s, p.id) }, p, p);
  });
  list = list.filter(function (o) { return o.name && o.name !== '누군가'; });
  return { list: list, by: by, lord: hp ? by['p' + hp.id] || null : null };
}
DS.yrFacts = facts;
function sibs(a, b) { return a.key !== b.key && a.pa.length > 0 && a.pa.some(function (x) { return b.pa.indexOf(x) >= 0; }); }
function kin(a, b) { return (a.pid && b.sp === a.pid) || (b.pid && a.pa.indexOf(b.pid) >= 0) || (a.pid && b.pa.indexOf(a.pid) >= 0) || sibs(a, b); }
var STAGE = { baby: 1, tot: 1, child: 1, teen: 1, minor: 1, adult: 1, grown: 1, young: 1, old: 1, elder: 1 };
function okTok(tok, o, a) {
  switch (tok) {
    case 'adult': return !o.minor; case 'grown': return !o.minor && o.age >= 20; case 'young': return !o.minor && o.age < 30 && !o.elder; case 'old': return !o.minor && o.old; case 'elder': return o.elder;
    case 'minor': return o.minor; case 'baby': return o.minor && o.age < 1; case 'tot': return o.minor && o.age >= 1 && o.age <= 3; case 'child': return o.minor && o.age >= 4 && o.age <= 9; case 'teen': return o.minor && o.age >= 10;
    case 'lord': case 'head': case 'kin': case 'bar': return o.role === tok; case 'nl': return o.role !== 'lord';
    case 'm': case 'f': return o.sx === tok; case 'mar': return o.mar; case 'hum': return o.hum;
    case 'any': return !!a && o.key !== a.key;
    case 'sp': return !!a && !!a.pid && o.sp === a.pid; case 'kid': return !!a && !!a.pid && o.pa.indexOf(a.pid) >= 0; case 'par': return !!a && !!o.pid && a.pa.indexOf(o.pid) >= 0; case 'sib': return !!a && sibs(a, o);
    case 'other': return !!a && o.key !== a.key && !kin(a, o);
    case 'rival': return !!a && o.key !== a.key && (o.role === 'head' || o.role === 'lord') && !!o.cls && o.cls !== a.cls;
    case 'older': return !!a && o.age > a.age;
  }
  if (tok.charAt(1) === ':') { var v = tok.slice(2); return tok.charAt(0) === 'q' ? o.q === v : tok.charAt(0) === 't' ? o.t === v : tok.charAt(0) === 'k' ? o.type === v : false; }
  return false;
}
function okSel(sel, o, a) {
  var st = false, kd = false, i;
  for (i = 0; i < sel.length; i++) { if (STAGE[sel[i]]) st = true; if (sel[i].charAt(0) === 'k' && sel[i].charAt(1) === ':') kd = true; if (!okTok(sel[i], o, a)) return false; }
  if (!st && o.minor) return false;      // 따로 적지 않으면 어른만 (아이는 아이 줄에만 나온다)
  if (!kd && !o.talk && !o.minor) return false;      // 큰 짐승 · 그리폰은 제 줄에만
  return true;
}
// 조건 풀기 (한 번만)
var NEED = null;
function needs() {
  if (NEED) return NEED;
  NEED = (DS.YR_TALES || []).map(function (tp) {
    var n = { a: null, b: null, d: '', se: null, set: '', on: '', gap: 0, step: 0, alive: '', gone: '', ga: 0, gb: 0, oa: 0 };
    String(tp[1] || '').split(/\s+/).forEach(function (w) {
      var i = w.indexOf('='); if (i < 0) return; var k = w.slice(0, i), v = w.slice(i + 1);
      if (k === 'a' || k === 'b') n[k] = v.split('+'); else if (k === 'se') n.se = v.split(',').map(Number); else if (k === 'gap' || k === 'step') n[k] = +v || 0;
      else if (k === 'growna') n.ga = 1; else if (k === 'grownb') n.gb = 1; else if (k === 'olda') n.oa = 1; else if (own(n, k)) n[k] = v;
    });
    return n;
  });
  return NEED;
}
function minGap(key) { var N = needs(), g = 99; N.forEach(function (n) { if (n.on === key && !n.gone) g = Math.min(g, n.gap || 1); }); return g === 99 ? 1 : g; }
// 사람 고르기: 덜 나온 이부터, 그 안에서는 해시
function choose(c, rnd) {
  if (!c.length) return null;
  var lo = Infinity; c.forEach(function (o) { if (o.cnt < lo) lo = o.cnt; });
  var pool = c.filter(function (o) { return o.cnt <= lo + 1; });
  return pool[Math.floor(rnd() * pool.length) % pool.length];
}
function deadList(s, y) {
  var ps = passOf(s), P = LP(s), Yr = Y_(s, false), out = [];
  ((ps && ps.dead) || []).forEach(function (pid) { var p = P[pid]; if (!p || (p.st !== 'dead')) return; var dy = Yr && Yr.dy[pid]; if (!(dy >= 1) || y - dy < 1) return; var n = nm(s, pid); if (!n || n === '누군가') return; out.push({ id: pid, name: n, pa: p.pa || [], lsp: p.lsp || 0, sx: p.sx || 'm' }); });
  return out;
}
function relDead(k, a, d, P) {
  if (k === 'any') return true; if (!a || !a.pid) return false;
  if (k === 'sp') { var ap = P[a.pid]; return !!ap && !ap.sp && ap.lsp === d.id; }
  if (k === 'par') return a.pa.indexOf(d.id) >= 0;
  if (k === 'sib') return a.pa.length > 0 && a.pa.some(function (x) { return d.pa.indexOf(x) >= 0; });
  return false;
}
function place(s, k, rnd) { var Z = DS.ZONES || {}, L = k === 'dark' ? ['mire', 'spire', 'ash'] : ['dawn', 'windy', 'stone', 'coast'], z = Z[L[Math.floor(rnd() * L.length) % L.length]]; if (k === 'town') { var t = Z[s.town || 'haemil']; return (t && t.name) || '전민동'; } return (z && z.name) || (k === 'dark' ? '저쪽 전민동' : '갑천 둔치'); }
// 한 줄을 채워 본다 → { v 채운 값, who [key…], ch 이을 이야기 } 또는 null
function bind(s, i, F, D, y, se, left, rnd) {
  var tp = DS.YR_TALES[i], N = needs()[i], Yr = Y_(s, false), v = {}, who = [], a = null, b = null, d = null, c = null, P = LP(s);
  if (N.se && N.se.indexOf(se) < 0) return null;
  if (N.on) {
    for (var j = 0; j < Yr.ch.length; j++) if (Yr.ch[j].k === N.on && !Yr.ch[j].done) { c = Yr.ch[j]; break; }
    if (!c || y - c.y < (N.gap || 1)) return null;
    if (N.step === 1 ? (c.st || 0) !== 0 : (N.step === 2 ? (c.st || 0) > 1 : false)) return null;
    var la = c.a ? F.by[c.a] || null : null, lb = c.b ? F.by[c.b] || null : null;
    if (N.alive.indexOf('a') >= 0 && !la) return null; if (N.alive.indexOf('b') >= 0 && !lb) return null;
    if (N.gone.indexOf('a') >= 0 && (la || !c.a)) return null; if (N.gone.indexOf('b') >= 0 && (lb || !c.b)) return null;
    if (N.ga && !(la && !la.minor)) return null; if (N.gb && !(lb && !lb.minor)) return null;
    if (N.oa && !((la && la.old) || (lb && lb.old))) return null;
    v.a = la ? la.name : c.an || ''; v.b = lb ? lb.name : c.bn || ''; v.h = c.h || ''; v.hb = c.hb || ''; v.n = DS.standYW ? DS.standYW(y - c.y) : (y - c.y) + '년';
    if (la) who.push(la.key); if (lb) who.push(lb.key);
    if (N.b && N.b[0] === 'any') { var anyb = choose(F.list.filter(function (o) { return !o.minor && o.talk && (!la || o.key !== la.key) && o.key !== c.a; }), rnd); if (!anyb) return null; v.b = anyb.name; who.push(anyb.key); }
    if ((c.a && !v.a) || (N.alive.indexOf('b') >= 0 && !v.b)) return null;
    return { v: v, who: who, ch: c };
  }
  if (N.set) {
    if (Yr.ch.some(function (x) { return x.k === N.set; })) return null;
    if (left < minGap(N.set) + 1) return null;
  }
  if (N.d) {
    var ds = D.slice();
    if (!N.a) { d = ds.length ? ds[Math.floor(rnd() * ds.length) % ds.length] : null; if (!d) return null; }
    else {
      var pairs = [];
      F.list.forEach(function (o) { if (!okSel(N.a, o, null)) return; ds.forEach(function (x) { if (relDead(N.d, o, x, P)) pairs.push([o, x]); }); });
      if (!pairs.length) return null;
      var lo = Infinity; pairs.forEach(function (p) { if (p[0].cnt < lo) lo = p[0].cnt; }); pairs = pairs.filter(function (p) { return p[0].cnt <= lo + 1; });
      var pr = pairs[Math.floor(rnd() * pairs.length) % pairs.length]; a = pr[0]; d = pr[1];
    }
    v.d = d.name;
  }
  if (N.a && !a) {
    var ca = F.list.filter(function (o) { return okSel(N.a, o, null); });
    if (N.b) ca = ca.filter(function (o) { return F.list.some(function (x) { return okSel(N.b, x, o); }); });
    if (N.ga || N.set === 'vow') ca = ca.filter(function (o) { return 15 - o.age + 1 <= left; });
    if (N.set === 'jar') ca = ca.filter(function () { return left >= 16; });
    if (N.set === 'letter') ca = ca.filter(function () { return left >= 8; });
    a = choose(ca, rnd); if (!a) return null;
  }
  if (a) { v.a = a.name; v.h = a.house; who.push(a.key); }
  if (N.b) { b = choose(F.list.filter(function (o) { return okSel(N.b, o, a); }), rnd); if (!b) return null; v.b = b.name; v.hb = b.house; who.push(b.key); }
  if (N.set === 'bet' && a && b && Math.max(a.age, b.age) + left < 50) return null;
  v.wild = place(s, 'wild', rnd); v.dark = place(s, 'dark', rnd); v.town = place(s, 'town', rnd);
  var out = { v: v, who: who };
  if (N.set) out.set = { k: N.set, y: y, st: 0, a: a ? a.key : '', b: b ? b.key : '', an: a ? a.name : '', bn: b ? b.name : '', h: v.h || '', hb: v.hb || '' };
  return out;
}
var MOODW = { f: 1, w: 1, p: 0.9, s: 0.85, e: 0.8, m: 1.25 };
// 그해의 썰 n 줄 (결정적). 돌려주는 것: [{ y, t, m, s, i }] — 창의 칸에도 적는다
function tales(s, y, se, n, left) {
  var Yr = Y_(s, true), out = [], T = DS.YR_TALES || [], N = needs(), used = {}, D = deadList(s, y), k;
  Yr.u.forEach(function (i) { used[i] = 1; });
  for (k = 0; k < n; k++) {
    var rnd = prng(seedOf(s, y, 101 + k * 31)), F = facts(s), cand = [], sum = 0, lastM = Yr.T.length ? Yr.T[Yr.T.length - 1].m : '', mc = {};
    Yr.T.forEach(function (t) { mc[t.m] = (mc[t.m] || 0) + 1; });
    for (var i = 0; i < T.length; i++) {
      if (used[i]) continue;
      var bd = bind(s, i, F, D, y, se, left, prng(seedOf(s, y, 7000 + i * 13 + k))); if (!bd) continue;
      var nd = N[i], w = MOODW[T[i][0]] || 1;
      if (nd.on) w *= 14; else if (nd.d) w *= 3.2; else if (nd.set) w *= 1.5;
      var sel = (nd.a || []).concat(nd.b || []), spec = sel.some(function (t) { return t.charAt(1) === ':'; }), kidy = sel.some(function (t) { return t === 'baby' || t === 'tot' || t === 'child' || t === 'teen' || t === 'minor'; });
      if (spec) w *= 1.7; if (kidy) w *= 2.4; if (!nd.a && !nd.on && !nd.d) w *= 0.3;
      if (T[i][0] === lastM) w *= 0.35; w /= 1 + (mc[T[i][0]] || 0) * 0.12;
      cand.push({ i: i, bd: bd, w: w }); sum += w;
    }
    if (!cand.length) break;
    var r = rnd() * sum, pick = cand[cand.length - 1];
    for (var c = 0; c < cand.length; c++) { r -= cand[c].w; if (r <= 0) { pick = cand[c]; break; } }
    var tp = T[pick.i], text = fill(tp[2], pick.bd.v).replace(/\s+/g, ' ').trim();
    if (!text || /\{|undefined|NaN/.test(text)) { used[pick.i] = 1; continue; }
    var nd2 = N[pick.i], o = { y: y, t: text, m: tp[0], s: tp[3] || 1, i: pick.i };
    used[pick.i] = 1; Yr.u.push(pick.i);
    pick.bd.who.forEach(function (key) { Yr.pc[key] = (Yr.pc[key] || 0) + 1; });
    if (pick.bd.set) Yr.ch.push(pick.bd.set);
    if (pick.bd.ch) { if (nd2.step === 1) pick.bd.ch.st = 1; else pick.bd.ch.done = 1; }
    Yr.T.push(o); if (Yr.T.length > DS.YR.tMax) Yr.T.splice(0, Yr.T.length - DS.YR.tMax);
    out.push(o);
  }
  return out;
}
// ── 잠든 이의 삶 · 태어난 아이 (장면의 글) ──
function tierOf(L) { return DS.tierOfL ? DS.tierOfL(L || 1) : 1; }
function roleOf(s, p, ev) {      // 장면의 무게: full(맹주 · 짝 · 아이 · 선대) · mid(가주 · 돌아온 이) · row
  var P = LP(s), hp = heroP(s), hid = s.hero, R = TX().role || {};
  if (p.k === 'c' && (p.seat || (ev && ev.k === 'c'))) return { r: 'lord', tier: 'full', w: R.lord };
  if (p.hand) return { r: 'prev', tier: 'full', w: R.prev };
  var lp = p.lsp ? P[p.lsp] : null;
  if (lp && ((hp && lp.id === hp.id) || (lp.k === 'c' && lp.seat === hid))) return { r: 'sp', tier: 'full', w: R.sp };
  if (hp && p.sp === hp.id) return { r: 'sp', tier: 'full', w: R.sp };
  var fb = (ev && ev.fb) || (p.d && p.d.fb) || 0;
  if (fb && s.chars[fb]) return { r: 'head', tier: hp && isKid(p, hp) ? 'full' : 'mid', w: R.head, cls: s.chars[fb].cls };
  if (hp && isKid(p, hp) && !p.ad) return { r: 'kid', tier: 'full', w: R.kid };
  if (p.hb && !p.hx && !p.ad) return { r: 'blood', tier: 'full', w: R.blood };
  if (p.rv) return { r: 'back', tier: 'mid', w: R.back };
  return { r: 'row', tier: 'row', w: '' };
}
function lastWord(s, p, left) {
  if (p.lw) return String(p.lw);
  var W = DS.LAST_WORDS || {}, seed = (DS.hash2 ? Math.floor(DS.hash2(p.id | 0, 613, 29) * 1e6) : p.id) >>> 0, P = LP(s);
  var short = function (n) { n = String(n || ''); return n && Array.from(n).length <= 4 ? n : ''; }, ok = function (t) { return t && Array.from(t).length <= 18 ? t : ''; };
  var kids = left.filter(function (x) { return x.rel === 'child'; }), sp = left.filter(function (x) { return x.rel === 'spouse'; })[0], c = [];
  if (seed % 5 < 3) {
    if (kids.length) { var kn = short((P[kids[seed % kids.length].pid] || {}).n); c.push(kn && seed % 3 ? ok(fill(hpick(W.kidN, seed), { k: kn })) : '', hpick(W.kid, seed)); }
    else if (sp) { var sn = short((P[sp.pid] || {}).n); c.push(sn && seed % 3 ? ok(fill(hpick(W.spN, seed), { sp: sn })) : '', hpick(W.sp, seed)); }
  }
  if (p.k === 'c' && W.lead && seed % 2) c.push(hpick([W.lead[2], W.lead[4], W.lead[5]].filter(Boolean), seed >> 3));
  c.push(hpick(W.elder, seed >> 2));
  for (var i = 0; i < c.length; i++) if (c[i]) return c[i];
  return '';
}
function leftOf(s, p) {      // 남은 이: 짝 · 자식 · 부모 (살아 있는 이만)
  var P = LP(s), out = [], seen = {}, live = function (q) { return q && (q.st === 'live' || q.st === 'young'); };
  function add(q, rel) { if (!live(q) || seen[q.id]) return; var n = nm(s, q.id); if (!n || n === '누군가') return; seen[q.id] = 1; out.push({ pid: q.id, name: n, rel: rel, w: (TX().rel || {})[rel] || '' }); }
  var sp = p.sp ? P[p.sp] : p.lsp ? P[p.lsp] : null; if (sp && (sp.lsp === p.id || sp.sp === p.id) && !(sp.sp && sp.sp !== p.id)) add(sp, 'spouse');
  Object.keys(P).map(Number).sort(function (a, b) { return a - b; }).forEach(function (k) { if (P[k] !== p && isKid(P[k], p)) add(P[k], 'child'); });
  (p.pa || []).forEach(function (x) { add(P[x], 'parent'); });
  return out;
}
function deeds(s, p, R) {
  var T = TX(), P = LP(s), lg = (s.lin && s.lin.log) || [], out = [], wed = 0, kids = 0, heir = 0, succ = '', stand = 0, back = !!p.rv, i, N = DS.egNumN || String;
  for (i = 0; i < lg.length; i++) {
    var e = lg[i]; if (!e) continue; var x = e.x || {};
    if (e.t === 'wed' && (e.a === p.id || e.b === p.id)) wed = e.a === p.id ? e.b : e.a;
    else if (e.t === 'birth' && (x.pa || []).indexOf(p.id) >= 0) kids++;
    else if (e.t === 'heir' && e.a === p.id) heir = e.b || -1;
    else if (e.t === 'succ' && e.a === p.id) succ = x.house || '';
    else if (e.t === 'stand' && e.a === p.id) stand = Math.max(stand, +x.w || 0);
    else if ((e.t === 'revive' || e.t === 'recall') && e.a === p.id) back = true;
  }
  var okN = function (id) { var n = id > 0 && P[id] ? nm(s, id) : ''; return n && n !== '누군가' ? n : ''; };
  if (heir && okN(heir)) out.push(fill(T.dHeir, { b: okN(heir) }));
  if (succ && R.r !== 'lord') out.push(fill(T.dSucc, { h: succ }));
  if (stand > 0 && DS.standWW) out.push(fill(T.dStand, { w: DS.standWW(stand) }));
  if (wed && okN(wed)) out.push(fill(T.dWed, { b: okN(wed) }));
  if (kids > 0) out.push(fill(T.dKids, { n: N(kids) }));
  if (back) out.push(T.dBack);
  if (!out.length && p.hb && !p.ad) out.push(T.dBornHere);
  return out;
}
// 맹주 자리에 있던 해 (handover.js 의 P.sat · 1세는 처음부터). 모르면 −1
function heldYears(s, p) {
  var Yc = (DS.AGE && DS.AGE.year) || 600, now = (s.cal && +s.cal.t) || 0, lg = (s.lin && s.lin.log) || [], heir = false;
  for (var i = 0; i < lg.length; i++) if (lg[i] && lg[i].t === 'heir' && lg[i].a === p.id) { heir = true; break; }
  if (p.sat != null && isFinite(+p.sat)) return Math.max(0, Math.floor((now - p.sat) / Yc));
  if (!heir && (p.gen || 1) <= 1) return Math.max(0, Math.floor(now / Yc));
  return -1;
}
// 잠든 이 한 사람의 장면 글. ev = 그해의 사건 (없으면 기록만으로)
DS.yrLife = function (s, pid, ev) {
  var P = LP(s), p = P[pid], T = TX(); if (!p) return null;
  var sn = p.snap || {}, R = roleOf(s, p, ev), cls = R.r === 'lord' ? (sn.cls || p.cls || '') : (R.cls || ''), type = sn.type || p.type || '', L = sn.L || p.L || 1, g = sn.g || p.g || 0, name = nm(s, pid);
  var tags = [], lines = [], hn = R.r === 'head' ? houseN(s, cls) : R.r === 'row' || R.r === 'back' ? '' : houseN(s, (s.chars[s.hero] || {}).cls), age = p.age != null ? p.age : null;
  if (R.w) tags.push(R.w); if (hn) tags.push(hn); if (age != null) tags.push(fill(T.age, { n: age }));
  var C = cls && DS.CLASSES[cls], M = type && DS.MERCS[type], G = g && DS.GRADES && DS.GRADES[g], kind = '';
  if (R.r === 'lord' && C) kind = C.name + ' ' + (DS.tierName ? DS.tierName(cls, tierOf(L)) : '') + ' · ' + tierOf(L) + '단';
  else if (M) kind = (G ? G.name + ' ' : '') + M.name + ' · ' + tierOf(L) + '단' + (sn.title ? ' · 「' + sn.title + '」' : '');
  if (kind) lines.push(kind);
  var Yr = Y_(s, false), held = -1, hw = R.r === 'lord' ? T.role.lord : T.role.head, mid = p.m || sn.id || 0;
  if (R.r === 'lord') held = heldYears(s, p);
  else if (R.r === 'head' && Yr && Yr.hd && mid && Yr.hd[mid] >= 1) held = Math.max(0, (Yr.dy[pid] || calY(s)) - Yr.hd[mid]);
  if (held === 0) lines.push(fill(T.heldNew, { w: hw })); else if (held > 0) lines.push(fill(T.held, { y: DS.standYW ? DS.standYW(held) : held + '년', w: hw }));
  else if (R.r === 'head' && hn && Yr && Yr.hd0 && mid && Yr.hd0[mid] === 2) lines.push(fill(T.founder, { h: hn }));
  if (R.r === 'head' && hn && held < 0 && Yr && Yr.hd0 && mid && Yr.hd0[mid]) { var py = (Yr.dy[pid] || calY(s)) - ((passOf(s) || {}).y0 || 0); if (py >= 1 && T.heldPeace) lines.push(fill(T.heldPeace, { y: DS.standYW ? DS.standYW(py) : py + '년', h: hn })); }
  deeds(s, p, R).slice(0, 3).forEach(function (d) { lines.push(d); });
  if ((+sn.b > 0 || +sn.k > 0) && lines.length < 5) lines.push(fill(T.dFight, { b: +sn.b || 0, k: +sn.k || 0 }));
  var left = leftOf(s, p), seed = (DS.hash2 ? Math.floor(DS.hash2(pid | 0, 977, 41) * 1e6) : pid) >>> 0, feel = '', lordP = heroP(s), par = left.filter(function (x) { return x.rel === 'parent'; })[0], spL = left.filter(function (x) { return x.rel === 'spouse'; })[0];
  if (R.r === 'lord') feel = hpick(T.dLord, seed);
  else if (p.rv) feel = hpick(T.dTwice, seed);
  else if (R.r === 'head') feel = isMar(cls) ? fill(hpick(T.dMar, seed), { a: name }) : fill(hpick(T.dHead, seed), { h: hn });
  else if (R.r === 'sp' && spL) feel = fill(hpick(T.dSp, seed), { b: spL.name });
  else if (R.r === 'kid' || R.r === 'blood') feel = par ? fill(hpick(T.dKidPa, seed), { b: par.name }) : hpick(T.dKid, seed);
  else if (T.dKind && T.dKind[type] && seed % 3) feel = T.dKind[type];
  if (!feel) feel = hpick(T.dOld, seed);
  var say = ''; if (left.length && DS.lgGriefSay) { try { say = DS.lgGriefSay(left[0].rel, p.sx) || ''; } catch (x) { say = ''; } }
  return { pid: pid, k: 'death', tier: R.tier, role: R.r, name: name, tags: tags, lines: lines.slice(0, 5), lw: lastWord(s, p, left), left: left, feel: feel, say: say, sayBy: say ? left[0].name : '', cls: cls, mar: isMar(cls) };
};
DS.yrBirth = function (s, pid, se) {
  var P = LP(s), p = P[pid], T = TX(); if (!p) return null;
  var name = nm(s, pid), pa = (p.pa || []).map(function (x) { return P[x] ? { pid: x, name: nm(s, x) } : null; }).filter(function (x) { return x && x.name && x.name !== '누군가'; });
  var seed = (DS.hash2 ? Math.floor(DS.hash2(pid | 0, 431, 17) * 1e6) : pid) >>> 0, hp = p.pa && P[p.pa[0]], nth = 0;
  if (hp) Object.keys(P).forEach(function (k) { var q = P[k]; if (q && !q.ad && (q.pa || [])[0] === hp.id && q.id <= p.id) nth++; });
  var hero = s.chars[s.hero], hc = p.hx && s.chars[p.hx] ? s.chars[p.hx] : hero, tags = [], lines = [], ya = p.ya || {}, M = DS.MERCS[ya.type || p.type], G = DS.GRADES && DS.GRADES[ya.g || p.g];
  tags.push(p.sx === 'f' ? '딸' : '아들'); if (hc) tags.push(houseN(s, hc.cls));
  if (pa.length) lines.push(pa.map(function (x) { return x.name; }).join(', ') + '의 아이');
  if (M) lines.push('자라면 ' + (G ? G.name + ' ' : '') + M.name + '. ' + T.birthNote);
  var like = ''; try { like = DS.tmLikeLine ? DS.tmLikeLine(s, p) || '' : ''; } catch (x) { like = ''; }
  if (like) lines.push(like);
  var kinArt=DS.kinArtOf(s,pid);
  if (kinArt) lines.push('핏줄 고유기 · '+kinArt.name);
  var f1 = (T.birthN || [])[nth] || '', pool = (T.birth || []).slice(); if (pa.length) pool = pool.concat((T.birthPa || []).map(function (t) { return fill(t, { b: pa[seed % pa.length].name }); })); if (se >= 0 && T.birthSe && T.birthSe[se]) pool.push(T.birthSe[se]);
  return { pid: pid, k: 'birth', tier: 'full', name: name, sx: p.sx, tags: tags, lines: lines, pa: pa, feel: [f1, hpick(pool, seed)].filter(Boolean).join(' '), nth: nth, cls: hc ? hc.cls : '' };
};
// 창이 열릴 때 한 번: 이미 깃발을 들고 있던 가주들 (용병 번호로 적는다 · 2 = 아홉 집의 처음 가주). 그 뒤에 선 가주는 hd 에 그해를 적는다
DS.yrOpen = function (s) {
  var Yr = Y_(s, true); if (!Yr) return null;
  if (!Yr.hd || typeof Yr.hd !== 'object' || Array.isArray(Yr.hd)) Yr.hd = {};
  if (!Yr.hd0 || typeof Yr.hd0 !== 'object' || Array.isArray(Yr.hd0)) { Yr.hd0 = {}; (s.mercs || []).forEach(function (m) { if (m && m.h && m.id) Yr.hd0[m.id] = m.cast && !m.hd ? 2 : 1; }); }
  return Yr;
};
// ── 한 해를 적는다 (DS.egYear 바로 뒤 · 화면 쪽만 부른다). 돌려주는 것: { y, se, scenes, tales, stop, done }
DS.yrNote = function (s, r) {
  var ps = passOf(s); if (!ps || !r) return null;
  var Yr = Y_(s, true), y = r.cy || calY(s), evs = r.evs || [], scenes = [], P = LP(s), full = 0, mid = 0, C = DS.YR, hasD = false, hasB = false;
  DS.yrOpen(s);
  if (r.done || (r.stop && !(r.lines && r.lines.length) && !evs.length)) return { y: y, se: Yr.se[y] != null ? Yr.se[y] : -1, scenes: [], tales: [], done: !!r.done };
  evs.forEach(function (ev) {
    if (!ev) return;
    if (ev.t === 'birth' && ev.a && P[ev.a]) { hasB = true; if (Yr.B.indexOf(ev.a) < 0) Yr.B.push(ev.a); }
    else if (ev.t === 'adult' && ev.a) { if (Yr.G.indexOf(ev.a) < 0) Yr.G.push(ev.a); }
    else if (ev.t === 'death' && ev.a && P[ev.a]) { hasD = true; Yr.dy[ev.a] = y; }
  });
  // 그해에 막사에서 나와 가주가 된 이 (자리를 지킨 해를 센다)
  (s.mercs || []).forEach(function (m) { if (m && m.h && m.o && m.id && +m.o !== +s.hero && !Yr.hd0[m.id] && !Yr.hd[m.id]) Yr.hd[m.id] = y; });
  var rnd = prng(seedOf(s, y, 3)), se = hasD ? (rnd() < 0.62 ? 3 : 2) : hasB ? (rnd() < 0.6 ? 0 : 1) : ((y + ((s.eg.seed || 0) & 3)) % 4);
  Yr.se[y] = se;
  var dl = [];
  evs.forEach(function (ev) {
    if (!ev || !ev.a || !P[ev.a]) return;
    if (ev.t === 'birth') scenes.push({ k: 'birth', pid: ev.a, tier: 'full', o: 0 });
    else if (ev.t === 'death') { var R = roleOf(s, P[ev.a], ev); dl.push({ k: 'death', pid: ev.a, tier: R.tier, ev: { k: ev.k || '', fb: ev.fb || 0 }, o: R.r === 'lord' ? 9 : R.r === 'sp' ? 2 : R.r === 'kid' || R.r === 'prev' ? 3 : R.r === 'head' ? 4 : 5 }); }
  });
  dl.sort(function (a, b) { return a.o - b.o; }).forEach(function (d) {
    if (d.tier === 'full') { if (full >= C.full) d.tier = mid < C.mid ? 'mid' : 'row'; else full++; }
    if (d.tier === 'mid') { if (mid >= C.mid) d.tier = 'row'; else mid++; }
    scenes.push(d);
  });
  var left = Math.max(0, (DS.egYears ? DS.egYears(s) : 20) - (ps.y || 0)), big = scenes.filter(function (x) { return x.tier === 'full'; }).length, n;
  if (r.stop && r.stop.t === 'head') n = 0;
  else if (big) n = rnd() < 0.45 ? 1 : 0;
  else n = rnd() < 0.3 ? 2 : 1;
  var ts = n > 0 ? tales(s, y, se, n, left) : [];
  return { y: y, se: se, scenes: scenes, tales: ts, stop: !!r.stop };
};
// 머리의 맹주 집: 맹주 · 짝 · 아이들 (나이 많은 순)
DS.yrFam = function (s) {
  var P = LP(s), hp = heroP(s), hero = s.chars && s.chars[s.hero], out = [];
  if (!hp || !hero) return [{ k: 'vac' }];
  out.push({ k: 'lord', pid: hp.id, name: nm(s, hp.id), age: DS.ageOf(s, hero) });
  var sp = hp.sp && P[hp.sp] && P[hp.sp].st === 'live' ? P[hp.sp] : null;
  if (sp) { var se = sp.m ? mercOf(s, sp.m) : null; out.push({ k: 'sp', pid: sp.id, name: nm(s, sp.id), age: se ? DS.ageOf(s, se) : null }); }
  var kids = [];
  Object.keys(P).forEach(function (k) { var q = P[k]; if (!q || q === hp || !isKid(q, hp) || q.ad || (q.st !== 'live' && q.st !== 'young')) return; var e = q.st === 'young' ? q : q.m ? mercOf(s, q.m) : null; kids.push({ k: 'kid', pid: q.id, name: nm(s, q.id), age: e ? DS.ageOf(s, e) : null, young: q.st === 'young' }); });
  kids.sort(function (a, b) { return (b.age || 0) - (a.age || 0) || a.pid - b.pid; });
  return out.concat(kids);
};
DS.yrCount = function (s) { var ps = passOf(s), Yr = Y_(s, false); return { born: Yr ? Yr.B.length : 0, dead: ps ? ps.nl || 0 : 0, grown: ps ? ps.na || 0 : 0 }; };
// 끝의 돌아보기
DS.yrSummary = function (s) {
  var ps = passOf(s), Yr = Y_(s, false), P = LP(s); if (!ps) return null;
  var y0 = ps.y0 || 0, years = DS.egYears ? DS.egYears(s) : (ps.years || 20), o = { y0: y0, y1: y0 + years, yw: DS.egYW ? DS.egYW(s) : years + '년', born: [], grown: [], dead: [], houses: [], tales: [] };
  var one = function (pid) { var p = P[pid]; if (!p) return null; var n = nm(s, pid); if (!n || n === '누군가') return null; var e = p.st === 'young' ? p : p.m ? mercOf(s, p.m) : p.c && s.chars[p.c] ? s.chars[p.c] : null; return { pid: pid, name: n, age: p.st === 'dead' ? (p.age != null ? p.age : null) : e ? DS.ageOf(s, e) : null, alive: p.st === 'live' || p.st === 'young' }; };
  ((Yr && Yr.B) || []).forEach(function (pid) { var x = one(pid); if (x) o.born.push(x); });
  ((Yr && Yr.G) || []).forEach(function (pid) { var x = one(pid); if (x) o.grown.push(x); });
  (ps.dead || []).forEach(function (pid) { var x = one(pid); if (!x || x.alive) return; var R = roleOf(s, P[pid], null); x.role = R.w || ''; x.tier = R.tier; o.dead.push(x); });
  o.nDead = Math.max(ps.nl || 0, o.dead.length);
  (DS.charList ? DS.charList(s) : []).forEach(function (ch) {
    var lord = ch.id === +s.hero, b = lord ? null : (DS.bearer ? DS.bearer(s, ch, 1) : null), hp = lord ? heroP(s) : null, row = { ch: ch.id, cls: ch.cls, name: houseN(s, ch.cls), lord: lord, fc: (DS.FLAG && DS.FLAG[ch.cls]) || '' };
    if (lord) { row.head = hp ? nm(s, hp.id) : ''; row.pid = hp ? hp.id : 0; row.age = hp ? DS.ageOf(s, ch) : null; row.vac = !hp; }
    else if (b) { row.head = b.pid && P[b.pid] ? nm(s, b.pid) : (b.ttl || b.n || ''); row.pid = b.pid || 0; row.mid = b.id; row.age = DS.ageOf(s, b); }
    else row.vac = true;
    o.houses.push(row);
  });
  var T = ((Yr && Yr.T) || []).slice().map(function (t, i) { return { t: t, i: i, h: DS.hash2 ? DS.hash2(t.y | 0, t.i | 0, 59) : 0 }; }).sort(function (a, b) { return b.t.s - a.t.s || b.h - a.h; }), seenM = {}, best = [];
  T.forEach(function (x) { if (best.length >= DS.YR.best) return; if ((seenM[x.t.m] || 0) >= 2) return; seenM[x.t.m] = (seenM[x.t.m] || 0) + 1; best.push(x); });
  o.tales = best.sort(function (a, b) { return a.i - b.i; }).map(function (x) { return x.t; });
  return o;
};

// ── 화면 ── (평화의 창 DS.egPassOpen 이 DS.yrAttach 로 붙인다. 조용한 시험(G.quiet)에서는 붙지 않는다 — DS.YR.demo 로 켠다)
if (typeof document === 'undefined') return;
function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return c === '&' ? '&amp;' : c === '<' ? '&lt;' : c === '>' ? '&gt;' : '&quot;'; }); }
function ui() { return DS.ui || {}; }
function calmNow() { try { return !!(DS.calmFx && DS.calmFx()); } catch (x) { return false; } }
function mk(w, h) { var c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }
function snd(n) { try { if (DS.Audio && DS.Audio.has && DS.Audio.has(n)) DS.Audio.sfx(n); } catch (x) {} }
// 철 그림 (작게 그려 CSS 로 키운다 · 철마다 한 장을 쥔다 · 창이 닫히면 놓는다)
var SEA = [
  { sky: ['#7fbfe6', '#cfeaf2', '#f7e7d2'], far: '#8fbf86', near: '#6aa95c', leaf: ['#f3aec4', '#ffd6e2', '#e486a6'], sun: '#fff3c4', dot: ['#ffd6e2', '#ffffff'], roof: '#8a4b3a' },
  { sky: ['#3585cf', '#86c9ee', '#d6f0ee'], far: '#4f9f6a', near: '#2f8a45', leaf: ['#2a7f40', '#48a857', '#1e6636'], sun: '#fff8d6', dot: [], roof: '#8a4b3a' },
  { sky: ['#b9653a', '#eeac62', '#f8dfa6'], far: '#b0843c', near: '#8f6a2e', leaf: ['#d6602a', '#eea03a', '#b3421f'], sun: '#ffdf9c', dot: ['#e5832c', '#c9502a'], roof: '#7a4032' },
  { sky: ['#27314c', '#55668a', '#a7b4c8'], far: '#c5cfdb', near: '#eef3f8', leaf: ['#f6fafd'], sun: '#eaf0fa', dot: ['#ffffff', '#dfe8f2'], roof: '#eef3f8' }
];
function paintSeason(se, w, h, fc) {
  var c = mk(w, h), g = c.getContext('2d'), S = SEA[se] || SEA[0], r = prng(977 + se * 131), x, y, i, k;
  var gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, S.sky[0]); gr.addColorStop(0.62, S.sky[1]); gr.addColorStop(1, S.sky[2]); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  var sx = Math.round(w * 0.8), sy = Math.round(h * 0.3), sr = Math.max(3, Math.round(h * 0.15));
  g.fillStyle = S.sun; for (y = -sr; y <= sr; y++) { k = Math.round(Math.sqrt(sr * sr - y * y)); g.fillRect(sx - k, sy + y, k * 2, 1); }
  g.globalAlpha = 0.5; g.fillStyle = '#ffffff'; for (i = 0; i < 3; i++) { x = Math.round(r() * w * 0.6); y = Math.round(2 + r() * h * 0.25); g.fillRect(x, y, 10 + Math.round(r() * 8), 2); g.fillRect(x + 3, y - 1, 6, 1); } g.globalAlpha = 1;
  g.fillStyle = S.far; for (x = 0; x < w; x++) { y = Math.round(h * 0.6 + Math.sin(x * 0.06) * 3 + Math.sin(x * 0.17 + 1) * 2); g.fillRect(x, y, 1, h - y); }
  g.fillStyle = S.near; for (x = 0; x < w; x++) { y = Math.round(h * 0.78 + Math.sin(x * 0.045 + 2) * 2.5); g.fillRect(x, y, 1, h - y); }
  // 막사 두 채
  [[0.5, 9], [0.62, 7]].forEach(function (b) { var bx = Math.round(w * b[0]), bw = b[1], by = Math.round(h * 0.78 + Math.sin(bx * 0.045 + 2) * 2.5); g.fillStyle = '#4a3a30'; g.fillRect(bx, by - 5, bw, 6); g.fillStyle = S.roof; for (k = 0; k < 4; k++) g.fillRect(bx - 1 + k, by - 6 - k, bw + 2 - k * 2, 1); g.fillStyle = '#ffd98a'; g.fillRect(bx + 2, by - 3, 2, 2); });
  // 깃대와 깃발
  var px = Math.round(w * 0.34), py = Math.round(h * 0.8); g.fillStyle = '#3a2c22'; g.fillRect(px, py - 22, 1, 22); g.fillStyle = fc || '#c9a96a'; g.fillRect(px + 1, py - 22, 8, 5); g.fillRect(px + 1, py - 17, 6, 1); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(px + 1, py - 18, 8, 1);
  // 나무
  var tx = Math.round(w * 0.14), ty = Math.round(h * 0.82); g.fillStyle = '#5a3e2c'; g.fillRect(tx, ty - 12, 2, 12);
  if (se === 3) { g.fillRect(tx - 4, ty - 14, 1, 4); g.fillRect(tx - 3, ty - 11, 3, 1); g.fillRect(tx + 2, ty - 12, 3, 1); g.fillRect(tx + 5, ty - 16, 1, 5); g.fillRect(tx, ty - 18, 1, 6); g.fillStyle = S.leaf[0]; g.fillRect(tx - 4, ty - 15, 2, 1); g.fillRect(tx + 4, ty - 17, 2, 1); g.fillRect(tx - 1, ty - 19, 3, 1); }
  else for (i = 0; i < 26; i++) { g.fillStyle = S.leaf[i % S.leaf.length]; var a = r() * 6.283, d = r() * 7; g.fillRect(Math.round(tx + 1 + Math.cos(a) * d * 1.2) - 1, Math.round(ty - 16 + Math.sin(a) * d * 0.8) - 1, 3, 3); }
  for (i = 0; i < (S.dot.length ? 22 : 0); i++) { g.fillStyle = S.dot[i % S.dot.length]; g.fillRect(Math.round(r() * w), Math.round(r() * h * (se === 2 ? 1 : 0.85)), 1, 1); }
  return c;
}
// 갓난이 (포대기 그림 14×16)
var BABY = ['.....hhhh.....', '....hhhhhh....', '...hssssssh...', '...ssssssss...', '...sesssses...', '...scsmmscs...', '..wwssssssww..', '.wbbwwwwwwbbw.', '.bbbbbbbbbbbb.', '.bbdbbbbbbdbb.', '.bbbdbbbbdbbb.', '.bbbbddddbbbb.', '..bbbbbbbbbb..', '..dbbbbbbbbd..', '...dbbbbbbd...', '....dddddd....'];
var HAIR = ['#3a2a22', '#5a3b26', '#1f1a1c', '#8a5a2e', '#b58a4a'];
function paintBaby(px, fc, seed) {
  var c = mk(14 * px, 16 * px), g = c.getContext('2d'), col = { h: HAIR[(seed >>> 0) % HAIR.length], s: '#f2c9a4', e: '#3a2a22', c: '#f0a59a', m: '#c9736a', b: '#f3ead6', d: fc || '#c9a96a', w: '#ffffff' };
  BABY.forEach(function (row, y) { for (var x = 0; x < row.length; x++) { var ch = row.charAt(x); if (ch === '.') continue; g.fillStyle = col[ch]; g.fillRect(x * px, y * px, px, px); } });
  return c;
}
function babies(root, s) { [].forEach.call(root.querySelectorAll('.yrbaby[data-bb]'), function (el) { if (el.firstChild) return; var pid = +el.dataset.bb, p = LP(s)[pid] || {}, hero = s.chars[s.hero], fc = (DS.FLAG && hero && DS.FLAG[hero.cls]) || ''; el.appendChild(paintBaby(el.classList.contains('x') ? 5 : el.classList.contains('l') ? 4 : 2, fc, pid * 7 + (p.sx === 'f' ? 3 : 0))); }); }
// 사람의 모습 (가계도 ui.js lgNorm · lgSpr 과 같은 길)
function sprOf(s, pid, px) {
  var p = LP(s)[pid], u = ui(); if (!p || !u.sprTag) return '';
  try {
    var live = (p.st || 'live') === 'live', ch = live && p.c && s.chars[p.c] && (s.chars[p.c].pid == null || s.chars[p.c].pid === pid) ? s.chars[p.c] : null, m = p.m ? mercOf(s, p.m) : null;
    if (ch && u.charSpr) return u.charSpr(ch, px);
    if (m && u.mercSpr) return u.mercSpr(m, px);
    var sn = p.snap || (p.st === 'young' && p.ya) || {}, cls = p.cls || sn.cls || '', L = p.L || sn.L || 1, type = p.type || sn.type || '', g = p.g || sn.g || 1, v = sn.v || (p.ya && p.ya.v) || p.v || 0;
    if (cls && DS.CLASSES[cls] && DS.lookName && DS.dressName) return u.sprTag(DS.dressName(DS.lookName(cls, tierOf(L)), { x: p.sx || '', v: v }), '', px);
    var fb = p.d && p.d.fb && s.chars[p.d.fb] ? s.chars[p.d.fb].cls : '';
    return u.goneSpr ? u.goneSpr({ type: type, g: g, v: v, L: L, cls: fb }, px) : '';
  } catch (x) { return ''; }
}
function gradeOfP(s, p) { try { var ch = (p.st || 'live') === 'live' && p.c && s.chars[p.c] ? s.chars[p.c] : null, m = p.m ? mercOf(s, p.m) : null, sn = p.snap || p.ya || {}; return ch && DS.gradeOfCh ? DS.gradeOfCh(s, ch) : DS.gradeNum(m ? m.g : p.g || sn.g || (p.k === 'c' ? DS.CAST_G || 3 : 0)); } catch (x) { return 0; } }
function faceOf(s, pid, sz, dead) {
  var p = LP(s)[pid]; if (!p || !DS.gfr) return '';
  if (p.st === 'young' && (DS.ageOf ? DS.ageOf(s, p) : 0) <= DS.YR.babyAge) return '<span class="yrbaby ' + sz + '" data-bb="' + pid + '"></span>';
  var spr = sprOf(s, pid, sz === 'x' ? 4 : sz === 'l' ? 3 : 2);
  return spr ? DS.gfr(gradeOfP(s, p), spr, { who: 'p' + p.id, cls: sz, lord: p.k === 'c' && !!(p.seat || p.c), dead: dead != null ? !!dead : !(p.st === 'live' || p.st === 'young' || !p.st) }) : '';
}
function chipH(s, x, rel) { return '<span class="yrch">' + faceOf(s, x.pid, 's') + '<b>' + esc(x.name) + '</b>' + (rel ? '<small>' + esc(rel) + '</small>' : '') + '</span>'; }
function sceneHtml(s, d, sc, n) {
  var T = TX(), birth = d.k === 'birth', full = sc.tier === 'full', fc = (DS.FLAG && DS.FLAG[d.cls]) || '', i = 0, st = function () { return ' style="--i:' + (i++) + '"'; };
  var h = '<div class="yrsc ' + d.k + ' t-' + sc.tier + (d.mar ? ' mar' : '') + '"' + (/^#[0-9a-f]{3,8}$/i.test(fc) ? ' style="--fc:' + fc + '"' : '') + '><div class="yrsc-in">';
  h += '<p class="yrsc-ey"' + st() + '>' + esc(n.y + '년' + (T.season[n.se] ? ' ' + T.season[n.se] : '') + ' · ' + (birth ? T.birthEy : T.deathEy)) + '</p>';
  h += '<div class="yrsc-por"' + st() + '>' + (birth ? '<span class="yrbaby x" data-bb="' + d.pid + '"></span>' : faceOf(s, d.pid, full ? 'x' : 'l', true)) + '</div>';
  h += '<h3 class="yrsc-nm"' + st() + '>' + esc(d.name) + '</h3>';
  if (d.tags.length) h += '<p class="yrsc-tags"' + st() + '>' + d.tags.map(function (t) { return '<i>' + esc(t) + '</i>'; }).join('') + '</p>';
  var ln = d.lines.slice(0, full ? 4 : 3);
  if (ln.length) h += '<ul class="yrsc-ln"' + st() + '>' + ln.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>';
  if (!birth && d.lw) h += '<p class="yrsc-lw"' + st() + '>' + esc('「' + d.lw + '」') + '</p>';
  if (d.feel) h += '<p class="yrsc-feel"' + st() + '>' + esc(d.feel) + '</p>';
  if (birth) { if (d.pa.length) h += '<div class="yrsc-left"' + st() + '>' + d.pa.map(function (x) { return chipH(s, x, ''); }).join('') + '</div>'; }
  else if (full) {
    h += '<div class="yrsc-left"' + st() + '><small class="yrsc-ll">' + esc(T.left) + '</small>' + (d.left.length ? d.left.slice(0, 4).map(function (x) { return chipH(s, x, x.w); }).join('') + (d.left.length > 4 ? '<span class="yrch more"><b>+' + (d.left.length - 4) + '</b></span>' : '') : '<span class="yrsc-none">' + esc(T.none) + '</span>') + '</div>';
    if (d.say && d.sayBy) h += '<p class="yrsc-say"' + st() + '><b>' + esc(d.sayBy) + '</b> ' + esc(d.say) + '</p>';
  } else if (d.left.length) h += '<p class="yrsc-lt"' + st() + '>' + esc(T.left + ' · ' + d.left.slice(0, 3).map(function (x) { return x.name; }).join(', ')) + '</p>';
  return h + '</div><p class="yrsc-tap">' + esc(T.tap) + '</p><i class="yrsc-bar"><i></i></i></div>';
}
DS.yrAttach = function (S, o, h) {
  var G = DS.G || {}, C = DS.YR, T = TX(); h = h || {};
  if (!S || !o || !passOf(S) || (G.quiet && !C.demo)) return null;
  var box = o.querySelector('.egp'), clock = o.querySelector('.egclock'), list = o.querySelector('.egpl'), pane = o.querySelector('.egpp'); if (!box || !clock || !list || !pane) return null;
  var A = { tm: null, cur: null, skip: false, note: null, sea: {}, seNow: -1, mournAt: 0, sumAt: 0, dead: false };
  DS.yrOpen(S);
  box.classList.add('yr');
  clock.innerHTML = '<div class="yrh"><span class="yrh-art"></span><span class="yrh-fx"></span><b class="egyear"></b><span class="yrh-se"></span><span class="yrh-cn"></span></div><div class="yrh-fam"></div><div class="yrh-row"><span class="egbar"><i></i></span><span class="yrctl"><button type="button" class="yrb" data-yr="fast" aria-pressed="false">' + esc(T.fast) + '</button><button type="button" class="yrb" data-yr="skip">' + esc(T.skip) + '</button></span></div>';
  var stage = document.createElement('div'); stage.className = 'yrst'; stage.hidden = true; box.appendChild(stage);
  var art = clock.querySelector('.yrh-art'), ctl = clock.querySelector('.yrctl');
  function Yr() { return Y_(S, true) || {}; }
  function ps() { return passOf(S) || {}; }
  function mode() { return DS.cineMode ? DS.cineMode() : 'full'; }
  function staged() { return !A.skip && mode() !== 'off'; }
  function mult() { return (mode() === 'short' ? C.short : 1) * (Yr().fast ? C.fast : 1); }
  function lenK() { var n = DS.egYears ? DS.egYears(S) : 20; return Math.max(0.6, Math.min(1, 30 / Math.max(1, n))); }
  function hold(k) { return Math.max(Math.min(C.hold.min, C.hold[k]), Math.round(C.hold[k] * mult() * (k === 'full' || k === 'mid' ? 1 : lenK()))); }
  function wait(ms, fn, guard) {
    clearTimeout(A.tm); var done = false, go = function () { if (done) return; done = true; clearTimeout(A.tm); A.cur = null; if (A.dead || !o.isConnected) return; fn(); };
    A.cur = { go: go, at: performance.now(), guard: guard || 0 }; A.tm = setTimeout(go, A.skip ? 0 : ms);
  }
  // 머리: 철 그림 · 해 · 맹주 집의 나이 · 수
  function season(se) {
    if (!(se >= 0 && se <= 3)) se = ((calY(S) + (((S.eg || {}).seed || 0) & 3)) % 4 + 4) % 4;
    if (se === A.seNow && art.firstChild) return se;
    var hero = S.chars[S.hero], fc = (DS.FLAG && hero && DS.FLAG[hero.cls]) || '';
    if (!A.sea[se]) { try { A.sea[se] = paintSeason(se, 168, 40, fc); } catch (x) { A.sea[se] = null; } }
    var old = art.firstChild, c = A.sea[se];
    if (c) { var cv = mk(c.width, c.height); cv.getContext('2d').drawImage(c, 0, 0); cv.className = 'yrh-cv'; art.appendChild(cv); while (art.childNodes.length > 2) { art.firstChild.width = 0; art.removeChild(art.firstChild); } if (old && old.isConnected) { old.classList.add('out'); setTimeout(function () { if (old.parentNode === art && art.childNodes.length > 1) { old.width = 0; art.removeChild(old); } }, calmNow() ? 0 : 900); } }
    A.seNow = se; var hd = clock.querySelector('.yrh'); hd.className = 'yrh se' + se;
    clock.querySelector('.yrh-fx').innerHTML = se === 1 || calmNow() ? '' : new Array(7).join('<i></i>');
    clock.querySelector('.yrh-se').textContent = T.season[se] || '';
    return se;
  }
  function head(y, se) {
    var p = ps(), y0 = p.y0 || 0, yb = clock.querySelector('.egyear'), bar = clock.querySelector('.egbar i'), n = DS.yrCount(S), Yy = Y_(S, false);
    if (y == null) y = calY(S);
    season(se != null && se >= 0 ? se : Yy && Yy.se[y] != null ? Yy.se[y] : -1);
    if (yb.textContent !== y + '년') { yb.textContent = y + '년'; yb.classList.remove('tick'); void yb.offsetWidth; yb.classList.add('tick'); }
    if (bar) bar.style.width = Math.max(0, Math.min(100, (y - y0) / Math.max(1, DS.egYears ? DS.egYears(S) : 20) * 100)) + '%';
    clock.querySelector('.yrh-cn').innerHTML = '<span class="yrcn b"><i class="yrcn-i" data-ic="cradle"></i>' + esc(T.cBorn) + ' <b>' + n.born + '</b></span><span class="yrcn d"><i class="yrcn-i" data-ic="memorial"></i>' + esc(T.cDead) + ' <b>' + n.dead + '</b></span>';
    [].forEach.call(clock.querySelectorAll('.yrcn-i'), function (el) { try { var ic = DS.iconCanvas && DS.iconCanvas('misc', el.dataset.ic); if (ic) { var c2 = mk(ic.width, ic.height); c2.getContext('2d').drawImage(ic, 0, 0); el.appendChild(c2); } } catch (x) {} });
    var fam = DS.yrFam(S), F = T.fam || {}, more = Math.max(0, fam.length - 6);
    clock.querySelector('.yrh-fam').innerHTML = fam.slice(0, 6).map(function (x) {
      if (x.k === 'vac') return '<span class="yrf vac">' + esc(F.vac) + '</span>';
      return '<span class="yrf ' + x.k + (x.young ? ' young' : '') + '">' + (x.k === 'lord' ? '<small>' + esc(F.lord) + '</small>' : x.k === 'sp' ? '<small>' + esc(F.sp) + '</small>' : '') + '<b>' + esc(x.name) + '</b>' + (x.age != null ? '<i>' + esc(fill(T.ageNow, { n: x.age })) + '</i>' : '') + '</span>';
    }).join('') + (more ? '<span class="yrf more">+' + more + '</span>' : '');
    var fb = ctl.querySelector('[data-yr="fast"]'); if (fb) { var on = !!Yr().fast; fb.setAttribute('aria-pressed', on ? 'true' : 'false'); fb.classList.toggle('on', on); }
    ctl.hidden = p.f !== 'years';
  }
  // 줄: 사건의 줄(초상이 붙는다) · 썰의 줄. 한 해에 조용히 잠든 이가 셋 넘으면 한 줄로 묶는다
  function isDie(l) { return l && (l.k === 'die' || l.k === 'dieKin' || l.k === 'dieTwice') && l.p; }
  function lineH(l, anim) {
    var por = '', dead = isDie(l);
    if (Array.isArray(l.pp)) por = l.pp.slice(0, 4).map(function (p) { return faceOf(S, p, 's', false); }).join(''); else if (l.p) por = faceOf(S, l.p, 's', !!dead);      // 그때의 모습: 잠든 줄만 빛을 잃는다
    return '<div class="egy' + (por ? ' yrr' : '') + (l.k ? ' k-' + esc(l.k) : '') + (anim ? ' in' : '') + '"><b>' + esc(l.y + '년') + '</b><span>' + (por ? '<em class="yrr-p">' + por + '</em>' : '') + '<span class="yrr-t">' + (Array.isArray(l.t) ? l.t : []).map(esc).join('<br>') + '</span></span></div>';
  }
  function groupH(ls, anim) {
    var names = ls.map(function (l) { return nm(S, l.p); }).filter(function (n) { return n && n !== '누군가'; });
    return '<div class="egy yrr yrg k-die' + (anim ? ' in' : '') + '"><b>' + esc(ls[0].y + '년') + '</b><span><em class="yrr-p">' + ls.slice(0, 6).map(function (l) { return faceOf(S, l.p, 's', true); }).join('') + '</em><span class="yrr-t"><b class="yrg-h">' + esc(fill(T.group.die, { n: ls.length })) + '</b><br>' + esc(names.join(', ')) + '</span></span></div>';
  }
  function taleH(t, anim) { return '<div class="egy yrt m-' + esc(String(t.m || 'w').charAt(0)) + (anim ? ' in' : '') + '"><b><i>' + esc(T.tale) + '</i></b><span>' + esc(t.t) + '</span></div>'; }
  function rowsH(ls, anim, quiet) {      // quiet(pid) → 장면 없이 지나간 이인가 (묶을 수 있는 줄)
    var out = [], i = 0, j;
    while (i < ls.length) {
      if (isDie(ls[i]) && quiet(ls[i])) { j = i; while (j < ls.length && isDie(ls[j]) && ls[j].y === ls[i].y && quiet(ls[j])) j++; if (j - i >= 3) { out.push(groupH(ls.slice(i, j), anim)); i = j; continue; } }
      out.push(lineH(ls[i], anim)); i++;
    }
    return out;
  }
  function put(htmls) { htmls.forEach(function (x, i) { list.insertAdjacentHTML('beforeend', x); var el = list.lastElementChild; if (el && i) el.style.animationDelay = Math.min(0.9, i * 0.16) + 's'; }); var u = ui(); if (u.hydrate) u.hydrate(list); babies(list, S); if (h.scroll) h.scroll(); }
  function rowQuiet(l) { var p = LP(S)[l.p]; return !!p && roleOf(S, p, null).tier === 'row'; }
  function redraw() {
    var L = ps().L || [], Tt = (Y_(S, false) || {}).T || [], out = [], ti = 0, i = 0, j;
    while (i < L.length) {
      j = i; while (j < L.length && L[j].y === L[i].y) j++;
      while (ti < Tt.length && Tt[ti].y < L[i].y) out.push(taleH(Tt[ti++]));
      out = out.concat(rowsH(L.slice(i, j), false, rowQuiet));
      while (ti < Tt.length && Tt[ti].y === L[i].y) out.push(taleH(Tt[ti++]));
      i = j;
    }
    while (ti < Tt.length) out.push(taleH(Tt[ti++]));
    list.innerHTML = out.join(''); var u = ui(); if (u.hydrate) u.hydrate(list); babies(list, S); head();
  }
  // 장면: 줄 칸 위에 뜬다 (칸이 낮으면 창 전체를 덮는다). 누르면 넘어간다
  function fit() { var lh = list.offsetHeight, cover = lh < 300, hh = cover ? box.clientHeight : lh; stage.style.top = (cover ? 0 : list.offsetTop) + 'px'; stage.style.height = hh + 'px'; stage.classList.toggle('cover', cover); stage.classList.toggle('tight', hh < 430); return hh; }
  function onSize() { if (!stage.hidden) fit(); }
  window.addEventListener('resize', onSize);
  function clearStage() { [].forEach.call(stage.querySelectorAll('canvas'), function (c) { c.width = 0; c.height = 0; }); stage.innerHTML = ''; stage.hidden = true; stage.className = 'yrst'; }
  function play(sc, n, next) {
    if (!staged()) { next(); return; }
    var d = null; try { d = sc.k === 'birth' ? DS.yrBirth(S, sc.pid, n.se) : DS.yrLife(S, sc.pid, sc.ev); } catch (x) { d = null; }
    if (!d) { next(); return; }
    clearStage();
    stage.className = 'yrst on' + (calmNow() ? ' calm' : ''); stage.hidden = false; var hh = fit();
    stage.innerHTML = sceneHtml(S, d, sc, n);
    var u = ui(); if (u.hydrate) u.hydrate(stage); babies(stage, S);
    try { var bk = DS.sceneBack ? DS.sceneBack(sc.k === 'birth' ? 'birth' : 'death', Math.max(120, Math.round(stage.clientWidth || 340)), Math.max(120, Math.round(hh))) : null; if (bk) { bk.className = 'yrsc-bk'; stage.firstElementChild.insertBefore(bk, stage.firstElementChild.firstChild); } } catch (x) {}
    var full = sc.tier === 'full', ms = hold(full ? 'full' : 'mid') + Math.round(Math.min(1200, (String(d.feel || '').length + String(d.lw || '').length) * C.hold.ch) * mult());
    var bar = stage.querySelector('.yrsc-bar > i'); if (bar) bar.style.animationDuration = ms + 'ms';
    if (sc.k === 'birth') snd('birth'); else if (performance.now() - A.mournAt > 2600 && (full || !Yr().fast)) { A.mournAt = performance.now(); snd('mourn'); }
    if (h.trace) h.trace('yr', sc.k + ':' + sc.tier);
    wait(ms, function () { clearStage(); next(); }, C.guard);
  }
  function note(r) { A.note = null; if (!r) return null; try { A.note = DS.yrNote(S, r); } catch (x) { A.note = null; } return A.note; }
  function year(r, cb) {
    var n = A.note; A.note = null;
    var lines = r.lines || [], tales = (n && n.tales) || [];
    head(n ? n.y : r.cy, n ? n.se : -1);
    if (!n || !staged()) {
      put(rowsH(lines, !A.skip, rowQuiet).concat(tales.map(function (t) { return taleH(t, !A.skip); })));
      cb(A.skip ? 16 : hold('plain') + tales.length * hold('tale2')); return;
    }
    var big = {}, q = [], batch = [], used = {};
    n.scenes.forEach(function (x) { if (x.tier !== 'row') big[x.pid] = x; });
    var flush = function () { if (!batch.length) return; var b = batch; batch = []; q.push(function (next) { put(rowsH(b, true, function (l) { return !big[l.p]; })); wait(hold('row') * Math.min(3, b.length), next, 0); }); };
    lines.forEach(function (l) {
      var sc = l.p && (isDie(l) || l.k === 'birth') ? big[l.p] : null;
      if (!sc || used[l.p]) { batch.push(l); return; }
      used[l.p] = 1; flush();
      q.push(function (next) { play(sc, n, function () { put([lineH(l, true)]); next(); }); });
    });
    flush();
    n.scenes.forEach(function (x) { if (x.tier !== 'row' && !used[x.pid]) { used[x.pid] = 1; q.push(function (next) { play(x, n, next); }); } });      // 줄 없는 장면 (맹주: 멈춤 면이 그 뒤를 잇는다)
    tales.forEach(function (t, i) { q.push(function (next) { put([taleH(t, true)]); wait(hold(i ? 'tale2' : 'tale') + Math.round(String(t.t).length * C.hold.ch * mult() * lenK()), next, 0); }); });
    var run = function () { if (A.dead || !o.isConnected) return; var f = q.shift(); if (!f) { head(); cb(A.skip ? 16 : hold('min')); return; } f(run); };
    run();
  }
  function tap() { if (!A.cur) return false; if (performance.now() - A.cur.at < A.cur.guard) return true; if (h.trace) h.trace('yr', 'tap'); A.cur.go(); return true; }
  // 끝의 돌아보기 (해가 다 흐른 뒤 한 번)
  function sumDue() { ctl.hidden = true; var p = passOf(S), Yy = Y_(S, false); return !!p && p.f !== 'years' && !!Yy && !Yy.sum; }
  function summary(go) {
    var m = DS.yrSummary(S), Ts = T.sum, N = DS.egNumN || String; if (!m) { Yr().sum = 1; go(); return; }
    var stat = function (k, n, c) { return '<span class="yrs-st ' + c + '"><b class="num">' + n + '</b><small>' + esc(k) + '</small></span>'; };
    var pc = function (x, dead) { return '<span class="yrch">' + faceOf(S, x.pid, 's', dead ? true : null) + '<b>' + esc(x.name) + '</b>' + (x.age != null ? '<small>' + esc(dead ? fill(T.age, { n: x.age }) : fill(T.ageNow, { n: x.age })) + '</small>' : '') + '</span>'; };
    var hh = '<div class="egface yrsum"><p class="egyl">' + esc(fill(Ts.ey, m)) + '</p><h5 class="yrs-t">' + esc(fill(Ts.title, m)) + '</h5>';
    hh += '<div class="yrs-stats">' + stat(Ts.born, m.born.length, 'b') + stat(Ts.grown, m.grown.length, 'g') + stat(Ts.dead, m.nDead, 'd') + '</div>';
    if (!m.born.length && !m.nDead && !m.grown.length) hh += '<p class="dim">' + esc(Ts.quiet) + '</p>';
    if (m.born.length) hh += '<h6>' + esc(Ts.born) + '</h6><div class="yrs-ch">' + m.born.slice(0, 8).map(function (x) { return pc(x, !x.alive); }).join('') + '</div>';
    if (m.grown.length) hh += '<h6>' + esc(Ts.grown) + '</h6><div class="yrs-ch">' + m.grown.slice(0, 8).map(function (x) { return pc(x, !x.alive); }).join('') + '</div>';
    if (m.dead.length) {
      var imp = m.dead.filter(function (x) { return x.tier !== 'row'; }), rest = m.dead.filter(function (x) { return x.tier === 'row'; }), show = imp.slice(0, 8), restN = Math.max(0, m.nDead - show.length);
      hh += '<h6>' + esc(Ts.dead) + '</h6>';
      if (show.length) hh += '<div class="yrs-ch">' + show.map(function (x) { return '<span class="yrch">' + faceOf(S, x.pid, 's', true) + '<b>' + esc(x.name) + '</b><small>' + esc([x.role, x.age != null ? fill(T.age, { n: x.age }) : ''].filter(Boolean).join(' · ')) + '</small></span>'; }).join('') + '</div>';
      if (rest.length) hh += '<div class="yrs-row">' + rest.slice(0, 12).map(function (x) { return faceOf(S, x.pid, 's', true); }).join('') + '</div>';
      if (restN > 0) hh += '<p class="dim">' + esc(show.length ? fill(Ts.more, { n: restN }) : rest.slice(0, 12).map(function (x) { return x.name; }).join(', ') + (m.nDead > 12 ? ' ' + fill(Ts.more, { n: m.nDead - 12 }) : '')) + '</p>';
    }
    hh += '<h6>' + esc(Ts.house) + '</h6><div class="yrs-hs">' + m.houses.map(function (x) { return '<span class="yrs-h' + (x.vac ? ' vac' : '') + (x.lord ? ' lord' : '') + '"' + (/^#[0-9a-f]{3,8}$/i.test(x.fc) ? ' style="--fc:' + x.fc + '"' : '') + '><i class="yrs-fl"></i><b>' + esc(x.name) + '</b><small>' + esc(x.vac ? Ts.vac : x.head + (x.age != null ? ' · ' + fill(T.ageNow, { n: x.age }) : '')) + '</small></span>'; }).join('') + '</div>';
    if (m.tales.length) hh += '<h6>' + esc(Ts.tales) + '</h6><div class="yrs-tl">' + m.tales.map(function (t) { return '<p class="yrs-tale m-' + esc(String(t.m || 'w').charAt(0)) + '"><b>' + esc(t.y + '년') + '</b>' + esc(t.t) + '</p>'; }).join('') + '</div>';
    hh += '<button type="button" class="btn gold wide" data-yr="sum">' + esc(Ts.go) + '</button></div>';
    pane.innerHTML = hh; var u = ui(); if (u.hydrate) u.hydrate(pane); babies(pane, S); pane.scrollTop = 0; A.sumAt = performance.now(); A.sumGo = go;
    if (h.trace) h.trace('face', 'yrsum');
  }
  function btn(b) {
    var k = b.dataset.yr, u = ui();
    if (k === 'fast') { var Yy = Yr(); Yy.fast = Yy.fast ? 0 : 1; if (u.A) u.A('tap'); b.setAttribute('aria-pressed', Yy.fast ? 'true' : 'false'); b.classList.toggle('on', !!Yy.fast); if (h.persist) h.persist(); if (h.trace) h.trace('yr', 'fast' + Yy.fast); return; }
    if (k === 'skip') { if (u.A) u.A('tap'); A.skip = true; b.classList.add('on'); if (h.trace) h.trace('yr', 'skip'); if (A.cur) A.cur.go(); else if (h.kick) h.kick(); return; }
    if (k === 'sum') { if (performance.now() - A.sumAt < 600) return; if (u.A) u.A('tap'); Yr().sum = 1; if (h.persist) h.persist(); var go = A.sumGo; A.sumGo = null; [].forEach.call(pane.querySelectorAll('canvas'), function (c) { c.width = 0; }); pane.innerHTML = ''; if (go) go(); }
  }
  function free() { A.dead = true; window.removeEventListener('resize', onSize); clearTimeout(A.tm); A.cur = null; try { clearStage(); } catch (x) {} for (var k in A.sea) if (A.sea[k]) { A.sea[k].width = 0; A.sea[k] = null; } [].forEach.call(box.querySelectorAll('.yrh canvas, .yrbaby canvas'), function (c) { c.width = 0; }); }
  head();
  return { note: note, year: year, lines: function (ls) { put(rowsH(ls || [], true, rowQuiet)); head(); }, redraw: redraw, tap: tap, sumDue: sumDue, summary: summary, btn: btn, free: free, head: head, busy: function () { return !!A.cur; }, skipping: function () { return A.skip; } };
};
})();
