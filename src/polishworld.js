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
  var c = document.createElement('canvas'); c.width = 288; c.height = 108;
  var g = c.getContext('2d'); g.scale(3,3);
  function box(x,y,w,h,col) { g.fillStyle = col; g.fillRect(x,y,w,h); }
  function line(y,col) {
    g.beginPath(); g.moveTo(5,y); g.quadraticCurveTo(48,y+13,91,y);
    g.lineWidth = 0.8; g.strokeStyle = col; g.stroke();
  }
  [5,91].forEach(function (x) {
    box(x-1.5,2,3,24,'#472829'); box(x-0.8,3,1.4,22,'#a5643a');
    box(x-2,1,4,2,'#4b2d33'); box(x-1,0,2,1,'#e0b764');
    box(x-2,22,4,4,'#564447'); box(x-2,22,4,1,'#b49c79');
    box(x-1.5,7,3,1,'#ffcf74');
  });
  line(4,'#3d2c32'); line(3.4,'#c29257');
  for (var i=0; i<5; i++) {
    var x=12+i*18, f=(x-5)/86, y=4+26*f*(1-f), red=!(i%2);
    box(x-0.4,y,0.8,3,'#462930');
    box(x-3.6,y+2.6,7.2,6.8,'#512736');
    box(x-3,y+3,6,6,red?'#c7392a':'#c8792d');
    box(x-2,y+3,4,6,red?'#ff6b35':'#ffce5e');
    box(x-1.5,y+3,1.3,5,red?'#ffb763':'#fff7c0');
    box(x-3,y+4,6,0.5,'#77393199'); box(x-3,y+7,6,0.5,'#77393199');
    box(x-2,y+2,4,1,'#492031'); box(x-2,y+9,4,1.5,'#492031');
    box(x-1,y+10,2,1,'#ffe091'); box(x-0.6,y+11,1.2,2,'#8a2524');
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
    // 해밀 민가의 굴뚝에서 가늘게 올라오는 아침 연기
    for (var i=0;i<6;i++) {
      var p=(t*0.22+i/6)%1;
      light(g,107+7*p+2*sin(t+p*7),34-p*23,2+p*6,'#fff2d9',0.53*(1-p));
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
