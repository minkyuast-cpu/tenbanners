// 팅커벨의 연타 등록. 맨티스의 달빛 풍경은 moonchime.js로 옮겼다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;

// 마법 피해를 맞추기 전에 박자와 등록을 마친다. 꽃시계는 pollenclock.js에서 그린다.
function tinker(sid, big) {
  U.combo(sid, { beats: [0.35, 0.6, 0.85], w: [1, 1, 1.3], k: big ? 1.22 : 1.26 });
  X.reg(sid, { tier: big ? 5 : 4, guest: 'tinker', own: 1,
    motion: big ? '꽃시계로 아홉 번 꽃가루를 쏘고 자리를 옮기기' : '종꽃을 세 번 흔들어 금빛 꽃가루 뿌리기',
    cast: function (c) { DS.pollenCast(c, big); },
    cancel: function (c) { DS.ultMotion.cancelCast(c); }
  });
}
tinker('w_tinker', false); tinker('w_tinker_x', true);
})();
