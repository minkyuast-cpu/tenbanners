// 연못에서 뛴 두 짐승과 소매에서 미끄러진 뱀. 몸에 남은 그림자는 적의 둔화가 풀리는 순간 걷힌다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,poly=P.poly,oval=P.oval,stroke=P.stroke,place=P.place;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#100e20',plum='#302144',steel='#514584',iris='#9987df',fog='#d8d5ff',ice='#f8ffff';
var amber='#ffb341',lime='#fff492',wine='#7d1b43',rose='#fa4875',scale='#7e517e',sand='#ffebc3';
function read(c,ev,i){
  var a=c.ford,b=M.readVolley(c,ev,i,a.venom?knot:drag,null,'magic');
  if(!b)return;
  if(a.end)M.wearLinked(c,Object.keys(a.tags),'snare',a.venom?sleeve:arm);
  if(!M.visibleCaster(c.V,a))return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  if(!a.end){c.sfx(a.venom?'slash':a.taps.length===1?'shieldSlam':'swoosh');return;}
  c.boom(a.venom?a.big?'sau_roar':'swoosh':a.big?'quakeHit':'dark').shake(a.big?.45:.29).stop(a.big?.08:.055);
  var x=a.cx/16-.5,y=(a.cy-6)/16;
  if(!c.calm)c.light(x,y,a.big?43:33,a.venom?sand:iris,.69,.36);
  if(!a.venom){
    if(a.big)c.fx('crack',{x:x,y:y+.3,r:44,n:8,c:amber,dur:2.2});
    c.fx('shock',{x:x,y:y,r0:3,r:a.big?56:36,c:iris,c2:ink,w:3,dur:.56});
  }
  if(!M.compactCast(c.V))c.burst(x,y,a.venom?[plum,fog,rose]:[ink,iris,ice],a.big?11:7,{spd:68,up:36,life:.53,size:2,grav:154});
}
function cast(c){
  var big=!!c.S.wa,venom=c.S.wi==='orochimaru';
  D.WI_FXH.con(c);c.dim(c.e.dur+.78).castPose(venom?fog:iris).sfx(venom?'curse':'dark');
  var a=M.bindVolley(c,'ford',big,read),last=a.tiles[a.tiles.length-1];
  a.venom=venom;
  a.cx=(venom&&last?last[0]:c.cx)*16+8;a.cy=(venom&&last?last[1]:c.cy)*16+6;
  if(venom){
    a.ang=Math.atan2(a.cy-a.y,a.cx-a.x);a.len=Math.hypot(a.cx-a.x,a.cy-a.y);
  }
  if(c.e.fall)a.times=a.times.map(function(t){return t+c.e.fall;});
  if(!c.on&&!a.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
  M.windup(c,venom?'back':'sink',a.times[0],big?4:3);
  for(var j=0;j<2;j++)c.fx(venom?'adderrun':'shadebank',{L:j,a:a,dur:c.e.dur+(venom?1.06:1.22)});
}
function register(id,base,awake){
  [false,true].forEach(function(b){
    X.reg(D.wiUlt(id,b),{guest:id,tier:b?5:4,own:1,cast:cast,cancel:M.cancelCast,motion:b?awake:base});
  });
}
register('megumi','흰 개와 검은 개가 엇갈려 물기','연못에서 솟은 거인이 칼을 돌려 내리치기');
register('orochimaru','뱀이 물고 늘어지며 길 열기','끝 칸에서 여덟 목을 펴고 송곳니 거두기');
function gait(w,v,step){
  return {step:v.calmN?0:step===1?1:step===2?-1:0,kick:v.calmN||!w.lunge?0:sin(pi*sat(w.lunge.t)),hit:v.calmN||!w.hit?0:sin(pi*sat(w.hit.t))};
}
// 앞발을 뻗을 때 뒷발은 접힌다. 등줄기만 달빛을 받게 해 검은 쪽도 연못과 갈라 놓는다.
function hound(g,light,paw,jaw){
  var c=light?ice:plum,h=light?'#b8caea':steel,r=light?ink:iris;
  stroke(g,-8,0,-27,-7,-7+4*paw,6,r,c);
  for(var j=-1;j<2;j+=2){
    var x=j*8,toe=8*paw*j;
    poly(g,r,[x-4,0,x+3,-1,x+toe+2,7,x+toe+4,9,x+toe-2,9,x-3,4]);
    poly(g,h,[x-3,0,x+1,-1,x+toe+1,7,x+toe-1,8,x-3,3]);
  }
  poly(g,r,[-13,2,-11,-5,-1,-6,5,-10,10,-8,9,-16,15,-11,18,-7,23,-6,21,-2,14,-2,9,3,7,1,2,4,-6,2]);
  poly(g,c,[-12,1,-10,-4,0,-5,6,-9,12,-7,11,-13,16,-9,17,-6,22,-5,20,-3,14,-3,9,1,7,0,2,3,-6,1]);
  poly(g,h,[-11,1,-5,-2,1,-1,8,-6,5,-2,10,-4,7,0,2,3,-5,1]);
  poly(g,light?steel:iris,[3,-6,7,-13,9,-7]);
  place(g,14,-3,.55*jaw,1);
  poly(g,r,[-2,1,8,0,5,3,0,3]);poly(g,rose,[0,1,7,0,2,2]);g.restore();
  poly(g,ice,[18,-3,20,-3,19,-.3]);
  g.fillStyle=ink;g.fillRect(20,-6,3,2);g.fillRect(13,-8,4,2);
  g.fillStyle=light?'#28a4d2':amber;g.fillRect(14,-8,2,1.5);
}
function edge(g,len){
  poly(g,ink,[-4,-5,13,-5,20,-8,len-7,-4,len,0,len-6,4,15,5,10,3,-4,3]);
  poly(g,fog,[10,-3,20,-6,len-8,-3,len-1,0,len-7,3,15,4]);
  poly(g,steel,[11,-2,22,-5,len-9,-2,len-4,0,19,1]);
  poly(g,ice,[11,0,len-1,0,len-7,3,15,4]);
  poly(g,amber,[8,-6,14,-4,15,5,10,6]);poly(g,lime,[9,-5,13,-4,11,2]);
  poly(g,steel,[-3,-4,8,-4,10,2,-3,2]);
}
// 톱니처럼 맞물린 어깨와 팔꿈치. 칼끝이 겨눈 칸을 통과한 뒤에는 팔이 먼저 접히고 판금이 뒤따른다.
function keeper(g,phase,arc,lift,sink,small){
  var recoil=sin(pi*arc),height=49*lift-15*sink,ax=13+4*recoil,ay=-height*.65;
  place(g,0,-height,0,1);
  if(!small){
    g.save();g.translate(-2,-2);g.rotate(phase*pi/6);
    for(var j=0;j<6;j++){
      g.rotate(pi/3);
      poly(g,ink,[-5,-12,-2,-19,4,-18,7,-10,2,-8]);
      poly(g,amber,[-5,-12,-1,-19,4,-18,5,-12]);poly(g,lime,[-4,-13,-1,-19,4,-18,0,-14]);
    }
    g.restore();
  }
  poly(g,ink,[-10,-7,-4,-13,4,-12,9,-7,8,5,2,11,-8,8]);
  poly(g,lime,[-10,-7,-4,-13,4,-12,-4,-10]);
  poly(g,steel,[-8,-6,-4,-11,4,-10,8,-6,1,-4,-3,1]);
  poly(g,fog,[-10,-2,-4,-7,2,-8,0,-4,10,-6,7,0,1,7,-1,3,-4,7,-5,1]);
  poly(g,ink,[-5,-4,7,-3,2,1,-2,0]);g.fillStyle=amber;g.fillRect(1,-3,4,1.5);
  g.restore();
  poly(g,ink,[-18,4,-12,ay+10,-24,ay,-22,ay-8,-13,ay-13,1,ay-7,12,ay-12,23,ay-5,17,ay+9,10,3,2,-3,-6,7]);
  poly(g,steel,[-22,ay,-21,ay-7,-13,ay-11,1,ay-5,9,ay-9,1,ay+7,-7,ay+2,-15,ay+4]);
  poly(g,ice,[-22,ay-7,-13,ay-13,1,ay-7,-13,ay-10]);
  poly(g,iris,[-21,ay-6,-13,ay-11,-5,ay-8,-12,ay-7,-20,ay]);
  poly(g,plum,[-16,ay+6,-4,ay+1,1,ay+8,10,ay+4,6,1,1,-5,-8,3,-6,-9]);
  poly(g,fog,[-12,ay+3,2,ay+9,13,ay-1,4,ay+12,-4,ay+10]);
  for(var i=0;i<3;i++)stroke(g,-11,ay+9+i*5,9,ay+11+i*4,6,3,steel,iris);
  var angle=-.78+phase*2.14;
  var bx=ax+14*cos(angle+.56),by=ay+14*sin(angle+.56);
  if(recoil>.03&&!small){
    place(g,ax,ay,angle,1);
    g.scale(1,arc===phase?1:-1);
    stroke(g,-14,-44,56,4,-39,15*recoil,iris,ice);
    stroke(g,9,-41,58,5,-27,4*recoil,steel,fog);g.restore();
  }
  stroke(g,ax,ay,bx,by,1,13,ink,fog);
  place(g,bx,by,angle,1);edge(g,47);g.restore();
  poly(g,ink,[ax-11,ay-6,ax-2,ay-13,ax+10,ay-10,ax+12,ay+2,ax,ay+8,ax-11,ay+3]);
  poly(g,iris,[ax-10,ay-6,ax-2,ay-11,ax+9,ay-9,ax+10,ay+1,ax,ay+6,ax-9,ay+2]);
  poly(g,steel,[ax-8,ay-3,ax+5,ay-8,ax+9,ay,ax,ay+5]);
  poly(g,ice,[ax-9,ay-6,ax-2,ay-11,ax+6,ay-9,ax-3,ay-7]);
}
function rend(g,x,y,s,k,big){
  place(g,x,y,s*.17,1);
  stroke(g,-s*13,-19*k,s*14,13*k,-s*8,7*k,steel,ice);
  if(big)stroke(g,-s*5,-21*k,s*18,12*k,-s*6,4*k,amber,lime);
  g.restore();
}
X.kind('shadebank',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var n=a.taps.length,last=a.taps[n-1],t=v.gclk-a.at,d=last?v.gclk-last.at:0,still=v.calmN,small=M.compactCast(v);
  var end=a.end,fade=end?1-ramp((d-.34)/.54):1;
  if(!fade)return;
  var x=a.cx,y=a.cy+5,s=a.s,big=a.big,i,k;
  g.save();g.globalAlpha*=fade;
  if(!p.L){
    var open=still?1:.14+.86*out(t/.46),r=(big?47:39)*open;
    oval(g,x,y,r,r*.42,ink);
    for(i=-1;i<=1;i+=2){
      stroke(g,x-i*r,y,x+i*r,y,i*31*open,5,plum,iris);
      if(!small)stroke(g,x-i*r*.8,y,x+i*r*.8,y,i*21*open,2,steel,iris);
    }
    if(big){
      var z=still?1:out(t/.37),phase=0,arc=0;
      for(i=0;i<3;i++){
        k=ramp((t-a.times[i]+.205)/.29);
        if(k>0){arc=k;phase=i===1?1-k:k;}
      }
      if(still)phase=arc=n%2?.94:.4;
      place(g,x+24*s,y+4,0,1);g.scale(-s,1);g.beginPath();g.rect(-97,-99,195,106);g.clip();
      keeper(g,phase,arc,z,end?1-fade:0,small);g.restore();
    }
    g.restore();return;
  }
  if(big){
    var lip=still?1:.16+.84*out(t/.48);
    stroke(g,x-29*lip,y+5,x+31*lip,y+3,16*lip,5,plum,iris);
    if(!small)stroke(g,x-23*lip,y+4,x+2*lip,y+10,4,2,iris,ice);
  }else{
    for(i=-1;i<=1;i+=2){
      var hop=still?.36:end?.36+.64*out(d/.56):.36*ramp(t/a.times[0]),dir=i*s;
      var dx=51-75*hop,high=still?9:sin(pi*hop)*9+1;
      place(g,x-dir*dx,y-high+i*5,still?0:dir*.45*(hop*2-1),still?.94:.15+1.02*out(t/.26));
      g.scale(dir,1);
      hound(g,i>0,still?.5:sin(hop*pi*3),end?1-out(d/.22):hop*2.6);g.restore();
    }
  }
  if(last&&d<.39){
    k=still?.8:1-ramp(d/.39);
    for(i=0;i<last.hits.length;i++){
      var hit=last.hits[i];
      rend(g,hit.x,hit.y,n===2?-s:s,k,big&&end);
    }
    if(big&&end&&!small){
      stroke(g,x-s*30,y-55,x+26*s,y+8,24*s,12*k,steel,ice);
      stroke(g,x-40,y+4,x+36,y-5,23,8*k,iris,ice);
    }
  }
  g.restore();
}});
function arm(g,a,w,v,front,name,pose,step){
  var m=gait(w,v,step),h=M.wrist(a,name,v.calmN?'':pose);
  var x=h.x+3*m.kick,y=h.y+m.step*.8+2*m.hit;
  if(!front){
    if(!a.big){
      place(g,-5-2*m.step,-2-3*m.kick,.21*m.hit,.37);
      hound(g,false,m.step,m.kick);g.restore();
    }
    return;
  }
  if(m.kick)stroke(g,x-11,y-5,x+11,y,12,3.8*m.kick,iris,ice);
  place(g,x,y,a.big?-1.18+1.39*m.kick-.36*m.hit+.13*m.step:-.32+.35*m.kick-.61*m.hit,.36*h.z);
  if(a.big)edge(g,41);else hound(g,true,m.step,m.kick);
  g.restore();
}
function drag(g,a,w,v,front,name,pose,step){
  var m=gait(w,v,step),k=m.hit*4-m.kick*2;
  place(g,m.step,-1,.15*m.step,1);
  stroke(g,-8,0,8,0,5+k,4,ink,iris);
  for(var s=-1;s<=1;s+=2){
    var x=s*(4+m.step+k*.44);
    poly(g,plum,[x-2,0,x,-6+k,x+2,1,x,2]);
    poly(g,a.big?amber:fog,[x-1,0,x,-5+k,x+1,-1]);
  }
  g.restore();
}
//  두 턱이 닫히는 순간을 명중에 맞춘다. 목은 등과 배의 색을 갈라 겹친 자리도 읽히게 한다.
function jaw(g,open,fin){
  if(fin)poly(g,plum,[-1,-2,-9,-9,-4,-1,-10,3,0,4]);
  place(g,-1,1,.67*open,1);
  poly(g,ink,[-4,-2,9,-2,7,2,0,4,-5,2]);
  poly(g,sand,[-4,1,8,-1,7,1,0,3]);poly(g,wine,[-4,0,9,-2,5,1,-2,1]);
  if(open>.3)stroke(g,2,0,16,0,-4,2,rose,rose);
  g.restore();
  poly(g,ink,[-6,-2,-3,-7,2,-7,5,-5,10,-4,10,0,5,1,-2,-1,-4,2]);
  poly(g,scale,[-5,-2,-2,-6,1,-6,5,-4,9,-3,9,-1,3,0,-2,-2]);
  poly(g,fog,[-5,-2,-2,-6,1,-6,5,-4,9,-3,4,-2,0,-4]);
  poly(g,fin?amber:lime,[-3,-5,4,-4,2,-1,-1,-2]);
  if(fin){g.fillStyle=lime;g.fillRect(-2,-4,2,1.5);}
  g.fillStyle=ink;g.fillRect(.4,-4,1,2);g.fillRect(7,-3,1,1);
  if(open>.13)poly(g,ice,[5,-1,8,0,6,5*open]);
}
function neck(g,x,y,ex,ey,b,w){
  var u=Math.hypot(ex-x,ey-y)||1;
  var nx=-(ey-y)/u,ny=(ex-x)/u;
  g.save();g.lineCap='round';
  for(var i=0;i<3;i++){
    var k=i===2?-w*.21:0;
    g.beginPath();g.moveTo(x+k*nx,y+k*ny);
    g.bezierCurveTo(x+.36*(ex-x)+(b+k)*nx,y+.36*(ey-y)+(b+k)*ny,
      ex-.25*(ex-x)+(k-b*.61)*nx,ey-.25*(ey-y)+(k-b*.61)*ny,ex+k*nx,ey+k*ny);
    g.strokeStyle=i===0?ink:i===1?scale:fog;g.lineWidth=i===0?w+2:i===1?w:w*.46;g.stroke();
  }
  g.restore();
}
function crown(g,x,y,z,k,t,still,small){
  place(g,x,y,0,z);
  oval(g,0,2,20,6,ink);oval(g,0,1,16,4,scale);
  for(var i=0;i<8;i++){
    var j=i<4?i:11-i,sign=j<4?-1:1;
    var ex=(j-3.5)*11.2,ey=-31-5*Math.min(j,7-j)-j%2*5,sw=still?0:sin(6*t+i)*2;
    ex+=sw;
    neck(g,sign*5,1,ex,ey,sign*(12+sw),small?4:5);
    place(g,ex,ey,-sign*(.2+.22*k),.78);
    g.scale(sign,1);jaw(g,still?.4:.18+.82*k,true);g.restore();
  }
  stroke(g,-15,1,15,1,7,5,ink,sand);g.restore();
}
X.kind('adderrun',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var t=v.gclk-a.at,n=a.taps.length,b=a.taps[n-1],d=b?v.gclk-b.at:0,done=a.end;
  var still=v.calmN,small=M.compactCast(v),fade=done?1-ramp((d-.46)/.53):1;
  if(!fade)return;
  var fold=done?ramp(d/.48):0,count=small?2:a.big?5:4,i;
  g.save();g.globalAlpha*=fade;
  if(!p.L||!done||d<.46){
    place(g,a.x,a.y,a.ang,1);
    var span=still?a.len:Math.max(4,a.len*out(t/(a.big?.24:.16)));
    var back=a.big?span*fold:0,tip=still?span:done?span+(a.big?3:-span)*fold:span;
    if(p.L)g.globalAlpha*=1-fold;
    else stroke(g,back,6,tip,6,0,13,plum,scale);
    for(i=0;i<count;i++){
      var off=(i-(count-1)/2)*6,wave=still?0:sin(t*18+i)*4;
      var px=tip-i*1.25+(done?0:wave);
      if(!p.L)neck(g,back,1,px,off+wave,off*.77+wave,4.5);
      else{
        place(g,px,off+wave,.09*wave,.75);
        jaw(g,still?.25:.6+.37*sin(t*19+i),false);g.restore();
      }
    }
    g.restore();
  }
  if(!p.L){g.restore();return;}
  if(done&&a.big){
    var lift=still?1:.19+.81*out(d/.27);
    crown(g,a.cx,a.cy+5,lift*(.7+.3*fade),1-ramp(d/.4),d,still,small);
  }
  if(b&&d<.32)for(i=0;i<b.hits.length;i++){
    var h=b.hits[i],k=(1-d/.32)*(done?1:.65);
    for(var j=-1;j<=1;j+=2)stroke(g,h.x+5*j,h.y-9*k,h.x+2*j,h.y+6*k,1,4*k,wine,ice);
  }
  g.restore();
}});
function sleeve(g,a,w,v,front,name,pose,step){
  var m=gait(w,v,step),h=M.wrist(a,name,v.calmN?'':pose);
  if(!front){
    neck(g,0,-5,-6-2*m.step,-2+m.hit*2,6-7*m.kick,2.3);return;
  }
  var x=h.x,y=h.y,z=9*m.kick-2*m.hit;
  for(var i=0;i<(a.big?2:1);i++){
    var px=x+3+z+1.8*m.step-i*4,py=y-2-4*i+2*m.hit+1.23*m.step;
    neck(g,x-2,y,px,py,4*m.step-6+i*14,2);
    place(g,px,py,-.3+.36*m.kick-.55*m.hit,.48*h.z);jaw(g,m.kick,a.big);g.restore();
  }
}
function knot(g,a,w,v,front,name,pose,step){
  var m=gait(w,v,step),x=6+1.8*m.step-2*m.hit,y=1.1*m.step-3*m.kick;
  stroke(g,-x,-1,x,y,4+2*m.hit,3,plum,fog);
  stroke(g,-x,-1,x,y,-4+2*m.hit,2,scale,sand);
  place(g,x,y,-.72+.35*m.kick,.36);jaw(g,m.hit,false);g.restore();
}
M.solo.megumi={floor:1,delay:.025,span:.75,
  scene:function(g,p){var a=p.ford;if(a&&!a.cut&&!a.end)stroke(g,a.x-9,a.y+6,a.x+9,a.y+6,4,4,ink,iris);},
  draw:function(g,p,t,v){
    var a=p.ford;if(!a||!a.end||M.compactCast(v)||!M.visibleCaster(v,a))return;
    for(var i=0;i<a.end.push.length;i++){
      var z=a.end.push[i],u=out(t),x=z.x+u*z.dx,y=z.y+u*z.dy;
      stroke(g,z.x,z.y,x,y,4,6*sin(pi*t),plum,iris);
    }
  }
};
M.solo.orochimaru={floor:1,delay:.015,span:.68,
  scene:function(g,p){var a=p.ford;if(!a||a.cut||a.end)return;stroke(g,a.x,a.y+6,a.cx,a.cy+6,-3,5,ink,rose);},
  draw:function(g,p,t,v){
    var a=p.ford;if(!a||!a.end||M.compactCast(v)||!M.visibleCaster(v,a))return;
    for(var i=0;i<a.end.hits.length;i++){
      var h=a.end.hits[i],w=v.vu[h.id];
      if(w&&!w.u.veil&&!w.gone&&!w.u.dead)stroke(g,h.x-8,h.y+5,h.x+8,h.y+5,6,5*sin(pi*t),wine,sand);
    }
  }
};
})(DS);
