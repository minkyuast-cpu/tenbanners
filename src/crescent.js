// 기본은 언월도를 한 번, 각성은 뒤집어 한 번 더 벤다. 오관의 깃발은 실제 피해 박자마다 하나씩 편다.
(function(D){
'use strict';
var X=D.skfx,M=D.ultMotion,P=M.pen,poly=P.poly,oval=P.oval,place=P.place,stroke=P.stroke;
var out=P.out,ramp=P.ramp,sin=Math.sin,cos=Math.cos;
var ink='#092136',pine='#075654',jade='#0fbc92',foam='#80ffd8',ivory='#ffffdf',gold='#ffc348',red='#e63736';
function flag(g,x,y,q,sway){
  place(g,x,y,0,.86);
  poly(g,ink,[-1,0,-1,-15,0,-19,1,-15,1,0]);
  poly(g,gold,[0,-11,-2,-16,0,-20,2,-16]);
  g.scale(.12+.88*q,1);
  poly(g,gold,[0,-15,14,sway-14,10,sway-10,14,sway-6,0,-7]);
  poly(g,q?red:pine,[1,-14,12,sway-13,8,sway-10,11,sway-7,1,-8]);
  if(q)poly(g,ivory,[3,-11,5,-13,7,-11,5,-9]);
  g.restore();
}
// 비스듬히 눕혀도 날이 자루와 갈라지지 않게 칼등을 원점으로 삼는다.
function dao(g,l,q,big,simple){
  var h=l-34;
  place(g,h,0,0,1);
  poly(g,ink,[-h-13,0,-h-7,-3,-h+2,-2,1,-2,1,2,-h+2,2,-h-7,3]);
  poly(g,gold,[-h-12,0,-h-7,-2,-h+2,-1,0,-1,0,1,-h+2,1,-h-7,2]);
  poly(g,pine,[-h-4,-1,-6,-1,-6,1,-h-4,1]);
  poly(g,red,[0,2,-8,10,-21,8+q,-13,13+q,-22,17+q,-7,15,-2,9,-5,16,4,9]);
  stroke(g,0,4,-19,13+q,-6,3,red,gold);
  poly(g,ink,[-5,-4,3,-4,8,-9,12,-7,23,-8,36,-15,32,-4,26,3,15,8,5,9,1,4,-5,4]);
  poly(g,ivory,[0,-2,4,-2,8,-7,12,-5,23,-6,34,-12,30,-3,24,3,15,7,5,8]);
  poly(g,foam,[2,-1,17,-5,32,-10,25,-1,15,4,7,6]);
  poly(g,pine,[0,-2,4,-2,9,-6,13,-4,23,-5,30,-8,21,-1,10,3,3,3]);
  poly(g,big?gold:jade,[1,-3,9,-4,6,-1,18,-3,7,2,4,1]);
  poly(g,gold,[-5,-3,-2,-6,1,-4,4,0,1,4,-2,6,-5,3]);
  oval(g,-1,0,2.3,2.8,ink);oval(g,-1,0,1.5,2,red);
  if(!simple){
    for(var i=1;i<=3;i++)stroke(g,-4-4*i,-1.6,-6-4*i,1.6,0,1.4,gold,ivory);
    stroke(g,6,6,31,-7,8,2,jade,ivory);
  }
  g.restore();
}
function cut(g,a,t,d,small,calm){
  var n=a.n,s=n>2?-1:1,l=a.len-6;
  // 한 번의 칼질 안에서 첫 접촉과 날이 빠져나오는 순간을 나눈다.
  var r=!n?-1.11-.34*out(t/.13)+1.21*ramp((t-.11)/(a.first-.11)):
    n%2?-.18+.53*out(d/.12):n===4?.38+.62*out(d/.22):.38+.18*sin(3.14159*ramp(d/.11))-.2*ramp(d/.11);
  if(calm)r=n?.24:-.78;
  g.save();g.scale(1,s);
  if(n&&!calm){
    var k=1-ramp(d/.24);
    g.save();g.globalAlpha*=k;
    for(var i=0;i<(small?1:3);i++){
      var radius=l-i*6,tip=r-.12,tail=tip-1.36+.26*i;
      stroke(g,cos(tail)*radius,sin(tail)*radius,cos(tip)*radius,sin(tip)*radius,-radius*.53,10-3*i,i?jade:pine,i?gold:foam);
    }
    g.restore();
  }
  place(g,4,0,r,calm?1:.72+.28*out(t/a.first));
  dao(g,l,calm?0:4*sin(16*t),a.big,small);
  g.restore();g.restore();
}
// 용의 턱은 마지막 타격에 열리고, 두 수염은 물결보다 늦게 돌아선다.
function head(g,q,big,small){
  var horn=big?gold:ivory;
  poly(g,ink,[-17,-13,-6,-11,0,-10,9,-7,12,-4,21,-6,25,-2,23,2,11,2,4,6,-2,8,-13,12,-9,3,-18,0,-8,-3]);
  poly(g,jade,[-18,-16,-3,-8,2,-8,10,-4,20,-5,23,-2,19,0,9,0,3,5,-8,10,-5,2,-15,5,-9,-2,-19,-6,-9,-6]);
  poly(g,foam,[-14,-10,-2,-8,10,-3,20,-5,22,-3,13,-2,4,-3,-4,-4,-12,1,-7,-5]);
  poly(g,horn,[1,-6,-8,-13,-20,-15,-11,-15,-15,-20,-7,-16,-4,-21,-4,-14,5,-7]);
  poly(g,ink,[-3,-7,10,-3,6,1,3,1]);
  poly(g,gold,[1,-5,8,-3,5,-1]);
  oval(g,18,-3,1.5,1,ink);
  poly(g,ivory,[11,1,15,1,13,5,17,1,21,1,19,6]);
  place(g,3,4,.42*q,1);
  poly(g,ink,[-4,2,9,0,19,-2,17,3,4,6,-6,5]);
  poly(g,foam,[-3,2,10,1,17,-1,13,2,3,5,-3,4]);
  poly(g,ivory,[10,1,12,-3,14,1]);g.restore();
  stroke(g,22,-1,-11,16+q*5,-15,2.4,horn,ivory);
  if(!small){
    stroke(g,20,-3,-18,14+q*6,-9,1.6,foam,ivory);
    stroke(g,11,-6,-15,-9,10,2,horn,ivory);
  }
}
function dragon(g,a,d,small,calm){
  var rise=calm?0:out(d/.39),len=a.len-16+20*rise,h=a.big?1:.82;
  var m=small?12:22,i,q=calm?0:d*9,base=calm?19:23*rise;
  var prev=0;
  for(i=1;i<=m;i++){
    var u=i/m,x=u*len,y=out(u)*base+sin(8*u-q)*sin(u*3.14159)*10;
    var r=Math.atan2(y-prev,len/m),w=1+7*h*u;
    place(g,x,y,r,1);
    oval(g,-2,0,len/m+2,w+1,ink);
    oval(g,-2,0,len/m+1,w,foam);
    oval(g,-2,-1,len/m,w*.79,pine);
    poly(g,jade,[-7,-w-4,-3,-w,2,-w*.4,-1,w*.32,-4,0]);
    if(!small&&i%2)poly(g,a.big?gold:ivory,[-6,-w*1.45,0,-w*.6,-4,0,-2,-w*.6]);
    g.restore();prev=y;
  }
  place(g,len,base,-rise*.38,h);
  head(g,calm?.5:1-ramp(d/.36),a.big,small);
  g.restore();
}
function contact(g,a,d,small){
  var k=1-ramp(d/(a.fin?.3:.16)),s=a.n%2?1:-1;
  if(!a.n||!k)return;
  g.save();g.globalAlpha*=k;
  for(var i=0;i<a.hits.length;i++){
    var h=a.hits[i],x=h[0],y=h[1],w=a.fin?15:9;
    stroke(g,x-6*s,y-w,x+7*s,y+w,s*5,a.fin?7:4,a.big?gold:jade,ivory);
    if(!small)stroke(g,x-8,y+3,x+9,y-2,0,3,foam,ivory);
  }
  g.restore();
}
X.kind('crescent',{L:0,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel)return;
  var d=v.gclk-a.mark,t=v.gclk-a.at,calm=v.calmN,small=calm||v.lite||v.lowFx||v.fxK<1;
  g.save();
  try{
    g.translate(x,y-3);
    contact(g,a,d,small);
    g.rotate(a.r);
    if(cos(a.r)<-.01)g.scale(1,-1);
    if(a.big){
      g.save();
      if(a.fin)g.globalAlpha*=1-ramp((d-.16)/.29);
      for(var i=0;i<5;i++){
        var u=i<a.n?(calm?1:.28+.72*out((v.gclk-a.times[i])/.13)):0;
        flag(g,11+16*i,17+(calm?6:6*u),u,small?0:sin(t*18-i)*2);
      }
      g.restore();
    }
    if(!a.fin){cut(g,a,t,d,small,calm);return;}
    if(!small&&d<.34){
      var k=1-ramp(d/.34);
      for(var s=-1;s<=1;s+=2)stroke(g,2,0,a.len+11,0,s*31*k,7*k,jade,ivory);
    }
    g.globalAlpha*=1-ramp((d-.35)/.32);
    dragon(g,a,d,small,calm);
  }finally{g.restore();}
}});
function land(c,last,beat){
  var a=c.crescent;
  a.n++;a.mark=c.V.gclk;a.times.push(a.mark);a.fin=last;a.hits=[];
  c.hits(function(x,y,i,u){
    if(u.veil)return;
    a.hits.push([(x-a.x)*16,(y-a.y)*16]);
    if(beat&&!c.calm)c.burst(x,y-.3,[foam,ivory,pine],c.lite?3:last?8:4,{spd:80,up:20,life:.45});
  });
  if(!beat)return;
  if(!last){
    c.sfx('slash').shake(.16);
    if(!c.calm)c.lunge(c.dx,c.dy);
    return;
  }
  c.boom('charge').shake(a.big?.42:.26).stop(a.big?.06:.03).light(c.cx,c.cy,48,foam,.7,.4);
  if(a.big&&!c.calm)c.wash(pine,.08,.6);
}
[false,true].forEach(function(big){
  X.reg(D.wiUlt('guanyu',big),{tier:big?5:4,guest:'guanyu',own:1,
    motion:big?'깃발 다섯을 펴고 청룡 날리기':'',
    cast:function(c){
      if(D.WI_FXH&&D.WI_FXH.con)D.WI_FXH.con(c);
      var b=c.S.beats,v=c.V,part=D.ultPart({tempo:c.S.tempo,bi:0,sub:0,at:b});
      var a=c.crescent={at:v.gclk,mark:v.gclk,x:c.ux,y:c.uy,r:c.ang,
        len:c.S.len*16,big:big,n:0,first:part?part.at:b[0],times:[],hits:[],fin:false,cancel:false};
      c.dim(b[b.length-1]+.28).castPose(foam).sfx('swoosh').light(c.ux,c.uy,28,foam,.5,b[0]);
      if(!c.calm){c.pose('back',b[0]-.04,big?6:4);a.pose=c.v&&c.v.skp;}
      c.fx('crescent',{x:a.x,y:a.y,x1:c.cx,y1:c.cy,dur:b[b.length-1]+.72,a:a});
    },
    pulse:function(c){land(c,false,false);},
    beat:function(c,i,last){land(c,last,true);},
    cancel:function(c){
      c.crescent.cancel=true;
      if(c.v&&c.v.skp===c.crescent.pose)c.v.skp=null;
      if(c.V.ultDim&&c.V.ultDim.id===c.u.id)c.V.ultDim=null;
    }
  });
});
// 용이 지나간 뒤에만 다섯 깃발에서 금빛이 올라와 반달로 모인다.
M.solo.guanyu={delay:.3,span:.69,floor:0,
  scene:function(g,p){
    if(p.landed)return;
    var r=p.aw?16:10;
    stroke(g,p.x-r,p.y+7,p.x+r,p.y+7,9,2+p.pulse*4,pine,gold);
  },
  draw:function(g,p,t){
    var u=out(t/.67);
    place(g,p.x,p.y,p.a,1);
    if(cos(p.a)<-.01)g.scale(1,-1);
    for(var i=0;i<5;i++){
      var x=11+16*i,y=17-30*u;
      stroke(g,x,y,x+(43-x)*u,y-13*u,6,3*(1-u),gold,ivory);
    }
    place(g,43,-11-8*u,-.52+.52*u,.25+.75*u);
    g.beginPath();g.moveTo(-19,-6);g.bezierCurveTo(-9,10,9,10,19,-6);
    g.bezierCurveTo(12,22,-12,22,-19,-6);g.fillStyle=gold;g.fill();
    stroke(g,-17,-4,17,-4,30,2,gold,ivory);
    oval(g,0,-4,4,4,pine);oval(g,0,-4,3,3,foam);oval(g,-1,-5,1.5,1.5,ivory);
    g.restore();g.restore();
  }
};
})(DS);
