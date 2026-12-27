// 아우스터리츠. 안개를 가른 포탄 하나가 떨어진 뒤에만 해가 뜬다. 각성 때는 그 자리에서 두 번 더 울린다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval,ramp=P.ramp,out=P.out;
var pi=Math.PI,sin=Math.sin,cos=Math.cos,ink='#18162d',navy='#23396a',steel='#6886b9',frost='#d0efff';
var brass='#ae5521',gold='#ffaa24',fire='#ff531b',lemon='#ffed77',white='#fffde6',smoke='#a6b2cf';
function read(c,evs,i){
  var a=c.battery,tap=a.taps[a.taps.length-1],ids=evs[i].ids||[];
  while(++i<evs.length){
    var e=evs[i];if(M.beatBoundary(e.t))break;
    var w=c.V.vu[e.id];if(!w||w.u.veil||ids.indexOf(e.id)<0)continue;
    if(e.t==='hit'&&e.by===c.u.id&&e.v>0&&e.type!=='reflect')tap.hits.push([w.x*16+8,w.y*16+12]);
    if(a.end&&e.t==='status'&&e.s==='slow')a.slow.push(e.id);
    if(a.end&&e.t==='gauge'&&e.by===c.u.id&&e.v<0)a.loss.push({id:e.id,n:-e.v});
  }
}
// 발사 뒤에 움직여도 포대와 포탄은 처음 겨눈 자리에 둔다.
D.fogBattery={
  start:function(c,big){
    var f=c.e.from||[c.ux,c.uy],a=c.battery={big:big,s:c.dx<0?-1:1,at:c.V.gclk,
      x:f[0]*16+8,y:f[1]*16+8,cast:null,cut:false,end:false,taps:[],loss:[],slow:[]};
    c.dim(.35).castPose(gold).sfx('gandalHorn');
    a.cast=c.v&&c.v.cast;c.readBeat=read;
    c.fx('np_dawn',{x:c.cx,y:c.cy,x1:f[0],y1:f[1],a:a,dur:c.e.dur+.93});
    c.fx('np_round',{x:c.cx,y:c.cy,x1:f[0],y1:f[1],a:a,dur:c.e.dur+.76});
  },
  warn:function(c,e){
    var a=c.battery;
    // 예고 길이는 각성의 여진 두 번을 뺀 첫 타까지다.
    a.first=e.dur;a.fire=e.dur*.35;
    c.at(a.fire,function(){if(!a.cut&&!a.taps.length)c.boom('quakeHit');});
    c.at(e.dur*.69,function(){if(!a.cut&&!a.taps.length)c.sfx('fallWhistle');});
  },
  land:function(c,last){
    var a=c.battery;
    a.taps.push({at:c.V.gclk,hits:[]});a.end=last;
    c.boom(a.taps.length===1?'meteorHit':'quakeHit');
    if(c.ids&&c.ids.length)c.shake(last?.24:.14).stop(last?.045:.023);
    if(!c.calm)c.light(c.cx,c.cy,36,last?gold:fire,.58,.23);
  },
  cancel:function(c){c.battery.cut=true;M.cancelPose(c,c.battery);}
};
function wheel(g,r,small){
  place(g,-3,6,r,1);
  oval(g,0,0,11,11,ink);oval(g,0,0,9.5,9.5,gold);oval(g,0,0,8,8,brass);oval(g,0,0,6.7,6.7,ink);
  for(var i=0;i<(small?3:5);i++){
    g.rotate(pi/(small?3:5));
    g.fillStyle=gold;g.fillRect(-.76,-8,1.52,16);
  }
  oval(g,0,0,3.5,3.5,ink);oval(g,0,0,2.3,2.3,lemon);g.restore();
}
function howitzer(g,kick,turn,aim,big,small){
  poly(g,ink,[-25,12,1,-5,9,2,-20,16,-25,16]);poly(g,brass,[-22,12,1,-3,6,2,-20,14]);
  place(g,0,0,-aim-.18*kick,1);g.translate(-6*kick,0);
  poly(g,ink,[-18,-3,-13,-8,14,-6,15,-8,20,-8,20,8,15,8,14,6,-13,8,-18,3]);
  poly(g,big?navy:brass,[-16,-2,-12,-6,17,-4,17,4,-12,6,-16,2]);
  poly(g,big?steel:gold,[-14,-3,-12,-6,16,-4,16,0,-14,0]);
  stroke(g,-14,-4,16,-3,0,2,lemon,white);
  for(var j=0;j<3;j++){
    var x=j===0?-11:j===1?6:16;
    g.fillStyle=gold;g.fillRect(x,-6,2.4,12);g.fillStyle=lemon;g.fillRect(x,-6,2.4,3);
  }
  if(big)poly(g,gold,[-7,0,-3,-4,1,0,-3,4]);
  g.restore();wheel(g,turn,small);
}
// 시선이 닿는 높이 안에서 포물선을 잇는다. 수직으로 쏠 때도 포구가 겨눈 쪽을 향한다.
function shot(g,v,a,x,y,t,small,still){
  var fireAt=a.fire,fall=a.first,dt=t-fireAt;
  if(!fall||t>fall+.39)return;
  var k=a.big?1.09:.84,s=a.s,left=v.cam.x,right=left+v.W/v.k;
  var ox=Math.max(left+27*k,Math.min(right-27*k,a.x-s*18));
  var oy=Math.min(v.cam.y+v.H/v.k-18*k,a.y+10);
  var h=Math.max(6,Math.min(a.big?53:43,Math.min(oy,y)-v.cam.y-19));
  var theta=Math.atan2(Math.max(9,4*h+oy-y),Math.max(3,s*(x-ox)));
  var rise=still?1:out(t/fireAt),kick=still?0:out(dt/.07)*(1-ramp((dt-.08)/.27));
  var mx=ox+s*20*k*cos(theta),my=oy-20*k*sin(theta);
  g.save();g.globalAlpha*=1-ramp((t-fall)/.33);
  place(g,ox-s*(9*(1-rise)+kick*3),oy,0,k);g.scale(s,1);
  howitzer(g,kick,(1-rise)*-1.7-kick*.3,.15+(theta-.15)*rise,a.big,small);g.restore();
  if(!still&&dt>=0&&dt<.18){
    place(g,mx,my,s>0?-theta:pi+theta,k*(1-ramp(dt/.18)));
    poly(g,fire,[-4,-4,6,-10,6,-5,24,0,6,5,6,10,-4,4]);poly(g,lemon,[0,-4,17,0,0,4]);g.restore();
  }
  if(!a.taps.length&&(still||dt>=0)){
    var u=still?.51:Math.min(.985,dt/(fall-fireAt)),r=a.big?6.3:4.8;
    for(var i=small?0:6;i>=0;i--){
      var b=u-.037*i;if(b<0)continue;
      var px=mx+(x-mx)*b,py=my+(y-my)*b-h*4*b*(1-b);
      if(i){oval(g,px,py,r*(.82-i*.09),r*(.82-i*.09),i>3?smoke:i>1?fire:gold);continue;}
      oval(g,px,py,r+1,r+1,lemon);oval(g,px,py,r,r,ink);oval(g,px-1,py-2,r*.61,r*.42,steel);
      oval(g,px-2,py-2,1.3,1.3,white);
    }
  }
  g.restore();
}
function horizon(g,x,y,u,big,small){
  var r=big?16:12;
  g.save();g.translate(x,y);
  if(u>0){
    g.save();g.beginPath();g.rect(-46,-52,92,53);g.clip();
    g.translate(0,r-(r+8)*u);
    if(!small)for(var i=-3;i<=3;i++){
      place(g,0,0,.45*i,1);
      poly(g,gold,[-2,-r+1,0,-r-8-(i%2?0:7),2,-r+1]);g.restore();
    }
    oval(g,0,0,r,r,fire);oval(g,0,-1,r-2,r-2,gold);oval(g,0,-2,r-5,r-5,lemon);
    stroke(g,-r,-6,r,-6,-1,2.5,gold,white);g.restore();
  }
  for(var s=-1;s<=1;s+=2){
    place(g,s*(8+16*u),0,0,1);g.scale(s,1);
    poly(g,steel,[-14,1,-7,-3,2,-2,9,-7,17,-4,18,-2,33,1]);
    poly(g,frost,[-11,0,1,-1,9,-6,14,-4,11,-4,9,-2,25,0]);
    stroke(g,-10,2,32,2,1,3,navy,smoke);
    if(!small)stroke(g,2,5,23,5,1,2,steel,white);
    g.restore();
  }
  g.restore();
}
// 첫 충격은 땅을 깨고, 이어지는 두 번의 여진은 터진 틈의 양쪽을 차례로 들어 올린다.
D.skfx.kind('np_dawn',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cut)return;
  var small=M.compact(v),still=v.calmN,n=a.taps.length;
  var d=n?v.gclk-a.taps[n-1].at:0,b=still?.82:out(d/.42),h=n?(still?1:out((v.gclk-a.taps[0].at)/.55)):0;
  g.save();
  try{
    if(a.end)g.globalAlpha*=1-ramp((d-.42)/.45);
    var hy=Math.max(v.cam.y+35,y-29);
    horizon(g,x-a.s*14,hy,h,a.big,small);
    if(!n)return;
    var r=(a.big?23+5*n:30)*b;
    oval(g,x,y+4,r,r*.41,ink);oval(g,x,y+3,r*.92,r*.33,brass);
    oval(g,x,y+2,r*.81,r*.29,fire);oval(g,x,y+3,r*.64,r*.21,lemon);
    for(var i=0;i<(small?4:8);i++){
      var theta=pi*i*(small?.5:.25)+.26,dx=cos(theta)*r,dy=sin(theta)*r*.68;
      stroke(g,x,y+4,x+dx*1.36,y+dy+4,6,4,ink,gold);
      if(!small)stroke(g,x+dx*.87,y+dy*.6+4,x+dx*.99-8,y+dy+4,-3,2,ink,brass);
    }
    for(i=0;i<a.slow.length;i++){
      var w=v.vu[a.slow[i]];if(!w||w.u.veil||w.gone)continue;
      place(g,w.x*16+8,w.y*16+13,0,1);
      for(var j=-1;j<=1;j+=2){
        oval(g,j*6,0,3.4,2.3,ink);oval(g,j*6,-.5,2.5,1.5,frost);oval(g,j*6,0,1.7,.8,navy);
      }
      stroke(g,-5,0,5,0,2,3,navy,frost);g.restore();
    }
    for(i=0;i<a.loss.length;i++){
      w=v.vu[a.loss[i].id];if(!w||w.u.veil||w.gone)continue;
      place(g,w.x*16+8,w.y*16+14+4*b,0,1);
      poly(g,ink,[-5,-3,0,-1,5,-3,5,1,0,4,-5,1]);
      poly(g,lemon,[-4,-1,0,0,4,-1,0,3]);g.restore();
    }
  }finally{g.restore();}
}});
D.skfx.kind('np_round',{L:1,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cut)return;
  var t=v.gclk-a.at,small=M.compact(v),still=v.calmN,n=a.taps.length;
  g.save();
  try{
    shot(g,v,a,x,y,t,small,still);
    if(!n)return;
    var tap=a.taps[n-1],d=v.gclk-tap.at;
    if(d>.5)return;
    var k=still?.62:ramp(d/.48),b=still?.81:out(d/.35),s=n===2?-1:1;
    g.globalAlpha*=1-k;
    for(var i=0;i<tap.hits.length;i++){
      var pos=tap.hits[i],tx=pos[0],ty=pos[1];
      stroke(g,tx-7*s,ty+1,tx+6*s,ty-10,4*s,5*(1-k),fire,white);
    }
    if(small)return;
    for(i=0;i<8;i++){
      var side=i%2?1:-1,l=i>>1;
      if(n===2&&side>0)continue;
      place(g,x+side*(7+l*10)*b,y+7-(l%2?14:26)*4*k*(1-k),side*4*k,.82);
      poly(g,ink,[-5,0,-2,-4,4,-3,5,2,-1,4]);poly(g,brass,[-4,-1,-2,-3,3,-2,1,1]);
      stroke(g,-4,-1,4,-3,-2,2,fire,lemon);g.restore();
    }
  }finally{g.restore();}
}});
// 포대에 남은 바퀴 자국과, 개어 가는 하늘을 비추는 황동 망원경.
M.solo.napoleon={floor:0,delay:.27,span:1.12,
  scene:function(g,p){
    if(p.landed)return;
    var s=p.tx<p.x?-1:1;
    for(var i=0;i<2;i++)stroke(g,p.x-s*30,p.y+17+i*4,p.x+s*6,p.y+17+i*4,-1,3,ink,brass);
  },
  draw:function(g,p,t,v){
    var x=Math.max(v.cam.x+32,Math.min(v.cam.x+v.W/v.k-33,p.x)),s=p.tx<p.x?-1:1;
    var y=p.y-v.cam.y>55?p.y-31:p.y+29,b=out(t/.48);
    place(g,x,y,0,1);g.scale(s,1);
    for(var j=-1;j<=1;j+=2)stroke(g,0,0,j*9,15,0,4,ink,gold);
    g.rotate(.25-.62*b);
    for(var i=0;i<3;i++){
      var dx=-22+i*(8+5*b),h=4+i*1.5;
      poly(g,ink,[dx,-h,dx+17,-h,dx+17,h,dx,h]);
      poly(g,i===1?navy:brass,[dx+1,1-h,dx+16,1-h,dx+16,h-1,dx+1,h-1]);
      stroke(g,dx,2-h,dx+16,2-h,0,2,gold,white);
    }
    var edge=10+10*b;
    oval(g,edge,0,4,8,ink);oval(g,edge,0,3,7,frost);oval(g,edge,1,2,4,gold);
    g.restore();
  }
};
})(DS);
