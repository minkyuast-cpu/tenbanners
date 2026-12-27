// 아서 왕. 바위에서 뽑은 칼로 네 번 긋는다. 각성하면 열한 기사의 검이 길을 열고 왕이 마지막으로 벤다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,B=D.stellar.brush;
var place=P.place,stroke=P.stroke,poly=P.poly,oval=P.oval,ramp=P.ramp,out=P.out;
var sin=Math.sin,cos=Math.cos,pi=Math.PI;
var ink='#141733',blue='#234db4',sky='#65bdff',ice='#aeffff',white='#fffce3';
var gold='#ffca4a',brass='#ae5924',red='#dc3346',navy='#1c315f';
function gem(g,x,y,r,c){
  poly(g,c,[x-r,y,x,y-r*1.5,x+r,y,x,y+r*1.5]);
}
// 칼날은 길이에 맞추되 용 날개 모양 코등이와 보석은 같은 굵기를 지킨다.
function blade(g,l,big,simple){
  var tip=l-12;
  poly(g,ink,[-17,-1.8,1,-2,3,-5,tip,-3,l+3,0,tip,3,3,5,1,2,-17,1.8]);
  poly(g,gold,[0,-4.3,tip,-2.5,l+2,0,tip,2.5,0,4.3]);
  poly(g,white,[2,-3.4,tip,-1.8,l,0,tip,1.8,2,3.4]);
  poly(g,sky,[3,0,l-2,0,tip,1.8,2,3.4]);
  poly(g,blue,[2,0,10,-1.6,tip,0,10,1.6]);
  poly(g,ice,[8,0,11,-.6,tip,0,11,.6]);
  poly(g,blue,[-16,-1,0,-1,0,1,-16,1]);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    poly(g,ink,[-4,0,-5,9,7,15,4,9,12,9,6,5,15,4,3,0]);
    poly(g,brass,[-3,0,-4,8,6,14,1,7,10,8,3,3,12,4,2,0]);
    poly(g,gold,[-3,0,-3,7,5,12,0,6,8,7,1,2,11,4,2,0]);
    poly(g,white,[-2,2,-2,6,3,10,0,6,3,6]);
    if(big&&!simple){
      poly(g,ice,[1,7,10,10,18,9,11,12,6,11,15,14,26,13,14,17,4,14]);
      poly(g,sky,[5,11,14,16,24,14,14,18]);
    }
    g.restore();
  }
  gem(g,-16,0,2.5,gold);gem(g,0,0,5,ink);gem(g,0,0,4,gold);gem(g,0,0,2.6,red);
  if(!simple){
    gem(g,-.6,-1,1,white);
    for(var j=0;j<3;j++)gem(g,-6-3*j,0,1,gold);
    for(j=0;j<3;j++)gem(g,7+5*j,0,1.4,white);
  }
}
function stone(g,t,calm){
  var q=calm?0:out(t/.17);
  place(g,11,-17-10*q,pi/2+.12*q,.65);
  blade(g,32,false,true);g.restore();
  place(g,12,4,0,.89);
  poly(g,ink,[-12,5,-8,-6,-2,-9,8,-7,12,4,2,7]);
  poly(g,'#57678f',[-10,4,-8,-5,0,-5,10,3,3,6]);
  poly(g,'#b2cfdf',[-8,-5,-1,-8,7,-6,10,3,4,-3,0,3,-2,-4]);
  stroke(g,-9,-3,10,-6,0,2+3*q,gold,white);g.restore();
}
// 원탁 둘레의 열두 자리에 실제 칼이 닿을 때마다 불이 들어온다.
function table(g,a,t,d,simple,calm){
  var q=calm?1:.65+.35*out(t/.2),i;
  place(g,0,4,0,q);
  if(a.fin)g.globalAlpha*=1-ramp((d-.1)/.34);
  oval(g,0,2,31,19,ink);oval(g,0,1,30,18,brass);oval(g,0,-1,30,18,gold);
  oval(g,0,-1,28.5,17,navy);oval(g,0,-1,20,12,brass);oval(g,0,-1,19,11,ink);
  for(i=0;i<12;i++){
    var r=(i-2)*pi/6,x=24*cos(r),y=-1+14*sin(r),lit=i<a.n;
    gem(g,x,y,lit?2.5:1.7,lit?gold:blue);
    if(!simple&&lit)gem(g,x,y,1.4,white);
    if(!simple&&!lit&&i!==11){
      place(g,x,y,r,.68);
      poly(g,sky,[0,0,7,-2,15,0,7,2]);poly(g,white,[0,0,7,-2,15,0]);
      stroke(g,3,-5,3,5,0,2,gold,gold);g.restore();
    }
  }
  g.restore();
}
function knight(g,x,y,r,k){
  place(g,x,y,r,k);
  poly(g,ink,[-6,-1,0,-1,2,-3,13,-2,18,0,13,2,2,3,0,1,-6,1]);
  poly(g,sky,[0,-2,12,-1.4,17,0,12,1.4,0,2]);
  poly(g,white,[0,-2,12,-1.4,17,0,0,0]);
  poly(g,gold,[-5,0,1,-1,4,-6,-1,-4,-1,4,4,6,1,1]);g.restore();
}
// 열한 자루는 위아래로 갈라져 길을 비우고, 마지막 한 자루가 나갈 때 검 끝을 모은다.
function escort(g,a,t,d,simple,calm){
  var close=a.fin?(calm?1:out(d/.18)):0;
  if(close>=1)return;
  var n=Math.min(a.n,11),i;
  for(i=0;i<n;i++){
    var side=i%2?1:-1,u=calm?1:out((t-a.times[i])/.21);
    var x=13+(i>>1)*(a.len-17)/5+(side>0?7:0),y=side*(20+6*sin(i*pi/10))*u;
    if(!simple&&u<1)stroke(g,3,0,x,y,side*7,3*(1-u),blue,white);
    knight(g,x,y*(1-close),-side*(.54+.62*u+close),(.75+.14*u)*(1-close));
  }
}
function swing(g,a,t,d,small,calm){
  var big=a.big,fin=a.fin,n=a.n,l=a.len-6;
  var charge=big&&!fin?(calm?1:ramp((t-a.split)/Math.max(.1,a.end-a.split))):0;
  if(big&&!fin&&n<11)return;
  var side=n%2?1:-1,travel=calm?0:out(d/(fin?.24:.13));
  var y=fin?12*travel:big?16:-side*11*travel;
  var r=fin?.08*travel:big?-.31*(1-charge):-side*.14*travel;
  if(big&&!fin){l*=.54+.46*charge;y+=8-10*charge;}
  if(calm){r=0;y=13;}
  place(g,10,y,r,big?1.02:.8+.045*n);
  if(fin)g.globalAlpha*=1-ramp((d-.19)/.28);
  if(!small){
    var k=fin?1-travel:big?charge:1-travel;
    stroke(g,0,0,l,0,0,14+12*k,blue,ice);
    for(var s=-1;s<=1;s+=2){
      stroke(g,-4,s*12,l+8,0,s*(5+13*k),3+5*k,sky,white);
      stroke(g,4,s*6,l+5,0,s*8,4,gold,white);
    }
  }
  blade(g,l,big,small);
  if(!small)B.spark(g,l,0,7+4*charge,white,.88);
  g.restore();
}
function contact(g,a,d,small){
  var k=1-ramp(d/(a.fin?.34:.14)),s=a.n%2?1:-1;
  if(k<=0)return;
  g.save();g.globalAlpha*=k;
  for(var i=0;i<a.hits.length;i++){
    var h=a.hits[i],x=h[0],y=h[1],w=a.fin?14:8;
    stroke(g,x-s*5,y+w,x+s*6,y-w,3*s,a.fin?6:3,gold,white);
    if(!small)B.spark(g,x+3,y+3,a.fin?10:5,ice,.95);
  }
  g.restore();
}
X.kind('roundtable',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel)return;
  var t=v.gclk-a.at,d=v.gclk-a.mark,calm=v.calmN,small=calm||v.lite||v.lowFx||v.fxK<1;
  g.save();
  try{
    g.translate(x,y);
    if(a.big)table(g,a,t,d,small,calm);
    else if(!a.n)stone(g,t,calm);
    if(!a.n)return;
    contact(g,a,d,small);
    g.rotate(a.r);
    if(a.big)escort(g,a,t,d,small,calm);
    if(!small&&d<.17){
      var k=1-ramp(d/.17),s=a.n%2?1:-1;
      stroke(g,3,0,a.len+4,0,0,7*k,sky,white);
      stroke(g,8,-s*13,a.len,6*s,-s*22*k,6*k,gold,white);
    }
    swing(g,a,t,d,small,calm);
  }finally{g.restore();}
}});
function strike(c,last,beat){
  var a=c.table;
  a.mark=c.V.gclk;a.times.push(a.mark-a.at);a.n++;a.fin=last;a.hits=[];
  c.hits(function(x,y,i,u){if(!u.veil)a.hits.push([(x-a.x)*16,(y-a.y)*16]);});
  if(!beat)return;
  if(!c.calm)c.lunge(cos(a.r),sin(a.r));
  if(!last){
    c.sfx(a.big?'slash':'soroCut').shake(.16);
    if(!c.calm){c.pose('back',a.big?.6:.16,4);a.pose=c.v&&c.v.skp;}
    return;
  }
  c.boom('yoruCut').light(c.cx,c.cy,40,white,.58,.3).shake(a.big?.35:.24).stop(a.big?.08:.055);
  c.at(.25,function(){c.sfx('shield');});
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('arthur',big),{tier:big?5:4,guest:'arthur',own:1,
    motion:big?'열한 검 사이로 왕의 검 뻗기':'',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      var b=c.S.beats,t=c.V.gclk;
      var a=c.table={at:t,mark:t,split:b[0],end:b[b.length-1],n:0,big:big,fin:false,cancel:false,
        x:c.ux,y:c.uy,r:c.ang,len:c.S.len*16,times:[],hits:[]};
      c.dim(big?.8:.51).castPose(gold).sfx('leap').light(c.ux,c.uy,34,gold,.48,.36);
      if(!c.calm){c.pose('back',big?.1:.17,4);a.pose=c.v&&c.v.skp;}
      c.fx('roundtable',{x:a.x,y:a.y,x1:c.cx,y1:c.cy,dur:a.end+.54,a:a});
    },
    pulse:function(c){strike(c,false,false);},
    beat:function(c,i,last){strike(c,last,true);},
    cancel:function(c){
      c.table.cancel=true;
      if(c.v&&c.v.skp===c.table.pose)c.v.skp=null;
      if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
    }
  });
});
// 마지막에 칼을 거두면 왕관을 단 방패가 펴진다.
M.solo.arthur={delay:.23,span:.68,floor:0,
  scene:function(g,p){
    if(p.landed)return;
    for(var s=-1;s<=1;s+=2)stroke(g,p.x+s*14,p.y+3,p.x+s*8,p.y-10,s*9,2+2*p.pulse,blue,gold);
  },
  draw:function(g,p,t){
    var q=out(t/.4),w=1-ramp((t-.66)/.34);
    place(g,p.x,p.y-15-5*q,0,.55+.35*q);
    for(var s=-1;s<=1;s+=2){
      g.save();g.scale(s*q*w,1);
      poly(g,gold,[5,-3,18,-4,32,-11,26,-2,17,2,27,0,20,6,10,7,5,5]);
      poly(g,white,[7,-2,19,-3,30,-9,22,-1,10,3]);g.restore();
    }
    poly(g,ink,[-11,-7,0,-11,11,-7,10,5,0,14,-10,5]);
    poly(g,gold,[-10,-6,0,-10,10,-6,9,5,0,12,-9,5]);
    poly(g,blue,[-8,-5,0,-8,8,-5,7,4,0,10,-7,4]);
    poly(g,sky,[0,-8,8,-5,7,4,0,10]);
    poly(g,gold,[-6,-4,-3,-1,0,-6,3,-1,6,-4,4,3,-4,3]);
    gem(g,0,0,1.6,red);B.spark(g,0,-9,6*w,white,w);
    g.restore();
  }
};
})(DS);
