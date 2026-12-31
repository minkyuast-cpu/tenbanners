// 명품 필살기 (d): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
// 늘어나는 팔과 푸른 연타는 kilnrush.js와 escapement.js에서 맡는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var W = '#ffffff';
function cast0(c, col, pose, t, amp) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); c.o = [c.ux, c.uy]; c.dim(t + 0.6).castPose(col); if (!c.calm) c.pose(pose, t, amp); }
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }
// 여의봉은 여덟 타, 각성은 스물네 타씩 세 바퀴. 분신이 나온 자리는 마지막 사건에서 읽는다.
[false,true].forEach(function(big){
  X.reg(DS.wiUlt('sunwukong',big),{tier:big?5:4,guest:'sunwukong',own:1,
    motion:big?'구름을 감는 여의봉 셋':'',
    cast:function(c){
      if(DS.WI_FXH&&DS.WI_FXH.con)DS.WI_FXH.con(c);
      DS.cloudStaff.start(c,big);
    },
    pulse:function(c){DS.cloudStaff.hit(c,false);},
    beat:function(c,i,last){DS.cloudStaff.hit(c,last);},
    cancel:function(c){DS.cloudStaff.cancel(c);}
  });
});

// 힘을 모으는 동안에는 방향만 보여 주고, 주먹이 닿으면 그 자리에 바람길을 낸다.
function saita(sid,big){
  var S=DS.SKILLS[sid];if(!S)return;
  U.combo(sid,{beats:[big?1.15:.95],w:[1],desc:S.desc});
  X.reg(sid,{tier:big?5:4,guest:'saita',own:1,
    cast:function(c){cast0(c,'#ffe1bc','sink',.2,1);DS.palmWind.open(c,false);},
    beat:function(c){
      var T=tgt(c);
      if(!c.calm)c.lunge(c.dx,c.dy);
      DS.palmWind.land(c,T,false,big,true,0);
      c.boom('punch').shake(big?.45:.32).stop(big?.09:.07).flash(W,big?.08:.05).light(T.x,T.y,big?36:26,W,.77,.21);
      c.fx('crack',{x:T.x,y:T.y+.3,r:big?30:22,n:7,c:'#ffe45c',dur:1.45});
      c.spray(T.x,T.y-.2,[W,'#d7e9ff','#da7a4a'],big?12:7,c.ang,.28,{spd:170,up:16,life:.5,size:2});
      if(big)c.at(.2,function(){c.sfx('wind');});
    },
    cancel:function(c){DS.palmWind.cancel(c);}
  });
}
saita('w_saita',false);saita('w_saita_x',true);

// 모아 치기와 여진을 나누기 전의 두 박자. 풍압과 회오리는 stormbellows.js에서 그린다.
function allmight(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (big) U.combo(sid, { beats: [0.6, 1.25], w: [0.4, 0.6], k: U.m.am, desc: '2칸 안의 적 하나를 앞에서 한 번, 하늘에서 한 번 내리쳐 모두 기공 460%. 세 칸 밀어내고 게이지를 40 깎는다. 남은 불씨를 다 쓴다. 약점: 싸움에서 처음 쓸 때 세고 그다음부터는 약하다.' });
  else U.combo(sid, { beats: [0.6], w: [1], desc: S.desc });
}
allmight('w_allmight', false); allmight('w_allmight_x', true);

// 손바닥을 펼친 뒤 마지막 주먹은 마지막 판정에서만 내려온다. 그림은 palmwind.js.
function netero(sid,big){
  var S=DS.SKILLS[sid];if(!S||!S.beats)return;
  X.reg(sid,{tier:big?5:4,guest:'ali',own:1,
    cast:function(c){
      cast0(c,'#ffcd55','sink',S.beats[1]-.1,2);
      c.sfx('holy');DS.palmWind.open(c,true);
    },
    beat:function(c,i,last){
      var T=tgt(c);
      if(!i){c.light(c.o[0],c.o[1]-.6,24,'#ffd468',.43,.36);return;}
      DS.palmWind.land(c,T,true,big,last,i);
      if(!last){c.sfx('slam').shake(.13).light(T.x,T.y,18,'#ffe9a4',.44,.13);return;}
      c.boom('quakeHit').shake(big?.45:.3).stop(big?.08:.06).light(T.x,T.y,big?34:25,'#ffe8ac',.62,.23);
      c.fx('crack',{x:T.x,y:T.y+.3,r:big?30:22,n:7,c:'#ffbc47',dur:1.3});
      c.burst(T.x,T.y,['#d57453','#ffd46e',W],big?9:5,{spd:48,up:55,life:.55,grav:150,size:2});
    },
    cancel:function(c){DS.palmWind.cancel(c);}
  });
}
netero('w_ali',false);netero('w_ali_x',true);

// 네 차례의 주먹은 원래대로 나누고, 주먹 사이에 달리는 눈꽃은 hailrose.js에서 그린다.
function akaza(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  U.combo(sid, { beats: [0.5, 0.64, 0.78, 1.05], w: [0.2, 0.2, 0.2, 0.4], k: (big ? U.m.akx : U.m.ak) || 1, desc: S.desc.replace('둘레 3칸 적에게 기공', '둘레 3칸 적에게 곧은 주먹을 네 번 뻗어 모두 기공') });
}
U.m.ak = 1.26; U.m.akx = 1.2;      // 아카자: 네 번 나눠 때리면 방어에 네 번 깎인다. 옛 한 방과 같게 잰 배수 (tools/skdmg.js)
akaza('w_akaza', false); akaza('w_akaza_x', true);

})();
