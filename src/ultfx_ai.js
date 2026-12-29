// 명품 필살기 (ai): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   프랑켄슈타인. 최종인의 불꽃 창은 emberkiln.js에서 그린다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
function cast0(c, col, pose, t, amp) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); c.a0 = c.ang; c.o = [c.ux, c.uy]; c.s0 = c.dx < -0.01 ? -1 : 1; c.dim(t + 0.6).castPose(col); if (!c.calm) c.pose(pose, t, amp); }
// 보랏빛 창은 예고 칸 위에서만 움직이고 박자가 온 뒤에 꽂힌다.
function frank(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'frank', own: 1,
    motion: big ? '시계의 빗장을 깨뜨리는 창' : '갈고리를 펴고 떨어지는 창',
    cast: function (c) {
      cast0(c, '#9853ee', 'rise', big ? .5 : .3, 3);
      DS.starSpike.start(c, big);
    },
    beat: function (c) { DS.starSpike.land(c); },
    cancel: function (c) { c.spike.cut = true; DS.ultMotion.cancelPose(c, c.spike); }
  });
}
frank('w_frank', false); frank('w_frank_x', true);
})();
