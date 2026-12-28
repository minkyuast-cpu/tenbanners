// 잉크가 튀는 여섯 번의 획. 각성에서는 은박이 뜯겨 나가며 암사슴 한 마리가 뛰어오른다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var night='#0d102a',ink='#28194e',plum='#75298e',rose='#ff64bb',gold='#ffd472';
var sea='#094675',blue='#2d79c0',ice='#74efff',mint='#64ffbe',pearl='#d9f6ff',white='#fffef6';
function read(c,events,i){
  var a=c.inkCut,v=c.V,e=events[i],id=e.ids&&e.ids[0],w=v.vu[id];
  var b={at:v.gclk,n:a.beats.length,last:!!e.last};
  a.beats.push(b);if(e.last)a.end=b;
  if(!w||w.gone||w.u.side===c.u.side)return;
  a.target=id;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(a.big&&h.t==='heal'&&h.id===a.id&&h.v>0&&(b.hit||b.block))b.back=true;
    if(h.id!==id)continue;
    if(!w.u.veil){
      if(h.t==='hit'&&h.by===a.id&&h.series===c.qid&&h.v>0)b.hit=true;
      if(h.t==='shd'&&h.v>0)b.block=true;
    }
    if(!e.last||w.u.dead)continue;
    if(!a.big&&h.t==='status'&&h.s==='slow'&&M.activeStatus(c,w,events,i,0))
      M.clasp(c,w,'st','slow',ankle);
    if(a.big&&h.t==='buff'&&h.s==='atk')M.claspLoss(c,w,events,i,cuff);
  }
  if(!b.hit&&!b.block)return;
  b.x=w.x*16+8;b.y=w.y*16+8;
  if(!b.hit){c.sfx('flip');return;}
  if(e.last){
    c.boom(a.big?'iceBreak':'slash').stop(a.big?.076:.046).shake(a.big?.39:.26);
    if(!v.calmN)c.light(w.x,w.y,a.big?51:39,a.big?ice:rose,.62,.37);
  }else if(e.t==='beat')c.sfx('slash').shake(.11);
  else c.sfx('swoosh');
}
D.silverInk=function(c,big){
  D.WI_FXH.con(c);
  c.castPose(big?ice:mint).dim(c.e.dur+.22).sfx(big?'holy':'dark');
  var a=M.bindCast(c,'inkCut',read,{big:big,beats:[],target:M.castTarget(c),
    times:M.beatTimes(c.S),x:c.ux*16+8,y:c.uy*16+7,s:c.dx<0?-1:1});
  M.windup(c,big?'rise':'lunge',a.times[0],big?4:2);
  if(c.on||c.vis(c.cx,c.cy)){
    c.fx('inkFord',{a:a,dur:c.e.dur+.85});
    c.fx('inkQuill',{a:a,dur:c.e.dur+.94});
  }
};
// 검은 리본은 발에서 끌리고, 은빛 끈은 공격을 뻗을수록 매듭 쪽으로 말려든다.
function ankle(g,a,w,v,front,name,pose,step){
  var k=v.calmN?0:w.t<1?sin(pi*w.t):w.lunge?.5*sin(pi*sat(w.lunge.t)):0;
  var x=-7-5*k,y=-1+(step===1?-2:1)*k;
  stroke(g,4,-3,x,y,2.5,4,night,mint);
  stroke(g,2,-1,x-1,y-3*k,-4,3,ink,rose);
  if(!M.compactCast(v))oval(g,x-1,y+1,1+.7*k,.84,night);
}
function cuff(g,a,w,v,front,name,pose,step){
  var h=M.wrist(a,name,pose),l=!v.calmN&&w.lunge,k=l?sin(pi*sat(l.t)):0;
  var run=v.calmN?0:w.t<1?sin(pi*w.t):0;
  var angle=h.angle+run*.31+(w.hit&&!v.calmN?.34:0);
  if(l){
    var d=Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1))-angle;
    angle+=k*Math.atan2(sin(d),cos(d));
  }
  place(g,h.x,h.y,angle,h.z);
  stroke(g,1,0,-4-4*run-3*k,3-run*6,6,3,night,ice);
  if(k&&!M.compactCast(v))stroke(g,12*k,4,1,1,5,3,sea,pearl);
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,s*(.84-.72*k),1);g.scale(1,s);
    poly(g,night,[-2,-2,2,-4,8,-4,4,1,0,2]);
    poly(g,blue,[-1,-2,3,-3,7,-3,3,0,0,1]);
    poly(g,pearl,[-1,-2,3,-3,7,-3,2,-1]);g.restore();
  }
  oval(g,0,0,2.1,2.1,night);oval(g,0,0,1,1,rose);g.restore();
}
// 끝은 금속 촉, 축은 청록색 깃대. 긴 쪽은 두 갈래로 찢어졌다.
function quill(g,x,y,angle,z){
  place(g,x,y,angle,z);
  poly(g,night,[1,0,-7,4,-14,3,-22,7,-18,2,-30,4,-23,-5,-17,-5,-21,-7,-12,-7,-6,-3]);
  poly(g,sea,[-7,0,-13,2,-20,5,-15,0,-26,2,-15,-4,-10,-3]);
  poly(g,mint,[-7,-2,-15,-3,-27,2,-22,-4,-14,-4,-17,-6,-12,-6]);
  stroke(g,-25,2,-4,-1,-5,2,sea,white);
  poly(g,night,[-8,-4,-4,-3,2,0,-6,3,-9,1]);
  poly(g,gold,[-7,-3,-1,0,-6,2,-8,0]);stroke(g,-6,0,1,0,0,1.2,night,white);
  g.restore();
}
// 은빛 앞발이 먼저 뻗고 뒤쪽 발굽은 배 아래 접었다가 뻗는다.
function leg(g,x,y,knee,foot,far,hind){
  var c=far?blue:pearl;
  place(g,x,y,knee,1);
  poly(g,sea,[-3,-4,3,-4,2,4,1,7,-2,7,-3,2]);
  poly(g,c,[-2,-3,2,-3,1,5,-1,6,-2,1]);
  place(g,0,6,foot-knee,1);
  poly(g,sea,[-1.8,-1,1.4,-1,1,6,2,8,-1,8,-1,5]);
  poly(g,c,[-1,0,1,0,.5,6,-.5,6]);
  poly(g,ice,[-1,6,1,6,hind?0:2,8,-1,8]);g.restore();g.restore();
}
function doe(g,q,small){
  var lift=sin(pi*q),t=sin(2*pi*q);
  leg(g,-8,0,.6*t-.34,1.5*lift-.24,true,true);
  leg(g,8,0,-.96*lift+.45,-.84*lift+.64,true,false);
  poly(g,sea,[-13,0,-19,-7,-12,-5,-8,-8,4,-7,9,-9,14,-19,17,-17,14,-7,13,-2,9,2,1,2,-5,0,-9,3]);
  poly(g,pearl,[-13,-2,-17,-6,-11,-4,-7,-7,5,-6,10,-9,14,-18,16,-15,13,-6,12,-2,8,1,-4,-1,-10,2]);
  poly(g,white,[-12,-4,-7,-7,5,-6,10,-9,14,-18,12,-7,9,-4,-3,-5]);
  poly(g,ice,[-10,1,-2,-4,7,0,2,1,-5,-1]);
  leg(g,-9,-1,.7*t-.65,1.58*lift+.15,false,true);
  leg(g,9,-1,-1.36*lift+.15,-2*lift+.53,false,false);
  place(g,14,-15,.24-.49*q,1);
  poly(g,sea,[-2,-1,-7,-8,-2,-6,0,-4,1,-10,4,-5,5,-3,10,0,8,3,3,2,0,4,-2,2]);
  poly(g,white,[-1,0,-5,-6,-2,-5,1,-3,2,-7,4,-3,9,0,7,2,2,1,-1,3]);
  oval(g,3,-1,1,1,night);oval(g,8.5,.6,1,.9,sea);g.restore();
  if(!small)for(var j=0;j<3;j++)oval(g,-7+j*3,-4+j%2,1,.8,blue);
}
X.kind('inkFord',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,b=a.beats[a.beats.length-1];
  var w=v.vu[a.target];
  if(a.cut||v.sim.result||!b||!b.hit||!w||w.gone||w.u.veil||!M.visibleCaster(v,a))return;
  var d=v.gclk-b.at;if(d>.54)return;
  var k=v.calmN?.4:out(d/.54),r=b.last?23:10;
  place(g,b.x,b.y+7,0,1);g.scale(1,.38);g.globalAlpha*=1-ramp((d-.18)/.36);
  oval(g,0,0,r*k+2,5,night);
  for(var j=-1;j<=1;j+=2)stroke(g,-r*k,0,r*k,0,j*16,4,a.big?blue:ink,a.big?ice:mint);
  g.restore();
}});
// 등에서 일어난 종이 조각이 뒷발을 따라가고, 앞발이 닿는 곳에 다음 획이 열린다.
function leap(g,a,x,y,q,small,still){
  var k=still?.54:q,dx=x-a.x,dy=y-a.y,lift=sin(k*pi);
  var bx=a.x+(x-a.x)*k,by=a.y+dy*k-7-15*lift;
  place(g,bx,by,0,(.86+.65*lift)*(small?.82:1));g.scale(a.s,1);
  g.globalAlpha*=1-ramp((q-.78)/.22);
  if(!small){
    stroke(g,-10,-3,-16-dx*a.s*.42,10-dy*.24,-8,4,blue,ice);
    stroke(g,-10,0,-26,13,1,2.5,ice,white);
  }
  g.rotate((k-.5)*.65);doe(g,k,small);g.restore();
}
function slash(g,a,b,t,small,still){
  var u=t/(b.last?.57:.25);if(u>=1||!b.hit&&!b.block)return;
  var s=b.n%2?-a.s:a.s,k=still?.75:out(u*2.6);
  var r=b.hit?(b.last?43:24):9,dir=b.last?-.17:(b.n%3-1)*.66+.15;
  var shade=a.big?blue:plum,edge=a.big?ice:mint;
  place(g,b.x,b.y+1,dir,1);g.scale(s,1);
  g.globalAlpha*=1-ramp((u-.28)/.72);
  var w=b.last?9:4,x=r*(k*2-1),x0=-r+r*ramp((u-.32)/.68);
  stroke(g,x0,0,x,0,6,w+3,night,shade);
  stroke(g,x0,0,x,0,6,w,a.big?sea:ink,edge);
  stroke(g,x0,1,x,0,4,w*.34,edge,white);
  if(b.hit&&b.last){
    stroke(g,-x,-3,-x0,2,-8,5,night,a.big?white:rose);
    for(var j=-1;j<=1;j+=2){
      var d=4+k*14;
      poly(g,shade,[3,-j*4,d,-j*9,d+7,-j*15,d+2,-j*8]);
      stroke(g,-2,0,-d,-j*13,2,3,edge,white);
    }
  }
  if(!small){
    poly(g,white,[x-6,0,x,-2,x+1,-8,x+1,-1,x+5,0,x+1,1,x,6,x-1,1]);
    if(!a.big)quill(g,x,0,-2.26,.72-u*.26);
  }
  g.restore();
}
X.kind('inkQuill',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=v.vu[a.target],src=M.visibleCaster(v,a);
  if(a.cut||v.sim.result||!src||!w||w.u.veil||w.gone)return;
  var n=a.beats.length,t=v.gclk-a.at,small=M.compactCast(v),still=v.calmN;
  var x=w.x*16+8,y=w.y*16+8,ox=src.x*16+8,oy=src.y*16+7;
  if(a.big){
    var q=sat(t/(a.times[0]+.49));
    if(q<1)leap(g,a,x,y,q,small,still);
  }else if(!a.end){
    var r=n?a.times[n-1]:0,u=still?.62:ramp((t-r)/(a.times[n]-r)),s=n%2?-1:1;
    var tx=ox+(x-ox)*u-4*a.s,ty=oy+(y-oy)*u+sin(pi*u)*s*10;
    stroke(g,ox,oy,tx,ty,-6*s,3,night,mint);
    place(g,tx,ty,0,1);g.scale(a.s,1);quill(g,0,0,.84-.41*s*u,small?.59:.81);g.restore();
  }
  for(var j=n-1;j>=0;j--){
    var b=a.beats[j],d=v.gclk-b.at;
    if(d>.58||n-1-j>(small?0:2))break;
    slash(g,a,b,d,small,still);
    if(!small&&b.back&&d<.38){
      var h=ramp(d/.38),xx=b.x+(ox-b.x)*h,yy=b.y+(oy-b.y)*h+13*sin(pi*h);
      stroke(g,xx+(b.x-ox)*.24,yy+1,xx,yy,-3,3,blue,mint);
      oval(g,xx,yy,1.8,1.3,white);
    }
  }
}});
// 발굽이 찍힌 곳이 양쪽으로 갈라져 은박 잎이 바깥부터 말린다.
M.solo.snape={floor:1,delay:.05,span:.82,
  scene:function(g,p){
    var a=p.inkCut;
    if(!a||a.cut||a.end||!a.beats.length)return;
    var k=sat((p.t-p.mark)/.23);
    stroke(g,a.x,a.y,a.x+a.s*(7+15*k),a.y+3,-7,4*(1-k),night,a.big?ice:mint);
  },
  draw:function(g,p,t,v){
    var a=p.inkCut,b=a&&a.end,w=a&&v.vu[a.target];
    if(!b||a.cut||!w||w.u.veil||!b.hit||v.sim.result)return;
    place(g,b.x,b.y+6,0,1);
    var k=out(t),r=7+24*k;
    oval(g,0,0,20*(1-t),3,sea);
    for(var s=-1;s<=1;s+=2){
      g.save();g.scale(s,1);
      stroke(g,0,0,r,-6,-10,6*(1-t),night,ice);
      for(var j=0;j<3;j++){
        var q=ramp(t*1.32-.15*j);
        place(g,4+(8+6*j)*k,-3-(8+j*5)*q,.43+q*1.1,1-q*.78);
        poly(g,sea,[0,1,-4,-6,1,-13,4,-4]);
        poly(g,ice,[0,0,-3,-6,1,-12,2,-4]);poly(g,white,[0,0,-1,-4,1,-12]);g.restore();
      }
      g.restore();
    }
    g.restore();
  }
};
})(DS);
