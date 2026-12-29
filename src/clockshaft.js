// 화살대를 시곗바늘로 쓴다. 적이 밀려도 멈춘 시간과 쌓인 피해는 그 몸에서 읽는다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,ramp=P.ramp,out=P.out,stroke=P.stroke;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,tau=pi*2,sat=D.stellar.brush.sat;
var ink='#10203b',navy='#123865',lake='#087eb4',blue='#47e8ff',ice='#d3ffff',white='#ffffff',
    brown='#873d25',brass='#d77a2d',gold='#ffc04b',sand='#fff3a7',jade='#13b78c',mint='#9bffc1';
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
function star(g,x,y,r,c){
  box(g,x-r,y-1,2*r,2,c);box(g,x-1,y-r-1,2,2*r+2,c);box(g,x-2,y-2,4,4,c);
}
function jewel(g,x,y,b){
  box(g,x-3,y-2,6,4,ink);box(g,x-2,y-3,4,6,ink);
  box(g,x-2,y-1,4,2,b?gold:jade);box(g,x-1,y-2,2,4,b?sand:mint);box(g,x-1,y-1,2,1,white);
}
function read(c,ev,i){
  var a=c.clockshaft,v=c.V,id=ev[i].ids[0],w=v.vu[id];
  a.end=v.gclk;
  if(!w||w.gone||w.u.side===c.u.side)return;
  a.target=id;a.x=w.x*16+8;a.y=w.y*16+6;
  var s=w.u._wSt;
  while(++i<ev.length){
    var e=ev[i];if(M.beatBoundary(e.t))break;
    if(e.id!==id||e.by!==a.id)continue;
    if(e.t==='hit'&&e.v>0&&(!e.series||e.series===c.qid))a.hit=true;
    // 우두머리는 행동을 붙잡는 시간과 피해를 모으는 시간이 다르다. 두 시계를 섞지 않는다.
    if(e.t==='wiHold'&&s&&s.by===a.id&&s.t>v.sim.t){
      a.lock=s;a.until=w.u._wHoldT;
      a.span=s.t-v.sim.t;
    }
  }
  if(!a.lock&&!a.hit)return;
  if(a.lock&&c.vis(w.x,w.y))c.clockArt=c.fx('clockLatch',{a:a,dur:a.span+.67});
  if(w.u.veil||!M.visibleCaster(v,a))return;
  if(!a.fired)c.sfx('arrow');
  c.boom('freeze').shake(a.big?.38:.23).stop(a.big?.08:.05);
  if(!c.calm){
    c.lunge().light(w.x,w.y,a.big?46:34,blue,.65,.37);
    if(a.big)c.flash(ice,.06);
    if(!M.compactCast(v))c.spray(w.x,w.y-.18,[blue,ice,gold],a.big?13:8,-pi/2,2.4,{spd:78,up:32,life:.39,size:2});
  }
  if(a.lock)c.at(.29,function(){
    if(active(v,a))c.sfx('press');
  });
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('link',big),{guest:'link',own:1,tier:big?5:4,
    motion:big?'모래시계를 뒤집고 화살로 시간 묶기':'시곗바늘을 쏴 시간 멈추기',
    cast:function(c){
      D.WI_FXH.con(c);c.castPose(big?gold:blue).dim(c.e.dur+.81).sfx('runeTick');
      var id=M.castTarget(c),dur=c.e.dur;
      var a=M.bindCast(c,'clockshaft',read,{big:big,target:id,source:c.v,victim:c.V.vu[id],
        ox:c.ux*16+8,oy:c.uy*16+6,x:c.cx*16+8,y:c.cy*16+6,dur:dur,go:dur*(big?.61:.3)});
      if(!c.on&&!c.vis(c.cx,c.cy))return;
      M.windup(c,'back',big?.42:.16,big?3:2);
      c.fx('clockBow',{a:a,dur:dur+.62});
      c.at(a.go,function(){
        var u=M.visibleCaster(c.V,a);
        if(!u||a.end!=null||a.victim&&(a.victim.gone||a.victim.u.dead||a.victim.u.veil))return;
        a.ox=u.x*16+8;a.oy=u.y*16+6;a.fired=true;c.sfx('arrow');
      });
    },cancel:M.cancelCast
  });
});
function arrow(g,b){
  box(g,-32,-2,25,4,ink);box(g,-31,-1,22,2,gold);box(g,-30,-1,21,1,sand);
  for(var j=-1;j<=1;j+=2){
    g.save();g.scale(1,j);
    poly(g,ink,[-32,0,-36,6,-28,6,-20,0]);
    poly(g,b?gold:jade,[-31,0,-34,5,-28,5,-22,0]);
    poly(g,b?sand:mint,[-30,0,-34,5,-31,5,-25,0]);
    g.restore();
  }
  poly(g,ink,[0,0,-10,-7,-17,-7,-13,0,-17,7,-10,7]);
  poly(g,lake,[-2,0,-11,-6,-15,-6,-11,0,-15,6,-11,6]);
  poly(g,blue,[-2,0,-13,-5,-10,0,-14,5]);
  poly(g,white,[-2,0,-13,-5,-10,0]);jewel(g,-12,0,b);
}
// 바깥쪽 활채는 태엽처럼 펴지고 양 끝 금속 고리에 걸린 시위가 한 번 튕긴다.
function limb(g,b,p,n,open,small){
  var x=-8-8*p,y=31-5*p;
  stroke(g,n,0,x,y,0,3,navy,blue);stroke(g,n,0,x,y,0,1.4,ice,white);
  poly(g,ink,[-3,1,3,1,9,11,9,16,x+5,y+2,x+5,y+8,x-5,y+5,x-5,y-1,0,14]);
  poly(g,b?brass:jade,[-1,2,2,2,7,11,7,16,x+3,y+1,x+3,y+6,x-3,y+4,x-3,y,2,14]);
  poly(g,b?gold:mint,[2,2,7,11,7,16,x+3,y+1,x+3,y+6,x,y+2,4,15]);
  poly(g,ice,[5,9,7,11,7,16,x+3,y+1,5,15]);
  if(b){
    place(g,3,10,.7-1.15*open,1);
    poly(g,ink,[0,0,7,0,11,6,11,13,6,20,-6,25,0,16]);
    poly(g,lake,[1,2,6,2,9,7,9,13,5,19,-2,22,3,15]);
    poly(g,blue,[5,3,9,7,9,13,5,19,-2,22,6,14]);
    poly(g,white,[9,8,9,13,5,19,0,21,7,13]);
    g.restore();
  }
  jewel(g,x,y,true);jewel(g,4,12,!b);
  if(!small){
    for(var i=1;i<=3;i++)box(g,6+i*2,4+i*3,3,1.5,b?sand:ice);
    if(p>.65)star(g,x,y,4,white);
  }
}
X.kind('clockBow',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,u=M.visibleCaster(v,a),w=v.vu[a.target],done=a.end!=null,b=a.big;
  if(!u||a.target&&(!w||w.gone||w.u.veil||!done&&w.u.dead)||done&&(!a.hit&&!a.lock||v.calmN))return;
  var t=v.calmN?a.go*.93:v.gclk-a.at,dt=done?v.gclk-a.end:0;
  if(dt>.44)return;
  var x=done||!w?a.x:w.x*16+8,y=done||!w?a.y:w.y*16+6;
  var ox=done||a.fired?a.ox:u.x*16+8,oy=done||a.fired?a.oy:u.y*16+6;
  var d=Math.hypot(y-oy,x-ox),z=Math.min(d/43,b?1:.83);
  var open=(b?out(t/.22):1)*(1-ramp((dt-.13)/.29)),r=t-a.go;
  var pull=r<0?ramp(t/a.go):1-out(r/.09),n=-8-23*pull+(r>0?sin(62*r)*4*(1-ramp(r/.25)):0);
  place(g,ox,oy,Math.atan2(y-oy,x-ox),1);
  place(g,12,0,0,z);g.globalAlpha*=1-ramp((dt-.14)/.29);g.scale(1,.54+.46*open);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);limb(g,b,pull,n,open,M.compactCast(v));g.restore();
  }
  box(g,-2,-6,6,12,ink);box(g,-1,-5,4,10,gold);box(g,0,-5,2,10,sand);g.restore();
  var q=done?1:ramp(r/(a.dur-a.go)),tip=r<0?12+(n+32)*z:12+z+(d-12-z)*q;
  if(q>0&&dt<.22){
    g.save();g.globalAlpha*=1-ramp(dt/.22);
    stroke(g,5,0,tip+9,0,0,7,lake,blue);stroke(g,8,0,tip+9,0,0,3,ice,white);
    g.restore();
  }
  if(!done){place(g,tip,0,0,z);arrow(g,b);g.restore();}
  g.restore();
}});
function active(v,a){
  var w=v.vu[a.target];
  if(a.cut||!a.lock||v.sim.result||!w||w.gone||w.u.dead||w.u.veil)return;
  if(w.u._wSt===a.lock&&v.sim.t<a.lock.t)return w;
}
// 시계의 가장자리를 여덟 조각으로 깎고, 남은 시간만큼 눈금을 밝힌다.
function dial(g,b,t,left,small,charge){
  var r=b?27:24;
  for(var i=0;i<12;i++){
    var lit=i<12*left,top=i%3===0;
    place(g,0,0,i*pi/6,1);
    poly(g,ink,[-8,-r+3,-7,-r-2,7,-r-2,8,-r+3,5,-r+5,-5,-r+5]);
    box(g,-6,-r-1,12,4,lit?brass:navy);
    box(g,-6,-r,12,2,lit?(b?gold:blue):lake);
    box(g,-5,-r,10,1,lit?(b?sand:white):blue);
    if(top){
      box(g,-3,-r-5,6,7,ink);box(g,-2,-r-4,4,5,brass);
      box(g,-2,-r-4,4,2,gold);box(g,-1,-r-5,2,8,sand);
      poly(g,ink,[-4,-r+2,4,-r+2,0,-r+10]);
      poly(g,lit?ice:lake,[-2,-r+2,2,-r+2,0,-r+7]);
    }else if(!small)box(g,-1,-r+3,2,4,lit?white:lake);
    if(charge&&i%3===1)jewel(g,0,-r+1,true);
    g.restore();
  }
  // 한 발이 돌아서 긴 바늘이 된다. 짧은 바늘과 엇갈리는 순간 바늘 둘 다 멎는다.
  place(g,0,0,pi*.8-tau*(1-t),.64);
  g.translate(29,0);arrow(g,b);g.restore();
  place(g,0,0,-.62+pi*.8*(1-t),1);
  poly(g,ink,[-3,-2,7,-3,14,0,7,3,-3,2]);
  poly(g,gold,[0,-1,6,-2,12,0,6,2,0,1]);box(g,0,-1,7,1,sand);
  g.restore();jewel(g,0,0,true);
}
// 모래알이 허리를 지나갈 때 뒤집힌다. 멈춘 모래는 풀리기 전까지 반대편으로 넘어가지 않는다.
function glass(g,t,b,small){
  var q=ramp(t/.38),tip=pi*(1-q);
  place(g,0,0,tip,1);
  for(var j=-1;j<=1;j+=2){
    g.save();g.scale(j,1);
    box(g,9,-14,3,28,ink);box(g,10,-13,1,26,brass);
    if(!small){box(g,10,-10,1,6,sand);box(g,10,3,1,7,gold);}
    jewel(g,10,0,b);g.restore();
    g.save();g.scale(1,j);
    box(g,-11,13,22,5,ink);box(g,-13,14,26,3,ink);
    box(g,-12,14,24,2,brass);box(g,-9,16,18,1,gold);box(g,-8,14,16,1,sand);
    poly(g,ink,[-10,14,-10,9,-8,5,-3,0,3,0,8,5,10,9,10,14]);
    poly(g,lake,[-9,13,-9,9,-7,5,-2,0,2,0,7,5,9,9,9,13]);
    poly(g,navy,[-6,13,-7,8,-1,0,1,0,5,9,5,13]);
    poly(g,blue,[-8,13,-8,8,-2,1,-6,9,-6,13]);
    box(g,-8,8,1,4,white);box(g,7,8,1,3,blue);g.restore();
  }
  var h=11-5*q,m=11-6*q;
  poly(g,gold,[-h*.6,-h,h*.6,-h,1,0,-1,0]);
  box(g,-h*.6,-h,h*1.2,1,sand);
  poly(g,brass,[-7,13,-5,m+3,0,m,5,m+3,7,13]);
  poly(g,gold,[-6,12,-4,m+3,0,m,4,m+3,5,12]);
  if(!small)box(g,-2,m+1,3,1,sand);
  for(var i=0;i<3;i++)box(g,-1,(i/3+Math.min(t,.38)*2.4)%1*m,1.5,1.4,sand);
  g.restore();
}
// 시계 아래에서 사슬이 죄인다. 발이 풀린 뒤에는 남은 피해를 알리는 시계만 둔다.
function chain(g,open,b,charge){
  for(var j=-1;j<=1;j+=2){
    place(g,0,6,0,1);g.scale(j,1);
    for(var k=0;k<3;k++){
      var x=(5+k*5)*open,y=-k*k*1.5;
      place(g,x,y,-k*.47,1);
      box(g,-4,-2,8,4,ink);box(g,-3,-3,6,6,ink);
      box(g,-3,-1,6,2,b?gold:blue);box(g,-2,-2,4,4,b?gold:blue);
      box(g,-2,-1,4,2,navy);box(g,-2,-2,3,1,white);
      g.restore();
    }
    g.restore();
  }
  jewel(g,0,6,charge||b);
}
function unwind(g,t,b,charge,small){
  var q=out(t),h=sin(pi*t),r=charge?27:11;
  g.globalAlpha*=1-ramp((t-.38)/.62);
  for(var i=0;i<(small?4:8);i++){
    place(g,0,0,i*(small?pi/2:pi/4)+q*.72,1);
    place(g,0,-9-r*q,1.4*q,1-t*.5);
    box(g,-4,-2,8,4,ink);box(g,-4,-1,8,2,b?gold:blue);box(g,-3,-1,4,1,white);
    g.restore();
    if(charge)stroke(g,0,-5,0,-14-31*q,-7,5*h,brass,sand);
    g.restore();
  }
  if(charge){star(g,0,0,19*h,gold);star(g,0,0,11*h,white);}
}
// 시전자가 자리를 떠나도 이미 박힌 시계는 표적의 것이다. 새 화살이 박히면 옛 시계와 파편은 그리지 않는다.
X.kind('clockLatch',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=v.vu[a.target],b=a.big,s=a.lock;
  if(a.cut||!w||v.sim.result||w.gone||w.u.dead||w.u.veil||w.u._wSt&&w.u._wSt!==s)return;
  var x=w.x*16+8,y=w.y*16+5,charge=s.acc>0,small=M.compactCast(v),still=v.calmN;
  // 밀린 거리와 공격할 때 몸을 내미는 만큼만 옮긴다. 이동 중에는 사슬과 시계가 살짝 들린다.
  if(!still){
    var l=w.lunge,h=w.hit,push=l?sin(pi*sat(l.t))*4:0,kick=h?sin(pi*sat(h.t))*(h.k||0):0;
    if(l){x+=push*l.dx;y+=push*l.dy;}
    if(h){x+=kick*h.dx;y+=kick*h.dy;}
    if(w.t<1)y-=2*sin(pi*w.t);
  }
  var t=v.gclk-a.end,dt=v.gclk-s.t;
  if(!active(v,a)){
    if(still||dt<0||dt>.44||v.sim.t<s.t)return;
    place(g,x,y-11,0,1);unwind(g,dt/.44,b,charge,small);g.restore();return;
  }
  var left=sat((s.t-v.sim.t)/a.span),close=still?1:ramp((t-(b?.68:.49))/.31);
  var grow=still?1:.48+.52*out(t/.15),k=grow*(1-.64*close);
  var cy=y-(b?3:0)-(b?20:23)*close;
  place(g,x,cy,0,k);
  g.save();g.globalAlpha*=.19+.63*close;P.oval(g,0,0,b?26:23,b?26:23,navy);g.restore();
  dial(g,b,still?1:out(t/.35),left,small||close===1,charge);
  if(!small&&t<.22)star(g,0,0,16*(1-ramp(t/.22)),white);
  g.restore();
  if(b&&close<1){
    place(g,x,y-36+13*close,0,1-.68*close);
    g.globalAlpha*=1-close;glass(g,t,true,small);g.restore();
  }
  if(w.u._wHoldT===a.until&&v.sim.t<a.until){
    place(g,x,y,0,.93-.28*close);
    chain(g,still?1:out(t/.22),b,charge);g.restore();
  }
  if(charge){
    place(g,x,cy,0,1);
    var power=Math.min(4,1+Math.floor(s.acc*12/Math.max(1,w.u.mhp)));
    for(var i=0;i<power;i++)jewel(g,((i%2)?1:-1)*(12+6*(i>>1)),0,true);
    g.restore();
  }
}});
M.solo.link={floor:0,delay:.04,span:.8,
  scene:function(g,p){
    var a=p.clockshaft,u=a&&a.source,w=a&&a.victim;
    if(!a||a.cut||a.end!=null||!u||u.gone||u.u.dead||u.u.veil||!w||w.gone||w.u.dead||w.u.veil)return;
    var q=out(p.t/a.dur);
    place(g,w.x*16+8,w.y*16+5,0,1);
    for(var i=0;i<4;i++){
      g.rotate(pi/2);var d=29-14*q;
      box(g,-3,-d,6,3,navy);box(g,-2,-d,4,2,gold);
      poly(g,ice,[-2,-d+2,2,-d+2,0,-d+6]);
    }
    g.restore();
  },
  // 두 줄의 모래가 시계 양옆으로 휘감기며 금속 걸쇠를 누른다.
  draw:function(g,p,t,v){
    var a=p.clockshaft,w=a&&active(v,a);if(!w)return;
    var q=ramp(t),lift=sin(t*pi);
    place(g,w.x*16+8,w.y*16+5,0,1);
    for(var j=-1;j<=1;j+=2){
      g.save();g.scale(j,1);
      var x=12+22*lift,y=-35+37*q;
      stroke(g,10,-33,x,y,13,4*lift,brass,sand);
      for(var i=0;i<5;i++){
        var f=sat(t-i*.043);
        box(g,11+22*sin(pi*f),-35+37*ramp(f),2,2,i%2?sand:gold);
      }
      jewel(g,x,y,true);star(g,x,y,5*lift,ice);g.restore();
    }
    g.restore();
  }
};
})(DS);
