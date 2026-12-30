// 명품 필살기 (al): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   얼굴 · 몸 · 손은 그리지 않고 물건과 장면 하나로 그 사람이 되게 한다:
//   말풍선과 발굽 자국(echobrass.js) · 닻과 쇠사슬(keelguard.js) · 당근 펜과 소리 물결(voicecoil.js) · 발바닥 얼음과자(sherbet.js)
//   · 쭉 늘어나는 고무 띠(bandsnap.js) · 물 위의 물살(wakewheel.js).
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
function wait(sid, T) { X.def(sid, { beats: [T] }); }      // 한 방 그대로, 준비 동작의 틈만 둔다 (skdmg live 로 잰다)

// 닻을 들어 올리는 시간은 그대로 두고 쇠사슬은 keelguard에서 당긴다.
wait('w_incredible', 0.32); wait('w_incredible_x', 0.32);

// 당근 펜은 voicecoil에서 스피커를 편다. 원래 한 방의 시간표는 그대로 둔다.
wait('w_judy', 0.34); wait('w_judy_x', 0.34);

// 얼음과자와 동전은 sherbet.js에서 그린다. 연타를 나누기 전의 시각은 그대로 둔다.
wait('w_nick', 0.3); wait('w_nick_x', 0.3);

})();
