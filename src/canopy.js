// 첫 회복 때 이미 막이 생긴다. 시전이 끊겨도 건네준 방패는 받은 이의 보호막만 따라간다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var B=D.stellar.brush,sat=B.sat,out=P.out,ramp=P.ramp,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#102044',navy='#183e88',blue='#2274e7',sky='#40ceff',ice='#aeffff',white='#faffff',
    gold='#ffb82f',sun='#fff4a4',mint='#64ffbd',sea='#136979';
function read(c,events,i){
  var a=c.canopy,v=c.V,e=events[i],given=Object.create(null),b={at:v.gclk,heal:[],clean:[],quick:[]};
  a.pulses.push(b);if(e.last)a.end=b;
  while(++i<events.length){
    var h=events[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.dead||w.u.side!==c.u.side)continue;
    // 같은 묶음에 힘이 같은 다른 가호가 이어졌다면 그 사람의 첫 보호막은 이미 바뀐 것이다.
    if(a.pulses.length===1&&h.t==='buff'&&h.s==='shd'&&h.p>0&&!given[h.id]){
      given[h.id]=true;
      if(M.lastBuff(events,i)&&M.ward(c,w,h,guard))a.allies.push(h.id);
    }
    if(h.t==='heal'&&h.v>0&&!h.drain)b.heal.push(h.id);
    if(h.t==='cleanse')b.clean.push(h.id);
    if(h.t==='gauge'&&h.v>0&&h.by===a.id)b.quick.push(h.id);
  }
  if(e.last)c.boom('holy');
  else if(a.pulses.length===1)c.sfx('shieldUp');
  else if(b.heal.length)c.sfx('heal');
  if(!c.calm&&c.v)c.light(c.v.x,c.v.y,e.last?44:26,e.last?ice:sky,e.last?.5:.28,.26);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('sue',big),{guest:'sue',own:1,tier:big?5:4,
    motion:big?'유리 지붕을 닫아 네 번 회복하기':'유리 방패를 펼쳐 두 번 회복하기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.7:.43).castPose(sky);
      if(!c.calm)c.pose('rise',.42,big?4:2);
      var a=M.bindCast(c,'canopy',read,{big:big,s:c.u.face<0?-1:1,allies:[],pulses:[],source:c.v});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('glassHouse',{a:a,dur:c.e.dur+.88});
        c.fx('glassLeaf',{a:a,dur:c.e.dur+.83});
      }
    },cancel:M.cancelCast
  });
});
function jewel(g,x,y,r,size,big){
  place(g,x,y,r,size);
  poly(g,ink,[0,-7,5,-1,5,2,0,7,-5,2,-5,-1]);
  poly(g,big?gold:blue,[0,-6,4,0,0,6,-4,0]);
  poly(g,big?sun:ice,[0,-6,4,0,-1,-1,-4,0]);
  poly(g,white,[0,-6,-1,-1,0,4,-4,0]);g.restore();
}
function arc(g,x,y,r,h,start,end,w,c){
  g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.ellipse(x,y,r,h,0,start,end);g.stroke();
}
// 작은 방패는 손잡이 양쪽의 유리가 경첩으로 접힌다. 피해를 받으면 양쪽이 맞물리고 닳은 모서리는 사라진다.
function buckler(g,big,k,spread,small){
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,0,1);g.scale(s*(.61+.39*spread),1);
    poly(g,ink,[0,-7,2,-6,6,-6,6,-1,5,3,0,8]);
    poly(g,s<0?sky:blue,[0,-6,2,-5,5,-5,5,-1,4,3,0,7]);
    poly(g,s<0?ice:sky,[0,-6,2,-5,5,-5,2,-3,0,5]);
    poly(g,navy,[0,6,4,1,4,3,0,7]);
    if(k>.36){
      var h=(k-.36)*5;
      poly(g,ink,[1,-5,6,-5-h,6,-4,2,-3]);
      poly(g,big?gold:ice,[1,-5,5,-5-h*.65,5,-4,2,-4]);
    }
    if(big&&k>.68&&!small){
      poly(g,ink,[5,-3,8,-5,7,0,4,3]);
      poly(g,sun,[5,-2,7,-4,6,0,4,2]);
    }
    g.restore();
  }
  jewel(g,0,-1,0,.49,big);
  if(k<.58)poly(g,ink,[-5,-3,-1,0,-3,1,1,5,-1,1,1,0]);
}
function guard(g,a,w,v,front,name,pose){
  var r=w.vow,k=sat(r.shd.p/r.full),still=v.calmN,small=M.compact(v);
  var step=still||w.t>=1?0:sin(pi*w.t),l=!still&&w.lunge,h=l?sin(pi*l.t):0;
  var turn=l?Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1)):0;
  var block=still||r.block==null?0:1-ramp((v.gclk-r.block-.048)/.29);
  var born=still?0:1-ramp((v.gclk-a.at-.12)/.4);
  var hand=M.wrist(r,name,still?'':pose),x=hand.x+3.12-.84*step+2*h-1.3*block;
  var y=hand.y-.6+1.65*step-1.6*h-.6*block;
  place(g,0,-5,turn*h,1);
  if(h&&!small)stroke(g,x-8,y+11,x+4,y-3,9,6*h,a.big?gold:sky,white);
  place(g,x,y+5,-.16+.41*step+.52*h+.18*block,(.52+.17*k+.39*block+.18*born)*(small?.89:1));
  if(block){
    arc(g,0,0,9,10,-1.4,1.4,2.8*block,sky);
    arc(g,0,0,10,11,-1.22,1.22,1.4*block,white);
  }
  buckler(g,a.big,k,.32+.68*Math.max(block,born,h)-.3*step,small);
  if(block)B.spark(g,7,-3,7*block,white,1);
  g.restore();g.restore();
}
// 3단 지붕의 경첩. 한 단이 다 열린 끝에 다음 단의 아랫변을 붙이고, 마지막 회복에 꼭대기를 잠근다.
function crown(g,z,small){
  place(g,0,-44,0,z);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    poly(g,ink,[1,4,3,-3,15,-6,11,1,6,4]);
    poly(g,gold,[2,3,4,-2,13,-5,10,0,5,3]);
    poly(g,white,[3,1,4,-2,13,-5,7,-2]);
    poly(g,sky,[5,3,10,0,16,-2,11,3]);
    g.restore();
  }
  jewel(g,0,-1,0,1.26,true);
  if(!small)B.spark(g,-2,-5,4,white,1);
  g.restore();
}
function pane(g,r,b,t,y,z,small,last){
  // 진한 유리 옆에는 얇고 투명한 면을 붙여, 가운데로 지나가는 병사가 보인다.
  poly(g,'rgba(48,149,255,.25)',[r,b,t,y,t*.74,y+3,r*.8,b+3]);
  poly(g,'rgba(114,240,255,.29)',[r,b,t,y,t*.88,y+1,r*.96,b+1]);
  poly(g,'rgba(103,204,255,.095)',[0,b+5,r,b,t,y,0,y+5]);
  if(!small){
    poly(g,'rgba(177,255,255,.27)',[t*.73,y+3,t*.56,y+4,r*.67,b+4]);
    poly(g,'rgba(229,255,255,.53)',[t*.8,y+2,t*.76,y+2,r*.75,b+4]);
    B.line(g,r*.8,b+3,t*.74,y+3,.73,ice,.53);
    B.line(g,t,y,0,y+5,.84,ice,.54);
  }
  B.line(g,r,b,t,y,3.5,navy,1);
  B.line(g,r,b,t,y,2,sky,1);
  B.line(g,r-1,b,t-1,y,.84,white,1);
  if(!last)jewel(g,t,y,.25,z*.71,false);
}
function roof(g,a,v,small){
  var n=a.pulses.length,still=v.calmN,end=a.end?v.gclk-a.end.at:0;
  if(end>.57||!n)return;
  var scale=small?.77:1,s=still?1:out((v.gclk-a.at+.04)/.26);
  var flash=still?0:1-ramp((v.gclk-a.pulses[n-1].at)/.32);
  var fade=still?0:ramp((end-.18)/.38);
  g.save();g.globalAlpha*=1-fade;
  g.scale(scale*(.42+.58*s+.07*flash),scale*(1-.06*flash));
  var wall=[46,43,31,0],top=[13,-14,-33,-44];
  for(var side=-1;side<=1;side+=2){
    g.save();g.scale(side,1);
    var r=wall[0],b=top[0];
    for(var i=0;i<Math.min(3,n);i++){
      var z=still?1:out((v.gclk-a.pulses[i].at+.04)/.42);
      var t=r+(wall[i+1]-r)*z+sin(pi*z)*7,y=b+(top[i+1]-b)*z;
      pane(g,r,b,t,y,z,small,i===2);
      if(!small&&z<1)B.spark(g,t,y,5,white,1);
      r=t;b=y;
    }
    // 틈에 남긴 금빛 걸쇠는 지붕이 맞닿을 때 하나가 된다.
    if(n<3||r>.3)jewel(g,r,b,.42,.94,true);
    g.restore();
  }
  arc(g,0,13,46,12,0,2*pi,2.6,blue);
  arc(g,0,13,46,12,0,pi,1.2,white);
  if(!small){
    arc(g,0,13,42,10,0,2*pi,.79,ice);
    if(n>=3)arc(g,0,7,42,46,pi*1.13,pi*1.38,2.3,ice);
    for(var j=-1;j<=1;j+=2)jewel(g,39*j,19,.26*j,.81,true);
  }
  if(n>=3)crown(g,still?1:out((v.gclk-a.pulses[2].at-.18)/.24)*(1+.24*flash),small);
  if(a.end&&!still){
    var z=out(end/.41);
    arc(g,0,5,46+16*z,48+11*z,pi,2*pi,3.6*(1-z),white);
    B.spark(g,0,-44,12*flash,sun,1);
  }
  g.restore();
}
// 닫히는 유리와 바닥의 반사광은 인물 뒤에만 그린다.
X.kind('glassHouse',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var small=M.compact(v),still=v.calmN,t=v.gclk-a.at;
  place(g,w.x*16+8,w.y*16+8,0,1);g.scale(a.s,1);
  if(a.big)roof(g,a,v,small);
  else{
    var d=a.end?v.gclk-a.end.at:0,q=still?1:out((t+.04)/.38),r=12+24*q;
    g.globalAlpha*=1-ramp(d/.56);
    oval(g,0,6,r,8,'rgba(43,131,255,.27)');
    arc(g,0,6,r,8,0,2*pi,1.35,ice);
    if(!small)for(var j=-1;j<=1;j+=2){
      var close=still?0:ramp((d-.12)/.45),burst=still||!a.end?0:1-ramp(d/.32);
      place(g,j*r,6,0,1);g.scale(j,1);
      for(var i=2;i>=0;i--){
        var k=out(q*1.44-i*.2),z=1-.14*i;
        place(g,3,-1,.14+i*.55*k+.57*close-.25*burst,z*(.52+.48*k));
        poly(g,ink,[-4,1,-4,-13,5,-27,8,-12,3,2]);
        poly(g,blue,[-3,0,-3,-13,5,-24,7,-12,2,1]);
        poly(g,sky,[-3,0,-3,-13,5,-24,2,-12]);
        poly(g,white,[-3,-5,-3,-13,5,-24,-1,-12]);
        poly(g,ice,[1,-1,6,-13,5,-8]);
        if(burst)B.spark(g,5,-25,6*burst,white,1);
        g.restore();
      }
      jewel(g,1,-2,.5,.99,false);g.restore();
    }
  }
  g.restore();
}});
// 작은 막은 양쪽 발치에서 솟아 머리 위로 닫힌다. 얼굴 위에는 반사광을 두지 않는다.
function bubble(g,big,d,still,small){
  var rise=still?1:out((d+.06)/.32),bend=still?0:ramp((d-.31)/.31);
  var size=(big?10.45:11.35)*(1-.32*bend)*(small?.84:1);
  g.save();g.globalAlpha*=1-bend;
  oval(g,0,0,size,size,'rgba(85,183,255,.11)');
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(s,1);
    var end=pi*.5-rise*pi;
    arc(g,0,0,size,size,end,pi*.5,2.1,navy);
    arc(g,0,0,size,size,end,pi*.5,1.45,big?gold:sky);
    arc(g,0,0,size-1,size-1,end,pi*.5,.86,white);
    if(rise<1)jewel(g,cos(end)*size,sin(end)*size,end,.55,big);
    if(!small&&rise>.73&&s===-1)arc(g,0,0,size-3,size-3,-1.12,-.53,1.71,white);
    g.restore();
  }
  if(rise>.9&&!small)B.spark(g,-size*.66,-size*.69,3.6,white,1);
  g.restore();
}
function recipient(v,a,j){
  var w=v.vu[a.allies[j]],r=w&&w.vow;
  if(r&&r.a===a&&M.worn(v,w,'vow')&&v.onScreen(w.x,w.y))return w;
}
function pulse(g,b,v,still,small){
  var d=v.gclk-b.at;if(d>=.46)return;
  var t=still?.5:out(d/.45),lists=[b.heal,b.clean,b.quick],n=0;
  g.save();g.globalAlpha*=still?1:1-ramp((d-.21)/.25);
  for(var i=0;i<lists.length;i++){
    for(var j=0;j<lists[i].length;j++){
      var w=v.vu[lists[i][j]];
      if(!w||w.gone||w.u.dead||w.u.veil||!v.onScreen(w.x,w.y))continue;
      var s=w.u.face<0?-1:1;
      place(g,w.x*16+8,w.y*16+12,0,small?.76:1);g.scale(s,1);
      if(i===0){
        var x=-7-3*sin(pi*t),y=-11*t;
        poly(g,sea,[x-4,y-1.5,x+4,y-1.5,x+4,y+1.5,x-4,y+1.5]);
        g.fillStyle=sea;g.fillRect(x-1.5,y-4,3,8);
        g.fillStyle=mint;g.fillRect(x-3,y-1,6,2);g.fillRect(x-1,y-3,2,6);
        g.fillStyle=white;g.fillRect(x-1,y-1,2,2);
      }else if(i===1){
        for(var k=-1;k<=1;k+=2){
          var r=6+10*t;
          poly(g,'#f0dbff',[k*r,-5,k*(r+4),-10,k*(r+3),-5,k*(r+1),-3]);
        }
      }else{
        g.translate(0,3-6*t);
        poly(g,gold,[-4,2,0,-2,4,2,0,1]);poly(g,sun,[-3,1,0,-2,3,1,0,0]);
      }
      g.restore();if(++n>=(small?6:14))break;
    }
    if(n>=(small?6:14))break;
  }
  g.restore();
}
X.kind('glassLeaf',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var still=v.calmN,small=M.compact(v),d=v.gclk-a.at;
  for(var i=0;i<a.pulses.length;i++)pulse(g,a.pulses[i],v,still,small);
  if(a.end)d=v.gclk-a.end.at;
  if(d>.71||a.big&&a.end&&!small)return;
  var n=0;
  for(var j=0;j<a.allies.length;j++){
    var z=recipient(v,a,j);if(!z)continue;
    var t=still?0:d-Math.min(n,4)*.032;
    if(t>=0){
      place(g,z.x*16+8,z.y*16+6,0,1);
      bubble(g,a.big,t,still,small);g.restore();
    }
    if(++n>=(small?4:8))break;
  }
}});
// 마지막에 풀린 꼭대기 조각이 아직 살아 있는 방패에만 내려앉는다.
M.solo.sue={floor:0,delay:.08,span:.94,
  scene:function(g,p){
    var a=p.canopy,w=a&&a.source;if(!w||w.gone||w.u.dead||w.u.veil||a.cut||a.end)return;
    var u=sin(pi*p.h),f=out(p.h*5);
    for(var i=-1;i<=1;i+=2){
      place(g,p.x+i*(9+6*u),p.y+3-8*u,i*(.2+.54*u),f);
      g.scale(i,1);
      poly(g,ink,[-2,-5,4,-10,4,4,-1,7,-3,2]);
      poly(g,blue,[-1,-5,3,-8,3,4,-1,6,-2,2]);
      poly(g,ice,[1,-6,3,-8,3,4,1,2]);
      jewel(g,0,0,0,.58,a.big);g.restore();
    }
  },
  draw:function(g,p,t,v){
    var a=p.canopy;if(!a||!a.end||!M.visibleCaster(v,a))return;
    var count=0;
    for(var j=0;j<a.allies.length;j++){
      var z=recipient(v,a,j);if(!z)continue;
      var u=sat(t*1.31-count*.044),q=ramp(u*1.5);
      var x=z.x*16+8,y=z.y*16+6,dx=x-p.x,dy=y-p.y;
      var lift=sin(q*pi),r=count%2?-1:1;
      var px=p.x+dx*q+r*lift*(20+3*(count%3)),py=p.y-45+(dy+45)*q-7*lift;
      if(q<1){
        stroke(g,p.x,p.y-45,px,py,12*r*lift,4*lift,sky,white);
        jewel(g,px,py,r*q*pi,.82,true);
      }
      if(u>.56&&u<1){
        place(g,x,y,0,1);bubble(g,true,(u-.56)*1.6,false,false);g.restore();
      }
      if(++count>=7)break;
    }
  }
};
})(DS);
