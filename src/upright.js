// 세로 그대로 (주인의 말: 「세로고정이 기본이라고」). 휴대폰을 눕혀도 게임은 기기에 대해 늘 세로다.
//   방향 잠금(screen.orientation.lock · phone.js)은 설치한 앱과 전체화면에서만 듣는다. 브라우저 탭, 아이폰, 앱 안의 창에서는 화면이 돌아가 버린다.
//   그래서 화면이 돌아가면 body 를 기기 각도의 반대로 돌려 놓는다. 844×390 이 되어도 게임은 390×844 로 그려진다.
//   · build.js 가 이 파일을 첫 장면(tmpl/first.html) 바로 뒤, 게임보다 앞에 끼운다. 다른 어떤 resize 듣개보다 먼저 듣는다. 첫 그림은 첫 장면 앞의 짧은 줄(tmpl/upright0.js)이 돌려 둔다.
//     그 줄의 조건은 여기 angle · handheld · want 와 같아야 한다. 하나를 고치면 둘 다 고친다
//   · 모양: vh · vw · dvh 와 safe-area 는 build.js(tools/upcss.js)가 var(--vh,1vh) 꼴로 바꿔 둔다. 여기서는 그 값만 넣는다. 세로에서는 넣지 않으니 원래 단위 그대로다.
//   · @media 와 matchMedia 는 돌린 동안만 width 와 height, portrait 와 landscape 를 맞바꿔 놓는다. 값은 그대로 브라우저가 판단한다.
//   · 손가락 자리, 상자 자리, innerWidth 들은 돌린 동안만 게임 쪽 좌표로 바꿔 돌려준다. 세우면 덧댄 것을 모두 떼어 낸다 (세로에서는 듣개 몇 개 말고 하는 일이 없다).
//   게임 코드는 이 일을 몰라도 된다. 새 창을 만들 때도 clientX, getBoundingClientRect, innerHeight, vh 를 그냥 쓴다.
//   시험: DS.upright.fake(90 | 270 | 0 | null) 로 기기 각도를 흉내 낸다 (페이지를 열기 전에는 DS.uprightFake). DS.upright.toScreen(x, y) 는 게임 좌표를 진짜 화면 좌표로.
(function () {
'use strict';
var DS = globalThis.DS = globalThis.DS || {}, w = window, d = document, R = d.documentElement;
var SHORT = 540;      // 화면의 짧은 쪽이 이보다 크면 태블릿으로 보고 그대로 둔다 (글자를 크게 한 휴대폰도 480 안팎이다)
var on = 0, W = 0, H = 0, sx = 0, sy = 0, fake = DS.uprightFake, saved = [], sheets = [], seen = new WeakSet(), eye = null, timer = 0, own = false;

function find(o, k) { for (; o; o = Object.getPrototypeOf(o)) { var p = Object.getOwnPropertyDescriptor(o, k); if (p) return p; } return null; }
var mm = w.matchMedia, gW = find(w, 'innerWidth'), gH = find(w, 'innerHeight');
function realW() { return gW && gW.get ? gW.get.call(w) : R.clientWidth; }
function realH() { return gH && gH.get ? gH.get.call(w) : R.clientHeight; }
// 기기 각도. window.orientation 은 휴대 기기에만 있고 가장 오래됐다. 없으면 screen.orientation 을 본다
function angle() {
  if (fake != null) return fake;
  var a = w.orientation, o = w.screen && screen.orientation;
  if (typeof a !== 'number') a = o && typeof o.angle === 'number' ? o.angle : 0;
  return (a + 360) % 360;
}
function handheld() {
  var s = w.screen; if (!s || Math.min(s.width, s.height) > SHORT) return false;
  try { if (mm && mm.call(w, '(pointer: coarse)').matches) return true; } catch (e) {}
  return typeof w.orientation === 'number' && navigator.maxTouchPoints > 0;      // 펜이 든 휴대폰은 펜을 주된 입력으로 알리기도 한다
}
// 각도만으로 정한다. 세로로 든 채 자판이 올라와 가로로 넓어진 창은 각도가 0 이라 걸리지 않는다.
//   누웠는데도 창이 세로로 길면(화면을 둘로 나눠 쓰는 때) 이미 세로 모양이니 그대로 둔다
function want() { var a = angle(); return (a === 90 || a === 270) && realW() > realH() && handheld() ? a : 0; }

// ── 자리 바꾸기: 진짜 화면 ↔ 게임. 90도면 기기의 위쪽이 화면 왼쪽에, 270도면 오른쪽에 있다 ──
function gx(x, y) { return on === 90 ? H - (y + sy) : y + sy; }
function gy(x, y) { return on === 90 ? x + sx : W - (x + sx); }
function rx(x, y) { return (on === 90 ? y : W - y) - sx; }
function ry(x, y) { return (on === 90 ? H - x : x) - sy; }
function rect(r) {
  var a = on === 90;
  return new DOMRect(a ? H - (r.bottom + sy) : r.top + sy, a ? r.left + sx : W - (r.right + sx), r.height, r.width);
}

// ── 돌린 동안 덧대는 것 ──
function put(o, k, v) { saved.push([o, k, Object.getOwnPropertyDescriptor(o, k)]); try { Object.defineProperty(o, k, v); } catch (e) { saved.pop(); } }
function getter(o, k, f) { var p = Object.getOwnPropertyDescriptor(o, k); put(o, k, { configurable: true, enumerable: p ? p.enumerable : true, get: f, set: p && p.set }); }
function method(o, k, make) { var f = o && o[k]; if (typeof f === 'function') put(o, k, { configurable: true, enumerable: true, writable: true, value: make(f) }); }
function pair(P, a, b, fx, fy) {
  var A = P && Object.getOwnPropertyDescriptor(P, a), B = P && Object.getOwnPropertyDescriptor(P, b); if (!A || !B || !A.get || !B.get) return;
  // 게임이 스스로 만든 이벤트는 이미 게임 좌표다
  getter(P, a, function () { var x = A.get.call(this), y = B.get.call(this); return this.isTrusted === false ? x : fx(x, y); });
  getter(P, b, function () { var x = A.get.call(this), y = B.get.call(this); return this.isTrusted === false ? y : fy(x, y); });
}
function patch() {
  getter(w, 'innerWidth', function () { return H; });
  getter(w, 'innerHeight', function () { return W; });
  getter(R, 'clientWidth', function () { return H; });
  getter(R, 'clientHeight', function () { return W; });
  var V = w.VisualViewport && VisualViewport.prototype;
  if (V) {
    var vw = find(V, 'width').get, vh = find(V, 'height').get;
    pair(V, 'width', 'height', function (x, y) { return y; }, function (x) { return x; });
    pair(V, 'offsetLeft', 'offsetTop', function (x, y) { return on === 90 ? H - y - vh.call(this) : y; }, function (x) { return on === 90 ? x : W - x - vw.call(this); });
  }
  // pageX 는 스크롤이 이미 들어 있다. 게임 쪽에서는 화면이 스크롤되는 일이 없으니 clientX 와 같은 값으로 돌려준다
  function px(x, y) { return gx(x - sx, y - sy); } function py(x, y) { return gy(x - sx, y - sy); }
  [w.MouseEvent, w.PointerEvent, w.Touch].forEach(function (C) {
    var P = C && C.prototype; if (!P) return;
    pair(P, 'clientX', 'clientY', gx, gy); pair(P, 'x', 'y', gx, gy); pair(P, 'pageX', 'pageY', px, py);
    pair(P, 'movementX', 'movementY', function (x, y) { return on === 90 ? -y : y; }, function (x) { return on === 90 ? x : -x; });
  });
  [w.Element, w.Range].forEach(function (C) {
    method(C && C.prototype, 'getBoundingClientRect', function (f) { return function () { return rect(f.call(this)); }; });
    method(C && C.prototype, 'getClientRects', function (f) { return function () { var a = Array.prototype.map.call(f.call(this), rect); a.item = function (i) { return a[i] || null; }; return a; }; });
  });
  ['elementFromPoint', 'elementsFromPoint'].forEach(function (k) {
    method(Document.prototype, k, function (f) { return function (x, y) { return f.call(this, rx(x, y), ry(x, y)); }; });
  });
  put(w, 'matchMedia', { configurable: true, enumerable: true, writable: true, value: function (q) { return mm.call(w, turned(String(q))); } });
}
function unpatch() { while (saved.length) { var s = saved.pop(); if (s[2]) Object.defineProperty(s[0], s[1], s[2]); else delete s[0][s[1]]; } }

// ── @media: 돌린 동안은 게임의 너비가 화면의 높이다. 조건의 이름만 맞바꾸면 값은 브라우저가 제대로 판단한다 ──
function turned(q) {
  return q.replace(/(min-|max-)?(device-)?aspect-ratio\s*:\s*([\d.]+)(?:\s*\/\s*([\d.]+))?|\b(width|height|portrait|landscape)\b/g, function (m, mn, dv, a, b, k) {
    if (k) return k === 'width' ? 'height' : k === 'height' ? 'width' : k === 'portrait' ? 'landscape' : 'portrait';
    return (mn === 'min-' ? 'max-' : mn === 'max-' ? 'min-' : '') + (dv || '') + 'aspect-ratio:' + (b || 1) + '/' + a;
  });
}
function walk(rules, out) {
  for (var i = 0; i < rules.length; i++) {
    var r = rules[i]; if (r.type === 1 || r.type === 5 || r.type === 7) continue;      // 보통 규칙 · 글꼴 · 키프레임
    if (r.media) { var t = r.media.mediaText, s = turned(t); if (s !== t) out.push([r.media, t, s]); }
    if (r.cssRules) walk(r.cssRules, out);
  }
}
function scan() {      // 아직 못 본 스타일만 읽는다
  for (var i = 0, L = d.styleSheets; i < L.length; i++) {
    var sh = L[i], rules = null; if (seen.has(sh)) continue;
    try { rules = sh.cssRules; } catch (e) { continue; }
    if (!rules) continue; seen.add(sh);
    var out = []; walk(rules, out); if (!out.length) continue;
    sheets.push({ sh: sh, a: out }); if (on) flip(out, 2);
  }
}
function flip(a, k) { a.forEach(function (m) { m[0].mediaText = m[k]; }); }
function media(yes) {
  sheets = sheets.filter(function (s) { return s.sh.ownerNode && s.sh.ownerNode.isConnected; });      // 떼어 낸 스타일은 잊는다 (다시 붙이면 새 표가 된다)
  sheets.forEach(function (s) { flip(s.a, yes ? 2 : 1); });
  if (eye) { eye.disconnect(); eye = null; }
  if (!yes) return;
  scan();
  eye = new MutationObserver(function (recs) {      // 돌아가 있는 동안 창이 새 스타일을 달고 오면 그것도 바꾼다
    if (d.readyState === 'loading') { scan(); return; }
    for (var i = 0; i < recs.length; i++) for (var j = 0, n = recs[i].addedNodes; j < n.length; j++) {
      var e = n[j]; if (e.nodeType === 1 && (e.nodeName === 'STYLE' || e.nodeName === 'LINK' || (e.firstElementChild && e.querySelector('style')))) { scan(); return; }
    }
  });
  eye.observe(R, { childList: true, subtree: true });
}

// ── 크로미움만의 흠 두 가지를 메운다 (돌아가 있는 동안에만 듣는다) ──
//   ① 한쪽으로만 밀리는 칸(overflow-x:auto; overflow-y:hidden 들)은 돌려 놓으면 손가락으로 밀리지 않는다: 밀 수 있는 축을 돌리기 전의 화면 축으로 따진다. 그런 칸만 여기서 손으로 민다
//   ② 당기는 막대(input range)는 화면의 위아래로 끄는 손을 스크롤로 보고 놓아 버린다
var blink = /Chrome\/|Chromium\//.test(navigator.userAgent), pull = null, glide = null, ptr = 0, slide = null;
function room(e, x, d) { var n = x ? e.scrollLeft : e.scrollTop, m = x ? e.scrollWidth - e.clientWidth : e.scrollHeight - e.clientHeight; return m > 1 && (d > 0 ? n > .5 : n < m - .5); }
// 이 손가락이 밀 칸. 브라우저가 스스로 밀 수 있는 칸이면 null
function oneWay(t, x, d) {
  var phys = x ? 'pan-y' : 'pan-x', e = t, c, ta;      // 게임의 가로는 화면의 세로다
  for (; e && e !== document.body && e.nodeType === 1; e = e.parentElement) {
    c = getComputedStyle(e); ta = c.touchAction; if (ta !== 'auto' && ta !== 'manipulation' && ta.indexOf(phys) < 0) return null;
    if (/auto|scroll/.test(x ? c.overflowX : c.overflowY)) {
      if (room(e, x, d)) return (x ? c.overflowY : c.overflowX) === 'hidden' ? e : null;
      if ((x ? c.overscrollBehaviorX : c.overscrollBehaviorY) !== 'auto') return null;
    }
  }
  return null;
}
function tStart(e) {
  var t = e.touches[0]; if (glide) { glide.scrollTo({ left: glide.scrollLeft, top: glide.scrollTop, behavior: 'instant' }); glide = null; }
  tEnd(); pull = e.touches.length === 1 ? { t: e.target, x: t.clientX, y: t.clientY, lx: t.clientX, ly: t.clientY, at: e.timeStamp, v: 0 } : null;
}
function tMove(e) {
  var p = pull, t = e.touches[0], x, y, g, dt; if (!p || e.touches.length !== 1) return; x = t.clientX; y = t.clientY;
  if (!p.e) {
    if (Math.abs(x - p.x) + Math.abs(y - p.y) < 3) return;
    p.h = Math.abs(x - p.x) > Math.abs(y - p.y); p.e = oneWay(p.t, p.h, p.h ? x - p.x : y - p.y);
    if (!p.e || !e.cancelable) { pull = null; return; }
    p.snap = p.e.style.scrollSnapType; p.e.style.scrollSnapType = 'none';
    p.t.dispatchEvent(new PointerEvent('pointercancel', { bubbles: true, pointerId: ptr, pointerType: 'touch' }));      // 브라우저가 밀 때처럼, 누르던 것은 그만둔다
  }
  e.preventDefault(); g = p.h ? x - p.lx : y - p.ly; dt = Math.max(1, e.timeStamp - p.at); p.e[p.h ? 'scrollLeft' : 'scrollTop'] -= g;
  p.v = .7 * g / dt + .3 * p.v; p.lx = x; p.ly = y; p.at = e.timeStamp;
}
function tEnd(e) {
  var p = pull, o; pull = null; if (!p || !p.e) return; p.e.style.scrollSnapType = p.snap;
  o = { behavior: 'smooth' }; o[p.h ? 'left' : 'top'] = p.e[p.h ? 'scrollLeft' : 'scrollTop'] - (e && e.timeStamp - p.at < 80 ? p.v * 260 : 0);
  glide = p.e; p.e.scrollTo(o);      // 놓은 뒤의 미끄러짐과 칸 맞춤은 브라우저의 부드러운 스크롤에 맡긴다
}
function drag(e) {
  if (e.type === 'pointerdown') { ptr = e.pointerId; slide = e.isTrusted && e.target.type === 'range' && !e.target.disabled ? e.target : null; }
  var s = slide; if (!s || e.pointerId !== ptr) return;
  if (e.type === 'pointermove') {
    var r = s.getBoundingClientRect(), a = +s.min || 0, b = s.max === '' ? 100 : +s.max, old = s.value;
    s.value = a + (b - a) * Math.max(0, Math.min(1, (e.clientX - r.left - 8) / Math.max(1, r.width - 16)));
    if (s.value !== old) s.dispatchEvent(new Event('input', { bubbles: true }));
  } else if (e.type !== 'pointerdown') { slide = null; s.dispatchEvent(new Event('change', { bubbles: true })); }
}
function hands(yes) {
  if (!blink) return; var f = yes ? 'addEventListener' : 'removeEventListener', o = { capture: true, passive: false };
  tEnd(); slide = null;
  w[f]('touchstart', tStart, { capture: true, passive: true }); w[f]('touchmove', tMove, o); w[f]('touchend', tEnd, true); w[f]('touchcancel', tEnd, true);
  ['pointerdown', 'pointermove', 'pointerup', 'pointercancel'].forEach(function (k) { w[f](k, drag, true); });
}

// ── 돌리고 되돌리기 ──
function typing() { var f = d.activeElement; return !!f && (/^(INPUT|TEXTAREA)$/.test(f.nodeName) || f.isContentEditable); }
function apply(ev) {
  if (own) return;
  var a = want(), nw = realW(), nh = realH(), was = on;
  if (a && a === was) {
    if (zoomed()) return;      // 손가락으로 키워 보는 중이면 크기를 믿지 않는다
    if (typing() && nw === W && nh < H) nh = H;      // 누운 채로 자판이 올라왔다: 게임의 너비를 줄이지 않는다
    if (nw === W && nh === H) return;
  }
  if (!a && !was && !R.hasAttribute('data-turn')) return;      // 첫 줄(upright0.js)이 돌려 둔 뒤 그새 세웠으면 아래에서 걷는다
  on = a; W = nw; H = nh; scrolled();
  var s = R.style;
  if (a) {
    R.setAttribute('data-turn', a);
    s.setProperty('--up-w', H + 'px'); s.setProperty('--up-h', W + 'px'); s.setProperty('--vw', H / 100 + 'px'); s.setProperty('--vh', W / 100 + 'px');
    if (!was) patch();
  } else {
    unpatch(); R.removeAttribute('data-turn');
    ['--up-w', '--up-h', '--vw', '--vh'].forEach(function (k) { s.removeProperty(k); });
    if (!s.length) R.removeAttribute('style');
  }
  if (!a !== !was) { media(!!a); hands(!!a); }
  // 브라우저의 resize 를 듣고 온 것이면 게임의 듣개가 이어서 듣는다. 아니면 알려 준다
  if (!(ev && ev.type === 'resize')) { own = true; try { w.dispatchEvent(new Event('resize')); } finally { own = false; } }
}
function zoomed() { var p = w.visualViewport; return !!p && Math.abs(p.scale - 1) > .02; }
function scrolled() { sx = w.pageXOffset || 0; sy = w.pageYOffset || 0; }
// 각도와 창의 크기는 기기마다 다른 때에 바뀐다. 둘이 맞을 때 바로 돌리고, 어긋나 있으면 조금 기다린다
function turn() {
  clearTimeout(timer);
  if (want() || !on || realW() <= realH()) apply();
  timer = setTimeout(function () { apply(); timer = setTimeout(apply, 600); }, 350);
}
w.addEventListener('resize', apply, true);
w.addEventListener('orientationchange', turn, true);
try { screen.orientation.addEventListener('change', turn); } catch (e) {}
w.addEventListener('pageshow', turn);
d.addEventListener('visibilitychange', function () { if (!d.hidden) turn(); });
w.addEventListener('scroll', function (e) { if (on && (e.target === d || e.target === d.body)) { scrolled(); if (!typing()) home(); } }, true);
d.addEventListener('focusout', function () { if (on) setTimeout(function () { if (on && !typing()) { home(); apply(); } }, 250); });
// 글 칸을 보여 주려고 브라우저가 밀어 둔 화면을 제자리로
function home() { if (w.pageXOffset || w.pageYOffset) w.scrollTo(0, 0); if (d.body.scrollTop || d.body.scrollLeft) d.body.scrollTop = d.body.scrollLeft = 0; scrolled(); }

DS.upright = {
  on: function () { return on; },
  fake: function (a) { fake = a; apply(); },
  size: function () { return [realW(), realH()]; },
  toScreen: function (x, y) { return on ? [rx(x, y), ry(x, y)] : [x, y]; },
  query: turned
};
apply();
})();
