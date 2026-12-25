// 첫 용사의 이름: 새로 시작할 때 적은 이름(save.founder)이 있으면 화면의 「김철수」를 [그 이름]으로 바꿔 보여 준다.
//   글 원본은 그대로 둔다. 이름이 없는 저장(옛 저장, 다른 길로 시작한 판)은 예전과 똑같이 「김철수」다.
//   ① DS.founderText(글, 저장): 이름을 바꾸고 바로 뒤의 조사를 새 이름의 받침에 맞춘다. 꾸밈 없는 글에만 쓴다(HTML 은 쓰는 쪽이 esc 한다)
//   ② 이야기 줄, 마지막 싸움, 줄거리, 싸움터 글자는 글을 내보내는 곳에서 바꾼다 (game.js fill, final.js TX, storytrail.js, drama.js, stage.js, view.js, death.js, reel.js)
//   ④ 화면에 뜬 [이름]은 서막처럼 금빛 굵은 글씨로 감싼다 (5.64.0 · 주인 요청). 글자는 그대로다: <em class="fd-nm">[이름]</em>. 칸을 나누는 그릇(flex · grid)의 맨글자와 단추 안의 글은 감싸지 않는다
//   ③ 나머지 화면 글은 #app 을 지켜보다가 「김철수」가 든 글만 고친다. 공지사항의 옛 기록(.note)은 건드리지 않는다
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var KEY = '김철수';
var CLOSE = '[」』”’"\'\\)\\]]*';      // 이름과 조사 사이에 낄 수 있는 닫는 부호 (「김철수」라고)
var JOSA = '야말로|예요|였|지만|니까|라|다|가|는|를|와|로|야|여|랑|나|든|고|며|면|냐';      // 받침이 없을 때의 꼴. 의, 도, 에게, 한테, 까지, 보다, 만은 받침과 상관없다
var RE = new RegExp(KEY + '(' + CLOSE + ')(' + JOSA + ')?', 'g'), LEAD = new RegExp('^(' + JOSA + ')'), TAIL = new RegExp(KEY + CLOSE + '$');
var memoRaw = null, memoName = '';
function clean(raw) {      // 앞뒤 빈칸과 대괄호를 뺀 이름
  if (raw === memoRaw) return memoName;
  memoRaw = raw; memoName = typeof raw === 'string' ? raw.replace(/[\[\]]/g, '').replace(/\s+/g, ' ').trim() : '';
  return memoName;
}
function cur() { return DS.G && DS.G.save; }
function nameOf(save) { var raw = save && save.founder; return raw ? clean(raw) : ''; }
DS.FOUNDER = KEY;
DS.founderOf = function (save) { return nameOf(save); };
// 마지막 글자의 받침: 0 없음, 1 있음, 2 ㄹ. 한글이 아니면 wi_bond.js 의 jong() 과 같은 셈(숫자는 읽는 소리, 로마자는 받침 없음)
function bat(name) {
  var w = String(name).replace(/[^가-힣ㄱ-ㅎa-zA-Z0-9]+$/, ''), c = w.charCodeAt(w.length - 1), j;
  if (c >= 0xac00 && c <= 0xd7a3) { j = (c - 0xac00) % 28; return !j ? 0 : j === 8 ? 2 : 1; }
  if (c >= 0x3131 && c <= 0x314e) return c === 0x3139 ? 2 : 1;
  var ch = w.charAt(w.length - 1);
  return /[178]/.test(ch) ? 2 : /[036]/.test(ch) ? 1 : 0;
}
DS.founderBat = bat;
// 받침 없는 꼴(p)을 새 이름의 받침(b)에 맞춘다. next 는 조사 바로 뒤 글자: 낱말이 이어지면 조사가 아닐 수 있어 그대로 둔다
function josa(p, next, b) {
  if (!p) return '';
  if (!b) return p;
  var open = !next || !/[가-힣]/.test(next);
  switch (p) {
    case '가': return '이';
    case '는': return '은';
    case '를': return '을';
    case '와': return '과';
    case '랑': return '이랑';
    case '로': return b === 2 ? '로' : '으로';
    case '였': return '이었';
    case '예요': return '이에요';
    case '야말로': case '지만': case '니까': return '이' + p;
    case '라': return open || '고는면니도서며'.indexOf(next) >= 0 ? '이라' : p;
    case '야': return open ? '아' : p;
    case '든': return open || next === '지' || next === '가' ? '이든' : p;
    default: return open ? '이' + p : p;      // 다, 여, 나, 고, 며, 면, 냐
  }
}
function swap(str, tag, b) {
  return str.replace(RE, function (m, mid, p, at, all) { return tag + mid + josa(p, all.charAt(at + m.length), b); });
}
function change(str, n) {
  var tag = '[' + n + ']', b = bat(n);
  if (n.indexOf(KEY) < 0) return swap(str, tag, b);
  return str.split(tag).map(function (part) { return swap(part, tag, b); }).join(tag);      // 적은 이름에 「김철수」가 들었으면 이미 바꾼 자리는 다시 바꾸지 않는다
}
// 저장을 넘기지 않으면 지금 하는 판의 저장을 본다
DS.founderText = function (str, save) {
  var s = arguments.length > 1 ? save : cur();
  if (!s || !s.founder || typeof str !== 'string' || str.indexOf(KEY) < 0) return str;
  var n = nameOf(s);
  return n ? change(str, n) : str;
};
// 글 묶음(배열, 표)을 통째로: 글자만 바꾼 새 묶음을 준다. 이름이 없으면 받은 것을 그대로 돌려준다
DS.founderDeep = function (v, save) {
  var s = arguments.length > 1 ? save : cur();
  if (!nameOf(s)) return v;
  return (function go(x) {
    if (typeof x === 'string') return DS.founderText(x, s);
    if (!x || typeof x !== 'object') return x;
    if (Array.isArray(x)) return x.map(go);
    var p = Object.getPrototypeOf(x), o = p === Object.prototype || p === null ? {} : Object.create(p);
    Object.keys(x).forEach(function (k) { o[k] = go(x[k]); });
    return o;
  })(v);
};

// ── 화면 지켜보기 (브라우저에서만) ──
if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') return;
var ATTR = ['title', 'aria-label', 'data-role'], SEL = ATTR.map(function (a) { return '[' + a + '*="' + KEY + '"]'; }).join(','), INLINE = /^(B|STRONG|EM|I|U|SPAN|MARK|SMALL|A)$/;
var obs = null, seen = '', stat = { hit: 0, run: 0, gild: 0 };
function kept(el) { return !!(el && el.closest && el.closest('.note,[data-founder-keep]')); }      // 공지사항의 옛 기록
function after(t) {      // 이름으로 끝난 글 조각 바로 뒤의 글 조각 (<b>김철수</b>는)
  var n = t.nextSibling;
  if (!n && t.parentNode && INLINE.test(t.parentNode.nodeName)) n = t.parentNode.nextSibling;
  return n && n.nodeType === 3 ? n : null;
}
function fixText(t, s, n) {
  var d = t.data;
  if (d.indexOf(KEY) < 0) return;
  var p = t.parentNode;
  if (!p || p.nodeName === 'SCRIPT' || p.nodeName === 'STYLE' || p.nodeName === 'TEXTAREA' || kept(p)) return;
  var out = change(d, n);
  if (out === d) return;
  var nx = TAIL.test(d) ? after(t) : null;
  t.data = out; stat.hit++;
  if (nx) { var b = bat(n), nd = nx.data, f = nd.replace(LEAD, function (m) { return josa(m, nd.charAt(m.length), b); }); if (f !== nd) nx.data = f; }
}
// [이름]을 금빛으로 감싼다. 글 조각을 이름의 앞 · 이름 · 뒤로 나눈다
var NOWRAP = 'SCRIPT,STYLE,TEXTAREA,OPTION,TITLE,BUTTON,.btn,.fd-nm,.prol-nm,.prolog,[data-founder-plain]';
function gild(t, tag) {
  var at = t.data.indexOf(tag), p = t.parentElement, d;
  if (at < 0 || !p || kept(p) || p.closest(NOWRAP)) return;
  d = getComputedStyle(p).display; if (/flex|grid/.test(d)) { if (t.data.trim() !== tag) return; }
  while (at >= 0) {
    var nm = at ? t.splitText(at) : t, rest = nm.data.length > tag.length ? nm.splitText(tag.length) : null, em = document.createElement('em');
    em.className = 'fd-nm'; nm.parentNode.insertBefore(em, nm); em.appendChild(nm); stat.gild++;
    if (!rest) return; t = rest; at = t.data.indexOf(tag);
  }
}
function gildAll(nd, n) {
  var tag = '[' + n + ']', list = [], w, t;
  if (nd.nodeType === 3) { if (nd.isConnected) gild(nd, tag); return; }
  if (nd.nodeType !== 1 || !nd.isConnected || nd.textContent.indexOf(tag) < 0) return;
  w = document.createTreeWalker(nd, 4, null); while ((t = w.nextNode())) if (t.data.indexOf(tag) >= 0) list.push(t);
  list.forEach(function (x) { gild(x, tag); });
}
function fixAttr(el, a, n) {
  var v = el.getAttribute(a);
  if (!v || v.indexOf(KEY) < 0 || kept(el)) return;
  var out = change(v, n);
  if (out !== v) { el.setAttribute(a, out); stat.hit++; }
}
function scan(nd, s, n) {
  if (nd.nodeType === 3) { if (nd.isConnected) fixText(nd, s, n); return; }
  if (nd.nodeType !== 1 || !nd.isConnected) return;
  var i, list;
  if (nd.textContent.indexOf(KEY) >= 0) {
    var w = document.createTreeWalker(nd, 4, null), t; list = [];
    while ((t = w.nextNode())) if (t.data.indexOf(KEY) >= 0) list.push(t);
    for (i = 0; i < list.length; i++) fixText(list[i], s, n);
  }
  if (nd.hasAttributes()) for (i = 0; i < ATTR.length; i++) fixAttr(nd, ATTR[i], n);
  if (nd.firstElementChild) { list = nd.querySelectorAll(SEL); for (i = 0; i < list.length; i++) for (var j = 0; j < ATTR.length; j++) fixAttr(list[i], ATTR[j], n); }
}
function root() { return document.getElementById('app'); }
function onMut(list) {
  var s = cur();
  if (!s || !s.founder) { seen = ''; return; }      // 이름이 없는 판: 아무것도 하지 않는다
  var n = nameOf(s); if (!n) { seen = ''; return; }
  stat.run++;
  if (seen !== n) { seen = n; var r = root(); if (r) { scan(r, s, n); gildAll(r, n); } }      // 이름이 막 정해졌다: 이미 떠 있는 글도 한 번 훑는다
  else for (var i = 0; i < list.length; i++) {
    var m = list[i];
    if (m.type === 'characterData') { if (m.target.isConnected) { fixText(m.target, s, n); gildAll(m.target, n); } }
    else if (m.type === 'attributes') fixAttr(m.target, m.attributeName, n);
    else for (var j = 0; j < m.addedNodes.length; j++) { scan(m.addedNodes[j], s, n); gildAll(m.addedNodes[j], n); }
  }
  if (obs) obs.takeRecords();      // 내가 고친 것은 다시 보지 않는다
}
function start() {
  var r = root(); if (obs || !r) return;
  obs = new MutationObserver(onMut);
  obs.observe(r, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTR });
}
// 이름을 정한 바로 뒤에 불러도 된다(부르지 않아도 화면이 바뀔 때 스스로 훑는다)
DS.founderSweep = function () { var s = cur(), n = nameOf(s), r = root(); if (!n || !r) return 0; var h = stat.hit; seen = n; scan(r, s, n); gildAll(r, n); if (obs) obs.takeRecords(); return stat.hit - h; };
DS.founderStat = function () { return { on: !!obs, hit: stat.hit, run: stat.run, gild: stat.gild, name: nameOf(cur()) }; };      // 시험용
if (root()) start(); else document.addEventListener('DOMContentLoaded', start);
})();
