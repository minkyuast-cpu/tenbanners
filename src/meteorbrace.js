// 손등의 불돌을 쏘아 둘레를 돈다. 기본은 한 줄로 불길을 긋고, 각성은 두 궤도를 접어 한 점에서 터뜨린다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,poly=P.poly,oval=P.oval,place=P.place,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI,tau=pi*2;
var ink='#2b1126',iron='#592039',wine='#941b22',hot='#fff6aa',white='#ffffef';
var flame=['#a81b12','#f33b0c','#ff8d0a','#ffd727','#fff7a4'],plasma=['#302285','#2161db','#21c5f8','#89ffff','#e7ffff'];
function read(c,ev,i){
  var a=c.meteor,e=ev[i],v=c.V,b=M.readVolley(c,ev,i,null,null,'magic');
  if(!b)return;
  // 제자리 기술이다. 박자 사이에 움직일 수 있는 각성은 새 중심을 따라가고, 끝나면 마지막 땅에 자국을 남긴다.
  b.n=a.taps.length;b.x=e.from[0]*16+8;b.y=e.from[1]*16+6;
  if(e.last){
    while(++i<ev.length){
      var h=ev[i];if(M.beatBoundary(h.t))break;
      if(h.t!=='status'||h.s!=='burn'||!e.ids||e.ids.indexOf(h.id)<0)continue;
      var w=v.vu[h.id];if(!w||w.gone||w.u.side===c.u.side)continue;
      var st=M.activeStatus(c,w,ev,i,a.heat);if(!st)continue;
      M.clasp(c,w,'st','burn',coal);w.cinder.full=st.t;a.burn.push(h.id);
    }
    M.wearLinked(c,a.burn,'cinder',brace);
  }
  if(!M.visibleCaster(v,a)||!b.main)return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  var x=e.from[0],y=e.from[1];
  if(!e.last){
    c.sfx('fire').shake(.12);
    if(!v.calmN)c.light(x,y,40,flame[2],.6,.25);
    return;
  }
  c.boom('boom').shake(a.big?.45:.32).stop(a.big?.09:.07);
  if(v.calmN)return;
  c.light(x,y,a.big?61:48,flame[2],.85,.6);
  if(M.compactCast(v))return;
  c.flash(hot,a.big?.1:.07);
  if(a.big)c.wash(flame[2],.1,.8);
  c.fx('crack',{x:x,y:y+.3,r:a.big?48:36,n:11,c:flame[1],dur:2.5});
  b.hits.slice(0,6).forEach(function(p){
    c.burst(p.x/16-.5,(p.y-6)/16,[flame[3],flame[1],iron],a.big?4:3,
      {spd:120,up:60,grav:160,life:.55,size:2.1});
  });
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('johnny',big),{guest:'johnny',tier:big?5:4,own:1,cancel:M.cancelCast,
    motion:big?'두 불덩이를 한 점에 모아 별처럼 터뜨리기':'불덩이를 돌려 여덟 번 태우기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.44).castPose(flame[3]).sfx('fire');
      var a=M.bindVolley(c,'meteor',big,read);
      a.burn=[];a.heat=c.S.eff.find(function(h){return h.s==='burn';}).p;
      a.s=c.u.face<0?-1:1;
      a.wet=c.u._wiS===c.e.sk&&c.u._wiK<1;
      a.drawAt=a.times[a.times.length-2];a.finish=a.times[a.times.length-1];
      if(!c.on&&!a.tiles.some(function(z){return c.vis(z[0],z[1]);}))return;
      M.windup(c,'rise',a.finish,big?6:4);a.pose=c.windup;
      c.at(a.drawAt,function(){if(!a.end&&M.visibleCaster(c.V,a))c.sfx('charge');});
      for(var j=0;j<2;j++)c.fx('meteorbrace',{a:a,L:j,dur:c.e.dur+1.07});
    }
  });
});
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function star(g,c,r){
  place(g,0,0,0,r);
  poly(g,c,[0,-12,2,-3,10,0,2,2,0,12,-2,2,-10,0,-2,-3]);
  poly(g,white,[0,-7,1,-1,6,0,1,1,0,7,-1,1,-6,0,-1,-1]);g.restore();
}
// 각진 돌껍질에 금이 가며 불이 비친다. 공중을 도는 큰 돌과 손등의 작은 돌은 같은 면을 보인다.
function stone(g,c,small){
  poly(g,ink,[-12,-2,-7,-9,1,-11,9,-7,12,1,7,9,-3,10,-10,5]);
  poly(g,c[1],[-10,-2,-6,-8,1,-9,8,-6,10,1,6,7,-3,9,-9,4]);
  poly(g,c[3],[-8,-3,-2,-7,7,-5,9,1,5,6,-4,6,-4,1]);
  poly(g,c[4],[-1,-5,5,-4,8,0,3,4,-2,1]);
  poly(g,wine,[-10,-1,-7,-6,-1,-7,-5,-3,-4,0,-9,3]);
  poly(g,iron,[-2,1,0,4,4,6,-1,8,-6,6]);
  if(!small){
    box(g,ink,-8,-4,3,3);box(g,c[2],-8,-4,3,1);
    box(g,c[0],-1,-8,4,2);box(g,c[1],6,3,2,2);
    box(g,white,1,-4,3,3);box(g,c[3],-5,3,3,1);
  }
}
// 불꼬리 모양은 장갑과 불씨에 함께 쓴다. 방향이 바뀌면 빛은 뿌리를 고정하고 끝만 늦게 휜다.
function jet(g,c,d){
  poly(g,c[0],[4,-5,-8,-9,-6,-5,-19,-9+d,-16,-3+d,-33,d,-19,3+d,-21,9+d,-8,5,2,7]);
  poly(g,c[1],[2,-4,-13,-6+d,-11,-2,-29,d,-12,1+d,-17,6+d,-4,3,3,5]);
  poly(g,c[3],[2,-2,-6,-4,-4,-1,-22,d,-9,1,-12,3,-2,1,2,3]);
  poly(g,white,[3,-1,-4,-1,-11,d*.33,0,1]);
}
function gauntlet(g,c,k,d,small){
  place(g,-6,0,0,k);jet(g,c,d);g.restore();
  poly(g,ink,[-11,-7,-5,-8,5,-6,10,-3,10,5,5,7,-10,6]);
  box(g,iron,-9,-6,13,11);box(g,c[2],-9,-5,12,4);
  box(g,hot,-8,-5,6,1);box(g,wine,-8,0,9,4);
  for(var i=-1;i<=1;i++){
    box(g,ink,-13,i*5-2,6,4);box(g,c[3],-12,i*5-1,4,2);
  }
  place(g,5,0,0,.82);stone(g,c,small);g.restore();
}
function pulse(w,v,pose,step){
  if(v.calmN)return {walk:0,hit:0,atk:0,t:0};
  return {walk:step===1?1:step===2?-1:0,hit:w.hit?sin(pi*sat(w.hit.t)):pose==='hit'?1:0,
    atk:w.lunge?sin(pi*sat(w.lunge.t)):pose==='atk'?1:0,t:v.gclk};
}
function brace(g,a,w,v,front,name,pose,step){
  var b=pulse(w,v,pose,step),h=M.wrist(a,name,v.calmN?'':pose),s=front?1:-1;
  if(!front&&!a.big)return;
  var angle=w.lunge?Math.atan2(w.lunge.dy,Math.abs(w.lunge.dx)):0;
  place(g,s*h.x+2*b.atk-b.hit,h.y+.69*s*b.walk+b.hit-(front?0:2),0,h.z*(front?.48:.4));
  g.scale(s,1);g.rotate((-.55+s*h.angle+.21*b.walk)*(1-b.atk)+angle*b.atk-.95*b.hit);
  gauntlet(g,front?flame:plasma,(a.wet?.32:.44)+.56*b.atk+.18*b.hit+.09*sin(16*b.t),3*b.walk+4*b.hit,M.compact(v));
  g.restore();
}
function coal(g,a,w,v,front,name,pose,step){
  var b=pulse(w,v,pose,step),t=b.t,k=ramp(4*w.u.st.burn.t/w.cinder.full);
  place(g,-2-.92*b.walk-b.atk,-1.2-b.hit,.22*b.walk-.6*b.atk-.23*b.hit,.45+.09*b.hit);
  g.globalAlpha*=k;
  poly(g,ink,[-8,1,-10,-5,-4,-3,4,-4,9,-1,6,3,-6,3]);
  poly(g,flame[1],[-7,0,-8,-3,-3,-1,4,-3,7,0,5,1,-5,2]);
  box(g,flame[3],-2,-1,6,2);
  place(g,-5,0,1.08+.15*b.walk,.4+.1*sin(t*14)+.18*b.hit);
  jet(g,flame,4*cos(t*16)+7*b.atk);g.restore();g.restore();
}
// 불덩이 뒤는 처음 그린 호를 따라가며 바깥쪽부터 식는다.
function trail(g,c,r,span,small,t){
  var n=small?12:24;
  for(var k=0;k<4;k++){
    var w=[8.7,6.8,4.5,1.9][k];
    g.beginPath();
    for(var s=-1;s<=1;s+=2)for(var i=0;i<=n;i++){
      var f=s<0?i/n:1-i/n,u=span*(f-1);
      var d=r+s*w*f*(.93+.18*sin(47*f+t)+.13*cos(18*f-t));
      g[s<0&&!i?'moveTo':'lineTo'](cos(u)*d,sin(u)*d);
    }
    g.closePath();g.fillStyle=c[k===3?4:k];g.fill();
  }
}
// 붉은 궤도의 머리. 팔꿈치에서 손목까지 불길을 가늘게 뽑고, 날아가는 쪽으로 네 손마디를 세운다.
function fireFist(g,t,small){
  var d=4*sin(t*18);
  place(g,-16,0,0,1.17);jet(g,flame,d);g.restore();
  poly(g,flame[1],[-48,-12+d,-14,-8,-7,-12,15,-7,23,0,9,9,-23,9,-14,6,-43,10+d,-23,-1]);
  poly(g,hot,[-39,-9+d,-14,-6,4,-8,18,-3,18,4,-6,7,-36,8+d,-19,0]);
  poly(g,white,[-48,d,-19,-4,8,-5,17,0,4,5,-21,4]);
  // 팔뚝 위로 뻗은 장갑의 쇠테와 엄지
  poly(g,wine,[-24,-9,-4,-7,6,-10,16,-7,19,2,13,9,-4,7,-24,10,-18,3,-19,-3]);
  poly(g,flame[2],[-21,-7,-3,-5,6,-8,15,-6,17,3,12,7,-6,5,-21,8,-16,2,-17,-3]);
  poly(g,hot,[-25,-6,-4,-4,12,-6,12,5,-4,3,-25,6,-13,1]);
  poly(g,white,[-34,0,-7,-3,-7,3]);
  poly(g,wine,[-10,-7,-6,-7,-5,6,-9,6]);
  box(g,hot,-9,-4,2,7);
  for(var i=0;i<4;i++){
    var x=i===0||i===3?12:14,y=i*4-8;
    box(g,wine,x,y,7,5);box(g,flame[3],x+1,y+1,5,3);box(g,white,x+2,y+1,4,2);
  }
  poly(g,wine,[3,1,13,2,15,8,7,10,1,8]);
  poly(g,hot,[4,3,12,4,13,7,7,8,3,7]);
  place(g,3,-1,.17*sin(t*16),.72);stone(g,flame,small);g.restore();
}
function orbit(g,a,c,angle,r,k,t,small){
  if(k<=0)return;
  var s=a.s*(c===flame?1:-1);
  place(g,0,0,0,1);g.scale(s,.64);g.rotate(angle);
  g.globalAlpha*=k;
  trail(g,c,r,(a.big?3.6:4.6)*k,small,t*16);
  if(!small)for(var i=0;i<5;i++){
    var u=-i*.58-.51,d=r+9+3*sin(i*5+t*9),z=(5-i)*.54;
    box(g,i%2?c[2]:c[3],d*cos(u),d*sin(u),z,z*2);
  }
  g.restore();
  place(g,s*r*cos(angle),r*.64*sin(angle),0,(c===plasma?.82:1)*k);
  g.scale(s,1);g.rotate(Math.atan2(.64*cos(angle),-sin(angle)));
  if(c===flame)fireFist(g,t,small);
  else{
    jet(g,c,6*sin(t*18));g.rotate(t*6);
    stone(g,c,small);
  }
  g.restore();
}
function ring(g,c,r,z,w){
  if(r<=0)return;
  g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.ellipse(0,0,r,r*z,0,0,tau);g.stroke();
}
function heat(g,a,t,r,age,small){
  var edge=a.big?plasma[3]:flame[3],n=small?8:16;
  var heat=a.end?1-ramp(age/.91):1;
  g.save();g.globalAlpha*=heat;
  oval(g,0,6,13,5,wine);
  for(var i=0;i<n;i++){
    var b=i*tau/n,d=1+sin(t*13+i*4)*.17;
    place(g,r*cos(b),r*.69*sin(b)+6,b-.3,d*(a.wet?.73:.98));
    poly(g,wine,[-1,-2,9,0,1,3,-6,0]);poly(g,edge,[-1,-1,7,0,1,1,-4,0]);g.restore();
  }
  if(!small&&!a.end)ring(g,flame[1],r,.69,1.3);
  g.restore();
}
// 폭발할 때는 불길이 바깥부터 갈라지고, 안쪽 흰빛은 먼저 사그라져 적이 다시 보인다.
function petal(g,c,d,k){
  place(g,d,0,0,k);
  poly(g,c[0],[-15,9,-8,-7,11,-13,9,-6,29,-10,24,-4,40,-5,27,6,8,13,-10,12]);
  poly(g,c[1],[-13,5,-5,-6,6,-10,4,-4,24,-8,17,-2,36,-4,16,6,4,10]);
  poly(g,c[3],[-11,2,1,-5,0,-1,19,-5,11,0,31,-2,13,4,-6,6]);
  poly(g,c[4],[-9,1,4,-2,1,1,16,0,8,3,-5,4]);g.restore();
}
function blast(g,a,age,small){
  var t=sat(age/(a.big?.97:.71)),f=out(t*3.3),r=(a.big?65:49)*f;
  if(t>=1)return;
  var n=a.big?(small?9:13):(small?7:10),k=(1-t*t)*(a.big?1.09:.82);
  place(g,0,-3,0,1);g.globalAlpha*=1-ramp((t-.51)/.49);g.scale(1,a.big?.79:.62);
  ring(g,a.big?plasma[3]:flame[3],r*(1+.26*t),1,4*k+.1);
  for(var i=0;i<n;i++){
    place(g,0,0,tau*i/n+t*1.9,1);
    g.translate(r*(.51+.61*t),0);g.rotate(-.35+t*.49);
    petal(g,flame,0,k*(.87+.14*cos(5*i)));g.restore();
  }
  if(a.big&&!small)for(i=0;i<8;i++){
    place(g,0,0,tau*i/8-t*1.3,1);
    stroke(g,r*.4,0,r*1.23,0,11,7*k,plasma[1],plasma[3]);g.restore();
  }
  var core=(1-ramp((t-.09)/.47))*(13+r*.4);
  oval(g,0,0,core,core,hot);oval(g,0,0,core*.71,core*.71,white);g.restore();
}
function gather(g,a,f,small){
  var c=a.big?plasma:flame;
  if(f<=0)return;
  var r=45-35*f;
  place(g,0,-5-6*f,0,1);g.globalAlpha*=out(f*2);
  if(!small)for(var i=0;i<9;i++){
    place(g,0,0,i*tau/9+f,1);
    stroke(g,r,0,r+28-12*f,0,4,3.5,flame[1],hot);g.restore();
  }
  ring(g,c[3],r,.76,1.4);
  oval(g,0,0,r*.68,r*.68,flame[2]);oval(g,0,0,r*.51,r*.51,white);
  star(g,c[3],f*1.7);g.restore();
}
function strike(g,a,b,age,small){
  var k=1-ramp(age/(a.end?.39:a.big?.114:.19));if(!k)return;
  for(var i=0;i<b.blocks.length;i++){
    var z=b.blocks[i];stroke(g,z.x-6,z.y-8,z.x-6,z.y+7,-8,6*k,wine,hot);
  }
  for(i=0;i<b.hits.length;i++){
    var h=b.hits[i],u=Math.atan2(h.y-b.y,h.x-b.x),r=(a.end?1.31:b.main?.88:.67)*k;
    place(g,h.x,h.y,u+.26*(b.n%2?1:-1),r);
    poly(g,flame[0],[-6,-6,0,-11,1,-4,11,-8,7,-3,18,0,9,2,9,8,0,5,-4,10,-7,2]);
    poly(g,flame[2],[-4,-4,0,-8,0,-1,12,-3,7,0,15,1,4,2,5,6,-5,3]);
    star(g,b.n%2?flame[3]:hot,.76);g.restore();
  }
  if(!small)for(i=0;i<b.push.length;i++){
    var p=b.push[i],f=out(age/.17);
    stroke(g,p.x,p.y,p.x+p.dx*f,p.y+p.dy*f,5,8*k,flame[1],hot);
  }
}
X.kind('meteorbrace',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var still=v.calmN,small=M.compactCast(v),t=still?.42:v.gclk-a.at;
  var n=a.taps.length,b=a.taps[n-1],age=b&&!still?v.gclk-b.at:0;
  var x=a.end?b.x:w.x*16+8,y=a.end?b.y:w.y*16+6;
  var draw=ramp((t-a.drawAt)/(a.finish-a.drawAt)),s=a.s;
  var u=still?.35:sat(t/a.drawAt),turn=(a.big?2.6:2.1)*tau*u+1.2*draw;
  var radius=(a.big?56:49)*(.25+.75*out(u*1.38))*(1-draw);
  if(!p.L){
    place(g,x,y,0,1);
    heat(g,a,t,a.end?32+31*out(age/.36):radius,age,small);
    if(a.end&&!still)blast(g,a,age,small);
    g.restore();return;
  }
  if(!a.end){
    var pose=w.skp===a.pose&&a.pose;
    place(g,x,y-4+(pose?pose.oy:0),0,1);
    var phase=still?.2:!n?t/a.times[0]:(t-a.times[n-1])/(a.times[n]-a.times[n-1]);
    var thrust=.5+.5*cos(tau*sat(phase));
    place(g,6*s,0,0,.59+.19*thrust);g.scale(s,1);g.rotate(-.6+.42*thrust);
    gauntlet(g,flame,.63+.32*thrust,4*sin(17*t),small);g.restore();
    orbit(g,a,flame,turn+pi,radius,1-draw,t,small);
    if(a.big)orbit(g,a,plasma,turn*.87+pi,radius*.68,1-draw,t,small);
    gather(g,a,draw,small);g.restore();
  }else if(!still&&age<.4){
    var k=1-ramp(age/.4);
    place(g,x,y-4,0,k);
    stroke(g,-61,0,61,0,0,7,flame[3],white);
    if(a.big)stroke(g,0,-57,0,50,0,10,plasma[3],white);
    star(g,white,1.84);g.restore();
  }
  if(b&&!still)strike(g,a,b,age,small);
}});
M.solo.johnny={floor:1,delay:.11,span:.88,
  scene:function(g,p){
    var a=p.meteor,w=a&&a.source;if(!w||a.cut||a.end||w.gone||w.u.veil||w.u.dead)return;
    // 주먹을 내지를 때마다 손등의 불씨 하나가 솟는다.
    var b=a.taps[a.taps.length-1],k=b?1-ramp((p.t-a.times[b.n-1])/.17):0;
    place(g,p.x,p.y+6,0,1);
    for(var s=-1;s<=1;s+=2){
      place(g,5*s,0,1.13*s,.34+.22*k);g.scale(s,1);jet(g,flame,4*sin(p.t*13));g.restore();
    }
    g.restore();
  },
  draw:function(g,p,t,v){
    var a=p.meteor;if(!a||!a.end||!M.visibleCaster(v,a)||M.compactCast(v))return;
    var b=a.end;
    // 흩어진 껍질은 솟구쳤다가 바닥에서 한 번만 튄다. 밀려난 사람은 각자의 발에 붙은 화상만 데려간다.
    for(var i=0;i<11;i++){
      var q=sat(t*1.29-.027*i),r=i*tau/11+.23,d=24+44*out(q),up=q<.7?q*(.7-q)*230:(q-.7)*(1-q)*130;
      var x=b.x+cos(r)*d,y=b.y+7+sin(r)*d*.57;
      place(g,x,y-up,r+q*4,.38*(1-q*q));stone(g,i%3?flame:plasma,true);g.restore();
    }
  }
};
})(DS);
