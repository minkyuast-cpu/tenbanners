// 장영실의 신기전. 화차의 여덟 구멍과 혼천의의 스무 눈금을 실제 전투 시계에 맞춘다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,X=D.skfx,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI,tau=2*pi;
var ink='#16152b',sea='#163265',jade='#19b3ad',ice='#a4fcf8',brass='#b6602c',gold='#ffcc58';
var ivory='#fffad7',red='#e53e19',wood='#763414',flame='#ff8524';
function rect(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
function star(g,x,y,w,c){
  place(g,x,y,0,w);poly(g,c,[0,-1,.25,-.24,.83,0,.25,.24,0,1,-.25,.24,-.83,0,-.25,-.24]);g.restore();
}
function hoop(g,x,y,w,h,r,c,b){
  g.beginPath();g.ellipse(x,y,w,h,r,0,tau);g.lineWidth=b;g.strokeStyle=c;g.stroke();
}
// 날아가는 시간만큼 앞당겨 쏜다. 네 차례의 낙하 안에 든 타격마다 시각이 다르다.
function schedule(s,delay){
  var list=[],i,j,p,T=s.tempo;
  for(i=0;i<s.beats.length;i++)for(j=0;j<T.pieces[i];j++){
    p=D.ultPart({tempo:T,bi:i,sub:j,at:s.beats});
    list.push(delay+(p?p.at:s.beats[i]));
  }
  return list;
}
function strike(c,last){
  var a=c.clock;
  a.n++;a.fin=last;a.mark=c.V.gclk;a.hits=[];
  c.hits(function(x,y,i,w){if(!w.veil)a.hits.push([(x-a.x)*16,(y-a.y)*16]);},13);
  a.times.push(a.mark);
  if(!last){
    if(a.n%(a.big?5:2)===1)c.boom('fire');
    return;
  }
  c.boom('boom').light(a.x,a.y,39,flame,.63,.35);
  if(!c.calm)c.shake(a.big?.32:.19).stop(.055);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('jangyeongsil',big),{tier:big?5:4,guest:'jangyeongsil',own:1,
    motion:big?'혼천의가 별 스무 개를 쏘아 올린다':'',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      var v=c.V,s=c.S,d=c.e.fall||s.fall.delay,plan=schedule(s,d),end=plan[plan.length-1];
      var a=c.clock={x:c.cx,y:c.cy,dx:(c.ux-c.cx)*16,dy:(c.uy-c.cy)*16,s:c.dx<0?-1:1,big:big,
        plan:plan,times:[],hits:[],at:v.gclk,mark:v.gclk,fin:false,n:0,cancel:false,
        low:c.uy*16+8-(v.cam?v.cam.y:0)<45};
      c.dim(.52).castPose(gold).sfx('charge').light(c.ux,c.uy,25,gold,.43,.38);
      c.fx('starclock',{x:a.x,y:a.y,x1:c.ux,y1:c.uy,dur:end+.68,a:a});
      c.at(plan[0]-.57,function(){if(!a.cancel)c.boom('fire');});
      c.at(plan[0]-.24,function(){if(!a.cancel)c.sfx('fallWhistle');});
    },
    pulse:function(c){strike(c,false);},
    beat:function(c,i,last){strike(c,last);},
    cancel:function(c){
      c.clock.cancel=true;
      if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
    }
  });
});
function cart(g,t,spent,calm){
  rect(g,-18,7,35,4,ink);rect(g,-17,7,33,2,brass);
  rect(g,-13,4,15,4,wood);
  place(g,0,0,calm?-.64:-.64*out(t/.36),1);
  rect(g,-15,-11,29,21,ink);rect(g,-14,-10,27,19,wood);
  rect(g,-14,-10,27,1.5,gold);rect(g,-14,7,27,1.4,brass);
  for(var i=0;i<8;i++){
    var x=4-i%4*5,y=i<4?-6:0;
    rect(g,x,y,4,5,ink);
    if(i>=spent){
      rect(g,x+.6,y+.7,2.8,3.6,flame);
      rect(g,x+1,y+1,2,2,ivory);
    }
  }
  rect(g,10,-10,2,18,brass);
  for(i=spent;i<8;i++)poly(g,i%2?gold:ivory,[12,i*2-9,18,i*2-8,12,i*2-6]);
  g.restore();
  place(g,-8,10,0,1);
  oval(g,0,0,7,7,ink);hoop(g,0,0,5,5,0,brass,2);
  for(i=0;i<6;i++){g.rotate(pi/3);rect(g,0,-.5,5,1,gold);}
  oval(g,0,0,2,2,ivory);g.restore();
}
function globe(g,t,spent,small,calm){
  var theta=calm?.57:.28+1.4*t,i;
  oval(g,0,0,20,20,ink);oval(g,0,0,18,18,sea);
  hoop(g,0,0,19,19,0,brass,2);hoop(g,0,0,20,20,0,gold,1);
  for(i=0;i<20;i++){
    var h=i*pi/10-pi/2;
    oval(g,16*cos(h),16*sin(h),1,1,i<spent?brass:ivory);
  }
  if(!small)hoop(g,0,0,14,4,-theta,ice,1);
  hoop(g,0,0,19,5,theta,gold,1.5);
  hoop(g,0,0,24,6,-.5,ink,3.2);
  hoop(g,0,0,24,6,-.5,jade,1.8);
  star(g,0,0,9,gold);star(g,0,0,6,ivory);
  star(g,19*cos(theta),19*sin(theta),4,ice);
}
// 화차는 부채꼴로 두 발씩. 혼천의에서는 다섯 별이 궤도를 떠나 정해진 칸으로 꺾여 내린다.
function bolt(g,a,i,u,sx,sy,small){
  var big=a.big,z=big?(i%5-2):(i%2?1:-1),h=big?24:33;
  var endX=big?z*12:z*16,endY=big?7*(i%3-1):5*(i%4-1);
  var dx=endX-sx,dy=endY-sy,bend=z*(big?10:5),arc=4*u*(1-u);
  var x=sx+dx*u+bend*arc,y=sy+dy*u-h*arc;
  var r=Math.atan2(dy-4*h*(1-2*u),dx+4*bend*(1-2*u));
  place(g,x,y,r,big?.87:1);
  if(!small){
    poly(g,big?jade:red,[-6,-2,-26,0,-6,2]);
    poly(g,big?ice:gold,[-5,-1.2,-19,0,-5,1.2]);
  }
  poly(g,ink,[-10,-1.6,0,-1.6,0,-3,5,0,0,3,0,1.6,-10,1.6]);
  rect(g,-9,-.9,10,1.8,big?ice:gold);
  poly(g,ivory,[-1,-2,4,0,-1,2]);rect(g,-8,-1.3,2,2.6,big?jade:red);
  g.restore();
}
X.kind('starclock',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel)return;
  var t=v.gclk-a.at,d=v.gclk-a.mark,calm=v.calmN,small=v.lowFx||v.lite||v.fxK<1||calm;
  var sx=a.dx-16*a.s,sy=a.dy+(a.low?21:a.big?-23:0),i,u,spent=0;
  g.save();
  try{
    g.translate(x,y);
    for(i=0;i<a.plan.length;i++){
      u=1-(a.plan[i]-t)/.57;
      if(u<=0)break;
      spent=i+1;
      if(!calm&&i>=a.n&&u<1)bolt(g,a,i,u,sx,sy,small);
    }
    if(!a.fin||d<.27){
      g.save();g.translate(sx,sy);g.scale(a.s,1);
      g.globalAlpha*=out(t/.31)*(a.fin?1-ramp(d/.27):1);
      if(a.big)globe(g,t,spent,small,calm);
      else cart(g,t,spent,calm);
      g.restore();
    }
    if(!a.n)return;
    if(d<.22){
      for(i=0;i<a.hits.length;i++){
        var hit=a.hits[i];
        place(g,hit[0]+4,hit[1]+5,0,calm?.72:1);
        g.globalAlpha*=1-ramp(d/.22);
        oval(g,0,0,6,2.6,red);
        star(g,0,-2,a.fin?12:6,flame);star(g,0,-2,a.fin?7:4,ivory);
        g.restore();
      }
    }
    if(!a.fin||!a.hits.length)return;
    g.globalAlpha*=1-ramp((d-.19)/.39);
    var r=calm?28:12+out(d/.32)*22;
    hoop(g,0,3,r,r*.67,0,red,3);
    hoop(g,0,3,r-1,r*.67-1,0,gold,1);
    if(!small)for(i=0;i<8;i++){
      var h=i*pi/4;
      place(g,cos(h)*r,3+sin(h)*r*.67,h,1);
      stroke(g,0,0,12,0,4,4,red,ivory);g.restore();
    }
  }finally{g.restore();}
}});
M.solo.jangyeongsil={floor:0,delay:.02,span:.94,
  scene:function(g,p){
    if(p.landed)return;
    var s=p.tx<p.x?-1:1;
    stroke(g,p.x,p.y+5,p.x-13*s,p.y+7,-3,2,brass,gold);
  },
  draw:function(g,p,t){
    var x=p.tx,y=p.ty,u=out(t/.54),i;
    // 4개의 불씨가 다섯 갈래로 갈라져 시계 둘레에 스무 개의 눈금을 남긴다.
    place(g,x,y+4,-.35*(1-u),1);
    g.scale(1,.71);
    hoop(g,0,0,27+9*u,27+9*u,0,jade,1);
    for(i=0;i<20;i++){
      var h=(i%4)*pi/2+(Math.floor(i/4)-2)*pi/10*u;
      var r=23+u*13+sin(2*pi*t+i*.4)*2;
      star(g,r*cos(h),r*sin(h),i<4?6:3,i<4?ivory:gold);
    }
    g.restore();
  }
};
})(DS);
