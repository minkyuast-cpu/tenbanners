// 전민 4.2.0 「별 모으기」 (stars.js): 결과 창의 별 셋을 남긴다. 싸움의 규칙은 바뀌지 않는다.
//   별은 예전 그대로: 아무도 잃지 않으면 셋, 가문원을 잃으면 둘, 가주나 맹주가 떠나면 하나 (ui.js 의 결과 창이 센다).
//   시나리오마다 가장 좋았던 별을 저장한다: save.stars = { 시나리오 번호: 1~3 }. 깬 적이 있는 판은 적어도 하나.
//   모은 별이 DS.STARS.steps 의 수에 닿으면 그 자리에서 보상 (한 번만: save.starPaid = 받은 단계 수).
//   갱도는 세지 않는다. 다음 세대의 장이 만든 판(s.gen)은 같은 번호의 판으로 센다.
//   이미 닿은 단계의 선물은 지도 탭의 「선물 받기」로도 받는다 (옛 저장: 깬 판을 별 하나로 세면 처음부터 닿아 있을 수 있다).
(function () {
'use strict';
var DS = globalThis.DS = globalThis.DS || {};
var K = DS.STARS = {
  per: 3,
  steps: [{ n: 10, tk: 1, gold: 3000 }, { n: 20, tk: 1, gold: 6000 }, { n: 30, tk: 1, gold: 10000 }, { n: 45, tk: 2, gold: 20000 }, { n: 60, tk: 2, gold: 40000 }, { n: 75, tk: 2, gold: 70000 }, { n: 90, tk: 3, gold: 150000 }],
  why: { 3: '아무도 잃지 않았다', 2: '쓰러진 사람이 있다', 1: '떠난 이가 있다' }
};
function own(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
function okId(id) { var s = DS.scn ? DS.scn(+id) : null; return !!(s && !s.pit && !s.gen && +s.id === +id); }
function cl(n) { n = Math.round(+n || 0); return n < 0 ? 0 : n > K.per ? K.per : n; }
// 읽기만 한다 (저장을 바꾸지 않는다): 이상한 값은 버리고, 깬 판은 적어도 별 하나
function view(sv) {
  var out = {}, k; if (!sv) return out;
  var st = sv.stars;
  if (st && typeof st === 'object' && !Array.isArray(st)) for (k in st) if (own(st, k) && String(+k) === k && okId(k) && cl(st[k]) > 0) out[+k] = cl(st[k]);      // 4.3.2: 반듯한 번호만 (「01」 · 「1e1」 · 「 5」 같은 열쇠가 다른 판의 별로 읽히던 것)
  if (sv.cleared && typeof sv.cleared === 'object') for (k in sv.cleared) if (own(sv.cleared, k) && String(+k) === k && sv.cleared[k] > 0 && okId(k) && !out[+k]) out[+k] = 1;
  return out;
}
function paid(sv) { var max = K.steps.length, p = Math.round(+(sv && sv.starPaid) || 0); return p < 0 ? 0 : p > max ? max : p; }
// 저장을 고친다 (불러올 때 · 별을 적을 때만)
DS.starsFix = function (sv) { if (!sv) return {}; sv.stars = view(sv); sv.starPaid = paid(sv); return sv.stars; };
DS.starsCount = function (sc) { return !!(sc && !sc.pit && okId(sc.id)); };      // 별이 세어지는 판인가 (wins.js 도 이 잣대를 쓴다)
DS.starsOf = function (sv, id) { return view(sv)[+id] || 0; };
DS.starsTotal = function (sv) { var st = view(sv), n = 0, k; for (k in st) n += st[k]; return n; };
DS.starsMax = function () { var n = 0; (DS.SCENARIOS || []).forEach(function (s) { if (s && !s.pit && !s.gen) n++; }); return n * K.per; };
DS.starsNext = function (sv) { return K.steps[paid(sv)] || null; };
// 별을 적는다. 돌려주는 것: { prev, now, total, max, got: [받은 단계], next }
DS.starPut = function (sv, id, n) {
  n = cl(n); if (!sv || !okId(id) || !n) return null;
  var st = DS.starsFix(sv), prev = st[+id] || 0; if (n > prev) st[+id] = n;
  var total = DS.starsTotal(sv), got = [];
  while (sv.starPaid < K.steps.length && total >= K.steps[sv.starPaid].n) {
    var s = K.steps[sv.starPaid]; sv.starPaid++;
    sv.tickets = (sv.tickets || 0) + s.tk; sv.gold = (sv.gold || 0) + s.gold; got.push(s);
  }
  return { prev: prev, now: Math.max(prev, n), won: n, total: total, max: DS.starsMax(), got: got, next: K.steps[sv.starPaid] || null };
};
// 대가 끊겨 처음부터 다시 걸을 때 깬 판의 기록이 비워진다: 그 앞에 별을 저장에 적어 둔다 (예전: 아직 적지 않은 옛 저장은 별이 0 이 되었다)
var lr0 = DS.lapseRestart;
if (lr0) DS.lapseRestart = function (save) { try { if (save) DS.starsFix(save); } catch (x) {} return lr0.apply(this, arguments); };
if (typeof document === 'undefined' || !DS.ui || !DS.G) return;
var U = DS.ui, G = DS.G, esc = U.esc || String, fmtN = U.fmtN || String;
function ic(n, sz) { return U.svg ? U.svg(n, sz) : ''; }
function starRow(n, sz) { var h = ''; for (var i = 0; i < K.per; i++) h += '<i class="stm' + (i < n ? '' : ' off') + '">' + ic('star', sz || 12) + '</i>'; return h; }
// 지도 탭: 끝낸 판의 꼬리표 · 머리 줄
DS.starsTag = function (sv, id) { var n = DS.starsOf(sv, id); return n ? '<i class="mt stars' + (n >= K.per ? ' all' : '') + '" role="img" aria-label="별 ' + n + '개">' + starRow(n, 12) + '</i>' : ''; };
// 4.3.0 「별의 길」: 선물 일곱 칸이 한 줄에 선다. 받은 칸은 표시, 닿은 칸은 빛난다
function track(t, pd) {
  var max = DS.starsMax() || 1, h = '<span class="mst-track" role="img" aria-label="선물 ' + K.steps.length + '칸 가운데 ' + pd + '칸 받음"><i class="mst-bar"><u style="width:' + Math.min(100, Math.round(t / max * 1000) / 10) + '%"></u></i>';
  K.steps.forEach(function (st, i) { h += '<i class="mst-n' + (i < pd ? ' got' : t >= st.n ? ' due' : '') + '" style="left:' + Math.round(st.n / max * 1000) / 10 + '%">' + (i < pd ? ic('check', 10) : st.n) + '</i>'; });
  return h + '</span>';
}
// 4.3.1: 지금 받을 수 있는 단계를 모두 더한 것 (단추 옆에 무엇을 받는지 보여 준다)
function dueSum(sv, t) { var o = { tk: 0, gold: 0 }, i; for (i = paid(sv); i < K.steps.length && t >= K.steps[i].n; i++) { o.tk += K.steps[i].tk; o.gold += K.steps[i].gold; } return o; }
DS.starsLine = function (sv) {
  var t = DS.starsTotal(sv), nx = DS.starsNext(sv), due = !!nx && t >= nx.n;
  return '<span class="mstars' + (due ? ' due' : '') + '"><span class="mst-h"><i class="stm">' + ic('star', 14) + '</i>모은 별 <b class="num">' + t + '</b> / ' + DS.starsMax() + (DS.winsTag ? DS.winsTag(sv) : '') + '</span>' + track(t, paid(sv)) +
    (due ? '<button type="button" class="stclaim" data-starclaim>선물 받기</button><small class="stwhat">' + rewardText(dueSum(sv, t)) + '</small>' : nx ? '<small>' + nx.n + '개에 ' + rewardText(nx) + '</small>' : '<small>모두 받았다</small>') + '</span>';
};
// 이미 닿은 단계의 선물을 받는다 (별은 바꾸지 않는다). 돌려주는 것: 받은 단계들
DS.starsClaim = function (sv) {
  var got = []; if (!sv) return got;
  DS.starsFix(sv); var total = DS.starsTotal(sv);
  while (sv.starPaid < K.steps.length && total >= K.steps[sv.starPaid].n) { var s = K.steps[sv.starPaid]; sv.starPaid++; sv.tickets = (sv.tickets || 0) + s.tk; sv.gold = (sv.gold || 0) + s.gold; got.push(s); }
  return got;
};
// 4.3.0: 선물을 받는 순간 단추에서 별이 터진다 (차분한 화면에서는 없다)
function burst(el) {
  try {
    if (!el || (U.calm && U.calm())) return;
    var r = el.getBoundingClientRect(); if (!r.width) return;
    var w = document.createElement('i'), h = ''; w.className = 'stburst'; w.setAttribute('aria-hidden', 'true');
    w.style.left = Math.round(r.left + r.width / 2) + 'px'; w.style.top = Math.round(r.top + r.height / 2) + 'px';
    for (var i = 0; i < 10; i++) { var a = i / 10 * Math.PI * 2 + (i % 2) * 0.3, d = 44 + (i % 3) * 18; h += '<b style="--dx:' + Math.round(Math.cos(a) * d) + 'px;--dy:' + Math.round(Math.sin(a) * d - 12) + 'px;--dl:' + (i % 4) * 30 + 'ms"></b>'; }
    w.innerHTML = h; document.body.appendChild(w); setTimeout(function () { try { w.remove(); } catch (x) {} }, 1200);
  } catch (x) {}
}
document.addEventListener('click', function (e) {
  var b = e.target && e.target.closest ? e.target.closest('[data-starclaim]') : null; if (!b || b.disabled) return;
  b.disabled = true;
  try {
    var L = DS.wkLive && DS.wkLive(), sv = L && L.real ? L.real : G.save, got = DS.starsClaim(sv); if (!got.length) return;      // 4.3.0: 주간 도전 중에는 진짜 저장에 준다 (예전: 버려지는 사본에 주고 「받았다」고 했다)
    if (sv !== G.save && G.save) G.save.starPaid = sv.starPaid;
    var tk = 0, gold = 0; got.forEach(function (g) { tk += g.tk; gold += g.gold; });
    try { U.A('coinLand'); } catch (x) {}
    burst(b);
    if (U.toast) U.toast((got.length > 1 ? '별 선물 ' + got.length + '개: 모집권 ' : '별 ' + got[0].n + '개 선물: 모집권 ') + tk + '장, ' + fmtN(gold) + '골드를 받았다', 4200);
    var line = b.closest('.mstars'); if (line) line.outerHTML = DS.starsLine(sv);
    if (DS.hudRepaint) DS.hudRepaint(); if (U.persist) U.persist();
  } catch (x) { if (DS.DEBUG) throw x; }
});

// 입장 창: 이 판에서 받은 가장 좋은 별과, 별 셋의 조건 한 줄
DS.starsGate = function (sv, sc) {
  if (!sc || sc.pit || !okId(sc.id)) return '';
  var n = DS.starsOf(sv, sc.id);
  return '<dt>별</dt><dd class="gstars"><span class="gst" role="img" aria-label="별 ' + n + '개">' + starRow(n, 14) + '</span><small>' + (n >= K.per ? '별 셋을 모두 받았다' : '아무도 잃지 않으면 별 셋') + '</small></dd>';
};
function rewardText(s) { return '모집권 ' + s.tk + '장, ' + fmtN(s.gold) + '골드'; }
DS.starsRewardText = rewardText;
// 이긴 자리 (game.js onWin, linEnd 뒤 · 저장 앞): 별을 적고 선물을 준다. 결과 창은 out.star 를 그리기만 한다
DS.starsAtWin = function (s, out) {
  if (!s || !out || s.pit || !okId(s.id) || !DS.resultStars || out.star) return null;
  var res = DS.starPut(G.save, s.id, DS.resultStars()); if (res) out.star = res;
  return res;
};
// 결과 창: 별 아래에 까닭과 모은 수, 보상을 받았으면 그 줄
var sr0 = DS.showResult;
if (sr0) DS.showResult = function (s, out, cb) {
  var r = sr0.apply(this, arguments);
  try {
    if (!s || s.pit || !okId(s.id)) return r;
    var ov = document.querySelectorAll('.ov .result.res2'), box = ov[ov.length - 1], rs = box && box.querySelector('.rstars'), hd = box && box.querySelector('.rhead');
    if (!rs || !hd || box.querySelector('.strl')) return r;
    var n = rs.querySelectorAll('.st:not(.off)').length, res = out && out.star && out.star.won === n ? out.star : DS.starPut(G.save, s.id, n);      // 이긴 자리에서 적은 것과 창의 별이 같으면 그것을 그린다 (다르면 창의 별로 한 번 더: 오를 수만 있다)
    if (!res) return r;
    var html = '<p class="strl' + (res.won > res.prev ? ' new' : '') + '"><span class="strw1">' + esc(res.won === 3 && n === 3 && box.classList.contains('rdead') ? '싸움에서는 아무도 잃지 않았다' : K.why[res.won] || '') + '</span>' + (res.won > res.prev && !(out && out.first) ? '<em>새 기록</em>' : '') +
      '<span class="strt"><i class="stm">' + ic('star', 13) + '</i>모은 별 <b class="num">' + res.total + '</b> / ' + res.max + '</span></p>';
    res.got.forEach(function (g) { html += '<p class="strg"><b>별 ' + g.n + '개를 모았다</b><span>' + rewardText(g) + '</span></p>'; });
    hd.insertAdjacentHTML('afterend', html);
    if (res.got.length) { try { U.A('coinLand'); } catch (x) {} if (DS.hudRepaint) DS.hudRepaint(); }
    if (U.persist) U.persist();
  } catch (x) { if (DS.DEBUG) throw x; }
  return r;
};
})();
