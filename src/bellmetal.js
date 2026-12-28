// 청동 손이 옆으로 밀고, 각성한 금빛 손은 높은 곳에서 접힌 손가락을 펴며 내리친다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush,U=D.ultfx;
var poly=P.poly,place=P.place,oval=P.oval,stroke=P.stroke,ramp=P.ramp,out=P.out;
var pi=Math.PI,tau=pi*2,sin=Math.sin,cos=Math.cos,sat=B.sat;
var ink='#271329',brown='#803924',bronze='#c7712b',gold='#ffbd36',honey='#ffea84',ivory='#fffde7';
var deep='#084654',jade='#31dbcf',wine='#8d1438',fire='#ff5638';

function read(c,events,i){
  var a=c.bell,v=c.V,e=events[i],id=e.ids&&e.ids[0],target=v.vu[id],big=a.big;
  if(!e.last){
    a.open=v.gclk;
    while(++i<events.length){
      var h=events[i];if(M.beatBoundary(h.t))break;
      if(h.id!==a.id)continue;
      if(h.t==='heal'&&h.v>0&&!h.drain)a.healed+=h.v;
      if(h.t==='buff')M.wearEvent(c,events,i,'atk',dress);
    }
    if(c.v&&c.v.attire&&c.v.attire.a===a)c.v.attire.size=size;
    c.boom('holy');
    if(a.healed&&!c.calm){
      c.ring(c.ux,c.uy,24,honey,{dur:.4});
      c.burst(c.ux,c.uy-.4,[gold,honey,ivory],c.lite?4:8,{spd:30,up:40,life:.6,grav:-20});
    }
    return;
  }
  if(!target||target.gone||target.u.veil||target.u.side===c.u.side)return;
  // 먼저 맞은 자리와 실제로 밀린 칸을 따로 둔다. 밀리지 않은 적에게는 뒤쪽 바닥을 깨지 않는다.
  var b=a.end={at:v.gclk,id:id,x:target.x*16+8,y:target.y*16+8,hit:0};
  a.tid=id;a.lx=target.x;a.ly=target.y;
  while(++i<events.length){
    h=events[i];if(M.beatBoundary(h.t))break;
    if(h.id!==id)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='phys'&&h.v>0)b.hit=h.v;
    if(h.t==='knock'&&!h.pull&&(h.x!==target.tx||h.y!==target.ty))b.push={x:h.x,y:h.y};
  }
  var angle=Math.atan2(target.y-c.uy,target.x-c.ux);
  if(!c.calm)c.lunge(cos(angle),sin(angle));
  c.boom('shieldSlam').shake(big?.45:.28).stop(big?.07:.04).light(target.x,target.y,46,honey,.8,.4);
  if(big){c.flash(honey,.08);c.wash(bronze,.08,.8);}
  if(b.hit&&!c.calm)c.spray(target.x,target.y-.2,[gold,honey,ivory],c.lite?6:12,angle,.6,{spd:130,up:20,life:.5,size:2});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('sengoku',big),{guest:'sengoku',own:1,tier:big?5:4,
    motion:big?'두 손을 모아 큰 금빛 손바닥으로 내려치기':'청동 손바닥을 펴서 밀어내기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.62).castPose(gold).sfx('holy').light(c.ux,c.uy,40,gold,.6,.6);
      if(!c.calm)c.pose('rise',.3,big?5:3);
      var a=M.bindCast(c,'bell',read,{big:big,healed:0,dur:c.e.dur,tid:M.castTarget(c),
        ox:c.ux*16+8,oy:c.uy*16+8,lx:c.cx,ly:c.cy,s:c.dx<-.01?-1:1,pose:c.v&&c.v.skp});
      if(c.on||c.vis(c.cx,c.cy)){
        c.fx('bellGiant',{a:a,dur:a.dur+1.09});
        c.fx('bellPalm',{a:a,dur:a.dur+.88});
      }
    },
    cancel:function(c){
      if(c.v&&c.v.skp===c.bell.pose)c.v.skp=null;
      M.cancelCast(c);
    }
  });
});
function rim(g,x,y,w,h,c,k){
  g.beginPath();g.ellipse(x,y,w,h,0,0,tau);g.strokeStyle=c;g.lineWidth=k;g.stroke();
}
// 손가락은 두 마디씩 다른 속도로 펴진다. 손금 대신 손목에서 이어진 금속판 세 겹을 쓴다.
function finger(g,x,y,q,h,big,small){
  place(g,x,y,q,1);
  poly(g,ink,[-2.75,2,-2.6,-h+1.8,-1,-h,1,-h,2.5,-h+1.8,2.6,2]);
  poly(g,big?gold:bronze,[-1.93,1,-1.92,-h+2,-1,-h+.9,1,-h+.9,1.76,-h+2,1.76,1]);
  poly(g,big?honey:gold,[-1.9,0,-1.9,-h+2,-1,-h+.88,1,-h+.88,.16,-h*.4]);
  if(!small){
    poly(g,brown,[-2,-h*.42,2,-h*.45,2,-h*.38,-2,-h*.32]);
    poly(g,ivory,[-1.9,-h*.56,-1.9,-h+2,-.9,-h+1.14,.22,-h+1.14,-1,-h+2.8]);
  }
  g.restore();
}
var lengths=[11,15.6,17,15];
function palm(g,big,spread,small){
  var dark=big?wine:deep,light=big?fire:jade,face=big?honey:gold;
  for(var i=0;i<4;i++){
    var j=i-1.5,h=5+(lengths[i]-5)*spread;
    finger(g,j*4.78,-6.2+Math.abs(j)*1.12,j*(.035+.11*spread),h,big,small);
  }
  poly(g,ink,[-10,-5,-5,-7,3,-7,10,-6,10,4,7,12,-6,12,-10,5]);
  poly(g,big?gold:bronze,[-9,-4,-3,-6,9,-5,9,3,6,11,-5,11,-9,5]);
  poly(g,face,[-9,-4,-3,-6,9,-5,6,0,2,4,-9,1]);
  poly(g,brown,[-9,1,0,5,8,3,6,10,-4,10]);
  poly(g,ink,[-9,9,8,9,11,17,-10,17]);
  poly(g,dark,[-8,10,7,10,9,16,-9,16]);
  poly(g,face,[-8,10,7,10,8,12,-8,11.8,-9,15,9,14,9,16,-9,16]);
  finger(g,8,5,.34+.46*spread,7+7*spread,big,small);
  oval(g,0,2,7,7,ink);oval(g,0,2,6,6,face);oval(g,0,2,4.75,4.75,dark);
  poly(g,light,[-4,2,0,-2,4,2,0,6]);poly(g,ivory,[-3,2,0,-2,1,1,0,3]);
  if(!small){
    poly(g,ivory,[-8,-4,1,-5,-3,-3,-8,-2]);
    for(j=-1;j<=1;j++)oval(g,j*5,13,.88,.88,light);
  }
}
// 겹판을 벌려 어깨를 키운다. 기술의 큰 어깨와 강화가 끝날 때까지 따라갈 작은 어깨에 같은 테를 쓴다.
function plate(g,big,open){
  for(var i=2;i>=0;i--){
    place(g,-i*1.7,i*(3.1+open),i*.11,1-i*.07);
    poly(g,ink,[-8,4,-10,-1,-5,-7,4,-8,12,-4,15,4,6,1,-3,5]);
    poly(g,i?(big?wine:deep):bronze,[-7,3,-8,-1,-4,-6,4,-7,11,-3,13,2,6,0,-3,4]);
    poly(g,big?gold:i?jade:gold,[-7,-1,-4,-6,4,-7,11,-3,13,2,9,-1,4,-4,-2,-3]);
    poly(g,ivory,[-4,-6,4,-7,9,-4,3,-6]);
    oval(g,2,-1,1.35,1.35,i?honey:ink);
    g.restore();
  }
}
function size(a,w,v){
  return 1+(a.big?.24:.16)*(v.calmN?1:out((v.gclk-a.open+.02)/.32));
}
function dress(g,a,w,v,front,name,pose,step){
  var big=a.big,small=M.compact(v),still=v.calmN,l=!still&&w.lunge;
  var t=still?0:v.gclk-a.open,walk=still?0:step===1?1:step===2?-1:0;
  var k=l?sin(l.t*pi):0,up=still?1:.31+.69*out(t/.22),bob=sin(t*4)*.32;
  var q=M.wrist(a,name,pose),angle=l?Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1)):0;
  if(!front){
    place(g,-1,-7,0,q.z*up);
    if(big){
      rim(g,-1,-1,8,7.5,wine,1.95);rim(g,-1,-1,8,7.5,honey,.78);
      for(var j=-1;j<=1;j+=2){
        place(g,j*7,-1,j*(.32+walk*.12+k*.59),1);g.scale(j,1);
        poly(g,ink,[-2,5,0,-3,3,-8,4,-4,7,-6,3,3]);
        poly(g,gold,[-1,3,0,-2,3,-7,3,-3,6,-5,2,2]);g.restore();
      }
    }
    place(g,-5.6-walk,2+bob+walk*.77,-.2-.48*k,big?.39:.33);
    g.scale(-1,1);plate(g,big,.25+k);g.restore();
    g.restore();return;
  }
  place(g,0,-3,0,q.z*up);
  poly(g,ink,[-5,-2,0,-.6,5,-2,4,2,-4,2]);
  poly(g,big?gold:jade,[-4.5,-1.4,0,0,4.5,-1.4,4,0,0,1,-4,0]);g.restore();
  place(g,q.x,q.y,angle*k+.12*walk,up*q.z);
  var d=3+1.1*walk+(big?7.5:5.8)*k;
  if(k&&!small){
    stroke(g,0,-2,d+1,-1,-4,4,big?wine:deep,honey);
    rim(g,d+4,0,1+k,3+k*4,big?gold:jade,.8*k);
  }
  place(g,d,-1+walk*.72+bob,.23+q.angle*.14-.2*walk+.32*k,(big?.30:.255)*(1+.31*k));
  palm(g,big,.38+.62*k,true);g.restore();g.restore();
}
// 밀린 길을 지나갈 때만 그만큼 바닥의 금이 벌어진다. 막힌 뒤편에는 금을 잇지 않는다.
function seam(g,a,v,d,small){
  var b=a.end;if(!b||!b.push)return;
  var dx=b.push.x*16+8-b.x,dy=b.push.y*16+8-b.y,length=Math.hypot(dx,dy);
  if(length<1)return;
  var pos=U.follow(v,a),reach=Math.min(length,Math.hypot(pos[0]-b.x,pos[1]+4-b.y));
  if(reach<1)return;
  place(g,b.x,b.y+6,Math.atan2(dy,dx),1);g.globalAlpha*=1-ramp((d-.51)/.52);
  for(var j=-1;j<=1;j+=2){
    stroke(g,0,0,reach,j*4,j*9,4.5,ink,brown);
    if(!small)for(var i=4;i<reach;i+=9){
      var h=(1-ramp(d/.77))*(i%2?8:15);
      poly(g,ink,[i-4,j*5,i+1,j*(6+h),i+4,j*5]);
      poly(g,a.big?fire:jade,[i-3,j*5,i+1,j*(5+h),i,j*6]);
    }
  }
  g.restore();
}
X.kind('bellGiant',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w||v.gclk-a.at>=p.dur)return;
  var big=a.big,small=M.compact(v),still=v.calmN,t=still?.39:v.gclk-a.at;
  var d=a.end&&!still?v.gclk-a.end.at:0,up=still?1:.17+.83*out(t/(big?.39:.2));
  if(!still)seam(g,a,v,d,small);
  var close=ramp((d-.27)/.61),size=(small?.64:big?.81:.9)*(1-close*.42);
  if(close>=1)return;
  place(g,w.x*16+8,w.y*16+6,0,size);
  g.scale(a.s,1);
  // 원래 거인을 사람들 뒤로 옮겨 손이 뻗고도 체력과 적의 몸이 그대로 보이게 한다.
  g.save();X.KINDS.sengoku_giant.draw(g,{s:1,big:big},.25*up+.75*close,time,v,0,0);g.restore();
  var h=(big?1.3:1.05)*up;
  g.globalAlpha*=1-close;
  place(g,-10,-22*h,0,h);
  for(var j=-1;j<=1;j+=2){
    place(g,j*25,-5,j*(.13-.38*out(d/.24)),1);g.scale(j,1);
    plate(g,big,up);g.restore();
  }
  if(!small){
    rim(g,0,-30,20,20,big?fire:jade,1.4);
    for(var i=0;i<(big?12:6);i++){
      var q=i*tau/(big?12:6)+t*.74;
      place(g,21*cos(q),-30+21*sin(q),q,.85);
      poly(g,big?gold:jade,[-3,0,1,-2,8,0,1,2]);g.restore();
    }
  }
  g.restore();g.restore();
}});
// 등 뒤에서 모인 팔찌 두 짝이 하나로 포개진다. 손바닥은 밀려나는 몸의 바로 앞까지 따라간다.
function arm(g,x,y,u,v,r,q,big,spread,small){
  var dx=u-x,dy=v-y,d=Math.hypot(dx,dy),a=Math.atan2(dy,dx);
  if(d>5){
    place(g,x,y,a,1);
    g.save();g.globalAlpha*=.6;
    poly(g,big?wine:deep,[0,-5,d,-12*r,d,12*r,0,4]);
    poly(g,gold,[0,-2,d,-8*r,d,9*r,0,2]);g.restore();
    stroke(g,0,-3,d,-10*r,-5,2.7,bronze,ivory);
    stroke(g,0,4,d,9*r,3,2.4,big?fire:jade,honey);
    if(!small)for(var i=1;i<=2;i++){
      var f=.28+.23*i;
      rim(g,d*f,0,2.4,4+8*r*f,brown,3);rim(g,d*f,0,2,4+8*r*f,honey,1.17);
    }
    g.restore();
  }
  place(g,u,v,q,r);
  if(!small)B.glow(g,0,0,24,big?gold:jade,.59);
  palm(g,big,spread,small);g.restore();
}
function impact(g,a,v,d,pos,small){
  if(!a.end.hit||d>.64)return;
  var t=out(d/.55),ang=Math.atan2(a.end.y-a.oy,a.end.x-a.ox);
  place(g,pos[0],pos[1]+3,ang,1);
  g.globalAlpha*=1-ramp(d/.62);
  for(var j=-1;j<=1;j+=2){
    var r=j*(8+t*(a.big?26:19));
    stroke(g,-9,0,10,r,-r*.48,7*(1-t),a.big?fire:jade,ivory);
    if(!small)stroke(g,-16,0,17,r*.49,-r*.2,3*(1-t),gold,ivory);
  }
  for(var i=0;i<(small?1:a.big?3:2);i++){
    var k=sat((d-i*.066)/.4);if(k<=0||k>=1)continue;
    var h=(a.big?25:16)+25*out(k);
    rim(g,1+13*k,0,2+8*k,h,i?gold:ivory,2.7*(1-k));
  }
  g.restore();
}
X.kind('bellPalm',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w||v.gclk-a.at>=p.dur)return;
  var big=a.big,small=M.compact(v),still=v.calmN,t=still?a.dur*.51:v.gclk-a.at;
  var b=a.end,d=b&&!still?v.gclk-b.at:0,close=ramp((d-.27)/.53);
  if(close>=1)return;
  var ox=w.x*16+8,oy=w.y*16+6,pos=U.follow(v,a),s=a.s;
  var dx=pos[0]-ox,dy=pos[1]-oy+2,angle=Math.atan2(dy,dx*s);
  var fold=out(t/(big?.62:.17)),push=b?1:ramp((t-a.dur+(big?.19:.11))/(big?.19:.11));
  var press=still?0:sin(pi*sat(d/.2)),back=out(d/.49);
  var k=(big?1.45:1.08)*(.42+.58*fold)*(1+.15*press-.55*close)*(small?.73:1);
  var far=Math.hypot(dx,dy),reach=Math.max(5,far-15*k-10*back);
  var tipX=reach*cos(angle),tipY=reach*sin(angle),lift=big?32:15;
  var x=(big?38-17*fold:8+4*fold)*(1-push)+tipX*push;
  var y=(-5-lift*fold)*(1-push)+tipY*push+3*press;
  var sweep=big?-.55+.73*fold:-.43;
  place(g,ox,oy,0,1);g.scale(s,1);g.globalAlpha*=1-close;
  if(big&&push<1){
    var join=ramp((t-.28)/.44);
    place(g,0,0,0,1);g.scale(-1,1);
    g.globalAlpha*=1-ramp((t-.54)/.25);
    arm(g,18,-16,-x+69*(1-join),y,k,-sweep+1.2*(1-join),true,fold,small);
    g.restore();
  }
  var tilt=sweep*(1-push)+(angle+.12+.39*back)*push;
  arm(g,5,-12,x,y,k,tilt,big,.18+.82*fold,small);
  g.restore();
  if(b&&!still)impact(g,a,v,d,pos,small);
}});
M.solo.sengoku={floor:0,delay:.15,span:.8,
  scene:function(g,p){
    var a=p.bell;if(!a||a.cut||a.open!=null)return;
    for(var s=-1;s<=1;s+=2){
      place(g,p.x+s*17,p.y-9,s*.24,.6);g.scale(s,1);
      plate(g,a.big,p.h);g.restore();
    }
  },
  // 쳐낸 뒤 소매의 판이 순서대로 어깨에 다시 걸린다. 한 방에 다른 타격을 덧붙이지 않는다.
  draw:function(g,p,t,v){
    var a=p.bell,w=a&&M.visibleCaster(v,a);
    if(!w||!a.end||!w.attire||w.attire.a!==a||!M.worn(v,w))return;
    var small=M.compact(v);
    for(var j=-1;j<=1;j+=2){
      for(var i=0;i<(small?1:3);i++){
        var u=ramp((t-.09*i)/.76),x=j*(10+(1-u)*(36-i*9)),y=-6-(1-u)*22+16*sin(u*pi+i);
        place(g,p.x+x,p.y+y,0,1);g.scale(j,1);
        g.rotate(-1.1+i*.36+1.37*u);
        poly(g,ink,[-8,1,-1,-6,15,-3,7,3,0,6]);
        poly(g,i===1?fire:gold,[-6,1,-1,-5,12,-3,6,2,0,5]);
        poly(g,ivory,[-6,1,-1,-5,12,-3,0,-3]);g.restore();
      }
    }
  }
};
})(DS);
