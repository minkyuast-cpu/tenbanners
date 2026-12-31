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
// 바깥 날과 칼바람의 두 끝을 같은 점에 고정한다. 칼끝이 멀어질수록 가운데에 두께가 붙는다.
function sweep(g,a,tip,amp,back,small){
  if(amp<=0)return;
  var h=(tip+1.65)/2,w=(a.big?26:21)*amp*ramp(h/.86),r=a.len+1;
  g.save();g.scale(1,a.big?.63:.73);g.rotate(tip-h);g.globalAlpha*=amp;
  function moon(radius,width,col){
    var x=radius*cos(h),y=radius*sin(h),k=4*radius*Math.tan(h/2)/3;
    var cx=x+k*sin(h)-4*width/3,cy=y-k*cos(h);
    g.fillStyle=col;g.beginPath();g.arc(0,0,radius,-h,h);
    g.bezierCurveTo(cx,cy,cx,-cy,x,-y);g.fill();
  }
  moon(r+5,w+10,'rgba(71,255,195,.22)');
  moon(r,w,'rgba(5,95,81,.87)');
  moon(r,w*.73,jade);
  moon(r,w*.38,foam);
  moon(r,w*.14,ivory);
  if(!small){
    g.rotate(.15);
    moon(r+6,2.6,back?gold:foam);
    g.rotate(-.35);
    moon(r-10,2.3,back?gold:pine);
    moon(r-20,1.7,foam);
    for(var i=0;i<8;i++){
      var q=.16+i*.102;
      place(g,0,0,(q-.5)*h*1.8,1);
      var z=r-(i%3?18+q*7:-4);
      poly(g,i%3?foam:back?gold:ivory,[z,4,z-3,0,z-5,-13,z,-3]);
      g.restore();
    }
  }
  g.restore();
}
function cut(g,a,t,d,small,calm){
  var n=a.n,back=n>2,s=back?-1:1,l=a.len-6;
  // 첫 타에 날이 닿고 다음 타에 완전히 빼낸다. 각성은 돌아 나오는 날에 금빛이 실린다.
  var r=!n?-1.11-.34*out(t/.13)+1.21*ramp((t-.11)/(a.first-.11)):
    n%2?-.18+.62*out(d/.12):.44+.92*out(d/.15);
  var tip=r;
  // 각성은 첫 칼바람을 남겨 두고 손목만 먼저 돌려 다음 타격 위치로 돌아간다.
  if(n===2&&a.big){
    var turn=ramp(d/.11);
    r=.44+.77*sin(Math.PI*turn)-.26*turn;
  }
  if(n===4)r-=.38*ramp((d-.18)/.2);
  if(calm)r=n?.24:-.78;
  g.save();g.scale(1,s);
  if(!calm){
    var k=n?n%2?.93:1-.65*ramp((d-.10)/.26):.68*ramp((r+1.44)/1.26);
    sweep(g,a,tip,k,back,small);
  }
  g.scale(1,a.big?.72:.85);
  place(g,4,0,r,calm?1:.72+.28*out(t/a.first));
  if(!small){
    stroke(g,l-45,0,l+5,-14,13,27,'rgba(56,255,190,.35)',foam);
    stroke(g,l-46,4,l+10,-18,19,9,jade,ivory);
  }
  dao(g,l,calm?0:4*sin(16*t),a.big,small);
  // 돌려세운 칼날에 다섯 번째 타격 직전의 금빛을 모은다.
  if(!small&&n===4){
    var shine=ramp((d-.12)/.23);
    place(g,l-4,-10,-.5,.01+shine);
    poly(g,gold,[-28,0,-3,-2,1,-12,3,-2,15,0,2,2,0,14,-2,2]);
    poly(g,ivory,[-15,0,-2,-1,1,-8,1,-1,12,0,1,1,0,7,-1,1]);g.restore();
  }
  g.restore();g.restore();
}
// 뿔과 갈기의 선은 칼날을 닮게 뽑고, 턱이 닫혀도 수염은 바람을 타고 한 박자 더 휜다.
function head(g,q,lag,big,small){
  var horn=big?gold:ivory;
  poly(g,foam,[-6,10,-27,17,-19,6,-33,4,-17,-2,-34,-15,-19,-12,-24,-22,-2,-10,14,-6,20,-7,28,-3,25,3,11,4]);
  poly(g,pine,[-8,9,-23,14,-15,4,-28,3,-11,-2,-28,-12,-13,-9,-20,-18,0,-8,13,-5,21,-6,26,-3,23,2,10,2,1,9]);
  if(!small){
    stroke(g,-31,-11,6,-8,-9,4,jade,ivory);
    stroke(g,-25,11,1,0,-7,6,jade,foam);
  }
  poly(g,horn,[2,-7,-10,-15,-28,-19,-14,-18,-22,-26,-9,-19,-5,-25,-5,-16,6,-8]);
  poly(g,jade,[-17,-14,3,-9,12,-5,20,-6,24,-3,19,0,9,0,1,5,-12,11,-7,2,-19,4,-10,-3,-21,-6,-9,-5]);
  poly(g,foam,[-15,-11,-2,-9,12,-4,20,-6,23,-4,15,-2,4,-3,-4,-4,-12,1,-7,-5]);
  poly(g,ink,[-7,-9,11,-4,6,1,1,1]);
  poly(g,gold,[-2,-6,9,-4,4,-1,1,-2]);
  poly(g,ivory,[1,-5,7,-4,4,-3]);
  poly(g,pine,[3,-5,4,-2,5,-4]);
  oval(g,19,-3,1.7,1,ink);
  poly(g,ink,[1,2,22,1,16,4+7*q,4,7+2*q]);
  if(!small)poly(g,'#f67956',[3,4,10,3,8,5,15,4+5*q,4,6+2*q]);
  poly(g,ivory,[10,1,15,1,14,6,18,1,23,1,20,7,18,3]);
  place(g,1,4,.43*q,1);
  poly(g,foam,[-9,4,10,0,21,-2,20,3,11,7,-7,7,-17,11]);
  poly(g,pine,[-8,4,9,0,19,-1,17,3,3,6,-5,5]);
  poly(g,ivory,[10,1,13,-3,15,1]);g.restore();
  // 더 크게 솟는 각성은 턱 밑 수염을 여며 좁은 도감에서도 끝을 보인다.
  if(big)g.scale(1,.81);
  g.strokeStyle=ivory;g.lineWidth=1.15;g.beginPath();g.moveTo(21,-2);
  g.bezierCurveTo(37,4,7,29+lag*9,-28,13+lag*9);g.stroke();
  if(!small){
    g.strokeStyle=horn;g.lineWidth=.85;g.beginPath();g.moveTo(22,-2);
    g.bezierCurveTo(44,4,3,28+lag*6,-14,27+lag*5);g.stroke();
    stroke(g,13,-7,-22,-11,13,2,horn,ivory);
  }
}
// 비늘이 한 장씩 떨어져 보이지 않게 굽이치는 등과 배를 먼저 잇는다.
// 각성은 칼을 뒤집은 쪽에서 내려와 마지막 깃발을 지나 치솟는다.
function dragon(g,a,d,small,calm){
  var big=a.big,s=big?-1:1,rise=calm?1:out(d/.38),phase=calm?0:d*9;
  var len=a.len*(.42+(big?.62:.7)*rise),scale=(big?1.39:1.17)*(.78+.22*rise);
  var lift=calm?0:big?14*sin(phase-.4):10*cos(phase+.2);
  var m=small?14:24,i,x,y,w,u,yy=[],ww=[];
  for(i=0;i<=m;i++){
    u=i/m;
    var neck=ramp((u-.62)/.38);
    yy[i]=s*(big?22:18)*sin(7*u-phase+1)*sin(2.8*u)*(1-neck)+lift*neck;
    ww[i]=scale*(.7+11.8*sin(Math.min(1,u*1.36)*1.57));
  }
  function band(top,bottom,col){
    g.fillStyle=col;g.beginPath();
    for(var i=0;i<=m;i++)g.lineTo(len*i/m,yy[i]+ww[i]*top);
    for(i=m;i>=0;i--)g.lineTo(len*i/m,yy[i]+ww[i]*bottom);
    g.closePath();g.fill();
  }
  if(!small){
    var wave=sin(phase);
    stroke(g,-9,6,len-11,-10,-44+wave*17,3,foam,ivory);
    stroke(g,-5,-6,len+7,8,46+wave*14,3,big?gold:jade,ivory);
  }
  band(-1.5,1.5,'rgba(79,255,203,.28)');
  for(i=2;i<m;i+=2){
    x=len*i/m;y=yy[i];w=ww[i];
    poly(g,i%4?foam:jade,[x,y,x-w*.96,y-w*1.62,x+w*.15,y-w,x+w*.5,y-w*.55]);
  }
  band(-1.1,1.12,ivory);band(-.97,.97,pine);band(-.83,-.17,jade);
  band(-.82,-.63,foam);band(.42,.85,jade);band(.74,.87,foam);
  if(!small)for(i=3;i<m;i+=2){
    x=len*i/m;y=yy[i];w=ww[i];
    poly(g,big?gold:foam,[x-5,y-w*.54,x+1,y,x-5,y+w*.51,x-2,y]);
  }
  place(g,len,yy[m],calm?-.15:.29*cos(phase+(big?-.3:1.4)),scale);
  head(g,calm?.5:1-ramp((d-.15)/.32),calm?.5:1-ramp((d-.23)/.32),big,small);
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
// 칼과 용이 어둠과 적에게 가려지지 않게 한다. 동작 줄이기에서는 제자리의 적이 먼저 보인다.
X.kind('crescent',{L:1,draw:function(g,p,f,time,v,x,y){
  var a=p.a;if(a.cancel)return;
  var d=v.gclk-a.mark,t=v.gclk-a.at,calm=v.calmN,small=calm||v.lite||v.lowFx||v.fxK<1;
  g.save();
  try{
    g.translate(x,y-3);
    contact(g,a,d,small);
    g.rotate(a.r);
    if(cos(a.r)<-.01)g.scale(1,-1);
    if(!calm&&a.fin&&d<.21){
      g.save();if(a.big)g.scale(1,-1);
      sweep(g,a,1.36,(a.big?.35:.91)*(1-ramp(d/.21)),a.big,small);
      g.restore();
    }
    if(a.big){
      g.save();
      if(a.fin)g.globalAlpha*=1-ramp((d-.16)/.29);
      var gust=a.fin&&!calm?10*sin(Math.PI*out(d/.38)):0;
      for(var i=0;i<5;i++){
        var u=i<a.n?(calm||a.fin?1:.28+.72*out((v.gclk-a.times[i])/.13)):0;
        flag(g,11+16*i,22+gust+(calm?6:6*u),u,small?0:sin(t*18-i)*2);
      }
      g.restore();
    }
    if(!a.fin){cut(g,a,t,d,small,calm);return;}
    if(!small&&d<.34){
      var k=1-ramp(d/.34);
      for(var s=-1;s<=1;s+=2)stroke(g,2,0,a.len+11,0,s*31*k,7*k,jade,ivory);
    }
    g.globalAlpha*=1-ramp((d-.35)/.32);
    // 도감이 열두 칸보다 좁을 때만 용의 몸을 조금 더 감아 긴 수염까지 담는다.
    if(a.big&&v.skillPreview)g.scale(Math.max(.9,Math.min(1,v.W/(192*v.k))),1);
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
      c.fx('crescent',{L:c.calm?0:1,x:a.x,y:a.y,x1:c.cx,y1:c.cy,dur:b[b.length-1]+.72,a:a});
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
