// 첫걸음 안내 (주인 결정: 처음 하는 사람에게 전체화면과 홈 화면 아이콘을 권한다)
//   언제: 「새로 시작」을 누른 바로 그때, 이름 칸과 서막보다 앞에서 한 번 (ui.js newGame). 서막을 큰 화면으로 보게 하려는 것이다.
//   뜨는 조건 (모두 맞아야 한다):
//     이 기기에서 이 안내를 본 적이 없다 (localStorage 'tenbanners_firstrun' · 저장소가 막힌 창에서는 이 창을 닫을 때까지 한 번)
//     이 기기에 하던 판이 없다
//     지금 전체화면이 아니고, 설치한 아이콘으로 연 것도 아니다
//     둘 가운데 하나는 여기서 정말 된다 (phone.js 의 DS.phone.can). 되는 단추만 보인다
//   그래서 phone.js 가 없는 HTML 하나짜리 판(아티팩트 틀 안)에서는 뜨지 않는다. 눌러도 아무 일 없는 단추는 보이지 않는다.
//   단추: 전체화면은 누른 그 순간에 켠다 (브라우저가 그때만 받는다). 아이콘은 브라우저의 설치 창을 띄우고, 창을 띄울 수 없는 기기는 phone.js 의 기기별 안내를 보여 준다.
//     어느 것을 고르든 끝나면 이름 칸으로 넘어간다. 「지금은 그냥 할게요」와 Esc 는 바로 넘어가고, 설정에도 있다는 한 줄을 한 번 띄운다. 다시 묻지 않는다.
//   새 판을 막지 않는다: 안에서 오류가 나면 안내를 걷고 예전 그대로 넘어간다.
//   시험 (tools/t_firstrun.js): 자동 시험 브라우저(navigator.webdriver)에서는 DS.firstRunForce 가 있어야 뜬다. DS.prologueOff · G.quiet 이면 언제나 뜨지 않는다 (옛 시험이 그대로 돈다).
//     DS.firstRunFail = 'open' (여는 도중에 일부러 오류) · 'tap' (단추를 누를 때 일부러 오류) · DS.firstRunReset() (이 창의 기억을 지운다. 기기 표시는 시험이 지운다)
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var U = DS.ui; if (!U || typeof document === 'undefined') return;
var G = DS.G, KEY = 'tenbanners_firstrun', seenMem = false;
var T = DS.FIRSTRUN = {
  head: '더 크게, 더 편하게',
  why: '화면이 커지고 주소창이 사라져요.',
  full: '전체화면으로 하기',
  home: '앱으로 설치하기',
  skip: '지금은 그냥 할게요',
  later: '전체화면과 앱 설치는 설정에도 있어요.',      // 「지금은 그냥 할게요」를 고른 사람에게 한 번
  nofull: '이 기기에서는 전체화면을 켤 수 없어요.',
  wait: 1200                                                  // 전체화면이 켜지기를 이만큼(ms)까지만 기다린다. 대답이 없어도 넘어간다
};
function A(n) { try { U.A(n); } catch (x) {} }
function seen() { if (seenMem) return true; try { return localStorage.getItem(KEY) === '1'; } catch (x) { return false; } }
function mark() { seenMem = true; try { localStorage.setItem(KEY, '1'); } catch (x) {} }
function robot() { try { return !!navigator.webdriver; } catch (x) { return false; } }
// 지금 여기서 되는 것 (phone.js). 없으면(HTML 하나짜리 판) 아무것도 안 되는 것으로 본다
function can() {
  var c = null;
  try { c = DS.phone && DS.phone.can ? DS.phone.can() : null; } catch (x) { c = null; }
  if (!c || c.isApp) return null;
  var full = !!c.full && !c.isFull && !(DS.phone.auto && DS.phone.auto());      // 저절로 전체화면이 되는 기기에서는 설치만 권한다
  return full || c.home ? { full: full, home: !!c.home } : null;
}
function wanted(hasSave) {
  if (hasSave || seen()) return false;
  if (DS.prologueOff || (G && G.quiet)) return false;
  if (robot() && !DS.firstRunForce) return false;
  return !!can();
}
DS.firstRunWanted = wanted;
DS.firstRunSeen = seen;
DS.firstRunReset = function () { seenMem = false; };
// 한 줄 안내. 바로 뒤에 뜨는 서막은 화면을 통째로 덮으니, 이 한 줄만 그 위로 올린다 (style.css #toast.frtip)
function tip(msg) {
  try {
    U.toast(msg, 4200);
    var t = document.querySelector('#toast'); if (!t) return;
    t.classList.add('frtip'); clearTimeout(tip.t); tip.t = setTimeout(function () { t.classList.remove('frtip'); }, 4700);
  } catch (x) {}
}
function icon(k) { try { return DS.phone.icon ? DS.phone.icon(k) : ''; } catch (x) { return ''; } }
function show(c, next) {
  if (DS.firstRunFail === 'open') throw new Error('firstrun test');
  var html = '<div class="result frun' + (c.full && c.home ? ' two' : '') + '" role="dialog" aria-labelledby="frunH"><h2 id="frunH">' + T.head + '</h2><p>' + T.why + '</p>' +
    (c.full ? '<button type="button" class="btn gold wide" data-fr="full">' + icon('expand') + '<span>' + T.full + '</span></button>' : '') +
    (c.home ? '<button type="button" class="btn wide' + (c.full ? '' : ' gold') + '" data-fr="home">' + icon('home') + '<span>' + T.home + '</span></button>' : '') +
    '<button type="button" class="frun-skip" data-fr="skip">' + T.skip + '</button></div>';
  var o = U.overlay(html, 'modal center frunov'), over = false, busy = false, timer = 0;
  // 넘어간다 (한 번만). 그 사이 다른 일이 안내를 걷어 갔으면(다른 창에서 판이 열렸다 등) 아무것도 하지 않는다
  function go(msg) {
    if (over) return; over = true;
    clearTimeout(timer); document.removeEventListener('keydown', key, true);
    if (!o.isConnected) return;
    try { o.close(); } catch (x) { try { o.remove(); } catch (y) {} }
    next();
    if (msg) tip(msg);
  }
  function key(e) {
    if (e.key !== 'Escape' || over) return;
    if (!o.isConnected) { go(); return; }
    var all = document.querySelectorAll('.ov:not(.ghost)'), top = all[all.length - 1];
    e.preventDefault(); e.stopPropagation();      // 이 글쇠가 바로 뒤에 뜨는 서막(건너뛰기)까지 가지 않게
    if (top && top !== o) { if (top.close) top.close(); return; }      // 위에 뜬 기기별 안내부터 닫는다 (닫히면 넘어간다)
    A('tap'); go(busy ? '' : T.later);
  }
  o.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-fr]') : null; if (!b || over) return;
    if (e.isTrusted && performance.now() - o.born < 250) return;      // 「새로 시작」을 두 번 누른 둘째 탭이 여기 단추에 떨어지지 않게
    var k = b.getAttribute('data-fr');
    if (k === 'skip') { A('tap'); go(busy ? '' : T.later); return; }
    if (busy) return;
    busy = true; A('ok');
    try {
      if (DS.firstRunFail === 'tap') throw new Error('firstrun test');
      if (k === 'full') {
        timer = setTimeout(function () { go(); }, T.wait);
        DS.phone.full(function (ok) { go(ok === false ? T.nofull : ''); });
      } else DS.phone.home(function () { go(); });
    } catch (x) { go(); }
  });
  document.addEventListener('keydown', key, true);
  mark();
  try { var first = o.querySelector('[data-fr]'); if (first) first.focus({ preventScroll: true }); } catch (x) {}
  return o;
}
// ui.js 의 newGame 이 부른다. 안내가 떴으면 true (끝나면 next 를 부른다). 아니면 false (부른 쪽이 바로 넘어간다)
DS.firstRun = function (hasSave, r, next) {
  var c = wanted(hasSave) ? can() : null;
  if (!c) return false;
  var n0 = document.querySelectorAll('.ov.frunov').length;
  try { show(c, next); return true; }
  catch (x) {
    if (DS.DEBUG) try { console.warn('firstrun', x); } catch (y) {}
    try { var all = document.querySelectorAll('.ov.frunov'); for (var i = n0; i < all.length; i++) { if (all[i].close) all[i].close(); else all[i].remove(); } } catch (z) {}      // 반쯤 뜬 안내를 걷는다
    return false;
  }
};
})();
