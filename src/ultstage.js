// 필살기 무대 (6.5.0): 새 위인이 합류하는 창과 각성한 창 안에서 그 사람의 필살기를 바로 보여 준다.
//   싸움터는 기술 구경과 같은 연습용(DS.skillSample)이라 본편의 부대, 저장, 싸움의 난수에는 손대지 않는다.
//   처음 한 번은 소리와 함께, 그 뒤 두 번은 소리 없이 되풀이하고 멈춘다. 누르면 처음부터 다시 본다.
//   움직임 줄이기, 연출 끄기, 조용한 때에는 스스로 돌지 않고 「보기」를 누르면 한 번 돈다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (!DS.ui || typeof document === 'undefined') return;
var U = DS.ui, esc = U.esc, G = DS.G;
var T = DS.UL_STAGE = { cast: 0.4, len: 4.6, rest: 900, loops: 3 };
function still() { return !!((U.calm && U.calm()) || G.quiet || (DS.cineMode && DS.cineMode() === 'off')); }
DS.ultStageHtml = function (id, aw) {
  var sid = DS.wiUlt(id, !!aw), s = DS.SKILLS[sid];
  return s && DS.skillSample ? '<div class="ulst" data-ulst="' + esc(id) + '" data-aw="' + (aw ? 1 : 0) + '"><canvas class="px" aria-label="' + esc(DS.WI[id].n + '의 필살기 ' + s.name) + '"></canvas><button type="button" class="ulre">필살기 보기</button><i class="ulbar" aria-hidden="true"></i></div>' : '';
};
// 창(o) 안의 무대를 켠다. 창이 닫히면 스스로 멈춘다.
DS.ultStageRun = function (o) {
  var el = o && o.querySelector('.ulst'); if (!el || !DS.skillSample) return null;
  var id = el.dataset.ulst, w = DS.WI[id], sid = DS.wiUlt(id, el.dataset.aw === '1'), cv = el.querySelector('canvas'), bt = el.querySelector('.ulre'), bar = el.querySelector('.ulbar');
  var v = null, r = null, fired = false, last = 0, frame = 0, tm = 0, n = 0, obs = null, st = { id: id, sid: sid, n: 0, fired: 0, run: false };
  function set() {
    r = DS.skillSample(w.cls, w, sid, true); fired = false; if (v) v.map = null;
    v = new DS.View(cv); v.setScene(r.sim, { rows: r.rows, theme: 'grass', seed: 61, pois: [], decor: [] }); v.trans = null; v.focus = null;
    var label = v.float; v.float = function (x, y, t, c, op) { return op && op.num ? label.call(this, x, y, t, c, Object.assign({}, op, { s: 1, pk: 1.15, big: false })) : {}; };
    if (n > 0) v.sfx = function () {};
    paint(0);
  }
  function paint(dt) {
    if (!v || !cv.clientWidth) return;
    if (v.W !== cv.clientWidth || v.H !== cv.clientHeight) v.resize();
    v.k0 = v.kb = v.k = Math.min(v.W / 176, v.H / 96); v.cam.x = (176 - v.W / v.k) / 2; v.cam.y = (144 - v.H / v.k) / 2;
    v.frame(dt, r.sim.drain());
  }
  function stop() { cancelAnimationFrame(frame); clearTimeout(tm); st.run = false; }
  function rest() { stop(); el.classList.remove('on'); bt.textContent = '다시 보기'; }
  function tick(now) {
    if (!cv.isConnected) return kill();
    var dt = Math.max(0, Math.min(0.065, (now - last) / 1000)); last = now;
    if (!document.hidden) {
      r.sim.update(dt); if (!fired && r.sim.t >= T.cast) { fired = true; if (r.cast()) st.fired++; }
      paint(dt); bar.style.transform = 'scaleX(' + Math.min(1, r.sim.t / T.len) + ')';
    }
    if (r.sim.t < T.len) { frame = requestAnimationFrame(tick); return; }
    n++; st.n = n;
    if (n >= T.loops || still()) return rest();
    tm = setTimeout(function () { if (cv.isConnected) go(); else kill(); }, T.rest);
  }
  function go() { set(); st.run = true; el.classList.add('on'); last = performance.now(); frame = requestAnimationFrame(tick); }
  function kill() { stop(); if (obs) obs.disconnect(); obs = null; if (v) v.map = null; v = null; }
  el.addEventListener('click', function (e) { e.stopPropagation(); stop(); n = 0; go(); });
  if (window.ResizeObserver) { obs = new ResizeObserver(function () { if (!cv.isConnected) kill(); else paint(0); }); obs.observe(cv); }
  st.stop = kill; o.ulStage = st; set(); if (!still()) go();
  return st;
};
})();
