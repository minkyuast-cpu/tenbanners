// 맥동마다 한 겹씩 깨지는 푸른 껍질과 양쪽에서 빛을 눌러 한 번에 내보내는 금빛 쐐기.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#180e2c',red='#943229',fire='#ff5427',hot='#ffdc56',core='#ffffd8',blue='#2542cb',ice='#79ffff';
function read(c,ev,i){
  var a=c.core,b=M.readScorch(c,ev,i,sight,cinder,charge);
  if(!b||!M.visibleCaster(c.V,a))return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  var x=a.x/16-.5,y=a.y/16-.5,C=a.C;
  if(!a.end){
    c.sfx(a.taps.length===1?'meteorHit':'swoosh').shake(.12);
    if(!c.V.calmN)c.light(x,y,33,ice,.7,.26);
    return;
  }
  c.boom(a.big?'thunder':'boom').shake(a.big?.45:.32).stop(a.big?.085:.07);
  if(c.V.calmN)return;
  c.light(x,y,a.big?54:43,C[1],.8,.82).flash(C[0],.08);
  if(M.compactCast(c.V))return;
  c.fx('crack',{x:x,y:y+.3,r:a.big?46:34,n:a.big?12:9,c:C[1],dur:2.5});
  c.burst(x,y,[C[0],C[1],'#4a4038'],a.big?24:16,{spd:120,up:70,grav:160,life:.6,size:2.2});
  if(a.big){
    c.streak(12,a.angle,C[1],.44,.25);
    c.fx('uf_scar',{x:c.ux+cos(a.angle),y:c.uy+sin(a.angle)+.3,a:a.angle,
      len:Math.hypot(x-c.ux,y-c.uy)*16,w:4,c:C[2],c2:C[0],grow:.1,dur:2.6});
    [-1,1].forEach(function(s){
      c.at(s<0?.12:.27,function(){
        if(M.visibleCaster(c.V,a))c.fx('gohan_burst',{x:x+s*1.1,y:y+s*.77,h:42,C:C,dur:.4});
      });
    });
    c.at(.43,function(){
      if(M.visibleCaster(c.V,a))c.boom('boom').shake(.29).wash(C[1],.09,.65);
    });
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('vegeta',big),{guest:'vegeta',tier:big?5:4,own:1,cancel:M.cancelCast,
    motion:big?'두 불덩이를 맞눌러 금빛 광선 쏘기':'푸른 빛을 던져 다섯 번째에 껍질 깨기',
    cast:function(c){
      D.WI_FXH.con(c);
      var C=D.ultfx.coreColors[big?'b':'a'];
      c.dim(c.e.dur+.59).castPose(C[1]).sfx('charge');
      var a=M.bindVolley(c,'core',big,read),pt=M.diamondCenter(c,a.tiles);
      a.angle=Math.atan2(pt.y-a.y,pt.x-a.x);a.x=pt.x;a.y=pt.y;
      a.C=C;a.links=[];a.heat=c.S.eff.find(function(z){return z.s==='burn';}).p;
      a.launch=c.e.fall+a.times[0];
      if(!c.on&&!a.tiles.some(function(z){return c.vis(z[0],z[1]);}))return;
      M.windup(c,'rise',a.launch,big?8:5);a.pose=c.windup;
      if(!c.V.calmN)c.light(c.ux,c.uy,34,C[1],.72,a.launch);
      c.fx('sparkcore',{L:1,a:a,dur:c.e.dur+1.46});
    }
  });
});
function shard(g,c){
  poly(g,ink,[-5,-3,0,-6,10,-3,4,1,2,6,-3,4]);
  poly(g,c[2],[-4,-2,0,-5,8,-3,3,1,1,5,-3,3]);
  poly(g,c[1],[-4,-2,0,-5,8,-3,1,-1,-1,2]);
  g.fillStyle=c[0];g.fillRect(-1,-4,5,1.6);
}
function charge(g,a,w,v,front,name,pose,step){
  var m=M.firingPose(w,v,pose,step),h=M.wrist(a,name,v.calmN?'':pose),q=m.jab;
  if(!front&&!a.big)return;
  place(g,front?h.x+q:-6-q,front?h.y:-5+m.walk,front?h.angle-.32-.36*m.hit:-2.79,.64*h.z);
  if(front&&q)stroke(g,-1,0,5+23*q,2,5*q,5*q,a.C[2],a.C[0]);
  shard(g,a.C);g.restore();
}
function cinder(g,a,w,v,front,name,pose,step){
  var m=M.firingPose(w,v,pose,step),k=1.1*m.hit+.47*m.jab;
  place(g,-4-m.walk,-2-m.hit,.14*m.walk,.64);
  g.globalAlpha*=ramp(4*w.u.st.burn.t/w.cinder.full);
  poly(g,ink,[-7,-2,-1,-4,6,-2,3,3,-4,3]);
  poly(g,red,[-6,-1,-3,-5,4,-1,2,2,-4,2]);
  poly(g,fire,[-6,0,-8,-8-k,-5,-6,-4,-13-2*sin(14*m.t),0,-4,2,-6-k,2,0]);
  poly(g,hot,[-5,0,-5,-6,0,-1,2,-3,1,1]);g.restore();
}
function sight(g,a,w,v,front,name,pose,step){
  var m=M.firingPose(w,v,pose,step);
  place(g,4-m.hit,-6+.6*m.walk,-.51+.42*m.jab,.73+.22*m.hit);
  g.globalAlpha*=ramp(4*w.u.st.mark.t/w.seam.full);
  poly(g,ink,[-4,-7,5,-3,0,0,4,2,-4,8,-1,2,-5,0,0,-3]);
  poly(g,hot,[-2,-6,4,-3,-1,0,3,2,-3,6,0,2,-4,0,1,-3]);
  g.fillStyle=core;g.fillRect(-2,-1,3,2);g.restore();
}
function shell(g,a,r,t,k,count){
  for(var j=0;j<count;j++){
    var b=2*pi*j/count+t;
    place(g,cos(b)*r,sin(b)*r,b+pi*.5,k);
    shard(g,a.C);g.restore();
  }
}
function collect(g,a,w,v,u,t,small){
  var pose=w.skp===a.pose&&a.pose,x=w.x*16+8,y=w.y*16+4+(pose?pose.oy:0),dx=cos(a.angle),dy=sin(a.angle);
  var q=ramp((u-.55)/.45);
  for(var s=a.big?-1:1;s<=1;s+=2){
    var d=a.big?(1-q)*(13+8*sin(u*pi)):0;
    var ox=dx*(a.big?4+9*q:13)-dy*d,oy=dy*(a.big?4+9*q:13)+dx*d-5;
    var tx=a.big?x+dx*14:a.x,ty=a.big?y+dy*14-5:a.y;
    var px=x+ox+q*(tx-x-ox),py=y+oy+q*(ty-y-oy),r=a.big?8:12;
    if(!small)stroke(g,x+dx*4,y-2,px,py,4*s,3,a.C[2],a.C[0]);
    g.save();
    X.KINDS.ub_orb.draw(g,{x1:tx/16-.5,y1:ty/16-.25,ox:ox,oy:oy,r:r,hold:.55,C:a.C,
      lean:small,dur:a.launch,sd:17},u,t,v,x,y);g.restore();
    place(g,px,py,0,1);shell(g,a,r*(.58+.8*out(u*2)),t*5*s,.42+.34*u,a.big?3:5);g.restore();
  }
}
X.kind('sparkcore',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var still=v.calmN,small=M.compactCast(v),n=a.taps.length,b=a.taps[n-1],t=v.gclk-a.at;
  if(!b){collect(g,a,w,v,still?.48:sat(t/a.launch),still?0:t,small);return;}
  var age=v.gclk-b.at,C=a.C,k=still?.58:1-ramp(age/(a.end?.43:.32));
  var x=a.x,y=a.y,i;
  if(still){
    if(a.end&&age>.38)return;
    if(a.big)stroke(g,w.x*16+8,w.y*16+2,x,y,0,7,C[2],C[0]);
    P.oval(g,x,y-4,11,11,C[1]);P.oval(g,x,y-4,8,8,C[0]);
  }else if(a.big&&b.hits.length&&age<.97){
    var dx=cos(a.angle),dy=sin(a.angle);
    g.save();
    X.KINDS.vege_flash.draw(g,{x1:x/16-.5,y1:y/16-.25,w:19,go:.34,C:C,dur:.97,sd:19},
      age/.97,t,v,w.x*16+8+dx*11,w.y*16+7+dy*11);
    g.restore();
  }else if(!a.end&&b.hits.length){
    var r=9+1.8*n+3*k;
    P.oval(g,x,y-5,r,r,C[2]);P.oval(g,x,y-5,r-2,r-2,C[1]);P.oval(g,x,y-5,.7*r,.7*r,C[0]);
    place(g,x,y-5,0,1);shell(g,a,r+6*k,2*t,1+.38*k,6-n);g.restore();
    for(i=0;i<n;i++){
      var angle=i*2.4+t;
      stroke(g,x,y-5,x+r*cos(angle),y-5+r*sin(angle),4,2.6,blue,ice);
    }
  }
  if(!still&&a.end&&b.hits.length){
    var age2=age-(a.big?.41:0);
    if(age2>=0&&age2<.87){
      g.save();X.KINDS.ub_dome.draw(g,{r:a.big?50:42,C:C,jag:a.big,cross:!a.big,sd:23},age2/.87,t,v,x,y);g.restore();
      place(g,x,y-6,0,1);shell(g,a,12+out(age2/.52)*(a.big?51:42),age2*2,1.25*(1-ramp(age2/.81)),small?6:12);g.restore();
    }
  }
  if(k)for(i=0;i<b.hits.length;i++){
    var h=b.hits[i];
    if(!still)stroke(g,x,y-6,h.x,h.y,9*(i%2?-1:1),4*k,C[2],C[0]);
    place(g,h.x,h.y,.32+i,k);
    poly(g,C[2],[0,-13,3,-3,11,0,2,3,0,13,-2,2,-10,0,-3,-3]);
    poly(g,core,[0,-9,1,-1,8,0,1,1,0,8,-1,1,-8,0,-1,-1]);g.restore();
  }
}});
M.solo.vegeta={floor:1,delay:.37,span:1.09,draw:function(g,p,t,v){
  var a=p.core;if(!a||!a.end||!a.end.hits.length||!M.visibleCaster(v,a)||M.compactCast(v))return;
  place(g,a.x,a.y+4,a.angle,1);
  for(var s=-1;s<=1;s+=2)for(var i=0;i<6;i++){
    var k=sat(t*1.5-i*.08);
    place(g,10*i-19+19*k,s*(13+i*2+10*k)-14*sin(k*pi),s*4*k,.93*(1-k));shard(g,a.C);g.restore();
  }
  g.restore();
}};
})(DS);
