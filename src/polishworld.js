// 하늘과 길 사이에 그려 사람이나 가게 이름을 가리지 않는다. 싸움과 들판의 난수는 쓰지 않는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (!DS.View) return;
var V = DS.View.prototype, prev = V.drawAmbient, pi = Math.PI, sin = Math.sin, cos = Math.cos;
var glow = {};
function light(g, x, y, r, color, a, star) {
  var key = star ? color + 1 : color, c = glow[key];
  if (!c) {
    c = glow[key] = document.createElement('canvas'); c.width = c.height = 48;
    var b = c.getContext('2d'), grad = b.createRadialGradient(24,24,0,24,24,24);
    grad.addColorStop(0, color); grad.addColorStop(0.3, color + '99'); grad.addColorStop(1, color + '00');
    b.fillStyle = grad; b.fillRect(0,0,48,48);
    // 안개 위에 비치는 별과 그 둘레를 함께 그려 한 번만 찍는다.
    if (star) { b.fillStyle='#fffde5'; b.fillRect(22,16,4,16); b.fillRect(16,22,16,4); }
  }
  g.globalAlpha = a; g.drawImage(c,x-r,y-r,2*r,2*r); g.globalAlpha = 1;
}
// 두 줄이 같은 그림을 작게 나누어 쓴다. 줄은 가운데로 갈수록 아래로 처진다.
function lamps() {
  var c = document.createElement('canvas'), S = 8; c.width = 96*S; c.height = 36*S;
  var g = c.getContext('2d'); g.scale(S,S);
  function side(x,w,cols) {      // 왼쪽 위에서 빛을 받은 둥근 기둥
    var a = g.createLinearGradient(x,0,x+w,0); cols.forEach(function (q,i) { a.addColorStop(i/(cols.length-1),q); }); return a;
  }
  function round(x,y,w,h,r,fill) { g.beginPath(); if (g.roundRect) g.roundRect(x,y,w,h,r); else g.rect(x,y,w,h); g.fillStyle = fill; g.fill(); }
  function oval(x,y,rx,ry,fill) { g.beginPath(); g.ellipse(x,y,rx,ry,0,0,pi*2); g.fillStyle = fill; g.fill(); }
  function line(y,w,col) { g.beginPath(); g.moveTo(5,y); g.quadraticCurveTo(48,y+13,91,y); g.lineWidth = w; g.strokeStyle = col; g.stroke(); }
  var gold = ['#8a5a1c','#ffe08a','#e2a83c','#80501a'];
  [5,91].forEach(function (x) {
    oval(x+2.6,25.6,4.6,1.3,'rgba(24,16,32,.26)');
    round(x-2.6,23.4,5.2,2.8,1,side(x-2.6,5.2,['#8e887f','#cbc4b6','#a39b8e','#6d665f'])); round(x-1.9,21.8,3.8,2.2,.8,side(x-1.9,3.8,['#9c958a','#ddd6c8','#aea698','#756e66']));
    round(x-.95,2.2,1.9,20.2,.5,side(x-.95,1.9,['#7a4a2c','#c08150','#92592f','#54301c']));
    [4.4,20.6].forEach(function (y) { round(x-1.25,y,2.5,.8,.35,side(x-1.25,2.5,gold)); });
    var b = g.createRadialGradient(x-.5,.9,.1,x,1.4,1.5); b.addColorStop(0,'#fff3bd'); b.addColorStop(.45,'#edb544'); b.addColorStop(1,'#8a5518'); oval(x,1.5,1.35,1.35,b);
  });
  line(4.3,.75,'rgba(46,28,30,.75)'); line(4,.5,'#c79a62');
  for (var i=0; i<5; i++) {
    var x=12+i*18, f=(x-5)/86, y=4+26*f*(1-f), red=!(i%2);
    g.fillStyle='#6b4a3a'; g.fillRect(x-.2,y,.4,2.2);
    // 종이 등: 가운데가 불빛으로 밝고 살대가 비친다
    var p=g.createRadialGradient(x-.5,y+6.1,.4,x,y+6.2,4.6);
    (red?['#fff0b4','#ff9a4a','#e2492c','#93221c']:['#fffbd8','#ffdc78','#f0a838','#a8641c']).forEach(function (q,j) { p.addColorStop([0,.35,.72,1][j],q); });
    oval(x,y+6.2,3.8,3.5,p);
    g.lineWidth=.22; g.strokeStyle=red?'rgba(110,24,20,.42)':'rgba(140,80,20,.42)';
    [.36,.74].forEach(function (k) { g.beginPath(); g.ellipse(x,y+6.2,3.8*k,3.5,0,0,pi*2); g.stroke(); });
    g.beginPath(); g.moveTo(x-3.7,y+6.2); g.quadraticCurveTo(x,y+7,x+3.7,y+6.2); g.stroke();
    round(x-1.7,y+2.1,3.4,1.1,.4,side(x-1.7,3.4,gold)); round(x-1.5,y+9.2,3,1,.4,side(x-1.5,3,gold));
    g.beginPath(); g.moveTo(x-.55,y+10.2); g.lineTo(x+.55,y+10.2); g.lineTo(x+.8,y+13); g.lineTo(x-.8,y+13); g.closePath(); g.fillStyle=red?'#c43a30':'#d9912c'; g.fill();
  }
  return c;
}
function town(v,g,t) {
  var c = v._festival || (v._festival = lamps());
  for (var row=0; row<2; row++) {
    var x = 130, y = 61+96*row;
    g.drawImage(c,x,y,66,32);
    for (var j=0;j<5;j++) {
      var u = 12+j*18, f = (u-5)/86;
      light(g,x+u*66/96,y+(10+26*f*(1-f))*32/36,8,'#ffb333',0.32+0.11*sin(t*2+j*4));
    }
  }
  if (v.maps && v.maps[0] && v.maps[0]._w3) {
    // 민가의 굴뚝에서 가늘게 올라오는 아침 연기와 대화공단 큰 굴뚝의 잿빛 연기
    for (var i=0;i<6;i++) {
      var p=(t*0.22+i/6)%1;
      light(g,251+7*p+2*sin(t+p*7),32-p*21,2+p*6,'#fff2d9',0.5*(1-p));
      light(g,36.5+9*p+2*sin(t*.8+p*6),35-p*25,2.6+p*7.5,'#d9d3d0',0.62*(1-p));
    }
  }
}
function wing(g,x,y,t,c) {
  g.save(); g.translate(x,y);
  var flap=sin(t*6)*2.3;
  g.lineWidth=0.8; g.strokeStyle='#292635'; g.fillStyle=c;
  g.beginPath(); g.moveTo(-5,-1); g.lineTo(-1,0); g.quadraticCurveTo(-2,-2,-5,-3-flap);
  g.quadraticCurveTo(0,-4-flap,1,-1); g.lineTo(4,-1); g.lineTo(5,0);
  g.lineTo(2,0); g.quadraticCurveTo(-1,2,-5,-1); g.fill(); g.stroke();
  g.restore();
}
function wildlife(v,g,t) {
  var th=v.theme, w=v.W/v.k, h=v.H/v.k, cx=v.cam.x, cy=v.cam.y;
  var i, x, y, p, q;
  if (th==='grass'||th==='meadow') {
    // 작은 나비는 들판의 한 칸 둘레에서만 맴돈다. 지도를 옮겨도 꽃 곁에 남는다.
    var gx=Math.floor(cx/83), gy=Math.floor(cy/85), n=0;
    for (var j=gy;j<=gy+4;j++) for (i=gx;i<=gx+3;i++) {
      x=i*83+36+11*sin(i+j*4+t*0.8); y=j*85+43+6*cos(i*3+j+t);
      if (x<0||y<0||x>=v.mw*16||y>=v.mh*16||x<cx||x>cx+w||y<cy||y>cy+h) continue;
      if (!v.map.rows[y>>4] || v.map.rows[y>>4][x>>4]!=='.') continue;
      g.fillStyle='#25322655'; g.fillRect(x-1.5,y+4,3,1);
      q=0.7+1.8*Math.abs(sin(t*8+i+j));
      g.fillStyle=(i+j)%2?'#ffac26':'#91e5ff';
      g.fillRect(x-q,y-1,q*2,1.8); g.fillRect(x-q*0.7,y+0.8,q*1.4,0.8);
      g.fillStyle='#453344'; g.fillRect(x-0.4,y-0.5,0.8,2.5);
      if (++n===4) return;
    }
  } else if (th==='coast'||th==='isle'||th==='highland'||th==='desert') {
    p=(t+2)%13/9;
    if (p>1) return;
    for (i=0;i<3;i++) {
      x=cx-12+(w+52)*p-i*12; y=cy+h*0.39+sin(t*0.82)*6+(i===1?-8:i*5);
      wing(g,x,y,t+i*2,th==='coast'||th==='isle'?'#fffdf1':'#805739');
    }
  } else {
    var col=th==='lava'||th==='blood'?'#ff9229':th==='styx'?'#91ff9b':th==='nether'?'#da92ff':'#b5edff';
    for (i=0;i<3;i++) {
      p=(t*0.12+i*0.377)%1; q=sin(pi*p);
      x=cx+w*((i*0.618+0.14)%1)+4*sin(i+t); y=cy+h*(0.23+0.47*((i*0.41)%1))-13*p;
      light(g,x,y,5*q,col,0.40*q,true);
    }
  }
}
V.drawAmbient = function (g,dt) {
  var result=prev.apply(this,arguments);
  if (!DS.G||this!==DS.G.view||!this.sim||this.sim.combat||DS.G.scn||!this.map) return result;
  var village=this.sim.mode==='town';
  if (!village&&this.sim.mode!=='zone') return result;
  var move=!this.lite&&!this.calmN&&!DS.fxFreeze&&!DS.fxLite()&&DS.ART!=='pixel';
  g.save();
  try {
    if (village) town(this,g,move?this.time:0);
    if (move) wildlife(this,g,this.time);
  } finally { g.restore(); }
  return result;
};
})();
