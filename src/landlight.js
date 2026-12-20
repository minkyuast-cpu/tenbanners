// 마을과 들판의 바닥에만 빛을 얹는다. 이동 표시와 사람은 이 뒤에 그린다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (!DS.View) return;
var V = DS.View.prototype, ambient = V.drawAmbient;
var day = ['#102948','#fff4ac','#fffdd2'], autumn = ['#4b203b','#ffbf58','#ffedaa'];
var frost = ['#212960','#acecff','#f8ffff'], night = ['#160e39','#b197ff','#f6e8ff'];
var ember = ['#280e37','#ff7835','#ffe179'], bog = ['#14243f','#83ecbe','#d3ffdb'];
var moods = { desert:autumn, canyon:autumn, war:autumn, tomb:night, nether:night, moon:night,
  blood:ember, lava:ember, volcano:ember, snow:frost, sky:frost, styx:bog, swamp:bog, plague:bog };
function surface(w,h) {
  var c = document.createElement('canvas');
  c.width=w; c.height=h; return c;
}
// 구름 가장자리의 빛과 잎 사이로 떨어지는 작은 빛을 한 장에 담아 이어 붙인다.
function sky(p) {
  var c=surface(320,320), g=c.getContext('2d'), seed=843, tau=Math.PI*2;
  function r() { seed=(seed*25173+13849)%65536; return seed/65536; }
  function spot(x,y,a,b,color,alpha) {
    g.save(); g.translate(x,y); g.scale(a,b);
    var grad=g.createRadialGradient(0,0,0,0,0,1);
    grad.addColorStop(0,color); grad.addColorStop(.45,color+'b0'); grad.addColorStop(1,color+'00');
    g.fillStyle=grad; g.globalAlpha=alpha; g.fillRect(-1,-1,2,2); g.restore();
  }
  // 대각선으로 길게 드는 빛. 나무 아래의 작은 점은 무리마다 간격을 달리한다.
  var hot=p===ember || p===night || p===bog;
  for (var i=0;i<7;i++) {
    var x=47+107*(i%3)+(i>2?24:0), y=39+113*(i/3|0)+23*Math.cos(i*6.7);
    var j, u, v, a;
    spot(x,y,52,35,p[0],.25);
    for (j=0;j<13;j++) {
      a=r()*tau; u=Math.cos(a)*31; v=Math.sin(a)*20;
      spot(x+u,y+v,7+r()*20,5+r()*11,p[0],.10);
    }
    spot(x-21,y+37,46,24,p[1],.21);
    for (j=0;j<35;j++) {
      a=r()*tau; u=Math.cos(a)*r()*37; v=Math.sin(a)*r()*20;
      spot(x-22+u,y+29+v,1+r()*5,1+r()*2.2,p[2],.12+r()*.19);
    }
  }
  if (!hot) {
    g.save(); g.transform(1,0,-.52,1,0,0);
    [42,55,78,174,194,200,269,298,335,357,365,428].forEach(function(x,i){
      var w=[3,12,32,5,18,2][i%6], beam=g.createLinearGradient(x-w,0,x+w,0);
      beam.addColorStop(0,p[1]+'00'); beam.addColorStop(.38,p[1]+'27');
      beam.addColorStop(.48,p[2]+'2b'); beam.addColorStop(1,p[1]+'00');
      g.fillStyle=beam; g.fillRect(x-w,0,w*2,320);
    });
    g.restore();
  }
  g.globalCompositeOperation='destination-in';
  for (var k=0;k<2;k++) {
    var fade=g.createLinearGradient(0,0,k?320:0,k?0:320);
    fade.addColorStop(0,'transparent'); fade.addColorStop(.11,'#fff');
    fade.addColorStop(.89,'#fff'); fade.addColorStop(1,'transparent');
    g.fillStyle=fade; g.fillRect(0,0,320,320);
  }
  var shade=surface(64,48); g=shade.getContext('2d');
  spot(31,24,28,20,p[0],.45);
  for (i=0;i<16;i++) {
    a=r()*tau; spot(31+17*Math.cos(a),24+10*Math.sin(a),9,6,p[0],.20);
  }
  return {color:p,light:c,shade:shade};
}
// 지도 크기와 관계없이 눈에 보이는 칸과 바로 옆에 있는 나무만 살핀다.
function paint(v,g) {
  var m=v.map, rows=m.rows, p=moods[v.theme] || (m.season===3?frost:m.season===2?autumn:day);
  var z=v._landLight;
  if (!z || z.color!==p) z=v._landLight=sky(p);
  var x0=v.cam.x, y0=v.cam.y, x1=x0+v.W/v.k, y1=y0+v.H/v.k, x,y;
  var t=v.calmN||DS.fxFreeze ? 0 : v.time;
  var dx=Math.sin(.16*t)*5, dy=Math.sin(.09*t)*3;
  var wet=v.rain && v.rain.length;
  g.imageSmoothingEnabled=true;
  g.beginPath(); g.rect(0,0,v.mw*16,v.mh*16); g.clip();
  g.globalAlpha=wet ? .42 : v.sim.mode==='scn' ? .72 : 1;
  for (y=Math.floor((y0-dy)/320)*320+dy;y<y1;y+=320)
    for (x=Math.floor((x0-dx)/320)*320+dx;x<x1;x+=320)
      g.drawImage(z.light,x,y);
  var sway=1.2*Math.sin(t*.73), top=Math.max(0,Math.floor(y0/16)-2), left=Math.max(0,Math.floor(x0/16)-2);
  var bottom=Math.min(v.mh,Math.ceil(y1/16)+1), right=Math.min(v.mw,Math.ceil(x1/16)+1);
  g.globalAlpha=wet ? .35 : .74;
  for (y=top;y<bottom;y++) for (x=left;x<right;x++) {
    var ch=rows[y][x];
    if (ch==='f') g.drawImage(z.shade,x*16+2+sway,y*16+9,29,18);
    else if (ch==='M' && rows[y+1] && rows[y+1][x]!=='M') g.drawImage(z.shade,x*16-2,y*16+12,27,12);
  }
}
// 고른 사람만 보폭에 맞춰 흔적을 남긴다. 순간 이동과 장면 전환에는 길게 선이 생기지 않는다.
function steps(v,g) {
  var u=v.vu && v.vu[v.sel];
  if (!u || u.dying>=0 || !u.u || u.u.dead || v.calmN || DS.fxFreeze) { v._trail=null; return; }
  var x=u.x*16+8,y=u.y*16+13,r=v._trail,t=v.time;
  if (!r || r.owner!==u || t<r.time || Math.abs(x-r.x)+Math.abs(y-r.y)>22) {
    v._trail={owner:u,x:x,y:y,time:t,foot:1,list:[]}; return;
  }
  var dx=x-r.x,dy=y-r.y,d=Math.sqrt(dx*dx+dy*dy);
  if (d>=6) {
    var cell=v.wet && v.wet[(u.y|0)*v.mw+(u.x|0)];
    r.foot=-r.foot;
    if (!cell || cell===1) r.list.push({x:x-3*dx/d+dy/d*r.foot*2,y:y-3*dy/d-dx/d*r.foot*1.4,angle:Math.atan2(dy,dx),time:t,wet:cell===1});
    if (r.list.length>10) r.list.shift();
    r.x=x;r.y=y;r.time=t;
  }
  var snow=v.theme==='snow'||v.map.season===3;
  for (var i=r.list.length-1;i>=0;i--) {
    var p=r.list[i],a=(t-p.time)/(p.wet ? .58 : snow ? 1.6 : .86);
    if(a>=1){r.list.splice(i,1);continue;}
    g.save();g.translate(p.x,p.y);
    if(p.wet){
      g.strokeStyle='#cbfaff';g.lineWidth=.7;g.globalAlpha=.87*(1-a);
      g.beginPath();g.ellipse(0,0,2+6*a,1+3*a,0,0,Math.PI*2);g.stroke();
    }else{
      g.rotate(p.angle);g.globalAlpha=.47*(1-a);g.fillStyle=snow?'#324864':'#3c251e';
      g.fillRect(-2,-.75,1,1.5);g.fillRect(-.6,-1,2,2);
      g.fillStyle=snow?'#fff':v.theme==='grass'?'#e6f09b':'#ffdb9a';
      g.globalAlpha=.65*Math.max(0,1-2*a);
      g.fillRect(-2-6*a,-1-6*a,1.4,.75);g.fillRect(-1-8*a,1+5*a,1,1);
    }
    g.restore();
  }
}
V.drawAmbient = function (g,dt) {
  if (DS.G && this===DS.G.view && this.sim && this.map && this.map.rows &&
      (this.sim.mode==='town'||this.sim.mode==='zone'||(this.sim.mode==='scn'&&DS.G.scn&&!DS.G.scn.pit)) &&
      !this.lite && !this.lowFx && !DS.fxLite() && DS.ART!=='pixel' && (!DS.gfxOpt || DS.gfxOpt.cloud!==0)) {
    g.save();
    try { paint(this,g); } finally { g.restore(); }
    steps(this,g);
  }
  return ambient.apply(this,arguments);
};
})();
