// 까마귀가 닿으면 검은 불이 솟는다. 각성하면 한 타마다 달에 금이 가고 불탄 흙이 뒤집힌다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#0c091a',ash='#2f223c',stone='#625270',plum='#751437';
var red='#d31738',rose='#ff4351',fire='#ff9154',gold='#ffdb87',hot='#fff9da';
function read(c,events,i){
  var a=c.ember,e=events[i],v=c.V,b=M.readVolley(c,events,i,a.big&&fetters,null,'magic');
  if(!b)return;
  var id=e.ids&&e.ids[0],w=v.vu[id];
  if(w){
    a.target=id;b.x=w.x*16+8;b.y=w.y*16+6;
    if(e.last&&w.u.side!==c.u.side&&!w.gone){
      // 방패가 막은 피해, 실제로 깎인 게이지, 남은 두 상태는 각각 다르다.
      if(a.tags[id]!=null){w.snare.full=w.u.st.slow.t;a.links.push({id:id,slot:'snare'});}
      while(++i<events.length){
        var h=events[i];if(M.beatBoundary(h.t))break;
        if(h.id!==id)continue;
        if(h.t==='gauge'&&h.by===a.id&&h.v<0)a.drain=-h.v;
        if(h.t==='status'&&h.s==='burn'){
          var st=M.activeStatus(c,w,events,i,a.heat);if(!st)continue;
          M.clasp(c,w,'st','burn',brand);w.cinder.full=st.t;
          a.links.push({id:id,slot:'cinder'});
        }
      }
      M.wearLinked(c,a.links,null,plume);
    }
  }
  if(!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  if(!a.end){
    c.sfx(a.taps.length%2?'swoosh':'slash').shake(.12);
    if(!v.calmN)c.light(w.x,w.y,24,rose,.57,.2);
    return;
  }
  c.boom('nar_fire').shake(a.big?.46:.3).stop(a.big?.085:.06);
  if(v.calmN)return;
  c.light(w.x,w.y-.42,a.big?55:41,rose,.73,.55);
  if(M.compactCast(v))return;
  c.spray(w.x,w.y-.3,[ink,rose,fire,gold],a.big?18:12,-pi/2,1.34,{spd:82,up:33,grav:158,life:.74,size:2});
  if(a.big)c.flash(rose,.08).wash(plum,.08,.62);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('narutto',big),{guest:'narutto',tier:big?5:4,own:1,cancel:M.cancelCast,
    motion:big?'붉은 달 다섯 조각으로 발걸음 늦추기':'까마귀가 내리꽂혀 검은 불 붙이기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.85).castPose(rose).sfx('dark');
      var a=M.bindVolley(c,'ember',big,read);
      a.target=M.castTarget(c);a.links=[];a.drain=0;
      a.heat=c.S.eff.find(function(e){return e.s==='burn';}).p;
      if(!c.on&&!c.vis(c.cx,c.cy))return;
      M.windup(c,'sink',a.times[0],big?5:3);
      if(!c.calm)c.light(c.ux,c.uy-.5,27,rose,.53,a.times[0]);
      for(var j=0;j<2;j++)c.fx('emberfall',{L:j,a:a,dur:c.e.dur+1.4});
    }
  });
});
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h);}
// 불꽃의 검은 속은 붉은 가장자리보다 늦게 휘어지며 위로 풀린다.
function blaze(g,t){
  var k=3*sin(14*t),h=26+4*sin(17*t+1),f=2*cos(21*t);
  poly(g,fire,[-8,1,-10,-7,-7,-15+f,-6,-9,-3,-14,k-3,-h+6,k+2,-h,k+2,-h+8,5,-13,9,-17-f,8,-9,10,-6,7,1]);
  poly(g,rose,[-8,1,-9,-7,-7,-12+f,-6,-6,-2,-14,k-2,-h+6,k+1,-h+2,k+1,-h+8,5,-10,8,-14-f,7,-8,9,-6,7,1]);
  poly(g,ink,[-7,1,-8,-5,-6,-7,-5,-4,-2,-10,f-1,-h+11,k,-h+5,1,-12,5,-6,7,-10-f,7,-4,5,1]);
  poly(g,plum,[-5,0,-2,-6,-1,-3,2,-10+k,2,-4,5,-4,3,0]);
  box(g,rose,-3,-2,5,2);box(g,gold,1,-4,2,3);
  box(g,fire,k-2,-h-4-f,2,3);box(g,ink,k+3,-h+3,2,4);
}
function feather(g){
  poly(g,ink,[-3,0,-6,-6,-6,-14,-3,-21,0,-22,3,-30,6,-18,5,-13,3,-11,5,-11,4,-6,0,0]);
  poly(g,stone,[-5,-8,-5,-14,-2,-20,1,-21,3,-27,1,-15]);
  poly(g,plum,[-2,-1,1,-16,5,-19,4,-14,1,-10,4,-10,2,-4]);
  poly(g,rose,[-3,3,-1,-12,3,-23,0,-10,-2,3]);
  box(g,gold,-2,-3,1,5);
}
function wing(g,lift,near){
  place(g,-1,0,-.52+1.11*lift,near?1:.79);
  g.scale(-1,1);
  poly(g,fire,[-2,-4,6,-18,14,-20,28,-18,36,-22,31,-14,25,-12,28,-11,16,-6,6,1]);
  poly(g,ink,[-2,-3,7,-17,14,-19,28,-17,34,-20,30,-14,21,-12,27,-11,20,-8,16,-7,14,-3,4,2]);
  poly(g,near?stone:plum,[1,-5,8,-16,15,-18,28,-16,16,-14,9,-9]);
  for(var i=0;i<4;i++){
    place(g,5+3*i,-3-3*i,1.86-.13*i,.51+.09*i);
    feather(g);g.restore();
  }
  poly(g,ink,[-2,-2,6,-14,16,-13,11,-9,16,-10,8,0,2,1]);
  poly(g,rose,[0,-3,7,-12,14,-13,8,-10]);g.restore();
}
function raven(g,q,s){
  g.scale(s,1);
  var beat=.5+.5*cos(q*2*pi);
  wing(g,.91-beat*.68,false);
  poly(g,ink,[-3,-5,-17,2,-22,1,-17,6,-8,5,-2,8,6,6,11,1,17,1,14,-6,8,-10,3,-9]);
  poly(g,stone,[3,-7,8,-9,13,-6,9,-6]);poly(g,plum,[-8,4,4,6,10,2,3,7]);
  poly(g,fire,[11,-5,17,-5,21,-2,20,1,17,-1,11,0]);
  poly(g,ink,[11,-3,17,-4,20,-1,16,-2,11,0]);
  box(g,rose,7,-6,5,3);box(g,hot,8,-5,2,2);
  wing(g,beat,true);
}
// 달의 그림자가 오른쪽으로 지나가며 매 타격마다 새로운 금이 열린다.
function moon(g,a,t,k,small){
  var n=a.taps.length;
  oval(g,0,0,23,23,ink);oval(g,0,0,21.5,21.5,gold);oval(g,0,0,20.5,20.5,fire);
  oval(g,0,-1,20,19.5,red);oval(g,4,-3,16,16,plum);
  poly(g,rose,[-19,4,-16,4,-16,9,-12,9,-12,12,-8,12,-8,15,5,15,5,17,-7,17,-13,14,-17,10]);
  poly(g,red,[-9,-11,-7,-15,-2,-15,-2,-18,6,-18,6,-16,1,-16,1,-12,-5,-12,-5,-10]);
  var dx=-7+13*sat(t/a.times[a.times.length-1]);
  oval(g,dx,-3,13,14,ink);oval(g,dx+2,-5,10,10,ash);
  for(var i=0;i<n;i++){
    place(g,0,0,i*2*pi/5+.46,1);
    poly(g,ink,[-2,-2,9,-4,12,-1,26,-6,16,1,12,1,13,5,7,0,1,2]);
    poly(g,i===n-1?hot:rose,[0,-1,9,-3,12,0,24,-5,12,1,8,-1,1,1]);g.restore();
  }
  if(!small)for(i=-1;i<=1;i+=2){
    var x=i*(14+6*sin(t*5)),y=i*10;
    box(g,ink,x-17,y,31,3);box(g,red,x-11,y+2,24,2);box(g,fire,x-16,y+1,15,1);
  }
  box(g,gold,-1,-1,3+k,3+k);
}
// 갈라진 판마다 다른 방향으로 돌이 솟는다. 번진 자국은 맞은 곳에 두고 몸의 불씨만 따라간다.
function ground(g,a,t,small){
  for(var i=0;i<a.taps.length;i++){
    var b=a.taps[i];if(!b.hits.length)continue;
    var d=t==null?.23:t-b.at,q=out(d/.25),last=b===a.end;
    var fade=a.end&&t!=null?1-ramp((t-a.end.at-.55)/.77):1;
    place(g,b.x,b.y+8,0,a.big?(last?1.21:.91):1);g.globalAlpha*=fade;
    if(last||!i){
      oval(g,0,0,30*q,10*q,ink);oval(g,0,0,27*q,8*q,plum);
      oval(g,0,0,21*q,6*q,red);oval(g,0,0,14*q,4*q,ink);
    }
    for(var j=0;j<(last?6:1);j++){
      var r=last?pi*j/3+.13:2.4*i+.48;
      place(g,cos(r)*17*q,sin(r)*7*q,r,q);
      poly(g,ink,[-10,-2,1,-4,8,-2,23,-6,9,1,4,1,-4,4,-13,1]);
      poly(g,rose,[-11,0,1,-3,8,-1,19,-4,8,0,2,-1]);
      poly(g,gold,[-8,0,1,-2,6,-1,1,-1]);g.restore();
    }
    if(a.big&&!last&&(!small||i<2)){
      var side=i%2?1:-1,lift=(1-ramp((d-.36)/1.18))*q;
      place(g,side*(18+i*4),-7+i*2,side*(.46-.22*lift),.9);
      g.scale(side,lift);
      poly(g,ink,[-10,2,-6,-12,0,-15,4,-33,9,-29,13,-17,9,-5,3,2]);
      poly(g,stone,[-8,1,-5,-11,1,-14,4,-30,7,-24,4,-8]);
      poly(g,plum,[4,-9,8,-26,11,-18,8,-6,1,0]);
      poly(g,fire,[-7,-2,3,-12,6,-23,5,-11,1,-9,8,-10]);
      g.restore();
    }
    g.restore();
  }
}
// 화면 맨 위에서 싸울 때는 달을 옆으로 옮겨 표적까지 가리지 않게 한다.
function sky(v,a,x,y){
  var lo=v.cam.x+25,hi=v.cam.x+v.W/v.k-25,top=v.cam.y+25;
  var mx=(x+a.x)*.5,my=Math.max(top,Math.min(a.y,y)-36);
  if(y-my<25)mx=x+(hi-x>x-lo?38:-38);
  return {x:Math.max(lo,Math.min(hi,mx)),y:my};
}
function fall(g,v,a,n,x,y,t,u,k,small){
  var m=sky(v,a,x,y),mx=m.x,my=m.y+4*(1-u);
  place(g,mx,my,0,.39+.57*out(u)+.085*k);moon(g,a,t,k,small);g.restore();
  // 이미 떨어진 조각은 몸의 불꽃으로 바뀐다. 다음 조각은 새로 움직인 적에게 기울인다.
  var start=n?a.times[n-1]:0,q=v.calmN?.6:sat((t-start)/(a.times[n]-start));
  var sway=!v.calmN&&n%2?-1:1,r=q*q,dx=x-mx,dy=y-my;
  var px=mx+dx*r+sway*17*sin(pi*q),py=my+dy*r-7*sin(pi*q);
  stroke(g,mx,my,px,py,-sway*14,9,plum,rose);
  place(g,px,py,Math.atan2(dy,dx)-pi/2+.53*sway*(1-r),.62+.46*q);
  poly(g,fire,[-7,-10,-4,-19,4,-23,4,-16,8,-9,2,2,-1,8,-4,0]);
  poly(g,ink,[-6,-10,-3,-16,3,-21,3,-15,7,-9,1,2,-1,6]);
  poly(g,rose,[-4,-10,0,-15,2,-11,0,2]);
  box(g,hot,-2,-7,2,5);g.restore();
}
function dive(g,a,x,y,q){
  var s=a.s,dx=x-a.x,dy=y-a.y,h=26*sin(q*pi),px=a.x+q*dx,py=a.y-9+q*(dy+9)-h;
  stroke(g,a.x,a.y-9,px,py,-s*24*q*q,9,plum,rose);
  place(g,px,py,Math.atan2(dy+9-26*pi*cos(pi*q),Math.abs(dx)+30)*s,.55+.46*sin(pi*q));
  raven(g,q,s);g.restore();
}
function impact(g,b,k,side){
  if(b.blocks.length&&!b.hits.length){
    stroke(g,b.x-8*side,b.y-10,b.x-8*side,b.y+10,-6*side,7,stone,hot);return;
  }
  if(!b.hits.length)return;
  place(g,b.x,b.y,.52*side,k);
  poly(g,rose,[-28,0,-7,-4,-5,-16,2,-7,14,-11,7,-1,17,8,5,6,-2,20,-6,4]);
  poly(g,hot,[-22,0,-5,-2,0,-19,3,-4,13,3,4,2,-1,14,-3,4]);
  g.restore();
}
function flare(g,a,b,d,t,small){
  var fade=1-ramp((d-.48)/.72);
  if(!b.hits.length||!fade)return;
  var z=out(d/.17),r=z*(a.big?26:20),high=(a.big?1.42:1.16)*(1-ramp((d-.22)/.76)*.62);
  place(g,b.x,b.y+8,0,1);g.globalAlpha*=fade;
  for(var j=-1;j<2;j+=2){
    if(a.big){
      // 솟구친 두 줄기 사이로 금이 벌어지고 몸을 죄던 돌은 바깥쪽으로 넘어간다.
      var roll=ramp((d-.16)/.61);
      place(g,j*(r-9*roll),0,j*(.13-.61*roll),z*high*(1.48-.43*roll));
      g.scale(j,1);blaze(g,t+j*.22);g.restore();
      place(g,j*(r*.61+12*roll),0,j*(.14+1.21*roll),z*(1.17-.52*roll));
      g.scale(j,1);
      poly(g,ink,[-9,2,-8,-11,-4,-12,-6,-18,2,-29,2,-23,8,-31,7,-14,11,-6,6,2]);
      poly(g,stone,[-7,0,-7,-10,-2,-12,-5,-18,1,-26,-1,-17,3,-14]);
      poly(g,plum,[-1,-2,4,-12,2,-16,7,-25,6,-14,9,-5,4,0]);
      poly(g,rose,[-7,0,0,-11,-3,-17,5,-23,0,-17,4,-11]);
      poly(g,gold,[-6,-1,0,-10,1,-9]);g.restore();
    }else{
      place(g,j*r,0,j*.47,z*high);g.scale(j,1);blaze(g,t+j*.22);g.restore();
    }
    if(!small&&!a.big){
      place(g,j*r*.56,0,j*.12,high*(.53+.38*z));blaze(g,t+j);g.restore();
    }
  }
  if(small){g.restore();return;}
  // 검은 깃은 위로 퍼지고, 발밑에 남은 불똥은 실제로 사라진 게이지만큼 위로 튄다.
  var f=sat(d/.88),p=out(1.75*f);
  if(!a.big&&f<1)for(var i=0;i<7;i++){
    var an=(i-3)*.52,rad=36*p;
    place(g,rad*sin(an),12*f*f-rad*cos(an),an+.88*f,(1-f)*(.6+.12*(i%2)));
    feather(g);g.restore();
  }
  for(i=0;i<6;i++){
    var e=sat((d-.025*i)/.67);
    if(!a.drain||!e||e===1)continue;
    box(g,i%2?hot:rose,(i-2.5)*7*e,-8-(10+a.drain*.4)*sin(pi*e),2,3);
  }
  g.restore();
}
X.kind('emberfall',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a),foe=v.vu[a.target];if(!w||!foe||foe.u.veil)return;
  var small=M.compactCast(v),still=v.calmN,n=a.taps.length,b=a.taps[n-1];
  if(!p.L){ground(g,a,still?null:v.gclk,small);return;}
  var t=still?.18:v.gclk-a.at,d=b?(still?.21:v.gclk-b.at):0;
  var x=foe.x*16+8,y=foe.y*16+6,u=sat(t/a.times[0]),k=b&&!still?1-ramp(d/.23):0;
  if(!a.end){
    if(foe.gone||foe.u.dead)return;
    if(a.big)fall(g,v,a,n,x,y,t,u,k,small);
    else dive(g,a,x,y,u);
  }
  if(!b)return;
  if(k)impact(g,b,k*(a.end?1.4:.84),n%2?a.s:-a.s);
  if(a.end)flare(g,a,b,d,t,small);
  else if(!still&&b.hits.length){
    place(g,b.x+(n%2?1:-1)*10,b.y+6,.36*(n%2?1:-1),.82*(1-ramp(d/.31)));blaze(g,t);g.restore();
  }
}});
// 각자 발을 옮길 때와 때리거나 맞을 때 휘는 방향을 달리한다. 남은 시간은 전투가 잰다.
function gait(w,v,pose,step){
  if(v.calmN)return {t:0,walk:0,jab:0,hit:0};
  return {t:v.gclk,walk:step===1?1:step===2?-1:0,
    jab:w.lunge?sin(pi*sat(w.lunge.t)):pose==='atk'?1:0,
    hit:w.hit?sin(pi*sat(w.hit.t)):pose==='hit'?1:0};
}
function brand(g,a,w,v,front,name,pose,step){
  var m=gait(w,v,pose,step);
  place(g,-5-m.jab+m.walk,-.4+m.hit,-.24+.17*m.walk-.38*m.jab+.33*m.hit,(a.big?.59:.52)+.12*m.hit);
  g.globalAlpha*=ramp(4*w.u.st.burn.t/w.cinder.full);
  blaze(g,m.t);g.restore();
}
function fetters(g,a,w,v,front,name,pose,step){
  var m=gait(w,v,pose,step);
  g.globalAlpha*=ramp(4*w.u.st.slow.t/w.snare.full);
  for(var j=-1;j<2;j+=2){
    place(g,j*(4+1.3*m.walk)+1.4*m.jab,-1+j*m.walk-1.8*m.hit,.4*j-.46*m.jab,.42);
    poly(g,ink,[-10,-3,-6,-6,6,-6,10,-2,7,4,-6,5]);
    poly(g,stone,[-8,-3,-6,-5,7,-5,5,0,-5,2]);
    box(g,gold,-5,-3,11,2);g.restore();
  }
  stroke(g,-5,-1,6,-1,5-2*m.hit,2,ink,rose);
}
function plume(g,a,w,v,front,name,pose,step){
  var m=gait(w,v,pose,step);
  if(!front){
    place(g,-4,-5+m.walk,-.87+.22*m.walk-.41*m.jab+.37*m.hit,.38);
    feather(g);if(a.big){g.rotate(-.53);feather(g);}g.restore();return;
  }
  var h=M.wrist(a,name,v.calmN?'':pose);
  place(g,h.x+1+m.walk+2*m.jab,h.y+m.hit,.26+h.angle+.23*m.walk+1.29*m.jab-.68*m.hit,.33*h.z);
  blaze(g,m.t);g.restore();
}
M.solo.narutto={floor:1,delay:.025,span:.9,
  scene:function(g,p){
    var a=p.ember;if(!a||a.cut||a.end||a.source.gone||a.source.u.dead||a.source.u.veil)return;
    var r=5+4*p.pulse;
    stroke(g,p.x-r,p.y-6,p.x+r,p.y-6,3,4,ink,rose);
  },
  draw:function(g,p,t,v){
    var a=p.ember;if(!a||!a.end||!a.end.hits.length||M.compactCast(v)||!M.visibleCaster(v,a))return;
    var b=a.end,m=sky(v,a,b.x,b.y),mx=m.x,my=m.y;
    // 다섯 갈래로 깨진 달이 불탄 땅으로 떨어진 뒤 가장자리부터 식는다.
    for(var i=0;i<5;i++){
      var r=i*2*pi/5+.46,f=sat(1.35*t-.07*i),d=3+out(f*3)*30;
      var x=mx+(b.x-mx)*f+cos(r)*d,y=my+(b.y+6-my)*f*f+sin(r)*d*(1-f)*.53;
      stroke(g,mx,my,x,y,13*sin(r),8*(1-f),plum,rose);
      place(g,x,y,r+.8*f,1-f*f);
      poly(g,ink,[0,0,18,-13,23,-5,22,6,17,12]);
      poly(g,rose,[2,0,18,-11,21,-5,20,5,17,10]);
      poly(g,plum,[3,0,16,-9,18,1,15,8]);poly(g,gold,[18,-11,22,-5,20,5,19,-4]);
      poly(g,ink,[5,0,12,-4,10,-1,16,2,11,1,8,4]);g.restore();
    }
  }
};
})(DS);
