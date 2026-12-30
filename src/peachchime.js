// 손가락을 감아 쥐고 새끼손가락만 편다. 각성 때는 복숭아 가지가 휘고 옥 풍경이 내려온다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var sat=D.stellar.brush.sat,ramp=P.ramp,out=P.out,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#1b112c',fur='#29213d',slate='#564669',wine='#982051',rose='#f8497f',pink='#ff96ac',
    peach='#ffdfc5',bronze='#8d380f',copper='#f16b18',gold='#ffc120',lemon='#fff991',cream='#fffef2',
    pine='#083744',jade='#00a784',mint='#6affcd';
function target(v,a){
  var w=v.vu[a.target];
  if(w&&!w.gone&&!w.u.veil&&w.u.side!==a.source.u.side)return w;
}
function read(c,ev,i){
  var v=c.V,a=c.peachchime,e=ev[i],b=M.readVolley(c,ev,i,null,null,'magic');
  if(!b)return;
  if(e.ids&&e.ids.length)a.target=e.ids[0];
  var w=target(v,a);if(!w)return;
  b.x=w.x*16+8;b.y=w.y*16+6;
  // 빈 게이지와 보스에게서 빠져나오는 옥의 양이 다르다. 이어지는 평타나 두 번째 기술은 세지 않는다.
  if(a.big&&e.ids&&e.ids.indexOf(a.target)>=0)while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.t==='gauge'&&h.by===a.id&&h.id===a.target&&h.v<0)a.drain=-h.v;
  }
  if(!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  c.boom('holy').shake(a.big?.43:.28).stop(a.big?.08:.06);
  if(v.calmN)return;
  if(v.skLast[a.id]===c){
    M.windup(c,'sink',.2,a.big?4:2);
    var angle=Math.atan2(w.y-c.v.y,w.x-c.v.x);
    c.lunge(cos(angle),sin(angle));
  }
  c.light(w.x,w.y,a.big?53:36,lemon,.8,.36);
  if(M.compactCast(v))return;
  c.flash(cream,a.big?.093:.055).burst(w.x,w.y-.3,[gold,peach,cream],a.big?12:8,{spd:103,up:32,life:.45,size:2});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('po',big),{guest:'po',tier:big?5:4,own:1,cancel:M.cancelCast,
    motion:big?'복숭아꽃 아래서 옥 풍경 울리기':'새끼손가락을 펴 금빛 물결 일으키기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.12).castPose(gold).sfx('swoosh');
      var a=M.bindVolley(c,'peachchime',big,read);
      a.target=M.castTarget(c);a.drain=0;a.s=c.dx?c.dx<0?-1:1:c.u.face<0?-1:1;
      // 들판의 속공은 머리 위 이름표 아래로 손목을 기울여 손끝이 가리지 않게 한다.
      a.tilt=!big&&!c.V.skillPreview&&c.V.H/c.V.k>175;
      if(!c.on&&!c.vis(c.cx,c.cy))return;
      M.windup(c,'back',a.times[0],big?3:2);
      if(!c.calm)c.fx('peachchime',{a:a,L:0,dur:c.e.dur+1.18});
      c.fx('peachchime',{a:a,dur:c.e.dur+1.16});
    }});
});
function spark(g,x,y,r){
  place(g,x,y,0,r);
  poly(g,copper,[-11,0,-3,-2,0,-13,3,-2,11,0,3,2,0,13,-3,2]);
  poly(g,lemon,[-10,0,-2,-2,0,-12,2,-2,10,0,2,2,0,12,-2,2]);
  poly(g,cream,[-5,0,0,-6,5,0,0,6]);g.restore();
}
function pad(g,x,y,angle,z){
  place(g,x,y,angle,z);
  poly(g,ink,[-5,-2,-3,-6,2,-6,5,-3,5,3,2,6,-3,5,-5,2]);
  poly(g,slate,[-4,-2,-2,-5,2,-5,4,-3,4,1,-4,2]);
  poly(g,fur,[-4,0,-2,-3,3,-3,4,2,2,5,-3,4]);
  poly(g,rose,[-3,-1,-1,-3,2,-3,3,-1,3,2,1,4,-2,3]);
  poly(g,pink,[-3,-1,-1,-3,2,-3,2,0,-2,2]);
  poly(g,cream,[-2,-2,1,-2,-1,0]);g.restore();
}
// 손목의 금테와 가운데 살은 가만히 둔다. 감긴 마디 셋은 안으로 당기고 마지막 마디만 밖으로 세운다.
function paw(g,big,grip,lift,small){
  place(g,-6,11,.33,1);
  poly(g,ink,[-11,-3,10,-3,10,6,6,9,-9,9,-12,4]);
  poly(g,copper,[-10,-2,8,-2,8,6,5,7,-8,7,-10,4]);
  poly(g,gold,[-10,-2,8,-2,7,4,-9,5]);poly(g,cream,[-9,0,-5,1,-7,6,-9,4]);
  if(big)poly(g,pine,[-1,0,6,-1,5,6,1,7,-3,4]);g.restore();
  poly(g,lemon,[-16,-6,-13,-15,-9,-15,-7,-19,-2,-20,2,-18,7,-18,11,-13,16,-7,15,3,10,11,5,10,1,14,-10,12,-17,4,-15,2,-18,2]);
  poly(g,ink,[-15,-6,-12,-14,-7,-14,-5,-18,2,-16,7,-16,11,-11,15,-7,14,2,9,10,5,9,0,13,-9,11,-15,5,-13,0,-16,0]);
  poly(g,slate,[-14,-3,-8,-11,7,-12,13,-5,12,2,6,8,4,7,-2,11,-9,9,-13,5]);
  poly(g,fur,[-13,-1,-10,-8,9,-9,12,1,6,6,6,4,-1,9,-10,8,-8,6,-12,4]);
  poly(g,wine,[-9,1,-5,-4,1,-5,6,-1,7,5,4,8,-2,6,-6,8,-9,6]);
  poly(g,rose,[-9,1,-5,-4,1,-5,6,0,5,5,-1,4,-6,6,-9,5]);
  poly(g,pink,[-8,1,-4,-3,0,-3,3,0,-2,1,-7,4]);
  if(!small)poly(g,peach,[-6,0,-4,-2,-1,-2,-3,0]);
  // 은빛 손가락을 엄지와 나머지 마디 사이에 건다.
  place(g,0,-6-4*(1-grip),-.31+.56*grip,1);
  poly(g,ink,[-8,-3,20,-4,25,-1,26,5,22,8,17,5,-8,4,-11,1]);
  poly(g,slate,[-8,-2,20,-2,24,0,24,5,22,6,17,3,-8,3,-9,1]);
  poly(g,cream,[-8,-2,20,-2,24,0,22,3,17,2,-8,2]);
  poly(g,gold,[16,-3,19,-3,20,4,17,4]);g.restore();
  pad(g,-12+3*grip,-3*grip-1,.75,1);
  for(var i=0;i<3;i++)pad(g,-10+i*7,-14+Math.abs(i-1)*2+grip*3,(i-1)*.26,.91);
  place(g,10,-3,.98*(1-lift)+.14,1);
  poly(g,gold,[-6,-1,-6,-6-10*lift,-2,-11-10*lift,4,-9-10*lift,6,-6-10*lift,5,1]);
  poly(g,ink,[-5,1,-5,-6-10*lift,4,-7-10*lift,4,2]);
  poly(g,slate,[-4,0,-4,-6-10*lift,-2,-6-10*lift,-3,0]);
  pad(g,0,-4-10*lift,0,.93);
  if(lift>.5)spark(g,0,-10-10*lift,(lift-.5)*1.28);
  g.restore();
}
function flower(g,x,y,q,z){
  place(g,x,y,q,z);
  for(var i=0;i<5;i++){
    g.rotate(pi*.4);
    poly(g,wine,[0,0,-4,-5,-3,-8,0,-7,3,-8,4,-5]);
    poly(g,rose,[0,0,-3,-5,-3,-7,0,-6,3,-7,3,-5]);
    poly(g,peach,[-2,-3,-3,-7,0,-6,3,-7,1,-4]);
  }
  poly(g,gold,[-3,0,0,-3,3,0,0,3]);g.restore();
}
function bell(g,q,d,small){
  var drop=ramp((q-.64)/.36),ring=sin(d*23)*(1-ramp(d/.57));
  place(g,24,-43+drop*5,.48*sin(q*pi*2)+.83*ring,.42+.58*out(q*2));
  // 풍경의 추는 종보다 늦게 방향을 바꾼다.
  place(g,0,10,-.36*cos(q*pi*2)-ring*1.34,1);
  poly(g,bronze,[-1,-2,1,-2,1,10,-1,10]);
  poly(g,ink,[0,6,4,10,0,16,-4,10]);poly(g,mint,[0,8,2,10,0,13,-2,10]);g.restore();
  poly(g,ink,[-3,-2,3,-2,4,1,8,4,9,11,12,14,12,17,-12,17,-12,14,-9,10,-8,4,-4,1]);
  poly(g,copper,[-2,-1,2,-1,3,2,7,5,8,12,11,15,-11,15,-7,11,-6,5,-3,2]);
  poly(g,gold,[-2,-1,1,-1,2,3,5,5,6,10,-7,11,-6,5,-2,2]);
  poly(g,lemon,[-6,5,1,2,4,5,-6,8]);
  poly(g,pine,[-7,6,7,6,8,12,-8,12]);
  poly(g,jade,[-6,7,5,7,6,11,-7,11]);
  poly(g,cream,[-5,5,-2,4,-3,11,-6,11]);
  poly(g,lemon,[-8,13,7,13,10,15,-10,15]);
  if(!small)poly(g,mint,[0,9,3,6,6,9,3,12]);
  g.restore();
}
function bough(g,q,d,small){
  var grow=out(q/.55),bent=ramp((q-.64)/.36);
  place(g,24,-43+bent*5,-.17*bent+.11*sin(d*19),1);
  g.scale(.44+.56*grow,1);
  poly(g,ink,[-12,-1,7,-4,23,-1,32,-5,50,0,56,9,43,2,30,0,23,3,6,-1]);
  poly(g,copper,[-5,-1,8,-3,23,0,32,-4,49,1,33,-1,23,2,7,-2]);
  if(!small){
    poly(g,ink,[33,-1,41,-9,48,-9,43,-7,37,0]);
    poly(g,jade,[26,1,37,3,42,9,34,8]);
    flower(g,42,-7,1,.8*grow);flower(g,31,-1,q,.72*grow);
  }
  flower(g,20,1,q,.98*grow);flower(g,8,-3,q*2,.74*grow);
  g.restore();
  bell(g,q,d,small);
}
function grasp(g,a,x,y,k,d,small,still){
  var big=a.big,hold=still?1:ramp(k/(big?.52:.55));
  var lift=still?1:ramp((k-(big?.69:.25))/(big?.3:.69));
  var back=ramp((d-.11)/.27),z=still?.52:(big?.97:.87)*(.77+.23*hold);
  if(back===1)return;
  place(g,x,y,0,1);g.scale(a.s,1);
  g.globalAlpha*=1-back;
  if(big&&!still)bough(g,k,d,small);
  // 1칸 옆에서도 시전자의 얼굴과 적의 발을 비운다. 아래를 향할 때는 팔을 옆으로 빼고 뻗는다.
  var start=(a.source.x*16+8-x)*a.s,sy=a.source.y*16+6-y;
  var down=sy<-8&&Math.abs(start)<16,tilt=a.tilt&&!down;
  var dx=(down?-26:tilt?-2:-9)-4*(1-hold)-8*back,dy=(tilt?-18:-27)+4*(1-hold)-4*back;
  if(!still){
    stroke(g,start+4,sy-2,dx-3,dy+10,-11,5,bronze,gold);
    if(!small)stroke(g,start+5,sy-2,dx-5,dy+12,-7,3,copper,lemon);
  }
  place(g,dx,dy,(tilt?.49:0)-.33*(1-hold)-.41*back,z);
  paw(g,big,hold,lift,small);g.restore();g.restore();
}
// 둥근 물결의 두께는 바깥으로 갈수록 얇아진다. 앞뒤 가장자리에도 심이 남게 한다.
function rim(g,r,w,c,n){
  g.fillStyle=c;g.beginPath();
  for(var j=1;j>=-1;j-=2){
    for(var i=0;i<n;i++){
      var a=j*i*pi*2/n,x=cos(a)*(r+j*w),y=sin(a)*(r*.42+j*w*.73);
      if(i)g.lineTo(x,y);else g.moveTo(x,y);
    }
    g.closePath();
  }
  g.fill();
}
function wave(g,big,b,d,small){
  var n=small?20:36,span=big?1.12:.87;
  for(var i=0;i<3;i++){
    var q=(d/span-i*.12)/.76;
    if(q<0||q>=1)continue;
    var r=9+((big?120:90)-9)*out(q),w=(i?.71:1)*(4.3-3.2*q);
    place(g,b.x,b.y+8,0,1);g.globalAlpha*=1-ramp((q-.35)/.65);
    rim(g,r,w+1.4,bronze,n);
    rim(g,r,w,gold,n);
    rim(g,r,w*.46,cream,n);
    if(!small)for(var j=0;j<6;j++){
      var a=j*pi/3+i*1.87;
      spark(g,r*cos(a),.42*r*sin(a),.36+.28*sin(pi*q));
    }
    g.restore();
  }
}
function petal(g,x,y,q,z){
  place(g,x,y,q,z);g.scale(1,.48+.52*Math.abs(cos(q)));
  poly(g,wine,[-7,0,-1,-5,6,-4,5,-1,7,1,3,5,-2,4]);
  poly(g,rose,[-6,0,-1,-4,5,-3,3,-1,6,2,2,4,-3,2]);
  poly(g,peach,[-4,-1,-1,-4,5,-3,3,-1,-1,1]);g.restore();
}
function spray(g,big,b,d,small){
  var n=small?5:big?14:9;
  for(var i=0;i<n;i++){
    var u=sat(d/((big?.81:.59)+i%4*.087));if(!u||u>=1)continue;
    var k=out(u),a=i*2.4+.42,r=(big?91:72)*(.49+(i*3%7)*.084);
    var x=b.x+r*cos(a)*k+5*sin(8*u+i),y=b.y+3+r*sin(a)*.41*k+15*u*u-4*u*(1-u)*(16+9*(i%3));
    petal(g,x,y,a+u*(i%2?5:-6),(.67+.12*(i%3))*(1-u*u));
  }
}
// 실제로 적이 밀려난 만큼만 물이 갈라진다. 벽 너머나 움직이지 않은 적의 발밑에는 그리지 않는다.
function wake(g,w,b,d,small){
  var h=b.push[0],z=1-ramp((d-.3)/.53);if(!h||!z)return;
  var len=Math.hypot(h.dx,h.dy);
  var dist=sat(((w.x*16+8-h.x)*h.dx+(w.y*16+14-h.y)*h.dy)/(len*len))*len;
  if(!dist)return;
  place(g,h.x,h.y,Math.atan2(h.dy,h.dx),1);
  g.globalAlpha*=z;
  for(var s=-1;s<=1;s+=2){
    stroke(g,0,2*s,dist,4*s,10*s,8,copper,lemon);
    if(!small)stroke(g,2,3*s,dist,7*s,16*s,4,gold,cream);
  }
  g.restore();
}
function contact(g,b,d,big){
  var z=1-ramp((d-.055)/.21);if(!z)return;
  place(g,b.x,b.y,0,z*(big?1.19:.95));
  if(b.blocks.length){
    for(var i=-1;i<=1;i+=2)stroke(g,i*15,-13,i*15,13,-i*10,8,pine,mint);
  }
  if(b.hits.length){
    poly(g,bronze,[-4,-6,-2,-22,3,-7,17,-15,8,-2,22,5,5,6,1,18,-3,6,-19,10,-9,0,-16,-10]);
    poly(g,gold,[-3,-5,-2,-18,3,-5,13,-11,6,-2,17,4,4,5,1,15,-2,5,-15,8,-6,0,-13,-8]);
    spark(g,0,0,1.33);
  }
  g.restore();
}
// 깎인 게이지 열마다 추 하나가 바닥으로 떨어지고 마지막 작은 조각은 남은 양으로 크기를 정한다.
function pendants(g,a,b,d,small){
  for(var i=0;i<4&&i*10<a.drain;i++){
    var q=sat((d-i*.046)/.66);if(!q||q>=1)continue;
    var f=out(q/.45),x=b.x+a.s*f*(8+8*i),y=b.y-12+q*q*44;
    if(!small)stroke(g,x,y-12*f,x,y,0,5*(1-q),jade,mint);
    place(g,x,y,0,(.53+.47*sat(a.drain/10-i))*f*(1-ramp((q-.64)/.36)));
    poly(g,ink,[-5,-7,0,-4,5,-7,5,2,0,9,-5,2]);
    poly(g,jade,[-4,-5,0,-2,4,-5,4,2,0,7,-4,2]);
    poly(g,mint,[-4,-4,0,-1,4,-4,4,-1,0,4,-4,-1]);
    poly(g,cream,[-4,-4,0,-1,0,2,-4,-1]);g.restore();
  }
}
X.kind('peachchime',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=target(v,a),b=a.end;
  if(!w||!M.visibleCaster(v,a)||p.t>=p.dur||b&&b.x==null)return;
  var small=M.compactCast(v),d=b?v.gclk-b.at:0,k=b?1:sat((v.gclk-a.at)/a.times[0]);
  var x=b?b.x:w.x*16+8,y=b?b.y:w.y*16+6;
  if(v.calmN){
    if(p.L&&d<.16)grasp(g,a,x,y,1,0,true,true);
    return;
  }
  if(!p.L){
    if(!b)return;
    if(b.hits.length)wave(g,a.big,b,d,small);
    wake(g,w,b,d,small);return;
  }
  grasp(g,a,x,y,k,d,small,false);
  if(!b)return;
  contact(g,b,d,a.big);
  if(b.hits.length)spray(g,a.big,b,d,small);
  if(a.drain)pendants(g,a,b,d,small);
}});
// 소매 끝에 말린 비단이 풀린다. 바닥의 꽃은 마지막 물결에 닿은 것부터 바람에 날린다.
M.solo.po={floor:1,delay:.08,span:1.03,
  scene:function(g,p){
    var a=p.peachchime,w=a&&a.source;
    if(!w||a.cut||a.end||w.gone||w.u.dead||w.u.veil)return;
    place(g,p.x,p.y,0,1);g.scale(a.s,1);
    stroke(g,-17,6*sin(p.h*8),7,-6,15,5,bronze,gold);
    stroke(g,-25,6*cos(p.h*7),6,-5,11,3,rose,peach);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.peachchime,b=a&&a.end;
    if(!b||!b.hits.length||!M.visibleCaster(v,a)||!target(v,a)||M.compactCast(v))return;
    for(var i=0;i<7;i++){
      var q=sat((t-i*.034)/.79);if(!q||q>=1)continue;
      var angle=i*2.4+.51,r=31+8*i,fly=ramp((q-.44)/.56);
      var x=b.x+cos(angle)*(r+22*fly),y=b.y+8+sin(angle)*r*.43-19*fly;
      flower(g,x,y,angle+fly*4,(.76+.24*(i%2))*out(q*5)*(1-fly));
    }
  }
};
})(DS);
