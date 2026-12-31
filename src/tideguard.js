// 잔물결이 네 번 일고 가라앉은 뒤 마지막 한 타에 물이 갈라진다. 되치는 물살은 실제 회피와 반격에서만 나온다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,stroke=P.stroke,poly=P.poly,oval=P.oval;
var sin=Math.sin,pi=Math.PI,ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat;
var navy='#101c3b',deep='#154688',blue='#157fde',sea='#15deeb',ice='#a3ffff',white='#ffffef',
    amber='#d66809',gold='#ffcb36',sun='#fff395';

function read(c,ev,i){
  var a=c.tide,v=c.V,e=ev[i],b=M.readVolley(c,ev,i,null,null,'phys');
  if(!b)return;
  // 처음 닿은 잔타에는 회피가 없다. 실제로 가호가 생기는 박자에서만 물방울을 남긴다.
  if(e.i===0&&b.main)for(var j=i+1;j<ev.length;j++){
    var h=ev[j];if(M.beatBoundary(h.t))break;
    if(h.t==='wiMark'&&h.k==='dodge'&&h.id===a.id&&h.ids.indexOf(a.id)>=0)M.dodgeGear(c,ev,j,guard);
  }
  if(e.ids&&e.ids.length)a.target=e.ids[0];
  if(!M.visibleCaster(v,a))return;
  var hit=b.hits[0];
  if(!hit){if(b.main&&b.blocks.length)c.sfx('guard');return;}
  if(!e.last){
    if(b.main)c.sfx('kick').shake(.11);
    return;
  }
  c.boom('punch').shake(a.big?.4:.28).stop(a.big?.09:.07);
  if(!c.calm)c.light(hit.x/16-.5,hit.y/16-.375,a.big?43:32,ice,.67,.29);
}
function cast(c){
  D.WI_FXH.con(c);c.dim(c.e.dur+.31).sfx('water');
  var a=M.bindVolley(c,'tide',!!c.S.wa,read);
  a.target=M.castTarget(c);a.span=c.e.dur;
  if(!c.on&&!c.vis(c.cx,c.cy))return;
  if(!c.calm)c.fx('tideguard',{L:0,a:a,dur:a.span+.91});
  c.fx('tideguard',{L:1,a:a,dur:a.span+.8});
}
D.WI_VFX.brucelee={cast:cast,cancel:M.cancelCast};
[false,true].forEach(function(big){
  X.reg(D.wiUlt('brucelee',big),{guest:'brucelee',tier:big?5:4,own:1,cast:cast,cancel:M.cancelCast,
    motion:big?'잔잔해진 물을 한 번에 터뜨리기':'물살 넷 뒤에 물길 가르기'});
});
function drop(g,x,y,r){
  place(g,x,y,0,r);
  poly(g,navy,[0,-6,4,0,3,3,0,4,-4,2,-4,0]);
  poly(g,sea,[0,-5,3,0,2,2,0,3,-3,1,-2,-1]);
  g.fillStyle=white;g.fillRect(-1.6,-1.7,1.7,2.6);g.restore();
}
function arc(g,x,y,r,angle,sweep,width,color){
  g.beginPath();g.arc(x,y,r,angle,angle+sweep);g.lineWidth=width;g.strokeStyle=color;g.stroke();
}
// 맞는 위치 아래로 물결을 눕힌다. 연타 사이에는 퍼지고 마지막 한 타 직전에는 다시 모인다.
function pool(g,x,y,r,t,small){
  place(g,x,y+8,0,1);
  oval(g,0,0,r,r*.28,'rgba(14,64,126,.58)');
  g.scale(1,.29);
  arc(g,0,0,r,0,2*pi,4,blue);
  arc(g,0,0,r,.12,2.64,3.2,ice);
  arc(g,0,0,r,3.27,2.4,2.3,sea);
  if(!small){
    arc(g,0,0,r*.72,t,4.7,3.5,sea);
    arc(g,0,0,r*.72,t+.32,1.57,2.3,white);
    arc(g,0,0,r+4,t+.13,1.76,1.7,ice);
    arc(g,0,0,r+4,t+pi,1.23,2.4,white);
  }
  g.restore();
}
// 물살이 번갈아 들어와 반대편으로 튄다. 마지막에 남은 금빛 한 점은 실제 명중 전까지 터지지 않는다.
function current(g,b,t,age,len,hit,block,small,hold){
  if(hold){
    var pinch=1-hold,reach=8+pinch*22;
    stroke(g,-reach,0,-4,0,0,2.5+pinch*3,amber,sun);
    for(var k=-1;k<=1;k+=2){
      stroke(g,-reach,k*3,-5,0,k*17*pinch,5*pinch,blue,ice);
      if(!small)stroke(g,reach,k*pinch*11,-5,0,k*15*pinch,3*pinch,sea,white);
    }
    oval(g,-5,0,1.4+hold*2,1.4+hold*2,gold);oval(g,-5,0,1.5,1.5,white);
    return;
  }
  var side=b&&b.group%2?-1:1,u=b?out(age/.19):out(t/.2);
  var bend=(b?19+12*u:8+15*u),z=b&&b.main?1.2:1;
  g.scale(1,side);
  stroke(g,-len,6,-3,0,-bend,10*z,deep,sea);
  stroke(g,-len,6,-3,0,-bend-4,5*z,blue,white);
  stroke(g,-len,3,-4,-1,-bend-9,3.7*z,amber,sun);
  if(!small)stroke(g,-len+4,9,-5,0,-bend+5,3,sea,ice);
  if(!hit&&!block)return;
  if(hit){
    var gap=6+u*16;
    stroke(g,-3,0,gap,6+12*u,-4,6*z*(1-u*.7),blue,ice);
    if(!small){
      stroke(g,1,0,gap+6,2+u*5,-2,3,gold,white);
      stroke(g,0,0,gap-6,12+u*10,3,3,sea,ice);
    }
  }else arc(g,-1,0,10+u*3,2.07,2.14,2.3,ice);
  flash(g,-4,0,.35,(hit?.87:.53)*z*(1-ramp(age/.18)),hit?gold:ice);
}
// 물기둥의 가운데가 먼저 뚫리고 가장자리의 흰 거품이 뒤늦게 말려 올라간다.
function split(g,q,big,small){
  var rise=out(q/.33),fall=ramp((q-.29)/.71),spread=out(q/.8);
  var tip=12+12*spread,top=8+rise*19,root=-17+13*spread;
  for(var j=-1;j<=1;j+=2){
    g.save();g.scale(j<0?.89:1,j*(j>0?.81:1)*(1-.83*fall));
    if(big){
      g.beginPath();g.moveTo(root,1);
      g.bezierCurveTo(4,9,tip-19,top+3,tip-2,top+5);
      g.lineTo(tip-6,top);g.lineTo(tip+4,top+2);
      g.lineTo(tip,top-4);g.lineTo(tip+10,top-5);
      g.bezierCurveTo(tip-1,5,4,7,root,1);
      g.strokeStyle=navy;g.lineJoin='round';g.lineWidth=2.5;g.stroke();g.fillStyle=blue;g.fill();
      stroke(g,root-8,1,tip+7,top-7,-12,9,sea,ice);
      g.beginPath();g.moveTo(root,1);
      g.bezierCurveTo(4,9,tip-19,top+3,tip-2,top+5);
      g.lineTo(tip-6,top);g.lineTo(tip+4,top+2);g.lineTo(tip,top-5);
      g.quadraticCurveTo(tip-3,top-2,tip-10,top-9);
      g.lineTo(tip-9,top-4);g.quadraticCurveTo(4,3,root,1);g.fillStyle=white;g.fill();
    }
    stroke(g,root-6,1,tip+8,top*.7,-10,10,deep,sea);
    stroke(g,root-5,2,tip+9,top*.66,-10,5,blue,white);
    stroke(g,root,1,tip,top+4,5,4,sea,ice);
    if(!small)for(var i=0;i<(big?7:4);i++){
      var bx=(6+i*4)*spread,by=rise*(18+(i*7%5)*5)+4;
      stroke(g,bx-4,by-6,bx+2,by+1,-1,3,i%2?blue:sea,white);
      oval(g,bx+4,by+3,1.4,1.8,i%3?white:gold);
    }
    g.restore();
  }
}
function flash(g,x,y,r,z,color){
  place(g,x,y,r,z);
  poly(g,color,[-15,1,-4,-2,-3,-13,1,-3,16,-1,4,2,3,15,-2,4]);
  poly(g,white,[-9,0,-1,-2,-2,-8,2,-1,9,0,1,2,2,8,-1,2]);g.restore();
}
X.kind('tideguard',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=v.vu[a.target];
  if(!M.visibleCaster(v,a)||!w||w.gone||w.u.veil)return;
  var still=v.calmN,small=M.compactCast(v),end=a.end,t=still?.3:v.gclk-a.at;
  var dt=end?v.gclk-end.at:0,q=still?.38:sat(dt/.76),x=w.x*16+8,y=w.y*16+6;
  if(dt>=.76||still&&!p.L)return;
  var b=a.taps[a.taps.length-1],hit=b&&b.hits[0],block=b&&b.blocks[0],push=end&&end.push[0];
  var contact=hit||block;
  if(end&&(push||contact)){
    var tip=M.pushPoint(w,push,contact);
    x=tip.x;y=tip.y;
  }
  var dx=push?push.dx:x-a.x,dy=push?push.dy:y-a.y;
  var ang=Math.atan2(dy,dx);
  g.save();g.globalAlpha*=1-ramp((dt-.38)/.38);
  var scale=small?.7:a.big?1.08:.89;
  if(!end){
    var age=b?v.gclk-b.at:0,step=4*a.pieces;
    var hold=!still&&a.big&&a.taps.length===step&&hit?ramp((age-.09)/Math.max(.1,a.span-a.times[step-1]-.09)):0;
    if(still||!p.L){
      var r=still?16:13+out(t/.18)*6+(b?out(age/.16)*6:0)-16*hold;
      pool(g,x,y,r*scale,t*4,small);
    }else{
      var len=Math.min(32,Math.max(13,Math.sqrt(dx*dx+dy*dy)-5));
      place(g,x,y,ang,scale);
      current(g,b,t,age,len,hit,block,small,hold);
      g.restore();
    }
  }else if(!p.L){
    if(push){
      var sx=contact?contact.x:push.x,sy=contact?contact.y+8:push.y;
      stroke(g,sx,sy,x,y+8,3,9*(1-q),deep,sea);
      if(!small)stroke(g,sx,sy,x,y+8,-3,4*(1-q),blue,white);
    }
    if(hit){
      pool(g,x,y,(10+30*out(q/.72))*scale,q*6,small);
      place(g,x,y,ang,scale);split(g,q,a.big,small);g.restore();
    }
  }else if(contact){
    place(g,x,y,ang,scale);
    if(hit){
      var force=1-ramp(q/.39);
      // 빛줄기는 적이 실제로 밀린 만큼만 뒤로 길어진다.
      var trail=Math.min(48,Math.hypot(x-hit.x,y-hit.y));
      stroke(g,-20-trail,0,27,0,0,10*force,amber,gold);
      stroke(g,-18-trail,0,30,0,0,6*force,sun,white);
      for(var j=-1;j<=1;j+=2){
        var h=j*(6+out(q/.5)*9);
        stroke(g,-22,0,12+out(q)*17,h,j*23*sin(pi*q),7*(1-q),blue,ice);
        if(a.big)stroke(g,-10,0,6,h*1.7,j*17,5*(1-q),sea,white);
      }
    }else arc(g,-1,0,15+8*q,1.86,2.52,2.7,ice);
    if(q<.29)flash(g,0,0,-.48,(a.big?2.05:1.5)*(1-q/.29),hit?gold:ice);
    g.restore();
  }
  g.restore();
}});
// 공격을 흘릴 횟수만큼 물방울이 남는다. 먼 공격은 발밑에서 물결만 갈라진다.
function guard(g,a,w,v,front,name,pose){
  var still=v.calmN,small=M.compactCast(v),n=a.guard.n,face=w.u.face<0?-1:1;
  var walk=!still&&w.t<1?sin(pi*w.t):0,h=!still&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  var turn=!still&&a.turn,t=turn?sat((v.gclk-turn.at)/.31):1,back=t<1&&turn.back;
  if(!front){
    g.scale(1,.39);
    arc(g,0,0,10+walk*4,pi,pi,3,deep);arc(g,0,0,10+walk*4,pi,pi,1.6,ice);
    if(t<1)arc(g,0,0,11+out(t)*12,.14,pi*1.72,(1-t)*5,sea);
    return;
  }
  // 들판의 이름표에 가리지 않도록 발밑 대신 등 뒤에 남긴다.
  for(var i=0;i<n;i++){
    var k=i-(n-1)/2;
    drop(g,-9+k*k-walk,-7+5.8*k,.56);
  }
  var hand=M.wrist(a,name,still?'':pose),x=hand.x,y=hand.y;
  if(n){
    var len=4+walk*2+h*9;
    stroke(g,x,y-3,x+len,y+3,-5,3,deep,ice);
    if(!small)stroke(g,x-2,y+3,x+len+1,y,-1,1.6,blue,gold);
  }
  if(!back)return;
  var z=v.vu[turn.id];if(!z||z.gone||z.u.veil)return;
  var u=out(t/.39),dx=turn.dx*face*u,dy=turn.dy*u-5;
  g.globalAlpha*=1-ramp((t-.48)/.52);
  stroke(g,x,y,dx,dy,-9*(1-t),6,blue,ice);
  if(!small)stroke(g,x,y,dx,dy,5*(1-t),2,sea,white);
  flash(g,dx,dy,t*.6,.62*sin(pi*t),gold);
}
M.solo.brucelee={delay:.14,span:1.06,floor:0,
  scene:function(g,p){
    var a=p.tide,w=a&&a.source;if(!w||w.gone||w.u.veil||w.u.dead||a.cut||a.end)return;
    var q=p.h*2*pi;
    place(g,p.x,p.y+8,0,1);g.scale(a.s,.23);
    arc(g,0,0,14,q,4.3,3,sea);arc(g,0,0,17,q+.18,2.2,2,white);
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.tide,w=a&&M.visibleCaster(v,a),r=w&&M.worn(v,w);
    if(!r||r.a!==a||!a.end||!a.end.hits.length||!a.guard.n)return;
    var z=v.vu[a.target];if(!z||z.gone||z.u.veil)return;
    var hit=a.end.hits[0],push=a.end.push[0];
    var tx=push?push.x+push.dx:hit.x,ty=push?push.y+push.dy-5:hit.y+3;
    var x=w.x*16+8,y=w.y*16+7,face=w.u.face<0?-1:1;
    for(var i=0;i<a.guard.n;i++){
      var u=ramp((t-.048*i)/.89),h=sin(pi*u),k=i-(a.guard.n-1)/2;
      var bx=tx+(x+face*(k*k-9)-tx)*u,by=ty+(y+5.8*k-ty)*u-h*(25-19*k);
      if(!M.compactCast(v))stroke(g,bx,by,bx+(tx-x)*.27*h,by+(ty-y+16*k)*.23*h,-7*h,5*h,sea,ice);
      drop(g,bx,by,.55+.64*h);
    }
  }
};
})(DS);
