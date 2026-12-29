// 머리띠의 두 끝이 다른 궤도로 돌다 맞물린다. 달과 하트는 원래의 큰 그림을 그대로 쓴다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,poly=P.poly,oval=P.oval,stroke=P.stroke,place=P.place;
var out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat,cos=Math.cos,sin=Math.sin,pi=Math.PI;
var ink='#341b47',wine='#972453',ruby='#f03c79',rose='#ff83a5',pearl='#fff4ec';
var bronze='#99482f',warm='#faad40',gold='#ffdc65',silk='#fffcab',dusk='#293473',dawn='#a1faff';

function beat(c,ev,i){
  var a=c.motionState,v=c.V,e=ev[i],b=M.readFlock(c,ev,i,knot);
  if(!b||!M.visibleCaster(v,a))return;
  if(!b.hits.length){
    if(b.guards.length&&e.t==='beat')c.sfx('qi');
    return;
  }
  if(e.last){
    M.flockCenter(a,v,b);
    c.boom('ward').shake(a.big?.4:.26).stop(a.big?.08:.06);
    if(!v.calmN&&a.x!=null){
      c.flash(pearl,a.big?.1:.07).light((a.x-8)/16,(a.y-7)/16,44,rose,.8,.5);
      if(a.big&&!M.compactCast(v))c.wash(rose,.1,.8);
    }
  }else if(e.t==='beat')c.sfx('slash').shake(.1);
  else if(a.beats.length===1)c.sfx('whirl');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('sera',big),{guest:'sera',own:1,tier:big?5:4,
    motion:big?'보름달 아래 두 쪽을 포개 치유의 매듭 풀기':'휘어진 머리띠를 거두며 손목에 매듭 짓기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.35).castPose(gold).sfx('charge');
      var a=M.bindFlock(c,'clasp',big,beat,'wi_guest_sera');
      a.face=c.cx===c.ux?(c.u.face<0?-1:1):c.cx<c.ux?-1:1;
      a.moon={r:big?42:28,sz:big?1:.72,full:big,dur:big?1.48:1.08};
      a.beam={w:big?16:10,dur:big?.69:.52};
      a.heart={r:big?32:24,sd:(c.ux*3+c.uy)%97,dur:big?.72:.6};
      c.at(a.span-(big?.97:.61),function(){if(M.visibleCaster(c.V,a))c.sfx('holy');});
    },cancel:M.cancelCast
  });
});
// 모서리가 한 번 꺾인 천. 손잡이의 안쪽이 드러나는 선과 겉감의 색을 나눈다.
function ribbon(g,x,y,r,z,long,blue){
  place(g,x,y,r,z);g.scale(long,1);
  poly(g,ink,[1,-2,-4,-1,-7,-3,-14,-2,-11,0,-14,3,-7,2,-4,3,1,1]);
  poly(g,blue?dusk:wine,[0,-1,-4,0,-7,-2,-12,-1,-10,0,-12,2,-7,1,-4,2,0,1]);
  poly(g,blue?dawn:rose,[-1,0,-5,0,-7,-2,-12,-1,-7,-1,-4,1]);
  g.restore();
}
// 실제로 공격이 약해진 손만 단단히 묶는다. 앞으로 뻗는 동안 천이 당겨지고 피격되면 접힌다.
function knot(g,a,w,v,front,name,pose,step){
  var calm=v.calmN,h=M.wrist(w.smudge,name,calm?'':pose);
  var pull=!calm&&w.lunge?sin(pi*sat(w.lunge.t)):0;
  var hit=!calm&&w.hit?sin(pi*sat(w.hit.t)):0;
  var walk=calm?0:step===1?1:step===2?-1:0;
  place(g,h.x+1,h.y+.3*walk,h.angle-.31*pull+.16*walk,.79*h.z);
  var len=.65+.65*pull-.27*hit;
  ribbon(g,-1,0,-.57+.46*pull-.33*hit+.18*walk,.92,len,false);
  if(a.big)ribbon(g,-1,0,.37-.26*pull+.3*hit+.12*walk,.76,len,true);
  if(pull>.08)stroke(g,1,-2,-10-8*pull,4,-5,2.5*pull,ruby,pearl);
  poly(g,ink,[-3,-1,-1,-3,2,-3,4,0,1,3,-2,3]);
  poly(g,warm,[-2,-1,1,-2,3,0,0,2,-2,1]);oval(g,0,0,1.3,1.5,ruby);
  g.fillStyle=pearl;g.fillRect(-1,-1,1,1);g.restore();
}
// 두 반쪽의 안쪽 면이 보이도록 기울이고, 가장 빠를 때 끝에서만 잔상을 뽑는다.
function pin(g,x,y,r,z,blue,trail){
  place(g,x,y,r,z);
  if(trail){
    stroke(g,5,0,-30,-5,10,7,blue?dusk:wine,blue?dawn:rose);
    stroke(g,-1,1,-26,2,6,3.5,blue?dawn:gold,pearl);
  }
  stroke(g,-15,-5,14,-9,18,7,blue?dawn:gold,pearl);
  poly(g,ink,[-16,-5,-6,-2,1,-2,6,-6,14,-9,10,-2,3,4,-4,5,-12,2]);
  poly(g,bronze,[-14,-4,-7,-1,1,-1,7,-5,12,-7,9,-2,3,3,-4,4,-11,1]);
  poly(g,gold,[-14,-4,-6,-1,1,-1,6,-5,13,-8,7,-1,2,1,-6,2,-11,0]);
  poly(g,silk,[-12,-3,-4,0,2,-1,11,-7,3,0,-5,1]);
  poly(g,ink,[-4,-1,0,-6,5,-2,2,4,-1,6]);
  poly(g,blue?dusk:wine,[-3,-1,0,-5,4,-2,0,5]);
  poly(g,blue?dawn:rose,[-3,-1,0,-5,3,-2,0,1]);g.fillStyle=pearl;g.fillRect(-1,-3,2,2);
  g.restore();
}
X.kind('claspGround',{L:0,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a),b=a.beats[a.beats.length-1];
  if(!w||a.end&&!a.end.hits.length)return;
  var t=v.calmN?a.span:v.gclk-a.at,d=a.end?v.gclk-a.end.at:0;
  var x=w.x*16+8,y=w.y*16+14;
  g.save();g.globalAlpha*=1-ramp((d-.14)/.46);
  oval(g,x,y,7+5*out(t/.25),2.4,'rgba(29,17,56,.54)');
  stroke(g,x-12,y,x+12,y,5,2.3,ruby,silk);
  var start=a.span-(a.big?.97:.61);
  if(t>start){
    var phase=v.calmN?.53:(t-start)/a.moon.dur;
    if(phase<1)X.KINDS.sera_girl.draw(g,a.moon,phase,time,v,x-a.face*6,y-6);
  }
  g.restore();
  if(!b||M.compactCast(v))return;
  var r=out((v.gclk-b.at)/.22);
  if(r<1)for(var i=0;i<b.hits.length;i++){
    var q=b.hits[i];g.save();g.globalAlpha*=1-r;
    stroke(g,q.x-9-7*r,q.y+7,q.x+9+7*r,q.y+7,7,4,wine,rose);g.restore();
  }
}});
// 두 갈래가 팔자를 그리다 마지막 박자에 한 점으로 모인다.
function swing(g,a,w,t,vCalm){
  var f=t/a.span,turn=(a.big?3:2)*pi*f,reach=out(t/.19);
  var start=w.x*16+8,y=w.y*16+2,dx=a.x-start,dy=a.y-y;
  var x=start+reach*dx,cy=y+reach*dy;
  var radius=(9+25*reach)*(1-ramp((f-.81)/.19));
  for(var j=0;j<=(a.big?1:0);j++){
    var u=turn+(j?pi:0),s=j?-1:1,h=cos(u),k=sin(u);
    pin(g,x+a.face*radius*h,cy+radius*(.55*k*h*s+.33*k)-6*(1-reach),
        a.face*(u+.4)-.36,(a.big?.96:1.08)+.17*k,j,!vCalm&&t>.04);
  }
}
X.kind('wi_guest_sera',{L:1,draw:function(g,p,f,time,v,x,y){
  // 조각 미리보기에는 시전자와 대상이 없으므로 같은 머리띠를 방향에 맞춰 돌린다.
  if(!p.a){
    var angle=Math.atan2(p.dy,p.dx)+(p.still?.44:f)*pi*2;
    pin(g,x,y,angle,1,false,!p.lean&&!p.still);
    if(p.up)pin(g,x,y,angle+pi,.85,true,false);
    return;
  }
  var a=p.a,b=a.beats[a.beats.length-1],w=M.visibleCaster(v,a),small=M.compactCast(v);
  if(a.cut||v.sim.result||!w&&!a.end)return;
  if((!a.end||a.x==null)&&!M.flockCenter(a,v,b))return;
  var t=v.calmN?a.span*.65:v.gclk-a.at,d=a.end?(v.calmN?.14:v.gclk-b.at):0;
  if(w&&!a.end)swing(g,a,w,t,v.calmN);
  if(!b||v.calmN&&!a.end)return;
  var i,q,r=v.calmN?.35:sat((v.gclk-b.at)/.18);
  if(r<1)for(i=0;i<b.hits.length+b.guards.length;i++){
    var shield=i>=b.hits.length;q=shield?b.guards[i-b.hits.length]:b.hits[i];
    var s=(i+a.beats.length)%2?1:-1;
    g.save();g.globalAlpha*=1-r;
    stroke(g,q.x-s*9,q.y+7,q.x+s*(10+9*r),q.y-7,s*8,6,shield?dawn:ruby,pearl);g.restore();
  }
  if(a.end&&!b.hits.length)return;
  var fire=a.end?d+.15:t-a.span+.15;
  if(w&&fire>0&&fire<a.beam.dur){
    a.beam.x1=(a.x-8)/16;a.beam.y1=(a.y-2)/16;
    g.save();X.KINDS.sera_beam.draw(g,a.beam,fire/a.beam.dur,time,v,w.x*16+8+a.face*7,w.y*16-(a.big?67:45));g.restore();
  }
  if(!a.end)return;
  if(d<a.heart.dur){
    a.heart.n=small?2:a.big?8:5;
    g.save();X.KINDS.sera_love.draw(g,a.heart,d/a.heart.dur,time,v,a.x,a.y);g.restore();
  }
  if(!a.heals.length)return;
  var z=out((d-.03)/.5);
  for(i=0;i<a.heals.length;i++){
    var h=v.vu[a.heals[i]];if(!h||h.gone||h.u.dead||h.u.veil)continue;
    var x=h.x*16+8,y=h.y*16+7;
    g.save();g.globalAlpha*=1-ramp((d-.5)/.27);
    if(!small)stroke(g,a.x,a.y,x,y,-24,6*sin(pi*z),wine,rose);
    for(var j=-1;j<=1;j+=2)ribbon(g,x+j*6,y+4-5*z,j*(.9-.56*z)+(j>0?pi:0),z,.97,j<0);
    g.restore();
  }
}});
// 회복이 끝난 뒤 길게 늘어진 두 자락이 바닥에 반사되어 안쪽으로 접힌다.
M.solo.sera={floor:1,delay:.06,span:.76,draw:function(g,p,t,v){
  var a=p.clasp;if(!a||a.cut||!a.end||!a.end.hits.length||v.sim.result)return;
  for(var s=-1;s<=1;s+=2){
    var x=a.x+s*(14+32*sin(pi*t)),y=a.y+5-12*sin(pi*t)+12*t;
    stroke(g,a.x,a.y+4,x,y,32*sin(t*pi),9,s<0?dusk:wine,s<0?dawn:rose);
    ribbon(g,x,y,s*(2*t-1)+(s>0?pi:0),1.65,1-t*.78,s<0);
  }
}};
})(DS);
