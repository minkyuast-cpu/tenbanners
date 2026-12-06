// 2.26.0 도감소: 흩어져 있던 도감을 한곳에서 탭으로 본다 (몬스터 · 전설 · 위인 · 삼합 · 숙적)
//   도감마다 제 창은 그대로 쓰고, 창 맨 위에 탭 줄을 붙인다. 어디서 열든(가방 · 설정 · 삼합 창 …) 같은 탭 줄이 붙는다.
//   탭을 누르면 지금 도감 창을 닫고 그 도감 창을 연다. 여는 곳: 마을 일의 「도감소」 줄 · 부대 탭의 「도감소」 단추 · DS.dexHallOpen(탭)
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function sv() { return DS.G && DS.G.save; }
function cnt(f) { try { return f(sv()); } catch (x) { return ''; } }
// 탭: 키 · 이름 · 여는 함수 이름 · 셈 (작은 글씨)
var TABS = [
  { k: 'mon', n: '몬스터', fn: 'dexOpen', c: function (s) { var c = DS.dexCount(s); return c.n + '/' + c.of; } },
  { k: 'leg', n: '전설', fn: 'openDex', c: function (s) { var d = DS.legDex(s); return d.filter(function (x) { return x.found; }).length + '/' + d.length; } },
  { k: 'wi', n: '위인', fn: 'wiDexOpen', c: function (s) { var d = DS.wiDex(s); return d.filter(function (r) { return r.st !== 'none'; }).length + '/' + d.length; } },
  { k: 'trio', n: '삼합', fn: 'trioDex', c: function (s) { var k = DS.trioKeys(); return k.filter(function (x) { return DS.trioSeen(s, x); }).length + '/' + k.length; } },
  { k: 'nem', n: '숙적', fn: 'nemOpen', c: function (s) { var c = DS.nemCount(s); return c.live ? c.live + '명' : '없음'; } }
];
DS.DEXHALL = TABS;
var raw = {};
function strip(cur) {
  return '<nav class="dxtab" role="tablist" aria-label="도감소"><b class="dxt0" aria-hidden="true">도감소</b><div class="dxtr">' + TABS.filter(function (t) { return raw[t.fn]; }).map(function (t) {
    var on = t.k === cur;
    return '<button class="dxt' + (on ? ' on' : '') + '" role="tab" aria-selected="' + on + '" data-dxt="' + t.k + '"><b>' + esc(t.n) + '</b><small class="num">' + esc(cnt(t.c)) + '</small></button>';
  }).join('') + '</div></nav>';
}
function put(o, k) {
  if (!o || !o.querySelector) return o;
  var sh = o.querySelector('.sheet'); if (!sh) return o;
  o.classList.add('dxh'); o.dxKey = k;
  var old = sh.querySelector(':scope > .dxtab'); if (old) old.remove();
  sh.insertAdjacentHTML('afterbegin', strip(k));
  var on = sh.querySelector('.dxt.on'); if (on && on.scrollIntoView) { try { on.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } catch (x) {} }
  if (!o.dxWired) {
    o.dxWired = 1;
    o.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-dxt]'); if (!b || !o.contains(b)) return;
      e.stopPropagation();
      var to = b.dataset.dxt; if (to === o.dxKey) return;
      DS.dexHallOpen(to, o);
    });
  }
  return o;
}
TABS.forEach(function (t) {
  var f0 = DS[t.fn]; if (typeof f0 !== 'function') return;
  raw[t.fn] = f0;
  DS[t.fn] = function () { var o = f0.apply(this, arguments); try { put(o, t.k); } catch (x) { if (DS.DEBUG) throw x; } return o; };
});
// 도감소 열기: 탭 키 (없으면 지난번에 본 탭 · 처음이면 몬스터). from = 지금 보던 도감 창 (닫고 바꾼다)
var last = 'mon';
DS.dexHallOpen = function (k, from) {
  var t = TABS.filter(function (x) { return x.k === k && raw[x.fn]; })[0] || TABS.filter(function (x) { return x.k === last && raw[x.fn]; })[0] || TABS.filter(function (x) { return raw[x.fn]; })[0];
  if (!t || !sv()) return null;
  [].slice.call(document.querySelectorAll('.ov.dxh:not(.ghost)')).forEach(function (x) { if (x !== from && x.close) x.close(); });
  if (from && from.close) from.close();
  last = t.k;
  return DS[t.fn]();
};
// 마을 일의 줄 · 부대 탭의 단추
var T = DS.DEXHALL_TXT = { rowN: '도감소', rowSub: '몬스터, 전설, 위인, 삼합, 숙적 도감을 한곳에서', link: '도감소', linkSub: '도감 다섯 개' };
var rows0 = DS.ltTownRows, click0 = DS.ltTownClick, links0 = DS.ltLinks;
DS.ltTownRows = function (row, s) { return (rows0 ? rows0.apply(this, arguments) : '') + row('dxh', 'scroll', T.rowN, T.rowSub); };
DS.ltTownClick = function (k, o) { if (k === 'dxh') { DS.dexHallOpen(); return true; } return click0 ? click0.apply(this, arguments) : false; };
DS.ltLinks = function (s) { return (links0 ? links0.apply(this, arguments) : '') + (s ? '<button class="plk" data-dxhall="1"><b>' + esc(T.link) + '</b><small>' + esc(T.linkSub) + '</small></button>' : ''); };
if (typeof document !== 'undefined') document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-dxhall]'); if (!b) return; if (DS.ui && DS.ui.A) DS.ui.A('tap'); DS.dexHallOpen(); });
})();
