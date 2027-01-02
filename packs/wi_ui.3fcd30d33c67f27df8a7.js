

var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var W = DS.WI || {}, LIST = DS.WI_LIST || [];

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

function traitTxt(w) { return DS.wiTrait ? DS.wiTrait(w.id) : ''; }
function traitHtml(w) { var t = traitTxt(w); return t ? '<p class="witrait"><b>특색</b> ' + esc(t) + '</p>' : ''; }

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

DS.wiPityHtml = function (s) {
  if (!s) return '';
  var n = DS.wiPityLeft(s), got = DS.wiDex(s).filter(function (r) { return r.st !== 'none'; }).length, wn = DS.wiWishes(s).length;
  if (DS.WI_P.only) return '<p class="pity wipity">' + (wn ? '<b class="wipt">찜한 위인까지 ' + n + '번</b><small>한 번에 ' + DS.WI_WISH.p + '% · 찜 ' + wn + '명</small>' : '<small>도감에서 찜해 두면 그 위인이 더 잘 온다</small>') + ' <button class="lnk" data-widex="1">위인 도감 ' + got + '/' + LIST.length + ' ▸</button></p>';
  return '<p class="pity wipity"><b class="wipt">위인까지 ' + n + '번</b><small>한 번에 ' + DS.WI_P.rate + '%' + (DS.wiWishes(s).length ? ' · 찜 ' + DS.wiWishes(s).length + '명' : '') + '</small> <button class="lnk" data-widex="1">위인 도감 ' + got + '/' + LIST.length + ' ▸</button></p>';
};
document.addEventListener('click', function (e) { var b = e.target && e.target.closest && e.target.closest('[data-widex]'); if (!b) return; A('tap'); DS.wiDexOpen(b.dataset.widex !== '1' ? b.dataset.widex : ''); });

function stTxt(r) { return r.st === 'live' ? (r.aw ? '각성 · 함께 있다' : '함께 있다') : r.st === 'dead' ? '떠났다' : '아직 만나지 못했다'; }


function canShow(r) { return !!(r && r.w); }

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

  if (!canShow(r)) key = key.split(compact(w.n)).join('|');
  return key + '|' + key.replace(/[가-힣]/g, function (ch) { return 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'[Math.floor((ch.charCodeAt(0) - 0xac00) / 588)]; });
}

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

DS.wiAwGain = function () { var k = DS.WI_P && DS.WI_P.only ? +DS.WI_P.raw : 1; return k > 0 && k < 1 ? Math.round((1 / k - 1) * 100) : 0; };
function awGainHtml(r) {
  var n = DS.wiAwGain(), who = r.who && r.who.who;
  if (!n || r.aw || (who && who.wo)) return '';
  return '<p class="wiawg"><b>능력</b> 체력, 공격, 방어, 저항 +' + n + '%</p>';
}

function wishHtml(r, s) {
  var w = r.w, list = DS.wiWishes(s), on = list.indexOf(w.id) >= 0;
  if (!canShow(r) || (!on && DS.wiWishWhy(s, w.id))) return '';
  var live = r.st === 'live', full = !on && list.length === DS.WI_WISH.max;
  var room = live && r.aw && DS.wiYoungRoom(s,w.id), age = room && DS.wiAgeOf(s,w.id);
  var later = room && (on || full) ? '또 오면 '+age+'살 → '+(age-room)+'살. ' : '';
  return '<div class="wiwish' + (on ? ' on' : '') + '"><button class="btn' + (on ? '' : ' gold') + '" data-wiwish="' + w.id + '" aria-pressed="' + on + '">' + (on ? '찜 풀기' : full ? '찜 바꾸기' : '찜하기') + '</button>' +
    '<small>' + later + (on ? '찜했다 (' + list.length + '/' + DS.WI_WISH.max + '). ' + (DS.WI_P.only ? '한 번에 ' + DS.WI_WISH.p + '%, ' + DS.WI_WISH.pity + '번 안에는 반드시 온다' : '위인이 올 때 절반은 찜한 위인 가운데서 온다') : full ? '찜이 꽉 찼어요. 바꿀 한 명을 고르세요.' : live && r.aw ? '찜하면 다시 올 확률이 오른다. 또 오면 ' + DS.wiYoungRoom(s, w.id) + '살 젊어진다 (지금 ' + DS.wiAgeOf(s, w.id) + '살)' : live ? '찜하면 다시 올 확률이 오른다. 또 오면 각성한다' : '찜하면 올 확률이 오른다. ' + DS.WI_WISH.max + '명까지 (' + list.length + '/' + DS.WI_WISH.max + ')') + '</small></div>';
}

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

  var lord = DS.CLASSES[s.hero] ? s.hero : (s.chars && s.chars[s.hero] || {}).cls, narrow = false, drawing = 0;
  var tab = byClass[wiTab] ? wiTab : byClass[lord] ? lord : groups[0].cls;
  if (DS.wiOk(at)) tab = byId[at].w.cls;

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

      if (matches.length === 1) { input.value = state.value = ''; narrow = false; top = 0; anchor = null; }
      back(true);
    }
    else if (b.hasAttribute('data-wirepick')) back(true);
    else if (b.hasAttribute('data-wiback')) back(false);
  });
  return o;
};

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





var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var U = DS.ui; if (!U || typeof document === 'undefined') return;
var W = DS.WI || {}, G = DS.G, esc = U.esc, A = U.A;
var N = DS.SWAP.n, TOP = 10;      // 한 번에 많아야 열 명까지 뽑는다
function calm() { return !!(U.calm && U.calm()); }


function can(s) { return DS.barracks(s).filter(function (m) { return !U.fireWhy(m); }); }
function val(m) { return (m.wi ? 100 : 0) + (m.g || 0) * 10 + (m.wa ? 1000 : 0) + DS.pL(m) / 200; }
DS.heroSpare = function (s) {
  var best = {}, all = DS.barracks(s);
  all.forEach(function (m) { var k = m.nc || (DS.MERCS[m.type] || {}).cls || m.type; if (!best[k] || val(m) > val(best[k])) best[k] = m; });
  var out = [];
  can(s).sort(function (a, b) { return val(a) - val(b) || a.id - b.id; }).forEach(function (m) {
    for (var k in best) if (best[k] === m) return;
    if (m.wa || m.fz || (m.wi && DS.wiWishOn(s, m.wi)) || U.famWarn(s, m)) return;
    if (U.workLoss(s, out.concat(m))) return;
    out.push(m);
  });
  return out;
};
DS.heroSwap = function (s, ids, rnd) {
  ids = ids.filter(function (id, i) { return ids.indexOf(id) === i; });      // 같은 사람을 두 번 세지 않는다
  var list = ids.map(function (id) { return s.mercs.filter(function (m) { return m.id === id; })[0]; }).filter(function (m) { return m && !m.h && !m.o && !U.fireWhy(m); });
  if (!list.length || list.length !== ids.length || list.length % N || list.length / N > TOP) return null;
  var n = list.length / N, rs = [], r;
  U.fireMercs(s, list, { tk: n });
  while (rs.length < n && s.tickets > 0) { r = DS.recruitOne(s, rnd); if (!r) break; s.tickets--; rs.push(r); }
  DS.rebuildParty(); DS.updateQuest(); U.persist();
  return { rs: rs, left: n - rs.length };
};
DS.heroSwapEntry = function (s) {
  var n = can(s).length, ok = n >= N;
  return '<button class="hx-entry' + (ok ? ' ready' : '') + '" data-heroswap><span aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><u></u></span><span><b>영웅 교환</b><small>막사의 ' + N + '명을 보내고 새 영웅 한 명 뽑기</small></span><strong>' + (ok ? '뽑기' : n + ' / ' + N) + ' ›</strong></button>';
};
DS.openHeroSwap = function (redraw) {
  if (DS.townBusy()) { U.toast(DS.townWorkWhy()); return null; }
  var s = G.save, pick = {}, busy = false, born = performance.now(), ask = false;
  var o = U.overlay('<section class="rc hx"></section>', 'center rc-ov'), panel = o.querySelector('.rc');
  function picked() { return can(s).filter(function (m) { return pick[m.id]; }); }
  function auto(n) { pick = {}; DS.heroSpare(s).slice(0, n).forEach(function (m) { pick[m.id] = 1; }); }
  function draw() {
    var list = can(s).sort(function (a, b) { return val(a) - val(b) || a.id - b.id; }), P = picked(), n = P.length, k = Math.floor(n / N), good = n > 0 && n % N === 0 && k <= TOP;
    var sp = DS.heroSpare(s).length, most = Math.min(TOP, Math.floor(sp / N)) * N, wi = P.filter(function (m) { return m.wi; }).length;
    var aw = P.filter(function (m) { return m.wa; }).length, fam = P.filter(function (m) { return U.famWarn(s, m); }).length, loss = n ? U.workLoss(s, P) : '';
    var old = panel.querySelector('.rc-list'), top = old ? old.scrollTop : 0, slots = '';
    for (var i = 0; i < N; i++) { var m0 = P[(good ? (k - 1) * N : k * N) + i]; slots += '<i class="' + (m0 ? 'on' : '') + '">' + (m0 ? U.gfM(m0, 2) : '') + '</i>'; }
    panel.innerHTML = '<header><h2>영웅 교환</h2><button data-close>닫기</button></header>' +
      '<div class="hx-tray"><div>' + slots + '</div><b aria-hidden="true">▸</b><u>?</u></div>' +
      (ask ? '<div class="rc-list hx-ask"><p class="rc-loss">이 ' + n + '명이 떠나고 돌아오지 않아요.</p>' + P.map(row(false)).join('') +
        (aw ? '<p class="rc-loss">각성한 위인이 ' + aw + '명 있어요.</p>' : '') + (fam ? '<p class="rc-loss">가족이 있는 사람이 ' + fam + '명 있어요. 혼인이 끝나고 가문을 떠나요.</p>' : '') + loss +
        '</div><footer><button class="btn" data-hxback>다시 고르기</button><button class="btn gold" data-hxgo>' + n + '명 보내고 ' + k + '명 뽑기</button></footer>'
      : '<div class="hx-auto"><button class="btn small" data-hxauto="' + N + '"' + (sp >= N ? '' : ' disabled') + '>자동으로 ' + N + '명</button>' + (most > N ? '<button class="btn small" data-hxauto="' + most + '">자동으로 ' + most + '명</button>' : '') + '<button class="btn small" data-hxauto="0"' + (n ? '' : ' disabled') + '>모두 풀기</button></div>' +
        '<div class="rc-list">' + (list.length ? '<p class="hx-tip">누르면 고르고, 다시 누르면 풀려요. 자동은 잠근 사람, 각성한 위인, 찜한 위인, 가족, 인연, 병과마다 가장 나은 한 사람을 남겨요.</p>' + list.map(row(true)).join('') : '<p>막사에 보낼 사람이 없어요. 막사에 ' + N + '명이 모이면 새 영웅 한 명을 뽑을 수 있어요.</p>') + '</div>' +
        '<footer><button class="btn wide gold" data-hxask' + (good ? '' : ' disabled') + '>' + (good ? n + '명 보내고 ' + k + '명 뽑기' : k >= TOP ? '한 번에 ' + TOP * N + '명까지 보낼 수 있어요' : (N - n % N) + '명 더 고르면 뽑을 수 있어요') + '</button></footer>');
    U.hydrate(panel);
    var now = panel.querySelector('.rc-list'); if (now && !ask) now.scrollTop = top;
  }
  function row(btn) {
    return function (m) {
      var on = !!pick[m.id], tag = m.wa ? '각성' : m.wi && DS.wiWishOn(s, m.wi) ? '찜' : U.famWarn(s, m) ? '가족' : '';
      var inner = U.gfM(m, 2) + '<span><b>' + esc(DS.mercCall(m) || m.n || '') + '</b><small>' + DS.pL(m) + '레벨 · ' + esc(DS.nativeName ? DS.nativeName(m) : DS.MERCS[m.type].name) + '</small></span>' + (tag ? '<em>' + tag + '</em>' : '');
      return btn ? '<button class="rc-item hx-row' + (on ? ' picked' : '') + '" data-hxpick="' + m.id + '" role="checkbox" aria-checked="' + on + '">' + inner + '<strong>' + (on ? '✓' : '') + '</strong></button>' : '<div class="rc-item hx-row">' + inner + '</div>';
    };
  }
  auto(N); if (picked().length < N) pick = {};
  draw(); A('open');
  function go() {
    var P = picked(), n = P.length;
    if (s !== G.save || G.saveStale || DS.townBusy() || !n || n % N) { o.close(); U.toast('막사와 전투 상태를 다시 확인해 주세요.'); return; }
    busy = true;
    var faces = P.slice(0, 25).map(function (m) { return U.gfM(m, 2); }), res = DS.heroSwap(s, P.map(function (m) { return m.id; }));
    if (!res) { busy = false; o.close(); U.toast('막사를 다시 확인해 주세요.'); return; }
    if (redraw) redraw();
    var after = function () {
      if (res.left) U.toast('영웅 모집권 ' + res.left + '장이 남았어요. ' + (DS.recruitWhy(s) || ''), 3600);
      if (o.isConnected) o.close();
      if (redraw) redraw();
    };

    panel.innerHTML = '<div class="uq-melt hx-melt" role="status" aria-label="영웅을 부르는 중">' + faces.map(function (f, i) { var a = i * 2.4 - 1.57, r = 96 + i * 3; return '<span style="--x:' + Math.round(Math.cos(a) * r) + 'px;--y:' + Math.round(Math.sin(a) * r) + 'px;--d:' + i * 90 + 'ms">' + f + '</span>'; }).join('') + '<i></i></div>';
    U.hydrate(panel); A('swell');
    var over = false, show = function () { if (over) return; over = true; clearTimeout(t); DS.wiTenShow(res.rs, after); if (o.isConnected) o.classList.add('hx-gone'); };
    var t = setTimeout(show, calm() || G.quiet ? 40 : 2200);
    panel.onclick = show;
  }
  o.addEventListener('click', function (e) {
    if (busy || !o.isConnected || (e.isTrusted && performance.now() - born < 250)) return;
    var b = e.target.closest('button'); if (!b || b.disabled) return;
    if (b.dataset.hxpick) { var id = +b.dataset.hxpick; if (pick[id]) delete pick[id]; else pick[id] = 1; A('tap'); draw(); return; }
    if (b.dataset.hxauto) { auto(+b.dataset.hxauto); A('tap'); draw(); return; }
    if (b.hasAttribute('data-hxask')) { ask = true; born = performance.now(); A('tap'); draw(); return; }
    if (b.hasAttribute('data-hxback')) { ask = false; A('tap'); draw(); return; }
    if (b.hasAttribute('data-hxgo')) go();
  });
  return o;
};
document.addEventListener('click', function (e) {
  var b = e.target && e.target.closest && e.target.closest('[data-heroswap]'); if (!b) return;
  var ov = b.closest('.ov'); A('tap'); DS.openHeroSwap(function () { if (ov && ov.isConnected && ov.draw) ov.draw(); });
});


function rank(r) { var k = r.wi.k; return (r.wi.wish ? 8 : 0) + (k === 'up' ? 4 : k === 'new' ? 2 : k === 'again' ? 1 : 0) + (r.role === 'open' ? 0.5 : 0); }
DS.heroWalk = function (rs, cb) {
  rs = rs.map(function (r, i) { return { r: r, i: i }; }).sort(function (a, b) { return rank(a.r) - rank(b.r) || a.i - b.i; }).map(function (x) { return x.r; });
  var n = rs.length, at = -1, seen = {}, open = false, tm = 0, wait = 0, cm = calm(), fin = false, rays = '';
  for (var j = 0; j < 12; j++) rays += '<i style="--i:' + j + '"></i>';
  var o = U.overlay('<section class="hdw' + (cm ? ' calm' : '') + '" role="dialog" aria-label="모집 결과"><div class="hdw-rays" aria-hidden="true">' + rays + '</div><header><b class="num"></b><div class="hdw-dots" aria-hidden="true">' + rs.map(function () { return '<i></i>'; }).join('') + '</div><button class="btn small" data-hdwall>한눈에 보기</button></header>' +
    '<div class="hdw-stage" aria-live="polite"></div><footer><button class="btn" data-hdwprev>이전</button><button class="btn gold" data-hdwnext>다음</button></footer></section>', 'modal hdwov');
  var box = o.querySelector('.hdw'), stage = o.querySelector('.hdw-stage'), num = o.querySelector('header b'), dots = o.querySelectorAll('.hdw-dots i'), prev = o.querySelector('[data-hdwprev]'), next = o.querySelector('[data-hdwnext]');
  function face(r) {
    var w = W[r.wi.id], k = r.wi.k, aw = k === 'up' || k === 'dup', sk = DS.SKILLS[DS.wiUlt(w.id, aw)];
    var tag = k === 'up' ? '각성' + (r.wi.gain ? ' · 능력 +' + r.wi.gain + '%' : '') : k === 'dup' ? (r.wi.young ? r.wi.young + '살 젊어졌다' : '모집권 한 장') : k === 'again' ? '돌아온 위인' : '새로 온 위인';
    var where = aw ? '' : r.role === 'open' ? '새 병과 합류' : r.role === 'bear' ? '가주가 되었다' : '막사 대기';
    return '<div class="hdw-card k-' + k + (r.wi.wish ? ' wish' : '') + (open ? ' open' : '') + '"><div class="hdw-back" aria-hidden="true"><i></i><span>?</span></div>' +
      '<div class="hdw-front"><p class="hdw-tag">' + (r.wi.wish ? '<u>찜</u>' : '') + esc(tag) + '</p><div class="hdw-por">' + U.wiPor(r, 7) + '</div><small>' + esc(aw ? w.at : w.t) + '</small><h2>' + esc(w.n) + '</h2><p class="hdw-cls">' + esc((DS.CLASSES[w.cls] || {}).name + (where ? ' · ' + where : '')) + '</p><q>' + esc(w.q) + '</q>' +
      '<div class="hdw-ult"><small>' + (aw ? '각성 필살기' : '필살기') + '</small><b>' + esc(sk.name) + '</b><p>' + esc(DS.wiSkillText(sk)) + '</p></div></div></div>';
  }
  function glow(r) { var hot = !!r && rank(r) >= 4; box.classList.toggle('glow', hot); box.classList.toggle('wish', hot && !!r.wi.wish); }
  function reveal() {
    clearTimeout(tm); if (open || !o.isConnected) return; open = true; seen[at] = 1; wait = performance.now();
    var r = rs[at], c = stage.querySelector('.hdw-card'), hot = rank(r) >= 4; c.classList.add('open'); glow(r);
    A('flip'); A(hot ? 'pullHi' : 'star'); if (hot) setTimeout(function () { if (o.isConnected) A('rare'); }, 180);
    if (hot && !cm) { box.classList.remove('hot'); void box.offsetWidth; box.classList.add('hot'); }
    next.textContent = at === n - 1 ? '결과 모아 보기' : '다음';
  }
  function show(i) {
    clearTimeout(tm); at = i; open = !!seen[i] || cm; if (cm) seen[i] = 1; wait = performance.now();
    var r = rs[i]; stage.innerHTML = face(r); U.hydrate(stage); stage.scrollTop = 0;
    num.textContent = (i + 1) + ' / ' + n; prev.disabled = !i;
    for (var d = 0; d < n; d++) dots[d].className = d === i ? 'on' : seen[d] ? 'k-' + rs[d].wi.k + (rs[d].wi.wish ? ' wish' : '') : '';
    next.textContent = !open ? '열기' : i === n - 1 ? '결과 모아 보기' : '다음';
    glow(open ? r : null);
    if (open) { if (cm) A('flip'); return; }
    var last = i === n - 1 && rank(r) >= 4; if (last) A('swell');
    tm = setTimeout(reveal, last ? 1300 : 620);
  }
  function go(d) {
    if (!o.isConnected) return;
    if (d > 0 && !open) { reveal(); return; }
    if (performance.now() - wait < 160) return;
    if (d < 0) { if (at > 0) { A('tap'); show(at - 1); } return; }
    if (at >= n - 1) { o.close(); return; }
    A('tap'); show(at + 1);
  }
  o.onclose = function () { clearTimeout(tm); if (fin) return; fin = true; if (cb) cb(); };

  var x0 = null, y0 = 0, swiped = false;
  box.addEventListener('pointerdown', function (e) { x0 = e.clientX; y0 = e.clientY; swiped = false; });
  box.addEventListener('pointerup', function (e) { if (x0 == null) return; var dx = e.clientX - x0, dy = e.clientY - y0; x0 = null; if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.4) { swiped = true; go(dx < 0 ? 1 : -1); } });
  box.addEventListener('pointercancel', function () { x0 = null; });
  o.addEventListener('click', function (e) {
    if (swiped) { swiped = false; return; }
    if (e.target.closest('[data-hdwall]')) { o.close(); return; }
    if (e.target.closest('[data-hdwprev]')) { go(-1); return; }
    if (e.target.closest('.hdw')) go(1);
  });
  show(0);
  return o;
};
})();













var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var W = DS.WI || {}, LIST = DS.WI_LIST || [];
function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function okId(id) { return typeof id === 'string' && own(W, id); }
function jong(w) { w = String(w || '').replace(/[^가-힣a-zA-Z0-9]+$/, ''); var c = w.charCodeAt(w.length - 1); return c >= 0xac00 && c <= 0xd7a3 ? (c - 0xac00) % 28 > 0 : /[013678]$/.test(w); }
function jo(w, a, b) { return w + (jong(w) ? a : b); }
function LP(s) { return (s && s.lin && s.lin.P) || {}; }
function mercOf(s, id) { var a = s && Array.isArray(s.mercs) ? s.mercs : []; for (var i = 0; i < a.length; i++) if (a[i] && a[i].id === id) return a[i]; return null; }
function h2(a, b, c) { return DS.hash2 ? DS.hash2(a | 0, b | 0, c | 0) : 0.5; }
function seedOf(s) { return Math.abs((s && s.eg && +s.eg.seed) | 0) % 100000; }
function keep(w, o) { return DS.wiKeep ? DS.wiKeep(w, o) : w; }

function whoU(s, u) {
  if (!s || !u) return null;
  if (u.role === 'cmd' && u.ch != null && +u.ch === +s.hero) { var h = s.chars && s.chars[s.hero]; return h ? h.ps || null : null; }
  if (u.bear) return mercOf(s, u.bear);
  if (u.mid != null) return mercOf(s, u.mid);
  return null;
}
DS.wiWhoU = whoU;



var BOND = DS.WI_BOND = [
  { k: 'peach', n: '도원결의', ids: ['liubei', 'guanyu', 'zhangfei'], fl: '복숭아꽃 아래에서 맺은 세 형제의 약속', pas: { d: 8, r: 6 } },
  { k: 'three', n: '세 번의 큰 승리', ids: ['euljimundeok', 'gangkamchan', 'yisunsin'], fl: '살수와 귀주와 한산의 이름', pas: { d: 8, g: 10 } },
  { k: 'doctors', n: '세 명의', ids: ['heojun', 'huatuo', 'janggeum'], fl: '세 사람의 손이 한 사람을 살린다', pas: { h: 12, r: 6 } },
  { k: 'joseon', n: '조선의 손', ids: ['sejong', 'jangyeongsil', 'jeongyakyong'], fl: '글과 별과 도르래', pas: { g: 12, d: 6 } },
  { k: 'goguryeo', n: '고구려의 하늘', ids: ['jumong', 'gwanggaeto', 'euljimundeok'], fl: '활과 말과 물이 한 하늘 아래', pas: { d: 8, r: 4, g: 6 } },
  { k: 'force', n: '빛과 어둠', ids: ['yoda', 'darthvader'], lord: '스카이워커', fl: '스승과 제자, 그리고 그 핏줄', pas: { d: 8, r: 8 } },
  { k: 'ice', n: '불과 얼음', ids: ['daenerys', 'jonsnow'], lord: '타르가르옌', fl: '용의 불과 북쪽의 눈', pas: { d: 10, r: 4 } },
  { k: 'breath', n: '물의 호흡', ids: ['tanjiro'], lord: '카마도', mar: 1, fl: '카마도의 숨과 바다의 물결', pas: { d: 6, g: 12 } },

  { k: 'camelot', n: '왕과 두 주술사', ids: ['arthur', 'lancelot', 'merlin'], fl: '둥근 탁자에 앉은 왕과 창잡이와 선생님', pas: { d: 8, r: 6 } },
  { k: 'troy', n: '벽 앞의 세 사람', ids: ['hector', 'achilles', 'odysseus'], fl: '벽 앞에서 물러서지 않은 세 영웅', pas: { d: 10, g: 6 } },
  { k: 'imjin', n: '임진년의 의병', ids: ['gwonyul', 'gwakjaeu', 'samyeong'], fl: '행주의 돌, 붉은 옷, 승병의 주먹', pas: { r: 8, d: 6 } },
  { k: 'fists', n: '세 주먹', ids: ['brucelee', 'choibaedal', 'ali'], fl: '물과 스매시와 감사의 주먹', pas: { d: 8, g: 10 } }
];
DS.WI_BOND_P = { echo: 12 };



var WORK_NEED = 3;
var WORK_DEF = [
  ['w_op', '원피스', '한 배를 탄 사이', '같은 바다에서 다투고 웃던 사이', { d: 8, r: 6 }, ['위대한 항로', '원피스', '밀짚 해적단', '해군 본부'], ['luffy', 'chopper']],
  ['w_nrt', '나루토', '불의 의지', '마을을 지키려는 마음이 대를 잇는다', { d: 8, g: 10 }, ['나뭇잎 마을'], ['naruto']],
  ['w_jjk', '주술회전', '저주를 푸는 사람들', '무서운 것을 대신 맡는 사람들', { g: 12, d: 6 }, ['주술 고등', '주술회전'], []],
  ['w_kny', '귀멸의 칼날', '해가 뜰 때까지', '밤을 버티면 아침이 온다', { r: 8, d: 6 }, ['귀살대', '귀멸의 칼날'], ['tanjiro']],
  ['w_blc', '블리치', '영혼의 칼', '칼의 이름을 부르면 대답이 온다', { d: 8, g: 10 }, ['호정 13대', '블리치'], []],
  ['w_hxh', '헌터헌터', '사냥꾼 시험', '시험에 붙었고 친구도 얻었다', { g: 12, d: 6 }, ['헌터헌터', '헌터 협회'], []],
  ['w_mha', '나의 히어로 아카데미아', '더 멀리', '한계 너머로 한 걸음 더', { d: 8, r: 6 }, ['히어로 아카데미아', '웅영 고등학교'], []],
  ['w_aot', '진격의 거인', '심장을 바쳐라', '벽 밖으로 나가는 사람들의 인사', { r: 8, d: 6 }, ['조사병단', '진격의 거인'], []],
  ['w_db', '드래곤볼', '일곱 구슬', '다 모으면 소원 하나', { d: 8, g: 10 }, ['일곱 구슬'], []],
  ['w_frn', '장송의 프리렌', '용사 일행', '십 년의 여행이 평생을 바꿨다', { h: 12, r: 6 }, ['용사 일행'], []],
  ['w_slv', '나 혼자만 레벨업', '그림자 군단', '부르면 일어나는 이들', { d: 8, r: 6 }, ['한국 헌터 협회'], []],
  ['w_orv', '전지적 독자 시점', '끝까지 읽은 사람', '이야기의 끝을 아는 세 사람', { g: 12, d: 6 }, ['멸망한 세계'], []],
  ['w_tog', '신의 탑', '탑을 오르는 셋', '악어와 거북이와 파란 머리', { r: 8, d: 6 }, ['탑'], []],
  ['w_dly', '아기공룡 둘리', '고길동네 식구', '쫓아내도 쫓아내도 식구', { h: 12, r: 6 }, ['쌍문동'], []],
  ['w_csm', '체인소 맨', '악마 사냥꾼', '월급날을 기다리는 사냥꾼들', { d: 8, g: 10 }, ['악마 사냥꾼'], []],
  ['w_fma', '강철의 연금술사', '같은 값', '얻으려면 같은 값을 치른다', { r: 8, d: 6 }, ['연금술사 형제'], ['schweitzer']],
  ['w_avg', '어벤져스', '다 모였다', '따로 싸우던 이들이 한자리에', { d: 8, r: 6 }, ['어벤져스'], []],
  ['w_xmn', '엑스맨', '남다른 아이들', '남다르다는 것이 힘이 되는 학교', { g: 12, d: 6 }, ['엑스맨'], []],
  ['w_tbt', '썬더볼츠', '어쩌다 한 편', '영웅은 아니어도 할 일은 한다', { r: 8, d: 6 }, ['썬더볼츠'], []],
  ['w_ff4', '판타스틱 4', '첫 번째 가족', '싸워도 저녁은 같이 먹는다', { h: 12, r: 6 }, ['판타스틱 4'], []],
  ['w_wkd', '와칸다와 탈로칸', '두 나라', '숲의 나라와 바다의 나라', { d: 8, r: 6 }, ['와칸다와 탈로칸'], []],
  ['w_dc', '정의의 동맹', '정의의 동맹', '밤과 낮과 번개가 한편', { d: 8, g: 10 }, ['정의의 동맹'], []],
  ['w_hp', '해리 포터', '마법 학교', '기숙사는 달라도 식탁은 하나', { g: 12, d: 6 }, ['마법 학교'], []],
  ['w_lotr', '반지의 제왕', '반지 원정대', '아홉이 떠났다. 길은 멀다', { r: 8, d: 6 }, ['반지 원정대'], ['legolas', 'gandalf']],
  ['w_sw', '스타워즈', '머나먼 은하', '아주 먼 옛날, 아주 먼 곳에서', { d: 8, r: 6 }, ['머나먼 은하'], ['yoda', 'darthvader']],
  ['w_dawn', '새벽 수호대', '새벽 수호대', '전민동의 첫 불빛을 지키는 넷', { r: 8, d: 6 }, ['새벽 수호대'], []],
  ['w_moon', '달그늘 문파', '달그늘 문파', '달이 지면 일하는 사람들', { g: 12, d: 6 }, ['달그늘 문파'], []],
  ['w_sail', '붉은돛 해적단', '붉은돛 해적단', '붉은 돛 하나에 탄 셋', { d: 8, g: 10 }, ['붉은돛 해적단'], []],
  ['w_got', '왕좌의 게임', '일곱 왕국', '겨울이 오면 누구나 불가로 모인다', { r: 8, d: 6 }, ['칠왕국'], ['jonsnow', 'daenerys']],
  ['w_cnn', '명탐정 코난', '탐정 사무소', '범인은 이 안에 있다. 우리도 이 안에 있다', { g: 12, d: 6 }, ['탐정 사무소'], []],
  ['w_aqua', '아쿠아맨', '바닷속 왕국', '파도 밑에서도 집안싸움은 시끄럽다', { d: 8, r: 6 }, ['바닷속 동아리'], []]
];
var WORK = DS.WI_WORK = [];
WORK_DEF.forEach(function (X) {
  var ids = LIST.filter(function (w) { return w && okId(w.id) && (X[6].indexOf(w.id) >= 0 || ((w.era && w.era.set) || []).some(function (t) { return X[5].indexOf(t) >= 0; })); }).map(function (w) { return w.id; });
  if (ids.length >= WORK_NEED) WORK.push({ k: X[0], work: X[1], n: X[2], fl: X[3], pas: X[4], ids: ids, need: WORK_NEED });
});



var DUO_DEF = [
  ['d_hero', '영웅 협회', '한 방과 소문', '한 사람은 정말로 세고 한 사람은 소문이 세다', { d: 4, r: 3 }],
  ['d_snow', '겨울 왕국', '녹지 않는 눈사람', '여름을 좋아하는 눈사람과 그를 빚은 사람', { h: 6, r: 3 }],
  ['d_star', '별의 핏줄', '멈춘 시간', '멈춘 시간 속에서 둘만 움직인다', { d: 4, g: 5 }],
  ['d_home', '위장 가족', '비밀 많은 식구', '서로 숨기는 것이 많아도 식구는 식구', { r: 4, d: 3 }],
  ['d_play', '뽀롱뽀롱 숲', '노는 게 제일', '싸워도 다음 날이면 또 같이 논다', { h: 6, r: 3 }],
  ['d_card', '화투판', '마지막 한 장', '마지막 한 장에 다 건 두 사람', { d: 4, g: 5 }],
  ['d_dead', '저승 삼차사', '저승길 길잡이', '손을 잡고 일곱 문을 함께 지난다', { r: 4, d: 3 }],
  ['d_tea', '귀족', '주인과 집사', '차는 늘 알맞게 식혀서 낸다', { g: 6, d: 3 }],
  ['d_toy', '장난감 방', '보안관과 우주 대원', '한 상자에 사는 두 장난감', { d: 4, r: 3 }],
  ['d_bog', '늪', '늪의 두 친구', '시끄러운 친구와 조용히 살고 싶은 친구', { r: 4, d: 3 }],
  ['d_fam', '초능력 식구', '힘센 아빠와 늘어나는 엄마', '집안일도 나쁜 놈도 둘이 나눠 맡는다', { d: 4, r: 3 }],
  ['d_city', '동물들의 도시', '토끼 경찰과 여우', '누구나 무엇이든 될 수 있는 도시의 짝', { g: 6, d: 3 }],
  ['d_noodle', '평화의 골짜기', '국수와 표범', '같은 스승 밑에서 다른 길을 간 둘', { d: 4, g: 5 }],
  ['d_never', '네버랜드', '요정 가루와 갈고리', '시계 소리가 나면 한 사람만 웃는다', { g: 6, d: 3 }, ['peterpan']],
  ['d_lune', '달빛 세일러', '달과 토성', '달이 지켜 주면 토성도 낫을 내려놓는다', { h: 6, r: 3 }],
  ['d_high', '고등학교 무술 대회', '첫 상대', '한 번 붙어 보면 친구가 된다', { d: 4, r: 3 }],
  ['d_note', '검은 공책', '사과 한 알', '공책을 주운 사람과 떨어뜨린 사람', { d: 4, g: 5 }]
];

var DUO_TALK = {
  d_hero: [['saita', '장 보러 가는 길인데, 금방 끝나지?'], ['king', '이 쿵쿵 소리? 내 심장이다. 무서운 건 아니다.'], ['mumen', '늦었습니다! 자전거 바퀴에 바람이 빠져서요!'], ['tatsumaki', '다들 비켜. 혼자 하는 게 빨라.'], ['garou', '센 놈이 이렇게 많아? 오늘 운이 좋네.']],
  d_snow: [['elssa', '또 녹으면 다시 빚어 줄게.'], ['olaf', '그럼 이번엔 키도 조금만 늘려 주세요!']],
  d_star: [['jotaro', '말이 길면 해가 진다. 가자.'], ['dio', '시계는 보지 마라. 지금이 몇 시인지는 내가 정한다.'], ['polnareff', '둘이 그렇게 노려보지 마! 나까지 굳잖아!'], ['josuke', '다치면 말해요. 머리 모양 흉만 안 보면 고쳐 줄게요.']],
  d_home: [['yor', '저녁은 제가 할게요. 이번에는 안 태울게요.'], ['anya', '아냐는 땅콩이면 돼!']],
  d_play: [['pororo', '오늘은 눈싸움 말고 진짜 싸움이래!'], ['crong', '크롱! 크롱크롱!']],
  d_card: [['goni', '이번 판은 내가 먼저 뗀다.'], ['agwi', '손이 떨리는데? 천천히 해라.']],
  d_dead: [['dukchun', '저 사람들, 아직 명부에 이름이 없어요.'], ['gangrim', '앞만 보고 걸어라. 뒤는 내가 본다.'], ['haewonmaek', '그럼 오늘은 칼 말고 입만 써도 됩니까?']],
  d_tea: [['rai', '차가 아직 뜨겁군.'], ['frank', '싸움이 끝나면 딱 맞게 식어 있을 겁니다.']],
  d_toy: [['woody', '상자 밖은 오랜만이야. 다들 발밑 조심해!'], ['buzz', '여기가 새 행성인가? 공기는 괜찮군.'], ['jessie', '달리기라면 자신 있어! 누가 먼저 갈래?']],
  d_bog: [['donkey', '우리 같이 가는 거지? 노래해도 되지?'], ['shrek', '노래는 안 돼. 따라오는 건 봐준다.'], ['puss', '나는 발소리가 안 난다오. 장화를 신었는데도.']],
  d_fam: [['incredible', '허리띠가 좀 끼는군. 그래도 간다!'], ['elasti', '오른쪽은 내가 볼게. 여기서도 손이 닿거든.'], ['dash', '아직도 출발 안 했어? 난 벌써 다녀왔어!']],
  d_city: [['judy', '출동이에요! 안전띠 매요!'], ['nick', '우리 걸어가는 건데, 안전띠를 어디에 매?']],
  d_noodle: [['po', '싸우기 전에 국수 한 그릇만 먹으면 안 돼요?'], ['tailung', '두 그릇 먹어라. 그래도 내가 이긴다.'], ['tigress', '둘 다 입보다 발이 먼저다.'], ['shifu', '조용히. 찻잔에 물결이 일었다.']],
  d_never: [['peterpan', '하늘로 가면 금방이야. 걱정은 두고 와!'], ['tinker', '가루는 한 사람에 한 줌만이야!'], ['captainhook', '똑딱 소리가 들리면 나는 먼저 가겠네.']],
  d_lune: [['sera', '무서워도 같이 서면 괜찮아.'], ['saturn', '네가 앞에 서면, 나는 낫을 내려놓을게.']],
  d_high: [['mori', '한 판 더 붙자! 아, 오늘은 같은 편이지?'], ['daewi', '같은 편일 때가 더 힘들어. 너를 말려야 하니까.']],
  d_note: [['light', '이름은 묻지 마. 묻는 건 내가 한다.'], ['ryuk', '사과 있어? 있으면 구경하고 갈게.']]
};
var DUO = DS.WI_DUO = [];
DUO_DEF.forEach(function (X) {
  var ids = LIST.filter(function (w) { return w && okId(w.id) && (((w.era && w.era.set) || []).indexOf(X[1]) >= 0 || (X[5] || []).indexOf(w.id) >= 0); }).map(function (w) { return w.id; });
  if (ids.length >= 2 && !ids.some(function (id) { return WORK.some(function (B) { return B.ids.indexOf(id) >= 0; }); })) DUO.push({ k: X[0], work: X[1], n: X[2], fl: X[3], pas: X[4], ids: ids, need: 2, duo: 1, talk: (DUO_TALK[X[0]] || []).filter(function (t) { return ids.indexOf(t[0]) >= 0; }) });
});


var OLD_DEF = [
  ['h_silla', '서라벌', '도로 띄운 별', '별이 떨어진 밤, 연에 불을 달아 도로 띄웠다', { r: 4, d: 3 }, [['seondeok', '별이 떨어졌다. 다들 내가 진다고 하는구나.'], ['kimyusin', '연에 불을 달아 도로 올려 두었습니다.']]],
  ['h_teach', '묘향산', '스승과 제자', '나라가 어려울 때 두 스님이 산에서 내려왔다', { h: 6, r: 3 }, [['seosan', '나는 늙었다. 앞은 네가 서거라.'], ['samyeong', '스승님은 천천히 오십시오. 길은 제가 내겠습니다.']]],
  ['h_visit', '초가집', '세 번 찾아간 집', '세 번째에야 문이 열렸다', { g: 6, d: 3 }, [['liubei', '오늘도 안 계시면 네 번째 오려고 했습니다.'], ['zhugeliang', '계속 있었습니다. 낮잠이 조금 길었지요.']]],
  ['h_imjin', '임진년', '땅과 바다', '한 사람은 산성에서, 한 사람은 바다에서 버텼다', { r: 4, d: 3 }, [['gwonyul', '땅은 내가 막겠소.'], ['yisunsin', '그럼 바다는 걱정 마십시오.']]],
  ['h_wall', '고구려 성벽', '강과 성', '큰 군대가 두 번 왔고, 두 번 다 돌아갔다', { r: 4, d: 3 }, [['euljimundeok', '강이 얕아 보이면 다들 그냥 건너더군.'], ['yangmanchun', '성이 낮아 보이면 다들 그냥 올라옵니다.']]],
  ['h_horse', '고구려 들판', '왕의 말, 온달의 말', '비쩍 마른 말도 잘 먹이면 바람처럼 달린다', { d: 4, r: 3 }, [['ondal', '비쩍 마른 말을 사다 먹였더니 이 녀석이 됐습니다.'], ['gwanggaeto', '그 말, 나도 탐나는구나.']]],
  ['h_goryeo', '고려 바다', '배와 화약', '배로 나라를 연 사람과 그 배에 화포를 실은 사람', { d: 4, g: 5 }, [['wanggeon', '나는 배를 타고 나라를 열었네.'], ['choemuseon', '그 배에 화포를 실어 두었습니다. 귀 막으십시오.']]],
  ['h_star', '고려 싸움터', '별과 성벽', '별이 떨어진 집의 아이와 성벽을 혼자 오른 장수', { d: 4, r: 3 }, [['gangkamchan', '내가 태어난 집에 별이 떨어졌다더군.'], ['cheokjungyeong', '저는 별은 모릅니다. 성벽만 올랐습니다.']]],
  ['h_clock', '경복궁', '스스로 울리는 시계', '임금이 묻고, 기술자가 만들었다', { g: 6, d: 3 }, [['sejong', '밤에도 지금이 몇 시인지 알 수 있겠느냐?'], ['jangyeongsil', '물이 알아서 종을 치게 하겠습니다.']]],
  ['h_isle', '우리 바다', '바다를 지킨 사람들', '한 사람은 해적을 쫓았고, 한 사람은 섬을 지키러 배를 탔다', { r: 4, d: 3 }, [['jangbogo', '해적은 내가 다 쫓아냈네.'], ['anyongbok', '저는 배 타고 가서 따졌습니다. 우리 섬이라고요.']]],
  ['h_book', '약방', '책과 사람', '한 사람은 약을 책에 적었고, 한 사람은 사람마다 다른 몸을 보았다', { h: 6, r: 3 }, [['heojun', '약은 책에 다 적어 두었네.'], ['leejema', '저는 책보다 사람부터 읽습니다. 다 다르거든요.']]],
  ['h_care', '아픈 사람 곁', '등불과 죽 한 그릇', '밤에는 등불이 돌고, 아침에는 죽이 끓는다', { h: 6, r: 3 }, [['nightingale', '밤에는 제가 돌아볼게요.'], ['janggeum', '그럼 아침 죽은 제가 끓일게요.']]],
  ['h_wing', '하늘', '날고 싶은 사람들', '한 사람은 날개를 그렸고, 한 사람은 수레를 띄웠다', { g: 6, d: 3 }, [['davinci', '그림으로는 벌써 날아 봤소.'], ['jeongpyeonggu', '저는 타 봤습니다. 내릴 때가 문제더군요.']]],
  ['h_thief', '의적', '의로운 도둑', '부자의 창고가 비면 가난한 집 앞에 쌀이 놓였다', { g: 6, d: 3 }, [['robinhood', '나는 쫓기면 숲에 숨지.'], ['honggildong', '저는 여덟 명이 됩니다. 일곱은 가짜고요.']]],
  ['h_magic', '도술', '털 한 올, 그림 한 장', '둘이 술래잡기를 하면 아무도 못 찾는다', { d: 4, g: 5 }, [['sunwukong', '나는 털을 뽑아 나를 백 명 만든다.'], ['jeonwoochi', '나는 그림 속으로 숨소. 털은 안 아깝소?']]],
  ['h_armor', '갑옷', '투구 속의 얼굴', '투구를 벗자 모두가 놀랐다', { d: 4, r: 3 }, [['mulan', '나는 아버지 대신 나왔어.'], ['jeanne', '나는 부르는 소리를 듣고 나왔어. 안 무서웠어?']]],
  ['h_king', '정복자', '앞사람의 이야기', '뒤에 온 사람은 앞사람의 이야기를 읽느라 밤을 새웠다', { d: 4, g: 5 }, [['alexander', '땅끝까지 가 보려 했는데, 끝이 없더군.'], ['caesar', '알렉산드로스가 다 이긴 나이에 나는 아무것도 못 했소. 울었지.'], ['napoleon', '그 이야기, 어릴 때 다 읽었습니다.']]],
  ['h_light', '실험실', '사과와 빛', '궁금한 것이 있으면 잠이 안 온다', { g: 6, d: 3 }, [['newton', '사과가 왜 떨어지나 생각하다 밤을 새웠소.'], ['curie', '저는 그 밤에 빛나는 돌을 보고 있었어요.']]],
  ['h_steed', '삼국지', '붉은 말과 흰 말', '하루에 천 리를 가는 말과 아기를 안고 달린 장수', { d: 4, r: 3 }, [['lubu', '내 말이 세상에서 제일 빠르다.'], ['zhaoyun', '제 말은 아기가 안 깨게 달립니다.']]],
  ['h_night', '옛날이야기', '산속의 두 친구', '밤길에 만나면 하나는 묻고 하나는 씨름하자고 한다', { d: 4, g: 5 }, [['gumiho', '간은 이제 안 먹어. 끊었어.'], ['dokkaebi', '잘됐다. 메밀묵 먹고 씨름하자!']]],
  ['h_lotus', '하늘과 바다', '날개옷과 연꽃', '한 사람은 하늘에서 내려왔고, 한 사람은 바다에서 올라왔다', { h: 6, r: 3 }, [['seonnyeo', '저는 하늘에서 내려왔어요.'], ['simcheong', '저는 바다에서 올라왔어요. 연꽃을 타고요.']]]
];
OLD_DEF.forEach(function (X) {
  var ids = X[5].map(function (t) { return t[0]; }).filter(okId);
  if (ids.length >= 2 && !ids.some(function (id) { return WORK.some(function (B) { return B.ids.indexOf(id) >= 0; }); })) DUO.push({ k: X[0], work: X[1], n: X[2], fl: X[3], pas: X[4], ids: ids, need: 2, duo: 1, old: 1, talk: X[5] });
});

DS.wbTalk = function (s, B, all) {
  if (!B || !B.talk) return ''; var mine = all ? B.ids : DS.wbMine(s, B), L = B.talk.filter(function (t) { return mine.indexOf(t[0]) >= 0; }); if (L.length < 2) return ''; if (!all) L = L.slice(0, 3);      // 장면에서는 셋까지, 도감에서는 모두
  return '<div class="wbtalk">' + L.map(function (t, i) { return '<p class="' + (i % 2 ? 'r' : 'l') + '" style="--i:' + i + '"><b>' + esc0(W[t[0]].n) + '</b><span>' + esc0(t[1]) + '</span></p>'; }).join('') + '</div>';
};
DS.WI_BOND_P.duoEcho = 6;
var BK = {}; BOND.forEach(function (B) { BK[B.k] = B; }); WORK.forEach(function (B) { BK[B.k] = B; }); DUO.forEach(function (B) { BK[B.k] = B; });
DS.wbByKey = function (k) { return typeof k === 'string' && own(BK, k) ? BK[k] : null; };

DS.wbKind = function (B) { return !B ? '' : B.duo ? '단짝 인연' : B.need ? '작품 인연' : '숨은 인연'; };
DS.wbEchoN = function (B) { return B && B.duo ? DS.WI_BOND_P.duoEcho : DS.WI_BOND_P.echo; };

DS.wbWorkOf = function (id) {
  for (var i = 0; i < WORK.length; i++) if (WORK[i].ids.indexOf(id) >= 0) return WORK[i];
  for (i = 0; i < DUO.length; i++) if (DUO[i].ids.indexOf(id) >= 0) return DUO[i];      // 5.44.0: 단짝도 (need 2 · duo 1)
  return null;
};

DS.wbMine = function (s, B) { return (B && B.ids || []).filter(function (id) { return okId(id) && DS.wiLive && DS.wiLive(s, id); }); };
function heroCh(s) { var h = s && s.chars && s.chars[s.hero]; return h && !h.vac ? h : null; }
function lordHouse(s) { var h = heroCh(s); if (!h) return ''; try { return DS.houseSur ? DS.houseSur(s, h) : ''; } catch (x) { return ''; } }
function base(c) { return DS.trioBase ? DS.trioBase(c) : c; }
function marHouse(s) { return (DS.charList ? DS.charList(s) : []).some(function (c) { return c && !c.vac && base(c.cls) === 'mar'; }); }

DS.wbOn = function (s, B) {
  if (!s || !B) return false;
  if (B.need) return DS.wbMine(s, B).length >= B.need;      // 작품 인연: 그 작품의 누구든 셋
  if (!B.ids.every(function (id) { return okId(id) && DS.wiLive && DS.wiLive(s, id); })) return false;
  if (B.lord && lordHouse(s) !== B.lord) return false;
  if (B.mar && !marHouse(s)) return false;
  return true;
};
DS.wbList = function (s) { return BOND.concat(WORK, DUO).filter(function (B) { return DS.wbOn(s, B); }); };
function seenB(s, k) { return !!(s && Array.isArray(s.wtr) && s.wtr.indexOf(k) >= 0); }
DS.wbSeen = seenB;
function markB(s, k) { if (!s || !BK[k] || seenB(s, k)) return false; if (!Array.isArray(s.wtr)) s.wtr = []; s.wtr.push(k); return true; }

function memberOf(s, B, u) {
  if (u.side !== 'ally' || u.dead || u.shade || u.arena) return false;
  var w = whoU(s, u);
  if (w && okId(w.wi) && B.ids.indexOf(w.wi) >= 0) return true;
  if (B.lord && u.role === 'cmd' && +u.ch === +s.hero) return true;
  if (B.mar && u.role === 'cmd' && base(u.cls) === 'mar') return true;
  return false;
}
DS.wbPasTxt = function (B) {
  var p = B.pas || {}, out = [];
  if (p.d) out.push('주는 피해 +' + p.d + '%'); if (p.r) out.push('받는 피해 −' + p.r + '%'); if (p.h) out.push('받는 회복 +' + p.h + '%'); if (p.g) out.push('필살 게이지 +' + p.g + '%');
  return out.join(', ');
};
function clearWb(sim) { sim.units.forEach(function (u) { if (u._wb) delete u._wb; }); sim._wbOn = null; }

DS.wbArm = function (sim, s) {
  if (!sim || !sim.units) return [];
  clearWb(sim); sim._wbS = s || null;
  if (!s || sim.mode === 'town' || sim.units.some(function (u) { return u.arena; })) return [];
  var on = DS.wbList(s), live = DS.wkLive ? DS.wkLive() : null, real = !(live && live.clone === s), fresh = [];
  on.forEach(function (B) {
    var us = sim.units.filter(function (u) { return memberOf(s, B, u); });
    us.forEach(function (u) {
      var p = B.pas || {}, o = u._wb || (u._wb = { d: 0, r: 0, h: 0, g: 0, k: [] });
      o.d = Math.max(o.d, (p.d || 0) / 100); o.r = Math.max(o.r, (p.r || 0) / 100); o.h = Math.max(o.h, (p.h || 0) / 100); o.g = Math.max(o.g, (p.g || 0) / 100);
      if (o.k.indexOf(B.k) < 0) o.k.push(B.k);
    });
    if (real && markB(s, B.k)) fresh.push(B);
  });
  sim._wbOn = on.map(function (B) { return B.k; });
  if (fresh.length) { sim.emit({ t: 'wbFound', ks: fresh.map(function (B) { return B.k; }) }); if (DS.wbShowLater) DS.wbShowLater(fresh); }
  return on;
};
var ta0 = DS.trioArm;
if (ta0) DS.trioArm = function (sim, s) { var r = ta0.apply(this, arguments); try { DS.wbArm(sim, s); } catch (x) { if (DS.DEBUG) throw x; } return r; };


DS.WB_ECHO = { k: [1, 0.6, 0.3], hl: 0.5, g: 0.06, d: 0.04, r: 0.03, h: 0.08, sum: 0.04 };

function echoKind(id) { var w = W[id], e = w && w.sk && w.sk.eff && w.sk.eff[0]; if (!e) return 'd'; if (e.t === 'heal' || e.t === 'cleanse') return 'h'; if (e.t === 'summon') return 'g'; if (e.t === 'buff' && (e.p || 0) > 0) return 'r'; return 'd'; }
function echoOf(id, k) {
  var E = DS.WB_ECHO, f = echoKind(id), o = { i: id, k: k, f: f, g: E.g * k, d: 0, r: 0, h: 0 };
  if (f === 'g') o.g += E.sum * k; else o[f] = E[f] * k;
  return o;
}
DS.wbEcho = echoOf;
DS.wbEchoTxt = function (e) {
  if (!e) return ''; var out = [], pc = function (v) { return Math.round(v * 1000) / 10; };
  if (e.d) out.push('주는 피해 +' + pc(e.d) + '%'); if (e.r) out.push('받는 피해 −' + pc(e.r) + '%'); if (e.h) out.push('받는 회복 +' + pc(e.h) + '%'); if (e.g) out.push('필살 게이지 +' + pc(e.g) + '%');
  return out.join(', ');
};

function wiOfP(s, q) { return DS.wiOfP ? DS.wiOfP(s, q) : (q && okId(q.wi) ? q.wi : ''); }
function wbOf(s, p) {
  if (!p || typeof p !== 'object' || wiOfP(s, p)) return null;
  if (p.wb && okId(p.wb.i) && p.wb.g >= 1 && p.wb.g <= 3) return { i: p.wb.i, g: p.wb.g };
  var P = LP(s), lv = [p], seen = {}; seen[p.id] = 1;
  for (var d = 1; d <= 3; d++) {
    var nx = [];
    for (var i = 0; i < lv.length; i++) (lv[i].pa || []).forEach(function (id) { var q = P[id]; if (q && !seen[q.id]) { seen[q.id] = 1; nx.push(q); } });
    for (var j = 0; j < nx.length; j++) { var wi = wiOfP(s, nx[j]); if (wi) return { i: wi, g: d }; }
    lv = nx; if (!lv.length) break;
  }
  return null;
}
DS.wbOf = function (s, pid) { return wbOf(s, LP(s)[pid]); };
DS.wbTag = function (s, pid) { var b = DS.wbOf(s, pid); return b ? W[b.i].n + '의 ' + b.g + '대손' : ''; };

var lby0 = DS.linBirthYear;
if (lby0) DS.linBirthYear = function (s) {
  var evs = lby0.apply(this, arguments);
  try { (evs || []).forEach(function (e) { if (!e || e.t !== 'birth') return; var p = LP(s)[e.a]; if (!p || p.wb) return; var b = wbOf(s, p); if (b) p.wb = b; }); } catch (x) { if (DS.DEBUG) throw x; }
  return evs;
};
function pEcho(s, who) {
  var p = who && who.pid ? LP(s)[who.pid] : null, b = wbOf(s, p);
  return b ? echoOf(b.i, DS.WB_ECHO.k[b.g - 1] || 0) : null;
}
function hlEcho(s, ch) {
  var best = null;
  ['w', 'a'].forEach(function (sl) { var h = ch && ch[sl] && DS.hlOf ? DS.hlOf(s, ch[sl]) : null; if (h && okId(h.wi) && !best) best = echoOf(h.wi, DS.WB_ECHO.hl); });
  return best;
}
function addE(a, b) { if (!a) return b; if (!b) return a; return { i: a.i, k: a.k, f: a.f, i2: b.i, g: a.g + b.g, d: a.d + b.d, r: a.r + b.r, h: a.h + b.h }; }
(DS.UNIT_KEYS = DS.UNIT_KEYS || []).push('wiE');
var cs0 = DS.cmdSpec;
if (cs0) DS.cmdSpec = function (ch, hero, who) {
  var u = cs0.apply(this, arguments);
  try { var s = DS.G && DS.G.save; if (u && s && ch && ch.id != null && s.chars && s.chars[ch.id] === ch) { var e = addE(pEcho(s, who), hlEcho(s, ch)); if (e) u.wiE = e; } } catch (x) { if (DS.DEBUG) throw x; }
  return u;
};
var ms0 = DS.mercSpec;
if (ms0) DS.mercSpec = function (ch, m) {
  var u = ms0.apply(this, arguments);
  try { var s = DS.G && DS.G.save; if (u && s && m && mercOf(s, m.id) === m) { var e = pEcho(s, m); if (e) u.wiE = e; } } catch (x) { if (DS.DEBUG) throw x; }
  return u;
};

var hm0 = DS.hlMake;
if (hm0) DS.hlMake = function (s, ch, who) {
  var r = hm0.apply(this, arguments);
  try {
    if (r && r.id && s && s.gh && s.gh[r.id] && s.gh[r.id].hl) {
      var p = who && who.p ? LP(s)[who.p] : null, id = p && okId(p.wi) ? p.wi : '', wa = !!(p && p.wa);
      if (!id && DYING && (!who.p || !DYING.p || +DYING.p === +who.p)) { id = DYING.id; wa = !!DYING.wa; }
      if (id) { s.gh[r.id].hl.wi = id; if (wa) s.gh[r.id].hl.wa = 1; }
    }
  } catch (x) { if (DS.DEBUG) throw x; }
  return r;
};
var hf0 = DS.hlFix;
if (hf0) DS.hlFix = function (s) {
  var keepW = {};
  try { if (s && s.gh && typeof s.gh === 'object') for (var id in s.gh) { var r = s.gh[id]; if (r && r.hl && typeof r.hl === 'object' && okId(r.hl.wi)) keepW[id] = { wi: r.hl.wi, wa: r.hl.wa ? 1 : 0 }; } } catch (x) { keepW = {}; }
  var out = hf0.apply(this, arguments);
  try { for (var k in keepW) { var q = s.gh && s.gh[k]; if (q && q.hl && typeof q.hl === 'object') { q.hl.wi = keepW[k].wi; if (keepW[k].wa) q.hl.wa = 1; } } } catch (x) {}
  return out;
};
var hh0 = DS.hlHtml;
if (hh0) DS.hlHtml = function (s, id) {
  var h = hh0.apply(this, arguments);
  try { var o = DS.hlOf ? DS.hlOf(s, id) : null; if (h && o && okId(o.wi)) { var e = echoOf(o.wi, DS.WB_ECHO.hl); h = h.replace(/<\/span>$/, '<small class="wbhl">위인의 숨결: ' + esc0(DS.wbEchoTxt(e)) + '</small></span>'); } } catch (x) {}
  return h;
};
function esc0(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }


var P = DS.Sim && DS.Sim.prototype;
if (P) {
  var calc0 = P.calc;
  P.calc = keep(function (u, v) {
    var d = calc0.apply(this, arguments);
    if (!(u && (u._wb || u.wiE)) && !(v && (v._wb || v.wiE))) return d;
    var k = 1;
    if (u._wb && u._wb.d) k *= 1 + u._wb.d; if (u.wiE && u.wiE.d) k *= 1 + u.wiE.d;
    if (v._wb && v._wb.r) k *= 1 - v._wb.r; if (v.wiE && v.wiE.r) k *= 1 - v.wiE.r;
    return k === 1 ? d : Math.max(1, Math.round(d * k));
  }, calc0);
  var uu0 = P.ultUp;
  P.ultUp = keep(function (u) { var r = uu0.apply(this, arguments); if (u && (u._wb || u.wiE)) r *= 1 + (u._wb ? u._wb.g : 0) + (u.wiE ? u.wiE.g || 0 : 0); return r; }, uu0);
  var hl0 = P.heal;
  P.heal = keep(function (v, amt) {
    if (v && (v._wb || v.wiE) && amt > 0) { var k = 1 + (v._wb ? v._wb.h : 0) + (v.wiE ? v.wiE.h || 0 : 0); if (k !== 1) { var a = Array.prototype.slice.call(arguments); a[1] = amt * k; return hl0.apply(this, a); } }
    return hl0.apply(this, arguments);
  }, hl0);
  var cast1 = P.cast;
  P.cast = keep(function (u, id) {
    var S = DS.SKILLS[id], uc0 = u ? u.uc : 0, ok = cast1.apply(this, arguments);
    if (ok && u && u._wb && S && S.ult && (uc0 || 0) >= 100) {      // 인연의 메아리: 함께 나선 나머지의 필살 게이지
      var ks = u._wb.k, self = this;
      this.units.forEach(function (v) {
        if (v === u || v.dead || !v._wb || !v.ult) return;
        var both = v._wb.k.filter(function (k) { return ks.indexOf(k) >= 0; }); if (!both.length) return;
        var add = both.some(function (k) { return !(BK[k] && BK[k].duo); }) ? DS.WI_BOND_P.echo : DS.WI_BOND_P.duoEcho;      // 5.44.0: 단짝만 이어져 있으면 절반
        v.uc = Math.min(100, (v.uc || 0) + add); self.emit({ t: 'wbEcho', id: v.id, by: u.id });
      });
    }
    return ok;
  }, cast1);
  var kill1 = P.kill;
  P.kill = keep(function (v, by) {
    var r = kill1.apply(this, arguments);
    try {
      if (v && v.dead && v.side === 'ally' && v.role === 'cmd' && by) {      // 숙적이 된 적: 쓰러뜨린 이가 위인이면 이름이 바뀐다
        var k = by; for (var n = 0; k && n < 3 && k.summoned && k.owner != null && this.byId[k.owner]; n++) k = this.byId[k.owner];
        var s = this._wbS || (this.nmx && this.nmx.save) || (DS.G && DS.G.sim === this ? DS.G.save : null), w = s ? whoU(s, v) : null;
        if (k && k.nmk && k.nmN && w && okId(w.wi)) {
          k.name = jo(W[w.wi].n, '을', '를') + ' 쓰러뜨린 ' + k.nmN; k.wiNv = w.wi;
          for (var i = this.ev.length - 1, j = 0; i >= 0 && j < 40; i--, j++) { var e = this.ev[i]; if (e && e.t === 'nem' && e.id === k.id && e.k === 'mark') e.name = k.name; }      // 웃으며 서는 글씨도 같은 이름
        }
      }
    } catch (x) { if (DS.DEBUG) throw x; }
    return r;
  }, kill1);
}
function rKey(R) { return R ? R.id + ':' + (R.w || 0) + ':' + (R.v ? R.v.length : 0) : ''; }

DS.nemWiTitle = function (R) {
  var id = R && okId(R.wv) ? R.wv : '';
  if (!id && R && R.v && DYING && DYING.n0 && DYING.n0.indexOf(rKey(R)) < 0) id = DYING.id;
  return id ? jo(W[id].n, '을', '를') + ' 쓰러뜨린' : '';
};

function nemTag(s) {
  var N = s && s.nem; if (!N || !Array.isArray(N.live)) return;
  var P2 = LP(s);
  N.live.forEach(function (R) {
    if (!R || !Array.isArray(R.v) || R.wv) return;
    for (var i = R.v.length - 1; i >= 0; i--) { var p = R.v[i] && P2[R.v[i].pid]; if (p && okId(p.wi)) { R.wv = p.wi; return; } }
  });
}
var DYING = null;      // 지금 가계에 죽음이 적히는 위인 (유품이 만들어질 때 읽는다 — 가계도 줄의 wi 는 그 뒤에 적힌다)
['linMercDied', 'linSettle'].forEach(function (k) {
  var f = DS[k]; if (!f) return;
  DS[k] = function (s, m) {
    var d0 = DYING, h = s && s.chars && s.chars[s.hero], w = k === 'linMercDied' ? m : h && h.ps;
    var N0 = s && s.nem && Array.isArray(s.nem.live) ? s.nem.live.map(rKey) : [];
    DYING = w && okId(w.wi) ? { id: w.wi, wa: w.wa ? 1 : 0, p: w.pid || (k === 'linSettle' && h ? h.pid : 0), n0: N0 } : null;
    var dy = DYING;
    try { var r = f.apply(this, arguments); } finally { DYING = d0; }
    try {      // 이 죽음으로 새로 생기거나 자란 숙적 = 이 위인을 쓰러뜨린 숙적 (가계도 줄이 없는 부대원도)
      if (dy && s.nem && Array.isArray(s.nem.live)) s.nem.live.forEach(function (R) {
        if (!R || !R.v || N0.indexOf(rKey(R)) >= 0) return;
        R.wv = dy.id;
      });
    } catch (x) { if (DS.DEBUG) throw x; }
    try {      // 부대원 줄에 pid 가 없으면 가계도 줄에 위인 id 가 안 적힌다: 죽음 이벤트의 사람에게 적는다
      if (dy && Array.isArray(r)) { var P3 = LP(s); r.forEach(function (e) { var q = e && e.t === 'death' && P3[e.a]; if (q && !q.wi && (!dy.p || +dy.p === +e.a || k === 'linMercDied')) { q.wi = dy.id; if (dy.wa) q.wa = 1; } }); }
      nemTag(s);
    } catch (x) { if (DS.DEBUG) throw x; }
    return r;
  };
});


DS.WI_YR = { p: 0.35 };
function wiTale(s, o) {
  var Yr = DS.yrOf ? DS.yrOf(s) : null; if (!Yr || !Array.isArray(Yr.T)) return;
  var live = LIST.filter(function (w) { return DS.wiLive && DS.wiLive(s, w.id); }); if (!live.length) return;
  if (h2(o.y, seedOf(s), 2181) >= DS.WI_YR.p) return;
  var used = {}; Yr.T.forEach(function (t) { if (t && t.i <= -1000) used[t.i] = 1; });
  var cand = []; live.forEach(function (w) { var n = LIST.indexOf(w); for (var i = 0; i < 3; i++) { var c = -1000 - n * 3 - i; if (!used[c] && (w.an || [])[i]) cand.push({ w: w, i: i, c: c }); } });
  if (!cand.length) return;
  var c = cand[Math.floor(h2(o.y, seedOf(s), 2183) * cand.length) % cand.length], t = { y: o.y, t: DS.wiAnec(c.w, s, c.i), m: 'w', s: 1, i: c.c };
  if (!t.t || /\{|undefined/.test(t.t)) return;
  o.tales.push(t); Yr.T.push(t); if (DS.YR && Yr.T.length > DS.YR.tMax) Yr.T.splice(0, Yr.T.length - DS.YR.tMax);
}
var yn0 = DS.yrNote;
if (yn0) DS.yrNote = function (s, r) {
  var o = yn0.apply(this, arguments);
  try { if (o && Array.isArray(o.tales) && !o.done && !(r && r.stop && r.stop.t === 'head')) wiTale(s, o); } catch (x) { if (DS.DEBUG) throw x; }
  return o;
};


DS.wkWi = function (key) { if (!LIST.length) return null; key = Math.round(+key) || (DS.wkKey ? DS.wkKey() : 1); return LIST[Math.floor(h2(key, 7, 218) * LIST.length) % LIST.length]; };
var wks0 = DS.wkSpecs;
if (wks0) DS.wkSpecs = function (s, plan) {
  var us = wks0.apply(this, arguments);
  try {
    if (plan && !plan.spar && us && us.length && !(DS.wkHas && DS.wkHas(plan, 'noult')) && !(DS.BAL && DS.BAL.ult === false)) {
      var w = DS.wkWi(plan.key), id = w ? 'w_' + w.id : null;
      if (w && DS.ULTS[id]) {
        var nw = function (x) { return !(x.ult && DS.SKILLS[x.ult] && DS.SKILLS[x.ult].wi); };      // 제 위인 필살기를 지닌 이는 되도록 그대로 둔다
        var u = us.filter(function (x) { return base(x.cls) === w.cls && nw(x); })[0] || us.filter(nw)[0] || us[0], std = { L: (DS.WK && DS.WK.L) || 100, g: 3 };
        u.ult = id; u.wkWi = w.id; if (DS.ultPow) u.ultP = DS.ultPow(std); if (DS.ultRate) u.ultR = DS.ultRate(std);
      }
    }
  } catch (x) { if (DS.DEBUG) throw x; }
  return us;
};


DS.wbFix = function (s) {
  if (!s || typeof s !== 'object') return s;
  if (s.wtr != null) { var a = Array.isArray(s.wtr) ? s.wtr.filter(function (k, i, L) { return typeof k === 'string' && own(BK, k) && L.indexOf(k) === i; }) : []; if (a.length) s.wtr = a; else delete s.wtr; }
  if (s.wiv != null) {
    var v = s.wiv;
    if (!v || typeof v !== 'object' || Array.isArray(v)) delete s.wiv;
    else { var o = {}; if (+v.g >= 1) o.g = Math.min(1e6, Math.floor(+v.g)); if (+v.t > 0 && +v.t <= Date.now() + 864e5) o.t = Math.floor(+v.t); if (okId(v.id)) o.id = v.id; if (+v.n > 0) o.n = Math.min(9999, Math.floor(+v.n)); s.wiv = o; }
  }
  var P2 = s.lin && s.lin.P;
  if (P2 && typeof P2 === 'object') for (var k in P2) { var p = P2[k]; if (!p || typeof p !== 'object' || p.wb == null) continue; var b = p.wb; if (!b || typeof b !== 'object' || !okId(b.i) || !(Math.round(+b.g) >= 1 && Math.round(+b.g) <= 3)) delete p.wb; else p.wb = { i: b.i, g: Math.round(+b.g) }; }
  if (s.gh && typeof s.gh === 'object') for (var id in s.gh) { var r = s.gh[id], h = r && r.hl; if (!h || typeof h !== 'object') continue; if (h.wi != null && !okId(h.wi)) { delete h.wi; delete h.wa; } else if (h.wi == null) delete h.wa; else if (h.wa) h.wa = 1; }
  return s;
};
var fx0 = DS.fixSave;
if (fx0) DS.fixSave = function (s) { var r = fx0.apply(this, arguments); if (r) { try { DS.wbFix(r); } catch (x) { delete r.wtr; delete r.wiv; if (DS.DEBUG) throw x; } } return r; };


var U = DS.ui; if (!U || typeof document === 'undefined') return;
var G = DS.G, esc = U.esc, A = U.A;
function calm() { return !!(U.calm && U.calm()); }
function cmode() { return DS.cineMode ? DS.cineMode() : 'full'; }
function lookOf(id, px) { var w = W[id]; return U.sprTag(DS.wiDressAdd(DS.dressName(DS.lookName(w.cls, 6), { x: w.look && w.look.sx === 'f' ? 'f' : 'm' }), id, 0), '', px || 3); }
function heroFace(px) { var s = G.save, h = s && heroCh(s); try { return h ? U.charSpr(h, px) : ''; } catch (x) { return ''; } }


DS.WB_CUT = { full: 4400, short: 2600, guard: 600, talk: 2400 };
var wbQ = [], wbBusy = false;
DS.wbShowLater = function (list) {
  if (G.quiet && !DS.wbForce) return;
  list.forEach(function (B) { wbQ.push(B); });
  if (!wbBusy) { wbBusy = true; setTimeout(nextWb, 900); }
};
function nextWb(tries) {
  tries = tries || 0;
  var B = wbQ[0]; if (!B) { wbBusy = false; return; }
  if (document.querySelector('.ov.modal:not(.wbcutov), .ov.wicutov') && tries < 20) { setTimeout(function () { nextWb(tries + 1); }, 1000); return; }
  wbQ.shift();
  DS.wbShow(B, function () { setTimeout(nextWb, 300); });
}

function upLine(B) { try { return DS.brUpLine ? DS.brUpLine(B) || '' : ''; } catch (x) { return ''; } }
DS.wbShow = function (B, cb) {
  var done = function () { if (cb) { var f = cb; cb = null; f(); } };
  var kind = DS.wbKind(B) || '숨은 인연';
  if (!B || (G.quiet && !DS.wbForce) || cmode() === 'off') { if (B) U.toast(kind + ' 「' + B.n + '」이 맺어졌다. ' + DS.wbPasTxt(B) + upLine(B), 3600); return done(); }
  var cm = calm(), md = cmode(), talk = DS.wbTalk(G.save, B), dur = (md === 'short' || cm ? DS.WB_CUT.short : DS.WB_CUT.full) + (talk ? DS.WB_CUT.talk : 0);
  var faces = (B.need ? DS.wbMine(G.save, B).slice(0, talk ? 3 : B.need) : B.ids).map(function (id) { return '<span class="wbf"><i class="wbmar">' + lookOf(id, 4) + '</i><b>' + esc(W[id].n) + '</b></span>'; });
  if (B.lord) faces.push('<span class="wbf"><i class="wbmar">' + (heroFace(4) || '') + '</i><b>' + esc(B.lord + ' 맹주') + '</b></span>');
  if (B.mar) faces.push('<span class="wbf"><i class="wbmar">' + U.sprTag(DS.lookName('mar', 6), '', 4) + '</i><b>해병</b></span>');
  var html = '<div class="wicut wbcut' + (cm ? ' calm' : '') + (md === 'short' ? ' short' : '') + '" role="dialog" aria-label="' + esc(kind + ' ' + B.n) + '"><div class="wicbd"></div>' +
    '<div class="wicin"><p class="wichd">' + (B.duo ? esc(B.work) + '의 단짝' : B.need ? esc(B.work) + '의 인연' : '숨은 인연') + '</p><div class="wbfs">' + faces.join('') + '</div><b class="wicn">' + esc(B.n) + '</b><q class="wicq">' + esc(B.fl) + '</q>' + talk + '<p class="wics">' + esc('함께 싸우면 ' + DS.wbPasTxt(B)) + '</p></div>' +
    '<small class="wictap">누르면 닫힌다</small></div>';
  var o = U.overlay(html, 'modal wicutov wbcutov'), t0 = performance.now(), tm = 0;
  U.hydrate(o); A('rare');
  function end() { if (!o.isConnected) return; clearTimeout(tm); o.close(); }
  o.onclose = function () { clearTimeout(tm); var up = upLine(B); U.toast(kind + ' 「' + B.n + '」. 위인 도감에 남았다' + up, up ? 4200 : 2600); done(); };
  o.addEventListener('click', function () { if (performance.now() - t0 < DS.WB_CUT.guard && !DS.wbForce) return; end(); });
  tm = setTimeout(end, dur); o.wbEnd = end;
  return o;
};

function bondHtml(s) {
  var found = BOND.filter(function (B) { return seenB(s, B.k); });
  return '<details class="wbbox"><summary>숨은 인연 ' + found.length + '/' + BOND.length + '<small>' + esc(found.map(function (B) { return B.n; }).join(' · ')) + '</small></summary><div class="wbrows">' + BOND.map(function (B) {
    var seen = seenB(s, B.k), on = DS.wbOn(s, B);
    if (!seen) return '<div class="wbr none"><b>???</b><small>함께 모이면 무언가 일어난다</small></div>';
    var who = B.ids.map(function (id) { return W[id].n; }).concat(B.lord ? [B.lord + ' 맹주'] : []).concat(B.mar ? ['해병'] : []).join(' · ');
    return '<div class="wbr' + (on ? ' on' : '') + '"><b>' + esc(B.n) + '</b><small>' + esc(who) + '</small><i>' + esc((on ? '맺어져 있다 · ' : '흩어졌다 · ') + DS.wbPasTxt(B)) + '</i></div>';
  }).join('') + '</div></details>' + workHtml(s) + workHtml(s, 1);
}

function workHtml(s, duo) {
  var LS = duo ? DUO : WORK;
  if (!LS.length) return '';
  var rows = LS.map(function (B) { var mine = DS.wbMine(s, B); return { B: B, mine: mine, on: mine.length >= B.need, seen: seenB(s, B.k) }; });
  rows.sort(function (a, b) { return (b.on ? 1 : 0) - (a.on ? 1 : 0) || b.mine.length - a.mine.length; });
  var on = rows.filter(function (r) { return r.on; });
  var near = rows.filter(function (r) { return r.mine.length === r.B.need - 1; });
  var hint = near.length ? '한 명 더 모으면 · ' + near.slice(0, 3).map(function (r) { return r.B.work; }).join(' · ') + (near.length > 3 ? ' 외 ' + (near.length - 3) : '') : duo ? '눌러서 짝을 보기' : '작품을 눌러 위인 보기';
  return '<details class="wbbox wkbox' + (duo ? ' wkduo' : '') + '"><summary>' + (duo ? '단짝 인연 ' : '작품 인연 ') + on.length + '/' + LS.length + '<small>' + esc(on.map(function (r) { return r.B.n; }).join(' · ') || hint) + '</small></summary>' +
    '<p class="wkintro">' + (duo ? '둘이 한 집에 있으면 맺어져요. 덤은 작품 인연의 절반이에요.' : '한 집에 셋이면 맺어져요. 작품을 눌러 누가 있는지 보세요.') + '</p><div class="wbrows">' + rows.map(function (r) {
    var B = r.B, names = r.mine.map(function (id) { return W[id].n; }).join(' · ');
    var close = r.mine.length === B.need - 1, count = r.mine.length + ' / ' + B.need + '명';
    return '<button type="button" data-work="' + esc(B.k) + '" class="wbr' + (r.on ? ' on' : close ? ' wknear' : r.mine.length ? '' : ' wk0') + '"><b>' + esc(r.on ? B.n : B.work) + '</b>' +
      '<small>' + esc((r.on && B.n !== B.work ? B.work + ' · ' : '') + (names || '아직 아무도 없다')) + '</small>' +
      '<i>' + esc(r.on ? '맺어져 있다 · ' + DS.wbPasTxt(B) : count + (close ? ' · 한 명 더' : '') + (r.seen ? ' · 흩어졌다' : '')) + '</i></button>';
  }).join('') + '</div></details>';
}
DS.wbBondHtml = bondHtml;

var lgT = 0;
function lgScan() {
  lgT = 0; var s = G.save; if (!s) return;
  var els = document.querySelectorAll('.lgn[data-lgp]:not([data-wb])');
  for (var i = 0; i < els.length; i++) {
    var e = els[i]; e.setAttribute('data-wb', '1');
    var t = DS.wbTag(s, e.getAttribute('data-lgp')); if (!t) continue;
    var b = DS.wbOf(s, e.getAttribute('data-lgp')), em = document.createElement('small'); em.className = 'wbt'; em.textContent = t;
    em.title = '핏줄: ' + DS.wbEchoTxt(echoOf(b.i, DS.WB_ECHO.k[b.g - 1] || 0)); e.appendChild(em);
  }
}
DS.wbTreeScan = lgScan;
if (typeof MutationObserver !== 'undefined') {
  var mo = new MutationObserver(function () { if (!lgT) lgT = setTimeout(lgScan, 200); });
  var boot = function () { var app = document.getElementById('app') || document.body; if (app) mo.observe(app, { childList: true, subtree: true }); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
}

DS.WIV = { gap: 1800000, chance: 0.08, stay: 1200000, minScn: 3 };
var wv = null;      // { id, until, done }
function wvAround() { return wv && !wv.done && Date.now() < wv.until ? wv : null; }
DS.wivCur = wvAround;
function wvRec(s, make) { if (s && !s.wiv && make) s.wiv = {}; return s ? s.wiv || null : null; }
function gen(s) { return DS.egGen ? DS.egGen(s) : 1; }

function wvPool(s) { return (DS.wiPool ? DS.wiPool(s) : []).filter(function (r) { return !(r.L && r.L.who && r.L.who.wa); }); }
DS.wivPool = wvPool;
function wvCan(s) {
  if (!s || !LIST.length) return false;
  var h = heroCh(s); if (!h || h.down) return false;
  var R = wvRec(s, false); if (R && R.g === gen(s)) return false;      // 한 세대에 한 번
  return Object.keys(s.cleared || {}).length >= DS.WIV.minScn;
}
function wvRoll(s) {
  if (wvAround() || !wvCan(s)) return;
  var R = wvRec(s, false), now = Date.now(); if (R && R.t && now - R.t < DS.WIV.gap && now >= R.t) return;
  if (Math.random() >= DS.WIV.chance) return;
  var pl = wvPool(s); if (!pl.length) return;
  var pk = pl[Math.floor(Math.random() * pl.length) % pl.length];
  wvRec(s, true).t = now; wv = { id: pk.w.id, until: now + DS.WIV.stay, done: 0 };
}
DS.wivForce = function (id) { var s = G.save, pl = wvPool(s); var pk = pl.filter(function (r) { return !id || r.w.id === id; })[0]; if (!pk) return null; wv = { id: pk.w.id, until: Date.now() + DS.WIV.stay, done: 0 }; return wv; };      // 시험: 세운 뒤 마을에 다시 들어선다 (DS.enterZone)
function spotOf(z) {
  var cand = [], cx = z.w / 2, cy = z.h / 2, x0, y0;      // 마을 한가운데에 가까운 빈 땅 (길 · 집 · 가게 · 사람 곁은 피한다)
  for (y0 = 1; y0 < z.h - 1; y0++) for (x0 = 1; x0 < z.w - 1; x0++) cand.push([x0, y0]);
  cand.sort(function (a, b) { return (Math.abs(a[0] - cx) + Math.abs(a[1] - cy)) - (Math.abs(b[0] - cx) + Math.abs(b[1] - cy)) || a[1] - b[1] || a[0] - b[0]; });
  for (var i = 0; i < cand.length; i++) {
    var x = cand[i][0], y = cand[i][1]; if (!z.rows[y] || x < 1 || x >= z.w - 1) continue;
    var k = DS.TILE_CH[z.rows[y][x]]; if (k !== 'plain' && k !== 'sand') continue;
    if (z.pois.some(function (q) { return Math.abs(q.x - x) + Math.abs(q.y - y) <= 1 || (q.t === 'shop' && x >= q.bx - 1 && x <= q.bx + 3 && y >= q.by && y <= q.by + 3) || (q.t === 'exit' && Math.abs((q.inx == null ? q.x : q.inx) - x) + Math.abs((q.iny == null ? q.y : q.iny) - y) <= 2); })) continue;
    return [x, y];
  }
  return null;
}
function wvSprite(id) { var w = W[id]; return DS.wiDressAdd(DS.dressName(DS.lookName(w.cls, 6), { x: w.look && w.look.sx === 'f' ? 'f' : 'm' }), id, 0); }
function wvDrop(z, p) {
  try {
    if (G.zone !== z || !G.sim || !G.view || G.scn || G.stand) return;
    var D = G.view.decor || [], i; for (i = D.length - 1; i >= 0; i--) if (D[i].poi === p || (D[i].x === p.x && D[i].y === p.y && D[i].sprite === p.sprite)) D.splice(i, 1);
    var B = G.sim.block; if (B) B[p.y * z.w + p.x] = 0;
  } catch (x) { if (DS.DEBUG) throw x; }
}
function wvSync(z, entering) {
  var a = wvAround(), has = false, i;
  for (i = z.pois.length - 1; i >= 0; i--) { var p = z.pois[i]; if (p.kind !== 'wivisit') continue; if (a && p.wid === a.id && !entering) { has = true; continue; } z.pois.splice(i, 1); if (!entering) wvDrop(z, p); }
  if (!has && entering && a) {
    var sp = spotOf(z); if (!sp) return;
    var w = W[a.id], p2 = { t: 'npc', kind: 'wivisit', fp: 1, x: sp[0], y: sp[1], look: 0, sprite: wvSprite(a.id), text: '', label: w.n, sub: '위인 손님', lx: sp[0], ly: sp[1] - 1.25, wid: a.id };
    z.pois.push(p2);
  }
}
var bz0 = DS.buildZone;
if (bz0) DS.buildZone = function (id) {
  var z = bz0.apply(this, arguments);
  try {
    if (z && z.town && z.pois) {
      var entering = G.zone !== z || !G.sim, s = G.save, lv = DS.wkLive ? DS.wkLive() : null;
      if (entering && !G.scn && !G.stand && !lv) wvTxtBack();
      if (entering && !G.scn && !G.stand && !lv && s) wvRoll(s);
      if (entering || z.pois.some(function (p) { return p.kind === 'wivisit'; })) wvSync(z, entering);
    }
  } catch (x) { if (DS.DEBUG) throw x; }
  return z;
};
function wvLeave(quiet) { var a = wv; if (!a) return; a.done = 1; if (G.zone && G.zone.town) wvSync(G.zone, false); if (!quiet) U.toast(jo(W[a.id].n, '이', '가') + ' 길을 떠났다', 2200); }
DS.wivOpen = function () {
  var a = wvAround(), s = G.save; if (!a || !s) { if (G.zone && G.zone.town) wvSync(G.zone, false); return null; }
  var w = W[a.id], why = DS.wkSparWhy ? DS.wkSparWhy() : 'lockBusy', live = DS.wiLive && DS.wiLive(s, a.id), canGo = !why && wvCan(s) && wvPool(s).some(function (r) { return r.w.id === a.id; });
  var sub = live ? '이기면 ' + jo(w.n, '이', '가') + ' 각성한다' : '이기면 우리와 함께 간다';
  var html = '<div class="result vzs wivs"><small class="eyebrow">위인 손님</small><div class="vzface wivface" aria-hidden="true">' + lookOf(a.id, 4) + '</div><h2>' + esc(w.n) + '</h2><p class="vzwho">' + esc(w.t + ' · ' + ((DS.CLASSES[w.cls] || {}).name || '')) + '</p><q class="vzsay">' + esc(w.q) + '</q>' +
    '<p class="hint sm">' + esc('솜씨를 보고 싶다고 한다. ' + sub + '. 한 세대에 한 번뿐이다.') + '</p>' +
    '<div class="vzopts"><button class="vzo" data-wivdo="go"' + (canGo ? '' : ' disabled') + '><b>시험을 받는다</b><small>' + esc(canGo ? '잃는 것 없는 한 판. 능력치를 맞춘다' : '지금은 겨룰 수 없다') + '</small></button></div>' +
    '<button class="btn wide" data-close>다음에</button></div>';
  var ov = U.overlay(html, 'modal center vzov wivov'); U.hydrate(ov);
  ov.addEventListener('click', function (e) {
    var b = e.target.closest('[data-wivdo]'); if (!b || b.disabled) return;
    A('ok'); ov.close();
    var VT = DS.VISIT_TXT || {}, t0 = { sparName: VT.sparName, sparBan: VT.sparBan, sparWinL: VT.sparWinL, sparLoseL: VT.sparLoseL }, ok = false;      // 여는 글씨 · 끝 글씨: 이 한 판만 위인의 것으로
    VT.sparName = '위인의 시험'; VT.sparBan = jo(w.n, '이', '가') + ' 솜씨를 본다'; VT.sparWinL = '「' + String(w.q || '좋은 솜씨다.').slice(0, 40) + '」'; VT.sparLoseL = '「아직은 함께 갈 때가 아니다.」';
    try { ok = DS.wkSpar && DS.wkSpar({ name: w.n, cls: w.cls, sx: w.look && w.look.sx === 'f' ? 'f' : 'm', v: 0 }); } finally { if (!ok) for (var k0 in t0) VT[k0] = t0[k0]; }
    if (ok) wvTxt = t0;
    var L = ok && DS.wkLive ? DS.wkLive() : null;
    if (L && L.plan && L.plan.spar) { L.plan.spar.wi = a.id; L.plan.spar.title = '위인의 시험'; L.plan.spar.ban = jo(w.n, '이', '가') + ' 솜씨를 본다'; a.done = 1; }
  });
  return ov;
};
var po0 = DS.playOpen;
if (po0) DS.playOpen = function (p) { if (p && p.kind === 'wivisit') { A('ok'); DS.wivOpen(p); return; } return po0.apply(this, arguments); };

var hs0 = DS.standHeroSpec;
if (hs0) DS.standHeroSpec = function () {
  var u = hs0.apply(this, arguments);
  try { var L = DS.wkLive ? DS.wkLive() : null, sp = L && L.plan && L.plan.spar; if (u && sp && okId(sp.wi)) { u.wiShow = sp.wi; u.arSide = 1; } } catch (x) {}
  return u;
};

DS.wivJoin = function (s, id) {
  if (!s || !okId(id) || !wvPool(s).some(function (r) { return r.w.id === id; })) return null;
  var R = DS.wiRec(s), p0 = R.p, t0 = R.t, pi = s.pity, hp = s.hpity, r = null;
  try { r = DS.recruitHero(s, Math.random, { wi: id }); }
  finally { R.p = p0; R.t = t0; if (pi === undefined) delete s.pity; else s.pity = pi; if (hp === undefined) delete s.hpity; else s.hpity = hp; }
  if (!r || !r.wi) return null;
  var V = wvRec(s, true); V.g = gen(s); V.id = id; V.n = (V.n || 0) + 1;
  return r;
};
var wvTxt = null;      // 시험 동안 바꿔 둔 겨루기 글씨 (떠날 때 되돌린다)
function wvTxtBack() { var VT = DS.VISIT_TXT, t = wvTxt; wvTxt = null; if (VT && t) for (var k in t) VT[k] = t[k]; }
var sl0 = DS.standLeave;
if (sl0) DS.standLeave = function () {
  var L = DS.wkLive ? DS.wkLive() : null, sp = L && L.plan && L.plan.spar, id = sp && okId(sp.wi) ? sp.wi : '', win = !!(id && G.stand && G.stand.std && G.stand.std.win);
  var r = sl0.apply(this, arguments);
  wvTxtBack();
  if (id) {
    try {
      wv = null;
      var s = G.save, got = win ? DS.wivJoin(s, id) : null;
      if (got) { U.persist(); setTimeout(function () { if (DS.wiPullShow) DS.wiPullShow(got, function () { U.persist(); }); }, 600); }
      else if (win) U.toast(jo(W[id].n, '이', '가') + ' 웃으며 떠났다. 지금은 자리가 없다', 2600);
      else U.toast(jo(W[id].n, '이', '가') + ' 다음을 기약하며 떠났다', 2400);
    } catch (x) { if (DS.DEBUG) throw x; }
  }
  return r;
};

DS.WI_STD = { p: 0.25 };
var ud0 = DS.unitDress;
if (ud0) DS.unitDress = function (u) { var o = ud0.apply(this, arguments); if (o && u && okId(u.wiShow)) { o.wi = u.wiShow; if (u.wiShowA) o.wa = 1; } return o; };
var oh0 = DS.standOnHero;
DS.standOnHero = function (std, e) {
  try {
    var sim = G.sim, u = sim && e && sim.byId[e.id], s = G.save;
    if (u && u.std === 'h' && u.stdCls && !u.arSide && !(std && std.plan && std.plan.spar)) {
      var c = LIST.filter(function (w) { return w.cls === base(u.stdCls); });
      if (c.length && h2((e.n | 0) * 7 + (e.k | 0), seedOf(s), 2185) < DS.WI_STD.p) {
        var w = c[Math.floor(h2(e.n | 0, (e.k | 0) + seedOf(s), 2187) * c.length) % c.length];
        u.arSide = 1; u.wiShow = w.id; u.sx = w.look && w.look.sx === 'f' ? 'f' : 'm';
        if (G.view && G.view.float) G.view.float(u.x, u.y, jo(w.n, '을', '를') + ' 닮았다', '#ffd77a', { dy: -36, life: 2.6, delay: 1.0 + (e.k || 0) * 0.3 });
      }
    }
  } catch (x) { if (DS.DEBUG) throw x; }
  return oh0 ? oh0.apply(this, arguments) : undefined;
};

var wo0 = DS.wkOpen;
if (wo0) DS.wkOpen = function () {
  var o = wo0.apply(this, arguments);
  try {
    if (o && o.draw) {
      var d0 = o.draw, put = function () {
        var at = o.querySelector('.wkwho'); if (!at || o.querySelector('.wkwi')) return;
        var key = DS.wkKey(), plan = DS.wkPlan(key), w = DS.wkWi(key); if (!w) return;
        var s = G.save, us = DS.wkSpecs(s, plan), u = us.filter(function (x) { return x.wkWi; })[0], nm = u ? u.wkN || u.name : '';
        var S = DS.SKILLS['w_' + w.id], txt = DS.wkHas(plan, 'noult') ? '이번 주는 필살기를 쓸 수 없어 쉬어 간다' : nm ? jo(nm, '이', '가') + ' 「' + S.name + '」' + '을(를) 빌려 쓴다' : '';
        txt = txt.replace(/을\(를\)/, jong(S.name) ? '을' : '를');
        at.insertAdjacentHTML('afterend', '<div class="wkwi"><span class="wkwif">' + lookOf(w.id, 2) + '</span><div><small>이번 주의 위인</small><b>' + esc(w.n) + '</b><p>' + esc(txt) + '</p></div></div>');
      };
      o.draw = function () { var r = d0.apply(this, arguments); try { put(); } catch (x) {} return r; };
      put();
    }
  } catch (x) { if (DS.DEBUG) throw x; }
  return o;
};
})();



var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var book = DS.SECOND = {};
function add(id, name, when, aim, act) {
  if (book[id]) throw Error(id);
  book[id] = { id:id, name:name, when:when, aim:aim, act:act };
}

add('kimyusin','세 번째 깃발','third','front','order');
add('jeanne','꺼지지 않는 깃대','save','ally','banner');
add('musashi','빈 칼집','repeat','mark','double');
add('gyebaek','물러설 곳','risk','self','brace');
add('liubei','짚신 한 켤레','guard','both','warm');
add('caesar','주사위는 던졌다','swap','fastest','tax');
add('tanjiro','물길 잇기','swap','twin','wash');
add('jonsnow','북벽의 맹세','guard','mark','ice');
add('arthur','빈 원탁의 의자','kill','weak','banner');
add('cheokjungyeong','성문을 혼자','alone','mark','smash');
add('seongdol','내 뒤로 와','guard','ally','wall');
add('soro','세 갈래 검로','third','fan','pierce');
add('stibu','돌아오는 방패','shot','next','rebound');
add('gandal','왕의 손길','kill','two','cure');
add('bucky','쇠손아귀','close','mark','snare');
add('redg','여기가 내 자리','hurt','wave','taunt');
add('wolvie','살아 붙는 살','hurt','self','heal');
add('mihawk','돛대 가르기','big','line','pierce');
add('trunks','내일의 칼자국','high','mark','seed');
add('himmel','나중에 갚아','aid','ally','riposte');
add('ichigo','달이 기우는 쪽','brave','line','drink');
add('giyu','수면에 멎은 칼','plant','self','brace');
add('rengoku','불씨를 맡긴다','risk','high','firehand');
add('junghyuk','다시 잡은 검','revenge','self','rewind');
add('igris','무릎 꿇은 자리','kill','self','riposte');
add('hooni','로봇 팔 교대','pair','side','riposte');
add('batman','불 꺼진 골목','duel','mark','silk');
add('wonder','감추지 못할 틈','shot','mark','expose');
add('gimli','그건 한 놈이야','big','mark','break');

add('gwanggaeto','새 국경선','run','rear','order');
add('napoleon','고지의 대포','plant','far','blast');
add('alexander','칼로 푼 매듭','dirty','mark','pierce');
add('gwakjaeu','갈대밭의 붉은 옷','swap','wave','taunt');
add('lubu','적토마의 발굽','alone','wave','stomp');
add('hannibal','전류 갈아타기','swap','next','spark');
add('gangkamchan','막아 둔 물목','ready','line','wash');
add('ondal','누가 바보래','revenge','mark','rebound');
add('donquixote','한쪽 눈을 뜨면','brave','heavy','double');
add('mulan','서로의 군장','guard','both','order');
add('dalma','반달의 안쪽','pair','twin','share');
add('taku','바퀴 자국','run','next','snare');
add('skat','눈에 안 띄는 길','alone','rear','rush');
add('jjangi','엉덩이 방해 작전','ready','fastest','taunt');
add('cassie','거인의 한 걸음','third','wave','push');
add('dpool','아직 한 컷 남음','risk','mark','drink');
add('walker','방패 모서리','close','mark','break');
add('minato','남겨 둔 좌표','run','mark','relay');
add('maitogai','청춘 한 바퀴','third','self','spring');
add('buggy','조각 모으기','pack','twin','drink');
add('zenitsu','눈 감은 한순간','revenge','line','spark');
add('yoruichi','검은 발자국','run','fastest','tax');
add('denji','시동 줄','repeat','mark','drink');
add('hani','마지막 바퀴','brave','self','spring');
add('rak','거북이 찾았다','big','heavy','hunt');
add('kiyoung','고무신 한 짝','swap','far','delay');
add('flash','남는 일 초','run','wait','rush');
add('woody','올가미 한 고리','arrow','mark','snare');
add('donkey','다 왔어 아직','pair','front','spring');

add('davinci','날개 도면','cast','high','aim');
add('icarus','터지는 땀방울','close','wave','blast');
add('honggildong','곳간 열쇠','run','heavy','steal');
add('daenerys','둥지의 잔불','kill','near','burn');
add('peterpan','그림자 꿰매기','alone','apart','warm');
add('thor','피뢰침','big','twin','spark');
add('jeongpyeonggu','성 밖으로','save','ally','escape');
add('seonnyeo','구름에 넌 옷','cast','two','cure');
add('aladdin','양탄자 뒷자리','run','side','rush');
add('earhart','구조 깃털','arrow','ally','escape');
add('narae','검은 깃 편지','swap','mark','relay');
add('ribawi','한 바퀴 더','duel','mark','double');
add('toni','자동 조준경','cast','fastest','hunt');
add('sera','달빛 세례','third','two','cure');
add('sam','날개로 감싸기','guard','both','wall');
add('joaquin','정찰 보고','run','far','expose');
add('johnny','꼬리 불꽃','run','twin','burn');
add('vegeta','뒤처질 수 없다','team','heavy','smash');
add('frieza','손끝의 한 점','high','low','pierce');
add('ochako','무게를 덜어','aid','both','rush');
add('mikasa','돌아올 끈','guard','mark','double');
add('hitsugaya','서리 깃','cast','fan','ice');
add('mustang','마찰열','dirty','twin','ignite');
add('pororo','착륙은 어려워','run','mark','push');
add('douner','어제의 도착','swap','wait','rewind');
add('beru','여왕의 몫','kill','weak','feast');
add('superman','총알보다 먼저','arrow','ally','wall');
add('buzz','궤도 이탈','line','next','blast');
add('tinker','한 꼬집의 가루','pair','wait','wind');

add('yisunsin','울돌목 물살','pack','fan','tide');
add('nelson','기울어진 갑판','cast','fastest','gravity');
add('jangbogo','바다 보급선','pair','rear','feast');
add('wanggeon','뱃머리 깃발','run','front','banner');
add('blackbeard','검은 소용돌이','pack','far','gravity');
add('zhenghe','비구름 계산','dirty','fan','spark');
add('hook','연기 그물','shot','twin','silk');
add('sindbad','얼음 뱃길','dirty','line','ice');
add('popeye','탄산 충전','plant','self','spring');
add('anyongbok','넘지 못할 뱃전','guard','mark','push');
add('haesol','썰물에 남은 것','repeat','twin','wash');
add('nupi','꿀밤 한 대','revenge','mark','delay');
add('hunk','화가 날수록','risk','wave','smash');
add('ppopa','게살 한 입','third','side','feast');
add('namor','파도를 부르는 발','run','line','tide');
add('namora','솟는 물길','team','next','wash');
add('thing','돌가죽','close','self','wall');
add('jinbe','물 한 방울','repeat','line','tide');
add('akainu','식지 않는 바위','plant','twin','ignite');
add('koby','들리는 목소리','save','mark','delay');
add('alphonse','빈 갑옷의 품','aid','ally','wall');
add('todo','손뼉 한 번','team','wait','rush');
add('panda','두 번째 심장','risk','self','warm');
add('gildong','빗자루질','pack','fan','push');
add('crong','입에 든 돌멩이','hurt','far','break');
add('dooly','손가락 둘','swap','fastest','ice');
add('shrek','늪지기','plant','wave','snare');
add('incredible','가족은 건들지 마','save','mark','smash');
add('chewie','털을 세우며','brave','wave','fear');

add('guanyu','수염을 쓸고','line','line','smash');
add('zhaoyun','품 안의 아이','save','both','wall');
add('leonidas','좁은 길목','pack','self','brace');
add('zhangfei','다리 앞의 고함','guard','wave','fear');
add('xiangyu','솥을 뒤집다','big','mark','push');
add('achilles','발뒤꿈치','revenge','mark','pierce');
add('gwonyul','앞치마의 돌','pair','far','stomp');
add('hector','바다에 간 금','hurt','line','stomp');
add('lancelot','반으로 쪼개기','high','mark','break');
add('spartacus','성벽 너머','brave','far','blast');
add('baram','갈대 사이로','swap','line','silk');
add('tanjiru','짐승의 감각','alone','fastest','hunt');
add('rokki','가짜 빈틈','shot','self','riposte');
add('akua','바다의 대답','pair','fan','tide');
add('mbaku','산울림','close','twin','fear');
add('shuri','충격 저장','revenge','heavy','blast');
add('gambit','꽂아 둔 패','repeat','twin','seed');
add('kaido','우레가 먼저','ready','heavy','spark');
add('sabo','불 붙은 쇠관','third','line','burn');
add('stark','떨리는 두 손','risk','heavy','pierce');
add('byakuya','꽃잎 울타리','plant','fan','cut');
add('edward','솟는 돌기둥','line','next','push');
add('erwin','내 등을 따라','brave','rear','order');
add('jinwoo','그림자 양도','kill','high','riposte');
add('bam','멈춘 물결','team','mark','ice');
add('hyunsu','접어 둔 날개','hurt','self','brace');
add('robin','순찰 교대','swap','front','rush');
add('mando','계약의 표적','high','heavy','hunt');
add('frodo','무거운 짐','guard','ally','cure');

add('genghis','뒤돌아 쏘기','run','far','double');
add('robinhood','돌려준 세금','high','heavy','steal');
add('jangyeongsil','물시계 눈금','ready','fastest','rewindFoe');
add('jumong','한 줄로 선 기러기','far','line','pierce');
add('williamtell','빛의 봉합','repeat','mark','silk');
add('choemuseon','느린 심지','far','twin','seed');
add('link','시곗바늘 고정','shot','fastest','ice');
add('yangmanchun','성벽 위 한 발','plant','near','push');
add('legolas','시위 하나 화살 둘','far','twin','cut');
add('odysseus','비워 둔 퇴로','guard','ally','escape');
add('nol','해 질 녘 봉화','low','far','burn');
add('youngi','뒤돌아보면','run','near','ice');
add('klintu','꺾이는 궤적','line','next','pierce');
add('gonan','단서 연결','swap','fastest','expose');
add('kate','갈고리 화살','far','fastest','snare');
add('cyclops','곧은 빛줄기','plant','line','burn');
add('yelena','과부의 흔적','high','mark','poison');
add('usopp','허세도 작전','close','wave','fear');
add('krillin','돌아온 원반','repeat','next','pierce');
add('fern','눈 깜짝할 사이','plant','mark','double');
add('nobara','못 하나 더','team','mark','seed');
add('aki','미리 본 찰나','ready','front','brace');
add('inumaki','한 걸음 물러서','close','mark','push');
add('khun','푸른 등대','team','far','relay');
add('huidong','우유 줘','hurt','side','feast');
add('goni','밑장 빼기','ready','mark','tax');
add('judy','추적 영장','swap','low','hunt');
add('catwoman','발소리 없이','far','mark','steal');
add('nick','녹기 전에','kill','wait','wind');

add('sunwukong','털 한 올','third','next','double');
add('seosan','산사 저녁종','guard','two','cure');
add('wusong','가위바위보','third','mark','adapt');
add('samyeong','칼을 내려놓게','close','twin','silk');
add('luffy','늘었다 돌아와','shot','mark','rebound');
add('naruto','그림자의 몫','pair','mark','double');
add('brucelee','한 뼘의 거리','close','mark','rebound');
add('choibaedal','넘겨받은 주먹','team','mark','smash');
add('ali','합장 한 번','repeat','self','spring');
add('kenshiro','한 박자 뒤','third','mark','seed');
add('bitna','깨우는 종','cast','wait','wind');
add('sanji','불 앞의 요리사','kill','two','feast');
add('pito','거미 감각','arrow','fastest','snare');
add('saita','장 보러 가야 해','duel','mark','push');
add('shangchi','고리를 빌려','pair','both','brace');
add('beast','약점 강의','dirty','high','aim');
add('kurt','사라진 자리','swap','rear','escape');
add('allmight','안심해도 돼','save','self','tauntGuard');
add('jotaro','멎은 초침','repeat','mark','rewindFoe');
add('rocklee','모래주머니 해제','hurt','self','spring');
add('akaza','눈꽃의 나침반','big','fastest','double');
add('nezuko','피로 끄는 독','aid','ally','cure');
add('yor','귀가 인사','duel','mark','poison');
add('mori','발끝에 선 바람','run','wave','cut');
add('hyungseok','거울 수련','team','self','copy');
add('ttochi','긴 다리로 툭','pair','next','push');
add('po','만두 하나','brave','self','feast');
add('tailung','맥을 짚다','high','mark','rewindFoe');
add('elasti','팔이 닿는 곳','save','apart','warm');

add('heojun','맥부터 짚자','aid','ally','tonic');
add('nightingale','야간 순회','arrow','ally','warm');
add('huatuo','약과 독 한 방울','cast','near','venom');
add('janggeum','두 그릇 더','save','two','feast');
add('hippocrates','상처를 거절해','save','ally','rewind');
add('seondeok','별이 뜰 차례','cast','wait','order');
add('leejema','몸에 맞는 처방','aid','ally','adaptAid');
add('simcheong','아버지의 눈','save','ally','cure');
add('schweitzer','나사 하나 조이기','guard','ally','rewind');
add('chopper','진단 완료','save','weak','tonic');
add('onyu','그늘 한 조각','pair','front','warm');
add('dokkaebi','눈에 꽂힌 칼','arrow','mark','ice');
add('grut','뿌리를 나눠','hurt','two','wall');
add('doraeng','마침 있었네','cast','weak','adaptAid');
add('sue','투명 돔','arrow','both','wall');
add('profx','같은 생각','cast','two','rush');
add('peggy','교대 신호','guard','front','order');
add('tsunade','모아 둔 힘','risk','self','tonic');
add('brook','한 소절 더','aid','wait','spring');
add('king','심장 소리','close','wave','delay');
add('unohana','칼끝의 의술','repeat','mark','share');
add('anya','다 들렸어','arrow','ally','riposte');
add('leorio','멀어도 왕진','aid','apart','tonic');
add('dukchun','아직 할 말','save','ally','riposte');
add('sinbi','금빛 한 땀','third','weak','wall');
add('dokja','접어 둔 쪽','cast','high','rewind');
add('genie','세 번째 소원','third','weak','adaptAid');
add('olaf','녹아도 괜찮아','hurt','both','warm');
add('grogu','작은 손바닥','guard','near','push');

add('sejong','첫소리 끝소리','team','mark','relay');
add('zhugeliang','빌려 온 바람','dirty','fan','ignite');
add('merlin','닿지 않는 간격','hurt','near','push');
add('euljimundeok','물이 차는 때','ready','fan','tide');
add('jeongyakyong','도르래','plant','far','gravity');
add('newton','떨어지는 사과','far','twin','gravity');
add('yoda','작은 스승','guard','ally','aim');
add('jeonwoochi','거꾸로 쓴 부적','swap','next','tax');
add('curie','남은 빛','repeat','fan','poison');
add('gandalf','선 하나를 긋고','plant','near','snare');
add('byeol','별자리 잇기','far','twin','relay');
add('youngu','고래가 지나간 자리','line','line','wash');
add('toru','시간 빌리기','ready','wait','rewind');
add('elssa','발밑의 눈꽃','close','wave','ice');
add('reed','길게 뻗은 손','far','far','snare');
add('magneto','철의 극성','pack','twin','magnet');
add('sentry','두 번째 태양','brave','twin','ignite');
add('frieren','묵혀 둔 주문','plant','mark','pierce');
add('law','수술실의 경계','team','mark','share');
add('shoto','양쪽 손바닥','repeat','mark','contrast');
add('megumi','그림자 사냥개','cast','low','double');
add('jogo','분화구','pack','heavy','burn');
add('rukia','첫서리의 춤','run','twin','ice');
add('jongin','붉은 점화선','line','line','ignite');
add('rai','붉은 찻잔','cast','heavy','drink');
add('gangrim','명부의 빈칸','low','next','hunt');
add('harry','지팡이를 놓쳐','shot','mark','silk');
add('hermione','여백에 적은 답','repeat','side','rewind');
add('dumbledore','재 속의 깃털','save','ally','firehand');

add('dracula','초대받은 밤','low','mark','drink');
add('faust','사슬의 대가','big','mark','snare');
add('nostradamus','본 것을 의심해','high','fastest','fear');
add('darthvader','숨통 죄기','repeat','mark','gravity');
add('frankenstein','삼킨 저주','dirty','mark','steal');
add('wednesday','손가락 장난','pair','next','tax');
add('gumiho','빌려 간 심장','duel','mark','share');
add('medusa','마주친 시선','line','mark','ice');
add('jekyll','남김없이 썰기','dirty','fan','cut');
add('phantom','검붉은 피','hurt','mark','venom');
add('muyeong','등 뒤의 주머니','team','mark','steal');
add('narutto','꺼지지 않는 눈','repeat','mark','ignite');
add('tanosu','절반의 저울','low','heavy','smash');
add('beida','끝을 부르는 빛','kill','low','pierce');
add('doom','철가면의 명령','shot','front','riposte');
add('mystique','훔쳐 본 버릇','swap','self','copy');
add('ghost','스친 자리','run','mark','silk');
add('light','이름 옆의 시각','low','mark','seed');
add('dio','빌린 초침','plant','fastest','tax');
add('madara','두 번째 낙석','cast','heavy','blast');
add('makima','줄 끝의 명령','ready','fastest','relay');
add('mahito','비틀린 윤곽','team','heavy','break');
add('hisoka','되감는 끈','swap','far','gravity');
add('sooyoung','문장 훔치기','cast','self','copy');
add('frank','검은 창끝','brave','line','venom');
add('agwi','손목은 두고 가','ready','mark','snare');
add('joker','뒷면의 웃음','swap','twin','adapt');
add('snape','마지막 약병','aid','mark','venom');
add('sauron','눈길 한 번','plant','far','hunt');

Object.keys(DS.H1 || {}).forEach(function (id) { var x = DS.H1[id].second; add(id, x[0], x[1], x[2], x[3]); });
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var dist = DS.bodyDist, book = DS.SECOND, CD = DS.SECOND_CD = 12;
var when = {
  repeat:'같은 적을 연달아 맞히면', swap:'앞과 다른 적을 맞히면', third:'세 번째 적중마다',
  run:'이동 후 2초 안에 맞히면', plant:'2초 이상 자리를 지키고 맞히면',
  pair:'두 칸 안에 동료를 두고 맞히면', alone:'두 칸 안에 동료 없이 맞히면',
  duel:'혼자 떨어진 적을 맞히면', pack:'두 칸 안에 다른 적이 있는 적을 맞히면',
  high:'체력 80% 이상인 적을 맞히면', low:'체력이 절반 이하가 된 적을 맞히면',
  brave:'내 체력이 절반 이하일 때 맞히면', team:'동료가 4초 안에 맞힌 적을 맞히면',
  revenge:'마지막으로 나를 때린 적을 6초 안에 맞히면', dirty:'상태 이상에 걸린 적을 맞히면',
  ready:'행동 게이지가 반 이상 찬 적을 맞히면', line:'가로세로 일직선으로 맞히면',
  big:'최대 체력이 나 이상인 적을 맞히면', far:'세 칸 이상 떨어져 맞히면', kill:'적을 쓰러뜨리면',
  cast:'일반 기술을 마치면', hurt:'내가 맞으면', close:'붙은 적에게 맞으면',
  shot:'떨어진 적에게 맞으면', risk:'맞아서 내 체력이 절반 이하면',
  save:'동료가 맞아 체력이 절반 이하면', guard:'두 칸 안의 동료가 맞으면',
  arrow:'동료가 떨어진 적에게 맞으면', aid:'동료가 맞으면'
};
var aims = {
  mark:'그 적', twin:'그 적과 두 칸 안의 적 하나', fan:'그 적을 포함해 둘레 두 칸의 적 셋까지',
  line:'그 적과 그 뒤 직선 두 칸의 적', wave:'내 둘레 두 칸의 적 셋까지',
  next:'곁의 다른 적 하나, 없으면 그 적', fastest:'행동 게이지가 가장 찬 적', heavy:'최대 체력이 가장 큰 적',
  far:'가장 먼 적', low:'남은 체력 비율이 가장 낮은 적', near:'가장 가까운 적',
  self:'나', both:'나와 동료 한 명', ally:'맞은 동료', weak:'체력 비율이 가장 낮은 아군',
  two:'체력 비율이 낮은 아군 둘', front:'적과 가장 가까운 아군', rear:'적과 가장 먼 아군',
  side:'가장 가까운 동료', high:'공격이나 마공이 가장 높은 아군', wait:'행동 게이지가 가장 빈 아군', apart:'가장 먼 동료'
};
var effects = {
  double:'두 번 더 벤다', pierce:'방어를 무시하고 찌른다', smash:'적이 다칠수록 세게 내리친다',
  drink:'한 번 더 치고 그만큼 내 체력을 채운다', share:'한 번 더 치고 그만큼 가장 다친 아군을 고친다',
  cut:'베고 방어를 낮춘다', blast:'한 번 더 치고 행동 게이지를 깎는다', rebound:'받아치고 내게 보호막을 친다',
  seed:'6초 안에 다음 기본 공격을 맞으면 한 번 더 터진다', relay:'6초 안에 이 적을 기본 공격으로 먼저 친 아군의 행동 게이지 +10',
  wash:'젖게 하고 행동 게이지를 깎는다', tide:'젖으면 더 세게 때리고 물을 끼얹는다',
  spark:'젖은 적에게 두 배로 번개를 내린다', ignite:'불을 붙인다. 이미 타면 불꽃이 터진다',
  poison:'독을 건다', burn:'불을 붙인다', venom:'독을 걸고 공격을 낮춘다',
  delay:'행동 게이지를 22 깎는다', tax:'행동 게이지를 최대 14 훔쳐 내게 옮긴다', steal:'행동 게이지를 최대 14 빼앗아 가장 다친 아군에게 준다',
  snare:'느리게 만든다', ice:'느리게 하고 행동 게이지도 8 깎는다', silk:'느리게 하고 공격을 낮춘다',
  expose:'표식을 남기고 방어를 낮춘다', hunt:'표식을 남겨 아군 모두 더 세게 치게 한다',
  'break':'4초 동안 방어를 17% 낮춘다', fear:'공격과 방어를 함께 낮춘다', rewindFoe:'지금 찬 행동 게이지의 34%를 깎는다',
  stomp:'찍어서 느리게 한다', push:'한 칸 민다. 막히면 한 번 더 친다', gravity:'한 칸 당긴다. 못 당기면 느리게 한다',
  magnet:'두 적을 한 칸씩 당긴다. 움직일 수 없으면 행동 게이지를 깎는다',
  taunt:'나를 노리게 한다', tauntGuard:'보호막을 두르고 두 칸 안의 적을 도발한다',
  adapt:'행동 게이지가 60 이상이면 깎고, 아니면 체력이 반 이하일 때 추가타, 그 밖엔 방어를 낮춘다', contrast:'타는 적은 얼리고 나머지는 불태운다',
  order:'공격과 행동 게이지를 올린다', banner:'보호막을 씌우고 공격을 높인다', wall:'보호막을 씌운다',
  warm:'체력을 채우고 남은 몫은 보호막으로 돌린다', brace:'방어를 높이고 붙은 적을 되친다',
  riposte:'붙어서 때리는 적을 되친다', heal:'잃은 체력 일부를 되찾는다', cure:'해로운 효과를 풀고 보호막을 준다',
  tonic:'해로운 효과를 풀고 체력을 채운다', feast:'체력과 행동 게이지를 채운다', escape:'보호막과 행동 게이지를 준다',
  rewind:'대기 시간이 가장 길게 남은 일반 기술을 2초 앞당긴다. 없으면 행동 게이지를 준다',
  aim:'6초 안에 다음 기본 공격이 방어를 꿰뚫는 한 발을 더 쏜다', firehand:'6초 안에 다음 기본 공격에 불을 붙인다',
  rush:'행동 게이지 +20', spring:'둔화를 풀고 행동 게이지를 채운다', wind:'마나 +6. 넘친 몫은 행동 게이지로 간다',
  adaptAid:'해로운 효과가 있으면 풀고, 체력이 반 이하면 고치고, 아니면 보호막을 준다',
  copy:'공격과 방어 중 더 센 가호를 따라 한다. 없으면 되칠 준비를 한다'
};
function defensive(k) { return k === 'save' || k === 'guard' || k === 'arrow' || k === 'aid'; }
DS.secondInfo = function (id) {
  var g = book[id]; if (!g || !g.name) return null;
  return describe(g);
};
function describe(g) {
  var t = g.when, a = g.aim, w = when[t], aim = aims[a];
  if (a === 'both') aim = defensive(t) ? '나와 맞은 동료' : '나와 가장 가까운 동료';
  if (a === 'mark' && (defensive(t) || /^(hurt|shot|close|risk)$/.test(t))) aim = '때린 적';
  if (!defensive(t) && !/^(hurt|shot|close|risk|cast)$/.test(t)) w = '기본 공격 · ' + w;
  return {name:g.name, when:w, aim:aim, effect:effects[g.act], cd:CD};
}
DS.kinInfo = function (g,L) {
  var info=describe(g);
  info.cd=DS.kinCD(L);
  info.backup='조건을 못 채워도 기본 공격 '+DS.kinHits(L)+'회 적중 시 발동';
  return info;
};
function field(s) { return (s.mode === 'scn' || s.mode === 'zone') && s.expRound == null && !s.result; }
var ME = 'ally', VS = false;

function see(s, u, f) {
  var side = ME, vs = VS;
  VS = !!(s.vs || u.sky); ME = VS ? u.side : 'ally';
  try { return f(); } finally { ME = side; VS = vs; }
}
function friend(a) { return a.side === ME && !a.dead && !a.veil && !a.gone && (VS || !a.arena) && (a.role === 'cmd' || a.role === 'merc' || a.sky); }
function foe(s, a) { return a && (VS ? a.side !== ME && a.side !== 'neutral' : a.side === 'enemy') && a.hp > 0 && !a.dead && !a.veil && !a.gone && (VS || !a.arena && a.aggro) && !(a.calmT > s.t || a._invT > s.t); }
function talent(u) {
  if (u.kinArt && (!VS || u.sky) && friend(u)) return u.kinArt;
  return u.wiSt && friend(u) && DS.tierOfL(u.L) >= 2 && book[u.wiSt];
}
function memo(u) {
  var id=u.kinArt?u.kinArt.id:u.wiSt;
  if (!u._second || u._second.id !== id) u._second = {id:id, n:0, ready:0};
  return u._second;
}
function hp(a) { return a.hp / a.mhp; }
function power(a) { return Math.max(a.atk || 0, a.mag || 0, 1); }
function allies(s) { return s.units.filter(friend); }
function enemies(s, u) { return s.units.filter(function (a) { return foe(s,a) && dist(u,a) <= 7; }); }
function near(a) { return function (b) { return dist(a,b); }; }
function rank(list, f) { return list.slice().sort(function (a,b) { return f(a)-f(b); }); }
function select(s, u, v, mate, a) {
  if (a === 'mark') return [v];
  if (a === 'self') return [u];
  if (a === 'ally') return [mate];
  var list, other;
  if (/^(both|weak|two|front|rear|side|high|wait|apart)$/.test(a)) {
    list = allies(s);
    if (a === 'two' || a === 'weak') return rank(list,hp).slice(0,a === 'two' ? 2 : 1);
    if (a === 'front' || a === 'rear') list = rank(list,near(v));
    if (a === 'high') list = rank(list,power);
    if (a === 'wait') list = rank(list,function (b) { return b.gauge; });
    if (a === 'side' || a === 'apart' || a === 'both') {
      list = rank(list.filter(function (b) { return b !== u; }),near(u));
      if (a === 'both') return mate || list.length ? [u,mate || list[0]] : [u];
    }
    return [(/^(rear|high|apart)$/.test(a) ? list[list.length-1] : list[0]) || u];
  }
  list = enemies(s,u);
  if (a === 'wave') return rank(list.filter(function (b) { return dist(u,b)<=2; }),near(u)).slice(0,3);
  if (a === 'fastest') return rank(list,function (b) { return -b.gauge; }).slice(0,1);
  if (a === 'heavy') return rank(list,function (b) { return -b.mhp; }).slice(0,1);
  if (a === 'low') return rank(list,hp).slice(0,1);
  if (a === 'near') return rank(list,near(u)).slice(0,1);
  if (a === 'far') return rank(list,near(u)).slice(-1);
  other = rank(list.filter(function (b) { return b !== v && dist(v,b)<=2; }),near(v));
  if (a === 'next') return [other[0] || v];
  if (a === 'line') {
    var x = v.x-u.x, y = v.y-u.y;
    return [v].concat(other.filter(function (b) {
      var dx = b.x-v.x, dy = b.y-v.y;
      return x*dy === y*dx && dx*x+dy*y > 0;
    }).slice(0,2));
  }
  return [v].concat(other.slice(0,a === 'twin' ? 1 : 2));
}

function gauge(s,v,n,u) {
  var before = v.gauge;
  v.gauge = Math.max(0,Math.min(100,before+(n<0 && v.role === 'boss' ? n/2 : n)));
  var d = v.gauge-before;
  if (d) s.emit({t:'gauge',id:v.id,v:Math.round(d),by:u.id});
  return d;
}
function buff(s,v,k,p,t) {
  var b = v.buffs[k];
  if (p<0 && v.role === 'boss') p = Math.round(p/2);
  if (b && (p*b.p<0 || Math.abs(b.p)>Math.abs(p) || (b.p===p && b.t>=t))) return false;
  v.buffs[k] = {p:p,t:t};
  if (k === 'shd') v.buffs[k].mx = p;
  s.emit({t:'buff',id:v.id,s:k,p:p});
  return true;
}
function cleanse(s,v,slow) {
  if (slow ? !v.st.slow : !DS.aiDirty(v)) return false;
  if (slow) { delete v.st.slow; s.emit({t:'statusEnd',id:v.id,s:'slow'}); }
  else {
    v.st = {};
    for (var k in v.buffs) if (v.buffs[k].p<0) delete v.buffs[k];
    s.emit({t:'cleanse',id:v.id});
  }
  return true;
}
function pull(s,v,to) {
  if (!to || dist(v,to)<=1 || v.role==='boss' || v.fw>1 || v.fh>1) return false;
  var dx=to.x-v.x, dy=to.y-v.y, x=v.x, y=v.y;
  if (Math.abs(dx)>=Math.abs(dy)) x+=dx>0?1:-1; else y+=dy>0?1:-1;
  if (!s.pass(v.mt,x,y) || s.occ[y*s.w+x]) return false;
  s.moveTo(v,x,y);
  s.emit({t:'knock',id:v.id,x:x,y:y,pull:1});
  return true;
}
function taunt(s,u,v) {
  if (v.hateT>s.t && v.hateP>20) return false;
  v.hate=u.id; v.hateT=s.t+(v.role==='boss'?1:2); v.hateP=20;
  s.emit({t:'taunt',id:u.id,n:1,ids:[v.id],sk:1});
  return true;
}
function hit(s,u,v,k,pure) {
  if (!foe(s,v) || !friend(u) || s.result) return 0;
  var a=power(u)*s.bf(u,'atk'), d=pure ? 0 : (u.dtype==='phys'?v.def:v.res)*s.bf(v,'def')*0.5;
  var prev=v.hp, n=Math.max(1,Math.round(k*Math.max(a*0.15,a-d)));
  s.hurt(v,n,u,{type:u.dtype || 'phys',refl:true});
  return Math.max(0,Math.min(prev,prev-v.hp));
}
function effect(s,u,v,k,scale,other) {
  var amount=Math.max(1,Math.round(power(u)*scale*0.36)), n, a, b, key, ok=false;
  function strike(m,pure) { var h=hit(s,u,v,m*scale,pure); if (h) ok=true; return h; }
  function gain(p) { if (gauge(s,v,p,u)) ok=true; }
  function give(key,p,t) { if (buff(s,v,key,p,t || 4)) ok=true; }
  function status(key,t,p) {
    if (v.dead || s.result || v.st[key] && v.st[key].p>(p||0)) return;
    if (s.addStatus(v,key,t,p,u.id)) ok=true;
  }
  function heal(p) { var h=s.heal(v,p,false,u); if (h) ok=true; return h; }
  function wall(p) { if (p>0) give('shd',p,5); }
  switch (k) {
    case 'double': strike(0.22); strike(0.22); break;
    case 'pierce': strike(0.32,true); break;
    case 'smash': strike(0.25+0.42*(1-hp(v))); break;
    case 'drink': case 'share':
      a=k==='drink'?u:rank(allies(s),hp)[0];
      n=strike(0.15); if (n && !s.result) s.heal(a,n,false,u);
      break;
    case 'cut': give('def',-9); strike(0.24); break;
    case 'blast': gain(-7); strike(0.28); break;
    case 'rebound': ok=buff(s,u,'shd',amount,4); strike(0.24); break;
    case 'seed': case 'relay': case 'aim': case 'firehand':
      v['_second_'+k]={by:u.id,until:s.t+6,scale:scale}; ok=true; break;
    case 'wash': status('wet',5); gain(-10); break;
    case 'tide': n=v.st.wet?0.54:0.27; status('wet',5); strike(n); break;
    case 'spark': strike(v.st.wet?0.64:0.32,true); break;
    case 'ignite': if (v.st.burn) strike(0.5); else status('burn',5,1); break;
    case 'poison': status('poison',7,1); break;
    case 'burn': status('burn',5,1.5); break;
    case 'venom': status('poison',5,1); give('atk',-7); break;
    case 'delay': gain(-22); break;
    case 'tax': case 'steal':
      n=-gauge(s,v,-14,u);
      if (n) { gauge(s,k==='tax'?u:rank(allies(s),hp)[0],n,u); ok=true; }
      break;
    case 'snare': status('slow',3); break;
    case 'ice': status('slow',1.6); gain(-8); break;
    case 'silk': status('slow',1.8); give('atk',-8); break;
    case 'expose': status('mark',3,6); give('def',-8); break;
    case 'hunt': status('mark',4,10); break;
    case 'break': give('def',-17); break;
    case 'fear': give('def',-8); give('atk',-8); break;
    case 'rewindFoe': gain(-Math.ceil(v.gauge*0.34)); break;
    case 'stomp': status('slow',1.6); strike(0.24); break;
    case 'push': if (s.push1(u,v)) ok=true; else strike(0.34); break;
    case 'gravity': if (pull(s,v,u)) ok=true; else status('slow',2.6); break;
    case 'magnet': if (pull(s,v,other)) ok=true; else gain(-15); break;
    case 'taunt': ok=taunt(s,u,v); break;
    case 'tauntGuard':
      wall(amount);
      select(s,u,null,null,'wave').forEach(function (e) { if (taunt(s,u,e)) ok=true; });
      break;
    case 'adapt':
      if (v.gauge>=60) gain(-22); else if (hp(v)<=0.5) strike(0.5); else give('def',-14);
      break;
    case 'contrast':
      if (v.st.burn) { status('slow',2); gain(-9); } else status('burn',5,1.5);
      break;
    case 'order': give('atk',8); gain(8); break;
    case 'banner': give('atk',7); wall(amount); break;
    case 'wall': wall(Math.round(amount*1.6)); break;
    case 'warm': wall(amount-heal(amount)); break;
    case 'brace': give('def',10); give('ctr',16,2); break;
    case 'riposte': give('ctr',25,3); break;
    case 'heal': heal(Math.min(amount*2,(v.mhp-v.hp)*0.12)); break;
    case 'cure': ok=cleanse(s,v); wall(amount); break;
    case 'tonic': ok=cleanse(s,v); heal(amount); break;
    case 'feast': heal(amount); gain(8); break;
    case 'escape': wall(amount); gain(10); break;
    case 'rewind':
      n=0;
      for (key in v.cd) if (v.skills.indexOf(key)>=0 && v.cd[key]>n && DS.SKILLS[key] && !DS.SKILLS[key].ult) { n=v.cd[key]; a=key; }
      if (a) { v.cd[a]=Math.max(0,n-2); ok=true; } else gain(12);
      break;
    case 'rush': gain(20); break;
    case 'spring': ok=cleanse(s,v,true); gain(14); break;
    case 'wind':
      n=Math.min(6,Math.max(0,(v.mmp||0)-(v.mp||0)));
      if (n) { v.mp+=n; ok=true; }
      gain(2*(6-n)); break;
    case 'adaptAid':
      if (DS.aiDirty(v)) ok=cleanse(s,v);
      else if (hp(v)<=0.5) heal(amount*2); else wall(Math.round(amount*1.4));
      break;
    case 'copy':
      n=0;
      s.units.forEach(function (f) {
        if (f===u || !(friend(f) || foe(s,f)) || dist(u,f)>7) return;
        ['atk','def'].forEach(function (c) { b=f.buffs[c]; if (b && b.p>n) { n=b.p; a=c; } });
      });
      if (a) give(a,Math.min(15,n)); else give('ctr',20,3);
      break;
  }
  return ok;
}
function fire(s,u,g,v,mate) {
  var m=memo(u);
  if (s.result || m.ready>s.t || !friend(u)) return;
  if (!foe(s,v)) v=rank(enemies(s,u),near(u))[0];
  if (!v || dist(u,v)>7) return;
  var list=select(s,u,v,mate,g.aim), done=[];
  list.forEach(function (b,i) {
    if (!b || s.result || u.dead || !(friend(b) || foe(s,b))) return;
    if (effect(s,u,b,g.act,1/Math.sqrt(list.length),list[1-i])) done.push(b.id);
  });
  if (!done.length) return;
  var event={t:'second',id:u.id,wi:g.id,ids:done,help:list[0].side===ME};
  if (g===u.kinArt) {
    m.n=0; m.ready=s.t+DS.kinCD(u.L); event.kinArt=g;
  } else m.ready=s.t+CD;
  s.emit(event);
}

function follow(s,u,v) {
  ['seed','relay','aim','firehand'].forEach(function (key) {
    var a=key==='aim' || key==='firehand' ? u : v, k='_second_'+key, tip=a[k];
    if (!tip) return;
    delete a[k];
    var owner=s.byId[tip.by];
    if (tip.until<s.t || !owner || !friend(owner) || !foe(s,v) || s.result) return;
    if (key==='relay') gauge(s,u,10,owner);
    if (key==='seed') hit(s,owner,v,0.56*tip.scale);
    if (key==='aim') hit(s,u,v,0.36,true);
    if (key==='firehand') s.addStatus(v,'burn',5,1.5,owner.id);
  });
}
DS.secondHit = function (s,u,v,before) { return see(s,u,function () { return hit2(s,u,v,before); }); };
function hit2(s,u,v,before) {
  if (!field(s) || !friend(u) || (v.arena && !VS)) return;
  var g=talent(u), t=g && g.when, m=g && memo(u), last=m && m.last, team=v._secondBy && v._secondBy!==u.id && s.t-v._secondAt<=4;
  v._secondBy=u.id; v._secondAt=s.t;
  if (m) { m.last=v.id; if (!u.kinArt || m.ready<=s.t) m.n++; }
  if (v._second_seed || v._second_relay || u._second_aim || u._second_firehand) follow(s,u,v);
  if (!g || m.ready>s.t || s.result || u.dead) return;

  if (u.kinArt && m.n>=DS.kinHits(u.L)) { fire(s,u,g,v); return; }
  if (v.dead) { if (t==='kill') fire(s,u,g,null); return; }
  if (!foe(s,v)) return;
  var ok=false;
  switch (t) {
    case 'repeat': ok=last===v.id; break;
    case 'swap': ok=last && last!==v.id; break;
    case 'third': ok=m.n%3===0; break;
    case 'run': ok=u._stT!=null && s.t-u._stT<2; break;
    case 'plant': ok=s.t-(u._stT||0)>=2; break;
    case 'pair': case 'alone':
      ok=allies(s).some(function (b) { return b!==u && dist(u,b)<=2; }) === (t==='pair'); break;
    case 'duel': case 'pack':
      ok=enemies(s,u).some(function (b) { return b!==v && dist(v,b)<=2; }) === (t==='pack'); break;
    case 'high': ok=before>=0.8*v.mhp; break;
    case 'low': ok=hp(v)<=0.5; break;
    case 'brave': ok=hp(u)<=0.5; break;
    case 'team': ok=team; break;
    case 'revenge': ok=m.attacker===v.id && s.t-m.at<=6; break;
    case 'dirty': ok=DS.aiDirty(v); break;
    case 'ready': ok=v.gauge>=50; break;
    case 'line': ok=v.x===u.x || v.y===u.y; break;
    case 'big': ok=v.mhp>=u.mhp; break;
    case 'far': ok=dist(u,v)>=3; break;
  }
  if (ok) fire(s,u,g,v);
};
DS.secondHurt = function (s,v,src) { return see(s,v,function () { return hurt2(s,v,src); }); };
function hurt2(s,v,src) {
  if (!field(s) || !friend(v) || !foe(s,src)) return;
  var close=dist(v,src)<=1, low=hp(v)<=0.5;
  allies(s).forEach(function (u) {
    var g=talent(u); if (!g || src.dead || s.result) return;
    var t=g.when, ok=false;
    if (u===v) {
      if (t==='revenge') { var m=memo(u); m.attacker=src.id; m.at=s.t; }
      ok=t==='hurt' || (t==='risk' && low) || (t==='close' && close) || (t==='shot' && !close);
    } else {
      ok=t==='aid' || (t==='save' && low) || (t==='guard' && dist(u,v)<=2) || (t==='arrow' && !close);
    }
    if (ok) fire(s,u,g,src,v);
  });
};
DS.secondCast = function (s,u) { return see(s,u,function () { return cast2(s,u); }); };
function cast2(s,u) {
  var g=talent(u);
  if (g && g.when==='cast' && field(s)) fire(s,u,g,null);
};
})();






(function () {
'use strict';
var G = DS.GRADES;
if (G && G[4]) G[3] = { name: G[4].name, mul: G[4].mul, p: 0, col: G[4].col, gone: 1 };
if (DS.BN && DS.BN.gmul) DS.BN.gmul[3] = DS.BN.gmul[4];
if (DS.gradeVars) DS.gradeVars();
DS.CAST_G = 4;
DS.noRareG = function (g) { return Math.round(+g) === 3 ? 4 : g; };
var gn0 = DS.gradeNum;
if (gn0) DS.gradeNum = function (g) { var n = gn0(g); return n === 3 ? 4 : n; };
var rr0 = DS.RET_RG;
if (rr0) DS.RET_RG = function (tier) { var g = rr0(tier); return g === 3 ? (tier <= 4 ? 2 : 4) : g; };
var po0 = DS.potOf;
if (po0) DS.potOf = function (s, sp, r, hi) { var p = po0.apply(this, arguments); return p === 3 ? (((+r || 0) * 997) % 1 < 0.5 ? 2 : 4) : p; };      // 2.25.0: 받은 굴림에서 정한다 (공용 Math.random 이면 같은 판이 다르게 흘렀다)
var am0 = DS.addMerc;
if (am0) DS.addMerc = function (save, type, g, owner) { return am0.call(this, save, type, Math.round(+g) === 3 ? 4 : g, owner); };

DS.noRare = function (s) {
  if (!s || typeof s !== 'object') return false;
  var n = 0, fx = function (o, k) { if (o && typeof o === 'object' && Math.round(+o[k]) === 3) { o[k] = 4; n++; } };
  (Array.isArray(s.mercs) ? s.mercs : []).forEach(function (m) { fx(m, 'g'); });
  var C = s.chars && typeof s.chars === 'object' ? s.chars : {}, k;
  for (k in C) if (Object.prototype.hasOwnProperty.call(C, k) && C[k]) fx(C[k].ps, 'g');
  (Array.isArray(s.fallen) ? s.fallen : []).forEach(function (f) { fx(f, 'g'); });
  var P = s.lin && s.lin.P && typeof s.lin.P === 'object' ? s.lin.P : {};
  for (k in P) if (Object.prototype.hasOwnProperty.call(P, k) && P[k]) { var p = P[k]; fx(p, 'g'); fx(p, 'rg'); fx(p.snap, 'g'); fx(p.ya, 'g'); fx(p.sn, 'g'); }
  return n > 0;
};
})();





var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function sv() { return DS.G && DS.G.save; }
function cnt(f) { try { return f(sv()); } catch (x) { return ''; } }
var TABS = [
  { k: 'mon', n: '몬스터', fn: 'dexOpen', c: function (s) { var c = DS.dexCount(s); return c.n + '/' + c.of; } },
  { k: 'leg', n: '전설', fn: 'openDex', c: function (s) { var d = DS.legDex(s); return d.filter(function (x) { return x.found; }).length + '/' + d.length; } },
  { k: 'wi', n: '위인', fn: 'wiDexOpen', c: function (s) { var d = DS.wiDex(s); return d.filter(function (r) { return r.st !== 'none'; }).length + '/' + d.length; } },
  { k: 'trio', n: '삼합', fn: 'trioDex', c: function (s) { var k = DS.trioKeys(); return k.filter(function (x) { return DS.trioSeen(s, x); }).length + '/' + k.length; } },
  { k: 'nem', n: '숙적', fn: 'nemOpen', c: function (s) { var c = DS.nemCount(s); return c.live ? c.live + '명' : '없음'; } }
];
DS.DEXHALL = TABS;
var raw = {};
TABS.forEach(function (t) { if (typeof DS[t.fn] === 'function') raw[t.fn] = DS[t.fn]; });
function live() { return TABS.filter(function (t) { return raw[t.fn]; }); }
var icons = { mon: 'skull', leg: 'shop_weapon', wi: 'crown', trio: 'people', nem: 'sk_attack' };
function tabsHtml(cur) {
  return '<nav class="dxtab" role="tablist" aria-label="도감">' + live().map(function (t) {
    var on = t.k === cur;
    return '<button type="button" class="dxt' + (on ? ' on' : '') + '" role="tab" aria-selected="' + on + '" data-dxt="' + t.k + '" tabindex="' + (on ? 0 : -1) + '"><i aria-hidden="true">' + DS.ui.svg(icons[t.k],20) + '</i><b>' + esc(t.n) + '</b><small class="num">' + esc(cnt(t.c)) + '</small></button>';
  }).join('') + '</nav>';
}

function host(t, args, hall) {
  var U = DS.ui, pane = document.createElement('div'), s0 = U.sheet, o0 = U.overlay;
  pane.className = 'dxpane dxp-' + t.k;
  pane.close = function () { if (hall.close) hall.close(); };
  U.sheet = function (title, render, cls, after) {
    pane.dxCls = cls || ''; pane.dxTitle = title || '';
    pane.draw = function () { pane.innerHTML = render(); U.hydrate(pane); if (after) after(pane, pane); };
    pane.draw(); return pane;
  };
  U.overlay = function (html, cls) { pane.dxCls = cls || ''; pane.innerHTML = html; return pane; };
  try { raw[t.fn].apply(null, args || []); } catch (x) { if (DS.DEBUG) throw x; } finally { U.sheet = s0; U.overlay = o0; }
  return pane;
}
function show(hall, k, args) {
  var t = live().filter(function (x) { return x.k === k; })[0] || live()[0]; if (!t) return;
  var sb = hall.querySelector('.sb'), cache = hall.dxCache || (hall.dxCache = {});

  if (hall.pane) hall.pane.dxTop = sb.scrollTop;
  hall.dxKey = t.k; last = t.k;
  hall.querySelectorAll('.dxt').forEach(function (b) {
    var on = b.dataset.dxt === t.k;
    b.classList.toggle('on', on); b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1;
  });
  if (!cache[t.k] || (args && args.length)) cache[t.k] = host(t, args, hall);
  hall.pane = cache[t.k];
  hall.pane.setAttribute('role', 'tabpanel'); hall.pane.setAttribute('aria-label', t.n);

  (hall.dxCls || []).forEach(function (c) { hall.classList.remove(c); });
  hall.dxCls = String(hall.pane.dxCls || '').split(/\s+/).filter(function (c) { return c && c !== 'sub' && c !== 'dxhall' && !hall.classList.contains(c); });
  hall.dxCls.forEach(function (c) { hall.classList.add(c); });
  hall.dxTitle = hall.pane.dxTitle || (t.k === 'wi' ? '위인 도감' : '');
  sb.replaceChildren(hall.pane); sb.scrollTop = hall.pane.dxTop || 0;
}
var last = 'mon';

DS.dexHallOpen = function (k, args) {
  var U = DS.ui; if (!U || !U.sheet || !sv() || !live().length) return null;
  k = k || last;
  var hall = document.querySelector('#app .ov.dxhall:not(.ghost)');
  if (hall && hall.isConnected) { if (U.A) U.A('tap'); show(hall, k, args); return hall; }
  hall = U.sheet('도감소', function () { return ''; }, 'dxhall', function (body, o) { if (o.pane && o.pane.parentNode !== body) { body.appendChild(o.pane); } });
  var hd = hall.querySelector('.sheet > .sh'); if (hd) hd.insertAdjacentHTML('afterend', tabsHtml(k));
  hd.querySelector('h3').insertAdjacentHTML('beforebegin', '<i class="dxbook" aria-hidden="true">' + U.svg('tw_book',26) + '</i>');
  hd.insertAdjacentHTML('beforeend', '<button class="dxtop" type="button">맨 위로 ↑</button>');
  hd.querySelector('.dxtop').onclick = function () {
    hall.querySelector('.sb').scrollTop = 0; hall.querySelector('.dxt.on').focus({ preventScroll: true });
  };
  hall.querySelector('.dxtab').addEventListener('keydown', function (e) {
    var tabs = [].slice.call(this.querySelectorAll('.dxt')), i = tabs.indexOf(e.target);
    if (i < 0 || !/^(ArrowLeft|ArrowRight|Home|End)$/.test(e.key)) return;
    e.preventDefault();
    var b = tabs[e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : (i + tabs.length + (e.key === 'ArrowRight' ? 1 : -1)) % tabs.length];
    b.click(); b.focus();
  });
  hall.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-dxt]'); if (!b || !hall.contains(b)) return;
    if (b.dataset.dxt === hall.dxKey) return;
    if (U.A) U.A('tap'); show(hall, b.dataset.dxt);
  });
  show(hall, k, args);
  return hall;
};

TABS.forEach(function (t) { if (raw[t.fn]) DS[t.fn] = function () { return DS.dexHallOpen(t.k, [].slice.call(arguments)); }; });

var T = DS.DEXHALL_TXT = { rowN: '도감소', rowSub: '위인과 몬스터 등', link: '도감소', linkSub: '위인과 장비 등' };
var rows0 = DS.ltTownRows, click0 = DS.ltTownClick, links0 = DS.ltLinks;
DS.ltTownRows = function (row, s) { return (rows0 ? rows0.apply(this, arguments) : '') + row('dxh', 'tw_book', T.rowN, T.rowSub); };
DS.ltTownClick = function (k, o) { if (k === 'dxh') { DS.dexHallOpen(); return true; } return click0 ? click0.apply(this, arguments) : false; };
DS.ltLinks = function (s) { return (links0 ? links0.apply(this, arguments) : '') + (s ? '<button class="plk" data-dxhall="1"><b>' + esc(T.link) + '</b><small>' + esc(T.linkSub) + '</small></button>' : ''); };
if (typeof document !== 'undefined') document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-dxhall]'); if (!b) return; if (DS.ui && DS.ui.A) DS.ui.A('tap'); DS.dexHallOpen(); });
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var U = DS.ui; if (!U || typeof document === 'undefined') return;
var esc = U.esc, glass = '<svg class="findglass" aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="10" cy="10" r="6.5"/><path d="M15 15L21 21"/></svg>';
function icon(k) { return '<i aria-hidden="true">' + U.svg(k,22) + '</i>'; }
function compact(t) { return t.toLowerCase().replace(/\s+/g, ''); }
function terms(t) {
  t = compact(t);
  return t + '|' + t.replace(/[가-힣]/g, function (c) { return 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'[Math.floor((c.charCodeAt(0)-44032)/588)]; });
}

DS.dexBrowse = function (o, kind, rows, detail) {
  var trio = kind === 'trio', mon = kind === 'mon', selected, panel;
  var kinds = { boss: '시나리오 보스', scn: '시나리오 보상', zone: '들판의 적', field: '들판 보스', pit: '갱도' };
  var labels = {}, index = {}, states = { seen: mon ? '만난 몬스터' : trio ? '함께 출전' : '찾은 장비', new: mon ? '못 만난 몬스터' : trio ? '아직 안 나감' : '못 찾은 장비' };
  if (mon) states.weak = '약점 확인';
  else if (!trio) { states.held = '가진 장비'; states.had = '지금은 없음'; }
  if (mon) Object.keys(DS.ZONES).forEach(function (k) { if (DS.ZONES[k].mobs) labels[k] = DS.ZONES[k].name; });
  rows.forEach(function (x) {
    if (trio) x.split('+').forEach(function (c) { labels[c] = DS.trioClsName(c); });
    else if (mon) labels[x.zone || '_'] = x.zone ? DS.ZONES[x.zone].name : '그 밖의 곳';
    else labels[x.kind] = kinds[x.kind];
    index[trio ? x : mon ? x.type : x.id] = x;
  });
  function select(label, choices) {
    return '<select aria-label="' + label + '"><option value="">' + label + '</option>' + Object.keys(choices).map(function (k) {
      return '<option value="' + esc(k) + '">' + esc(choices[k]) + '</option>';
    }).join('') + '</select>';
  }
  var hint = trio ? '병과나 삼합 이름' : mon ? '몬스터, 지역, 약점' : '장비 이름이나 얻는 곳';
  o.querySelector('.dexhd').insertAdjacentHTML('afterend', '<div class="dxfilter"><div class="findline"><label>' + glass +
    '<input type="search" maxlength="40" autocomplete="off" enterkeyhint="search" aria-label="' + hint + '" placeholder="' + hint + '"></label><button data-clear>지우기</button></div><div class="dxcho">' +
    select(trio ? '첫 병과' : mon ? '모든 지역' : '얻는 곳', labels) + (trio ? select('둘째 병과', labels) : '') + select('모든 상태', states) + '</div><p class="findcount" role="status"></p></div>');
  var bar = o.querySelector('.dxfilter'), input = bar.querySelector('input'), choices = bar.querySelectorAll('select'), status = choices[choices.length - 1];
  var cards = [].map.call(o.querySelectorAll('[data-mdx],[data-dex],[data-combo]'), function (b) {
    var x = index[b.dataset.mdx || b.dataset.dex || b.dataset.combo], seen = trio ? DS.trioSeen(DS.G.save, x) : mon ? x.n : x.found;
    var loc = trio ? x.split('+') : [mon ? x.zone || '_' : x.kind], words = b.textContent;
    if (mon && x.places.length) loc = x.places;
    if (!trio) words += ' ' + loc.map(function (k) { return labels[k]; }).join(' ');
    if (mon && seen && x.weak) words += ' ' + x.weak;
    b.setAttribute('aria-expanded','false');
    return { b: b, home: b.parentNode, row: trio ? b.parentNode : b, x: x, seen: seen, loc: loc, words: terms(words) };
  });

  var zoneGrid;
  if (mon) {
    zoneGrid = document.createElement('div'); zoneGrid.className = 'dexg dxzone'; zoneGrid.hidden = true;
    o.appendChild(zoneGrid);
  }
  function clear() {
    if (panel) panel.remove();
    if (selected) { selected.b.setAttribute('aria-expanded','false'); selected.b.classList.remove('cur'); }
    selected = panel = null;
  }
  function filter() {
    clear();
    var q = input.value.toLowerCase().trim().split(/\s+/), state = status.value, n = 0;
    if (trio) {
      if (choices[0].value === choices[1].value) choices[1].value = '';
      [].forEach.call(choices[1].options, function (c) { c.disabled = !!c.value && c.value === choices[0].value; });
    }
    cards.forEach(function (c) {
      c.row.hidden = !q.every(function (w) { return c.words.indexOf(w) >= 0; }) ||
        (!!choices[0].value && c.loc.indexOf(choices[0].value) < 0) || (trio && !!choices[1].value && c.loc.indexOf(choices[1].value) < 0) ||
        (state === 'seen' && !c.seen) || (state === 'new' && !!c.seen) || (state === 'weak' && !c.x.weak) ||
        (state === 'held' && c.seen !== 2) || (state === 'had' && c.seen !== 1);
      if (!c.row.hidden) n++;
    });
    if (mon) {
      var region = choices[0].value;
      if (region || !zoneGrid.hidden) cards.forEach(function (c) { (region ? zoneGrid : c.home).appendChild(c.b); });
      zoneGrid.hidden = !region;
    }
    if (mon) o.querySelectorAll('.dexg:not(.dxzone)').forEach(function (grid) {
      var h = grid.previousElementSibling;
      grid.hidden = !grid.querySelector('.dexc:not([hidden])');
      if (h.matches('.dexmore')) { h.hidden = grid.hidden; h = h.previousElementSibling; }
      h.hidden = grid.hidden;
    });
    bar.querySelector('.findcount').textContent = !n ? '맞는 항목이 없어요. 조건을 바꿔 보세요.' : n === cards.length ? '' : n + '개 표시 · 전체 ' + cards.length + '개';
    var sb = o.closest('.sb'); if (sb) sb.scrollTop = 0;
  }
  bar.addEventListener('change', function (e) { if (e.target.tagName === 'SELECT') filter(); });
  input.oninput = filter;
  input.onkeydown = function (e) { if (e.key === 'Enter' && !e.isComposing) input.blur(); };
  bar.querySelector('[data-clear]').onclick = function () { input.value = ''; choices.forEach(function (s) { s.value = ''; }); filter(); };
  function expand(c, st) {
    var sb = o.closest('.sb'), b = c.b, last = c.row;
    clear();
    selected = c; b.setAttribute('aria-expanded', 'true'); if (!trio) b.classList.add('cur');

    var y = last.offsetTop;
    for (var a = last.nextElementSibling; a; a = a.nextElementSibling) {
      if (a.hidden) continue;
      if (a.offsetTop !== y) break;
      last = a;
    }
    last.insertAdjacentHTML('afterend', detail(c.x, st));
    panel = last.nextElementSibling;
    if (st) panel.querySelector('[aria-pressed="true"]').focus({ preventScroll: true });
    var box = sb.getBoundingClientRect(), rect = panel.getBoundingClientRect();
    if (rect.top < box.top || rect.bottom > box.bottom) sb.scrollTop += Math.min(rect.top - box.top - 6, rect.bottom - box.bottom + 8);
  }
  o.addEventListener('click', function (e) {
    var b = e.target.closest('[data-mdx],[data-dex],[data-combo],[data-stage]');
    if (!b || b.disabled) return;
    if (DS.ui.A) DS.ui.A('tap');
    if (b.dataset.stage) { if (selected) expand(selected, +b.dataset.stage); return; }
    var c = cards.find(function (r) { return r.b === b; });
    if (c === selected) clear(); else if (c) expand(c);
  });

  o.dxShow = function (key) {
    var c = cards.find(function (r) { return (r.b.dataset.mdx || r.b.dataset.dex || r.b.dataset.combo) === key; });
    if (!c) return false;
    if (c.row.hidden) { input.value = ''; choices.forEach(function (s) { s.value = ''; }); filter(); }
    if (c !== selected) expand(c);
    return true;
  };
};
DS.menuShortcuts = function () {
  return '<nav class="quickways" aria-label="바로 가기"><button data-dxhall="1">' + icon('tw_book') + '도감소</button><button data-twopen="1">' + icon('house') + '마을 일</button><button data-hj="bar">' + icon('it_camp') + '막사</button></nav>';
};
DS.menuFindButton = function (o) {
  var hd = o.querySelector('.sh');
  hd.querySelector('h3').insertAdjacentHTML('afterend','<button class="findgo" type="button" aria-label="메뉴 찾기">' + glass + '<span>메뉴 찾기</span></button>');
  hd.querySelector('.findgo').addEventListener('click', function () { find(o); });
};

var groups = [
  ['도감소', [
    ['mon','skull','몬스터','지역과 약점','도감 적 사냥 몹'],
    ['leg','shop_weapon','전설 장비','얻는 곳','전설도감 드롭 획득처 무기 방어구 아이템'],
    ['wi','crown','위인','찾기와 기술 비교','도감 각성 위인도감 영웅 필살기'],
    ['trio','people','삼합','세 병과의 기술','도감 조합 삼합기'],
    ['nem','sk_attack','숙적','마지막으로 본 곳','도감 원수 복수']
  ]],
  ['마을 일', [
    ['merc','shop_merc','영웅관','영웅 모집','뽑기 용병 모집권 뽑는곳 위인'],
    ['forge','tw_anvil','대화공단','대장간 · 장비 강화','장비강화 무기 방어구 전민동 공단'],
    ['church','church','성당','치료 · 합일 · 초월','부상 회복 11단'],
    ['item','shop_item','엑스포코아','잡화점 · 약초','약 사기 물약 소모품 상점 포션 부적 전민동'],
    ['blades','tw_grave','근린공원','칼 뽑기','검 무기 뽑기 칼무덤 전민동 전민근린공원'],
    ['skills','sk_attack','기술 구경','연습 결투','스킬 미리보기 연습전 필살기']
  ]],
  ['부대와 가문', [
    ['party','party','부대','출전과 편성','가주 가문 교체 대열 배치'],
    ['bar','it_camp','막사','대기 중인 사람','부대원 방출 용병'],
    ['people','people','인물','사람과 가족','레벨 순서 비교'],
    ['bag','bag','가방','장비와 소모품','판매 팔기 아이템 착용 인벤토리'],
    ['tree','house','가계도','가문의 기록','조상 가족 족보 후계'],
    ['wed','tw_rings','혼인과 이별','맹주의 혼인','결혼 배우자 이혼'],
    ['mus','tw_museum','가문 박물관','지난 대의 기록','유물 추억'],
    ['saga','scroll','가문사','가문의 이야기','역사 지난 이야기']
  ]],
  ['지도와 도전', [
    ['map','map','지도','지역과 시나리오','이동 보스 다음판 바닥없는갱도 길찾기'],
    ['exp','it_flag','다섯 고개','하루 도전','일일 모집권'],
    ['wk','tw_medal','주간 도전','이번 주 점수','주간도전 기록'],
    ['arena','sk_attack','중앙광장','연무장 · 우리끼리 대련','엑스포아파트 중앙광장 콜로세움 무술대회 겨루기'],
    ['hall','tw_trophy','전설의 전당','다른 부대와 결투','순위 실시간 대전 pvp 챔프'],
    ['shrine','tw_medal','전설의 성소','가장 값진 장비 다섯 점','무기 방어구 가치 순위 주인 전 서버 구경']
  ]],
  ['도움과 설정', [
    ['opt','settings','설정','소리와 진동','음악 배경음 효과음 음량'],
    ['o2','party','조작','이동 방식','터치 조이스틱 화면켜두기'],
    ['o3','settings','화면과 연출','효과와 지도 크기','화질 확대 축소 움직임 그림 이름표'],
    ['o4','map','들판 설정','사냥 수칙','습격 자동사냥'],
    ['o5','scroll','기록과 저장','소식과 계정','공지사항 계정 클라우드 로그인 저장하기 이어하기'],
    ['help','help','도움말','게임하는 법','설명 가이드 초보'],
    ['online','online','현황','모험가 현황','온라인 다른 사람'],
    ['notes','scroll','패치 노트','이번 판 소식','공지 업데이트 버전 변경']
  ]]
];
function find(parent) {
  var s = DS.G.save, dest = Object.create(null), locked = DS.townBusy();
  var html = '<div class="findline"><label>' + glass + '<input type="search" aria-label="메뉴 이름이나 하는 일" placeholder="치료, 강화, 약점…" maxlength="40" autocomplete="off" enterkeyhint="search"></label><button data-clear>지우기</button></div>';
  html += '<p class="findcount" role="status"></p>';
  groups.forEach(function (g, i) {
    html += '<section class="findgroup"><h4>' + g[0] + '</h4><div>';
    g[1].forEach(function (r) {
      var k = r[0], town = i === 1 || ['exp','wk','hall','shrine','arena','wed','mus'].indexOf(k) >= 0;
      if ((!s.lin && ['tree','saga','wed'].indexOf(k) >= 0) || (k === 'o4' && !DS.fieldOptRow)) return;
      var why = town && locked ? (DS.G.scn ? '시나리오가 끝나면' : '전투가 끝나면') : k === 'wk' && DS.wkCan(s) === 'lockScn' ? '시나리오 3을 깬 뒤' : '';
      dest[k] = { key: terms(g[0]+'|'+r[2]+'|'+r[3]+'|'+r[4].replace(/ /g,'|')), dex: i === 0, town: town };
      html += '<button data-place="' + k + '"' + (why ? ' disabled' : '') + '>' + icon(r[1]) + '<span><b>' + esc(r[2]) + '</b><small>' + esc(why || r[3]) + '</small></span></button>';
    });
    html += '</div></section>';
  });
  var o = U.sheet('메뉴 찾기', function () { return html; }, 'findmenu');
  var input = o.querySelector('input'), box = o.querySelector('.sb'), count = o.querySelector('.findcount');
  function filter() {
    var q = compact(input.value), n = 0;
    o.querySelectorAll('.findgroup').forEach(function (group) {
      var start = n;
      group.querySelectorAll('[data-place]').forEach(function (b) {
        b.hidden = dest[b.dataset.place].key.indexOf(q) < 0;
        if (!b.hidden) n++;
      });
      group.hidden = n === start;
    });
    count.textContent = !q ? '' : n ? n + '곳을 찾았습니다' : '찾는 곳이 없어요. 다른 말로 찾아보세요.';
    box.scrollTop = 0;
  }
  input.addEventListener('input', filter);
  input.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.isComposing) input.blur(); });
  o.addEventListener('click', function (e) {
    if (e.target.closest('[data-clear]')) { input.value = ''; filter(); input.focus(); return; }
    var b = e.target.closest('[data-place]'); if (!b || b.disabled || b.hidden) return;
    var k = b.dataset.place, d = dest[k]; if (!d) return;
    o.close();
    if (d.dex) return DS.dexHallOpen(k);
    if (d.town) return DS.townVisit(k, parent);
    if (k === 'tree') return DS.openLineage('tree', null, parent);
    if (k === 'saga') return DS.sagaOpen();
    if (k === 'notes') return DS.openNotes();

    var section = /^o[2-5]$/.test(k), tab = k === 'bar' ? 'party' : section ? 'opt' : k, menu = parent;
    if (!menu.classList.contains('menu')) { parent.close(); menu = document.querySelector('.ov.menu:not(.ghost)'); }
    if (menu) menu.querySelector('[data-tab="' + tab + '"]').click();
    else menu = DS.openMenu(tab);
    if (k === 'bar' || section) menu.querySelector('[data-hj="' + k + '"]').click();
    else menu.querySelector('.sb').scrollTop = 0;
  });
}
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
function clock(s, sc) {
  if (!s || !sc || sc.pit || sc.stand || !DS.scn(sc.id)) return null;
  if (sc.gen) return s.eg && sc.gen === s.eg.gen && s.eg.c[sc.id] ? s.eg : null;
  return !sc.r2 && !DS.egActive(s) && s.cleared[sc.id] ? s : null;
}
function best(book, id) {
  var t = book.bestTenths && book.bestTenths[id];
  return typeof t === 'number' && t > 0 && t <= 864000 && Math.floor(t) === t ? t : 0;
}
DS.journeyClean = function (book, cleared) {
  var raw = book.bestTenths, clean = {};
  if (cleared && raw && typeof raw === 'object' && !Array.isArray(raw)) {
    DS.SCENARIOS.forEach(function (sc) { var t = best(book, sc.id); if (t && cleared[sc.id]) clean[sc.id] = t; });
  }
  if (Object.keys(clean).length) book.bestTenths = clean; else delete book.bestTenths;
};
DS.journeyFix = function (s) { DS.journeyClean(s, s.cleared); };
DS.journeyWin = function (s, sc, sim, out) {
  var book = clock(s, sc);
  if (!book || !sim || sim.mode !== 'scn' || sim.result !== 'win' || !(sim.t > 0) || sim.t > 86400) return;

  if (sc.gen && (!out.eg || out.eg.g !== sc.gen || !!sc.r2 !== !!out.r2)) return;
  var t = Math.max(1, Math.round(sim.t * 10)), old = best(book, sc.id);
  if (!old || t < old) (book.bestTenths || (book.bestTenths = {}))[sc.id] = t;
  out.race = { time: t, prev: old };
};
function stamp(t) { return (t >= 600 ? Math.floor(t / 600) + '분 ' : '') + ((t % 600) / 10).toFixed(1) + '초'; }
DS.journeyTime = function (s, sc) {
  var book = clock(s, sc), t = book && best(book, sc.id);
  return t ? stamp(t) : '';
};
DS.journeyMark = function (r) {
  if (!r) return '';
  var won = !r.prev || r.time < r.prev;
  var compare = !r.prev ? '' : won ? stamp(r.prev - r.time) + ' 단축' : r.time === r.prev ? '최고 기록과 같음' : '최고 ' + stamp(r.prev);
  return '<span class="pace-label">' + (!r.prev ? '첫 기록' : won ? '새 기록' : '걸린 시간') + '</span><b class="pace-value">' +
    stamp(r.time) + (compare ? ' <small>' + compare + '</small>' : '') + '</b>';
};
DS.journeyGoal = function (s) { return DS.pinScn(s) || DS.nextScn(s); };
function hasStories(s) { return DS.SCENARIOS.some(function (sc) { return !!s.cleared[sc.id]; }); }
DS.journeyAvailable = function (s) { return DS.egActive(s) ? !DS.egPassOn(s) && !DS.r2Offer(s) : hasStories(s); };

function replayList(s) {
  var gen = DS.egActive(s), cleared = gen ? s.eg.c : s.cleared;
  return DS.SCENARIOS.filter(function (sc) { return cleared[sc.id]; }).map(function (sc) {
    if (gen) sc = DS.egScn(sc.id, s.eg.gen, s);
    var stars = DS.starsOf(s, sc.id), mission = !DS.msnDone(s, sc.id);
    return { sc: sc, stars: stars, mission: mission, missing: (stars < 3 ? 1 : 0) + (mission ? 1 : 0) };
  }).sort(function (a, b) { return b.missing - a.missing || b.sc.id - a.sc.id; });
}

function progress(s) {
  if (!s.eg || s.eg.gen < 2 || !DS.egOn(s) || DS.egPassOn(s)) return 0;
  var n = DS.SCENARIOS.filter(function (sc) { return s.eg.c[sc.id]; }).length;

  return !s.eg.on && s.openedAt30 && n === 30 && s.eg.c[32] ? 32 : n;
}
if (!DS.ui || typeof document === 'undefined') return;
var U = DS.ui, G = DS.G, esc = U.esc, lv = DS.lvText;
function portrait(sc) {
  var b = sc.boss && DS.BOSSES[sc.boss];
  return '<i class="jr-face" aria-hidden="true">' + (b ? U.sprTag(b.sprite, b.pal, 2) : U.svg('shield', 25)) + '</i>';
}
function stage(s, sc, label, details) {
  var tag = DS.recTag(s, sc);
  return '<button class="jr-stage" data-jsc="' + sc.id + '">' + portrait(sc) +
    '<span><small>' + esc(label) + '</small><b>' + sc.id + '. ' + esc(sc.name) + '</b>' + details + '</span>' +
    '<strong><em class="' + tag.k + '">' + esc(tag.tag || '권장 충족') + '</em>입구로 ›</strong></button>';
}
function grow(s, sc) {
  if (!sc || !s.crest || DS.partyTier(s) >= 8 || !sc.tier) return '';
  var p = DS.fuseProg(s), rows = p.ready.concat(p.low).slice(0, p.of);
  return '<section class="jr-grow"><h4>합일 준비 <b>' + p.n + ' / ' + p.of + '</b></h4>' +
    '<p>' + (p.ok ? '성당에서 한 명을 남기고 두 가문을 잠재울 수 있어요.' : !p.can ? '서로 다른 병과의 가주 셋이 필요해요.' : '7단 Lv10까지 키울 가주 셋을 골라 보세요. 쉬는 가주도 경험치를 받아요.') + '</p>' +
    '<div>' + rows.map(function (c) {
      var ch = c.ch, name = c.role === 'hero' ? DS.charName(ch) : c.who.ttl || c.who.n;
      return '<span>' + U.charSpr(ch, 2) + '<b>' + esc(DS.CLASSES[ch.cls].name) + '</b><small>' + esc(name || '가주') + '</small>' +
        '<small>' + (c.L >= DS.FUSE_MIN ? '준비 끝' : lv(c.L)) + '</small><i><u style="width:' + Math.round(100 * c.L / DS.FUSE_MIN) + '%"></u></i></span>';
    }).join('') + '</div><button data-jwork="party">부대 편성</button><button data-jwork="church">성당에서 보기</button></section>';
}
function hunts(s) {
  var list = DS.bountyList(s).filter(function (b) { return !b.done; });
  if (!list.length) return '';
  return '<section class="jr-hunts"><h4>현상 수배 <b>' + list.length + '건</b></h4>' + list.map(function (b) {
    var z = DS.ZONES[b.zone], risk = z && z.L && DS.partyL(s) < z.L[0];
    return '<button class="jr-stage" data-jhunt="' + esc(b.id) + '"><span><small>' + (risk ? '위험 · ' : '') + esc(b.zoneName) +
      ' · ' + b.have + '/' + b.need + '</small><b>' + esc(b.title) + '</b><small>' + esc(b.reward) + '</small></span><strong>' +
      (G.hunt && G.hunt.id === b.id ? '안내 중' : '길 안내 ›') + '</strong></button>';
  }).join('') + '</section>';
}
function replay(s, candidates, index) {
  var c = candidates[index], sc = c.sc, t = DS.journeyTime(s, sc);
  var info = '<small>' + (c.stars === 3 ? '별 셋 달성' : '별 ' + c.stars + '/3 · 아무도 잃지 않고 승리') + '</small>';
  info += '<small>' + (c.mission ? '훈수 · ' + esc(DS.msnRwText(DS.msnReward(s, sc))) : '훈수 완료') + '</small>';
  if (t) info += '<small class="jr-time">' + (sc.gen ? '이번 대 최고 ' : '내 최고 ') + t + '</small>';
  return '<h4>다시 도전 <b>' + (index + 1) + ' / ' + candidates.length + '</b></h4>' +
    stage(s, sc, c.missing ? '남은 목표' : t ? '기록 단축' : '첫 기록 세우기', info) +
    (candidates.length > 1 ? '<div class="jr-flip"><button data-jflip="-1">‹ 이전 판</button><button data-jflip="1">다른 판 ›</button></div>' : '');
}
function pathNote(sc) {
  var t = sc.r2 ? DS.r2Twist(sc.r2.tw) : null, b = sc.boss && DS.BOSSES[sc.boss];
  return '<small>' + (t ? esc(t.n) : b ? esc(b.name) : '방어전') + ' · 권장 ' + lv(DS.recLOf(sc)) + '</small>';
}
function pathAhead(s, goal) {
  var r = goal.r2, tw = r && DS.r2Twist(r.tw), g = s.eg.gen;
  var more = DS.r2Sort(s, DS.SCENARIOS.filter(function (sc) { return sc.id !== goal.id && !s.eg.c[sc.id]; })).slice(0, 2);
  var note = '';
  if (tw) {
    note = esc(tw.d) + '.';
    if (r.tw === 'twin') note += ' 목표는 ' + esc(DS.BOSSES[goal.boss].name) + '.';
    if (r.rear) note += ' ' + DS.R2.rearT + '초 뒤에 뒤쪽을 살펴요.';
    if (r.tw === 'hero') note += ' ' + DS.R2.heroT + '초에는 영웅이 와요.';
  } else if (DS.partyL(s) < DS.recLOf(goal)) {
    note = '권장보다 낮아요. 출전할 세 명과 장비를 먼저 살펴보세요.';
  }
  var last = s.eg.roll && s.eg.roll[s.eg.roll.length - 1];
  var banner = '<div class="jr-road"><b>' + (r ? '두 번째 길' : '아는 길') + '</b><span>' +
    (last && last.g === g && last.y > 0 && last.y <= 60 ? esc(DS.standYW(+last.y)) + '의 평화 뒤 · ' : '') + '우리 ' + lv(DS.partyL(s)) + '</span></div>';
  var sky = DS.egDawnGoal(s);
  return banner + stage(s, goal, (s.pin ? '고른 목표' : '다음 판') + ' · ' + DS.ZONES[goal.zone].name, pathNote(goal)) +
    (note ? '<p class="jr-tip">' + note + '</p>' : '') + grow(s, goal) +
    '<p class="jr-tip"><b>' + esc(sky.title) + '</b><br>' + esc(sky.text) + '</p>' +
    (more.length ? '<section><h4>이어지는 길</h4>' + more.map(function (sc) {
      var x = DS.egScn(sc.id, g, s);
      return stage(s, x, DS.ZONES[x.zone].name, pathNote(x));
    }).join('') + '</section>' : '');
}
DS.journeyLink = function (s) {
  if (!hasStories(s)) return '';
  var book = '<button class="jr-open" data-storybook>이야기 다시 보기 ›</button>';
  if (!DS.journeyAvailable(s)) return book;
  return '<div class="jr-links"><button class="jr-open" data-journey>' + U.svg('star', 17) + '<b>' + (DS.egActive(s) ? s.eg.gen + '대 길잡이' : '도전 찾기') + '</b></button>' + book + '</div>';
};

function nightPage(s,id) {
  if (!s.eg || !s.eg.c || !DS.egOn(s)) return null;
  if (!s.eg.c[id] && !(id===29 && s.seen && s.seen['gen'+s.eg.gen+'_29'])) return null;
  return DS.nightClass(s,id);
}
function nightShelf(s) {
  var buttons = [3,13,24,29].map(function(id){
    var scene=nightPage(s,id);
    return scene ? '<button data-night="'+id+'"><small>'+id+'화</small> '+esc(scene.title)+' ›</button>' : '';
  }).join('');
  return buttons ? '<section class="jr-meals nc-pages"><h4>다시 만난 갈림길 <b>'+s.eg.gen+'대째</b></h4><div class="jr-pages">'+buttons+'</div></section>' : '';
}


DS.storybook = function () {
  var s = G.save, done = DS.SCENARIOS.filter(function (sc) { return !!s.cleared[sc.id]; });
  if (!done.length) return;
  var recap = DS.storySoFar(s);
  var n = progress(s), rows = n ? nightShelf(s) + '<h4>본편</h4>' : '', tabs = '', acts = DS.ACTS;
  var dawn = DS.egDawn(s);
  if (dawn) rows = '<button class="jr-end" data-dawn>' + dawn.g + '대째의 아침 · ' + esc(dawn.title) + ' ›</button>' + rows;
  rows += '<button class="jr-end dr-run" data-run-drama>첫 장면부터 이어 보기 ▷</button>';
  for (var i = 0; i < acts.length; i++) {
    var start = acts[i].a, end = acts[i].z;
    var part = done.filter(function (sc) { return sc.id >= start && sc.id <= end; });
    if (!part.length) continue;
    tabs += '<button data-act="' + i + '">' + (i + 1) + '막</button>';
    rows += '<h4 data-part="' + i + '">' + (i + 1) + '막 ' + esc(acts[i].n) + ' <b>' + start + ' ~ ' + end + '화</b></h4><div class="act-q"><b>' + esc(acts[i].q) + '</b>' + (s.cleared[end] ? ' ' + esc(DS.founderText ? DS.founderText(acts[i].r, s) : acts[i].r) : '') + '</div>';
    rows += part.map(function (sc) {
      var pick = DS.chPick(s, sc.id), choice = pick && DS.CHOICE_TXT[sc.id][pick];
      return '<div class="jr-chapter">' + portrait(sc) + '<div><b>' + sc.id + '. ' + esc(sc.name) + '</b>' +
        '<small>' + esc(DS.DRAMA_TITLES[sc.id-1]) + '</small>' + (choice ? '<small>내 선택 · ' + esc(choice.tag) + '</small>' : '') + '</div>' +
        '<button data-read="' + sc.id + '" aria-label="' + sc.id + '번 전투 전">전투 전</button>' +
        '<button data-recall="' + sc.id + '" aria-label="' + sc.id + '번 전투 후">전투 후</button>' +
        '<div class="trail-found">' + esc(DS.storyTrail(s,sc.id).found) + '</div></div>';
    }).join('');
  }
  if (s.cleared[DS.SCENARIOS.length]) rows += '<button class="jr-end" data-endstory>엔딩 다시 보기 ›</button>';
  var o = U.overlay('<header class="sh"><h3>이야기 다시 보기</h3><b>' + done.length + ' / ' + DS.SCENARIOS.length + '편</b></header>' +
    '<div class="jr-acts">' + tabs + '</div><div class="sb">' +
    (recap ? '<section class="trail-now"><b>' + (n ? '이번 선택으로 읽는 본편' : '지금까지의 이야기') + '</b>' + esc(recap) + '</section>' : '<p>지금의 동료와 이번 선택으로 읽어요.</p>') + rows +
    '</div>' +
    '<div class="sfoot"><button class="btn" data-close>돌아가기</button></div>', 'journey jr-book');
  o.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b || !o.isConnected || s !== G.save) return;
    var d = b.dataset;
    if (b.hasAttribute('data-dawn') && dawn) {
      U.A('tap');
      U.story(dawn.lines, null, dawn.title, { shot: { id: 33, gen: dawn.g, dawn: dawn } });
      return;
    }
    if (d.night) {
      var page=nightPage(s,+d.night);
      if (page) {
        U.A('tap');
        U.story(page.lines, null, DS.scn(+d.night).name, {shot:{id:+d.night,after:+d.night!==29},
          night:page.pick ? DS.nightShot(s,+d.night,page.pick) : null});
      }
      return;
    }
    if (d.runDrama != null) { U.A('tap'); DS.runDrama(s, o); return; }
    if (d.act != null) {
      U.A('tap'); o.querySelector('[data-part="' + d.act + '"]').scrollIntoView({ block: 'start' }); return;
    }
    if (d.endstory != null && s.cleared[DS.SCENARIOS.length]) { U.A('tap'); U.story(DS.LORE.ending, null, '엔딩'); return; }
    var id = +(d.read || d.recall), sc = id && DS.scn(id);
    if (!sc || !s.cleared[id]) return;
    var lines = d.read ? sc.intro : sc.outro, pick = DS.chPick(s, id);
    if (d.recall && pick) lines = lines.concat(DS.CHOICE_TXT[id][pick].after);
    U.A('tap'); U.story(lines, null, sc.name);
  });
};
DS.journeyOpen = function (choose) {
  var s = G.save;
  if (!DS.journeyAvailable(s)) return;
  var candidates = replayList(s), index = 0, goal = DS.journeyGoal(s);
  var gen = DS.egActive(s), extra = gen ? '' : grow(s, goal), wanted = hunts(s);
  if (gen && !goal) return;
  var title = gen ? s.eg.gen + '대 길잡이' : '도전 찾기';
  var count = gen ? progress(s) + ' / ' + DS.SCENARIOS.length + '판' : '모은 별 ' + DS.starsTotal(s) + ' / ' + DS.starsMax();
  var top = gen ? pathAhead(s, goal) : goal ? stage(s, goal, s.pin ? '고른 목표' : '다음 시나리오',
    '<small>우리 ' + lv(DS.partyL(s)) + ' · 권장 ' + lv(DS.recLOf(goal)) + '</small>') : '';
  var o = U.overlay('<header class="sh"><h3>' + title + '</h3><b>' + count + '</b></header><div class="sb">' + top +
    extra + (extra ? wanted : '') + (candidates.length ? '<section class="jr-retry" aria-live="polite">' + replay(s, candidates, 0) + '</section>' : '') +
    (extra ? '' : wanted) + '</div><div class="sfoot"><button class="btn" data-close>돌아가기</button></div>', 'journey');
  o.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b || !o.isConnected || s !== G.save) return;
    var d = b.dataset;
    if (d.library != null) { U.A('tap'); DS.storybook(); return; }
    if (d.jflip) {
      index = (index + (+d.jflip) + candidates.length) % candidates.length;
      var r = o.querySelector('.jr-retry'); r.innerHTML = replay(s, candidates, index); U.hydrate(r); U.A('tap');
      r.querySelector('[data-jflip="' + d.jflip + '"]').focus({ preventScroll: true });
      r.scrollIntoView({ block: 'nearest' }); return;
    }
    if (!d.jsc && !d.jhunt && !d.jwork) return;
    o.close(); choose({ id: +d.jsc || 0, hunt: d.jhunt, work: d.jwork });
  });
  return o;
};


DS.journeyRun = function (s, action, parent) {
  if (!action || G.save !== s || parent && !parent.isConnected) return;
  var sc = action.id && DS.scn(action.id), hunt = action.hunt && DS.bountyList(s).filter(function (b) { return String(b.id) === action.hunt; })[0];
  if (!sc && !hunt && !action.work) { U.toast('이 수배는 끝났어요.'); return; }
  var why = action.work ? (DS.townBusy() ? DS.townWorkWhy() : '') : DS.warpWhy(sc ? sc.zone : hunt.zone);
  if (why) { U.A('cancel'); U.toast(why); return; }
  if (parent) parent.close();
  if (sc) DS.journeyGate(sc.id);
  else if (hunt) DS.huntGo(hunt);
  else if (action.work === 'church') DS.townVisit('church');
  else if (action.work === 'party') DS.openMenu('party');
};
DS.journeyAfter = function (s, action) {
  if (G.save !== s || G.scn || G.ending) return;
  if (G.hold || document.querySelector('.ov:not(.ghost)')) { U.toast('소식을 확인한 뒤 지도에서 도전을 고르세요.'); return; }
  DS.journeyRun(s, action);
};
})();

;document.getElementById('firstLight').parts++;
