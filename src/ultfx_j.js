// 명품 필살기 (j): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   물질이 서로 멀다: 실(도플라밍고) · 손가락 총(마키마) · 카드와 껌(히소카) · 뒤틀리는 손(마히토)
//   · 뱀(오로치마루) · 초록 번개(볼드모트) · 공책(라이토, 읽을 글자 없음) · 푸른 번개(팰퍼틴) · 검은 칼(헬라).
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx; if (!X) return;
function wait(sid, T) { X.def(sid, { beats: [T] }); }      // 한 방 그대로, 준비 동작의 틈만 둔다 (skdmg live 로 잰다)

// ───────── 돈키호테 도플라밍고 · 새장 / 오색실: 실 ─────────
X.sound && X.sound('dof_str', function (tone, noise) { tone(1320, 660, 0.12, 'triangle', 0.04); noise(0.1, 0.12, 5200, 0.8, 0, 'highpass'); }, 1.3);
// 불타는 눈의 그림은 emberkiln.js에서 맡는다.
X.sound && X.sound('sau_roar', function (tone, noise) { noise(0.45, 0.26, 300, 0.6, 0, 'lowpass'); tone(70, 40, 0.45, 'sawtooth', 0.1); }, 1.6);
// crimpglove.js에서 실제 명중에 맞춘다. 공격 판정은 한 번이다.
wait('w_makima',0.3);wait('w_makima_x',0.3);

// 패와 끈은 resinlace.js에서 그린다. 시한 폭발의 바탕이 되는 한 박자는 보존한다.
wait('w_hisoka', 0.34); wait('w_hisoka_x', 0.34);

// 첫 박자의 기준은 그대로 두고 손의 마디는 wingloom.js에서 움직인다.
wait('w_mahito',.3);wait('w_mahito_x',.3);

// 뱀의 움직임은 nightford.js에 두고 원래 시각을 보존한다.
wait('w_orochimaru',.3); wait('w_orochimaru_x',.3);

// 초록 유리와 번개는 jadeglass.js에서 그린다.
wait('w_beida', 0.3); wait('w_beida_x', 0.3);

// 공책 그림은 quillseal.js에 두고 원래의 한 박자만 남긴다.
wait('w_light', 0.36); wait('w_light_x', 0.36);
})();
