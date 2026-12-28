// 마디마다 도는 갑옷 꼬리. 각성하면 세 발자국에 맞춰 꼬리 끝의 날 셋이 차례로 열린다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,poly=P.poly,place=P.place,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#11182a',deep='#09484b',jade='#008363',leaf='#44d669',lime='#bcff57',ice='#80ffe6';
var bronze='#97381c',sun='#fff59a',gold='#ffc427',fire='#ff6916',ivory='#fffde5',red='#ff3940',blue='#39b9ff';
function read(c,ev,i){
  var v=c.V,a=c.tailplate,e=ev[i],ids=e.ids||[],j=e.i;
  var b={at:v.gclk,x:e.from[0]*16+8,y:e.from[1]*16+8,i:j,hits:[],blocks:[]};
  // 발가락이 먼저 닿은 자리를 잡아 둔다. 가장자리에서는 몸 쪽으로 조금 당겨 작은 발자국을 남긴다.
  if(a.big&&j<3&&e.t==='ultPulse'){
    var side=(j===2?0:j?1:-1)*a.s,z=size(v),W=v.W/v.k,H=v.H/v.k,cam=v.cam;
    var room=side<0?b.x-cam.x:side?W-b.x+cam.x:H-b.y+cam.y;
    var squeeze=Math.max(.56,Math.min(1,room/((side?71:51)*z)));
    b.z=z*squeeze;b.px=b.x+side*47*z*squeeze*squeeze;b.py=b.y+(side?13:28)*z*squeeze*squeeze;
  }
  a.taps.push(b);
  if(e.t==='beat'){
    a.beats.push(b);
    if(e.last)a.end=b;
  }
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(e.last&&h.t==='buff')M.wearEvent(c,ev,i,'atk',wear);
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.veil||w.u.side===c.u.side||ids.indexOf(h.id)<0)continue;
    var x=w.x*16+8,y=w.y*16+8;
    if(h.t==='hit'&&h.v>0&&h.by===a.id&&h.type==='phys'&&(!h.series||h.series===c.qid))
      b.hits.push({id:h.id,x:x,y:y});
    if(h.t==='shd'&&h.v>0)b.blocks.push({id:h.id,x:x,y:y});
    if(e.last&&h.t==='knock'&&!h.pull&&(h.x!==w.tx||h.y!==w.ty))
      a.push.push({id:h.id,x:w.tx*16+8,y:w.ty*16+13,dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16});
  }
  if(!M.visibleCaster(v,a)||e.t!=='beat')return;
  if(a.big&&j<2)M.windup(c,'hop',a.times[j+1]-a.times[j],8+j*2);
  else M.windup(c,'spin',.24,2.2);
  if(!b.hits.length){if(b.blocks.length)c.sfx('shield');return;}
  if(e.last){
    c.boom(a.big?'slam':'punch').shake(a.big?.45:.28).stop(a.big?.09:.06);
    if(!c.calm)c.light(e.from[0],e.from[1],44,sun,.68,.32);
  }else if(a.big)c.boom('slam').shake(.18+j*.035);
  else c.boom('whirl').shake(.18).stop(.035);
  if((a.big&&j===2)||e.last)c.sfx('whirl');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('crong',big),{guest:'crong',tier:big?5:4,own:1,
    motion:big?'발을 세 번 구르고 갑옷 꼬리 한 바퀴':'갑옷 꼬리로 두 번 휩쓸기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.36).castPose(lime).sfx('ready');
      M.windup(c,big?'hop':'back',c.S.beats[0],big?8:4);
      var a=M.bindCast(c,'tailplate',read,{big:big,times:c.S.beats,s:c.u.face<0?-1:1,source:c.v,
        taps:[],beats:[],push:[]});
      if(c.on||c.tiles.some(function(t){return c.vis(t[0],t[1]);})){
        c.fx('tailPrint',{a:a,dur:c.e.dur+.92});c.fx('tailPlate',{a:a,dur:c.e.dur+.83});
      }
    },cancel:M.cancelCast
  });
});
function spark(g,x,y,r){
  poly(g,ivory,[x-r,y,x-.18*r,y-.18*r,x,y-r*1.4,x+.18*r,y-.18*r,x+r,y,x+.18*r,y+.18*r,x,y+r*1.4,x-.18*r,y+.18*r]);
}
// 녹색 판을 비늘처럼 겹쳐 마디가 꺾여도 틈이 나지 않게 한다.
function scale(g,hot,small){
  poly(g,ink,[-3,-4,0,-9,8,-8,14,-3,12,4,8,9,0,8,-3,5]);
  poly(g,deep,[-1,-4,1,-7,8,-6,12,-2,10,4,7,7,1,6,-1,4]);
  poly(g,jade,[-1,-4,1,-7,8,-6,12,-2,8,3,0,2]);
  poly(g,hot?lime:leaf,[0,-3,1,-7,7,-6,11,-2,6,-1]);
  poly(g,hot?ivory:ice,[1,-5,1,-7,7,-6,4,-5]);
  poly(g,hot?gold:leaf,[1,4,8,3,7,6,1,6]);
  if(!small){
    poly(g,ink,[1,-2,4,0,2,4,0,2]);poly(g,gold,[1,-1,3,0,2,2,1,2]);
    poly(g,ink,[0,-7,5,-15,10,-7,9,-5]);poly(g,fire,[2,-8,5,-13,8,-7]);
    poly(g,sun,[2,-8,5,-13,5,-8]);
  }
}
function tooth(g,small){
  poly(g,ink,[-3,-5,8,-6,18,0,8,6,-3,5]);
  poly(g,bronze,[-1,-3,8,-4,15,0,8,4,-1,3]);
  poly(g,gold,[-1,-3,8,-4,15,0,6,1,-1,0]);
  if(!small)poly(g,ivory,[2,-3,8,-4,15,0,7,-2]);
}
function maul(g,n,hot,small){
  for(var i=0;i<n;i++){
    var d=i===2?0:i?1:-1;
    place(g,d?4:8,d*6,d*1.07,d?1:.86);tooth(g,small);g.restore();
  }
  poly(g,ink,[-10,-4,-4,-11,7,-11,14,-4,14,4,7,11,-4,11,-10,4]);
  poly(g,bronze,[-8,-3,-3,-9,6,-9,12,-3,12,4,6,9,-3,9,-8,4]);
  poly(g,gold,[-8,-3,-3,-9,6,-9,12,-3,11,2,6,6,-2,6,-8,2]);
  poly(g,sun,[-8,-3,-3,-9,6,-9,10,-5,1,-6]);
  poly(g,ink,[-5,0,2,-8,10,0,2,8]);
  poly(g,hot?fire:jade,[-3,0,2,-6,8,0,2,6]);
  poly(g,hot?sun:lime,[-3,0,2,-6,8,0,2,2]);
  poly(g,ivory,[-3,0,2,-6,2,0]);
  if(!small){
    poly(g,fire,[-8,4,-4,6,3,9,-3,9]);
    if(hot)spark(g,5,-5,5);
  }
}
// 뿌리부터 한 마디 길이씩 잇는다. 끝 쪽은 회전이 늦고 방향을 바꿔도 잠시 먼저 가던 쪽으로 간다.
function club(g,angle,bend,n,hot,small,flat){
  var x=0,y=0;
  for(var i=0;i<5;i++){
    var a=angle+bend*(i*.25-.5),dx=10*cos(a),dy=10*sin(a)*flat;
    var r=Math.atan2(dy,dx);
    place(g,x,y,r,1);
    g.scale(Math.hypot(dx,dy)/10,(1-.087*i)*(cos(a)<0?-1:1));
    scale(g,hot||i<n,small);g.restore();
    x+=dx;y+=dy;
  }
  place(g,x,y,r,1);maul(g,n,hot,small);g.restore();
}
// 장착한 꼬리는 평소 뒤로 늘이고, 발을 내딛거나 맞을 때 접고, 평타 때만 공격하는 쪽으로 빼낸다.
function wear(g,a,w,v,front,name,pose,step){
  var still=v.calmN,l=!still&&w.lunge,t=l?sat(l.t):0,k=sin(t*pi);
  var stride=!still&&w.t<1?sin(pi*w.t)*(step===2?-1:1):0,h=!still&&w.hit?sin(pi*sat(w.hit.t)):0;
  var angle=pi+.61+.23*stride+.46*h,bend=1.14+.4*stride+.6*h;
  if(l){
    var aim=Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1)),q=ramp(t/.45)*(1-ramp((t-.59)/.41));
    angle+=(aim-angle)*q;
    bend=(1-q)*bend+1.38*sin(2*pi*t);
  }
  var ahead=k>.24&&sin(angle)>-.22;
  if(ahead===front){
    place(g,-1.4,-2.5,0,(a.big?.34:.30)+.07*k);
    if(ahead&&!M.compactCast(v)){
      g.save();g.rotate(angle);stroke(g,-15,36,55,-4,22,9*k,leaf,sun);g.restore();
    }
    club(g,angle,bend,a.big?3:0,k>.53,true,1);
    g.restore();
  }
  if(front){
    place(g,-1.6,-2.8+.24*stride,0,a.big?.23:.18);
    maul(g,0,k>.55||a.big,true);g.restore();
  }
}
// 첫 타에 발톱 셋이 박히고 둘째 타에 발꿈치가 땅을 가른다. 한 번 찍힌 자리는 시전자가 옮겨도 그대로 둔다.
function print(g,v,a,j){
  var b=a.taps[j*2];if(!b)return;
  var h=a.taps[j*2+1],still=v.calmN,k=still?1:out((v.gclk-b.at)/.13);
  var side=j===2?0:j?1:-1,q=h?(still?1:out((v.gclk-h.at)/.25)):0;
  place(g,b.px,b.py,side*a.s*.37,b.z*(.64+.28*k+.08*q));
  g.scale(1,.71);
  if(h){
    if(!M.compactCast(v))for(var i=0;i<5;i++){
      place(g,0,2,i*1.26+.2,1);
      poly(g,ink,[7,1,14+7*q,-4,14+7*q,-1,13+18*q,-3,12+6*q,3,12+6*q,0,7,4]);
      poly(g,fire,[8,1,14+6*q,-2,13+6*q,0,13+16*q,-3,13+6*q,1]);
      g.restore();
    }
    poly(g,ink,[-14,2,-9,-7,0,-5,9,-7,14,2,11,11,4,15,-5,15,-12,10]);
    poly(g,bronze,[-12,2,-8,-5,0,-3,8,-5,12,2,9,10,3,13,-4,13,-10,9]);
    poly(g,gold,[-12,2,-9,-4,-7,4,-1,7,9,4,11,-1,10,8,3,12,-4,12,-10,8]);
    poly(g,sun,[-6,8,1,10,10,6,3,12,-4,12]);
  }
  for(var d=-1;d<=1;d++){
    place(g,10*d,-11+4*Math.abs(d),d*.48,1);
    poly(g,ink,[-6,-2,0,-16,6,-2,5,5,0,9,-5,5]);
    poly(g,bronze,[-4,-2,0,-11,4,-2,3,4,0,6,-3,4]);
    poly(g,h?gold:lime,[0,-11,4,-2,3,4,0,6,-3,4,1,0]);
    poly(g,ivory,[0,-11,4,-2,2,0]);
    g.restore();
  }
  g.restore();
}
function size(v){
  return Math.min(1,v.W/v.k/157,v.H/v.k/115)*(M.compactCast(v)?.76:1);
}
X.kind('tailPrint',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var d=a.end?v.gclk-a.end.at:0;if(d>=.77)return;
  g.save();g.globalAlpha*=1-ramp((d-.21)/.56);
  if(a.big)for(var i=0;i<3;i++)print(g,v,a,i);
  for(var j=0;j<a.push.length;j++){
    var h=a.push[j],w=v.vu[h.id];
    if(!w||w.gone||w.u.veil)continue;
    var k=v.calmN?1:out(d/.34),x=h.x+h.dx*k,y=h.y+h.dy*k;
    stroke(g,h.x,h.y,x,y,0,7,deep,jade);
    stroke(g,h.x,h.y+2,x,y+2,0,3,lime,sun);
    if(!M.compactCast(v))spark(g,x,y,(1-sat(d/.48))*4);
  }
  g.restore();
}});
// 각운동을 납작하게 비춰 앞쪽으로 나올 때만 두꺼워지는 궤적. 끝이 먼저 돌고 자루 쪽이 늦게 지워진다.
function wake(g,angle,span,small,big){
  if(Math.abs(span)<.07)return;
  g.save();g.scale(1,.61);g.rotate(angle);
  var n=small?1:3;
  for(var i=0;i<n;i++){
    var r=i===0?53:i===1?63:41;
    var len=span*(i===0?1:i===1?.7:.49),w=i===0?10:2;
    g.save();g.globalAlpha*=i===0?.48:.9;
    g.beginPath();
    for(var j=0;j<=20;j++){
      var t=j/20,u=-len*t,s=r+w*(1-t);
      g.lineTo(s*cos(u),s*sin(u));
    }
    for(var k=20;k>=0;k--){
      t=k/20;u=-len*t;s=r-w*(1-t);
      g.lineTo(s*cos(u),s*sin(u));
    }
    g.closePath();g.fillStyle=i===0?(big?gold:leaf):i===1?ivory:lime;g.fill();g.restore();
  }
  g.restore();
}
function swing(g,a,v,w,d){
  if(d>.55)return;
  var still=v.calmN,small=M.compactCast(v),t=v.gclk-a.at,T=a.times;
  var n=a.big?Math.min(3,a.beats.length):0,angle,bend,span,lift=0;
  if(still){angle=3.57;bend=1;span=0;}
  else if(a.big){
    var stamp=ramp(t/T[2]),round=ramp((t-T[2])/(T[3]-T[2]+.055));
    var flex=sin(pi*round),bounce=sin(3*pi*stamp);
    angle=3.72+.48*stamp+.18*bounce-2*pi*round;
    bend=1+.6*bounce+1.26*flex-.69*ramp(d/.37);
    span=-4.75*flex;
    lift=5*stamp*(1-round);
  }else{
    var draw=ramp((t-.09)/(T[0]-.09)),back=ramp((t-T[0])/(T[1]-T[0]+.061));
    var turn=sin(pi*draw)-sin(pi*back);
    angle=3.61-4*draw+4*back;
    bend=.84+1.43*turn;
    span=-3.41*turn;
  }
  var shrink=still?0:ramp((d-.11)/.44),grow=still?1:.58+.42*out(t/.14);
  var z=size(v)*(a.big?1:.93)*grow*(1-.78*shrink);
  var pose=!still&&w.skp;
  place(g,w.x*16+8+(pose?pose.ox:0),w.y*16+11+(pose?pose.oy:0)-lift,0,z);
  g.scale(a.s,1);g.globalAlpha*=1-ramp((d-.27)/.28);
  wake(g,angle,span,small,a.big);
  club(g,angle,bend,n,!!a.end||Math.abs(span)>2.5,small,.61);
  g.restore();
}
// 막힌 타격은 파란 조각만 튄다. 밀린 곳에 남는 자국은 실제 이동한 거리로 따로 그린다.
function impact(g,v,h,b,t,blocked){
  var w=v.vu[h.id];if(!w||w.gone||w.u.veil||!v.onScreen(w.x,w.y))return;
  var k=out(t),dir=Math.atan2(h.y-b.y,h.x-b.x);
  place(g,h.x,h.y,dir,1-t*t);
  stroke(g,-6,0,10+7*k,-4,4,7,blocked?blue:fire,blocked?ice:sun);
  if(!M.compactCast(v))stroke(g,0,0,7+5*k,10*k,1,4,blocked?blue:leaf,blocked?ice:lime);
  spark(g,0,0,6);g.restore();
}
// 흩어진 블록의 윗면과 옆면을 나누고 바닥에 한 번 튕긴다.
function blocks(g,b,t,s){
  var col=[red,blue,gold];
  for(var i=0;i<9;i++){
    var r=i*2.4,x=(47+i%4*7)*cos(r)*out(t),y=28*sin(r)*out(t);
    var h=t<.73?(27+i%3*7)*4*t*(.73-t)/(.73*.73):8*sin(pi*(t-.73)/.27);
    place(g,b.x+s*x,b.y+y-h,r+s*t*7,(.69+i%3*.15)*(1-ramp((t-.69)/.31)));
    poly(g,ink,[-5,-4,-1,-7,6,-4,6,4,2,7,-5,4]);
    poly(g,col[i%3],[-4,-3,-1,-5,5,-3,5,3,2,5,-4,3]);
    poly(g,'#03102d77',[2,0,5,-3,5,3,2,5]);
    poly(g,'#ffffff99',[-4,-3,-1,-5,5,-3,2,0]);
    poly(g,ivory,[-3,-4,-3,-6,0,-6,1,-4]);
    g.restore();
  }
}
X.kind('tailPlate',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var b=a.taps[a.taps.length-1],d=a.end?v.gclk-a.end.at:0;
  swing(g,a,v,w,d);
  if(!b)return;
  var t=v.gclk-b.at,small=M.compactCast(v);
  if(a.end&&a.big&&b.hits.length&&!small&&d<.75)blocks(g,b,d/.75,a.s);
  if(t>=(a.end?.39:.14))return;
  var u=v.calmN?.47:t/(a.end?.39:.14);
  for(var j=0;j<b.hits.length;j++)impact(g,v,b.hits[j],b,u,false);
  for(var k=0;k<b.blocks.length;k++)impact(g,v,b.blocks[k],b,u,true);
}});
// 세 발자국의 금빛 날이 공격을 올려 받은 사람의 허리로 돌아간다.
M.solo.crong={floor:0,delay:.15,span:.89,
  scene:function(g,p){
    var a=p.tailplate,w=a&&a.source;
    if(!w||a.cut||a.end||w.gone||w.u.dead||w.u.veil)return;
    var b=a.taps[a.taps.length-1];if(!b||!b.hits.length)return;
    var q=sat((p.t-(p.times[b.i]||0)+.13)/.26);
    for(var s=-1;s<=1;s+=2){
      var x=b.x+s*(39+16*q);
      stroke(g,x,b.y+3,x+s*8,b.y-16,5*s,5*(1-q),leaf,ivory);
    }
  },
  draw:function(g,p,t,v){
    var a=p.tailplate,w=a&&a.end&&M.visibleCaster(v,a),r=w&&M.worn(v,w);
    if(!r||r.a!==a||!v.onScreen(w.x,w.y))return;
    for(var j=0;j<3;j++){
      var b=a.taps[j*2],q=ramp((t-.12*j)/.65);
      var x=b.px,y=b.py;
      var dx=w.x*16+8-9*(w.u.face<0?-1:1)-x,dy=w.y*16+9-y;
      place(g,x+dx*q,y+dy*q-34*sin(pi*q),Math.atan2(dy,dx)+pi*2*q,.78-.54*q);
      if(q<1)tooth(g,false);
      else spark(g,0,0,12*(1-t));
      g.restore();
    }
  }
};
})(DS);
