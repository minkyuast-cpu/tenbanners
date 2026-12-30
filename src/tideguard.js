// 물레의 대통 넷이 물을 받아 마지막에 쏟는다. 되치는 물살은 실제 회피와 반격에서만 나온다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,stroke=P.stroke,poly=P.poly,oval=P.oval;
var sin=Math.sin,pi=Math.PI,ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat;
var navy='#101c3b',deep='#154688',blue='#157fde',sea='#15deeb',ice='#a3ffff',white='#ffffef',
    bark='#612f19',ochre='#d57916',gold='#ffcb36',sun='#fff395',red='#cc4128';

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
    motion:big?'물레를 접어 큰 파도 일으키기':'대통 넷에 물을 받아 밀어내기'});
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
// 속이 파인 대통. 안쪽 물빛은 한 묶음이 끝난 대통에만 남는다.
function cup(g,full,small){
  poly(g,navy,[-9,-4,-6,-6,7,-5,10,-2,9,6,-7,5,-9,3]);
  poly(g,ochre,[-8,-3,-6,-5,7,-4,8,4,-6,4,-8,2]);
  poly(g,gold,[-7,-3,-5,-5,6,-4,4,1,-6,0]);
  g.fillStyle=bark;g.fillRect(-5,1,9,1);g.fillRect(-5,-5,2,9);
  g.fillStyle=red;g.fillRect(-5,-4,1,5);
  if(!small){g.fillStyle=sun;g.fillRect(-2,-3.5,7,1.5);}
  oval(g,6,.2,3.2,5,navy);oval(g,6,0,2.2,3.6,full?sea:bark);
  if(full){g.fillStyle=white;g.fillRect(5,-2,2,2);}
}
function wheel(g,a,t,small,still){
  var n=Math.min(4,a.taps.length/a.pieces),start=a.times[4*a.pieces-1];
  // 네 번째 묶음 뒤 긴 틈에는 살을 접어 물을 모은다. 마지막 타격 전에는 파도가 터지지 않는다.
  var lock=still?0:ramp((t-start)/(a.span-start)),z=(small?.66:a.big?1.14:.87)*(still?1:.66+.34*out(t/.17));
  var angle=still?0:n*.67+t*2.2+lock*2.5,r=22-9*lock;
  place(g,0,0,angle,z);
  for(var i=0;i<4;i++){
    var filled=n>=i+1;
    g.rotate(pi*.5);
    arc(g,0,0,r,-.09,1.52,5,navy);
    arc(g,0,0,r,-.09,1.52,2.7,filled?sea:gold);
    if(!small){
      arc(g,0,0,r+4,-.04,filled?1.32:.74,filled?3:1.6,filled?ice:sea);
      stroke(g,7,-3,r,0,1,4,bark,sun);
      if(filled)arc(g,0,0,r-4,.28,.92,1.35,white);
    }
    place(g,r,0,pi*(.5-lock*.52),.86);cup(g,filled,small);g.restore();
  }
  g.restore();
}
// 파도가 먼저 솟았다가 안으로 말리고 바닥에 부딪혀 두 갈래로 갈라진다.
function crest(g,x,y,phase,size,small){
  var lift=out(phase/.27),breaks=ramp((phase-.18)/.58),fall=ramp((phase-.38)/.62);
  place(g,x+breaks*8,y,0,size);
  g.scale(.52+lift*.48+fall*.44,(.46+lift*.54)*(1-fall*.86));
  var tip=5+breaks*17,top=-26-11*lift+15*breaks;
  g.beginPath();g.moveTo(-43,1);
  g.bezierCurveTo(-14,-6,-26,top+4,-4,top);
  g.quadraticCurveTo(tip+6,top-5,tip+14,top+16);
  g.lineTo(tip+8,top+13);g.lineTo(tip+9,top+19);
  g.bezierCurveTo(tip-3,top+4,-3,-4,30,0);
  g.lineTo(9,4);g.lineTo(-22,3);g.closePath();
  g.lineJoin='round';g.strokeStyle=navy;g.lineWidth=2.4;g.stroke();g.fillStyle=blue;g.fill();
  g.beginPath();g.moveTo(-37,0);g.bezierCurveTo(-16,-9,-18,top+2,0,top+4);
  g.bezierCurveTo(-12,top+16,-10,-3,13,0);g.fillStyle=deep;g.fill();
  g.beginPath();g.moveTo(-33,-6);g.quadraticCurveTo(-23,top+3,-5,top);
  g.quadraticCurveTo(tip+8,top-6,tip+14,top+16);
  g.lineTo(tip+8,top+12);g.lineTo(tip+9,top+19);g.lineTo(tip+4,top+13);
  g.bezierCurveTo(-1,top+4,-11,top+9,-16,-13);
  g.lineTo(-14,-23+breaks*5);g.quadraticCurveTo(-22,-9,-33,-6);g.fillStyle=sea;g.fill();
  poly(g,white,[-19,top+10,-6,top-2,-2,top-1,1,top-4,tip,top-2,tip+5,top-3,tip+12,top+6,tip+15,top+14,
    tip+8,top+10,tip+9,top+17,tip+1,top+8,tip-3,top+10,tip-3,top+5,-7,top+4,-11,top+9,-11,top+6]);
  stroke(g,-31,1,19,1,4,5,sea,white);
  if(!small){
    stroke(g,-25,-3,-9,top+9,-4,3,blue,ice);
    stroke(g,-15,-2,-6,top+13,-5,2,sea,sun);
    for(var i=0;i<9;i++){
      var u=(phase*.89+i*.38)%1,dx=(i%4)*6-7;
      g.fillStyle=i%3?white:gold;g.fillRect(Math.round(tip+dx+u*15),Math.round(top+7-17*sin(u*pi)+i*.7),2,2);
    }
  }
  g.restore();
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
  if(!end&&(still||!p.L)){
    place(g,x,y,0,1);g.scale(a.s,1);wheel(g,a,t,small,still);g.restore();
  }else if(!p.L){
    if(push){
      var sx=contact?contact.x:push.x,sy=contact?contact.y+8:push.y;
      stroke(g,sx,sy,x,y+8,3,9*(1-q),deep,sea);
      if(!small)stroke(g,sx,sy,x,y+8,-3,4*(1-q),blue,white);
    }
    // 적이 어느 쪽으로 밀리든 파도는 뒤에서 위로 솟고, 발밑의 거품만 앞으로 넘친다.
    if(hit&&a.big){
      place(g,x,y+8,0,small?.72:1);g.scale(dx<0?-1:1,1);
      if(!small){place(g,-12,0,0,.74);g.scale(-1,1);crest(g,0,0,sat(q*1.24),1,true);g.restore();}
      crest(g,-1,0,q,1.12,small);g.restore();
    }
  }else if(!end){
    var group=b?b.group:0,side=group%2?-1:1,step=4*a.pieces;
    var reach=a.big&&a.taps.length===step?ramp((t-a.times[step-1])/(a.span-a.times[step-1])):0;
    var len=Math.min(32,Math.max(13,Math.sqrt(dx*dx+dy*dy)-5));
    place(g,x,y,ang,(small?.68:1)*(1-.41*reach));
    g.scale(1,side);
    var bend=9+9*sin(t*9+group);
    stroke(g,-len,4,-3,2,-bend,7,deep,sea);
    if(!small)stroke(g,-len+3,1,-3,2,-bend-6,3,blue,white);
    if(hit||block)flash(g,-6,0,t*4,(hit?.64:.46)*(1-ramp((v.gclk-b.at)/.16)),hit?gold:ice);
    g.restore();
  }else if(hit||block){
    if(hit&&a.big){
      place(g,x,y+8,0,small?.65:1);g.scale(dx<0?-1:1,1);
      stroke(g,-26,-2,21+q*12,1,4,7*(1-q),blue,ice);
      if(!small)stroke(g,-6,2,24+q*12,-10*q,6,4*(1-q),sea,white);
      g.restore();
    }
    place(g,x,y,ang,small?.65:1);
    if(hit&&!a.big)for(var j=-1;j<=1;j+=2)
      stroke(g,-25,0,9+out(q)*22,j*11,j*23*sin(pi*q),8*(1-q),blue,ice);
    if(block)arc(g,-1,0,15+8*q,1.86,2.52,2.7,ice);
    if(q<.34)flash(g,0,0,-.48,(a.big?2.05:1.5)*(1-q/.34),hit?gold:ice);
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
