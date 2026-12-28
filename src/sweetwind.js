// 치료를 받을 때마다 용수철이 풀려 사탕 한 알이 나온다. 발뒤꿈치에는 가벼워진 발걸음만 남는다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,stroke=P.stroke,oval=P.oval,poly=P.poly;
var sin=Math.sin,pi=Math.PI,ramp=P.ramp,sat=D.stellar.brush.sat;
var ink='#391e44',jam='#972e5a',red='#f0436b',pink='#ff94a5',light='#fff9dc',mint='#7de6c0',green='#199e92',teal='#1d5268';
var wheels={key:'quick',draw:skate};
function watch(c,ev,i){
  var a=c.sweetwind;
  M.careBeat(c,ev,i,null,wheels);
  // 늦게 온 치료가 한꺼번에 끝나면 마지막 박자 뒤 여운만 남긴다.
  if(a.end&&c.pump)c.pump.dur=c.pump.t+.94;
  if(!M.visibleCaster(c.V,a))return;
  if(a.end)c.boom(a.big?'holy':'heal').shake(a.big?.23:.12);
  else c.sfx('heal');
  if(!c.V.calmN)c.light(c.v.x,c.v.y-1,a.end?56:27,a.end?mint:pink,.46,.32);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('recoverygirl',big),{guest:'recoverygirl',tier:big?5:4,own:1,
    motion:big?'약통의 양 날개를 열고 다섯 번 치료하기':'사탕을 세 번 나눠 주고 발에 바퀴 달기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?1.67:1.04).castPose(pink);
      var a=M.bindCast(c,'sweetwind',watch,{big:big,beats:[],party:[],source:c.v,s:c.u.face<0?-1:1});
      c.pump=c.fx('sweetwind',{a:a,dur:c.e.dur+1.03});
    },cancel:M.cancelCast
  });
});
function rect(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
function wheel(g,k){
  oval(g,0,0,5,5,ink);oval(g,0,-.3,4,4,light);
  g.rotate(k);
  for(var i=0;i<3;i++){
    poly(g,red,[-1,0,-3,-2,-2,-3,1,-4,0,-2,1,0]);g.rotate(pi*2/3);
  }
  oval(g,0,0,1,1,jam);
}
function wing(g,x,y,angle,z){
  place(g,x,y,angle,z);
  poly(g,ink,[2,2,-6,2,-10,0,-9,-2,-12,-4,-14,-9,-7,-7,0,-3]);
  poly(g,green,[1,1,-6,1,-8,0,-6,-2,-11,-5,-12,-7,-1,-3]);
  poly(g,mint,[0,0,-6,0,-2,-1,-10,-5,-11,-7,-1,-3]);
  poly(g,light,[-2,-2,-11,-6,-12,-8,-4,-5]);
  g.restore();
}
// 회전은 실제로 걷거나 찌르는 동안에만. 몸이 돌아서면 바퀴도 발을 따라간다.
function skate(g,a,w,v,front,name,pose,step){
  var run=v.calmN||w.t>=1?0:sin(w.t*pi),kick=v.calmN||!w.lunge?0:sin(w.lunge.t*pi);
  var heel=run*(step===2?-1:1),x=-2.6+1.7*heel-1.6*kick,y=-1.1-1.5*Math.max(0,heel)-kick;
  var z=run+kick;
  if(z>.04){
    stroke(g,x,y,x-12*z,y-3*heel,2,2.6*z,red,light);
    if(a.big)stroke(g,x+3,y+1,x-16*z,y-1,1.4,2*z,green,mint);
  }
  wing(g,x,y,-.22+.3*heel+.61*kick,a.big?.64:.49);
  if(a.big)wing(g,x+1,y,.55-.34*heel-.23*kick,.49);
  place(g,x,y,.16*heel,.45);wheel(g,run*3+kick*4);g.restore();
  if(a.big){place(g,x+3.3,y+.3,-.22,.32);wheel(g,run*3+kick*4);g.restore();}
}
function sweet(g,x,y,r,z,c){
  place(g,x,y,r,z);
  for(var i=0;i<2;i++){
    poly(g,ink,[-8,-4,-2,-1,-2,1,-8,4,-7,0]);poly(g,c,[-7,-3,-2,0,-7,2,-6,0]);g.scale(-1,1);
  }
  oval(g,0,0,4,4,ink);oval(g,0,0,3.2,3.2,c);rect(g,-2,-2,2,1.6,light);
  g.restore();
}
// 같은 피스톤에 약물과 태엽을 달아 병이 기울어질 때마다 잔량이 줄어든다.
function pump(g,a,t,d,small){
  var q=a.beats.length/(a.big?5:3),j=sin(pi*sat(d/.28)),h=14*(1-q)+3*j;
  if(a.big){
    for(var i=0;i<2;i++){
      wing(g,-5,-6,.93-.9*q-.36*j,1.22);
      wing(g,-6,-4,.36-.72*q-.21*j,.95);
      g.scale(-1,1);
    }
  }
  poly(g,ink,[-8,-20,8,-20,8,0,3,5,1,5,1,15,-1,16,-1,5,-3,5,-8,0]);
  rect(g,-.5,4,1,10,light);
  rect(g,-6,-18,12,18,teal);rect(g,-5,-17,10,17,mint);
  rect(g,-5,-h,10,h,red);rect(g,0,-h,4,h,jam);
  rect(g,-4,-16,1.6,15,light);rect(g,5,-17,1,16,green);
  if(!small)for(var n=0;n<4;n++)rect(g,2,-n*3-3,n%2?2:3,1,light);
  rect(g,-10,-20,20,3,ink);rect(g,-9,-19,18,1,light);
  rect(g,-2,-21-h*.6,4,19+h*.6-h,ink);rect(g,-1,-21-h*.6,1,18+h*.6-h,light);
  rect(g,-7,-24-h*.6,14,4,ink);rect(g,-6,-23-h*.6,12,2,pink);
  rect(g,-5,-h-3,10,2,ink);rect(g,-5,-h-3,9,1,light);
  place(g,-6,-1,0,1.25);wheel(g,4*q+.65*j+.14*t);g.restore();
}
function seen(v,id){
  var o=v.vu[id];if(o&&!o.gone&&!o.u.dead&&!o.u.veil&&v.onScreen(o.x,o.y))return o;
}
function heart(g,x,y,s){
  place(g,x,y,0,s);
  poly(g,jam,[0,7,-7,0,-7,-4,-5,-6,-2,-6,0,-4,2,-6,5,-6,7,-4,7,0]);
  poly(g,red,[0,5,-6,-1,-6,-4,-3,-5,0,-3,3,-5,6,-4,6,-1]);
  rect(g,-4,-4,2,2,light);g.restore();
}
X.kind('sweetwind',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var last=a.beats.length-1,b=a.beats[last],dt=b?v.gclk-b.at:0;
  var small=M.compactCast(v),t=v.calmN?.4:v.gclk-a.at,d=v.calmN?.18:dt;
  var h=ramp(t/.29),end=a.end?ramp((dt-.45)/.44):0,s=a.s;
  var press=sin(pi*sat(d/.3)),flourish=a.end?ramp(d/.42):0;
  var x=w.x*16+8+s*(12+5*h+3*press+8*flourish),y=w.y*16-8-12*h+end*7+3*press;
  if(v.onScreen(w.x,w.y)&&end<1){
    place(g,x,y,s*(.48+.18*press+.43*flourish),(small?.8:1.15)*(.46+.57*h+.17*press));
    g.globalAlpha*=1-end;pump(g,a,t,d,small);g.restore();
    // 보통 기술도 마지막 한 번은 약통이 돌아 열린다. 발로 내려오는 사탕과 위로 튀는 사탕은 높이가 다르다.
    if(a.end&&!v.calmN&&dt<.76){
      for(var n=0;n<(small?3:a.big?9:6);n++){
        var u=sat((dt-.026*(n%3))/.68),dx=(n%2?-1:1)*(10+6*n);
        var sx=x+dx*u,sy=y+22*u-(18+n%3*7)*sin(pi*u);
        sweet(g,sx,sy,n+u*4,.79*P.fade(u,.15,.64),n%3===0?mint:n%3===1?pink:light);
      }
    }
  }
  for(var j=last;j>=0&&j>=last-1;j--){
    var r=a.beats[j],elapsed=v.gclk-r.at;if(elapsed>.49)break;
    var k=v.calmN?.78:ramp(elapsed/.44),limit=small?3:8;
    for(var i=0;i<r.heal.length&&i<limit;i++){
      var id=r.heal[i].id,o=seen(v,id);
      if(!o||i&&id===r.patient)continue;
      var tx=o.x*16+8,ty=o.y*16+2;
      var xx=x+(tx-x)*k,yy=y+(ty-y)*k-(12+i*3)*sin(k*pi);
      var z=v.calmN?1:P.fade(elapsed/.5,.12,.77);
      if(!small&&!v.calmN)stroke(g,xx,yy,tx,ty,-4,2*z,mint,light);
      if(id===r.patient)heart(g,xx,yy,z*(a.big?1.53:1.29));
      else sweet(g,xx,yy,k*4,z*.86,i%2?mint:pink);
    }
    if(!small)for(i=0;i<r.clean.length&&i<8;i++){
      o=seen(v,r.clean[i]);if(!o)continue;
      stroke(g,o.x*16,o.y*16+10,o.x*16-5*k,o.y*16-9*k,6,3*(1-k),green,mint);
    }
  }
}});
M.solo.recoverygirl={floor:1,delay:.05,span:.88,
  scene:function(g,p){
    var a=p.sweetwind;if(!a||a.cut||a.end||a.source.u.dead||a.source.u.veil||a.source.gone)return;
    var q=sat((p.t-p.mark)/.66);
    for(var s=-1;s<=1;s+=2)stroke(g,p.x+s*14,p.y,p.x+s*2,p.y-9*q,s*5,2.5*sin(pi*q),pink,light);
  },
  draw:function(g,p,t,v){
    var a=p.sweetwind;if(!a||!a.end||!M.visibleCaster(v,a))return;
    for(var i=0;i<a.party.length&&i<8;i++){
      var o=seen(v,a.party[i]),r=o&&M.worn(v,o,'pace');if(!r||r.a!==a)continue;
      var k=sat(t*1.4-i*.046),q=ramp(k),x=o.x*16+8,y=o.y*16+13;
      if(k<=0||k>=1)continue;
      var s=o.u.face<0?-1:1;
      sweet(g,x-s*(3+9*sin(pi*q)),y-39*(1-q),k*6,.79*P.fade(k,.14,.78),mint);
      sweet(g,x+s*5*sin(pi*q),y-29*(1-q),-k*5,.63*P.fade(k,.18,.66),pink);
      if(k>.55)wing(g,x-s*3,y,.4-q,.86*sin(pi*(k-.55)/.45));
    }
  }
};
})(DS);
