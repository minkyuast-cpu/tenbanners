// 명품 필살기 (q): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   옛이야기에서 한 장면씩:
//   장보고 = 항구를 잇는 돛배, 레오니다스 = 창 사이에 맞물리는 청동 방패,
//   아킬레우스 = 청동 방패와 두 말, 서산대사 = 물고기 풍경과 눈 덮인 산문,
//   사명대사 = 주먹마다 울리는 큰 종, 왕건 = 상륙 널판과 아군이 달려온 물길, 권율 = 행주치마로 나른 돌의 소나기, 양만춘 = 성루의 각궁과 봉화 아래 펼쳐지는 금빛 날개
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
function cast0(c, col, pose, t, amp) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); c.a0 = c.ang; c.o = [c.ux, c.uy]; c.s0 = c.dx < -0.01 ? -1 : 1; c.dim(t + 0.6).castPose(col); if (!c.calm) c.pose(pose, t, amp); }

// 첫 바람과 보호막의 순서가 서로 다르다. 항구와 배는 searoad.js에서 그린다.
function jangbogo(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'jangbogo', own: 1,
    motion: big ? '세 항구를 잇는 붉은 돛' : '순풍을 탄 흰 돛',
    cast: function (c) { cast0(c, '#ffd24a', 'rise', 0.3, 3); c.sfx('water'); DS.searoad.start(c, big); },
    pulse: function (c) { DS.searoad.arrive(c, false); },
    beat: function (c, i, last) {
      DS.searoad.arrive(c, last);
      c.boom('buff').light(c.ux, c.uy, big ? 40 : 32, '#ffd24a', 0.65, 0.4);
    },
    cancel: function (c) { DS.searoad.cancel(c); }
  });
}
jangbogo('w_jangbogo', false); jangbogo('w_jangbogo_x', true);

// ───────── 레오니다스 · 먼저 거는 강화에 따라 청동 방패와 창의 순서를 바꾼다.
[false,true].forEach(function(big){
  X.reg(DS.wiUlt('leonidas',big),{tier:big?5:4,guest:'leonidas',own:1,
    motion:big?'붉은 창을 방패로 감싸기':'',
    cast:function(c){
      if(DS.WI_FXH&&DS.WI_FXH.con)DS.WI_FXH.con(c);
      DS.shieldWall.start(c,big);
    },
    pulse:function(c){DS.shieldWall.ready(c,false);},
    beat:function(c,i,last){DS.shieldWall.ready(c,last);},
    cancel:function(c){DS.shieldWall.cancel(c);}
  });
});

// 항우의 역발산과 기개세는 mountainfall.js에서 그린다.
// 기본은 한순간에 다섯 번, 각성은 따로 여섯 번. 창과 방패는 bronze.js에서 그린다.
function achilles(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'achilles', own: 1,
    motion: big ? '두 말이 달려와 여섯 번 찌르기' : '창 다섯 자루를 한꺼번에 찌르기',
    cast: function (c) { cast0(c, '#ffc54b', 'back', big ? .11 : .07, 3); c.sfx('swoosh'); DS.bronze.start(c, big); },
    pulse: function (c) { DS.bronze.tap(c, false); },
    beat: function (c, i, last) { DS.bronze.tap(c, last); },
    cancel: function (c) { DS.bronze.cancel(c); }
  });
}
achilles('w_achilles', false); achilles('w_achilles_x', true);

// 서산대사의 풍경과 산문은 templebell.js에서 첫 가호부터 따로 그린다.

// 사명대사의 범종과 대신 지킬 동료는 bronzepeal.js에서 실제 타격과 함께 그린다.

// ───────── 왕건 · 함께 내린 사람과 방어가 오른 사람은 각각 전투에서 읽는다.
[false,true].forEach(function(big){
  X.reg(DS.wiUlt('wanggeon',big),{tier:big?5:4,guest:'wanggeon',own:1,
    motion:big?'세 깃발을 한 줄로 잇기':'뱃머리에서 널판 내리기',
    cast:function(c){
      if(DS.WI_FXH&&DS.WI_FXH.con)DS.WI_FXH.con(c);
      DS.shoreParty.start(c,big);
    },
    beat:function(c,i,last){DS.shoreParty.land(c,last);},
    cancel:function(c){DS.shoreParty.cancel(c);}
  });
});

// 행주치마와 돌팔매는 stoneapron.js에서 예고한 칸에 맞춰 그린다.

// ───────── 양만춘 · 화살은 모으는 동안 떠나서 실제 판정과 동시에 닿는다.
[false,true].forEach(function(big){
  var sid=DS.wiUlt('yangmanchun',big),S=DS.SKILLS[sid];if(!S)return;
  U.combo(sid,{beats:[big?.75:.6],w:[1],desc:S.desc});
  X.reg(sid,{tier:big?5:4,guest:'yangmanchun',own:1,
    motion:big?'봉화 아래 금빛 활 펴기':'성벽에서 각궁 당기기',
    cast:function(c){
      if(DS.WI_FXH&&DS.WI_FXH.con)DS.WI_FXH.con(c);
      DS.fortressBow.start(c,big);
    },
    beat:function(c,i,last){DS.fortressBow.hit(c,last);},
    cancel:function(c){DS.fortressBow.cancel(c);}
  });
});
})();
