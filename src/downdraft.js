// 접은 천에 쇳덩이를 달아 떨어뜨린다. 찍은 땅은 그 자리에 남고, 펼친 천만 보호막을 받은 사람을 따라간다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp;
var ink='#181531',navy='#243368',blue='#235cba',sky='#4cbef6',air='#a7efff',white='#ffffef',
    plum='#601933',wine='#9d1539',red='#e6283c',coral='#ff6749',gold='#ffbd4a',cream='#fff1a6';
var clay='#875141',sand='#d29560',rock='#54343a',dust='#ffe1a5';
// 지도 끝에서 마름모가 잘리면 평균은 겨눈 칸에서 멀어진다. 가장 긴 가로줄과 세로줄의 교점을 쓴다.
function middle(tiles,key){
  var counts={},best=0,at;
  for(var i=0;i<tiles.length;i++){
    var k=tiles[i][key],n=counts[k]=(counts[k]||0)+1;
    if(n>best){best=n;at=k;}
  }
  return at*16+8;
}
function read(c,ev,i){
  var e=ev[i],v=c.V,a=c.draft,b={at:v.gclk,hits:[]},ids=e.ids||[];
  a.taps.push(b);
  if(!a.land)a.land=b;
  if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone)continue;
    if(w.u.side===c.u.side){
      if(e.last&&h.t==='buff'&&h.s==='shd'&&h.p>0&&M.lastBuff(ev,i)&&M.ward(c,w,h,guard))a.allies.push(h.id);
      continue;
    }
    if(w.u.veil||ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.v>0&&h.by===a.id&&h.type!=='reflect'&&(!h.series||h.series===c.qid))
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+8});
    if(h.t==='knock'&&!h.pull&&(w.tx!==h.x||w.ty!==h.y))
      a.push.push({id:h.id,x:w.tx*16+8,y:w.ty*16+13,dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16});
  }
  var x=(a.x-8)/16,y=(a.y-8)/16;
  if(e.last){
    c.boom(a.big?'slam':'quakeHit').shake(a.big?.45:.32).stop(a.big?.09:.07).light(x,y,44,air,.75,.4);
    if(!c.calm)c.flash(air,a.big?.08:.05);
    if(a.allies.length)c.sfx('shieldUp');
  }else if(a.land===b)c.boom('quakeHit').shake(.23).stop(.039).light(x,y,32,sky,.54,.26);
  else if(a.taps.length===c.S.tempo.count-1){a.brace=b.at;c.sfx('swoosh');}
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('kara',big),{guest:'kara',tier:big?5:4,own:1,
    motion:big?'땅을 층층이 가르고 망토를 날개로 펼치기':'접은 망토를 내리꽂아 동료 감싸기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.5).castPose(red).sfx('swoosh');
      var T=M.beatTimes(c.S);
      var a=M.bindCast(c,'draft',read,{big:big,ox:c.ux*16+8,oy:c.uy*16+6,owner:c.u,
        x:middle(c.tiles,0),y:middle(c.tiles,1),s:c.dx<0?-1:1,first:c.e.fall+T[0],
        pause:big?T[T.length-1]-T[T.length-2]:0,taps:[],push:[],allies:[]});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('draftShelf',{a:a,dur:c.e.dur+1.48});
      c.fx('draftSail',{a:a,dur:c.e.dur+.96});
    },
    mark:function(c,e){c.draft.first=e.dur;c.sfx('fallWhistle');},
    cancel:M.cancelCast
  });
});
// 아래에서 바람을 받아 팽팽해진 천. 끝이 갈라진 안감이 늦게 따라오면서 뒤집힌 솔기가 드러난다.
function panel(g,cool,bend,small){
  var dark=cool?navy:plum,mid=cool?blue:wine,top=cool?sky:red,shine=cool?air:coral;
  var y=bend*5,b=y*.27;
  poly(g,ink,[-1,2,-1,-3,7,-8+b,18,-8+b,27,-11+y,34,-17+y,31,-6+y,27,-1+y,33,-2+y,23,5+y,12,7+b,4,5]);
  poly(g,dark,[0,1,1,-3,8,-7+b,19,-7+b,27,-10+y,32,-14+y,29,-6+y,23,0+y,29,0+y,20,5+y,10,5+b]);
  poly(g,mid,[0,0,8,-5+b,20,-5+b,30,-11+y,28,-5+y,19,0,25,1+y,17,4+b,7,2]);
  poly(g,top,[1,-2,7,-7+b,19,-7+b,27,-10+y,32,-14+y,27,-6+y,18,-2+b,10,-2]);
  poly(g,shine,[1,-2,7,-7+b,19,-7+b,26,-10+y,20,-5+b,9,-5+b]);
  poly(g,cool?white:gold,[8,-7+b,18,-8+b,27,-11+y,33,-16+y,27,-9+y,17,-6+b]);
  poly(g,cool?air:coral,[3,0,17,1+b,27,0+y,20,3+b,12,3]);
  if(!small){
    poly(g,white,[17,-8+b,27,-11+y,33,-16+y,26,-10+y]);
    poly(g,dark,[7,-2,14,-2+b,20,-4+b,15,0+b]);
    poly(g,cool?sky:gold,[22,3+b,27,0+y,31,-1+y,24,3+y]);
  }
}
function weight(g,b,small){
  poly(g,ink,[-10,-15,-7,-22,0,-19,7,-22,10,-15,8,-9,5,-8,5,-5,0,2,-5,-5,-5,-8,-8,-9]);
  poly(g,navy,[-8,-15,-6,-20,0,-17,6,-20,8,-15,6,-10,3,-9,3,-5,0,0,-4,-6,-4,-10]);
  poly(g,blue,[-7,-15,0,-12,7,-15,5,-10,0,-8,-6,-11]);
  poly(g,b?gold:sky,[-8,-15,-6,-20,0,-17,6,-20,8,-15,0,-12]);
  poly(g,b?cream:white,[-7,-18,-6,-20,0,-17,6,-20,3,-16,-2,-15]);
  poly(g,air,[-4,-10,0,-8,4,-10,3,-5,0,0,-3,-5]);
  poly(g,white,[-4,-10,0,-8,0,0,-3,-5]);
  if(!small){
    poly(g,ink,[-3,-21,0,-23,3,-21,3,-14,0,-12,-3,-14]);
    poly(g,gold,[-2,-20,0,-21,2,-20,2,-15,0,-14,-2,-15]);
    poly(g,white,[-2,-19,0,-21,0,-15,-2,-17]);
  }
}
// 내리꽂기 직전에는 좁게 접고, 땅에 닿아야만 양쪽으로 편다.
function canopy(g,b,small,spread,curl,wave){
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    var angle=-.95+spread*.97+curl,flex=sin(wave+s*.7);
    if(b){
      place(g,5,-13,angle+.41*spread,.82);panel(g,true,-flex,small);g.restore();
    }
    place(g,4,-14,angle,1);panel(g,false,flex,small);g.restore();
    if(!small)stroke(g,3,-15,6+29*cos(angle+.05),-16+24*sin(angle+.05),3+flex,1.7,wine,cream);
    g.restore();
  }
  weight(g,b,small);
}
// 땅이 꺼지는 순서대로 안쪽부터 층을 민다. 가장자리는 각 층마다 같은 금을 따라 끊긴다.
var rim=[-42,0,-37,-12,-29,-15,-25,-21,-9,-21,-4,-24,13,-22,23,-17,29,-17,40,-6,38,-3,43,3,
  33,14,24,16,20,21,6,23,-4,21,-14,24,-26,17,-32,16,-39,8,-37,5];
function ledge(g,z,h,i,small){
  if(z<=0)return;
  place(g,0,h,0,z);
  poly(g,i?sand:dust,rim);
  g.translate(0,2);poly(g,i?rock:clay,rim);
  if(!small){
    poly(g,i?clay:sand,[-37,-12,-29,-15,-22,-14,-18,-8,-31,-6]);
    poly(g,sand,[-25,-21,-9,-21,-15,-19,-14,-15]);
    poly(g,i?ink:rock,[13,-22,23,-17,22,-12,14,-11]);
    poly(g,i?clay:sand,[29,-17,40,-6,31,-9,24,-9]);
  }
  g.translate(0,4);g.scale(.89,.77);poly(g,i?ink:rock,rim);
  if(!i)poly(g,dust,[-39,8,-22,15,-12,18,-14,20,-26,15,-32,15]);
  g.restore();
}
X.kind('draftShelf',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!a.land||!M.visibleCaster(v,a))return;
  var d=a.end?v.gclk-a.end.at:0,still=v.calmN,b=a.big,small=M.compact(v);
  if(d>=1.46)return;
  var n=a.taps.length,k=a.end?(still?1:out(d/.29)):0;
  var size=(b?.55+.062*n:.73)+(b?.39:.16)*k;
  place(g,a.x,a.y+4,0,1);
  g.globalAlpha*=.91*(1-ramp((d-.81)/.65));
  ledge(g,size,0,0,small);
  if(a.end||n>=3)ledge(g,size*.69,4,1,small);
  if(b&&a.end)ledge(g,k*.51,8,2,small);
  if(b&&k>0&&!small){
    // 마지막 일격에 벌어진 금은 돌이 가라앉은 뒤에도 남는다.
    place(g,0,0,0,k);
    poly(g,rock,[-18,-22,-30,-35,-31,-30,-46,-42,-35,-26,-31,-29,-25,-20]);
    poly(g,ink,[9,17,19,26,19,33,40,44,23,31,24,26,20,24]);
    poly(g,rock,[34,-9,52,-16,57,-14,65,-19,57,-17,53,-20,32,-13]);
    g.restore();
  }
  if(!still){
    var t=v.gclk-a.taps[n-1].at,h=1-sat(t/(a.end?.59:.19)),i,s;
    var z=size*(28+28*(1-h));
    for(s=-1;s<=1;s+=2){
      stroke(g,-z,0,z,0,s*z,6*h,sky,white);
      if(!small&&a.end)stroke(g,-z-8,0,z+8,0,s*(z+9),2*h,air,white);
    }
    for(i=0;i<a.push.length;i++){
      var m=a.push[i],x=m.x-a.x,y=m.y-a.y-4;
      stroke(g,x,y,x+m.dx,y+m.dy,4,7*h,dust,white);
    }
    // 땅에서 떨어진 돌조각. 깊이와 무게에 따라 나는 거리가 다르다.
    if(a.end&&h>0)for(i=0;i<(small?5:12);i++){
      var angle=i*2.4,r=size*(21+out(t/.49)*(19+i%3*7)),up=sin(pi*sat(t/(.38+i%3*.09)));
      place(g,r*cos(angle),.52*r*sin(angle)-(10+5*(i%4))*up,angle+5*t,h*.45+up*.58);
      poly(g,rock,[-5,1,-2,-4,4,-2,3,3,-2,4]);poly(g,sand,[-5,1,-2,-4,4,-2,1,1]);
      poly(g,dust,[-5,1,-2,-4,4,-2,-1,-2]);g.restore();
    }
  }
  g.restore();
}});
// 가호가 남은 사람에게만 찢어진 천 끝을 보낸다. 그 사이에 걷거나 밀린 거리까지 따라간다.
function carry(g,a,t,v){
  if(t<=0||t>=1||v.calmN)return;
  var k=ramp(t),h=sin(pi*k);
  for(var i=0;i<a.allies.length;i++){
    var w=v.vu[a.allies[i]],r=w&&M.worn(v,w,'vow');
    if(!r||r.a!==a)continue;
    var dx=w.x*16+8-(w.u.face<0?-4:4)-a.x,dy=w.y*16+10-a.y;
    var arc=i%2?31:17,side=(i%3-1)*16;
    var x=a.x+dx*k+side*h,y=a.y+dy*k-arc*h;
    var f=ramp(t-.18),l=sin(pi*f),tx=a.x+dx*f+side*l,ty=a.y+dy*f-arc*l;
    stroke(g,x,y,tx,ty,5*h,6*h,a.big?red:blue,a.big?cream:air);
    place(g,x,y,Math.atan2(ty-y,tx-x),(a.big?.51:.4)*h);
    panel(g,true,side*h/16,true);g.restore();
  }
}
X.kind('draftSail',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var t=v.gclk-a.at,still=v.calmN,small=M.compact(v),b=a.big;
  var x=a.x,y=a.y+4,r=0,z=b?.93:.84,spread=.73,curl=0,alpha=1,s;
  if(!a.land){
    if(!still){
      var u=sat(t/a.first),k=ramp(u/.79),lift=sin(pi*u);
      x=a.ox+(x-a.ox)*k;y=a.oy+(y-a.oy)*k-28*lift;
      r=a.s*(1.75-2*ramp((u-.16)/.64)+.25*ramp((u-.8)/.2));
      z*=.42+.41*out(u/.54);
      spread=.14+.71*lift*(1-ramp((u-.35)/.51));
      if(!small){
        var back=ramp((u-.25)/.79),trail=a.ox+(a.x-a.ox)*back;
        stroke(g,trail,a.oy+(a.y-a.oy)*back-28*sin(pi*sat(u-.25)),x,y-3,4,6*lift,blue,air);
        for(s=-1;s<=1;s+=2)stroke(g,x+s*16,y-43,x+s*4,y-5,-s*8,4*ramp((u-.59)/.34),red,cream);
      }
    }else z*=.65;
    y-=2;
  }else{
    var hit=a.taps[a.taps.length-1],d=v.gclk-hit.at,h=1-sat(d/(a.end?.26:.11));
    if(a.end&&!b&&!small)carry(g,a,(d-.08)/.66,v);
    if(a.end&&d>=.53)return;
    if(!still){
      if(a.end){
        spread=.13+out(d/.19);curl=-.47*ramp((d-.19)/.28);
        z*=.84+.38*out(d/.19);y-=12*ramp((d-.19)/.34);
        alpha=1-ramp((d-.17)/.36);
      }else{
        var pause=a.brace==null?0:sat((v.gclk-a.brace)/a.pause);
        var raise=sin(pi*pause)*ramp(pause/.41);
        spread=.12+.64*out((v.gclk-a.land.at)/.17)-.64*ramp(pause/.73);
        curl=-.16*h;z*=.78+.11*h;y-=3*(1-h)*(1-pause)+27*raise;
        if(raise&&!small)for(s=-1;s<=1;s+=2){
          stroke(g,x+s*21,a.y,x+s*4,y-10,9*s,5*raise,blue,air);
          stroke(g,x+s*14,a.y,x+s*3,y-7,6*s,3*raise,red,cream);
        }
      }
      if(h>0)for(var i=0;i<hit.hits.length;i++){
        var q=hit.hits[i];
        stroke(g,q.x+2,q.y-11*h,q.x-4,q.y+7*h,0,5*h,sky,white);
      }
    }else if(a.end)alpha=1-ramp(d/.4);
  }
  place(g,x,y,r,z);g.globalAlpha*=alpha;
  canopy(g,b,small,spread,curl,still?0:t*17);
  g.restore();
}});
// 날개 뒷자락은 발을 따라 흔들리고, 앞자락은 실제로 피해를 막을 때만 공격 쪽으로 돌아간다.
function guard(g,a,w,v,front,name,pose,step){
  var r=w.vow,left=sat(r.shd.p/r.full),still=v.calmN;
  var block=still||r.block==null?0:1-ramp((v.gclk-r.block-.06)/.28);
  var walk=!still&&w.t<1?sin(pi*w.t)*(step===1?1:-1):0;
  var attack=!still&&w.lunge?sin(pi*sat(w.lunge.t)):0,hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0;
  var aim=block&&w.react&&w.react.kind==='block'?Math.atan2(-w.react.y,-w.react.x*(w.u.face<0?-1:1)):0;
  place(g,2*block*cos(aim),-3.5+.52*walk+.7*hit+2*block*sin(aim),block*aim,1);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    var bend=walk*.56+.74*attack-.5*hit,face=s===1;
    var angle=face?.12+.49*attack-.78*block:-.32+.25*bend;
    var size=(.16+.14*left)*(face?.76+.63*block:1);
    place(g,1,0,angle,size);
    if(a.big){place(g,0,0,.44,.87);panel(g,false,-bend,true);g.restore();}
    panel(g,true,bend,true);
    g.restore();g.restore();
  }
  if(block)stroke(g,5,-7,6,4,-8,5*block,sky,white);
  poly(g,ink,[-3,-2,3,-2,2,1,0,2,-2,1]);
  poly(g,a.big?gold:air,[-2,-1,2,-1,0,1]);g.restore();
}
M.solo.kara={floor:1,delay:.13,span:.67,
  scene:function(g,p){
    var a=p.draft;if(!a||a.land||a.cut||a.owner.dead||a.owner.veil)return;
    for(var s=-1;s<=1;s+=2){
      var z=29-11*p.h;
      stroke(g,a.x+s*z,a.y-32,a.x+s*(z-5),a.y,s*9,3,blue,air);
    }
  },
  draw:function(g,p,t,v){
    var a=p.draft;if(a&&a.end&&M.visibleCaster(v,a))carry(g,a,t,v);
  }
};
})(DS);
