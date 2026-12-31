// 최무선. 불화살 세 발과 화포 배의 세 포구. 발사할 때만 낙하 시각을 미리 읽는다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,B=D.stellar.brush,place=P.place,poly=P.poly,oval=P.oval;
var stroke=P.stroke,ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#181329',iron='#404460',wood='#8e3521',red='#e83217',fire='#ff7623',gold='#ffca50';
var ivory='#fff5cb',aqua='#77fff3',blue='#137fa0',bronze='#c27637',lead=.55;
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
var stamp=P.stamps(true),shipScale=1.62;
function strike(c,last){
  var a=c.wheel;
  a.n++;a.fin=last;a.mark=c.V.gclk;a.hits=[];a.times.push(a.mark);
}
// 같은 박자에 실제로 한 번 더 맞은 적만 물보라를 두른다. 화상 면역이면 불씨가 남지 않는다.
function readBeat(c,events,i){
  var a=c.wheel,seen=Object.create(null),wet=false;
  while(++i<events.length){
    var e=events[i];
    if(M.beatBoundary(e.t))break;
    if(e.t==='wiMore'&&e.id===c.u.id&&e.k==='vWater')wet=true;
    if(!c.ids||c.ids.indexOf(e.id)<0)continue;
    var h=seen[e.id],w=c.V.vu[e.id];
    if(!w||w.gone||w.u.veil)continue;
    if(e.t==='hit'&&e.by===c.u.id&&(!e.series||e.series===c.qid)){
      if(h)h.more=true;
      else{
        h=seen[e.id]={id:e.id,x:(w.x-a.x)*16,y:(w.y-a.y)*16};
        a.hits.push(h);
      }
    }
    if(h&&e.t==='status'&&e.s==='burn')h.burn=true;
  }
  a.wet=wet;
  if(!a.hits.length)return;
  a.blows.push({i:a.n-1,at:a.mark,last:a.fin});
  if(a.fin){
    c.boom('boom').light(a.x,a.y,39,fire,.55,.31);
    if(!c.calm)c.shake(a.big?.35:.2).stop(.05);
  }else if(!a.big||a.n%3===0)c.sfx('boom');
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('choemuseon',big),{tier:big?5:4,guest:'choemuseon',own:1,
    motion:big?'화포 배가 세 발씩 세 차례 쏜다':'화통에서 불화살 세 발이 날아간다',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      var v=c.V,delay=c.e.fall||c.S.fall.delay,s=c.dx<0?-1:1;
      var plan=M.beatTimes(c.S).map(function(t){return t+delay;});
      var l=v.cam?v.cam.x:0,top=v.cam?v.cam.y:0,w=v.W/v.k||176,h=v.H/v.k||104;
      var pad=big?51:28,x=Math.max(l+pad,Math.min(l+w-pad,c.ux*16+8-(big?48:34)*s));
      var y=Math.max(top+(big?67:43),Math.min(top+h-(big?21:32),c.uy*16+8+(big?10:0)));
      c.dim(.64).castPose(fire).sfx('charge').light(c.ux,c.uy,23,gold,.4,.34);
      var a=M.bindCast(c,'wheel',readBeat,{big:big,s:s,x:c.cx,y:c.cy,dx:x-c.cx*16-8,dy:y-c.cy*16-8,
        sim:v.sim,mark:v.gclk,plan:plan,times:[],blows:[],hits:[],n:0,fin:false,cancel:false});
      c.fx('firewheel',{x:c.cx,y:c.cy,x1:c.ux,y1:c.uy,a:a,dur:plan[plan.length-1]+.72});
      c.fx('choemuseon_blast',{x:c.cx,y:c.cy,x1:c.ux,y1:c.uy,a:a,dur:plan[plan.length-1]+.62});
      plan.forEach(function(at,i){
        if(!big||i%3===0)c.at(at-lead,function(){if(!a.cancel&&!v.sim.result)c.boom('fire');});
      });
    },
    pulse:function(c){strike(c,false);},beat:function(c,i,last){strike(c,last);},
    cancel:function(c){
      c.wheel.cancel=true;M.cancelCast(c);
    }
  });
});
function flare(g,x,y,r){
  place(g,x,y,0,r);
  poly(g,red,[0,0,-.55,-.74,.08,-.55,.39,-1.42,.61,-.38,.95,-.66,.61,0]);
  poly(g,gold,[-.13,0,.25,-.86,.48,0]);g.restore();
}
function barrel(g){
  box(g,-14,-6,34,12,ink);box(g,-13,-5,32,10,iron);box(g,-12,-4,31,2,'#a9c7c7');
  for(var i=0;i<4;i++){
    var x=i*9-10;
    box(g,x-1,-7,5,14,ink);box(g,x,-6,3,12,bronze);box(g,x,-5,3,4,gold);
  }
  oval(g,21,0,2,6,ink);oval(g,21,0,1.3,4,fire);
}
// 한 수레의 세 화통이 차례로 들리고, 방금 불이 붙은 통만 뒤로 물러난다.
function tube(g,t,k,port,calm){
  oval(g,-2,28,24,4,ink);
  poly(g,ink,[-22,22,-9,-22,-3,-22,14,22]);poly(g,wood,[-19,20,-7,-18,10,20]);
  box(g,-5,-20,6,40,ink);box(g,-4,-20,2,40,bronze);
  for(var i=0;i<3;i++){
    var hit=port===i?k:0,z=i-1;
    place(g,z*4,z*18-5,calm?-.6:-.27-.33*out((t-i*.07)/.36),1.14);
    g.translate(-6*hit,0);
    stamp(g,'tube',-15,-8,39,16,barrel);
    if(hit){place(g,20,0,pi/2,hit*15);flare(g,0,0,1);g.restore();}
    g.restore();
  }
  box(g,-18,16,36,6,ink);box(g,-17,17,34,2,bronze);
  for(i=0;i<2;i++){
    place(g,i?12:-10,i?22:20,-k*.5,i?.95:1.28);
    oval(g,0,0,8,8,ink);B.ring(g,0,0,6,2,bronze,1);
    for(var j=0;j<6;j++){g.rotate(pi/3);box(g,0,-.6,5,1.2,wood);}
    oval(g,0,0,2,2,gold);g.restore();
  }
}
// 두 돛과 포판은 한 장에 보관한다. 깃발과 포구의 불, 물살은 따로 움직인다.
function hull(g){
  var i,x;
  box(g,8,-29,2,22,ink);
  poly(g,ink,[10,-29,19,-25,23,-18,23,-11,10,-7]);
  poly(g,ivory,[10,-28,18,-24,22,-18,22,-12,10,-8]);
  for(i=0;i<3;i++)box(g,10,i*4-23,10+i,.9,bronze);
  box(g,-9,-37,3,34,ink);box(g,-8,-37,1,34,gold);
  oval(g,-7.5,-37,2,2,gold);
  poly(g,ink,[-7,-34,6,-31,10,-21,10,-11,-7,-7]);
  poly(g,bronze,[-6,-33,6,-30,9,-21,9,-12,-6,-9]);
  poly(g,ivory,[-6,-33,4,-30,7,-21,7,-13,-6,-9]);
  for(i=0;i<3;i++)box(g,-6,i*5-27,13+i,.9,bronze);
  oval(g,2,-21,4,4,red);flare(g,1,-18,4);
  poly(g,ink,[-27,-11,-17,-7,17,-7,27,-15,24,1,16,9,-17,9,-25,3]);
  poly(g,wood,[-25,-9,-16,-5,18,-5,25,-12,22,0,15,7,-16,7,-23,1]);
  poly(g,red,[-25,-9,-16,-5,18,-5,25,-12,23,-5,18,-2,-17,-2,-24,-5]);
  box(g,-20,-5,40,1.6,gold);box(g,-18,5,34,1,bronze);
  for(i=0;i<3;i++){
    x=i*13-13;
    oval(g,x,0,4.7,4.7,ink);B.ring(g,x,0,3.4,1.3,bronze,1);
    oval(g,x,0,2,2,iron);
  }
}
function ship(g,t,k,port,small){
  var q=sin(t*7);
  stroke(g,-33,10,29,6,4+q,8,blue,aqua);
  place(g,-k*2,q*.86,-k*.045,1);
  stamp(g,'ship',-28,-40,56,50,hull);
  poly(g,red,[-9,-36,-27,-39+q*3,-21,-34,-27,-30+q*2,-9,-31]);
  poly(g,gold,[-10,-35,-22,-36+q*2,-10,-33]);
  if(port>=0){
    var x=(1-port)*13;
    oval(g,x,0,2,2,gold);
    if(k){place(g,x,0,.7,12*k);flare(g,0,0,1);g.restore();}
  }
  g.restore();
  if(!small)for(var i=0;i<4;i++)stroke(g,i*12-26,8,i*12-13,6,-3+q,3,blue,ivory);
}
// 폭발은 날아간 화살촉 또는 포탄이 떨어진 자리에서 시작한다. 각성은 세 발씩 좌우와 가운데에 모인다.
var aimX=[-14,14,0],aimY=[-6,3,0];
function landing(a,i){
  var j=a.big?Math.floor(i/3):i;
  return [aimX[j]*a.s,aimY[j]+(a.big&&i%3<2?(i%3?6:-6):0)];
}
function ammunition(g,b){
  poly(g,fire,[-19,-3,-11,0,-17,3,1,3,1,-3]);poly(g,ivory,[-13,0,0,-2,0,2]);
  if(b){
    oval(g,0,0,4.6,4.6,gold);oval(g,0,0,3.6,3.6,ink);
    oval(g,1,-1,1.6,1.3,fire);oval(g,1,-1,1,1,ivory);
  }else{
    box(g,-11,-1,13,2,ink);box(g,-11,-.7,13,.8,gold);
    poly(g,ink,[-2,-4,7,0,-2,4]);poly(g,ivory,[-1,-2.5,5,0,-1,2.5]);
  }
}
function flight(g,a,i,u,small){
  var z=i%3-1,b=a.big,end=landing(a,i);
  var sx=a.dx+a.s*(b?-z*13*shipScale:20+4*z),sy=a.dy+(b?0:18*z-19);
  var dx=end[0]-sx,dy=end[1]-sy,h=b?32+z*9:24+z*4;
  var x=sx+dx*u,y=sy+dy*u-4*h*u*(1-u);
  place(g,x,y,Math.atan2(dy-4*h*(1-2*u),dx),i===a.plan.length-1?1.38:1.08);
  if(!small)stroke(g,-25,1,1,0,3,6,red,gold);
  stamp(g,b?'ball':'arrow',-20,-6,29,12,ammunition,b);
  g.restore();
}
// 불꽃 갈래를 한 장에 그려 뒀다가 가운데 불덩이보다 늦게 벌린다.
function rays(g){
  for(var i=0;i<12;i++){
    g.rotate(pi/6);
    var r=33+i*7%13;
    stroke(g,8,0,r,-2,i%2?5:-4,i%2?8:5,fire,ivory);
    oval(g,r,-2,i%3?1.6:2.6,1.6,gold);
  }
}
function cloud(g){
  for(var j=0;j<4;j++){
    place(g,0,0,.23*j,1-j*.17);
    g.fillStyle=[red,fire,gold,ivory][j];
    g.beginPath();g.moveTo(18,0);
    for(var i=0;i<7;i++){
      var h=i*2*pi/7,r=i%2?25:33;
      g.quadraticCurveTo(r*cos(h+.36),r*sin(h+.36),18*cos(h+2*pi/7),18*sin(h+2*pi/7));
    }
    g.fill();g.restore();
  }
}
function blast(g,a,b,d,calm,small){
  var main=!a.big||b.i%3===2,span=b.last?.61:main?.39:.22;
  if(d>=span)return;
  var pos=landing(a,b.i),f=d/span,u=calm?1:out(f*2.1),sz=b.last?(a.big?1.42:1.2):main?1.04:.62;
  place(g,pos[0],pos[1]-6*u,0,sz);
  g.globalAlpha*=(calm?.6:main?.96:.7)*(1-ramp((f-.33)/.67));
  if(!small||main){
    place(g,0,calm?0:10*f*f,b.i*1.7,.43+.57*u);
    stamp(g,'rays',-50,-50,100,100,rays);
    g.restore();
  }
  // 가장 큰 세 번은 심지를 잠시 남긴 뒤 먼저 걷어 숫자 아래의 적을 다시 드러낸다.
  g.globalAlpha*=1-(main?ramp((f-.46)/.4):ramp((f-.25)/.53));
  place(g,0,0,b.i,.62+(main?.47:.38)*(calm?1:out(f*3.6)));
  stamp(g,'cloud',-26,-26,52,52,cloud);
  g.restore();g.restore();
}
// 포탄과 불꽃은 사람 앞에 잠깐만 지나가고 수레와 배, 그을음은 뒤에 남는다.
X.kind('choemuseon_blast',{L:1,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel||v.sim.result)return;
  var t=v.gclk-a.at,calm=v.calmN,small=M.compact(v),i;
  place(g,x,y,0,1);
  try{
    for(i=0;i<a.blows.length;i++)blast(g,a,a.blows[i],v.gclk-a.blows[i].at,calm,small);
    if(!calm)for(i=a.n;i<a.plan.length;i++){
      var u=1-(a.plan[i]-t)/lead;
      if(u<=0)break;
      if(u<1)flight(g,a,i,u,small);
    }
  }finally{g.restore();}
}});
function ember(g){
  oval(g,0,0,8,3,red);oval(g,0,0,6,2,gold);
}
X.kind('firewheel',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel||v.sim.result)return;
  var t=v.gclk-a.at,d=v.gclk-a.mark,calm=v.calmN,small=M.compact(v);
  var k=0,port=-1,i;
  g.save();
  try{
    g.translate(x,y);
    for(i=0;i<a.plan.length;i++){
      var dt=t+lead-a.plan[i];if(dt<0)break;
      k=calm?0:1-ramp(dt/(a.big?.12:.24));port=i%3;
    }
    if(!a.fin||d<.27){
      place(g,a.dx,a.dy,0,a.big?shipScale:1);g.scale(a.s,1);
      g.globalAlpha*=out(t/.28)*(a.fin?1-ramp(d/.27):1);
      if(a.big)ship(g,calm?0:t,k,port,small);
      else tube(g,t,k,port,calm);
      g.restore();
    }
    if(a.fin&&a.hits.length&&d<.7){
      g.save();g.globalAlpha*=.62*(1-ramp(d/.7));
      oval(g,0,3,33,22,ink);g.restore();
    }
    for(i=0;i<a.hits.length;i++){
      var h=a.hits[i],span=h.burn?.63:a.fin?.32:.21;
      if(d>=span)continue;
      place(g,h.x,h.y+6,0,1);
      g.globalAlpha*=1-ramp(d/span);
      stamp(g,'ember',-9,-4,18,8,ember);
      if(h.burn)flare(g,6,0,calm?5:9+sin(d*16)*2);
      if(a.wet&&h.more){
        stroke(g,-4,2,-11,-8,-7,5,blue,aqua);
        oval(g,-12,-9,1.6,2.2,aqua);
      }
      g.restore();
    }
  }finally{g.restore();}
}});
// 마지막 포탄 뒤에 물결 위로 불씨 세 묶음이 퍼졌다 떨어진다.
M.solo.choemuseon={floor:1,delay:.08,span:.86,
  scene:function(g,p){
    var a=p.wheel;if(!a||a.cancel||a.sim.result||p.landed)return;
    var u=ramp(p.t/(a.plan[0]-lead));
    if(u>=1)return;
    var x=p.x+(p.tx+a.dx-p.x)*u,y=p.y+(p.ty+a.dy-(a.big?0:23)-p.y)*u;
    B.spark(g,x,y-9*sin(pi*u),6,gold,1);
  },
  draw:function(g,p,t,v){
    if(v.sim.result||!p.wheel||p.wheel.cancel||!p.wheel.hits.length)return;
    var u=out(t/.74),r=19+u*31;
    place(g,p.tx,p.ty+5,0,1);
    for(var i=0;i<9;i++){
      var h=i*2*pi/9,w=r+(i%3===1?6:0),x=cos(h)*w,y=sin(h)*w*.6+15*t*t-6;
      stroke(g,x*.39,y*.32,x,y,-11*cos(h),9*(1-t),i%3===1?blue:red,i%3===1?aqua:gold);
      B.spark(g,x,y,4*(1-t)+1,ivory,1);
    }
    g.restore();
  }
};
})(DS);
