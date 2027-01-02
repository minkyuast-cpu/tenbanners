

var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var doc = document, root = doc.documentElement, promptEvent = null, pending = false, waiting = null, born = Date.now();
var WAIT = 3500, EARLY = 15000;      // 설치 창을 띄울 준비가 될 때까지 기다리는 시간 · 페이지를 연 지 이만큼(ms) 안에 눌렀을 때만 기다린다 (그 뒤로는 올 것이 이미 왔다)
var ua = navigator.userAgent;
var apple = /iPad|iPhone|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
var embedded = /KAKAOTALK|Instagram|FBAN|FBAV|NAVER\(|Line\/|; wv\)/i.test(ua);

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









var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (typeof window === 'undefined' || typeof document === 'undefined') return;
var LIVE = 300000, BEAT = 120000, RKEY = 'tenbanners_fb_redirect';
var host = location.hostname, local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(host);
var emu = local && /[?&]emu=1(&|$)/.test(location.search);      // 시험용: 이 컴퓨터의 Firebase 에뮬레이터에 붙는다 (?emu=1, localhost 에서만)
var cfg = window.FIREBASE_CONFIG || (emu ? { apiKey: 'demo-key', authDomain: 'demo-tenbanners.firebaseapp.com', projectId: 'demo-tenbanners' } : null);
var S = { auth: null, user: null, pending: false, beat: null, off: false, busy: false };
var NKEY = 'tenbanners_naver_state';
var P = window.LOGIN_PROVIDERS || { google: true };
var PV = { google: P.google !== false, kakao: !!P.kakao, naver: !!(P.naver && P.naverClientId && P.naverFunctionUrl) };      // 설정을 마친 제공자만 단추를 보인다
var PVN = { google: 'Google', kakao: '카카오', naver: '네이버' };
var PVL = ['google', 'kakao', 'naver'].filter(function (k) { return PV[k]; });
function pvOf(u) {
  if (!u) return ''; if (/^naver:/.test(u.uid || '')) return 'naver';
  var p = (u.providerData || [])[0], id = (p && p.providerId) || '';
  return id === 'oidc.kakao' ? 'kakao' : id === 'google.com' ? 'google' : '';
}

function pvBtn(k, id, cls) {
  var lab = { google: '<i class="fb-g" aria-hidden="true">G</i>Google로 로그인', kakao: '카카오 로그인', naver: '<i class="fb-n" aria-hidden="true">N</i>네이버 로그인' }[k];
  return '<button class="btn ' + cls + ' fb-pv fb-' + k + '"' + (id ? ' id="' + id + '"' : '') + ' data-fb="in" data-pv="' + k + '"' + (S.busy ? ' disabled' : '') + '>' + (S.busy ? '로그인 중…' : lab) + '</button>';
}

function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function toast(m, ms) { try { if (DS.ui && DS.ui.toast) DS.ui.toast(m, ms); } catch (e) {} }
function snd(k) { try { if (DS.ui && DS.ui.A) DS.ui.A(k); } catch (e) {} }
function ssGet(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
function ssSet(k, v) { try { if (v == null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch (e) {} }
function pubOn() { return !!(DS.G && DS.G.save); }      // 4.0: 현황 공개는 늘 켜짐
function who(u) { var n = (u && (u.displayName || (u.email || '').split('@')[0])) || ((PVN[pvOf(u)] || '') + ' 사용자').trim(); return Array.from(String(n)).slice(0, 16).join(''); }
function O() { return DS.Online || {}; }

var BE = DS.OnlineBE = {
  name: 'firebase', maxDoc: 900 * 1024,
  savePath: function (uid) { return 'saves/' + uid; },
  savePath2: function (uid) { return 'saves2/' + uid; },
  savePath3: function (uid) { return 'saves3/' + uid; },
  savePath4: function (uid) { return 'saves4/' + uid; },      // 2.1: 다시 새로 시작 — saves3 은 보관만      // r42 (2.0.0): 새 시대 — 사람마다 단·레벨. 옛 문서(saves2 · saves)는 읽지도 쓰지도 않는다 (보관)      // 4.0: v10 은 새 문서에만 (㉑ 옛 문서는 읽기 전용 보관)
  T: {
    nope: '<p class="hint onl-no">이 사이트에는 Firebase 설정이 없어 현황이 안 보입니다. 게임은 그대로 됩니다.</p>',
    noWhy: '이 사이트에는 Firebase 설정이 없어 현황을 불러오지 못합니다. 게임은 그대로 됩니다.', noBtn: '',
    pubNoId: '로그인하면 내 기록도 올라갑니다. 목록은 로그인 없이 보입니다.',
    pubOff: 'Firebase 설정이 없어 기록을 못 올립니다.',
    pubDenied: '권한이 없어 기록을 못 올렸습니다. 로그아웃했다가 다시 로그인하세요.',
    pubWho: '처음에 적은 이름과 진행, 부대가 이 사이트를 여는 모두에게 보입니다.',
    cloudNoId: '로그인하면 저장을 계정에 올려 다른 기기에서 이어 합니다.',
    cloudOff: 'Firebase 설정이 없어 클라우드 저장을 못 씁니다.',
    cloudDenied: '권한이 없어 클라우드 저장을 못 썼습니다. 로그아웃했다가 다시 로그인하세요.',
    foot: '처음에 적은 이름과 진행, 부대만 보입니다. 로그인 계정의 이름, 메일, 사진은 올리지 않습니다.',
    askWho: '이 사이트를 여는 모든 사람에게', askNot: '로그인 계정의 이름, 사진, 메일은 올리지 않습니다.',
    liveN: function (n) { return n ? '최근 5분 안에 다른 ' + n + '명이 접속했습니다' : '최근 5분 안에 접속한 다른 모험가는 없습니다'; }
  },

  horn: true,
  ts: function () { return window.firebase.firestore.FieldValue.serverTimestamp(); },
  at: function (d) { return tsMs(d && d.at); },
  optMore: function () { return mailOptRow(); },
  start: function (o, api) {
    var fb = window.firebase;
    if (!fb || !fb.initializeApp || !cfg) { S.off = true; o.st = 'off'; api.redraw(); bar(); return; }
    try {
      var app = fb.apps && fb.apps.length ? fb.app() : fb.initializeApp(cfg);
      var auth = app.auth(), db = app.firestore();
      if (emu) { auth.useEmulator('http://' + host + ':9099', { disableWarnings: true }); db.useEmulator(host, 8080); }
      S.auth = auth; o.db = db;
      if (ssGet(RKEY)) auth.getRedirectResult().then(function (r) {      // 갔다 왔는데 로그인이 안 되어 있다 (아이폰의 설치한 앱 등): 조용히 넘어가지 않는다
        if ((r && r.user) || auth.currentUser) return;
        ssSet(RKEY, null); toast('로그인을 마치지 못했어요. 크롬이나 사파리에서 게임을 열고 다시 로그인해 주세요', 5200);
      }).catch(function (e) { ssSet(RKEY, null); toast(failMsg(e), 4200); });
      auth.onAuthStateChanged(function (u) {
        S.user = u || null; S.known = true;
        var how = '';
        if (u && (S.pending || ssGet(RKEY))) { how = 'login'; S.pending = false; ssSet(RKEY, null); toast(who(u) + ' 님, 어서 오세요'); }
        api.setUser(u ? u.uid : null, how);
        mailLoad();      // r10: 운영진 우편
        bar(); gateStep();
      }, function () { o.st = 'off'; api.redraw(); });
      naverReturn();
    } catch (e) { S.off = true; o.st = 'off'; api.redraw(); bar(); }
  },

  presence: function (o, on) {
    if (S.beat) { clearInterval(S.beat); S.beat = null; }
    if (!on || !o.uid || !o.db) return;
    S.beat = setInterval(beat, BEAT);
  },
  onlineSet: function (o) {
    var ids = {}, n = 0, now = Date.now();
    (o.players || []).forEach(function (r) { if (Math.max(r.at || 0, r.seen || 0) > now - LIVE) { ids[r.id] = 1; if (r.id !== o.uid) n++; } });
    return { ids: ids, others: n };
  },
  acctRow: function (o) {
    var u = S.user, sep = '<br>Google, 카카오, 네이버로 따로 들어오면 저장도 따로입니다.';
    if (S.off || !S.auth) return '<div class="row fb-row"><div class="tx"><b>계정</b><small>이 사이트에는 Firebase 설정이 없어 로그인이 안 됩니다.</small></div><button class="btn small" disabled>로그인</button></div>';
    if (!u) {
      if (!PVL.length) return '<div class="row fb-row"><div class="tx"><b>계정 <i class="own">로그인 안 함</i></b><small>켜 둔 로그인 방법이 없습니다 (firebase-config.js 의 LOGIN_PROVIDERS).</small></div><button class="btn small" disabled>로그인</button></div>';
      return '<div class="row fb-row fb-out"><div class="tx"><b>계정 <i class="own">로그인 안 함</i></b><small>로그인하면 클라우드에 저장하고 현황에 기록을 올립니다.' + (PVL.length > 1 ? sep : '') + '</small></div></div>' +
        '<div class="fb-btns">' + PVL.map(function (k) { return pvBtn(k, '', 'wide'); }).join('') + '</div>';
    }
    return '<div class="row fb-row"><div class="tx"><b>계정 <i class="own">' + (PVN[pvOf(u)] || '') + ' 로그인함</i></b><small>' + esc(who(u)) + (u.email ? ', ' + esc(u.email) : '') + '<br>이 이름과 메일은 나만 봅니다. 현황에는 처음에 적은 이름과 진행, 부대만 올라갑니다.' + (PVL.length > 1 ? sep : '') + '</small></div><button class="btn small" data-fb="out">로그아웃</button></div>';
  },
  loginHtml: function () { return S.off || !S.auth || S.user || !PVL.length ? '' : '<div class="fb-btns onl-login">' + PVL.map(function (k) { return pvBtn(k, '', 'wide'); }).join('') + '</div>'; },      // 2.6.1: 현황 탭의 로그인 단추 (설정 탭의 것과 같다)
  titleHook: function () { bar(); }
};
function beat() {
  var o = O();
  if (document.hidden || !pubOn() || !o.uid || !o.db || o.pubErr === 'denied') return;
  if (o.pubNow) { try { o.pubNow(); } catch (e) {} return; }      // 2.7.4: 기록 전체를 다시 올려 at 을 새로 한다 (규칙이 받아 주는 꼴 그대로)
  try { o.db.doc('players/' + o.uid).update({ seen: Date.now() }).catch(function () {}); } catch (e) {}
}
document.addEventListener('visibilitychange', function () { if (!document.hidden && S.beat) beat(); });

function failMsg(e) {
  var c = (e && e.code) || '';
  if (c === 'auth/popup-closed-by-user' || c === 'auth/cancelled-popup-request' || c === 'auth/user-cancelled') return '로그인을 그만두었습니다';
  if (c === 'auth/unauthorized-domain') return 'Firebase 에 승인되지 않은 주소입니다. 안내서의 「승인된 도메인」을 보세요';
  if (c === 'auth/network-request-failed') return '인터넷에 연결하지 못했습니다. 잠시 뒤 다시 하세요';
  if (c === 'auth/operation-not-allowed') return 'Firebase 에서 이 로그인 방법이 꺼져 있습니다';
  if (c === 'naver/naver-token' || c === 'naver/naver-profile') return '네이버 로그인을 확인하지 못했습니다. 다시 하세요';
  if (c === 'naver/server-config') return '네이버 로그인 서버 설정이 끝나지 않았습니다 (안내서의 함수 비밀 설정)';
  if (c === 'naver/net') return '네이버 로그인 서버에 연결하지 못했습니다. 잠시 뒤 다시 하세요';
  if (c === 'naver/state') return '로그인 확인값이 달라 멈췄습니다. 다시 하세요';
  return '로그인하지 못했습니다' + (c ? ' (' + c.replace('auth/', '') + ')' : '');
}
function login(pv) {
  if (!S.auth || S.busy || S.user || !PV[pv]) return;
  if (pv === 'naver') { naverGo(); return; }
  var fb = window.firebase, p;
  if (pv === 'kakao') { p = new fb.auth.OAuthProvider('oidc.kakao'); p.addScope('openid'); }
  else { p = new fb.auth.GoogleAuthProvider(); try { p.setCustomParameters({ prompt: 'select_account' }); } catch (e) {} }
  S.busy = true; S.pending = true; bar(); redrawOpt();
  S.auth.signInWithPopup(p).then(function () { S.busy = false; bar(); redrawOpt(); }, function (e) {
    S.busy = false; S.pending = false;
    var c = (e && e.code) || '';
    if (c === 'auth/popup-blocked' || c === 'auth/operation-not-supported-in-this-environment' || c === 'auth/web-storage-unsupported') {      // 팝업이 막히면 페이지째 넘어갔다 돌아온다
      ssSet(RKEY, '1'); toast(PVN[pv] + ' 로그인 화면으로 넘어갑니다');
      try { if (DS.ui && DS.ui.persist && DS.G && DS.G.save) DS.ui.persist(); } catch (x) {}
      S.auth.signInWithRedirect(p).catch(function (x) { ssSet(RKEY, null); toast(failMsg(x), 4200); });
      return;
    }
    if (GT) GT.fail = true;
    toast(failMsg(e), 4200); bar(); redrawOpt();
  });
}
function logout() {
  if (!S.auth || !S.user) return;
  var o = O();

  S.auth.signOut().then(function () { toast('로그아웃했습니다'); }, function () { toast('로그아웃하지 못했습니다'); });
  if (o.pubT) { clearTimeout(o.pubT); o.pubT = null; }
}

function naverBack() { return location.origin + location.pathname + (emu ? '?emu=1' : ''); }      // 네이버 개발자 센터에 등록한 Callback URL 과 같아야 한다
function naverGo() {
  var a = new Uint8Array(16), st = '';
  try { crypto.getRandomValues(a); } catch (e) { for (var i = 0; i < 16; i++) a[i] = Math.random() * 256; }
  for (var j = 0; j < a.length; j++) st += ('0' + a[j].toString(16)).slice(-2);
  ssSet(NKEY, st);
  try { if (DS.ui && DS.ui.persist && DS.G && DS.G.save) DS.ui.persist(); } catch (x) {}
  S.busy = true; bar(); redrawOpt(); toast('네이버 로그인 화면으로 넘어갑니다');
  location.href = (P.naverAuthBase || 'https://nid.naver.com') + '/oauth2.0/authorize?response_type=code&client_id=' + encodeURIComponent(P.naverClientId) + '&redirect_uri=' + encodeURIComponent(naverBack()) + '&state=' + st;
}
function naverReturn() {
  var want = ssGet(NKEY); if (!want) return;
  var sp; try { sp = new URLSearchParams(location.search); } catch (e) { return; }
  var code = sp.get('code'), st = sp.get('state'), err = sp.get('error');
  if (!code && !err) return;
  ssSet(NKEY, null);
  ['code', 'state', 'error', 'error_description'].forEach(function (k) { sp.delete(k); });
  try { history.replaceState(null, '', location.pathname + (sp.toString() ? '?' + sp.toString() : '') + location.hash); } catch (e) {}
  if (st !== want) { toast(failMsg({ code: 'naver/state' }), 4200); return; }
  if (err || !code) { toast('로그인을 그만두었습니다'); return; }
  S.busy = true; bar();
  fetch(P.naverFunctionUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code: code, state: st }) })
    .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j }; }); }, function () { throw { code: 'naver/net' }; })
    .then(function (x) { if (!x.ok || !x.j || typeof x.j.token !== 'string') throw { code: 'naver/' + ((x.j && x.j.error) || 'naver-token') }; S.pending = true; return S.auth.signInWithCustomToken(x.j.token); })
    .then(function () { S.busy = false; bar(); redrawOpt(); }, function (e) { S.busy = false; S.pending = false; toast(failMsg(e), 4200); bar(); redrawOpt(); });
}
function redrawOpt() { try { if (O().redraw) O().redraw(); } catch (e) {} }





var MB = { list: [], st: 'idle', uid: null, open: null, at: 0 };
function tsMs(v) {
  if (v == null) return 0;
  if (typeof v.toMillis === 'function') { try { return v.toMillis(); } catch (e) { return 0; } }
  if (typeof v === 'number') return isFinite(v) ? v : 0;
  if (typeof v.seconds === 'number') return v.seconds * 1000;
  if (typeof v === 'string') { var t = Date.parse(v); return isFinite(t) ? t : 0; }
  if (v instanceof Date) return +v;
  return 0;
}
function mclean(v, n, nl) { var s = String(v == null ? '' : v).replace(/[\u0000-\u0009\u000b-\u001f\u007f-\u009f\u00ad\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g, ''); if (!nl) s = s.replace(/\s+/g, ' '); return Array.from(s.trim()).slice(0, n).join(''); }
function mailRow(box, id, d) {
  if (!id || typeof id !== 'string' || id.length > 120 || !d || typeof d !== 'object') return null;
  var t = mclean(d.t, 30), at = tsMs(d.at); if (!t) return null;
  var g = d.gift && typeof d.gift === 'object' ? d.gift : {}, rn = Math.round(+g.rename || 0);
  return { id: box + ':' + id, t: t, b: mclean(d.b, 200, true), from: mclean(d.from, 12) || '운영진', at: at, until: tsMs(d.until), rn: isFinite(rn) ? Math.max(0, Math.min(3, rn)) : 0, mine: box === 'p' };
}
function sv() { return DS.G && DS.G.save; }
function gotList() {
  var s = sv(); if (s) return Array.isArray(s.mbox) ? s.mbox : [];
  try { var raw = localStorage.getItem((DS.Save && DS.Save.KEY) || 'tenbanners_v1'), j = raw ? JSON.parse(raw) : null; return j && Array.isArray(j.mbox) ? j.mbox : []; } catch (e) { return []; }
}
function mailGot(m) { return gotList().indexOf(m.id) >= 0; }
function mailDead(m) { return !!(m.until && Date.now() > m.until); }
function mailNew() { return S.user ? MB.list.filter(function (m) { return !mailGot(m) && !mailDead(m); }) : []; }
function mailLoad() {
  var o = O(), u = S.user;
  if (!u || !o.db) { MB.list = []; MB.uid = null; MB.st = 'idle'; mailDot(); return Promise.resolve(); }
  if (MB.uid !== u.uid) { MB.list = []; MB.uid = u.uid; }
  MB.st = 'loading'; MB.at = Date.now();
  var q1, q2;
  try { q1 = o.db.collection('mail').orderBy('at', 'desc').limit(20).get(); } catch (e) { q1 = Promise.reject(e); }
  try { q2 = o.db.collection('mailto/' + u.uid + '/box').orderBy('at', 'desc').limit(20).get(); } catch (e) { q2 = Promise.reject(e); }
  var take = function (box) { return function (snap) { var a = []; ((snap && snap.docs) || []).forEach(function (d) { try { var r = mailRow(box, d.id, d.data()); if (r) a.push(r); } catch (e) {} }); return a; }; };
  var none = function () { return null; };
  return Promise.all([Promise.resolve(q1).then(take('a'), none), Promise.resolve(q2).then(take('p'), none)]).then(function (r) {
    if (!S.user || S.user.uid !== MB.uid) return;
    MB.st = r[0] || r[1] ? 'ok' : 'err';
    MB.list = (r[0] || []).concat(r[1] || []).sort(function (a, b) { return b.at - a.at; });
    mailDot(); redrawOpt(); mailRedraw();
  });
}

function mailDot() {
  try {
    var n = mailNew().length, app = document.getElementById('app');
    if (app) app.classList.toggle('mail-new', n > 0);
    var b = document.getElementById('btnMail'); if (b) b.classList.toggle('dot', n > 0);
  } catch (e) {}
}
function mailTitleBtn() { return '<button class="btn small fb-mail' + (mailNew().length ? ' dot' : '') + '" id="btnMail" data-fb="mail">우편함</button>'; }
function mailOptRow() {
  if (S.off || !S.auth || !S.user) return '';
  var n = mailNew().length;
  return '<div class="row fb-mrow"><div class="tx"><b>우편함' + (n ? ' <i class="own fb-new">새 우편 ' + n + '</i>' : '') + '</b><small>운영진 소식과 개명권 선물이 옵니다.</small></div><button class="btn small' + (n ? ' gold' : '') + '" data-fb="mail">열기</button></div>';
}
function day(t) { if (!t) return ''; var D = new Date(t); return D.getFullYear() + '. ' + (D.getMonth() + 1) + '. ' + D.getDate() + '.'; }
function mailState(m) {
  if (mailGot(m)) return { k: 'got', txt: m.rn ? '받음' : '읽음' };
  if (mailDead(m)) return { k: 'dead', txt: '마감' };
  return { k: 'new', txt: '새 우편' };
}
function mailBody() {
  var U = DS.ui; if (!S.user) return '<p class="hint">로그인하면 우편함이 열립니다.</p>';
  if (MB.open) {
    var m = MB.list.filter(function (x) { return x.id === MB.open; })[0];
    if (m) {
      var st = mailState(m), s = sv(), why = '';
      if (st.k === 'new' && m.rn) { if (!s) why = '이어하기로 들어간 뒤에 받습니다'; else if (DS.rnHave && DS.rnHave(s) + m.rn > DS.RN.max) why = DS.rnHave(s) >= DS.RN.max ? '이미 ' + DS.RN.max + '장입니다. 쓰고 받으세요' : '개명권은 ' + DS.RN.max + '장까지입니다. ' + (DS.rnHave(s) + m.rn - DS.RN.max) + '장 쓰고 받으세요'; }
      return '<div class="fb-mail1"><button class="btn small" data-fbm="back">‹ 목록</button><h2>' + esc(m.t) + '</h2><p class="fb-mfrom">' + esc(m.from) + ', ' + day(m.at) + (m.mine ? ', <i class="own">나에게</i>' : '') + '</p>' +
        (m.b ? '<p class="fb-mb">' + esc(m.b).replace(/\n/g, '<br>') + '</p>' : '') +
        (m.rn ? '<div class="row fb-gift"><div class="tx"><b>선물, 개명권 ' + m.rn + '장</b><small>' + (m.until ? '받을 수 있는 때: ' + day(m.until) + '까지, ' : '') + '지금 가진 개명권 ' + (s && DS.rnHave ? DS.rnHave(s) : 0) + '장 (최대 ' + DS.RN.max + '장)</small></div></div>' : '') +
        (st.k === 'new' && m.rn ? (why ? '<p class="warn">' + esc(why) + '</p>' : '') + '<button class="btn gold wide" data-fbm="take"' + (why ? ' disabled' : '') + '>받는다</button>' : '<p class="hint">' + (st.k === 'dead' ? '받을 수 있는 때가 지났습니다.' : st.k === 'got' && m.rn ? '이미 받은 우편입니다.' : '') + '</p>') + '</div>';
    }
    MB.open = null;
  }
  if (MB.st === 'loading' && !MB.list.length) return '<p class="hint">우편함을 여는 중…</p>';
  if (MB.st === 'err' && !MB.list.length) return '<p class="hint">우편함을 불러오지 못했습니다. 잠시 뒤 다시 여세요.</p>';
  if (!MB.list.length) return '<p class="hint">받은 우편이 없습니다.</p>';
  return '<div class="fb-mlist">' + MB.list.map(function (m) {
    var st = mailState(m);
    return '<button class="fb-mi k-' + st.k + '" data-fbm="open" data-mid="' + esc(m.id) + '"><span><b>' + (st.k === 'new' ? '<i class="fb-mdot" aria-label="새 우편"></i>' : '') + esc(m.t) + '</b><small>' + esc(m.from) + ', ' + day(m.at) + (m.rn ? ', 개명권 ' + m.rn + '장' : '') + '</small></span><em>' + st.txt + '</em></button>';
  }).join('') + '</div><p class="hint">우편은 운영진만 보냅니다. 받은 선물은 이 저장에 남습니다.</p>';
}
function mailMark(m) { var s = sv(); if (!s) return false; s.mbox = (Array.isArray(s.mbox) ? s.mbox : []).filter(function (x) { return x !== m.id; }).concat([m.id]).slice(-((DS.RN && DS.RN.mbox) || 50)); return true; }
function mailTake(m) {
  var s = sv(), U = DS.ui; if (!s || !m || mailGot(m) || mailDead(m)) return;
  var g = DS.rnGive ? DS.rnGive(s, m.rn) : { ok: false, why: '받을 수 없습니다' };
  if (!g.ok) { if (U) { U.A('cancel'); U.toast(g.why, 3200); } return; }      // 넘치면 미룬다 (우편은 그대로 남는다)
  mailMark(m);
  try { if (U && U.persist) U.persist(); } catch (e) {}
  if (U) { U.A('coin'); U.toast('개명권 ' + g.got + '장을 받았습니다, 지금 ' + DS.rnHave(s) + '장', 3200); }
  mailDot(); redrawOpt();
}
function mailRedraw() { try { if (MB.ov && MB.ov.isConnected && MB.ov.draw) MB.ov.draw(); } catch (e) {} }
function mailOpen() {
  var U = DS.ui; if (!U || !U.sheet || !S.user) return;
  MB.open = null;
  if (Date.now() - MB.at > 30000) mailLoad();
  var o = U.sheet('우편함', mailBody, 'sub fbmail');
  MB.ov = o;
  o.addEventListener('click', function (e) {
    var b = e.target.closest('[data-fbm]'); if (!b || b.disabled) return;
    var k = b.dataset.fbm;
    if (k === 'back') { U.A('tap'); MB.open = null; o.draw(); return; }
    if (k === 'open') {
      U.A('tap'); MB.open = b.dataset.mid;
      var m = MB.list.filter(function (x) { return x.id === MB.open; })[0];
      if (m && !m.rn && !mailGot(m) && !mailDead(m) && mailMark(m)) { try { if (U.persist) U.persist(); } catch (x) {} mailDot(); redrawOpt(); }      // 선물 없는 우편: 열면 읽음
      o.draw(); return;
    }
    if (k === 'take') { var mm = MB.list.filter(function (x) { return x.id === MB.open; })[0]; mailTake(mm); o.draw(); return; }
  });
  o.onclose = function () { MB.ov = null; MB.open = null; mailDot(); bar(); };
  return o;
}
DS.mail = { load: mailLoad, open: mailOpen, list: function () { return MB.list; }, fresh: mailNew, row: mailRow };      // 시험용

setInterval(function () { if (S.user && !document.hidden) mailDot(); }, 4000);








var GT = null;
function gateHtml() {
  var ph = DS.phone || {}, out = ph.inApp && ph.outside ? ph.outside() : '', ios = /iPad|iPhone|iPod/i.test(navigator.userAgent), to = ios ? 'Safari' : 'Chrome';
  if (ph.inApp) return DS.ui.navTitle('<h2 id="lgH">' + to + '에서 열어 주세요</h2>') + '<p>다른 앱 안에서는 구글 로그인이 안 돼요.' + (out ? '' : '<br>주소를 복사해서 ' + to + '에 붙여 넣어 주세요.') + '</p>' +
    (out ? '<a class="btn gold wide" data-lg="out" href="' + esc(out) + '">밖에서 열기</a>' : '') + '<button type="button" class="btn wide' + (out ? '' : ' gold') + '" data-lg="copy">게임 주소 복사</button><input class="lg-url" aria-label="게임 주소" readonly hidden value="' + esc(DS.WEB_URL || '') + '">';
  var wait = (!S.known && !GT.slow) || GT.wait;
  return DS.ui.navTitle('<h2 id="lgH">로그인하고 시작해요</h2>') + '<p>휴대폰을 바꿔도 이어서 할 수 있어요.</p>' +
    (wait ? '<p class="lg-wait" role="status">로그인을 확인하고 있어요…</p>' : PVL.map(function (k) { return pvBtn(k, '', 'wide gold'); }).join('')) +
    '<p class="lg-pri">계정의 이름, 메일, 사진은 다른 사람에게 보이지 않아요.</p>' +
    (GT.fail ? '<p class="lg-help" role="status">계속 안 되면 ' + to + '에서 게임을 열어 주세요.</p>' : '');
}
function gateDraw() { if (!GT || !GT.o.isConnected) return; var b = GT.o.querySelector('.lg-body'), h = gateHtml(); if (b && GT.h !== h) { GT.h = h; b.innerHTML = h; } }
function gateStep() {
  if (!GT) return;
  if (!S.user) { GT.wait = false; gateDraw(); return; }
  if (GT.wait) return;
  GT.wait = true; gateDraw();
  var g = GT, t0 = Date.now();
  (function look() {      // 계정에 저장이 있는지 본 다음에 넘어간다 (모르고 새 판으로 덮지 않게). 늦으면 기다리지 않는다
    if (GT !== g || !g.o.isConnected) return;
    if (!S.user) { g.wait = false; gateDraw(); return; }
    var o = O(), st = o.cloudState; if ((st === 'idle' || st === 'loading') && Date.now() - t0 < 8000) { setTimeout(look, 120); return; }
    var go = !o.cloud && !g.has; GT = null; g.o.close(); if (go) g.next();
  })();
}
DS.loginGate = function (hasSave, next) {
  if (S.off || !S.auth || !PVL.length || S.user) return false;
  if (GT && GT.o.isConnected) return true;
  var o = DS.ui.overlay('<div class="result frun lgate" role="dialog" aria-labelledby="lgH"><div class="lg-body"></div><button type="button" class="frun-skip" data-lg="close">닫기</button></div>', 'modal center frunov lgateov');
  GT = { o: o, has: !!hasSave, next: next, wait: false, fail: false, h: '' };
  o.onclose = function () { if (GT && GT.o === o) GT = null; };
  o.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-lg]') : null; if (!b) return; snd('tap');
    if (b.dataset.lg === 'close') o.close();
    if (b.dataset.lg === 'copy') {
      var man = function () { var i = o.querySelector('.lg-url'); i.hidden = false; i.focus(); i.select(); b.textContent = '주소를 길게 눌러 복사'; };
      try { navigator.clipboard.writeText(DS.WEB_URL).then(function () { b.textContent = '주소 복사 완료'; }, man); } catch (x) { man(); }
    }
  });
  var g = GT; setTimeout(function () { if (GT === g) { g.slow = true; gateDraw(); } }, 7000);      // 대답이 끝내 오지 않으면 로그인 단추라도 보인다
  gateDraw(); return true;
};
function bar() {
  gateDraw();
  try {
    var el = document.getElementById('s-title'), tb = el && el.querySelector('.title-bottom'); if (!tb) return;
    var box = document.getElementById('fbAcct');
    if (S.off || !S.auth) { if (box) box.remove(); return; }
    if (!box) { box = document.createElement('div'); box.id = 'fbAcct'; box.className = 'fb-acct'; var tv = tb.querySelector('.tver'); tb.insertBefore(box, tv || null); }
    var u = S.user;
    if (!u && !PVL.length) { box.remove(); return; }
    box.classList.toggle('fb-many', !u && PVL.length > 1);
    box.innerHTML = u ? '<span class="fb-who"><span><b>' + esc(who(u)) + ' 님</b><small>' + (PVN[pvOf(u)] || '') + ' 계정으로 클라우드에 저장합니다</small></span></span>' + mailTitleBtn() + '<button class="btn small" id="btnLogout" data-fb="out">로그아웃</button>'
      : PVL.map(function (k) { return pvBtn(k, { google: 'btnGoogle', kakao: 'btnKakao', naver: 'btnNaver' }[k], 'wide'); }).join('');
  } catch (e) {}
}
function watchTitle() {
  var el = document.getElementById('s-title'); if (!el || !window.MutationObserver) return;
  new MutationObserver(function () { if (!document.getElementById('fbAcct')) bar(); }).observe(el, { childList: true });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { watchTitle(); setTimeout(bar, 0); }); else { watchTitle(); setTimeout(bar, 0); }
document.addEventListener('click', function (e) {
  var t = e.target && e.target.closest ? e.target.closest('[data-fb]') : null; if (!t || t.disabled) return;
  try { if (DS.Audio && DS.Audio.unlock) DS.Audio.unlock(); } catch (x) {}
  snd('tap');
  if (t.dataset.fb === 'in') login(t.dataset.pv || 'google'); else if (t.dataset.fb === 'out') logout(); else if (t.dataset.fb === 'mail') mailOpen();
});
try {
  var css = document.createElement('style'); css.id = 'fbCss';
  css.textContent = '.fb-acct{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:44px}' +
    '.fb-acct.fb-many{display:grid;gap:8px;justify-content:stretch}.fb-btns{display:grid;gap:8px;padding:0 0 12px}' +
    '#app .btn.fb-pv{gap:10px;min-height:46px;border-width:1px;border-bottom-width:1px;margin-bottom:0;box-shadow:none;text-shadow:none;background-image:none;font-weight:700}' +
    '#app .btn.fb-google{background:#fff;color:#1f1f1f;border-color:#747775}#app .btn.fb-kakao{background:#FEE500;color:rgba(0,0,0,.85);border-color:#FEE500}#app .btn.fb-naver{background:#03C75A;color:#fff;border-color:#03C75A}' +
    '#app .btn.fb-pv:active{transform:translateY(1px);filter:brightness(.95)}' +
    '.fb-g,.fb-n{display:inline-grid;place-items:center;width:20px;height:20px;font:800 16px/1 system-ui,sans-serif;font-style:normal;flex:none}.fb-g{color:#4285f4}.fb-n{color:#fff}' +
    '.fb-who{display:flex;align-items:center;gap:8px;min-width:0;text-align:left}.fb-who>span{display:grid;min-width:0}.fb-who b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.fb-who small{font-size:var(--fs-m);font-family:var(--f-11);color:var(--mute)}' +
    '.fb-acct .btn.small{min-height:40px;flex:none}' +

    '#app .btn.fb-mail,#app.mail-new #bMenu,#app.mail-new .mtabs [data-tab="opt"]{position:relative}' +
    '#app .btn.fb-mail.dot::after,#app.mail-new #bMenu::after,#app.mail-new .mtabs [data-tab="opt"]::after{content:"";position:absolute;top:3px;right:3px;width:8px;height:8px;border-radius:50%;background:var(--blood);box-shadow:0 0 0 2px var(--ink,#14110d);pointer-events:none}' +
    '.fb-new{color:var(--blood)!important}.fb-mlist{display:grid;gap:6px;padding:4px 0}.fb-mi{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;align-items:center;text-align:left;width:100%;min-height:56px;padding:8px 10px;border:1px solid var(--line);border-radius:6px;background:var(--ink2);color:var(--bone)}' +
    '.fb-mi b{display:block;color:var(--bone);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:var(--fs-m);font-family:var(--f-11)}.fb-mi small{display:block;color:var(--mute);font-size:var(--fs-m);font-family:var(--f-11)}.fb-mi em{font-style:normal;color:var(--dim);font-size:var(--fs-m);font-family:var(--f-11);white-space:nowrap}' +
    '.fb-mi.k-new em{color:var(--blood)}.fb-mi.k-got,.fb-mi.k-dead{opacity:.7}.fb-mdot{display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--blood);margin-right:6px;vertical-align:2px}' +
    '.fb-mail1{display:grid;gap:8px;padding:4px 0}.fb-mail1>.btn{justify-self:end}.fb-mail1 h2{color:var(--ember);font-size:var(--fs-x);font-family:var(--f-11);line-height:30px;overflow-wrap:anywhere}.fb-mfrom{color:var(--mute);font-size:var(--fs-m);font-family:var(--f-11)}' +
    '.fb-mb{font-size:var(--fs-m);font-family:var(--f-11);line-height:22px;overflow-wrap:anywhere;padding:8px 10px;border-left:3px solid var(--line);background:rgba(19,17,31,.4)}.fb-mail1 .warn{color:var(--blood);font-size:var(--fs-m);font-family:var(--f-11)}';
  (document.head || document.documentElement).appendChild(css);
} catch (e) {}
})();

// 열 개의 깃발 — 온라인: 「모험가 현황」(다른 플레이어의 공개 기록)과 계정 클라우드 저장.
// claude.ai 아티팩트 런타임(claude.use)이 있을 때만 켜진다. 없거나 null 이면 안내 글만 — 게임은 전혀 영향받지 않는다.
// 쓰는 곳: db `players/<user.id()>` (공개, opt-in), db `data/users/<user.id()>/save` (본인만), room presence(지금 접속 중).
// 백엔드 어댑터: 기본은 claude.ai 런타임(아래 claudeBE). web 판(Firebase)은 online_fb.js 가 먼저 DS.OnlineBE 를 깔아 두면 그것을 쓴다 — 같은 db 모양(doc/collection/onSnapshot)이라 나머지는 그대로.
// 계정 이름·사진은 어디에도 저장하지 않는다. 남이 올린 글은 믿지 않는다: 길이·숫자 범위를 걸러 esc 로만 그린다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (typeof window === 'undefined' || typeof document === 'undefined') return;
var KEY = (DS.Save && DS.Save.KEY) || 'tenbanners_v1', BAK = KEY + '_cloudbak';
var GAP = 60000, UPGAP = 60000, WAIT = 10000, MAXDOC = 240 * 1024, SHOW = 100;      // r10: 자동 클라우드 저장 문지기 60초 → 3분 (UPGAP — Spark 쓰기 한도, SPEC §1-5). 공개 기록은 60초 그대로
var O = DS.Online = { st: 'wait', db: null, user: null, room: null, uid: null, canW: null,
  players: [], plState: 'idle', peers: [], sort: 'fame',
  lastPubAt: 0, pubSig: null, pubT: null, pubBusy: false, pubErr: '',
  cloud: null, cloudState: 'idle', lastUpAt: 0, upT: null, upBusy: false, dirty: false, lastRaw: null, conflict: null, cloudErr: '', mute: false };

// ── 작은 도우미 ──
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function U() { return DS.ui || {}; }
function G() { return DS.G || {}; }
function toast(m, ms) { try { if (U().toast) U().toast(m, ms); } catch (e) {} }
function snd(k) { try { if (U().A) U().A(k); } catch (e) {} }
function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function lsSet(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
function meta() { try { return (DS.Save && DS.Save.meta()) || {}; } catch (e) { return {}; } }
function setMeta(p) { try { if (DS.Save) DS.Save.setMeta(p); } catch (e) {} }
function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function clean(v, n) { return Array.from(String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f-\u009f\u00ad\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g, '').trim()).slice(0, n).join(''); }
function int(v, lo, hi) { v = Math.round(+v); return isFinite(v) ? Math.max(lo, Math.min(hi, v)) : lo; }
function okId(id) { return typeof id === 'string' && /^[A-Za-z0-9_.~:@+-]{1,200}$/.test(id) && id !== '.' && id !== '..' ? id : null; }
function safe(p) { try { return Promise.resolve(p).catch(function () { return null; }); } catch (e) { return Promise.resolve(null); } }
function code(e) { return (e && e.code) || 'unavailable'; }
function ago(t) {
  if (!t) return '—';
  var d = Math.max(0, Date.now() - t) / 1000;
  if (d < 60) return '방금'; if (d < 3600) return Math.floor(d / 60) + '분 전'; if (d < 86400) return Math.floor(d / 3600) + '시간 전';
  if (d < 86400 * 30) return Math.floor(d / 86400) + '일 전';
  var D = new Date(t); return D.getFullYear() + '. ' + (D.getMonth() + 1) + '. ' + D.getDate() + '.';
}
function hm(sec) { sec = Math.max(0, Math.round(sec || 0)); var h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60); return h ? h + '시간 ' + m + '분' : m + '분'; }
function clsName(cls, tier) { var C = DS.CLASSES && DS.CLASSES[cls]; if (!C) return ''; return (C.tiers && C.tiers[tier - C.start]) || C.name; }
function nFam() { return DS.FAMILY ? Object.keys(DS.FAMILY).length : 3; }
function nScn() { return (DS.SCENARIOS && DS.SCENARIOS.length) || 99; }
function maxTier() { return DS.MAX_TIER || 10; }

// 지금 저장의 진행 요약 (공개 기록과 클라우드 요약에 같은 모양으로)
function summary(s) {
  if (!s || !s.chars) return null;
  var hero = s.chars[s.hero] || s.chars[Object.keys(s.chars)[0]] || {}, top = 1, cleared = 0, merged = 0, k;
  for (k in s.chars) { var c = s.chars[k]; if (c && c.L) top = Math.max(top, DS.tierOfL(c.L)); }
  for (k in (s.cleared || {})) if (s.cleared[k]) cleared++;
  merged = DS.fuseUnions ? DS.fuseUnions(s).length : 0;      // 1.0.1: 묶음 수 (자유 합일)
  return { name: clean(DS.playerName ? DS.playerName(s) : s.name, 8) || '맹주', cls: hero.cls || 'inf', tier: hero.L ? DS.tierOfL(hero.L) : 1, cleared: cleared, top: top, merged: merged, time: Math.round(+s.time || 0), zone: own(DS.ZONES, s.zone) ? s.zone : '' };
}
// 남이 올린 문서 → 그릴 수 있는 줄 (모르는 칸·엉뚱한 값은 버리거나 범위 안으로)
function rng(v, lo, hi) { return typeof v === 'number' && isFinite(v) && v === Math.floor(v) && v >= lo && v <= hi ? v : null; }
// 4.0.6: 현황판 초기화 — 시즌 번호(v)가 지금 시즌인 기록만 보인다. 옛 기록(v 1)은 지우지 않고 숨긴다. 각자 다음 접속 때 새 시즌으로 다시 올라온다
var SEASON = 2;
function row(id, d) {
  if (!okId(id) || !d || typeof d !== 'object' || d.v !== SEASON) return null;
  var cls = typeof d.cls === 'string' && own(DS.CLASSES, d.cls) ? d.cls : null; if (!cls) return null;
  var C = DS.CLASSES[cls], r = { id: id, name: clean(d.name, 12) || '이름 없음', cls: cls, tier: rng(d.tier, C.start || 1, maxTier()), cleared: rng(d.cleared, 0, nScn()), top: rng(d.top, 1, maxTier()),
    merged: rng(d.merged, 0, nFam()), time: rng(Math.round(+d.time), 0, 1e8), at: +d.at, seen: +d.seen || 0, zone: typeof d.zone === 'string' && own(DS.ZONES, d.zone) ? d.zone : '', nw: d.x && typeof d.x === 'object' && d.x.nw ? 1 : 0, sq: d.x && typeof d.x === 'object' && !d.x.nw && typeof d.x.sq === 'string' ? d.x.sq.slice(0, 400) : '' };      // nw: 구경을 허락하지 않는 사람 (watch.js)
  if (r.tier == null || r.cleared == null || r.top == null || r.merged == null || r.time == null || r.top < r.tier) return null;      // 범위 밖 숫자가 하나라도 있으면 그 문서는 믿지 않는다 (순위를 부풀린 글 거르기)
  if (!(r.at > 1.6e12 && r.at < Date.now() + 864e5)) r.at = 0;
  if (!(r.seen > 1.6e12 && r.seen < Date.now() + 864e5)) r.seen = 0;
  return r;
}
function cloudSum(d) { var r = d && d.sum && typeof d.sum === 'object' ? row('x', Object.assign({}, d.sum, { v: SEASON })) : null; return r; }      // 저장 요약은 시즌과 상관없다

// ── 백엔드별 글: 기본(claude.ai). web 판은 BE.T 로 덮는다 ──
var T = {
  nope: '<p class="hint onl-no">여기서는 현황이 안 보입니다. 로그인한 상태로 열면 보입니다. 게임은 그대로 됩니다.</p>',
  // 2.6.1: 현황을 못 불러올 때 — 이 탭이 무엇을 보여 주는지와 볼 수 있는 길 (noWhat · noWhy · noBtn 새 집 열기)
  noWhat: '현황은 다른 모험가들의 진행을 보는 곳입니다. 누가 어디까지 갔는지, 지금 누가 들어와 있는지 보입니다.',
  noWhy: '지금은 계정 없이 열려 있어 목록을 못 불러옵니다. 새 집에서 구글로 로그인하면 현황이 보이고 저장도 계정에 올라갑니다. 게임은 여기서도 그대로 됩니다.',
  noBtn: '새 집에서 로그인하기 ↗',
  pubNoId: '이 보기에서는 계정을 몰라 못 올립니다. 목록은 보입니다.',
  pubOff: '로그인한 상태로 열면 내 기록도 올라갑니다.',
  pubDenied: '보기 전용 링크라 기록은 못 올립니다. 목록은 보입니다.',
  pubWho: '처음에 적은 이름과 진행, 부대가 이 링크를 가진 모두에게 보입니다.',
  cloudNoId: '이 화면에서는 계정을 알 수 없어 쓸 수 없습니다. 로그인한 상태로 여세요.',
  cloudOff: '로그인한 상태로 열면 저장이 계정에 올라가 다른 기기에서 이어 합니다.',
  cloudDenied: '보기 전용 링크라 클라우드 저장을 못 씁니다.',
  foot: '처음에 적은 이름과 진행, 부대만 보입니다. 계정 이름은 올리지 않습니다.',
  askWho: '이 게임 링크를 가진 모든 사람에게', askNot: '계정 이름, 사진, 메일은 올리지 않습니다.',
  liveN: function (n) { return n ? '지금 다른 ' + n + '명이 게임을 열어 두었습니다' : '지금 게임을 연 다른 사람은 없습니다'; }
};
// claude.ai 런타임: claude.use('db'/'user'/'room') — uid 는 열 때 한 번 정해진다
var claudeBE = { name: 'claude', savePath: function (uid) { return 'data/users/' + uid + '/save'; }, savePath2: function (uid) { return 'data/users/' + uid + '/save2'; }, savePath3: function (uid) { return 'data/users/' + uid + '/save3'; }, savePath4: function (uid) { return 'data/users/' + uid + '/save4'; }, start: function () { claudeInit(); } };      // 4.0: v10 은 새 문서(save2) — 옛 문서(save)는 읽기만
var BE = DS.OnlineBE || claudeBE;
if (BE.T) for (var tk in BE.T) T[tk] = BE.T[tk];
function kind(e) { var c = code(e); return c === 'invalid_argument' || c === 'not_granted' || c === 'permission-denied' || c === 'unauthenticated' || c === 'invalid-argument' ? 'denied' : c === 'quota_exceeded' || c === 'resource-exhausted' ? 'full' : 'later'; }

// ── 런타임 잡기: claude.use 만 쓴다. 10초 안에 안 오면 없는 것으로 ──
function use(name) {
  return new Promise(function (res) {
    var done = false, t = setTimeout(function () { if (!done) { done = true; res(null); } }, WAIT);
    function fin(v) { if (done) return; done = true; clearTimeout(t); res(v || null); }
    try { Promise.resolve(window.claude.use(name)).then(fin, function () { fin(null); }); } catch (e) { fin(null); }
  });
}
function init() { BE.start(O, { ready: ready, redraw: redraw, setUser: setUser, row: row }); }
function claudeInit() {
  var C = window.claude;
  if (!C || typeof C.use !== 'function') { O.st = 'off'; return; }
  Promise.all([use('db'), use('user'), use('room')]).then(function (r) {
    O.db = r[0]; O.user = r[1]; O.room = r[2];
    if (!O.db) { O.st = 'off'; redraw(); return null; }
    return safe(O.user && O.user.id ? O.user.id() : null).then(function (id) {
      O.uid = okId(id);
      return safe(O.user && O.user.can ? O.user.can('data.write') : null);
    }).then(function (cw) {
      O.canW = cw === true ? true : cw === false ? false : null;
      O.st = 'ready';
      ready();
    });
  }).catch(function () { O.st = 'off'; redraw(); });
}
function ready() {
  try {
    if (O.uid) cloudCheck();
    if (pubOn()) { presence(true); pubKick(); }
    hornNews(); hornWatch();      // r10: 대장간 소문 (웹 판만)
  } catch (e) {}
  redraw(); titleHook();
}
// 계정이 바뀜 (web 판: 로그인·로그아웃). how === 'login' 이면 사람이 방금 로그인한 것 — 이 기기 저장과 클라우드 저장을 견준다
function setUser(uid, how) {
  uid = okId(uid);
  if (uid === O.uid && O.st === 'ready') { redraw(); titleHook(); if (uid && how === 'login') afterLogin(); return; }
  if (O.pubT) { clearTimeout(O.pubT); O.pubT = null; } if (O.upT) { clearTimeout(O.upT); O.upT = null; }
  presence(false);
  O.uid = uid; O.canW = uid ? true : false; O.st = 'ready';
  O.cloud = null; O.conflict = null; O.cloudErr = ''; O.cloudState = 'idle'; O.pubErr = ''; O.pubSig = null; O.pubAt = 0; O.lastPubAt = 0; O.lastRaw = null; O.checkAt = 0; O.warned = 0;
  if (uid) {
    var p = cloudCheck();
    if (pubOn()) { presence(true); pubKick(true); }
    if (how === 'login') p.then(afterLogin); else p.then(afterRestore);
  }
  try { hornNews(); hornWatch(); } catch (e) {}      // r10: 듣기는 로그인 없이도 된다 (이미 붙어 있으면 그대로)
  redraw(); titleHook();
}
function afterLogin() {
  if (!O.uid || O.cloudErr) return;
  var t = document.getElementById('s-title'), onTitle = !!(t && !t.hidden);
  if (O.cloud) download(onTitle, true);      // 같은 저장이면 download 가 알리고 끝낸다
  else if (lsGet(KEY) && canWrite()) {
    var loc = null; try { loc = G().save ? summary(G().save) : summary(JSON.parse(lsGet(KEY))); } catch (e) { loc = null; }
    ask(['클라우드에 올릴까요?', '<div class="ocmp">' + sumBox('클라우드', null, 0) + sumBox('이 기기', loc, 0) + '</div><p class="dim">이 계정의 클라우드에는 아직 저장이 없습니다. 올려 두면 다른 기기에서 이어 합니다.</p>'], '지금 올리기', 'gold', function () { upload(true); });
  }
}
// 1.0.8: 이미 로그인된 채로 열었을 때도 — 다른 기기에서 올린 더 새 저장이 있으면 바로 고르게 묻는다. 클라우드가 비었으면 조용히 올린다
function afterRestore() {
  if (!O.uid || O.cloudErr) return;
  var t = document.getElementById('s-title'), onTitle = !!(t && !t.hidden);
  if (O.conflict) download(onTitle, true);
  else if (!O.cloud && lsGet(KEY) && canWrite() && autoOn()) { O.dirty = true; upKick(true); }
}
// 1.0.8: 자동 올리기는 기본으로 켠다 (설정에서 끈 사람만 끔) — 전에는 기본이 꺼져 있어 다른 기기에서 이어 하지 못했다
function autoOn() { return meta().cloudAuto !== false; }
function canWrite() { return O.st === 'ready' && !!O.uid && O.canW !== false; }
function pubOn() { return !!G().save; }      // 4.0 사용자 결정: 현황 공개는 늘 켜짐 (끄기 없음). 옛 opt.pub 은 읽지 않는다
function pubNote() {      // 첫 공개 때 한 번만 한 줄 알림
  var s = G().save; if (!s || !s.opt || s.opt.pubNote) return;
  s.opt.pubNote = 1; try { if (U().persist) U().persist(); } catch (e) {}
  toast('처음에 적은 이름과 진행, 부대가 현황판에 공개된다.', 4200);
}

// ── 공개 기록: players/<uid>, 바뀌었을 때만, 최소 60초 간격 ──
// 2.16.0 lt: 덧붙는 칸 x (주간 도전 기록 · 길손 모습 — DS.onlineXP 에 건 함수들이 준다. 작게: 400자 안쪽). 규칙이 모르는 칸을 막는 곳(웹 판)에서는 한 번 거절당하면 그 판 동안 덧붙이지 않는다 (기록 줄은 예전 그대로 올라간다)
function xOf() {
  if (!DS.onlineXP || !DS.onlineXP.length || meta().xNo === String(DS.VERSION || '') + BE.name) return null;
  var out = null; DS.onlineXP.forEach(function (f) { try { var p = f(G().save); if (p && typeof p === 'object') { out = out || {}; for (var k in p) out[k] = p[k]; } } catch (e) {} });
  if (out && meta().nwNo === String(DS.VERSION || '')) { delete out.nw; if (!Object.keys(out).length) out = null; }      // nw(구경 허락 끔) 칸만 막는 저장소에서는 그것만 뺀다 (주간 기록 · 길손은 그대로)
  if (out && out.sq && meta().sqNo === String(DS.VERSION || '')) { delete out.sq; if (!Object.keys(out).length) out = null; }      // 부대 칸만 막는 저장소 (squadview.js)
  try { if (out && out.sq && JSON.stringify(out).length > 400) { delete out.sq; if (!Object.keys(out).length) out = null; } if (out && JSON.stringify(out).length > 400) out = null; } catch (e) { out = null; }
  // 기존 부대의 400자 예산은 그대로 두고, 공개 현황의 한시적인 소식에는 숫자 두 개만 더한다.
  var win = BE.horn && DS.genWheel.last(G().save);
  if (win && win.jackAt && win.jackAt > Date.now() - JACK_AGE && win.jackAt <= Date.now()) {
    out = out || {}; out.jt = win.jackAt; out.jg = win.g;
  }
  return out;
}
function sig(sm) { var x = sm ? xOf() : null; if (x) delete x.sq;      // 부대는 레벨이 오를 때마다 바뀐다: 그것만으로는 다시 올리지 않고 2분마다의 기록에 얹는다
  if (x && !Object.keys(x).length) x = null; return sm ? [sm.name, sm.cls, sm.tier, sm.cleared, sm.top, sm.merged, sm.zone, DS.VERSION].join('|') + (x ? '|' + JSON.stringify(x) : '') : ''; }      // 4.0.6: 버전이 바뀌어도 한 번 올린다
function pubKick(now) {
  if (!canWrite() || !pubOn() || O.pubErr === 'denied') return;
  pubNote();
  var sm = summary(G().save); if (!sm || (sig(sm) === O.pubSig && !now)) return;
  if (O.pubT) return;
  var wait = Math.max(0, O.lastPubAt + GAP - Date.now());
  O.pubT = setTimeout(function () { O.pubT = null; pubWrite(); }, wait);
}
function pubWrite(plain) {      // plain: 덧붙는 칸 없이 (2.16.0 lt — 덧붙인 글이 거절당했을 때 한 번)
  if (O.pubBusy) { O.pubT = setTimeout(function () { O.pubT = null; pubWrite(); }, 2000); return; }
  if (!canWrite() || !pubOn()) return;
  var sm = summary(G().save); if (!sm) return;
  var body = { v: SEASON, name: sm.name, cls: sm.cls, tier: sm.tier, cleared: sm.cleared, top: sm.top, merged: sm.merged, time: sm.time, zone: sm.zone, at: Date.now(), ver: String(DS.VERSION || '') };
  var bx = plain ? null : xOf(); if (bx) body.x = bx;
  O.pubBusy = true; O.lastPubAt = Date.now();
  var s0 = sig(sm);
  safeCall(function () { return O.db.doc('players/' + O.uid).set(body); }).then(function () {
    O.pubBusy = false; O.pubErr = ''; O.pubAt = body.at;
    if (plain) setMeta({ xNo: String(DS.VERSION || '') + BE.name });      // 덧붙는 칸만 막혔다: 이 판 동안은 기록 줄만 올린다
    O.pubSig = plain ? sig(sm) : s0; redraw();
    if (sig(summary(G().save)) !== O.pubSig) pubKick();      // 쓰는 사이에 또 바뀌었으면 60초 뒤 한 번 더
  }, function (e) {
    O.pubBusy = false;
    if (bx && bx.sq && kind(e) === 'denied') { setMeta({ sqNo: String(DS.VERSION || '') }); pubWrite(); return; }
    if (bx && bx.nw && kind(e) === 'denied') { setMeta({ nwNo: String(DS.VERSION || '') }); pubWrite(); return; }
    if (bx && kind(e) === 'denied') { pubWrite(true); return; }
    O.pubErr = kind(e);
    redraw();
  });
}
// 2.7.4: 「접속 중」 표시용 — 바뀐 것이 없어도 기록을 다시 올려 at 을 새로 한다. 예전의 seen 고치기(update)는 보안 규칙에 막혀 한 번도 들어가지 않았다 (현황에 seen 이 있는 문서가 없었다)
O.pubNow = function () { if (!canWrite() || !pubOn() || O.pubErr === 'denied' || O.pubBusy) return; if (Date.now() - O.lastPubAt < 60000) return; pubWrite(); };
function safeCall(f) { try { return Promise.resolve(f()); } catch (e) { return Promise.reject({ code: 'invalid_argument', message: String(e && e.message) }); } }
function presence(on) {
  if (BE.presence) { try { BE.presence(O, on); } catch (e) {} return; }
  if (!O.room || !O.room.presence) return;
  safe(O.room.presence(on ? { ds: 1, u: O.uid || null } : { ds: null, u: null }));
}

// ── 현황 목록: 처음 탭을 열 때 한 번만 구독 ──
function watch() {
  if (O.st !== 'ready') return;
  if (!O.plUnsub && O.plState !== 'err') {
    O.plState = 'loading';
    var slow = setTimeout(function () { if (O.plState === 'loading' || O.plState === 'cache') { O.plState = 'slow'; redraw(); } }, WAIT);
    try {
      O.plUnsub = O.db.collection('players').orderBy('at', 'desc').limit(200).onSnapshot(function (snap) {
        var rows = [];
        (snap.docs || []).forEach(function (d) { try { var r = d.exists === false ? null : row(d.id, d.data()); if (r) rows.push(r); } catch (e) {} });
        O.players = rows;
        if (snap.metadata && snap.metadata.fromCache) { if (O.plState === 'loading') O.plState = 'cache'; }
        else { clearTimeout(slow); O.plState = 'ok'; }
        redraw();
      }, function () { clearTimeout(slow); O.plState = 'err'; O.plUnsub = null; redraw(); });
    } catch (e) { clearTimeout(slow); O.plState = 'err'; }
  }
  if (!BE.onlineSet && O.room && !O.roomUnsub && O.room.onPeers) {
    try { O.roomUnsub = O.room.onPeers(function (ch) { O.peers = (ch && ch.peers) || []; redraw(); }, function () { O.peers = []; redraw(); }); } catch (e) { O.roomUnsub = function () {}; }
  }
}
function onlineSet() {
  if (BE.onlineSet) return BE.onlineSet(O);
  var set = {}, n = 0, seen = {};
  (O.peers || []).forEach(function (p) {
    if (!p || p.kind !== 'viewer') return;
    var id = okId(p.by) || okId(p.presence && p.presence.u);
    if (id) set[id] = 1;
    var key = id || p.peer; if (!p.isMe && !seen[key]) { seen[key] = 1; n++; }
  });
  return { ids: set, others: n };
}
function sorted() {
  var a = O.players.slice();
  if (O.sort === 'recent') a.sort(function (x, y) { return y.at - x.at; });
  else {
    var f = {}, fame = O.sort === 'fame' && DS.hallPts; if (fame) a.forEach(function (r) { f[r.id] = DS.hallPts(r.id, r.id === O.uid); });      // 7.8.0 (주인의 말): 명성 순위가 처음. 전당에 아직 없는 사람은 그 아래에 진행순으로
    a.sort(function (x, y) { return (fame ? f[y.id] - f[x.id] : 0) || y.merged - x.merged || y.top - x.top || y.cleared - x.cleared || y.at - x.at; });
  }
  return a.slice(0, SHOW);
}

// ── 그리기 ──
var NOPE = T.nope;
// 2.6.1: 꺼진 현황 탭 — 회색 한 줄 대신 「무엇을 보는 곳인가 · 왜 안 보이나 · 볼 수 있는 길」. 탭을 숨기지 않는다 (상태가 늦게 정해져 탭이 생겼다 사라지면 옆 탭이 손가락 밑에서 밀린다)
function offBody() {
  var btn = BE.loginHtml ? BE.loginHtml() : '', url = DS.WEB_URL || '';
  if (!btn && T.noBtn && url && BE.name !== 'firebase') btn = '<a class="btn gold wide onl-go" href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(T.noBtn) + '</a>';
  return '<div class="onl-off v3"><p class="onl-what">' + esc(T.noWhat) + '</p>' + btn + '<p class="hint sm onl-no">' + esc(T.noWhy) + '</p></div>';      // 3.0.0: 빈 뼈대 그림을 빼고 단추를 위로
}
O.onlineSet = onlineSet;
function hasLive() { return BE.onlineSet ? true : !!O.room; }
function tabBody() {
  if (O.st === 'wait') return '<p class="hint">현황을 불러오는 중…</p>';
  if (O.st !== 'ready') return T.noWhat ? offBody() : NOPE;
  var on = onlineSet(), html = '';      // 7.0.0 주인의 말: 위의 「지금 접속한 사람」 목록은 아래와 겹쳐 뺐다. 접속은 줄마다 「접속 중」으로만 보인다
  // 내 기록 공개 상태
  var mine = pubOn();
  html += '<div class="row onl-me"><div class="tx"><b>내 기록 <i class="own">' + (O.uid ? '공개' : '로그인 안 함') + '</i></b><small>' + pubLine() + '</small></div></div>' + (!O.uid && BE.loginHtml ? BE.loginHtml() : '');      // 2.6.1: 로그인하지 않았으면 그 자리에 로그인 단추
  html += '<div class="onl-bar"><div class="seg" role="group" aria-label="정렬">' + [['fame', '명성순'], ['prog', '진행순'], ['recent', '최근순']].map(function (x) { return '<button data-onl-sort="' + x[0] + '"' + (O.sort === x[0] ? ' aria-pressed="true"' : '') + '>' + x[1] + '</button>'; }).join('') + '</div>' +
    (hasLive() ? '<small class="onl-live"><i class="onl-dot"></i>' + T.liveN(on.others) + '</small>' : '') + '</div>';
  html += hornTab();      // r10: 「오늘의 소문」 접힌 줄 (웹 판만)
  if (O.plState === 'err') return html + '<p class="hint">현황을 불러오지 못했습니다. 잠시 뒤 다시 여세요.</p>';
  if (O.plState === 'slow') html += '<p class="hint">현황 서버가 느립니다. 아래 목록은 조금 지난 것일 수 있습니다.</p>';
  if (O.uid && O.sort === 'fame' && DS.hallRefresh && !(Date.now() - O.fameAt < 120000)) { O.fameAt = Date.now(); DS.hallRefresh(redraw); }      // 명성은 전당 문서에 있다: 모두의 것을 한 번에 (두 분에 한 번까지)
  var list = sorted();
  if (!list.length) return html + (O.plState === 'ok' || O.plState === 'slow' ? '<p class="hint">아직 기록을 올린 모험가가 없습니다.</p>' : '<p class="hint">현황을 불러오는 중…</p>');
  html += '<div class="onl-list">';
  if (O.uid && DS.hallPeek) DS.hallPeek(list.filter(function (r) { return r.id !== O.uid; }).map(function (r) { return r.id; }), redraw);      // 명성과 챔프: 그 사람들의 전당 문서만 (한 사람에 10분에 한 번)
  list.forEach(function (r, i) {
    var me = r.id === O.uid, live = !!on.ids[r.id] || (me && hasLive() && (!BE.onlineSet || pubOn())), spr = '';
    try { spr = (DS.squadFace && (me ? DS.squadFace(DS.squadPack(G().save, 0)) : r.sq && DS.squadFace(r.sq))) || (U().sprTag ? U().sprTag(DS.lookName(r.cls, r.tier, r.tk), '', 2) : ''); } catch (e) { spr = ''; }
    html += '<div class="row orow' + (me ? ' me' : '') + '"><span class="ofig">' + spr + '</span><div class="tx"><b>' + (O.sort === 'prog' || O.sort === 'fame' && DS.hallPts && DS.hallPts(r.id, me) >= 0 ? '<i class="ork num">' + (i + 1) + '</i>' : '') + whoHtml(r, me) +
      (me ? ' <i class="own">나</i>' : '') + (live ? ' <i class="onl-on"><i class="onl-dot"></i>접속 중</i>' : '') + '</b>' + (DS.hallFame ? DS.hallFame(r.id, me) : '') +
      '<small>' + esc(clsName(r.cls, r.tier)) + ', ' + r.tier + '단' + (r.zone ? ', ' + esc(DS.ZONES[r.zone].name) : '') + '</small>' +
      '<small class="ost">시나리오 <b class="num">' + r.cleared + '</b>, 최고 <b class="num">' + r.top + '</b>단, 합일 <b class="num">' + r.merged + '</b>, <span class="otm">' + hm(r.time) + '</span></small></div>' +
      '<div class="oend"><small class="oago">' + ago(r.at) + '</small>' + (me && DS.squadOpen ? squadB(r, me, live) : '') + '</div>' + (me ? '' : '<div class="obtn">' +
      (live && O.uid && DS.liveAsk ? '<button class="btn small gold olv" data-wt="live" data-id="' + esc(r.id) + '"><i class="onl-dot"></i>실시간 도전</button>' : '') +
      (O.uid && DS.hallDuel ? '<button class="btn small' + (live ? '' : ' gold') + '" data-wt="fight" data-id="' + esc(r.id) + '">' + (live ? '기록과 도전' : '도전') + '</button>' : '') + (DS.squadOpen && (r.sq || (live && !r.nw)) ? squadB(r, me, live) : '') + '</div>') + '</div>';
  });
  if (O.players.length > SHOW) html += '<p class="hint">' + SHOW + '명까지 보여 줍니다.</p>';
  return html + '</div><p class="hint">' + T.foot + '</p>';
}
function squadB(r, me, live) { var see = live && !me && !r.nw; return '<button class="btn small" data-wt="' + (see ? 'see' : 'squad') + '" data-id="' + esc(r.id) + '" data-nm="' + esc(r.name) + '">' + (see ? '구경' : '부대') + '</button>'; }
// 「귀똑뚜리의 네테로」: 처음에 적은 이름과 지금 맹주
function whoHtml(r, me) {
  var L = null, l; try { L = DS.squadRead ? DS.squadRead(me ? DS.squadPack(G().save, 0) : r.sq) : null; } catch (e) { L = null; }
  l = L && L.filter(function (p) { return p.lord; })[0]; var h = !l && DS.hallRowOf && DS.hallRowOf(r.id), n = l ? l.n : h && h.champ && h.champ.k === 'lord' ? h.champ.name : '';
  return '<span class="onm">' + esc(r.name) + '</span>' + (n && n !== r.name ? '<i class="oof">의</i> <span class="olord">' + esc(n) + '</span>' : '');
}
function pubLine() {
  if (O.st === 'ready' && !O.uid) return T.pubNoId;
  if (!O.uid) return T.pubOff;
  if (O.canW === false || O.pubErr === 'denied') return T.pubDenied;
  if (O.pubErr === 'full') return '현황 저장 공간이 가득 찼습니다.';
  if (O.pubErr === 'later') return '올리지 못했습니다. 다음 저장 때 다시 올립니다.';
  return O.pubAt ? '마지막으로 올린 때: ' + ago(O.pubAt) + ', 진행이 바뀌면 1분에 한 번까지 올립니다' : '진행이 바뀌면 1분에 한 번까지 올립니다';
}
function cloudLine() {
  if (O.st === 'wait') return '읽는 중…';
  if (O.st === 'ready' && !O.uid) return T.cloudNoId;
  if (O.st !== 'ready' || !O.uid) return T.cloudOff;
  if (O.canW === false || O.cloudErr === 'denied') return T.cloudDenied;
  if (O.cloudState === 'loading') return '클라우드 저장을 읽는 중…';
  if (O.cloudErr === 'big') return '저장이 너무 커서 올리지 못했습니다.';
  if (O.cloudErr === 'later') return '클라우드에 연결하지 못했습니다. 잠시 뒤 다시 하세요.';
  if (O.conflict) return '<span class="warn">다른 기기에서 올린 더 새 저장이 있습니다 (' + ago(O.conflict.at) + ').</span> 저절로 덮어쓰지 않습니다. 불러오기나 지금 올리기를 고르세요.';
  if (!O.cloud) return '클라우드에 저장이 없습니다. 「지금 올리기」로 이 기기의 진행을 올립니다.';
  var m = meta(), mineAt = +m.cloudAt2 || 0;
  return '클라우드: ' + esc(O.cloud.sum ? O.cloud.sum.name + ', 시나리오 ' + O.cloud.sum.cleared : '저장') + ', ' + ago(O.cloud.at) + (mineAt && mineAt >= O.cloud.at - 1000 ? ' (이 기기에서 올림)' : '');
}
function optBody() {
  var dis = !canWrite() ? ' disabled' : '', auto = autoOn(), conf = O.cloudErr === 'denied';
  return (BE.acctRow ? BE.acctRow(O) : '') + '<div class="row"><div class="tx"><b>모험가 현황 <i class="own">늘 공개</i></b><small>' + pubLine() + '</small></div></div>' +
    '<div class="row onl-cloud"><div class="tx"><b>클라우드 저장</b><small>' + cloudLine() + '</small></div>' +
      '<div class="btns"><button class="btn small" data-onl="up"' + (dis || (conf ? ' disabled' : '')) + '>지금 올리기</button><button class="btn small" data-onl="down"' + (dis || (O.cloud ? '' : ' disabled')) + '>불러오기</button></div></div>' +
    '<div class="row"><div class="tx"><b>자동으로 올리기</b><small>저장할 때 1분에 한 번, 화면을 벗어날 때 올립니다. 다른 기기의 더 새 저장은 덮어쓰지 않습니다.</small></div><button class="btn small' + (auto ? ' gold' : '') + '" data-onl="auto"' + dis + '>' + (auto ? '켬' : '끔') + '</button></div>' +
    hornOpt() + (DS.visitOpt ? DS.visitOpt() : '') + (DS.watchOpt ? DS.watchOpt() : '') + (BE.optMore ? BE.optMore(O) : '');      // r10: 대장간 소문 듣기·내 소식 알리기 / 웹 판 우편함 줄 · 2.16.0 lt: 길손 (visit.js)
}
var drawQ = false;
function redraw() {
  if (drawQ) return; drawQ = true;
  (window.requestAnimationFrame || setTimeout)(function () {
    drawQ = false;
    try {
      var b = document.getElementById('onlBox'); if (b) { b.innerHTML = tabBody(); if (U().hydrate) U().hydrate(b); }
      var p = document.getElementById('onlOpt'); if (p) p.innerHTML = optBody();
      var t = document.getElementById('btnCloud'); if (t) titleHook();
    } catch (e) {}
  });
}
// ui.js 의 메뉴 탭·설정 탭이 부른다 (HTML 글을 돌려준다)
O.ask = ask; O.T = T; O.esc = esc; O.redraw = redraw;
O.sumOf = summary; O.sumBox = sumBox; O.upAsk = function () { upAsk(); }; O.canWrite = canWrite;      // r7 migrate: 이사 창이 같은 요약 상자·올리기 흐름을 쓴다
O.cloudGet = function () { if (O.st !== 'ready' || !O.uid || !O.db) return Promise.resolve(null); return cget().then(function (d) { return d && typeof d.data === 'string' ? { raw: d.data, at: +d.at || 0, sum: cloudSum(d), old: d.src === 'old' } : null; }, function () { return null; }); };
O.tab = function () { setTimeout(watch, 0); try { return (DS.sunRaid && DS.sunRaid.entry ? DS.sunRaid.entry() : '') + '<div id="onlBox" class="onl">' + tabBody() + '</div>'; } catch (e) { if (DS.DEBUG) throw e; return NOPE; } };
O.opt = function () { if (O.st === 'ready' && O.uid && O.cloudState !== 'loading' && Date.now() - (O.checkAt || 0) > 30000) setTimeout(cloudCheck, 0);      // 설정을 열 때 클라우드 쪽을 다시 본다 (다른 기기에서 올렸는지)
  try { return '<h4>온라인</h4><div id="onlOpt" class="onl">' + optBody() + '</div>'; } catch (e) { return ''; } };

// ── 클라우드 저장: data/users/<uid>/save (본인만 읽고 쓴다) ──
function cref() { return O.db.doc(BE.savePath(O.uid)); }      // 옛 문서 (3.x 판이 쓰는 곳 — 4.0 은 읽기만, 또는 새 칸 병합 쓰기)
O.docPath = function (uid) { return BE.savePath4 ? BE.savePath4(uid) : BE.savePath(uid) + '_v4'; };      // 2.1.0: 클라우드 저장 문서 (saves4 · 시험 t47 이 읽는다)
function cref2() { return O.db.doc(O.docPath(O.uid)); }      // 2.1: 다시 새로 시작 (saves4)      // r42 (2.0.0): 새 시대의 문서 (saves3) — 옛 문서(saves2 · saves)는 보관만 한다
// 4.0 (설계서 ②-2-1): 클라우드 읽기 — 새 문서가 있으면 그것, 없으면 옛 문서의 새 칸(병합 쓰기로 올린 것, data2), 그것도 없으면 옛 문서(옛 판 저장 — 「옛 판 저장 가져오기」)
//   돌려주는 것: { data, v, at, ver, sum, src: 'new' | 'merged' | 'old' } 또는 null
function cget() {
  return safeCall(function () { return cref2().get(); }).then(function (snap) {
    var d = snap && snap.exists ? snap.data() : null;
    if (d && typeof d.data === 'string') { d.src = 'new'; return d; }
    return null;      // r42: 옛 문서는 읽지 않는다 (새 시대 — 이어 하지 않는다)
  }, function () { return null; });
}
function oldGet() {
  return safeCall(function () { return cref().get(); }).then(function (snap) {
    var d = snap && snap.exists ? snap.data() : null; if (!d) return null;
    if (typeof d.data2 === 'string') return { data: d.data2, v: +d.v2 || 0, at: +d.at2 || 0, ver: d.ver2, sum: d.sum2 || {}, src: 'merged' };
    if (typeof d.data === 'string') { var o = {}; for (var k in d) o[k] = d[k]; o.src = 'old'; return o; }
    return null;
  });
}
// 올리기: 새 문서에만 (㉑ — 옛 문서는 읽기 전용 보관. 보안 규칙이 새 문서를 막는 호스트면 올리기가 실패로 끝난다. 옛 문서에 병합 쓰기는 하지 않는다)
function cput(body) {
  return safeCall(function () { return cref2().set(body); }).then(function () { O.mode = 'new'; return true; });
}
function cloudCheck() {
  if (!canWrite() && !O.uid) return Promise.resolve(null);
  O.cloudState = 'loading'; O.checkAt = Date.now();
  return cget().then(function (d) {
    O.cloud = d && typeof d.data === 'string' ? { at: +d.at || 0, v: +d.v || 0, ver: clean(d.ver, 16), sum: cloudSum(d), size: d.data.length, old: d.src === 'old' } : null;
    O.cloudState = 'ok'; O.cloudErr = '';
    var mineAt = +meta().cloudAt2 || 0;
    O.conflict = O.cloud && !O.cloud.old && lsGet(KEY) && O.cloud.at > mineAt + 1000 ? O.cloud : null;      // 4.0: 옛 판 문서는 겨루지 않는다 (가져오기로만)      // 이 기기가 올리거나 받은 뒤에(한 번도 맞춘 적 없으면 언제든) 다른 곳에서 올라온 저장이 있다
    redraw(); titleHook();
    return d;
  }, function (e) { O.cloudState = 'err'; O.cloudErr = kind(e) === 'denied' ? 'denied' : 'later'; redraw(); return null; });
}
function bytes(t) { try { return new TextEncoder().encode(t).length; } catch (e) { return t.length * 3; } }      // db 문서 한도(256 KiB)는 UTF-8 바이트로
function localRaw() { try { if (G().save && U().persist) { O.mute = true; U().persist(); } } catch (e) {} O.mute = false; return lsGet(KEY); }
function upload(manual) {
  if (O.upBusy || !canWrite()) return Promise.resolve(false);
  if (O.cloud && !O.cloud.old && +O.cloud.v > (+DS.SAVE_V || 0)) { if (manual) toast(DS.NEWER_MSG, 4200); return Promise.resolve(false); }      // 클라우드에 더 새 판의 저장이 있으면 옛 판이 덮어쓰지 않는다
  var raw = localRaw(), s = G().save;
  if (s && DS.onlineCanUpload && !DS.onlineCanUpload(s)) { if (manual) toast((DS.LORE && DS.LORE.gen && DS.LORE.gen.up) || '평화의 창을 닫은 뒤에 올릴 수 있다.', 3600); return Promise.resolve(false); }      // 3.3.0: 스무 해 창 동안은 올리지 않는다
  if (!raw) { if (manual) toast('올릴 저장이 없습니다'); return Promise.resolve(false); }
  if (bytes(raw) > (BE.maxDoc || MAXDOC)) { O.cloudErr = 'big'; redraw(); if (manual) toast('저장이 너무 커서 올리지 못했습니다'); return Promise.resolve(false); }
  var sm = null; try { sm = summary(s || JSON.parse(raw)); } catch (e) {}
  var body = { v: +(DS.SAVE_V || 0), ver: String(DS.VERSION || ''), at: Date.now(), data: raw, sum: sm || {} };
  O.upBusy = true;
  return cput(body).then(function () {
    O.upBusy = false; O.lastUpAt = Date.now(); O.dirty = false; O.lastRaw = raw; O.conflict = null; O.cloudErr = '';
    O.cloud = { at: body.at, v: body.v, ver: body.ver, sum: cloudSum(body), size: raw.length };
    setMeta({ cloudAt2: body.at });      // 4.0: 옛 판(3.3)의 cloudAt 과 따로 — 옛 판으로 돌아가도 그 판의 「클라우드와 맞춤」 판단이 흔들리지 않게
    if (manual) toast('클라우드에 올렸습니다'); redraw(); return true;
  }, function (e) {
    O.upBusy = false; var c = kind(e);
    O.cloudErr = c === 'full' ? 'big' : c;
    if (manual) toast(O.cloudErr === 'denied' ? '이 권한으로는 올릴 수 없습니다' : '클라우드에 올리지 못했습니다'); redraw(); return false;
  });
}
// 자동 올리기: 올리기 전에 클라우드를 한 번 읽어, 다른 기기의 더 새 저장이면 멈추고 알린다
function autoUp() {
  if (!autoOn() || !canWrite() || O.conflict || O.upBusy) return;
  var raw = lsGet(KEY); if (!raw || raw === O.lastRaw) { O.dirty = false; return; }
  cloudCheck().then(function () {
    if (O.conflict) { if (!O.warned) { O.warned = 1; toast('다른 기기에서 올린 더 새 저장이 있습니다. 설정에서 고르세요', 4200); } return; }
    if (O.cloudErr === 'denied') return;
    upload(false);
  });
}
function upKick(soon) {
  if (!autoOn() || !canWrite() || O.upT) return;
  var wait = soon ? 0 : Math.max(0, O.lastUpAt + UPGAP - Date.now());
  O.upT = setTimeout(function () { O.upT = null; autoUp(); }, wait);
}
// 저장이 쓰일 때마다(persist 15초·지역 이동·결과 등) 한 번 들여다본다 — 쓰기는 위의 문지기(공개 60초 · 자동 저장 3분)가 거른다
function hookStore() {
  if (!DS.Save || DS.Save._onl) return;
  var orig = DS.Save.store;
  DS.Save.store = function (s) {
    var r = orig.apply(this, arguments);
    if (!O.mute && O.st === 'ready') { try { if (pubOn()) pubKick(); O.dirty = true; upKick(false); } catch (e) {} }
    return r;
  };
  DS.Save._onl = 1;
}
document.addEventListener('visibilitychange', function () {
  if (!document.hidden) return;
  setTimeout(function () { try { if (O.dirty && autoOn() && Date.now() - O.lastUpAt > 15000) autoUp(); } catch (e) {} }, 0);      // game.js 의 persist 가 먼저 쓰도록 한 박자 뒤
});

// 불러오기: 이 기기 저장은 _cloudbak 에 떠 두고, save.js 의 read(판 올림·fixSave)를 그대로 거친다
function sumBox(t, sm, at) {
  if (!sm) return '<div class="ocol"><b>' + t + '</b><small>저장 없음</small></div>';
  return '<div class="ocol"><b>' + t + '</b><span>' + esc(sm.name) + '</span><small>' + esc(clsName(sm.cls, sm.tier)) + ', ' + sm.tier + '단</small><small>시나리오 ' + sm.cleared + ', 최고 ' + sm.top + '단, 합일 ' + sm.merged + '</small><small>플레이 ' + hm(sm.time) + '</small>' + (at ? '<small>' + ago(at) + '</small>' : '') + '</div>';
}
function ask(html, yes, cls, fn, alt) {
  var ov = U().overlay; if (!ov) return;
  var q = ov('<div class="result onl-ask"><h2>' + html[0] + '</h2>' + html[1] + '<button class="btn ' + (cls || 'gold') + ' wide" id="onlYes">' + yes + '</button>' + (alt ? '<button class="btn wide" id="onlAlt">' + alt[0] + '</button>' : '') + '<button class="btn wide" data-close>' + (alt ? '나중에' : '취소') + '</button></div>', 'modal center');
  var b = q.querySelector('#onlYes'), a = q.querySelector('#onlAlt'), done = false;
  b.addEventListener('click', function () { if (done) return; done = true; b.disabled = true; snd('ok'); q.close(); fn(); });
  if (a) a.addEventListener('click', function () { if (done) return; done = true; a.disabled = true; snd('ok'); q.close(); alt[1](); });
  return q;
}
// 새 판 저장 방호: 클라우드 문서의 v 나 그 안 저장 글의 v 가 지금 SAVE_V 보다 크면 받지도(덮지도) 않는다
function cloudNewer(d, raw) { return (d && +d.v > (+DS.SAVE_V || 0)) || !!(DS.Save && DS.Save.newer && DS.Save.newer(raw)); }
O.cloudNewer = cloudNewer; O.applyRaw = function (raw, at) { return apply(raw, at || 0, false); };      // 시험·다른 파일용 (받기 마지막 단계)
function download(fromTitle, login) {
  if (!canWrite() && !O.uid) return;
  cget().then(function (d) {
    if (!d || typeof d.data !== 'string') { toast('클라우드에 저장이 없습니다'); O.cloud = null; redraw(); return; }
    if (d.src === 'old' || (DS.Save.isOld && DS.Save.isOld(d.data))) { if (DS.openNewEra) DS.openNewEra(d.data, !!lsGet(KEY)); return; }      // ㉑ 옛 판 문서: 이어 하지 않고 「새 시대를 연다」 — 옛 문서는 읽기만 (지우지도 덮지도 않는다)
    if (cloudNewer(d, d.data)) { toast(DS.NEWER_MSG, 4200); return; }      // 묻는 창도 띄우지 않는다
    var cs = cloudSum(d), at = +d.at || 0, loc = null, lraw = lsGet(KEY);
    if (login && lraw && localRaw() === d.data) { setMeta({ cloudAt2: at }); O.conflict = null; redraw(); toast('클라우드 저장과 이 기기 저장이 같습니다'); return; }
    try { loc = G().save ? summary(G().save) : lraw ? summary(JSON.parse(lraw)) : null; } catch (e) { loc = null; }
    var newer = loc && (+meta().cloudAt2 || 0) && at < (+meta().cloudAt2 || 0) - 1000;
    var mj = meta(), just = login && loc && canWrite() && mj.mvJust && mj.mvIn && Date.now() - (+mj.mvIn.at || 0) < 7 * 864e5;      // r7 migrate: 방금 이사해 온 저장이면 「가져온 저장을 올리기」를 첫 단추로 (review A-5)
    if (login && mj.mvJust) setMeta({ mvJust: false });
    if (just) {
      ask(['방금 가져온 저장을 어떻게 할까요?', '<div class="ocmp">' + sumBox('클라우드', cs, at) + sumBox('이 기기 (방금 가져옴)', loc, 0) + '</div><p class="dim">이 계정의 클라우드에 예전 저장이 있습니다. 올리면 예전 것은 이 기기에 백업합니다.</p>'],
        '가져온 저장을 클라우드에 올리기', 'gold', function () { lsSet(KEY + '_cloudprev', d.data); upload(true); }, ['클라우드 저장 불러오기', function () { apply(d.data, at, fromTitle); }]);
      return;
    }
    var alt = login && loc && canWrite() ? ['이 기기 것으로 클라우드 덮어쓰기', function () { lsSet(KEY + '_cloudprev', d.data); upload(true); }] : null;      // 로그인 직후: 어느 쪽을 남길지 고른다 (덮어쓸 클라우드 저장도 이 기기에 떠 둔다)
    ask([d.src === 'old' ? '이전 버전 저장 가져오기' : login ? '어느 저장으로 할까요?' : '클라우드에서 불러오기', '<div class="ocmp">' + sumBox('클라우드', cs, at) + sumBox('이 기기', loc, 0) + '</div>' +
      (loc ? '<p class="warn">이 기기의 진행을 클라우드 저장으로 바꿉니다.' + (newer ? ' 이 기기 쪽이 더 새것일 수 있습니다.' : '') + '</p><p class="dim">지금 진행은 백업합니다.</p>' : '<p class="dim">클라우드 저장으로 이어 합니다.</p>')],
      login && loc ? '클라우드 저장 불러오기' : '불러오기', loc ? 'red' : 'gold', function () { apply(d.data, at, fromTitle); }, alt);
  }, function () { toast('클라우드에 연결하지 못했습니다. 잠시 뒤 다시 하세요'); });
}
function apply(raw, at, fromTitle) {
  if (cloudNewer(null, raw)) { toast(DS.NEWER_MSG, 4200); return false; }      // 이 기기 저장·백업 칸 모두 그대로
  var cur = lsGet(KEY); if (cur) lsSet(BAK, cur);
  var s = null; try { s = DS.Save.read(raw); } catch (e) { s = null; }
  if (!s) { toast('클라우드 저장을 읽지 못했습니다. 이 기기 저장은 그대로입니다', 4200); return false; }
  O.mute = true; var ok = DS.Save.store(s); O.mute = false;
  if (ok === false) { toast(DS.Save.why === 'newer' && DS.NEWER_MSG ? DS.NEWER_MSG : '이 기기에 저장하지 못했습니다. 저장 공간을 확인하세요', 4200); return false; }
  setMeta({ cloudAt2: at }); O.conflict = null; O.lastRaw = lsGet(KEY); O.dirty = false;
  var g = G();
  if (fromTitle || !g.running) {
    try { if (U().closeAll) U().closeAll(); } catch (e) {}
    g.save = s; if (DS.Audio && DS.Audio.set) DS.Audio.set({ sfx: s.opt.sfx, bgm: s.opt.bgm }); DS.startGame(); if (DS.showNews) DS.showNews();
    toast('클라우드 저장으로 이어 합니다');
  } else { g.save = null; location.reload(); }      // 하던 판은 멈추고(저장 덮어쓰기 방지) 새로 올린다
  return true;
}
function upAsk() {
  cloudCheck().then(function () {
    if (O.cloudErr === 'denied') { toast('이 권한으로는 올릴 수 없습니다'); return; }
    if (O.conflict) {
      var loc = summary(G().save);
      ask(['덮어쓸까요?', '<div class="ocmp">' + sumBox('클라우드', O.conflict.sum, O.conflict.at) + sumBox('이 기기', loc, 0) + '</div><p class="warn">다른 기기에서 올린 더 새 저장이 있습니다. 올리면 그 저장은 사라집니다.</p>'], '이 기기 것으로 덮어쓰기', 'red', function () { upload(true); });
    } else upload(true);
  });
}

// 타이틀: 이 기기에 저장이 없고 클라우드에 있으면 「클라우드에서 이어 하기」
function titleHook() { cloudBtn(); if (BE.titleHook) { try { BE.titleHook(O); } catch (e) {} } }
function cloudBtn() {
  try {
    var el = document.getElementById('s-title'), nb = document.getElementById('btnNew'), b = document.getElementById('btnCloud');
    var want = el && !el.hidden && nb && O.cloud && !lsGet(KEY);
    if (!want) { if (b) b.remove(); return; }
    var sm = O.cloud.sum, txt = '클라우드에서 이어 하기 <small>' + (sm ? esc(sm.name) + ', 시나리오 ' + sm.cleared + ', ' : '') + ago(O.cloud.at) + '</small>';
    if (!b) {
      b = document.createElement('button'); b.id = 'btnCloud'; b.className = 'btn gold wide';
      b.addEventListener('click', function () { try { if (DS.Audio && DS.Audio.unlock) DS.Audio.unlock(); } catch (e) {} snd('tap'); download(true); });
      nb.parentNode.insertBefore(b, nb); nb.classList.remove('gold');
    }
    b.innerHTML = txt;
  } catch (e) {}
}

// ── 대장간 소문 (확성기 · r10 social, 설계서 r10/online/SPEC.md §1) ──
// +4 이상 강화 성공 · +3 이상 물건이 +4 이상을 노리다 부서짐 · 7단 합일을 한 줄 띠로 알린다. 웹 판(BE.horn === true)에서만 — claude.ai 판은 듣기·올리기 모두 끈다.
// 쓰는 곳: horn/{uid} 한 사람 한 문서 덮어쓰기 { v, k 'up'|'brk'|'fuse'|'off', n, gid, name, at(서버 시각), day(한국 날짜 번호), c(그 날 몇 번째) } — 규칙이 본인·칸·서버 시각·3분·하루 5번(+4~6 은 앞 세 번)을 건다.
// 받기: 화면을 보는 동안 리스너 하나 (최근 6시간, 8건). 숨은 지 5분이면 끊는다. 남의 글은 hornRow 가 거른다(식별자만 받아 우리 표로 그린다).
// 띠: 전투·창이 없을 때만, 한 번에 하나 6초. 하루 8줄(그중 +4~6 은 3줄, 파랑은 직전 파랑 띠에서 10분), 한 사람 하루 2줄, 기다리는 줄 3개(넘치면 가장 낮은 것을 버림).
//   리스너를 붙일 때 받은 지난 소식은 가장 높은 한 건만 띠로. 띠로 못 낸 것은 현황 탭 「오늘의 소문」에 높은 순으로.
DS.HORN = DS.HORN || { min: 4, big: 7, gap: 180000, day: 5, low: 3, show: 8, showLow: 3, lowGap: 600000, queue: 3, per: 2, age: 21600000, ms: 6000, rest: 20000, drop: 300000 };
var HN = DS.HORN, HS = { unsub: null, st: 'idle', rows: {}, q: [], attachAt: 0, backUsed: false, backCand: null, band: null, bandT: null, nextAt: 0, hideT: null, pump: null, fold: false, sending: false };
var HIDE_KEY = KEY + '_hornhide', JACK_AGE = 600000;
function kstDay(ms) { return Math.floor((ms + 32400000) / 86400000); }
function hornOK() { return BE.horn === true && O.st === 'ready' && !!O.db; }
function sopt() { var s = G().save; return (s && s.opt) || {}; }
function hornInOn() { return BE.horn === true && sopt().hornIn !== false; }
function hornOutWant() { return pubOn(); }      // 4.0: 내 소식 알리기는 늘 켜짐 (듣기 끄기·숨기기는 남는다)
function hornOutOn() { return hornOK() && hornOutWant() && canWrite() && O.pubErr !== 'denied'; }
function hornHidden() { try { var a = JSON.parse(lsGet(HIDE_KEY) || '[]'); return Array.isArray(a) ? a.filter(okId) : []; } catch (e) { return []; } }
function hornHide(uid) { var a = hornHidden().filter(function (x) { return x !== uid; }); a.push(uid); lsSet(HIDE_KEY, JSON.stringify(a.slice(-50))); }
function beAt(d) { try { if (BE.at) return BE.at(d); } catch (e) {} return +d.at || 0; }
function famKeys() { return Object.keys(DS.FAMILY || {}); }
// 1.0.1: 합일 소식의 n = 묶음 이름이 된 가문의 병과 번호 (1~10: 그 병과 집의 이름, 11~20: 그 병과가 대장의 집 — 이름은 보낸 사람의 이름으로). 규칙(gid 빈칸, n 1~20)은 그대로
function hornCls() { return Object.keys(DS.CLASSES || {}).filter(function (k) { return !DS.CLASSES[k].master; }); }

// ── 올리기 ──
function hornSend(b) {
  if (!hornOutOn() || HS.sending) return;
  var now = Date.now(), day = kstDay(now), M = meta().horn || {}, low = b.k !== 'fuse' && b.n < HN.big;
  if (M.day !== day) M = { day: day, c: 0, at: +M.at || 0 };
  if (now - (+M.at || 0) < HN.gap || M.c >= HN.day || (low && M.c >= HN.low)) return;      // 기기에서 먼저 거른다 (규칙도 같은 것을 건다)
  var nm = clean(DS.playerName ? DS.playerName(G().save) : G().save.name, 8) || '맹주', uid = O.uid, ref;
  try { ref = O.db.doc('horn/' + uid); } catch (e) { return; }
  HS.sending = true;
  safeCall(function () { return ref.get(); }).then(function (snap) {
    var d = snap && snap.exists ? snap.data() : null, at = d ? beAt(d) : 0, c = d && +d.day === day ? (+d.c || 0) + 1 : 1;
    if (at && now - at < HN.gap) { setMeta({ horn: { day: day, c: d && +d.day === day ? +d.c || 0 : 0, at: at } }); return null; }
    if (c > HN.day || (low && c > HN.low)) { setMeta({ horn: { day: day, c: c - 1, at: at } }); return null; }
    var body = { v: 1, k: b.k, n: b.n, gid: b.gid || '', name: nm, at: BE.ts ? BE.ts() : now, day: day, c: c };
    return ref.set(body).then(function () { setMeta({ horn: { day: day, c: c, at: Date.now() } }); });
  }).then(function () { HS.sending = false; }, function () { HS.sending = false; });      // 실패하면 조용히 버린다 (다시 보내지 않는다)
}
function hornEnh(res) {
  if (!res || !hornOutOn()) return;
  if (res.ok && res.to && res.to.enh >= HN.min) hornSend({ k: 'up', n: res.to.enh, gid: res.to.id });
  else if (!res.ok && !res.kept && res.from && !res.from.pouch && res.from.enh + 1 >= HN.min) hornSend({ k: 'brk', n: res.from.enh + 1, gid: res.from.id });
}
function hornFuse(s) {
  var LF = DS.lastFuse, ids = LF && LF.ids; if (!ids || !hornOutOn()) return;
  var top = null; ids.forEach(function (id) { var c = s.chars[id]; if (c && LF.name && String(DS.flagHouse ? DS.flagHouse(s, c.cls) : '').replace(/^大 /, '').replace(/ 가문$/, '') === String(LF.name || '').replace(/^大 /, '') && !top) top = c; });
  top = top || s.chars[ids[0]]; var i = top ? hornCls().indexOf(top.cls) : -1; if (i < 0) return;
  hornSend({ k: 'fuse', n: i + 1 + (top.id === s.hero ? 10 : 0), gid: '' });
}
// 「꺼짐」: 빈도 칸(at·day·c)은 그대로 두고 내용만 비운다 (지우기는 규칙상 막혀 있다)
function hornOff() {
  if (BE.horn !== true || !canWrite()) return;
  try { safeCall(function () { return O.db.doc('horn/' + O.uid).update({ k: 'off', n: 0, gid: '', name: '' }); }).catch(function () {}); } catch (e) {}
}
// 강화·합일을 감싼다 (ui.js·lineage.js 는 고치지 않는다). 지금 하는 판의 저장일 때만.
var enhH = DS.enhance;
if (enhH) DS.enhance = function (save, ref, rnd) { var r = enhH.apply(this, arguments); try { if (r && save && save === G().save && !rnd) hornEnh(r); } catch (e) {} return r; };
var fuseH = DS.fuse;
if (fuseH) DS.fuse = function (s, ids) { var r = fuseH.apply(this, arguments); try { if (r && s && s === G().save) hornFuse(s); } catch (e) {} return r; };

// ── 받기 ──
function hornRow(id, d) {
  if (!okId(id) || !d || typeof d !== 'object') return null;
  var k = d.k; if (k !== 'up' && k !== 'brk' && k !== 'fuse') return null;
  var n = rng(d.n, 1, k === 'fuse' ? 20 : 30), at = beAt(d), nm = clean(d.name, 8), now = Date.now();
  if (n == null || !nm || !(at > now - HN.age && at < now + 864e5)) return null;
  var r = { id: id, k: k, n: n, at: at, name: nm, me: id === O.uid };
  if (k === 'fuse') { var fc = hornCls()[(n - 1) % 10]; if (!fc) return null; r.cls = fc; r.lord = n > 10; return r; }
  if (typeof d.gid !== 'string' || d.gid.length > 64 || n < HN.min || n > 30) return null;
  var g = null; try { g = DS.gear(d.gid); } catch (e) { g = null; }
  if (!g || g.id !== d.gid || !(g.slot === 'w' || g.slot === 'a')) return null;
  if (n > DS.enhMax(g)) return null;
  if ((k === 'up' && g.enh !== n) || (k === 'brk' && g.enh !== n - 1)) return null;      // 식별자 끝의 +단계와 n 이 맞아야 한다
  var pl = (O.players || []).filter(function (x) { return x.id === id; })[0];
  if (pl && n > 2 * pl.top + 4) return null;      // 2.1.0: 장비에 단이 없다 — 그 사람의 최고 단에 견주어 터무니없이 높은 강화는 믿지 않는다
  r.gid = d.gid; r.g = g;
  return r;
}
// 세대 잭팟은 강화 횟수와 별개다. 공개 현황의 시각만 구독하고, 받은 문서는 보상이나 저장 판정에 쓰지 않는다.
function jackRow(id, d) {
  var x = d && d.x, now = Date.now();
  if (!x || !rng(x.jt, now - JACK_AGE, now + 30000) || !rng(x.jg, 2, 99999) ||
      !rng(d.at, x.jt, now + 60000) || typeof d.name !== 'string' || !row(id, d)) return null;
  var name = clean(d.name, 8);
  if (!name || (DS.nameOK && !DS.nameOK(name))) return null;
  return { id: id, k: 'jack', n: x.jg, at: x.jt, name: name, me: id === O.uid };
}
function hornRank(r) { return r.k === 'jack' ? 210 : r.k === 'fuse' ? 65 : r.n * 10 + (r.k === 'up' ? 2 : 1); }      // +10 > … > +7 > 합일 > +6 > +5 > +4, 같은 단계면 성공이 부서짐보다
function hornCmp(a, b) { return hornRank(b) - hornRank(a) || b.at - a.at; }
function hornLow(r) { return r.k !== 'jack' && r.k !== 'fuse' && r.n < HN.big; }
function hornKey(r) { return r.id + '@' + r.at; }
function hornQ(r) {
  HS.q.push(r); HS.q.sort(hornCmp);
  while (HS.q.length > HN.queue) { var x = HS.q.pop(); if (x === HS.backCand) HS.backCand = null; }
}
function hornTake(list) {
  var hid = hornHidden(), now = Date.now();
  list.forEach(function (r) {
    var key = hornKey(r); if (HS.rows[key]) return;
    HS.rows[key] = r;
    if (r.me || hid.indexOf(r.id) >= 0) return;
    if (r.k === 'jack' && (showState().jacks || []).indexOf(key) >= 0) return;
    if (r.at < HS.attachAt - 30000) {      // 붙이기 전에 있던 지난 소식: 가장 높은 한 건만 띠로
      if (HS.backUsed) return;
      if (HS.backCand && hornCmp(HS.backCand, r) <= 0) return;
      if (HS.backCand) HS.q = HS.q.filter(function (x) { return x !== HS.backCand; });
      HS.backCand = r; hornQ(r); return;
    }
    hornQ(r);
  });
  var keys = Object.keys(HS.rows); if (keys.length > 60) keys.sort(function (a, b) { return HS.rows[a].at - HS.rows[b].at; }).slice(0, keys.length - 60).forEach(function (k) { delete HS.rows[k]; });
  hornPump(); redraw();
}
function hornWatch() {
  if (!hornOK() || !hornInOn() || HS.unsub || document.hidden) return;
  HS.attachAt = Date.now(); HS.backUsed = false; HS.backCand = null; HS.st = 'loading';
  try {
    HS.unsub = O.db.collection('horn').where('at', '>', new Date(Date.now() - HN.age)).orderBy('at', 'desc').limit(8).onSnapshot(function (snap) {
      var list = [];
      (snap.docs || []).forEach(function (d) { try { var r = d.exists === false ? null : hornRow(d.id, d.data()); if (r) list.push(r); } catch (e) {} });
      HS.st = 'ok'; hornTake(list);
    }, function () { HS.st = 'err'; HS.unsub = null; redraw(); });
  } catch (e) { HS.st = 'err'; HS.unsub = null; }
  if (!HS.jackOff) try {
    HS.jackOff = O.db.collection('players').where('x.jt', '>', Date.now() - JACK_AGE).orderBy('x.jt', 'desc').limit(8).onSnapshot(function (snap) {
      var list = [];
      (snap.docs || []).forEach(function (d) {
        try { var r = d.exists === false ? null : jackRow(d.id, d.data()); if (r && !HS.rows[hornKey(r)]) list.push(r); } catch (e) {}
      });
      if (list.length && hornInOn()) hornTake(list);
    }, function () { HS.jackOff = null; });
  } catch (e) { HS.jackOff = null; }
  if (!HS.pump) HS.pump = setInterval(hornPump, 1500);
}
function hornStop() {
  if (HS.jackOff) { try { HS.jackOff(); } catch (e) {} HS.jackOff = null; }
  if (HS.unsub) { try { HS.unsub(); } catch (e) {} HS.unsub = null; }
  if (HS.pump) { clearInterval(HS.pump); HS.pump = null; }
  HS.q = []; HS.backCand = null; HS.st = 'idle';
}
document.addEventListener('visibilitychange', function () {
  if (document.hidden) { if (!HS.hideT && (HS.unsub || HS.jackOff)) HS.hideT = setTimeout(function () { HS.hideT = null; hornStop(); }, HN.drop); }
  else { if (HS.hideT) { clearTimeout(HS.hideT); HS.hideT = null; } hornWatch(); }
});

// ── 띠 내기 ──
function gameFree() {
  var g = G(), sg = document.getElementById('s-game');
  if (!sg || sg.hidden || !g.save || g.scn || (g.sim && g.sim.combat) || g.ending) return false;
  return !document.querySelector('#app .ov');      // 강화 창·이야기 창·메뉴가 열려 있으면 미룬다
}
function showState() {
  var day = kstDay(Date.now()), D = meta().hornShow;
  if (!D || D.day !== day) D = { day: day, n: 0, low: 0, lowAt: +(D && D.lowAt) || 0, per: {} };
  if (!D.per || typeof D.per !== 'object') D.per = {};
  return D;
}
function hornPump() {
  if (HS.band || !HS.q.length || Date.now() < HS.nextAt || document.hidden || !gameFree()) return;
  var D = showState(), now = Date.now(), hid = hornHidden(), pick = null;
  HS.q = HS.q.filter(function (r) {
    if (pick) return true;
    if (r.me || r.id === O.uid || r.at < now - HN.age || hid.indexOf(r.id) >= 0 || D.n >= HN.show || (D.per[r.id] || 0) >= HN.per || (hornLow(r) && D.low >= HN.showLow)) { if (r === HS.backCand) { HS.backCand = null; HS.backUsed = true; } return false; }      // 오늘 몫이 끝났다 → 목록에만
    if (hornLow(r) && now - (+D.lowAt || 0) < HN.lowGap) return true;      // 파랑은 10분 간격 — 기다린다
    pick = r; return false;
  });
  if (!pick) return;
  if (pick === HS.backCand) { HS.backCand = null; HS.backUsed = true; }
  D.n++; D.per[pick.id] = (D.per[pick.id] || 0) + 1; if (hornLow(pick)) { D.low++; D.lowAt = now; }
  if (pick.k === 'jack') D.jacks = (D.jacks || []).concat(hornKey(pick)).slice(-HN.show);
  setMeta({ hornShow: D });
  hornBand(pick);
}
function gearPlain(g) { return String(g.short || g.name || '').replace(' +' + g.enh, ''); }
function hornHtml(r, band) {
  var who = '「' + esc(r.name) + '」';
  if (r.k === 'jack') return '<b class="hpre">경사!</b> ' + who + ' ' + r.n + '대 잭팟 · <strong>' + (r.n * 20).toLocaleString('ko-KR') + '만 골드</strong>';
  if (r.k === 'fuse') { var un = (r.lord ? r.name + '의' : (DS.CLASSES[r.cls] || {}).name || '') + ' 대가문'; return '<b class="hpre">소문, </b> ' + who + '<i class="hj">' + josaOf(r.name, '이가') + '</i> 세 가문을 묶어 8단에 올렸다. 합체 성공. <span class="hfu">' + esc(un) + '</span>'; }
  var t = DS.enhTier(r.n), en = DS.enhClass ? DS.enhClass(r.n) : 'en en' + t, nm = gearPlain(r.g);      // r12: 그래픽 2차 강화 색
  if (r.k === 'up') return '<b class="hpre">소문, </b> ' + who + '<i class="hj">' + josaOf(r.name, '이가') + '</i> 〈<span class="' + en + '">' + esc(nm) + '</span>〉' + josaOf(nm, '을를') + ' <b class="' + en + ' hn">+' + r.n + '</b>' + (r.n % 10 === 3 || r.n % 10 === 6 || r.n % 10 === 0 ? '으로' : '로') + ' 벼려 냈다';
  return '<b class="hpre">소문, </b> ' + who + '의 <span class="' + en + '">+' + (r.n - 1) + ' ' + esc(nm) + '</span>' + josaOf(nm, '이가') + ' 망치 아래 <span class="hbrk">산산조각</span> 났다. 조의를 표한다';
}
function josaOf(w, pair) { var c = String(w).charCodeAt(String(w).length - 1), has = c >= 0xac00 && c <= 0xd7a3 && (c - 0xac00) % 28 > 0; return has ? pair[0] : pair[1]; }
function hornStyle(r) {
  if (r.k === 'jack') return 'jack';
  if (r.k === 'fuse') return 'f';
  var step = DS.enhStep && DS.enhStep(r.n);
  return DS.enhTier(r.n) + (step ? ' x' + step : '');
}
function hornBand(r) {
  var sg = document.getElementById('s-game'); if (!sg) return;
  var el = document.getElementById('hornBand');
  if (!el) {
    el = document.createElement('div'); el.id = 'hornBand'; el.setAttribute('role', 'status');
    el.addEventListener('click', function () { if (HS.band) hornBandOff(); });      // 누르면 그 자리에서 사라진다
    longPress(el, function () { var b = HS.band; if (b) { hornBandOff(); hornAskHide(b.r); } });
    sg.appendChild(el);
  }
  var top = document.querySelector('#top .tbar'), y = top ? top.getBoundingClientRect().bottom - sg.getBoundingClientRect().top + 4 : 54;
  el.style.top = Math.max(0, Math.round(y)) + 'px';
  el.className = 'hband t' + hornStyle(r) + (r.k === 'up' && r.n >= 10 ? ' flash' : '');
  el.innerHTML = '<span>' + hornHtml(r, true) + '</span>';
  HS.band = { r: r };
  void el.offsetWidth; el.classList.add('on');
  HS.bandT = setTimeout(hornBandOff, HN.ms);
}
function hornBandOff() {
  var el = document.getElementById('hornBand'); if (HS.bandT) { clearTimeout(HS.bandT); HS.bandT = null; }
  if (el) el.classList.remove('on');
  HS.band = null; HS.nextAt = Date.now() + HN.rest;
}
function longPress(el, fn) {
  var t = null, x0 = 0, y0 = 0;
  el.addEventListener('pointerdown', function (e) { x0 = e.clientX; y0 = e.clientY; t = setTimeout(function () { t = null; fn(e); }, 600); });
  el.addEventListener('pointermove', function (e) { if (t && Math.abs(e.clientX - x0) + Math.abs(e.clientY - y0) > 12) { clearTimeout(t); t = null; } });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (k) { el.addEventListener(k, function () { if (t) { clearTimeout(t); t = null; } }); });
  el.addEventListener('contextmenu', function (e) { e.preventDefault(); });
}
function hornAskHide(r) {
  if (!r || r.me) return;
  ask(['이 사람 소문 숨기기', '<p>「' + esc(r.name) + '」의 소문을 이 기기에서 더 보지 않는다.</p><p class="dim">설정 「온라인」에서 다시 켠다.</p>'], '숨긴다', 'red', function () {
    hornHide(r.id); HS.q = HS.q.filter(function (x) { return x.id !== r.id; }); hornBandOff(); toast('그 사람 소문을 숨겼다'); redraw();
  });
}
// 현황 탭 「오늘의 소문」: 받은 것 가운데 오늘(한국 날짜) 것, 높은 순 8줄
function hornToday() {
  var day = kstDay(Date.now()), hid = hornHidden(), a = [];
  for (var k in HS.rows) { var r = HS.rows[k]; if (kstDay(r.at) === day && hid.indexOf(r.id) < 0) a.push(r); }
  return a.sort(hornCmp).slice(0, HN.show);
}
function hornTab() {
  if (BE.horn !== true) return '';
  var list = hornToday(), on = hornInOn();
  var html = '<button class="pfold hfold' + (HS.fold ? ' on' : '') + '" data-onl="hornFold" aria-expanded="' + HS.fold + '"><b>오늘의 소문</b><small>' + (!on ? '대장간 소문 듣기가 꺼져 있다' : list.length ? '오늘 들려온 ' + list.length + '건' : '아직 들려온 소문이 없다. 대장간이 조용하다') + '</small><i aria-hidden="true">' + (HS.fold ? '▾' : '▸') + '</i></button>';
  if (!HS.fold) return html;
  if (!on) return html + '<p class="hint">설정 「온라인」의 「대장간 소문 듣기」를 켜면 들린다.</p>';
  if (!list.length) return html + '<p class="hint">' + (HS.st === 'err' ? '소문을 불러오지 못했다.' : '지난 6시간 동안 들려온 소문이 없다.') + '</p>';
  html += '<div class="hlist">' + list.map(function (r) { return '<div class="hrow t' + hornStyle(r) + '" data-hid="' + esc(r.id) + '" data-hat="' + r.at + '"><span>' + hornHtml(r) + (r.me ? ' <i class="own">나</i>' : '') + '</span><small>' + ago(r.at) + '</small></div>'; }).join('') + '</div>';
  return html + '<p class="hint">소문은 반만 믿어라. 길게 누르면 그 사람 소문을 숨긴다.</p>';
}
function hornOpt() {
  if (BE.horn !== true) return '';
  var inOn = hornInOn(), canOut = pubOn() && canWrite(), outOn = canOut && hornOutWant(), nh = hornHidden().length;
  return '<div class="row"><div class="tx"><b>대장간 소문 듣기</b><small>강화와 합일 소식, 새 세대의 룰렛 잭팟을 화면 위에 알려요. 하루 8줄까지, 전투 중에는 미룹니다.' + (nh ? ' 숨긴 사람 ' + nh + '명.' : '') + '</small></div>' +
      '<div class="btns">' + (nh ? '<button class="btn small" data-onl="hornUnhide">숨김 풀기</button>' : '') + '<button class="btn small' + (inOn ? ' gold' : '') + '" data-onl="hornIn"' + (G().save ? '' : ' disabled') + '>' + (inOn ? '켬' : '끔') + '</button></div></div>' +
    '';
}
function hornNews() {}      // 4.0: 소문 올리기가 늘 켜짐이라 따로 알리지 않는다 (공개 알림 한 줄이 함께 말한다)
O.horn = { send: hornSend, row: hornRow, rank: hornRank, take: hornTake, pump: hornPump, watch: hornWatch, stop: hornStop, today: hornToday, S: HS, kstDay: kstDay };      // 시험용


// 손잡이: 메뉴 창의 클릭은 ui.js 가 받고, 우리 것(data-onl*)만 여기서
document.addEventListener('click', function (e) {
  var t = e.target && e.target.closest ? e.target.closest('[data-onl],[data-onl-sort]') : null; if (!t || t.disabled) return;
  try {
    if (t.dataset.onlSort) { O.sort = ['recent', 'prog'].indexOf(t.dataset.onlSort) >= 0 ? t.dataset.onlSort : 'fame'; snd('tap'); redraw(); return; }
    var k = t.dataset.onl;
    if (k === 'hornFold') { snd('tap'); HS.fold = !HS.fold; redraw(); return; }
    if (k === 'hornIn') { snd('tap'); var so = G().save && G().save.opt; if (!so) return; so.hornIn = so.hornIn === false; try { if (U().persist) U().persist(); } catch (x) {} if (so.hornIn) hornWatch(); else hornStop(); redraw(); return; }
    if (k === 'hornUnhide') { snd('tap'); lsSet(HIDE_KEY, '[]'); toast('숨긴 소문을 다시 보인다'); redraw(); return; }
    if (k === 'up') { snd('tap'); upAsk(); return; }
    if (k === 'down') { snd('tap'); download(false); return; }
    if (k === 'auto') { snd('tap'); var on = !autoOn(); setMeta({ cloudAuto: on }); if (on) { O.dirty = true; upKick(true); } else if (O.upT) { clearTimeout(O.upT); O.upT = null; } redraw(); return; }
  } catch (x) {}
});
document.addEventListener('DOMContentLoaded', function () { setTimeout(titleHook, 60); });
(function () {      // r10: 「오늘의 소문」 줄을 길게 누르면 그 사람 소문 숨기기
  var t = null, x0 = 0, y0 = 0;
  document.addEventListener('pointerdown', function (e) {
    var row = e.target && e.target.closest ? e.target.closest('.hrow[data-hid]') : null; if (!row) return;
    x0 = e.clientX; y0 = e.clientY;
    t = setTimeout(function () { t = null; var r = HS.rows[row.dataset.hid + '@' + row.dataset.hat]; if (r) hornAskHide(r); }, 600);
  });
  document.addEventListener('pointermove', function (e) { if (t && Math.abs(e.clientX - x0) + Math.abs(e.clientY - y0) > 12) { clearTimeout(t); t = null; } });
  ['pointerup', 'pointercancel'].forEach(function (k) { document.addEventListener(k, function () { if (t) { clearTimeout(t); t = null; } }); });
})();

// 모양 (쓰는 곳이 이 파일뿐이라 여기에 둔다 — 기존 규칙은 건드리지 않는다)
try {
  var css = document.createElement('style'); css.id = 'onlCss';
  css.textContent = '#app .mtabs{grid-template-columns:repeat(6,minmax(0,1fr))}' +
    '.onl-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:10px 0 4px}' +
    '.onl-live{font-size:var(--fs-m);font-family:var(--f-11);color:var(--mute)}.onl-dot{display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--leaf);margin-right:5px;vertical-align:1px;box-shadow:0 0 0 2px rgba(127,207,106,.18)}' +
    '.orow .otm{white-space:nowrap}.row.orow{grid-template-columns:40px minmax(0,1fr) auto;min-height:62px;padding:8px 0}.orow .ofig{width:40px;display:grid;place-items:center}.orow .ofig canvas{max-width:40px;height:auto!important}' +
    '.orow.me{background:linear-gradient(90deg,rgba(240,182,74,.10),transparent)}.orow .ork{font-style:normal;color:var(--ember);margin-right:6px;font-size:var(--fs-m);font-family:var(--f-11)}' +
    '.orow .ost b{font-size:var(--fs-m);font-family:var(--f-11);color:var(--bone)}.orow .oago{font-size:var(--fs-m);font-family:var(--f-11);color:var(--dim);white-space:nowrap;align-self:start;padding-top:2px}' +
    '.onl-on{font-style:normal;font-weight:400;font-size:var(--fs-m);font-family:var(--f-11);color:var(--leaf);white-space:nowrap;margin-left:4px}' +
    '.result.onl-ask .ocmp{display:grid;grid-template-columns:1fr 1fr;gap:8px;width:100%;text-align:left}.result.onl-ask .ocol{display:grid;gap:2px;padding:10px;border:1px solid var(--line);border-radius:6px;background:var(--ink2);min-width:0}' +
    '.result.onl-ask .ocol b{color:var(--ember);font-size:var(--fs-m);font-family:var(--f-11)}.result.onl-ask .ocol span{font-weight:700;overflow-wrap:anywhere}.result.onl-ask .ocol small{font-size:var(--fs-m);font-family:var(--f-11);color:var(--mute)}.result.onl-ask .warn{color:var(--blood)}.result.onl-ask p{text-align:left;width:100%}' +
    '.onl .btn[disabled]{opacity:.45;filter:grayscale(.6)}' +
    // r10: 대장간 소문 띠 (HUD 바로 아래 한 줄, 28px, 반투명 먹색 · 강화 색 그대로)
    '#hornBand{position:absolute;left:var(--gut-l,16px);right:var(--gut-r,16px);z-index:6;min-height:28px;display:flex;align-items:center;padding:4px 10px 4px 12px;background:#15131f;border:1px solid rgba(255,255,255,.08);border-left:3px solid var(--dim);border-radius:4px;box-shadow:0 2px 8px rgba(0,0,0,.45);color:var(--bone);font-size:var(--fs-m);font-family:var(--f-11);line-height:18px;pointer-events:auto;opacity:0;transform:translateY(-8px);transition:opacity .3s,transform .3s;visibility:hidden;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}' +
    '#hornBand.on{opacity:1;transform:none;visibility:visible}#hornBand>span{overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}' +
    '#hornBand.t2,.hrow.t2{border-left-color:#5fc4ff}#hornBand.t3,.hrow.t3{border-left-color:#c58cff}#hornBand.t4,.hrow.t4{border-left-color:#ffd75e}#hornBand.tf,.hrow.tf{border-left-color:var(--ember)}#hornBand.t1,.hrow.t1{border-left-color:#dff0ff}' +
    '#hornBand.flash.on{animation:hornFlash .6s ease-out 1}@keyframes hornFlash{0%{box-shadow:0 0 0 0 rgba(255,215,94,.0);background:rgba(90,72,20,.92)}40%{box-shadow:0 0 14px 2px rgba(255,215,94,.55)}100%{box-shadow:0 2px 8px rgba(0,0,0,.45);background:#15131f}}' +
    '.hpre{color:var(--mute);font-weight:400;margin-right:2px}.hj{font-style:normal}.hbrk{color:var(--mute)}.hfu{color:var(--ember)}.hn{font-weight:700}' +
    '.hfold{margin-top:6px}.hlist{display:grid;gap:4px;padding:4px 0}.hrow{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;align-items:start;padding:6px 8px 6px 10px;border-left:3px solid var(--dim);border-radius:4px;background:rgba(19,17,31,.5);font-size:var(--fs-m);font-family:var(--f-11);-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}' +
    '.hrow small{color:var(--dim);white-space:nowrap}' +
    '@media (prefers-reduced-motion: reduce){#hornBand{transition:none}#hornBand.flash.on{animation:none}}';
  (document.head || document.documentElement).appendChild(css);
} catch (e) {}

hookStore();
try { init(); } catch (e) { O.st = 'off'; }
})();






var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var B = { lord: 1, out: 2, aw: 4, wi: 8, f: 16 }, MAX = 10;
function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
DS.playerName = function (s) {
  if (!s) return ''; var n = '';
  try { n = DS.founderOf ? DS.founderOf(s) : ''; } catch (x) { n = ''; }
  if (!n && typeof s.ally === 'string') n = s.ally.trim();
  return Array.from(n || String(s.name || '').trim()).slice(0, 8).join('');
};
function gearTxt(id) { var g = id && DS.gear ? DS.gear(id) : null; if (!g) return ''; var m = /^([A-Za-z0-9_]+\.[A-Za-z0-9]+)/.exec(String(id)); return m ? m[1] + (g.enh ? '+' + g.enh : '') : ''; }

DS.squadPack = function (s, full) {
  if (!s || !s.chars) return '';
  var L = (DS.charList ? DS.charList(s) : []).filter(function (c) { return c && !c.vac; }), party = s.party || [];
  L.sort(function (a, b) { return (b.id === s.hero ? 1 : 0) - (a.id === s.hero ? 1 : 0) || (party.indexOf(b.id) >= 0 ? 1 : 0) - (party.indexOf(a.id) >= 0 ? 1 : 0); });
  return L.map(function (c) {
    var lord = c.id === s.hero, p = lord ? c.ps : DS.bearer ? DS.bearer(s, c) : null; if (!lord && !p) return '';
    var out = lord || party.indexOf(c.id) >= 0, wi = p && own(DS.WI, p.wi) ? p.wi : '', sx = p && (p.x === 'f' || p.sx === 'f');
    var nm = wi || String(lord ? DS.charName(c, s) : p.n || '').replace(/[,;|]/g, '').slice(0, 10), g = out || full;
    return [c.cls, c.L | 0, nm, (lord ? B.lord : 0) | (out ? B.out : 0) | (p && p.wa ? B.aw : 0) | (wi ? B.wi : 0) | (sx ? B.f : 0), g ? gearTxt(c.w) : '', g ? gearTxt(c.a) : ''].join(',').replace(/,+$/, '');
  }).filter(Boolean).slice(0, MAX).concat(['@,' + Math.max(1, (s.eg && s.eg.gen) | 0) + ',' + Math.max(0, Math.round((s.lg && +s.lg.pts) || 0))]).join(';');      // 7.0.0: 맨 끝에 가문의 명성 (몇 대째 · 위업 점수). 옛 판은 모르는 칸이라 건너뛴다
};

DS.squadHouse = function (t) { var m = typeof t === 'string' && t.length <= 900 && /(?:^|;)@,(\d{1,3}),(\d{1,7})$/.exec(t); if (!m || !DS.lgRank || !DS.LG) return null; var p = +m[2]; return { g: Math.max(1, +m[1]), n: DS.LG.ranks[DS.lgRank(p)].n + (DS.lgStars(p) ? ' ' + DS.lgStars(p) + '별' : ''), r: DS.lgRank(p) }; };
function cleanName(v) { v = String(v || '').trim(); return v.length <= 10 && /^[가-힣A-Za-z0-9 .]+$/.test(v) && !(DS.NAME_BAN || []).some(function (w) { return v.toLowerCase().replace(/ /g, '').indexOf(String(w).toLowerCase()) >= 0; }) ? v : ''; }
function gearOK(t) { if (!t || !/^[A-Za-z0-9_]+\.[A-Za-z0-9]+(\+\d{1,2})?$/.test(t)) return null; var g = null; try { g = DS.gear(t); } catch (x) { g = null; } return g && g.name ? g : null; }
DS.squadRead = function (t) {
  if (typeof t !== 'string' || !t || t.length > 900) return null;
  var out = [], seen = {}, lord = 0;
  t.split(';').filter(function (r) { return r.charAt(0) !== '@'; }).slice(0, MAX).forEach(function (r) {
    var a = r.split(','), C = own(DS.CLASSES, a[0]) ? DS.CLASSES[a[0]] : null, L = +a[1], f = +a[3]; if (!C || seen[a[0]] || !(L >= 1 && L <= 200 && L === Math.floor(L)) || !(f >= 0 && f < 32 && f === Math.floor(f))) return;
    var wi = f & B.wi && own(DS.WI, a[2]) ? DS.WI[a[2]] : null; if (f & B.lord) { if (lord) return; lord = 1; } seen[a[0]] = 1;
    out.push({ cls: a[0], L: L, tier: DS.tierOfL(L), lv: DS.lvOfL(L), wi: wi ? wi.id : '', n: wi ? (f & B.aw && wi.at ? wi.n : wi.n) : cleanName(a[2]) || C.name, lord: !!(f & B.lord), out: !!(f & B.out), aw: !!(wi && f & B.aw), sx: wi ? wi.look && wi.look.sx || 'm' : f & B.f ? 'f' : 'm', w: gearOK(a[4]), a: gearOK(a[5]) });
  });
  return out.length && lord === 1 ? out : null;
};

(DS.onlineXP = DS.onlineXP || []).push(function (s) { if (!s || (DS.watchAllow && !DS.watchAllow(s))) return null; var q = DS.squadPack(s, 0); return q && q.length <= 356 ? { sq: q } : null; });

if (typeof document === 'undefined' || !DS.ui) return;
var U = DS.ui, esc = U.esc;
function face(p, px) { var nm = DS.dressName(DS.lookName(p.cls, p.tier), { x: p.sx === 'f' ? 'f' : 'm' }); if (p.wi && DS.wiDressAdd) nm = DS.wiDressAdd(nm, p.wi, p.aw); return U.sprTag(nm, '', px); }
function gears(p) {
  return '<span class="sqg">' + [['w', '무기'], ['a', '방어구']].map(function (k) { var g = p[k[0]], gr = g ? Math.max(1, Math.min(5, +g.grade || 1)) : 0; return g ? '<i class="lr' + gr + '" title="' + esc(g.name + (g.enh ? ' +' + g.enh : '')) + '">' + (DS.iconHtml ? DS.iconHtml('gear', g.id, { size: p.lord ? 22 : 18 }) : '') + (g.enh ? '<b class="num">+' + g.enh + '</b>' : '') + '</i>' : ''; }).join('') + '</span>';
}
function cell(p) {
  return '<div class="sqc' + (p.lord ? ' lord' : '') + (p.out ? ' out' : '') + '" style="--fc:' + (DS.FLAG[p.cls] || '#c9a96a') + '" aria-label="' + esc(DS.CLASSES[p.cls].name + ' ' + p.n + ', ' + p.tier + '단 레벨 ' + p.lv + (p.out ? ', 출전' : '')) + '">' +
    '<small class="sqk">' + esc(DS.CLASSES[p.cls].name) + (p.lord ? ' <i>맹주</i>' : p.out ? ' <i>출전</i>' : '') + '</small><span class="sqf">' + face(p, p.lord ? 3 : 2) + '</span>' + gears(p) +
    '<span class="sqt"><b>' + esc(p.n) + (p.aw ? ' <em>각성</em>' : '') + '</b><small class="num">' + p.tier + '단 Lv' + p.lv + '</small></span></div>';
}

DS.squadHtml = function (L) {
  if (!L) return ''; var ord = Object.keys(DS.CLASSES).filter(function (k) { return !DS.CLASSES[k].master; }), by = {}, lord = null;
  L.forEach(function (p) { if (p.lord) lord = p; else by[p.cls] = p; });
  return '<div class="sqv">' + (lord ? cell(lord) : '') + '<div class="sq9">' + ord.filter(function (k) { return !lord || k !== lord.cls; }).map(function (k) { return by[k] ? cell(by[k]) : '<div class="sqc none"><small class="sqk">' + esc(DS.CLASSES[k].name) + '</small><span>아직 없음</span></div>'; }).join('') + '</div></div>';
};

DS.squadFace = function (t) { var L = DS.squadRead(t), l = L && L.filter(function (p) { return p.lord; })[0]; return l ? face(l, 2) : ''; };

DS.squadOpen = function (name, sq, when, why) {
  var L = typeof sq === 'string' ? DS.squadRead(sq) : sq; if (!L) { U.toast('아직 올라온 부대가 없어요. 그 친구가 새 판으로 한 번 접속하면 보여요.', 3600); return null; }
  var n = L.filter(function (p) { return p.out; }).length;
  var o = U.overlay('<header class="sh"><h3>' + esc(name) + '의 부대</h3><span>출전 ' + n + '명</span></header><div class="sb">' + (why ? '<p class="hint sm sqwhy">' + esc(why) + '</p>' : '') + DS.squadHtml(L) + (when ? '<p class="hint sm">' + esc(when) + '</p>' : '') + '</div><div class="sfoot"><button class="btn wide" data-close>닫기</button></div>', 'sqov');
  U.hydrate(o); return o;
};
var css = document.createElement('style'); css.id = 'sqCss';
css.textContent = '.sqv{display:grid;gap:6px}.sq9{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}' +
  '.sqc{position:relative;min-width:0;display:grid;justify-items:center;align-content:start;gap:2px;padding:6px 4px 7px;border-radius:10px;border:1px solid rgba(255,255,255,.1);background:linear-gradient(180deg,rgba(255,255,255,.05),rgba(0,0,0,.18));color:var(--bone)}' +
  '.sqc.out{border-color:color-mix(in srgb,var(--fc) 70%,#fff 10%);background:linear-gradient(180deg,color-mix(in srgb,var(--fc) 26%,transparent),rgba(0,0,0,.2))}' +
  '.sqk{font:600 11px/14px var(--f-ui);color:#b9b4c8;white-space:nowrap}.sqk i{font-style:normal;color:#ffd98a}.sqf{height:44px;display:grid;place-items:center}.sqf canvas,.sqf img{max-height:44px;width:auto!important}' +
  '.sqt{display:grid;justify-items:center;max-width:100%;min-width:0}.sqt b{max-width:100%;font:700 13px/16px var(--f-ui);text-align:center;word-break:keep-all;overflow-wrap:anywhere}.sqt em{font-style:normal;font-size:11px;color:#ffd98a}.sqt small{font-size:12px;line-height:15px;color:#cfc8dc}' +
  '.sqg{position:absolute;right:4px;top:21px;display:grid;gap:2px}.sqg i{position:relative;display:grid;place-items:center;width:22px;height:20px;border-radius:5px;background:rgba(0,0,0,.35);font-style:normal}.sqg b{position:absolute;right:-1px;bottom:-3px;font-size:10px;line-height:11px;color:#ffe9a8;text-shadow:0 0 2px #000,0 1px 1px #000}' +
  '.sqc.none{align-content:center;opacity:.55;min-height:64px}.sqc.none span{font-size:12px;color:#9c97ab}' +
  '.sqc.lord{grid-template-columns:auto auto minmax(0,1fr);justify-items:start;align-items:center;column-gap:10px;padding:7px 12px}.sqc.lord .sqk{grid-column:3;grid-row:1;font-size:12px}.sqc.lord .sqf{grid-column:1;grid-row:1/3;height:56px}.sqc.lord .sqf canvas,.sqc.lord .sqf img{max-height:56px}.sqc.lord .sqg{position:static;grid-column:2;grid-row:1/3}.sqc.lord .sqt{grid-column:3;grid-row:2;justify-items:start}.sqc.lord .sqt b{font-size:16px;line-height:20px;text-align:left}' +
  '.sqwhy{margin:0 0 8px}.orow .wtbtn{display:flex;gap:6px;justify-content:flex-end}.orow .oend{display:grid;justify-items:end;gap:4px;align-self:center}.orow .oend .oago{padding:0}.orow .oend .btn{min-width:56px;min-height:44px;padding:0 10px}' +
  '.wt-sq{grid-column:1/-1;max-height:min(calc(var(--vh,1vh)*46),372px);overflow-y:auto;overscroll-behavior:contain;padding:8px;border-radius:12px;background:rgba(12,10,22,.9);box-shadow:inset 0 0 0 1px rgba(255,255,255,.12)}.wt-sq[hidden]{display:none}.wt-sq .sqc{padding:3px 3px 4px;gap:0}.wt-sq .sqf{height:36px}.wt-sq .sqf canvas,.wt-sq .sqf img{max-height:36px}.wt-sq .sqc.none{min-height:48px}.wt-sq .sqc.lord{padding:4px 12px;column-gap:10px}.wt-sq .sqc.lord .sqf{height:46px}.wt-sq .sqc.lord .sqf canvas,.wt-sq .sqc.lord .sqf img{max-height:46px}.wt-sq .sqv,.wt-sq .sq9{gap:4px}.wt-sq .hint{margin:0;padding:10px;text-align:center}' +
  '#app .wt-bot.sq3{grid-template-columns:repeat(3,minmax(0,1fr))}@media (orientation:landscape) and (max-height:560px){.wt-bot.sq3{width:min(400px,52%)!important}.wt-sq{max-height:calc(var(--vh,1vh)*62)}}';
(document.head || document.documentElement).appendChild(css);
})();

// 따끄쎄이버 「지금 접속한 사람 · 구경하기」: 누가 들어와 있는지 보이고, 그 사람이 지금 노는 모습을 가까운 실시간으로 본다.
//   · 화면을 보내지 않는다. 노는 쪽이 1초마다 작은 요약(곳 · 가까운 유닛의 그림 이름 · 자리 · 체력 비율 · 큰 사건)을 떠서 보내고, 보는 쪽은 게임의 화면 그리기(DS.View)로 그 사이를 이어 그린다.
//   · 보내는 일은 누가 보고 있을 때만 한다. 보는 이가 여럿이어도 쓰기는 한 벌이다 (모두 같은 칸을 읽는다).
//   · 통로는 실시간 결투의 것 그대로다 (live.js 의 lv 칸 · 새 컬렉션도 새 최상위 칸도 없다). 결투가 말하는 동안은 결투가 앞서고, 결투 중의 장면은 결투 소식에 얹힌다 (lv.w).
//       보는 쪽이 내는 것   { st: 'watch', to 상대, k 표, nm 내 맹주 이름, ch 응원 수, cw 응원 말 번호, at }   (들어갈 때 · 드문드문 「아직 본다」 · 응원)
//       노는 쪽이 내는 것   { st: 'show', to 첫 구경꾼, k 표, f 장면 글(JSON 한 줄), d 하는 일, no [못 보는 사람], off, at }
//     웹: 노는 쪽은 lvTo == 나 인 문서를 듣는다 (결투의 듣기 하나를 같이 쓴다). 보는 쪽은 구경하는 동안만 상대의 전당 문서 한 장을 듣는다.
//     아티팩트: 방의 presence. 읽기 쓰기 셈이 없다.
//   · 내 게임은 멈춰 있다 (G.peek · game.js loop 이 통째로 쉰다). 받은 값은 저장에 닿지 않는다.
//   · 남이 보낸 값은 믿지 않는다: 길이 · 개수의 위를 정하고, 모르는 지역 · 그림 · 기술은 버리고, 숫자는 범위로 자른다. 글은 이름 하나뿐이고 이름 거르개를 지난다. 응원은 정해진 말의 번호만 오간다.
//   · 저장에 더하는 칸은 설정 하나: save.opt.wt === false 면 「구경 허락」을 끈 것 (공개 기록의 x.nw 로 알린다)
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var W = DS.WATCH = { samp: 1000, gap: { room: 1000, db: 2000 }, delay: { room: 1500, db: 2700 }, idle: { room: 5000, db: 10000 }, ping: { room: 8000, db: 25000 }, drop: { room: 25000, db: 60000 }, lost: { room: 16000, db: 27000 },
  wait: 15000, away: 60000, maxLen: 5200, maxIn: 9000, maxU: 34, inU: 48, maxSee: 8, ask: 600000, askWait: 30000, cheerGap: 6000, chipGap: 180000, rx: 12, ry: 17 };
var T = DS.WATCH_TXT = {
  now: '지금 접속한 사람', n: function (n) { return n + '명'; }, alone: '지금은 나 혼자예요.', me: '나', more: function (n) { return '그 밖에 ' + n + '명'; }, noName: '이름 없는 맹주', some: '누군가', at: '둘러보는 중', load: '불러오는 중이에요.',
  see: '구경', fight: '도전', chip: function (n) { return '접속 ' + n + '명'; },
  optH: '구경 허락', optD: '다른 사람이 내가 노는 모습과 내 부대를 볼 수 있어요. 끄면 아무도 못 봐요.', on: '켬', off: '끔',
  title: '구경', sqHide: '부대 접기', sqShow: '부대 보기', sqWait: '부대를 불러오는 중이에요', sqLast: '지금 노는 화면은 받지 못했어요. 마지막으로 올라온 부대예요.', link: '연결하는 중이에요', out: '나가기', cheer: '응원', cheered: '응원을 보냈어요',
  seen: function (n, k) { return n + ' 님' + (k > 1 ? ' 외 ' + (k - 1) + '명이' : '이') + ' 구경 중'; },
  offWhy: '구경을 꺼 둔 사람이에요.', full: '보는 사람이 너무 많아요. 조금 뒤에 다시 해 봐요.', busy: '그 사람도 지금 다른 사람을 구경하고 있어요.', noAns: '대답이 없어요. 조금 뒤에 다시 해 봐요.', title0: '아직 게임을 시작하지 않았어요.',
  lost: '연결이 끊겼어요. 구경을 마쳤어요.', gone: '상대가 나갔어요. 구경을 마쳤어요.', closed: '상대가 구경을 껐어요.', denied: '지금은 구경할 수 없어요.', need: '로그인하면 구경할 수 있어요.', inDuel: '결투를 하는 동안에는 구경할 수 없어요.', netOff: '인터넷이 끊겨서 구경을 마쳤어요.',
  away: '잠깐 자리를 비웠어요', menu: '창을 보는 중', story: '이야기를 보는 중',
  askH: '계속 볼까요?', askD: '10분이 지났어요.', stay: '계속 보기', stop: '그만 보기',
  scn: function (n, nm) { return '시나리오 ' + n + ' · ' + nm; }, pit: function (n) { return '갱도 ' + n + '층'; }, stand: '마지막 물결', duel: '결투', win: '이겼어요!', lose: '졌어요'
};
var CHEER = DS.WATCH_CHEER = ['힘내요!', '잘한다!', '멋져요!', '조심해요!', '최고예요!', '할 수 있어요!'];
function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function okId(id) { return typeof id === 'string' && /^[A-Za-z0-9_.~:@+-]{1,200}$/.test(id) && id !== '.' && id !== '..' ? id : null; }
function int(v, lo, hi) { return typeof v === 'number' && isFinite(v) ? Math.max(lo, Math.min(hi, Math.round(v))) : null; }
function clean(v, n) { return Array.from(String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f-\u009f\u00ad\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff<>&"'`\\]/g, '').trim()).slice(0, n).join(''); }
function nameOK(n) { try { return !!(n && DS.nameOK && DS.nameOK(n)); } catch (x) { return false; } }
function safeName(v, d) { var n = typeof v === 'string' ? clean(v, 12) : ''; return nameOK(n) ? n : d; }

// ───────── 저장 칸 (설정 하나) ─────────
DS.watchAllow = function (s) { s = s || (DS.G && DS.G.save); return !(s && s.opt && s.opt.wt === false); };
var fx0 = DS.fixSave;
if (fx0) DS.fixSave = function () { var r = fx0.apply(this, arguments); if (r && r.opt && typeof r.opt === 'object' && r.opt.wt != null && r.opt.wt !== false) delete r.opt.wt; return r; };
(DS.onlineXP = DS.onlineXP || []).push(function (s) { return DS.watchAllow(s) ? null : { nw: 1 }; });      // 끈 사람만 표시를 싣는다 (켠 사람의 공개 기록은 예전과 같다)

// ───────── 받은 장면 글 → 믿을 수 있는 장면 (순수 · 시험이 바로 부른다) ─────────
//   글 = JSON [1, 곳, 사람들, 장면들, 하는 일]
//   곳 = { m: 't' 마을 | 'f' 들판 | 's' 본편 | 'p' 갱도 | 'x' 마지막 물결 | 'd' 결투, z 지역 이름이나 번호, k 곳의 차례, w 폭 · r 칸 글자 · th 땅 · sd 씨앗 · dc 소품 (지역이 아닐 때만) }
//   사람 = [번호, 편 0 우리 · 1 적, 몫 0 가주 · 1 가문원 · 2 몬스터 · 3 보스 · 4 그림자, 그림 이름, 빛깔, 종류, 병과, 단, 표시, 폭, 높이, 강화]
//   장면 = [때 ms, 눈길 번호, 싸움 중, [번호, x, y, 체력 0~100, 표시 …], [사건 …]]
var ROLE = ['cmd', 'merc', 'mob', 'boss', 'shade'], KIND = ['slash', 'arrow', 'bolt', 'thrust'], RB = { big: 1, fly: 2, elite: 4, crew: 8, gold: 16, ar: 32, hero: 64 };
var SPOK = {};
function spriteOK(n) {
  if (typeof n !== 'string' || !/^[A-Za-z0-9_][A-Za-z0-9_~.+#=,-]{0,139}$/.test(n)) return false;
  var b = n.split(/[#~]/)[0]; if (own(SPOK, b)) return SPOK[b];
  var ok = own(DS.SPR, b) || own(DS.LOOKP, b) || !!(DS.mon6 && own(DS.mon6.MON6, b)); if (!ok && DS.artSpec2) { try { ok = !!DS.artSpec2(b); } catch (x) { ok = false; } }
  if (Object.keys(SPOK).length > 600) SPOK = {}; return (SPOK[b] = ok);
}
function typeOK(t) { return typeof t === 'string' && (own(DS.ENEMIES, t) || own(DS.BOSSES, t)); }
function tilesOf(s, w, h) {
  if (typeof s !== 'string' || s.length > 240) return []; var p = s.split('.'), out = [];
  for (var i = 0; i + 1 < p.length && out.length < 30; i += 2) { var x = +p[i], y = +p[i + 1]; if (x === Math.floor(x) && y === Math.floor(y) && x >= 0 && y >= 0 && x < w && y < h) out.push([x, y]); }
  return out;
}
function sceneOf(o) {
  if (!o || typeof o !== 'object' || Array.isArray(o)) return null;
  var m = o.m, k = int(o.k, 0, 1e6), S = { m: m, k: k == null ? 0 : k, name: '' };
  if (m === 't' || m === 'f') {
    if (typeof o.z !== 'string' || !own(DS.ZONES, o.z) || !DS.zoneBase) return null;
    var z; try { z = DS.zoneBase(o.z); } catch (x) { return null; }
    if (!!z.town !== (m === 't')) return null;
    S.z = o.z; S.name = DS.ZONES[o.z].name; S.rows = z.rows; S.theme = z.theme; S.seed = z.seed; S.w = z.w; S.h = z.h; S.zone = z; return S;
  }
  if (['s', 'p', 'x', 'd'].indexOf(m) < 0) return null;
  var w = int(o.w, 0, 99), r = o.r; if (!(w >= 8 && w <= 40) || typeof r !== 'string' || r.length % w || r.length / w < 8 || r.length / w > 48) return null;
  for (var i = 0; i < r.length; i++) if (!own(DS.TILE_CH, r[i])) return null;
  S.w = w; S.h = r.length / w; S.rows = []; for (i = 0; i < S.h; i++) S.rows.push(r.substr(i * w, w));
  S.theme = typeof o.th === 'string' && DS.WATCH_THEME(o.th) ? o.th : 'grass'; S.seed = int(o.sd, 0, 1e6) || 1;
  var sc = null, n = int(o.z, 0, 9999) || 0;
  if (m === 's') { try { sc = n && DS.scn ? DS.scn(n) : null; } catch (x) { sc = null; } if (!sc) return null; S.name = T.scn(n, sc.name); } else S.name = m === 'p' ? T.pit(n) : m === 'x' ? T.stand : T.duel;
  S.dc = (Array.isArray(o.dc) ? o.dc : []).slice(0, 10).map(function (d) { return Array.isArray(d) && spriteOK(d[2]) && int(d[0], 0, w - 1) === d[0] && int(d[1], 0, S.h - 1) === d[1] ? { x: d[0], y: d[1], sprite: d[2] } : null; }).filter(Boolean);
  return S;
}
var THEMES = null;
DS.WATCH_THEME = function (t) {      // 아는 땅인가 (지역 · 시나리오가 쓰는 것)
  if (!THEMES) { THEMES = { grass: 1, highland: 1, nether: 1, moon: 1, coast: 1, palace: 1, ruins: 1 }; for (var z in DS.ZONES) THEMES[DS.ZONES[z].theme] = 1; (DS.SCENARIOS || []).forEach(function (s) { if (s.theme) THEMES[s.theme] = 1; }); ((DS.PIT && DS.PIT.themes) || []).forEach(function (t0) { if (typeof t0 === 'string') THEMES[t0] = 1; }); (DS.CAVES || []).forEach(function (c) { if (c && c.theme) THEMES[c.theme] = 1; }); }
  return own(THEMES, t);
};
function unitOf(a, S) {
  if (!Array.isArray(a)) return null;
  var i = int(a[0], 0, 99999), side = a[1] === 1 ? 'enemy' : a[1] === 0 ? 'ally' : null, role = ROLE[a[2]], fw = int(a[9], 1, 6) || 1, fh = int(a[10], 1, 6) || 1, bits = int(a[8], 0, 255) || 0;
  if (i !== a[0] || !side || !role || !spriteOK(a[3])) return null;
  var type = typeOK(a[5]) ? a[5] : ''; if ((fw > 1 || fh > 1 || role === 'boss') && !type) return null;      // 큰 몸 · 보스는 아는 종류만
  var cls = typeof a[6] === 'string' && own(DS.CLASSES, a[6]) ? a[6] : '', tier = int(a[7], 1, DS.MAX_TIER || 11) || 1;
  var u = { id: 'w' + i, side: side, role: role === 'mob' || role === 'shade' ? (side === 'ally' ? 'merc' : 'mob') : role, sprite: a[3], pal: typeof a[4] === 'string' && /^[A-Za-z0-9_:#-]{1,24}$/.test(a[4]) ? a[4] : null, type: type, cls: cls, tier: tier, big: !!(bits & RB.big), tags: bits & RB.fly ? ['fly'] : [], enh: int(a[11], 0, 40) || 0,
    fw: fw, fh: fh, x: 0, y: 0, hp: 100, mhp: 100, mp: 0, mmp: 0, gauge: 100, uc: 0, face: 1, skills: [], cd: {}, buffs: {}, st: {}, fx: null, auto: true, aggro: false, dead: false, name: '', alt6: 1, nm6: 1, L: 1, sx: '' };
  if (bits & RB.elite) u.elite = 1; if (bits & RB.crew) u.eliteCrew = 1; if (bits & RB.gold) u.gp = 1; if (bits & RB.ar) u.arSide = 1; if (bits & RB.hero) u.hero = 1;
  if (u.role === 'cmd' && cls) u.name = DS.CLASSES[cls].name;      // 이름은 받지 않는다: 가문은 병과 이름, 맹주는 목록에서 고른 그 이름 (addU)
  return u;
}
function evOf(e, S, seen) {
  if (!Array.isArray(e) || e.length > 9) return null;
  var o = int(e[1], 0, 9); if (o == null) o = 0; var w = S.w, h = S.h, id = own(seen, e[2]) ? 'w' + e[2] : null, x, y;
  switch (e[0]) {
    case 'a': x = int(e[5], 0, w - 1); y = int(e[6], 0, h - 1); return id && x != null && y != null ? { o: o, t: 'atk', id: id, tid: own(seen, e[3]) ? 'w' + e[3] : null, kind: KIND[e[4]] || 'slash', tx: x, ty: y } : null;
    case 'h': x = int(e[3], 0, 9999999); return id && x != null ? { o: o, t: 'hit', id: id, v: x, crit: e[4] === 1, by: own(seen, e[5]) ? 'w' + e[5] : null } : null;
    case '+': x = int(e[3], 1, 9999999); return id && x != null ? { o: o, t: 'heal', id: id, v: x } : null;
    case 's': x = int(e[4], 0, w - 1); y = int(e[5], 0, h - 1); return id && typeof e[3] === 'string' && own(DS.SKILLS, e[3]) && x != null && y != null ? { o: o, t: 'skill', id: id, sk: e[3], fx: DS.SKILLS[e[3]].fx, tiles: tilesOf(e[6], w, h), from: [x, y] } : null;
    case 'c': x = int(e[3], 1, 80); y = tilesOf(e[4], w, h); return id && x != null && y.length ? { o: o, t: 'cast', id: id, tid: 'c' + e[2], tiles: y, dur: x / 10, side: seen[e[2]].side } : null;
    case 'd': return id ? { o: o, t: 'die', id: id, flee: e[3] === 1 } : null;
    case 'w': case 'l': return { o: 9, t: e[0] === 'w' ? 'win' : 'lose' };
  }
  return null;
}
DS.watchParse = function (str) {
  if (typeof str !== 'string' || str.length > W.maxIn) return null;
  var a; try { a = JSON.parse(str); } catch (x) { return null; }
  if (!Array.isArray(a) || a[0] !== 1) return null;
  var S = sceneOf(a[1]); if (!S || !Array.isArray(a[2]) || !Array.isArray(a[3])) return null;
  var R = {}, n = 0; a[2].slice(0, W.inU).forEach(function (r) { var u = unitOf(r, S); if (u) { R[r[0]] = u; n++; } }); if (!n) return null;
  var F = a[3].slice(-4).map(function (f) {
    if (!Array.isArray(f) || !Array.isArray(f[3])) return null;
    var t = int(f[0], 0, 1e9); if (t == null) return null;
    var out = { t: t, foc: own(R, f[1]) ? 'w' + f[1] : null, combat: f[2] === 1, u: [], ev: [] }, seen = {}, l = f[3], i;
    for (i = 0; i + 4 < l.length && out.u.length < W.inU; i += 5) {
      var u = own(R, l[i]) ? R[l[i]] : null, x = int(l[i + 1], 0, S.w - 1), y = int(l[i + 2], 0, S.h - 1), hp = int(l[i + 3], 0, 100), b = int(l[i + 4], 0, 7);
      if (!u || own(seen, l[i]) || x == null || y == null || hp == null) continue;
      seen[l[i]] = u; out.u.push({ d: u, id: u.id, x: x, y: y, hp: Math.max(1, hp), face: b & 1 ? -1 : 1, aggro: !!(b & 2) });
    }
    for (i in R) if (!own(seen, i)) seen[i] = R[i];      // 이번 장면에 없어도 사람들에 있으면 (방금 쓰러진 이) 사건은 받는다
    (Array.isArray(f[4]) ? f[4] : []).slice(0, 40).forEach(function (e) { var v = evOf(e, S, seen); if (v) out.ev.push(v); });
    return out.u.length ? out : null;
  }).filter(Boolean);
  return F.length ? { S: S, F: F, d: int(a[4], 0, 3) || 0, sq: typeof a[5] === 'string' ? a[5] : '' } : null;
};

if (typeof window === 'undefined' || typeof document === 'undefined' || !DS.ui || !DS.View) return;
var U = DS.ui, G = DS.G, esc = U.esc;
function A(n) { try { U.A(n); } catch (x) {} }
function N() { return DS.liveNet ? DS.liveNet.get() : null; }
function kd() { return (DS.liveNet && DS.liveNet.kind()) === 'db' ? 'db' : 'room'; }
function perf() { return performance.now(); }
function myName() { var s = G.save, h = s && s.chars && s.chars[s.hero]; try { return clean(DS.playerName ? DS.playerName(s) : DS.charName ? DS.charName(h, s) : s.name, 12); } catch (x) { return ''; } }
function tag8() { var k = Math.random().toString(36).slice(2, 10).replace(/[^a-z0-9]/g, '0'); while (k.length < 8) k += '0'; return k; }
var DENIED = false, NOSEE = {}, SEQ = 0;
DS.watchDenied = function () { DENIED = true; if (C.on) castOff(); if (SEE) end(T.denied); };
DS.watchOK = function () { return !!(DS.liveNet && DS.liveNet.kind() && G && G.save && DS.watchAllow(G.save) && !DENIED); };
function stamp(o) { o.n = ++SEQ; o.v = String(DS.BUILD || ''); o.at = Date.now(); return o; }

// ───────── 노는 쪽: 보고 있는 사람이 있을 때만 뜨고 보낸다 ─────────
var CUR = null;      // 마지막으로 그린 내 화면 (본 화면 또는 결투 화면)
var C = { on: false, who: {}, no: {}, tm: 0, ev: [] };
function duelView(v) { var a = v && v.cv; return !!(a && a.classList && a.classList.contains('ar-cv') && a.isConnected); }
var VP = DS.View.prototype, fr0 = VP.frame;
VP.frame = function (dt, evs) {
  if (this === G.view || this === CUR || duelView(this)) { CUR = this; if (C.on && evs && evs.length) { try { tap(this.sim, evs); } catch (x) { if (DS.DEBUG) throw x; } } }
  return fr0.apply(this, arguments);
};
function idx(u) { var i = C.ids[u.id]; if (i == null || C.refs[i] !== u) { i = C.ids[u.id] = ++C.nid; C.refs[i] = u; } return i; }
function flat(t, max) { var out = []; for (var i = 0; t && i < t.length && i < max; i++) out.push(t[i][0] | 0, t[i][1] | 0); return out.join('.'); }
function tap(sim, evs) {
  if (sim !== C.sim || C.ev.length > 160) return;
  var o = Math.max(0, Math.min(9, Math.floor((perf() - C.sampAt) / W.samp * 10))), i, e, u, v;
  for (i = 0; i < evs.length; i++) {
    e = evs[i]; u = e.id && sim.byId[e.id]; if (e.t === 'win' || e.t === 'lose') { C.ev.push([e.t.charAt(0)]); continue; } if (!u) continue;
    if (e.t === 'atk') { v = e.tid && sim.byId[e.tid]; C.ev.push(['a', o, idx(u), v ? idx(v) : 0, Math.max(0, KIND.indexOf(e.kind)), e.tx | 0, e.ty | 0]); }
    else if (e.t === 'hit') { v = e.by && sim.byId[e.by]; C.ev.push(['h', o, idx(u), Math.round(+e.v) || 0, e.crit ? 1 : 0, v ? idx(v) : 0]); }
    else if (e.t === 'heal') C.ev.push(['+', o, idx(u), Math.round(+e.v) || 0]);
    else if (e.t === 'skill') { v = e.from || [u.x, u.y]; C.ev.push(['s', o, idx(u), String(e.sk || ''), v[0] | 0, v[1] | 0, flat(e.tiles, 25)]); }
    else if (e.t === 'cast' && e.side === 'enemy') C.ev.push(['c', o, idx(u), Math.max(1, Math.min(80, Math.round((+e.dur || 1) * 10))), flat(e.tiles, 25)]);
    else if (e.t === 'die') C.ev.push(['d', o, idx(u), e.flee ? 1 : 0]);
  }
}
// 많은 사건을 추린다: 맞은 숫자는 한 사람에 하나로 더하고, 같은 이의 평타는 하나만
function pack(evs, keep) {
  var hit = {}, hl = {}, at = {}, n = { s: 0, c: 0 }, out = [];
  evs.forEach(function (e) {
    if (e[0] === 'w' || e[0] === 'l') { out.push(e); return; }
    if (e[0] !== 'd' && !keep[e[2]]) return;
    if (e[0] === 'h') { if (hit[e[2]]) { hit[e[2]][3] += e[3]; hit[e[2]][4] |= e[4]; } else out.push(hit[e[2]] = e.slice()); }
    else if (e[0] === '+') { if (e[3] > 0) { if (hl[e[2]]) hl[e[2]][3] += e[3]; else out.push(hl[e[2]] = e.slice()); } }
    else if (e[0] === 'a') { if (!at[e[2]]) { at[e[2]] = 1; out.push(e); } }
    else if (e[0] === 's') { if (n.s++ < 7) out.push(e); } else if (e[0] === 'c') { if (n.c++ < 5) out.push(e); } else out.push(e);
  });
  return out.slice(0, 36);
}
function sceneNow() {
  var v = CUR && CUR !== G.view && !duelView(CUR) ? (CUR = G.view) : CUR || G.view; if (!v || !v.sim || !v.map || !G.save) return null;
  var o = { m: 'f' }, z = G.zone;
  if (v !== G.view) { o.m = 'd'; o.z = 0; } else if (G.stand) { o.m = 'x'; o.z = 0; } else if (G.scn) { o.m = G.scn.pit ? 'p' : 's'; o.z = (G.scn.pit || G.scn.id) | 0; } else if (z) { o.m = z.town ? 't' : 'f'; o.z = z.id; } else return null;
  if (o.m !== 't' && o.m !== 'f') {
    var rows = v.map.rows; o.w = rows[0].length; o.r = rows.join(''); o.th = String(v.map.theme || 'grass'); o.sd = Math.abs(+v.map.seed | 0) || 1;
    o.dc = (v.map.decor || []).slice(0, 10).map(function (d) { return d && d.sprite ? [d.x | 0, d.y | 0, String(d.sprite)] : null; }).filter(Boolean);
  }
  return { o: o, v: v, sim: v.sim };
}
function spriteNow(u) {
  var a = DS.unitSprite(u), nm = a[0]; if ((u.side === 'ally' || u.arSide) && !a[1]) { try { nm = DS.unitSpriteName(u.arSide ? Object.assign(Object.create(u), { side: 'ally' }) : u); } catch (x) { nm = a[0]; } }
  return [String(nm).replace(/~die$/, '').slice(0, 139), a[1] || 0];
}
function rosterRow(i, u) {
  var sp = spriteNow(u), big = (u.fw || 1) > 1 || (u.fh || 1) > 1, role = u.role === 'cmd' ? 0 : u.role === 'boss' && !u.fake ? 3 : u.role === 'shade' ? 4 : u.side === 'ally' ? 1 : 2;
  var b = (u.big ? RB.big : 0) | (u.tags && u.tags.indexOf('fly') >= 0 ? RB.fly : 0) | (u.elite != null || u.nmk || u.pitElite ? RB.elite : 0) | (u.eliteCrew != null ? RB.crew : 0) | (u.gp ? RB.gold : 0) | (u.arSide ? RB.ar : 0) | (u.hero ? RB.hero : 0);
  return [i, u.side === 'enemy' ? 1 : 0, role, sp[0], sp[1], big || role === 3 || typeOK(u.type) ? String(u.type || '') : '', own(DS.CLASSES, u.cls) ? u.cls : '', u.tier | 0 || 1, b, u.fw | 0 || 1, u.fh | 0 || 1, Math.min(40, u.enh | 0)];
}
function doing() {
  if (document.querySelector('#app .ov.story:not(.ghost)')) return 2;
  return CUR === G.view && G.hold > 0 ? 1 : 0;
}
function sample() {
  var sc = sceneNow(), now = perf(); if (!sc) return null;
  if (sc.sim !== C.sim) { C.sim = sc.sim; C.ids = {}; C.refs = {}; C.nid = 0; C.key++; C.ev = []; C.fr = []; }
  sc.o.k = C.key; C.scene = sc.o;
  var f = sc.sim.byId[sc.v.focus] || sc.sim.byId[sc.sim.leader] || sc.sim.units[0]; if (!f) return null;
  var L = [], full = sc.o.m === 'd';
  sc.sim.units.forEach(function (u) { if (u.dead) return; var dx = Math.abs(u.x - f.x), dy = Math.abs(u.y - f.y); if (!full && (dx > W.rx || dy > W.ry)) return; L.push([u === f ? -99 : (u.side === 'ally' ? -40 : 0) + (u.role === 'boss' ? -30 : 0) + dx + dy, u]); });
  L.sort(function (a, b) { return a[0] - b[0]; });
  var fl = [], keep = {}; L.slice(0, W.maxU).forEach(function (p) { var u = p[1], i = idx(u); keep[i] = 1; fl.push(i, u.x | 0, u.y | 0, Math.max(1, Math.min(100, Math.ceil(100 * u.hp / Math.max(1, u.mhp)))), (u.face < 0 ? 1 : 0) | (u.aggro ? 2 : 0)); });
  var F = [Math.round(now - C.t0), idx(f), sc.sim.combat ? 1 : 0, fl, pack(C.ev, keep)]; C.ev = []; C.sampAt = now;
  return F;
}
// 장면 글 만들기. 길면 먼 유닛부터, 그다음 사건의 칸부터 던다 (한 통의 크기에 위가 있다)
function build(frames) {
  var i, str = '', cuts = [W.maxU, 24, 17, 11, 7], sq = DS.squadPack ? DS.squadPack(G.save, 1) : '';      // 여섯째 칸: 지금 부대 (squadview.js). 예전 판의 보는 쪽은 읽지 않고 넘어간다
  for (i = 0; i < cuts.length; i++) {
    var R = {}, fs = frames.map(function (f) { var u = f[3].slice(0, cuts[i] * 5), j; for (j = 0; j < u.length; j += 5) R[u[j]] = 1; f[4].forEach(function (e) { if (e[0] === 'd' && C.refs[e[2]]) R[e[2]] = 1; }); return [f[0], f[1], f[2], u, i > 2 ? f[4].filter(function (e) { return e[0] !== 's' && e[0] !== 'c'; }) : f[4]]; });
    str = JSON.stringify([1, C.scene, Object.keys(R).slice(0, W.inU).map(function (k) { return rosterRow(+k, C.refs[k]); }), fs, doing(), sq]);
    if (str.length <= W.maxLen) break;
  }
  return str;
}
function watchers() { return Object.keys(C.who); }
function tick() {
  if (!C.on) return;
  var k = kd(), now = Date.now(), ch = false; watchers().forEach(function (id) { if (now - C.who[id].at > W.drop[k]) { delete C.who[id]; ch = true; } }); for (var x in C.no) if (now - C.no[x] > 8000) delete C.no[x];
  if (ch) pill(); if (!watchers().length) { castOff(); return; }
  if (document.hidden) return;
  var F = sample(); if (!F) { if (now - C.sentAt > W.idle[k]) send({ off: 2 }); return; }
  var sig = JSON.stringify([C.key, F[1], F[2], F[3], doing()]), moved = sig !== C.sig || F[4].length > 0; C.sig = sig;
  C.fr.push(F); if (C.fr.length > 3) C.fr.shift();
  if (!moved && !C.due && now - C.sentAt < W.idle[k]) { C.fr = [F]; return; }      // 가만히 있으면 쓰지 않는다
  if (moved) C.due = 1;
  if (now - C.sentAt >= W.gap[k] - 120) { send({ f: build(C.fr) }); C.fr = []; C.due = 0; }
}
function send(x) {
  var n = N(), l = watchers(); if (!n || !l.length && !x.end) return;
  var o = stamp({ st: 'show', to: l[0] || x.to, k: C.k }), no = Object.keys(C.no); if (no.length) o.no = no.slice(0, 8); for (var i in x) if (i !== 'end') o[i] = x[i];
  C.sentAt = Date.now(); C.sends++; n.pubW(o);
}
function castOn() {
  if (C.on) return; var p = perf();
  C = { on: true, who: C.who, no: C.no, k: tag8(), t0: p - 5000, sampAt: p, sentAt: 0, sends: 0, sim: null, ids: {}, refs: {}, nid: 0, key: 0, ev: [], fr: [], sig: '', due: 1, tm: setInterval(function () { try { tick(); } catch (x) { if (DS.loopErr) DS.loopErr(x, 'watch'); } }, W.samp) };
}
function castOff(why) {
  if (!C.on) return; clearInterval(C.tm); var last = watchers()[0]; C.on = false; C.who = {}; C.sim = null; C.refs = {}; C.ev = []; pill();
  var n = N(); if (!n) return;
  if (why && last) { send({ end: 1, to: last, off: why }); setTimeout(function () { if (!C.on && !SEE) n.pubW(null); }, 4000); } else if (!SEE) n.pubW(null);
}
// 구경 청이 왔다 (live.js 가 모든 소식을 여기로도 보낸다)
function hearWatch(from, o, stale) {
  if (o === null || o.to !== DS.liveNet.me() || typeof o.k !== 'string' || !/^[a-z0-9]{6,16}$/.test(o.k)) return;
  if (stale && !(Math.abs(Date.now() - (+o.at || 0)) < 45000)) return;      // 켜자마자 딸려 온 옛 청
  var w = C.who[from], n = +o.n || 0; if (w && w.k === o.k && n <= w.n) return;
  if (!G.save || SEE) return;      // 나도 누군가를 구경하는 중: 내 문서의 'watch' 를 보고 상대가 안다
  if (!DS.watchAllow(G.save) || DENIED) { if (C.no[from] && Date.now() - C.no[from] < 3000) return; C.no[from] = Date.now(); if (!C.on) { var nn = N(); if (nn) { nn.pubW(stamp({ st: 'show', to: from, k: tag8(), no: [from], off: 1 })); setTimeout(function () { if (!C.on && !SEE) nn.pubW(null); }, 4000); } } return; }
  if (!w && watchers().length >= W.maxSee) { C.no[from] = Date.now(); C.due = 1; return; }
  var ch = int(o.ch, 0, 1e6) || 0, cw = int(o.cw, 0, CHEER.length - 1);
  if (!w || w.k !== o.k) { w = C.who[from] = { k: o.k, n: n, at: Date.now(), nm: safeName(o.nm, T.some), ch: ch, cat: 0 }; delete C.no[from]; if (!C.on) castOn(); C.due = 1; C.sentAt = Math.min(C.sentAt, Date.now() - W.gap[kd()] + 400); try { tick(); } catch (x) { if (DS.DEBUG) throw x; } pill(); A('tap'); return; }
  w.n = n; w.at = Date.now();
  if (ch > w.ch) { w.ch = ch; if (cw != null && Date.now() - w.cat > W.cheerGap / 2) { w.cat = Date.now(); cheerIn(w.nm, CHEER[cw]); } }
}
DS.watchHere = function (ids) { if (!C.on) return; var ch = false; watchers().forEach(function (id) { if (ids.indexOf(id) < 0) { delete C.who[id]; ch = true; } }); if (ch) { pill(); if (!watchers().length) castOff(); } };      // 목록에서 빠졌다: 구경을 마쳤거나 방을 나갔다
DS.watchSee = function (id) { return !!SEE && SEE.id === id; };
DS.watchHear = function (from, raw, stale) {
  if (raw === null) { if (C.who[from]) { delete C.who[from]; pill(); if (!watchers().length) castOff(); } return; }
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return;
  if (raw.st === 'watch') hearWatch(from, raw, stale);
  if (SEE && SEE.id === from) hearShow(raw, stale);
};
// 화면이 가려지면 보내기를 멈춘다 (한 번 알리고). 창을 닫을 때도 알려 본다
document.addEventListener('visibilitychange', function () {
  if (C.on) { if (document.hidden) send({ z: 1 }); else { C.due = 1; C.fr = []; C.ev = []; } }
  if (SEE) seeHide(document.hidden);
});
window.addEventListener('pagehide', function () { try { if (C.on) castOff(); if (SEE) end('', true); } catch (x) {} });

// ── 작은 알림과 「접속 n명」 칩: 아래 띠 바로 위 왼쪽. 화면을 가리지 않게 한 곳에만 쌓는다 ──
var BOX = null, CHEERT = 0;
function box() {
  if (BOX && BOX.isConnected) return BOX;
  BOX = document.createElement('div'); BOX.id = 'onlDock'; BOX.innerHTML = '<div id="wtSeen" role="status" hidden><i class="onl-dot"></i><span></span></div><button id="onlChip" type="button" hidden><i class="onl-dot"></i><span></span></button>';
  (document.getElementById('app') || document.body).appendChild(BOX);
  BOX.querySelector('#onlChip').addEventListener('click', function () { A('tap'); DS.openMenu('online'); });
  return BOX;
}
function seat() {      // 아래 띠 위에 앉힌다 (결투 화면이면 그 단추 줄 위)
  var b = box(), app = document.getElementById('app').getBoundingClientRect(), du = document.querySelector('#app .ov.arena:not(.ghost) .ar-ctl'), up = du ? du.parentNode.querySelector('.ar-tcast') : document.getElementById('info'), el = du || document.getElementById('bot'), r = el && el.getBoundingClientRect(), r2 = up && up.getBoundingClientRect(), top = r ? r.top : 0;
  if (r && r2 && r2.height && r2.bottom <= r.bottom && r2.top < top && r2.top > app.top + app.height * 0.4) top = r2.top;      // 눕힌 화면의 안내 줄 · 결투의 해설 줄 위로
  var side = r && r.width && r.width < app.width * 0.7 && r.height > app.height * 0.5;      // 눕힌 화면: 띠가 옆에 선다
  b.style.bottom = Math.round(r && r.height && !side ? Math.max(8, app.bottom - top + 8) : 12) + 'px'; b.style.left = Math.round(side && r.left - app.left < app.width * 0.3 ? r.right - app.left + 8 : du ? Math.max(8, r.left - app.left + 8) : 8) + 'px'; b.classList.toggle('duel', !!du);
}
function put(el, txt, on) { if (el.hidden !== !on) el.hidden = !on; if (on) { var s = el.querySelector('span'); if (s.textContent !== txt) s.textContent = txt; } }
function pill() {
  var l = watchers(), el = box().querySelector('#wtSeen'); if (Date.now() < CHEERT) return;
  el.classList.remove('ch'); put(el, l.length ? T.seen(C.who[l[0]].nm, l.length) : '', C.on && l.length > 0); seat();
}
function cheerIn(nm, say) {
  var el = box().querySelector('#wtSeen'); CHEERT = Date.now() + 3600; put(el, nm + ' 님: ' + say, true); el.classList.remove('ch'); void el.offsetWidth; el.classList.add('ch'); seat(); A('ok');
  try { var v = CUR || G.view, u = v && v.sim && v.sim.byId[v.focus]; if (u && v.vu[u.id]) v.float(u.x, u.y, say, '#ffd3e0', { dy: -34, life: 2.4, slow: true }); } catch (x) {}
  setTimeout(pill, 3700);
}
// 접속한 사람 수: 마을에 있을 때만, 3분에 한 번까지. 방(아티팩트)이면 이미 들리는 것을 센다 (읽기 없음). 웹이면 「최근 5분에 기록을 올린 사람」만 한 번 읽는다 (사람 수만큼만 읽는다 · 구독하지 않는다)
var CH = { n: 0, at: 0, busy: false, reads: 0 };
function chipShow() {
  var b = box().querySelector('#onlChip'), z = G.zone, ok = !!(G.running && G.save && z && z.town && !G.scn && !G.ending && !SEE && CH.n > 0) && !document.getElementById('s-game').hidden && !document.querySelector('#app .ov.arena:not(.ghost)');
  put(b, ok ? T.chip(CH.n + 1) : '', ok); if (ok || C.on) seat();
}
function chipTick() {
  try {
    var O = DS.Online, z = G.zone; if (C.on) pill();
    if (!O || O.st !== 'ready' || !O.uid || !DS.liveNet || !G.save) { CH.n = 0; chipShow(); return; }
    var town = !!(z && z.town && !G.scn) && !document.hidden;
    if (town) {
      if (DS.liveNet.kind() === 'room' && !DS.liveNet.mock()) CH.n = DS.liveNet.ids().filter(function (id) { return id !== O.uid; }).length;
      else if (O.plUnsub) CH.n = O.onlineSet().others;      // 현황 탭을 연 적이 있으면 그 구독이 이미 알고 있다
      else if (O.db && !CH.busy && Date.now() - CH.at > W.chipGap) {
        CH.busy = true; CH.at = Date.now();
        var q = null; try { q = O.db.collection('players').where('at', '>', Date.now() - 300000).orderBy('at', 'desc').limit(30).get(); } catch (x) { q = null; }
        Promise.resolve(q).then(function (sn) { var d = (sn && sn.docs) || []; CH.reads += Math.max(1, d.length); CH.n = d.filter(function (x) { return x && x.exists !== false && x.id !== O.uid; }).length; CH.busy = false; chipShow(); }, function () { CH.busy = false; CH.at = Date.now() + 600000; });
      }
    }
    chipShow();
  } catch (x) { if (DS.DEBUG) throw x; }
}
setInterval(chipTick, 2500);
DS.watchChip = function (force) { if (force) { CH.at = 0; CH.busy = false; } chipTick(); return CH; };

DS.watchOpt = function () { var s = G.save, on = DS.watchAllow(s); return '<div class="row"><div class="tx"><b>' + T.optH + '</b><small>' + T.optD + '</small></div><button class="btn small' + (on ? ' gold' : '') + '" data-wt="sw"' + (s ? '' : ' disabled') + '>' + (on ? T.on : T.off) + '</button></div>'; };
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-wt]'); if (!b || b.disabled) return;
  var k = b.dataset.wt, s = G.save;
  if (k === 'sw') {
    if (!s || !s.opt) return; if (DS.watchAllow(s)) { s.opt.wt = false; castOff(1); } else { delete s.opt.wt; if (DS.liveListen) DS.liveListen(); }
    A('tap'); U.persist(); if (DS.Online && DS.Online.redraw) DS.Online.redraw();
  } else if (k === 'see') { if (b.getAttribute('aria-disabled') === 'true') { A('deny'); U.toast(T.offWhy); return; } DS.peekStart(b.dataset.id, b.dataset.nm); }
  else if (k === 'squad' && DS.squadOpen) {      // 접속하지 않은 사람의 마지막 부대 · 내 부대
    A('tap'); var O = DS.Online, mine = O && b.dataset.id === O.uid, r = mine ? null : ((O && O.players) || []).filter(function (x) { return x.id === b.dataset.id; })[0];
    DS.squadOpen(safeName(b.dataset.nm, T.noName), mine ? DS.squadPack(s, 1) : r && r.sq, '', '');
  } else if (k === 'live' && DS.liveAsk) { A('tap'); DS.liveAsk(b.dataset.id);      // 7.1.0: 접속한 사람에게 바로 실시간 도전
  } else if (k === 'fight' && DS.hallDuel) { A('tap'); DS.hallDuel(b.dataset.id); }
});

// ───────── 보는 쪽 ─────────
var SEE = null;
DS.peekStart = function (id, name) {
  id = okId(id); var pub = pubSq(id); if (SEE || !id || !G.save) return null;
  var n = N(), why = !DS.liveNet || !DS.liveNet.kind() || !n ? T.need : DENIED ? T.denied : DS.liveNet.busy() ? T.inDuel : id === DS.liveNet.me() ? T.denied : ''; if (why) { A('deny'); if (pub && !SEE && id !== (DS.liveNet && DS.liveNet.me && DS.liveNet.me())) DS.squadOpen(safeName(name, T.noName), pub, '', why); else U.toast(why); return null; }
  if (C.on) castOff(3);      // 나를 보던 사람들에게 알리고 접는다
  var ov = U.overlay('<div class="wt-root"><canvas class="px wt-cv" aria-label="구경하는 화면"></canvas><div class="wt-top"><i class="onl-dot"></i><span><b></b><small></small></span></div><div class="wt-msg"><p></p></div><div class="wt-tip" role="status"></div><div class="wt-bot sq3"><div class="wt-sq"></div><button class="btn" data-wv="cheer" disabled>' + T.cheer + '</button><button class="btn" data-wv="squad" aria-pressed="true">' + T.sqHide + '</button><button class="btn gold" data-wv="out">' + T.out + '</button></div></div>', 'wtov modal');
  ov.classList.add('nodismiss');
  var q = function (s) { return ov.querySelector(s); }, now = Date.now();
  SEE = { id: id, k: tag8(), nm: safeName(name, T.noName), ov: ov, q: q, view: null, sim: null, key: null, buf: [], evq: [], t0: null, play: 0, lastT: -1, lastAt: 0, at: now, born: now, ask: now + W.ask, hid: 0, ch: 0, cw: 0, chAt: 0, raf: 0, us: {}, stat: { in: 0, fr: 0, bad: 0, wr: 0 }, un: null };
  SEE.pub = pub; squadPut(pub);
  q('.wt-top b').textContent = SEE.nm; note(T.link); A('open');
  G.peek = 1; ov.onclose = stopAll;
  ov.addEventListener('click', function (e) {
    var b = e.target.closest('[data-wv]'); if (!b || b.disabled || !SEE) return; var k = b.dataset.wv;
    if (k === 'out') { A('close'); ov.close(); } else if (k === 'cheer') cheer(b);
    else if (k === 'squad') { var p = q('.wt-sq'); p.hidden = !p.hidden; b.textContent = p.hidden ? T.sqShow : T.sqHide; b.setAttribute('aria-pressed', !p.hidden); A('tap'); if (SEE.view) inset(); }
    else if (k === 'stay') { A('ok'); SEE.ask = Date.now() + W.ask; SEE.askEnd = 0; note(''); }
  });
  listen(); SEE.tm = setInterval(watchTick, 500); SEE.last = perf(); SEE.raf = requestAnimationFrame(draw);
  return SEE;
};
// 부대: 공개 기록에 실린 마지막 부대를 먼저 보이고, 장면이 오면 지금 부대로 바꾼다 (squadview.js)
function pubSq(id) { var r = ((DS.Online && DS.Online.players) || []).filter(function (x) { return x.id === id; })[0]; return r && r.sq && DS.squadRead && DS.squadRead(r.sq) ? r.sq : ''; }
function squadPut(t) {
  var S = SEE, el = S.q('.wt-sq'); if (!el || (t && t === S.sq)) return; var L = t && DS.squadRead ? DS.squadRead(t) : null; if (!L && S.sq) return;
  S.sq = L ? t : ''; var y = el.scrollTop; el.innerHTML = L ? DS.squadHtml(L) : '<p class="hint">' + T.sqWait + '</p>'; if (L) U.hydrate(el); el.scrollTop = y; if (S.view) inset();
}
function say() { var S = SEE, n = N(); if (!S || !n) return; S.sayAt = Date.now(); S.stat.wr++; n.pubW(stamp({ st: 'watch', to: S.id, k: S.k, nm: myName(), ch: S.ch, cw: S.cw })); }
function listen() { var S = SEE, n = N(); if (S.un) S.un(); say(); S.un = n.see(S.id, function (lv, first, err) { if (SEE !== S) return; if (err) { end(T.denied); return; } if (lv) hearShow(lv, first); }); }
function stopAll() {      // 창이 닫혔다 (어떤 길로든): 내 게임을 있던 그대로 되돌린다
  var S = SEE; if (!S) return; SEE = null; clearInterval(S.tm); cancelAnimationFrame(S.raf); if (S.un) S.un(); if (S.view) { S.view.map = null; S.view.sim = null; }
  G.peek = 0; G.last = perf(); var n = N(); if (n) n.pubW(null); chipShow();
}
function end(msg, quiet) { var S = SEE; if (!S) return; if (S.ov.isConnected) S.ov.close(); stopAll(); if (msg && !quiet) { A('cancel'); setTimeout(function () { U.toast(msg, 4200); }, 420); } }      // 닫히는 창의 그림이 걷힌 뒤에 (그 전에 띄우면 창 위 자리에 앉는다)
function tip(t) { var e = SEE && SEE.q('.wt-tip'); if (!e) return; e.textContent = t; e.classList.add('on'); clearTimeout(e._t); e._t = setTimeout(function () { e.classList.remove('on'); }, 2200); }      // 구경하는 화면 안의 짧은 한 줄
DS.watchStop = function () { if (SEE) end('', true); };      // 실시간 결투가 시작된다 (나를 보던 사람은 그대로 그 결투를 본다)
function note(msg, ask) {
  var m = SEE.q('.wt-msg'); SEE.note = msg; m.hidden = !msg; m.classList.toggle('ask', !!ask);
  if (msg) { m.innerHTML = '<p></p>' + (ask ? '<small></small><div><button class="btn" data-wv="out">' + T.stop + '</button><button class="btn gold" data-wv="stay">' + T.stay + '</button></div>' : ''); m.querySelector('p').textContent = msg; if (ask) m.querySelector('small').textContent = ask; }
}
function cheer(b) {
  var S = SEE, now = Date.now(); if (now - S.chAt < W.cheerGap) return; S.chAt = now; S.ch++; S.cw = Math.floor(Math.random() * CHEER.length); say(); A('ok'); b.disabled = true; tip(T.cheered + '. ' + CHEER[S.cw]);
}
function seeHide(h) {
  var S = SEE; if (h) { S.hid = Date.now(); if (S.un) { S.un(); S.un = null; } var n = N(); if (n) n.pubW(null); return; }
  if (Date.now() - S.hid > 5 * 60000) { S.hid = 0; end(T.lost); return; }
  S.hid = 0; S.at = Date.now(); S.lastAt = 0; S.buf = []; S.evq = []; S.t0 = null; S.lastT = -1; S.last = perf(); listen();
}
function hearShow(o, first) {
  var S = SEE, fresh = Math.abs(Date.now() - (+o.at || 0)) < 20000; if (first && !fresh) return;      // 문서에 남아 있던 옛 장면은 쓰지 않는다
  if (S.hid) return;
  var f = o.st === 'show' ? o.f : typeof o.w === 'string' ? o.w : null, me = DS.liveNet.me();
  if (o.st === 'watch') { if (!S.lastAt || fresh) end(T.busy); return; }
  if (o.st !== 'show' && f == null) return;
  if (o.st === 'show') {
    if (Array.isArray(o.no) && o.no.indexOf(me) >= 0) { if (o.off) NOSEE[S.id] = 1; end(o.off ? T.offWhy : T.full); if (DS.Online && DS.Online.redraw) DS.Online.redraw(); return; }
    if (o.off === 1) { NOSEE[S.id] = 1; end(T.closed); return; } if (o.off === 3) { end(T.busy); return; } if (o.off === 2) { S.at = Date.now(); if (!S.view) note(T.title0); return; }
    if (o.z === 1) { S.at = Date.now(); S.awayAt = S.awayAt || S.at; note(T.away); return; }
  }
  if (f == null || f === S.lastF) return;
  var P = DS.watchParse(f); S.stat.in++; if (!P) { S.stat.bad++; return; }
  if (P.sq) squadPut(P.sq);
  S.lastF = f; S.at = Date.now(); S.awayAt = 0; if (S.note && !S.askEnd) note('');
  var again = P.S.k !== S.inKey || P.F[P.F.length - 1].t < S.lastT - 3000; S.inKey = P.S.k; if (again) { S.lastT = -1; S.buf = S.buf.slice(-1); }
  P.F.forEach(function (x) { if (x.t <= S.lastT) return; S.lastT = x.t; x.S = P.S; x.fresh = again; again = false; S.buf.push(x); S.stat.fr++; }); if (S.buf.length > 12) S.buf = S.buf.slice(-6);
  if (!S.lastAt) S.play = S.lastT; S.lastAt = perf(); S.doing = P.d; label(P);
}
function label(P) { var S = SEE, t = P.S.name + (P.d === 1 ? ' · ' + T.menu : P.d === 2 ? ' · ' + T.story : ''), el = S.q('.wt-top small'); if (el.textContent !== t) el.textContent = t; }
function watchTick() {
  var S = SEE, k = kd(), now = Date.now(); if (!S || S.hid) return;
  if (!S.ov.isConnected) { stopAll(); return; }
  if (typeof navigator !== 'undefined' && navigator.onLine === false && now - S.at > 8000) { end(T.netOff); return; }
  if (!S.lastAt && now - S.born > W.wait && now - S.at > W.wait) { var sq0 = S.sq || S.pub, nm0 = S.nm; if (sq0) { end('', true); DS.squadOpen(nm0, sq0, '', T.sqLast); } else end(T.noAns); return; }
  if (S.awayAt) { if (now - S.awayAt > W.away) { end(T.gone); return; } }
  else if (S.lastAt && now - S.at > W.lost[k]) { end(T.lost); return; }
  if (k === 'room' && !DS.liveNet.mock() && S.lastAt && !DS.liveOnline(S.id)) { S.goneAt = S.goneAt || now; if (now - S.goneAt > 3500) { end(T.gone); return; } } else S.goneAt = 0;
  if (now - (S.sayAt || 0) > W.ping[k]) say();
  var c = S.q('[data-wv="cheer"]'); if (c) c.disabled = !S.lastAt || now - S.chAt < W.cheerGap;
  if (now > S.ask) { if (!S.askEnd) { S.askEnd = now + W.askWait; note(T.askH, T.askD); A('open'); } else if (now > S.askEnd) end('', true); }
}
// ── 이어 그리기: 장면과 장면 사이를 걸음으로 잇는다 ──
function open(F) {
  var S = SEE, Z = F.S, sim = new DS.Sim({ map: Z.rows, mode: Z.m === 't' ? 'town' : Z.m === 'f' ? 'zone' : 'scn' }), pois = [], decor = Z.dc || [];
  if (Z.zone) {
    Z.zone.pois.forEach(function (p) { if (p.kind === 'visit' || p.kind === 'wivisit') return; var c = {}; for (var k in p) if (k !== 'state' && k !== 'sub') c[k] = p[k]; pois.push(c); if (p.t === 'npc') decor.push({ x: p.x, y: p.y, sprite: p.sprite || 'npc_' + (p.look % 4), flip: p.look % 2 === 1 }); });
  }
  S.us = {}; S.sim = sim; S.key = Z.k; S.evq = [];
  if (!S.view) { S.view = new DS.View(S.q('.wt-cv')); S.view.liveDuel = true; S.view.mtag = 'off'; S.view.drawFieldMarks = function () {}; }      // 내 진행으로 뜨는 길 표지는 그리지 않는다
  F.u.forEach(function (r) { addU(r); });
  S.view.setScene(sim, { rows: Z.rows, theme: Z.theme, seed: Z.seed, pois: pois, decor: decor }); inset(); S.view.snap = true;
}
function inset() { var S = SEE, b = S.q('.wt-bot').getBoundingClientRect(), t = S.q('.wt-top').getBoundingClientRect(), c = S.q('.wt-cv').getBoundingClientRect(), side = b.width < c.width * 0.6; S.view.inset = { top: Math.max(0, t.bottom - c.top), bottom: side ? 0 : Math.max(0, c.bottom - b.top) }; S.view.resize(); S.size = innerWidth + 'x' + innerHeight; }
function addU(r) { var u = {}, k; for (k in r.d) u[k] = r.d[k]; u.x = r.x; u.y = r.y; u.hp = r.hp; u.hpT = r.hp; u.face = r.face; u.aggro = r.aggro; if (u.hero) u.name = SEE.nm; SEE.sim.units.push(u); SEE.sim.byId[u.id] = u; SEE.us[u.id] = u; return u; }
function delU(id) { var S = SEE, u = S.us[id]; if (!u) return; delete S.us[id]; delete S.sim.byId[id]; S.sim.units = S.sim.units.filter(function (x) { return x !== u; }); }
function pathTo(u, x, y) {      // 사이 칸들 (막힌 칸은 돌아갈 수 있으면 돌아간다). 아주 멀면 null: 건너뛴 것으로 본다
  var out = [], cx = u.x, cy = u.y, sim = SEE.sim; if (Math.abs(x - cx) + Math.abs(y - cy) > 11) return null;
  while ((cx !== x || cy !== y) && out.length < 12) { var dx = x - cx, dy = y - cy, a = [cx + Math.sign(dx), cy], b = [cx, cy + Math.sign(dy)], f = !dx ? b : !dy ? a : Math.abs(dx) >= Math.abs(dy) ? a : b, g = f === a ? b : a; if (dx && dy && !sim.pass('foot', f[0], f[1]) && sim.pass('foot', g[0], g[1])) f = g; cx = f[0]; cy = f[1]; out.push(f); }
  return out;
}
function segment(F, from, to) {      // from → to (화면의 때 ms) 동안 F 의 모습이 되어 간다
  var S = SEE, V = S.view, here = {}, D = Math.max(80, to - from), dead = {};
  F.ev.forEach(function (e) { var at = from + D * (e.o / 10); if (e.t === 'die') dead[e.id] = 1; S.evq.push([at, e]); });
  F.u.forEach(function (r) {
    here[r.id] = 1; var u = S.us[r.id];
    if (!u) { u = addU(r); V.vu[u.id] = V.mkVu(u, false); return; }
    if (u.sprite !== r.d.sprite) u.sprite = r.d.sprite; u.hpT = r.hp; u.aggro = r.aggro; u.enh = r.d.enh; u.tier = r.d.tier;
    var last = u.path && u.path.length ? u.path[u.path.length - 1] : [u.x, u.y]; if (last[0] === r.x && last[1] === r.y) { if (!u.path || !u.path.length) u.face = r.face; }
    else { var p = pathTo(u, r.x, r.y), v = V.vu[u.id]; if (!p) { u.path = null; u.x = r.x; u.y = r.y; if (v) { v.x = v.tx = v.fx = r.x + (u.fw - 1) / 2; v.y = v.ty = v.fy = r.y + (u.fh - 1) / 2; v.t = 1; v.alpha = 0.2; } } else { u.path = p; u.stepAt = from; u.stepD = D / p.length; u.faceT = r.face; } }
  });
  Object.keys(S.us).forEach(function (id) { if (!here[id] && !dead[id]) S.evq.push([from, { t: 'die', id: id, flee: true }]); });
  S.sim.combat = F.combat; if (F.foc) { V.focus = F.foc; V.sel = F.foc; }
  S.evq.sort(function (a, b) { return a[0] - b[0]; }); S.segEnd = to;
}
function draw(now) {
  var S = SEE; if (!S) return; S.raf = requestAnimationFrame(draw);
  var dt = Math.min(0.1, Math.max(0, (now - S.last) / 1000)), out = [], k = kd(); S.last = now;
  if (S.hid || !S.lastAt) return;
  try {
    var aim = Math.min(S.lastT, S.lastT - W.delay[k] + (now - S.lastAt)), diff = aim - S.play;
    if (Math.abs(diff) > 5000) S.play = aim; else S.play = Math.min(S.lastT, S.play + dt * 1000 * (1 + Math.max(-0.2, Math.min(0.3, diff / 3000))));
    var F;
    while ((F = S.buf[0]) && (S.t0 == null || S.key !== F.S.k || F.fresh || S.play >= S.t0)) {
      S.buf.shift();
      if (S.t0 == null || S.key !== F.S.k || F.fresh || !S.sim) { open(F); S.t0 = F.t; S.play = Math.min(S.play, F.t); if (F.foc) { S.view.focus = F.foc; S.view.sel = F.foc; } S.sim.combat = F.combat; continue; }
      var a = Math.max(S.t0, F.t - 1500); if (S.play < a) S.play = a; segment(F, a, F.t); S.t0 = F.t;
    }
    if (!S.view) return;
    if (S.size !== innerWidth + 'x' + innerHeight) inset();
    var ids = Object.keys(S.us), i, u;
    for (i = 0; i < ids.length; i++) {
      u = S.us[ids[i]];
      while (u.path && u.path.length && S.play >= u.stepAt) { var p = u.path.shift(); if (p[0] !== u.x) u.face = p[0] < u.x ? -1 : 1; u.x = p[0]; u.y = p[1]; out.push({ t: 'move', id: u.id, x: p[0], y: p[1], dur: u.stepD / 1000 }); u.stepAt += u.stepD; }
      if (S.play >= (S.segEnd || 0) && u.hp !== u.hpT) u.hp = u.hpT;
    }
    var gone = [];
    while (S.evq.length && S.evq[0][0] <= S.play) { var e = S.evq.shift()[1]; u = e.id && S.us[e.id]; if (e.id && !u) continue; if (e.t === 'hit') { u.hp = Math.min(u.hp, u.hpT); } if (e.t === 'die') gone.push(e.id); if (e.t === 'win' || e.t === 'lose') { tip(e.t === 'win' ? T.win : T.lose); continue; } if (e.t === 'cast') (function (q) { setTimeout(function () { if (SEE === S && S.view && S.view.tele) delete S.view.tele[q.tid]; }, q.dur * 1000 + 150); })(e); if (e.t === 'skill' && S.view.tele) delete S.view.tele['c' + e.id.slice(1)]; out.push(e); }
    S.sim.t += dt; S.view.frame(dt, out); gone.forEach(delU);
  } catch (x) { if (DS.loopErr) DS.loopErr(x, 'watch'); }
}
// 시험
DS.watchState = function () { var S = SEE; return S ? { id: S.id, live: !!S.lastAt, key: S.key, zone: S.buf.length, note: S.note || '', place: S.q('.wt-top small').textContent, lag: Math.round(S.lastT - S.play), stat: S.stat, sim: S.sim, view: S.view, us: S.us } : null; };
DS.watchCast = function () { return { on: C.on, who: watchers(), sends: C.sends || 0, refs: C.refs, last: C.fr, key: C.key }; };
DS.watchReset = function () { if (SEE) end('', true); castOff(); NOSEE = {}; DENIED = false; CHEERT = 0; };

// 모양 (쓰는 곳이 이 파일뿐이라 여기에 둔다)
var css = document.createElement('style'); css.id = 'wtCss';
css.textContent = '#onlDock{position:absolute;left:8px;bottom:160px;z-index:20;display:flex;flex-direction:column;align-items:flex-start;gap:6px;max-width:min(260px,70%);pointer-events:none}#onlDock.duel{z-index:46}#onlDock>[hidden]{display:none}' +
  '#wtSeen,#onlChip{display:flex;align-items:center;gap:2px;max-width:100%;color:var(--bone);font:600 13px/18px var(--f-11);text-shadow:0 1px 2px #000}#wtSeen span,#onlChip span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
  '#wtSeen{padding:4px 10px 4px 8px;border-radius:13px;background:rgba(15,13,24,.78);box-shadow:inset 0 0 0 1px rgba(255,255,255,.12)}#wtSeen.ch{color:#ffe0ea;box-shadow:inset 0 0 0 1px rgba(255,160,190,.55);animation:wtPop .3s ease-out}@keyframes wtPop{from{transform:scale(.86)}to{transform:none}}' +
  '#onlChip{pointer-events:auto;min-width:44px;min-height:44px;margin:-6px 0;padding:0;border:0;background:none}#onlChip::before{content:"";position:absolute}#onlChip>span{padding:0}#onlChip{position:relative}#onlChip::before{inset:8px 0;border-radius:14px;background:rgba(15,13,24,.78);box-shadow:inset 0 0 0 1px rgba(255,255,255,.12)}#onlChip>*{position:relative}#onlChip .onl-dot{margin-left:10px}#onlChip>span{padding-right:11px}#onlChip:active::before{filter:brightness(1.5)}' +
  '#app .ov.wtov{align-items:stretch;padding:0;background:#0d0b16;z-index:40}#app .ov.wtov>.sheet{width:100%;max-width:none;height:100%;max-height:100%;margin:0;padding:0;border:0;border-radius:0;background:#0d0b16;box-shadow:none;overflow:hidden;display:block}#app .ov.wtov>.sheet::before,#app .ov.wtov>.sheet::after{display:none}' +
  '.wt-root{position:relative;width:100%;height:100%}.wt-cv{position:absolute;inset:0;width:100%;height:100%}.wt-top{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;gap:4px;padding:max(9px,var(--up-t,env(safe-area-inset-top,0px))) 14px 14px;background:linear-gradient(rgba(10,8,18,.9),rgba(10,8,18,.6) 70%,transparent);pointer-events:none}.wt-top span{min-width:0;display:grid}.wt-top b,.wt-top small{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wt-top b{font-size:var(--fs-l);line-height:21px;color:var(--bone)}.wt-top small{font-size:var(--fs-m);line-height:17px;color:#cfc8dc;min-height:17px}' +
  '.wt-bot{position:absolute;left:0;right:0;bottom:0;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr);gap:8px;padding:14px 12px max(12px,var(--up-b,env(safe-area-inset-bottom,0px)));background:linear-gradient(transparent,rgba(10,8,18,.75) 40%)}.wt-bot .btn{min-height:48px}.wt-bot .btn[disabled]{opacity:.5}' +
  '.wt-tip{position:absolute;left:50%;bottom:calc(84px + var(--up-b,env(safe-area-inset-bottom,0px)));transform:translate(-50%,6px);max-width:calc(100% - 32px);padding:6px 14px;border-radius:15px;background:rgba(15,13,24,.86);color:var(--bone);font-size:var(--fs-m);line-height:18px;opacity:0;transition:opacity .2s,transform .2s;pointer-events:none}.wt-tip.on{opacity:1;transform:translate(-50%,0)}' +
  '.wt-msg{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);width:max-content;max-width:calc(100% - 40px);padding:14px 18px;border-radius:12px;background:rgba(15,13,24,.88);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14);color:var(--bone);text-align:center}.wt-msg[hidden]{display:none}.wt-msg p{margin:0;font-size:var(--fs-l);line-height:1.5}.wt-msg small{display:block;margin-top:2px;color:var(--mute);font-size:var(--fs-m)}.wt-msg div{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}.wt-msg .btn{min-height:44px;padding:0 14px}' +
  '@media (orientation:landscape) and (max-height:560px){.wt-bot{left:auto;width:210px;background:none;padding-left:0}.wt-top{right:auto;max-width:60%;background:none;margin:6px;padding:6px 12px 6px 10px;border-radius:12px;background:rgba(10,8,18,.72)}}' +
  '@media (prefers-reduced-motion:reduce){#wtSeen.ch{animation:none}}';
(document.head || document.documentElement).appendChild(css);
})();






var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (typeof window === 'undefined' || typeof document === 'undefined') return;
DS.WEB_URL = DS.WEB_URL || 'https://minkyuast-cpu.github.io/tenbanners/';      // 공식 주소 — 여기 한 곳
var KEY = (DS.Save && DS.Save.KEY) || 'tenbanners_v2', PRE = KEY + '_preimport', PRE2 = KEY + '_preimport2', PEND = 'tb_mv_pending', OKF = 'tb_mv_ok';      // 4.0: 새 키 (옛 키 tenbanners_v1 은 옛 판의 이주 원본 — 이사도 건드리지 않는다)
function lsCur() { return lsGet(KEY) || (DS.Save && DS.Save.raw ? DS.Save.raw() : null); }      // 지금 진행 (새 키가 없으면 옛 키 — 아직 4.0 으로 읽지 않은 기기)
var URL_MAX = 60000, CODE_MAX = 3000000, ENV_MAX = 4 * 1024 * 1024, DATA_MAX = 3 * 1024 * 1024, FILE_MAX = 3200000;
var WEB = !!(DS.OnlineBE && DS.OnlineBE.name === 'firebase');
var M = DS.Move = { URL_MAX: URL_MAX, web: WEB, noZ: false };


function U() { return DS.ui || {}; }
function G() { return DS.G || {}; }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function toast(m, ms) { try { if (U().toast) U().toast(m, ms); } catch (e) {} }
function snd(k) { try { if (U().A) U().A(k); } catch (e) {} }
function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function lsSet(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
function ssGet(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
function ssSet(k, v) { try { if (v == null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch (e) {} }
function meta() { try { return (DS.Save && DS.Save.meta()) || {}; } catch (e) { return {}; } }
function setMeta(p) { try { if (DS.Save) DS.Save.setMeta(p); } catch (e) {} }
function onl() { return DS.Online || null; }
function ago(t) {
  if (!t) return '';
  var d = Math.max(0, Date.now() - t) / 1000;
  if (d < 60) return '방금'; if (d < 3600) return Math.floor(d / 60) + '분 전'; if (d < 86400) return Math.floor(d / 3600) + '시간 전';
  if (d < 86400 * 30) return Math.floor(d / 86400) + '일 전';
  var D = new Date(t); return D.getFullYear() + '. ' + (D.getMonth() + 1) + '. ' + D.getDate() + '.';
}
function hm(sec) { sec = Math.max(0, Math.round(sec || 0)); var h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60); return h ? h + '시간 ' + m + '분' : m + '분'; }
function kb(n) { return n < 1024 ? n + ' B' : (n / 1024).toFixed(1) + ' KB'; }
function officialHost() { try { return new URL(DS.WEB_URL).hostname; } catch (e) { return 'tenbanners.web.app'; } }

function oldWeb() { if (!WEB) return false; if (M.forceOld) return true; try { return location.protocol === 'https:' && location.hostname !== officialHost(); } catch (e) { return false; } }
function sender() { return !WEB || oldWeb(); }      // 이사 코드를 만들어 내보내는 쪽
function NM() { return WEB ? '공식 주소' : '새 집'; }
function host() { return String(DS.WEB_URL).replace(/^https?:\/\//, '').replace(/\/$/, ''); }
function flush() { try { if (G().save && U().persist) { var o = onl(); if (o) o.mute = true; U().persist(); if (o) o.mute = false; } } catch (e) {} }


function utf8(t) { if (typeof TextEncoder === 'function') return new TextEncoder().encode(t); var s = unescape(encodeURIComponent(t)), u = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; }
function utf8d(u) { if (typeof TextDecoder === 'function') return new TextDecoder('utf-8', { fatal: true }).decode(u); var s = ''; for (var i = 0; i < u.length; i++) s += String.fromCharCode(u[i]); return decodeURIComponent(escape(s)); }
var CT = null;
function crc32(b) {
  if (!CT) { CT = []; for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; CT[n] = c >>> 0; } }
  var x = 0xFFFFFFFF; for (var i = 0; i < b.length; i++) x = CT[(x ^ b[i]) & 255] ^ (x >>> 8);
  return ('0000000' + ((x ^ 0xFFFFFFFF) >>> 0).toString(16)).slice(-8);
}
function b64e(u) { var s = '', CH = 0x8000; for (var i = 0; i < u.length; i += CH) s += String.fromCharCode.apply(null, u.subarray(i, i + CH)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
function b64d(t) { t = t.replace(/-/g, '+').replace(/_/g, '/'); while (t.length % 4) t += '='; var s = atob(t), u = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; }
function canZ() { if (M.noZ || typeof CompressionStream !== 'function' || typeof Response !== 'function' || typeof Blob !== 'function') return false; try { new CompressionStream('deflate-raw'); return true; } catch (e) { return false; } }      // 크로미움 80~102 는 'deflate-raw' 를 모른다 → 무압축
function canUnZ() { if (typeof DecompressionStream !== 'function' || typeof Blob !== 'function') return false; try { new DecompressionStream('deflate-raw'); return true; } catch (e) { return false; } }
function deflate(u) { return new Response(new Blob([u]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer().then(function (b) { return new Uint8Array(b); }); }
function inflate(u, max) {      // 넘치면 끊는다 (압축 폭탄)
  var rd = new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader(), parts = [], n = 0;
  function pump() {
    return rd.read().then(function (r) {
      if (r.done) { var o = new Uint8Array(n), p = 0; parts.forEach(function (c) { o.set(c, p); p += c.length; }); return o; }
      n += r.value.length; if (n > max) { try { rd.cancel(); } catch (e) {} throw { code: 'big' }; }
      parts.push(r.value); return pump();
    });
  }
  return pump();
}


function sumOf(s) {
  if (!s || !s.chars) return null;
  var o = onl(), b = null;
  try { b = o && o.sumOf ? o.sumOf(s) : null; } catch (e) { b = null; }
  if (!b) { var h = s.chars[s.hero] || {}; b = { name: s.name, cls: h.cls, tier: h.L ? DS.tierOfL(h.L) : 1, cleared: Object.keys(s.cleared || {}).length, top: 1, merged: 0, time: +s.time || 0 }; }
  var gn = 0, k; for (k in (s.gear || {})) gn += +s.gear[k] || 0;
  DS.charList(s).forEach(function (c) { if (c.w) gn++; if (c.a) gn++; });
  var lin = s.lin || {};
  b.chars = Object.keys(s.chars).length; b.mercs = (s.mercs || []).length; b.gear = gn; b.gold = +s.gold || 0; b.kills = +s.kills || 0;
  b.ppl = lin.P ? Object.keys(lin.P).length : 0; b.log = Array.isArray(lin.log) ? lin.log.length : 0; b.coffin = s.coffins && s.coffins.list ? s.coffins.list.length : 0;
  return b;
}
M.sumOf = sumOf;
function clsName(cls, tier) { var C = DS.CLASSES && DS.CLASSES[cls]; if (!C) return ''; return (C.tiers && C.tiers[tier - C.start]) || C.name; }
function sameSum(a, b) { if (!a || !b) return false; return Math.abs((a.time || 0) - (b.time || 0)) < 300 && ['name', 'cls', 'tier', 'cleared', 'chars', 'mercs', 'gear', 'gold', 'kills', 'ppl', 'log'].every(function (k) { return a[k] === b[k]; }); }      // 플레이 시간은 마을에 서 있기만 해도 흐른다 (5분 안쪽은 같은 저장)
function box(t, sm, foot) {
  if (!sm) return '<div class="ocol"><b>' + t + '</b><small>저장 없음</small></div>';
  return '<div class="ocol"><b>' + t + '</b><span>' + esc(sm.name) + '</span><small>' + esc(clsName(sm.cls, sm.tier)) + ' · ' + sm.tier + '단</small>' +
    '<small>시나리오 ' + sm.cleared + ' · 합일 ' + (sm.merged || 0) + '</small><small>맹주 1, 사람 ' + sm.mercs + ', 가문 ' + sm.chars + '</small><small>플레이 ' + hm(sm.time) + '</small>' + (foot ? '<small>' + foot + '</small>' : '') + '</div>';
}
function curLocal() { flush(); var raw = lsCur(), s = raw && DS.Save ? DS.Save.peek(raw) : null; return { raw: raw, s: s, sum: sumOf(s) }; }


M.encode = function (raw, o) {
  o = o || {};
  var env = { f: 'tenbanners-move', fv: 1, sv: +DS.SAVE_V || 0, ver: String(DS.VERSION || ''), at: Date.now(), src: WEB ? 'web' : 'claude', h: WEB ? String(location.hostname || '').slice(0, 60) : '', o: o.o === 'cloud' ? 'cloud' : 'local', data: raw };
  var u = utf8(JSON.stringify(env)), c = crc32(u);
  function plain() { return 'TB1j' + c + '.' + b64e(u); }
  if (!canZ()) return Promise.resolve(plain());
  try { return deflate(u).then(function (z) { return 'TB1z' + c + '.' + b64e(z); }, plain); } catch (e) { return Promise.resolve(plain()); }
};

M.clean = function (t) {
  t = String(t == null ? '' : t);
  var i = t.indexOf('TB1'); if (i < 0) return '';
  t = t.slice(i);
  if (/%[0-9A-Fa-f]{2}/.test(t.slice(0, 20000))) { try { t = decodeURIComponent(t); } catch (e) {} }
  var parts = t.split(/\s+/), out = parts[0];
  for (var k = 1; k < parts.length && /^[A-Za-z0-9_-]+$/.test(parts[k]); k++) out += parts[k];
  var m = /^TB1[zj][0-9a-f]{8}\.[A-Za-z0-9_-]+/.exec(out);
  return m ? m[0] : out;
};
var ERR = {
  notcode: '이사 코드가 아닙니다. claude 판의 「저장 가지고 이사하기」에서 만든 코드를 붙여 넣으세요.',
  broken: '코드가 잘렸거나 바뀌었습니다. 처음부터 다시 복사하세요.',
  big: '이사 코드가 너무 큽니다. 이 기기 저장은 그대로입니다.',
  noz: '이 브라우저는 압축된 코드를 풀지 못합니다. 최신 크롬, 사파리 16.4 이상, 파이어폭스로 여세요.',
  newer: '더 새 판에서 만든 저장이라 아직 못 가져옵니다. 코드를 두었다가 잠시 뒤 다시 여세요.',
  unreadable: '저장을 읽지 못했습니다. 이 기기 저장은 그대로입니다.',
  store: '이 기기에 저장하지 못했습니다. 저장 공간을 확인하세요. 지금 진행은 그대로입니다.'
};
M.ERR = ERR;
function fail(code) { return Promise.reject({ code: code }); }
M.decode = function (text) {
  var c = M.clean(text);
  if (!c) return fail('notcode');
  if (c.length > CODE_MAX) return fail('big');
  var m = /^TB1([zj])([0-9a-f]{8})\.([A-Za-z0-9_-]+)$/.exec(c);
  if (!m) return fail(/^TB1/.test(c) ? 'broken' : 'notcode');
  if (m[1] === 'z' && !canUnZ()) return fail('noz');
  var bytes; try { bytes = b64d(m[3]); } catch (e) { return fail('broken'); }
  var p;
  try { p = m[1] === 'z' ? inflate(bytes, ENV_MAX).catch(function (e) { throw { code: e && e.code === 'big' ? 'big' : 'broken' }; }) : Promise.resolve(bytes); } catch (e) { return fail('broken'); }
  return p.then(function (u) {
    if (u.length > ENV_MAX) throw { code: 'big' };
    if (crc32(u) !== m[2]) throw { code: 'broken' };
    var env; try { env = JSON.parse(utf8d(u)); } catch (e) { throw { code: 'broken' }; }
    if (!env || typeof env !== 'object' || env.f !== 'tenbanners-move' || typeof env.data !== 'string') throw { code: 'broken' };
    if (+env.fv > 1) throw { code: 'newer' };
    if (env.data.length > DATA_MAX) throw { code: 'big' };
    if (+env.sv > (+DS.SAVE_V || 0)) throw { code: 'newer' };
    if (DS.Save && DS.Save.newer && DS.Save.newer(env.data)) throw { code: 'newer' };      // 봉투는 옛 판이라도 안의 저장이 더 새 판이면 (peek 은 그런 저장을 null 로 돌려준다)
    if (DS.Save && DS.Save.isOld && DS.Save.isOld(env.data)) return { env: env, raw: env.data, old: true, code: c };      // ㉑ 옛 판 저장: 이어 하지 않고 「새 시대를 연다」 (사람 하나를 데려온다 — 이 기기 저장은 그대로)
    var s = DS.Save && DS.Save.peek(env.data); if (!s) throw { code: 'unreadable' };
    if (s._from > (+DS.SAVE_V || 0)) throw { code: 'newer' };
    return { env: env, raw: env.data, s: s, sum: sumOf(s), from: s._from, code: c };
  });
};


function ov(html, cls) { var o = U().overlay; return o ? o('<div class="result onl-ask mv-ask">' + html + '</div>', 'modal center mv ' + (cls || '')) : null; }
function errBox(code, retry) {
  snd('cancel');
  var q = ov('<h2>가져오지 못했습니다</h2><p>' + esc(ERR[code] || ERR.broken) + '</p>' + (WEB ? '<button class="btn wide" id="mvPasteAgain">이사 코드 붙여넣기</button>' : '') + '<button class="btn gold wide" data-close>확인</button>', 'mverr');
  var b = q && q.querySelector('#mvPasteAgain'); if (b) b.addEventListener('click', function () { q.close(); pasteBox(); });
  return q;
}


var busy = false;
M.importCode = function (text, how) {
  if (busy) return Promise.resolve(false); busy = true;
  return M.decode(text).then(function (r) { busy = false; if (r.old) { ssSet(PEND, null); if (DS.openNewEra) DS.openNewEra(r.raw, !!lsGet(KEY)); return true; } askImport(r, how); return true; }, function (e) { busy = false; ssSet(PEND, null); errBox(e && e.code); if (e && e.code === 'newer') toast(DS.NEWER_MSG, 4200); return false; });
};

function inApp() { try { return /KAKAOTALK|NAVER\(inapp|Instagram|FBAN|FBAV|FB_IAB|Line\/|DaumApps|; wv\)|everytimeApp|Whale\/.*inapp/i.test(navigator.userAgent || ''); } catch (e) { return false; } }
M.inApp = inApp;
function canStore() { try { localStorage.setItem('tb_probe', '1'); localStorage.removeItem('tb_probe'); return true; } catch (e) { return false; } }      // 샌드박스를 물려받은 창이면 여기서 막힌다 (review C-1)
function srcName(env) { return env.src === 'claude' ? 'claude 판' : '예비 주소'; }
function codeOut(code) {      // 이 창에서 가져오지 못할 때 코드를 꺼내 준다 (hash 는 이미 지웠다)
  return '<button class="btn wide" id="mvTake">이사 코드 복사</button><details class="mvraw"><summary>코드 직접 보기</summary><textarea id="mvCode" class="mvta" rows="3" readonly>' + esc(code) + '</textarea></details>';
}
function wireTake(q, code) {
  var b = q.querySelector('#mvTake'), ta = q.querySelector('#mvCode'); if (!b) return;
  b.addEventListener('click', function () { snd('tap'); copyText(code, ta).then(function (ok) { toast(ok ? '복사했습니다. 바깥 브라우저의 설정 → 「이사 코드 붙여넣기」에 넣으세요' : '아래 상자의 코드를 길게 눌러 복사하세요', 4200); }); });
  if (ta) ta.addEventListener('focus', function () { try { ta.select(); } catch (e) {} });
}
function askImport(r, how) {
  if (!canStore()) {
    var q0 = ov('<h2>이 창에는 저장할 수 없습니다</h2><p>주소를 복사해 브라우저에서 직접 연 뒤 설정 → 「이사 코드 붙여넣기」로 가져오세요.</p>' + codeOut(r.code) + '<button class="btn gold wide" data-close>확인</button>', 'mverr');
    if (q0) wireTake(q0, r.code); ssSet(PEND, null); return;
  }
  var cur = curLocal(), o = onl(), env = r.env, old = r.from < (+DS.SAVE_V || 0) || !(r.s && env.data.indexOf('"lin"') >= 0);
  var same = cur.sum && sameSum(cur.sum, r.sum), app = inApp();
  var at = +env.at, okAt = at > 1.6e12 && at < Date.now() + 864e5, ver = /^\d+\.\d+\.\d+$/.test(String(env.ver || '')) ? String(env.ver) : '';
  var made = (env.src === 'claude' ? 'claude 판' : '예비 주소' + (typeof env.h === 'string' && /^[a-z0-9.-]{1,60}$/i.test(env.h) ? ' ' + esc(env.h) : '')) + (ver ? ' v' + ver : '') + (okAt ? ' · ' + ago(at) : '');
  var longer = cur.sum && !same && (cur.sum.time || 0) > (r.sum.time || 0) + 60;
  var cloudNote = o && o.uid && o.cloud && !same ? '<p class="dim">이 계정의 클라우드에도 저장이 있습니다' + (o.cloud.at ? ' (' + ago(o.cloud.at) + ')' : '') + '. 가져온 뒤 올리면 그 저장을 덮어씁니다. 올리기 전에 한 번 더 묻습니다.</p>' : '';
  var html = '<h2>저장 가져오기</h2>' + (app ? '<p class="warn mvapp">앱 안 브라우저입니다. 여기서 가져오면 이 창에만 남고 로그인이 안 될 수 있습니다. 오른쪽 위 ⋯ → 「다른 브라우저로 열기」로 옮긴 뒤 가져오세요.</p>' + codeOut(r.code) : '') + '<div class="ocmp">' + box('가져올 저장', r.sum, made) + box('이 기기', cur.sum, cur.sum ? '지금 진행' : '') + '</div>' +
    (old ? '<p class="dim">옛 판의 저장입니다. 가져오면 v' + esc(DS.VERSION) + ' 에 맞게 고쳐 씁니다.</p>' : '') +
    (same ? '<p>이미 같은 저장입니다.</p>' : cur.sum ? '<p class="warn">이 기기의 진행을 가져올 저장으로 바꿉니다.</p><p class="dim">지금 진행은 백업합니다. 설정 → 「가져오기 되돌리기」로 돌아올 수 있습니다.</p>' : '<p class="dim">' + srcName(env) + '에서 옮겨 온 저장으로 이어 합니다.</p>') +
    (longer ? '<p class="warn">이 기기 쪽 플레이 시간이 더 깁니다. 오래된 코드가 아닌지 보세요.</p>' : '') +
    cloudNote + '<p class="mvwarn">내가 만든 링크나 코드가 아니면 가져오지 마세요.</p>' +
    (same ? '<button class="btn gold wide" id="mvSame">그대로 이어 하기</button>' : '<button class="btn ' + (app ? '' : cur.sum ? 'red' : 'gold') + ' wide" id="mvYes">' + (app ? '그래도 여기서 가져오기' : cur.sum ? '이 기기 진행을 바꾸고 가져오기' : '가져오기') + '</button>') +
    '<button class="btn wide" id="mvNo" data-close>그만두기</button>';
  var q = ov(html, 'mvin'); if (!q) return;
  snd('open'); if (app) wireTake(q, r.code);
  var done = false;
  q.onclose = function () { if (!done) { ssSet(PEND, null); } };
  var y = q.querySelector('#mvYes'), sm = q.querySelector('#mvSame');
  if (y) y.addEventListener('click', function () { if (done) return; done = true; y.disabled = true; snd('ok'); q.close(); doImport(r); });
  if (sm) sm.addEventListener('click', function () {
    if (done) return; done = true; ssSet(PEND, null); q.close(); snd('ok');
    var g = G(); if (!g.running && cur.raw) { var s = DS.Save.read(cur.raw); if (s) { try { U().closeAll(); } catch (e) {} g.save = s; if (DS.Audio && DS.Audio.set) DS.Audio.set({ sfx: s.opt.sfx, bgm: s.opt.bgm }); DS.startGame(); if (DS.showNews) DS.showNews(); } }
  });
}

function sigOf(s, old) { return s ? String(s.name || '') + '#' + s.hero + '#' + (s.lin && (old && s.lin.osur || s.lin.sur) || '') : ''; }      // old: 성이 가문 이름을 따르기 전(2.15.1 전)의 표식
function commit(raw, opt) {
  opt = opt || {};
  var cur = lsCur(), o = onl(), last = meta().mvLast;
  if (opt.backup && cur) {
    var cs = DS.Save.peek(cur), cont = last && lsGet(PRE) && cs && (sigOf(cs) === last.sig || sigOf(cs, 1) === last.sig);      // 지금 진행이 지난번에 가져온 판에서 이어 온 것이면 원래 진행 백업을 지키고 덮지 않는다
    if (!cont) { lsSet(PRE, cur); try { localStorage.removeItem(PRE2); } catch (e) {} }
    else lsSet(PRE2, cur);      // 다시 이사: 원래 진행(PRE)은 지키고, 새 집에서 쌓은 지금 진행도 둘째 칸에 남긴다 — 예전엔 백업 없이 사라졌다 (코드 검토 CR-1)
  }
  var s = null; try { s = DS.Save.peek(raw); } catch (e) { s = null; }
  if (s) {
    var from = s._from; delete s._from;
    if (from < (+DS.SAVE_V || 0)) s.hist = (Array.isArray(s.hist) ? s.hist : []).concat([{ from: from, to: s.v, ver: DS.VERSION }]);

  }
  var pubOff = !!(s && s._pubOff); if (s) delete s._pubOff;
  if (o) o.mute = true;
  var ok = s ? DS.Save.store(s) : false;
  if (o) o.mute = false;
  if (!s || ok === false) { if (cur) lsSet(KEY, cur); else { try { localStorage.removeItem(KEY); } catch (e) {} } return { err: s ? 'store' : 'unreadable' }; }
  if (o) { o.lastRaw = null; o.conflict = o.cloud || null; }
  setMeta({ cloudAt2: 0, mvLast: { at: Date.now(), sig: sigOf(s) } });      // 「아직 클라우드와 맞춘 적 없음」 — 자동 올리기가 묻지 않고 클라우드를 덮지 않게 (review A-4)
  mine = String(Date.now()) + Math.random().toString(36).slice(2, 6);
  lsSet(SIG, mine);      // 같은 주소의 다른 탭에 알린다 (review A-1)
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {}); } catch (e) {}
  return { s: s, pubOff: pubOff };
}

var SIG = 'tenbanners_mv', mine = '';
window.addEventListener('storage', function (e) {
  if (e.key !== SIG || !e.newValue || e.newValue === mine) return;
  try { var g = G(); g.save = null; } catch (x) {}
  try { U().closeAll(); } catch (x) {}
  if (document.querySelector('.tabstale')) return;      // 4.3.0: 「창 둘」 알림이 이미 떠 있으면 겹쳐 띄우지 않는다 (guard.js)
  var q = ov('<h2>다른 탭에서 저장을 바꿨습니다</h2><p>이 탭이 그 저장을 덮지 않게 멈췄습니다.</p><button class="btn gold wide" id="mvReload">새로 고침</button>', 'mvsig');
  if (q) { q.close = function () {}; var b = q.querySelector('#mvReload'); b.addEventListener('click', function () { location.reload(); }); }
});
function relaunch(s, after) {
  var g = G();
  if (!g.running) {
    try { U().closeAll(); } catch (e) {}
    g.save = s; try { if (DS.Audio && DS.Audio.set) DS.Audio.set({ sfx: s.opt.sfx, bgm: s.opt.bgm }); } catch (e) {}
    DS.startGame();
    if (after) after(); else if (DS.showNews) DS.showNews();
  } else { ssSet(OKF, after ? '1' : '2'); g.save = null; location.reload(); }      // 하던 판은 멈추고(덮어쓰기 방지) 새로 올린다
}
function doImport(r) {
  ssSet(PEND, null);
  var src = r.env.src === 'web' ? 'web' : 'claude';
  var res = commit(r.raw, { backup: true, noPub: true });      // 출처 칸은 링크를 만든 쪽이 정하는 값이라 믿지 않는다 — 현황 공개는 늘 끄고 새 집에서 다시 켜게 한다 (코드 검토 CR-2)      // 예비 주소 → 공식 주소는 같은 Firebase 프로젝트·같은 현황이라 동의 대상이 같다 (review H-3)
  if (res.err) { errBox(res.err); return; }
  setMeta({ seenVer: DS.VERSION, mvJust: true, mvIn: { at: Date.now(), src: src } });
  relaunch(res.s, function () { welcome(res.s, src, res.pubOff); });
}
function welcome(s, src, pubOff) {
  var sm = sumOf(s), o = onl(), can = !!(o && o.canWrite && o.canWrite()), fbOn = !!(o && o.st === 'ready'), BE = DS.OnlineBE, acct = '';
  if (!can && fbOn && BE && BE.acctRow) { try { acct = BE.acctRow(o); } catch (e) { acct = ''; } }
  var html = '<h2>' + (src === 'web' ? '공식 주소에' : '새 집에') + ' 옮겨 왔습니다</h2><p>「' + esc(sm.name) + '」 맹주의 진행입니다.</p><p class="dim">맹주 1, 사람 ' + sm.mercs + ', 가문 ' + sm.chars + ', 시나리오 ' + sm.cleared + ', 장비 ' + sm.gear + '</p>' +
    (can ? '<p>브라우저에만 있는 저장은 지워질 수 있습니다. 클라우드에 올려 두면 다른 기기에서도 이어 합니다.</p><button class="btn gold wide" id="mvUp">클라우드에 올리기</button><button class="btn wide" data-close id="mvLater">나중에</button>'
      : (fbOn ? '<p>브라우저에만 있는 저장은 지워질 수 있습니다. 로그인해 클라우드에 올려 두세요.</p>' + (acct ? '<div class="mvacct">' + acct + '</div>' : '') : '') + '<button class="btn ' + (acct ? '' : 'gold ') + 'wide" data-close id="mvLater">' + (acct ? '나중에' : '이어 하기') + '</button>');
  var q = ov(html, 'mvok'); if (!q) { if (DS.showNews) DS.showNews(); return; }
  snd('level');
  var up = false;
  q.onclose = function () { if (up) { try { o.upAsk(); } catch (e) {} } else if (DS.showNews) DS.showNews(); };
  var b = q.querySelector('#mvUp'); if (b) b.addEventListener('click', function () { up = true; b.disabled = true; snd('ok'); q.close(); });
  q.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[data-fb]')) setTimeout(function () { q.close(); }, 0); });      // 로그인 단추는 online_fb.js 가 받는다 — 창만 닫는다
}
function pasteBox() {
  var q = ov('<h2>이사 코드 붙여넣기</h2><p class="dim">「저장 가지고 이사하기」에서 복사한 코드나 링크를 통째로 붙여 넣으세요.</p><textarea id="mvPaste" class="mvta" rows="5" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="TB1…"></textarea>' +
    '<button class="btn gold wide" id="mvRead">읽기</button><button class="btn wide" data-close>그만두기</button>', 'mvpaste');
  if (!q) return;
  var ta = q.querySelector('#mvPaste'), b = q.querySelector('#mvRead');
  b.addEventListener('click', function () { var t = ta.value; if (!t.trim()) { toast('코드를 붙여 넣으세요'); return; } snd('tap'); q.close(); M.importCode(t, 'paste'); });
  setTimeout(function () { try { ta.focus(); } catch (e) {} }, 60);
}
function filePick() {
  var inp = document.createElement('input'); inp.type = 'file'; inp.accept = '.txt,text/plain'; inp.id = 'mvFileIn'; inp.style.display = 'none';
  inp.addEventListener('change', function () {
    var f = inp.files && inp.files[0]; inp.remove(); if (!f) return;
    if (f.size > FILE_MAX) { errBox('big'); return; }
    var rd = new FileReader();
    rd.onload = function () { M.importCode(String(rd.result || ''), 'file'); };
    rd.onerror = function () { errBox('broken'); };
    rd.readAsText(f);
  });
  document.body.appendChild(inp); inp.click();
}
M.pick = filePick; M.paste = pasteBox;
function undoAsk() {
  var slot = lsGet(PRE2) ? PRE2 : PRE, pre = lsGet(slot); if (!pre) { toast('되돌릴 백업이 없습니다'); return; }      // 다시 이사한 경우 바로 앞의 진행(둘째 칸)부터 되돌린다
  var a = DS.Save.peek(pre), cur = curLocal();
  if (!a) { toast('백업을 읽지 못했습니다'); return; }
  var q = ov('<h2>가져오기 되돌리기</h2><div class="ocmp">' + box('가져오기 전', sumOf(a), '백업') + box('지금', cur.sum, '') + '</div><p class="warn">가져오기 전의 진행으로 되돌립니다.</p><p class="dim">지금 진행은 백업으로 옮깁니다. 다시 누르면 또 맞바꿉니다.</p>' +
    '<button class="btn red wide" id="mvUndo">되돌리기</button><button class="btn wide" data-close>그만두기</button>', 'mvundo');
  if (!q) return;
  var b = q.querySelector('#mvUndo');
  b.addEventListener('click', function () {
    b.disabled = true; snd('ok'); q.close();
    var cur2 = lsGet(KEY), res = commit(pre, {});
    if (res.err) { errBox(res.err); return; }
    if (cur2) lsSet(slot, cur2); else { try { localStorage.removeItem(slot); } catch (e) {} }
    if (slot === PRE) setMeta({ mvLast: null, mvJust: false }); else setMeta({ mvJust: false });
    toast('가져오기 전 진행으로 되돌렸습니다');
    relaunch(res.s, null);
  });
}

function takeHash() {
  var h = String(location.hash || '');
  if (h.indexOf('#import=') !== 0) return null;
  try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { try { location.hash = ''; } catch (x) {} }
  var c = h.slice(8);
  return c.length > CODE_MAX + 100 ? 'TB1x' : c;
}
function webBoot() {
  var c = takeHash(); if (c) ssSet(PEND, c);
  function go() {
    var p = ssGet(PEND);
    if (p) { M.importCode(p, 'link'); return; }
    var ok = ssGet(OKF); if (ok) { ssSet(OKF, null); var s = G().save; setTimeout(function () { var cont = document.getElementById('btnCont'); if (ok === '1' && cont) cont.click(); setTimeout(function () { if (G().save && ok === '1') welcome(G().save); else toast('가져오기 전 진행으로 되돌렸습니다'); }, 300); }, 50); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(go, 150); }); else setTimeout(go, 150);
  window.addEventListener('hashchange', function () { var c2 = takeHash(); if (c2) { ssSet(PEND, c2); M.importCode(c2, 'link'); } });
}


function useCap(name) {
  return new Promise(function (res) {
    var C = window.claude; if (!C || typeof C.use !== 'function') { res(null); return; }
    var done = false, t = setTimeout(function () { if (!done) { done = true; res(null); } }, 10000);
    try { Promise.resolve(C.use(name)).then(function (v) { if (!done) { done = true; clearTimeout(t); res(v || null); } }, function () { if (!done) { done = true; clearTimeout(t); res(null); } }); } catch (e) { done = true; clearTimeout(t); res(null); }
  });
}
var dlP = null;
function downloads() { if (!dlP) dlP = useCap('downloads'); return dlP; }
function hasCloud() { var o = onl(); return !!(o && o.uid && o.cloud); }
function fighting() { var g = G(); return !!(g.running && g.sim && g.sim.combat); }

function onlReady() {
  var o = onl(); if (WEB || !o || o.st !== 'wait') return Promise.resolve();
  return new Promise(function (res) { var t0 = Date.now(), iv = setInterval(function () { if (o.st !== 'wait' || Date.now() - t0 > 10500) { clearInterval(iv); res(); } }, 250); });
}
M.open = function () {
  if (fighting()) { snd('cancel'); toast('싸움이 끝난 뒤에 옮기세요', 3200); return; }      // 쓰러진 지휘관이 받는 쪽에서 전사로 확정되지 않게 (review A-7)
  flush();
  var q = ov(U().navTitle('<h2>' + (WEB ? '공식 주소로 옮겨 가기' : '저장 가지고 이사하기') + '</h2>') + '<div id="mvBody" class="mvbody"><p class="dim">저장을 읽는 중…</p></div><button class="btn wide" data-close id="mvClose">닫기</button>', 'mvout');
  if (!q) return;
  snd('open');
  var body = q.querySelector('#mvBody'), o = onl(), lraw = lsGet(KEY);
  if (!WEB && o && o.st === 'wait') body.innerHTML = '<p class="dim">claude 클라우드 저장을 읽는 중…</p>';
  onlReady().then(function () {
    return !WEB && o && o.uid && o.cloudGet ? Promise.race([o.cloudGet(), new Promise(function (r) { setTimeout(function () { r(null); }, 8000); })]) : null;
  }).then(function (c) {
    var noId = !WEB && o && o.st === 'ready' && !o.uid;
    if (!q.isConnected) return;
    var loc = lraw ? DS.Save.peek(lraw) : null, cs = c ? DS.Save.peek(c.raw) : null;
    if (!loc && !cs) {
      body.innerHTML = (WEB && o && o.uid ? '<p>이 기기에는 저장이 없습니다. 공식 주소에서 같은 계정으로 로그인하면 클라우드 저장으로 이어집니다.</p>' : '<p>옮길 저장이 없습니다. ' + NM() + '에서 새로 시작하세요.</p>' + (noId ? '<p class="dim">이 보기에서는 claude 클라우드 저장을 못 읽습니다. 로그인한 상태로 열면 옮길 수 있습니다.</p>' : '')) + '<a class="btn gold wide" id="mvGo" href="' + esc(DS.WEB_URL) + '" target="_blank" rel="noopener">' + NM() + ' 열기 ↗</a>';
      return;
    }
    var cloudNewer = loc && cs && c.raw !== lraw && c.at > (+meta().cloudAt2 || 0) + 1000;
    if (cloudNewer) {
      body.innerHTML = '<p>어느 저장을 옮길까요?</p><div class="ocmp">' + box('이 기기', sumOf(loc), '') + box('claude 클라우드', sumOf(cs), ago(c.at) + ' · 더 새것') + '</div>' +
        '<div class="mvsrc"><button class="btn wide" data-mvsrc="local">이 기기 저장</button><button class="btn gold wide" data-mvsrc="cloud">클라우드 저장</button></div>';
      body.querySelectorAll('[data-mvsrc]').forEach(function (b) { b.addEventListener('click', function () { snd('tap'); var cloud = b.dataset.mvsrc === 'cloud'; build(q, body, cloud ? c.raw : lraw, cloud ? 'cloud' : 'local', cloud ? cs : loc); }); });
      return;
    }
    if (loc) build(q, body, lraw, 'local', loc); else build(q, body, c.raw, 'cloud', cs);
  });
};
function passOn(s) { return !!(s && s.eg && s.eg.pass) || !!(DS.egPassOn && G().save && DS.egPassOn(G().save)); }      // 3.3.0: 스무 해 창 동안은 이사 코드를 만들지 않는다
function build(q, body, raw, from, s) {
  if (passOn(s)) { body.innerHTML = '<p>' + esc((DS.LORE && DS.LORE.gen && DS.LORE.gen.up) || '평화의 창을 닫은 뒤에 올릴 수 있다.') + '</p>'; return; }
  var sm = sumOf(s);
  body.innerHTML = '<p class="dim">이사 코드를 만드는 중…</p>';
  M.encode(raw, { o: from, sum: sm ? { name: sm.name, cls: sm.cls, tier: sm.tier, cleared: sm.cleared } : null }).then(function (code) {
    if (!q.isConnected) return;
    var url = DS.WEB_URL + '#import=' + code, linkOk = url.length <= URL_MAX;
    body.innerHTML = '<div class="ocmp one">' + box(from === 'cloud' ? '옮길 저장 (claude 클라우드)' : '옮길 저장 (이 기기)', sm, '이사 코드 ' + kb(code.length) + (code.charAt(3) === 'j' ? ' · 압축 없음' : '')) + '</div>' +
      (linkOk ? '<a class="btn gold wide" id="mvGo" href="' + esc(url) + '" target="_blank" rel="noopener">' + NM() + '에서 열기 ↗</a><p class="dim">새 탭에 ' + esc(host()) + ' 가 열리면 「가져오기」를 누르세요.</p>'
        : '<p class="warn">저장이 커서 링크로 못 보냅니다. 코드를 복사하거나 파일로 받으세요.</p>') +
      '<button class="btn wide" id="mvCopy">이사 코드 복사</button><button class="btn wide" id="mvFile" hidden>파일로 받기</button>' +
      '<details class="mvraw"><summary>코드 직접 보기</summary><textarea id="mvCode" class="mvta" rows="4" readonly>' + esc(code) + '</textarea></details>' +
      '<p class="dim">링크가 안 열리면 코드를 복사해 ' + esc(host()) + ' → 메뉴 → 설정 → 「이사 코드 붙여넣기」에 넣으세요. 다른 기기로 옮길 때도 같습니다.</p><p class="dim">' + (WEB ? '이 주소의 저장은 지우지 않습니다.' + (onl() && onl().uid ? ' 클라우드 저장은 같은 계정으로 로그인하면 이어집니다.' : '') : '이 판의 저장은 지우지 않습니다.') + '</p>';
    var go = body.querySelector('#mvGo'), cp = body.querySelector('#mvCopy'), fb = body.querySelector('#mvFile'), ta = body.querySelector('#mvCode');
    if (go) go.addEventListener('click', function () { snd('ok'); setMeta({ mvAt: Date.now() }); toast('새 탭이 열리면 「가져오기」를 누르세요', 4200); });
    cp.addEventListener('click', function () {
      snd('tap');
      copyText(code, ta).then(function (ok) {
        if (ok) { setMeta({ mvAt: Date.now() }); toast('복사했습니다. ' + NM() + ' 설정 → 「이사 코드 붙여넣기」에 넣으세요', 4200); }
        else { var d = body.querySelector('.mvraw'); if (d) d.open = true; try { ta.focus(); ta.select(); } catch (e) {} toast('복사가 막혔습니다. 아래 상자의 코드를 길게 눌러 복사하세요', 4200); }
      });
    });
    ta.addEventListener('focus', function () { try { ta.select(); } catch (e) {} });
    downloads().then(function (dl) {
      if (!dl || !q.isConnected) return;
      fb.hidden = false;
      fb.addEventListener('click', function () {
        snd('tap'); var D = new Date(), ymd = D.getFullYear() + ('0' + (D.getMonth() + 1)).slice(-2) + ('0' + D.getDate()).slice(-2);
        Promise.resolve(dl.save({ filename: 'tenbanners-move-' + ymd + '.txt', data: code + '\n\n따끄쎄이버 이사 코드. ' + host() + ' → 메뉴 → 설정 → 「파일에서 불러오기」로 이 파일을 고르세요.\n' }))
          .then(function () { setMeta({ mvAt: Date.now() }); toast('파일로 받았습니다'); }, function (e) { toast(e && e.code === 'declined' ? '받기를 그만두었습니다' : '파일로 받지 못했습니다. 코드를 복사하세요', 3600); });
      });
    });
  });
}
function copyText(t, ta) {
  var p;
  try { p = navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(t) : Promise.reject(); } catch (e) { p = Promise.reject(); }
  return p.then(function () { return true; }, function () {
    try { var d = ta.closest('details'); if (d) d.open = true; ta.focus(); ta.select(); return !!document.execCommand('copy'); } catch (e) { return false; }
  });
}

var cardSig = '';
function lnkName() { return WEB ? '주소 안내' : '새 집 안내'; }
function cardHtml() {
  var at = +meta().mvAt || 0, has, head, body, go, start;
  if (WEB) {      // 예비 주소의 Firebase 판
    var o = onl(), inn = !!(o && o.uid);
    has = !!lsCur();
    head = '공식 주소가 바뀌었습니다';
    body = at ? '이사 링크를 ' + ago(at) + ' 만들었습니다. 공식 주소에서 이어 하세요.' : '공식 주소는 ' + esc(host()) + ' 입니다. 이 주소는 당분간 예비로 둡니다.' +
      (inn ? ' 같은 계정으로 로그인하면 클라우드 저장으로 이어집니다.' : ' 이 기기의 진행은 아래 단추로 가져갑니다.');
    go = '저장 가지고 옮겨 가기'; start = '공식 주소 열기 ↗';
  } else {
    has = !!lsCur() || hasCloud();
    head = '새 집으로 옮겼습니다';
    body = at ? '이사 링크를 ' + ago(at) + ' 만들었습니다. 새 집에서 이어 하세요. 그 뒤 진행도 다시 옮길 수 있습니다.' : '새 주소에서는 구글로 로그인해 휴대폰과 컴퓨터에서 같은 판을 이어 합니다. 이 판도 닫지 않습니다.';
    go = '저장 가지고 이사하기'; start = '새 집에서 시작하기 ↗';
  }
  return '<div id="mvCard" class="mvcard"><button class="mvx" data-mv="hide" aria-label="안내 닫기">✕</button><b>' + head + '</b><p>' + body + '</p>' +
    (has ? '<button class="btn gold wide" id="btnMoveGo" data-mv="open">' + go + '</button><div class="mvmore"><small class="mvurl">' + esc(host()) + '</small><button class="lnk mvlnk" id="btnMoveMore" data-mv="open">다른 방법(코드·파일)</button></div>'
      : '<a class="btn gold wide" id="mvGoNew" href="' + esc(DS.WEB_URL) + '" target="_blank" rel="noopener">' + start + '</a><small class="mvurl">' + esc(host()) + '</small>') + '</div>';
}

var cardCode = { raw: null, code: null };
function cardLink(c) {
  var o = onl(), raw = lsCur(), b = c && c.querySelector('#btnMoveGo'); if (!b || !raw) return;
  if (!WEB && o && (o.st === 'wait' || (o.uid && o.cloud && o.cloud.at > (+meta().cloudAt2 || 0) + 1000))) return;      // 클라우드가 더 새것일 수 있으면 이사 창에서 고르게 한다
  function put(code) {
    var url = DS.WEB_URL + '#import=' + code; if (url.length > URL_MAX || !b.isConnected) return;
    var a = document.createElement('a'); a.className = b.className; a.id = b.id; a.textContent = b.textContent; a.href = url; a.target = '_blank'; a.rel = 'noopener';
    a.addEventListener('click', function () { snd('ok'); setMeta({ mvAt: Date.now() }); toast('새 탭이 열리면 「가져오기」를 누르세요', 4200); setTimeout(card, 400); });
    b.parentNode.replaceChild(a, b);
  }
  if (cardCode.raw === raw && cardCode.code) { put(cardCode.code); return; }
  var s = DS.Save.peek(raw); if (!s || passOn(s)) return;
  M.encode(raw, { o: 'local' }).then(function (code) { cardCode = { raw: raw, code: code }; put(code); });
}
function card() {
  try {
    var el = document.getElementById('s-title'), tb = el && el.querySelector('.title-bottom'); if (!tb) return;
    var c = document.getElementById('mvCard'), l = document.getElementById('btnMove');
    if (!sender()) { if (c) c.remove(); if (l) l.remove(); cardSig = ''; return; }
    var o = onl(), hide = !!meta().mvHide, sig = (hide ? 'h' : 's') + '|' + !!lsGet(KEY) + hasCloud() + !!(o && o.uid) + (o && o.st) + (o && o.cloud ? o.cloud.at : 0) + (meta().mvAt || 0);
    if (sig === cardSig && (hide ? l : c)) return;
    cardSig = sig;
    if (c) c.remove(); if (l) l.remove();
    var nb = document.getElementById('btnNew');
    if (!hide && !WEB && !lsCur() && !hasCloud()) {      // 2.6.1: 옮길 판이 없는 처음 온 분께는 큰 카드 대신 「새로 시작」 아래 한 줄 (하는 일은 같다 — 새 집을 새 탭으로 연다)
      var ln = document.createElement('p'); ln.id = 'mvCard'; ln.className = 'mvline';
      ln.innerHTML = '<a id="mvGoNew" href="' + esc(DS.WEB_URL) + '" target="_blank" rel="noopener">다른 기기에서 하던 판이 있다면 <b>새 집에서 이어 하기 ↗</b></a>';
      if (nb && nb.parentNode === tb) tb.insertBefore(ln, nb.nextSibling); else tb.insertBefore(ln, tb.firstChild);
    } else if (!hide) { var w = document.createElement('div'); w.innerHTML = cardHtml(); var nc = w.firstChild; tb.insertBefore(nc, nb && nb.parentNode === tb ? nb : tb.firstChild); cardLink(nc); }      // 「이어하기」 아래 — 매일 하던 사람이 접힘선 아래로 밀리지 않게 (review F-1)
    else { var tv = tb.querySelector('.tver'); if (tv) { var b = document.createElement('button'); b.id = 'btnMove'; b.className = 'lnk'; b.dataset.mv = 'show'; b.textContent = lnkName(); tv.insertBefore(b, tv.lastChild); } }
  } catch (e) {}
}
M.card = card;
function titleWatch() {
  function watch() {
    var el = document.getElementById('s-title'); if (!el) return;
    if (window.MutationObserver) new MutationObserver(function () { card(); }).observe(el, { childList: true, subtree: true });
    card();
    setInterval(function () { if (!el.hidden) card(); }, 2000);      // 클라우드 상태는 화면을 바꾸지 않고 오기도 한다 (바뀐 게 없으면 card 는 바로 돌아간다)
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(watch, 0); }); else setTimeout(watch, 0);
}


function sendRows() {
  var hide = !!meta().mvHide;
  return (WEB ? '<div class="row"><div class="tx"><b>공식 주소로 옮겨 가기</b><small>' + esc(host()) + ' 로 이 기기의 진행을 가져갑니다. 클라우드 저장은 같은 계정으로 로그인하면 이어집니다.</small></div><button class="btn small gold" data-mv="open" id="btnMoveOpt">옮겨 가기</button></div>'
      : '<div class="row"><div class="tx"><b>새 집으로 옮겼습니다</b><small>' + esc(host()) + ' 로 지금 진행을 가져갑니다. 그곳에서는 구글로 로그인해 클라우드에 저장합니다.</small></div><button class="btn small gold" data-mv="open" id="btnMoveOpt">이사하기</button></div>') +
    '<div class="row"><div class="tx"><b>타이틀 안내 카드</b><small>타이틀 화면의 「' + (WEB ? '공식 주소가 바뀌었습니다' : '새 집으로 옮겼습니다') + '」 안내</small></div><button class="btn small' + (hide ? '' : ' gold') + '" data-mv="card">' + (hide ? '끔' : '켬') + '</button></div>';
}
function optBody() {
  if (!WEB) return sendRows();
  var pre = !!lsGet(PRE);
  return (oldWeb() ? sendRows() : '') +
    '<div class="row"><div class="tx"><b>이사 코드 붙여넣기</b><small>claude 판이나 예비 주소에서 만든 코드로 진행을 가져옵니다. 가져오기 전에 두 저장을 보여 주고 묻습니다.</small></div><button class="btn small" data-mv="paste">붙여넣기</button></div>' +
    '<div class="row"><div class="tx"><b>파일에서 불러오기</b><small>claude 판에서 받은 이사 파일(.txt)을 고릅니다.</small></div><button class="btn small" data-mv="file">파일 고르기</button></div>' +
    (pre ? '<div class="row"><div class="tx"><b>가져오기 되돌리기</b><small>가져오기 전 진행과 지금 진행을 맞바꿉니다.</small></div><button class="btn small" data-mv="undo">되돌리기</button></div>' : '');
}
M.opt = function () { try { return '<h4>' + (WEB ? (oldWeb() ? '저장 옮기기' : '이사해 온 저장') : '새 집으로 이사') + '</h4><div id="mvOpt">' + optBody() + '</div>'; } catch (e) { return ''; } };
function redrawOpt() { var p = document.getElementById('mvOpt'); if (p) p.innerHTML = optBody(); }

document.addEventListener('click', function (e) {
  var t = e.target && e.target.closest ? e.target.closest('[data-mv]') : null; if (!t || t.disabled) return;
  try {
    try { if (DS.Audio && DS.Audio.unlock) DS.Audio.unlock(); } catch (x) {}
    var k = t.dataset.mv;
    if (k === 'open') { snd('tap'); M.open(); return; }
    if (k === 'hide') { snd('cancel'); setMeta({ mvHide: true }); card(); toast('공지사항 옆 「' + lnkName() + '」로 다시 봅니다', 3200); return; }
    if (k === 'show') { snd('tap'); setMeta({ mvHide: false }); card(); return; }
    if (k === 'card') { snd('tap'); setMeta({ mvHide: !meta().mvHide }); redrawOpt(); card(); return; }
    if (k === 'paste') { snd('tap'); pasteBox(); return; }
    if (k === 'file') { snd('tap'); filePick(); return; }
    if (k === 'undo') { snd('tap'); undoAsk(); return; }
  } catch (x) {}
});


try {
  var css = document.createElement('style'); css.id = 'mvCss';
  css.textContent = '.mvcard{position:relative;display:grid;gap:8px;padding:12px 12px 10px;border:1px solid var(--ember2);border-radius:8px;background:linear-gradient(180deg,rgba(240,182,74,.12),rgba(240,182,74,.03)),var(--ink2);text-align:left}' +
    '.mvcard>b{color:var(--ember);font-size:var(--fs-m);font-family:var(--f-11);padding-right:36px}.mvcard p{font-size:var(--fs-m);font-family:var(--f-11);color:var(--bone);margin:0}.mvcard .btn{margin-top:2px}' +
    '.mvcard .mvurl{justify-self:center;font-size:var(--fs-m);font-family:var(--f-11);color:var(--mute)}' +
    '.mvx{position:absolute;top:2px;right:2px;width:40px;height:40px;display:grid;place-items:center;background:none;border:0;color:var(--mute);font-size:var(--fs-m);font-family:var(--f-11);cursor:pointer}' +
    'a.btn{text-decoration:none;box-sizing:border-box}' +
    '.result.mv-ask{gap:10px}.result.mv-ask h2{font-size:var(--fs-x);font-family:var(--f-11);font-weight:700}.result.mv-ask .ocmp.one{grid-template-columns:1fr}.result.mv-ask .mvbody{display:grid;gap:10px;width:100%}' +
    '.result.mv-ask .mvsrc{display:grid;grid-template-columns:1fr 1fr;gap:8px;width:100%}' +
    '.result.mv-ask .mvraw{width:100%;text-align:left;font-size:var(--fs-m);font-family:var(--f-11);color:var(--mute)}.result.mv-ask .mvraw summary{min-height:40px;display:flex;align-items:center;cursor:pointer}' +
    '.mvta{width:100%;box-sizing:border-box;font:12px/1.4 ui-monospace,monospace;color:var(--bone);background:var(--ink);border:1px solid var(--line);border-radius:6px;padding:8px;word-break:break-all;resize:vertical}' +
    '.result.mv-ask .mvwarn{color:var(--bone);font-size:var(--fs-m);font-family:var(--f-11)}.result.mv-ask .mvapp{font-size:var(--fs-m);font-family:var(--f-11)}.result.mv-ask .mvacct{width:100%;text-align:left}' +
    '.mvcard .mvmore{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.mvcard .mvmore .mvurl{justify-self:auto}.mvcard .mvlnk{min-height:40px;padding:0 4px;font-size:var(--fs-m);font-family:var(--f-11);font-weight:400;color:var(--mute)}';
  (document.head || document.documentElement).appendChild(css);
} catch (e) {}

if (WEB) webBoot();
titleWatch();
})();


;document.getElementById('firstLight').parts++;
