// 바람을 모았다가 한꺼번에 내뿜는 풀무. 각성 때는 첫바람을 구름에 가두고 다시 내리친다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,stroke=P.stroke,poly=P.poly,oval=P.oval;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat;
var ink='#170f35',night='#232167',sea='#2348ac',sky='#449fff',mint='#62edff',mist='#c1f9ff',snow='#fffef0';
var red='#c52435',peach='#ff6541',rust='#a53c1c',sun='#ff9e19',gold='#ffdc42',lemon='#fff699';
function foe(v,a){
  var w=v.vu[a.target];
  if(w&&!w.gone&&!w.u.veil&&w.u.side!==a.source.u.side)return w;
}
// 모은 바람은 첫 타에 풀린다. 밀림과 기세 변화는 마지막 타의 사건만 읽는다.
function read(c,ev,i){
  var a=c.bellows,v=c.V,e=ev[i],b=M.readVolley(c,ev,i,null,null,'magic',M.drainOne);
  if(!b)return;
  if(e.ids&&e.ids.length)a.target=e.ids[0];
  var w=foe(v,a);if(!w)return;
  b.x=w.x*16+8;b.y=w.y*16+6;b.ox=c.v.x*16+8;b.oy=c.v.y*16+6;
  b.angle=Math.atan2(b.y-b.oy,b.x-b.ox);
  var down=a.big&&e.last;
  if(down)a.drain=b.loss||0;
  if(!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  c.boom(down?'quakeHit':'wind').shake(down?.46:.31).stop(down?.09:.06);
  if(v.calmN)return;
  if(v.skLast[a.id]===c){
    if(!down)c.lunge(cos(b.angle),sin(b.angle));
    if(!e.last)M.windup(c,'rise',a.times[1]-a.times[0],7);
    else M.windup(c,down?'sink':'back',.21,down?4:2);
  }
  c.light(w.x,w.y,down?52:40,down?gold:mist,.85,.35);
  c.fx('shock',{x:w.x,y:w.y+.2,r0:6,r:down?46:33,w:down?4:3,c:mist,dur:.52});
  if(M.compactCast(v))return;
  if(e.last)c.flash(down?lemon:snow,down?.1:.06);
  if(down){
    c.fx('crack',{x:w.x,y:w.y+.3,r:33,n:8,c:gold,dur:2.2});
    c.fx('shock',{x:w.x,y:w.y+.2,r0:4,r:36,w:2,c:gold,dur:.45,d:.08});
    c.burst(w.x,w.y,[rust,snow,gold],14,{spd:80,up:65,life:.64,grav:150,size:2});
  }else c.spray(w.x,w.y-.2,[snow,mint,lemon],12,b.angle,.6,{spd:160,up:12,life:.45,size:2});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('allmight',big),{guest:'allmight',own:1,tier:big?5:4,cancel:M.cancelCast,
    motion:big?'바람 주먹에 이어 벼락 주먹 내려찍기':'풀무를 접어 바람 주먹 쏘기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.54).castPose(gold).sfx('charge');
      var a=M.bindVolley(c,'bellows',big,read);
      a.target=M.castTarget(c);a.s=c.dx?c.dx<0?-1:1:c.u.face<0?-1:1;
      a.drain=0;a.hot=c.u._wiS===c.e.sk&&c.u._wiK>1;
      if(!c.on&&!c.vis(c.cx,c.cy))return;
      M.windup(c,'back',a.times[0],big?6:5);
      if(!c.calm){
        c.light(c.ux,c.uy-.5,31,a.hot?gold:sky,.55,a.times[0]);
        c.fx('stormbellows',{L:0,a:a,dur:c.e.dur+1.05});
      }
      c.fx('stormbellows',{L:1,a:a,dur:c.e.dur+1.05});
    }
  });
});
// 황동 띠 두 개 사이의 네 겹 가죽. 열릴 때 늘어나고 접히는 순간 공기를 쏜다.
function collar(g,x,h,col){
  poly(g,ink,[x-4,-h+2,x-2,-h,x+3,-h,x+4,-h+2,x+4,h-2,x+2,h,x-4,h-1]);
  poly(g,rust,[x-3,-h+2,x+3,-h+1,x+3,h-3,x-3,h-2]);
  poly(g,col,[x-3,-h+2,x+2,-h+1,x+2,h-6,x-3,h-8]);
  g.fillStyle=snow;g.fillRect(x-2,-h+3,3,3);g.fillStyle=ink;g.fillRect(x-2,1,3,3);
}
function pump(g,a,k,small){
  var rim=a.hot?gold:mist,open=ramp(k/.65),shut=ramp((k-.68)/.32),pitch=3+6*open-6.8*shut,x=-pitch*4;
  if(!small)for(var i=-1;i<=1;i+=2){
    var q=x-4-(8+2*open)*(1-shut),y=i*(7+7*open);
    stroke(g,q-7,i*13,x-4,i*3,y,6,sky,mist);
    stroke(g,q-7,y+6*i,x-1,2*i,9*i,3,mist,snow);
  }
  poly(g,ink,[x-10,-8,x,-12,x,12,x-10,8]);
  poly(g,red,[x-8,-6,x-1,-9,x-2,10,x-8,6]);
  for(i=0;i<4;i++){
    var u=x+i*pitch,h=10+3*open+shut;
    poly(g,ink,[u,-8,u+pitch*.44,-h-1,u+pitch+1,-8,u+pitch+1,8,u+pitch*.44,h+1,u,8]);
    poly(g,sea,[u,-6,u+pitch*.44,-h,u+pitch,-6,u+pitch,6,u+pitch*.44,h,u,6]);
    poly(g,sky,[u,-5,u+pitch*.44,-h,u+pitch*.52,h-2,u,6]);
    if(!small)poly(g,mist,[u,-5,u+pitch*.44,-h,u+pitch*.43,-5,u,0]);
  }
  collar(g,x,15,rim);
  poly(g,ink,[0,-13,10,-11,17,-6,23,-5,23,5,17,6,10,11,0,13]);
  poly(g,red,[1,-11,10,-9,16,-5,22,-4,22,4,16,5,10,9,1,11]);
  poly(g,peach,[3,-9,10,-8,17,-3,17,-1,3,-2]);
  poly(g,lemon,[5,-7,10,-6,14,-3,5,-4]);
  collar(g,0,15,rim);collar(g,20,8,rim);
  // 바늘은 첫 시전의 열기만큼 오른쪽으로 기운다.
  oval(g,10,0,6.3,6.3,ink);oval(g,10,0,5,5,rim);oval(g,10,0,3.8,3.8,snow);
  place(g,10,0,-1.25+(a.hot?2.7:1.7)*k,1);
  poly(g,ink,[-1,1,-.6,-4,1,1,0,2]);g.restore();
  if(!small){
    poly(g,lemon,[21,-4,23,-3,23,4,21,3]);
    for(i=-1;i<=1;i+=2)poly(g,red,[21,i*3,23,i*3,23,i*5,21,i*5]);
  }
  if(a.big)for(i=-1;i<=1;i+=2){
    poly(g,ink,[3,i*8,-13,i*21,3,i*18,11,i*10]);
    poly(g,sun,[3,i*10,-8,i*19,2,i*17,9,i*10]);
    poly(g,lemon,[3,i*10,-7,i*19,5,i*12]);
  }
}
// 주둥이에서 퍼지는 세 겹의 압력파. 첫 타 뒤에는 원래 맞힌 자리에 바람길이 남는다.
function gust(g,b,t,big,small){
  var q=out(t/.39),fade=1-ramp((t-.26)/.55),L=(big?152:116)*q;
  if(!fade||!L)return;
  place(g,b.ox,b.oy,b.angle,1);g.globalAlpha*=fade;g.translate(7,0);
  g.save();g.globalAlpha*=.23;
  poly(g,mist,[0,-1,L*.68,-L*.34,L*.93,-L*.28,L,L*.05,L*.93,L*.29,L*.58,L*.31,0,1]);
  g.restore();
  for(var i=0;i<3;i++){
    var dx=L*(.34+.27*i),h=dx*.35;
    stroke(g,dx,-h,dx,h,-h*1.45,6,sky,snow);
    stroke(g,dx+1,-h,dx+1,h,-h*1.35,3,mist,snow);
  }
  if(!small)for(i=-1;i<=1;i+=2){
    stroke(g,L*.12,i*4,L*.99,i*L*.22,-i*21,5,sea,mint);
    stroke(g,L*.26,i*10,L*.8,i*L*.38,i*16,3,mint,snow);
    for(var j=0;j<4;j++){
      var z=L*((j*.27+.08+t*1.66)%1),y=i*z*(.04+.06*j);
      stroke(g,z-18,y-3*i,z+5,y,3*i,1.8,snow,lemon);
    }
  }
  g.restore();
}
// 안쪽부터 부푸는 층구름. 뒤집힌 양쪽 끝에서 비가 흘러내린다.
function cloud(g,x,y,t,side,small){
  place(g,x,y,0,1);g.scale(side,1);
  poly(g,night,[-25,-2,-17,-4,-14,-9,-6,-11,-3,-17,7,-18,11,-14,13,-7,23,-4,27,2,22,6,8,5,3,9,-14,7,-19,3]);
  poly(g,sky,[-25,-2,-15,-5,-14,-9,-6,-11,-3,-17,7,-18,11,-14,13,-7,23,-4,26,2,12,-1,7,4,-11,1]);
  poly(g,mist,[-19,-4,-14,-9,-6,-11,-3,-17,7,-18,11,-14,12,-8,7,-11,4,-6,-9,-6,-12,-3]);
  poly(g,snow,[-4,-12,-2,-17,7,-17,10,-14,1,-14,0,-11]);
  if(!small)for(var i=0;i<4;i++){
    var h=(t*2+i*.37)%1,u=-11+i*9,v=4+23*h;
    stroke(g,u,v,u+5,v+9,-1,2*(1-h),mint,mist);
  }
  g.restore();
}
// 앞쪽 네 마디는 따로 맞물린다. 마지막에 엄지를 접어 쇳조각을 한 주먹으로 잠근다.
function gauntlet(g,blue,k,small){
  var mid=blue?sky:sun,edge=blue?mint:gold,dark=blue?sea:rust;
  poly(g,ink,[-18,-10,-8,-11,-2,-15,12,-15,14,9,6,15,-8,14,-14,10,-18,10]);
  poly(g,dark,[-16,-9,-7,-9,-1,-13,9,-13,10,9,5,13,-9,12,-16,7]);
  poly(g,mid,[-13,-8,-7,-9,-2,-13,8,-13,5,9,-7,8,-13,3]);
  poly(g,edge,[-13,-8,-5,-9,-1,-13,7,-12,-3,-7,-13,-4]);
  for(var i=0;i<4;i++){
    var x=(i===1?18:i===3?14:16)-(1-k)*i*2,y=-11+i*6.6;
    place(g,x,y,0,1);
    poly(g,ink,[-13,-4,-2,-4,1,-2,1,2,-2,4,-12,4]);
    poly(g,dark,[-12,-3,-2,-3,0,-1,-1,2,-10,3]);
    poly(g,edge,[-12,-3,-2,-3,-1,0,-4,1,-12,1]);
    if(!small)poly(g,snow,[-11,-3,-3,-3,-3,-1,-10,-1]);
    g.restore();
  }
  place(g,-7,7,.82*(1-k),1);
  poly(g,ink,[-3,-2,9,-8,16,-7,18,-3,15,2,11,3,7,7,1,7,-3,4]);
  poly(g,dark,[-1,-1,9,-6,15,-5,16,-2,13,1,10,1,6,5,0,4]);
  poly(g,edge,[-1,-1,9,-6,14,-5,15,-3,9,-2,4,2,0,2]);
  poly(g,snow,[4,-3,9,-6,14,-5,8,-4,4,-1]);g.restore();
  poly(g,ink,[-20,-12,-16,-14,-10,-12,-10,12,-16,14,-20,11]);
  poly(g,red,[-18,-11,-16,-12,-12,-11,-12,11,-16,12,-18,10]);
  poly(g,peach,[-18,-11,-14,-12,-14,6,-18,9]);
  poly(g,lemon,[-19,-10,-17,-11,-17,10,-19,9]);
  if(blue){
    poly(g,ink,[-22,-1,-10,-7,-12,-1,-5,-3,-18,7,-16,1]);
    poly(g,gold,[-20,-1,-12,-5,-14,0,-9,-1,-16,5,-15,0]);
  }
}
function punch(g,b,t,small){
  var k=1-ramp((t-.09)/.16);if(!k||!b.hits.length&&!b.blocks.length)return;
  var d=10-4*out(t/.12),x=b.x-d*cos(b.angle),y=b.y-d*sin(b.angle);
  place(g,x,y,b.angle,k*.83);g.scale(1,cos(b.angle)<0?-1:1);
  gauntlet(g,false,1,small);g.restore();
}
// 벼락 주먹이 떨어질 동안 첫 타에 밀려난 구름은 갈라져 양옆으로 흩어진다.
function thunder(g,a,x,y,t,down,small){
  var lift=down?1:out(t/.48),fall=down?1:ramp((t-.51)/.49),fade=down?1-ramp(t/.46):1;
  if(!fade)return;
  var h=21+16*lift,split=9+14*lift+8*fall+(down?21*out(t/.46):0);
  place(g,x,y,0,1);g.globalAlpha*=fade;
  for(var s=-1;s<=1;s+=2){
    var y0=-h+5*sin(4*t+s)*(down?0:1);
    cloud(g,s*split,y0,t,s,small);
    if(!small){
      var arc=down?1-ramp(t/.3):fall;
      stroke(g,s*split*1.3,y0+6,s*13,-h*(1-fall)+4,-14*s,4,sea,lemon);
      // 벼락 주먹이 움직이는 동안만 구름에서 전기가 흐른다.
      if(arc){
        place(g,s*split,y0+3,0,1);g.scale(s,arc);
        poly(g,sun,[0,-3,4,12,-8,11,-4,19,-22,34,-12,18,-16,8,-2,9]);
        poly(g,snow,[0,-3,1,10,-11,10,-7,18,-22,34,-9,18,-13,9,-1,9]);
        g.restore();
      }
    }
  }
  var r=down?1-ramp((t-.09)/.18):ramp((t-.17)/.35);
  if(r){
    var drop=down?-11+7*out(t/.15):-(h+1)*(1-fall)-11*fall;
    place(g,0,drop,pi*.5,r*(1+.12*fall));g.scale(1,a.s);
    gauntlet(g,true,fall,small);g.restore();
  }
  g.restore();
}
// 실제로 밀린 거리만큼 모래가 갈라진다. 적이 닿기 전에는 발자국도 그리지 않는다.
function skid(g,w,b,t,small){
  var h=b.push[0],fade=1-ramp((t-.18)/.69);if(!h||!fade)return;
  var l=Math.hypot(h.dx,h.dy);
  var dx=w.x*16+8-h.x,dy=w.y*16+14-h.y,d=l*sat((dx*h.dx+dy*h.dy)/(l*l));
  if(d<.05)return;
  place(g,h.x,h.y,Math.atan2(h.dy,h.dx),1);g.globalAlpha*=fade;
  for(var i=-1;i<=1;i+=2){
    stroke(g,0,1.5*i,d,4*i,3*i,6,ink,sun);
    if(!small)for(var j=6;j<d;j+=8){
      var k=i*(4+2*sin(t*6+j));poly(g,gold,[j-4,k,j,k+i*2,j+1,k+i*5,j-2,k+i*3]);
    }
  }
  g.restore();
}
function impact(g,b,t,down,small){
  var p=out(t/.34),z=1-ramp(t/.34);
  if(!z)return;
  place(g,b.x,b.y,down?pi*.5:b.angle,z*(down?1.22:1));
  if(b.hits.length){
    poly(g,sun,[-19,-3,-8,-6,-3,-21,4,-10,18,-16,10,-4,23,2,9,6,12,17,1,10,-7,18,-6,5]);
    poly(g,lemon,[-16,-3,-6,-4,-3,-16,2,-6,13,-12,8,-2,16,2,6,4,8,12,1,7,-5,14,-4,3]);
    poly(g,snow,[-13,-2,-2,-3,-3,-9,0,-4,7,-6,6,-1,10,1,3,2,5,8,0,4,-3,7,-2,1]);
  }else if(b.blocks.length)stroke(g,6,-14,6,14,16,7,sky,mist);
  g.restore();
  if(!b.hits.length||small)return;
  place(g,b.x,b.y,0,1);
  for(var i=0;i<7;i++){
    g.rotate(2*pi/7);
    stroke(g,12+12*p,0,15+29*p,1,4,4*z,peach,lemon);
  }
  g.restore();
}
// 게이지를 깎은 만큼만 금빛 조각이 빠져나간다.
function shards(g,a,b,t){
  var k=sat(t/.56);if(!a.drain||!k||k>=1)return;
  for(var i=0;i<Math.ceil(a.drain/10);i++){
    var h=i*2+1,q=sat((a.drain-10*i)/10);
    place(g,b.x+sin(h)*(12+12*k),b.y-9+30*k*k-6*sin(k*pi+h),k*3+h,(1-k*k)*q);
    poly(g,ink,[-5,-2,0,-4,6,-2,4,2,-4,3]);
    poly(g,gold,[-4,-1,0,-3,5,-1,3,1,-3,2]);
    g.restore();
  }
}
// 앞바람이 걷히면 그 뒤를 따라 짧게 소나기가 내린다.
function shower(g,b,t){
  var q=sat((t-.26)/.75);if(!q||q>=1)return;
  place(g,b.x,b.y,0,1);g.globalAlpha*=sin(pi*q);
  for(var i=0;i<16;i++){
    var y=-53+95*((q*1.7+i*.39)%1),x=-52+103*((i*.56)%1)-y*.17;
    stroke(g,x,y,x-3,y+8+5*sin(i),0,1.6,mint,mist);
  }
  g.restore();
}
X.kind('stormbellows',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=foe(v,a),caster=M.visibleCaster(v,a);
  if(!w||!caster||p.t>=p.dur)return;
  var first=a.taps[0],b=a.end||first,small=M.compactCast(v);
  if(b&&b.x==null)return;
  if(v.calmN){
    if(!a.end&&p.L){
      place(g,a.x-9*a.s,a.y-19,0,.57);g.scale(a.s,1);pump(g,a,.5,true);g.restore();
    }
    return;
  }
  var age=v.gclk-(b?b.at:a.at);
  if(!p.L){
    if(a.end)skid(g,w,b,age,small);
    return;
  }
  var x=a.end?b.x:w.x*16+8,y=a.end?b.y:w.y*16+6;
  var ox=caster.x*16+8,oy=caster.y*16+6,angle=Math.atan2(y-oy,x-ox);
  if(first&&first.x!=null){
    var dt=v.gclk-first.at;
    if(first.hits.length){
      gust(g,first,dt,a.big,small);
      if(!a.big&&!small)shower(g,first,dt);
    }
    ox=first.ox;oy=first.oy;angle=first.angle;
  }
  if(!first||dt<.085){
    var k=first?1:sat(age/a.times[0]),z=first?.67*(1-ramp(dt/.085)):(.55+.45*out(k/.4))*(1-.33*ramp((k-.84)/.16));
    // 가로로 겨누면 어깨 위로, 세로로 겨누면 옆구리로 비켜 선다.
    var u=sat((k-.61)/.39),s=Math.abs(cos(angle))<.01?a.s:cos(angle)<0?-1:1;
    var lean=5+5*sin(pi*k)+7*ramp((k-.8)/.2)+(first?6*out(dt/.085):0),lift=(23+2*u)*s;
    var cx=ox-cos(angle)*lean+sin(angle)*lift,cy=oy-sin(angle)*lean-cos(angle)*lift;
    var turn=angle+s*(.13+.44*u),tipX=cx+23*z*cos(turn),tipY=cy+23*z*sin(turn);
    place(g,cx,cy,turn,z);g.scale(1,s);pump(g,a,k,small);g.restore();
    if(!first&&u>0){
      var reach=ramp(u)*.97;
      stroke(g,tipX,tipY,x*reach+tipX*(1-reach),y*reach+tipY*(1-reach),-4,9*u,sky,mist);
    }
  }
  if(b)impact(g,b,age,a.big&&a.end,small);
  if(a.big&&first){
    var q=a.end?age:sat(age/(a.times[1]-a.times[0]));
    thunder(g,a,x,y,q,a.end,small);
  }
  if(first&&first.x!=null)punch(g,first,dt,small);
  if(b&&!small)shards(g,a,b,age);
}});
// 바람이 빠져나간 뒤에는 흙덩이가 저마다 다른 높이에서 땅으로 돌아온다.
M.solo.allmight={floor:1,delay:.06,span:1,
  scene:function(g,p){
    var a=p.bellows,w=a&&a.source;
    if(!w||w.gone||a.cut||a.end||w.u.dead||w.u.veil)return;
    var k=p.h,s=a.s;
    for(var i=-1;i<=1;i+=2)stroke(g,p.x-s*24,p.y+i*8,p.x+s*7,p.y-4,i*(8+14*k),3,sea,mint);
  },
  draw:function(g,p,t,v){
    var a=p.bellows,b=a&&a.end;
    if(!b||!b.hits.length||b.x==null||!M.visibleCaster(v,a)||!foe(v,a)||M.compactCast(v))return;
    var q=out(t),fade=1-ramp((t-.54)/.46);
    place(g,b.x,b.y+7,0,1);g.globalAlpha*=fade;
    for(var s=-1;s<=1;s+=2){
      stroke(g,0,0,s*(14+58*q),-8,17*s,9*fade,sea,mist);
      stroke(g,s*10,-3,s*(9+51*q),-17,14*s,5*fade,mist,snow);
      for(var i=0;i<6;i++){
        var life=.63+.28*sin(i*1.9+s),r=sat(t/life);
        if(r>=1)continue;
        var height=9+31*life*life,z=s*(3+(15+i*9)*r),lift=4*height*r*(1-r);
        place(g,z,2-lift+i%2*7,s*(i+6*r),(1-i*.1)*(1-ramp((r-.82)/.18)));
        poly(g,ink,[-5,-1,-1,-4,4,-3,6,1,1,5,-4,3]);
        poly(g,rust,[-4,-1,-1,-3,3,-2,4,0,1,4,-3,2]);
        poly(g,sun,[-4,-1,-1,-3,3,-2,1,0,-2,1]);
        g.restore();
      }
    }
    g.restore();
  }
};
})(DS);
