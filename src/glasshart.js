// 지팡이에 박힌 붉은 수정과 은빛 사슴 등불. 명중은 한 타씩, 등불이 부딪치는 큰 동작은 원래 박자대로 센다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,B=D.stellar.brush,place=P.place,poly=P.poly,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=B.sat,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#18112c',wine='#751539',ruby='#d10d3c',red='#ff4430',rose='#ff9773',brass='#b05a22',gold='#ffcd57',lemon='#fff697',
    night='#122158',indigo='#33479a',blue='#4da5fb',frost='#a3f7ff',mint='#5ce2cc',pearl='#e5fdff',white='#fffff3';
function read(c,ev,i){
  var a=c.hart,v=c.V,e=ev[i],b=M.readVolley(c,ev,i,null,null,'magic',M.drainOne);
  if(!b)return;
  var id=e.ids&&e.ids[0],w=v.vu[id],h=b.hits[0];
  if(w&&!w.gone&&w.u.side!==c.u.side){
    // 각성의 적이 도중에 쓰러지면 다음 적은 전투가 고른다. 그림에서 가까운 적을 따로 찾지 않는다.
    a.target=b.id=id;
    if(!w.u.veil){
      b.x=w.x*16+8;b.y=w.y*16+6;
    }
  }
  if(!M.visibleCaster(v,a))return;
  if(!h){if(b.main&&b.blocks.length)c.sfx('guard');return;}
  var x=h.x/16-.5,y=h.y/16-.375,small=M.compactCast(v),col=a.big?frost:rose;
  if(!a.end){
    if(b.main){
      c.sfx(a.big?'kick':'zap').shake(a.big?.15:.1);
      if(v.skLast[a.id]===c){M.windup(c,'back',a.big?.15:.22,3.5);a.pose=c.windup;}
      if(!v.calmN)c.light(x,y,29,col,.54,.17);
    }else if(!a.big)c.sfx('runeTick');
    return;
  }
  c.boom(a.big?'holy':'charge').shake(a.big?.45:.29).stop(a.big?.082:.057);
  if(v.calmN)return;
  c.light(x,y,a.big?52:43,col,.8,.47);
  c.fx('shock',{x:x,y:y,r0:5,r:a.big?44:31,c:col,c2:a.big?blue:ruby,w:3,dur:.51});
  if(small)return;
  c.flash(a.big?pearl:lemon,a.big?.083:.057);
  if(a.big){
    c.wash(indigo,.088,.71);
    c.fx('shock',{x:x,y:y,r0:15,r:62,c:blue,c2:night,w:3,dur:.69});
    c.burst(x,y,[pearl,frost,blue],19,{spd:51,up:55,grav:27,life:.85,size:2});
  }else c.spray(x,y,[red,lemon,rose],15,Math.atan2(h.y-a.y,h.x-a.x),.72,{spd:132,up:20,grav:92,life:.44});
}
D.glassHartCast=function(c){
  var big=!!c.S.wa;
  D.WI_FXH.con(c);c.dim(c.e.dur+.65).castPose(big?frost:red).sfx(big?'chant':'swoosh');
  var a=M.bindVolley(c,'hart',big,read);
  a.target=M.castTarget(c);a.tx=c.cx*16+8;a.ty=c.cy*16+6;
  a.beats=c.S.beats;a.force=c.u._wiS===c.e.sk?c.u._wiK:1;
  if(!c.on&&!a.tiles.some(function(z){return c.vis(z[0],z[1]);}))return;
  M.windup(c,big?'rise':'back',a.beats[0],big?5:4);a.pose=c.windup;
  if(!c.calm)c.fx('glasshart',{L:0,a:a,dur:c.e.dur+1.03});
  c.fx('glasshart',{L:1,a:a,dur:c.e.dur+.93});
};
function rect(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function glint(g,x,y,r,z,col){
  place(g,x,y,r,z);
  poly(g,col,[-12,0,-3,-2,0,-15,2,-2,12,0,2,2,0,15,-3,2]);
  poly(g,white,[-8,0,-1,-1,0,-11,1,-1,8,0,1,1,0,10,-1,1]);g.restore();
}
// 긴 유리 조각 안쪽의 흰 면은 방향이 바뀌어도 같은 쪽에 남겨 둔다.
function shard(g,ice){
  poly(g,ink,[-6,-2,-1,-5,6,-4,11,0,3,5,-4,3]);
  poly(g,ice?indigo:wine,[-5,-2,0,-4,6,-3,9,0,3,4,-4,2]);
  poly(g,ice?blue:red,[-5,-2,0,-4,6,-3,9,0,-2,1]);
  poly(g,ice?frost:gold,[-5,-2,1,-4,6,-3,9,0,3,-1]);
  poly(g,white,[-3,-2,2,-4,5,-3,0,-1]);
}
// 붉은 수정 네 쪽이 지팡이 끝에서 돌고 둘씩 맞물려 빛을 짜낸다.
function tip(g,a,t,k,open,small){
  var n=small?2:4;
  for(var i=0;i<n;i++){
    var b=i*2*pi/n+7*t,d=(6+6*open+4*k)*sin(b);
    place(g,-4+2*cos(b),d,-.47*sin(b),.69+.13*cos(b));
    poly(g,ink,[-14,-2,-4,-4,8,-3,11,0,6,3,-5,4]);
    poly(g,brass,[-12,-1,-4,-3,7,-2,9,0,4,2,-5,3]);
    poly(g,gold,[-12,-1,-4,-3,7,-2,9,0,-3,0]);g.restore();
  }
  rect(g,ink,-12,-2,11,5);rect(g,wine,-11,-1,9,3);rect(g,rose,-10,-1,7,1);
  for(i=0;i<3;i++)rect(g,gold,-11+i*3,-2,2,5);
  place(g,-1,0,0,.74+.4*open+.17*k);shard(g,false);g.restore();
  if(!small)B.glow(g,4,0,18+6*k,ruby,.53);
  glint(g,5,0,pi*.25,.38+.39*k,a.force>1?white:gold);
}
function braid(g,d,t,k,small,last){
  if(d<=.1)return;
  var w=(last?7:3)+k*2;
  poly(g,wine,[0,-w,d*.43,-w*.43,d,-w*.87,d,w*.87,d*.43,w*.43,0,w]);
  poly(g,red,[0,-w*.75,d,-w*.64,d,w*.69,0,w*.75]);
  rect(g,white,0,-w*.26,d,w*.52);
  for(var s=-1;s<=1;s+=2){
    var y=s*(6+7*k)*sin(17*t);
    stroke(g,0,0,d,0,y*2,3.5+k,ruby,rose);
    if(!small){
      var u=(t*4.4+(s+1)*.25)%1;
      place(g,d*u,sin(pi*u)*y,.15*s,.52);shard(g,false);g.restore();
    }
  }
}
function channel(g,a,t,k,age,x,y,tx,ty,small){
  var d=Math.hypot(tx-x,ty-y),u=out(t/a.times[0]),tail=a.end?ramp(age/.24):0;
  if(tail>=1)return;
  place(g,x,y,Math.atan2(ty-y,tx-x),1);
  var z=Math.min(1,d/36),tipX=(11+6*u-2*k)*z,beamX=tipX+4*z;
  var length=(d-beamX)*ramp((t/a.times[0]-.36)/.64);
  g.globalAlpha*=1-tail;
  place(g,beamX+tail*length,0,0,1);braid(g,length*(1-tail),t,k,small,a.end);g.restore();
  place(g,tipX,0,0,z*(.63+.37*u)*(1-tail));
  tip(g,a,t,k,u,small);g.restore();g.restore();
}
// 등불 지붕의 은빛 가지. 마디가 바깥으로 젖혀질 때 끝의 푸른 장식부터 빛난다.
function tine(g){
  poly(g,night,[-2,2,-4,-10,-12,-18,-11,-26,-8,-20,-6,-19,-7,-29,-3,-18,0,-14,4,-22,9,-26,6,-20,2,-12,4,-5,9,-12,14,-14,11,-9,6,-3,3,1]);
  poly(g,blue,[-1,2,-3,-10,-11,-18,-11,-23,-9,-19,-5,-17,-6,-25,-4,-18,1,-12,5,-21,8,-24,3,-13,3,-5,9,-11,12,-12,5,-3,2,1]);
  poly(g,pearl,[-1,1,-2,-11,-9,-18,-4,-16,-6,-25,-2,-16,1,-11,5,-21,8,-24,2,-11,2,-4,10,-11,5,-4,1,-1]);
  rect(g,white,-1,-10,2,8);
}
// 네 유리 추와 금속 고리로 사슴 모양을 낸 등불이다. 가속과 제동에 맞춰 앞뒤 추가 따로 흔들린다.
function lamp(g,t,k,load,small){
  var sway=.43*sin(27*t)-.42*k;
  for(var i=0;i<4;i++){
    var front=i>1;
    place(g,(front?8:-9)+(i%2?3:-2),5,sway+(i%2?-.29:.37),i%2?.9:.75);
    rect(g,night,-2,0,4,11);rect(g,pearl,-1,0,2,10);
    place(g,0,10,pi*.5,.53);shard(g,true);g.restore();g.restore();
  }
  place(g,10,-13,-1.02+.29*load,.88);tine(g);g.restore();
  poly(g,night,[-21,-5,-14,-3,-9,-8,2,-9,9,-22,19,-20,30,-14,24,-8,17,-10,13,4,7,9,-10,9,-16,1]);
  poly(g,blue,[-18,-3,-13,-2,-9,-6,4,-7,10,-19,18,-18,27,-14,24,-10,15,-12,12,3,7,7,-9,7,-14,0]);
  poly(g,pearl,[-18,-3,-11,-2,-8,-6,4,-7,10,-19,18,-18,27,-14,18,-15,13,-14,9,1,-7,0]);
  poly(g,white,[-10,-4,5,-7,11,-19,16,-19,10,-15,6,-5]);
  poly(g,indigo,[5,-7,10,-12,14,-11,8,2]);
  poly(g,mint,[8,0,11,-12,14,-11]);
  place(g,14,-17,.14-.26*k,.62+.38*load);tine(g);g.restore();
  place(g,0,0,0,1+.1*k);
  poly(g,night,[-12,-3,-6,-10,5,-10,11,-3,8,6,2,9,-7,6]);
  poly(g,blue,[-10,-3,-5,-8,4,-8,9,-3,6,5,1,7,-6,5]);
  poly(g,frost,[-9,-3,0,-7,7,-2,1,6,-4,1]);
  poly(g,white,[-5,-3,0,-8,4,-3,0,5]);
  rect(g,gold,-6,-10,11,2);rect(g,lemon,-4,6,9,2);
  if(!small)B.glow(g,0,0,19,frost,.63);g.restore();
}
// 큰 박자 사이마다 반 바퀴 물러섰다가 다시 다가간다. 같은 박자 안의 두세 번은 유리 추만 튕긴다.
function flight(g,a,t,k,age,b,x,y,tx,ty,small){
  var end=a.end,group=b?b.group+(b.main&&!end?1:0):0,start=group?a.beats[group-1]:0;
  var u=sat((t-start)/(a.beats[group]-start)),lift=sin(pi*u),load=out(t/.47),go=out(t/a.beats[0]);
  var s=tx===x?a.s:tx>x?1:-1,turn=end?out(age/.34):0,fade=end?1-ramp((age-.075)/.35):1;
  if(!fade)return;
  var dx=tx-x,dy=ty-y,d=Math.hypot(dx,dy)||1;
  var cx=x+dx*go-s*(11+6*load)-dx/d*lift*12;
  var cy=y+dy*go-14-8*lift-16*turn-3*k-5*(1-load);
  g.save();g.globalAlpha*=fade;
  for(var j=-1;j<=1;j+=2){
    var bend=j*(14+6*sin(13*t));
    stroke(g,x,y,cx,cy,bend,6+2*k,indigo,frost);
    stroke(g,x,y,cx,cy,bend*.87,1.8,blue,white);
  }
  var reach=b?1:ramp(t/a.times[0]);
  stroke(g,cx,cy,cx+(tx-cx)*reach,cy+(ty-cy)*reach,5,2+5*k,blue,white);
  place(g,cx,cy,0,1);g.scale(s,1);
  var r=.38+.49*go+.13*k;
  g.rotate(.45-.27*lift+.12*k-turn*.94);g.scale(r*fade,r*fade);
  for(j=-1;j<=1;j+=2){
    stroke(g,-50,j*4+6*sin(16*t+j),-9,j*4,j*13,6,blue,frost);
    if(!small)stroke(g,-36,j*8+5*cos(16*t+j),-9,j*3,-j*12,3,mint,white);
  }
  lamp(g,t,k,load,small);g.restore();g.restore();
}
// 각 밀림은 직전 칸에서 출발한다. 같은 적을 계속 밀어도 앞서 켜진 자국이 다음 칸으로 따라오지 않는다.
function trail(g,a,v){
  for(var i=a.taps.length-1;i>=0;i--){
    var b=a.taps[i],age=v.gclk-b.at;if(age>.62)break;
    var p=b.push[0],w=p&&v.vu[p.id];
    if(!p||!w||w.gone||w.u.veil)continue;
    var length=Math.hypot(p.dx,p.dy),u=out(age/.17),z=1-ramp(age/.62);
    if(w.skid&&w.tx*16+8===p.x+p.dx&&w.ty*16+14===p.y+p.dy){
      u=sat(((w.x*16+8-p.x)*p.dx+(w.y*16+14-p.y)*p.dy)/(length*length));
    }
    place(g,p.x,p.y,Math.atan2(p.dy,p.dx),1);g.globalAlpha*=z;
    for(var s=-1;s<=1;s+=2){
      stroke(g,0,0,length*u,s*2,s*9,6,a.big?blue:ruby,a.big?pearl:lemon);
      place(g,length*u*.61,s*5*u,.64*s,.49*z);shard(g,a.big);g.restore();
    }
    g.restore();
  }
}
function floor(g,a,t,k,x,y,open){
  var n=a.big?6:4;
  place(g,x,y+8,0,1);g.scale(1,.46);g.globalAlpha*=.84*open;
  var r=16+6*open+4*k;
  B.ring(g,0,0,r,2,a.big?frost:rose,.92);
  for(var i=0;i<n;i++){
    var b=t*2+i*2*pi/n;
    place(g,r*cos(b),r*sin(b),b,.63);
    shard(g,a.big);g.restore();
  }
  g.restore();
}
// 지팡이의 유리는 납작한 붉은 꽃으로 터진다. 각성은 안에서 흰빛이 솟으며 사슴 뿔처럼 두 갈래로 벌어진다.
function blast(g,a,t,small){
  var k=1-ramp(t/.69),u=out(t/.49),n=small?6:a.big?12:8;
  if(!k)return;
  g.save();g.globalAlpha*=k;
  if(a.big){
    for(var s=-1;s<=1;s+=2){
      stroke(g,0,4,s*(15+40*u),-19-15*u,-2*s,16*k,blue,pearl);
      place(g,s*(10+27*u),-10-21*u,s*.86,1.28*k);tine(g);g.restore();
    }
    stroke(g,0,-94,0,23,0,21*k*k,blue,white);
  }
  for(var j=0;j<n;j++){
    var b=2*pi*j/n+u*.62,d=(a.big?45:36)*(j%2?.72:1),r=9+d*u;
    place(g,0,0,b,1);
    stroke(g,0,0,r,0,-7*u,(a.big?8:11)*k,a.big?blue:ruby,a.big?white:rose);
    place(g,r,0,2*u,k+.33);shard(g,a.big);g.restore();g.restore();
  }
  if(!small)B.glow(g,0,0,44,a.big?frost:red,.76);
  glint(g,0,0,.72+.6*u,2.3*k,a.big?mint:gold);g.restore();
}
// 검은 칸에서 빠져나간 금빛 조각이 아래로 한 칸씩 꺼진다. 남은 게이지가 없으면 생기지 않는다.
function loss(g,b,w,age){
  if(!b.loss||!w||w.gone||w.u.dead||age>=.67)return;
  var q=sat(age/.67),n=Math.min(40,b.loss);
  place(g,w.x*16+8,w.y*16+16,0,1);g.globalAlpha*=1-ramp(q);
  for(var i=0;i<n;i+=10){
    place(g,(i-n*.5+5)*.69,15*q*q+4*sin(pi*q+i*.15),.4*sin(q*4+i),1);
    rect(g,ink,-4,-2,8,6);rect(g,brass,-3,-1,6,4);
    rect(g,gold,-3,-1,6*sat((n-i)/10),3);rect(g,white,-2,-1,2,1);g.restore();
  }
  g.restore();
}
X.kind('glasshart',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var n=a.taps.length,b=a.taps[n-1],end=a.end,u=v.vu[a.target],age=b?v.gclk-b.at:0;
  if(u&&u.u.veil||end&&(end.x==null||age>.73))return;
  var still=v.calmN,small=M.compactCast(v),pose=w.skp===a.pose&&a.pose;
  var x=w.x*16+8+(pose?pose.ox:0),y=w.y*16+3+(pose?pose.oy:0);
  var tx=end?end.x:u?u.x*16+8:a.tx,ty=end?end.y:u?u.y*16+6:a.ty;
  if(still){
    if(!p.L)return;
    if(!end){
      if(a.big)flight(g,a,a.beats[0],0,0,null,x,y,tx,ty,true);
      else channel(g,a,a.times[0],0,0,x,y,tx,ty,true);
    }else if(end.hits.length&&age<.39)glint(g,tx,ty,.4,1.2,a.big?frost:red);
    return;
  }
  var last=n?a.times[n-1]:0,t=end?last:last+Math.min(n?age:v.gclk-a.at,a.times[n]-last);
  var h=b&&b.hits[0],k=h?1-ramp(age/(end?.24:a.big?.12:.21)):0;
  if(!p.L){
    trail(g,a,v);
    if(!end||h)floor(g,a,t,k,tx,ty,end?1-ramp(age/.48):out(t/a.times[0]));
    return;
  }
  if(!end||h){
    if(a.big)flight(g,a,t,k,age,b,x,y,tx,ty,small);
    else channel(g,a,t,k,age,x,y,tx,ty,small);
  }
  if(!b)return;
  if(end&&h){
    place(g,h.x,h.y,0,1);blast(g,a,age,small);g.restore();
  }else if(k){
    glint(g,h.x,h.y,n*.7,k*(b.main?1.25:.83),a.big?frost:gold);
  }else if(b.blocks.length&&age<.14){
    var q=b.blocks[0];
    stroke(g,q.x,q.y-10,q.x,q.y+10,a.s*12,8*(1-age/.14),indigo,frost);
  }
  if(end)loss(g,b,u,age);
}});
M.solo.harry={floor:1,delay:.16,span:.87,
  scene:function(g,p){
    var a=p.hart,w=a&&a.source;
    if(!w||a.cut||a.end||w.gone||w.u.dead||w.u.veil)return;
    var k=a.force>1?1.27:a.force<1?.88:1;
    for(var j=-1;j<=1;j+=2){
      var x=p.x-a.s*(9+5*sin(p.t*7+j)),y=p.y-5+j*(8+4*p.pulse);
      stroke(g,x,y,p.x+7*a.s,p.y-4,9*j,2.5*k,a.big?blue:ruby,a.big?pearl:lemon);
      glint(g,x,y,.74,k*.37,a.big?mint:rose);
    }
  },
  draw:function(g,p,t,v){
    var a=p.hart,b=a&&a.end;
    if(!b||!b.hits.length||!M.visibleCaster(v,a)||M.compactCast(v)||v.vu[b.id]&&v.vu[b.id].u.veil)return;
    for(var s=-1;s<=1;s+=2)for(var i=0;i<4;i++){
      if(t<=i*.056)continue;
      var k=sat((t-i*.056)*1.21),d=out(k);
      place(g,b.x+s*(12+i*13)*d,b.y+7-21*sin(pi*k)+k*k*18,s*(i*.28+k*.56),(.75+.09*i)*(1-k*k));
      g.scale(s,1);tine(g);g.restore();
    }
  }
};
})(DS);
