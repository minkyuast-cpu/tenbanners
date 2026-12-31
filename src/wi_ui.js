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
function heroName(w, aw) {
  var nm = DS.dressName(DS.lookName(w.cls, 6), { x: w.look && w.look.sx === 'f' ? 'f' : 'm' });
  return DS.wiDressAdd(nm, w.id, aw);
}
function lookOf(w, aw, px) { return U.sprTag(heroName(w,aw), '', px); }
// 작은 그림은 목록에 붙어 있는 동안만 쓴다. 큰 그림은 보고 있는 한 사람만 원화에서 그린다.
function exhibit(box, w, aw, large) {
  var frame = box.querySelector('.wipor'), c = DS.heroPlate && DS.heroPlate(heroName(w,aw),large ? 384 : (window.devicePixelRatio > 1 ? 160 : 128));
  if (!c) { frame.innerHTML = lookOf(w,aw,large ? 7 : 4); U.hydrate(frame); return; }
  c.className = 'px toon art exhibit';
  c.__tf = 1; // 이미 큰 그림이다. 창의 자동 초상 변환(view.js)을 거치지 않는다.
  c.setAttribute('aria-hidden','true');
  frame.replaceChildren(c);
}
function porOf(r, px) {
  var s = sv(), w = W[r.wi.id];
  try {
    if (r.wi.lord && s.chars[s.hero]) return U.charSpr(s.chars[s.hero], px);
    if (r.m && r.m.type && U.mercSpr) return U.mercSpr(r.m, px);
  } catch (x) {}
  return lookOf(w, r.m && r.m.wa, px);
}
U.wiPor = porOf;
var CLSN = function (c) { return (DS.CLASSES[c] || {}).name || ''; };
// 특색 한 줄 (wi_stats.js 가 숫자에서 짓는다)
function traitTxt(w) { return DS.wiTrait ? DS.wiTrait(w.id) : ''; }
function traitHtml(w) { var t = traitTxt(w); return t ? '<p class="witrait"><b>특색</b> ' + esc(t) + '</p>' : ''; }
// ── 소환 연출 ──
DS.WI_CUT = { full: 6200, short: 3400, guard: 700 };
DS.wiCut = function (r, cb) {
  var done = function () { if (cb) { var f = cb; cb = null; f(); } };
  if (!r || !r.wi || !W[r.wi.id]) return done();
  if ((G.quiet && !DS.wiCutForce) || mode() === 'off') return done();
  var w = W[r.wi.id], k = r.wi.k, aw = k === 'up' || k === 'dup', md = mode(), cm = calm(), dur = md === 'short' || cm ? DS.WI_CUT.short : DS.WI_CUT.full;
  var wish = !!r.wi.wish && (k !== 'dup' || !!r.wi.young);
  var head = k === 'up' ? (wish ? '찜한 위인 각성' : '각성') : k === 'dup' ? (wish ? '찜한 위인이 젊어졌다' : '다시 만난 위인') : wish ? '찜한 위인이 왔다' : k === 'again' ? '돌아온 위인' : '위인이 왔다';
  var cr = ''; for (var i = 0; i < 7; i++) cr += '<i style="--i:' + i + '"></i>';
  var rays = ''; for (var j = 0; j < 12; j++) rays += '<i style="--i:' + j + '"></i>';
  var sub = k === 'dup' ? (r.wi.young ? r.wi.young + '살 젊어졌다. 이제 ' + r.wi.age + '살' : '영웅 모집권 한 장을 얻었다') : k === 'up' ? (r.wi.gain ? '능력 +' + r.wi.gain + '% · ' : '') + '필살기 「' + DS.SKILLS['w_' + w.id + '_x'].name + '」' : CLSN(w.cls) + ' · ' + (w.era ? w.era.rg + ' · ' + w.era.age : '');
  var html = '<div class="wicut' + (cm ? ' calm' : '') + (md === 'short' ? ' short' : '') + (aw ? ' aw' : '') + (wish ? ' wish' : '') + '" role="dialog" aria-label="' + esc(head + ' ' + w.n) + '">' +
    '<div class="wicbd"></div><div class="wiccr" aria-hidden="true">' + cr + '</div><div class="wicray" aria-hidden="true">' + rays + '</div>' +
    '<div class="wicin"><p class="wichd">' + esc(head) + '</p><div class="wicpor">' + porOf(r, 7) + '</div>' +
    '<div class="wictx"><small class="wict">' + esc(aw ? w.at : w.t) + '</small><b class="wicn">' + esc(w.n) + '</b><q class="wicq">' + esc(w.q) + '</q><p class="wics">' + esc(sub) + '</p>' + (aw ? '' : '<p class="wics witrait">' + esc('특색 · ' + traitTxt(w)) + '</p>') + '</div></div>' +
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
    if (k === 'up' && DS.wiAwakeShow && (!G.quiet || DS.wiCutForce) && mode() !== 'off') return DS.wiAwakeShow(r, function () { fin(U.josa(w.n, '이가') + ' 각성했다.' + (r.wi.gain ? ' 능력 +' + r.wi.gain + '%' : '')); });
    if (k === 'up') return fin((r.wi.wish ? '찜한 ' : '') + U.josa(w.n, '이가') + ' 각성했다. ' + (r.wi.gain ? '능력 +' + r.wi.gain + '%. ' : '') + '이제 「' + w.at + '」. 필살기가 「' + DS.SKILLS['w_' + w.id + '_x'].name + '」(으)로 바뀐다');
    if (k === 'dup') return fin((r.wi.wish && r.wi.young ? '찜한 ' : '') + U.josa(w.n, '이가') + ' 또 찾아왔다. ' + (r.wi.young ? r.wi.young + '살 젊어졌다. 이제 ' + r.wi.age + '살이다' : '이미 각성해서 영웅 모집권 한 장을 받았다'));
    var ch = r.ch, cn = CLSN(w.cls), sk = DS.SKILLS[DS.wiUlt(w.id,false)];
    var field = ch && s.party.indexOf(ch.id) >= 0 && DS.bearer(s,ch,true) === r.m;
    var where = r.role === 'sb' ? '막사 대기' : (field ? '출전' : '대기') + (r.role === 'open' ? ' · 장비 없음' : ' · 자리 물려받음');
    var msg = (r.wi.wish ? '찜한 ' : '') + U.josa(w.n,'이가') + ' ' + (r.role === 'sb' ? '막사에 들었다' : '합류했다') + '. 「' + w.q + '」';
    var o = U.overlay('<section class="ink-join"><div class="ink-body">' +
      DS.wiPortrait(w,porOf(r,5),w.t,cn + ' · ' + DS.pL(r.m) + '레벨') +
      '<h2>' + esc(r.role === 'open' ? '새 병과 합류' : k === 'again' ? '다시 만난 동료' : '새 동료') + '<span>' + esc(where) + '</span></h2>' +
      '<p class="ink-moment">' + esc(DS.wiMoment(w)) + '</p><article>' + (DS.ultStageHtml ? DS.ultStageHtml(w.id, false) : '') + '<strong>필살기 · ' + esc(sk.name) + '</strong><p>' + esc(DS.wiSkillText(sk)) +
      '</p><p class="ink-con">' + esc(w.con.d) + '</p></article><div class="ink-vs">같은 병과 기본 능력과 비교</div>' +
      DS.wiDeltas(w) + '<div class="ink-traits">' + U.arrivalStats(r.m) + '</div></div>' +
      '<footer><button class="btn" data-widex="' + w.id + '">위인 도감</button><button class="btn gold" data-close>확인</button></footer></section>', 'modal center pullov ink-ov');
    U.hydrate(o); if (DS.ultStageRun) DS.ultStageRun(o);
    o.onclose = function () {
      if (o.ulStage) o.ulStage.stop();
      if (r.reopen && DS.houseOpenShow) DS.houseOpenShow(r,function () { fin(msg); });
      else fin(msg);
    };
  });
};
// 6.5.0 각성: 바뀐 필살기를 그 자리에서 보여 준다
DS.wiAwakeShow = function (r, cb) {
  var w = W[r.wi.id], was = DS.SKILLS[DS.wiUlt(w.id, false)], now = DS.SKILLS[DS.wiUlt(w.id, true)], s = sv(), lv = r.wi.lord ? (s.chars[s.hero] || {}).L : r.m ? DS.pL(r.m) : 0;
  var o = U.overlay('<section class="ink-join ink-awake"><div class="ink-body">' +
    DS.wiPortrait(w, porOf(r, 5), w.at, CLSN(w.cls) + (lv ? ' · ' + lv + '레벨' : '')) +
    '<h2>' + (r.wi.wish ? '찜한 위인 각성' : '각성') + '<span>' + (r.wi.gain ? '능력 +' + r.wi.gain + '%' : '') + '</span></h2>' +
    '<article>' + (DS.ultStageHtml ? DS.ultStageHtml(w.id, true) : '') + '<p class="ulwas"><s>' + esc(was.name) + '</s><i aria-hidden="true">▸</i><strong>' + esc(now.name) + '</strong></p><p>' + esc(DS.wiSkillText(now)) + '</p></article></div>' +
    '<footer><button class="btn" data-widex="' + w.id + '">위인 도감</button><button class="btn gold" data-close>확인</button></footer></section>', 'modal center pullov ink-ov');
  U.hydrate(o); if (DS.ultStageRun) DS.ultStageRun(o);
  o.onclose = function () { if (o.ulStage) o.ulStage.stop(); if (cb) cb(); };
  return o;
};
// ── 5.31.0 열 번 모집의 결과: 가장 반가운 한 사람의 장면 뒤에 열 사람을 한 장에 ──
//   반가운 차례: 찜한 위인 → 각성 → 처음 만난 위인. 장면은 한 번만 (열 번을 다 보이면 길다).
function tenRank(r) { var k = r.wi.k; return (r.wi.wish ? 8 : 0) + (k === 'up' ? 4 : k === 'new' ? 2 : k === 'again' ? 1 : 0); }
DS.wiTenShow = function (rs, cb) {
  rs = (rs || []).filter(function (r) { return r && r.wi && W[r.wi.id]; });
  var done = function () { if (cb) { var f = cb; cb = null; f(); } };
  if (!rs.length) return done();
  ids = null;
  var best = rs.slice().sort(function (a, b) { return tenRank(b) - tenRank(a); })[0];
  var n = { 'new': 0, again: 0, up: 0, dup: 0 }, wish = 0, open = 0;
  var yg = 0;      // 5.33.0: 각성한 위인이 또 와서 젊어진 수
  rs.forEach(function (r) { n[r.wi.k] = (n[r.wi.k] || 0) + 1; if (r.wi.wish) wish++; if (r.role === 'open') open++; if (r.wi.young) yg++; });
  var sum = [n['new'] + n.again ? '새로 온 위인 ' + (n['new'] + n.again) + '명' : '', n.up ? '각성 ' + n.up + '명' : '', yg ? '젊어진 위인 ' + yg + '명' : '', n.dup - yg > 0 ? '모집권 ' + (n.dup - yg) + '장' : '', open ? '새 병과 ' + open + '종' : ''].filter(Boolean).join(' · ');
  function sheet() {
    var marked = [];
    var h = '<div class="result ten r26"><h2>' + (rs.length >= 10 ? '열 사람이 왔다' : rs.length + '명이 왔다') + '</h2><p class="dim tensum">' + esc(sum) + '</p><div class="tenlist">' + rs.map(function (r, i) {
      var w = W[r.wi.id], k = r.wi.k, ch = r.ch;
      var where = k === 'up' || k === 'dup' ? '함께 있다' : r.role === 'open' ? '합류' : r.role === 'bear' ? '교대' : '막사';
      // 열 명이 한꺼번에 왔을 때, 가주 중 실제로 싸우러 나가는 사람만 짚는다.
      var on = ch && marked.indexOf(ch.id) < 0 && sv().party.indexOf(ch.id) >= 0 &&
        (ch.id === sv().hero ? ch.ps : DS.bearer(sv(), ch, 1)) === r.m;
      if (on) { marked.push(ch.id); where = '출전'; }
      var tag = k === 'up' ? '각성' + (r.wi.gain ? ' +' + r.wi.gain + '%' : '') : k === 'dup' ? (r.wi.young ? r.wi.young + '살 젊어짐' : '모집권 1장') : k === 'again' ? '다시' : '새로';
      return '<button type="button" class="tenrow k-' + k + (on ? ' ten-on' : '') + (r.wi.wish ? ' wish' : '') + (r.wi.young ? ' yg' : '') + '" data-widex="' + w.id + '" style="--i:' + i + '"><i class="tenpor">' + porOf(r, 2) + '</i><span class="tentx"><b>' + esc(w.n) + '</b><small>' + esc(CLSN(w.cls) + ' · ' + where) + '</small></span><span class="ink-ten">' + esc(DS.SKILLS[DS.wiUlt(w.id,k === 'up' || k === 'dup')].name) + '</span>' +
        '<em class="tentag">' + (r.wi.wish ? '<u>찜</u>' : '') + esc(tag) + '</em></button>';
    }).join('') + '</div><div class="pbtns"><button class="btn gold wide" data-close>확인</button></div></div>';
    var o = U.overlay(h, 'modal center pullov tenov');
    U.hydrate(o); A('pullHi'); if (wish || n.up) setTimeout(function () { if (o.isConnected) A('rare'); }, 260);
    o.onclose = function () { U.toast(sum, 3200); done(); };
    return o;
  }
  if ((G.quiet && !DS.wiCutForce) || mode() === 'off') return sheet();
  if (DS.heroWalk) { DS.heroWalk(rs, function () { sheet(); }); return; }      // 7.8.0: 한 명씩 넘겨 보고, 끝에 한 장으로 모아 본다
  DS.wiCut(best, function () { sheet(); });
};
// ── 영웅관 한 줄: 위인까지 n번 · 도감 ──
DS.wiPityHtml = function (s) {
  if (!s) return '';
  var n = DS.wiPityLeft(s), got = DS.wiDex(s).filter(function (r) { return r.st !== 'none'; }).length, wn = DS.wiWishes(s).length;
  if (DS.WI_P.only) return '<p class="pity wipity">' + (wn ? '<b class="wipt">찜한 위인까지 ' + n + '번</b><small>한 번에 ' + DS.WI_WISH.p + '% · 찜 ' + wn + '명</small>' : '<small>도감에서 찜해 두면 그 위인이 더 잘 온다</small>') + ' <button class="lnk" data-widex="1">위인 도감 ' + got + '/' + LIST.length + ' ▸</button></p>';
  return '<p class="pity wipity"><b class="wipt">위인까지 ' + n + '번</b><small>한 번에 ' + DS.WI_P.rate + '%' + (DS.wiWishes(s).length ? ' · 찜 ' + DS.wiWishes(s).length + '명' : '') + '</small> <button class="lnk" data-widex="1">위인 도감 ' + got + '/' + LIST.length + ' ▸</button></p>';
};
document.addEventListener('click', function (e) { var b = e.target && e.target.closest && e.target.closest('[data-widex]'); if (!b) return; A('tap'); DS.wiDexOpen(b.dataset.widex !== '1' ? b.dataset.widex : ''); });
// ── 도감 ──
function stTxt(r) { return r.st === 'live' ? (r.aw ? '각성 · 함께 있다' : '함께 있다') : r.st === 'dead' ? '떠났다' : '아직 만나지 못했다'; }
// 5.30.0 (주인 결정): 모든 위인의 이름과 얼굴과 기술을 도감에서 미리 볼 수 있다. 첫 화면의 「기술 구경」을 걷고 도감이 그 자리를 맡는다.
//   예전에는 새벽 · 패러디 묶음만 미리 볼 수 있었고, 옛 묶음 100명(루피, 고죠, 이순신 …)은 만나기 전에는 「???」였다.
function canShow(r) { return !!(r && r.w); }
// 영웅관을 다시 열지 않아도, 도감에서 돌아온 바로 그 자리에서 명단을 확인한다.
function wishRows(s) {
  var ids = DS.wiWishes(s), rows = ids.length ? DS.wiDex(s) : [];
  return ids.map(function (id) { return rows.filter(function (r) { return r.w.id === id; })[0]; });
}
function wishName(r) { return canShow(r) ? r.w.n : '???'; }
function wishLabel(s) {
  var rows = wishRows(s);
  return '<b>찜 ' + rows.length + '/' + DS.WI_WISH.max + '</b><em>' +
    (rows.length ? esc(rows.map(wishName).join(' · ')) : '먼저 위인을 골라 두세요') + '</em><i aria-hidden="true">›</i>';
}
DS.wiWishBar = function (s) {
  return '<button type="button" class="wishbar" data-wishbar>' + wishLabel(s) + '</button>';
};
function saveWishes(s, changed, text) {
  U.persist();
  document.querySelectorAll('.mercs:not(.ghost) .wipity').forEach(function (el) { el.outerHTML = DS.wiPityHtml(s); });
  document.querySelectorAll('.mercs:not(.ghost) [data-wishbar]').forEach(function (el) { el.innerHTML = wishLabel(s); });
  if (changed) changed(text);
  if (!G.saveFailAt && !document.querySelector('.wktrail:not(.ghost)')) U.toast(text, 2200);
}
function wishFace(s, r) {
  var w = r.w;
  if (!canShow(r)) return '<i>?</i><span>아직 모르는 위인</span>';
  var room = r.aw && DS.wiYoungRoom(s,w.id), age = room && DS.wiAgeOf(s,w.id);
  var goal = r.aw ? (room ? age+'살 → '+(age-room)+'살' : '각성 완료') : r.st === 'live' ? '각성' : r.st === 'dead' ? '재회' : '첫 만남';      // 5.35.0: 각성한 위인을 찜하면 또 올 때 젊어진다
  var work = r.st !== 'live' && DS.wbWorkOf(w.id);
  var last = work && DS.wbMine(s, work).length === work.need - 1;
  return '<i>' + lookOf(w, r.aw, 2) + '</i><span><b>' + esc(w.n) + '</b><small>' + esc(CLSN(w.cls)) + ' · ' + goal + '</small>' +
    (last ? '<small class="wishbond">오면 ' + esc(work.n) + ' 인연 완성</small>' : '') + '</span>';
}
// 네 번째 사람을 고를 때도 한 칸만 바꾼다. 취소하거나 명단이 바뀌면 아무도 풀지 않는다.
function wishBoard(s, opener, next, changed) {
  var rows = wishRows(s), ids = DS.wiWishes(s);
  var h = '<header class="sh"><h3>' + (next ? '누구 대신 찜할까요?' : '찜한 위인') + '</h3><span>' + ids.length + '/' + DS.WI_WISH.max + '</span></header>' +
    '<div class="sb">' + (next ? '<div class="wishnew">' + wishFace(s, next) + '<strong>새로 찜</strong></div>' :
      (DS.WI_P.only ? '<p>한 번 부를 때 ' + DS.WI_WISH.p + '% 확률로 찜한 후보 중 한 명이 와요. ' + DS.WI_WISH.pity + '번 안에는 꼭 와요. 나머지는 찜한 사람을 포함한 전체 후보에서 골라요.</p>' :
      '<p>위인이 올 때 ' + DS.wiWishP() + '% 확률로 찜한 후보 중 한 명을 골라요. 나머지는 찜한 사람을 포함한 전체 후보에서 골라요.</p>')) +
    '<div class="wishslots">' + rows.map(function (r, i) {
      var action = next ? '교체' : '찜 풀기';
      return '<button type="button" data-wishslot="' + i + '">' + wishFace(s, r) + '<strong>' + action + '</strong></button>';
    }).join('') + '</div></div><div class="sfoot' + (next ? '' : ' two') + '"><button class="btn" data-close>' + (next ? '취소' : '닫기') + '</button>' +
    (next ? '' : '<button class="btn gold" data-wishfind>도감에서 고르기</button>') + '</div>';
  var o = U.overlay(h, 'wishboard');
  U.hydrate(o);
  o.querySelector('[data-close]').focus({preventScroll:true});
  o.onclose = function () { if (opener.isConnected) opener.focus({preventScroll:true}); };
  o.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!o.isConnected || !b || (e.isTrusted && performance.now() - o.born < 250)) return;
    if (b.hasAttribute('data-wishfind')) { o.close(); DS.wiDexOpen('', true); return; }
    if (!b.hasAttribute('data-wishslot')) return;
    var i = Number(b.dataset.wishslot), old = ids[i];
    o.close();
    if (s !== sv() || G.saveStale || DS.wiWishes(s).join() !== ids.join() || !old ||
        (next && !DS.wiWishReplace(s, old, next.w.id))) {
      U.toast('명단이 바뀌었어요. 다시 확인해 주세요.'); return;
    }
    if (!next) DS.wiWishToggle(s, old);
    saveWishes(s, changed, next ? wishName(rows[i]) + ' 대신 ' + U.josa(next.w.n, '을를') + ' 찜했다' : U.josa(wishName(rows[i]), '을를') + ' 찜에서 풀었다');
  });
}
function toggleWish(s, r, opener, changed) {
  if (!r || !canShow(r) || s !== sv() || G.saveStale) return;
  var res = DS.wiWishToggle(s, r.w.id);
  if (res.full) { wishBoard(s, opener, r, changed); return; }
  if (res.why) { U.toast(res.why, 2600); return; }
  saveWishes(s, changed, U.josa(r.w.n, '을를') + (res.on ? ' 찜했다 (' + res.n + '/' + DS.WI_WISH.max + ')' : ' 찜에서 풀었다'));
}
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-wishbar]'), s = sv();
  if (!b || !s) return;
  if (DS.wiWishes(s).length) wishBoard(s, b);
  else DS.wiDexOpen('', true);
});
function compact(t) { return t.toLowerCase().replace(/\s+/g, ''); }
function ridingOf(w) {
  var k = DS.SKILLS[DS.wiUlt(w.id,false)].ride;
  return k && DS.rideBook[k];
}
// 도감과 첫 화면에서 같은 기술을 찾는다. 이야기 속 단어와 실제 효과를 구별한다.
// 위인 원고를 등록한 뒤 기술 연출에서 박자와 설명을 함께 고치기도 한다.
// 도감은 전투 기술을 읽고, 옆에 따로 적은 약점만 뺀다.
DS.wiSkillText = function (s) {
  return String(s.desc || '').replace(/\s+약점\s*[:：][\s\S]*$/, '');
};
DS.wiSkillTags = function (w, aw) {
  var s = DS.SKILLS[DS.wiUlt(w.id,aw)], out = [];
  function add(t) { if (t && out.indexOf(t)<0) out.push(t); }
  if (s.tempo && s.tempo.kind!=="k") add(s.tempo.name);
  if (s.ride) add(DS.rideBook[s.ride].name);
  s.eff.forEach(function(e) {
    if (e.t==='buff') add(({shd:'보호막',atk:e.p<0?'공격 약화':'공격 강화',def:e.p<0?'방어 약화':'방어 강화'})[e.s]);
    else if (e.t==='status') add(({burn:'화상',mark:'표식',slow:'둔화',wet:'젖음'})[e.s]);
    else if (e.t==='gauge') add(e.v>0?'게이지 회복':'게이지 감소');
    else add(({heal:'치유',cleanse:'정화',summon:'소환',knock:'밀치기',wPullTo:'끌어당기기',wAloft:'비행',taunt:'도발',blink:'순간 이동'})[e.t]);
  });
  if (s.dash) add('돌진');
  if (s.back) add('후퇴');
  return out;
};
// 도감, 승급, 사람 창에서 같은 설명을 쓴다. 아직 못 만났다면 개인 단을 짐작하지 않는다.
DS.secondCard = function (id, who, promo) {
  var t=DS.secondInfo(id); if (!t) return '';
  var on=who && DS.tierOfL(DS.pL(who))>=2;
  var state=promo ? '2단 고유기 · 새로 익힘' : !who ? '2단 고유기' : on ? '2단 고유기 · 사용 중' : '2단에 배움';
  return '<div class="second-card'+(on?' active':'')+'" data-second="'+id+'">'+
    '<div class="second-top"><span>'+state+'</span><span>자동 · '+t.cd+'초 간격</span></div>'+
    '<strong>'+esc(t.name)+'</strong><div class="second-if">'+esc(t.when)+'</div>'+
    '<div class="second-do"><span>'+esc(t.aim)+'</span> '+esc(t.effect)+'</div></div>';
};
DS.kinCard = function (g,L) {
  if (!g) return '';
  var t=DS.kinInfo(g,L || 1), tier=DS.tierOfL(L || 1);
  var step=tier<5?'5단에 3회로 단축':tier<8?'8단에 9초 간격':'최종 성장';
  return '<div class="second-card active kin-card"><div class="second-top"><span>핏줄 고유기</span><span>'+
    (L?'자동':'15살부터 자동')+' · '+t.cd+'초 간격</span></div><strong>'+esc(t.name)+'</strong>'+
    '<div class="second-if"><b class="kin-from">'+esc(g.trigger)+'</b> '+esc(t.when)+'</div>'+
    '<div class="second-do"><b class="kin-from">'+esc(g.gift)+'</b> '+esc(t.aim)+' · '+esc(t.effect)+'</div>'+
    '<div class="kin-step">'+esc(t.backup)+'<br>'+step+'</div></div>';
};
function searchKey(r) {
  var w = r.w, sk = DS.SKILLS[DS.wiUlt(w.id,false)], up = DS.SKILLS[DS.wiUlt(w.id,true)];
  var words = [sk.name, up.name, DS.wiSkillText(sk), DS.wiSkillText(up)];
  var ride = ridingOf(w);
  if (ride) words.push('기병 전법 ' + ride.name);
  if (canShow(r)) {
    var personal=DS.secondInfo(w.id);
    if (personal) {
      r.secondKey = [personal.name,personal.when,personal.aim,personal.effect,'2단 고유기'].map(compact).join('|');
      words.push(r.secondKey);
    }
    words.push(w.n, w.t, w.at, DS.awakeMotion(up));
    var work = DS.wbWorkOf(w.id);
    if (work) words.push(work.work, work.n);
    if (DS.WI_SCR_IDS.indexOf(w.id)>=0) words.push('극장에서 온 위인');
    if (DS.WI_KR_IDS.indexOf(w.id)>=0) words.push('우리 만화');
    if (DS.WI_DAWN_IDS.indexOf(w.id)>=0) words.push('새벽 영웅');
    words = words.concat(DS.wiSkillTags(w,false),DS.wiSkillTags(w,true));
  }
  var key = words.map(compact).join('|');
  // 각성한 기술 이름에 본명이 들어 있는 때도 있다.
  if (!canShow(r)) key = key.split(compact(w.n)).join('|');
  return key + '|' + key.replace(/[가-힣]/g, function (ch) { return 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'[Math.floor((ch.charCodeAt(0) - 0xac00) / 588)]; });
}
// 제목에서는 공개된 위인만, 플레이 중에는 이 저장에서 만난 위인까지. 기록을 고치는 wiSync는 부르지 않는다.
DS.wiShelfRows = function () {
  return DS.wiDex(G.running ? sv() : null).filter(canShow).map(function (r) {
    r.key = searchKey(r);
    r.tags = DS.wiSkillTags(r.w,false);
    return r;
  });
};
function cardHtml(r) {
  var w = r.w, met = r.st !== 'none', peek = !met && canShow(r);
  return '<button class="wicard st-' + r.st + (r.aw ? ' aw' : '') + (peek ? ' wican' : '') + (DS.wiWishOn(sv(), w.id) ? ' wished' : '') + '" data-wiid="' + w.id + '" style="--enamel:' + DS.wiTint(w) + '"><span class="wipor"></span><b>' + esc(w.n) + '</b><small>' + esc(met ? (r.a ? w.at : w.t) : w.sk.name) + '</small><i class="wist">' + esc(peek ? '만나기 전' : stTxt(r)) + '</i></button>';      // 5.39.0: 목록에서도 이름과 얼굴을 바로 보인다 (예전: 검은 그림자와 「???」)
}
function heroCaption(r, aw) {
  var w = r.w;
  return (r.st === 'none' ? '아직 만나지 못한 위인' : aw ? w.at : w.t) + ' · ' + CLSN(w.cls);
}
function previewForm(page, r, aw) {
  var face = page.querySelector('.widet .ink-face'), w = r.w;
  if (!face) return;
  face.classList.toggle('lit',aw);
  face.querySelector('small').textContent = heroCaption(r,aw);
  face.querySelectorAll('[data-form-wi]').forEach(function (b) {
    b.setAttribute('aria-pressed', String(aw === (b.dataset.formWi === '1')));
  });
  face.querySelector('.form-skill').textContent = (aw ? '각성' : '기본') + ' · ' + DS.SKILLS[DS.wiUlt(w.id,aw)].name;
  exhibit(face,w,aw,true);
}
function detailHtml(r, s) {
  var w = r.w, met = r.st !== 'none', S = DS.SKILLS['w_' + w.id], X = DS.SKILLS['w_' + w.id + '_x'];
  var h = '<div class="widet">' + DS.wiPortrait(w,'',heroCaption(r,r.a),w.era ? w.era.rg + ' · ' + w.era.age : '', true);
  h += '<div class="wiactions">' + (canShow(r) ? '<button class="btn" data-show-wi="' + w.id + '">기술 구경</button>' : '') + '<button class="btn" data-wipick>다른 위인과 비교</button></div>';
  var present = s && DS.wiLive(s,w.id);
  if (canShow(r)) h += DS.secondCard(w.id,present && present.who);
  h += wishHtml(r, s);
  var work = canShow(r) && DS.wbWorkOf(w.id);
  if (work) {
    var count = DS.wbMine(s, work).length;
    h += '<button class="wklink" data-work="' + esc(work.k) + '"><span>' + DS.wbKind(work) + ' · ' + esc(work.work) + '</span><b>' +
      (count >= work.need ? '맺어짐' : count + '/' + work.need + '명') + ' ›</b></button>';
  }
  var bow = DS.bowTip(S), wind = !bow && DS.windTip(S);
  if (met) h += '<q class="wiq">' + esc(w.q) + '</q><p class="ink-moment">' + esc(DS.wiMoment(w)) + '</p>';
  h += '<div class="ink-vs">같은 병과 기본 능력과 비교</div>' + DS.wiDeltas(w);
  h += '<div class="wisk"><small>필살기</small><b>' + esc(S.name) + '</b><p>' + esc(DS.wiSkillText(S)) + '</p><p class="wicon"><b>약점</b> ' + esc(w.con.d) + '</p>' + traitHtml(w) +
    (S.ride ? '<p class="wi-ride"><b>기병 전법 · '+esc(DS.rideBook[S.ride].name)+'</b>'+esc(DS.rideBook[S.ride].text)+'</p>' : '') +
    (wind ? '<p class="wi-ride"><b>함께 겨누기 · 수동 필살기</b>'+esc(wind)+'</p>' : '') +
    (bow ? '<p class="wi-ride"><b>궁병 조준 · 수동 필살기</b>'+esc(bow)+'</p>' : '') + '</div>';
  h += '<div class="wisk aw' + (r.a ? ' on' : '') + '"><small>각성하면 (겹쳐 만나면)</small><b>' + esc(X.name) + '</b>' + awGainHtml(r) + '<p><em class="aw-action">'+esc(DS.awakeMotion(X))+'</em> ' + esc(DS.wiSkillText(X)) + '</p></div>';
  if (met) h += '<div class="wian"><small>이야기</small>' + [0, 1, 2].map(function (i) { return '<p>' + esc(DS.wiAnec(w, s, i)) + '</p>'; }).join('') + '</div>';
  if (r.st === 'dead') h += '<div class="wiend"><small>마지막 말</small><p>「' + esc(w.lw) + '」</p><small>묘비</small><p>' + esc(w.ep) + '</p>' + (r.at ? '<small>쓰러진 곳</small><p>' + esc(r.at) + '</p>' : '') + '</div>';
  if (r.n > 1) h += '<p class="hint sm">만난 수 ' + r.n + '번' + (r.d ? ', 떠난 수 ' + r.d + '번' : '') + '</p>';
  return h + '</div>';
}
// 5.29.0: 각성하면 능력이 얼마나 오르는가 (이 판 전에 온 위인과 이미 각성한 위인은 오르지 않으니 적지 않는다)
DS.wiAwGain = function () { var k = DS.WI_P && DS.WI_P.only ? +DS.WI_P.raw : 1; return k > 0 && k < 1 ? Math.round((1 / k - 1) * 100) : 0; };
function awGainHtml(r) {
  var n = DS.wiAwGain(), who = r.who && r.who.who;
  if (!n || r.aw || (who && who.wo)) return '';
  return '<p class="wiawg"><b>능력</b> 체력, 공격, 방어, 저항 +' + n + '%</p>';
}
// 5.27.0 찜하기: 자세히 보기의 단추 한 줄. 5.35.0: 각성해 함께 있는 위인도 찜한다 (또 오면 젊어진다 · 더 젊어질 수 없을 때만 없다).
function wishHtml(r, s) {
  var w = r.w, list = DS.wiWishes(s), on = list.indexOf(w.id) >= 0;
  if (!canShow(r) || (!on && DS.wiWishWhy(s, w.id))) return '';
  var live = r.st === 'live', full = !on && list.length === DS.WI_WISH.max;
  var room = live && r.aw && DS.wiYoungRoom(s,w.id), age = room && DS.wiAgeOf(s,w.id);
  var later = room && (on || full) ? '또 오면 '+age+'살 → '+(age-room)+'살. ' : '';
  return '<div class="wiwish' + (on ? ' on' : '') + '"><button class="btn' + (on ? '' : ' gold') + '" data-wiwish="' + w.id + '" aria-pressed="' + on + '">' + (on ? '찜 풀기' : full ? '찜 바꾸기' : '찜하기') + '</button>' +
    '<small>' + later + (on ? '찜했다 (' + list.length + '/' + DS.WI_WISH.max + '). ' + (DS.WI_P.only ? '한 번에 ' + DS.WI_WISH.p + '%, ' + DS.WI_WISH.pity + '번 안에는 반드시 온다' : '위인이 올 때 절반은 찜한 위인 가운데서 온다') : full ? '찜이 꽉 찼어요. 바꿀 한 명을 고르세요.' : live && r.aw ? '찜하면 다시 올 확률이 오른다. 또 오면 ' + DS.wiYoungRoom(s, w.id) + '살 젊어진다 (지금 ' + DS.wiAgeOf(s, w.id) + '살)' : live ? '찜하면 다시 올 확률이 오른다. 또 오면 각성한다' : '찜하면 올 확률이 오른다. ' + DS.WI_WISH.max + '명까지 (' + list.length + '/' + DS.WI_WISH.max + ')') + '</small></div>';
}
// 두 사람의 같은 항목을 같은 높이에서 읽는다. 숨은 이름 대신 도감에 나온 기술을 쓴다.
function pairHtml(a, b) {
  var pair = [a, b];
  function cells(render) { return pair.map(function (r) { return '<div>' + render(r) + '</div>'; }).join(''); }
  var h = '<div class="wipair"><div class="wipairhead">' + cells(function (r) {
    return '<span class="wipor">' + lookOf(r.w, r.aw, 2) + '</span><b>' + esc(canShow(r) ? r.w.n : '???') + '</b><small>' + esc(CLSN(r.w.cls) + ' · ' + (r.st === 'none' ? '만나기 전' : stTxt(r))) + '</small>';
  }) + '</div>';
  h += '<h5>2단 고유기 · 자동</h5>' + cells(function (r) {
    var t=DS.secondInfo(r.w.id);
    return t ? '<b>'+esc(t.name)+'</b><p>'+esc(t.when)+'</p><p class="second-pair">'+esc(t.aim)+' · '+esc(t.effect)+'</p>' : '';
  });
  var labels = ['필살기', '각성', '약점', '특색'];
  if (pair.some(function (r) { return ridingOf(r.w); })) labels.push('기병 전법');
  labels.forEach(function (label, i) {
    h += '<h5>' + label + '</h5>' + cells(function (r) {
      if (label === '기병 전법') {
        var ride = ridingOf(r.w);
        return ride ? '<b>' + esc(ride.name) + '</b><p>' + esc(ride.text) + '</p>' : '없음';
      }
      var sk = DS.SKILLS[DS.wiUlt(r.w.id,i === 1)];
      return i === 3 ? '<span class="witrait">' + esc(traitTxt(r.w)) + '</span>' : i === 2 ? esc(r.w.con.d) : '<b>' + esc(sk.name) + '</b><p>' + esc(DS.wiSkillText(sk)) + '</p>';
    });
  });
  return h + cells(function (r) {
    return canShow(r) ? '<button class="btn small" data-show-wi="' + r.w.id + '">기술 구경</button>' : '<small>만나면 구경할 수 있다</small>';
  }) + '</div>';
}
// 모은 수는 실제로 살아 있는 사람만 센다. 아직 공개되지 않은 이름과 얼굴은 그리지 않는다.
function workBook(B, s, byId, opener, changed) {
  var mine = DS.wbMine(s, B), n = mine.length, on = n >= B.need, chosen = null;
  var roster = B.ids.map(function (id) { return byId[id]; }).filter(canShow);
  var rank = function (r) { return r.st === 'live' ? 0 : r.st === 'dead' ? 2 : 1; };
  roster.sort(function (a, b) { return rank(a) - rank(b); });
  var left = B.need - n, status = on ? '맺어짐' : left === 1 ? '한 명 더' : left + '명 더';
  var bars = '';
  for (var i = 0; i < B.need; i++) bars += '<i' + (i < n ? ' class="lit"' : '') + '></i>';
  var h = '<header class="sh"><h3>' + DS.wbKind(B) + '</h3><span>' + (B.n === B.work ? '위인 ' + B.ids.length + '명' : esc(B.work)) + '</span></header>' +
    '<div class="sb"><div class="wkpanel' + (on ? ' on' : '') + '"><div><b>' + esc(B.n) + '</b><strong>' + status + '</strong></div>' +
    '<p>' + esc(B.fl) + '</p><div class="wkmeter" aria-hidden="true">' + bars + '</div>' +
    '<small>함께 있는 위인 ' + n + '명 · ' + (on ? (B.duo ? '두 사람에게 적용' : '같은 작품의 위인에게 적용') : (B.duo ? '둘이 한 집에 있으면' : '한 집에 ' + B.need + '명부터')) + '</small>' +
    '<p class="wkgain">' + esc(DS.wbPasTxt(B)) + '</p></div>' +
    (B.talk ? DS.wbSeen(s, B.k) ? '<div class="wbsheet">' + DS.wbTalk(s, B, 1) + '</div>' : '<div class="wkhelp wktalk">처음 함께 싸우러 나갈 때 서로 한마디씩 해요.</div>' : '') +
    '<div class="wkhelp">함께 싸울 때 한 명이 필살기를 쓰면 ' + (B.duo ? '짝' : '나머지') + '의 필살 게이지가 ' + DS.wbEchoN(B) + ' 올라요. 10초 안에 이어서 필살기를 쓰면 <b>합동 필살기</b>가 됩니다. 같은 효과는 가장 큰 것만 받아요.</div>' +
    '<div class="wkpeople">' + roster.map(function (r) {
      var w = r.w, live = r.st === 'live', at = r.who;
      var where = !live ? (r.st === 'dead' ? '떠남' : '만나기 전') :
        at.lord ? '맹주' : at.m && DS.isSb(at.m) ? '막사' : at.m && at.m.h ? '가주' : '가문원';
      return '<div class="wkrow"><button type="button" data-wkmember="' + esc(w.id) + '"' + (live ? ' class="here"' : '') + '>' +
        '<i>' + lookOf(w, r.aw, 2) + '</i><span><b>' + esc(w.n) + '</b> <small>' + esc(CLSN(w.cls)) + '</small>' +
        '<em>' + esc(w.sk.name) + '</em></span><strong>' + (live ? '✓ ' : '<span class="wkmark"></span>') + where + '</strong></button>' +
        (!r.aw || DS.wiWishOn(s, w.id) ? '<button type="button" class="wkstar" data-wkstar="' + esc(w.id) + '"></button>' : '') + '</div>';
    }).join('') + '</div>' +
    (roster.length < B.ids.length ? '<p class="wksecret">이름이 숨겨진 위인 ' + (B.ids.length - roster.length) + '명은 만나면 보여요.</p>' : '') + '</div>' +
    '<div class="wktip" role="status"></div><div class="sfoot' + (roster.length > 1 ? ' two' : '') + '"><button class="btn" data-close>닫기</button>' +
    (roster.length > 1 ? '<button class="btn gold" data-wkcompare>두 기술 비교</button>' : '') + '</div>';
  var o = U.overlay(h, 'wktrail'), tip = o.querySelector('.wktip'), compare = o.querySelector('[data-wkcompare]'), picking = false;
  U.hydrate(o);
  function sync() {
    tip.textContent = picking ? (chosen ? U.josa(W[chosen].n, '와과') + ' 나란히 볼 위인을 고르세요' : '첫 번째 위인을 고르세요') : '위인을 누르면 기본과 각성 기술을 함께 봐요';
    o.querySelectorAll('[data-wkstar]').forEach(function (el) {
      var id = el.dataset.wkstar, on = DS.wiWishOn(s, id), mark = el.parentNode.querySelector('.wkmark');
      if (mark) mark.textContent = on ? '찜 · ' : '';
      el.hidden = picking;
      el.setAttribute('aria-pressed', on);
      el.textContent = on ? '찜 풀기' : '찜';
      el.setAttribute('aria-label', W[id].n + (on ? ' 찜 풀기' : ' 찜하기'));
    });
    if (compare) compare.textContent = picking ? '비교 취소' : '두 기술 비교';
    o.querySelectorAll('[data-wkmember]').forEach(function (el) {
      var selected = chosen === el.dataset.wkmember;
      if (picking) el.setAttribute('aria-pressed', selected);
      else el.removeAttribute('aria-pressed');
    });
  }
  sync();
  o.onclose = function () { if (opener.isConnected) opener.focus({preventScroll: true}); };
  o.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b || !o.contains(b) || b.hasAttribute('data-close')) return;
    A('tap');
    if (b === compare) { chosen = null; picking = !picking; sync(); return; }
    if (b.dataset.wkstar && !picking) {
      toggleWish(s, byId[b.dataset.wkstar], b, function (text) { sync(); changed(); tip.textContent = text; });
      return;
    }
    var id = b.dataset.wkmember;
    if (!id) return;
    if (picking && (!chosen || chosen === id)) { chosen = chosen ? null : id; sync(); return; }
    var v = chosen ? DS.skillPair(chosen, id) : DS.skillPair(id);
    if (!v) return;
    var done = v.onclose;
    v.onclose = function () { done(); if (b.isConnected) b.focus({preventScroll: true}); };
  });
}
var wiTab = '';      // 지난번에 본 병과 (창을 닫아도 그 자리에서 이어 본다)
DS.wiDexOpen = function (at, visibleOnly) {
  var s = sv(); if (!s) return null;
  try { DS.wiSync(s); } catch (x) {}
  var rows = DS.wiDex(s), got = rows.filter(function (r) { return r.st !== 'none'; }).length;
  var groups = [], byId = Object.create(null), byClass = Object.create(null), matches = [], current, pin, top = 0, anchor;
  rows.forEach(function (r) {
    byId[r.w.id] = r; r.key = searchKey(r);
    var c = r.w.cls;
    if (!byClass[c]) byClass[c] = [];
    byClass[c].push(r);
  });
  function rank(r) { return r.st === 'live' ? 0 : r.st === 'dead' ? 1 : canShow(r) ? 2 : 3; }
  Object.keys(DS.CLASSES).forEach(function (c) {
    var people = byClass[c]; if (!people) return;
    // 이미 만난 사람과 바로 구경할 수 있는 사람부터 보인다.
    groups.push({ cls: c, got: people.filter(function (r) { return r.st !== 'none'; }).length, rows: people.sort(function (a, b) { return rank(a) - rank(b); }) });
  });
  var header = '<header class="wixh' + (DS.WI_P.only && !DS.wiWishes(s).length ? ' counted' : '') + '"><b>위인 도감</b><small>만난 위인 ' + got + '/' + rows.length + (DS.WI_P.only ? (DS.wiWishes(s).length ? ' · 찜한 위인까지 ' + DS.wiPityLeft(s) + '번' : '') : ' · 위인까지 ' + DS.wiPityLeft(s) + '번') + '</small></header>';
  var h = '<div class="wilist">' + (DS.brStripHtml ? DS.brStripHtml(s) : '') + '<div class="wifind">' +
    '<div class="wiquery"><input type="search" maxlength="40" enterkeyhint="search" autocomplete="off" aria-label="위인 이름, 초성, 기술, 동작, 전법, 작품 찾기" placeholder="이름 · 기술 · 작품"><button data-wireset aria-label="검색과 필터 지우기">×</button></div>' +
    '<div class="wicls" role="group" aria-label="병과">' + groups.map(function (g) { return '<button type="button" data-wiclass="' + g.cls + '">' + DS.houseCrest(g.cls, 20) + '<b>' + esc(CLSN(g.cls)) + '</b><small></small></button>'; }).join('') + '</div>' +
    '<div class="wifilters"><select aria-label="만난 상태" data-wistate><option value="">모든 위인</option><option value="met">만난 위인</option><option value="live">함께 있는</option><option value="aw">각성한</option><option value="dead">떠난</option><option value="none">만나기 전</option><option value="wish">찜한</option></select>' +
    '<button data-wipeek aria-pressed="false" aria-label="기술 구경 가능한 위인만 보기">기술 구경</button></div><div class="wipin" hidden><span role="status"></span><button data-wicancel>취소</button></div></div>' +
    '<div class="wiinfo"><output aria-live="polite"></output><details><summary>위인 모집</summary><p class="hint sm">' + (DS.WI_P.only ? '영웅관에는 위인만 온다. 같은 위인이 또 오면 각성한다. 각성한 위인이 또 오면 ' + DS.WI_YOUNG.years + '살 젊어진다. 갖고 싶은 위인을 ' + DS.WI_WISH.max + '명까지 찜해 두면 한 번에 ' + DS.WI_WISH.p + '%로 그 가운데 한 사람이 오고, ' + DS.WI_WISH.pity + '번 안에는 반드시 온다.' : '영웅관에서 한 번에 ' + DS.WI_P.rate + '%로 찾아온다. ' + DS.WI_P.pity + '번 안에는 반드시 온다. 같은 위인이 또 오면 각성한다. 갖고 싶은 위인을 ' + DS.WI_WISH.max + '명까지 찜해 두면, 위인이 올 때 절반은 찜한 위인 가운데서 온다.') + '</p></details></div>' +
    '<p class="wiempty" hidden>맞는 위인이 없다.<br><button class="btn small" data-wireset>모두 보기</button></p>';
  groups.forEach(function (g) {
    h += '<section class="wiclass"><h5 class="wigh">' + DS.houseCrest(g.cls, 20) + esc(CLSN(g.cls)) + '<small></small></h5><div class="wigrid">' + g.rows.map(cardHtml).join('') + '</div></section>';
  });
  h += DS.wbBondHtml ? DS.wbBondHtml(s) : '';      // 5.70.0: 인연 상자는 얼굴 아래에
  var o = U.overlay('<div class="widex">' + header + '<div class="wipage">' + h + '</div></div><div class="pbtns"><button class="btn wide" data-close>닫기</button></div></div>', 'wiov');
  var page = o.querySelector('.wipage'), list = page.firstChild, input = list.querySelector('input'), tabs = [].slice.call(list.querySelectorAll('[data-wiclass]')), state = list.querySelector('[data-wistate]'), peek = list.querySelector('[data-wipeek]'), banner = list.querySelector('.wipin');
  var sections = list.querySelectorAll('.wiclass');
  groups.forEach(function (g, i) {
    g.el = sections[i];
    var cards = g.el.querySelectorAll('.wicard');
    g.rows.forEach(function (r, j) { r.card = cards[j]; });
  });
  // 5.70.0 (주인 요청): 한 번에 한 병과만 보여 주고 그 얼굴만 그린다. 찾거나 고를 때는 모든 병과에서 찾고, 병과를 누르면 그 안으로 좁힌다.
  var lord = DS.CLASSES[s.hero] ? s.hero : (s.chars && s.chars[s.hero] || {}).cls, narrow = false, drawing = 0;
  var tab = byClass[wiTab] ? wiTab : byClass[lord] ? lord : groups[0].cls;
  if (DS.wiOk(at)) tab = byId[at].w.cls;
  // 보이는 얼굴만 한 줌씩 나누어 그린다: 여럿이 걸려도 화면이 멎지 않는다.
  function portraits() {
    var my = ++drawing, i = 0;
    (function some() {
      if (my !== drawing || list.parentNode !== page) return;
      var n = 0;
      while (i < matches.length && n < 9) {
        var r = matches[i++];
        if (r.drawn) continue;
        exhibit(r.card, r.w, r.a, false);
        r.drawn = true; n++;
      }
      if (i < matches.length) requestAnimationFrame(function () { if (list.isConnected) some(); });
    })();
  }
  function scrollBox() { return o.closest('.sb') || o.querySelector('.sheet'); }
  // 입력하는 동안 목록과 그림을 그대로 둬서 한글을 쓰는 중에도 글자와 커서가 남는다.
  function filter() {
    var q = compact(input.value), st = state.value, preview = peek.getAttribute('aria-pressed') === 'true', wl = DS.wiWishes(s);
    var wide = preview || !!q || !!st, only = !wide || narrow ? tab : '', showNames = preview || !!q || st === 'wish';      // 찜한 위인은 이름을 아는 사람이다
    list.classList.toggle('wishow', showNames);
    matches = [];
    groups.forEach(function (g, gi) {
      var n = 0, all = 0;
      g.rows.forEach(function (r) {
        var ok = (!st || st === r.st || (st === 'met' && r.st !== 'none') || (st === 'aw' && r.a) || (st === 'wish' && wl.indexOf(r.w.id) >= 0)) &&
          (!preview || canShow(r)) && (!q || r.key.indexOf(q) >= 0);
        if (r.card.hidden !== !ok) r.card.hidden = !ok;
        r.card.classList.toggle('wished', wl.indexOf(r.w.id) >= 0);
        if (ok) all++;
        if (!ok || (only && only !== g.cls)) return;
        if (r.st === 'none' && canShow(r)) {
          var name = r.card.querySelector('b'), text = r.w.n;      // 5.39.0: 이름은 늘 보인다
          if (name.textContent !== text) name.textContent = text;
        }
        var second = q && r.secondKey && r.secondKey.indexOf(q)>=0;
        var small = r.card.querySelector('small'), sub = second ? '2단 · '+DS.SECOND[r.w.id].name : r.st==='none' ? r.w.sk.name : r.a ? r.w.at : r.w.t;
        if (small.textContent !== sub) small.textContent = sub;
        if (r.card.disabled !== (r === pin)) r.card.disabled = r === pin;
        n++; matches.push(r);
      });
      g.el.hidden = !n;
      g.el.querySelector('h5 small').textContent = n + '명';
      tabs[gi].classList.toggle('on', only === g.cls);
      tabs[gi].setAttribute('aria-pressed', String(only === g.cls));
      tabs[gi].disabled = wide && !all;
      tabs[gi].lastChild.textContent = wide ? all + '명' : g.got + '/' + g.rows.length;
    });
    list.classList.toggle('single-class', !!only);
    list.querySelector('output').textContent = (only ? CLSN(only) + ' · ' : '') + matches.length + '명';
    list.querySelector('.wiempty').hidden = !!matches.length;
    list.querySelectorAll('.wbbox, .brstrip').forEach(function (box) {      // 찾는 동안에는 인연 상자와 「인연 기록」 띠를 접는다
      box.hidden = !!(wide || pin);
    });
    portraits();
    banner.hidden = !pin;
    if (pin) banner.querySelector('span').textContent = (canShow(pin) ? pin.w.n : pin.w.sk.name) + ' · 비교할 위인을 고르세요';
  }
  function change() { filter(); scrollBox().scrollTop = 0; }
  function show(r) {
    current = r;
    // 목록과 다른 병과의 얼굴을 바로 연 경우도 이전, 다음과 목록에서 같은 자리를 가리킨다.
    if (matches.indexOf(r) < 0 && !pin) {
      tab = r.w.cls; input.value = state.value = ''; narrow = false;
      peek.setAttribute('aria-pressed','false'); filter();
    }
    var i = matches.indexOf(r);
    var nav = '<nav class="winav">';
    if (pin) {
      if (canShow(pin) && canShow(r)) nav += '<button data-wiboth>나란히 보기</button>';
      nav += '<button data-wirepick>다른 위인 고르기</button>';
    }
    else nav += '<button data-wistep="-1"' + (i <= 0 ? ' disabled' : '') + '>이전</button><small>' + (i + 1) + '/' + matches.length + '</small><button data-wistep="1"' + (i + 1 >= matches.length ? ' disabled' : '') + '>다음</button>';
    // 목록을 잠시 떼어 두면 돌아올 때 위인의 초상을 다시 그리지 않아도 된다.
    page.innerHTML = nav + '<button data-wiback>‹ 목록</button></nav>' + (pin ? pairHtml(pin, r) : detailHtml(r, s));
    if (!pin) previewForm(page,r,!!r.a);
    U.hydrate(page);
    var box = scrollBox(); if (box) box.scrollTop = 0;
  }
  function back(keep) {
    if (!keep) pin = null;
    page.replaceChildren(list); filter();
    var box = scrollBox(); box.scrollTop = top;
    if (anchor && !anchor.card.hidden) {
      var y = anchor.card.getBoundingClientRect(), bar = list.querySelector('.wifind').getBoundingClientRect(), area = box.getBoundingClientRect();
      var edge = Math.max(bar.bottom, area.top);
      if (y.top < edge || y.bottom > area.bottom) box.scrollTop += y.top - edge - 12;
      if (!anchor.card.disabled) anchor.card.focus({ preventScroll: true });
    }
  }
  function wishChanged() {
    if (list.parentNode === page) { filter(); return; }
    var line = page.querySelector('.wiwish');
    if (!line) return;
    var focus = line.contains(document.activeElement);
    line.outerHTML = wishHtml(current, s);
    var btn = page.querySelector('[data-wiwish]');
    if (focus && btn) btn.focus({preventScroll:true});
  }
  if (visibleOnly) peek.setAttribute('aria-pressed', 'true');
  filter();
  if (DS.wiOk(at)) { anchor = byId[at]; show(anchor); }
  input.addEventListener('input', function () { if (!input.value) narrow = false; change(); });
  input.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.isComposing) input.blur(); });
  state.addEventListener('change', function () { narrow = false; change(); });
  o.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b || b.disabled || !o.contains(b)) return;
    if (b.dataset.work) {
      var work = DS.wbByKey(b.dataset.work);
      if (work && work.need) { A('tap'); workBook(work, s, byId, b, wishChanged); }
      return;
    }
    if (b.hasAttribute('data-wiboth') && pin && current) { DS.skillPair(pin.w.id,current.w.id); return; }
    if (b.hasAttribute('data-form-wi')) {
      if (b.getAttribute('aria-pressed') !== 'true') { A('tap'); previewForm(page, current, b.dataset.formWi === '1'); }
      return;
    }
    if (b.hasAttribute('data-show-wi')) {
      DS.skillHall(b.dataset.showWi, !!page.querySelector('.widet .ink-face.lit')); return;
    }
    if (b.hasAttribute('data-close')) return;
    A('tap');
    if (b.dataset.wiclass) {
      var c = b.dataset.wiclass, wide = input.value || state.value || peek.getAttribute('aria-pressed') === 'true';
      if (wide) narrow = !(narrow && tab === c);
      tab = wiTab = c; filter();
      var fb = scrollBox(), fy = list.querySelector('.wifind').getBoundingClientRect().top - fb.getBoundingClientRect().top;
      if (fy < 0 || fb.scrollTop > 400) fb.scrollTop += fy;
    }
    else if (b === peek) { narrow = false; peek.setAttribute('aria-pressed', peek.getAttribute('aria-pressed') !== 'true'); change(); }
    else if (b.hasAttribute('data-wireset')) { input.value = state.value = ''; narrow = false; peek.setAttribute('aria-pressed', 'false'); change(); }
    else if (b.hasAttribute('data-wicancel')) { pin = null; filter(); }
    else if (b.dataset.wiwish) toggleWish(s, current, b, wishChanged);
    else if (b.dataset.wiid) { top = scrollBox().scrollTop; anchor = byId[b.dataset.wiid]; show(anchor); }
    else if (b.dataset.wistep) { anchor = matches[matches.indexOf(current) + Number(b.dataset.wistep)]; show(anchor); }
    else if (b.hasAttribute('data-wipick')) {
      pin = current;
      // 한 명만 찾은 뒤 비교를 누르면 고를 사람이 없으니 조건을 풀어 준다.
      if (matches.length === 1) { input.value = state.value = ''; narrow = false; top = 0; anchor = null; }
      back(true);
    }
    else if (b.hasAttribute('data-wirepick')) back(true);
    else if (b.hasAttribute('data-wiback')) back(false);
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
