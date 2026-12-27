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
    a.n++;a.fin=last;a.mark=c.V.gclk;a.hits.length=0;
    c.hits(function(x,y,i,w){if(!w.veil)a.hits.push([(x-a.x)*16,(y-a.y)*16]);});
    if(last)c.boom('quakeHit').shake(.17).stop(.055);
    else if(a.n===1)c.sfx('fire');
  }
};
// 양쪽 빛을 달리한 설벽. 화면 위쪽으로만 솟도록 수직 진행 때도 산의 방향을 고정한다.
function crag(g,x,y,h,q){
  place(g,x,y,0,h);
  poly(g,ink,[-19,0,-10,-9,-7,-9,0,-24,6,-15,9,-14,18,0]);
  poly(g,sky,[-17,-1,-9,-8,-6,-8,0,-22,4,-6,15,-1]);
  poly(g,pine,[0,-22,5,-14,8,-13,16,-1,10,-2,3,-6,-1,-3,2,-12]);
  poly(g,snow,[-12,-6,-7,-9,0,-23,5,-14,9,-11,4,-12,2,-9,0,-16,-5,-6,-6,-9]);
  poly(g,blue,[0,-23,5,-14,9,-11,4,-12,2,-9,3,-14]);
  if(q){
    stroke(g,-9,-6,0,-12,2,2,fire,gold);stroke(g,0,-12,9,-5,-4,2,gold,snow);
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
function draw(g,p,f,time,V,x,y){
  var a=p.a;if(a.cancel)return;
  var t=V.gclk-a.at,d=V.gclk-a.mark,calm=V.calmN,small=calm||V.lite||V.lowFx||V.fxK<1;
  var L=a.len,r=a.r,X=cos(r),Y=sin(r),i,u,side,q=calm?1:out(t/a.lead),drift=calm?0:out(d/.36);
  var fade=a.fin?1-ramp((d-.12)/.42):1;
  g.save();g.translate(x,y);g.globalAlpha*=fade;
  // 화살이 지나간 길은 두 줄만 남겨 적의 머리와 피해 숫자를 비워 둔다.
  place(g,0,0,r,1);
  for(side=-1;side<=1;side+=2){
    stroke(g,3,side*6,L+6,side*6,side*(a.n?5:1),a.n?4:2,a.n?sky:red,a.n?snow:gold);
  }
  if(!a.n){
    place(g,L*q,0,0,.85);
    stroke(g,-33,0,5,0,0,5,red,gold);
    poly(g,fire,[-15,-6,12,0,-15,6,-9,0]);poly(g,snow,[-6,-3,9,0,-6,3]);g.restore();
  }
  g.restore();
  if(!a.fin||d<.25){
    g.save();g.globalAlpha*=a.fin?1-ramp(d/.25):.92;
    for(i=1;i<=3;i++){
      u=L*i/4;
      crag(g,X*u+Y*9,Y*u-X*9-6+(a.fin?drift*13:0),(.78+.32*(i===2))*(.28+.72*q),a.n);
    }
    g.restore();
  }
  if(a.n){
    for(i=0;i<a.hits.length;i++){
      var h=a.hits[i],s=i%2?1:-1;
      place(g,h[0],h[1]+3,r,1);
      flake(g,6+9*drift,s*6,s*.96,.93);
      if(!small)flake(g,3+18*drift,-s*7,-s*1.4,.57);
      if(d<.09)stroke(g,-7,-s*8,11,s*7,4,4,a.n===1?fire:sky,snow);
      g.restore();
    }
    if(a.big){
      u=calm?.65:a.fin?1-.12*(1-drift):ramp((t-a.lead)/(a.end-a.lead));
      for(i=small?0:-1;i<=(small?0:1);i++){
        var k=12+(L-28)*u-Math.abs(i)*19;
        place(g,X*k-Y*i*12,Y*k+X*i*13-6+(calm?0:sin(23*t+i)*2),0,i?.55:.92);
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
    poly(g,red,[0,0,-4,-5,-2,-10,1,-8,4,-10,4,-4]);
    poly(g,pink,[0,0,-3,-5,-2,-9,1,-7,4,-9,3,-4]);
    poly(g,snow,[0,0,-2,-7,1,-5,3,-7]);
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
      var v=L*(1-k);
      stroke(g,v,3,v-12*a,s*10*a,s*5,2,ink,gold);
      bloom(g,v-12*a,s*10*a,-r+t*.35,(i===4?1.18:.7)*a);
    }
    g.restore();
  }
};
})(DS);
