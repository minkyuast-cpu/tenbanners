// 최무선. 불화살 세 발과 화포 배의 세 포구. 발사할 때만 낙하 시각을 미리 읽는다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,B=D.stellar.brush,place=P.place,poly=P.poly,oval=P.oval;
var stroke=P.stroke,ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#181329',iron='#404460',wood='#8e3521',red='#e83217',fire='#ff7623',gold='#ffca50';
var ivory='#fff5cb',aqua='#77fff3',blue='#137fa0',bronze='#c27637',lead=.55;
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
function schedule(s,delay){
  var T=s.tempo,plan=[];
  for(var i=0;i<s.beats.length;i++)for(var j=0;j<T.pieces[i];j++){
    var p=D.ultPart({tempo:T,bi:i,sub:j,at:s.beats});
    plan.push(delay+(p?p.at:s.beats[i]));
  }
  return plan;
}
function strike(c,last){
  var a=c.wheel;
  a.n++;a.fin=last;a.mark=c.V.gclk;a.hits=[];a.times.push(a.mark);
}
// 같은 박자에 실제로 한 번 더 맞은 적만 물보라를 두른다. 화상 면역이면 불씨가 남지 않는다.
function readBeat(c,events,i){
  var a=c.wheel,seen=Object.create(null),wet=false;
  while(++i<events.length){
    var e=events[i];
    if(e.t==='seqEnd'||e.t==='beat'||e.t==='ultPulse'||e.t==='skill'||e.t==='atk')break;
    if(e.t==='wiMore'&&e.id===c.u.id&&e.k==='vWater')wet=true;
    if(!c.ids||c.ids.indexOf(e.id)<0)continue;
    var h=seen[e.id],w=c.V.vu[e.id];
    if(!w||w.gone||w.u.veil)continue;
    if(e.t==='hit'&&e.by===c.u.id){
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
      c.readBeat=readBeat;
      var v=c.V,plan=schedule(c.S,c.e.fall||c.S.fall.delay),s=c.dx<0?-1:1;
      var l=v.cam?v.cam.x:0,top=v.cam?v.cam.y:0,w=v.W/v.k||176,h=v.H/v.k||104;
      var pad=big?31:23,x=Math.max(l+pad,Math.min(l+w-pad,c.ux*16+8-(big?32:39)*s));
      var y=Math.max(top+43,Math.min(top+h-14,c.uy*16+8));
      var a=c.wheel={big:big,s:s,x:c.cx,y:c.cy,dx:x-c.cx*16-8,dy:y-c.cy*16-8,
        at:v.gclk,mark:v.gclk,plan:plan,times:[],hits:[],n:0,fin:false,cancel:false};
      c.dim(.53).castPose(fire).sfx('charge').light(c.ux,c.uy,23,gold,.4,.34);
      c.fx('firewheel',{x:c.cx,y:c.cy,x1:c.ux,y1:c.uy,a:a,dur:plan[plan.length-1]+.72});
      plan.forEach(function(at,i){
        if(!big||i%3===0)c.at(at-lead,function(){if(!a.cancel)c.boom('fire');});
      });
    },
    pulse:function(c){strike(c,false);},beat:function(c,i,last){strike(c,last);},
    cancel:function(c){
      c.wheel.cancel=true;
      if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
    }
  });
});
function flare(g,x,y,r){
  place(g,x,y,0,r);
  poly(g,red,[0,0,-.55,-.74,.08,-.55,.39,-1.42,.61,-.38,.95,-.66,.61,0]);
  poly(g,gold,[-.13,0,.25,-.86,.48,0]);g.restore();
}
function tube(g,t,k,calm){
  oval(g,-3,10,19,3,ink);
  poly(g,ink,[-17,9,-6,-4,7,-4,14,9]);poly(g,wood,[-14,8,-6,-2,6,-2,12,8]);
  place(g,0,-3,calm?-.63:-.21-.42*out(t/.42),1);
  g.translate(-k*5,0);
  box(g,-14,-6,34,12,ink);box(g,-13,-5,32,10,iron);box(g,-12,-4,31,2,'#a9c7c7');
  for(var i=0;i<4;i++){
    var x=i*9-10;
    box(g,x-1,-7,5,14,ink);box(g,x,-6,3,12,bronze);box(g,x,-5,3,4,gold);
  }
  oval(g,21,0,2,6,ink);oval(g,21,0,1.3,4,fire);
  if(k){place(g,20,0,pi/2,k*11);flare(g,0,0,1);g.restore();}
  g.restore();
  for(i=0;i<2;i++){
    place(g,i?9:-8,i?7:5,-k*.5,i?.64:1);
    oval(g,0,0,8,8,ink);B.ring(g,0,0,6,2,bronze,1);
    for(var j=0;j<6;j++){g.rotate(pi/3);box(g,0,-.6,5,1.2,wood);}
    oval(g,0,0,2,2,gold);g.restore();
  }
}
// 부푼 돛의 가로 장대, 바람을 받는 뒤쪽 깃발과 세 포구.
function ship(g,t,k,port,small){
  var q=sin(t*7),i,x;
  stroke(g,-33,10,29,6,4+q,8,blue,aqua);
  place(g,-k*2,q*.86,-k*.045,1);
  box(g,-9,-37,3,34,ink);box(g,-8,-37,1,34,gold);
  poly(g,red,[-9,-36,-27,-39+q*3,-21,-34,-27,-30+q*2,-9,-31]);
  poly(g,gold,[-10,-35,-22,-36+q*2,-10,-33]);
  oval(g,-7.5,-37,2,2,gold);
  poly(g,ink,[-7,-34,9,-31,16,-21,15,-11,-7,-7]);
  poly(g,bronze,[-6,-33,9,-30,15,-21,14,-12,-6,-9]);
  poly(g,ivory,[-6,-33,6,-30,11,-21,11,-13,-6,-9]);
  for(i=0;i<3;i++)box(g,-6,i*5-27,17+i*2,.9,bronze);
  oval(g,2,-21,4,4,red);flare(g,1,-18,4);
  poly(g,ink,[-27,-11,-17,-7,17,-7,27,-15,24,1,16,9,-17,9,-25,3]);
  poly(g,wood,[-25,-9,-16,-5,18,-5,25,-12,22,0,15,7,-16,7,-23,1]);
  poly(g,red,[-25,-9,-16,-5,18,-5,25,-12,23,-5,18,-2,-17,-2,-24,-5]);
  box(g,-20,-5,40,1.6,gold);box(g,-18,5,34,1,bronze);
  for(i=0;i<3;i++){
    x=i*13-13;
    oval(g,x,0,4.7,4.7,ink);B.ring(g,x,0,3.4,1.3,bronze,1);
    oval(g,x,0,2,2,i===port?gold:iron);
    if(i===port&&k){place(g,x,0,.7,10*k);flare(g,0,0,1);g.restore();}
  }
  g.restore();
  if(!small)for(i=0;i<4;i++)stroke(g,i*12-26,8,i*12-13,6,-3+q,3,blue,ivory);
}
function flight(g,a,i,u,small){
  var port=i%3,b=a.big,z=port-1;
  var sx=a.dx+a.s*(b?-z*13:17),sy=a.dy-(b?0:15);
  var dx=(i===a.plan.length-1?0:z*13)-sx,dy=(b?5*(i%2):0)-sy,h=b?34+z*8:27;
  var x=sx+dx*u,y=sy+dy*u-4*h*u*(1-u);
  place(g,x,y,Math.atan2(dy-4*h*(1-2*u),dx),1);
  if(!small)stroke(g,-25,1,1,0,3,6,red,gold);
  poly(g,fire,[-19,-3,-11,0,-17,3,1,3,1,-3]);poly(g,ivory,[-13,0,0,-2,0,2]);
  if(b){
    oval(g,0,0,4.6,4.6,gold);oval(g,0,0,3.6,3.6,ink);
    oval(g,1,-1,1.6,1.3,fire);oval(g,1,-1,1,1,ivory);
  }else{
    box(g,-11,-1,13,2,ink);box(g,-11,-.7,13,.8,gold);
    poly(g,ink,[-2,-4,7,0,-2,4]);poly(g,ivory,[-1,-2.5,5,0,-1,2.5]);
  }
  g.restore();
}
X.kind('firewheel',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel)return;
  var t=v.gclk-a.at,d=v.gclk-a.mark,calm=v.calmN,small=calm||v.lite||v.lowFx||v.fxK<1;
  var k=0,port=-1,i,u;
  g.save();
  try{
    g.translate(x,y);
    for(i=0;i<a.plan.length;i++){
      var dt=t+lead-a.plan[i];if(dt<0)break;
      k=calm?0:1-ramp(dt/(a.big?.12:.24));port=2-i%3;
    }
    if(!a.fin||d<.27){
      place(g,a.dx,a.dy,0,1);g.scale(a.s,1);
      g.globalAlpha*=out(t/.28)*(a.fin?1-ramp(d/.27):1);
      if(a.big)ship(g,calm?0:t,k,port,small);
      else tube(g,t,k,calm);
      g.restore();
    }
    if(!calm)for(i=a.n;i<a.plan.length;i++){
      u=1-(a.plan[i]-t)/lead;
      if(u<=0)break;
      if(u<1)flight(g,a,i,u,small);
    }
    if(!a.hits.length)return;
    for(i=0;i<a.hits.length;i++){
      var h=a.hits[i],span=h.burn?.63:a.fin?.32:.21;
      if(d>=span)continue;
      place(g,h.x,h.y+6,0,1);
      g.globalAlpha*=1-ramp(d/span);
      oval(g,0,0,8,3,red);oval(g,0,0,6,2,gold);
      if(!small&&d<.18){
        var spark=out(d/.18);
        stroke(g,-3,0,-9-5*spark,-3-5*spark,-2,2.6*(1-spark),fire,ivory);
        stroke(g,3,0,10+4*spark,1-3*spark,-2,2.6*(1-spark),red,gold);
      }
      if(h.burn)flare(g,6,0,calm?5:9+sin(d*16)*2);
      if(a.wet&&h.more){
        stroke(g,-4,2,-11,-8,-7,5,blue,aqua);
        oval(g,-12,-9,1.6,2.2,aqua);
      }
      g.restore();
    }
    if(a.fin&&d<.45){
      u=calm?1:out(d/.33);
      place(g,0,4,0,1);g.scale(1,.75);g.globalAlpha*=1-ramp(d/.45);
      B.ring(g,0,0,8+25*u,3,red,1);B.ring(g,0,0,9+25*u,1,gold,1);
      g.restore();
    }
  }finally{g.restore();}
}});
// 마지막 포탄 뒤에 물결 위로 불씨 세 묶음이 퍼졌다 떨어진다.
M.solo.choemuseon={floor:1,delay:.08,span:.86,
  scene:function(g,p){if(!p.landed)B.spark(g,p.x-8,p.y+5,3+sin(p.t*8),gold,1);},
  draw:function(g,p,t){
    var u=out(t/.74),r=15+u*23;
    place(g,p.tx,p.ty+5,0,1);
    for(var i=0;i<9;i++){
      var h=i*2*pi/9,w=r+(i%3===1?6:0),x=cos(h)*w,y=sin(h)*w*.6+15*t*t-6;
      stroke(g,x*.45,y*.42,x,y,-9*cos(h),4*(1-t),i%3===1?blue:red,i%3===1?aqua:gold);
      B.spark(g,x,y,4*(1-t)+1,ivory,1);
    }
    g.restore();
  }
};
})(DS);
