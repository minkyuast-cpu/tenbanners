// 유비. 세 잔이 맞닿으면 꽃이 지고 세 번째 문을 두드리면 봄바람이 분다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,out=P.out,ramp=P.ramp;
var stamp=P.stamps(true),rect=P.rect,pine='#133b46',silk='#14b986',blush='#ffdae1';
var sin=Math.sin,pi=Math.PI,ink='#361930',wood='#8f3d37',rose='#dc365d',pink='#ff91a4',ivory='#fff9db';
var jade='#08776a',mint='#83ffbd',gold='#ffc34b',blue='#284364',snow='#c0f1ff';
D.oathGarden={
  start:function(c,big){
    var v=c.V,at=v.gclk,wait=c.S.beats[0];
    c.dim(.28).castPose(pink).sfx('chant');
    var a=M.bindCast(c,'oathGarden',null,{big:big,side:c.u.side,mark:at,n:0,fin:false,cancel:false,heals:[],guards:[]});
    // 홀로 썼다는 판정이면 양쪽 꼬리를 반만 편다. 도중에 아군이 걸어와도 고쳐 세우지 않는다.
    a.half=c.u._wiS===c.e.sk&&c.u._wiK<1;
    // 긴 전장에서는 말풍선 아래로, 도감에서는 체력 줄 위로 올린다.
    var l=v.cam?v.cam.x:0,w=v.W/v.k||176,h=v.H/v.k||104,y=c.uy*16+8;
    var top=y-(v.cam?v.cam.y:0),room=h-top,low=room>108||room>top&&top<57;
    var z=a.scale=Math.max(.38,Math.min(1.09,w/176,(low?room-20:top-36)/(big?55:68)));
    a.x=Math.max(l+84*z,Math.min(l+w-84*z,c.ux*16+8+(low?0:9)));
    a.y=y+(low?Math.min(room-12,76*z+11):-35);
    c.fx('oathgarden',{a:a,dur:wait+1.05});
  },
  tap:function(c,last){
    var a=c.oathGarden;
    a.mark=c.V.gclk;a.n++;a.fin=last;a.heals=[];
    c.sfx(a.big?'liubeiKnock':'guard');
    if(last)c.boom('heal').light(c.ux,c.uy,37,gold,.57,.38);
  },
  // 첫 박자는 같은 사람이 두 번 회복할 수 있다. 방어만 받은 사람에게는 꽃을 달지 않는다.
  read:function(c,evs,i){
    var a=c.oathGarden,ids=evs[i].ids||[],e,w,list;
    while(++i<evs.length){
      e=evs[i];
      if(M.beatBoundary(e.t))break;
      if(ids.indexOf(e.id)<0)continue;
      if(e.t==='heal'&&e.v>0&&!e.drain)list=a.heals;
      else if(e.t==='buff'&&M.bestow(c,evs,i,'def',sleeve))list=a.guards;
      else continue;
      w=c.V.vu[e.id];
      if(w&&w.u.side===c.u.side&&list.indexOf(e.id)<0)list.push(e.id);
    }
  },
  cancel:function(c){c.oathGarden.cancel=true;M.cancelCast(c);}
};
// 진한 꽃받침 위에 엷은 꽃잎 다섯과 수술을 새긴다. 깃폭의 자수에도 같은 꽃을 쓴다.
function bloom(g){
  for(var i=0;i<5;i++){
    g.rotate(pi*.4);
    oval(g,0,-5,4.9,6,ink);
    oval(g,0,-5,4.2,5.3,rose);
    oval(g,0,-6.3,3.9,4,pink);
    oval(g,-.5,-7.4,3.1,2.7,blush);
    oval(g,-1.7,-8.2,1.3,1.2,ivory);
  }
  oval(g,0,0,3.6,3.6,wood);oval(g,0,0,2.6,2.6,gold);
  for(i=0;i<5;i++){g.rotate(pi*.4);oval(g,0,-3,1,1,ivory);}
}
function flower(g,x,y,t,k){
  place(g,x,y,t,k);stamp(g,'b',-12,-12,24,24,bloom);g.restore();
}
function tree(g){
  poly(g,ink,[0,0,13,-8,20,-24,8,-26,-9,-40,12,-32,22,-31,36,-49,31,-35,55,-40,29,-27,22,-10,25,0]);
  poly(g,wood,[6,0,16,-8,23,-26,14,-28,1,-35,23,-29,32,-41,27,-32,42,-35,26,-28,19,-7,19,0]);
  stroke(g,12,-2,27,-33,6,3,wood,gold);
  stroke(g,-9,-36,5,-20,12,9,pine,silk);
  stroke(g,21,-39,2,-58,7,13,pine,mint);
  stroke(g,45,-31,61,-27,-10,9,pine,silk);
}
var bud=[[0,-36,.92],[14,-44,1.19],[31,-51,1.31],[47,-44,1.13],[59,-50,.73],[30,-32,.83]];
function orchard(g,k,t){
  stamp(g,'t',-12,-60,76,62,tree);
  for(var i=0;i<bud.length;i++){
    var b=bud[i],q=.42+.58*out(k*1.7-i*.14);
    flower(g,b[0],b[1],i+.24*q+.07*sin(t*6+i),b[2]*q);
  }
}
function pole(g){
  rect(g,-2,-55,4,56,ink);rect(g,-1,-54,2,54,gold);
  poly(g,ink,[0,-66,5,-56,0,-51,-5,-56]);
  poly(g,gold,[0,-63,3,-56,0,-53,-3,-56]);
  poly(g,ivory,[0,-63,0,-55,-2,-56]);
}
// 깃대에 붙은 쪽은 고정하고 접힌 주름과 두 꼬리에 시간차를 둔다.
function flag(g,q,t){
  stamp(g,'p',-6,-67,12,70,pole);
  var a=2*sin(t),b=3*sin(t-1.7),c=5*sin(t-3);
  g.save();g.scale(.1+.9*q,1);
  g.translate(0,-52);
  poly(g,ink,[0,-2,22,a-3,41,b,66,c-5,52,c+12,66,c+27,40,b+33,22,a+30,0,32]);
  poly(g,gold,[1,0,22,a-1,41,b+2,62,c-2,49,c+12,62,c+26,40,b+31,22,a+28,1,30]);
  poly(g,jade,[2,2,22,a+1,41,b+4,57,c+1,46,c+12,57,c+25,40,b+29,22,a+26,2,28]);
  poly(g,pine,[2,2,9,2,6,27,2,28]);
  poly(g,silk,[11,2,22,a+1,32,b+3,29,a+27,22,a+26,8,27]);
  poly(g,pine,[35,b+3,41,b+4,48,c+3,42,c+12,46,c+27,40,b+29,34,b+28]);
  poly(g,ivory,[0,0,20,a-1,35,b+1,20,a+1]);
  flower(g,20,14+a,.1,.99);
  g.restore();
}
function cup(g,col){
  poly(g,ink,[-12,-12,12,-12,8,-4,4,-2,7,1,-7,1,-4,-2,-8,-4]);
  poly(g,col,[-10,-10,10,-10,6,-4,-6,-4]);
  rect(g,-6,-9,2,4,ivory);
  oval(g,0,-12,12,4,ink);oval(g,0,-12,11,3,gold);
  oval(g,0,-12,9,2,wood);oval(g,1,-11.6,6,1.3,ivory);oval(g,0,-1,5,1.5,gold);
}
function table(g){
  // 나무 그늘에 낮은 술상을 놓고 세 잔의 발을 상판에 맞춘다.
  oval(g,-48,0,22,4,'#15142270');oval(g,10,8,53,5,'#15142270');
  for(var x=-28;x<=48;x+=76){
    rect(g,x-4,0,8,9,ink);rect(g,x-2,3,4,5,wood);rect(g,x-1,4,1,3,gold);
  }
  rect(g,-39,-3,98,7,ink);rect(g,-37,-2,94,4,wood);rect(g,-38,-2,96,1,gold);
}
function cups(g,k,join,t,half){
  place(g,-62,-2,-.08,1);orchard(g,k,t);g.restore();
  place(g,half?16:4,-1,.06,.95);flag(g,half?k*.54:k,9*t);g.restore();
  stamp(g,'table',-71,-5,136,19,table);
  for(var i=-1;i<=1;i++){
    var j=join*(i?4:7);
    place(g,10+i*(34-8*join),-2-j-3*sin(join*pi),-i*join*.32,1);
    stamp(g,'u'+i,-13,-17,26,20,cup,i<0?jade:i?rose:blue);g.restore();
  }
}
// 눈 덮인 초가에서는 문을 두드린 쪽의 등불만 흔들린다. 세 번째에 문이 열리고 지붕의 눈이 녹는다.
function house(g){
  rect(g,-33,-30,66,31,ink);rect(g,-31,-29,62,29,wood);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    rect(g,14,-23,14,19,gold);rect(g,15,-22,12,17,blue);
    for(var i=0;i<3;i++)rect(g,16+4*i,-21,2,15,snow);
    rect(g,15,-14,12,2,ink);g.restore();
  }
  rect(g,-12,-25,24,25,gold);rect(g,-10,-23,20,23,ivory);
  poly(g,ink,[-43,-22,-26,-43,-16,-49,16,-49,26,-43,43,-22,32,-24,19,-22,6,-24,-9,-22,-22,-24,-33,-22]);
  poly(g,'#dd7829',[-39,-25,-24,-42,-16,-47,16,-47,24,-42,39,-25,31,-27,19,-24,6,-26,-9,-24,-22,-26]);
  for(i=-5;i<=5;i++)stroke(g,i*3,-47,i*7,-25,-i,4,wood,gold);
  rect(g,-37,-1,74,4,ink);rect(g,-35,-1,70,2,gold);
}
function frost(g){
  poly(g,blue,[-39,-30,-26,-46,-18,-51,18,-51,26,-46,39,-30,22,-34,11,-28,1,-33,-12,-30,-24,-35]);
  poly(g,snow,[-36,-32,-25,-45,-17,-50,17,-50,25,-45,36,-32,22,-36,11,-30,1,-35,-12,-32,-24,-37]);
  stroke(g,-29,-40,30,-39,-13,12,snow,ivory);
}
function lamp(g,lit){
  oval(g,0,0,7.5,9,ink);oval(g,0,0,6.3,8,lit?rose:blue);
  oval(g,0,0,4,7,lit?gold:pine);oval(g,0,0,2,5,lit?ivory:snow);
  rect(g,-3,-10,6,3,wood);rect(g,-3,7,6,2,gold);
  poly(g,rose,[-2,10,0,8,2,10,1,16,-1,16]);
}
function cottage(g,n,door,k,step,t,half){
  var s,i,knock=sin(step*pi);
  for(s=-1;s<=1;s+=2){
    var q=s<0?k:n<2?0:n===2?step:1;
    place(g,34*s,0,0,.65);g.scale(s,1);g.rotate(.08+.18*door);
    flag(g,half?q*.54:q,t*8+s);
    g.restore();
  }
  oval(g,0,2,48,6,'#15142270');
  stamp(g,'h',-44,-50,88,54,house);
  g.save();g.globalAlpha*=1-door;
  stamp(g,'sn',-41,-53,82,27,frost);g.restore();
  for(s=-1;s<=1;s+=2){
    place(g,12*s,0,0,1);g.scale(s*(1-.94*door),1);
    rect(g,-12,-25,12,25,ink);
    for(i=0;i<3;i++)rect(g,-11,-21+i*6,9,5,n>=2?gold:snow);
    rect(g,-12,-3-2*knock,12,2,wood);g.restore();
  }
  for(i=0;i<3;i++){
    var lit=i<n,m=n===i+1?knock:0;
    place(g,(i-1)*25,-27+3*m,.16*m,1+.18*m);
    stamp(g,lit?'l':'off',-9,-11,18,28,lamp,lit);g.restore();
  }
  if(!door)return;
  g.save();g.globalAlpha*=.57*door;
  for(s=-1;s<=1;s+=2){
    g.scale(-1,1);
    poly(g,gold,[0,-13,58*door,2,15,6,1,8]);
    poly(g,ivory,[0,-13,22*door,5,0,9]);
  }
  g.restore();
  for(s=-1;s<=1;s+=2){
    place(g,s*31,3,0,.57*door);g.scale(s,1);g.rotate(.62);
    orchard(g,door,t);g.restore();
  }
}
function ribbon(g){
  poly(g,ink,[-4,-4,9,-2,5,1,9,5,-4,2]);
  poly(g,jade,[-3,-3,7,-2,3,1,7,4,-3,1]);
  rect(g,-3,-3,2,5,gold);rect(g,0,-2,1,2,mint);
}
// 실제로 나눠 준 방어가 남은 동안 손목에 묶은 깃자락이 피격 때 젖혀진다.
function sleeve(g,a,w,v,front,spn,pose,step){
  var calm=v.calmN,h=M.wrist(w.plate,spn,calm?'':pose),leg=calm?0:step===1?1:step===2?-1:0;
  var hit=calm?0:w.hit?sin(pi*w.hit.t):pose==='hit'?.8:0;
  var swing=calm?0:w.lunge?sin(pi*w.lunge.t):pose==='atk'?.8:0;
  place(g,h.x,h.y,h.angle+.53-1.6*hit-.93*swing+.31*leg,h.z*(.45+.5*hit+.25*swing));
  stamp(g,'r',-5,-5,15,11,ribbon);g.restore();
}
function rim(g){
  poly(g,ink,[-8,-3,0,-1,8,-3,6,1,0,4,-6,1]);
  poly(g,gold,[-7,-2,0,0,7,-2,0,3]);
}
function gifts(g,v,a,d){
  var w,i,k=v.calmN?1:out(d/.28);
  for(i=0;i<a.guards.length;i++){
    w=v.vu[a.guards[i]];
    var r=w&&M.worn(v,w,'plate');
    if(!r||r.a!==a)continue;
    place(g,w.x*16+8,w.y*16+16,0,1);
    stamp(g,'v',-9,-4,18,9,rim);g.restore();
  }
  for(i=0;i<a.heals.length;i++){
    w=v.vu[a.heals[i]];
    if(!w||w.gone||w.u.dead||w.u.veil||w.u.side!==a.side)continue;
    var x=w.x*16+8,y=w.y*16+17-k;
    if(k<1&&!M.compactCast(v)){
      var u=1-k,s=i%2?1:-1;
      rect(g,x+(a.x-x)*u+s*14*sin(pi*k),y+(a.y-13*a.scale-y)*u,3,2,pink);
    }
    flower(g,x,y,k,.35+.21*sin(pi*k));
  }
}
D.skfx.kind('oathgarden',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel||!M.visibleCaster(v,a))return;
  var calm=v.calmN,t=calm?0:v.gclk-a.at,d=v.gclk-a.mark;
  var k=calm?1:out(t/.36),step=calm?1:out(d/.26),open=a.fin?(calm?1:out(d/.28)):0;
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-.52)/.49);
    place(g,a.x,a.y,0,a.scale*(.72+.28*k));
    if(a.big)cottage(g,a.n,open,k,step,t,a.half);
    else cups(g,k,open,t,a.half);
    if(a.fin&&!M.compactCast(v))for(var i=0;i<11;i++){
      var q=ramp((d-i*.012)/.87),s=i%2?1:-1;
      var x=a.big?s*(6+i*2+49*q):-61+i*5+78*q,y=a.big?-12-(24+i%5*5)*sin(q*pi)+18*q:-33-5*(i%4)+53*q;
      place(g,x+6*sin(q*7+i),y,i+6*q,1);
      oval(g,0,0,1.8,3.6,i%3?pink:ivory);g.restore();
    }
    g.restore();
    gifts(g,v,a,d);
  }finally{g.restore();}
}});
// 문지방에서 양쪽으로 뻗어 나오는 봄바람.
M.solo.liubei={floor:1,delay:.06,span:1,
  scene:function(g,p){
    if(p.landed||!p.oathGarden||p.oathGarden.cancel)return;
    for(var s=-1;s<=1;s+=2)stroke(g,p.x+19*s,p.y+2,p.x+6*s,p.y+7,s*8,3,jade,mint);
  },
  draw:function(g,p,t,v){
    var a=p.oathGarden;if(!a||a.cancel||!a.fin||!M.visibleCaster(v,a))return;
    var k=out(t*1.5),w=sin(t*pi);
    place(g,a.x,a.y,0,a.scale);
    for(var s=-1;s<=1;s+=2){
      var x=76*k,y=6-24*t;
      stroke(g,2*s,-5,s*x,y,s*29*w,6*w,jade,gold);
      flower(g,s*x,y,s*t*3,.91*w);
    }
    g.restore();
  }
};
})(DS);
