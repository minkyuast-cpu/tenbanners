// 접힌 나팔이 숨을 모았다 한 마디씩 내보낸다. 마지막 울림 뒤에는 실제로 걸린 효과만 분리해 남긴다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var sat=D.stellar.brush.sat,out=P.out,ramp=P.ramp,sin=Math.sin,pi=Math.PI;
var ink='#221830',deep='#57326e',plum='#9864c6',iris='#c492ff',foam='#ffefff',red='#de4357',grey='#9b98b8';
function read(c,ev,i){
  var a=c.voice,v=c.V,b=M.readFall(c,ev,i,a.big&&fork,weight);
  if(!M.visibleCaster(v,a)||!b.hits.length)return;
  c.sfx('shout');
  if(!ev[i].last){c.shake(.12);return;}
  c.boom(a.big?'boom':'shout').shake(a.big?.45:.28).stop(a.big?.09:.06);
  if(!c.calm){
    c.flash(foam,a.big?.1:.06).light((a.x-8)/16,(a.y-8)/16,44,iris,.8,.5);
    if(a.big&&!M.compactCast(v))c.fx('crack',{x:(a.x-8)/16,y:(a.y-8)/16+.3,r:42,n:10,c:iris,dur:2.3});
  }
}
D.reedHornCast=function(c,big){
  D.WI_FXH.con(c);c.dim(c.e.dur+.37).castPose(iris).sfx('charge');
  var x=0,y=0,n=c.tiles.length,pin=c.S.eff.find(function(e){return e.s==='mark';});
  for(var i=0;i<n;i++){x+=c.tiles[i][0];y+=c.tiles[i][1];}
  var a=M.bindCast(c,'voice',read,{big:big,source:c.v,x:(n?x/n:c.cx)*16+8,y:(n?y/n:c.cy)*16+8,
    s:c.u.face<0?-1:1,taps:[],times:M.beatTimes(c.S),hitType:c.u.dtype||'phys',power:pin&&pin.p,slow:[],mark:[]});
  if(!c.on&&!c.tiles.some(function(q){return c.vis(q[0],q[1]);}))return;
  M.windup(c,'back',a.times[0],3);
  c.fx('voiceHorn',{a:a,dur:c.e.dur+.8});
};
// 둔화는 발뒤축의 무거운 주름, 표식은 손에 남아 피격에 떠는 소리굽쇠.
function weight(g,a,w,v,front,name,pose,step){
  var k=v.calmN?0:step===1?1:step===2?-1:0,push=!v.calmN&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  for(var i=-1;i<=1;i+=2){
    var up=Math.max(0,k*i);
    place(g,i*3-up+push,-1-2*up,k*.4-push*.5,1);
    poly(g,ink,[-3,-2,2,-2,3,1,-4,1]);poly(g,iris,[-2,-1,2,-1,1,0,-3,0]);
    if(up+push)stroke(g,-1,0,-9*up-6*push,2,2,2,deep,iris);
    g.restore();
  }
}
function fork(g,a,w,v,front,name,pose,step){
  var still=v.calmN,h=M.wrist(w.seam,name,still?'':pose),walk=still?0:step===1?.26:step===2?-.26:0;
  var hit=still?0:w.hit?sin(5*pi*sat(w.hit.t)):pose==='hit'?1:0;
  place(g,h.x,h.y,h.angle+walk+.31*hit,h.z);
  poly(g,ink,[-2,1,-1,-3,8,-4,8,2,0,3]);
  for(var i=-1;i<=1;i+=2)stroke(g,0,0,9,i*(2+hit),i*2,2.6,iris,foam);
  oval(g,0,0,1.5,1.5,red);g.restore();
}
function horn(g,a,q,k,low){
  var d=11+q*7-k*8;
  poly(g,ink,[-12,2,0,3,-7,21,-17,17]);poly(g,grey,[-11,5,-3,6,-8,18,-14,16]);
  poly(g,ink,[-26,-10,-10,-10,-10,10,-26,10,-29,6,-29,-6]);
  poly(g,red,[-26,-8,-13,-8,-13,8,-26,8,-27,3,-27,-5]);g.fillStyle=foam;g.fillRect(-25,-7,10,2);
  for(var i=0;i<4;i++){
    var x=-12+(d+12)*i/4;
    poly(g,ink,[x-2,-9,x+2,-12,x+9,-8,x+9,9,x+2,12,x-2,9]);
    poly(g,grey,[x,-8,x+2,-10,x+6,-8,x+6,8,x+2,10,x,8]);
    poly(g,foam,[x,-8,x+2,-10,x+4,-8,x+3,2,x,1]);
  }
  place(g,d,0,0,1);
  if(a.big)for(i=-1;i<=1;i+=2){
    g.save();g.scale(1,i);g.rotate(-.22-.62*q-.22*k);
    poly(g,ink,[-3,-5,18,-15,33,-18,32,-6,2,2]);
    poly(g,red,[0,-4,18,-13,30,-15,29,-8,2,0]);
    poly(g,foam,[1,-4,25,-13,27,-10]);g.restore();
  }
  poly(g,ink,[-4,-10,21,-26,26,-25,26,25,21,26,-4,10]);
  poly(g,grey,[-2,-9,21,-23,21,23,-2,9]);poly(g,foam,[-2,-9,21,-23,21,9,-2,4]);
  oval(g,23,0,10,26,ink);oval(g,23,0,8,24,plum);oval(g,24,0,6,21,deep);
  oval(g,21,0,4,10,ink);oval(g,23,0,2,8,k>.2?foam:iris);
  if(!low)stroke(g,21,-24,17,-4,-4,2,iris,foam);
  g.restore();
}
// 공기의 벽이 나팔에서 퍼진다. 울림은 적에게 닿은 박자로 자른다.
function echo(g,x,y,q,r){
  place(g,x,y,-.11,1);
  g.globalAlpha*=1-ramp(q);
  for(var i=-1;i<=1;i+=2){
    g.save();g.scale(1,i);
    poly(g,deep,[-3,0,-8,-r*.32,-4,-r*.31,-14,-r*.71,-10,-r*.65,-23,-r,2,-r*.48,-2,-r*.52,6,0]);
    poly(g,foam,[0,0,-5,-r*.29,-1,-r*.26,-10,-r*.62,-5,-r*.53,-19,-r*.93,0,-r*.5,-4,-r*.55,3,0]);
    g.restore();
  }
  g.restore();
}
function clasp(g,x,y,dt,last,big,low){
  var q=sat(dt/(last?.5:.25)),r=last?10+out(q)*(big?31:24):9+8*(1-out(q));
  place(g,x,y,0,low?.73:1);
  g.globalAlpha*=1-ramp((q-.36)/.64);
  for(var i=-1;i<=1;i+=2){
    g.save();g.scale(i,i);
    stroke(g,-r,-3,r,4,-r,6,deep,iris);
    poly(g,foam,[-r,-4,-r+6,-8,-r+5,-4,-r+10,-3,-r,-2]);
    if(last){
      stroke(g,-1,0,big?r*.85:9,-r-5,big?6:0,7,plum,foam);
      if(big)poly(g,deep,[0,0,r,-r*.3,r*.68,0,r*1.3,r*.27,r*.4,r*.2]);
      if(big){
        poly(g,iris,[3,0,r*.78,-r*.2,r*.53,0,r,r*.2]);
        poly(g,foam,[-3,-2,r*.6,-r*.1,r*.23,0,r*.38,r*.09,2,4]);
      }
    }
    g.restore();
  }
  g.restore();
}
X.kind('voiceHorn',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var t=v.gclk-a.at,n=a.taps.length,b=a.taps[n-1],dt=b?v.gclk-b.at:0,low=M.compactCast(v),calm=v.calmN;
  var q=calm?1:ramp(t/a.times[0]),k=calm||!b?0:out(dt/.049)*(1-ramp((dt-.06)/.14));
  var s=a.x===w.x*16+8?a.s:a.x<w.x*16+8?-1:1;
  var x=w.x*16+8-(22+7*k)*s,y=w.y*16-21-6*q,scale=(a.big?1.1:.95)*(low||calm?.72:1);
  place(g,x,y,0,scale);g.scale(s,1);
  g.globalAlpha*=(calm?1:.45+.55*sat(t/.12))*(a.end?1-ramp(dt/.43):1);
  g.rotate(.41-.13*q-.14*k);horn(g,a,q,k,low);g.restore();
  if(!b||!b.hits.length||dt>.54)return;
  if(!calm){
    place(g,x,y,0,1);g.scale(s,1);
    var flight=out(dt/.53);
    for(var j=0;j<(low?1:a.end?4:2);j++)
      echo(g,39*scale+flight*(a.end?104:65)+j*6,14+flight*17,dt/.54,(18+flight*23)*(1+j*.18));
    g.restore();
  }
  for(var i=0;i<b.hits.length;i++){
    var z=v.vu[b.hits[i]];if(!z||z.gone||z.u.veil)continue;
    if(a.big&&!low&&!calm&&n===a.times.length-1){
      var r=9+13*ramp(dt/.25);
      place(g,z.x*16+8,z.y*16+5,i*.8,1);
      g.globalAlpha*=.26;oval(g,0,0,r,r,plum);g.globalAlpha*=3;
      stroke(g,-r,0,r,0,-2*r,3,deep,foam);
      stroke(g,r,0,-r,0,-2*r,3,deep,iris);
      poly(g,foam,[-3,-r,3,-4,0,-5,3,5,-5,-6,-1,-5]);g.restore();
    }
    clasp(g,z.x*16+8,z.y*16+5,dt,!!a.end,a.big,low||calm);
  }
}});
M.solo.inumaki={floor:0,delay:.04,span:.78,
scene:function(g,p){
  var a=p.voice;if(!a||a.end||a.cut||a.source.gone||a.source.u.dead||a.source.u.veil)return;
  stroke(g,p.x,p.y+5,p.x-14*a.s,p.y-17,6*a.s,3,ink,iris);
},
draw:function(g,p,t,v){
  var a=p.voice,b=a&&a.end;
  if(!b||M.compactCast(v)||v.calmN||!M.visibleCaster(v,a))return;
  for(var i=0;i<b.hits.length;i++){
    var z=v.vu[b.hits[i]];if(!z||z.gone||z.u.veil)continue;
    var s=i%2?-1:1,q=out(t),h=sin(pi*t);
    place(g,z.x*16+8+s*(12+q*(24+i*4)),z.y*16+6-45*h+18*t,t*s*5,h);
    poly(g,ink,[-8,-6,9,-3,1,5,-8,3]);poly(g,iris,[-7,-5,6,-3,1,3,-5,2]);poly(g,foam,[-7,-5,6,-3,-3,-2]);g.restore();
  }
}};
})(DS);
