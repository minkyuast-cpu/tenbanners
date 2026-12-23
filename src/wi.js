// 전민 2.17.0 「위인」 본바탕: 필살기 등록 · 영웅관 모집(1% · 천장 100) · 겹치면 각성 · 저장 · 죽음 · 약점 배율 (화면 없이도 돈다)
// 표는 wi_data.js (DS.WI_LIST). 모습은 wi_art.js, 기술 연출은 wi_fx.js, 화면(소환 연출 · 도감 · 위인의 방)은 wi_ui.js.
// 저장 칸 (모두 없어도 된다 · DS.fixSave 가 고친다):
//   save.wi = { p: 천장 수(0~99), t: 모집 수, s: 씨앗, o: { id: { n: 만난 수, a: 각성 1, d: 쓰러진 수, live: 1, at: 쓰러진 곳 } }, h: [{ id, k, tm }] (최근 30) }
//   사람 줄(용병 m · 맹주 ch.ps · 가계도 P): wi = 위인 id, wa = 1 (각성) · 쓰러진 기록 f.wi / f.wa
// 모집: 영웅관(골드 · 모집권 · 전설 모집권)에서만 굴린다. 값없는 사람(DS.rollPerson · DS.pullMerc)과 가문을 고른 모집(opt.ch · opt.cls)은 굴리지 않는다.
//   맞으면 아직 없거나 쓰러진 위인이면 새 사람으로 온다 (그 병과의 가문이 비었으면 가주, 닫혔으면 가문을 연다, 아니면 막사).
//   살아 있는 위인이 또 나오면 각성(더 센 필살기 · 새 칭호 · 금빛 표식), 각성한 뒤에는 영웅 모집권 한 장.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var LIST = DS.WI_LIST || [], W = DS.WI || {};
DS.WI_P = { only: true, raw: 0.8, rate: 5, pity: 100, hi: 70, hiK: 1.15 };      // 5.29.0 only: 영웅관에는 위인만 온다 (주인 결정). rate · pity 는 only 가 꺼졌을 때의 옛 규칙 (봇 비교용)      // rate: %, pity: 이 수째에는 반드시, hi: 이 레벨을 넘으면 세기 × hiK (전설 필살기가 윗길로 바뀌는 때와 같다)
function own(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
function okId(id) { return typeof id === 'string' && own(W, id); }
DS.wiOk = okId;

// ── 필살기 등록: 'w_' + id (각성 'w_' + id + '_x') · 병과 칸(cls)이 없어 보통 필살기 뽑기에는 섞이지 않는다 ──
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

// ── 저장 기록 ──
// 씨앗: 저장에서 정한다 (Math.random 을 쓰면 다른 셈의 난수 차례가 밀린다)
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
// ── 5.27.0 찜하기 (save.wi.w: 위인 id 셋까지) ──
//   위인이 올 때(5% 또는 천장) p% 로 찜한 위인 가운데 올 수 있는 한 사람이 온다. 나머지는 예전처럼 모든 위인 가운데서 고른다.
//   온 위인은 찜에서 빠진다. 이미 각성해 함께 있는 위인은 찜할 수 없다 (와도 모집권 한 장뿐이라서).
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
// 먼저 풀고 다시 넣으면 두 번째 동작이 막혔을 때 원래 찜을 잃는다.
DS.wiWishReplace = function (s, old, id) {
  var ids = DS.wiWishes(s), i = ids.indexOf(old);
  if (i < 0 || ids.length !== DS.WI_WISH.max || ids.indexOf(id) >= 0 || DS.wiWishWhy(s, id)) return false;
  ids[i] = id;
  s.wi.w = ids;
  return true;
};
function unwish(R, id) { var a = wishFix(R), i = a.indexOf(id); if (i < 0) return false; a.splice(i, 1); if (a.length) R.w = a; else delete R.w; return true; }
function oRec(R, id) { var o = R.o[id]; if (!o || typeof o !== 'object') o = R.o[id] = { n: 0 }; return o; }
// 그 사람의 위인 id ('' = 아니다)
DS.wiOf = function (who) { return who && typeof who === 'object' && okId(who.wi) ? who.wi : ''; };
DS.wiAw = function (who) { return !!(DS.wiOf(who) && who.wa); };
DS.wiData = function (who) { var id = DS.wiOf(who); return id ? W[id] : null; };
// 살아 있는 그 위인: { m (부대원 줄) 또는 ps (맹주의 사람 줄), ch (든 가문) } 또는 null
function findLive(s, id) {
  var ms = Array.isArray(s.mercs) ? s.mercs : [], i, h = s.chars && s.chars[s.hero];
  if (h && h.ps && h.ps.wi === id) return { ps: h.ps, who: h.ps, ch: h, lord: 1 };
  for (i = 0; i < ms.length; i++) { var m = ms[i]; if (m && m.wi === id) return { m: m, who: m, ch: m.o && s.chars[m.o] ? s.chars[m.o] : null }; }
  return null;
}
DS.wiLive = findLive;
// 가계도 줄에도 적어 둔다 (장례 · 위인의 방이 읽는다)
function syncP(s, m) {
  var P = s && s.lin && s.lin.P, p = m && m.pid && P ? P[m.pid] : null;
  if (!p || typeof p !== 'object') return;
  if (m.wi) { p.wi = m.wi; if (m.wa) p.wa = 1; else delete p.wa; if (m.wo) p.wo = 1; else delete p.wo; }
}
DS.wiSyncP = syncP;
function hist(R, id, k, s) { R.h.push({ id: id, k: k, tm: Math.round(+s.time || 0) }); if (R.h.length > 30) R.h.splice(0, R.h.length - 30); }

// ── 사람을 위인으로 ──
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
// ── 5.36.0 (주인 결정): 맹주의 이름을 쓰지 않는다. 시작할 때 고른 병과의 위인 가운데 한 사람이 맹주가 된다 ──
//   DS.newSave 바로 뒤, 가계도 줄이 생기기 전에 부른다 (이름과 성별이 그 위인을 따른다). 돌려주는 것: 그 위인의 id ('' = 못 했다).
//   맹주도 다른 위인과 같다: 각성 전에는 능력 × DS.WI_P.raw, 같은 위인이 영웅관에 또 오면 각성한다.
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
// 굴림: 저장마다 정해진 수열 (넘겨받은 난수를 쓰지 않는다 · 다른 셈의 차례가 바뀌지 않게)
function roll(R) { return DS.hash2 ? DS.hash2(R.t, R.s % 100000, 217) : Math.random(); }
// 맞았을 때 고를 수 있는 위인: 새로 올 수 있는 이(그 병과의 가문 자리가 있다) + 살아 있는 이(각성 · 모집권)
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
// 5.33.0 (주인 결정): 이미 각성한 위인이 또 오면 모집권 대신 젊어진다. years 살만큼, min 살 아래로는 내려가지 않는다.
//   더 젊어질 수 없으면(이미 min 살 · 나이를 모르는 이) 0 을 돌려주고, 그때는 예전처럼 모집권 한 장이다.
//   나이는 맹주면 가문 줄(save.chars)에, 나머지는 사람 줄(save.mercs)에 있다 (태어난 때 by · 수명 ls). 가계도 줄의 by 도 함께 옮긴다.
DS.WI_YOUNG = { years: 10, min: 16 };
// 지금 젊어질 수 있는 해 (0 = 더 젊어질 수 없다)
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
  // 빈자리를 저절로 채운 순간엔 아직 임시 이름이다. 방금 생긴 출전 소식만 실제 이름으로 맞춘다.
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

// ── 칭호 ──
DS.wiTitle = function (who) { var w = DS.wiData(who); return w ? (who.wa ? w.at : w.t) : ''; };

// ── 죽음: 추모 기록 · 가계도 · 마지막 말 · 묘비 ──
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
// game.js keepLW 가 부른다: 위인이면 그 사람의 마지막 말
DS.wiLW = function (u, rec0) {
  var w = rec0 && DS.wiData(rec0); if (w) return w.lw;
  var s = DS.G && DS.G.save; if (!s || !u) return '';
  if (u.role === 'cmd' && u.ch === s.hero) { var h = s.chars[s.hero]; w = h && DS.wiData(h.ps); return w ? w.lw : ''; }
  if (u.bear) { var ms = s.mercs || []; for (var i = 0; i < ms.length; i++) if (ms[i].id === u.bear) { w = DS.wiData(ms[i]); return w ? w.lw : ''; } }
  return '';
};
// 장례 기록의 묘비 한 줄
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
// 맹주 자리를 이을 때: 사람 줄의 위인 칸이 맹주의 사람 줄로 따라간다
var ls0 = DS.linSucceed;
if (ls0) DS.linSucceed = function (s, chId, pick, opt) {
  var wm = [];
  try { (s && Array.isArray(s.mercs) ? s.mercs : []).forEach(function (m) { if (m && m.wi) { syncP(s, m); wm.push(m); } }); } catch (x) {}
  var r = ls0.apply(this, arguments);
  try {      // 2.24.0: 가계도 줄이 없던 위인은 이을 때 새 줄을 받는다 (m.pid) — 그 줄에도 위인 칸을 적어야 맹주가 되어도 모습 · 빛깔이 남는다
    wm.forEach(function (m) { syncP(s, m); });
    var h = s.chars[s.hero], p = h && h.pid && s.lin && s.lin.P ? s.lin.P[h.pid] : null;
    if (h && h.ps && p && okId(p.wi) && p.st === 'live') { h.ps.wi = p.wi; if (p.wa) h.ps.wa = 1; if (p.wo) h.ps.wo = 1; h.ps.ul = 'w_' + p.wi + (p.wa ? '_x' : ''); if (!h.ps.nk) h.ps.nk = p.wa ? W[p.wi].at : W[p.wi].t;
      // 2.24.0: 위인은 맹주가 되어도 제 이름 (「한울 2세」가 아니라 「김유신」) · 고른 호가 있으면 그 호
      if (r && h.name && h.name.indexOf(W[p.wi].n) < 0 && !(opt && opt.ho && opt.ho.k === 'free')) h.name = W[p.wi].n; }
  } catch (x) { if (DS.DEBUG) throw x; }
  return r;
};
// 살아 있다고 적힌 위인이 더는 없으면 쓰러진 것으로 (맹주가 되었다가 떠난 이 · 다른 길로 떠난 이)
DS.wiSync = function (s) {
  if (!s || !s.wi) return;
  var R = rec(s), P = (s.lin && s.lin.P) || {};
  Object.keys(R.o).forEach(function (id) {
    var o = R.o[id]; if (!o.live || findLive(s, id)) return;
    delete o.live; o.d = (o.d || 0) + 1;      // 5.36.0: 0 을 남기면 다음에 읽을 때 사라져 저장이 한 번 더 바뀐다 (맹주가 위인인 판이 흔해져 드러났다)
    for (var k in P) { var p = P[k]; if (p && p.wi === id && p.st !== 'live') { o.at = String((p.d && p.d.at) || o.at || '').slice(0, 16); if (!p.lw) p.lw = String(W[id].lw).slice(0, 24); } }
  });
};
// 도감 줄: 서른 사람 모두 { w, st: 'none' | 'live' | 'dead', a, n, d, at, who }
DS.wiDex = function (s) {
  var R = s && s.wi && typeof s.wi === 'object' ? s.wi : { o: {} }, O = R.o || {};
  return LIST.map(function (w) {
    var o = O[w.id] || null, L = s ? findLive(s, w.id) : null;
    return { w: w, st: L ? 'live' : o && o.n ? 'dead' : 'none', a: L ? !!L.who.wa : !!(o && o.a), aw: !!(L && L.who.wa), n: o ? o.n || 0 : 0, d: o ? o.d || 0 : 0, at: o ? o.at || '' : '', who: L };
  });
};
DS.wiAnec = function (w, s, i) { var n = ''; try { n = s && s.chars && s.chars[s.hero] ? DS.charName(s.chars[s.hero], s) : ''; } catch (x) { n = ''; } return String((w.an || [])[i] || '').replace(/\{맹주\}/g, n || '맹주'); };

// ── 저장 고치기 (모두 선택 칸 · 깨진 값은 지운다) ──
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
// 2.24.0 고치기: 2.23.0 까지는 가계도 줄이 없던 위인이 맹주 자리를 이으면 위인 칸을 잃었다 (필살기 이름 ul = 'w_<id>' 만 남았다).
//   그 맹주를 다시 위인으로 (모습 · 빛깔 · 도감) · 그때 쓰러진 것으로 잘못 센 한 번도 되돌린다.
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

// ── 약점과 기세: 필살기를 쓰는 그 순간의 배율 (엔진) ──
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
// k → [배율, 말 (기세 / 약점)]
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
  // 2.18 wi2: loot.js engReady 가 엔진 소스에서 fx 칸 이름(healUp 등)을 찾는다. 감싼 함수 밑의 본디 소스도 보이게 (field.js keepSrc 와 같다)
  [[P.cast, cast0], [P.resolve, res0]].forEach(function (a) { var w = a[0], o = a[1], mine = Function.prototype.toString.call(w); try { Object.defineProperty(w, 'toString', { value: function () { return String(o) + '\n' + mine; }, configurable: true, writable: true }); } catch (x) {} });
}
})();
