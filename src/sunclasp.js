// 금빛 장갑 뒤에 해가 뜬다. 각성 때는 다섯 번 부딪친 빛이 검은 해를 돌아 한꺼번에 떨어진다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var ramp=P.ramp,out=P.out,glow=D.stellar.brush.glow,sat=D.stellar.brush.sat,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#190e2c',night='#341750',plum='#72246b',red='#c13b1d',coral='#f74727',copper='#9c3915',
    fire='#ff841d',gold='#ffcf32',hot='#fff587',white='#ffffed',sky='#48bcff',ice='#b9ffff';
function read(c,ev,i){
  var a=c.solar,v=c.V,e=ev[i],b=M.readVolley(c,ev,i,null,null,'magic',M.drainOne);if(!b)return;
  var id=e.ids&&e.ids[0],z=v.vu[id],h=b.hits[0];
  if(z&&!z.gone&&!z.u.veil&&z.u.side!==c.u.side){
    a.target=b.id=id;b.x=z.x*16+8;b.y=z.y*16+6;
  }
  if(!M.visibleCaster(v,a))return;
  if(!h){if(b.blocks.length&&b.main)c.sfx('guard');return;}
  var x=h.x/16-.5,y=h.y/16-.375;
  if(!e.last){
    c.sfx(b.main?'punch':'runeTick').shake(b.main?.2:.08);
    if(b.main&&v.skLast[a.id]===c)M.windup(c,'rise',a.times[a.pieces]-a.times[a.pieces-1],6);
    return;
  }
  c.boom('thunderBig').shake(a.big?.51:.35).stop(a.big?.083:.07);
  if(v.calmN)return;
  if(v.skLast[a.id]===c)M.windup(c,'sink',.23,4);
  c.light(x,y,a.big?61:49,hot,.81,.47);
  c.fx('shock',{x:x,y:y+.25,r0:7,r:a.big?58:43,w:4,c:gold,dust:red,dur:.46});
  if(M.compactCast(v))return;
  c.flash(hot,a.big?.092:.064);
  if(a.big)c.wash(plum,.1,.6);
  c.burst(x,y,[white,gold,fire],a.big?22:15,{spd:103,up:57,grav:157,life:.56,size:2});
}
function cast(c){
  D.WI_FXH.con(c);
  c.dim(c.e.dur+.66).castPose(gold).sfx('holy');
  var a=M.bindVolley(c,'solar',!!c.S.wa,read);
  a.target=M.castTarget(c);a.tx=c.cx*16+8;a.ty=c.cy*16+6;
  a.bright=c.u._wiS===c.e.sk&&c.u._wiK>1;
  if(!c.on&&!a.tiles.some(function(z){return c.vis(z[0],z[1]);}))return;
  M.windup(c,'back',a.times[a.pieces-1],a.big?4:6);
  if(!c.calm)c.fx('wi_doom_sentry',{L:0,a:a,dur:c.e.dur+.94});
  c.fx('wi_doom_sentry',{L:1,a:a,dur:c.e.dur+.87});
}
D.WI_DOOM_FX.kinds.sentry='wi_doom_sentry';
D.WI_VFX.doom_sentry={cast:cast,cancel:M.cancelCast};
[false,true].forEach(function(big){
  X.reg(D.wiUlt('sentry',big),{guest:'sentry',own:1,tier:big?5:4,cast:cast,cancel:M.cancelCast,
    motion:big?'다섯 번 치고 검은 해 내리찍기':'해를 등지고 금빛 장갑 내지르기'});
});
function rect(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
// 홈 넷이 손등의 판에 하나씩 끼워지고 닿는 순간에는 손목 쪽의 두 고리가 벌어진다.
function glove(g,big,lock,k,small){
  var base=big?plum:copper,high=big?ice:hot;
  poly(g,ink,[-30,-7,-23,-7,-18,-12,-6,-11,-2,-7,-4,10,-12,13,-23,8,-30,8]);
  poly(g,base,[-29,-5,-23,-5,-18,-10,-6,-9,-4,8,-13,11,-23,6,-29,6]);
  poly(g,gold,[-27,-5,-22,-5,-17,-10,-7,-9,-10,1,-21,5,-28,1]);
  poly(g,high,[-21,-5,-17,-10,-7,-9,-11,-6]);
  for(var i=0;i<2;i++){
    place(g,-26-i*(5+k*4)-7*(1-lock),0,.07,.95-i*.15);
    poly(g,ink,[-4,-8,0,-12,4,-8,4,8,0,12,-4,8]);
    poly(g,i?fire:gold,[-2,-7,0,-10,2,-8,2,8,0,10,-2,7]);
    rect(g,white,-1,-7,2,5);rect(g,red,-2,4,4,2);
    g.restore();
  }
  for(i=0;i<4;i++){
    var u=1-ramp(lock*1.65-i*.2);
    place(g,-(i===0?2:i>1?i-1:0)-6*u,-9+i*6+u*(i-1.5)*5,0,1);
    poly(g,ink,[-11,-4,-2,-4,0,-2,0,2,-3,4,-12,4,-14,0]);
    rect(g,base,-11,-3,9,6);rect(g,fire,-11,-3,9,5);
    rect(g,gold,-9,-3,8,4);rect(g,white,-8,-3,6,1.5);
    if(!small)rect(g,high,-3,-1,2,2);g.restore();
  }
  poly(g,ink,[-23,3,-18,0,-16,-4,-9,-5,-6,-1,-8,4,-13,5,-18,10,-22,8]);
  poly(g,fire,[-21,4,-15,-3,-10,-3,-8,-1,-10,2,-14,3,-18,8,-21,7]);
  poly(g,hot,[-21,4,-15,-3,-10,-3,-8,-1,-15,0]);
  if(big){
    rect(g,ink,-20,-6,5,5);rect(g,sky,-19,-5,3,3);rect(g,white,-19,-5,2,1);
  }
}
function flare(g,x,y,angle,z,c){
  place(g,x,y,angle,z);
  poly(g,c,[-11,0,-2,-2,0,-16,2,-2,11,0,2,2,0,16,-2,2]);
  poly(g,white,[-8,0,-1,-1,0,-10,1,-1,8,0,1,1,0,10,-1,1]);g.restore();
}
// 해의 불꽃은 휘면서 겹쳐진다. 더 센 때에만 가장자리가 하얗게 달아오른다.
function rays(g,a,t,k,small){
  var n=small?8:12;
  for(var j=0;j<n;j++){
    place(g,0,0,j*2*pi/n+t,1);
    g.scale(1+.13*sin(15*t+j*5)+k*.18,1);
    poly(g,a.big?plum:red,[12,-7,22,-4,30,6,22,4,24,10,13,4]);
    poly(g,a.big?coral:fire,[13,-5,22,-3,28,5,20,1,23,8,13,3]);
    poly(g,a.bright?white:gold,[16,-4,20,-3,25,2,18,0,20,4,14,3]);g.restore();
  }
}
function core(g,a,t,small){
  if(!small)glow(g,0,0,36,a.big?coral:gold,.67);
  oval(g,0,0,18,18,gold);oval(g,0,0,16,16,white);
  oval(g,0,0,14,14,a.big?night:hot);
  if(a.big){
    oval(g,1,1,13,13,ink);
    stroke(g,-9,-9,10,7,9,5,night,plum);
    stroke(g,-12,1,11,-4,19,2.3,coral,gold);
  }else{
    oval(g,-3,-3,10,10,white);
    stroke(g,-11,5,13,1,14,5,gold,hot);
  }
  if(!small)for(var j=0;j<7;j++){
    var b=j*2.4-t*2;
    rect(g,j%2?white:gold,Math.round(cos(b)*20),Math.round(sin(b)*20),2,2);
  }
}
// 처음 다섯 번 맞은 빛이 하나씩 밖으로 빠져나와 돌다가 여섯째에 안으로 접힌다.
function seeds(g,a,x,y,t,collapse,small){
  var n=Math.min(a.taps.length,a.pieces);
  for(var i=0;i<n;i++){
    var h=a.taps[i].hits[0];if(!h)continue;
    var d=out((t-a.times[i])/.24)*(1-collapse),r=pi*2*i/a.pieces+t*3.3;
    var dx=cos(r)*d*61,dy=sin(r)*d*31-8*d;
    place(g,x+dx,y+dy,r,.6+.49*d);
    if(!small)stroke(g,-16,-16,0,0,-9,4,coral,gold);
    for(var j=0;j<4;j++){g.rotate(pi*.5);poly(g,red,[0,-4,9,0,0,4]);}
    oval(g,0,0,5,5,gold);rect(g,white,-3,-3,5,5);g.restore();
  }
}
// 손을 뒤로 당겼다 비스듬히 내지른다. 다섯째가 맞고 나면 장갑을 위로 걷어 올린 뒤 수직으로 찍는다.
function swing(g,a,x,y,t,n,k,age,small,still,l){
  var big=a.big,first=a.times[a.pieces-1],drop=ramp((l-.51)/.49),d=out(l*2)*(1-drop);
  var f=big?ramp(t/a.times[0]):ramp((t/first-.54)/.46),dx=x-a.x,dy=y-a.y;
  var load=ramp(t/first),lock=big?.85+.15*load:ramp(load*1.73);
  var back=a.end?out(age/.38):0,hold=a.end?1-ramp((age-.12)/.29):1;
  if(!hold)return;
  var jab=big&&n&&n<a.pieces?sin(pi*sat(age/(a.times[n]-a.times[n-1]))):0;
  var sx=a.x+(big?15:30-7*load)*a.s,sy=a.y-(big?12:19)-7*load;
  var ox=sx+(x-sx)*f-(jab*10+d*12+back*(big?2:9))*a.s;
  var oy=sy+(y-sy)*f-19*d-3*jab-back*(big?14:3);
  var b=Math.atan2(dy+5,dx*a.s);
  var angle=b+(1-f)*(.22-.51*load)+(1.03+.4*drop-b)*out(l*1.7)-.23*back;
  var size=big?.68+.43*out(l*1.6)+.15*drop:.68+.30*load;
  place(g,ox,oy,0,hold);g.scale(a.s,1);g.rotate(angle);
  if(!still){
    for(var s=-1;s<=1;s+=2){
      var u=sin(29*t+4*s),r=s*(11+3*u);
      stroke(g,-40-13*load+12*d,r*(1.38-.46*d),-5,s*6,-r*.85,8,big?plum:red,fire);
      stroke(g,-44+6*d,r,-7,s*7,-r*.51,4,gold,white);
      if(!small)rect(g,white,-39+6*u,s*16,7,1.5);
    }
  }
  g.scale(size*(1-.18*k),size*(1+.1*k));glove(g,big,lock,k,small);g.restore();
}
// 앞서 걸어가던 적이나 잇달아 밀린 적도 이번 밀기의 마지막 칸까지만 길을 밝힌다.
function distance(p,w){
  var d=Math.hypot(p.dx,p.dy);
  if(!w||!w.skid)return d;
  var x=w.x*16+8-p.x,y=w.y*16+14-p.y;
  return d*sat((x*p.dx+y*p.dy)/(d*d));
}
function skid(g,p,w,age){
  if(!p||age>=.72)return;
  var d=distance(p,w);
  place(g,p.x,p.y,Math.atan2(p.dy,p.dx),1);
  g.globalAlpha*=1-ramp(age/.72);
  stroke(g,0,0,d,0,1,11,ink,fire);
  for(var j=-1;j<=1;j+=2){
    for(var i=0;i<d;i+=8){
      var l=Math.min(8,d-i);
      poly(g,gold,[i,0,i+l*.8,j*4,i+l,j*8,i+l*.4,j*5]);
    }
  }
  g.restore();
}
// 푸른 조각은 맞은 사람의 양옆으로 가라앉는다. 방패가 피해를 다 받아도 게이지가 빠질 수 있다.
function chips(g,b,w,age){
  if(!b.loss||age>=.65||!w||w.gone||w.u.veil||w.u.dead)return;
  var q=sat(age/.65);
  place(g,w.x*16+8,w.y*16+5,0,1);g.globalAlpha*=1-ramp(q);
  for(var i=0;i<Math.min(b.loss,40);i+=10){
    var s=i%20?1:-1;
    place(g,s*(10+i*.39+6*q),q*q*22+(i<20?8:2)-5*sin(pi*q),.35*s*q,sat((b.loss-i)/10)*.38+.62);
    poly(g,ink,[-5,-4,0,-1,5,-4,5,1,0,5,-5,1]);
    poly(g,sky,[-4,-2,0,0,4,-2,4,0,0,4,-4,0]);
    poly(g,ice,[-4,-2,0,0,4,-2,0,2]);g.restore();
  }
  g.restore();
}
// 밀려나는 몸과 장갑 사이에 빛이 길게 당겨지다 끊긴다. 짧게 밀리면 빛도 그 자리에서 멎는다.
function thread(g,p,w,age){
  if(!p||age>=.49)return;
  var d=distance(p,w),q=ramp((age-.13)/.36);
  place(g,p.x,p.y-7,Math.atan2(p.dy,p.dx),1);
  stroke(g,q*d,0,d,0,0,11*(1-q),fire,white);
  for(var s=-1;s<=1;s+=2)stroke(g,d*q,s*7,d,0,5*s,4*(1-q),gold,hot);
  flare(g,d,0,.23+q*.45,.71*(1-q),hot);
  g.restore();
}
function burst(g,a,k,age,small){
  var u=out(age/.45),z=1-ramp((age-.13)/.57),n=a.big?10:small?8:14;
  if(!z)return;
  place(g,0,0,0,a.big?1.24:.94);g.globalAlpha*=z;
  for(var i=0;i<n;i++){
    var angle=i*2*pi/n+.12+u*.37,d=(i%2?27:37)*(1+.65*u);
    place(g,0,0,angle,1);
    var x=u*d*.72,w=(i%2?3:6)*(.46+k);
    if(a.big){
      // 다섯 작은 해가 부딪친 자리에서 휜 빛살과 보랏빛 그림자가 엇갈려 퍼진다.
      poly(g,ink,[x,-w,x+13,-w*1.6,d,-2,d-10,6,x+5,w]);
      poly(g,i%2?plum:fire,[x,-w,x+11,-w*1.2,d,-2,d-11,2,x+3,w*.7]);
      poly(g,i%2?coral:gold,[x,-w*.7,x+9,-w*1.1,d,-2,x+6,w*.45]);
      poly(g,white,[x,-w*.36,d-1,-2,x+3,0]);
    }else{
      poly(g,red,[x,-w,x+11,-w*.7,d,3,x+5,w]);
      poly(g,i%2?fire:gold,[x,-w*.7,d,3,x+4,w*.73]);
      poly(g,white,[x,-w*.54,d-4,2,x+3,0]);
    }
    if(!small)rect(g,a.big?ice:hot,d+3+9*u,5*sin(i),3,2);
    g.restore();
  }
  if(a.big){
    var wheel=10+27*u;
    D.stellar.brush.ring(g,0,0,wheel,6*z,night,.93);
    D.stellar.brush.ring(g,0,0,wheel+2*z,2*z,gold,.96);
    D.stellar.brush.ring(g,0,0,wheel-2*z,1.4*z,hot,.9);
  }
  if(!small)glow(g,0,0,36+20*u,gold,.51);
  if(k){
    oval(g,0,0,15*k,15*k,hot);flare(g,0,0,.4,2.1*k,gold);
  }
  g.restore();
}
X.kind('wi_doom_sentry',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var n=a.taps.length,b=a.taps[n-1],end=a.end,still=v.calmN,small=M.compactCast(v);
  var age=b?v.gclk-b.at:0,u=v.vu[a.target];
  if(u&&(u.u.veil||!end&&(u.gone||u.u.dead)))return;
  if(end&&(age>.74||b.x==null))return;
  var x=end?b.x:u?u.x*16+8:a.tx,y=end?b.y:u?u.y*16+6:a.ty;
  if(still){
    if(!p.L)return;
    if(!end){
      place(g,a.x-19*a.s,a.y-26,0,.77);rays(g,a,0,0,true);core(g,a,0,true);g.restore();
      swing(g,a,x,y,.16,0,0,0,true,true,0);
    }else if(age<.36&&b.hits.length)flare(g,x,y,.28,1,gold);
    return;
  }
  var begin=n?a.times[n-1]:0,t=end?begin:begin+Math.min(n?age:v.gclk-a.at,a.times[n]-begin);
  var k=b&&b.hits.length?1-ramp(age/(end?.31:.14)):0,open=a.times[a.pieces-1];
  var load=a.big?ramp((t-open)/(a.times[a.pieces]-open)):0,close=ramp((load-.46)/.54);
  if(!p.L&&end)skid(g,b.push[0],u,age);
  if(!end||b.hits.length){
    var q=out(t/(open*.75)),r=end?1-ramp(age/.31):1;
    if(r){
      var dx=out(load*1.6),sx=a.x+(x-a.x)*dx-20*a.s*(1-dx),sy=a.y+(y-a.y)*dx-(13+15*q)*(1-close);
      place(g,sx,sy,0,(.37+.63*q)*(a.big?1.09:1)*r);
      if(p.L)core(g,a,t,small);else rays(g,a,t,k,small);
      g.restore();
    }
    if(!p.L)return;
    if(a.big&&!end)seeds(g,a,x,y,t,close,small);
    swing(g,a,x,y,t,n,k,age,small,false,load);
  }
  if(!p.L||!b)return;
  if(end&&b.hits.length){
    thread(g,b.push[0],u,age);
    place(g,x,y,0,1);burst(g,a,k,age,small);g.restore();
  }else if(k)flare(g,b.hits[0].x,b.hits[0].y,n*.74,k*1.18,hot);
  else if(b.blocks.length&&age<.19){
    var h=b.blocks[0];
    stroke(g,h.x-7,h.y-13,h.x-7,h.y+12,14*a.s,8*(1-age/.19),sky,white);
  }
  if(end)chips(g,b,u,age);
}});
// 검은 해가 깨진 뒤 테두리가 휘어져 멀리 날아간다. 여섯째가 닿기 전에 끊기면 열리지 않는다.
M.solo.sentry={floor:1,delay:.11,span:.83,
  scene:function(g,p){
    var a=p.solar,w=a&&a.source;
    if(!w||a.cut||w.u.dead||w.gone||w.u.veil||a.end)return;
    for(var s=-1;s<=1;s+=2){
      var r=10+5*p.pulse;
      stroke(g,p.x-17*a.s,p.y-3+s*r,p.x+11*a.s,p.y-5,12*s,2+3*p.h,fire,hot);
    }
  },
  draw:function(g,p,t,v){
    var a=p.solar,b=a&&a.end;
    if(!b||!b.hits.length||!M.visibleCaster(v,a)||M.compactCast(v)||v.vu[b.id]&&v.vu[b.id].u.veil)return;
    for(var i=0;i<8;i++){
      var r=i*pi/4+.3,d=21+out(t)*(i%2?39:54),h=sin(t*pi)*(i%2?21:9);
      place(g,b.x+cos(r)*d,b.y+sin(r)*d*.63-h+t*t*24,r+2.3*t,1-t*t);
      poly(g,ink,[-13,-1,-5,-5,7,-6,14,0,4,-1,-7,3]);
      poly(g,plum,[-12,0,-4,-3,8,-5,13,-1,5,-2,-6,2]);
      poly(g,gold,[-13,-1,-5,-5,7,-6,14,0,5,-4,-4,-3]);
      rect(g,white,-3,-5,6,1.5);g.restore();
    }
  }
};
})(DS);
