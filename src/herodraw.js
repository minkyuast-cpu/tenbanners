// 7.8.0 영웅 교환과 한 명씩 보기 (주인의 말: 「영웅도 장비처럼 5명 모으면 한 명 다시 랜덤 뽑기」 「10명 뽑기 하면 한 명씩 넘기면서 결과 보게」)
//   DS.heroSpare(s)   자동으로 고를 만한 사람 (약한 사람부터). 잠금 · 각성 · 찜 · 가족 · 인연 · 병과마다 가장 나은 한 사람은 뺀다
//   DS.heroSwap(s, ids)   다섯에 한 명. 떠난 사람과 모집권을 한 번에 저장하고, 그 모집권으로 바로 부른다. 모집이 안 되면 모집권이 남는다
//   DS.heroWalk(rs, done)   모집 결과를 한 명씩 넘겨 본다. 가장 반가운 사람이 마지막
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var U = DS.ui; if (!U || typeof document === 'undefined') return;
var W = DS.WI || {}, G = DS.G, esc = U.esc, A = U.A;
var N = DS.SWAP.n, TOP = 10;      // 한 번에 많아야 열 명까지 뽑는다
function calm() { return !!(U.calm && U.calm()); }

// ── 고르기 ──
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
    // 떠나는 사람들이 빛이 되어 한가운데로 모이면 새 영웅이 온다. 누르면 바로 넘어간다. 결과는 이미 저장되어 있다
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

// ── 한 명씩 보기 ──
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
  // 화면 어디든 누르면 다음, 옆으로 밀면 앞뒤로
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
