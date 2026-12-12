// 전민 4.0.0 「연속 처치」 (streak.js): 적을 잇달아 쓰러뜨리면 화면 한쪽에 수가 오른다. 규칙은 바뀌지 않는다 (보여 주기만 한다).
//   적이 쓰러지고 DS.STREAK.win 초 안에 또 쓰러지면 이어진다. 셋째부터 보인다 (DS.STREAK.from). 끊기면 잠깐 머물다 사라진다.
//   한 자리(#streak)에서 수만 바뀐다: 글이 여럿 뜨지 않는다. 다섯 · 열에서 빛깔과 소리가 달라진다.
//   결과 창에 그 판의 가장 긴 연속 처치가 한 줄 (셋 이상일 때). 연출을 끈 설정 · 시험(G.quiet)에서는 뜨지 않는다 (DS.streakForce 로 켠다).
(function () {
'use strict';
var DS = globalThis.DS = globalThis.DS || {};
var K = DS.STREAK = { win: 3.5, from: 3, hold: 1400 };
if (typeof document === 'undefined' || !DS.ui || !DS.G) return;
var U = DS.ui, G = DS.G;
var cur = null;      // { sim, n, t, top }
var el = null, hideT = 0;
function off() { return (G.quiet && !DS.streakForce) || (DS.cineMode && DS.cineMode() === 'off'); }
function tier(n) { return n >= 10 ? 3 : n >= 5 ? 2 : 1; }
function show(n) {
  var host = document.getElementById('s-game'); if (!host || off()) return;
  if (!el || !el.isConnected) { el = document.createElement('div'); el.id = 'streak'; el.setAttribute('aria-hidden', 'true'); el.innerHTML = '<b class="num"></b><span>연속 처치</span>'; host.appendChild(el); }
  el.hidden = false; el.className = 't' + tier(n) + (U.calm && U.calm() ? ' calm' : '');
  el.firstChild.textContent = n;
  void el.offsetWidth; el.classList.add('pop');
  clearTimeout(hideT); hideT = setTimeout(function () { if (el) { el.classList.add('out'); setTimeout(function () { if (el && el.classList.contains('out')) el.hidden = true; }, 320); } }, K.win * 1000 / Math.max(1, (G.save && G.save.opt && +G.save.opt.speed) || 1) + K.hold);
  if (DS.Audio && DS.Audio.sfx) try { DS.Audio.sfx(n === 10 ? 'level' : n === 5 ? 'star' : 'tap'); } catch (x) {}
}
function kill(sim) {
  if (!cur || cur.sim !== sim) cur = { sim: sim, n: 0, t: -99, top: 0 };
  cur.n = sim.t - cur.t <= K.win ? cur.n + 1 : 1; cur.t = sim.t;
  if (cur.n > cur.top) cur.top = cur.n;
  if (cur.n >= K.from) show(cur.n);
}
DS.streakNow = function () { return cur && cur.sim === G.sim ? { n: G.sim.t - cur.t <= K.win ? cur.n : 0, top: cur.top } : { n: 0, top: 0 }; };
setInterval(function () {
  try {
    var sim = G.sim;
    if (sim && !sim._stkW) {
      sim._stkW = 1; var e0 = sim.emit;
      sim.emit = function (e) { if (e && e.t === 'die' && !e.flee) { var v = this.byId[e.id]; if (v && v.side === 'enemy') try { kill(this); } catch (x) { if (DS.DEBUG) throw x; } } return e0.call(this, e); };
    }
    if (el && !el.hidden && (!sim || (cur && cur.sim !== sim))) el.hidden = true;
  } catch (x) {}
}, 200);
var sr0 = DS.showResult;
if (sr0) DS.showResult = function (s, out, cb) {
  var top = cur && cur.sim === G.sim ? cur.top : 0, r = sr0.apply(this, arguments);
  try {
    if (top >= K.from) { var ov = document.querySelectorAll('.ov .result.res2'), box = ov[ov.length - 1], kv = box && box.querySelector('.kv'); if (kv && !kv.querySelector('.stkkv')) kv.insertAdjacentHTML('beforeend', '<span>가장 긴 연속 처치</span><b class="num stkkv">' + top + '</b>'); }
  } catch (x) { if (DS.DEBUG) throw x; }
  return r;
};
})();
