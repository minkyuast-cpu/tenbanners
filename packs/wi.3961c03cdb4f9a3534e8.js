







var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var LIST = DS.WI_LIST || [], W = DS.WI || {};
DS.WI_P = { only: true, raw: 0.8, rate: 5, pity: 100, hi: 70, hiK: 1.15 };      // 5.29.0 only: 영웅관에는 위인만 온다 (주인 결정). rate · pity 는 only 가 꺼졌을 때의 옛 규칙 (봇 비교용)      // rate: %, pity: 이 수째에는 반드시, hi: 이 레벨을 넘으면 세기 × hiK (전설 필살기가 윗길로 바뀌는 때와 같다)
function own(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
function okId(id) { return typeof id === 'string' && own(W, id); }
DS.wiOk = okId;


function mkU(w, aw) {
  var s = w.sk || {}, A = aw ? (s.aw || {}) : null, U = {}, k;
  for (k in s) if (k !== 'aw') U[k] = s[k];
  if (A) for (k in A) U[k] = A[k];
  U.eff = JSON.parse(JSON.stringify(U.eff || []));
  if (U.wx) U.wx = JSON.parse(JSON.stringify(U.wx));
  U.tick = 40; U.mp = 0; U.ult = true; U.wi = w.id; if (aw) U.wa = 1;
  delete U.cls; delete U.pk;
  U.desc = String(U.desc || '') + (w.con && w.con.d ? ' 약점: ' + w.con.d + '.' : '');
  if (!U.fl) U.fl = w.q || '';
  return U;
}
LIST.forEach(function (w) {
  var a = mkU(w, false), b = mkU(w, true), ka = 'w_' + w.id, kb = ka + '_x';
  DS.ULTS[ka] = a; DS.SKILLS[ka] = a; DS.ULTS[kb] = b; DS.SKILLS[kb] = b;
});
DS.wiUlt = function (id, aw) { return okId(id) ? 'w_' + id + (aw ? '_x' : '') : null; };



function seedOf(s) { var x = Math.floor(+(s.eg && s.eg.seed)) || 0; if (!(x > 0)) { var t = String(s.name || '') + '|' + (s.hero || 0); for (var i = 0; i < t.length; i++) x = (x * 31 + t.charCodeAt(i)) | 0; x = Math.abs(x); } return 1 + (x % 99999989); }
function rec(s) {
  var R = s.wi;
  if (!R || typeof R !== 'object' || Array.isArray(R)) R = s.wi = { v2: 1 };      // v2: 5.29.0 의 규칙을 아는 기록 (옛 위인 표시 wo 를 한 번 매겼다)
  if (!(R.p >= 0 && R.p < pityMax())) R.p = Math.max(0, Math.min(pityMax() - 1, Math.floor(+R.p) || 0));
  if (!(R.t >= 0)) R.t = 0;
  if (!(R.s > 0)) R.s = seedOf(s);
  if (!R.o || typeof R.o !== 'object' || Array.isArray(R.o)) R.o = {};
  if (!Array.isArray(R.h)) R.h = [];
  return R;
}
DS.wiRec = rec;



DS.WI_WISH = { max: 3, p: 10, pity: 30, p0: 50 };      // 5.29.0: 모두 위인이므로 찜한 위인은 한 번에 p%, pity 번 안에는 반드시 (save.wi.p = 찜한 위인이 오지 않은 수). p0 = 옛 규칙의 몫
DS.wiWishP = function () { return DS.WI_P.only ? DS.WI_WISH.p : DS.WI_WISH.p0; };
function pityMax() { return DS.WI_P.only ? DS.WI_WISH.pity : DS.WI_P.pity; }
function wishFix(R) {
  if (R.w == null) return [];
  var a = Array.isArray(R.w) ? R.w.filter(function (id, i, L) { return okId(id) && L.indexOf(id) === i; }).slice(0, DS.WI_WISH.max) : [];
  if (a.length) R.w = a; else delete R.w;
  return a;
}
DS.wiWishes = function (s) { var R = s && s.wi && typeof s.wi === 'object' && !Array.isArray(s.wi) ? s.wi : null; return R ? wishFix(R).slice() : []; };
DS.wiWishOn = function (s, id) { return DS.wiWishes(s).indexOf(id) >= 0; };
DS.wiWishWhy = function (s, id) {
  if (!s || !okId(id)) return '찜할 수 없는 위인이다';
  var L = findLive(s, id);
  return L && L.who.wa && !youngRoom(s, L) ? '이미 각성했고 더 젊어질 수 없다' : '';      // 5.35.0: 각성한 위인도 찜할 수 있다 (또 오면 젊어진다). 더 젊어질 수 없을 때만 막는다 (와도 모집권 한 장뿐이라서)
};
DS.wiWishToggle = function (s, id) {
  if (!s) return { on: false, n: 0, why: '찜할 수 없다' };
  var R = rec(s), a = wishFix(R), i = a.indexOf(id);
  if (i >= 0) { a.splice(i, 1); if (a.length) R.w = a; else delete R.w; return { on: false, n: a.length }; }
  var why = DS.wiWishWhy(s, id); if (why) return { on: false, n: a.length, why: why };
  if (a.length >= DS.WI_WISH.max) return { on: false, n: a.length, full: true, why: '찜은 ' + DS.WI_WISH.max + '명까지다. 한 명을 풀고 다시 고르자' };
  a.push(id); R.w = a; return { on: true, n: a.length };
};

DS.wiWishReplace = function (s, old, id) {
  var ids = DS.wiWishes(s), i = ids.indexOf(old);
  if (i < 0 || ids.length !== DS.WI_WISH.max || ids.indexOf(id) >= 0 || DS.wiWishWhy(s, id)) return false;
  ids[i] = id;
  s.wi.w = ids;
  return true;
};
function unwish(R, id) { var a = wishFix(R), i = a.indexOf(id); if (i < 0) return false; a.splice(i, 1); if (a.length) R.w = a; else delete R.w; return true; }
function oRec(R, id) { var o = R.o[id]; if (!o || typeof o !== 'object') o = R.o[id] = { n: 0 }; return o; }

DS.wiOf = function (who) { return who && typeof who === 'object' && okId(who.wi) ? who.wi : ''; };
DS.wiAw = function (who) { return !!(DS.wiOf(who) && who.wa); };
DS.wiData = function (who) { var id = DS.wiOf(who); return id ? W[id] : null; };

function findLive(s, id) {
  var ms = Array.isArray(s.mercs) ? s.mercs : [], i, h = s.chars && s.chars[s.hero];
  if (h && h.ps && h.ps.wi === id) return { ps: h.ps, who: h.ps, ch: h, lord: 1 };
  for (i = 0; i < ms.length; i++) { var m = ms[i]; if (m && m.wi === id) return { m: m, who: m, ch: m.o && s.chars[m.o] ? s.chars[m.o] : null }; }
  return null;
}
DS.wiLive = findLive;

function syncP(s, m) {
  var P = s && s.lin && s.lin.P, p = m && m.pid && P ? P[m.pid] : null;
  if (!p || typeof p !== 'object') return;
  if (m.wi) { p.wi = m.wi; if (m.wa) p.wa = 1; else delete p.wa; if (m.wo) p.wo = 1; else delete p.wo; }
}
DS.wiSyncP = syncP;
function hist(R, id, k, s) { R.h.push({ id: id, k: k, tm: Math.round(+s.time || 0) }); if (R.h.length > 30) R.h.splice(0, R.h.length - 30); }


function become(s, m, w) {
  m.g = 5; m.wi = w.id; delete m.wa; m.n = w.n; m.ttl = w.n; m.nk = w.t; m.ul = 'w_' + w.id; m.v = 0;
  m.sx = w.look && w.look.sx === 'f' ? 'f' : 'm'; m.nfd = 1; delete m.nf;
  var P = s.lin && s.lin.P, p = m.pid && P ? P[m.pid] : null;
  if (p && typeof p === 'object') { p.n = w.n; p.ttl = w.n; p.g = 5; p.sx = m.sx; }
  syncP(s, m);
}
function awaken(s, L, w) {
  var x = L.who; x.wa = 1; x.ul = 'w_' + w.id + '_x'; x.nk = w.at;
  if (L.m) syncP(s, L.m);
  else if (L.ch && L.ch.pid && s.lin && s.lin.P && s.lin.P[L.ch.pid]) s.lin.P[L.ch.pid].wa = 1;
}



DS.wiStartPool = function (cls) { return LIST.filter(function (w) { return w.cls === cls; }); };
DS.wiStart = function (s, cls, rnd, id) {
  var h = s && s.chars && s.chars[s.hero], ps = h && h.ps; if (!ps || typeof ps !== 'object') return '';
  var pl = DS.wiStartPool(h.cls); if (!pl.length) return '';
  if (!okId(id) && okId(DS.wiStartForce)) id = DS.wiStartForce;      // 시험용
  var w = okId(id) && W[id].cls === h.cls ? W[id] : pl[Math.min(pl.length - 1, Math.floor((rnd || Math.random)() * pl.length))];
  ps.g = 5; ps.wi = w.id; delete ps.wa; delete ps.wo; ps.nk = w.t; ps.ul = 'w_' + w.id; ps.v = 0;
  h.sx = w.look && w.look.sx === 'f' ? 'f' : 'm'; h.name = w.n; s.name = w.n;
  var P = s.lin && s.lin.P, p = P && h.pid ? P[h.pid] : null;
  if (p && typeof p === 'object') { p.n = w.n; p.sx = h.sx; p.wi = w.id; delete p.wa; delete p.wo; }
  var R = rec(s), o = oRec(R, w.id); o.n = (o.n || 0) + 1; o.live = 1; hist(R, w.id, 'new', s);
  return w.id;
};

function roll(R) { return DS.hash2 ? DS.hash2(R.t, R.s % 100000, 217) : Math.random(); }

function pool(s) {
  var room = DS.heroRoom ? DS.heroRoom(s) : [], shut = DS.closedCls ? DS.closedCls(s) : [], out = [];
  LIST.forEach(function (w) {
    var L = findLive(s, w.id);
    if (L) { out.push({ w: w, L: L }); return; }
    var ch = room.filter(function (c) { return c.cls === w.cls; }), vac = ch.filter(function (c) { return DS.vacant && DS.vacant(s, c); });
    if (vac.length || ch.length) out.push({ w: w, ch: vac[0] || ch[0] });
    else if (shut.indexOf(w.cls) >= 0) out.push({ w: w, cls: w.cls });
  });
  return out;
}
DS.wiPool = pool;
function pickOf(s, R, list, force, sure) {
  if (typeof force === 'string') { for (var i = 0; i < list.length; i++) if (list[i].w.id === force) return list[i]; return null; }
  if (!list.length) return null;
  var wish = wishFix(R);
  if (wish.length) {      // 5.27.0 찜하기: 절반은 찜한 위인 가운데서 (다른 굴림의 차례는 건드리지 않는다)
    var cand = list.filter(function (x) { return wish.indexOf(x.w.id) >= 0 && !(x.L && x.L.who.wa && !youngRoom(s, x.L)); });      // 5.35.0: 각성한 위인도 젊어질 수 있으면 찜의 후보다
    if (cand.length && (sure || (DS.hash2 ? DS.hash2(R.t, R.s % 100000, 443) : Math.random()) < DS.wiWishP() / 100)) return cand[Math.floor((DS.hash2 ? DS.hash2(R.t, R.s % 100000, 557) : Math.random()) * cand.length) % cand.length];
  }
  var h = DS.hash2 ? DS.hash2(R.t, R.s % 100000, 331) : Math.random();
  return list[Math.floor(h * list.length) % list.length];
}



DS.WI_YOUNG = { years: 10, min: 16 };

function youngRoom(save, L) {
  if (!DS.ageOf || !DS.AGE || !L) return 0;
  var e = L.lord ? L.ch : L.who; if (!e || e.by == null || !isFinite(+e.by)) return 0;
  var a = DS.ageOf(save, e); if (a == null) return 0;
  return Math.max(0, Math.min(DS.WI_YOUNG.years, a - DS.WI_YOUNG.min));
}
DS.wiYoungRoom = function (s, id) { var L = s && okId(id) ? findLive(s, id) : null; return L && L.who.wa ? youngRoom(s, L) : 0; };      // 그 위인이 각성해 함께 있고 또 오면 젊어질 해 (찜 안내가 읽는다)
DS.wiAgeOf = function (s, id) { var L = s && okId(id) ? findLive(s, id) : null, e = L ? (L.lord ? L.ch : L.who) : null; return e && DS.ageOf ? DS.ageOf(s, e) : null; };
function younger(save, L) {
  if (!DS.ageOf || !DS.AGE || !L) return 0;
  var e = L.lord ? L.ch : L.who; if (!e || e.by == null || !isFinite(+e.by)) return 0;
  var a = DS.ageOf(save, e); if (a == null) return 0;
  var n = Math.min(DS.WI_YOUNG.years, a - DS.WI_YOUNG.min); if (!(n > 0)) return 0;
  e.by = +e.by + n * DS.AGE.year;
  if (DS.ageStage(save, e) !== 'elder') { delete e.eld; delete e.eldW; }      // 노년에서 벗어나면 노년의 표시를 걷는다 (다시 늙으면 다시 알린다)
  else if (e.eldW && DS.ageWarnAt) e.eldW = DS.ageWarnAt(e.ls - (a - n)) || DS.AGE.elder;
  var P = save.lin && save.lin.P, p = P && e.pid ? P[e.pid] : null;
  if (p && typeof p === 'object' && p.by != null && isFinite(+p.by)) p.by = e.by;
  return n;
}
DS.wiYounger = younger;
var rh0 = DS.recruitHero;
DS.recruitHero = function (save, rnd, opt) {
  opt = opt || {};
  if (!save || !LIST.length || opt.ch || opt.cls || opt.wi === false || DS.WI_OFF) return rh0.apply(this, arguments);
  var R = rec(save), force = opt.wi || DS.wiForce || null;
  if (typeof force === 'string' && !okId(force)) force = null;
  var only = !!DS.WI_P.only, sure = false;
  R.t++;
  if (only) { if (wishFix(R).length) { R.p++; sure = R.p >= DS.WI_WISH.pity; } else R.p = 0; }      // 5.29.0: 천장은 찜한 위인의 것
  else R.p++;
  var hit = !!force || only || R.p >= DS.WI_P.pity || roll(R) < DS.WI_P.rate / 100;
  var oc = {}, kc; for (kc in opt) oc[kc] = opt[kc];
  if (!hit) { oc.cut5 = DS.WI_P.rate; return rh0.call(this, save, rnd, oc); }      // 2.21.0: 위인 몫(5%)은 전설 몫(20%)에서 나온다 — 위인이 아닌 전설은 15%
  var pk = pickOf(save, R, pool(save), force, sure);
  if (!pk) { R.p = Math.min(R.p, pityMax() - 1); return rh0.call(this, save, rnd, oc); }      // 자리가 없으면 다음에 (천장은 그대로 남는다)
  var w = pk.w, o = oRec(R, w.id), r, wished = unwish(R, w.id);
  if (!only || wished) R.p = 0; else R.p = Math.min(R.p, DS.WI_WISH.pity - 1);
  if (pk.L) {      // 겹침: 각성, 그다음은 모집권 한 장
    var L = pk.L, k = L.who.wa ? 'dup' : 'up', gain = k === 'up' && !L.who.wo && DS.wiAwGain ? DS.wiAwGain() : 0;      // 5.29.0: 각성하며 오르는 능력 (%)
    var young = 0;
    if (k === 'up') { awaken(save, L, w); o.a = 1; }
    else { young = younger(save, L); if (!young) save.tickets = (save.tickets || 0) + 1; }      // 5.33.0: 각성한 위인이 또 오면 젊어진다 (못 젊어지면 모집권)
    o.n = (o.n || 0) + 1; hist(R, w.id, k, save);
    var ch = L.ch || (save.chars && save.chars[save.hero]) || null;
    var back = { m: L.who, ch: ch, role: 'wi', g: 5, wi: { id: w.id, k: k, lord: L.lord ? 1 : 0 } };
    if (wished) back.wi.wish = 1;
    if (gain) back.wi.gain = gain;
    if (young) { back.wi.young = young; back.wi.age = DS.ageOf(save, L.lord ? L.ch : L.who); }
    return back;
  }
  var o2 = {}, kk; for (kk in opt) o2[kk] = opt[kk];
  o2.minG = 5; o2.wi = false; if (pk.ch) o2.ch = pk.ch; else o2.cls = pk.cls;
  var beforeNews = save.sortieNews || [];
  r = rh0.call(this, save, rnd, o2);
  if (!r || !r.m) { if (wished) { var wl = wishFix(R); if (wl.indexOf(w.id) < 0 && wl.length < DS.WI_WISH.max) { wl.push(w.id); R.w = wl; } } return r; }      // 오지 못했으면 찜은 그대로
  var again = (o.n || 0) > 0;
  become(save, r.m, w);

  if (r.ch && (r.role === 'open' || r.role === 'bear')) {
    (save.sortieNews || []).forEach(function (n) {
      if (n.h === r.ch.id && beforeNews.indexOf(n) < 0) n.in = w.n;
    });
    (save.sortie || []).forEach(function (e) { if (e.h === r.ch.id && e.m === r.m.id) e.n = w.n; });
  }
  if (DS.mercTidy) DS.mercTidy(save);
  o.n = (o.n || 0) + 1; o.live = 1; hist(R, w.id, again ? 'again' : 'new', save);
  r.g = 5; r.wi = { id: w.id, k: again ? 'again' : 'new' }; if (wished) r.wi.wish = 1;
  return r;
};
DS.wiPityLeft = function (s) { var R = s && s.wi && typeof s.wi === 'object' ? s.wi : null, p = R && R.p >= 0 ? Math.floor(R.p) : 0; return Math.max(1, pityMax() - p); };      // only: 찜한 위인까지 남은 수


DS.wiTitle = function (who) { var w = DS.wiData(who); return w ? (who.wa ? w.at : w.t) : ''; };


var fr0 = DS.fallenRecord;
if (fr0) DS.fallenRecord = function (m, at) {
  var f = fr0.apply(this, arguments), w = DS.wiData(m);
  if (f && w) { f.wi = w.id; if (m.wa) f.wa = 1; if (!f.lw) f.lw = String(w.lw).slice(0, 24); }
  return f;
};
var md0 = DS.linMercDied;
if (md0) DS.linMercDied = function (s, m, at, why) {
  var w = DS.wiData(m), r = md0.apply(this, arguments);
  if (w && s) {
    try {
      var P = s.lin && s.lin.P, p = m.pid && P ? P[m.pid] : null;
      if (p) { p.wi = w.id; if (m.wa) p.wa = 1; if (!p.lw) p.lw = String(w.lw).slice(0, 24); }
      var o = oRec(rec(s), w.id); delete o.live; o.d = (o.d || 0) + 1; o.at = String(at || '').slice(0, 16);
    } catch (x) { if (DS.DEBUG) throw x; }
  }
  return r;
};

DS.wiLW = function (u, rec0) {
  var w = rec0 && DS.wiData(rec0); if (w) return w.lw;
  var s = DS.G && DS.G.save; if (!s || !u) return '';
  if (u.role === 'cmd' && u.ch === s.hero) { var h = s.chars[s.hero]; w = h && DS.wiData(h.ps); return w ? w.lw : ''; }
  if (u.bear) { var ms = s.mercs || []; for (var i = 0; i < ms.length; i++) if (ms[i].id === u.bear) { w = DS.wiData(ms[i]); return w ? w.lw : ''; } }
  return '';
};

var fh0 = DS.funeralHold;
if (fh0) DS.funeralHold = function (s, who, o) {
  var r = fh0.apply(this, arguments);
  if (r && typeof r === 'object' && s && who) {
    try {
      var P = (s.lin && s.lin.P) || {}, id = '';
      if (who.pid && P[who.pid]) id = DS.wiOf(P[who.pid]);
      else if (who.f && typeof who.f === 'object') id = DS.wiOf(who.f) || (who.f.pid && P[who.f.pid] ? DS.wiOf(P[who.f.pid]) : '');
      else if (who.mid) (s.fallen || []).forEach(function (f) { if (f && f.id === who.mid && f.wi) id = DS.wiOf(f); });
      if (id) { r.ep = String(W[id].ep).slice(0, 40); r.wi = id; }
    } catch (x) { if (DS.DEBUG) throw x; }
  }
  return r;
};

var ls0 = DS.linSucceed;
if (ls0) DS.linSucceed = function (s, chId, pick, opt) {
  var wm = [];
  try { (s && Array.isArray(s.mercs) ? s.mercs : []).forEach(function (m) { if (m && m.wi) { syncP(s, m); wm.push(m); } }); } catch (x) {}
  var r = ls0.apply(this, arguments);
  try {      // 2.24.0: 가계도 줄이 없던 위인은 이을 때 새 줄을 받는다 (m.pid) — 그 줄에도 위인 칸을 적어야 맹주가 되어도 모습 · 빛깔이 남는다
    wm.forEach(function (m) { syncP(s, m); });
    var h = s.chars[s.hero], p = h && h.pid && s.lin && s.lin.P ? s.lin.P[h.pid] : null;
    if (h && h.ps && p && okId(p.wi) && p.st === 'live') { h.ps.wi = p.wi; if (p.wa) h.ps.wa = 1; if (p.wo) h.ps.wo = 1; h.ps.ul = 'w_' + p.wi + (p.wa ? '_x' : ''); if (!h.ps.nk) h.ps.nk = p.wa ? W[p.wi].at : W[p.wi].t;

      if (r && h.name && h.name.indexOf(W[p.wi].n) < 0 && !(opt && opt.ho && opt.ho.k === 'free')) h.name = W[p.wi].n; }
  } catch (x) { if (DS.DEBUG) throw x; }
  return r;
};

DS.wiSync = function (s) {
  if (!s || !s.wi) return;
  var R = rec(s), P = (s.lin && s.lin.P) || {};
  Object.keys(R.o).forEach(function (id) {
    var o = R.o[id]; if (!o.live || findLive(s, id)) return;
    delete o.live; o.d = (o.d || 0) + 1;      // 5.37.0: 0 을 남기면 다음에 읽을 때 사라져 저장이 한 번 더 바뀐다 (맹주가 위인인 판이 흔해져 드러났다)
    for (var k in P) { var p = P[k]; if (p && p.wi === id && p.st !== 'live') { o.at = String((p.d && p.d.at) || o.at || '').slice(0, 16); if (!p.lw) p.lw = String(W[id].lw).slice(0, 24); } }
  });
};

DS.wiDex = function (s) {
  var R = s && s.wi && typeof s.wi === 'object' ? s.wi : { o: {} }, O = R.o || {};
  return LIST.map(function (w) {
    var o = O[w.id] || null, L = s ? findLive(s, w.id) : null;
    return { w: w, st: L ? 'live' : o && o.n ? 'dead' : 'none', a: L ? !!L.who.wa : !!(o && o.a), aw: !!(L && L.who.wa), n: o ? o.n || 0 : 0, d: o ? o.d || 0 : 0, at: o ? o.at || '' : '', who: L };
  });
};
DS.wiAnec = function (w, s, i) { var n = ''; try { n = s && s.chars && s.chars[s.hero] ? DS.charName(s.chars[s.hero], s) : ''; } catch (x) { n = ''; } return String((w.an || [])[i] || '').replace(/\{맹주\}/g, n || '맹주'); };


function fixWho(x) {
  if (!x || typeof x !== 'object') return;
  if (x.wi == null && x.wa == null) return;
  if (!okId(x.wi)) { delete x.wi; delete x.wa; delete x.wo; return; }
  if (x.wa && x.wa !== 1) x.wa = 1; if (!x.wa) delete x.wa;
  if (x.wo && x.wo !== 1) x.wo = 1; if (!x.wo) delete x.wo;
  x.ul = 'w_' + x.wi + (x.wa ? '_x' : '');
}
DS.wiFix = function (s) {
  if (!s || typeof s !== 'object') return s;
  (Array.isArray(s.mercs) ? s.mercs : []).forEach(fixWho);
  if (s.chars && typeof s.chars === 'object') for (var k in s.chars) { var c = s.chars[k]; if (c && typeof c === 'object' && c.ps) fixWho(c.ps); }
  (Array.isArray(s.fallen) ? s.fallen : []).forEach(function (f) { if (f && typeof f === 'object' && f.wi != null && !okId(f.wi)) { delete f.wi; delete f.wa; } });
  var P = s.lin && s.lin.P; if (P && typeof P === 'object') for (var pk in P) { var p = P[pk]; if (p && typeof p === 'object' && p.wi != null && !okId(p.wi)) { delete p.wi; delete p.wa; } }
  if (s.wi == null) return s;
  var R = rec(s), O = {};
  Object.keys(R.o).forEach(function (id) {
    var o = R.o[id]; if (!okId(id) || !o || typeof o !== 'object' || Array.isArray(o)) return;
    var n = { n: Math.max(1, Math.min(9999, Math.floor(+o.n) || 1)) };
    if (o.a) n.a = 1; if (+o.d > 0) n.d = Math.min(9999, Math.floor(+o.d)); if (o.live) n.live = 1; if (typeof o.at === 'string' && o.at) n.at = o.at.slice(0, 16);
    O[id] = n;
  });
  R.o = O;
  R.h = R.h.filter(function (e) { return e && typeof e === 'object' && okId(e.id) && /^(new|again|up|dup)$/.test(e.k); }).slice(-30).map(function (e) { return { id: e.id, k: e.k, tm: isFinite(+e.tm) ? Math.round(+e.tm) : 0 }; });
  R.t = Math.min(1e9, Math.floor(R.t));
  wishFix(R);      // 5.27.0 찜: 모르는 이름과 겹친 이름을 걷고 셋까지
  if (R.v2 !== 1) {      // 5.29.0: 이 판 전에 온 위인은 「옛 위인」(wo) · 능력이 예전 그대로다 (wi_stats.js DS.wiRawK). 한 번만 매긴다
    (Array.isArray(s.mercs) ? s.mercs : []).forEach(function (m) { if (m && okId(m.wi)) m.wo = 1; });
    if (s.chars && typeof s.chars === 'object') for (var ck in s.chars) { var cc = s.chars[ck]; if (cc && cc.ps && okId(cc.ps.wi)) cc.ps.wo = 1; }
    if (P && typeof P === 'object') for (var qk in P) { var q = P[qk]; if (q && typeof q === 'object' && okId(q.wi) && q.st === 'live') q.wo = 1; }
    R.v2 = 1;
  }
  try { heal224(s, R); } catch (x) { if (DS.DEBUG) throw x; }
  try { DS.wiSync(s); } catch (x) { if (DS.DEBUG) throw x; }
  return s;
};


function heal224(s, R) {
  var h = s.chars && s.chars[s.hero], ps = h && h.ps; if (!ps || typeof ps !== 'object' || ps.wi || typeof ps.ul !== 'string') return;
  var mt = /^w_(.+?)(_x)?$/.exec(ps.ul), id = mt && mt[1]; if (!okId(id) || findLive(s, id)) return;
  ps.wi = id; if (mt[2]) ps.wa = 1; ps.wo = 1; ps.g = 5; if (!ps.nk) ps.nk = ps.wa ? W[id].at : W[id].t;
  var P = s.lin && s.lin.P, p = P && h.pid ? P[h.pid] : null;
  if (p && typeof p === 'object') { p.wi = id; if (ps.wa) p.wa = 1; }
  var o = R.o[id]; if (o) { if (!o.live && o.d > 0) { o.d--; if (!o.d) delete o.d; } o.live = 1; if (ps.wa) o.a = 1; }
}
var fx0 = DS.fixSave;
if (fx0) DS.fixSave = function (s) { var r = fx0.apply(this, arguments); if (r) { try { DS.wiFix(r); } catch (x) { delete r.wi; if (DS.DEBUG) throw x; } } return r; };


function near(sim, u, r, side) { var n = 0, us = sim.units; for (var i = 0; i < us.length; i++) { var v = us[i]; if (v === u || v.dead || v.veil || v.side === 'neutral') continue; if ((side === 'ally') === (v.side === u.side) && Math.abs(v.x - u.x) + Math.abs(v.y - u.y) <= r) n++; } return n; }
function tilesNear(sim, u, r, fn) { var n = 0; for (var y = u.y - r; y <= u.y + r; y++) for (var x = u.x - r; x <= u.x + r; x++) { if (x < 0 || y < 0 || x >= sim.w || y >= sim.h) { if (fn(null)) n++; continue; } if (Math.abs(x - u.x) + Math.abs(y - u.y) > r) continue; if (fn(sim.kind[y * sim.w + x], x, y)) n++; } return n; }
function isWater(k) { return k === 'water' || k === 'ford' || k === 'sea' || k === 'deep'; }
function isBlock(k) { return k == null || k === 'wall' || k === 'rock' || k === 'cliff' || k === 'mount' || k === 'tree' || k === 'lava' || k === 'pillar'; }
function bossy(v) { return !!v && (v.role === 'boss' || (v.fw || 1) > 1 || (v.fh || 1) > 1); }
function whoOfU(u) {
  var s = DS.G && DS.G.save; if (!s || !u) return null;
  if (u.role === 'cmd' && u.ch === s.hero) { var h = s.chars[s.hero]; return h ? h.ps || h : null; }
  if (u.bear) { var ms = s.mercs || []; for (var i = 0; i < ms.length; i++) if (ms[i].id === u.bear) return ms[i]; }
  return null;
}
function ageU(u) { var s = DS.G && DS.G.save, e = whoOfU(u); if (u.ageSt) return u.ageSt === 'elder' ? 60 : u.ageSt === 'prime' ? 35 : u.ageSt === 'youth' ? 22 : 16; try { if (e && DS.ageStage(s, e) === 'elder') return 60; var a = DS.ageOf(s, e); return a == null ? 32 : a; } catch (x) { return 32; } }

var CON = {
  hpHigh: function (sim, u) { var r = u.hp / (u.mhp || 1); return r >= 0.9 ? [1.2, '온전한 몸'] : r < 0.5 ? [0.7, '다친 몸'] : [1, '']; },
  hpLow: function (sim, u) { var r = u.hp / (u.mhp || 1); return r < 0.5 ? [1.3, '물러서지 않는다'] : r >= 0.9 ? [0.8, '아직 멀쩡하다'] : [1, '']; },
  alone: function (sim, u) { var n = near(sim, u, 2, 'ally'); return n === 0 ? [1.3, '홀로 선 칼'] : n >= 2 ? [0.75, '곁이 붐빈다'] : [1, '']; },
  foes: function (sim, u) { var n = near(sim, u, 3, 'foe'); return n >= 4 ? [1.3, '적이 많을수록'] : n <= 1 ? [0.7, '적이 적다'] : [1, '']; },
  cav: function (sim, u) { var n = 0; sim.units.forEach(function (v) { if (v !== u && !v.dead && v.side === u.side && (v.mt === 'horse' || v.mt === 'fly')) n++; }); return n >= 2 ? [1.25, '기병이 함께'] : n === 0 ? [0.75, '말이 없다'] : [1, '']; },
  boss: function (sim, u, t) { return bossy(t) ? [1.3, '강적 앞에서'] : [0.85, '시시한 상대']; },
  luck: function (sim, u) { return sim.rand() < 1 / 3 ? [0.5, '고장 났다'] : [1.2, '잘 돌아간다']; },
  sun: function () { return [1.2, '더 크게 터진다']; },
  mobs: function (sim, u, t) { var b = bossy(t) || sim.units.some(function (v) { return !v.dead && v.side !== u.side && bossy(v); }); return b ? [0.8, '강적이 버틴다'] : [1.15, '탐관오리 소탕']; },
  water: function (sim, u) { var me = sim.kind[u.y * sim.w + u.x]; if (me === 'sand') return [0.6, '모래땅']; return tilesNear(sim, u, 2, isWater) ? [1.35, '바다가 곁에'] : [0.9, '물이 멀다']; },
  nowater: function (sim, u) { return tilesNear(sim, u, 2, isWater) ? [0.6, '흐르는 물'] : [1.15, '마른 땅']; },
  allies: function (sim, u) { var n = near(sim, u, 3, 'ally'); return n >= 3 ? [1.25, '함대가 함께'] : n === 0 ? [0.7, '혼자 남은 배'] : [1, '']; },
  home: function (sim, u) { var h = u.home || u, d = Math.abs(u.x - h.x) + Math.abs(u.y - h.y); return d <= 2 ? [1.25, '청해진 곁'] : d > 5 ? [0.7, '바닷길이 멀다'] : [1, '']; },
  duel: function (sim, u) { var n = near(sim, u, 3, 'foe'); return n === 1 ? [1.35, '맞선 한 사람'] : n >= 3 ? [0.75, '적이 몰렸다'] : [1, '']; },
  outnum: function (sim, u) { var e = near(sim, u, 3, 'foe'), a = near(sim, u, 3, 'ally'); return e - a >= 2 ? [1.3, '홀로 뚫는다'] : e < a ? [0.75, '아군이 넉넉하다'] : [1, '']; },
  narrow: function (sim, u) { var n = tilesNear(sim, u, 1, isBlock); return n >= 2 ? [1.3, '좁은 길'] : n === 0 ? [0.75, '넓은 들'] : [1, '']; },
  open: function (sim, u) { var n = tilesNear(sim, u, 1, function (k) { return isBlock(k) || k === 'forest'; }); return n === 0 ? [1.25, '탁 트인 들'] : n >= 2 ? [0.7, '막힌 땅'] : [1, '']; },
  forest: function (sim, u) { return tilesNear(sim, u, 2, function (k) { return k === 'forest'; }) ? [1.3, '숲이 곁에'] : [0.75, '숲이 없다']; },
  far: function (sim, u) { var d = 99; sim.units.forEach(function (v) { if (!v.dead && v.side !== u.side && v.side !== 'neutral') d = Math.min(d, Math.abs(v.x - u.x) + Math.abs(v.y - u.y)); }); return d >= 4 ? [1.25, '멀리서 쏜다'] : d <= 1 ? [0.7, '적이 붙었다'] : [1, '']; },
  healer: function (sim, u) { var b = sim.units.some(function (v) { return v !== u && !v.dead && v.side === u.side && (/mon/.test(v.cls || '') || v.type === 'm_sister') && Math.abs(v.x - u.x) + Math.abs(v.y - u.y) <= 3; }); return b ? [0.75, '머리띠가 조인다'] : [1.2, '거칠 것 없다']; },
  elder: function (sim, u) { var a = ageU(u); return a >= 50 ? [1.25, '늙은 스님의 힘'] : a < 30 ? [0.85, '아직 젊다'] : [1, '']; },
  young: function (sim, u) { var a = ageU(u); return a < 30 ? [1.25, '한창때의 힘'] : a >= 50 ? [0.75, '늙어 버렸다'] : [1, '']; },
  beast: function (sim, u, t) { return t && (t.kind === 'beast' || t.kind === 'giant' || (t.tags || []).indexOf('beast') >= 0) ? [1.4, '헌터의 주먹'] : [0.9, '짐승이 아니다']; },
  time: function (sim) { var k = 0.7 + 0.6 * Math.min(1, (sim.t || 0) / 40); return [k, k >= 1.1 ? '진맥이 끝났다' : k <= 0.9 ? '아직 진맥 중' : '']; },
  hurtAllies: function (sim, u) { var n = 0; sim.units.forEach(function (v) { if (!v.dead && v.side === u.side && v.role !== 'summon' && v.hp < v.mhp * 0.6) n++; }); return n >= 3 ? [1.3, '다친 이가 많다'] : n === 0 ? [0.7, '모두 멀쩡하다'] : [1, '']; },
  none: function () { return [1, '']; },
  classes: function (sim, u) { var c = {}; sim.units.forEach(function (v) { if (!v.dead && v.side === u.side && v.role === 'cmd' && v.cls) c[v.cls] = 1; }); var n = Object.keys(c).length; return n >= 4 ? [1.25, '백성이 고루'] : n <= 2 ? [0.8, '한쪽만 익혔다'] : [1, '']; },
  first: function (sim, u) { return (u._wiN || 0) <= 1 ? [1.3, '첫 계책'] : [0.85, '계책이 읽혔다']; },
  deal: function () { return [1.25, '서약의 힘']; },
  prophecy: function (sim) { return sim.rand() < 0.4 ? [1.45, '이번 것은 진짜다'] : [0.8, '헛것이었다']; }
};
DS.WI_CON = CON;
DS.wiConOf = function (sim, u, id, tgt) {
  var S = DS.SKILLS[id], w = S && W[S.wi], f = CON[w && w.con ? w.con.k : 'none'] || CON.none, r;
  try { r = f(sim, u, tgt) || [1, '']; } catch (x) { r = [1, '']; }
  var k = r[0]; if ((u.L || 0) > DS.WI_P.hi) k *= DS.WI_P.hiK;
  return { k: Math.round(k * 1000) / 1000, t: r[1] || '', base: r[0] };
};
var P = DS.Sim && DS.Sim.prototype;
if (P) {
  var cast0 = P.cast, res0 = P.resolve;
  P.cast = function (u, id, tgt, free) {
    var S = DS.SKILLS[id];
    if (!S || !S.wi) return cast0.apply(this, arguments);
    var ok0 = !!free || (u.ult === id && (u.uc || 0) >= 100);
    if (!ok0) return cast0.apply(this, arguments);
    u._wiN = (u._wiN || 0) + 1;
    var C = DS.wiConOf(this, u, id, tgt && tgt.id ? tgt : null);
    u._wiK = C.k; u._wiT = C.t; u._wiS = id;
    var n0 = this.units.length, ok = cast0.apply(this, arguments);
    if (!ok) { u._wiN--; return ok; }
    this.emit({ t: 'wiCon', id: u.id, sk: id, k: C.k, txt: C.t });
    var self = this;
    (S.wx || []).forEach(function (x) {
      if (x.k === 'self' && !u.dead) { var a = Math.round(x.hp ? u.mhp * x.hp : u.hp * (x.cur || 0)); a = Math.min(a, u.hp - 1); if (a > 0) { u.hp -= a; self.emit({ t: 'hit', id: u.id, v: a, type: 'burn' }); } }
      else if (x.k === 'uc') self.units.forEach(function (v) { if (v !== u && !v.dead && v.side === u.side && v.ult) v.uc = Math.min(100, (v.uc || 0) + x.v); });
      else if (x.k === 'clone') for (var i = n0; i < self.units.length; i++) { var c = self.units[i]; if (c && c.owner === u.id && c.role === 'summon') { c.look = (u.look || c.look).slice(); c.bear = u.bear; c.name = '분신'; c.wiClone = 1; } }
    });
    return ok;
  };
  P.resolve = function (u, id, tiles, unitTgt, o) {
    var S = DS.SKILLS[id];
    if (!S || !S.wi || u._wiS !== id || !(u._wiK > 0)) return res0.apply(this, arguments);
    var p0 = u.ultP; u.ultP = (p0 || 1) * u._wiK;
    try { return res0.apply(this, arguments); } finally { u.ultP = p0; }
  };

  [[P.cast, cast0], [P.resolve, res0]].forEach(function (a) { var w = a[0], o = a[1], mine = Function.prototype.toString.call(w); try { Object.defineProperty(w, 'toString', { value: function () { return String(o) + '\n' + mine; }, configurable: true, writable: true }); } catch (x) {} });
}
})();
























var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var P = DS.Sim && DS.Sim.prototype, W = DS.WI || {}, SK = DS.SKILLS;
if (!P) return;
var dist = DS.fpDist || function (a, b) { return Math.abs(a.x - b.x) + Math.abs(a.y - b.y); };
function isWater(k) { return k === 'water' || k === 'ford' || k === 'sea' || k === 'deep'; }
function kindAt(sim, x, y) { return x < 0 || y < 0 || x >= sim.w || y >= sim.h ? null : sim.kind[y * sim.w + x]; }
function nearKind(sim, x, y, r, fn) { for (var yy = y - r; yy <= y + r; yy++) for (var xx = x - r; xx <= x + r; xx++) { if (Math.abs(xx - x) + Math.abs(yy - y) > r) continue; var k = kindAt(sim, xx, yy); if (k != null && fn(k)) return true; } return false; }
function wetAt(sim, v) { return nearKind(sim, v.x, v.y, 1, isWater); }
function bossy(v) { return !!v && (v.role === 'boss' || (v.fw || 1) > 1 || (v.fh || 1) > 1); }
function foe(u, v) { return v.side !== u.side && v.side !== 'neutral'; }
function allyCnt(sim, u, r) { var n = 0; sim.units.forEach(function (v) { if (v !== u && !v.dead && !v.veil && v.side === u.side && v.role !== 'shade' && dist(u, v) <= r) n++; }); return n; }
function dot(o) { return !!o && (o.type === 'poison' || o.type === 'burn' || o.type === 'reflect' || o.hz); }
function on(sim) { sim._wOn = 1; }


function pas(u) {
  var id = u.ult || ''; if (u._wPk === id) return u._wP;
  var S = id && SK[id], w = S && S.wi ? W[S.wi] : null;
  u._wPk = id; u._wP = w && w.con && w.con.u ? w.con.u : null; return u._wP;
}
DS.wiPas = pas;

function keep(w, orig) { var mine = Function.prototype.toString.call(w); try { Object.defineProperty(w, 'toString', { value: function () { return String(orig) + '\n' + mine; }, configurable: true, writable: true }); } catch (x) {} return w; }
DS.wiKeep = keep;
var add0 = P.add;
P.add = function (s) { var u = add0.apply(this, arguments); if (u && pas(u)) on(this); return u; }; keep(P.add, add0);


var CON = DS.WI_CON || {};
var NIGHT = { nether: 1, styx: 1, blood: 1, cave: 1, crypt: 1, pit: 1, dark: 1 }, DAY = { grass: 1, meadow: 1, coast: 1, highland: 1, desert: 1, isle: 1, field: 1 };
function themeOf(sim) { if (sim.wiTheme) return sim.wiTheme; var G = DS.G; return G && G.sim === sim && G.view && G.view.theme ? G.view.theme : ''; }
CON.fewAllies = function (sim, u) { var n = 0; sim.units.forEach(function (v) { if (v !== u && !v.dead && v.side === u.side && (v.role === 'cmd' || v.role === 'merc')) n++; }); return n === 0 ? [1.4, '홀로 남은 결사대'] : n <= 2 ? [1.2, '남은 결사대'] : n >= 5 ? [0.85, '아군이 많다'] : [1, '']; };
CON.company = function (sim, u) { var n = allyCnt(sim, u, 2); return n === 0 ? [0.5, '깃발이 반만 선다'] : n >= 3 ? [1.15, '사람이 모였다'] : [1, '']; };
CON.cold = function (sim, u) { if (nearKind(sim, u.x, u.y, 2, function (k) { return k === 'sand' || k === 'lava'; })) return [0.6, '눈이 녹는다']; return nearKind(sim, u.x, u.y, 2, function (k) { return k === 'ice'; }) ? [1.3, '얼음 땅'] : [1, '']; };
CON.elephant = function (sim, u) { return nearKind(sim, u.x, u.y, 2, isWater) ? [0.65, '전기가 샌다'] : [1.15, '마른 땅']; };
CON.river = function (sim, u) { return nearKind(sim, u.x, u.y, 2, isWater) ? [1.35, '물길이 열렸다'] : [0.7, '물길이 작다']; };
CON.fewFoes = function (sim, u) { var n = 0; sim.units.forEach(function (v) { if (!v.dead && !v.veil && (sim.five ? foe(u, v) : v.side === 'enemy' && u.side !== 'enemy') && dist(u, v) <= 6) n++; }); return n >= 5 ? [0.6, '적이 너무 많다'] : n <= 2 ? [1.25, '한 발이면 된다'] : [1, '']; };
CON.damp = function (sim, u) { return nearKind(sim, u.x, u.y, 1, function (k) { return isWater(k) || k === 'swamp'; }) ? [0.5, '화약이 젖었다'] : [1.1, '마른 화약']; };
CON.night = function (sim) { var t = themeOf(sim); return NIGHT[t] ? [1.2, '별이 밝다'] : DAY[t] ? [0.6, '낮의 들판'] : [1, '']; };
CON.heavy = function (sim, u) { return sim.units.some(function (v) { return !v.dead && foe(u, v) && bossy(v) && dist(u, v) <= 5; }) ? [0.75, '무거운 적'] : [1.1, '가벼운 적']; };
DS.WI_CON = CON;


function center(sim, u, tiles, tgt) { if (sim._at) return { x: sim._at[0], y: sim._at[1] }; if (tgt) return { x: tgt.x, y: tgt.y }; if (tiles && tiles.length) return { x: tiles[0][0], y: tiles[0][1] }; return { x: u.x, y: u.y }; }
function grpOf(sim, u, e, vs, c0) {
  if (!e.to) return vs;
  if (e.to === 'self') return u.dead ? [] : [u];
  var c = e.at === 'tgt' && c0 ? c0 : u, out = [];
  sim.units.forEach(function (f) { if (f.dead || (e.to === 'ally' ? f.side !== u.side : f.side === u.side || f.side === 'neutral')) return; if (e.r == null || dist(c, f) <= e.r) out.push(f); });
  return out;
}
function pwOf(u, S, id) { return S.ult ? (u.ultP || 1) * (S.wi && u._wiS === id && u._wiK > 0 ? u._wiK : 1) : 1; }
function hitM(sim, u, v, m, e) { if (v.dead) return 0; var d = sim.calc(u, v, m, e.type || null, e.stat, e.flat); sim.hurt(v, d, u, { type: e.type || u.dtype }); return d; }
function soft(sim, v, d, src) { if (v.dead) return; d = Math.min(Math.round(d), v.hp - 1); if (d > 0) sim.hurt(v, d, null, { type: 'phys', refl: true, soft: 1, by: src ? src.id : null }); }
function cond(sim, u, v, w) {
  if (w === 'alone') return allyCnt(sim, u, 2) === 0;
  if (w === 'water') return wetAt(sim, u);
  if (w === 'byAlly') return !!v && sim.units.some(function (a) { return a !== u && !a.dead && a.side === u.side && a.role !== 'shade' && dist(a, v) <= 1; });
  if (w === 'vWater') return !!v && (wetAt(sim, v) || !!(v.st && v.st.wet));
  return false;
}
function narrowAt(sim, u) { var n = 0, k = kindAt(sim, u.x, u.y); if (k === 'bridge') return true; [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var kk = kindAt(sim, u.x + d[0], u.y + d[1]); if (kk == null || kk === 'wall' || kk === 'rock' || kk === 'cliff' || kk === 'mount' || kk === 'tree' || kk === 'pillar' || isWater(kk) || kk === 'lava') n++; }); return n >= 2; }
function hold(sim, v, d, by) { if (v.dead) return; if (v.role === 'boss') { d /= 2; sim.emit({ t: 'resist', id: v.id, k: 'hold' }); } v.busy = Math.max(v.busy || 0, d); v._wHoldT = sim.t + d; sim.emit({ t: 'wiHold', id: v.id, by: by ? by.id : null, dur: d }); }
function step(sim, v, tx, ty) {
  var dx = tx - v.x, dy = ty - v.y, sx = dx ? (dx > 0 ? 1 : -1) : 0, sy = dy ? (dy > 0 ? 1 : -1) : 0, tries = Math.abs(dx) >= Math.abs(dy) ? [[sx, 0], [0, sy]] : [[0, sy], [sx, 0]];
  for (var i = 0; i < tries.length; i++) { var d = tries[i]; if (!d[0] && !d[1]) continue; var nx = v.x + d[0], ny = v.y + d[1]; if (sim.pass(v.mt || 'foot', nx, ny) && !sim.occ[ny * sim.w + nx]) { sim.moveTo(v, nx, ny); return true; } }
  return false;
}


var PRE = { wGather: 1, wBehind: 1, wPurify: 1 };
var FX = {
  wMore: function (sim, u, e, T, pw, c) {
    var hit = 0, said = false;
    T.forEach(function (v) { if (v.dead || !foe(u, v)) return; if (!cond(sim, u, v, e.when)) return; if (!said && e.say) { sim.say(u, e.say); said = true; } hitM(sim, u, v, e.m * pw, e); hit++; });
    if (hit) sim.emit({ t: 'wiMore', id: u.id, n: hit, k: e.when });
  },
  wEndure: function (sim, u, e, T) { T.forEach(function (v) { if (v.dead) return; v._wEnd = sim.t + (e.dur || 10); }); if (T.length) sim.emit({ t: 'wiMark', id: u.id, k: 'endure', ids: T.map(function (v) { return v.id; }) }); },
  wDodge: function (sim, u, e, T) {
    T.forEach(function (v) { if (v.dead) return; v._wDg = { n: e.n || 1, t: sim.t + (e.dur || 10), ctr: e.ctr || 0, ex: e.expose || 0 }; if (e.expose) (sim._wDgL || (sim._wDgL = [])).push(v); });
    sim.emit({ t: 'wiMark', id: u.id, k: 'dodge', ids: T.map(function (v) { return v.id; }) });
  },
  wAloft: function (sim, u, e) {
    var al = sim.units.filter(function (v) { return !v.dead && v.side === u.side && v.role !== 'shade'; }).sort(function (a, b) { return dist(u, a) - dist(u, b); }).slice(0, e.n || 3);
    al.forEach(function (v) { v._wAir = sim.t + (e.dur || 10); });
    sim.emit({ t: 'wiMark', id: u.id, k: 'aloft', ids: al.map(function (v) { return v.id; }), dur: e.dur || 10 });
  },
  wDeflect: function (sim, u, e) { if (u.dead) return; u._wDf = { t: sim.t + (e.dur || 6), p: Math.min(0.9, e.p || 0.5) }; sim.emit({ t: 'wiMark', id: u.id, k: 'deflect', ids: [u.id], dur: e.dur || 6 }); },
  wHold: function (sim, u, e, T) { var d = e.narrow && narrowAt(sim, u) ? e.narrow : e.dur || 1.5; T.forEach(function (v) { if (foe(u, v)) hold(sim, v, d, u); }); },
  wPullTo: function (sim, u, e, T, pw, c) {
    var n = 0;
    sim.units.forEach(function (v) {
      if (v.dead || v.veil || !foe(u, v) || dist(c, v) > (e.r || 3)) return;
      if (bossy(v)) { sim.emit({ t: 'resist', id: v.id, k: 'pull' }); return; }
      var moved = false; for (var k = 0; k < (e.n || 2); k++) { if (Math.abs(v.x - c.x) + Math.abs(v.y - c.y) <= 0) break; if (!step(sim, v, c.x, c.y)) break; moved = true; }
      if (moved) { n++; sim.emit({ t: 'knock', id: v.id, x: v.x, y: v.y, pull: 1 }); if (e.g) v.gauge = Math.min(100, (v.gauge || 0) + e.g); }
    });
    sim.emit({ t: 'wiPull', id: u.id, x: c.x, y: c.y, n: n });
  },
  wGather: function (sim, u, e, T, pw, c) {
    if (u.dead) return;
    var cnt = wetAt(sim, u) || nearKind(sim, u.x, u.y, 2, isWater) ? e.n || 3 : e.far || 1;
    var al = sim.units.filter(function (v) { return v !== u && !v.dead && v.side === u.side && v.role !== 'shade' && !bossy(v) && dist(u, v) <= 6; }).sort(function (a, b) { return dist(u, a) - dist(u, b); }).slice(0, cnt), jumped = [u];
    var p0 = sim.freeNear(c.x, c.y, u.mt || 'foot', 2); if (p0 && !DS.fpBig(u)) { sim.moveTo(u, p0.x, p0.y); sim.emit({ t: 'leap', id: u.id, x: u.x, y: u.y }); }
    al.forEach(function (v) { var p = sim.freeNear(c.x, c.y, v.mt || 'foot', 3); if (!p) return; sim.moveTo(v, p.x, p.y); sim.emit({ t: 'leap', id: v.id, x: v.x, y: v.y }); jumped.push(v); });
    jumped.forEach(function (v) { var ob = v.buffs.def; if (ob && ob.p > (e.p || 30)) return; v.buffs.def = { p: e.p || 30, t: e.dur || 12 }; sim.emit({ t: 'buff', id: v.id, s: 'def', p: e.p || 30 }); });
    sim.emit({ t: 'wiMark', id: u.id, k: 'gather', ids: jumped.map(function (v) { return v.id; }) });
  },
  wBehind: function (sim, u, e, T, pw, c, tgt) {
    if (!tgt || tgt.dead || u.dead || DS.fpBig(u) || DS.fpBig(tgt)) return;
    var dx = tgt.x - u.x, dy = tgt.y - u.y, sx = Math.abs(dx) >= Math.abs(dy) ? (dx >= 0 ? 1 : -1) : 0, sy = sx ? 0 : (dy >= 0 ? 1 : -1), bx = tgt.x + sx, by = tgt.y + sy;
    if (sim.pass(u.mt || 'foot', bx, by) && !sim.occ[by * sim.w + bx]) { sim.moveTo(u, bx, by); u.face = tgt.x >= u.x ? 1 : -1; sim.emit({ t: 'leap', id: u.id, x: u.x, y: u.y }); }
  },
  wTop: function (sim, u, e, T, pw, c, tgt, top) { if (top && !top.dead) { hitM(sim, u, top, e.m * pw, e); sim.emit({ t: 'wiMore', id: u.id, n: 1, k: 'top', tid: top.id }); } },
  wFlurry: function (sim, u, e, T, pw, c, tgt) {
    var cur = tgt || T[0], n = e.n || 3;
    for (var i = 0; i < n && !u.dead; i++) {
      if (!cur || cur.dead) { cur = null; var bd = 99; sim.units.forEach(function (v) { if (v.dead || v.veil || !foe(u, v)) return; var d = dist(u, v); if (d <= (e.r || 2) && d < bd) { bd = d; cur = v; } }); if (!cur) break; }
      hitM(sim, u, cur, e.m * pw, e); sim.emit({ t: 'wiStab', id: u.id, tid: cur.id, i: i });
    }
  },
  wStasis: function (sim, u, e, T) {
    T.forEach(function (v) { if (v.dead || !foe(u, v)) return; var d = v.role === 'boss' ? (e.dur || 3) / 2 : e.dur || 3; v._wSt = { t: sim.t + d, acc: 0, by: u.id, k: e.k || 0 }; hold(sim, v, d, u); (sim._wStL || (sim._wStL = [])).push(v); sim._wTk = 1; });
  },
  wCover: function (sim, u, e) {
    if (u.dead) return; var best = null, br = 2;
    sim.units.forEach(function (v) { if (v === u || v.dead || v.side !== u.side || v.role === 'shade' || dist(u, v) > (e.r || 3)) return; var r = v.hp / (v.mhp || 1) + (v.role === 'cmd' ? -0.05 : 0); if (r < br) { br = r; best = v; } });
    if (best) { best._wCv = { by: u.id, t: sim.t + (e.dur || 10), k: e.k || 1.3 }; sim.emit({ t: 'wiMark', id: u.id, k: 'cover', ids: [best.id] }); }
  },
  wPurify: function (sim, u, e, T, pw) {
    T.forEach(function (v) { if (v.dead) return; var n = 0, k; for (k in v.st) n++; for (k in v.buffs) if (v.buffs[k].p < 0) n++; sim.healSay(v, v.mhp / (v.hpK || 1) * ((e.b0 || 3) + (e.per || 8) * n) / 100 * pw); });
  },
  wHealPct: function (sim, u, e, T, pw) { T.forEach(function (v) { if (!v.dead) sim.healSay(v, v.mhp / (v.hpK || 1) * (e.p || 10) / 100 * pw); }); },
  wMhp: function (sim, u, e, T) {
    T.forEach(function (v) { if (v.dead || v.role === 'shade') return; var p = e.p || 8, was = v._wMhp || 0; if (was >= p) return; var a = Math.round(v.mhp / (1 + was / 100) * (p - was) / 100); v.mhp += a; v.hp += a; v._wMhp = p; sim.emit({ t: 'heal', id: v.id, v: a, wMhp: p }); });
  },
  wDmgN: function (sim, u, e, T, pw) { var n = T.filter(function (v) { return !v.dead && foe(u, v); }).length, k = 1 + (e.per || 0.1) * Math.max(0, Math.min(n, e.cap || 6) - 1); T.forEach(function (v) { if (foe(u, v)) hitM(sim, u, v, e.m * pw * k, e); }); if (n > 1) sim.emit({ t: 'wiMore', id: u.id, n: n, k: 'count' }); },
  wFF: function (sim, u, e, T, pw, c, tgt, top, tiles) {
    var hit = 0; (tiles || []).forEach(function (t) { var v = sim.occ[t[1] * sim.w + t[0]]; if (!v || v === u || v.dead || v.side !== u.side) return; soft(sim, v, sim.calc(u, v, e.m || 0.3, e.type || null, e.stat), u); hit++; });
    if (hit && e.say) sim.say(u, e.say);
  },
  wWetZap: function (sim, u, e, T, pw, c, tgt, top, tiles, hits) {
    var done = {};
    (hits || []).forEach(function (v) { if (!foe(u, v) || !(kindAt(sim, v.x, v.y) && isWater(kindAt(sim, v.x, v.y)) || (v.st && v.st.wet))) return; sim.units.forEach(function (a) { if (a.dead || a === u || a.side !== u.side || done[a.id] || dist(a, v) > 1) return; done[a.id] = 1; soft(sim, a, sim.calc(u, a, e.m || 0.3, 'magic'), u); sim.emit({ t: 'chain', id: u.id, a: v.id, b: a.id }); }); });
  },
  wKillG: function (sim, u, e, T, pw, c, tgt, top, tiles, hits) {
    var n = 0, seen = {}; (hits || []).forEach(function (v) { if (v.dead && !seen[v.id] && foe(u, v)) { seen[v.id] = 1; n++; } });
    if (n && !u.dead) { var g0 = u.gauge; u.gauge = Math.min(100, u.gauge + (e.v || 30) * n); if (u.gauge > g0) sim.emit({ t: 'gauge', id: u.id, v: Math.round(u.gauge - g0), by: u.id }); }
  },
  wRaise: function (sim, u, e, T, pw, c) {
    if (u.dead || sim.result) return;
    var best = null, bs = -1;
    sim.units.forEach(function (v) { if (!v.dead || v.gone || v._wRaised || v.side === u.side || v.side === 'neutral' || v.role === 'shade' || bossy(v) || v.boomed) return; if (dist(c, v) > (e.r || 5)) return; var s = (v.mhp || 0) - (sim.t - (v.deadT || 0)) * 0.1; if (s > bs) { bs = s; best = v; } });
    var nu = null, life = e.life || 8, k = e.k || 0.6;
    if (best) {
      best._wRaised = 1;
      life += Math.min(8, Math.round((best.mhp || 1) / Math.max(1, u.mhp) * 4));
      var s = { side: u.side, role: 'summon', owner: u.id, type: best.type, name: '일어난 ' + (best.name || '적'), L: best.L || u.L, look: (best.look || ['skeleton', 1]).slice(), hp: Math.round(best.mhp * k), mp: 0, mmp: 0,
        atk: Math.round((best.atk || u.mag) * k), mag: Math.round((best.mag || 0) * k), def: Math.round((best.def || 0) * k), res: Math.round((best.res || 0) * k), spd: best.spd || 10, mv: best.mv || 1, mt: best.mt || 'foot',
        rng: (best.rng || [1, 1]).slice(), atkKind: best.atkKind || 'melee', dtype: best.dtype || 'phys', kind: best.kind, tags: (best.tags || []).slice(), basic: best.basic || 1, life: life, x: best.x, y: best.y, wiRaised: 1 };
      s.mhp = s.hp; nu = sim.add(s);
    } else {
      var m = DS.MERCS.m_skeleton;
      if (m) { var s2 = { side: u.side, role: 'summon', owner: u.id, type: 'm_skeleton', name: '부리던 저주령', L: u.L, look: ['m_skeleton', 1], hp: Math.round(u.mhp * k), mp: 0, mmp: 0, atk: Math.round(u.mag * k), mag: Math.round(u.mag * k), def: Math.round(u.def * (k + 0.2)), res: Math.round(u.res * k), spd: m.spd, mv: m.mv, mt: m.mt, rng: m.rng.slice(), atkKind: m.atk, dtype: m.dtype, kind: m.kind, tags: (m.tags || []).slice(), life: life, x: c.x, y: c.y };
        s2.mhp = s2.hp; nu = sim.add(s2); }
    }
    if (nu) { nu.aggro = true; nu.gauge = 50; nu.wiPop = { r: 1, p: 0.06 }; sim.emit({ t: 'wiRaise', id: u.id, tid: nu.id, x: nu.x, y: nu.y, from: best ? best.id : null }); }
  },
  wWall: function (sim, u, e, T, pw, c) {
    var p = sim.pass('foot', c.x, c.y) && !sim.occ[c.y * sim.w + c.x] ? { x: c.x, y: c.y } : null;
    if (!p) [[1, 0], [-1, 0], [0, 1], [0, -1]].some(function (d) { var x = c.x + d[0], y = c.y + d[1]; if (sim.pass('foot', x, y) && !sim.occ[y * sim.w + x]) { p = { x: x, y: y }; return true; } return false; });
    if (!p) return;
    if (!sim.block) sim.block = new Uint8Array(sim.w * sim.h);
    var i = p.y * sim.w + p.x; if (sim.block[i]) return;
    sim.block[i] = 1; (sim._wWall || (sim._wWall = [])).push({ i: i, t: sim.t + (e.dur || 4) }); sim._wTk = 1;
    sim.emit({ t: 'wiWall', id: u.id, x: p.x, y: p.y, dur: e.dur || 4 });
  },
  wGold: function (sim, u, e, T, pw, c, tgt, top, tiles) {
    var n = 0; (tiles || []).forEach(function (t) { var v = sim.occ[t[1] * sim.w + t[0]]; if (v && !v.dead && v !== u && v.side === u.side && v.role !== 'shade') n++; });
    n = Math.min(3, n); if (!n) return;
    var g = Math.round((e.v || 5) * (1 + (u.L || 1) / 10)) * n, G = DS.G;
    sim.emit({ t: 'wiGold', id: u.id, v: g, n: n });
    if (u.side === 'ally' && (sim.mode === 'zone' || sim.mode === 'scn') && G && G.sim === sim && G.save && !sim.wiNoGold) { G.save.gold = (G.save.gold || 0) + g; if (G.gain) G.gain.gold = (G.gain.gold || 0) + g; }
  }
};
DS.WI_FX2 = FX;
function custom(S) { if (S._wX == null) { S._wX = (S.eff || []).some(function (e) { return FX[e.t]; }) ? 1 : 0; } return S._wX; }


var res0 = P.resolve;
function snap(sim, u, pu) {
  var out = null, nb = sim._wNBv === sim._ver ? sim._wNB : (sim._wNBv = sim._ver, sim._wNB = sim.units.filter(function (v) { var p = pas(v); return p && p.noBuff; }));
  if (pu && pu.noShout) sim.units.forEach(function (v) { if (v !== u && !v.dead && v.side === u.side) (out || (out = [])).push({ v: v, b: shallow(v.buffs), g: v.gauge, uc: v.uc }); });
  else if (nb.length) nb.forEach(function (v) { if (v !== u && !v.dead && v.side === u.side) (out || (out = [])).push({ v: v, b: shallow(v.buffs) }); });
  return out;
}
function shallow(b) { var o = {}; for (var k in b) o[k] = b[k]; return o; }
function revert(sim, list) {
  list.forEach(function (r) {
    var v = r.v, k, n = 0; if (v.dead) return;
    for (k in v.buffs) { var b = v.buffs[k]; if (b === r.b[k] || !(b.p > 0 || k === 'shd')) continue; if (r.b[k]) v.buffs[k] = r.b[k]; else delete v.buffs[k]; n++; }
    if (r.g != null && v.gauge > r.g) { v.gauge = r.g; n++; }
    if (r.uc != null && (v.uc || 0) > (r.uc || 0)) { v.uc = r.uc; n++; }
    if (n) sim.emit({ t: 'resist', id: v.id, k: 'wi' });
  });
}
P.resolve = function (u, id, tiles, unitTgt, o) {
  var S = SK[id];
  if (!S || (!this._wOn && !custom(S))) return res0.apply(this, arguments);
  var pu = pas(u), sv = (pu && pu.noShout) || this._wOn ? snap(this, u, pu) : null;
  if (!custom(S)) { var r0 = res0.apply(this, arguments); if (sv) revert(this, sv); return r0; }
  on(this);
  var self = this, EF = o && o.eff ? o.eff : S.eff, bi = o && o.b != null ? o.b : -1, pw = pwOf(u, S, id), c = center(this, u, tiles, unitTgt);
  var mine = EF.filter(function (e) { return FX[e.t] && !(bi >= 0 && (e.b || 0) !== bi); });
  function vsNow() { if (o && o.vs) return o.vs.filter(function (v) { return !v.dead; }); if ((S.tg === 'enemy' || S.tg === 'ally') && unitTgt) return unitTgt.dead ? [] : [unitTgt]; return self.victims(u, S, tiles); }
  var tgt = unitTgt && !unitTgt.dead ? unitTgt : null;
  mine.forEach(function (e) { if (PRE[e.t]) { try { FX[e.t](self, u, e, grpOf(self, u, e, vsNow(), tgt), pw, c, tgt, null, tiles, []); } catch (x) { if (DS.DEBUG) throw x; } } });
  var vs0 = vsNow(), top = null;
  vs0.forEach(function (v) { if (!foe(u, v)) return; if (!top || (v.role === 'boss') > (top.role === 'boss') || ((v.role === 'boss') === (top.role === 'boss') && (v.mhp || 0) > (top.mhp || 0))) top = v; });
  var hl0 = this._wHL, hu0 = this._wHU, hits = []; this._wHL = hits; this._wHU = u;
  var r;
  try { r = res0.apply(this, arguments); }
  finally { this._wHL = hl0; this._wHU = hu0; }
  mine.forEach(function (e) {
    if (PRE[e.t]) return;
    try { var T = grpOf(self, u, e, vs0.filter(function (v) { return !v.dead || e.t === 'wKillG'; }), tgt); FX[e.t](self, u, e, T, pw, c, tgt && !tgt.dead ? tgt : null, top, tiles, hits); } catch (x) { if (DS.DEBUG) throw x; }
  });
  if (sv) revert(this, sv);
  return r;
};


var hurt0 = P.hurt;
function melee(src, v) { return dist(src, v) <= 1; }
P.hurt = function (v, dmg, src, o) {
  if (!this._wOn || v.dead) return hurt0.apply(this, arguments);
  o = o || {};
  var t = this.t, self = this;
  if (this._wHL && src === this._wHU && src) this._wHL.push(v);

  if (v._wPop && src && src.side !== v.side && dmg > 0) { var ow = this.byId[v.owner]; this.emit({ t: 'miss', id: v.id, by: src.id }); this.kill(v, src); if (ow && !ow.dead) { var g0 = ow.gauge; ow.gauge = Math.max(0, ow.gauge - v._wPop); this.emit({ t: 'gauge', id: ow.id, v: Math.round(ow.gauge - g0), by: src.id }); } return; }

  if (v._wSt && v._wSt.t > t && dmg > 0) { v._wSt.acc += dmg; this.emit({ t: 'wiSt', id: v.id, by: v._wSt.by, v: Math.round(v._wSt.acc) }); return; }

  if (v._wAir > t && (o.hz || (!src && o.type === 'fire') || (src && !o.refl && src.side !== v.side && melee(src, v)))) { this.emit({ t: 'miss', id: v.id, by: src ? src.id : null }); return; }

  var D = v._wDg;
  if (D && D.n > 0 && D.t > t && src && src !== v && src.side !== v.side && !o.refl && !dot(o)) {
    D.n--; this.emit({ t: 'miss', id: v.id, by: src.id });
    if (D.ctr && !src.dead && !this.result && dist(v, src) <= 2) this.hurt(src, this.calc(v, src, D.ctr), v, { type: v.dtype || 'phys', refl: true });
    return;
  }

  var C = v._wCv;
  if (C && C.t > t && !o.cov && src && dmg > 0) { var cu = this.byId[C.by]; if (cu && !cu.dead && cu !== v) { this.emit({ t: 'wiCover', id: cu.id, tid: v.id }); return this.hurt(cu, o.pool ? DS.tempoRound(o.pool,'cover',dmg*C.k) : Math.max(1, Math.round(dmg * C.k)), src, { type: o.type, refl: true, cov: 1, repeat:o.repeat }); } }

  var F = v._wDf;
  if (F && F.t > t && src && src.side !== v.side && !o.refl && !dot(o) && dist(src, v) > 1 && dmg > 0) { var back = o.pool ? DS.tempoRound(o.pool,'deflect',dmg*F.p) : Math.round(dmg * F.p); dmg -= back; if (back > 0 && !src.dead) { this.emit({ t: 'wiDeflect', id: v.id, tid: src.id }); this.hurt(src, back, v, { type: 'reflect', refl: true }); } if (dmg <= 0) return; }

  var pv = pas(v), ps = src ? pas(src) : null;
  if (ps && ps.dealK && src !== v) dmg *= ps.dealK;
  if (pv && src && src !== v && !dot(o)) {
    if (pv.heel && (src.x - v.x) * (v.face || 1) < 0) { dmg *= pv.heel; this.emit({ t: 'weak', id: v.id, k: 'heel' }); }
    if (pv.meleeK && melee(src, v) && !o.refl) dmg *= pv.meleeK;
  }
  if (this._wDgL && this._wDgL.length && (this.five || v.side !== 'enemy') && src) {      // 피하는 이 곁의 아군은 더 맞는다
    this._wDgL = this._wDgL.filter(function (a) { return !a.dead && a._wDg && a._wDg.t > t; });
    if (this._wDgL.some(function (a) { return a !== v && a.side === v.side && dist(a, v) <= 2; })) dmg *= 1 + Math.max.apply(null, this._wDgL.map(function (a) { return a._wDg.ex || 0; }));
  }
  dmg = o.pool ? DS.tempoRound(o.pool,'weakness',dmg) : Math.round(dmg);

  if (v._wEnd > t && dmg >= v.hp && v.hp > 0 && !(v.buffs && v.buffs.shd && v.buffs.shd.p >= dmg)) { dmg = Math.max(0, v.hp - 1); v._wEnd = 0; this.say(v, '버틴다!'); this.emit({ t: 'wiMark', id: v.id, k: 'endured', ids: [v.id] }); }
  return hurt0.call(this, v, dmg, src, o);
};
var heal0 = P.heal;
P.heal = function (v, amt, quiet, healer) {
  if (this._wOn && !v.dead) { var pv = pas(v); if (pv && pv.healK) amt *= pv.healK; if (v._wHc && v._wHc.t > this.t) amt *= v._wHc.k; }
  return heal0.call(this, v, amt, quiet, healer);
};
var kill0 = P.kill;
P.kill = function (v, by) {
  var pop = !v.dead && v.wiPop && !v._popd;
  var r = kill0.apply(this, arguments);
  if (pop && v.dead) {
    v._popd = 1; var self = this, n = 0;
    this.units.forEach(function (a) { if (a === v || a.dead || a.side !== v.side || a.role === 'shade' || dist(a, v) > v.wiPop.r) return; soft(self, a, a.mhp * v.wiPop.p, null); n++; });
    this.emit({ t: 'wiPop', id: v.id, by: v.owner || null, x: v.x, y: v.y, n: n });
  }
  return r;
};


var cast0 = P.cast, sayT = {};
P.cast = function (u, id, tgt, free) {
  var S = SK[id];
  if (!S || !S.ult) return cast0.apply(this, arguments);
  var pu = pas(u);
  if (pu && pu.dryCast && !free && u.ult === id && isWater(kindAt(this, u.x, u.y))) { if (this.t - (u._wDryT == null ? -9 : u._wDryT) > 4) { u._wDryT = this.t; this.say(u, '물에서는 힘이 빠진다'); } return false; }
  if (!S.wx || !S.wi) return cast0.apply(this, arguments);
  var n0 = this.units.length, ok = cast0.apply(this, arguments);
  if (!ok) return ok;
  var self = this;
  S.wx.forEach(function (x) {
    try {
      if (x.k === 'busy' && !u.dead) { u.busy = Math.max(u.busy || 0, x.v || 2); self.emit({ t: 'wiMark', id: u.id, k: 'busy', ids: [u.id], dur: x.v || 2 }); }
      else if (x.k === 'hoarse' && !u.dead) { on(self); if (!u._wHo) { u._wHo = { r0: u.ultR }; u.ultR = (u.ultR || 1) * (x.k2 || 0.5); (self._wHoL || (self._wHoL = [])).push(u); } u._wHo.t = self.t + (x.dur || 20); self._wTk = 1; self.emit({ t: 'wiMark', id: u.id, k: 'hoarse', ids: [u.id], dur: x.dur || 20 }); }
      else if (x.k === 'healcut' && !u.dead) { on(self); u._wHc = { t: self.t + (x.dur || 15), k: x.k2 || 0.5 }; self.emit({ t: 'wiMark', id: u.id, k: 'healcut', ids: [u.id], dur: x.dur || 15 }); }
      else if (x.k === 'sour') {
        var best = null, bd = 99; self.units.forEach(function (v) { if (v === u || v.dead || v.side !== u.side || v.role === 'summon' || v.role === 'shade') return; var d = dist(u, v); if (d < bd) { bd = d; best = v; } });
        if (best) { var g0 = best.gauge; best.gauge = Math.max(0, best.gauge - (x.v || 20)); self.emit({ t: 'gauge', id: best.id, v: Math.round(best.gauge - g0), by: u.id }); if (x.p) { best.buffs.atk = { p: x.p, t: x.dur || 8 }; self.emit({ t: 'buff', id: best.id, s: 'atk', p: x.p }); } self.emit({ t: 'wiMark', id: u.id, k: 'sour', ids: [best.id] }); }
      }
      else if (x.k === 'clone' && x.pop) { on(self); for (var i = n0; i < self.units.length; i++) { var c = self.units[i]; if (c && c.owner === u.id && c.role === 'summon') c._wPop = x.pop; } }
    } catch (e) { if (DS.DEBUG) throw e; }
  });
  return ok;
};

var add1 = P.add;
P.add = function (s) {
  var u = add1.apply(this, arguments);
  if (u && u.role === 'summon' && u.owner && !u._wPop) { var ow = this.byId[u.owner], S = ow && ow.ult ? SK[ow.ult] : null; if (S && S.wx && ow._wiS === ow.ult) S.wx.forEach(function (x) { if (x.k === 'clone' && x.pop) u._wPop = x.pop; }); if (u._wPop) on(this); }
  return u;
};


var tick0 = P.tick;
P.tick = function (dt) {
  var r = tick0.apply(this, arguments);
  if (!this._wTk) return r;
  var t = this.t, self = this, live = 0;
  if (this._wStL && this._wStL.length) {
    this._wStL = this._wStL.filter(function (v) {
      var S0 = v._wSt; if (!S0) return false;
      if (!v.dead && S0.t > t && !self.result) { live++; return true; }
      delete v._wSt;
      if (!v.dead && S0.acc > 0 && !self.result) { var by = self.byId[S0.by]; self.emit({ t: 'wiStEnd', id: v.id, by: S0.by, v: Math.round(S0.acc * (1 + S0.k)) }); self.hurt(v, Math.max(1, Math.round(S0.acc * (1 + S0.k))), by && !by.dead ? by : null, { type: 'magic', refl: true }); }
      return false;
    });
  }
  if (this._wHoL && this._wHoL.length) {
    this._wHoL = this._wHoL.filter(function (u) { var H = u._wHo; if (!H) return false; if (H.t > t && !u.dead) { live++; return true; } if (H.r0 == null) delete u.ultR; else u.ultR = H.r0; delete u._wHo; return false; });
  }
  if (this._wWall && this._wWall.length) {
    this._wWall = this._wWall.filter(function (w) { if (w.t > t && !self.result) { live++; return true; } if (self.block) self.block[w.i] = 0; self.emit({ t: 'wiWallEnd', i: w.i }); return false; });
  }
  if (!live) this._wTk = 0;
  return r;
};

var sc0 = P.seqClear;
if (sc0) P.seqClear = function () { var r = sc0.apply(this, arguments); var self = this; if (this._wWall && this._wWall.length) { this._wWall.forEach(function (w) { if (self.block) self.block[w.i] = 0; }); this._wWall = []; } return r; };
keep(P.add, add1); keep(P.resolve, res0); keep(P.hurt, hurt0); keep(P.heal, heal0); keep(P.kill, kill0); keep(P.cast, cast0); keep(P.tick, tick0); if (sc0) keep(P.seqClear, sc0);



function own2(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
DS.wiOfP = function (s, p) {
  if (!p || typeof p !== 'object') return '';
  if (typeof p.wi === 'string' && own2(W, p.wi)) return p.wi;
  if (p.st === 'live' || p.st === 'young') {
    var ms = s && Array.isArray(s.mercs) ? s.mercs : [], i; if (p.m) for (i = 0; i < ms.length; i++) if (ms[i] && ms[i].id === p.m) return typeof ms[i].wi === 'string' && own2(W, ms[i].wi) ? ms[i].wi : '';
    var c = p.c != null && s && s.chars ? s.chars[p.c] : null; if (c && +c.id === +s.hero && c.ps && typeof c.ps.wi === 'string' && own2(W, c.ps.wi)) return c.ps.wi;
  }
  return '';
};
var noKidS = null;
function noKidP(p) { var id = DS.wiOfP(noKidS, p), w = id && W[id]; return w && w.con && w.con.noKid ? w : null; }
function lordPair(s) {
  var L = s && s.lin, P2 = L && L.P, ch = s && s.chars && s.chars[s.hero], hp = ch && ch.pid && P2 ? P2[ch.pid] : null, sp = hp && hp.sp ? P2[hp.sp] : null;
  return hp && sp ? { hp: hp, sp: sp, L: L } : null;
}
DS.wiNoKid = function (s) { var q = lordPair(s); noKidS = s; try { return q ? noKidP(q.hp) || noKidP(q.sp) : null; } finally { noKidS = null; } };
var by0 = DS.linBirthYear;
if (by0) DS.linBirthYear = function (s) {
  var w = null; try { w = DS.wiNoKid(s); } catch (x) { w = null; }
  if (!w) return by0.apply(this, arguments);
  try {
    var q = lordPair(s), key = Math.min(q.hp.id, q.sp.id) + ':' + Math.max(q.hp.id, q.sp.id), b = q.L.bd && q.L.bd[key], Y = (DS.AGE && DS.AGE.year) || 600, now = (s.cal && s.cal.t) || 0;
    if (b && b.w != null && isFinite(+b.w)) b.y = Math.max(b.y || 0, Math.floor((now - b.w) / Y));
  } catch (x) { if (DS.DEBUG) throw x; }
  return [];
};
var bb0 = DS.linBirthBlock;
if (bb0) DS.linBirthBlock = function (s, hpid) { var w = null; try { w = DS.wiNoKid(s); } catch (x) {} if (!w) return bb0.apply(this, arguments); var c = w.n.charCodeAt(w.n.length - 1), j = c >= 0xac00 && c <= 0xd7a3 && (c - 0xac00) % 28 ? '은' : '는'; return w.n + j + ' 아이를 낳지 못한다'; };
})();










var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var P = DS.Sim && DS.Sim.prototype, FX = DS.WI_FX2, CON = DS.WI_CON, keep = DS.wiKeep, pas = DS.wiPas;
if (!P || !FX || !CON || !keep || !pas) return;
var dist = DS.fpDist || function (a, b) { return Math.abs(a.x - b.x) + Math.abs(a.y - b.y); };
function foe(u, v) { return v.side !== u.side && v.side !== 'neutral'; }
function mates(sim, u) { return sim.units.filter(function (v) { return !v.dead && !v.veil && v.side === u.side && v.role !== 'shade'; }); }
function hitM(sim, u, v, m, e) { if (v.dead) return 0; var d = sim.calc(u, v, m, e.type || null, e.stat); sim.hurt(v, d, u, { type: e.type || u.dtype }); return d; }
function buffUp(sim, v, s, p, dur) { var ob = v.buffs[s]; if (ob && ob.p > p && ob.t > 2) return; v.buffs[s] = { p: p, t: dur }; sim.emit({ t: 'buff', id: v.id, s: s, p: p }); }

function since(sim) { return Math.max(0, (sim.t || 0) - (sim._wCbT != null ? sim._wCbT : 0)); }


CON.learn = function (sim, u) { var n = u._wiN || 0; return n <= 1 ? [0.75, '아직 서툴다'] : n >= 3 ? [1.2, '배운 만큼 세다'] : [1, '']; };
CON.tick = function (sim) { var s = since(sim); return s < 20 ? [1.2, '막 시작한 싸움'] : s > 60 ? [0.7, '시가가 다 탔다'] : [1, '']; };
CON.late = function (sim) { var k = 0.7 + 0.6 * Math.min(1, since(sim) / 40); k = Math.round(k * 100) / 100; return [k, k >= 1.1 ? '마법사가 왔다' : k <= 0.9 ? '아직 오는 중' : '']; };


var WISH = [{ k: 'hp', say: '지니: 모두 나아라!' }, { k: 'atk', say: '지니: 힘을 내라!' }, { k: 'hit', say: '지니: 한 번 더!' }];
FX.wWish = function (sim, u, e, T, pw, c, tgt, top, tiles, hits) {
  if (u.dead) return;
  var pool = WISH.slice(), got = [], n = Math.min(pool.length, e.n || 1);
  for (var i = 0; i < n; i++) got.push(pool.splice(Math.floor(sim.rand() * pool.length) % pool.length, 1)[0]);
  var vs = [], seen = {};
  (hits || []).concat(T || []).forEach(function (v) { if (!v.dead && foe(u, v) && !seen[v.id]) { seen[v.id] = 1; vs.push(v); } });
  got.forEach(function (w) {
    sim.say(u, w.say);
    if (w.k === 'hp') mates(sim, u).forEach(function (v) { sim.healSay(v, v.mhp / (v.hpK || 1) * (e.hp || 15) / 100 * pw); });
    else if (w.k === 'atk') mates(sim, u).forEach(function (v) { buffUp(sim, v, 'atk', e.atk || 25, 10); });
    else vs.forEach(function (v) { hitM(sim, u, v, (e.m || 1.2) * pw, e); });
  });
  sim.emit({ t: 'wiWish', id: u.id, ks: got.map(function (w) { return w.k; }) });
};
FX.wSummonAt = function (sim, u, e, T, pw, c) {
  if (u.dead || sim.result) return;
  var m = DS.MERCS && DS.MERCS[e.type || 'm_sword']; if (!m) return;
  var k = e.k || 0.5, pow = Math.max(u.atk || 0, u.mag || 0), out = [];
  for (var i = 0; i < (e.n || 2); i++) {
    var s = { side: u.side, role: 'summon', owner: u.id, type: e.type || 'm_sword', name: m.name, L: u.L, look: [e.type || 'm_sword', 1], hp: Math.round(u.mhp * (e.kh || k)), mp: 0, mmp: 0,
      atk: Math.round(pow * (e.ka || k)), mag: Math.round((u.mag || 0) * k), def: Math.round((u.def || 0) * (e.kd || k + 0.2)), res: Math.round((u.res || 0) * k), spd: m.spd, mv: m.mv, mt: m.mt,
      rng: m.rng.slice(), atkKind: m.atk, dtype: m.dtype, kind: m.kind, tags: (m.tags || []).slice(), life: e.dur || 10, x: c.x, y: c.y };
    if (u.side === 'enemy') { s.grp = u.grp; s.summoned = true; }
    s.mhp = s.hp;
    var nu = sim.add(s); if (nu) { nu.aggro = true; nu.gauge = 40; out.push(nu.id); }
  }
  if (out.length) sim.emit({ t: 'wiSummonAt', id: u.id, x: c.x, y: c.y, ids: out });
};
FX.wDoom = function (sim, u, e, T, pw) {
  var L = sim._wDmL || (sim._wDmL = []), dur = e.dur || 3;
  T.forEach(function (v) {
    if (v.dead || !foe(u, v)) return;
    var d = sim.calc(u, v, (e.m || 1.5) * pw, e.type || null, e.stat);
    L.push({ v: v, by: u, d: d, t: sim.t + dur, type: e.type || u.dtype || 'phys' });
    sim.emit({ t: 'wiDoom', id: v.id, by: u.id, dur: dur });
  });
};
var FOUR = { inf: 'def', pike: 'def', mar: 'def', cav: 'quick', fly: 'quick', arc: 'quick', cle: 'atk', sha: 'atk', mon: 'heal', mag: 'heal' };
var FOURM = { m_sword: 'def', m_pike: 'def', m_lancer: 'quick', m_archer: 'quick', m_templar: 'heal', m_sister: 'heal' };
var FOURS = ['atk', 'def', 'quick', 'heal'];
function fourOf(v) {
  var c = v.cls || ''; if (FOUR[c]) return FOUR[c];
  if (FOURM[v.type]) return FOURM[v.type];
  var h = 0, s = String(v.type || v.id || ''); for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return FOURS[Math.abs(h) % 4];
}
FX.wFour = function (sim, u, e, T, pw) {
  var p = e.p || 20, dur = e.dur || 12, n = 0;
  T.forEach(function (v) {
    if (v.dead || v.side !== u.side || v.role === 'shade') return;
    var k = fourOf(v); n++;
    if (k === 'heal') sim.healSay(v, v.mhp / (v.hpK || 1) * p / 100 * pw); else buffUp(sim, v, k, p, dur);
  });
  if (n) sim.emit({ t: 'wiFour', id: u.id, n: n });
};


var hurt0 = P.hurt;
P.hurt = function (v, dmg, src, o) {
  if (this._wOn && !v.dead && dmg > 0 && src && src !== v && !(o && (o.soft || o.hz))) { var pv = pas(v); if (pv && pv.hurtK) dmg = o && o.pool ? DS.tempoRound(o.pool,'hurtK',dmg*pv.hurtK) : Math.round(dmg * pv.hurtK); }
  return hurt0.apply(this, [v, dmg, src, o]);
};

var tick0 = P.tick;
P.tick = function (dt) {
  var r = tick0.apply(this, arguments);
  if (this.combat) { if (!this._wCb) { this._wCb = 1; this._wCbT = this.t; } } else if (this._wCb) this._wCb = 0;
  var L = this._wDmL;
  if (L && L.length) {
    var t = this.t, self = this;
    if (this.result) { this._wDmL = []; return r; }
    this._wDmL = L.filter(function (D) {
      if (D.v.dead || D.by.sky && D.by.dead) return false;      // 같은 틱의 앞선 폭발로 천마가 바뀐 경우
      if (D.t > t) return true;
      if (!self.result) { self.emit({ t: 'wiDoomEnd', id: D.v.id, by: D.by.id, v: Math.round(D.d) }); self.hurt(D.v, Math.max(1, Math.round(D.d)), D.by.dead ? null : D.by, { type: D.type, refl: true }); }
      return false;
    });
  }
  return r;
};
var sc0 = P.seqClear;
if (sc0) { P.seqClear = function () { this._wDmL = []; return sc0.apply(this, arguments); }; keep(P.seqClear, sc0); }
keep(P.hurt, hurt0); keep(P.tick, tick0);
})();



var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';

var book = {
  save: { name:'구출', cue:'내 말에 타!', text:'앞 3칸에 체력이 절반 이하인 동료가 멈춰 있고 그 뒤에 적이 있으면, 안전한 내 자리로 동료를 빼내고 대신 선다.' },
  bait: { name:'유인', cue:'잡아 봐!', text:'앞 2칸 안에 적이 있으면 길 위의 적을 도발하고, 적과 멀어지는 쪽으로 두 칸까지 빠진다.' },
  net: { name:'포위', cue:'퇴로를 막아!', text:'앞 3칸 안에 적이 옆으로 뭉치면 자리를 지키며 첫 적과 상하좌우를 친다. 가장 강한 적을 한 번 더 친다.' },
  split: { name:'전열 쪼개기', cue:'양옆을 갈라!', text:'두 칸 앞에서 적의 줄이 옆으로 퍼지면 앞 3칸과 가운데 양옆을 친다. 가운데로 파고들며 적을 양옆으로 민다.' },
  turn: { name:'꺾어 치기', cue:'고삐를 틀어!', text:'앞의 적을 지나 옆으로 꺾으면 더 많이 맞힐 수 있을 때, 남은 거리만큼 방향을 틀어 달린다.' }
};
DS.rideBook = book;
function style(w) {
  var sk=w.sk;
  if (w.cls!=='cav' || sk.tg!=='dir' || !sk.dash || sk.beats || sk.fall || sk.cast) return '';
  function has(t,s){ return sk.eff.some(function(e){ return e.t===t && (!s || e.s===s); }); }
  if (has('buff','shd') || sk.eff.some(function(e){return e.t==='gauge' && e.to==='ally';})) return 'save';
  if (has('taunt')) return 'bait';
  if (has('wTop')) return 'net';
  if (has('knock')) return 'split';
  return 'turn';
}
DS.WI_LIST.forEach(function(w){
  var k=style(w);
  if (!k) return;
  [false,true].forEach(function(aw){
    var sk=DS.SKILLS[DS.wiUlt(w.id,aw)];
    if (!sk || !sk.dash || sk.beats || sk.cast || sk.fall) return;
    sk.ride=k;
    sk.desc+=' 전법 · '+book[k].name+': '+book[k].text;
  });
});
function safe(sim,v,x,y) {
  var j=y*sim.w+x;
  return sim.pass(v.mt,x,y) && !sim.dz[v.side][j] && sim.kind[j]!=='lava';
}

DS.rideTiles = function(sim,u,S,line,plan) {
  if (u.side!=='ally' || u.arena || !line.length || u.veil) return line;
  var k=S.ride, dx=line[0][0]-u.x, dy=line[0][1]-u.y, first=0, i, a, v;
  function at(n,l){ return [u.x+dx*n-dy*l,u.y+dy*n+dx*l]; }
  function open(t){ return sim.inb(t[0],t[1]) && sim.pass(u.mt,t[0],t[1]); }
  function unit(t){ return sim.occ[t[1]*sim.w+t[0]]; }
  function foe(v){ return v && !v.dead && !v.veil && v.side==='enemy'; }
  function use(tiles,route,friend) {
    if (plan) { plan.kind=k; plan.route=route; plan.friend=friend; plan.dx=dx; plan.dy=dy; }
    return tiles;
  }
  for(i=0;i<line.length;i++) {
    if (!open(line[i])) break;
    v=unit(line[i]);
    if (foe(v)) { first=i+1; break; }
    if (k==='save' && i<3 && v && !a && !v.veil && (v.role==='cmd'||v.role==='merc') &&
        v.hp*2<=v.mhp && !v.order && !v.seq && sim.canSwap(u,v) && safe(sim,v,u.x,u.y) && safe(sim,u,v.x,v.y)) a=v;
  }
  if (!first) return line;
  if (k==='save') {
    if (!a || sim.units.some(function(f){return foe(f) && DS.fpDist(u,f)<=1;})) return line;
    return use(line,[],a);
  }
  if (k==='bait') return first<=2 ? use(line,[]) : line;
  var old=sim.victims(u,S,line);
  function score(tiles) {
    var foes=sim.victims(u,S,tiles);
    if (old.some(function(f){return f.role==='boss' && foes.indexOf(f)<0;})) return -1;
    return foes.length;
  }
  if (k==='turn') {
    var best=line, count=old.length;
    for(var sign=-1;sign<=1;sign+=2) {
      var path=line.slice(0,first);
      for (i=1;i<=S.len-first;i++) {
        var cell=at(first,i*sign);
        if (!open(cell)) break;
        path.push(cell);
      }
      var n=score(path);
      if(n>count){ best=path; count=n; }
    }
    return best===line ? line : use(best,best);
  }
  if (first>3) return line;
  var pivot=k==='net'?first:2, flanks=[at(pivot,-1),at(pivot,1)].filter(open);
  if (!flanks.some(function(t){ var f=unit(t); return foe(f) && old.indexOf(f)<0; })) return line;
  var core=k==='net'?[at(first,0),at(first-1,0),at(first+1,0)] : line.slice(0,3);
  if (k==='split' && !core.every(open)) return line;
  var sweep=core.filter(open).concat(flanks);
  return score(sweep)>=old.length ? use(sweep,k==='net'?[]:core) : line;
};

DS.rideTarget = function(sim,u,S) {
  var best=null, top=0;
  [[1,0],[0,1],[-1,0],[0,-1]].forEach(function(d) {
    var x=u.x+d[0], y=u.y+d[1], plan={}, tiles=sim.areaTiles(u,S,x,y,plan);
    var foes=sim.victims(u,S,tiles).filter(function(v){return v.side==='enemy';});
    if (!foes.length) return;
    var score=foes.length*2+(plan.kind?1:0)+(plan.friend?16:0)+(foes.some(function(v){return v.role==='boss';})?32:0);
    if (score>top) { best={x:x,y:y,kind:plan.kind}; top=score; }
  });
  return best;
};
DS.rideFinish = function(sim,u,plan,tiles) {
  var k=plan.kind, a=plan.friend, x=u.x, y=u.y;
  if(k==='save') {

    if (!a || !sim.canSwap(u,a) || sim.occ[a.y*sim.w+a.x]!==a || !safe(sim,a,x,y) || !safe(sim,u,a.x,a.y)) return;
    sim.unplace(a); sim.moveTo(u,a.x,a.y); a.x=x; a.y=y; sim.place(a);
    a.swapT=u.swapT=sim.t+.8; a.busy=Math.max(a.busy,.16); a.idle=false; a._stT=sim.t;
    sim.emit({t:'leap',id:a.id,x:x,y:y,back:1});
    sim.emit({t:'leap',id:u.id,x:u.x,y:u.y,dash:1});
  } else if (k==='bait') sim.hopBack(u,2);
  else if (plan.route.length) sim.dashTo(u,plan.route);
  sim.emit({t:'ride',id:u.id,kind:k,from:[x,y],to:[u.x,u.y],tiles:tiles,aid:a && a.id});
};
})();

;document.getElementById('firstLight').parts++;
