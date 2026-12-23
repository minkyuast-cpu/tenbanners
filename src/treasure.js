// 전민 5.41.0 「보물 지기 알리기」: 긴 던전의 자는 궤짝(5.40.0 · world.js buildScenario 의 u.treasure)은 직접 눌러야 싸움이 붙는다.
//   그것을 알려 주는 곳이 패치 노트뿐이었다. 궤짝이 처음 화면에 들어올 때 한 번만(저장마다) 한 줄로 알린다.
//   싸움은 건드리지 않는다: 그림 한 겹과 저장의 seen.treasure 한 칸뿐이다. 조용한 시험(DS.G.quiet)에서는 뜨지 않고 봤다고 적지도 않는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
DS.TREASURE_HINT = '보물 궤짝이 자고 있다. 누르면 싸운다.';
var VP = DS.View && DS.View.prototype; if (!VP || !VP.frame || typeof document === 'undefined') return;
var fr0 = VP.frame, acc = 0;
VP.frame = function (dt) {
  var r = fr0.apply(this, arguments);
  acc += dt || 0; if (acc < 0.4) return r; acc = 0;
  try {
    var G = DS.G, s = G && G.save, sim = G && G.sim;
    if (!s || !sim || !G.scn || G.quiet || G.ending || !s.seen || s.seen.treasure || !DS.ui || !DS.ui.toast) return r;
    var us = sim.units, i, u, w;
    for (i = 0; i < us.length; i++) {
      u = us[i]; if (!u.treasure || u.dead || u.aggro) continue;
      w = this.vu && this.vu[u.id]; if (!w || !this.onScreen(w.x, w.y)) continue;
      if (document.querySelector('#app .ov:not(.ghost)') || document.querySelector('.coach')) return r;      // 다른 창이나 안내가 떠 있으면 다음에
      var tq = document.getElementById('toast'); if (tq && !tq.hidden && (tq.textContent || '').trim() && tq.classList.contains('on')) return r;      // 다른 알림이 떠 있으면 다음에
      s.seen.treasure = 1; DS.ui.toast(DS.TREASURE_HINT, 4600);      // 짚는 네모는 쓰지 않는다: 화면이 따라 움직이는 동안 제자리에 남아 어긋난다. 궤짝에는 숨 쉬는 윤곽이 이미 있다
      break;
    }
  } catch (x) { if (DS.DEBUG) throw x; }
  return r;
};
})();
