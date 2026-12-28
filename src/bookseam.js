// 첫 장부터 공격이 오른다. 책갈피 칼은 회복 횟수나 시전자의 생사와 관계없이 받은 가호에만 붙인다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#171636',blue='#353a78',violet='#625aa8',sky='#64daff',mint='#66ffbd',
    brass='#a85b32',gold='#ffbe45',sun='#fff195',paper='#fff4d2',tan='#d39f70',white='#fffef9',
    wine='#8f1745',red='#ef3156',rose='#ff99a0';
function read(c,events,i){
  var a=c.book,v=c.V,e=events[i],seen=Object.create(null),b={at:v.gclk,heal:[],clean:[],quick:[]};
  a.pulses.push(b);if(e.last)a.end=b;
  for(++i;i<events.length;i++){
    var h=events[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.dead||w.u.side!==c.u.side)continue;
    if(h.t==='heal'&&h.v>0&&!h.drain)b.heal.push(h.id);
    if(h.t==='cleanse')b.clean.push(h.id);
    if(h.t==='gauge'&&h.by===a.id&&h.v>0)b.quick.push(h.id);
    if(a.pulses.length===1&&h.t==='buff'&&h.s==='atk'&&!seen[h.id]){
      seen[h.id]=true;
      if(M.bestow(c,events,i,'atk',carry))a.party.push(h.id);
    }
  }
  if(e.last)c.boom('holy');
  else c.sfx('runeTick');
  if(!v.calmN&&c.v)c.light(c.v.x,c.v.y-1,e.last?46:29,e.last?sun:gold,e.last?.55:.33,e.last?.61:.25);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('dokja',big),{guest:'dokja',own:1,tier:big?5:4,
    motion:big?'다섯 장을 넘겨 별빛 칼 접기':'두 장을 넘겨 책갈피 칼 접기',
    cast:function(c){
      D.WI_FXH.con(c);
      c.dim(big?1.57:.79).castPose(gold).sfx('holy');
      if(!c.calm){
        c.pose('rise',.42,big?5:3);
        if(big)c.wash(ink,.1,1.64);
      }
      var a=M.bindCast(c,'book',read,{source:c.v,big:big,s:c.u.face<0?-1:1,pulses:[],party:[]});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('bookStars',{a:a,dur:c.e.dur+.95});
        c.fx('bookFold',{a:a,dur:c.e.dur+1.16});
      }
    },cancel:M.cancelCast
  });
});
function star(g,x,y,k,lit){
  place(g,x,y,0,k);
  poly(g,ink,[0,-8,2,-2,7,0,2,2,0,8,-2,2,-7,0,-2,-2]);
  poly(g,lit?gold:sky,[0,-7,1.5,-1.5,6,0,1.5,1.5,0,7,-1.5,1.5,-6,0,-1.5,-1.5]);
  poly(g,white,[0,-5,1,-1,4,0,1,1,0,5,-1,1,-4,0,-1,-1]);g.restore();
}
function ribbon(g,len,sway){
  poly(g,ink,[-2.6,-1,2.6,-1,sway+2.8,len+1,sway,len-1,sway-3,len+1]);
  poly(g,red,[-1.9,0,1.9,0,sway+2,len,sway,len-2,sway-2,len]);
  poly(g,rose,[-1.7,0,-.6,0,sway-.6,len-3,sway-2,len]);
  poly(g,gold,[-2+sway*.6,len*.6,2+sway*.6,len*.6,2+sway*.7,len*.72,-2+sway*.7,len*.72]);
}
// 삼각형으로 접은 종이 끝을 찌를 때만 펴고, 붉은 끈은 칼이 돌아가는 반대쪽에서 따라 나온다.
function carry(g,a,w,v,front,name,pose,step){
  var q=M.wrist(w.rally,name,v.calmN?'':pose),l=!v.calmN&&w.lunge,push=l?sin(pi*l.t):0;
  var walk=!v.calmN&&w.t<1?sin(pi*w.t):0,big=a.big,small=M.compact(v);
  var angle=-.85+q.angle*.5+walk*(step===2?.25:.59),s=w.u.face<0?-1:1;
  if(l){
    var turn=Math.atan2(l.dy,l.dx*s)-angle;
    angle+=Math.atan2(sin(turn),cos(turn))*push;
  }
  place(g,q.x,q.y,angle,q.z*(big?.69:.6));
  place(g,-1,0,.45+push*.9+walk*.37,.84);ribbon(g,9+3*walk,2*walk+push*5);g.restore();
  if(!small&&push)stroke(g,0,0,22,-5,-16*push,6*push,big?sky:gold,white);
  g.scale(1+.48*push,1+.18*walk);
  poly(g,ink,[-3,0,3,-5,9,-5,19,-2,9,4,2,4]);
  poly(g,big?sky:gold,[-2,0,3,-4,8,-4,18,-2,8,3,2,3]);
  poly(g,white,[1,0,4,-4,8,-4,18,-2]);
  poly(g,big?blue:brass,[2,0,18,-2,6,1,7,3]);
  poly(g,paper,[5,1,18,-2,8,3]);
  if(big){
    place(g,1,0,-.34-.61*push,.92);
    poly(g,ink,[0,-2,11,-7,7,-2,0,2]);poly(g,gold,[1,-1,9,-6,6,-2]);g.restore();
    star(g,2,0,.63,true);
  }else{
    poly(g,wine,[-2,0,2,-3,5,0,1,3]);poly(g,red,[-1,0,2,-2,4,0,1,1]);
  }
  g.restore();
}
function wheel(g,x,y,r,k,lit){
  place(g,x,y,r,k);
  for(var i=0;i<8;i++){
    g.rotate(pi/4);
    poly(g,ink,[-2.5,-5,-2,-10,2,-10,2.5,-5]);
    poly(g,gold,[-1.6,-5,-1,-9,1,-9,1.6,-5]);
  }
  oval(g,0,0,8,8,ink);oval(g,0,0,7,7,brass);oval(g,0,0,6.3,6.3,sun);
  oval(g,0,0,5,5,blue);star(g,0,0,.72,lit);g.restore();
}
// 양쪽 책등에 종이를 여러 겹 쌓고, 한 장만 경첩을 중심으로 앞면에서 뒷면으로 넘긴다.
function leaf(g,turn,shine,small){
  poly(g,ink,[-1,-7,4,-10,16,-11,18,7,5,8,-1,10]);
  poly(g,turn?white:paper,[0,-6,4,-9,15,-10,17,6,5,7,0,9]);
  poly(g,turn?paper:tan,[0,-6,4,-9,3,6,0,9]);
  poly(g,white,[3,-8,5,-9,15,-10,9,-8]);
  if(!small){
    g.fillStyle=red;g.fillRect(5,-6,3,3);
    g.fillStyle=blue;g.fillRect(9,-6,4,1.2);g.fillRect(9,-4,3,1);
    for(var j=0;j<3;j++){
      g.fillStyle=j===shine?brass:violet;g.fillRect(5,j*2.5-1.5,9-(j===2?3:0),1.1);
    }
  }else{
    g.fillStyle=blue;g.fillRect(5,-5,8,1.5);g.fillRect(5,-1,9,1.5);g.fillRect(5,3,6,1.5);
  }
}
function cover(g,big){
  poly(g,ink,[-1,-6,6,-10,18,-11,21,11,5,13,-1,15]);
  poly(g,big?blue:wine,[0,-5,7,-9,17,-10,20,10,5,12,0,14]);
  poly(g,big?violet:red,[1,10,19,7,20,10,6,11,0,14]);
  poly(g,brass,[0,11,5,7,17,5,18,9,6,10,0,13]);
  poly(g,gold,[0,10,5,7,17,5,18,8,5,9,0,11]);
  poly(g,sun,[15,10,20,5,20,10]);
}
function volume(g,big,u,n,spread,small){
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s*spread,1);cover(g,big);leaf(g,false,n%3,small);g.restore();
  }
  if(!small&&u>0&&u<1){
    var f=cos(u*pi),up=sin(u*pi);
    g.save();g.transform(f*spread,-.66*up,0,1,0,0);leaf(g,true,n%3,false);g.restore();
    if(up>.32)star(g,15*spread*f,-9-9*up,.48*up,true);
  }
  place(g,0,9,0,.76);ribbon(g,14,3*sin(pi*u));g.restore();
  star(g,0,9,.65,big);
}
// 별 하나를 읽을 때마다 한 칸씩 맞물리는 하늘의 톱니.
function hinge(a,w){
  return w.x*16+8+a.s*(a.big?19:16);
}
function clock(a,v){
  var n=a.pulses.length,b=a.pulses[n-1],d=v.gclk-(b?b.at:a.at);
  var u=v.calmN?0:ramp(d/.39),h=sin(pi*u);
  return {n:n,u:u,h:h,end:a.end?d:0,fold:v.calmN?0:ramp((d-.19)/.3)*(a.end?1:0)};
}
X.kind('bookStars',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var c=clock(a,v),small=M.compact(v),big=a.big;
  if(c.end>.7)return;
  place(g,hinge(a,w),w.y*16-34,0,1);
  g.globalAlpha*=1-ramp((c.end-.21)/.49);
  var r=(big?25:19)+4*c.h;
  oval(g,0,0,r,r,'rgba(255,206,68,.17)');
  if(big&&!small){
    for(var s=-1;s<=1;s+=2){
      var x=0,y=1;
      for(var j=0;j<5;j++){
        var dx=s*(30+j*(s===a.s?12:19)),dy=(j%2?7:-7)-sin(j*2+s)*4-c.h*4,lit=j<c.n;
        g.beginPath();g.moveTo(x,y);g.lineTo(dx,dy);
        g.lineWidth=lit?1.2:.8;g.strokeStyle=lit?sun:'#c0aee1';g.stroke();
        star(g,dx,dy,(lit?.53:.33)+(j===c.n-1?.3*c.h:0),lit);
        x=dx;y=dy;
      }
    }
  }
  g.restore();
}});
function pulse(g,b,v,small){
  var d=v.gclk-b.at;if(d>=.43)return;
  var t=v.calmN?.58:out(d/.42),n=0,lists=[b.heal,b.clean,b.quick];
  g.save();g.globalAlpha*=1-ramp((d-.25)/.18);
  for(var i=0;i<3;i++){
    for(var j=0;j<lists[i].length;j++){
      var w=v.vu[lists[i][j]];
      if(!w||w.gone||w.u.dead||w.u.veil||!v.onScreen(w.x,w.y))continue;
      place(g,w.x*16+8,w.y*16+11,0,small?.79:1);g.scale(w.u.face<0?-1:1,1);
      if(i===0){
        g.translate(-8-4*sin(pi*t),-11*t);
        g.fillStyle='#0a745b';g.fillRect(-4,-1.5,8,3);g.fillRect(-1.5,-4,3,8);
        g.fillStyle=mint;g.fillRect(-3,-1,6,2);g.fillRect(-1,-3,2,6);
        g.fillStyle=white;g.fillRect(-1,-1,2,2);
      }else if(i===1){
        star(g,8+4*t,-5-6*t,.64,false);star(g,6+3*t,-10-7*t,.4,true);
      }else{
        g.translate(0,4-5*t);
        poly(g,brass,[-5,2,0,-3,5,2,0,0]);poly(g,sun,[-4,1,0,-3,4,1,0,-1]);
      }
      g.restore();if(++n>=(small?7:16))break;
    }
    if(n>=(small?7:16))break;
  }
  g.restore();
}
// 마지막 장이 갈라져 각자 쥔 책갈피에 닿는다. 이미 사라진 칼 쪽으로 날리지는 않는다.
function fan(g,a,w,t,v){
  var x=hinge(a,w),y=w.y*16-34,n=0;
  for(var i=0;i<a.party.length;i++){
    var z=v.vu[a.party[i]],r=z&&M.worn(v,z,'rally');
    if(!r||r.a!==a||!v.onScreen(z.x,z.y))continue;
    var s=(n%2?-1:1)*a.s,u=sat(t*1.3-.045*n),q=ramp(u*1.35),h=sin(pi*q);
    var tx=z.x*16+8+9*(z.u.face<0?-1:1),ty=z.y*16;
    var dx=x+q*(tx-x)+s*(22+4*n)*h,dy=y+q*(ty-y)-sin(pi*q*2)*8;
    if(u>0&&u<1){
      if(q<1)stroke(g,x,y,dx,dy,16*h*s,3.2*h,a.big?sky:gold,white);
      place(g,dx,dy,s*pi*2*q,.39*(1-ramp((u-.71)/.29)));
      if(q<.44){
        leaf(g,true,0,true);
      }else{
        volume(g,a.big,0,0,.21+.79*out((q-.44)/.41),true);
      }
      g.restore();
      if(u>.61){
        var m=(u-.61)/.39,f=sin(pi*m),size=5+7*out(m);
        star(g,tx,ty,.84*f,true);
        place(g,z.x*16+8,z.y*16+12,0,1);
        g.globalAlpha*=f;
        g.beginPath();g.ellipse(0,0,size,size*.42,0,0,2*pi);
        g.lineWidth=1.34;g.strokeStyle=gold;g.stroke();
        for(var k=0;k<5;k++){
          var r=2*pi*k/5+.7*m;
          star(g,cos(r)*size,sin(r)*size*.52-9*m,.33,k%2);
        }
        g.restore();
      }
    }
    if(++n>=7)break;
  }
}
X.kind('bookFold',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var c=clock(a,v),small=M.compact(v),big=a.big;
  for(var i=0;i<a.pulses.length;i++)pulse(g,a.pulses[i],v,small);
  if(c.end<.5){
    var k=(big?1:.85)*(1+.07*c.h)*(small?.81:1),spread=v.calmN?1:.66+.34*out((v.gclk-a.at)/.21);
    spread*=1-.88*c.fold;
    place(g,hinge(a,w),w.y*16-34-2*c.h+c.fold*6,0,k);
    g.globalAlpha*=1-ramp((c.end-.34)/.16);
    if(!small){
      for(var s=-1;s<=1;s+=2){
        wheel(g,s*(spread*18+4),3-c.h*3,s*(c.u+c.n)*pi/4,(big?.83:.65)*(1-c.fold),big);
      }
    }
    volume(g,big,c.u,c.n,spread,false);g.restore();
  }
  if(a.end&&!big&&!small)fan(g,a,w,c.end/.91,v);
}});
M.solo.dokja={floor:0,delay:.08,span:1.04,
  scene:function(g,p){
    var a=p.book,w=a&&a.source;if(!w||w.gone||w.u.dead||w.u.veil||a.cut||a.end)return;
    var u=sin(pi*p.h),x=hinge(a,w),y=w.y*16-26;
    var px=p.x+a.s*5,py=p.y-10;
    stroke(g,x,y,px,py,-a.s*(9+7*u),4.2,wine,red);
    stroke(g,x,y,px,py,-a.s*(9+7*u),1.7,gold,sun);
    star(g,px,py,.61+.17*u,true);
  },
  draw:function(g,p,t,v){
    var a=p.book,w=a&&a.end&&M.visibleCaster(v,a);
    if(w)fan(g,a,w,t,v);
  }
};
})(DS);
