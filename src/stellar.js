// 각성 때만 기존 안무의 한 조각으로 그린다. 게임 시계 / 원래의 타격 판정과 함께 멎는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, sheet = DS.starAtlas, designs = Object.create(null), poses = new Map(), pixels;
var A = DS.stellar = { designs: designs, register: function (cls, table, draw) {
  Object.keys(table).forEach(function (id) {
    var r = table[id];
    designs['w_' + id + '_x'] = { id:id, cls:cls, mode:r[0], model:r[1], hue:r[2], light:r[3], v:r[4], draw:draw };
  });
} };
var TAU = Math.PI * 2, size = sheet.size;
function sat(t) { return Math.min(1, Math.max(0, t)); }
function canvas(w,h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
// 회색조 원본 한 장만 읽고 색을 입힌 회전 그림은 최근 것만 남긴다.
function load() {
  if (typeof Image === 'undefined' || typeof document === 'undefined' || A.loading) return;
  A.loading = true;
  var im = new Image();
  im.onload = function () {
    var ctx = canvas(im.width, im.height).getContext('2d');
    ctx.drawImage(im,0,0);
    pixels = ctx.getImageData(0,0,im.width,im.height).data; A.ready = true;
  };
  im.src = sheet.png;
}
function rgb(c) { var k = parseInt(c.slice(1),16); return [k>>16, (k>>8)&255, k&255]; }
function pose(name,spin,hue,light) {
  var n = sheet.steps, col = (Math.round(spin*n)%n+n)%n, row = sheet.names.indexOf(name);
  var key = name+col+hue+light, c = poses.get(key);
  if (c) return c;
  var ctx = (c = canvas(size,size)).getContext('2d'), im = ctx.createImageData(size,size), out = im.data;
  var pal = [[15,9,38], rgb(hue), rgb(light), [255,255,255]], i = 0;
  for (var y=0;y<size;y++) {
    var j = ((row*size+y)*size*n + col*size)*4;
    for (var x=0;x<size;x++,i+=4,j+=4) {
      if (!pixels[j+3]) continue;
      var v = pixels[j]/85.01, k = v|0, w = v-k;
      for (var m=0;m<3;m++) out[i+m] = pal[k][m]*(1-w)+pal[k+1][m]*w;
      out[i+3] = pixels[j+3];
    }
  }
  ctx.putImageData(im,0,0);
  if (poses.size >= 160) poses.delete(poses.keys().next().value);
  poses.set(key,c); return c;
}
function spark(g,x,y,r,c,a) {
  if (a<=0 || r<=0) return;
  var old = g.globalAlpha;
  g.globalAlpha *= sat(a); g.fillStyle=c; g.beginPath();
  g.moveTo(x-r,y); g.lineTo(x-r*.16,y-r*.16); g.lineTo(x,y-r*1.22);
  g.lineTo(x+r*.16,y-r*.16); g.lineTo(x+r,y); g.lineTo(x+r*.16,y+r*.16);
  g.lineTo(x,y+r*1.22); g.lineTo(x-r*.16,y+r*.16); g.fill(); g.globalAlpha=old;
}
function gem(g,model,x,y,r,ang,spin,h,l,a) {
  if (a<=0 || r<=0) return;
  if (!pixels) { load(); spark(g,x,y,r,l,a); return; }
  g.save(); g.translate(x,y); g.rotate(ang); g.globalAlpha *= sat(a); g.imageSmoothingEnabled=true;
  g.drawImage(pose(model,spin,h,l),-r,-r,2*r,2*r); g.restore();
}
function line(g,x,y,u,v,w,c,a) {
  if (a<=0 || w<=0) return;
  var old=g.globalAlpha; g.globalAlpha *= sat(a); g.strokeStyle=c; g.lineWidth=w;
  g.beginPath(); g.moveTo(x,y); g.lineTo(u,v); g.stroke(); g.globalAlpha=old;
}
function ring(g,x,y,r,w,c,a) {
  if (a<=0 || r<=0 || w<=0) return;
  var old=g.globalAlpha; g.globalAlpha *= sat(a); g.strokeStyle=c; g.lineWidth=w;
  g.beginPath(); g.arc(x,y,r,0,TAU); g.stroke(); g.globalAlpha=old;
}
function glow(g,x,y,r,c,a) {
  if (a<=0 || r<=0) return;
  var old=g.globalAlpha, q=g.createRadialGradient(x,y,0,x,y,r);
  q.addColorStop(0,c); q.addColorStop(1,c+'00');
  g.globalAlpha *= sat(a); g.fillStyle=q; g.fillRect(x-r,y-r,2*r,2*r); g.globalAlpha=old;
}
var D = { sat:sat, gem:gem, spark:spark, glow:glow, ring:ring, line:line };
A.brush = D;

// 파천강기. 칼이 지나간 금에서 세 무리의 별이 흘러나온다. 마지막 별은 하늘이 깨질 때 떨어진다.
function night(g,p,f,x,y) {
  var t=f*p.dur, h=p.hit*p.dur, fall=sat((t-h+.57)/.57), burst=sat((t-h)/.68);
  var blue='#8dbfff', gold='#ffbf64', ice='#e5faff', purple='#aa79ff', i,j,a,r,s,u,v,z;
  var sky=g.createRadialGradient(x,y-9,3,x,y-9,78);
  sky.addColorStop(0,'#06041c47'); sky.addColorStop(.43,'#050318e0');
  sky.addColorStop(.65,'#170f40cd'); sky.addColorStop(1,'#11072d00');
  g.fillStyle=sky; g.fillRect(x-80,y-89,160,160);
  for(i=0;i<46;i++) {
    a=i*2.39996+t*(.033+.01*(i%5)); r=12+(i*31%55);
    u=x+r*Math.cos(a); v=y-10+.78*r*Math.sin(a);
    spark(g,u,v,.65+(i%6)*.28,i%4?ice:gold,.5+.32*Math.sin(i+t*4));
  }
  // 먼 별은 느리게 스쳐 가고, 가까운 별은 칼날 방향으로 긴 꼬리를 끈다.
  g.save(); g.globalCompositeOperation='lighter';
  for(i=0;i<19;i++) {
    z=(t*(.58+.09*(i%5))+i*.618)%1;
    u=x-63+i*7.8-22*z; v=y-65+105*z;
    var fade=Math.sin(z*Math.PI)*sat(t*2.3)*(1-burst);
    line(g,u,v,u+3,v-14,.54,i%3?blue:purple,fade*.84);
    spark(g,u,v,1.5+(i%4)*.36,ice,fade);
  }
  g.restore();
  for(j=0;j<3;j++) {
    var since=t-p.beats[j], sign=j===1?-1:1, open=sat(since/.16);
    if(since<0) continue;
    u=x+(j-1)*30; v=y-39+Math.abs(j-1)*8;
    line(g,u-sign*14*open,v-10*open,u+sign*14*open,v+10*open,2.8,purple,.53*sat(1-since*1.7));
    line(g,u-sign*14*open,v-10*open,u+sign*14*open,v+10*open,.75,ice,.95*sat(1-since*1.7));
    for(i=0;i<7;i++) {
      z=(since-i*.102)/(.58+(i%3)*.10);
      if(z<=0 || z>=1) continue;
      var k=(i*5+j)%7-3, tint=(i+j)%3?blue:gold;
      var xx=u+k*5.2+(k*1.5-9)*z, yy=v+sign*k*2+65*z*z, al=sat(z*8)*sat((1-z)*4);
      line(g,xx,yy,xx+(9-k*1.5)*.18,yy-22*z,2.8,purple,.62*al);
      line(g,xx,yy,xx+(9-k*1.5)*.18,yy-22*z,.96,tint,al);
      if(i%3===0) {
        glow(g,xx,yy,9,tint,.55*al);
        gem(g,'star',xx,yy,5.3+z*3,z*3+i,z,tint,ice,al);
      }
      spark(g,xx,yy,2+2.5*z,ice,al);
    }
  }
  if (fall>0 && !burst) {
    v=y-46*(1-fall*fall); u=x+14*(1-fall);
    line(g,u,v,u+5,v-28,3,purple,.68); line(g,u,v,u+5,v-28,1,ice,.96);
    glow(g,u,v,24,gold,.72);
    line(g,u-17,v+4,u+17,v-4,.73,'#ffdf9f',.75);
    ring(g,u,v,10+6*fall,.57,gold,.7); gem(g,'star',u,v,9+8*fall,fall*3,fall*.9,gold,'#fff4cf',1);
    spark(g,u,v,4+3*fall,ice,1);
  }
  if(burst>0) {
    var wave=1-Math.pow(1-burst,3);
    g.save(); g.translate(x,y); g.scale(1,.36);
    ring(g,0,0,64*wave,1.6,blue,1-burst); ring(g,0,0,56*wave,.74,gold,1-burst); g.restore();
    for(i=0;i<11;i++) {
      a=i*TAU/11+.23; r=wave*(i%2?36:54); u=x+Math.cos(a)*r; v=y+Math.sin(a)*r*.78+12*burst*burst;
      line(g,x+(u-x)*wave,y+(v-y)*wave,u,v,.86,i%2?gold:blue,1-burst);
      if(i%2) {
        glow(g,u,v,11,gold,.67*(1-burst));
        gem(g,'star',u,v,9-5*burst,a+burst*5,burst,gold,ice,1-burst);
      }
      spark(g,u,v,4,ice,1-burst);
    }
    spark(g,x,y,20*(1-wave),ice,.87);
  }
}
X.kind('stellar', { L:1, draw:function(g,p,f,time,V,x,y) {
  if ((V.sim && V.sim.result) || V.calmN || V.lite || f>=1 || f<=0) return;
  g.save();
  try {
    var directed=DS.direction && DS.direction.book[p.id] && p.id!=='junghyuk';
    g.globalAlpha=(directed ? .22+.33*sat((f-p.hit+.14)/.15) : .92)*sat(f*10)*sat((1-f)*9);
    if(p.id==='junghyuk') night(g,p,f,x,y);
    else designs[p.skill].draw(g,p,f,x,y,D);
  } finally { g.restore(); }
}});
var start=X.awakeStart, end=X.awakeEnd;
X.awakeStart=function(c) {
  start(c);
  var d=designs[c.id], V=c.V;
  if (!d || c.lite || c.calm || V.skfx.length>=X.CAP.fx-6 || !V.onScreen(c.cx,c.cy)) return;
  if (!pixels) load();
  var h=c.e.dur || .39, tail=Math.max(.46, h/3), special=d.id==='junghyuk';
  var beats=c.S.beats || [.56,.84,1.12,1.72];
  if(special) { h=beats[3]; tail=.68; }
  var reach=Math.min(74,c.dist*16);
  c.stars=c.fx('stellar',{x:c.cx,y:c.cy,skill:c.id,id:d.id,mode:d.mode,model:d.model,
    hue:d.hue,light:d.light,v:d.v,angle:c.ang,dx:-reach*c.dx,dy:-reach*c.dy,
    dur:h+tail,hit:h/(h+tail),beats:special?beats:null});
};
X.awakeEnd=function(c,cancel) {
  end(c,cancel);
  var p=c.stars;
  if (!p || !c.qid) return;
  if (cancel) p.t=p.dur;
  // 파천강기는 이미 같은 프레임에 시작한 하늘 조각과 시계를 끝까지 공유한다.
  else if (p.id !== 'junghyuk') { p.x=c.cx; p.y=c.cy; p.t=Math.max(p.t, p.hit*p.dur-(c.V.gdt || 0)); }
};
})();
