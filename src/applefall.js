// 뉴턴. 가지가 휘는 낙하와 타원을 벗어나는 낙하. 궤도와 작도 도구는 같은 초점을 쓴다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke,ramp=P.ramp,out=P.out;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,ink='#181934',navy='#20345e',brass='#a95c27',gold='#ffbe36',ivory='#fff4c5';
var red='#e82939',ruby='#871b42',jade='#38cf9d',blue='#4dcdff',ice='#cefffc';
function star(g,x,y,r){
  place(g,x,y,0,r);
  poly(g,ivory,[-1,0,-.2,-.16,0,-1.38,.2,-.16,1,0,.2,.16,0,1.38,-.2,.16]);g.restore();
}
function arc(g,x,y,w,h,tilt,to,c,l){
  g.strokeStyle=c;g.lineWidth=l;g.beginPath();g.ellipse(x,y,w,h,tilt,0,to);g.stroke();
}
function leaf(g,x,y,r,s){
  place(g,x,y,r,s);poly(g,ink,[0,0,4,-5,12,-6,10,0,4,2]);poly(g,jade,[1,0,5,-4,11,-5,8,0,4,1]);
  stroke(g,1,0,8,-3,0,1,navy,gold);g.restore();
}
// 반쪽을 맞댄 자리에 검은 줄이 생기지 않도록 온 사과의 윤곽은 한 번에 긋는다.
var stamp=P.stamps(true);
function skin(g,half){
  g.beginPath();g.moveTo(0,-7);
  g.bezierCurveTo(12,-15,17,1,8,9);g.quadraticCurveTo(5,12,0,9);
  if(!half){
    g.quadraticCurveTo(-5,12,-8,9);g.bezierCurveTo(-17,1,-12,-15,0,-7);
  }
  g.closePath();g.fillStyle=ruby;g.fill();g.strokeStyle=ink;g.lineWidth=1.4;g.stroke();
  g.beginPath();g.moveTo(0,-6);
  g.bezierCurveTo(10,-14,16,1,6,6);g.quadraticCurveTo(3,7,0,6);
  if(!half){
    g.quadraticCurveTo(-3,7,-6,6);g.bezierCurveTo(-16,1,-10,-14,0,-6);
  }
  g.fillStyle=red;g.fill();
  if(half){
    oval(g,1,1,4.7,8.6,ivory);oval(g,1,1,1.3,2.4,ink);
  }else{
    stroke(g,0,-5,-2,-15,2,3.3,ink,brass);leaf(g,0,-10,-.12,1);
    oval(g,-7,-4,2,2.7,ivory);oval(g,-9,.1,.85,.85,ivory);
  }
  stroke(g,10,1,4,8,-3,2.8,'#ff7b31',gold);
}
function fruit(g,x,y,r,s,half){
  place(g,x,y,r,s);
  if(half)g.scale(half,1);
  stamp(g,half?'half':'whole',-14,-19,28,32,skin,half);
  g.restore();
}
// 바닥의 화살은 실제 밀려온 칸만 잇고, 게이지가 줄어든 상대에게만 푸른 눈금을 남긴다.
function read(c,events,i){
  var a=c.gravity;
  while(++i<events.length){
    var e=events[i];
    if(M.beatBoundary(e.t))break;
    var w=c.V.vu[e.id];
    if(!w||w.u.veil)continue;
    if(!a.hit&&e.t==='knock'&&e.pull&&(w.x!==e.x||w.y!==e.y))
      a.paths.push([w.x*16+8,w.y*16+12,e.x*16+8,e.y*16+12]);
    if(a.hit&&e.t==='gauge'&&e.by===c.u.id&&e.v<0)a.spent.push(e.id);
  }
}
D.applefall={
  start:function(c,big){
    var b=c.S.beats;
    c.gravity={big:big,mark:c.V.gclk,span:b[b.length-1]-b[0],sign:c.dx<0?-1:1,
      paths:[],spent:[],cast:c.v&&c.v.cast,cut:false,hit:false};
    c.readBeat=read;
  },
  land:function(c,last){
    var a=c.gravity;a.mark=c.V.gclk;a.hit=last;
    if(!last){
      var spec={x:c.cx,y:c.cy,a:a,dur:a.span+.84};
      c.fx('nw_pull',spec);
      c.fx('nw_apple',{x:c.cx,y:c.cy,a:a,dur:a.span+.78});
      c.sfx('fallWhistle');
    }else c.boom('meteorHit').shake(a.big?.31:.19).stop(a.big?.065:.04).light(c.cx,c.cy,32,gold,.54,.27);
  }
};
D.skfx.kind('nw_pull',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cut||v.sim.result)return;
  var d=v.gclk-a.mark,still=v.calmN,simple=M.compact(v),i;
  g.save();
  try{
    if(!a.hit){
      var t=still?1:out(d/.38);
      for(i=0;i<a.paths.length;i++){
        var u=a.paths[i];
        var dx=u[0]+(u[2]-u[0])*t,dy=u[1]+(u[3]-u[1])*t;
        stroke(g,u[0],u[1],dx,dy,0,3.5*(1-t*.83),a.big?navy:brass,a.big?ice:ivory);
        star(g,dx,dy,3.4-2*t);
      }
      var w=still?12:5+(a.big?19:14)*ramp(d/a.span);
      oval(g,x,y+4,w,4,ink);arc(g,x,y+4,w,4,0,2*pi,gold,1);
      return;
    }
    var k=still?1:out(d/.46);
    g.globalAlpha*=1-ramp((d-.36)/.38);
    for(i=0;i<(simple?4:8);i++){
      var h=i*(simple?.5:.25)*pi,dist=(i%2?26:42)*k;
      stroke(g,x,y+4,x+cos(h)*dist,y+4+sin(h)*dist*.54,3*sin(3*h),3.6,ink,a.big?blue:gold);
    }
    for(i=0;i<a.spent.length;i++){
      var who=v.vu[a.spent[i]];if(!who||who.u.veil||who.gone)continue;
      var px=who.x*16+8,py=who.y*16+13+k*3;
      poly(g,navy,[px-4,py-2,px,py,px+4,py-2,px,py+4]);poly(g,ice,[px-3,py,px,py+1,px+3,py,px,py+3]);
    }
  }finally{g.restore();}
}});
// 달린 사과의 무게로 가지가 내려갔다가 꼭지가 떨어질 때 튀어 오른다.
function tree(g,q,h,side,simple){
  var load=4*(ramp(q/.27)-ramp((q-.27)/.12));
  place(g,0,-h-18,0,1);g.scale(side,1);g.globalAlpha*=1-ramp((q-.4)/.38);
  stroke(g,-63,1,0,load,-7+load,8,ink,brass);
  stroke(g,-46,-2,-38,7,2,3,ink,brass);leaf(g,-38,6,1.62,1);
  if(!simple){
    stroke(g,-40,-2,-24,-9,1,3,ink,brass);leaf(g,-25,-8,.89,.94);
    leaf(g,-26,-1,1.7-load*.12,1.1);
  }
  g.restore();
}
// 황동 궤도 두 개가 각각 기울어져 있고, 한 궤도에 사과를 매단다.
function orbit(g,x,y,q,simple){
  var t=2*pi*q,tilt=-.26;
  place(g,x,y,tilt,1);
  arc(g,0,0,33,12,0,2*pi,ink,3);arc(g,0,0,33,12,0,2*pi,ivory,1);
  if(!simple){
    arc(g,0,0,26,9,.86,2*pi,gold,1.5);
    for(var i=0;i<12;i++)oval(g,33*cos(i*pi/6),12*sin(i*pi/6),1,1,gold);
    var phi=1.5-t*1.4;
    place(g,0,0,.86,1);oval(g,26*cos(phi),9*sin(phi),3.5,3.5,ink);oval(g,26*cos(phi),9*sin(phi),2.5,2.5,blue);g.restore();
  }
  oval(g,0,0,7,7,ink);oval(g,0,0,6,6,gold);star(g,0,0,5);
  var ax=33*sin(t),ay=-12*cos(t);
  stroke(g,0,0,ax,ay,0,3,brass,ivory);g.restore();
}
// 각성은 타원의 오른쪽 끝에서 손을 뗀다. 이때 수평 속도가 0이라 가지에서처럼 곧게 떨어진다.
function drop(g,q,a,side,h,small,size){
  var launch=a.big?.51:.27,b=Math.max(0,(q-launch)/(1-launch));
  var z=a.big?.91+(size-.91)*ramp((q-.4)/.53):1.29+(size-1.29)*b;
  var x=0,y=-h+(h+5-11*size)*b*b,r=side*(.23*sin(5*q)+.22*b);
  if(a.big){
    var t=ramp(q/launch),f=.25-.81*(1-t),angle=2*pi*f;
    var u=33*(sin(angle)-1),w=-12*cos(angle);
    x=side*(u*cos(.26)+w*sin(.26));
    y+=w*cos(.26)-u*sin(.26);
    g.save();g.globalAlpha*=1-ramp(b/.64);
    g.scale(side,1);orbit(g,-33*cos(.26),-h+33*sin(.26),f,small);g.restore();
  }else{
    tree(g,q,h,side,small);
    y-=4*(1-ramp(q/launch));
  }
  if(!small&&b>.35)for(var j=-1;j<=1;j+=2)
    stroke(g,j*z*9,y-z*6,j*z*9,y-z*6-28*b*b,0,2*b,brass,a.big?ice:ivory);
  // 적의 체력 줄이 보이도록 지면에 닿을 때만 껍질 너머가 비친다.
  g.globalAlpha*=1-.36*ramp((b-.55)/.45);
  fruit(g,x,y,r,z,0);
}
// 마지막 타격이 온 순간 바닥에 눌린다. 통째로 튀어 오른 뒤 정점에서 벌어진 두 쪽이 좌우로 구른다.
function bounce(g,d,big,still,small,z){
  var split=big?.23:.19,t=still?1:Math.min(1,Math.max(0,(d-.055)/(2*(split-.055))));
  var rise=4*t*(1-t)*(big?23:18);
  if(d<split&&!still){
    var press=1-ramp((d-.055)/.067);
    g.globalAlpha*=.83-.19*press;
    place(g,0,5-rise,0,1);
    g.scale(1+press*.38,1-press*.42);
    fruit(g,0,-11*z,0,z,0);g.restore();
    return;
  }
  var b=still?1:Math.min(1,(d-split)/.4),spin=b*(2-b),spread=spin*(big?43:35);
  g.globalAlpha*=(.83+.17*spin)*(1-ramp((d-.47)/.23));
  for(var j=-1;j<=1;j+=2){
    var x=j*(spread+1),y=5-rise-z*10+spin*14;
    fruit(g,x,y,j*spin*1.37,z*(1-.4*spin),j);
    if(!small)leaf(g,x*1.25,y-10-10*sin(pi*b),j*5*b,.88);
  }
}
D.skfx.kind('nw_apple',{L:1,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cut||v.sim.result)return;
  var small=M.compact(v),still=v.calmN,d=v.gclk-a.mark,q=still?.23:Math.min(1,d/a.span);
  var top=y-v.cam.y,left=x-v.cam.x,right=v.W/v.k-left;
  var side=left<78?-1:right<78?1:a.sign;
  var h=Math.max(25,Math.min(102,top-(a.big?24:29))),z=a.big?1.92:1.48;
  place(g,x,y,0,1);
  try{
    if(!a.hit)drop(g,q,a,side,h,small,z);
    else bounce(g,d,a.big,still,small,z);
  }finally{g.restore();}
}});
// 각성의 여운. 두 쪽을 펴고 컴퍼스 끝으로 천체의 자취를 옮긴다.
M.solo.newton={floor:0,delay:.34,span:1.04,
  scene:function(g,p){
    if(p.landed)return;
    place(g,p.x,p.y+13,0,1);
    var s=5+4*sin(p.t*7);
    for(var i=-1;i<=1;i+=2)stroke(g,0,-8,i*s,6,0,3,ink,gold);
    oval(g,0,-8,2.6,2.6,brass);oval(g,0,-8,1.3,1.3,ivory);g.restore();
  },
  draw:function(g,p,t,v){
    if(v.sim.result)return;
    var w=v.W/v.k,h=v.H/v.k,left=v.cam.x,top=v.cam.y;
    var ax=Math.max(left+32,Math.min(left+w-32,p.x)),ay=p.y-top>=49?p.y-32:p.y+33;
    var open=.1+.9*ramp(t/.23);
    place(g,ax,Math.min(ay,top+h-18),-.06,1);
    g.scale(open,1);
    for(var i=-1;i<=1;i+=2){
      g.save();g.scale(i,1);
      poly(g,ink,[0,-13,26,-16,29,15,0,17]);
      poly(g,brass,[0,-11,25,-14,27,13,0,15]);
      poly(g,ivory,[0,-10,24,-13,25,11,0,13]);
      poly(g,navy,[1,-9,23,-11,24,9,1,11]);
      star(g,16,-6,1.9);star(g,20,5,1.55);star(g,8,7,1.65);
      g.restore();
    }
    var a=2*pi*ramp((t-.12)/.64),qx=18*cos(a),qy=6*sin(a);
    arc(g,0,0,18,6,0,a,ice,1.4);
    oval(g,-6,0,3.3,3.3,gold);star(g,-6,0,2);
    if(a<2*pi){
      stroke(g,-6,0,0,-16,0,2.2,brass,gold);
      stroke(g,0,-16,qx,qy,0,2.2,brass,ivory);
      oval(g,0,-16,2.7,2.7,ink);oval(g,0,-16,1.7,1.7,gold);
    }
    fruit(g,qx,qy,0,.38,0);g.restore();
  }
};
})(DS);
