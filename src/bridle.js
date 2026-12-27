// 평강의 나무칼과 아차산의 깃창. 먼저 고삐를 당기고 실제로 친 그 순간에만 길을 연다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen;
var place=P.place,stroke=P.stroke,poly=P.poly,oval=P.oval,ramp=P.ramp,out=P.out;
var sin=Math.sin,cos=Math.cos,pi=Math.PI,ink='#211a35',wood='#99421d',gold='#ffc747',white='#fffee0';
var jade='#007868',mint='#7dffcf',red='#ba142f',fire='#ff6734',rock='#4d5069',edge='#abb5cd';
// 장식도 길을 따라 꺾인다. 한 칸을 밟을 때마다 발굽이 번갈아 찍힌다.
function route(a,tiles){
  var pts=a.pts=[{x:0,y:0}],i,last=pts[0];
  for(i=0;i<tiles.length;i++){
    var x=(tiles[i][0]-a.x)*16,y=(tiles[i][1]-a.y)*16;
    if(x===last.x&&y===last.y)continue;
    last.r=Math.atan2(y-last.y,x-last.x);
    last={x:x,y:y,r:last.r};pts.push(last);
  }
  if(pts.length===1)last.r=a.r;
}
function shoe(g,x,y,r,s,hue){
  place(g,x,y,r,s);g.lineCap='round';
  g.beginPath();g.moveTo(-3,-3.6);g.bezierCurveTo(5,-6,5,6,-3,3.6);
  g.strokeStyle=ink;g.lineWidth=3.5;g.stroke();g.strokeStyle=hue;g.lineWidth=1.9;g.stroke();
  oval(g,2.6,0,.8,.8,white);g.restore();
}
// 나무칼은 넓은 날과 매듭, 깃창은 세 갈래 날과 창날 아래 묶은 비단 두 폭.
function weapon(g,big,t,small){
  var h=big?red:jade;
  if(big){
    poly(g,ink,[-24,-2,4,-2,0,-10,15,-5,29,0,15,5,0,10,4,2,-24,2]);
    poly(g,gold,[-23,-1,5,-1,2,-8,14,-4,27,0,14,4,2,8,5,1,-23,1]);
    poly(g,red,[2,0,6,-5,13,0,6,5]);
    poly(g,white,[4,0,11,-4,27,0,11,4]);
    poly(g,'#70badf',[6,0,25,0,11,3.5]);
  }else{
    poly(g,ink,[-12,-2,0,-2,2,-5,20,-6,26,0,20,6,2,5,0,2,-12,2]);
    poly(g,wood,[0,-4,19,-5,25,0,19,5,0,4]);
    poly(g,gold,[0,-4,19,-5,24,0,17,-1,0,2]);
    poly(g,white,[1,-4,19,-5,21,-3,16,-3,0,-2]);
    stroke(g,5,2,19,1,2,1,gold,gold);
    oval(g,0,0,2.8,8,ink);oval(g,0,0,1.9,7,gold);
  }
  for(var s=-1;s<=1;s+=2){
    var k=s*(10+4*sin(t*17+s));
    stroke(g,-2,0,-31,k,s*11,6,h,big?fire:mint);
    if(!small)stroke(g,-3,0,-24,k*1.8,-s*8,2,gold,white);
  }
  oval(g,-2,0,3.5,3.5,gold);oval(g,-2,0,2.4,2.4,h);oval(g,-3,-1,.9,.9,white);
}
function rush(g,a,t,d,small,calm){
  var n=a.pts.length-1,k=a.fin?(calm?1:ramp(d/.36)):0;
  var j=Math.min(Math.max(0,n-1),Math.floor(n*k)),u=n*k-j;
  var b=a.pts[j],e=a.pts[j+1]||b,h=a.big?red:jade;
  var pull=calm?0:a.fin?1-out(d/.15):ramp(t/a.wind);
  var x=b.x+(e.x-b.x)*u,y=b.y+(e.y-b.y)*u;
  place(g,x,y,b.r,1);
  g.translate(-7*pull,a.big?10:8);
  if(!a.fin)g.rotate(calm?0:a.big?-.84*(1-pull):-1.1-.54*pull);
  else if(!a.big&&!calm)g.rotate(.58-1.16*out(d/.31));
  if(!small&&a.fin){
    stroke(g,-39,0,30,0,0,10,h,gold);
    stroke(g,-41,-7,24,0,-15,4,a.big?fire:mint,white);
    stroke(g,-32,13,24,0,13,5,gold,white);
  }
  weapon(g,a.big,calm?0:t,small);g.restore();
}
//  벽돌은 길 끝의 양옆에서 솟는다. 금이 가면 가까운 돌부터 바깥으로 튕겨 나간다.
function pass(g,a,t,d,small,calm){
  var end=a.pts[a.pts.length-1],up=calm?1:out(t/.34);
  place(g,end.x,end.y,end.r,1);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    for(var i=0;i<(small?3:6);i++){
      var j=i%3,v=a.fin?(calm?.48:ramp((d-j*.033)/.46)):0;
      var w=(10+j*9)*up+v*(13+5*(i%2));
      place(g,3-7*Math.floor(i/3)+v*(i%2?14:7),w,v*(i%2?2:-1.2),up*(1-.46*v));
      poly(g,ink,[-4,-5,4,-5,4,5,-4,5]);
      poly(g,rock,[-3,-4,3,-4,3,4,-3,4]);
      poly(g,edge,[-3,-4,3,-4,3,4,1,2,0,-2,-3,-2]);
      if(a.fin)poly(g,gold,[-3,-4,-1,-4,2,1,-1,4,0,1]);
      g.restore();
    }
    g.restore();
  }
  g.restore();
}
function path(g,a,d,small,calm){
  var n=a.pts.length-1,w=calm?.3:1-ramp(d/.36),i,s;
  var h=a.big?red:jade,l=a.big?fire:mint;
  for(i=0;i<n;i++){
    var b=a.pts[i],e=a.pts[i+1],m=Math.hypot(e.x-b.x,e.y-b.y);
    place(g,b.x,b.y,b.r,1);
    for(s=-1;s<=1;s+=2){
      var y=s*(5+5*w);
      stroke(g,-3,y,m+4,y,s*(3+4*w),3+4*w,h,l);
      if(!small)stroke(g,-2,y*1.5,m+3,y*1.5,s*5,2,gold,white);
    }
    if(!small)stroke(g,-2,0,m+2,0,0,7*w,h,white);
    if(calm||d>=.32*i/n)shoe(g,m*.55,i%2?-3:3,0,.82,a.big?gold:mint);
    g.restore();
  }
}
function contact(g,a,d,small,calm){
  var q=calm?.45:out(d/.28),w=1-ramp((d-.09)/.24);
  if(!w)return;
  g.save();g.globalAlpha*=w;
  for(var i=0;i<a.hits.length;i++){
    var p=a.hits[i];
    place(g,p.x,p.y,i%2?-.34:.34,1);
    for(var j=0;j<(small?2:4);j++){
      g.rotate(small?pi:pi*.5);
      var k=6+q*8;
      poly(g,a.big?fire:jade,[k-6,0,k+1,-4,k+10,0,k,3]);
      poly(g,a.big?gold:mint,[k-6,0,k,-3,k+9,0,k,2]);
      poly(g,white,[k-6,0,k,-1,k+7,0,k,1]);
    }
    g.restore();
  }
  g.restore();
}
X.kind('bridle',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel)return;
  var t=v.gclk-a.at,d=v.gclk-a.mark,calm=v.calmN,small=calm||v.lite||v.lowFx||v.fxK<1;
  g.save();
  try{
    g.translate(x,y);
    if(a.fin)g.globalAlpha*=1-ramp((d-.39)/.33);
    if(a.big)pass(g,a,t,d,small,calm);
    if(a.fin)path(g,a,d,small,calm);
    if(!a.fin||d<.56){
      g.save();
      if(a.fin)g.globalAlpha*=1-ramp((d-.37)/.19);
      rush(g,a,t,d,small,calm);g.restore();
    }
    if(a.fin)contact(g,a,d,small,calm);
  }finally{g.restore();}
}});
[false,true].forEach(function(big){
  X.reg(D.wiUlt('ondal',big),{tier:big?5:4,guest:'ondal',own:1,
    motion:big?'깃창으로 산성 돌파':'',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      var a=c.bridle={x:c.ux,y:c.uy,r:c.ang,at:c.V.gclk,mark:c.V.gclk,wind:c.S.beats[0],
        cancel:false,fin:false,hits:[],big:big};
      route(a,c.tiles);
      c.dim(a.wind+.65).castPose(gold).sfx('leap').light(a.x,a.y,34,gold,.5,.4);
      c.fx('bridle',{x:a.x,y:a.y,x1:c.cx,y1:c.cy,dur:a.wind+.8,a:a});
    },
    beat:function(c){
      var a=c.bridle;
      a.mark=c.V.gclk;a.fin=true;route(a,c.tiles);
      c.hits(function(x,y,i,u){if(!u.veil)a.hits.push({x:(x-a.x)*16,y:(y-a.y)*16});});
      c.sfx('quakeHit').shake(.18).light(c.cx,c.cy,40,big?gold:mint,.58,.27).stop(big?.09:.06);
      [.12,.24,.36].forEach(function(t){c.at(t,function(){c.sfx('quakeHit').shake(.12);});});
      c.at(big?.5:.42,function(){c.boom(big?'meteorHit':'quakeHit');});
    },
    cancel:function(c){
      c.bridle.cancel=true;
      if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
    }
  });
});
// 지나온 고갯길에 말발굽 문양을 단 깃발을 꽂는다.
M.solo.ondal={delay:.34,span:.72,floor:0,
  scene:function(g,p){
    if(p.landed)return;
    for(var s=-1;s<=1;s+=2)stroke(g,p.x-11,p.y+5*s,p.x+12,p.y+6*s,s*19,3,p.aw?red:jade,gold);
  },
  draw:function(g,p,t){
    var k=out(t/.35),y=4*sin(10*t);
    place(g,p.from[0]*16+8,p.from[1]*16+12,0,k);
    stroke(g,0,3,0,-38,0,3,ink,gold);
    poly(g,gold,[0,-43,3,-37,0,-31,-3,-37]);
    g.scale(p.tx>p.from[0]*16+8?-1:1,1);
    poly(g,ink,[0,-33,19,-34+y,28,-30+y,21,-23+y,28,-15+y,13,-14,0,-17]);
    poly(g,red,[0,-32,19,-33+y,26,-30+y,19,-23+y,25,-17+y,12,-15,0,-18]);
    stroke(g,0,-32,26,-29+y,-3,2,fire,gold);
    shoe(g,10,-24+y*.3,pi/2,1.45,gold);g.restore();
  }
};
})(DS);
