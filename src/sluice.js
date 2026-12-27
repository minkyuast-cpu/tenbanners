// 살수. 끌어당길 때는 물을 가두고 실제 마지막 박자가 왔을 때만 문을 걷어 올린다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#13213c',wood='#843c1c',red='#e04126',brass='#cb7730',gold='#ffd560',paper='#fff1c4';
var sea='#154482',blue='#207de5',sky='#69ceff',jade='#039ca7',mint='#71f8da',foam='#f6fffb';
function rect(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
function wheel(g,h){
  place(g,0,-19,h,1);
  oval(g,0,0,6,6,ink);oval(g,0,0,5,5,brass);oval(g,0,0,4,4,ink);
  for(var i=0;i<6;i++){g.rotate(pi/3);rect(g,0,-.7,4.5,1.4,gold);}
  oval(g,0,0,2,2,red);g.restore();
}
// 물 눈금이 다 차도 판자는 잠긴 채다. 양쪽 기둥의 홈을 따라 올라가 틈으로 물을 푼다.
function gate(g,big,k,h,time,small){
  var i,s;
  rect(g,-17,-20,34,22,ink);
  rect(g,-12,-17,24,17,sea);
  rect(g,-12,-14*k,24,14*k,big?jade:blue);
  rect(g,-12,-14*k,24,1.6,big?mint:sky);
  for(i=0;i<5;i++){
    var x=-12+i*5;
    rect(g,x,-17,4,17*(1-h),wood);
    rect(g,x,-17,1,17*(1-h),brass);
  }
  for(s=-1;s<=1;s+=2){
    x=14*s;
    rect(g,x-2,-20,4,21,big?red:brass);
    rect(g,x-3,-20,6,3,gold);
    for(i=1;i<=3;i++)rect(g,x-2,-i*5,4,1.7,k*3>=i-.2?foam:wood);
    rect(g,x-4,0,8,4,ink);rect(g,x-3,.5,6,1.4,sky);
  }
  rect(g,-13,-3-14*h,26,3,ink);rect(g,-12,-2.5-14*h,24,1,gold);
  if(big){
    poly(g,ink,[-22,-24,-13,-23,-8,-28,8,-28,13,-23,22,-24,15,-18,-15,-18]);
    poly(g,jade,[-19,-23,-12,-22,-8,-27,8,-27,12,-22,19,-23,13,-20,-13,-20]);
    stroke(g,-22,-24,22,-24,7,3,red,gold);
    if(!small){
      rect(g,9,-38,1.6,13,wood);
      var b=sin(time*11)*2;
      poly(g,red,[10,-38,17,-37+b,24,-39,21,-35,25,-32,17,-31+b,10,-32]);
      stroke(g,10,-37,23,-38,b+2,1.7,gold,paper);
    }
  }else{
    rect(g,-21,-24,42,5,ink);rect(g,-20,-23,40,3,brass);rect(g,-19,-23,38,1,gold);
  }
  wheel(g,k*2+h*3);
}
// 굽이치는 물의 안쪽이 먼저 말리고 흰 거품은 마루를 넘어 떨어진다.
function crest(g,big,q,small){
  var c=big?jade:blue,l=big?mint:sky;
  g.beginPath();g.moveTo(-34,7);
  g.bezierCurveTo(-14,3,-19,-20,4,-19);g.bezierCurveTo(15,-19,19,-10,14,-4);
  g.bezierCurveTo(12,-10,3,-11,3,-4);g.quadraticCurveTo(4,5,26,7);
  g.closePath();g.fillStyle=sea;g.fill();
  g.beginPath();g.moveTo(-29,6);
  g.bezierCurveTo(-10,-1,-14,-18,4,-17);g.lineTo(13,-12);
  g.bezierCurveTo(-4,-16,-3,5,14,6);g.fillStyle=c;g.fill();
  stroke(g,-23,5,6,-15,-9,7,l,foam);
  stroke(g,-14,6,5,-13,-8,3,c,l);
  g.beginPath();g.moveTo(-8,-15);g.bezierCurveTo(-4,-23,17,-23,15,-6);
  g.quadraticCurveTo(10,-17,5,-13);g.quadraticCurveTo(0,-18,-8,-15);
  g.fillStyle=foam;g.fill();
  stroke(g,-34,6,28,7,4,4,l,foam);
  if(!small)for(var i=0;i<7;i++){
    var x=-2+i*3+q*8,y=-18-((i*7)%5)*sin(q*pi)+q*q*17;
    oval(g,x,y,i%2?1:1.6,1.4,i%2?l:foam);
  }
}
// 열리자마자 가운데로 모이고, 부딪친 물마루가 적이 실제로 밀린 쪽으로 넘어간다.
function race(g,a,d,small,calm){
  var k=calm?1:out(d/.48),u=calm?.5:ramp(d/.75),i,h;
  if(d<.42){
    g.save();g.globalAlpha*=1-ramp((d-.13)/.29);
    for(i=0;i<(a.big?2:1);i++){
      h=a.big?(i?1:-1):0;
      stroke(g,43,8+h*18,0,5,h*16,18,sea,a.big?jade:blue);
      stroke(g,43,9+h*18,0,6,h*17,8,a.big?mint:sky,foam);
    }
    g.restore();
  }
  place(g,0,6,0,1);g.scale(a.flowX<0?-1:1,1);
  g.rotate(Math.atan2(a.flowY,Math.abs(a.flowX)));
  for(i=0;i<(a.big?2:1);i++){
    h=a.big?(i?1:-1):0;
    place(g,38*k,h*(15-5*k),-h*.28,.7+.44*k);
    crest(g,a.big,u,small);g.restore();
  }
  g.restore();
}
//  시작할 때의 대상과 1초 뒤 대상은 다를 수 있다. 발에 남긴 거품은 실제로 맞은 사람을 따라간다.
function wakes(g,a,v,d,small,calm){
  var list=a.fin?a.push:a.pull,i,q,w;
  if(d<.5){
    g.save();g.globalAlpha*=1-ramp((d-.16)/.34);
    for(i=0;i<list.length;i++){
      q=list[i];
      var x=q.x*16+8,y=q.y*16+14,x1=q.tx*16+8,y1=q.ty*16+14;
      stroke(g,x,y,x1,y1,6,7,a.big?jade:blue,foam);
      if(!small)stroke(g,x,y,x1,y1,-3,4,sky,foam);
      var k=calm?1:out(d/.19);
      oval(g,x+(x1-x)*k,y+(y1-y)*k,3,1.5,foam);
    }
    g.restore();
  }
  if(!a.fin||d>=.46)return;
  for(i=0;i<a.hits.length;i++){
    w=v.vu[a.hits[i]];if(!w||w.gone||w.u.veil)continue;
    q=calm?.65:out(d/.24);
    place(g,w.x*16+8,w.y*16+14,0,1);
    g.globalAlpha*=1-ramp((d-.14)/.32);
    for(var s=-1;s<=1;s+=2){
      stroke(g,0,1,s*(6+5*q),-4-9*q,s*6,6,a.big?mint:sky,foam);
      if(!small)oval(g,s*(5+4*q),-8-5*q,1.4,1.8,foam);
    }
    g.restore();
  }
}
X.kind('sluice',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel||!a.n)return;
  var calm=v.calmN,small=calm||v.lite||v.lowFx||v.fxK<1;
  var d=v.gclk-a.mark,t=v.gclk-a.at,k=calm?1:ramp(t/a.span),x=a.x*16+8,y=a.y*16+8;
  var h=a.fin?(calm?1:out(d/.19)):0,i;
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-.34)/.57);
    place(g,x,y,0,1);g.scale(a.s,1);
    g.save();g.globalAlpha*=.23+.29*k;
    oval(g,0,6,17+19*k,10+14*k,a.big?jade:blue);g.restore();
    for(i=0;i<(small?2:5);i++){
      var r=4+i*4+8*k,z=2*pi*i/5+(calm?0:t*3);
      stroke(g,-r*cos(z),6-r*sin(z)*.67,r*cos(z),6+r*sin(z)*.67,r*1.4,2.4,a.big?mint:sky,foam);
    }
    if(!a.fin||d<.53){
      g.save();if(a.fin)g.globalAlpha*=1-ramp((d-.19)/.34);
      for(i=0;i<(a.big?2:1);i++){
        place(g,43,a.big?(i?29:-7):15,0,(a.big?.8:1)*(calm?1:.8+.2*out(t*6)));
        gate(g,a.big,k,h,calm?0:t,small);g.restore();
      }
      g.restore();
    }
    if(a.fin)race(g,a,d,small,calm);
    g.restore();
    wakes(g,a,v,d,small,calm);
  }finally{g.restore();}
}});
// 물길이 열린 칸은 이동한 시전자나 지도 가장자리에서 잘린 범위의 평균으로 구할 수 없다.
function readBeat(c,events,i){
  var a=c.sluice;
  while(++i<events.length){
    var e=events[i];
    if(e.t==='seqEnd'||e.t==='beat'||e.t==='ultPulse'||e.t==='skill'||e.t==='atk')break;
    if(e.t==='wiPull'&&e.id===c.u.id){
      a.x=e.x;a.y=e.y;
      var v=c.V,left=a.x*16+8-v.cam.x,right=v.W/v.k-left;
      if(right<63&&left>right)a.s=-1;
      else if(left<63&&right>left)a.s=1;
    }
    if(e.t==='hit'&&e.by===c.u.id&&a.fin&&a.hits.indexOf(e.id)<0)a.hits.push(e.id);
    if(e.t!=='knock'||!!e.pull===a.fin)continue;
    var w=c.V.vu[e.id];if(!w||w.u.veil||w.u.side===c.u.side)continue;
    if(e.x===w.tx&&e.y===w.ty)continue;
    if(a.fin){a.flowX+=(e.x-w.tx)*a.s;a.flowY+=e.y-w.ty;}
    (a.fin?a.push:a.pull).push({id:e.id,x:w.tx,y:w.ty,tx:e.x,ty:e.y});
  }
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('euljimundeok',big),{tier:big?5:4,guest:'euljimundeok',own:1,
    motion:big?'두 수문이 열리고 물살이 맞부딪친다':'둑에 물을 모았다가 수문 열기',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      c.readBeat=readBeat;
      var b=c.S.beats,span=b[b.length-1]-b[0];
      var a=c.sluice={at:c.V.gclk,mark:c.V.gclk,span:span,big:big,x:c.cx,y:c.cy,s:c.dx<0?-1:1,
        cancel:false,fin:false,n:0,flowX:0,flowY:0,pull:[],hits:[],push:[]};
      c.dim(.62).castPose(mint).sfx('water');
      c.fx('sluice',{a:a,x:c.cx,y:c.cy,x1:c.ux,y1:c.uy,dur:b[b.length-1]+1.05});
    },
    beat:function(c,i,last){
      var a=c.sluice;a.n++;a.mark=c.V.gclk;a.fin=last;
      if(!last)return;
      c.boom('boom').light(a.x,a.y,38,a.big?mint:sky,.55,.38);
      if(!c.calm&&c.ids&&c.ids.length)c.shake(a.big?.28:.18).stop(.045);
    },
    cancel:function(c){
      c.sluice.cancel=true;
      if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
    }
  });
});
// 편지를 실은 두 물줄기가 하나로 감겨 돌아 나간다. 도감의 두 칸에도 들어가도록 바닥에 그린다.
function letter(g){
  poly(g,ink,[-8,-4,8,-4,8,5,-8,5]);rect(g,-7,-3,14,7,paper);
  poly(g,wood,[-7,-3,0,2,7,-3,0,.4]);oval(g,0,1,1.6,1.6,red);
}
M.solo.euljimundeok={floor:1,delay:.32,span:.88,
  scene:function(g,p){
    if(p.landed)return;
    place(g,p.tx-3,p.ty+26,.2*sin(p.t*8),.83);letter(g);g.restore();
  },
  draw:function(g,p,t){
    var u=ramp(t),r=37-24*u;
    place(g,p.tx,p.ty+6,0,1);g.scale(1,.73);
    for(var s=-1;s<=1;s+=2){
      place(g,0,0,t*4+s*pi*.5,1);
      stroke(g,-r,0,r,0,-r*1.88,10*(1-u),jade,mint);
      stroke(g,-r,0,r,0,-r*2,3*(1-u),sky,foam);
      g.restore();
    }
    g.restore();
    place(g,p.tx+sin(4*t)*r,p.ty+28+6*sin(t*6),-.3+t,.8+.23*sin(t*pi));
    letter(g);g.restore();
  }
};
})(DS);
