// 뒤집으면 날이 나오는 여섯 비늘 거울. 마지막에 자리를 옮긴 때만 그곳에서 부채로 다시 맞물린다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,stroke=P.stroke,poly=P.poly,oval=P.oval;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#0c102e',navy='#192870',blue='#2246cd',sky='#408dff',aqua='#52ebff',pale='#c6f7ff';
var ivory='#fff9bc',white='#fffefa',brass='#994422',amber='#ff9527',gold='#ffdb47';
function compact(v){return M.compact(v)&&!D.direction.finishPreview(v);}
function shown(w,a){
  return w&&!w.gone&&!w.u.veil&&(!w.u.dead||a.end&&a.end.hit);
}
// 각성의 첫째와 셋째 타도 따로 읽는다. 순간 이동은 방향이나 사거리로 짐작하지 않는다.
function read(c,events,i){
  var a=c.mirrorscale,v=c.V,e=events[i],id=e.ids?e.ids[0]:a.target;
  var b={n:a.taps.length,at:v.gclk,last:!!e.last},w=v.vu[id];
  a.taps.push(b);if(e.last)a.end=b;
  if(id!=null)a.target=id;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='blink'&&h.id===a.id){
      var src=v.vu[a.id];
      if(src)a.jump={x:src.x*16+8,y:src.y*16+9,tx:h.x*16+8,ty:h.y*16+9};
    }
    if(!w||w.gone||h.id!==id||w.u.side===c.u.side)continue;
    if(h.t==='hit'&&h.by===a.id&&h.type==='magic'&&h.v>0&&!w.u.veil){
      b.hit=id;b.x=w.x*16+8;b.y=w.y*16+7;
      b.s=b.x===e.from[0]*16+8?a.s:b.x>e.from[0]*16+8?1:-1;
    }
    if(!e.last||w.u.dead)continue;
    if(h.t==='gauge'&&h.v<0&&h.by===a.id)a.drain=-h.v;
    if(h.t==='buff'&&h.s==='atk')M.claspLoss(c,w,events,i,lock);
  }
  if(!b.hit)return;
  if(!e.last)c.sfx(b.n%2?'sword':'slash').shake(.11);
  else{
    c.sfx('slash').boom('iceBreak').shake(a.big?.33:.25).stop(a.big?.068:.05);
    if(!v.calmN)c.light(w.x,w.y,41,aqua,.67,.32);
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('mystique',big),{guest:'mystique',own:1,tier:big?5:4,
    motion:big?'거울 날로 네 번 베고 금빛 부채 펴기':'비늘 거울을 뒤집어 두 번 베고 자리 옮기기',
    cast:function(c){
      D.WI_FXH.con(c);c.castPose(sky).dim(c.e.dur+.26).sfx('whirl');
      var a=M.bindCast(c,'mirrorscale',read,{big:big,times:M.beatTimes(c.S),target:M.castTarget(c),
        taps:[],s:c.u.face<0?-1:1,source:c.v,drain:0});
      if(!c.on&&!c.vis(c.cx,c.cy))return;
      c.fx('mirrorFan',{a:a,dur:c.e.dur+1.38});
      c.fx('mirrorJaws',{a:a,dur:c.e.dur+.92});
    },cancel:M.cancelCast
  });
});
// 비늘 한 장을 세우고 겹친다. 얇은 옆면은 돌아가는 때에도 사라지지 않는다.
function scale(g,x,y,r,k,hot){
  place(g,x,y,r,k);
  poly(g,ink,[-7,-5,0,-8,7,-5,7,2,0,9,-7,2]);
  poly(g,hot?brass:blue,[-6,-4,0,-6,6,-4,6,2,0,7,-6,2]);
  poly(g,hot?amber:sky,[-6,-4,0,-6,6,-4,0,6,-4,2]);
  poly(g,hot?gold:aqua,[-6,-4,0,-6,6,-4,0,-2,0,6,-3,1]);
  poly(g,white,[-5,-4,0,-6,2,-5,-4,-2]);g.restore();
}
// 가운데 쇠핀을 축으로 손목 앞뒤의 날이 닫힌다. 같은 공격 약화가 풀리면 손에 남지 않는다.
function lock(g,a,w,v,front,name,pose,step){
  var h=M.wrist(a,name,pose),still=v.calmN,walk=still?0:step===1?1:step===2?-1:0;
  var l=!still&&w.lunge,thrust=l?sin(pi*sat(l.t)):!still&&pose==='atk'?1:0;
  var hit=still?0:pose==='hit'?1:w.hit?sin(pi*sat(w.hit.t)):0;
  var r=h.angle+.28*walk+.47*hit;
  if(l){
    var diff=Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1))-r;
    r+=thrust*Math.atan2(sin(diff),cos(diff));
  }
  place(g,h.x,h.y-1.1+walk*.62,r,h.z*.89);
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,s*(.28*(1-thrust)+.43*hit),1);g.scale(1,s);
    poly(g,ink,[-2,0,2,-5,7,-4,11,1,6,-1,2,2]);
    poly(g,blue,[-1,0,2,-4,7,-3,10,0,6,-2,2,1]);
    poly(g,a.big?gold:aqua,[1,-2,2,-4,7,-3,10,0,6,-2]);g.restore();
  }
  scale(g,0,0,walk*.26-thrust,.51,a.big);
  if(thrust&&!M.compact(v)){
    stroke(g,5,-2,16*thrust,-6,-3,3*thrust,sky,white);
    stroke(g,5,2,16*thrust,6,3,3*thrust,blue,aqua);
  }
  g.restore();
}
// 거울 앞면은 자른 유리, 뒷면은 세로로 포갠 비늘이다. 기울기에 따라 빛이 다른 면을 지난다.
function glass(g,turn,hot,small){
  var c=cos(turn),sw=sin(turn);
  g.save();g.scale(.14+.86*Math.abs(c),1);
  poly(g,ink,[-9,-9,-4,-14,5,-14,10,-9,9,7,0,15,-9,7]);
  poly(g,hot?gold:aqua,[-8,-8,-4,-12,4,-12,8,-8,7,7,0,13,-7,7]);
  poly(g,navy,[-6,-8,-3,-11,3,-11,7,-8,6,6,0,11,-6,6]);
  if(c>0){
    poly(g,blue,[-5,-7,-3,-10,3,-10,6,-7,5,5,0,10,-5,5]);
    poly(g,sky,[-5,-7,-3,-10,3,-10,6,-7,3,5,-5,4]);
    poly(g,aqua,[-5,-7,-3,-10,3,-10,6,-7,-5,2]);
    poly(g,pale,[-5,-7,-3,-10,3,-10,-5,-3]);
    var h=sw*3;
    poly(g,white,[-5,2+h,5,-6+h,5,-3+h,-5,5+h]);
    if(!small)poly(g,pale,[-1,6,5,0,5,2,-1,7]);
  }else{
    for(var j=-1;j<=1;j++)scale(g,0,4*j-.7,0,.68,hot&&j===0);
  }
  poly(g,hot?ivory:white,[-8,-8,-4,-12,4,-12,-3,-10,-7,-4]);g.restore();
}
function pin(g,x,y,k,hot){
  oval(g,x,y,k,k,ink);oval(g,x,y,k*.78,k*.78,hot?gold:pale);
  oval(g,x,y,k*.48,k*.48,hot?brass:blue);oval(g,x-1,y-1,k*.19,k*.19,white);
}
// 거울을 부챗살에 꿰는 동안 손잡이는 발밑에 고정한다. 가장자리에서 안쪽으로 편다.
function fan(g,j,d,big,small,v){
  var unfold=out((d-.06)/.47),gather=ramp((d-.83)/.43),wide=unfold*(1-gather);
  var r=.11+1.15*wide,k=.46+.54*unfold-.29*gather;
  var w=v.sim.w*16,h=v.sim.h*16,tip=j.tx<33?-1.17:j.tx>w-33?1.17:0;
  if(j.ty>h*.5)tip=pi-tip;
  place(g,j.tx,j.ty,tip,k*(big?1.04:.92));
  g.globalAlpha*=1-ramp((d-.83)/.43);
  for(var i=0;i<6;i++){
    var z=i/5*2-1,angle=z*r,dist=22+5*(1-Math.abs(z));
    place(g,0,0,angle,1);
    poly(g,ink,[-2,0,-4,dist,4,dist,2,0]);
    poly(g,big?gold:aqua,[-1,0,-2,dist,2,dist,1,0]);
    place(g,0,dist,pi,small?.65:.79);
    glass(g,pi*(1-unfold)+z*.42+gather*pi,big,small);g.restore();
    if(!small)pin(g,0,12,2.1,big);g.restore();
  }
  pin(g,0,4,6,big);scale(g,0,4,0,.48,big);g.restore();
}
// 실제 이동을 이은 자국만 남긴다. 앞선 타격에서 시전자가 걸었다면 출발점도 달라진다.
function path(g,j,d,big,small){
  var u=out(d/.5),dx=j.tx-j.x,dy=j.ty-j.y,L=Math.sqrt(dx*dx+dy*dy);
  place(g,j.x,j.y,Math.atan2(dy,dx),1);
  g.globalAlpha*=1-ramp((d-.31)/.45);
  stroke(g,0,0,L,0,0,12*(1-.85*u),navy,sky);
  var count=small?4:9;
  for(var i=0;i<count;i++){
    var t=sat((d-.027*i)/.44),z=sin(pi*t),s=i%2?1:-1;
    if(t&&t<1)scale(g,t*L,z*12*s,t*3+s,.71*z,big&&i%3===1);
  }
  g.restore();
}
X.kind('mirrorFan',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a),z=v.vu[a.target];if(!w||!shown(z,a))return;
  var small=compact(v),still=v.calmN,j=a.jump;
  if(a.end){
    if(!j)return;
    var d=v.gclk-a.end.at;
    if(!still&&d<.76)path(g,j,d,a.big,small);
    if(still){g.save();g.globalAlpha*=1-ramp((d-.55)/.53);}
    fan(g,j,still?.57:d,a.big,small,v);
    if(still)g.restore();
  }else{
    var q=still?.43:sat((v.gclk-a.at)/a.times[a.times.length-1]);
    place(g,w.x*16+8,w.y*16+12,0,1);g.scale(a.s,1);
    for(var i=0;i<5;i++){
      var r=(i-2)*.54,h=sin(q*pi+.6*i);
      scale(g,-13-6*cos(r)-5*h,14*sin(r)-8,r-pi/2+.31*h,.69-.11*h,a.big&&i===2);
    }
    g.restore();
  }
}});
// 처음에는 두 줄이 표적을 감싸고, 타격 때마다 앞면을 내밀었다가 반대쪽 날에 자리를 비킨다.
function shutters(g,a,w,z,now,still,small){
  var done=a.end,d=done?now-done.at:0;if(d>.43||still&&done)return;
  var q=still?.58:sat((now-a.at)/a.times[0]),rise=out(q*1.26);
  var n=still?0:a.taps.length,b=n&&a.taps[n-1],pull=b?1-ramp((now-b.at)/.17):0;
  var travel=done?ramp(d/.43):0,t=still?.37:(now-a.at)/a.times[a.times.length-1];
  var tx=z.x*16+8,ty=z.y*16+5;
  for(var i=0;i<6;i++){
    var s=i%2?1:-1,m=(i>>1)-1,sw=sin(t*6+i*.7);
    var close=!still&&b&&b.hit&&i===(n-1)%6?pull:0;
    var dx=s*(34-8*Math.abs(m)+sw*4-11*close),dy=m*21+sw*3;
    var x=tx+dx*rise,y=ty+dy*rise;
    if(rise<1){
      x+=(1-rise)*(w.x*16+8+s*9+a.s*22-tx);
      y+=(1-rise)*(w.y*16+4+m*18-ty);
    }
    if(a.jump){
      x+=(a.jump.tx-x)*travel;
      y+=(a.jump.ty-y)*travel-13*sin(travel*pi);
    }
    var tilt=s*(-m*.42+.19*sw+.54*close+travel*1.6);
    place(g,x,y,tilt,(.55+.33*rise+.09*close)*(small?.78:1));
    g.globalAlpha*=(1-ramp(travel*1.36))*(1-.42*pull);
    glass(g,t*pi*2.6+i*.91,a.big&&(i+n)%2===0,small);
    g.restore();
  }
}
// 거울 한 장이 쇠핀을 따라 열린다. 세 갈래 긁힌 자국은 그 타격 때의 자리에서만 시작한다.
function claw(g,b,d,big,small){
  var speed=big?.18:.33,life=b.last?.42:speed,fade=1-ramp((d-life*.32)/(life*.68));
  if(!fade||!b.hit)return;
  var q=out(d/(life*.51)),s=(b.n%2?-1:1)*b.s;
  var ang=big?[-.49,.24,.53,-.28][b.n]:b.n?.46:-.31;
  var reach=(b.last?49:40)*(small?.85:1),x=reach*(.39+.74*q);
  place(g,b.x,b.y,ang*b.s,1);g.scale(s,1);g.globalAlpha*=fade;
  for(var j=-1;j<=1;j++){
    var y=j*(big?7:6),l=reach-Math.abs(j)*5,w=j?4.1:6.4;
    stroke(g,-l,y+7,x,y-2,-10,w+3,ink,blue);
    stroke(g,-l,y+6,x,y-3,-10,w,sky,big&&j===0?gold:aqua);
    stroke(g,-l*.84,y+4,x,y-3,-8,w*.55,white,white);
  }
  place(g,x,-3,.42*q,.79);
  for(j=-1;j<=1;j++){
    place(g,0,6*j,j*(.21+.23*q),1);
    poly(g,ink,[-14,0,2,-5,14,-3,21,3,9,1,0,3]);
    poly(g,big?amber:blue,[-12,0,2,-4,14,-2,18,2,8,0,0,2]);
    poly(g,big?ivory:pale,[-12,0,2,-4,14,-2,18,2,11,-1,2,-1]);g.restore();
  }
  scale(g,0,-1,-1.5,.98,big);pin(g,0,0,3,big);
  g.restore();g.restore();
}
X.kind('mirrorJaws',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a),z=v.vu[a.target];if(!w||!shown(z,a))return;
  var still=v.calmN,small=compact(v),now=v.gclk;
  shutters(g,a,w,z,now,still,small);
  if(still)return;
  for(var i=0;i<a.taps.length;i++){
    var b=a.taps[i],age=now-b.at;
    if(age>=0&&age<=.42)claw(g,b,age,a.big,small);
  }
}});
// 각성한 거울은 흩어지며 깎인 게이지만큼 금빛 조각을 남긴다.
M.solo.mystique={floor:0,delay:.06,span:1.14,
  scene:function(g,p){
    var a=p.mirrorscale,w=a&&a.source;
    if(!w||a.cut||a.end||w.gone||w.u.veil||w.u.dead)return;
    for(var s=-1;s<=1;s+=2){
      var k=sin(p.h*pi);
      stroke(g,p.x+8*s,p.y+7,p.x+12*s,p.y-15,s*13,4*k,blue,aqua);
    }
  },
  draw:function(g,p,t,v){
    var a=p.mirrorscale;
    if(!a||!a.end||compact(v)||!M.visibleCaster(v,a))return;
    var z=v.vu[a.target];if(!shown(z,a)||!a.end.hit&&!a.drain)return;
    var x=z.x*16+8,y=z.y*16+7,q=out(t);
    for(var i=0;i<8;i++){
      var u=sat((t-.037*i)*1.36);if(!u||u>=1)continue;
      var s=i%2?-1:1,h=sin(pi*u),r=i*.74+u*.8,k=h*(.55+.085*(i%3));
      var dx=(27+23*q)*s*sin(r),dy=(22+13*q)*cos(r)-17*h;
      var hot=i*5<a.drain;
      stroke(g,x+dx*.6,y+dy*.6,x+dx,y+dy,s*11,4*h,navy,hot?gold:aqua);
      scale(g,x+dx,y+dy,r+u*3,k,hot);
    }
  }
};
})(DS);
