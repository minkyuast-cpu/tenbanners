// 세 갈래 창. 첫 물길은 제자리에 남고, 각성의 높은 물결은 집중이 끊기면 걷힌다.
(function(D){
'use strict';
var M=D.ultMotion,X=D.skfx,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sat=D.stellar.brush.sat,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#0c1437',deep='#14236f',violet='#5020bc',plum='#3a156f',lilac='#bc92ff',
    navy='#0f459a',blue='#0b81dd',teal='#00b6ce',surf='#30eeef',ice='#a1fffc',
    brass='#a44527',gold='#ffb31a',sun='#ffe676',bone='#fffbc4',white='#f7ffff';

function read(c,ev,i){
  var a=c.tide,v=c.V,e=ev[i],ids=e.ids||[],b={at:v.gclk,hits:[]};
  a.taps.push(b);if(e.last)a.end=b;
  while(++i<ev.length){
    var h=ev[i];if(M.beatBoundary(h.t))break;
    var w=v.vu[h.id];
    if(!w||w.gone||w.u.side===c.u.side||ids.indexOf(h.id)<0)continue;
    if(h.t==='hit'&&h.by===a.id&&h.v>0&&!w.u.veil)
      b.hits.push({id:h.id,x:w.x*16+8,y:w.y*16+8});
    if(!e.last)continue;
    if(h.t==='knock'&&!h.pull&&!w.u.veil&&(w.tx!==h.x||w.ty!==h.y))
      a.push.push({id:h.id,x:w.tx*16+8,y:w.ty*16+12,dx:(h.x-w.tx)*16,dy:(h.y-w.ty)*16});
    if(h.t==='status'&&(h.s==='wet'||h.s==='slow'&&a.big)&&M.activeStatus(c,w,ev,i,0)){
      M.clasp(c,w,'st',h.s,h.s==='wet'?wet:slow);
      a[h.s].push(h.id);
    }
  }
  if(!M.visibleCaster(v,a))return;
  if(!a.big||e.last)c.boom('water').shake(e.last?(a.big?.42:.31):.21);
  else c.sfx('water').shake(.11+.018*a.taps.length);
  if(e.last&&b.hits.length)c.stop(a.big?.085:.06);
  if(e.last&&!c.calm)c.light(c.cx,c.cy,46,surf,.73,.38);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('orm',big),{guest:'orm',own:1,tier:big?5:4,
    motion:big?'물결을 다섯 번 쌓아 큰 파도 쏟기':'삼지창으로 물기둥을 세워 밀기',
    cast:function(c){
      D.WI_FXH.con(c);c.dim(big?.56:.36).castPose(big?lilac:surf).sfx('water');
      var f=c.e.from||[c.ux,c.uy],to=c.tiles[c.tiles.length-1]||f;
      var dx=(to[0]-f[0])*16,dy=(to[1]-f[1])*16;
      var a=M.bindCast(c,'tide',read,{source:c.v,big:big,plan:M.beatTimes(c.S),taps:[],wet:[],slow:[],push:[],
        x:f[0]*16+8,y:f[1]*16+8,dx:dx,dy:dy,s:dx?dx<0?-1:1:c.u.face<0?-1:1});
      if(!c.on&&!c.tiles.some(function(q){return c.vis(q[0],q[1]);}))return;
      c.fx('tideCurl',{a:a,dur:c.e.dur+1.25});
      c.fx('tideFork',{a:a,dur:c.e.dur+.78});
    },cancel:M.cancelCast
  });
});
function glint(g,x,y,k,c){
  place(g,x,y,-.21,k);
  poly(g,c,[-10,0,-2,-2,0,-13,2,-2,10,0,2,2,0,13,-2,2]);
  poly(g,white,[-6,0,-1,-1,0,-9,1,-1,6,0,1,1,0,9,-1,1]);g.restore();
}
function drop(g,x,y,k,r){
  place(g,x,y,r,k);
  g.beginPath();g.moveTo(0,-8);g.bezierCurveTo(-15,11,15,11,0,-8);g.fillStyle=ink;g.fill();
  g.beginPath();g.moveTo(0,-6);g.bezierCurveTo(-11,9,11,9,0,-6);g.fillStyle=surf;g.fill();
  oval(g,-1,0,1.2,2.1,white);g.restore();
}
// 물방울은 몸에 맺히다가 걸음과 평타가 뻗는 쪽으로 튄다. 둔화의 닻과 따로 남을 수 있다.
function wet(g,a,w,v,front,name,pose,step){
  var still=v.calmN,t=still?.35:((v.gclk-a.end.at)*1.4+.17*w.u.x)%1;
  var walk=!still&&w.t<1?sin(pi*w.t)*(step===1?1:-1):0;
  var l=!still&&w.lunge,k=l?sin(pi*sat(l.t)):0,hit=!still&&w.hit?sin(pi*sat(w.hit.t)):0;
  var x=-5.1-1.9*walk-hit,y=-10+9*t-3*hit;
  drop(g,x,y,.43-.16*t,.3*walk-.5*hit);
  stroke(g,-6+walk,-.9,6+walk,-1.5,2.9+1.3*walk,2.3,blue,ice);
  if(!M.compact(v))drop(g,5.6+hit,-5-3*t-3*hit,.28,.7*hit);
  if(l){
    var turn=Math.atan2(l.dy,l.dx*(w.u.face<0?-1:1));
    place(g,1,-4,turn,k);
    stroke(g,-2,3,12,-2,4,2.8,blue,ice);drop(g,11,-2,.35,1.07);g.restore();
  }
}
function anchor(g){
  poly(g,ink,[-2,-4,2,-4,2,3,5,2,4,1,8,-1,8,4,6,3,0,8,-6,3,-8,4,-8,-1,-4,1,-5,2,-2,3]);
  poly(g,gold,[-1,-4,1,-4,1,5,6,2,5,1,7,0,7,3,6,2,0,6,-6,2,-7,3,-7,0,-5,1,-6,2,-1,5]);
  oval(g,0,-5,3.6,3.6,ink);oval(g,0,-5,2.5,2.5,sun);oval(g,0,-5,1.2,1.2,plum);
}
function slow(g,a,w,v,front,name,pose,step){
  var still=v.calmN,s=step===1?1:-1,l=!still&&w.lunge,k=l?sin(pi*sat(l.t)):0;
  var foot=!still&&w.t<1?sin(pi*w.t):0,jerk=!still&&w.hit?sin(pi*sat(w.hit.t)):0;
  var x=-6-2.6*foot-2*k+jerk,y=.4-.7*s*foot;
  stroke(g,x,y,4,-2.6-s*foot,-4.6+foot+2*k,2.6,plum,lilac);
  if(!M.compact(v)){
    for(var i=0;i<3;i++){
      place(g,x+1.4+i*2.5,-2-.56*i+.7*s*foot,-.24+s*.28*foot,1);
      oval(g,0,0,1.35,.9,ink);oval(g,0,0,.87,.43,i===1?gold:lilac);g.restore();
    }
  }
  place(g,x,y,-.4+.37*s*foot-.35*k+.45*jerk,.5);anchor(g);g.restore();
}
// 두 바깥 날은 같은 축에 물려 있다. 물을 모으면 바깥으로 열리고 내려칠 때 안으로 걸린다.
function fork(g,big,k,light,small){
  poly(g,ink,[-28,0,-21,-4,-18,-2,18,-2,18,2,-18,2,-21,4]);
  poly(g,brass,[-26,0,-21,-3,-18,-1,18,-1,18,1,-18,1,-21,3]);
  poly(g,gold,[-26,0,-21,-3,-18,-1,18,-1,18,.5,-18,.5,-21,1]);
  if(!small)for(var j=0;j<3;j++){
    var x=-13+j*4;
    poly(g,ink,[x,-2,x+2,-2,x,2,x-2,2]);
    poly(g,big?lilac:surf,[x,-2,x+1,-2,x-1,2,x-2,2]);
  }
  for(var s=-1;s<=1;s+=2){
    place(g,11,0,0,1);g.scale(1,s);g.rotate(.22*k);
    poly(g,ink,[-4,0,2,8,9,12,18,12,16,15,29,9,18,6,19,8,10,8,6,4,6,0]);
    poly(g,brass,[-2,0,3,7,9,11,20,11,19,13,26,9,20,7,21,9,10,9,5,5,5,0]);
    poly(g,gold,[-2,0,4,7,10,10,20,10,26,9,20,12,21,11,9,11,3,8]);
    poly(g,bone,[2,6,10,10,20,10,26,9,20,11,10,11]);
    if(big){
      poly(g,ink,[1,3,-10,9,-1,9,-7,15,3,11,8,14,12,10,7,9]);
      poly(g,violet,[1,5,-7,8,1,8,-4,13,3,10,8,13,10,10,7,10]);
      poly(g,lilac,[1,6,-5,8,3,8,-3,12,5,9]);
      poly(g,sun,[-6,14,3,10,8,13,9,11,7,11,3,9]);
    }
    g.restore();
  }
  poly(g,ink,[15,0,22,-3,28,-3,26,-6,44,0,26,6,28,3,22,3]);
  poly(g,gold,[16,0,22,-2,30,-2,28,-4,41,0,28,4,30,2,22,2]);
  poly(g,bone,[16,0,22,-2,30,-2,28,-4,41,0]);
  poly(g,brass,[27,0,39,0,30,2]);
  poly(g,ink,[6,0,14,-8,23,0,14,8]);poly(g,gold,[8,0,14,-6,21,0,14,6]);
  poly(g,big?plum:deep,[10,0,14,-4,19,0,14,4]);
  poly(g,light?white:big?lilac:surf,[11,0,14,-3,18,0,14,3]);
  if(light&&!small)glint(g,14,0,.8,gold);
}
// 살짝 휘어지는 물기둥과 그 꼭대기에서 먼저 떨어져 나간 포말은 박자가 다르다.
function spout(g,u,i,big,small){
  var top=sin(pi*u),h=(big?30:43)*top*(1+.13*sin(5*i)),r=top*(big?5:8);
  if(r<.1)return;
  var dx=(6+4*cos(i*2))*top,lip=2+3*top;
  function layer(col,k,c){
    var w=k*r;
    g.beginPath();g.moveTo(c-w,0);
    g.quadraticCurveTo(c-w*.86+dx*.23,-h*.79,dx-w*.52,-h);
    g.quadraticCurveTo(dx,-h-lip,dx+w*.58,-h);
    g.quadraticCurveTo(dx-w*.13,-h*.48,c+w,0);g.closePath();g.fillStyle=col;g.fill();
  }
  layer(big?plum:deep,1,0);layer(big?violet:blue,.8,-1);layer(surf,.5,-2);layer(white,.19,-3);
  oval(g,dx,-h,r*.68,lip*.65,ice);oval(g,dx-1,-h-1,r*.42,lip*.42,white);
  oval(g,0,0,1.5*r,2.7*top,teal);oval(g,1,0,1.21*r,1.55*top,white);
  if(!small)for(var m=-1;m<=1;m+=2){
    stroke(g,dx,-h+2,dx+m*9*top,-h+3*top,-m*10*top,4*top,surf,white);
    oval(g,dx+m*10*top,-h+top*(12*u-8),1.73*top,2.7*top,white);
  }
}
// 파도 머리가 앞으로 말릴 때 안쪽을 비워 뒤의 병사가 드러나게 한다.
// 바깥 거품과 안쪽 물살에는 같은 굴곡을 쓰고 높은 파도에서만 한 겹을 더 포갠다.
function breaker(g,big,t,q,small){
  var lip=sin(t*7)*2+q*5;
  function fill(col,sx,sy){
    g.save();g.scale(sx,sy);
    g.beginPath();g.moveTo(-45,0);
    g.bezierCurveTo(-23,-7,-24,-38,-3,-47);
    g.bezierCurveTo(16,-56,35,-43,29+q*3,-28+lip);
    g.quadraticCurveTo(27,-32+lip,22,-31+lip);
    g.quadraticCurveTo(23,-27+lip,20,-24+lip);
    g.bezierCurveTo(18,-40+lip,1,-34,6,-21);
    g.quadraticCurveTo(12,-7,35,0,43,1);
    g.quadraticCurveTo(-5,6,-45,0);g.fillStyle=col;g.fill();g.restore();
  }
  fill(ink,1.06,1.04);fill(white,1.01,1.01);fill(ice,.98,.97);
  fill(surf,.94,.91);fill(blue,.89,.84);fill(big?violet:navy,.87,.71);
  if(!small)fill(big?plum:deep,.78,.59);
  // 물결을 타는 포말은 마루를 넘으면 앞쪽으로 부서진다.
  if(!small)for(var i=0;i<9;i++){
    var a=(i/9+t*.34)%1,th=-2.88+2.87*a,x=9+21*cos(th),y=-28+20*sin(th)+lip*a;
    var k=sin(pi*a);
    oval(g,x,y-1,2.8+2*k,2.2+2*k,white);
    oval(g,x+3,y-7-3*k,1.3*k,2.2*k,ice);
  }
  stroke(g,-32,-4,5,-46,-18,4.5,teal,white);
  stroke(g,-22,-6,5,-39,-17,3.2,big?lilac:surf,white);
  stroke(g,2,-29,20,-5,13,6,big?lilac:blue,ice);
  if(!small){
    for(i=0;i<5;i++){
      var p=(t*.87+i*.2)%1;
      stroke(g,-24+4*i,-3,-3+i*3+10*p,-26+4*i-p*7,-13,2+2*sin(pi*p),big?violet:navy,big?lilac:surf);
    }
    for(i=0;i<6;i++){
      var u=(t*1.6+i*.22)%1,w=sin(pi*u);
      oval(g,24+u*17,-34+lip+33*u*u,1.5*w,2.5*w,white);
    }
  }
  for(i=0;i<7;i++)oval(g,-30+i*10,1+sin(9*t+i*3)*1.2,8,2.2,ice);
  stroke(g,-40,1,44,2,3,3,blue,white);
  if(!small){
    for(i=0;i<4;i++){
      var f=(i*.25+.86*t)%1,foam=4*f*(1-f);
      var fx=24+f*(12+i),fy=-36+lip*f-12*foam+28*f*f;
      stroke(g,17,-42,fx,fy,-7*foam,4.3*foam,ice,white);
      oval(g,fx,fy,2.1*foam,2.7*foam,white);
    }
  }
}
function wave(g,a,v,t,d,small){
  var still=v.calmN,n=a.taps.length;
  if(!a.big&&d<0)return;
  var last=a.taps[n-1],kick=last?1-ramp((v.gclk-last.at)/.26):0;
  var q=still?.38:ramp((d+.03)/.91),f=still?.42:a.big?.06+.079*n+.43*q:.23+.66*q;
  var grow=still?1:a.big?.41+.142*n+.08*kick:1.07*out((d+.045)/.24);
  var sink=still?0:ramp((d-.53)/.57),x=a.x+a.dx*f,y=a.y+a.dy*f+6;
  place(g,x,y,0,1);g.scale(a.s*grow,grow*(1-.86*sink));
  g.globalAlpha*=(1-sink)*(a.big&&d<0?.72:1);
  breaker(g,a.big,t,q,small);g.restore();
}
function current(g,a,t,d,still){
  var z=still?1:d<0?.54+.22*sin(t*8):1-ramp((d-.57)/.56);
  var len=Math.sqrt(a.dx*a.dx+a.dy*a.dy);if(!len||z<=0)return;
  place(g,a.x,a.y+5,Math.atan2(a.dy,a.dx),1);
  g.globalAlpha*=.79*z;
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    stroke(g,0,0,len,0,11+3*sin(t*7+s),9,a.big?violet:navy,blue);
    stroke(g,0,2,len,3,8+3*cos(t*5+s),5,surf,white);
    g.restore();
  }
  g.restore();
  if(d<0)return;
  var q=still?1:out((d+.01)/.16);
  for(var i=0;i<a.push.length;i++){
    var p=a.push[i];
    stroke(g,p.x,p.y,p.x+p.dx*q,p.y+p.dy*q,2,6*z,navy,white);
  }
}
X.kind('tideCurl',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var small=M.compact(v),still=v.calmN,t=still?.73:v.gclk-a.at,d=a.end?v.gclk-a.end.at:-1;
  if(d>1.17)return;
  current(g,a,t,d,still);
  wave(g,a,v,t,d,small);
  var b=a.taps[a.taps.length-1];if(!b||still)return;
  var age=v.gclk-b.at;
  for(var i=0;i<b.hits.length;i++){
    var z=b.hits[i],w=v.vu[z.id];
    if(!w||w.gone||w.u.veil||!v.onScreen(w.x,w.y))continue;
    var u=sat((age-.032*i)/(a.big?.34:a.end?.51:.76));
    if(u<=0||u>=1)continue;
    place(g,z.x,z.y+5,0,1);g.scale(a.s,a.end?.38:1);spout(g,u,i,a.big,small);g.restore();
  }
}});
// 축은 맨 처음 겨눈 칸이다. 기본 시전자가 그 뒤 움직여도 이미 세운 창과 물기둥은 따라가지 않는다.
function swing(g,a,v,t,d,small){
  if(d>.64)return;
  var n=a.taps.length,last=a.taps[n-1],age=last?v.gclk-last.at:0;
  var still=v.calmN,big=a.big,tap=still||!last?0:1-ramp(age/.25),wind=a.plan[a.plan.length-1];
  var pull=still?.4:ramp(t/wind),slam=still?0:a.end?1:ramp((t-wind+.24)/.25);
  var fold=still?0:ramp((d-.075)/.31),q=big?.22+.74*pull-.6*slam:.12+.82*pull-.51*slam;
  var aim=Math.atan2(a.dy,a.dx*a.s),angle=still?-.93:big?-1.63+.41*tap-.23*pull:-1.2+.87*tap-.55*pull;
  var dir=angle+(aim+.17-angle)*slam-.29*fold;
  var x=a.x+a.s*(small?6:9)+a.dx*.19*slam,y=a.y-10-5*pull+a.dy*.19*slam;
  place(g,x,y,0,1);g.scale(a.s,1);g.globalAlpha*=1-fold;
  if(!small&&slam>.02){
    place(g,0,0,dir,1);
    for(var j=0;j<3;j++){
      var r=44-j*4,span=slam*(1.96-.25*j);
      g.beginPath();g.arc(0,0,r,-span,0);
      for(var i=0;i<=12;i++){
        var turn=-span*i/12,inner=r-(12-4*j)*(1-i/12)*slam;
        g.lineTo(inner*cos(turn),inner*sin(turn));
      }
      g.closePath();
      g.fillStyle=j===0?(big?violet:blue):j===1?surf:white;g.fill();
    }
    g.restore();
  }
  place(g,0,0,dir,(big?1.15:1.04)*(1+.08*tap-.36*fold));
  fork(g,big,q,tap>.42,small);
  if(!small&&tap)glint(g,43,0,tap,ice);
  g.restore();g.restore();
}
X.kind('tideFork',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!M.visibleCaster(v,a))return;
  var small=M.compact(v),t=v.gclk-a.at,d=a.end?v.gclk-a.end.at:-1;
  swing(g,a,v,t,d,small);
  var b=a.taps[a.taps.length-1];if(!b||v.calmN)return;
  var u=sat((v.gclk-b.at)/(a.end?.52:.28));if(u>=1)return;
  var q=out(u),k=1-ramp((u-.1)/.75),dir=Math.atan2(a.dy,a.dx);
  for(var i=0;i<b.hits.length;i++){
    var z=b.hits[i],w=v.vu[z.id];if(!w||w.gone||w.u.veil||!v.onScreen(w.x,w.y))continue;
    place(g,z.x,z.y,dir,1);
    stroke(g,-8,5,8+5*q,-6,5,5.7*k,a.big?violet:blue,ice);
    glint(g,5*q,-5*q,k*(a.end?.78:.58),a.big?gold:surf);
    if(!small)for(var j=-1;j<=1;j+=2){
      var x=7+cos(i*5+j)*7,y=j*(9+3*sin(i*7));
      drop(g,x*q,y*q-14*u*(1-u),.4*sin(pi*u),1.35*j+3*u);
    }
    g.restore();
  }
}});
// 물결이 지나가도 실제로 닻이 걸린 곳만 뒤의 쇠줄이 따라간다.
M.solo.orm={floor:1,delay:.15,span:1.02,
  scene:function(g,p){
    var a=p.tide;if(!a||a.cut||a.end||!a.source||a.source.gone||a.source.u.dead||a.source.u.veil)return;
    var t=sat(p.h);
    for(var s=-1;s<=1;s+=2)
      stroke(g,a.x,a.y+2,a.x+a.dx*t,a.y+a.dy*t+6*s,s*(9+6*sin(t*8)),4,blue,ice);
  },
  draw:function(g,p,t,v){
    var a=p.tide;
    if(!a||!a.end||!M.visibleCaster(v,a)||M.compact(v)&&!D.direction.finishPreview(v))return;
    for(var i=0;i<a.slow.length;i++){
      var w=v.vu[a.slow[i]],link=w&&M.worn(v,w,'snare');
      if(!link||link.a!==a||!v.onScreen(w.x,w.y))continue;
      var u=sat(t*1.48-.09*i),k=ramp(u/.69),h=4*k*(1-k),x=w.x*16+8,y=w.y*16+11;
      if(u>=1)continue;
      if(k<1){
        var dx=a.s*(i%2?9:-9),px=x+dx*(1-k),py=y-28*(1-k)-9*h;
        stroke(g,x+dx,y-28,px,py,dx*h,3*h,plum,lilac);
        place(g,px,py,-dx*.14*(1-k),.45+.27*h);anchor(g);g.restore();
      }else{
        var q=sin(pi*(u-.69)/.31);
        stroke(g,x-11*q,y,x+11*q,y,6*q,5*q,violet,ice);
        glint(g,x,y,q*.65,gold);
      }
    }
  }
};
})(DS);
