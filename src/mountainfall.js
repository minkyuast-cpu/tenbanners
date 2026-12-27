// 역발산과 기개세. 창끝이 닿는 순간은 경과 시간으로 추측하지 않고 단 한 번의 판정을 기다린다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,out=P.out,ramp=P.ramp,sat=B.sat;
var ink='#211429',patina='#136669',jade='#47ddbe',brass='#ab4c1b',gold='#ffbc40',sun='#ffffcb',fire='#ff4d16';
function read(c,events,i){
  var a=c.mountain,ids=events[i].ids||[],seen=Object.create(null);
  while(++i<events.length){
    var e=events[i];if(M.beatBoundary(e.t))break;
    if(e.t==='hit'&&e.by===a.id&&e.v>0&&ids.indexOf(e.id)>=0){
      var u=c.V.vu[e.id];
      if(!u||u.gone||u.u.veil)continue;
      var h=seen[e.id]={id:e.id,x:u.x*16+8,y:u.y*16+8,loss:0};
      a.hits.push(h);
    }
    var target=seen[e.id];if(!target)continue;
    if(e.t==='knock')target.end=[e.x*16+8,e.y*16+8];
    if(e.t==='gauge'&&e.by===a.id&&e.v<0)target.loss=-e.v;
  }
  if(a.hits.length)c.boom('quakeHit').shake(a.big?.34:.2).stop(a.big?.072:.045);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('xiangyu',big),{tier:big?5:4,guest:'xiangyu',own:1,
    motion:big?'청동 솥을 들어 창으로 쪼개기':'창을 거꾸로 땅에 찍기',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      c.dim(big?.94:.42).castPose(gold).sfx(big?'shout':'swoosh');
      var a=M.bindCast(c,'mountain',read,{big:big,x:c.ux*16+8,y:c.uy*16+8,
        wind:c.S.beats[0],hits:[]});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('peakFault',{a:a,dur:a.wind+1.14});
        c.fx('peakBronze',{a:a,dur:a.wind+.96});
      }
    },
    beat:function(c){c.mountain.mark=c.V.gclk;},
    cancel:M.cancelCast
  });
});
// 쌍날과 창 자루 사이에서 붉은 술 두 갈래가 뒤늦게 따라온다.
function blade(g,f,small){
  poly(g,ink,[-3,-48,3,-48,3,-22,7,-19,0,1,-7,-19,-3,-22]);
  poly(g,gold,[-1.6,-48,1.6,-48,1.6,-19,-1.6,-19]);
  poly(g,sun,[0,0,-5,-18,0,-27,5,-18]);
  poly(g,patina,[0,-2,0,-26,4,-18]);
  poly(g,jade,[0,-6,-3,-18,0,-24]);
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s,1);
    poly(g,ink,[1,-26,9,-31,13,-20,5,-9,7,-20,1,-19]);
    poly(g,gold,[2,-25,8,-29,12,-20,7,-13,9,-21,2,-20]);
    poly(g,sun,[8,-29,12,-20,7,-13,10,-20]);
    stroke(g,0,-28,20+6*s,-20-24*f,14-29*f,6,'#a50e27',fire);
    if(!small)stroke(g,0,-28,30,-18-26*f,22-34*f,2,fire,gold);
    g.restore();
  }
  oval(g,0,-27,3,3,brass);oval(g,0,-28,2,2,sun);
}
// 양쪽 귀와 발이 달린 솥을 같은 이음선을 따라 가른다. 세 번째 발은 뒤편에 그린다.
function half(g,heat,small){
  poly(g,ink,[6,-6,6,-14,13,-14,13,-5,10,-6,10,-11,9,-11,9,-5]);
  poly(g,gold,[7,-7,7,-13,12,-13,12,-6,11,-6,11,-12,8,-12,8,-7]);
  poly(g,ink,[7,5,12,4,14,13,9,13]);
  poly(g,brass,[8,6,11,6,13,12,10,12]);
  poly(g,ink,[0,-8,17,-8,14,4,10,8,0,10,-2,2,1,-1]);
  poly(g,brass,[0,-6,15,-6,13,4,8,7,0,8]);
  poly(g,patina,[0,-4,15,-4,13,2,6,5,0,5]);
  poly(g,gold,[0,-7,17,-7,16,-5,0,-5]);
  poly(g,sun,[0,-7,13,-7,6,-6,0,-6]);
  poly(g,gold,[1,-3,10,-2,13,-3,10,1,4,2,6,0]);
  if(!small){
    oval(g,7,.5,1.4,1.4,ink);oval(g,7,.2,.8,.8,sun);
    stroke(g,2,6,13,3,1,1.5,gold,sun);
    poly(g,jade,[13,-4,15,-4,12,2]);
  }
  if(heat>0){
    g.globalAlpha*=heat;
    poly(g,fire,[0,-8,4,-8,1,-1,4,2,0,10,-2,2,1,-1]);
    poly(g,sun,[0,-8,2,-8,0,0,2,2,0,8,-1,2]);
  }
}
X.kind('peakBronze',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var t=a.mark==null?-1:v.gclk-a.mark,small=M.compact(v);
  var u=t<0?v.calmN?.55:sat((v.gclk-a.at)/a.wind):1;
  var lift=out(u*2.25),drop=Math.pow(sat((u-.68)/.32),2);
  var space=a.y-(v.cam?v.cam.y:0),h=Math.min(30,Math.max(12,space-39));
  var arc=t<0?0:v.calmN?.65:sat(t/.76),k=out(arc);
  place(g,a.x,a.y+5,0,1);
  if(a.big){
    var y=-19-(h-9)*lift+(h+4)*drop;
    g.save();g.globalAlpha*=sat(u*8)*(1-ramp((arc-.46)/.52));
    if(t<0)poly(g,brass,[-2,y+4,2,y+4,2,y+15,-2,y+15]);
    for(var s=-1;s<=1;s+=2){
      place(g,s*46*k,y-30*Math.sin(arc*Math.PI)+13*arc*arc,s*arc*3.7,1.19-k*.55);
      g.scale(s,1);half(g,t<0?ramp((u-.44)*3):1,small);g.restore();
    }
    g.restore();
  }
  if(t<.49){
    // 솥이 정점에 이르면 창끝이 테두리에 닿고, 내려올 때 창 전체가 드러난다.
    var tip=-(1-drop)*(a.big?21+h*lift:8+h*.65*lift);
    var scale=a.big?1.12:.88;
    if(t<0)scale=Math.min(scale,Math.max(.42,(space+tip+3)/32));
    g.globalAlpha*=sat((u-(a.big?.39:0))*6)*(1-ramp((t-.13)/.36));
    place(g,0,tip,t<0?(1-lift)*.85:0,scale);
    blade(g,t<0?drop:1-out((v.calmN?.18:t)/.29),small);g.restore();
  }
  g.restore();
}});
// 한 번에 뒤집히는 지층. 밀리지 않은 적은 처음 맞은 지점에서 금이 멎는다.
X.kind('peakFault',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||a.mark==null)return;
  var t=v.gclk-a.mark,d=v.calmN?.28:t,k=out(d/.32),small=M.compact(v);
  place(g,a.x,a.y+5,0,1);g.globalAlpha*=1-ramp((t-.46)/.57);
  oval(g,0,0,31*k,13*k,ink);oval(g,0,0,24*k,9*k,a.big?fire:brass);
  for(var i=0;i<(small?6:10);i++){
    var j=i*2*Math.PI/(small?6:10),y=Math.sin(j);
    var r=(i%2?31:23)*k,z=(i%2?19:11)*Math.sin(sat(d/.55)*Math.PI);
    place(g,Math.cos(j)*r,y*r*.55-z,j*.14-.4,1);
    poly(g,ink,[-7,1,-4,-7,6,-4,8,4,-2,7]);
    poly(g,brass,[-6,1,-4,-6,6,-4,1,2]);
    poly(g,gold,[-5,1,-4,-6,6,-4,-2,-4]);g.restore();
  }
  for(var n=0;n<a.hits.length;n++){
    var h=a.hits[n],x=(h.end?h.end[0]:h.x)-a.x,b=(h.end?h.end[1]:h.y)-a.y;
    var len=Math.hypot(x,b)*(.63+.37*k);
    place(g,0,0,Math.atan2(b,x),1);
    poly(g,ink,[0,-4,len*.48,0,len*.54,-5,len,0,len*.57,-1,len*.48,5,0,3]);
    poly(g,a.big?sun:gold,[0,-2,len*.48,2,len*.54,-3,len,0,len*.55,-2,len*.49,3,0,1]);
    g.restore();
    if(h.loss){
      var w=v.vu[h.id];if(!w||w.gone||w.u.veil||w.u.dead)continue;
      place(g,w.x*16+8-a.x,w.y*16+13-a.y,0,1);
      for(var s=-1;s<=1;s+=2){
        g.scale(-1,1);
        stroke(g,1,0,4+h.loss*.16,1+4*k,2,3,fire,sun);
      }
      g.restore();
    }
  }
  g.restore();
}});
M.solo.xiangyu={floor:1,delay:.03,span:.79,
  scene:function(g,p){
    var a=p.mountain;if(!a||a.cut||p.landed)return;
    var d=31-14*ramp(p.t/a.wind);
    for(var s=-1;s<=1;s+=2)
      stroke(g,a.x+s*d,a.y-19,a.x+s*10,a.y+7,-s*14,3,brass,gold);
  },
  draw:function(g,p,t){
    var a=p.mountain;if(!a||a.cut)return;
    place(g,a.x,a.y+6,0,1);g.scale(1,.54);
    for(var i=0;i<6;i++){
      g.rotate(Math.PI/3);
      var r=out(t)*42;
      stroke(g,r,-19,r,18,-8,4*(1-t),fire,sun);
      stroke(g,r-4,-9,r+4,-2,1,2,brass,gold);
    }
    g.restore();
  }
};
})(DS);
