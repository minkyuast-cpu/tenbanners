// 목란의 귀향. 불화살을 따라 산등성이에 금이 가고, 눈말이 지나간 길로 꽃가지가 뻗는다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,poly=P.poly,stroke=P.stroke,place=P.place,oval=P.oval,out=P.out,ramp=P.ramp;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,ink='#141b3b',pine='#174265',sky='#328ec9',blue='#96e1ff',snow='#f8ffff';
var red='#bb1733',fire='#fc4924',gold='#ffbc45',pink='#ff789d';
D.snowPass={
  cast:function(c,big){
    var S=c.S,T=S.tempo,first=T&&D.ultPart({tempo:T,bi:0,sub:0,at:S.beats});
    var a=c.pass={x:c.ux,y:c.uy,r:c.a0,n:0,big:big,at:c.V.gclk,mark:c.V.gclk,fin:false,cancel:false,
      lead:first?first.at:S.beats[0],end:S.beats[S.beats.length-1],len:Math.min(S.len,c.tiles.length)*16,hits:[]};
    c.castPose(fire).pose('back',a.lead,3).sfx('swoosh').light(a.x,a.y,23,gold,.55,a.lead);
    c.fx('snowPass',{a:a,x:a.x,y:a.y,x1:c.cx,y1:c.cy,dur:a.end+.69});
  },
  strike:function(c,last){
    var a=c.pass;
    if(!a.n)a.breakAt=c.V.gclk;
    a.n++;a.fin=last;a.mark=c.V.gclk;a.hits.length=0;
    c.hits(function(x,y,i,w){if(!w.veil)a.hits.push([(x-a.x)*16,(y-a.y)*16]);});
    if(last)c.boom('quakeHit').shake(.17).stop(.055);
    else if(a.n===1)c.sfx('fire');
  }
};
// 양쪽 빛을 달리한 설벽. 화면 위쪽으로만 솟도록 수직 진행 때도 산의 방향을 고정한다.
function crag(g,x,y,h,q,fall){
  place(g,x,y,0,h);
  poly(g,ink,[-19,0,-10,-9,-7,-9,0,-24,6,-15,9,-14,18,0]);
  poly(g,sky,[-17,-1,-9,-8,-6,-8,0,-22,4,-6,15,-1]);
  poly(g,pine,[0,-22,5,-14,8,-13,16,-1,10,-2,3,-6,-1,-3,2,-12]);
  // 갈라진 산꼭대기에 남은 눈은 경사면을 타고 흘러내린다.
  g.save();
  if(fall){g.translate(0,fall*6);g.globalAlpha*=1-.78*fall;}
  poly(g,snow,[-12,-6,-7,-9,0,-23,5,-14,9,-11,4,-12,2,-9,0,-16,-5,-6,-6,-9]);
  poly(g,blue,[0,-23,5,-14,9,-11,4,-12,2,-9,3,-14]);
  g.restore();
  if(q){
    poly(g,fire,[-13,-3,-3,-13,-4,-15,0,-19,7,-11,3,-11,9,-4,0,-10,2,-13,0,-16,-2,-14,-1,-12]);
    poly(g,gold,[-10,-6,-2,-13,-3,-15,0,-18,5,-12,2,-12,6,-7,0,-11,2,-13,0,-17,-2,-15,-1,-13]);
  }
  g.restore();
}
// 달릴 때 짚는 발과 접는 발이 뒤바뀐다. 갈기와 꼬리는 진행 반대쪽으로 날린다.
function steed(g,t,j,small){
  var b=sin(t*23+j),step=cos(t*23+j);
  for(var i=-1;i<=1;i+=2)for(var s=-1;s<=1;s+=2){
    var u=i*step,d=i*s*5+u*8,heel=10+u*3;
    place(g,s*7,0,0,1);
    poly(g,i<0?sky:blue,[-3,0,3,0,d*.72+3,5,d+1,heel,d-2,heel,d*.72-2,6]);
    stroke(g,d,heel,d-12,heel+3,-2,2,sky,snow);g.restore();
  }
  stroke(g,-9,-4,-36,-5+b*7,-11,8,sky,snow);
  poly(g,pine,[-15,-2,-9,-8,3,-7,9,-17,14,-21,15,-16,22,-10,20,-6,14,-9,9,1,6,4,-5,3,-11,5]);
  poly(g,snow,[-13,-2,-9,-7,3,-6,10,-15,13,-18,14,-14,21,-10,20,-8,13,-11,8,1,1,2,-6,0,-11,3]);
  poly(g,blue,[-10,-4,2,-3,11,-13,8,-1,1,2,-6,0,-11,3]);
  stroke(g,12,-15,-8,-14+3*b,6,5,sky,blue);
  oval(g,15,-12,1,.8,ink);
  if(!small)stroke(g,8,-8,-25,-12-b*5,-8,5,red,pink);
  oval(g,8,-7,2,2,gold);
}
function flake(g,x,y,r,z){
  place(g,x,y,r,z);
  poly(g,pine,[-3,2,-1,-6,3,-12,4,-3,2,3]);
  poly(g,blue,[-2,2,0,-6,3,-11,3,-3,1,2]);
  poly(g,snow,[0,0,0,-6,3,-11]);g.restore();
}
// 눈더미의 등은 겹쳐 굴리고, 파고든 골을 따라 눈가루를 길게 끌어낸다.
function bank(g,x,y,z,turn){
  place(g,x,y,turn,z);
  g.beginPath();g.moveTo(-24,7);g.quadraticCurveTo(-13,3,-10,-5);
  g.bezierCurveTo(-4,-20,13,-12,12,-2);g.quadraticCurveTo(16,9,3,12);
  g.quadraticCurveTo(-5,14,-24,7);g.fillStyle=sky;g.fill();
  oval(g,0,0,12,10,'#b8dcfa');
  oval(g,-5,-2,8,8,snow);oval(g,1,-4,8,7,snow);
  g.beginPath();g.moveTo(-22,6);g.quadraticCurveTo(-14,5,-9,-6);
  g.bezierCurveTo(-4,-16,10,-12,10,-4);g.quadraticCurveTo(10,4,1,3);
  g.quadraticCurveTo(8,1,5,-4);g.quadraticCurveTo(-1,7,-22,6);g.fillStyle=snow;g.fill();
  g.restore();
}
function slide(g,front,width,t,small){
  place(g,front,0,0,width);
  var w=front/width;
  poly(g,sky,[-w,-6,-24,-32,0,-24,5,21,-24,33,-w,7]);
  poly(g,blue,[-w,-6,-21,-29,0,-24,2,21,-21,30,-w,5]);
  for(var i=-2;i<=2;i++){
    var b=i*1.9+t*14,x=-Math.abs(i)*6+4*sin(b),y=i*12+3*cos(b);
    if(!small){
      stroke(g,-w,y*.4,x,y,i*6,6,sky,snow);
      bank(g,x-21,y,.92+.17*sin(b+2),.22*i);
    }
    bank(g,x,y,1.22+.19*cos(b),.2*i+.23*sin(b));
  }
  if(!small)for(i=0;i<18;i++){
    var k=(i*.387+t*1.85)%1,h=(i%2?1:-1)*(10+26*sin(k*pi)+i%7);
    stroke(g,-w*(1-k)-8,h,-w*(1-k)+i%5*4,h+i%3-1,1,2+i%2,blue,snow);
    oval(g,-w*(1-k)+13,h+3,1+i%2,1,snow);
    oval(g,5+16*k,h*.93,2.1-k*1.7,2.1-k*1.7,snow);
  }
  g.restore();
}
function draw(g,p,f,time,V,x,y){
  var a=p.a;if(a.cancel)return;
  var t=V.gclk-a.at,d=V.gclk-a.mark,calm=V.calmN,small=M.compact(V);
  var L=a.len,r=a.r,X=cos(r),Y=sin(r),i,u,side,q=calm?1:out(t/a.lead),drift=calm?0:out(d/.36);
  var fade=a.fin?1-ramp((d-.12)/.42):1;
  var fall=a.n?(calm?1:out((V.gclk-a.breakAt)/.26)):0;
  var h=(small?1.75:2.55)*(.55+.45*q),px=X*17+Y*18,py=-4+Y*10;
  g.save();g.translate(x,y);g.globalAlpha*=fade;
  // 산마루는 화면 위에 두고, 눈은 불화살이 닿은 때부터 사면을 벗어나 진행 방향으로 쏟아진다.
  if(!a.fin||d<.32){
    g.save();g.globalAlpha*=a.fin?1-ramp((d-.08)/.24):.96;
    if(!small){
      crag(g,px+34,py-2,h*.64,false);crag(g,px-29,py,h*.76,false);
    }
    crag(g,px,py+fall*6,h,a.n,fall);
    var ax=px,ay=py-h*17;
    if(!a.n){
      var v=calm?1:ramp(t/a.lead);
      place(g,ax*v,ay*v-7*sin(v*pi),Math.atan2(ay,ax),.83);
      stroke(g,-35*q,0,5,0,0,6,red,gold);
      poly(g,fire,[-15,-6,12,0,-15,6,-9,0]);poly(g,snow,[-6,-3,9,0,-6,3]);g.restore();
    }else if(fall<1){
      for(i=-1;i<=1;i++)bank(g,px+i*15+X*25*fall,ay*(1-fall)+i*i*8,.73+fall*.45,1.57-i*.53);
      oval(g,ax,ay,12*(1-fall),12*(1-fall),fire);
      oval(g,ax,ay,8*(1-fall),8*(1-fall),gold);
    }
    g.restore();
  }
  place(g,0,0,r,1);
  if(a.n){
    // 기본 두 타 사이는 짧다. 마지막 밀침 뒤에 눈더미가 남은 길을 쓸고 멎도록 한다.
    u=calm?.77:ramp((V.gclk-a.breakAt)/(a.end-a.lead+.19));
    var front=14+Math.max(0,L-21)*u;
    slide(g,front,(small?.66:a.big?1.08:.96)*(.52+.48*fall),calm?0:t,small);
  }
  for(side=-1;side<=1;side+=2){
    stroke(g,3,side*6,L+6,side*6,side*(a.n?5:1),a.n?4:2,a.n?sky:red,a.n?snow:gold);
  }
  g.restore();
  if(a.n){
    for(i=0;i<a.hits.length;i++){
      var hit=a.hits[i],s=i%2?1:-1;
      place(g,hit[0],hit[1]+3,r,1);
      flake(g,6+9*drift,s*6,s*.96,.93);
      if(!small)flake(g,3+18*drift,-s*7,-s*1.4,.57);
      if(d<.09)stroke(g,-7,-s*8,11,s*7,4,4,a.n===1?fire:sky,snow);
      g.restore();
    }
    if(a.big){
      for(i=small?0:-1;i<=(small?0:1);i++){
        var k=front+2-Math.abs(i)*11;
        place(g,X*k-Y*i*23,Y*k+X*i*23-5+(calm?0:sin(23*t+i)*2),0,(.58+.42*fall)*(small||i?.92:1.26));
        if(X<-.5)g.scale(-1,1);
        steed(g,calm?0:t,2*i,small);g.restore();
      }
    }
  }
  g.restore();
}
D.skfx.kind('snowPass',{L:0,draw:draw});
function bloom(g,x,y,r,z){
  place(g,x,y,r,z);
  for(var j=0;j<5;j++){
    g.rotate(2*pi/5);
    oval(g,0,-5.2,4.7,5.9,red);
    oval(g,0,-5.2,4,5.1,pink);
    oval(g,0,-6,3.1,3.7,'#ffe2eb');
    poly(g,snow,[0,0,-2,-5,0,-9,2,-5]);
    poly(g,pink,[0,0,-.8,-4,0,-7,.8,-4]);
  }
  oval(g,0,0,2.2,2.2,gold);g.restore();
}
M.solo.mulan={delay:.13,span:1.04,floor:0,
  scene:function(g,p){
    if(!p.landed)stroke(g,p.x-11,p.y+6,p.x+11,p.y+6,5,3,red,gold);
  },
  draw:function(g,p,t){
    var x=p.from[0]*16+8,y=p.from[1]*16+8,r=Math.atan2(p.ty-y,p.tx-x),L=Math.min(108,Math.hypot(p.tx-x,p.ty-y));
    place(g,x,y,r,1);g.translate(0,8);
    var q=out(t/.63);
    stroke(g,L,0,L*(1-q),0,7,4,ink,red);
    for(var i=0;i<5;i++){
      var k=i/6,a=out((t-k*.59)/.26),s=i%2?1:-1;
      if(!a)continue;
      var v=L*(1-k),tip=s*(i===2?38:10)*a;
      stroke(g,v,3,v-12*a,tip,s*5,i===2?4:2,ink,gold);
      bloom(g,v-12*a,tip,-r+t*.35,(i===2?2.08:i===4?1.26:.88)*a);
    }
    g.restore();
  }
};
})(DS);
