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
// 돌둑 뒤의 수위가 올라간다. 마지막 눈금에 닿아도 판정이 오기 전에는 틈을 내지 않는다.
function dam(g,big,k,h,t,small){
  var w=big?56:48,y=-16-14*k+13*h,c=big?jade:blue,l=big?mint:sky,i,j;
  rect(g,-w,y,w*2,-y,sea);
  rect(g,-w,y,w*2,11,c);
  if(small)rect(g,-w,y-1,w*2,3,l);
  else for(i=-w;i<w;i+=4){
    var lip=y-1+1.3*sin(i*.2+t*7);
    rect(g,i,lip,4,y+3-lip,l);rect(g,i,lip,4,1,foam);
  }
  if(!small)for(i=-3;i<=3;i++)rect(g,i*13-5+3*sin(t*9+i),y+2+2*(i&1),9,1.4,foam);
  rect(g,-w,-16,2*w,18,ink);
  for(i=0;i<3;i++)for(j=-w;j<w;){
    var n=Math.min(w-j,j===-w&&i===1?8:16);
    rect(g,j+1,i*5-15,n-1,4.5,i===0?'#a46a44':'#694037');
    rect(g,j+1,i*5-15,n-1,1.3,i===0?'#ffd991':'#b88057');j+=n;
  }
  for(i=-1;i<=1;i+=2){
    var x=(w-4)*i;
    rect(g,x-4,-18,8,22,ink);rect(g,x-3,-17,6,20,wood);
    rect(g,x-2,-17,1.5,19,brass);rect(g,x-4,-16,8,3,gold);
    rect(g,x-4,-2,8,2,brass);
  }
  for(i=0;i<(big?2:1);i++){
    place(g,big?(i?25:-25):0,0,0,big?1:1.13);
    gate(g,big,k,h,t,small);g.restore();
  }
}
// 흰 이가 말려드는 마루와 그 아래 검푸른 그늘. 말려든 끝이 앞으로 쏟아지며 풀린다.
function crest(g,big,u,small){
  var c=big?jade:blue,l=big?mint:sky,z=12*u;
  g.beginPath();g.moveTo(-62,15);
  g.bezierCurveTo(-20,11,-31,-34,9,-34);g.bezierCurveTo(23,-34,32,-22,25,-10+z);
  g.bezierCurveTo(18,-23,6,-17,10,-7);g.quadraticCurveTo(15,6,46,12);
  g.quadraticCurveTo(0,27,-62,15);g.fillStyle=sea;g.fill();
  g.beginPath();g.moveTo(-58,15);g.bezierCurveTo(-20,9,-29,-31,8,-31);
  g.lineTo(22,-26);g.bezierCurveTo(-9,-26,-5,12,41,12);
  g.quadraticCurveTo(7,20,-22,13);g.fillStyle=c;g.fill();
  g.beginPath();g.moveTo(-53,15);g.bezierCurveTo(-16,5,-27,-24,4,-28);
  g.bezierCurveTo(-21,-14,-10,6,-53,15);g.moveTo(-31,14);
  g.quadraticCurveTo(-10,6,-6,-15);g.quadraticCurveTo(-4,8,22,13);
  g.quadraticCurveTo(-3,10,-9,2);g.quadraticCurveTo(-15,13,-31,14);g.fillStyle=l;g.fill();
  g.beginPath();g.moveTo(-23,-13);
  g.quadraticCurveTo(-19,-31,-9,-31);g.quadraticCurveTo(-3,-39,6,-35);
  g.quadraticCurveTo(15,-40,20,-32);g.quadraticCurveTo(35,-30,29,-16+z);
  g.quadraticCurveTo(31,-9+z,24,-6+z);g.quadraticCurveTo(24,-23,16,-20);
  g.quadraticCurveTo(17,-28,7,-24);g.quadraticCurveTo(7,-31,-5,-25);
  g.quadraticCurveTo(-12,-29,-23,-13);g.moveTo(-60,15);
  g.quadraticCurveTo(-20,18,5,12);g.quadraticCurveTo(7,7,14,11);
  g.quadraticCurveTo(20,3,26,9);g.quadraticCurveTo(31,4,37,11);g.lineTo(48,12);
  g.quadraticCurveTo(26,11,18,17);g.quadraticCurveTo(-8,23,-60,15);
  if(!small)for(var i=0;i<9;i++){
    var x=-5+i*5+u*13,y=-38-5*sin(i*8)-14*sin(u*pi)+u*u*(30+i);
    g.moveTo(x+2,y);g.arc(x,y,i%3?1.1:2,0,pi*2);
  }
  g.fillStyle=foam;g.fill();
}
// 양쪽 문에서 터진 물길이 가운데서 부딪쳐 하나의 큰 물마루가 된다.
function race(g,a,d,small,calm){
  var b=a.big,m=calm?1:out(d/.26),q=calm?.5:ramp((d-(b?.19:0))/.68),i,s;
  if(d<.43){
    g.save();g.globalAlpha*=1-ramp((d-.18)/.25);
    for(i=0;i<(b?2:1);i++){
      s=b?(i?1:-1):0;
      place(g,s*25,-23,0,1);g.scale(s||1,.1+m);
      g.beginPath();g.moveTo(-11,-1);g.lineTo(11,-1);
      g.quadraticCurveTo(8,25,b?0:25,45);
      g.lineTo(b?-52:-27,45);g.quadraticCurveTo(-10,17,-11,-1);
      g.fillStyle=b?jade:blue;g.fill();
      g.beginPath();g.moveTo(-11,-1);g.quadraticCurveTo(-11,20,b?-52:-27,45);
      g.quadraticCurveTo(-4,20,-7,-1);g.moveTo(10,-1);
      g.quadraticCurveTo(7,24,b?0:25,45);g.quadraticCurveTo(4,19,5,-1);
      g.fillStyle=foam;g.fill();g.restore();
      if(b&&d<.32&&!calm){
        place(g,s*(49-32*ramp(d/.3)),1,-s*.09,.9);
        g.globalAlpha*=1-ramp((d-.18)/.14);
        g.scale(-s,1.15*m);crest(g,true,m*.32,true);g.restore();
      }
    }
    g.restore();
  }
  var lift=calm?1:out((d-(b?.21:0))/.17);
  if(!lift)return;
  // 휩쓸린 쪽으로 비스듬히 뻗어도 마루는 위로 솟는다. 버티면 제자리에서 부서진다.
  var len=Math.hypot(a.flowX,a.flowY),r=len?((b?0:-14)*(1-lift)+4+q*45)/len:0;
  place(g,a.flowX*r,7+a.flowY*r,0,b?1.3:1.09);
  g.scale((a.flowX<0?-1:1)*(.58+.42*lift),lift*(1-.68*ramp((q-.43)/.57)));
  crest(g,b,q,small);g.restore();
  if(!small&&d<.68)for(i=0;i<4;i++){
    s=i%2?1:-1;
    place(g,s*(16+(i<2?39:22)*m),-11+(i<2?28:58)*d-23*sin(d*5),s*(.4+6*d+i),1);
    rect(g,-6,-2,12,4,wood);rect(g,-6,-2,12,1.5,brass);g.restore();
  }
}
// 끌어당길 때와 내보낼 때의 자취는 실제로 움직인 적에게만 남긴다.
function wakes(g,a,v,d,small,calm){
  var list=a.fin?a.push:a.pull;
  if(d>=.54||!list.length)return;
  var k=calm?1:out(d/.19),i,q;
  g.save();g.globalAlpha*=1-ramp((d-.16)/.38);g.beginPath();
  for(i=0;i<list.length;i++){
    q=list[i];
    var w=v.vu[q.id];if(!w||w.gone||w.u.veil)continue;
    var x=q.x*16+8,y=q.y*16+14,u=x+(q.tx-q.x)*16*k,z=y+(q.ty-q.y)*16*k;
    g.moveTo(x,y);g.quadraticCurveTo((x+u)/2,(y+z)/2+8,u,z);
    g.quadraticCurveTo((x+u)/2,(y+z)/2+2,x,y);
    g.moveTo(u-10,z-8*k);g.quadraticCurveTo(u,z+3,u+10,z-8*k);
    g.quadraticCurveTo(u,z+10,u-10,z-8*k);
    if(!small){g.moveTo(u+10,z-11*k);g.arc(u+9,z-11*k,1.4,0,2*pi);}
  }
  g.fillStyle=foam;g.fill();g.restore();
}
X.kind('sluice',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel||!a.n||v.sim&&v.sim.result)return;
  var calm=v.calmN,small=M.compactCast(v);
  var d=v.gclk-a.mark,t=v.gclk-a.at,k=calm?1:ramp(t/a.span),x=a.x*16+8,y=a.y*16+8;
  var h=a.fin?(calm?1:out(d/.12)):0,i;
  g.save();
  try{
    if(a.fin)g.globalAlpha*=1-ramp((d-.46)/.5);
    place(g,x,y,0,1);g.scale(a.s,1);
    var swell=a.fin?(calm?1:out(d/.29)):0;
    var r=(calm?28:26+16*k-20*ramp((t/a.span-.74)/.26))+swell*(a.big?48:39);
    g.save();g.globalAlpha*=1-.74*swell;
    g.save();g.globalAlpha*=.31+.31*k;
    oval(g,0,6,r,.6*r,a.big?jade:blue);g.restore();
    if(swell<.95)for(i=0;i<2;i++){
      var z=pi*i+(calm?0:t*4);
      stroke(g,-r*cos(z),6-r*sin(z)*.6,r*cos(z),6+r*sin(z)*.6,r*1.2,5,a.big?mint:sky,foam);
    }
    g.restore();
    if(!a.fin||d<.32){
      place(g,0,-23,0,calm?1:.72+.28*out(t*5));
      if(a.fin)g.globalAlpha*=1-ramp((d-.09)/.23);
      dam(g,a.big,k,h,calm?0:t,small);g.restore();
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
    if(M.beatBoundary(e.t))break;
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
  draw:function(g,p,t,v){
    if(v.sim.result)return;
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
