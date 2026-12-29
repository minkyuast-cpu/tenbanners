// 손뼉 사이를 오가는 두 색의 띠. 마지막에 주먹을 말아 쥐면 느려진 발에만 매듭이 남는다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#100e23',wine='#611d40',red='#ff2344',flare='#ff6939',gold='#ffca47',ivory='#fff8ba',
    night='#2e195b',iris='#7745cf',lilac='#c287ff',ice='#d7efff',white='#fffef1',
    clay='#9b4c42',skin='#ec9864',peach='#ffd096';
function read(c,ev,i){
  var a=c.palmshift,e=ev[i],v=c.V,b=M.readVolley(c,ev,i,a.big&&knot);
  if(!b)return;
  if(e.from){a.x=e.from[0]*16+8;a.y=e.from[1]*16+6;}
  b.x=a.x;b.y=a.y;
  if(e.last&&a.big){
    a.slow=Object.keys(a.tags);
    for(var j=0;j<a.slow.length;j++){
      var w=v.vu[a.slow[j]];
      w.snare.full=w.u.st.slow.t;
    }
    M.wearLinked(c,a.slow,'snare',wrap);
  }else if(b.main&&!e.last)a.clap=b;
  if(!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  if(!b.main){c.sfx('hf_pop');return;}
  if(e.last){
    c.boom(a.big?'thunderBig':'punch').shake(a.big?.48:.32).stop(a.big?.09:.056);
    if(!v.calmN&&!M.compactCast(v))c.flash(a.big?flare:ice,a.big?.092:.064);
  }else c.boom('slam').shake(.16).stop(.024);
  if(!v.calmN){
    c.light(a.x/16-.5,a.y/16-.375,e.last?49:32,e.last&&a.big?red:lilac,.65,.28);
    if(v.skLast[a.id]===c)M.windup(c,e.last?'sink':'hop',e.last?.24:.16,e.last?4:3);
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('todo',big),{guest:'todo',own:1,tier:big?5:4,cancel:M.cancelCast,
    motion:big?'손뼉 두 번 뒤 검은 불꽃을 두른 주먹':'손뼉 뒤 두 주먹을 엇갈려 치기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.57).castPose(lilac).sfx('swell');
      var a=M.bindVolley(c,'palmshift',big,read);
      a.s=c.u.face<0?-1:1;a.slow=[];
      if(!c.on&&!a.tiles.some(function(z){return c.vis(z[0],z[1]);}))return;
      M.windup(c,'back',a.times[1],4);
      if(!c.calm)c.fx('palmshift',{a:a,L:0,dur:c.e.dur+1.03});
      c.fx('palmshift',{a:a,L:1,dur:c.e.dur+.64});
    }
  });
});
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
// 금실은 두 손을 구분한다. 손가락이 접힌 뒤에도 띠를 보고 바뀐 자리를 따라갈 수 있다.
function band(g,warm,black){
  var mid=warm?flare:iris,hi=warm?gold:lilac;
  poly(g,ink,[-11,-3,11,-3,12,1,10,2,9,10,-9,10,-11,4]);
  poly(g,black?wine:night,[-9,-2,9,-2,7,8,-7,8]);
  poly(g,mid,[-10,-1,9,-1,9,1,-8,4]);
  poly(g,hi,[-10,-1,2,-1,-9,2]);
  poly(g,black?red:hi,[-8,5,8,1,8,4,-8,7]);
  box(g,gold,-7,7,15,1.5);
  box(g,ink,-3,0,6,6);box(g,gold,-2,1,4,4);box(g,white,-2,1,2,2);
}
// 손바닥을 옆으로 돌릴 때 네 손가락 사이가 좁아지고 엄지는 안으로 접힌다.
function palm(g,warm,fold,small){
  var j,x,y,h;
  poly(g,ink,[-13,-20,13,-20,12,-9,9,0,-9,0,-13,-10]);
  poly(g,clay,[-11,-19,11,-19,10,-9,7,-1,-8,-1,-11,-10]);
  for(j=0;j<4;j++){
    x=-13+j*6.3;y=j===0?-31:j===1?-37:j===2?-40:-36;h=-17-y;
    place(g,x+3,-17,(j-1.5)*.067*(1-fold),1);
    box(g,ink,-3.6,-h+2,7,h);box(g,ink,-2,-h,4,3);
    box(g,skin,-2,-h+2,4,h-1);
    box(g,peach,-2,-h+2,3,h*.72);
    box(g,ivory,-2,-h+2,2,3);
    if(!small)box(g,clay,-2,-h*.43,3,1);
    g.restore();
  }
  poly(g,skin,[-11,-19,10,-19,9,-8,5,-2,-7,-3,-11,-13]);
  poly(g,peach,[-11,-19,8,-19,3,-14,-3,-12,-1,-7,-7,-8]);
  poly(g,clay,[-10,-18,-3,-16,4,-17,-2,-14]);
  poly(g,clay,[-7,-11,1,-14,-2,-8,-2,-12]);
  place(g,6,-7,-.39*fold,1);
  poly(g,ink,[-3,2,0,-4,5,-6,10,-14,14,-14,16,-10,12,-2,4,6,-1,6]);
  poly(g,skin,[-2,1,2,-4,6,-5,11,-12,14,-12,14,-10,10,-3,3,4,0,4]);
  poly(g,peach,[-3,1,2,-4,6,-5,11,-12,14,-12,9,-4,5,-3,0,2]);
  g.restore();band(g,warm,false);
}
// 앞을 보는 주먹. 손등을 덮는 검은 천과 굽힌 손가락, 그 위로 엄지가 잠긴다.
function fist(g,warm,black,small){
  var c=black?wine:warm?clay:iris,m=black?red:warm?skin:lilac,l=black?flare:warm?peach:ice;
  poly(g,ink,[-16,-23,-11,-29,12,-30,16,-24,16,-9,10,0,-9,0,-16,-10]);
  poly(g,c,[-14,-22,13,-24,13,-10,8,-1,-8,-1,-14,-10]);
  poly(g,black?ink:skin,[-13,-18,13,-21,10,-11,5,-3,-6,-4]);
  for(var j=0;j<4;j++){
    var x=-15+j*7.5,y=-30+(j===0?3:j===3?1:0);
    place(g,x,y,0,1);
    poly(g,ink,[-1,4,1,0,6,0,9,3,9,12,5,16,-1,14]);
    poly(g,c,[0,5,2,2,6,2,7,4,7,11,5,14,0,13]);
    poly(g,m,[0,5,2,2,6,2,7,5,6,9,1,10]);
    poly(g,l,[0,5,2,2,6,2,4,5,1,8]);
    box(g,white,2,2,3,1.5);
    if(!small)box(g,black?red:peach,1,11,4,1);
    g.restore();
  }
  poly(g,ink,[-2,-10,0,-16,11,-19,16,-19,18,-16,17,-9,10,-6,2,-6]);
  poly(g,c,[0,-10,1,-15,12,-17,16,-16,15,-10,8,-8,2,-8]);
  poly(g,m,[0,-10,1,-15,12,-17,16,-16,12,-13,3,-10]);
  poly(g,l,[1,-12,1,-15,12,-17,6,-14]);band(g,warm,black);
}
// 두 번째 손뼉은 각성 때만. 적이 비켜도 손은 마주치지만 발밑의 불꽃과 밀린 자국은 나지 않는다.
function room(v,a){
  var x=a.x-v.cam.x;
  return Math.max(.63,Math.min(1,x/86,(v.W/v.k-x)/86,(a.y-v.cam.y)/62));
}
function hands(g,a,t,age,z,small,still){
  var n=a.taps.length,big=a.big,stop=big?4:2,last=a.end,
      f=last?ramp((age-.2)/.36):0;
  if(f>=1)return;
  var closed=!still&&n>=stop,second=n>=2&&big,begin=second?a.times[1]:0,
      u=closed?1:sat((t-begin)/(a.times[second?3:1]-begin)),
      q=closed?sat((t-a.times[stop-1])/(a.times[a.times.length-1]-a.times[stop-1])):0;
  var snap=closed?out(q*4):second?out(u*2.4):1;
  for(var s=-1;s<=1;s+=2){
    var warm=(s<0)!==(!still&&n>=2&&(!big||n<4)),x,y,r,scale,fold;
    var color=warm?gold:lilac,flame=big&&closed;
    if(still){
      x=26;y=-12;r=.14;fold=.2;scale=.71;
    }else if(!closed||q<.19){
      // 손바닥을 모으며 세워서 옆면을 보인다. 마주친 뒤 두 띠가 서로의 반대쪽으로 비켜난다.
      var open=(1-ramp((u-.38)/.62))*snap;
      fold=1-open;x=10+open*38+q*45;
      y=-14+6*open+3*sin(pi*u);
      r=.11+.29*open-.09*fold;
      scale=(big?1.19:1.04)*(.92+.08*out(t/.11));
    }else{
      // 보통은 한 손씩, 각성은 양쪽 주먹을 당겼다가 한꺼번에 뻗는다.
      var ready=ramp((q-.19)/.21),fire=big?ramp((q-.66)/.34):
        s<0?ramp((q-.29)/.21)*(1-ramp((q-.52)/.23)):ramp((q-.69)/.31);
      var recoil=last?out(age/.28):0;
      x=20+34*ready-(big?14:21)*fire+recoil*(4+4*fire)+f*9;
      y=-21+11*ready+6*fire+(s<0?-6:3)-5*recoil+8*f;
      r=.2+ready*.76+.49*fire-.3*recoil;
      scale=(big?1.31:1.08)*(.76+.21*ready+.13*fire-.22*f);fold=0;
    }
    place(g,a.x,a.y,0,z);g.scale(-s*a.s,1);g.globalAlpha*=1-f;
    if(!still){
      oval(g,-x,9,13*scale,3.2,night);
      if(!small){
        var bend=closed?18:-20;
        stroke(g,-x-22,y+18,-x+5,y-6,bend,8,flame?red:iris,flame?flare:color);
        stroke(g,-x-19,y+23,-x+5,y-5,bend,3,ink,color);
      }
    }
    place(g,-x,y,r,scale);
    if(!closed||q<.19){
      g.scale(1-.39*fold,1);
      palm(g,warm,fold,small);
    }else{
      if(!small&&fire>.15){
        stroke(g,-11,19,-13,-27,-8,7*fire,flame?red:iris,color);
        stroke(g,10,16,17,-28,5,5*fire,flame?red:iris,white);
      }
      fist(g,warm,flame,small);
    }
    g.restore();g.restore();
  }
}
// 손뼉에 밀려난 공기가 두 손목의 색을 안고 반대편으로 흐른다. 병사의 실제 자리는 건드리지 않는다.
function echo(g,a,t,front,small,z){
  var b=a.clap,u=(t-b.at)/.33;
  if(u>=1)return;
  var leap=out(u*1.45),k=1-ramp((u-.28)/.72),w=leap*56;
  place(g,b.x,b.y-31,0,z);g.globalAlpha*=k;
  if(!front){
    g.globalAlpha*=out(u*7);
    for(var s=-1;s<=1;s+=2){
      var warm=(s>0)!==!!b.group;
      place(g,0,0,0,1);g.scale(s*a.s,s);
      stroke(g,-54,0,-54+2*w,0,-49*leap,9,warm?flare:iris,warm?ivory:lilac);
      stroke(g,-45,1,-45+1.8*w,0,-43*leap,3,warm?gold:ice,white);
      var x=-54+w*2,y=-77*leap*(1-leap);
      poly(g,warm?gold:lilac,[x-13,y-3,x,y-7,x+8,y,x-2,y+6]);
      g.restore();
    }
  }else if(u<.65){
    var n=small?5:10;
    for(var j=0;j<n;j++){
      var d=13+33*leap,r=(j+.37)*2*pi/n;
      place(g,0,0,r,1);g.scale(1,1-u);
      poly(g,iris,[w*.75,0,d*.68,-4,d,0,d*.72,4]);
      poly(g,white,[w*.75,0,d*.63,-2,d,0,d*.65,2]);g.restore();
    }
    place(g,0,0,0,1-ramp(u/.65));
    poly(g,ivory,[0,-26,4,-5,19,0,3,6,0,21,-4,5,-17,0,-3,-5]);g.restore();
  }
  g.restore();
}
// 적마다 닿은 곳에만 짧은 불꽃을 내보낸다. 막힌 곳에는 얇은 파란 면만 남긴다.
function impacts(g,b,age,last,big,small){
  var t=age/(last?.34:b.main?.19:.135),j,h;
  if(t>=1)return;
  for(j=0;j<b.blocks.length;j++){
    h=b.blocks[j];stroke(g,h.x-7,h.y-6,h.x+7,h.y+5,-13,6*(1-t),iris,ice);
  }
  for(j=0;j<b.hits.length;j++){
    h=b.hits[j];
    var r=Math.atan2(h.y-b.y,h.x-b.x),k=last?1.05:b.main?.71:.5;
    place(g,h.x,h.y,r,k);g.globalAlpha*=1-t*t;
    var d=out(t)*10;
    poly(g,last&&big?red:iris,[-7,0,0,-3,2,-11,5,-3,21+d,0,4,4,1,12,0,3]);
    poly(g,last?ivory:ice,[-6,0,2,-2,3,-7,4,-1,17+d,0,3,2,1,8,1,2]);
    if(!small)for(var s=-1;s<=1;s+=2){
      place(g,0,0,s*(.43+.1*j),1);
      box(g,last&&big?red:lilac,d*1.5+7,-2,6,3);
      box(g,white,d*1.5+10,-2,3,2);g.restore();
    }
    g.restore();
  }
}
// 검은 심지가 갈라져 빨간 가장자리가 보인다. 발이 밀린 길이는 마지막 판정에서 가져온다.
function trail(g,d,age,big){
  if(age>=.84)return;
  var x=Math.hypot(d.dx,d.dy)*out(age/.21);
  place(g,d.x,d.y,Math.atan2(d.dy,d.dx),1);g.globalAlpha*=1-ramp((age-.3)/.54);
  poly(g,big?red:lilac,[0,-3,x*.4,-2,x,-6,x,5,x*.55,1,2,4]);
  poly(g,ink,[0,-2,x*.4,-1,x,-4,x,3,x*.55,0,1,3]);
  stroke(g,0,0,x,-1,3,3,big?flare:iris,ivory);g.restore();
}
function blast(g,a,b,age,small,z){
  var f=age/(a.big?.75:.61),big=a.big;
  if(f>=1||!b.hits.length)return;
  var k=out(f*3.6),n=small?7:13;
  place(g,b.x,b.y+2,0,z);g.globalAlpha*=1-ramp((f-.25)/.75);
  for(var i=0;i<n;i++){
    var r=(i+.27)*2*pi/n,l=(big?82:65)*(.62+.4*X.hs(i,3));
    place(g,0,0,r,1);g.scale(l*(.37+.63*k)/74,1-f*.55);
    if(big){
      poly(g,red,[7,0,22,-10,35,-7,31,-15,57,-6,51,-10,74,0,52,1,55,6,41,3,45,11,25,4]);
      poly(g,ink,[7,0,23,-7,39,-4,36,-11,62,-2,59,-5,74,0,47,-1,52,3,37,0,41,8,25,2]);
      poly(g,flare,[12,0,29,-4,43,0,29,-1]);
    }else{
      poly(g,night,[4,0,26,-9,42,-7,74,0,37,4,30,9]);
      poly(g,iris,[7,0,26,-7,74,0,35,2,30,6]);
      poly(g,ice,[7,0,29,-5,64,0,34,0,26,4]);
    }
    if(!small)box(g,big?flare:lilac,55+26*f,5,5,3);
    g.restore();
  }
  g.restore();
}
X.kind('palmshift',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a)||p.t>=p.dur)return;
  var n=a.taps.length,b=a.taps[n-1],age=b?v.gclk-b.at:0,z=room(v,a);
  // 한 화면에 여러 박자가 몰리거나 첫 화면이 늦게 와도 마지막 타격에서 주먹이 이미 닿아야 한다.
  var start=n?a.times[n-1]:0;
  var t=a.end?start:start+Math.min(b?age:v.gclk-a.at,(a.times[n]-start)*.97);
  if(v.calmN){
    if(p.L&&(!a.end||age<.3))hands(g,a,0,0,z,true,true);
    return;
  }
  var small=M.compactCast(v);
  if(!p.L){
    if(a.end){
      for(var j=0;j<b.push.length;j++)trail(g,b.push[j],age,a.big);
      blast(g,a,b,age,small,z);
    }
    hands(g,a,t,age,z,small,false);
  }
  if(a.clap&&a.clap.hits.length)echo(g,a,v.gclk,p.L,small,z);
  if(p.L&&b)impacts(g,b,age,a.end,a.big,small);
}});
// 타격 다음에는 검은 불길이 바깥으로 말려 나가면서 작은 불씨만 남는다.
function flame(g,h,lean){
  poly(g,red,[-10,0,-13,-h*.51,-6,-h*.34,-8,-h*.84,-2,-h*.64,lean,-h,6,-h*.45,10,-h*.59,8,0,0,4]);
  poly(g,ink,[-9,0,-11,-h*.39,-4,-h*.25,-6,-h*.71,0,-h*.47,lean,-h*.91,5,-h*.33,8,-h*.51,6,-1,0,2]);
  poly(g,flare,[-5,0,0,-h*.43,3,-h*.18,6,-h*.27,4,0]);
  poly(g,gold,[-4,0,0,-h*.23,1,-h*.08,4,-h*.17,3,0]);
}
M.solo.todo={floor:1,delay:.032,span:.93,
  scene:function(g,p){
    var a=p.palmshift,w=a&&a.source;
    if(!w||w.gone||w.u.veil||w.u.dead||a.end||a.cut)return;
    var s=a.s*(a.taps.length<2?1:-1);
    stroke(g,a.x-s*29,a.y+4,a.x-s*9,a.y+11,3*s,3,iris,lilac);
    stroke(g,a.x+s*29,a.y+4,a.x+s*9,a.y+11,-3*s,3,flare,gold);
  },
  draw:function(g,p,t,v){
    var a=p.palmshift;if(!a||!a.end||!a.end.hits.length||!M.visibleCaster(v,a)||M.compactCast(v))return;
    var z=room(v,a);
    for(var s=-1;s<=1;s+=2){
      place(g,a.x,a.y+6,0,z);g.scale(s,1);
      for(var i=0;i<4;i++){
        var u=sat((t-.065*i)/.82),k=out(u*3)*(1-ramp((u-.44)/.56));
        if(!k)continue;
        var x=(18+14*i)*out(u*3.3)+6*u,y=8-i*5;
        stroke(g,2,0,x,y,-6,8*k,ink,red);
        place(g,x,y,.26+.4*u,k*(1.13-.08*i));
        flame(g,23+i*5+7*sin(u*12+i),5+6*sin(i+u*10));
        box(g,flare,5+8*u,-22-i*4-u*21,3,5);g.restore();
      }
      g.restore();
    }
  }
};
// 축소한 주먹과 매듭은 걷는 발과 실제 평타, 피격 자세를 따라간다.
function motion(w,v,step){
  return {walk:v.calmN||!step?0:(step===1?1:-1)*sin(pi*sat(w.t)),
    attack:v.calmN||!w.lunge?0:sin(pi*sat(w.lunge.t)),hurt:v.calmN||!w.hit?0:sin(pi*sat(w.hit.t))};
}
function knot(g,a,w,v,front,name,pose,step){
  var m=motion(w,v,step),life=v.calmN?1:sat(w.u.st.slow.t/w.snare.full);
  place(g,-1.2*m.attack,-.5-1.1*m.hurt,.13*m.walk+.29*m.attack-.42*m.hurt,.74+.26*life);
  stroke(g,-7,0,7,0,1,5,ink,red);
  for(var s=-1;s<=1;s+=2){
    place(g,4.5*s,s*m.walk,s*.42,.29);g.scale(s,1);
    flame(g,14+life*9,4+4*m.walk);
    g.restore();
  }
  box(g,gold,-1,-1,2,2);g.restore();
}
function wrap(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var m=motion(w,v,step),h=M.wrist(a,name,v.calmN?'':pose);
  var r=h.angle+.88+.24*m.walk-.66*m.hurt;
  if(m.attack)r+=m.attack*(.69+Math.atan2(w.lunge.dy,w.lunge.dx*(w.u.face<0?-1:1)));
  place(g,h.x+m.attack,h.y+.52*m.walk,r,h.z*(.25+.055*m.attack));
  g.translate(0,10);
  if(m.attack&&!M.compact(v))stroke(g,-11,28,-13,-25,-18,13*m.attack,red,ivory);
  fist(g,true,true,true);g.restore();
}
})(DS);
