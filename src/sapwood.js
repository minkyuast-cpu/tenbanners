// 뿌리를 나누는 나무. 회복이 끊겨도 첫 박자에 받은 방어는 각 동료의 몸에 남는다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,oval=P.oval,place=P.place,stroke=P.stroke,out=P.out,ramp=P.ramp;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,ink='#21192c',wood='#824131',amber='#d57838',sand='#ffb959';
var deep='#0d4043',fir='#117348',grass='#45b847',lime='#abef4e',light='#fff89c',white='#fffbe9',rose='#fa6584';
function read(c,ev,i){
  var v=c.V,a=c.sapwood,e=ev[i],b={at:v.gclk,heal:[],clean:[],sun:[]};
  a.pulses.push(b);
  if(e.last)a.end=b.at;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(e.ids&&e.ids.indexOf(h.id)<0)continue;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side!==c.u.side)continue;
    if(h.t==='heal'&&h.v>0&&!h.drain)b.heal.push({id:h.id,hp:h.v});
    if(h.t==='cleanse')b.clean.push(h.id);
    if(h.t==='gauge'&&h.by===a.id&&h.v>0)b.sun.push(h.id);
    if(h.t==='buff'&&h.s==='def'&&h.p>0&&!w.u.dead){
      var d=w.u.buffs.def;
      if(!d||d.p!==h.p||d.t<=0)continue;
      w.bark={epoch:v.wearEpoch,a:a,def:d,p:d.p,at:b.at,keep:keep,draw:guard};
      a.gifts[h.id]=d;
    }
  }
  if(b.heal.length)c.sfx('heal');
  if(e.last)c.boom('holy');
}
function keep(a,w){
  var r=w.bark;
  return w.u.buffs.def===r.def&&r.def.t>0&&r.def.p===r.p;
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('grut',big),{guest:'grut',own:1,tier:big?5:4,
    motion:big?'큰 나무를 길러 다섯 번 꽃 피우기':'도토리를 깨워 두 번 새잎 틔우기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.65:.45).castPose(lime).sfx('guard');
      var v=c.V,x=c.ux*16+8,y=c.uy*16+14;
      // 가까운 동료와 화면 끝을 피해 수관을 편다. 시전자와 가지는 서로 다른 층에 둔다.
      var left=x-v.cam.x,right=v.W/v.k-left,top=y-v.cam.y,dx=0;
      for(var k in v.vu){
        var w=v.vu[k];
        if(!w.gone&&!w.u.dead&&w.u.side===c.u.side)dx+=w.x-c.ux;
      }
      var s=left<68?1:right<68?-1:dx?dx>0?-1:1:c.u.face<0?1:-1;
      var z=Math.min(1,Math.max(.48,(top-3)/(big?72:55)),Math.max(.45,((s>0?right:left)-3)/(big?86:78)));
      var a=M.bindCast(c,'sapwood',read,{big:big,x:x,y:y,s:s,z:z,reach:big?46:51,pulses:[],gifts:Object.create(null)});
      if(c.on||c.tiles.some(function(u){return c.vis(u[0],u[1]);})){
        c.fx('wi_guest_grut',{a:a,dur:c.e.dur+.93});
        c.fx('sapling',{a:a,dur:c.e.dur+.71});
      }
    },cancel:M.cancelCast
  });
});
// 톱니가 난 잎. 잎맥을 중심으로 서로 다른 초록을 놓는다.
function leaf(g,x,y,r,z,pale,small){
  place(g,x,y,r,z);
  poly(g,deep,[-1,1,-6,-5,-4,-5,-7,-10,-5,-10,-4,-14,0,-19,4,-15,5,-10,7,-11,5,-6,6,-6,1,1]);
  poly(g,pale?lime:grass,[0,0,-4,-4,-2,-4,-5,-9,-4,-9,-3,-13,0,-17,3,-14,4,-8,5,-9,3,-5,4,-5]);
  poly(g,pale?grass:fir,[0,0,0,-16,3,-13,4,-8,5,-9,3,-5,4,-5]);
  if(!small){
    poly(g,light,[0,0,-1,-7,-4,-10,-1,-9,0,-16,1,-10,3,-12,1,-8]);
    poly(g,white,[-3,-11,-3,-14,0,-17]);
  }
  g.restore();
}
// 도토리의 단단한 깍정이와 광택. 끝을 위로 세우고 양쪽 조각이 따로 벌어진다.
function nut(g,x,y,split,z,small){
  for(var i=-1;i<=1;i+=2){
    place(g,x+i*2*split,y,i*.67*split,z);g.scale(i,1);
    poly(g,ink,[-.1,1,7,0,11,-4,10,-9,8,-10,7,-17,4,-21,0,-25]);
    poly(g,amber,[-.1,-4,8,-6,6,-16,4,-19,0,-22]);
    poly(g,sand,[0,-8,4,-10,5,-16,0,-22]);
    poly(g,light,[.5,-11,3,-15,2,-18,0,-20]);
    poly(g,wood,[0,-1,7,-2,9,-5,8,-9,0,-7]);
    poly(g,sand,[0,-6,8,-9,8,-7,0,-5]);
    g.fillStyle=light;g.fillRect(2,-4,2,1.5);
    if(!small)poly(g,amber,[5,-4,6,-6,8,-5,6,-3]);
    g.restore();
  }
}
// 나무껍질이 양쪽 어깨를 덮고, 맞을 때 잠깐 오므린다. 고요한 화면에도 남는 방어다.
function guard(g,a,w,v,front){
  var q=v.calmN?0:w.hit?sin(pi*w.hit.t):0,grow=v.calmN?1:.55+.45*out((v.gclk-w.bark.at)/.26);
  for(var i=-1;i<=1;i+=2){
    place(g,i*(4-q),-5,i*.22*q,grow);g.scale(i,1);
    if(!front)leaf(g,1,1,.66-.45*q,a.big?.53:.41,a.big,true);
    else{
      poly(g,ink,[-2,-1,0,-3,4,-2,3,2,0,4,-1,2]);
      poly(g,wood,[-1,-1,0,-2,3,-1,2,2,0,3]);
      poly(g,amber,[-1,-1,0,-2,3,-1,1,2]);
      poly(g,a.big?light:lime,[-1,-1,0,-2,3,-1,2,0]);
    }
    g.restore();
  }
}
function flower(g,x,y,z,r,small){
  place(g,x,y,r,z);
  if(!small){
    for(var j=0;j<5;j++){
      poly(g,rose,[-1,0,-4,-4,-3,-7,0,-6,3,-7,4,-4,1,0]);
      poly(g,white,[-1,-1,-3,-4,-2,-6,0,-4,2,-6,3,-4,1,-1]);
      g.rotate(pi*.4);
    }
  }else poly(g,white,[-5,-2,-2,-2,-2,-5,2,-5,2,-2,5,-2,5,2,2,2,2,5,-2,5,-2,2,-5,2]);
  oval(g,0,0,2.6,2.6,amber);oval(g,-.45,-.5,1.7,1.8,light);
  g.restore();
}
// 겹겹이 지는 그늘과 바깥의 햇잎. 꽃이 하나씩 열릴 때 잎도 들썩인다.
function crown(g,x,y,r,z,b,now,t,small,still){
  var open=b?still?1:out((now-b.at)/.34):0;
  place(g,x,y,r,z*(1+.115*sin(pi*open)));
  poly(g,deep,[-19,-3,-14,-5,-16,-9,-9,-12,-8,-16,0,-15,6,-19,11,-14,16,-13,15,-9,21,-7,18,-2,20,2,14,3,13,7,7,6,3,10,-5,7,-12,7,-11,4,-18,3]);
  poly(g,fir,[-17,-2,-12,-6,-14,-8,-7,-12,-6,-14,1,-13,6,-17,10,-12,14,-12,12,-8,18,-6,16,-2,17,0,11,1,10,4,5,3,1,7,-6,4,-11,5,-9,1]);
  poly(g,grass,[-17,-3,-11,-5,-14,-8,-6,-11,-6,-14,0,-13,6,-17,9,-12,13,-11,11,-9,16,-5,10,-4,9,-1,2,-3,-2,0,-7,-4]);
  poly(g,lime,[-14,-8,-6,-11,-6,-14,0,-13,6,-17,9,-12,13,-11,7,-9,5,-11,0,-8,-3,-10,-7,-7]);
  if(!small){
    for(var i=0;i<6;i++){
      var h=i*5-14,k=(i%3)*3-7;
      poly(g,i%2?grass:light,[h,k,h-2,k-3,h+2,k-2,h+3,k-4,h+3,k-1]);
    }
    leaf(g,9,-5,1.46+.15*sin(t*6),.58,true,true);
    leaf(g,-7,1,-1.91,.52,false,true);
  }
  if(open>0){
    flower(g,0,-2,open,open*.63,small);
    if(!small){
      flower(g,10,-7,.39*open,.55,false);
      flower(g,-10,1,.29*open,-.25,false);
    }
  }
  g.restore();
}
// 줄기의 옹이와 여러 번 갈라지는 껍질. 가지마다 실제 회복 박자를 하나씩 맡는다.
var limbs=[[-21,-36,-.38,.82],[17,-42,.22,.86],[0,-52,0,.95],[-4,-30,.22,.87],[13,-28,.16,.68]];
function tree(g,a,v,t,small,still){
  var up=still?1:out(t/.66);
  place(g,a.reach,0,0,1);g.scale(.5+.5*up,up);
  poly(g,ink,[-21,3,-10,-5,-5,-22,-13,-29,-20,-30,-26,-43,-10,-36,-6,-39,-8,-51,3,-58,8,-44,21,-50,17,-32,11,-26,7,-16,11,-3,23,4,6,2,-2,5,-7,1]);
  poly(g,wood,[-19,2,-8,-5,-3,-22,-12,-31,-20,-33,-23,-40,-5,-33,-6,-49,2,-54,5,-39,18,-46,16,-34,8,-27,5,-16,9,-3,19,2,5,0,-2,3,-7,-1]);
  poly(g,amber,[-17,2,-8,-4,-3,-19,0,-15,-1,-6,-6,-2]);
  poly(g,sand,[-6,-3,-3,-14,-3,-7,-1,-9,-1,-6]);
  poly(g,amber,[-19,-35,-9,-31,-2,-23,-1,-19,3,-24,-2,-33,-3,-44,-5,-34,-4,-30]);
  poly(g,sand,[-13,-31,-4,-28,-1,-22,-5,-26]);
  poly(g,amber,[1,-16,9,-33,15,-39,6,-26,4,-16,7,-2,3,0]);
  if(!small){
    poly(g,ink,[-3,-15,0,-20,3,-16,1,-9]);
    poly(g,light,[-1,-15,0,-18,1,-15,0,-12]);
    poly(g,ink,[3,-9,5,-6,4,-8,7,-1,3,-4]);
    stroke(g,-6,0,0,-11,-4,1.3,sand,light);
    leaf(g,6,-2,.72,.79,true,false);
    leaf(g,-8,-3,-1.11,.68,false,false);
  }
  for(var i=0;i<limbs.length;i++){
    var q=limbs[i],z=still?1:out((t-.045*i)/.51);
    if(z>0)crown(g,q[0],q[1],q[2]+sin(t*3+i)*.046,q[3]*z,a.pulses[i],v.gclk,t+i,small,still);
  }
  g.restore();
}
// 첫 회복 때 껍질을 가르고, 다음 회복에 두 번째 잎이 열린다.
function shoot(g,a,v,t,small,still){
  var up=still?1:out((t+.04)/.3),b=a.pulses[1],bloom=!b?0:still?1:out((v.gclk-b.at)/.25);
  var crack=still?1:ramp((t-.08)/.47);
  place(g,a.reach,0,0,up);
  if(crack>0){
    var h=(24+9*bloom)*crack;
    stroke(g,0,-3,0,-h,-6,5,deep,grass);stroke(g,0,-3,0,-h,-5,2,lime,light);
    leaf(g,-1,-h,.84+.15*sin(t*5),1.29*crack,true,small);
    leaf(g,-3,-h+6,-1.21+.14*sin(t*4),.94*crack,false,small);
    if(bloom){
      leaf(g,0,-h,-.46,1.1*bloom,true,small);
      flower(g,0,-h,bloom*.89,t*.72,small);
    }
  }
  nut(g,0,0,crack,1.14,small);
  g.restore();
}
function visible(v,id){
  var w=v.vu[id];
  if(w&&!w.gone&&!w.u.dead&&!w.u.veil&&v.onScreen(w.x,w.y))return w;
}
// 목질부를 따라 움직이는 수액. 가지 끝은 시전 때 있던 칸 대신 동료의 현재 발밑을 따른다.
function root(g,x,y,u,h,t,small,still){
  var len=Math.sqrt(x*x+y*y);if(len<2)return;
  place(g,0,0,Math.atan2(y,x),1);
  var dx=len*u,bow=h*Math.min(len*.31,14);
  stroke(g,0,0,dx,0,bow,6,ink,wood);
  stroke(g,0,0,dx,0,bow-1,3.9,wood,amber);
  stroke(g,0,0,dx,0,bow-2,1.7,grass,lime);
  if(!small)leaf(g,.68*dx,.43*bow,h*1.23,.65,true,true);
  if(!still){
    var j=out(t/.38),ax=j*dx,ay=2*j*(1-j)*bow;
    oval(g,ax,ay,3.4,1.9,light);oval(g,ax,ay,1.9,1.2,white);
  }
  g.restore();
}
X.kind('wi_guest_grut',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;
  if(!a){nut(g,x,y,p.still?.8:ramp(f*2),p.up?1:.8,p.lean);return;}
  if(a.cut)return;
  var small=M.compact(v),still=v.calmN,t=still?0:v.gclk-a.at,tail=a.end==null?0:v.gclk-a.end;
  if(tail>.86)return;
  var beat=a.pulses[a.pulses.length-1],age=beat?v.gclk-beat.at:0,go=still?1:out((t+.04)/.35);
  place(g,a.x,a.y,0,1);g.scale(a.s,1);
  g.globalAlpha*=1-ramp((tail-.19)/.67);
  var n=0;
  for(var id in a.gifts){
    var w=visible(v,id);
    if(!w||w.u.buffs.def!==a.gifts[id]||w.u.id===a.id)continue;
    root(g,(w.x*16+8-a.x)*a.s,w.y*16+14-a.y,go,w.y*16+14<a.y?-2.5:2.5,age,small,still);
    if(++n>=(small?4:10))break;
  }
  g.scale(a.z,a.z);
  oval(g,a.reach,2,23*go,5*go,deep);
  root(g,a.reach,0,go,2.5,age,small,still);
  if(a.big)tree(g,a,v,t,small,still);
  else shoot(g,a,v,t,small,still);
  g.restore();
}});
// 회복을 받은 자리에서 열리는 꽃. 씻겨 나간 상태가 있을 때만 푸른 방울이 짙은 껍질을 벗는다.
X.kind('sapling',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v),still=v.calmN;
  for(var i=a.pulses.length-1;i>=0;i--){
    var b=a.pulses[i],age=v.gclk-b.at;
    if(age>.6)break;
    var u=still?.58:out((age+.03)/.53),s=(i%2?-1:1)*a.s,w,j;
    g.save();g.globalAlpha*=1-ramp((age-.29)/.31);
    for(j=0;j<b.heal.length;j++){
      w=visible(v,b.heal[j].id);if(!w)continue;
      place(g,w.x*16+8,w.y*16+13,0,1);g.scale(s,1);
      var h=4+10*u,r=8+4*sin(u*pi);
      leaf(g,5,1,.3+u,.72,false,true);
      if(!small){
        leaf(g,6,-1,.17+.44*u,.8,true,false);
        stroke(g,5,1,r,-h,4,2,lime,white);
      }
      flower(g,r,-h,.36+.39*u,u,small);
      g.restore();
    }
    for(j=0;j<b.clean.length;j++){
      w=visible(v,b.clean[j]);if(!w)continue;
      place(g,w.x*16+8-10*s,w.y*16+6-12*u,0,1);
      poly(g,'#6bedff',[-4,0,0,-7,4,0,2,3,-2,3]);
      poly(g,white,[-2,0,0,-6,0,2]);
      for(var h0=-1;h0<=1;h0+=2){
        place(g,h0*6*u,6*u,u*h0,1-u);
        poly(g,'#64419b',[-4,0,-2,-4,3,0,1,3]);g.restore();
      }
      g.restore();
    }
    if(!small)for(j=0;j<b.sun.length;j++){
      w=visible(v,b.sun[j]);if(!w)continue;
      place(g,w.x*16+8,w.y*16+12,0,1);
      stroke(g,-12,-5,1,0,5,2.5,sand,white);
      stroke(g,1,0,12,-5,5,2.5,sand,white);
      g.restore();
    }
    g.restore();
  }
}});
// 가지 위에 모인 씨앗이 마지막 회복을 마치고 나서 떨어진다.
M.solo.grut={floor:1,delay:.03,span:.9,
  scene:function(g,p){
    var a=p.sapwood;if(!a||a.cut||p.landed)return;
    var u=out(p.t/.28);
    leaf(g,p.x-6,p.y+6,-.95,.53*u,true,true);
    leaf(g,p.x+6,p.y+6,.95,.53*u,false,true);
  },
  draw:function(g,p,t,v){
    var a=p.sapwood;if(!a||a.cut||a.end==null||!visible(v,a.id))return;
    place(g,a.x,a.y,0,a.z);g.scale(a.s,1);
    for(var j=0;j<9;j++){
      var z=(j*3%11),u=ramp((t-.016*z)/.8);
      var x=a.reach-20+4*z+11*sin(u*5+j),y=-42+4*(j%4)+u*41;
      place(g,x,y,u*7+j,.7);
      poly(g,j%2?rose:light,[0,-4,2,-1,1,3,-2,2,-2,-2]);
      poly(g,white,[0,-4,0,1,-2,-2]);g.restore();
    }
    g.restore();
  }
};
})(DS);
