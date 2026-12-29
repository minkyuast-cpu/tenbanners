// 집게손의 마디가 공이처럼 맞물린다. 표적이 흔들려도 웅덩이는 처음 맞은 자리에 남는다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,poly=P.poly,place=P.place,stroke=P.stroke,oval=P.oval;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#1b101f',iron='#403547',edge='#947789',red='#e13b36',ox='#842037',fire='#ff9668',ivory='#ffefd4';
function read(c,ev,i){
  var a=c.press,v=c.V,b=M.readBlinkLoss(c,ev,i,cuff);
  if(!b.hit)return;
  c.boom('boom').shake(a.big?.44:.32).stop(a.big?.09:.06).sfx('quakeHit');
  if(!v.calmN){
    var w=v.vu[b.hit];
    c.light(w.x,w.y,44,red,.7,.35);
    if(!M.compactCast(v))c.burst(w.x,w.y+.2,[ox,iron,fire],a.big?12:8,{spd:70,up:60,grav:160,life:.6,size:3});
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('makima',big),{guest:'makima',own:1,tier:big?5:4,
    motion:big?'쌍사슬을 감아 내려찍고 되감기':'공이를 젖혀 쏘고 손목에 족쇄 채우기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.89).castPose(red).sfx('dark');
      var a=M.bindCast(c,'press',read,{big:big,source:c.v,s:c.u.face<0?-1:1,times:M.beatTimes(c.S),
        x:c.ux*16+8,y:c.uy*16+5,target:M.castTarget(c),taps:[],drain:0});
      if(!c.on&&!c.vis(c.cx,c.cy))return;
      M.windup(c,'back',a.times[0],3);
      c.fx('pressWell',{a:a,dur:a.times[0]+1.14});
      c.fx('pressReturn',{a:a,dur:a.times[0]+.95});
      c.fx('pressGlove',{a:a,dur:a.times[0]+.74});
    },cancel:M.cancelCast
  });
});
// 팔을 뻗을 때 추는 뒤로 당겨지고 피격 때 앞으로 넘어간다.
function cuff(g,a,w,v,front,name,pose,step){
  var still=v.calmN,h=M.wrist(a,name,still?'':pose),walk=still?0:step===1?.42:step===2?-.42:0;
  var swing=still?0:w.lunge?sin(pi*sat(w.lunge.t)):pose==='atk'?1:0,hit=still?0:pose==='hit'?1:w.hit?sin(pi*sat(w.hit.t)):0;
  place(g,h.x,h.y,h.angle,h.z);
  poly(g,ink,[-3,-3,3,-4,4,2,-2,4]);poly(g,red,[-2,-2,2,-3,3,1,-1,2]);
  g.fillStyle=ivory;g.fillRect(0,-2,2,1);
  place(g,0,1,walk+1.29*swing-.96*hit-h.angle,1);
  var len=(a.big?8:6)+swing*3;
  stroke(g,0,0,0,len,walk*2,2.6,ink,fire);
  poly(g,ink,[-3,len-2,2,len-3,4,len,1,len+3,-3,len+1]);
  poly(g,a.big?red:edge,[-2,len-1,1,len-2,2,len,0,len+1,-2,len]);
  g.restore();g.restore();
}
function chain(g,x,y,tx,ty,t){
  var dx=tx-x,dy=ty-y,d=Math.sqrt(dx*dx+dy*dy);
  if(d<3)return;
  place(g,x,y,Math.atan2(dy,dx),1);
  g.fillStyle=ink;g.fillRect(0,-1.3,d,2.6);
  for(var j=0,i=t*9%9;i<d-3;i+=9,j++){
    poly(g,ink,[i-2,0,i,-3,i+5,-3,i+7,0,i+5,3,i,3]);
    poly(g,j%2?red:fire,[i-1,0,i+1,-2,i+4,-2,i+6,0,i+4,1,i+1,1]);g.fillStyle=ox;g.fillRect(i+1,-1,3,1.6);
  }
  g.restore();
}
// 실제로 이동한 뒤에만 출발점에서 착지점까지 버클이 채워진다.
X.kind('pressReturn',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,j=a.jump;if(!j||!M.visibleCaster(v,a))return;
  var dt=v.gclk-a.end.at,q=v.calmN?1:out(dt/.46),x=j.x+(j.tx-j.x)*q,y=j.y+(j.ty-j.y)*q;
  place(g,x,y,0,1);g.globalAlpha*=1-ramp((dt-.46)/.45);
  var r=6+8*(1-q);
  for(var i=-1;i<=1;i+=2){
    place(g,i*r,2,i*.29,i);
    poly(g,ink,[-3,-3,7,-6,5,2,-2,3]);poly(g,red,[-2,-2,6,-5,4,1,-1,2]);
    poly(g,ivory,[-2,-2,6,-5,4,-3]);g.restore();
  }
  g.restore();
}});
X.kind('pressWell',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,b=a.end;if(!b||!b.hit||!M.visibleCaster(v,a))return;
  var dt=v.gclk-b.at,e=out(dt/.19),size=a.big?1.23:1,low=M.compactCast(v)||v.calmN;
  place(g,b.x,b.y+5,0,size*(low?.72:1)*(.26+.74*e));
  g.globalAlpha*=sat((1.06-dt)/.46);
  oval(g,0,1,41,15,'#503233');oval(g,0,0,37,13,ox);oval(g,0,2,32,10,ink);
  oval(g,0,5,23,7,'#0f0a16');
  for(var i=0;i<(low?6:11);i++){
    var angle=i*2.4,r=33+(i%3)*3,x=cos(angle)*r,y=sin(angle)*r*.36;
    place(g,x,y,Math.atan2(y,x),1);
    poly(g,ink,[-4,1,7,-4,17+i%4*3,-2,6,-1,4,2]);
    poly(g,red,[-5,0,7,-3,4,-1,14,0,5,0,4,2]);
    if(!low){
      place(g,2,-sin(pi*sat(dt/.41))*(i%3+2)*2,-.8+e,1);
      poly(g,ink,[-6,-3,0,-6,4,-2,4,3,-4,4]);poly(g,'#885044',[-5,-3,0,-5,3,-2,-3,1]);
      poly(g,fire,[-5,-3,-1,-6,2,-4,0,-4]);g.restore();
    }
    g.restore();
  }
  g.restore();
}});
function glove(g,q,k){
  // 흰 소맷부리와 붉은 가죽 사이에 검은 강철 마디를 끼운다.
  poly(g,ink,[-43,-9,-15,-10,-8,0,-15,10,-43,8]);
  poly(g,iron,[-42,-7,-16,-8,-20,-4,-42,-1]);poly(g,edge,[-42,-7,-18,-8,-27,-6]);
  poly(g,ivory,[-23,-8,-16,-9,-14,9,-21,8]);poly(g,edge,[-22,4,-14,3,-14,9,-21,8]);
  oval(g,-19,4,1.6,1.6,ink);oval(g,-19,3.6,.9,.9,fire);
  poly(g,ink,[-17,-9,-6,-11,7,-9,8,6,2,11,-10,9,-16,6]);
  poly(g,ox,[-15,-7,-4,-10,6,-7,4,7,0,9,-11,7,-15,4]);
  poly(g,red,[-15,-7,-6,-9,1,-5,-5,2,-14,3]);poly(g,fire,[-14,-7,-6,-9,-9,-7,-15,-5]);
  for(var i=0;i<3;i++){
    place(g,2-i*1.3,i*4,.25+i*.14,1);
    poly(g,ink,[-3,-3,6,-3,8,0,6,3,-2,3,-4,0]);poly(g,iron,[-2,-2,5,-2,6,0,4,2,-2,1]);
    poly(g,edge,[0,-2,5,-2,6,0,2,-1]);g.restore();
  }
  place(g,-8,-5,-.25-q*.94+k*.79,1);
  poly(g,ink,[-3,-4,8,-4,17,0,17,4,13,6,5,3,-2,4]);
  poly(g,red,[-2,-3,6,-3,8,1,3,2,-1,3]);poly(g,iron,[8,-3,16,1,15,4,10,3]);
  poly(g,fire,[8,-3,16,1,11,0]);g.restore();
  place(g,2,-6,(1-q)*.58,1);
  poly(g,ink,[-2,-4,27,-4,31,-2,31,2,27,4,-2,4]);
  for(i=0;i<3;i++){
    var x=i*10;
    poly(g,i===1?iron:ox,[x,-3,x+7,-3,x+9,-1,x+8,2,x,3]);
    poly(g,i===1?edge:red,[x,-3,x+7,-3,x+9,-1,x,0]);g.fillStyle=fire;g.fillRect(x+1,-3,6,1);
  }
  g.fillStyle=ivory;g.fillRect(26,-2,2,3);g.restore();
}
X.kind('pressGlove',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a),b=a.end,z=v.vu[a.target];
  if(!w||!z||z.gone||z.u.veil||(!b&&z.u.dead))return;
  var low=M.compactCast(v),calm=v.calmN,t=v.gclk-a.at,dt=b?v.gclk-b.at:0;
  var tx=b&&b.hit?b.x:z.x*16+8,ty=b&&b.hit?b.y:z.y*16+7,s=tx===a.x?a.s:tx>a.x?1:-1;
  var q=calm||b?1:ramp(t/a.times[0]),k=calm?0:out(dt/.07)*(1-ramp((dt-.11)/.36));
  var size=(a.big?1.53:1.31)*(low||calm?.66:1),x=a.x+s*(7-k*9-(1-q)*9),y=a.y-24-5*q-4*k;
  var ang=Math.atan2(ty-y,Math.abs(tx-x)+35)*.56-k*.5;
  var tipX=x+s*size*(33*cos(ang)+6*sin(ang)),tipY=y+size*(33*sin(ang)-6*cos(ang));
  g.save();g.globalAlpha*=(calm?1:.4+.6*sat(t/.08))*sat((.65-dt)/.25);
  if(a.big&&!low&&!calm)for(var i=-1;i<=1;i+=2){
    var r=out(dt/.18),off=(35-13*q)*(1-r)+r*7;
    chain(g,x-s*19,y+i*9,tx-i*s*off,ty+i*off*.88,q*2+dt*5);
  }
  place(g,x,y,0,size);g.scale(s,1);g.rotate(ang);glove(g,q,k);g.restore();
  if(b&&b.hit&&dt<.34){
    var h=1-dt/.34;
    stroke(g,tipX,tipY,tx,ty,0,10*h,red,ivory);
    oval(g,tipX,tipY,7*h,7*h,fire);oval(g,tipX,tipY,4*h,4*h,ivory);
    for(var j=-1;j<=1;j+=2)stroke(g,tx,ty,tx+j*11*h,ty-34*h,5*j,7*h,ox,fire);
  }
  g.restore();
}});
M.solo.makima={floor:0,delay:.03,span:.89,
scene:function(g,p){
  var a=p.press;if(!a||a.end||a.cut||a.source.gone||a.source.u.dead||a.source.u.veil)return;
  stroke(g,p.x,p.y+6,a.x-10*a.s,a.y-24,10*a.s,3,ink,fire);
},
draw:function(g,p,t,v){
  var a=p.press,b=a&&a.end;
  if(!b||!b.hit||!a.jump||!M.visibleCaster(v,a)||M.compactCast(v)||v.calmN)return;
  var z=v.vu[b.hit];if(!z||z.gone||z.u.veil)return;
  var q=out(t),u=sat((t-.2)/.65),x=b.x+(a.jump.tx-b.x)*u,y=b.y+(a.jump.ty-b.y)*u;
  g.save();g.globalAlpha*=1-ramp((t-.55)/.45);
  for(var i=-1;i<=1;i+=2){
    var endX=b.x+i*(46-41*q),endY=b.y-i*(55-46*q);
    chain(g,x,y,endX,endY,t*7);
    place(g,endX,endY,-.73,i);
    poly(g,ink,[-5,-12,7,-12,10,-5,0,10,-9,6,2,-3]);
    poly(g,a.drain?fire:edge,[-4,-10,6,-10,8,-5,0,6,-5,6,4,-3]);g.restore();
  }
  g.restore();
}};
})(DS);
