// 쇠팔. 네 손가락이 먼저 닫히고 두 판이 손목을 잠근다. 각성하면 위아래 송곳니가 마지막에 맞물린다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#0b1126',black='#1c2442',steel='#50617f',silver='#a9c6df',ice='#e2f9ff',white='#ffffff',
    rust='#9d1d38',red='#ff493d',gold='#ffb538',sun='#fff185',sky='#54eaff',blue='#1764bf';
function rect(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
// 손목에 남은 고리가 이 쇠팔로 낸 금인지 확인한다. 다른 사람의 약화가 이어져도 손을 거둔다.
function locked(a,w,v){
  var z=v.vu[a.target],r=z&&z.splinter;
  return r&&r.a===a&&!z.gone&&!z.u.dead&&r.keep(a,z);
}
function read(c,ev,i){
  var v=c.V,a=c.fang,e=ev[i],id=e.ids&&e.ids[0],loss=false;
  if(a.end||a.cut||e.qid!==c.qid||e.id!==a.id||e.sk!==c.e.sk)return;
  // 첫 짧은 주먹은 대상 명단이 없다. 추격으로 바뀐 적까지 실제로 맞은 순서대로 읽는다.
  var b={at:v.gclk,drain:0};
  a.taps.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone||w.u.side===c.u.side||id!=null&&h.id!==id)continue;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&(!h.series||h.series===c.qid)&&h.type===(c.u.dtype||'phys')){
      id=h.id;b.hit=h.v;
    }
    if(h.t==='shd'&&h.v>0){id=h.id;b.guard=h.v;}
    if(!e.last||w.u.dead)continue;
    if(h.t==='buff'&&h.s==='def'&&!loss){
      loss=true;M.claspLoss(c,w,ev,i,crimp);
      if(w.splinter&&w.splinter.a===a){a.life=w.u.buffs.def.t;M.wearWhile(c,locked,glove);}
    }
    if(h.t==='gauge'&&h.by===a.id&&h.v<0)b.drain=-h.v;
    if(h.t==='knock'&&!h.pull&&(w.tx!==h.x||w.ty!==h.y)){
      b.slide={x:w.tx*16+8,y:w.ty*16+13,dx:16*(h.x-w.tx),dy:16*(h.y-w.ty)};
    }
  }
  if(id==null)return;
  a.target=b.id=id;
  var z=v.vu[id];if(!z||z.gone||z.u.veil||!M.visibleCaster(v,a))return;
  b.x=z.x*16+8;b.y=z.y*16+7;b.angle=Math.atan2(z.y-c.v.y,z.x-c.v.x);
  if(!b.hit){if(b.guard)c.sfx('guard');return;}
  if(e.last)c.boom(a.big?'thunderBig':'slam').shake(a.big?.45:.3).stop(a.big?.073:.056);
  else c.sfx('punch').shake(.13);
  if(c.calm)return;
  c.lunge(cos(b.angle),sin(b.angle)).light(z.x,z.y,e.last?39:18,ice,.68,e.last?.26:.13);
  if(e.last)c.spray(z.x,z.y-.24,[white,a.big?gold:red,silver],M.compactCast(v)?4:11,b.angle,1.43,
    {spd:94,up:30,grav:140,life:.49,size:2});
}
function cast(c){
  var big=!!c.S.wa;
  D.WI_FXH.con(c);c.dim(c.e.dur+.59).castPose(big?gold:silver).sfx('charge');
  var plan=M.beatTimes(c.S);
  M.windup(c,'back',plan[0],big?4:3);
  var a=M.bindCast(c,'fang',read,{big:big,plan:plan,taps:[],target:M.castTarget(c),source:c.v});
  if(!c.on&&!c.vis(c.cx,c.cy))return;
  if(!c.calm)c.fx('fangScar',{a:a,dur:c.e.dur+1.16});
  c.fx('wi_doom_bucky',{a:a,dur:c.e.dur+.93});
}
D.WI_DOOM_FX.kinds.bucky='wi_doom_bucky';
D.WI_VFX.doom_bucky={cast:cast,cancel:M.cancelCast};
[false,true].forEach(function(big){
  X.reg(D.wiUlt('bucky',big),{guest:'bucky',own:1,tier:big?5:4,cast:cast,cancel:M.cancelCast,
    motion:big?'두 번 치고 쇠팔의 금빛 송곳니 맞물리기':'쇠팔의 마디를 잠가 한 방에 밀기'});
});
// 빨간 선이 닿는 순간 판 두 장이 닫힌다. 각성 팔은 경첩을 중심으로 이빨을 접어 손등을 감싼다.
function jaw(g,s,k){
  g.save();g.scale(1,s);g.translate(-26,8);g.rotate(.41*(1-k));
  poly(g,ink,[-17,10,-8,0,7,0,13,3,26,3,32,0,34,14,24,9,16,9,10,13,9,9,-5,10,-3,6]);
  poly(g,gold,[-14,8,-7,1,6,1,13,4,25,4,31,2,32,12,24,8,16,8,11,11,10,8,-3,9,0,5]);
  poly(g,sun,[-11,6,-7,1,6,1,10,3,-4,3]);
  poly(g,white,[13,4,25,4,31,2,29,6,21,7]);
  poly(g,black,[-3,2,5,2,13,5,7,5]);
  poly(g,ink,[22,6,27,-1,27,-4,33,-8,33,2,31,7]);
  poly(g,gold,[24,5,28,0,28,-3,32,-6,32,2,30,6]);
  poly(g,white,[25,4,29,0,29,-3,32,-6,31,1]);
  g.restore();
}
function fist(g,big,k,flash,small){
  var trim=big?gold:red,lit=big?sky:ice;
  // 손목 안쪽으로 들어가는 두 줄의 쇠막대와 마디판.
  rect(g,ink,-52,-9,34,20);rect(g,steel,-51,-7,31,16);rect(g,black,-51,1,31,6);
  rect(g,silver,-50,-6,28,2);rect(g,trim,-51,-1,31,2);
  for(var j=0;j<2;j++){
    var x=-50+11*j+(3-j)*k;
    place(g,x,0,0,1);
    poly(g,ink,[0,-9,3,-13,11,-13,12,-10,12,10,9,13,0,13]);
    poly(g,big?black:silver,[1,-8,4,-11,10,-11,10,10,8,11,1,11]);
    rect(g,big?steel:ice,2,-8,7,4);rect(g,big?ink:steel,2,5,8,5);
    rect(g,flash?white:trim,7,-10,2,20);
    if(!small){rect(g,ink,2,-2,4,5);rect(g,lit,3,-1,2,2);}
    g.restore();
  }
  poly(g,ink,[-32,-10,-23,-14,-7,-14,-4,12,-14,16,-24,14,-32,9]);
  poly(g,big?black:steel,[-30,-9,-23,-12,-8,-12,-7,11,-15,14,-23,12,-30,8]);
  poly(g,big?steel:silver,[-30,-9,-22,-12,-8,-12,-12,2,-24,4,-30,1]);
  poly(g,big?ice:white,[-28,-9,-22,-12,-14,-12,-19,-9,-23,-9,-28,-6]);
  rect(g,flash?white:trim,-30,-1,18,2);
  for(j=0;j<4;j++){
    var off=j===0?-2:j===3?-3:0;
    place(g,off-(1-k)*(3-j)*2,-10+j*6.6,(1-k)*(.18*j-.23),1);
    poly(g,ink,[-15,-2,-12,-4,-3,-4,0,-2,0,3,-3,4,-13,4,-15,2]);
    poly(g,big?steel:silver,[-13,-2,-11,-3,-4,-3,-1,-1,-1,2,-12,2]);
    rect(g,big?black:steel,-12,1,10,1.5);
    rect(g,big?ice:white,-10,-2.6,6,1.6);
    rect(g,flash?white:trim,-4,-2,2,4);
    if(!small)rect(g,ink,-11,-1,2,2);
    g.restore();
  }
  place(g,-24,10,.55*(1-k),1);
  poly(g,ink,[-4,1,-4,-5,2,-10,9,-10,13,-6,12,-1,6,0,3,5,0,5]);
  poly(g,big?steel:silver,[-2,1,-2,-4,3,-8,9,-8,11,-5,10,-3,5,-2,2,3]);
  poly(g,ice,[-2,-3,3,-8,8,-8,9,-6,4,-6,0,-2]);
  rect(g,ink,5,-7,1.5,5);g.restore();
  if(big){jaw(g,1,k);jaw(g,-1,k);}
}
// 피격 지점에는 마디 모양의 짧은 불꽃. 막혔을 때는 이음새만 빛난다.
function sparks(g,a,b,d,small){
  var q=sat(d/(b===a.end?.39:.16)),n=small?6:10;
  if(!b.hit||q>=1)return;
  place(g,b.x,b.y,b.angle,b===a.end?(a.big?1.28:1):.59);
  for(var i=0;i<n;i++){
    var angle=2*pi*i/n+.19,r=17+(i*11)%21;
    place(g,0,0,angle,1);
    var x=out(q)*r,k=5*(1-q);
    poly(g,i%2?steel:a.big?gold:red,[x*.7,0,x+7,-k,x+12,0,x+6,k]);
    poly(g,white,[x*.7,0,x+7,-k*.64,x+10,0]);g.restore();
  }
  if(q<.5)D.stellar.brush.spark(g,0,0,20*(1-q*2),white,1);
  g.restore();
}
X.kind('wi_doom_bucky',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a),z=v.vu[a.target];
  if(!w||!z||z.gone||z.u.veil)return;
  var n=a.taps.length,b=a.taps[n-1],dt=b?v.gclk-b.at:0,still=v.calmN,small=M.compactCast(v);
  if(a.end&&dt>(still?.18:.82))return;
  var dx=(z.x-w.x)*16,dy=(z.y-w.y)*16,an=Math.atan2(dy,dx),s=dx<0?-1:1;
  var x=z.x*16+8,y=z.y*16+7;
  // 앞 두 타는 서로 다른 각도에서 짧게 뻗는다. 손을 당기고 있는 사이에만 다음 박자의 시간을 쓴다.
  var k=a.end?1:still?.54:sat((v.gclk-(b?b.at:a.at))/(a.plan[n]-(n?a.plan[n-1]:0)));
  var swing=a.end||still?0:n?sin(pi*ramp(k)):(.59+.41*out(k/.33))*(1-ramp((k-.33)/.67));
  var back=a.end&&!still?ramp((dt-.085)/.65):0;
  var reach=(n?19:21)*swing,arc=(n===1?13:-17)*swing;
  if(a.end&&b.x!=null){
    var follow=still?0:1-ramp((dt-.09)/.22);
    x=b.x+(x-b.x)*follow;y=b.y+(y-b.y)*follow;an=b.angle;
  }
  var angle=an+s*(swing*(n===1?-.46:.41)-.6*back);
  var z0=still?.93:a.big?(n<2?.77:.77+.41*(a.end?1:ramp(k*1.45))):.98;
  var scale=z0*(1-.71*back)*(still?.78:1);
  var tx=x-reach*cos(an)-s*arc*sin(an),ty=y-reach*sin(an)+s*arc*cos(an);
  tx+=(w.x*16+8+9*s-tx)*back;ty+=(w.y*16+8-ty)*back-12*sin(pi*back);
  if(b&&!still&&b.x!=null)sparks(g,a,b,dt,small);
  place(g,tx,ty,angle,scale);g.scale(1,s);
  if(a.end)g.globalAlpha*=1-ramp((dt-.5)/.32);
  var seat=still?1:(n?1-swing:ramp(k*1.36))*(1-back);
  if(!small&&back<.64){
    for(var j=-1;j<=1;j+=2)stroke(g,-69,j*(20+7*swing),-9,j*12,j*7,4*(1-back),a.big?blue:rust,a.big?sky:ice);
  }
  fist(g,a.big,seat,!!b&&dt<.075&&!still,small);
  g.restore();
}});
// 한 방의 금은 그 자리에 남기고 밀려난 거리만큼만 갈라진 두 줄을 잇는다.
X.kind('fangScar',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,b=a.end,w=v.vu[a.target];if(!b||v.calmN||!M.visibleCaster(v,a)||!w||w.gone||w.u.veil||b.x==null)return;
  var t=v.gclk-b.at,q=out(t/.31),small=M.compactCast(v);
  var d=b.slide,c=a.big?sky:red;
  if(t>1.1)return;
  g.save();g.globalAlpha*=1-ramp((t-.52)/.58);
  if(d){
    place(g,d.x,d.y,Math.atan2(d.dy,d.dx),1);
    var len=Math.hypot(d.dx,d.dy)*out((t+.016)/.18);
    for(var s=-1;s<=1;s+=2){
      g.save();g.scale(1,s);
      poly(g,ink,[0,1,len,3,len,7,len*.5,5,len*.3,7,0,5]);
      poly(g,c,[0,2,len,4,len*.6,5,len*.3,4,0,6]);
      g.restore();
    }
    g.restore();
  }
  if(b.hit){
    place(g,b.x,b.y+6,b.angle,1);g.scale(1,.58);
    var n=small?6:9,r=(a.big?47:36)*(.27+.73*q);
    for(var i=0;i<n;i++){
      var ang=2*pi*i/n,depth=r*(1-(i%3)*.12);
      place(g,0,0,ang,depth/40);
      poly(g,ink,[0,-4,14,-1,21,-6,30,-3,40,-5,30,1,22,-2,15,3,0,2]);
      poly(g,c,[0,-2,15,0,21,-5,29,-2,22,-3,15,2,0,1]);
      if(!small){
        var h=15+9*q;
        poly(g,ink,[h,-2,h+4,7,h*.72,16,h*.74,13,h,6,h-2,-2]);
        poly(g,ice,[h,-1,h+2,6,h*.74,14,h+1,6,h-1,0]);
      }
      g.restore();
    }
    g.restore();
  }
  g.restore();
}});
// 남은 방어 약화의 시간만큼 손등의 이음새가 빛난다. 달릴 때는 접고 공격할 때는 무릎 쪽에서 앞으로 뻗는다.
function glove(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var fixed=v.calmN,h=M.wrist(a,name,fixed?'':pose),l=!fixed&&w.lunge;
  var stride=!fixed&&step?(step===1?1:-1)*sin(pi*sat(w.t)):0;
  var push=l?sin(pi*sat(l.t)):0,hit=!fixed&&w.hit?sin(pi*sat(w.hit.t)):0;
  var ang=h.angle-.81+.48*stride-.32*hit;
  if(push){
    var dir=Math.atan2(l.dy||0,(l.dx||0)*(w.u.face<0?-1:1))-ang;
    ang+=push*Math.atan2(sin(dir),cos(dir));
  }
  var heat=fixed?1:sat(v.vu[a.target].u.buffs.def.t/a.life);
  var k=fixed?1:ramp((v.gclk-a.end.at-.4)/.32);
  if(k===0)return;
  place(g,h.x+.62*stride,h.y-.64*stride+hit,ang,h.z*k);
  g.translate(5+4*push,0);
  if(!M.compact(v)&&push)stroke(g,-12,0,3,0,4,4*push,a.big?sky:red,white);
  // 전장의 작은 주먹은 이음판과 손가락을 한 칸씩 줄여 남긴다.
  rect(g,ink,-9,-2,6,5);rect(g,a.big?steel:silver,-8,-1,4,3);
  rect(g,a.big?gold:red,-7,-2,1.3,5);
  poly(g,ink,[-5,-3,0,-3,1,-2,1,2,-1,3,-5,3,-6,0]);
  rect(g,a.big?steel:silver,-4,-2,4,4);
  rect(g,ice,-4,-2,4,1);rect(g,ink,-2,0,2,1);
  rect(g,a.big?sky:red,-4,1,4*heat,1);
  if(a.big)for(var s=-1;s<=1;s+=2)poly(g,gold,[-5,s*2,-1,s*(3+push),1,s*.8,0,s*3,-5,s*3]);
  g.restore();
}
// 맞은 쪽은 깨진 고리의 두 끝이 벌어진다. 걷거나 맞으면 기울고 팔을 내지를 때 뒤쪽 조각이 늦게 따라온다.
function crimp(g,a,w,v,front,name,pose,step){
  var quiet=v.calmN,h=M.wrist(a,name,quiet?'':pose);
  var walk=!quiet&&step?(step===1?1:-1)*sin(pi*sat(w.t)):0;
  var push=!quiet&&w.lunge?sin(pi*sat(w.lunge.t)):0,hit=!quiet&&w.hit?sin(pi*sat(w.hit.t)):0;
  var kick=quiet?0:1-out((v.gclk-a.end.at)/.54),c=a.big?gold:red;
  place(g,h.x+walk+push,h.y-.6*walk,h.angle-.41+walk*.43-hit*.49,h.z);
  for(var s=-1;s<=1;s+=2){
    place(g,s*(.38+1.5*kick+hit)-push*(s<0?2:0),0,s*(.14+hit*.35+push*.21),1);
    g.scale(s,1);
    poly(g,ink,[0,-3,3,-3,5,0,4,3,1,4,2,2,1,1,2,-1,1,-1]);
    poly(g,c,[0,-2,2.5,-2,4,0,3,3,1,4,2,2,3,0,2,-1]);
    poly(g,white,[.4,-2.3,2.3,-2.3,3,0,2,-1,1,-1]);
    g.restore();
  }
  g.restore();
}
M.solo.bucky={floor:0,delay:.05,span:.91,
  scene:function(g,p){
    var a=p.fang;if(!a||a.cut||a.end||!a.source||a.source.gone||a.source.u.veil||a.source.u.dead)return;
    var q=out(p.h),c=a.big?gold:red;
    place(g,p.x,p.y,p.a,1);
    for(var s=-1;s<=1;s+=2){
      g.save();g.scale(1,s);g.translate(-23+18*q,19-7*q);
      poly(g,ink,[-13,2,-9,-3,2,-3,-2,3]);
      poly(g,c,[-11,1,-8,-2,0,-2,-3,1]);g.restore();
    }
    g.restore();
  },
  // 마지막 판은 적에게서 튀어 나온다. 게이지가 깎인 만큼만 금빛 이음새가 길어진다.
  draw:function(g,p,t,v){
    var a=p.fang,b=a&&a.end,z=a&&v.vu[a.target];if(!b||!M.visibleCaster(v,a)||!z||z.gone||z.u.veil||!b.hit||b.x==null)return;
    var q=out(t),h=sin(pi*t),r=b.drain/30;
    place(g,b.x,b.y,b.angle,1);
    for(var j=0;j<6;j++){
      var s=j%2?-1:1,y=s*(6+q*(12+j*4)),x=q*(36-(j%3)*23);
      place(g,x,y,t*s*(4+j),1-.52*t);
      poly(g,ink,[-10,0,-4,-4,6,-4,10,2,1,4,-7,4]);
      poly(g,steel,[-8,0,-4,-3,5,-3,8,1,0,3,-6,3]);
      poly(g,ice,[-8,0,-4,-3,5,-3,1,0]);
      if(r)rect(g,gold,-6,1,12*r,1.7);
      g.restore();
    }
    if(r)for(var i=-1;i<=1;i+=2)
      stroke(g,15+48*q,28*i*h,30*t,6*i,i*14*h,7*r*h,gold,sun);
    g.restore();
  }
};
})(DS);
