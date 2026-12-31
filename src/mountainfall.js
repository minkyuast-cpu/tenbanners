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
        wind:c.S.beats[0],hits:[],face:c.u.face<0?-1:1});
      M.windup(c,'hop',a.wind,big?7:5);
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
function blade(g){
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
    g.restore();
  }
  oval(g,0,-27,3,3,brass);oval(g,0,-28,2,2,sun);
}
function spear(g,f,small){
  stamp(g,'blade',-14,-49,28,51,blade);
  for(var s=-1;s<=1;s+=2){
    g.scale(-1,1);
    stroke(g,0,-28,18+5*s,-20-19*f,10-20*f,6,'#a50e27',fire);
    if(!small)stroke(g,0,-28,23,-18-21*f,16-26*f,2,fire,gold);
  }
}
// 양쪽 귀와 발이 달린 솥을 같은 이음선을 따라 가른다. 세 번째 발은 뒤편에 그린다.
function half(g,small){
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
}
// 도약할 때 무릎을 접고, 찍을 때 발을 벌린다. 투구 깃과 망토는 창을 휘두른 다음에 뒤집힌다.
var stamp=P.stamps(true);
function king(g,down){
  poly(g,gold,[-10,-9,-5,-14,-7,-18,-3,-23,4,-23,9,-17,6,-17,5,-11,10,-6,6,2,10,6,6,8,-10,7,-6,-1]);
  poly(g,ink,[-9,-8,-3,-13,-5,-19,-2,-22,3,-22,8,-17,5,-17,4,-11,9,-7,5,1,8,5,3,7,-8,6,-5,0]);
  poly(g,fire,[-6,-18,-2,-20,7,-18,-2,-18]);
  poly(g,sun,[1,-15,5,-16,2,-14]);
  poly(g,brass,[-6,-11,1,-8,-1,-4,-10,-7]);
  poly(g,gold,[-10,-7,-1,-6,-3,-4,-10,-6]);
  poly(g,fire,[-6,-1,6,0,5,2,-7,1]);
  poly(g,ink,down?[-8,4,6,4,13,18,6,18,0,9,-9,18,-17,18]:[-6,5,9,3,10,14,5,14,4,9,-5,10,-15,6,-12,3]);
}
function warrior(g,x,y,drop,lag){
  place(g,x,y,0,1);
  var f=lag*14;
  poly(g,'#981d32',[-3,-11,-19,-7-f,-34,-12-f,-24,-3-f,-36,3-f,-19,7-f,-6,1]);
  poly(g,fire,[-3,-11,-18,-5-f,-34,-12-f,-20,-10-f]);
  stroke(g,-1,-21,-26,-16-f,12,8,fire,gold);
  stamp(g,'king'+(drop>.56),-18,-24,32,43,king,drop>.56);
  g.restore();
}
// 뒤쪽 두 배가 먼저 기울어 사라지고, 두 손잡이가 있는 솥만 남는다.
function ship(g){
  poly(g,ink,[-15,-7,-10,-3,13,-5,9,2,-9,3]);
  poly(g,gold,[-14,-6,-7,-4,13,-6,8,-3,-9,-2]);
  poly(g,brass,[-3,-20,-1,-20,-1,-3,-3,-3]);
  poly(g,'#ffe1a1',[-1,-19,7,-17,10,-7,-1,-6,2,-12]);
  poly(g,fire,[-3,-20,-12,-18,-3,-16]);
}
function fleet(g,u){
  for(var i=0;i<2;i++){
    var d=ramp((u-.07-.08*i)/.41);
    place(g,i?58:-58,-9,0,1.23);
    g.beginPath();g.rect(-22,-27,44,27);g.clip();
    place(g,0,-5+d*22,(i?1:-1)*d*.84,1);
    stamp(g,'ship',-16,-21,31,25,ship);g.restore();
    stroke(g,-21,0,21,-2,-6,7,patina,sun);g.restore();
  }
}
// 산은 병사 뒤에, 창을 든 패왕은 앞에 둔다. 작은 구경 창에서는 도약 높이만 맞춘다.
function rise(v,a){
  return v.calmN?.59:Math.min(.96,sat((v.gclk-a.at)/a.wind));
}
function height(v,a){
  return Math.max(.55,Math.min(1,(a.y+4-(v.cam?v.cam.y:0))/67));
}
X.kind('peakBronze',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||v.sim.result)return;
  var t=a.mark==null?-1:v.gclk-a.mark,small=M.compactCast(v);
  var u=t<0?rise(v,a):1,big=a.big,lift=out((u-(big?.31:0))*(big?3.35:2.15));
  var drop=Math.pow(sat((u-(big?.76:.66))/(big?.24:.34)),2);
  var arc=t<0?0:v.calmN?.55:sat(t/.76),k=out(arc);
  place(g,a.x,a.y+5,0,1);g.scale(a.face,height(v,a));
  if(big&&u<.6){
    g.save();g.globalAlpha*=sat(u*10)*(1-ramp((u-.37)/.23));fleet(g,u);g.restore();
  }
  // 솥의 아랫배가 뛰어오른 항우의 체력 칸 위에 머문다. 창끝을 먼저 대고 나서 짧게 내린다.
  var room=a.y+5-(v.cam?v.cam.y:0),high=Math.min(59,Math.max(46,room-27));
  var pot=-high+9*(1-out(u*4.6))+(high-12)*drop*drop;
  if(big){
    g.save();g.globalAlpha*=sat(u*9)*(1-ramp((t-.35)/.4));
    if(t<0)poly(g,brass,[-3,pot+5,3,pot+5,3,pot+17,-3,pot+17]);
    for(var s=-1;s<=1;s+=2){
      place(g,s*53*k,pot-32*Math.sin(arc*Math.PI)+13*arc*arc,s*arc*3.7,1.85-lift*.29-k*.8);
      g.scale(s,1);stamp(g,'pot'+small,-3,-15,21,29,half,small);
      var heat=t<0?ramp((u-.53)*4):1;
      if(heat){
        g.globalAlpha*=heat;
        poly(g,fire,[0,-8,4,-8,1,-1,4,2,0,10,-2,2,1,-1]);
        poly(g,sun,[0,-8,2,-8,0,0,2,2,0,8,-1,2]);
      }
      g.restore();
    }
    g.restore();
  }
  if(t<.39&&lift){
    g.save();g.globalAlpha*=sat(lift*4)*(1-ramp((t-.08)/.31));
    var jump=lift*(1-drop),x=-18-(big?21:3)*jump,y=-16-(big?22:18)*jump;
    var tip=(1-drop)*(big?pot-3:-7-15*lift),scale=1.03-(big?.36:.19)*jump;
    var tilt=big?(-1.45+.42*ramp((u-.38)/.36))*(1-drop):-1.55*(1-ramp(u/.65));
    var hy=tip-32*scale*(big?Math.cos(tilt):1),hx=big?32*scale*Math.sin(tilt)-10*(1-lift):6*Math.sin(tilt);
    warrior(g,x,y,drop,drop*(1-out((v.calmN?.14:t)/.32)));
    poly(g,ink,[x+3,y-11,hx,hy-3,hx,hy+3,x+9,y-5,x+3,y-5]);
    stroke(g,x+3,y-11,hx,hy-3,-1,2,brass,gold);
    // 손에 쥔 자루를 축으로 수평에서 수직으로 돌린다.
    place(g,hx,hy,tilt,scale);g.translate(0,32);
    spear(g,t<0?drop:1-out((v.calmN?.18:t)/.29),small);g.restore();
    oval(g,hx,hy,3,2.6,ink);
    stroke(g,hx-3,hy-1,hx+3,hy-1,-3,1.8,gold,sun);
    g.restore();
  }
  g.restore();
}});
// 능선 아래 끊긴 지층까지 한 덩이로 들어 올린다. 기본은 주저앉고, 각성은 두 쪽이 벌어지며 넘어간다.
function ridge(g,left){
  var h=left?31:39;
  poly(g,ink,[0,-46,8,-36,14,-37,21,-25,32,-h,46,-19,49,-21,61,-7,52,-5,48,0,33,-2,25,4,13,1,8,7,0,4]);
  poly(g,'#713749',[0,-44,9,-34,14,-36,22,-21,32,2-h,44,-15,49,-19,58,-8,44,-7,32,-11,25,-3,11,-7,0,-4]);
  poly(g,brass,[0,-43,7,-34,13,-35,10,-24,14,-27,21,-17,32,2-h,30,-17,36,-22,43,-11,29,-14,18,-9,0,-16]);
  poly(g,gold,[0,-46,8,-36,14,-37,21,-25,32,-h,46,-19,32,4-h,29,-23,28,8-h,21,-18,12,-34,7,-29,8,-33,0,-39]);
  poly(g,sun,[0,-46,8,-36,14,-37,15,-34,8,-35,9,-32]);
  poly(g,'#391d32',[35,-13,41,-10,49,-19,47,-10,58,-8,37,-7,26,-3,11,-5]);
  poly(g,fire,[0,-6,11,-2,20,-3,28,0,42,-6,29,2,15,-1,10,1]);
}
function rubble(g){
  poly(g,ink,[-7,1,-4,-7,6,-4,8,4,-2,7]);
  poly(g,brass,[-6,1,-4,-6,6,-4,1,2]);
  poly(g,gold,[-5,1,-4,-6,6,-4,-2,-4]);
}
function mountain(g,v,a,t){
  var big=a.big,u=t<0?rise(v,a):1,b=big?ramp((u-.25)/.37):out(u*1.85);
  var d=t<0?0:v.calmN?.29:t,f=out(d/(big?.46:.28));
  g.save();g.scale(a.face,height(v,a));
  if(b&&d<.59){
    g.globalAlpha*=sat(b*3)*(1-ramp((t-.12)/.47));
    for(var s=-1;s<=1;s+=2){
      place(g,big?s*32*f:0,-19*b+19*f,s*f*(big?.72:.13),big?1:.9);
      g.scale(s,b*(1-(big?.34:.84)*f));
      stamp(g,'ridge'+s,-1,-47,63,55,ridge,s<0);
      g.restore();
    }
  }
  g.restore();
}
// 균열과 꺾이는 게이지 자국은 맞은 사람 수만큼 겹치므로 정해진 모양만 한 번 그린다.
function fissure(g,big){
  poly(g,ink,[0,-4,24,0,27,-5,50,0,29,-1,24,5,0,3]);
  poly(g,big?sun:gold,[0,-2,24,2,27,-3,50,0,28,-2,25,3,0,1]);
}
function drain(g){
  stroke(g,1,0,9,5,2,3,fire,sun);
  stroke(g,-1,0,-9,5,-2,3,fire,sun);
}
function aftershock(g){
  stroke(g,0,-19,0,18,-8,4,fire,sun);
  stroke(g,-4,-9,4,-2,1,2,brass,gold);
}
// 한 번에 뒤집히는 지층. 밀리지 않은 적은 처음 맞은 지점에서 금이 멎는다.
X.kind('peakFault',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||v.sim.result)return;
  place(g,a.x,a.y+5,0,1);
  mountain(g,v,a,a.mark==null?-1:v.gclk-a.mark);
  if(a.mark==null){g.restore();return;}
  var t=v.gclk-a.mark,d=v.calmN?.28:t,k=out(d/.32),small=M.compact(v);
  g.globalAlpha*=1-ramp((t-.46)/.57);
  oval(g,0,0,31*k,13*k,ink);oval(g,0,0,24*k,9*k,a.big?fire:brass);
  for(var i=0;i<(small?6:10);i++){
    var j=i*2*Math.PI/(small?6:10),y=Math.sin(j);
    var r=(i%2?31:23)*k,z=(i%2?19:11)*Math.sin(sat(d/.55)*Math.PI);
    place(g,Math.cos(j)*r,y*r*.55-z,j*.14-.4+(i%2?1:-1)*k*1.8,.72+.16*(i%4));
    stamp(g,'rubble',-8,-8,17,16,rubble);g.restore();
  }
  for(var n=0;n<a.hits.length;n++){
    var h=a.hits[n],x=(h.end?h.end[0]:h.x)-a.x,b=(h.end?h.end[1]:h.y)-a.y;
    var len=Math.hypot(x,b)*(.63+.37*k);
    place(g,0,0,Math.atan2(b,x),1);
    g.scale(len/50,1);
    stamp(g,'crack'+a.big,-1,-6,52,12,fissure,a.big);
    g.restore();
    if(h.loss){
      var w=v.vu[h.id];if(!w||w.gone||w.u.veil||w.u.dead)continue;
      place(g,w.x*16+8-a.x,w.y*16+13-a.y,0,1);
      g.scale((4+h.loss*.16)/9,.2+.8*k);
      stamp(g,'drain',-10,-2,20,9,drain);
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
      place(g,out(t)*42,0,0,1);
      g.scale(1-t*.6,1);
      stamp(g,'echo',-6,-20,14,40,aftershock);g.restore();
    }
    g.restore();
  }
};
})(DS);
