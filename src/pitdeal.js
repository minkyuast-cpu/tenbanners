// 전민 4.0.0 「어스름의 거래」 (pitdeal.js): 갱도를 세 층 깰 때마다 카드 석 장 가운데 한 장을 받는다. 그 판이 끝날 때까지 쌓인다.
//   카드는 한 줄짜리 힘 일곱 가지 (공격 · 방어 · 속도 · 기술 대기 · 필살 게이지 · 맹주 공격 · 가문원 공격). 같은 카드는 세 겹까지.
//   값은 어느 카드나 같다: 한 장 받을 때마다 적의 공격과 체력이 조금 오르고 (DS.DEAL.e), 층 골드가 10% 는다. 안 받고 지나가도 된다 (그러면 예전 갱도 그대로).
//   규칙: 엔진의 sim.tac (engine.js P.tk — 3.3.0 작전 카드와 같은 길. 갱도에는 작전 카드가 없으니 겹치지 않는다). 적 체력만 유닛마다 고친다.
//   어디서: game.js pitWin 이 DS.pitDealWin(run, s) 을 부른다 → 층 골드 덤 · 세 층째면 창. 창이 떠 있는 동안 다음 층은 기다린다 (pitNext 가 .ov 를 본다).
//   덤: 지난 최고 층을 넘는 첫 순간에 「새 기록」 띠가 한 번 지나간다 (#pitnew).
//   저장하지 않는다: 한 판(G.pitRun.deals)만의 것. 시험(G.quiet)에서는 DS.dealForce 가 있을 때만 창이 뜬다.
(function () {
'use strict';
var DS = globalThis.DS = globalThis.DS || {};
var D = DS.DEAL = {
  every: 3, max: 3, gold: 0.1, wait: 20,      // wait: 손대지 않으면 이만큼(초) 뒤에 저절로 지나간다 (자동으로 돌리는 판이 멈추지 않게). 그러면 그 갱도에서는 더 묻지 않는다
  e: { atk: 1.02, hp: 1.04 },      // 한 장의 값 (적). 재 본 값 (30판씩, 갱도 30층 L76/82/88 · 15층 L71; 카드 없이 53/73/97/100%): 1.06·1.10 은 3장에 7/47/77/63%, 1.03·1.05 는 27/63/87/83%, 1.02·1.03 은 43/73/93/100%
  up: {
    blade: { n: '날 선 칼', t: '모두의 공격 +15%', c: '#ff8a6a', a: { atk: 1.15 }, p: 'M6 26l3 3 4-4 3 3 2-2-3-3 13-13 1-7-7 1-13 13-3-3-2 2 3 3z' },
    hide: { n: '두꺼운 가죽', t: '모두의 방어 +20%', c: '#7fb8ff', a: { def: 1.2 }, p: 'M16 3l11 4v8c0 7-5 12-11 14C10 27 5 22 5 15V7z' },
    feet: { n: '가벼운 발', t: '모두 10% 더 자주 움직인다', c: '#7fe0b0', a: { spd: 1.1 }, p: 'M4 22c6 0 9-3 11-8l4 1c0 3 2 5 6 6l3 1v4H4zM17 4l9 3-5 2 4 2-7 1z' },
    hand: { n: '빠른 손', t: '기술을 20% 빨리 다시 쓴다', c: '#c9a0ff', a: { cd: 0.8 }, p: 'M8 3h16v4c0 4-3 6-5 9 2 3 5 5 5 9v4H8v-4c0-4 3-6 5-9-2-3-5-5-5-9z' },
    blood: { n: '끓는 피', t: '필살 게이지가 50% 빨리 찬다', c: '#ff6a8a', a: { ult: 1.5 }, p: 'M16 2c2 6 9 9 9 17a9 9 0 0 1-18 0c0-4 2-6 4-8 0 3 1 4 2 5 0-5 1-9 3-14z' },
    lord: { n: '맹주의 불', t: '맹주의 공격 +30%', c: '#ffd35a', a: { heroAtk: 1.3 }, p: 'M3 10l6 5 7-10 7 10 6-5-3 15H6z' },
    kin: { n: '식구의 손', t: '가문원의 공격 +30%', c: '#ffb35a', a: { mercAtk: 1.3 }, p: 'M10 6a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm12 0a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM2 27c0-6 4-10 8-10s5 2 6 4c1-2 2-4 6-4s8 4 8 10z' }
  }
};
var KEYS = Object.keys(D.up);
function cnt(list, k) { var n = 0; (list || []).forEach(function (x) { if (x === k) n++; }); return n; }
// 이 판에 든 카드들을 한 싸움의 배율로
DS.dealMul = function (list) {
  var a = {}, e = { atk: 1, hp: 1 }, n = 0;
  (list || []).forEach(function (k) { var c = D.up[k]; if (!c) return; n++; for (var s in c.a) a[s] = (a[s] || 1) * c.a[s]; e.atk *= D.e.atk; e.hp *= D.e.hp; });
  return { a: a, e: e, n: n };
};
DS.dealApply = function (sim, list) {
  var m = DS.dealMul(list); if (!sim || !m.n) return null;
  sim.tac = { a: m.a, e: { atk: m.e.atk } }; sim.dealN = m.n;
  var hk = m.e.hp, up = function (u) { if (u && u.side === 'enemy' && !u._dealHp) { u._dealHp = 1; u.mhp = Math.round(u.mhp * hk); u.hp = Math.round(u.hp * hk); } };
  sim.units.forEach(up);
  var a0 = sim.add; sim.add = function (s) { var u = a0.call(this, s); up(u); return u; };
  return m;
};
// 내놓는 석 장: 서로 다른 카드, 세 겹을 채운 것은 빼고
DS.dealOffer = function (run, rnd) {
  var have = (run && run.deals) || [], pool = KEYS.filter(function (k) { return cnt(have, k) < D.max; }), out = []; rnd = rnd || Math.random;
  while (pool.length && out.length < 3) out.push(pool.splice(Math.floor(rnd() * pool.length), 1)[0]);
  return out;
};
DS.dealGold = function (s, n) { return n > 0 && DS.scnGold ? Math.max(1, Math.round(DS.scnGold(s) * D.gold * n)) : 0; };
if (typeof document === 'undefined' || !DS.ui || !DS.G) return;

var U = DS.ui, G = DS.G, esc = U.esc;
function calm() { return (U.calm && U.calm()) || (DS.cineMode && DS.cineMode() === 'off'); }
function emb(c, sz) { return '<svg viewBox="0 0 32 32" width="' + sz + '" height="' + sz + '" aria-hidden="true"><path d="' + c.p + '" fill="currentColor"/></svg>'; }
// 4.1.0 카드의 큰 문양: 점선 고리 · 실선 고리 · 네 방향 마름모 받침 위에, 문양은 그림자 · 위에서 아래로 빛 · 흰 윤곽 세 겹으로
function embRich(c, k) {
  var id = 'dg' + k;
  return '<svg viewBox="0 0 48 48" width="54" height="54" aria-hidden="true"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".5" stop-color="currentColor"/><stop offset="1" stop-color="currentColor" stop-opacity=".72"/></linearGradient></defs>' +
    '<circle cx="24" cy="24" r="22.4" fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width=".9" stroke-dasharray=".6 3"/>' +
    '<circle cx="24" cy="24" r="18.6" fill="rgba(0,0,0,.3)" stroke="currentColor" stroke-opacity=".75" stroke-width="1"/>' +
    '<path d="M24 .6l1.7 2.9-1.7 2.9-1.7-2.9zM24 41.6l1.7 2.9-1.7 2.9-1.7-2.9zM.6 24l2.9-1.7 2.9 1.7-2.9 1.7zM41.6 24l2.9-1.7 2.9 1.7-2.9 1.7z" fill="currentColor"/>' +
    '<g transform="translate(11.8 11.4) scale(.76)"><path d="' + c.p + '" fill="#000" fill-opacity=".5" transform="translate(0 1.8)"/><path d="' + c.p + '" fill="url(#' + id + ')"/><path d="' + c.p + '" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width=".9" stroke-linejoin="round"/></g></svg>';
}
function chip() {
  var host = document.getElementById('s-game'), run = G.pitRun, n = run && !run.fin && G.scn && G.scn.pit && run.deals ? run.deals.length : 0, el = document.getElementById('dealchip');
  if (!host) return;
  if (!n) { if (el) el.hidden = true; return; }
  if (!el) { el = document.createElement('button'); el.id = 'dealchip'; el.type = 'button'; host.appendChild(el); el.addEventListener('click', function () { DS.dealList(); }); }
  el.hidden = false; el.innerHTML = '<i aria-hidden="true"></i>거래 <b class="num">' + n + '</b>'; el.setAttribute('aria-label', '어스름의 거래 ' + n + '장. 누르면 모은 것을 본다');
}
function sumLines(list) {
  var h = '';
  KEYS.forEach(function (k) { var n = cnt(list, k), c = D.up[k]; if (n) h += '<li style="--c:' + c.c + '"><i>' + emb(c, 22) + '</i><b>' + esc(c.n) + '</b><span>' + esc(c.t) + '</span><em class="num">' + n + '겹</em></li>'; });
  return h;
}
function pct(x) { return Math.round((x - 1) * 100); }
DS.dealList = function () {
  var run = G.pitRun, list = (run && run.deals) || [], m = DS.dealMul(list); if (!m.n) return null;
  return U.overlay('<div class="result deal deal-list">' + U.navTitle('<p class="eyebrow">바닥 없는 갱도</p>') + '<h2 class="deal-h">모은 거래 ' + m.n + '장</h2><ul class="deal-sum">' + sumLines(list) + '</ul>' +
    '<p class="deal-cost">적의 공격 +' + pct(m.e.atk) + '%, 체력 +' + pct(m.e.hp) + '%. 층 골드 +' + Math.round(D.gold * 100 * m.n) + '%</p>' +
    '<p class="deal-note">이번 갱도가 끝나면 모두 사라진다.</p><button class="btn gold wide" data-close>닫기</button></div>', 'center dealov');
};
// 지난 최고 층을 넘은 첫 순간: 띠 하나 (한 판에 한 번. 처음 내려온 판에는 없다)
DS.pitRecLast = 0;
function record(run, s) {
  if (run.recShown || !run.best0 || !(s.pit > run.best0)) return;
  run.recShown = 1; DS.pitRecLast = s.pit;
  if ((G.quiet && !DS.dealForce) || (DS.cineMode && DS.cineMode() === 'off')) return;
  var host = document.getElementById('s-game'); if (!host) return;
  var old = document.getElementById('pitnew'); if (old) old.remove();
  var el = document.createElement('div'); el.id = 'pitnew'; el.className = calm() ? 'calm' : ''; el.setAttribute('aria-hidden', 'true');
  el.innerHTML = '<div><b>새 기록</b><span class="num">' + s.pit + '층</span></div>'; host.appendChild(el);
  setTimeout(function () { try { U.A('level'); } catch (x) {} }, 250);
  setTimeout(function () { if (el.parentNode) el.remove(); }, 2000);
}
// 층을 깼다 (game.js pitWin): 든 카드만큼 층 골드를 더 받고, 세 층째면 카드를 내놓는다
DS.pitDealWin = function (run, s) {
  var sv = G.save; if (!run || !s || !sv) return;
  try { record(run, s); } catch (x) { if (DS.DEBUG) throw x; }
  if (!run.deals) run.deals = [];
  var g = DS.dealGold(s, run.deals.length);
  if (g) { sv.gold = (sv.gold || 0) + g; run.dealGold = (run.dealGold || 0) + g; }
  if (run.cleared % D.every !== 0 || run.dealOff) return;
  if (G.quiet && !DS.dealForce) return;
  var of = DS.dealOffer(run); if (!of.length) return;
  if (G.quiet) open(run, s, of); else setTimeout(function () { if (G.pitRun === run && !run.fin && run.rest) open(run, s, of); }, calm() ? 250 : 900);
};
DS.dealOpen = null;      // 지금 떠 있는 창 (시험)
function open(run, s, of) {
  var have = run.deals, m = DS.dealMul(have), cl = calm();
  var h = '<div class="result deal' + (cl ? ' calm' : '') + '"><i class="deal-fog" aria-hidden="true"></i><p class="eyebrow">' + s.pit + '층 아래, 어둠 속에서</p><h2 class="deal-h">어스름의 거래</h2>' +
    '<p class="deal-sub">어스름이 속삭인다. 한 장 받고 어깨를 조금만 빌려 달란다. 이번 갱도가 끝나면 도로 내린다.</p><div class="deal-row">';
  of.forEach(function (k, i) {
    var c = D.up[k], n = cnt(have, k);
    h += '<button class="dealc" data-deal="' + k + '" style="--i:' + i + ';--c:' + c.c + '" aria-pressed="false" aria-label="' + esc(c.n + '. ' + c.t) + '"><span class="dealc-in"><i class="deal-pip tl" aria-hidden="true">' + emb(c, 12) + '</i><i class="deal-pip br" aria-hidden="true">' + emb(c, 12) + '</i><i class="deal-ic">' + embRich(c, k) + '</i><b>' + esc(c.n) + '</b><span>' + esc(c.t) + '</span>' +
      '<small>' + (n ? n + '겹 → ' + (n + 1) + '겹' : '새 카드') + '</small></span></button>';
  });
  h += '</div><p class="deal-cost">받으면 적도 조금 세진다 (공격 +' + pct(D.e.atk) + '%, 체력 +' + pct(D.e.hp) + '%). 층 골드는 10% 는다.</p>' +
    (m.n ? '<p class="deal-have">지금 ' + m.n + '장을 들고 있다</p>' : '') +
    '<div class="deal-btns"><button class="btn gold wide" data-dealgo disabled>카드를 고른다</button><button class="lnk" data-dealskip>안 받고 내려간다</button></div></div>';
  var o = U.overlay(h, 'modal center dealov'), box = o.querySelector('.deal'), go = o.querySelector('[data-dealgo]'), skip = o.querySelector('[data-dealskip]'), sel = '', done = false, left = D.wait, touched = false;
  var cd = setInterval(function () {      // 손대지 않으면 저절로 지나간다
    if (!o.isConnected || done || touched) { clearInterval(cd); if (o.isConnected && !done) skip.textContent = '안 받고 내려간다'; return; }
    left--; skip.textContent = '안 받고 내려간다 (' + Math.max(0, left) + ')';
    if (left <= 0) { clearInterval(cd); done = true; run.dealOff = 1; o.close(); U.toast('거래를 지나쳤다. 이번 갱도에서는 더 묻지 않는다', 2400); }
  }, 1000);
  skip.textContent = '안 받고 내려간다 (' + left + ')';
  DS.dealOpen = o; o.onclose = function () { if (DS.dealOpen === o) DS.dealOpen = null; };
  if (!cl) { U.A('swell'); of.forEach(function (k, i) { setTimeout(function () { if (o.isConnected) U.A('tap'); }, 380 + i * 170); }); }
  o.addEventListener('click', function (e) {
    if (done) return;
    touched = true;
    var cb = e.target.closest('[data-deal]');
    if (cb) {
      sel = cb.dataset.deal; U.A('tap');
      [].forEach.call(o.querySelectorAll('.dealc'), function (b) { var on = b === cb; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      go.disabled = false; go.textContent = '「' + D.up[sel].n + '」 받는다'; return;
    }
    if (e.target.closest('[data-dealskip]')) { done = true; U.A('cancel'); o.close(); U.toast('거래를 지나쳤다', 1400); return; }
    if (e.target.closest('[data-dealgo]') && sel) {
      done = true; take(run, sel);
      var card = o.querySelector('.dealc.on'); box.classList.add('took'); if (card) card.classList.add('took');
      setTimeout(function () { o.close(); }, cl ? 60 : 720);
    }
  });
  return o;
}
function take(run, k) {
  var c = D.up[k]; if (!c || G.pitRun !== run) return;
  run.deals.push(k); DS.dealLast = { key: k, n: run.deals.length };
  U.A('level'); if (U.haptic) U.haptic(18);
  setTimeout(function () { if (G.pitRun === run && !run.fin && U.vban) U.vban('wave', '「' + c.n + '」', c.t + (cnt(run.deals, k) > 1 ? ', ' + cnt(run.deals, k) + '겹' : ''), calm() ? 1100 : 1500); }, calm() ? 80 : 760);
  chip();
}
DS.dealTake = function (k) { var run = G.pitRun; if (!run || run.fin || !D.up[k]) return false; if (!run.deals) run.deals = []; if (cnt(run.deals, k) >= D.max) return false; take(run, k); return true; };
// 층에 들어설 때 든 카드를 거는 것은 game.js startScenario 가 한다 (갱도는 안쪽 함수로 다음 층을 연다). 여기서는 화면의 표시만 맞춘다.
setInterval(function () { try { chip(); } catch (x) {} }, 500);
// 갱도 결과 창에 한 줄
var pr0 = DS.pitRunResult;
if (pr0) DS.pitRunResult = function (run, cb) {
  var r = pr0.apply(this, arguments);
  try {
    var n = run && run.deals ? run.deals.length : 0;
    if (n) { var ov = document.querySelectorAll('.ov .result.pitres'), box = ov[ov.length - 1], kv = box && box.querySelector('.kv'); if (kv) kv.insertAdjacentHTML('beforeend', '<span>어스름의 거래</span><b class="num dealkv">' + n + '장' + (run.dealGold ? ', 골드 +' + U.fmtN(run.dealGold) : '') + '</b>'); }
  } catch (x) { if (DS.DEBUG) throw x; }
  return r;
};
})();
