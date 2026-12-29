// 명품 필살기 (l): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   그림을 맡은 일곱 명: 아오키지 · 가프 · 토도 · 조자룡 · 장비 · 슈타르크 · 렌지. 저마다 다른 실루엣(얼음덩이, 주먹, 손뼉, 창끝, 다리와 북, 도끼, 뼈 뱀)이 산다.
//   엔진의 세기는 그대로 두고, 이미 박자가 있으면 그 박자에 그림을 맞춘다. 한 방을 나눌 때만 U.combo 로 박자를 만든다 (tools/skdmg.js 로 0.97~1.05배).
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
function con(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); }

// 큰 주먹과 접히는 땅은 starpress.js가 그린다. 박자와 배율은 그대로 둔다.
function nupi(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.36, 0.9], w: [0.4, 0.6], k: U.km.nupix, desc: '주먹을 두 번 내리꽂아 둘레 2칸 적에게 모두 270%. 두 칸 밀어내고 6초 동안 느리게 한다. 땅이 한 번 접혔다 펴진다. 약점: 쉰 살부터 세고 서른 살 아래면 약하다.' }
    : { beats: [0.4], w: [1], k: 1 });
}
U.km.nupix = 1.06;
nupi('w_nupi', false); nupi('w_nupi_x', true);

// 손뼉과 주먹 그림은 palmshift.js에서 판정마다 잇는다.
function todo(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.3, 0.58, 0.95], w: [0.25, 0.25, 0.5], k: U.km.todox, desc: '손뼉을 두 번 쳐 자리를 바꾸고 검은 불꽃의 주먹을 꽂아 둘레 2칸 적에게 모두 300%. 두 칸 밀어내고 6초 동안 느리게 한다. 약점: 둘레 3칸에 아군이 셋 이상이면 세고 아무도 없으면 약하다.' }
    : { beats: [0.34, 0.66], w: [0.45, 0.55], k: U.km.todo, desc: '손뼉을 쳐 자리를 바꾸고 주먹을 꽂아 어리둥절한 둘레 2칸 적에게 모두 230%. 한 칸 밀어낸다. 약점: 둘레 3칸에 아군이 셋 이상이면 세고 아무도 없으면 약하다.' });
}
U.km.todo = 1.06; U.km.todox = 1.1;
todo('w_todo', false); todo('w_todo_x', true);

// 박자와 배율은 여기에 두고 강철 팔은 rivetguard.js가 그린다.
function alphonse(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.38, 0.62, 1.0], w: [0.26, 0.26, 0.48], k: U.km.alphonsex, desc: '피로 쓴 진에서 돌주먹을 세 번 솟구쳐 둘레 2칸 적에게 모두 310%, 두 칸 밀어낸다. 6초 동안 나를 노리게 하고 내 방어가 10초 동안 30% 오른다. 약점: 체력이 90% 이상이면 세고 절반 아래면 약하다.' }
    : { beats: [0.4, 0.75], w: [0.45, 0.55], k: U.km.alphonse, desc: '연성진을 그리고 들이받은 뒤 땅에서 돌주먹을 솟구쳐 둘레 2칸 적에게 모두 240%, 한 칸 밀어낸다. 5초 동안 나를 노리게 한다. 약점: 체력이 90% 이상이면 세고 절반 아래면 약하다.' });
}
U.km.alphonse = 1.06; U.km.alphonsex = 1.08;
alphonse('w_alphonse', false); alphonse('w_alphonse_x', true);

// ───────── 조자룡 · 장판파 단기 / 일신시담 ─────────
function zhaoyun(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.28, 0.48, 0.85], w: [0.25, 0.25, 0.5], k: U.km.zhaoyunx, desc: '창끝으로 뚫고, 아기를 품에 안은 채 흰 말로 직선 8칸을 꿰뚫고 지나가 모두 280%, 내 방어 +60% (12초). 둘레 3칸 적은 나를 노린다. 약점: 적에게 둘러싸이면 세고, 아군이 넉넉하면 약하다.' }
    : { beats: [0.3, 0.55], w: [0.45, 0.55], k: U.km.zhaoyun, desc: '직선 6칸을 홀로 두 번 뚫고 달려 길 위의 적에게 모두 220%, 내 방어 +40% (10초). 둘레 2칸 적은 나를 노린다. 약점: 적에게 둘러싸이면 세고, 아군이 넉넉하면 약하다.' });
  X.reg(sid, { tier: big ? 5 : 4, guest: 'zhaoyun', own: 1,
    motion: big ? '열두 비늘을 모아 은빛 방패로' : '붉은 술 달린 창으로 두 번 돌파',
    cast: function (c) { con(c); DS.dragonPath.start(c, big); },
    pulse: function (c) { DS.dragonPath.tap(c, false); },
    beat: function (c, i, last) { DS.dragonPath.tap(c, last); },
    cancel: function (c) { DS.dragonPath.cancel(c); }
  });
}
U.km.zhaoyun = 1.06; U.km.zhaoyunx = 1.06;
zhaoyun('w_zhaoyun', false); zhaoyun('w_zhaoyun_x', true);

// 장판교에 남는 메아리. 첫 외침과 달리 적을 멈추는 박자는 끝에 온다.
[false,true].forEach(function(big){
  X.reg(DS.wiUlt('zhangfei',big),{tier:big?5:4,guest:'zhangfei',own:1,
    motion:big?'두 북이 울리고 다리가 갈라진다':'',
    cast:function(c){con(c);DS.bridgeCry.start(c,big);},
    pulse:function(c){DS.bridgeCry.strike(c,false);},
    beat:function(c,i,last){DS.bridgeCry.strike(c,last);},
    cancel:function(c){DS.bridgeCry.cancel(c);}
  });
});

// ───────── 슈타르크 · 섬천격 / 스승의 한 방 ─────────
function stark(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.34, 0.56, 0.92], w: [0.26, 0.26, 0.48], k: U.km.starkx, desc: '도끼로 세 번 내리찍어 (마지막은 스승의 도끼와 함께) 직선 5칸에 모두 320%. 방어를 10초 동안 25% 낮춘다. 둘레 3칸 아군은 게이지 +30. 약점: 길이 좁으면 세고 사방이 트이면 약하다.' }
    : { beats: [0.36, 0.64], w: [0.45, 0.55], k: U.km.stark, desc: '도끼를 내리찍고 땅을 갈라 직선 5칸에 모두 250%. 방어를 8초 동안 20% 낮춘다. 해냈다는 얼굴에 둘레 2칸 아군은 게이지 +20. 약점: 길이 좁으면 세고 사방이 트이면 약하다.' });
}
U.km.stark = 1.06; U.km.starkx = 1.1;
stark('w_stark', false); stark('w_stark_x', true);

// ───────── 아바라이 렌지 · 짖어라, 자비마루 / 비골대포 ─────────
function renji(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.32, 0.58, 0.95], w: [0.25, 0.25, 0.5], k: U.km.renjix, desc: '뼈로 된 큰 뱀이 두 번 물고 입을 벌려 붉은 빛을 쏘아 직선 5칸에 모두 350% (둔화된 적에게 1.3배). 밀어내고 게이지를 50 깎고 10초 동안 표식(+25%). 약점: 보스나 강적 앞에서 세고, 시시한 적에게는 약하다.' }
    : { beats: [0.3, 0.62], w: [0.45, 0.55], k: U.km.renji, desc: '마디로 나뉜 칼이 뱀처럼 두 번 늘어나 직선 4칸에 모두 270% (둔화된 적에게 1.3배). 한 칸 밀어내고 게이지를 40 깎는다. 약점: 보스나 강적 앞에서 세고, 시시한 적에게는 약하다.' });
}
U.km.renji = 1.06; U.km.renjix = 1.1;
renji('w_renji', false); renji('w_renji_x', true);

})();
