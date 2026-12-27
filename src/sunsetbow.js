// 노을. 불화살은 처음 겨눈 칸에 박힌다. 저녁 바다는 그 자리에 남고 불티만 그때 맞은 이에게 옮겨 간다.
(function(D){
'use strict';
var R=D.sunsetbow={},M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,ramp=P.ramp,out=P.out;
var line=B.line,sat=B.sat,sin=Math.sin,cos=Math.cos,min=Math.min,max=Math.max;
var ink='#301731',wine='#892239',red='#eb3031',fire='#ff782c',gold='#ffcd4c',hot='#fff9ce',sea='#2b295e';
// 가장자리에서 잘린 마름모는 칸의 평균이 빗나간다. 반대쪽 끝에서 두 칸 되짚는다.
function center(lo,hi){return hi-lo===4?(lo+hi)/2:lo===0?hi-2:lo+2;}
R.start=function(c,big){
  var l=Infinity,r=-Infinity,t=l,b=r,v=c.V;
  c.tiles.forEach(function(z){l=min(l,z[0]);r=max(r,z[0]);t=min(t,z[1]);b=max(b,z[1]);});
  var x=c.tiles.length?center(l,r):c.cx,y=c.tiles.length?center(t,b):c.cy;
  var a=c.dusk={big:big,x:x,y:y,ox:16*(c.ux-x),oy:16*(c.uy-y)-6,
    n:0,fin:false,cancel:false,at:v.gclk,fall:c.e.fall||c.S.fall.delay,hits:[]};
  a.sign=a.ox>0?-1:1;
  a.fork=[16*max(0,min(1.4,x-l)),0,16*max(0,min(1.4,r-x))];
  var dur=a.fall+(c.S.beats||[0])[0];
  c.dim(a.fall).castPose(gold).sfx('ready');
  if(!c.calm)c.pose('back',a.fall*.51,3);
  c.at(a.fall*.30,function(){if(!a.cancel&&!a.n)c.sfx('arrow');});
  c.fx('nol_signal',{x:x,y:y,x1:c.ux,y1:c.uy,a:a,dur:dur+1.04});
  c.fx('nol_flight',{x:x,y:y,x1:c.ux,y1:c.uy,a:a,dur:dur+.59});
};
R.land=function(c,last){
  var a=c.dusk;
  a.n++;a.fin=last;a.mark=c.V.gclk;a.hits=[];
  if(a.n===1)a.lit=a.mark;
  c.hits(function(x,y,i,u){if(!u.veil)a.hits.push([16*(x-a.x),16*(y-a.y)]);},13);
  c.light(a.x,a.y,last?36:27,fire,.55,.22).shake(last?.25:.12).stop(last?.052:.025);
  if(a.big&&last)c.fx('nol_wing',{x:a.x,y:a.y,a:a,qid:c.qid,dur:1.26});
  if(last)c.boom('boom');else c.sfx(a.n===1?'fire':'swoosh');
};
R.cancel=function(c){
  if(c.dusk)c.dusk.cancel=true;
  if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
};
function paint(name,z,fn){
  D.skfx.kind(name,{L:z,draw:function(g,p,f,time,v,x,y){
    var a=p.a;if(a.cancel)return;
    var dt=v.gclk-a.mark,top=y-((v.cam||{}).y||0);
    g.save();
    try{
      g.translate(x,y);
      fn(g,a,v.gclk-a.at,dt,v.calmN,v.lite||v.lowFx||v.fxK<1||v.calmN,top);
    }finally{g.restore();}
  }});
}
// 심지는 바람을 거슬러 짧게, 겉불은 바람을 따라 길게 휘어진다.
function blaze(g,x,y,w,h,t){
  place(g,x,y,0,1);g.scale(w,h);
  var k=.26*sin(t),j=.09*cos(t*1.6);
  g.beginPath();g.moveTo(-.78,0);g.quadraticCurveTo(-1.2,-.22,-.72,-.68);
  g.lineTo(-.41,-.42);g.quadraticCurveTo(.12,-.71,k-.16,-1);
  g.quadraticCurveTo(.84+k,-.69,.58,-.33);g.lineTo(.98,-.57);
  g.quadraticCurveTo(1.17,-.21,.72,0);g.closePath();g.fillStyle=red;g.fill();
  poly(g,fire,[-.7,0,-.78,-.39,-.5,-.26,.14+k*.7,-.81,.45,-.53,.38,-.2,.86,-.35,.59,0]);
  poly(g,gold,[-.47,0,-.56,-.21,-.32,-.14,j,-.58,.49,-.23,.41,0]);
  poly(g,hot,[-.28,0,-.15,-.25,.02,-.15,.21,-.32,.31,0]);
  g.restore();
}
function bow(g,q,big){
  var pull=1-ramp((q-.24)/.11),k=ramp(q/.24)*pull,tip=-3-6*k;
  g.globalAlpha*=1-ramp((q-.31)*5);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    line(g,-1-10*k,0,tip,17,1.1,hot,.95);
    g.beginPath();g.moveTo(5,0);g.quadraticCurveTo(7,7,tip,15);g.lineTo(tip+2,19);
    g.lineTo(tip-3,16);g.quadraticCurveTo(1,6,1,0);g.fillStyle=wine;g.fill();
    g.strokeStyle=ink;g.lineWidth=1.1;g.stroke();
    stroke(g,4,0,tip,15,-5,2.7,big?fire:red,gold);
    poly(g,gold,[tip-3,16,tip+3,13,tip+2,20,tip,17]);
    if(big)stroke(g,3,5,tip+8,23,-7,5,red,gold);
    g.restore();
  }
  g.fillStyle=gold;g.fillRect(1,-3,5,6);
}
function arrow(g,t,lite){
  if(!lite)B.glow(g,-3,0,11,fire,.96);
  poly(g,ink,[-22,-1.55,-2,-1.55,-2,1.55,-22,1.55]);
  line(g,-21,0,-3,0,1.3,gold,1);
  poly(g,red,[-23,0,-26,-4,-18,-3,-15,0,-18,3,-26,4]);
  line(g,-25,0,-15,0,1,hot,1);
  place(g,-2,0,-Math.PI/2,1);blaze(g,0,0,4.5,13+sin(t),t);g.restore();
  poly(g,ink,[-7,-4,2,0,-7,4,-5,0]);
  poly(g,hot,[-5,-2.4,2,0,-5,2.4,-3,0]);
}
// 화살촉과 깃을 잇는 방향은 포물선의 접선이다. 각성은 정점에서 갈라져 양옆에도 불을 놓는다.
function shoot(g,a,q,t,small,top){
  var h=max(8,min(35,top+a.oy*.5-13)),dx=-a.ox,dy=-a.oy;
  // 세로로 쏠 때는 옆으로도 살짝 휘게 해 꼭대기에서 화살촉이 뒤집히지 않게 한다.
  var bowSide=17*a.sign*sat(1-Math.abs(dx)/30);
  var ang=Math.atan2(dy-4*h,dx+4*bowSide),pull=ramp(q/.24)*(1-ramp((q-.24)/.11));
  var u=sat((q-.35)/.65),x=a.ox+(21-10*pull)*cos(ang),y=a.oy+(21-10*pull)*sin(ang);
  if(q<.51){place(g,a.ox,a.oy,ang,1);bow(g,q,a.big);g.restore();}
  var fork=a.big&&u>.34?1:0;
  for(var j=-fork;j<=fork;j++){
    var side=a.fork[j+1]*j,F=sat((u-.34)/.66);
    var X=x*(1-u)+4*bowSide*u*(1-u)+side*F*F,Y=y*(1-u)-4*h*u*(1-u);
    var A=Math.atan2(-y-4*h*(1-2*u),-x+4*bowSide*(1-2*u)+side*2*F/.66);
    if(j&&(!F||!side))continue;
    if(u&&!small){
      var o=max(j?.34:0,u-.45),k=sat((o-.34)/.66),r=x*(1-o)+4*bowSide*o*(1-o)+side*k*k,s=y*(1-o)-4*h*o*(1-o);
      g.beginPath();g.moveTo(r,s);g.quadraticCurveTo((r+X)*.5+(2*bowSide-side/(2*.66*.66))*(u-o)*(u-o),(s+Y)*.5-2*h*(u-o)*(u-o),X,Y);
      g.lineWidth=j?2.3:4.4;g.strokeStyle='#ff492b9e';g.stroke();g.lineWidth=1;g.strokeStyle=gold;g.stroke();
    }
    place(g,X,Y,A,j?.66*out(F*2):1);arrow(g,t,small);g.restore();
  }
}
paint('nol_flight',1,function(g,a,t,d,calm,small,top){
  if(!a.n){
    shoot(g,a,calm?.21:t/a.fall,calm?0:t*20,small,top);
    return;
  }
  var q=sat(d/(a.fin?.44:.35)),u=calm?.32:out(q);
  if(q===1)return;
  g.globalAlpha*=1-ramp((q-.48)*2);
  for(var i=0;i<a.hits.length;i++){
    var pt=a.hits[i];
    place(g,pt[0],pt[1]+4,0,1);
    for(var s=-1;s<=1;s+=2){
      var w=a.n===2?9:5,h=a.fin?14:9;
      stroke(g,s*2,2,s*(4+w*u),-h*u,s*6,a.fin?3.8:2.6,red,gold);
      if(!small&&a.fin&&a.hits.length<4)B.spark(g,s*(5+w*u),-h*u,3,hot,1-q);
    }
    B.spark(g,0,-4,(a.fin?11:7)*(1-u),hot,1);
    g.restore();
  }
});
// 신호대는 사람 뒤에 둔다. 불이 타오른 뒤에 작은 불씨부터 차례로 떠오른다.
function beacon(g,d,t,small,calm){
  var lift=calm?1:out(d*6),h=(29+3*sin(t*11))*lift;
  if(!small)B.glow(g,0,-21,39,fire,.69);
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s,1);
    poly(g,ink,[0,1,0,-17,9,-17,15,-1,16,4,0,4]);
    poly(g,s>0?'#683445':'#aa4b3b',[0,1,0,-16,7,-16,13,1]);
    stroke(g,0,-9,10,-9,1,2,ink,fire);
    line(g,7,-15,12,2,1.3,gold,1);
    poly(g,ink,[0,-13,10,-13,16,-23,11,-20,0,-20]);
    poly(g,gold,[0,-16,9,-16,14,-21,10,-15,0,-15]);
    if(!small){
      line(g,9,-13,17,-10,1.3,gold,1);
      poly(g,red,[13,-12,17,-11,19,-1+sin(8*t),16,-4,14,-2]);
      B.spark(g,15,-11,3,hot,1);
    }
    g.restore();
  }
  g.fillStyle=ink;g.fillRect(-3,-12,6,13);
  g.fillStyle=gold;g.fillRect(-1.5,-10,3,10);
  blaze(g,0,-19,12,h,14*t);
  if(!small)for(var i=0;i<12;i++){
    var f=(t*1.31+i*.37)%1;
    B.spark(g,(10+4*f)*sin(13*i+f*2)+5*f,-16-f*37,1.85,i%2?hot:gold,(1-f)*lift);
  }
}
function vessel(g,t,open,small){
  var wave=sin(t*9);
  g.rotate(.06*wave);
  for(var i=0;i<2;i++){
    place(g,7-12*i,-7,.04*wave,i?1:.69);
    line(g,0,2,0,-26,1.7,ink,1);
    poly(g,gold,[0,-26,-8,-26+wave,-6,-24,-10,-22+wave,0,-23]);
    var w=7+wave*.83,h=3+17*open;
    g.translate(0,-22);
    g.beginPath();g.moveTo(-6,2);g.lineTo(5,0);g.quadraticCurveTo(w+6,h*.5,w,h-2);
    g.lineTo(-9,h+1);g.quadraticCurveTo(-5,h*.5,-6,2);g.closePath();
    g.fillStyle=red;g.fill();g.lineWidth=1;g.strokeStyle=ink;g.stroke();
    poly(g,wine,[-6,2,-3,1,-1,h,-8,h]);
    stroke(g,-4,2,6,0,0,2,gold,hot);
    if(!small)for(var j=1;j<4;j++){
      var y=h*j/4;
      stroke(g,-6-j*.45,y+1,w+1,y-2,2,1.7,ink,fire);
    }
    g.restore();
  }
  poly(g,ink,[-23,-12,-11,-7,11,-7,23,-13,16,-2,9,1,-15,1]);
  poly(g,'#76253d',[-16,-7,3,-5,15,-8,12,-2,-12,-2]);
  stroke(g,-22,-11,22,-12,11,2,gold,hot);
  for(i=-2;i<=2;i++)oval(g,i*5,-3.7,1,1,gold);
  stroke(g,-31,2,24,-1,2,2,fire,hot);
}
// 첫 불에 지는 해, 다음 불에 팽팽해지는 붉은 돛. 배가 지나간 금빛 물결은 일곱 불씨로 갈라진다.
function sunset(g,a,d,t,small,calm){
  var open=calm?1:out(t*4.3),sink=a.fin?(calm?1:ramp(d*2)):0;
  var sun=17-3*open,sy=-10+13*sink,i,j;
  var speed=calm?0:t;
  g.scale(a.sign,1);g.translate(0,-11);
  if(!small){
    var glow=g.createRadialGradient(0,-5,5,0,-5,61);
    glow.addColorStop(0,gold);glow.addColorStop(.45,'#fe6940f2');glow.addColorStop(.75,'#b929679e');glow.addColorStop(1,'#67154f00');
    g.save();g.scale(1,.77);g.fillStyle=glow;g.fillRect(-61,-66,122,122);g.restore();
  }
  g.save();g.beginPath();g.rect(-66,-50,132,50);g.clip();
  oval(g,sun,sy,21,21,gold);oval(g,sun,sy,19,19,hot);
  for(i=0;i<4;i++){
    var x=i%2?-28:27,k=-6-5*i;
    stroke(g,x-21+3*speed,k,x+22,k-.3,-.5,2.3,fire,gold);
  }
  for(j=-1;j<=1;j+=2){
    g.save();g.scale(j,1);
    poly(g,wine,[10,0,28,-9,31,-8,42,-14,57,0]);
    poly(g,ink,[14,0,36,-6,38,-4,49,-8,60,0]);
    g.restore();
  }
  g.restore();
  poly(g,sea,[-61,0,61,0,36,13,40,14,18,23,-24,23,-41,16,-34,15]);
  line(g,-59,0,59,0,1.6,gold,1);
  for(i=0;i<(small?6:13);i++){
    var f=i/(small?6:13),dx=sun*(1-f)+4*sin(i*7+speed*6),w=13-f*9+3*cos(i*21+speed*5);
    stroke(g,dx-w,1+f*22,dx+w,1+f*22,0,2.2,fire,i%3?gold:hot);
    if(!small)stroke(g,-44+16*f,f*16+2,-24+12*f,f*16+2,sin(i),1.25,'#634785','#e46f80');
  }
  var travel=calm?.5:sat(t/2);
  place(g,-32+31*travel,2+travel*3+sin(9*speed),0,.79+.22*travel);
  vessel(g,speed,a.n>1?calm?1:out(d*4+(a.fin?1:0)):.21,small);g.restore();
}
paint('nol_signal',0,function(g,a,t,d,calm,small,top){
  if(!a.n)return;
  var age=t+a.at-a.lit,u=calm?1:out(age*6);
  var fade=a.fin?1-ramp((d-.41)*1.95):1;
  // 작은 두 칸 보기에도 불꽃 끝과 돛대가 남도록 세로 여백을 잰다.
  var fit=max(.55,min(1,(top-3)/55));
  g.save();
  g.globalAlpha*=fade*(.44+.56*u);
  g.scale(.37+.63*u,fit);
  if(a.big)sunset(g,a,d,age,small,calm);
  else beacon(g,d,calm?0:age,small,calm);
  g.restore();
  if(calm)return;
  // 수평선에서 갈라져 나온 불길. 맞은 자리는 앞 겹에 따로 남긴다.
  var q=sat(d/.54);
  if(q<1)for(var j=-1;j<=1;j+=2){
    var x=j*(9+31*out(q)),y=6+4*sin(q*5);
    place(g,x,y,.31*j,1-q*q);blaze(g,0,0,5,(a.n===2?24:15)*(1-.7*q),t*15+j);g.restore();
    stroke(g,j*6,6,x,y,11*j,5*(1-q),red,gold);
  }
  if(a.big&&a.fin&&!small)for(var i=-3;i<=3;i++){
    var f=out(d*1.43);
    B.spark(g,i*15*f,4-16*sin(Math.PI*f),4,hot,sat(d*4)*sat((.91-d)*6));
  }
});
// 자동 절약에서는 무대의 큰 불새가 사라질 수 있다. 그때만 돛 위에서 작은 새 한 마리를 띄운다.
D.skfx.kind('nol_wing',{L:0,draw:function(g,p,f,time,v,x,y){
  if(p.a.cancel||!v.lowFx||v.calmN||v.fxK<1||(v.scenes||[]).some(function(s){return s.qid===p.qid&&s.landed;}))return;
  var t=sat((f-.38)/.62);
  if(!t)return;
  place(g,x+p.a.sign*(t*16-9),y-16-22*t,-.17*p.a.sign,out(4*t));
  g.globalAlpha*=P.fade(t,.22,.73);
  for(var s=-1;s<=1;s+=2){
    var flap=9*cos(10*t);
    stroke(g,0,0,19*s,flap-9,-s*7,9,red,gold);
    stroke(g,0,1,15*s,flap-4,-s*6,4,fire,hot);
    stroke(g,0,1,5*s,17,4*s,4,fire,gold);
  }
  poly(g,gold,[0,8,-4,-3,0,-8,4,-4,2,-3]);B.spark(g,0,0,5,hot,1);
  g.restore();
}});
// 예고 칸을 가리던 부채 대신, 활을 당기는 동안만 날개 모양의 불꽃이 손 옆에서 말려 올라간다.
M.solo.nol.scene=function(g,p){
  if(p.t>=p.fall)return;
  var u=1-ramp(p.t/p.fall);
  for(var s=-1;s<=1;s+=2)stroke(g,p.x,p.y+5,p.x+s*21*u,p.y-17*u,s*15,5*u,red,gold);
};
})(DS);
