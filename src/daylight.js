// 해밀과 들판에 같은 노을이 진다. 이미 세는 놀이 시간만 읽으므로 멈추거나 창을 감춘 동안에는 해도 멎는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (typeof document==='undefined'||!DS.View) return;
var V=DS.View.prototype, ambient=V.drawAmbient, sky, town;
var dark={styx:1,nether:1,blood:1,lava:1,moon:1};
function smooth(x) {x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);}
function sun(t) {
  var height=Math.sin(t*Math.PI/90);
  return {t:t, night:smooth((height+.20)/1.03), gold:1-smooth(Math.abs(height)/.83)};
}
// 빛의 주기는 배경에서만 쓴다. 밤에 세지는 기술은 예전처럼 싸우는 땅으로 정한다.
DS.daylight=function (v) {
  if((v&&v.calmN)||DS.fxFreeze)return sun(0);
  var s=DS.G&&DS.G.save, elapsed=s&&s.time;
  return sun(isFinite(elapsed)&&elapsed>=0 ? elapsed%180 : (v&&v.time||0)%180);
};
function surface(w,h) {
  var c=document.createElement('canvas');c.width=w;c.height=h;return c;
}
function bloom(g,x,y,w,h,color,a) {
  g.save();g.translate(x,y);g.scale(w,h);
  var grad=g.createRadialGradient(0,0,0,0,0,1);
  grad.addColorStop(0,color);grad.addColorStop(.34,color+'9c');grad.addColorStop(1,color+'00');
  g.fillStyle=grad;g.globalAlpha=a;g.fillRect(-1,-1,2,2);g.restore();
}
// 해 질 때와 동틀 때 서로 반대편 처마가 빛난다. 매번 큰 화면에 빛을 새로 계산하지 않는다.
function air(dawn,moon) {
  var c=surface(144,224),g=c.getContext('2d'),grad=g.createLinearGradient(120,0,27,224);
  if(dawn) {g.translate(144,0);g.scale(-1,1);}
  if(moon) {
    grad.addColorStop(0,'#4972debb');grad.addColorStop(.5,'#284aa0bd');grad.addColorStop(1,'#261876d9');
  } else {
    grad.addColorStop(0,dawn?'#ffc19799':'#ff9d3388');
    grad.addColorStop(.38,dawn?'#ffdc8035':'#ff571f35');
    grad.addColorStop(.76,dawn?'#624c7c28':'#80336238');
    grad.addColorStop(1,dawn?'#30396651':'#24144778');
  }
  g.fillStyle=grad;g.fillRect(0,0,144,224);
  if(!moon) {
    // 비스듬히 들어오는 햇빛은 너비가 다른 몇 줄로 나눠 경계를 부드럽게 한다.
    g.transform(1,0,-.64,1,0,0);
    [53,68,118,139,151,193].forEach(function(x,i) {
      var w=[6,16,2,11,3,18][i], fall=g.createLinearGradient(x-w,0,x+w,0);
      fall.addColorStop(0,'#ffef9700');fall.addColorStop(.55,'#fff7ae35');fall.addColorStop(1,'#ffef9700');
      g.fillStyle=fall;g.fillRect(x-w,0,2*w,224);
    });
  }
  return c;
}
// 물 위에 비친 해와 달은 작은 띠 열두 개를 돌려 쓴다. 그림의 양끝을 흐려서 물가에 닿을 때 잘려 보이지 않는다.
function mirror(tint,gleam) {
  var c=surface(96,384),g=c.getContext('2d');
  for(var i=0;i<12;i++) {
    var y=i*32;
    bloom(g,48,y+16,47,16,tint,.35);
    for(var j=0;j<6;j++) {
      var dx=Math.sin(i*3.2+j*17)*(j===1?10:18);
      bloom(g,48+dx,y+3+5*j,8+(7*i+3*j)%18,1+(3*i+5*j)%3,gleam,.74);
    }
  }
  return c;
}
function textures() {
  var lamp=surface(80,80),g=lamp.getContext('2d');
  bloom(g,40,40,40,40,'#ff933f',.65);bloom(g,40,40,20,19,'#ffde81',.55);
  var shadow=surface(48,32);g=shadow.getContext('2d');
  g.translate(24,16);g.rotate(-.45);bloom(g,0,0,24,10,'#311444',.6);
  return {dusk:air(false,false),dawn:air(true,false),moon:air(false,true),lamp:lamp,shadow:shadow, silver:mirror('#85bdff','#d9f5ff'), amber:mirror('#ff8f36','#fff5ba')};
}
// 해밀의 작은 창과 호롱, 횃불. 원래 그림에 있는 위치와 맞춰 불빛과 길에 비친 살창을 한 장에 굽는다.
var panes={
  house:[[-13,-2],[0,-2],[13,-2],[0,-11],[-13,4]],
  forge:[[-19.5,-27],[-19.5,2.4],[-3,2],[16,1.5]], item:[[0,-20],[-13,3],[0,4],[13,3]], arena:[[-15.7,2],[15.7,2]], blades:[[9.6,-5.6]], merc:[[-17,3],[17,3],[17,7]],
  church:[[-12.5,1],[12.5,1],[0,-4]], hall:[[-11.5,7.5],[11.5,7.5]]
};
function village(v,w3) {
  var c=surface(v.mw*32,v.mh*32), g=c.getContext('2d');
  g.scale(2,2);
  v.map.pois.forEach(function(p) {
    if(p.t!=='shop'||!panes[p.kind])return;
    var x=p.bx*16+24,y=p.by*16+16;
    (w3?panes[p.kind]:[[-13.5,6],[12.5,6]]).forEach(function(q) {
      var cx=x+q[0],cy=y+q[1];
      bloom(g,cx,cy,13,10,'#ff7922',.46);bloom(g,cx,cy,4,4,'#ffdd78',.86);
    });
    bloom(g,x,y+15,26,13,'#ff9239',.38);
    if(p.kind==='house'||p.kind==='church') {
      g.save();g.translate(x,y+13);g.transform(1,0,.24,1,0,0);
      var spill=g.createLinearGradient(0,0,0,12);
      spill.addColorStop(0,'#ffd0716b');spill.addColorStop(1,'#ffcc5600');
      g.fillStyle=spill;
      for(var j=-1;j<=1;j+=2) for(var k=0;k<2;k++)g.fillRect(13*j-3+k*3.5,0,2.8,12);
      g.restore();
    }
  });
  for(var row=0;row<2;row++)for(var i=0;i<5;i++) {
    var u=12+i*18,f=(u-5)/86,xx=130+u*66/96,yy=61+row*96+(10+26*f*(1-f))*32/36;
    bloom(g,xx,yy,10,11,i%2?'#ffc260':'#ff7625',.72);
    bloom(g,xx,yy,3,4,'#ffd97f',.89);
    bloom(g,xx,yy+13,13,8,'#ff9c38',.32);
  }
  return {w3:w3,cv:c};
}
function reflection(v,g,night,gold,angle) {
  // 물에 비친 빛은 화면에 붙지 않고, 해가 기울면 다리 반대편으로 천천히 건너간다.
  var axis=v.cam.x+v.W/v.k*(.50+.21*Math.cos(angle)+.17*Math.sin(angle)),wet=v.wet;
  var top=Math.max(0,Math.floor(v.cam.y/16)),bottom=Math.min(v.mh,Math.ceil((v.cam.y+v.H/v.k)/16));
  var n=0;
  for(var i=top;i<bottom&&n<24;i++) {
    var x=axis+Math.sin(i*3.1+35*angle)*5, k=Math.floor(x/16), a=i*v.mw;
    if(k<0||k>=v.mw||wet[a+k]!==1)continue;
    var left=k,right=k+1;
    while(left>0&&left>k-2&&wet[a+left-1]===1)left--;
    while(right<v.mw&&right<k+3&&wet[a+right]===1)right++;
    var r=Math.min(21,x-left*16-1,right*16-1-x);
    if(r<2)continue;
    var alpha=(.53+.12*Math.sin(i*7.7+58*angle))*r/21, y=i*16+1;
    if(gold>.01){g.globalAlpha=alpha*gold;g.drawImage(sky.amber,0,i%12*32,96,32,x-r,y,r*2,14);}
    if(night>.01){g.globalAlpha=alpha*night;g.drawImage(sky.silver,0,i%12*32,96,32,x-r,y,r*2,14);}
    n++;
  }
}
function paint(v,g,s,isTown) {
  var x=v.cam.x,y=v.cam.y,w=v.W/v.k,h=v.H/v.k,dim=!!dark[v.theme],rain=v.rain&&v.rain.length;
  var night=s.night, gold=s.gold*(dim ? .25 : rain ? .4 : 1), east=s.t>45&&s.t<135;
  if(night<.003&&gold<.003)return;
  if(!sky)sky=textures();
  g.imageSmoothingEnabled=true;g.imageSmoothingQuality='low';
  g.beginPath();g.rect(0,0,v.mw*16,v.mh*16);g.clip();
  // 기기가 느려졌다고 한밤중에 해가 뜨지 않게 한다. 자동으로 가벼워진 뒤에는 단색 한 겹과 구운 등불만 쓴다.
  if(v.lowFx) {
    g.globalAlpha=night*(dim ? .21 : isTown ? .61 : .48);g.fillStyle='#0e1742';g.fillRect(x,y,w,h);
    if(gold>.003) {
      g.globalAlpha=gold*.14;g.fillStyle=east?'#ffd987':'#ff9d5b';g.fillRect(x,y,w,h);
    }
    if(!isTown)return;
  } else if(gold>.003) {
    g.globalAlpha=gold*.78;g.drawImage(east?sky.dawn:sky.dusk,x,y,w,h);
    // 나무와 지붕의 긴 그림자는 해를 따라 방향을 바꾼다. 멀리 있는 산과 나무는 세지 않는다.
    g.save();if(east)g.scale(-1,1);
    var top=Math.max(0,Math.floor(y/16)-2),bottom=Math.min(v.mh,Math.ceil((y+h)/16)+1);
    var left=Math.max(0,Math.floor(x/16)-2),right=Math.min(v.mw,Math.ceil((x+w)/16)+2);
    g.globalAlpha=gold*.60;
    for(var j=top;j<bottom;j++)for(var i=left;i<right;i++) {
      var ch=v.map.rows[j][i];
      if((ch==='f'||ch==='M'||ch==='H')&&v.map.rows[j+1]&&v.map.rows[j+1][i]!==ch)
        g.drawImage(sky.shadow,(east?-1:1)*(i*16+8)-28,j*16+8,35,22);
    }
    g.restore();
  }
  if(!v.lowFx&&night>.003) {
    g.globalAlpha=night*(dim ? .4 : isTown ? 1 : .78);
    g.globalCompositeOperation='multiply';g.drawImage(sky.moon,x,y,w,h);
  }
  // 어두운 땅의 지휘관과 관문에는 이미 불이 있다. 쉼터는 다녀간 뒤 불이 꺼진다.
  var strength=Math.min(1,night+gold*(east ? .09 : .24));
  if(!v.lowFx)g.globalCompositeOperation='lighter';
  if(!v.lowFx&&!dim&&v.wet&&v.wetN>0&&(!DS.gfxOpt||DS.gfxOpt.water!==0))
    reflection(v,g,night,gold,s.t*Math.PI/90);
  if(isTown) {
    var w3=!!(v.maps&&v.maps[0]&&v.maps[0]._w3);
    if(!town||town.w3!==w3)town=village(v,w3);
    g.globalAlpha=strength*.87;g.drawImage(town.cv,0,0,v.mw*16,v.mh*16);
  } else for(var k=0;k<v.pois.length;k++) {
    var p=v.pois[k];
    if(p.done||p.state==='lock'||!(p.t==='rest'||(!dim&&(p.t==='gate'||p.t==='dungeon'))))continue;
    var px=p.x*16+8,py=p.y*16+6;
    if(px<x-28||px>x+w+28||py<y-28||py>y+h+28)continue;
    g.globalAlpha=strength*(p.t==='rest' ? .68 : .35);g.drawImage(sky.lamp,px-26,py-22,52,44);
  }
  var hero=v.vu&&v.vu[v.sel];
  if(!v.lowFx&&!dim&&hero&&hero.dying<0&&hero.u&&!hero.u.dead) {
    g.globalAlpha=strength*.41;g.drawImage(sky.lamp,hero.x*16-27,hero.y*16-19,70,62);
  }
}
V.drawAmbient=function(g,dt) {
  var r=ambient.apply(this,arguments);
  if(!DS.G||DS.G.view!==this||DS.G.scn||!this.sim||!this.map||!this.map.rows||
    (this.sim.mode!=='town'&&this.sim.mode!=='zone')||(this.lite&&!this.lowFx)||DS.fxLite()||
    DS.ART==='pixel'||(DS.gfxOpt&&DS.gfxOpt.light===0))return r;
  g.save();
  try {paint(this,g,DS.daylight(this),this.sim.mode==='town');}
  finally {g.restore();}
  return r;
};
})();
