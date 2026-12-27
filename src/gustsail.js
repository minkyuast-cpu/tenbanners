// 바람결. 풀은 미리 바람을 읽지만 창을 내지르고 돛을 찢는 때는 실제 타격만 정한다.
(function(D){
'use strict';
var G=D.gustsail={},M=D.ultMotion,P=M.pen,poly=P.poly,stroke=P.stroke,place=P.place,ramp=P.ramp,out=P.out;
var sin=Math.sin,cos=Math.cos,sat=D.stellar.brush.sat,ink='#102d35',mint='#67ffc0',lime='#d3fd65',ice='#ffffd6',gold='#ffd164',red='#ed3b39';
G.start=function(c,big){
  var b=c.S.beats,t=b[b.length-1],a=c.gust={big:big,angle:c.a0,n:0,at:c.V.gclk,mark:c.V.gclk,fin:false,cancel:false};
  var range=0;
  c.tiles.forEach(function(z){
    range=Math.max(range,(z[0]-c.o[0])*cos(a.angle)+(z[1]-c.o[1])*sin(a.angle));
  });
  a.len=16*Math.min(c.S.len,range||c.S.len);
  a.total=c.S.tempo.count;
  c.dim(.58).castPose(lime).sfx('wind');
  if(!c.calm)c.pose('back',b[0],4);
  // 같은 프레임에 여러 타가 들어와도 창은 한 자루다. 같은 두 겹을 끝까지 쓴다.
  c.fx('baram_field',{x:c.ux,y:c.uy,x1:c.cx,y1:c.cy,a:a,dur:t+.85});
  c.fx('baram_leaf',{x:c.ux,y:c.uy,x1:c.cx,y1:c.cy,a:a,dur:t+.58});
};
G.strike=function(c,last){
  var a=c.gust;
  a.n++;a.fin=last;a.mark=c.V.gclk;a.hits=[];
  c.hits(function(x,y,i,u){if(!u.veil)a.hits.push([16*(x-c.o[0]),16*(y-c.o[1])]);});
  if(!c.calm)c.lunge(cos(a.angle),sin(a.angle));
  if(last)c.boom('slash').sfx('wind').shake(a.big?.28:.18).stop(a.big?.065:.04);
  else if(a.n%2)c.sfx('slash');
};
G.cancel=function(c){
  if(c.gust)c.gust.cancel=true;
  if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
};
function layer(name,z,paint){
  D.skfx.kind(name,{L:z,draw:function(g,p,f,time,v,x,y){
    var a=p.a,d=v.gclk-a.mark;
    if(a.cancel)return;
    g.save();
    try{
      g.translate(x,y);
      if(a.fin)g.globalAlpha*=1-ramp((d-(z?.22:.38))/(z?.31:.42));
      paint(g,a,v,d,v.calmN||v.lite||v.lowFx||v.fxK<1,x,y);
    }finally{g.restore();}
  }});
}
// 한 장의 돛을 아래부터 갈라 올린다. 바람이 세질수록 가로대와 천 사이가 부푼다.
function sail(g,t,n,split,lean,small){
  var swell=2+2*sin(9*t)+n*.36,tear=out(split*3),s;
  g.fillStyle=ink;g.fillRect(-1.6,-57,3.2,63);g.fillRect(-22,-49,44,3.2);
  g.fillStyle=gold;g.fillRect(-.8,-56,1.3,60);g.fillRect(-21,-48,42,1);
  poly(g,red,[0,-57,lean*9,-58,lean*19,-55,lean*14,-54,lean*17,-50,lean*9,-53,0,-51]);
  for(s=-1;s<=1;s+=2){
    place(g,0,-46,0,1);g.scale(s,1);
    var w=20+swell+split*4,h=48-14*split,k=16*split,bow=lean*s*swell;
    g.rotate(-split*.26);
    g.beginPath();g.moveTo(tear*2,0);g.lineTo(18,0);g.quadraticCurveTo(w+3+bow,17,w,h-4);
    g.quadraticCurveTo(w-6,h+2,k,h);g.lineTo(k*.48,26);g.lineTo(k*.6,23);g.lineTo(k*.28,21);g.closePath();
    g.fillStyle=s<0?'#c32d45':red;g.fill();g.strokeStyle='#501932';g.lineWidth=1.5;g.stroke();
    g.save();g.clip();
    if(!small){
      stroke(g,13,0,w-6,h,-5-bow,10,'#ff7653','#ffb46a');
      stroke(g,0,2,18,2,2,2,gold,ice);
      stroke(g,k,h-3,w,h-7,5,2,gold,ice);
    }
    // 양쪽에 나누어 수놓은 금빛 잎맥도 천과 함께 찢어진다.
    poly(g,gold,[k*.4,6,k*.4+9,16,k*.4+7,22,k*.4,30,k*.4+3,19]);
    poly(g,ice,[k*.4+3,14,k*.4+7,17,k*.4+4,22]);
    g.restore();
    if(tear)stroke(g,0,44,k*.2,42-44*tear,1,3*(1-split),gold,ice);
    g.restore();
  }
}
layer('baram_field',0,function(g,a,v,d,small,x,y){
  var calm=v.calmN,t=calm?0:v.gclk-a.at,dx=cos(a.angle),dy=sin(a.angle),L=a.len;
  var part=a.fin?(calm?1:ramp(d*2.65)):0;
  if(a.big){
    // 길 끝에서 화면 위로 잘리는 돛은 아래로 펴서 창끝이 천에 닿게 한다.
    var X=x+dx*(L+7),Y=y-2+dy*(L+7),cam=v.cam||{},top=Y-(cam.y||0);
    var down=top<35&&((v.H/v.k||120)-top>top);
    var height=down?(v.H/v.k||120)-top:top;
    var left=X-(cam.x||0),right=(v.W/v.k||176)-left;
    var scale=Math.max(.46,Math.min(1,(height-3)/58,Math.min(left,right)/32));
    place(g,X-x,Y-y,0,scale);
    g.scale(1,(down?-1:1)*(calm?1:.1+.9*out(t*5)));
    sail(g,t,a.n,part,dx<0?-1:1,small);g.restore();
  }
  g.rotate(a.angle);
  // 각 줄의 풀을 한 번에 그린다. 바깥의 풀 끝은 안쪽보다 한 박자 늦게 눕는다.
  var count=small?6:12;
  for(var j=0;j<(small?2:3);j++){
    g.beginPath();
    for(var s=-1;s<=1;s+=2)for(var i=0;i<count;i++){
      var f=(i+.42)/count,u=5+f*(L-6)+2*sin(14*i+j),r=s*(8+1.2*j+sin(i*9+s)*2);
      var q=calm?.6:sat(1-Math.abs((d*(a.big?14:8)-f-.07*j)*1.6));
      var b=calm?1:out(t*6-f*.92),h=(10+5*sin(11*i+s+j)+j*2)*(1-q*.77)*b;
      g.moveTo(u,r);g.quadraticCurveTo(u+3,r+s*h*.9,u+(7+9*q)*b,r+s*h);
      g.quadraticCurveTo(u+6,r+s*h*.62,u+3,r);
    }
    g.fillStyle=j===0?ink:j===2||small?lime:'#209976';g.fill();
  }
  if(!a.big&&a.fin&&!calm){
    // 바람이 지난 뒤 창끝의 잎이 풀밭에 떨어져 꽃을 피운다.
    for(i=0;i<6;i+=small?2:1){
      var bloom=out(d*3.8-.14*i),px=12+(L-18)*i/6,py=(i%2?1:-1)*(19+4*sin(i));
      place(g,px,py,i,bloom);poly(g,ice,[-5,0,-2,-1,-2,-4,0,-2,3,-4,2,-1,5,1,2,1,1,5,-1,2,-4,3,-2,0]);
      P.oval(g,0,0,1.6,1.6,gold);g.restore();
    }
  }
});
layer('baram_leaf',1,function(g,a,v,d,small){
  var calm=v.calmN,last=a.fin,L=a.len,sign=a.n%2?-1:1;
  var pull=a.n/a.total,q=calm?0:last?ramp((d-.14)*3.2):ramp((d-.017)*(a.big?14:7.7));
  var tip=a.n?L+(last?16:2+6*pull)-q*(last?L*.52:L*.62):23;
  var side=last||calm?0:sign*(2+2*q),size=last?(a.big?1.34:1.15):.7+.34*pull;
  var socket=Math.max(3,tip-22*size);
  place(g,0,-2,a.angle,1);g.translate(0,side);
  if(a.n&&!calm){
    stroke(g,1,0,L+10,-side,sign*(7+6*q),last?10:5,'#46ffb975',mint);
    stroke(g,4,0,tip,0,0,4,ink,ice);
  }
  g.fillStyle=ink;g.fillRect(3,-1.7,socket-3,3.4);
  g.fillStyle=gold;g.fillRect(3,-.9,socket-3,1.2);
  place(g,socket,0,0,size);
  if(!small)stroke(g,1,0,-20,sign*(7-11*q),-12*sign,4,red,gold);
  poly(g,ink,[-3,-3,0,-3,5,-7,12,-5,24,0,12,5,5,7,0,3,-3,3]);
  poly(g,mint,[0,0,5,-5.7,12,-4,22,0,10,4,4,5]);
  poly(g,'#08745d',[0,0,20,0,5,5]);
  poly(g,ice,[0,0,7,-5,5,-1,13,-3,10,-.7,24,0,7,1]);
  g.fillStyle=gold;g.fillRect(-2,-3,3,6);
  g.restore();g.restore();
  if(!a.n)return;
  var r=last?11:5+3*pull;
  g.globalAlpha*=1-ramp(d/(last?.32:.14));
  g.beginPath();
  for(var i=0;i<a.hits.length;i++){
    var x=a.hits[i][0],y=a.hits[i][1]-2;
    g.moveTo(x-r,y);g.lineTo(x-1.8,y-1.3);g.lineTo(x-sign*3,y-r);
    g.lineTo(x+1.7,y-1);g.lineTo(x+r,y);g.lineTo(x+1.5,y+1);g.lineTo(x+sign*3,y+r);g.lineTo(x-1.8,y+1);
  }
  g.fillStyle=last?ice:lime;g.fill();
});
// 손을 지나는 바람 두 줄기. 마지막 타격 뒤의 붉은 천은 새벽 영웅의 원래 끝동작으로 잇는다.
M.solo.baram.scene=function(g,p){
  place(g,p.x,p.y,p.a,1);
  for(var s=-1;s<=1;s+=2)stroke(g,-10,7*s,15,2*s,s*(9+5*p.pulse),2,ink,mint);
  g.restore();
};
})(DS);
