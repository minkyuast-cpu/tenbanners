// 제갈량. 부채를 부칠 때마다 바람 끝에 불이 붙는다. 적벽에서는 세 타마다 불배 한 척이 강을 건넌다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,oval=P.oval,stroke=P.stroke;
var ramp=P.ramp,out=P.out,sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#191a37',sea='#16508a',jade='#18b6af',mint='#93ffed',ivory='#fffde0';
var brass='#b75821',gold='#ffcd52',red='#d62828',orange='#ff7624';
D.eastwind={
  start:function(c,big){
    if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
    var b=c.S.beats,t=c.V.gclk;
    var a=c.wind={x:c.ux,y:c.uy,at:t,mark:t,r:c.ang,s:c.dx<-.01?-1:1,big:big,
      len:c.tiles.length*16,times:[],hits:[],n:0,fin:false,cancel:false};
    c.dim(big?.64:.42).castPose(mint).sfx('wind').light(a.x,a.y-1,big?38:28,mint,.55,b[0]);
    c.fx('eastwind',{x:a.x,y:a.y,x1:c.cx,y1:c.cy,dur:b[b.length-1]+.64,a:a});
    c.at(.3,function(){if(!a.cancel)c.sfx('wind');});
  },
  blow:function(c,beat,last){
    var a=c.wind;
    a.mark=c.V.gclk;a.times.push(a.mark-a.at);a.n++;a.fin=last;a.hits=[];
    c.hits(function(x,y,i,u){
      if(!u.veil)a.hits.push({id:u.id,x:(x-a.x)*16,y:(y-a.y)*16});
    });
    if(!beat)return;
    c.sfx(last?'fireRoar':'fire').shake(last?(a.big?.42:.3):.1);
    if(last)c.stop(.06).light(c.cx,c.cy,70,orange,.8,.5);
  },
  cancel:function(c){
    c.wind.cancel=true;
    if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
  }
};
// 깃마다 반쪽씩 그늘을 넣고 부채가 접힐 때는 흰 부분도 좁힌다.
function fan(g,a,t,d,lite,calm){
  var open=calm?1:out(t/.12),beat=calm||!a.n?0:1-ramp(d/(a.big?.43:.22));
  var fold=a.fin?ramp(d/.32):0;
  if(fold>=1)return;
  var angle=calm?0:-.73+.58*open+.74*beat-.52*fold;
  place(g,-5*a.s,-9,angle*a.s,(a.big?1:.84)*(1-.45*fold));
  g.scale(a.s,1);g.globalAlpha*=1-fold;
  poly(g,ink,[-2,-8,2,-8,2,10,-2,10]);
  poly(g,gold,[-1,-8,1,-8,1,9,-1,9]);
  var n=lite?2:4;
  for(var i=-n;i<=n;i++){
    var k=i/n,h=28-5*k*k;
    place(g,0,0,k*(.08+.86*open)*(1-fold),1);
    g.scale((lite?1.4:1)*(.6+.4*open),1);
    poly(g,ink,[0,1,-4,-13,-3,-22,0,-h-1,4,-20,4,-13]);
    poly(g,mint,[0,0,-3.5,-13,-2.5,-21,0,-h,3.5,-20,3.5,-13]);
    poly(g,ivory,[0,-2,0,-h,3,-20,1,-17,3,-18,3,-13]);
    poly(g,jade,[0,0,-3,-14,0,-10,3,-14]);
    if(!lite)poly(g,sea,[-.5,0,0,-h+4,.64,0]);
    g.restore();
  }
  oval(g,0,0,4,4,ink);oval(g,0,0,3,3,gold);oval(g,0,0,2,2,red);
  stroke(g,0,9,-8,15,beat*9,3,red,orange);g.restore();
}
function fire(g,x,y,r,k){
  place(g,x,y,r,k);
  poly(g,red,[-2,1,-6,-6,-4,-5,-3,-14,-1,-11,3,-22,3,-10,6,-13,5,-5,2,1]);
  poly(g,orange,[-2,0,-4,-6,-2,-5,-2,-11,0,-8,2,-17,2,-6,4,-8,2,0]);
  poly(g,gold,[-2,0,0,-9,1,-6,3,-8,1,0]);
  poly(g,ivory,[-1,0,0,-5,1,0]);g.restore();
}
// 돛대는 늘 위로 세운다. 세로로 불 때도 배는 바람길 옆을 지나간다.
function ship(g,a,x,y,u,lite,calm){
  var rock=calm?0:sin(8*u),sink=ramp((u-.68)/.32);
  place(g,x,y+8*sink,.11*rock-.38*sink,.9);
  g.scale(a.s,1);
  stroke(g,-29,1,23,0,5,5,sea,mint);
  poly(g,ink,[-18,-9,-10,-7,10,-7,19,-12,14,-3,10,1,-13,1]);
  poly(g,brass,[-16,-7,9,-6,17,-10,11,-1,-12,-1]);
  poly(g,gold,[-17,-8,9,-7,18,-11,12,-6,-14,-6]);
  if(!lite)for(var i=-2;i<=2;i++)oval(g,i*4,-3.4,1,1,ivory);
  place(g,-3,-7,.23*rock+1.2*sink,1);
  poly(g,ink,[-1,0,-1,-25,1,-25,1,0]);
  poly(g,red,[0,-25,-15,-24,-11,-22,-15,-20,0,-21]);
  var w=calm?1:.3+.7*out(u/.28);
  g.scale(w,1);
  poly(g,ink,[-8,-18,6,-21,11,-13,12,-3,-6,-3,-5,-10]);
  poly(g,gold,[-7,-17,5,-20,10,-13,11,-4,-5,-4,-4,-10]);
  poly(g,ivory,[-7,-17,5,-20,7,-16,-5,-14,-5,-10,8,-12,9,-8,-4,-7,-4,-10]);
  poly(g,red,[-5,-14,8,-16,9,-12,-4,-10,-4,-7,10,-8,11,-4,-5,-4]);
  g.restore();
  var heat=ramp((u-.2)/.33);
  fire(g,-9,-7,-.47,.49+heat*.72);
  if(!lite)fire(g,6,-7,-.34,.24+heat*.7);
  g.restore();
}
function river(g,a,t,lite,calm){
  var i,u,x,y,s=a.s,dx=cos(a.r),dy=sin(a.r);
  // 배가 겹칠 만큼 짧은 물길에서는 한 척만 남긴다.
  var count=Math.ceil(a.n/3),span=a.len<68?.46:.91;
  for(i=count-1;i>=0;i--){
    u=calm?.42:(t-a.times[i*3])/span;
    if(u>=1)break;
    x=10+(a.len-12)*u;y=s*(30+(calm?0:3*sin(i+u*6)));
    place(g,x*dx-y*dy,x*dy+y*dx,0,1);
    g.globalAlpha*=calm?.78:P.fade(u,.13,.8);
    ship(g,a,0,0,u,lite,calm);g.restore();
    if(calm||lite)break;
  }
}
// 바람이 말려 올라가며 뒤쪽부터 붉게 달아오른다. 끝 박자에는 남은 바람이 한꺼번에 빠져나간다.
function gust(g,a,t,d,lite,calm){
  var k=a.fin?ramp(d/.49):0,i,u,l=a.len;
  place(g,0,0,a.r,1);g.scale(1,a.s);
  var from=4+(l-4)*k;
  stroke(g,from,6,l+5,6,9,a.big?12:7,a.big?sea:jade,mint);
  stroke(g,from,6,l+5,6,6,3,orange,ivory);
  if(!calm)for(i=a.n-1;i>=0;i--){
    u=(t-a.times[i])/(a.big?.51:.39);
    if(u>=1)break;
    var x=7+u*(l-4),s=i%2?1:-1,h=s*(9+5*sin(pi*u));
    place(g,x,h,0,a.fin?1.18:1);
    g.globalAlpha*=1-ramp((u-.74)/.26);
    g.scale(1,s);
    var hot=u>.39||a.big;
    stroke(g,-Math.min(x,32),-4,4,-1,12,6,hot?red:jade,hot?gold:ivory);
    if(!lite){
      g.beginPath();g.moveTo(-17,3);g.bezierCurveTo(12,15,16,-12,1,-11);
      g.bezierCurveTo(-9,-10,-6,1,1,-3);g.bezierCurveTo(-2,-6,6,-10,5,-5);
      g.quadraticCurveTo(5,4,-17,3);g.fillStyle=hot?orange:mint;g.fill();
      stroke(g,-15,5,8,-5,11,2.4,gold,ivory);
    }
    g.restore();
    if(lite)break;
  }
  g.restore();
}
D.skfx.kind('eastwind',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel)return;
  var t=v.gclk-a.at,d=v.gclk-a.mark,calm=v.calmN,lite=v.lite||v.lowFx||v.fxK<1||calm;
  g.save();
  try{
    g.translate(x,y);
    fan(g,a,t,d,lite,calm);
    if(!a.n)return;
    if(a.fin)g.globalAlpha*=1-ramp((d-.22)/.39);
    if(a.big)river(g,a,t,lite,calm);
    gust(g,a,t,d,lite,calm);
    // 밀릴 때는 실제로 맞은 사람의 화면 좌표까지 불씨가 따라간다.
    for(var i=0;i<a.hits.length;i++){
      var h=a.hits[i],w=v.vu[h.id];
      if(w&&w.u.veil)continue;
      var hx=w&&!w.gone?(w.x-a.x)*16:h.x,hy=w&&!w.gone?(w.y-a.y)*16:h.y;
      var q=calm?.4:1-ramp(d/(a.fin?.42:.175));
      fire(g,hx+5*a.s,hy+6,a.s*(calm?.3:.48+.2*sin(a.n+i)),(a.fin?.8:.39)+q*.52);
      if(!lite)stroke(g,hx-7,hy+5,hx+9,hy+3,6,3+q*3,red,ivory);
    }
  }finally{g.restore();}
}});
M.solo.zhugeliang={floor:0,delay:.1,span:.85,
  scene:function(g,p){
    if(p.landed)return;
    var s=p.tx<p.x?-1:1;
    stroke(g,p.x-s*5,p.y+3,p.x+s*14,p.y-6,9*s,3+3*p.pulse,jade,ivory);
  },
  draw:function(g,p,t){
    // 배가 잠긴 뒤 부러진 돛대와 다섯 불씨만 물결에 떠내려간다.
    var dx=cos(p.a),dy=sin(p.a),s=p.tx<p.x?-1:1;
    place(g,p.tx-30*dx-27*dy*s,p.ty-30*dy+27*dx*s,0,1);
    g.scale(s,1);
    for(var i=0;i<5;i++){
      var u=out(t),x=(i-2)*12*u-14+14*t,y=sin(t*7+i)*4;
      stroke(g,x-15,y,x+10,y+1,4,3,sea,mint);
      oval(g,x,y-(i%2?24:15)*t,1.7,2.8,gold);
    }
    place(g,0,0,-.35+.59*sin(t*6),1);
    poly(g,ink,[-12,-1,14,-2,15,1,-12,1]);
    poly(g,red,[10,-1,10,-10,-3,-12,1,-9,-4,-6,10,-5]);
    g.restore();g.restore();
  }
};
})(DS);
