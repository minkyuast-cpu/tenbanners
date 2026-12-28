// 닻이 땅에 닿을 때만 흙을 쪼갠다. 도발의 닻과 방어의 어깨판은 서로 다른 때에 풀린다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#161329',steel='#405276',blue='#789bc4',silver='#c9edff',white='#fffde0',
    wine='#7e1532',red='#eb3420',fire='#ff731d',brass='#9c451b',gold='#ffc434',lemon='#fff899',
    deep='#0d4074',sea='#099cce',ice='#83fffa';
function read(c,events,i){
  var v=c.V,a=c.moor,e=events[i],ids=e.ids||[];
  if(!e.last)return;
  a.landed=v.gclk;a.x=e.from[0]*16+8;a.y=e.from[1]*16+14;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(h.id===a.id){
      if(h.t==='taunt')M.readTaunt(c,h,ids,grip);
      if(a.big&&h.t==='buff')M.bestow(c,events,i,'def',plate);
    }
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side||ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.type==='phys'&&h.by===a.id&&h.v>0)
      a.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+7});
    // 벽이나 다른 병사에게 막히면 밀기 사건이 있어도 길은 그리지 않는다.
    if(h.t==='knock'&&!h.pull&&(w.tx!==h.x||w.ty!==h.y))
      a.push.push({id:h.id,x:w.tx*16+8,y:w.ty*16+13,dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16});
  }
  c.boom('quakeHit').shake(a.big?.45:.32);
  if(a.hits.length)c.sfx('meteorHit').stop(a.big?.09:.065);
  if(!v.calmN)c.light(e.from[0],e.from[1],44,a.big?ice:gold,.74,.32).pose('sink',.18,4);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('incredible',big),{guest:'incredible',tier:big?5:4,own:1,
    motion:big?'두 닻을 내려찍고 닻날로 어깨 감싸기':'큰 닻을 내리쳐 땅 가르기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.47).castPose(red).sfx('press');
      M.windup(c,'rise',c.e.dur,3);
      var a=M.bindCast(c,'moor',read,{big:big,x:c.ux*16+8,y:c.uy*16+14,sign:c.u.face<0?-1:1,
        owner:c.u,wind:c.e.dur,hits:[],push:[],calls:[]});
      if(!c.on&&!c.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      c.fx('moorBed',{a:a,dur:c.e.dur+1.34});
      c.fx('moorSpray',{a:a,dur:c.e.dur+.84});
    },cancel:M.cancelCast
  });
});
// 날을 접어 올리는 축은 붉은 자루 아래에 숨긴다. 각성 때는 두꺼운 금테가 방어판으로 이어진다.
function fluke(g,b,small){
  poly(g,ink,[-4,-4,9,-6,17,-12,12,-14,28,-27,29,-6,24,-9,20,-4,10,2,0,4,-4,1]);
  poly(g,b?brass:steel,[-3,-3,10,-5,19,-12,15,-14,27,-24,27,-9,24,-11,19,-5,9,1,1,2]);
  poly(g,b?gold:blue,[-2,-3,10,-5,19,-12,15,-14,27,-24,26,-12,23,-14,17,-7,7,-3]);
  poly(g,b?lemon:silver,[0,-3,9,-6,18,-12,14,-14,27,-25,21,-14,16,-9,10,-4]);
  poly(g,white,[19,-15,27,-25,24,-17]);
  if(!small){
    poly(g,ink,[9,-5,12,-7,16,-2,12,0]);poly(g,red,[10,-5,12,-6,15,-2,13,-1]);
    poly(g,b?ice:white,[20,-8,24,-15,24,-12]);
  }
}
function iron(g,b,small,open){
  for(var i=-1;i<=1;i+=2){
    g.save();g.scale(i,1);g.rotate(-.53*(1-open));fluke(g,b,small);g.restore();
  }
  poly(g,ink,[-6,-5,-4,-32,4,-32,6,-5,0,5]);
  poly(g,wine,[-5,-4,-3,-32,3,-32,5,-5,0,3]);
  poly(g,red,[-4,-6,-3,-30,2,-30,2,-3,0,1]);
  poly(g,fire,[-4,-8,-3,-29,-1,-29,-1,-10]);
  oval(g,0,-36,7,7,ink);oval(g,0,-36,5.6,5.6,b?gold:blue);
  oval(g,-.5,-37,4.5,4.5,lemon);oval(g,0,-36,3.4,3.4,ink);
  poly(g,ink,[-17,-30,-13,-32,12,-32,17,-30,16,-24,4,-24,0,-20,-4,-24,-16,-24]);
  poly(g,brass,[-15,-30,14,-30,15,-25,4,-25,0,-22,-4,-25,-15,-25]);
  poly(g,gold,[-14,-31,13,-31,15,-27,4,-27,0,-24,-4,-27,-15,-27]);
  poly(g,white,[-14,-31,14,-31,10,-29,-13,-29]);
  if(!small){
    for(i=-1;i<=1;i+=2){
      poly(g,ink,[10*i,-31,12*i,-31,12*i,-25,10*i,-25]);
      poly(g,b?ice:fire,[i,-22,i,-9,3*i,-13]);
    }
    poly(g,ink,[-5,-28,0,-33,5,-28,0,-23]);poly(g,b?ice:red,[-3,-28,0,-31,3,-28,0,-25]);
  }
  oval(g,0,-4,6,6,ink);oval(g,0,-4,4.4,4.4,gold);
  poly(g,ink,[-3,-4,0,-7,3,-4,0,-1]);oval(g,0,-4,1.5,1.5,b?ice:white);
}
// 줄이 팽팽해졌다가 땅에 닿으면 두 고리가 처진다.
function chain(g,x,y,dx,dy,h,small){
  var n=small?5:9,tx=x,ty=y;
  for(var j=1;j<=n;j++){
    var k=j/n,bend=4*h*k*(1-k),nx=x+dx*k-(dy?bend:0),ny=y+dy*k+(dy?0:bend);
    var w=Math.hypot(nx-tx,ny-ty)/2+1.6,r=j%2?2.5:1.6;
    place(g,(tx+nx)/2,(ty+ny)/2,Math.atan2(ny-ty,nx-tx),1);
    oval(g,0,0,w,r,ink);oval(g,0,-.3,w-.65,r-.67,blue);
    if(j%2)oval(g,0,0,w-1.4,1,ink);
    g.restore();tx=nx;ty=ny;
  }
}
function drop(g,a,t,d,still,small){
  var b=a.big,u=still?.58:d>=0?1:Math.min(.91,sat(t/a.wind)),rise=out(u/(b?.55:.35));
  var down=sat((u-(b?.63:.28))/(b?.37:.72));down*=down;
  var back=still?0:ramp((d-.13)/.36),open=still?1:.18+.82*ramp(u*1.6),z=(b?.94:1.07)*(.72+.28*rise)*(1-back*.48);
  var arc=b?.97*(1-rise)+.45*rise-.59*down:-.74*(1-rise)-.31*rise+.37*down;
  var gap=b?14+17*rise-6*down+12*back:12+6*rise-6*down+7*back;
  var y=-7-13*rise+19*down-6*back;
  g.save();g.scale(a.sign,1);g.globalAlpha*=1-back;
  var x=gap+sin(arc)*36*z,top=y-cos(arc)*36*z;
  if(b)chain(g,-x,top,2*x,0,5+11*down,small);
  else chain(g,x,top,3-x,-5-top,26-8*down,small);
  for(var s=b?-1:1;s<=1;s+=2){
    g.save();g.scale(s,1);
    if(d>=0&&!still&&d<.21)stroke(g,gap+1,-49,gap,3,0,11*(1-d/.21),b?sea:red,white);
    place(g,gap,y,arc,z);iron(g,b,small,open);g.restore();g.restore();
  }
  g.restore();
}
// 닻의 모서리에서 금이 뻗고, 파인 틈을 물이 뒤따른다.
function split(g,b,k,heat,small){
  var n=small?6:9;
  oval(g,0,0,18*k,7*k,ink);
  for(var i=0;i<n;i++){
    var t=i*pi*2/n-.16,r=(b?1.24:1)*(.83+.18*sin(7*i+2));
    g.save();g.scale(1,.62);g.rotate(t);g.scale(k*r,1);
    poly(g,ink,[0,-6,12,-3,19,-8,31,-4,52,-6,33,-1,22,-2,31,6,17,0,9,5,0,6]);
    poly(g,steel,[11,-3,19,-8,27,-6,19,-5]);
    if(heat>0){
      g.globalAlpha*=heat;
      poly(g,b?sea:red,[0,-5,14,-2,19,-5,32,-3,46,-5,31,-2,19,-2,10,2,0,5]);
      poly(g,b?ice:lemon,[2,-2,12,-1,20,-5,31,-3,19,-3,11,1,0,2]);
    }
    g.restore();
  }
}
X.kind('moorBed',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var d=a.landed==null?-1:v.gclk-a.landed;
  if(d>=1.31)return;
  var still=v.calmN,small=M.compact(v);
  place(g,a.x,a.y,0,1);
  if(d>=0){
    var heat=still?0:1-ramp((d-.15)/.71);
    g.save();g.globalAlpha*=1-ramp((d-.63)/.68);
    split(g,a.big,still?1:out((d+.03)/.19),heat,small);
    g.restore();
    if(heat>0){
      var k=out((d+.016)/.24);
      for(var i=0;i<a.push.length;i++){
        var h=a.push[i],x=h.x-a.x,y=h.y-a.y;
        stroke(g,x,y,x+h.dx*k,y+h.dy*k,2,6*heat,deep,ice);
      }
    }
  }else{
    g.save();g.globalAlpha*=.61;
    oval(g,0,0,(a.big?46:30)*(still?1:.63+.37*ramp((v.gclk-a.at)/a.wind)),6,ink);g.restore();
  }
  if(d>=0&&d<.49&&!still)drop(g,a,v.gclk-a.at,d,still,small);
  g.restore();
}});
// 파도는 맞은 적 바깥으로 휘어진다. 부서진 거품은 본체가 가라앉은 뒤에도 포물선을 그린다.
function breaker(g,b,u,small){
  var k=out(u*2),crest=(.4+.6*k)*(1-ramp((u-.34)/.66)),x=(b?30:18)+k*(b?21:19);
  place(g,x,1+6*k,.56*u,(b?1.16:1)*crest);
  poly(g,deep,[-22,0,-9,-6,0,-16,5,-25,6,-19,17,-29,15,-20,10,-15,20,-18,14,-8,5,-1,-6,2]);
  poly(g,sea,[-18,0,-4,-9,4,-20,4,-14,16,-28,12,-17,8,-11,18,-16,11,-7,3,-2,-7,1]);
  poly(g,ice,[-14,0,-1,-10,6,-22,6,-16,18,-30,14,-20,7,-13,10,-14,2,-6]);
  poly(g,white,[-17,0,-3,-9,6,-23,3,-13,19,-31,14,-20,13,-23,0,-8]);
  if(!small){
    poly(g,silver,[2,-3,16,-14,23,-15,15,-11]);
    poly(g,white,[10,-9,17,-16,23,-15,17,-14]);
  }
  g.restore();
  if(!small)for(var i=0;i<4;i++){
    var h=4*u*(1-u),z=(b?1.38:1.15)*(1-u*u);
    place(g,x+u*(9+5*i)-i*6,-h*(19+11*sin(3.4*i+1))-7,1.4*u+i*.6,z);
    poly(g,sea,[-2,0,0,-5,2,-1,1,2,-1,2]);poly(g,white,[-2,0,0,-5,1,-1,-1,1]);g.restore();
  }
}
X.kind('moorSpray',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  // 힘을 모을 때는 앞에 들고 닿는 순간 병사 뒤로 내려 적의 밀림과 남은 체력이 보인다.
  if(a.landed==null){
    place(g,a.x,a.y,0,1);drop(g,a,v.gclk-a.at,-1,v.calmN,M.compact(v));g.restore();return;
  }
  if(v.calmN)return;
  var d=v.gclk-a.landed,small=M.compact(v);
  if(d>=.76)return;
  place(g,a.x,a.y,0,1);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    breaker(g,a.big,d/.76,small);
    if(!small&&d<.38){
      var u=out(d/.38),x=(a.big?51:41)*u;
      stroke(g,0,7,x,0,25+u*10,9*(1-u),sea,white);
      stroke(g,4,4,22+x,9-33*u,3,7*(1-u),fire,lemon);
    }
    g.restore();
  }
  g.restore();
  if(d>=.18)return;
  for(var i=0;i<a.hits.length;i++){
    var h=a.hits[i],w=v.vu[h.id];if(!w||w.gone||w.u.veil)continue;
    place(g,h.x,h.y,Math.atan2(h.y-a.y,h.x-a.x),(1-d/.18)*(a.big?.89:.7));
    poly(g,red,[-9,0,-2,-3,11,-8,5,-2,21,1,4,3,11,9,-1,3]);
    poly(g,lemon,[-6,0,5,-4,2,0,16,1,2,2,6,5]);g.restore();
  }
}});
// 손 안에는 닻날과 자루만 남긴다. 한쪽을 겨눌 때와 맞아 안으로 접힐 때의 축이 다르다.
function grip(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var h=M.wrist(a,name,pose),l=!v.calmN&&w.lunge,k=l?sin(pi*sat(l.t)):0;
  var walk=!v.calmN&&w.t<1?sin(pi*w.t)*(step===1?1:-1):0;
  var hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0,turn=h.angle-.27+.22*walk-.74*hit;
  if(l){
    var aim=Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1))-turn;
    turn+=k*Math.atan2(sin(aim),cos(aim));
  }
  place(g,h.x+1.2+1.5*k-hit,h.y+.45+.72*walk,turn,h.z*(a.big?.285:.262)*(1+.25*k));
  if(k&&!M.compact(v))stroke(g,-5,-23*k,23,3,4,9*k,sea,white);
  poly(g,ink,[-13,-8,7,-8,12,0,7,8,-13,8]);
  poly(g,red,[-11,-6,6,-6,9,0,5,5,-11,5]);
  poly(g,gold,[-10,-7,-6,-7,-6,6,-10,6]);
  place(g,16,0,-pi/2,.81);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);g.rotate(-.12*(1-k));fluke(g,a.big,true);g.restore();
  }
  oval(g,0,-3,8,8,ink);oval(g,0,-3,5,5,gold);oval(g,0,-3,2.5,2.5,white);
  g.restore();g.restore();
}
function guard(g){
  poly(g,ink,[-12,-3,-11,-12,-6,-16,9,-12,13,-3,6,7,-5,14,-4,6,-11,11]);
  poly(g,brass,[-10,-5,-9,-11,-5,-14,8,-10,11,-3,4,6,-3,10,-2,2,-9,7]);
  poly(g,gold,[-10,-6,-8,-11,-5,-14,8,-10,11,-3,5,3,-2,9,1,-1,-9,5]);
  poly(g,lemon,[-10,-6,-8,-11,-5,-14,8,-10,10,-4,6,-8,-4,-11,-9,-7]);
  poly(g,ink,[-9,-1,-6,-10,5,-7,8,-3,0,5,2,-1]);
  poly(g,red,[-7,-3,-5,-8,4,-6,6,-3,3,0,4,-3]);
  oval(g,-2,-5,2.5,2.5,ice);
}
function plate(g,a,w,v,front,name,pose,step){
  var lift=!v.calmN&&w.t<1?sin(pi*w.t)*(step===1?1:-1):0;
  var hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0;
  var move=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  place(g,-4.4+2*hit+move,-5.4+.62*lift-hit,.14*lift+.72*hit-.27*move,.312+.09*hit);
  guard(g);g.restore();
}
M.solo.incredible={floor:1,delay:.19,span:.64,
  scene:function(g,p){
    var a=p.moor;if(!a||a.cut||a.landed!=null||a.owner.dead||a.owner.veil)return;
    var r=(a.big?44:33)*(.7+.3*p.h);
    for(var s=-1;s<=1;s+=2)stroke(g,p.x+s*(r+10),p.y-16,p.x+s*(r-7),p.y+7,-s*11,3,sea,ice);
  },
  draw:function(g,p,t,v){
    var a=p.moor,w=a&&M.visibleCaster(v,a),r=w&&M.worn(v,w,'plate');
    if(!r||r.a!==a||v.calmN)return;
    // 땅에서 빠진 양쪽 닻날이 방어판으로 포개진다. 시전자가 움직인 만큼 도착점도 옮긴다.
    var k=ramp(t),h=sin(pi*k),dx=w.x*16+8-(w.u.face<0?-4:4)-a.x,dy=w.y*16+10-a.y;
    for(var s=-1;s<=1;s+=2){
      var x=a.x+s*(47-47*k)+dx*k,y=a.y-6+(dy+6)*k-21*h;
      stroke(g,a.x+s*32,a.y+3,x,y,-s*8,6*h,sea,ice);
      place(g,x,y,s*(-1.28+1.28*k),.85-.51*k);guard(g);g.restore();
    }
  }
};
})(DS);
