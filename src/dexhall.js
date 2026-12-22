// 2.26.0 도감소: 도감 다섯 개를 창 하나에서 탭으로 본다 (몬스터 · 전설 · 위인 · 삼합 · 숙적)
//   창은 하나다. 머리 아래 탭 줄, 그 아래에 고른 도감의 속을 그린다. 탭을 누르면 속만 바뀐다 (창을 닫고 열지 않는다).
//   도감마다 그리는 코드는 제 파일 그대로 쓴다: 그 도감을 열 때 U.sheet / U.overlay 를 잠깐 바꿔 끼워, 새 창 대신 이 창 속의 칸(pane)에 그리게 한다.
//   어디서 열든(가방 · 설정 · 삼합 창 · 영웅관의 위인 도감 · 몬스터 도감 속 숙적 줄) 도감소의 그 탭으로 열린다. 이미 열려 있으면 탭만 바꾼다.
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
// 도감 하나를 칸에 그린다: 그 도감의 여는 함수를 부르되, 창을 만드는 두 함수를 잠깐 칸으로 바꿔 끼운다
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
  // 칸마다 손잡이와 내려 본 자리를 함께 둔다. 위인 한 명을 바로 여는 요청은 새로 그린다.
  if (hall.pane) hall.pane.dxTop = sb.scrollTop;
  hall.dxKey = t.k; last = t.k;
  hall.querySelectorAll('.dxt').forEach(function (b) {
    var on = b.dataset.dxt === t.k;
    b.classList.toggle('on', on); b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1;
  });
  if (!cache[t.k] || (args && args.length)) cache[t.k] = host(t, args, hall);
  hall.pane = cache[t.k];
  hall.pane.setAttribute('role', 'tabpanel'); hall.pane.setAttribute('aria-label', t.n);
  // 창에 지금 도감의 이름표(class)를 단다: 예전 창의 이름표(.dex · .mdex · .trio · .nmls · .wiov)로 찾는 코드가 그대로 찾게
  (hall.dxCls || []).forEach(function (c) { hall.classList.remove(c); });
  hall.dxCls = String(hall.pane.dxCls || '').split(/\s+/).filter(function (c) { return c && c !== 'sub' && c !== 'dxhall' && !hall.classList.contains(c); });
  hall.dxCls.forEach(function (c) { hall.classList.add(c); });
  hall.dxTitle = hall.pane.dxTitle || (t.k === 'wi' ? '위인 도감' : '');
  sb.replaceChildren(hall.pane); sb.scrollTop = hall.pane.dxTop || 0;
}
var last = 'mon';
// 도감소 열기: 탭 키 (없으면 지난번에 본 탭). args = 그 도감에 넘길 것 (위인 도감의 위인 id 등)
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
// 옛 문은 모두 도감소의 그 탭으로
TABS.forEach(function (t) { if (raw[t.fn]) DS[t.fn] = function () { return DS.dexHallOpen(t.k, [].slice.call(arguments)); }; });
// 마을 일의 줄 · 부대 탭의 단추
var T = DS.DEXHALL_TXT = { rowN: '도감소', rowSub: '위인과 몬스터 등', link: '도감소', linkSub: '위인과 장비 등' };
var rows0 = DS.ltTownRows, click0 = DS.ltTownClick, links0 = DS.ltLinks;
DS.ltTownRows = function (row, s) { return (rows0 ? rows0.apply(this, arguments) : '') + row('dxh', 'tw_book', T.rowN, T.rowSub); };
DS.ltTownClick = function (k, o) { if (k === 'dxh') { DS.dexHallOpen(); return true; } return click0 ? click0.apply(this, arguments) : false; };
DS.ltLinks = function (s) { return (links0 ? links0.apply(this, arguments) : '') + (s ? '<button class="plk" data-dxhall="1"><b>' + esc(T.link) + '</b><small>' + esc(T.linkSub) + '</small></button>' : ''); };
if (typeof document !== 'undefined') document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-dxhall]'); if (!b) return; if (DS.ui && DS.ui.A) DS.ui.A('tap'); DS.dexHallOpen(); });
})();
