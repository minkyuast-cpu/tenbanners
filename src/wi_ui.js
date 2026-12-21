// 전민 2.17.0 「위인」 화면: 소환 연출 · 영웅관의 「위인까지 n번」 · 위인 도감 · 박물관 「위인의 방」 · 위인 테(등급 표)
//   소환 연출은 설정 「사건 연출」(보통 · 짧게 · 끔)과 「움직임 줄이기」를 따르고, 조용한 시험(DS.G.quiet)에서는 뜨지 않는다 (시험은 DS.wiCutForce).
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var W = DS.WI || {}, LIST = DS.WI_LIST || [];
// ── 박물관: 위인의 방 (데이터는 화면 없이도) ──
var md0 = DS.musData;
if (md0) DS.musData = function (s) {
  var D = md0.apply(this, arguments);
  try {
    if (D && D.rooms && s) {
      var rows = DS.wiDex(s).filter(function (r) { return r.st !== 'none'; }).map(function (r) { return { id: r.w.id, n: r.w.n, t: r.a ? r.w.at : r.w.t, cls: r.w.cls, st: r.st, a: r.a ? 1 : 0, q: r.w.q, lw: r.w.lw, ep: r.w.ep, at: r.at, era: r.w.era ? r.w.era.rg + ' · ' + r.w.era.age : '', who: r.who ? (r.who.m ? 'm' + r.who.m.id : 'c' + r.who.ch.id) : '' }; });
      if (rows.length) D.rooms.push({ k: 'wi', name: '위인의 방', rows: rows, all: LIST.length });      // 원수의 방처럼 채울 것이 생기면 (첫 위인이 오면) 열린다
    }
  } catch (x) { if (DS.DEBUG) throw x; }
  return D;
};
var U = DS.ui; if (!U || typeof document === 'undefined') return;
var G = DS.G, esc = U.esc, A = U.A;
function sv() { return G.save; }
function calm() { return !!(U.calm && U.calm()); }
function mode() { return DS.cineMode ? DS.cineMode() : 'full'; }
function lookOf(w, aw, px) { var nm = DS.dressName(DS.lookName(w.cls, 6), { x: w.look && w.look.sx === 'f' ? 'f' : 'm' }); return U.sprTag(DS.wiDressAdd(nm, w.id, aw), '', px || 3); }
function porOf(r, px) {
  var s = sv(), w = W[r.wi.id];
  try {
    if (r.wi.lord && s.chars[s.hero]) return U.charSpr(s.chars[s.hero], px);
    if (r.m && r.m.type && U.mercSpr) return U.mercSpr(r.m, px);
  } catch (x) {}
  return lookOf(w, r.m && r.m.wa, px);
}
var CLSN = function (c) { return (DS.CLASSES[c] || {}).name || ''; };
// ── 소환 연출 ──
DS.WI_CUT = { full: 6200, short: 3400, guard: 700 };
DS.wiCut = function (r, cb) {
  var done = function () { if (cb) { var f = cb; cb = null; f(); } };
  if (!r || !r.wi || !W[r.wi.id]) return done();
  if ((G.quiet && !DS.wiCutForce) || mode() === 'off') return done();
  var w = W[r.wi.id], k = r.wi.k, aw = k === 'up' || k === 'dup', md = mode(), cm = calm(), dur = md === 'short' || cm ? DS.WI_CUT.short : DS.WI_CUT.full;
  var head = k === 'up' ? '각성' : k === 'dup' ? '다시 만난 위인' : k === 'again' ? '돌아온 위인' : '위인이 왔다';
  var cr = ''; for (var i = 0; i < 7; i++) cr += '<i style="--i:' + i + '"></i>';
  var rays = ''; for (var j = 0; j < 12; j++) rays += '<i style="--i:' + j + '"></i>';
  var sub = k === 'dup' ? '영웅 모집권 한 장을 얻었다' : k === 'up' ? '필살기 「' + DS.SKILLS['w_' + w.id + '_x'].name + '」' : CLSN(w.cls) + ' · ' + (w.era ? w.era.rg + ' · ' + w.era.age : '');
  var html = '<div class="wicut' + (cm ? ' calm' : '') + (md === 'short' ? ' short' : '') + (aw ? ' aw' : '') + '" role="dialog" aria-label="' + esc(head + ' ' + w.n) + '">' +
    '<div class="wicbd"></div><div class="wiccr" aria-hidden="true">' + cr + '</div><div class="wicray" aria-hidden="true">' + rays + '</div>' +
    '<div class="wicin"><p class="wichd">' + esc(head) + '</p><div class="wicpor">' + porOf(r, 7) + '</div>' +
    '<div class="wictx"><small class="wict">' + esc(aw ? w.at : w.t) + '</small><b class="wicn">' + esc(w.n) + '</b><q class="wicq">' + esc(w.q) + '</q><p class="wics">' + esc(sub) + '</p></div></div>' +
    '<small class="wictap">누르면 닫힌다</small></div>';
  var o = U.overlay(html, 'modal wicutov'), t0 = performance.now(), tm = 0;
  U.hydrate(o);
  A(aw ? 'swell' : 'pullHi'); setTimeout(function () { if (o.isConnected) A('rare'); }, cm ? 0 : 520);
  if (DS.Audio && DS.Audio.duck) try { DS.Audio.duck(6, 1800); } catch (x) {}
  function end() { if (!o.isConnected) return; clearTimeout(tm); o.close(); }
  o.onclose = function () { clearTimeout(tm); done(); };
  o.addEventListener('click', function () { if (performance.now() - t0 < DS.WI_CUT.guard && !DS.wiCutForce) return; end(); });
  tm = setTimeout(end, dur);
  o.wiEnd = end;
  return o;
};
DS.wiCutEnd = function () { var o = document.querySelector('.wicutov'); if (o && o.wiEnd) o.wiEnd(); };
// ── 영웅관에서 위인이 나왔을 때 (ui.js pull 이 부른다) ──
DS.wiPullShow = function (r, cb) {
  var s = sv(), w = W[r.wi.id], k = r.wi.k; ids = null;
  var fin = function (msg) { if (msg) U.toast(msg, 3600); if (cb) cb(); };
  DS.wiCut(r, function () {
    if (k === 'up') return fin(U.josa(w.n, '이가') + ' 각성했다. 이제 「' + w.at + '」. 필살기가 「' + DS.SKILLS['w_' + w.id + '_x'].name + '」(으)로 바뀐다');
    if (k === 'dup') return fin(U.josa(w.n, '이가') + ' 또 찾아왔다. 이미 각성해서 영웅 모집권 한 장을 받았다');
    var ch = r.ch, cn = ch ? DS.flagName(ch.cls) : '';
    var note = r.role === 'open' ? '<b class="ok">새 가문</b> ' + DS.houseCrest(ch.cls, 14) + esc(cn) + ' <b>가주</b>' : r.role === 'bear' ? DS.houseCrest(ch.cls, 14) + esc(cn) + ' <b>가주</b>' : '<b>막사</b> <small>' + esc(ch ? CLSN(ch.cls) : '') + ', 같은 병과 가주가 떠나면 잇는다</small>';
    var msg = U.josa(w.n, '이가') + ' ' + (r.role === 'open' ? cn + '을 열었다' : r.role === 'bear' ? cn + '의 가주가 되었다' : '막사에 들었다') + '. 「' + w.q + '」';
    if (!U.showPull) return fin(msg);
    U.showPull([r.m], function () { if (r.role === 'open' && DS.houseOpenShow) DS.houseOpenShow(r, function () { fin(msg); }); else fin(msg); }, [note]);
  });
};
// ── 영웅관 한 줄: 위인까지 n번 · 도감 ──
DS.wiPityHtml = function (s) {
  if (!s) return '';
  var n = DS.wiPityLeft(s), got = DS.wiDex(s).filter(function (r) { return r.st !== 'none'; }).length;
  return '<p class="pity wipity"><b class="wipt">위인까지 ' + n + '번</b><small>한 번에 ' + DS.WI_P.rate + '%</small> <button class="lnk" data-widex="1">위인 도감 ' + got + '/' + LIST.length + ' ▸</button></p>';
};
document.addEventListener('click', function (e) { var b = e.target && e.target.closest && e.target.closest('[data-widex]'); if (!b) return; A('tap'); DS.wiDexOpen(b.dataset.widex !== '1' ? b.dataset.widex : ''); });
// ── 도감 ──
function stTxt(r) { return r.st === 'live' ? (r.aw ? '각성 · 함께 있다' : '함께 있다') : r.st === 'dead' ? '떠났다' : '아직 만나지 못했다'; }
function cardHtml(r) {
  var w = r.w, met = r.st !== 'none';
  return '<button class="wicard st-' + r.st + (r.aw ? ' aw' : '') + '" data-wiid="' + w.id + '"><span class="wipor">' + lookOf(w, r.aw, 2) + '</span><b>' + esc(met ? w.n : '???') + '</b><small>' + esc(met ? (r.a ? w.at : w.t) : CLSN(w.cls)) + '</small><i class="wist">' + esc(stTxt(r)) + '</i></button>';
}
function detailHtml(r, s) {
  var w = r.w, met = r.st !== 'none', S = DS.SKILLS['w_' + w.id], X = DS.SKILLS['w_' + w.id + '_x'];
  var h = '<div class="widet"><div class="widh"><span class="wipor big">' + lookOf(w, r.aw, 4) + '</span><div><small>' + esc((met ? (r.a ? w.at : w.t) : '아직 만나지 못한 위인') + ' · ' + CLSN(w.cls)) + '</small><b>' + esc(met ? w.n : '???') + '</b>' +
    '<em>' + esc(w.era ? w.era.rg + ' · ' + w.era.age : '') + '</em></div></div>';
  if (met || DS.WI_DAWN_IDS.indexOf(w.id) >= 0 || (DS.WI_PARODY_IDS && DS.WI_PARODY_IDS.indexOf(w.id) >= 0)) h += '<button class="btn wide" data-show-wi="' + w.id + '">기술 구경</button>';      // 5.11.0: 패러디 영웅도 만나기 전에 구경한다
  if (met) h += '<q class="wiq">' + esc(w.q) + '</q>';
  h += '<div class="wisk"><small>필살기</small><b>' + esc(S.name) + '</b><p>' + esc(w.sk.desc) + '</p><p class="wicon"><b>약점</b> ' + esc(w.con.d) + '</p></div>';
  h += '<div class="wisk aw' + (r.a ? ' on' : '') + '"><small>각성하면 (겹쳐 만나면)</small><b>' + esc(X.name) + '</b><p>' + esc((w.sk.aw && w.sk.aw.desc) || '') + '</p></div>';
  if (met) h += '<div class="wian"><small>이야기</small>' + [0, 1, 2].map(function (i) { return '<p>' + esc(DS.wiAnec(w, s, i)) + '</p>'; }).join('') + '</div>';
  if (r.st === 'dead') h += '<div class="wiend"><small>마지막 말</small><p>「' + esc(w.lw) + '」</p><small>묘비</small><p>' + esc(w.ep) + '</p>' + (r.at ? '<small>쓰러진 곳</small><p>' + esc(r.at) + '</p>' : '') + '</div>';
  if (r.n > 1) h += '<p class="hint sm">만난 수 ' + r.n + '번' + (r.d ? ', 떠난 수 ' + r.d + '번' : '') + '</p>';
  return h + '</div>';
}
DS.wiDexOpen = function (at) {
  var s = sv(); if (!s) return null;
  try { DS.wiSync(s); } catch (x) {}
  var rows = DS.wiDex(s), got = rows.filter(function (r) { return r.st !== 'none'; }).length, sel = at || '';
  function body() {
    var h = '<header class="wixh"><b>위인 도감</b><small>만난 위인 ' + got + '/' + rows.length + ' · 위인까지 ' + DS.wiPityLeft(s) + '번</small></header>';
    if (sel && W[sel]) { var r = rows.filter(function (x) { return x.w.id === sel; })[0]; h += '<button class="btn small wiback" data-wiback="1">◀ 목록</button>' + detailHtml(r, s); }
    else {
      h += '<p class="hint sm">영웅관에서 한 번에 ' + DS.WI_P.rate + '%로 찾아온다. ' + DS.WI_P.pity + '번 안에는 반드시 온다. 같은 위인이 또 오면 각성한다.</p>';
      Object.keys(DS.CLASSES).filter(function (c) { return !DS.CLASSES[c].master && LIST.some(function (w) { return w.cls === c; }); }).forEach(function (c) {
        h += '<h5 class="wigh">' + esc(CLSN(c)) + '</h5><div class="wigrid">' + rows.filter(function (r) { return r.w.cls === c; }).map(cardHtml).join('') + '</div>';
      });
    }
    return h + '<div class="pbtns"><button class="btn wide" data-close>닫기</button></div>';
  }
  var o = U.overlay('<div class="widex">' + body() + '</div>', 'wiov');
  function redraw() { var b = o.querySelector('.widex'); if (b) { b.innerHTML = body(); U.hydrate(o); var sh = o.querySelector('.sheet'); if (sh) sh.scrollTop = 0; } }
  U.hydrate(o);
  o.addEventListener('click', function (e) {
    var show = e.target.closest('[data-show-wi]'); if (show) { DS.skillHall(show.dataset.showWi); return; }
    var c = e.target.closest('[data-wiid]'); if (c) { A('tap'); sel = c.dataset.wiid; redraw(); return; }
    if (e.target.closest('[data-wiback]')) { A('tap'); sel = ''; redraw(); }
  });
  return o;
};
// ── 박물관 방 ──
DS.wiRoomHtml = function (R, s) {
  var h = '<div class="muswall"><div class="musplq"><b>위인의 방</b><small>우리 연맹을 거쳐 간 이름난 이들 ' + R.rows.length + '/' + R.all + '</small></div>';
  if (!R.rows.length) h += '<p class="musq">아직 위인이 오지 않았다. 영웅관에서 가끔 찾아온다.</p>';
  else h += '<div class="wimus">' + R.rows.map(function (r) {
    var w = W[r.id], spr = '';
    try { if (r.who && r.who.charAt(0) === 'c' && s.chars[+r.who.slice(1)]) spr = U.charSpr(s.chars[+r.who.slice(1)], 3); else if (r.who) { var m = (s.mercs || []).filter(function (x) { return 'm' + x.id === r.who; })[0]; if (m && U.mercSpr) spr = U.mercSpr(m, 3); } } catch (x) { spr = ''; }
    if (!spr) spr = lookOf(w, r.a, 3);
    return '<div class="wimc st-' + r.st + (r.a ? ' aw' : '') + '"><span class="musface' + (r.st === 'dead' ? ' dead' : '') + '">' + spr + '</span><div><small>' + esc(r.t) + '</small><b>' + esc(r.n) + '</b><em>' + esc(r.era) + '</em>' +
      '<q>' + esc(r.st === 'dead' ? r.lw : r.q) + '</q>' + (r.st === 'dead' ? '<i class="wiep">' + esc(r.ep) + '</i>' : '') + '</div></div>';
  }).join('') + '</div>';
  return h + '</div><div class="musfloor"><button class="btn small" data-widex="1">위인 도감 보기</button></div>';
};
// ── 위인 테: 초상(data-gp)과 그 곁의 등급 표 · 이름에 위인 빛깔 (빨강) ──
//   2.24.0: 부르는 순간만이 아니라 어디서나 빨강 — 막사 · 맹주 · 쓰러진 이(추모 기록) · 가계도 사람 줄. 테는 그릴 때 바로 (DS.gfr), 등급 표와 이름은 뒤에서 한 번 더 훑는다.
DS.WI_COL = '#ff6f61';
var GOLD = {}; try { GOLD[String(DS.GRADES[5].col).toLowerCase()] = 1; } catch (x) {}
GOLD['#f0b64a'] = 1; GOLD['#f6c65a'] = 1; GOLD['#f6cf57'] = 1; GOLD['#d8b450'] = 1;
var scanT = 0, ids = null, idsAt = 0, idsS = null;
function wiIds() {
  var s = sv(), h0 = s && s.chars && s.chars[s.hero], sig = s ? [(s.mercs || []).length, (s.fallen || []).length, s.hero, h0 && h0.ps ? (h0.ps.wi || '') + (h0.ps.wa || '') : '', s.wi && s.wi.t, s.wi && s.wi.h && s.wi.h.length ? JSON.stringify(s.wi.h[s.wi.h.length - 1]) + s.wi.h.length : ''].join(':') : '';
  if (ids && idsS === s && idsAt === sig) return ids;      // 사람이 들고 날 때 · 맹주가 바뀔 때 · 위인을 부를 때 다시 센다
  var o = {}; idsAt = sig; idsS = s;
  if (s) {
    var P = s.lin && s.lin.P && typeof s.lin.P === 'object' ? s.lin.P : {}, k;
    for (k in P) { var p = P[k]; if (p && p.wi && W[p.wi]) { o['p' + p.id] = p.wa ? 2 : 1; if (p.m) o['m' + p.m] = p.wa ? 2 : 1; } }
    (Array.isArray(s.fallen) ? s.fallen : []).forEach(function (f) { if (f && f.wi && W[f.wi] && f.id != null) o['m' + f.id] = f.wa ? 2 : 1; });
    (s.mercs || []).forEach(function (m) { if (m && m.wi && W[m.wi]) o['m' + m.id] = m.wa ? 2 : 1; });
    var h = s.chars && s.chars[s.hero]; if (h && h.ps && h.ps.wi && W[h.ps.wi]) o['c' + h.id] = h.ps.wa ? 2 : 1;
  }
  return (ids = o);
}
DS.wiKeyOf = function (key) { return key ? wiIds()[String(key)] || 0 : 0; };
DS.wiKeyFlush = function () { ids = null; };
// 테를 그릴 때: 사람 열쇠(o.who)가 위인이면 처음부터 빨간 테
var gc0 = DS.gfrCls;
if (gc0) DS.gfrCls = function (g, o) { var r = gc0.apply(this, arguments); try { var v = o && (o.wi || (o.who ? wiIds()[String(o.who)] : 0)); if (v && /\bg5\b/.test(r)) r += ' wi' + (v === 2 ? ' wia' : ''); } catch (x) {} return r; };
function boxOf(e) { return e.closest('.pcard2, .row, .mrow, .card, li, .mi, .bnr, .hcard, button, .chead, .xk, .lgcb, .fcard, .shead') || e.parentElement; }
function redName(box) {
  var bs = box.querySelectorAll('b[style*="color"], i[style*="color"]');
  for (var j = 0; j < bs.length; j++) { var c = String(bs[j].style.color || ''), hx = c; var m = /rgb\((\d+),\s*(\d+),\s*(\d+)\)/.exec(c); if (m) hx = '#' + [m[1], m[2], m[3]].map(function (n) { return ('0' + (+n).toString(16)).slice(-2); }).join(''); if (GOLD[hx.toLowerCase()]) bs[j].style.color = DS.WI_COL; }
}
function scan() {
  scanT = 0;
  var I = wiIds(), any = false, k; for (k in I) { any = true; break; }
  var els = document.querySelectorAll(any ? '[data-gp]' : '.gfr.wi');
  for (var i = 0; i < els.length; i++) {
    var e = els[i], v = I[e.getAttribute('data-gp')];
    if (v && e.classList.contains('g5')) {
      if (!e.classList.contains('wi')) e.classList.add('wi');
      e.classList.toggle('wia', v === 2);
      var box = boxOf(e);
      if (box) {
        var b = box.querySelector('.gbdg.g5'); if (b && !b.classList.contains('wi')) { b.classList.add('wi'); b.textContent = '위인'; b.setAttribute('aria-label', '등급 위인'); }
        if (box.classList.contains('pcard2') && box.classList.contains('g5')) box.classList.add('wi');
        var pc = e.closest('.pcard2.g5'); if (pc) pc.classList.add('wi');
        redName(box);
      }
    } else if (e.classList.contains('wi') && !v) e.classList.remove('wi', 'wia');
  }
}
DS.wiScan = scan;
if (typeof MutationObserver !== 'undefined') {
  var mo = new MutationObserver(function () { if (!scanT) scanT = setTimeout(scan, 250); });
  var boot = function () { var app = document.getElementById('app') || document.body; if (app) mo.observe(app, { childList: true, subtree: true }); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
}
})();
