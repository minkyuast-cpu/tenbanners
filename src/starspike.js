// 다크 스피어. 예고 동안 감긴 태엽을 풀고 실제 타격에서만 창끝을 땅에 박는다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,ramp=P.ramp,out=P.out;
var pi=Math.PI,sin=Math.sin,cos=Math.cos,ink='#100e28',shade='#391957',plum='#7927bb',lilac='#d486ff';
var brass='#a25733',gold='#ffc465',ivory='#fff7dd',glass='#86f9ff';
function gem(g,x,y,r,c){
  poly(g,ink,[x-r-1,y,x,y-r*1.5-1,x+r+1,y,x,y+r*1.5+1]);
  poly(g,c,[x-r,y,x,y-r*1.5,x+r,y,x,y+r*1.5]);
  poly(g,ivory,[x-r,y,x,y-r*1.5,x,y]);
}
function spear(g,len,open,big){
  var h=len*.55,w=big?6:4;
  poly(g,ink,[-2,-len,2,-len,2,-h,w+1,-h+6,0,2,-w-1,-h+6,-2,-h]);
  poly(g,lilac,[-1,-len,0,-len,0,-h,-1,-h]);
  poly(g,plum,[0,-h-2,w,-h+6,0,0,-w,-h+6]);
  poly(g,shade,[0,-h,0,-2,-w,-h+6]);
  poly(g,ivory,[0,-h,w,-h+6,0,0,w-2,-h+6]);
  poly(g,lilac,[-w,-h+6,0,-h,-w+2,-h+7,0,0]);
  for(var i=-1;i<=1;i+=2){
    place(g,i*2,-h,-i*open*.98,1);g.scale(i,1);
    poly(g,ink,[0,1,-1,-4,6,-9,4,-4,9,8,3,4]);
    poly(g,big?gold:lilac,[0,-2,4,-6,2,-3,7,6,2,2]);
    g.restore();
  }
  gem(g,0,-h,3,big?glass:lilac);
  gem(g,0,-len+2,2.3,big?gold:lilac);
}
// 양쪽 톱니는 감을 때 맞물리고, 풀리면 안쪽의 빗장이 먼저 빠진다.
function escapement(g,x,y,open,wind,small){
  for(var j=-1;j<=1;j+=2){
    place(g,x+j*open*12,y+open*3,j*open*.37,1);
    g.scale(j,1);
    g.beginPath();g.arc(0,0,18,-1.47,1.47);
    g.lineWidth=7;g.strokeStyle=ink;g.stroke();g.lineWidth=4;g.strokeStyle=brass;g.stroke();
    g.lineWidth=1.7;g.strokeStyle=gold;g.stroke();
    for(var i=-2;i<=2;i++){
      place(g,0,0,i*.56,1);
      poly(g,ink,[16,-2,22,-3,23,3,16,2]);
      poly(g,i?gold:glass,[17,-1,21,-2,22,1,17,1]);
      if(!small)stroke(g,15,0,10,0,0,2,brass,ivory);
      g.restore();
    }
    stroke(g,20,0,open*13,0,0,4,ink,ivory);
    if(j>0){
      var a=pi*wind;
      stroke(g,0,0,13*sin(a),-13*cos(a),0,3,shade,glass);
      stroke(g,0,0,8*sin(a*.4),8*cos(a*.4),0,3,shade,gold);
    }
    g.restore();
  }
}
function read(c,events,i){
  var a=c.spike;
  while(++i<events.length){
    var e=events[i];
    if(M.beatBoundary(e.t))break;
    if(e.t==='gauge'&&e.by===c.u.id&&e.v<0)a.spent.push(e.id);
    if(e.t==='status'&&e.s==='mark')a.mark.push(e.id);
    if(e.t==='status'&&e.s==='slow')a.slow.push(e.id);
  }
}
D.starSpike={
  start:function(c,big){
    var a=c.spike={big:big,at:c.V.gclk,span:c.e.dur,hit:false,cut:false,cast:c.v&&c.v.cast,
      sign:c.dx<0?-1:1,mark:[],slow:[],spent:[]};
    c.readBeat=read;
    c.fx('spike_lock',{x:c.cx,y:c.cy,a:a,dur:a.span+.74});
    c.fx('spike_dial',{x:c.cx,y:c.cy,a:a,dur:a.span+.94});
    c.sfx('dark');
  },
  land:function(c){
    var a=c.spike;
    a.hit=true;a.at=c.V.gclk;
    c.boom('dark').sfx('quakeHit').shake(a.big?.34:.22).stop(.065).light(c.cx,c.cy,38,lilac,.7,.28);
  }
};
D.skfx.kind('spike_lock',{L:1,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,still=v.calmN,small=M.compact(v),s=a.sign;
  var q=a.hit?1:still?.4:ramp(t/a.span),u=a.hit?(still?1:out(t/.39)):0;
  var fall=a.hit?1:ramp((q-.6)/.4),open=still?.5:ramp((q-.24)/.52);
  var top=y-v.cam.y,len=Math.max(26,Math.min(49,top-9)),space=Math.min(24,Math.max(5,top-len-3));
  g.save();
  try{
    var tilt=s*(a.big?.25:.44),rise=(1-fall)*(space-5*(1-open));
    var headX=x+sin(tilt)*rise,headY=y+4-cos(tilt)*rise;
    if(a.big){
      g.save();g.globalAlpha*=1-u;
      escapement(g,x+sin(tilt)*len*.63,y-Math.min(top-24,len*.63),open,q*1.5,small);g.restore();
    }
    g.globalAlpha*=1-ramp((t-.27)/.38)*(a.hit?1:0);
    place(g,headX,headY,tilt+u*s*.09,1);
    if(!small&&fall>0)for(var i=-1;i<=1;i+=2)
      stroke(g,0,-2,i*(8+11*u),-len-5,i*6,5*(1-u)*fall,plum,lilac);
    spear(g,len-4*u,open*(1-u),a.big);
    g.restore();
    if(a.hit&&!small)for(var j=-1;j<=1;j+=2){
      place(g,x+j*(6+30*u),y-5-23*sin(pi*u)+4*u,j*(u+1)*2,.8);
      if(a.big)poly(g,ink,[-6,-3,0,-2,6,-4,4,1,2,1,2,5,-2,5,-2,1,-6,1]);
      gem(g,0,0,2.5,a.big?gold:lilac);g.restore();
    }
  }finally{g.restore();}
}});
D.skfx.kind('spike_dial',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,still=v.calmN,k=still?1:out(t/.3);
  g.save();
  try{
    if(!a.hit){
      var w=still?10:17-10*ramp(t/a.span);
      stroke(g,x-w,y+3,x+w,y+3,0,3,ink,lilac);
      return;
    }
    g.globalAlpha*=1-ramp((t-.55)/.32);
    oval(g,x,y+4,20*k,6*k,ink);
    for(var i=0;i<a.mark.length;i++){
      var id=a.mark[i],b=v.vu[id];if(!b||b.u.veil||b.gone)continue;
      var px=b.x*16+8,py=b.y*16+13;
      place(g,px,py,0,1);
      if(a.spent.indexOf(id)>=0){
        var dy=3*k;
        poly(g,ink,[-6,dy-3,0,dy,6,dy-3,0,dy+4]);poly(g,lilac,[-4,dy,0,dy+1,4,dy,0,dy+3]);
      }
      if(a.slow.indexOf(id)>=0){
        var r=(still?0:1-k)*pi;
        stroke(g,0,1,-9*cos(r),-4*sin(r),0,3,ink,gold);
        stroke(g,0,1,5,-3,0,3,ink,glass);
        gem(g,0,1,1.6,gold);
      }else gem(g,0,1,1.6,lilac);
      g.restore();
    }
  }finally{g.restore();}
}});
// 마지막 한 번 흔들린 진자가 두 조각으로 갈라진다.
M.solo.frank={floor:0,delay:.28,span:.88,
scene:function(g,p){
  if(p.landed)return;
  var h=6+8*ramp(p.h);
  for(var i=-1;i<=1;i+=2){
    stroke(g,p.x+i*h,p.y+4,p.x+i*(h+4),p.y-5,2*i,2,ink,lilac);
    gem(g,p.x+i*(h+4),p.y-5,1.5,p.aw?gold:lilac);
  }
},
draw:function(g,p,t,v){
  var x=Math.max(v.cam.x+22,Math.min(v.cam.x+v.W/v.k-22,p.x)),y=p.y-v.cam.y>52?p.y-45:p.y+20;
  var split=out((t-.55)/.45),swing=sin(t*11)*(1-ramp(t/.55));
  for(var i=-1;i<=1;i+=2){
    place(g,x+split*14*i,y+split*6,swing*.6+i*split*.5,1);
    g.scale(i,1);
    stroke(g,0,0,2,17,0,2,ink,gold);
    poly(g,ink,[0,12,6,19,0,26]);poly(g,glass,[0,14,4,19,0,24]);g.restore();
  }
}};
})(DS);
