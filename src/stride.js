// 기계 개미와 접이식 장화. 길과 밀린 자리는 전투가 정한 대로, 장비는 남아 있는 표식과 둔화에만 붙인다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#171427',iron='#3c3953',steel='#778da7',silver='#d7f6ff',wine='#921934',red='#ed3434',
    flame='#ff7635',amber='#ffca43',cream='#fff6c5',aqua='#50f5ee',blue='#1887b9';
function read(c,ev,i){
  var a=c.stride,v=c.V,b=M.readVolley(c,ev,i,a.big&&clog,!a.big&&bite);
  if(!b||!a.end)return;
  // 올라갈 때는 눈앞의 적을 겨누고, 내려찍을 때는 실제 맞은 자리의 가운데를 짚는다.
  if(a.big){
    var pile=b.hits.length?b.hits:b.blocks;
    if(pile.length){
      a.sole=0;
      pile.forEach(function(h){a.sole+=((h.x-a.x)*a.dx+(h.y-a.y)*a.dy)/pile.length;});
    }
  }
  var slot=a.big?'snare':'seam',key=a.big?'slow':'mark';
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    if(h.t==='leap'&&h.dash&&h.id===a.id)a.land={x:h.x*16+8,y:h.y*16+14};
    if(h.t!=='status'||h.s!==key)continue;
    var w=v.vu[h.id],r=w&&w[slot];
    if(!r||r.a!==a||a.linked.indexOf(h.id)>=0)continue;
    r.full=w.u.st[key].t;a.linked.push(h.id);
  }
  M.wearLinked(c,a.linked,slot,gear);
  if(!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  var p=b.hits[0];
  c.boom(a.big?'quakeHit':'slam').shake(a.big?.48:.26).stop(a.big?.08:.047);
  if(!v.calmN)c.light((p.x-8)/16,(p.y-6)/16,a.big?54:36,a.big?aqua:amber,.74,.31);
}
function cast(c){
  var big=!!c.S.wa;
  D.WI_FXH.con(c);c.dim(c.e.dur+.51).castPose(big?aqua:amber).sfx('swoosh');
  var a=M.bindVolley(c,'stride',big,read),o=c.e.from||[c.ux,c.uy],z=a.tiles[0];
  a.linked=[];a.dx=z?z[0]-o[0]:a.s;a.dy=z?z[1]-o[1]:0;
  a.s=a.dx||((c.u.face<0)?-1:1);a.r=Math.atan2(a.dy,a.dx);
  // 전열을 쪼개면 마지막 두 칸은 길 끝이 아니라 양옆이다. 그 칸에는 앞장선 개미 대신 작은 개미를 보낸다.
  a.len=0;a.forks=[];
  a.tiles.forEach(function(t){
    var x=(t[0]-o[0])*16,y=(t[1]-o[1])*16,u=x*a.dx+y*a.dy,h=y*a.dx-x*a.dy;
    if(h)a.forks.push({u:u,h:h});
    else a.len=Math.max(a.len,u);
  });
  a.sole=a.len;
  if(big){
    var n=0,d=0;
    for(var id in c.V.vu){
      var w=c.V.vu[id];
      if(w.gone||w.u.dead||w.u.veil||w.u.side===c.u.side)continue;
      if(a.tiles.some(function(t){return t[0]===w.tx&&t[1]===w.ty;})){
        n++;d+=((w.tx-o[0])*a.dx+(w.ty-o[1])*a.dy)*16;
      }
    }
    if(n)a.sole=d/n;
  }
  if(!c.on&&!a.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
  M.windup(c,big?'hop':'back',a.times[0],big?6:3);
  if(!c.calm)c.fx('stride',{a:a,L:0,dur:c.e.dur+.97});
  c.fx('stride',{a:a,L:1,dur:c.e.dur+.97});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('skat',big),{guest:'skat',own:1,tier:big?5:4,cast:cast,cancel:M.cancelCast,
    motion:big?'작은 장화를 키워 땅 내리찍기':'개미 떼로 달려들어 표식 남기기'});
});
// 한쪽에 세 마디씩 번갈아 디딘다. 작은 일개미도 관절과 꼬리의 노란 띠를 남긴다.
function ant(g,x,y,r,z,t,open,queen){
  place(g,x,y,r,z);
  for(var s=-1;s<=1;s+=2){
    for(var j=-1;j<=1;j++){
      var k=s*cos(t+j*pi),hip=j*3,foot=j*8+3*k,up=2*Math.max(0,s*sin(t+j*pi));
      var knee=j*6+2*k+s;
      poly(g,s===1?ink:iron,[hip-1,0,knee-1,2-up,foot-1,8-up,foot+2,8-up,foot+.6,6-up,knee+.9,1-up,hip+1,-1]);
      if(queen&&s===1)oval(g,knee,1.4-up,1.1,1.1,amber);
    }
    var bend=s*(.16+.29*open);
    stroke(g,9,-6,15+3*s,-14+2*s+2*sin(t*.5),-4,2.5,ink,steel);
    oval(g,15+3*s,-14+2*s+2*sin(t*.5),1.25,1.25,amber);
    place(g,12,-3,bend,1);g.scale(1,s);
    poly(g,ink,[-2,0,2,4,6,3,8,-1,4,1,0,-2]);
    poly(g,queen?amber:silver,[0,0,2,3,5,2,7,0,4,1]);g.restore();
  }
  oval(g,-11,-2,8.7,6.4,ink);oval(g,-11,-2,7,5,wine);
  poly(g,red,[-18,-3,-15,-6,-10,-7,-5,-4,-7,-1,-14,.5]);
  poly(g,amber,[-16,-6,-13,-7,-10,-3,-12,3,-14,2,-13,-3]);
  oval(g,.5,-2,6,5,ink);oval(g,.5,-2,4.2,3.4,iron);
  oval(g,.5,-2,2.5,2.5,steel);oval(g,.5,-2,1.5,1.5,aqua);
  poly(g,ink,[4,-2,5,-8,10,-10,14,-8,16,-4,12,1,7,1]);
  poly(g,red,[5,-3,6,-7,11,-9,14,-6,9,-5,8,-2]);
  poly(g,cream,[8,-6,14,-6,12,-3,10,-3]);
  g.fillStyle=silver;g.fillRect(-10,-6,3,1.4);
  if(queen){
    // 뛰기 직전 등을 열어 발판을 들어 올린다.
    place(g,0,-6,-.23*open,1);
    poly(g,ink,[-8,1,-10,-5,-8,-8,-4,-5,2,-5,6,-8,7,-3,4,1]);
    poly(g,red,[-7,0,-9,-6,-4,-3,2,-3,5,-6,4,-1]);
    poly(g,amber,[-6,-1,-7,-3,0,-2,4,-4,2,0]);
    g.restore();
  }
  g.restore();
}
// 종아리판은 발바닥과 따로 눌린다. 부딪힌 순간에는 발목의 피스톤이 안으로 들어간다.
function boot(g,load,small){
  place(g,-9,-17,-.07+.16*load,1);g.scale(1,1-.34*load);
  poly(g,ink,[-12,2,-13,-22,-17,-28,-15,-37,-9,-40,11,-40,17,-34,15,-24,10,-21,12,2]);
  poly(g,iron,[-10,1,-11,-25,-14,-30,-11,-38,10,-38,14,-32,8,-17,10,0]);
  poly(g,steel,[-11,-6,-10,-29,-4,-30,-5,-5]);
  poly(g,silver,[-9,-7,-9,-30,-7,-30,-7,-6]);
  poly(g,wine,[-5,-1,-4,-24,12,-27,9,-13,11,-5,4,1]);
  poly(g,red,[-3,-5,-2,-25,12,-29,8,-14,0,-9]);
  poly(g,flame,[8,-23,13,-29,9,-16,3,-11]);
  poly(g,ink,[-17,-26,-17,-35,-11,-40,12,-40,17,-36,16,-28,8,-23,-8,-22]);
  poly(g,red,[-15,-28,-15,-34,-10,-38,11,-38,15,-35,14,-30,6,-25,-6,-24]);
  poly(g,flame,[-15,-34,-11,-38,12,-38,15,-35,-9,-35,-13,-31]);
  poly(g,wine,[-15,-27,-7,-29,15,-33,14,-30,4,-25,-8,-24]);
  poly(g,ink,[-9,-31,9,-33,8,-28,-8,-26]);
  poly(g,aqua,[-7,-30,7,-32,6,-29,-7,-27]);
  if(!small)for(var i=0;i<3;i++){
    var y=-20+i*4;
    poly(g,ink,[0,y,7,y-3,6,y-1,0,y+2]);
  }
  g.restore();
  poly(g,ink,[-28,-2,-28,-13,-22,-19,-23,-24,-12,-28,2,-24,10,-18,24,-16,30,-12,32,-4,31,0,23,4,3,4,-2,1,-7,1,-9,4,-24,4]);
  poly(g,iron,[-26,-3,-26,-13,-20,-18,-20,-22,-12,-26,3,-21,11,-16,25,-13,29,-10,30,-5,22,1,3,0,-5,-3,-11,1,-23,1]);
  poly(g,wine,[-25,-10,-21,-21,-13,-26,1,-21,11,-16,24,-14,28,-12,22,-6,-2,-5,-11,-11]);
  poly(g,red,[-24,-11,-21,-21,-12,-25,3,-20,13,-15,22,-14,17,-8,2,-7,-7,-14,-18,-12]);
  poly(g,flame,[-23,-18,-21,-22,-13,-26,3,-21,-11,-21]);
  poly(g,steel,[10,-7,15,-15,24,-15,29,-12,30,-7,21,-5]);
  poly(g,silver,[12,-8,16,-15,25,-14,28,-12,18,-12]);
  poly(g,ink,[-4,-22,4,-20,12,-15,6,-11,0,-15]);
  for(var j=0;j<3;j++){
    var u=j*4;
    poly(g,j===2?amber:silver,[-4+u,-17+u*.5,1+u,-22+u*.5,3+u,-20+u*.5,-2+u,-15+u*.5]);
  }
  poly(g,ink,[-27,-8,-7,-8,1,-7,22,-7,31,-10,31,-2,23,1,4,1,-5,-2,-12,1,-27,-1]);
  poly(g,flame,[-26,-6,-6,-6,3,-5,23,-5,30,-8,29,-5,23,-2,5,-2,-7,-4,-26,-3]);
  for(var k=0;k<6;k++){
    var x=k<2?-25+k*8:1+(k-2)*7;
    poly(g,steel,[x,0,x+6,0,x+5,2,x+1,2]);
  }
  oval(g,-13,-15,9,9,ink);oval(g,-13,-15,7,7,steel);
  oval(g,-13,-15,5.7,5.7,iron);oval(g,-13,-15,4,4,blue);
  oval(g,-13,-15,2.4+load,2.4+load,aqua);
  g.fillStyle=cream;g.fillRect(-15,-17,3,2);
}
// 개미는 등 위에서 장화를 밀어 올리고, 뒤따른 무리는 두 갈래로 빠진다.
function swarm(g,a,q,t,u,small){
  var d=a.sole,run=a.big?sat(q/.69):q,k=ramp(run),h=sin(run*pi),n=small?3:8;
  var recede=1-ramp((u-.29)/.34),gone=a.big?ramp((q-.52)/.34):ramp((u-.11)/.38);
  for(var i=0;i<n;i++){
    var side=i%2?1:-1,f=sat((run-.057*i)*1.31+.39*u);
    if(!f)continue;
    var j=i>>1,x=(d-5-j*6)*f,y=side*(4+2*j+3*sin(8*f+2*j)+9*gone);
    if(!small)stroke(g,x-18,y+3*side,x,y,5*side,2.6,red,amber);
    ant(g,x,y,.15*side,.25*recede,t*40+i,0,false);
  }
  for(var m=0;m<a.forks.length;m++){
    var z=a.forks[m],b=out((run-.39)*1.67),l=z.h*b;
    if(b)ant(g,z.u*k,l,Math.sign(l)*b*1.43,.41*recede,t*39,b,false);
  }
  if(gone<1){
    var lift=2+7*h+2*cos(t*28),size=(.5+.54*out(run*3)+.22*h)*(1-gone);
    stroke(g,d*k-44,-lift+4,d*k-13,-lift,6,6*size,wine,amber);
    ant(g,d*k-3,-lift,-.28*h+.23*gone,size,t*35,.25+.75*h,true);
  }
}
// 장화가 바닥을 짚는다. 작은 구경 창에서는 위로 드는 높이부터 줄인다.
function stomp(g,v,a,x,y,q,u,small,front){
  if(q<.45)return;
  var up=out((q-.45)/.33),drop=sat((q-.77)/.23),spring=ramp((u-.13)/.45);
  var room=Math.max(35,y-v.cam.y-5),z=Math.min(1.26,room/63);
  var h=Math.min(48,room*.58)*up*(1-drop*drop),k=out((q-.46)/.45);
  var press=(a.end?.74:0)*(1-ramp(u/.16)),b=sin(pi*spring);
  var size=Math.min(z*k,(room-h)/60)*(1-.91*spring);
  place(g,x,y,0,1);g.scale(a.s,1);
  if(!front){
    g.globalAlpha*=.62*k*(1-ramp((u-.14)/.42));
    oval(g,0,0,32*z*k,9*z*k,ink);
    g.restore();return;
  }
  g.globalAlpha*=1-ramp((u-.46)/.16);
  if(drop>0&&u<.09&&!small){
    for(var j=-2;j<=2;j++){
      var d=j*10;
      stroke(g,d-4,-h-58+Math.abs(d),d,-h-2,2,4*(1-u/.09),red,cream);
    }
  }
  g.translate(-8*(1-k)-7*spring,-h-3*size-12*b);
  g.rotate(-.42*(1-drop)-.21*b);g.scale(size*(1+.13*press),size);
  boot(g,press,small);
  g.restore();
}
// 실제 달려 나온 방향과 발밑 흙이 튀는 방향은 다르다. 갈라진 바닥은 장화를 거둔 뒤에도 잠깐 남는다.
function soil(g,x,y,u,small){
  var k=out(u/.22),fade=1-ramp((u-.31)/.49),n=small?6:11;
  place(g,x,y,0,1);g.globalAlpha*=fade;
  for(var j=0;j<n;j++){
    var r=pi*(.11+2*j/n),dx=cos(r),dy=sin(r)*.54,l=(32+j%3*8)*k;
    place(g,dx*10,dy*10,Math.atan2(dy,dx),1);g.scale(Math.hypot(dx,dy),1);
    poly(g,ink,[0,-4,l*.62,-1,l*.58,2,l,1,l*.52,5,l*.53,2,0,4]);
    poly(g,flame,[0,-1,l*.57,0,l*.56,3,l,1,l*.52,4,l*.53,2,0,2]);
    if(!small)poly(g,cream,[0,0,l*.57,1,0,1]);
    g.restore();
  }
  g.restore();
}
function rocks(g,x,y,u,n){
  var t=sat(u/.59),k=out(t);
  for(var i=0;i<n;i++){
    var s=i%2?1:-1,h=(26+i%3*13)*4*t*(1-t),r=18+(19+i%5*6)*k;
    place(g,x+s*r,y-h+4*sin(i*3),s*(6*t+i),(.65+.25*(i%3))*(1-t*t));
    poly(g,ink,[-5,-1,-2,-5,4,-3,5,2,0,4,-4,3]);
    poly(g,iron,[-4,-1,-2,-4,3,-2,4,2,0,3]);
    poly(g,amber,[-4,-1,-2,-4,3,-2,0,0]);g.restore();
  }
}
// 맞은 자리에는 두 턱이 닫힌다. 방패에 막히면 푸른 조각만, 밀렸으면 실제로 미끄러진 거리만 잇는다.
function impact(g,a,u,small){
  var b=a.end,k=out(u/.19),i,h,s;
  if(u<.39)for(i=0;i<b.push.length;i++){
    h=b.push[i];
    stroke(g,h.x,h.y,h.x+h.dx*k,h.y+h.dy*k,-5,6*(1-u/.39),a.big?blue:red,a.big?aqua:amber);
  }
  if(u>.24)return;
  for(i=0;i<b.hits.length;i++){
    h=b.hits[i];
    place(g,h.x,h.y,a.r,(a.big?1.19:1)*(1-ramp((u-.034)/.2)));
    for(s=-1;s<=1;s+=2){
      place(g,0,s*(3+9*(1-k)),0,1);g.scale(1,s);
      poly(g,wine,[-9,-4,-5,4,3,6,11,-6,1,1]);
      poly(g,amber,[-8,-4,-4,3,3,4,11,-6,1,1]);
      poly(g,cream,[-6,-2,0,3,8,-3,1,1]);
      if(!small)stroke(g,-4,3,-10,11,-3,4,flame,amber);
      g.restore();
    }
    g.restore();
  }
  for(i=0;i<b.blocks.length;i++){
    h=b.blocks[i];stroke(g,h.x-7,h.y-6,h.x+5,h.y+7,-9,6*(1-u/.24),blue,silver);
  }
}
X.kind('stride',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a)||!a.len)return;
  var still=v.calmN,small=M.compactCast(v),b=a.end,t=v.gclk-a.at;
  var u=b?Math.max(0,v.gclk-b.at):0;
  if(u>.81)return;
  var q=b?1:sat(t/a.times[0]),x=a.x+a.sole*a.dx,y=a.y+8+a.sole*a.dy;
  if(still){
    if(!p.L||u>.58)return;
    if(a.big)stomp(g,v,a,x,y,1,.17,true,true);
    else ant(g,x,y-8,a.r,.76,0,.3,true);
    return;
  }
  if(!p.L){
    place(g,a.x,a.y+7,a.r,1);
    var k=ramp(a.big?q/.69:q),d=a.len*k;
    g.globalAlpha*=1-ramp(u/.38);
    for(var s=-1;s<=1;s+=2){
      stroke(g,0,0,d,0,s*(12+9*k),7,wine,flame);
      stroke(g,d*.15,s,d,s,s*(13+8*k),2,amber,cream);
    }
    g.restore();
    if(a.big){
      stomp(g,v,a,x,y,q,u,small,false);
      if(b&&b.hits.length)soil(g,x,y,u,small);
    }
    return;
  }
  if(u<.63){
    place(g,a.x,a.y+4,a.r,1);
    if(a.dx<0)g.scale(1,-1);
    swarm(g,a,q,t,u,small);
    g.restore();
    if(a.big)stomp(g,v,a,x,y,q,u,small,true);
  }
  if(b){
    if(a.big&&b.hits.length&&u<.59)rocks(g,x,y,u,small?4:10);
    impact(g,a,u,small);
  }
}});
M.solo.skat={floor:1,delay:.065,span:.78,
  scene:function(g,p){
    var a=p.stride,w=a&&a.source;
    if(!w||a.cut||a.end||w.gone||w.u.dead||w.u.veil)return;
    place(g,p.x,p.y+5,a.r,1);
    for(var s=-1;s<=1;s+=2)stroke(g,-17,s*(9+4*p.h),7,s*2,s*6,4,red,amber);
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.stride;
    if(!a||!a.end||!a.land||!M.visibleCaster(v,a)||M.compactCast(v))return;
    // 바닥을 구른 작은 개미들이 실제 착지한 칸으로 모인다. 길이 막혀 못 뛰었으면 돌아올 곳도 없다.
    var x=a.x+a.sole*a.dx,y=a.y+8+a.sole*a.dy;
    for(var j=0;j<6;j++){
      var k=sat((t-j*.045)*1.35),s=j%2?-1:1,h=sin(k*pi),d=s*(16+j*4)*h;
      if(!h)continue;
      var u=x+(a.land.x-x)*k-a.dy*d-10*a.dx*h;
      var l=y+(a.land.y-y)*k+a.dx*d-10*a.dy*h;
      ant(g,u,l,a.r+s*(2.6*k-1),.35*h,k*24+j,0,false);
    }
  }
};
function movement(w,v,step){
  if(v.calmN)return {walk:0,atk:0,hurt:0};
  return {walk:step?(step===1?1:-1)*sin(pi*sat(w.t)):0,
    atk:w.lunge?sin(pi*sat(w.lunge.t)):0,hurt:w.hit?sin(pi*sat(w.hit.t)):0};
}
// 표식은 옷깃을 문 일개미다. 얻어맞으면 두 턱이 조이고 배의 띠는 남은 시간만큼 짧아진다.
function bite(g,a,w,v,front,name,pose,step){
  var m=movement(w,v,step),r=v.calmN?1:sat(w.u.st.mark.t/w.seam.full);
  place(g,-4+m.walk-m.hurt,-6+m.atk+m.hurt,.4+.39*m.walk-.55*m.atk,.86+.14*m.hurt);
  for(var s=-1;s<=1;s+=2){
    place(g,0,0,s*(.42-.59*m.hurt),1);g.scale(1,s);
    poly(g,ink,[0,1,2,3,5,0,2,1,0,-1]);poly(g,amber,[0,1,2,2,4,1,1,1]);g.restore();
  }
  oval(g,-2,0,3.4,3.1,ink);oval(g,-2,0,2.4,2.2,red);
  g.fillStyle=cream;g.fillRect(-3.4,-1,1.1+2*r,1.35);g.restore();
}
// 눌린 발목의 쇳덩이는 뒤쪽 발에 끌린다. 둔화가 풀릴수록 광택이 짧아진다.
function clog(g,a,w,v,front,name,pose,step){
  var m=movement(w,v,step),r=v.calmN?1:sat(w.u.st.slow.t/w.snare.full);
  place(g,-m.atk+m.walk,-1-.7*m.hurt,.25*m.walk-.15*m.atk,1);
  poly(g,ink,[-7,0,-5,-3,2,-3,5,-1,6,2,-5,2]);
  poly(g,steel,[-6,0,-4,-2,2,-2,4,0,1,1,-4,1]);
  poly(g,blue,[-5,0,4,-1,4,1,-5,1]);
  g.fillStyle=aqua;g.fillRect(-4,-1,2+5*r,1);
  place(g,-5,0,.42*m.walk+.81*m.hurt,1);
  poly(g,ink,[-4,2,-3,-1,0,-2,1,2]);poly(g,silver,[-3,1,-2,-1,0,-1,0,1]);g.restore();g.restore();
}
// 평타를 내지르는 방향으로 손목 집게가 물고, 각성 장갑에서는 압축된 쇠주먹이 튀어나온다.
function gear(g,a,w,v,front,name,pose,step){
  var m=movement(w,v,step),k=m.atk,h=M.wrist(a,name,v.calmN?'':pose),s;
  var r=k?Math.atan2(w.lunge.dy,w.lunge.dx*(w.u.face<0?-1:1)):0;
  if(!front){
    if(k)stroke(g,-4,0,h.x+cos(r)*12*k,h.y+sin(r)*12*k,11,5*k,a.big?blue:red,a.big?aqua:amber);
    return;
  }
  if(a.big)for(s=-1;s<=1;s+=2){
    place(g,s*(2.7+m.walk)+1.5*k,-1-1.5*Math.max(0,m.walk*s),s*.24*m.walk-.22*k,.72);
    poly(g,ink,[-3,1,-3,-4,1,-4,2,-1,5,0,4,2,-2,2]);
    poly(g,red,[-2,0,-2,-3,0,-3,1,0,4,1,-1,1]);
    g.fillStyle=aqua;g.fillRect(-2,0,3,1);g.restore();
  }
  place(g,h.x-m.hurt,h.y+.83*m.walk+m.hurt,h.angle+r-.2+.4*m.walk-.63*m.hurt,h.z);
  poly(g,ink,[-4,1,-4,-2,0,-4,4,-2,4,2,0,3,-3,3]);
  poly(g,red,[-3,1,-3,-1,0,-3,3,-2,2,1,-1,2]);
  if(a.big){
    var l=k*7;
    poly(g,iron,[1,-2,l+4,-2,l+4,2,1,2]);g.fillStyle=silver;g.fillRect(2,-1,l+2,1);
    place(g,l+4,0,.28*k,1+.36*k);
    poly(g,ink,[-3,-3,0,-4,4,-3,5,2,1,4,-3,3]);
    poly(g,red,[-2,-2,0,-3,3,-2,4,2,0,3,-2,2]);
    poly(g,steel,[1,-3,4,-2,4,2,2,3,1,0]);
    g.fillStyle=aqua;g.fillRect(-1,-2,1,4);g.restore();
  }else for(s=-1;s<=1;s+=2){
    place(g,1,s,s*(.46-.68*k+.18*m.walk),1);g.scale(1,s);
    poly(g,ink,[0,0,3,3,7+4*k,3,10+4*k,-2,5,1,0,-2]);
    poly(g,amber,[1,0,3,2,7+4*k,2,9+4*k,-1,5,1]);g.restore();
  }
  oval(g,0,-.5,1.4,1.4,a.big?aqua:cream);g.restore();
}
})(DS);
