// 전민 4.3.0 「연승」 (wins.js): 별 셋으로 이긴 판이 잇달아 쌓이면 연승이 오른다. 연승 중에는 그 판의 골드를 조금 더 받는다.
//   규칙은 하나: 별이 세어지는 판(시나리오. 갱도 · 주간 도전 · 마지막 물결은 아니다)을 별 셋으로 이기면 +1,
//   별 둘 이하로 이기거나 지면 0 으로 돌아간다. 물러나기는 바꾸지 않는다 (누가 쓰러지기 전에 물러나는 것도 판단이다).
//   덤: 연승 2부터 판의 골드에 (연승 - 1) × DS.WINS.per %, 가장 많이 DS.WINS.max %. 이긴 그 자리에서 받는다 (game.js onWin, 별을 적은 바로 뒤 · 저장 앞).
//   저장: save.ws = { n: 지금 연승, best: 가장 길었던 연승 }
(function () {
'use strict';
var DS = globalThis.DS = globalThis.DS || {};
var K = DS.WINS = { per: 5, max: 25, from: 2 };
function int(v, hi) { v = Math.round(+v || 0); return v < 0 ? 0 : v > hi ? hi : v; }
function st(sv) { var w = sv.ws; if (!w || typeof w !== 'object' || Array.isArray(w)) w = sv.ws = { n: 0, best: 0 }; w.n = int(w.n, 9999); w.best = Math.max(w.n, int(w.best, 9999)); return w; }
DS.winsFix = function (sv) { if (sv && sv.ws != null) st(sv); };
DS.winsOf = function (sv) { var w = sv && sv.ws; return w && typeof w === 'object' ? int(w.n, 9999) : 0; };
DS.winsBest = function (sv) { var w = sv && sv.ws; return w && typeof w === 'object' ? Math.max(int(w.n, 9999), int(w.best, 9999)) : 0; };
DS.winsPct = function (n) { n = int(n, 9999); return n >= K.from ? Math.min(K.max, (n - K.from + 1) * K.per) : 0; };
// 이긴 자리: stars = 그 판에서 받은 별 (1~3), gold = 그 판의 골드. 돌려주는 것: { n, was, pct, gold, best, up, broke }
DS.winsPut = function (sv, stars, gold) {
  if (!sv) return null;
  var w = st(sv), was = w.n, out = { was: was, n: 0, pct: 0, gold: 0, up: false, broke: 0, rec: false };
  if (+stars >= 3) {
    w.n = was + 1; out.n = w.n; out.up = true; out.pct = DS.winsPct(w.n);
    out.gold = out.pct ? Math.max(0, Math.round((+gold || 0) * out.pct / 100)) : 0;
    if (out.gold) sv.gold = (sv.gold || 0) + out.gold;
    if (w.n > w.best) { w.best = w.n; out.rec = w.n >= K.from; }
  } else { w.n = 0; out.broke = was >= K.from ? was : 0; }
  out.best = w.best;
  return out;
};
DS.winsBreak = function (sv) { if (!sv || sv.ws == null) return 0; var w = st(sv), was = w.n; w.n = 0; return was; };
if (typeof document === 'undefined' || !DS.ui || !DS.G) return;
var U = DS.ui, G = DS.G, esc = U.esc || String, fmtN = U.fmtN || String;
var FLAME = '<svg class="wsf" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M12 2.5c.8 3.5 5.5 5.6 5.5 10.6a5.5 5.5 0 0 1-11 0c0-2.2 1-3.7 2.2-4.8.1 1.9.9 2.8 1.7 2.8C9.9 8 10.4 4.7 12 2.500z"/></svg>';
function countable(s) { return !!(s && !s.stand && DS.starsCount && DS.starsCount(s)); }      // 별이 세어지는 판만 (stars.js 와 같은 잣대)
// 이긴 자리 (game.js onWin: DS.starsAtWin 바로 뒤)
DS.winsAtWin = function (s, out) {
  if (!s || !out || out.ws || !out.star || !G.save) return null;      // out.star = 이 판의 별을 적었다 (stars.js). 없으면 세지 않는 판
  var res = DS.winsPut(G.save, out.star.won, out.gold); if (res) out.ws = res;
  return res;
};
// 진 자리 (game.js onLose)
DS.winsAtLose = function (s) { if (!G.save || !countable(s) || !G.sim || G.sim.mode !== 'scn') return 0; return DS.winsBreak(G.save); };
// 입장 창: 연승 중이면 한 줄
DS.winsGate = function (sv, sc) {
  var n = DS.winsOf(sv); if (!n || !countable(sc)) return '';
  var p = DS.winsPct(n + 1);
  return '<dt>연승</dt><dd class="gwins"><b class="wsn">' + FLAME + n + '</b><small>별 셋으로 이기면 ' + (p ? '골드 +' + p + '%' : '연승 ' + (n + 1)) + '</small></dd>';
};
// 지도 탭의 별 줄 곁
DS.winsTag = function (sv) { var n = DS.winsOf(sv); return n >= K.from ? '<i class="wstag" role="img" aria-label="연승 ' + n + '">' + FLAME + '연승 <b class="num">' + n + '</b></i>' : ''; };
// 결과 창: 별 줄 아래에 연승 한 줄
var sr0 = DS.showResult;
if (sr0) DS.showResult = function (s, out, cb) {
  var r = sr0.apply(this, arguments);
  try {
    var x = out && out.ws; if (!x || (x.n < K.from && !x.broke)) return r;
    var ov = document.querySelectorAll('.ov .result.res2'), box = ov[ov.length - 1], at = box && (box.querySelector('.strl') || box.querySelector('.rhead'));
    if (!at || box.querySelector('.wsl')) return r;
    var html = x.broke ? '<p class="wsl broke"><span>연승이 ' + x.broke + '에서 끊겼다</span></p>'
      : '<p class="wsl' + (x.rec ? ' rec' : '') + '"><b class="wsn">' + FLAME + '연승 <i class="num">' + x.n + '</i></b>' + (x.gold ? '<span>골드 +' + fmtN(x.gold) + '</span>' : '') + (x.rec ? '<em>가장 긴 연승</em>' : '') + '</p>';
    var last = at; while (last.nextElementSibling && /\bstrg\b/.test(last.nextElementSibling.className)) last = last.nextElementSibling;
    last.insertAdjacentHTML('afterend', html);
    if (x.gold) { var gb = document.getElementById('gold'); if (gb && G.save) gb.textContent = fmtN(G.save.gold); }
  } catch (e) { if (DS.DEBUG) throw e; }
  return r;
};
})();
