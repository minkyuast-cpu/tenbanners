// 셔우드의 활과 여우 구슬. 시전마다 마지막으로 실제 맞은 사람과 시각을 따로 기억한다.
// 점수, 표적, 다음 박자는 모두 전투가 정한다. 도감, 계승 기술과 전당도 같은 붓을 쓴다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,S=D.solstice={},pi=Math.PI,sin=Math.sin,cos=Math.cos;
var poly=P.poly,oval=P.oval,stroke=P.stroke,place=P.place,out=P.out,ramp=P.ramp,sat=D.stellar.brush.sat;
var ink='#13172c',cream='#fffce0',gold='#ffd266',fern='#105744',leaf='#82f3a2',ice='#68faff',plum='#5e2358',rose='#f04465';
function paint(k,L,draw){
  X.kind(k,{L:L,draw:function(g,p,f,time,V,x,y){
    if(p.a&&p.a.cancel)return;
    g.save();
    try{draw(g,p,f,V,x,y);}finally{g.restore();}
  }});
}
function simple(V){return V.lite||V.calmN||V.lowFx||V.fxK<1;}
function halo(g,x,y,r,c){
  var d=g.createRadialGradient(x,y,0,x,y,r);
  d.addColorStop(0,c);d.addColorStop(1,c.slice(0,7)+'00');
  g.fillStyle=d;g.fillRect(x-r,y-r,r*2,r*2);
}
function star(g,x,y,r,c){
  poly(g,c,[x-r,y,x-r*.19,y-r*.18,x,y-r*1.38,x+r*.16,y-r*.2,x+r,y,x+r*.17,y+r*.12,x,y+r*1.23,x-r*.15,y+r*.15]);
}
function start(c,big){
  var beats=c.S.beats;
  return c.story={big:big,beats:beats,end:beats[beats.length-1],n:0,at:c.V.gclk,x:c.cx,y:c.cy};
}
S.cancel=function(c){if(c.story)c.story.cancel=true;};
function scene(c){
  var a=c.V.scenes||[];
  for(var i=a.length-1;i>=0;i--)
    if(a[i].qid===c.qid&&a[i].caster===c.u.id&&a[i].sk===c.e.sk)return a[i];
}
// 자동 절약으로 시전 장면이 빠진 경우에도 작게 남길 끝동작. 수동 간소화에는 붙이지 않는다.
function seal(c,x,y,angle){
  var p=scene(c),a=c.story;
  if(!a.big)return;
  if(p){p.landing=[x*16+8,y*16+6];p.axis=angle;p.chase=a.chase;}
  if(!c.calm&&!(c.V.fxK<1)){
    var m=M.solo[c.S.wi];
    c.fx('solEcho',{x:x,y:y,a:a,sid:c.S.wi,axis:angle,qid:c.qid,dur:m.span});
  }
}
paint('solEcho',1,function(g,p,f,V,x,y){
  if(!V.lowFx||V.fxK<1||V.calmN||(V.scenes||[]).some(function(s){return s.qid===p.qid&&s.landed;}))return;
  g.globalAlpha*=P.fade(f,.11,.65);
  M.solo[p.sid].draw(g,{landing:[x,y-2],axis:p.axis,chase:p.a.chase},f,V);
});
// 떡갈잎과 금테가 달린 활. 첫 화살 뒤의 홈을 그대로 노려 쏜다.
function oak(g,x,y,r,k){
  place(g,x,y,r,k);
  poly(g,fern,[0,0,-4,-4,0,-5,-1,-11,3,-9,5,-16,7,-9,10,-9,7,-4,10,-3]);
  poly(g,leaf,[0,0,-2,-3,2,-4,1,-9,3,-7,5,-13,5,-5]);g.restore();
}
function bow(g,x,y,r,pull,big){
  place(g,x,y,r,big?1:.8);
  for(var j=-1;j<2;j+=2){
    g.save();g.scale(1,j);
    var dx=-3-pull*4;
    stroke(g,dx,23,-pull*17,0,0,1,cream,gold);
    stroke(g,0,0,dx,23,-13,5,ink,ink);
    stroke(g,0,0,dx,23,-13,3.4,fern,gold);
    stroke(g,2,3,dx+3,22,-14,1,leaf,cream);
    poly(g,gold,[2,6,7,8,5,13,3,10]);oak(g,3,13,2.56,.67);
    g.restore();
  }
  star(g,1,0,3,gold);g.restore();
}
function arrow(g,x,y,r,k,second){
  place(g,x,y,r,k);
  poly(g,ink,[2,0,-9,-4,-8,-1.5,-26,-1.5,-31,-5,-37,-5,-34,0,-37,5,-31,5,-26,1.5,-8,1.5,-9,4]);
  poly(g,second?gold:leaf,[-24,0,-31,-4,-35,-4,-33,0,-35,4,-31,4]);
  poly(g,gold,[0,0,-9,3,-6,.9,-34,.6,-34,-.6,-6,-.9,-9,-3]);
  poly(g,cream,[0,0,-9,-3,-6,0,-32,0,-8,1]);g.restore();
}
paint('oakDraw',1,function(g,p,f,V,x,y){
  var a=p.a,i=a.n,small=simple(V),w=V.vu[a.id];
  if(i>=a.beats.length)return;
  var dx=(w?w.x:a.x)*16+8-x,dy=(w?w.y:a.y)*16+8-y;
  var r=Math.atan2(dy,dx),len=Math.sqrt(dx*dx+dy*dy),t=V.gclk-a.at;
  var q=sat(t/(a.beats[i]-(a.beats[i-1]||0))),pull=V.calmN?.65:out(q*2)*(1-ramp((q-.45)*5));
  var flight=V.calmN?0:ramp((q-.47)*1.89);
  g.translate(x,y-2);
  if(!small)bow(g,cos(r)*9,sin(r)*9,r,pull,a.big);
  if(i&&w&&w.u.dead)return;
  g.rotate(r);
  var d=18-9*pull+(len-18)*flight;
  if(i)arrow(g,len,0,0,.76,false);
  if(!small){
    for(var j=-1;j<=1;j+=2){
      g.save();g.scale(1,j);
      stroke(g,0,4,d,0,6+j*3,2.2,fern,leaf);g.restore();
    }
    if(flight>0)halo(g,d,0,11,'#fff6739e');
  }
  arrow(g,d,0,0,i?.94:.76,!!i);
});
paint('oakHit',1,function(g,p,f,V,x,y){
  var q=V.calmN?.63:out(f*2),small=simple(V);
  g.globalAlpha*=1-f*f;
  g.translate(x,y-2);g.rotate(p.angle);
  if(!small){
    stroke(g,-p.len,0,1,0,0,5*(1-f),fern,leaf);
    stroke(g,-p.len,0,13*q,0,0,2,cream,gold);
    halo(g,0,0,17,'#ddff82b0');
  }
  if(p.fin)arrow(g,4*q,0,0,p.big?.9:.72,p.big);
  star(g,0,0,(small?4:10)*(1-f),cream);
  if(!p.big&&!small)for(var i=0;i<4;i++)oak(g,q*(7+i*4),(i%2?1:-1)*q*(8+i),i+f*6,.47);
});
paint('oakTwig',1,function(g,p,f,V,x,y){
  var dx=p.x1*16+8-x,dy=p.y1*16+8-y,len=Math.sqrt(dx*dx+dy*dy);
  g.translate(x,y-2);g.rotate(Math.atan2(dy,dx));g.globalAlpha*=1-f*f;
  stroke(g,0,0,len,0,0,3,fern,leaf);arrow(g,len,0,0,Math.min(.53,len/37),false);
  star(g,len,0,4*(1-f),cream);
});
S.bow=function(c,big){
  var a=start(c,big);
  c.who(false,function(x,y,i,u){a.id=u.id;},1);
  c.sfx('guard').pose('back',a.beats[0]*.6,3);
  c.oakDraw=c.fx('oakDraw',{x:c.ux,y:c.uy,x1:c.cx,y1:c.cy,a:a,dur:a.end+.12});
};
S.branch=function(c,from,to){
  c.fx('oakTwig',{x:from[0],y:from[1],x1:to[0],y1:to[1],dur:.31});
};
S.bowBeat=function(c,i,last){
  var a=c.story,id=c.ids&&c.ids[0],w=c.pos(id)||[c.cx,c.cy],dx=w[0]-c.ux,dy=w[1]-c.uy;
  var angle=Math.atan2(dy,dx);
  if(i)a.chase=id!==a.id;
  a.at=c.V.gclk;a.id=id;a.x=w[0];a.y=w[1];a.n=i+1;
  if(last&&c.oakDraw)c.oakDraw.t=c.oakDraw.dur;
  c.lunge().sfx('arrow');
  c.fx('oakHit',{x:w[0],y:w[1],angle:angle,big:a.big,len:Math.sqrt(dx*dx+dy*dy)*16,fin:last,dur:last?.39:.17});
  if(last){
    seal(c,w[0],w[1],angle);
    c.stop(.04).sfx('coinTick');
    c.ring(c.ux,c.uy,a.big?48:32,leaf,{dur:.38,rise:4});
  }else c.pose('back',.1,2);
};
// 앞의 화살은 결을 따라 벌어지고 깃과 잎은 다른 속도로 떨어진다.
// 첫 표적이 쓰러졌으면 새 표적에서 날아온 깃만 남긴다.
function split(g,p,t,V){
  var pos=p.landing||[p.tx,p.ty-2],q=out(t*1.6),short=simple(V);
  place(g,pos[0],pos[1],p.axis==null?p.a:p.axis,short?.63:1);
  for(var j=-1;j<=1;j+=2){
    g.save();g.scale(1,j);
    if(!p.chase){
      place(g,2*q,2+10*q,-.85*q,.94);
      poly(g,ink,[0,0,-23,1,-30,5,-35,4,-32,-1,-16,0,-10,-2]);
      poly(g,gold,[0,0,-29,1,-32,0,-18,-.6,-11,0]);
      poly(g,leaf,[-24,.6,-29,4,-34,4,-31,1]);g.restore();
    }
    stroke(g,-19,0,28*q,12*q,-13*q,3*(1-t),fern,gold);
    for(var i=0;i<(short?2:5);i++)oak(g,(11*i-24)*q,5+i%3*8*q+sin(t*5+i)*6,j*(i+5*t),.4+i*.052);
    g.restore();
  }
  g.restore();
}
// 과녁은 비워 두고 나뭇잎 네 장만 조인다. 활과 첫 화살은 전투 박자에서 한 번만 그린다.
function sight(g,p){
  var r=11+9*(1-ramp(p.h*2))+8*p.tail;
  g.translate(p.tx,p.ty-1);g.globalAlpha*=1-p.tail;
  for(var i=0;i<4;i++){
    g.rotate(pi/2);
    stroke(g,r+5,-5,r,0,-1,2,fern,gold);
    stroke(g,r+5,5,r,0,1,2,fern,cream);
  }
}
M.solo.robinhood={scene:sight,delay:0,span:.68,draw:split,floor:0};
// 붉은 털끝을 따라 여우불이 안쪽으로 흐른다. 아홉 꼬리는 먼저 등 뒤에서 펼치고,
// 마지막에만 숲을 달리는 여우의 허리로 모아 한 몸처럼 접는다.
function plume(g,angle,r,w,s,lit){
  place(g,0,0,angle,1);g.scale(r/36,w/6);
  g.beginPath();g.moveTo(0,0);
  g.bezierCurveTo(15,-14,21,6+s,36,-5+s);
  g.bezierCurveTo(27,15+s,13,-1,0,3);
  g.fillStyle=lit?cream:'#cec6fa';g.strokeStyle=plum;g.lineWidth=1.6;g.stroke();g.fill();
  g.beginPath();g.moveTo(23,.1+s*.73);
  g.quadraticCurveTo(29,.5+s,36,-5+s);
  g.quadraticCurveTo(31,5+s,21,5+s*.65);
  g.lineTo(26,2+s);g.fillStyle=lit?rose:'#aa2853';g.fill();
  stroke(g,0,1,24,s*.62,-4,1.7,'#8372cc',ice);
  g.restore();
}
function pearl(g,x,y,r,small){
  if(!small)halo(g,x,y,r*3,'#3aacffcc');
  oval(g,x,y,r+1,r+1,ink);oval(g,x,y,r,r,ice);
  oval(g,x,y,r*.79,r*.79,'#3d4dac');
  oval(g,x+.15*r,y+.26*r,r*.54,r*.5,'#32cfff');
  oval(g,x-r*.3,y-r*.32,r*.31,r*.27,cream);
}
paint('foxFan',0,function(g,p,f,V,x,y){
  var a=p.a,q=V.calmN?1:out(f*3),small=simple(V);
  g.translate(x,y-6);g.globalAlpha*=.88*sat(f*13);
  if(!small)halo(g,0,0,54,'#21113def');
  for(var j=0;j<9;j++){
    var t=j-4,k=small?0:sin(t*.7+f*9);
    plume(g,-pi/2+t*.41*q+.06*k,(a.big?38:32)*(.66+.34*q)+3*k,5.4,3*k,j%2===0);
  }
});
paint('foxGather',1,function(g,p,f,V,x,y){
  var a=p.a,small=simple(V),n=a.n,q=sat((V.gclk-a.at)/.19),r=4+n*.92;
  g.translate(x,y-22);
  pearl(g,0,0,r,small);
  for(var j=0;j<(small?2:5);j++){
    var t=j*pi*.4+(V.calmN?0:f*(a.big?9:5)),d=r+4+(V.calmN?0:3*(1-q));
    star(g,d*cos(t),d*.74*sin(t),2,j%2?ice:cream);
  }
});
paint('foxThread',1,function(g,p,f,V,x,y){
  var small=simple(V),q=V.calmN?.6:ramp(f);
  g.globalAlpha*=sat((1-f)*3);
  g.translate(x,y-1);
  var dx=(p.x1-p.x)*16,dy=(p.y1-p.y)*16-21;
  var len=Math.sqrt(dx*dx+dy*dy),bend=p.sign*(5+len*.29);
  g.rotate(Math.atan2(dy,dx));
  stroke(g,0,0,len,0,bend,small?1.5:3.3,'#6663de',ice);
  star(g,len*q,bend*2*q*(1-q),small?2:3.3,cream);
});
paint('foxWake',1,function(g,p,f,V,x,y){
  var q=V.calmN?.65:out(f),small=simple(V),n=small?4:9;
  g.translate(x,y-1);g.globalAlpha*=sat((1-f)*2);
  var r=8+q*(p.big?33:28);
  if(!small)halo(g,0,0,26*(1-f),'#46ceffc4');
  for(var i=0;i<n;i++){
    var angle=i*2*pi/n+q*1.7;
    place(g,cos(angle)*r,sin(angle)*r*.63,angle+pi*.5,1);
    stroke(g,-14,3,2,0,-3,small?2:4,plum,ice);
    star(g,2,0,3,cream);g.restore();
  }
  if(!p.big)pearl(g,0,-21+17*q,5*(1-f),small);
});
S.fox=function(c,big){
  var a=start(c,big),dur=a.end+.1;
  c.foxFan=c.fx('foxFan',{x:c.ux,y:c.uy,dur:dur,a:a});
  c.foxPearl=c.fx('foxGather',{x:c.ux,y:c.uy,dur:dur,a:a});
  c.sfx('dark').castPose(ice).pose('rise',a.beats[0],3);
};
S.foxBeat=function(c,i,last){
  var a=c.story;a.at=c.V.gclk;a.n=i+1;
  if(last){
    if(c.foxFan)c.foxFan.t=c.foxFan.dur;
    if(c.foxPearl)c.foxPearl.t=c.foxPearl.dur;
    c.fx('foxWake',{x:c.ux,y:c.uy,big:a.big,dur:.48});
    seal(c,c.ux,c.uy,c.u.face<0?pi:0);
    c.boom('boom').stop(.04).sfx('heal');
  }else{
    c.sfx('heart');
    c.hits(function(x,y,j){
      c.fx('foxThread',{x:x,y:y,x1:c.ux,y1:c.uy,sign:(i+j)%2?1:-1,dur:a.big?.15:.24,a:a});
    },simple(c.V)?2:6);
  }
};
function run(g,p,t,V){
  var pos=p.landing||[p.x,p.y],flip=cos(p.axis||0)<0?-1:1,short=simple(V);
  place(g,pos[0],pos[1],0,short?.72:1);g.scale(flip,1);
  var k=sin(t*pi),bound=sin(2*pi*t),dx=-24+49*ramp(t*1.43),dy=-14-21*k;
  // 뛰어오를 때 뒷다리를 쭉 펴고 착지하며 머리와 구슬을 낮춘다.
  var tilt=-.28*cos(t*pi),scale=.91+.16*k;
  place(g,dx,dy,tilt,scale);
  if(!short)halo(g,0,0,31,'#6325bbaf');
  for(var j=0;j<9;j++){
    var a=(j-4)*.22;
    place(g,-10,1,pi,1);
    plume(g,a*(.6+.55*k)+.23,27+6*cos(a*2+t*7),3.2,4*sin(a*4+t*8),j%2===0);g.restore();
  }
  var front=7+8*bound,rear=-17-7*bound;
  stroke(g,6,2,10-front*.42,11,5,4,plum,'#c1b3f0');
  stroke(g,-7,0,-5,11,6,4,plum,'#c1b3f0');
  poly(g,plum,[-14,-3,-4,-5,5,-4,7,-15,13,-10,17,-14,17,-7,23,-3,17,1,12,1,9,6,front+5,7,front+2,9,7,9,2,4,-6,5,-9,8,rear,9,rear+2,6,-13,4]);
  poly(g,cream,[-13,-2,-6,-4,5,-3,8,-13,13,-8,16,-12,16,-6,22,-3,16,-1,11,0,8,5,front+4,7,7,8,2,3,-7,3,-10,7,rear+1,8,-12,4]);
  poly(g,rose,[9,-10,13,-6,10,-6]);poly(g,rose,[5,-3,9,1,10,0,9,5,4,1]);
  poly(g,ink,[12,-6,17,-4,14,-3]);poly(g,ink,[19,-4,23,-3,20,-2]);
  g.restore();
  var f=ramp((t-.58)/.39),bx=dx+22*scale*cos(tilt),by=dy+22*scale*sin(tilt);
  if(f>0)stroke(g,bx,by,0,-4,9,3*(1-f),plum,ice);
  pearl(g,bx*(1-f),by*(1-f)-4*f+8*sin(f*pi),4.7-2*f,short);
  g.restore();
}
// 바닥의 손톱 자국을 안으로 끌어당겨, 허공의 구슬과 다른 높이에 둔다.
function scent(g,p){
  g.translate(p.x,p.y+5);g.scale(1,.49);g.globalAlpha*=.78*(1-p.tail);
  for(var i=0;i<3;i++){
    g.rotate(pi*2/3);
    place(g,0,0,p.h*2.5,1);
    var d=32-16*p.h+14*p.tail;
    stroke(g,d,-10,4,d,23,3,plum,ice);g.restore();
  }
}
M.solo.gumiho={scene:scent,delay:0,span:.86,draw:run,floor:0};
})(DS);
