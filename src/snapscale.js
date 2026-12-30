// 한 번 튕기면 보석을 깨고, 두 번 튕기면 해와 달의 무게가 맞는다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#170e29',bronze='#763224',copper='#da6128',gold='#ffb332',warm='#ffe780',hot='#fffdeb';
var dusk='#3b155e',plum='#7424b1',lilac='#d777ff',pink='#ffdfef',cyan='#65f6ef';
function read(c,ev,i){
  var a=c.snapscale,e=ev[i],v=c.V,b=M.readDrain(c,ev,i,shackle,band);
  if(!b)return;
  // 각성의 여진은 처음 칸에 남는다. 기본기는 튕길 때의 자리가 중심이다.
  if(!a.big&&e.from){a.x=e.from[0]*16+8;a.y=e.from[1]*16+6;}
  if(!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  c.sfx('star').shake(a.end?(a.big?.4:.25):.17).stop(a.end?.085:.06);
  if(v.calmN)return;
  c.light(a.x/16-.5,(a.y-6)/16,a.big?61:50,a.big&&a.end?lilac:warm,.73,.4);
  if(!a.end||M.compactCast(v))return;
  c.boom('quakeHit').flash(hot,.07).wash(dusk,.13,.71);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('tanosu',big),{guest:'tanosu',tier:big?5:4,own:1,cancel:M.cancelCast,
    motion:big?'해와 달을 두 번 튕겨 저울 맞추기':'금빛 판을 튕겨 보석 깨기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.71).castPose(gold).sfx('charge');
      var a=M.bindVolley(c,'snapscale',big,read),v=c.V;
      a.loss=[];a.s=c.u.face<0?-1:1;
      // 카메라가 시전 도중 가운데를 지나가도 저울이 반대편으로 뛰지 않는다.
      a.side=v.skillPreview?0:a.x-v.cam.x>v.W/v.k*.5?-1:1;
      if(!c.on&&!c.tiles.some(function(z){return c.vis(z[0],z[1]);}))return;
      M.windup(c,'rise',a.times[0],big?5:3);
      for(var i=0;i<2;i++)c.fx('snapscale',{L:i,a:a,dur:c.e.dur+1.15});
    }
  });
});
function dot(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h);}
function flare(g,x,y,z,c){
  place(g,x,y,.16,z);
  poly(g,c,[0,-12,2,-2,10,0,2,2,0,12,-2,2,-10,0,-2,-2]);
  dot(g,-1,-2,2,4,hot);g.restore();
}
function jewel(g,x,y,turn,z,night){
  place(g,x,y,turn,z);
  poly(g,ink,[-3,-9,3,-9,8,-3,8,2,0,10,-8,2,-8,-3]);
  poly(g,night?plum:copper,[-3,-7,3,-7,6,-3,6,1,0,8,-6,1,-6,-3]);
  poly(g,night?lilac:gold,[-3,-7,3,-7,6,-3,0,7,-3,-1,-6,-3]);
  poly(g,night?pink:warm,[-3,-7,2,-7,-3,-1,0,6,-6,-3]);
  dot(g,-4,-5,3,3,hot);g.restore();
}
// 저울에 걸었던 추의 양쪽 날개가 맞을 때마다 접힌다. 남은 시간은 가운데 보석의 높이로 보인다.
function shackle(g,a,w,v,front,name,pose,step){
  var q=M.firingPose(w,v,pose,step),k=q.hit,m=q.walk,f=v.calmN?1:sat(w.u.st.mark.t/w.seam.full);
  place(g,-3*q.jab,.1-.5*k,.1*m+.27*q.jab,.74);
  for(var s=-1;s<=1;s+=2){
    place(g,s*(4-k),s*m,.42*s*k,1);g.scale(s,1);
    poly(g,ink,[-4,0,0,-2,4,-3,6,-7,8,-5,7,0,3,2,-4,2]);
    poly(g,lilac,[-3,1,1,-1,5,-2,6,-5,6,-1,2,1]);
    dot(g,4,-3,2,2,warm);g.restore();
  }
  jewel(g,0,-1-2*f,0,.5+k*.19,true);
  if(k>.05)flare(g,0,-3,k*.7,warm);
  g.restore();
}
function band(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var h=M.wrist(a,name,v.calmN?'':pose),q=M.firingPose(w,v,pose,step),k=q.jab;
  place(g,h.x,h.y,h.angle-.31+.75*k+.1*q.walk,h.z*.72);
  if(k)stroke(g,-5,3,10+10*k,-6,10*k,5*k,plum,warm);
  poly(g,ink,[-6,-4,-2,-5,6,-4,5,4,-4,5,-6,3]);
  poly(g,gold,[-5,-3,5,-3,4,2,-4,4]);
  dot(g,-4,-3,6,2,warm);
  jewel(g,1,-.5,k*pi,.49+.15*k,true);
  if(k>.1)flare(g,6+k*4,-1,.46*k,cyan);
  g.restore();
}
// 한 축을 중심으로 맞물리는 두 황동 판. 접점에 남아 있던 유리 조각은 닫힌 뒤에만 흩어진다.
function jaw(g,s,open){
  place(g,-19,0,s*open,1);g.scale(1,s);
  poly(g,ink,[-5,0,1,8,10,9,21,16,34,17,40,13,47,13,44,4,40,0,23,0,20,4,12,4,6,0]);
  poly(g,bronze,[-3,0,2,7,11,7,22,14,34,15,38,11,45,11,42,4,39,1,24,1,20,6,10,5,5,0]);
  poly(g,gold,[0,1,5,5,12,6,23,12,33,13,42,7,44,10,36,12,34,14,22,14,9,7,0,6]);
  poly(g,copper,[23,11,14,6,22,7,26,2,39,2,42,6,33,11]);
  poly(g,warm,[21,8,26,2,39,2,41,4,34,5,25,5]);
  poly(g,hot,[28,2,38,2,34,4,25,4]);
  dot(g,29,6,5,3,ink);dot(g,30,6,3,2,s<0?lilac:cyan);g.restore();
}
function snap(g,a,u,d,k){
  var open=.18+.56*ramp(u*1.8)-.74*ramp((u-.7)*3.32),split=out((d-.055)/.33);
  g.save();g.scale(a.s,1);g.rotate(-pi/2+.16*(1-u)+.31*split);
  if(!a.end)jewel(g,12,-6*(1-u),pi*u,1.03+.2*sin(u*pi),true);
  for(var s=-1;s<=1;s+=2)jaw(g,s,a.end?.45*split:open);
  oval(g,-19,0,9,9,ink);oval(g,-19,0,7,7,gold);
  jewel(g,-19,0,1.8*u,.68,true);
  if(k)flare(g,13,0,1.8*k,hot);
  if(a.end&&d<.5&&d>.01){
    var q=out(d/.49);
    for(var i=0;i<6;i++){
      place(g,13,0,i*pi/3+.2+q*.45,1);
      poly(g,i%2?lilac:warm,[5*q,-2,21*q,-3,31*q,0,19*q,2]);g.restore();
    }
  }
  g.restore();
}
// 해와 달은 저울대 끝을 축으로 매달려 기울어져도 수직을 지킨다.
function pan(g,s,turn,sw,drop,night,small){
  place(g,s*32,0,-turn+sw,1);
  for(var i=-1;i<=1;i+=2){
    g.beginPath();g.moveTo(0,0);g.lineTo(i*11,19);
    g.lineWidth=2.4;g.strokeStyle=ink;g.stroke();g.lineWidth=1;g.strokeStyle=gold;g.stroke();
  }
  oval(g,0,0,3,3,ink);oval(g,0,0,1.9,1.9,warm);
  g.translate(0,19);
  var y=-9-13*(1-drop),c=night?lilac:warm;
  oval(g,0,y,10,10,ink);oval(g,0,y,8.6,8.6,c);
  if(night){
    oval(g,2,y-2,7,7,plum);
    oval(g,3,y-3,5.8,5.8,dusk);
    flare(g,3,y-4,.32,cyan);
  }else{
    oval(g,0,y,7,7,copper);oval(g,0,y,5.6,5.6,gold);
    if(!small)for(i=0;i<8;i++){
      place(g,0,y,i*pi/4,1);poly(g,warm,[-2,-7,0,-12,2,-7]);g.restore();
    }
    oval(g,-1,y-1,4.7,4.7,hot);
  }
  poly(g,ink,[-15,-4,-9,0,9,0,15,-4,12,4,5,8,-5,8,-12,4]);
  poly(g,bronze,[-13,-1,-8,1,8,1,13,-1,11,3,4,7,-4,7,-11,3]);
  poly(g,gold,[-12,0,-8,1,8,1,12,0,9,3,4,5,-5,5]);
  dot(g,-8,1,16,1,hot);
  jewel(g,0,5,0,.41,night);g.restore();
}
function scales(g,a,u,d,k,small){
  var n=a.taps.length,first=n===0,r=first?u:ramp(d/(a.times[1]-a.times[0]));
  var tilt=first?-.18+.4*ramp((r-.57)/.43):a.end?-.19*sin(22*d)*k:.22*(1-r)+.12*sin(15*d)*(1-r);
  var swing=first?.2*sin(pi*u):.3*sin(16*d)*(1-ramp(d/.45));
  place(g,0,-9,0,1);g.scale(a.s,1);
  poly(g,ink,[0,-13,-7,0,-4,20,0,29,4,20,7,0]);
  poly(g,gold,[0,-11,-5,0,-2,20,0,25,2,20,5,0]);
  poly(g,bronze,[0,-4,3,1,0,22]);
  place(g,0,0,tilt,1);
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s,1);
    poly(g,ink,[0,-5,16,-5,22,-3,29,-5,38,-9,35,2,30,4,18,2,9,4,0,9]);
    poly(g,copper,[0,-3,16,-3,22,-1,29,-3,36,-6,33,1,19,0,7,3,0,6]);
    poly(g,gold,[0,-4,16,-4,22,-2,29,-4,36,-6,30,-1,16,-1,0,4]);
    poly(g,warm,[2,-4,15,-4,20,-2,5,-2]);
    g.restore();
    var fall=a.end?1:s<0?first?ramp((u-.48)/.52):1:!first?ramp((r-.5)/.5):0;
    pan(g,s,tilt,s*swing,fall,s>0,small);
    if(k&&(a.end||s<0))flare(g,s*32,17,k*1.16,hot);
  }
  g.restore();
  jewel(g,0,0,.46*sin(u*pi),1.14,true);
  if(a.end&&k)flare(g,0,0,1.53*k,warm);
  g.restore();
}
// 바닥은 먼저 열리고 충격파는 맞은 뒤에만 바깥으로 퍼진다.
function wave(g,a,u,d,k,small){
  var last=!!a.end,fade=last?1-ramp(d/.69):1;
  if(!fade)return;
  place(g,a.x,a.y+5,0,.63+.37*out(u));g.scale(1,.51);g.globalAlpha*=fade;
  var radius=a.big?46:36;
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,s*1.42+u*1.4,1);
    var c=s<0?warm:lilac;
    g.beginPath();g.arc(0,0,radius,-1.22,1.22);g.strokeStyle=c;g.lineWidth=1.5;g.stroke();
    if(!small)for(var i=-2;i<=2;i++){
      place(g,0,0,i*.55,1);
      poly(g,c,[radius-5,-2,radius+7+5*k,0,radius-5,2,radius-2,0]);g.restore();
    }
    g.restore();
  }
  if(a.taps.length&&d<.51){
    var r=7+(a.big?66:56)*out(d/.51);
    g.globalAlpha*=1-ramp(d/.51);
    g.beginPath();g.arc(0,0,r,0,2*pi);
    g.strokeStyle=last&&a.big?plum:copper;g.lineWidth=6;g.stroke();
    g.strokeStyle=last&&a.big?pink:warm;g.lineWidth=2;g.stroke();
  }
  g.restore();
}
function strike(g,a,b,x,y,k,small){
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i],side=h.x<a.x?-1:1;
    if(!small)stroke(g,x,y,h.x,h.y,side*15,3.8*k,plum,warm);
    flare(g,h.x,h.y,k*(a.end?1:.72),a.end?warm:cyan);
  }
}
function dust(g,a,d,small){
  if(d>.96)return;
  for(var i=0;i<a.loss.length;i++){
    var h=a.loss[i],n=small?2:3+Math.min(3,Math.ceil(h.n/18));
    for(var j=0;j<n;j++){
      var q=sat((d-.04*j)/.65);if(!q||q===1)continue;
      var dx=h.x+(j%2?5:-5)+a.s*(10+.4*h.n+11*cos(i+j))*q,dy=h.y-4*j-q*(22+9*sin(i+j));
      dot(g,dx,dy,2,2,q>.6?dusk:j%2?gold:pink);
    }
  }
}
X.kind('snapscale',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w||!v.onScreen(a.x/16-.5,(a.y-6)/16))return;
  var still=v.calmN,small=M.compactCast(v),t=v.gclk-a.at,n=a.taps.length,b=a.taps[n-1];
  var u=still?.59:sat(t/a.times[0]),d=still?.19:b?v.gclk-b.at:0,k=!b||still?0:1-ramp(d/.275);
  if(!p.L){wave(g,a,u,d,k,small);return;}
  // 화면 가장자리와 숫자 줄을 피해 저울을 올린다. 바닥과 타격은 실제 칸에 고정한다.
  var left=a.x-v.cam.x,right=v.W/v.k-left,edge=a.big?47:44;
  var side=a.side;
  var x=a.x+Math.max(edge-left,Math.min(right-edge,side*(a.big?76:70)));
  var y=Math.max(v.cam.y+(a.big?31:29),a.y-(side?32:43))+(still?0:7*(1-out(u))+3*k);
  var z=(.46+.54*out(u*1.68))*(a.end?1-ramp((d-.21)/.51):1)*(a.big?.95:.98);
  if(z>0){
    if(!small){
      var sx=w.x*16+8+6*a.s,sy=w.y*16+2+(w.skp?w.skp.oy||0:0);
      var pull=!n?u:a.end?1-ramp(d/.25):ramp(d/(a.times[1]-a.times[0]));
      var tx=sx+a.s*(7+3*k),ty=sy-3-3*pull;
      // 손끝에서 당겨 오던 줄이 한 번 튕긴 뒤 느슨해졌다가 두 번째 추와 함께 다시 팽팽해진다.
      stroke(g,tx,ty,x,y+18*z,side*(23-13*pull),(3+pull)*z,plum,warm);
      place(g,sx,sy,-.28*a.s,z);g.scale(a.s,1);
      poly(g,ink,[-2,-3,4,-5,10,-3,10,3,5,5,-2,4]);
      poly(g,copper,[-1,-2,4,-4,9,-2,9,2,5,4,-1,3]);
      dot(g,0,-2,3,5,gold);
      for(var j=-1;j<=1;j+=2){
        place(g,5,j*2,j*(.65-.9*pull+.75*k),1);g.scale(1,j);
        poly(g,ink,[-2,-1,4,-1,7,-3,8,1,4,3,-1,3]);
        poly(g,gold,[-1,0,4,0,6,-1,6,1,4,2,0,2]);
        dot(g,0,0,3,1,warm);g.restore();
      }
      g.restore();
    }
    place(g,x,y,0,z);
    if(a.big)scales(g,a,u,d,k,small);else snap(g,a,u,d,k);
    g.restore();
  }
  if(!b||still)return;
  if(k)strike(g,a,b,x+(a.big?(a.end?31:-31)*a.s*z:0),y+(a.big?(a.end?5:12):-12)*z,k,small);
  if(a.end)dust(g,a,d,small);
}});
// 균형이 맞으면 무게를 달던 눈금도 한 줄로 모였다가 떨어진다.
M.solo.tanosu={floor:1,delay:.13,span:.85,
  scene:function(g,p){
    var a=p.snapscale;if(!a||!a.source||a.cut||a.source.gone||a.source.u.dead||a.source.u.veil)return;
    for(var s=-1;s<=1;s+=2){
      var x=a.x+s*(12+6*p.h),y=a.y-8+3*sin(p.h*pi);
      stroke(g,a.x,a.y+4,x,y,-s*12,4,gold,warm);
      jewel(g,x,y,s*(.46+p.h*pi),.57+p.pulse*.22,s>0);
    }
  },
  draw:function(g,p,t,v){
    var a=p.snapscale;if(!a||!a.end||!M.visibleCaster(v,a)||M.compactCast(v))return;
    var q=out(t),k=1-ramp(t),r=(1-q)*32;
    for(var i=-3;i<=3;i++){
      var x=a.x+i*(9+6*t),y=a.y+9-r*cos(i*2)-12*sin(pi*t)+t*t*16;
      place(g,x,y,i*3*t,.85*k);
      poly(g,ink,[-6,-3,5,-3,7,0,2,4,-6,2]);
      poly(g,i%2?gold:lilac,[-5,-2,4,-2,5,0,1,3,-5,1]);
      dot(g,-4,-2,6,1,hot);g.restore();
    }
  }
};
})(DS);
