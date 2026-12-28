// 흰 연기 뱀. 송곳니를 걸고 끌어온 자리로 쇠몽둥이가 떨어진다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#171931',night='#34365c',slate='#64699a',mist='#aec6e4',ice='#dcfbff',milk='#fffef1';
var teal='#147a89',mint='#58ffe6',red='#f04942',rust='#af4828',brass='#ffbc50',cream='#fff19e';
function pos(w){return {x:w.x*16+8,y:w.y*16+7};}
function actor(v,id){
  var w=v.vu[id];
  return w&&!w.gone&&!w.u.veil?pos(w):null;
}
function read(c,events,i){
  var a=c.coil,v=c.V,e=events[i],b={at:v.gclk,last:e.last,hits:[]};
  a.taps.push(b);
  if(e.last)a.end=b.at;
  if(!e.i&&e.t==='beat'){
    a.grip=b.at;
    // 끌어오기 전 칸에 닻줄이 남지 않게 한다.
    if(c.stars)c.stars.t=c.stars.dur;
  }
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side||e.ids.indexOf(h.id)<0)continue;
    a.tid=h.id;
    if(h.t==='hit'&&h.by===a.id&&h.type!=='reflect'&&h.v>0){
      b.hits.push(h.id);b.point=pos(w);
    }
    if(h.t==='knock'&&h.pull&&(h.x!==w.tx||h.y!==w.ty))a.from=pos(w);
    if(e.last&&h.t==='status'&&h.s==='mark'){
      var mark=w.u.st.mark;
      if(mark&&mark.t>0&&mark.p===a.power&&!w.u.dead&&(!c.ally||mark.by===a.id)){
        a.mark=h.id;M.clasp(c,w,'st','mark',seal);
      }
    }
  }
  if(!b.hits.length)return;
  if(e.last)c.boom('slam').stop(a.big?.072:.045).shake(a.big?.31:.21);
  else if(e.t==='beat')c.boom('hook').shake(.13);
  else c.sfx(e.i?'swoosh':'wind');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('hook',big),{guest:'hook',tier:big?5:4,own:1,
    motion:big?'두 갈래 연기 뱀이 휘감고 쇠몽둥이 내리치기':'연기 뱀으로 물어 와 쇠몽둥이 내리치기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?1.35:.54).castPose(ice).sfx('wind');
      var mark=c.S.eff.find(function(e){return e.t==='status'&&e.s==='mark';});
      var a=M.bindCast(c,'coil',read,{big:big,tid:M.castTarget(c),s:c.dx<0?-1:1,
        origin:pos({x:c.ux,y:c.uy}),aim:pos({x:c.cx,y:c.cy}),span:c.e.dur,
        plan:M.beatTimes(c.S),split:c.S.beats[0],taps:[],power:mark.p});
      if(c.on||c.vis(c.cx,c.cy)){
        c.fx('coilWake',{a:a,dur:a.span+.81});
        c.fx('coilJaw',{a:a,dur:a.span+.71});
      }
    },cancel:M.cancelCast
  });
});
function gleam(g,x,y,r,z,col){
  place(g,x,y,r,z);
  poly(g,col,[-9,0,-2,-2,0,-13,2,-2,9,0,2,2,0,13,-2,2]);
  poly(g,milk,[-5,0,-1,-1,0,-8,1,-1,5,0,1,1,0,8,-1,1]);g.restore();
}
// 말려 올라가며 한쪽으로 풀리는 연기.
function wisp(g,x,y,s,z){
  place(g,x,y,0,z);g.scale(s,1);
  poly(g,slate,[-15,3,-7,0,-4,-6,3,-7,7,-3,6,3,2,6,-7,6]);
  poly(g,mist,[-16,3,-8,0,-4,-7,3,-8,8,-4,6,2,2,4,-3,4,-4,0,0,-3,3,-2,0,-1,0,1,3,1,4,-3,0,-5,-4,-3,-6,2]);
  poly(g,ice,[-15,3,-8,0,-4,-7,3,-8,8,-4,5,0,5,-3,0,-6,-5,-4,-7,1]);
  g.restore();
}
// 위턱과 아랫턱 사이가 실제 명중 순간 닫힌다.
function jaws(g,k,big){
  var trim=big?brass:mint;
  place(g,-7,2,.29*k,1);
  poly(g,ink,[-3,-1,12,-1,13,-5,16,-6,15,2,5,5,-4,3]);
  poly(g,mist,[-3,0,13,0,15,-4,14,1,6,4,-2,2]);
  poly(g,milk,[5,1,14,0,7,3]);g.restore();
  place(g,-7,-1,-.24*k,1);
  poly(g,ink,[-8,0,-17,-7,-7,-6,-11,-12,0,-8,9,-7,13,-4,20,-3,21,1,18,3,16,9,13,10,14,3,7,4,6,8,3,4,-5,6]);
  poly(g,slate,[-13,-6,-3,-3,1,0,17,1,1,3,-6,5,-3,1]);
  poly(g,mist,[-9,-10,2,-6,9,-6,13,-3,20,-2,19,1,8,0,1,3,-6,3,-2,0]);
  poly(g,milk,[-9,-10,1,-7,9,-6,13,-3,20,-2,19,0,12,-2,8,-4,-1,-5]);
  poly(g,ice,[15,2,17,2,14,8]);
  poly(g,milk,[5,2,7,2,6,6]);
  poly(g,ink,[0,-5,11,-1,7,1,3,0]);
  poly(g,big?red:teal,[1,-4,10,-1,6,0,4,-1]);
  poly(g,trim,[3,-3,9,-1,6,0]);
  poly(g,ink,[15,-1,18,-1,17,0]);
  poly(g,trim,[-15,-9,-4,-6,1,-3,-7,-5]);g.restore();
}
function serpent(g,a,t,d,side,small,still){
  var k=ramp(t/a.plan[0]),b=a.taps[a.taps.length-1],time=a.at+t;
  var back=a.grip==null?0:ramp((time-a.grip)/(a.big?.36:.22));
  if(back>=1)return;
  var jaw=b&&b.hits.length?out((time-b.at)/.17):1;
  var z=(a.big?1:.86)*(.57+.43*k)*(1-.42*back);
  var x=(d-5)*k+4*(1-k),y=-(a.big?8:4)*(1-back)-8*(1-k);
  var arch=(a.big?21:14)*(1-back),wave=still?0:4*sin(t*15);
  g.save();g.scale(1,side);g.globalAlpha*=1-back;
  // 몸통은 한 줄로 이어진다. 옆구리 무늬와 흰 비늘은 같은 굴곡을 따른다.
  function flank(col,w,dy){
    g.beginPath();g.moveTo(-11,6+dy);
    g.bezierCurveTo(-16,-14+dy,x*.23,-arch*2+dy,x*.51,-arch+dy);
    g.quadraticCurveTo(x*.73,-arch+wave+dy,x-5,y+dy);
    g.lineWidth=w*z;g.strokeStyle=col;g.stroke();
  }
  flank(night,10,0);flank(mist,8,0);flank(ice,5,-1);flank(milk,2,-2);
  if(!small){
    wisp(g,-9,-6,1,z*.88);
    wisp(g,x*.26,-arch*1.23,1,z*.78);
    stroke(g,-13,-2,x*.61,-arch+2,-arch,2.4,slate,milk);
  }
  place(g,x,y,still?0:.34*k,z);
  poly(g,ink,[-17,-7,-12,-6,-13,6,-19,4]);
  poly(g,a.big?rust:teal,[-16,-6,-13,-5,-14,5,-18,3]);
  poly(g,a.big?cream:mint,[-16,-6,-13,-5,-14,-2,-17,-3]);
  jaws(g,jaw,a.big);g.restore();g.restore();
}
function path(g,a,v,target){
  var h=actor(v,a.id)||a.origin,dx=target.x-h.x,dy=target.y-h.y;
  g.save();g.translate(h.x,h.y);g.scale(a.s,1);g.rotate(Math.atan2(dy,dx*a.s));
  return Math.sqrt(dx*dx+dy*dy);
}
function target(a,v){
  if(!a.tid)return a.aim;
  if(v.vu[a.tid]&&v.vu[a.tid].u.veil)return;
  var b=a.taps[a.taps.length-1];
  return actor(v,a.tid)||(b&&b.point);
}
X.kind('coilWake',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var q=target(a,v);if(!q)return;
  var t=v.gclk-a.at,small=M.compact(v),u=a.end==null?0:sat((v.gclk-a.end)/.69);
  if(a.big&&a.end==null){
    var d=path(g,a,v,q);serpent(g,a,t,d,-1,small,v.calmN);g.restore();
  }
  // 실제로 옮겨진 거리까지만 흰 물결을 긋는다. 버티거나 길이 막히면 흩날리지 않는다.
  if(a.from&&v.gclk-a.grip<.44){
    g.save();g.globalAlpha*=1-ramp((v.gclk-a.grip)/.44);
    for(var s=-1;s<=1;s+=2)stroke(g,a.from.x,a.from.y+6+s*3,q.x,q.y+6,-8*s,5,mist,milk);
    g.restore();
  }
  if(u>=1)return;
  place(g,q.x,q.y+6,0,1);
  g.globalAlpha*=1-u;
  oval(g,0,0,11+u*8,4,ink);
  var r=14+u*17;
  for(var j=-1;j<=1;j+=2){
    stroke(g,-r,0,r,0,j*r*.76,3+u*3,slate,ice);
    poly(g,a.big?brass:mint,[j*(r+5),0,j*r,-2,j*(r-2),0,j*r,2]);
    if(u&&!small)wisp(g,r*.82*j,-6*u,j,1-u*.4);
  }
  g.restore();
}});
// 쇠몽둥이는 뭉툭한 끝을 원점으로 두어 끌려오는 적 바로 위에 내려놓는다.
function baton(g,big){
  poly(g,ink,[-5,-42,-5,-46,4,-46,4,-32,9,-32,9,-27,4,-27,4,-21,9,-21,9,-12,2,-12,2,1,-6,1,-6,-27,-9,-27,-9,-32,-5,-32]);
  poly(g,red,[-4,-45,2,-45,2,-31,-4,-31]);
  for(var i=0;i<3;i++)poly(g,night,[-4,-44+i*4,3,-42+i*4,3,-40+i*4,-4,-42+i*4]);
  poly(g,slate,[-5,-28,2,-28,2,-20,8,-20,8,-14,2,-14,1,-1,-5,-1]);
  poly(g,mist,[-5,-28,-2,-28,-2,-1,-5,-1]);
  poly(g,milk,[-5,-28,-4,-28,-4,-1,-5,-1]);
  poly(g,ink,[2,-18,6,-18,6,-15,2,-15]);
  poly(g,big?brass:teal,[-8,-31,8,-31,8,-28,-8,-28]);
  poly(g,big?cream:mint,[-8,-31,4,-31,1,-29,-8,-29]);
  poly(g,big?brass:mint,[-4,-6,1,-6,1,-3,-4,-3]);
  if(big){
    poly(g,rust,[1,-42,7,-46,15,-42,22,-45,15,-39,9,-42,1,-39]);
    poly(g,red,[1,-44,7,-47,15,-43,22,-45,15,-41,9,-44,1,-40]);
    gleam(g,-4,-27,.21,.56,brass);
  }
}
// 마지막에 매듭을 풀어 큰 반달을 긋는다. 왼쪽 끝에서 떨어진 쇳조각과 연기는 바깥으로 퍼진다.
function sweep(g,k,d,small){
  var f=out(k),u=sat(d/.41);
  if(!f||u>=1)return;
  place(g,3,-1,-.5*(1-f),.6+.4*f);
  g.globalAlpha*=f*(1-ramp(u));
  var r=10*u;
  poly(g,teal,[-37-r,-34,-25,-15,-13,-9,-4,-6,12,-7,25,-12,17,-3,3,4,-12,4,-24,-4,-32-r,-15]);
  poly(g,mint,[-39-r,-36,-29,-15,-16,-6,-5,-2,9,-3,25,-12,15,-2,5,3,-13,2,-27,-7,-34-r,-19]);
  poly(g,milk,[-37-r,-30,-29,-16,-16,-6,-5,-2,10,-3,23,-10,7,0,-12,-2,-26,-10]);
  stroke(g,-41-r,-19,19,2,29,4,slate,milk);
  if(!small){
    stroke(g,-38,-39,-5,-2,18,8,slate,ice);
    stroke(g,-45-r,-26,-12,8,19,2.6,brass,milk);
    for(var j=0;j<4;j++){
      var x=-17-j*4-r,y=-6-j*j;
      poly(g,cream,[x-6,y-5,x,y-2,x+2,y+3,x-4,y]);
    }
  }
  g.restore();
}
function strike(g,a,v,t,small){
  var i=a.taps.length,next=a.plan[i],prev=a.plan[i-1],b=a.taps[i-1];
  var d=a.end==null?0:v.gclk-a.end;
  if(d>.41||b.last&&!b.hits.length)return;
  var k=b.last?1:ramp((t-prev)/(next-prev)),s=a.big?.99:.78;
  var pull=b.last?0:ramp((t-a.split)/.15),rise=b.last?0:sin(pi*k)*6;
  var h=b.last?2:-23*(1-k*k)-rise;
  var angle=v.calmN?-.32:(i%2?1:-1)*(.92*(1-k)-.24);
  if(b.last)angle=-.24-.49*ramp(d/.31);
  var heavy=a.big&&i>=a.plan.length-1;
  if(heavy){
    if(!v.calmN)sweep(g,ramp((k-.36)/.64),d,small);
    s*=1+.18*k;
  }
  g.save();g.globalAlpha*=(b.last?1-ramp(d/.33):.3+.7*pull);
  var x=-13*(1-k)-4*(d/.33);
  if(!small&&!heavy){
    stroke(g,x-19,h-27,x,h+3,-9,8,teal,mint);
    stroke(g,x-24,h-32,x+3,h-6,-12,4,mist,milk);
  }
  place(g,x,h-9*ramp(d/.33),angle,s);
  if(heavy)g.scale(1+.38*k,1);
  baton(g,a.big);g.restore();g.restore();
}
function crush(g,a,b,d,small){
  var u=sat(d/(b.last?.43:.16));if(u>=1)return;
  var k=out(u),z=(b.last?1:.49)*(a.big?1.29:1);
  place(g,0,0,0,z);g.globalAlpha*=1-u;
  if(a.big&&b.last&&!small){
    for(var s=-1;s<=1;s+=2){
      wisp(g,s*(9+16*k),2-10*k,s,1.24-.31*u);
      wisp(g,s*(13+20*k),3-23*k,s,.47+.3*u);
      gleam(g,s*(12+k*18),2-15*k,s*.24,.63,brass);
    }
  }
  var n=small?4:8;
  for(var i=0;i<n;i++){
    place(g,0,2,pi*2*(i+.1)/n,1);
    var x=8+k*(i%2?19:12),w=3-2*u;
    poly(g,ink,[5*k,0,x-7,-w-1,x,0,x-6,w+1]);
    poly(g,i%2?mint:brass,[6*k,0,x-7,-w,x-1,0,x-6,w]);
    poly(g,milk,[6*k,0,x-3,-1,x-1,0]);
    g.restore();
  }
  gleam(g,0,0,.19,1.24-k*.56,a.big?brass:mint);g.restore();
}
X.kind('coilJaw',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cut)return;
  var q=target(a,v);if(!q)return;
  var t=v.gclk-a.at,small=M.compact(v),b=a.taps[a.taps.length-1];
  if(a.end==null){
    var d=path(g,a,v,q);serpent(g,a,t,d,1,small,v.calmN);g.restore();
  }
  if(!b)return;
  place(g,q.x,q.y,0,1);g.scale(a.s,1);
  if(a.grip!=null)strike(g,a,v,t,small);
  if(b.hits.length)crush(g,a,b,v.gclk-b.at,small);
  g.restore();
}});
function seal(g,a,w,v,front){
  if(!front)return;
  place(g,-6,2,-.28,.39);
  jaws(g,0,a.big);g.restore();
}
M.solo.hook={floor:0,delay:.09,span:.73,
  scene:function(g,p){
    var a=p.coil;if(!a||a.cut||a.grip!=null)return;
    wisp(g,a.origin.x-17*a.s,a.origin.y+6,a.s,1.27);
  },
  draw:function(g,p,t,v){
    var a=p.coil;if(!a||a.cut||a.mark==null)return;
    var w=v.vu[a.mark],r=w&&M.worn(v,w,'seam');
    if(!r||r.a!==a)return;
    var q=pos(w),k=ramp(t);
    for(var s=-1;s<=1;s+=2){
      wisp(g,q.x+s*(20-12*k),q.y+4-12*sin(t*pi),s,1.12-.71*k);
      gleam(g,q.x+s*(16-9*k),q.y-4,.15,.49,brass);
    }
  }
};
})(DS);
