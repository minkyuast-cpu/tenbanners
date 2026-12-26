// 투사체의 실제 그림 위치와 전장에 이미 켜진 빛을 읽는다. 화면의 표식과 글자는 비추지 않는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (!DS.View) return;
var V = DS.View.prototype, MAX = 6, halos = new Map(), masks = new WeakMap(), ink;
function sheet(w,h) {
  var c = document.createElement('canvas'); c.width = w; c.height = h;
  return c.getContext('2d');
}
function halo(color) {
  if (halos.has(color)) return halos.get(color);
  var a = sheet(96,96), l = a.createRadialGradient(48,48,0,48,48,48);
  l.addColorStop(0,'white'); l.addColorStop(0.22,'rgba(255,255,255,.73)');
  l.addColorStop(0.6,'rgba(255,255,255,.24)'); l.addColorStop(1,'transparent');
  a.fillStyle = l; a.fillRect(0,0,96,96); a.globalCompositeOperation = 'source-in';
  a.fillStyle = color; a.fillRect(0,0,96,96);
  if (halos.size >= 20) halos.delete(halos.keys().next().value);
  halos.set(color,a.canvas); return a.canvas;
}
// 그림자는 몸의 실제 윤곽을 발밑에서 광원 반대로 눕힌다. 원래 그림이 사라지면 함께 비운다.
function mask(cv) {
  var m = masks.get(cv);
  if (!m) {
    var k = Math.min(1,56/Math.max(cv.width,cv.height));
    m = sheet(Math.max(1,Math.round(k*cv.width)),Math.max(1,Math.round(k*cv.height)));
    m.drawImage(cv,0,0,m.canvas.width,m.canvas.height);
    m.globalCompositeOperation='source-in'; m.fillStyle='#110f29'; m.fillRect(0,0,56,56);
    masks.set(cv,m.canvas);
    return m.canvas;
  }
  return m;
}
function put(v,x,y,r,c,a,sky) {
  if (a < 0.06 || !Number.isFinite(x+y+r+a) || x < v.cam.x-r || x > v.cam.x+v.W/v.k+r ||
      y < v.cam.y-r || y > v.cam.y+v.H/v.k+r) return;
  var beams = v._beams, j = v._nLight, i;
  for (i=0; i<v._nLight; i++) {
    var b = beams[i];
    if (Math.abs(b.x-x)+Math.abs(b.y-y)<9) {
      if (b.a >= a) return;
      j=i; break;
    }
  }
  if (j===MAX) {
    for (i=0; i<MAX; i++) if (beams[i].a<a && (j===MAX || beams[i].a<beams[j].a)) j=i;
    if (j===MAX) return;
  }
  if (j===v._nLight) v._nLight++;
  b = beams[j] || (beams[j]={});
  b.x=x; b.y=y; b.r=r; b.c=c || '#ffd694'; b.a=a; b.sky=!!sky;
}
// 마법진이나 한 번에 여럿 튄 번개가 겹쳐도 가장 강한 쪽만 받는다.
function beam(v,x,y) {
  var best = 0, out = null;
  for (var i=0;i<v._nLight;i++) {
    var b=v._beams[i], dx=x-b.x, dy=y-b.y;
    var q = 1 - (dx*dx+dy*dy)/(b.r*b.r);
    if (q<=0) continue;
    var k = q*q*b.a;
    if (k>best) { best=k; out=b; }
  }
  v._shine=best;
  return out;
}
function cast(v,g,o) {
  if (!o.shadeFrame || o.alpha<=0 || o.dying>=0 || o.u.dead || o.u.veil || o.u.role==='rope') return;
  var x=o.x*16+8,y=o.y*16+14, l=beam(v,x,y-6), power=v._shine;
  if (!l || power<0.09) return;
  var dx=x-l.x, dy=y-6-l.y, d=Math.sqrt(dx*dx+dy*dy+40);
  var w=o.shadeW, h=o.shadeH, length=(l.sky?1.25:0.82)*Math.min(1,0.35+power);
  g.save(); g.globalAlpha=power*o.alpha*(l.sky ? 0.58 : 0.47);
  g.translate(x,y+(o.u.fh>1 ? (o.u.fh-1)*8 : 0));
  // 가까워질 때 갑자기 뒤집히지 않게 바닥에 닿은 발 가까이에서 짧아진다.
  g.transform(1,0,-dx/d*length,-dy/d*length-0.09,0,0);
  g.drawImage(mask(o.shadeFrame),-w/2,-h,w,h);
  g.restore();
}
function scenery(v,g) {
  var rows=v.map && v.map.rows;
  if (!rows || !DS.TILE_CH) return;
  var n=0;
  for (var i=0; i<v._nLight && n<24; i++) {
    var b=v._beams[i];
    if (b.a<0.46) continue;
    var tx=Math.floor(b.x/16), ty=Math.floor(b.y/16);
    for (var y=Math.max(0,ty-4); y<=ty+4 && y<rows.length && n<24; y++)
      for (var x=Math.max(0,tx-4); x<=tx+4 && x<rows[y].length && n<24; x++) {
        var kind=DS.TILE_CH[rows[y][x]];
        if (kind!=='forest' && kind!=='mount' && kind!=='wall') continue;
        var cx=x*16+8, cy=y*16+13;
        if (beam(v,cx,cy)!==b || v._shine<0.18) continue;
        var dx=cx-b.x, dy=cy-b.y, len=(b.sky?19:11)/Math.sqrt(dx*dx+dy*dy+60);
        g.globalAlpha=v._shine*0.28; g.fillStyle='#15102b';
        g.beginPath(); g.moveTo(cx-5,cy); g.lineTo(cx+5,cy);
        g.lineTo(cx+dx*len+3,cy+dy*len); g.lineTo(cx+dx*len-3,cy+dy*len); g.fill(); n++;
      }
  }
}
V.stageLights = function (g,enabled,dt) {
  this.localBeams=false; this._nLight=0;
  if (!enabled || this.lite || this.calmN || this.lowFx) return;
  var i,p,f,x,y,q;
  if (!this._beams) this._beams=[];
  var fx=this.skfx, shots=this.projs, L=this.lights;
  // skfx의 궤적과 같은 식. 도착과 함께 바닥의 빛으로 넘긴다.
  if (fx) for (i=fx.length-1;i>=0;i--) {
    p=fx[i]; f=p.t/p.dur;
    if (f<0 || f>=1) continue;
    if (p.k==='orb' && p.head!=='shield' && p.head!=='rock') {
      x=(p.x+(p.x1-p.x)*f)*16+8+(p.ox||0); y=(p.y+(p.y1-p.y)*f)*16+6+(p.oy||0)-(p.h||0)*4*f*(1-f);
      put(this,x,y,52,p.head==='ember'?'#ff6929':p.c,0.8,false);
    } else if (p.k==='zap') {
      put(this,p.x1*16+8,p.y1*16+6-(p.h1||0),75,p.c||'#adcfff',0.95*(1-f*f),true);
    } else if (p.k==='drop' && (p.head==='meteor' || p.head==='star' || p.head==='ice')) {
      q=1-f*f; put(this,p.x*16+8+(p.ox||0)+(p.sx||0)*q,p.y*16+12+(p.oy||0)-(p.h||80)*q,61,p.c,0.82*f,false);
    }
  }
  if (shots) for (i=shots.length-1;i>=0;i--) {
    p=shots[i]; if (p.arrow || !p.c) continue;
    f=(p.t+dt*(this.spdV||1))/p.dur;
    if (f>=0 && f<1) put(this,p.x0+(p.x1-p.x0)*f,p.y0+(p.y1-p.y0)*f,38,p.c,0.55,false);
  }
  if (L) for (i=L.length-1;i>=0;i--) {
    p=L[i]; f=(p.t+dt)/p.life;
    if (f>=0 && f<1 && p.r>=14) put(this,p.x,p.y,Math.min(79,p.r+28),p.c,Math.min(0.8,p.a)*Math.min(f*7,(1-f)*1.18),false);
  }
  if (!this._nLight) return;
  this.localBeams=true;
  g.save(); g.imageSmoothingEnabled=true;
  for (i=0;i<this._nLight;i++) {
    p=this._beams[i]; var rad=p.r*0.86;
    g.globalAlpha=p.a*0.37;
    g.drawImage(halo(p.c),p.x-rad,p.y-rad*0.68,2*rad,rad*1.36);
  }
  scenery(this,g);
  for (var id in this.vu) cast(this,g,this.vu[id]);
  g.restore();
};
// 작은 공용 도화지 하나로 그림 안쪽의 반사광과 광원 쪽 테두리만 뽑는다.
V.lightOnBody = function (g,v,cv,x,y,w,h,breath,lean) {
  if (!cv || !cv.width || !cv.height || !w || !h) return;
  v.shadeFrame=cv; v.shadeW=w; v.shadeH=h;
  if (!this.localBeams || v.alpha<=0) return;
  if (cv.art) {
    if (breath) { x-=0.15; y+=0.6; w+=0.3; h-=0.6; }
    else x+=(lean||0)*0.5;
  }
  var cx=x+w/2,cy=y+h/2,l=beam(this,cx,cy),a=this._shine;
  if (!l || a<0.07) return;
  var dx=l.x-cx, dy=l.y-cy, d=Math.max(1,Math.sqrt(dx*dx+dy*dy));
  dx/=d; dy/=d;
  if (!ink) ink=sheet(96,96);
  var s=Math.min(3,96/Math.max(w,h)), W=Math.round(w*s), H=Math.round(h*s);
  ink.globalCompositeOperation='source-over'; ink.globalAlpha=1; ink.clearRect(0,0,W,H);
  ink.drawImage(cv,0,0,W,H);
  ink.globalCompositeOperation='destination-out';
  ink.globalAlpha=0.67;
  ink.drawImage(cv,-dx*2.8,-dy*2.8,W,H);
  ink.globalCompositeOperation='source-in'; ink.globalAlpha=1;
  var grad=ink.createLinearGradient(W*(0.5-dx*0.5),H*(0.5-dy*0.5),W*(0.5+dx*0.5),H*(0.5+dy*0.5));
  grad.addColorStop(0,'transparent'); grad.addColorStop(0.52,l.c); grad.addColorStop(0.86,l.c); grad.addColorStop(1,'#fff5ce');
  ink.fillStyle=grad; ink.fillRect(0,0,W,H);
  g.save(); g.globalAlpha=Math.min(0.81,a*0.96)*v.alpha;
  g.globalCompositeOperation='lighter'; g.drawImage(ink.canvas,0,0,W,H,x,y,w,h); g.restore();
};

// 흡수는 앞발을 눌러 버티고, 방패가 깨지면 반걸음을 물린다.
// 한 번에 보호막이 깨지고 치명타가 들어오면 깨지는 몸짓 한 번만 보여 준다.
V.takeBlow = function (v,kind,dx,dy) {
  if (this.calmN || this.lite || v.u.role!=='cmd' || v.u.shade) return;
  var u=v.u, r=v.react, src=this.lastAtk && this.lastAtk[u.id];
  if (r && this.time-r.at<0.07 && (r.kind==='break' || kind==='block')) return;
  if (dx==null) {
    if (!src || this.time-src.t>0.45) src=this.lastSkill;
    if (src && this.time-src.t<0.45) { dx=v.x-src.x; dy=v.y-src.y; }
  }
  if (!dx && !dy) { dx=u.face<0?1:-1; dy=0; }
  var d=Math.sqrt(dx*dx+dy*dy);
  v.react={kind:kind,at:this.time,x:dx/d,y:dy/d};
};
V.bodyResponse = function (g,v,x,y,skip) {
  var r=v.react, block=r.kind==='block', broken=r.kind==='break';
  var f=(this.time-r.at)/(block?0.28:broken?0.34:0.29);
  if (f>=1 || f<0 || skip || this.calmN || this.lite) { v.react=null; return false; }
  var hit=f<0.28 ? Math.sin(f*5.61) : Math.pow((1-f)/0.72,2);
  var push=block?-0.5:broken?2.8:1.6;
  var lean=block?0.11:broken?-0.16:-0.23;
  var squat=block ? 0.13*hit : broken ? -0.045*hit+0.09*Math.sin(Math.PI*f) : 0.15*hit;
  var step=broken ? -1.4*Math.sin(f*Math.PI) : 0;
  g.save();
  if (!(v.u.tags && v.u.tags.indexOf('fly')>=0)) {
    // 발밑에 모인 흙과 뒷발이 밀린 자국은 몸보다 먼저 그리고 쇄도할 때도 칸 안에만 남긴다.
    g.fillStyle=block?'#cdefff':broken?'#91d6ef':'#f3cea1';
    g.globalAlpha=hit*v.alpha*0.85;
    for (var i=-1;i<=1;i+=2) {
      g.fillRect(x+i*(3+f*3)-1,y+0.6,1.6,0.65);
      g.fillRect(x+i*(4+f*4),y-1.7*Math.sin(f*Math.PI),0.85,0.85);
    }
    g.globalAlpha=v.alpha;
  }
  g.translate(x+r.x*push*hit,y+r.y*push*hit+step);
  g.transform(1+squat*0.46,0,r.x*lean*hit,1-squat,0,0);
  g.translate(-x,-y);
  return true;
};
})();
