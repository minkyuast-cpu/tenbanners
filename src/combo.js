// 전민 3.4.0 「연계」 (combo.js): 서로 다른 가주(맹주)의 기술이 같은 적에게 3초 안에 이어 맞으면 그 기술이 더 아프다. 규칙은 engine.js P.combo.
//   여기는 화면만: ① 맞은 적 머리 위에 「연계 2」 「연계 3!」 ② 셋째 연계에는 화면 위쪽을 가르는 띠 (누가 누구의 뒤를 이었나)
//   ③ 지금 조작하는 가주가 이으면 연계가 되는 적이 있으면 기술 줄이 금빛으로 숨 쉰다 (「연계 기회」) ④ 결과 창에 그 판의 연계 수.
//   띠는 입력을 막지 않는다. 「사건 연출: 끔」과 조용한 시험(G.quiet)에서는 띠가 뜨지 않는다 (DS.comboForce 는 시험이 켠다). 뜨는 글과 단추의 빛은 늘 보인다.
(function () {
'use strict';
var DS = globalThis.DS = globalThis.DS || {};
if (typeof document === 'undefined' || !DS.ui) return;
var U = DS.ui, G = DS.G, esc = U.esc;
function nm(u) { var sv = G.save; if (!u) return ''; return u.role === 'cmd' && u.ch != null && sv && sv.chars[u.ch] && DS.charName ? DS.charName(sv.chars[u.ch]) : (u.mn || u.name || ''); }
function mode() { return DS.cineMode ? DS.cineMode() : 'full'; }
function strip(sim, e) {
  if ((G.quiet && !DS.comboForce) || mode() === 'off') return;
  var host = document.getElementById('s-game'), a = sim.byId[e.from], b = sim.byId[e.by]; if (!host || !b) return;
  var old = document.getElementById('cmbin'); if (old) old.remove();
  var el = document.createElement('div'); el.id = 'cmbin'; el.className = U.calm && U.calm() ? 'calm' : ''; el.setAttribute('aria-hidden', 'true');
  el.innerHTML = '<div class="cmbs"><b class="cmbn">연계 ' + e.n + '</b><span>' + (a ? esc(nm(a)) + '<i></i>' : '') + esc(nm(b)) + '</span></div>';
  host.appendChild(el);
  setTimeout(function () { if (el.parentNode) el.remove(); }, 1500);
}
DS.comboLast = null;
var lastF = null;
function see(sim, e) {
  var v = sim.byId[e.id]; if (!v) return;
  DS.comboLast = { n: e.n, id: e.id, by: e.by, from: e.from, t: sim.t };
  var big = e.n >= 3;
  if (lastF && lastF.sim === sim && lastF.by === e.by && lastF.n === e.n && sim.t - lastF.t < 0.4) return;      // 4.0.0: 한 기술이 여럿을 맞혀도 글은 한 번만 뜬다 (화면이 어지럽지 않게)
  lastF = { sim: sim, by: e.by, n: e.n, t: sim.t };
  if (G.view && G.view.float) G.view.float(v.x, v.y, '연계 ' + e.n + (big ? '!' : ''), big ? '#ffd35a' : '#ffe9a8', { dy: -26, life: big ? 1.5 : 1.15, big: big, pk: big ? 1.5 : 1.25 });
  if (big && G.view && G.view.burst && !(U.calm && U.calm())) G.view.burst(v.x, v.y, ['#ffd35a', '#fff3c4', '#ff9d4a'], 12, { spd: 30, up: 18, life: 0.7 });
  if (DS.Audio && DS.Audio.sfx) try { DS.Audio.sfx(big ? 'slam' : 'star'); } catch (x) {}
  if (big) strip(sim, e);
}
var row = null, tagEl = null, lit = false;
function chance() {      // 지금 조작하는 가주가 이으면 연계가 되는 적이 있는가
  var sim = G.sim, B = DS.BAL && DS.BAL.combo; if (!sim || !B || !sim.combat || G.ending) return false;
  var me = sim.byId[G.sel]; if (!me || me.dead || me.role !== 'cmd') return false;
  var us = sim.units, i, v, c;
  for (i = 0; i < us.length; i++) { v = us[i]; c = v.cmb; if (v.dead || v.side !== 'enemy' || !c) continue; if (c.by !== me.id && sim.t - c.t <= B.win - 0.3) return true; }
  return false;
}
setInterval(function () {
  try {
    var sim = G.sim;
    if (sim && !sim._cmbW) { sim._cmbW = 1; var e0 = sim.emit; sim.emit = function (e) { if (e && e.t === 'combo') { try { see(sim, e); } catch (x) { if (DS.DEBUG) throw x; } } return e0.call(this, e); }; }
    var on = chance();
    if (on !== lit) {
      lit = on; row = document.querySelector('#acts .arow.sk');
      if (row) row.classList.toggle('cmbok', on);
      var host = document.getElementById('bot');
      if (on && host) { if (!tagEl || !tagEl.isConnected) { tagEl = document.createElement('i'); tagEl.id = 'cmbtag'; tagEl.textContent = '연계 기회'; tagEl.setAttribute('aria-hidden', 'true'); host.appendChild(tagEl); } tagEl.hidden = false; }
      else if (tagEl) tagEl.hidden = true;
    } else if (on) { var r2 = document.querySelector('#acts .arow.sk'); if (r2 && !r2.classList.contains('cmbok')) r2.classList.add('cmbok'); }      // 기술 줄이 다시 그려졌을 때
  } catch (x) { if (DS.DEBUG) throw x; }
}, 150);
// 결과 창: 그 판의 연계 수
var sr0 = DS.showResult;
if (sr0) DS.showResult = function (s, out, cb) {
  var sim = G.sim, n = sim ? sim.cmbN || 0 : 0, top = sim ? sim.cmbTop || 0 : 0;
  var r = sr0.apply(this, arguments);
  if (n > 0) {
    var ov = document.querySelectorAll('.ov .result.res2'), box = ov[ov.length - 1], kv = box && box.querySelector('.kv');
    if (kv) kv.insertAdjacentHTML('beforeend', '<span>연계</span><b class="num cmbkv">' + n + '번' + (top >= 3 ? ' <small>3연계까지</small>' : '') + '</b>');
  }
  return r;
};
})();
