// 명품 필살기 (ah): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   맡은 아홉 명: 호크아이 · 레드 가디언 · 캐시 랭 · 존 워커 · 호아킨 토레스 · 음바쿠 · 케이트 비숍 · 옐레나 · 아투마.
//   얼굴 대신 물건 · 그림자 · 동작으로, 짙은 윤곽의 큰 덩어리와 끝이 말리는 물결: 큰 활과 화살 비, 몸통 돌진, 커지는 운동화, 도는 방패, 작은 정찰기, 눈 덮인 산과 봉, 갖가지 화살촉, 전기 침, 큰 무기와 고래. 문양과 로고는 없다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
function wait(sid, T) { var S = DS.SKILLS[sid]; if (S && !S.beats && !S.fall) U.combo(sid, { beats: [T], w: [1], k: 1 }); }
// 화살 비의 판정은 같은 순서로 등록하고, 활과 화살촉은 fletching.js에서 함께 그린다.
function klintu(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.14, 0.3, 0.52], w: [0.25, 0.25, 0.5], k: U.km.klintux, desc: '큰 활로 화살 비를 쏘고 꽂힌 촉을 터뜨려 적 다섯에게 모두 200%. 표식으로 10초 동안 피해를 25% 더 받게 하고 화상 6초. 약점: 멀리서 쏘면 세고 적이 붙으면 약하다.' }
    : { beats: [0.14, 0.34], w: [0.45, 0.55], k: U.km.klintu, desc: '큰 활로 두 번 쏘아 적 다섯에게 화살을 한 대씩 모두 160%. 표식으로 8초 동안 피해를 20% 더 받게 한다. 하나도 안 빗나간다. 약점: 멀리서 쏘면 세고 적이 붙으면 약하다.' });
}
U.km.klintu = 1.17; U.km.klintux = 1.26;
klintu('w_klintu', false); klintu('w_klintu_x', true);

// ───────── 레드 가디언 · 몸통 돌진 ─────────
function redg(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.3, 0.5, 0.86], w: [0.26, 0.26, 0.48], k: U.km.redgx, desc: '몸통으로 세 번 밀어붙여 직선 4칸에 모두 320%. 7초 동안 나를 노리게 하고 두 칸 밀어낸다. 내 방어가 10초 동안 30% 오른다. 약점: 쉰 살부터 세고 서른 살 아래면 약하다.' }
    : { beats: [0.3, 0.6], w: [0.45, 0.55], k: U.km.redg, desc: '직선 4칸을 배로 두 번 밀고 달려 모두 250%. 6초 동안 나를 노리게 하고 한 칸 밀어낸다. 약점: 쉰 살부터 세고 서른 살 아래면 약하다.' });
}
U.km.redg = 1.06; U.km.redgx = 1.1;
redg('w_redg', false); redg('w_redg_x', true);

// 캐시 랭. 돌진 판정은 같은 순서에 두고 운동화와 여진은 treadshift.js에서 그린다.
wait('w_cassie', 0.42); wait('w_cassie_x', 0.5);

// 존 워커. 방패가 접히는 움직임은 cornerguard.js. 기본 시전 시간은 그대로 둔다.
wait('w_walker', 0.4); wait('w_walker_x', 0.46);

// 호아킨의 정찰기와 표식은 kitepatrol.js에서 실제 박자를 읽는다.
function joaquin(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.14, 0.3, 0.52], w: [0.25, 0.25, 0.5], k: U.km.joaquinx, desc: '정찰기 둘이 엇갈려 날며 적 넷을 세 번 쏘아 모두 220%. 표식으로 12초 동안 피해를 30% 더 받게 한다. 둘레 3칸 아군은 게이지 +30. 나는 자리를 옮긴다. 약점: 서른 살 아래면 세고 쉰 살부터는 약하다.' }
    : { beats: [0.14, 0.34], w: [0.45, 0.55], k: U.km.joaquin, desc: '작은 정찰기로 적 넷을 두 번 쏘아 모두 170%. 표식으로 10초 동안 피해를 25% 더 받게 한다. 둘레 3칸 아군은 게이지 +20. 약점: 서른 살 아래면 세고 쉰 살부터는 약하다.' });
}
U.km.joaquin = 1.12; U.km.joaquinx = 1.18;
joaquin('w_joaquin', false); joaquin('w_joaquin_x', true);

// 눈 덮인 산과 봉, 산울림은 ridgecall.js가 박자별로 그린다.
function mbaku(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.32, 0.56, 0.94], w: [0.26, 0.26, 0.48], k: U.km.mbakux, desc: '두 번 포효하고 나무 봉을 크게 내리쳐 둘레 2칸 적에게 모두 290%. 두 칸 밀어내고 게이지를 45 깎는다. 둘레 3칸 아군은 게이지 +25. 약점: 둘레 2칸에 숲이 있으면 세고 없으면 약하다.' }
    : { beats: [0.34, 0.68], w: [0.45, 0.55], k: U.km.mbaku, desc: '짖듯이 호통을 치고 봉을 내리쳐 둘레 2칸 적에게 모두 220%. 두 칸 밀어내고 게이지를 30 깎는다. 약점: 둘레 2칸에 숲이 있으면 세고 없으면 약하다.' });
}
U.km.mbaku = 1.1; U.km.mbakux = 1.16;
mbaku('w_mbaku', false); mbaku('w_mbaku_x', true);

function kate(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.14, 0.3, 0.52], w: [0.25, 0.25, 0.5], k: U.km.katex, desc: '갖가지 촉의 화살을 쏘고 마지막에 다 함께 터뜨려 적 넷에게 모두 220%. 8초 동안 느리게 하고 한 칸 밀어내며 표식을 건다. 약점: 멀리서 쏘면 세고 적이 붙으면 약하다.' }
    : { beats: [0.14, 0.34], w: [0.45, 0.55], k: U.km.kate, desc: '이름표 붙은 화살 넷을 두 번 쏘아 적 넷에게 모두 170%. 6초 동안 느리게 하고 한 칸 밀어낸다. 뭐가 터질지는 쏴 봐야 안다. 약점: 멀리서 쏘면 세고 적이 붙으면 약하다.' });
}
U.km.kate = 1.16; U.km.katex = 1.24;
kate('w_kate', false); kate('w_kate_x', true);

// 옐레나의 단발과 두 발은 이대로 두고, 전기 침을 거두는 동작은 coilpin.js에서 그린다.
function yelena(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.36, 0.8], w: [0.4, 0.6], k: U.km.yelenax, desc: '찌릿한 침을 두 번 쏘아 5칸 안의 적 하나에게 모두 400%. 게이지를 70 깎고 10초 동안 느리게 한다. 나는 자리를 옮긴다. 약점: 둘레 3칸에 적이 한 명이면 세고 셋 이상이면 약하다.' }
    : { beats: [0.42], w: [1], k: 1 });
}
U.km.yelenax = 1.03;
yelena('w_yelena', false); yelena('w_yelena_x', true);

// ───────── 아투마 · 큰 무기와 고래 ─────────
// 피해와 순서만 여기서 정하고 두 물결과 고래의 움직임은 surfcleaver.js에서 그린다.
function attuma(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.32, 0.56, 0.94], w: [0.26, 0.26, 0.48], k: U.km.attumax, desc: '큰 무기를 두 번 휘돌리고 고래를 솟구쳐 내려앉혀 둘레 3칸 적에게 모두 280%. 14초 동안 젖게 하고 7초 동안 느리게 하며 두 칸 밀어낸다. 약점: 둘레에 적이 많을수록 세고, 적이 하나뿐이면 약하다.' }
    : { beats: [0.34, 0.68], w: [0.45, 0.55], k: U.km.attuma, desc: '큰 무기를 두 번 휘돌리며 물살과 함께 둘레 3칸 적에게 모두 210%. 10초 동안 젖게 하고 한 칸 밀어낸다. 약점: 둘레에 적이 많을수록 세고, 적이 하나뿐이면 약하다.' });
}
U.km.attuma = 1.06; U.km.attumax = 1.1;
attuma('w_attuma', false); attuma('w_attuma_x', true);

})();
