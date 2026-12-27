// 이순신. 학익진은 양 날개가 차례로 쏘고, 열두 척은 세 척씩 서로 다른 쪽에서 점사한다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#161b34',wine='#7a2336',red='#e43127',gold='#ffbf38',cream='#ffebb5',white='#f7ffff';
var deep='#073765',sea='#086fa5',surf='#0aaebf',foam='#a5fff5',jade='#287d75',steel='#6dc7af';
// 포가 날아가는 동안에만 다음 박자를 미리 본다. 실제 적중과 접는 돛은 전투 사건이 정한다.
function plan(s){
  var times=[],t=s.tempo;
  for(var i=0;i<s.beats.length;i++)for(var j=0;j<t.pieces[i];j++){
    var p=D.ultPart({tempo:t,bi:i,sub:j,at:s.beats});
    times.push(p?p.at:s.beats[i]);
  }
  return times;
}
function read(c,events,i){
  var a=c.fleet,e,w;
  if(!a.fin)return;
  while(++i<events.length){
    e=events[i];
    if(e.t==='seqEnd'||e.t==='skill'||e.t==='beat'||e.t==='ultPulse')break;
    if(e.t!=='buff'||e.s!=='atk'||!(e.p>0))continue;
    w=c.V.vu[e.id];
    if(w&&w.u.side===c.u.side&&!w.u.dead&&a.flags.indexOf(e.id)<0)a.flags.push(e.id);
  }
}
D.tideFleet={
  start:function(c,big){
    var z=c.e.from||[c.ux,c.uy],end=c.tiles[c.tiles.length-1]||z;
    // 이동해도 물길은 처음 겨눈 곳에 남는다. 지도 끝에서는 마지막 칸까지만 잇는다.
    var x=end[0]-z[0],y=end[1]-z[1],r=Math.hypot(x,y),v=c.V;
    var a=c.fleet={x:z[0],y:z[1],dx:r?x/r:c.dx,dy:r?y/r:c.dy,len:r*16,big:big,
      plan:plan(c.S),at:v.gclk,mark:v.gclk,n:0,fin:false,cancel:false,hits:[],flags:[]};
    if(big)c.readBeat=read;
    c.dim(big?.28:.36).castPose(foam).sfx('water');
    a.cast=c.v&&c.v.cast;
    var span=a.plan[a.plan.length-1]+1.02;
    c.fx('yisunsin_volley',{x:a.x,y:a.y,x1:end[0],y1:end[1],a:a,dur:span});
    c.fx('yisunsin_wave',{x:a.x,y:a.y,x1:end[0],y1:end[1],a:a,dur:span});
  },
  hit:function(c,last){
    var a=c.fleet;
    a.mark=c.V.gclk;a.n++;a.fin=last;a.hits.length=0;
    c.hits(function(x,y,i,u){
      if(!u.veil)a.hits.push({id:u.id,x:(x-a.x)*16,y:(y-a.y)*16});
    },12);
    if(!a.hits.length)return;
    if(!a.big||a.n%3===1)c.boom('boom');
    if(last){
      c.boom('water').shake(a.big?.26:.16).stop(a.big?.05:.03);
      if(!c.calm)c.light(c.cx,c.cy,34,foam,.48,.24);
    }
  },
  cancel:function(c){
    var a=c.fleet;a.cancel=true;
    if(c.v&&a.cast===c.v.cast)c.v.cast=null;
    if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
  }
};
function rect(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
// 판옥선의 대나무 살과 돛대, 거북선의 등판과 용머리. 수직 사격에서도 돛은 위로 세운다.
function ship(g,turtle,spent,small,wind){
  stroke(g,-22,5,16,5,3,6,sea,foam);
  if(turtle){
    poly(g,ink,[-15,-2,-10,-10,-1,-13,8,-11,14,-4,14,0]);
    poly(g,jade,[-13,-3,-9,-9,-1,-11,7,-10,13,-3]);
    for(var i=-2;i<=2;i++){
      var x=i*4,y=-11+Math.abs(i);
      poly(g,steel,[x-2,y+3,x,y+1,x+2,y+4,x,y+6]);
      if(!small)poly(g,cream,[x-1,y+1,x+.5,y-4,x+1,y+1]);
    }
    poly(g,ink,[9,-3,14,-13,23,-11,24,-6,17,-6,12,0]);
    poly(g,gold,[10,-3,15,-12,22,-10,23,-7,16,-8,12,-1]);
    poly(g,red,[16,-10,10,-14,14,-8]);rect(g,17,-10,2,2,ink);
  }else{
    rect(g,-3,-27,2.2,25,ink);
    poly(g,spent?sea:red,[-2,-27,-13,-27+wind,-10,-24,-14,-22,-2,-23]);
    var h=spent?12:21;
    poly(g,ink,[-11,-h,7,-h,11,-6,-11,-4,-8,-13]);
    poly(g,spent?steel:cream,[-9,-h+1,6,-h+1,9,-7,-9,-6,-6,-13]);
    poly(g,spent?jade:gold,[-9,-h+1,-4,-h+1,-5,-7,-9,-6,-6,-13]);
    if(!small)for(var j=0;j<(spent?1:3);j++)rect(g,-7,-h+3.2+j*4,15,1,spent?deep:wine);
  }
  poly(g,ink,[-17,-6,-11,-4,12,-4,18,-7,13,4,-12,4]);
  poly(g,wine,[-15,-3,15,-3,11,2,-11,2]);
  rect(g,-13,-4,27,1.5,gold);
  for(var m=-9;m<=9;m+=6)rect(g,m,-1.8,3,2.6,ink);
  stroke(g,-17,6,20,1,4,3,surf,white);
}
// 첫 여섯 척은 가까운 두 무리, 다음 여섯 척은 먼 두 무리. 두 쪽의 순서가 뒤바뀐다.
function fleet(g,a,t,d,calm,small){
  var big=a.big,open=calm?1:out(t/(big?.23:.34)),fold=a.fin?ramp(d/.58):0;
  if(fold===1)return;
  g.save();g.globalAlpha*=1-fold;
  var ships=big?a.plan.length:6;
  for(var i=0;i<ships;i++){
    var n=big?i:i<3?0:1,j=i%3+(big&&i>=6?3:0),side=(i<3||i>=9)?-1:1;
    var spent=n<a.n,lead=Math.min(a.plan[n],big?.175:.32),u=1-(a.plan[n]-t)/lead;
    var fire=!calm&&!spent&&u>0&&u<1,release=spent&&a.n===n+1&&!calm?1-ramp(d/.15):0;
    var kick=fire?sin(pi*u):0,wind=calm?0:sin(t*14+i*2.1);
    var ahead=big?-26+j*22:-28+j*(12+14*open);
    var spread=big?30+5*sin(pi*j/5):15+j*11*open;
    ahead+=open*8-8-(calm?0:fold*14);
    var off=side*(spread*(.72+.28*open)+kick*4+release*2);
    var x=a.dx*ahead-a.dy*off,y=a.dy*ahead+a.dx*off+wind*.9;
    var k=big?(j===5?.64:.54):(j===2?.89:.73),turtle=j===(big?5:2);
    var dir=a.dx<0?-1:a.dx>0?1:side*a.dy;
    place(g,x,y,wind*.044,k);g.scale(dir,1);
    ship(g,turtle,spent,small,wind*2);
    g.restore();
    if(!fire)continue;
    var target=a.len*(big?.14+.72*j/5:.23+.31*j);
    var dx=a.dx*target-x,dy=a.dy*target-y,arc=big?8:19;
    // 포구에서 수면까지의 포물선. 발사한 배만 뒤로 밀리고 연기가 걷힌다.
    var px=x+u*dx,py=y+u*dy-4*arc*u*(1-u);
    var m=Math.max(0,u-.34);
    stroke(g,x+m*dx,y+m*dy-4*arc*m*(1-m),px,py,-1,small?1.2:2.1,red,cream);
    oval(g,px,py,2.7,2.7,ink);oval(g,px-.6,py-.8,1.5,1.5,gold);
    if(!small&&u<.62){
      oval(g,x,y,6*(1-u),5*(1-u),red);oval(g,x,y,4*(1-u),4*(1-u),cream);
    }
  }
  g.restore();
}
function lane(g,a,t,d,small,calm){
  if(!a.len)return;
  place(g,0,5,Math.atan2(a.dy,a.dx),1);
  var l=a.len*(calm?1:out(t/.26)),h=calm?0:sin(t*14);
  g.globalAlpha*=a.fin?1-ramp((d-.1)/.54):.83;
  stroke(g,0,0,l,0,0,13,deep,sea);
  for(var s=-1;s<=1;s+=2){
    stroke(g,0,s*4,l,s*4,s*(6+h),4,surf,foam);
    if(!small)for(var i=0;i<4;i++){
      var x=l*((i*.25+(calm?0:t*.81))%1);
      stroke(g,x,s*5,Math.min(l,x+12),s*4,s*h,1.4,foam,white);
    }
  }
  g.restore();
}
function volley(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel)return;
  var t=v.gclk-a.at,d=v.gclk-a.mark,calm=v.calmN,small=calm||v.lite||v.lowFx||v.fxK<1;
  g.save();
  try{
    g.translate(x,y);
    lane(g,a,t,d,small,calm);
    fleet(g,a,t,d,calm,small);
  }finally{g.restore();}
}
// 포탄은 타격 직전에 사라지고 그 박자에 맞은 사람의 발치에서만 물이 솟는다.
function splash(g,k,seed,small,calm){
  var h=calm?7:5+12*sin(pi*k),r=calm?6:4+5*k;
  oval(g,0,0,r+2,3,sea);oval(g,0,0,r,1.8,foam);
  for(var s=-1;s<=1;s+=2){
    var m=h*((seed%2?1:-1)===s?.8:1);
    stroke(g,s*2,0,s*(r+1),-m,-s*6,5,surf,white);
    if(!small)oval(g,s*(r+3),-m-2,1.15,1.7,foam);
  }
}
function flags(g,a,v,d){
  var h=v.calmN?1:out(d/.32);
  for(var i=0;i<a.flags.length;i++){
    var w=v.vu[a.flags[i]];
    if(!w||w.gone||w.u.dead||w.u.veil||!v.onScreen(w.x,w.y))continue;
    place(g,(w.x-a.x)*16-8,(w.y-a.y)*16+6,0,h);
    rect(g,-1,-10,2,11,ink);
    poly(g,wine,[0,-11,-9,-12,-6,-8,-9,-5,0,-6]);
    poly(g,gold,[0,-11,-7,-11,-4,-9,-6,-7,0,-8]);g.restore();
  }
}
function wave(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel||!a.n)return;
  var d=v.gclk-a.mark,k=d/(a.fin?.43:a.big?.16:.31),calm=v.calmN,small=calm||v.lite||v.lowFx||v.fxK<1;
  g.save();
  try{
    g.translate(x,y);
    if(k<1){
      g.save();g.globalAlpha*=1-ramp((k-.41)/.59);
      for(var i=0;i<a.hits.length;i++){
        var w=a.hits[i];
        place(g,w.x,w.y+6,0,a.fin?1.07:.8);
        splash(g,k,i+a.n,small,calm);g.restore();
      }
      g.restore();
    }
    if(!a.fin)return;
    g.globalAlpha*=1-ramp((d-.36)/.5);
    if(!a.big){
      place(g,0,5,Math.atan2(a.dy,a.dx),1);
      for(var s=-1;s<=1;s+=2)
        stroke(g,0,s*27,a.len,0,s*(calm?13:22*(1-out(d/.45))),6,sea,foam);
      g.restore();
    }else flags(g,a,v,d);
  }finally{g.restore();}
}
D.skfx.kind('yisunsin_volley',{L:0,draw:volley});
D.skfx.kind('yisunsin_wave',{L:0,draw:wave});
M.solo.yisunsin={floor:1,delay:.04,span:.96,
  scene:function(g,p){
    if(p.landed)return;
    var x=p.from[0]*16+8,y=p.from[1]*16+12;
    var dx=p.tx-x,dy=p.ty+4-y,h=Math.hypot(dx,dy);
    if(!h)return;
    place(g,x,y,Math.atan2(dy,dx),1);
    for(var s=-1;s<=1;s+=2){
      var u=h*(p.h*(p.aw?4:2)%1);
      stroke(g,u,s*7,Math.min(h,u+19),s*10,3*s,3,sea,foam);
    }
    g.restore();
  },
  // 두 갈래 물살이 뱃길 끝에서 서로 마주 말리고 열두 개의 흰 포말로 풀린다.
  draw:function(g,p,t){
    var x=p.from[0]*16+8,y=p.from[1]*16+8,dx=p.tx-x,dy=p.ty-y,len=Math.hypot(dx,dy);
    if(!len)return;
    var u=out(t/.71),h=sin(pi*t),r=6+8*h;
    place(g,x,y+4,Math.atan2(dy,dx),1);
    for(var s=-1;s<=1;s+=2){
      g.save();g.scale(1,s);
      var b=6+(len-6)*u-Math.min(len*.3,25)*h;
      stroke(g,b*.2,5,b,10,19*h,14*h,deep,surf);
      stroke(g,b*.2,7,b,12,23*h,6*h,foam,white);
      g.translate(b,10);
      g.beginPath();g.moveTo(0,0);
      for(var i=1;i<=24;i++){
        var q=i/24,theta=q*pi*(1.4+.75*u),m=r*(1-.68*q);
        g.lineTo(m*sin(theta),r-m*cos(theta));
      }
      g.lineWidth=9*h;g.strokeStyle=deep;g.stroke();
      g.lineWidth=6*h;g.strokeStyle=surf;g.stroke();
      g.lineWidth=3*h;g.strokeStyle=foam;g.stroke();
      for(i=0;i<6;i++){
        var angle=(i+1)*.43+u*.96,bubble=r*(1.38-i*.087);
        oval(g,bubble*sin(angle),r-bubble*cos(angle),(3-i*.27)*h,2*h,white);
      }
      g.restore();
    }
    g.restore();
  }
};
})(DS);
