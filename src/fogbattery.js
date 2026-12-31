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
    var w=c.V.vu[e.id];if(!w||w.gone||w.u.veil||ids.indexOf(e.id)<0)continue;
    if(e.t==='hit'&&e.by===c.u.id&&e.v>0&&e.type!=='reflect')tap.hits.push([w.x*16+8,w.y*16+12]);
    if(a.end&&e.t==='status'&&e.s==='slow'&&M.activeStatus(c,w,evs,i,0)){
      M.clasp(c,w,'st','slow',mud);
      a.slow.push(e.id);
    }
    if(a.end&&e.t==='gauge'&&e.by===c.u.id&&e.v<0)a.loss.push({id:e.id,n:-e.v});
  }
}
// 발사 뒤에 움직여도 포대와 포탄은 처음 겨눈 자리에 둔다.
D.fogBattery={
  start:function(c,big){
    var f=c.e.from||[c.ux,c.uy];
    c.dim(.35).castPose(gold).sfx('gandalHorn');
    var a=M.bindCast(c,'battery',read,{big:big,s:c.dx<0?-1:1,
      x:f[0]*16+8,y:f[1]*16+8,end:false,taps:[],loss:[],slow:[]});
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
  cancel:M.cancelCast
};
var stamp=P.stamps();
// 포탄이 만든 진창은 둔화가 남은 발을 따라간다. 걸을 때 두 발이 번갈아 빠진다.
function mud(g,a,w,v,front,spn,pose,step){
  var tilt=!v.calmN&&w.t<1?.2*sin(pi*w.t)*(step===2?-1:1):0;
  place(g,0,-1,tilt,.84);
  stamp(g,'mud',-11,-4,22,8,puddle);g.restore();
}
function puddle(g){
  for(var j=-1;j<=1;j+=2){
    oval(g,j*6,0,3.4,2.3,ink);oval(g,j*6,-.5,2.5,1.5,frost);oval(g,j*6,0,1.7,.8,navy);
  }
  stroke(g,-5,0,5,0,2,3,navy,frost);
}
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
  place(g,0,0,-aim-.14*kick,1);g.translate(5-5*kick,0);g.scale(1.32,1);
  poly(g,ink,[-18,-3,-13,-8,14,-6,15,-8,20,-8,20,8,15,8,14,6,-13,8,-18,3]);
  poly(g,big?navy:brass,[-16,-2,-12,-6,17,-4,17,4,-12,6,-16,2]);
  poly(g,big?steel:gold,[-14,-3,-12,-6,16,-4,16,0,-14,0]);
  stroke(g,-14,-4,16,-3,0,2,lemon,white);
  for(var j=0;j<3;j++){
    var x=j===0?-11:j===1?6:16;
    g.fillStyle=gold;g.fillRect(x,-6,2.4,12);g.fillStyle=lemon;g.fillRect(x,-6,2.4,3);
  }
  g.fillStyle=brass;g.fillRect(16,3,2.4,3);
  if(big)poly(g,gold,[-7,0,-3,-4,1,0,-3,4]);
  g.restore();wheel(g,turn,small);
}
// 시선이 닿는 높이 안에서 포물선을 잇는다. 수직으로 쏠 때도 포구가 겨눈 쪽을 향한다.
function shot(g,v,a,x,y,t,small,still){
  var fireAt=a.fire,fall=a.first,dt=t-fireAt;
  if(!fall||t>fall+.39)return;
  var k=a.big?1.52:1.1,s=a.s,left=v.cam.x,right=left+v.W/v.k;
  var ox=Math.max(left+27*k,Math.min(right-27*k,a.x-s*29));
  var oy=Math.min(v.cam.y+v.H/v.k-18*k,a.y+13);
  var h=Math.max(6,Math.min(a.big?53:43,Math.min(oy,y)-v.cam.y-19));
  var theta=Math.atan2(Math.max(9,1.65*h+oy-y),Math.max(3,s*(x-ox)));
  var rise=still?1:out(t/fireAt),kick=still?0:out(dt/.07)*(1-ramp((dt-.08)/.27));
  var mx=ox+s*31*k*cos(theta),my=oy-31*k*sin(theta);
  h=Math.max(4,Math.min(h,(my+y)*.5-v.cam.y-16));
  g.save();g.globalAlpha*=1-ramp((t-fall)/.33);
  place(g,ox-s*(9*(1-rise)+kick*4),oy,0,k);g.scale(s,1);
  howitzer(g,kick,(1-rise)*-1.7-kick*.3,.15+(theta-.15)*rise,a.big,small);g.restore();
  if(!still&&dt>=0&&dt<.52){
    var puff=out(dt/.5);
    place(g,mx,my,s>0?-theta:pi+theta,k);
    g.save();g.globalAlpha*=.74*(1-ramp(dt/.52));
    for(var j=0;j<(small?2:4);j++)oval(g,(4+j*4)*puff,(j%2?6:-6)*puff,4+7*puff,4+5*puff,j%2?smoke:frost);
    g.restore();
    if(dt<.21){
      var flare=1-ramp(dt/.21);g.scale(flare,flare);
      poly(g,fire,[-6,-5,13,-15,9,-7,36,0,10,6,14,14,-6,5]);poly(g,lemon,[-5,-4,21,-1,8,3,9,8,-5,4]);
    }
    g.restore();
  }
  if(!a.taps.length&&(still||dt>=0)){
    var u=still?.51:Math.min(.985,dt/(fall-fireAt)),r=a.big?9.4:5.6;
    for(var i=small?0:6;i>=0;i--){
      var b=u-.037*i;if(b<0)continue;
      var px=mx+(x-mx)*b,py=my+(y-my)*b-h*4*b*(1-b);
      if(i){oval(g,px,py,r*(.97-i*.11),r*(.97-i*.11),i>3?smoke:i>1?fire:gold);continue;}
      oval(g,px,py,r+1,r+1,lemon);oval(g,px,py,r,r,ink);oval(g,px-r*.11,py-r*.15,r*.8,r*.75,navy);
      stroke(g,px-r*.77,py,px+r*.44,py-r*.7,-r*.61,r*.36,steel,white);
    }
  }
  g.restore();
}
// 두 겹의 안개가 능선을 따라 흐르다 해가 솟는 자리를 내준다. 포탄과 햇살은 서로 다른 층에 둔다.
function horizon(g,x,y,r,u,t,small){
  var alpha=g.globalAlpha;
  g.save();g.translate(x,y);
  if(u>0){
    g.save();g.beginPath();g.rect(-3*r,-3*r,6*r,3*r);g.clip();
    g.translate(0,r*(1-1.29*u));
    g.globalAlpha=alpha*.18;
    oval(g,0,0,r*1.2,r*1.2,gold);
    g.globalAlpha=alpha*.65*u;g.fillStyle=lemon;g.beginPath();
    var count=small?5:9;
    for(var i=-count;i<=count;i++){
      var a=i*1.5/count,l=r*(1+u*(i%2?.53:1.23)),dx=sin(a),dy=-cos(a);
      g.moveTo(dx*r-2,dy*r-3*dx);g.lineTo(dx*l,dy*l);g.lineTo(dx*r+2,dy*r+3*dx);
    }
    g.fill();g.globalAlpha=alpha;
    oval(g,0,0,r,r,fire);oval(g,0,0,r-2,r-2,gold);
    oval(g,0,-1,r*.83,r*.83,lemon);oval(g,0,-2,r*.72,r*.72,white);
    g.restore();
  }
  for(var side=-1;side<=1;side+=2){
    g.save();g.scale(side,1);
    g.translate(r*(.48*u-.16),0);
    poly(g,navy,[-8,1,8,-1,24,-4,32,-9,47,-4,51,-5,72,1,30,4]);
    poly(g,steel,[2,0,24,-4,32,-9,45,-4,33,-5,38,-2,23,-2]);
    poly(g,frost,[18,-3,32,-9,42,-5,33,-7,29,-4,29,-6]);
    g.translate(r*(.66*u-.25),0);
    for(i=0;i<(small?1:2);i++){
      g.save();g.translate(9*sin(t*3+side+i*3)-9,8*i+side*1.5);
      g.globalAlpha=alpha*(i?.52:.66);g.fillStyle=i?frost:smoke;
      g.beginPath();g.moveTo(0,-1);g.quadraticCurveTo(11,-2,15,-5);
      g.quadraticCurveTo(24,-18-3*side,36,-8);g.quadraticCurveTo(50,-15,57,-4);
      g.quadraticCurveTo(71,-7,98,-1);g.quadraticCurveTo(49,11,0,-1);g.fill();
      stroke(g,-6,-1,84,-2,-3,4,u>.4?'#ffce80':frost,white);g.restore();
    }
    g.restore();
  }
  if(u>0)stroke(g,-r*1.4,0,r*1.4,0,0,3,lemon,white);
  g.restore();
}
// 첫 폭발과 두 여진. 두 번째는 땅의 한쪽이 들리고, 마지막에는 양쪽으로 불길이 길게 뻗는다.
function blast(g,x,y,d,n,big,still){
  if(d>.47)return;
  var u=still?.68:out(d/.32),w=big?(n===3?74:n===2?58:36):48;
  g.save();g.translate(x,y+7);g.globalAlpha*=still?.54:1-ramp((d-.16)/.31);
  g.scale(w*u/50,(big?(n===3?1.46:n===2?.96:1.24):1)*(.53+.47*u));
  if(n===2)g.transform(1,0,.72,1,0,0);
  for(var j=0;j<3;j++){
    g.fillStyle=j===0?fire:j===1?gold:white;
    g.beginPath();g.moveTo(0,-9);
    for(var side=-1;side<=1;side+=2){
      var s=n===2&&side>0?.35*side:side;
      g.quadraticCurveTo(9*s,-4,14*s,-23-4*side);g.quadraticCurveTo(13*s,-8,31*s,-19-4*side);
      g.quadraticCurveTo(26*s,-6,52*s,-16+4*side);g.quadraticCurveTo(37*s,-4,54*s,0);
      g.quadraticCurveTo(34*s,5,0,4);g.moveTo(0,-9);
    }
    g.fill();g.scale(.78,.73);
  }
  g.restore();
}
D.skfx.kind('np_dawn',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cut||v.sim.result)return;
  var small=M.compact(v),still=v.calmN,n=a.taps.length;
  var d=n?v.gclk-a.taps[n-1].at:0,b=still?.82:out(d/.42),sun=a.big?39:27;
  var h=still?1:out((d-.065)/.53);
  if(a.big)h=n===1?.17*h:n===2?.17+.18*h:.35+.65*h;
  g.save();
  try{
    if(a.end)g.globalAlpha*=1-ramp((d-.55)/.32);
    var hy=Math.max(v.cam.y+sun*1.34,y-18);
    horizon(g,x-a.s*11,hy,sun,n?h:0,still?0:v.gclk-a.at,small);
    if(!n)return;
    // 틈은 여진마다 조금씩 더 벌어진다. 식은 자리에 다음 충격이 다시 닿는다.
    var r=a.big?(n===1?28*b:18+5*n+5*b):30*b;
    g.save();g.translate(x,y+4);g.scale(r/32,r/32);
    poly(g,ink,[-46,5,-32,0,-35,-3,-28,-4,-17,-12,-4,-11,10,-15,7,-11,31,-5,42,-9,32,-2,37,4,26,7,24,13,15,10,2,13,-17,12,-30,16,-24,9,-34,5,-28,4]);
    oval(g,0,-1,31,11,brass);oval(g,0,1,28,10,ink);
    poly(g,fire,[-32,1,-17,2,-8,-7,12,-6,9,-4,27,-3,20,0,30,3,8,2,11,5,-9,8,-4,4]);
    if(d<.44)oval(g,0,0,23*(1-b),7*(1-b),lemon);
    g.restore();
    blast(g,x,y,d,n,a.big,still);
    for(var i=0;i<a.loss.length;i++){
      var w=v.vu[a.loss[i].id];if(!w||w.u.veil||w.u.dead||w.gone)continue;
      place(g,w.x*16+8,w.y*16+14+4*b,0,1);
      stamp(g,'loss',-6,-4,12,9,loss);g.restore();
    }
  }finally{g.restore();}
}});
function loss(g){
  poly(g,ink,[-5,-3,0,-1,5,-3,5,1,0,4,-5,1]);
  poly(g,lemon,[-4,-1,0,0,4,-1,0,3]);
}
function chip(g){
  poly(g,ink,[-5,0,-2,-4,4,-3,5,2,-1,4]);poly(g,brass,[-4,-1,-2,-3,3,-2,1,1]);
  stroke(g,-4,-1,4,-3,-2,2,fire,lemon);
}
D.skfx.kind('np_round',{L:1,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cut||v.sim.result)return;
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
    for(i=0;i<6;i++){
      var side=i%2?1:-1,l=i>>1;
      if(n===2&&side>0)continue;
      place(g,x+side*(17+l*16+side*4)*b*(n===3?1.37:1),y+7-((l%2?17:28)+4*side+l*3)*4*k*(1-k),side*4*k,.58+.18*l);
      stamp(g,'chip',-6,-6,12,12,chip);g.restore();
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
    if(v.sim.result)return;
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
