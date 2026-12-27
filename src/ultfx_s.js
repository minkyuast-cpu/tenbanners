// 명품 필살기 (s): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   우리 역사와 옛이야기의 인물들, 저마다 그 이야기의 한 장면: 장영실 = 불화살 수레와 혼천의, 최무선 = 불꽃과 화포 배, 정평구 = 비거, 선덕여왕 = 첨성대와 별자리, 안용복 = 고깃배와 두 바위섬,
//   정약용 = 거중기와 성문, 허준 = 펼친 책과 스물다섯 권, 장금 = 차려지는 밥상, 심청 = 바다와 연꽃
//   회복 기술은 쓰는 순간에 채워진다: 큰 그림은 사람들 뒤쪽 위에 세워 숫자를 가리지 않는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
// ── 함께 쓰는 붓 ──
function poly(g, a) { g.beginPath(); g.moveTo(a[0], a[1]); for (var i = 2; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.closePath(); g.fill(); }
function col(g, c, a) { g.fillStyle = c; poly(g, a); }
function box(g, c, x, y, w, h) { g.fillStyle = c; g.fillRect(x, y, w, h); }
function ball(g, c, x, y, r, r2) { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, r, r2 || r, 0, 0, 7); g.fill(); }
function open(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); c.a0 = c.ang; c.o = [c.ux, c.uy]; c.s = c.dx < -0.01 ? -1 : 1; return c; }
function reg(id, big, o) { o.tier = big ? 5 : 4; o.guest = id; o.own = 1; X.reg('w_' + id + (big ? '_x' : ''), o); }
function both(fn) { fn(false); fn(true); }

// 장영실의 신기전은 starclock.js에서 타격 시각에 맞춰 쏜다.

// 최무선의 화통과 화포 배는 firewheel.js에서 그린다.

// ───────── 정평구 · 비거 ─────────
both(function (big) {
  var B = big ? [0.42, 0.56, 0.7, 0.84, 1.16] : [0.42, 0.58, 0.78];
  if (!U.combo('w_jeongpyeonggu' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 1, 2.4], k: 1.17, desc: '성 위로 비거를 띄워 직선 7칸에 돌을 네 번 떨어뜨리고, 마지막에 큰 바위를 떨군다. 모두 더해 230%. 둘레 3칸 아군에게 보호막(공격의 110%), 게이지 +30.' } : { beats: B, w: [1, 1, 1.3], k: 1.12, desc: '비거를 타고 직선 6칸 위를 날며 돌을 세 번 떨어뜨린다. 모두 더해 180%. 둘레 2칸 아군에게 보호막(공격의 80%)을 씌우고 게이지 +20.' })) return;
  reg('jeongpyeonggu', big, {
    motion: big ? '비거 세 대가 날고 성문에 등이 켜진다' : '푸른 비거가 돌을 두 발씩 떨군다',
    cast: function (c) { DS.kiteWing.start(open(c),big); },
    pulse: function (c) { DS.kiteWing.drop(c,false); },
    beat: function (c,i,last) { DS.kiteWing.drop(c,last); },
    cancel: function (c) { DS.kiteWing.cancel(c); }
  });
});

// 선덕여왕의 첨성대와 별자리는 starlens.js에서 그린다.

// ───────── 안용복 · 고깃배와 두 바위섬 ─────────
both(function (big) {
  var B = big ? [0.4, 0.56, 0.72, 1.3] : [0.36, 0.52, 0.8];
  if (!U.combo('w_anyongbok' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3], k: 1.12, desc: '두 바위섬 앞에서 직선 6칸을 물결로 세 번 쓸고, 배를 탄 큰 파도로 한 번 더 덮친다. 모두 더해 240%, 3칸 밀어내고 젖게 하며 게이지를 깎는다.' } : { beats: B, w: [1, 1, 1.5], k: 1.1, desc: '「여기는 우리 바다다!」 큰 물결에 배를 태워 직선 5칸을 세 번 쓸어 간다. 모두 더해 180%, 2칸 밀어내고 젖게 한다.' })) return;
  reg('anyongbok', big, {
    motion: big ? '두 섬 사이로 붉은 돛 펴기' : '세 물결에 흰 돛 띄우기',
    cast: function (c) { DS.islandWake.start(open(c),big); },
    pulse: function (c) { DS.islandWake.hit(c,false); },
    beat: function (c,i,last) { DS.islandWake.hit(c,last); },
    cancel: function (c) { DS.islandWake.cancel(c); }
  });
});

// 정약용의 거중기와 성문은 liftgate.js에서 실제 낙하 시각에 맞춰 그린다.

// 허준. 회복을 받을 때마다 펴는 책과 약초는 apothecary.js에서 그린다.
both(function (big) {
  reg('heojun', big, {
    motion: big ? '다섯 권씩 펴는 약책' : '책에서 자라는 산삼',
    cast: function (c) {
      open(c).dim(.45).castPose('#5ec48a').sfx('chant').light(c.ux, c.uy - 1, 42, '#ffd86a', .45, .6);
      DS.apothecary.start(c, big);
    },
    pulse: function (c) { DS.apothecary.turn(c, false); },
    beat: function (c, i, last) { DS.apothecary.turn(c, last); },
    cancel: function (c) { DS.apothecary.cancel(c); }
  });
});

// 장금의 밥그릇과 다섯 칸 찬합은 royalmeal.js에서 회복할 때마다 연다.

// ───────── 심청 · 바다와 연꽃 ─────────
// 치맛자락은 물결에, 두 팔과 댕기는 떠오르는 높이에 맞춘다.
function girl(g,w,rise){
  var ink='#21172e',skin='#ffcf9c',red='#bf2145',gold='#fabc57',silk='#fffcf1';
  g.fillStyle='#bc4866';g.beginPath();g.moveTo(-4,-19);
  g.quadraticCurveTo(-15,-4,-14-w,12);g.quadraticCurveTo(-w,18,14-w,12);
  g.quadraticCurveTo(14,-4,4,-19);g.fill();
  col(g,'#fec2c0',[-4,-18,-12-w,11,-3-w,14,8-w,12,5,-16]);
  col(g,silk,[-2,-18,-7-w,11,-1-w,13,3-w,11,2,-18]);
  col(g,'#e68188',[4,-16,4-w,10,8-w,8]);
  for(var s=-1;s<=1;s+=2){
    var hand=-15-12*rise+s*w*.73;
    ball(g,skin,s*18,hand,2);
    col(g,'#caa6bd',[s*4,-27,s*18,hand-2,s*16,hand+4,s*8,hand+4,s*4,-17]);
    col(g,silk,[s*4,-28,s*18,hand-2,s*16,hand+2,s*8,hand+2,s*4,-19]);
    col(g,red,[s*16,hand-3,s*18,hand-2,s*16,hand+3,s*14,hand+2]);
  }
  col(g,silk,[-6,-28,6,-28,6,-17,-6,-17]);
  col(g,'#1f6174',[-4,-28,0,-24,4,-28,6,-27,1,-22,-2,-22,-6,-27]);
  col(g,red,[-6,-18,6,-18,6,-16,-6,-16]);
  col(g,red,[0,-22,4,-24,3,-20,5-w,-11,2-w,-9]);
  ball(g,gold,1,-22,1.4);
  ball(g,ink,0,-34,6.7);ball(g,skin,.4,-33,4.9);
  col(g,ink,[-6,-34,-3,-39,3,-39,6,-33,1,-36,-2,-34]);
  box(g,ink,-2.7,-33,1.9,1);box(g,ink,1.4,-33,1.9,1);
  for(var i=0;i<6;i++)ball(g,ink,-5-i*(.76+rise)-w*i/6,-33+i*3.3,2.4-i*.13);
  var x=-9-w-5*rise;
  col(g,red,[x-2,-18,x+2,-18,x+1,-11,x-4,-8]);
  ball(g,red,-5,-37,2.6);ball(g,gold,-5,-37,1.3);
}
both(function (big) {
  reg('simcheong', big, {
    motion: big ? '네 번 피어나는 연꽃' : '',
    cast: function (c) { open(c); DS.tales.start(c, big, c.s, girl); },
    pulse: function (c) { DS.tales.tide(c, false); },
    beat: function (c, i, last) { DS.tales.tide(c, last); },
    cancel: function (c) { DS.tales.cancel(c); }
  });
});
})();
