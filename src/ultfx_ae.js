// 명품 필살기 (ae): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   맡은 여덟 명: 앤트맨 · 아쿠아맨 · 버키 · 네이머 · 슈리 · 나이트크롤러 · 수 스톰 · 고스트.
//   얼굴을 크게 그리지 않고 물건 · 그림자 · 동작으로: 개미 떼와 큰 장화, 삼지창과 물고기 떼, 쇠팔, 물기둥, 보랏빛 대포, 연기 구름, 힘의 방울, 흔들리는 잔상. 문양과 로고는 없다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
// 원래 한 박자와 배율을 지킨다. 개미 행렬과 장화는 stride.js에서 그린다.
U.combo('w_skat', { beats: [0.42], w: [1], k: 1 });
U.combo('w_skat_x', { beats: [0.62], w: [1], k: 1 });

// ───────── 아쿠아맨 · 삼지창과 물고기 떼 ─────────
// 기술 수치는 여기서 만들고, 창과 파도는 shoalfork.js에서 그린다.
function akua(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.3, 0.52, 0.9], w: [0.26, 0.26, 0.48], k: U.km.akuax, desc: '삼지창을 두 번 내지르고 큰 물마루로 덮쳐 직선 5칸에 모두 320%, 14초 동안 젖게 하고 7초 동안 느리게 하며 두 칸 밀어낸다. 약점: 물가에서 세고 모래 위에서 가장 약하다.' }
    : { beats: [0.3, 0.6], w: [0.45, 0.55], k: U.km.akua, desc: '삼지창을 내지르고 물고기 떼를 불러 직선 5칸에 모두 250%, 10초 동안 젖게 하고 한 칸 밀어낸다. 약점: 물가에서 세고 모래 위에서 가장 약하다.' });
}
U.km.akua = 1.06; U.km.akuax = 1.1;
akua('w_akua', false); akua('w_akua_x', true);

// 버키의 박자와 배율은 유지한다. 쇠팔과 금이 간 손목 고리는 fanglock.js에서 그린다.
function bucky(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.3, 0.72], w: [0.35, 0.65], k: U.km.buckyx, desc: '쇠팔로 짧게 두 번, 크게 한 번 쳐서 2칸 안의 적 하나에게 모두 430%. 두 칸 밀어내고 방어를 10초 동안 30% 낮추며 게이지를 30 깎는다. 약점: 싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다.' }
    : { beats: [0.42], w: [1], k: 1 });
}
U.km.buckyx = 1.06;
bucky('w_bucky', false); bucky('w_bucky_x', true);

// 두 번 솟는 물기둥의 판정은 유지하고 그림은 breakerwall.js에서 건다.
function namor(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.32, 0.56, 0.94], w: [0.26, 0.26, 0.48], k: U.km.namorx, desc: '물기둥을 두 번 솟구치고 큰 물의 고리로 덮쳐 둘레 3칸 적에게 모두 280%. 14초 동안 젖게 하고 7초 동안 느리게 하며 두 칸 밀어낸다. 약점: 물가에서 세고 모래 위에서 가장 약하다.' }
    : { beats: [0.34, 0.68], w: [0.45, 0.55], k: U.km.namor, desc: '물기둥을 두 번 솟구쳐 둘레 3칸 적에게 모두 210%. 10초 동안 젖게 하고 한 칸 밀어낸다. 약점: 물가에서 세고 모래 위에서 가장 약하다.' });
}
U.km.namor = 1.1; U.km.namorx = 1.14;
namor('w_namor', false); namor('w_namor_x', true);

function shuri(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.3, 0.5, 0.86], w: [0.26, 0.26, 0.48], k: U.km.shurix, desc: '손등의 대포로 세 번 쏘고 마지막엔 두 손의 빛을 겹쳐 직선 5칸에 모두 320%. 방어를 10초 동안 25% 낮춘다. 둘레 3칸 아군은 게이지 +30. 약점: 싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다.' }
    : { beats: [0.3, 0.6], w: [0.45, 0.55], k: U.km.shuri, desc: '손등의 대포로 두 번 쏘아 직선 5칸에 모두 250%. 방어를 8초 동안 20% 낮춘다. 둘레 2칸 아군은 게이지 +20. 약점: 싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다.' });
}
U.km.shuri = 1.09; U.km.shurix = 1.13;
shuri('w_shuri', false); shuri('w_shuri_x', true);

// 연기 사이로 사라지는 두 기술의 판정. 향로와 반달칼은 smokepot.js에서 그린다.
function kurt(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.14, 0.3, 0.52], w: [0.25, 0.25, 0.5], k: U.km.kurtx, desc: '연기 구름을 남기며 적 다섯 사이를 세 번 옮겨 다녀 기공 모두 210%. 7초 동안 느리게 하고 게이지를 25 깎는다. 약점: 둘레 2칸에 아군이 없으면 세고 둘 이상이면 약하다.' }
    : { beats: [0.14, 0.34], w: [0.45, 0.55], k: U.km.kurt, desc: '연기를 남기며 적 다섯 사이를 두 번 옮겨 다녀 기공 모두 160%. 5초 동안 느리게 한다. 유황 냄새가 난다. 약점: 둘레 2칸에 아군이 없으면 세고 둘 이상이면 약하다.' });
}
U.km.kurt = 1.12; U.km.kurtx = 1.18;
kurt('w_kurt', false); kurt('w_kurt_x', true);

// ───────── 고스트 · 몸째로 지나간다 ─────────
// 마법 피해와 회복 비율은 그대로 두고, 연출은 glasskama.js에서 그린다.
function ghost(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.3, 0.5, 0.86], w: [0.26, 0.26, 0.48], k: U.km.ghostx, desc: '깜빡이며 직선 5칸의 적을 세 번 몸째로 지나가 마법 모두 320%. 준 피해의 40%를 회복하고 8초 동안 느리게 하며 게이지를 30 깎는다. 약점: 둘레 2칸에 아군이 없으면 세고 둘 이상이면 약하다.' }
    : { beats: [0.3, 0.6], w: [0.45, 0.55], k: U.km.ghost, desc: '깜빡이며 직선 5칸의 적을 두 번 몸째로 지나가 마법 모두 250%. 준 피해의 30%를 회복하고 6초 동안 느리게 한다. 약점: 둘레 2칸에 아군이 없으면 세고 둘 이상이면 약하다.' });
}
U.km.ghost = 1.06; U.km.ghostx = 1.1;
ghost('w_ghost', false); ghost('w_ghost_x', true);

})();
