// 현을 켜는 활과 동료의 손에 남는 현칼. 첫 박자의 강화와 뒤따르는 회복을 따로 읽는다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#170f31',wine='#661938',wood='#d54123',amber='#ff8d33',gold='#ffcb49',ivory='#fff7bc',
    night='#292166',sea='#137286',jade='#25d7b0',mint='#93ffe4',pink='#ff7997',white='#fcffff';
function read(c,events,i){
  var v=c.V,a=c.fiddle,e=events[i],seen=Object.create(null),b={at:v.gclk,heal:[],clean:[],gauge:[]};
  a.strokes.push(b);if(e.last)a.end=b;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];if(!w||w.gone||w.u.side!==c.u.side||w.u.dead)continue;
    // 한 묶음에서 뒤의 강화가 첫 강화와 세기까지 같아도 그쪽에 이 칼을 붙이지 않는다.
    if(a.strokes.length===1&&h.t==='buff'&&h.s==='atk'&&!seen[h.id]){
      seen[h.id]=true;
      if(M.bestow(c,events,i,'atk',carry))a.party.push(h.id);
    }
    if(h.t==='gauge'&&h.by===a.id&&h.v>0)b.gauge.push(h.id);
    if(h.t==='heal'&&h.v>0&&!h.drain)b.heal.push(h.id);
    if(h.t==='cleanse')b.clean.push(h.id);
  }
  if(a.strokes.length===1)c.sfx('brookFiddle');
  if(a.big&&e.last)c.boom('buff');
  if(!c.calm&&c.v)c.light(c.v.x,c.v.y-1.7,e.last?46:33,a.big?mint:gold,e.last?.6:.37,e.last?.46:.31);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('brook',big),{guest:'brook',own:1,tier:big?5:4,
    motion:big?'활을 네 번 그어 칼끝에 불꽃 달기':'바이올린을 켜고 칼에 줄 매기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?1.96:1.26).castPose(gold);
      if(big&&!c.calm)c.wash(night,.09,1.9);
      var a=M.bindCast(c,'fiddle',read,{source:c.v,big:big,s:c.u.face<0?-1:1,strokes:[],party:[],times:M.beatTimes(c.S)});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('fiddleWave',{a:a,dur:c.e.dur+1.19});
        c.fx('fiddleBridge',{a:a,dur:c.e.dur+1.09});
      }
    },cancel:M.cancelCast
  });
});
function star(g,x,y,k,c){
  place(g,x,y,0,k);
  poly(g,c,[0,-7,1,-1,6,0,1,1,0,7,-1,1,-6,0,-1,-1]);
  poly(g,white,[0,-4,1,0,0,4,-1,0]);g.restore();
}
function note(g,x,y,angle,k,c){
  place(g,x,y,angle,k);
  for(var i=0;i<2;i++){
    var col=i?c:ink;
    oval(g,-2,3,3.8-i*.8,3-i*.85,col);
    poly(g,col,[-1+i*.7,3,-1+i*.7,-9+i,6-i,-6,6-i,-1-i,2-i*.7,-4,2-i*.7,3]);
  }
  g.restore();
}
// 칼등과 칼끝 사이를 맨 줄이 걸음마다 흔들리고, 평타를 내지를 때 팽팽해진다.
function carry(g,a,w,v,front,name,pose,step){
  var still=v.calmN,q=M.wrist(w.rally,name,still?'':pose),l=!still&&w.lunge;
  var walk=!still&&w.t<1?sin(pi*w.t)*(step===1?1:-1):0,hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0;
  var push=l?sin(pi*sat(l.t)):0,angle=-.78+q.angle+.31*walk-.48*hit;
  if(l){
    var aim=Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1))-angle;
    angle+=push*Math.atan2(sin(aim),cos(aim));
  }
  var big=a.big,c=big?mint:ivory,soloist=w.u.id===a.id;
  place(g,q.x,q.y,angle,q.z*(big?.84:.73));
  if(soloist){
    place(g,1,.4,.35+push*.43,.4);
    stroke(g,-9,-4,12,0,8,11,big?sea:wine,gold);
    oval(g,-6,-1,5.4,5.4,ink);oval(g,-6,-1,4.5,4.5,big?jade:wood);
    oval(g,3,-.6,4,4,ink);oval(g,3,-.6,3.3,3.3,big?mint:amber);
    g.fillStyle=gold;g.fillRect(-9,-1,22,1.9);g.restore();
  }
  if(push>.02&&!M.compact(v)){
    stroke(g,2,-9,23,2,-18*push,6*push,big?jade:amber,white);
    note(g,18+4*push,-6*push,.45,push*.59,c);
  }
  g.scale(1+.48*push,1+.15*push);
  poly(g,ink,[-3,1,1,-4,8,-7,16,-5,20,1,9,4,2,3]);
  poly(g,big?sea:wine,[0,0,2,-3,9,-6,15,-4,18,0]);
  poly(g,gold,[0,-1,4,-4,9,-6,15,-4,19,0,14,-2,9,-4,5,-3]);
  poly(g,c,[6,-5,10,-6,15,-4,17,-2,12,-4]);
  g.beginPath();g.moveTo(0,1);g.quadraticCurveTo(10,1+(2+walk)*(1-push),19,0);
  g.lineWidth=1.45;g.strokeStyle=c;g.stroke();
  if(big)stroke(g,2,-2,14+4*push,-10-walk,-5,3,jade,white);
  oval(g,1,0,3,2.8,ink);oval(g,1,0,2,2,c);g.restore();
}
// 큰 울림통의 허리, 옆판, 테두리와 양쪽 울림구멍.
function bout(g){
  g.beginPath();g.moveTo(-9,-10);
  g.bezierCurveTo(-22,-10,-22,10,-9,10);g.quadraticCurveTo(-5,10,-3,7);
  g.bezierCurveTo(-5,4,4,3,4,7);g.bezierCurveTo(17,13,19,-13,4,-7);
  g.bezierCurveTo(4,-3,-5,-4,-3,-7);g.quadraticCurveTo(-5,-10,-9,-10);
  g.closePath();
}
function violin(g,big,small,vibrate){
  var edge=big?mint:gold;
  if(big){
    for(var s=-1;s<=1;s+=2){
      place(g,0,0,0,1);g.scale(1,s);
      stroke(g,10,5,24+2*vibrate,13,7,6,night,gold);
      stroke(g,10,4,30+2*vibrate,10,7,5,jade,ivory);
      stroke(g,14,2,23,5,4,2,gold,white);
      g.restore();
    }
  }
  g.save();g.translate(0,2);bout(g);g.lineWidth=3;g.strokeStyle=ink;g.stroke();
  g.fillStyle=big?night:wine;g.fill();g.restore();
  bout(g);g.fillStyle=big?sea:wood;g.fill();g.strokeStyle=edge;g.lineWidth=1.3;g.stroke();
  stroke(g,-17,-3,-4,-7,-5,3,big?jade:amber,ivory);
  stroke(g,-16,4,-4,7,4,3,big?night:wine,edge);
  stroke(g,5,-6,14,-2,-4,2,big?jade:amber,ivory);
  poly(g,ink,[-18,-1,-10,-3,-9,3,-18,1]);
  poly(g,gold,[-18,-1,-11,-1.5,-11,0,-18,.6]);
  poly(g,ink,[3,-3,34,-2,34,2,3,3]);poly(g,night,[5,-2,34,-1,34,1,5,1.4]);
  for(var s=-1;s<=1;s+=2){
    if(!small){
      g.beginPath();g.moveTo(-4,5*s);g.bezierCurveTo(-5,2*s,2,6*s,1,3*s);
      g.strokeStyle=ink;g.lineWidth=1.2;g.stroke();
    }
    oval(g,28+s*1.5,s*3,1.6,1.7,ink);oval(g,28+s*1.5,s*3,1,1,gold);
  }
  oval(g,35,0,4.6,4.4,ink);oval(g,35,0,3.6,3.3,gold);
  oval(g,34.6,.5,2,2,big?sea:wood);oval(g,35,0,1,1,ivory);
  g.fillStyle=gold;g.fillRect(-6,-3.8,1.4,7.6);
  g.beginPath();
  for(var j=-1;j<=1;j++){
    g.moveTo(-10,j*1.3);g.quadraticCurveTo(6,j*(1.1+vibrate),31,j*.63);
  }
  g.strokeStyle=white;g.lineWidth=.52;g.stroke();
}
// 활털이 항상 줄 위를 지나가도록 접점을 중심으로 활을 밀고 당긴다.
function bow(g,pos,beat,edge){
  place(g,-2,0,-1.94-.07*pos,1);g.scale(.85,1);g.translate(9*pos,0);
  poly(g,ink,[-25,-5,-19,-4,17,-3,27,-6,25,1,-25,1]);
  poly(g,wine,[-24,-4,-17,-3,18,-2,26,-5,24,0,-24,0]);
  poly(g,gold,[-25,-5,-20,-4,17,-3,26,-5,22,-3,16,-2,-24,-3]);
  g.fillStyle=ivory;g.fillRect(-21,-.55,46,1.05);
  g.fillStyle=ink;g.fillRect(-24,-5,5,6);g.fillStyle=edge;g.fillRect(-23,-4,3,4);
  g.restore();star(g,-2,0,.48+.69*beat,edge);
}
function clock(a,v){
  var n=a.strokes.length,b=a.strokes[n-1],t=v.gclk-(b?b.at:a.at);
  var gap=n&&n<a.times.length?a.times[n]-a.times[n-1]:.48;
  var u=v.calmN?.5:ramp(t/gap);
  return {age:v.gclk-a.at,end:a.end?t:0,pos:(n%2?1:-1)*(2*u-1),beat:v.calmN?0:1-ramp(t/.25)};
}
// 오선은 악기 양쪽에서 한 줄씩 풀린다. 마지막 활을 거두면 끝부터 접힌다.
X.kind('fiddleWave',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var b=clock(a,v),small=M.compact(v),big=a.big,c=big?mint:gold,still=v.calmN;
  if(b.end>1.12)return;
  var tm=still?.6:b.age,z=still?1:out(b.age/.48),k=1-ramp((b.end-.41)/.7);
  place(g,w.x*16+8,w.y*16-26,0,1);g.globalAlpha*=k;
  oval(g,0,0,(big?36:29)+4*b.beat,18,big?'rgba(64,255,220,.12)':'rgba(255,186,61,.12)');
  for(var s=-1;s<=1;s+=2){
    var len=(big?86:76)*z*(still?1:.5+.5*k),amp=(big?19:14)+b.beat*4;
    function height(t){return z*t*(8+amp*sin(t*6.1+tm*2.7+s));}
    g.save();g.scale(s,1);
    if(big&&!small){
      // 두 줄기 조명이 활의 방향을 따라 무대 위에서 엇갈린다.
      var aim=12*b.pos*s;
      g.save();g.globalAlpha*=z*(.11+.045*b.beat);
      poly(g,s<0?pink:mint,[74,-53,86,-53,13+aim,43,-39+aim,46]);
      poly(g,ivory,[78,-53,81,-53,-17+aim,43,-22+aim,43]);
      g.restore();
    }
    var count=small?1:2;
    g.beginPath();
    for(var j=-count;j<=count;j++){
      g.moveTo(0,j*2.5);
      for(var i=1;i<=16;i++){
        var u=i/16;g.lineTo(len*u,height(u)+j*2.5);
      }
    }
    if(!small){
      g.lineWidth=2.5;g.strokeStyle=big?'rgba(15,51,83,.42)':'rgba(80,19,32,.43)';g.stroke();
    }
    g.lineWidth=.89;g.strokeStyle=c;g.stroke();
    if(z>.35){
      for(var h=0;h<(small?1:3);h++){
        var phase=(tm*.49+h/3)%1,t=.39+.6*phase;
        var size=(.91*z+.14*b.beat)*sat(phase*9)*sat((1-phase)*9);
        note(g,t*len,height(t)-3,.18*sin(6*t+tm),size,h===1?pink:c);
      }
    }
    g.restore();
  }
  g.restore();
}});
// 회복은 초록 십자, 정화는 흩어지는 빛, 게이지 증가는 발 밑의 짧은 활꼴이다.
function pulse(g,b,v,small){
  var d=v.gclk-b.at;if(d>=.4)return;
  var t=v.calmN?.52:out(d/.4),lists=[b.heal,b.clean,b.gauge],n=0;
  g.save();g.globalAlpha*=1-ramp((d-.21)/.19);
  for(var j=0;j<3;j++){
    for(var i=0;i<lists[j].length;i++){
      var w=v.vu[lists[j][i]];
      if(!w||w.gone||w.u.dead||w.u.veil||!v.onScreen(w.x,w.y))continue;
      place(g,w.x*16+8,w.y*16+8,0,small?.81:1);g.scale(w.u.face<0?-1:1,1);
      if(j===0){
        g.translate(-9-3*sin(pi*t),-2-9*t);
        g.fillStyle=sea;g.fillRect(-4,-2,8,4);g.fillRect(-2,-4,4,8);
        g.fillStyle=mint;g.fillRect(-3,-1,6,2);g.fillRect(-1,-3,2,6);
        g.fillStyle=white;g.fillRect(-1,-1,2,2);
      }else if(j===1){
        star(g,7+5*t,-7*t,.84,gold);star(g,7,-7*t-6,.5,ivory);
      }else{
        stroke(g,-9,5-4*t,9,5-4*t,10,3,gold,ivory);
      }
      g.restore();if(++n>=(small?7:16))break;
    }
    if(n>=(small?7:16))break;
  }
  g.restore();
}
function flame(g,x,y,theta,k){
  place(g,x,y,theta,k);
  g.beginPath();g.moveTo(0,5);g.bezierCurveTo(-11,2,-2,-7,-1,-13);
  g.bezierCurveTo(-1,-8,10,3,0,5);g.fillStyle=jade;g.fill();
  g.strokeStyle=mint;g.lineWidth=1.2;g.stroke();star(g,0,0,.72,white);g.restore();
}
X.kind('fiddleBridge',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var b=clock(a,v),small=M.compact(v),big=a.big;
  for(var i=0;i<a.strokes.length;i++)pulse(g,a.strokes[i],v,small);
  var fold=ramp((b.end-.22)/.53);
  if(fold>=1)return;
  var rise=v.calmN?1:out(b.age/.24),k=(big?1.12:1)*(small?.82:1);
  var x=w.x*16+8,y=w.y*16-26;
  place(g,x,y+9*(1-rise),0,k);g.scale(a.s,1);g.globalAlpha*=1-fold;
  if(!v.calmN)g.scale(.52+.48*rise-.36*fold,.52+.48*rise-.36*fold);
  g.rotate(-.38+.03*b.pos);
  if(big&&!small){
    // 매번 활을 바꿔 잡을 때마다 불꽃이 한 개씩 켜진다.
    for(var j=0;j<a.strokes.length;j++){
      var z=j*.47-.71;
      flame(g,-26*cos(z),23*sin(z),z*.7,.54+(j===a.strokes.length-1?.27*b.beat:0));
    }
  }
  violin(g,big,small,b.beat);bow(g,b.pos,b.beat,big?mint:ivory);g.restore();
}});
// 마지막 불꽃은 실제로 받은 현칼을 따라간다. 이미 사라진 장비에는 닿지 않는다.
M.solo.brook={floor:0,delay:.12,span:1.02,
  scene:function(g,p){
    var a=p.fiddle,w=a&&a.source;if(!w||w.gone||w.u.dead||w.u.veil||a.cut||a.end)return;
    var x=w.x*16+8,y=w.y*16-26;
    stroke(g,p.x+a.s*4,p.y-6,x,y,-a.s*(15+6*p.pulse),3,a.big?jade:amber,white);
  },
  draw:function(g,p,t,v){
    var a=p.fiddle,w=a&&a.end&&M.visibleCaster(v,a);if(!w)return;
    var x=w.x*16+8,y=w.y*16-26,n=0;
    for(var i=0;i<a.party.length;i++){
      var z=v.vu[a.party[i]],r=z&&M.worn(v,z,'rally');
      if(!r||r.a!==a||!v.onScreen(z.x,z.y))continue;
      var s=(n%2?-1:1)*a.s,u=sat((t-.034*n)*1.25),q=ramp(u*1.36),h=sin(pi*q);
      var tx=z.x*16+8+(z.u.face<0?-8:8),ty=z.y*16;
      var dx=x+(tx-x)*q+s*(51+6*n)*h,dy=y+(ty-y)*q-sin(q*pi*2)*15;
      if(q<1&&u>0){
        stroke(g,x,y,dx,dy,-s*38*h,5*h,sea,mint);
        stroke(g,x,y,dx,dy,-s*24*h,2*h,gold,ivory);
        flame(g,dx,dy,s*(1.1-pi*q),.93);
      }else if(u<1&&u>0){
        var m=sin((u*1.36-1)*pi/.36);
        star(g,tx,ty,1.3*m,ivory);
        for(var j=-1;j<=1;j+=2)stroke(g,tx,ty,tx+16*j*m,ty-9*m,-12*j,3*m,jade,white);
      }
      if(++n>=6)break;
    }
  }
};
})(DS);
