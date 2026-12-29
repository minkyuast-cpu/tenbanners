// 명품 필살기 (ag): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
function wait(sid, T) { X.def(sid, { beats: [T] }); }      // 한 방 그대로, 준비 동작의 틈만 둔다 (skdmg live 로 잰다)

// 양쪽 울림포는 windlass.js에서 그린다. 기존 준비 시간은 유지한다.
wait('w_chewie', .3); wait('w_chewie_x', .3);

// 이끼 바위와 구슬은 보호막과 함께 cradlerock.js에서 그린다.

// 연사와 갈라지는 화살은 splitflight.js에서 그린다.
wait('w_greenarrow', .32); wait('w_greenarrow_x', .32);

// 늘어나는 봉은 ratchetstaff.js에서 그린다.
wait('w_robin', .3); wait('w_robin_x', .3);

// 전기 침의 그림은 coilstrike.js, 한 박자 설정은 그대로 둔다.
wait('w_widow', .3); wait('w_widow_x', .3);

// 후크 선장의 위협과 포격은 chainshot.js에서 그린다.

// 등불과 회복의 물결은 wishlamp.js에서 그린다.

// 해와 눈송이는 동료에게 건네는 목도리와 함께 snowwrap.js에서 그린다.
})();
