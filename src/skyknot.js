// 달리던 강아지가 물고 온 막대를 두 팔 사이에 끼우면 빛줄기가 열린다.
// 강아지가 달리는 길과 유인으로 물러나는 주인의 길은 다르다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,poly=P.poly,place=P.place,oval=P.oval,stroke=P.stroke;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#161428',navy='#232757',slate='#4d5da4',blue='#2356cc',sky='#33abff',ice='#7ef9ff',
    fur='#fffcf0',gray='#b1c3ed',white='#ffffff',rose='#ff7685',red='#f02b39',
    wine='#861534',orange='#ff851f',gold='#ffd12d',sun='#fff69f',leaf='#108269',lime='#8dfa80';
function read(c,ev,i){
  var a=c.sky,b=M.readVolley(c,ev,i,knot),v=c.V;
  if(!b)return;
  if(a.end){
    var ids=ev[i].ids||[];
    while(++i<ev.length){
      var e=ev[i];if(M.beatBoundary(e.t))break;
      if(e.id!==a.id)continue;
      if(e.t==='leap'&&(e.dash||e.back))a.land={x:e.x*16+8,y:e.y*16+12,back:!!e.back};
      if(e.t==='taunt')M.readTaunt(c,e,ids);
    }
    a.slow=Object.keys(a.tags);
    M.wearLinked(c,a.slow,'snare',baton);
  }
  if(!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  if(!a.end){
    if(a.big&&a.taps.length===3)c.sfx('charge');
    else c.sfx(a.taps.length>3?'hf_laser':'step');
    return;
  }
  c.boom(a.big?'thunder':'boom').shake(a.big?.45:.3).stop(a.big?.09:.06);
  if(v.calmN)return;
  var h=b.hits[Math.floor(b.hits.length/2)];
  c.light(h.x/16-.5,h.y/16-.375,a.big?49:36,a.big?ice:sun,.75,.42);
  if(!M.compactCast(v)){
    c.flash(a.big?ice:fur,a.big?.09:.06);
    if(a.big)c.wash(blue,.09,.7);
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('jjangi',big),{guest:'jjangi',tier:big?5:4,own:1,cancel:M.cancelCast,
    motion:big?'막대를 끼워 두 팔 사이로 빛줄기 쏘기':'흰 강아지가 달려와 구름처럼 튀어 오르기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.58).castPose(gold).sfx('leap');
      var a=M.bindBreach(c,'sky',big,read);
      a.s=a.dx||(c.u.face<0?-1:1);a.slow=[];a.calls=[];
      if(!c.on&&!a.tiles.some(function(z){return c.vis(z[0],z[1]);}))return;
      M.windup(c,big?'back':'hop',big?a.times[2]:a.times[1],4);
      c.fx('skyknot',{a:a,L:0,dur:c.e.dur+1.22});
      c.fx('skyknot',{a:a,L:1,dur:c.e.dur+1.19});
    }
  });
});
function spark(g,x,y,z,c){
  place(g,x,y,0,z);poly(g,c,[-1,0,-.24,-.2,0,-1.4,.23,-.2,1,0,.23,.2,0,1.4,-.24,.2]);
  g.fillStyle=white;g.fillRect(-.21,-.26,.42,.52);g.restore();
}
function stick(g,x,y,q,z,lit){
  place(g,x,y,q,z);
  poly(g,ink,[-17,-2,-14,-3,12,-3,16,-2,19,0,16,2,13,3,-14,3,-17,2]);
  poly(g,lit?blue:leaf,[-16,-1,-14,-2,14,-2,17,0,14,2,-15,2]);
  poly(g,lit?ice:lime,[-15,-2,13,-2,16,0,-15,0]);
  poly(g,gold,[-13,-2,-9,-2,-9,2,-13,2]);poly(g,gold,[9,-2,13,-2,13,2,9,2]);
  g.fillStyle=white;g.fillRect(11,-2,2,2);
  g.restore();
}
// 앞발이 땅에 닿을 때 뒤꿈치가 차오른다. 몸은 달리다 한 번 말리고 발과 귀가 뒤늦게 접힌다.
function pup(g,x,y,s,z,ph,roll,light,small){
  var reach=cos(ph),tuck=sin(ph),bend=1-roll;
  place(g,x,y,s*(.073*tuck+roll*5.94),z);g.scale(s,1);
  var face=14-6*roll,chin=-8+5*roll;
  place(g,-14+4*roll,-1,.43*tuck-.4*roll,1);
  poly(g,ink,[5,4,-7,3,-15,-3,-19,-12,-15,-17,-9,-18,-11,-12,-6,-9,3,-8]);
  poly(g,gray,[4,2,-6,1,-14,-4,-17,-11,-14,-15,-11,-16,-13,-11,-6,-7,3,-6]);
  poly(g,fur,[3,0,-6,-1,-13,-5,-16,-12,-12,-15,-13,-11,-6,-7,3,-6]);g.restore();
  function paws(front){
    for(var k=-1;k<=1;k+=2){
      var step=reach*front*k,dx=(step*8+k*4)*bend,dy=Math.max(0,k*front*tuck)*5*bend;
      place(g,k*(10-5*roll),4,0,1);
      poly(g,ink,[-5,-4,4,-3,dx+3,7-dy,dx+5,9-dy,dx+4,13-dy,dx-3,13-dy,dx-5,9-dy]);
      poly(g,front>0?fur:gray,[-3,-4,3,-3,dx+2,8-dy,dx+4,9-dy,dx+3,11-dy,dx-3,11-dy,dx-3,8-dy]);
      if(front>0)poly(g,gray,[dx-3,9-dy,dx+2,10-dy,dx+3,11-dy,dx-3,11-dy]);
      g.restore();
    }
  }
  paws(-1);
  poly(g,ink,[-20,-2,-17,-11,-10,-13,-7,-15,9,-14,17,-9,19,0,14,9,6,12,-13,10]);
  poly(g,gray,[-18,-2,-16,-9,-10,-11,-6,-13,8,-12,16,-8,17,0,13,8,5,10,-12,8]);
  poly(g,fur,[-17,-3,-15,-9,-10,-11,-6,-13,9,-12,16,-8,16,2,9,6,-5,4,-12,6]);
  paws(1);
  // 바람에 풀리는 두 갈래 목도리
  if(!small){
    stroke(g,8,-7,-40,-14+4*tuck,7*reach,8,wine,red);
    stroke(g,6,-5,-31,-21+3*reach,8*tuck,6,red,gold);
  }
  poly(g,wine,[2,-7,20,-8,24,-3,21,1,6,0]);
  poly(g,red,[4,-6,20,-7,22,-3,20,-1,6,-2]);
  oval(g,17,0,3.5,3.4,ink);oval(g,17,-.6,2.5,2.5,gold);
  place(g,face,chin,.08*reach,1);
  for(var j=-1;j<=1;j+=2){
    place(g,6*j,-10,j*.28+.2*tuck,1);
    poly(g,ink,[-5,3,-4,-7,0,-14,5,-9,6,5]);poly(g,gray,[-3,2,-3,-6,0,-11,3,-8,4,3]);
    poly(g,j===1?rose:slate,[-2,0,0,-8,3,1]);g.restore();
  }
  poly(g,ink,[-14,0,-13,-10,-6,-15,7,-15,13,-10,14,-4,19,-3,19,2,15,7,3,9,-9,6]);
  poly(g,gray,[-12,0,-11,-9,-6,-13,7,-13,12,-9,13,-3,17,-2,17,2,14,5,3,7,-8,5]);
  poly(g,white,[-11,-3,-10,-10,-5,-13,7,-13,12,-8,12,-3,17,-2,17,2,11,5,-3,3]);
  poly(g,ink,[-11,-8,-4,-10,8,-9,13,-10,13,-5,8,-2,4,-4,-1,-2,-8,-3]);
  poly(g,light?sky:blue,[-10,-7,-3,-9,8,-8,12,-9,11,-6,8,-4,4,-6,-1,-4,-7,-5]);
  poly(g,ice,[-7,-7,-3,-8,-5,-5,-8,-5]);poly(g,white,[8,-7,11,-8,9,-6]);
  oval(g,16,-2,3,2.4,ink);
  if(!light)stick(g,13,5,.1+.11*tuck,.85,false);
  else {poly(g,wine,[6,2,14,1,11,7,7,6]);poly(g,rose,[8,4,13,3,11,8,8,7]);spark(g,0,-7,3.1,ice);}
  g.restore();g.restore();
}
function cloud(g,x,y,r){
  place(g,x,y,0,r);
  poly(g,gray,[-11,2,-9,-2,-6,-3,-4,-7,2,-8,7,-5,7,-3,11,-2,12,2,7,6,-7,5]);
  poly(g,fur,[-10,1,-8,-2,-5,-2,-3,-6,2,-7,6,-5,6,-2,10,-1,11,2,6,4,-6,3]);
  poly(g,white,[-5,-2,-3,-6,2,-7,6,-5,5,-3,1,-5]);g.restore();
}
function clouds(g,a,d,small){
  if(d<0||d>.87)return;
  var q=out(d/.36),n=small?5:9,k=1-ramp((d-.22)/.65),reach=a.len*(a.big?.72:.64);
  for(var j=0;j<n;j++){
    var r=2*pi*j/n+.2,x=a.x+a.dx*reach+cos(r)*40*q,y=a.y+a.dy*reach+sin(r)*20*q;
    cloud(g,x,y+4-12*d,(.68+.51*(j%2))*k);
    if(!small)spark(g,x+6*cos(r),y-6-18*d,4*k,j%2?ice:gold);
  }
}
// 양쪽 빛살을 쏘는 팔은 한 축에서 어긋나게 열렸다가 막대 하나로 맞물린다.
function relay(g,x,y,s,u,t,k,small,loaded){
  place(g,x,y,0,u);g.scale(s,1);
  // 등 뒤에서 두 갈래의 쇠팔이 펴진다. 막대가 꽂히면 축이 뒤로 밀린다.
  for(var j=-1;j<=1;j+=2){
    var elbow=12+8*u,top=-6-10*u+5*k;
    g.save();g.scale(j,1);
    stroke(g,2,26,elbow,6,6,7,ink,slate);
    stroke(g,4,25,elbow,6,6,3,navy,sky);
    oval(g,elbow,6,6,6,ink);oval(g,elbow,6,4,4,orange);
    oval(g,elbow,6,2,2,sun);
    place(g,elbow,6,.19*(1-u)-.22*k,1);
    poly(g,ink,[-5,-3,-6,-14,12,top-5,9,-2,3,-1]);
    poly(g,blue,[-3,-4,-4,-13,10,top-3,7,-4,2,-2]);
    poly(g,sky,[-3,-9,-4,-13,10,top-3,7,-10]);
    poly(g,ice,[-3,-12,9,top-3,3,top+1]);
    g.restore();g.restore();
  }
  for(j=-1;j<=1;j+=2){
    place(g,0,0,j*(.76-.46*(1-u)+k*.14),1);
    poly(g,ink,[-22,-5,17,-5,26,-3,31,1,26,5,-21,5,-27,1]);
    poly(g,slate,[-21,-4,16,-4,26,-2,29,1,25,3,-21,3,-24,1]);
    poly(g,j<0?gold:sky,[-21,-2,11,-3,27,0,11,2,-21,2]);
    poly(g,white,[-19,-2,11,-3,20,-1,-20,0]);g.restore();
  }
  oval(g,0,0,13,13,ink);oval(g,0,0,11,11,orange);oval(g,0,0,9,9,sun);oval(g,0,0,8,8,navy);
  if(loaded)stick(g,0,0,-.18,1,true);
  spark(g,0,0,6+6*k,ice);
  if(!small)for(j=0;j<4;j++){
    var r=pi*j*.5+t*5;
    spark(g,cos(r)*16,sin(r)*16,2+2*k,j%2?gold:white);
  }
  g.restore();
}
function beam(g,a,x,y,t,age,small,still){
  var n=a.taps.length,last=a.end,b=a.taps[n-1],k=!b?0:still?.65:1-ramp(age/.23);
  var fade=last&&!still?1-ramp((age-.17)/.48):1;
  if(!fade)return;
  var u=still?1:out((t-.55)/.53);
  if(!u)return;
  y+=still?0:6*(1-u)+3*k;
  var dx=a.x+a.len*a.dx-x,dy=a.y+a.len*a.dy-y,r=Math.atan2(dy,dx);
  var d=Math.hypot(dx,dy),spread=last?18:3+2*Math.max(0,n-4);
  g.save();g.globalAlpha*=fade;
  // 두 번째 박자에 던진 막대가 홈에 닿아야 빛을 쏜다. 닿기 전에는 빈 홈이 보인다.
  relay(g,x,y,a.s,u,t,k,small,still||n>=2&&t+a.at-a.taps[1].at>=.49&&(!last||age<.29));
  if(n>=4){
    place(g,x,y,r,1);
    var l=(d+8)*(still?1:out((t-a.times[3]+.03)/.14)),w=spread*(1+.21*k)*fade;
    poly(g,blue,[0,0,l*.75,-w*1.3,l,-w*.84,l+9,0,l,w*.84,l*.75,w*1.3]);
    poly(g,sky,[0,-1,l,-w,l+8,0,l,w,0,1]);
    poly(g,ice,[0,-1,l*.9,-w*.84,l+6,0,l*.9,w*.84,0,1]);
    poly(g,white,[0,-1,l,-w*.54,l+6,0,l,w*.54,0,1]);
    for(var i=0;i<(small?3:5);i++){
      var h=(i+(still?.4:t*5%1))/(small?3:5),z=h*l,e=w*.7*h;
      poly(g,gold,[z-5,-e,z,-e,z+8,0,z,e,z-5,e,z+3,0]);
    }
    if(!small)for(var s=-1;s<=1;s+=2)
      stroke(g,0,0,l,s*w*1.35,s*(12+k*16),3+3*k,blue,ice);
    g.restore();
  }
  g.restore();
}
function floor(g,a,t,d,small,still){
  var u=still?1:out((t+.02)/.42),k=a.end&&!still?1-ramp((d-.35)/.79):1;
  if(!k)return;
  g.save();g.globalAlpha*=k;
  var l=u*a.len;
  stroke(g,a.x,a.y+6,a.x+l*a.dx,a.y+6+l*a.dy,0,8,navy,a.big?ice:gold);
  if(!small)for(var j=0;j<a.tiles.length&&j*16<l;j++){
    var z=a.tiles[j],h=(j%2?3:-3);
    place(g,z[0]*16+8-a.dy*h,z[1]*16+12+a.dx*h,a.angle,.85);
    oval(g,-1,0,2,2.5,fur);oval(g,2.3,0,1,1,fur);oval(g,1.3,-2.7,.9,.9,fur);oval(g,1.3,2.7,.9,.9,fur);
    g.restore();
  }
  if(a.end){
    if(a.land){
      var f=still?1:out(d/.32),x=a.x+f*(a.land.x-a.x),y=a.y+6+f*(a.land.y-a.y-6);
      stroke(g,a.x,a.y+6,x,y,5,5,a.land.back?red:blue,gold);
      oval(g,x,y,7,2,sun);
    }
    for(j=0;j<a.end.push.length;j++){
      var p=a.end.push[j];stroke(g,p.x,p.y,p.x+p.dx,p.y+p.dy,1,4,blue,ice);
    }
  }
  g.restore();
}
X.kind('skyknot',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;
  if(!M.visibleCaster(v,a)||p.t>=p.dur)return;
  var still=v.calmN,small=M.compactCast(v),n=a.taps.length,b=a.taps[n-1];
  var t=still?0:v.gclk-a.at,d=b?v.gclk-b.at:0;
  if(!p.L){floor(g,a,t,d,small,still);return;}
  var run=still?.32:sat(t/(a.big?.78:.49)),dist=.68*a.len*run;
  var x=a.x+dist*a.dx,y=a.y+dist*a.dy,sign=a.s;
  var turn=a.big||still||!a.end?0:sat((d-.13)/.59);
  var vanish=still?0:a.big?ramp((t-.56)/.28):a.end?ramp((d-.59)/.38):0;
  if(a.big)beam(g,a,a.x-5*sign,a.y-28,t,d,small,still);
  if(!still&&a.end&&a.end.hits.length)clouds(g,a,d-(a.big?.11:.17),small);
  if(vanish<1){
    var leap=still?1:Math.abs(sin(run*pi*2.7)),z=still?.62:.79+.12*leap-.19*turn;
    g.save();g.globalAlpha*=1-vanish;
    if(!small&&!turn)for(var i=1;i<=3;i++)
      cloud(g,x-a.dx*(12*i+9),y+5-a.dy*(12*i+9)-i,.86-.16*i);
    pup(g,x-6*sign,y-8-6*leap-29*sin(pi*turn),sign,z,still?0:run*15,turn,a.big&&n>=2,small);
    g.restore();
  }
  if(a.big&&!still&&n>=2&&t+a.at-a.taps[1].at<.49){
    var q=ramp((t-a.taps[1].at+a.at)/.49);
    stick(g,x+(a.x-5*sign-x)*q+17*sign*(1-q),y-14+(a.y-y-14)*q-26*sin(pi*q),q*pi*2-.18,1,true);
  }
  if(!b||still||d>.23)return;
  var force=1-ramp(d/.23);
  for(i=0;i<b.hits.length;i++){
    var h=b.hits[i],w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    spark(g,h.x,h.y,force*(a.end?10:5),a.big?ice:gold);
  }
  for(i=0;i<b.blocks.length;i++){h=b.blocks[i];spark(g,h.x,h.y,3*force,sky);}
}});
M.solo.jjangi={floor:0,delay:.035,span:1.06,
  scene:function(g,p){
    var a=p.sky,w=a&&a.source;if(!w||w.gone||a.cut||a.end||w.u.veil||w.u.dead)return;
    stroke(g,a.x-9*a.dy,a.y+6+9*a.dx,a.x+9*a.dy,a.y+6-9*a.dx,7,3,red,gold);
  },
  draw:function(g,p,t,v){
    var a=p.sky,w=a&&M.visibleCaster(v,a);
    if(!w||!a.end||M.compactCast(v))return;
    var k=ramp((t-.24)/.71);if(!k||k===1)return;
    var x=a.x-5*a.s,y=a.y-28;
    var hand=M.worn(v,w);
    if(!hand||hand.a!==a)return;
    stick(g,x+(w.x*16+8-x)*k,y+(w.y*16+4-y)*k-17*sin(pi*k),-k*2*pi-.18,1-.67*k,true);
  }
};
function stepOf(w,v,step){
  return {foot:v.calmN?0:step===1?1:step===2?-1:0,jab:v.calmN||!w.lunge?0:sin(pi*sat(w.lunge.t)),
    hit:v.calmN||!w.hit?0:sin(pi*sat(w.hit.t))};
}
function baton(g,a,w,v,front,name,pose,step){
  var m=stepOf(w,v,step),hand=M.wrist(a,name,v.calmN?'':pose);
  var angle=hand.angle-.8+.22*m.foot+m.jab*.85-.5*m.hit;
  if(!front){
    // 각성하면 둔화보다 도발이 먼저 풀린다. 목도리를 먼저 거두고 막대는 계속 쥔다.
    if(!M.taunting(a,w,v))return;
    var wave=v.calmN?0:sin(7*v.gclk);
    stroke(g,1,-7,-13-5*m.jab,-8+2*wave-m.foot,3*m.hit-5,3,wine,red);
    return;
  }
  if(a.big&&!M.compactCast(v)&&v.gclk-a.end.at<.98)return;
  place(g,hand.x+m.jab*6-m.hit,hand.y+.92*m.foot-2*m.hit,angle,hand.z);
  stick(g,1,0,0,.4,a.big);
  if(m.jab)stroke(g,2,1,17,0,5,5*m.jab,a.big?blue:orange,white);
  spark(g,7.5,0,2.5+2*m.jab,a.big?ice:gold);g.restore();
}
function knot(g,a,w,v,front,name,pose,step){
  var m=stepOf(w,v,step),t=v.calmN?0:v.gclk-a.end.at;
  place(g,1.5*m.foot-m.hit,-1.35-.6*m.foot-m.hit,.45*m.jab-.23*m.hit,1);
  stroke(g,-8,0,8,0,2,3,ink,a.big?sky:lime);
  var x=3*cos(4*t)+2*m.jab;
  for(var s=-1;s<=1;s+=2){
    place(g,x,0,s*(.32+m.hit),1);g.scale(s,1);
    poly(g,wine,[0,0,5,-3,4,0,5,3,0,1]);poly(g,red,[0,0,4,-2,3,0,4,2]);g.restore();
  }
  oval(g,x,0,1.6,1.6,gold);g.restore();
}
})(DS);
