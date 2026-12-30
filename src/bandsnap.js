// 새총과 다섯 갈래 고무줄. 맞은 적은 그때의 자리, 다음 타를 준비하는 쇠추는 처음 겨눈 칸을 따른다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke;
var pi=Math.PI,sin=Math.sin,cos=Math.cos,out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat;
var ink='#20132d',iron='#423459',wine='#911938',red='#fa263b',coral='#ff8161',
    rust='#a74320',amber='#ff9b21',gold='#ffe052',cream='#fffad9',blue='#18627f',mint='#70ffea';
function read(c,ev,i){
  var a=c.bandsnap,v=c.V,e=ev[i],b=M.readVolley(c,ev,i,ankle,null,'magic',M.drainMany);
  if(!b)return;
  // 순간 이동 직전까지는 발을 옮겨도 새총을 따라 옮긴다. 이동이 막혔다면 돌아올 길도 만들지 않는다.
  b.x=c.v.x*16+8;b.y=c.v.y*16+5;
  if(e.last){
    var ids=Object.keys(a.tags);
    for(var j=0;j<ids.length;j++){
      var z=v.vu[ids[j]];z.snare.full=z.u.st.slow.t;
    }
    M.wearLinked(c,ids,'snare',brace);
    // 기세와 둔화는 적에게, 순간 이동은 시전자에게 기록된다.
    while(++i<ev.length){
      var h=ev[i];if(M.beatBoundary(h.t))break;
      if(h.t==='blink'&&h.id===a.id){a.jump={x:h.x*16+8,y:h.y*16+5};break;}
    }
  }
  if(!M.visibleCaster(v,a))return;
  if(!b.hits.length){if(b.blocks.length)c.sfx('guard');return;}
  if(!e.last){
    c.sfx(a.taps.length%2?'punch':'hf_rubber').shake(a.big?.095:.15);
    return;
  }
  c.boom(a.big?'slam':'punch').shake(a.big?.41:.29).stop(a.big?.075:.06);
  if(v.calmN)return;
  c.light(c.v.x,c.v.y,a.big?45:35,gold,.68,.37);
  if(M.compactCast(v))return;
  c.flash(cream,a.big?.085:.05);
  for(j=0;j<b.hits.length;j++){
    var q=b.hits[j];c.burst(q.x/16-.5,q.y/16-.5,[red,gold,cream],a.big?6:4,{spd:69,up:39,grav:145,life:.43,size:2});
  }
}
// 가까운 적에게 둘러싸이면 한 번 더 물린다. 화면 끝에서는 건너편에 자리 잡는다.
function perch(v,a){
  var pos=[[-45,-5],[-77,-9],[-55,-43],[48,-5],[77,-9],[55,-43]];
  for(var i=0;i<pos.length;i++){
    var x=a.x+pos[i][0]*a.s,y=a.y+pos[i][1],dx=x-v.cam.x,dy=y-v.cam.y;
    if(dx<34||dy<34||dx>v.W/v.k-34||dy>v.H/v.k-34)continue;
    if(!a.tiles.some(function(q){return Math.hypot(x-q[0]*16-8,y-q[1]*16-5)<40;}))return pos[i];
  }
  return pos[0];
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('elasti',big),{guest:'elasti',tier:big?5:4,own:1,cancel:M.cancelCast,
    motion:big?'고무줄 다섯 가닥을 돌려 치고 되감기':'새총의 고무줄을 당겨 두 번 튕기기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(c.e.dur+.53).castPose(red).sfx('hf_rubber');
      var a=M.bindVolley(c,'bandsnap',big,read);
      a.loss=[];a.s=c.dx?c.dx<0?-1:1:c.u.face<0?-1:1;
      if(!c.on&&!a.tiles.some(function(t){return c.vis(t[0],t[1]);}))return;
      a.perch=perch(c.V,a);
      M.windup(c,big?'rise':'back',c.e.dur,big?5:4);
      for(var j=0;j<2;j++)c.fx('bandsnap',{L:j,a:a,dur:c.e.dur+.93});
    }
  });
});
// 쇠추 가운데 박힌 쐐기가 각성 때는 둘로 갈라진다.
function stud(g,big){
  poly(g,ink,[-7,-3,-3,-7,4,-7,7,-4,7,4,3,7,-4,7,-7,4]);
  poly(g,rust,[-6,-2,-2,-6,3,-6,6,-3,6,3,2,6,-3,6,-6,3]);
  poly(g,gold,[-6,-2,-2,-6,3,-6,6,-3,3,2,-6,3]);
  poly(g,cream,[-5,-2,-2,-5,3,-5,-2,-3,-5,1]);
  poly(g,ink,[-4,-1,-1,-4,3,-3,4,1,2,4,-3,3]);
  poly(g,big?mint:coral,[-3,0,0,-3,3,-1,0,2]);
  if(big)poly(g,blue,[0,0,4,-2,3,1,0,3]);
}
// 발을 내딛거나 공격할 때 고무줄이 늘어난다. 시간이 줄면 걸쇠가 한 칸씩 풀린다.
function ankle(g,a,w,v,front,name,pose,step){
  var f=M.firingPose(w,v,pose,step),q=f.walk,d=f.jab,h=f.hit;
  var left=v.calmN?1:sat(w.u.st.slow.t/w.snare.full),x=-5-q-3*d,y=-1.3-h;
  place(g,0,y,.1*q-.19*h,.91);
  poly(g,ink,[x,-3,1,-2,6,-4,7,-1,2,1,x,1]);
  poly(g,red,[x,-2,1,-1,6,-3,6,-1,1,0,x,0]);
  stroke(g,x,-1,6,-2,4+q-d,2.8,wine,a.big?mint:gold);
  place(g,x,-1,q*.4-h-d-1.6*left,.42+.09*left);stud(g,a.big);g.restore();
  g.fillStyle=cream;for(var i=0;i<3*left;i++)g.fillRect(-1+i*2,-1-i*.25,1.1,1.3);
  g.restore();
}
function brace(g,a,w,v,front,name,pose,step){
  if(!front)return;
  var f=M.firingPose(w,v,pose,step),p=M.wrist(a,name,v.calmN?'':pose),k=f.jab;
  place(g,p.x,p.y,p.angle+.1*f.walk,p.z);
  if(k){
    stroke(g,2,-1,5+14*k,-3,3-k,5*k,wine,coral);
    stroke(g,0,-2,6+13*k,-4,-3,2.4*k,red,a.big?mint:gold);
  }
  poly(g,ink,[-5,-3,0,-4,1,3,-4,3]);poly(g,red,[-4,-2,-1,-3,0,2,-3,2]);
  place(g,1+10*k,-2*k,.86*k+f.hit,.46+.15*k);stud(g,a.big);g.restore();g.restore();
}
function band(g,x,y,u,v,k,width,small){
  if(width<.05)return;
  var dx=u-x,dy=v-y,r=Math.hypot(dx,dy);if(r<1)return;
  g.beginPath();g.moveTo(x,y);g.quadraticCurveTo((x+u)*.5-k*dy/r,(y+v)*.5+k*dx/r,u,v);
  g.strokeStyle=wine;g.lineWidth=width*1.6;g.stroke();
  g.strokeStyle=red;g.lineWidth=width;g.stroke();
  if(!small){g.strokeStyle=coral;g.lineWidth=width*.36;g.stroke();}
}
// 고무줄을 당기면 양쪽 뿔도 휘어진다. 끝에 단 쇠고리는 줄의 방향을 따라 돈다.
function fork(g,pull){
  poly(g,ink,[-5,-1,4,-1,6,17,3,23,-4,23,-7,19]);
  poly(g,rust,[-4,0,3,0,4,17,1,21,-4,20,-5,17]);
  poly(g,red,[-4,4,4,3,4,15,-4,16]);
  for(var j=0;j<3;j++)poly(g,coral,[-4,5+j*4,3,3+j*4,3,5+j*4,-4,7+j*4]);
  poly(g,gold,[-5,16,4,15,4,18,-5,19]);
  for(var s=-1;s<=1;s+=2){
    place(g,0,2,0,1);g.scale(s,1);
    poly(g,ink,[-2,-5,6,-9,11,-23,21,-21,18,-7,13,1,4,5,-2,5]);
    poly(g,rust,[0,-4,7,-8,12,-22,20,-20,17,-7,12,0,3,4,0,3]);
    poly(g,amber,[1,-4,7,-8,12,-22,17,-21,14,-8,10,-2,1,2]);
    poly(g,cream,[3,-4,8,-8,12,-19,13,-17,10,-7]);
    poly(g,iron,[9,-15,12,-21,21,-20,20,-13]);
    place(g,16,-19+2*pull,s*pull,.85);stud(g,false);g.restore();g.restore();
  }
  place(g,0,1,0,.82);stud(g,false);g.restore();
}
function wheel(g,t,pull,small){
  g.rotate(t);
  var r=25-5*pull;
  for(var i=0;i<5;i++){
    var x=r*cos(.4*pi),y=r*sin(.4*pi);
    band(g,r,0,x,y,4*pull,3,small);
    if(!small)stroke(g,r-4,0,x,y-4,5,1.9,amber,cream);
    g.rotate(.4*pi);
  }
  for(i=0;i<5;i++){
    g.rotate(.4*pi);
    poly(g,ink,[3,-5,r-5,-6,r+3,0,r-5,6,11,6,4,3]);
    poly(g,iron,[5,-3,r-5,-5,r,0,r-6,5,12,4]);
    poly(g,amber,[5,-4,r-4,-5,r-8,-1,6,0]);
    poly(g,gold,[6,-4,r-5,-5,10,-2]);
    poly(g,mint,[10,1,r-6,1,r-8,3,12,3]);
    place(g,r,0,.2*pi-t,.81);stud(g,true);g.restore();
    if(!small)stroke(g,r+7,1,r-5,20,-6,2.4,red,cream);
  }
  place(g,0,0,-t*2,1.43);stud(g,true);g.restore();
}
function impact(g,x,y,k,big,angle){
  place(g,x,y,angle,k);
  poly(g,red,[-14,-4,-5,-5,-3,-16,2,-5,14,-8,5,0,13,7,3,5,-1,16,-5,5,-14,8,-8,1]);
  poly(g,gold,[-11,-3,-3,-3,-3,-11,1,-3,10,-6,3,0,9,5,2,3,-1,12,-3,3,-10,6,-6,0]);
  poly(g,cream,[-7,-1,-1,-3,0,-7,3,-1,7,0,1,2,-1,7,-3,1]);
  if(big)poly(g,mint,[3,-4,7,-11,7,-6,14,-7,8,-3,9,0]);
  g.restore();
}
// 쇠추가 적에게 닿은 뒤만 앞쪽에서 불꽃을 튀긴다. 빈 칸이나 보호막에서는 쇠추가 그대로 돌아온다.
function strike(g,a,b,age,small){
  var k=1-ramp(age/(a.end?.28:a.big?.105:.19));
  if(!k)return;
  for(var i=0;i<b.hits.length;i++){
    var h=b.hits[i];impact(g,h.x,h.y,k*(a.end?1:.65),a.big,.83*i+a.taps.length*.71);
  }
  if(!small)for(i=0;i<b.blocks.length;i++){
    var z=b.blocks[i];stroke(g,z.x-6,z.y+7,z.x+6,z.y+7,6*k,2*k,blue,mint);
  }
}
// 가장 멀리 뻗을 때도 끝의 쇠추는 명중한 칸에 먼저 닿는다. 다섯 타 중 셋째 뒤에는 바퀴를 거꾸로 돌린다.
X.kind('bandsnap',{L:1,draw:function(g,p,f,time,v){
  var a=p.a,w=M.visibleCaster(v,a);if(!w)return;
  var n=a.taps.length,b=a.taps[n-1],end=a.end,calm=v.calmN,small=M.compactCast(v),big=a.big;
  var t=calm?.43:v.gclk-a.at,d=b?v.gclk-b.at:0;
  if(calm&&end||end&&d>.79)return;
  var x=end?end.x:w.x*16+8,y=end?end.y:w.y*16+5,s=a.s;
  var finish=end?ramp((d-.05)/.39):0,k=calm?0:b?1-ramp(d/(big?.135:.23)):0;
  var build=calm?1:.45+.55*out(t/(big?.15:.12));
  var wait=!end&&(big?n===3:n===1),load=wait?ramp(d/(big?.24:.61)):0;
  var loose=calm?1:end?0:ramp(1-(a.times[n]-t)/(big?.09:.19));
  var pull=calm?.67:load*(1-loose),size=build*(1-finish),spin=calm?.12:6.5*t-3.8*(n>=4?1:load)+.6*k;
  var cx=x+s*(a.perch[0]-6*pull+5*k),cy=y+a.perch[1]-9*pull+5*k;
  var tilt=s*(.4+.39*pull-.21*k),ux=cx+s*(7-29*pull)*size,uy=cy+(-18+13*pull)*size;
  // 줄은 병사들 뒤로 걸고, 새총과 쇠바퀴는 줄 위로 들어 올린다.
  if(p.L){
    if(size>0){
      place(g,cx,cy,big?0:tilt,size);
      if(big)wheel(g,spin,pull,small);else fork(g,pull);
      g.restore();
      if(!big){place(g,ux,uy,pull,1.03*size);stud(g,false);g.restore();}
    }
    if(b&&!calm)strike(g,a,b,d,small);
    return;
  }
  if(size>0){
    var ey=-17+2*pull;
    if(!big)for(var j=-1;j<=1;j+=2){
      var bx=16*j*cos(tilt)-ey*sin(tilt),by=16*j*sin(tilt)+ey*cos(tilt);
      band(g,cx+bx*size,cy+by*size,ux,uy,2,3*size,small);
    }
    var reach=calm?.75:end?1-finish:n?1-(1-k)*(.63-.6*loose):.18+.79*loose;
    for(var i=0;i<a.tiles.length;i++){
      var tile=a.tiles[i],tx=tile[0]*16+8,ty=tile[1]*16+6;
      if(k&&b)for(j=0;j<b.hits.length;j++)if(b.hits[j].j===i){tx=b.hits[j].x;ty=b.hits[j].y;break;}
      var ang=i*.4*pi+spin,ax=big?cx+cos(ang)*(25-5*pull)*size:ux,ay=big?cy+sin(ang)*(25-5*pull)*size:uy;
      var u=ax+(tx-ax)*reach,r=ay+(ty-ay)*reach,bend=(i-2)*(1.5+17*(1-reach))+sin(t*14+i)*6*(1-k);
      band(g,ax,ay,u,r,bend*size,(big?3.2:2.8)*size,small);
      place(g,u,r,ang+2*reach,size*(.62+.24*k));stud(g,big);g.restore();
    }
    stroke(g,cx,cy,x,y,-6*pull,4*size,red,gold);
  }
  if(!end)return;
  if(a.jump){
    var jmp=a.jump,q=out(d/.56),fade=1-ramp((d-.28)/.5);
    var xx=cx+(jmp.x-cx)*q,yy=cy+(jmp.y-cy)*q-22*sin(q*pi);
    stroke(g,cx,cy,jmp.x,jmp.y,-25,7*fade,wine,gold);
    place(g,xx,yy,8*q,fade);stud(g,big);g.restore();
    stroke(g,xx-16*fade,yy+8,xx+16*fade,yy+8,10,4*fade,red,cream);
  }
  if(d<.48)for(i=0;i<a.loss.length;i++){
    var l=a.loss[i],drop=out(d/.48);
    stroke(g,l.x,l.y,l.x-8*drop,l.y+(8+l.n*.6)*drop,4,4*(1-drop),blue,mint);
  }
}});
M.solo.elasti={floor:1,delay:.07,span:.79,
  scene:function(g,p){
    var a=p.bandsnap;if(!a||a.cut||a.end||a.source.u.dead||a.source.u.veil)return;
    var b=a.taps[a.taps.length-1],k=b?1-ramp((p.t-b.at+a.at)/.18):0;
    if(k)stroke(g,p.x-4*a.s,p.y-6,p.x+14*a.s,p.y-1,-7,4*k,red,cream);
  },
  draw:function(g,p,t,v){
    var a=p.bandsnap;if(!a||!a.end||!M.visibleCaster(v,a)||M.compactCast(v))return;
    var home=a.jump||a.end,q=ramp(t),size=1-ramp((t-.62)/.38);
    for(var i=0;i<5;i++){
      var r=2*pi*i/5-3*q,range=9+23*sin(pi*q);
      place(g,home.x+cos(r)*range,home.y+sin(r)*range*.62,r,size);
      stroke(g,-6,9,0,0,-4,3,red,gold);
      g.scale(.61,.61);stud(g,true);g.restore();
    }
  }
};
})(DS);
