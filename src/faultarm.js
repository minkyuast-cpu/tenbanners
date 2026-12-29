// 한 주먹으로 두 번 뒤집은 지층. 각성하면 좌우 돌장갑을 번갈아 치고 마지막에 둘을 쏟아붓는다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,poly=P.poly,stroke=P.stroke,oval=P.oval,place=P.place;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#111226',soil='#4a2838',clay='#965345',sand='#ec9860',bone='#ffe1a4',
    night='#07272a',pine='#165649',moss='#21885b',jade='#4fdc6b',lime='#b0ff67',sun='#efffa4',
    violet='#51348e',iris='#9567e6',lilac='#eabaff',white='#ffffe9';
function read(c,ev,i){
  var a=c.fault,v=c.V,e=ev[i],b=M.readVolley(c,ev,i,a.big&&cuff);
  if(!b)return;
  // 여진은 처음 갈라진 땅에서 나고, 연타는 주먹을 쥔 사람이 옮겨 간 자리에서 난다.
  if(a.big&&e.from){a.x=e.from[0]*16+8;a.y=e.from[1]*16+6;}
  b.x=a.x;b.y=a.y;
  if(b.main)a.slam=b;
  if(e.last&&a.big){
    a.slow=Object.keys(a.tags);
    for(var j=0;j<a.slow.length;j++){
      var w=v.vu[a.slow[j]];w.snare.full=w.u.st.slow.t;
    }
    M.wearLinked(c,a.slow,'snare',hand);
  }
  if(!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.blocks.length&&b.main)c.sfx('guard');return;}
  if(b.main){
    c.boom('quakeHit').shake(e.last?(a.big?.54:.37):.2).stop(e.last?(a.big?.094:.068):.028);
    if(!v.calmN){
      c.light(a.x/16-.5,a.y/16-.375,e.last?55:34,a.big?lime:bone,.76,.38);
      if(e.last&&!M.compactCast(v))c.flash(a.big?sun:bone,a.big?.096:.052);
      if(v.skLast[a.id]===c&&(a.big||e.from&&a.x===e.from[0]*16+8&&a.y===e.from[1]*16+6))
        M.windup(c,'sink',e.last?.26:.14,e.last?5:3);
    }
  }else if(!a.clack||v.gclk-a.clack>.115){
    a.clack=v.gclk;c.sfx('punch');
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('hunk',big),{guest:'hunk',own:1,tier:big?5:4,cancel:M.cancelCast,
    motion:big?'두 돌장갑을 번갈아 쳐 바위로 발목 묶기':'돌장갑으로 땅을 두 번 내리찍기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.54).castPose(lime).sfx('taunt');
      var a=M.bindVolley(c,'fault',big,read);
      a.s=c.u.face<0?-1:1;a.slow=[];
      if(!c.on&&!a.tiles.some(function(z){return c.vis(z[0],z[1]);}))return;
      M.windup(c,big?'sink':'hop',big?.21:a.times[0],big?3:7);
      if(!c.calm)c.fx('faultarm',{L:0,a:a,dur:c.e.dur+1.29});
      c.fx('faultarm',{L:1,a:a,dur:c.e.dur+.78});
    }
  });
});
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
// 단면이 드러난 바위. 균열에서 나올 때만 안쪽 결정에 빛이 돈다.
function rock(g,hot,small){
  poly(g,ink,[-9,-9,-3,-15,7,-12,10,-4,7,4,-4,7,-10,1]);
  poly(g,soil,[-8,-9,6,-11,9,-4,6,3,-4,6,-9,0]);
  poly(g,clay,[-8,-9,0,-5,-4,5,-9,0]);
  poly(g,hot?jade:sand,[-8,-9,-3,-14,7,-11,0,-5]);
  poly(g,hot?sun:bone,[-8,-9,-3,-14,7,-11,-2,-12]);
  if(!small){
    poly(g,hot?lime:sand,[7,-11,9,-4,4,0,6,-4]);
    poly(g,ink,[-4,-11,0,-5,-1,-1,3,1,-3,-1,-1,-5]);
  }
}
// 두 겹의 돌 띠 사이로 솟는 자수정 쐐기.
function spike(g,h){
  poly(g,ink,[-5,1,-4,-h*.57,0,-h,5,-h*.59,7,-1,0,5]);
  poly(g,violet,[0,-h+3,4,-h*.59,6,-1,0,4,-4,0,-3,-h*.55]);
  poly(g,iris,[0,-h+3,0,4,-4,0,-3,-h*.55]);
  poly(g,lilac,[0,-h+3,0,-h*.32,-3,-h*.55]);
  poly(g,white,[0,-h+3,1,-h*.51,0,-h*.28]);
}
// 아래로 말아 쥔 네 손가락. 엄지와 손목은 바깥 면에서 따로 꺾인다.
function glove(g,big,hot,small){
  var top=hot?sun:jade,light=hot?white:lime;
  poly(g,light,[-17,-5,-20,-21,-16,-36,10,-39,18,-29,22,-10,15,0,-12,1]);
  poly(g,ink,[-16,-6,-19,-21,-15,-35,10,-38,17,-28,21,-10,15,-1,-12,0]);
  poly(g,pine,[-15,-8,-14,-32,9,-36,15,-27,18,-11,12,-2,-11,-2]);
  poly(g,moss,[-14,-15,-11,-31,6,-36,10,-15,4,-7]);
  if(big){
    place(g,11,-26,.52,.81);spike(g,16);g.restore();
    place(g,16,-20,.9,.72);spike(g,14);g.restore();
  }
  poly(g,ink,[-18,-25,-17,-35,8,-39,14,-35,15,-28,-10,-23]);
  poly(g,big?violet:soil,[-17,-26,-16,-34,8,-37,13,-34,14,-29,-10,-24]);
  poly(g,big?iris:sand,[-16,-34,8,-37,13,-34,-12,-30]);
  poly(g,light,[-17,-33,8,-37,0,-35,-16,-32]);
  poly(g,night,[-12,-30,10,-33,2,-11]);
  poly(g,top,[-8,-29,7,-31,2,-16]);
  poly(g,light,[-8,-29,0,-28,2,-16]);
  poly(g,pine,[0,-28,5,-30,2,-22]);
  if(!small){
    poly(g,night,[-12,-24,-2,-19,5,-20,11,-24,8,-18,2,-13,-5,-15]);
    poly(g,top,[-9,-21,0,-17,10,-22,6,-17,1,-15]);
  }
  for(var j=3;j>=0;j--){
    var y=j===3?-2:j===0?-1:0;
    place(g,-10+j*7.6,y,.055*(j-1),1);
    poly(g,ink,[-5,-3,-5,-13,-1,-16,4,-14,5,-4,2,0,-3,0]);
    poly(g,pine,[-4,-4,-4,-12,-1,-15,3,-13,4,-4,1,-1,-3,-1]);
    poly(g,hot?lime:jade,[-4,-12,-1,-15,3,-13,4,-7,-3,-7]);
    poly(g,light,[-4,-12,-1,-15,3,-13,0,-13,-3,-8]);
    box(g,hot?white:moss,-3,-5,5,1.7);
    g.restore();
  }
  poly(g,ink,[-19,-21,-11,-23,-4,-16,-5,-10,-10,-8,-19,-12,-21,-17]);
  poly(g,moss,[-18,-20,-11,-22,-5,-16,-6,-11,-10,-9,-18,-13,-20,-17]);
  poly(g,top,[-18,-20,-11,-22,-5,-16,-11,-14,-20,-17]);
  poly(g,light,[-18,-20,-11,-22,-6,-17,-12,-20,-20,-17]);
}
// 들판 한쪽에서 들어 올린 손목과 결정 끝만 화면 안으로 당긴다. 명중과 밀기 좌표는 그대로 쓴다.
function room(v,a){
  var left=a.x-v.cam.x,right=v.W/v.k-left;
  var width=a.big?Math.min(left,right):a.s>0?right:left;
  return Math.max(.64,Math.min(1,width/(a.big?85:87),(a.y-v.cam.y)/59));
}
// 시각으로는 들어 올리는 높이만 정한다. 찍은 뒤 손을 펴는 순간은 실제 박자가 와야 바뀐다.
function arms(g,a,t,age,small,still,front,z){
  var n=a.taps.length,big=a.big,last=a.end,d=last?ramp((age-.19)/.36):0;
  if(d>=1)return;
  var at=n?a.times[n-1]:0,u=last?1:sat((t-at)/(a.times[n]-at));
  for(var s=big?-1:1;s<=1;s+=2){
    var lift,tilt,x,hit,scale;
    if(still){
      lift=0;tilt=.19;x=big?11:10;scale=big?.51:.56;hit=false;
    }else if(big){
      // 4타와 3타는 엇갈린 피스톤처럼, 긴 마지막 틈에는 양쪽을 동시에 머리 위로 당긴다.
      var high=(s===1)===(n%2===0),both=n===a.times.length-1;
      lift=last?0:both?sin(pi*u)*(.56+.44*out(u))+(high?.56:0)*(1-u):.57*(high?1-u:u);
      if(!n)lift+=.28*(1-u);
      hit=!!n&&age<(last?.17:.083)&&(last||!high);
      tilt=.12+.51*lift-.19*d;x=27+10*lift+12*d;
      scale=.89+.13*n/a.times.length+(both?.17*ramp(u):last?.17:0);
    }else{
      // 첫 타 후 왼쪽에서 오른쪽으로 넘어간다.
      lift=last?0:n?sin(pi*u):.73+.27*sin(pi*u)-.73*ramp((u-.42)/.58);
      tilt=last?-.12:n?.11-.24*u+1.12*sin(pi*u):.16+.73*lift;
      x=last?-21-11*d:n?20-41*ramp(u):20+13*lift;
      scale=1.23+.08*out(t/.23);hit=!!n&&age<.145;
    }
    var y=8-lift*(big?23:25)+d*11;
    place(g,a.x,a.y,0,z);g.scale(s*a.s,1);g.globalAlpha*=1-d;
    if(!front&&!still){
      oval(g,x,9,19*scale*(1-.25*lift),5-lift,night);
      // 들어 올릴 때 땅에서 작은 돌이 붙고, 내리꽂을 때 산산이 흩어진다.
      if(!small&&lift>.12)for(var i=0;i<4;i++){
        var q=(t*2.22+i*.27)%1,dx=(i%2?1:-1)*(9+15*q);
        place(g,x+dx,9-lift*(9+24*q),s*(i+q*3),.13+.24*sin(pi*q)*lift);
        rock(g,i<2,true);g.restore();
      }
      if(!small&&lift>.05&&u>.5){
        for(var j=-1;j<=1;j++){
          var xx=x+j*13;
          stroke(g,xx+11,y-48,xx,y-4,-10,11*(1-lift),pine,j?jade:lime);
        }
      }
    }
    place(g,x,y,tilt,scale);g.scale(1,1-.09*hit);
    if(!front||still){
      if(!small&&!still){
        place(g,0,-18,0,1.06+.06*lift);g.translate(0,18);g.globalAlpha*=.36;
        poly(g,lime,[-23,-17,-20,-37,9,-41,20,-30,22,-10,16,2,-14,2]);
        g.restore();
      }
      glove(g,big,hit,small);
    }else{
      // 숫자와 얼굴을 가리지 않게 손등은 뒤에, 손목의 얇은 외곽선만 앞에 둔다.
      box(g,hit?white:lime,14,-10,2,3);
      if(lift>.1){
        g.globalAlpha*=out(lift);
        poly(g,sun,[-18,-25,-18,-36,8,-40,15,-35,8,-38,-16,-34]);
        poly(g,lime,[-19,-20,-15,-23,-19,-17,-17,-14,-11,-10,-16,-6,-21,-15]);
        poly(g,lime,[-14,-4,-10,-1,12,-2,17,-7,14,0,-11,1]);
        if(!small){
          poly(g,white,[-9,-28,-7,-30,6,-31,-5,-28,1,-17]);
          stroke(g,-14,-13,-5,-17,2,3,moss,sun);
        }
      }
      if(hit)stroke(g,-13,-1,19,-2,6,7,lime,white);
    }
    g.restore();g.restore();
  }
}
// 땅이 푹 꺼진 뒤 가장자리가 들린다. 튀어나온 돌마다 무게와 떨어지는 때가 다르다.
function basin(g,a,b,age,small){
  var last=b===a.end,u=age/(last?1.22:.51),k=out(u*4.3),hot=a.big&&last;
  if(u>=1||!b.hits.length)return;
  var r=last?(a.big?62:52):38,j,n=small?7:13;
  place(g,b.x,b.y+7,0,1);g.globalAlpha*=1-ramp((u-.55)/.45);
  if(!small&&u<.38){
    var reach=r*1.42*out(u/.38);
    for(var s=-1;s<=1;s+=2){
      place(g,0,0,0,1);g.scale(s,1);
      stroke(g,0,-reach*.51,reach,0,-reach*.48,6*(1-u/.38),hot?jade:sand,white);
      stroke(g,reach,0,0,reach*.53,-reach*.45,8*(1-u/.38),hot?jade:clay,hot?sun:bone);
      g.restore();
    }
  }
  oval(g,0,1,r*k,.49*r*k,soil);
  oval(g,0,0,.92*r*k,.45*r*k,hot?jade:clay);
  oval(g,0,3,.89*r*k,.43*r*k,ink);
  oval(g,0,6,.68*r*k,.32*r*k,hot?night:soil);
  for(j=0;j<n;j++){
    var q=(j+.27)*2*pi/n,x=cos(q),y=.49*sin(q),l=r*k*(.82+.18*X.hs(j,4));
    place(g,x*l,y*l,Math.atan2(y,x),k);
    var m=last?16:9;
    poly(g,ink,[-l*.55,-2,1,0,m,-5,m*.61,-1,m*1.54,3,m*.52,1,m*.65,-2,0,4]);
    poly(g,hot?lime:sand,[-l*.44,0,1,1,m,-5,1,2]);
    g.restore();
    var f=sat(u*(1.25+X.hs(j,8)*.78)-.09*X.hs(j,1)),h=4*f*(1-f);
    if(f<=0||f>=1)continue;
    var z=sin(q)>.25?.66:.89;
    place(g,l*x,l*y-h*(last?24:12)*z,1.6*f*x-.34,z*out(h*3.4));
    rock(g,hot,small);g.restore();
  }
  g.restore();
}
// 실제로 밀린 발이 지나간 길. 밀리는 거리만큼 갈라지며 옆으로 흙이 밀려난다.
function skid(g,d,age,big){
  var l=out(age/.21)*Math.hypot(d.dx,d.dy);
  if(l<1||age>.82)return;
  place(g,d.x,d.y,Math.atan2(d.dy,d.dx),1);
  g.globalAlpha*=1-ramp((age-.47)/.35);
  poly(g,ink,[-1,0,1,-4,l*.54,-3,l,-6,l,5,l*.7,2,l*.5,4,1,2]);
  poly(g,clay,[1,-2,l,-4,l*.48,0,l,3,1,1]);
  stroke(g,0,-2,l,-4,1,3,big?jade:sand,big?sun:bone);
  g.restore();
}
function splinter(g,h,x,y,t,last,big,small){
  var k=1-ramp(t);
  place(g,h.x,h.y,Math.atan2(h.y-y,h.x-x),k*(last?1.2:.81));
  poly(g,big?pine:soil,[-7,1,-3,-3,1,-10,3,-3,18,0,3,4,0,10,-3,4]);
  poly(g,big?lime:sand,[-7,1,0,0,1,-9,2,-1,17,0,2,2,-1,9,-2,2]);
  poly(g,white,[-4,0,2,-1,14,0,2,1,-1,4]);g.restore();
  if(small)return;
  for(var s=-1;s<=1;s+=2){
    place(g,h.x+s*(5+t*10),h.y-11*(4*t*(1-t)),s*t*3,.27*k);
    rock(g,big,true);g.restore();
  }
}
X.kind('faultarm',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a)||p.t>=p.dur)return;
  var front=!!p.L,b=a.taps[a.taps.length-1],age=b?v.gclk-b.at:0,small=M.compactCast(v);
  if(v.calmN){
    if(front&&(!a.end||age<.32))arms(g,a,0,0,true,true,true,1);
    return;
  }
  if(!front&&a.slam)basin(g,a,a.slam,v.gclk-a.slam.at,small);
  if(!front&&a.end)for(var j=0;j<b.push.length;j++)skid(g,b.push[j],age,a.big);
  arms(g,a,v.gclk-a.at,age,small,false,front,room(v,a));
  if(!b||!front)return;
  var t=age/(a.end?.29:b.main?.18:.1);
  if(t>=1)return;
  for(j=0;j<b.hits.length;j++)splinter(g,b.hits[j],b.x,b.y,t,a.end,a.big,small);
  for(j=0;j<b.blocks.length;j++){
    var h=b.blocks[j];
    stroke(g,h.x-8,h.y-3,h.x+8,h.y-3,11,4*(1-t),iris,white);
  }
}});
// 끝에 솟은 결정은 땅으로 가라앉고, 둔화가 남은 적의 발에는 그 돌이 족쇄가 된다.
M.solo.hunk={floor:1,delay:.036,span:1.05,
  scene:function(g,p){
    var a=p.fault,w=a&&a.source;
    if(!w||w.gone||w.u.veil||w.u.dead||a.cut||a.end)return;
    var k=a.taps.length*1.66,d=22+k;
    stroke(g,a.x-d,a.y+6,a.x+d,a.y+6,9,4,pine,lime);
  },
  draw:function(g,p,t,v){
    var a=p.fault;if(!a||!a.end||!a.end.hits.length||!M.visibleCaster(v,a)||M.compactCast(v))return;
    for(var s=-1;s<=1;s+=2){
      place(g,a.x,a.y,0,room(v,a));g.scale(s,1);
      for(var j=0;j<4;j++){
        var u=sat((t-.049*j)/.84),k=out(u*4)*(1-ramp((u-.5)/.5));
        if(!k)continue;
        var x=12+j*12,y=-16+4*j;
        stroke(g,0,8,x,y,4,6*k,moss,sun);
        place(g,x,y,.16+j*.26+.33*u,k*(1.45-.1*j));
        spike(g,27+4*sin(j));
        place(g,3,2,-.9,.73);rock(g,true,true);g.restore();
        g.restore();
      }
      g.restore();
    }
  }
};
function motion(w,v,step){
  return {walk:v.calmN||!step?0:(step===1?1:-1)*sin(pi*sat(w.t)),
    swing:v.calmN||!w.lunge?0:sin(pi*sat(w.lunge.t)),hurt:v.calmN||!w.hit?0:sin(pi*sat(w.hit.t))};
}
function cuff(g,a,w,v,front,name,pose,step){
  var m=motion(w,v,step),left=v.calmN?1:sat(w.u.st.slow.t/w.snare.full);
  place(g,-m.swing,-1-m.hurt,.15*m.walk-.34*m.hurt,.76+.24*left);
  stroke(g,-7,0,7,0,2,7,night,jade);
  for(var s=-1;s<=1;s+=2){
    place(g,s*4.6,s*m.walk,-.32*s,.39);rock(g,true,true);
    if(!M.compact(v)){g.rotate(s*.66);spike(g,15);}
    g.restore();
  }
  g.restore();
}
function hand(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var h=M.wrist(a,name,v.calmN?'':pose),m=motion(w,v,step);
  var ang=h.angle-1.16+.21*m.walk+.51*m.hurt;
  if(m.swing)ang+=m.swing*(Math.atan2(w.lunge.dy,w.lunge.dx*(w.u.face<0?-1:1))-.41);
  place(g,h.x,h.y+.44*m.walk,ang,h.z*(.23+.065*m.swing));g.translate(0,17);
  if(m.swing&&!M.compact(v))stroke(g,-7,-28,3,10,-17,11*m.swing,iris,sun);
  glove(g,true,m.swing>.49,true);g.restore();
}
})(DS);
