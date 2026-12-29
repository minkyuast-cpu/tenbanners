// 손목의 두 날이 벌어지며 빛을 뽑아낸다. 각성하면 위아래로 날아간 집광판이 열 번째에 맞물린다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#130f25',iron='#363556',steel='#8591ad',wine='#75152b',red='#d42c31',coral='#ff7351';
var brass='#c66b21',gold='#ffca3a',hot='#fff2a2',navy='#132875',blue='#156be2',ice='#2deaff',pale='#bdffff',white='#fffff6';
function read(c,ev,i){
  var a=c.flux,e=ev[i],v=c.V,b=M.readVolley(c,ev,i,null,sight);
  if(!b)return;
  if(e.last){
    // 별개의 두 상태다. 보호막이 피해를 다 받아도 실제로 남은 화상이나 표식은 붙인다.
    for(var j=0;j<a.marks.length;j++){
      var id=a.marks[j].id,z=v.vu[id];z.seam.full=z.u.st.mark.t;
      a.links.push({id:id,slot:'seam'});
    }
    while(++i<ev.length){
      var h=ev[i];if(M.beatBoundary(h.t))break;
      if(h.t!=='status'||h.s!=='burn'||!e.ids||e.ids.indexOf(h.id)<0)continue;
      var w=v.vu[h.id];if(!w||w.gone||w.u.side===c.u.side)continue;
      var st=M.activeStatus(c,w,ev,i,a.heat);if(!st)continue;
      M.clasp(c,w,'st','burn',slag);w.cinder.full=st.t;a.links.push({id:h.id,slot:'cinder'});
    }
    M.wearLinked(c,a.links,null,sleeve);
  }
  if(!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  var x=a.x/16-.5,y=a.y/16-.5;
  if(!e.last){
    c.sfx('hf_laser').shake(a.big?.1:.14);
    if(!v.calmN)c.light(x,y,28,ice,.65,.21);
    return;
  }
  c.boom('thunder').shake(a.big?.45:.3).stop(a.big?.09:.06);
  if(v.calmN)return;
  c.light(x,y,a.big?60:44,ice,.85,.54);
  c.fx('shock',{x:x,y:y,r0:5,r:a.big?54:38,w:4,c:ice,dust:brass,dur:.52});
  if(M.compactCast(v))return;
  c.flash(white,a.big?.1:.07).streak(a.big?12:6,a.angle,ice,.4,.25);
  c.fx('crack',{x:x,y:y+.3,r:a.big?42:28,n:a.big?11:8,c:ice,dur:2.4});
  c.burst(x,y,[hot,ice,coral],a.big?22:14,{spd:117,up:70,grav:180,life:.66,size:2.8});
  if(a.big)c.wash(ice,.1,.7);
  c.at(.08,function(){if(M.visibleCaster(v,a))c.boom('boom');});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('toni',big),{guest:'toni',tier:big?5:4,own:1,cancel:M.cancelCast,
    motion:big?'두 날개로 빛을 모아 열 번째에 터뜨리기':'손바닥을 펴고 빛줄기 네 번 쏘기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.42).castPose(ice).sfx('charge');
      var a=M.bindVolley(c,'flux',big,read),pt=M.diamondCenter(c,a.tiles);
      a.angle=Math.atan2(pt.y-a.y,pt.x-a.x);a.x=pt.x;a.y=pt.y;a.links=[];
      a.times=a.times.map(function(t){return t+c.e.fall;});
      a.heat=c.S.eff.find(function(z){return z.s==='burn';}).p;
      a.weak=c.u._wiS===c.e.sk&&c.u._wiK<1;
      if(!c.on&&!a.tiles.some(function(z){return c.vis(z[0],z[1]);}))return;
      M.windup(c,'rise',c.e.dur,big?9:6);a.pose=c.windup;
      c.at(.29,function(){if(!a.end&&M.visibleCaster(c.V,a))c.sfx('swoosh');});
      for(var j=0;j<2;j++)c.fx('fluxcradle',{a:a,L:j,dur:c.e.dur+1.02});
    }
  });
});
function box(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
function glint(g,x,y,z,c){
  place(g,x,y,0,z);
  poly(g,c,[0,-14,2,-2,12,0,2,2,0,14,-2,2,-12,0,-2,-2]);
  poly(g,white,[0,-9,1,-1,8,0,1,1,0,9,-1,1,-8,0,-1,-1]);g.restore();
}
// 위아래로 갈라지는 날. 바깥쪽 붉은 판 아래에 금빛 레일과 빛을 모으는 유리가 따로 미끄러진다.
function vane(g,k,weak,small){
  poly(g,ink,[-18,-5,-8,-9,3,-8,17,-3,13,2,-8,5,-14,3]);
  poly(g,wine,[-16,-5,-8,-8,3,-7,15,-3,12,1,-8,3,-13,2]);
  poly(g,red,[-15,-5,-7,-8,3,-7,12,-4,0,-3,-8,0]);
  poly(g,coral,[-15,-5,-7,-8,3,-7,-6,-6,-9,-4]);
  poly(g,gold,[-8,-8,-5,-8,1,-3,-3,-2]);
  poly(g,hot,[3,-7,12,-4,6,-4]);
  oval(g,-11,-2,2.8,2.8,ink);oval(g,-11,-2,1.6,1.6,steel);
  if(!small)for(var j=0;j<3;j++)stroke(g,2+3*j,-4,3+3*j,0,0,2.2,ink,wine);
  g.translate(6*k,1+k);
  poly(g,ink,[-7,-2,15,-3,21,0,14,4,-7,3]);
  poly(g,brass,[-6,-1,15,-2,19,0,14,3,-6,2]);
  poly(g,gold,[-5,-1,15,-2,18,0,-5,1]);
  poly(g,hot,[4,-1,14,-2,17,0]);
  poly(g,navy,[0,1,16,0,12,5,2,5]);
  poly(g,weak?coral:ice,[2,2,14,1,11,4,3,4]);
  box(g,white,5,2,weak?2:6,1);
}
function palm(g,k,open,weak,small){
  poly(g,ink,[-17,-6,-5,-9,6,-7,11,-3,11,5,5,8,-17,6]);
  box(g,wine,-15,-5,16,10);box(g,red,-15,-4,13,5);box(g,coral,-14,-4,8,1);
  box(g,iron,-11,-6,4,12);box(g,gold,-11,-6,3,10);box(g,hot,-11,-5,2,4);
  for(var i=0;i<4;i++){
    place(g,3,i*4-6,(i-1.5)*(.52+.42*open),1);
    var d=i===3?7:10;
    box(g,ink,0,-3,d+4,6);box(g,brass,1,-2,d+2,4);
    box(g,gold,1,-2,d,2);box(g,wine,6,-2,2,4);g.restore();
  }
  place(g,-3,4,1.14+.26*open,1);
  box(g,ink,0,-3,11,6);box(g,red,1,-2,9,4);box(g,gold,6,-2,4,3);g.restore();
  oval(g,3,0,7,9,ink);oval(g,3,0,6,8,steel);oval(g,3,0,5,7,navy);
  oval(g,4,0,3+2*k,4+3*k,weak?coral:ice);oval(g,5,0,2+k,3+2*k,white);
  if(!small)glint(g,5,0,.37+.54*k,pale);
}
function move(w,v,pose,step){
  if(v.calmN)return {walk:0,jab:0,hit:0,t:0};
  return {walk:step===1?1:step===2?-1:0,jab:w.lunge?sin(pi*sat(w.lunge.t)):pose==='atk'?1:0,
    hit:w.hit?sin(pi*sat(w.hit.t)):pose==='hit'?1:0,t:v.gclk};
}
function sleeve(g,a,w,v,front,name,pose,step){
  var m=move(w,v,pose,step),h=M.wrist(a,name,v.calmN?'':pose),small=M.compact(v);
  if(!front){
    if(!a.big)return;
    place(g,-4-1.4*m.jab,-6+m.walk+m.hit,-2.44+.2*m.walk+.72*m.jab-.54*m.hit,.43*h.z);
    vane(g,.5+.5*m.jab,a.weak,small);g.restore();return;
  }
  var angle=w.lunge?Math.atan2(w.lunge.dy,Math.abs(w.lunge.dx)):0;
  place(g,h.x+1+1.5*m.jab-m.hit,h.y+.71*m.walk+m.hit,
    (-.36+h.angle+.22*m.walk)*(1-m.jab)+angle*m.jab-.96*m.hit,.39*h.z);
  palm(g,.41+.4*m.jab+.1*sin(9*m.t),m.jab,a.weak,small);
  if(m.jab)stroke(g,6,0,6+28*m.jab,0,1,6*m.jab,blue,pale);
  g.restore();
}
function slag(g,a,w,v,front,name,pose,step){
  var m=move(w,v,pose,step),f=sin(16*m.t);
  place(g,-3-m.jab+.8*m.walk,-1+m.hit,.18*m.walk-.33*m.jab+.42*m.hit,.46+.13*m.hit);
  g.globalAlpha*=ramp(4*w.u.st.burn.t/w.cinder.full);
  poly(g,ink,[-9,-4,5,-4,9,0,5,4,-9,3]);
  poly(g,red,[-8,-3,5,-3,7,0,4,2,-8,2]);
  poly(g,coral,[-8,0,-11,-9,-7,-7,-6,-16-3*f,0,-6,3,-9,1,0]);
  poly(g,gold,[-6,0,-8,-6,-5,-4,-5,-10-2*f,0,-2,4,0]);
  box(g,white,-4,-2,7,2);g.restore();
}
function sight(g,a,w,v,front,name,pose,step){
  var m=move(w,v,pose,step);
  place(g,5+.68*m.walk+m.jab,-7+.9*m.hit,.17*m.walk+.56*m.jab-.38*m.hit,.52+.15*m.hit);
  g.globalAlpha*=ramp(4*w.u.st.mark.t/w.seam.full);
  for(var s=-1;s<=1;s+=2){
    place(g,s*(1+m.hit),0,0,1);g.scale(s,1);
    poly(g,ink,[0,-7,7,-4,7,4,0,7,3,2,3,-2]);
    poly(g,ice,[1,-5,6,-3,6,3,1,5,4,2,4,-2]);g.restore();
  }
  box(g,white,-1,-2,2,4);g.restore();
}
function floor(g,a,u,t,age,small){
  var fade=a.end?1-ramp(age/.88):1;
  g.save();g.globalAlpha*=fade;
  for(var i=0;i<a.tiles.length;i++){
    var z=a.tiles[i],x=z[0]*16+8,y=z[1]*16+11;
    poly(g,ink,[x-6,y,x,y-3,x+6,y,x,y+3]);
    poly(g,a.end?coral:ice,[x-5,y,x,y-2,x+5,y,x,y+1]);
  }
  place(g,a.x,a.y+5,0,1);g.scale(1,.68);
  var r=52-17*u+(a.end?23*out(age/.39):0);
  if(!small){
    // 여섯 모서리가 목표를 좁히고, 양쪽에서 달아오른 면이 마지막에 열리며 흩어진다.
    var wave=a.end?1-ramp(age/.49):u;
    g.save();g.rotate(.54+t*.6);g.globalAlpha*=.24+.55*wave;
    poly(g,navy,[-r,0,-r*.5,-r*.866,r*.5,-r*.866,r,0,r*.5,r*.866,-r*.5,r*.866]);
    var lit=a.end?1:sat(a.taps.length/a.times.length);
    for(i=0;i<6;i++){
      var z=r*(.9-.46*lit);
      poly(g,(i%3===0&&a.big)?hot:ice,[z,0,r,0,.5*r,-.866*r,.5*z,-.866*z]);
      g.rotate(pi/3);
    }
    g.restore();
  }
  for(i=0;i<6;i++){
    place(g,0,0,i*pi/3+.54+t*.6,1);
    poly(g,ink,[r-8,0,r+3,-6,r+4,6]);
    poly(g,gold,[r-6,0,r+2,-4,r+3,4]);
    if(!small)stroke(g,r,-8,r*.5+6,-.866*r+3,2,3,blue,ice);
    g.restore();
  }
  g.restore();g.restore();
}
// 두 줄기의 빛은 날개 끝에서 한 점으로 합쳐지고, 가운데 줄기는 실제 타격마다 굵어진다.
function beam(g,d,width,age,small){
  if(width<.1)return;
  place(g,0,0,0,1);g.scale(1,width);
  poly(g,navy,[0,-.6,d,-1.72,d,1.72,0,.6]);
  poly(g,blue,[0,-.59,d,-1.51,d,1.51,0,.59]);
  poly(g,ice,[0,-.47,d,-1.07,d,1.07,0,.47]);
  poly(g,white,[0,-.32,d,-.65,d,.65,0,.32]);g.restore();
  if(!small)for(var j=0;j<3;j++){
    var f=sat(age*5-.22*j);if(!f||f===1)continue;
    place(g,d*f,0,0,width*.2);
    poly(g,pale,[-3,-10,2,-6,4,0,2,6,-3,10,0,5,1,0,0,-5]);g.restore();
  }
}
// 날개에서 번갈아 뽑은 유도탄은 다음 타격 직전까지 곡선을 따라간다.
function dart(g,a,t,n,d){
  if(a.end)return;
  var q=sat(1-(a.times[n]-t)/.24),s=n%2?1:-1;
  if(!q||q>=1)return;
  var x=17+(d-17)*q,y=s*(24*(1-q)+18*sin(pi*q));
  place(g,x,y,Math.atan2(s*(-24+18*pi*cos(pi*q)),d-17),.84);
  poly(g,coral,[-22,0,-7,-3,1,0,-8,3]);
  poly(g,hot,[-16,0,-6,-1,1,0,-6,1]);
  poly(g,ink,[-8,-5,-2,-3,5,-3,11,0,5,3,-2,3,-8,5]);
  poly(g,gold,[-7,-3,-2,-2,5,-2,9,0,5,2,-2,2,-7,3]);
  poly(g,red,[-4,-2,1,-2,1,2,-4,2]);
  poly(g,white,[2,-2,5,-2,9,0,2,0]);g.restore();
}
function launch(g,a,u,t,age,k,n,d,small){
  var end=a.end,weak=a.weak,roll=a.big?sin(7*t):0;
  var q=end?1-ramp(age/.52):1,s,open=out(u*1.59);
  var wrist=Math.min(d*.51,19)-2.5*k,reach=d-wrist-4;
  if(q<=0)return;
  if(a.big){
    for(s=-1;s<=1;s+=2){
      var lift=(8+open*(16+5*roll)+k*6)*q;
      var x=(12+open*(7-5*s*roll)-k*4)*q;
      if(n)stroke(g,x+6,s*lift,d,0,-s*8,q*(5+4*k),blue,pale);
      place(g,x,s*lift,Math.atan2(-s*lift,Math.max(16,d-x))-.14*s*(1-u),q*(.57+.26*open));
      g.scale(1,-s);vane(g,open*(1-.8*k),weak,small);g.restore();
    }
  }
  if(a.big&&!small)dart(g,a,t,n,d);
  place(g,wrist,0,-.82*(1-open),q*(.43+.45*open));
  palm(g,n?k:u,open,weak,small);
  if(!small){
    // 손목 장갑에 박힌 전지가 빛줄기를 쏠 때마다 하나씩 식는다.
    var cells=a.times.length,cols=cells/2;
    box(g,ink,-16,-4,cols*2+1,8);
    for(var j=0;j<cells;){
      var lit=j<cells-n,limit=lit?cells-n:cells;
      g.fillStyle=lit?(weak?coral:ice):iron;g.beginPath();
      for(;j<limit;j++)g.rect(-15+2*(j%cols),j<cols?-3:0,1.4,2.4);
      g.fill();
    }
  }
  g.restore();
  if(!n){
    var r=(1-u)*22+6;
    for(var i=0;i<(small?4:8);i++){
      var b=i*pi*.25+t*5;
      stroke(g,wrist+4+cos(b)*r,sin(b)*r,wrist+4,0,4,3,blue,ice);
    }
    glint(g,wrist+4,0,.33+1.26*u,weak?gold:ice);return;
  }
  var w=end?(a.big?17:11)*(1-ramp(age/.45)):a.big?3.2+4*k+2*n/a.times.length:6*k;
  g.translate(wrist+4,0);
  beam(g,reach,w*(weak?.7:1),age,small);
  if(w>.2)glint(g,0,0,.19*w,weak?gold:ice);
}
// 파편이 열리는 자리와 실제 맞은 몸은 다를 수 있다. 빈 땅에는 피격 불꽃을 찍지 않는다.
function strike(g,a,b,k){
  for(var i=0;i<b.blocks.length;i++){
    var z=b.blocks[i];stroke(g,z.x-6,z.y-9,z.x-6,z.y+8,-8,6*k,blue,pale);
  }
  for(i=0;i<b.hits.length;i++){
    var h=b.hits[i];
    place(g,h.x,h.y,.4*(a.taps.length%2?1:-1),k*(a.end?1.28:.73));
    poly(g,wine,[-6,-5,-5,-16,2,-7,8,-11,6,-2,14,2,4,3,2,11,-4,4,-12,1]);
    poly(g,coral,[-4,-3,-4,-12,2,-4,6,-8,4,-1,10,2,3,2,1,8,-3,2,-9,1]);
    glint(g,0,0,1.06,hot);g.restore();
  }
}
function burst(g,a,t,small){
  var f=sat(t/(a.big?.88:.68)),r=out(f*2.7)*(a.big?47:33),n=small?8:a.big?16:12;
  if(f>=1)return;
  place(g,a.x,a.y-4,0,1);g.globalAlpha*=1-ramp((f-.48)/.52);
  for(var i=0;i<n;i++){
    var b=2*pi*i/n+.16+.51*f;
    place(g,r*cos(b),r*.76*sin(b),b,(i%3?.82:1.29)*(1-.71*f));
    poly(g,blue,[-12,0,1,-8,20,-6,14,-3,35,0,12,5,6,9]);
    poly(g,i%2?ice:gold,[-10,0,2,-6,16,-5,11,-2,30,0,11,3,6,7]);
    poly(g,white,[-6,0,6,-3,24,0,7,3]);g.restore();
  }
  var k=1-ramp(f*1.8);
  oval(g,0,0,29*k,22*k,white);glint(g,0,0,4.7*k,ice);g.restore();
}
X.kind('fluxcradle',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var still=v.calmN,small=M.compactCast(v),n=a.taps.length,b=a.taps[n-1],t=still?.43:v.gclk-a.at;
  var age=b&&!still?v.gclk-b.at:0,u=b?1:sat(t/a.times[0]);
  if(!p.L){floor(g,a,u,t,age,small);return;}
  var pose=w.skp===a.pose&&a.pose;
  var x=w.x*16+8,y=w.y*16+3+(pose?pose.oy:0),dx=a.x-x,dy=a.y-3-y;
  var k=still?.36:b?1-ramp(age/(a.end?.41:a.big?.19:.28)):0;
  if(!a.end||!still){
    place(g,x,y,Math.atan2(dy,dx),1);
    launch(g,a,u,t,age,k,n,Math.hypot(dx,dy),small);g.restore();
  }
  if(a.end&&!still)burst(g,a,age,small);
  if(b&&k&&!still)strike(g,a,b,k);
}});
M.solo.toni={floor:1,delay:.12,span:.91,
  draw:function(g,p,t,v){
    var a=p.flux;if(!a||!a.end||!M.visibleCaster(v,a)||M.compactCast(v))return;
    // 두 날개가 지나간 바닥의 열 자국이 안쪽부터 차례로 식는다.
    place(g,a.x,a.y+5,0,1);
    for(var i=0;i<10;i++){
      var r=i*pi/5+.21,q=sat(t*1.48-.044*i),d=14+43*out(q);
      place(g,cos(r)*d,sin(r)*d*.63-12*sin(q*pi),r+q*2,.3*(1-q*q));
      vane(g,1-q,true,true);g.restore();
    }
    g.restore();
  }
};
})(DS);
