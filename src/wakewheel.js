// 대시의 물갈퀴 장화. 꺾인 길에서도 양쪽 물살은 한 칸씩 잇는다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#16152d',wine='#951330',red='#ff3030',peach='#ff9342',gold='#ffda32',light='#fff79e',
    deep='#0c448c',blue='#178fea',cyan='#39defa',foam='#adfaff',white='#fffffa';
function read(c,events,i){
  var v=c.V,a=c.wakewheel,e=events[i],b=M.readVolley(c,events,i,ankle);
  if(!b)return;
  if(e.last){
    while(++i<events.length){
      var h=events[i];if(M.beatBoundary(h.t))break;
      if(h.t==='leap'&&h.dash&&h.id===a.id)a.land={x:h.x*16+8,y:h.y*16+13};
      var w=v.vu[h.id];
      if(h.t==='status'&&h.s==='slow'&&w&&w.snare&&w.snare.a===a&&a.slow.indexOf(h.id)<0){
        w.snare.full=w.u.st.slow.t;a.slow.push(h.id);
      }
    }
    M.wearLinked(c,a.slow,'snare',grip);
  }
  if(!M.visibleCaster(v,a))return;
  if(e.last){
    c.boom('water');
    if(b.hits.length)c.shake(a.big?.38:.27).stop(a.big?.071:.05);
    if(!v.calmN&&a.land)c.light((a.land.x-8)/16,(a.land.y-13)/16,43,cyan,.77,.43);
  }else if(b.hits.length&&v.gclk-a.sound>.13){a.sound=v.gclk;c.sfx('mar_splash');}
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('dash',big),{guest:'dash',tier:big?5:4,own:1,cancel:M.cancelCast,
    motion:big?'두 물결을 타고 뛰어올라 파도 밀기':'장화로 물길을 갈라 미끄러지기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.61).castPose(cyan).sfx('zap');
      var a=M.bindVolley(c,'wakewheel',big,read),x=a.x,y=a.y+7;
      a.path=[];a.slow=[];a.sound=-1;
      a.tiles.forEach(function(z){
        var dx=z[0]*16+8-x,dy=z[1]*16+13-y;
        if(dx||dy)a.path.push({x:x,y:y,dx:dx,dy:dy,r:Math.atan2(dy,dx)});
        x+=dx;y+=dy;
      });
      if(!c.on&&!a.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      a.start=big?a.times[2]:a.times[0]*.66;
      M.windup(c,'sink',a.start,4);
      if(!c.calm)c.fx('wakewheel',{a:a,L:0,dur:c.e.dur+1.18});
      c.fx('wakewheel',{a:a,L:1,dur:c.e.dur+1.18});
    }
  });
});
function spark(g,x,y,z,c){
  place(g,x,y,.16,z);
  poly(g,c,[-7,0,-2,-2,0,-10,2,-2,7,0,2,2,0,10,-2,2]);
  oval(g,0,0,2,3,white);g.restore();
}
// 발꿈치에 붙은 물레. 발을 구르면 금빛 날개가 펴진다.
function wheel(g,t,big){
  oval(g,0,0,6,6,ink);oval(g,0,0,4.8,4.8,big?cyan:gold);oval(g,0,0,3.7,3.7,big?deep:wine);
  place(g,0,0,t,1);
  for(var i=0;i<3;i++){poly(g,white,[0,-1,1,-4,3,-3,1,1]);g.rotate(2*pi/3);}
  oval(g,0,0,1.4,1.4,gold);g.restore();
}
function boot(g,big,t,k,small){
  poly(g,ink,[-12,-12,0,-12,2,-6,8,-3,13,-3,17,0,17,5,12,8,-12,8,-14,5,-14,0,-11,-4]);
  poly(g,wine,[-10,-10,-1,-10,0,-5,8,-1,13,-1,15,1,15,4,-12,5,-12,0,-9,-4]);
  poly(g,red,[-10,-10,-1,-10,-1,-5,8,-2,13,-2,15,0,15,2,8,3,-1,1,-10,-3]);
  poly(g,peach,[-8,-10,-2,-10,-2,-7,-6,-7]);
  poly(g,gold,[-4,1,3,-3,2,0,10,-1,1,3,2,1,-4,4]);
  poly(g,white,[7,-2,13,-2,15,0,12,0]);
  poly(g,big?cyan:light,[-12,5,11,5,16,3,15,5,11,7,-12,7]);
  place(g,-8,0,.26+.65*k,1);
  poly(g,ink,[0,3,-13,3,-10,0,-19,-4,0,-4]);
  poly(g,gold,[0,2,-11,2,-8,0,-16,-3,0,-3]);
  poly(g,white,[0,-2,-13,-3,-8,-1,0,0]);g.restore();
  if(!small)wheel(g,t,big);
}
// 물이 넘어가기 직전 바깥쪽으로 말리며 떨어지는 흰 포말.
function curl(g,t,small){
  poly(g,deep,[-16,0,-6,-2,0,-6,3,-12,2,-16,-1,-17,-4,-14,-6,-16,-3,-21,4,-22,10,-17,12,-10,10,-5,16,-8,11,-2,6,1]);
  poly(g,blue,[-14,0,-4,-2,2,-7,4,-13,2,-18,-2,-18,-5,-15,-3,-20,4,-21,9,-17,11,-10,8,-4,14,-7,10,-2,4,0]);
  poly(g,cyan,[-11,-1,2,-4,6,-10,5,-16,2,-19,5,-20,9,-16,9,-9,7,-5,9,-6,6,-2,1,-1]);
  poly(g,white,[-6,-15,-5,-20,0,-23,5,-22,10,-18,11,-12,8,-16,8,-13,5,-17,1,-18,-3,-17,-4,-14]);
  poly(g,foam,[-7,0,2,-3,7,-8,5,-4,10,-7,7,-3,1,-1]);
  if(!small)for(var i=0;i<4;i++){
    var q=(t*2+i*.281)%1;
    oval(g,-1-14*q,-19-10*sin(q*pi)+i%2*3,1.8-q,2.6-q*2,white);
  }
}
function route(a,q){
  var d=sat(q)*a.path.length,i=Math.min(Math.floor(d),a.path.length-1),s=a.path[i];
  return {x:s.x+s.dx*(d-i),y:s.y+s.dy*(d-i),r:s.r};
}
function wake(g,a,q,u,t,small,front){
  var w=(a.big?1.3:.93)*(1-ramp((u-.38)/.43));
  for(var i=0;i<a.path.length;i++){
    var k=sat(q*a.path.length-i);if(!k)break;
    var z=a.path[i],l=Math.hypot(z.dx,z.dy)*k;
    place(g,z.x,z.y,z.r,1);
    if(front){
      // 제동을 걸면 세 줄이 가느다랗게 끊어진다.
      g.globalAlpha*=.87*(1-ramp((u-.21)/.39));
      for(var j=-1;j<=1;j++){
        var h=j*3.5;
        poly(g,j?red:wine,[-1,h-1.42,l+1,h-1.42,l+1,h+1.36,-1,h+1.36]);
        poly(g,j?peach:light,[-1,h-1.32,l,h-1.32,l,h-.36,-1,h-.36]);
      }
    }else{
      g.globalAlpha*=.95*(1-ramp((u-.25)/.49));
      poly(g,deep,[-1,-7*w,l,-8*w,l,8*w,-1,7*w]);
      poly(g,cyan,[0,-5*w,l,-7*w,l,6*w,0,4*w]);
      for(var s=-1;s<=1;s+=2){
        var f=w*(.84+.17*sin(t*18+i*2+s))*k;
        place(g,l,6*w*s,0,1);g.scale(-f,-s*f);
        if(a.big&&i%2===0)curl(g,t+i,true);
        else{
          poly(g,blue,[-6,0,1,-8,2,-5,11,-16,10,-9,18,-10,13,-3,3,1]);
          poly(g,foam,[-4,0,0,-5,1,-3,11,-16,9,-6,17,-10,10,-2,2,0]);
          poly(g,white,[0,-2,11,-16,8,-7,12,-8,6,-3]);
          if(!small)oval(g,5,-12-3*sin(t*13+i),1.5,2,white);
        }
        g.restore();
      }
    }
    g.restore();
  }
}
function tap(g,a,b,t,small){
  var r=1-ramp(t/.17),i;
  if(r>0){
    for(i=0;i<b.hits.length;i++){
      var h=b.hits[i];
      spark(g,h.x,h.y,(a.end?1.21:.78)*r,a.taps.length%2?gold:foam);
    }
    for(i=0;i<b.blocks.length;i++){
      var z=b.blocks[i];stroke(g,z.x-4,z.y-7,z.x+3,z.y+7,-8,5*r,blue,white);
    }
  }
  if(!small&&t<.38)for(i=0;i<b.push.length;i++){
    var p=b.push[i],q=out(t/.32);
    stroke(g,p.x,p.y,p.x+p.dx*q,p.y+p.dy*q,-7,7*(1-t/.38),cyan,white);
  }
}
X.kind('wakewheel',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w||!a.path.length)return;
  var small=M.compactCast(v),still=v.calmN,b=a.taps[a.taps.length-1],t=still?.19:v.gclk-a.at;
  var age=b?Math.max(0,v.gclk-b.at):0,u=a.end?age:0;
  if(u>.84||still&&a.end)return;
  var last=a.times[a.times.length-1],start=a.start;
  var q=still?0:sat((t-start)/(last-start)),h=route(a,q),load=sat(t/start);
  if(!still&&q>0)wake(g,a,q,u,t,small,p.L);
  if(!p.L)return;
  if(b&&!still)tap(g,a,b,age,small);
  // 기본은 양발을 번갈아 찍고, 각성은 물살을 양쪽에서 끌어올린 다음 두 발을 모은다.
  var phase=t*(a.big?33:24),flight=a.big?sin(q*pi):0,brake=out(u/.36);
  var scale=(a.big?.87:.72)*(.54+.46*out(t/.11))*(1-ramp((u-.15)/.26));
  if(scale>.01){
    place(g,h.x,h.y,h.r,scale);
    for(var s=-1;s<=1;s+=2){
      var k=sin(phase)*s,lift=(1-brake)*Math.max(0,cos(phase)*s);
      var x=9*k*(1-brake)-6*(1-load)+3*brake,y=6*s-7*lift+s*flight*17;
      if(!still)stroke(g,x-21-16*load,y-5*s,x,y,9*s,6+3*flight,red,gold);
      place(g,x,y,.74*lift-.38*brake+s*flight*.47,s<0?.73:1);
      boot(g,a.big,phase*2,load,small);g.restore();
    }
    g.restore();
  }
  // 발을 세우면 마지막 물보라가 뒤로 튄다. 실제로 넘어간 칸이 있으면 거기에 착지의 파도를 그린다.
  if(a.end&&u<.78){
    var land=a.land||h,d=out(u/.28),z=(a.big?1.66:1.21)*d*(1-ramp((u-.3)/.47));
    place(g,land.x,land.y,h.r,z);
    for(var j=-1;j<=1;j+=2){
      place(g,4-10*d,4*j,0,1);g.scale(1,j);
      curl(g,t,small);
      stroke(g,-1,0,-34,-13,7,6,blue,foam);
      stroke(g,-6,-2,-27,-10,3,2,white,white);
      if(!small)stroke(g,-2,-6,-22,-19,6,5,cyan,white);
      g.restore();
    }
    g.restore();
  }
}});
M.solo.dash={floor:0,delay:.025,span:.94,
  scene:function(g,p){
    var a=p.wakewheel,w=a&&a.source;
    if(!w||a.cut||a.end||w.u.veil||w.u.dead||w.gone)return;
    place(g,p.x,p.y+4,0,1);g.scale(a.s,1);
    stroke(g,-25,4,10,-1,-13,6,red,gold);
    stroke(g,10,2,-18,6,-8,4,blue,white);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.wakewheel;
    if(!a||!a.end||!M.visibleCaster(v,a)||M.compactCast(v)||!a.path.length)return;
    // 끝에서 갈라진 물결 두 개가 지나온 길의 바깥을 타고 흩어진다.
    var h=route(a,1-out(t)),m=sin(t*pi);
    place(g,h.x,h.y,h.r,1);
    for(var s=-1;s<=1;s+=2){
      place(g,0,s*(6+14*m),0,1);g.scale(-1.11*m,-s*1.11*m);curl(g,t,false);g.restore();
    }
    g.restore();
  }
};
function movement(w,v,step){
  var still=v.calmN;
  return {k:still||!step?0:(step===1?1:-1)*sin(pi*sat(w.t)),
    j:still||!w.lunge?0:sin(pi*sat(w.lunge.t)),h:still||!w.hit?0:sin(pi*sat(w.hit.t))};
}
// 물이 발목을 감고 늘어진다. 실제 둔화 시간만큼 물이 빠진다.
function ankle(g,a,w,v,front,name,pose,step){
  var m=movement(w,v,step),r=v.calmN?1:sat(w.u.st.slow.t/w.snare.full);
  place(g,-m.j,-1-m.h,.27*m.k-.19*m.h,.76+.24*r);
  stroke(g,-10-m.j*4,-3*m.k,7,0,5,6,deep,cyan);
  stroke(g,7,1,-7,-1,4,3,cyan,white);
  place(g,-4,-1,.32*m.k-.43*m.j,.29+.08*m.h);curl(g,0,true);g.restore();g.restore();
}
// 손목 물레와 장화는 마지막 둔화가 끝날 때 함께 벗는다. 평타 때 물레가 내지르는 방향으로 풀린다.
function grip(g,a,w,v,front,name,pose,step){
  var m=movement(w,v,step),t=4*m.k+9*m.j+2*m.h;
  if(!front){
    stroke(g,-12-6*m.j,2-m.k,4,0,3,4,red,gold);return;
  }
  for(var s=-1;s<=1;s+=2){
    place(g,s*(2.7+2*m.k)+m.j*2,-1-2*Math.max(0,m.k*s),m.k*s*.43-m.j*.24,.28);
    boot(g,a.big,t,.6+m.j*.4,true);g.restore();
  }
  var h=M.wrist(a,name,v.calmN?'':pose),dir=w.lunge;
  var r=m.j?Math.atan2(dir.dy,dir.dx*(w.u.face<0?-1:1)):0;
  place(g,h.x,h.y+.7*m.k,h.angle+r,h.z);
  if(m.j>0){
    stroke(g,-9,-4,7+9*m.j,0,4,6*m.j,red,gold);
    stroke(g,-6,4,7+10*m.j,0,1,4*m.j,blue,white);
  }
  place(g,2*m.j,0,0,.57+.28*m.j);wheel(g,t,a.big);g.restore();g.restore();
}
})(DS);
