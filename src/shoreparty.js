// 왕건. 널판 끝은 겨눈 물가에, 작은 배와 방어 표식은 실제로 내린 아군에게 맞춘다.
(function(D){
'use strict';
var M=D.ultMotion,P=M.pen,place=P.place,poly=P.poly,stroke=P.stroke,oval=P.oval;
var ramp=P.ramp,out=P.out,pi=Math.PI,sin=Math.sin,cos=Math.cos;
var ink='#111831',wood='#793421',oak='#c27337',bronze='#ad5120',gold='#ffb52a',sun='#ffef9c';
var red='#dc2336',wine='#741838',navy='#182e60',deep='#084577',sea='#057fbb',jade='#09b8bb';
var cream='#fff4c9',sky='#63c7e5',foam='#97fff3',snow='#faffff';
// 둘레 한 칸이 지도 모서리에 잘려도 가장 많은 칸에 닿은 곳이 원래 겨눈 칸이다.
function beach(c){
  var best=-1,p=[c.cx,c.cy],z=c.tiles;
  for(var i=0;i<z.length;i++){
    var n=0;
    for(var j=0;j<z.length;j++)if(Math.abs(z[i][0]-z[j][0])+Math.abs(z[i][1]-z[j][1])===1)n++;
    if(n>best){best=n;p=z[i];}
  }
  return p;
}
function read(c,es,i){
  var a=c.shore,v=c.V,h,j,e,w,mark=null;
  if(!a.fin)return;
  // 뛰기 직전의 화면 위치와 사건의 도착 칸을 잇는다. 빈칸이 없을 때는 왕건도 제자리에서 방어만 오른다.
  while(++i<es.length){
    e=es[i];if(M.beatBoundary(e.t))break;
    if(e.t==='wiMark'&&e.k==='gather'&&e.id===c.u.id){mark=e.ids;continue;}
    if(e.t==='gauge'&&e.by===c.u.id&&e.v<0){
      for(j=0;j<a.hits.length;j++){h=a.hits[j];if(h.id===e.id)h.loss=-e.v;}
    }
    if(mark||e.t!=='leap'&&e.t!=='buff')continue;
    w=v.vu[e.id];
    if(!w||w.u.side!==c.u.side||w.u.veil||w.u.dead)continue;
    if(e.t==='leap'&&(e.x!==w.tx||e.y!==w.ty))
      a.moves.push({id:e.id,x:w.x,y:w.y,tx:e.x,ty:e.y});
    if(e.t==='buff'&&e.s==='def'&&e.p>0)
      a.flags.push({id:e.id,b:w.u.buffs.def,p:e.p});
  }
  function joined(m){return mark&&mark.indexOf(m.id)>=0;}
  a.moves=a.moves.filter(joined);a.flags=a.flags.filter(joined);
}
D.shoreParty={
  start:function(c,big){
    var z=c.e.from||[c.ux,c.uy],p=beach(c),dx=p[0]-z[0],dy=p[1]-z[1],v=c.V;
    var a=c.shore={id:c.u.id,big:big,x:z[0],y:z[1],tx:p[0],ty:p[1],ang:Math.atan2(dy,dx),
      len:16*Math.hypot(dx,dy),stop:c.S.beats[0],at:v.gclk,mark:v.gclk,n:0,fin:false,cancel:false,
      moves:[],flags:[],hits:[]};
    c.readBeat=read;
    c.dim(a.stop+.14).castPose(big?gold:foam).sfx('water');
    a.cast=c.v&&c.v.cast;
    c.fx('wanggeon_harbor',{x:a.x,y:a.y,x1:a.tx,y1:a.ty,a:a,dur:a.stop+1.28});
    c.fx('wanggeon_guard',{x:a.x,y:a.y,x1:a.tx,y1:a.ty,a:a,dur:a.stop+.99});
  },
  land:function(c,last){
    var a=c.shore;a.n++;a.fin=last;a.mark=c.V.gclk;
    c.hits(function(x,y,i,u){
      if(!u.veil)a.hits.push({id:u.id,x:x,y:y,loss:0});
    },12);
    c.boom('water');
    if(a.hits.length)c.shake(a.big?.24:.15).stop(a.big?.05:.03);
  },
  cancel:function(c){c.shore.cancel=true;M.cancelPose(c,c.shore);}
};
function rect(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
function gem(g,x,y,r){
  oval(g,x,y,r,r,ink);oval(g,x,y,r*.8,r*.8,gold);
  oval(g,x-.18*r,y-.22*r,r*.47,r*.47,sun);
}
// 뱃전의 노가 앞뒤로 젓고, 닿기 직전부터 접힌 널판의 앞마디가 먼저 내려간다.
function plank(g,u,big){
  var length=(big?19:16)*u;
  rect(g,18,-7,length+3,14,ink);
  for(var i=0;i<5;i++){
    var x=19+length*i/5;
    rect(g,x,-6,length*.2,12,i%2?wood:oak);
    rect(g,x,-5,length*.2,1,sun);rect(g,x,4,length*.2,1,gold);
  }
  rect(g,length+19,-7,2,14,gold);
}
function hull(g,big,t,open,small){
  var swing=sin(t*16)*.51;
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    for(var j=0;j<(small?2:4);j++){
      place(g,-17+j*(small?16:8),9,swing+.28,1);
      rect(g,-1,-2,2,11,ink);rect(g,-.8,-2,.9,11,gold);
      poly(g,wood,[-1,7,1,7,2,16,-2,16]);
      poly(g,sun,[-1,8,0,8,0,15,-1.5,15]);
      g.restore();
    }
    g.restore();
  }
  poly(g,ink,[-31,-13,4,-14,22,-10,26,-6,26,6,22,10,4,14,-31,13,-27,0]);
  poly(g,big?gold:oak,[-29,-11,5,-12,23,-9,23,9,5,12,-29,11,-25,0]);
  poly(g,wood,[-25,-9,19,-9,22,0,19,9,-25,9,-22,0]);
  for(j=-22;j<17;j+=5){
    rect(g,j,-8,4,16,oak);
    rect(g,j,-7,1,14,gold);
  }
  for(s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    poly(g,big?red:deep,[-29,8,20,7,15,10,-28,11]);
    if(!small)for(j=-24;j<=14;j+=6)gem(g,j,9,1.35);
    g.restore();
  }
  plank(g,open,big);
  if(big){
    // 지붕의 겹처마와 기와, 금속 장식은 위에서 내려다본 모습이다.
    rect(g,-21,-8,25,16,ink);rect(g,-20,-7,23,14,red);
    for(s=-1;s<=1;s+=2){
      g.save();g.scale(1,s);
      poly(g,ink,[-25,11,-18,-1,1,-1,10,11,4,9,-19,9]);
      poly(g,navy,[-22,9,-16,0,0,0,7,9,2,7,-17,7]);
      if(!small)for(j=-16;j<=0;j+=4)stroke(g,j,0,j+(j+8)*.52,8,1,2,deep,sky);
      stroke(g,-25,10,10,10,-5,3,red,gold);
      g.restore();
    }
    rect(g,-19,-1.5,21,3,gold);gem(g,-8,0,4.7);
  }else{
    rect(g,-22,-8,16,16,navy);rect(g,-21,-7,14,14,sea);
    for(j=-5;j<=5;j+=5)stroke(g,-22,j,-6,j,-2,3,jade,foam);
    gem(g,-14,0,3.6);
  }
  for(s=-1;s<=1;s+=2){
    place(g,13,s*5,0,1);
    gem(g,0,0,3.9);oval(g,0,0,2.1,2.1,big?red:jade);g.restore();
  }
}
function flare(g,x,y,t,k,color){
  place(g,x,y,0,k);
  rect(g,-1.5,-18,3,22,ink);rect(g,-.9,-18,1.4,22,gold);
  gem(g,0,-18,2.4);
  var r=sin(12*t)*2;
  poly(g,ink,[1,-17,19,-17+r,15,-10+r,18,-4+r,1,-6]);
  poly(g,color,[1,-16,17,-16+r,13,-10+r,16,-5+r,1,-7]);
  poly(g,sun,[1,-16,17,-16+r,15,-14+r,1,-14]);
  poly(g,cream,[4,-11,8,-14,12,-11,8,-8]);
  gem(g,0,1,3.5);
  g.restore();
}
function surf(g,x,y,t,u,small){
  place(g,x,y,0,u);
  for(var s=-1;s<=1;s+=2){
    g.save();g.scale(1,s);
    stroke(g,-61,16,25,1,26,24,deep,sea);
    stroke(g,-48,23,25,2,18,12,jade,foam);
    stroke(g,-40,17,29,1,20,6,foam,snow);
    if(!small)for(var j=0;j<10;j++){
      var h=(j*.1+t*1.12)%1;
      oval(g,32-68*h,7+17*sin(h*pi)+2*sin(j*6+t*19),2.7-h*2,1.7-h,h<.4?snow:foam);
    }
    g.restore();
  }
  g.restore();
}
// 실제 이동한 자리만 작은 상륙정이 따라간다. 멀리 뛸 때도 몸이 지나지 않은 곳에 흰 물길이 먼저 생기지 않는다.
function boats(g,a,v,d,small,calm){
  if(!a.fin||d>.82)return;
  g.save();g.globalAlpha*=1-ramp((d-.23)/.59);
  for(var j=0;j<a.moves.length;j++){
    var m=a.moves[j],w=v.vu[m.id];
    if(!w||w.u.dead||w.u.veil)continue;
    var dx=(m.tx-m.x)*16,dy=(m.ty-m.y)*16,len=Math.hypot(dx,dy);
    if(!len)continue;
    var dist=Math.max(0,Math.min(len,((w.x-m.x)*16*dx+(w.y-m.y)*16*dy)/len));
    if(d>.18)dist=len;
    place(g,m.x*16+8,m.y*16+13,Math.atan2(dy,dx),1);
    if(!calm){
      stroke(g,0,0,dist,0,1,11,sea,jade);
      for(var s=-1;s<=1;s+=2)stroke(g,2,s*5,dist,s*2,s*5,3,foam,snow);
    }
    if(m.id!==a.id){
      place(g,dist,0,0,calm?.58:.73);
      poly(g,ink,[-16,-6,0,-7,13,0,0,7,-16,6,-13,0]);
      poly(g,oak,[-13,-5,0,-5,10,0,0,5,-13,5,-10,0]);
      rect(g,-10,-4,9,8,a.big?wine:deep);
      if(!small){rect(g,-8,-5,2,10,gold);rect(g,-3,-5,2,10,sun);}
      gem(g,5,0,2);
      g.restore();
    }
    g.restore();
  }
  g.restore();
}
function impact(g,a,d,small,calm){
  if(!a.fin||d>.65)return;
  var u=calm?.5:out(d/.54);
  g.save();g.globalAlpha*=1-ramp((d-.18)/.47);
  for(var i=0;i<a.hits.length;i++){
    var h=a.hits[i],x=h.x*16+8,y=h.y*16+13;
    stroke(g,x-11,y-3,x+11,y-3,9,8,sea,foam);
    if(h.loss){
      place(g,x,y+4*u,0,.5+h.loss*.012);
      poly(g,wine,[-6,0,0,2,6,0,0,7]);
      poly(g,gold,[-5,-1,0,1,5,-1,0,5]);g.restore();
    }
    if(!small)for(var s=-1;s<=1;s+=2){
      var b=x+s*(6+6*u);
      stroke(g,x+s*4,y,b,y-19*u,s*6,4,foam,snow);
      oval(g,b,y-23*u,1.6,2.3,snow);
    }
  }
  g.restore();
}
D.skfx.kind('wanggeon_harbor',{L:0,draw:function(g,p,f,time,v){
  var a=p.a;if(a.cancel)return;
  var calm=v.calmN,small=M.compact(v),t=calm?0:v.gclk-a.at,d=v.gclk-a.mark;
  var go=calm||a.fin?1:ramp(t/a.stop),fold=calm||!a.fin?0:ramp((d-.47)/.68);
  var open=calm?1:a.fin?out(d/.12):0,dy=cos(a.ang)<0?-1:1;
  g.save();
  try{
    g.globalAlpha*=1-ramp((f-.81)/.19);
    var x=a.tx*16+8,y=a.ty*16+8,offset=-35-(1-go)*Math.min(54,a.len)-16*fold;
    place(g,x,y,a.ang,1);
    stroke(g,-a.len,1,6,0,0,21,deep,sea);
    stroke(g,offset,4,10,0,7,10,jade,foam);
    if(a.big){
      for(var s=-1;s<=1;s+=2){
        var radius=31+12*go;
        stroke(g,offset-13,s*14,26,s*6,s*radius,19,navy,sea);
        stroke(g,offset-17,s*14,24,s*5,s*(radius+6),8,jade,foam);
        stroke(g,offset-10,s*13,18,s*6,s*(radius+11),2,cream,sun);
      }
    }
    place(g,offset,5*dy,0,1-.18*fold);
    surf(g,0,0,t,.75+.19*go,small);
    hull(g,a.big,t,open*(1-fold),small);
    g.restore();g.restore();
    if(a.big){
      var ax=x+offset*cos(a.ang)-sin(a.ang)*5*dy,ay=y+offset*sin(a.ang)+cos(a.ang)*5*dy;
      for(var j=-1;j<=1;j++){
        var rise=calm?1:out((t-(j+1)*.075)/.21);
        flare(g,ax+j*18,ay-6-5*(1-Math.abs(j)),t+j,rise*(1-fold)*(j?.85:1.05),j<0?jade:j?navy:red);
      }
    }
    boats(g,a,v,d,small,calm);
    impact(g,a,d,small,calm);
  }finally{g.restore();}
}});
D.skfx.kind('wanggeon_guard',{L:1,draw:function(g,p,f,time,v){
  var a=p.a;if(!a.fin||a.cancel)return;
  var d=v.gclk-a.mark;
  g.save();
  try{
    g.globalAlpha*=1-ramp((f-.66)/.34);
    for(var i=0;i<a.flags.length;i++){
      var b=a.flags[i],w=v.vu[b.id];
      if(!w||w.u.dead||w.u.veil||w.u.buffs.def!==b.b)continue;
      var k=v.calmN?1:1+.35*sin(pi*ramp(d/.23));
      place(g,w.x*16+8,w.y*16+14,0,k);
      poly(g,ink,[-6,-2,0,-4,6,-2,4,2,0,5,-4,2]);
      poly(g,a.big?gold:foam,[-5,-2,0,-3,5,-2,3,2,0,4,-3,2]);
      poly(g,navy,[-3,-1,0,-2,3,-1,0,3]);
      poly(g,snow,[-2,0,0,-2,2,0,0,1]);
      g.restore();
    }
  }finally{g.restore();}
}});
M.solo.wanggeon={floor:1,delay:.08,span:1.04,
  scene:function(g,p){
    if(p.landed)return;
    var x=p.from[0]*16+8,y=p.from[1]*16+8;
    place(g,p.tx,p.ty,Math.atan2(p.ty-y,p.tx-x),1);
    for(var s=-1;s<=1;s+=2){
      var z=14+12*(1-p.h);
      stroke(g,-5,z*s,13,9*s,4*s,4,p.aw?gold:foam,snow);
    }
    g.restore();
  },
  // 황금 닻줄 세 가닥을 한 고리에 걸어 당기고, 양옆의 갈고리를 접는다.
  draw:function(g,p,t){
    var x=p.from[0]*16+8,y=p.from[1]*16+8,b=sin(pi*t),u=out(t/.51),k=ramp((t-.53)/.47);
    place(g,p.tx,p.ty,Math.atan2(p.ty-y,p.tx-x),1);
    for(var i=-1;i<=1;i++){
      var from=-49+19*k;
      stroke(g,from,i*28,12,(1-u)*i*23,-i*23*b,5*b,bronze,sun);
      var q=ramp((t-i*.055)/.61);
      gem(g,from+(12-from)*q,i*(1-q)*(28-37*q*b),3*b);
    }
    place(g,15,0,0,b);
    oval(g,0,0,10,10,ink);oval(g,0,0,8.5,8.5,gold);
    oval(g,0,0,6,6,navy);gem(g,0,0,4.2);
    rect(g,7,-2,22,4,ink);rect(g,7,-1,22,2,gold);
    for(var s=-1;s<=1;s+=2){
      place(g,27,0,-s*k*.8,1);g.scale(1,s);
      stroke(g,0,0,-14,18,-12,9,bronze,gold);
      poly(g,sun,[-15,18,-14,9,-8,16]);
      g.restore();
    }
    g.restore();g.restore();
  }
};
})(DS);
