// 깃발과 돌바닥은 보스가 떠난 뒤에도 처음 자리에 남는다. 위협을 알리는 빛이나 원과 겹치지 않게 새긴다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (typeof document === 'undefined' || typeof Path2D === 'undefined' || !DS.View) return;
var V = DS.View.prototype, ambient = V.drawAmbient;
// 땅마다 천과 실, 바닥돌을 함께 고른다. 한 장을 구울 때만 쓰는 좌우 대칭 문양.
var kinds = {
  leaf: ['#133735','#217358','#58ad71','#ffecae','#697565', 'M0 -4L2.1 -1 0 2 -2.1 -1Z M0 4Q-4 3 -4 -1L0 2.5 4 -1Q4 3 0 4'],
  fire: ['#481935','#a63633','#fa7535','#ffe5a1','#765955', 'M-1 4Q-5 2 -3 -2L-2 0Q0 -2 0 -5L2 0 3 -2Q5 2 1 4L0 1Z'],
  wave: ['#132747','#195888','#32b7b1','#e1ffdf','#536b77', 'M-4 2Q-1 -6 3 -2Q4 -1 3 1Q2 -2 -1 2L0 2Q2 1 4 2Q1 5 -4 2'],
  sun: ['#4f2335','#a54e27','#df9840','#fff0b5','#97715b', 'M0 -5L1 -2 3 -3 2 -1 4 0 2 1 3 3 1 2 0 5 -1 2 -3 3 -2 1 -4 0 -2 -1 -3 -3 -1 -2Z M0 -2L-1.5 0 0 2 1.5 0Z'],
  ice: ['#293366','#4375b7','#82ccd8','#f4ffff','#7285a6', 'M0 -5L2 0 0 5 -2 0Z M-4 -2L-2 0 -2 2 -4 0Z M4 -2L2 0 2 2 4 0Z'],
  wing: ['#24233f','#484372','#8371ad','#ffe1a4','#645c75', 'M0 5L-1 2 -3 1 -1 1 -4 0 -2 0 -4 -3 0 -1 4 -3 2 0 4 0 1 1 3 1 1 2Z'],
  crown: ['#361a46','#6f3072','#c35c83','#ffe0a4','#624d6d', 'M-4 -3L-1.5 -1 0 -4 1.5 -1 4 -3 3 2 -3 2Z M-3 3H3L0 4Z']
};
var land = {grass:'leaf',ruins:'leaf',rot:'leaf',plague:'leaf',volcano:'fire',lava:'fire',blood:'fire',
  coast:'wave',lake:'wave',styx:'wave',desert:'sun',canyon:'sun',snow:'ice',sky:'ice',highland:'wing',war:'wing'};
function path(g,d,fill,stroke,w) {
  var p = new Path2D(d);
  if (fill) { g.fillStyle=fill; g.fill(p,'evenodd'); }
  if (stroke) { g.strokeStyle=stroke; g.lineWidth=w; g.stroke(p); }
}
function cloth(g,c,side) {
  var ink='#241b2b', gold='#c19356', light='#ffdc8f';
  g.save(); g.scale(side,1);
  path(g,'M-8 1Q-6 -2 5 -2L14 3Q-4 5 -8 1','#160e225c');
  path(g,'M0 -2L.5 -26',null,ink,2.3);
  path(g,'M-.25 -2L.25 -26',null,gold,.8);
  path(g,'M-5 1L-4 -2 -2 -2 -1 -4 2 -4 4 -1 6 0 5 2 -3 2Z','#60505a',ink,.6);
  path(g,'M-4 -1L-2 -2 -1 -4 2 -4 0 -2 1 -1Z','#b09780');
  path(g,'M-6 -24Q-9 -21 -7 -17T-10 -8L-7 -10 -7 -9Q-4 -14 -5 -17T-5 -23Z',c[2],c[0],.55);
  var dye=g.createLinearGradient(-6,0,6,0);
  dye.addColorStop(0,c[0]); dye.addColorStop(.3,c[1]); dye.addColorStop(.66,c[2]); dye.addColorStop(1,c[1]);
  path(g,'M-5.5 -24H6Q5 -16 7 -8L4 -10 4 -9 3 -10 1 -5 -1 -9 -5 -7Q-6 -12 -5.5 -24Z',dye,ink,.75);
  path(g,'M-4.5 -23V-10L-2 -11 1 -8 4 -12 5 -11 4.7 -23',null,gold,.55);
  path(g,'M-5.5 -24H6V-21Q2 -20 -5.5 -22Z','#1b11274f');
  path(g,'M-7 -24H8M0 -24V-28',null,ink,2);
  path(g,'M-7 -24.3H8M0 -24V-28',null,gold,1);
  path(g,'M0 -31L2 -27 0 -25 -2 -27Z',light,ink,.6);
  path(g,'M0 -30L1.5 -27 0 -26Z',gold);
  g.translate(.25,-16.2); path(g,c[5],c[3],c[0],.4);
  g.restore();
}
// 발밑의 어두운 흙과 깨진 돌을 땅에 먼저 그려 깃발과 무늬가 떠 보이지 않게 한다.
function base(g,c,id) {
  g.save();
  g.scale(1,.34);
  var shade=g.createRadialGradient(0,0,17,0,0,56);
  shade.addColorStop(0,'#140f2159'); shade.addColorStop(.56,'#140f214a'); shade.addColorStop(1,'#140f2100');
  g.fillStyle=shade; g.fillRect(-56,-56,112,112); g.restore();
  g.save(); g.globalAlpha=.52;
  path(g,'M-25 -10L-15 -14 10 -15 24 -11 27 5 12 11 -13 11 -23 6Z',c[4],c[0],1);
  path(g,'M-23 -10L-12 -12 8 -13 21 -11 18 4 10 8 -10 8 -20 4Z',c[0],c[3],.65);
  for (var i=1;i<=28;i++) {
    var a=i*2.4+id, x=(43+(id+i)%9)*Math.cos(a), y=(14+i%7)*Math.sin(a);
    if (x*x<300) continue;
    g.save(); g.translate(x,y); g.scale(.5+i%3*.26,.6);
    path(g,'M-2 1L-2 -1 1 -2 2 0 1 2Z',c[4],c[0],.7);
    path(g,'M-2 -1L1 -2 0 0 -2 0Z','#fff6d690');
    g.restore();
  }
  g.restore();
}
function stone(g,c,id) {
  // 두 날개 모양으로 깎은 돌과 금실. 가운데는 발밑의 고리가 보이게 비워 둔다.
  base(g,c,id); g.save(); g.globalAlpha=.65;
  for (var side=-1; side<=1; side+=2) {
    g.save(); g.scale(side,1);
    for (var i=0;i<4;i++) {
      g.save(); g.translate(0,i*6);
      var w=44-i*i-(id+i)%3, x=19-i*i, y=-9-i*2;
      var block='M'+x+' -10L'+w+' '+y+'l-4 6 -6 1 -1 -1 -1 1L'+(x-1)+' -5Z';
      g.translate(0,1); path(g,block,c[0],'#241928',.7);
      g.translate(0,-1); path(g,block,c[4],'#221a29',.55);
      path(g,'M'+x+' -10L'+w+' '+y+'l-4 3 -5 0Z','#fff8dc40');
      path(g,'M'+(x+1)+' -7.5L'+(w-4)+' '+(y+2.2),null,c[3],.65);
      if ((id+i+side)%3===0) {
        g.translate(x+7,-9);
        path(g,'M0 0L2 1 1 2 3 4 0 2Z','#251d32bc');
      }
      g.restore();
    }
    path(g,'M2 11L19 8 10 14 1 18Z',c[4],c[0],.8);
    path(g,'M4 13L15 10 5 15Z',c[3]);
    g.restore();
  }
  path(g,'M0 7L7 14 0 21 -7 14Z',c[0],c[4],1.4);
  g.translate(0,14); path(g,c[5],c[3]);
  g.restore();
}
function bake(map,s) {
  var cv=document.createElement('canvas'), g=cv.getContext('2d'), rows=map.rows;
  var c=kinds[land[map.theme]||'crown'], x,y;
  // 큰 보스는 두 칸 사이에 선다. 이동해도 그림이 따라가지 않도록 몸의 크기만 본다.
  var boss=DS.BOSSES[s.boss], size=boss && boss.sz;
  var cx=size && size[0]%2===0 ? 112 : 104, cy=size && size[1]>1 ? 49 : 45;
  cv.width=408; cv.height=180;
  g.scale(3,3); g.translate(-40,-12); g.lineJoin='round'; g.lineCap='round';
  // 물가와 절벽, 용암에 걸치는 조각은 버린다. 하늘의 방어전은 좁은 길 안으로 깃발도 당긴다.
  g.save(); g.beginPath();
  for (y=1;y<=4;y++) for (x=2;x<=10;x++) {
    if ('Mw#HpFvL~s'.indexOf(rows[y][x])<0) g.rect(x*16,y*16,16,16);
  }
  g.clip(); g.translate(cx,cy); stone(g,c,s.id); g.restore();
  for (var side=-1;side<=1;side+=2) {
    for (var d=3;d>=2;d--) {
      x=6+d*side;
      if ('Mw#HpFvL~s'.indexOf(rows[2][x])>=0) continue;
      g.save(); g.translate(x*16+8+cx-104,47); cloth(g,c,side); g.restore();
      break;
    }
  }
  return cv;
}
V.drawAmbient=function(g,dt) {
  var r=ambient.apply(this,arguments), s=DS.G&&DS.G.scn;
  if (!s||s.pit||s.gen||s.id<1||s.id>DS.SCENARIOS.length||DS.G.view!==this||!this.sim||this.sim.mode!=='scn'||
      !this.map||!this.map.rows||this.lite||this.lowFx||DS.fxLite()||DS.ART==='pixel') return r;
  // 고정된 한 장이어서 동작 줄이기에서도 흔들리지 않는다. 지도가 바뀌면 지난 그림은 놓아 준다.
  if (!this._arenaScene || this._arenaScene.rows!==this.map.rows)
    this._arenaScene={rows:this.map.rows,cv:bake(this.map,s)};
  g.save(); g.imageSmoothingEnabled=true;
  g.drawImage(this._arenaScene.cv,40,12,136,60); g.restore();
  return r;
};
})();
