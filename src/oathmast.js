// 깃대가 펴지며 창을 보낸다. 각성하면 세 번에 걸쳐 흩어진 날을 모아 한 자루로 벤다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#101326',navy='#172956',blue='#2852a4',sky='#568cf1',brass='#975123',gold='#ffbf37',
    sun='#fff485',white='#fffde2',silver='#bedff8',iron='#576e9f',deep='#073743',
    tide='#008c84',jade='#0ae2ae',mint='#a5ffcf',mist='#eeffff';
function read(c,ev,i){
  var a=c.mast,v=c.V,e=ev[i],ids=e.ids||[],b={at:v.gclk,hits:[]};
  a.taps.push(b);
  if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(e.last){
      if(h.t==='taunt')M.readTaunt(c,h,ids,sword);
      if(h.t==='buff'&&h.s==='shd'&&h.id===a.id&&M.lastBuff(ev,i))M.ward(c,w,h,guard);
      if(a.big&&h.t==='gauge'&&h.by===a.id&&h.v>0&&w&&w.u.side===c.u.side)a.gifts.push({id:h.id,n:h.v});
    }
    if(!w||w.gone||w.u.side===c.u.side||w.u.veil||ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='phys'&&h.v>0)
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+7});
    if(e.last&&h.t==='knock'&&!h.pull&&(w.tx!==h.x||w.ty!==h.y))
      a.push.push({id:h.id,x:w.tx*16+8,y:w.ty*16+13,dx:16*(h.x-w.tx),dy:16*(h.y-w.ty)});
  }
  if(!e.last){
    if(e.t==='beat')c.sfx(a.big?'dark':'slash').shake(a.big?.18:.12);
    if(a.taps.length===a.plan.length-2&&a.big)c.sfx('gandalHorn');
    return;
  }
  c.boom(a.big?'yoruCut':'quakeHit').shake(a.big?.44:.31);
  if(b.hits.length)c.stop(a.big?.09:.06);
  if(!v.calmN)c.light(a.x/16-.5,a.y/16-.5,44,a.big?mint:sun,.8,.32);
  if(v.vu[a.id]&&v.vu[a.id].vow&&v.vu[a.id].vow.a===a)c.sfx('shield');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('gandal',big),{guest:'gandal',tier:big?5:4,own:1,
    motion:big?'흩어진 칼날을 모아 큰 칼로 베기':'깃발 아래서 창을 내지르고 칼로 베기',
    cast:function(c){
      D.WI_FXH.con(c);var plan=M.beatTimes(c.S);
      c.dim(c.e.dur+.47).castPose(big?jade:gold).sfx(big?'dark':'gandalHorn');
      M.windup(c,'rise',plan[0],3.5);
      // 기본 여진은 떠난 자리에서 끝나고, 집중 중에는 이동하면 시전이 끊어진다.
      var from=c.e.from||[c.ux,c.uy],a=M.bindCast(c,'mast',read,{big:big,plan:plan,
        owner:c.u,x:from[0]*16+8,y:from[1]*16+8,s:c.u.face<0?-1:1,
        taps:[],calls:[],gifts:[],push:[]});
      if(!c.on&&!c.tiles.some(function(q){return c.vis(q[0],q[1]);}))return;
      c.fx('mastTrail',{a:a,dur:c.e.dur+1.24});
      c.fx('mastSteel',{a:a,dur:c.e.dur+.86});
    },
    cancel:M.cancelCast
  });
});
// 깃대에 매인 변은 고정하고 한 겹 안쪽의 주름이 바깥 술보다 조금 먼저 출렁인다.
function cloth(g,t,small){
  var n=small?7:12;
  function point(u,h){
    var w=sin(u*7-t*8),f=sin(u*11-t*7+2*h);
    g.lineTo(u*(26+sin(t*5)*1.5)-h*1.6,21*h+u*(w*3+f*1.5+h*3-3));
  }
  function band(col,lo,hi,start,end,tip){
    g.beginPath();g.fillStyle=col;
    for(var j=0;j<=n;j++)point(start+(end-start)*j/n,lo);
    point(tip,(lo+hi)*.5);
    for(j=n;j>=0;j--)point(start+(end-start)*j/n,hi);
    g.closePath();g.fill();
  }
  band(ink,-.08,1.08,0,1.1,.88);band(gold,0,1,0,1,.78);
  band(navy,.09,.91,0,.88,.68);band(blue,.11,.84,.12,.78,.55);
  if(!small){
    var z=.15+.08*cos(t*7);
    band(sky,.11,.79,z,z+.15,z+.09);band(white,0,.05,.08,.92,.68);
    band(iron,.93,.97,.03,.79,.69);
  }
  var h=2*sin(3-t*8);
  place(g,10,10+h,cos(t*7)*.2,1);
  poly(g,ink,[-6,0,0,-8,6,0,0,8]);poly(g,gold,[-4,0,0,-6,4,0,0,6]);
  poly(g,white,[-4,0,0,-6,0,2]);g.restore();
}
function standard(g,t,k,lean,small){
  place(g,0,0,lean,.48+.52*k);
  poly(g,ink,[-2,5,-2,-40,-4,-43,0,-55,4,-43,2,-40,2,5]);
  poly(g,brass,[-1,5,-1,-41,1,-41,1,5]);
  poly(g,silver,[-3,-43,0,-53,3,-43,0,-40]);poly(g,white,[-3,-43,0,-53,0,-40]);
  poly(g,gold,[-1,1,-1,-41,0,-41,0,1]);
  place(g,1,-38,0,1);g.scale(.28+.72*k,1);cloth(g,t,small);g.restore();
  for(var i=0;i<2;i++){
    var y=-39+i*21;
    poly(g,gold,[-3,y-1,3,y-1,3,y+2,-3,y+2]);
    poly(g,white,[-3,y-1,1,y-1,1,y,-3,y]);
  }
  g.restore();
}
function field(g,t,d,k,small){
  var shut=ramp((d-.07)/.41);
  if(shut===1)return;
  g.save();g.globalAlpha*=1-shut;
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    var q=out((t-.07)/.35)*(1-shut);
    place(g,19+5*q,-3+7*shut,0,.97);
    standard(g,t+s*.07,q,.12+.72*(1-q)+.12*k,small);g.restore();
    if(!small){
      place(g,33,4,0,.74);standard(g,t+.61,q,.37+.53*(1-q)+.13*k,true);g.restore();
    }
    g.restore();
  }
  place(g,-9,-7+9*shut,0,1);
  standard(g,t,out(t/.27)*(1-shut),-.09-.11*k,small);g.restore();g.restore();
}
// 금빛 날개는 칼과 방패에 같은 방향으로 달린다. 큰 그림에서만 날개 사이에 보조 날을 편다.
function wing(g,b,small){
  poly(g,ink,[-6,0,-8,-6,-4,-13,9,-19,5,-12,10,-13,6,-6,1,-3,3,0]);
  poly(g,brass,[-5,0,-6,-6,-3,-12,6,-16,2,-9,8,-11,4,-6,-1,-3,2,0]);
  poly(g,gold,[-5,-2,-6,-6,-3,-12,7,-17,1,-9,7,-10,-1,-5]);
  poly(g,white,[-5,-4,-4,-11,8,-18,0,-11]);
  if(!small){
    poly(g,b?jade:sky,[-3,-6,0,-11,5,-14]);
    poly(g,b?mint:silver,[-1,-5,5,-9,10,-8,5,-4,1,-3]);
  }
}
function hilt(g,b,small){
  poly(g,ink,[-19,0,-14,-5,-11,-3,1,-3,1,3,-11,3,-14,5]);
  poly(g,brass,[-17,0,-14,-3,-11,-2,0,-2,0,2,-11,2,-14,3]);
  poly(g,gold,[-17,0,-14,-3,-11,-2,0,-2,0,0,-12,0,-15,2]);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);wing(g,b,small);g.restore();
  }
  poly(g,ink,[-8,0,-1,-8,9,0,-1,8]);
  poly(g,gold,[-6,0,-1,-6,7,0,-1,6]);poly(g,white,[-6,0,-1,-6,7,0,-1,-3]);
  poly(g,b?deep:navy,[-4,0,-1,-4,5,0,-1,4]);
  poly(g,b?jade:sky,[-2,0,-1,-3,4,0,-1,2]);oval(g,-1,-1,1.2,1.2,white);
}
function piece(g,b,i,small){
  var rim=b?mint:silver,line=b?jade:blue,base=b?deep:navy;
  if(i===0){
    poly(g,ink,[-1,-5,8,-10,11,-7,23,-7,18,0,22,7,11,7,8,10,-1,5]);
    poly(g,base,[0,-4,8,-9,11,-6,21,-6,17,0,20,6,11,6,8,9,0,4]);
    poly(g,line,[0,-4,9,-7,11,-5,20,-5,16,0,20,5,9,4]);
    poly(g,white,[1,-5,8,-9,11,-6,21,-6,19,-4,10,-4,7,-6]);
    poly(g,rim,[0,4,8,9,11,6,20,6,18,3,10,3,8,6]);
    if(!small)poly(g,white,[7,0,11,-2,17,0,11,1]);
  }else if(i===1){
    poly(g,ink,[21,-7,37,-7,35,-2,39,6,21,7,17,0]);
    poly(g,base,[22,-6,36,-6,34,-2,37,5,22,6,18,0]);
    poly(g,line,[22,-6,36,-6,34,-2,36,3,19,0]);
    poly(g,white,[22,-6,36,-6,35,-4,21,-4,18,0]);
    poly(g,rim,[19,0,22,6,38,6,36,3,23,4]);
    if(!small)poly(g,white,[21,0,28,-2,34,0,27,1]);
  }else{
    poly(g,ink,[36,-7,43,-7,56,0,43,6,38,6,34,-2]);
    poly(g,base,[37,-6,43,-6,54,0,43,5,39,5,35,-2]);
    poly(g,line,[37,-6,43,-6,53,0,36,0,35,-2]);
    poly(g,white,[35,-2,37,-6,43,-6,54,0,42,-3,37,-3]);
    poly(g,rim,[37,1,39,5,44,5,54,0,43,2]);
    if(!small)poly(g,white,[38,0,43,-1,50,0,42,1]);
  }
}
function blade(g,b,small){
  for(var j=0;j<3;j++)piece(g,b,j,small);
  hilt(g,b,small);
}
// 각 타격의 간격을 따라 세 조각이 차례로 맞물린다. 실제 타격 사건 전에는 마지막 베기를 끝내지 않는다.
function forge(g,a,t,d,small,still){
  var b=a.big,n=a.plan.length,start=a.plan[n-2],span=a.plan[n-1]-start;
  if(!b&&!still&&t<start)return;
  var up=still?1:out((t-start)/span*2),q=still?0:a.end?1:ramp((t-start-.27*span)/(.82*span));
  var away=still?0:ramp((d-.14)/.36),angle=b?-.91-.66*up+1.91*q:-2.61+.32*up+2.05*q;
  var z=b?.93+.21*q:.78+.1*q;
  if(still&&!b)return;
  g.save();g.scale(a.s,1);
  g.globalAlpha*=(1-away)*(b?1:up);
  if(!still&&q>.06){
    var span0=(1-away)*q;
    place(g,0,-3,0,1);g.scale(1,.76);
    for(var i=0;i<3;i++){
      var len=span0*(2.46-i*.26),r=(b?63:49)-i*3;
      g.fillStyle=i===0?(b?tide:blue):i===1?(b?jade:gold):white;
      g.beginPath();
      for(var j=0;j<=18;j++){
        var k=j/18,turn=angle+.11-len*k;
        g.lineTo(cos(turn)*r,sin(turn)*r);
      }
      for(j=18;j>=0;j--){
        k=j/18;turn=angle+.11-len*k;
        var rr=r-(20-i*7)*(1-k);
        g.lineTo(cos(turn)*rr,sin(turn)*rr);
      }
      g.closePath();g.fill();
    }
    g.restore();
  }
  // 각성 칼자루를 시전자 앞에 띄워 모으는 동안 얼굴과 발밑이 보이게 한다.
  place(g,b?9-5*q:-8+12*q,b?-6+2*up+7*q:3-7*up+7*q,angle+.39*away,z*(1-.31*away));
  if(!b||still)blade(g,b,small);
  else{
    for(i=0;i<3;i++){
      var f=2*i,due=a.plan[f+1],part=sat((t-a.plan[f])/(due-a.plan[f])),home=a.taps[f+1]?1:ramp(part*.92);
      var side=i%2?-1:1,xx=11+16*i,dy=side*(23+6*sin(i*2+t*5))*(1-home);
      if(home>0&&home<1)stroke(g,xx,dy-side*22,xx,0,5,9*home,tide,mint);
      place(g,xx,dy,side*(1-home)*1.33,.82+.18*home);g.translate(-xx,0);
      piece(g,true,i,small);g.restore();
    }
    hilt(g,true,small);
  }
  g.restore();g.restore();
}
// 창대를 밀면 쇠촉 안의 푸른 날이 튀어나온다. 창 끝은 실제 피해를 받은 자리에 남는다.
function thrust(g,b,t,small){
  var k=out(t*5),back=ramp((t-.35)/.65);
  place(g,-10+10*k-7*back,0,0,(1-back)*(.71+.29*k));
  if(!small)stroke(g,-29,0,9,0,1,6,b?tide:blue,b?mint:gold);
  poly(g,ink,[-21,-2,-9,-2,-8,-5,-4,-4,8,0,-4,4,-8,5,-9,2,-21,2]);
  poly(g,brass,[-20,-1,-7,-1,-7,1,-20,1]);
  poly(g,b?jade:iron,[-9,0,-7,-4,7,0,-7,4]);poly(g,b?mist:white,[-7,-4,8,0,-6,0]);
  poly(g,gold,[-11,-3,-9,-3,-9,3,-11,3]);g.restore();
}
// 깃발에서 풀린 천은 칼날이 모일수록 짧아진다. 작은 동작에서는 구부러진 폭을 한 번만 그린다.
function veil(g,t,k,small){
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    var u=sin(4*t+s),rise=cos(6*t+s),edge=43+8*k;
    place(g,0,0,0,.9+.12*k);
    stroke(g,0,0,edge,-29+7*u,18+4*rise,15,tide,jade);
    stroke(g,14,-1,edge-8,-39+6*rise,16,7,jade,mint);
    if(!small){
      stroke(g,8,-6,36,-32,9+4*u,5,deep,mint);
      stroke(g,36,-20,edge+5,-36+4*u,7,4,jade,white);
    }
    g.restore();g.restore();
  }
}
function flare(g,b,u,small){
  var rise=out(u*3.6),drop=ramp((u-.28)/.72),h=rise*(1-drop);
  if(h<=0)return;
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    for(var i=0;i<(small?2:4);i++){
      var x=7+(23+i*7)*rise,y=6+i*5,h0=(17+8*cos(i*2+s*.4))*h;
      var dx=(i*2+3)*h,dy=(i===0?1:-1)*h0;
      poly(g,b?deep:navy,[x-13*h,y,x+dx,y+dy,x+3*h,y,x+8*h,y+dy*.51,x+4*h,y+3*h]);
      poly(g,b?jade:gold,[x-11*h,y,x+dx,y+dy,x,y,x+5*h,y+dy*.44,x-1*h,y+1*h]);
      poly(g,white,[x-7*h,y,x+dx,y+dy,x-2*h,y]);
      if(!small){
        place(g,x+u*(8+i*3),y-4*u*(1-u)*(25+i*6),5*u+i,h);
        poly(g,b?jade:gold,[-2,0,0,-5,2,0,0,4]);poly(g,white,[-2,0,0,-5,0,3]);g.restore();
      }
    }
    g.restore();
  }
}
X.kind('mastTrail',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var b=a.big,t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:-1,small=M.compact(v),still=v.calmN;
  if(d>=1.18)return;
  // 깃발은 부대의 뒤에 세워 창과 칼이 닿을 자리를 가리지 않는다.
  if(!b&&(!still||d<0)){
    var last=a.taps[a.taps.length-1];
    place(g,a.x,a.y,0,1);g.scale(a.s,1);
    field(g,still?.63:t,d,still||!last?0:1-ramp((v.gclk-last.at)/.26),small);g.restore();
  }
  place(g,a.x,a.y+5,0,1);
  if(!still&&b&&d<.27){
    g.save();g.globalAlpha*=1-ramp(d/.27);
    veil(g,t,sat(t/a.plan[5]),small);g.restore();
  }
  if(d>=0){
    var k=still?1:out((d+.03)/.19),cold=still?1:ramp((d-.28)/.57);
    g.globalAlpha*=1-ramp((d-.61)/.57);
    g.save();g.scale(a.s,1);g.rotate(b?.32:-.18);
    poly(g,ink,[-58*k,0,-14*k,-3,-21*k,-12,1,-4,30*k,-4,51*k,-11,39*k,-4,65*k,0,8*k,4,15*k,12,-19*k,3]);
    stroke(g,-58*k,0,65*k,0,0,6*(1-cold),b?jade:gold,white);g.restore();
    // 칼은 제자리에서 사라져도 실제 밀린 자국은 한동안 바닥에 남는다.
    for(var i=0;i<a.push.length;i++){
      var z=a.push[i],x=z.x-a.x,y=z.y-a.y-5;
      stroke(g,x,y,x+k*z.dx,y+k*z.dy,3,5,(b?deep:navy),b?jade:gold);
    }
  }
  g.restore();
}});
X.kind('mastSteel',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var b=a.big,t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:-1,still=v.calmN,small=M.compact(v);
  if(d>.8||still&&d>=0)return;
  var n=a.taps.length,last=a.taps[n-1],age=last?v.gclk-last.at:1;
  place(g,a.x,a.y,0,1);
  if(d<.5)forge(g,a,t,d,small,still);
  if(d>=0)flare(g,b,d/.8,small);
  g.restore();
  if(still||!last||age>.25)return;
  for(var i=0;i<last.hits.length;i++){
    var z=last.hits[i],w=v.vu[z.id];if(!w||w.u.veil||w.gone)continue;
    var turn=Math.atan2(z.y-a.y,z.x-a.x)+(n%2?.24:-.24);
    if(d<0){
      place(g,z.x,z.y,turn,(b?.86:.93)*(small?.79:1));thrust(g,b,age/.25,small);g.restore();
    }else{
      var power=1-ramp((age-.05)/.2);
      place(g,z.x,z.y,turn,power);
      poly(g,b?jade:gold,[-10,0,-2,-3,8,-12,4,-3,19,0,4,3,9,10,0,3]);
      poly(g,white,[-7,0,6,-6,3,-1,15,0,3,1,4,5]);g.restore();
    }
  }
}});
// 도발하는 동안에는 평타를 향해 칼을 펴고, 맞을 때는 안으로 당긴다.
function sword(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var h=M.wrist(a,name,pose),l=!v.calmN&&w.lunge,k=l?sin(pi*sat(l.t)):0;
  var walk=!v.calmN&&w.t<1?sin(pi*w.t)*(step===1?1:-1):0;
  var hit=!v.calmN&&w.hit?sin(pi*sat(w.hit.t)):0,turn=h.angle-.95+.24*walk-.48*hit;
  if(l){
    var aim=Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1))-turn;
    turn+=k*Math.atan2(sin(aim),cos(aim));
  }
  place(g,h.x+1.4*k-hit,h.y+.52*walk,turn,h.z*(a.big?.252:.224)*(1+.18*k));
  if(k&&!M.compact(v))stroke(g,0,-37*k,51,0,7,15*k,a.big?jade:gold,white);
  blade(g,a.big,true);g.restore();
}
function shield(g,b,left,stop){
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    poly(g,ink,[-1,-10,7,-11,12,-14,11,4,0,16,-1,15]);
    poly(g,b?deep:navy,[-1,-8,10,-11,9,4,0,14,-1,13]);
    poly(g,b?jade:sky,[0,-7,9,-9,3,8,0,12]);
    poly(g,gold,[0,-10,10,-12,10,4,0,15,0,12,8,3,8,-8,0,-7]);
    poly(g,white,[0,-9,10,-12,8,-10,0,-8]);
    place(g,4,-3,.48+.5*stop,.61);wing(g,b,true);g.restore();g.restore();
  }
  poly(g,ink,[-6,0,0,-10,6,0,0,10]);
  poly(g,stop?white:b?mint:sun,[-4,0,0,-8*left,4,0,0,8*left]);
}
function guard(g,a,w,v,front,name,pose,step){
  var r=w.vow,left=sat(r.shd.p/r.full),still=v.calmN;
  var stop=still||r.block==null?0:1-ramp((v.gclk-r.block-.04)/.24);
  var lift=!still&&w.t<1?sin(pi*w.t)*(step===1?1:-1):0;
  var swing=!still&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  place(g,-4.2+8.8*stop+swing,-4+.72*lift-stop,.28*lift-.4*swing+.49*stop,.28+.09*left+.15*stop);
  shield(g,a.big,left,stop);
  if(stop&&!M.compact(v))for(var s=-1;s<=1;s+=2)stroke(g,4,0,20,s*16,-3*s,6*stop,a.big?jade:gold,white);
  g.restore();
}
M.solo.gandal={floor:1,delay:.24,span:.78,
  scene:function(g,p){
    var a=p.mast;if(!a||a.end||a.cut||a.owner.dead||a.owner.veil)return;
    for(var s=-1;s<=1;s+=2)
      stroke(g,p.x+s*46,p.y+2,p.x+s*(7+5*p.h),p.y+10,s*8,5,a.big?tide:navy,a.big?mint:gold);
  },
  draw:function(g,p,t,v){
    var a=p.mast,w=a&&M.visibleCaster(v,a);
    if(!w||!a.end||v.calmN)return;
    var k=ramp(t),h=sin(pi*k),r=M.worn(v,w,'vow');
    if(r&&r.a===a){
      var dx=w.x*16+8-(w.u.face<0?-4:4)-a.x,dy=w.y*16+12-a.y;
      for(var s=-1;s<=1;s+=2){
        var x=a.x+s*41*(1-k)+dx*k,y=a.y-20*h+dy*k;
        place(g,x,y,s*(1.16-1.16*k),1.53-k);g.scale(s,1);wing(g,true,false);g.restore();
      }
    }
    // 실제로 게이지가 오른 동료에게만 매듭을 보낸다. 보호막이 깨져도 이미 받은 게이지와는 별개다.
    for(var i=0;i<a.gifts.length;i++){
      var z=a.gifts[i],u=v.vu[z.id];if(!u||u.gone||u.u.dead||u.u.veil)continue;
      var px=a.x+(u.x*16+8-a.x)*k,py=a.y+(u.y*16+4-a.y)*k-15*h;
      stroke(g,a.x,a.y,px,py,i%2?12:-12,4*h,tide,jade);
      place(g,px,py,2.4*t,h*(.54+z.n/50));
      poly(g,gold,[-5,0,0,-7,5,0,0,7]);poly(g,white,[-2,0,0,-5,2,0,0,5]);g.restore();
    }
  }
};
})(DS);
