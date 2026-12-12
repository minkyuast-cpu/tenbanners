// 전민 4.2.0 「마지막 일격」 (finish.js): 시나리오의 마지막 적이 쓰러지는 순간, 세상이 잠깐 느려지고 화면이 그 자리로 다가간다.
//   규칙은 바뀌지 않는다 (보여 주기만 한다). 갱도의 층 사이, 들판 싸움에는 없다. 움직임 줄이기 · 시험(G.quiet)에서는 없다 (DS.finishForce 로 켠다).
//   game.js 의 onWin 이 DS.finisher(시나리오)를 부른다: 돌려주는 값(ms)만큼 「승리」 띠와 결과 창이 늦게 온다.
//   줌은 큰 기술의 줌(V.spotSet)을 그대로 쓴다. 느려짐은 view 의 finT (실제 시간) 동안 움직임의 시간에 DS.FINISH.slow 를 곱한다.
(function () {
'use strict';
var DS = globalThis.DS = globalThis.DS || {};
var K = DS.FINISH = { slow: 0.28, dur: 0.72, zoom: 1.3, extra: 520, fresh: 1.2 };
if (typeof document === 'undefined' || !DS.ui || !DS.G) return;
var U = DS.ui, G = DS.G;
var last = null;      // { sim, x, y, t, boss } 마지막으로 쓰러진 적
setInterval(function () {
  try {
    var sim = G.sim;
    if (sim && !sim._finW && sim.emit) {
      sim._finW = 1; var e0 = sim.emit;
      sim.emit = function (e) { if (e && e.t === 'die' && !e.flee) { var v = this.byId[e.id]; if (v && v.side === 'enemy') last = { sim: this, x: v.x, y: v.y, t: this.t, boss: v.role === 'boss' }; } return e0.call(this, e); };
    }
  } catch (x) {}
}, 200);
function off() { return !DS.finishForce && (!!G.quiet || !!(DS.calmFx && DS.calmFx())); }
DS.finisher = function (s) {
  var v = G.view, sim = G.sim;
  if (!v || !sim || !s || s.pit || off()) return 0;
  var p = last && last.sim === sim && sim.t - last.t <= K.fresh ? last : null; if (!p) return 0;
  var zoomed = false; try { zoomed = !!(v.spotSet && v.spotSet({ x: p.x, y: p.y, dur: K.dur + 0.5, want: K.zoom })); } catch (x) {}
  v.finT = K.dur; v.finK = K.slow;
  v.cheer = (v.time || 0) + K.dur + 0.05;      // 느려짐이 풀리면 살아남은 아군이 폴짝 뛴다 (view.drawUnit)
  try { v.flashA = Math.max(v.flashA || 0, 0.14); } catch (x) {}
  try {
    var sg = document.getElementById('s-game'), old = document.getElementById('finfx'); if (old) old.remove();
    if (sg) {
      var ins = v.inset || {}, cr = v.cv.getBoundingClientRect(), gr = sg.getBoundingClientRect(), sp = v.screenOf(p.x, p.y);
      var el = document.createElement('div'); el.id = 'finfx'; el.setAttribute('aria-hidden', 'true');
      el.style.cssText = 'left:' + Math.round(cr.left - gr.left) + 'px;top:' + Math.round(cr.top - gr.top + (ins.top || 0)) + 'px;width:' + Math.round(cr.width) + 'px;height:' + Math.max(0, Math.round(cr.height - (ins.top || 0) - (ins.bottom || 0))) + 'px';
      var cut = false; try { cut = DS.cutinInfo ? !!DS.cutinInfo().on : !!p.boss; } catch (x) {}      // 4.3.0: 「결정타」 띠가 그 자리를 덮는 판에서는 고리를 그리지 않는다 (띠 밑에 반쯤 가려졌다)
      el.innerHTML = '<i class="fb t"></i><i class="fb b"></i>' + (cut ? '' : '<i class="fr" style="left:' + Math.round(sp.x) + 'px;top:' + Math.round(sp.y - (ins.top || 0)) + 'px"></i>');
      sg.appendChild(el); setTimeout(function () { if (el.parentNode) el.remove(); }, 1300);
      var fr = el.querySelector('.fr'), follow = function () {      // 화면이 그 자리로 다가가는 동안 고리가 쓰러진 자리를 따라간다 (예전: 다가가기 전의 자리에 그려, 가로 화면에서는 화면 밖에 있었다)
        if (!el.parentNode || !fr) return;
        try { var q = v.screenOf(p.x, p.y), i2 = v.inset || {}; fr.style.left = Math.round(q.x) + 'px'; fr.style.top = Math.round(q.y - (i2.top || 0)) + 'px'; } catch (x) { return; }
        requestAnimationFrame(follow);
      };
      requestAnimationFrame(follow);
    }
  } catch (x) { if (DS.DEBUG) throw x; }
  try { U.A('crit'); } catch (x) {}
  DS.finishN = (DS.finishN || 0) + 1; DS.finishLast = { x: p.x, y: p.y, zoom: zoomed, boss: p.boss, ring: !!document.querySelector('#finfx .fr') };
  return K.extra;
};
})();
