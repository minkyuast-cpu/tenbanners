// 「인연 기록」 (bondrecord.js): 지금까지 맺은 인연을 세어 보여 주고, 그 수에 따라 칭호를 준다.
//   보여 주기만 한다. 싸움의 숫자도, 골드도, 저장 칸도 건드리지 않는다.
//   세는 곳: save.wtr (wi_bond.js 가 인연이 처음 맺어질 때 그 열쇠를 차례로 적는 칸). 위인이 떠나도 그 칸은 남으므로 기록도 남는다.
//     새 저장 칸은 없다. 옛 저장은 그 칸이 없으면 0 으로 보인다.
//   칭호: DS.BR_TITLES 의 일곱 걸음. 전체 인연 수(숨은 인연 + 작품 인연 + 단짝 인연)는 표에서 읽는다.
//   화면: 위인 도감 목록 맨 위의 띠 하나 (칭호 · 다음 칭호까지의 가는 막대 · 「인연 n / 전체 m」). 누르면 작은 창이 열린다.
//     숨은 인연은 맺기 전에는 이름을 알려 주지 않는다 (「???」).
//   새 칭호: 인연이 처음 맺어지는 장면이 끝날 때 뜨는 알림 끝에 「새 칭호: 마당발」 한 줄을 붙인다 (wi_bond.js 의 DS.wbShow 가 DS.brUpLine 을 부른다).
//     그 인연이 save.wtr 의 몇째인지로 칭호가 올랐는지 안다. 싸움에서 새로 맺어진 인연만 알리고, 한 번 알리면 지운다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
// n = 그 칭호를 받는 인연의 수. 맨 위 걸음은 전체의 절반쯤이다 (멀지만 닿는다).
var TITLES = DS.BR_TITLES = [
  { n: 1, t: '첫 인연' },
  { n: 3, t: '이웃사촌' },
  { n: 6, t: '마당발' },
  { n: 10, t: '친구 부자' },
  { n: 16, t: '잔칫집' },
  { n: 24, t: '모두의 친구' },
  { n: 40, t: '온 세상 이웃' }
];
var KINDS = [{ k: 'hid', n: '숨은 인연', secret: 1 }, { k: 'work', n: '작품 인연' }, { k: 'duo', n: '단짝 인연' }];
function tableOf(k) { return (k === 'hid' ? DS.WI_BOND : k === 'work' ? DS.WI_WORK : DS.WI_DUO) || []; }
function kindOf(B) { return B.duo ? 'duo' : B.need ? 'work' : 'hid'; }
// 저장에 적힌 열쇠 가운데 지금 표에 있는 것만, 적힌 차례대로 (겹친 것은 한 번)
function keysOf(s) {
  var a = s && Array.isArray(s.wtr) ? s.wtr : [], out = [];
  for (var i = 0; i < a.length; i++) if (typeof a[i] === 'string' && DS.wbByKey && DS.wbByKey(a[i]) && out.indexOf(a[i]) < 0) out.push(a[i]);
  return out;
}
// 인연이 n 개일 때의 칭호 자리 (없으면 -1)
function titleAt(n) { var at = -1; for (var i = 0; i < TITLES.length; i++) if (n >= TITLES[i].n) at = i; return at; }
DS.brTitleAt = titleAt;
// 기록 한 장: 종류마다 맺은 수와 전체, 지금 칭호, 다음 칭호까지 남은 수
DS.brState = function (s) {
  var keys = keysOf(s), got = { hid: 0, work: 0, duo: 0 }, all = 0;
  keys.forEach(function (k) { got[kindOf(DS.wbByKey(k))]++; });
  var kinds = KINDS.map(function (K) { var of = tableOf(K.k).length; all += of; return { k: K.k, n: K.n, got: got[K.k], of: of }; });
  var n = keys.length, at = titleAt(n), next = TITLES[at + 1] || null, lo = at >= 0 ? TITLES[at].n : 0;
  return { n: n, all: all, kinds: kinds, keys: keys, at: at, title: at >= 0 ? TITLES[at].t : '', next: next ? next.t : '', left: next ? next.n - n : 0,
    pct: next ? Math.max(0, Math.min(100, Math.round((n - lo) / (next.n - lo) * 100))) : 100 };
};
// 그 인연이 맺어지면서 칭호가 올랐으면 그 칭호의 이름 (아니면 '')
function raisedBy(s, B) {
  var i = B ? keysOf(s).indexOf(B.k) : -1;
  return i >= 0 && titleAt(i + 1) > titleAt(i) ? TITLES[titleAt(i + 1)].t : '';
}
DS.brRaised = raisedBy;

// ═════════ 화면 (브라우저에서만) ═════════
var U = DS.ui; if (!U || typeof document === 'undefined') return;
var G = DS.G, esc = U.esc;
function sv() { return G && G.save; }
function countTxt(st) { return '인연 ' + st.n + ' / 전체 ' + st.all; }
function barHtml(st) { return '<i class="brbar" aria-hidden="true"><i style="width:' + st.pct + '%"></i></i>'; }

// ── 새 칭호 한 줄 ──
// 싸움에서 새로 맺어진 인연만 적어 둔다 (장면이 없는 조용한 때에는 알림도 없으므로 적지 않는다).
var fresh = {};
var later0 = DS.wbShowLater;
if (later0) DS.wbShowLater = function (list) {
  try { if (!(G.quiet && !DS.wbForce)) (list || []).forEach(function (B) { var t = raisedBy(sv(), B); if (t) fresh[B.k] = t; }); } catch (x) { if (DS.DEBUG) throw x; }
  return later0.apply(this, arguments);
};
// 장면이 끝날 때의 알림 끝에 붙일 말. 한 번 돌려주면 지운다.
DS.brUpLine = function (B) {
  var t = B && Object.prototype.hasOwnProperty.call(fresh, B.k) ? fresh[B.k] : '';
  if (!t) return '';
  delete fresh[B.k];
  try { U.A('star'); } catch (x) {}
  return '. 새 칭호: ' + t;
};

// ── 도감 맨 위의 띠 ──
DS.brStripHtml = function (s) {
  var st = DS.brState(s), name = st.title || '아직 없어요';
  return '<button type="button" class="brstrip' + (st.at >= 0 ? ' on' : '') + (st.next ? '' : ' top') + '" data-brec aria-haspopup="dialog" aria-label="' + esc('인연 기록. 칭호 ' + name + '. ' + countTxt(st)) + '">' +
    '<span class="brt"><small>칭호</small><b>' + esc(name) + '</b></span><span class="brn">' + esc(countTxt(st)) + '</span>' + barHtml(st) + '</button>';
};

// ── 띠를 누르면 열리는 작은 창 ──
function chipsHtml(K, st) {
  var LS = tableOf(K.k), seen = LS.filter(function (B) { return st.keys.indexOf(B.k) >= 0; });
  var h = seen.map(function (B) { return '<span class="on">' + esc(B.n) + '</span>'; }).join('');
  // 숨은 인연은 남은 자리를 「???」 로 보여 준다. 나머지 둘은 도감의 상자에 이미 다 나와 있다.
  if (K.secret) for (var i = seen.length; i < LS.length; i++) h += '<span>???</span>';
  return h || '<small>아직 없어요</small>';
}
function sheetHtml(s) {
  var st = DS.brState(s);
  var tip = st.at < 0 ? '인연을 하나 맺으면 첫 칭호를 받아요.' : st.next ? '다음 칭호 「' + st.next + '」까지 ' + st.left + '개 더' : '가장 높은 칭호예요.';
  return '<header class="sh"><h3>인연 기록</h3><span>' + esc(countTxt(st)) + '</span></header><div class="sb">' +
    '<div class="brpanel' + (st.at >= 0 ? ' on' : '') + '"><div><small>지금 칭호</small><b>' + esc(st.title || '아직 없어요') + '</b></div>' + barHtml(st) + '<p>' + esc(tip) + '</p></div>' +
    '<div class="brcols"><section><h4>칭호</h4><ol class="brsteps">' + TITLES.map(function (T, i) {
      var on = i <= st.at, next = i === st.at + 1;
      return '<li class="' + (on ? 'on' : next ? 'next' : '') + '"><i aria-hidden="true">' + (on ? '✓' : '') + '</i><span><b>' + esc(T.t) + '</b><small>인연 ' + T.n + '개</small>' +
        (next ? '<strong>' + (T.n - st.n) + '개 더</strong>' : '') + '</span></li>';
    }).join('') + '</ol></section>' +
    '<section><h4>맺은 인연</h4><div class="brkinds">' + KINDS.map(function (K, i) {
      var r = st.kinds[i];
      return '<div class="brkind" data-brkind="' + K.k + '"><b>' + K.n + '</b><strong>' + r.got + ' / ' + r.of + '</strong><p>' + chipsHtml(K, st) + '</p></div>';
    }).join('') + '</div></section></div>' +
    '<p class="brhelp">인연은 처음 맺어질 때 한 번 적혀요. 위인이 떠나도 기록은 남아요. 칭호는 모으는 재미예요. 싸움은 달라지지 않아요.</p></div>' +
    '<div class="sfoot"><button class="btn" data-close>닫기</button></div>';
}
DS.brOpen = function (from) {
  var s = sv(); if (!s) return null;
  var old = document.querySelector('.ov.brov:not(.ghost)'); if (old && old.close) old.close();
  var o = U.overlay(sheetHtml(s), 'brov');
  o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', '인연 기록');
  // 닫기 단추와 Esc 로 닫는다. 이 창이 맨 위에 있을 때만 Esc 를 받는다.
  function key(e) {
    if (e.key !== 'Escape' || !o.isConnected) return;
    var all = document.querySelectorAll('.ov:not(.ghost)');
    if (all[all.length - 1] !== o) return;
    e.preventDefault(); e.stopPropagation(); try { U.A('close'); } catch (x) {} o.close();
  }
  document.addEventListener('keydown', key, true);
  o.onclose = function () { document.removeEventListener('keydown', key, true); if (from && from.isConnected) { try { from.focus({ preventScroll: true }); } catch (x) {} } };
  var b = o.querySelector('[data-close]'); if (b) { try { b.focus({ preventScroll: true }); } catch (x) {} }
  return o;
};
document.addEventListener('click', function (e) {
  var b = e.target && e.target.closest && e.target.closest('[data-brec]'); if (!b) return;
  try { U.A('tap'); } catch (x) {}
  DS.brOpen(b);
});
})();
