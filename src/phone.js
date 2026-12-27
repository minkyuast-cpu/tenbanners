// 웹판 전용. 설치 요청과 전체 화면은 누른 순간에만 열 수 있다.
// 화면을 다시 그려도 브라우저가 보낸 설치 요청을 잃지 않는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var doc = document, root = doc.documentElement, promptEvent = null, pending = false, waiting = null, born = Date.now();
var WAIT = 3500, EARLY = 15000;      // 설치 창을 띄울 준비가 될 때까지 기다리는 시간 · 페이지를 연 지 이만큼(ms) 안에 눌렀을 때만 기다린다 (그 뒤로는 올 것이 이미 왔다)
var ua = navigator.userAgent;
var apple = /iPad|iPhone|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
var embedded = /KAKAOTALK|Instagram|FBAN|FBAV|NAVER\(|Line\/|; wv\)/i.test(ua);
// 앱 안의 창에서는 설치가 안 된다: 진짜 브라우저로 바로 여는 주소. 길이 없는 앱(아이폰의 인스타그램 등)은 빈 글자 → 주소 복사로 안내한다
function outside() {
  if (!embedded) return '';
  if (/KAKAOTALK/i.test(ua)) return 'kakaotalk://web/openExternal?url='+encodeURIComponent(DS.WEB_URL);
  if (/Android/i.test(ua)) return 'intent://'+DS.WEB_URL.replace(/^https:\/\//,'')+'#Intent;scheme=https;package=com.android.chrome;end';
  return '';
}
function display(mode) { return !!window.matchMedia && window.matchMedia('(display-mode: '+mode+')').matches; }
function current() { return doc.fullscreenElement || doc.webkitFullscreenElement; }
var launchedFull = display('fullscreen') && !current();
var installed = launchedFull || display('standalone') || navigator.standalone === true;
function canExpand() {
  return (root.requestFullscreen && doc.fullscreenEnabled !== false) ||
    (root.webkitRequestFullscreen && doc.webkitFullscreenEnabled !== false);
}
var paths = {
  home: 'M4 15v5h16v-5M12 3v12m-5-5 5 5 5-5',
  expand: 'M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5',
  shrink: 'M9 4v5H4m11-5v5h5M9 20v-5H4m11 5v-5h5',
  share: 'M5 10H3v11h18V10h-2M12 15V2m-4 4 4-4 4 4',
  add: 'M3 3h18v18H3zM7 12h10m-5-5v10'
};
function icon(k) {
  return '<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="'+paths[k]+'"/></svg>';
}
function controls() {
  var full = !!current(), toggle = !launchedFull && (full || canExpand());
  var home = installed ? '' : '<button type="button" class="ph-app" data-phone="home"'+(pending ? ' disabled' : '')+'>'+icon('home')+
    (waiting ? '설치 준비 중' : pending ? '설치 확인 중' : '앱 설치')+(!toggle ? '<small>휴대폰에 설치해서 바로 열기</small>' : '')+'</button>';
  var size = toggle ? '<button type="button" data-phone="size">'+icon(full ? 'shrink' : 'expand')+(full ? '전체화면 해제' : '전체화면')+'</button>' : '';
  return home+size;
}
DS.phoneControls = function () {
  var html = controls();
  return html ? '<div class="phone-tools" role="group" aria-label="게임 실행 방식">'+html+'</div>' : '';
};
function sync() {
  doc.querySelectorAll('.phone-tools').forEach(function (node) {
    var active = doc.activeElement, action = node.contains(active) && active.getAttribute('data-phone');
    node.innerHTML = controls();
    var next = action && node.querySelector('[data-phone="'+action+'"]');
    if (next) next.focus({preventScroll:true});
  });
}
// then: 첫걸음 안내(firstrun.js)가 넘긴다. 안내 창을 닫으면 한 번 부른다.
function after(o, then) {
  if (!then) return;
  var close0 = o.onclose;
  o.onclose = function () { if (close0) close0(); then(); };
}
function guide(failed, then) {
  var open = doc.querySelector('.ov.phone-help:not(.ghost)');
  if (open) { after(open, then); return; }
  var ios = apple, menu = /SamsungBrowser/i.test(ua) ? '☰' : '⋮';
  var steps = ios ? [
    'Safari에서 게임을 열고 '+icon('share')+' <b>공유</b>를 눌러요.',
    '목록을 올려 '+icon('add')+' <b>홈 화면에 추가</b>를 골라요.',
    '‘웹 앱으로 열기’가 보이면 켜고 <b>추가</b>를 눌러요.'
  ] : /Android/i.test(ua) || embedded ? [
    '휴대폰의 '+(menu === '☰' ? '삼성 인터넷' : 'Chrome')+'에서 게임을 열어요.',
    '<b>'+menu+' 메뉴</b>에서 '+(menu === '☰' ? '‘현재 페이지 추가’ → <b>홈 화면</b>' : '<b>홈 화면에 추가</b> 또는 <b>앱 설치</b>')+'를 골라요.',
    '‘설치’와 ‘바로가기’가 함께 보이면 <b>설치</b>를 골라요.'
  ] : [
    'Chrome이나 Edge에서 게임을 열어요.',
    '주소창의 <b>설치</b> 아이콘이나 메뉴에서 <b>앱 설치</b>를 골라요.',
    '설치 메뉴가 없으면 휴대폰에서 아래 주소를 열어 주세요.'
  ];
  var title = failed ? '전체화면을 켤 수 없어요' : '앱으로 설치', out = outside(), to = ios ? 'Safari' : /KAKAOTALK/i.test(ua) ? '브라우저' : 'Chrome';
  var o = DS.ui.sheet(title, function () {
    var note = embedded ? '<p class="ph-inside">다른 앱 안에서 열었어요. 여기서는 설치할 수 없어요. '+(out ? '아래 단추를 누르면 '+to+'에서 열려요.' : '게임 주소를 복사해 '+(ios ? 'Safari' : 'Chrome')+'에서 열어 주세요.')+'</p>' : '';
    return '<div class="ph-steps"><div class="ph-icon"><img src="icon-192.png?v=saber1" alt="" width="48" height="48"><div><b>따끄쎄이버</b><span>설치한 아이콘으로 열면 주소창 없이 즐길 수 있어요.</span></div></div>'+
      note+'<ol>'+steps.map(function(s){return '<li>'+s+'</li>';}).join('')+'</ol>'+
      '<p class="ph-save">브라우저와 앱의 저장이 다를 수 있어요. 하던 판이 있다면 먼저 계정에 저장하고 같은 계정으로 로그인하세요.</p>'+
      '<input aria-label="게임 주소" readonly hidden></div>';
  },'phone-help');
  o.foot = function () { return (out ? '<a class="btn gold" data-phone-out href="'+out+'">'+to+'에서 열기</a>' : '')+'<button type="button" class="btn'+(out ? '' : ' gold')+'" data-phone="copy" aria-live="polite">게임 주소 복사</button>'; };
  o.draw();
  o.querySelector('input').value = DS.WEB_URL;
  after(o, then);
}
function copy(b) {
  function manual() {
    var input = b.closest('.sheet').querySelector('input');
    input.hidden = false; input.focus(); input.select(); input.scrollIntoView({block:'nearest'});
    b.textContent = '주소를 길게 눌러 복사';
  }
  try {
    navigator.clipboard.writeText(DS.WEB_URL).then(function () {
      b.textContent = '주소 복사 완료';
    }, manual);
  } catch (e) { manual(); }
}
function install(then) {
  if (pending || installed) { if (then) then(); return; }
  if (!promptEvent) {
    // 페이지를 열자마자 눌렀다: 브라우저가 아직 설치 요청을 보내지 않았을 수 있다. 잠깐 기다렸다가 오면 바로 설치 창을 띄운다
    if (!embedded && 'onbeforeinstallprompt' in window && Date.now() - born < EARLY) {
      pending = true;
      waiting = function () { clearTimeout(t); waiting = null; pending = false; if (promptEvent) install(then); else { sync(); guide(false, then); } };
      var t = setTimeout(function () { if (waiting) waiting(); }, WAIT);
      sync(); return;
    }
    guide(false, then); return;
  }
  var ev = promptEvent;
  promptEvent = null; pending = true;
  function done(choice, help) {
    pending = false;
    // 설치 완료는 appinstalled에서만 판단한다. 취소해도 게임은 그대로 둔다.
    sync();
    if (choice && choice.outcome === 'accepted' && !installed) DS.ui.toast('설치가 끝나면 홈 화면에서 열어 주세요.');
    if (help) guide(false, then); else if (then) then();
  }
  function fail() { done(null, !installed); }
  try {
    var asked = ev.prompt();
    sync();
    Promise.resolve(asked).then(function (answer) { return answer || ev.userChoice; }).then(function (choice) { done(choice); }, fail);
  } catch (e) { fail(); }
}
// ── 기본은 전체화면 (주인 결정): 휴대폰 · 태블릿에서는 첫 터치에 저절로 전체화면이 된다 ──
//   브라우저는 사람이 누른 순간에만 전체화면을 허락한다. 그래서 페이지를 연 뒤 처음 누르는 곳이 어디든 그때 켠다 (설치 · 로그인 · 주소 · 글 칸은 뺀다).
//   한 번 켠 뒤에 뒤로 가기로 나가면 이번에는 다시 켜지 않는다. 다른 앱에 다녀오느라 풀린 것이면 다음 터치에 다시 켠다.
//   「전체화면 해제」를 누르면 기억해 두고 다음부터 저절로 켜지 않는다 (「전체화면」을 누르면 다시 켠다). 설치한 앱은 처음부터 전체화면이라 여기를 지나지 않는다.
var FKEY = 'tenbanners_full', autoDone = false;
function wantFull(v) { try { if (v === undefined) return localStorage.getItem(FKEY) !== '0'; localStorage.setItem(FKEY, v ? '1' : '0'); } catch (e) {} return true; }
function autoOk() {
  return !autoDone && !launchedFull && !current() && !embedded && !!canExpand() && wantFull() &&
    (!navigator.webdriver || !!DS.autoFullForce) && !!window.matchMedia && matchMedia('(pointer: coarse)').matches;
}
function autoFull(e) {
  if (!e.isTrusted || !autoOk()) return;
  var t = e.target; if (t && t.closest && t.closest('[data-phone],[data-phone-out],[data-fr="home"],a,input,textarea,select,[data-fb]')) return;
  setTimeout(function () {      // 이 터치로 첫걸음 안내나 설치 안내가 떴으면 그 창이 먼저다 (다음 터치에 켠다)
    if (!autoOk() || pending || doc.querySelector('.ov.frunov:not(.ghost),.ov.phone-help:not(.ghost)')) return;
    try {
      var p = root.requestFullscreen ? root.requestFullscreen({navigationUI:'hide'}) : root.webkitRequestFullscreen();
      if (p && p.then) p.then(function () { autoDone = true; }, function () { /* 거절되면 다음 터치에 다시 */ });
      else autoDone = true;
    } catch (x) { autoDone = true; }
  }, 0);
}
doc.addEventListener('click', autoFull, true);
doc.addEventListener('fullscreenchange', function () { if (current()) autoDone = true; else if (doc.hidden) autoDone = false; });
// ── 저절로 돌아가지 않게 세로로 잠근다 (5.67.0 주인 요청) ──
//   브라우저는 전체화면이거나 설치한 앱일 때만 방향을 잠가 준다. 전체화면이 풀리면 브라우저가 잠금도 푼다.
//   설치한 앱은 manifest 의 orientation 도 세로다. 이미 설치한 앱에는 그 값이 늦게 닿아 여기서도 잠근다.
//   잠글 수 없는 곳(브라우저 탭, 아이폰, 앱 안의 창)에서는 upright.js 가 돌아간 화면을 게임 쪽에서 되돌려 놓는다. 잠기면 각도가 0 이 되어 그쪽은 저절로 쉰다.
function holdUpright() {
  var o = window.screen && screen.orientation, p;
  if (!o || !o.lock || !(current() || launchedFull || installed) || !window.matchMedia || !matchMedia('(pointer: coarse)').matches) return;
  try { p = o.lock('portrait'); if (p && p.catch) p.catch(function () { /* 잠글 수 없는 기기 */ }); } catch (e) {}
}
doc.addEventListener('fullscreenchange', holdUpright);
doc.addEventListener('webkitfullscreenchange', holdUpright);
doc.addEventListener('visibilitychange', function () { if (!doc.hidden) holdUpright(); });
holdUpright();
function toggleSize(then) {
  var full = current(); wantFull(!full); autoDone = true;
  function failed() {
    if (then) { then(false); return; }
    if (full || installed) DS.ui.toast(full ? '기기의 뒤로 가기나 Esc로 해제하세요.' : '이 기기에서 전체화면을 켤 수 없어요.');
    else guide(true);
  }
  try {
    var p = full ? (doc.exitFullscreen || doc.webkitExitFullscreen).call(doc) :
      root.requestFullscreen ? root.requestFullscreen({navigationUI:'hide'}) : root.webkitRequestFullscreen();
    if (p && p.then) p.then(function () { sync(); if (then) then(true); }, failed);
    else if (then) then(true);
  } catch (e) { failed(); }
}
// 첫걸음 안내(firstrun.js)가 같은 길을 쓴다. full 과 home 은 누른 순간에 불러야 한다.
//   can: 지금 여기서 되는 것 · full(then): 전체화면을 켠다, then(되었나) · home(then): 설치 창이나 기기별 안내를 띄운다, 닫히면 then()
DS.phone = {
  can: function () { return { full: !launchedFull && !current() && !!canExpand(), home: !installed && !pending, isFull: launchedFull || !!current(), isApp: installed }; },
  full: function (then) { if (current()) { if (then) then(true); return; } toggleSize(then || function () {}); },
  home: function (then) { install(then); },
  inApp: embedded, outside: outside,      // 카카오톡 같은 앱 안의 창인가 · 진짜 브라우저로 여는 주소 (구글 로그인은 앱 안의 창에서 되지 않는다)
  auto: autoOk,      // 다음 터치에 저절로 전체화면이 되는가
  icon: icon
};
window.addEventListener('beforeinstallprompt', function (e) {
  if (installed || !e.prompt) return;
  e.preventDefault(); promptEvent = e;
  if (waiting) waiting();
});
window.addEventListener('appinstalled', function () {
  installed = true; promptEvent = null; pending = false; sync();
  DS.ui.toast('설치했어요. 홈 화면에서 따끄쎄이버를 열어 주세요.');
});
doc.addEventListener('fullscreenchange', sync);
doc.addEventListener('webkitfullscreenchange', sync);
doc.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('button[data-phone]');
  if (!b || b.disabled) return;
  if (b.dataset.phone === 'home') install();
  if (b.dataset.phone === 'size') toggleSize();
  if (b.dataset.phone === 'copy') copy(b);
});
if ('serviceWorker' in navigator && window.isSecureContext) {
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('./launch-sw.js').catch(function () { /* 수동 안내도 쓸 수 있다. */ });
  });
}
})();
