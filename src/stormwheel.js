// 토르. 던진 망치는 적 사이만 튕긴다. 젖은 적에게서 동료에게 샌 번개는 별개의 짧은 가지다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,poly=P.poly,stroke=P.stroke,out=P.out,ramp=P.ramp,sat=B.sat;
var pi=Math.PI,sin=Math.sin;
var frost='#9ddfff',white='#f8ffff',steel='#324e87';
var ink='#141633',bronze='#b65222',gold='#ffb328',ivory='#fff6bc',cyan='#65f9ff',blue='#1562ec',violet='#7327d5';
function seat(v,id){
  var w=v.vu[id];
  if(w&&!w.u.veil&&!w.gone)return {id:id,x:w.x*16+8,y:w.y*16+8};
}
function read(c,evs,i){
  var a=c.storm,v=c.V,ids=evs[i].ids||[],e;
  a.mark=v.gclk;
  // 주 대상이 사라지면 빈 땅에서 회수한다. 연쇄의 순서는 거리로 짐작하지 않는다.
  while(++i<evs.length){
    e=evs[i];if(M.beatBoundary(e.t))break;
    if(e.t==='hit'&&e.by===a.id&&ids.indexOf(e.id)>=0&&!a.route.length){
      var first=seat(v,e.id);if(first)a.route.push(first);
    }
    if(e.t!=='chain'||e.id!==a.id)continue;
    var from=seat(v,e.a),to=seat(v,e.b);
    if(!from||!to)continue;
    if(v.vu[e.b].u.side===c.u.side)a.wet.push([from,to]);
    else{
      if(!a.route.length)a.route.push(from);
      a.route.push(to);
    }
  }
  // 첫 타격은 판정이 난 자리에서 묵직하게 멎는다. 마지막 적까지 튀어야 회수한다.
  a.land=a.hold+Math.max(0,a.route.length-1)*a.step;
  a.back=a.land+(a.big?.16:.07);
  if(a.route.length){
    var p=a.route[0],x=(p.x-8)/16,y=(p.y-8)/16;
    c.light(x,y,a.big?44:36,frost,.73,.41);
    c.boom('slam').shake(a.big?.37:.27).stop(a.big?.08:.064);
    if(!c.calm){
      c.fx('crack',{x:x,y:y+.28,r:a.big?33:24,n:c.lite?5:9,c:frost,dur:1.3});
      c.burst(x,y,[white,cyan,gold,steel],a.big?16:10,{spd:95,up:43,grav:240,life:.42,size:1.6});
    }
    if(a.route.length>1)c.at(a.hold+a.step,function(){c.sfx('zap');});
    if(a.big&&a.route.length>1)c.at(a.land,function(){
      if(a.cut)return;
      c.boom('thunderBig').shake(.41).stop(.08);
    });
    else c.at(.06,function(){if(!a.cut)c.boom('thunderBig');});
  }
  c.at(a.back,function(){c.sfx('swoosh');});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('thor',big),{tier:big?5:4,guest:'thor',own:1,
    motion:big?'천둥 바퀴를 깨고 망치 회수':'튀어 오른 망치 되받기',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      var d=c.S.beats[0];
      c.dim(big?1.36:.83).castPose(big?cyan:frost).sfx('whirl');
      var a=M.bindCast(c,'storm',read,{big:big,wind:d,hold:big?.15:.12,step:big?.079:.094,
        x:c.ux*16+8,y:c.uy*16+8,aim:{x:c.cx*16+8,y:c.cy*16+8},
        route:[],wet:[]});
      if(c.on||c.vis(c.cx,c.cy))c.fx('stormHammer',{a:a,dur:d+1.47});
    },
    beat:function(c){c.storm.aim={x:c.cx*16+8,y:c.cy*16+8};},
    // 기본 연쇄 그림 대신 read에서 원점과 도착점을 함께 받는다.
    chain:function(){},
    cancel:M.cancelCast
  });
});
// 상하 모서리가 깎인 강철 머리. 양쪽의 타격면과 가죽 감은 자루는 돌 때도 빛깔로 구분한다.
function hammer(g,x,y,r,s,big){
  place(g,x,y,r,s);
  var h=big?cyan:frost,c=big?blue:steel;
  poly(g,ink,[-2,5,2,5,2,18,3,18,3,22,1,22,1,23,-1,23,-1,22,-3,22,-3,18,-2,18]);
  g.fillStyle=bronze;g.fillRect(-1.3,5,2.6,15);
  for(var j=8;j<18;j+=3){
    g.fillStyle=gold;g.fillRect(-1.5,j,3,1);
    g.fillStyle=ivory;g.fillRect(-1.5,j,1,1);
  }
  g.fillStyle=gold;g.fillRect(-2,19,4,2);
  g.fillStyle=h;g.fillRect(-1,19,2,3);
  poly(g,ink,[-14,-5,-11,-8,-4,-8,-4,-9,4,-9,4,-8,11,-8,14,-5,14,5,11,8,4,8,4,9,-4,9,-4,8,-11,8,-14,5]);
  for(var k=0;k<2;k++){
    g.scale(-1,1);
    poly(g,c,[0,-7,10,-7,13,-4,13,4,10,7,0,7]);
    poly(g,h,[1,-7,10,-7,13,-4,10,-2,6,-3,5,2,1,2]);
    poly(g,white,[4,-7,10,-7,12,-5,6,-5]);
    poly(g,ink,[8,-7,10,-7,10,7,8,7]);
    g.fillStyle=gold;g.fillRect(8,-6,1.3,12);
    g.fillStyle=ivory;g.fillRect(8,-6,1.3,4);
    g.fillStyle=h;g.fillRect(11,-4,2,8);
    g.fillStyle=white;g.fillRect(12,-4,1,6);
    poly(g,ink,[4,-6,7,-3,7,3,4,6,2,3]);
    poly(g,h,[4,-3,6,-1,6,1,4,3]);
  }
  poly(g,gold,[-3,-8,3,-8,5,0,3,8,-3,8,-5,0]);
  poly(g,ink,[-2,-7,2,-7,4,0,2,7,-2,7,-4,0]);
  poly(g,big?cyan:gold,[0,-5,3,-5,0,-1,3,-1,-2,6,0,1,-3,1]);
  if(big){
    g.fillStyle=white;g.fillRect(-1,-1,2,2);
    for(k=0;k<2;k++){
      g.scale(-1,1);
      poly(g,ink,[4,-7,10,-12,9,-7]);
      poly(g,cyan,[5,-7,9,-10,8,-7]);
    }
  }
  g.restore();
}
// 끝이 바닥에 붙은 한 줄기의 낙뢰. 갈래는 같은 굽이에서 갈라지고, 중심의 흰 불꽃부터 가늘어진다.
function lightning(g,v,b,f,big,flip,lean){
  if(f>=1)return;
  var calm=v.calmN,h=Math.max(38,b.y-v.cam.y+12),q=1-ramp(f),w=(big?1.35:1)*(calm?1:.42+.58*q);
  place(g,b.x,b.y+4,0,1);
  g.scale(flip*w,h/62);
  g.globalAlpha*=q*(calm?.65:1);
  g.lineJoin='bevel';
  g.beginPath();
  g.moveTo(0,0);g.lineTo(-5,-14);g.lineTo(2,-13);g.lineTo(-4,-26);g.lineTo(5,-38);
  g.lineTo(-2,-37);g.lineTo(3,-51);g.lineTo(-1,-62);
  if(!lean&&!calm){g.strokeStyle='#3457fe68';g.lineWidth=22;g.stroke();}
  g.strokeStyle=blue;g.lineWidth=calm?3:10;g.stroke();
  g.strokeStyle=cyan;g.lineWidth=calm?1.5:6.4;g.stroke();
  g.strokeStyle=white;g.lineWidth=calm?.8:4;g.stroke();
  if(!calm){
    g.beginPath();
    g.moveTo(-4,-26);g.lineTo(-16,-30);g.lineTo(-14,-24);g.lineTo(-23,-21);
    g.lineTo(-28,-12);g.lineTo(-37,-9);
    g.moveTo(3,-51);g.lineTo(16,-45);g.lineTo(15,-40);g.lineTo(27,-36);g.lineTo(32,-25);
    if(big){
      // 양쪽에서 휘감아 내려온 두 줄기가 같은 망치 끝에 꽂힌다.
      g.moveTo(-37,-62);g.lineTo(-25,-43);g.lineTo(-32,-44);g.lineTo(-19,-35);
      g.lineTo(-16,-30);g.moveTo(32,-25);g.lineTo(22,-27);g.lineTo(23,-20);
      g.lineTo(8,-14);g.lineTo(0,0);
    }
    g.strokeStyle=big?violet:blue;g.lineWidth=big?4:2.6;g.stroke();
    g.strokeStyle=white;g.lineWidth=big?1.7:1;g.stroke();
    if(!lean){
      B.glow(g,0,-24,32,cyan,.39);
      B.spark(g,-4,-26,6,white,.88);
    }
  }
  g.restore();
}
// 첫머리에 눌린 땅이 양옆으로 솟구친다. 번개와 달리 쇳조각은 무게에 따라 포물선을 그린다.
function splinter(g,b,f,big,lean){
  if(f>=1)return;
  var k=out(f),r=big?44:33;
  place(g,b.x,b.y+5,0,1);
  g.globalAlpha*=1-ramp(f);
  B.glow(g,0,0,r,blue,.9);
  for(var i=0;i<2;i++){
    g.scale(-1,1);
    var x=r*(.52+.65*k);
    poly(g,cyan,[1,-4,x,-9,x*.65,-4,x+5,-2,8,4]);
    poly(g,white,[1,-2,x,-9,x*.37,-1,x+5,-2,7,2]);
    if(!lean)for(var j=0;j<5;j++){
      var u=.28+f*(.55+j*.08),l=3+(j*5+i*3)%6;
      place(g,(j+2)*r*u/5,-l*11*u*(1-u),i+j+f*6,1);
      poly(g,ink,[-2,-1,1,-l*.63,2,1,-1,2]);
      poly(g,j%2?gold:frost,[-2,-1,1,-l*.63,0,0]);
      g.restore();
    }
  }
  g.restore();
}
// 한 경로를 따라 두 겹으로 이은 전광. 잔가지의 끝은 같은 칸에 고정한다.
function spark(g,a,b,hue,w){
  var dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy)||1;
  var x=a.x+dx*.45-dy*4/l,y=a.y+dy*.45+dx*4/l;
  g.beginPath();g.moveTo(a.x,a.y);g.lineTo(x,y);g.lineTo(a.x+dx*.56+dy*3/l,a.y+dy*.56-dx*3/l);
  g.lineTo(b.x,b.y);g.lineWidth=w;g.strokeStyle=hue;g.stroke();
  g.lineWidth=w*.38;g.strokeStyle=ivory;g.stroke();
}
function flight(g,a,v){
  var big=a.big,h=big?cyan:frost,calm=v.calmN,lean=M.compactCast(v),z=seat(v,a.id)||a;
  var t=v.gclk-a.at,b=a.aim,phase=sat(t/a.wind),u=big?ramp((phase-.48)/.52):phase;
  var x,y,r,s,sign=b.x<a.x?-1:1;
  if(a.mark==null){
    if(calm){hammer(g,a.x,a.y-18,-.36,.78,big);return;}
    x=a.x+(b.x-a.x)*u;
    y=a.y+(b.y-a.y)*u-10-(big?10+sin(pi*phase)*12:6)*(1-u);
    r=sign*(2.12-(big?2.64:.97)*pi*(1-phase));
    if(big){
      if(!lean)B.glow(g,x,y,30,blue,.75);
      if(phase>.12)lightning(g,v,{x:x,y:y},.68-.2*phase,false,sign,true);
    }
    stroke(g,a.x,a.y-6,x,y,-17*sign,6,blue,h);
    hammer(g,x,y,r,(big?1.06:.85)+.53*u,big);
    return;
  }
  var d=v.gclk-a.mark,Q=a.route,n=Q.length,last=n?Q[n-1]:b;
  var ret=sat((d-a.back)/(big?.4:.27));
  if(ret>=1){
    var fade=sat(1-(d-a.back-(big?.4:.27))/.18);
    if(fade&&z!==a&&!calm)B.spark(g,z.x,z.y-9,9*fade,h,fade);
    return;
  }
  var hop=Math.max(0,(d-a.hold)/a.step),i,f;
  if(n){
    b=Q[0];sign=b.x<a.x?-1:1;
    if(!calm&&d<.31){
      f=1-ramp(d/.31);
      g.save();g.globalAlpha*=f;
      stroke(g,a.x,a.y-3,b.x,b.y-8,-31*sign,11*f,blue,h);
      spark(g,a,b,big?violet:blue,big?5:3);
      g.restore();
    }
    lightning(g,v,b,d/(big?.44:.38),big,sign,lean);
    if(!calm){
      splinter(g,b,d/.38,big,lean);
      if(n>1&&d>=a.land){
        f=(d-a.land)/(big?.47:.31);
        lightning(g,v,last,f,big,-sign,lean);
        splinter(g,last,f,big,lean);
      }
    }
  }
  if(d<.33)for(i=0;i<a.wet.length;i++)spark(g,a.wet[i][0],a.wet[i][1],'#ff526b',2.6);
  g.save();g.globalAlpha*=.89*(1-ret);
  for(i=1;i<n;i++)if(calm||hop>i-1)spark(g,Q[i-1],Q[i],blue,3);
  g.restore();
  if(calm){hammer(g,z.x,z.y-18,-.36,.78,big);return;}
  if(d>=a.back){
    u=ramp(ret);
    x=last.x+(z.x-last.x)*u;y=last.y-7+(z.y-last.y-1)*u-(big?30:21)*sin(pi*ret);
    stroke(g,last.x,last.y,x,y,28*ret*sign,7*(1-ret),big?violet:blue,h);
    r=sign*(2.12-ret*2*pi+Math.max(0,n-1)*pi);
    s=(big?1.38:1.07)-.46*u;
  }else{
    i=Math.floor(hop);u=hop-i;
    var from=Q[i]||last,to=Q[i+1]||last;
    x=from.x+(to.x-from.x)*u;y=from.y-7+(to.y-from.y)*u-9*sin(pi*u)*(i<n-1?1:0);
    r=sign*(2.12+Math.min(hop,Math.max(0,n-1))*pi);
    s=big?.92:.76;
    if(n){
      // 한 명뿐이면 제자리에서 찍은 망치를 들어 회수한다. 마지막 섬광은 한 번만 잦아든다.
      var release=sat((d-a.land)/(a.back-a.land));
      var first=1-ramp(n>1?hop:release),end=n>1?ramp(hop-n+2):1-first;
      s+=first*(big?.67:.55)+end*(big?.46:.31);
      y-=3*first;
      B.spark(g,from.x,from.y,11*(1-(i<n-1?u:release)),h,.87);
    }
  }
  hammer(g,x,y,r,s,big);
}
X.kind('stormHammer',{L:1,draw:function(g,p,f,time,v){
  if(p.a.cut)return;
  g.save();try{flight(g,p.a,v);}finally{g.restore();}
}});
// 바퀴의 여섯 이가 안으로 잠겼다가 적을 잇는 번개를 따라 따로 흩어진다.
function wheel(g,x,y,t,split){
  place(g,x,y+4,0,1);
  g.scale(1,.54);g.rotate(t);
  var r=23+split*15;
  B.glow(g,0,0,r+17,blue,.6);
  g.beginPath();
  for(var i=0;i<6;i++){
    g.rotate(pi/3);g.moveTo(0,0);g.lineTo(r*.43,6);
    g.lineTo(r*.59,0);g.lineTo(r-1,4);g.lineTo(r,0);
    g.lineTo(r-4,-11);g.lineTo(r*.65,-13);g.lineTo(r*.5,-r*.866);
  }
  g.lineWidth=4;g.strokeStyle=blue;g.stroke();g.lineWidth=1.3;g.strokeStyle=cyan;g.stroke();
  for(var j=0;j<6;j++){
    g.rotate(pi/3);
    place(g,r,0,split*.9,.85);
    poly(g,ink,[0,-16,11,-10,14,5,9,13,-2,9,2,2,-8,-5,3,-3]);
    poly(g,violet,[3,-12,10,-8,12,5,8,10,2,8,6,1,-4,-4,5,0]);
    poly(g,cyan,[3,-12,10,-8,12,5,8,-5,4,-5]);
    poly(g,ivory,[0,-4,9,0,3,8,5,2]);
    g.restore();
  }
  g.restore();
}
M.solo.thor={floor:1,delay:0,span:.9,
  scene:function(g,p){
    var a=p.storm;if(!a||a.cut)return;
    if(!p.aw){
      // 착지점 양쪽의 쇠 조각이 모였다가 망치가 닿으면 바닥을 긁으며 튄다.
      var d=p.t-p.stop,f=ramp(d/.23);
      if(d>=.23||p.landed&&!a.route.length)return;
      var b=p.landed?a.route[0]:a.aim;
      place(g,b.x,b.y,0,1);
      g.globalAlpha*=(1-f)*out(p.h*2);
      g.scale(1,.56);
      for(var i=0;i<2;i++){
        g.scale(-1,1);
        var x=6+9*(1-p.h)+13*f;
        poly(g,ink,[x+5,-9,x,0,x+5,9,x-1,7,x-5,0,x-1,-7]);
        poly(g,gold,[x+2,-7,x-1,0,x+2,7,x-4,0]);
      }
      g.restore();return;
    }
    if(p.t-p.stop>.11)return;
    if(p.landed)g.globalAlpha*=1-sat((p.t-p.stop)/.11);
    place(g,p.tx,p.ty,0,out(p.h*2));
    wheel(g,0,0,p.h*1.5,1-p.h);g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.storm;if(!a||a.cut||!a.route.length)return;
    var b=a.route[0],k=out((t-a.land/p.span)/.48);
    g.globalAlpha*=1-k;wheel(g,b.x,b.y,1.5+t*2.8,k);
  }
};
})(DS);
