// 다섯 발은 점점 짧게 당긴다. 스무 발은 날아가는 도중에도 다음 화살을 내보내되, 떨어지는 곳은 실제 박자마다 확인한다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,place=P.place,stroke=P.stroke,ramp=P.ramp,out=P.out;
var sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#11152a',iron='#304456',steel='#78a4bb',ice='#c0f8ff',white='#fffde4',gold='#ffb536',sun='#fff088',
    pine='#064846',jade='#00ab67',mint='#58ffae',lime='#c0ff43';
function point(v,id){
  var w=v.vu[id];if(!w||w.gone||w.u.veil)return;
  return {id:id,x:w.x*16+8,y:w.y*16+5};
}
function read(c,ev,i){
  var a=c.splitflight,e=ev[i],v=c.V;
  if(a.cut||a.end||e.id!==a.id||e.qid!==c.qid||e.sk!==c.e.sk)return;
  var id=e.ids[0],b={at:v.gclk,id:id,target:point(v,id),from:point(v,a.id),links:[],gifts:[]},part=b;
  a.taps.push(b);a.target=id;if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='chain'&&h.id===a.id&&h.a===part.id){
      part={from:part.target,id:h.b,target:point(v,h.b)};
      b.links.push(part);
    }
    if(h.t==='gauge'&&e.last&&h.by===a.id&&h.v>0)b.gifts.push({id:h.id,amount:h.v});
    if(h.id!==part.id||!(h.v>0))continue;
    if(h.t==='hit'&&h.by===a.id&&(part===b?h.series===c.qid:!h.series))part.hit=true;
    if(h.t==='shd')part.guard=true;
  }
  if(!M.visibleCaster(v,a)||!b.target||!c.vis((b.target.x-8)/16,(b.target.y-5)/16))return;
  if(e.last){
    if(b.hit||b.links.some(function(p){return p.hit;}))c.boom('arc_thock').shake(a.big?.28:.16).stop(a.big?.047:.03);
    else if(b.guard)c.sfx('guard');
  }else if(b.hit&&a.taps.length%(a.big?4:2)===1)c.sfx(a.big?'arc_volley':'arc_twang');
}
// 연쇄는 번개 대신 앞 촉에서 갈라지는 날을 쓴다. 닿은 바로 그 박자의 두 지점을 잇는다.
function split(c,from,to,i){
  var b=c.splitflight.end,p=b&&b.links[i];
  if(p&&p.from&&p.target&&p.hit&&!c.calm)c.light(to[0],to[1],15,lime,.42,.14);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('greenarrow',big),{guest:'greenarrow',own:1,tier:big?5:4,
    motion:big?'화살통을 비우며 다음 적에게 꺾어 쏘기':'다섯 발을 몰아 쏴 마지막 촉 가르기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.42).castPose(mint).sfx('arc_twang');
      M.windup(c,'back',c.e.dur+.06,big?4.8:3.2);
      var a=M.bindCast(c,'splitflight',read,{big:big,plan:M.beatTimes(c.S),taps:[],target:M.castTarget(c),
        source:c.v,pose:c.windup,side:c.cx===c.ux?c.u.face<0?-1:1:c.cx<c.ux?-1:1});
      if(!c.on&&!c.vis(c.cx,c.cy))return;
      c.fx('forkCase',{a:a,dur:c.e.dur+.65});
      c.fx('forkShot',{a:a,dur:c.e.dur+.72});
    },chain:split,cancel:M.cancelCast
  });
});
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
function gear(g,x,y,r,z){
  place(g,x,y,r,z);
  box(g,-5,-3,10,6,ink);box(g,-3,-5,6,10,ink);box(g,-4,-4,8,8,iron);
  box(g,-4,-2,8,4,gold);box(g,-2,-4,4,8,gold);box(g,-2,-2,4,4,ink);
  box(g,-1,-1,2,2,ice);box(g,-3,-3,3,2,white);g.restore();
}
function head(g,x,y,r,z,hot){
  place(g,x,y,r,z);
  poly(g,ink,[-14,-1,-16,-7,-9,-6,1,0,-9,6,-16,7,-14,1]);
  poly(g,hot?gold:steel,[-11,0,-14,-5,-9,-4,0,0,-9,4,-14,5]);
  poly(g,white,[-12,-4,-8,-4,0,0,-7,-1]);
  poly(g,hot?sun:ice,[-10,1,-2,0,-12,4]);
  box(g,-15,-2,4,4,ink);box(g,-14,-1,3,2,hot?lime:mint);g.restore();
}
function arrow(g,x,y,r,z,hot){
  place(g,x,y,r,z);
  box(g,-31,-1.7,23,3.4,ink);box(g,-30,-.8,19,1.6,hot?sun:ice);
  poly(g,ink,[-21,0,-27,-5,-36,-6,-33,0,-36,6,-27,5]);
  poly(g,jade,[-23,0,-28,-4,-34,-5,-31,0,-34,5,-28,4]);
  poly(g,hot?sun:lime,[-23,0,-29,-1,-34,-5,-28,-4]);
  box(g,-31,0,9,1,white);
  head(g,0,0,0,1,hot);g.restore();
}
function grip(v,a){
  var w=M.visibleCaster(v,a);if(!w||!v.onScreen(w.x,w.y))return;
  var p=!v.calmN&&a.pose&&w.skp===a.pose&&a.pose;
  return {x:w.x*16+8+(p?p.ox:0),y:w.y*16+3+(p?p.oy:0)};
}
// 여분의 화살이 줄면서 통이 가벼워진다. 마지막 촉이 갈라진 뒤에는 게이지가 실제로 오른 아군에게만 깃이 솟는다.
X.kind('forkCase',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||v.sim.result)return;
  var b=grip(v,a),s=a.side,t=v.calmN?.15:v.gclk-a.at;
  var d=a.end?v.calmN?.19:v.gclk-a.end.at:0,q=out(d/.39);
  if(b){
    place(g,b.x-s*7,b.y+5,0,1);g.scale(s,1);g.globalAlpha*=1-ramp(d/.42);
    P.oval(g,4,5,13,2.4,'rgba(6,13,30,.48)');
    place(g,-1-5*q,2,-.44-.08*sin(15*t)-q,.68);
    var n=Math.ceil((a.plan.length-a.taps.length)/(a.big?4:1));
    for(var j=0;j<n;j++)arrow(g,0,-3,(j-2)*.18+pi/2,.68+(j%2)*.09,a.big);
    poly(g,ink,[-9,-15,9,-15,6,3,2,6,-6,4]);
    poly(g,pine,[-7,-13,7,-13,4,2,2,4,-4,2]);
    box(g,-7,-13,14,3,gold);box(g,-7,-13,10,1,sun);
    box(g,-5,-9,2,9,jade);box(g,-4,1,8,2,steel);
    if(a.big)gear(g,1,-5,t*5,.78);
    g.restore();g.restore();
  }
  if(!a.end||d>=.56)return;
  for(var i=0;i<a.end.gifts.length;i++){
    var h=a.end.gifts[i],w=v.vu[h.id];if(!w||w.u.dead||w.gone||w.u.veil)continue;
    place(g,w.x*16+8,w.y*16+14-6*q,0,.8+.01*h.amount);
    g.globalAlpha*=1-ramp((d-.26)/.3);
    for(var k=-1;k<=1;k+=2){
      g.save();g.scale(k,1);
      poly(g,pine,[3,2,14,-7,13,0,8,4]);
      poly(g,mint,[4,2,13,-5,12,-1,8,2]);
      box(g,11,-5-6*q,2,3,sun);g.restore();
    }
    g.restore();
  }
}});
// 위아래 도르래에 줄을 걸고 활채가 휘는 만큼 축을 돌린다.
function bow(g,x,y,r,big,pull,small){
  place(g,x,y,r,big?1:.83);
  var end=-5-5*pull,h=23-3*pull,n=-5-12*pull;
  for(var j=-1;j<=1;j+=2){
    g.save();g.scale(1,j);
    stroke(g,n,0,end,h,0,1.8,jade,white);
    poly(g,ink,[-2,0,3,0,7,10,6,15,end+3,h+1,end-1,h-3,1,12]);
    poly(g,pine,[0,1,2,1,5,10,5,14,end+2,h,end,h-2,2,12]);
    poly(g,mint,[2,1,6,10,5,14,end+2,h,3,13]);
    poly(g,jade,[1,6,10,10,4,12,0,8]);
    poly(g,lime,[1,5,10,10,4,9]);
    if(big){
      stroke(g,end,h,-2,-h,2,1,steel,ice);
      gear(g,end,h,pull*2,1.06);
      if(!small)gear(g,4,11,-pull*3,.57);
    }else box(g,end-1,h-2,4,4,gold);
    g.restore();
  }
  box(g,-2,-5,5,10,ink);box(g,-1,-4,2,8,gold);box(g,n-2,-1,4,2,sun);g.restore();
}
function loose(g,a,v,w,small){
  var n=a.taps.length,prev=n?a.plan[n-1]:0,dt=a.plan[n]-prev;
  var t=v.calmN?prev+dt*.43:v.gclk-a.at,u=sat((t-prev)/dt);
  var h=point(v,a.target),big=a.big,z=big?1:.83;
  if(h&&v.vu[h.id].u.dead)h=null;
  var r=h?Math.atan2(h.y-w.y,h.x-w.x):a.side<0?pi:0;
  var rise=big?-.35*(cos(r)<0?-1:1):0;
  var pull=1-ramp((u-.12)/.38)+ramp((u-.61)/.39);
  var x=w.x+10*cos(r),y=w.y+10*sin(r);
  bow(g,x,y,r+rise,big,pull,small);
  if(!h)return;
  var dx=h.x-x,dy=h.y-y,L=Math.hypot(dx,dy),s=cos(r)<0?-1:1;
  // 추격 중에는 활에서 막 떠난 것과 하늘에 뜬 것, 내리꽂히는 화살이 한 궤도를 잇는다.
  var count=big&&!small?3:1;
  for(var j=count-1;j>=0;j--){
    var k=n+j;if(k>=a.plan.length)continue;
    var span=count===1?dt:Math.min(3,k+1)*dt;
    var f=sat(1-(a.plan[k]-t)/span);if(j&&f<=0)continue;
    var q=big?f:ramp((f-.16)/.84),e=4*q*(1-q);
    var height=big?-s*(22+(k%3)*3):(k%2?6:-6);
    var l=Math.min(9,L*.27),d=l+(L-l)*q,off=height*e;
    var angle=Math.atan2(4*height*(1-2*q),L-l);
    place(g,x,y,r,1);
    if(!small&&q>.13)stroke(g,0,0,d,off,off*q,big?4:3,pine,k%2?lime:mint);
    arrow(g,d,off,angle,z*(big?.65:.89),k===a.plan.length-1);
    g.restore();
  }
}
function strike(g,h,last,big,d,small){
  if(!h.from||!h.target||(!h.hit&&!h.guard))return;
  var dx=h.target.x-h.from.x,dy=h.target.y-h.from.y;
  var r=Math.atan2(dy,dx)+(big?(dx<0?-.89:.89):0);
  var u=sat(d/(last?.47:.123));if(u>=1)return;
  place(g,h.target.x,h.target.y,r,1);g.globalAlpha*=1-ramp((u-.48)/.52);
  if(h.guard)stroke(g,-4,-10,-4,10,-9,5,steel,ice);
  if(h.hit){
    if(h.links&&(last||!small))arrow(g,0,0,.12*sin(u*18)*(1-u),last?.78:.56,last);
    if(last&&h.links&&!small){
      // 끝 화살이 멎으면 양쪽 깃이 뒤로 접히면서 줄기에 모인 빛이 풀린다.
      for(var s=-1;s<=1;s+=2){
        var q=out(u),end=-14-25*q;
        stroke(g,0,0,end,s*(3+11*q),s*(6+4*q),4*(1-u),pine,mint);
        poly(g,lime,[end-10,s*(5+14*q),end,s*(2+9*q),end+9,s*(5+9*q)]);
      }
    }
    var z=(last?(h.links?1.16:.84):.62)*(1-.54*u);
    place(g,0,0,-.28,z);
    poly(g,last?gold:jade,[-13,-1,-3,-3,2,-13,3,-3,15,1,3,3,0,12,-2,3]);
    poly(g,white,[-10,0,-2,-2,1,-9,2,-2,11,1,2,2,0,8,-1,2]);
    g.restore();
  }
  g.restore();
}
X.kind('forkShot',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut||v.sim.result)return;
  var w=grip(v,a),n=a.taps.length,b=a.taps[n-1],small=M.compactCast(v);
  if(w&&!a.end&&n<a.plan.length)loose(g,a,v,w,small);
  if(!b)return;
  var d=v.calmN?.04:v.gclk-b.at;
  strike(g,b,!!a.end,a.big,d,small);
  for(var i=0;i<b.links.length;i++){
    var h=b.links[i],x=h.from,y=h.target;if(!x||!y||(!h.hit&&!h.guard))continue;
    var q=v.calmN?.85:out((d+.01)/(.14+i*.05)),s=i?1:-1;
    var dx=y.x-x.x,dy=y.y-x.y,r=Math.atan2(dy,dx),len=Math.hypot(dx,dy);
    place(g,x.x,x.y,r,1);g.globalAlpha*=1-ramp((d-.19)/.36);
    stroke(g,0,0,len,0,s*9,4,jade,lime);
    head(g,len*q,16*s*q*(1-q),s*(1-2*q)*.71,.84,true);g.restore();
    strike(g,h,true,false,d,true);
  }
}});
M.solo.greenarrow={floor:1,delay:.02,span:.61,
  scene:function(g,p){
    var a=p.splitflight,w=a&&a.source;
    if(!w||a.cut||a.end||w.u.veil||w.u.dead||w.gone)return;
    var s=a.side,t=p.t;
    for(var j=0;j<2;j++){
      var q=(t*4+j*.5)%1,x=w.x*16+8-s*(3+21*q),y=w.y*16+11;
      stroke(g,x,y-1-j*3,x+s*18,y,-5,2,jade,mint);
    }
  },
  draw:function(g,p,t,v){
    var a=p.splitflight,b=a&&a.end;if(!b||a.cut||!b.hit||!b.target||v.sim.result)return;
    // 마지막 화살촉이 열리면서 축을 잡던 두 조각이 회전하며 땅에 떨어진다.
    for(var j=-1;j<=1;j+=2){
      var x=b.target.x+j*(3+19*out(t)),y=b.target.y+10+5*j*t;
      P.oval(g,x,y,5,1.7,'rgba(9,18,33,.48)');
      place(g,x,y-17*sin(t*pi)-5*Math.abs(sin(t*3*pi)),j*t*8,.79);
      box(g,-5,-3,10,6,ink);box(g,-4,-2,8,4,gold);box(g,-3,-2,5,2,sun);box(g,1,-3,2,6,steel);
      g.restore();
    }
  }
};
})(DS);
