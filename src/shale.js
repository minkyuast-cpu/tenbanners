// 날아온 힘을 돌려주는 돌. 여진의 중심은 시전한 칸에 두고 갈라진 조각만 손으로 거둔다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,ramp=P.ramp,out=P.out;
var ink='#14182a',slate='#373851',ash='#746775',rim='#ccaa87',sand='#ffe5a1',
  deep='#12535d',jade='#30cf93',mint='#acff92',white='#f4ffe1';
// 결을 따라 깨진 사암의 한 면. 잘린 단면과 그 안쪽 옥맥은 손등에 남을 때도 같은 방향이다.
function stone(g,bright,small){
  poly(g,ink,[-10,3,-8,-6,-4,-7,-2,-12,6,-10,10,-4,8,3,3,7,-5,6]);
  poly(g,slate,[-8,3,-7,-5,-1,-8,5,-9,8,-3,6,3,2,5,-4,5]);
  poly(g,ash,[-8,2,-7,-5,-3,-6,-1,-10,5,-9,1,-4,3,-2,-5,0]);
  poly(g,rim,[-7,-4,-3,-7,-1,-10,5,-9,0,-7,-2,-5]);
  poly(g,sand,[-2,-8,-1,-10,5,-9,0,-8]);
  poly(g,deep,[-7,3,-1,-1,1,-5,6,-9,8,-4,6,0,1,2]);
  poly(g,bright?mint:jade,[-7,3,0,-2,1,-5,6,-9,4,-3,0,1]);
  poly(g,bright?white:mint,[-5,2,1,-3,2,-5,6,-9,2,-2]);
  if(!small){
    poly(g,ash,[7,-4,6,2,2,4,4,0]);
    poly(g,rim,[-8,2,-5,-1,-4,-1,-6,2]);
    poly(g,ink,[-4,-7,-1,-4,-5,-5]);
  }
}
function chip(g,big,flash){
  poly(g,ink,[-5,1,-2,-4,5,-7,14,-3,8,5,0,5]);
  poly(g,slate,[-3,1,-1,-3,5,-5,12,-3,7,3,0,3]);
  poly(g,rim,[-2,0,0,-3,5,-6,12,-3,5,-4,2,-1]);
  poly(g,flash?white:big?mint:jade,[0,2,4,-2,12,-3,7,1]);
  poly(g,flash?sand:white,[4,-1,6,-2,12,-3,7,-1]);
}
function keep(a,w,v){return a.guard===w.u._wDf&&a.guard.t>v.sim.t;}
function dress(g,a,w,v,front,name,pose,step){
  var still=v.calmN,back=a.back,dt=back?v.gclk-back.at:1;
  var hit=dt>=0&&dt<.28,k=hit&&!still?1-ramp(dt/.28):0;
  var q=M.wrist(a,name,pose),l=!still&&w.lunge,push=l?sin(pi*l.t):0;
  var walk=!still&&step?1:0,lift=still?0:sin((v.gclk-a.end)*6)*.4;
  if(!front){
    // 등에 붙어 있던 돌이 걸음을 따라 뒤집힌다.
    var sw=walk*.35+push*.6;
    place(g,-4.6-2*walk,-6+lift,.65+sw,q.z*.59);
    g.scale(-1,1);chip(g,a.big,hit);g.restore();
    if(a.big){place(g,-4,-3+lift,.12+sw,q.z*.51);g.scale(-1,1);chip(g,true,hit);g.restore();}
    return;
  }
  var ang=-.86+.42*walk+.9*push+q.angle*.3;
  if(hit&&!still)ang=Math.atan2(back.dy,back.dx*(w.u.face<0?-1:1));
  else if(l)ang+=(Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1))-ang)*push;
  var size=q.z*(.52+.16*push+.23*k),x=q.x+1+push*2,y=q.y+lift;
  place(g,x,y,ang,size);
  if(a.big){
    place(g,1,5,.66-.45*push-.84*k,.87);
    g.scale(1,-1);chip(g,true,hit);g.restore();
  }
  chip(g,a.big,hit);
  if(push&&!M.compact(v))stroke(g,10,-2,-4,-11,-8,4*push,deep,mint);
  g.restore();
  if(hit&&!still){
    // 실제 반사가 일어난 방향. 뒤에서 온 공격도 발사자 쪽으로 되돌린다.
    var dx=back.dx*(w.u.face<0?-1:1),dy=back.dy,t=out(dt/.24);
    place(g,0,-6,0,1);
    stroke(g,dx*t*.76,dy*t*.76,dx*(.19+.81*t),dy*(.19+.81*t),-4*k,3.4*k,jade,white);
    g.restore();
  }
}
function read(c,events,i){
  var a=c.shale,v=c.V,e=events[i],b={at:v.gclk,targets:[]};
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(h.t==='wiMark'&&h.k==='deflect'&&h.id===a.id&&c.u._wDf){
      a.guard=c.u._wDf;
      M.wearWhile(c,keep,dress);
    }
    if(h.t!=='hit'||h.by!==a.id||h.v<=0||h.type==='reflect'||(!e.ids||e.ids.indexOf(h.id)<0))continue;
    var w=v.vu[h.id];
    if(w&&!w.gone&&!w.u.veil&&w.u.side!==c.u.side)b.targets.push({x:w.x*16+8,y:w.y*16+8});
  }
  a.beats.push(b);
  if(e.last)a.end=v.gclk;
  else if(b.targets.length)c.sfx('wind');
}
D.shale={
  start:function(c,big){
    var a=M.bindCast(c,'shale',read,{big:big,beats:[],x:c.ux*16+8,y:c.uy*16+8});
    if(c.on||c.tiles.some(function(r){return c.vis(r[0],r[1]);})){
      c.fx('shaleFloor',{a:a,dur:c.e.dur+.62});
      c.fx('shaleLift',{a:a,dur:c.e.dur+.74});
    }
  },
  rebound:function(v,e){
    var w=v.vu[e.id],target=v.vu[e.tid],r=w&&w.attire;
    if(!r||r.draw!==dress||!target||target.u.veil||!M.worn(v,w))return false;
    r.a.back={at:v.gclk,dx:(target.x-w.x)*16,dy:(target.y-w.y)*16};
    return true;
  }
};
// 파동은 같은 지면을 가른다. 비어 버린 칸엔 맞은 자국을 그리지 않는다.
X.kind('shaleFloor',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var n=a.beats.length,b=a.beats[n-1],t=b?v.gclk-b.at:0;
  if(t>=.55)return;
  place(g,a.x,a.y,0,1);
  g.globalAlpha*=1-ramp((t-.22)/.33);
  var r=v.calmN?30:b?18+22*out(t/.29):14;
  var N=a.big?6:4;
  for(var i=0;i<N;i++){
    place(g,0,0,i*pi*2/N+pi/4,1);
    poly(g,ink,[3,0,r*.43,-4,r*.52,-2,r,-5,r*.6,1,r*.46,0,6,2]);
    poly(g,b?mint:jade,[5,0,r*.42,-3,r*.54,-1,r,-5,r*.55,0,r*.47,-1]);
    g.restore();
  }
  g.restore();
}});
X.kind('shaleLift',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var n=a.beats.length,b=a.beats[n-1],still=v.calmN,small=M.compact(v);
  var dt=b?v.gclk-b.at:0,end=a.end!=null,go=end?(still?.5:ramp(dt/.62)):0;
  if(go>=1||still&&end&&dt>.32)return;
  var N=small?4:(a.big?8:6),jump=still?0:sin(pi*ramp(dt/.48));
  for(var i=0;i<N;i++){
    var angle=i*2*pi/N+.4+(still?0:go*.25),k=i%2?1:-1;
    var r=(a.big?32:23)+4*k+2*n+go*(a.big?33:28);
    var baseline=n?5+3*(n-(end?1:0)):1;
    var rise=still?4:baseline+(end?(19+6*k)*sin(pi*go)-14*go:(k===1?8:5)*jump);
    var x=a.x+cos(angle)*r,y=a.y+sin(angle)*r*.67;
    g.save();g.globalAlpha*=1-ramp((go-.72)/.28);
    if(!small)oval(g,x,y+3,6,2,'#16172677');
    if(!small&&go>.02)stroke(g,a.x+(x-a.x)*.42,a.y-4,x,y-rise,3*k,3,deep,mint);
    place(g,x,y-rise,still?0:angle*.8+k*(jump*.23+go*1.74),(.82+.11*k+(a.big?.12:0))*(1-go*.32));
    stone(g,b&&dt<.16,small);
    g.restore();g.restore();
  }
  if(!b||dt>.24)return;
  for(var j=0;j<b.targets.length;j++){
    var h=b.targets[j],z=still?0:out(dt/.24);
    place(g,h.x,h.y,0,1-z*.49);
    g.globalAlpha*=1-z;
    for(k=-1;k<=1;k+=2)stroke(g,0,3,12*k,-5-9*z,3*k,5,deep,white);
    g.restore();
  }
}});
// 마지막에 깨진 두 조각은 제자리로 떨어지지 않고 이동한 시전자에게 합류한다.
M.solo.yoda={floor:0,delay:.1,span:.74,
  scene:function(g,p){
    var a=p.shale;if(!a||a.cut||a.end!=null)return;
    for(var i=-1;i<=1;i+=2){
      place(g,p.x+9*i,p.y-6,-1.58+i*(.3+p.pulse*.48),.64);
      chip(g,a.big,false);g.restore();
    }
  },
  draw:function(g,p,t,v){
    var a=p.shale;if(!a||!M.visibleCaster(v,a)||!a.guard||!keep(a,v.vu[a.id],v))return;
    var k=ramp(t);
    for(var i=-1;i<=1;i+=2){
      var x=a.x+(p.x-a.x)*k+i*(51-45*k),y=a.y+(p.y-a.y)*k-6-26*sin(pi*k);
      place(g,x,y,-i*2.9*(1-k),1.22-.69*k);g.scale(i,1);
      chip(g,true,k>.7);g.restore();
    }
  }
};
})(DS);
